window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["algoritmalar"] = {
  "slug": "algoritmalar",
  "title": "Algoritmalar: Adımları Sayma Sanatı",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Sıralı kartlarda ikili aramayı adım adım izle. İki kartın yerini değiştirince aramanın neden yanlış sonuç verebildiğini bul.",
  "hook": "Sekiz karttan yalnız birine bakıp dördünü birden nasıl elersin? Kartların küçükten büyüğe dizildiğini biliyorsun. 13’ü ararken soldan dördüncü kartı açıyorsun. Üzerinde 7 yazıyor. Soldaki üç kartı da açman gerekir mi?",
  "predict": "Sıralı sekiz kartın dördüncüsü 7. Hedefi 13’ten 3’e çevirince ilk yoklamadan sonra kaç aday kalır?",
  "transfer": {
    "prompt": "Bir sözlükte aradığın sözcük alfabetik sıraya göre “lale”den sonra geliyor. İlk yoklamada “lale”yi açıp soldaki sayfaları eledin. Sonra iki sayfanın yer değiştirdiğini öğrendin. Arama sonuç vermediyse neyi yeniden kontrol edersin?",
    "answer": "Yer değiştiren sayfalardan biri solda kalmış olabilir. O sayfayı açmadan elemek için gereken sıralama bilgisi artık güvenilir değil. İki sayfanın yerini düzeltip aramayı baştan yapabilir ya da tüm sayfaları tarayabilirsin."
  },
  "bigIdea": "<strong>Algoritma</strong>, bir işi sonuca ulaştıran adımlar dizisidir. İkili aramanın her adımında bir karta bakarsın. Buna bir <strong>yoklama</strong> diyelim. Kartlar sıralıysa tek bir yoklama birçok kart hakkında bilgi verir.",
  "story": [
    "Algoritma bilgisayardan çok daha yaşlıdır. MÖ 300 civarında Öklid, <em>Elementler</em>'in VII. kitabında iki sayının en büyük ortak bölenini bulan bir yöntem yazdı: büyüğü küçüğe böl, kalanla devam et, kalan sıfır olunca dur. Yöntemin genişletilmiş hâli bugün de iş başındadır: RSA şifrelemesinde gizli anahtar onunla hesaplanır. Sözcüğün kendisi ise 9. yüzyıl Bağdat'ından gelir: matematikçi Muhammed bin Musa el-Harezmî (yaklaşık 780–850), Hint rakamlarıyla hesap yapmayı anlatan bir kitap yazdı. Kitabın Arapça aslı kayıp; elimizdeki 12. yüzyıl Latince çevirisi <em>Dixit Algorizmi</em>, yani 'Harezmî dedi ki' sözleriyle açılır. Çevirmenler yazarın adını Latinceye böyle uydurmuştu. Adım adım hesap yöntemlerine o günden beri <strong>algoritma</strong> deniyor. Aynı yazarın başka bir kitabının adındaki 'el-cebr' sözcüğü de cebir oldu.",
    "1843'te Ada Lovelace, Charles Babbage'ın hiç inşa edilemeyen Analitik Makinesi için Bernoulli sayılarını hesaplayan bir adım dizisi yayımladı; bu notlar sık sık bir makine için yayımlanmış ilk program diye anılır. Program hiç çalışmadı, çünkü makine yoktu. 1936'da Alan Turing, 'mekanik bir yöntem' sözünün tam olarak ne demek olduğunu matematiksel biçimde tanımladı ve şaşırtıcı bir şey kanıtladı: bazı soruların hiçbir algoritmayla çözülemeyeceğini. Algoritma kavramı o gün bir tarif olmaktan çıkıp bir bilim nesnesi oldu.",
    "Bilgisayarlar gelince sıralama ilk büyük problem oldu. 1945'te John von Neumann, henüz yapılmamış EDVAC bilgisayarı için bir birleştirmeli sıralama programı yazdı; Donald Knuth'a göre bu, kayıtlı programlı bir bilgisayar için yazılan ilk programlardan biridir. 1956'da Edsger Dijkstra, Amsterdam'da bir kafede, kendi anlatımına göre kâğıt kalem kullanmadan yirmi dakikada en kısa yol algoritmasını tasarladı. 1959'da Tony Hoare, Moskova Devlet Üniversitesi'nde misafir öğrenciyken bir makine çevirisi projesi için sözcükleri sıralamanın hızlı bir yolunu ararken <strong>Quicksort</strong>'u buldu; 1961'de yayımladı. 1968'de Knuth'un <em>The Art of Computer Programming</em> dizisinin ilk cildi çıktı ve algoritmaların adımlarını saymayı başlı başına bir bilim hâline getirdi.",
    "Bugün bir harita uygulaması rota çizerken, bir arama motoru sonuç sıralarken, bir oyun karakteri yol bulurken bu sayfadaki fikirlerin büyütülmüş sürümleri çalışır. Ölçek inanılmazdır: bir milyon kaydı kabarcık sıralamasıyla sıralamak yaklaşık 5×10¹¹ karşılaştırma ister, birleştirmeli sıralamayla yaklaşık 2×10⁷; aradaki fark 25 000 kat. Bu farkı donanımla kapatamazsın; ancak daha iyi bir fikirle kapatırsın."
  ],
  "core": [
    {
      "heading": "Neyi saydığına karar ver",
      "body": "Soldan tek tek açarsan 13 için yedi karta bakarsın. İkili aramada 7, 11 ve 13’e bakman yeterli. İki yöntemi karşılaştırmak için her ikisinde de açtığın kartları say.",
      "formula": "n(n − 1)/2 = 496 · n log₂ n − n + 1 = 129 · ⌈log₂ n!⌉ = 118  (n = 32)",
      "formulaNote": "O-gösterimi sabitleri ve küçük terimleri atar; iki yöntemin büyüme biçimini karşılaştırır, saniyesini vermez. Sayfanın saydığı şey de süre değil, anahtar karşılaştırması ve ana diziye yazmadır.",
      "more": "32 sayıyı sıralarken karşılaştırmaları say",
      "further": [
        "Süre makineye, tarayıcıya ve o anki yüke bağlıdır; iki anahtarın kaç kez karşılaştırıldığı ise yalnız yönteme ve girdiye. Sayfa bu yüzden kronometre tutmaz, sayaç tutar. Seçmeli sıralama her turda kalanların en küçüğünü arar: 31 + 30 + … + 1, yani n = 32 için girdi ne olursa olsun tam 496 karşılaştırma. n'yi iki katına çıkarırsan bu sayı yaklaşık dört katına çıkar; <strong>O(n²)</strong> bunu söyler. Birleştirmeli sıralama diziyi ikiye böle böle log₂ n katman kurar ve toplam m elemanlı iki yarıyı en çok m − 1 karşılaştırmayla birleştirir: T(n) = 2T(n/2) + (n − 1). Aynı 32 eleman için en kötü durumu 129, en iyisi 80'dir; <strong>O(n log n)</strong>. Daha da azı mümkün mü? Her karşılaştırma evet ya da hayır der; 32 farklı anahtarın 32! dizilişini birbirinden ayırmak için en kötü durumda en az ⌈log₂ 32!⌉ = 118 soru gerekir. Birleştirmeli sıralamanın en kötüsü bu sınırın yalnız 11 üstündedir. Sınır en kötü diziliş içindir: kolay bir girdide ölçülen sayı onun altında kalabilir.",
        "<strong>32 anahtarı sıralarken üç farklı karşılaştırma sayısı</strong> Birbirinden farklı 32 anahtar, parçanın son elemanını pivot seçen hızlı sıralamayla sıralanıyor; her bölme, parçadaki öteki elemanları pivotla birer kez karşılaştırır. (a) Girdi zaten sıralıysa kaç karşılaştırma yapılır? (b) Girdi rastgele bir permütasyonsa beklenen karşılaştırma sayısı kaçtır? (c) Karşılaştırarak sıralayan herhangi bir yöntemin en kötü durumu en az kaç karşılaştırmadır? (d) n = 64 olunca bu üç sayı kaç katına çıkar?",
        "(a) m elemanlı bir parçanın bölünmesi m − 1 karşılaştırma ister. Sıralı girdide son eleman en büyüktür; bölme yalnız pivotu ayırır ve geriye m − 1 elemanlı tek parça kalır. Toplam 31 + 30 + … + 1 = 32·31/2 = 496 karşılaştırma. Sayfada: Hızlının en kötüsü düğmesi, Karşılaştırma 496 | 496, fark 0.",
        "(b) Rastgele girdide pivotun sırası 1'den n'ye eşit olasılıklıdır ve bölmeden çıkan iki parça da kendi içinde rastgele dizilmiş kalır; aynı akıl yürütme her parçaya yeniden uygulanabilir. Beklenen sayı E(n) için E(n) = (n − 1) + (2/n)·[E(0) + E(1) + … + E(n − 1)] yazılır. Bağıntının n ve n − 1 için yazılmış hâlleri birbirinden çıkarılınca n·E(n) = (n + 1)·E(n − 1) + 2(n − 1) kalır; iki yan n(n + 1)'e bölünüp toplanırsa E(n) = 2(n + 1)Hₙ − 4n bulunur. Burada Hₙ = 1 + 1/2 + … + 1/n.",
        "Formülü önce küçük bir durumda sına: n = 3 için 2·4·(11/6) − 12 = 8/3 verir. Elle: ilk bölme 2 karşılaştırma; pivot ortanca çıkarsa (olasılık 1/3) iş biter, yoksa iki elemanlı parça için 1 karşılaştırma daha gerekir: 2 + 2/3 = 8/3. Tutuyor.",
        "n = 32 için H₃₂ ≈ 4,0585; E(32) = 2·33·4,0585 − 128 ≈ 267,86 − 128 = 139,86 karşılaştırma. Sayfada varsayılan düzende (rastgele permütasyon, tohum 7) tek koşu 175, 200 koşunun ortalaması 139,48, beklenen 139,86, fark −0,27 %. Tek bir koşu beklenen değerden epey sapabilir; ortalama ona yaklaşır.",
        "(c) 32! ≈ 2,63 × 10³⁵ dizilişin her biri farklı bir yanıt ister; k karşılaştırma en çok 2ᵏ durumu ayırır. 2ᵏ ≥ 32! koşulu k ≥ log₂ 32! ≈ 117,7 demektir: en az 118 karşılaştırma. Sayfadaki “En kötü durum alt sınırı” kartı bunu “118 (N ≈ 2,63 × 10³⁵)” diye yazar.",
        "(d) n = 64: en kötü durum 64·63/2 = 2 016 (4,06 kat); beklenen 2·65·H₆₄ − 256 ≈ 360,71 (2,58 kat); alt sınır ⌈log₂ 64!⌉ = 296 (2,51 kat). Eleman sayısı n kaydırıcısını 64'e çekip üçünü de sayfada görebilirsin: sıralı girdide 2 016 | 2 016, rastgele girdide beklenen 360,71, alt sınır kartında 296.",
        "32 anahtarda sıralı girdi 496 karşılaştırma gerektirir. Rastgele sıralı girdilerde ortalama 139,86’dır. 118 ise bir karar ağacının 32! farklı sıralamayı ayırabilmesi için gereken en küçük derinliğe ilişkin alt sınırdır. 64 anahtarda bu üç sayı sırasıyla 2.016, 360,71 ve 296 olur. Tek çalıştırmada sayaç tam sayı gösterir, kesirli değer birçok olası girdinin ortalamasıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aralığı daralt",
      "body": "Kalan kartların ortasına bak. Ortada iki kart varsa soldakini seç. Hedef büyükse yalnız sağını, küçükse yalnız solunu tut. Eşitse buldun. Aday kalmazsa aramayı bitir.",
      "formula": "en kötü = ⌈log₂(n + 1)⌉ · ortalama (var) = [(n + 1)(h + 1) − 2·2<sup>h</sup> + 1]/n,  h = ⌊log₂ n⌋",
      "formulaNote": "n = 31 için h = 4: (32·5 − 32 + 1)/31 = 129/31. Doğrusal aramada ortalama (n + 1)/2 = 16, en kötü n = 31.",
      "more": "31 kartta neden en çok beş yoklama yeter?",
      "further": [
        "İlk adımda hedefi bulamazsan 31 karttan en fazla 15’i kalır. Sonraki yoklamalarda aday sayısı en çok 7, 3, 1 ve 0 olur. Bu yüzden beş yoklama yeter. Kart sayısını 63’e çıkardığında başa tek adım eklenir.",
        "Aşağıdaki ortalama hesabında her kartın aranma olasılığını eşit kabul ediyoruz. h, 2 tabanındaki logaritmanın tam kısmıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sıralı olduğundan emin ol",
      "body": "7’nin solunda yanlışlıkla 13 duruyorsa ilk adımda aradığın kartı elersin. Sıralama da bir iş gerektirir. Tek arama yapacaksan baştan sona taramak daha az iş tutabilir.",
      "formula": "Eklemeli: karşılaştırma = I + (n − 1) − L · yazma = I + (n − 1)",
      "formulaNote": "Sıralı girdide I = 0 ve L = 0: yalnız n − 1 karşılaştırma. Ters sıralı girdide I = n(n − 1)/2 ve L = n − 1: karşılaştırma yine n(n − 1)/2. Eklemeli sıralamanın hızı, dizinin ne kadar düzensiz olduğuna bağlıdır.",
      "more": "Bir dizinin düzensizliğini ters çiftlerle ölç",
      "further": [
        "Solda duran büyük, sağda duran küçük iki eleman bir <strong>ters çift</strong> oluşturur. Sıralı dizide hiç ters çift yoktur; ters sıralı dizide her çift terstir, n(n − 1)/2 tane. Sayfa bu sayıyı I diye gösterir. Eklemeli sıralamanın her kaydırması tam bir ters çifti giderir, bu yüzden kaydırma sayısı I'dır. İkinci elemandan başlayarak her eleman, yerini bulduğunu anlamak için bir karşılaştırma daha yapar; yalnız dizinin en başına kadar giden eleman bu son soruyu sormaz. Böylece karşılaştırma sayısı I + (n − 1) − L olur; L, kendinden öncekilerin hepsinden küçük olan eleman sayısıdır. Varsayılan dizide I = 311 ve L = 4: 311 + 31 − 4 = 338, sayfadaki sayacın gösterdiği değer. Rastgele bir dizilişte her çift yarı olasılıkla terstir; beklenen I = n(n − 1)/4, yani 32 eleman için 248. Kabarcık sıralaması da yalnız komşuları takas ettiğinden tam I takas yapar; sayfa takası iki yazma saydığı için Yazma sütununda 2·I = 622 görürsün."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı işi iki kez yapma",
      "body": "İkili aramada elediğin kartlara geri dönmezsin. Başka algoritmalarda aynı hesap tekrar karşına çıkabilir. Fibonacci sayılarını toplarken bulduğun sonuçları saklamak yeniden hesaplamayı önler.",
      "formula": "C(n) = 2·F(n + 1) − 1 · F(n) ≈ φⁿ/√5 · bellekli: 2n − 1 çağrı (n ≥ 2)",
      "formulaNote": "C(32) = 2·3 524 578 − 1 = 7 049 155. Sayfada tablodan okuma da bir çağrı sayılır; 2n − 1 buradan gelir.",
      "more": "Bir çağrı kaça dallanıyor?",
      "further": [
        "Fibonacci'nin tanımı kendini çağırır: F(n) = F(n − 1) + F(n − 2). Bunu olduğu gibi koda dökersen aynı alt problem defalarca, her seferinde sıfırdan çözülür. Çağrı sayısı C(n) = C(n − 1) + C(n − 2) + 1 kuralıyla büyür; C(0) = C(1) = 1 ile başlayınca kapalı biçimi C(n) = 2·F(n + 1) − 1 çıkar. Sayfa naif sürümü gerçekten çalıştırır: n = 32 için 7 049 155 çağrı. Her sonucu ilk hesapta bir tabloya yazıp ikinci kez sorulduğunda tablodan okuyan <strong>bellekli</strong> sürüm aynı sayıyı 63 çağrıyla, aşağıdan yukarı bir döngü 31 toplamayla bulur. Ardışık çağrı sayılarının oranı 2'ye değil altın orana, φ ≈ 1,618'e yaklaşır; büyüme 2ⁿ değil φⁿ hızındadır. <strong>Dinamik programlama</strong> bu fikrin genelidir: en uzun ortak alt dizi probleminde m ve n harfli iki sözcük için m·n gözlü bir tablo doldurmak yeter, oysa naif özyineleme ortak harf azaldıkça patlar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sıradaki adımı gerekçelendir",
      "body": "Bir yol ararken de neyi eleyebileceğini bilmek gerekir. En az duraklı yol her zaman en ucuzu mu? Doğrudan yolculuk 8 lira, iki kısa yolculuk üçer liraysa durak sayısı artarken toplam ücret düşer.",
      "formula": "Gevşetme: d[v] ← min(d[v], d[u] + w(u, v))",
      "formulaNote": "Dijkstra her düğümü bir kez kesinleştirir ve ondan çıkan kenarlara yalnız o anda bakar; Bellman–Ford bütün kenarları en çok n − 1 tur boyunca yeniden dener, yani O(düğüm × kenar) iş yapar. n. turda hâlâ kısalan bir kenar varsa çizgede negatif çevrim vardır ve en kısa yol tanımsızdır.",
      "more": "Çizgelerde sıra ve maliyet hangi kararı değiştirir?",
      "further": [
        "Bir çizgeyi gezerken sıradaki düğümü nereden aldığın her şeyi belirler. <strong>BFS</strong> bir kuyruk kullanır: ilk giren ilk çıkar, çizge katman katman taranır ve bir düğüme ilk varış en az kenarlı yoldur. <strong>DFS</strong> bir yığın kullanır: son giren ilk çıkar, bir dalın dibine kadar inilir; bulunan şey bir yoldur, en kısası olması gerekmez. Kenarların ağırlığı varsa az kenarlı yol pahalı olabilir. <strong>Dijkstra</strong> bu yüzden her adımda uzaklığı en küçük olan, henüz kesinleşmemiş düğümü seçer ve onu bir daha güncellemez. Bu kararın dayanağı tek bir varsayımdır: ağırlıklar negatif değilse, daha uzaktaki bir düğümden geçen hiçbir yol kesinleşmiş uzaklığı düşüremez. Tek bir negatif kenar bu güvenceyi bozar. Sayfanın referansı olan <strong>Bellman–Ford</strong> hiçbir düğümü erken kesinleştirmez: bütün kenarları n − 1 tur boyunca yeniden dener, negatif kenarda da doğru kalır, negatif çevrimi de yakalar. Bedeli daha çok iştir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Her denemede önce hangi adımı sayacağını seç. Arama sekmesinde aynı hedefe üç farklı yoldan ulaş. Sonra diğer yöntemlerde girdi sırasını, yol maliyetini ve saklanan ara sonuçları değiştir.",
    "experiments": [
      {
        "title": "Sıralı girdi işleri kolaylaştırır mı?",
        "predict": "32 sayının hepsi sıralı. Hızlı sıralamada diziyi bölen sayıyı, yani pivotu, sondan ya da ortadan seçersen kaç karşılaştırma yaparsın?",
        "do": "Sıralama sekmesinde Hızlının en kötüsü ayarını seç. Pivot kuralını parçanın ortadaki elemanına getir. Sonra aynı girdide eklemeli sıralamayı dene.",
        "observe": "Pivot olarak son elemanı seçince 496, ortadakini seçince 103 karşılaştırma yapıldı. Eklemeli sıralama 31 karşılaştırmada bitti.",
        "explain": "Son eleman burada en büyük sayı. Her bölmede yalnız o sayı yerini bulur. Ortadaki eleman ise diziyi birbirine yakın iki parçaya ayırır.",
        "id": "deney-hizli-siralamayi-en-iyi-gunundeki-diziyle-cokert"
      },
      {
        "title": "Dizinin ortası ile değerlerin ortası",
        "predict": "31 kartın 22’ncisini ararken soldan başlamak mı, aralığı ikiye bölmek mi, değerin yerini tahmin etmek mi daha az yoklama ister?",
        "do": "Arama sekmesinde Aramayı sıfırla’yı seç. Sonra hedefi dizide olmayan komşu değere getir. Son olarak 255 elemanlı çarpık dağılımı seç.",
        "observe": "52 için sırayla 22, 4 ve 1 yoklama yapıldı. 52,5 için sayılar 31, 5 ve 1. Çarpık örnekte 128, 1 ve 128 yoklama yapıldı.",
        "explain": "Ara değerlemeli arama uçlardaki sayılardan hedefin yerini kestiriyor. Aralıklar çok değişince tahmin şaşabilir. İkili arama ise yalnız konumları kullanarak ortaya bakıyor.",
        "id": "deney-uc-arama-bir-dizi-tahmin-etmek-ne-zaman-ise-yarar"
      },
      {
        "title": "Beş kenarın bedeli",
        "predict": "Bir ızgarada aynı iki nokta arasında beşer kenarlı iki yol var. Aynı sayıda kenardan geçmek aynı tutarı ödeyeceğin anlamına gelir mi?",
        "do": "Çizgeler sekmesinde Çizgeyi sıfırla’yı seç. Dijkstra’nın bulduğu yolu ve maliyeti yaz. Yöntemi BFS yap ve aynı iki değeri oku.",
        "observe": "Dijkstra’nın beş kenarlı yolu 14, BFS’nin beş kenarlı yolu 25 birim tuttu.",
        "explain": "Enine arama olan BFS, başlangıca aynı sayıda kenar uzaklıktaki noktaları birlikte ele alıyor. Bu örnekte kenarların bedelleri farklı. Dijkstra ise biriken maliyeti kullanıyor.",
        "id": "deney-az-kenar-mi-az-maliyet-mi-dijkstra-nerede-yanilir"
      },
      {
        "title": "Bir sonucu saklamanın etkisi",
        "predict": "Fibonacci hesabında 20’den 30’a geçerken eski sonuçları saklamak çağrı sayısını ne kadar değiştirir?",
        "do": "Büyüme ve dinamik programlama sekmesini sıfırla. Fibonacci bölümünde 20 ve 30 için iki yöntemin de çağrı sayısını yaz.",
        "observe": "Doğrudan özyineleme 21.891 çağrıdan 2.692.537 çağrıya çıktı. Sonuçları saklayan yöntemde sayı 39’dan 59’a çıktı.",
        "explain": "İlk yöntem aynı sayıyı birçok dalda yeniden hesaplıyor. İkinci yöntem o sayı için tabloya bakıyor. Tabloya bakışlar da birer çağrı olarak sayıldı.",
        "id": "deney-egimi-oku-patlamayi-say"
      }
    ]
  },
  "wow": [
    {
      "title": "Yirmi dakika, kâğıtsız kalemsiz",
      "body": "1956'da Edsger Dijkstra, Amsterdam'da nişanlısıyla bir kafe terasında otururken, yeni ARMAC bilgisayarını tanıtmak için gösterişli bir problem arıyordu: iki şehir arasındaki en kısa yol. Algoritmayı yirmi dakikada, kâğıt kalem olmadan tasarladığını anlattı; 1959'da üç sayfalık bir makale olarak yayımlandı. Bugün her navigasyon uygulamasının çekirdeğinde o yirmi dakikanın torunları çalışır."
    },
    {
      "title": "Dokuz yıl saklanan ortadaki hata",
      "body": "2006'da Java'nın standart kütüphanesindeki ikili arama ve birleştirmeli sıralama kodunda bir hata açıklandı: ortayı bulan (alt + üst) / 2 toplama işlemi, yaklaşık bir milyar (2³⁰) ve daha çok elemanlı dizilerde 32 bitlik tam sayının sınırını aşıp negatif bir indeks üretebiliyordu. Hata yaklaşık dokuz yıl fark edilmeden durmuştu; kodu yazan Joshua Bloch, aynı tuzağı Jon Bentley'nin 1986 tarihli <em>Programming Pearls</em> kitabındaki örneğin de taşıdığını yazdı. Beş satırlık bir algoritma bile 'her girdide doğru' olmayı zor kılar."
    },
    {
      "title": "Otuz altı bin yıl ile bir göz kırpması arası",
      "body": "Naif özyinelemeyle F(100) hesaplamak 2F(101) − 1 ≈ 1,15 × 10²¹ çağrı ister. Saniyede bir milyar çağrı yapan bir bilgisayar bunu yaklaşık 36 000 yılda bitirir; bin kat hızlı bir makine 36 yılda. Aşağıdan yukarı bir döngü aynı sayıyı 99 toplamayla verir: F(100) = 354 224 848 179 261 915 075. Donanım 1000 kat, algoritma 10¹⁹ kat kazandırdı."
    }
  ],
  "worked": {
    "title": "12 nerede olabilir?",
    "prompt": "Kartlarda soldan sağa 1, 3, 5, 7, 9, 11, 13, 15 yazıyor. Arama yalnız açtığı kartları görüyor. İkili arama 12 için hangi kartlara bakar?",
    "steps": [
      "Sekiz kartın ortasında iki kart var. Soldakini aç. 7, 12’den küçük. Aradığın kart varsa sağdaki dört karttan biri olmalı.",
      "9, 11, 13 ve 15 arasında yine ortadaki iki karttan soldakine bak. 11 de küçük. Sağda iki aday kaldı.",
      "İki adayın soldakini aç. 13, 12’den büyük. 13 ile sağındakini ele. Artık bakılacak kart kalmadı."
    ],
    "result": "7, 11 ve 13’e baktın. Sıralama sayesinde 12’nin ancak 11 ile 13 arasında bulunabileceğini biliyorsun. Bu kartlar bitişik olduğuna göre dizide 12 yok."
  },
  "misconceptions": [
    {
      "myth": "O(n log n) bir yöntem her girdide O(n²) olandan az iş yapar.",
      "truth": "O-gösterimi büyük n için büyüme biçimini söyler; belli bir girdide kimin önde olduğunu söylemez. Sayfada 32 elemanlı sıralı girdide eklemeli sıralama 31, birleştirmeli sıralama 80, son eleman pivotlu hızlı sıralama 496 karşılaştırma yapar. Rastgele girdide tablo döner: beklenen değerler eklemelide 275,94, birleştirmelide 121,5. Python'un Timsort'u ve Java'nın sıralayıcıları bu yüzden kısa parçalarda eklemeli sıralamaya geçer."
    },
    {
      "myth": "Özyineleme yavaştır; döngü her zaman daha iyidir.",
      "truth": "Yavaş olan özyineleme değil, aynı alt problemi tekrar tekrar çözmektir. Birleştirmeli ve hızlı sıralama özyinelemelidir ve en az iş yapan sıralamalar arasındadır; her çağrı farklı bir parçayı işler. Naif Fibonacci'yi batıran şey aynı F(k)'nın defalarca sıfırdan hesaplanmasıdır. Bellekli sürüm özyinelemeyi korur, tekrarı siler: sayfada n = 30 için 2 692 537 çağrı 59'a iner."
    },
    {
      "myth": "Dijkstra ağırlıklı her çizgede en kısa yolu bulur.",
      "truth": "Yalnız ağırlıklar negatif değilken. Yöntem bir düğümü kesinleştirdikten sonra ona bir daha dokunmaz; sonradan işlenen negatif bir kenar daha ucuz bir yol açarsa bunu göremez. Sayfadaki “Negatif kenar (yönlü)” çizgesinde beş düğümün üçünde yanılır. Negatif kenar varsa Bellman–Ford gerekir; negatif çevrim varsa “en kısa yol” sorusunun kendisi tanımsızdır."
    },
    {
      "myth": "Doğru sıralayan iki yöntem aynı çıktıyı verir.",
      "truth": "Anahtarlar birbirinden farklıysa evet; eşit anahtar varsa hayır. <strong>Kararlı</strong> bir yöntem eşit anahtarlı kayıtların ilk sırasını korur, kararsız olan bozabilir. Kararlılık sınaması düğmesindeki 12 elemanlı dizide seçmeli sıralama 15 eşit çiftten 5'inin sırasını bozar; hızlı sıralama 7'sini, yığın sıralaması 8'ini. Birleştirmeli, eklemeli ve kabarcık sıralaması 15 çiftin hepsini korur. Önce ada, sonra bölüme göre sıralanan bir sınıf listesinde aradaki fark, bölüm içinde adların alfabetik kalıp kalmamasıdır."
    }
  ],
  "glossary": [
    {
      "term": "Algoritma",
      "definition": "Bir problemi, her geçerli girdide sonlu sayıda kesin adımla çözen yöntem."
    },
    {
      "term": "O-gösterimi (Big-O)",
      "definition": "İşlem sayısının girdi büyüklüğü n ile hangi biçimde büyüdüğünü sabitleri atarak yazan gösterim; O(n²), O(n log n), O(log n) gibi."
    },
    {
      "term": "Ters çift",
      "definition": "Dizide solda duran büyük, sağda duran küçük iki elemanın oluşturduğu çift; sayısı dizinin sıralı olmaktan ne kadar uzak olduğunu ölçer."
    },
    {
      "term": "Kararlı sıralama",
      "definition": "Eşit anahtarlı kayıtların girdideki sırasını çıktıda da koruyan sıralama yöntemi."
    },
    {
      "term": "Pivot",
      "definition": "Hızlı sıralamanın parçayı “küçükler sola, büyükler sağa” diye böldüğü referans eleman; seçimi bölmelerin dengesini belirler."
    },
    {
      "term": "Yoklama",
      "definition": "Aramada bir gözün hedefle karşılaştırılması; bu sayfada arama yöntemlerinin işi yoklama sayısıyla ölçülür."
    },
    {
      "term": "Bellekleme (memoizasyon)",
      "definition": "Bir alt problemin yanıtını ilk hesapta bir tabloya yazıp sonraki sorularda tablodan okuma; dinamik programlamanın temel aracı."
    },
    {
      "term": "Kuyruk ve yığın",
      "definition": "İki bekleme düzeni: kuyrukta ilk giren ilk çıkar (BFS), yığında son giren ilk çıkar (DFS)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede bir algoritma için “çalışıyor” demek yeterlidir; lisansta, <strong>Veri Yapıları ve Algoritmalar</strong> ile <strong>Algoritma Analizi</strong> derslerinde iki soru daha sorulur: <strong>neden her girdide doğru</strong> ve <strong>tam olarak kaç işlem</strong>? İlkine döngü değişmeziyle yanıt verilir: “her turun sonunda ilk i eleman sıralıdır” gibi, baştan sona doğru kalan bir cümle. İkincisine yineleme bağıntılarıyla: birleştirmeli sıralama için T(n) = 2T(n/2) + n yazılır ve Master teoremi bunun n log n büyüdüğünü söyler. Sonra bir alt sınır gelir: her karşılaştırma iki yola ayrılan bir karar ağacı kurar; n! dizilişi ayırt etmek için ağacın derinliği en az log₂(n!) ≈ n log₂ n − 1,44n olmalıdır. Hiçbir karşılaştırma sıralaması bunun altına inemez; birleştirmeli sıralama neredeyse ona dokunur. Bu sayfadaki Kuram sütunu, o derslerde tahtaya yazılan kapalı biçimlerin sayıya dökülmüş hâlidir.",
      "Oradan sonra yol çatallanır. Dijkstra ve A* negatif olmayan ağırlıklarla en kısa yolu bulur, Bellman–Ford negatif kenarı da taşır. Dinamik programlama, sırt çantası ve dizi hizalama gibi alt problemleri çakışan soruları çözer; sayfadaki en uzun ortak alt dizi tablosu, dizi hizalamada doldurulan tabloların yakın akrabasıdır. Rastgele algoritmaların analizi hızlı sıralamanın pivot şansını beklenen değer hesabına bağlar: rastgele pivotla beklenen karşılaştırma sayısı 2(n + 1)Hₙ − 4n, büyük n'de yaklaşık 2n ln n ≈ 1,39 n log₂ n'dir. <strong>Olasılık</strong> ve <strong>Ayrık Matematik</strong> dersleri bu hesapların dilini verir. En büyük soru ise hâlâ açıktır: yanıtı hızla doğrulanabilen her problem hızla çözülebilir mi? Bu, P ile NP'nin eşit olup olmadığı sorusudur ve 1971'den beri kimse yanıtlayamadı. Bu sayfadaki 7 049 155 çağrı ile 63 çağrı arasındaki uçurum, iyi bir fikrin neyi değiştirebileceğinin küçük bir örneğidir."
    ],
    "topics": [
      "Döngü değişmezi ve doğruluk ispatı",
      "Yineleme bağıntıları ve Master teoremi",
      "Karşılaştırmalı sıralama alt sınırı",
      "Ortalama durum analizi ve beklenen değer",
      "Dijkstra, Bellman–Ford ve A*",
      "Dinamik programlama",
      "P ve NP"
    ]
  },
  "quiz": [
    {
      "question": "Küçükten büyüğe sıralı dokuz kartta beşinci kart 18 çıktı. 14’ü ararken kaç aday kaldı?",
      "options": [
        "Dört",
        "Beş",
        "Sekiz"
      ],
      "answer": 0,
      "explanation": "18’i ve sağındaki dört kartı elersin. Solda dört kart kalır."
    },
    {
      "question": "Yedi sıralı kartta aradığın sayı yok. Her seferinde ortaya bakarsan kaç yoklama yaparsın?",
      "options": [
        "İki",
        "Üç",
        "Yedi"
      ],
      "answer": 1,
      "explanation": "Aday sayısı 7’den 3’e, sonra 1’e, son yoklamayla 0’a iner."
    },
    {
      "question": "Sırası bozulmuş bir dizide ikili arama ilk yoklamada 30’u buldu. Buradan ne çıkarabilirsin?",
      "options": [
        "Dizi sıralıdır",
        "Diğer hedefleri de bulur",
        "30 dizide vardır"
      ],
      "answer": 2,
      "explanation": "Doğrudan gördüğün eşleşme geçerlidir. Başka bir aramada yanlış taraftaki bir kartı eleme olasılığı sürer."
    }
  ],
  "next": [
    {
      "href": "siralama-algoritmalari.html",
      "title": "Sıralama: Adımlar ve Kararlılık",
      "why": "Kabarcık, seçmeli ve eklemeli sıralamayı etiketli kayıtlarda adım adım izle: eşit anahtarlar yer değiştiriyor mu, hangi bölge kesinleşti, döngü değişmezi ne diyor?"
    },
    {
      "href": "siralama-yarisi.html",
      "title": "Sıralama Yarışı: Aynı Girdi, Farklı İş",
      "why": "Kabarcık, son-pivotlu hızlı ve birleştirmeli sıralama aynı dizinin kopyasında yarışır; karşılaştırmalar, ana diziye ve tampona yazmalar ayrı sayılır."
    },
    {
      "href": "yol-bulma-algoritmalari.html",
      "title": "Yol Bulma: Az Adım mı, Az Maliyet mi?",
      "why": "Bu sayfada olmayan A* orada: hücre bedelleri farklı bir ızgarada BFS en az adımı, Dijkstra ve A* en az maliyeti bulur; aynı haritada karşılaştır."
    },
    {
      "href": "algoritma-karmasikligi.html",
      "title": "Algoritma Karmaşıklığı ve Ölçeklenme: Sınıflar, NP ve Yaklaşık Çözümler",
      "why": "O, Ω ve Θ'yı birbirinden ayır: Büyüme sınıfları sekmesinde bir T(n) için alt ve üst sabitleri (c₁, c₂) kendin dene, iki maliyet eğrisini yarıştırıp sabitlerin neden gizlendiğini gör."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · 6.006 Introduction to Algorithms (Spring 2020)",
      "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
      "note": "Ders videoları ve notlar: sıralama, ikili arama, graf taraması, dinamik programlama (İngilizce, açık ders)."
    },
    {
      "title": "Khan Academy · Algorithms",
      "url": "https://www.khanacademy.org/computing/computer-science/algorithms",
      "note": "İkili arama, asimptotik gösterim, özyineleme, sıralama ve BFS üzerine lise düzeyinde etkileşimli ders (İngilizce)."
    },
    {
      "title": "Vikipedi · Algoritma",
      "url": "https://tr.wikipedia.org/wiki/Algoritma",
      "note": "Terimin kökeni (el-Harezmî), tarihçe ve temel sınıflandırma, Türkçe."
    },
    {
      "title": "Wikipedia · Quicksort",
      "url": "https://en.wikipedia.org/wiki/Quicksort",
      "note": "Hoare'nin 1959–1961 öyküsü, Lomuto ve Hoare bölmeleri, en kötü ve ortalama durum analizi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sekiz karttan yalnız birine bakıp dördünü birden nasıl elersin?",
    "intro": "Kartların küçükten büyüğe dizildiğini biliyorsun. 13’ü ararken soldan dördüncü kartı açıyorsun. Üzerinde 7 yazıyor. Soldaki üç kartı da açman gerekir mi?",
    "lens": "Önce 13’ü, sonra 3’ü ara. İlk açılan kart aynı. Altındaki çizgi hangi kartların hâlâ aday olduğunu gösteriyor.",
    "practice": "Bir kartı yanlışlıkla elemek mümkün mü?",
    "takeaway": "Dördüncü kart 7 ise sıralı bir dizide ilk dört kartın hiçbiri 13 olamaz. Tek bir bakışta dört kart elemeni sağlayan bilgi sıralamaydı. Bir algoritmayı değerlendirirken her adımda ne öğrendiğini ve sonucun hangi koşulda geçerli olduğunu birlikte açıkla."
  },
  "moments": {
    "3": {
      "at": 310,
      "question": "Aradığın sayı 3 olunca ilk yoklamadan sonra neden dört yerine üç aday kaldı?",
      "description": "7 ve sağındaki dört kart elendi. Geriye 7’nin solundaki üç kapalı kart kaldı."
    },
    "13": {
      "at": 310,
      "question": "7’ye baktıktan sonra çizgi hangi kartların altında kaldı? Soldakileri açmadan neden eledin?",
      "description": "İlk dört kart elendi. Çizgi sağdaki dört kartın altında. Sıralama sayesinde soldakilerin hiçbirinin 7’den büyük olamayacağını biliyorsun."
    }
  }
};
