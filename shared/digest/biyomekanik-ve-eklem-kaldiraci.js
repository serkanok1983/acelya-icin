window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["biyomekanik-ve-eklem-kaldiraci"] = {
  slug: "biyomekanik-ve-eklem-kaldiraci",
  title: "Biyomekanik ve Eklem Kaldıracı: Moment ve Kuvvet",
  field: "İnsan Bedeni",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Elde tutulan 2 kg’lık yük yaklaşık 20 N ağırlığındadır. Yatay ön kolu dengede tutan kas nasıl bundan kat kat büyük bir kuvvet uygulayabilir? Dirseğe göre kuvvetleri ve moment kollarını karşılaştır.",
  hook:
    "Modelde kasın moment kolu 4 cm, eldeki yükünki 35 cm. Kolun kendi ağırlığını şimdilik hesaba katma. Elde 2 kg’lık yük varken kasın kuvvetini 20 N almak dirseği dengede tutar mı? İki momenti hesapla. Moment kollarının oranı 4/35 ≈ 0,114’tür.",
  predict: "Ön kol hangi açıdayken sarı çizgi en uzun hâline gelir?",
  transfer: {
    prompt: "Ön kolunu yatay tutarken elindeki kitabı dirseğine doğru yaklaştırdığını düşün. Kitabın dirseğe uzaklığı yarıya inerse kasın ürettiği kuvvet de tam yarıya iner mi?",
    answer: "Kitabın oluşturduğu moment yarıya iner. Ön kolun kendi ağırlığının oluşturduğu moment ise kol aynı konumda kaldığı için değişmez. Kasın moment kolu sabitse bu iki yükü dengeleyen kas kuvveti yarıdan fazla kalır."
  },
  bigIdea:
    "Ön kol dengedeyken <strong>Στ = 0</strong> olur. Pazı kasının moment kolu kısa olduğu için kas kuvveti <strong>F<sub>m</sub></strong> yükü aşar. Kas, dirsek ile yük arasında kuvvet uygular. Bu <strong>üçüncü sınıf</strong> kaldıraçta MA = d<sub>m</sub>/d<sub>yük</sub> &lt; 1 olur. Bu iki boyutlu statik model tıbbi tavsiye veya tanı amacıyla kullanılamaz.",
  story: [
    "Archimedes'in kaldıraç yasası taşını kaldırmayı anlatır; insan hareketini aynı dille okumaya çalışan ilk büyük adım ise 17. yüzyıldaki Giovanni Alfonso Borelli'dir. <em>De Motu Animalium</em> (1680–1681) yürümeyi, sıçramayı ve kas çekimini mekanik momentlere indirger; Borelli'nin çıkardığı sonuç hâlâ şaşırtıcıdır: iskelet–kas düzeninde kaldıraçlar çoğu zaman kuvvetten değil <strong>hareket açıklığından</strong> kazandırır, bu yüzden kaslar taşıdığı yüke göre çok büyük kuvvetler üretmek zorundadır. Bugün biyomekani derslerinin başlangıcı olan bu fikir, sayfanın dirsek modelinde tek satırda görünür: MA &lt; 1.",
    "Kasın ne kadar kuvvet üretebileceği ise ayrı bir öyküdür. Archibald Vivian Hill, kas oksijen tüketimi ile laktik asit arasındaki bağı gösterdiği çalışmalarıyla 1922 Nobel Fizyoloji veya Tıp Ödülü'nü Otto Meyerhof ile paylaştı; 1938'de sürekli uyarılmış kaslarda kuvvet–hız ilişkisini sistemli biçimde yayımladı. Kas ne kadar hızlı kısalırsa o kadar az kuvvet çıkarır. Bu sayfa Hill eğrisini çizmez, ama statik hesap kasın üretebileceği tavanı sormaz: dirsek için bulduğu F<sub>m</sub> yalnızca dengeyi sağlayan <em>gereken</em> çekimdir.",
    "Kaldıraç sınıflarının günlük dildeki karşılığı da yüzyıllardır sabittir: başı eğmek (birinci), parmak ucu kalkışı (ikinci), dirsek–biceps (üçüncü). OpenStax <em>Anatomy and Physiology</em> 2e bu sınıfları vücuda uyarlar; Wikipedia'daki kaldıraç maddesi aynı dayanak–yük–kuvvet sırasını mekanik olarak tanımlar. Sayfanın <code>#sinif</code> sekmesi üç öğretim örneğini aynı τ = F r biçimine indirger; atlanto-okipital, baldır ve biceps arasında geçiş yapınca çaba kolu ile yük kolunun yer değiştirmesinin F<sub>ç</sub>'yi nasıl tersine çevirdiğini kartlarda okursun.",
  ],
  core: [
    {
      heading: "Dirsek: moment dengesi ve sin θ",
      body:
        "Ön kol yatayda, fleksiyon θ üst kola göre ölçülür. Yük mg ve isteğe bağlı kol ağırlığı W<sub>kol</sub> dirseğe uzaklıkları d<sub>yük</sub> ve d<sub>kol</sub> ile moment üretir; biceps moment kolu d<sub>m</sub> kısadır. Model τ<sub>yük</sub> = mg d<sub>yük</sub> sin θ ve τ<sub>kol</sub> = W<sub>kol</sub> d<sub>kol</sub> sin θ yazar, Στ = 0 ile F<sub>m</sub> = (τ<sub>kol</sub> + τ<sub>yük</sub>)/d<sub>m</sub> bulunur. θ = 90°'de sin θ = 1; θ sıfıra yaklaştıkça her iki moment de küçülür ve gereken F<sub>m</sub> de düşer. Varsayılanlarda (m = 2 kg, kol dahil) F<sub>m</sub> ≈ 227,93 N, mg = 19,62 N; kol kutusu kapalı ve yalnızca 2 kg eldeyken F<sub>m</sub> ≈ 171,68 N olur.",
      formula: "F<sub>m</sub> = ((W<sub>kol</sub> d<sub>kol</sub> + m g d<sub>yük</sub>) sin θ) / d<sub>m</sub>",
      formulaNote: "g = 9,81 m/s². Biceps tek çizgi halinde çeker; triceps ve omuz paylaşımı yoktur. Uzaklıklar öğretim ölçeğidir, klinik norm değildir.",
    },
    {
      heading: "Mekanik üstünlük ve üçüncü sınıf",
      body:
        "Sayfa MA = d<sub>m</sub>/d<sub>yük</sub> tanımlar. Dirsekte d<sub>m</sub> = 0,04 m ve d<sub>yük</sub> = 0,35 m iken MA ≈ 0,114; yani kas kolu yük kolunun yaklaşık dokuzda biri kadardır. Denge için F<sub>m</sub> ≈ mg/MA (kol ağırlığı yoksa), dolayısıyla birkaç kilogramlık yük yüzlerce newtonluk biceps gerektirir. Bu bir verim kaybı değil, takastır: kas kısa yol alırken el ve ön kol uzun yol alır. Üçüncü sınıfta dayanak ile yük arasına kas girer; OpenStax'in dirsek örneği de aynı sınıfa örnektir.",
      formula: "MA = d<sub>m</sub>/d<sub>yük</sub>   ·   F<sub>m</sub> ≈ (m g)/MA",
      formulaNote: "Kuvvet MA'sı (W/F<sub>ç</sub>) ile karıştırılmamalı; sinif sekmesinde etiket kuvvet oranıdır. MA &lt; 1 ⇒ F<sub>m</sub> &gt; mg.",
    },
    {
      heading: "Üç sınıf, aynı τ = F r",
      body:
        "Kaldıraç sınıfı, dayanak, yük ve çabanın sırasıyla belirlenir. Sekmede W = 20 N ile karşılaştırma tablosu üç ön ayarı yan yana koyar: birinci sınıf atlanto-okipital (r<sub>ç</sub> = 0,05 m, r<sub>y</sub> = 0,12 m) F<sub>ç</sub> ≈ 120 N; ikinci sınıf baldır (0,42 m ve 0,18 m, W = 700 N) F<sub>ç</sub> ≈ 300 N, yani yükten küçük; üçüncü sınıf biceps (0,04 m ve 0,35 m, W = 19,62 N ≈ mg) F<sub>ç</sub> ≈ 171,67 N, yükten büyük. Kaydırıcılarla kolları değiştirerek aynı W için sınıfın F<sub>ç</sub>'yi nasıl çevirdiğini tuvalde izleyebilirsin.",
      formula: "F<sub>ç</sub> = W r<sub>y</sub> / r<sub>ç</sub>",
      formulaNote: "Tek düzlem, tek kas çekimi. Baldır örneği gerçek ayakta ek kuvvetler vardır; burada yalnızca kaldıraç sırası öğretilir.",
    },
    {
      heading: "Durgun tutuş: antagonist ve eklem tepkisi",
      body:
        "Denge sekmesi önce biceps momentini kurar, sonra antagonist (örnekte triceps) oranı ekler. Antagonist biceps momentine zıt yönde ek moment getirir; aynı yükü tutmak için F<sub>m</sub> yükselir. Varsayılanlarda (m = 2 kg, θ = 90°, antagonist %0) F<sub>m</sub> ≈ 171,67 N ve |R| ≈ 152,05 N; antagonist %20 iken F<sub>m</sub> ≈ 212,88 N. Kartların altındaki Στ ve ΣF<sub>y</sub> artıkları sıfıra yakın kalır. R, öğretim amaçlı basitleştirilmiş bileşke tepkidir; eklem basıncı ölçümü değildir.",
      formula: "Στ = 0,   ΣF<sub>y</sub> = 0   ⇒   |R| ~ F<sub>m</sub> ölçeğinde",
      formulaNote: "Antagonist moment kolu modelde d<sub>m</sub>'nin 1,2 katı alınır. Dinamik ivme, tendon sarılması ve üç boyut yoktur.",
    },
    {
      heading: "Modelin sınırları",
      body:
        "Sayfa iki boyutlu statik bir çizimdir: rijit kol parçaları, düz tendon yolu, tek agonist çizgisi. Koçluk, rehabilitasyon veya ağrı değerlendirmesi için kullanılmamalıdır; rakamlar anatomik ortalama iddiası taşımaz. Gerçek biyomekanikte çoklu kas paylaşımı, bağ dokusu gerginliği ve omuz–önde hareket eklenir; bu yüzden ölçülen EMG veya görüntüleme verileriyle bire bir örtüşme beklenmez. Öğretim değeri, oranların ve sınıfın doğru okunmasıdır.",
      formula: "2B statik · tek kas · g = 9,81 m/s²",
      formulaNote: "Tıbbi tavsiye veya tanı aracı değildir. Atölye ve laboratuvar yanıtları yalnızca bu denklemlere göredir.",
    },
  ],
  lab: {
    intro:
      "Üç laboratuvar bölümü vardır: <strong>#dirsek</strong> (dirsek ve biceps kuvveti), <strong>#sinif</strong> (kaldıraç sınıfları) ve <strong>#denge</strong> (durgun tutuş ve eklem tepkisi). Kaydırıcılar ve onay kutusu anında F<sub>m</sub>, MA ve karşılaştırma tablolarını günceller; her sekmede <em>Başlangıç değerleri</em> formu sıfırlar. Yatay ön kol ve 2 kg için kuvvet tahminini denemek üzere sayfadaki <a href='#dirsek-kuvvet-atolyesi'>dirsek kuvvet atölyesi</a> bölümünü kullanabilirsin. Bu etkileşimler öğretim modelidir; klinik ölçüm veya tanı yerine geçmez.",
    experiments: [
      {
        title: "Yirmi newton mu, yüz yetmiş newton mu?",
        predict:
          "θ = 90°, d<sub>m</sub> = 4 cm, d<sub>yük</sub> = 35 cm, m = 2 kg ve kol ağırlığı yokken kas kuvveti 20 N’a mı, 170 N’a mı daha yakındır?",
        do:
          "<a href='#dirsek-kuvvet-atolyesi'>Dirsek kuvvet atölyesinde</a> seçeneklerden birini işaretle, moment denklemini kısaca yaz ve kaydet. Ardından <em>Dirsek deneyinde aynı ölçüleri aç</em> düğmesiyle #dirsek paneline geç.",
        observe:
          "Atölye geri bildirimi F_m = m g d_yük / d_m ≈ 171,7 N der; doğru şık ~170 N. #dirsek'te kol kutusu kapalı, aynı θ, m, d_m ve d_yük ile kartlar F_m ≈ 171,68 N, mg = 19,62 N ve MA ≈ 0,114 gösterir.",
        explain:
          "Yük momenti mg d_yük ≈ 6,87 N·m; biceps kolu 0,04 m olduğundan F_m = τ/d_m ≈ 172 N çıkar. Yirmi newton yalnızca mg'dir; kasın moment kolu kısa olduğu için çekim yükten bir sıra büyük olmalıdır. MA ≈ 0,11, yani kas yaklaşık dokuz kat daha güçlü çekmelidir.",
      },
      {
        title: "Kol ağırlığı kutusu ne kadar ekler?",
        predict:
          "Varsayılan dirsek düzeninde (θ = 90°, m = 2 kg, kol kutusu işaretli, W_kol = 15 N, d_kol = 15 cm) F_m ≈ 227,93 N okunur. Kutuyu kaldırınca F_m atölye değerine (~171,7 N) iner mi? Fark kaç newton olur?",
        do:
          "#dirsek bölümünde önce varsayılanları oku; <em>Ön kol + el ağırlığını ekle</em> kutusunun işaretini kaldır. Sonra W_kol kaydırıcısını 25 N'a çıkarıp kutuyu yeniden işaretle.",
        observe:
          "Kutulu varsayılan: F_m ≈ 227,93 N, mg = 19,62 N, MA = 0,114. Kutu kapalı: F_m ≈ 171,68 N. W_kol = 25 N ve kutu açıkken kol momenti artar ve F_m yükselir. Moment denklemi tablosunda θ = 90° satırı en büyük F_m'yi verir.",
        explain:
          "Kol ağırlığı τ_kol = W_kol d_kol sin θ ile eklenir; 15 N × 0,15 m = 2,25 N·m, bölü 0,04 m ≈ 56 N fazladan biceps demektir. Bu, 2 kg yükün tek başına gerektirdiği ~172 N'nin üzerine biner. Anatomik W_kol burada kaydırıcıdır; gerçek ölçüm kişiye göre değişir.",
      },
      {
        title: "Baldır neden daha küçük kas kuvveti gösterir?",
        predict:
          "Aynı τ = F r denkleminde ikinci sınıf kaldıraçta F_ç, yükten küçük mü büyük mü çıkar? Üçüncü sınıf dirsek örneğiyle karşılaştırınca MA nasıl değişir?",
        do:
          "#sinif bölümünde önce <em>1 · Baş–boyun</em>, sonra <em>2 · Baldır</em>, en son <em>3 · Dirsek / biceps</em> seç. Alttaki <em>Üç sınıf, aynı yük W = 20 N</em> tablosunu aç.",
        observe:
          "Ön ayarlarla tablo: sınıf 1 F_ç ≈ 120 N (W = 50 N satırında ölçek farklı), sınıf 2 F_ç ≈ 300 N (W = 700 N), sınıf 3 F_ç ≈ 171,67 N (W = 19,62 N). W = 20 N karşılaştırma satırlarında kollar değişince çabanın yükten küçük veya büyük çıktığı görülür; kuvvet MA kartı sınıfa göre 0,42, 2,33 veya 0,11 bandında okunur.",
        explain:
          "İkinci sınıfta yük dayanak ile kas arasındadır; çaba kolu genelde uzundur, F_ç &lt; W mümkündür. Üçüncü sınıfta kas ortada olduğu için F_ç &gt; W zorunludur. Sınıf adı, hangi uzaklığın paydası olduğunu hatırlatır; klinik normal değil, sıra öğretilir.",
      },
      {
        title: "Antagonist bicepsi yorar mı?",
        predict:
          "Denge sekmesinde m = 2 kg ve θ = 90° iken antagonist oranını %0'dan %40'a çıkarırsan F_m artar mı? |R| bicepsle aynı büyüklük düzeninde kalır mı?",
        do:
          "#denge bölümünde varsayılan kartları oku. <em>Antagonist oranı</em> kaydırıcısını %20, sonra %40 yap. Στ kontrolü satırını izle.",
        observe:
          "%0: F_m ≈ 171,67 N, F_ant = 0 N, |R| ≈ 152,05 N; denge satırı Στ ve ΣF_y artıklarının ~0 olduğunu yazar. %20: F_m ≈ 212,88 N, F_ant ≈ 34,34 N, |R| ≈ 159,01 N. Tuvalde kesikli R oku büyür; antagonist payı arttıkça biceps daha fazla çekmek zorunda kalır.",
        explain:
          "Antagonist, biceps momentine ek zıt moment getirir; aynı el yükünü tutmak için agonist torku büyütmek gerekir. Model R'yi basit bileşke olarak verir; gerçek eklemde kuvvet yönleri üç boyutludur. Yine de mesaj nettir: kas çiftleri çekişirken gereken agonist kuvveti şişirir.",
      },
    ],
  },
  wow: [
    {
      title: "Dört kiloluk kitap, dört yüz yetmiş newtonluk biceps",
      body:
        "OpenStax College Physics 9.6'daki dirsek örneğinde ön kol yatay, elde 4,00 kg vardır; biceps moment kolu ~4 cm, yük ~38 cm uzaktadır. Tork dengesi kası yaklaşık 470 N ile çekmeye zorlar: taşınan ağırlığın 7,38 katı. Bu sayfanın atölyesi daha küçük kütle kullanır ama aynı geometriyi taşır: 2 kg bile ~170 N bandına çıkar. Doğa kuvvetten feragat edip hız ve yol kazanmıştır.",
    },
    {
      title: "Parmak ucu: ikinci sınıf, üçte bir kas kuvveti",
      body:
        "İkinci sınıf ön ayarında baldır kalkışı (r_ç = 0,42 m, r_y = 0,18 m) W = 700 N için F_ç ≈ 300 N bulunur; yani kas, beden ağırlığının yaklaşık 0,43'ü kadar çeker. Aynı τ biçimi üçüncü sınıf dirsekte tersine döner. Ayakta gerçek zemin tepkileri ve kemik eksenleri karmaşıktır; fakat 'kısa çaba kolu, büyük yük kaldırma' dersi her koşuda geçerlidir.",
    },
    {
      title: "Hill: kas hızlandıkça zayıflar",
      body:
        "1939 Nobel ödüllü A. V. Hill'in kas mekaniği çalışmaları, statik denklemin söylemediği şeyi hatırlatır: bir kasın üretebileceği kuvvet, kısalma hızına bağlıdır. Sayfa durgun tutuşu hesaplar; koşu veya fırlatma dinamiktir. Yine de ön kolu sabit tutarken gördüğün yüzlerce newton, iskeletin 'kötü' kaldıracının bedelidir; Hill eğrisi o bedelin kas içinde nasıl büyüdüğünü anlatır.",
    },
  ],
  worked: {
    title: "Varsayılan dirsek: kol ağırlıklı moment",
    prompt:
      "Sayfanın dirsek paneli varsayılanlarında θ = 90°, m = 2 kg, d_yük = 0,35 m, d_m = 0,04 m, W_kol = 15 N, d_kol = 0,15 m ve kol kutusu işaretli. g = 9,81 m/s². F_m, mg ve MA'yı elle bul; sonra aynı değerleri kaydırıcılarla doğrula.",
    steps: [
      "sin 90° = 1. Yük momenti τ_yük = m g d_yük = 2 × 9,81 × 0,35 = 6,867 N·m. Kol momenti τ_kol = W_kol d_kol = 15 × 0,15 = 2,25 N·m. Toplam τ = 9,117 N·m.",
      "F_m = τ / d_m = 9,117 / 0,04 = 227,925 N; sayfa biçiminde ≈ 227,93 N.",
      "Yük kuvveti kartı mg = 2 × 9,81 = 19,62 N. MA = d_m / d_yük = 0,04 / 0,35 = 0,114285… ≈ 0,114.",
      "Kol kutusunu kapat: τ = 6,867 N·m, F_m = 6,867 / 0,04 = 171,675 N ≈ 171,68 N; atölye yanıtındaki ~171,7 N ile örtüşür.",
      "Oran denetimi: F_m / (m g) ≈ 227,93 / 19,62 ≈ 11,6; kol payı olmadan ≈ 8,75. MA ≈ 0,114 olduğundan 1/MA ≈ 8,77, yük payıyla uyumludur.",
    ],
    result:
      "Kolun kendi ağırlığı hesaba katılınca kas kuvveti 227,93 N, yalnız eldeki yük hesaba katılınca 171,68 N olur. Aradaki yaklaşık 56,25 N, kol ağırlığının 2,25 N·m’lik momentini 4 cm’lik kas moment koluyla dengelemek için gerekir. Kuvvetleri karşılaştırırken her birinin dirseğe olan dik uzaklığını da belirt.",
  },
  misconceptions: [
    {
      myth: "Eldeki ağırlık kadar, yaklaşık mg kadar biceps çeker.",
      truth:
        "Kartlardaki mg yalnızca yük kuvvetidir (varsayılanda 19,62 N). Biceps F_m ≈ 227,93 N (kol dahil) veya ≈ 171,68 N (kol hariç) okur. Moment kolu d_m kısa olduğu için τ/d_m büyür; atölye bu yanılgıyı özellikle 20 N şıkkıyla sınar.",
    },
    {
      myth: "Üçüncü sınıf kaldıraçta mekanik üstünlük birin üstündedir; kas yükten az çeker.",
      truth:
        "Burada MA = d_m/d_yük ≈ 0,114 &lt; 1. Üçüncü sınıf kası yük ile dayanak arasına koyar; F_m &gt; mg normaldir. Kazanç hız ve yoldadır: kas 1 cm kısalırken el yaklaşık d_yük/d_m ≈ 8,8 cm yol alır.",
    },
    {
      myth: "Antagonist (triceps) bicepsi rahatlatır; payı artırmak F_m'yi düşürür.",
      truth:
        "Denge sekmesinde antagonist oranı yükseldikçe F_m artar (%20'de ≈ 212,88 N). Zıt yönde moment üreten kas, aynı yükü tutmak için agonisti güçlendirir. Gerçek koordinasyon karmaşıktır; model yalnızca statik çekişmeyi gösterir.",
    },
  ],
  glossary: [
    { term: "Moment (tork)", definition: "Bir kuvvetin eksen etrafında döndürme etkisi; düzlemde τ = F d sin φ. Dirsek modelinde mg ve W_kol momentleri sin θ ile ölçeklenir." },
    { term: "Moment kolu", definition: "Dönme ekseninden kuvvet doğrultusuna dik uzaklık. Biceps için d_m, yük için d_yük kullanılır." },
    { term: "Mekanik üstünlük (MA)", definition: "Bu sayfada MA = d_m/d_yük. Birden küçükse kas, yükten büyük kuvvet üretmek zorundadır." },
    { term: "Üçüncü sınıf kaldıraç", definition: "Dayanak, yük ve çaba sırasında kas ortadadır; dirsek–biceps düzeni tipik örnektir." },
    { term: "Agonist ve antagonist", definition: "Bir hareketi yapan kas ile zıt yönde çeken kas çifti; durgun tutuşta ikisi birden gerilenebilir." },
    { term: "Eklem tepkisi (R)", definition: "Eklem yüzeyinin kemiğe uyguladığı bileşke kuvvetin büyüklüğü; modelde basitleştirilmiş öğretim niceliğidir." },
    { term: "Statik denge", definition: "ΣF = 0 ve Στ = 0; ivme yoktur. Sayfa yalnızca bu durumu inceler, dinamik değildir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Bu sayfa <strong>Fizik I</strong> statiğinin tek eklemli uygulamasıdır: serbest cisim diyagramı, moment denklemi ve kaldıraç sınıfları <a href='statik.html'>Statik</a> dersinin önizlemesidir. <strong>Biyomekanik</strong> ve ortopedi mühendisliği derslerinde aynı denklem çoklu kasla genişler; bilinmeyen sayısı artınca EMG ölçümleri ve optimizasyon (minimum enerji, minimum eklem yükü) devreye girer. Hill-type kas modelleri kuvveti hıza bağlar; burada sabit F_m yalnızca denge gereksinimidir.",
      "<strong>Anatomi ve fizyoloji</strong> yönünde komşu sayfalar solunum ve göz gibi başka 'fizik takası' örnekleri verir; <strong>tork ve denge</strong> ise aynı Στ mantığını merdiven ve tahta devrilmesine taşır. Klinik kararlar (cerrahi, rehabilitasyon) bu laboratuvarın ötesindedir; öğrenci burada ölçeklendirme düşünmeyi öğrenir: mesafe oranı değişince kuvvet nasıl şişer?",
    ],
    topics: [
      "Çoklu kas statik optimizasyonu",
      "EMG ve kuvvet kestirimi",
      "Hill ve üç elemanlı kas modelleri",
      "Eklem kuvveti ve artroz biyomekaniği",
      "Serbest cisim diyagramı",
      "Kaldıraç sınıfları",
    ],
  },
  quiz: [
    {
      question:
        "Dirsek panelinde d_yük'ü 0,35 m'den 0,40 m'ye çıkarırsan (diğer varsayılanlar ve θ = 90°, kol dahil sabit) F_m nasıl ölçeklenir?",
      options: [
        "Değişmez; yalnızca mg artar",
        "Yaklaşık 0,40/0,35 ≈ 1,14 katına çıkar",
        "Yarıya iner",
        "MA birin üstüne çıkar ve F_m düşer",
      ],
      answer: 1,
      explanation:
        "τ_yük = m g d_yük sin θ doğrudan d_yük ile orantılıdır; kol momenti sabit kalır, F_m = (τ_kol + τ_yük)/d_m. Oran 0,40/0,35 ≈ 1,143. MA = d_m/d_yük ise küçülür (0,114'ten 0,10'a), bu yüzden üçüncü sınıf daha da 'kötü' görünür.",
    },
    {
      question:
        "Sinif sekmesinde W = 20 N, r_ç = 0,04 m, r_y = 0,35 m (üçüncü sınıf geometrisi) için F_ç kaç newton olur?",
      options: ["20 N", "175 N", "7 N", "700 N"],
      answer: 1,
      explanation:
        "F_ç = W r_y / r_ç = 20 × 0,35 / 0,04 = 175 N. Bu, mg = 19,62 N'luk ön ayarlı biceps örneğine (171,67 N) aynı mertebededir. İkinci sınıfta aynı W ile çaba kolu uzun olsaydı F_ç &lt; W olurdu.",
    },
    {
      question:
        "θ'yi 90°'den 45°'ye indirirsen (kol dahil varsayılanlar) F_m ve toplam τ nasıl değişir?",
      options: [
        "İkisi de sin 45° ile küçülür; F_m da azalır",
        "τ küçülür ama F_m artar",
        "sin θ sadeleşmez; F_m sabit kalır",
        "θ = 0'da F_m en büyüktür",
      ],
      answer: 0,
      explanation:
        "Hem τ_kol hem τ_yük sin θ ile ölçeklenir; payda d_m sabit olduğundan F_m de sin θ ile azalır. Tabloda θ = 45° satırında τ ≈ 6,45 N·m ve F_m ≈ 161,17 N okunur; θ = 90°'de 9,12 N·m ve 227,93 N.",
    },
  ],
  next: [
    {
      href: "anatomi-ve-fizyoloji.html",
      title: "Anatomi ve Fizyoloji: Kas Kaldıraçları, Solunum Mekaniği ve Gözün Optiği",
      why: "Dirsek hesabını göğüs–akciğer basıncı ve göz diyoptri modelleriyle yan yana gör; bedenin aynı takas fikrini başka düzeneklerde sürdürür.",
    },
    {
      href: "tork-denge.html",
      title: "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      why: "Στ = 0'ın tahta, merdiven ve serbest bırakılan kirişteki genel hâli; dirsek momenti buradan özel bir örnektir.",
    },
    {
      href: "homeostaz-ve-geri-besleme.html",
      title: "Homeostaz ve Geri Besleme: Döngü, Glukoz–İnsülin, Isı ve İki Durumluluk",
      why: "Kas–iskelet mekaniğinin ötesinde bedenin dengeyi sürdürme mantığı: geri beslemeli döngüler ve set noktası.",
    },
    {
      href: "statik.html",
      title: "Statik: Yük, Mesnet ve Denge",
      why: "Moment denkleminin kiriş, kafes ve mesnetlerdeki tam statik çözümü; dirsek şeması buranın tek serbestlik dereceli kesiti.",
    },
  ],
  sources: [
    {
      title: "OpenStax · Anatomy and Physiology 2e: Lever Systems of the Body",
      url: "https://openstax.org/details/books/anatomy-and-physiology-2e",
      note: "Vücut kaldıraç sınıfları ve iskelet–kas kaldıraç düzenleri (İngilizce, açık Anatomy and Physiology 2e).",
    },
    {
      title: "Wikipedia · Kaldıraç sınıfları",
      url: "https://en.wikipedia.org/wiki/Lever#Classes_of_levers",
      note: "Dayanak, yük ve kuvvet sırasıyla sınıf tanımı (İngilizce).",
    },
    {
      title: "Encyclopaedia Britannica · Biyomekanik",
      url: "https://www.britannica.com/science/biomechanics",
      note: "Biyomekaniğin kapsamı ve iskelet–kas analizi (İngilizce).",
    },
    {
      title: "Nobel · A. V. Hill (kas mekaniği)",
      url: "https://www.nobelprize.org/prizes/medicine/1939/hill/facts/",
      note: "Hill'in kas ısısı ve mekaniği çalışmalarına giriş (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};