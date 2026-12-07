import { describe, expect, it } from 'vitest'

import { lawQuery, parseLaw } from './lawQuery'

describe('kural sorgusu', () => {
  it('yalnızca 1–17 kabul edilir', () => {
    expect(parseLaw('11')).toBe(11)
    for (const bad of [undefined, '', '0', '18', '2.5', 'x']) expect(parseLaw(bad)).toBeUndefined()
  })

  it('kural yoksa sorgu boştur', () => {
    expect(lawQuery(null)).toEqual({})
    expect(lawQuery(14)).toEqual({ law: '14' })
  })
})
