import { describe, expect, it } from 'vitest'

import { ASSISTANT_CALLS, ROUND_SIZE, assistantPool, callFor, pickRound } from './assistantCall'
import { POSITIONS } from './positions'

describe('yan hakem havuzu', () => {
  it('yalnızca eşlemesi olan sahneleri alır', () => {
    const havuz = assistantPool()
    expect(havuz).toHaveLength(Object.keys(ASSISTANT_CALLS).length)
    for (const sahne of havuz) expect(callFor(sahne)).toBeDefined()
  })

  it('havuzdaki her sahne Kural 11 sahnesidir', () => {
    for (const sahne of assistantPool()) expect(sahne.law).toBe(11)
  })

  it('bayrak ve devam sayısı eşittir — tek yönlü tahmin işe yaramasın', () => {
    // Sayı sabit yazılmıyor: havuz büyüdükçe test kendini uyarlasın ama
    // DENGE bozulursa düşsün. Biri ağır bassaydı hep o yanıt verilir,
    // alıştırma ölçmek istediği şeyi ölçmezdi.
    const kararlar = assistantPool().map((p) => callFor(p))
    const bayrak = kararlar.filter((k) => k === 'flag').length
    const devam = kararlar.filter((k) => k === 'play').length
    expect(bayrak).toBe(devam)
    expect(bayrak + devam).toBe(assistantPool().length)
  })

  it('havuz bir turu doldurmaya yeter ve tekrara zorlamaz', () => {
    expect(assistantPool().length).toBeGreaterThanOrEqual(ROUND_SIZE * 2)
  })

  it('poz-11-6 havuzda değildir: doğru karar penaltı, ikili soruya oturmaz', () => {
    expect(ASSISTANT_CALLS['poz-11-6']).toBeUndefined()
    expect(assistantPool().some((p) => p.id === 'poz-11-6')).toBe(false)
  })

  it('eşlemedeki her kimlik gerçekten bir sahnedir', () => {
    for (const id of Object.keys(ASSISTANT_CALLS)) {
      expect(POSITIONS.some((p) => p.id === id)).toBe(true)
    }
  })
})

describe('tur seçimi', () => {
  it('üç sahne verir ve tekrar etmez', () => {
    const tur = pickRound()
    expect(tur).toHaveLength(ROUND_SIZE)
    expect(new Set(tur.map((p) => p.id)).size).toBe(ROUND_SIZE)
  })

  it('hangi rastgelelik gelirse gelsin en az bir bayrak ve bir devam içerir', () => {
    // Uç değerler dahil: her zaman 0 ve her zaman ~1 dönen üreteçler
    // karıştırmayı iki uca da savurur.
    const ureticiler = [() => 0, () => 0.999999, () => 0.5, Math.random]
    for (const r of ureticiler) {
      for (let i = 0; i < 50; i++) {
        const kararlar = pickRound(assistantPool(), r).map((p) => callFor(p))
        expect(kararlar).toContain('flag')
        expect(kararlar).toContain('play')
      }
    }
  })

  it('kaynak havuzu değiştirmez', () => {
    const havuz = assistantPool()
    const once = havuz.map((p) => p.id)
    pickRound(havuz, () => 0.3)
    expect(havuz.map((p) => p.id)).toEqual(once)
  })
})
