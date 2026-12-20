window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["renk-teorisi"] = {
  "slug": "renk-teorisi",
  "title": "Renk: Kodun Yarısı, Işığın Yarısı",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Kırmızı ve yeşil eşitken maviyi artır. Sarı karışımın hangi noktada nötr griye, hangi noktada beyaza döndüğünü sınayabilirsin.",
  "hook": "Sarı ışığa mavi eklersen hangi noktada renk kaybolur? Bir sahnenin aynı yerine kırmızı ve yeşil iki spot düşüyor. Ortada sarı bir leke görüyorsun. Üçüncü spot mavi. Maviyi yavaş yavaş açarsan leke hangi koşulda beyaz görünür?",
  "predict": "Merkezde yalnız kırmızı ve yeşil ışık çakıştığında görünen renk ne olur?",
  "transfer": {
    "prompt": "Bir pikselin kodu (90, 90, 150). Maviyi sabit tutarsan nötr tona nasıl gelirsin?",
    "answer": "Kırmızı ve yeşil kanallarının her birini 60 artırarak 150’ye getirirsin. Üç eşit kodun oluşturduğu gri, 200 kodlu griden daha koyudur."
  },
  "bigIdea": "Bir ekranın <strong>RGB</strong> modelinde üç kanal eşit olduğunda nötr bir ton elde edersin. Düzeyi düşükse koyu gri, üçü de en yüksek düzeydeyse beyaz görünür.",
  "story": [
    "Bir sayısal resim programında kahverengiyi seçmek istediğini düşün. Üç renk kanalına ayrı ayrı sayı girmek mümkündür; ama insanın aklındaki tarif çoğu zaman bir ton seçip onu açmak veya koyulaştırmaktır. Alvy Ray Smith'in 1978 SIGGRAPH toplantısında yayımlanan <em>Color Gamut Transform Pairs</em> makalesi bu arayüz sorununu geometriye çevirdi: RGB renk küpü ile HSV'nin altıgen konisi arasında dönüşümler verdi.",
    "Koordinat değiştirmek, monitörün ışığını değiştirmek değildir. Smith'in makalesi doğrusal bir ekran modeli varsayımını ayrıca açıklar; bu sayfada ise HSL ve HSV, modern <strong>kodlanmış sRGB</strong> kanallarından hesaplanır. Eski bir geometrik tarifi bugünün ekranında kullanırken, sayıların neyi temsil ettiğini yeniden belirtmek gerekir.",
    "Aynı ayrım bir görüntünün küçültülmesinde veya iki katmanın birleştirilmesinde karşına çıkar: hangi sayıların ortalamasını aldın? Buradaki iki renk kartı, bu soruyu görünür hale getirir. Sonuçların yanındaki sayısal tablo da gözün karar veremediğinde hangi işlemin yapıldığını takip etmeni sağlar."
  ],
  "core": [
    {
      "heading": "Bir pikseli aç",
      "body": "Yakından baktığında bir ekran pikselinin kırmızı, yeşil ve mavi ışık veren parçalarını ayırt edebilirsin. Uzaktan baktığında ise bu küçük alanlardan gözüne birlikte ulaşan ışığı tek bir renk olarak görürsün.",
      "more": "Üç sayı bir adres verir",
      "further": [
        "<strong>Üç sayı bir adres verir</strong> <strong>Renk uzayı</strong>, sayıların hangi renklere karşılık geldiğini tanımlar. Sayfada sRGB kullanılır; kanallar hesapta 0…1 arasındadır. HEX gösterimi bunları 0…255 tamsayılarına yuvarlar. Aynı sayıları başka bir renk uzayına taşımak aynı renk demek değildir. Üç koordinat, ışığın bütün dalga boylarındaki dağılımını da tek tek belirtmez.",
        "8 bit koddan: E = k/255; k = 0, 1, …, 255",
        "E boyutsuz kanal kodudur; bu formül, k sekiz bit tamsayısından E'ye geçişi gösterir. Ters yönde k=yuvarla(255E); E=0,5 için k=128'e yuvarlanır; 128/255 ise tam 0,5 değildir.",
        "<strong>HSL ile HSV farklı ölçekler</strong> M en büyük, m en küçük kodlanmış kanal olsun. HSV'nin V'si M'ye bakar; HSL'nin L'si M ile m'nin ortalamasıdır. Bu yüzden aynı renk iki modelde farklı doygunluk sayıları taşır. Üç kanal eşitken renk nötrdür: bir ton açısı seçilemez. Arayüzün hatırladığı son açı, o gri rengin fiziksel özelliği değildir.",
        "V=M; L=(M+m)/2; S<sub>HSV</sub>=(M−m)/M; S<sub>HSL</sub>=(M−m)/(1−|2L−1|)",
        "Kanal değerleri boyutsuzdur. M=0 veya HSL paydası sıfırsa S=0 alınır; M=m ise H tanımsızdır. HSL/HSV uzaklıkları eşit algısal renk farkı anlamına gelmez."
      ]
    },
    {
      "heading": "Üç değeri karşılaştır",
      "body": "Sekiz bitlik bir kanalda 0 en küçük, 255 en büyük değerdir. Kırmızı ve yeşil eşitken mavi eksikse sarıya yakın bir ton görürsün. Mavi diğerlerini geçtiğinde görüntü bu kez maviye doğru kayar.",
      "more": "Kod ile ışık arasında eğri var",
      "further": [
        "<strong>Kod ile ışık arasında eğri var</strong> sRGB kanal kodunu E, lineer ışık bileşenini c ile gösterelim. E'yi iki katına çıkarmak c'yi genel olarak iki katına çıkarmaz. <strong>Transfer fonksiyonu</strong> bu ilişkiyi belirler. Bir ışık ortalaması almak için önce üç kanala da bu dönüşüm uygulanır; sonuç ters fonksiyonla kodlanır.",
        "c(E)=E/12,92 (E≤0,04045); c(E)=[(E+0,055)/1,055]<sup>2,4</sup> (öteki durumda)",
        "E ve c burada 0…1 aralığında boyutsuzdur. Bu ilişki, ekranın mutlak cd/m² parlaklığını veya gözün algısını tek başına vermez.",
        "<strong>İşlem sırası sonucu değiştirir</strong> İki ışığın t ağırlıklı ortalaması lineer kanallarda alınır. Fonksiyon doğrusal olmadığı için önce kodları ortalamak başka sonuç üretir. <strong>Bağıl luminans Y</strong>, lineer kanalların ağırlıklı toplamıdır; bu yüzden lineer karışımın Y'si de aynı ağırlıklarla ortalanır. Y, öznel parlaklık veya HSL açıklığı değildir.",
        "c<sub>karışım</sub>=(1−t)c<sub>A</sub>+tc<sub>B</sub>; Y=0,2126R<sub>lin</sub>+0,7152G<sub>lin</sub>+0,0722B<sub>lin</sub>",
        "0≤t≤1. Katsayılar bu sRGB hesabına aittir. Ağırlıklı ortalama, iki tam güçlü kaynağı doğrudan toplamakla aynı deney değildir."
      ]
    },
    {
      "heading": "Işık ile boyayı ayır",
      "body": "İki spot aynı bölgeyi aydınlattığında o bölgeye iki kaynaktan da ışık ulaşır. Bir ışık demetinin önüne renkli filtreler koyduğunda ise her filtre kendisine gelen ışığın belirli bölümlerini azaltır. Bu iki işlem farklı sonuç verir.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Filtreler bir geçirme modeli kurar</strong> Üçüncü deneyde beyaz giriş (1,1,1) alınır. İdeal C filtresi yalnız kırmızı, M yalnız yeşil, Y yalnız mavi kanalı azaltır; K hepsine aynı çarpanı uygular. Bu dar modelde her kanalın geçen payını ayrı hesaplayabilirsin. Gerçek pigmentlerin soğurması ve saçılması bu üç bağımsız azaltım sayısına sığmaz; sonuç bir yazıcının CMYK reçetesi değildir.",
        "T=(1−K)(1−C, 1−M, 1−Y)",
        "C,M,Y,K ve geçirgenlik T boyutsuzdur; her biri 0…1. K burada nötr filtreyi temsil eder. Harfteki Y filtresi ile bağıl luminans Y farklı niceliklerdir.",
        "<strong>Üç kanalın ışık bütçesi</strong>",
        "Birim beyaz ışığı C=0,25, M=0,50, Y=0,75 ve K=0,20 ideal filtrelerinden geçir. Lineer çıkışı, bağıl luminansı ve 8 bit sRGB gösterimini bul. Bütün kanal nicelikleri boyutsuzdur.",
        "Renkli filtrelerin geçirdiği payları hesapla: (1−C,1−M,1−Y)=(0,75;0,50;0,25). Nötr filtreden önce kanal toplamı 1,50'dir; bu toplam henüz luminans değildir.",
        "Nötr geçirgenlik 1−K=0,80. Çıkış T=(0,60;0,40;0,20). Her bileşen başlangıç değerinin %80'i kalır.",
        "Y = 0,2126 × 0,60 + 0,7152 × 0,40 + 0,0722 × 0,20 = 0,42808. Aynı beyaz referansına göre, filtresiz beyazın Y=1 değerinin yaklaşık %42,8'idir.",
        "Üç kanal da 0,0031308'den büyük olduğundan ters transfer E=1,055c^(1/2,4)−0,055 kullanılır. E≈(0,797738;0,665185;0,484529). Bu kodları lineer T ile karıştırma.",
        "255 ile çarpıp en yakın tamsayıya yuvarla: (203,170,124). Onaltılık gösterim CB AA 7C, yani #CBAA7C olur. Sayfadaki tablo ve kartla karşılaştır; Y kartı yuvarlamadan önceki hesabı gösterir.",
        "Filtrelerden geçen doğrusal kırmızı, yeşil ve mavi payları 0,60, 0,40 ve 0,20’dir. Bağıl luminans 0,42808 olur. Renk ekrana #CBAA7C olarak yazılır. Buradaki CB, AA ve 7C değerleri kodlanmış kanal basamaklarıdır. Filtrelerin geçirdiği ışığı karşılaştırırken doğrusal payları kullan."
      ]
    }
  ],
  "lab": {
    "intro": "Tek bir rengi birkaç biçimde göster. Ardından ışık eklemeyi, ortalama almayı ve filtrelemeyi karşılaştır. <a href='#gri-harita-atolyesi'>Gri haritada hangi iki hat aynı tona dönüşür?</a>",
    "experiments": [
      {
        "title": "Aynı rengin adresi",
        "predict": "RGB yerine HSL gösterimine geçersen pikselin rengi de değişmek zorunda mı?",
        "do": "Rengi dönüştür bölümünde Rengi sıfırla'ya bas. Düzenlenecek gösterim menüsünde sırayla Kodlanmış sRGB, HSL ve HSV seç; kaydırıcıları henüz oynatma. Sonra Nötr gri düğmesine bas.",
        "observe": "İlk renk RGB=(60,140,220), HEX #3C8CDC'dir. HSL yaklaşık (210°, %69,565, %54,902), HSV (210°, %72,727, %86,275); Y≈0,248841. Menü değişince HEX aynı kalır. Nötr gri düğmesi E=0,5 üretir: S=0, H tanımsız, HEX #808080 ve Y≈0,214041.",
        "explain": "Menü yalnız düzenleme koordinatını değiştirir; hesap ara adımda 8 bite yuvarlanmaz. Gride üç kanal eşittir, dolayısıyla bir ton yönü yoktur. #808080 gösterimi yuvarlanmıştır; kartın Y'si yuvarlanmamış E=0,5 hesabındandır.",
        "id": "deney-renk-ayni-kalirken-sayilar-degisebilir-mi"
      },
      {
        "title": "Beyazın yarısı",
        "predict": "Siyahla beyazın kod ortalaması ışığın yarısını verir mi?",
        "do": "Işığı karıştır bölümünde Karışımı sıfırla'ya bas. A siyah, B beyaz ve B ağırlığı t=0,5 olur. İki kartın HEX ve Y değerlerini, ardından kanalların tablosunu karşılaştır. t'yi 0 ve 1 yaparak uçları da dene.",
        "observe": "Kod ortalaması #808080, Y≈0,214041; lineer karışım #BCBCBC, Y=0,5 verir. İkinci kartın yeniden kodlanan her kanalı yaklaşık 0,735357'dir; 255 ile çarpınca 187,516, yuvarlayınca 188 olur. t=0 ve t=1'de iki yöntem aynı uç renge ulaşır.",
        "explain": "Işığın yarısı c=0,5'tir; kodun yarısı E=0,5. Doğrusal olmayan dönüşüm, ortalama alma işlemiyle yer değiştiremez. Karttaki Y=0,5, yuvarlanmış 188 kodunun değil hesaplanan kesirli kanalın değeridir.",
        "id": "deney-beyazin-yarisi-neden-188"
      },
      {
        "title": "Sarıyı oluştur",
        "predict": "Kırmızı ve yeşilin ortalamasını almakla ikisini tam şiddette toplamak aynı sonucu verir mi?",
        "do": "Işığı karıştır bölümünde Kırmızı + yeşil'e bas. Sonra Ekle ve süz'e geç, Işık ve filtreyi sıfırla'ya bas ve B lineer ışık gücünü 0 yap; R ve G 1 kalsın.",
        "observe": "Işığı karıştır bölümünde kod ortalaması #808000 ve Y≈0,198587; lineer ortalama #BCBC00 ve Y=0,4639. Ekle ve süz bölümünün üç ışık merkezi ise #FFFF00 ve Y=0,9278 olur: lineer ortalamanın iki katı.",
        "explain": "Ortalamada lineer kanallar (0,5;0,5;0), tam toplamda (1;1;0)'dır. 'Kırmızı ile yeşil' demek tek başına miktarları belirtmez. İki kat Y, gözün mutlaka iki kat parlaklık algılayacağı anlamına gelmez.",
        "id": "deney-ortalama-ile-toplama-arasindaki-fark"
      },
      {
        "title": "Filtreden kalan",
        "predict": "Siyah filtre payı artınca üç kanalda aynı miktar mı aynı oran mı eksilir?",
        "do": "Ekle ve süz bölümünde C, M ve Y ideal kanal azaltımlarını sırayla 0,25; 0,50; 0,75 yap. K'yı önce 0, sonra 0,20 seç. Merkez tablosunun Filtrelerden geçen sütununu oku.",
        "observe": "K=0'da (0,75;0,50;0,25), K=0,20'de (0,60;0,40;0,20) geçer. Her kanal %20 azalır; mutlak azalmalar 0,15;0,10;0,05'tir. Son rengin HEX'i #CBAA7C, bağıl luminansı yaklaşık 0,428080'dir.",
        "explain": "K bütün kanallara 1−K=0,8 çarpanı uygular. Renk kodlarına 0,8 çarpmak aynı işlem olmaz; filtre lineer ışıkta çalışır ve kodlama en son yapılır. Bu sonuç ideal model içindir, boya karışımı tarifi değildir.",
        "id": "deney-beyazi-filtrelerle-tart"
      }
    ]
  },
  "wow": [
    {
      "title": "16.777.216 adres",
      "body": "Üç kanalda 256'şar tamsayı kod varsa 256³=16.777.216 üçlü yazabilirsin. Bu, kod kombinasyonu sayısıdır; gözün hepsini ayıracağı veya her ekranın hepsini aynı göstereceği iddiası değildir."
    },
    {
      "title": "Ton açısını kaybeden eksen",
      "body": "RGB küpünün siyah ile beyazı birleştiren köşegeninde R=G=B'dir. Bütün bu nötr renklerde H tanımsızdır. Bu yüzden griyi temsil eden bir yazılımın 210°'yi hatırlaması, grinin içinde gizli bir mavi olduğu anlamına gelmez."
    },
    {
      "title": "Aynı V, yaklaşık on kat Y",
      "body": "Saf yeşil (0,1,0) ile saf mavi (0,0,1) için HSV V=1 ve HSL L=0,5'tir. Buna rağmen bu sRGB modelinde Y değerleri 0,7152 ve 0,0722; oran yaklaşık 9,91'dir. L veya V'yi luminans diye okumak büyük farkı saklar."
    }
  ],
  "worked": {
    "title": "Tam beyazdan bir adım önce",
    "prompt": "Kırmızı ve yeşil 200, mavi 140. Kırmızı ve yeşile dokunmadan nötr bir ton için ne gerekir?",
    "result": "Yeni renk (200, 200, 200) olur. Nötr bir gri elde ettin. Beyaz için üç kodun da 255 olması gerekirdi.",
    "steps": [
      "Üç kanalın da 200 olması gerekir.",
      "Maviye 200 − 140 = 60 kod birimi ekle."
    ]
  },
  "misconceptions": [
    {
      "myth": "RGB kanalı 128 ise beyazın yarısı kadar ışık vardır.",
      "truth": "128 bir kod değeridir. 128/255≈0,502 kodu lineerleştirilince yaklaşık 0,216 olur. Tam E=0,5 kodunun lineer değeri ise yaklaşık 0,214'tür. Işığın yarısı c=0,5 için kod yaklaşık 188'dir."
    },
    {
      "myth": "HSL açıklığı, HSV değeri ve luminans aynı şeydir.",
      "truth": "L kanal uçlarının ortalaması, V en büyük kanal, Y ise lineer kanalların ağırlıklı toplamıdır. Saf yeşil ile saf mavi karşı örneğini kullan: L ve V eşitken Y farklıdır."
    },
    {
      "myth": "Çarktaki karşıt renkler her karışımda nötr olur.",
      "truth": "Sayfadaki 180° kuralı HSL koordinatlarında geometrik bir ilişkidir. Fiziksel ışık miktarını, tayfı veya pigment davranışını belirlemez. Hangi uzayda ve hangi ağırlıklarla karıştırdığını ayrıca belirtmelisin."
    },
    {
      "myth": "Buradaki C/M/Y/K değerlerini yazıcıya girince aynı sonucu alırım.",
      "truth": "Model üç bağımsız ideal kanal azaltımı ve bir nötr filtredir. Gerçek mürekkep, kâğıt ve cihaz renk profili burada hesaplanmaz; sayfa bir baskı dönüşümü yapmaz."
    }
  ],
  "glossary": [
    {
      "term": "sRGB",
      "definition": "Belirli birinciller, beyaz referansı ve transfer fonksiyonuyla tanımlanan RGB renk uzayı."
    },
    {
      "term": "Lineer ışık bileşeni",
      "definition": "Bu modelde ışık miktarlarının toplama ve ağırlıklı ortalamasına uygun, kodlanmamış kanal değeri."
    },
    {
      "term": "Transfer fonksiyonu",
      "definition": "Lineer kanal miktarı ile saklanan veya gösterilen kod arasındaki dönüşüm."
    },
    {
      "term": "Ton H",
      "definition": "HSL/HSV modelinde renk yönünü belirten açı; nötr grilerde tanımsızdır."
    },
    {
      "term": "Bağıl luminans Y",
      "definition": "Burada lineer sRGB kanallarının ağırlıklı toplamı; aynı beyaz referansında 0 ile 1 arasındadır."
    },
    {
      "term": "Gamut",
      "definition": "Belirli bir renk uzayında veya aygıtta temsil edilebilen renklerin kümesi."
    },
    {
      "term": "Nicemleme",
      "definition": "Sürekli veya yüksek duyarlıklı bir değeri sonlu kod düzeylerinden birine yuvarlama işlemi."
    },
    {
      "term": "Geçirgenlik",
      "definition": "Gelen ışığın belirli bir kanalda geçen payı; ideal modelde boyutsuz 0…1 oranı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Lineer Cebir</strong>'de Y hesabı, kanal vektörüyle bir ağırlık vektörünün iç çarpımıdır. İç çarpım lineer olduğundan Y((1−t)a+tb)=(1−t)Y(a)+tY(b). Siyah–beyaz deneyinde Y=0,5 sonucunu tek tek RGB hesaplamadan bulabilirsin. Aynı adımı sRGB kodlarına uygulayamazsın; önce doğrusal olmayan transferi kaldırman gerekir.",
      "<strong>Kalkülüs</strong> açısından c(E)'nin kuvvet dalındaki türevi E ile değişir. Bu, eşit kod adımlarının eşit ışık artışı üretmediğini açıklar. <strong>Bilgisayar Grafiği</strong>'nde renk uzayı dönüşümleri, görüntü filtreleme ve nicemleme; <strong>Optik</strong>'te ise tayfsal güç dağılımı ve renk ölçümü bu ayrımın devamıdır. Buradaki üç kanal, tayfın her ayrıntısını veya gözlemcinin bütün algısını yeniden kurmaz."
    ],
    "topics": [
      "Lineer dönüşümler ve iç çarpım",
      "Doğrusal olmayan koordinatlar",
      "Renk ölçümü ve tayfsal dağılımlar",
      "Görüntü filtreleme",
      "Renk yönetimi ve cihaz profilleri",
      "Nicemleme hatası"
    ]
  },
  "quiz": [
    {
      "question": "Hangi üç kanal değeri nötr bir gri verir?",
      "answer": 1,
      "options": [
        "(96, 96, 0)",
        "(96, 96, 96)",
        "(0, 96, 96)",
        "(96, 0, 96)"
      ],
      "explanation": "Nötr bir sRGB grisinde kırmızı, yeşil ve mavi kanallar eşittir."
    },
    {
      "question": "Nötr griye geçince H neden tanımsız olur?",
      "options": [
        "Tarayıcı renk hesaplayamadığı için",
        "Gri daima 0° olduğu için",
        "Üç kanal eşitken bir ton yönü kalmadığı için",
        "HSV griyi temsil edemediği için"
      ],
      "answer": 2,
      "explanation": "R=G=B iken M−m=0 ve doygunluk sıfırdır. Son seçilen açıyı arayüzde saklamak kullanışlı olabilir; ama bu açı gri rengin bir özelliği değildir."
    },
    {
      "question": "İdeal filtrede C,M,Y sabitken K, 0,20'den 0,60'a çıkarsa lineer çıkış ve Y ne olur?",
      "options": [
        "İkisi de yarıya iner",
        "İkisi de üç katına çıkar",
        "Y aynı kalır, yalnız HEX değişir",
        "Her kanalın kodundan 0,40 çıkarılır"
      ],
      "answer": 0,
      "explanation": "Nötr geçirgenlik 0,80'den 0,40'a iner: oran 1/2. Her lineer kanal ve bunların ağırlıklı toplamı Y yarıya düşer. Kod değerleri doğrusal olmayan dönüşüm nedeniyle genel olarak yarıya düşmez."
    }
  ],
  "next": [
    {
      "href": "kara-cisim-isimasi.html",
      "title": "Kara Cisim Işıması",
      "why": "Bir sıcaklıkla bütün bir ışık tayfı arasındaki ilişkiye geç; tepe dalga boyunun görünen renk demek olmadığını incele."
    },
    {
      "href": "ph-indikator.html",
      "title": "pH ve İndikatörler",
      "why": "İdeal üç kanal filtresinden soğurma tayfına ilerle: indikatör dengesi ve Beer–Lambert modeliyle rengin nasıl değiştiğini gör."
    },
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Koordinatları ve lineer dönüşümü düzlemde incele; renk kodlarının transfer eğrisiyle farkını düşün."
    },
    {
      "href": "spektroskopi-beer-lambert.html",
      "title": "Spektroskopi ve Beer–Lambert Yasası: Absorbans, Kalibrasyon, UV–Vis ve IR",
      "why": "Rengin ölçülmesi: bir çözelti tamamlayıcı rengi soğurur; Beer–Lambert yasası soğurulan ışıktan derişimi hesaplatır."
    }
  ],
  "sources": [
    {
      "title": "Alvy Ray Smith · Color Gamut Transform Pairs (1978)",
      "url": "https://alvyray.com/Papers/CG/color78.pdf",
      "note": "Yazarın arşivindeki özgün SIGGRAPH makalesi; HSV geometrisi ve RGB dönüşümleri. Makalenin doğrusal ekran varsayımı ile burada kullanılan kodlanmış sRGB ayrıdır."
    },
    {
      "title": "W3C · CSS Color Module Level 4",
      "url": "https://www.w3.org/TR/css-color-4/",
      "note": "HSL, sRGB ve lineer sRGB tanımları ile dönüşüm örnekleri. İncelenen sürüm 3 Kasım 2026 Candidate Recommendation Draft; çalışma taslağı statüsündedir."
    },
    {
      "title": "W3C · WCAG 2.2, Relative luminance",
      "url": "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance",
      "note": "Bu sayfadaki sRGB lineerleştirme eşiği ve 0,2126/0,7152/0,0722 bağıl luminans katsayıları."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sarı ışığa mavi eklersen hangi noktada renk kaybolur?",
    "intro": "Bir sahnenin aynı yerine kırmızı ve yeşil iki spot düşüyor. Ortada sarı bir leke görüyorsun. Üçüncü spot mavi. Maviyi yavaş yavaş açarsan leke hangi koşulda beyaz görünür?",
    "lens": "Işıkların kenarlarından çok tam ortadaki örneğe bak. Mavi kaynak kapalıyken soldaki iki dairenin ortak bölgesini sağdaki örnekle karşılaştır.",
    "practice": "Sarının içinden griye geç",
    "takeaway": "Bir rengin nötr olup olmadığını üç kodu karşılaştırarak sınayabilirsin. Işık miktarını hesaplamak içinse bu kodları önce doğrusal ışık değerlerine dönüştürmen gerekir."
  },
  "moments": {
    "Kırmızı, yeşil, mavi": {
      "at": 500,
      "question": "Üç kaynak da merkezden görülebiliyor mu? Sağdaki örnek hangi renkte?",
      "description": "Üç dairenin ortak bölgesi merkez noktasını kapsıyor. Modelde üç kanal tam güçte birleşiyor ve örnek beyaz görünüyor."
    },
    "Kırmızı ve yeşil": {
      "at": 500,
      "question": "Mavi kaynağı kapatınca sağdaki örnekte ne kaldı?",
      "description": "Merkeze kırmızı ve yeşil hâlâ ulaşıyor. İkisi birlikte sarı oluşturuyor."
    }
  }
};
