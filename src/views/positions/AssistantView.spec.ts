import { mount, type VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import PitchPlayer from '@/components/PitchPlayer.vue'
import { callFor } from '@/assistantCall'

import AssistantView from './AssistantView.vue'

/**
 * Modun sözleşmesi: KARAR FAZINDA hiçbir şey ele verilmez, her şey VAR
 * incelemesinde açılır (docs/04-frontend-spec.md S18). Bu dosya onu kilitler;
 * geri bildirimi yanlışlıkla karar fazına geri taşımak sessizce modun ölçtüğü
 * şeyi bozardı.
 */
function render() {
  return mount(AssistantView, {
    global: {
      stubs: { RouterLink: true, SiteFooter: true, PitchPlayer: true, AppIcon: true },
    },
  })
}

function currentScene(wrapper: VueWrapper) {
  return wrapper.findComponent(PitchPlayer).props('scene') as { id: string; title: string }
}

async function press(wrapper: VueWrapper, label: string) {
  const button = wrapper.findAll('button').find((b) => b.text().includes(label))
  expect(button, `"${label}" düğmesi bulunamadı`).toBeTruthy()
  await button!.trigger('click')
}

/** Üç kararı verir; `rightAnswers` false ise bilerek tersini seçer. */
async function playRound(wrapper: VueWrapper, rightAnswers: boolean) {
  const titles: string[] = []
  for (let i = 0; i < 3; i++) {
    const scene = currentScene(wrapper)
    titles.push(scene.title)
    const truth = callFor(scene as never)
    const wanted = rightAnswers ? truth : truth === 'flag' ? 'play' : 'flag'
    await press(wrapper, wanted === 'flag' ? 'Bayrak' : 'Devam')

    // Karar fazının tamamı boyunca ne damga ne gerekçe ne de başlık çıkar.
    expect(wrapper.text()).not.toContain('Doğru karar')
    expect(wrapper.text()).not.toContain('Yanlış karar')
    expect(wrapper.text()).not.toContain(scene.title)
    expect(wrapper.findComponent(PitchPlayer).props('hideHints')).toBe(true)

    await press(wrapper, '→')
  }
  return titles
}

describe('Yan hakem sensin', () => {
  it('karar fazında doğru/yanlış söylemez, ipuçları kapalıdır', async () => {
    const wrapper = render()
    await playRound(wrapper, true)
    // Üç karardan sonra inceleme açılır.
    expect(wrapper.text()).toContain('VAR incelemesi')
  })

  it('incelemede senin kararın ile olması gereken yan yana durur', async () => {
    const wrapper = render()
    const titles = await playRound(wrapper, true)

    expect(wrapper.text()).toContain('Senin kararın')
    expect(wrapper.text()).toContain('Olması gereken')
    expect(wrapper.text()).toContain('Doğru karar')
    // İncelemede başlık ve ipuçları geri gelir.
    expect(wrapper.text()).toContain(titles[0])
    expect(wrapper.findComponent(PitchPlayer).props('hideHints')).toBeFalsy()
  })

  it('inceleme sırası karar sırasıyla aynıdır', async () => {
    const wrapper = render()
    const titles = await playRound(wrapper, true)
    for (const title of titles) {
      expect(wrapper.text()).toContain(title)
      await press(wrapper, '→')
    }
  })

  it('skor kararlardan türetilir: üçü doğru 3/3, üçü yanlış 0/3', async () => {
    const dogru = render()
    await playRound(dogru, true)
    for (let i = 0; i < 3; i++) await press(dogru, '→')
    expect(dogru.text()).toContain('3 / 3')

    const yanlis = render()
    await playRound(yanlis, false)
    expect(yanlis.text()).toContain('Yanlış karar')
    for (let i = 0; i < 3; i++) await press(yanlis, '→')
    expect(yanlis.text()).toContain('0 / 3')
  })

  it('yeni tur karar fazına döner ve skoru sıfırlar', async () => {
    const wrapper = render()
    await playRound(wrapper, true)
    for (let i = 0; i < 3; i++) await press(wrapper, '→')
    await press(wrapper, 'Yeni üç pozisyon')

    expect(wrapper.text()).toContain('Yan hakem sensin')
    expect(wrapper.text()).not.toContain('VAR incelemesi')
    expect(wrapper.findComponent(PitchPlayer).props('hideHints')).toBe(true)
  })
})
