window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["toplama-oncesi-yuvarlama"] = {
  "predict": "Yuvarlamayı en sona bıraktığında beş levhanın toplamı ne kadar değişecek?",
  "transfer": {
    "prompt": "Bir koşucunun üç turu da 12,46 saniye sürdü. Her turu saniyenin onda birine yuvarlayarak toplarsan resmî toplamı önce hesaplayıp sonra yuvarlayan hakemle aynı sonucu bulur musun?",
    "answer": "Tur başına 12,5 saniye yazarsan toplam 37,5 saniye olur. Tam sürelerin toplamı 37,38 saniyedir ve tek seferde yuvarlandığında 37,4 çıkar. Aynı yöndeki üç küçük fark son basamağı değiştirdi."
  },
  "slug": "toplama-oncesi-yuvarlama",
  "title": "Toplamadan Önce mi Sonra mı Yuvarlamalı?",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Beş parçanın her birini yazarken kısalttığın basamaklar toplamda geri gelir mi?",
  "hook": "Beş parçanın her birini yazarken kısalttığın basamaklar toplamda geri gelir mi?",
  "bigIdea": "Aynı yöndeki ara yuvarlamalar toplamda birikebilir. Kaynak değerleri son işleme kadar korumak işlem sırasının etkisini azaltır.",
  "story": [
    "Bir maketçi aynı uzunluktaki beş çıtayı uç uca ekliyor. Kayıt defteri yalnızca onda bir santimetre gösteriyor. Bir sütunda her çıtayı önce bu hassasiyette yazıp topluyor; diğerinde kaynak ölçümleri koruyup son toplamı yuvarlıyor.",
    "Örnekte yüksek basamaklı değerlerin mevcut olduğunu varsayıyoruz. Cihaz baştan düşük çözünürlükte ölçmüşse sonradan daha fazla rakam yazmak kayıp bilgiyi geri getirmez. Gerçek parçalar eşit olmayınca hatalar kısmen birbirini götürebilir."
  ],
  "core": [
    {
      "heading": "Erken yuvarlama",
      "body": "Her iki yöntemde de en yakın onda bire yuvarla. İlkinde beş eşit yuvarlama hatası aynı yönde birikebilir. İkinci yöntemde yalnızca son gösterim yuvarlanır. Göstergedeki fark ilk yolun sonucu eksi ikinci yolun sonucudur."
    },
    {
      "heading": "Koruma basamağı",
      "body": "Her çıta 1,04 cm ise tek tek raporlama 1,0 cm verir. Beşini toplayınca 5,0 cm elde edilir. Kaynak değerleri topladığında ise 5,20 cm çıkar, onda bire yazımı 5,2 cm'dir. İlk toplam 0,2 cm daha kısadır. 1,08 en yakın onda bir olan 1,1'e çıkar; beş kopya 5,5 eder."
    },
    {
      "heading": "İşaretli fark",
      "body": "Beş kez 1,08 değeri 5,40 eder ve onda bir basamağına yuvarlandığında 5,4 kalır. Aynı uzunluktaki parçalar aynı ara hatayı ürettiği için hatalar birlikte toplanır. Örnekte yüksek basamaklı değerlerin mevcut olduğunu varsayıyoruz."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Beş parçanın her birini yazarken kısalttığın basamaklar toplamda geri gelir mi?",
    "experiments": [
      {
        "title": "Aşağı yuvarlanan çıtalar",
        "predict": "“Her parçanın uzunluğu” için 1,01 cm seçildiğinde erken yuvarlamanın toplam farkı için hangi değeri beklersin?",
        "do": "“Her parçanın uzunluğu” sürgüsünü ilk konuma (1,01 cm) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "İşlem sırası sırasıyla okunduğunda raporlanan toplam (cm) için tabloda şu değerler görülür: Önce yuvarla → 5 cm, Sonda yuvarla → 5,1 cm. Hesabın sonucu -0,1 cm.",
        "explain": "1,08 en yakın onda bir olan 1,1'e çıkar; beş kopya 5,5 eder. Her çıta 1,04 cm ise tek tek raporlama 1,0 cm verir. Beşini toplayınca 5,0 cm elde edilir. Kaynak değerleri topladığında ise 5,20 cm çıkar, onda bire yazımı 5,2 cm'dir. İlk toplam 0,2 cm daha kısadır."
      },
      {
        "title": "Basamağın öteki yanı",
        "predict": "Her parçanın uzunluğu 1,01 cm yerine 1,06 cm olduğunda erken yuvarlamanın toplam farkı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (1,01 cm) oku. Ardından 1,06 cm seçerek aynı göstergeyi karşılaştır.",
        "observe": "Erken yuvarlamanın toplam farkı ilk ayarda -0,1 cm, 1,06 cm seçildiğinde 0,2 cm. İki durumda da hesap kuralı aynı.",
        "explain": "Her iki yöntemde de en yakın onda bire yuvarla. İlkinde beş eşit yuvarlama hatası aynı yönde birikebilir. İkinci yöntemde yalnızca son gösterim yuvarlanır. Göstergedeki fark ilk yolun sonucu eksi ikinci yolun sonucudur."
      },
      {
        "title": "Toplamın son basamağı",
        "predict": "“Her parçanın uzunluğu” için 1,09 cm seçildiğinde elde edeceğin erken yuvarlamanın toplam farkı hangi varsayıma bağlı kalır?",
        "do": "“Her parçanın uzunluğu” sürgüsünde 1,09 cm seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "1,09 cm ayarında erken yuvarlamanın toplam farkı 0 cm olarak okunur. Başlangıç ayarındaki gösterge 0,2 cm idi.",
        "explain": "Örnekte yüksek basamaklı değerlerin mevcut olduğunu varsayıyoruz. Cihaz baştan düşük çözünürlükte ölçmüşse sonradan daha fazla rakam yazmak kayıp bilgiyi geri getirmez. Gerçek parçalar eşit olmayınca hatalar kısmen birbirini götürebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Erken yuvarlama ve başlangıç değeri",
      "body": "“Her parçanın uzunluğu” için 1,01 cm seçildiğinde erken yuvarlamanın toplam farkı -0,1 cm. 1,08 en yakın onda bir olan 1,1'e çıkar; beş kopya 5,5 eder."
    },
    {
      "title": "Koruma basamağı ve karşılaştırma",
      "body": "Her çıta 1,04 cm ise tek tek raporlama 1,0 cm verir. Beşini toplayınca 5,0 cm elde edilir. Kaynak değerleri topladığında ise 5,20 cm çıkar, onda bire yazımı 5,2 cm'dir. İlk toplam 0,2 cm daha kısadır."
    },
    {
      "title": "İşaretli fark ve yorum sınırı",
      "body": "Örnekte yüksek basamaklı değerlerin mevcut olduğunu varsayıyoruz. Cihaz baştan düşük çözünürlükte ölçmüşse sonradan daha fazla rakam yazmak kayıp bilgiyi geri getirmez. Gerçek parçalar eşit olmayınca hatalar kısmen birbirini götürebilir."
    }
  ],
  "worked": {
    "title": "Toplamadan Önce mi Sonra mı Yuvarlamalı? · hesabı kur",
    "prompt": "Basamağın öteki yanı. Beş parçanın her birini yazarken kısalttığın basamaklar toplamda geri gelir mi?",
    "steps": [
      "Her çıta 1,04 cm ise tek tek raporlama 1,0 cm verir.",
      "Beşini toplayınca 5,0 cm elde edilir.",
      "Kaynak değerleri topladığında ise 5,20 cm çıkar, onda bire yazımı 5,2 cm'dir.",
      "İlk toplam 0,2 cm daha kısadır."
    ],
    "result": "Aynı yöndeki ara yuvarlamalar toplamda birikebilir. Kaynak değerleri son işleme kadar korumak işlem sırasının etkisini azaltır."
  },
  "misconceptions": [
    {
      "myth": "Toplamaya girmeden yuvarlamak sonucun basamak sayısını denetlemenin tek yoludur.",
      "truth": "1,08 en yakın onda bir olan 1,1'e çıkar; beş kopya 5,5 eder. Beş kez 1,08 değeri 5,40 eder ve onda bir basamağına yuvarlandığında 5,4 kalır."
    },
    {
      "myth": "Bütün yuvarlama hataları birbirini götürür.",
      "truth": "Örnekte yüksek basamaklı değerlerin mevcut olduğunu varsayıyoruz. Cihaz baştan düşük çözünürlükte ölçmüşse sonradan daha fazla rakam yazmak kayıp bilgiyi geri getirmez. Gerçek parçalar eşit olmayınca hatalar kısmen birbirini götürebilir."
    }
  ],
  "glossary": [
    {
      "term": "Erken yuvarlama",
      "definition": "Ara hesapların son raporlama aşamasından önce daha az basamakla değiştirilmesi."
    },
    {
      "term": "Koruma basamağı",
      "definition": "Ara işlemde sayısal kaybı azaltmak için elde tutulan ek basamak."
    },
    {
      "term": "İşaretli fark",
      "definition": "Karşılaştırılan iki sonucun sırası belirtilerek alınan farkı."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Farklı uzunluktaki beş çıta için yuvarlama hatalarının işaretlerini kaydet. Tüm işaretlerin aynı olmadığı bir listede erken yuvarlama sapması küçülebilir. Bunu garanti saymak yerine ara basamaklara erişimi koruyan bir raporlama düzeni tasarla."
    ],
    "topics": [
      "Erken yuvarlama",
      "Koruma basamağı",
      "İşaretli fark"
    ]
  },
  "quiz": [
    {
      "question": "Her biri 1,08 cm olan beş çıtayı önce onda bire yuvarlayınca toplam nedir?",
      "options": [
        "5,4 cm",
        "5,0 cm",
        "5,5 cm"
      ],
      "answer": 2,
      "explanation": "1,08 en yakın onda bir olan 1,1'e çıkar; beş kopya 5,5 eder."
    },
    {
      "question": "Aynı beş ölçümde tam değerleri toplayıp sonuca onda bir basamak verince ne çıkar?",
      "options": [
        "5,4 cm",
        "5,5 cm",
        "5,8 cm"
      ],
      "answer": 0,
      "explanation": "Beş kez 1,08 değeri 5,40 eder ve onda bir basamağına yuvarlandığında 5,4 kalır."
    },
    {
      "question": "İki toplamdan biri 0,2 cm düşükse bunun kaynağı burada nedir?",
      "options": [
        "Toplama işleminin sıra değiştirmesi",
        "Aynı yöndeki ara yuvarlamaların birikmesi",
        "Santimetre tanımının değişmesi"
      ],
      "answer": 1,
      "explanation": "Aynı uzunluktaki parçalar aynı ara hatayı ürettiği için hatalar birlikte toplanır."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Erken yuvarlama ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Koruma basamağı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    },
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/typeb.html",
      "title": "NIST · Type B evaluation",
      "note": "Çözünürlük veya bir sınırdan standart belirsizlik çıkarma koşullarını verir."
    }
  ],
  "revision": "Aralık 2026"
};
