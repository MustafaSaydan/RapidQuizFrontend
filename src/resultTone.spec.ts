import { describe, expect, it } from 'vitest'

import { toneFor } from './resultTone'

describe('toneFor', () => {
  it('dogru cevap yesil ve tik', () => {
    expect(toneFor({ is_correct: true, status: 'answered' })).toEqual({
      color: 'var(--success)',
      icon: 'check',
      label: 'doğru',
    })
  })

  it('bos birakilan soru uyari rengi ve saat', () => {
    expect(toneFor({ is_correct: false, status: 'timeout' })).toEqual({
      color: 'var(--warning)',
      icon: 'clock',
      label: 'boş',
    })
  })

  it('yanlis cevap kirmizi ve carpi', () => {
    expect(toneFor({ is_correct: false, status: 'answered' })).toEqual({
      color: 'var(--danger)',
      icon: 'x',
      label: 'yanlış',
    })
  })

  it('bos ile yanlis ayni rengi tasimaz', () => {
    const bos = toneFor({ is_correct: false, status: 'timeout' })
    const yanlis = toneFor({ is_correct: false, status: 'answered' })
    expect(bos.color).not.toBe(yanlis.color)
    expect(bos.icon).not.toBe(yanlis.icon)
  })

  it('dogru cevaplanmis soru timeout damgasi tasisa bile yesildir', () => {
    // Sunucu böyle bir satır üretmiyor; yine de sıralama korunsun.
    expect(toneFor({ is_correct: true, status: 'timeout' }).color).toBe('var(--success)')
  })
})
