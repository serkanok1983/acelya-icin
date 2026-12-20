window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["geri-kazanimda-iki-verim"] = {
  "slug": "geri-kazanimda-iki-verim",
  "predict": "Yirmi balyadan kaçı sağdaki bölmeye ulaşır? Aynı sayıyı hem mahalledeki hem de tesise gelen balya sayısına göre yüzdeyle gösterebilir misin?",
  "transfer": {
    "prompt": "Toplama %70’te kalırsa yalnız ayırmayı iyileştirerek 800 kg geri kazanabilir misin?",
    "answer": "En iyi durumda gelenin tamamını ayırabilirim. Gelen malzeme 700 kg ile sınırlı olduğundan bu hedef için toplama da artmalı."
  },
  "title": "Geri Kazanımda Toplama ve Ayırma",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı miktarı geri kazanan iki mahalle neden farklı çözümler arar? Önce %60 topla, %80 ayır. Sonra oranların yerini değiştir.",
  "hook": "Aynı miktarı geri kazanan iki mahalle neden farklı çözümler arar? Her mahallede bin kilogram ambalaj çıktı. Birinde kutulara az malzeme geliyor. Ötekinde tesise gelenin büyük bölümü ayrılamıyor. Son ağırlığı bilmek sorunun hangi aşamada olduğunu söyler mi?",
  "bigIdea": "Toplama oranı oluşan kütleye, ayırma verimi toplanan kütleye uygulanır. Bu iki oranın çarpımı başlangıçtaki kütlenin geri kazanılan payıdır.",
  "story": [
    "Bir mahallenin bir haftada biriktirdiği aynı tür ambalajları tarttığını düşün. Toplam 1.000 kg geliyor. Hesabı kolay izlemek için bu kütleyi ellişer kilogramlık yirmi eş balyayla gösterelim. Toplama aracına yalnız on tanesi yükleniyor. Geriye kalanlar bu hafta tesise hiç ulaşmıyor.",
    "Tesis görevlisinin defterinde ilk satır 500 kg. Mahallenin defterinde ise ilk satır 1.000 kg. İki kişi de aynı çıkışı görebilir ama başlangıç olarak gördükleri kütleler farklı. Görevliye ayırdığı malzemenin payını sorarsan kapıdan giren 500 kg ile karşılaştıracaktır.",
    "Şimdi çıkıştan geriye yürü. Tesiste kalanları hedef çıkıştaki balyalara ekle. Böylece tesise girenleri bulursun. Mahallede kalanları da eklediğinde ilk sayına dönmen gerekir. Yüzdelerde kaybolduğunu hissedersen önce bu kütle hesabını kur."
  ],
  "core": [
    {
      "heading": "Oranların altına adlarını yaz",
      "body": "Toplama oranında payda, mahallede oluşan toplam kütle. Ayırma veriminde ise tesise ulaşan kütle. Sonuçta hangi işlemi değerlendirmek istiyorsan o işlemin girişine bak.",
      "formula": "Toplama oranı = toplanan kütle / oluşan kütle"
    },
    {
      "heading": "Yarının onda dokuzu",
      "body": "Başlangıcın yarısı tesise girdi. Tesiste bunun onda dokuzunu ayırırsan ilk yirmi parçadan dokuzuna ulaşırsın. Çarpımın ortasında aynı kütle hem pay hem payda olduğu için sadeleşir.",
      "formula": "(500 / 1.000) × (450 / 500) = 450 / 1.000 = 0,45"
    },
    {
      "heading": "Kalanların yerini sor",
      "body": "Çizimde bir balya banttayken üç bölmenin toplamı 1.000 kg’dan az olabilir. O sırada taşınanları da topla. İş bittiğinde mahallede kalan, tesiste kalan ve hedefe ulaşan kütleler başlangıç miktarını tamamlar.",
      "formula": "Başlangıç = mahalle + bant + tesis + hedef çıkış"
    },
    {
      "heading": "İki farkın toplamı",
      "body": "İlk iki çubuğun farkı tesise ulaşmayan malzemeyi gösterir. İkinci ve üçüncü arasındaki fark ise tesiste ayrılmadan kalan miktardır. İkisini topladığında başlangıç ile çıkış arasındaki tek farkı elde edersin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Hedeften başlangıca geri yürü</strong>",
        "Mahalle 1.000 kg ambalajdan en az 540 kg geri kazanmak istiyor. %90 ve %60 verimli hatların her birine en az ne kadar malzeme göndermelisin?",
        "İlk hatta gerekli girişi 540 / 0,90 = 600 kg olarak bulursun.",
        "İkinci hatta 540 / 0,60 = 900 kg gerekir.",
        "Girişleri başlangıçtaki 1.000 kg ile karşılaştır. Gerekli toplama oranları sırasıyla %60 ve %90.",
        "İki hatta da hedef mümkün. Düşük verimli hatta aynı çıkış için 300 kg daha fazla ambalaj toplaman gerekir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#iki-elek\">Bin kilonun nereye gittiğini bul</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Bin kilonun nereye gittiğini bul",
        "id": "deney-iki-elek",
        "predict": "İki yüzdeyi yer değiştirince geri kazanılan miktar aynı kalıyorsa kayıplar da aynı yerde mi olur?",
        "do": "Önce %60 topla, %80 ayır. Sonra oranların yerini değiştir.",
        "observe": "Ortadaki çubuk 200 kg uzar. Son çubuğun sağ ucu sabit kalır.",
        "explain": "İnce pembe izler sonraki aşamaya geçmeyen miktarı gösterir. İşlem sırasında dışarıdan malzeme eklenmediğini varsayıyoruz."
      },
      {
        "id": "deney-tesise-hic-giris-yok",
        "title": "Bant boşken",
        "predict": "Toplama oranı sıfırsa yüksek verimli hatta çıkışta malzeme bulunabilir mi?",
        "do": "Toplanan payı %0’a indir. İki hattın girişlerini ve çıkışlarını karşılaştır.",
        "observe": "İkisine de hiç malzeme gelmiyor. İkisinin de hedef çıkışında 0 kg var.",
        "explain": "Bu denemeden ayırma verimini ölçemezsin. Çıkışı girişe bölmeye kalkarsan 0/0 elde edersin. Yazılı yüzdeler hatlar için varsaydığımız değerler."
      },
      {
        "id": "deney-iki-asamada-kutleyi-izlemek",
        "title": "Yüzdeden kilograma dön",
        "predict": "Toplanan pay %50 iken ayırma verimlerindeki 30 yüzde puanlık fark kaç kilogram eder?",
        "do": "Sürgüyü %50’ye taşı. Önce tesise giren kütleyi üstteki mavi şeritten oku. %30’unu hesapla ve iki çıkışın farkıyla karşılaştır.",
        "observe": "Giriş 500 kg. İki çıkış 450 ve 300 kg. Aradaki 150 kg tam olarak 500 kilogramın %30’u.",
        "explain": "Bu farkı mahallenin 1.000 kilogramına bölersen 0,15 bulursun. Başlangıca göre geri kazanım oranları arasında 15 yüzde puan fark var."
      },
      {
        "id": "deney-tam-toplamadaki-kayip",
        "title": "Aynı çıkışa iki yol",
        "predict": "Daha az toplayan bir hat ötekiyle aynı miktarı çıkışa ulaştırabilir mi?",
        "do": "%90 verimli hattı %50 toplama oranında oku. Şimdi toplama oranını %75 yapıp %60 verimli hatta bak.",
        "observe": "İlkinde 500 × 0,90 = 450 kg, ikincisinde 750 × 0,60 = 450 kg elde ediyorsun.",
        "explain": "İkinci yolda toplama aracı 250 kg fazla taşıyor. Aynı çıkış miktarı, iki yolun aynı miktarda malzeme işlediğini göstermiyor."
      }
    ]
  },
  "wow": [
    {
      "title": "Beş balyanın yolculuğu",
      "body": "Toplama oranını %50’den %75’e çıkarırsan 250 kg daha gelir. %60 verimli hatta bunun 150 kilogramı hedef çıkışa, kalan 100 kilogramı öteki bölüme gider."
    },
    {
      "title": "Tam toplama da yetmeyebilir",
      "body": "Bütün ambalajları tesise ulaştırsan bile ayırma verimi %60 olan hatta en fazla 600 kg alırsın. Daha çok toplama seçeneği bu noktada tükenir."
    },
    {
      "title": "Balyanın boyu bir varsayım",
      "body": "Atölyede 225 kg gibi sayılar görebilirsin. Bu, ellişer kilogramlık dört buçuk balya eder. Tarttığın malzemeyi temsil eden balyalar gerektiğinde bölünebilir."
    }
  ],
  "worked": {
    "title": "İki olası dağılım",
    "prompt": "Toplama %60, ayırma %80 iken sonuç ne olur? Oranları değiş tokuş edersek ne değişir?",
    "steps": [
      "600 kg toplanır. Bunun %80’i 480 kg eder.",
      "Mahallede 400, tesiste 120 kg kalır.",
      "800 kg toplanıp %60’ı ayrılırsa yine 480 kg kazanılır."
    ],
    "result": "İkinci dağılımda mahallede 200, tesiste 320 kg kalır. Toplam kayıp yine 520 kg’dır."
  },
  "misconceptions": [
    {
      "myth": "İki yüzdeyi toplamak toplam verimi verir.",
      "truth": "İkinci aşama ilkinden gelen paya uygulanıyor. Örneğin %50’nin %60’ı, başlangıç miktarının %30’u eder."
    },
    {
      "myth": "Hedef çıkışın dışında kalan her şey tesiste kayboldu.",
      "truth": "Toplama aracına hiç binmeyen balyalar da bu toplamda. Her kaybın hangi aşamada oluştuğunu ayrıca izle."
    }
  ],
  "glossary": [
    {
      "term": "Toplama oranı",
      "definition": "Oluşan hedef malzemenin tesise taşınan kısmı."
    },
    {
      "term": "Ayırma verimi",
      "definition": "Tesise gelen hedef malzemenin istenen çıkışa ulaşan payı."
    },
    {
      "term": "Kütle dengesi",
      "definition": "Giren kütlenin çıkışlar ve birikimle izlenmesi."
    },
    {
      "term": "Hedef çıkış",
      "definition": "Bu derste ayıklanmış ambalaj malzemesini taşıyan akış."
    },
    {
      "term": "İşlem kaybı",
      "definition": "İstenen çıkışta bulunmayan girdi malzemesi miktarı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir haftanın sonunda tesiste önceki haftadan kalan ambalajların da ayrıldığını öğrendin. Çıkışı bu haftaki girişle karşılaştırırsan neden yanıltıcı bir oran bulabilirsin? Dönem başındaki ve sonundaki stokları kütle hesabına ekle."
    ],
    "topics": [
      "Toplama oranı",
      "Kütle dengesi",
      "İşlem kaybı"
    ]
  },
  "quiz": [
    {
      "question": "Ayırma veriminin paydasında hangi kütle var?",
      "options": [
        "Mahallede oluşan",
        "Mahallede kalan",
        "Tesise gelen"
      ],
      "answer": 2,
      "explanation": "Ayırma adımı yalnızca önüne gelen malzemeyi işler. İlk kaybı ikinci kez saymayız."
    },
    {
      "question": "1.000 kg’ın 250 kg’ı toplanmış, 225 kg’ı çıkışa ulaşmış. Tesiste ne kadar kaldı?",
      "options": [
        "25 kg",
        "750 kg",
        "775 kg"
      ],
      "answer": 0,
      "explanation": "Tesise 250 kg girdi. 225 kg çıktıktan sonra geriye 25 kg kaldı."
    },
    {
      "question": "Başlangıçtaki bir ton malzemenin 100 kg’ı hâlâ bantta. Diğer üç bölmenin toplamı kaç kilogram olmalı?",
      "options": [
        "1.000 kg",
        "900 kg",
        "1.100 kg"
      ],
      "answer": 1,
      "explanation": "Bantta taşınan kütle de aynı tonun içinde. 1.000 − 100 = 900 kg."
    }
  ],
  "next": [
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Birbirini izleyen işlemlerde hedef ürün sayısını geriye doğru hesapla."
    },
    {
      "href": "metalurji-ve-malzeme-muhendisligi.html",
      "title": "Metalurji ve Malzeme",
      "why": "Ayırma işleminden sonra elde edilen malzemenin özelliklerini incele."
    }
  ],
  "sources": [
    {
      "title": "EPA · Malzeme geri kazanım altyapısı",
      "url": "https://www.epa.gov/system/files/documents/2024-12/financial_assessment_of_us_recycling_system_infrastructure.pdf",
      "note": "Toplama, ayırma ve geri kazanım tesislerinde malzemenin izlediği aşamaları inceler."
    },
    {
      "title": "EPA · Malzeme yönetimi sıralaması",
      "url": "https://www.epa.gov/smm/sustainable-materials-management-non-hazardous-materials-and-waste-management-hierarchy",
      "note": "Kaynağında azaltma, tekrar kullanım ve geri dönüşüm arasındaki işlev farklarını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "%90": {
      "at": 430,
      "question": "Sağdaki bölmeye dokuz balya geçerse %90’ı bulmak için hangi balyaları sayarsın?",
      "description": "On balya mahallede kaldı. Ortadaki on balya ayırma işlemine girecek. Verimi hesaplarken bu on balyayı temel alacaksın."
    },
    "%60": {
      "at": 430,
      "question": "Ortadaki on balyanın %60’ı çıkışa giderse tesiste kaç kilogram kalacak?",
      "description": "Mahallede ve tesiste 500’er kg var. Ortadaki on balyanın altısı çıkarsa 50’şer kg’lık dört balya tesiste kalacak."
    }
  },
  "reading": {
    "question": "Aynı miktarı geri kazanan iki mahalle neden farklı çözümler arar?",
    "intro": "Her mahallede bin kilogram ambalaj çıktı. Birinde kutulara az malzeme geliyor. Ötekinde tesise gelenin büyük bölümü ayrılamıyor. Son ağırlığı bilmek sorunun hangi aşamada olduğunu söyler mi?",
    "lens": "Mahallede kalan on balyayı bir kenara ayır. Sağ bölmeye geçiş oranını hesaplarken hangi on balyayı sayıyorsun?",
    "practice": "İki elekteki kayıpları ayır",
    "takeaway": "Toplama oranı oluşan kütleye, ayırma verimi toplanan kütleye uygulanır. Bu iki oranın çarpımı başlangıçtaki kütlenin geri kazanılan payıdır."
  }
};
