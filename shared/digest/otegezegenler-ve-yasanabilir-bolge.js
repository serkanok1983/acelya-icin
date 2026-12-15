window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["otegezegenler-ve-yasanabilir-bolge"] = {
  "predict": "Seçtiğin gezegen bütünüyle yıldızın önüne geçtiğinde yıldızın parlaklığı yüzde kaça inecek? Eğrinin dip kısmı nasıl görünecek?",
  "transfer": {
    "prompt": "Bir yıldızın parlaklığı geçiş sırasında %97,75’e düşüyor. Opak gezegenin tamamı diskin önündeyse ve yıldız her yerde eşit parlaklıktaysa yarıçap oranı kaçtır?",
    "answer": "Önce kaybı bul. %100 − %97,75 = %2,25. Bunu 0,0225 olarak yazıp karekökünü aldığında 0,15 elde edersin. Yarıçap oranı %15’tir. Gezegen yıldızın kenarını sıyırsaydı aynı kaybı daha büyük bir diskle de görebilirdin."
  },
  slug: "otegezegenler-ve-yasanabilir-bolge",
  title: "Ötegezegenler: Geçiş, Hız ve Yaşanabilir Bölge",
  field: "Yer ve Uzay",
  level: "Lise–Lisans",
  minutes: 32,
  tagline: "Bir gezegen yıldızının önünden geçerken ne kadar ışık keser? Gezegenin yarıçapını iki katına çıkarıp parlaklık eğrisini karşılaştır.",
  moments: {
    "0,1": {
      "at": 500,
      "question": "Yarıçap oranı onda birken ışık neden onda bir yerine yüzde bir azalıyor? Hangi alanları karşılaştırdın?",
      "description": "Merkezden geçen küçük gezegen yıldızın ışığının %1’ini kesiyor."
    },
    "0,2": {
      "at": 500,
      "question": "Parlaklığın %96’ya indiğini gördün. Örtülen alanın oranından yarıçap oranına nasıl dönersin?",
      "description": "Gezegen yıldızın merkezinde. Ölçülen parlaklık başlangıcın %96’sı."
    }
  },
  hook:
    "Yıldızın parlaklığı düzenli aralıklarla %1 azalıyor. Önünden geçen karanlık gezegenin yarıçapını iki katına çıkarsan ışık kaybı da iki katına mı çıkar? Önce gezegen yıldızın kenarındayken, sonra tam ortasındayken gölgede kalan alanı düşün.",
  bigIdea: "Bir geçişte <strong>ışık kaybı</strong> sana örtülen alanın payını verir. Bunun için yıldızın her noktasının aynı parlaklıkta olduğunu ve gezegenin ışığı geçirmediğini varsayıyoruz. Dairenin alanı yarıçapın karesiyle büyüdüğü için ışık kaybından yarıçap oranına dönerken karekök alırsın.",
  story: [
    "Bir yıldızın parlaklığına her gece tek bir kez baksan kısa süren bir geçişi kaçırabilirsin. Bir gece boyunca sık sık ölçüm yaparsan bu kez de çukurun tekrarlanıp tekrarlanmadığını bilemezsin. İki soruyu birlikte yanıtlamak için sık ve uzun süreli kayıt gerekir.",
    "1995’te Michel Mayor ve Didier Queloz, 51 Pegasi yıldızının tayf çizgilerinin birkaç günlük aralıklarla ileri geri kaydığını ölçtü. Bu hareket, yıldızla yakınındaki büyük bir gezegenin ortak kütle merkezleri çevresinde dolanmasıyla açıklanabiliyordu. Yıldızın bize doğru ve bizden uzağa hareketini izleyen bu ölçüme <strong>radyal hız</strong> denir. Şimdi başka bir yıldızı izlediğini düşün. Gezegen, bakış doğrultuna göre yıldız diskinin önünden geçiyorsa tayfın yanında parlaklık kaydını da kullanabilirsin. O kayıtta arayacağın iz, tekrar tekrar beliren sığ bir çukurdur.",
    "Kepler ve TESS gibi uzay teleskopları çok sayıda yıldızın parlaklığını izler. Aynı aralıklarla tekrarlanan bir kararma, aday seçmenin ilk adımlarından biridir. Yakınında birbirini örten bir yıldız çifti de benzer bir iz bırakabilir. Adayın gerçekten bir gezegen olup olmadığını anlamak için ışığın nereden geldiğini kontrol etmek gerekir.",
    "Doğrulanmış bir gezegenin yarıçapını ve kütlesini bildiğinde bu iki ölçümü birleştirerek ortalama yoğunluğunu tahmin edebilirsin. Aynı büyüklükte iki gezegenin kütleleri çok farklıysa iç yapılarını da aynı malzemelerle açıklamak zorlaşır."
  ],
  core: [
    {
      "heading": "Çukurun dibi neden düz?",
      "body": "Gezegen yıldızın kenarını geçerken giderek daha fazla alan kapatır. Tamamı yıldızın önüne geldiğinde hareket sürer ama örtülen alan bir süre sabit kalır. Bu sıradaki ışık kaybına <strong>geçiş derinliği</strong> deriz. Yarıçap oranı 0,2 ise kayıp 0,2 × 0,2 = 0,04, yani %4 olur.",
      "more": "Alan oranını milyonda birle yaz",
      "further": "Küçük gezegenin alanı πR<sub>p</sub>², yıldızın görünen alanı πR<sub>★</sub>². Biri diğerine bölündüğünde π sadeleşir. δ ile gösterdiğimiz ışık kaybı çok küçükse bir milyonla çarpar, milyonda kaç birim kayıp olduğunu ppm ile yazarız. Örneğin %1 kayıp 10.000 ppm eder.",
      "advancedFormula": true,
      "formula": "δ = (R<sub>p</sub> / R<sub>★</sub>)²",
      "formulaNote": "Yıldızın kenarı daha sönükse veya gezegen diskin yalnızca kenarını sıyırıyorsa ışık eğrisinin biçimi değişir."
    },
    {
      "heading": "Yıldızın hareketi kütleyi nasıl ele verir?",
      "body": "Gezegen de yıldızı çeker. İkisi ortak kütle merkezi çevresinde dolanırken yıldız bize yaklaşıp uzaklaşabilir. Bu <strong>radyal hızı</strong> tayf çizgilerindeki kaymadan ölçeriz. Yörüngeyi üstten görüyorsak yıldızın hareketi bakış doğrultumuza çok az yansır.",
      "more": "Eğim neden önemli?",
      "further": "Yörünge düzlemi gökyüzü düzlemiyle i açısı yapar. Dairesel bir yörüngeyi kenardan görürken i = 90° olur. Üstten bakınca i = 0° ve hızın görüş doğrultusundaki bileşeni sıfırdır. Gezegen yıldızdan çok daha hafifken, yıldız kütlesi ve dönem biliniyorsa hız genliği K bize M<sub>p</sub> sin i değerini verir. Eğim bilinmiyorsa bu değer yaklaşık bir alt sınırdır.",
      "advancedFormula": true,
      "formula": "K = (2πG/P)<sup>1/3</sup> M<sub>p</sub> sin i / (M<sub>★</sub> + M<sub>p</sub>)<sup>2/3</sup>",
      "formulaNote": "P dolanma süresi, G kütleçekim sabiti, M<sub>★</sub> ve M<sub>p</sub> yıldız ile gezegenin kütleleridir."
    },
    {
      "heading": "Gezegen ne kadar ısınır?",
      "body": "Yıldızdan gelen enerjinin bir bölümünü gezegen yansıtır. Bu paya <strong>albedo</strong> denir. Kalan enerjiyi soğurur. Uzaya yaydığı güç, soğurduğu güce eşit olduğunda bir denge kurulur. Aynı yıldızın çevresinde daha uzak ya da daha yansıtıcı bir gezegenin denge sıcaklığı daha düşüktür.",
      "more": "Sıcaklık formülündeki 16 nereden gelir?",
      "further": "Yıldızın yaydığı güç L, a uzaklığında 4πa² alana dağılır. Gezegen bu akıyı πR² kesitiyle yakalar, yansıyan A payı çıkarılınca L(1 − A)R²/(4a²) güç soğurur. Isıyı her yere eşit dağıtan ve kara cisim gibi ışıyan bir küre 4πR²σT⁴ güç yayar. İki ifadeyi eşitlediğinde R² sadeleşir. İki ayrı 4 çarpanı paydada 16 olur.",
      "advancedFormula": true,
      "formula": "T<sub>eq</sub> = [L(1 − A)/(16πσa²)]<sup>1/4</sup>",
      "formulaNote": "σ Stefan–Boltzmann sabitidir. Güneş’ten Dünya kadar uzakta, A = 0,30 için yaklaşık 255 kelvin bulursun."
    },
    {
      "heading": "Nerede sıvı su arardın?",
      "body": "Yaşanabilir kuşak, uygun bir atmosferle yüzeyde sıvı suyun uzun süre kalabileceği yörüngeleri tarif eder. Laboratuvarda Güneş benzeri bir yıldız için 0,95–1,37 astronomik birimlik örnek bir aralık kullandık. Bir astronomik birim (AU), yaklaşık Dünya ile Güneş arasındaki uzaklıktır. Kuşaktaki bir gezegende su bulunduğunu söylemek için ayrıca gözlem gerekir.",
      "more": "Yıldız daha fazla ışık verirse",
      "further": "Birim alana gelen güç uzaklığın karesiyle ters orantılı. Yıldızın gücü iki katına çıkarsa aynı ışınımı almak için uzaklığı √2 ile çarpman gerekir. Modelde kuşağın iki sınırı da bu ölçüde genişler. Gerçek sınırlar yıldızın tayfına ve atmosferin bileşimine de bağlıdır."
    }
  ],
  lab: {
    "intro": "Önce <a href='#gecis-derinligi-atolyesi'>Dünya ve Jüpiter için tahminini kaydet</a>. Sonra ışık eğrisini, hız ölçümünü ve ısı hesabını sırayla dene. Hangi ölçümün hangi özelliğe ilişkin kanıt verdiğini not et.",
    "experiments": [
      {
        "title": "Dünya ölçeğinde geçiş: onlarca ppm",
        "predict": "Dünya’nın yarıçapı Güneş’inkinin yaklaşık yüzde biri. Dünya önünden geçerken kayıp yüz binde bir mi, on binde bir mi, yüzde bir mi olur?",
        "do": "Geçiş derinliği ve yarıçap bölümünde Başlangıç değerleri düğmesine bas; Yıldız yarıçapını 1 R<sub>☉</sub>, Gezegen yarıçapını 1 R<sub>⊕</sub> bırak ve Veri tablosunu aç.",
        "observe": "Okumalarda geçiş derinliği % 0,0084, Derinlik (ppm) 83,9 ppm ve R<sub>p</sub>/R<sub>★</sub> 0,00916 görünür. Tabloda Dünya ölçeği satırı aynı ppm sırasını, Jüpiter ölçeği satırı ise yaklaşık %1 / ~10 000 ppm bandını gösterir.",
        "explain": "0,00916 × 0,00916 ≈ 0,0000839. Yüzle çarparsan %0,00839, bir milyonla çarparsan 83,9 ppm bulursun. Bu kadar küçük bir azalmayı görmek için parlaklık ölçeğini ne kadar büyütmek gerekir?"
      },
      {
        "title": "Jüpiter ölçeğine geçince derinlik sıçrar",
        "predict": "Aynı yıldızda gezegen yarıçapını Jüpiter ölçeğine (≈11,2 R<sub>⊕</sub>) çektiğinde ppm derinliği Dünya değerinin yaklaşık kaç katına çıkar?",
        "do": "Gezegen yarıçapı R<sub>p</sub> sürgüsünü 11,21 R<sub>⊕</sub> civarına (Jüpiter ölçeği) getir veya atölyedeki 'Jüpiter ölçeğini laboratuvarda aç' düğmesine bas.",
        "observe": "Jüpiter ölçeğinde ışık kaybı yaklaşık %1,05, yani milyonda yaklaşık 10.500 birim. Dünya ölçeğinde bu kayıp yalnızca 83,9 ppm.",
        "explain": "Aynı yıldızda iki derinliğin oranı 11,21² ≈ 126. Bir gezegeni on bir kat büyüttüğünde bıraktığı iz bu yüzden yüz kattan fazla derinleşir."
      },
      {
        "title": "Dünya kütlesi, bir yıllık yörünge: K ≈ 9 cm/s",
        "predict": "M<sub>★</sub> = 1 M<sub>☉</sub>, M<sub>p</sub> = 1 M<sub>⊕</sub>, P = 365 gün ve i = 90° ayarında radyal hız genliği santimetre/saniye mi, metre/saniye mi mertebesindedir?",
        "do": "Radyal hız genliği bölümünde Başlangıç değerlerine dön; periyot 365 gün, eğim 90° iken kartları ve radyal hız eğrisini oku. Ardından Yörünge eğimi i sürgüsünü 45° ve 0° değerlerine getir.",
        "observe": "i = 90° iken K = 0,089 m/s (yaklaşım satırı da 0,089 m/s), M<sub>p</sub> sin i = 1,00 M<sub>⊕</sub> ve yarı büyük eksen a ≈ 1,00 AU okunur. i = 45° yapıldığında K ≈ 0,063 m/s'ye düşer; i = 0° iken salınım pratikte sıfıra iner.",
        "explain": "Yörüngeyi üstten gördüğünde yıldız gökyüzü düzleminde hareket eder. Görüş doğrultundaki hız bileşeni kaybolsa da hareket sürer."
      },
      {
        "title": "1 AU'da denge sıcaklığı ve yaşanabilir kuşak",
        "predict": "L = 1 L<sub>☉</sub>, A = 0,3, a = 1 AU ve sera faktörü ε = 0 iken T<sub>eq</sub> kaç kelvin ve gezegen öğretim yaşanabilir kuşağında mı?",
        "do": "Denge sıcaklığı bölümünde başlangıç değerlerini oku. Albedoyu 0,8 yap. Sonra 0,3’e döndürüp uzaklığı 2 AU’ya çıkar.",
        "observe": "İlk sıcaklık yaklaşık 255 K. Albedo 0,8 iken yaklaşık 186 K’ye iner. Albedo yeniden 0,3 ve uzaklık 2 AU olunca yaklaşık 180 K okursun. Son konum örnek kuşağın dışında kalır.",
        "explain": "İlk değişiklikte daha fazla ışık yansıdı. İkincisinde birim alana ulaşan ışık dörtte bire indi. İki durumda da soğurulan güç azaldı."
      }
    ]
  },
  wow: [
    {
      "title": "Nobel ödülüyle taçlanan 51 Pegasi b",
      "body": "1995'te 51 Pegasi etrafında bulunan 'sıcak Jüpiter', Güneş-benzeri bir yıldızın dört günlük yörüngede Jüpiter kütlesine yakın bir gezegen barındırdığını gösteren ilk güvenilir ötegezegen kanıtlarından biriydi. Michel Mayor ve Didier Queloz bu keşifle 2019 Nobel Fizik Ödülü'nü paylaştı; ödül özeti ötegezegenlerin evrendeki yeri ile kozmolojik arka planı aynı çatı altında anlatır."
    },
    {
      "title": "Kepler'in ppm avı",
      "body": "NASA Kepler görevi tek bir görüş alanında çok sayıda yıldızın fotometrisini izleyerek Dünya büyüklüğünde geçişleri onlarca ppm hassasiyetle ayırt etti. Bu sayfadaki Dünya modeli R<sub>★</sub> = 1 R<sub>☉</sub>, R<sub>p</sub> = 1 R<sub>⊕</sub> için aynı sırayı verir: δ ≈ % 0,0084, yani 83,9 ppm."
    },
    {
      "title": "Dünya neden bir buz topu değil?",
      "body": "Yansıtıcılığı 0,30 aldığında Dünya için 255 K, yaklaşık −18 °C bulursun. Bu sayı uzaya yayılan gücü anlatır. Atmosferin kızılötesi ışınımı soğurup yeniden yayması, ortalama yüzey sıcaklığının daha yüksek olmasına olanak verir."
    }
  ],
  worked: {
    "title": "Bir kararmadan kilometreye",
    "prompt": "Bir yıldızın parlaklığı tam geçişte 10.000 birimden 9.900 birime iniyor. Yıldızın yarıçapı 600.000 km. Yüzeyi eşit parlaklıktaysa gezegenin yarıçapını bul.",
    "steps": [
      "Kalan ışık ile eksilen ışığı ayır. Teleskoba 10.000 − 9.900 = 100 birim daha az ışık geldi.",
      "İlk değere böl. 100/10.000 = 0,01. Yıldızın görünen alanının %1’i örtülüyor.",
      "Karekök al. 0,1 × 0,1 = 0,01 olduğundan gezegenin yarıçapı yıldızın yarıçapının onda biri.",
      "Oranı uzunluğa çevir. 600.000 km × 0,1 = 60.000 km."
    ],
    "result": "Gezegenin yarıçapı 60.000 km. Yıldızın boyunu bilmeseydin üçüncü adımda dururdun. O durumda söyleyebileceğin şey iki yarıçapın oranı olurdu."
  },
  misconceptions: [
    {
      "myth": "Geçiş derinliği gezegen yarıçapıyla doğru orantılıdır.",
      "truth": "Alan, yarıçapın karesiyle büyür. Yarıçapı iki katına çıkarmak derinliği dört katına çıkarır. Aynı yıldızda Jüpiter ölçeğindeki geçişin derinliği Dünya ölçeğindekinin yaklaşık 126 katıdır."
    },
    {
      "myth": "Radyal hız ölçümü gezegenin gerçek kütlesini doğrudan verir.",
      "truth": "Salınım genliği yalnızca M<sub>p</sub> sin i bileşenini ölçer; yörünge düzleminin gökyüzü düzlemine eğimi bilinmezse kütle alt sınırı kalır. Geçiş gözlemi sin i için alt sınır sağlar; iki yöntem birleşince ortalama yoğunluk çıkarılabilir."
    },
    {
      "myth": "Yaşanabilir kuşakta olan her gezegen mutlaka yaşam barındırır.",
      "truth": "Kuşak, gözlem için aday seçmeye yardım eder. Yüzey basıncı ve atmosferin bileşimi bilinmeden sıvı suyun kalıcı olup olmayacağını hesaplayamayız."
    }
  ],
  glossary: [
    {
      "term": "Ötegezegen (exoplanet)",
      "definition": "Güneş Sistemi’nin dışında bulunan gezegen."
    },
    {
      "term": "Geçiş derinliği (δ)",
      "definition": "Geçiş sırasında yıldızdan alınan ışıktaki oransal azalma. Tam geçişte düzgün parlaklıktaki disk için yarıçap oranının karesidir."
    },
    {
      "term": "Radyal hız genliği (K)",
      "definition": "Yıldızın gözlemciye göre hızının yörünge periyodu boyunca salınımının tepe değeri; birimi genelde m/s."
    },
    {
      "term": "M<sub>p</sub> sin i",
      "definition": "Radyal hız yönteminin ölçebildiği minimum kütle; gerçek kütle yörünge eğimi i bilinmeden tam olarak çıkarılamaz."
    },
    {
      "term": "Denge sıcaklığı (T<sub>eq</sub>)",
      "definition": "Yıldızdan soğurulan gücü dengelemek için gezegenin kara cisim gibi ışıması gereken sıcaklık."
    },
    {
      "term": "Bond albedosu (A)",
      "definition": "Gezegenin aldığı toplam güneş ışınımının yansıyan kısmının oranı; arttıkça T<sub>eq</sub> düşer."
    },
    {
      "term": "Yaşanabilir kuşak (habitable zone)",
      "definition": "Yıldız çevresinde yüzeyde sıvı suyun uzun süre kalabileceği yörünge aralığının kabataslak sınırları; sayfada L = 1 için 0,95–1,37 AU öğretim bandı."
    }
  ],
  bridge: {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Geçiş fotometrisinde</strong> gezegenin yıldızın merkezine ne kadar yaklaştığını bulmak için çukurun yalnız derinliğine bakmazsın. Giriş ve çıkış süreleri, yıldızın kenarındaki kararma ve toplam süre birlikte değerlendirilir. Farklı geçiş yollarının hangi ölçümlerde ayırt edilebildiğini sınayabilirsin.",
      "<strong>Geçiş tayfölçümünde</strong> aynı olayı farklı dalga boylarında incelersin. Atmosferdeki bir gaz bazı dalga boylarını daha çok soğuruyorsa gezegen o dalga boylarında biraz daha büyük görünebilir. Bu küçük değişimi yorumlarken yıldızın yüzeyindeki lekeleri de hesaba katman gerekir."
    ],
    "topics": [
      "İkili sistemde kütle merkezi ve radyal hız eğrisi",
      "Kepler yasaları ve yarı büyük eksen",
      "Mandel–Agol geçiş modeli",
      "Kopparapu yaşanabilir kuşak sınırları",
      "Geçiş ve emisyon spektroskopisi",
      "Ölçüm belirsizliği ve model seçimi"
    ]
  },
  quiz: [
    {
      "question": "Parlaklık 400 birimden 384 birime iniyor. Tam geçişte, düzgün parlaklıktaki bir yıldız için yarıçap oranı kaçtır?",
      "options": [
        "0,04",
        "0,96",
        "0,20"
      ],
      "answer": 2,
      "explanation": "Kayıp 16 birim. 16/400 = 0,04 alan payının karekökü 0,20 olur."
    },
    {
      "question": "Dairesel yörüngenin eğimini 90°’den 30°’ye indiriyorsun. Diğer değerler sabit. Yıldızın radyal hız genliği nasıl değişir?",
      "options": [
        "Yarıya iner.",
        "İki katına çıkar.",
        "Aynı kalır."
      ],
      "answer": 0,
      "explanation": "Genlik sin i ile orantılıdır. sin 90° = 1 ve sin 30° = 0,5. Yıldızın hızının artık daha küçük bir bölümünü görüş doğrultusunda ölçersin."
    },
    {
      "question": "Aynı yıldızın çevresinde aynı uzaklıktaki iki gezegenden biri gelen ışığın %30’unu, diğeri %60’ını yansıtıyor. Modelde hangi sonucu çıkarabilirsin?",
      "options": [
        "İlkinin yüzeyinde su var.",
        "İkincinin denge sıcaklığı daha düşük.",
        "İkincinin kütlesi daha düşük."
      ],
      "answer": 1,
      "explanation": "İkinci gezegen gelen enerjinin %40’ını, ilki %70’ini soğuruyor. Bu oranlar tek başına kütleyi ya da suyun varlığını göstermez."
    }
  ],
  reasoning: [
    {
      title: "Aynı çukur, farklı gezegen",
      example:
        "Biri diğerinin iki katı yarıçapta iki yıldız gözleniyor. İkisinde de geçiş derinliği 82 ppm. Her iki geçiş de tam ve ışık dağılımı düzgün kabul ediliyor.",
      prompt:
        "Bu iki gezegenin yarıçapları da eşit midir? Bir yıldızda radyal hız değişimi ölçememiş olmak bu karşılaştırmayı nasıl etkiler?",
      model:
        "Yarıçap oranı √(82/1.000.000) ≈ 0,00906. Bu oran iki yıldızda aynı. Büyük yıldızın önünden geçen gezegenin yarıçapı da iki kat büyük olmalı. Radyal hızda değişim saptanmaması, kütleye ilişkin bilgiyi sınırlar. Geçişin gerçekten gezegenden kaynaklandığını sınamak için komşu yıldızların ışığını ve farklı renklerdeki ölçümleri de incelemek gerekir."
    }
  ],
  next: [
    {
      href: "kepler-yasalari.html",
      title: "Kepler Yasaları — Gezegen Yörüngeleri",
      why: "Radyal hız bölümündeki yarı büyük eksen a ve periyot P bağıntısını keşif yasalarıyla birleştirin."
    },
    {
      href: "gunes-sistemi.html",
      title: "Güneş Sistemi Laboratuvarı",
      why: "Gezegen yarıçapı ve kütlesi ölçeklerini, yaşanabilir bölgeyi ve Güneş diski ölçeğini yerel örnekle karşılaştırın."
    },
    {
      href: "kara-cisim-isimasi.html",
      title: "Kara Cisim Işıması: Planck, Wien ve Stefan–Boltzmann",
      why: "T<sub>eq</sub> denklemindeki σT⁴ dengeyi ve yıldız parlaklığından gezegen sıcaklığı çıkarmayı Planck ışımasıyla derinleştirin."
    }
  ],
  sources: [
    {
      "title": "NASA Science · Ötegezegen Kaynakları",
      "url": "https://science.nasa.gov/exoplanets/resources/",
      "note": "Geçiş ve radyal hız yöntemlerine giriş, görev özetleri (İngilizce)."
    },
    {
      "title": "NASA · Kepler Uzay Gözlemevi",
      "url": "https://www.nasa.gov/mission_pages/kepler/main/index.html",
      "note": "Transit fotometrisiyle binlerce ötegezegen adayı ve onaylı keşif (İngilizce)."
    },
    {
      "title": "ESA · Cheops ötegezegen görevi",
      "url": "https://www.esa.int/Science_Exploration/Space_Science/Cheops",
      "note": "Geçiş gözlemlerinden gezegen yarıçapını hassas biçimde ölçmeye yönelik görev."
    },
    {
      "title": "Nobel Ödülü 2019 · Ötegezegen keşfi",
      "url": "https://www.nobelprize.org/prizes/physics/2019/popular-information/",
      "note": "Mayor, Queloz ve Peebles; 51 Pegasi b keşfinin bağlamı (İngilizce)."
    },
    {
      "title": "NASA · What’s a transit?",
      "url": "https://science.nasa.gov/exoplanets/whats-a-transit/",
      "note": "Gezegen yörüngesiyle ışık eğrisini ilişkilendiren örnekler."
    }
  ],
  reading: {
    "question": "Bir yıldızın ışığı %1 azalınca gezegeni ölçebilir misin?",
    "intro": "Gezegenin kendisini seçemiyorsun. Ama yıldızın önünden her geçişinde teleskobuna ulaşan ışık azalıyor. Gölge, yıldızın görünen yüzünün ne kadarını örtüyor? Gezegenin boyunu bulmak için bu payı nasıl kullanırsın?",
    "lens": "Soldaki gezegen tümüyle yıldızın önüne girdiğinde sağdaki çizginin yüksekliğini oku. Gezegen ilerlerken çizginin neden bir süre yatay kaldığını düşün.",
    "practice": "Yıldızı ve gezegeni ayrı ayrı büyüt",
    "takeaway": "Işık %1 azaldıysa düzgün parlaklıktaki yıldızın görünen alanının yüzde biri kapandı. Tam geçişte gezegenin yarıçapı yıldızınkinin onda biridir. Boyunu kilometreyle söylemek için yıldızın yarıçapını da bilmen gerekir."
  },
  revision: "Aralık 2026"
};