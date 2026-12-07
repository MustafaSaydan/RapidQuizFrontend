/** Bilgi bankası kartları (docs/04 S14). Oyun Kuralları 2026/27 esas alınarak
 *  **kendi ifadelerimizle** yazılır; resmî metin kopyalanmaz. `**…**` vurgudur.
 *  `pages` kitabın sayfa numarasıdır. */
export interface KnowledgeCard {
  id: string
  law: number
  section: string
  question: string
  answer: string
  pages: string
  keywords: string[]
}

export const CARDS: KnowledgeCard[] = [
  {
    "id": "k12-1",
    "law": 12,
    "section": "Fauller",
    "question": "Hangi hareketler direkt serbest vuruş gerektirir?",
    "answer": "Rakibe dikkatsiz, kontrolsüz ya da aşırı güçle yapılan şarj, üzerine sıçrama, tekme, itme, vurma (kafa dahil), ayakla müdahale ve çelme. Tekme, vurma ve çelmede **teşebbüs** de yeterlidir. Temas içeren ihlal direkt serbest vuruşla cezalandırılır.",
    "pages": "115",
    "keywords": [
      "faul",
      "tekme",
      "itme",
      "çelme",
      "şarj"
    ]
  },
  {
    "id": "k12-2",
    "law": 12,
    "section": "Fauller",
    "question": "Dikkatsiz, kontrolsüz ve aşırı güç farkı nedir?",
    "answer": "**Dikkatsiz:** tedbirsiz davranış, kart yok. **Kontrolsüz:** rakip için tehlikeyi ya da sonucu düşünmeden hareket, sarı kart. **Aşırı güç:** gereğinden fazla güçle rakibin sağlığını tehlikeye atma, kırmızı kart.",
    "pages": "115",
    "keywords": [
      "dikkatsiz",
      "kontrolsüz",
      "aşırı güç",
      "sarı mı kırmızı mı"
    ]
  },
  {
    "id": "k12-3",
    "law": 12,
    "section": "Fauller",
    "question": "Tutma, engelleme, ısırma, tükürme ve cisim atma",
    "answer": "Rakibi tutmak, temasla engellemek, listedeki birini ya da maç görevlisini ısırmak veya ona tükürmek, topa, rakibe ya da hakeme cisim atmak ve eldeki cisimle topa dokunmak direkt serbest vuruştur.",
    "pages": "115-116",
    "keywords": [
      "tutma",
      "engelleme",
      "tükürme",
      "ısırma",
      "ayakkabı atma"
    ]
  },
  {
    "id": "k12-4",
    "law": 12,
    "section": "Fauller",
    "question": "Ceza alanı dışında başlayan tutma içeride sürerse?",
    "answer": "Savunmacı tutmaya ceza alanı dışında başlayıp içeride devam ederse **penaltı** verilir.",
    "pages": "121",
    "keywords": [
      "tutma",
      "ceza alanı çizgisi",
      "penaltı"
    ]
  },
  {
    "id": "k12-5",
    "law": 12,
    "section": "Elle oynama",
    "question": "Kolun sınırı neresidir?",
    "answer": "Elle oynama bakımından kolun üst sınırı, **koltuk altının alt hizasıdır**.",
    "pages": "116",
    "keywords": [
      "omuz",
      "kol sınırı",
      "elle oynama"
    ]
  },
  {
    "id": "k12-6",
    "law": 12,
    "section": "Elle oynama",
    "question": "Elle oynama ne zaman ihlaldir?",
    "answer": "Her temas ihlal değildir. Topa bilerek elle/kolla dokunmak ya da el/kolla vücudu **doğal olmayan biçimde büyütmüşken** temas etmek ihlaldir. Kolun konumu o anki vücut hareketinin sonucu ya da gerekçesi değilse büyütme sayılır.",
    "pages": "116",
    "keywords": [
      "el",
      "kol",
      "doğal olmayan pozisyon"
    ]
  },
  {
    "id": "k12-7",
    "law": 12,
    "section": "Elle oynama",
    "question": "Kazara elle temastan gol olur mu?",
    "answer": "Olmaz. Top **doğrudan** elden/koldan rakip kaleye girerse (kaleci dahil) ya da oyuncu kazara temasın **hemen ardından kendisi** gol atarsa, temas kazara bile olsa ihlaldir.",
    "pages": "116",
    "keywords": [
      "elle gol",
      "kazara el"
    ]
  },
  {
    "id": "k12-8",
    "law": 12,
    "section": "Elle oynama",
    "question": "Kaleci ceza alanı dışında topa elle dokunursa?",
    "answer": "Kaleci kendi ceza alanı dışında diğer oyuncularla aynı elle oynama kurallarına tabidir.",
    "pages": "116",
    "keywords": [
      "kaleci elle",
      "ceza alanı dışı"
    ]
  },
  {
    "id": "k12-9",
    "law": 12,
    "section": "Elle oynama",
    "question": "Kaleci kendi ceza alanında izinsiz elle oynarsa?",
    "answer": "Endirekt serbest vuruş verilir, **kart gösterilmez**. İstisna: topu oyuna soktuktan sonra başkasına değmeden ikinci kez oynaması umut vadeden atağı, golü ya da bariz gol şansını engellerse disiplin cezası alır.",
    "pages": "116",
    "keywords": [
      "kaleci ikinci dokunuş"
    ]
  },
  {
    "id": "k12-10",
    "law": 12,
    "section": "Endirekt serbest vuruş ve kaleci",
    "question": "Hangi hareketler endirekt serbest vuruştur?",
    "answer": "Tehlikeli oyun; temassız engelleme; itiraz, hakaret ya da küfür gibi sözlü ihlaller; kalecinin topu elinden çıkarmasını engellemek; kurallarda ayrıca sayılmayan ve kart için oyunu durdurtan ihlaller.",
    "pages": "118",
    "keywords": [
      "endirekt",
      "çift vuruş"
    ]
  },
  {
    "id": "k12-11",
    "law": 12,
    "section": "Endirekt serbest vuruş ve kaleci",
    "question": "Takım arkadaşının pasını kaleci eliyle alabilir mi?",
    "answer": "Arkadaşının **ayakla bilerek** gönderdiği topa ya da arkadaşının **taç atışından doğrudan** gelen topa elle dokunursa endirekt serbest vuruş verilir. Kaleci topu oyuna sokmak için açıkça vurmuş ya da vurmayı denemişse bu yasak uygulanmaz.",
    "pages": "118",
    "keywords": [
      "geri pas",
      "taçtan kaleciye"
    ]
  },
  {
    "id": "k12-12",
    "law": 12,
    "section": "Endirekt serbest vuruş ve kaleci",
    "question": "Kafayla ya da dizle geri pas için \"hile\" yapılırsa?",
    "answer": "Geri pas yasağını dolanmak için topu bilerek baş, göğüs, diz gibi bir yolla kaleciye aktarma düzeni kurmak ihlaldir: **sarı kart ve endirekt serbest vuruş**. Kaleci elle dokunmasa da geçerlidir. Düzeni kaleci başlatmışsa kaleci cezalandırılır.",
    "pages": "118 ve 122",
    "keywords": [
      "geri pas hilesi",
      "kafayla pas"
    ]
  },
  {
    "id": "k12-13",
    "law": 12,
    "section": "Endirekt serbest vuruş ve kaleci",
    "question": "Kaleci topu elinde ne kadar tutabilir?",
    "answer": "Kendi ceza alanında **8 saniyeden uzun** kontrol ederse rakibe **köşe vuruşu** verilir. Hakem son 5 saniyeyi elini kaldırarak sayar.",
    "pages": "119",
    "keywords": [
      "8 saniye",
      "kaleci süre",
      "köşe"
    ]
  },
  {
    "id": "k12-14",
    "law": 12,
    "section": "Endirekt serbest vuruş ve kaleci",
    "question": "Kaleci topu ne zaman \"kontrol ediyor\" sayılır?",
    "answer": "Top iki eli arasında ya da eliyle zemin veya vücudu arasındayken, açık avucunda tutarken, yerde sektirirken ya da havaya atarken. Bu sırada rakip topa müdahale edemez.",
    "pages": "119",
    "keywords": [
      "kaleci kontrol",
      "sektirme"
    ]
  },
  {
    "id": "k12-15",
    "law": 12,
    "section": "Endirekt serbest vuruş ve kaleci",
    "question": "Röveşata (makas, bisiklet vuruşu) serbest mi?",
    "answer": "Evet, **tehlike yaratmamak şartıyla** serbesttir. Tehlikeli oyun, topla oynamaya çalışırken birini (kendisi dahil) sakatlama tehdididir.",
    "pages": "118",
    "keywords": [
      "röveşata",
      "makas",
      "tehlikeli oyun"
    ]
  },
  {
    "id": "k12-16",
    "law": 12,
    "section": "Endirekt serbest vuruş ve kaleci",
    "question": "Topu vücuduyla saklamak engelleme midir?",
    "answer": "Top oynama mesafesindeyse ve rakip kol ya da vücutla tutulmuyorsa serbesttir; rakip de bu oyuncuya kurallara uygun şarj yapabilir. Engelleme, top oynanabilecek mesafede değilken rakibin yolunu kesmektir.",
    "pages": "119",
    "keywords": [
      "top saklama",
      "perdeleme",
      "engelleme"
    ]
  },
  {
    "id": "k12-17",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Sarı kart gerektiren başlıca ihlaller nelerdir?",
    "answer": "Oyunun başlamasını geciktirmek; sözle ya da hareketle itiraz; izinsiz girmek, dönmek ya da bilerek çıkmak; gerekli mesafeye açılmamak; sürekli ihlal; sportmenlik dışı davranış; hakem inceleme alanına girmek; inceleme işaretini aşırı yapmak.",
    "pages": "121",
    "keywords": [
      "sarı kart",
      "ihtar"
    ]
  },
  {
    "id": "k12-18",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Gol sevinci ne zaman sarı karttır?",
    "answer": "Çitlere tırmanmak ya da güvenliği bozacak şekilde seyirciye yaklaşmak, kışkırtıcı veya alaycı hareket, yüzü/başı maskeyle kapatmak, formayı çıkarmak ya da başa geçirmek. **Gol iptal edilse de** kart verilir. Yalnızca sevinmek için saha dışına çıkmak tek başına ihtar nedeni değildir.",
    "pages": "122-123",
    "keywords": [
      "gol sevinci",
      "forma çıkarma"
    ]
  },
  {
    "id": "k12-19",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Doğrudan kırmızı ya da ihraç nedenleri nelerdir?",
    "answer": "Elle ya da faulle gol/bariz gol şansı engellemek (bkz. bariz gol şansı kartları); ciddi faullü oyun; ısırma veya tükürme; şiddetli hareket; saldırgan, hakaret içeren ya da küfürlü söz/hareket; aynı maçta ikinci sarı; video operasyon odasına girmek.",
    "pages": "123",
    "keywords": [
      "kırmızı kart",
      "ihraç"
    ]
  },
  {
    "id": "k12-20",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Avantaj oynatılırsa kart ne zaman verilir?",
    "answer": "Top ilk oyun dışı kaldığında. Umut vadeden atağı durduran ihlalde avantaj uygulanmışsa bu nedenle sarı verilmez. Ciddi faul, şiddetli hareket ya da ikinci sarıda, açık gol şansı yoksa avantaj uygulanmamalıdır.",
    "pages": "120",
    "keywords": [
      "avantaj",
      "kart"
    ]
  },
  {
    "id": "k12-21",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Bariz gol şansında avantaj uygulanırsa?",
    "answer": "Kırmızı yerine **sarı kart** verilir. Avantaj sonucunda **gol atılırsa kart verilmez** (2026/27 değişikliği).",
    "pages": "120, değişiklik özeti",
    "keywords": [
      "DOGSO avantaj",
      "gol olursa kart"
    ]
  },
  {
    "id": "k12-22",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Ceza alanında bariz gol şansı engellenip penaltı verilirse?",
    "answer": "İhlal **topla oynamaya ya da top için mücadeleye** yönelikse sarı kart. Tutma, itme, çekme ya da topu oynama ihtimali olmayan durumlarda **kırmızı kart**.",
    "pages": "124",
    "keywords": [
      "DOGSO penaltı",
      "üçlü ceza"
    ]
  },
  {
    "id": "k12-23",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Gol şansını elle engellemenin cezası nedir?",
    "answer": "**Bilerek** elle oynamayla engellemek, nerede olursa olsun kırmızıdır (kendi ceza alanındaki kaleci hariç). Kasıtlı olmayan elle oynama **penaltıyla** cezalandırılıyorsa sarı; ceza alanı dışındaysa kırmızıdır.",
    "pages": "123-124",
    "keywords": [
      "elle gol engelleme",
      "DOGSO el"
    ]
  },
  {
    "id": "k12-24",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Bariz gol şansı hangi ölçütlerle değerlendirilir?",
    "answer": "Kaleye uzaklık, oyunun yönü, topu kontrol etme ya da kazanma ihtimali, savunma ve hücum oyuncularının konumu ve sayısı.",
    "pages": "124",
    "keywords": [
      "DOGSO kriterleri"
    ]
  },
  {
    "id": "k12-25",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Ciddi faullü oyun ile şiddetli hareket farkı nedir?",
    "answer": "**Ciddi faullü oyun:** top için mücadelede, rakibin güvenliğini tehlikeye atan ya da aşırı güçlü müdahale. **Şiddetli hareket:** top için mücadele yokken herhangi birine aşırı güç ya da gaddarlık veya buna teşebbüs; temas şart değildir.",
    "pages": "124-125",
    "keywords": [
      "ciddi faul",
      "şiddetli hareket",
      "arkadan kayma"
    ]
  },
  {
    "id": "k12-26",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Top mücadelesi yokken yüze ya da başa vurmak",
    "answer": "Eliyle ya da koluyla bilerek vuran, kullanılan güç yok sayılacak kadar hafif değilse **şiddetli hareketten** ihraç edilir.",
    "pages": "125",
    "keywords": [
      "yüze vurma",
      "dirsek",
      "tokat"
    ]
  },
  {
    "id": "k12-27",
    "law": 12,
    "section": "Kartlar ve avantaj",
    "question": "Teknik alandan ihlal yapan belirlenemezse?",
    "answer": "Teknik alanda bulunan teknik direktör cezalandırılır.",
    "pages": "125",
    "keywords": [
      "teknik direktör",
      "yedek kulübesi"
    ]
  },
  {
    "id": "k12-28",
    "law": 12,
    "section": "Oyun nasıl yeniden başlar?",
    "question": "Sözlü ihlallerde oyun nasıl başlar?",
    "answer": "Sözlü ihlallerin tümü **endirekt serbest vuruşla** cezalandırılır.",
    "pages": "127",
    "keywords": [
      "küfür",
      "itiraz",
      "sözlü ihlal"
    ]
  },
  {
    "id": "k12-29",
    "law": 12,
    "section": "Oyun nasıl yeniden başlar?",
    "question": "Takım arkadaşına ya da hakeme karşı fiziksel ihlal",
    "answer": "Top oyundayken saha içinde takım arkadaşına, yedeğe, takım görevlisine ya da maç görevlisine karşı yapılan fiziksel ihlal **direkt serbest vuruş veya penaltıdır**.",
    "pages": "127",
    "keywords": [
      "takım arkadaşına vurma",
      "hakeme müdahale"
    ]
  },
  {
    "id": "k12-30",
    "law": 12,
    "section": "Oyun nasıl yeniden başlar?",
    "question": "Cisim atılırsa vuruş nereden kullanılır?",
    "answer": "Rakibe, görevliye ya da topa cisim atılırsa direkt serbest vuruş, cismin isabet ettiği ya da edebileceği yerden kullanılır; yer saha dışındaysa en yakın sınır çizgisinden. İhlali yapanın ceza alanındaysa penaltıdır. Atış kontrolsüzse sarı, aşırı güçlüyse kırmızı kart.",
    "pages": "127-128",
    "keywords": [
      "cisim atma",
      "şişe",
      "ayakkabı"
    ]
  }
]
