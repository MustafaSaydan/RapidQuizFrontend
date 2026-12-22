import { beforeEach, describe, expect, it } from 'vitest'

import {
  MAX_LENGTH,
  MIN_LENGTH,
  isValidNickname,
  normalizeNickname,
  rememberNickname,
  storedNickname,
} from './nickname'

describe('normalizeNickname', () => {
  it('bastaki ve sondaki bosluklari atar', () => {
    expect(normalizeNickname('  kaplan  ')).toBe('kaplan')
  })

  it('aradaki bosluk dizisini teke indirir', () => {
    expect(normalizeNickname('hizli   kaplan')).toBe('hizli kaplan')
  })
})

describe('isValidNickname', () => {
  it('kisa adi reddeder', () => {
    expect(isValidNickname('a')).toBe(false)
  })

  it('sinir degerleri kabul eder', () => {
    expect(isValidNickname('a'.repeat(MIN_LENGTH))).toBe(true)
    expect(isValidNickname('a'.repeat(MAX_LENGTH))).toBe(true)
  })

  it('uzun adi reddeder', () => {
    expect(isValidNickname('a'.repeat(MAX_LENGTH + 1))).toBe(false)
  })

  it('yalnizca bosluktan olusan adi reddeder', () => {
    expect(isValidNickname('   ')).toBe(false)
  })
})

describe('hatirlanan ad', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('yazildigi gibi geri okunur', () => {
    rememberNickname('hizli_kaplan')
    expect(storedNickname()).toBe('hizli_kaplan')
  })

  it('hic yazilmadiysa bos doner', () => {
    expect(storedNickname()).toBe('')
  })
})
