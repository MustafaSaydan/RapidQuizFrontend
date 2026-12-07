/** Bugünkü cevapların cihazda hatırlanması — docs/04 S12. Depo kapalıysa sessizce geçilir. */
import type { DailyAnswer } from '@/api/types'

const KEY = 'rq_daily'

type Answers = Record<string, DailyAnswer>

/** Yalnızca verilen güne ait cevaplar döner (soru kimliğine göre). */
export function readDaily(date: string): Answers {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return saved?.date === date && saved.answers ? (saved.answers as Answers) : {}
  } catch {
    return {}
  }
}

export function saveDaily(questionId: string, answer: DailyAnswer): void {
  try {
    const answers = { ...readDaily(answer.date), [questionId]: answer }
    localStorage.setItem(KEY, JSON.stringify({ date: answer.date, answers }))
  } catch {
    /* gizli pencere ya da dolu depo: hatırlanmaz */
  }
}
