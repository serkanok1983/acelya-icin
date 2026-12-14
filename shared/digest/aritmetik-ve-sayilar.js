window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["aritmetik-ve-sayilar"] = {
  "slug": "aritmetik-ve-sayilar",
  "title": "Aritmetik ve Sayılar: Kuralların Arkasındaki Neden",
  "field": "Matematik",
  "level": "Lise hazırlık",
  "minutes": 40,
  "tagline": "İki kurdeleye aynı damgayı boşluksuz bas. Kalan parça seni en büyük ortak bölene götürsün. Aynı ölçü fikrini kesirlerde ve yüzdelerde sına.",
  "hook": "Bir damga yaptıracaksın. Desen, biri 18 birimlik iki kurdelenin de ucunda tam bitecek. İkinci kurdeleyi biraz uzatırsan daha geniş bir damga kullanabilir misin?",
  "predict": "İki kurdelenin de üzerine boşluksuz sığan en geniş damga kaç birim olur? Daha genişinin sığamayacağını nasıl gösterirsin?",
  "transfer": {
    "prompt": "Bir tiyatroda zil 12 dakikada bir çalıyor, fuayedeki ışık 18 dakikada bir yanıp sönüyor. İkisi saat 19.00’da birlikte işaret verdiyse bir sonraki ortak işaret ne zaman gelir?",
    "answer": "Birlikte geçen süre hem 12’nin hem 18’in katı olmalı. En küçük ortak kat 36 olduğundan üçüncü zil ile ikinci ışık işareti saat 19.36’da çakışır."
  },
  "bigIdea": "İki uzunluğu da tam ölçen bir damga aralarındaki farkı da tam ölçer. Fark kısa kurdeleyi tam ölçmezse da işine yarar. Artanı yeniden ölçü yapıp hiç parça kalmayana kadar devam edebilirsin.",
  "story": [
    "İki kurdelenin başlangıçlarını üst üste getir. Uçları aynı yerde bitmiyor. Bir arkadaşın, “En geniş damganın boyu şu dışarıda kalan parça kadar olmalı” diyor. Elindeki iki kurdelede işe yarıyor. Peki her kurdele çiftinde böyle olacağından nasıl emin olabilirsin?",
    "Uzunlukları 18 ve 10 birim seç. Açıkta kalan 8 birim, kısa kurdeleye bir kez sığıyor ama 2 birim artıyor. Bu kez elinde yeni bir aday var. İki birimle hem 8’i hem 10’u ölçebiliyorsan onları uç uca eklediğinde oluşan 18’i de ölçebilirsin. Öklid algoritmasının adımlarını şimdi hem ileri hem geri izledin.",
    "Bir hesap bazen ölçüye, bazen yazıya dayanır. 205 ile 25 arasındaki farkı düşün. Sıfır, onlar basamağını boş tutar. Bir sayıyı kendisinden çıkardığında ise sıfır doğrudan işlemin sonucudur. Hint matematikçi Brahmagupta, 628 yılında yazdığı eserinde sıfırı bu ikinci anlamıyla ele almış, pozitif ve negatif sayıları varlık ve borç üzerinden anlatmıştı.",
    "El-Hârizmî’nin Hint rakamlarıyla hesabı anlatan eserinin Latince çevirisinde adı Algoritmi biçiminde geçer. Bugün kullandığımız “algoritma” sözcüğünün kökeni bu ada uzanır. Pisalı Fibonacci de 1202 tarihli <em>Liber abaci</em> adlı kitabında tüccarların karşılaştığı fiyat ve para birimi sorularına yer verdi. Bir bedeli başka bir parayla yazmak, kurdeledeki ölçüyü değiştirmeye benzer. Sayı değişirken ölçtüğün büyüklüğü nasıl koruduğunu açıklaman gerekir."
  ],
  "core": [
    {
      "heading": "Her sayıya bir yer bul",
      "body": "Doğal sayılarla kaç damga bastığını sayabilirsin. 3’ten 5 çıkarınca sayı doğrusunda sıfırın soluna geçer, −2’ye ulaşırsın. Negatif sayıları da katarak <strong>tam sayıları</strong> elde ederiz. Üç birimi ikiye bölünce 3/2 bulursun. İki tam sayının oranı olarak yazılabilen sayılar <strong>rasyoneldir</strong>. Payda sıfır olamaz. Kenarı 1 olan karenin köşegenini doğruya taşı. Bu uzunluğun karşılığı √2. Yeri belli ama onu tam veren bir kesir yok. √2 ve π gibi irrasyonel sayılarla rasyonel sayılar birlikte <strong>gerçel sayıları</strong> oluşturur.",
      "formula": "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ",
      "formulaNote": "√2 rasyonel olsaydı bir p/q için p² = 2q² olurdu; sayfa bu eşitliğin denediğiniz hiçbir kesirde tutmadığını gösterir, her kesir için geçerli olduğunun ispatı ise ispat yöntemleri dersinin konusudur."
    },
    {
      "heading": "Eksiyle eksiyi çarpmak ve bir ifadeyi okumak",
      "body": "−3 ile 4’ü çarpınca −12 bulursun. Peki −3 ile −4’ün çarpımı ne olmalı? 4 ile −4’ün toplamı sıfır. Dağılma özelliği gereği (−3) × (4 + (−4)) = −12 + (−3) × (−4) de sıfır olmalı. Bunun için son çarpımın 12 etmesi gerekir. Bir de −3² ile (−3)²’yi oku. İlkinde üs yalnız 3’e, ikincisinde parantez içindeki sayının tamamına uygulanır. Burada sonuçları ayıran, yazıyı okuma sırası. Parantez ve üslerden sonra çarpma ve bölmeyi, en son toplama ve çıkarmayı kendi içlerinde soldan sağa yaparız.",
      "formula": "(−a)·(−b) = ab  ·  −3² = −(3²) = −9",
      "formulaNote": "Sayfadaki desen tablosu aynı şeyi sayılarla gösterir: −3 × 3, −3 × 2, … satırlarında sonuç her adımda +3 artar ve desen sıfırın öbür yanında da sürer."
    },
    {
      "heading": "Ölçüyü mü, buluşma anını mı arıyorsun?",
      "body": "<strong>En büyük ortak bölen</strong> iki pozitif tam sayıyı da kalansız bölen en büyük sayıdır. 18 = 2 × 3² ve 12 = 2² × 3. Ortak olarak birer tane 2 ve 3 seçebilirsin. EBOB böylece 6 olur. En küçük ortak kat içinse iki sayının da asal çarpanlarını eksiksiz taşıyan en küçük pozitif sayıyı ara. İki tane 2 ve iki tane 3 gerekir. EKOK = 2² × 3² = 36. Buradaki seçimleri güvenle yapabilmemiz <strong>aritmetiğin temel teoremine</strong> dayanır. Birden büyük her doğal sayının asal çarpanları, sıraları dışında tek türlü belirlenir.",
      "formula": "n = p₁<sup>e₁</sup> · p₂<sup>e₂</sup> ⋯  ⇒  bölen sayısı = (e₁ + 1)(e₂ + 1)⋯",
      "formulaNote": "360 = 2³ × 3² × 5. Bir bölen oluştururken 2’nin üssünü 0 ile 3 arasında dört, 3’ün üssünü üç, 5’inkini iki farklı yolla seçebilirsin. Toplam 4 × 3 × 2 = 24 pozitif bölen var."
    },
    {
      "heading": "Kesir toplarken ölçüyü eşitle",
      "body": "Aynı bütünün yarısı ile üçte birini toplamak için kurdelede yaptığını tekrarla. İkisine de sığan en büyük parçayı bul. Altıda bir böyle bir parça. Yarımda üç tane, üçte birde iki tane var. Toplam 5/6 eder. Çarpmadaysa bir parçanın içinden yeni bir pay alırsın. 3/4’ün 2/3’ü bir bütünün yarısıdır. Bölmede ölçüyü sorarsın. 3/4’ün içine altı tane 1/8 sığar. Böldüğün sayının tersini neden kullandığını da sonucu bölenle çarparak kontrol edebilirsin.",
      "formula": "a/b + c/d = (ad + cb)/bd  ·  a/b ÷ c/d = a/b × d/c",
      "formulaNote": "1'den küçük bir sayıya bölmek büyütür (3/4 ÷ 1/3 = 9/4), 1'den küçük bir sayıyla çarpmak küçültür (2/3 × 3/4 = 1/2)."
    },
    {
      "heading": "Bir kalan yeniden karşına çıkarsa",
      "body": "Uzun bölmede q pozitifse her kalan 0 ile q − 1 arasında. Sıfıra gelirsen durursun. Gelmezsen bir süre sonra aynı kalanla karşılaşırsın. O noktadan sonra aynı rakamları aynı sırayla yazarsın. Sadeleşmiş paydanın asal çarpanları yalnız 2 ve 5 ise kesri paydası 10’un bir kuvveti olacak şekilde genişletebilirsin. Örneğin 3/8 = 375/1000. Paydada 7 varsa bu yol işlemez. 1/7’nin 142857 dizisi tekrar eder. Bir oranı yüzde olarak yazarken paydasını 100 alırsın. Birbirini izleyen iki yüzde değişiminde ise ikinci oranın hangi bütüne uygulandığını ayrıca belirle.",
      "formula": "%r artış: × (1 + r/100)  ·  1,2 × 0,8 = 0,96",
      "formulaNote": "İki yüzdenin farkı yüzde puanla söylenir: %10'dan %12'ye çıkış +2 yüzde puandır, oransal olarak ise +%20'lik bir artıştır."
    }
  ],
  "lab": {
    "intro": "Kurdeleleri <strong>Bölünebilme, EBOB, EKOK</strong> bölümünde yeniden kur. İki sayı kutusunun altında <strong>18 ve 12</strong> ile <strong>18 ve 15</strong> hazır. Sonra <strong>18 ve 10</strong> çiftini dene. İlk farkın tek başına yetmediğini hangi bölme adımında fark ettin? Öklid karelerinin yanında katlar şeridini de oku.",
    "experiments": [
      {
        "title": "Köşegene ne kadar yaklaştın?",
        "predict": "Bir kesir √2’ye çok yakınsa tam eşit olup olmadığını nasıl sınarsın?",
        "do": "Sayılar ve işlemler bölümünde √2’ye yaklaş. Bir kesir dene bölümünde 99/70, 577/408 ve 1414/1000’i seç. p² ile 2q²’yi karşılaştır.",
        "observe": "99² = 9.801, iki kez 70² = 9.800. İkinci kesirde de tam sayıların farkı 1 ama iki kare arasındaki bu farkı çok daha büyük bir q²’ye bölüyorsun. 1414² − 2 × 1000² ise −604.",
        "explain": "Bir kesrin karesiyle 2 arasındaki fark (p² − 2q²)/q² olur. Payı sıfırsa tam eşitlik vardır. Bu üç kesrin hiçbirinde sıfır çıkmadı. Her olası kesri elemek için ayrıca kanıt gerekir.",
        "id": "deney-2-ye-yakinlasmak"
      },
      {
        "title": "Bir parantez iki cevabı ayırır",
        "predict": "−3² ile (−3)²’yi topladığında 18 mi, sıfır mı bulursun?",
        "do": "İşlem önceliği bölümünde −3² + (−3)² ifadesini seç. Sonra 48 ÷ 2(9 + 3) düğmesine bas. İkinci işlemi parantezlerle iki şekilde yaz.",
        "observe": "İlk toplam −9 + 9 = 0. İkinci örnekte sayfa (48 ÷ 2) × (9 + 3) ifadesini okuyup 288 bulur. 48 ÷ (2 × (9 + 3)) ise 2 eder.",
        "explain": "Üs işaretinin hangi sayıya ait olduğunu parantez gösterir. Bölme çizgisinin sağına yazacağın çarpımı da bütünüyle paranteze alırsan okuyanın hangi işlemi yapacağını açıkça belirtirsin.",
        "id": "deney-ayni-ifade-iki-ayri-sayi"
      },
      {
        "title": "Yarımı ve üçte biri aynı parçayla ölç",
        "predict": "1/2 ile 1/3’ü topladığında neden 2/5 bulamazsın?",
        "do": "Kesirler bölümündeki iki şeridi altıda birlik parçalara ayırarak oku. Ardından 3/4 ÷ 1/8 ve 3/4 ÷ 1/3 örneklerini karşılaştır.",
        "observe": "Yarım üç parça, üçte bir iki parça. Beş parça toplam 5/6 eder. 3/4’e altı tane 1/8 sığar. Ölçü olarak 1/3 kullanırsan iki tam ölçüden sonra bu ölçünün dörtte biri kadar yer kalır.",
        "explain": "İki pozitif sayıyı toplayınca ikisinden de büyük bir sayı bulmalısın. 2/5 ise 1/2’den bile küçük. Bölmede iki tam ölçüden sonra kalan 1/12’yi, 1/3 ile karşılaştırdığında 1/4 bulursun.",
        "id": "deney-kesirleri-parca-parca-saymak"
      },
      {
        "title": "İkinci yüzde hangi bütünün payı?",
        "predict": "200 liralık bir ürüne önce %20 zam, sonra %20 indirim yapılırsa başlangıca dönülür mü?",
        "do": "Yüzde bölümünde iki değişimi sırayla uygula. Artan ve azalan lira tutarlarını ayrı ayrı yaz. Ardından önceki oran 10, sonraki 12 iken yüzde puan kartına bak.",
        "observe": "İlk değişim 40 lira ekliyor. İkincisi 240 liranın %20’sini, yani 48 lirayı çıkarıyor. Son fiyat 192 lira. %10’dan %12’ye çıkış ise 2 yüzde puanlık fark.",
        "explain": "İki değişimin çarpanı 1,2 × 0,8 = 0,96. Net düşüş %4. Orandaki 2 yüzde puanlık artışı ilk oran olan 10’a bölersen bu kez göreli artışı %20 bulursun.",
        "id": "deney-20-zam-20-indirim"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir kesir, 96 farklı kalan",
      "body": "Ondalık bölümünde 1/97’yi aç. Sıfır dışında en çok 96 farklı kalan olabilir. Bu bölmede hepsi sırayla karşına çıkar. İlk kalan tekrar ettiğinde 96 basamaklık bir devir tamamlanmıştır."
    },
    {
      "title": "Ekrandaki son 4 nereden geldi?",
      "body": "Tarayıcıda 0,1 + 0,2 işleminin sonucu 0,30000000000000004 görünebilir. İkili sayı düzeninde 1/10’un açılımı sonsuza dek sürer. Sınırlı basamakla tuttuğun yaklaşık sayılardan gelen hata toplamda görünür olur. Kesirlerle hesaplarsan 1/10 + 2/10 tam olarak 3/10 eder."
    },
    {
      "title": "Neredeyse √2: 577/408",
      "body": "577² = 332 929 ve 2 × 408² = 332 928: fark yalnız 1. Bu yüzden 577/408, √2'den 0,00000212 kadar uzaktadır; paydası 408'den küçük hiçbir kesir bu kadar yaklaşamaz. Ama fark 0'a hiçbir zaman inmez. 3/2, 7/5, 17/12, 41/29, 99/70 aynı ailenin önceki üyeleridir: her birinde p² − 2q² ya +1 ya da −1'dir."
    }
  ],
  "worked": {
    "title": "Aynı iki sayıdan iki ayrı cevap",
    "prompt": "84 cm × 60 cm boyutlarındaki tezgâha eş kare karolar döşeyeceksin. Kesmeden döşeyebileceğin en büyük karonun kenarını bul. Tezgâhın üzerindeki iki ışık da 84 ve 60 saniyede bir yanıyor. Bu kez 84 ile 60 için hangi ortak özelliği ararsın?",
    "steps": [
      "Kısa kenarı uzun kenardan çıkar. 84 − 60 = 24. Bu ilk fark 60’ı tam bölmüyor. 60 = 2 × 24 + 12 ve 24 = 2 × 12. Son pozitif kalan 12 iki kenarı da tam ölçer.",
      "84 ÷ 12 = 7 ve 60 ÷ 12 = 5. Beş sırada yedişer karodan toplam 35 karo gerekiyor. Sağlaması 35 × 12² = 5.040 cm².",
      "Şimdi birlikte yanan ışıkların bir sonraki buluşmasını ara. İki aralığın da tam katı olan en kısa süre EKOK’tur. 84 × 60 ÷ 12 = 420 saniye.",
      "420’yi önce 84’e, sonra 60’a böl. Beş ve yedi tam aralık geçti. Katlar şeridinde ilk ortak işareti bul."
    ],
    "result": "Karo kenarı 12 cm, ortak bekleme süresi 7 dakika. İlkinde her iki büyüklüğün içine sığan en uzun parçayı buldun. İkincisinde iki büyüklüğün de sığdığı en kısa süreyi aradın."
  },
  "misconceptions": [
    {
      "myth": "0,999… 1'e çok yakındır ama 1'den biraz küçüktür.",
      "truth": "0,999… yazımı 0,9; 0,99; 0,999 … dizisinin yaklaştığı sayıyı anlatır ve o sayı 1'dir. n tane 9'un 1'e uzaklığı 10⁻ⁿ'dir; 1 ile 0,999… arasındaki fark her n için 10⁻ⁿ'den küçük ya da eşit, negatif olmayan bir sayı olmalıdır ve böyle tek sayı 0'dır. Sayfada n kaydırıcısı 12'de \"0,000000000001 = 10⁻¹²\" gösterir; 10x − x yöntemi de doğrudan 1 verir."
    },
    {
      "myth": "Ondalık kısmı uzun olan sayı daha büyüktür: 0,45 > 0,5.",
      "truth": "Ondalıklar basamak basamak karşılaştırılır, basamak sayısıyla değil. 0,5 = 0,50 yazılınca 50 yüzde birin 45 yüzde birden fazla olduğu görülür. \"45 > 5\" karşılaştırması farklı birimleri (yüzde birleri ve onda birleri) karıştırır; alıştırma sekmesindeki hata kartlarından biri tam olarak bu adımı işaretler."
    },
    {
      "myth": "Bölmek her zaman küçültür, çarpmak her zaman büyütür.",
      "truth": "Bu yalnız 1'den büyük sayılar için doğrudur. 3/4 ÷ 1/8 = 6: 3/4'ün içine altı tane 1/8 sığar. 2/3 × 3/4 = 1/2: bir şeyin 3/4'ünü almak onu küçültür. Bölmek \"kaç tane sığar\", çarpmak \"kaç katı\" sorusudur; bölen ya da çarpan 1'den küçükse sonuç beklenenin tersine gider."
    },
    {
      "myth": "Faiz %10'dan %12'ye çıktıysa \"%2 arttı\" denir.",
      "truth": "İki oranın farkı 2 <strong>yüzde puandır</strong>. Oranın kendisi ise 10'dan 12'ye çıkarak 2/10 = %20 artmıştır. \"%2 arttı\" demek yanlıştır, çünkü 10'un %2'si yalnız 0,2'dir. Sayfadaki kaydırıcıları %40 ve %44'e getirin: +4 yüzde puan, oransal olarak +%10."
    }
  ],
  "glossary": [
    {
      "term": "Rasyonel sayı",
      "definition": "p ve q tam sayı, q ≠ 0 olmak üzere p/q biçiminde yazılabilen sayı; ondalık açılımı ya sonludur ya da devirlidir."
    },
    {
      "term": "İrrasyonel sayı",
      "definition": "Hiçbir p/q kesrine eşit olmayan gerçel sayı; ondalık açılımı ne biter ne de bir desenle tekrar eder (√2, π)."
    },
    {
      "term": "Asal sayı",
      "definition": "1'den büyük olup yalnız 1'e ve kendisine bölünen doğal sayı; 2, 3, 5, 7, 11, … ."
    },
    {
      "term": "EBOB",
      "definition": "En büyük ortak bölen: iki ya da daha çok sayının hepsini kalansız bölen en büyük doğal sayı."
    },
    {
      "term": "EKOK",
      "definition": "En küçük ortak kat: verilen sayıların hepsinin katı olan en küçük pozitif doğal sayı; iki sayı için EBOB × EKOK = a × b."
    },
    {
      "term": "Payda",
      "definition": "Bir kesirde bütünün kaç eşit parçaya bölündüğünü gösteren, çizginin altındaki sayı; üstteki sayı paydır ve kaç parça alındığını söyler."
    },
    {
      "term": "Devirli ondalık",
      "definition": "Virgülden sonra belli bir rakam bloğunun sonsuza dek aynı sırayla tekrar ettiği ondalık yazılış; tekrar eden blok parantezle gösterilir: 0,1(6) = 0,1666… ."
    },
    {
      "term": "Yüzde puan",
      "definition": "İki yüzde arasındaki farkın birimi: %10'dan %12'ye çıkış 2 yüzde puanlık, ama oransal olarak %20'lik bir artıştır."
    }
  ],
  "bridge": {
    "heading": "Bundan sonra ve üniversitede",
    "body": [
      "Bu sayfa Öğrenme Yolları'ndaki Uygulamalı Matematik dizisinin ilk adımıdır. Sıradaki iki ders <a href=\"cebirin-temelleri.html\">Cebirin Temelleri</a> ve <a href=\"us-ve-logaritma.html\">Üstel Fonksiyon ve Logaritma</a>. Cebirde buradaki her kural (dağılma, ters çevirip çarpma, işaret kuralları) harflerle yazılır ve bilinmeyeni bulmanın aracına dönüşür; ardışık yüzdeler ise bileşik faize, 10'un kuvvetleri logaritmaya götürür.",
      "Üniversitede bu konular kaybolmaz, derinleşir. Analiz I'in ilk haftaları gerçel sayıları aksiyomlarla kurar ve 0,999… = 1 gibi sonuçları limitle kanıtlar; Arşimet özelliği orada adıyla karşınıza çıkar. Sayılar kuramı Öklid algoritmasından ve aritmetiğin temel teoreminden başlar; devir uzunluğunun \"10'un payda modundaki mertebesi\" olması da modüler aritmetiğin ilk örneklerindendir. Soyut cebir kesirleri tam sayı çiftlerinden kurar, sayısal analiz kayan noktalı sayıların yuvarlama hatalarıyla uğraşır. İktisat, istatistik ve tıp ise oran, yüzde ve yüzde puan dilini her gün kullanır."
    ],
    "topics": [
      "Analiz I: gerçel sayılar ve limit",
      "Sayılar kuramı",
      "Modüler aritmetik",
      "Soyut cebir: kesirlerin kuruluşu",
      "Sayısal analiz: kayan nokta",
      "Oran ve yüzde dili (istatistik, iktisat)"
    ]
  },
  "quiz": [
    {
      "question": "Bir oyunda puanının yarısını kaybettin. Kalan puanın yüzde kaç artarsa başlangıçtaki puanına dönersin?",
      "options": [
        "%50",
        "%75",
        "%100",
        "%150"
      ],
      "answer": 2,
      "explanation": "100 puanın 50’ye indiğini düşün. Yeniden 100’e ulaşmak için elindeki 50 kadar daha puan eklemen gerekir. Bu, kalan puanın %100’üdür."
    },
    {
      "question": "Aşağıdaki kesirlerden hangisinin ondalık açılımı sonludur (devirli değildir)?",
      "options": [
        "1/6",
        "5/12",
        "7/40",
        "2/7"
      ],
      "answer": 2,
      "explanation": "Sade bir kesrin ondalığı, paydasında 2 ve 5'ten başka asal yoksa sonludur. 40 = 2³ × 5 olduğundan 7/40 = 0,175. 6 ve 12'nin paydasında 3, 7'nin paydasında 7 vardır: 1/6 = 0,1(6), 5/12 = 0,41(6), 2/7 = 0,(285714). Neden? 10 = 2 × 5; ancak bu asallardan oluşan bir payda 10'un bir kuvvetine genişletilebilir."
    },
    {
      "question": "144 = 2⁴ × 3² sayısının kaç pozitif böleni vardır?",
      "options": [
        "6 bölen",
        "8 bölen",
        "12 bölen",
        "15 bölen"
      ],
      "answer": 3,
      "explanation": "Bir bölen 2'yi 0'dan 4'e kadar (5 seçenek), 3'ü 0'dan 2'ye kadar (3 seçenek) kullanabilir; seçimler bağımsız olduğundan 5 × 3 = 15 bölen vardır: 1, 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36, 48, 72, 144. 02 sekmesine 144 yazarsanız formülle ve tek tek sayarak bulunan değerin ikisi de 15 çıkar."
    }
  ],
  "next": [
    {
      "href": "pisagor.html",
      "title": "Pisagor Teoremi: Kanıtlar, Üçlüler ve Eğri Yüzey",
      "why": "Kenarı 1 olan karenin köşegeninin neden √2 olduğunu ve teoremin farklı kanıtlarını görürsünüz; Öklid formülüyle tam sayı üçlüleri aramak, buradaki çarpan ve EBOB düşüncesini sürdürür."
    },
    {
      "href": "asal-rsa.html",
      "title": "Asal Sayılar ve RSA: Elekten Şifreye",
      "why": "Asalları elekle bulmaktan modüler aritmetiğe ve RSA şifrelemesine uzanır: aritmetiğin temel teoreminin ve EBOB'un bugün internet güvenliğinde nasıl iş gördüğünü gösterir."
    },
    {
      "href": "kombinatorik-ve-sayma.html",
      "title": "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan",
      "why": "Bölen sayısı formülünün arkasındaki çarpım kuralını genelleştirir; permütasyon, kombinasyon, güvercin yuvası ve içerme–dışlama ile saymayı bir yönteme dönüştürür."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz: Kök Bulma, Kayan Nokta, Sayısal Türev ve İntegral",
      "why": "0,1 + 0,2'nin neden tam 0,3 çıkmadığını bir double'ın 64 biti ve makine epsilonu üzerinden açıklar; bilgisayarda ondalık hesabın sınırlarını gösterir."
    }
  ],
  "sources": [
    {
      "title": "MacTutor: Brahmagupta",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/",
      "note": "628 tarihli Brahmasphutasiddhanta; sıfırın tanımı, \"varlık\" ve \"borç\" ile işaret kuralları, 0 ÷ 0 hatası."
    },
    {
      "title": "MacTutor: Al-Khwarizmi",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/",
      "note": "Hint rakamları üzerine kitabının Latince çevirisi Algoritmi de numero Indorum, \"algoritma\" sözcüğü ve sıfırın yer tutucu olarak kullanımı."
    },
    {
      "title": "MacTutor: Fibonacci",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/",
      "note": "Bugia'daki eğitim, 1202'de yayımlanan Liber abaci ve tüccarlara yönelik problemleri."
    },
    {
      "title": "Wikipedia: Simon Stevin",
      "url": "https://en.wikipedia.org/wiki/Simon_Stevin",
      "note": "1585 tarihli De Thiende, el-Uklîdisî'nin 952'deki öncülüğü ve ondalık noktasının Pitiscus'a atfedilmesi."
    },
    {
      "title": "Wikipedia: Percent sign",
      "url": "https://en.wikipedia.org/wiki/Percent_sign",
      "note": "Yüzde işaretinin per cento kısaltmasından ve halkalı \"pc\" yazımından evrilmesi."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "12 birim": {
      "at": 650,
      "question": "Alttaki iki baskıya bakarak üste bir desen daha sığacağını nasıl anlarsın?",
      "description": "12 birimlik kurdele iki altılık baskıyla doldu. Üst kurdele alttakinden tam bir baskı boyu daha uzun."
    },
    "15 birim": {
      "at": 650,
      "question": "Beş baskıdan oluşan alt sıra sana üstteki boş uç hakkında ne söylüyor?",
      "description": "Altta beş tam desen var. Üstteki fazlalık bir desenin genişliği kadar, yani üç birim."
    }
  }
};
