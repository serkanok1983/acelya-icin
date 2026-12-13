window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sezar-sifre"] = {
  slug: "sezar-sifre",
  title: "Sezar: Harflerin Saklayamadığı İz",
  field: "Bilgisayar Bilimi",
  level: "Lise–Lisans",
  minutes: 28,
  tagline: "Bir mesajı kaydır, bütün anahtarlarını dene ve değişmeyen izini bul. Modüler aritmetik, Türkçe alfabe ve sonlu örnek olasılığı aynı şifrede buluşuyor.",
  hook: "Bir mesajdaki bütün A'lar D olursa A'ların sayısına ne olur? Harfleri tanıyamayan biri, altı kez tekrarlanan bir işareti yine sayabilir. Sezar şifresinin matematiği hem mesajı dönüştürür hem de saklayamadığı bilgiyi gösterir.",
  predict: "Y’den başlayınca hangi adımda A’ya ulaşır, hangi harfte durursun?",
  transfer: {
    prompt: "Bir sözcük oyununda “KABAK” sözcüğünün her harfini Türk alfabesinde aynı sayıda ileri kaydırıyorsun. Ortaya çıkan sözcük de iki yönden aynı okunur mu?",
    answer: "İlk ve son harfler aynı olduğundan kaydırmadan sonra da birbirine eşittir. İkinci ve dördüncü harfler için de aynı ilişki geçerlidir. Böylece harflerin adları değişse bile sözcüğün ayna simetrisi korunur."
  },
  bigIdea: "Sezar kaydırması seçilen alfabenin tersinir bir permütasyonudur; harf adlarını değiştirirken eşitlik örüntüsünü korur, yalnızca az sayıda olası anahtar bırakır.",
  story: [
    "Suetonius, <em>Julius Caesar'ın Yaşamı</em> adlı metninin 56.6 bölümünde Caesar'ın özel yazışmalarındaki gizli içerik için harfleri değiştirdiğini anlatır; A ile D arasındaki üç basamaklık ilişkiyi tarif eder. Bu, yönteme ilişkin antik bir tanıklıktır; Caesar'ın şifrelemeyi icat ettiğinin kanıtı değildir. Buradaki 26 harfli A–Z ve 29 harfli Türkçe modeller ise tarihsel Roma alfabesinin birebir canlandırması değil, açıkça seçilmiş eğitim alfabeleridir.",
    "Yüzyıllar sonra aynı fikir bir bilgisayar bilimi ödevinde yerini bulur: Cornell Üniversitesi'nin 2020 tarihli <em>Ciphers and Encryption</em> ödevi, bir basamak kaydırmayla <code>cat → dbu</code> örneğini kurar. Öğrenci yalnız harf değiştirmeyi değil, dönüşümün tersini ve gizli anahtarın hangi bilgiden çıkarılabileceğini düşünür. Birbirine karşılık geldiği bilinen tek harf çifti bile bütün kaydırmayı belirlemeye yeter.",
    "Alfabe seçimi küçük bir ayrıntı değildir. TÜBİTAK BİLGEM'in 2023 Bilbul soruları Türkçe harfleri 0…28 ile eşler: I'nın indisi 10, İ'nin indisi 11'dir. Bir program bu ikisini baştan birleştirirse sonraki kusursuz şifre çözümü kaybolan ayrımı geri getiremez. Matematiksel dönüşümün doğruluğu, veriyi hazırlarken hangi bilgiyi koruduğuna da bağlıdır.",
  ],
  core: [
    {
      heading: "Alfabenin sonundan başına dönmek",
      body: "Alfabenin m harfine 0'dan m−1'e kadar indis ver. <strong>Modüler aritmetik</strong>, tam turları atıp kalan konumu tutar: A–Z'de Z'nin indisi 25; üç ekleyince 28, bir 26'lık turu çıkarınca 2, yani C olur. Çözme aynı anahtarı çıkarır. İndislerin fiziksel birimi yoktur. Sayfa büyük/küçük biçimi korur; seçilen alfabenin dışındaki işaretleri kaydırmaz.",
      formula: "C ≡ P + k (mod m)<br>P ≡ C − k (mod m)",
      formulaNote: "P düz, C şifreli harfin indisi; k anahtar. Sonuç temsilcisi 0…m−1 aralığında seçilir; örneğin −3 mod 26 = 23.",
    },
    {
      heading: "Geri dönmek hangi metne dönmektir?",
      body: "Sabit kaydırmada iki farklı alfabe harfi aynı çıktıya gidemez: P₁+k ≡ P₂+k ise P₁ ≡ P₂ olur. Bu birebir yeniden düzenleme bir <strong>permütasyondur</strong>. Sayfa önce Unicode NFC hazırlaması yapar; ayrı kalan birleştirici işaretli kümeleri tek parça korur ve alfabe harfi saymaz. Örneğin B ile ayrı kod noktasındaki aksan birlikte korunur. Ters işlem hazırlanmış metni geri verir. Türkçe harfleri sadeleştir seçimi ise I ve İ'yi aynı I yapar: bu çoktan-bire hazırlama tersinir değildir.",
      formula: "D<sub>k</sub>(E<sub>k</sub>(P)) = P",
      formulaNote: "E şifreleme, D çözme; eşitlik aynı alfabe ve hazırlanmış metin içindir. Korunan işaretli kümelere sadeleştirme de uygulanmaz. Özgün kod noktaları veya silinmiş Türkçe ayrımları geri kurulmuş sayılmaz.",
    },
    {
      heading: "Uzun mesaj, aynı sayıda anahtar",
      body: "k ile k+m aynı dönüşümdür. Dolayısıyla m harfli bu ailede m farklı kaydırma bulunur; bunlardan k=0 özdeşliktir. Mesaj uzayınca bu sayı büyümez. Bütün anahtarları denemek bütün adayları verir, fakat hangisinin amaçlanan metin olduğunu kendi başına söylemez. Bir düz harfin hangi şifreli harfe karşılık geldiğini gerçekten biliyorsan anahtarın kalan sınıfını doğrudan bulursun; tahmin edilen bir sözcük ise yalnız koşullu ipucudur.",
      formula: "k ≡ C − P (mod m)<br>E<sub>b</sub>(E<sub>a</sub>(P)) = E<sub>(a+b) mod m</sub>(P)",
      formulaNote: "İki kez kaydırmak bu aileyi büyütmez: aynı alfabe üzerinde tek bir toplam kaydırmaya eşittir.",
    },
    {
      heading: "Harfler değişir, çakışma olasılığı kalır",
      body: "N alfabe harfi içeren belirli bir metinden iki farklı konumu eşit olasılıkla seç. i harfi fᵢ kez geçiyorsa, o harfi taşıyan sıralı konum çiftleri fᵢ(fᵢ−1) tanedir; bütün farklı sıralı çiftler N(N−1)'dir. Bölümleri <strong>çakışma oranını</strong> (IC) verir. Kaydırma fᵢ sayılarını yalnız başka harflere taşır, toplamı değiştirmez. Bu oran bir dilin kesin imzası, güvenlik puanı veya anahtar tahmini değildir.",
      formula: "IC = Σᵢ fᵢ(fᵢ−1) / [N(N−1)]",
      formulaNote: "N≥2 için boyutsuz oran; N<2 için tanımsız. Büyük/küçük birlikte sayılır; boşluk, alfabe dışı simgeler ve NFC sonrası ayrı kalan birleştirici işaretli kümeler N'ye girmez.",
    },
    {
      heading: "Sonlu örnek ile dil modeli ayrı",
      body: "IC, eldeki metnin çift sayımından tam hesaplanır. Başka bir soru, bir kaynak modelinde bağımsız çekilen iki harfin aynı çıkma olasılığıdır: harf olasılıkları pᵢ ise bu Σpᵢ² olur. N≥2 uzunlukta bağımsız, aynı dağılımdan gelen bir örnekte IC'nin beklenen değeri de bu toplamdır. Gerçek dilde komşu harfler bağımsız değildir; kısa bir metinden hesaplanan sayıyı doğrudan bütün dilin sabit olasılığı sanmamalısın.",
      formula: "Pr(X = Y) = Σᵢ pᵢ²<br>E[IC] = Σᵢ pᵢ²  (bağımsız, aynı dağılımlı örnekte)",
      formulaNote: "Her sıralı farklı konum çifti için eşitlik göstergesinin beklentisi Σpᵢ²'dir; çiftler arasındaki bağımsızlık gerekmeden beklentinin doğrusallığı sonucu verir. Sayfa bir dil modeli üretmez.",
    },
  ],
  lab: {
    intro: "Üç sekme bağımsızdır ve her birinin sıfırlama düğmesi vardır. İlkinde alfabe, işlem ve Anahtar k; ikincide şifreli metin ve Beklenen parça; üçüncüde sayım grafiği ve tam tablo bulunur. Yazdıkça sonuç güncellenir. Sınır NFC sonrasında 500 kod noktasıdır; normalleştirme metni uzatıp sınırı aşarsa görünür hata verilir. Adetler tam sayı, IC kartları altı ondalığa yuvarlanır.",
    experiments: [
      {
        title: "Z'den sonra hangi harf gelir?",
        predict: "A–Z'de k=3 ile XYZ xyz nasıl dönüşür? Aynı k ile çözme, harf biçimini de geri getirir mi?",
        do: "Alfabeyi kaydır sekmesinde Kaydırmayı sıfırla. Varsayılan sonucu not et; Giriş metni alanına XYZ xyz yaz, anahtarı 3 bırak. Sonucu ters işlemden geçir düğmesine bas; eşleme tablosunu ve Hazırlanan metin ve harf izi bölümünü aç.",
        observe: "Varsayılan MERHABA ACELYA → PHUKDED DFHOBD, işlenen harf 13. Yeni giriş XYZ xyz → ABC abc, işlenen harf 6. Ters düğmesi XYZ xyz getirir; işlem Çöz −k olur ve haritada A→X görünür. X'in 23 indisine 3 eklemek 26≡0, yani A verir.",
        explain: "Alfabenin çevresinde tam tur atmak bir değişiklik yapmaz. Çözmede ileri eşleme resmi kullanılmaz; −3 gerçekten ters permütasyondur. Boşluk işlenmiş harf adedine katılmaz.",
      },
      {
        title: "Türkçe harfi kaydırmak ve silmek",
        predict: "I ve İ bir basamak kaydırılınca aynı harfe mi gider? Sadeleştirme açıkken k=0 bile bilgi kaybettirebilir mi?",
        do: "İlk sekmede I / İ deneyi düğmesine bas; sonra Sonucu ters işlemden geçir. Ardından Sadeleştirme deneyi düğmesini kullan ve hazırlanmış metne bak.",
        observe: "29 harfli alfabede k 1 ile Iı İi Şş Zz → İi Jj Tt Aa; 8 harf işlenir. Ters işlem ilk metni geri verir. Sadeleştirme k 0 örneğinde çıktı Ii Ii Cc Gg Oo Ss Uu olur. Ters işlem kartı Hazır metne eşit dese de özgün I/İ ayrımı artık yoktur.",
        explain: "Türkçe alfabe I/ı ile İ/i çiftlerini ayrı tutar. Sadeleştirme ise onları aynı hedefe yığar. Başarılı şifre çözümü, şifrelemeden önce kaybedilen bilgiyi geri getiremez; kartın eşitliği bu yüzden hazırlanmış metinle ilgilidir.",
      },
      {
        title: "26 anahtar, bazen tek farklı sonuç",
        predict: "ATTACK ipucu kaç adayı bırakır? Metin yalnız noktalama olursa 26 anahtarın çıktıları yine 26 farklı mesaj mı olur?",
        do: "Bütün anahtarlar sekmesinde Aramayı sıfırla. DWWDFN DW GDZQ ve ATTACK ipucuyla tabloyu oku. İpucunu IMPOSSIBLE yap; sonra Yalnız noktalama düğmesine bas.",
        observe: "İlk durumda 26 anahtar, 26 farklı çıktı, 1 eşleşme vardır: k 3 için ATTACK AT DAWN. IMPOSSIBLE ile eşleşme 0 olur. Yalnız noktalama örneğinde !? 123 değişmez; boş ipucu nedeniyle 26 eşleşme fakat 1 farklı sonuç görülür.",
        explain: "Anahtar sayısı ile belirli bir girdinin farklı çıktı sayısı ayrı niceliklerdir. İpucu bir alt dize aramasıdır; tek eşleşme ancak ipucunu doğru varsaydığımız ölçüde anlamlıdır. Alfabe harfi olmayan bir girdi kaydırmadan etkilenmez.",
      },
      {
        title: "Etiket değişsin, oran değişmesin",
        predict: "ANANAS BANANA'da iki farklı harf konumunun aynı harfi taşıma oranı nedir? k 3 yerine başka bir k seçmek bu oranı değiştirir mi?",
        do: "Kalan izi say sekmesinde Sayımı sıfırla. Giriş/çıkış tablosunu karşılaştır ve k kaydırıcısını değiştir. Sonra Tek harf, ardından Her harften bir düğmelerini dene.",
        observe: "Varsayılan N 12; A 6, N 4, B 1, S 1. k 3 çıktısı DQDQDV EDQDQD: D 6, Q 4, E 1, V 1. Her iki IC kartı 0,318182; durum 42/132 çift sayımını verir. Tek harf ile N 1 ve IC—; A–Z'de Her harften bir ile N 26 ve IC 0.",
        explain: "6×5+4×3=42 eş harfli sıralı çift ve 12×11=132 farklı sıralı çift vardır: 42/132=7/22. Harfleri yeniden adlandırmak eşit olan konum çiftlerini değiştirmez. N 1'de 0 değil tanımsız; 26 ayrı harfte ise hiç eş çift olmadığı için tam 0 elde edilir.",
      },
    ],
  },
  wow: [
    { title: "İki kilit, tek kaydırma", body: "A–Z'de önce k 9, sonra k 20 uygularsan toplam 29≡3 olur. Böylece 26×26=676 anahtar çifti yalnız 26 farklı birleşik dönüşüm üretir; her toplam kalanı için 26 çift vardır. İki kez Sezar uygulamak 676 farklı şifre yaratmaz." },
    { title: "Aynı şifre kendi tersidir", body: "A–Z'de k 13 için 13+13=26: aynı işlem iki kez uygulanınca hazırlanmış metin geri gelir. Türkçe 29 harfli alfabede 0 dışındaki hiçbir kaydırma bu özelliği taşımaz; 2k≡0 (mod 29) ancak k≡0 verir." },
    { title: "Harf adı olmadan da bir iz var", body: "IC'nin korunması yalnız kaydırmaya özgü değildir: aynı alfabe üzerinde herhangi bir birebir harf değiştirme fᵢ sayılarını yeniden sıralar, dolayısıyla IC'yi korur. Bu, şifreli metnin otomatik çözüldüğü anlamına gelmez; ölçülen bir özelliğin neden silinmediğini kanıtlar." },
  ],
  worked: {
    title: "Anahtarı bul, değişmezi hesapla",
    prompt: "A–Z ve 0 tabanlı indislerle, düz metindeki bir A'nın şifreli metinde D'ye karşılık geldiği biliniyor. Şifreli metin DQDQDV EDQDQD. Anahtarı, düz metni ve iki farklı konumdaki harflerin aynı olma oranını bul. Bütün indis, adet ve oranlar boyutsuzdur.",
    steps: [
      "A indisi 0, D indisi 3: k≡3−0≡3 (mod 26). Bilinen eşleşme bütün kaydırmayı belirler; diğer olasılıklar aynı kalan sınıfına iner.",
      "Her şifreli indisten 3 çıkar: D 3→A 0, Q 16→N 13, V 21→S 18, E 4→B 1. Boşluğu koru: ANANAS BANANA.",
      "A 6, N 4, B 1, S 1 olduğundan N=12. Aynı harfli sıralı farklı konum çifti 6×5+4×3+1×0+1×0=42; bütün farklı sıralı çiftler 12×11=132.",
      "IC=42/132=7/22≈0,318182. Şifreli metinde aynı adetler D, Q, E, V harflerine taşındığından aynı oran çıkar; sayım tablosu bunu doğrular.",
      "Anahtarın belirlenmesi A↔D bilgisinden geldi. IC bütün 26 kaydırmada aynı olduğundan yalnız IC'ye bakarak k 3 seçilemez.",
    ],
    result: "A’nın D’ye karşılık gelmesi üç harflik kaymayı belirler. Örnekte çözülen iki sözcük ANANAS ve BANANA’dır. İki ayrı konumu seçince harflerin aynı olma oranı 7/22’dir. Alfabeyi birlikte kaydırınca eşit harfler hâlâ birbirine eşit kalır. Bu yüzden aynı oranı bulmak tek başına hangi kaymanın kullanıldığını söylemez.",
  },
  misconceptions: [
    { myth: "Uzun mesaj daha çok olası Sezar anahtarı demektir.", truth: "Anahtar sayısı mesaj uzunluğuna değil seçilen alfabenin m boyuna bağlıdır. Uzunluk, adayları ayırt etmeye yarayan dilsel ipuçlarını artırabilir; 26 veya 29 kaydırma sınırını değiştirmez." },
    { myth: "Ters işlem başarılıysa özgün metindeki her ayrıntı korunmuştur.", truth: "Kart hazırlanmış NFC metniyle karşılaştırır. Kayıplı sadeleştirme I/İ gibi ayrımları önceden silebilir; tersinir şifreleme bu kaybı onarmaz." },
    { myth: "IC'nin yüksek olması güvenli şifre veya belirli bir dil demektir.", truth: "IC bu metindeki eş harfli konum çiftlerinin oranıdır. Örneğin en az iki A'dan oluşan bir metinde 1, her harfin bir kez kullanıldığı metinde 0'dır; bunlar güvenlik veya tek başına dil tanısı değildir." },
    { myth: "İpucuna uyan tek aday mutlaka gönderilen mesajdır.", truth: "Bu sonuç alfabe, Sezar modeli ve ipucunun doğruluğu varsayımlarına bağlıdır. Yanlış ipucu hiçbir aday bırakmayabilir; makul görünen bir alt dize de göndericinin niyetini kanıtlamaz." },
  ],
  glossary: [
    { term: "Düz metin", definition: "Şifreleme dönüşümüne girmeden önceki, bu sayfada seçili hazırlama işleminden geçmiş mesaj." },
    { term: "Şifreli metin", definition: "Anahtarlı dönüşümün ürettiği mesaj; görünüşünün yabancı olması tek başına güvenlik ölçüsü değildir." },
    { term: "Anahtar", definition: "Bu modelde bütün alfabe harflerine uygulanan ve mod m ile indirgenen kaydırma miktarı k." },
    { term: "Modüler eşlik", definition: "İki tamsayının farkı m'nin katıysa aynı kalan sınıfında olması; a≡b (mod m)." },
    { term: "Permütasyon", definition: "Bir kümenin elemanlarını birebir ve örten biçimde yeniden eşleyen dönüşüm." },
    { term: "Bilinen parça (crib)", definition: "Düz metinde bulunması beklenen harf dizisi; sayfadaki koşullu aday süzme ipucu." },
    { term: "Çakışma oranı (IC)", definition: "N≥2 alfabe harfinde iki farklı konum eşit olasılıkla seçildiğinde harflerin aynı çıkma oranı." },
    { term: "NFC", definition: "Unicode'un kanonik olarak eşdeğer yazımları ortak birleşik biçimde temsil eden normalleştirme biçimi." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "<strong>Ayrık Matematik</strong> ve <strong>Soyut Cebir</strong> derslerinde kaydırmaları Z/mZ toplamsal grubunun elemanları olarak inceleyebilirsin. Bileşke anahtarların toplamı, özdeşlik 0, ters anahtar−k'dir. Bir kaydırmayı kaç kez tekrarlayınca başlangıca dönersin? En küçük pozitif t için tk≡0 gerekir; sonuç m/OBEB(m, k)'dir. A–Z'de k 13 için 2, k 3 için 26 tekrar; Türkçe 29'da sıfır dışındaki bütün kaydırmalar için 29 tekrar gerekir. Bunlar arayüzün otomatik sayaçları değil, aynı dönüşümün cebirsel sonuçlarıdır.",
      "<strong>Olasılık</strong> ve <strong>Kriptografiye Giriş</strong> dersleri başka bir ayrım ekler: veriyi geri çevirebilmek ile düşmandan bilgi saklamak aynı özellik değildir. IC'nin türetilişi kombinatorik sayımı beklentiye bağlar; boşluklar, tekrar eden harf konumları ve anahtar ailesinin küçüklüğü ise dönüşümün bıraktığı bilgiyi gösterir. Modern şifrelerin güvenliği bu tarihsel kaydırmanın karmaşık görünmesine dayanmaz; açık saldırı modelleri ve çok daha güçlü yapılar gerektirir.",
    ],
    topics: ["Modüler aritmetik", "Sonlu gruplar ve eleman mertebesi", "Permütasyonlar", "Koşullu bilgi ve bilinen düz metin", "Beklentinin doğrusallığı", "Sonlu örnek istatistikleri"],
  },
  quiz: [
    { question: "A–Z'de önce k 9, sonra k 20 uygulanıyor. Birleşik dönüşüm hangisidir?", options: ["k 29 adlı 26 dışı yeni bir dönüşüm", "k 3", "k 11", "676 farklı dönüşümden herhangi biri"], answer: 1, explanation: "Kaydırmalar toplanır: 9+20=29≡3 (mod 26). Anahtar çiftlerinin sayısı ile farklı bileşkelerin sayısı aynı değildir." },
    { question: "Türkçe harfleri sadeleştir seçiliyken k 0, I ve İ'yi I yapıyor. Ters işlem neden ilk ayrımı geri getiremiyor?", options: ["Çünkü 0 geçersiz anahtardır", "Çünkü 29 asal değildir", "Çünkü hazırlama iki farklı girdiyi aynı çıktıya eşlemiştir", "Çünkü şifre çözme daima yaklaşık çalışır"], answer: 2, explanation: "Kayıp şifreleme aşamasında değil, çoktan-bire sadeleştirmede oluşur. Hazırlanmış metin tam geri gelebilir; hangi I'nın önceden İ olduğu artık belirlenemez." },
    { question: "A–Z'de iki harfli AA, AB ve tek harfli A için IC değerleri hangi sıradadır?", options: ["1, 0, tanımsız", "1, 0, 0", "½,½, 1", "Her üçünde 1/26"], answer: 0, explanation: "AA'da 2 eş sıralı çift/2 toplam çift=1; AB'de 0/2=0. Tek A'da farklı iki konum seçilemez, payda 0'dır. 1/26 ise eşit olasılıklı bağımsız 26 harf modelinin olasılığıdır; her metnin ölçülen IC'si değildir." },
  ],
  next: [
    { href: "enigma-makinesi.html", title: "Enigma Makinesi", why: "Sabit kaydırma yerine her harften önce değişen eşlemeyi ve aynı başlangıca dönerek çözmeyi incele." },
    { href: "mantik-kapilari.html", title: "Mantık Kapıları", why: "Tersinir bir harf eşlemesini, farklı girişleri aynı çıkışa götürebilen mantık işlemleriyle karşılaştır." },
    { href: "bilgi-kurami-ve-sikistirma.html", title: "Bilgi Kuramı ve Sıkıştırma: Entropi, Huffman, LZ ve Kanal Kapasitesi", why: "Harf sıklıklarının arkasındaki kuram: entropi, fazlalık ve bir metnin neden sıkıştırılabildiği; şifreyi ele veren de bu fazlalıktır." },
  ],
  sources: [
    { title: "Suetonius · Julius Caesar'ın Yaşamı, 56.6", url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html#56", note: "University of Chicago arşivindeki antik metnin Loeb çevirisi; özel yazışmalardaki alfabe kaydırmasına tanıklık. Modern 26 harfli alfabenin tarihsel kanıtı olarak kullanılmıyor." },
    { title: "Cornell CS2112 · Ciphers and Encryption, 2020", url: "https://www.cs.cornell.edu/courses/cs2112/2020fa/hw/a2/a2.pdf", note: "§4.1.1: kaydırma, özdeşlik ve tek bilinen eşlemeden anahtar. Deney sonuçları ayrıca sayfanın gerçek çekirdeğinden hesaplandı." },
    { title: "TÜBİTAK BİLGEM · Bilbul 2023 soruları", url: "https://en.bilgem.tubitak.gov.tr/wp-content/uploads/sites/8/teknofest-2023-bilgem-bilbul-sorular.pdf", note: "PDF s.8, Gün 2 Soru 1: Türkçe 29 harfin mod 29 indisleri; doğru/yanlış sorularındaki diğer önermeler kaynak bilgi diye aktarılmadı." },
    { title: "MDN · String.prototype.normalize", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize", note: "NFC ve kanonik Unicode eşdeğerliği; normalleştirme ile kayıplı harf sadeleştirme farklı işlemlerdir." },
  ],
  revision: "Aralık 2026",
};
