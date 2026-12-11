<script setup lang="ts">
/** /veri-silme — Play Console'un "Veri silme URL'si" alanına verilen adres.
 *
 *  Google bu adresi üç şarta göre denetler (docs/04-frontend-spec §12):
 *   1. mağaza girişindeki uygulama ya da geliştirici adına atıfta bulunmalı,
 *   2. talebin adımlarını belirgin biçimde göstermeli,
 *   3. hangi verilerin silindiğini, hangilerinin kaldığını ve ek saklama
 *      sürelerini belirtmeli.
 *  Bu yüzden ayrı bir sayfa: gizlilik metnine gömülünce "belirgin" olmuyordu.
 *  Metin gerçek davranışı anlatır; akış değişirse burası da değişir.
 */
import LegalPage from '@/components/LegalPage.vue'
import { CONTACT_EMAIL, LAST_UPDATED, OPERATOR_NAME } from '@/legal'
</script>

<template>
  <LegalPage title="Verilerinin silinmesini isteme">
    <p>Son güncelleme: {{ LAST_UPDATED }}</p>
    <p>
      Bu sayfa <strong>NextQuiz</strong> Android uygulaması ve nextquiz.online sitesi için
      geçerlidir.
      <template v-if="OPERATOR_NAME">Veri sorumlusu: {{ OPERATOR_NAME }}.</template>
    </p>

    <h2>Hesap yok, silinecek bir üyelik de yok</h2>
    <p>
      NextQuiz üyelik, parola, e-posta ya da telefon numarası istemez. Uygulamayı kullanmak için
      hesap açmazsın; bu yüzden silinecek bir hesap da bulunmaz. Sunucuda yalnızca oynadığın
      oyunların kaydı ve —skorunu kaydetmeyi seçtiysen— yazdığın takma ad durur.
    </p>

    <h2>Nasıl talep edersin?</h2>
    <ol>
      <li>
        <strong>E-posta gönder:</strong>&#32;<a v-if="CONTACT_EMAIL" :href="`mailto:${CONTACT_EMAIL}?subject=Veri%20silme%20talebi`">
          {{ CONTACT_EMAIL }}
        </a>
        <RouterLink v-else :to="{ name: 'contact' }">iletişim sayfasındaki adrese</RouterLink>.
        Konu satırına <em>“Veri silme talebi”</em> yaz.
      </li>
      <li>
        <strong>Kaydını bulabilmemiz için şunları ekle:</strong> kullandığın takma ad, kategori
        ve oyunun yaklaşık tarihi. Hesap olmadığı için kaydı ancak bu bilgilerle
        eşleştirebiliyoruz.
      </li>
      <li>
        <strong>Yanıt:</strong> talebini en geç <strong>30 gün</strong> içinde sonuçlandırır ve
        sana aynı adresten dönüş yaparız.
      </li>
    </ol>
    <p>
      Talep için uygulamayı silmene gerek yok. Cihazında tutulanları (son kullandığın takma ad ve
      günün pozisyonuna verdiğin cevap) istediğin an kendin temizleyebilirsin: Android'de
      uygulamanın depolama verilerini sil, web'de tarayıcı verilerini temizle.
    </p>

    <h2>Ne silinir?</h2>
    <ul>
      <li><strong>Skor tablosu kaydın:</strong> takma ad, puan, doğru sayısı, süre, tarih.</li>
      <li>
        <strong>Oyun kayıtların:</strong> verilen cevaplar, soru başına süreler, kategori ve
        oturumun teknik üstverisi (istemci etiketi, IP'nin geri döndürülemez özeti).
      </li>
    </ul>

    <h2>Ne silinmez, ne kadar kalır?</h2>
    <ul>
      <li>
        <strong>Soru bankası, kural metinleri ve bilgi kartları</strong> senin verin değildir;
        ürünün içeriğidir ve kalır.
      </li>
      <li>
        <strong>Barındırma altyapısının teknik kayıtları</strong> (sunucu ve ağ erişim
        günlükleri) sağlayıcının kendi döngüsü içinde kısa süre tutulup düşer. Bu kayıtlar
        oyun kaydınla eşleştirilmez ve talep üzerine ayrıca silinemez.
      </li>
      <li>
        <strong>Silme kalıcıdır.</strong> Kaydın veritabanından silindiğinde geri alınamaz;
        bizde ondan bir kopya kalmaz.
      </li>
      <li>
        <strong>Yarıda bırakılmış oyunlar</strong> talep beklemeden, 30 günden eski olduklarında
        kendiliğinden silinir.
      </li>
    </ul>

    <p>
      Verilerin nasıl işlendiğinin tamamı için
      <RouterLink :to="{ name: 'privacy' }">Gizlilik Politikası</RouterLink> sayfasına bak.
    </p>
  </LegalPage>
</template>
