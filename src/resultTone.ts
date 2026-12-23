/** Sonuç dökümündeki satırın rengi, simgesi ve etiketi.
 *
 *  **Üç durum vardır, iki değil.** Boş bırakılan soru yanlışla aynı kırmızıyı
 *  taşırsa kullanıcı cevap verip yanıldığını sanır — 23.12.2026'da kullanıcı
 *  bunu bildirdi. Boş, oyun içindeki "Süre doldu" ile aynı uyarı rengini ve
 *  saat simgesini alır.
 *
 *  Renk tek başına anlam taşımaz: simge ve "Boş bıraktın" metni de ayırır
 *  (docs/05-tasarim-sistemi.md §4). */
export interface RowTone {
  color: string
  icon: string
  label: string
}

export function toneFor(row: { is_correct: boolean; status: string }): RowTone {
  if (row.is_correct) return { color: 'var(--success)', icon: 'check', label: 'doğru' }
  if (row.status === 'timeout') return { color: 'var(--warning)', icon: 'clock', label: 'boş' }
  return { color: 'var(--danger)', icon: 'x', label: 'yanlış' }
}
