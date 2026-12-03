import { describe, expect, it } from 'vitest'

import { LAWS } from '@/laws'

describe('17 oyun kuralı', () => {
  it('1’den 17’ye her kural bir kez yer alır', () => {
    expect(LAWS.map((law) => law.no)).toEqual(Array.from({ length: 17 }, (_, i) => i + 1))
  })

  it('her kuralın özeti, maddeleri ve örneği dolu', () => {
    for (const law of LAWS) {
      expect(law.title && law.summary && law.example.text).toBeTruthy()
      expect(law.points.length).toBeGreaterThan(0)
      expect(law.mixups.length).toBeGreaterThan(0)
      // Vurgu işaretleri eşli olmalı.
      for (const text of [...law.points, ...law.mixups, law.example.text]) {
        expect(text.split('**').length % 2).toBe(1)
      }
    }
  })
})
