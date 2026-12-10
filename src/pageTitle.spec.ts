/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { pageTitle } from './pageTitle'

describe('sayfa başlıkları ve site haritası', () => {
  it('kural sayfası kendi adını taşır', () => {
    expect(pageTitle('law', { no: '11' })).toBe('Kural 11: Ofsayt — NextQuiz')
    expect(pageTitle('privacy')).toBe('Gizlilik Politikası — NextQuiz')
    expect(pageTitle('exams')).toBe('Sınav: kısa, orta ve uzun deneme — NextQuiz')
  })

  it('bilinmeyen sayfa ana başlığa düşer', () => {
    expect(pageTitle('home')).toBe('NextQuiz — Futbol Oyun Kuralları')
    expect(pageTitle('law', { no: '99' })).toBe('NextQuiz — Futbol Oyun Kuralları')
  })

  it('site haritası 17 kuralın hepsini listeler', () => {
    const map = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf-8')
    for (let no = 1; no <= 17; no++) {
      expect(map).toContain(`<loc>https://nextquiz.online/kurallar/${no}</loc>`)
    }
  })
})
