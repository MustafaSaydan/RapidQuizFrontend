/** 5 saniyelik soru zamanlayıcısı — docs/04-frontend-spec.md §5.
 *
 *  Kurallar:
 *  - Sayaç `setInterval` ile düşürülmez; her karede kalan süre bitiş anından
 *    yeniden hesaplanır. Böylece kare atlamaları birikerek sapma üretmez.
 *  - Bitiş anı sunucudan gelen `remaining_ms` ile kurulur (store), bu yüzden
 *    istemci saatinin kaymış olması oyunu etkilemez.
 *  - Sekme arka plandayken requestAnimationFrame durur ama süre akmaya devam
 *    eder; sekmeye dönüldüğünde ilk hesap doğru sonucu verir ve gerekiyorsa
 *    zaman aşımı hemen tetiklenir.
 *  - onTimeout her soru için en fazla bir kez çağrılır.
 */

import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

export interface QuestionTimerOptions {
  deadlineAt: Ref<number | null>
  timeLimitMs: Ref<number>
  /** Yalnızca cevap verilebilir durumdayken sayar. */
  active: Ref<boolean>
  onTimeout: () => void
}

export function useQuestionTimer(options: QuestionTimerOptions) {
  const remainingMs = ref(0)
  /** 1 → süre tam, 0 → bitti. Halka çizimi bunu kullanır. */
  const progress = ref(1)
  const seconds = ref(0)

  let frame = 0
  let firedFor: number | null = null

  function compute(): void {
    const deadline = options.deadlineAt.value
    const limit = Math.max(1, options.timeLimitMs.value)

    if (deadline === null) {
      remainingMs.value = 0
      progress.value = 0
      seconds.value = 0
      return
    }

    const remaining = Math.max(0, deadline - Date.now())
    remainingMs.value = remaining
    // Geri bildirim gecikmesi yüzünden kalan süre kısa bir an limitin üstünde
    // olabilir (sözleşme §2.5); halka taşmasın ve 5 saniyelik oyunda "6" yazmasın
    // diye hem oran hem de saniye limitle sınırlanır.
    progress.value = Math.min(1, remaining / limit)
    seconds.value = Math.ceil(Math.min(remaining, limit) / 1000)

    if (remaining <= 0 && options.active.value && firedFor !== deadline) {
      firedFor = deadline
      options.onTimeout()
    }
  }

  function loop(): void {
    compute()
    frame = requestAnimationFrame(loop)
  }

  function onVisibilityChange(): void {
    if (document.visibilityState === 'visible') compute()
  }

  onMounted(() => {
    compute()
    frame = requestAnimationFrame(loop)
    document.addEventListener('visibilitychange', onVisibilityChange)
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange', onVisibilityChange)
  })

  // Yeni soru: zaman aşımı kilidi sıfırlanır ve kalan süre hemen güncellenir.
  watch(
    () => options.deadlineAt.value,
    () => {
      firedFor = null
      compute()
    },
  )

  return { remainingMs, progress, seconds, compute }
}
