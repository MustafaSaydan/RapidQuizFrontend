/**
 * Animasyonlu pozisyonları videoya çevirir.
 *
 * Ekran kaydı DEĞİLDİR. Sahnenin zamanı kaydırıcıdan (`input.scrub`)
 * tek tek ayarlanır ve her an için bir kare alınır; `scrub` çizgiyi
 * duraklattığı için kareler arası gerçek zaman geçmez. Yani çıktı
 * makinenin hızından, kare atlamasından ve sekmenin arka plana
 * alınmasından bağımsızdır — aynı girdi her zaman aynı videoyu verir.
 *
 * Kaydırıcının adımı 20 ms olduğu için kare aralığı 20'nin katı
 * olmalıdır; 25 fps (40 ms) tam oturur. 30 fps (33,3 ms) istenirse
 * tarayıcı en yakın 20 ms'e yuvarlar ve hareket hafifçe takılır.
 *
 * Kullanım:
 *   node tools/scene-video.mjs                 # hepsi, 25 fps, mp4
 *   node tools/scene-video.mjs --scene poz-11-1
 *   node tools/scene-video.mjs --frames-only   # ffmpeg yoksa yalnız kare
 */

import { spawn } from 'node:child_process'
import { createReadStream, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const OUT = join(ROOT, 'video')
const PORT = 4178
const DEBUG_PORT = 9333

const args = process.argv.slice(2)
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? fallback : args[i + 1]
}
const FPS = Number(option('fps', 25))
const ONLY = option('scene', null)
const FRAMES_ONLY = args.includes('--frames-only')
// Son kare bir süre durur: video bitince göz pozisyonu okuyabilsin.
const HOLD_MS = Number(option('hold', 1200))

const STEP = Math.round(1000 / FPS / 20) * 20
if (STEP < 20) throw new Error('fps çok yüksek: kaydırıcı adımı 20 ms')

// --------------------------------------------------------------- sunucu

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

/** dist'i yayınlar; bilinmeyen yol index.html'e düşer (SPA yönlendirmesi). */
function serve() {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    let file = join(DIST, path)
    if (!existsSync(file) || path.endsWith('/')) file = join(DIST, 'index.html')
    res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream')
    createReadStream(file).pipe(res)
  })
  return new Promise((ok) => server.listen(PORT, '127.0.0.1', () => ok(server)))
}

// ------------------------------------------------------------------ cdp

class Cdp {
  #ws
  #id = 0
  #pending = new Map()

  static async open(url) {
    const cdp = new Cdp()
    cdp.#ws = new WebSocket(url)
    await new Promise((ok, fail) => {
      cdp.#ws.addEventListener('open', ok, { once: true })
      cdp.#ws.addEventListener('error', fail, { once: true })
    })
    cdp.#ws.addEventListener('message', (event) => {
      const message = JSON.parse(event.data)
      const waiter = cdp.#pending.get(message.id)
      if (!waiter) return
      cdp.#pending.delete(message.id)
      if (message.error) waiter.fail(new Error(JSON.stringify(message.error)))
      else waiter.ok(message.result)
    })
    return cdp
  }

  send(method, params = {}) {
    const id = ++this.#id
    this.#ws.send(JSON.stringify({ id, method, params }))
    return new Promise((ok, fail) => this.#pending.set(id, { ok, fail }))
  }

  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
    return result.result.value
  }

  close() {
    this.#ws.close()
  }
}

function chromePath() {
  const candidates = [
    process.env.CHROME_BIN,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ].filter(Boolean)
  const found = candidates.find((p) => existsSync(p))
  if (!found) throw new Error(`Chrome bulunamadı. Denenen: ${candidates.join(', ')}`)
  return found
}

async function launchChrome(profile) {
  const child = spawn(
    chromePath(),
    [
      '--headless=new',
      `--remote-debugging-port=${DEBUG_PORT}`,
      `--user-data-dir=${profile}`,
      '--no-first-run',
      '--no-sandbox', // CI kabında gerekli
      '--disable-gpu',
      '--hide-scrollbars',
      'about:blank',
    ],
    { stdio: 'ignore' },
  )
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json()
      const page = list.find((t) => t.type === 'page')
      if (page) return { child, cdp: await Cdp.open(page.webSocketDebuggerUrl) }
    } catch {
      /* henüz açılmadı */
    }
    await new Promise((ok) => setTimeout(ok, 500))
  }
  throw new Error('Chrome hata ayıklama kapısı açılmadı')
}

// ----------------------------------------------------------------- kare

/** Denetim düğmeleri videoda görünmesin; sahne tek başına kalsın. */
const HIDE_CONTROLS = `
  (() => {
    const style = document.createElement('style')
    style.textContent = '.controls,.scrub,.time{display:none !important}'
    document.head.appendChild(style)
    return true
  })()
`

async function sceneIds(cdp) {
  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/pozisyonlar` })
  await new Promise((ok) => setTimeout(ok, 2500))
  const ids = await cdp.evaluate(`
    [...document.querySelectorAll('a[href*="/pozisyonlar/"]')]
      .map((a) => a.getAttribute('href').split('/').pop())
      .filter((v, i, all) => v && all.indexOf(v) === i)
  `)
  if (!ids?.length) throw new Error('sahne listesi boş: /pozisyonlar okunamadı')
  return ids
}

async function captureScene(cdp, id) {
  const dir = join(OUT, 'frames', id)
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })

  await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/pozisyonlar/${id}` })
  await new Promise((ok) => setTimeout(ok, 2500))
  await cdp.evaluate(HIDE_CONTROLS)

  const duration = await cdp.evaluate(`Number(document.querySelector('input.scrub')?.max ?? 0)`)
  if (!duration) throw new Error(`${id}: kaydırıcı bulunamadı, sahne yüklenmemiş olabilir`)

  const box = await cdp.evaluate(`
    (() => {
      const r = document.querySelector('svg').getBoundingClientRect()
      return { x: Math.floor(r.x), y: Math.floor(r.y),
               width: Math.ceil(r.width), height: Math.ceil(r.height) }
    })()
  `)
  // H.264 çift sayı ister; tek piksel kalırsa kodlayıcı reddeder.
  box.width -= box.width % 2
  box.height -= box.height % 2

  let n = 0
  for (let t = 0; t <= duration; t += STEP) {
    await cdp.evaluate(`
      (() => {
        const slider = document.querySelector('input.scrub')
        slider.value = ${t}
        slider.dispatchEvent(new Event('input', { bubbles: true }))
        return true
      })()
    `)
    const shot = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      clip: { ...box, scale: 2 },
    })
    writeFileSync(join(dir, `${String(n).padStart(5, '0')}.png`), Buffer.from(shot.data, 'base64'))
    n++
  }

  // Son kareyi tekrarlayarak bekleme ekle.
  const last = Buffer.from(
    (await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, scale: 2 } })).data,
    'base64',
  )
  for (let i = 0; i < Math.round((HOLD_MS / 1000) * FPS); i++) {
    writeFileSync(join(dir, `${String(n++).padStart(5, '0')}.png`), last)
  }

  return { dir, frames: n, duration, size: `${box.width * 2}x${box.height * 2}` }
}

function encode(id, dir) {
  return new Promise((ok, fail) => {
    const mp4 = join(OUT, `${id}.mp4`)
    const ffmpeg = spawn(
      'ffmpeg',
      [
        '-y',
        '-framerate', String(FPS),
        '-i', join(dir, '%05d.png'),
        '-c:v', 'libx264',
        '-preset', 'slow',
        '-crf', '18',
        // yuv420p olmadan bazı oynatıcılar (YouTube yüklemesi dahil) zorlanır.
        '-pix_fmt', 'yuv420p',
        mp4,
      ],
      { stdio: 'ignore' },
    )
    ffmpeg.on('error', fail)
    ffmpeg.on('exit', (code) => (code === 0 ? ok(mp4) : fail(new Error(`ffmpeg çıkış ${code}`))))
  })
}

// ------------------------------------------------------------------ ana

const server = await serve()
const profile = join(OUT, '.chrome')
mkdirSync(OUT, { recursive: true })
const { child, cdp } = await launchChrome(profile)

try {
  await cdp.send('Page.enable')
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1000,
    height: 760,
    deviceScaleFactor: 2,
    mobile: false,
  })

  const ids = ONLY ? [ONLY] : await sceneIds(cdp)
  console.log(`${ids.length} sahne, ${FPS} fps, kare aralığı ${STEP} ms`)

  for (const id of ids) {
    const info = await captureScene(cdp, id)
    let line = `  ${id}: ${info.frames} kare, ${info.duration} ms, ${info.size}`
    if (!FRAMES_ONLY) {
      const mp4 = await encode(id, info.dir)
      rmSync(info.dir, { recursive: true, force: true })
      line += ` -> ${mp4.replace(ROOT, '.')}`
    }
    console.log(line)
  }
} finally {
  cdp.close()
  child.kill()
  server.close()
  // Windows'ta Chrome kapandıktan hemen sonra profil klasörünü bir süre
  // kilitli tutar; silinememesi işi başarısız saymak için sebep değil.
  try {
    rmSync(profile, { recursive: true, force: true })
  } catch {
    /* kalsın; .gitignore'da */
  }
}
