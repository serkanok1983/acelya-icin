window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ayrik-olasilik-dagilimlari"] = {
  "slug": "ayrik-olasilik-dagilimlari",
  "title": "Ayrık Olasılık: Binom, Poisson ve Geometrik",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "Üç atışa bir atış daha ekle. Tam iki yazı gelme olasılığı değişecek mi? Dizileri say, sonra ilk yazıya kadar bekleme süresini ölç.",
  "hook": "Dört atışta iki yazı gelmesinin altı yolu var. Üç atışta yalnızca üç. Atış sayısını bir artırdığında bu olayı görme şansını da ikiye katladın mı?",
  "predict": "Kaç şeritte tam iki sarı nokta bulacaksın? Bu şeritler bütün olası sıraların ne kadarını oluşturacak?",
  "transfer": {
    "prompt": "Dört bağımsız denemede başarı olasılığı her seferinde dörtte bir. İlk başarıyı dördüncü denemede görmekle dört denemede tam bir başarı görmek eşit olasılıklı mı?",
    "answer": "İlk başarı dördüncüdeyse sıra sabittir. Olasılık (3/4)³ × 1/4 = 27/256. Tek başarı dört konumdan herhangi birinde olabilir. Her konumun olasılığı aynı olduğu için ikinci olasılık dört katına, 108/256’ya çıkar."
  },
  "bigIdea": "Kaç deneme yapacağını baştan biliyorsan başarı sayısını binomla modelleyebilirsin. İlk başarıyla duruyorsan bekleme süresine bakarsın. Sabit bir sürede gerçekleşen olayları saymak içinse uygun koşullarda Poisson dağılımını kullanırsın.",
  "story": [
    "İki arkadaş birer kâğıda aynı dört atışın sonucunu yazıyor. Biri yalnızca “iki yazı” diyor. Öteki “yazı, tura, tura, yazı” diye sıralıyor. İkinci kâğıttan ilkini çıkarabilirsin. Peki ilkinden ikincisini geri elde edebilir misin?",
    "Dördüncü atışı bir an için elinle kapat. Görünen üç atışta iki yazı varsa son atışın tura gelmesi gerekir. Yalnız bir yazı varsa sonuncu yazı olmalı. İlk üç atışta bu iki durumun her birine üçer farklı sırayla ulaşabilirsin. Altının nereden geldiğini şimdi biliyorsun.",
    "Aynı kâğıtta ilk yazının yerini işaretle. Artık iki yazı içeren şeritlerin hepsi aynı yanıtı vermiyor. Biri daha ilk atışta, bir başkası üçüncüde yazı gösteriyor. Veriye sorduğun soru değişince birlikte saydığın sıralar da değişti."
  ],
  "core": [
    {
      "heading": "Bir sıradan bütün sıralara",
      "body": "Dört bağımsız atışta tam iki yazı istiyorsun. Yazı olasılığı her seferinde p ise belirli bir sıranın olasılığı p²(1 − p)² olur. İki yazı içeren altı sıra birbirini dışlar. Bu yüzden tek sıra için bulduğun olasılığı altıyla çarparsın. Binom dağılımı aynı hesabı n denemedeki k başarı için yapar.",
      "formula": "P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ  ·  E[X] = np,  Var(X) = np(1 − p)",
      "formulaNote": "Grafikte n ≤ 40. Merkezi limit teoremi n büyükken binomu normal eğriyle yaklaşık hesaplamanın temelidir."
    },
    {
      "heading": "Yazıların yerini seç",
      "body": "Atış sıralarını dört boş kutu gibi düşün. Yazı gelecek iki kutuyu seçince öbürlerinin tura olacağı kesindir. İlk kutu için dört, ikinci için üç seçeneğin var. İkinci ve üçüncü kutuları hangi sırayla işaretlediğin sonucu değiştirmez. 4 × 3 seçimi ikiye bölerek altı farklı şerit elde edersin.",
      "formula": "C(n, k) = n!/(k!(n − k)!)  ·  adil para: P(7 yazı) = C(10, 7)/2¹⁰",
      "formulaNote": "Adil para için tüm sıralar eş olasılıklı. <a href='#binom-yedi-atolyesi'>On atışta yedi yazı</a> örneğinde 120 sırayı 1.024’e böl."
    },
    {
      "heading": "Sürenin sabit olduğu sayımlar",
      "body": "Bir saatte gelen ileti sayısını düşün. Birbirinden ayrı zaman aralıklarındaki sayımlar bağımsız, ortalama geliş hızı sabit olsun. Çok kısa bir aralıkta aynı anda birden çok ileti gelmesini ihmal edebiliyorsan Poisson modeli uygun olabilir. λ, incelediğin sürede beklediğin toplam sayıdır. Süreyi iki katına çıkarırsan λ da iki katına çıkar.",
      "formula": "P(X = k) = e<sup>−λ</sup> λᵏ/k!  ·  lim<sub>n→∞</sub> B(n, λ/n, k) = Poisson(λ, k)",
      "formulaNote": "Bağımsızlık ve sabit λ şarttır. Aşırı yoğun trafik veya ardışık arızalar modeli bozar."
    },
    {
      "heading": "İlk yazıya kadar beklemek",
      "body": "İlk yazının dördüncü atışta gelmesi için önce üç tura, sonra bir yazı gerekir. Olasılık (1 − p)³p olur. İlk üç denemenin başarısız olduğunu zaten biliyorsan sıradaki yazının olasılığı yine p’dir. Sabit olasılıklı bağımsız denemelerde bu özelliğe belleksizlik denir.",
      "formula": "P(X = k) = (1 − p)<sup>k−1</sup> p  ·  P(X > m + k′ | X > m) = P(X > k′)",
      "formulaNote": "Belleksizlik yalnızca geometrik (sürekli dünyada üstel) bekleme sürelerine özgüdür; parayı «ısıttığına» inanmak bu modelle çelişir."
    }
  ],
  "lab": {
    "intro": "<a href='#binom-yedi-atolyesi'>On atış için tahminini kaydet</a>. Önce bir çubuğun yüksekliğini, sonra solundaki çubukları da katarak toplamı oku. Bir sonraki deneyde deneme sayısını, sonrakinde bekleme süresini incele.",
    "experiments": [
      {
        "title": "Yedi yazı: içgüdü ile kombinatorik",
        "predict": "Adil bir parayla on atışta tam yedi yazı gelme olasılığı %2’ye mi, %12’ye mi daha yakındır?",
        "do": "<a href='#binom-yedi-atolyesi'>Atölyede</a> tahminini kaydet. 50.000 denemenin sonucunu Binom bölümünde n = 10, p = 0,50 ve k = 7 için gördüğün değerlerle karşılaştır.",
        "observe": "Tam yedi yazı olasılığı 120/1.024 ≈ %11,72. Yedi veya daha az yazı olasılığı yaklaşık %94,53. Benzetimdeki oran ilk sayıya yakın çıkar.",
        "explain": "Yedi yazının yerlerini 120 farklı biçimde seçebilirsin. Tek çubuğun payını bu sayı belirler. Soldaki çubukları da eklersen en fazla yedi yazı saymış olursun."
      },
      {
        "title": "Poisson ile binom sınırı",
        "predict": "İki sayımın ortalaması 3 ise tam üç olayın olasılığı da aynı olmak zorunda mı?",
        "do": "Poisson bölümünde λ = 3 ve k = 3 seç. Yüz denemelik binom modeliyle Poisson çubuklarını karşılaştır.",
        "observe": "Poisson modelinde olasılık yaklaşık 0,2240. Binom modelinde yaklaşık 0,2275. İki modelin ortalaması da 3.",
        "explain": "Binomda p = 3/100. Varyans 3 × 0,97 = 2,91 iken Poisson modelinde 3. Aynı ortalamayı koruyup deneme sayısını artırdığında p küçülür ve iki dağılım birbirine yaklaşır."
      },
      {
        "title": "Geometrik belleksizlik sınaması",
        "predict": "İlk beş denemede başarı görmediysen sonraki üçünde de görememe olasılığın değişti mi?",
        "do": "Geometrik bölümünde p = 0,25 ve k′ = 3 seç. Beklediğin deneme sayısını gösteren m değerini 0, 5 ve 15 yap.",
        "observe": "Üçünde de ek üç denemede başarı görmeme olasılığı 0,75³ ≈ 0,4219. Koşullu ve koşulsuz olasılıklar arasındaki fark sıfır.",
        "explain": "İlk beş denemede başarı olmadığını zaten biliyorsun. 0,75⁸ değerini 0,75⁵ değerine böldüğünde geriye yalnızca üç yeni denemenin çarpanı kalır."
      },
      {
        "title": "p değişince binom şekli",
        "predict": "Yazı gelme olasılığı %20 iken iki yazı görmekle %80 iken sekiz yazı görmek arasında nasıl bir ilişki var?",
        "do": "Binom bölümünde n = 10 seç. Önce p = 0,20 ve k = 2, ardından p = 0,80 ve k = 8 ile çalış.",
        "observe": "Ortalama 2’den 8’e geçer. İki seçili çubuk da yaklaşık %30,20 yüksekliktedir.",
        "explain": "İlk düzende iki yazı ve sekiz tura, ikincide iki tura ve sekiz yazı var. Yüzlerin adlarını değiştirince her sıranın diğer düzende aynı olasılıkla bir karşılığı bulunur."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı oran, farklı soru",
      "body": "Üç atışta iki yazı en olası iki sonuçtan biri. Dört atışta tek başına en olası sonuç oluyor. İkisinde de olasılığı tam %37,5."
    },
    {
      "title": "Beklemenin ortalaması 1/p",
      "body": "Geometrik beklenen değer 1/p: p = 0,25 iken ortalama dört deneme, p = 0,01 iken ortalama yüz deneme. Bu, Monte Carlo'da «kabul edilene kadar dene» döngüsünün beklenen maliyetidir. Varyans (1−p)/p² olduğundan beklenen değer büyüdükçe dalgalanma da büyür; uzun sağ kuyruk, kimi koşularda ilk başarı için ortalamadan çok daha uzun beklenebileceğini gösterir."
    },
    {
      "title": "Büyük n'de ikiz dağılım",
      "body": "Bir fabrikada 10 000 üründen 30'u hatalıysa hata oranı p = 0,003'tür. Tam hata sayısı binom, ama n büyük p çok küçükken Poisson(λ) ile λ = np = 30 hesaplamak daha kolaydır. Sayfadaki B(100, λ/100) daha küçük bir camdır; yine de Poisson çubuğu ile mor kesikli çubuğun örtüşmesi, limitin nasıl çalıştığını gözle görülür kılar."
    }
  ],
  "worked": {
    "title": "İki yüz parçada kaç kusur beklersin?",
    "prompt": "Bir fabrikada her parça diğerlerinden bağımsız olarak %2 olasılıkla kusurlu çıkıyor. 200 parçada tam beş kusurlu görme olasılığı ile en fazla beş kusurlu görme olasılığını hesapla. İlk kusursuz parçayı bulmak için ortalama kaç parça incelemek gerekir? Poisson sekmesinde λ = 4 ve k = 5 seçerek ilk hesabına bir yaklaşım bul.",
    "steps": [
      "Kusurlu parça sayısına X diyelim. Her parça bağımsız olarak %2 olasılıkla kusurlu. Ortalama 200 × 0,02 = 4 parça, varyans 200 × 0,02 × 0,98 = 3,92.",
      "Tam beş kusurlu için P(X = 5) = C(200, 5) × (0,02)⁵ × (0,98)¹⁹⁵ ≈ 0,157879. Poisson yaklaşımı e⁻⁴ × 4⁵/5! ≈ 0,156293 verir. Yaklaşım bu örnekte tam binom olasılığından yaklaşık 0,16 yüzde puan daha düşüktür.",
      "En fazla beş kusurlu için 0, 1, 2, 3, 4 ve 5 kusurlu olasılıklarını topla. Bu altı binom teriminin toplamı yaklaşık 0,786722 olur. Poisson sekmesindeki kesikli çubuk 100 denemelik ayrı bir karşılaştırmadır.",
      "İlk kusursuzda durulan incelemede her denemenin başarı olasılığı 0,98’dir. Geometrik dağılım ilk başarıyı da sayar. Ortalama deneme sayısı 1/0,98 ≈ 1,0204’tür."
    ],
    "result": "Tam beş kusurlu parça olasılığı %15,79, beş veya daha az kusurlu parça olasılığı %78,67’dir. İlki grafikte tek çubuğun, ikincisi sıfırdan beşe kadar altı çubuğun toplamıdır. İlk kusursuz parçayı görmek için ortalama 1,02 parça incelenir. Burada aranan olay değiştiği için başarı olasılığı da 0,02’den 0,98’e değişir."
  },
  "misconceptions": [
    {
      "myth": "Başarılı sıra sayısı iki katına çıkarsa olasılık da iki katına çıkar.",
      "truth": "Eş olasılıklı sıraların toplamını da say. Dört atıştaki 6/16 ile üç atıştaki 3/8 aynı orandır."
    },
    {
      "myth": "Geometrik dağılım her zaman «başarısızlık sayısını» ölçer.",
      "truth": "Bu sayfada <var>X</var> ilk başarının deneme numarasıdır (k = 1, 2, …). Birçok kaynakta «geometrik» etiketi başarıdan önceki başarısızlık sayısına da verilir; o durumda pmf (1−p)ᵏp şeklinde k = 0, 1, … ile yazılır ve beklenen değer (1−p)/p olur. Formüle bakmadan «geometrik» demek yanıltıcıdır; burada her zaman ilk başarı sırası kullanılır."
    },
    {
      "myth": "Binomda p = 0,5 iken «k = 7» ile «en fazla 7» aynı olasılıktır.",
      "truth": "P(X = 7) = 0,1172 (%11,72) tek bir noktadır; P(X ≤ 7) = 0,9453 (%94,53) yedi ve altındaki tüm k değerlerinin toplamıdır. Adil parada çoğu sonuç zaten yedi veya daha az yazı içerir; birikimli pay %61,72 değil %94,53'tür. «Tam k» ile «en fazla k» kartları farklıdır."
    }
  ],
  "glossary": [
    {
      "term": "Binom dağılımı",
      "definition": "n bağımsız denemede, her birinde başarı olasılığı p sabitken başarı sayısının dağılımı; ortalama np, varyans np(1 − p)."
    },
    {
      "term": "Poisson dağılımı",
      "definition": "Birim sürede ortalama λ olay sayısı; P(X = k) = e⁻λ λᵏ/k!, ortalama ve varyans λ."
    },
    {
      "term": "Geometrik dağılım (ilk başarı)",
      "definition": "İlk başarıya kadar deneme sayısı X; P(X = k) = (1 − p)ᵏ⁻¹p, E[X] = 1/p."
    },
    {
      "term": "Belleksizlik",
      "definition": "Geçmiş bekleme süresi, kalan ek bekleme dağılımını değiştirmez: P(X > m + k′ | X > m) = P(X > k′)."
    },
    {
      "term": "Olasılık kütle fonksiyonu (pmf)",
      "definition": "Ayrık bir değişkenin her olası değerdeki olasılığı; tüm değerlerin toplamı 1."
    },
    {
      "term": "Birikimli dağılım (cdf)",
      "definition": "P(X ≤ k): değişkenin k veya daha küçük çıkma olasılığı; ayrık durumda pmf'nin k'ya kadar toplamı."
    },
    {
      "term": "Binom–Poisson sınırı",
      "definition": "n → ∞, p = λ/n iken B(n, p) olay sayısı Poisson(λ)'ya yaklaşır; sayfada B(100, λ/100) ile gösterilir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede binom «para atışı» örneğiyle gelir; üniversite <strong>Olasılılık</strong> veya <strong>İstatistik</strong> dersinde aynı üç dağılım moment üreten fonksiyonlar, eklem formülleri ve limit teoremleriyle yeniden kurulur. Binomun doğal eşleniği beta–binom güncellemesidir (Bayes sayfası); Poisson süreçleri <strong>stokastik süreçler</strong> ve kuyruk kuramının girişidir; geometrik, geometrik serinin kesilme süresi ve güvenilirlik teorisinde tekrar eden deneme modellerine bağlanır.",
      "<strong>Hipotez testi</strong> ve <strong>güven aralığı</strong> sayfalarında binom oranları (kalite kontrolde tahmini kusur payı) ve Poisson oranları (seyrek olay sayımı) doğrudan test edilir. Normal dağılım binomun büyük n limitidir; merkezi limit teoremi örneklem ortalamasına uygulanır, geometrik bekleme süresinin kendisi değil. Kombinatorik sayma C(n, k) ve çarpma ilkesi olmadan binom formülü eksik kalır."
    ],
    "topics": [
      "Moment üreten fonksiyonlar",
      "Negatif binom (başarısızlık sayısı)",
      "Poisson süreçleri ve üstel bekleme",
      "Kalite kontrol ve p-chart",
      "Merkezi limit ve normal yaklaşım",
      "Hipotez testleri (oran ve sayım)"
    ]
  },
  "quiz": [
    {
      "question": "Adil bir parayı dört kez attın. Tam iki yazı geldiğini biliyorsun. İlk atışın yazı olma olasılığı kaçtır?",
      "options": [
        "1/4",
        "3/8",
        "1/2",
        "2/3"
      ],
      "answer": 2,
      "explanation": "İki yazı içeren altı sıra var. İlk atış yazıysa öteki yazı için üç yer kalır. İlgilendiğin altı sıranın üçünde ilk atış yazıdır."
    },
    {
      "question": "λ = 3, k = 3 için Poisson kuramı 0,2240 verirken B(100, 0,03) yaklaşımı 0,2275 ise hangi yorum doğrudur?",
      "options": [
        "Poisson her zaman binomdan büyüktür",
        "İkisi aynı modeldir, fark yuvarlamadır",
        "n = 100 sabit iken küçük bir fark beklenir; limit n → ∞ iken kapanır",
        "λ = 3 çok büyük olduğu için Poisson geçersizdir"
      ],
      "answer": 2,
      "explanation": "Poisson binomun limitidir; sonlu n'de küçük sapma normaldir. Sayfa farkı −0,0034 yazar; λ büyüdükçe genelde yaklaşma sürer."
    },
    {
      "question": "Geometrik sekmede m = 5 başarısızlık koşulu varken k′ = 3 için koşullu ve marjinal P(X > ·) değerleri neden özdeş kalır?",
      "options": [
        "Çünkü p = 0,25 küçüktür",
        "Belleksizlik: geçmiş bekleme kalan ek beklemeyi kaydırmaz",
        "m = 5 özel bir sihirli sayıdır",
        "Çünkü geometrik dağılım simetriktir"
      ],
      "answer": 1,
      "explanation": "(1−p)ᵐ⁺ᵏ′/(1−p)ᵐ = (1−p)ᵏ′ özdeşliği koşulluyu marjinalle eşitler; kart farkı ≈ 0 yazar."
    }
  ],
  "next": [
    {
      "href": "kombinatorik-ve-sayma.html",
      "title": "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan",
      "why": "İki yazının yerlerini seçerken hangi sıraları iki kez saydığını bir tokalaşma tablosunda görebilirsin."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım ve Merkezi Limit Teoremi",
      "why": "Büyük n'de binom çan eğrisine yaklaşır; örneklem ortalamalarının dağılımı aynı kökten gelir."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Koşullu olasılık P(A | B) geometrik belleksizlikte ve güncellemede yeniden doğar."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Binom ve Poisson oranları gerçek veride hipotez testi ve güven aralığına gider."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Introductory Statistics 2e",
      "url": "https://openstax.org/details/books/introductory-statistics-2e",
      "note": "Binom, Poisson ve geometrik dağılım bölümleri; açık ders kitabı (İngilizce)."
    },
    {
      "title": "MIT OCW 18.05 · Discrete Random Variables",
      "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/resources/mit18_05_s22_class04-prep-a_pdf/",
      "note": "4a ders notunda olasılık kütle fonksiyonu, binom ve geometrik dağılımlar örneklerle kuruluyor (İngilizce)."
    },
    {
      "title": "Wikipedia · Poisson dağılımı",
      "url": "https://en.wikipedia.org/wiki/Poisson_distribution",
      "note": "Tanım, binom limiti ve uygulama alanları (İngilizce)."
    },
    {
      "title": "NIST/SEMATECH · Binomial Distribution",
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm",
      "note": "Tam k başarının olasılığını veren formül ile k’ya kadar olan olasılıkların toplamı. Kalite kontrol örneğindeki iki hesabı karşılaştırabilirsin (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Dört atış": {
      "at": 500,
      "question": "İlk atışı tura olan şeritlerde iki yazı sütununa üç sıra geldi. Üstte kalan şeritlerden kaçında ilk noktadan sonra tam bir sarı daha var?",
      "description": "Sekiz şerit yerini buldu. İki yazı sütununda üç şerit var. İlk atışı yazı olan sekiz şerit yukarıda bekliyor."
    },
    "Üç atış": {
      "at": 500,
      "question": "İki yazı sütununda tek şerit duruyor. Yukarıda bekleyen dört şeritten hangileri bu şeride katılacak?",
      "description": "İlk atışı tura olan dört şerit dağıldı. Tura, yazı, yazı sırası iki yazı sütununda. Dört şerit henüz yukarıda."
    }
  }
};
