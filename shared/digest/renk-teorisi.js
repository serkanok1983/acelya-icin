window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["renk-teorisi"] = {
  slug: "renk-teorisi",
  title: "Renk: Kodun Yarısı, Işığın Yarısı",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 30,
  tagline: "Siyahla beyazın ortası neden bazen 128, bazen 188? Renk koordinatlarını, ışıkta karışımı ve ideal filtreleri aynı hesapta birbirinden ayır.",
  hook: "Karanlık bir ekrana kırmızı ve yeşil ışık düşür. İki ışık lekesi üst üste geldiğinde merkez hangi renge dönüşür? Şimdi mavi ışığı ekle. Burada ekrana ulaşan ışıklar toplanıyor. İki renk kodunun ortalamasını almanın neden farklı sonuç verdiğini de bu ayrımdan yola çıkarak inceleyebilirsin.",
  predict: "Seçtiğin ışıkların ortak aydınlattığı bölgede hangi renk ortaya çıkar?",
  transfer: {
    prompt: "Bir tasarım dosyasında saf kırmızının parlaklığı HSV’de yüzde 100, açıklığı HSL’de yüzde 50 görünüyor. Renk bir modelde ötekinden iki kat daha mı parlak?",
    answer: "Saf kırmızının en yüksek RGB kanalı 1, en düşüğü 0’dır. HSV bu kanalların en büyüğünü, HSL ise en büyükle en küçüğün ortalamasını kullanır. İki sayı aynı rengin farklı özelliklerini tarif eder."
  },
  bigIdea: "Işıklar aynı yüzeye düştüğünde katkıları toplanır. Ekrandaki <strong>sRGB</strong> kodu ile ışık miktarı arasındaki ilişki doğrusal değildir. Bu yüzden iki kodun ortalamasını almakla önce ışık miktarlarına geçip onları ortalamak farklı sonuçlar verebilir.",
  story: [
    "Bir sayısal resim programında kahverengiyi seçmek istediğini düşün. Üç renk kanalına ayrı ayrı sayı girmek mümkündür; ama insanın aklındaki tarif çoğu zaman bir ton seçip onu açmak veya koyulaştırmaktır. Alvy Ray Smith'in 1978 SIGGRAPH toplantısında yayımlanan <em>Color Gamut Transform Pairs</em> makalesi bu arayüz sorununu geometriye çevirdi: RGB renk küpü ile HSV'nin altıgen konisi arasında dönüşümler verdi.",
    "Koordinat değiştirmek, monitörün ışığını değiştirmek değildir. Smith'in makalesi doğrusal bir ekran modeli varsayımını ayrıca açıklar; bu sayfada ise HSL ve HSV, modern <strong>kodlanmış sRGB</strong> kanallarından hesaplanır. Eski bir geometrik tarifi bugünün ekranında kullanırken, sayıların neyi temsil ettiğini yeniden belirtmek gerekir.",
    "Aynı ayrım bir görüntünün küçültülmesinde veya iki katmanın birleştirilmesinde karşına çıkar: hangi sayıların ortalamasını aldın? Buradaki iki renk kartı, bu soruyu görünür hale getirir. Sonuçların yanındaki sayısal tablo da gözün karar veremediğinde hangi işlemin yapıldığını takip etmeni sağlar.",
  ],
  core: [
    {
      heading: "Üç sayı bir adres verir",
      body: "<strong>Renk uzayı</strong>, sayıların hangi renklere karşılık geldiğini tanımlar. Sayfada sRGB kullanılır; kanallar hesapta 0…1 arasındadır. HEX gösterimi bunları 0…255 tamsayılarına yuvarlar. Aynı sayıları başka bir renk uzayına taşımak aynı renk demek değildir. Üç koordinat, ışığın bütün dalga boylarındaki dağılımını da tek tek belirtmez.",
      formula: "8 bit koddan: E = k/255; k = 0, 1, …, 255",
      formulaNote: "E boyutsuz kanal kodudur; bu formül, k sekiz bit tamsayısından E'ye geçişi gösterir. Ters yönde k=yuvarla(255E); E=0,5 için k=128'e yuvarlanır; 128/255 ise tam 0,5 değildir.",
    },
    {
      heading: "HSL ile HSV farklı ölçekler",
      body: "M en büyük, m en küçük kodlanmış kanal olsun. HSV'nin V'si M'ye bakar; HSL'nin L'si M ile m'nin ortalamasıdır. Bu yüzden aynı renk iki modelde farklı doygunluk sayıları taşır. Üç kanal eşitken renk nötrdür: bir ton açısı seçilemez. Arayüzün hatırladığı son açı, o gri rengin fiziksel özelliği değildir.",
      formula: "V=M; L=(M+m)/2; S<sub>HSV</sub>=(M−m)/M; S<sub>HSL</sub>=(M−m)/(1−|2L−1|)",
      formulaNote: "Kanal değerleri boyutsuzdur. M=0 veya HSL paydası sıfırsa S=0 alınır; M=m ise H tanımsızdır. HSL/HSV uzaklıkları eşit algısal renk farkı anlamına gelmez.",
    },
    {
      heading: "Kod ile ışık arasında eğri var",
      body: "sRGB kanal kodunu E, lineer ışık bileşenini c ile gösterelim. E'yi iki katına çıkarmak c'yi genel olarak iki katına çıkarmaz. <strong>Transfer fonksiyonu</strong> bu ilişkiyi belirler. Bir ışık ortalaması almak için önce üç kanala da bu dönüşüm uygulanır; sonuç ters fonksiyonla kodlanır.",
      formula: "c(E)=E/12,92 (E≤0,04045); c(E)=[(E+0,055)/1,055]<sup>2,4</sup> (öteki durumda)",
      formulaNote: "E ve c burada 0…1 aralığında boyutsuzdur. Bu ilişki, ekranın mutlak cd/m² parlaklığını veya gözün algısını tek başına vermez.",
    },
    {
      heading: "İşlem sırası sonucu değiştirir",
      body: "İki ışığın t ağırlıklı ortalaması lineer kanallarda alınır. Fonksiyon doğrusal olmadığı için önce kodları ortalamak başka sonuç üretir. <strong>Bağıl luminans Y</strong>, lineer kanalların ağırlıklı toplamıdır; bu yüzden lineer karışımın Y'si de aynı ağırlıklarla ortalanır. Y, öznel parlaklık veya HSL açıklığı değildir.",
      formula: "c<sub>karışım</sub>=(1−t)c<sub>A</sub>+tc<sub>B</sub>; Y=0,2126R<sub>lin</sub>+0,7152G<sub>lin</sub>+0,0722B<sub>lin</sub>",
      formulaNote: "0≤t≤1. Katsayılar bu sRGB hesabına aittir. Ağırlıklı ortalama, iki tam güçlü kaynağı doğrudan toplamakla aynı deney değildir.",
    },
    {
      heading: "Filtreler bir geçirme modeli kurar",
      body: "Üçüncü deneyde beyaz giriş (1,1,1) alınır. İdeal C filtresi yalnız kırmızı, M yalnız yeşil, Y yalnız mavi kanalı azaltır; K hepsine aynı çarpanı uygular. Bu dar modelde her kanalın geçen payını ayrı hesaplayabilirsin. Gerçek pigmentlerin soğurması ve saçılması bu üç bağımsız azaltım sayısına sığmaz; sonuç bir yazıcının CMYK reçetesi değildir.",
      formula: "T=(1−K)(1−C, 1−M, 1−Y)",
      formulaNote: "C,M,Y,K ve geçirgenlik T boyutsuzdur; her biri 0…1. K burada nötr filtreyi temsil eder. Harfteki Y filtresi ile bağıl luminans Y farklı niceliklerdir.",
    },
  ],
  lab: {
    intro: "<a href='#gri-harita-atolyesi'>Gri haritada hangi iki hat aynı tona dönüşür?</a> Tahminini kaydet ve üç hattın gri kodunu bağıl luminanslarıyla karşılaştır. Üç sekme birbirinden bağımsızdır. <strong>Rengi dönüştür</strong> aynı rengin koordinatlarını, <strong>Işığı karıştır</strong> iki işlem sırasını, <strong>Ekle ve süz</strong> ideal kanal modelini gösterir. Bütün okumalar hesap sonucudur; fiziksel ekrandan bir sensörle ölçüm yapılmaz. Renk seçmek için çarkın yanında klavyeyle kullanılabilen kaydırıcılar, grafiklerin yanında sayısal tablolar vardır.",
    experiments: [
      {
        title: "Renk aynı kalırken sayılar değişebilir mi?",
        predict: "RGB'den HSL'ye, sonra HSV'ye geçince renk açılır mı? İki modelde S ve L/V'nin aynı çıkmasını bekliyor musun?",
        do: "Rengi dönüştür sekmesinde Rengi sıfırla'ya bas. Düzenlenecek gösterim menüsünde sırayla Kodlanmış sRGB, HSL ve HSV seç; kaydırıcıları henüz oynatma. Sonra Nötr gri düğmesine bas.",
        observe: "İlk renk RGB=(60,140,220), HEX #3C8CDC'dir. HSL yaklaşık (210°, %69,565, %54,902), HSV (210°, %72,727, %86,275); Y≈0,248841. Menü değişince HEX aynı kalır. Nötr gri düğmesi E=0,5 üretir: S=0, H tanımsız, HEX #808080 ve Y≈0,214041.",
        explain: "Menü yalnız düzenleme koordinatını değiştirir; hesap ara adımda 8 bite yuvarlanmaz. Gride üç kanal eşittir, dolayısıyla bir ton yönü yoktur. #808080 gösterimi yuvarlanmıştır; kartın Y'si yuvarlanmamış E=0,5 hesabındandır.",
      },
      {
        title: "Beyazın yarısı neden 188?",
        predict: "Siyahla beyazı yarı yarıya karıştırırken kod ortalamasıyla lineer ışık ortalaması aynı griyi verir mi?",
        do: "Işığı karıştır sekmesinde Karışımı sıfırla'ya bas. A siyah, B beyaz ve B ağırlığı t=0,5 olur. İki kartın HEX ve Y değerlerini, ardından kanalların tablosunu karşılaştır. t'yi 0 ve 1 yaparak uçları da dene.",
        observe: "Kod ortalaması #808080, Y≈0,214041; lineer karışım #BCBCBC, Y=0,5 verir. İkinci kartın yeniden kodlanan her kanalı yaklaşık 0,735357'dir; 255 ile çarpınca 187,516, yuvarlayınca 188 olur. t=0 ve t=1'de iki yöntem aynı uç renge ulaşır.",
        explain: "Işığın yarısı c=0,5'tir; kodun yarısı E=0,5. Doğrusal olmayan dönüşüm, ortalama alma işlemiyle yer değiştiremez. Karttaki Y=0,5, yuvarlanmış 188 kodunun değil hesaplanan kesirli kanalın değeridir.",
      },
      {
        title: "Ortalama ile toplama arasındaki fark",
        predict: "Kırmızı ve yeşilin yarı yarıya ortalamasıyla iki tam güçlü ışığın toplamı aynı sarı mı olur?",
        do: "Işığı karıştır sekmesinde Kırmızı + yeşil'e bas. Sonra Ekle ve süz'e geç, Işık ve filtreyi sıfırla'ya bas ve B lineer ışık gücünü 0 yap; R ve G 1 kalsın.",
        observe: "Işığı karıştır sekmesinde kod ortalaması #808000 ve Y≈0,198587; lineer ortalama #BCBC00 ve Y=0,4639. Ekle ve süz sekmesinin üç ışık merkezi ise #FFFF00 ve Y=0,9278 olur: lineer ortalamanın iki katı.",
        explain: "Ortalamada lineer kanallar (0,5;0,5;0), tam toplamda (1;1;0)'dır. 'Kırmızı ile yeşil' demek tek başına miktarları belirtmez. İki kat Y, gözün mutlaka iki kat parlaklık algılayacağı anlamına gelmez.",
      },
      {
        title: "Beyazı filtrelerle tart",
        predict: "C=0,25, M=0,50, Y=0,75 iken nötr K filtresi 0'dan 0,20'ye çıkarsa her kanaldaki ışık aynı miktarda mı, aynı oranda mı azalır?",
        do: "Ekle ve süz sekmesinde C, M ve Y ideal kanal azaltımlarını sırayla 0,25; 0,50; 0,75 yap. K'yı önce 0, sonra 0,20 seç. Merkez tablosunun Filtrelerden geçen sütununu oku.",
        observe: "K=0'da (0,75;0,50;0,25), K=0,20'de (0,60;0,40;0,20) geçer. Her kanal %20 azalır; mutlak azalmalar 0,15;0,10;0,05'tir. Son rengin HEX'i #CBAA7C, bağıl luminansı yaklaşık 0,428080'dir.",
        explain: "K bütün kanallara 1−K=0,8 çarpanı uygular. Renk kodlarına 0,8 çarpmak aynı işlem olmaz; filtre lineer ışıkta çalışır ve kodlama en son yapılır. Bu sonuç ideal model içindir, boya karışımı tarifi değildir.",
      },
    ],
  },
  wow: [
    { title: "16.777.216 adres", body: "Üç kanalda 256'şar tamsayı kod varsa 256³=16.777.216 üçlü yazabilirsin. Bu, kod kombinasyonu sayısıdır; gözün hepsini ayıracağı veya her ekranın hepsini aynı göstereceği iddiası değildir." },
    { title: "Ton açısını kaybeden eksen", body: "RGB küpünün siyah ile beyazı birleştiren köşegeninde R=G=B'dir. Bütün bu nötr renklerde H tanımsızdır. Bu yüzden griyi temsil eden bir yazılımın 210°'yi hatırlaması, grinin içinde gizli bir mavi olduğu anlamına gelmez." },
    { title: "Aynı V, yaklaşık on kat Y", body: "Saf yeşil (0,1,0) ile saf mavi (0,0,1) için HSV V=1 ve HSL L=0,5'tir. Buna rağmen bu sRGB modelinde Y değerleri 0,7152 ve 0,0722; oran yaklaşık 9,91'dir. L veya V'yi luminans diye okumak büyük farkı saklar." },
  ],
  worked: {
    title: "Üç kanalın ışık bütçesi",
    prompt: "Birim beyaz ışığı C=0,25, M=0,50, Y=0,75 ve K=0,20 ideal filtrelerinden geçir. Lineer çıkışı, bağıl luminansı ve 8 bit sRGB gösterimini bul. Bütün kanal nicelikleri boyutsuzdur.",
    steps: [
      "Renkli filtrelerin geçirdiği payları hesapla: (1−C,1−M,1−Y)=(0,75;0,50;0,25). Nötr filtreden önce kanal toplamı 1,50'dir; bu toplam henüz luminans değildir.",
      "Nötr geçirgenlik 1−K=0,80. Çıkış T=(0,60;0,40;0,20). Her bileşen başlangıç değerinin %80'i kalır.",
      "Y = 0,2126 × 0,60 + 0,7152 × 0,40 + 0,0722 × 0,20 = 0,42808. Aynı beyaz referansına göre, filtresiz beyazın Y=1 değerinin yaklaşık %42,8'idir.",
      "Üç kanal da 0,0031308'den büyük olduğundan ters transfer E=1,055c^(1/2,4)−0,055 kullanılır. E≈(0,797738;0,665185;0,484529). Bu kodları lineer T ile karıştırma.",
      "255 ile çarpıp en yakın tamsayıya yuvarla: (203,170,124). Onaltılık gösterim CB AA 7C, yani #CBAA7C olur. Sayfadaki tablo ve kartla karşılaştır; Y kartı yuvarlamadan önceki hesabı gösterir.",
    ],
    result: "Filtrelerden geçen doğrusal kırmızı, yeşil ve mavi payları 0,60, 0,40 ve 0,20’dir. Bağıl luminans 0,42808 olur. Renk ekrana #CBAA7C olarak yazılır. Buradaki CB, AA ve 7C değerleri kodlanmış kanal basamaklarıdır. Filtrelerin geçirdiği ışığı karşılaştırırken doğrusal payları kullan.",
  },
  misconceptions: [
    { myth: "RGB kanalı 128 ise beyazın yarısı kadar ışık vardır.", truth: "128 bir kod değeridir. 128/255≈0,502 kodu lineerleştirilince yaklaşık 0,216 olur. Tam E=0,5 kodunun lineer değeri ise yaklaşık 0,214'tür. Işığın yarısı c=0,5 için kod yaklaşık 188'dir." },
    { myth: "HSL açıklığı, HSV değeri ve luminans aynı şeydir.", truth: "L kanal uçlarının ortalaması, V en büyük kanal, Y ise lineer kanalların ağırlıklı toplamıdır. Saf yeşil ile saf mavi karşı örneğini kullan: L ve V eşitken Y farklıdır." },
    { myth: "Çarktaki karşıt renkler her karışımda nötr olur.", truth: "Sayfadaki 180° kuralı HSL koordinatlarında geometrik bir ilişkidir. Fiziksel ışık miktarını, tayfı veya pigment davranışını belirlemez. Hangi uzayda ve hangi ağırlıklarla karıştırdığını ayrıca belirtmelisin." },
    { myth: "Buradaki C/M/Y/K değerlerini yazıcıya girince aynı sonucu alırım.", truth: "Model üç bağımsız ideal kanal azaltımı ve bir nötr filtredir. Gerçek mürekkep, kâğıt ve cihaz renk profili burada hesaplanmaz; sayfa bir baskı dönüşümü yapmaz." },
  ],
  glossary: [
    { term: "sRGB", definition: "Belirli birinciller, beyaz referansı ve transfer fonksiyonuyla tanımlanan RGB renk uzayı." },
    { term: "Lineer ışık bileşeni", definition: "Bu modelde ışık miktarlarının toplama ve ağırlıklı ortalamasına uygun, kodlanmamış kanal değeri." },
    { term: "Transfer fonksiyonu", definition: "Lineer kanal miktarı ile saklanan veya gösterilen kod arasındaki dönüşüm." },
    { term: "Ton H", definition: "HSL/HSV modelinde renk yönünü belirten açı; nötr grilerde tanımsızdır." },
    { term: "Bağıl luminans Y", definition: "Burada lineer sRGB kanallarının ağırlıklı toplamı; aynı beyaz referansında 0 ile 1 arasındadır." },
    { term: "Gamut", definition: "Belirli bir renk uzayında veya aygıtta temsil edilebilen renklerin kümesi." },
    { term: "Nicemleme", definition: "Sürekli veya yüksek duyarlıklı bir değeri sonlu kod düzeylerinden birine yuvarlama işlemi." },
    { term: "Geçirgenlik", definition: "Gelen ışığın belirli bir kanalda geçen payı; ideal modelde boyutsuz 0…1 oranı." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Lineer Cebir</strong>'de Y hesabı, kanal vektörüyle bir ağırlık vektörünün iç çarpımıdır. İç çarpım lineer olduğundan Y((1−t)a+tb)=(1−t)Y(a)+tY(b). Siyah–beyaz deneyinde Y=0,5 sonucunu tek tek RGB hesaplamadan bulabilirsin. Aynı adımı sRGB kodlarına uygulayamazsın; önce doğrusal olmayan transferi kaldırman gerekir.",
      "<strong>Kalkülüs</strong> açısından c(E)'nin kuvvet dalındaki türevi E ile değişir. Bu, eşit kod adımlarının eşit ışık artışı üretmediğini açıklar. <strong>Bilgisayar Grafiği</strong>'nde renk uzayı dönüşümleri, görüntü filtreleme ve nicemleme; <strong>Optik</strong>'te ise tayfsal güç dağılımı ve renk ölçümü bu ayrımın devamıdır. Buradaki üç kanal, tayfın her ayrıntısını veya gözlemcinin bütün algısını yeniden kurmaz.",
    ],
    topics: ["Lineer dönüşümler ve iç çarpım", "Doğrusal olmayan koordinatlar", "Renk ölçümü ve tayfsal dağılımlar", "Görüntü filtreleme", "Renk yönetimi ve cihaz profilleri", "Nicemleme hatası"],
  },
  quiz: [
    { question: "Siyahla beyazın lineer ışıkta %50 karışımı hangi sonuca en yakındır?", options: ["#808080 ve Y=0,5", "#BCBCBC ve Y=0,5", "#FFFFFF ve Y=0,5", "#808080 ve Y=1"], answer: 1, explanation: "Lineer kanal 0,5'tir; ters transfer kodu yaklaşık 0,735357 yapar. 8 bitte 188, yani BC elde edilir. Y=0,5 yuvarlanmamış hesabın değeridir." },
    { question: "Nötr griye geçince H neden tanımsız olur?", options: ["Tarayıcı renk hesaplayamadığı için", "Gri daima 0° olduğu için", "Üç kanal eşitken bir ton yönü kalmadığı için", "HSV griyi temsil edemediği için"], answer: 2, explanation: "R=G=B iken M−m=0 ve doygunluk sıfırdır. Son seçilen açıyı arayüzde saklamak kullanışlı olabilir; ama bu açı gri rengin bir özelliği değildir." },
    { question: "İdeal filtrede C,M,Y sabitken K, 0,20'den 0,60'a çıkarsa lineer çıkış ve Y ne olur?", options: ["İkisi de yarıya iner", "İkisi de üç katına çıkar", "Y aynı kalır, yalnız HEX değişir", "Her kanalın kodundan 0,40 çıkarılır"], answer: 0, explanation: "Nötr geçirgenlik 0,80'den 0,40'a iner: oran 1/2. Her lineer kanal ve bunların ağırlıklı toplamı Y yarıya düşer. Kod değerleri doğrusal olmayan dönüşüm nedeniyle genel olarak yarıya düşmez." },
  ],
  next: [
    { href: "kara-cisim-isimasi.html", title: "Kara Cisim Işıması", why: "Bir sıcaklıkla bütün bir ışık tayfı arasındaki ilişkiye geç; tepe dalga boyunun görünen renk demek olmadığını incele." },
    { href: "ph-indikator.html", title: "pH ve İndikatörler", why: "İdeal üç kanal filtresinden soğurma tayfına ilerle: indikatör dengesi ve Beer–Lambert modeliyle rengin nasıl değiştiğini gör." },
    { href: "matris-donusumleri.html", title: "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek", why: "Koordinatları ve lineer dönüşümü düzlemde incele; renk kodlarının transfer eğrisiyle farkını düşün." },
    { href: "spektroskopi-beer-lambert.html", title: "Spektroskopi ve Beer–Lambert Yasası: Absorbans, Kalibrasyon, UV–Vis ve IR", why: "Rengin ölçülmesi: bir çözelti tamamlayıcı rengi soğurur; Beer–Lambert yasası soğurulan ışıktan derişimi hesaplatır." },
  ],
  sources: [
    { title: "Alvy Ray Smith · Color Gamut Transform Pairs (1978)", url: "https://alvyray.com/Papers/CG/color78.pdf", note: "Yazarın arşivindeki özgün SIGGRAPH makalesi; HSV geometrisi ve RGB dönüşümleri. Makalenin doğrusal ekran varsayımı ile burada kullanılan kodlanmış sRGB ayrıdır." },
    { title: "W3C · CSS Color Module Level 4", url: "https://www.w3.org/TR/css-color-4/", note: "HSL, sRGB ve lineer sRGB tanımları ile dönüşüm örnekleri. İncelenen sürüm 3 Kasım 2026 Candidate Recommendation Draft; çalışma taslağı statüsündedir." },
    { title: "W3C · WCAG 2.2, Relative luminance", url: "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance", note: "Bu sayfadaki sRGB lineerleştirme eşiği ve 0,2126/0,7152/0,0722 bağıl luminans katsayıları." },
  ],
  revision: "Aralık 2026",
};
