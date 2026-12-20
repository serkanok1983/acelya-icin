window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iadeli-kaplarda-donus-orani"] = {
  "slug": "iadeli-kaplarda-donus-orani",
  "predict": "Son iadeden sonra iki rafta ortalama kaçar kap kalmasını beklersin?",
  "transfer": {
    "prompt": "İlk turda hiçbir kap dönmezse sekiz tur seçmek kullanım sayısını değiştirir mi?",
    "answer": "Yeni kap eklemiyorsam ilk yüz servisin ardından parti tükenir. Sonraki yedi turun hiçbirine kap kalmadığı için toplam yüz olur."
  },
  "title": "İadeli Kapların İkinci Yolculuğu",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yüz kap satın aldın. Üç günde kaç öğün servis edebilirsin? Üç tur seç. Dönüş olasılığını %80’den %100’e çıkarıp ilk sütunu izle.",
  "hook": "Yüz kap satın aldın. Üç günde kaç öğün servis edebilirsin? İlk gün bütün kaplar rafta. İkinci gün yalnız geri gelenlerle servis yapabilirsin. Lokantayı işleten kişi toplam kaç öğün verildiğini, depocu ise son akşam rafta kaç kap olduğunu soruyor. İkisine de aynı sayıyı mı söylersin?",
  "bigIdea": "Bir turun sonundaki iadeler sonraki turun başlangıcını oluşturur. Toplam kullanım sayısını bulmak için her turun başında elde olan kapları toplarız.",
  "story": [
    "Bir iade sistemine yüz sağlam kapla başla. Her kullanım sonunda kaplar bir sistemde %90, diğerinde %70 olasılıkla geri geliyor. Eksilen kapların yerine yenisi alınmıyor. Seçilen tur sonunda geri dönmüş kapların beklenen sayısını karşılaştır. Sıfırıncı turda iki sistemin neden aynı başlangıç sayısı vardır?",
    "Bir kafe iade sisteminde kayıp oranı ilk kullanımdan sonra değişiyorsa tek bir genel oran yerine hangi tur bazlı kayıtlar gerekir? Her turdaki geri dönüş bağımsız ve aynı olasılıktadır. Hesap beklenen sayıyı verir. Gerçek küçük bir partide gözlenen sayı tamdır ve bu beklentiden ayrılabilir. Dört iade turundan sonra beşinci kullanıma hangi pay kalır?"
  ],
  "core": [
    {
      "heading": "İade olasılığı",
      "body": "Bir kullanım sonunda kabın sisteme geri dönme şansı. Aynı dönüş olasılığı her turda kalan kaplara uygulanır. Bir başlangıç partisinden sonraki tura ulaşması beklenen kap sayısı tur sayısıyla üstel azalır.",
      "formula": "n tur sonunda beklenen iade = 100 × pⁿ. İlk kullanımdan önce hiçbir iade çevrimi tamamlanmadığı için n = 0 noktasında 100 kap vardır."
    },
    {
      "heading": "İadenin ikinci turu",
      "body": "İkinci tur ilk turu geçen kaplara uygulanır. İade yüzdelerini toplamak yerine olasılıkları çarpmak gerekir. İki iade turundan sonra yüksek dönüşte 100 × 0,9² = 81, diğerinde 100 × 0,7² = 49 kap kalması beklenir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Her turdaki geri dönüş bağımsız ve aynı olasılıktadır. Hesap beklenen sayıyı verir. Gerçek küçük bir partide gözlenen sayı tamdır ve bu beklentiden ayrılabilir. Kaybolan veya kullanım dışı kalan kabın yenisiyle karşılanması."
    },
    {
      "heading": "Bir kap, birden çok servis",
      "body": "İlk kullanım kesin. İkinci kullanım için ilk iadeyi, üçüncü için iki iadeyi de beklemek gerekiyor. Her aşamada geri gelme olasılığı r ise ilk üç kullanımın beklenen toplamı kap başına 1 + r + r² olur.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İadenin ikinci turu</strong>",
        "Yüz kapla başlayan iki işletmenin iade oranları %90 ve %70. Yerine yeni kap alınmıyorsa ikinci iade sonunda beklenen sayılar arasındaki fark nedir?",
        "Tamamlanan iade turu 2 tur için iki durumu aynı birimle yaz. n tur sonunda beklenen iade = 100 × pⁿ. İlk kullanımdan önce hiçbir iade çevrimi tamamlanmadığı için n = 0 noktasında 100 kap vardır.",
        "İki iade turundan sonra yüksek dönüşte 100 × 0,9² = 81, diğerinde 100 × 0,7² = 49 kap kalması beklenir.",
        "Çizelgenin 2 tur satırında hesabı denetle. %90 iade olasılığı için 81 kap, %70 iade olasılığı için 49 kap okunur.",
        "%90 iade olasılığı için 81 kap, %70 iade olasılığı için 49 kap okunur. İkinci tur ilk turu geçen kaplara uygulanır. İade yüzdelerini toplamak yerine olasılıkları çarpmak gerekir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#raf-omru\">Bir partinin toplam kullanımını say</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Bir partinin toplam kullanımını say",
        "id": "deney-raf-omru",
        "predict": "Yüz kapla başlarsak ve her turda kapların %80’i dönerse ilk üç turda toplam 300 kullanıma ulaşır mıyız?",
        "do": "Üç tur seç. Dönüş olasılığını %80’den %100’e çıkarıp ilk sütunu izle.",
        "observe": "İlk sütun değişmez. Sonraki sütunlar yükselir ve toplam 244’ten 300’e çıkar.",
        "explain": "Eldeki her kabın bir turda bir kez kullanıldığını kabul ediyoruz. Kesirli sayılar çok sayıda benzer partinin ortalamasını ifade eder."
      },
      {
        "title": "İki eşit başlangıç partisi",
        "predict": "Sıfırıncı turda iki sistemin neden aynı başlangıç sayısı vardır?",
        "do": "“Tamamlanan iade turu” sürgüsünde 0 tur değerini seç. %90 iade olasılığı ile %70 iade olasılığı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Tamamlanan iade turu 0 tur değerinde %90 iade olasılığı için 100 kap, %70 iade olasılığı için 100 kap okunur.",
        "explain": "Kapların hiçbiri bir iade sürecinden geçmediği için iki sistem ilk anda aynı yüz kapla başlar.",
        "id": "deney-iki-esit-baslangic-partisi"
      },
      {
        "title": "İadenin ikinci turu",
        "predict": "İkinci turda geri gelmeyen sayıyı ilk yüz kaba göre mi hesaplarsın?",
        "do": "“Tamamlanan iade turu” sürgüsünde 2 tur değerini seç. %90 iade olasılığı ile %70 iade olasılığı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Tamamlanan iade turu 2 tur değerinde %90 iade olasılığı için 81 kap, %70 iade olasılığı için 49 kap okunur.",
        "explain": "İkinci tur ilk turu geçen kaplara uygulanır. İade yüzdelerini toplamak yerine olasılıkları çarpmak gerekir.",
        "id": "deney-iadenin-ikinci-turu"
      },
      {
        "title": "Beşinci kullanıma ulaşmak",
        "predict": "Dört iade turundan sonra beşinci kullanıma hangi pay kalır?",
        "do": "“Tamamlanan iade turu” sürgüsünde 4 tur değerini seç. %90 iade olasılığı ile %70 iade olasılığı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Tamamlanan iade turu 4 tur değerinde %90 iade olasılığı için 65,61 kap, %70 iade olasılığı için 24,01 kap okunur.",
        "explain": "Dördüncü iade tamamlandığında kalan kaplar beşinci kez kullanılabilir. Yüzde doksan sisteminde beklenen pay %65,61'dir.",
        "id": "deney-besinci-kullanima-ulasmak"
      }
    ]
  },
  "wow": [
    {
      "title": "İki eşit başlangıç partisi",
      "body": "Kapların hiçbiri bir iade sürecinden geçmediği için iki sistem ilk anda aynı yüz kapla başlar. %90 iade olasılığı için 100 kap, %70 iade olasılığı için 100 kap okunur."
    },
    {
      "title": "İadenin ikinci turu",
      "body": "İkinci tur ilk turu geçen kaplara uygulanır. İade yüzdelerini toplamak yerine olasılıkları çarpmak gerekir. %90 iade olasılığı için 81 kap, %70 iade olasılığı için 49 kap okunur."
    },
    {
      "title": "Beşinci kullanıma ulaşmak",
      "body": "Dördüncü iade tamamlandığında kalan kaplar beşinci kez kullanılabilir. Yüzde doksan sisteminde beklenen pay %65,61'dir. %90 iade olasılığı için 65,61 kap, %70 iade olasılığı için 24,01 kap okunur."
    }
  ],
  "worked": {
    "title": "Kaç öğün çıktı?",
    "prompt": "Yüz kap ve %80 dönüş olasılığıyla üç turda kaç kullanım beklersin?",
    "steps": [
      "İlk servis yüz kapla yapılır.",
      "İkinci serviste 100 × 0,8 = 80 kap beklersin.",
      "Üçüncü serviste 80 × 0,8 = 64 kap kalır."
    ],
    "result": "100 + 80 + 64 = 244 kullanım. Üçüncü turun sonundaki 51,2 beklenen iadeyi dördüncü servis yoksa toplama eklemeyiz."
  },
  "misconceptions": [
    {
      "myth": "Her turda ilk partinin yüzde onu eksilir.",
      "truth": "Sabit olasılık modelinde kayıp o turdaki kalan kaplara uygulanır."
    },
    {
      "myth": "Beklenen 24,01 kap gerçek bir parti kaydıdır.",
      "truth": "Bu sayı bir ortalama tahminidir, gözlemde kaplar tam sayılıdır."
    }
  ],
  "glossary": [
    {
      "term": "İade olasılığı",
      "definition": "Bir kullanım sonunda kabın sisteme geri dönme şansı."
    },
    {
      "term": "Başlangıç partisi",
      "definition": "Yeni kap katılmadan gözlenen ilk ürün grubu."
    },
    {
      "term": "Beklenen sayı",
      "definition": "Aynı koşullarda çok kez tekrarlanan partilerin ortalama sayısı."
    },
    {
      "term": "İade turu",
      "definition": "Kullanımdan sonraki geri verme adımının bir kez tamamlanması."
    },
    {
      "term": "Yenileme",
      "definition": "Kaybolan veya kullanım dışı kalan kabın yenisiyle karşılanması."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir kafe iade sisteminde kayıp oranı ilk kullanımdan sonra değişiyorsa tek bir genel oran yerine hangi tur bazlı kayıtlar gerekir? Her turdaki geri dönüş bağımsız ve aynı olasılıktadır. Hesap beklenen sayıyı verir. Gerçek küçük bir partide gözlenen sayı tamdır ve bu beklentiden ayrılabilir."
    ],
    "topics": [
      "İade olasılığı",
      "Beklenen sayı",
      "Yenileme"
    ]
  },
  "quiz": [
    {
      "question": "Birinci turu neden iade olasılığıyla çarpmıyoruz?",
      "options": [
        "Başlangıçtaki kaplar zaten elde",
        "İlk iadeler sayılmaz",
        "İade oranı her zaman %100"
      ],
      "answer": 0,
      "explanation": "İadeyi ilk kez servisin sonunda bekleriz. Bu dönüş ikinci turu etkiler."
    },
    {
      "question": "Yüz kapla başladın. Henüz hiçbir tur tamamlanmamışken %70 iade oranlı rafta kaç kap var?",
      "options": [
        "100 kap",
        "150 kap",
        "250 kap"
      ],
      "answer": 0,
      "explanation": "İlk iade henüz yapılmadı. Her iki rafta da yüz kap var. İade olasılığının etkisini birinci turdan sonra görürsün."
    },
    {
      "question": "Yüz kap ve her turda %90 dönüş olasılığıyla dördüncü iade sonunda beklenen sayı kaçtır?",
      "options": [
        "65,61 kap",
        "98,415 kap",
        "164,025 kap"
      ],
      "answer": 0,
      "explanation": "Her turda önceki sayıyı 0,9 ile çarp. Beklenen sayılar sırayla 90, 81, 72,9 ve 65,61 olur. Tek bir denemede sayacağın kaplar ise tam sayıdır."
    }
  ],
  "next": [
    {
      "href": "bilesik-buyume-ve-geometrik-ortalama.html",
      "title": "Bileşik Değişimde Geometrik Ortalama",
      "why": "Bileşik Değişimde Geometrik Ortalama dersindeki örneği bu çalışmada kullandığın iade olasılığı kavramıyla ilişkilendir."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Üretim Planlama dersindeki örneği bu çalışmada kullandığın iade olasılığı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "BM Çevre Programı · Yeniden kullanım sistemleri",
      "url": "https://wedocs.unep.org/items/35aa90cd-7536-41d2-a0fa-804872badf6e",
      "note": "Ürünlerin iade edilerek yeniden kullanıldığı sistemlerin işleyişini ve koşullarını açıklar."
    },
    {
      "title": "EPA · Malzeme yönetimi sıralaması",
      "url": "https://www.epa.gov/smm/sustainable-materials-management-non-hazardous-materials-and-waste-management-hierarchy",
      "note": "Kaynağında azaltma, tekrar kullanım ve geri dönüşüm arasındaki işlev farklarını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yüz kap satın aldın. Üç günde kaç öğün servis edebilirsin?",
    "intro": "İlk gün bütün kaplar rafta. İkinci gün yalnız geri gelenlerle servis yapabilirsin. Lokantayı işleten kişi toplam kaç öğün verildiğini, depocu ise son akşam rafta kaç kap olduğunu soruyor. İkisine de aynı sayıyı mı söylersin?",
    "lens": "İki rafı aynı tur sonunda karşılaştır. Bir sonraki turu başlatacak kapların sayısını, ilk yüz kapla karıştırma.",
    "practice": "Aynı kabı kaç kez kullandın?",
    "takeaway": "Bir turun sonundaki iadeler sonraki turun başlangıcını oluşturur. Toplam kullanım sayısını bulmak için her turun başında elde olan kapları toplarız."
  },
  "moments": {
    "3 tur": {
      "at": 950,
      "question": "Üç iade sonunda iki rafta neden başlangıçtaki farktan çok daha büyük bir fark var?",
      "description": "İlk başta her rafta yüz kap vardı. Üçüncü iade sonunda beklentiler 72,9 ve 34,3 kap olur."
    },
    "5 tur": {
      "at": 950,
      "question": "Beşinci iadede %70’lik rafın beşte birinden fazlası kaldı mı?",
      "description": "100 × 0,7⁵ yaklaşık 16,81 eder. Yüz kabın beşte biri olan 20’nin altındayız."
    }
  }
};
