/** API sözleşmesindeki gövdelerin tipleri — docs/02-api-sozlesmesi.md.
 *  Alan adları sözleşmeyle birebir aynıdır (snake_case korunur). */

export type SessionStatus = 'in_progress' | 'finished' | 'expired'
export type ItemStatus = 'answered' | 'timeout'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Category {
  slug: string
  name: string
  description: string
  icon: string
  accent_color: string
  accent_color_end: string
  question_count: number
  is_playable: boolean
  /** Kural başına soru sayısı (çalışma modu). Eski sunucuda alan yoktur. */
  laws?: { law: number; question_count: number; game_size?: number }[]
}

export interface CategoryBrief {
  slug: string
  name: string
  accent_color: string
}

export interface Choice {
  id: string
  text: string
}

/** Dikkat: doğru cevabı ima eden hiçbir alan YOKTUR (sözleşme §2.3). */
export interface ServedQuestion {
  index: number
  id: string
  text: string
  difficulty: Difficulty
  /** Soruyla gösterilen SVG şeması. Soruların çoğunda yoktur, alan hiç gelmez. */
  diagram?: string
  choices: Choice[]
  served_at: string
  deadline_at: string
  time_limit_ms: number
  remaining_ms: number
}

/** Sınav formatı (API §2.11). İçerik koddadır, listelenerek alınır. */
export interface ExamFormat {
  slug: string
  name: string
  description: string
  question_count: number
  time_limit_ms: number
  pass_mark: number
}

export interface SessionStart {
  id: string
  law?: number | null
  /** Meydan okumadan açıldıysa kodu; genel oyunda null (API §2.15). */
  challenge?: string | null
  /** Sınav oturumuysa formatın slug'ı; değilse alan hiç gelmez. */
  exam?: string
  token: string
  category: CategoryBrief
  total_questions: number
  time_limit_ms: number
  max_score: number
  status: SessionStatus
  expires_at: string
}

export interface SessionState {
  id: string
  law?: number | null
  /** Meydan okumadan açıldıysa kodu; genel oyunda null (API §2.15). */
  challenge?: string | null
  category: CategoryBrief
  status: SessionStatus
  total_questions: number
  answered_count: number
  score: number
  expires_at: string
}

export interface SessionCounters {
  status: SessionStatus
  answered_count: number
  score: number
  correct_count: number
  wrong_count: number
  timeout_count: number
}

export interface AnswerResult {
  question_id: string
  is_correct: boolean
  status: ItemStatus
  correct_choice_id: string | null
  selected_choice_id: string | null
  explanation: string | null
  effective_elapsed_ms: number | null
  points: number
  base_points: number
  speed_bonus: number
}

export interface BreakdownRow {
  index: number
  question_id: string
  text: string
  selected_choice_id: string | null
  correct_choice_id: string | null
  correct_choice_text: string | null
  /** Sonuç ekranındaki inceleme için (API §2.12). Eski sunucuda alan yoktur. */
  explanation?: string | null
  is_correct: boolean
  status: ItemStatus
  elapsed_ms: number | null
  points: number
}

export interface SessionResult {
  session_id: string
  category: CategoryBrief
  score: number
  max_score: number
  accuracy: number
  correct_count: number
  wrong_count: number
  timeout_count: number
  total_time_ms: number
  average_time_ms: number
  fastest_correct_ms: number | null
  finished_at: string | null
  score_submitted: boolean
  provisional_rank: number | null
  /** Sınav formatı — yalnızca sınav oturumlarında gelir (API §2.11). */
  exam?: string
  /**
   * Bu oturumdan meydan okuma üretilebilir mi — KARARI SUNUCU VERİR
   * (API §2.11, 02.01.2027). Kuralı burada tekrar yazma: yalnızca yarışma
   * oturumları üretebiliyor, sınav ve senaryo üretemiyor ve sayfa
   * yenilenince mod istemcide kaybolurdu.
   *
   * Eski sunucu bu alanı göndermiyordu; yokken düğme gösterilmez —
   * olmayan bir şeyi vadetmektense göstermemek yeğdir.
   */
  can_challenge?: boolean
  /** Geçme notu (%). Artık her modda gelir (API §2.14). */
  pass_mark: number
  /** null: karar verilemedi — oturum, geçme notu sınavlara özelken açılmış. */
  passed: boolean | null
  breakdown: BreakdownRow[]
}

export interface LeaderboardRow {
  rank: number
  nickname: string
  score: number
  correct_count: number
  total_time_ms: number
  created_at: string
  is_you: boolean
}

/** Skor tablosu penceresi — API §2.8. 'hour' saat başında kendiliğinden boşalır. */
export type LeaderboardPeriod = 'hour' | 'all'

export interface Leaderboard {
  scope: 'category' | 'all'
  category: string | null
  period: LeaderboardPeriod
  law?: number
  limit?: number
  total_entries: number
  your_rank: number | null
  results: LeaderboardRow[]
}

export interface ScoreEntry {
  id: number
  rank: number
  nickname: string
  score: number
  category: CategoryBrief
  correct_count: number
  total_time_ms: number
  created_at: string
  is_top10: boolean
}

// --- uç nokta yanıtları ---

export interface CategoryListResponse {
  results: Category[]
  /**
   * Bir oyunda sorulan soru sayısı (API §2.2). Kategoriye değil oyuna ait
   * bir kuraldır. Kartta gösterilecek sayı budur — `Category.question_count`
   * havuz büyüklüğüdür ve etiketsiz gösterilirse yanlış okunur.
   */
  questions_per_game: number
}

export interface SessionStartResponse {
  session: SessionStart
  current_question: ServedQuestion
}

export interface SessionStateResponse {
  session: SessionState
  current_question: ServedQuestion | null
  result?: SessionResult
}

export interface AnswerResponse {
  answer: AnswerResult
  session: SessionCounters
  next_question: ServedQuestion | null
  result?: SessionResult
}

export interface ResultResponse {
  result: SessionResult
}

export interface ScoreSubmitResponse {
  entry: ScoreEntry
  /** Tüm zamanlar. `entry.rank` ve `entry.is_top10` de buna göredir. */
  leaderboard: Leaderboard
  /** İçinde bulunulan saat — sonuç ekranı ikinci istek atmadan çizebilsin diye. */
  hourly: Leaderboard
}

/** Günün Pozisyonu — API §2.9. Soru yükünde doğru cevap yoktur. */
export interface DailyQuestion {
  id: string
  text: string
  difficulty: Difficulty
  diagram: string
  choices: Choice[]
}

export interface DailyResponse {
  date: string
  question: DailyQuestion
  /** Kural 11, 12, 14. Eski sunucuda alan yoktur. */
  positions?: { law: number; question: DailyQuestion }[]
}

export interface DailyAnswer {
  date: string
  is_correct: boolean
  correct_choice_id: string | null
  selected_choice_id: string
  explanation: string | null
  law: number | null
}

/** Sıradaki soru ne zaman damgalanacak (API §2.12). */
export type DeferNext = 'never' | 'on_wrong' | 'always'

/** POST /sessions/{id}/next — bekletilen soruyu başlatır (API §2.12). */
export interface NextQuestionResponse {
  question: ServedQuestion
  session: SessionCounters
}

export interface ApiErrorBody {
  error: {
    code: string
    message: string
    i18n_key: string
    details: Record<string, unknown>
  }
}


// --- meydan okuma (API §2.15) ---------------------------------------------

export interface Challenge {
  code: string
  creator_nickname: string
  creator_score: number
  creator_correct_count: number
  category: CategoryBrief
  law: number | null
  total_questions: number
  time_limit_ms: number
  expires_at: string
}

export interface ChallengeBoardRow {
  rank: number
  nickname: string
  score: number
  correct_count: number
  total_time_ms: number
  is_creator: boolean
}

export interface ChallengeDetail {
  challenge: Challenge
  board: { total: number; entries: ChallengeBoardRow[] }
}
