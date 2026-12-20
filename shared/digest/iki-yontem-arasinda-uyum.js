window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-yontem-arasinda-uyum"] = {
  "slug": "iki-yontem-arasinda-uyum",
  "predict": "İki cetvelin ortalama farkı sıfır çıkarsa her bir parçada en çok 1 mm fark olacağından emin olabilir misin?",
  "transfer": {
    "prompt": "İki cetvelde de aynı sıfır hatası varsa farkları inceleyerek bunu yakalayabilir misin?",
    "answer": "Hayır. Her okumaya aynı miktar eklenirse çıkarma bu payı yok eder. Bilinen bir uzunlukla ayrıca karşılaştırmam gerekir."
  },
  "title": "İki Ölçüm Yönteminde Uyum",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Ortalama fark sıfırken kapak niçin kutuya oturmaz? Sınırı 1 mm’de tut. B’ye önce sıfır, sonra 1 mm ekle. Kırmızı noktaları izle.",
  "hook": "Ortalama fark sıfırken kapak niçin kutuya oturmaz? Atölye aynı beş parçayı iki cetvelle ölçüyor. Bir cetvel ilk parçada iki milimetre eksik, sonuncuda iki milimetre fazla gösterdi. Hesapta birbirini götüren hatalar, parçaları birleştirirken de birbirini giderir mi?",
  "bigIdea": "Uyumu değerlendirirken aynı parça için iki okumayı çıkar. Farkların ortalamasını ve kullanım amacına göre belirlenen sınırı aşan parçaları ayrı ayrı incele.",
  "story": [
    "İlk parçayı eline al. A cetveline göre 18 mm, B cetveline göre 16 mm. İkinci okuma ilkinden 2 mm daha küçük. Son parçadaysa A ile 16 mm, B ile 18 mm buluyorsun. İki cetveli toplu olarak değerlendirirsen birinin eksiğini ötekinin fazlası kapatıyor. Ama ilk parçanın sığacağı yuvayı açarken son parça işine yaramaz.",
    "Önce işin hangi farkı kaldıracağını belirle. Burada iki cetvelin aynı parça için verdiği değerler en fazla 1 mm ayrılsın istiyoruz. Animasyondaki yeşil bant bu kararı gösteriyor. Bir noktanın çizginin üzerinde olması yeterli. Beş noktayı tek tek sayınca ortalamanın sakladığı ayrıntı ortaya çıkacak."
  ],
  "core": [
    {
      "heading": "Önce parçaları eşleştir",
      "body": "Bir cetvelin sonuçlarını küçükten büyüğe dizip ötekininkilerle sırayla çıkarırsan farklı parçaları eşleştirebilirsin. Aynı parçanın A ve B ölçümlerini yan yana tut. Çıkarma sırasını baştan seç ve her satırda buna uy. Pozitif bir fark burada B’nin daha uzun ölçtüğü anlamına gelir.",
      "formula": "d = B − A",
      "formulaNote": "İlk parçadaki 16 − 18 = −2 mm değeri B’nin A’dan 2 mm kısa okuduğunu söylüyor."
    },
    {
      "heading": "Ortalama neyi görünmez kılar?",
      "body": "Farklar −2, −1, 0, +1 ve +2 mm. Uçlardaki iki değer birbirini götürür. İçteki iki değer için de aynı durum geçerli. Ortalama sıfır buldun. Fakat iki cetvelin tam aynı değeri verdiği yalnız bir satır var. Bu yüzden ortalamaya ek olarak farkın büyüklüğünü de ölç.",
      "formula": "(2 + 1 + 0 + 1 + 2) / 5 = 1,2 mm",
      "formulaNote": "Bu kez işareti kaldırdık. Ortalama mutlak fark 1,2 mm. Tek tek farkların en büyüğü ise mutlak değerce 2 mm."
    },
    {
      "heading": "Hep aynı miktar mı ekleniyor?",
      "body": "B’ye sabit 1 mm ekle. Bütün farklar birer milimetre büyür. Ama ortalama da aynı miktarda arttığı için her farkın ortalamaya göre konumu korunur. Ortalama kaymayı düzeltmek bu örnekte kolay. Farkların genişliğini küçültmek içinse ölçümlerin neden parça parça değiştiğini incelemek gerekir."
    },
    {
      "heading": "Sınırı ölçmeden önce koy",
      "body": "B cetvelinden A’yı çıkarınca eksi işaret B’nin daha küçük okuduğunu gösterir. Uyum için iki yönü de denetlersin. Sınır 1 mm ise −1 ve +1 kabul edilir. Buradaki sınırı atölye belirliyor. Beş farkın dağılımından hesaplamıyoruz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki ayrı ortalama aynı şeyi söyler mi?</strong>",
        "B’nin her okumasına 1 mm ekle. Ortalama farkı ve kabul edilen parça sayısını bul. Sonra mutlak farkların ortalamasını hesapla.",
        "Eski farkların her birine 1 ekle. −1, 0, +1, +2 ve +3 mm elde edersin.",
        "Toplam +5 mm. Beşe bölünce ortalama +1 mm çıkar. İlk üç farkın büyüklüğü en çok 1 mm.",
        "İşaretleri kaldırırsan toplam 1 + 0 + 1 + 2 + 3 = 7 mm olur. Beşe bölerek 1,4 mm bulursun.",
        "Ortalama fark +1 mm, ortalama mutlak fark 1,4 mm. Üç parça sınırı karşılıyor."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#uyum-bandi\">Kaç parça sınırı aştı?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kaç parça sınırı aştı?",
        "id": "deney-uyum-bandi",
        "predict": "Ortalama fark sıfırsa beş parçanın hepsi 1 mm’lik sınıra uyar mı?",
        "do": "Sınırı 1 mm’de tut. B’ye önce sıfır, sonra 1 mm ekle. Kırmızı noktaları izle.",
        "observe": "Her iki ayarda üç parça uyuyor. Dışarıda kalan parçalar değişiyor.",
        "explain": "Yukarıdan aşağıya ilk parçadan sonuncuya gidiyorsun. Kesikli çizgi ortalama farkı, yeşil alan izin verilen aralığı gösteriyor."
      },
      {
        "id": "deney-negatif-kayma",
        "title": "Kısa okuyan cetvel",
        "predict": "B’nin her okumasından 3 mm çıkarırsan beş farkın kaçı negatif kalır?",
        "do": "Kaymayı −3 mm seç. En sağdaki noktanın sıfıra göre konumunu ve sarı çizginin değerini oku.",
        "observe": "Bütün farklar negatif. Farklar −5 mm’den −1 mm’ye kadar uzanıyor. Ortalama fark −3 mm.",
        "explain": "Başta en büyük fark +2 mm idi. Ondan bile 3 mm çıkarırsan −1 mm kalır. Aynı miktarı her satırdan çıkardığında ortalama da 3 mm sola kayar."
      },
      {
        "id": "deney-merkezde-dengelenme",
        "title": "İşaretlerin dengesi",
        "predict": "Sarı çizgi sıfırda duruyorsa beş noktadan kaçının da sıfır üzerinde olacağını düşünüyorsun?",
        "do": "Kaymayı 0 mm seç. Sıfırdaki noktayı bul ve geri kalanların sıfıra uzaklıklarını oku.",
        "observe": "Yalnız üçüncü nokta sıfırda. İki yanda birer nokta 1 mm, birer nokta 2 mm uzakta. Ortalama fark 0 mm.",
        "explain": "İlk ve son parçanın farkları −2 ile +2 mm. Bunlar ortalamada birbirini götürse de her ikisi de seçtiğimiz 1 mm sınırının dışında."
      },
      {
        "id": "deney-sabit-yontem-yanliligi",
        "title": "Bir ayarla hepsini kurtarabilir misin?",
        "predict": "Bir kayma seçerek bütün farkları −1 ile +1 mm arasına sığdırmak mümkün mü?",
        "do": "Kaymayı önce +1 mm, sonra +3 mm yap. Her adımda en soldaki ve en sağdaki noktaların konumlarını karşılaştır.",
        "observe": "Uçlar önce −1 ve +3 mm, sonra +1 ve +5 mm. İki durumda da aralarında 4 mm var.",
        "explain": "Kabul aralığı yalnızca 2 mm genişliğinde. Sabit bir düzeltme 4 mm genişliğindeki diziyi tek parça hâlinde kaydırır. Bu örnekte bütün noktaları aralığa sokamazsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Çok iyi birlikte değişebilirler",
      "body": "B her parçaya tam 4 mm eklesin. A’nın ölçüleri farklıysa iki dizinin korelasyonu 1 çıkar. Yine de ±1 mm koşulunu sağlayan tek bir çift bile yoktur."
    },
    {
      "title": "Aynı sayı, başka parçalar",
      "body": "Kayma 0 iken 2, 3 ve 4 numaralı parçalar sınırı karşılıyor. B’ye 1 mm ekleyince bu kez 1, 2 ve 3 geçiyor. Yalnız kaç parça geçti diye sorsan bu değişimi kaçırırdın."
    },
    {
      "title": "Hangi cetvel doğru?",
      "body": "İki cetvelin birbirinden ne kadar ayrıldığını buldun. Hangisinin gerçek uzunluğa daha yakın okuduğunu belirlemek için uzunluğunu bağımsız olarak bildiğin bir parçaya ihtiyacın var."
    }
  ],
  "worked": {
    "title": "İki uçta iki sorun",
    "prompt": "Farklar −2, −1, 0, +1 ve +2 mm. En çok 1 mm farka izin verirsen kaç parça uyar?",
    "steps": [
      "Beş farkın toplamı sıfır, ortalaması da sıfır.",
      "−2 ve +2 değerlerinde mutlak fark 2 mm.",
      "Geri kalan üç farkın büyüklüğü 1 mm’yi aşmıyor."
    ],
    "result": "Beş parçadan üçü sınır içinde. Ortalama tek başına sorunlu iki parçayı göstermedi."
  },
  "misconceptions": [
    {
      "myth": "Ortalama fark sıfırsa iki cetvel aynı sonucu verir.",
      "truth": "İlk parçada −2 mm, son parçada +2 mm fark ortalamada kaybolur. Bu iki parçanın hiçbirinde ölçümler eşit değil."
    },
    {
      "myth": "Bütün farkları aynı miktarda kaydırmak ölçümleri birbirine yaklaştırır.",
      "truth": "Ortalama farkı sıfıra taşıyabilirsin ama en büyük ve en küçük farkın arasındaki uzaklık değişmez."
    }
  ],
  "glossary": [
    {
      "term": "Yöntem farkı",
      "definition": "Aynı parçada iki yöntemle elde edilen değerlerin yönlü farkı."
    },
    {
      "term": "Sabit kayma",
      "definition": "Her ölçüme aynı miktarda eklenen veya çıkarılan fark."
    },
    {
      "term": "Uyum",
      "definition": "İki ölçüm yönteminin gereken tolerans içinde benzer değerler vermesi."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Her ölçüm çiftinin ortalamasını yatay, farkını düşey eksene yerleştirmeyi dene. Böylece parçanın boyu arttıkça yöntemlerin ayrılıp ayrılmadığını görebilirsin. Bu beş noktanın başka boylardaki parçaları ne kadar iyi temsil ettiğini anlamak için daha çok örnek gerekir."
    ],
    "topics": [
      "Yöntem farkı",
      "Sabit kayma",
      "Uyum"
    ]
  },
  "quiz": [
    {
      "question": "B cetveline 1 mm eklemek farkların açıklığını nasıl değiştirir?",
      "options": [
        "Bir milimetre azaltır",
        "Açıklığı değiştirmez",
        "İki milimetre artırır"
      ],
      "answer": 1,
      "explanation": "En büyük ve en küçük fark birlikte 1 mm artar. Aralarındaki uzaklık korunur."
    },
    {
      "question": "Her B okumasına 1 mm eklemek hangi niceliği aynı bırakır?",
      "options": [
        "Ortalama farkı",
        "En büyük farkı",
        "Farkların açıklığını"
      ],
      "answer": 2,
      "explanation": "İki uç da 1 mm sağa gittiği için aralarında aynı mesafe kalır."
    },
    {
      "question": "Farklar −2, −1, 0, +1 ve +2 mm. Sınırlar dâhil ±1 mm aralığında kaç parça var?",
      "options": [
        "Üç parça",
        "İki parça",
        "Beş parça"
      ],
      "answer": 0,
      "explanation": "−1, 0 ve +1 değerleri bu aralıkta yer alıyor. Uçtaki iki fark sınırı aşıyor."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Ölçtüğün beş parçanın hangi büyüklükleri temsil ettiğini belirle."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Örneklemden elde ettiğin ortalama farkın belirsizliğini incele."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm",
      "title": "NIST · Paired observations",
      "note": "Eşleştirilmiş gözlemler arasındaki farkların nasıl incelendiğini açıklar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm",
      "title": "NIST · Calibration",
      "note": "Karşılaştırma ölçümleriyle bir ölçüm sisteminin kalibrasyonunu ele alır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Hizalı": {
      "at": 600,
      "question": "İlk üç parçadan kaçı sınırı karşıladı? Ortalama fark aralıkta kalsa da dışarıda bir nokta var mı?",
      "description": "−2, −1 ve 0 mm farklarının ortalaması −1 mm. İkinci ve üçüncü parçalar sınırı karşılıyor, birinci karşılamıyor."
    },
    "Bir birim ötelenmiş": {
      "at": 600,
      "question": "Üçüncü parçayı ölçünce ortalama fark neden tam sıfıra geldi?",
      "description": "İlk üç fark −1, 0 ve +1 mm. Üçü de aralıkta ama yalnız ikinci parçada iki cetvelin ölçüleri aynı."
    }
  },
  "reading": {
    "question": "Ortalama fark sıfırken kapak niçin kutuya oturmaz?",
    "intro": "Atölye aynı beş parçayı iki cetvelle ölçüyor. Bir cetvel ilk parçada iki milimetre eksik, sonuncuda iki milimetre fazla gösterdi. Hesapta birbirini götüren hatalar, parçaları birleştirirken de birbirini giderir mi?",
    "lens": "İlk ve son noktaların işaretini karşılaştır. Ortalama çizgisi izin verilen alandayken hangi noktalar dışarıda kalıyor?",
    "practice": "Ortalama ile tekil farkı ayır",
    "takeaway": "Uyumu değerlendirirken aynı parça için iki okumayı çıkar. Farkların ortalamasını ve kullanım amacına göre belirlenen sınırı aşan parçaları ayrı ayrı incele."
  }
};
