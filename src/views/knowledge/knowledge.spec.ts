import { describe, expect, it } from 'vitest'

import { CARDS } from '@/knowledge'
import { normalize, searchCards } from '@/knowledgeSearch'

const ids = (query: string) => searchCards(CARDS, query).map((card) => card.id)

describe('bilgi bankası', () => {
  it('kartların kimliği tekil, alanları dolu ve vurgu işaretleri eşli', () => {
    expect(new Set(CARDS.map((card) => card.id)).size).toBe(CARDS.length)
    for (const card of CARDS) {
      expect(card.question && card.answer && card.pages && card.section).toBeTruthy()
      expect(card.keywords.length).toBeGreaterThan(0)
      expect(card.answer.split('**').length % 2).toBe(1)
    }
  })

  it('Türkçe karakter ve büyük harf fark etmez', () => {
    expect(normalize('GERİ PAS Çelme')).toBe('geri pas celme')
    expect(ids('röveşata')).toEqual(ids('rovesata'))
    expect(ids('röveşata')[0]).toBe('k12-15')
  })

  it('duruma göre doğru kart üstte gelir', () => {
    expect(ids('kaleci 8 saniye')[0]).toBe('k12-13')
    expect(ids('geri pas')).toContain('k12-11')
    expect(ids('elle gol olur mu')).toContain('k12-7')
  })

  it('ek almış kelime de bulunur', () => {
    expect(ids('taçtan kaleciye')).toContain('k12-11')
    expect(ids('tükürmek')).toContain('k12-3')
  })

  it('boş aramada hepsi, ilgisiz aramada hiçbiri döner', () => {
    expect(ids('')).toHaveLength(CARDS.length)
    expect(ids('basketbol')).toEqual([])
  })
})
