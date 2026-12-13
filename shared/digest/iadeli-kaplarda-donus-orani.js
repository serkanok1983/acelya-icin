window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iadeli-kaplarda-donus-orani"] = {
  "slug": "iadeli-kaplarda-donus-orani",
  "predict": "Son iadeden sonra iki rafta ortalama kaçar kap kalmasını beklersin?",
  "transfer": {
    "prompt": "Bir şenlikte 400 bardaktan her turda dörtte üçünün geri gelmesi bekleniyor. İki turda toplam 200 bardak kaybetmeyi mi beklersin?",
    "answer": "İlk tur sonunda elinde ortalama 300 bardak kalır. İkinci turda bunların dörtte birini, yani 75 bardağı daha kaybetmeyi beklersin. İki turdaki beklenen kayıp 175 bardaktır."
  },
  "title": "İadeli Kapların İkinci Yolculuğu",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Her kullanımda kapların onda biri dönmezse beşinci kullanıma ilk partinin ne kadarı ulaşır? Aynı dönüş olasılığı her turda kalan kaplara uygulanır.",
  "hook": "Bir şenlikte herkes içeceğini geri dönüşlü bir kapta alıyor. Her turun sonunda eksilen kapların yerine yenisini koymazsan dönüş oranındaki küçük bir fark birkaç tur sonra ne kadar büyür?",
  "bigIdea": "Aynı dönüş olasılığı her turda kalan kaplara uygulanır. Bir başlangıç partisinden sonraki tura ulaşması beklenen kap sayısı tur sayısıyla üstel azalır.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">İadeli Kapların İkinci Yolculuğu grafiğine dön</a>. Yatay eksen tamamlanan iade turu (tur), düşey eksen kap. Kesikli çizgi %70 iade olasılığı durumunu gösterir.",
    "experiments": [
      {
        "title": "İki eşit başlangıç partisi",
        "predict": "Sıfırıncı turda iki sistemin neden aynı başlangıç sayısı vardır?",
        "do": "“Tamamlanan iade turu” sürgüsünde 0 tur değerini seç. %90 iade olasılığı ile %70 iade olasılığı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Tamamlanan iade turu 0 tur değerinde %90 iade olasılığı için 100 kap, %70 iade olasılığı için 100 kap okunur.",
        "explain": "Kapların hiçbiri bir iade sürecinden geçmediği için iki sistem ilk anda aynı yüz kapla başlar."
      },
      {
        "title": "İadenin ikinci turu",
        "predict": "İkinci turda geri gelmeyen sayıyı ilk yüz kaba göre mi hesaplarsın?",
        "do": "“Tamamlanan iade turu” sürgüsünde 2 tur değerini seç. %90 iade olasılığı ile %70 iade olasılığı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Tamamlanan iade turu 2 tur değerinde %90 iade olasılığı için 81 kap, %70 iade olasılığı için 49 kap okunur.",
        "explain": "İkinci tur ilk turu geçen kaplara uygulanır. İade yüzdelerini toplamak yerine olasılıkları çarpmak gerekir."
      },
      {
        "title": "Beşinci kullanıma ulaşmak",
        "predict": "Dört iade turundan sonra beşinci kullanıma hangi pay kalır?",
        "do": "“Tamamlanan iade turu” sürgüsünde 4 tur değerini seç. %90 iade olasılığı ile %70 iade olasılığı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Tamamlanan iade turu 4 tur değerinde %90 iade olasılığı için 65,61 kap, %70 iade olasılığı için 24,01 kap okunur.",
        "explain": "Dördüncü iade tamamlandığında kalan kaplar beşinci kez kullanılabilir. Yüzde doksan sisteminde beklenen pay %65,61'dir."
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
    "title": "İadenin ikinci turu",
    "prompt": "Bir iade sistemine yüz sağlam kapla başla. Her kullanım sonunda kaplar bir sistemde %90, diğerinde %70 olasılıkla geri geliyor. Eksilen kapların yerine yenisi alınmıyor. Seçilen tur sonunda geri dönmüş kapların beklenen sayısını karşılaştır. Tamamlanan iade turu 2 tur için %90 iade olasılığı ve %70 iade olasılığı değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Tamamlanan iade turu 2 tur için iki durumu aynı birimle yaz. n tur sonunda beklenen iade = 100 × pⁿ. İlk kullanımdan önce hiçbir iade çevrimi tamamlanmadığı için n = 0 noktasında 100 kap vardır.",
      "İki iade turundan sonra yüksek dönüşte 100 × 0,9² = 81, diğerinde 100 × 0,7² = 49 kap kalması beklenir.",
      "Çizelgenin 2 tur satırında hesabı denetle. %90 iade olasılığı için 81 kap, %70 iade olasılığı için 49 kap okunur."
    ],
    "result": "%90 iade olasılığı için 81 kap, %70 iade olasılığı için 49 kap okunur. İkinci tur ilk turu geçen kaplara uygulanır. İade yüzdelerini toplamak yerine olasılıkları çarpmak gerekir."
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
      "question": "Yüksek dönüş sisteminde beşinci kullanıma ulaşmak için kaç iade gerekir?",
      "options": [
        "Dört",
        "Beş",
        "Bir"
      ],
      "answer": 0,
      "explanation": "Aynı dönüş olasılığı her turda kalan kaplara uygulanır. Bir başlangıç partisinden sonraki tura ulaşması beklenen kap sayısı tur sayısıyla üstel azalır. İkinci tur ilk turu geçen kaplara uygulanır. İade yüzdelerini toplamak yerine olasılıkları çarpmak gerekir."
    },
    {
      "question": "İadeli Kapların İkinci Yolculuğu örneğinde Tamamlanan iade turu 0 tur iken “%70 iade olasılığı” için hangi değer elde edilir?",
      "options": [
        "100 kap",
        "150 kap",
        "250 kap"
      ],
      "answer": 0,
      "explanation": "n tur sonunda beklenen iade = 100 × pⁿ. İlk kullanımdan önce hiçbir iade çevrimi tamamlanmadığı için n = 0 noktasında 100 kap vardır. %90 iade olasılığı için 100 kap, %70 iade olasılığı için 100 kap okunur."
    },
    {
      "question": "İadeli Kapların İkinci Yolculuğu örneğinde Tamamlanan iade turu 4 tur iken “%90 iade olasılığı” için hangi değer elde edilir?",
      "options": [
        "65,61 kap",
        "98,415 kap",
        "164,025 kap"
      ],
      "answer": 0,
      "explanation": "n tur sonunda beklenen iade = 100 × pⁿ. İlk kullanımdan önce hiçbir iade çevrimi tamamlanmadığı için n = 0 noktasında 100 kap vardır. %90 iade olasılığı için 65,61 kap, %70 iade olasılığı için 24,01 kap okunur."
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
  "revision": "Aralık 2026"
};
