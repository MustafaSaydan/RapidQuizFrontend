/** HTTP istemcisi — docs/04-frontend-spec.md §7.
 *
 *  - Yetki yalnızca X-Session-Token ile taşınır; çerez kullanılmaz.
 *  - Hata zarfı (sözleşme §1.3) tipli ApiError'a çevrilir; istemci kararlarını
 *    `code` alanına göre verir, metne göre değil.
 *  - Yeniden deneme yalnızca GET ve POST /answer için yapılır: /answer sunucuda
 *    idempotenttir (aynı soru + aynı seçenek ilk sonucu döner), bu yüzden ağ
 *    koptuğunda tekrar göndermek çifte puan/ceza üretmez.
 */

import type { ApiErrorBody } from './types'

const BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'
const APP_VERSION: string = import.meta.env.VITE_APP_VERSION ?? '1.0.0'
const TIMEOUT_MS = 8000
const RETRY_DELAYS_MS = [300, 900]

/** Oturum açmak gibi "ilk istek" sayılan çağrılar için daha uzun süre.
 *
 *  Ölçüm (10.12.2026, canlı): uzunca bir boşluktan sonra ilk `POST /sessions`
 *  8 saniyeyi aştı ve kullanıcı "Sunucu yanıt vermedi." gördü; hemen ardından
 *  aynı istek 0,5 saniyede döndü. Ana sayfanın GET'leri CDN'den karşılandığı
 *  için sunucuya ulaşan ilk istek çoğu zaman tam da oyunu başlatan istek
 *  oluyor. `warmUp()` bunu öne çeker, bu süre de ısınma yapılamadığı durumu
 *  (doğrudan /hazir/... bağlantısıyla gelmek) kurtarır.
 *
 *  Burada yeniden deneme YOK: `POST /sessions` idempotent değildir, tekrar
 *  göndermek ikinci bir oturum açar ve saatlik sınırı tüketir. */
export const COLD_START_TIMEOUT_MS = 15000

export class ApiError extends Error {
  readonly code: string
  readonly status: number
  readonly i18nKey: string
  readonly details: Record<string, unknown>
  readonly retryAfter: number | null

  constructor(params: {
    code: string
    message: string
    status: number
    i18nKey?: string
    details?: Record<string, unknown>
    retryAfter?: number | null
  }) {
    super(params.message)
    this.name = 'ApiError'
    this.code = params.code
    this.status = params.status
    this.i18nKey = params.i18nKey ?? 'errors.unexpected'
    this.details = params.details ?? {}
    this.retryAfter = params.retryAfter ?? null
  }

  /** Oyun artık sürdürülemez: kullanıcıyı yeni oyuna yönlendirmek gerekir. */
  get isSessionLost(): boolean {
    return (
      this.code === 'SESSION_EXPIRED' ||
      this.code === 'SESSION_TOKEN_INVALID' ||
      this.code === 'SESSION_TOKEN_MISSING' ||
      this.status === 404
    )
  }

  /** Oturumu sunucuyla yeniden eşitlemek yeterli. */
  get needsResync(): boolean {
    return this.code === 'OUT_OF_ORDER' || this.code === 'SESSION_ALREADY_FINISHED'
  }
}

export const NETWORK_ERROR_CODE = 'NETWORK_ERROR'

function networkError(message: string): ApiError {
  return new ApiError({
    code: NETWORK_ERROR_CODE,
    message,
    status: 0,
    i18nKey: 'errors.network',
  })
}

function requestId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export interface RequestOptions {
  method?: 'GET' | 'POST'
  body?: unknown
  token?: string | null
  /** GET dışında yeniden denemeyi açmak için (yalnızca idempotent uç noktalar). */
  retry?: boolean
  /** Varsayılan 8 sn yerine bu süre beklenir (bkz. COLD_START_TIMEOUT_MS). */
  timeoutMs?: number
  signal?: AbortSignal
}

async function once<T>(path: string, options: RequestOptions): Promise<T> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? TIMEOUT_MS)
  if (options.signal) {
    options.signal.addEventListener('abort', () => controller.abort(), { once: true })
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Accept-Language': 'tr',
    'X-Client': `web/${APP_VERSION}`,
    'X-Request-Id': requestId(),
  }
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  if (options.token) headers['X-Session-Token'] = options.token

  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: controller.signal,
      // Çerez gönderilmez/alınmaz: yetki tamamen token ile.
      credentials: 'omit',
    })
  } catch (error) {
    throw networkError(
      error instanceof Error && error.name === 'AbortError'
        ? 'Sunucu yanıt vermedi.'
        : 'Bağlantı kurulamadı.',
    )
  } finally {
    clearTimeout(timer)
  }

  if (response.status === 204) return undefined as T

  let payload: unknown = null
  const text = await response.text()
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = null
    }
  }

  if (!response.ok) {
    const envelope = payload as ApiErrorBody | null
    const retryAfterHeader = response.headers.get('Retry-After')
    throw new ApiError({
      code: envelope?.error?.code ?? 'ERROR',
      message: envelope?.error?.message ?? 'Beklenmeyen bir hata oluştu.',
      status: response.status,
      i18nKey: envelope?.error?.i18n_key,
      details: envelope?.error?.details,
      retryAfter: retryAfterHeader ? Number(retryAfterHeader) : null,
    })
  }

  return payload as T
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const retryable = options.retry ?? (options.method ?? 'GET') === 'GET'
  let lastError: ApiError | null = null

  for (let attempt = 0; attempt <= (retryable ? RETRY_DELAYS_MS.length : 0); attempt += 1) {
    try {
      return await once<T>(path, options)
    } catch (error) {
      if (!(error instanceof ApiError)) throw error
      lastError = error
      // Yalnızca ağ hatası ve 5xx yeniden denenir; 4xx'te tekrar denemek anlamsız.
      const worthRetrying = error.code === NETWORK_ERROR_CODE || error.status >= 500
      if (!retryable || !worthRetrying || attempt === RETRY_DELAYS_MS.length) break
      await sleep(RETRY_DELAYS_MS[attempt])
    }
  }

  throw lastError ?? networkError('Bilinmeyen ağ hatası.')
}

/** Sunucuyu ve veritabanı bağlantısını ısıtır; sonucu kimseyi ilgilendirmez.
 *
 *  `/health` yolunu KULLANMA: kök dizindeki `/health` statik sitenin catchall'ına
 *  düşer ve index.html döner. Gerçek uç nokta `/api/v1/health`'tir, `Cache-Control:
 *  private` ile gelir (CDN'e takılmaz) ve veritabanına da dokunur. */
export function warmUp(): void {
  void request('/health', { timeoutMs: COLD_START_TIMEOUT_MS }).catch(() => undefined)
}
