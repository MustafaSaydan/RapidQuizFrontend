// Google Fonts'tan yalnizca gereken iki alt kumeyi indirir ve yerel
// @font-face dosyasini yazar. Degisken fontlar: aile basina tek dosya.
//
// Kullanim (depo kokunden):
//
//   curl -A "Mozilla/5.0 ... Chrome/131.0.0.0 ..." \
//     "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500..700&family=Inter:wght@400..600&display=swap" \
//     -o gf.css
//   node scripts/fontlari-guncelle.mjs gf.css src/assets/fonts src/styles/fonts.css
//
// Chrome gibi bir User-Agent SART: aksi halde Google woff2 degil daha eski
// bir bicim dondurur.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, basename } from 'node:path'

const [kaynak, fontDir, ciktiCss] = process.argv.slice(2)
mkdirSync(fontDir, { recursive: true })

const css = readFileSync(kaynak, 'utf8')

// Turkce icin iki alt kume yeter: latin (i, o, u, c) ve latin-ext (g, s, I).
const ISTENEN = {
  'U+0000-00FF': 'latin',
  'U+0100-02BA': 'latin-ext',
}

const bloklar = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1])
const secili = []

for (const b of bloklar) {
  const aile = /font-family:\s*'([^']+)'/.exec(b)?.[1]
  const url = /src:\s*url\(([^)]+)\)/.exec(b)?.[1]
  const aralik = /unicode-range:\s*([^;]+);/.exec(b)?.[1].trim()
  const agirlik = /font-weight:\s*([^;]+);/.exec(b)?.[1].trim()
  const stil = /font-style:\s*([^;]+);/.exec(b)?.[1].trim() ?? 'normal'
  if (!aile || !url || !aralik) continue
  const ad = ISTENEN[aralik.split(',')[0].trim()]
  if (!ad) continue
  secili.push({ aile, url, aralik, agirlik, stil, altKume: ad })
}

if (secili.length !== 4) throw new Error(`4 blok bekleniyordu, ${secili.length} bulundu`)

let toplam = 0
const parcalar = []

for (const f of secili) {
  const dosyaAdi = `${f.aile.toLowerCase().replace(/\s+/g, '-')}-${f.altKume}.woff2`
  const yanit = await fetch(f.url)
  if (!yanit.ok) throw new Error(`${f.url} -> ${yanit.status}`)
  const bayt = Buffer.from(await yanit.arrayBuffer())
  writeFileSync(join(fontDir, dosyaAdi), bayt)
  toplam += bayt.length
  console.log(`${dosyaAdi.padEnd(30)} ${(bayt.length / 1024).toFixed(1)} KB  <- ${basename(f.url)}`)
  parcalar.push(
    `@font-face {\n` +
      `  font-family: '${f.aile}';\n` +
      `  font-style: ${f.stil};\n` +
      `  font-weight: ${f.agirlik};\n` +
      `  font-display: swap;\n` +
      `  src: url('../assets/fonts/${dosyaAdi}') format('woff2');\n` +
      `  unicode-range: ${f.aralik};\n` +
      `}`,
  )
}

const baslik = `/** Yazı tipleri kendi sunucumuzdan sunulur.
 *
 *  Neden: fonts.googleapis.com'dan yüklenince her ziyaretçinin IP adresi
 *  Google'a gidiyordu (gizlilik metninde yazılıydı) ve ilk boyama iki ek
 *  bağlantı bekliyordu. Dosyalar \`src/assets/fonts/\` altında; Vite onları
 *  içerik özetiyle adlandırıp uzun önbellekle sunar.
 *
 *  Değişken fontlar: aile başına tek dosya tüm ağırlıkları taşır.
 *  Yalnızca iki alt küme indirildi — latin ve latin-ext; Türkçenin ğ, ş ve
 *  İ harfleri latin-ext'te, ı latin'de. Kiril/Yunan/Vietnamca alt kümeleri
 *  bilerek alınmadı.
 *
 *  Yenilemek için: \`scripts/fontlari-guncelle.md\` (betik ve adımlar).
 */\n\n`

writeFileSync(ciktiCss, baslik + parcalar.join('\n\n') + '\n')
console.log(`\ntoplam ${(toplam / 1024).toFixed(1)} KB -> ${ciktiCss}`)
