import { describe, expect, it } from 'vitest'

import { chunkForSpeech, pickTurkishVoice, stripEmphasis } from './speech'

describe('stripEmphasis', () => {
  it('vurgu isaretlerini atar', () => {
    expect(stripEmphasis('Taç çizgisi **90–120 m** olur.')).toBe('Taç çizgisi 90–120 m olur.')
  })
})

describe('chunkForSpeech', () => {
  it('kisa metni tek parca birakir', () => {
    expect(chunkForSpeech('Top yuvarlaktır.')).toEqual(['Top yuvarlaktır.'])
  })

  it('bos metinde parca uretmez', () => {
    expect(chunkForSpeech('   ')).toEqual([])
  })

  it('uzun metni cumle sinirindan boler', () => {
    const cumle = 'Bu bir cümledir ve biraz uzundur.'
    const parcalar = chunkForSpeech([cumle, cumle, cumle].join(' '), 70)
    expect(parcalar.length).toBeGreaterThan(1)
    parcalar.forEach((parca) => expect(parca.length).toBeLessThanOrEqual(70))
  })

  it('kelimeyi ortasindan kesmez', () => {
    const parcalar = chunkForSpeech('Birinci cümle. İkinci cümle. Üçüncü cümle.', 20)
    parcalar.forEach((parca) => expect(parca.trim()).toBe(parca))
    expect(parcalar.join(' ')).toBe('Birinci cümle. İkinci cümle. Üçüncü cümle.')
  })

  it('vurguyu da temizler', () => {
    expect(chunkForSpeech('**Kalın** yazı.')).toEqual(['Kalın yazı.'])
  })
})

describe('pickTurkishVoice', () => {
  const ses = (lang: string, localService = false) =>
    ({ lang, localService, name: lang }) as SpeechSynthesisVoice

  it('turkce ses yoksa null doner', () => {
    expect(pickTurkishVoice([ses('en-US'), ses('de-DE')])).toBeNull()
  })

  it('turkce sesi secer', () => {
    expect(pickTurkishVoice([ses('en-US'), ses('tr-TR')])?.lang).toBe('tr-TR')
  })

  it('cihazdaki sesi uzaktakine tercih eder', () => {
    const secilen = pickTurkishVoice([ses('tr-TR'), ses('tr-TR', true)])
    expect(secilen?.localService).toBe(true)
  })
})
