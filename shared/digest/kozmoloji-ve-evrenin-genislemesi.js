window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kozmoloji-ve-evrenin-genislemesi"] = {
  predict: "İlk görüntüde tepelerin arası 400 nm. Seçtiğin genişleme sonunda bu aralık kaç nanometreye çıkar? Gökadaların arasına kaç tam dalga sığar?",
  transfer: {
    "prompt": "Bir gözlemde 450 nm’lik çizgiyi 540 nm’de buldun. Başlangıçta 550 nm’deki çizgi için iki aday var, 640 ve 660 nm. Hangisi aynı oranda kaymış? Ölçümü tümüyle genişlemeye bağlarsan ışık yola çıktığında arka plan sıcaklığı bugünkünün kaç katıydı?",
    "answer": "540/450 = 1,20. İkinci çizgi için 550 × 1,20 = 660 nm beklerim. 640 nm önerisi ilk çizgideki 90 nm farkını ikinciye ekliyor. Aynı çarpanı sıcaklığa uygularım. Geçmişteki değer bugünkünün 1,20 katı, yaklaşık 3,27 K olur."
  },
  slug: "kozmoloji-ve-evrenin-genislemesi",
  title: "Kozmoloji: Kırmızıya Kayma ve Kozmik Arka Plan",
  field: "Yer ve Uzay",
  level: "Lise–Lisans",
  minutes: 30,
  tagline: "Bir ışık dalgasının iki tepesi arasını ölç. Gökadalar birbirinden uzaklaştıkça dalga boyu nasıl değişir? Aynı tayfta ikinci bir çizginin yerini tahmin et.",
  moments: {
    "1,50": {
      "at": 500,
      "question": "Ölçtüğün 100 nm’lik uzama neden %25’e karşılık geliyor? Dalga sayısının değişmediğine hangi iki işaret kanıt olabilir?",
      "description": "Üstte seçilen iki tepe arası 400 nm, altta 500 nm. Kılavuzlar genişliyor. İki gökada arasında yine dört tam dalga var."
    },
    "1,25": {
      "at": 500,
      "question": "İki tepe arasındaki 50 nm’lik artışın ilk dalga boyuna oranı nedir? Aynı oranda uzayan 600 nm’lik bir dalgaya kaç nanometre eklenirdi?",
      "description": "Üstte ölçülen aralık 400 nm, altta 450 nm. Renk cetvelindeki işaret 400 ile 500’ün ortasında. Uzama %12,5."
    }
  },
  hook: "Bir gökadanın tayfındaki iki çizgiyi laboratuvardaki örnekleriyle karşılaştırıyorsun. Birinde kayma 40 nanometre, ötekinde 60 nanometre. İki çizginin de aynı yolculuğu yaptığını bu farklara bakarak nasıl sınarsın?",
  bigIdea: "Bir ışık demetini dalga boylarına ayırdığında <strong>tayfı</strong> görürsün. Tayftaki çizgiler, atomların belirli dalga boylarında ışık soğurduğu veya yaydığı yerleri işaretler. Evren genişlerken ışığın dalga boyu uzar. Çizgilerin daha uzun dalga boylarına doğru bu toplu kaymasına <strong>kozmolojik kırmızıya kayma</strong> diyoruz.",
  story: [
    "Tayfta dar bir karanlık çizgi gördüğünde önce onu laboratuvardaki çizgilerle eşleştirmen gerekir. Bir tek çizgiyi başka bir elementin çizgisiyle karıştırabilirsin. Birkaç çizginin dalga boyları arasındaki oranlar ise sınayabileceğin bir desen verir. Yirminci yüzyılın başında Vesto Slipher sarmal bulutsuların tayflarını kaydederken bu desenlerin birçoğunun kırmızıya, Andromeda’nınkinin ise maviye kaydığını gördü.",
    "Georges Lemaître 1927’de genişleyen bir evrenin uzaklıkla hız arasında nasıl bir ilişki doğuracağını hesapladı. Edwin Hubble 1929’da gökada uzaklıklarını ölçülmüş görüş doğrultusu hızlarıyla karşılaştırdı. Bugün Hubble–Lemaître yasası denen ilişkiyi tek gökadadan çıkarmak güçtür. Her gökadanın kendi çevresindeki hareketi de ölçüme katılır.",
    "Arno Penzias ve Robert Wilson’ın anteni gökyüzünde hangi yöne dönse ölçüme küçük bir fazlalık ekleniyordu. 1965’te yayımlanan bu gözlemi Princeton’daki araştırmacılar, sıcak erken evrenden kalmış bir ışınım olarak yorumladı. Sonraki ölçümler bu ışığın dalga boylarına dağılımını ve yönden yöne çok küçük sıcaklık farklarını ortaya çıkardı.",
    "Aynı gökadanın farklı noktalarına bakmaksa başka bir kapı açtı. Vera Rubin, Kent Ford ve başka araştırmacıların izlediği pek çok sarmal gökadada hız, yıldız diskinin dışına doğru beklenenden yüksek kalıyordu. Hareketi açıklamak için görünür diskin dışında da kütle aramak gerekiyordu."
  ],
  core: [
    {
      "heading": "Tepeden tepeye ne değişti?",
      "body": "400 nanometrelik (nm) dalga 600 nm’ye uzadıysa artış 200 nm’dir. İlk değerine bölersen 200/400 = 0,5 bulursun. Bu oranı <strong>z</strong> ile gösteririz. %50 uzayan her dalganın yeni boyunu bulmak için ilk boyu 1,5 ile çarp.",
      "more": "Dört dalga ile bir evren nasıl karşılaştırılır?",
      "further": "Şemada iki gökada arasına dört dalga sığacak kadar büyütülmüş bir ışık dalgası görüyorsun. Gökadaların genişlemeye eşlik ettiğini ve kendi hareketlerinin olmadığını varsaydık. Bugünkü uzaklıklarını 1 sayarsak ışık yola çıktığındaki uzaklığın buna oranına ölçek çarpanı (a) deriz. z = 0,5 için a = 1/1,5 ≈ 0,667 olur.",
      "advancedFormula": true,
      "formula": "1 + z = λ<sub>gözlenen</sub> / λ<sub>ilk</sub> = 1 / a"
    },
    {
      "heading": "Bir tayf çizgisi uzaklığı verir mi?",
      "body": "Yakın bir gökadanın bizden uzaklaşma hızı için küçük kaymalarda z ile ışık hızını çarpabilirsin. Hubble–Lemaître yasası genişlemeden gelen hız ile uzaklığı ilişkilendirir. Gökada kendi kümesinde de hareket ediyorsa iki etki tayfa birlikte yansır.",
      "more": "Hızdan uzaklığa geç",
      "further": "Modelde bugünkü genişleme oranını, yani Hubble sabitini (H₀), her megaparsek (Mpc) için 70 km/s seç. Küçük bir kaymada z = 0,01 ise hız yaklaşık 300.000 × 0,01 = 3.000 km/s olur. Kaymayı tümüyle genişlemeye bağlarsan 3.000/70 ≈ 43 Mpc bulursun. Büyük z değerlerinde bu hız kestirimi geçerli olmaz.",
      "advancedFormula": true,
      "formula": "v = H₀ d · z ≪ 1 iken v ≈ c z",
      "formulaNote": "c ışık hızı, d uzaklıktır. 1 Mpc yaklaşık 3,26 milyon ışık yılıdır."
    },
    {
      "heading": "Daha kısa dalgalar, daha sıcak bir geçmiş",
      "body": "Evren saydamlaştığında serbestçe yol almaya başlayan ışığı bugün mikrodalga bölgesinde gözlüyoruz. Bu <strong>kozmik mikrodalga arka planının</strong> sıcaklığı yaklaşık 2,73 kelvin. Evrenin ölçeği bugünün yarısıyken dalgalar yarı uzunlukta, sıcaklık iki kattı.",
      "more": "Yoğunluk çarpanları neden 8 ve 16?",
      "further": "Kenarları yarıya inen bir küpün hacmi sekizde bire düşer. Aynı sayıda parçacık şimdi sekiz kat sıkışık. Fotonlar için de sayı yoğunluğu sekiz kat. Üstelik dalga boyu yarıya inince bir fotonun enerjisi iki katına çıkar. Işınımın enerji yoğunluğu böylece 8 × 2 = 16 kat olur.",
      "advancedFormula": true,
      "formula": "T = T₀ (1 + z) · u/u₀ = (1 + z)⁴ · ρ/ρ₀ = (1 + z)³",
      "formulaNote": "T sıcaklık, u ışınım enerji yoğunluğu, ρ yavaş hareket eden maddenin kütle yoğunluğudur. Sıfır indisi bugünü gösterir."
    },
    {
      "heading": "Tayf, gökadanın dönüşünü de gösterir",
      "body": "Dönen bir gökadanın iki kenarını incele. Bize yaklaşan kenarda çizgiler ortak kaymaya göre daha kısa, uzaklaşan kenarda daha uzun dalga boylarında görünür. Bu farktan yörünge hızlarını kestirebilirsin. Dış bölgelerde hız yüksek kalıyorsa görünür madde bu hareketi açıklamaya yetiyor mu?",
      "more": "Kütleyi hızla tart",
      "further": "Kütleyi küresel dağılmış say. Bir yörüngenin çevrelediği kütle M, yarıçap r, hız v ve kütleçekim sabiti G olsun. M sabitken r dört katına çıkarsa hız yarıya iner. Hız yaklaşık sabitse çevrelenen kütle yarıçapla birlikte artmalıdır. Karanlık madde halesi, bu ek kütleyi açıklayan modeldir.",
      "advancedFormula": true,
      "formula": "v² = GM / r"
    }
  ],
  lab: {
    "intro": "İki çizginin kaymasını karşılaştırdıktan sonra <a href='#tayf-kaymasi-atolyesi'>hidrojen çizgisini ve arka plan sıcaklığını tahmin et</a>. Son denemede yerel hareketi incelemek için gökadanın merkezinden dışarıya doğru ilerle.",
    "experiments": [
      {
        "title": "İki çizgiye tek çarpan",
        "predict": "Gökadanın uzaklığını 150 Mpc’den 300 Mpc’ye çıkardın. Kayma hangisinde daha çok nanometre tutar, başlangıç dalga boyu 393,37 nm olan kalsiyumda mı, 656,28 nm olan hidrojende mi?",
        "do": "Kırmızıya kayma bölümünde Hubble sabiti H₀ değerini 70 km/(s·Mpc) bırak, Gökada uzaklığı d sürgüsünü 150 Mpc'den 300 Mpc'ye çek ve Veri tablosu kutusunu aç.",
        "observe": "150 Mpc'de hız 10 500 km/s, z = 0,035, a = 0,9662 ve Hα = 679,27 nm (+22,99 nm) iken 300 Mpc'de hız 21 000 km/s, z = 0,07 ve a = 0,9345 olur. Tabloda Ca II K 420,92 nm'ye (+27,55 nm), Hα ise 702,25 nm'ye (+45,97 nm) kayar; son sütundaki Δλ / λ₀ oranı dört çizgide de 0,07 kalır.",
        "explain": "Aynı gökadada her çizginin dalga boyunu 1 + z ile çarpıyorsun. Daha uzun dalga boyunda aynı yüzde daha büyük bir artış demek. 45,97/656,28 ve 27,55/393,37 oranları yuvarlama payıyla aynı değeri verir.",
        "id": "deney-oransal-gerilme-mi-sabit-nanometre-kaymasi-mi"
      },
      {
        "title": "Hubble geriliminin aynı uzaklıktaki hız ve tayfa etkisi",
        "predict": "Aynı gökada için Hubble sabitini 67,4’ten 73’e yükseltirsen modeldeki hız yüzde kaç artar? Hidrojen çizgisinin kayma miktarı da aynı oranda değişir mi?",
        "do": "Başlangıç değerleri düğmesine basıp d = 150 Mpc ayarındayken Hubble sabiti H₀ sürgüsünü önce 67,4 km/(s·Mpc), sonra 73 km/(s·Mpc) değerine getir.",
        "observe": "H₀ = 67,4 km/(s·Mpc) seçildiğinde hız 10 110 km/s, z = 0,0337, a = 0,9674 ve Hα = 678,41 nm (+22,13 nm) okunur. H₀ = 73 km/(s·Mpc) seçildiğinde hız 10 950 km/s, z = 0,0365, a = 0,9648 ve Hα = 680,25 nm (+23,97 nm) değerine çıkar; aradaki 840 km/s fark yaklaşık %8,3'tür.",
        "explain": "v = H₀d bağıntısında sabit bir uzaklık için hız doğrudan H₀ ile orantılıdır; tersinden bakıldığında gözlenen aynı z değerinden çıkarılan gökada uzaklığı iki H₀ seçimi arasında %8,3 farklı bulunur."
      },
      {
        "title": "Geçmişe bakınca iki yoğunluk",
        "predict": "Evrenin saydamlaştığı z = 1090 döneminde arka plan sıcaklığı yaklaşık kaç kelvindi? Işınımın enerji yoğunluğunu ve madde yoğunluğunu ayrı ayrı kendi bugünkü değerleriyle karşılaştırdığında hangi artış çarpanı daha büyük çıkar?",
        "do": "Kozmik arka plan bölümünde Kozmik dönem seçimi menüsünden sırayla Bugün (z = 0), Erken gökadalar (z = 9) ve Son saçılma / yeniden birleşme (z = 1090) dönemlerini seç.",
        "observe": "z = 0'da a = 1, sıcaklık 2,726 K ve Wien tepesi 1,063 mm (1063,2 µm) iken z = 9'da (a = 0,1) sıcaklık 27,255 K, tepe 106,32 µm ve artış 10 000 kat · 1000 kat olur. z = 1090'da ölçek a = 9,17 × 10⁻⁴ değerine iner; sıcaklık 2973,52 K, tepe 974,5 nm (0,975 µm) ve yoğunluk artışı 1,42 × 10¹² kat · 1,3 × 10⁹ kat okunur.",
        "explain": "Geçmişte aynı miktar madde 1.091³ kat daha küçük bir hacme sığıyordu. Fotonlar da o oranda daha sık, üstelik her biri 1.091 kat daha enerjikti. Dolayısıyla artış çarpanları 1.091⁴ ve 1.091³ olur. Bunları bölünce iki yoğunluğun oranının bugünkü oranına göre kaç kat arttığını bulursun. O dönemin yoğunluklarını birbiriyle karşılaştırmak için bugünkü oranı da bilmen gerekir.",
        "id": "deney-son-sacilma-yuzeyinden-bugune-1-z-4-ve-1-z-3-ayrismasi"
      },
      {
        "title": "Halenin katkısı olmadan hız nasıl değişir?",
        "predict": "Karanlık maddenin katkısını sıfıra indirdiğinde merkezden 5 kpc ve 30 kpc uzaktaki iki yıldızdan hangisi yörüngesinde daha hızlı ilerler?",
        "do": "Dönme eğrilerinde 20 kpc’deki iki hızı oku. Hale ölçeğini sıfıra çek. Tabloda 5, 20 ve 30 kpc satırlarını karşılaştır.",
        "observe": "Hale açıkken 20 kpc’de 209,4 km/s ölçtün. Kapattığında hız 5 kpc’de 167,23 km/s, 20 kpc’de 112,49 km/s ve 30 kpc’de 92,38 km/s oldu. Şimdi iki eğri örtüşüyor.",
        "explain": "Şişkinlik ve üstel diskin toplam 6,0 × 10¹⁰ M☉ görünür kütlesinin %98,1'i ilk 20 kpc içinde toplandığından dışarıda M_görünür neredeyse sabitlenir ve v = √(GM/r) hızı düşer; düz eğri için yarıçapla büyümeyi sürdüren hale kütlesi gerekir."
      }
    ]
  },
  wow: [
    {
      "title": "Güvercin yuvasından doğanın en kusursuz kara cismine",
      "body": "1964–1965'te Arno Penzias ve Robert Wilson, Bell Laboratuvarları'ndaki mikrodalga boynuz antenin içinde yuva yapan güvercinleri uzaklaştırıp yüzeyi temizledikten sonra bile her yönden gelen yaklaşık 3,5 K'lik ek gürültüyü silemedi. Yirmi beş yıl sonra COBE uydusunun FIRAS tayfölçeri bu arka planın T₀ = 2,7255 K sıcaklığında bir Planck kara cisim eğrisine yüz binde birkaçtan daha küçük sapmayla oturduğunu gösterdi; evrenin erken dönemdeki ısıl dengesinin doğrudan fosilidir."
    },
    {
      "title": "Bir dalga boyu nasıl bin kat uzar?",
      "body": "Son saçılma döneminde arka plan ışımasının dalga boyuna göre çizilen tayfı yaklaşık 0,975 mikrometrede tepe yapıyordu. Bu uzunluğu 1.091 ile çarp. Bugün yaklaşık 1,06 milimetre, yani mikrodalga bölgesinde bir tepe bulursun."
    },
    {
      "title": "Yıldız ışığı biter, kütleçekimi bitmez",
      "body": "Güneş Sistemi'nde kütlenin neredeyse tamamı merkezde toplandığından gezegen hızları 1/√r ile düşer: Dünya yaklaşık 30 km/s ile dolanırken 30 kat uzaktaki Neptün 5,4 km/s hıza iner. Sarmal gökadalarda ise Vera Rubin ve Kent Ford'un 1970'ten itibaren gösterdiği gibi dış gaz bulutları yavaşlamaz; sayfadaki modelde 30 kpc'de görünür yıldız kütlesinin %99,2'si içeride kaldığı halde hız 92,38 km/s'ye düşmek yerine % 80,3 karanlık hale payıyla 208,07 km/s düzeyinde tutunur."
    }
  ],
  worked: {
    "title": "Üçüncü çizgiyi nerede ararsın?",
    "prompt": "Bir kaynağın tayfında laboratuvarda 400 nm’de görülen çizgiyi 440 nm’de, 500 nm’de görüleni 550 nm’de buldun. 600 nm’deki üçüncü çizginin yerini tahmin et.",
    "steps": [
      "İlk çizginin kayması 440 − 400 = 40 nm. İlk dalga boyuna böldüğünde 40/400 = 0,10 bulursun.",
      "İkinci çizginin kayması 550 − 500 = 50 nm. Bu kez de 50/500 = 0,10. İki artışın oranı aynı.",
      "600 nm’nin %10’u 60 nm. İlk değere ekle. 600 + 60 = 660 nm.",
      "Karşı deneme yap. İkinci ve üçüncü çizgiye de 40 nm ekleseydin 540 ve 640 nm bulurdun. İkinci çizginin ölçümü bu kuralı zaten eliyor."
    ],
    "result": "Üçüncü çizgiyi 660 nm yakınında ara. Farklı bir yerde bulursan önce aynı atom çizgilerini eşleştirip eşleştirmediğini kontrol et."
  },
  misconceptions: [
    {
      "myth": "Büyük Patlama uzayın içindeki tek bir noktada gerçekleşti ve gökadalar o merkezden dış boşluğa saçıldı.",
      "truth": "Kozmolojik modelde geçmişte her bölge daha sıcak ve yoğundu. Ölçek büyürken genişlemeye eşlik eden uzak gözlemcilerin her biri diğer gökadaların uzaklıklarının arttığını görür. Bu ölçüm tek bir patlama merkezi seçmez."
    },
    {
      "myth": "Uzak bir gökadanın tayfındaki bütün soğurma çizgileri aynı nanometre miktarı kadar kırmızıya kayar.",
      "truth": "Uzayın genişlemesi dalga boylarına sabit bir uzunluk eklemez, her dalga boyunu (1 + z) çarpanıyla büyütür; dolayısıyla Δλ = z·λ₀ kayması durgun dalga boyuyla doğru orantılıdır. Örneğin d = 300 Mpc ve H₀ = 70 km/(s·Mpc) ayarında (z = 0,07) Ca II K çizgisi +27,55 nm kayarken Hα çizgisi +45,97 nm kayar; sabit kalan nicelik Δλ / λ₀ = 0,07 kesridir."
    },
    {
      "myth": "Evren genişlediği için Dünya'nın yörüngesi, Samanyolu diski ve atomlar da zamanla büyür.",
      "truth": "Elektromanyetik kuvvetle veya yerel kütleçekimiyle birbirine bağlı sistemler kozmik genişlemeye katılmaz; atomlar, gezegen yörüngeleri ve gökadalar kendi denge boyutlarını korur. Kozmik genişleme yalnızca kütleçekimsel olarak bağlı olmayan büyük gökada kümeleri ölçeğinde (onlarca megaparsek ve ötesi) egemendir; nitekim Yerel Grup'taki Andromeda Gökadası kütleçekimiyle Samanyolu'na yaklaşır."
    }
  ],
  glossary: [
    {
      "term": "Ölçek çarpanı (a)",
      "definition": "Genişleyen evrende eş-hareketli gökadalar arasındaki fiziksel uzaklığın bugünkü değere (a₀ = 1) oranını veren boyutsuz büyüklük; a = 1 / (1 + z)."
    },
    {
      "term": "Kozmolojik kırmızıya kayma (z)",
      "definition": "Işık yoldayken uzayın gerilmesi sonucu gözlenen dalga boyunun durgun dalga boyuna göre kesirli artışı; z = (λ_gözlenen − λ₀) / λ₀."
    },
    {
      "term": "Hubble sabiti (H₀)",
      "definition": "Bugünkü yerel evrende birim uzaklık başına uzaklaşma hızını veren genişleme oranı, H₀ = (da/dt)|₀ / a₀; birimi genellikle km/(s·Mpc) olarak yazılır."
    },
    {
      "term": "Megaparsek (Mpc)",
      "definition": "Gökada ölçeğinde kullanılan uzaklık birimi; bir milyon parsek, yani yaklaşık 3,26 milyon ışık yılı veya 3,086 × 10¹⁹ km."
    },
    {
      "term": "Kozmik mikrodalga arka plan ışıması (CMB)",
      "definition": "Büyük Patlama'dan yaklaşık 380 000 yıl sonra evren şeffaflaştığında serbest kalan ve bugün T₀ = 2,7255 K kara cisim tayfıyla her yönden gözlenen fosil ışınım."
    },
    {
      "term": "Son saçılma yüzeyi (yeniden birleşme)",
      "definition": "z ≈ 1090 (T ≈ 2974 K) döneminde serbest elektronlarla protonların nötr hidrojen oluşturup fotonların maddeyle saçılmadan kurtulduğu kozmik sınır."
    },
    {
      "term": "Karanlık madde halesi",
      "definition": "Bir gökadanın parlak diskinin ötesine uzanan ve varlığını kütleçekimi üzerinden sınadığımız madde dağılımı."
    }
  ],
  bridge: {
    "heading": "Üniversiteye köprü",
    "body": [
      "Genişleme hızının zamanla nasıl değiştiğini <strong>Friedmann denklemi</strong> ile inceleyebilirsin. Işınımın enerji yoğunluğu ölçek büyüdükçe a⁻⁴, yavaş hareket eden maddeninki a⁻³ ile azalır. Kozmolojik sabitin enerji yoğunluğu ise sabit kalır. Bu üç katkının günümüzdeki değerlerinden geçmişteki genişleme hızı H(z) hesaplanabilir.",
      "Bugünkü ölçeği 1 seçtiğimiz düz bir evrende eş hareketli uzaklık χ = c ∫₀ᶻ dz′/H(z′) ile bulunur. Cismin parlaklığından çıkardığın uzaklık (1 + z)χ, açısal çapından çıkardığın uzaklık χ/(1 + z) olur. Aynı gökada için iki farklı uzaklık değeri görürsen önce hangisinin verildiğine bak.",
      "Üçüncü laboratuvardaki <em>v<sup>2</sup> = G M(r)/r</em> küresel eşdeğer bağıntısı ise <strong>Gökada Dinamiği</strong> dersinde <strong>Poisson denklemi</strong> <em>∇<sup>2</sup>Φ = 4πGρ</em> ile genelleştirilir: ince üstel bir yıldız diskinin kütleçekim potansiyeli silindirik koordinatlarda değiştirilmiş Bessel fonksiyonlarıyla çözülürken soğuk karanlık madde N-cisim benzetimleri <strong>Navarro–Frenk–White (NFW)</strong> yoğunluk profilini üretir. Aynı zamanda CMB haritalarındaki <em>ΔT/T ≈ 10<sup>−5</sup></em> akustik tepe tayfı erken evrendeki baryon-foton plazmasının ses dalgalarını ölçerek baryon payını, toplam madde yoğunluğunu ve uzaysal düzlüğü tek çerçevede kilitler; güncel Hubble gerilimi tam bu erken evren modeli ile yerel gözlemlerin kesişim noktasında durur."
    ],
    "topics": [
      "FLRW metriği ve eş-hareketli koordinatlar",
      "Friedmann denklemleri",
      "Parlaklık ve açısal çap uzaklığı integralleri",
      "ΛCDM modeli ve karanlık enerji",
      "CMB akustik güç tayfı",
      "Poisson denklemi ve NFW karanlık madde profili"
    ]
  },
  quiz: [
    {
      "question": "500 nm’lik bir çizgi 625 nm’ye kaydı. Aynı oranda uzayan 440 nm’lik çizgi nereye gelir?",
      "options": [
        "565 nm",
        "550 nm",
        "535 nm"
      ],
      "answer": 1,
      "explanation": "625/500 = 1,25. Bu çarpanı 440 nm’ye uygularsan 550 nm bulursun. 565 nm tahmini, iki çizgiye de 125 nm ekler."
    },
    {
      "question": "Bir gökadanın iki çizgisinde aynı z değerini buldun. Hangi sonuç ölçüme dayanıyor?",
      "options": [
        "Gökadanın küme içindeki hızı sıfırdır.",
        "Gökadanın uzaklığını kesin olarak biliyorum.",
        "İki çizgi ortak bir kaymayla uyumludur."
      ],
      "answer": 2,
      "explanation": "Gökadanın bize göre hareketi de iki çizgiyi aynı oranda kaydırabilir. Bileşenleri ayırmak için başka gözlemler gerekir."
    },
    {
      "question": "Genişleme sırasında iki tepe arası üç katına çıktı. Başlangıçtaki arka plan sıcaklığı bugünkünün kaç katıydı?",
      "options": [
        "Üç katı",
        "Dokuz katı",
        "Yirmi yedi katı"
      ],
      "answer": 0,
      "explanation": "Genişleme çarpanı 1 + z = 3. Sıcaklık geçmişte üç kat, madde yoğunluğu ise 27 kat büyüktü."
    }
  ],
  reasoning: [
    {
      "title": "Küme içindeki tek bir gökadadan H₀ çıkarmak",
      "example": "Yapay gözlem vakası. Bir öğrenci topluluğu, Sefe değişenleriyle uzaklığı d = 20 Mpc olarak bilinen zengin bir gökada kümesindeki tek bir sarmal gökadanın tayfını alıyor. Hem Ca II K (393,37 nm) hem de Hα (656,28 nm) çizgisinde Δλ / λ₀ = 0,0080 ölçülüyor (cz ≈ 2398 km/s). Öğrencilerden biri bu hızı v = H₀d bağıntısına koyup H₀ ≈ 120 km/(s·Mpc) bulduğunu savunuyor.",
      "prompt": "İki farklı çizgide aynı Δλ / λ₀ oranının görülmesi ölçüm kalitesi hakkında ne söyler? Buna karşın tek bir küme gökadasından H₀ ≈ 120 km/(s·Mpc) çıkarmak neden yanıltıcıdır ve gözlem programı bu hatayı azaltmak için nasıl kurulmalıdır?",
      "model": "İki kayma birbiriyle tutarlı. Yine de tayf tek başına gökadanın küme içindeki hareketini kozmik genişlemeden ayırmaz. H₀ = 70 km/(s·Mpc) alırsak 20 Mpc için genişlemeye karşılık gelen hız 1.400 km/s. Geri kalan yaklaşık 1.000 km/s, gökadanın kendi kümesi içindeki hareketinden kaynaklanabilir. Önce kümede çok sayıda gökadanın hızını ölçerek ortalama alır, sonra daha uzak kümelerde de aynı hesabı yapardım."
    }
  ],
  next: [
    {
      href: "kara-cisim-isimasi.html",
      title: "Kara Cisim Işıması: Planck, Wien ve Stefan–Boltzmann",
      why: "Kozmik mikrodalga arka planının T₀ = 2,7255 K tayfını, Wien tepe kaymasını ve T⁴ enerji yoğunluğu ölçeklenmesini doğrudan Planck eğrisi üzerinde inceleyin."
    },
    {
      href: "doppler-etkisi.html",
      title: "Doppler Etkisi: Dalga Cepheleri ve Ses Patlaması",
      why: "Uzay içinde hareket eden bir kaynağın dalga cephesi sıkışmasını, genişleyen uzayın dalga boyunu geren kozmolojik kırmızıya kaymasıyla karşılaştırın."
    },
    {
      href: "gorelilik-uzayzaman.html",
      title: "Özel Görelilik: Uzay-Zaman Diyagramı",
      why: "z ≪ 1 doğrusal yaklaşımının ötesine geçerken temel alınan ışık konisi, eşzamanlılık ve değişmez uzay-zaman aralığı kavramlarını kurun."
    }
  ],
  sources: [
    {
      "title": "NASA Science · Hubble Constant and Tension",
      "url": "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/",
      "note": "Hubble–Lemaître yasası, Sefe ve Tip Ia süpernova uzaklık merdiveni ile erken evren CMB ölçümleri arasındaki Hubble gerilimi (İngilizce)."
    },
    {
      "title": "ESA · Planck and the Cosmic Microwave Background",
      "url": "https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background",
      "note": "Yaklaşık 380 000 yıldaki yeniden birleşme yüzeyi (~3000 K), bugünkü ~2,726 K kara cisim tayfı ve Planck sıcaklık dalgalanması haritası (İngilizce)."
    },
    {
      "title": "The Nobel Prize in Physics 2006 · John C. Mather & George F. Smoot",
      "url": "https://www.nobelprize.org/prizes/physics/2006/summary/",
      "note": "COBE uydusunun FIRAS ve DMR aygıtlarıyla kozmik mikrodalga arka planının kara cisim biçiminin ve anizotropisinin ölçümü (İngilizce)."
    },
    {
      "title": "The Nobel Prize in Physics 2019 · Popular Science Background",
      "url": "https://www.nobelprize.org/prizes/physics/2019/popular-information/",
      "note": "James Peebles'ın fiziksel kozmoloji kuramı, arka plan ışıması akustik izleri ve düz gökada dönme eğrileriyle soğuk karanlık madde kanıtları (İngilizce)."
    },
    {
      "title": "NASA · What Is Cosmological Redshift?",
      "url": "https://science.nasa.gov/asset/webb/what-is-cosmological-redshift/",
      "note": "Dalga boyu ile uzayın genişlemesini aynı çizim üzerinde gösterir."
    }
  ],
  reading: {
    "question": "Bir gökadanın ışığı yolda ne kadar uzadı?",
    "intro": "Işığın ardışık iki tepesi arasındaki uzaklığa dalga boyu denir. Laboratuvarda ölçtüğün bir ışık dalgasının tepeleri 400 nanometre aralıklı. Uzak bir gökadadan gelen aynı tür ışıkta aralık daha büyük. İlk ölçümü bir cetvel gibi kullanabilirsin.",
    "lens": "Üstteki iki tepeyi alttakilerle eşleştir. İki sarmalın arasındaki tam dalgaları say. Gökadaların arası açılırken bir tepenin sağındaki tepeye uzaklığını izle.",
    "practice": "İki tayf çizgisiyle genişlemeyi sına",
    "takeaway": "İki çizginin kayması farklı uzunluklarda olabilir. Her artışı kendi başlangıç dalga boyuna böl. Aynı oranı bulman ortak bir kaymayı destekler. Bunun ne kadarının kozmik genişlemeden geldiğini anlamak için gökadanın yerel hareketini de hesaba katmalısın."
  },
  revision: "Aralık 2026"
};
