# Rapid Quiz — Frontend

Vue 3 + Vite + TypeScript ile yazılmış web arayüzü. Soru başına 15 saniye süreli,
kayıt gerektirmeyen bilgi yarışması.

- Backend reposu: `../RapidQuizBackend` — ürün dokümanları orada `docs/` altında.
- Bağlayıcı sözleşme: `docs/02-api-sozlesmesi.md`. Arayüz bu sözleşmeye göre yazılır.

## Kurulum

```powershell
npm install
```

```powershell
Copy-Item .env.example .env
```

```powershell
npm run dev
```

Arayüz http://localhost:5173 adresinde açılır. `/api` istekleri Vite tarafından
http://localhost:8000 adresindeki Django sunucusuna vekillenir, bu yüzden yerelde
de CORS'a takılmazsın. Backend'i ayrıca başlatman gerekir.

## Komutlar

```powershell
npm run test
```

```powershell
npm run build
```

```powershell
npm run typecheck
```

## Yapı

```
src/api/         sözleşme tipleri, fetch sarmalayıcı, uç nokta fonksiyonları
src/stores/      Pinia: game (oyun akışı), catalog (kategoriler), leaderboard
src/composables/ useQuestionTimer — 15 saniyelik geri sayım
src/components/  TimerRing, ChoiceButton, CategoryCard, LeaderboardRow, ...
src/views/       S1-S8 ekranları (ana ekran, geri sayım, soru, sonuç, ad, skorlar, hata)
src/styles/      tokens.css (tasarım tokenları) + main.css
```

## Bilmesi gerekenler

- **Doğruluk istemcide hesaplanmaz.** API soru gönderirken doğru cevabı
  döndürmez; ekranı sunucunun `answer` yanıtı boyar.
- **Kalan süre `Date.now() + remaining_ms` ile kurulur.** Sözleşme `deadline_at`'i
  de verir ama o sunucu saatindedir; `remaining_ms` sunucunun kendi hesabı olduğu
  için istemci saati kaymış olsa bile doğru çalışır.
- **Sayaç `setInterval` ile düşürülmez**; her karede bitiş anından yeniden
  hesaplanır, böylece kare atlamaları birikip sapma üretmez. Sekme arka plana
  alınırsa süre akmaya devam eder, dönüşte soru boş sayılır.
- **Geri bildirim penceresinde kalan süre kısa bir an 5.000 ms'yi aşabilir**
  (sunucu sıradaki soruyu 600 ms ileriye kaydırır); halka ve saniye gösterimi
  bu yüzden limitle sınırlanır.
- **Çerez yok.** Oturum `X-Session-Token` başlığıyla taşınır, `sessionStorage`'da
  saklanır; sayfa yenilenince oyun kaldığı sorudan sürer.
- **Klavye desteği:** 1-4 ve A-D tuşları seçenekleri işaretler.

## Dağıtım

DigitalOcean App Platform — Static Site (`npm run build` → `dist/`,
catchall `index.html`). `VITE_*` değişkenleri **BUILD_TIME** scope'unda tanımlanır.
Ayrıntılar backend reposundaki `docs/06-deployment.md`.
