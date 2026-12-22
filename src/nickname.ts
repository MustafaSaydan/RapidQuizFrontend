/** Takma ad kuralları ve son kullanılan adın hatırlanması.
 *
 *  Tek yerde durur çünkü ad artık iki ekranda isteniyor: sonuç ekranındaki
 *  kart (olağan kayıt) ve meydan okuma üretirken açılan S6.
 *  Sunucu aynı kuralları yeniden doğrular (422 NICKNAME_REJECTED).
 */

export const MIN_LENGTH = 2
export const MAX_LENGTH = 16

const STORAGE_KEY = 'rq_nickname'

/** Baştaki/sondaki boşluğu atar, aradaki boşluk dizisini teke indirir. */
export function normalizeNickname(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ')
}

export function isValidNickname(raw: string): boolean {
  const name = normalizeNickname(raw)
  return name.length >= MIN_LENGTH && name.length <= MAX_LENGTH
}

/** Depolama kapalı olabilir (gizli sekme, kısıtlı tarayıcı); boş dönülür. */
export function storedNickname(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

export function rememberNickname(name: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, name)
  } catch {
    // önemsiz: ad yalnızca bu oyunda kullanılır
  }
}
