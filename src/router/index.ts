import { createRouter, createWebHistory } from 'vue-router'

import { pageTitle } from '@/pageTitle'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/hazir/:category',
      name: 'countdown',
      component: () => import('@/views/CountdownView.vue'),
    },
    {
      // Meydan okuma bağlantısı: WhatsApp'tan gelen kişi buraya düşer (API §2.15).
      path: '/meydan/:code',
      name: 'challenge',
      component: () => import('@/views/ChallengeView.vue'),
    },
    {
      // Aynı geri sayım ekranı; oturumu meydan okumadan açar.
      path: '/meydan/:code/basla',
      name: 'challengeCountdown',
      component: () => import('@/views/CountdownView.vue'),
    },
    {
      path: '/oyun/:sessionId',
      name: 'quiz',
      component: () => import('@/views/QuizView.vue'),
    },
    {
      path: '/sonuc/:sessionId',
      name: 'result',
      component: () => import('@/views/ResultView.vue'),
    },
    {
      path: '/isim/:sessionId',
      name: 'nickname',
      component: () => import('@/views/NicknameView.vue'),
    },
    {
      path: '/skorlar/:category?',
      name: 'leaderboard',
      component: () => import('@/views/LeaderboardView.vue'),
    },
    {
      path: '/kurallar',
      name: 'laws',
      component: () => import('@/views/laws/LawsView.vue'),
    },
    {
      path: '/kurallar/:no',
      name: 'law',
      component: () => import('@/views/laws/LawView.vue'),
    },
    {
      path: '/bilgi',
      name: 'knowledge',
      component: () => import('@/views/knowledge/KnowledgeView.vue'),
    },
    {
      path: '/gunun-pozisyonu',
      name: 'daily',
      component: () => import('@/views/daily/DailyView.vue'),
    },
    {
      path: '/senaryo',
      name: 'scenario',
      component: () => import('@/views/scenario/ScenarioStartView.vue'),
    },
    {
      path: '/sinav',
      name: 'exams',
      component: () => import('@/views/exam/ExamListView.vue'),
    },
    {
      path: '/pozisyonlar',
      name: 'positions',
      component: () => import('@/views/positions/PositionListView.vue'),
    },
    {
      path: '/pozisyonlar/:id',
      name: 'position',
      component: () => import('@/views/positions/PositionView.vue'),
    },
    {
      path: '/yan-hakem',
      name: 'assistant',
      component: () => import('@/views/positions/AssistantView.vue'),
    },
    {
      path: '/yarisma',
      name: 'compete',
      component: () => import('@/views/CompeteTopicsView.vue'),
    },
    {
      path: '/calis',
      name: 'studyTopics',
      component: () => import('@/views/study/StudyTopicsView.vue'),
    },
    {
      path: '/calis/:topic',
      name: 'study',
      component: () => import('@/views/study/StudyView.vue'),
    },
    {
      path: '/hakkinda',
      name: 'about',
      component: () => import('@/views/legal/AboutView.vue'),
    },
    {
      path: '/iletisim',
      name: 'contact',
      component: () => import('@/views/legal/ContactView.vue'),
    },
    {
      path: '/gizlilik',
      name: 'privacy',
      component: () => import('@/views/legal/PrivacyView.vue'),
    },
    {
      // Play Console'un "Veri silme URL'si" alanına verilen adres.
      path: '/veri-silme',
      name: 'dataDeletion',
      component: () => import('@/views/legal/DataDeletionView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: () => import('@/views/ErrorView.vue'),
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

const SITE_ORIGIN = 'https://nextquiz.online'

router.afterEach((to) => {
  document.title = pageTitle(to.name, to.params)
  // Canonical'i yol basina guncelle: index.html'deki sabit deger her yolu ana
  // sayfanin kopyasi gibi gosterirdi. Oyun ici yollar robots.txt'de zaten
  // disarida, onlar icin de dogru adresi yazmak zararsiz.
  const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (link) link.href = `${SITE_ORIGIN}${to.path}`
})

/**
 * Yeni sürüm yayınlandığında AÇIK KALAN sekmeleri kurtarır.
 *
 * Ölçülmüş hata (01.01.2027): sayfalar tembel yükleniyor, parça adları
 * içeriğe göre damgalı (`AssistantView-<damga>.js`). Dağıtım olunca eski
 * damgalı parça sunucudan siliniyor. O sırada sekmesi açık olan kullanıcı
 * bir bağlantıya bastığında tarayıcı ESKİ adı istiyor; statik site
 * bulamadığı yola **200 ve index.html** döndürdüğü için istek hata bile
 * vermiyor, JavaScript yerine HTML geliyor ve modül yüklenemiyor.
 * Sonuç: bağlantıya basılıyor, hiçbir şey olmuyor.
 *
 * Çözüm: bu hatayı yakalayıp sayfayı hedef yola yeniden yükletmek —
 * tarayıcı o zaman yeni index.html'i ve yeni parça adlarını alıyor.
 *
 * `sessionStorage` kilidi döngüye karşı: yeniden yükleme de başarısız
 * olursa (gerçekten bozuk bir sürüm) ikinci kez denenmiyor, yoksa sayfa
 * sonsuza kadar kendini yeniler.
 */
const RELOAD_KEY = 'nq-chunk-reload'

router.onError((error, to) => {
  const mesaj = String((error as Error)?.message ?? error)
  const parcaHatasi =
    /dynamically imported module|Importing a module script failed|Failed to fetch/i.test(
      mesaj,
    )
  if (!parcaHatasi) return
  if (sessionStorage.getItem(RELOAD_KEY) === to.fullPath) return
  sessionStorage.setItem(RELOAD_KEY, to.fullPath)
  window.location.assign(to.fullPath)
})

router.afterEach(() => {
  // Yükleme başarılıysa kilidi bırak: sonraki dağıtımda yeniden kurtarabilsin.
  sessionStorage.removeItem(RELOAD_KEY)
})

export default router
