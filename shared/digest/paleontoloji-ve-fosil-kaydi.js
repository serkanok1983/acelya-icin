window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["paleontoloji-ve-fosil-kaydi"] = {
  "predict": "Aynı anda yok olan iki türden birinin son fosili ötekinden daha eski görünebilir mi? Hangi kanıt bu olasılığı destekler?",
  "transfer": {
    "prompt": "Bir inşaat kazısında son deniz kabuğunun üstüne doğrudan bir kül bandı geliyor. Bir kilometre ötedeki kesitte aynı külün altında üç kabuklu katman daha var. İlk yerde türün erken yok olduğu yorumunu nasıl sınarsın?",
    "answer": "İki külün aynı püskürmeye ait olduğunu doğrular, daha aşağıda ikinci bir ortak işaret ararım. İlk kesitte tabakalar bir yüzeyde kesiliyorsa aşınma olasılığını araştırırım. Katmanlar korunmuşsa aynı hacimde ve benzer ortamlarda birikmiş kaya örneklerini karşılaştırırım. Daha çok örnek alınca son görünüş değişiyorsa örnekleme de açıklamanın bir parçasıdır."
  },
  "slug": "paleontoloji-ve-fosil-kaydi",
  "title": "Paleontoloji ve Fosil Kaydı: Örnekleme, Tarihleme, Yok Oluş",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "İki yamaçta son kabuğu ara. Bir tabakanın aşınmasıyla bir türün iz bırakmamasını ayır. Kül bantları ve fosil sayılarıyla yok oluş yorumunu sına.",
  "hook": "Bir yamacın dibinde kabuklar bol, üstünde yok. Türün ne zaman ortadan kalktığını söylemeden önce kayaların ne kadarının yerinde kaldığını ve bir kabuğun bulunma şansını araştır.",
  "bigIdea": "Kayıt iki ayrı biçimde eksilebilir. Önce bir dönemi temsil eden kaya ortadan kalkmış olabilir. Kaya yerinde kalsa da aradığın tür orada hiç iz bırakmamış olabilir. Bu iki olasılığı farklı kanıtlarla sınarsın.",
  "story": [
    "Bir kaya yüzeyini aşağıdan yukarıya doğru elinle izlediğini düşün. Bir yerde ince çizgiler aniden kesiliyor. Daha yukarıda tortu bu çizgilerin üstünü örtüyor. İki tabaka birbirine değdiği hâlde aralarında kayıp bir zaman aralığı bulunabilir. Burada ne kadar zamanın eksik olduğunu ölçmek için ikinci bir kesit ararsın.",
    "Karşı yamaçta aynı iki kül bandı arasında daha fazla tabaka var. Her kül bandının hangi püskürmeye ait olduğunu özelliklerinden doğruladın. Katmanların kalınlığını eşitlemek yerine eş zamanlı iki işareti birleştir. Bir yamaçta eksilen dizinin karşısında diğerinde birden çok kabuklu katman bulabilirsin.",
    "Bu kez kayada hiçbir kesinti görmediğini varsay. Her tabakadan aynı miktarda örnek alıyorsun. Yaygın türü neredeyse her seferinde, nadir türü ancak birkaç örnekte buluyorsun. Nadir türü daha genç bir katmanda aramak için ikinci bir örnek alsan son bulgun değişebilir. Geçmiş değişmedi, onu görme olasılığın değişti."
  ],
  "core": [
    {
      "heading": "Önce kayanın sırasını kur",
      "body": "Ters dönmemiş bir tortul dizide alttaki tabaka üsttekinden daha eskidir. Aynı püskürmeden geldiğini doğruladığın kül bandı, iki kesiti zamanda eşleştirmene yardım eder. <strong>Aşınma</strong> eski tabakaları kesip götürebilir. Bir süre hiç tortu birikmemiş de olabilir.",
      "formula": "Yaş ≈ T<sub>genç</sub> + f · (T<sub>eski</sub> − T<sub>genç</sub>)",
      "formulaNote": "f = 0 üstteki genç külü, f = 1 alttaki yaşlı külü gösterir. Üstten aşağı %45 ilerlersen 248 + 0,45 × 4 = 249,8 Ma bulursun. Ma burada milyon yıl önce demektir.",
      "more": "İki külün yaşı fosil için ne söyler?",
      "further": [
        "Bir fosil ilk gömüldüğü yerde duruyor. Altındaki kül 252, üstündeki 248 milyon yıl önce çökelmiş. Fosil daha eski külün üstünde, daha genç külün altında. Böylece yaşını 248 ile 252 milyon yıl öncesi arasında sınırlarsın.",
        "Sabit hızla, kesintisiz birikim varsayarsan yukarıdaki külden aşağıya doğru katettiğin kalınlık oranını geçen süreye çevirebilirsin. Aşınma veya hız değişimi varsa bu doğrusal tahmin yanıltır. Daha eski bir tabakadan taşınmış kabuk için gömülme tarihi ile canlının yaşadığı tarih de ayrılır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kaya yerinde, kabuk nerede?",
      "body": "Bir tabakadaki her bireyin bulunabilir bir fosil bırakma şansı %2 olsun. Yirmi bireyin hiçbirini bulamamak oldukça olası. İki yüz bireyin de iz bırakmaması ise çok daha düşük olasılıklı. Boş bir örneği yorumlarken türün ne kadar yaygın olduğunu da hesaba kat.",
      "formula": "P(≥1) = 1 − (1 − p)<sup>N</sup>,   E = N·p",
      "formulaNote": "N = 200 ve p = 0,02 için ortalama 4 bulgu beklenir. En az birini bulma olasılığı yaklaşık %98,2. N = 20 olursa aynı olasılık yaklaşık %33,2’ye iner.",
      "more": "Hiç bulamamaktan en az bir bulguya nasıl geçersin?",
      "further": [
        "Her bireyin kayda geçme olasılığı p, kayda geçmeme olasılığı 1 − p. Bireyler birbirinden bağımsızsa N bireyin hepsini kaçırma olasılığı bu ikinci sayının N kez çarpımıdır. Bunu 1’den çıkarırsan en az bir fosil bulma olasılığını elde edersin.",
        "Beklenen bulgu sayısıysa N ile p’nin çarpımıdır. Aynı koşulları çok kez tekrarladığında elde edeceğin ortalamayı verir. Bir tabakada tam o sayıda fosil bulunacağını garanti etmez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Son görülen ile son yaşayan",
      "body": "Yaygın türün son kabuğunu yok oluş sınırının hemen altında bulabilirsin. Nadir tür için son birkaç tabaka boş çıkabilir. Böylece aynı anda yok olan türler sanki sırayla kaybolmuş gibi görünür. Bu örüntü <strong>Signor–Lipps etkisi</strong> olarak bilinir.",
      "formula": "Ortalama fark = boş ufuk sayıları toplamı / en az bir bulgu veren kesit sayısı",
      "formulaNote": "Başlangıç ayarında 200 bireylik türde yaklaşık 0,02 ufuk, 20 bireylik türde 2,06 ufuk fark var. Deneyi başka bir rastgele sayı dizisiyle tekrarlarsan ortalama biraz değişebilir.",
      "more": "Son bulguyla sınır arasını nasıl sayarız?",
      "further": [
        "Modelde her örnekleme düzeyine ufuk diyoruz. Sınırın hemen altındaki ufukta fosil varsa arada boş ufuk yok. Son bulgunun üstünde, türün yaşadığını bildiğimiz iki boş ufuk varsa fark iki. Bu farkı milyon yıla çevirmek için ayrıca zaman bilgisi gerekir.",
        "Deneyi 500 kez tekrarlayıp en az bir fosil bulduğumuz kesitlerdeki farkların ortalamasını alıyoruz. Hiç bulunmayan bir tür için son görünüş tanımlanamadığından o denemeyi ortalamaya katmıyoruz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Çeşitlilik eğrisinde düşüş",
      "body": "Birçok türün son bulgusunu aynı grafiğe aktardığında çizgi yavaşça alçalabilir. Bunun nedeni gerçek bir dizi kayıp da olabilir, tek bir olayın kayıtta farklı zamanlara dağılması da. İki açıklamayı ayırmak için başka bölgelerdeki kesitleri ve oradaki örnek sayısını incele.",
      "formula": "Sınır sonrası hayatta kalan ≈ 1 − f;   düşüş ≈ 1 − (1 − b)(1 − f)",
      "formulaNote": "b arka plandaki kayıp oranı, f tek seferlik kayıp oranı. Permiyen–Triyas ayarındaki sayılar, hesabı göstermek için seçilmiş yaklaşık değerlerdir.",
      "more": "Tek bir kayıp nasıl zamana yayılmış görünür?",
      "further": [
        "Modelde her adımda küçük bir kayıp var. Sınırda bunun yerine bir kez büyük bir kayıp uyguluyoruz. Ardından kaydı komşu ufuklarla birlikte ortalayarak gösteriyoruz. Bu yumuşatma, zaman çözünürlüğünün etkisini gösterir. Tek tek fosillerin korunmasını canlandıran ilk deneyden farklıdır.",
        "Sınırda türlerin %90’ı kaybolursa %10’u kalır. Bir sonraki adımda kalanların %2’si daha kaybolursa baştakilerin %9,8’i kalır. Bu yüzden sınırın bir öncesiyle bir sonrasını karşılaştırdığında düşüş %90,2 çıkar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href='#kul-kilavuzu'>iki kesiti eşleştir</a>. <a href='#fosil-son-gorunus-atolyesi'>Son fosil deneyinde</a> ise katmanlar yerinde kalacak. Bu kez türlerin bolluğu değişirken hangi türün kayıttan daha erken silinebileceğini tahmin et.",
    "experiments": [
      {
        "id": "deney-dort-beklenen-bulgu-neredeyse-kesin-iz",
        "title": "Bir tabakada kaç fosil beklersin?",
        "predict": "200 bireyin her biri için korunma olasılığını %2’den binde bire indirirsen tek bir fosil bile bulma şansın yarının altına düşer mi?",
        "do": "<a href='#ornekleme'>Örnekleme deneyinde</a> N = 200 kalsın. Önce p = 0,02, sonra p = 0,001 için ilk iki değeri oku.",
        "observe": "Beklenen bulgu sayısı 4’ten 0,2’ye indi. En az bir bulgu olasılığı %98,2’den %18,1’e geriledi.",
        "explain": "0,2 bir fosilin beşte birini bulmak demek değildir. Aynı koşullardaki beş katmanda ortalama bir fosil beklediğini anlatır. Tek bir katmanda ise hiçbir şey bulmama olasılığın %81,9."
      },
      {
        "id": "deney-ayni-sinir-farkli-gecikme",
        "title": "Aynı sınırdan geriye say",
        "predict": "İki tür aynı anda yok oldu. Birinin her ufukta 2.000, ötekinin 20 bireyi vardı. Son bulguyla yok oluş sınırı arasında hangi tür için daha fazla boş ufuk beklersin?",
        "do": "<a href='#fosil-son-gorunus-atolyesi'>Tahminini kaydet</a>. Ardından örnekleme deneyinde N = 200 seç. Burada da nadir tür 20 bireyle temsil ediliyor.",
        "observe": "300 tekrarlı atölyede yaygın türde fark 0,00, nadir türde yaklaşık 2,03 ufuk. 500 tekrarlı örnekleme deneyinin başlangıç değerlerinde bu sayılar 0,02 ve 2,06.",
        "explain": "Yirmi birey için ufuk başına en az bir bulgu olasılığı yaklaşık %33,2. İki ayrı denemede bu olasılık aynı olsa da farklı rastgele diziler ve tekrar sayıları yüzünden ortalamalar biraz farklı çıkabilir."
      },
      {
        "id": "deney-kul-arasi-yas-ve-k-ar-ogretim-okumasi",
        "title": "Kül bantları arasındaki fosil",
        "predict": "252 ve 248 milyon yıl yaşındaki iki kül arasındaki fosil üstten alta doğru yolun %45’inde. Sabit birikim varsayarsan fosilin yaşını kaç bulursun?",
        "do": "<a href='#tarihleme'>Yaş hesabında</a> konumu 0’dan 1’e getir. Ardından 0,45’e dön. Ayrı kayaç örneğini 252 Ma’da tut.",
        "observe": "Konum 0’da 248, 1’de 252 Ma. Aradaki 0,45 konumunda 249,8 Ma. Kayaç örneğindeki başlangıç potasyum-40 miktarının %86,94’ü duruyor.",
        "explain": "Fosilin yaşı için iki külün yaşından ve aradaki konumdan yararlandın. Kayaç örneğindeyse potasyum-40’ın 1.248 milyon yıllık yarı ömrünü kullanarak ne kadarının kaldığını hesapladın."
      },
      {
        "id": "deney-pt-hazir-sinir-darbe-mi-gurultu-mu",
        "title": "Ani bir kayıp yavaş görünebilir mi?",
        "predict": "Tek bir sınırda türlerin %90’ını kaybedersen birkaç ufku birlikte gösteren bir kayıtta aynı keskinlikte bir düşüş görür müsün?",
        "do": "<a href='#yokolus'>Çeşitlilik deneyinde</a> Permiyen–Triyas ayarına dön. Yayılımı açıp kapat. İki eğriyi sınırın hemen önünde ve sonrasında karşılaştır.",
        "observe": "Modelde sınırdan hemen sonra türlerin %10’u kalıyor. Yayılım açıksa kayıt eğrisi sınırdan önce alçalmaya başlıyor. Asıl kaybın zamanı aynı.",
        "explain": "Komşu ufukların ortalamasını aldığında sınırdan önceki noktalara da sonraki düşük değerler karışır. Eğrinin erken düşmesi, tek başına kaybın erken başladığını göstermez."
      }
    ]
  },
  "wow": [
    {
      "title": "Kaya haritasında kabukların payı",
      "body": "William Smith, 1815’te yayımladığı haritada İngiltere, Galler ve İskoçya’nın bir bölümündeki kaya birimlerini gösterdi. Uzak yerlerde karşılaştığı fosil topluluklarının benzer sırayla ortaya çıkması, bir tabakayı diğer yamaçta yeniden tanımasına yardım etti."
    },
    {
      "title": "Balık ağından çıkan eksik halka",
      "body": "1938’de Güney Afrika açıklarında canlı bir <em>Latimeria</em> yakalandı. Bu balığın ait olduğu grubun çok uzun süre önce ortadan kalktığı düşünülüyordu. Bulguyu yorumlarken soy ile türü ayır. Yaşayan bir akraba bulmak, fosildeki türün değişmeden bugüne ulaştığını göstermez."
    },
    {
      "title": "Bir sınır, iki ayrı soru",
      "body": "Permiyen–Triyas sınırında pek çok tür kayboldu. Önce bu kaybın ne zaman gerçekleştiğini belirlemek, ardından Sibirya’daki büyük volkanik olaylarla ilişkisini araştırmak gerekir. İki tarih örtüşse bile aradaki mekanizmayı anlamak için iklim ve okyanus kimyasına ilişkin başka kanıtlar gerekir."
    }
  ],
  "worked": {
    "title": "İki yüz birey çok mu?",
    "prompt": "Aynı katmanda iki türün sırasıyla 20 ve 200 bireyi yaşamış. Her bireyin kayda geçme olasılığı bağımsız olarak %2. İki türü de bulamadın. Hangi türün yokluğu modelde daha şaşırtıcı?",
    "steps": [
      "Bir bireyi kaçırma olasılığı 1 − 0,02 = 0,98.",
      "Yirmi bireyin hepsini kaçırma olasılığı 0,98²⁰ ≈ 0,668. Yani benzer yüz katmanın yaklaşık 67’sinde hiç iz bulamazsın.",
      "İki yüz birey için aynı hesabı 0,98²⁰⁰ ile yap. Sonuç yaklaşık 0,018. Yüz katmanın ancak ikisinde böyle bir boşluk beklersin."
    ],
    "result": "Yaygın türü bulamaman daha şaşırtıcı. İkisini de kaybettiysen ortak bir etkeni araştır. Örneğin kabukları çözen bir ortam bütün bireyleri birden etkilemiş olabilir. O zaman bağımsızlık varsayımını gözden geçirmen gerekir."
  },
  "misconceptions": [
    {
      "myth": "Bir türün en genç fosili, o türün yok olduğu anı gösterir.",
      "truth": "En genç fosil, türün en az o zamana dek yaşadığını gösterir. Tür daha sonra yaşamış ancak incelenen kesitlerde iz bırakmamış olabilir."
    },
    {
      "myth": "Fosilli tabakanın yakınındaki her kristal fosilin yaşını verir.",
      "truth": "Kum taneleri daha eski kayalardan taşınmış olabilir. Önce hangi olayın tarihini ölçtüğünü sor. Yerinde çökelmiş bir kül bandındaki uygun kristaller o püskürmeyi tarihlemede işe yarayabilir."
    },
    {
      "myth": "Kitlesel yok oluş kayıtta her zaman keskin bir çizgi olarak görünür.",
      "truth": "Birçok türün en genç fosili, korunma ve örnekleme farkları yüzünden farklı ufuklarda kalabilir. Ani bir kayıp, son bulguların sırasına bakıldığında kademeli görünebilir."
    }
  ],
  "glossary": [
    {
      "term": "Biyostratigrafi",
      "definition": "Fosil toplulukları ve ilk/son görünüşlerle tabakaları zaman dilimlerine ayırma; göreli yaş verir."
    },
    {
      "term": "Fauna ardışıklığı",
      "definition": "Fosil türlerinin katmanlarda tekrarlanan, öngörülebilir sırası; uzak kesitleri eşleştirmeye yarar."
    },
    {
      "term": "Yaşı sınırlama",
      "definition": "Bir tabakanın yaşını, altından ve üstünden tarihlenmiş iki olaya göre belli bir aralıkta tutma."
    },
    {
      "term": "Signor–Lipps etkisi",
      "definition": "Örnekleme eksikliği nedeniyle aynı anda yok olan türlerin son fosillerinin farklı zamanlara dağılabilmesi."
    },
    {
      "term": "GSSP",
      "definition": "Küresel stratigrafik bölüm ve nokta: bir jeolojik sınırın resmi tanımının yapıldığı kesit düzlemi."
    },
    {
      "term": "Ma",
      "definition": "Milyon yıl önce; jeolojik yaş birimi."
    },
    {
      "term": "Korunma olasılığı (p)",
      "definition": "Modelde bir bireyin fosil olarak kayda geçme şansı; bağımsız Bernoulli varsayımıyla ufuk başına uygulanır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir türün son bulgusuna ne kadar güvenebilirsin? <strong>Paleobiyolojide</strong> ardışık bulgular arasındaki boşlukların dağılımı, kayıtta görmediğin son dönemi tahmin etmekte kullanılabilir. Önce korunma şansının zaman boyunca sabit kalıp kalmadığını araştırırsın. Kaya türü değiştiğinde bu varsayım bozulabilir.",
      "<strong>Jeokronolojide</strong> farklı kül katmanlarından alınan minerallerin uranyum–kurşun veya argon–argon yaşları, olayı daha dar bir aralığa yerleştirebilir. Yok oluşun nedeni içinse başka tür kanıta ihtiyaç var. Aynı kesitlerdeki kimyasal izleri, okyanus ve iklim değişimini gösteren kayıtlarla karşılaştır."
    ],
    "topics": [
      "Paleobiyoloji ve örnekleme",
      "Biyostratigrafi ve GSSP",
      "Jeokronoloji ve yaş aralığı",
      "Signor–Lipps düzeltmeleri",
      "Kitlesel yok oluş jeolojisi"
    ]
  },
  "quiz": [
    {
      "question": "Aynı kül bandının hemen altında iki kabuk buldun. Neden aynı yaşta olmayabilirler?",
      "options": [
        "Kül her iki kabuğun yaşını da kesin verir.",
        "Bir kesitte kül gelmeden önce üst tabakalar aşınmış olabilir.",
        "Üstteki kül her zaman kabuktan eskidir."
      ],
      "answer": 1,
      "explanation": "Bir yamaçta eski bir katman açığa çıktıysa genç kül bu eski yüzeyi doğrudan örtmüş olabilir."
    },
    {
      "question": "Her bireyin bağımsız olarak iz bırakma şansı %2. Yüz bireyden en az birini bulma olasılığını nasıl hesaplarsın?",
      "options": [
        "100 × 0,02",
        "0,98¹⁰⁰",
        "1 − 0,98¹⁰⁰"
      ],
      "answer": 2,
      "explanation": "0,98¹⁰⁰ hiçbirini bulamama olasılığıdır. Bunu 1’den çıkar. 100 × 0,02 ise beklenen bulgu sayısını verir."
    },
    {
      "question": "Fosil, 252 ve 248 milyon yıllık iki kül arasında tam ortada. Hız değişmiş olabilir. En güçlü çıkarım nedir?",
      "options": [
        "İlk gömüldüğü yerdeyse yaşı bu iki tarihin arasındadır.",
        "Tam 250 milyon yıl yaşındadır.",
        "Tür 248 milyon yıl önce yok olmuştur."
      ],
      "answer": 0,
      "explanation": "Kalınlığın yarısı sürenin yarısı olmak zorunda değil. Kül yaşları sınır verir. Türün son bireyi hakkında ayrıca kanıt gerekir."
    }
  ],
  "next": [
    {
      "href": "derin-zaman-ve-radyometrik-tarihleme.html",
      "title": "Derin Zaman ve Radyometrik Tarihleme: Kayaçların ve Yaşamın Yaşı",
      "why": "Kül bantlarına yaş verirken hangi mineralin hangi olayı kaydettiğini incele. Farklı radyometrik saatleri karşılaştır."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Bir türün bireyleri arasındaki kalıtsal farkların sıklığı nasıl değişir? Seçilimin ve genetik sürüklenmenin etkilerini karşılaştır."
    },
    {
      "href": "nufus-ekolojisi.html",
      "title": "Nüfus Ekolojisi: Lojistik Büyüme, Kaos, Leslie Matrisi ve Rekabet",
      "why": "Bir türün N bolluğu örnekleme olasılığını belirler; lojistik büyüme ve rekabet aynı N'nin zaman içinde nasıl değiştiğini modellemeye yardım eder."
    },
    {
      "href": "levha-tektonigi.html",
      "title": "Levha Tektoniği: Yayılan Sırtlar, Manyetik Şeritler, Sıcak Noktalar ve İzostazi",
      "why": "Kıta konumları fosil dağılımını ve kutup–ekvator iklimini değiştirir; Permiyen–Triyas ve K–Pg tartışmaları levha ölçeğiyle birleşir."
    }
  ],
  "sources": [
    {
      "title": "Stratigraphy.org · ICS zaman çizelgesi",
      "url": "https://stratigraphy.org/chart/",
      "note": "Çizelgede jeolojik katların sınırlarını, sayısal yaşlarını ve sınır için seçilmiş tip kesit işaretlerini inceleyebilirsin (İngilizce)."
    },
    {
      "title": "USGS · Kül tabakalarıyla yaş aralığı belirleme",
      "url": "https://pubs.usgs.gov/gip/geotime/chart.html",
      "note": "Kesitte, radyometrik yaşı ölçülen kül yatağı ile yalnızca ondan daha yaşlı ya da genç olduğu söylenebilen tortul tabakaları ayırt edebilirsin."
    },
    {
      "title": "USGS · Radyometrik tarihleme özeti",
      "url": "https://pubs.usgs.gov/gip/geotime/radiometric.html",
      "note": "K–Ar ve diğer saatlerin jeolojik yaşlarla bağlantısı (İngilizce)."
    },
    {
      "title": "Wikipedia · Signor–Lipps effect",
      "url": "https://en.wikipedia.org/wiki/Signor%E2%80%93Lipps_effect",
      "note": "1982 makalesi; son görünüş gecikmesi ve kitlesel yok oluş yorumu (İngilizce)."
    },
    {
      "title": "Fosil kaydından yok oluş zamanını kestirmek",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4881338/",
      "note": "Son bulgu ile yok oluş arasındaki süreyi kestirme yöntemlerini ve örnekleme varsayımlarını inceleyen açık erişimli derleme."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir türün son fosili, yaşadığı son günü gösterir mi?",
    "intro": "Bir yamacın alt katmanlarında kıvrımlı kabuklar buluyorsun. Bir çizginin üstünde tek bir kabuk bile yok. Tür o sırada yok olmuş olabilir. Peki üstteki kayaların eksiksiz kaldığını ve aradığın kabukların orada korunabildiğini nasıl anlarsın?",
    "lens": "Son tortu gelmeden önce yüzeye bak. İki koşulda da kabukları aynı yerden başlayarak say. Hangi kesitte üstteki tortunun bir bölümü eksiliyor?",
    "practice": "İki yamacı karşılaştır, sonra örnek sayısını değiştir",
    "takeaway": "En genç fosil, türün o tarihe kadar yaşadığına kanıt sağlar. Sonraki sessizliği yorumlamak için önce kayıp katmanları, sonra fosil bulma olasılığını araştır. Yaşı sınırlayan kül bantlarını ve kullandığın varsayımları ayrı ayrı belirt."
  },
  "moments": {
    "Aşınma yüzeyi": {
      "at": 680,
      "question": "Son tortu gelmeden önce kesikli çizgiyle bugünkü yüzey arasındaki fark neyin eksildiğini gösteriyor?",
      "description": "Alt tabakalarda kabuk izleri var. Aşınan yüzey yer yer kesikli çizginin altına inmiş. Son tortu henüz bu yüzeyi örtmedi."
    },
    "Kesintisiz birikim örneği": {
      "at": 680,
      "question": "Yüzey çizgisinin altında kalan tabakaları öteki kesitle karşılaştır. Bu kesitte aşınma olduğuna dair hangi iz eksik?",
      "description": "Kabuklu alt tabakaların üstündeki tortu yüzeyi sürekliliğini koruyor. Aşınma çukuru görünmüyor. Son tortu henüz gelmedi."
    }
  }
};
