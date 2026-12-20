window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["aritmetik-ve-sayilar"] = {
  "slug": "aritmetik-ve-sayilar",
  "title": "Aritmetik ve Sayılar: Kuralların Arkasındaki Neden",
  "field": "Matematik",
  "level": "Lise hazırlık",
  "minutes": 40,
  "tagline": "İki kurdeleye aynı damgayı boşluksuz bas. Kalan parça seni en büyük ortak bölene götürsün. Aynı ölçü fikrini kesirlerde ve yüzdelerde sına.",
  "hook": "Daha uzun bir kurdele nasıl daha dar bir damga gerektirebilir? 18 ve 12 santimetrelik iki kurdeleye aynı deseni basıyorsun. 6 santimetrelik desen uzun kurdeleye üç, kısa kurdeleye iki kez tam sığıyor. Şimdi kısa kurdeleyi 15 santimetreye uzat. Yarım desen ve boşluk kalmasın. Hangi damgayı seçersin?",
  "predict": "Seçtiğin iki uzunluk için en geniş damga kaç birim olur? İki kurdeledeki toplam baskı sayısını nasıl bulursun?",
  "transfer": {
    "prompt": "Festival için 20 sarı ve 12 mor feneri hiç artırmadan birbirinin aynı demetlere ayır. Her demette iki renk de olacak. En çok kaç demet elde edersin? Bir demetin içeriğini ve neden bir demet daha yapamadığını açıkla.",
    "answer": "Demet sayısı hem 20’yi hem 12’yi tam bölmeli. Farkları 8, 12’yi 8’e böldüğünde kalan 4. Ortak bölen 4’ü de bölmelidir. Dört demet yapılabilir ve her birinde beş sarı ile üç mor fener olur. Daha büyük bir ortak bölen 4’ü ölçemez."
  },
  "bigIdea": "İki kurdeleyi tam dolduran bir damga, aralarındaki <strong>farkı</strong> da tam doldurur. Kısa kurdeledeki desenleri uzun kurdeledeki eşleriyle kapat. Uzun uçta geriye yine tam desenler kalır. Şimdi farkın kendisini damga olarak dene.",
  "story": [
    "İki kurdelenin başlangıçlarını üst üste getir. Uçları aynı yerde bitmiyor. Bir arkadaşın, “En geniş damganın boyu şu dışarıda kalan parça kadar olmalı” diyor. Elindeki iki kurdelede işe yarıyor. Peki her kurdele çiftinde böyle olacağından nasıl emin olabilirsin?",
    "Uzunlukları 18 ve 10 birim seç. Açıkta kalan 8 birim, kısa kurdeleye bir kez sığıyor ama 2 birim artıyor. Bu kez elinde yeni bir aday var. İki birimle hem 8’i hem 10’u ölçebiliyorsan onları uç uca eklediğinde oluşan 18’i de ölçebilirsin. Öklid algoritmasının adımlarını şimdi hem ileri hem geri izledin.",
    "Bir hesap bazen ölçüye, bazen yazıya dayanır. 205 ile 25 arasındaki farkı düşün. Sıfır, onlar basamağını boş tutar. Bir sayıyı kendisinden çıkardığında ise sıfır doğrudan işlemin sonucudur. Hint matematikçi Brahmagupta, 628 yılında yazdığı eserinde sıfırı bu ikinci anlamıyla ele almış, pozitif ve negatif sayıları varlık ve borç üzerinden anlatmıştı.",
    "El-Hârizmî’nin Hint rakamlarıyla hesabı anlatan eserinin Latince çevirisinde adı Algoritmi biçiminde geçer. Bugün kullandığımız “algoritma” sözcüğünün kökeni bu ada uzanır. Pisalı Fibonacci de 1202 tarihli <em>Liber abaci</em> adlı kitabında tüccarların karşılaştığı fiyat ve para birimi sorularına yer verdi. Bir bedeli başka bir parayla yazmak, kurdeledeki ölçüyü değiştirmeye benzer. Sayı değişirken ölçtüğün büyüklüğü nasıl koruduğunu açıklaman gerekir."
  ],
  "core": [
    {
      "heading": "Kalan parçayı yeniden kullan",
      "body": "18 ve 10 birimi karşılaştır. Fark 8 birim. Ama 10 birime bir kez 8 sığdırınca 2 artar. İkisini de ölçen damga bu 2 birimi de ölçmeli. 2 hem 18’i hem 10’u böler. Daha genişi 2’yi ölçemez. Böylece <strong>en büyük ortak böleni</strong>, kısaca EBOB’u buldun.",
      "more": "Her adımda aynı adaylar mı kalır?",
      "further": [
        "Bir damga 18 ve 10’u ölçüyorsa 18 − 10 = 8’i de ölçer. Tersine, 10 ve 8’i ölçüyorsa toplamları olan 18’i de ölçer. Çifti değiştirirken tek bir ortak bölen bile kazanmadın ya da kaybetmedin.",
        "Aynı çıkarma işlemini defalarca yapmak yerine bölmeden kalanı alabilirsin. Örneğin 38’den üç kez 10 çıkınca 8 kalır. Ortak bölenler yine 10 ve 8’in ortak bölenleridir. Öklid algoritmasında kalanlar küçüldükçe sonunda sıfıra ulaşırsın. Son pozitif kalan ya da ilk bölme kalansızsa ilk bölen aradığın ölçüdür."
      ]
    },
    {
      "heading": "Aynı noktaya ne zaman varırlar?",
      "body": "Biri 12, öteki 18 birimlik adımlarla ilerleyen iki işaretçi düşün. İlki 12, 24, 36 noktalarına, diğeri 18 ve 36’ya iz bırakır. Başlangıçtan sonraki ilk ortak iz 36’dadır. Bu kez aradığın sayı iki uzunluğun <strong>en küçük ortak katı</strong>, yani EKOK’tur.",
      "more": "Asal çarpanlar ölçüyü nasıl verir?",
      "further": [
        "Birden büyük her doğal sayı asal çarpanlarının çarpımı olarak yazılır. Sıra dışında bu ayrışım tektir. 12 = 2² × 3 ve 18 = 2 × 3² için ortak çarpanlar bir tane 2 ve bir tane 3. Ortak bölenin en büyüğü 6’dır. Ortak kat ise her iki sayıyı da taşımalı. İki tane 2 ve iki tane 3 alınca 36’yı bulursun.",
        "Her asalın üslerinden küçüğü EBOB’a, büyüğü EKOK’a gider. İkisini çarptığında üslerin toplamı ilk iki sayıdaki toplamla aynıdır. Bu yüzden pozitif tam sayılar için EBOB ile EKOK’un çarpımı iki sayının çarpımına eşittir.",
        "Bölen sayısını da bulabilirsin. 360 = 2³ × 3² × 5 için 2’nin üssünü 0, 1, 2, 3 arasından, 3’ün üssünü 0, 1, 2 arasından, 5’in üssünü 0 veya 1 arasından seç. Böylece 4 × 3 × 2 = 24 pozitif bölen elde edersin."
      ]
    },
    {
      "heading": "Yarım ile üçte biri toplamak",
      "body": "Yarım metreyle üçte bir metreyi toplarken iki parçayı da aynı birimle say. 2 ile 3’ün en küçük ortak katı 6. Metreyi altı eş parçaya bölersen yarım metre üç parça, üçte bir metre iki parça eder. Toplam uzunluk 5/6 metredir.",
      "more": "Bir kesri başka bir kesirle ölç",
      "further": [
        "3/4’ün içinde altı tane 1/8 var. 3/4 ÷ 1/8 = 6. Bir parçanın kaç kez sığdığını bulmak, o parçanın tersini kullanmayı açıklar. Her payı sekizle çarparsan birim artık sekizde birdir.",
        "Bölmede ölçü olarak aldığın sayı sıfır olamaz. 3/4’ü sıfır uzunluğundaki parçalarla kaplayamazsın. Pozitif bir sayıyı 0 ile 1 arasındaki bir kesre böldüğünde sonuç başlangıçtan büyük olur. Örneğin 3/4 ÷ 1/3 = 9/4."
      ]
    },
    {
      "heading": "Yüzde hangi bütüne ait?",
      "body": "100 santimetrelik kurdeleyi %20 uzatıp ardından %20 kısalt. Önce 20 santimetre ekledin. Sonra 120’nin beşte birini, yani 24 santimetreyi kestin. Sonuç 96 santimetre. İkinci değişimde ölçtüğün bütün büyümüştü.",
      "more": "Ondalık yazım neden bazen bitmez?",
      "further": [
        "Yüzde 20, 20/100 = 1/5 = 0,2 demektir. Sadeleşmiş payda yalnız 2 ve 5 asal çarpanlarını içeriyorsa paydası 10’un bir kuvveti olan eşdeğer bir kesir yazabilirsin. 3/8 = 375/1000 = 0,375. Paydada başka bir asal kalırsa ondalık yazım bitmez.",
        "Uzun bölmede pozitif payda q için kalan, 0 ile q − 1 arasında bir tam sayıdır. Sıfıra ulaşmazsan aynı kalanı yeniden görürsün. O andan sonra aynı rakamlar tekrarlanır. Örneğin 1/7’de 142857 dizisi yinelenir.",
        "Bir oranın %10’dan %12’ye yükselmesi 2 yüzde puanlık farktır. Artışı ilk değere bölersen göreli değişimi 2/10 = %20 bulursun."
      ]
    },
    {
      "heading": "Her boy bir kesirle yazılır mı?",
      "body": "3 birimi ikiye bölünce 3/2 birim bulursun. İki tam sayının oranıyla yazılabilen böyle sayılar <strong>rasyoneldir</strong>. Payda sıfır olamaz. Kenarı 1 olan karenin köşegeni √2 birimdir. Sayı doğrusunda bir yeri var, ama hiçbir kesir bu uzunluğu tam vermez.",
      "more": "Sayı doğrusunun iki yanı ve işlem sırası",
      "further": [
        "Sıfırdan başlayıp sağa doğru birer birim ilerlersen 0, 1, 2, 3… doğal sayılarını bulursun. Sola da ilerleyip negatifleri eklediğinde tam sayıları elde edersin. Rasyonel sayılarla √2 ve π gibi irrasyonel sayılar birlikte gerçel sayıları oluşturur. √2 bir p/q kesrine eşit olsaydı p² = 2q² olurdu. Örneklerde bu eşitliği bulamamak tek başına ispat sayılmaz.",
        "Bir işlemde önce parantezleri ve üsleri, ardından çarpma ve bölmeleri, son olarak toplama ve çıkarmaları oku. Aynı düzeydeki dört işlemden önce soldakini yap. −3² yazısında üs yalnız 3’e uygulanır, sonuç −9. (−3)² yazarsan sayı −3’tür, sonuç 9.",
        "Eksiyle eksinin çarpımını dağılma özelliğiyle denetleyebilirsin. (−3) × (4 + (−4)) sıfırdır. Çarpımı açınca −12 + (−3) × (−4) elde edersin. Toplamın sıfır olması için son çarpım 12 etmelidir."
      ]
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
    "title": "Karo döşeyen ustayla ışıkçının ortak hesabı",
    "prompt": "24 × 18 santimetrelik bir panoyu eş karelerle kapla. Karelerin kenarları panonun kenarlarına paralel olsun. Kesmeden kullanabileceğin en büyük karenin kenarı kaç santimetredir? Pano üzerindeki iki ışık 24 ve 18 saniyede bir yanıyor. Birlikte yandıktan kaç saniye sonra yine birlikte yanarlar?",
    "steps": [
      "Panonun iki kenarının farkı 24 − 18 = 6 santimetre. Her iki kenarı da ölçen kare bu farkı da ölçmek zorunda.",
      "6 santimetreyi dene. Uzun kenara 4, kısa kenara 3 kare sığıyor. 4 × 3 = 12 kare yeter. Daha büyük bir kare farkı tam ölçemez.",
      "Işıkların aralıklarını say. İlk ışık 24, 48 ve 72. saniyelerde, ikincisi 18, 36, 54 ve 72. saniyelerde yanar. İlk ortak sayı 72.",
      "Birimleri kontrol et. 6 santimetre bir kenar uzunluğu, 72 saniye iki ortak işaret arasında geçen süredir."
    ],
    "result": "Panonun kenarlarını 6’ya böldün. Işıklarda bunun tersini yapıp 72’yi 24’e ve 18’e böldün. İlkinde ortak bir birim, ikincisinde iki düzenin de tekrarlandığı en kısa süre gerekiyordu."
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
      "definition": "Pozitif tam sayıların hepsini kalansız bölen en büyük pozitif sayı. 12 ve 18 için EBOB 6’dır."
    },
    {
      "term": "EKOK",
      "definition": "Pozitif tam sayıların hepsinin katı olan en küçük pozitif sayı. 12 ve 18 için EKOK 36’dır."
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
      "question": "Hangi kesri virgülden sonra sonlu sayıda basamakla tam olarak yazabilirsin?",
      "options": [
        "1/6",
        "5/12",
        "7/40",
        "2/7"
      ],
      "answer": 2,
      "explanation": "40 = 2³ × 5. Kesri 25 ile genişletince 7/40 = 175/1000 = 0,175 olur. Diğer kesirler sade hâldeler ve paydalarında 3 ya da 7 bulunuyor. Bu paydaları bir tam sayıyla çarparak 10’un bir kuvvetine ulaşamazsın."
    },
    {
      "question": "Üçgen bayraklar 8, yuvarlak bayraklar 12 metrede bir asılıyor. Başlangıçta iki tür bir arada. Sonraki kaçıncı metrede iki türü yine bir arada görürsün?",
      "options": [
        "4. metrede",
        "16. metrede",
        "20. metrede",
        "24. metrede"
      ],
      "answer": 3,
      "explanation": "8, 16, 24 ile 12, 24 dizilerinde ilk ortak konum 24’tür. Ortak bölen 4 ise iki aralığı da ölçebildiğin birimdir. 4. metrede henüz hiçbir bayrak yok."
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
      "question": "Alttaki iki tam baskıyı üst sıraya kopyalasan açıkta kalan uç kaç baskı daha alır?",
      "description": "Alt kurdelede iki altılı desen tamamlandı. Kesikli çizgi sağdaki 6 birimlik farkı işaretliyor."
    },
    "15 birim": {
      "at": 650,
      "question": "Alttaki beş baskıdan her birini bir birim genişletirsen iki kurdele de tam dolar mı?",
      "description": "Alt sıra beş üçlük desenle doldu. Üstteki 18 birimlik kurdele alttakinden bir desen daha uzun."
    }
  },
  "reading": {
    "question": "Daha uzun bir kurdele nasıl daha dar bir damga gerektirebilir?",
    "intro": "18 ve 12 santimetrelik iki kurdeleye aynı deseni basıyorsun. 6 santimetrelik desen uzun kurdeleye üç, kısa kurdeleye iki kez tam sığıyor. Şimdi kısa kurdeleyi 15 santimetreye uzat. Yarım desen ve boşluk kalmasın. Hangi damgayı seçersin?",
    "lens": "İki sol uç birleşince sağda açıkta kalan parçayı izle. Bu parçayı aşağı taşıyınca tam kaç desen sığıyor? Son karede iki sıradaki desenleri eşleştir.",
    "practice": "Önce damgayı, sonra kurdeleyi değiştir",
    "takeaway": "İkisini de tam ölçen bir parça arıyorsan bölenleri, ikisinin de tam sığdığı bir uzunluk arıyorsan katları karşılaştır. İki kurdelenin boy farkı ilk ipucundur. Kısa kurdeleye de tam sığıp sığmadığını dene."
  }
};
