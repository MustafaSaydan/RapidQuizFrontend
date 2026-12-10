import { describe, expect, it } from 'vitest'

import { POSITIONS, positionAt, type Actor } from '@/positions'

const actor = (path: Actor['path']): Actor => ({ id: 'x', kind: 'ball', path })

describe('positionAt', () => {
  it('kareler arasında doğrusal geçer', () => {
    const a = actor([
      { t: 0, x: 0, y: 0 },
      { t: 1000, x: 100, y: 50 },
    ])
    expect(positionAt(a, 500)).toEqual({ x: 50, y: 25 })
  })

  it('ilk karenin öncesinde ilk kareyi, son karenin sonrasında son kareyi verir', () => {
    // Sahne bitince oyuncular ekrandan kaybolmamalı: son kare kalır.
    const a = actor([
      { t: 200, x: 10, y: 10 },
      { t: 800, x: 90, y: 90 },
    ])
    expect(positionAt(a, 0)).toEqual({ x: 10, y: 10 })
    expect(positionAt(a, 5000)).toEqual({ x: 90, y: 90 })
  })

  it('aynı anlı iki kare sıfıra bölme yapmaz', () => {
    const a = actor([
      { t: 500, x: 10, y: 10 },
      { t: 500, x: 20, y: 20 },
      { t: 900, x: 30, y: 30 },
    ])
    const at = positionAt(a, 500)
    expect(Number.isFinite(at.x)).toBe(true)
    expect(Number.isFinite(at.y)).toBe(true)
  })

  it('karesiz aktörde çökmez', () => {
    expect(positionAt(actor([]), 100)).toEqual({ x: 0, y: 0 })
  })
})

describe('pozisyon verisi', () => {
  it('kimlikler benzersizdir', () => {
    const ids = POSITIONS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('her pozisyonda top ve en az bir hücum oyuncusu vardır', () => {
    for (const scene of POSITIONS) {
      expect(scene.actors.some((a) => a.kind === 'ball')).toBe(true)
      expect(scene.actors.some((a) => a.kind === 'attack')).toBe(true)
    }
  })

  it('doğru şık sıradadır ve dört şık vardır', () => {
    // Şık sayısı oyunun geri kalanıyla aynı olmalı; cevap indeksi taşarsa
    // ekran sessizce "hepsi yanlış" gösterirdi.
    for (const scene of POSITIONS) {
      expect(scene.choices).toHaveLength(4)
      expect(scene.answer).toBeGreaterThanOrEqual(0)
      expect(scene.answer).toBeLessThan(scene.choices.length)
    }
  })

  it('kareler zaman sırasındadır ve süreyi aşmaz', () => {
    for (const scene of POSITIONS) {
      for (const a of scene.actors) {
        const times = a.path.map((k) => k.t)
        expect(times).toEqual([...times].sort((x, y) => x - y))
        expect(Math.max(...times)).toBeLessThanOrEqual(scene.durationMs)
      }
    }
  })

  it('aktörler saha kutusunun içinde kalır', () => {
    // Kutu 320×200. Dışarı çıkan bir aktör ekranda kaybolur, kimse fark etmez.
    for (const scene of POSITIONS) {
      for (const a of scene.actors) {
        for (const k of a.path) {
          expect(k.x).toBeGreaterThanOrEqual(0)
          expect(k.x).toBeLessThanOrEqual(320)
          expect(k.y).toBeGreaterThanOrEqual(0)
          expect(k.y).toBeLessThanOrEqual(200)
        }
      }
    }
  })

  it('oyuncular birbirinin altında kaybolmaz', () => {
    // İki oyuncu dairesi r=9.5. Merkezleri 19'dan yakınsa biri diğerini
    // tamamen örter ve ekrandan silinmiş gibi görünür — ölçülmüş bir hata:
    // ilk sahnede 9 numara sonda kalecinin altında kaybolmuştu.
    const MIN = 19
    const violations: string[] = []
    for (const scene of POSITIONS) {
      const players = scene.actors.filter((a) => a.kind !== 'ball')
      const times = new Set<number>([0, scene.durationMs])
      for (const a of scene.actors) for (const k of a.path) times.add(k.t)

      for (const t of times) {
        for (let i = 0; i < players.length; i++) {
          for (let j = i + 1; j < players.length; j++) {
            const p = positionAt(players[i], t)
            const q = positionAt(players[j], t)
            const d = Math.hypot(p.x - q.x, p.y - q.y)
            if (d < MIN) {
              violations.push(
                `${scene.id}: ${players[i].id}/${players[j].id} ${t} ms → ${d.toFixed(1)}`,
              )
            }
          }
        }
      }
    }
    // Tek tek değil topluca: ilk çakışmada durmak, kalanları tur tur
    // aratır.
    expect(violations).toEqual([])
  })

  it('işaret pencereleri geçerlidir', () => {
    for (const scene of POSITIONS) {
      for (const m of scene.marks) {
        expect(m.from).toBeLessThan(m.to)
        if (m.kind === 'highlight') {
          expect(scene.actors.some((a) => a.id === m.actor)).toBe(true)
        }
      }
    }
  })

  it('TFF terimleri kullanılır', () => {
    // Bilgi bankasındaki kuralın aynısı: görünen metin resmî terimi kullanır.
    const banned: Array<[RegExp, string]> = [
      [/ceza sahası/i, 'ceza alanı'],
      [/kale sahası/i, 'kale alanı'],
      [/yan çizgi/i, 'taç çizgisi'],
      [/korner/i, 'köşe vuruşu'],
      [/dolaylı serbest/i, 'endirekt serbest vuruş'],
    ]
    for (const scene of POSITIONS) {
      const text = [scene.title, scene.brief, scene.question, scene.explanation, ...scene.choices].join(' ')
      for (const [pattern, correct] of banned) {
        expect(pattern.test(text), `${scene.id}: "${correct}" kullanılmalı`).toBe(false)
      }
    }
  })
})
