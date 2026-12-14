window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["geri-kazanimda-iki-verim"] = {
  "slug": "geri-kazanimda-iki-verim",
  "predict": "Yirmi balyadan kaçı sağdaki bölmeye ulaşır? Aynı sayıyı hem mahalledeki hem de tesise gelen balya sayısına göre yüzdeyle gösterebilir misin?",
  "transfer": {
    "prompt": "Bir tesiste ambalajların yüzde 80’i toplanıyor, toplananların yüzde 75’i geri kazanılıyor. İkinci aşama kusursuz olsa bile tüm ambalajların yüzde 90’ına ulaşabilir misin?",
    "answer": "Yüz ambalajın 80’i tesise girer ve bunların 60’ı geri kazanılır. İkinci aşamadaki bütün kayıplar giderilirse en çok 80 ambalaja ulaşılır. Yüzde 90 hedefi için ilk aşamanın da değişmesi gerekir."
  },
  "title": "Geri Kazanımda Toplama ve Ayırma",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yirmi balyanın onunu tesise taşı. Ayırma verimi %90 ise mahalledeki ambalajların neden yalnız %45’i çıkışa ulaşıyor? Bantta her balyayı izle.",
  "hook": "Ayırma tesisi gelen ambalajların %90’ını geri kazandığını söylüyor. Mahalle ise bir tonun yalnız 450 kilogramının çıkışa ulaştığını bildiriyor. İki ölçüm nasıl aynı anda doğru olabilir?",
  "bigIdea": "Toplama oranı mahallede oluşan kütleyi, ayırma verimi toplanan kütleyi temel alır. Birinci aşamadan çıkan, ikinciye girer. İki oranı çarptığında başlangıcın ne kadarının hedef çıkışa ulaştığını bulursun.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Toplanan payı seç</a>. Animasyonda toplama oranı %50 idi. Burada bu oranı değiştir. İki ayırma hattının aynı miktarda girdiyle ne üreteceğini karşılaştır.",
    "experiments": [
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
    "title": "Hedeften başlangıca geri yürü",
    "prompt": "Mahalle 1.000 kg ambalajdan en az 540 kg geri kazanmak istiyor. %90 ve %60 verimli hatların her birine en az ne kadar malzeme göndermelisin?",
    "steps": [
      "İlk hatta gerekli girişi 540 / 0,90 = 600 kg olarak bulursun.",
      "İkinci hatta 540 / 0,60 = 900 kg gerekir.",
      "Girişleri başlangıçtaki 1.000 kg ile karşılaştır. Gerekli toplama oranları sırasıyla %60 ve %90."
    ],
    "result": "İki hatta da hedef mümkün. Düşük verimli hatta aynı çıkış için 300 kg daha fazla ambalaj toplaman gerekir."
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
      "question": "500 kg toplanıp 300 kg ayrılıyorsa ayırma verimi kaçtır?",
      "options": [
        "%30",
        "%50",
        "%60"
      ],
      "answer": 2,
      "explanation": "Ayırma hattının girişi 500 kg. 300/500 oranı %60 eder."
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
      "question": "Bantta hâlâ 100 kg var. Diğer üç bölmenin toplamı kaç olmalı?",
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
  }
};
