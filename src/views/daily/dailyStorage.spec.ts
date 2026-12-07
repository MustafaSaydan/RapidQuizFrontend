import { beforeEach, describe, expect, it } from 'vitest'

import { readDaily, saveDaily } from './dailyStorage'

const answer = {
  date: '2026-12-07',
  is_correct: true,
  correct_choice_id: 'c_1',
  selected_choice_id: 'c_1',
  explanation: null,
  law: 11,
}

describe('günün pozisyonu hafızası', () => {
  beforeEach(() => localStorage.clear())

  it('aynı günün cevapları birlikte tutulur', () => {
    saveDaily('q_1', answer)
    saveDaily('q_2', { ...answer, law: 12 })
    expect(Object.keys(readDaily('2026-12-07'))).toEqual(['q_1', 'q_2'])
  })

  it('gün değişince boş döner', () => {
    saveDaily('q_1', answer)
    expect(readDaily('2026-12-08')).toEqual({})
  })

  it('bozuk ya da eski biçimli veride çökmez', () => {
    localStorage.setItem('rq_daily', '{bozuk')
    expect(readDaily('2026-12-07')).toEqual({})
    localStorage.setItem('rq_daily', JSON.stringify({ questionId: 'q_1', answer }))
    expect(readDaily('2026-12-07')).toEqual({})
  })
})
