/** Sesli okuma yardımcıları — saf işlevler, bileşenlerden bağımsız test edilir.
 *
 *  **Telif sınırı (22.12.2026 kararı):** yalnızca kendi yazdığımız metinler
 *  okunur — `laws.ts` özetleri ve `knowledge.ts` kartları. Resmî kural
 *  kitabının metni ne depoda durur ne okunur; kitabın tamamını sesli
 *  yayınlamak eseri dağıtmak olurdu. Bkz. `docs/04-frontend-spec.md` S16.
 */

/** `**vurgu**` işaretleri ekranda kalındır; seste okunmamalı. */
export function stripEmphasis(text: string): string {
  return text.replace(/\*\*/g, '')
}

/**
 * Uzun metni cümlelere böler.
 *
 * Chrome uzun bir konuşmayı yarıda kesiyor (bilinen hata); sıraya kısa
 * parçalar koymak bunu aşıyor. Bölme noktası cümle sonudur, çünkü kelime
 * ortasında kesmek duyulur.
 */
export function chunkForSpeech(text: string, maxLength = 180): string[] {
  const clean = stripEmphasis(text).replace(/\s+/g, ' ').trim()
  if (!clean) return []

  const sentences = clean.match(/[^.!?]+[.!?]*/g) ?? [clean]
  const chunks: string[] = []
  let current = ''

  for (const raw of sentences) {
    const sentence = raw.trim()
    if (!sentence) continue
    if (current && current.length + sentence.length + 1 > maxLength) {
      chunks.push(current)
      current = sentence
    } else {
      current = current ? `${current} ${sentence}` : sentence
    }
  }
  if (current) chunks.push(current)
  return chunks
}

/**
 * Türkçe sesi seçer. Türkçe ses yoksa `null` döner ve düğme hiç
 * gösterilmez: İngilizce sesle Türkçe metin dinlenmez, kırık bir düğme
 * kullanıcıyı sinirlendirir.
 */
export function pickTurkishVoice(
  voices: readonly SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  const turkish = voices.filter((voice) => voice.lang?.toLowerCase().startsWith('tr'))
  if (turkish.length === 0) return null
  return turkish.find((voice) => voice.localService) ?? turkish[0]
}
