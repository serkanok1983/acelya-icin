window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["collatz"] = {
  "slug": "collatz",
  "title": "Collatz: İki Kural, Bitmeyen Soru",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Aynı sayıda birleşen iki yolun hangisi önce biter? 6 ile başlayan yolu 5 veya 3 ile başlayan yolla karşılaştır.",
  "moments": {
    "13": {
      "at": 500,
      "question": "İki yol 10’da birleşti. Buradan sonra aynı kuralları izlemek aradaki bir işlem farkını neden kapatmaz?",
      "description": "6’dan 10’a iki işlem, 13’ten 10’a üç işlem var."
    },
    "20": {
      "at": 500,
      "question": "20’den başlayan yolun kaç adım önde olduğunu nasıl saydın? Karşılaştıktan sonra bu fark ne olur?",
      "description": "6’dan gelen yol iki işlemde, 20’den gelen yol tek işlemde 10’a vardı."
    }
  },
  "hook": "Aynı sayıda birleşen iki yolun hangisi önce biter? İki yürüyüşçü aynı yol ayrımına farklı zamanlarda geliyor. O noktadan sonra her ikisinin de uyacağı kural aynı. Aralarındaki adım farkını bulmak için bütün yolu yürümeleri gerekir mi?",
  "predict": "İki yol ortak bir sayıya geldikten sonra bir daha ayrılabilir mi?",
  "transfer": {
    "prompt": "Başlangıçlar 12 ve 6 olursa farkı nasıl bulursun?",
    "answer": "12 çift olduğu için tek adımda 6’ya gider. Sonraki değerler ortak olduğundan 12 ile başlayan yol bir adım daha uzundur."
  },
  "bigIdea": "Collatz kuralı her pozitif tam sayı için tek bir sonraki sayı seçer. Yollar birleştiğinde kalan adımlar ortak olur. İki başlangıcın aynı anda buluşması gerekmez.",
  "story": [
    "Bu sorunun bir doğum günü varmış gibi tek bir tarih söylemek cazip, fakat tarihsel kayıt daha dağınıktır. Jeffrey Lagarias'ın açıklamalı kaynakçası problemi Lothar Collatz'a bağlar ve en az 1950'lerin başından beri dolaştığını belirtir. Collatz, 1986'da yayımlanan geçmişe dönük anlatısında, 1952'de Hamburg'a geldiğinde soruyu Helmut Hasse'ye anlattığını söyler. Bir matematikçinin bir başkasına aktardığı basit kural, Syracuse problemi ve 3n + 1 problemi gibi farklı adlarla yayıldı. Kolay anlatılması, kolay çözülmesi anlamına gelmedi.",
    "6 → 3 → 10 yolunda iki işlem yaptın. 13 → 40 → 20 → 10 yolunda üç. Şimdi yalnız bir kez 10 → 5 → 16 → 8 → 4 → 2 → 1 yazman yeterli. Ortak bölümde yedi sayı ve altı ok var. Baştaki on zaten iki kâğıtta da yazılıydı. Bu yüzden sürelere altışar işlem ekleyeceksin. Peki hangi kâğıdı önce doldurduğun sonucu etkiler mi?",
    "Problemi araştırmak yalnız daha uzun tablolar yazmak değildir. Sayıların kalan sınıfları, yörüngelerin birleşmesi ve büyük başlangıç kümelerinin davranışı farklı araçlarla incelenir. Terence Tao'nun 2019'da duyurduğu çalışma, 'neredeyse bütün' yörüngeler için güçlü bir kısmi sonuç verir; bütün başlangıçların 1'e gittiğini kanıtlamaz. Bu laboratuvarda aynı araştırma disiplininin küçük bir parçası var: önce soruyu kesin tanımla, sonra neyi gerçekten hesapladığını söyle, ulaşılamayan yere bir sonuç etiketi yapıştırma."
  ],
  "core": [
    {
      "heading": "Bir adım nedir?",
      "body": "Çift sayıyı ikiye böl. Tek sayıyı üçle çarpıp bir ekle. Tek sayıda bu iki aritmetik işlem birlikte bir Collatz adımı sayılır. Kâğıtta 6, 3 ve 10 yazıyorsa üç sayı var, fakat yalnız iki adım attın.",
      "more": "Ortak sayıya gelince hesap neden teke iner?",
      "further": [
        "<strong>Ortak sayıya gelince hesap neden teke iner?</strong> Her pozitif tam sayının tek bir ardılı vardır. Örneğin 10’a ister 3’ten ister 20’den gel, sıradaki işlem 10’u ikiye bölmektir. İki kâğıda da 5 yazarsın. Aynı gerekçeyi 5 için, sonra onun ardılı için tekrarlayabilirsin. Bu küçük tümevarım iki yolun <strong>birleştikten sonra</strong> bir daha ayrılmayacağını gösterir. Kuralı 1’den sonra sürdürürsen 1 → 4 → 2 → 1 döngüsü oluşur. Burada ilk 1’de saymayı bırakıyoruz.",
        "T(n) = n/2 (n çiftse)<br>T(n) = 3n + 1 (n tekse)",
        "Başlangıç n₀, işlem sayısı j olsun. İlk satırda j = 0. Bir tek sayıdan sonraki çift sayıya geçiş ve onu ikiye bölme ayrı ayrı sayılır.",
        "<strong>İlk iniş, son durak değildir</strong> <strong>Durma süresi</strong> denince hangi eşiğin kastedildiğini belirtmek gerekir. σ(n), yörüngenin başlangıç n'nin altına ilk indiği adımdır; <strong>toplam durma süresi</strong> τ(n), ilk kez 1'e varış adımıdır. 27 için σ = 96 ve τ = 111; 97 için σ = 3 ve τ = 118'dir. Erken küçülmek yolun kısa olacağını garanti etmez. n = 1 baştan hedeftedir: τ(1) = 0; pozitif yörünge 1'in altına inmez. Sayfadaki 'süre' saniye değil, boyutsuz adım sayısıdır.",
        "σ(n) = min{j ≥ 1: Tʲ(n) < n}; τ(n) = min{j ≥ 0: Tʲ(n) = 1}",
        "İlgili küme boşsa matematiksel tanımda süre sonsuz alınır. Sonlu hesapta eşiğin görülmemesi, kümenin boş olduğunu kanıtlamaz."
      ]
    },
    {
      "heading": "Kalan yolu paylaş",
      "body": "İlk kaydın üçüncü adımında, diğer kaydın ilk adımında aynı sayıyı gördüysen oradan sonraki kurallar ikisi için de aynı. 1’e ulaşırlarsa toplam adımlar arasında iki fark kalır.",
      "more": "Tekten teke geçerken hangi bilgi saklanır?",
      "further": [
        "<strong>Tekten teke geçerken hangi bilgi saklanır?</strong> Tek n için 3n + 1 çifttir; içindeki bütün 2 çarpanlarını çıkararak bir sonraki tek sayıya atlayabilirsin. ν₂(m), m'yi bölen en büyük 2 kuvvetinin üssü olsun. 27 için 3·27 + 1 = 82 = 2·41; tekten teke 27 → 41 sıçraması iki standart adımdır. n ≡ 3 (mod 4) ise yalnız bir kez ikiye bölünür ve sonraki tek sayı büyür. n ≡ 1 (mod 4), n > 1 ise en az iki bölme vardır; sonraki tek sayı en çok (3n + 1)/4 olur; n > 1 için bu değer n'den küçüktür.",
        "S(n) = (3n + 1) / 2<sup>ν₂(3n+1)</sup>  (n tek)",
        "Bir S sıçraması 1 + ν₂(3n + 1) standart T adımını birleştirir. Farklı makalelerin sayaçlarını tanımı okumadan karşılaştırma."
      ]
    },
    {
      "heading": "Örneğin sınırı",
      "body": "Tek bir sayının yolunu sonuna kadar izlemek o başlangıç için yeterlidir. Bütün pozitif tam sayıların 1’e geldiğini ileri sürmek ise her başlangıcı kapsayan bir gerekçe ister. Bu genel soru hâlâ açıktır.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Güçlü tümevarım için eksik halka</strong> Her n > 1'in bir gün kendisinden küçük bir pozitif sayıya ulaştığını kanıtlayabilseydik, varsayım güçlü tümevarımla çözülürdü. 1 hedefte; n'den küçük bütün sayıların 1'e ulaştığını kabul et. n'nin yörüngesi onlardan birine indiği anda bilinen yola bağlanır. Sorun tam da 'her n için ilk iniş vardır' önermesini kanıtlayamamaktır. Bazı kalan sınıflarında inişi göstermek ve milyonlarca örneği taramak bu evrensel adımı kendiliğinden tamamlamaz.",
        "[Her n > 1 için σ(n) < ∞] ⇒ [Her n ≥ 1 için τ(n) < ∞]",
        "Bu bir koşullu kanıttır; köşeli parantezdeki ilk önerme burada kanıtlanmış kabul edilmez. Ters yön de 1 < n olduğundan açıktır.",
        "<strong>Kesin aritmetik, sınırlı hesap</strong> Bir sayının tek mi çift mi olduğu son bitine bağlıdır. Büyük tam sayıyı kayan noktalı biçimde yuvarlamak bu biti değiştirebilir ve bambaşka bir yola sokabilir. Sayfa bütün kural adımlarını BigInt tam sayılarıyla hesaplar; grafik konumları ise ekrana çizilebilmek için yaklaşık değerlerdir. Girilen sayı en çok 60 rakamdır; koşu ayrıca dönüşüm ve 4096 bitlik değer sınırlarıyla durdurulur. Bu kaynak sınırları matematiksel sonuca değil, yalnız yapılan hesabın kapsamına aittir.",
        "n = 2⁵³ + 1 = 9.007.199.254.740.993 ⇒ T(n) = 27.021.597.764.222.980",
        "Bu n tektir ve ilk işlem 3n + 1'dir. JavaScript Number bu başlangıcı tam temsil edemez; BigInt edebilir.",
        "<strong>7'nin yolunu iki sayaçla çöz</strong>",
        "7'den başlayan yolu tekten teke sıçramalarla hesapla. Her sıçramanın kaç standart adıma karşılık geldiğini, toplam durma süresini ve başlangıcın altına ilk inişi bul. Sonra laboratuvarın standart sayacıyla karşılaştır.",
        "7 için 3·7 + 1 = 22 = 2·11: 7 → 22 → 11, iki standart adım. 11 için 34 = 2·17: iki adım daha. 17'ye j = 4'te geldik.",
        "17 için 52 = 4·13: 17 → 52 → 26 → 13, üç adım. 13'e j = 7'de ulaştık; tepe 52, j = 5'tedir.",
        "13’ten 40’a geç. 40 → 20 → 10 → 5 bölümünde üç kez ikiye böldün. Dört yeni işlemle j = 11 oldu. Burada ilk kez 7’den küçük bir sayıya vardın. İlk inişi ararken 1’e kadar beklemene gerek yok.",
        "5 için 16 = 16·1: 5 → 16 → 8 → 4 → 2 → 1, beş adım. Toplam 2 + 2 + 3 + 4 + 5 = 16; tekten teke sıçrama sayısı ise yalnız 5'tir.",
        "Pozitif tam sayı n₀ kutusuna 7 yaz, Dönüşüm sınırı 500 veya daha büyükken Hesapla'ya bas. Toplam 16 adım, ilk iniş 11 adım, tepe 52 (j = 5) okumalarını doğrula. Bu adım sayıları boyutsuz işlem sayılarıdır; Oynat düğmesinin hızıyla değişmez.",
        "7’den 5’e kadar on bir, 5’ten 1’e kadar beş işlem yaptın. Toplam 16 adımın içinde beş tek sayıdan yola çıktın. 13’ten başlasaydın son dokuz adım yeterli olacaktı. Yolu birleştiren sayı 13 olduğunda da daha önce 10 için kullandığın gerekçe geçerli."
      ]
    }
  ],
  "lab": {
    "intro": "Yolu, ilk inişi ve 1’e varışı ayrı işaretle. Ardından hesap sınırını ve kullanılan sayı biçimini değiştir.",
    "experiments": [
      {
        "title": "İki ayrı süre",
        "predict": "İlk düşüşü erken olan sayı 1’e de daha erken mi gelir?",
        "do": "Bir sayının yolculuğu bölümünde Sıfırla'ya bas; başlangıç 27 ve Dönüşüm sınırı 10000 olur. Toplam durma süresi, tepe ve ilk iniş kutularını oku. İncelenen adım j'yi 77 yap. Ardından 97 hazır düğmesine bas ve okumaları karşılaştır.",
        "observe": "27 için toplam 111 adım, tepe 9232 (j = 77), ilk iniş 96 adım. 97 için toplam 118 adım, aynı tepe 9232 (j = 84), ilk iniş yalnız 3 adım. İlk küçülen yörünge yine de 1'e daha geç ulaşabilir.",
        "explain": "97 → 292 → 146 → 73 yolunda üçüncü işlemde 97’nin altındasın. Buna karşılık 27’nin altına inmek için 96 işlem gerekiyor. 9232’ye 27’den 77, 97’den 84 işlemde ulaşırsın. O noktadan sonraki 34 işlem ortaktır. İlk iniş süreleri çok farklıyken iki toplam arasındaki farkın neden yalnızca yedi olduğunu böyle görebilirsin.",
        "id": "deney-27-ile-97-iki-ayri-saat"
      },
      {
        "title": "Kayıt nerede bitti?",
        "predict": "Yüz adımda sonuç alamamak başlangıcın hiç 1’e ulaşmayacağını gösterir mi?",
        "do": "27 hazır düğmesine bas; Dönüşüm sınırı'nı 100 seç. Toplam durma süresi ve Hesaplanan dönüşüm sayısı kutularını oku. Son adıma git ile kesilen yolu incele. Sonra sınırı 500'e çıkar.",
        "observe": "100 sınırında toplam durma süresi 'Henüz belirlenmedi', hesaplanan dönüşüm sayısı 100 olur. 500 sınırında hesap ilk 1'de biter: toplam 111, hesaplanan dönüşüm de 111. Program bütçenin tamamını kullanmak zorunda değildir.",
        "explain": "Bir karşı örnek, 1'e hiç varmayacak pozitif bir başlangıç gerektirir. Sonlu sürede henüz 1 görmemek bunu göstermez. Başka bir döngünün bulunması veya bir yörüngenin sınırsızlığının kanıtlanması karşı örnek sağlayabilir; ekrandaki süre sınırı bunların hiçbiri değildir.",
        "id": "deney-100-adimda-durmak-karsi-ornek-mi"
      },
      {
        "title": "Son basamağı koru",
        "predict": "Büyük bir sayının tekliği yuvarlamada kaybolursa ilk adım değişir mi?",
        "do": "Sıfırla'ya bas, sonra 2⁵³ + 1 hazır düğmesini seç. İncelenen adım j = 0 iken işlem satırını oku. Sonraki düğmesine bas ve kesin değerler tablosunu aç. Logaritmik düşey ekseni kapatıp aç.",
        "observe": "Başlangıç 9.007.199.254.740.993, ilk sonraki değer 27.021.597.764.222.980'dir. Koşu 410 adımda 1'e ulaşır. Eksen değişimi bu sayıları ve adım sayısını değiştirmez; yalnız grafikte büyük ve küçük değerlerin ayrımını değiştirir.",
        "explain": "Son basamağı 3 olan başlangıç tektir. Kayan noktalı bir sayıya yuvarlanırsa burada 2⁵³'e dönüşebilir; bu çift sayının yolu bambaşkadır. Tam sayı hesabı bu hatayı önler. Çizimde birbirine yakın görünmek, tabloda sayısal eşitlik demek değildir.",
        "id": "deney-son-basamak-kaybolursa-yol-degisir"
      },
      {
        "title": "Ortalamayı sorgula",
        "predict": "Eksik kalan yolları atınca hesaplanan ortalamayı bütün başlangıçlara uygulayabilir misin?",
        "do": "Başlangıçları karşılaştır bölümünde Sıfırla'ya bas: Son başlangıç N = 100, her başlangıç için sınır 1000. Taramayı başlat. Sonra sınırı 100 yapıp yeniden tara; iki koşunun ulaşan sayısını, rekorunu ve ortalamasını karşılaştır.",
        "observe": "1000 sınırında 100 başlangıcın tamamı ulaşır; rekor n₀ = 97 ile 118 adım, ortalama 31,42 adım. 100 sınırında yalnız 85'i ulaşır, 15'i sınırda kalır; ulaşanların ortalaması 17,75, rekoru n₀ = 91 ile 92 adımdır.",
        "explain": "Uzun yollar ikinci koşuda örneklem dışına çıkar. İki ortalama aynı grubu karşılaştırmaz; düşük ortalama bir hızlanma sonucu değildir. Turuncu çarpılar yarım kalanları gösterir, yükseklikleri gerçek durma süresi değildir. 1000 sınırındaki Rekor başlangıcı incele düğmesi 97'yi ilk sekmede açar; bu yalnız taranan aralığın rekorudur.",
        "id": "deney-yarim-kalanlari-ortalamadan-cikarinca"
      }
    ]
  },
  "wow": [
    {
      "title": "Daha büyük, çok daha kısa",
      "body": "27'nin toplam durma süresi 111 adımdır; 32'nin yalnız 5: 32 → 16 → 8 → 4 → 2 → 1. Başlangıç büyüklüğü ile yol uzunluğu monoton değildir. 2ᵐ ailesinin tamamı için m adım sonucu kanıtlanabilir; her bölmede üs bir azalır. Bu sonsuz aileyi kanıtlamak, bütün pozitif tam sayıları kanıtlamakla aynı şey değildir."
    },
    {
      "title": "5, 21, 85: hedefe hazırlanmış bir aile",
      "body": "k ≥ 2 tam sayıları için n = (4ᵏ − 1)/3 tam ve tektir. İlk adım 3n + 1 = 4ᵏ = 2²ᵏ verir; ardından tam 2k bölme gelir. Böylece toplam süre 2k + 1: 5 için 5, 21 için 7, 85 için 9 adım. k = 1'i özellikle dışarıda bıraktık: o zaman n = 1 zaten hedeftedir ve toplam süre 0'dır. Bu bir bilgisayar tahmini değil, bütün aile için kısa bir cebirsel kanıttır."
    },
    {
      "title": "İki farklı başlangıç, tek kuyruk",
      "body": "6’nın başına 12’yi ekle. Bir bölme daha yaptığın için 12 → 6 → 3 → 10 ile 13 → 40 → 20 → 10 yolları şimdi aynı işlemde buluşur. İkisinin de toplamı 9’dur. Demek ki aynı devamı paylaşan yolların uzunlukları eşit de olabilir, farklı da."
    }
  ],
  "worked": {
    "title": "İki satırı kısalt",
    "prompt": "6 ve 5 ile başlayan kayıtlarda son adım sayılarının farkı nedir?",
    "steps": [
      "İlk satırı 6 → 3 → 10 → 5 diye yaz.",
      "İkinci satır zaten 5 ile başlıyor. Ortak sayı ilkinde üç adım sonra, ikincisinde sıfırıncı adımda.",
      "5’ten sonra iki yol da 16, 8, 4, 2 ve 1 değerlerini izler."
    ],
    "result": "6’dan yola çıkan sekiz, 5’ten başlayan beş adım atar. Farkı 5’te bulabilirdik."
  },
  "misconceptions": [
    {
      "myth": "Çift sayılar küçüldüğüne göre yörünge sonunda mutlaka küçülür.",
      "truth": "Tek adımları büyütür; hangi çiftlik dizisinin ortaya çıkacağı önemlidir. 27, önce 9232'ye yükselir. Bazı adımların azaltıcı olması, bütün yörüngenin 1'e varacağına tek başına gerekçe olmaz."
    },
    {
      "myth": "Sınırda kalan 15 başlangıç varsayımı çürütür.",
      "truth": "1–100 taramasında 100 adımlık bütçeyle bitmeyen 15 yol, 1000 adımlık bütçede tamamlanır. Hesabın yarım kalması ile yörüngenin matematiksel olarak sonsuza gitmesi farklıdır."
    },
    {
      "myth": "Bir milyar başarılı örnekten sonra genel sonuç kesinleşir.",
      "truth": "Her sonlu taramanın dışında sonsuz sayıda başlangıç kalır. Tarama hata aramak ve örüntü kurmak için değerlidir; genel ispat, taranmayanları da kapsayan mantıksal bir gerekçe ister."
    },
    {
      "myth": "Bütün kaynaklarda 27'nin adım sayısı aynı olmak zorundadır.",
      "truth": "Bazı kaynaklar tek adımıyla bir bölmeyi birlikte, bazıları bütün ardışık bölmeleri tek sıçramada sayar. Bu sayfada her 3n + 1 ve her n/2 ayrı dönüşümdür; 27 için 111 bu tanıma aittir."
    }
  ],
  "glossary": [
    {
      "term": "Yörünge",
      "definition": "Bir başlangıca aynı dönüşüm art arda uygulanınca elde edilen değerler dizisi."
    },
    {
      "term": "Varsayım",
      "definition": "Doğru olduğu öne sürülen fakat genel bir kanıtı henüz verilmemiş matematiksel önerme."
    },
    {
      "term": "Toplam durma süresi",
      "definition": "Bu sayfadaki standart kuralla başlangıçtan ilk 1'e kadar yapılan dönüşüm sayısı."
    },
    {
      "term": "İlk iniş süresi",
      "definition": "Yörüngenin başlangıç değerinden kesin olarak küçük bir değere ilk ulaştığı adım."
    },
    {
      "term": "Karşı örnek",
      "definition": "Bir evrensel iddiayı yanlışlayan, iddianın koşullarını sağlayan tek bir örnek."
    },
    {
      "term": "ν₂(m)",
      "definition": "Pozitif m tam sayısını bölen en büyük 2 kuvvetinin üssü; örneğin ν₂(40) = 3."
    },
    {
      "term": "Güçlü tümevarım",
      "definition": "n için önermeyi, ondan küçük bütün uygun tam sayılar için doğru olduğu varsayımından çıkaran kanıt yöntemi."
    },
    {
      "term": "BigInt",
      "definition": "Bu laboratuvarda büyük tam sayıların basamaklarını yuvarlamadan işlemeyi sağlayan JavaScript sayı türü."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Ayrık Matematik</strong> ve <strong>Sayılar Teorisi</strong>'nde kalan sınıfları, tümevarım ve çizgeler birlikte çalışır. Her pozitif tam sayıyı bir düğüm, n → T(n) bağlantısını bir ok olarak düşün: her düğümün bir çıkışı vardır, fakat farklı yollar aynı düğümde birleşebilir. Tamamlandığı bilinen bir kuyruğun süresi saklanırsa yeni yörüngeler o kuyruğa ulaştıklarında yeniden hesaplanmaz. <strong>Algoritmalar</strong> dersindeki bu bellekli yaklaşım hesaplamayı hızlandırır; bütün girdilerde sonlanmayı kanıtlamaz. Genelleştirilmiş bazı problemler için hesaplanamazlık sonuçları bulunması da bu özel Collatz varsayımının kanıtlanamaz olduğunu söylemez.",
      "<strong>Dinamik Sistemler</strong> ve ileri <strong>Olasılık</strong>'ta tek yörüngeden çok, başlangıç kümelerinin davranışı araştırılır. Tao'nun sonucu şu kesinliktedir: sonsuza giden her f(N) için, yörüngesinin en küçük değeri f(N)'yi aşmayan başlangıçlar <em>logaritmik yoğunluk</em> bakımından neredeyse hepsidir. Burada sayılar eşit ağırlıkla değil 1/N ağırlığıyla sayılır ve toplam ağırlığa göre oran alınır. f(N) ne kadar yavaş olursa olsun sonsuza gitmelidir; f(N) = 1 seçilemez. Sonuç bu nedenle ne tüm başlangıçları kapsar ne de 1'e varışı kanıtlar. Büyük bir ilerlemenin sınırlarını doğru söylemek, ileri matematiğin bir parçasıdır."
    ],
    "topics": [
      "Güçlü tümevarım",
      "Kalan sınıfları ve 2-adik değerleme",
      "Fonksiyonel çizgeler",
      "Bellekli hesaplama ve sonlanma",
      "Ayrık dinamik sistemler",
      "Doğal ve logaritmik yoğunluk"
    ]
  },
  "quiz": [
    {
      "question": "8 → 4 → 2 → 1 yolunda kaç adım var?",
      "options": [
        "4 adım",
        "2 adım",
        "3 adım",
        "1 adım"
      ],
      "answer": 2,
      "explanation": "İşlemleri gösteren okları sayarsan üç geçiş bulursun."
    },
    {
      "question": "32'den başlayan yolun toplam durma süresi kaç standart adımdır?",
      "options": [
        "4 adım",
        "5 adım",
        "6 adım",
        "32 adım"
      ],
      "answer": 1,
      "explanation": "32 = 2⁵ olduğundan beş kez ikiye bölünür: 32,16,8,4,2,1. Altı yazılı değer vardır ama aralarında beş dönüşüm bulunur; başlangıç j = 0'dır."
    },
    {
      "question": "Tek 13 için 3·13 + 1 = 40 = 2³·5. 13'ten sonraki tek sayı 5'e geçiş kaç standart adımdır?",
      "options": [
        "1 adım; tek bir sıçrama var",
        "3 adım; üs üç",
        "4 adım; bir 3n + 1 ve üç bölme",
        "5 adım; varılan sayı beş"
      ],
      "answer": 2,
      "explanation": "13 → 40 → 20 → 10 → 5, dört T dönüşümüdür. Tekten teke S haritasında aynı yol bir sıçrama olarak sayılır. İki sayaç farklı şeyleri sayar."
    }
  ],
  "next": [
    {
      "href": "hesaplama-teorisi.html",
      "title": "Hesaplama Teorisi: Turing Makineleri, Lambda Hesabı ve Çözülemezlik",
      "why": "Bir hesabı çalıştırmakla bütün girdilerde sonlandığını göstermek arasındaki farkı derinleştir."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Yörüngeleri düğüm ve kenarlarla düşün: 1'e akan dallar birleşerek ağaca benzer bir yapı kurar. Ağaçlar ve kapsayan ağaç sekmesinde döngüsüz bağlı bir çizgenin neden hep n − 1 kenarlı olduğunu gör."
    },
    {
      "href": "asal-rsa.html",
      "title": "Asal Sayılar ve RSA",
      "why": "Teklik, çiftlik ve mod 4 sınıflarından daha geniş modüler aritmetik deneylerine geç."
    },
    {
      "href": "lorenz-cekici.html",
      "title": "Lorenz Çekicisi",
      "why": "Kesin kurallarla belirlenen başka bir dinamik sistemde davranışın nasıl incelendiğini karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Jeffrey C. Lagarias · 3x + 1 açıklamalı kaynakçası",
      "url": "https://arxiv.org/abs/math/0309224",
      "note": "Problemin tarihsel atıfları ve farklı dönüşüm tanımları; giriş bölümü ve Collatz'ın 1986 anlatısına ilişkin kayıt. Bu kaynak tek adımını bir bölmeyle birleştirir."
    },
    {
      "title": "Jeffrey C. Lagarias · The 3x+1 Problem: An Overview",
      "url": "https://arxiv.org/abs/2111.02635",
      "note": "Basit kuralın niçin zor bir problem oluşturduğuna dair araştırmacı incelemesi; 2010 tarihli bölümün 2021 arXiv kaydı."
    },
    {
      "title": "Terence Tao · Collatz yörüngeleri üzerine kısmi sonuç",
      "url": "https://arxiv.org/abs/1909.03562",
      "note": "2019'da sunulan, logaritmik yoğunluk bakımından neredeyse bütün başlangıçlar hakkındaki teorem. 1'e varış veya tüm başlangıçlar için kanıt değildir."
    },
    {
      "title": "MDN · BigInt",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt",
      "note": "Büyük tam sayı aritmetiği ve Number türüne dönüşümde kesinlik kaybı; laboratuvarın sayı gösteriminin dayanağı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı sayıda birleşen iki yolun hangisi önce biter?",
    "intro": "İki yürüyüşçü aynı yol ayrımına farklı zamanlarda geliyor. O noktadan sonra her ikisinin de uyacağı kural aynı. Aralarındaki adım farkını bulmak için bütün yolu yürümeleri gerekir mi?",
    "lens": "Üst yolda 6’dan başla. İki sırada ortak görünen ilk sayıyı bul. Başlangıçtan o sayıya kadar çizgileri say.",
    "practice": "İki yolu aynı durakta buluştur",
    "takeaway": "Bir yörüngede ilk kez başlangıcın altına inmeyi ve 1’e ulaşmayı ayrı say. Sınırlı bir taramada 1’i görememek, yolun oraya hiç varmayacağını göstermez."
  }
};
