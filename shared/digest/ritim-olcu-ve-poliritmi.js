window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ritim-olcu-ve-poliritmi"] = {
  slug: "ritim-olcu-ve-poliritmi",
  title: "Ritim, Ölçü ve Poliritmi: Vuruş ve Döngü",
  field: "Sanat ve Müzik",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Zaman imzası vuruş sayısını ve vuruş notasını yazar; tempo vuruşların ne kadar sürdüğünü verir. Aksak 9/8 ile poliritmin birlikte vuruşları toplama, bölen ve en küçük ortak katla aynı sorudur.",
  hook:
    "Bir orkestra şefi kolunu indirdiğinde herkes aynı saniyede başlamaz; önce bir vuruş süresini, sonra o süre içindeki vurguları paylaşırlar. Peki 4/4 yazılı bir parçada tempo 96 iken bir ölçü tam kaç saniye sürer, Türk müziğindeki 9/8'de üçlü grup neden bazen aksak bazen düz sayılır ve 3'e 2 karşı nabız ne zaman yeniden birlikte vurur?",
  bigIdea:
    "Ritim burada <strong>zamanın bölünmesi</strong> olarak modellenir: her vuruş eşit süre taşır, ölçü bu vuruşları sayar, aksan grupları aynı toplam uzunluk içinde farklı vurgu döngüleri kurar. İki periyodik nabız aynı anda yeniden vurduğunda bu, aritmetikteki <strong>en küçük ortak kat</strong> ile aynı sorudur.",
  story: [
    "Batı notasında zaman imzası çoğu zaman 17. yüzyıl sonrası yaygınlaşan çift sayılı biçimlerle okunur; pay kaç vuruş, payda hangi notanın bir vuruşu taşıdığını gösterir. Erken çok sesli müzikte ölçü çizgisi vuruşları görünür kılmak için yazılmaya başlandı; tempo ise uzun süre sözlü ya da hareketle verildi. 19. yüzyılda Maelzel tipi metronom, dakikada dörtlük vuruş sayısını (BPM) ölçülebilir bir sayıya bağladı; Beethoven'ın metronom işaretleri hâlâ tartışılır, çünkü çalgı ve salon koşulları bugünkünden farklıydı. Bu sayfa metronom gösterimini kabul eder ama yalnızca eşit vuruşlu, noktalama ve bağsız bir öğretim modeli kurar.",
    "Türk ve Balkan müziğinde 9/8 çok kullanılır; notada tek imza yazılır, vurgunun sekizliklere nasıl gruplandığı icraya ve türe bağlıdır. Gruplar toplamda dokuz sekizlik ettiği sürece aynı ölçü süresi içinde farklı aksan döngüleri mümkündür: 2+2+2+3, 3+2+2+2, 2+3+2+2 veya eşit üçlüler 3+3+3. Buradaki öğretim ayrımı şudur: en az bir üçlü grup varsa ve düzen 3+3+3 değilse etiket <strong>aksak</strong>; yalnızca 3+3+3 ise <strong>düz 9/8</strong> denir. Bu sınıflandırma notasyonu tekilleştirir, kulak algısının bütün nüansını taşımaz.",
    "Poliritm, aynı zaman çerçevesinde iki farklı bölünme periyodunun üst üste işlenmesidir. Afrika ve Latin geleneklerinde el davulları ve dans adımlarında 3'e 2, 4'e 3 gibi katmanlar sık duyulur; Batı yazımında çoğu zaman iki ayrı çizgiyle gösterilir. Matematiksel olarak her nabız vuruş numaralarında belirli aralıklarla tekrar eder; iki nabızın aynı anda vurduğu anlar, her iki periyot da bu numarayı böldüğünde oluşur. Bu tekrar uzunluğu en küçük ortak kattır; Euclid algoritması ebobsuz paydalar için de aynı sonucu verir.",
    "Film ve pop müziğinde ölçü duygusu kesimlere ve döngülere de taşınır; ama temel soru hep aynıdır: bir döngü kaç saniye ve alt birimler nasıl paylaşılır. Bu sayfa melodi ve telifli örnek kullanmaz; yalnız süre ve vurgu mantığını kutu çizimleri, sayılar ve isteğe bağlı kısa tık sesleriyle gösterir.",
  ],
  core: [
    {
      heading: "Payda notası vuruşu belirler",
      body:
        "Tempo etiketi BPM, bu sayfada dakikada kaç dörtlük vuruş aktığını gösterir. Bir vuruşun süresi ise paydada yazan nota değerine göre ölçeklenir: payda 4 iken her vuruş bir dörtlük kadar taşınır; payda 8 olunca aynı BPM'de sekizlik vuruş yarı süre taşır. Ölçü süresi pay ile vuruş süresinin çarpımıdır. Model her vuruşu eşit uzunlukta sayar; noktalı nota, triol veya swing bu hesaba girmez.",
      formula: "t<sub>vuruş</sub> = (60 / BPM) · (4 / payda) s ; t<sub>ölçü</sub> = pay · t<sub>vuruş</sub>",
      formulaNote: "6/8 gibi bileşik ölçülerde yorum yönteme göre değişir; burada pay kadar sekizlik vuruş sayılır.",
    },
    {
      heading: "9/8'de grup, vurguyu tanımlar",
      body:
        "Dokuz sekizlik toplamı sabit kalır; değişen şey kalın aksan çizgilerinin yere düşmesidir. 3+3+3 üç eşit grubu vurgular ve bu sayfada düz 9/8 sayılır. 3+2+2+2 gibi dizilimlerde üçlü grup var ama düzen 3+3+3 olmadığı için aksak etiketi gelir. 2+2+2+3'te de üçlü son gruptadır; yine aksaktır. Grupların toplamı dokuz değilse sınıflandırma geçersiz döner.",
      formula: "gruplar → toplam 9 ; 3+3+3 → düz ; en az bir 3 ve düzen ≠ 3+3+3 → aksak",
      formulaNote: "Gerçek icrada hafif rubato ve süsleme vurguyu kaydırır; model sekizlikleri eşit uzunlukta çizer.",
    },
    {
      heading: "Poliritmde birlikte vuruş",
      body:
        "Üst nabız her a vuruşta, alt nabız her b vuruşta işaretlenir. Vuruş numarası t hem a'ya hem b'ye bölündüğünde iki nabız aynı anda vurur. Bu t değerleri 0'dan başlayarak LCM(a,b) aralığıyla tekrar eder; bir döngüde birlikte vuruş sayısı genelde 2'dir (başlangıç ve döngü sonu). Referans tempo yalnızca dinletmede vuruşlar arası saniyeyi verir; LCM vuruş cinsindendir ve BPM ile ölçeklenmez.",
      formula: "birlikte periyot = LCM(a, b) vuruş ; t ≡ 0 (mod a) ve t ≡ 0 (mod b)",
      formulaNote: "Örnek: a=3, b=2 → LCM=6; vuruş 0 ve 6 birlikte; arada yalnızca tek nabızlar çalar.",
    },
    {
      heading: "Ebobsuz paydalar ve EBOB",
      body:
        "LCM(a,b) = |a·b| / EBOB(a,b). 3 ve 2 aralarında asaldır; ortak bölen yalnız 1'dir, bu yüzden LCM doğrudan 6 olur. 4 ve 6 için EBOB 2'dir; LCM 12'dir. Poliritmi tuvalinde turuncu işaretler bu ortak vuruşları gösterir. İki nabız aynı çarpanı paylaştıkça döngü uzar; kulak için gerilim uzar, çözülme daha seyrek gelir.",
      formula: "LCM(a,b) = (a · b) / EBOB(a,b)",
      formulaNote: "Sayfa çekirdeği gcd ve lcm fonksiyonlarıyla aynı tanımı kullanır; negatif veya sıfır girilmez.",
    },
  ],
  lab: {
    intro:
      "<a href='#aksak-grup-atolyesi'>9/8 aksak grup atölyesinde</a> 3+2+2+2 vurgusu için etiket tahminini kaydedip modele karşılaştırabilirsin. Laboratuvar üç sekmedir: <strong>01 · Ölçü ve tempo</strong>, <strong>02 · 9/8 ve aksak</strong> ve <strong>03 · Poliritmi</strong>. Her sekmede tuval ve kartlar sessizce okunur; poliritmide isteğe bağlı <strong>Dinlet (tıklama)</strong> kısa sinüs tıkları çalar, üstteki <strong>Sesi durdur</strong> veya Esc sesi keser. <strong>Sıfırla</strong> düğmeleri ölçü ve poliritmi sekmelerini varsayılana döndürür; klavyede R tuşu açık sekmede de sıfırlar.",
    experiments: [
      {
        title: "Varsayılan 4/4'te süreler",
        predict: "Vuruş sayısı 4, vuruş notası 4 (dörtlük), tempo 96 iken ölçü süresi ve tek vuruş süresi kaç saniye olmalı?",
        do: "Ölçü sekmesinde denetimleri sıfırlamadan bırak veya <strong>Sıfırla</strong>ya bas. <strong>Ölçü süresi</strong>, <strong>Vuruş süresi</strong> ve <strong>Zaman imzası</strong> kartlarını oku.",
        observe: "Zaman imzası 4/4 görünür. Ölçü süresi yaklaşık 2,50 s, vuruş süresi yaklaşık 0,63 s yazılır; tuvalede dört eşit kutu çizilir, birinci vuruş vurgulu renkte.",
        explain: "t<sub>vuruş</sub> = (60/96)·(4/4) = 0,625 s → ekranda 0,63 s; t<sub>ölçü</sub> = 4·0,625 = 2,50 s. BPM dörtlük başına olduğu için payda 4 iken ölçek çarpanı 1'dir.",
      },
      {
        title: "Payda 8 olunca vuruş kısalır",
        predict: "Aynı 96 BPM'de vuruş notasını 8 (sekizlik) yaparsan tek vuruş süresi yarıya iner mi? 4 vuruşluk ölçü toplam süresi ne olur?",
        do: "Ölçü sekmesinde <strong>Vuruş notası (payda)</strong> menüsünden 8'i seç. Payı 4 bırak; kartları yeniden oku.",
        observe: "Vuruş süresi yaklaşık 0,31 s olur; ölçü süresi yaklaşık 1,25 s. Zaman imzası 4/8 görünür; kutu sayısı değişmez, kutular aynı genişlikte kalır çünkü tuvale pay kadar vuruş çizilir.",
        explain: "Payda iki katına çıkınca (4→8) çarpan 4/payda yarıya iner: vuruş 0,625 s'den 0,3125 s'ye düşer. Ölçü hâlâ dört vuruş taşır ama her vuruş sekizlik değerinde sayıldığı için toplam ölçü süresi yarılanır.",
      },
      {
        title: "Düz ile aksak 9/8",
        predict: "Hazır dizilimde 3+3+3 ile 3+2+2+2 seçildiğinde <strong>Öğretim sınıfı</strong> kartı hangi etiketleri gösterir?",
        do: "Aksak sekmesinde <strong>Hazır 9/8 dizilimi</strong> menüsünden önce 3 + 3 + 3 (düz), sonra 3 + 2 + 2 + 2'yi seç. Grup dizisi ve sınıf kartlarını karşılaştır.",
        observe: "3+3+3'te sınıf düz 9/8 yazar; durum satırı üç eşit grup olduğunu ve aksak sayılmadığını söyler. 3+2+2+2'de sınıf aksak 9/8 olur; aksan çizgileri ilk sekizlikte kalın, sonraki gruplarda grup başlarında tekrar kalınlaşır.",
        explain: "Sınıflandırma yalnızca grup sayılarına bakar: toplam 9, 3+3+3 ise düz; en az bir 3'lü grup var ve düzen 3+3+3 değilse aksak. İkisi de aynı toplam sekizlik uzunluğundadır, vurgu döngüsü farklıdır.",
      },
      {
        title: "Poliritmde LCM değiştirmek",
        predict: "Üst nabız 3, alt nabız 2 iken birlikte periyot kaç vuruş? Üstü 4, altı 3 yapınca LCM artar mı?",
        do: "Poliritmi sekmesinde varsayılanları oku; sonra <strong>Üst nabız a</strong>yı 4, <strong>Alt nabız b</strong>yi 3 yap. LCM ve bir döngüdeki birlikte vuruş kartlarına bak.",
        observe: "Varsayılanda birlikte periyot 6 vuruş, döngüde iki kez birlikte vuruş görünür; sonraki birlikte vuruş vuruş 6 yazar. 4 ve 3'te periyot 12 vuruşa çıkar, turuncu işaretler seyrekleşir.",
        explain: "LCM(3,2)=6 çünkü 3 ve 2 aralarında asal. LCM(4,3)=12; EBOB 1'dir. Bir döngüde başlangıç ve periyot sonu çoğu zaman birlikte vuruştur; aradaki tek-nabız vuruşları poliritmin gerilimini oluşturur.",
      },
    ],
  },
  wow: [
    {
      title: "Tek imza, dört aksan dünyası",
      body:
        "9/8 yazılı bir parça notada tek satırda durur; ancak aynı dokuz sekizlik 2+2+2+3, 3+2+2+2 veya 3+3+3 diye yorumlandığında vurgu tamamen değişir. Bu yüzden ölçü sayısı tek başına ritmi anlatmaz; grup bilgisi şarttır.",
    },
    {
      title: "Metronom tartışması hâlâ sürüyor",
      body:
        "19. yüzyıl metronomları tempo diye somut bir sayı verdi; yine de bestecilerin işaretleri çoğu zaman yorum rehberidir. Akademik tartışmalar, dönemin çalgıları ve salon alışkanlıkları yüzünden bugünkü BPM ile birebir örtüşmeyebileceğini hatırlatır; sayfa bu yüzden formülü ölçülebilir kılıp yorumu sana bırakır.",
    },
    {
      title: "3'e 2, altı vuruşta buluşur",
      body:
        "İki nabız farklı bölünüyor gibi duyulur ama aritmetikte soru şudur: hangi vuruş numarası hem 3'e hem 2'ye tam bölünür? En küçük pozitif cevap 6'dır; bu yüzden klasik 3:2 poliritmi altı vuruşluk bir nefeste tam tur atar.",
    },
  ],
  worked: {
    title: "4/4 ve 6/8: aynı BPM, farklı ölçü süresi",
    prompt:
      "Tempo 120 BPM iken önce 4/4, sonra 6/8 ölçüsünün bir ölçü süresini ve tek vuruş süresini hesapla. Payda değişince aynı BPM neden farklı vuruş uzunluğu üretir? Sonuçları sayfadaki formülle doğrula.",
    steps: [
      "4/4 için payda 4: t<sub>vuruş</sub> = (60/120)·(4/4) = 0,50 s. Pay 4 olduğundan t<sub>ölçü</sub> = 4·0,50 = 2,00 s.",
      "6/8 için payda 8: t<sub>vuruş</sub> = (60/120)·(4/8) = 0,25 s. Pay 6 olduğundan t<sub>ölçü</sub> = 6·0,25 = 1,50 s.",
      "Aynı BPM'de payda iki katına çıkınca sekizlik vuruş yarı süreye iner; pay artınca ölçüde daha çok vuruş taşınır ama her vuruş kısa olduğu için toplam ölçü 2,00 s'den 1,50 s'ye düşer.",
      "Sayfada dene: Ölçü sekmesinde tempo 120, pay 4, payda 4 iken ölçü 2,00 s gösterilir. Payı 6, paydayı 8 yap: vuruş 0,25 s, ölçü 1,50 s olmalıdır.",
    ],
    result:
      "120 BPM'de 4/4 ölçüsü 2,00 s, 6/8 ölçüsü 1,50 s sürer; payda 8 olduğunda vuruş süresi dörtlük vuruşun yarısı kadar kısalır.",
  },
  misconceptions: [
    {
      myth: "BPM her zaman sekizlik veya her zaman dörtlük demektir.",
      truth:
        "Bu sayfada BPM açıkça dörtlük başına dakikadaki vuruş sayısıdır; vuruş süresi paydayla ölçeklenir. Payda 8 seçildiğinde aynı BPM'de her vuruş yarı uzunlukta sayılır. Karışıklık, metronomun kadranını ile notanın paydasını birbirine karıştırmaktan gelir.",
    },
    {
      myth: "9/8 yazıldıysa parça zaten aksaktır.",
      truth:
        "3+3+3 düzeni bu öğretim modelinde düz 9/8'dir ve aksak etiketi almaz. Aksak, en az bir üçlü grup olduğu ve düzenin 3+3+3 olmadığı durumlara ayrılır. Notada imza tek olsa da vurgu dizilimi etiketi değiştirir.",
    },
    {
      myth: "Poliritm, iki farklı zaman imzasını aynı anda çalmaktır.",
      truth:
        "Buradaki model iki nabızı aynı vuruş ızgarasında karşılaştırır; LCM ortak vuruş numarasını arar. Farklı ölçü imzaları (örneğin 4/4 ile 3/4) ayrı bir yazım ve yorum konusudur; sayfa bunu bilinçli olarak dışarıda bırakır.",
    },
  ],
  glossary: [
    { term: "Zaman imzası", definition: "Paydaki vuruş sayısı ve vuruşu taşıyan nota değerini gösteren ölçü yazısı; örneğin 4/4 dört dörtlük vuruş." },
    { term: "BPM", definition: "Dakikadaki vuruş sayısı; bu sayfada dörtlük vuruş başına tanımlı metronom gösterimi." },
    { term: "Vuruş", definition: "Ölçü içinde eşit süreli birim; modelde her vuruş aynı uzunlukta sayılır." },
    { term: "Aksak 9/8", definition: "Dokuz sekizlik toplamında en az bir 3'lü grup olan ve 3+3+3 düzeni olmayan gruplama." },
    { term: "Düz 9/8", definition: "3+3+3 eşit gruplarıyla okunan dokuz sekizlik; bu sayfada aksak sayılmaz." },
    { term: "Poliritmi", definition: "Aynı vuruş ızgarasında farklı periyotlarla tekrarlanan iki nabız katmanı." },
    { term: "En küçük ortak kat (LCM)", definition: "İki sayıyı birden bölen en küçük pozitif tam sayı; poliritmide birlikte vuruş periyodu." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Ölçü hesabı <strong>müzik kuramı</strong> ve <strong>akustik</strong> derslerinde tempo işaretleri, bileşik ölçü ve hemiolia ile derinleşir; buradaki eşit vuruş modeli giriş seviyesidir. <strong>Sayılar kuramı</strong> ve <strong>ayan aritmetiği</strong> derslerinde LCM ve EBOB, periyodik olayların kesişimini tanımlar; poliritm tuvali bu kavramın somut bir zaman çizelgesidir. <strong>Etno-müzikoloji</strong> ve Türk halk müziği araştırmalarında 9/8 gruplamaları bölge ve usle göre listelenir; sayfadaki etiket öğretim amaçlıdır, tek otorite değildir.",
      "<strong>Film ve medya</strong> bölümlerinde montaj ritmi ve müzik döngüsü birlikte okunur; kesim süreleri de bir tür ölçü gibi modellenebilir. <strong>Bilgisayar müziği</strong> ve <strong>ses programlama</strong> derslerinde BPM doğrudan örnekleme saatine çevrilir: vuruş süresi saniyeden örnek sayısına ölçeklenir; Web Audio ile tıklama zamanlaması aynı matematiği kullanır.",
    ],
    topics: ["Müzik kuramında tempo ve ölçü", "Modüler aritmetik ve periyot", "Türk müziğinde 9/8 yorumları", "Film montajı ve ritim", "Zamanlamada örnek saati"],
  },
  quiz: [
    {
      question: "4/4 ölçüsünde tempo 96 iken tempo 192'ye çıkarılırsa bir ölçünün süresi ne olur?",
      options: ["Aynı kalır, 2,50 s", "Yarıya iner, yaklaşık 1,25 s", "İkiye katlanır, yaklaşık 5,00 s", "Yalnız vuruş süresi değişir, ölçü değişmez"],
      answer: 1,
      explanation: "t<sub>vuruş</sub> BPM ile ters orantılıdır: 96→192 iken vuruş süresi 0,625 s'den 0,3125 s'ye iner. Dört vuruş taşındığı için ölçü de yarılanır: 2,50 s → 1,25 s.",
    },
    {
      question: "3+2+2+2 gruplaması bu sayfanın tanımına göre hangi etiketi alır?",
      options: ["Düz 9/8 (3+3+3)", "Aksak 9/8", "4/4'e aktarılmış ölçü", "Geçersiz: toplam 9 değil"],
      answer: 1,
      explanation: "Toplam dokuz sekizliktir; bir üçlü grup vardır ve düzen 3+3+3 değildir. Atölyede doğru seçenek aksak etiketidir.",
    },
    {
      question: "Üst nabız 5, alt nabız 4 için birlikte vuruş periyodu kaç vuruştur?",
      options: ["9 vuruş", "10 vuruş", "20 vuruş", "1 vuruş"],
      answer: 2,
      explanation: "EBOB(5,4)=1, LCM=5·4=20. Vuruş 0 ve 20'de her iki nabız birlikte; arada yalnızca tek katmanlar vurur.",
    },
  ],
  next: [
    { href: "muzik-kurami-ve-akort.html", title: "Müzik Kuramı ve Akort: Harmonikler, Komalar ve Makam Perdeleri", why: "Ritmin yanında perde oranları: harmonikler, komalar ve makamda sürenin frekansla nasıl ölçüldüğünü dene." },
    { href: "fourier-ses.html", title: "Fourier: Sesten Örneklere", why: "Bir tık sesinin zaman ve frekans eksenindeki karşılığını gör; periyodikliğin ölçüyle aynı sayı dilini paylaştığını karşılaştır." },
    { href: "aruz-ve-hece-olcusu.html", title: "Aruz ve Hece Ölçüsü: Türk Şiirinde Vezin ve Taktî", why: "Şiirde hece ve aruz vezni farklı bir ölçü mantığı kurar; vurgu ve uzun-kısa hecelerin sayımını yan yana oku." },
    { href: "sinemada-ses-ve-film-muzigi.html", title: "Sinemada Ses ve Film Müziği", why: "Görüntü kesim ritmi ile müzik ölçüsünün sahne yapısında nasıl kilitlendiğini incele." },
  ],
  sources: [
    { title: "Wikipedia · Time signature", url: "https://en.wikipedia.org/wiki/Time_signature", note: "Zaman imzası, pay-paya anlamı ve yaygın ölçü türleri (İngilizce)." },
    { title: "Wikipedia · Polyrhythm", url: "https://en.wikipedia.org/wiki/Polyrhythm", note: "Poliritm tanımı, 3:2 örneği ve kültürel bağlam özeti (İngilizce)." },
    { title: "Britannica · Metre (music)", url: "https://www.britannica.com/art/meter-music", note: "Ölçü ve vurgu kavramlarının genel müzik kuramı çerçevesi (İngilizce)." },
    { title: "Met Museum · Metronome koleksiyonu", url: "https://www.metmuseum.org/art/collection/search?q=metronome", note: "Tarihsel metronom örnekleri ve tempo ölçümünün çalgı kültürüyle ilişkisi (İngilizce)." },
    { title: "Project Gutenberg · W. S. B. Mathews, How to Understand Music (1880)", url: "https://www.gutenberg.org/ebooks/4939", note: "19. yüzyıl öğretim dilinde ölçü ve tempo anlatımı; kamu malı metin (İngilizce)." },
  ],
  revision: "Kasım 2026",
};