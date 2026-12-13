window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ritim-olcu-ve-poliritmi"] = {
  slug: "ritim-olcu-ve-poliritmi",
  title: "Ritim, Ölçü ve Poliritmi: Vuruş ve Döngü",
  field: "Sanat ve Müzik",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Aynı tempoda dört dörtlükle altı sekizliği say. Vurguları taşıyarak dokuz sekizlik bir ölçünün nasıl değiştiğini duy. İki ritim katmanının yeniden buluştuğu anı çizelgede bul.",
  hook:
    "Altı sekizliği önce altı eşit heceyle, sonra “bir-ki-üç, bir-ki-üç” diye say. Notanın süresi aynı kalırken hangi vuruşları daha güçlü duydun? Şimdi dokuz sekizliği 3 + 3 + 3 ve 2 + 2 + 2 + 3 olarak karşılaştır.",
  predict: "İç halka yarım tur attığında dış halkada da bir vurguya rastlayacak mısın?",
  transfer: {
    prompt: "Bir davulcu 12 eşit zaman diliminde üç, diğeri dört eşit aralıklı vuruş yapıyor. İlk vuruşları birlikteyse aynı döngü içinde bir daha buluşurlar mı?",
    answer: "Başlangıca sıfır dersen ilk davulcu 0, 4 ve 8’de, ikincisi 0, 3, 6 ve 9’da vurur. Üçle dördün en küçük ortak katı 12’dir. Yeniden buluştukları an bir sonraki döngünün başlangıcıdır."
  },
  bigIdea:
    "Bir ölçünün toplam süresini, içindeki nota değerleri ve metronomun hangi nota için ayarlandığı belirler. Altı sekizliği 3 + 3 olarak gruplarsan eşit iki ana vuruş duyabilirsin. Dokuz sekizliği 2 + 2 + 2 + 3 olarak vurguladığında ise son grup daha uzun sürer. İki ritim katmanının ne zaman yeniden buluştuğunu ortak alt bölümleri sayarak bulursun.",
  story: [
    "Ölçü işareti ile metronom işaretini birlikte oku. 6/8 her ölçünün altı sekizlik nota kadar sürdüğünü söyler. Vurgular üçüncü sekizlikten sonra yeniden başlıyorsa bu altı adımı iki ana vuruş olarak duyarız. Metronomun yanındaki nota şekli ise dakikada kaç tane dörtlük ya da noktalı dörtlük sayılacağını belirtir. Buradaki tempo denetiminin birimi dörtlüktür.",
    "Türk ve Balkan müziğinde 9/8 çok kullanılır; notada tek imza yazılır, vurgunun sekizliklere nasıl gruplandığı icraya ve türe bağlıdır. Gruplar toplamda dokuz sekizlik ettiği sürece aynı ölçü süresi içinde farklı aksan döngüleri mümkündür: 2+2+2+3, 3+2+2+2, 2+3+2+2 veya eşit üçlüler 3+3+3. Buradaki öğretim ayrımı şudur: en az bir üçlü grup varsa ve düzen 3+3+3 değilse etiket <strong>aksak</strong>; yalnızca 3+3+3 ise <strong>düz 9/8</strong> denir. Bu sınıflandırma notasyonu tekilleştirir, kulak algısının bütün nüansını taşımaz.",
    "Bir elin eşit altı adım boyunca üç kez, öteki elin iki kez vurduğunu düşün. Üçlü katman 0, 2 ve 4. adımlarda, ikili katman 0 ve 3. adımlarda vurur. İkisi de 6. adımda yeni döngüye birlikte girer. Eller aynı döngüyü farklı sayıda vuruşa bölmüştür.",
    "Film ve pop müziğinde ölçü duygusu kesimlere ve döngülere de taşınır; ama temel soru hep aynıdır: bir döngü kaç saniye ve alt birimler nasıl paylaşılır. Bu sayfa melodi ve telifli örnek kullanmaz; yalnız süre ve vurgu mantığını kutu çizimleri, sayılar ve isteğe bağlı kısa tık sesleriyle gösterir.",
  ],
  core: [
    {
      heading: "Yazılan alt birim ile duyulan ana vuruş",
      body:
        "Payda nota değerini, pay da ölçünün bu değerden kaç tane içerdiğini verir. Dörtlük = 120 temposunda bir dörtlük yarım saniye, bir sekizlik çeyrek saniyedir. 6/8 altı sekizlikten oluşur. Yaygın 3 + 3 gruplamasında her ana vuruş üç sekizlik, yani 0,75 saniye sürer. Ölçü aynı kaldığı hâlde alt bölümle ana vuruş farklı süreler taşır.",
      formula: "t<sub>birim</sub> = (60 / BPM) · (4 / payda), t<sub>ölçü</sub> = pay · t<sub>birim</sub>",
      formulaNote: "BPM burada bir dakikadaki dörtlük nota sayısıdır. t saniye cinsinden süreyi gösterir.",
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
      heading: "Ortak bölen buluşma aralığını nasıl değiştirir?",
      body:
        "İki periyodun en küçük ortak katı EKOK(a,b) = |a·b| / EBOB(a,b) bağıntısıyla bulunur. Örneğin 4 ve 5 adımlık iki nabız her 20 adımda buluşur. İkinci periyodu 6 adıma çıkarınca 4 ile 6’nın ortak böleni 2 olduğu için buluşma 12. adıma gelir. Tek bir nabzın yavaşlaması iki elin mutlaka daha geç buluşacağı anlamına gelmez.",
      formula: "LCM(a,b) = (a · b) / EBOB(a,b)",
      formulaNote: "Sayfa çekirdeği gcd ve lcm fonksiyonlarıyla aynı tanımı kullanır; negatif veya sıfır girilmez.",
    },
  ],
  lab: {
    intro:
      "<a href='#aksak-grup-atolyesi'>9/8 aksak grup atölyesinde</a> 3+2+2+2 vurgusu için etiket tahminini kaydedip modelin verdiği sınıflamayla karşılaştırabilirsin. Laboratuvar üç sekmedir: <strong>01 · Ölçü ve tempo</strong>, <strong>02 · 9/8 ve aksak</strong> ve <strong>03 · Poliritmi</strong>. Her sekmede tuval ve kartlar sessizce okunur; poliritmide isteğe bağlı <strong>Dinlet (tıklama)</strong> kısa sinüs tıkları çalar, üstteki <strong>Sesi durdur</strong> veya Esc sesi keser. <strong>Sıfırla</strong> düğmeleri ölçü ve poliritmi sekmelerini varsayılana döndürür; klavyede R tuşu açık sekmede de sıfırlar.",
    experiments: [
      {
        title: "Varsayılan 4/4'te süreler",
        predict: "Dakikada 96 dörtlük sayıyorsan 4/4’lük bir ölçüyü kaç saniyede tamamlarsın? Her kutuya düşen süreyi de tahmin et.",
        do: "Ölçü sekmesinde denetimleri sıfırlamadan bırak veya <strong>Sıfırla</strong>ya bas. <strong>Ölçü süresi</strong>, <strong>Birim nota süresi</strong> ve <strong>Ölçü işareti</strong> kartlarını oku.",
        observe: "Zaman imzası 4/4 görünür. Ölçü süresi yaklaşık 2,50 s, vuruş süresi yaklaşık 0,63 s yazılır; tuvalde dört eşit kutu çizilir, birinci vuruş vurgulu renkte.",
        explain: "t<sub>vuruş</sub> = (60/96)·(4/4) = 0,625 s → ekranda 0,63 s; t<sub>ölçü</sub> = 4·0,625 = 2,50 s. BPM dörtlük başına olduğu için payda 4 iken ölçek çarpanı 1'dir.",
      },
      {
        title: "Payda 8 olunca kutunun süresi nasıl değişir?",
        predict: "Dörtlük = 96 ve pay 4 olarak kalsın. Paydayı 4’ten 8’e getirirsen tek kutunun süresi ve ölçünün toplam süresi nasıl değişir?",
        do: "Ölçü sekmesinde <strong>Nota değeri (payda)</strong> menüsünden 8'i seç. Payı 4 bırak; kartları yeniden oku.",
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
      "Metronomun dörtlük notaya dakikada 120 vuruş verdiğini düşün. 4/4’lük ve 6/8’lik birer ölçü kaç saniye sürer? 6/8’i sayarken sekizlik alt bölümlerin süresiyle üç sekizlikten oluşan ana vuruşun süresini ayır.",
    steps: [
      "4/4 için payda 4: t<sub>vuruş</sub> = (60/120)·(4/4) = 0,50 s. Pay 4 olduğundan t<sub>ölçü</sub> = 4·0,50 = 2,00 s.",
      "6/8 için payda 8: t<sub>sekizlik</sub> = (60/120)·(4/8) = 0,25 s. Pay 6 olduğundan t<sub>ölçü</sub> = 6·0,25 = 1,50 s.",
      "Metronomun referansı dörtlük olarak kalır. 6/8’i yaygın 3 + 3 gruplamasıyla sayarsan her ana vuruş üç sekizlik, yani 0,75 s sürer. İki ana vuruş da altı sekizlik de aynı ölçü süresini verir.",
      "Sayfada dene: Ölçü sekmesinde tempo 120, pay 4, payda 4 iken ölçü 2,00 s gösterilir. Payı 6, paydayı 8 yap: sekizlik 0,25 s, ölçü 1,50 s olmalıdır.",
    ],
    result:
      "Dörtlük nota dakikada 120 kez vuruluyorsa dörtlük 0,50 s, sekizlik 0,25 s sürer. 4/4 ölçüsünde dört dörtlük 2 s, 6/8 ölçüsünde altı sekizlik 1,50 s eder. Ancak bir müzisyen “120” ile noktalı dörtlüğü kastediyorsa 6/8’in iki ana vuruşu toplam 1 s sürer. Bu yüzden tempo sayısının yanında nota birimini de okumak gerekir.",
  },
  misconceptions: [
    {
      myth: "BPM her zaman sekizlik veya her zaman dörtlük demektir.",
      truth:
        "Atölyede metronom işareti dörtlük notaya bağlıdır. Payda 8 olduğunda kutularda dörtlüğün yarısı kadar süren sekizlikler görülür. Ana vuruşun süresi bu alt bölümlerin nasıl gruplandığına bağlıdır.",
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
    { term: "Zaman imzası", definition: "Bir ölçünün hangi nota değeriyle ve kaç birimle yazıldığını gösterir. 6/8 altı sekizlik süre içerir ve iki ana vuruşta sayılabilir." },
    { term: "BPM", definition: "Dakikadaki vuruş sayısı. Tempo işaretinin yanındaki nota, sayılan vuruşun süresini belirtir. Atölyede bu nota dörtlüktür." },
    { term: "Vuruş", definition: "Müzikte düzenli olarak hissedilen zaman adımı. Bileşik ölçüde bir ana vuruş birden çok alt bölüm içerebilir." },
    { term: "Aksak 9/8", definition: "Dokuz sekizlik toplamında en az bir 3'lü grup olan ve 3+3+3 düzeni olmayan gruplama." },
    { term: "Düz 9/8", definition: "3+3+3 eşit gruplarıyla okunan dokuz sekizlik; bu sayfada aksak sayılmaz." },
    { term: "Poliritmi", definition: "Aynı vuruş ızgarasında farklı periyotlarla tekrarlanan iki nabız katmanı." },
    { term: "En küçük ortak kat (LCM)", definition: "İki sayının da tam katı olan en küçük pozitif tam sayı. Örneğin 4 ve 6 için bu sayı 12’dir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Ölçü hesabı <strong>müzik kuramı</strong> ve <strong>akustik</strong> derslerinde tempo işaretleri, bileşik ölçü ve hemiolia ile derinleşir; buradaki eşit vuruş modeli giriş seviyesidir. <strong>Sayılar kuramı</strong> ve <strong>modüler aritmetik</strong> derslerinde LCM ve EBOB, periyodik olayların kesişimini tanımlar; poliritm tuvali bu kavramın somut bir zaman çizelgesidir. <strong>Etno-müzikoloji</strong> ve Türk halk müziği araştırmalarında 9/8 gruplamaları bölge ve usle göre listelenir; sayfadaki etiket öğretim amaçlıdır, tek otorite değildir.",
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
    { title: "Wikipedia · Time signature", url: "https://en.wikipedia.org/wiki/Time_signature", note: "Zaman imzası, pay ve paydanın anlamı ve yaygın ölçü türleri (İngilizce)." },
    { title: "Wikipedia · Polyrhythm", url: "https://en.wikipedia.org/wiki/Polyrhythm", note: "Poliritm tanımı, 3:2 örneği ve kültürel bağlam özeti (İngilizce)." },
    { title: "Britannica · Metre (music)", url: "https://www.britannica.com/art/meter-music", note: "Ölçü ve vurgu kavramlarının genel müzik kuramı çerçevesi (İngilizce)." },
    { title: "Met Museum · Metronome koleksiyonu", url: "https://www.metmuseum.org/art/collection/search?q=metronome", note: "Tarihsel metronom örnekleri ve tempo ölçümünün çalgı kültürüyle ilişkisi (İngilizce)." },
    { title: "W. S. B. Mathews · How to Understand Music (1881)", url: "https://archive.org/details/howtounderstandm00math", note: "19. yüzyıl öğretim dilinde ölçü ve tempo anlatımı; kamu malı metin (İngilizce)." },
  ],
  revision: "Aralık 2026",
};