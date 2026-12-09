/** Bilgi bankası araması (docs/04 S14): tamamen istemcide, Türkçe karaktere
 *  duyarsız, ekleri tolere eden kelime başı eşleştirmesi. */
import type { KnowledgeCard } from '@/knowledge'

const PLAIN: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }

/** Aramada anlam taşımayan soru ekleri, soru kelimeleri ve bağlaçlar.
 *  Bunlar atılmazsa "devre arası kaç dakika" gibi doğal bir soru, yalnızca
 *  "kaç" hiçbir kartta geçmediği için **hiç sonuç döndürmez** — ölçüldü. */
const STOP = new Set(['mi', 'mu', 'midir', 'mudur', 'ne', 'bir', 'bu', 've', 'ile', 'da', 'de', 'icin', 'olur', 'nasil', 'zaman', 'verilir', 'kac', 'kadar', 'nedir', 'kim', 'kime', 'hangi', 'nerede', 'yapilir', 'olmali', 'neden', 'niye', 'nicin'])

export function normalize(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (letter) => PLAIN[letter] ?? letter)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const words = (text: string) => normalize(text).split(' ').filter(Boolean)

/** "atisinda" → "atisi": uzun kelimede ek payı bırakılır. */
const stem = (token: string) => (token.length > 4 ? token.slice(0, Math.max(4, token.length - 3)) : token)

/** Türkçede ek alan sorgu, kökten UZUN olur: "tacta" ↔ "tac". Kısaltma tek
 *  başına yetmez ("tacta" → "tact", üç harfli kökü tutmaz), bu yüzden ters
 *  yön de denenir: kart kelimesi sorgunun başlangıcıysa eşleşme sayılır.
 *  İki sınır şart: kelime en az üç harf olmalı ve artan kısım bir Türkçe ekini
 *  aşmamalı (en çok üç harf). Aksi hâlde "baş" kelimesi "basketbol" sorgusuna
 *  uyuyor ve ilgisiz arama sonuç döndürüyordu — ölçüldü. */
const prefixOf = (word: string, token: string) =>
  word.length >= 3 && token.startsWith(word) && token.length - word.length <= 3

/** Puan alanlar arasında TOPLANIR, en büyüğü alınmaz: hem anahtar kelimede hem
 *  soruda geçen kart, yalnızca anahtar kelimede geçenin üstüne çıkar. Toplama
 *  olmadan ikisi berabere kalıyor ve sıra rastgeleleşiyordu ("hakem atışı kime"
 *  sorgusunda top patlaması kartı başa geliyordu). */
function tokenScore(token: string, fields: Array<[string[], number]>): number {
  let total = 0
  for (const [list, weight] of fields) {
    if (list.some((word) => word.startsWith(token))) total += weight * 2
    else if (list.some((word) => word.startsWith(stem(token)) || prefixOf(word, token)))
      total += weight
  }
  return total
}

/** Bütün anlamlı kelimeleri karşılayan kartlar, en uygun olan başta. */
export function searchCards(cards: KnowledgeCard[], query: string): KnowledgeCard[] {
  const all = words(query)
  const tokens = all.filter((token) => !STOP.has(token))
  if (!tokens.length) return all.length ? [] : cards
  return cards
    .map((card) => {
      const fields: Array<[string[], number]> = [
        [words(card.keywords.join(' ')), 5],
        [words(card.question), 4],
        [words(card.answer), 1],
      ]
      const scores = tokens.map((token) => tokenScore(token, fields))
      return { card, score: scores.every(Boolean) ? scores.reduce((a, b) => a + b, 0) : 0 }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.card)
}
