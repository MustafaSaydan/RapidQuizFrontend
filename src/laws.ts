/** 17 Oyun Kuralı — TFF Oyun Kuralları 2026/27 esas alınarak kendi ifadelerimizle
 *  yazılmış özetler (docs/04-frontend-spec.md S10). `**…**` vurguyu gösterir. */
export interface Law {
  no: number
  title: string
  summary: string
  points: string[]
  mixups: string[]
  example: { text: string; diagram?: string }
}

export const SEASON = '2026/27'

export const LAWS: Law[] = [
  {
    "no": 1,
    "title": "Oyun Alanı",
    "summary": "Saha dikdörtgendir; ölçüler ve çizgiler kararların temelidir, çünkü her çizgi sınırladığı alana dahildir.",
    "points": [
      "Taç çizgisi 90–120 m, kale çizgisi 45–90 m olabilir; uluslararası maçlarda 100–110 m ve 64–75 m.",
      "Kale direklerinin arası 7,32 m, üst direğin altı yerden 2,44 m yüksektedir.",
      "Kale alanı 5,5 m, ceza alanı 16,5 m ölçülerek çizilir; penaltı noktası kaleden 11 m uzaktadır.",
      "Orta yuvarlağın ve ceza yayının yarıçapı 9,15 m, köşe yayınınki 1 m'dir.",
      "Köşe bayrak direkleri zorunludur: en az 1,5 m ve ucu sivri değil."
    ],
    "mixups": [
      "Çizginin üstündeki top ya da ihlal, o çizginin sınırladığı alanın içindedir.",
      "Üst direk kırılıp onarılamazsa iple tamamlanmaz; maç tatil edilir."
    ],
    "example": {
      "text": "Üst direk yerinden çıkıyor: oyun durur. Onarılırsa **hakem atışıyla** devam eder, onarılamazsa maç tatil edilir."
    }
  },
  {
    "no": 2,
    "title": "Top",
    "summary": "Topun ölçüleri bellidir ve oyun sırasında yalnızca hakemin izniyle değiştirilir.",
    "points": [
      "Top yuvarlaktır; çevresi 68–70 cm, maç başındaki ağırlığı 410–450 g'dır.",
      "Basıncı deniz seviyesinde 0,6–1,1 atmosfer olmalıdır.",
      "Oyun sürerken top bozulursa oyun durur ve hakem atışıyla başlar.",
      "Bir başlama, serbest, penaltı, köşe, kale vuruşu ya da taç sırasında bozulursa o başlatma yinelenir."
    ],
    "mixups": [
      "Saha çevresindeki yedek toplar da kurallara uygun olmalı ve hakemin kontrolünde kullanılmalıdır."
    ],
    "example": {
      "text": "Penaltıda top ileri giderken, kimseye ve direğe değmeden patlıyor: **penaltı tekrarlanır**."
    }
  },
  {
    "no": 3,
    "title": "Oyuncular",
    "summary": "Maç iki takımla ve her takımda en fazla 11 oyuncuyla oynanır; biri kalecidir.",
    "points": [
      "Bir takımda 7'den az oyuncu varsa maç başlamaz ve süremez.",
      "Yedek, oyun durmuşken, çıkan oyuncu ayrıldıktan sonra hakem işaretiyle orta çizgiden girer.",
      "Çıkan oyuncu işaretten sonra 10 saniye içinde sahayı terk etmelidir (güvenlik ve sakatlık hariç).",
      "Kaleci değişimi hakeme önceden bildirilir ve oyun durmuşken yapılır.",
      "Başlama vuruşundan sonra ihraç edilen oyuncunun yerine kimse giremez."
    ],
    "mixups": [
      "Kaptanın kol bandı vardır ama özel bir ayrıcalığı yoktur.",
      "İzinsiz kaleci değişiminde oyun hemen durmaz; ilk duruşta iki oyuncu da ihtar görür."
    ],
    "example": {
      "text": "Golü atan takımın fazladan bir kişisi oyuna karışmış ve hakem oyun başlamadan fark ediyor: **gol geçersiz**."
    }
  },
  {
    "no": 4,
    "title": "Oyuncuların Ekipmanları",
    "summary": "Oyuncunun üzerinde kendisi ya da başkası için tehlikeli hiçbir şey bulunamaz.",
    "points": [
      "Zorunlu parçalar: kollu forma, şort, çorap, tekmelik ve ayakkabı.",
      "Tekmelik çorapla tamamen örtülür.",
      "Takımlar birbirinden ve hakemlerden; kaleciler diğer oyunculardan ayırt edilebilir renk giyer.",
      "Tehlikeli takı bantlanmaz, tamamen çıkarılır.",
      "Oyuncular elektronik iletişim cihazı kullanamaz."
    ],
    "mixups": [
      "Ekipman ihlali için oyunu durdurmak şart değildir; oyuncu düzeltmek için sahadan çıkarılır.",
      "Ayakkabısı kazara çıkan oyuncu, giyemeden gol atarsa gol geçerlidir."
    ],
    "example": {
      "text": "Oyuncu ekipmanını düzeltip hakemden izinsiz sahaya dönüyor: **ihtar**."
    }
  },
  {
    "no": 5,
    "title": "Hakem",
    "summary": "Hakem maçta tam yetkilidir; oyunla ilgili olgulara dayanan kararları nihaidir.",
    "points": [
      "Kararlar Oyun Kurallarına ve oyunun ruhuna uygun olarak hakemin kanaatine dayanır.",
      "Oyun yeniden başlatıldıktan sonra tekrar başlatma kararı değiştirilemez.",
      "Aynı anda birden fazla ihlal varsa daha ciddi olanı cezalandırılır.",
      "Beklenen avantaj birkaç saniye içinde doğmazsa ilk ihlale dönülür.",
      "Disiplin yetkisi maç öncesi saha incelemesinden maç sonunda sahadan ayrılışa kadar sürer."
    ],
    "mixups": [
      "Hafif sakatlıkta oyun top çıkana kadar sürer; ciddi sakatlıkta durdurulur.",
      "Kanaması olan oyuncu, kanama durup hakem onay vermeden dönemez."
    ],
    "example": {
      "text": "Sahaya ikinci bir top giriyor ve oyunu etkilemiyor: hakem **oyunu sürdürür**, topu ilk fırsatta çıkarttırır."
    }
  },
  {
    "no": 6,
    "title": "Diğer Hakemler",
    "summary": "Yardımcı, dördüncü ve video hakemleri karara yardım eder; son sözü hakem söyler.",
    "points": [
      "Yardımcı hakem topun oyun dışına çıkışını, ofsaytı ve değişiklik isteğini işaret eder.",
      "Penaltıda kalecinin çizgiden erken ayrılıp ayrılmadığını izler.",
      "9,15 m mesafeyi kontrol için sahaya girebilir.",
      "Dördüncü hakem değişiklikleri yönetir ve en az ilave süreyi gösterir.",
      "VAR ve AVAR video görevlileridir."
    ],
    "mixups": [
      "Yardımcının bayrağı bir karar önerisidir; karar hakemindir."
    ],
    "example": {
      "text": "Hakemin göremediği bir olayı yardımcı hakem iletiyor: hakem **bu bilgiye dayanarak** karar verebilir."
    }
  },
  {
    "no": 7,
    "title": "Maçın Süresi",
    "summary": "Maç 45'er dakikalık iki devredir; kaybedilen zaman her devreye eklenir.",
    "points": [
      "Devre arası 15 dakikayı aşamaz.",
      "Değişiklik, sakatlık, zaman geçirme, disiplin cezası, VAR ve gol sevinci için süre eklenir.",
      "Dördüncü hakemin gösterdiği süre en az süredir.",
      "Penaltı kullanılacaksa devre, penaltı tamamlanana kadar uzar."
    ],
    "mixups": [
      "İlave süre artırılabilir, azaltılamaz.",
      "İlk devredeki hesap hatası ikinci devreyle telafi edilmez."
    ],
    "example": {
      "text": "Süre dolarken penaltı veriliyor: devre **penaltı tamamlanmadan bitmez**."
    }
  },
  {
    "no": 8,
    "title": "Oyunun Başlaması ve Tekrar Başlaması",
    "summary": "Devreler ve gol sonrası başlama vuruşuyla, kuralda başka yol yoksa hakem atışıyla oyun başlar.",
    "points": [
      "Para atışını kazanan, hücum edeceği kaleyi ya da başlama vuruşunu seçer.",
      "Başlama vuruşundan rakip kaleye doğrudan gol atılabilir.",
      "Rakipler top oyuna girene kadar en az 9,15 m uzakta durur.",
      "Top ceza alanındaysa hakem atışı savunmanın kalecisine; dışındaysa topa sahip olan ya da olacak takıma yapılır.",
      "Hakem atışında diğer oyuncular en az 4 m uzakta durur; top yere değince oyundadır."
    ],
    "mixups": [
      "Top yere değmeden bir oyuncuya dokunursa hakem atışı tekrarlanır.",
      "Hakem atışından top iki oyuncuya değmeden gole girerse gol sayılmaz."
    ],
    "example": {
      "text": "Hakem atışından sonra tek oyuncunun vurduğu top rakip kaleye giriyor: **kale vuruşu**."
    }
  },
  {
    "no": 9,
    "title": "Topun Oyunda ve Oyun Dışı Olması",
    "summary": "Top çizgiyi tamamen geçmedikçe ve hakem oyunu durdurmadıkça oyundadır.",
    "points": [
      "Top yerden ya da havadan çizgiyi tamamen geçince oyun dışıdır.",
      "Direkten dönüp sahada kalan top oyundadır.",
      "Hakeme çarpan top sahada kalırsa genellikle oyundadır.",
      "Hakeme çarpınca umut vaat eden atak doğar, top doğrudan kaleye gider ya da sahiplik değişirse hakem atışı yapılır."
    ],
    "mixups": [
      "Topun bir kısmı çizginin üzerindeyse top hâlâ oyundadır."
    ],
    "example": {
      "text": "Top hakeme çarpıp rakibe geçiyor: **hakem atışı**."
    }
  },
  {
    "no": 10,
    "title": "Bir Maçın Sonucunu Belirleme",
    "summary": "Topun tamamı direklerin arasından ve üst direğin altından çizgiyi geçerse ve ihlal yoksa goldür.",
    "points": [
      "Kaleci eliyle atarak doğrudan rakip kaleye sokarsa kale vuruşu verilir.",
      "Berabere biten maçta talimata göre deplasman golü, uzatma veya penaltılar uygulanabilir.",
      "Penaltılarda yalnızca maç sonunda oyunda olan (ya da geçici olarak dışarıda bulunan) oyuncular yer alır.",
      "Takımların penaltıya katılacak oyuncu sayıları eşitlenir."
    ],
    "mixups": [
      "Hakem top çizgiyi geçmeden gol işareti verirse gol sayılmaz; hakem atışı yapılır.",
      "Maçtaki ihtarlar penaltı atışlarına taşınmaz."
    ],
    "example": {
      "text": "Maçta ihraç edilen oyuncu: **penaltı atışlarına katılamaz**."
    }
  },
  {
    "no": 11,
    "title": "Ofsayt",
    "summary": "Ofsayt konumunda beklemek ihlal değildir; ceza, o konumdaki oyuncu oyuna karıştığında gelir.",
    "points": [
      "Oyuncu rakip yarı alanda ve rakip kale çizgisine hem toptan hem sondan ikinci rakipten daha yakınsa konumdadır.",
      "Sondan ikinci rakiple aynı hizadaki oyuncu konumda değildir.",
      "Eller ve kollar ölçüme katılmaz.",
      "Topu doğrudan kale vuruşu, taç atışı ya da köşe vuruşundan alana ihlal yoktur.",
      "Ceza, ihlalin olduğu yerden endirekt serbest vuruştur."
    ],
    "mixups": [
      "Belirleyici olan kaleci değil, sondan ikinci rakiptir.",
      "Rakibin bilerek oynadığı top ile bilerek yaptığı kurtarış farklı sonuç verir.",
      "Topa dokunmadan kalecinin görüşünü kapatmak da ihlaldir."
    ],
    "example": {
      "text": "İşaretli oyuncu hem toptan hem sondan ikinci rakipten ileride: **ofsayt konumunda**. Oyuna karışırsa cezalandırılır.",
      "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 232\" width=\"100%\" role=\"img\"><title>İşaretli oyuncu sondan ikinci rakibin ilerisinde</title><rect width=\"320\" height=\"200\" rx=\"10\" fill=\"#0E2A1B\"/><g fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.32\" stroke-width=\"2\"><line x1=\"298\" y1=\"8\" x2=\"298\" y2=\"192\"/><rect x=\"238\" y=\"40\" width=\"60\" height=\"120\"/><rect x=\"276\" y=\"72\" width=\"22\" height=\"56\"/></g><rect x=\"298\" y=\"78\" width=\"9\" height=\"44\" fill=\"#FFFFFF\" fill-opacity=\"0.7\"/><circle cx=\"215\" cy=\"145\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"288\" cy=\"105\" r=\"9.5\" fill=\"#A3E635\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"255\" cy=\"85\" r=\"15\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"2.5\"/><circle cx=\"255\" cy=\"85\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"60\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"182\" cy=\"62\" r=\"5.5\" fill=\"#F8FAFC\" stroke=\"#0B0A1F\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"218\" r=\"6\" fill=\"#38BDF8\"/><text x=\"27\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">savunma</text><circle cx=\"96\" cy=\"218\" r=\"6\" fill=\"#FF7A45\"/><text x=\"107\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">hücum</text><circle cx=\"166\" cy=\"218\" r=\"6\" fill=\"#F8FAFC\"/><text x=\"177\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">top</text><circle cx=\"222\" cy=\"218\" r=\"6\" fill=\"#A3E635\"/><text x=\"233\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">kaleci</text></svg>"
    }
  },
  {
    "no": 12,
    "title": "Fauller ve Fena Hareketler",
    "summary": "Hakem önce ihlalin türüne (direkt mi, endirekt mi), sonra şiddetine (kart gerekir mi) bakar.",
    "points": [
      "Dikkatsiz mücadele: serbest vuruş, kart gerekmez.",
      "Kontrolsüz mücadele: sarı kart. Aşırı güç: kırmızı kart.",
      "Temaslı ihlaller direkt serbest vuruştur.",
      "Temassız tehlikeli oyun ya da engelleme ve sözlü ihlaller endirekt serbest vuruştur.",
      "Savunmanın kendi ceza alanındaki direkt vuruşluk ihlali penaltıdır."
    ],
    "mixups": [
      "Topa her el teması ihlal değildir.",
      "Bariz gol şansında penaltı verilince: topa oynama çabasında sarı; tutma, itme, çekmede kırmızı.",
      "Gol sevinciyle sahadan çıkmak tek başına kart gerektirmez; formayı çıkarmak gerektirir."
    ],
    "example": {
      "text": "Savunmacı rakibini ceza alanı dışında tutmaya başlayıp içeride sürdürüyor: **penaltı**."
    }
  },
  {
    "no": 13,
    "title": "Serbest Vuruşlar",
    "summary": "Serbest vuruş direkt ya da endirekttir ve genellikle ihlalin olduğu yerden kullanılır.",
    "points": [
      "Direkt vuruştan rakip kaleye gol olur; endirekt vuruş doğrudan girerse kale vuruşu verilir.",
      "Hakem endirekt vuruşu kolunu başının üstüne kaldırarak işaret eder.",
      "Rakipler en az 9,15 m uzakta durur.",
      "Üç ve daha fazla kişilik barajdan hücum oyuncuları en az 1 m uzakta olmalıdır.",
      "Vuran, başka oyuncu dokunmadan topla tekrar oynayamaz."
    ],
    "mixups": [
      "Serbest vuruş doğrudan kendi kalesine girerse gol değil köşe vuruşudur.",
      "Çabuk kullanılan vuruşu yakındaki rakip keserse oyun sürebilir."
    ],
    "example": {
      "text": "İşaretli hücum oyuncusu üç kişilik barajın dibinde: vuruş kullanılırsa **savunmaya endirekt serbest vuruş**.",
      "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 232\" width=\"100%\" role=\"img\"><title>Baraja yakın hücumcu</title><rect width=\"320\" height=\"200\" rx=\"10\" fill=\"#0E2A1B\"/><g fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.32\" stroke-width=\"2\"><path d=\"M8 8H298V192H8\"/><rect x=\"238\" y=\"40\" width=\"60\" height=\"120\"/><rect x=\"276\" y=\"72\" width=\"22\" height=\"56\"/><path d=\"M238 73.8A33 33 0 0 0 238 126.2\"/><path d=\"M290 8A8 8 0 0 0 298 16\"/></g><circle cx=\"258\" cy=\"100\" r=\"2\" fill=\"#FFFFFF\" fill-opacity=\"0.6\"/><rect x=\"298\" y=\"78\" width=\"9\" height=\"44\" fill=\"#FFFFFF\" fill-opacity=\"0.7\"/><circle cx=\"256\" cy=\"77\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"256\" cy=\"96\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"256\" cy=\"115\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"212\" cy=\"100\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"291\" cy=\"128\" r=\"9.5\" fill=\"#A3E635\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"256\" cy=\"135\" r=\"15\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"2.5\"/><circle cx=\"256\" cy=\"135\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"223\" cy=\"100\" r=\"5\" fill=\"#F8FAFC\" stroke=\"#0B0A1F\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"218\" r=\"6\" fill=\"#38BDF8\"/><text x=\"27\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">savunma</text><circle cx=\"96\" cy=\"218\" r=\"6\" fill=\"#FF7A45\"/><text x=\"107\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">hücum</text><circle cx=\"166\" cy=\"218\" r=\"6\" fill=\"#F8FAFC\"/><text x=\"177\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">top</text><circle cx=\"222\" cy=\"218\" r=\"6\" fill=\"#A3E635\"/><text x=\"233\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">kaleci</text></svg>"
    }
  },
  {
    "no": 14,
    "title": "Penaltı Vuruşu",
    "summary": "Savunmanın kendi ceza alanındaki direkt vuruşluk ihlalinde penaltı verilir; doğrudan gol atılabilir.",
    "points": [
      "Kaleci vuruş anında en az bir ayağının bir kısmıyla kale çizgisinde, hizasında ya da gerisinde olmalıdır.",
      "Diğerleri sahada, ceza alanı dışında, noktanın gerisinde ve en az 9,15 m uzakta durur.",
      "Top ileri vurulur; ileri gittiği sürece topuk vuruşu serbesttir.",
      "Vuran, başka oyuncu dokunmadan topa tekrar oynayamaz."
    ],
    "mixups": [
      "Hız alırken yanıltmak serbest; hız alma bittikten sonra yanıltmak ihlaldir.",
      "Kalecinin ihlaliyle vuruş tekrarlanırsa ilkinde uyarı, sonrakinde sarı kart gelir.",
      "Ceza yayı süs değildir; noktaya 9,15 m mesafeyi gösterir."
    ],
    "example": {
      "text": "İşaretli oyuncu yayın içinde, noktaya 9,15 metreden yakın: **konumu kurala uygun değil**.",
      "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 232\" width=\"100%\" role=\"img\"><title>Ceza yayı içindeki oyuncu</title><rect width=\"320\" height=\"200\" rx=\"10\" fill=\"#0E2A1B\"/><g fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.32\" stroke-width=\"2\"><path d=\"M8 8H298V192H8\"/><rect x=\"238\" y=\"40\" width=\"60\" height=\"120\"/><rect x=\"276\" y=\"72\" width=\"22\" height=\"56\"/><path d=\"M238 73.8A33 33 0 0 0 238 126.2\"/><path d=\"M290 8A8 8 0 0 0 298 16\"/></g><circle cx=\"258\" cy=\"100\" r=\"2\" fill=\"#FFFFFF\" fill-opacity=\"0.6\"/><rect x=\"298\" y=\"78\" width=\"9\" height=\"44\" fill=\"#FFFFFF\" fill-opacity=\"0.7\"/><circle cx=\"250\" cy=\"100\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"296\" cy=\"100\" r=\"9.5\" fill=\"#A3E635\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"232\" cy=\"103\" r=\"15\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"2.5\"/><circle cx=\"232\" cy=\"103\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"258\" cy=\"100\" r=\"5\" fill=\"#F8FAFC\" stroke=\"#0B0A1F\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"218\" r=\"6\" fill=\"#38BDF8\"/><text x=\"27\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">savunma</text><circle cx=\"96\" cy=\"218\" r=\"6\" fill=\"#FF7A45\"/><text x=\"107\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">hücum</text><circle cx=\"166\" cy=\"218\" r=\"6\" fill=\"#F8FAFC\"/><text x=\"177\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">top</text><circle cx=\"222\" cy=\"218\" r=\"6\" fill=\"#A3E635\"/><text x=\"233\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">kaleci</text></svg>"
    }
  },
  {
    "no": 15,
    "title": "Taç Atışı",
    "summary": "Top taç çizgisini tamamen geçince, son dokunanın rakibi taç atışı kullanır.",
    "points": [
      "Atan oyuncu ayakta, yüzü sahaya dönük ve iki ayağının bir kısmı çizgide ya da dışarıdadır.",
      "Top iki elle başın arkasından ve üzerinden, çıktığı yerden atılır.",
      "Rakipler atış noktasına en yakın taç çizgisinden en az 2 m uzakta durur.",
      "Atış haksız yere geciktirilirse beş saniye sayılır; süre dolarsa taç rakibe geçer."
    ],
    "mixups": [
      "Taç atışından doğrudan gol olmaz.",
      "Top sahaya girmeden yere değerse aynı takım tekrar atar; yanlış atılırsa rakip atar."
    ],
    "example": {
      "text": "Savunmacı atıcıyı engelliyor ve atış kullanılıyor: **ihtar ve endirekt serbest vuruş**.",
      "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 232\" width=\"100%\" role=\"img\"><title>Taç atışını engelleyen savunmacı</title><rect width=\"320\" height=\"200\" rx=\"10\" fill=\"#0E2A1B\"/><g fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.32\" stroke-width=\"2\"><path d=\"M8 8H298V192H8\"/><rect x=\"238\" y=\"40\" width=\"60\" height=\"120\"/><rect x=\"276\" y=\"72\" width=\"22\" height=\"56\"/><path d=\"M238 73.8A33 33 0 0 0 238 126.2\"/><path d=\"M290 8A8 8 0 0 0 298 16\"/></g><circle cx=\"258\" cy=\"100\" r=\"2\" fill=\"#FFFFFF\" fill-opacity=\"0.6\"/><rect x=\"298\" y=\"78\" width=\"9\" height=\"44\" fill=\"#FFFFFF\" fill-opacity=\"0.7\"/><circle cx=\"150\" cy=\"8\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"100\" r=\"9.5\" fill=\"#A3E635\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"159\" cy=\"24\" r=\"15\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"2.5\"/><circle cx=\"159\" cy=\"24\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"158\" cy=\"6\" r=\"5\" fill=\"#F8FAFC\" stroke=\"#0B0A1F\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"218\" r=\"6\" fill=\"#38BDF8\"/><text x=\"27\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">savunma</text><circle cx=\"96\" cy=\"218\" r=\"6\" fill=\"#FF7A45\"/><text x=\"107\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">hücum</text><circle cx=\"166\" cy=\"218\" r=\"6\" fill=\"#F8FAFC\"/><text x=\"177\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">top</text><circle cx=\"222\" cy=\"218\" r=\"6\" fill=\"#A3E635\"/><text x=\"233\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">kaleci</text></svg>"
    }
  },
  {
    "no": 16,
    "title": "Kale Vuruşu",
    "summary": "Top, son hücum oyuncusuna dokunup gol olmadan kale çizgisini geçerse kale vuruşu verilir.",
    "points": [
      "Vuruş kale alanının herhangi bir yerinden, duran topla kullanılır.",
      "Top vurulup açıkça hareket edince oyundadır.",
      "Rakipler top oyuna girene kadar ceza alanı dışında durur.",
      "Vuruş haksız yere geciktirilirse beş saniye sayılır; süre dolarsa rakibe köşe vuruşu verilir."
    ],
    "mixups": [
      "Kale vuruşundan rakip kaleye doğrudan gol atılabilir.",
      "Çabuk vuruşta alandan çıkmaya vakit bulamayan rakip için oyun sürer."
    ],
    "example": {
      "text": "İşaretli rakip alandan çıkacak zamanı bulamadı: **oyun devam eder**.",
      "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 232\" width=\"100%\" role=\"img\"><title>Çabuk kale vuruşu</title><rect width=\"320\" height=\"200\" rx=\"10\" fill=\"#0E2A1B\"/><g fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.32\" stroke-width=\"2\"><path d=\"M8 8H298V192H8\"/><rect x=\"238\" y=\"40\" width=\"60\" height=\"120\"/><rect x=\"276\" y=\"72\" width=\"22\" height=\"56\"/><path d=\"M238 73.8A33 33 0 0 0 238 126.2\"/><path d=\"M290 8A8 8 0 0 0 298 16\"/></g><circle cx=\"258\" cy=\"100\" r=\"2\" fill=\"#FFFFFF\" fill-opacity=\"0.6\"/><rect x=\"298\" y=\"78\" width=\"9\" height=\"44\" fill=\"#FFFFFF\" fill-opacity=\"0.7\"/><circle cx=\"287\" cy=\"106\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"293\" cy=\"130\" r=\"9.5\" fill=\"#A3E635\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"248\" cy=\"60\" r=\"15\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"2.5\"/><circle cx=\"248\" cy=\"60\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"278\" cy=\"103\" r=\"5\" fill=\"#F8FAFC\" stroke=\"#0B0A1F\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"218\" r=\"6\" fill=\"#38BDF8\"/><text x=\"27\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">savunma</text><circle cx=\"96\" cy=\"218\" r=\"6\" fill=\"#FF7A45\"/><text x=\"107\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">hücum</text><circle cx=\"166\" cy=\"218\" r=\"6\" fill=\"#F8FAFC\"/><text x=\"177\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">top</text><circle cx=\"222\" cy=\"218\" r=\"6\" fill=\"#A3E635\"/><text x=\"233\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">kaleci</text></svg>"
    }
  },
  {
    "no": 17,
    "title": "Köşe Vuruşu",
    "summary": "Top, son savunmacıya dokunup gol olmadan kale çizgisini geçerse köşe vuruşu verilir.",
    "points": [
      "Top, çizgiyi geçtiği noktaya en yakın köşe alanına konur.",
      "Rakipler köşe yayından en az 9,15 m uzakta durur.",
      "Kaleci topu elinde 8 saniyeden uzun tutarsa da köşe vuruşu verilir.",
      "Köşe vuruşundan rakip kaleye doğrudan gol atılabilir."
    ],
    "mixups": [
      "Topun oyuna girmesi için köşe alanını terk etmesi gerekmez.",
      "Köşe bayrak direği yerinden oynatılamaz."
    ],
    "example": {
      "text": "İşaretli savunmacı yaya 9,15 metreden yakın: **konumu uygun değil**.",
      "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 232\" width=\"100%\" role=\"img\"><title>Köşe vuruşuna yakın savunmacı</title><rect width=\"320\" height=\"200\" rx=\"10\" fill=\"#0E2A1B\"/><g fill=\"none\" stroke=\"#FFFFFF\" stroke-opacity=\"0.32\" stroke-width=\"2\"><path d=\"M8 8H298V192H8\"/><rect x=\"238\" y=\"40\" width=\"60\" height=\"120\"/><rect x=\"276\" y=\"72\" width=\"22\" height=\"56\"/><path d=\"M238 73.8A33 33 0 0 0 238 126.2\"/><path d=\"M290 8A8 8 0 0 0 298 16\"/></g><circle cx=\"258\" cy=\"100\" r=\"2\" fill=\"#FFFFFF\" fill-opacity=\"0.6\"/><rect x=\"298\" y=\"78\" width=\"9\" height=\"44\" fill=\"#FFFFFF\" fill-opacity=\"0.7\"/><circle cx=\"305\" cy=\"8\" r=\"9.5\" fill=\"#FF7A45\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"100\" r=\"9.5\" fill=\"#A3E635\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"283\" cy=\"26\" r=\"15\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"2.5\"/><circle cx=\"283\" cy=\"26\" r=\"9.5\" fill=\"#38BDF8\" stroke=\"#0B0A1F\" stroke-width=\"2\"/><circle cx=\"296\" cy=\"10\" r=\"5\" fill=\"#F8FAFC\" stroke=\"#0B0A1F\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"218\" r=\"6\" fill=\"#38BDF8\"/><text x=\"27\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">savunma</text><circle cx=\"96\" cy=\"218\" r=\"6\" fill=\"#FF7A45\"/><text x=\"107\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">hücum</text><circle cx=\"166\" cy=\"218\" r=\"6\" fill=\"#F8FAFC\"/><text x=\"177\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">top</text><circle cx=\"222\" cy=\"218\" r=\"6\" fill=\"#A3E635\"/><text x=\"233\" y=\"222\" fill=\"#B9B4D6\" font-size=\"12\" font-family=\"system-ui,sans-serif\">kaleci</text></svg>"
    }
  }
]
