window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pascal-ucgeni"] = {
  "predict": "Dört adımın yalnız birinde sağa dönersen hedefe iki üst komşudan eşit sayıda mı yol gelir?",
  "transfer": {
    "prompt": "Beş kişilik ekipten toplantıya iki kişi göndermekle ofiste kalacak üç kişiyi seçmek eşit sayıda sonuç verir mi?",
    "answer": "Her giden ikili tam bir kalan üçlü belirler. Her üçlüden de tek bir ikiliye dönebilirsin. Böylece iki seçim için de aynı on olasılığı elde edersin."
  },
  "slug": "pascal-ucgeni",
  "title": "Pascal Üçgeni: Saymak, Tartmak, Desen Bulmak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir hedefe kaç farklı yoldan ulaşabileceğini son adımı ayırarak bul. Pascal üçgeninin kenar ve iç hücrelerini yol sayılarıyla karşılaştır.",
  "hook": "Bir üçgende farklı yolların sayısını her yolu çizmeden nasıl bulursun? Tepeden başlayıp her adımda sola veya sağa doğru bir alt sıraya iniyorsun. Başka bir yürüyüşçüyle aynı noktaya farklı yollardan varabilirsin. Hangi adımlarda sağa döndüğünüzü yazmanız yolları ayırt etmeye yeter.",
  "bigIdea": "Bir hedefe giden yolları <strong>son adımlarına göre</strong> iki gruba ayırabilirsin. Üst komşulara gelen her yol kendi grubunda bir kez sayılır. İki sayıyı topladığında hedefin yol sayısı çıkar.",
  "story": [
    "Bir tablonun bir kişinin adıyla anılması, onun tek bir kişinin buluşu olduğu anlamına gelmez. Pascal üçgeni, Blaise Pascal'dan önce de farklı matematik geleneklerinde inceleniyordu. Yang Hui ve Ömer Hayyam bu uzun geçmişin isimleri arasındadır. Pascal'ın üçgen üzerine çalışması ölümünden sonra, 1665'te yayımlandı. Bugün aynı dizilim farklı yerlerde Yang Hui, Hayyam veya Tartaglia üçgeni diye de anılır. Birkaç satırlık toplama tablosu, kültürler arasında taşınabilecek kadar yalın; tekrar tekrar keşfedilecek kadar verimliydi.",
    "Pascal'ın ilgilendiği bağlardan biri olasılıktı: bir sonucun mümkün olması yetmez, o sonuca kaç farklı yoldan gidildiğini de bilmek gerekir. Sekiz atışta dört yazı gelmesi tek bir düzen değildir; yazıların hangi dört konuma yerleştiğine göre 70 farklı düzen vardır. Hiç yazı gelmemesinin ise yalnız bir düzeni bulunur. Üçgen bu çokluğu görünür kılar. Rasgele görünen deneylerin ortasında bir tepenin oluşması, ortadaki sonuçlara daha çok yol çıkmasındandır.",
    "1878'de Édouard Lucas, katsayıların asal bir sayıyla bölümünden kalanları basamaklar üzerinden hesaplayan bir sonuç kanıtladı. Büyük sayıyı bütünüyle hesaplamak yerine n ve k'yı ilgili tabanda yazmak yeterli oluyordu. Bugün laboratuvarın üçüncü sekmesi bunu bir resme çeviriyor: p = 2 seçilince tek katsayılar aydınlık kalıyor. Çizimde görülen tekrarlayan boşluklar bir süsleme değil; sayıların ikili basamakları tarafından belirlenen bir sayma kuralının izi."
  ],
  "core": [
    {
      "heading": "Adrese iki sayı yaz",
      "body": "Tepeyi sıfırıncı satır, en soldaki hücreyi sıfırıncı sütun say. Beş adım atıp ikisinde sağa dönersen beşinci satırın ikinci sütununa varırsın. Bu adrese gelen yolların sayısını C(5,2) diye yazarız.",
      "more": "Bir kişiyi ayır, bütün seçimleri ikiye böl",
      "further": [
        "<strong>Bir kişiyi ayır, bütün seçimleri ikiye böl</strong> Sekiz farklı kişiden üç kişilik ekip kurarken belirli bir kişiyi, örneğin Deniz'i, ayır. Deniz ekipteyse kalan yedi kişiden iki kişi seçersin: 21 yol. Ekipte değilse kalan yedi kişiden üç kişi seçersin: 35 yol. Bu iki durum hem bütün olasılıkları kapsar hem de birbirine karışmaz; bu yüzden 21 + 35 = 56. Üçgendeki iki komşuyu toplamanın nedeni budur. <strong>Kombinasyonda</strong> sıra önemli değildir: aynı üç kişiyi farklı sırada yazmak yeni ekip oluşturmaz.",
        "C(n, k) = C(n − 1, k − 1) + C(n − 1, k)",
        "İç hücreler için 0 < k < n; kenarlar C(n, 0) = C(n, n) = 1. En üst satır n = 0'dır.",
        "<strong>Seçim sayısından binom katsayısına</strong> (x + y) ifadesini n kez çarptığında her parantezden ya x ya y seçersin. xⁿ⁻ᵏyᵏ elde etmek için tam k parantezden y seçmek gerekir: bunun C(n, k) yolu vardır. Katsayının kombinasyonla aynı olması tesadüf değildir. Sıralı seçim sayısı n(n − 1)…(n − k + 1) olur; aynı k öğe k! farklı sırada sayıldığı için k!'ye bölünür. Bu gerekçe faktöriyel formülünün neden tam sayı verdiğini de açıklar.",
        "(x + y)ⁿ = ∑<sub>k=0</sub><sup>n</sup> C(n, k)xⁿ⁻ᵏyᵏ; C(n, k) = n! / [k!(n − k)!]",
        "x = y = 1 alınırsa ∑ C(n, k) = 2ⁿ; n öğeli kümenin bütün alt kümelerini saymış olursun."
      ]
    },
    {
      "heading": "Son adımı kaldır",
      "body": "Hedefe sol üstten gelmek için son adımda sağa inersin. Dolayısıyla önceki satırda bir eksik sağ dönüşün vardı. Sağ üstten geldiysen sağ dönüşlerin sayısı değişmez. Bu iki durum birbirini dışlar ve bütün yolları kapsar.",
      "more": "Her yolun sayısı ile ağırlığı ayrıdır",
      "further": [
        "<strong>Her yolun sayısı ile ağırlığı ayrıdır</strong> Her biri p olasılıkla başarı veren n bağımsız deneme düşün. Tam k başarılı belirli bir sıralamanın olasılığı pᵏ(1 − p)ⁿ⁻ᵏ'tır. Böyle C(n, k) sıralama bulunduğu için ikisini çarparız. p = 1/2 iken bütün 2ⁿ sıralama eşit ağırlıktadır; p ≠ 1/2 iken yalnız üçgen satırını 2ⁿ'ye bölmek yanlış olur. n sabit olmalı, denemeler bağımsız olmalı ve başarı olasılığı her denemede aynı kalmalıdır.",
        "P(X = k) = C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ",
        "X başarı sayısıdır. Olasılık boyutsuzdur; 'başarı' yalnız sayılan sonuca verilen addır, iyi ya da kötü olması gerekmez.",
        "<strong>Bir dağılımın merkezini ve yayılımını türet</strong> i. denemenin başarı göstergesine Iᵢ de: başarıda 1, diğer durumda 0. X = I₁ + … + Iₙ ve E[Iᵢ] = p olduğundan E[X] = np. Bir gösterge için Iᵢ² = Iᵢ; dolayısıyla Var(Iᵢ) = p − p². Bağımsızlık kovaryansları sıfırladığı için varyanslar toplanır: Var(X) = np(1 − p). Sayfadaki deney, dağılımın bu özelliklerini M örnekten kestirir. Betimsel varyans M'ye bölünür; yansız varyans kestiriminde kullanılan M − 1 burada kullanılmaz.",
        "E[X] = np; Var(X) = np(1 − p)",
        "Başarı sayısı bir sayım, varyans ise o sayımın karesi ölçeğindedir; fiziksel birimi yoktur. Ortalama için bağımsızlık gerekmez. Bağımsızlık, varyansların toplanmasını garanti eder; genel olarak kovaryans katkılarının toplamının sıfır olması yeterlidir."
      ]
    },
    {
      "heading": "Yol sayısı ve olasılık",
      "body": "Her adımda bağımsız olarak eşit olasılıkla yön seçtiğinde bütün yollar eş olasılıklıdır. Sağa gitmek daha seyrek olursa çok sayıda sağ dönüş isteyen tek bir yolun olasılığı küçülür. Yol sayısının kendisi ise değişmez.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Lucas: büyük hesabı basamaklara ayır</strong> Asal p için n ve k'yı p tabanında yaz: basamakları nᵢ ve kᵢ olsun. Lucas bağıntısı, büyük katsayının kalanını küçük basamak katsayılarının çarpımına indirir. Bir basamakta kᵢ > nᵢ olursa o küçük katsayı sıfırdır. Sıfır olmayan sonuç için her basamakta kᵢ = 0,…,nᵢ seçenekleri vardır; bu nedenle n. satırdaki sıfır olmayan katsayı sayısı ∏(nᵢ + 1)'dir. p = 2'de n'nin her 1 basamağı iki, her 0 basamağı bir seçim bırakır.",
        "C(n, k) ≡ ∏<sub>i</sub> C(nᵢ, kᵢ) (mod p)",
        "p asal olmalı; C(a, b) = 0, b > a ise. p = 2'de bir katsayının tekliği, k'nın 1 basamaklarının n'nin 1 basamakları içinde kalmasına bağlıdır.",
        "<strong>Sekiz denemede en az altı başarı</strong>",
        "Bir karar mekanizması sekiz bağımsız denemenin en az altısı başarılıysa çalışıyor. Her denemenin başarı olasılığı p = 1/2 olsun. Mekanizmanın çalışma olasılığını, başarı sayısının ortalamasını ve varyansını bul. 'En az altı' ile 'tam altı' aynı olay mı?",
        "Modeli kur: X, sekiz bağımsız ve aynı p değerli denemenin başarı sayısıdır. X binom dağılımlıdır; tüm 2⁸ = 256 sonuç dizilişi eşit olasılıklıdır.",
        "n = 8 satırından gerekli katsayıları oku: C(8, 6) = 28, C(8, 7) = 8, C(8, 8) = 1. Farklı başarı sayıları birbiriyle ayrık olaylardır, olasılıkları toplanır.",
        "P(X ≥ 6) = (28 + 8 + 1)/256 = 37/256 = 0,14453125, yani %14,453125. Yalnız P(X = 6) ise 28/256 = %10,9375 olur.",
        "X = I₁ + … + I₈ yaz: E[X] = 8·(1/2) = 4; bağımsızlıktan Var(X) = 8·(1/2)·(1/2) = 2. Standart sapma √2 ≈ 1,414 başarıdır; bunlar fiziksel birimi olmayan sayımlardır.",
        "Laboratuvarda Binom deneyi sekmesinde n = 8, p = 0,50 iken k'yı sırasıyla 6, 7, 8 yap. Seçilen P(X = k) yüzdelerini topla; ekrandaki dört ondalık basamağa yuvarlama dışında aynı sonucu elde edersin.",
        "Sekiz bağımsız denemede başarı olasılığı yarımsa en az altı başarı, 6, 7 veya 8 başarının toplamıdır. Pascal satırında bu sütunlar 28, 8 ve 1 verir. 37/256 ≈ %14,45 sonucu buradan gelir. Beklenen başarı sayısının 4 olması, sekiz denemede mutlaka 4 başarının görüleceği anlamına gelmez."
      ]
    }
  ],
  "lab": {
    "intro": "Önce yolları say. Sonra aynı üçgen üzerinde olasılıkları ve bölme işleminden kalanları araştır.",
    "experiments": [
      {
        "title": "Seçimin tamamlayıcısı",
        "predict": "Sekiz kişiden üç kişi seçmekle beş kişi seçmek neden aynı sayıda sonuç verir?",
        "do": "Üçgen ve seçimler bölümünde Sıfırla'ya bas: Satır n = 8, Seçilen öğe sayısı k = 3. Seçilen katsayıyı ve altındaki toplama satırını oku. k'yı 5 yap. Sonra 64. satır düğmesine bas ve tam katsayıyı incele.",
        "observe": "C(8, 3) = 56 = 21 + 35; C(8, 5) de 56. Satır toplamı / 2ⁿ kutusu 256 / 256 gösterir. 64. satır düğmesi n = 64, k = 32 yapar; merkezde 1.832.624.140.942.590.534 bulunur.",
        "explain": "Üç kişiyi seçmek, seçilmeyen beş kişiyi belirlemekle birebir eşleşir. Satır toplamı sekiz kişinin her biri için 'al/alma' kararlarını sayar: 2⁸ = 256. Büyük örnekte son basamakların korunması için katsayı hesabı BigInt kullanır; çizimde etiket görünmese de sayı kutusu ve açılır tablo kesindir.",
        "id": "deney-56-nin-iki-kaynagi"
      },
      {
        "title": "Bin tekrardan sonra",
        "predict": "Örnek ortalaması kuramsal ortalamaya eşitse varyans da mutlaka eşit midir?",
        "do": "Binom deneyi bölümünde Sıfırla'ya bas. Bir deneyde deneme sayısı n = 8, p = 0,50, incelenen k = 4, Deney tekrarı M = 1000 ve Rastgelelik tohumu = 42 kalsın. Deneyi çalıştır'a bas.",
        "observe": "Ortalama: kuram / deney 4,000 / 4,000; varyans 2,000 / 2,086. P(X = 4) %27,3438; deneyde X = 4 kutusu 267 / 1000, yani %26,70 gösterir. Aynı ayarlar ve tohumla tekrar çalıştırmak aynı örneklemi üretir.",
        "explain": "Kuramsal olasılık C(8, 4)/2⁸ = 70/256'dır. Sonlu örneklem ortalamasının tam 4 olması bu tohumdaki bir rastlantıdır; diğer özelliklerin tam eşleşmesini gerektirmez. Tohum tekrarlanabilirlik sağlar, bağımsız yeni bir deney üretmez. Tohumu değiştirince dalgalanmaların değişmesini bekle.",
        "id": "deney-ortalama-ayni-dagilim-farkli-olabilir"
      },
      {
        "title": "Yönün ağırlığı",
        "predict": "Sağa gitme olasılığı sıfıra inerse sekiz adım sonunda hangi hedef kalır?",
        "do": "Binom deneyi bölümünde n = 8 kalsın; Her denemede başarı olasılığı p = 0,25 ve İncelenen başarı sayısı k = 2 yap. Kuram kutularını oku. Ardından p = 0, k = 0 yapıp Deneyi çalıştır'a bas; p = 1, k = 8 ile yinele.",
        "observe": "p = 0,25 için kuramsal ortalama 2,000, varyans 1,500 ve P(X = 2) %31,1462. p = 0'da bütün deneyler 0 başarı, p = 1'de bütün deneyler 8 başarı verir; ikisinde de kuramsal ve deneysel varyans 0'dır.",
        "explain": "C(8, 2) = 28 değişmez, ama her dizilişin ağırlığı (1/4)²(3/4)⁶ olur. p = 0 veya 1 olduğunda model rastlantısal bir sonuç üretmez; yalnız tek mümkün sonuç kalır. p, n, M veya tohum değiştiğinde eski örneklem temizlenir; k yalnız hangi sütunu okuduğunu değiştirir.",
        "id": "deney-agirliklari-degistir-sonra-sinir-durumunu-dene"
      },
      {
        "title": "Tek ve çift hücreler",
        "predict": "İlk 64 satıra bir satır daha ekleyince yeni satırdaki bütün katsayılar tek mi olur?",
        "do": "Kalanlardan fraktal bölümünde Sıfırla'ya bas: R = 64, p = 2. Son satır ve toplam sayım kutularını oku. R'yi 65 yap. Sonra Asal modül p = 3 seçip p kuvveti satır düğmesine bas.",
        "observe": "R = 64'te toplam 729 / 2080, son satır sayımı / Lucas sonucu 64 / 64. R = 65'te yeni son satır n = 64 yalnız 2 tek katsayı içerir. p = 3 ve p kuvveti satır ile R = 81 olur: toplam 1296 / 3321, son satır 81 / 81.",
        "explain": "63 = 111111₂ için ∏(nᵢ + 1) = 2⁶ = 64; 64 = 1000000₂ için yalnız 2. İlk 2⁶ satırdaki toplam tek katsayı sayısı 3⁶ = 729'dur. p = 3'te R = 3⁴ olduğundan toplam [3·4/2]⁴ = 1296 olur. Bunlar piksel sayısı değil, matematiksel hücre sayılarıdır.",
        "id": "deney-bir-satir-ekle-dolu-kenari-delik-bir-kenara-cevir"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir satır bir kuvveti saklar",
      "body": "n = 64 satırındaki bütün katsayıların toplamı tam 18.446.744.073.709.551.616'dır: 2⁶⁴. Bu tek satır, 64 farklı öğenin tüm alt kümelerini sayar. Hiçbirini seçmemek ve hepsini seçmek de bu sayıya dahildir; iki kenardaki 1'ler bu iki seçimin izidir."
    },
    {
      "title": "İkiye büyüt, üç kat hücre yak",
      "body": "p = 2 için ilk 64 satırda 729, ilk 128 satırda 2187 tek katsayı vardır. Satır sayısı ikiye katlanırken aydınlık hücreler üçe katlanır. Sonsuz ölçekte ortaya çıkan Sierpiński üçgeninin benzerlik boyutu log 3 / log 2 ≈ 1,585'tir; ekrandaki sonlu hücre tablosunu tek başına sonsuz bir fraktal sanmamak gerekir."
    },
    {
      "title": "Bir asal sayı kendi satırına imza atar",
      "body": "n = 7 satırı 1, 7, 21, 35, 35, 21, 7, 1'dir; içteki bütün katsayılar 7'ye bölünür. Genel olarak asal p'nin p. satırında bu olur: n = p, p tabanında 10'dur; 0 < k < p için Lucas çarpımında C(0, k) = 0 çıkar. Kalanlardan fraktal sekmesinde p = 7, R = 8 ile son satırda yalnız iki aydınlık hücre görürsün."
    }
  ],
  "worked": {
    "title": "Beş adım, iki sağ dönüş",
    "prompt": "Beşinci satırda iki sağ dönüşle ulaşılan noktaya kaç yol gelir?",
    "result": "Hedefe 4 + 6 = 10 yol gelir. İki sağ dönüşün hangi adımlarda yapılacağını seçmek de C(5,2) = 10 sonucunu verir.",
    "steps": [
      "Son adım sağa ise ilk dört adımda yalnız bir sağ dönüş gerekir. Bunun C(4,1) = 4 yolu var.",
      "Son adım sola ise ilk dört adımda iki sağ dönüş gerekir. Bunun C(4,2) = 6 yolu var."
    ]
  },
  "misconceptions": [
    {
      "myth": "C(8, 3), üç kişinin hangi sırayla seçildiğini de sayar.",
      "truth": "Kombinasyon sırayı saymaz. Sıra önemli olsaydı 8·7·6 = 336 düzen olurdu; her ekip 3! = 6 kez sayıldığı için 336/6 = 56 farklı ekip vardır."
    },
    {
      "myth": "Her Pascal satırını toplamına bölerek her p için binom dağılımını bulurum.",
      "truth": "C(n, k)/2ⁿ yalnız p = 1/2 için doğrudur. Diğer p değerlerinde katsayıyı pᵏ(1 − p)ⁿ⁻ᵏ ile ağırlıklandırmak gerekir; deneylerin bağımsız ve aynı başarı olasılıklı olması da şarttır."
    },
    {
      "myth": "Deney ortalaması kuramla aynıysa örneklemde hata yoktur.",
      "truth": "Aynı ortalama farklı dağılımlarda ve farklı varyanslarda oluşabilir. Varsayılan 1000 deneyde ortalama tam 4,000 iken varyans 2,086 çıkar; kuram 2,000'dir. Bir özelliğin eşleşmesi bütün dağılımın eşleşmesi değildir."
    },
    {
      "myth": "R = 64, üçgenin 64. satırına kadar demektir.",
      "truth": "Fraktal sekmesinde R satır sayısıdır: R = 64, n = 0,…,63 demektir. İlk sekmedeki Satır n ise doğrudan satır numarasıdır. Lucas hesabında son satır için n = R − 1 kullanılmalıdır."
    }
  ],
  "glossary": [
    {
      "term": "Kombinasyon",
      "definition": "n farklı öğeden k tanesini sıra gözetmeden seçme; seçim sayısı C(n, k)'dır."
    },
    {
      "term": "Binom katsayısı",
      "definition": "(x + y)ⁿ açılımında xⁿ⁻ᵏyᵏ teriminin katsayısı olan C(n, k) sayısı."
    },
    {
      "term": "Bernoulli denemesi",
      "definition": "Başarı ve başarısızlık diye adlandırılan iki sonucu bulunan, başarı olasılığı p olan tek deneme."
    },
    {
      "term": "Binom dağılımı",
      "definition": "n bağımsız, aynı p değerli Bernoulli denemesindeki toplam başarı sayısının dağılımı."
    },
    {
      "term": "Varyans",
      "definition": "Bir değişkenin ortalamasından kareli sapmasının beklenen değeri; yayılımın bir ölçüsü."
    },
    {
      "term": "Modüler aritmetik",
      "definition": "Sayıları belirli bir modülle bölümünden kalanlara göre karşılaştıran aritmetik."
    },
    {
      "term": "Lucas teoremi",
      "definition": "Asal modülde binom katsayısının kalanını, ilgili tabandaki basamak katsayılarının çarpımıyla veren teorem."
    },
    {
      "term": "Tohum",
      "definition": "Yalancı rastgele sayı üreticisini aynı diziyle yeniden başlatmayı sağlayan başlangıç değeri."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Ayrık Matematik</strong>'te aynı nesneyi iki yoldan saymak bir kanıt yöntemidir. Pascal bağıntısı bu yöntemin bir örneği; seçilen k öğeyle seçilmeyen n − k öğeyi eşlemek ise bir <strong>birebir eşleme</strong> kanıtıdır. <strong>Olasılık</strong> dersinde (1 − p + pz)ⁿ bir olasılık üreteç fonksiyonuna dönüşür: zᵏ katsayısı P(X = k)'dır. z'ye göre türev alıp z = 1 koymak E[X] = np'yi verir; ikinci türev E[X(X − 1)] = n(n − 1)p²'yi üretir. Buradan Var(X) = E[X(X − 1)] + E[X] − E[X]² = np(1 − p) elde edilir.",
      "<strong>Sayılar Teorisi</strong>'nde asal p için (1 + x)ᵖ ≡ 1 + xᵖ (mod p) bağıntısı başlangıç noktasıdır. n'yi p tabanındaki basamaklarıyla yazıp (1 + x)ⁿ'yi ∏(1 + x<sup>pⁱ</sup>)<sup>nᵢ</sup> biçiminde, mod p altında ayırdığında Lucas'ın basamak çarpımı görünür. Böylece aynı üçgen; kombinatorik, olasılık ve sonlu cisimler arasında geçit olur. Büyük n için uygun koşullarda binom dağılımının normal dağılıma yaklaşması da merkezi limit teoremine açılan başka bir kapıdır; p = 0 veya 1 gibi uç durumlar bu yaklaşımın dışında kalır."
    ],
    "topics": [
      "Ayrık matematik ve birebir eşleme",
      "Olasılık üreteç fonksiyonları",
      "Beklenen değer ve kovaryans",
      "Asal modüller ve sonlu cisimler",
      "Lucas teoremi",
      "Merkezi limit teoremi"
    ]
  },
  "quiz": [
    {
      "question": "Altı adımın yalnız birinde sağa dönülecek. Hedefe kaç yol gelir?",
      "answer": 1,
      "options": [
        "5 yol",
        "6 yol",
        "2 yol",
        "12 yol"
      ],
      "explanation": "Tek sağ dönüş için altı adımdan herhangi birini seçebilirsin."
    },
    {
      "question": "n = 8 ve p = 1 olan binom deneyinde hangi sonuç beklenir?",
      "options": [
        "Ortalama 4, varyans 2",
        "Ortalama 8, varyans 8",
        "Ortalama 8, varyans 0",
        "Başarı sayısı 0 ile 8 arasında eşit olasılıklıdır"
      ],
      "answer": 2,
      "explanation": "Her deneme kesin başarıdır, dolayısıyla X her zaman 8'dir. Ortalama np = 8; varyans np(1 − p) = 0. Dağılımın rastlantısal yayılımı kalmaz."
    },
    {
      "question": "p = 2 iken n = 10 = 1010₂ satırında kaç tek katsayı vardır?",
      "options": [
        "2 tek katsayı",
        "4 tek katsayı",
        "10 tek katsayı",
        "11 tek katsayı"
      ],
      "answer": 1,
      "explanation": "Lucas sayımı (1 + 1)(0 + 1)(1 + 1)(0 + 1) = 4 verir. k'nın 1 basamakları n'nin iki tane 1 basamağına yerleşebilir: k = 0, 2, 8, 10. Fraktal sekmesinde bu satır için R = 11 seçilir."
    }
  ],
  "next": [
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Çok sayıda bağımsız denemenin çan eğrisine nasıl yaklaştığını merkezi limit deneyinde izle."
    },
    {
      "href": "rastgele-yuruyus.html",
      "title": "Rastgele Yürüyüş",
      "why": "n adımda sağa gidiş sayısı binomdur; son konumun 2X − n ile ilişkisini kur."
    },
    {
      "href": "fibo+pascal.html",
      "title": "Fibonacci ve Pascal",
      "why": "Sığ köşegen toplamlarını kare ve domino döşemelerini iki yoldan sayarak kanıtla; renkli sayımdan üreteç fonksiyonuna geç."
    },
    {
      "href": "kombinatorik-ve-sayma.html",
      "title": "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan",
      "why": "Üçgendeki sayılar birer seçim sayısıdır. Permütasyon, tekrarlı seçim, içerme–dışlama ve Catalan sayıları tek tek sayılarak formülle karşılaştırılır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · College Algebra 2e, Binomial Theorem",
      "url": "https://openstax.org/books/college-algebra-2e/pages/9-6-binomial-theorem",
      "note": "Kombinasyon, binom açılımı, katsayı simetrisi ve Pascal üçgeni; açık ders kitabı."
    },
    {
      "title": "OpenStax · Introductory Statistics 2e, Binomial Distribution",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution",
      "note": "Binom modelinin bağımsızlık ve sabit olasılık koşulları; ortalama ve varyans."
    },
    {
      "title": "Romeo Meštrović · Lucas teoremi üzerine araştırma derlemesi",
      "url": "https://arxiv.org/abs/1409.3820",
      "note": "1878 tarihli sonuç, asal taban basamakları ve modüler binom katsayıları; teknik ileri okuma."
    },
    {
      "title": "Wolfram MathWorld · Pascal's Triangle",
      "url": "https://mathworld.wolfram.com/PascalsTriangle.html",
      "note": "Tarihsel adlandırmalar ve Pascal'ın 1665'te yayımlanan eseri; üçgen üzerine ek özdeşlikler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir üçgende farklı yolların sayısını her yolu çizmeden nasıl bulursun?",
    "intro": "Tepeden başlayıp her adımda sola veya sağa doğru bir alt sıraya iniyorsun. Başka bir yürüyüşçüyle aynı noktaya farklı yollardan varabilirsin. Hangi adımlarda sağa döndüğünüzü yazmanız yolları ayırt etmeye yeter.",
    "lens": "Sarı hedefe giden son çizginin rengini izle. Son adımda sağa inen bir yürüyüşçü hedefin hangi üst komşusundan gelir?",
    "practice": "Yolları hedefte birleştir",
    "takeaway": "Pascal üçgenindeki sayı, bir dizi kararda hangi adımları seçeceğini kaç farklı biçimde belirleyebildiğini gösterir. Seçimlerin olasılığı için her yolun ağırlığını da bilmek gerekir."
  },
  "moments": {
    "İki kez": {
      "at": 545,
      "question": "Şimdiye dek tamamlanan üç yol hedefe hangi taraftan girdi?",
      "description": "İlk üç yolun son adımı sola. Üçü de sağ üstten geliyor. Son sağ dönüşünü son adıma bırakan yollar henüz tamamlanmadı."
    },
    "Bir kez": {
      "at": 780,
      "question": "Üç yol tamamlandığına göre son yolun tek sağ dönüşü hangi adımda olmalı?",
      "description": "İlk üç yol sağa dönüşünü ilk üç adımdan birinde kullandı. Dördüncü yol son adımda sağa inerek hedefe sol üstten katılacak."
    }
  }
};
