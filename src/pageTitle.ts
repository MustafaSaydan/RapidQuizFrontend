/** Her sayfanın kendi sekme ve arama sonucu başlığı (docs/04). */
import { LAWS } from '@/laws'

const SITE = 'NextQuiz'
const HOME = `${SITE} — Futbol Oyun Kuralları`

const TITLES: Record<string, string> = {
  daily: 'Günün Pozisyonları: ofsayt, faul, penaltı',
  compete: 'Futbol kuralları yarışması',
  studyTopics: 'Çalışma modu: oyun kurallarını öğren',
  study: 'Çalışma modu',
  laws: '17 Oyun Kuralı',
  knowledge: 'Bilgi Bankası: kural ara',
  exams: 'Sınav: kısa, orta ve uzun deneme',
  positions: 'Animasyonlu pozisyonlar: karar çalışması',
  position: 'Pozisyon',
  assistant: 'Yan hakem sensin: ofsayt kararı ver',
  parallax: 'Hizayı neden tutarsın: paralaks hatası',
  leaderboard: 'Skor Tablosu',
  challenge: 'Meydan okuma',
  about: 'Hakkında',
  contact: 'İletişim',
  privacy: 'Gizlilik Politikası',
  dataDeletion: 'Verilerinin silinmesini isteme',
}

export function pageTitle(name: unknown, params: Record<string, unknown> = {}): string {
  if (name === 'law') {
    const law = LAWS.find((item) => String(item.no) === params.no)
    if (law) return `Kural ${law.no}: ${law.title} — ${SITE}`
  }
  const title = TITLES[String(name)]
  return title ? `${title} — ${SITE}` : HOME
}
