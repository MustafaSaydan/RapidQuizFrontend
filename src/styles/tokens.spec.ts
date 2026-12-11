import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

/**
 * `text-base` yazılmasını engeller.
 *
 * tailwind.config.js renkleri tasarım belirteçlerinden alır ve bunlardan biri
 * `base: var(--bg-base)` — yani sayfa arka planı. Tailwind bu ad için hem
 * punto (`font-size: 1rem`) hem RENK kuralı üretir; `text-base` yazan bir öğe
 * metnini arka planla aynı renge boyar ve **görünmez olur**.
 *
 * Yanında `text-primary` varsa renk kurtulur, ama bu tesadüftür: sıralama
 * Tailwind'in ürettiği CSS'e bağlıdır, sınıf sırasına değil.
 *
 * 12.12.2026'da ölçüldü: senaryo sorusunun gövdesi ve Günün Pozisyonu
 * ekranındaki "Hakemin kararı ne olmalı?" başlığı bu yüzden görünmüyordu.
 * Punto isteniyorsa `text-[16px]` yazılır.
 */
const TUZAK = /\btext-base\b/

function vueDosyalari(klasor: string): string[] {
  return readdirSync(klasor).flatMap((ad) => {
    const yol = join(klasor, ad)
    if (statSync(yol).isDirectory()) return vueDosyalari(yol)
    return ad.endsWith('.vue') ? [yol] : []
  })
}

describe('tasarım belirteçleri', () => {
  it('hiçbir bileşen `text-base` kullanmaz (renk tuzağı)', () => {
    const suclular = vueDosyalari('src').filter((yol) =>
      readFileSync(yol, 'utf8')
        .split('\n')
        // Açıklama satırlarında adı geçebilir; aranan şey sınıf kullanımıdır.
        .some((satir) => TUZAK.test(satir) && !satir.trimStart().startsWith('//')),
    )

    expect(suclular).toEqual([])
  })
})
