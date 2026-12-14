window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kombinatorik-ve-sayma"] = {
  "predict": "Her kişi ötekilerle birer kez tokalaşırsa kaç çizgi ve kaç kayıt oluşur? Tabloda hangi kayıtları birlikte sayacaksın?",
  "transfer": {
    "prompt": "Sekiz takımın her çifti iki maç yapacak. Birinde ilk takım, diğerinde ikinci takım ev sahibi olacak. Toplam kaç maç var?",
    "answer": "Önce 8 × 7 / 2 = 28 farklı çift say. Her çiftin iki ev sahibi seçeneği var. Maç sayısı 56. İlk çarpımı ikiye bölmeden de bu sonucu bulabilirsin, çünkü ev sahibi ile konuk farklı görevler."
  },
  "slug": "kombinatorik-ve-sayma",
  "title": "Kombinatorik: Listelemeden Saymanın Sanatı",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Altı kişi tokalaşınca defterlerinde otuz kayıt oluştu. Gerçekte kaç kez el sıkıştılar? Çiftleri sayıp doğum günü olasılığına geç.",
  "hook": "Bir kulüp toplantısında herkes tanıştığı kişinin adını defterine yazıyor. Altı kişi de beşer ad yazdı. Otuz kayıt var. Peki salonda kaç tokalaşma oldu?",
  "bigIdea": "Önce neyi bir sonuç sayacağını belirle. Ada ile Bora’nın tokalaşması tek bir olaydır. Aynı iki kişiden birini başkan, ötekini yazman seçtiğinde ise görevleri değiştirerek ikinci bir sonuç elde edersin.",
  "story": [
    "Ada ile Bora tokalaştı. Ada’nın sayfasına Bora, Bora’nın sayfasına Ada yazıldı. Bir çizgi çizmek için iki ad gerekti ama o tek çizginin iki uçtan da görülebileceğini şimdi fark ediyorsun. Bu fazladan kaydı nasıl ayırırsın?",
    "İsimleri hem satır başlarına hem sütun başlarına aynı sırayla yaz. Herkes kendi satırına tanıştığı kişileri işaretlesin. Ada’nın Bora sütunundaki işaretini bul. Aynı satır ve sütun numaralarının yerlerini değiştirirsen öteki işarete ulaşırsın. Böyle iki işareti köşegenin yalnızca bir yanına bakarak sayabilirsin.",
    "Bir kişi daha toplantıya gelirken eski çizgilerin hiçbiri değişmiyor. Yalnızca yeni kişiyle öncekileri birbirine bağlayan çizgiler ekleniyor. Doğum günlerinde de yeni gelen her kişi, daha önce odada bulunanların her biriyle yeni bir karşılaştırma demek."
  ],
  "core": [
    {
      "heading": "Sırayı ve tekrarı ayrı düşün",
      "body": "Altı kişiden bir başkan ve bir yazman seçersen 6 × 5 = 30 sonuç elde edersin. İki eş görevli temsilci için 30’u ikiye böl. Daha genel olarak k farklı kişi aynı grupta k! sırayla yazılabilir. Tekrar serbest olduğunda ise her sırada yine n seçenek vardır. Tekrarlı ve sırasız seçimde bütün grupların sıralama sayıları eşit olmayabilir. Örneğin AA tek sırada, AB iki sırada yazılabilir.",
      "formula": "C(n, k) = n! / (k!·(n − k)!)",
      "formulaNote": "Sıralı tekrarsız sayının k!'e bölümü; Pascal üçgeninin n'inci satırının k'ıncı terimi."
    },
    {
      "heading": "Aynı nesneleri nasıl ayırırız?",
      "body": "Üç farklı renkten toplam beş boncuk seçeceksin. Aynı renkten dilediğin kadar alabiliyorsun. Beş yıldızı iki çubukla üç bölmeye ayır. Her bölmedeki yıldız sayısı o renkten kaç boncuk aldığını söyler. Yedi yerin ikisini çubuklara ayırmanın C(7, 2) = 21 yolu var. Bir sözcüğün harflerini dizerken ise aynı harfin kendi içindeki sıralarını toplamdan ayırmak için o harfin sayısının faktöriyeline böl.",
      "formula": "C(n + k − 1, k)   ·   m! / (m₁!·m₂!·…)",
      "formulaNote": "Soldaki çoklu küme sayısı, sağdaki çok terimli katsayı; mᵢ her harfin kaç kez geçtiğidir."
    },
    {
      "heading": "Bir çiftin doğum günü",
      "body": "Doğum günleri birbirinden bağımsız ve d güne eşit dağılmış olsun. İkinci kişi ilkinden farklı bir güne 1 − 1/d olasılıkla doğmuştur. İlk ikisi farklıysa üçüncünün farklı olma olasılığı 1 − 2/d olur. Bu çarpımı n kişiye kadar sürdürüp birden çıkarınca en az bir ortak gün olasılığını bulursun. 23 kişide 253 çift vardır. Bir kişiyle ötekiler arasındaki 22 çifti seçmek bambaşka bir sorudur.",
      "formula": "P(ortak gün) = 1 − ∏<sub>i=1…n−1</sub>(1 − i/d) ≈ 1 − e<sup>−n(n−1)/(2d)</sup>",
      "formulaNote": "Çarpım n ≤ d olduğunda geçerli. Yaklaşımda her i/d değerinin küçük olduğunu varsaydık. n sayısı d’yi aşarsa güvercin yuvası ilkesi gereği en az iki kişinin günü kesinlikle aynıdır."
    },
    {
      "heading": "Örtüşen listeler ve şapkalar",
      "body": "Kümelerin boyutlarını toplamak, kesişimdeki öğeleri birden çok kez sayar. Düzeltme işaretli bir toplamdır: tek sayıda kümenin kesişimleri eklenir, çift sayıdakiler çıkarılır. Neden tam doğru olduğu bir satırda görülür: tam r kümede bulunan bir öğe toplamda C(r, 1) − C(r, 2) + … = 1 − (1 − 1)<sup>r</sup> = 1 kez sayılır. Düzensizliklerde Aᵢ, i'nci kişinin kendi şapkasını aldığı permütasyonlar olsun; j kişinin sabit kaldığı kesişimde (n − j)! permütasyon vardır. Sonuç D(n) = n!·Σ(−1)ʲ/j! olur. Parantezdeki toplam, e<sup>−1</sup> serisinin ilk n + 1 terimidir. Bu yüzden D(n)/n! çok hızla 1/e ≈ 0,3679'a yaklaşır ve n ≥ 1 için D(n), n!/e'nin en yakın tam sayısıdır.",
      "formula": "D(n) = (n − 1)·(D(n − 1) + D(n − 2)),  D(0) = 1, D(1) = 0",
      "formulaNote": "Aynı sayılar: 1, 0, 1, 2, 9, 44, 265, 1 854, … ; 10 kişide 1 334 961."
    },
    {
      "heading": "Parantezlerden ağaçlara",
      "body": "Dengeli bir parantez dizisi tek biçimde ( A ) B diye ayrılır: A ilk parantezin içi, B sonrasıdır ve ikisi de dengelidir. İkisinin çift sayılarının toplamı n − 1 olduğundan C(n) = Σ C(i)·C(n − 1 − i) özyinelemesi çıkar. İkili ağaçta kök ve iki alt ağaç, üçgenlemede tabana oturan üçgen ve iki yandaki çokgenler aynı ayrışmayı verir. Aynı özyinelemeye ve aynı başlangıç değerine uyan diziler eşittir; her aile için ayrı formül aramaya gerek kalmaz. Kapalı biçim C(2n, n)/(n + 1)'dir. Stirling yaklaşımıyla C(2n, n) ≈ 4ⁿ/√(πn) olduğundan C(n) üstel olarak 4ⁿ gibi büyür, ama n<sup>3/2</sup> payı onu yavaşlatır. Ardışık oran 2(2n − 1)/(n + 1) de 4'e yaklaşır.",
      "formula": "C(n) = C(2n, n)/(n + 1) ≈ 4ⁿ / (n<sup>3/2</sup>·√π)",
      "formulaNote": "Oranın ilk düzeltmesi 1 − 9/(8n): n = 50'de oran 0,977944, düzeltilmiş kuram 0,977953."
    }
  ],
  "lab": {
    "intro": "<a href='#sapka-atolyesi'>Vestiyerde kaç şapka sahibine döner?</a> Tahminlerini kaydet. Sonra 24 dağıtımı incele ve hangi şapkaların yer değiştirmesinin yeni bir sonuç sayıldığını açıkla. Aynı soruyu doğum günleri ve parantezler için de sor.",
    "experiments": [
      {
        "title": "Sıranın bedeli",
        "predict": "Yirmi kişiden on kişilik bir ekip seçtin. Herkese farklı bir görev verirsen kaç kat fazla sonuç elde edersin?",
        "do": "İlk bölümde yirmi kişiden onunu seçen hazır ayarı aç. Tekrarsız seçimlere ait sıralı ve sırasız sonuçları böl.",
        "observe": "Sırasız seçimlerin sayısı 184.756. Görevleri ayırt edince 670.442.572.800 sonuç var. Oran 3.628.800.",
        "explain": "Her ekipteki on kişiyi on göreve 10! farklı biçimde atayabilirsin. Bu kez ikiye bölmek yalnızca iki kişinin yer değiştirmesini düzeltirdi."
      },
      {
        "title": "23 kişilik oda",
        "predict": "Bir odaya 23. kişi girince kaç yeni doğum günü çifti eklenir?",
        "do": "365 gün ve 23 kişi ayarını seç. Önce kişi sayısını 22’ye indir, sonra 23’e çıkar. Benzetimi 100.000 denemeyle çalıştır.",
        "observe": "22 kişide 231 çift, 23 kişide 253 çift var. Aynı günü paylaşan en az bir çiftin olasılığı yaklaşık %47,57’den %50,73’e yükselir.",
        "explain": "Yeni gelen kişi 22 ayrı karşılaştırma getirir. Çiftleri saymak artışı açıklar. Tam olasılık için hiçbir çakışma olmaması durumunu hesaplayıp birden çıkar."
      },
      {
        "title": "Şapka odası ve 1/e",
        "predict": "İki kişi şapkaları karıştırınca kimsenin kendisininkini almaması ne kadar olası? On kişide ne değişir?",
        "do": "Şapka odasında önce iki, sonra on kişiyi seç. Uygun diziliş sayısını tüm dizilişlere böl. Yirmi kişide tekrar bak.",
        "observe": "İki kişide iki sıradan biri uygun. On kişide 3.628.800 sıradan 1.334.961’i uygun. Pay yaklaşık %36,79.",
        "explain": "Herkesin kendi şapkasını aldığı durumları ayrı ayrı çıkarmak yetmez. Birkaç kişinin birden kendi şapkasını aldığı sıraları birden fazla kez çıkarmış olursun."
      },
      {
        "title": "Aynı sayının dört yüzü",
        "predict": "Üç çift parantezle kaç geçerli dizi kurulabilir? Aynı sayıyı ağaçlarda görebilir misin?",
        "do": "Son bölümde n değerini önce 3, sonra 4 ve 9 yap. Sonraki nesne düğmesiyle bir dizinin yol, ağaç ve üçgenleme karşılıklarını izle.",
        "observe": "Üç çiftte beş, dört çiftte on dört, dokuz çiftte 4.862 sonuç var. Her büyüklükte dört sayım birbiriyle eşleşiyor.",
        "explain": "Bir diziyi ilk dengeli kapanışında böl. İçerideki ve dışarıdaki küçük dizileri ayrı ayrı kurabilirsin. Aynı bölünmeyi ağacın sol ve sağ dallarında da bulursun."
      }
    ]
  },
  "wow": [
    {
      "title": "İki defterin farkı",
      "body": "İki kişi yalnızca birbirleriyle tanışmışsa ikisinin de listesi bir ad taşır. Hiç tanışmamış biriyle bütün grubu tanıyan biri ise aynı grupta bulunamaz."
    },
    {
      "title": "Benim doğum günüm için 253 kişi",
      "body": "23 kişide herhangi iki kişinin çakışma olasılığı yarıyı aşar. Ama odada <em>sizinle</em> aynı gün doğmuş biri olma olasılığının yarıyı aşması için 253 kişi gerekir, çünkü bu kez yalnız n çift sınanır, n(n − 1)/2 değil. Aynı hesap bilgisayarda da işler: 64 bitlik bir özet işlevinde çakışma olasılığı 2³² mertebesinde girdide, daha kesin olarak yaklaşık 5,1 milyarda yarıyı geçer; “doğum günü saldırısı” adı buradan gelir."
    },
    {
      "title": "On kişi de bin kişi de aynı",
      "body": "Kimsenin kendi şapkasını almama olasılığı 2 kişide %50, 3 kişide %33,3, 4 kişide %37,5'tir; 10 kişide %36,79'a oturur ve bir daha kıpırdamaz. 1/e'ye uzaklık 10 kişide on milyonda birin altındadır. Kişi sayısı bin de olsa milyon da olsa sonuç yaklaşık %36,8'dir; olasılık ne 0'a ne 1'e gider."
    }
  ],
  "worked": {
    "title": "Dört asal, bin sayı",
    "prompt": "1’den 1.000’e kadar sayıları yaz. 2, 3, 5 ya da 7’ye bölünebilenleri çizince geriye kaç sayı kalır? Neden bazılarını birkaç kez çizmiş olabilirsin?",
    "steps": [
      "Önce her asalın katlarını ayrı say. Sırasıyla 500, 333, 200 ve 142 sayı var. Toplam 1.175 çıkınca tekrarlanan kayıtları fark ediyorsun.",
      "İki listede birden yer alanları çıkar. 6, 10, 14, 15, 21 ve 35’in katlarını sayınca 166 + 100 + 71 + 66 + 47 + 28 = 478 bulursun.",
      "30 sayısını izle. Üç kez ekledin ve üç kez çıkardın. Bir daha eklemen gerek. 30, 42, 70 ve 105’in katları 33 + 23 + 14 + 9 = 79. Son olarak 210’un katı olan dört sayıyı çıkar.",
      "Birleşimde 1.175 − 478 + 79 − 4 = 772 sayı var. Kalanlar 1.000 − 772 = 228. İçerme ve dışlama deneyindeki 15 satırı izleyerek bu adımları kontrol et.",
      "1.000 × (1/2) × (2/3) × (4/5) × (6/7) ≈ 228,57. Üst sınır 210’un katı olsaydı her bölmede tam sayı elde ederdin. O zaman bu çarpım da tam sonucu verirdi."
    ],
    "result": "1 ile 1.000 arasında 2, 3, 5 ve 7’nin hiçbirine bölünmeyen 228 sayı vardır. Örneğin 30 hem 2, hem 3, hem 5 listesinde görünür. İçerme–dışlama bu tekrarları hesaba kattığı için tam sayı verir. Oranları çarparak bulunan 228,57 ise son sayıdaki eksik periyodu dikkate almayan bir kestirimdir."
  },
  "misconceptions": [
    {
      "myth": "Sekiz kişi tokalaşırsa herkesin yedi selamı olduğu için 56 tokalaşma olur.",
      "truth": "İki defterdeki adlar aynı karşılaşmaya ait. Sekiz satırdaki 56 kaydı ikişer eşleştirince geriye 28 karşılaşma kalır."
    },
    {
      "myth": "Tekrarlı ve sırasız seçimin sayısı nᵏ/k!'dir.",
      "truth": "Bölme yalnız her nesne aynı sayıda sırayla sayılmışsa doğrudur. {A,A,A} tek bir dizilişle, {A,B,C} altı dizilişle sayılır. n = 5, k = 3 için 125/6 tam sayı bile değildir; doğru sayı yıldız–çubukla C(7, 3) = 35'tir."
    },
    {
      "myth": "4'e ve 6'ya bölünenler, 24'ün katlarıdır.",
      "truth": "İki sayının ortak katları ekoklarının katlarıdır: ekok(4, 6) = 12. 1 … 100'de 4 ya da 6'nın katı olan 25 + 16 − 8 = 33 sayı vardır. Sayfadaki <strong>4 ve 6</strong> düğmesi tam bu uyarıyı gösterir; yalnız boyutları toplamak 41 verir."
    },
    {
      "myth": "Kişi sayısı arttıkça birinin kendi şapkasını alması neredeyse kesinleşir.",
      "truth": "Her kişinin kendi şapkasını alma şansı 1/n'ye düşer, kişi sayısı ise n'ye çıkar; ikisi dengelenir. Kendi şapkasını alanların ortalaması her n'de tam 1'dir ve kimsenin almama olasılığı 1/e ≈ %36,8'e yerleşir."
    }
  ],
  "glossary": [
    {
      "term": "Permütasyon",
      "definition": "Nesnelerin sıralı bir dizilişi; n nesneden k tanesinin sıralı tekrarsız seçim sayısı n!/(n − k)!."
    },
    {
      "term": "Kombinasyon C(n, k)",
      "definition": "n nesneden sırasız ve tekrarsız k nesne seçme sayısı, n!/(k!(n − k)!); Pascal üçgeninin terimleri."
    },
    {
      "term": "Çoklu küme",
      "definition": "Öğelerin tekrar edebildiği sırasız topluluk, ör. {A,A,B}; n türden k öğelik olanların sayısı C(n + k − 1, k)."
    },
    {
      "term": "Birebir eşleme",
      "definition": "İki küme arasında her öğeyi tam bir öğeyle eşleyen kural; iki kümenin aynı büyüklükte olduğunu saymadan kanıtlar."
    },
    {
      "term": "Güvercin yuvası ilkesi",
      "definition": "N nesne k kutuya dağıtılırsa bir kutuda en az ⌈N/k⌉ nesne bulunur."
    },
    {
      "term": "İçerme–dışlama",
      "definition": "Kümelerin birleşimini, tek sayıda kümenin kesişimlerini ekleyip çift sayıdakileri çıkararak bulan işaretli toplam."
    },
    {
      "term": "Düzensizlik D(n)",
      "definition": "Hiçbir öğeyi kendi yerinde bırakmayan permütasyon; sayıları 1, 0, 1, 2, 9, 44, 265, … ve n!/e'nin en yakın tam sayısı."
    },
    {
      "term": "Catalan sayısı C(n)",
      "definition": "C(2n, n)/(n + 1): n çiftli dengeli parantez dizilerinin, n iç düğümlü ikili ağaçların ve (n + 2)-gen üçgenlemelerinin sayısı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her şey üniversitede <strong>Ayrık Matematik</strong> dersinin ilk haftalarını oluşturur: çarpım ve bölme kuralları, birebir eşlemeyle sayma, güvercin yuvası, içerme–dışlama ve özyinelemeler. <strong>Olasılık Kuramı</strong> dersinde aynı sayılar eşit olasılıklı uzayların paydası olur; doğum günü ve şapka problemleri Poisson yaklaşımına, beklenen değerin doğrusallığına ve göstergeç değişkenlerine giden yolun ilk taşlarıdır. <strong>Algoritmalar</strong> dersinde ise Catalan sayıları arama ağaçlarının, parantezleme ve çokgen üçgenleme gibi dinamik programlama problemlerinin karmaşıklığında karşına çıkar.",
      "Bir sonraki büyük araç <strong>üreteç fonksiyonlarıdır</strong>: bir diziyi kuvvet serisinin katsayıları olarak yazmak, özyinelemeyi cebirsel bir denkleme çevirir. Catalan için bu denklem C(x) = 1 + x·C(x)² olur ve ikinci derece formülüyle çözülür; düzensizlikler için üstel üreteç fonksiyonu e<sup>−x</sup>/(1 − x)'tir. 4ⁿ/(n<sup>3/2</sup>√π) gibi asimptotik sonuçlar da bu serilerin tekil noktalarından okunur; analitik kombinatorik adı verilen alan bu düşünceden doğar."
    ],
    "topics": [
      "Ayrık matematik",
      "Üreteç fonksiyonları",
      "Özyinelemeler",
      "Olasılık kuramı",
      "Poisson yaklaşımı",
      "Stirling formülü",
      "Algoritma analizi"
    ]
  },
  "quiz": [
    {
      "question": "Beş kişilik bir gruba altıncı kişi katılınca her kişi çifti bir kez tokalaşacaksa kaç yeni kayıt eklenir?",
      "options": [
        "5 kayıt",
        "10 kayıt",
        "15 kayıt",
        "30 kayıt"
      ],
      "answer": 1,
      "explanation": "Yeni kişi beş ad yazar. Önceki beş kişinin her biri de yeni kişinin adını yazar. Beş tokalaşma on kayıt üretir."
    },
    {
      "question": "1 … 200 arasından rastgele değil, istediğin gibi sayı seçiyorsun. Seçimde biri ötekini bölen bir çift bulunmasını kesinleştirmek için en az kaç sayı seçmelisin?",
      "options": [
        "100",
        "101",
        "51",
        "200"
      ],
      "answer": 1,
      "explanation": "Her sayı 2ʲ·t biçimindedir ve 1 … 200'de t için yalnız 100 tek değer var; 101 sayıdan ikisi aynı tek kısma düşer ve küçüğü büyüğünü böler. 100 sayı yetmez: 101, 102, …, 200 kümesinde hiçbir sayı ötekini bölmez."
    },
    {
      "question": "C(10) = 16 796. Ardışık oran 2(2n − 1)/(n + 1) bilindiğine göre C(11) kaçtır, ve n büyüdükçe oran neye yaklaşır?",
      "options": [
        "33 592; oran 2'ye yaklaşır",
        "58 786; oran 4'e yaklaşır",
        "67 184; oran 4'e eşittir",
        "58 786; oran sınırsız büyür"
      ],
      "answer": 1,
      "explanation": "n = 11 için oran 2·21/12 = 3,5; 16 796 × 3,5 = 58 786. Oran 4 − 6/(n + 1) diye yazılabilir: hep 4'ün altında kalır ve 4'e yaklaşır. Bu yüzden C(n) 4ⁿ gibi büyür ama n<sup>3/2</sup> payıyla geride kalır."
    }
  ],
  "next": [
    {
      "href": "pascal-ucgeni.html",
      "title": "Pascal Üçgeni Laboratuvarı",
      "why": "Kişi sayısına bir eklediğinde eski çiftler ile yeni gelenin çiftlerini toplamak Pascal üçgeninde hangi iki hücreye karşılık geliyor?"
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Saydığın sayılar paydaya dönüşür: tanı testi, koşullu olasılık ve bağımsızlık, beta–binom güncellemesi."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Saymanın çizgelerdeki devamı: dereceler ve Euler, kapsayan ağaçlar ve Cayley'in nⁿ⁻² formülü, boyama ve düzlemsellik."
    },
    {
      "href": "fibo.html",
      "title": "Fibonacci: Kareler, Alan ve Eğrilik",
      "why": "Başka bir ünlü özyineleme: iki önceki terime bakan ve yaklaşık 1,618ⁿ ile büyüyen dizinin karelerle kurulan geometrisi."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Catalan number",
      "url": "https://en.wikipedia.org/wiki/Catalan_number",
      "note": "Tanım, dört aile, özyineleme, C(n) ~ 4ⁿ/(n<sup>3/2</sup>√π); tarihçe: Euler 1751, Segner 1758–59, Minggatu ve 1988, adın Riordan'dan gelişi (İngilizce)."
    },
    {
      "title": "MacTutor · Eugène Charles Catalan",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Catalan/",
      "note": "Catalan'ın yaşamı, Fransız kimliği ve 1838'de Liouville'in dergisinde çıkan iki notu; ikincisi çokgen üçgenlemesinin çözümündeki Catalan sayılarını içerir (İngilizce)."
    },
    {
      "title": "Wikipedia · Derangement",
      "url": "https://en.wikipedia.org/wiki/Derangement",
      "note": "D(n), özyineleme, n!/e'nin en yakın tam sayısı; Montmort 1708 ve 1713, Nicolaus Bernoulli (İngilizce)."
    },
    {
      "title": "Wikipedia · Birthday problem",
      "url": "https://en.wikipedia.org/wiki/Birthday_problem",
      "note": "Tam olasılık (23 kişide 0,5073), yaklaşımlar, kendi doğum gününüz için 253 kişi, doğum günü saldırısı; Davenport ve von Mises atfı (İngilizce)."
    },
    {
      "title": "Wikipedia · Pigeonhole principle",
      "url": "https://en.wikipedia.org/wiki/Pigeonhole_principle",
      "note": "Genelleştirilmiş ilke ⌈N/k⌉, örnekler; Leurechon'un 1622 saç örneği ve Dirichlet'nin 1834 Schubfachprinzip'i (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Altı kişi": {
      "at": 400,
      "question": "İlk satırın beş işareti doldu. Altıncı çizgi hangi iki kişiyi bağlıyor ve kayıtlardan hangisini tekrar saymamalısın?",
      "description": "Altı çizgi ve on iki kayıt var. A herkesle tokalaştı. B ile C de birbirlerinin satırlarında işaretli."
    },
    "Beş kişi": {
      "at": 400,
      "question": "A satırı tamamlandığında B’nin satırında neden bir kayıt var? B ile başlayan kaç yeni çizgi bekliyorsun?",
      "description": "A dört kişiyle tokalaştı. Üst üçgende dört dolu nokta, alt üçgende dört halka var."
    }
  }
};
