import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, ref, h } from 'vue'

import { useQuestionTimer } from './useQuestionTimer'

/** Zamanlayıcıyı bir bileşen bağlamında kurar (onMounted gerekiyor). */
function setup(deadlineOffsetMs: number | null, onTimeout = vi.fn()) {
  const deadlineAt = ref<number | null>(
    deadlineOffsetMs === null ? null : Date.now() + deadlineOffsetMs,
  )
  const timeLimitMs = ref(5000)
  const active = ref(true)
  let api: ReturnType<typeof useQuestionTimer>

  const wrapper = mount(
    defineComponent({
      setup() {
        api = useQuestionTimer({ deadlineAt, timeLimitMs, active, onTimeout })
        return () => h('div')
      },
    }),
  )

  return { wrapper, deadlineAt, timeLimitMs, active, onTimeout, api: api! }
}

beforeEach(() => {
  // jsdom'da rAF'i öngörülebilir kılmak için tek karelik stub.
  vi.stubGlobal('requestAnimationFrame', () => 1)
  vi.stubGlobal('cancelAnimationFrame', () => undefined)
})

describe('useQuestionTimer', () => {
  it('kalan süreyi bitiş anından hesaplar', () => {
    const { api } = setup(5000)

    expect(api.remainingMs.value).toBeGreaterThan(4900)
    expect(api.remainingMs.value).toBeLessThanOrEqual(5000)
    expect(api.progress.value).toBeCloseTo(1, 1)
    expect(api.seconds.value).toBe(5)
  })

  it('süre dolduğunda onTimeout yalnızca bir kez çağrılır', () => {
    const onTimeout = vi.fn()
    const { api } = setup(-10, onTimeout)

    expect(onTimeout).toHaveBeenCalledTimes(1)

    api.compute()
    api.compute()

    expect(onTimeout).toHaveBeenCalledTimes(1)
    expect(api.remainingMs.value).toBe(0)
    expect(api.progress.value).toBe(0)
  })

  it('yeni soruda zaman aşımı kilidi sıfırlanır', async () => {
    const onTimeout = vi.fn()
    const { deadlineAt, wrapper } = setup(-10, onTimeout)
    expect(onTimeout).toHaveBeenCalledTimes(1)

    deadlineAt.value = Date.now() - 20
    await wrapper.vm.$nextTick()

    expect(onTimeout).toHaveBeenCalledTimes(2)
  })

  it('oyun cevap verilebilir durumda değilken zaman aşımı tetiklenmez', () => {
    const onTimeout = vi.fn()
    const deadlineAt = ref<number | null>(Date.now() - 10)
    const timeLimitMs = ref(5000)
    const active = ref(false)

    mount(
      defineComponent({
        setup() {
          useQuestionTimer({ deadlineAt, timeLimitMs, active, onTimeout })
          return () => h('div')
        },
      }),
    )

    expect(onTimeout).not.toHaveBeenCalled()
  })

  it('geri bildirim gecikmesi yüzünden süre limitin üstündeyken halka taşmaz', () => {
    const { api } = setup(5600)

    expect(api.remainingMs.value).toBeGreaterThan(5000)
    expect(api.progress.value).toBe(1)
  })

  it('soru yokken sayaç sıfırdır', () => {
    const { api } = setup(null)

    expect(api.remainingMs.value).toBe(0)
    expect(api.seconds.value).toBe(0)
  })
})

describe('geri bildirim penceresi', () => {
  it('saniye gösterimi süre limitini aşmaz', () => {
    const { api } = setup(5600)

    expect(api.seconds.value).toBe(5)
  })
})
