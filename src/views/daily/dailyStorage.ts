/** Bugünkü cevabın cihazda hatırlanması — docs/04 S12. Depo kapalıysa sessizce geçilir. */
import type { DailyAnswer } from '@/api/types'

const KEY = 'rq_daily'

export function readDaily(date: string, questionId: string): DailyAnswer | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return saved && saved.questionId === questionId && saved.answer.date === date
      ? (saved.answer as DailyAnswer)
      : null
  } catch {
    return null
  }
}

export function saveDaily(questionId: string, answer: DailyAnswer): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ questionId, answer }))
  } catch {
    /* gizli pencere ya da dolu depo: hatırlanmaz */
  }
}
