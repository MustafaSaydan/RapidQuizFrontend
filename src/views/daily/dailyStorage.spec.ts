import { beforeEach, describe, expect, it } from 'vitest'

import { readDaily, saveDaily } from './dailyStorage'

const answer = {
  date: '2026-12-04',
  is_correct: true,
  correct_choice_id: 'c_1',
  selected_choice_id: 'c_1',
  explanation: null,
  law: 11,
}

describe('günün pozisyonu hafızası', () => {
  beforeEach(() => localStorage.clear())

  it('aynı gün ve soru için cevabı döner', () => {
    saveDaily('q_1', answer)
    expect(readDaily('2026-12-04', 'q_1')).toEqual(answer)
  })

  it('gün ya da soru değiştiyse boş döner', () => {
    saveDaily('q_1', answer)
    expect(readDaily('2026-12-05', 'q_1')).toBeNull()
    expect(readDaily('2026-12-04', 'q_2')).toBeNull()
  })

  it('bozuk veride çökmez', () => {
    localStorage.setItem('rq_daily', '{bozuk')
    expect(readDaily('2026-12-04', 'q_1')).toBeNull()
  })
})
