/** Oyun durumu — docs/04-frontend-spec.md §4.
 *
 *  Kritik kurallar:
 *  - Doğru cevap hiçbir zaman istemcide hesaplanmaz; sunucunun `answer` yanıtı esastır.
 *  - Bir soru yalnızca `phase === 'question'` iken cevaplanabilir; ikinci tıklama yok sayılır.
 *  - Kalan süre `Date.now() + remaining_ms` ile kurulur. Sözleşme `deadline_at`'i de
 *    döndürür ama o sunucu saatindedir; `remaining_ms` sunucunun kendi hesabı olduğu
 *    için istemci saati kaymış olsa bile doğru çalışır (saat farkı düzeltmesi gerekmez).
 */

import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import { ApiError } from '@/api/client'
import {
  createExamSession,
  createChallenge,
  createChallengeSession,
  createScenarioSession,
  createSession,
  fetchSession,
  finishSession,
  startNextQuestion,
  submitAnswer,
  submitScore,
} from '@/api/endpoints'
import type {
  AnswerResult,
  CategoryBrief,
  ServedQuestion,
  SessionResult,
  SessionStartResponse,
} from '@/api/types'

/** `review`: yanlış cevabın açıklaması ekranda, oyuncu "Devam"ı bekliyor. */
export type GamePhase =
  | 'idle'
  | 'loading'
  | 'question'
  | 'feedback'
  | 'review'
  | 'finished'
  | 'error'

/** Tek bir sorunun sonucu. `unknown`: sayfa yenilendi, sıra bilinmiyor. */
export type QuestionOutcome = 'correct' | 'wrong' | 'timeout' | 'unknown'

const STORAGE_KEY = 'rq_session'
/** Doğru cevapta geri bildirim bu kadar görünür, sonra sıradaki soruya geçilir.
 *  Sunucu sıradaki sorunun süresini aynı kadar ileri kaydırır, böylece bu
 *  bekleme oyuncunun süresinden yenmez (API §2.5). Değer sunucudaki
 *  `QUIZ_FEEDBACK_DELAY_MS` ile aynı olmalıdır. */
export const FEEDBACK_MS = 600

interface StoredSession {
  sessionId: string
  token: string
}

function readStored(): StoredSession | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredSession) : null
  } catch {
    return null
  }
}

function writeStored(value: StoredSession | null): void {
  try {
    if (value) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    else sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Gizli sekmede depolama kapalı olabilir; oyun yine de oynanır.
  }
}

export const useGameStore = defineStore('game', () => {
  const sessionId = ref<string | null>(null)
  const token = ref<string | null>(null)
  const category = ref<CategoryBrief | null>(null)
  /** Tek kurallık yarışmada kural no; genel yarışmada null. */
  const law = ref<number | null>(null)
  /** Meydan okumadan açılan oyunda kod; genel yarışmada null (API §2.15).
   *  Sonuç ekranı buna bakıp "tabloya dön" bağlantısını gösterir. */
  const challengeCode = ref<string | null>(null)
  const totalQuestions = ref(20)
  const timeLimitMs = ref(5000)
  const maxScore = ref(4000)

  const question = ref<ServedQuestion | null>(null)
  const deadlineAt = ref<number | null>(null)

  const score = ref(0)
  const correctCount = ref(0)
  const wrongCount = ref(0)
  const timeoutCount = ref(0)
  const answeredCount = ref(0)

  const phase = ref<GamePhase>('idle')
  const lastAnswer = ref<AnswerResult | null>(null)
  const result = ref<SessionResult | null>(null)
  const error = ref<ApiError | null>(null)
  const selectedChoiceId = ref<string | null>(null)
  const lastEntryRank = ref<number | null>(null)
  /** Soru sırasına göre sonuçlar; `outcomes[0]` 1. sorunundur.
   *
   *  Sayaçlardan (correct/wrong/timeout) türetilemez: sayaçlar hangi sorunun
   *  ne olduğunu söylemez. Türetilince ilerleme noktaları önce bütün
   *  doğruları, sonra yanlışları boyuyordu — 1. soru yanlış, 2. doğru
   *  olduğunda doğru cevap kırmızı görünüyordu. */
  const outcomes = ref<QuestionOutcome[]>([])

  const index = computed(() => question.value?.index ?? 0)
  const isAnswerable = computed(() => phase.value === 'question' && question.value !== null)
  const hasSession = computed(() => sessionId.value !== null && token.value !== null)

  function reset(): void {
    sessionId.value = null
    token.value = null
    category.value = null
    law.value = null
    challengeCode.value = null
    question.value = null
    deadlineAt.value = null
    score.value = 0
    correctCount.value = 0
    wrongCount.value = 0
    timeoutCount.value = 0
    answeredCount.value = 0
    phase.value = 'idle'
    lastAnswer.value = null
    result.value = null
    error.value = null
    selectedChoiceId.value = null
    outcomes.value = []
    writeStored(null)
  }

  function applyQuestion(next: ServedQuestion | null): void {
    question.value = next
    selectedChoiceId.value = null
    // Önceki sorunun geri bildirimi yeni sorunun altında kalmasın: ekranda
    // "Doğru · +185" ile başka bir sorunun açıklaması duruyordu.
    lastAnswer.value = null
    deadlineAt.value = next ? Date.now() + next.remaining_ms : null
  }

  function fail(caught: unknown): never {
    const apiError =
      caught instanceof ApiError
        ? caught
        : new ApiError({ code: 'ERROR', message: 'Beklenmeyen bir hata oluştu.', status: 0 })
    error.value = apiError
    phase.value = 'error'
    throw apiError
  }

  /** `exam` verilirse sınav oturumu açılır; uzunluk ve süre formattan gelir. */
  /** Oturum başlatmanın ortak gövdesi; modları yalnızca istek ayırır. */
  async function begin(istek: () => Promise<SessionStartResponse>): Promise<void> {
    reset()
    phase.value = 'loading'
    try {
      const body = await istek()
      law.value = body.session.law ?? null
      challengeCode.value = body.session.challenge ?? null
      sessionId.value = body.session.id
      token.value = body.session.token
      category.value = body.session.category
      totalQuestions.value = body.session.total_questions
      timeLimitMs.value = body.session.time_limit_ms
      maxScore.value = body.session.max_score
      writeStored({ sessionId: body.session.id, token: body.session.token })
      applyQuestion(body.current_question)
      phase.value = 'question'
    } catch (caught) {
      fail(caught)
    }
  }

  function start(categorySlug: string, lawNo?: number, exam?: string): Promise<void> {
    return begin(() =>
      exam !== undefined
        ? createExamSession(categorySlug, exam)
        : lawNo === undefined
          ? createSession(categorySlug)
          : createSession(categorySlug, lawNo),
    )
  }

  /** Meydan okuma: kodun sorularını aynı sırayla oynatır (API §2.15).
   *  Soru seçimi sunucuda yapılmaz, kaynak oturumdan kopyalanır. */
  function startChallenge(code: string): Promise<void> {
    return begin(() => createChallengeSession(code))
  }

  /** Senaryo modu: uzun pozisyon soruları, soru başına 75 sn (API §2.13).
   *  Havuz sunucuda ayrıdır; kısa sorular bu modda hiç gelmez. */
  function startScenario(categorySlug: string): Promise<void> {
    return begin(() => createScenarioSession(categorySlug))
  }

  /** Sayfa yenilendiğinde ya da uygulama yeniden açıldığında oyunu sürdürür. */
  async function resume(id?: string): Promise<boolean> {
    const stored = readStored()
    const targetId = id ?? stored?.sessionId ?? null
    const targetToken = stored?.sessionId === targetId ? (stored?.token ?? null) : null
    if (!targetId || !targetToken) return false

    phase.value = 'loading'
    try {
      const body = await fetchSession(targetId, targetToken)
      sessionId.value = body.session.id
      token.value = targetToken
      category.value = body.session.category
      law.value = body.session.law ?? null
      // Sayfa yenilenince de bilinmeli: sonuç ekranı buna bakıp oyuncuyu
      // genel tabloya değil meydan okumanın tablosuna gönderiyor (API §2.15).
      challengeCode.value = body.session.challenge ?? null
      totalQuestions.value = body.session.total_questions
      score.value = body.session.score
      answeredCount.value = body.session.answered_count
      // Sunucu devam yanıtında soru soru sonuç vermez, yalnızca sayaç verir.
      // Hangi sorunun ne olduğunu uydurmak yerine bilinmiyor diyoruz.
      outcomes.value = Array.from<QuestionOutcome>({
        length: body.session.answered_count,
      }).fill('unknown')

      if (body.session.status === 'finished') {
        result.value = body.result ?? null
        applyQuestion(null)
        phase.value = 'finished'
        return true
      }

      // Bekletilen soru: oturum sürüyor ama soru damgalanmamış (§2.12).
      // Sayfa yenilendiğinde açıklama elimizde olmadığı için soruyu hemen
      // başlatıyoruz; "Devam"ı bekletmenin gösterecek bir şeyi olmazdı.
      if (!body.current_question) {
        const started = await startNextQuestion(body.session.id, targetToken)
        applyQuestion(started.question)
        phase.value = 'question'
        return true
      }

      applyQuestion(body.current_question)
      phase.value = 'question'
      return true
    } catch (caught) {
      if (caught instanceof ApiError && caught.isSessionLost) {
        reset()
        return false
      }
      fail(caught)
    }
  }

  async function send(choiceId: string | null, elapsedMs: number): Promise<void> {
    if (!sessionId.value || !token.value || !question.value) return
    const currentQuestion = question.value
    selectedChoiceId.value = choiceId
    // Önceki sorunun sonucu ekranda kalmasın: yanıt gelene kadar null.
    lastAnswer.value = null
    phase.value = 'feedback'

    try {
      const body = await submitAnswer(sessionId.value, token.value, {
        question_id: currentQuestion.id,
        selected_choice_id: choiceId,
        // Sunucu bu değeri kendi ölçümüyle sınırlar; sınır oturumun süresi + ağ toleransı.
        client_elapsed_ms: Math.min(Math.max(Math.round(elapsedMs), 0), timeLimitMs.value + 700),
        // Yanlışta sıradaki soru damgalanmaz: oyuncu açıklamayı okur, süre
        // "Devam"a basınca başlar (API §2.12). Kararı sunucu verir çünkü
        // doğruluk burada bilinmez.
        defer_next: 'on_wrong',
      })

      lastAnswer.value = body.answer
      // Noktalar soru sırasına göre boyanır; dizine yazmak tekrar gönderimde
      // de aynı yere denk gelir.
      outcomes.value[currentQuestion.index - 1] = body.answer.status === 'timeout'
        ? 'timeout'
        : body.answer.is_correct
          ? 'correct'
          : 'wrong'
      score.value = body.session.score
      correctCount.value = body.session.correct_count
      wrongCount.value = body.session.wrong_count
      timeoutCount.value = body.session.timeout_count
      answeredCount.value = body.session.answered_count

      if (body.result) result.value = body.result

      // Yanlış cevap: soru gelmedi ve damgalanmadı. Açıklama ekranda kalır,
      // beklemeyi oyuncu bitirir. 600 ms'de açıklama okunamıyordu.
      if (!body.next_question && body.session.status !== 'finished') {
        phase.value = 'review'
        return
      }

      // Geri bildirim 600 ms gösterilir; sıradaki sorunun süresi sunucuda bu kadar
      // ileriye kaydırıldığı için bu bekleme oyuncunun süresinden yenmez.
      await new Promise((resolve) => setTimeout(resolve, FEEDBACK_MS))

      if (body.next_question) {
        applyQuestion(body.next_question)
        phase.value = 'question'
      } else {
        applyQuestion(null)
        phase.value = 'finished'
      }
    } catch (caught) {
      if (caught instanceof ApiError && caught.needsResync) {
        await resume(sessionId.value)
        return
      }
      fail(caught)
    }
  }

  /** Kullanıcı bir seçeneğe bastı. */
  async function answer(choiceId: string): Promise<void> {
    if (!isAnswerable.value || !deadlineAt.value) return
    const elapsed = timeLimitMs.value - (deadlineAt.value - Date.now())
    await send(choiceId, elapsed)
  }

  /** Süre doldu: boş cevap gönderilir. */
  async function timeout(): Promise<void> {
    if (!isAnswerable.value) return
    await send(null, timeLimitMs.value)
  }

  /** "Devam": bekletilen sorunun süresi bu çağrıda başlar (API §2.12). */
  async function continueToNext(): Promise<void> {
    if (phase.value !== 'review' || !sessionId.value || !token.value) return
    const previous = phase.value
    phase.value = 'loading'
    try {
      const body = await startNextQuestion(sessionId.value, token.value)
      applyQuestion(body.question)
      phase.value = 'question'
    } catch (caught) {
      if (caught instanceof ApiError && caught.code === 'SESSION_ALREADY_FINISHED') {
        // Oyun bu arada bittiyse (erken bitirme, başka sekme) sonucu çek.
        await resume(sessionId.value)
        return
      }
      // Ağ hatası açıklamayı kaybetmesin: oyuncu yeniden basabilir.
      phase.value = previous
      throw caught
    }
  }

  async function finishEarly(): Promise<void> {
    if (!sessionId.value || !token.value) return
    phase.value = 'loading'
    try {
      const body = await finishSession(sessionId.value, token.value)
      result.value = body.result
      applyQuestion(null)
      phase.value = 'finished'
    } catch (caught) {
      fail(caught)
    }
  }

  /** Biten oyundan meydan okuma üretir ve kodunu döner (API §2.15).
   *
   *  Skoru da kaydeder: sunucu aynı uçta `ScoreEntry` oluşturuyor, bu yüzden
   *  ayrıca `saveScore` çağrılmaz — çağrılsaydı ikincisi 409 alırdı. */
  async function shareChallenge(nickname: string): Promise<string> {
    if (!sessionId.value || !token.value) throw new Error('Oturum yok')
    const body = await createChallenge(sessionId.value, token.value, nickname)
    if (result.value) result.value.score_submitted = true
    return body.challenge.code
  }

  async function saveScore(nickname: string): Promise<void> {
    if (!sessionId.value || !token.value) return
    const body = await submitScore(sessionId.value, token.value, nickname)
    if (result.value) result.value.score_submitted = true
    lastEntryRank.value = body.entry.rank
  }

  return {
    // durum
    sessionId,
    token,
    category,
    law,
    challengeCode,
    totalQuestions,
    timeLimitMs,
    maxScore,
    question,
    deadlineAt,
    score,
    correctCount,
    wrongCount,
    timeoutCount,
    answeredCount,
    phase,
    lastAnswer,
    result,
    error,
    selectedChoiceId,
    lastEntryRank,
    outcomes,
    // türetilmiş
    index,
    isAnswerable,
    hasSession,
    // aksiyonlar
    start,
    startChallenge,
    startScenario,
    resume,
    answer,
    timeout,
    continueToNext,
    finishEarly,
    saveScore,
    shareChallenge,
    reset,
  }
})
