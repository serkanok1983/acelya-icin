window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karbon-dongusu-ve-rezervuarlar"] = {
  slug: "karbon-dongusu-ve-rezervuarlar",
  predict: "Karbon yapraktan ayrıldıktan sonra atmosfere dönene kadar hangi depolara uğrar?",
  transfer: {
    prompt: "Bir ormanda yılda 12 birim karbon depolanıyor ve 12 birim karbon açığa çıkıyor. Yıl sonundaki stok aynıysa ormanda karbon alışverişi durmuş mudur?",
    answer: "Giren ve çıkan karbon birbirini dengelediği için net değişim sıfırdır. İki akı da yılda 24 birime çıksa stok yine aynı kalır. Tek başına stok ölçümü döngünün hızını göstermez."
  },
  title: "Karbon Döngüsü: Rezervuar, Akı ve Kalma Süresi",
  field: "Yer ve Çevre Bilimleri",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Dört öğretim kutusunda karbon stokları ve akıları izleyin: emisyon E ile bir yıllık adım, τ = A/çıkış ile kalma süresi ve sabit α ile havadaki kalım. Sayılar GtC öğretim büyüklüğüdür; iklim politikası sonucu üretilmez.",
  hook:
    "Atmosferdeki karbonun kütlece payı okyanustan küçüktür; yine de yıllık CO₂ artışı haberlerin odağıdır. Bunun bir nedeni, atmosfer havuzunun görece küçük olması ve uzun yıllar emisyonla birikmesidir. Peki küresel döngüde karbon nerede durur, yılda ne kadar akar ve bir molekül havada ortalama ne kadar kalır?",
  bigIdea:
    "Karbon döngüsü <strong>stok</strong> (GtC) ve <strong>akı</strong> (GtC/yıl) diliyle yazılır; bu sayfadaki kutular öğretim büyüklükleridir ve gerçek dünyanın tam genel dolaşım modeli (GCM) değildir, ama rezervuar mantığını ve ölçekleri görünür kılar.",
  story: [
    "Karbondioksit gazını bilime kazandıran kişi İskoç kimyager Joseph Black'tir. 1750'lerde mermerin asitlerle CO₂ verdikçe erimesini ölçtü ve bu gazın havadan daha ağır olduğunu gösterdi. Lavoisier karbonu 1780'lerde bir element saydı; dünyanın biyokütle ve fosil kayıtları ise karbonun kaya, su, hava ve yaşam arasında dolaştığını anlatır.",
    "Yirminci yüzyılın ortasında karbon isotopları ölçülebilir hâle geldi. Harold Urey ve öğrencileri <sup>13</sup>C ve <sup>14</sup>C ile fotosentez yollarını ayırdı; Keeling eğrisi atmosfer CO₂'sini izlemek için ayrı bir çizgidir (<a href='iklim-ve-sera-etkisi.html'>İklim ve Sera Etkisi</a> sayfasında anlatılır). Okyanus–atmosfer değişimi ve uzun süreli stoklar için 1950'lerde Roger Revelle ve Hans Suess, yüzey sularının ek CO₂'yi hemen yutmakta sınırlı olduğunu vurguladı; okyanus kimyası bugün hâlâ döngünün yavaş kollarını taşır.",
    "Küresel ölçekte karbon, atmosfer, yüzey okyanusu, kara bitki örtüsü ve toprak ile uzun ömürlü havuzlarda (fosil yakıt, kayaçlardaki karbonat) stoklanır. NASA Earth Observatory'nin öğretim diyagramları bu havuzları kutular, akıları oklarla gösterir. Bu sayfa da aynı dili kullanır: A, O, B ve F öğretim stoklarıdır; f<sub>ao</sub> ve f<sub>ab</sub> değişim akılarıdır; E yalnız okuyucunun seçtiği fosil emisyonudur. Politika senaryosu veya güncel emisyon raporu üretilmez.",
    "Kutu modelleri lisans düzeyinde <strong>jeokimya</strong> ve <strong>iklim sistemi</strong> derslerinin ilk adımıdır: stok denklemleri, kalma süresi ve havadaki kalım oranı gibi kavramlar tam üç boyutlu modellerde daha ayrıntılı işlenir. Buradaki τ ve α parametreleri öğretim tanımlarıdır; gerçek atmosferde CO₂'nin birden çok zaman ölçeği vardır.",
  ],
  core: [
    {
      heading: "Stok ve akı (GtC)",
      body:
        "Rezervuardaki karbon kütlesi <strong>stok</strong> (gigaton karbon, GtC), rezervuarlar arası yıllık taşınma ise <strong>akı</strong> (GtC/yıl) ile ölçülür. Sayfadaki başlangıç değerleri öğretim stoklarıdır: A₀ = 870, O₀ = 900, B₀ = 2 500, F₀ = 1 000 GtC. Dünya'nın gerçek rezervuar boyutları farklı ölçek ve tanımlarla raporlanır; buradaki sayılar modelin iç tutarlılığı içindir. Fosil dilimi F, emisyon E'yi taşır: E > 0 iken F stokundan E kadar karbon çıkar ve atmosfere gider.",
      formula: "Stok değişimi: Δ(stok) = giren − çıkan",
      formulaNote: "Her rezervuar için ayrı yazılır. Bu sayfada bir yıllık adımda O ve B'nin alımı kapalıdır (açık öğretim modeli).",
    },
    {
      heading: "Bir yıllık açık adım",
      body:
        "<strong>Rezervuarlar ve bir yıllık adım</strong> sekmesinde fosil emisyonu E doğrudan atmosfere eklenir: ΔA = E. Varsayılanlarda f<sub>ao</sub> = 80 ve f<sub>ab</sub> = 120 GtC/yıl çift yönlü değişimdir; her yönde eşit karşılıklı akı varsayıldığı için net sıfırdır ve E = 0 iken tüm stoklar sabit kalır. Okyanus ve kara bu sekmede ek CO₂ almaz; bu, emisyonun önce atmosferi nasıl şişirdiğini göstermek için bilinçli bir sadeleştirmedir.",
      formula: "ΔA = E;  ΔO = ΔB = 0  (alım kapalı)",
      formulaNote: "E = 0 ve dengeli f<sub>ao</sub>, f<sub>ab</sub> ile kuram ΔA = 0 verir; sayfa okumaları bunu doğrular.",
    },
    {
      heading: "Kalma süresi τ",
      body:
        "Bir havuzdaki ortalama <strong>kalma süresi</strong> τ, stokun o havuzdan çıkan toplam akıya oranıdır. Atmosfer için öğretim tanımı τ<sub>A</sub> = A / (f<sub>ao</sub> + f<sub>ab</sub>) kullanılır. Varsayılanlarda çıkış 200 GtC/yıl, A = 870 GtC iken τ<sub>A</sub> = 4,35 yıl çıkar. Çıkış akısı iki katına çıkarsa (stok sabitken) τ yarıya iner: 2,18 yıl. Bu τ, tek bir karbon atomunun yaşı değildir; havuzdaki karışım ve birden çok zaman ölçeği gerçek atmosferde daha karmaşıktır.",
      formula: "τ = A / (f<sub>ao</sub> + f<sub>ab</sub>)",
      formulaNote: "Sabit çıkış hızı ve tek rezervuar varsayımı. Gerçek CO₂'nin havada kalması yüzyıllık bir kuyruk da içerir; sayfa bunu α sekmesinde ayrı bir öğretim modeliyle gösterir.",
    },
    {
      heading: "Havadaki kalım oranı α",
      body:
        "<strong>Havadaki kalım</strong> sekmesinde sabit yıllık emisyon E altında emisyonun α kadarı atmosferde birikir; kalan (1 − α) E T toplamı okyanus ve karaya eşit bölünür. Bu kapalı kutu öğretim modelidir: geri bildirim, okyanus asitlenmesi ve bölgesel farklar yoktur. α gözlemlerde emisyonun ne kadarının uzun süre havada kaldığını özetleyen bir kavramdır; burada tek sabit parametre olarak verilir, bir GCM değildir.",
      formula: "ΔA = α E T;  ΔO = ΔB = (1 − α) E T / 2",
      formulaNote: "Toplam eklenen E·T = ΔA + ΔO + ΔB. Varsayılan α = 0,45, E = 5 GtC/yıl, T = 10 yıl: ΔA = 22,5 GtC, ΔO = ΔB = 13,8 GtC.",
    },
    {
      heading: "Öğretim modelinin sınırı",
      body:
        "Tam karbon döngüsü genel dolaşım modeli yüzlerce değişken, üç boyutlu okyanus ve kara ekosistemi, yangınlar, çökelme ve kayaçların yavaş çözünmesini içerir. Bu sayfa dört kutu ve birkaç kaydırıcıyla <strong>kutu mantığını</strong> öğretir; sayılar politika sonucu veya güncel envanter değildir. Atmosferik CO₂'nin radyasyon zorlamasına bağlantısı <a href='iklim-ve-sera-etkisi.html'>İklim ve Sera Etkisi</a> sayfasındadır.",
    },
  ],
  lab: {
    intro:
      "Üç laboratuvar sekmesi ve bir atölye var: <strong>Rezervuarlar ve bir yıllık adım</strong> (#rezervuar) fosil emisyonu E ile ΔA'yı ve stok tablosunu verir; <strong>Kalma süresi</strong> (#kalma) τ = A/(f<sub>ao</sub>+f<sub>ab</sub>) ölçer ve çıkışı iki katına çıkarınca τ'nun yarıya indiğini gösterir; <strong>Havadaki kalım oranı (α)</strong> (#alim) sabit E altında ΔA, ΔO ve ΔB birikimini hesaplar. Kalma süresinin büyüklük sırasını tahmin etmek için <a href='#kalma-suresi-atolyesi'>atmosferde kalma süresi atölyesine</a> gidin. Her formda <strong>Başlangıç değerleri</strong> düğmesi varsayılanlara döner. Stok ve akı okumaları öğretim büyüklükleridir.",
    experiments: [
      {
        title: "E = 0 iken stoklar neden sabit?",
        predict:
          "Fosil emisyonu E = 0 yapıp f<sub>ao</sub> = 80 ve f<sub>ab</sub> = 120 GtC/yıl bırakırsan bir yılda ΔA ve diğer rezervuarların Δ değerleri ne olur?",
        do: "#rezervuar sekmesinde E kaydırıcısını 0'da bırak. f<sub>ao</sub> ve f<sub>ab</sub> varsayılanlarda kalsın. Veri tablosunu aç.",
        observe:
          "Bir yılda ΔA (model) 0 GtC; kuram satırı 0 GtC; stoklar yıl sonu A 870, O 900, B 2 500, F 1 000 GtC. Tabloda tüm Δ satırları 0.",
        explain:
          "Emisyon yokken atmosfere net giren karbon yoktur. Çift yönlü değişimde okyanus ve karadan atmosfere giden akı, atmosferden gidenle eşleştiği için net sıfırdır; O ve B de sabit kalır. Bu, dengeli değişim akılarının stokları değiştirmediğini gösteren en basit durumdur.",
      },
      {
        title: "Emisyon yalnız atmosferi şişirir",
        predict:
          "E'yi 5 GtC/yıl yapınca bir yılda ΔA kaç olur? F stoku nasıl değişir?",
        do: "#rezervuar sekmesinde Fosil emisyonu E'yi 5 yap. Okumaları ve fosil kutusundaki Δ değerini oku.",
        observe:
          "ΔA 5,0 GtC; kuram 5,0 GtC; yıl sonu A 875 GtC, F 995 GtC; O ve B 900 ve 2 500 GtC'de kalır. Diyagramda E oku kalınlaşır.",
        explain:
          "Açık modelde tüm fosil emisyonu atmosfere gider; okyanus ve kara bu sekmede alım yapmaz. Fosil diliminden çıkan 5 GtC, F stokunu 5 GtC azaltır. Gerçek dünyada bir kısım emisyon aynı yıl okyanus ve karaya gider; bu sayfa önce tam atmosfer cevabını izole eder.",
      },
      {
        title: "τ ölçümü ve çıkışı iki katına çıkarmak",
        predict:
          "A = 870 GtC, çıkış f<sub>ao</sub>+f<sub>ab</sub> = 200 GtC/yıl iken τ kaç yıl? Çıkış iki katına çıkınca τ ne olur?",
        do: "#kalma sekmesinde varsayılanları oku. Veri tablosunda «Çıkış iki katı» satırına bak.",
        observe:
          "τ<sub>A</sub> ölçülen ve formül satırı 4,35 yıl. Çıkış iki katı (400 GtC/yıl) için τ 2,18 yıl. Grafikte ikinci çubuk yarı yükseklikte.",
        explain:
          "τ = A/çıkış: 870/200 = 4,35 yıl. Stok sabitken çıkış iki katına çıkarsa payda iki kat olur, τ yarıya iner. Atölyedeki doğru sıra yaklaşık 4 yıldır, 40 yıl değildir.",
      },
      {
        title: "α = 0,45 ile on yıllık birikim",
        predict:
          "E = 5 GtC/yıl, α = 0,45, T = 10 yıl için ΔA, ΔO ve toplam eklenen miktar ne olur?",
        do: "#alim sekmesinde varsayılanları bırak. Üç okuma satırını ve tabloyu karşılaştır.",
        observe:
          "ΔA = α E T kartı 22,5 GtC. O ve B için 13,8 GtC (eşit). Toplam eklenen 50,0 GtC (= E·T). Son stoklar A 892,5, O 913,8, B 2 513,8 GtC.",
        explain:
          "Havada kalan pay α E T = 0,45 × 5 × 10 = 22,5 GtC. Kalan 27,5 GtC ikiye bölünür: okyanus ve kara başına 13,75 GtC, ekranda 13,8 GtC. Toplam karbon korunumu öğretim modelinde E T ile kapanır. α sabit varsayımı gerçek atmosfer–okyanus geri bildirimini temsil etmez.",
      },
    ],
  },
  wow: [
    {
      title: "Atmosfer küçük bir havuz",
      body:
        "Öğretim stoklarında kara biyosferi ve topraklar B₀ = 2 500 GtC ile en büyük kutudur; atmosfer A₀ = 870 GtC daha küçüktür. Yine de yıllık CO₂ değişimi çoğu zaman atmosfer ölçümüyle izlenir çünkü havuz küçük ve karışım hızlıdır; okyanus havuzu büyük ama yüzey–derinlik değişimi yavaştır.",
    },
    {
      title: "İsotoplar fosil karbonu ayırır",
      body:
        "Fosil yakıtlar milyonlarca yıllık önce fotosentezle ayrılmış karbonu taşır; atmosfere giden bu karbon <sup>14</sup>C açısından eskidir. Bu yüzden modern emisyon atmosferin radyokarbon oranını düşürür; karbon döngüsü modelleri bu izi okyanus ve biyokütle ile birlikte kullanır.",
    },
    {
      title: "Okyanus hem kaynak hem kuvert",
      body:
        "NASA Earth Observatory'nin karbon döngüsü diyagramlarında okyanus hem CO₂ alır hem (sıcaklık ve dolaşımla) salar. Bu sayfadaki f<sub>ao</sub> çift yönlü değişimi bu fikrin tek sayılık özetidir; net akının işareti gerçek dünyada yıldan yıla değişir.",
    },
  ],
  worked: {
    title: "Havadaki birikim: α E T aritmetiği",
    prompt:
      "Öğretim modelinde α = 0,45, yıllık emisyon E = 5 GtC/yıl ve süre T = 10 yıl. (a) Atmosferdeki artış ΔA'yı hesapla. (b) Okyanus ve kara artışlarını bul. (c) Toplam eklenen karbonu kontrol et.",
    steps: [
      "ΔA = α E T = 0,45 × 5 × 10 = 22,5 GtC. #alim sekmesinin ilk okuma satırı bunu gösterir.",
      "Kalan: (1 − α) E T = 0,55 × 50 = 27,5 GtC. Eşit pay: ΔO = ΔB = 27,5 / 2 = 13,75 GtC; sayfa bir ondalıkla 13,8 GtC yazar.",
      "Toplam: 22,5 + 13,8 + 13,8 = 50,1 GtC (yuvarlama); tam aritmetik 22,5 + 13,75 + 13,75 = 50,0 GtC = E·T.",
      "Son stoklar: A = 870 + 22,5 = 892,5 GtC; O = 900 + 13,75 = 913,75 GtC; B = 2 500 + 13,75 = 2 513,75 GtC (tabloda yuvarlanmış).",
    ],
    result:
      "On yılda salınan 50 GtC’nin 22,5 GtC’si atmosferde kalır. Model kalan 27,5 GtC’yi kara ve okyanus arasında eşit paylaştırır. Birer ondalıkla 13,8 ve 13,8 yazıldığında toplam 50,1 görünür. Fark yeni bir karbon kaynağına değil, iki sayının ayrı ayrı yuvarlanmasına karşılık gelir.",
  },
  misconceptions: [
    {
      myth: "Kalma süresi τ, havaya yeni salınan bir CO₂ molekülünün kesin yaşını verir.",
      truth:
        "τ = stok/çıkış tek bir havuzda ortalama değişim hızının ölçüsüdür. Gerçek atmosferde CO₂'nin bir kısmı yıllar içinde okyanusa gider, bir kısmı yüzyıllar kalır; #kalma sekmesindeki τ yalnızca f<sub>ao</sub>+f<sub>ab</sub> öğretim çıkışına dayanır.",
    },
    {
      myth: "Havadaki kalım oranı α tek kaydırıcıyla tüm karbon döngüsü GCM'ini temsil eder.",
      truth:
        "#alim sekmesi kapalı bir kutu öğretim modelidir: α sabit, emisyon sabit, okyanus asitlenmesi ve biyolojik geri bildirim yoktur. Tam iklim modelleri α'yı yüzlerce süreçten türetir; buradaki α kavramı göstermek içindir.",
    },
    {
      myth: "Fosil emisyonu yalnız atmosferde kalır; okyanus ve kara hiç almaz.",
      truth:
        "#rezervuar sekmesinde alım bilinçli olarak kapalıdır (ΔO = ΔB = 0). #alim sekmesinde ise emisyonun (1−α) payı okyanus ve karaya gider. İki sekme farklı öğretim amaçlarına hizmet eder; birini diğerinin yerine koymak modeli karıştırır.",
    },
  ],
  glossary: [
    { term: "Stok (GtC)", definition: "Bir rezervuarda birikmiş karbon kütlesi; gigaton karbon birimiyle ölçülür." },
    { term: "Akı (GtC/yıl)", definition: "Rezervuarlar arası yıllık karbon taşınması; bu sayfada emisyon ve değişim akıları." },
    { term: "Fosil emisyonu (E)", definition: "Fosil havuzundan atmosfere giden öğretim akısı; okuyucunun kaydırıcıyla seçtiği değer." },
    { term: "Değişim akısı (f<sub>ao</sub>, f<sub>ab</sub>)", definition: "Atmosfer ile okyanus veya kara arasında çift yönlü karbon değişimi; varsayılanda net sıfır." },
    { term: "Kalma süresi (τ)", definition: "Stokun, o havuzdan çıkan toplam akıya bölünmesi; τ = A/(f<sub>ao</sub>+f<sub>ab</sub>) öğretim tanımı." },
    { term: "Havadaki kalım oranı (α)", definition: "Sabit emisyon altında atmosferde kalan emisyon payının öğretim modeli; 0 ile 1 arası." },
    { term: "Öğretim stoku", definition: "Modelin iç tutarlılığı için seçilmiş GtC sayısı; küresel envanter raporu değildir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Kutu modelleri <strong>Jeokimya</strong> ve <strong>Biyojeokimya</strong> derslerinin stok–akı denklemlerine doğrudan bağlanır: dC/dt = Σ akılar, sabit akıda τ = C/çıkış birinci dereceden diferansiyel denklemin zaman sabitidir. Havadaki kalım modeli ise emisyon senaryolarını tek parametreyle özetlemenin başlangıcıdır; lisans sonrası çalışmalarda tam GCM'ler ve veri assimülasyonu devreye girer.",
      "Atmosfer–okyanus değişimi <strong>Fiziksel Oşinografi</strong> ve <strong>Kimyasal Oşinografi</strong> ile, kara alımı <strong>Ekoloji</strong> ve toprak bilimi ile birleşir. <strong>İklim Sistem Bilimi</strong> dersleri bu havuzları radyasyon zorlaması ve geri beslemelerle bir araya getirir; oyuncak kutuların değeri, büyük modellerde hangi terimlere bakılacağını öğretmektir.",
    ],
    topics: ["Stok–akı denklemleri", "Kalma süresi ve zaman sabiti", "Karbon isotopları", "Okyanus–atmosfer değişimi", "Biyokütle ve toprak karbonu", "Genel dolaşım modelleri"],
  },
  quiz: [
    {
      question: "E = 0 ve varsayılan f<sub>ao</sub>, f<sub>ab</sub> ile bir yılda ΔA ne olur?",
      options: ["0 GtC", "80 GtC", "200 GtC", "870 GtC"],
      answer: 0,
      explanation: "Emisyon yoktur ve dengeli çift yönlü akılarda net giren sıfırdır. #rezervuar sekmesinde ΔA ve kuram satırı 0 GtC gösterir.",
    },
    {
      question: "α = 0,45, E = 10 GtC/yıl, T = 10 yıl için ΔA kaçtır?",
      options: ["22,5 GtC", "45 GtC", "4,5 GtC", "100 GtC"],
      answer: 1,
      explanation: "ΔA = α E T = 0,45 × 10 × 10 = 45 GtC. Sayfanın Kendini sına bölümündeki aynı aritmetiktir.",
    },
    {
      question: "τ = 4,35 yıl iken çıkış akısı iki katına çıkarsa (A sabit) yeni τ yaklaşık ne olur?",
      options: ["8,7 yıl", "4,35 yıl", "2,18 yıl", "0,44 yıl"],
      answer: 2,
      explanation: "τ çıkışla ters orantılıdır: 4,35 / 2 = 2,18 yıl. #kalma sekmesindeki tablo ve ikinci çubuk bunu ölçer.",
    },
  ],
  next: [
    { href: "iklim-ve-sera-etkisi.html", title: "İklim ve Sera Etkisi: Enerji Dengesi, Zorlama ve Geri Beslemeler", why: "Atmosferdeki CO₂'nin enerji bütçesine bağlanması: denge sıcaklığı, zorlama ve geri beslemeler." },
    { href: "atmosfer-ve-hava.html", title: "Atmosfer ve Hava: Basınç, Bulut Tabanı, Kararlılık ve Coriolis", why: "Atmosfer A kutusunun fiziksel ortamı: basınç, nem ve kararlılık; karbonun taşındığı ortam." },
    { href: "okyanus-ve-gelgitler.html", title: "Okyanus ve Gelgitler: Gelgit Kuvveti, Deniz Suyu ve Dalgalar", why: "Yüzey okyanusu O rezervuarının sıcaklık, tuzluluk ve dolaşımla nasıl davrandığı." },
    { href: "fotosentez-solunum.html", title: "Fotosentez ve Solunum Laboratuvarı: Enerji, Işık, Proton", why: "Kara biyosferinin karbonu nasıl tuttuğu ve serbest bıraktığı: fotosentez ve solunum akışları." },
  ],
  sources: [
    { title: "Wikipedia · Carbon cycle", url: "https://en.wikipedia.org/wiki/Carbon_cycle", note: "Rezervuarlar, atmosfer–okyanus değişimi ve döngü ölçekleri (İngilizce; sayılar öğretim ölçeğinde özetlenir)." },
    { title: "NASA Earth Observatory · Carbon Cycle", url: "https://earthobservatory.nasa.gov/features/CarbonCycle", note: "Küresel karbon akılarının öğretim diyagramı ve havuzlar (İngilizce)." },
    { title: "NASA Science · Earth Observatory", url: "https://science.nasa.gov/earth/earth-observatory/", note: "Dünya sistemi gözlemi ve karbon döngüsü bağlamı (İngilizce)." },
  ],
  revision: "Aralık 2026",
};