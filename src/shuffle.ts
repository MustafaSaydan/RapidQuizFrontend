/**
 * Şık sırası — sabit tohumlu karıştırma.
 *
 * Neden gerekti: `positions.ts`'teki 19 sahnenin **hepsinde** `answer: 0`.
 * Şıklar veri sırasıyla çizildiği sürece doğru cevap hep en üstteki olur;
 * bunu ikinci pozisyonda fark eden kullanıcı sahneyi izlemeden tam yapar.
 * Ölçülmüş bir durumdur, tahmin değil (01.01.2027).
 *
 * Neden `Math.random` değil: sıra her çizimde değişirse, cevabı kayıtlı
 * duran sahne (günün pozisyonu) her açılışta başka sırada görünür ve
 * kullanıcı kendi verdiği cevabı bulamaz. Tohum sabit olunca sıra da sabit
 * kalır — ama artık "hep ilki" değildir.
 */

/** FNV-1a; `positions.ts`'teki ile aynı, Kotlin'de birebir yazılabilir. */
function hash(text: string): number {
  let value = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i)
    value = Math.imul(value, 0x01000193) >>> 0
  }
  return value
}

/** mulberry32 — kısa, tohumlanabilir, taşınabilir. */
function generator(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * `count` uzunluğunda karıştırılmış dizin dizisi. Aynı tohum aynı sırayı
 * verir. Dönen dizideki değerler ÖZGÜN dizinlerdir: `choices[order[i]]`.
 */
export function seededOrder(count: number, seed: string): number[] {
  const order = Array.from({ length: count }, (_, i) => i)
  if (count < 2) return order
  const random = generator(hash(seed))
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}
