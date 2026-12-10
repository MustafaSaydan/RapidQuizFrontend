import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { AnswerResponse, ServedQuestion, SessionStartResponse } from '@/api/types'

const createSession = vi.fn()
const createExamSession = vi.fn()
const submitAnswer = vi.fn()
const fetchSession = vi.fn()
const finishSession = vi.fn()
const submitScore = vi.fn()

vi.mock('@/api/endpoints', () => ({
  createSession: (...args: unknown[]) => createSession(...args),
  createExamSession: (...args: unknown[]) => createExamSession(...args),
  submitAnswer: (...args: unknown[]) => submitAnswer(...args),
  fetchSession: (...args: unknown[]) => fetchSession(...args),
  finishSession: (...args: unknown[]) => finishSession(...args),
  submitScore: (...args: unknown[]) => submitScore(...args),
  fetchCategories: vi.fn(),
  fetchLeaderboard: vi.fn(),
}))

const { useGameStore, FEEDBACK_MS } = await import('./game')

const TOTAL = 3

function question(index: number): ServedQuestion {
  return {
    index,
    id: `q_${index}`,
    text: `Soru ${index}`,
    difficulty: 'easy',
    choices: [
      { id: `c_${index}_1`, text: 'A' },
      { id: `c_${index}_2`, text: 'B' },
      { id: `c_${index}_3`, text: 'C' },
      { id: `c_${index}_4`, text: 'D' },
    ],
    served_at: '2026-11-28T10:00:00Z',
    deadline_at: '2026-11-28T10:00:05Z',
    time_limit_ms: 5000,
    remaining_ms: 5000,
  }
}

const startResponse: SessionStartResponse = {
  session: {
    id: 'sess-1',
    token: 'sess_token',
    category: { slug: 'yazilim', name: 'Yazılım', accent_color: '#00E5FF' },
    total_questions: TOTAL,
    time_limit_ms: 5000,
    max_score: TOTAL * 200,
    status: 'in_progress',
    expires_at: '2026-11-28T10:20:00Z',
  },
  current_question: question(1),
}

function answerResponse(index: number, options: { last?: boolean } = {}): AnswerResponse {
  return {
    answer: {
      question_id: `q_${index}`,
      is_correct: true,
      status: 'answered',
      correct_choice_id: `c_${index}_1`,
      selected_choice_id: `c_${index}_1`,
      explanation: null,
      effective_elapsed_ms: 0,
      points: 200,
      base_points: 50,
      speed_bonus: 150,
    },
    session: {
      status: options.last ? 'finished' : 'in_progress',
      answered_count: index,
      score: index * 200,
      correct_count: index,
      wrong_count: 0,
      timeout_count: 0,
    },
    next_question: options.last ? null : question(index + 1),
    ...(options.last
      ? {
          result: {
            session_id: 'sess-1',
            category: { slug: 'yazilim', name: 'Yazılım', accent_color: '#00E5FF' },
            score: TOTAL * 200,
            max_score: TOTAL * 200,
            accuracy: 1,
            correct_count: TOTAL,
            wrong_count: 0,
            timeout_count: 0,
            total_time_ms: 0,
            average_time_ms: 0,
            fastest_correct_ms: 0,
            finished_at: '2026-11-28T10:00:20Z',
            score_submitted: false,
            provisional_rank: 1,
            breakdown: [],
          },
        }
      : {}),
  }
}

beforeEach(() => {
  setActivePinia(createPinia())
  sessionStorage.clear()
  createSession.mockReset()
  createExamSession.mockReset()
  submitAnswer.mockReset()
  fetchSession.mockReset()
  finishSession.mockReset()
  submitScore.mockReset()
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('game store', () => {
  it('sınav verilince sınav uç noktası çağrılır', async () => {
    // Sınav uzunluğu ve süresi sunucudan gelir; istemci yalnızca formatın
    // slug'ını iletir. Yanlış uç nokta çağrılırsa normal oyun açılırdı.
    createExamSession.mockResolvedValue(startResponse)
    const game = useGameStore()

    await game.start('hakem-kurallari', undefined, 'uzun')

    expect(createExamSession).toHaveBeenCalledWith('hakem-kurallari', 'uzun')
    expect(createSession).not.toHaveBeenCalled()
    expect(game.phase).toBe('question')
  })

  it('oyunu başlatır ve ilk soruyu kurar', async () => {
    createSession.mockResolvedValue(startResponse)
    const game = useGameStore()

    await game.start('yazilim')

    expect(game.phase).toBe('question')
    expect(game.question?.index).toBe(1)
    expect(game.totalQuestions).toBe(TOTAL)
    expect(game.deadlineAt).toBe(Date.now() + 5000)
    expect(game.isAnswerable).toBe(true)
    expect(sessionStorage.getItem('rq_session')).toContain('sess-1')
  })

  it('cevap gönderir, geri bildirimden sonra sıradaki soruya geçer', async () => {
    createSession.mockResolvedValue(startResponse)
    submitAnswer.mockResolvedValue(answerResponse(1))
    const game = useGameStore()
    await game.start('yazilim')

    const pending = game.answer('c_1_1')
    expect(game.phase).toBe('feedback')

    await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
    await pending

    expect(game.phase).toBe('question')
    expect(game.question?.index).toBe(2)
    expect(game.score).toBe(200)
    expect(game.correctCount).toBe(1)
    expect(submitAnswer).toHaveBeenCalledTimes(1)
  })

  it('geri bildirim gösterilirken ikinci tıklama yok sayılır', async () => {
    createSession.mockResolvedValue(startResponse)
    submitAnswer.mockResolvedValue(answerResponse(1))
    const game = useGameStore()
    await game.start('yazilim')

    const first = game.answer('c_1_1')
    const second = game.answer('c_1_2')
    await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
    await Promise.all([first, second])

    expect(submitAnswer).toHaveBeenCalledTimes(1)
  })

  it('süre dolunca boş cevap gönderir', async () => {
    createSession.mockResolvedValue(startResponse)
    submitAnswer.mockResolvedValue(answerResponse(1))
    const game = useGameStore()
    await game.start('yazilim')

    const pending = game.timeout()
    await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
    await pending

    expect(submitAnswer).toHaveBeenCalledWith('sess-1', 'sess_token', {
      question_id: 'q_1',
      selected_choice_id: null,
      client_elapsed_ms: 5000,
    })
  })

  it('son cevapta oyun biter ve sonuç gelir', async () => {
    createSession.mockResolvedValue(startResponse)
    const game = useGameStore()
    await game.start('yazilim')

    for (let index = 1; index <= TOTAL; index += 1) {
      submitAnswer.mockResolvedValueOnce(answerResponse(index, { last: index === TOTAL }))
      const pending = game.answer(`c_${index}_1`)
      await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
      await pending
    }

    expect(game.phase).toBe('finished')
    expect(game.question).toBeNull()
    expect(game.result?.score).toBe(TOTAL * 200)
    expect(game.result?.score_submitted).toBe(false)
  })

  it('sayfa yenilendiğinde oyunu kaldığı sorudan sürdürür', async () => {
    sessionStorage.setItem(
      'rq_session',
      JSON.stringify({ sessionId: 'sess-1', token: 'sess_token' }),
    )
    fetchSession.mockResolvedValue({
      session: {
        id: 'sess-1',
        category: { slug: 'yazilim', name: 'Yazılım', accent_color: '#00E5FF' },
        status: 'in_progress',
        total_questions: TOTAL,
        answered_count: 1,
        score: 200,
        expires_at: '2026-11-28T10:20:00Z',
      },
      current_question: { ...question(2), remaining_ms: 2300 },
    })
    const game = useGameStore()

    const resumed = await game.resume('sess-1')

    expect(resumed).toBe(true)
    expect(game.phase).toBe('question')
    expect(game.question?.index).toBe(2)
    expect(game.score).toBe(200)
    expect(game.deadlineAt).toBe(Date.now() + 2300)
  })

  it('istemci süresi sözleşme üst sınırına kırpılır', async () => {
    createSession.mockResolvedValue({
      ...startResponse,
      current_question: { ...question(1), remaining_ms: 5000 },
    })
    submitAnswer.mockResolvedValue(answerResponse(1))
    const game = useGameStore()
    await game.start('yazilim')

    // Oyuncu 30 saniye sonra tıklıyormuş gibi saat ileri alınır.
    vi.setSystemTime(Date.now() + 30_000)
    const pending = game.answer('c_1_1')
    await vi.advanceTimersByTimeAsync(FEEDBACK_MS)
    await pending

    const payload = submitAnswer.mock.calls[0][2] as { client_elapsed_ms: number }
    expect(payload.client_elapsed_ms).toBe(5_700)
  })

  it('reset depolamayı da temizler', async () => {
    createSession.mockResolvedValue(startResponse)
    const game = useGameStore()
    await game.start('yazilim')

    game.reset()

    expect(game.phase).toBe('idle')
    expect(game.hasSession).toBe(false)
    expect(sessionStorage.getItem('rq_session')).toBeNull()
  })
})
