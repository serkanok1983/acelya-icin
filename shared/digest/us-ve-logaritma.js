window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["us-ve-logaritma"] = {
  "predict": "Başlangıcı seçtin. Beşinci katlamanın sonunda kaç katman olacak? 32 katmanı ilk kez kaçıncı katlamada göreceksin?",
  "transfer": {
    "prompt": "Bir çizim dosyası 3 MB. Her yeni sürümde boyutu iki katına çıkıyor. İlk kez hangi güncellemede 100 MB sınırını aşarsın? Dosya tam 100 MB olur mu?",
    "answer": "100 ÷ 3, 32 ile 64 arasındadır. Dolayısıyla log₂(100/3) de 5 ile 6 arasında. Beş güncellemede 96 MB, altıncıda 192 MB olur. Boyut 100 MB’a hiç eşit olmadan sınırı aşar."
  },
  "slug": "us-ve-logaritma",
  "title": "Üs ve Logaritma: Çarparak Büyümenin Dili",
  "field": "Matematik",
  "level": "Lise",
  "minutes": 40,
  "tagline": "Bir kâğıdın kenarında 32 katman saydın. Başta bir yerine iki yaprak olsaydı kâğıdı kaç kez katlaman gerekirdi?",
  "hook": "32 katman saydın. Kâğıt kaç kez katlandı? Kapalı bir kâğıt paketine yandan bakıyorsun. Kenarında tam 32 katman var. Arkadaşın beş katlama yaptığını söylüyor. Oysa sen dört katlamada aynı sayıya ulaştın. İkiniz de doğru saymış olabilir misiniz?",
  "bigIdea": "İlk katlama bir yaprağı iki katman yapar. Bir daha katladığında iki katman da ikiye katlanır. <strong>Her adımda o anki sayıyı ikiyle çarpıyorsun.</strong> Bu yüzden kaç kez katladığını anlamak için en başta kaç yaprak olduğunu bilmelisin.",
  "story": [
    "1614'te İskoç matematikçi John Napier, <em>Mirifici logarithmorum canonis descriptio</em> adlı kitabını yayımladı. Fikri hesapçının işini kökten değiştirdi: uzun çarpma ve bölmeler, tablodan okunan logaritmaların toplanıp çıkarılmasına indirgenebiliyordu. Kitap iki yıl sonra Edward Wright'ın çevirisiyle İngilizceye de geçti.",
    "İngiliz matematikçi Henry Briggs Mart 1615'te bir dostuna yazdığı mektupta Napier'in logaritmalarının kafasını meşgul ettiğini anlatıyordu; aynı yaz Edinburgh'a gidip Napier'le bir ay geçirdi. Briggs 10 tabanını daha önce mektupla önermişti; görüşmede Napier de 10 tabanlı ve log 1 = 0 olan tabloları savundu. Tabloları hazırlamak Briggs'e düştü. Okulda “log” diye yazılan <strong>bayağı logaritma</strong> bu görüşmenin mirasıdır. Elektronik hesap makinelerinden önce uzun hesaplar böyle tablolarla yapılırdı.",
    "e sayısının hikâyesi faizle başlar. 1683'te Jacob Bernoulli sürekli bileşik faizi incelerken (1 + 1/n)<sup>n</sup>'in n büyüdükçe nereye gittiğini sordu ve sınırın 2 ile 3 arasında olduğunu gösterdi; bir sayının bir sınır süreciyle tanımlandığı ilk örneklerden biridir. e harfi ilk kez Euler'in 1731'de Goldbach'a yazdığı bir mektupta görünür. Euler 1748'de <em>Introductio in analysin infinitorum</em>'da e'yi hem bu sınırla hem 1 + 1/1! + 1/2! + … serisiyle anlattı ve 18 ondalık basamağını verdi."
  ],
  "core": [
    {
      "heading": "Üs, çarpanları sayar",
      "body": "Bir yaprakla başlarsan sayılar 1, 2, 4, 8 diye gider. Son sayıyı 2 × 2 × 2 yerine 2³ diye yazabilirsin. 2’ye taban, kaç tane 2 çarptığını gösteren 3’e üs denir. Kâğıdı açarken her adımda ikiye bölersin.",
      "more": "Sıfır ve negatif üsler nereden gelir?",
      "further": [
        "Bir katlamayı geri aldığında 2¹ = 2’den 2⁰ = 1’e dönersin. Aynı bölmeyi sayılarla sürdürürsen 2⁻¹ = 1/2, 2⁻² = 1/4 olur. Kâğıdı artık açamazsın ama örüntü sürer.",
        "Arka arkaya üç ve iki katlama yapmak beş katlamaya eşdeğer. Aynı tabanlı kuvvetleri çarparken üsleri bunun için toplarsın."
      ],
      "formula": "a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup><br>a<sup>0</sup> = 1, a<sup>−n</sup> = 1/a<sup>n</sup>",
      "formulaNote": "Burada a sıfırdan farklı, m ve n tam sayı.",
      "advancedFormula": true
    },
    {
      "heading": "Logaritma ile geriye git",
      "body": "2 yaprakla başlayıp 16 katmana geldin. Başlangıcın 16 ÷ 2 = 8 katına çıktın. 2’yi kaç kez çarparsan 8 elde edersin? Üç kez. Bu soruyu log₂ 8, yanıtı log₂ 8 = 3 diye yazarsın.",
      "more": "Logaritma çarpmayı nasıl toplamaya çevirir?",
      "further": [
        "Önce 4 katına, sonra 8 katına çıkarsan toplamda 32 katına ulaşırsın. 4 = 2², 8 = 2³. O hâlde log₂(4 × 8) = 2 + 3 = 5.",
        "Bir büyüklük her adımda b ile çarpıldığında, başlangıç A ve sonuç B ise bⁿ = B/A olur. Dolayısıyla n = log<sub>b</sub>(B/A). Gerçek sayılarda taban pozitif ve 1’den farklı olmalı. Logaritmanın içi de pozitif olmalı."
      ],
      "formula": "log<sub>b</sub>(xy) = log<sub>b</sub> x + log<sub>b</sub> y<br>log<sub>b</sub>(x<sup>k</sup>) = k · log<sub>b</sub> x<br>log<sub>b</sub> x = ln x / ln b",
      "formulaNote": "x ve y pozitiftir. Son satırda ln, e tabanındaki logaritmayı gösterir.",
      "advancedFormula": true
    },
    {
      "heading": "İki adım arasında kalırsan",
      "body": "2⁴ = 16 ve 2⁵ = 32. Bu yüzden log₂ 24, 4 ile 5 arasındadır. Bir paketi ortadan tam katlayarak 16’dan 24’e geçemezsin. Hedefe tam varmakla onu ilk kez aşmak ayrı sorulardır.",
      "more": "Kesirli adım ne anlama gelir?",
      "further": [
        "Miktarın sürekli değiştiğini düşün. Üstel büyümede eşit zaman aralıkları eşit çarpanlar getirir. Bir saatte dört katına çıkıyorsan yarım saatin çarpanı 2 olmalı. İki yarım saatte 2 × 2 = 4 olur.",
        "Aynı düşünceyle a pozitifken a<sup>1/2</sup> = √a alırız. Bu üs iki defa kullanıldığında a elde edilir. Örneğin 16<sup>3/2</sup> = 4³ = 64."
      ],
      "formula": "a<sup>p/q</sup> = (<sup>q</sup>√a)<sup>p</sup>",
      "formulaNote": "p tam sayı, q pozitif tam sayı, a pozitiftir.",
      "advancedFormula": true
    },
    {
      "heading": "Hep aynı oran, değişen artış",
      "body": "100’ün yüzde 10’u 10 eder. Sayı 110 olduğunda aynı oran bu kez 11 ekler. Böylece 121’e ulaşırsın. Her adımda 10 ekleseydin 120’de kalırdın. Sabit oranın çarpanı burada 1,10’dur.",
      "more": "İkiye katlanma ve yarılanma sürelerini bul",
      "further": [
        "%10 artışla 100’den 200’e ve 200’den 400’e çıkmak aynı oranda büyümeyi gerektirir. Sürekli üstel modelde her ikisi de yaklaşık 7,27 adım sürer. Yalnız tam adımları sayarsan ilk kez sekizinci adımda 200’ü geçersin.",
        "%20 azalışta çarpan 0,8’dir. Yarılanma süresi log<sub>0,8</sub>(1/2) ≈ 3,11 adım olur. 100’den başlarsan üçüncü adımda 51,2, dördüncüde 40,96 kalır."
      ],
      "formula": "T = ln 2 / ln(1 + r)",
      "formulaNote": "Pozitif büyüme oranı r için ikiye katlanma süresi. Küçük yüzdelerde 70’i yüzde değerine bölerek kestirebilirsin. %7 için 70 ÷ 7 = 10, tam hesap yaklaşık 10,24 adım verir.",
      "advancedFormula": true
    },
    {
      "heading": "Eşit aralık, eşit çarpan",
      "body": "Bir cetvelde 1, 10, 100 ve 1000 işaretleri eşit aralıklı. Her aralıkta on katına çıktığın için 10 tabanındaki logaritma sırayla 0, 1, 2 ve 3 olur. Böyle bir eksende aynı oranda büyüme düz bir çizgi çizer.",
      "more": "Doğrunun eğiminden büyüme çarpanını oku",
      "further": [
        "y = A · b<sup>x</sup> için log₁₀ y = log₁₀ A + x · log₁₀ b. Bu doğrunun eğimi 0,301 ise b = 10<sup>0,301</sup> ≈ 2 olur. A ve b burada pozitiftir.",
        "Sürekli değişim için özel bir taban olan e ≈ 2,71828’i de kullanabilirsin. Bir birimin artışını n eşit döneme bölüp her dönemde o anki miktarın 1/n kadarını ekle. Dönem sayısı arttıkça (1 + 1/n)ⁿ, e’ye yaklaşır. eˣ eğrisinin her noktadaki eğimi o noktadaki yüksekliğine eşittir.",
        "Örneğin aylık çarpan 1,01 ise 120 dönemde 10 000 birim yaklaşık 33 003,87 birim olur. Aynı başlangıca sürekli büyüme modeliyle 10 000 · e<sup>1,2</sup> uyguladığında yaklaşık 33 201,17 elde edersin. Fark 197,30 birimdir."
      ],
      "formula": "e = lim<sub>n→∞</sub> (1 + 1/n)<sup>n</sup><br>(b<sup>x</sup>)′ = ln b · b<sup>x</sup>",
      "formulaNote": "Doğal logaritma ln, e tabanındaki üstel fonksiyonun tersidir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Baskıda her turda aynı çarpanı kullandın. Deneylerde önce aynı miktarı ekleyerek aradaki farkı gör. Ardından logaritmayı ters işlem olarak kullanıp tahminini denetle.",
    "experiments": [
      {
        "id": "deney-toplamak-mi-carpmak-mi",
        "title": "Hangi artış öne geçer?",
        "predict": "100’den başlayan iki sayının birine her adımda 10, ötekine o anki değerinin %10’u ekleniyor. Ne zaman ayrılırlar? İkinci kez ikiye katlanmak daha uzun sürer mi?",
        "do": "Üstel büyüme deneyinde “%10 ve +10” ayarını seç. Otuzuncu adımı ve iki katlanma süresini karşılaştır. Ardından “%5 ve +20” ayarını dene.",
        "observe": "İlk adımda ikisi de 110. İkincide 120 ve 121 oluyor. Otuzuncu adımda 400 ve yaklaşık 1744,94 bulursun. %5 ve +20 ayarında üstel artış ilk kez 49. adımda öne geçiyor.",
        "explain": "Sabit artışla 100’den 200’e çıkmak 10 adım, 200’den 400’e çıkmak 20 adım sürer. %10’luk üstel modelde ise iki aralığın da çarpanı 2 olduğundan süreler yaklaşık 7,27’şer adımdır."
      },
      {
        "id": "deney-e-ye-yaklasmak-ve-bilgisayarin-siniri",
        "title": "Küçük artışları bilgisayar ayırt edebilir mi?",
        "predict": "Bir birimi n dönemde, her defasında 1/n oranında artırıyorsun. n çok büyüdüğünde sonuç da sınırsız büyüyecek mi?",
        "do": "e sayısı ve ln deneyinde önce n = 12’yi, ardından n = 10¹⁵’i seç. Doğrudan hesap ile hassas hesabı karşılaştır. Tabloda n = 10¹⁶ satırını bul.",
        "observe": "On iki dönemde sonuç yaklaşık 2,613. Dönem sayısı 10¹⁵ olunca iki hesap yaklaşık 2,718 ve 3,035 veriyor. 10¹⁶ için doğrudan hesap 1’de kalıyor.",
        "explain": "Gerçek değer e’ye alttan yaklaşır. Çok küçük artışlar 1’e eklenirken yuvarlanabilir. Bu hatayı n’inci kuvvet büyütür. Daha hassas hesap, 1/n değerini önce 1’e eklemeden doğrudan ln(1 + 1/n) hesaplayan özel bir işlev kullanır."
      },
      {
        "id": "deney-yabanci-kok-cozumu-denetlemek",
        "title": "İki kökten hangisi geçerli?",
        "predict": "10 tabanında log x + log(x − 3) = 1 eşitliğini tek logaritmayla yazınca iki kök bulursan her ikisi de işe yarar mı?",
        "do": "Logaritma deneyinde iki logaritmanın toplandığı denklemi seç. Tabanı 10, p’yi −3 ve sağ tarafı 1 yap. Sonra sağ tarafı 2’ye çıkar.",
        "observe": "İlk durumda x² − 3x − 10 = 0 denklemi −2 ve 5 verir. Sağ tarafı 2 yapınca x² − 3x − 100 = 0 denklemi yaklaşık −8,61 ve 11,61 verir.",
        "explain": "İlk denklemde hem x hem de x − 3 pozitif olmalı. İki negatif çarpanın çarpımı pozitif olsa bile tek tek logaritmalarını alamazsın. x &gt; 3 koşulunu her durumda koruduğunda yalnız büyük kök kalır."
      },
      {
        "id": "deney-hangi-eksen-egriyi-duzeltir",
        "title": "Hangi eksende bir doğru görürsün?",
        "predict": "y = 3 · 1,5<sup>x</sup> verisinde dikey ekseni logaritmik seçmek mi, iki ekseni de logaritmik seçmek mi noktaları doğruya yaklaştırır?",
        "do": "Logaritmik ölçekte üstel veriyi, yüzde 10 gürültüyü ve 1 numaralı tohumu seç. Üç eksen düzenini karşılaştır. Sonra kuvvet yasasını seçip gürültüyü kaldır.",
        "observe": "Üstel veride doğruya uyum ölçüsü R², doğrusal eksenlerde 0,6377, yalnız y logaritmikken 0,9971 ve iki eksen de logaritmikken 0,8688. Gürültüsüz kuvvet yasasında iki logaritmik eksen tam uyum veriyor.",
        "explain": "Üstel veride log y, x’e göre doğrusaldır. Burada eğim 0,1737 çıkınca büyüme çarpanı yaklaşık 10<sup>0,1737</sup> = 1,492 olur. Kuvvet yasasında ise log y, log x’e göre doğrusaldır. Gürültülü veride iyi uyum tek başına bir yasayı kanıtlamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "İki birim deprem, bin kat enerji",
      "body": "Moment büyüklüğü ölçeği logaritmiktir: büyüklükteki 1 birimlik artış yaklaşık 10<sup>1,5</sup> ≈ 32 kat, 2 birimlik artış 10<sup>3</sup> = 1000 kat enerji demektir. Sayfanın 05 sekmesinde Deprem seçip A = 5,0, B = 7,0 yapınca genlik oranı 100, enerji oranı 1000 çıkar. Ölçeği 1979'da Thomas Hanks ve Hiroo Kanamori tanımladı."
    },
    {
      "title": "Euler e'yi 18 basamak verdi, nasıl bulduğunu söylemedi",
      "body": "Euler 1748'de <em>Introductio</em>'da e'yi 18 ondalık basamağıyla yazdı ama hesabını açıklamadı. 1854'te William Shanks e'yi çok daha uzun hesapladı; Glaisher ilk 137 basamağın doğru olduğunu gösterdi ama sonrasında bir hata buldu. Shanks düzeltince e 205 basamağa ulaştı. Bugün sayfadaki (1 + 1/n)<sup>n</sup> tablosu ise 10¹⁶'da bilgisayarın kendi sınırına çarpar."
    },
    {
      "title": "Logaritmayı kare alarak hesaplamak",
      "body": "Hesap makinesi olmadan log<sub>2</sub> 10 bulunabilir: 10'u 2'ye üç kez bölersin (10 → 5 → 2,5 → 1,25), tam kısım 3. Kalanın karesini alırsın; kare 2'yi aşarsa sıradaki ikili basamak 1'dir. Her kare alma bir basamak verir. 04 sekmesi bu yolla 3,3219280 bulur; taban değiştirme formülü 3,321928095 der."
    }
  ],
  "worked": {
    "title": "İki paketin sırrı",
    "prompt": "Biri tek yapraktan, diğeri üst üste duran iki yapraktan katlanan iki paket var. Her ikisinde de 32 katman saydın. Kaç katlama yapıldığını paketi açmadan bulabilir misin?",
    "steps": [
      "Tek yaprak için son sayıyı başlangıca böl. 32 ÷ 1 = 32. İkiye bölerek geri git. 32 → 16 → 8 → 4 → 2 → 1 yolunda beş ok var.",
      "İki yaprak için önce 32 ÷ 2 = 16 bulursun. 16 = 2⁴ olduğundan log₂ 16 = 4. Dört katlama yeter.",
      "İleri yönde denetle. 1 × 2⁵ = 32 ve 2 × 2⁴ = 32. İkinci paketin başlangıcı birincinin ilk katlamasına denk geliyor."
    ],
    "result": "Başlangıçtaki yaprak sayısını ikiye çıkarmak, aynı hedef için gereken katlama sayısını bir azaltır."
  },
  "misconceptions": [
    {
      "myth": "log(a + b) = log a + log b.",
      "truth": "Logaritma çarpımı toplama çevirir, toplamı değil: log(a·b) = log a + log b. Örnek: log(10 + 10) = log 20 ≈ 1,301, ama log 10 + log 10 = 2 = log 100. Toplamın logaritması için genel bir kural yoktur."
    },
    {
      "myth": "Negatif üs sonucu negatif yapar: 2⁻³ = −8.",
      "truth": "Negatif üs “ters çevir” demektir: 2<sup>−3</sup> = 1/2<sup>3</sup> = 1/8 = 0,125. Üs merdiveninde her basamak aşağısı 2'ye bölmektir; 1'den sonra 1/2, 1/4, 1/8 gelir, sayı hiçbir zaman sıfırın altına inmez."
    },
    {
      "myth": "Önce %10 artıp sonra %10 azalan bir şey başladığı yere döner.",
      "truth": "Yüzdeler toplanmaz, çarpılır: 1,10·0,90 = 0,99, yani %1 kayıp vardır. Aynı nedenle her yıl %12 büyüyen bir şey 10 yılda %120 değil, yaklaşık %211 büyür (1,12<sup>10</sup> ≈ 3,106)."
    },
    {
      "myth": "İkinci dereceden denklemin iki kökü varsa logaritmik denklemin de iki çözümü vardır.",
      "truth": "Logaritma yalnız pozitif sayılar için tanımlıdır. log x + log(x − 3) = 1 çözülürken çıkan x = −2, yeni denklemi sağlasa da log(−2) tanımsız olduğu için atılır; tek çözüm x = 5'tir. Her kök özgün denklemde denetlenmeli."
    }
  ],
  "glossary": [
    {
      "term": "Taban ve üs (kuvvet)",
      "definition": "a<sup>n</sup> ifadesinde a tabandır, n üstür; pozitif tamsayı n için a'nın n kez kendisiyle çarpımı anlamına gelir."
    },
    {
      "term": "Kesirli üs",
      "definition": "a &gt; 0 için a<sup>p/q</sup>, a'nın q. dereceden kökünün p. kuvvetidir; (a<sup>1/q</sup>)<sup>q</sup> = a olsun diye böyle tanımlanır."
    },
    {
      "term": "Üstel fonksiyon",
      "definition": "b &gt; 0, b ≠ 1 olmak üzere f(x) = b<sup>x</sup>; her eşit adımda aynı oranla çarpılan nicelikleri anlatır."
    },
    {
      "term": "Logaritma",
      "definition": "log<sub>b</sub> x, b'nin x'i veren kuvvetidir: log<sub>b</sub> x = y ancak ve ancak b<sup>y</sup> = x; yalnız x &gt; 0 için tanımlıdır."
    },
    {
      "term": "e ve doğal logaritma (ln)",
      "definition": "e = 2,718281828…, (1 + 1/n)<sup>n</sup>'in sınırıdır; tabanı e olan logaritmaya doğal logaritma denir ve ln diye yazılır."
    },
    {
      "term": "İkiye katlanma süresi",
      "definition": "Üstel büyüyen bir niceliğin iki katına çıkması için geçen süre; büyüme oranı sabitse başlangıçtan bağımsızdır: T = ln 2 / ln(1 + r)."
    },
    {
      "term": "Logaritmik ölçek",
      "definition": "Eşit aralıkların eşit oranlara karşılık geldiği ölçek; pH, desibel ve deprem büyüklüğü böyledir."
    },
    {
      "term": "Yabancı kök",
      "definition": "Denklemi dönüştürürken ortaya çıkan, ama özgün denklemi sağlamayan ya da onun tanım kümesinde olmayan kök."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfa Uygulamalı Matematik önşart dizisinin “Sayılar ve işlemler” basamağını kapatır. Dizide sırada geometri ve fonksiyonlar basamakları var; logaritmanın üstelin tersi olması orada ters fonksiyon fikriyle genelleşir. Analiz basamağı <a href=\"limit-ve-sureklilik.html\">Limit ve Süreklilik</a> ile açılır: (1 + 1/n)<sup>n</sup> → e orada limitin ilk büyük örneği olarak yeniden karşına çıkacak. Ardından türev, e<sup>x</sup>'in türevinin kendisi, ln x'inkinin 1/x olduğunu kesinleştirir; 03 sekmesindeki teğet deneyi bunun sayısal hâlidir.",
      "Lisansta üstel ve logaritma her yerdedir: Matematik I (Kalkülüs) derslerinde ∫(1/x)dx = ln|x| ve Taylor serisi e<sup>x</sup> = 1 + x + x²/2! + …; Diferansiyel Denklemler'de “değişim hızı miktarla orantılı” denkleminin çözümü olarak büyüme, soğuma ve bozunma; Olasılık ve İstatistik'te normal dağılım ve logaritmik dönüşümler; Algoritmalar dersinde log n adımda biten ikili arama; Genel Kimya'da pH ve tepkime hızları; yer biliminde deprem büyüklüğü. Bu derslerde artık kuralların kendisi değil, onları hızlı ve hatasız kullanmak beklenir."
    ],
    "topics": [
      "Limit ve süreklilik",
      "Türev ve e<sup>x</sup>",
      "Taylor serisi",
      "Birinci mertebe diferansiyel denklemler",
      "Yarı-log ve log-log veri çözümlemesi",
      "Algoritma karmaşıklığı (log n)"
    ]
  },
  "quiz": [
    {
      "question": "Bir sayıyı her turda iki katına çıkarıyorsun. 6 ile başlayınca ilk kez kaç tur sonra 48’i aşarsın?",
      "options": [
        "2 tur",
        "3 tur",
        "4 tur",
        "8 tur"
      ],
      "answer": 2,
      "explanation": "6’dan sonra 12, 24 ve 48 gelir. Üçüncü turda hedefe eşitsin. Aşmak için bir tur daha gerekir ve 96’ya ulaşırsın."
    },
    {
      "question": "Bir miktar her yıl %7 büyüyor. 70 kuralıyla 30 yıl sonra yaklaşık kaç katına çıkar?",
      "options": [
        "2,1 katına",
        "3,1 katına",
        "8 katına",
        "30 katına"
      ],
      "answer": 2,
      "explanation": "70 ÷ 7 = 10 yılda bir yaklaşık iki katına çıkar. Üç katlanmada 2³ = 8 olur. Kesin çarpan 1,07³⁰ ≈ 7,61’dir."
    },
    {
      "question": "Yatay eksende x, düşeyde log₁₀ y var. Doğrunun eğimi 0,301 ise x bir birim artınca y nasıl değişir?",
      "options": [
        "0,301 artar.",
        "Yaklaşık iki katına çıkar.",
        "On katına çıkar.",
        "Yarıya iner."
      ],
      "answer": 1,
      "explanation": "Logaritma 0,301 artınca y’nin çarpanı 10<sup>0,301</sup> ≈ 2 olur. Logaritmik eksende eşit ilerlemeler eşit çarpanlara karşılık gelir."
    }
  ],
  "next": [
    {
      "href": "turev.html",
      "title": "Türev: Kesenden Teğete (Limit Laboratuvarı)",
      "why": "eˣ eğrisinde kesenin teğete yaklaşmasını izle. Teğetin eğimi ile eğrinin yüksekliğini karşılaştır."
    },
    {
      "href": "taylor-serisi.html",
      "title": "Taylor Serisi: Fonksiyonları Polinomlarla Yakalamak",
      "why": "e<sup>x</sup> = 1 + x + x²/2! + … serisi ve ln(1 + x) ≈ x yaklaşımının, yani 70 kuralının arkasındaki fikrin nereden geldiği."
    },
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma: Rastlantıdan Doğan Yasa",
      "why": "Yarılanma süresinin gerçek bir uygulaması: rastgele bozunan çekirdeklerden üstel azalma yasasının nasıl doğduğu."
    },
    {
      "href": "fonksiyon-grafigi.html",
      "title": "Fonksiyon Grafikleri: Dönüşüm, Aile ve Ters",
      "why": "Üstel fonksiyonla logaritmanın ayna ilişkisini başka fonksiyon çiftlerinde ara."
    }
  ],
  "sources": [
    {
      "title": "MacTutor History of Mathematics: The number e",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/e/",
      "note": "Bernoulli'nin 1683 faiz problemi, Euler'in 1731 mektubu ve 1748 Introductio'su, e'nin basamaklarının hesap tarihi."
    },
    {
      "title": "MacTutor History of Mathematics: John Napier",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Napier/",
      "note": "Napier'in 1614 tarihli logaritma kitabı ve Briggs'in 1615 ziyaretinde 10 tabanlı tablolar üzerine anlaşma."
    },
    {
      "title": "Wikipedia: Moment magnitude scale",
      "url": "https://en.wikipedia.org/wiki/Moment_magnitude_scale",
      "note": "Hanks ve Kanamori'nin 1979 tanımı; bir birimde yaklaşık 32, iki birimde 1000 kat enerji."
    },
    {
      "title": "OpenStax: College Algebra 2e",
      "url": "https://openstax.org/details/books/college-algebra-2e",
      "note": "Üniversite öncesi cebir için açık lisanslı ders kitabı; konuyu alıştırmalarla tekrar etmek isteyene genel başvuru."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "32 katman saydın. Kâğıt kaç kez katlandı?",
    "intro": "Kapalı bir kâğıt paketine yandan bakıyorsun. Kenarında tam 32 katman var. Arkadaşın beş katlama yaptığını söylüyor. Oysa sen dört katlamada aynı sayıya ulaştın. İkiniz de doğru saymış olabilir misiniz?",
    "lens": "Her katlamada paketin sağ yarısı sola kapanıyor. Bir yaprakla başla. Sonra iki yaprağı birlikte katla. 32 sayısının hangi satırda belirdiğine dikkat et.",
    "practice": "Katlama sayısından baskı sayısına",
    "takeaway": "32 katmanı tek yaprakla beş, iki yaprakla dört katlamada elde edersin. Önce son sayıyı başlangıca böl. Üs kaç adım attığını, taban her adımda kaçla çarptığını söyler. Bu oranı ve tabanı biliyorsan logaritma ile geriye gidebilirsin."
  },
  "moments": {
    "Bir yaprak": {
      "at": 560,
      "question": "Üçüncü katlamada 8 katman oluştu. Bir sonraki katlama kaç yeni katman ekler?",
      "description": "Paketin sağ yarısında da 8 katman var. Kapanınca soldaki 8 katmanın üzerine 8 tane daha gelir."
    },
    "İki yaprak üst üste": {
      "at": 750,
      "question": "32 katmana şimdiden ulaştın. Neden dört katlama yetti?",
      "description": "İlk satırda 2 yaprak vardı. 32 ÷ 2 = 16 ve 16 = 2⁴. Paketin kalınlığı başlangıca göre 16 katına çıktı."
    }
  }
};
