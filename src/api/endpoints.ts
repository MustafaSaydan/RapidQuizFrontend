/** Uç nokta sarmalayıcıları — yollar docs/02-api-sozlesmesi.md ile birebir. */

import { COLD_START_TIMEOUT_MS, request } from './client'
import type {
  AnswerResponse,
  CategoryListResponse,
  Challenge,
  ChallengeDetail,
  DailyAnswer,
  DailyResponse,
  DeferNext,
  ExamFormat,
  Leaderboard,
  LeaderboardPeriod,
  NextQuestionResponse,
  ResultResponse,
  ScoreSubmitResponse,
  SessionStartResponse,
  SessionStateResponse,
} from './types'

export function fetchCategories(): Promise<CategoryListResponse> {
  return request<CategoryListResponse>('/categories')
}

export function fetchDaily(): Promise<DailyResponse> {
  return request<DailyResponse>('/daily')
}

export function answerDaily(questionId: string, choiceId: string): Promise<DailyAnswer> {
  return request<DailyAnswer>('/daily/answer', {
    method: 'POST',
    body: { question_id: questionId, selected_choice_id: choiceId },
  })
}

/** `law` verilirse tek kurallık yarışma açılır (API §2.10). */
export function createSession(category: string, law?: number): Promise<SessionStartResponse> {
  return request<SessionStartResponse>('/sessions', {
    method: 'POST',
    body: law === undefined ? { category } : { category, law },
    timeoutMs: COLD_START_TIMEOUT_MS,
  })
}

/** Sınav formatları (API §2.11). Sunucuda bir saat önbelleklenir. */
export function fetchExams(): Promise<{ results: ExamFormat[] }> {
  return request<{ results: ExamFormat[] }>('/exams')
}

/** Sınav oturumu — uzunluk, süre ve geçme notu formattan gelir (API §2.11). */
export function createExamSession(category: string, exam: string): Promise<SessionStartResponse> {
  return request<SessionStartResponse>('/sessions', {
    method: 'POST',
    body: { category, exam },
    timeoutMs: COLD_START_TIMEOUT_MS,
  })
}

/** Çalışma modu — süresiz, puansız (API §2.3). */
export function createStudySession(
  category: string,
  law: number | null,
): Promise<SessionStartResponse> {
  return request<SessionStartResponse>('/sessions', {
    method: 'POST',
    body: { category, mode: 'study', ...(law === null ? {} : { law }) },
    timeoutMs: COLD_START_TIMEOUT_MS,
  })
}

/** Senaryo modu — uzun pozisyon soruları, soru başına 75 sn (API §2.13). */
export function createScenarioSession(category: string): Promise<SessionStartResponse> {
  return request<SessionStartResponse>('/sessions', {
    method: 'POST',
    body: { category, mode: 'scenario' },
    timeoutMs: COLD_START_TIMEOUT_MS,
  })
}

export function fetchSession(sessionId: string, token: string): Promise<SessionStateResponse> {
  return request<SessionStateResponse>(`/sessions/${sessionId}`, { token })
}

export function submitAnswer(
  sessionId: string,
  token: string,
  payload: {
    question_id: string
    selected_choice_id: string | null
    client_elapsed_ms: number
    defer_next?: DeferNext
  },
): Promise<AnswerResponse> {
  return request<AnswerResponse>(`/sessions/${sessionId}/answer`, {
    method: 'POST',
    body: payload,
    token,
    // Sunucu idempotent olduğu için ağ hatasında güvenle yeniden gönderilir.
    retry: true,
  })
}

/** Bekletilen soruyu başlatır: süre bu çağrıda damgalanır (API §2.12).
 *
 *  Yeniden gönderilmesi güvenlidir — sunucu zaten damgalanmış soruyu yeniden
 *  damgalamaz, kalan süresiyle döner.
 */
export function startNextQuestion(
  sessionId: string,
  token: string,
): Promise<NextQuestionResponse> {
  return request<NextQuestionResponse>(`/sessions/${sessionId}/next`, {
    method: 'POST',
    token,
    retry: true,
  })
}

export function finishSession(sessionId: string, token: string): Promise<ResultResponse> {
  return request<ResultResponse>(`/sessions/${sessionId}/finish`, {
    method: 'POST',
    token,
  })
}

export function submitScore(
  sessionId: string,
  token: string,
  nickname: string,
): Promise<ScoreSubmitResponse> {
  return request<ScoreSubmitResponse>(`/sessions/${sessionId}/score`, {
    method: 'POST',
    body: { nickname },
    token,
  })
}

export function fetchLeaderboard(params: {
  category?: string
  limit?: number
  sessionId?: string
  period?: LeaderboardPeriod
  law?: number
}): Promise<Leaderboard> {
  const query = new URLSearchParams()
  if (params.category) query.set('category', params.category)
  if (params.limit) query.set('limit', String(params.limit))
  if (params.sessionId) query.set('session_id', params.sessionId)
  if (params.period) query.set('period', params.period)
  if (params.law) query.set('law', String(params.law))
  const suffix = query.toString()
  return request<Leaderboard>(`/leaderboard${suffix ? `?${suffix}` : ''}`)
}


// --- meydan okuma (API §2.15) ---------------------------------------------

/** Biten yarışmadan meydan okuma üretir.
 *
 *  Takma ad skoru da kaydeder: skor henüz girilmemişse sunucu bu uçta
 *  `ScoreEntry` oluşturur, ayrıca `submitScore` çağırmak gerekmez.
 *  Sunucuda idempotenttir — ikinci çağrı aynı kodu döner.
 */
export function createChallenge(
  sessionId: string,
  token: string,
  nickname: string,
): Promise<{ challenge: Challenge }> {
  return request<{ challenge: Challenge }>(`/sessions/${sessionId}/challenge`, {
    method: 'POST',
    body: { nickname },
    token,
  })
}

/** Meydan okumanın bilgisi ve tablosu. Soru İÇERMEZ. */
export function fetchChallenge(code: string): Promise<ChallengeDetail> {
  return request<ChallengeDetail>(`/challenges/${encodeURIComponent(code)}`)
}

/** Meydan okumanın sorularıyla oyun açar; yanıt POST /sessions ile aynı. */
export function createChallengeSession(code: string): Promise<SessionStartResponse> {
  return request<SessionStartResponse>(`/challenges/${encodeURIComponent(code)}/sessions`, {
    method: 'POST',
    timeoutMs: COLD_START_TIMEOUT_MS,
  })
}
