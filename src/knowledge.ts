/** Bilgi bankası kartları (docs/04 S14). Oyun Kuralları 2026/27 esas alınarak
 *  **kendi ifadelerimizle** yazılır; resmî metin kopyalanmaz. `**…**` vurgudur.
 *  `pages` kitabın sayfa numarasıdır. Bölüm adı "Protokol:" ile başlayan
 *  kartlar bir Oyun Kuralı metninden değil, kitabın protokol bölümlerinden
 *  gelir; kitabın atıf verdiği kurala bağlanmışlardır. */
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
    "law": 1,
    "section": "Ölçüler ve çizgiler",
    "pages": "46-47",
    "question": "Saha ne kadar büyük olabilir?",
    "answer": "Taç çizgisi **90–120 m**, kale çizgisi **45–90 m** arasındadır ve taç çizgisi kale çizgisinden uzun olmak zorundadır. Uluslararası maçlarda aralık daralır: **100–110 m** ve **64–75 m**.",
    "keywords": [
      "saha ölçüsü",
      "uzunluk",
      "genişlik",
      "uluslararası"
    ],
    "id": "k1-1"
  },
  {
    "law": 1,
    "section": "Ölçüler ve çizgiler",
    "pages": "45-47",
    "question": "Çizginin üstündeki top ya da ayak hangi alandadır?",
    "answer": "Her çizgi, sınırladığı alanın **içindedir**. Taç çizgisine basan top hâlâ oyundadır, ceza alanı çizgisi üzerindeki faul ceza alanı içinde sayılır. Çizgiler eşit genişlikte ve en çok **12 cm** olur.",
    "keywords": [
      "çizgi",
      "çizgi üstü",
      "alana dahil",
      "12 cm"
    ],
    "id": "k1-2"
  },
  {
    "law": 1,
    "section": "Ölçüler ve çizgiler",
    "pages": "48",
    "question": "Ceza alanı ve penaltı noktası nasıl ölçülür?",
    "answer": "Direklerin iç kenarlarından **16,5 m** açılan iki dik çizgi sahaya 16,5 m uzatılır ve birleştirilir. Penaltı noktası direklerin tam ortasından **11 m** geridedir; ceza alanının dışına, bu noktadan **9,15 m** yarıçaplı ceza yayı çizilir.",
    "keywords": [
      "ceza alanı",
      "16,5",
      "penaltı noktası",
      "ceza yayı"
    ],
    "id": "k1-3"
  },
  {
    "law": 1,
    "section": "Ölçüler ve çizgiler",
    "pages": "48",
    "question": "Kale alanı ve köşe alanı ne kadardır?",
    "answer": "Kale alanı direklerin iç kenarlarından **5,5 m** açılarak aynı yöntemle çizilir. Köşe alanı, köşe bayrak direğinden sahanın içine çizilen **1 m** yarıçaplı çeyrek dairedir.",
    "keywords": [
      "kale alanı",
      "altı pas",
      "köşe alanı",
      "5,5"
    ],
    "id": "k1-4"
  },
  {
    "law": 1,
    "section": "Kale ve bayraklar",
    "pages": "50",
    "question": "Kale ölçüleri nedir?",
    "answer": "Direklerin iç yüzleri arası **7,32 m**, üst direğin alt kenarı yerden **2,44 m**. Direkler ve üst direk beyazdır, en çok 12 cm genişliğindedir ve iki kalede aynı biçimde olmalıdır.",
    "keywords": [
      "kale ölçüsü",
      "7,32",
      "2,44",
      "direk"
    ],
    "id": "k1-5"
  },
  {
    "law": 1,
    "section": "Kale ve bayraklar",
    "pages": "50",
    "question": "Üst direk kırılırsa ne olur?",
    "answer": "Oyun durur ve direk onarılana ya da yerine takılana kadar beklenir; sonra **hakem atışıyla** devam edilir. Onarılamıyorsa maç tatil edilir. Üst direğin yerine **ip ya da esnek bir malzeme kullanılamaz**.",
    "keywords": [
      "üst direk",
      "kırılma",
      "ip",
      "tatil"
    ],
    "id": "k1-6"
  },
  {
    "law": 1,
    "section": "Kale ve bayraklar",
    "pages": "48-49",
    "question": "Köşe bayrak direği zorunlu mudur?",
    "answer": "Evet, dört köşede de bulunmalıdır: en az **1,5 m** boyunda ve ucu **sivri olmayan** bir direk. Orta çizginin iki ucuna, taç çizgisinin en az 1 m dışına bayrak direği konması ise isteğe bağlıdır.",
    "keywords": [
      "bayrak direği",
      "köşe",
      "1,5 m",
      "orta çizgi"
    ],
    "id": "k1-7"
  },
  {
    "law": 1,
    "section": "Saha düzeni",
    "pages": "47",
    "question": "Oyuncu sahaya işaret çizerse ne olur?",
    "answer": "İzin verilmeyen işaret yapan oyuncuya sportmenlik dışı davranıştan **ihtar** verilir. Hakem bunu maç sırasında fark ederse ihtarı, top **oyun dışı olduğunda** gösterir.",
    "keywords": [
      "saha işareti",
      "krampon izi",
      "ihtar"
    ],
    "id": "k1-8"
  },
  {
    "law": 1,
    "section": "Saha düzeni",
    "pages": "49",
    "question": "Teknik alanda kaç kişi talimat verebilir?",
    "answer": "Aynı anda **yalnızca bir kişi** taktik talimat verebilir. Teknik alandaki herkes sorumlu davranmak ve alan içinde kalmak zorundadır; doktorun sakatlanan oyuncuya gitmesi gibi durumlar istisnadır.",
    "keywords": [
      "teknik alan",
      "talimat",
      "antrenör"
    ],
    "id": "k1-9"
  },
  {
    "law": 1,
    "section": "Terimler sözlüğü",
    "pages": "195",
    "question": "Oyun Kurallarını kim değiştirir?",
    "answer": "**IFAB** — dört Britanya futbol federasyonu ile FIFA'dan oluşur. Kural değişiklikleri prensip olarak yalnızca **şubat ya da mart** aylarındaki Yıllık Genel Kurul Toplantısında onaylanır.",
    "keywords": [
      "IFAB",
      "kural değişikliği",
      "genel kurul",
      "terim"
    ],
    "id": "k1-10"
  },
  {
    "law": 2,
    "section": "Topun nitelikleri",
    "pages": "55",
    "question": "Maç topunun ölçüleri nedir?",
    "answer": "Yuvarlak, uygun malzemeden; çevresi **68–70 cm**, maç başındaki ağırlığı **410–450 g**, basıncı deniz seviyesinde **0,6–1,1 atmosfer**.",
    "keywords": [
      "top ölçüsü",
      "çevre",
      "ağırlık",
      "basınç"
    ],
    "id": "k2-1"
  },
  {
    "law": 2,
    "section": "Topun nitelikleri",
    "pages": "56",
    "question": "Oyun sürerken top patlarsa ne olur?",
    "answer": "Oyun durdurulur ve **hakem atışıyla** yeniden başlatılır.",
    "keywords": [
      "top patladı",
      "kusurlu top",
      "hakem atışı"
    ],
    "id": "k2-2"
  },
  {
    "law": 2,
    "section": "Topun nitelikleri",
    "pages": "56",
    "question": "Top bir başlatma sırasında bozulursa?",
    "answer": "Başlama vuruşu, kale vuruşu, köşe vuruşu, serbest vuruş, penaltı ya da taç atışı sırasında bozulursa **o başlatma yinelenir** — hakem atışı yapılmaz.",
    "keywords": [
      "başlatma",
      "yineleme",
      "kusurlu top"
    ],
    "id": "k2-3"
  },
  {
    "law": 2,
    "section": "Topun nitelikleri",
    "pages": "56",
    "question": "Penaltı atılırken top bozulursa?",
    "answer": "Top ileri giderken bir oyuncuya, direğe ya da üst direğe **değmeden** bozulduysa penaltı **tekrarlanır**.",
    "keywords": [
      "penaltı",
      "top bozuldu",
      "tekrar"
    ],
    "id": "k2-4"
  },
  {
    "law": 2,
    "section": "Topun nitelikleri",
    "pages": "56",
    "question": "Top maç sırasında değiştirilebilir mi?",
    "answer": "Yalnızca **hakemin izniyle**. Saha çevresine kurallara uygun yedek toplar konabilir, ama bunların kullanımı da hakemin kontrolündedir.",
    "keywords": [
      "top değişimi",
      "yedek top",
      "izin"
    ],
    "id": "k2-5"
  },
  {
    "law": 3,
    "section": "Oyuncu sayısı",
    "pages": "59",
    "question": "Sahada kaç oyuncu olur, en az kaç oyuncuyla oynanır?",
    "answer": "Her takımda biri kaleci olmak üzere en fazla **11** oyuncu bulunur. Bir takım **7 oyuncunun altına** düşerse maç başlayamaz ve devam edemez.",
    "keywords": [
      "oyuncu sayısı",
      "en az 7",
      "11 oyuncu"
    ],
    "id": "k3-1"
  },
  {
    "law": 3,
    "section": "Oyuncu sayısı",
    "pages": "59",
    "question": "Oyuncular sahayı kasten terk edip takım 7'nin altına düşerse?",
    "answer": "Hakem oyunu **hemen durdurmak zorunda değildir**, avantaj oynatabilir. Ancak top oyun dışı olduğunda takımlardan birinin yedi oyuncusu yoksa oyun kaldığı yerden sürdürülemez.",
    "keywords": [
      "sahayı terk",
      "yedi oyuncu",
      "avantaj"
    ],
    "id": "k3-2"
  },
  {
    "law": 3,
    "section": "Oyuncu değişikliği",
    "pages": "59-60",
    "question": "Kaç oyuncu değişikliği yapılabilir?",
    "answer": "Resmi liglerde sayıyı FIFA, konfederasyon ya da federasyon belirler; **en çok beş** değişiklik olur. Beş değişikliğe izin verilen üst düzey ve 'A' millî maçlarında her takımın **üç değişiklik fırsatı** vardır; devre arası bu fırsatlardan sayılmaz.",
    "keywords": [
      "değişiklik sayısı",
      "beş",
      "fırsat",
      "devre arası"
    ],
    "id": "k3-3"
  },
  {
    "law": 3,
    "section": "Oyuncu değişikliği",
    "pages": "61-63",
    "question": "Çıkan oyuncu sahadan nasıl ve ne kadar sürede çıkar?",
    "answer": "Değişiklik tabelası gösterildikten (yoksa hakem işaret ettikten) sonra **10 saniye** içinde ve hakem başka bir yer göstermedikçe **en yakın sınır çizgisinden** çıkar. Güvenlik ve sakatlık durumları istisnadır.",
    "keywords": [
      "10 saniye",
      "sahadan çıkış",
      "en yakın çizgi"
    ],
    "id": "k3-4"
  },
  {
    "law": 3,
    "section": "Oyuncu değişikliği",
    "pages": "63",
    "question": "Çıkan oyuncu 10 saniyede çıkmazsa ne olur?",
    "answer": "Yedek **henüz giremez** ve oyun başlatılır. Değişiklik iptal edilemez, başka yedek kullanılamaz; yedek ancak oyun başladıktan **bir dakika sonraki ilk duraklamada** hakemin izniyle girebilir. İhtar yalnızca gecikme aşırıysa verilir.",
    "keywords": [
      "gecikme",
      "bir dakika",
      "yedek bekler"
    ],
    "id": "k3-5"
  },
  {
    "law": 3,
    "section": "Oyuncu değişikliği",
    "pages": "62",
    "question": "Oyuncu değişikliği tam olarak ne zaman tamamlanır?",
    "answer": "Yedek oyuncu **sahaya girdiği anda**. O andan itibaren çıkan oyuncu 'değiştirilmiş oyuncu', yedek ise 'oyuncu' olur ve oyunu her türlü başlatmayla sürdürebilir.",
    "keywords": [
      "değişiklik tamamlandı",
      "yedek girdi"
    ],
    "id": "k3-6"
  },
  {
    "law": 3,
    "section": "Oyuncu değişikliği",
    "pages": "62",
    "question": "Kaleci nasıl değiştirilir?",
    "answer": "Herhangi bir oyuncu kaleciyle yer değiştirebilir; ama **hakem önceden bilgilendirilmeli** ve değişiklik **oyun durmuşken** yapılmalıdır.",
    "keywords": [
      "kaleci değişimi",
      "yer değiştirme"
    ],
    "id": "k3-7"
  },
  {
    "law": 3,
    "section": "Oyuncu değişikliği",
    "pages": "62",
    "question": "İzinsiz kaleci değişiminde ne yapılır?",
    "answer": "Hakem oyunu **durdurmaz**; top oyun dışı olduğunda yer değiştiren **iki oyuncuya da ihtar** verir.",
    "keywords": [
      "izinsiz kaleci",
      "ihtar",
      "iki oyuncu"
    ],
    "id": "k3-8"
  },
  {
    "law": 3,
    "section": "İhraç ve fazladan kişi",
    "pages": "63",
    "question": "İhraç edilen oyuncunun yeri doldurulabilir mi?",
    "answer": "**Başlama vuruşundan sonra** ihraç edilen oyuncunun yerine kimse giremez. Listeler verildikten sonra ama maç başlamadan önce ihraç edilirse yerine isimli bir yedek geçebilir ve değişiklik hakkı eksilmez.",
    "keywords": [
      "ihraç",
      "yerine girme",
      "eksik kalma",
      "kırmızı kart"
    ],
    "id": "k3-9"
  },
  {
    "law": 3,
    "section": "İhraç ve fazladan kişi",
    "pages": "64",
    "question": "Sahaya fazladan biri girerse oyun nasıl başlar?",
    "answer": "Hakem yalnızca **müdahale varsa** durdurur. Müdahale eden takım görevlisi, yedek, değiştirilmiş ya da ihraç edilmiş oyuncuysa **direkt serbest vuruş** (ceza alanındaysa penaltı); saha dışından biriyse **hakem atışı** ile başlanır.",
    "keywords": [
      "fazladan kişi",
      "sahaya giren",
      "taraftar"
    ],
    "id": "k3-10"
  },
  {
    "law": 3,
    "section": "İhraç ve fazladan kişi",
    "pages": "65",
    "question": "Gol anında sahada fazladan biri varsa gol geçerli mi?",
    "answer": "Fazladan kişi **gol atan** takımdansa ya da oyuna karışan saha dışı biriyse gol **geçersizdir**. **Gol yiyen** takımdansa veya oyuna karışmamış saha dışı biriyse gol **geçerlidir**. Oyun yeniden başladıktan sonra fark edilirse gol iptal edilemez.",
    "keywords": [
      "gol anında fazladan kişi",
      "gol geçerli mi"
    ],
    "id": "k3-11"
  },
  {
    "law": 3,
    "section": "İhraç ve fazladan kişi",
    "pages": "64",
    "question": "Oyuncu hakemden izinsiz sahaya dönerse?",
    "answer": "**İhtar** verilir. Oyun durdurulduysa, müdahale varsa müdahalenin olduğu yerden **direkt serbest vuruş**, müdahale yoksa topun bulunduğu yerden **endirekt serbest vuruş** ile başlanır.",
    "keywords": [
      "izinsiz dönüş",
      "sahaya girme",
      "ihtar"
    ],
    "id": "k3-12"
  },
  {
    "law": 3,
    "section": "Protokol: oyuncu değişikliği süresi",
    "pages": "22",
    "question": "On saniyelik süre tam olarak ne zaman başlar?",
    "answer": "Değişiklik **tabelası gösterildiğinde**, tabela yoksa hakem değişikliği **işaret ettiğinde**. Hakem yedeğin ekipmanını orta çizgide kontrol ediyorsa süre, kontrol bitip hakem işaret verince başlar.",
    "keywords": [
      "on saniye",
      "ne zaman başlar",
      "tabela",
      "protokol"
    ],
    "id": "k3-13"
  },
  {
    "law": 3,
    "section": "Protokol: oyuncu değişikliği süresi",
    "pages": "23",
    "question": "Aynı duraklamada birkaç değişiklik varsa süre nasıl sayılır?",
    "answer": "Çıkacak oyuncuların hepsi, **son değişiklik için** tabela gösterildiği/işaret verildiği andan itibaren on saniye içinde sahayı terk etmelidir. Aradaki tabela/işaret geciktirilemez.",
    "keywords": [
      "çoklu değişiklik",
      "on saniye",
      "aynı duraklama",
      "protokol"
    ],
    "id": "k3-14"
  },
  {
    "law": 3,
    "section": "Protokol: oyuncu değişikliği süresi",
    "pages": "23",
    "question": "Hakem on saniye kuralını uygulamayabilir mi?",
    "answer": "Uygulamayabilir: oyuncunun **sakatlığı** çıkmasını açıkça engelliyorsa ya da **güvenlik** nedeniyle en yakın çizgiden çıkamıyorsa. Ayrıca geri sayım biterken oyuncu çizgiye çok yakınsa ya da geçmek üzereyse yedeğin girmesine **izin verilmelidir** — amaç zaman geçirmeyi önlemektir, ceza vermek değil.",
    "keywords": [
      "on saniye istisna",
      "sakatlık",
      "güvenlik",
      "protokol"
    ],
    "id": "k3-15"
  },
  {
    "law": 3,
    "section": "Protokol: oyuncu değişikliği süresi",
    "pages": "23",
    "question": "Süre aşılırsa oyuncuya kart verilir mi?",
    "answer": "Yalnızca gecikme **aşırıysa** ihtar verilir. Asıl yaptırım karttan çok şudur: yedek giremez ve ancak oyun başladıktan **bir dakika** sonraki ilk duraklamada girebilir.",
    "keywords": [
      "gecikme kartı",
      "ihtar",
      "bir dakika",
      "protokol"
    ],
    "id": "k3-16"
  },
  {
    "law": 3,
    "section": "Protokol: beyin sarsıntısı değişikliği",
    "pages": "38",
    "question": "Beyin sarsıntısı değişikliği normal haktan düşer mi?",
    "answer": "**Düşmez.** Beyin sarsıntısı geçiren ya da geçirdiğinden şüphelenilen oyuncu değiştirilip maça dönmediğinde yapılan **ek kalıcı** değişiklik, izin verilen değişiklik sayısına ve fırsatlarına **sayılmaz**.",
    "keywords": [
      "beyin sarsıntısı",
      "ek değişiklik",
      "hak düşmez",
      "protokol"
    ],
    "id": "k3-17"
  },
  {
    "law": 3,
    "section": "Protokol: beyin sarsıntısı değişikliği",
    "pages": "38",
    "question": "Beyin sarsıntısı değişikliği her maçta var mı?",
    "answer": "Hayır — **müsabaka talimatları** bu protokolü uygulamayı seçmişse geçerlidir. Oyun Kuralları yalnızca izin verir, zorunlu kılmaz.",
    "keywords": [
      "beyin sarsıntısı",
      "müsabaka talimatı",
      "zorunlu mu",
      "protokol"
    ],
    "id": "k3-18"
  },
  {
    "law": 3,
    "section": "Terimler sözlüğü",
    "pages": "203",
    "question": "'Saha dışı kişi' kimdir?",
    "answer": "Maç görevlisi olmayan ve takım listesinde bulunmayan **herkes** — ayrıca **hayvan, nesne, yapı** gibi şeyler de bu kapsamdadır. Müdahalesi hâlinde oyun hakem atışıyla başlar.",
    "keywords": [
      "saha dışı kişi",
      "outside agent",
      "hayvan",
      "terim"
    ],
    "id": "k3-19"
  },
  {
    "law": 4,
    "section": "Zorunlu ekipman",
    "pages": "67",
    "question": "Oyuncunun zorunlu ekipmanları nelerdir?",
    "answer": "**Kollu forma**, şort, çoraplar, **tekmelik** ve ayakkabı. Çorabın üstüne bant ya da başka malzeme sarılırsa, o kısımla **aynı renkte** olmalıdır.",
    "keywords": [
      "zorunlu ekipman",
      "forma",
      "tekmelik",
      "çorap"
    ],
    "id": "k4-1"
  },
  {
    "law": 4,
    "section": "Zorunlu ekipman",
    "pages": "67",
    "question": "Tekmelik nasıl olmalı?",
    "answer": "Uygun malzemeden, yeterli korumayı sağlayacak boyutta ve **çorapla tamamen örtülmüş** olmalıdır. Boyutundan ve uygunluğundan **oyuncu sorumludur**.",
    "keywords": [
      "tekmelik",
      "çorapla örtülü",
      "koruma"
    ],
    "id": "k4-2"
  },
  {
    "law": 4,
    "section": "Güvenlik ve takı",
    "pages": "67",
    "question": "Takı takılabilir mi?",
    "answer": "Aksesuar ancak **tehlikeli değilse** ve güvenli biçimde kapatılmışsa kullanılabilir. Tehlikeli sayılan bir eşya **bantlanmaz, tamamen çıkarılır**. Çıkarmayı reddeden ya da yeniden takan oyuncu **ihtar** alır.",
    "keywords": [
      "takı",
      "küpe",
      "yüzük",
      "bantlama"
    ],
    "id": "k4-3"
  },
  {
    "law": 4,
    "section": "Güvenlik ve takı",
    "pages": "69",
    "question": "Oyuncu elektronik cihaz kullanabilir mi?",
    "answer": "Oyuncular (yedekler ve ihraç edilenler dâhil) elektronik ya da iletişim cihazı **kullanamaz**; izin verilen yerlerde EPTS istisnadır. Takım görevlileri yalnızca küçük, elde taşınır cihazlar kullanabilir.",
    "keywords": [
      "elektronik",
      "akıllı saat",
      "kulaklık",
      "EPTS"
    ],
    "id": "k4-4"
  },
  {
    "law": 4,
    "section": "Renkler",
    "pages": "68",
    "question": "Renkler nasıl olmalı?",
    "answer": "İki takım birbirinden ve hakemlerden, her kaleci de diğer oyunculardan ve hakemlerden **ayırt edilebilir** renk giyer. İki kalecinin forması aynı renkse ve başka forma yoksa hakem maçın oynanmasına izin verir.",
    "keywords": [
      "renk",
      "forma rengi",
      "kaleci forması"
    ],
    "id": "k4-5"
  },
  {
    "law": 4,
    "section": "Renkler",
    "pages": "68",
    "question": "Forma altı ve şort altı ne renk olmalı?",
    "answer": "Forma altına giyilen giysi, **forma kolunun ana rengiyle** aynı tek renk olmalı ya da kolun desenini birebir taşımalıdır. Şort altlığı şortun ana rengiyle aynı olur ve aynı takımdaki herkes aynı rengi giyer.",
    "keywords": [
      "forma altı",
      "tayt",
      "şort altı",
      "renk"
    ],
    "id": "k4-6"
  },
  {
    "law": 4,
    "section": "İhlaller",
    "pages": "68",
    "question": "Ayakkabısı çıkan oyuncu gol atarsa gol sayılır mı?",
    "answer": "**Sayılır.** Ayakkabısı ya da tekmeliği kazara çıkan oyuncu bunu en kısa sürede giymelidir; giyemeden topla oynarsa ya da gol atarsa gol geçerlidir.",
    "keywords": [
      "ayakkabı çıktı",
      "gol geçerli",
      "tekmelik düştü"
    ],
    "id": "k4-7"
  },
  {
    "law": 4,
    "section": "İhlaller",
    "pages": "71",
    "question": "Ekipman ihlalinde oyun durur mu?",
    "answer": "**Durmak zorunda değildir.** Oyuncuya ekipmanını düzeltmek için sahadan çıkması söylenir; düzeltmediyse ilk duruşta çıkar. Dönmeden önce ekipmanı kontrol edilir ve ancak **hakemin izniyle** girer; izinsiz girerse ihtar alır.",
    "keywords": [
      "ekipman ihlali",
      "sahadan çıkma",
      "izinle dönüş"
    ],
    "id": "k4-8"
  },
  {
    "law": 5,
    "section": "Yetki ve kararlar",
    "pages": "73",
    "question": "Hakemin kararı ne zaman kesinleşir?",
    "answer": "Hakem oyunu **yeniden başlattıysa**, devreyi bitirme işaretini verip sahadan ayrıldıysa ya da maçı tatil ettiyse, tekrar başlatma kararını artık değiştiremez — başka bir görevli uyarsa ya da kendisi hatayı fark etse bile.",
    "keywords": [
      "karar değişmez",
      "kesin karar",
      "yeniden başlatma"
    ],
    "id": "k5-1"
  },
  {
    "law": 5,
    "section": "Yetki ve kararlar",
    "pages": "73",
    "question": "Hakem hangi teknolojilerden yararlanabilir?",
    "answer": "Müsabaka organizatörü izin verdiyse **VAR protokolü**, topun oyunda olup olmadığı için **gol çizgisi teknolojisi (GLT)** ve ofsayt için **yarı otomatik ofsayt teknolojisi (SAOT)**.",
    "keywords": [
      "teknoloji",
      "VAR",
      "GLT",
      "SAOT"
    ],
    "id": "k5-2"
  },
  {
    "law": 5,
    "section": "Avantaj ve disiplin",
    "pages": "74",
    "question": "Avantaj ne zaman geri alınır?",
    "answer": "Hakem ihlale rağmen oyunun sürmesine izin verir; beklenen avantaj **o anda ya da birkaç saniye içinde** doğmazsa ilk ihlali cezalandırır ve oyunu ona göre başlatır.",
    "keywords": [
      "avantaj",
      "birkaç saniye",
      "geri dönme"
    ],
    "id": "k5-3"
  },
  {
    "law": 5,
    "section": "Avantaj ve disiplin",
    "pages": "74",
    "question": "Aynı anda birden fazla ihlal olursa hangisi cezalandırılır?",
    "answer": "**Daha ciddi olanı** — yaptırım, oyunun nasıl başlayacağı, fiziksel şiddet ve taktiksel etki birlikte değerlendirilir.",
    "keywords": [
      "birden fazla ihlal",
      "daha ciddi",
      "hangisi"
    ],
    "id": "k5-4"
  },
  {
    "law": 5,
    "section": "Avantaj ve disiplin",
    "pages": "74-75",
    "question": "Hakemin disiplin yetkisi ne zaman başlar, ne zaman biter?",
    "answer": "Maç öncesi inceleme için **oyun alanına girdiği andan**, maç sonunda **sahayı terk ettiği ana** kadar. Kart gösterme yetkisi maç başında sahaya girişten bitime kadar sürer; devre arası, uzatmalar ve penaltı atışları buna dâhildir.",
    "keywords": [
      "disiplin yetkisi",
      "ne zaman",
      "kart gösterme"
    ],
    "id": "k5-5"
  },
  {
    "law": 5,
    "section": "Avantaj ve disiplin",
    "pages": "75",
    "question": "Takım görevlisine kart gösterilir mi?",
    "answer": "Gösterilir: sorumsuz davranan görevli uyarılır, **sarı** ya da **kırmızı** kart görür; kırmızıda teknik alanı ve çevresini terk eder. Davranışı yapan **belirlenemezse ceza teknik direktöre** yazılır.",
    "keywords": [
      "takım görevlisi",
      "antrenör kartı",
      "teknik direktör"
    ],
    "id": "k5-6"
  },
  {
    "law": 5,
    "section": "Sakatlık ve kanama",
    "pages": "75",
    "question": "Sakatlıkta oyun ne zaman durdurulur?",
    "answer": "Oyuncu **hafif** sakatlandıysa top oyun dışına çıkana kadar devam edilir. **Ciddi** sakatlıkta oyun durdurulur ve oyuncu sahadan çıkarılır; **sahada tedavi edilemez**. Oyun başladıktan bir dakika sonra dönebilir.",
    "keywords": [
      "sakatlık",
      "tedavi",
      "bir dakika",
      "durdurma"
    ],
    "id": "k5-7"
  },
  {
    "law": 5,
    "section": "Sakatlık ve kanama",
    "pages": "76",
    "question": "Kanaması olan oyuncu ne yapar?",
    "answer": "Sahayı terk eder. Ancak hakem **kanamanın durduğundan** ve ekipmanında kan kalmadığından emin olup işaret verince dönebilir.",
    "keywords": [
      "kanama",
      "kanlı forma",
      "dönüş"
    ],
    "id": "k5-8"
  },
  {
    "law": 5,
    "section": "Sakatlık ve kanama",
    "pages": "76",
    "question": "Sakatlanan oyuncuya kart gösterilecekse ne zaman gösterilir?",
    "answer": "Oyuncu tedavi için **sahayı terk etmeden önce** kart gösterilmelidir.",
    "keywords": [
      "sakat oyuncuya kart",
      "tedavi",
      "çıkmadan önce"
    ],
    "id": "k5-9"
  },
  {
    "law": 5,
    "section": "Sakatlık ve kanama",
    "pages": "76",
    "question": "Sakatlık için durdurulan oyun nasıl başlar?",
    "answer": "Oyun başka bir sebeple durmadıysa ve sakatlık bir kural ihlalinden doğmadıysa **hakem atışıyla**.",
    "keywords": [
      "sakatlık sonrası",
      "hakem atışı"
    ],
    "id": "k5-10"
  },
  {
    "law": 5,
    "section": "VAR ve dış müdahale",
    "pages": "77",
    "question": "VAR hangi kararlara karışabilir?",
    "answer": "Yalnızca **açık ve bariz hata** ya da **gözden kaçan ciddi olay** varsa: gol/gol değil, penaltı/penaltı değil, **kırmızı kart** (açıkça hatalı ikinci ihtar dâhil), **yanlış kimlik tespiti** ve müsabaka seçeneğiyse açıkça hatalı verilen **köşe vuruşu**.",
    "keywords": [
      "VAR",
      "hangi durumlar",
      "inceleme",
      "köşe vuruşu"
    ],
    "id": "k5-11"
  },
  {
    "law": 5,
    "section": "VAR ve dış müdahale",
    "pages": "77",
    "question": "Oyun yeniden başladıktan sonra VAR incelemesi yapılabilir mi?",
    "answer": "Yalnızca sınırlı durumlarda: **yanlış kimlik tespiti**, şiddetli hareket, tükürme, ısırma ve aşırı saldırgan/aşağılayıcı davranışlar.",
    "keywords": [
      "oyun başladıktan sonra",
      "VAR",
      "kimlik"
    ],
    "id": "k5-12"
  },
  {
    "law": 5,
    "section": "VAR ve dış müdahale",
    "pages": "76",
    "question": "Seyirci düdük çalarsa ne olur?",
    "answer": "Oyunu etkileyecek biçimde çalındıysa oyun durdurulur ve **hakem atışıyla** başlatılır.",
    "keywords": [
      "seyirci düdüğü",
      "dış müdahale",
      "hakem atışı"
    ],
    "id": "k5-13"
  },
  {
    "law": 5,
    "section": "VAR ve dış müdahale",
    "pages": "74",
    "question": "Hakem maçı yönetemeyecek duruma gelirse?",
    "answer": "Oyun, **top oyun dışına çıkana kadar** diğer maç görevlilerinin kontrolünde sürebilir.",
    "keywords": [
      "hakem sakatlandı",
      "görevliler",
      "devam"
    ],
    "id": "k5-14"
  },
  {
    "law": 5,
    "section": "VAR protokolü · ilkeler",
    "pages": "153",
    "question": "VAR hangi dört konuda devreye girebilir?",
    "answer": "**Gol/gol değil**, **penaltı/penaltı değil**, **kırmızı kart** (açıkça yanlış verilmiş ikinci ihtar dâhil) ve **yanlış kimlik tespiti**. Yalnızca 'açık ve bariz hata' ya da 'gözden kaçan ciddi olay' varsa.",
    "keywords": [
      "VAR kapsamı",
      "dört konu",
      "açık ve bariz hata",
      "protokol"
    ],
    "id": "k5-15"
  },
  {
    "law": 5,
    "section": "VAR protokolü · ilkeler",
    "pages": "155",
    "question": "Köşe vuruşu VAR'a gider mi?",
    "answer": "Yalnızca müsabaka talimatı bu seçeneği açtıysa ve karar **oyunun başlamasını geciktirmeden derhal** değiştirilebiliyorsa. Beşinci kategori budur; diğer dördü gibi zorunlu değildir.",
    "keywords": [
      "köşe vuruşu VAR",
      "beşinci kategori",
      "opsiyonel",
      "protokol"
    ],
    "id": "k5-16"
  },
  {
    "law": 5,
    "section": "VAR protokolü · ilkeler",
    "pages": "153",
    "question": "Hakem kararı VAR'a bırakabilir mi?",
    "answer": "**Bırakamaz.** Hakem her zaman bir karar vermek zorundadır; 'karar vermeyip sonra VAR'a bakmak' yasaktır. İhlalden sonra oyunun devamına izin vermek de bir karardır ve incelenebilir.",
    "keywords": [
      "karar vermemek",
      "VAR'a bırakma",
      "oyun devam",
      "protokol"
    ],
    "id": "k5-17"
  },
  {
    "law": 5,
    "section": "VAR protokolü · ilkeler",
    "pages": "153-154",
    "question": "İncelemeyi kim başlatır?",
    "answer": "**Yalnızca hakem.** VAR ve diğer görevliler ancak **tavsiye** edebilir. Nihai kararı her zaman hakem verir — ister VAR'dan gelen bilgiyle, ister sahada inceleme (OFR) yaparak.",
    "keywords": [
      "inceleme kim başlatır",
      "tavsiye",
      "nihai karar",
      "protokol"
    ],
    "id": "k5-18"
  },
  {
    "law": 5,
    "section": "VAR protokolü · ilkeler",
    "pages": "154",
    "question": "İnceleme için süre sınırı var mı?",
    "answer": "**Yoktur** — doğruluk hızdan önemlidir. Bir pozisyonda birden fazla incelenebilir karar olabileceği için azami süre konmamıştır.",
    "keywords": [
      "inceleme süresi",
      "zaman sınırı",
      "doğruluk",
      "protokol"
    ],
    "id": "k5-19"
  },
  {
    "law": 5,
    "section": "VAR protokolü · ilkeler",
    "pages": "154",
    "question": "Teknik direktör ya da oyuncu inceleme isteyebilir mi?",
    "answer": "**Gerek yoktur**, çünkü VAR her pozisyonu zaten otomatik kontrol eder. İnceleme sürecinde oyuncular ve görevliler hakemin etrafını saramaz, onu etkilemeye çalışamaz.",
    "keywords": [
      "inceleme talebi",
      "hakemi sarmak",
      "otomatik kontrol",
      "protokol"
    ],
    "id": "k5-20"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "157",
    "question": "'Kontrol' ile 'inceleme' arasındaki fark nedir?",
    "answer": "**Kontrol**, VAR'ın her gol, penaltı, kırmızı kart ve kimlik durumunu kendiliğinden gözden geçirmesidir; hata yoksa hakeme hiç ulaşılmaz — buna **sessiz kontrol** denir. **İnceleme** ise hakemin başlattığı, görüntüye dayalı yeniden değerlendirmedir.",
    "keywords": [
      "kontrol inceleme farkı",
      "sessiz kontrol",
      "protokol"
    ],
    "id": "k5-21"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "157-158",
    "question": "Hakem kontrol sürerken ne işareti yapar?",
    "answer": "Bir parmağını kulaklığının üzerinde tutar, diğer kolunu açıp uzatır. Bu işaret **kontrol tamamlanana kadar** sürer. İnceleme başlayacaksa hakem ayrıca **'TV işareti'** yapar.",
    "keywords": [
      "kulaklık işareti",
      "TV işareti",
      "kontrol",
      "protokol"
    ],
    "id": "k5-22"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "158",
    "question": "Oyun sürerken inceleme gerekirse hakem ne zaman durdurur?",
    "answer": "Top **tarafsız bir bölgeye ya da duruma** girdiğinde — genellikle iki takımın da hücumda olmadığı an. Oyun zaten durmuşsa hakem yeniden başlamayı geciktirir.",
    "keywords": [
      "ne zaman durdurur",
      "tarafsız bölge",
      "inceleme",
      "protokol"
    ],
    "id": "k5-23"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "158",
    "question": "Hangi kararda sahada inceleme (OFR), hangisinde doğrudan VAR incelemesi uygundur?",
    "answer": "**Öznel** kararlarda (müdahalenin şiddeti, ofsayttaki müdahale, elle oynama yorumu) **OFR**. **Olgusal** kararlarda (oyuncunun konumu, temas noktası, ihlalin ceza alanı içi/dışı, topun dışarı çıkması) **doğrudan VAR incelemesi** — ama kararın benimsetilmesine yardımcı olacaksa OFR de kullanılabilir.",
    "keywords": [
      "OFR",
      "sahada inceleme",
      "öznel olgusal",
      "protokol"
    ],
    "id": "k5-24"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "157-159",
    "question": "Normal hız mı, ağır çekim mi kullanılır?",
    "answer": "**Ağır çekim** olgusal durumlar için: konum, temas noktası, topun çizgiyi geçmesi. **Normal hız** ise ihlalin **şiddetini** ve elle oynama olup olmadığını değerlendirmek için.",
    "keywords": [
      "ağır çekim",
      "normal hız",
      "şiddet",
      "protokol"
    ],
    "id": "k5-25"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "157",
    "question": "Yardımcı hakem bayrağı ne zaman geciktirebilir?",
    "answer": "Yalnızca bir oyuncu **gol atmak üzereyken** ya da ceza alanına doğru **koşu yolu açık** çok net bir atak varken. Gol, penaltı, serbest vuruş, köşe ya da taç kazanılırsa veya ilk atak bitip top kontrol edilirse bayrak kaldırılır.",
    "keywords": [
      "bayrağı geciktirme",
      "yardımcı hakem",
      "ofsayt",
      "protokol"
    ],
    "id": "k5-26"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "159",
    "question": "Oyun yeniden başladıktan sonra inceleme yapılabilir mi?",
    "answer": "Yalnızca **yanlış kimlik tespiti** ve ihraç gerektirebilecek **şiddetli hareket, tükürme, ısırma, aşırı saldırgan/aşağılayıcı hareket** için. Köşe, taç gibi başlatma kararları oyun başladıktan sonra **hiç** değiştirilemez.",
    "keywords": [
      "oyun başladıktan sonra",
      "inceleme",
      "kimlik",
      "protokol"
    ],
    "id": "k5-27"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "160",
    "question": "TV işareti yapan ya da inceleme alanına giren oyuncuya ne olur?",
    "answer": "**TV işaretini ısrarla yapan** veya hakem inceleme alanına (RRA) giren oyuncu, yedek ya da görevli **ihtar** alır. **Video operasyon odasına (VOR)** giren ise **ihraç** edilir.",
    "keywords": [
      "TV işareti ceza",
      "RRA",
      "VOR",
      "ihraç",
      "protokol"
    ],
    "id": "k5-28"
  },
  {
    "law": 5,
    "section": "VAR protokolü · yöntem",
    "pages": "160",
    "question": "VAR hatalı karar verirse maç tekrar edilir mi?",
    "answer": "**Edilmez.** Teknolojinin arızalanması, VAR'ın dâhil olduğu yanlış karar, bir olayı incelememe ya da incelenemeyecek bir durumu incelemiş olmak — hiçbiri maçı geçersiz kılmaz.",
    "keywords": [
      "maç geçerliliği",
      "VAR hatası",
      "tekrar",
      "protokol"
    ],
    "id": "k5-29"
  },
  {
    "law": 5,
    "section": "Protokol: saha dışı tedavi",
    "pages": "24",
    "question": "Sakatlanan oyuncu hangi durumlarda bir dakika dışarıda kalır?",
    "answer": "Kaleci dışındaki saha oyuncusu şu hâllerde: sakatlığı yüzünden **oyun durdurulduysa**, hakem **sağlık ekibini sahaya çağırdıysa** ya da hakem sorduğunda oyuncu **müdahale istediyse**.",
    "keywords": [
      "bir dakika",
      "saha dışı tedavi",
      "sakatlık",
      "tedavi",
      "protokol"
    ],
    "id": "k5-30"
  },
  {
    "law": 5,
    "section": "Protokol: saha dışı tedavi",
    "pages": "25",
    "question": "Bir dakika ne zaman başlar ve oyuncu nasıl döner?",
    "answer": "Süre **oyun yeniden başladığında** başlar ve akan süreyle sayılır. Oyuncu ancak hakemin izniyle döner: top **oyundaysa taç çizgisinden**, oyun dışındaysa **herhangi bir sınır çizgisinden**.",
    "keywords": [
      "bir dakika",
      "nereden döner",
      "taç çizgisi",
      "protokol"
    ],
    "id": "k5-31"
  },
  {
    "law": 5,
    "section": "Protokol: saha dışı tedavi",
    "pages": "25",
    "question": "Hangi sakatlıklarda oyuncu sahada tedavi edilebilir?",
    "answer": "**Kaleci** sakatlandığında; kaleciyle saha oyuncusu **çarpıştığında**; **aynı takımdan** iki oyuncu çarpıştığında; ve **ciddi sakatlıkta** — özellikle kafa travması, kalp rahatsızlığı ya da hayati tehlike.",
    "keywords": [
      "sahada tedavi",
      "istisna",
      "kafa travması",
      "protokol"
    ],
    "id": "k5-32"
  },
  {
    "law": 5,
    "section": "Protokol: saha dışı tedavi",
    "pages": "25",
    "question": "Devre bitmeden bir dakika dolmazsa ne olur?",
    "answer": "Oyuncu **ikinci devrenin başından** itibaren oyuna dönebilir. Aynı ilke normal süre ile uzatma arasında, uzatmanın devre arasında ve uzatma ile penaltı atışları arasında da geçerlidir.",
    "keywords": [
      "devre bitti",
      "bir dakika",
      "uzatma",
      "protokol"
    ],
    "id": "k5-33"
  },
  {
    "law": 5,
    "section": "Protokol: geçici oyun dışı bırakma",
    "pages": "32",
    "question": "Geçici oyun dışı bırakma (sin bin) nerede uygulanır?",
    "answer": "**Gençler, veteranlar, engelliler ve grassroots** müsabakalarında, federasyonun ya da FIFA'nın onayıyla bir **seçenektir**. İhtarlık ihlallerin tümü ya da bir kısmı için uygulanabilir.",
    "keywords": [
      "sin bin",
      "geçici oyun dışı",
      "nerede",
      "protokol"
    ],
    "id": "k5-34"
  },
  {
    "law": 5,
    "section": "Protokol: geçici oyun dışı bırakma",
    "pages": "33",
    "question": "Geçici oyun dışı bırakma ne kadar sürer?",
    "answer": "Bütün ihlaller için **aynıdır** ve toplam oyun süresinin **%10–15**'i kadardır — 90 dakikalık maçta 10 dakika. Süre, oyuncu çıktıktan sonra **oyun yeniden başladığında** işlemeye başlar.",
    "keywords": [
      "sin bin süresi",
      "10 dakika",
      "yüzde",
      "protokol"
    ],
    "id": "k5-35"
  },
  {
    "law": 5,
    "section": "Protokol: geçici oyun dışı bırakma",
    "pages": "33",
    "question": "Geçici oyun dışı bırakma süresinde oyun durursa?",
    "answer": "Hakem, devre sonuna eklenebilecek **kayıp zamanı** (değişiklik, sakatlık, gol kutlaması vb.) bu süreye de **ekler**.",
    "keywords": [
      "sin bin",
      "kayıp zaman",
      "duraklama",
      "protokol"
    ],
    "id": "k5-36"
  },
  {
    "law": 5,
    "section": "Protokol: geçici oyun dışı bırakma",
    "pages": "33",
    "question": "Geçici oyun dışı bırakılan oyuncu nasıl döner, değiştirilebilir mi?",
    "answer": "Süre bitince, top **ilk oyun dışı olduğunda** hakemin izniyle **taç çizgisinden** döner; son söz hakemindir. Süre dolmadan **değiştirilemez**. Kaleciler dâhil bütün oyunculara uygulanır; yedeklere uygulanmaz.",
    "keywords": [
      "sin bin dönüş",
      "değiştirme",
      "kaleci",
      "protokol"
    ],
    "id": "k5-37"
  },
  {
    "law": 5,
    "section": "Terimler sözlüğü",
    "pages": "200",
    "question": "'İhtar' ve 'ihraç' ne anlama gelir?",
    "answer": "**İhtar**, sarı kartla gösterilen ve disiplin merciine raporlanan cezadır; aynı maçta iki ihtar ihraca yol açar. **İhraç**, kırmızı kartla gösterilir; oyuncu maçın kalanında sahayı terk eder ve maç başladıysa **yerine kimse giremez**. Takım görevlisi de ihraç edilebilir.",
    "keywords": [
      "ihtar",
      "ihraç",
      "sarı kart",
      "kırmızı kart",
      "terim"
    ],
    "id": "k5-38"
  },
  {
    "law": 5,
    "section": "Terimler sözlüğü",
    "pages": "201",
    "question": "'Kanaat' nedir?",
    "answer": "Hakemin ya da diğer görevlilerin karar verirken kullandığı **yargı**. Oyun Kuralları birçok yerde ölçü değil, kanaat ister — bu yüzden iki hakemin aynı pozisyonda farklı karar vermesi kural ihlali değildir.",
    "keywords": [
      "kanaat",
      "takdir",
      "discretion",
      "terim"
    ],
    "id": "k5-39"
  },
  {
    "law": 5,
    "section": "Terimler sözlüğü",
    "pages": "202 ve 209",
    "question": "'Oyun ruhu' pratikte ne demektir?",
    "answer": "Futbolun temel değerleri ve o maçın kendi bağlamı. Hakemden sağduyu beklenir: güvenlik sorunu yoksa **eksik köşe bayrağı**, saha işaretlerindeki **küçük hatalar** ya da **beyaz olmayan kale direkleri** yüzünden maç durdurulmaz — takımlar da anlaşıyorsa oynanır ve durum rapor edilir.",
    "keywords": [
      "oyun ruhu",
      "sağduyu",
      "eksik bayrak",
      "terim"
    ],
    "id": "k5-40"
  },
  {
    "law": 5,
    "section": "Terimler sözlüğü",
    "pages": "199 ve 205",
    "question": "GLT ile SAOT ne işe yarar?",
    "answer": "**GLT (gol çizgisi teknolojisi)** topun kale çizgisini tamamen geçtiğini hakeme **anında** bildirir. **SAOT (yarı otomatik ofsayt teknolojisi)** ofsayt bilgisini doğrudan VAR'a — gelişmiş sürümünde yardımcı hakemlere de — iletir.",
    "keywords": [
      "GLT",
      "SAOT",
      "gol çizgisi",
      "ofsayt teknolojisi",
      "terim"
    ],
    "id": "k5-41"
  },
  {
    "law": 6,
    "section": "Görevliler",
    "pages": "85",
    "question": "Bir maça hangi hakemler atanabilir?",
    "answer": "İki **yardımcı hakem**, bir **dördüncü hakem**, iki **ilave yardımcı hakem**, bir **yedek yardımcı hakem**, bir **VAR** ve en az bir **AVAR**. Hepsi hakeme yardımcı olur; **nihai kararı her durumda hakem verir**.",
    "keywords": [
      "hakem ekibi",
      "yardımcı",
      "dördüncü hakem",
      "AVAR"
    ],
    "id": "k6-1"
  },
  {
    "law": 6,
    "section": "Görevliler",
    "pages": "86",
    "question": "Yardımcı hakem neleri işaret eder?",
    "answer": "Topun tamamının sahayı terk ettiğini ve **hangi takımın** köşe vuruşu, kale vuruşu ya da taç atışı kullanacağını; cezalandırılabilecek **ofsaytı**; oyuncu değişikliği isteğini; penaltıda kalecinin çizgiden ayrılıp ayrılmadığını ve topun çizgiyi geçip geçmediğini.",
    "keywords": [
      "yardımcı hakem",
      "bayrak",
      "ofsayt",
      "işaret"
    ],
    "id": "k6-2"
  },
  {
    "law": 6,
    "section": "Görevliler",
    "pages": "86",
    "question": "Yardımcı hakem oyun alanına girebilir mi?",
    "answer": "Girebilir: **9,15 metrelik mesafenin** kontrol edilmesine yardımcı olmak için.",
    "keywords": [
      "yardımcı hakem sahaya",
      "9,15",
      "baraj"
    ],
    "id": "k6-3"
  },
  {
    "law": 6,
    "section": "Görevliler",
    "pages": "86",
    "question": "Dördüncü hakem ne yapar?",
    "answer": "Oyuncu değişikliklerini yönetir, oyuncu ve yedek ekipmanını kontrol eder, yedek topları denetler, her devre sonunda **en az ilave süreyi** gösterir ve teknik alandaki sorumsuz davranışı hakeme bildirir.",
    "keywords": [
      "dördüncü hakem",
      "ilave süre",
      "tabela"
    ],
    "id": "k6-4"
  },
  {
    "law": 6,
    "section": "Görevliler",
    "pages": "87",
    "question": "İlave yardımcı hakem neyi işaret eder?",
    "answer": "Topun tamamının **kale çizgisini** geçip geçmediğini (gol dâhil), köşe vuruşu mu kale vuruşu mu olduğunu ve penaltıda kalecinin erken ayrılıp ayrılmadığını.",
    "keywords": [
      "ilave yardımcı",
      "kale çizgisi",
      "gol"
    ],
    "id": "k6-5"
  },
  {
    "law": 6,
    "section": "Görevliler",
    "pages": "87",
    "question": "AVAR ne iş yapar?",
    "answer": "VAR kontrol ya da inceleme ile meşgulken **yayını izler**, VAR olaylarının ve iletişim/teknik sorunların kaydını tutar, hakem ile VAR arasındaki iletişime yardım eder — örneğin hakeme oyunu durdurmasını ya da başlatmayı geciktirmesini iletir.",
    "keywords": [
      "AVAR",
      "video",
      "yardımcı"
    ],
    "id": "k6-6"
  },
  {
    "law": 6,
    "section": "Terimler sözlüğü",
    "pages": "206",
    "question": "İlave yardımcı hakem nerede durur?",
    "answer": "**Kale çizgisinde.** Görevi hakeme özellikle **ceza alanı içinde ve çevresinde**, gol/gol değil kararlarında yardımcı olmaktır. Yardımcı hakem ise taç çizgisinde durur.",
    "keywords": [
      "ilave yardımcı hakem",
      "AAR",
      "kale çizgisi",
      "terim"
    ],
    "id": "k6-7"
  },
  {
    "law": 6,
    "section": "Terimler sözlüğü",
    "pages": "204 ve 206",
    "question": "'Takım görevlisi' ile 'teknik ekip' kimdir?",
    "answer": "**Takım görevlisi**, resmî takım listesinde yer alan ve oyuncu olmayan herkestir — antrenör, fizyoterapist, doktor. **Teknik ekip** de aynı kişileri anlatır. Hepsi hakemin disiplin yetkisi altındadır.",
    "keywords": [
      "takım görevlisi",
      "teknik ekip",
      "antrenör",
      "terim"
    ],
    "id": "k6-8"
  },
  {
    "law": 7,
    "section": "Devreler",
    "pages": "93",
    "question": "Maç kaç dakikadır?",
    "answer": "**45'er dakikalık iki eşit devre**. Süre ancak hakem ve iki takım maçtan önce, müsabaka talimatlarına uygun biçimde anlaşırsa kısaltılabilir.",
    "keywords": [
      "maç süresi",
      "45 dakika",
      "devre"
    ],
    "id": "k7-1"
  },
  {
    "law": 7,
    "section": "Devreler",
    "pages": "93",
    "question": "Devre arası ne kadardır?",
    "answer": "**15 dakikayı aşamaz.** Uzatma devrelerinin arasında ise en çok **bir dakikalık** kısa bir içecek molasına izin verilir. Süreyi yalnızca hakem değiştirebilir.",
    "keywords": [
      "devre arası",
      "15 dakika",
      "uzatma molası"
    ],
    "id": "k7-2"
  },
  {
    "law": 7,
    "section": "İlave süre",
    "pages": "93",
    "question": "Hangi gecikmeler ilave süreye eklenir?",
    "answer": "Oyuncu değişiklikleri, sakatlık değerlendirmesi ve tahliyesi, **zaman geçirme**, disiplin cezaları, izin verilen tıbbi ve serinleme molaları, **VAR kontrol ve incelemeleri**, gol kutlamaları ve başlatmayı geciktiren diğer önemli duraklamalar.",
    "keywords": [
      "ilave süre",
      "uzatma",
      "zaman geçirme",
      "VAR"
    ],
    "id": "k7-3"
  },
  {
    "law": 7,
    "section": "İlave süre",
    "pages": "94",
    "question": "Dördüncü hakemin gösterdiği süre kesin midir?",
    "answer": "Hayır, **en az süredir**. Hakem bu süreyi **artırabilir, azaltamaz**.",
    "keywords": [
      "ilave süre tabelası",
      "artırma",
      "azaltma"
    ],
    "id": "k7-4"
  },
  {
    "law": 7,
    "section": "İlave süre",
    "pages": "94",
    "question": "İlk devrede süre eksik oynandıysa ikinci devrede telafi edilir mi?",
    "answer": "**Edilmez.** Hakem ilk devredeki yanlış hesabı ikinci devrenin süresini değiştirerek düzeltmeye çalışmamalıdır.",
    "keywords": [
      "eksik süre",
      "telafi",
      "ilk devre"
    ],
    "id": "k7-5"
  },
  {
    "law": 7,
    "section": "İlave süre",
    "pages": "94",
    "question": "Süre dolarken penaltı verilirse ne olur?",
    "answer": "Devre, penaltı **tamamlanana kadar uzatılır**. Penaltı tekrar edilecekse de aynı kural geçerlidir.",
    "keywords": [
      "penaltı",
      "süre doldu",
      "uzatma"
    ],
    "id": "k7-6"
  },
  {
    "law": 7,
    "section": "İlave süre",
    "pages": "94",
    "question": "Tatil edilen maç ne olur?",
    "answer": "Müsabaka talimatları ya da organizatör aksini söylemedikçe **tekrar oynanır**.",
    "keywords": [
      "tatil",
      "maç tekrarı"
    ],
    "id": "k7-7"
  },
  {
    "law": 7,
    "section": "Terimler sözlüğü",
    "pages": "199 ve 204",
    "question": "'Tatil etmek' ile 'geçici olarak ertelemek' arasındaki fark nedir?",
    "answer": "**Geçici erteleme**, maçı sonradan **sürdürmek niyetiyle** bir süre durdurmaktır (sis, fırtına, ciddi sakatlık). **Tatil**, maçı belirlenen zamandan **önce bitirmektir** — talimat aksini demedikçe maç yeniden oynanır.",
    "keywords": [
      "tatil",
      "erteleme",
      "fark",
      "terim"
    ],
    "id": "k7-8"
  },
  {
    "law": 7,
    "section": "Terimler sözlüğü",
    "pages": "203",
    "question": "'Su molası' ile 'serinleme molası' aynı şey mi?",
    "answer": "Değil. **Su molası** sıvı kaybını gidermek içindir ve **bir dakikayı** geçmez. **Serinleme molası** yüksek nem ve sıcakta vücut sıcaklığını düşürmek içindir, **90 saniye ile 3 dakika** arasıdır. İkisi de ilave süreye eklenir.",
    "keywords": [
      "su molası",
      "serinleme molası",
      "fark",
      "terim"
    ],
    "id": "k7-9"
  },
  {
    "law": 8,
    "section": "Başlama vuruşu",
    "pages": "97",
    "question": "Para atışını kazanan takım neyi seçer?",
    "answer": "İlk yarı **hücum edeceği kaleyi** ya da **başlama vuruşunu** yapmayı. Rakip, kalan seçeneği alır. İlk yarı kaleyi seçen takım ikinci yarının başlama vuruşunu yapar.",
    "keywords": [
      "para atışı",
      "kale seçimi",
      "başlama vuruşu"
    ],
    "id": "k8-1"
  },
  {
    "law": 8,
    "section": "Başlama vuruşu",
    "pages": "97",
    "question": "Başlama vuruşunda oyuncular nerede durur?",
    "answer": "Vuruşu yapan dışında herkes **kendi yarı alanında** olmalıdır; rakipler top oyuna girene kadar toptan en az **9,15 m** uzakta durur. Top orta noktada hareketsizdir ve **vurulup açıkça hareket ettiği anda** oyundadır.",
    "keywords": [
      "başlama vuruşu",
      "9,15",
      "orta nokta",
      "yarı alan"
    ],
    "id": "k8-2"
  },
  {
    "law": 8,
    "section": "Başlama vuruşu",
    "pages": "98",
    "question": "Başlama vuruşundan doğrudan gol olur mu?",
    "answer": "Rakip kaleye **olur**. Top doğrudan vuruşu yapanın kendi kalesine girerse rakibe **köşe vuruşu** verilir.",
    "keywords": [
      "başlama vuruşu gol",
      "kendi kalesi"
    ],
    "id": "k8-3"
  },
  {
    "law": 8,
    "section": "Başlama vuruşu",
    "pages": "98",
    "question": "Başlama vuruşunu yapan topa ikinci kez dokunursa?",
    "answer": "Başka bir oyuncu dokunmadan tekrar dokunursa rakibe **endirekt serbest vuruş**; elle oynadıysa **direkt serbest vuruş** verilir. Yöntemin diğer ihlallerinde başlama vuruşu **tekrarlanır**.",
    "keywords": [
      "ikinci dokunuş",
      "başlama vuruşu ihlali"
    ],
    "id": "k8-4"
  },
  {
    "law": 8,
    "section": "Hakem atışı",
    "pages": "98",
    "question": "Top ceza alanı içindeyken durdurulursa hakem atışı kime yapılır?",
    "answer": "**Savunan takımın kalecisine**, kendi ceza alanı içinde.",
    "keywords": [
      "hakem atışı",
      "ceza alanı",
      "kaleciye"
    ],
    "id": "k8-5"
  },
  {
    "law": 8,
    "section": "Hakem atışı",
    "pages": "98",
    "question": "Ceza alanı dışında hakem atışı kime yapılır?",
    "answer": "Hakem belirleyebiliyorsa **topa sahip olan ya da sahip olacak** takımın bir oyuncusuna — top oyun dışına çıkacak olsaydı başlatacak olan takım da buna dâhildir. Belirlenemiyorsa **topa en son dokunan** takıma verilir.",
    "keywords": [
      "hakem atışı",
      "sahip olacak takım",
      "en son dokunan"
    ],
    "id": "k8-6"
  },
  {
    "law": 8,
    "section": "Hakem atışı",
    "pages": "98",
    "question": "Hakem atışı nereden yapılır?",
    "answer": "Oyun durduğunda **topun bulunduğu yerden**. Ancak top bir maç görevlisine ya da dış etkene değdiyse, atış **temasın gerçekleştiği yerden** yapılır.",
    "keywords": [
      "hakem atışı yeri",
      "temas noktası"
    ],
    "id": "k8-7"
  },
  {
    "law": 8,
    "section": "Hakem atışı",
    "pages": "98",
    "question": "Hakem atışında diğer oyuncular nerede durur, top ne zaman oyundadır?",
    "answer": "İki takımın bütün diğer oyuncuları toptan en az **4 m** uzakta durur. Top **yere temas ettiği anda** oyundadır.",
    "keywords": [
      "hakem atışı",
      "4 metre",
      "yere değince"
    ],
    "id": "k8-8"
  },
  {
    "law": 8,
    "section": "Hakem atışı",
    "pages": "98",
    "question": "Hakem atışı ne zaman tekrarlanır?",
    "answer": "Top **yere değmeden** bir oyuncuya dokunursa ya da yere değdikten sonra **hiçbir oyuncuya dokunmadan** sahayı terk ederse.",
    "keywords": [
      "hakem atışı tekrarı",
      "erken dokunma"
    ],
    "id": "k8-9"
  },
  {
    "law": 8,
    "section": "Hakem atışı",
    "pages": "98",
    "question": "Hakem atışından top kaleye girerse gol olur mu?",
    "answer": "En az **iki oyuncuya** değmediyse olmaz: rakip kaleye girerse **kale vuruşu**, kendi kalesine girerse **köşe vuruşu** verilir.",
    "keywords": [
      "hakem atışı gol",
      "iki oyuncu"
    ],
    "id": "k8-10"
  },
  {
    "law": 8,
    "section": "Hakem atışı",
    "pages": "97",
    "question": "Top oyun dışıyken yapılan ihlal oyunun başlama şeklini değiştirir mi?",
    "answer": "**Değiştirmez.** Disiplin cezası verilir ama oyun, o duruş için zaten gereken yöntemle başlatılır.",
    "keywords": [
      "oyun dışı ihlal",
      "başlatma şekli"
    ],
    "id": "k8-11"
  },
  {
    "law": 9,
    "section": "Oyunda mı, dışarıda mı?",
    "pages": "101",
    "question": "Top ne zaman oyun dışıdır?",
    "answer": "Kale ya da taç çizgisini **yerden veya havadan tamamen** geçtiğinde, hakem oyunu durdurduğunda ve bir maç görevlisine değip sahada kalmasına rağmen aşağıdaki özel durumlar oluştuğunda.",
    "keywords": [
      "oyun dışı",
      "çizgiyi geçme",
      "top dışarı"
    ],
    "id": "k9-1"
  },
  {
    "law": 9,
    "section": "Oyunda mı, dışarıda mı?",
    "pages": "101",
    "question": "Top hakeme çarparsa oyun durur mu?",
    "answer": "Yalnızca üç durumda: bir takım **umut vaat eden atak** başlatırsa, top **doğrudan kaleye** giderse ya da **topa sahip olan takım değişirse**. Üçünde de oyun **hakem atışıyla** başlar; diğer hâllerde top oyundadır.",
    "keywords": [
      "hakeme çarpan top",
      "umut vaat eden atak",
      "hakem atışı"
    ],
    "id": "k9-2"
  },
  {
    "law": 9,
    "section": "Oyunda mı, dışarıda mı?",
    "pages": "101",
    "question": "Direkten dönen top oyunda mıdır?",
    "answer": "**Evet.** Kale direğine, üst direğe ya da köşe bayrak direğine çarpıp sahada kalan top oyundadır — maç görevlisine değip döndüğü durum da buna dâhildir.",
    "keywords": [
      "direkten dönen",
      "köşe direği",
      "oyunda"
    ],
    "id": "k9-3"
  },
  {
    "law": 9,
    "section": "Oyunda mı, dışarıda mı?",
    "pages": "101",
    "question": "Yedek oyuncu, sahayı terk etmek üzere olan topa dokunursa?",
    "answer": "Haksız müdahale niyeti yoksa ve top açıkça sahayı terk etmek üzereyken dokunulduysa **endirekt serbest vuruş** verilir; **disiplin cezası uygulanmaz**.",
    "keywords": [
      "yedek dokundu",
      "çıkmak üzere",
      "endirekt"
    ],
    "id": "k9-4"
  },
  {
    "law": 10,
    "section": "Gol",
    "pages": "103",
    "question": "Gol tam olarak ne zaman olur?",
    "answer": "Topun **tamamı**, kale direkleri arasından ve üst direğin altından **kale çizgisini geçtiğinde** — gol atan takımın hiçbir kural ihlali yapmamış olması şartıyla.",
    "keywords": [
      "gol",
      "çizgiyi geçme",
      "topun tamamı"
    ],
    "id": "k10-1"
  },
  {
    "law": 10,
    "section": "Gol",
    "pages": "103",
    "question": "Kaleci topu elle atıp doğrudan rakip kaleye sokarsa?",
    "answer": "Gol **sayılmaz**; **kale vuruşu** verilir.",
    "keywords": [
      "kaleci elle attı",
      "gol değil",
      "kale vuruşu"
    ],
    "id": "k10-2"
  },
  {
    "law": 10,
    "section": "Gol",
    "pages": "103",
    "question": "Hakem top çizgiyi geçmeden gol işareti verirse?",
    "answer": "Gol sayılmaz ve oyun **hakem atışıyla** başlatılır.",
    "keywords": [
      "erken düdük",
      "hatalı gol işareti"
    ],
    "id": "k10-3"
  },
  {
    "law": 10,
    "section": "Beraberlik",
    "pages": "103",
    "question": "Berabere biten maçta kazanan nasıl belirlenir?",
    "answer": "Müsabaka talimatı gerektiriyorsa: **deplasman golü kuralı**, her biri en çok **15 dakikalık iki uzatma devresi** ve **penaltı atışları**. Bu yöntemler birlikte de kullanılabilir.",
    "keywords": [
      "beraberlik",
      "uzatma",
      "penaltılar",
      "deplasman golü"
    ],
    "id": "k10-4"
  },
  {
    "law": 10,
    "section": "Penaltı atışları",
    "pages": "103",
    "question": "Penaltı atışlarına kimler katılabilir?",
    "answer": "Maç bitiminde **sahada olan** ya da sakatlık/ekipman gibi sebeplerle **geçici olarak dışarıda bulunan** oyuncular. **İhraç edilen** oyuncu katılamaz; maçta verilen uyarı ve ihtarlar atışlara **taşınmaz**.",
    "keywords": [
      "penaltı atışları",
      "kim atar",
      "ihraç"
    ],
    "id": "k10-5"
  },
  {
    "law": 10,
    "section": "Penaltı atışları",
    "pages": "105",
    "question": "Takımların oyuncu sayısı farklıysa ne olur?",
    "answer": "Fazla oyuncusu olan takım, sayıyı rakibininkine **indirmek zorundadır**; çıkarılan oyuncuların isim ve numaraları hakeme bildirilir ve bu oyuncular atışlarda yer alamaz.",
    "keywords": [
      "sayı eşitleme",
      "penaltı atışları",
      "oyuncu çıkarma"
    ],
    "id": "k10-6"
  },
  {
    "law": 10,
    "section": "Penaltı atışları",
    "pages": "105-107",
    "question": "Kaleci penaltı atışları sırasında devam edemezse?",
    "answer": "Sayı eşitlensin diye **çıkarılan oyunculardan biriyle** ya da takım değişiklik hakkını tüketmediyse bir **yedekle** yer değiştirebilir. İhraç edilen kalecinin yerine, vuruş hakkı olan bir oyuncu geçer.",
    "keywords": [
      "kaleci sakatlandı",
      "penaltı atışları",
      "yerine"
    ],
    "id": "k10-7"
  },
  {
    "law": 10,
    "section": "Penaltı atışları",
    "pages": "106",
    "question": "Penaltı atışı ne zaman tamamlanmış sayılır?",
    "answer": "Topun hareketi **durduğunda**, top sahayı terk ettiğinde ya da hakem bir ihlal nedeniyle oyunu durdurduğunda. Vuruşu yapan oyuncu topla **bilerek ikinci kez oynayamaz**.",
    "keywords": [
      "vuruş tamamlandı",
      "ikinci dokunuş",
      "penaltı atışları"
    ],
    "id": "k10-8"
  },
  {
    "law": 10,
    "section": "Penaltı atışları",
    "pages": "106",
    "question": "Vurucunun topa iki ayağıyla değmesi ya da topun diğer bacağına çarpması?",
    "answer": "Yanlışlıkla olduysa: top **kaleye girerse vuruş tekrarlanır**, girmezse **kaçırılmış** sayılır.",
    "keywords": [
      "iki ayak",
      "ayağa çarptı",
      "tekrar"
    ],
    "id": "k10-9"
  },
  {
    "law": 10,
    "section": "Penaltı atışları",
    "pages": "106",
    "question": "Penaltı atışlarında kaleci ihlal ederse?",
    "answer": "Vuruş tekrarlanıyorsa kaleci **ilk ihlalinde uyarılır**, sonraki ihlallerinde **ihtar** alır.",
    "keywords": [
      "kaleci ihlali",
      "uyarı",
      "ihtar",
      "penaltı atışları"
    ],
    "id": "k10-10"
  },
  {
    "law": 10,
    "section": "Penaltı atışları",
    "pages": "106",
    "question": "Penaltı atışları nasıl sıralanır?",
    "answer": "Takımlar **sırayla** beşer vuruş kullanır; her vuruşu **farklı bir oyuncu** yapar ve kimse ikinci vuruşunu, hakkı olan herkes atmadan kullanamaz. Sonuç kesinleştiyse atışlar tamamlanmadan biter; beşer vuruş sonunda eşitlikte **eşit sayıda** vuruşla devam edilir.",
    "keywords": [
      "beş vuruş",
      "sıra",
      "ani ölüm",
      "penaltı atışları"
    ],
    "id": "k10-11"
  },
  {
    "law": 11,
    "section": "Ofsayt pozisyonu",
    "pages": "109",
    "question": "Ofsayt pozisyonu nedir?",
    "answer": "Oyuncunun kafasının, vücudunun ya da ayaklarının bir kısmı **rakip yarı alanda** (orta çizgi hariç) **ve** rakip kale çizgisine hem **toptan** hem de **sondan ikinci rakipten** daha yakınsa. Pozisyonda olmak tek başına ihlal değildir.",
    "keywords": [
      "ofsayt pozisyonu",
      "sondan ikinci",
      "yarı alan"
    ],
    "id": "k11-1"
  },
  {
    "law": 11,
    "section": "Ofsayt pozisyonu",
    "pages": "109",
    "question": "Ofsaytta el ve kollar sayılır mı?",
    "answer": "**Sayılmaz** — kaleciler dâhil hiçbir oyuncunun elleri ve kolları dikkate alınmaz. Kolun üst sınırı **koltuk altının alt hizası** kabul edilir.",
    "keywords": [
      "el kol",
      "ofsayt",
      "koltuk altı"
    ],
    "id": "k11-2"
  },
  {
    "law": 11,
    "section": "Ofsayt pozisyonu",
    "pages": "109",
    "question": "Aynı hizada olmak ofsayt mıdır?",
    "answer": "**Değildir.** Oyuncu sondan ikinci rakiple ya da son iki rakiple aynı hizadaysa ofsayt pozisyonunda sayılmaz.",
    "keywords": [
      "aynı hiza",
      "ofsayt değil"
    ],
    "id": "k11-3"
  },
  {
    "law": 11,
    "section": "Ofsayt pozisyonu",
    "pages": "109",
    "question": "Ofsayt hangi an esas alınarak değerlendirilir?",
    "answer": "Takım arkadaşının topla oynadığı ya da topa dokunduğu andaki **ilk temas** anı. Top **kaleci tarafından elle atıldığında** ise **son temas** noktası esas alınır.",
    "keywords": [
      "hangi an",
      "ilk temas",
      "kaleci elle attı"
    ],
    "id": "k11-4"
  },
  {
    "law": 11,
    "section": "İhlal ne zaman olur?",
    "pages": "109-110",
    "question": "Ofsayt pozisyonundaki oyuncu ne zaman cezalandırılır?",
    "answer": "Aktif oyuna dâhil olursa: topla **oynarsa veya dokunursa**, **rakibe müdahale** ederse ya da bulunduğu pozisyondan **avantaj elde** ederse.",
    "keywords": [
      "ofsayt ihlali",
      "aktif oyun",
      "müdahale"
    ],
    "id": "k11-5"
  },
  {
    "law": 11,
    "section": "İhlal ne zaman olur?",
    "pages": "110",
    "question": "Rakibe müdahale ne demektir?",
    "answer": "Rakibin **görüş açısını açıkça kapatmak**, top için **mücadeleye girmek**, yakındaki topla oynamaya açıkça teşebbüs ederken bu hareketiyle rakibi **etkilemek** ya da rakibin topla oynama becerisini açıkça etkileyen **bariz bir hareket** yapmak.",
    "keywords": [
      "rakibe müdahale",
      "görüş kapatma",
      "mücadele"
    ],
    "id": "k11-6"
  },
  {
    "law": 11,
    "section": "İhlal ne zaman olur?",
    "pages": "110",
    "question": "Ofsayt pozisyonunda 'avantaj elde etmek' nedir?",
    "answer": "Top **direkten, üst direkten, maç görevlisinden ya da bir rakipten** döndüğünde veya **rakip tarafından bilerek kurtarıldığında**, bu toptan yararlanmak.",
    "keywords": [
      "avantaj elde etme",
      "direkten dönen",
      "kurtarma"
    ],
    "id": "k11-7"
  },
  {
    "law": 11,
    "section": "İhlal ne zaman olur?",
    "pages": "110-111",
    "question": "Rakip topu bilerek oynarsa ofsayt düşer mi?",
    "answer": "**Düşer.** Rakip topla **bilerek oynadıysa** (bilerek elle oynama dâhil), ofsayt pozisyonundaki oyuncu avantaj elde etmiş sayılmaz. Tek istisna: rakibin yaptığı **kurtarma**.",
    "keywords": [
      "bilerek oynama",
      "ofsayt düşer mi",
      "kurtarma"
    ],
    "id": "k11-8"
  },
  {
    "law": 11,
    "section": "İhlal ne zaman olur?",
    "pages": "111",
    "question": "'Kurtarma' neye denir?",
    "answer": "Oyuncunun, kaleye giden ya da kaleye çok yakın geçen bir topu elleri/kolları dışında vücudunun bir bölümüyle **durdurması ya da durdurmaya teşebbüs etmesi**. Kendi ceza alanındaki kaleci için eller de sayılır.",
    "keywords": [
      "kurtarma",
      "tanım",
      "kaleye giden top"
    ],
    "id": "k11-9"
  },
  {
    "law": 11,
    "section": "İhlal ne zaman olur?",
    "pages": "111",
    "question": "Ofsayt konumundaki oyuncuya faul yapılırsa hangisi cezalandırılır?",
    "answer": "Oyuncu topla **oynamadan, teşebbüs etmeden ve mücadeleye girmeden önce** faul yapıldıysa **faul**; zaten oynuyor, teşebbüs ediyor ya da mücadele ediyorsa **ofsayt** cezalandırılır. Hangisi önce gerçekleştiyse o geçerlidir.",
    "keywords": [
      "faul mü ofsayt mı",
      "önce hangisi"
    ],
    "id": "k11-10"
  },
  {
    "law": 11,
    "section": "İhlal olmayan haller",
    "pages": "111",
    "question": "Hangi başlatmalardan sonra ofsayt verilmez?",
    "answer": "Oyuncu topu doğrudan **kale vuruşu**, **taç atışı** ya da **köşe vuruşundan** alırsa ofsayt ihlali oluşmaz.",
    "keywords": [
      "ofsayt yok",
      "kale vuruşu",
      "taç",
      "köşe vuruşu"
    ],
    "id": "k11-11"
  },
  {
    "law": 11,
    "section": "İhlal olmayan haller",
    "pages": "111-112",
    "question": "Ofsayt ihlalinin cezası ve yeri nedir?",
    "answer": "İhlalin **yapıldığı noktadan** endirekt serbest vuruş — bu nokta oyuncunun **kendi yarı alanında** olsa bile.",
    "keywords": [
      "ofsayt cezası",
      "endirekt",
      "nereden"
    ],
    "id": "k11-12"
  },
  {
    "law": 11,
    "section": "Saha dışına çıkmak",
    "pages": "112",
    "question": "Hücum oyuncusu ofsayta karışmamak için sahadan çıkabilir mi?",
    "answer": "Çıkabilir ya da dışarıda durabilir. Ama oyun durmadan ya da savunan takım topu ceza alanı dışına, orta çizgiye doğru oynamadan önce **kale çizgisinden** girip oyuna karışırsa, ofsayt takibinde **kale çizgisi üzerinde** sayılır. Kasten çıkıp izinsiz dönen ve avantaj sağlayan oyuncuya **ihtar** verilir.",
    "keywords": [
      "saha dışına çıkma",
      "ofsayt",
      "geri girme"
    ],
    "id": "k11-13"
  },
  {
    "law": 11,
    "section": "Saha dışına çıkmak",
    "pages": "112",
    "question": "Hücum oyuncusu kalenin içinde dururken top girerse gol olur mu?",
    "answer": "Direkler arasında, kalenin içinde **sabit duruyorsa** ve ofsayt ya da Kural 12 ihlali yapmadıysa gol **geçerlidir**. İhlal varsa oyun endirekt ya da direkt serbest vuruşla başlar.",
    "keywords": [
      "kale içinde duran",
      "gol geçerli mi"
    ],
    "id": "k11-14"
  },
  {
    "law": 11,
    "section": "Terimler sözlüğü",
    "pages": "205",
    "question": "'Tekrar başlatma yeri' nasıl belirlenir?",
    "answer": "Oyuncunun **yere değen** ayağının ya da vücudunun konumuna göre. Oyuncu havadaysa, ayakları yere değseydi bulunacağı **varsayımsal** konum esas alınır. Ofsaytta ayrı kurallar geçerlidir.",
    "keywords": [
      "tekrar başlatma yeri",
      "havada",
      "konum",
      "terim"
    ],
    "id": "k11-15"
  },
  {
    "law": 11,
    "section": "Terimler sözlüğü",
    "pages": "201-202",
    "question": "'Oynamak' ve 'kesme' ne demektir?",
    "answer": "**Oynamak**, oyuncunun topa temas etmesidir. **Kesme**, topun gitmek istediği yere **ulaşmasını önlemektir**. Ofsayt değerlendirmesinde bu ayrım önemlidir.",
    "keywords": [
      "oynamak",
      "kesme",
      "intercept",
      "terim"
    ],
    "id": "k11-16"
  },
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
    "answer": "Kırmızı yerine **sarı kart** verilir; avantaj sonucunda **gol atılırsa kart verilmez** (2026/27 değişikliği). İhlal yalnızca **umut vaat eden bir atağı** durdurmak ya da ona müdahale etmekse, avantaj uygulandığında **ihtar verilmez**.",
    "pages": "120, değişiklik özeti",
    "keywords": [
      "DOGSO avantaj",
      "gol olursa kart",
      "umut vaat eden atak"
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
  },
  {
    "law": 12,
    "section": "Protokol: sadece kaptan",
    "pages": "28",
    "question": "'Sadece kaptan' kuralı ne zaman zorunlu oluyor?",
    "answer": "**1 Temmuz 2027**'de veya sonrasında başlayan bütün müsabakalarda zorunlu bir protokol hâline gelir. O tarihe kadar müsabaka organizatörünün tercihine bağlıdır.",
    "keywords": [
      "sadece kaptan",
      "2027",
      "zorunlu",
      "protokol"
    ],
    "id": "k12-31"
  },
  {
    "law": 12,
    "section": "Protokol: sadece kaptan",
    "pages": "28-29",
    "question": "Önemli kararlarda hakeme kim yaklaşabilir?",
    "answer": "Her takımdan **yalnızca bir oyuncu** — genellikle kaptan — ve **saygılı** biçimde. İzinsiz yaklaşan ya da hakemin etrafını saran oyunculara **ihtar** verilebilir. Söz ya da hareketle itiraz eden herkes (kaptan dâhil) **ihtar** alır.",
    "keywords": [
      "hakeme yaklaşma",
      "kaptan",
      "itiraz",
      "sarma",
      "protokol"
    ],
    "id": "k12-32"
  },
  {
    "law": 12,
    "section": "Protokol: sadece kaptan",
    "pages": "29",
    "question": "Kaptan kaleciyse ne olur?",
    "answer": "Hakeme yaklaşacak oyuncu **para atışından önce** hakeme bildirilir. Yalnızca kaleci ya da seçilen oyuncudan **biri** yaklaşabilir. Seçilen oyuncu çıkar ya da ihraç edilirse yerine başkası belirlenir.",
    "keywords": [
      "kaptan kaleci",
      "seçilen oyuncu",
      "para atışı",
      "protokol"
    ],
    "id": "k12-33"
  },
  {
    "law": 12,
    "section": "Protokol: sadece kaptan",
    "pages": "30-31",
    "question": "Kaptan alanı nedir, nerede uygulanır?",
    "answer": "Yalnızca **gençler, veteranlar, engelliler ve grassroots** futbolunda bir seçenektir: hakem düdük çalıp kollarını başının üstünde çaprazlar, sonra ileri iterek işaret eder; çevresinde **4 metre** çapında bir alan oluşur. Kaptan dışında giren oyuncu, hareketle itirazdan **ihtar** alır.",
    "keywords": [
      "kaptan alanı",
      "4 metre",
      "grassroots",
      "protokol"
    ],
    "id": "k12-34"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "196",
    "question": "'Acımasızlık' ne demektir?",
    "answer": "Vahşice, zalimce ya da **bilerek** şiddetli olan hareket. Aşırı güçten bir adım ötesidir ve her zaman **kırmızı kart** gerektirir.",
    "keywords": [
      "acımasızlık",
      "brutality",
      "terim"
    ],
    "id": "k12-35"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "196",
    "question": "'Aldatma' (simülasyon) nedir?",
    "answer": "Oyuncunun haksız bir üstünlük sağlamak için **olmamış bir şeyi olmuş gibi göstermesi**. Sportmenlik dışı davranıştır: **ihtar** verilir.",
    "keywords": [
      "aldatma",
      "simülasyon",
      "dalış",
      "terim"
    ],
    "id": "k12-36"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "204",
    "question": "'Şiddetli hareket' tam olarak neyi kapsar?",
    "answer": "**Top için mücadele yokken** rakibe aşırı güç kullanmak, buna teşebbüs etmek ya da acımasızca davranmak. Ayrıca kullanılan kuvvet göz ardı edilebilir düzeyde değilse, birinin **başına ya da yüzüne bilerek vurmak** da şiddetli harekettir.",
    "keywords": [
      "şiddetli hareket",
      "violent conduct",
      "kafaya vurma",
      "terim"
    ],
    "id": "k12-37"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "197",
    "question": "'Ciddi faullü oyun' nedir, şiddetli hareketten farkı ne?",
    "answer": "**Top için mücadele sırasında** rakibin güvenliğini tehlikeye atacak biçimde, aşırı güçle ya da acımasızca yapılan ayak müdahalesi. Ayrım şudur: ciddi faullü oyun **top için** mücadelede olur, şiddetli hareket **mücadele yokken**. İkisi de kırmızı karttır.",
    "keywords": [
      "ciddi faullü oyun",
      "fark",
      "şiddetli hareket",
      "terim"
    ],
    "id": "k12-38"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "203",
    "question": "'Şarj' nedir?",
    "answer": "Genellikle **omuz ve üst kolla**, kol vücuda yakın tutularak rakiple girilen fiziksel mücadele. Kurallara uygun şarj faul değildir; dikkatsiz, kontrolsüz ya da aşırı güçle yapılırsa cezalandırılır.",
    "keywords": [
      "şarj",
      "omuz",
      "charge",
      "terim"
    ],
    "id": "k12-39"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "205",
    "question": "Tutma ihlali ne zaman oluşur?",
    "answer": "Rakibin vücuduna ya da ekipmanına temas, **yalnızca onun hareketini engellediğinde** tutma ihlali olur. Temas tek başına yetmez — engelleme olmalıdır.",
    "keywords": [
      "tutma ihlali",
      "forma çekme",
      "engelleme",
      "terim"
    ],
    "id": "k12-40"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "198",
    "question": "'Engellemek' ne demektir?",
    "answer": "Rakibin hareketini **geciktirmek, bloke etmek ya da önlemek**. Temas varsa direkt serbest vuruş, temassız engellemede endirekt serbest vuruş verilir.",
    "keywords": [
      "engelleme",
      "impede",
      "blok",
      "terim"
    ],
    "id": "k12-41"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "196 ve 201",
    "question": "'Mücadele' ile 'ayakla müdahale' arasındaki fark nedir?",
    "answer": "**Mücadele**, oyuncunun top için rakibiyle çekişmeye girmesidir. **Ayakla müdahale (tackle)** ise topa ayakla, yerden ya da havadan yapılan mücadeledir. Tackle, mücadelenin ayakla yapılan biçimidir.",
    "keywords": [
      "mücadele",
      "ayakla müdahale",
      "tackle",
      "terim"
    ],
    "id": "k12-42"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "201",
    "question": "'Kasıtlı' bir hareket nedir?",
    "answer": "Oyuncunun **yapmayı amaçlayarak** gerçekleştirdiği harekettir; **refleks ya da istemsiz** tepki kasıtlı sayılmaz. Elle oynamada ve geri pas değerlendirmesinde belirleyici olan budur.",
    "keywords": [
      "kasıtlı",
      "deliberate",
      "refleks",
      "terim"
    ],
    "id": "k12-43"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "201",
    "question": "'Kandırma' nedir?",
    "answer": "Hakemi, kendi ya da takımı lehine **yanlış karar verdirmek** için yanıltmak. Aldatmadan farkı, doğrudan hakemin kararını hedef almasıdır.",
    "keywords": [
      "kandırma",
      "deceive",
      "hakemi yanıltma",
      "terim"
    ],
    "id": "k12-44"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "200 ve 203",
    "question": "'Sportmenlik dışı davranış' ile 'itiraz' nasıl ayrılır?",
    "answer": "**Sportmenlik dışı davranış** genel bir haksız hareket/davranıştır. **İtiraz**, maç görevlisinin kararına söz ya da hareketle açıkça karşı çıkmak veya uymamaktır. İkisi de **ihtar** gerektirir.",
    "keywords": [
      "sportmenlik dışı",
      "itiraz",
      "dissent",
      "terim"
    ],
    "id": "k12-45"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "203",
    "question": "'Saldırgan, aşağılayıcı veya küfürlü' davranış nasıl cezalandırılır?",
    "answer": "Kaba, kırıcı, saygısız **sözlü ya da fiziksel** davranıştır ve **kırmızı kartla** cezalandırılır.",
    "keywords": [
      "küfür",
      "saldırgan dil",
      "hakaret",
      "terim"
    ],
    "id": "k12-46"
  },
  {
    "law": 12,
    "section": "Terimler sözlüğü",
    "pages": "202",
    "question": "'Oynama mesafesi' nedir?",
    "answer": "Oyuncunun ayağını/bacağını uzatarak ya da zıplayarak — kaleci için kollar açık zıplayarak — topa **ulaşabileceği** mesafe. Sabit bir ölçü değildir: **oyuncunun fiziksel boyutuna göre değişir**.",
    "keywords": [
      "oynama mesafesi",
      "playing distance",
      "terim"
    ],
    "id": "k12-47"
  },
  {
    "law": 13,
    "section": "Direkt mi, endirekt mi?",
    "pages": "131",
    "question": "Hakem endirekt serbest vuruşu nasıl işaret eder?",
    "answer": "**Kolunu başının üstüne kaldırır** ve bu işareti; vuruş yapılıp top başka bir oyuncuya değene, oyun dışına çıkana ya da doğrudan gol atılamayacağı anlaşılana kadar sürdürür.",
    "keywords": [
      "endirekt işareti",
      "kol kaldırma",
      "hakem işareti"
    ],
    "id": "k13-1"
  },
  {
    "law": 13,
    "section": "Direkt mi, endirekt mi?",
    "pages": "131",
    "question": "Hakem endirekt işaretini unutur ve top doğrudan kaleye girerse?",
    "answer": "Gol sayılmaz: **endirekt serbest vuruş tekrarlanır**.",
    "keywords": [
      "işaret unutuldu",
      "endirekt",
      "tekrar"
    ],
    "id": "k13-2"
  },
  {
    "law": 13,
    "section": "Direkt mi, endirekt mi?",
    "pages": "131",
    "question": "Serbest vuruştan atılan top kaleye girerse ne olur?",
    "answer": "**Direkt** vuruş doğrudan rakip kaleye girerse **gol**. **Endirekt** vuruş doğrudan rakip kaleye girerse gol sayılmaz, **kale vuruşu** verilir. Hangi tür olursa olsun doğrudan **kendi kalesine** girerse rakibe **köşe vuruşu** verilir.",
    "keywords": [
      "serbest vuruş gol",
      "endirekt gol olmaz",
      "kendi kalesi"
    ],
    "id": "k13-3"
  },
  {
    "law": 13,
    "section": "Nereden kullanılır?",
    "pages": "131",
    "question": "Serbest vuruş nereden kullanılır?",
    "answer": "Kural başka bir yer göstermedikçe **ihlalin olduğu yerden**. İki istisna: hücum takımı lehine **rakip kale alanı içinde** verilen endirekt vuruş, kale alanı çizgisi üzerindeki en yakın noktadan; savunan takım lehine **kendi kale alanı içinde** verilen vuruş ise o alanın herhangi bir yerinden kullanılır.",
    "keywords": [
      "serbest vuruş yeri",
      "kale alanı",
      "nereden"
    ],
    "id": "k13-4"
  },
  {
    "law": 13,
    "section": "Nereden kullanılır?",
    "pages": "132",
    "question": "İhlal saha dışında olursa oyun nasıl başlar?",
    "answer": "İhlalin olduğu noktaya **en yakın sınır çizgisi üzerinden** serbest vuruşla. Direkt serbest vuruş gerektiren bir ihlalse ve ihlali yapanın **kendi ceza alanı** hizasındaysa rakibe **penaltı** verilir.",
    "keywords": [
      "saha dışı ihlal",
      "sınır çizgisi",
      "penaltı"
    ],
    "id": "k13-5"
  },
  {
    "law": 13,
    "section": "Mesafe ve baraj",
    "pages": "132",
    "question": "Serbest vuruşta rakipler nerede durur?",
    "answer": "Top oyuna girene kadar toptan en az **9,15 m** uzakta; tek istisna kendi direkleri arasında kale çizgisi üzerinde durmaktır. Rakip **ceza alanı içindeki** vuruşlarda rakipler ceza alanının **dışında** kalmalıdır.",
    "keywords": [
      "9,15",
      "mesafe",
      "ceza alanı dışında"
    ],
    "id": "k13-6"
  },
  {
    "law": 13,
    "section": "Mesafe ve baraj",
    "pages": "132-133",
    "question": "Barajın önüne hücum oyuncusu girebilir mi?",
    "answer": "**Üç veya daha fazla** savunmacı baraj kurduysa, bütün hücum oyuncuları top oyuna girene kadar barajdan en az **1 m** uzakta durmalıdır. Daha yakınsa **endirekt serbest vuruş** verilir.",
    "keywords": [
      "baraj",
      "1 metre",
      "hücumcu barajda"
    ],
    "id": "k13-7"
  },
  {
    "law": 13,
    "section": "Mesafe ve baraj",
    "pages": "133",
    "question": "Çabuk kullanılan serbest vuruşta rakip yakınsa ne olur?",
    "answer": "Normalde vuruş tekrarlanır. Ama oyuncu vuruşu **çabuk kullanır** ve 9,15 m'den yakındaki rakip topu keserse hakem **oyunu devam ettirir**. Vuruşun kullanılmasını **bilerek engelleyen** oyuncuya ihtar verilir.",
    "keywords": [
      "çabuk serbest vuruş",
      "rakip yakın",
      "engelleme"
    ],
    "id": "k13-8"
  },
  {
    "law": 13,
    "section": "Mesafe ve baraj",
    "pages": "132",
    "question": "Serbest vuruşta rakibi yanıltmak serbest mi?",
    "answer": "**Serbest.** Vuruşu kullanıyormuş gibi yapmak futbolun bir parçası sayılır. Vuruş bir ayakla ya da aynı anda iki ayakla topu kaldırarak da kullanılabilir.",
    "keywords": [
      "yanıltma",
      "numara",
      "serbest vuruş"
    ],
    "id": "k13-9"
  },
  {
    "law": 13,
    "section": "İhlaller",
    "pages": "133",
    "question": "Serbest vuruşu kullanan topa ikinci kez dokunursa?",
    "answer": "**Endirekt serbest vuruş** verilir. Elle oynadıysa **direkt serbest vuruş**; bu kendi **ceza alanı içinde** olduysa ve oyuncu kaleci değilse **penaltı**, kaleciyse **endirekt serbest vuruş** verilir.",
    "keywords": [
      "ikinci dokunuş",
      "elle oynama",
      "serbest vuruş"
    ],
    "id": "k13-10"
  },
  {
    "law": 13,
    "section": "İhlaller",
    "pages": "133",
    "question": "Savunma kendi ceza alanından vuruş kullanırken rakip içerideyse?",
    "answer": "Rakibin çıkmaya **yeterli zamanı yoksa** hakem oyunu devam ettirir. Ama o rakip, top oyuna girmeden **topa dokunur ya da mücadeleye girerse** vuruş **tekrarlanır**.",
    "keywords": [
      "ceza alanında rakip",
      "vuruş tekrarı"
    ],
    "id": "k13-11"
  },
  {
    "law": 13,
    "section": "Terimler sözlüğü",
    "pages": "199",
    "question": "'Hızlı serbest vuruş' nedir?",
    "answer": "Oyun durduktan sonra serbest vuruşun **çok hızlı** kullanılmasıdır. Hakem mesafeyi ayarlamak için araya girmişse, vuruş ancak **hakemin izniyle** çabuk kullanılabilir.",
    "keywords": [
      "hızlı serbest vuruş",
      "çabuk kullanma",
      "terim"
    ],
    "id": "k13-12"
  },
  {
    "law": 14,
    "section": "Ne zaman verilir?",
    "pages": "135",
    "question": "Penaltı hangi durumda verilir?",
    "answer": "Oyuncu **kendi ceza alanı içinde** — ya da oyunun bir parçası olarak saha dışında — **direkt serbest vuruş** gerektiren bir ihlal yaparsa. Penaltıdan doğrudan gol atılabilir.",
    "keywords": [
      "penaltı ne zaman",
      "ceza alanı",
      "direkt ihlal"
    ],
    "id": "k14-1"
  },
  {
    "law": 14,
    "section": "Yöntem",
    "pages": "135",
    "question": "Penaltı vuruşunda oyuncular nerede durur?",
    "answer": "Vurucu ve kaleci dışındaki herkes **penaltı noktasından en az 9,15 m**, **noktanın gerisinde**, **saha içinde** ve **ceza alanının dışında** olmalıdır. Herkes yerini alınca hakem işaret verir.",
    "keywords": [
      "penaltı",
      "9,15",
      "ceza alanı dışında",
      "nerede durur"
    ],
    "id": "k14-2"
  },
  {
    "law": 14,
    "section": "Yöntem",
    "pages": "135",
    "question": "Penaltıda kaleci nerede durmalı?",
    "answer": "Topa vurulana kadar **direkler arasında, kale çizgisi üzerinde** ve yüzü vurucuya dönük. Topa vurulduğu anda **bir ayağının en az bir kısmı** kale çizgisine değmeli, çizgiyle aynı hizada ya da gerisinde olmalıdır.",
    "keywords": [
      "penaltı",
      "kaleci konumu",
      "kale çizgisi",
      "bir ayak"
    ],
    "id": "k14-3"
  },
  {
    "law": 14,
    "section": "Yöntem",
    "pages": "135-136",
    "question": "Penaltı nasıl vurulur ve ne zaman tamamlanır?",
    "answer": "Top **ileri doğru** vurulmalıdır; ileri gittiği sürece topuklamaya izin verilir. Vuruş; topun hareketi **durduğunda**, top oyun dışı olduğunda ya da hakem bir ihlal için oyunu durdurduğunda tamamlanır. Vurucu, başka biri dokunmadan topla tekrar oynayamaz.",
    "keywords": [
      "penaltı",
      "ileri vuruş",
      "topuk",
      "tamamlanma"
    ],
    "id": "k14-4"
  },
  {
    "law": 14,
    "section": "Yöntem",
    "pages": "136",
    "question": "Devre sonunda kullanılan penaltı ne zaman biter?",
    "answer": "İlave süre verildiğinde vuruş; top durduğunda, oyun dışı olduğunda, **savunan kaleci dışında biri** (vurucu dâhil) topa oynadığında ya da hakem vurucu tarafının ihlali için oyunu durdurduğunda tamamlanmış sayılır.",
    "keywords": [
      "devre sonu penaltı",
      "ilave süre",
      "tamamlanma"
    ],
    "id": "k14-5"
  },
  {
    "law": 14,
    "section": "İhlaller",
    "pages": "136",
    "question": "Vurucu topa iki ayağıyla vurursa ya da top diğer bacağına çarparsa?",
    "answer": "Yanlışlıkla olduysa: top **kaleye girerse vuruş tekrarlanır**, girmezse **endirekt serbest vuruş** verilir.",
    "keywords": [
      "iki ayak",
      "bacağa çarptı",
      "penaltı"
    ],
    "id": "k14-6"
  },
  {
    "law": 14,
    "section": "İhlaller",
    "pages": "137",
    "question": "Vurucu ya da takım arkadaşı ihlal yaparsa?",
    "answer": "Top **kaleye girerse penaltı tekrarlanır**; **girmezse** hakem oyunu durdurur ve **endirekt serbest vuruşla** başlatır.",
    "keywords": [
      "penaltı",
      "hücum ihlali",
      "tekrar",
      "endirekt"
    ],
    "id": "k14-7"
  },
  {
    "law": 14,
    "section": "İhlaller",
    "pages": "137",
    "question": "Kaleci ihlal yaparsa penaltı tekrarlanır mı?",
    "answer": "Top **girerse gol geçerlidir**. Top isabet etmez ya da direkten dönerse vuruş **yalnızca kalecinin ihlali vurucuyu açıkça etkilediyse** tekrarlanır. Kaleci topun girmesini **önlediyse** vuruş tekrarlanır. Kaleci **ilk ihlalinde uyarılır**, sonrakilerde ihtar alır.",
    "keywords": [
      "kaleci erken çıktı",
      "penaltı tekrarı",
      "kurtardı"
    ],
    "id": "k14-8"
  },
  {
    "law": 14,
    "section": "İhlaller",
    "pages": "137",
    "question": "Penaltıda hangi davranışlar doğrudan endirekt serbest vuruşla cezalandırılır?",
    "answer": "Gol olup olmadığına bakılmaksızın üç durumda: vuruşun **geriye** kullanılması; belirlenen oyuncu yerine **takım arkadaşının** vurması (ihtar); vurucunun **hız almayı tamamladıktan sonra** yanıltması (ihtar). Hız alırken yanıltmak serbesttir.",
    "keywords": [
      "geriye vuruş",
      "yanıltma",
      "başkası vurdu"
    ],
    "id": "k14-9"
  },
  {
    "law": 14,
    "section": "İhlaller",
    "pages": "137-138",
    "question": "Kalecinin takım arkadaşı ya da her iki takım ihlal yaparsa?",
    "answer": "**Kalecinin takım arkadaşı** ihlal ederse: top girerse gol geçerli, girmezse vuruş tekrarlanır. **Her iki takımdan** da ihlal varsa, biri daha ciddi bir ihlal yapmadıkça vuruş **tekrarlanır**.",
    "keywords": [
      "iki taraf ihlal",
      "savunmacı girdi",
      "tekrar"
    ],
    "id": "k14-10"
  },
  {
    "law": 15,
    "section": "Ne zaman ve nasıl?",
    "pages": "141",
    "question": "Taç atışı ne zaman ve kime verilir?",
    "answer": "Topun **tamamı** yerden ya da havadan **taç çizgisini** geçtiğinde, topa **en son dokunan oyuncunun rakibine**. Bir oyuncu kendi takımının taç atışını geciktirdiği için cezalandırılırsa da rakibe verilir.",
    "keywords": [
      "taç atışı",
      "ne zaman",
      "kime"
    ],
    "id": "k15-1"
  },
  {
    "law": 15,
    "section": "Ne zaman ve nasıl?",
    "pages": "141",
    "question": "Taç atışından gol olur mu?",
    "answer": "**Olmaz.** Top rakip kaleye girerse **kale vuruşu**, atışı yapan takımın kendi kalesine girerse **köşe vuruşu** verilir.",
    "keywords": [
      "taçtan gol",
      "olmaz",
      "kale vuruşu"
    ],
    "id": "k15-2"
  },
  {
    "law": 15,
    "section": "Ne zaman ve nasıl?",
    "pages": "141",
    "question": "Taç atışı tekniği nasıl olmalı?",
    "answer": "Oyuncu **ayakta** ve yüzü sahaya dönük durur; **her iki ayağının bir kısmı** taç çizgisinde ya da gerisindedir; topu **iki eliyle, başının arkasından ve üzerinden**, topun çıktığı noktadan atar.",
    "keywords": [
      "taç tekniği",
      "iki el",
      "baş üzerinden",
      "ayak"
    ],
    "id": "k15-3"
  },
  {
    "law": 15,
    "section": "Ne zaman ve nasıl?",
    "pages": "141",
    "question": "Taç atışında rakipler ne kadar uzakta durur?",
    "answer": "Atışın yapılacağı noktaya en yakın taç çizgisinden en az **2 metre**.",
    "keywords": [
      "taç mesafe",
      "2 metre",
      "rakip"
    ],
    "id": "k15-4"
  },
  {
    "law": 15,
    "section": "Ne zaman ve nasıl?",
    "pages": "141",
    "question": "Top sahaya girmeden yere değerse ne olur?",
    "answer": "Taç atışı **aynı takım tarafından aynı noktadan tekrar** kullanılır. Top sahaya girdiği anda oyundadır. Atış **yanlış kullanıldıysa** rakip takım kullanır.",
    "keywords": [
      "yere değdi",
      "taç tekrar",
      "yanlış taç"
    ],
    "id": "k15-5"
  },
  {
    "law": 15,
    "section": "İhlaller",
    "pages": "142",
    "question": "Taç atışı geciktirilirse ne olur?",
    "answer": "Hakem düdük çalar ve elini kaldırıp **beş saniyeyi** görsel olarak sayar; süre dolduğunda atış kullanılmadıysa **rakip takıma** verilir. İhtar yalnızca oyuncu, atış rakibe geçtikten sonra başlamayı aşırı geciktirirse verilir.",
    "keywords": [
      "taç geciktirme",
      "beş saniye",
      "geri sayım"
    ],
    "id": "k15-6"
  },
  {
    "law": 15,
    "section": "İhlaller",
    "pages": "142",
    "question": "Taç atışını yapan topa ikinci kez dokunursa?",
    "answer": "**Endirekt serbest vuruş** verilir. Elle oynadıysa **direkt serbest vuruş**; kendi **ceza alanı içinde** ve kaleci değilse **penaltı**, kaleciyse **endirekt serbest vuruş**.",
    "keywords": [
      "taç ikinci dokunuş",
      "elle oynama"
    ],
    "id": "k15-7"
  },
  {
    "law": 15,
    "section": "İhlaller",
    "pages": "142",
    "question": "Rakip, taç atışı yapan oyuncuyu engellerse?",
    "answer": "Haksız yere dikkatini dağıtan ya da engelleyen — **2 metreden fazla yaklaşmak** dâhil — rakip, sportmenlik dışı davranıştan **ihtar** alır; atış kullanıldıysa **endirekt serbest vuruş** verilir.",
    "keywords": [
      "taçta engelleme",
      "2 metre",
      "ihtar"
    ],
    "id": "k15-8"
  },
  {
    "law": 15,
    "section": "Protokol: beş saniye geri sayımı",
    "pages": "26",
    "question": "Beş saniyelik geri sayım nasıl başlatılır?",
    "answer": "Hakem **düdük çalar**, başlatılması gerektiğini **eliyle işaret eder** ve kaldırdığı eliyle **beşten geriye** sayar. Gerekirse sözlü sayımla destekler.",
    "keywords": [
      "beş saniye",
      "geri sayım",
      "nasıl başlar",
      "protokol"
    ],
    "id": "k15-9"
  },
  {
    "law": 15,
    "section": "Protokol: beş saniye geri sayımı",
    "pages": "27",
    "question": "Geri sayım için oyuncunun topu almasını beklemek gerekir mi?",
    "answer": "**Gerekmez.** Topu **ağır hareketlerle almak**, taç atışında **yanlış yerde durmak** ya da kale vuruşunda topu **yanlış yere koymak** da gecikme sayılır ve sayım başlatılabilir.",
    "keywords": [
      "topu almadan",
      "yavaşlatma",
      "yanlış yer",
      "protokol"
    ],
    "id": "k15-10"
  },
  {
    "law": 16,
    "section": "Ne zaman ve nasıl?",
    "pages": "145",
    "question": "Kale vuruşu ne zaman verilir?",
    "answer": "Topun tamamı yerden ya da havadan **kale çizgisini** tamamen geçtiğinde, topa **en son hücum eden takımdan** biri dokunmuşsa ve gol olmamışsa.",
    "keywords": [
      "kale vuruşu",
      "ne zaman"
    ],
    "id": "k16-1"
  },
  {
    "law": 16,
    "section": "Ne zaman ve nasıl?",
    "pages": "145",
    "question": "Kale vuruşundan gol olur mu?",
    "answer": "**Rakip kaleye olur.** Top doğrudan vuruşu yapanın kendi kalesine girerse rakibe **köşe vuruşu** verilir.",
    "keywords": [
      "kale vuruşu gol",
      "kendi kalesi"
    ],
    "id": "k16-2"
  },
  {
    "law": 16,
    "section": "Ne zaman ve nasıl?",
    "pages": "145",
    "question": "Kale vuruşu nasıl kullanılır?",
    "answer": "Top hareketsiz durur ve **kale alanının herhangi bir noktasından**, savunan takımın bir oyuncusu tarafından vurulur. Topa vurulup **açıkça hareket ettiğinde** oyundadır. Rakipler top oyuna girene kadar **ceza alanının dışında** kalır.",
    "keywords": [
      "kale vuruşu yöntemi",
      "kale alanı",
      "ceza alanı dışı"
    ],
    "id": "k16-3"
  },
  {
    "law": 16,
    "section": "İhlaller",
    "pages": "145",
    "question": "Kale vuruşu geciktirilirse ne olur?",
    "answer": "Hakem düdük çalar ve **beş saniyelik** görsel geri sayımı başlatır; süre dolduğunda vuruş kullanılmadıysa rakip takıma **köşe vuruşu** verilir. İhtar yalnızca köşe vuruşu verildikten sonra başlama aşırı geciktirilirse gelir.",
    "keywords": [
      "kale vuruşu geciktirme",
      "beş saniye",
      "köşe vuruşu"
    ],
    "id": "k16-4"
  },
  {
    "law": 16,
    "section": "İhlaller",
    "pages": "145-146",
    "question": "Kale vuruşunu yapan topa ikinci kez dokunursa?",
    "answer": "**Endirekt serbest vuruş**. Elle oynadıysa **direkt serbest vuruş**; kendi **ceza alanı içinde** ve kaleci değilse **penaltı**, kaleciyse **endirekt serbest vuruş**.",
    "keywords": [
      "kale vuruşu ikinci dokunuş",
      "elle"
    ],
    "id": "k16-5"
  },
  {
    "law": 16,
    "section": "İhlaller",
    "pages": "146",
    "question": "Kale vuruşunda rakip ceza alanından çıkamadıysa?",
    "answer": "Çıkmaya **yeterli zamanı yoksa** hakem oyunu devam ettirir. Ama o rakip, top oyuna girmeden **topa dokunur ya da mücadeleye girerse** kale vuruşu **tekrarlanır**.",
    "keywords": [
      "ceza alanında rakip",
      "kale vuruşu tekrarı"
    ],
    "id": "k16-6"
  },
  {
    "law": 16,
    "section": "İhlaller",
    "pages": "146",
    "question": "Top oyuna girmeden ceza alanında faul olursa?",
    "answer": "Kale vuruşu **tekrarlanır**; ihlalin ağırlığına göre ihtar ya da ihraç verilebilir. Kuralın diğer bütün ihlallerinde de vuruş tekrar edilir.",
    "keywords": [
      "kale vuruşunda faul",
      "tekrar",
      "kart"
    ],
    "id": "k16-7"
  },
  {
    "law": 16,
    "section": "Protokol: beş saniye geri sayımı",
    "pages": "26-27",
    "question": "Geri sayım biterken oyuncu topu oyuna sokmak üzereyse?",
    "answer": "**Cezalandırılmamalıdır.** Amaç zaman geçirmeyi önlemek olduğu için, oyuncular topu oyuna sokma sürecindeyse hakem bekler. Süre gerçekten dolarsa taç rakibe, kale vuruşu ise rakibe **köşe vuruşu** olarak geçer.",
    "keywords": [
      "geri sayım bitti",
      "ceza",
      "köşe vuruşu",
      "protokol"
    ],
    "id": "k16-8"
  },
  {
    "law": 17,
    "section": "Ne zaman ve nasıl?",
    "pages": "149",
    "question": "Köşe vuruşu hangi durumlarda verilir?",
    "answer": "Topun tamamı **kale çizgisini** geçtiğinde ve topa en son **savunan takımdan** biri dokunmuşsa; ayrıca kaleci topu elleriyle **sekiz saniyeden fazla** kontrol ederse ve bir oyuncu kendi takımının **kale vuruşunu geciktirirse**.",
    "keywords": [
      "köşe vuruşu",
      "sekiz saniye",
      "kale vuruşu gecikmesi",
      "korner"
    ],
    "id": "k17-1"
  },
  {
    "law": 17,
    "section": "Ne zaman ve nasıl?",
    "pages": "149",
    "question": "Köşe vuruşundan gol olur mu?",
    "answer": "**Rakip kaleye olur.** Top doğrudan vuruşu yapanın kendi kalesine girerse rakibe **köşe vuruşu** verilir.",
    "keywords": [
      "kornerden gol",
      "kendi kalesi"
    ],
    "id": "k17-2"
  },
  {
    "law": 17,
    "section": "Ne zaman ve nasıl?",
    "pages": "149",
    "question": "Köşe vuruşu nereden ve nasıl kullanılır?",
    "answer": "Top, kale çizgisini geçtiği (ya da kalecinin ihlali yaptığı) noktaya **en yakın köşe alanına** konur ve hücum eden takımdan biri vurur. Topa vurulup açıkça hareket ettiğinde oyundadır; **köşe alanını terk etmesi gerekmez**. **Bayrak direği oynatılamaz.**",
    "keywords": [
      "köşe vuruşu yöntemi",
      "bayrak direği",
      "köşe alanı",
      "korner"
    ],
    "id": "k17-3"
  },
  {
    "law": 17,
    "section": "Ne zaman ve nasıl?",
    "pages": "149",
    "question": "Köşe vuruşunda rakipler nerede durur?",
    "answer": "Top oyuna girene kadar **köşe yayından en az 9,15 m** uzakta.",
    "keywords": [
      "köşe vuruşu mesafe",
      "9,15",
      "rakip",
      "korner"
    ],
    "id": "k17-4"
  },
  {
    "law": 17,
    "section": "İhlaller",
    "pages": "149-150",
    "question": "Köşe vuruşunu kullanan topa ikinci kez dokunursa?",
    "answer": "**Endirekt serbest vuruş**. Elle oynadıysa **direkt serbest vuruş**; kendi **ceza alanı içinde** ve kaleci değilse **penaltı**, kaleciyse **endirekt serbest vuruş**.",
    "keywords": [
      "köşe ikinci dokunuş",
      "elle oynama",
      "korner"
    ],
    "id": "k17-5"
  },
  {
    "law": 17,
    "section": "İhlaller",
    "pages": "150",
    "question": "Vuruşu yapan topu bilerek rakibe çarptırırsa?",
    "answer": "Vuruşu **doğru kullanıyorsa** ve bunu dikkatsizce, kontrolsüzce ya da aşırı güçle yapmıyorsa, topla ikinci kez oynamak için topu bilerek rakibe çarptırması serbesttir; hakem **oyunu devam ettirir**. Kuralın diğer ihlallerinde vuruş tekrarlanır.",
    "keywords": [
      "rakibe çarptırma",
      "köşe vuruşu",
      "devam",
      "korner"
    ],
    "id": "k17-6"
  },
]
