import { describe, expect, it } from 'vitest'

import { seededOrder } from './shuffle'
import { POSITIONS } from './positions'

describe('seededOrder', () => {
  it('her dizini bir kez içerir', () => {
    const order = seededOrder(4, 'poz-11-2')
    expect([...order].sort()).toEqual([0, 1, 2, 3])
  })

  it('aynı tohum aynı sırayı verir', () => {
    expect(seededOrder(4, 'poz-11-2')).toEqual(seededOrder(4, 'poz-11-2'))
  })

  it('boş ve tek elemanlı dizide çalışır', () => {
    expect(seededOrder(0, 'x')).toEqual([])
    expect(seededOrder(1, 'x')).toEqual([0])
  })

  it('sahnelerin çoğunda doğru cevabı ilk sıradan kaldırır', () => {
    // Asıl dert buydu: 19 sahnenin hepsinde answer 0. Karıştırmadan sonra
    // doğru cevabın hep başta olmaması yeter; her birinde yer değiştirmesi
    // şart değil (4 şıkta 1/4 ihtimalle başta kalır).
    const basta = POSITIONS.filter((p) => seededOrder(p.choices.length, p.id)[0] === p.answer)
    expect(basta.length).toBeLessThan(POSITIONS.length / 2)
  })

  it('veri gerçekten hep 0 cevaplı — karıştırma bu yüzden gerekli', () => {
    expect(POSITIONS.every((p) => p.answer === 0)).toBe(true)
  })
})
