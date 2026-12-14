window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mukavemet"] = {
  "predict": "Tam yükte turkuaz nokta kaç birim aşağı iner? Aynı yükte öteki cetvelin ucuyla arasında kaç birim kalır?",
  "transfer": {
    "prompt": "Aynı malzemeden iki cetvelin uzunlukları eşit. Birinin genişliği ötekinin dörtte biri, yüksekliği iki katı. Uçlarına aynı yük asılırsa dar cetvel daha mı çok eğilir?",
    "answer": "Dar cetvelin alanı ötekinin yarısı. Fakat alanın ikinci momenti genişlikle ve yüksekliğin küpüyle orantılı. Oran (1/4) × 2³ = 2. Küçük eğilme modelinde dar olanın ucu yarı yarıya daha az iner."
  },
  "slug": "mukavemet",
  "title": "Mukavemet: Kuvvetten Şekil Değiştirmeye",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir cetveli yan çevir. Aynı yükle ucu bu kez dört kat aşağı inebilir. Kesitte malzemenin nerede toplandığına bakarak farkı açıkla.",
  "hook": "Masadan dışarı uzanan iki cetvelin boyu, kesit alanı ve malzemesi aynı. Birini uzun kenarı dik duracak biçimde tutturdun. İkisine de eşit yük astığında hangisinin ucu masaya daha yakın kalır?",
  "bigIdea": "Bir malzemenin miktarı kadar kesitin neresinde bulunduğu da önemlidir. Eğilmede orta çizgiden uzaktaki malzeme rijitliğe daha çok katkı yapar. Bir kesiti çeyrek tur döndürdüğünde alan sabit kalır ama eğilmeye karşı direnci değişir.",
  "story": [
    "Bir cetvelin ucuna nokta koy, yanına da düşey bir ölçek çiz. İlk denemede cetveli yatır. İkincide kenarı üzerine çevir. İki denemede de aynı noktaya aynı kuvveti uyguluyorsun. Hareketin farkını görmek için esneyen ucun yanında, sabit uca yakın bölgeyi de gözle.",
    "Cetveli uzunluğu boyunca üst üste dizilmiş ince şeritler gibi hayal et. Eğildiğinde bazı şeritler uzarken ötekiler kısalır. Arada, boyu değişmeyen bir katman bulunur. Bu katmanın kesitteki izine <strong>nötr eksen</strong> denir. Ondan uzaklaştıkça aynı eğrilik için gereken uzama veya kısalma büyür.",
    "Uzaktaki bir şerit hem daha çok gerilir hem de daha uzun bir moment koluyla etki eder. Uzaklığın iki kez hesaba girmesi bu yüzden. Soldaki dikdörtgenin alanını koruyup yüksekliğini iki katına çıkarınca her şeridin orta çizgiye uzaklığı da iki katına çıkar. O şeridin eğilme rijitliğine katkısını kaçla çarparsın?",
    "Animasyonda cetveli tek ucundan sabitledin. Atölyede ise iki mesnet arasındaki kirişi inceleyeceksin. En büyük düşüşü artık serbest uçta arayamazsın. Destekler değiştiği hâlde cetveli döndürürken bulduğun oranı kullanıp kullanamayacağını sınayabilirsin."
  ],
  "core": [
    {
      "heading": "Bir metre başına uzama",
      "body": "Bir metrelik çubuğun 0,25 mm uzadığını düşün. Her milimetreye düşen pay 0,25 / 1.000 = 0,00025. Bu boyutsuz orana <strong>birim uzama</strong> denir. Kuvveti ilk alana bölünce de normal gerilmeyi bulursun. Doğrusal elastik bölgede bu iki büyüklük arasındaki oran Young modülüdür.",
      "formula": "σ = N/A; ε = ΔL/L<br>σ = Eε ⇒ ΔL = NL/(EA)<br>1 µε = 10⁻⁶; 1 MPa = 1 N/mm²",
      "formulaNote": "Sabit kesit, küçük şekil değiştirme ve uç etkilerinden uzak eksenel yükleme; basınçtaki yanal kararlılık bu bağıntıdan çıkmaz."
    },
    {
      "heading": "Kuvveti yavaşça artırırsan",
      "body": "Kuvvet sıfırdan başlayıp son değerine doğrusal olarak büyüyor. Bu yüzden kuvvetin uzama boyunca ortalaması son değerin yarısıdır. Grafikteki üçgenin alanı, çubuğa aktardığın enerjiyi verir. Modelde çubuğu elastik sınırlar içinde boşaltırsan bu enerji geri alınabilir.",
      "formula": "F(u) = (EA/L)u<br>U = ∫₀<sup>ΔL</sup> F(u)du = ½NΔL = N²L/(2EA)",
      "formulaNote": "Seçilen doğrusal sınırın ötesindeki U yalnız formülün uzantısıdır; plastik iş, hasar veya gerçek kopma enerjisi hesaplanmaz."
    },
    {
      "heading": "Orta çizgiden iki kat uzaklaş",
      "body": "Kesitte küçük bir alan parçası seç. Alanın ikinci momentine katkısı dA ile orta çizgiye uzaklığının karesinin çarpımıdır. Genişliği b, yüksekliği h olan dikdörtgende bütün parçaları topladığında I = bh³/12 bulursun. Cetveli dik konumdan yatık konuma çevirince genişlik iki katına çıkar, yükseklik yarıya iner. I için oran 2 × (1/2)³ = 1/4. Dış lifteki gerilmeyi belirleyen W = 2I/h içinse oran 1/2 olur.",
      "formula": "I = b∫<sub>−h/2</sub><sup>h/2</sup> y²dy = bh³/12<br>σ(y) = −My/I<br>W = I/(h/2); |σ|<sub>maks</sub> = M<sub>maks</sub>/W",
      "formulaNote": "I birimi m⁴, W birimi m³; N·m/m³ = Pa. Kirişi çevirmek I ve W'yi farklı oranlarda değiştirir."
    },
    {
      "heading": "Önce mesnetleri bul",
      "body": "Tek ucu sabit cetvelde uç kuvveti P, boy L olsun. Eğilme momentinin büyüklüğü sabit uçtan x uzaklıkta P(L − x) olur. Sabit uçta hem düşüş hem eğim sıfırdır. İki kez integral alınca uçta PL³/(3EI) bulursun. Atölyedeki iki mesnetli kirişte ise uçlar dönebilir ve yalnız düşüşleri sıfırdır. Ortadaki kuvvetin iki yanındaki kesme kuvvetini ayrı ayrı hesapla. Kesme kuvveti yük noktasında sıçrar, eğilme momenti iki taraftan aynı değere ulaşır.",
      "formula": "Tek ucu sabit, uçta P  ·  δ = PL³/(3EI)<br>İki mesnet, ortada P  ·  δ = PL³/(48EI)<br>İki mesnet, yayılı q  ·  δ = 5qL⁴/(384EI)",
      "formulaNote": "Prizmatik doğrusal elastik kiriş, küçük eğim ve ihmal edilen kayma şekil değiştirmesi. Sayısal integral ile kapalı formun uyuşması bu fiziksel varsayımları sınamaz."
    },
    {
      "heading": "Kolon ne zaman yana eğilebilir?",
      "body": "Mafsallı ideal bir kolonda hafif bir yanal sapma, eksenel P kuvvetine y kadar moment kolu verir. EI y″ + Py = 0 denklemi ile iki uçta y = 0 koşulunu birlikte çöz. k² = P/(EI) için y = A sin(kx) biçiminde sıfırdan farklı bir çözüm ancak sin(kL) = 0 olduğunda mümkündür. En küçük pozitif kök kL = π. Böylece ilk kritik yük π²EI/L² çıkar. Bu yükte sapmanın büyüklüğünü henüz bilmiyorsun. Uç koşulları değişirse etkin boyu KL alırsın. Narinlik λ = KL/r arttıkça kritik gerilme küçülür. Hesaplanan gerilme malzemenin doğrusal sınırını aşıyorsa elastik burkulma modeliyle kapasite belirleyemezsin.",
      "formula": "r = √(I<sub>min</sub>/A); λ = KL/r<br>Pcr = π²EI<sub>min</sub>/(KL)²<br>σcr = π²E/λ² ≤ σ<sub>sınır</sub><br>⇒ λ ≥ π√(E/σ<sub>sınır</sub>)",
      "formulaNote": "K=1 mafsallı–mafsallı, K=2 ankastre–serbest, K=0,5 iki uç ankastre. Koşul gerekli bir elastiklik denetimidir; kusurlu gerçek kolonun güvenli yükünü vermez."
    }
  ],
  "lab": {
    "intro": "Önce <strong>Kiriş</strong> bölümünde kesiti 90° çevir. İki mesnet arasındaki kirişle tek ucundan tuttuğun cetvelin sehim oranını karşılaştır. Ardından <strong>Çubuk</strong> ve <strong>Kolon</strong> bölümlerinde aynı malzemenin farklı yükler altındaki davranışını incele. Sayılar, ideal geometriler için hesaplanan öğretim örnekleridir.",
    "experiments": [
      {
        "title": "Alan iki kat, enerji de iki kat mı?",
        "predict": "Kuvveti sabit tutup alanı iki katına çıkarınca uzama ve depolanan enerji ne olur?",
        "do": "Çubuğu sıfırla. Kuvvet 20 kN iken alanı 400 mm²’den 800 mm²’ye çıkar. Sonra sıfırlayıp Young modülünü 70 GPa yap.",
        "observe": "Alanı büyütmek uzamayı 0,25 mm’den 0,125 mm’ye, enerjiyi 2,5 J’den 1,25 J’ye indiriyor. Modülü düşürmek ise aynı 50 MPa gerilme altında uzamayı yaklaşık 0,714 mm’ye çıkarıyor.",
        "explain": "Kuvvet sabitken enerji, uzamayla aynı oranda değişir. Aynı işlemi uzamayı sabit tutarak yapsaydın daha geniş çubuğu aynı miktarda uzatmak için daha büyük kuvvet gerekirdi."
      },
      {
        "title": "Aynı alan, dört kat sehim",
        "predict": "Kesiti çevirdiğinde en büyük gerilme de sehim gibi dört katına çıkar mı?",
        "do": "Kirişi sıfırla. Kesit 40 × 80 mm, yük ortada 1 kN iken orta noktadaki düşüşü ve en büyük gerilmeyi oku. Kesiti 90° çevir.",
        "observe": "Sehim 0,488 mm’den 1,953 mm’ye çıkıyor. En büyük gerilme ise 11,72 MPa’dan 23,44 MPa’ya yükseliyor.",
        "explain": "Alan aynı kaldı. I dörtte bire, W yarıya indi. Sehim 1/I ile değişirken en büyük gerilme 1/W ile değişir."
      },
      {
        "title": "Ağı incelt, fiziksel modeli değiştirme",
        "predict": "Kirişi daha çok aralığa böldüğünde tepki kuvvetleri de değişir mi?",
        "do": "Kirişi sıfırla ve tam açıklıkta düzgün yayılı yükü seç. Sayısal orta nokta sehimlerini 40 ve 80 aralıkta karşılaştır.",
        "observe": "Sayısal değer 0,609741 mm’den 0,610199 mm’ye çıkıp 0,610352 mm’ye yaklaşıyor. Mesnetlerdeki kuvvetler 1 kN kalıyor.",
        "explain": "Aralık sayısı yalnız integralin sayısal hesabını değiştirdi. Bağıl farkın %0,1’den %0,025’e inmesi, adımı yarıya indirince hatanın yaklaşık dörtte bire indiğini gösteriyor."
      },
      {
        "title": "Uç koşulu ile malzeme sınırını ayır",
        "predict": "Malzeme ve kesit sabitken etkin boy iki katına çıkarsa kritik yük ne olur?",
        "do": "Kolonu sıfırla. Mafsallı uçlar yerine ankastre ve serbest uçları seç. Basınç kuvvetini 30 kN yap.",
        "observe": "Kritik yük yaklaşık 93,58 kN’dan 23,4 kN’a düşüyor. Artık uygulanan kuvvet hesaplanan eşiği aşıyor.",
        "explain": "Kritik yük etkin boyun karesiyle ters orantılı. Bu modeldeki eşik, ideal düz biçimin kararlılığıyla ilgili. Gerçek kolonun ne kadar eğileceğini söylemez."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı yükü nereye koydun?",
      "body": "İki mesnet arasında aynı toplam yükü ortaya toplamak, bütün açıklığa eşit yaymaktan 8/5 kat büyük orta sehim verir. İki durumda da mesnet tepkileri aynıdır."
    },
    {
      "title": "Boy iki katına çıkarsa",
      "body": "Sabit uç yükü altında cetvelin serbest boyunu iki katına çıkardığında uç sehimi sekiz katına çıkar. Aynı sırada sabit uçtaki moment yalnız iki katına çıkar."
    },
    {
      "title": "Aynı uzunluk, farklı destek",
      "body": "Cetvelin ucuna uyguladığın kuvveti iki mesnetli kirişin ortasına uygula. Aynı boy ve kesit için 1/3 ile 1/48 katsayılarının oranı 16’dır."
    }
  ],
  "worked": {
    "title": "İki mesnet arasındaki en büyük düşüş",
    "prompt": "İki mesnet arası 3 m. Her metreye 2 kN yük düşüyor. Genişlik 50 mm, yükseklik 100 mm ve Young modülü 200 GPa. Kirişin ortasındaki düşüşü ve en büyük gerilmeyi bul. Sonra sayısal integrali 40 ve 80 aralıkla tekrarla.",
    "steps": [
      "Simetriden her mesnet 2 × 3 / 2 = 3 kN taşır. Kesit momenti M(x) = qx(L − x)/2, açıklığın ortasında en büyük değerine ulaşır. M = qL²/8 = 2,25 kN·m.",
      "SI birimleriyle I=(0,05 m)(0,1 m)³/12=4,1666667×10⁻⁶ m⁴. W=I/(0,05 m)=8,3333333×10⁻⁵ m³. Böylece |σ|maks=(2.250 N·m)/W=27×10⁶ Pa=27 MPa.",
      "EI v″=−q(Lx−x²)/2 bağıntısını iki kez integre et: EI v=−qLx³/12+qx⁴/24+C₁x+C₂. v(0)=v(L)=0 koşulları C₂=0 ve C₁=qL³/24 verir. Ortada v(L/2)=5qL⁴/(384EI).",
      "δ=5(2.000 N/m)(3 m)⁴/[384(200×10⁹ N/m²)(4,1666667×10⁻⁶ m⁴)]=0,00253125 m=2,53125 mm. Birimler (N·m³)/(N·m²)=m olarak kapanır.",
      "40 aralıkta yaklaşık 2,528719 mm, 80 aralıkta 2,530617 mm ölçersin. İlk sonucun tam değerden ne kadar küçük olduğunu bul. İkinci fark bunun yaklaşık dörtte biridir."
    ],
    "result": "En büyük gerilme 27 MPa, ortadaki sehim yaklaşık 2,53 mm. İkisini tek sayıya indiremezsin. Bir raf malzeme sınırını aşmadan da üstündeki parçaların kaymasına yol açacak kadar eğilebilir."
  },
  "misconceptions": [
    {
      "myth": "Aynı alandaki iki kesit aynı miktarda eğilir.",
      "truth": "Aynı yük ve boy için malzemenin orta çizgiye göre dağılımı değişirse eğilme rijitliği de değişir."
    },
    {
      "myth": "Young modülü kopma dayanımını verir.",
      "truth": "Young modülü gerilme ve birim uzama eğrisinin başlangıç eğimini verir. Kırılmayı belirlemek için başka bilgi gerekir."
    },
    {
      "myth": "Sayısal hesap ile formül uyuşuyorsa modelin her varsayımı doğrudur.",
      "truth": "İki yol aynı ideal modeli çözebilir. Gerçek kirişteki destek ve yük koşullarını ayrıca sınaman gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Normal gerilme",
      "definition": "Kesite dik iç kuvvetin alan başına etkisi; bu eksenel modelde σ=N/A, eğilmede ise konuma bağlıdır."
    },
    {
      "term": "Birim uzama",
      "definition": "Boy değişiminin başlangıç boyuna oranı ε=ΔL/L; boyutsuzdur."
    },
    {
      "term": "Rijitlik",
      "definition": "Birim yer değiştirme için gereken yük; doğrusal çubukta eksenel rijitlik EA/L'dir, kirişte eğilmeye direnci EI çarpımı ölçer."
    },
    {
      "term": "Alan ikinci momenti",
      "definition": "Bir eksene göre ∫y²dA geometrik integrali; birimi uzunluğun dördüncü kuvvetidir."
    },
    {
      "term": "Kesit modülü",
      "definition": "Alan ikinci momentinin en uzak lif mesafesine oranı; en büyük eğilme gerilmesini momentle bağlar."
    },
    {
      "term": "Sehim",
      "definition": "Kiriş ekseninin başlangıç doğrultusuna dik yer değiştirmesi; burada aşağı yön pozitiftir."
    },
    {
      "term": "Narinlik",
      "definition": "Etkin kolon boyunun atalet yarıçapına oranı λ=KL/r; boyutsuzdur."
    },
    {
      "term": "Burkulma",
      "definition": "Basınç altında denge biçiminin yanal kararlılığını kaybetmesi; malzeme ezilmesiyle aynı olay değildir."
    }
  ],
  "bridge": {
    "heading": "Bir ölçümden malzemeyi bulmak",
    "body": [
      "Uç sehimini, cetvelin boyunu ve yükü biliyorsun. Denklemden önce EI çarpımını çıkarabilirsin. Young modülünü tek başına bulmak için hangi ölçümleri ayrıca yapmalısın?",
      "Dikdörtgenin yüksekliğini ölçerken yaptığın küçük bir hata üçüncü kuvvetten dolayı büyür. Genişlik doğruyken yüksekliği %1 fazla ölçersen hesaplanan I yaklaşık %3 büyük çıkar. Bunun E tahminine etkisini bul."
    ],
    "topics": [
      "Hooke bağıntısı",
      "Kesit integralleri",
      "Euler–Bernoulli kirişleri",
      "Sınır değer problemleri",
      "Sanal iş ve enerji",
      "Özdeğerler",
      "Geometrik kararlılık"
    ]
  },
  "quiz": [
    {
      "question": "Aynı cetvelde uç yükünü yarıya indirip serbest uzunluğu iki katına çıkarırsan uçtaki düşüş nasıl değişir?",
      "options": [
        "İki katına çıkar",
        "Dört katına çıkar",
        "Aynı kalır"
      ],
      "answer": 1,
      "explanation": "Yükün yarıya inmesiyle boyun küpünün sekiz katına çıkması birleşir. Oran 0,5 × 8 = 4."
    },
    {
      "question": "Dikdörtgen kirişte alan ve diğer koşullar sabit tutulurken h iki kat, b yarısı yapılıyor. Sehim ve en büyük gerilme nasıl değişir?",
      "options": [
        "İkisi de aynı kalır",
        "Sehim yarıya, gerilme dörtte bire",
        "Sehim dörtte bire, gerilme yarıya",
        "İkisi de sekizde bire"
      ],
      "answer": 2,
      "explanation": "I=bh³/12 için değişim (1/2)×2³=4; W=bh²/6 için (1/2)×2²=2. Aynı yük ve açıklıkta sehim 1/I, en büyük gerilme 1/W ile değişir."
    },
    {
      "question": "Kısa kolon hesabı σcr≈1.053 MPa veriyor; seçilen doğrusal sınır 200 MPa. Doğru yorum hangisidir?",
      "options": [
        "Kolon kesin olarak 1.053 MPa'da kırılır",
        "Daha sık ağ kullanmak malzemeyi o gerilmeye dayanıklı yapar",
        "Euler'in elastik ön koşulu sağlanmıyor; bu sayı güvenilir elastik kapasite değildir",
        "Basınç gerilmesi için doğrusal sınır önemli değildir"
      ],
      "answer": 2,
      "explanation": "Euler türetimi doğrusal elastik eğilme rijitliği EI kullanır. Kritik gerilme seçilen doğrusal sınırı aşarsa o varsayım bozulur. Ağ hatasını azaltmak fiziksel model sınırını düzeltmez."
    }
  ],
  "next": [
    {
      "href": "statik.html",
      "title": "Statik: Yük, Mesnet ve Denge",
      "why": "Gerilme hesabından önce gereken dış tepkileri ve kafes iç kuvvetlerini yük dağılımı ve dengeyle kur."
    },
    {
      "href": "celik-yapilar.html",
      "title": "Çelik Yapılar",
      "why": "I kesitin iki eksenini, bulonlu bağlantının nominal gerilmelerini ve yanal bağların ideal kolon modeline etkisini incele."
    },
    {
      "href": "integral.html",
      "title": "İntegral: Birikim, Temel Teorem ve Uygulamalar",
      "why": "Enerjinin kuvvet–uzama alanını ve momentten sehime giden birikimi integral diliyle yeniden düşün."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Kolonun ayrık biçimlerini seçen özdeğer fikrini matrisler üzerinden incele."
    }
  ],
  "sources": [
    {
      "title": "OpenStax University Physics 1 · 12.3 Stress, Strain, and Elastic Modulus",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus",
      "note": "Gerilme, boyutsuz birim uzama ve elastik modül; Table 12.1'deki yaklaşık çelik 200 GPa, alüminyum 70 GPa değerleri."
    },
    {
      "title": "OpenStax · 12.4 Elasticity and Plasticity",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/12-4-elasticity-and-plasticity",
      "note": "Doğrusallık sınırı, elastik geri dönüş ve plastik davranışın birbirinden ayrılması."
    },
    {
      "title": "MIT · David Roylance, Beam Displacements (30 Kasım 2000)",
      "url": "https://www.mit.edu/course/3/3.11/www/modules/bdisp.pdf",
      "note": "Üç noktalı eğme, modülü sehimden bulma, eğrilik integrasyonu ve enerji yöntemleri. İşaretler burada sayfanın aşağı-pozitif v tanımına uyarlandı."
    },
    {
      "title": "MIT 2.082 · Buckling, 2003 ders arşivi",
      "url": "https://ocw.mit.edu/courses/2-082-ship-structural-analysis-design-13-122-spring-2003/737b352ff63d7f434bc26dbde30f8775_notes_27_buckling.pdf",
      "note": "Düzgün yükte sehim, mafsallı kolonun özdeğer türetimi, uç koşulları ve başlangıç kusurları; buradaki sonuçlar yönetmelik kapasitesi olarak kullanılmadı."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Dik": {
      "at": 500,
      "question": "Yük yarıdayken turkuaz nokta ölçeğin hangi iki işareti arasında? Sarı noktanın düştüğü uzaklığı buna bölersen hangi oranı buluyorsun?",
      "description": "Yük %50. Dik cetvelin ucu 0,5 birim, yatık cetvelinki 2 birim aşağıda. Uçların arasında 1,5 birim var."
    },
    "Yatık": {
      "at": 500,
      "question": "Turkuaz noktanın indiği uzaklığı sarı noktanınkiyle karşılaştır. Alan değişmediği hâlde bu farkı açıklamak için soldaki kesitin hangi boyutuna bakarsın?",
      "description": "Yük %50. Yatık cetvelin ucu 2 birim indi. Kesit yüksekliği 1 birim. Yüksekliği 2 birim olan dik cetvelde düşüş 0,5 birim."
    }
  }
};
