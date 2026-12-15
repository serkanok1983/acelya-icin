window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["turev"] = {
  "predict": "Vagonun konumu t² metre. İlk fotoğrafı sabit tutup ikinciyi ona yaklaştırırsan iki kare arasındaki ortalama hız hangi değere yaklaşır?",
  "transfer": {
    "prompt": "Düz bir rayda sabit süratle ilerleyen bir oyuncak, işaretli noktadan geçiyor. İşarete olan uzaklığını zamana karşı çizersen geçiş anında grafiğin eğimi nedir?",
    "answer": "Yaklaşırken uzaklık saniye başına sürat kadar azalır, uzaklaşırken aynı miktarda artar. Soldan ve sağdan gelen eğimler ters işaretlidir. Uzaklık grafiği kesintisiz olsa da köşenin bulunduğu anda tek bir türevi yoktur."
  },
  "slug": "turev",
  "title": "Türev: Anlık Değişimi Yakalamak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir vagonun iki fotoğrafından anlık hızına ulaş. Zaman aralığı daraldıkça tahminin ne zaman iyileştiğini, ekrandaki hesabın ne zaman bozulduğunu gözle.",
  "hook": "Raydaki vagonu tam birinci saniyede fotoğrafladın. Karede bir metre işaretinin üzerinde görünüyor. Hızını da bu kareden okuyabilir misin? Yanına biraz sonra çekilmiş ikinci bir fotoğraf koy. Fotoğraflar arasındaki süreyi kısalttığında iki konumdan hesapladığın hız nasıl değişiyor?",
  "bigIdea": "Vagonun konumunu zamana karşı çiz. İki noktayı birleştiren doğrunun eğimi, iki kare arasındaki ortalama hızdır. Kareleri birbirine yaklaştırınca bu eğimin bir sınır değeri varsa o andaki hızı bulursun.",
  "story": [
    "Rayın yanına her metreye bir işaret koyduğunu düşün. Birinci saniyede vagon 1 metre, ikinci saniyede 4 metre işaretinde. Bir saniyede üç metre ilerlemiş. Peki aradaki her anda aynı hızla mı gidiyordu?",
    "Kameranın bir buçuk saniyede çektiği kareyi aç. Vagon 2,25 metrede. İlk yarım saniyede 1,25 metre, sonraki yarım saniyede 1,75 metre ilerlemiş. Eşit sürelerde farklı yollar aldığına göre tek bir ortalama, hareketin ayrıntılarını gizliyor.",
    "Birinci saniyeye daha yakın bir kare seçseydin o andaki hız için nasıl bir tahminde bulunurdun? Aynı soruyu grafiğe de sorabilirsin. Bir noktayı yerinde tut. İkinci noktayı birinciye yaklaştırırken aralarından geçen doğrunun nasıl döndüğünü izle."
  ],
  "core": [
    {
      "heading": "İki kare arasındaki hız",
      "body": "Konumun metre cinsinden değeri, saniye cinsinden zamanın karesi olsun. Bunu s(t) = t² diye yazarız. Kronometre 1 saniye gösterdiğinde vagon 1 metreye, 1,5 saniye gösterdiğinde 2,25 metreye ulaşır. Konum farkını süreye bölersen <strong>ortalama hızı</strong> bulursun.",
      "formula": "(2,25 − 1) / (1,5 − 1) = 2,5 m/s",
      "formulaNote": "Grafikte bu iki noktadan geçen doğruya kesen denir. Düşeydeki 1,25 metrelik değişimi yataydaki 0,5 saniyeye böldük. Bulduğumuz hız aynı zamanda kesenin eğimi."
    },
    {
      "heading": "İki kareyi yaklaştırınca",
      "body": "İkinci kareyi ilkinden h saniye sonra çek. Vagonun konumu (1 + h)² metreye ulaşır. İlk konum olan 1’i çıkarınca 2h + h² kalır. İki terimde de h çarpanı var. Süre sıfırdan farklı olduğu için h ile sadeleştirebilirsin.",
      "formula": "[(1 + h)² − 1] / h = (2h + h²) / h = 2 + h",
      "formulaNote": "Aralık 0,1 saniyeyse ortalama hız 2,1 m/s. Aralık 0,01 saniyeye indiğinde 2,01 m/s bulursun. Her adımda 2 m/s’ye ne kadar yaklaştığını h’den okuyabilirsin.",
      "further": "İlk kareyi a saniyede çekersen (a + h)² − a² = 2ah + h² olur. Süreye böldüğünde 2a + h kalır. Aynı hesap, başlangıç anını 0,5 saniye seçtiğinde neden 1 m/s’ye yaklaştığını da açıklar.",
      "more": "İlk kareyi başka bir anda çekersek"
    },
    {
      "heading": "İki yönden tek bir değere",
      "body": "İkinci kareyi daha erken bir andan seçmek için h’ye negatif değer ver. Örneğin h = −0,1 için eğim 1,9 çıkar. Birinci saniyeye iki yandan yaklaştığında da eğimin <strong>limiti</strong> 2 olur. Bu, konumun o andaki <strong>türevi</strong> ve grafiğin o noktadaki teğetinin eğimidir.",
      "formula": "f′(a) = lim<sub>h→0</sub> [f(a + h) − f(a)] / h",
      "formulaNote": "Burada f ölçülen büyüklüğü, a seçtiğin anı, h ise ona göre zaman farkını gösterir. İki farklı kare kullandığın sürece h sıfır olmaz.",
      "further": "Fark bölümünü Dₕ diye yazalım. Limitin L olması, seçtiğin her ε > 0 hata payı için bir δ > 0 bulabilmen demektir. 0 < |h| < δ olan her h için |Dₕ − L| < ε olmalıdır. Vagon örneğinde |Dₕ − 2| = |h| olduğundan δ = ε yeter.",
      "more": "Hata payı ile limitin kesin tanımı"
    },
    {
      "heading": "Eğimler buluşmazsa",
      "body": "Başka bir oyuncak saniyede bir metre sabit süratle gidiyor. Birinci saniyede bir işaretin önünden geçiyor. Bu kez işarete uzaklığı ölç. Uzaklık önce saniyede bir metre azalır, ardından aynı hızla artar. Grafik kesintisizdir ama dönüş noktasında keskin bir köşe vardır.",
      "formula": "Uzaklık = |t − 1|",
      "formulaNote": "Soldan gelen eğim −1, sağdan gelen +1. Ortak bir limit oluşmadığı için uzaklığın o anda türevi yoktur. Oyuncağın kendisi ise aynı yönde ilerlemeyi sürdürür.",
      "further": "İki yandaki ölçümleri tek bir doğruyla birleştirmek köşeyi gizleyebilir. Merkezî fark [f(a + h) − f(a − h)] / (2h), eşit uzaklıklar için sıfır çıkar. Türevin varlığını sınamak için iki yönü ayrı ayrı kontrol et. Limitin sonlu olması da gerekir. √x için sıfırın sağındaki fark bölümü 1/√h olur ve sınırsız büyür.",
      "more": "Merkezî fark köşeyi nasıl gizler?"
    },
    {
      "heading": "Kamera ve bilgisayar ne kadarını ayırt edebilir?",
      "body": "Vagon iki kare arasında bir pikselden az ilerlediğinde yerini ölçmek zorlaşır. Bilgisayar da konumları sınırlı sayıda basamakla tutar. İki konum aynı sayıya yuvarlanırsa hesaplanan fark sıfır çıkar. Bu yüzden aralığı daha da küçültmek hız tahminini bazen kötüleştirir.",
      "formula": "Mutlak hata = |hesaplanan eğim − gerçek türev|",
      "formulaNote": "Örneğin gerçek hız 2 m/s iken 1,99 m/s ve 2,01 m/s tahminlerinin mutlak hatası aynıdır. İkisi de gerçek değerden 0,01 m/s uzakta.",
      "further": "Yeterince düzgün eğrilerde Taylor açılımı, ileri farkın ilk hata terimini f″(a)h/2 olarak verir. Merkezî farkta çift kuvvetli terimler birbirini götürür ve ilk hata terimi f‴(a)h²/6 olur. Bu terimler sıfırdan farklıysa adımı on kat küçültmek kesme hatasını sırasıyla yaklaşık on ve yüz kat azaltır. Çok küçük adımlarda yuvarlama baskın hâle gelebilir.",
      "more": "Taylor açılımı ile hata tahmini"
    }
  ],
  "lab": {
    "intro": "Önce x² ve ileri farkı seç. <strong>Nokta a</strong> ilk karenin zamanını, <strong>Adım |h|</strong> iki kare arasındaki süreyi belirler. İkinci kareyi yaklaştır. Kesen ile teğeti gözle ayırt edemediğin anda mutlak hata kutusunda hâlâ bir fark görüyor musun?",
    "experiments": [
      {
        "title": "x²'de kesen eğimi tam 2 + h, sonra bir sürpriz",
        "predict": "İlk kare birinci saniyede. Sonraki kareyi 0,5 saniye yerine 0,1 saniye sonra çekersen ortalama hızdaki hata kaç kat küçülür? h çok küçükken de aynı düzeni görmeyi bekler misin?",
        "do": "x² ve <strong>İleri fark</strong> ile a = 1 noktasında başla. <strong>Adım |h|</strong> değerini sırayla 0,5, 0,1 ve 0,01 yap. Eğimle mutlak hatayı oku. Sonra h’nin işaretini değiştir. Son olarak |h| = 10⁻⁸ ile iki işareti tekrar dene.",
        "observe": "İlk üç eğim 2,5, 2,1 ve 2,01. İlk aralığı beş kat daraltınca hata da beş kat küçülüyor. h = −0,01 seçersen eğim 1,99 olur. |h| = 10⁻⁸ düzeyinde ise iki yöndeki hataların birbirinden farklı olduğunu görebilirsin.",
        "explain": "Kâğıt üzerinde eğim 2 + h olduğu için hata her iki yönde de |h| kadardır. Bilgisayarda 1 + h ve karesi sınırlı basamakla saklanır. Çıkarma işleminden sonra kalan küçük yuvarlama payı h’ye bölünürken büyür."
      },
      {
        "title": "(sin h)/h → 1: tek yanlı formül, ikinci mertebe",
        "predict": "Açı radyan cinsinden veriliyor. sin x eğrisinin sıfırdaki teğetinin eğimi 1. Adımı on kat küçülttüğünde (sin h) / h oranının 1’e uzaklığı da on kat mı küçülür?",
        "do": "<strong>İleri fark</strong> ile sin x seç ve a = 0 yap. h değerini 1, 0,1 ve 0,01 olarak değiştir. İki küçük adımın mutlak hatalarını karşılaştır. Sonra h’nin işaretini değiştir.",
        "observe": "Eğimler yaklaşık 0,84147, 0,99833 ve 0,99998. Son iki adımın hataları yaklaşık 0,00167 ve 0,0000167. Adımı on kat küçültmek hatayı yaklaşık yüz kat azaltıyor. İşaret değişince sonuç aynı kalıyor.",
        "explain": "Sıfıra yakınken sin h ≈ h − h³/6 olur. h’ye bölünce ilk düzeltme −h²/6 çıkar. Bu terimde h’nin karesi bulunduğundan hata yaklaşık h² ile orantılıdır. İşareti ters çevirince hem sin h hem de h işaret değiştirdiğinden oran korunur."
      },
      {
        "title": "Daha küçük h, daha kötü cevap: eˣ'te iki hata yarışır",
        "predict": "eˣ eğrisinde a = 1 için tam türev e ≈ 2,71828. İleri farkta 10⁻⁴, 10⁻⁸ ve 10⁻¹² adımlarından hangisi en küçük hatayı verir? Merkezî farkta aynı adımı mı seçersin?",
        "do": "eˣ seç, a = 1 ve h &gt; 0 ayarlarını kontrol et. <strong>İleri fark</strong> ile üç adımı dene. <strong>Tüm h değerlerini tara</strong> düğmesine bas. Sonra <strong>Merkezi fark</strong> seç ve hata eğrisinin en alçak bölümünün nasıl kaydığına bak.",
        "observe": "İleri farkta üç hata sırasıyla yaklaşık 0,000136, 0,0000000066 ve 0,000432. En küçük adım en büyük hatayı verdi. Merkezî farkta hata eğrisinin alçak bölümü yaklaşık 10⁻⁵ çevresine kayar.",
        "explain": "Adım büyükken kesenin eğimi teğetin eğiminden uzaktır. Adım çok küçükken birbirine yakın iki yuvarlanmış değerin farkı güvenilirliğini yitirir. Merkezî fark eğrinin iki yanından bilgi aldığı için daha geniş bir aralıkta da iyi bir yaklaşım verebilir."
      },
      {
        "title": "Köşe ve dikey teğet: türevin olmadığı yerler",
        "predict": "|x| eğrisinin köşesinde, h’nin işaretini değiştirirsen eğim nasıl değişir? √x grafiğinde sıfıra sağdan yaklaşırsan eğim sonlu bir sayıya yaklaşır mı?",
        "do": "|x| seçip a = 0 yap. <strong>İleri fark</strong> ile h’nin iki işaretini dene. Sonra <strong>Merkezi fark</strong> seç. Son olarak √x eğrisinde a = 0, ileri fark ve h &gt; 0 ile 1, 0,01, 10⁻⁴ ve 10⁻⁶ adımlarını dene.",
        "observe": "|x| için eğimler solda −1, sağda +1. Merkezî fark 0 gösteriyor. √x eğrisinde sağdaki eğimler ise sırasıyla 1, 10, 100 ve 1000.",
        "explain": "|x| için iki yönün eğimleri farklıdır. Simetrik iki noktayı seçmek bu farkı gizler. √x için eğim √h / h = 1 / √h olur. h sıfıra yaklaşırken eğim sınırsız büyür ve sıfırda dikey bir teğet oluşur."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir kareyi önceden, bir kareyi sonradan seç",
      "body": "Konum t² iken birinci saniyenin iki yanından eşit aralıklarla fotoğraf çek. 0,5 ve 1,5 saniyelerdeki konumlar 0,25 ve 2,25 metre. Aralarında bir saniye var. Bulduğun 2 m/s, tam ortadaki anlık hızla aynı. Bu eşitliğin kübik eğride de sürüp sürmediğini merkezî farkla dene."
    },
    {
      "title": "Bir hesapta çok sayıda eğim",
      "body": "Bir modelin tahmini, çok sayıda ayara bağlı olabilir. Her ayarı tek tek değiştirip sonucu yeniden hesaplamak pahalıdır. <strong>Geri yayılım</strong>, hesap boyunca kullanılan işlemlerin türevlerini zincir kuralıyla sondan başa birleştirir. Böylece bir hatanın her ayara ne kadar duyarlı olduğunu bulabilirsin."
    },
    {
      "title": "Her ölçekte yeni ayrıntı",
      "body": "x² eğrisine yeterince yakından baktığında teğetiyle neredeyse çakışır. Weierstrass fonksiyonunda ise yakınlaştıkça yeni dalgalanmalar görürsün. Grafik her noktada süreklidir ama hiçbir noktada sonlu bir türevi yoktur. Tek bir köşe, sürekli bir grafiğin türevsiz kalmasının yalnızca bir örneğidir."
    }
  ],
  "worked": {
    "title": "İkinci saniyede hız ne kadar?",
    "prompt": "Vagonun konumu s(t) = t² metre. İkinci saniyenin 0,1 saniye öncesindeki ve sonrasındaki karelerden iki ayrı hız tahmini yap. Sonra anlık hızı bul.",
    "steps": [
      "Üç kareyi sırala. t = 1,9 için konum 3,61 metre, t = 2 için 4 metre, t = 2,1 için 4,41 metredir.",
      "Önceki aralıkta ortalama hız (4 − 3,61) / 0,1 = 3,9 m/s. Sonrakinde (4,41 − 4) / 0,1 = 4,1 m/s.",
      "Aralığı istediğin kadar daraltabilmek için h kullan. Fark bölümü [(2 + h)² − 4] / h = (4h + h²) / h = 4 + h olur."
    ],
    "result": "h iki yönden de sıfıra yaklaşırken 4 + h ifadesi 4’e yaklaşır. Vagon ikinci saniyede 4 metre işaretinden 4 m/s hızla geçer. İki sayının birimleri sana hangi büyüklüğü ölçtüğünü söyler."
  },
  "misconceptions": [
    {
      "myth": "h = 0 yazınca 0/0 çıkıyor. Öyleyse türev yok.",
      "truth": "Türev tanımı h sıfıra yaklaşırken oranın nasıl değiştiğini sorar. h sıfırdan farklıyken [(1 + h)² − 1] / h ifadesi 2 + h olur. Bu ifadenin limiti 2’dir."
    },
    {
      "myth": "Türev sıfırsa bir tepe ya da çukur vardır.",
      "truth": "x³ eğrisini sıfırın iki yanında izle. Eğri yükselirken sıfırda teğeti yataylaşır ve eğri yükselmeyi sürdürür. Bir tepe ya da çukur arıyorsan noktanın iki yanındaki değişimin yönünü de incele."
    },
    {
      "myth": "En küçük adım her zaman en iyi sayısal sonucu verir.",
      "truth": "eˣ eğrisinde a = 1 için 10⁻⁸ ve 10⁻¹² adımlarını karşılaştır. Daha küçük adımda konumlar arasındaki fark öylesine küçülür ki yuvarlamanın etkisi hız tahmininde belirginleşir."
    },
    {
      "myth": "Merkezî fark sıfır çıktığına göre teğet yataydır.",
      "truth": "|x| grafiğinde sıfırın iki yanında kalan simetrik noktaların yükseklikleri eşittir. Aralarından geçen doğru yataydır. Köşeden geçen kesenlerin eğimleriyse solda −1, sağda +1 olduğu için ortak bir türev yoktur."
    }
  ],
  "glossary": [
    {
      "term": "Fark bölümü (Dₕ)",
      "definition": "Kesenin eğimi; ileri farkta [f(a+h) − f(a)]/h. a ile a + h arasındaki ortalama değişim hızıdır."
    },
    {
      "term": "Kesen",
      "definition": "Eğri üzerindeki iki noktadan geçen doğru; sayfada turkuaz çizgi. Eğimi fark bölümüdür."
    },
    {
      "term": "Teğet",
      "definition": "(a, f(a)) noktasından geçen ve eğimi f′(a) olan doğru; h → 0'da kesenlerin vardığı konum. Sayfada mor kesikli çizgi."
    },
    {
      "term": "Limit (ε–δ)",
      "definition": "lim D<sub>h</sub> = L demek: her ε &gt; 0 için, 0 &lt; |h| &lt; δ olan her h'de |D<sub>h</sub> − L| &lt; ε sağlayan bir δ &gt; 0 vardır."
    },
    {
      "term": "Tek yanlı türev",
      "definition": "Fark bölümünün yalnız h &gt; 0 (sağ türev) ya da yalnız h &lt; 0 (sol türev) iken limiti; türev, ikisi var, sonlu ve eşitse vardır."
    },
    {
      "term": "Kesme hatası",
      "definition": "Fark bölümünün tam aritmetikte bile f′(a)'dan sapması; Taylor açılımında atılan terimlerden gelir: ileri farkta h ile, merkezi farkta h² ile orantılı."
    },
    {
      "term": "Yuvarlama hatası",
      "definition": "Sayıların sonlu basamakla saklanmasından doğan hata; birbirine yakın iki değer çıkarılınca büyür ve fark bölümünde yaklaşık ε·|f(a)|/|h| olur."
    },
    {
      "term": "Makine epsilonu (ε)",
      "definition": "1 ile ondan büyük ilk çift duyarlıklı sayı arasındaki fark: ε = 2<sup>−52</sup> ≈ 2.22·10<sup>−16</sup>; bağıl yuvarlamanın ölçeği."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "İki saatlik yolculukta 180 km gittiysen ortalama süratin 90 km/sa olur. Peki bir anda tam 90 km/sa ile gitmiş olman gerekir mi? <strong>Ortalama Değer Teoremi</strong> bu soruyu yanıtlar. Alınan yol zamanın sürekli bir fonksiyonuysa ve aralığın içindeki her noktada türevlenebiliyorsa teğetin eğimi en az bir anda kesenin eğimine eşit olur.",
      "Merkezî farkın hata hesabında f(a + h) ve f(a − h) için Taylor açılımlarını çıkar. Çift kuvvetli terimler birbirini götürür. Üçüncü türev sürekli ise farkı 2h’ye böldüğünde hata, aralıktaki bir ξ için tam olarak f‴(ξ)h²/6 olur. Örneğin x³ için f‴ = 6 olduğundan hata h² kadardır.",
      "eˣ için a = 1 ve h = 0,01 seç. İleri farkın hatası yaklaşık e·h/2 = 0,0136, merkezî farkınki yaklaşık e·h²/6 = 0,0000453 olur. Merkezî fark bu örnekte aynı adımla yaklaşık 300 kat daha küçük hata verir. Bunu hata grafiğinde sınayabilirsin.",
      "Bilgisayarda 1’den büyük en küçük çift duyarlıklı sayı ile 1 arasındaki fark ε = 2⁻⁵² kadardır. Bu örnekte merkezî farkın toplam hatasını e·h²/6 + e·ε/h ile tahmin edebilirsin. Pozitif h için bu tahmini en küçük yapan adım ∛(3ε) ≈ 8,7 × 10⁻⁶ olur. Gerçek yuvarlama etkisi adımdan adıma değiştiğinden grafikteki en iyi ölçüm biraz farklı çıkabilir."
    ],
    "topics": [
      "ε–δ ile limit ve süreklilik",
      "Ortalama Değer Teoremi",
      "Kalanlı Taylor formülü",
      "Sayısal türev ve Richardson ekstrapolasyonu",
      "Kayan nokta aritmetiği (IEEE 754)",
      "Otomatik türev ve geri yayılım",
      "Kısmi türev ve gradyan",
      "Sonlu farklar ve kısmi diferansiyel denklemler"
    ]
  },
  "quiz": [
    {
      "question": "Bir vagonun konumu 0,5 saniyede 1 metreden 2,25 metreye çıkıyor. Bu iki ölçümden kesin olarak ne söyleyebilirsin?",
      "options": [
        "Son andaki hızı 2,5 m/s.",
        "Bu aralıktaki ortalama hızı 2,5 m/s.",
        "Ortalama hızı 1,25 m/s.",
        "İlk andaki hızı 2 m/s."
      ],
      "answer": 1,
      "explanation": "1,25 metre konum farkıdır. Bunu 0,5 saniyeye böldüğünde 2,5 m/s elde edersin. Vagonun arada nasıl hareket ettiğini bilmeden tek bir andaki hızını belirleyemezsin."
    },
    {
      "question": "Bir noktaya soldan yaklaşırken eğim −1, sağdan yaklaşırken +1 kalıyor. Noktanın iki yanından eşit uzaklıkta seçilen iki ölçümün arasındaki eğim sıfır. Bu noktada türev kaçtır?",
      "options": [
        "Sıfırdır.",
        "−1’dir.",
        "+1’dir.",
        "Türev yoktur."
      ],
      "answer": 3,
      "explanation": "Sıfır, köşenin iki yanını tek doğruyla birleştirince elde edilen eğimdir. Bir noktadaki türev içinse o noktadan geçen kesenlerin soldan ve sağdan aynı sonlu eğime yaklaşması gerekir."
    },
    {
      "question": "Bir programda h’yi küçülttükçe türev tahmini önce iyileşiyor, sonra kötüleşiyor. Bunun hangi hesap adımıyla ilişkisi olabilir?",
      "options": [
        "Birbirine çok yakın iki yuvarlanmış değeri çıkarıp küçük bir sayıya bölmekle.",
        "h’yi küçülttüğümüzde gerçek türevin de küçülmesiyle.",
        "Adım küçüldükçe kesenin teğetten uzaklaşması gerektiğiyle."
      ],
      "answer": 0,
      "explanation": "Türev seçtiğin noktaya bağlıdır. Küçük h değerlerinde iki konumun farkı, sayıları saklarken yapılan yuvarlamayla aynı büyüklüğe inebilir. Küçük h’ye böldüğünde yuvarlamanın etkisi hız hesabında büyür."
    }
  ],
  "next": [
    {
      "href": "taylor-serisi.html",
      "title": "Taylor Serisi",
      "why": "Kesme hatasının kaynağı: teğet doğrusuna h², h³… terimleri eklendikçe sin x'in polinom yaklaşımı nasıl iyileşir, nerede yetersiz kalır."
    },
    {
      "href": "integral.html",
      "title": "İntegral: Birikim, Temel Teorem ve Uygulamalar",
      "why": "Türevin ters işlemi: eğimden birikime. Birikim fonksiyonunun eğimini ölçüp f(x) ile karşılaştır; temel teoremin sıçramalı bir fonksiyonda nerede bozulduğunu gör."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Türev bir denklemin içine girince: Euler yöntemi y<sub>n+1</sub> = y<sub>n</sub> + h·f ileri farkı tersinden okur ve aynı h ikilemini taşır."
    },
    {
      "href": "cok-degiskenli-kalkulus.html",
      "title": "Çok Değişkenli Kalkülüs: Gradyan, Lagrange ve Çift İntegral",
      "why": "Aynı fark bölümü, bu kez her yöne ayrı: kısmi türev, gradyan ve en dik tırmanış yönü."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Calculus Vol. 1, 3.1 Defining the Derivative",
      "url": "https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative",
      "note": "Kesenden teğete geçiş, limit tanımı ve çözümlü örnekler (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Numerical differentiation",
      "url": "https://en.wikipedia.org/wiki/Numerical_differentiation",
      "note": "İleri ve merkezi fark, hata terimleri, √ε adım kuralı, karmaşık adım yöntemi; hesap makinelerinin h = 0.001'lik merkezi farkı."
    },
    {
      "title": "3Blue1Brown · The paradox of the derivative",
      "url": "https://www.3blue1brown.com/lessons/derivatives",
      "note": "Anlık hızın paradoksu ve türevin kesenden teğete görsel anlatımı (İngilizce video ve metin)."
    },
    {
      "title": "Wikipedia · Leibniz–Newton calculus controversy",
      "url": "https://en.wikipedia.org/wiki/Leibniz%E2%80%93Newton_calculus_controversy",
      "note": "Öncelik kavgasının belgeleri: 1684 makalesi, 1712 komitesi ve Newton'un yazdığı rapor."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "1 saniye": {
      "at": 500,
      "question": "Fotoğrafların arasında 0,25 saniye var. Kesenin eğimi 2’nin hangi tarafında?",
      "description": "Konum 1 metreden 1,5625 metreye çıktı. 0,5625’i 0,25’e böldüğünde 2,25 m/s bulursun. Bu değer ilk andaki hızın üzerinde."
    },
    "0,5 saniye": {
      "at": 500,
      "question": "İlk kare 0,5 saniyede, ikinci kare 0,75 saniyede. Aradaki ortalama hız kaç?",
      "description": "Konum farkı 0,5625 − 0,25 = 0,3125 metre. Çeyrek saniyeye böldüğünde 1,25 m/s elde edersin."
    }
  },
  "reading": {
    "question": "Bir fotoğraftan vagonun o andaki hızını bulabilir misin?",
    "intro": "Tek bir kare vagonun konumunu gösterir. İkinci bir kare eklersen konumdaki değişimi geçen süreye bölüp o aralıktaki ortalama hızı bulabilirsin.",
    "lens": "İlk kareyi sabit tutup ikincisini yaklaştırırken grafikte iki noktadan geçen doğrunun eğiminin hangi değere yaklaştığını izle.",
    "takeaway": "Bir iç noktada soldan ve sağdan hesaplanan eğimler aynı sonlu değere yaklaşıyorsa bu değer türevdir. Konumun zamana göre türevi anlık hızı verir."
  }
};
