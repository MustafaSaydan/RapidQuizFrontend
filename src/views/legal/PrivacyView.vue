<script setup lang="ts">
/** /gizlilik — Play Store'a verilen politika adresi. Metin gerçek veri akışını
 *  anlatır; akış değişirse burası da değişir (docs/04 S9). */
import LegalPage from '@/components/LegalPage.vue'
import { CONTACT_EMAIL, LAST_UPDATED, OPERATOR_NAME } from '@/legal'
</script>

<template>
  <LegalPage title="Gizlilik Politikası">
    <p>Son güncelleme: {{ LAST_UPDATED }}</p>
    <p>
      Bu metin nextquiz.online sitesi ve NextQuiz Android uygulaması için geçerlidir.
      <template v-if="OPERATOR_NAME">Veri sorumlusu: {{ OPERATOR_NAME }}.</template>
    </p>

    <h2>Hesap yok</h2>
    <p>
      Üyelik, parola, e-posta ya da telefon numarası istemiyoruz. Reklam ve ziyaretçi analizi
      aracı kullanmıyoruz.
    </p>

    <h2>İşlenen veriler</h2>
    <ul>
      <li>
        <strong>Takma ad:</strong> yalnızca skorunu kaydetmeyi seçersen alınır ve puanınla birlikte
        herkese açık skor tablosunda görünür. Gerçek adını ya da kişisel bilgi yazma.
      </li>
      <li><strong>Oyun kaydı:</strong> kategori, verilen cevaplar, süreler, puan ve tarih.</li>
      <li><strong>İstemci türü:</strong> web ya da Android ve sürüm etiketi.</li>
      <li>
        <strong>IP adresi:</strong> oyun kaydında adresin kendisi değil, geri döndürülmesi
        amaçlanmayan tuzlanmış bir özeti tutulur. Kötüye kullanımı sınırlamak için adres sunucu
        belleğinde geçici olarak işlenir; sunucu ve barındırma altyapısının teknik kayıtlarında da
        IP adresi ve tarayıcı bilgisi yer alabilir.
      </li>
    </ul>

    <h2>Amaç ve hukuki sebep</h2>
    <p>
      Veriler oyunu çalıştırmak, puanı hesaplamak, skor tablosunu göstermek ve hizmeti kötüye
      kullanıma karşı korumak için işlenir (6698 sayılı KVKK m.5; hizmetin sunulması ve meşru
      menfaat).
    </p>

    <h2>Saklama süresi</h2>
    <ul>
      <li>Yarıda bırakılıp süresi dolan oyunlar 30 günden eski olduklarında silinir.</li>
      <li>
        Tamamlanan oyun kayıtları ve skor tablosu kayıtları için otomatik silme süresi yoktur;
        talebin üzerine silinebilir.
      </li>
    </ul>

    <h2>Cihazında tutulanlar</h2>
    <ul>
      <li>
        Web: devam eden oyun bilgisi (sekme kapanınca silinir); son kullandığın takma ad ve
        günün pozisyonuna verdiğin cevap (tarayıcı verilerini temizleyince silinir).
      </li>
      <li>
        Android: son kullandığın takma ad ve günün pozisyonuna verdiğin cevap. Cihaz yedeklemen
        açıksa Google hesabındaki yedeğe dahil olabilir. Uygulama yalnızca internet izni ister.
      </li>
      <li>
        Oyun için çerez kullanmıyoruz. Sitenin önündeki güvenlik hizmeti (Cloudflare), bot
        trafiğini ayırmak için kısa ömürlü bir güvenlik çerezi (__cf_bm) yerleştirebilir.
      </li>
    </ul>

    <h2>Hizmet sağlayıcılar ve yurt dışı aktarım</h2>
    <ul>
      <li>DigitalOcean: sunucu ve veritabanı barındırma (Frankfurt, Almanya).</li>
      <li>Cloudflare: barındırma altyapısının önündeki ağ ve güvenlik katmanı.</li>
    </ul>
    <p>Verileri satmıyoruz.</p>

    <h2>Hakların</h2>
    <p>
      KVKK’nın 11. maddesi uyarınca verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini ya da
      silinmesini isteme ve işlemeye itiraz etme haklarına sahipsin. Talebini
      <a v-if="CONTACT_EMAIL" :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
      <RouterLink v-else :to="{ name: 'contact' }">iletişim sayfasındaki</RouterLink>
      adrese iletebilirsin. Kaydını bulabilmemiz için takma adını, kategoriyi ve yaklaşık tarihi
      yaz. Silme talebinin adımları ve neyin silinip neyin kaldığı
      <RouterLink :to="{ name: 'dataDeletion' }">Verilerinin silinmesini isteme</RouterLink>
      sayfasında ayrıntılı yazılıdır.
    </p>

    <h2>Değişiklikler</h2>
    <p>Bu metin değişirse güncel hali bu sayfada, yeni tarihiyle yayımlanır.</p>
  </LegalPage>
</template>
