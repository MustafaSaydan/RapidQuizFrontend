/**
 * Android varlıklarını web kaynağından üretir.
 *
 *   node scripts/mirror-to-android.mjs [--check]
 *
 * Bilgi kartları ve pozisyon sahneleri iki platformda da aynı olmalı. Tek
 * kaynak buradaki TS dosyalarıdır; Android'deki JSON onlardan üretilir. Daha
 * önce bu iş elle yapılıyordu ve iki platform bir kez ayrıştı (arama
 * motorundaki durak kelimesi listesi), bu yüzden üretim betiğe bağlandı.
 *
 * TS dosyaları kendi içinde kapalıdır (import yok), bu yüzden tip
 * bildirimlerini soyup Node'a gerçekten çalıştırmak yeterli: düzenli ifadeyle
 * JSON'a çevirmek, metin içinde geçen `{`, `:` ve tırnaklarda kırılırdı.
 *
 * --check hiçbir şey yazmaz, yalnızca JSON'un güncel olup olmadığını söyler;
 * CI'da ya da gözden geçirmede kullanılır.
 */
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const WEB = join(HERE, '..', 'src')
const ANDROID = join(HERE, '..', '..', '..', 'AndroidStudioProjects', 'RapidQuiz', 'app', 'src', 'main', 'assets')

/** Dışa aktarılan diziyi, tipleri soyup modülü çalıştırarak okur. */
async function readExport(tsFile, exportName) {
  const src = readFileSync(tsFile, 'utf8')
    .replace(/export interface \w+ \{[\s\S]*?\n\}\n/g, '')
    .replace(/export const (\w+): \w+\[\] =/g, 'export const $1 =')
    .replace(/export function positionAt\([^)]*\): \{[^}]*\} \{/, 'export function positionAt(actor, t) {')
  const dir = mkdtempSync(join(tmpdir(), 'nq-mirror-'))
  const file = join(dir, 'mod.mjs')
  writeFileSync(file, src, 'utf8')
  const mod = await import(pathToFileURL(file).href)
  return mod[exportName]
}

const MIRRORS = [
  { ts: join(WEB, 'knowledge.ts'), name: 'CARDS', out: join(ANDROID, 'knowledge.json') },
  { ts: join(WEB, 'positions.ts'), name: 'POSITIONS', out: join(ANDROID, 'positions.json') },
]

const check = process.argv.includes('--check')
let stale = 0

for (const m of MIRRORS) {
  const data = await readExport(m.ts, m.name)
  // Girinti 1: mevcut knowledge.json böyle yazılmıştı, 2'ye çevirmek 5000
  // satırlık boşluk farkı üretirdi.
  const text = JSON.stringify(data, null, 1) + '\n'
  const current = existsSync(m.out) ? readFileSync(m.out, 'utf8') : null
  // Git bu depoda satır sonlarını Windows'ta CRLF'e çeviriyor; karşılaştırma
  // bunu saymamalı, yoksa temiz bir checkout'ta her şey "bayat" görünür.
  const same = current !== null && current.replace(/\r\n/g, '\n') === text

  if (check) {
    if (!same) {
      console.error(`BAYAT: ${m.out} — ${m.ts} ile aynı değil`)
      stale++
    } else {
      console.log(`güncel: ${m.out} (${data.length} kayıt)`)
    }
    continue
  }

  if (same) {
    console.log(`değişmedi: ${m.out} (${data.length} kayıt)`)
  } else {
    writeFileSync(m.out, text, 'utf8')
    console.log(`yazıldı: ${m.out} (${data.length} kayıt)`)
  }
}

if (stale > 0) {
  console.error(`\n${stale} varlık bayat. Düzeltmek için: node scripts/mirror-to-android.mjs`)
  process.exit(1)
}
