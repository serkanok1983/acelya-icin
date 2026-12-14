window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yapi-fizigi"] = {
  "predict": "Yarık seçtiğin genişliğe ulaştığında açıklıktan ve kapalı bölümden geçen ses güçlerini karşılaştır. Gelen gücün yüzde kaçı karşıya geçer?",
  "transfer": {
    "prompt": "30 dB azaltım sağlayan bir bölmenin %0,25’i tam geçirgen bir açıklık. Yarığın yarısını aynı duvar malzemesiyle kapatırsan karşıya geçen toplam ses gücü de yarıya iner mi?",
    "answer": "Başta 0,9975 × 0,001 + 0,0025 = 0,0034975 oranında güç geçer. Sonra 0,99875 × 0,001 + 0,00125 = 0,00224875 kalır. İlk değerin yaklaşık %64,3’ü geçmeye devam eder. Açıklık yarıya inse de kapalı kısmın katkısı sürer."
  },
  "slug": "yapi-fizigi",
  "title": "Bir Binada Isı, Işık, Ses",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 23,
  "tagline": "Bir duvarın küçük bir yarıktan ne kadar ses geçirdiğini hesapla. Açıklığı küçülttüğünde kapalı kısmın payını da hesaba kat.",
  "moments": {
    "%1": {
      "at": 400,
      "question": "Yarık duvarın çok azını kapladığı hâlde neden kapalı bölümden daha çok ses geçiriyor?",
      "description": "Yarık alanı %0,4. Kapalı duvarın ilettiği pay yaklaşık %0,1."
    },
    "%0,25": {
      "at": 400,
      "question": "Alanları bu kadar farklı iki bölümün ilettiği enerji nasıl neredeyse eşit oldu?",
      "description": "Yarık ve kapalı bölüm ayrı ayrı toplam enerjinin yaklaşık %0,1’ini geçiriyor."
    }
  },
  "hook": "Müzik odasının kapısı kapanınca bile koridorda prova duyuluyor. Kapının altında, bölme alanının yalnızca binde biri kadar bir yarık var. Duvardan mı daha çok ses geçer, bu dar yarıktan mı? Bir metrekareye gelen ses gücünden ne kadarının öbür tarafa ulaştığını bulman gerekiyor.",
  "bigIdea": "Her metrekareye aynı ses gücü geliyorsa her yolun katkısı, <strong>alan payı ile geçirdiği oranın çarpımıdır</strong>. Animasyonda 30 dB’lik duvar binde birini, deneyde 40 dB’lik bölme on binde birini geçirir. Aynı yarığın bu iki düzende neden farklı paya sahip olduğunu araştır.",
  "story": [
    "Pencereli bir duvarda iki hesap yapabilirsin. Önce camın bir metrekaresinden, ardından dolu duvarın bir metrekaresinden geçen ısıyı bul. Daha küçük yüzeyden daha çok ısı geçmesi mümkündür. Şimdi aynı düşünceyi odanın kapısına taşı. Ses için de iki ayrı yol var. Dar yarık karşısına gelen sesin neredeyse tümünü, büyük yüzey ise küçük bir kesrini geçirebilir.",
    "Sıra ışığa geldiğinde başka bir soru sorarsın. Aynı masa lambasını iki kat yükseğe kaldırırsan kitap sayfasına ne kadar ışık düşer? Burada ışığın hangi alana yayıldığını ve sayfaya hangi açıyla geldiğini düşünmek gerekir. Bir odada ısıyı, ışığı ve sesi incelerken ilk iş, ölçtüğün büyüklükle o büyüklüğün dağıldığı alanı eşleştirmektir."
  ],
  "core": [
    {
      "heading": "Isıl geçirgenlik",
      "body": "Cephede pencereye ayrılan her metrekare, duvardan bir metrekare eksiltir. İç ve dış sıcaklık farkını sabit tut. Her bölümün alanını kendi ısıl geçirgenliği U ve sıcaklık farkıyla çarptığında o bölümün kaybettiği gücü watt cinsinden bulursun. Örneğin 20 K farkta U = 0,35 W/(m²·K) olan bir metrekare duvar 7 W kaybeder. Aynı yerde U = 1,40 olan bir metrekare pencere 28 W kaybeder. Net artış 28 − 7 = 21 W’tır.",
      "formula": "P = ∑ U<sub>i</sub>A<sub>i</sub>ΔT"
    },
    {
      "heading": "Yüzeyde aydınlık",
      "body": "Noktasal kaynağın aynı doğrultuya gönderdiği ışık, uzaklık iki katına çıkınca dört kat alana yayılır. Bu yüzden birim alana düşen akı dörtte bire iner. Şimdi uzaklığı koruyup kitabı eğ. Yüzeyin dik doğrultusuyla kaynağa bakan doğru arasındaki açı θ ise, ışığı karşılayan izdüşüm alanı cos θ ile küçülür. Örneğin 60° eğimde dik gelişteki aydınlığın yarısını ölçersin. Burada diğer ışık kaynakları ve yansımalar ihmal ediliyor.",
      "formula": "E = I cos θ / d²"
    },
    {
      "heading": "Birleşik ses yalıtımı",
      "body": "Ses azaltımı R desibel ise güç iletim oranı τ = 10<sup>−R/10</sup>. Animasyondaki 30 dB duvar için τ = 0,001. Yarık toplam alanın %1’ini kaplarsa kapalı bölümün payı 0,99’a iner. Duvar 0,99 × 0,001 kadar, tam geçirgen yarık 0,01 × 1 kadar güç iletir. Toplam 0,01099, yani gelen gücün %1,099’udur. Bu değer, yarığın geçen güç içindeki payından farklıdır. İkinci soruda 0,01’i 0,01099’a bölersin. Model her yere eşit ses gücü geldiğini ve başka iletim yolu olmadığını varsayar.",
      "formula": "τ<sub>toplam</sub> = (1 − f) τ<sub>duvar</sub> + f<br>R<sub>toplam</sub> = −10 log₁₀(τ<sub>toplam</sub>)"
    }
  ],
  "lab": {
    "intro": "<a href='#iki-aciklik-atolyesi'>İki eşit açıklığı sırayla kapatınca hangi adım daha çok desibel kazandırır?</a> Tahminini kaydet, ardından iki müzik odası arasındaki bölmenin üç durumunu incele.",
    "experiments": [
      {
        "title": "Açıklığın alanı",
        "predict": "Aynı cephede daha fazla pencere varsa öğretim modelinde kayıp artar mı?",
        "do": "Duvarın U değerini 0,35 W/(m²·K) olarak bırak. Pencere alanını önce 0 m², sonra 5 m² yap. Her iki durumda pencere ve duvarın güçlerini ayrı oku. Toplam cephe alanı aynı kalırken hangi pay değişti?",
        "observe": "Toplam ısı kaybı 140 W'tan 245 W'a çıkar. Pencerenin payı 140 W.",
        "explain": "Pencere yeni alan eklemiyor. Birim alan başına daha çok kaybeden yol, eski alanın bir kısmını alıyor."
      },
      {
        "title": "Ters kare",
        "predict": "Uzaklık iki katına çıktığında aydınlık yarıya mı iner?",
        "do": "Yüzey dikine göre açı 0° iken kaynağa uzaklığı 2 metreden 4 metreye çıkar. Okuduğun iki değerin oranını bul.",
        "observe": "İki metrede 150 lx, dört metrede 37,5 lx okunur. İkinci değer ilkinin dörtte biridir.",
        "explain": "Noktasal kaynağın ışığı uzaklığın karesiyle artan alana yayılır."
      },
      {
        "title": "Küçük akustik açıklık",
        "predict": "Animasyonda 30 dB’lik duvarda alanın binde biri kadar yarık açtığında iki yoldan neredeyse eşit güç geçmişti. Duvar 40 dB olduğunda hangi yol baskın hâle gelir?",
        "do": "Açıklığın alan payını önce sıfırla, sonra %0,10’a getir. Toplam azaltım ile açıklıktan geçen gücün payını ayrı ayrı oku.",
        "observe": "Birleşik azaltım 40 dB’den yaklaşık 29,59 dB’ye iner. Karşıya geçen gücün yaklaşık %90,92’si açıklıktan gelir.",
        "explain": "Duvarın katkısı 0,999 × 0,0001 = 0,0000999. Açıklığın katkısı 0,001. Toplam gelen gücün %0,10999’u karşıya geçiyor. Açıklıktan gelen payı bulmak için 0,001’i 0,0010999’a bölmen gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Eğimle azalma",
      "body": "Yüzey normaliyle ışık doğrultusu 60° yaptığında, aynı uzaklıkta aydınlık dik gelişin yarısıdır."
    },
    {
      "title": "U ile alan birlikte",
      "body": "Düşük U değerli büyük bir yüzey, yüksek U değerli küçük bir yüzeyden daha fazla ısı kaybedebilir."
    },
    {
      "title": "Daha az yankı ve daha az geçiş",
      "body": "Bir odanın içinde sesi soğurmakla sesi öteki odaya geçirmemek farklı tasarım hedefleridir."
    }
  ],
  "reasoning": [
    {
      "title": "Aynı açıklık, iki farklı duvar",
      "example": "Her iki bölmede de yarık alanın %0,1’ini kaplıyor. Açıklık tam geçirgen. İlk duvar gelen gücün binde birini, ikincisi on binde birini geçiriyor.",
      "prompt": "İkinci bölmede yarığın payının artması, oradan daha fazla ses gücü geçmesi anlamına gelir mi?",
      "model": "Aynı alan ve aynı gelen güç için açıklıktan geçen miktar değişmedi. Kapalı bölümün katkısı onda bire indi. Bu yüzden yarık, geçen gücün önce yaklaşık yarısını, sonra yaklaşık onda dokuzunu taşıyor."
    }
  ],
  "worked": {
    "title": "Pencerenin ve duvarın katkısı",
    "prompt": "İçerisi dışarıdan 20 K daha sıcak. 20 m² cephenin 5 m²’si pencere. Isıl geçirgenlik pencere için 1,40, duvar için 0,35 W/(m²·K). Her iki yüzeyin ısı kaybını hesapla. Cephenin dörtte birini kaplayan pencere toplam kaybın ne kadarına yol açıyor?",
    "steps": [
      "15 m² duvar × 0,35 × 20 K = 105 W.",
      "5 m² pencere × 1,40 × 20 K = 140 W.",
      "İki yol aynı sıcaklık farkında çalışır. Güçler eklenir."
    ],
    "result": "Pencere 5 × 1,40 × 20 = 140 W, duvar ise 15 × 0,35 × 20 = 105 W geçirir. Toplam 245 W’tır. Pencere cephenin yalnız dörtte birini kapladığı hâlde ısı geçişinin yaklaşık %57’si oradan olur. Bunun nedeni bir metrekare pencerenin aynı sıcaklık farkında bir metrekare duvarın dört katı güç geçirmesidir."
  },
  "misconceptions": [
    {
      "myth": "Yüksek lux değeri her zaman yüksek görsel konfor getirir.",
      "truth": "Kamaşma, kontrast ve dağılım da görsel konforu etkiler."
    },
    {
      "myth": "İki bölge aynı alandaysa dB'lerinin ortalamasını alabiliriz.",
      "truth": "Önce her bölgeyi güç geçiş oranına çevirin. Alan ağırlıklı toplamdan dB bulunur."
    }
  ],
  "glossary": [
    {
      "term": "U değeri",
      "definition": "Birim alan ve sıcaklık farkı başına ısıl geçirgenlik."
    },
    {
      "term": "Isı köprüsü",
      "definition": "Geometrinin veya malzemenin yerel ısı akısını artırdığı bölge."
    },
    {
      "term": "Aydınlık düzeyi",
      "definition": "Birim yüzey alanına gelen ışık akısı."
    },
    {
      "term": "Lux",
      "definition": "Aydınlık düzeyi birimi, lümen/metrekare."
    },
    {
      "term": "Ses azaltımı",
      "definition": "Gelen ve geçen ses güçlerinin oranını dB ile ifade eden büyüklük."
    }
  ],
  "bridge": {
    "body": [
      "Bina Fiziği dersinde bu hesaplar güneş kazancı, günışığı dağılımı ve frekansa göre ses geçişiyle genişletilir. Ölçüm, kullanım biçimi ve malzeme ayrıntıları hesaba girer."
    ],
    "topics": [
      "Isıl konfor",
      "Günışığı",
      "Mimari akustik"
    ]
  },
  "quiz": [
    {
      "question": "20 K farkta 5 m² ve U = 1,40 için kayıp kaç watt?",
      "options": [
        "14",
        "140",
        "1400"
      ],
      "answer": 1,
      "explanation": "Alanı, U değerini ve sıcaklık farkını çarpın."
    },
    {
      "question": "Dik gelen ışıkta uzaklık üç kata çıkarsa aydınlık nedir?",
      "options": [
        "Üçte bir",
        "Altıda bir",
        "Dokuzda bir"
      ],
      "answer": 2,
      "explanation": "Aydınlık uzaklığın karesinin tersiyle ölçeklenir."
    },
    {
      "question": "Akustik açıklıkta birleştirilen büyüklük nedir?",
      "options": [
        "Güç oranı",
        "Desibel sayısı",
        "Frekans değeri"
      ],
      "answer": 0,
      "explanation": "Doğrusal güç oranları alanla ağırlıklandırılır. Sonuç daha sonra dB'ye çevrilir."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isı Transferi: İletim, Taşınım, Işınım",
      "why": "Cephe kaybında kullanılan ısıl dirençlerin nereden geldiğini öğrenin."
    },
    {
      "href": "kent-planlama.html",
      "title": "Kent Planlama ve Mekân Analizi",
      "why": "Bir binanın çevresindeki ulaşım ağını da modele katın."
    }
  ],
  "sources": [
    {
      "title": "EIA · Commercial Building Shell",
      "url": "https://www.eia.gov/analysis/studies/buildings/buildingshell/pdf/buildingshell.pdf",
      "note": "Alan ağırlıklı ısıl geçirgenlik."
    },
    {
      "title": "CIE · Fotometrik uzaklık yasası",
      "url": "https://cie.co.at/eilvterm/17-25-104",
      "note": "Uzaklık ve yüzey açısı."
    },
    {
      "title": "OpenStax · Ses şiddeti ve desibel",
      "url": "https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level",
      "note": "Logaritmik güç ve şiddet ölçeği."
    }
  ],
  "revision": "Aralık 2026"
};
