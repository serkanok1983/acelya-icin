window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["paleontoloji-ve-fosil-kaydi"] = {
  "predict": "Yeni çökel biriktiğinde aşınma ya da kesintisiz birikim hangi sınırda fark edilir?",
  "transfer": {
    "prompt": "Kayalıklardaki bir deniz kabuğu türünün bilinen en genç fosili 12 milyon yaşında. Aynı türün 10 milyon yıllık bir tabakada da yaşadığı anlaşılırsa hangi tarihleme değişir?",
    "answer": "Türün bilinen son görünüşü iki milyon yıl günümüze yaklaşır. İlk fosilin yaşı değişmez. Yeni bulgu türün en az bu kadar uzun süre varlığını sürdürdüğünü gösterir ama tam olarak ne zaman yok olduğunu söylemez."
  },
  slug: "paleontoloji-ve-fosil-kaydi",
  title: "Paleontoloji ve Fosil Kaydı: Örnekleme, Tarihleme, Yok Oluş",
  field: "Biyoloji",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Fosil kaydı yaşamın defteri değil, yırtık bir örneklemdir: korunma şansı, tabaka sırası ve radyometrik sınırlar bir araya gelince zaman çizelgesi nasıl kurulur?",
  hook:
    "Permiyen–Triyas sınırında okyanuslar çekildi, volkanlar patladı, belki de Sibirya'daki devasa magmatik olaylar iklimi sarstı; çeşitlilik kayıtlarında yüz milyonlarca yılın birikimi birkaç jeolojik milimde düşüşe dönüştü. Oysa aynı sınırda bulunan son trilobit fosili, gerçek yok oluş anından belki on binlerce yıl önce olabilir. Paleontolog neye güvenir?",
  bigIdea:
    "Fosil kaydı üç katmanlı okunur: <strong>örnekleme olasılığı</strong> hangi türlerin hiç görünmeyebileceğini söyler; <strong>göreli stratigrafi ve kül yatakları</strong> tabakalara sıra ve yaş aralığı verir; <strong>kitlesel yok oluş imzaları</strong> ise arka plandaki sürekli kayıpla sınırda bir darbenin üst üste gelmesini ayırır. Hiçbiri tek başına yeterli değildir; güven, üçünün çakışmasından gelir.",
  story: [
    "Korunma kuraldan çok istisnadır. Yumuşak dokular çürür; kabuk ve iskeleti olanların bir kısmı gömülür, kimyasal koşullar uygunsa mineralleşir, sonunda erozyon veya şansla yüzeye çıkar. William Smith'in 1815 haritasında her katmanın kendine özgü fosillerle tanındığını görmesi, canlıların zaman içinde değiştiğini ve bu değişimin kayaçlara damgalandığını gösterdi; ama aynı kesitte hiç bulunmayan türler de vardır. Bir türün kayıttaki yokluğu, hiç yaşamadığı anlamına gelmez: yalnızca o tabakada, o bölgede, o keşif şansında görünmemiş olabilir. Jeologlar uzun süre 'fosil olmayan kesit' diye düşündüler; bugün bunun çoğunlukla <strong>örnekleme boşluğu</strong> olduğunu biliyoruz.",
    "Smith'in <strong>fauna ardışıklığı</strong> fikri, radyometrik yaşlardan bir buçuk yüzyıl önce kıtaları birbirine bağladı. Nicolas Steno'nun üst üste gelme ilkesi sırayı verir; yaş vermez. İki uzak kesitte aynı fosil topluluğu görülüyorsa, aynı zaman dilimine ait oldukları varsayılır (<strong>korelasyon</strong>). Paleontolog sıklıkla göreli yaşla çalışır: bir taksonun ilk veya son görünüşü, biostratigrafik bir çizgi çizer. Ancak bu çizgiler, kaydın tamamlanmış bir film şeridi olduğu varsayımına dayanır; oysa film kareleri eksiktir.",
    "Mutlak yaşlar, magmatik veya volkanik birimlerdeki radyoaktif saatlerle gelir; tortul fosiller çoğu zaman doğrudan tarihlenemez. İki tarihlenmiş kül yatağı arasına sıkışmış bir tabakanın yaşı, göreli konumuyla <strong>sınırlanır</strong> (bracketing). 1904'ten itibaren radyometrik yöntemler bu sınırları yıllara çevirdi; K–Ar ve U–Pb gibi saatler Permiyen–Triyas gibi derin sınırlarda on milyonlarca yıl ölçeğinde konuşur. Sayfada öğretim amaçlı <sup>40</sup>K eğrisi, tam tarihleme değil, üst ve alt kül arasında yaş tahmininin mantığını gösterir. Ayrıntılı saat mekaniği için komşu ders <a href=\"derin-zaman-ve-radyometrik-tarihleme.html\">Derin Zaman ve Radyometrik Tarihleme</a> sayfasındadır.",
    "1980'de Luis ve Walter Alvarez ekibi, Kretase–Paleojen sınır kilinde normalden çok daha fazla iridyum buldu ve bunu büyük bir göktaşı çarpmasıyla ilişkilendirdi; Meksika'daki Chicxulub krateri sonradan destekledi. İki yıl sonra, 1982'de Philip Signor ve Jere Lipps daha incelikli bir uyarı yazdı: eksik kayıt yüzünden bir yok oluş, gerçekte olduğundan <em>daha yavaş</em> görünebilir; son fosil, gerçek son varlıktan önce gelir. Tersi de mümkündür (ilk bulgu, ortaya çıkıştan sonra). Kitlesel yok oluşlar stratigrafide keskin bir düşüş gibi okunabilir; ancak aynı imza, seyrek örnekleme ve Signor–Lipps yayılımıyla yumuşatılmış bir eğri de üretebilir. Permiyen–Triyas ve K–Pg sınırları bu ikili okumanın klasik sınav taşlarıdır.",
  ],
  core: [
    {
      heading: "En az bir fosil: bağımsız Bernoulli örneklemesi",
      body:
        "Bir jeolojik ufukta <var>N</var> birey varsa ve her birinin ayrı ayrı korunma olasılığı <var>p</var> ise, o ufukta hiç fosil bulmama olasılığı <var>(1 − p)<sup>N</sup></var>dır; en az bir bulgu olasılığı bunun tümüdür. Beklenen bulgu sayısı <var>E = N·p</var> (bağımsız denemeler; sayfa yeniden işleme ve biyoturbasyonu modellemez). <var>N</var> büyüdükçe <var>E</var> doğrusal artar, ama kayıtta sıfır ufuk kalma riski üstel hızla düşer: <var>p</var> küçük olsa bile yeterince kalabalık bir popülasyon neredeyse her zaman iz bırakır. Nadir türlerde <var>N</var> küçük kalır; aynı <var>p</var> ile son ufuklarda sessizlik çok daha olasıdır.",
      formula: "P(≥1) = 1 − (1 − p)<sup>N</sup>,   E = N·p",
      formulaNote:
        "Varsayılan <var>N</var> = 200 ve <var>p</var> = 0,02 için E = 4 ve P(≥1) ≈ % 98,2. Nadir sütunda <var>N</var>/10 = 20 kullanıldığında P(≥1) önemli ölçüde düşer.",
    },
    {
      heading: "İki kül arasında yaş: doğrusal sınırlama",
      body:
        "Alt kül yaşı <var>T</var><sub>eski</sub>, üst kül yaşı <var>T</var><sub>genç</sub> biliniyorsa, aradaki tortul tabakanın yaşı yalnızca bu aralığa sıkışır. Fosilin iki kül arasındaki göreli konumu <var>f</var> (0 = alta dayanır, 1 = üste dayanır) ise öğretim modelinde yaş <var>T</var><sub>genç</sub> + <var>f</var>(<var>T</var><sub>eski</sub> − <var>T</var><sub>genç</sub>) ile tahmin edilir. Gerçek birikim hızları değişir; doğrusal enterpolasyon kesiti öğretir, jeolojik gerçeği bire bir kopyalamaz. Radyometrik örnek (örneğin yan kayaçtaki potasyum) ayrı bir okumadır; tortul fosille aynı kartta gösterilmesi, sınır ve saat fikrini yan yana düşünmek içindir.",
      formula: "Yaş ≈ T<sub>genç</sub> + f · (T<sub>eski</sub> − T<sub>genç</sub>)",
      formulaNote:
        "Açılış: 252 Ma ve 248 Ma kül, f = 0,45 → yaş 249,8 Ma; sınırlama aralığı 248 – 252 Ma.",
    },
    {
      heading: "Signor–Lipps: son görünüş gecikmesi",
      body:
        "Gerçek yok oluş ufkunun üstünde tür hâlâ yaşıyorsa, ama o ufuklarda fosil şansı düşükse, son kayıt gerçek sınırdan <em>önce</em> düşer. Sayfa bunu sabit <var>N</var> ve <var>p</var> ile 500 yinelemeli benzetimde, son bulgu ile gerçek ufuk arasındaki ortalama ufuk farkı olarak ölçer. Yaygın türde ufuk başına bulma olasılığı yüksek olduğundan gecikme küçük kalır; nadir türde aynı gerçek sınır, kayıtta daha erken kesilmiş ve daha uzun bir kuyruk gibi görünür. Yok oluş sekmesindeki isteğe bağlı Signor–Lipps yayılımı, çeşitlilik eğrisini kayıt tarafında yumuşatarak ani düşüşü kademeli gösterir.",
      formula: "Gecikme ≈ 〈son bulgu ufku〉 − gerçek yok oluş ufkunu",
      formulaNote:
        "Varsayılan örneklemede yaygın tür ortalama gecikme ≈ 0,02 ufuk, nadir tür ≈ 2,06 ufuk (500 yineleme, tohum 42). Atölyede N = 2 000 / 20 karşılaştırması aynı mantığı büyütür.",
    },
    {
      heading: "Arka plan yok oluş ve sınır darbesi",
      body:
        "Çeşitlilik modeli her ufukta arka plan oranı <var>b</var> ile küçük bir kayıp, orta ufukta ek pay <var>f</var> ile tek darbe uygular. Gerçek çeşitlilik turkuaz eğride, fosil kaydı (isteğe bağlı yumuşatmayla) turuncuda okunur. Permiyen–Triyas öğretim ön ayarında sınırda <var>f</var> ≈ 0,9 seçilir: hayatta kalan pay yaklaşık % 10, ölçülen düşüş kuramsal olarak % 90+ mertebesindedir. Bu oranlar tam sayım değil, ders kitabı düzeninde derleme değerleridir; coğrafi heterojenlik ve tür tanımı belirsizliği modele dahil edilmez.",
      formula: "Sınır sonrası hayatta kalan ≈ 1 − f;   düşüş ≈ 1 − (1 − b)(1 − f)",
      formulaNote:
        "PT hazır ayarı: b = 0,02, f = 0,9, 40 ufuk → sınır sonrası hayatta % 10,0; kuramsal düşüş % 90,2.",
    },
  ],
  lab: {
    intro:
      "Sayfa üç laboratuvar ve bir atölyeden oluşur: <strong>Fosil örnekleme ve bulunma olasılığı</strong>, <strong>Tabaka yaşı ve göreli sıralama</strong>, <strong>Kitlesel yok oluş imzası</strong>. Son bölümde <a href='#fosil-son-gorunus-atolyesi'>yaygın mı nadir tür mü kayıtta daha geç yok olur?</a> sorusunu tahmin edip kartlarla karşılaştırırsın. Her laboratuvarda <strong>Başlangıç değerleri</strong> düğmesi vardır; örnekleme benzetimi tohum kaydırıcısına bağlıdır, yok oluşta PT hazır sınırı seçmek b ve f kaydırıcılarını ön ayara çeker.",
    experiments: [
      {
        title: "Dört beklenen bulgu, neredeyse kesin iz",
        predict:
          "N = 200 ve p = 0,02 iken bir ufukta beklenen fosil sayısı ve en az bir bulgu olasılığı kaç çıkar? p'yi 0,001'e indirirsen E ne olur, P(≥1) hâlâ yüksek mi?",
        do: "Örnekleme bölümünde varsayılanları oku; ardından Korunma olasılığı p kaydırıcısını 0,001'e çekip kartları ve kuram satırlarını karşılaştır.",
        observe:
          "Açılışta E = 4,00; en az bir bulgu olasılığı % 98,2 (kuram aynı). p = 0,001 iken E = 0,20, P(≥1) % 18,1'e iner. Stratigrafik sütunda yaygın sütun dolu, nadir sütun (N = 20) seyrektir.",
        explain:
          "E = N·p doğrusaldır; P(≥1) ise (1 − p)<sup>N</sup> üstel küçülmesine bağlıdır. Aynı korunma oranında kalabalık tür kaydı doyurur, seyrek tür son ufuklarda kaybolabilir; bu, biyostratigrafide nadir endemiklerin sınırları zorlamasının istatistik gerekçesidir.",
      },
      {
        title: "Aynı sınır, farklı gecikme",
        predict:
          "Gerçek yok oluş ufkunu 0 seçili tutarken yaygın (N = 200) ile nadir (N = 20) türün ortalama son-görünüş gecikmesi aynı mı olur? Hangisi kayıtta daha kademeli yok oluş izlenimi verir?",
        do: "Örnekleme bölümünde Başlangıç değerlerine dön; Yaygın ve Nadir gecikme kartlarını ve 500 yinelemeli kuram satırlarını oku. Sonra atölye geri bildirimindeki ortalama gecikme değerlerine bak.",
        observe:
          "Yaygın tür ortalama gecikme 0,02 ufuk; nadir tür 2,06 ufuk. Atölye (N = 2 000 / 20, 300 yineleme) yaygında 0,00, nadirda 7,81 ufuk verir; nadirde ufuk başına P(≥1) % 33,2'ye düşer.",
        explain:
          "Signor–Lipps etkisi popülasyon büyüklüğüyle ölçeklenir: düşük N, düşük bulma olasılığı → son fosil gerçek sınırdan daha erken. Ani bir yok oluş kayıtta yumuşak bir azalma gibi okunabilir; jeolog bunu yalnız fosil sonu çizgisine bakarak kesinleştiremez.",
      },
      {
        title: "Kül arası yaş ve K–Ar öğretim okuması",
        predict:
          "Alt kül 252 Ma, üst kül 248 Ma ve fosil f = 0,45 iken doğrusal yaş kaç Ma çıkar? Aynı yaşta kalan <sup>40</sup>K kesri yüzde kaçtır (yarı ömür öğretim değeri 1 248 Ma)?",
        do: "Tarihleme bölümünde varsayılan kaydırıcıları oku; Kayaç yaşı ageK = 252 Ma iken kalan ebeveyn oranı kartını kuram satırıyla eşleştir.",
        observe:
          "Yaş aralığı 248 – 252 Ma; doğrusal aralık yaşı 249,8 Ma. 252 Ma'da kalan <sup>40</sup>K % 86,94 (kuram aynı). Kesit şeması üstte kül–fosil–kül sırasını gösterir.",
        explain:
          "Bracket yaş, iki bağımsız radyometrik okumanın arasına fosili sıkıştırır; tortul fosil doğrudan saat taşımaz. K–Ar eğrisi e<sup>−λt</sup> ile kalan ana çekirdeği gösterir; λ = ln 2 / 1 248 Ma öğretim sabitidir, sahada numune seçimi ve açık sistem kontrolleri ayrıca gerekir.",
      },
      {
        title: "PT hazır sınır: darbe mi, gürültü mü?",
        predict:
          "Permiyen–Triyas ön ayarı seçiliyken sınır sonrası hayatta kalan pay ve çeşitlilik düşüşü yüzde kaç okunur? Signor–Lipps yayılımı kutusunu açınca eğri nasıl değişir?",
        do: "Yok oluş bölümünde hazır sınır PT kalsın; kartları oku. Sonra Signor–Lipps yayılımı kutusunu işaretleyip turuncu (kayıt) eğrisini turkuaz (gerçek) ile karşılaştır.",
        observe:
          "Hayatta kalan pay % 10,0; ölçülen ve kuramsal düşüş % 90,2. Yayılım açıkken kayıt eğrisi sınır öncesinde yavaşça eğilir, ani sıçrama yumuşar; gerçek model aynı kalır.",
        explain:
          "Tek ufuklu darbe modeli, sınırdaki ek kayıp f ile çeşitliliği keser; arka plan b ufuk başına sürekli aşınır. Kayıt yumuşatması fosil çözünürlüğünü taklit eder: jeolog stratigrafideki keskinliği, örnekleme ve literatür derlemesiyle birlikte yorumlar.",
      },
    ],
  },
  wow: [
    {
      title: "Smith'in haritası fosille tarihledi",
      body:
        "William Smith 1815'te İngiltere ve Galler'in tabakalarını ilk kez ülke ölçeğinde haritaladı; her katmanı ayıran şey renk değil, fosil topluluğuydu. Bu, evrimin jeolojiden önce bile okunabildiğini gösteren pratik bir aracıldı: aynı fosil dizisi, kilometrelerce uzaklıktaki kesitleri aynı zaman dilimine bağlar.",
    },
    {
      title: "Coelacanth: kayıt yanılır, canlı kanıtlar",
      body:
        "1938'de Güney Afrika kıyısında canlı yakalanan latimeria, Geç Kretase'de fosil kaydında 'yok oldu' sanılan bir soyu gösterdi. Son fosil ile gerçek soyun devamı arasında on milyonlarca yıl boşluk vardır (Lazarus taksonu). Bu, Signor–Lipps uyarısının canlı örneğidir: kayıttaki yokluk, ekolojik yokluğu kanıtlamaz.",
    },
    {
      title: "Permiyen–Triyas: en büyük jeolojik sınav",
      body:
        "Fanerozoik'in en şiddetli çeşitlilik kaybı olarak anılan Permiyen–Triyas sınırı, Sibirya tuzluğu, volkanizma ve iklim değişimi gibi birbirine bağlı adaylarla tartışılır; ICS bu sınırı GSSP düzlemiyle tanımlar, yaş sayıları ölçümle güncellenir. Sayfadaki % 90 öğretim kaybı gerçek derlemeyi basitleştirir; amaç imzayı okumayı öğretmektir.",
    },
  ],
  worked: {
    title: "Bir ufukta fosil bulma ve K–Ar kalan kesri",
    prompt:
      "Tür başına bolluk N = 200, korunma olasılığı p = 0,02. (a) Beklenen bulgu E ve en az bir fosil olasılığı P(≥1) nedir? (b) Alt kül 252 Ma, üst kül 248 Ma; fosil genç kül düzeyinden eskiye doğru aralığın %45’inde. Sabit birikim hızı varsayarsan yaşı kaç çıkar? (c) Potasyum örneği 252 Ma ise öğretim K–Ar modelinde kalan <sup>40</sup>K kesri nedir (T<sub>½</sub> = 1 248 Ma)?",
    steps: [
      "E = N·p = 200 × 0,02 = 4,00 fosil / ufuk (bağımsız Bernoulli; sayfa aynı değeri okur).",
      "P(≥1) = 1 − (1 − 0,02)<sup>200</sup> = 1 − 0,98<sup>200</sup> ≈ 0,9824 → % 98,2 (bir ondalıkla ekranla uyumlu).",
      "Sabit hızla birikim varsayımında ara yaş T<sub>genç</sub> + f(T<sub>eski</sub> − T<sub>genç</sub>) = 248 + 0,45 × (252 − 248) = 248 + 1,8 = 249,8 Ma.",
      "λ = ln 2 / 1 248 Ma ≈ 5,552×10<sup>−4</sup> /Ma; kalan kesir = e<sup>−λ·252</sup> ≈ 0,8694 → % 86,94 (sayfa yüzde biçiminde aynı okumayı verir).",
      "Laboratuvarda doğrula: örnekleme ve tarihleme bölümlerini açılış değerlerinde bırak; E, P(≥1), yaş 249,8 Ma ve kalan <sup>40</sup>K kartlarını kuram satırlarıyla karşılaştır.",
    ],
    result:
      "200 bireye ilişkin model ortalama dört fosil verir. En az bir iz bulma olasılığı yaklaşık %98,2’dir. İki kül düzeyi fosilin yaşını 248 ile 252 milyon yıl arasına yerleştirir. 249,8 milyon yıl, bu aralıkta tabakaların sabit hızla biriktiği varsayımından gelir. Alttaki 252 milyon yıllık düzey için modelde başlangıçtaki potasyum-40’ın yaklaşık %86,94’ü kalır.",
  },
  misconceptions: [
    {
      myth: "Bir türün en genç fosili, o türün yok olduğu anı gösterir.",
      truth:
        "Fosilleşme seyrek bir olaydır; son kayıt neredeyse her zaman gerçek yok oluştan önce gelir (Signor–Lipps, 1982). Örnekleme bölümünde nadir tür gecikmesi bunu sayıyla gösterir; canlı latimeria kaydın sessizliğini de hatırlatır.",
    },
    {
      myth: "Tortul bir fosili doğrudan radyometrik yaşlarız.",
      truth:
        "Çoğu tortul fosil içinde uzun ömürlü radyoaktif saat taşımaz; yaş, magmatik kül veya yan kayaçlarla sınırlanır. Sayfadaki <sup>40</sup>K eğrisi öğretim amaçlıdır; tam protokol derin zaman dersinde izokron ve kapalı sistem denetimleriyle anlatılır.",
    },
    {
      myth: "Kitlesel yok oluş kayıtta her zaman keskin bir çizgi olarak görünür.",
      truth:
        "Arka plan yok oluş, seyrek örnekleme ve Signor–Lipps yumuşatması eğriyi uzatır. PT ön ayarında gerçek model ani düşerken kayıt yayılımı açıkken kademeli görünebilir; stratigrafi tek grafikle karar vermez.",
    },
  ],
  glossary: [
    { term: "Biostratigrafi", definition: "Fosil toplulukları ve ilk/son görünüşlerle tabakaları zaman dilimlerine ayırma; göreli yaş verir." },
    { term: "Fauna ardışıklığı", definition: "Fosil türlerinin katmanlarda tekrarlanan, öngörülebilir sırası; uzak kesitleri eşleştirmeye yarar." },
    { term: "Bracket (yaş sınırlama)", definition: "İki tarihlenmiş birim arasına sıkışan tabakanın yaşının yalnızca bu aralıkta olabileceğini söyleme." },
    { term: "Signor–Lipps etkisi", definition: "Eksik kayıt yüzünden son fosilin gerçek yok oluştan önce görünmesi; ilk fosiller için tersi geçerlidir." },
    { term: "GSSP", definition: "Küresel stratigrafik bölüm ve nokta: bir jeolojik sınırın resmi tanımının yapıldığı kesit düzlemi." },
    { term: "Ma", definition: "Milyon yıl önce; jeolojik yaş birimi." },
    { term: "Korunma olasılığı (p)", definition: "Modelde bir bireyin fosil olarak kayda geçme şansı; bağımsız Bernoulli varsayımıyla ufuk başına uygulanır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Paleobiyoloji</strong> ve <strong>makrostratigrafi</strong> derslerinde örnekleme hatası ciddiye alınır: menzil uzunluklarına güven aralığı konur, fosil zenginliği ile çözünürlük modeli birlikte okunur. Bernoulli ufuk modeli basittir; gerçek çalışmada korunma olasılığı kayaç fasiyesine, trofik seviyeye ve coğrafyaya göre değişir. <strong>Jeokronoloji</strong> tarafında bracket yaşlar U–Pb ve Ar–Ar ile sıkılaştırılır; tortul birimlerde alterasyon ve yeniden kristalleşme MSWD veya discordance ile elenir.",
      "Kitlesel yok oluş literatürü artık tek bir darbeye indirgenmez: okyanus kimyası, karbon döngüsü, iklim duyarlılığı ve levha tektoniği birlikte tartışılır. Öğrenci burada üç beceri kazanır: olasılıkla kayıt yanlılığını saymak, stratigrafiyle zaman aralığı kurmak, çeşitlilik eğrisinde arka planı sınır darbesinden ayırmak. Bunlar evrim, ekoloji ve Yer sistemi bilimi derslerinin ortak dilidir.",
    ],
    topics: [
      "Paleobiyoloji ve örnekleme",
      "Biostratigrafi ve GSSP",
      "Jeokronoloji ve yaş aralığı",
      "Signor–Lipps düzeltmeleri",
      "Kitlesel yok oluş jeolojisi",
    ],
  },
  quiz: [
    {
      question: "N ve p aynı kalırken yalnız N'i 10 kat artırırsan P(≥1) = 1 − (1 − p)^N nasıl değişir?",
      options: [
        "Doğrusal olarak 10 kat artar",
        "Neredeyse değişmez",
        "1'e yaklaşır (üstel olarak)",
        "Yarıya iner",
      ],
      answer: 2,
      explanation:
        "(1 − p)^N üstel küçülür; p sabitken N büyüdükçe en az bir bulgu olasılığı hızla 1'e yaklaşır. E = N·p doğrusal artar ama 'hiç bulamama' riski üstel düşer; bu yüzden nadir türler (küçük N) kayıtta çok daha savunmasızdır.",
    },
    {
      question: "Kül düzeyleri 252 ve 248 milyon yıllık. Sabit birikim hızı varsayılırsa genç düzeyden eskiye doğru aralığın %45’inde yer alan fosil için hangi yaş kestirilir?",
      options: ["250,0 Ma", "249,8 Ma", "251,0 Ma", "248,5 Ma"],
      answer: 1,
      explanation:
        "T<sub>genç</sub> + f(T<sub>eski</sub> − T<sub>genç</sub>) = 248 + 0,45 × 4 = 249,8 Ma. f = 0,5 olsaydı tam orta nokta 250,0 Ma olurdu.",
    },
    {
      question: "Yok oluş modelinde arka plan b = 0,02 ve sınır darbesi f = 0,9 varsayılıyor. Sınır anındaki göreli çeşitlilik darbeden sonra yaklaşık ne olur?",
      options: ["% 90 kalır", "% 50 kalır", "% 10 kalır", "Değişmez"],
      answer: 2,
      explanation:
        "Sayfa modeli sınır ufkunda çeşitliliği (1 − f) ile çarpar; f = 0,9 → % 10 hayatta. Arka plan b sonraki ufuklarda yavaş aşınır; PT ön ayarında kartlar % 10,0 ve % 90,2 düşüş okur.",
    },
  ],
  next: [
    {
      href: "derin-zaman-ve-radyometrik-tarihleme.html",
      title: "Derin Zaman ve Radyometrik Tarihleme: Kayaçların ve Yaşamın Yaşı",
      why: "İzokron, konkordiya ve fosil kaydı yanlılığı laboratuvarı: tortul sınırı burada bracket ile öğrendin, mutlak saati orada kurarsın.",
    },
    {
      href: "dogal-secilim.html",
      title: "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      why: "Fosil kaydı çeşitliliği değişimini gösterir; seçilim ve sürüklenme bu değişimin mekanizmasını popülasyon ölçeğinde ölçer.",
    },
    {
      href: "nufus-ekolojisi.html",
      title: "Nüfus Ekolojisi: Lojistik Büyüme, Kaos, Leslie Matrisi ve Rekabet",
      why: "Bir türün N bolluğu örnekleme olasılığını belirler; lojistik büyüme ve rekabet aynı N'nin zaman içinde nasıl değiştiğini modellemeye yardım eder.",
    },
    {
      href: "levha-tektonigi.html",
      title: "Levha Tektoniği: Yayılan Sırtlar, Manyetik Şeritler, Sıcak Noktalar ve İzostazi",
      why: "Kıta konumları fosil dağılımını ve kutup–ekvator iklimini değiştirir; Permiyen–Triyas ve K–Pg tartışmaları levha ölçeğiyle birleşir.",
    },
  ],
  sources: [
    {
      title: "Stratigraphy.org · ICS zaman çizelgesi",
      url: "https://stratigraphy.org/chart/",
      note: "Çizelgede jeolojik katların sınırlarını, sayısal yaşlarını ve sınır için seçilmiş tip kesit işaretlerini inceleyebilirsin (İngilizce).",
    },
    {
      title: "USGS · Kül tabakalarıyla yaş aralığı belirleme",
      url: "https://pubs.usgs.gov/gip/geotime/chart.html",
      note: "Kesitte, radyometrik yaşı ölçülen kül yatağı ile yalnızca ondan daha yaşlı ya da genç olduğu söylenebilen tortul tabakaları ayırt edebilirsin.",
    },
    {
      title: "USGS · Radyometrik tarihleme özeti",
      url: "https://pubs.usgs.gov/gip/geotime/radiometric.html",
      note: "K–Ar ve diğer saatlerin jeolojik yaşlarla bağlantısı (İngilizce).",
    },
    {
      title: "Wikipedia · Signor–Lipps effect",
      url: "https://en.wikipedia.org/wiki/Signor%E2%80%93Lipps_effect",
      note: "1982 makalesi; son görünüş gecikmesi ve kitlesel yok oluş yorumu (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
