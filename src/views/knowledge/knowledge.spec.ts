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

  it('17 oyun kuralının hepsinde kart vardır', () => {
    const laws = new Set(CARDS.map((card) => card.law))
    for (let no = 1; no <= 17; no += 1) expect(laws.has(no)).toBe(true)
  })

  it('kartlar kural numarasına göre sıralıdır', () => {
    // Arama boşken liste kural kural okunur; sıra bozulursa başlıklar tekrarlar.
    const laws = CARDS.map((card) => card.law)
    expect(laws).toEqual([...laws].sort((a, b) => a - b))
  })

  it('görünen metin TFF terimlerini kullanır', () => {
    // Günlük karşılıklar yalnızca `keywords` içinde serbesttir: kullanıcı
    // "korner" yazıp arar, kart "köşe vuruşu" der.
    const banned = ['ceza sahası', 'kale sahası', 'yarı saha', 'yan çizgi', 'korner', 'dolaylı']
    for (const card of CARDS) {
      const shown = `${card.section} ${card.question} ${card.answer}`.toLocaleLowerCase('tr')
      for (const term of banned) {
        if (term === 'yarı saha' && shown.includes('orta saha çizgisi')) continue
        expect(shown, `${card.id}: ${term}`).not.toContain(term)
      }
    }
  })

  it('günlük kelimelerle de kart bulunur', () => {
    expect(ids('korner')).not.toEqual([])
    expect(ids('taç atışı mesafe')).not.toEqual([])
    expect(ids('penaltı kaleci çizgi')).not.toEqual([])
  })

  it('soru kelimeleri sonucu boşaltmaz', () => {
    // "kaç", "neden", "kime" hiçbir kartta geçmez; atılmasalardı bu doğal
    // sorular sıfır sonuç döndürürdü.
    expect(ids('devre arası kaç dakika')).not.toEqual([])
    expect(ids('ilave süre neden verilir')).not.toEqual([])
    expect(ids('barajda kaç metre')).not.toEqual([])
  })

  it('protokol bölümleri de kapsanır', () => {
    // Bu kartlar bir Oyun Kuralı metninden değil, kitabın protokol
    // bölümlerinden gelir; kitabın atıf verdiği kurala bağlanmışlardır.
    const protokol = CARDS.filter((card) => card.section.startsWith('Protokol:'))
    const varKartlari = CARDS.filter((card) => card.section.startsWith('VAR protokolü'))
    expect(varKartlari.length).toBeGreaterThanOrEqual(15)
    expect(new Set(protokol.map((card) => card.section)).size).toBeGreaterThanOrEqual(5)
  })

  it('terimler sözlüğü kapsanır ve aranabilir', () => {
    const sozluk = CARDS.filter((card) => card.section === 'Terimler sözlüğü')
    expect(sozluk.length).toBeGreaterThanOrEqual(25)
    // Sözlük maddeleri kesişen nitelikte; her biri en çok ilgilendirdiği
    // kurala bağlanır, bu yüzden tek bir kurala yığılmamalıdır.
    expect(new Set(sozluk.map((card) => card.law)).size).toBeGreaterThanOrEqual(8)
    expect(ids('acımasızlık')).not.toEqual([])
    expect(ids('oynama mesafesi')).not.toEqual([])
    expect(ids('su molası serinleme')).not.toEqual([])
    expect(ids('tatil erteleme farkı')).not.toEqual([])
  })

  it('protokol konuları aranabilir', () => {
    expect(ids('sahada inceleme OFR')).not.toEqual([])
    expect(ids('TV işareti ceza')).not.toEqual([])
    expect(ids('sadece kaptan')).not.toEqual([])
    expect(ids('sin bin süre')).not.toEqual([])
    expect(ids('saha dışı tedavi bir dakika')).not.toEqual([])
    expect(ids('beyin sarsıntısı değişikliği')).not.toEqual([])
  })

  it('ek almış sorgu kısa kökü de bulur', () => {
    // "taçta" kökten uzun; kısaltma tek başına "taç"ı tutmaz.
    expect(ids('taçta rakip mesafe')).not.toEqual([])
    expect(ids('ofsayttan')).not.toEqual([])
  })
})
