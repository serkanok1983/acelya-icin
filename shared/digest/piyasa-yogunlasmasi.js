window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["piyasa-yogunlasmasi"] = {
  "predict": "B’den A’ya pay geçtiğinde dört karenin toplam alanı nasıl değişecek?",
  "transfer": {
    "prompt": "İki kasabada da en büyük fırın ekmeğin yarısını satıyor. Kalan yarıyı birinde tek fırın, ötekinde eşit paylı beş fırın satıyor. Yoğunlaşma endeksleri aynı çıkar mı?",
    "answer": "İlk kasabada iki tane 50’nin karesini topladığında 5.000 bulursun. İkincide 50’nin karesine beş tane 10’un karesini eklersin ve sonuç 3.000 olur. En büyük fırının payı aynı kalsa da küçük payların dağılımı endeksi değiştirir."
  },
  "slug": "piyasa-yogunlasmasi",
  "title": "Pazar Payları ve Yoğunlaşma Endeksi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Toplam satış değişmediği hâlde bir pazarın yoğunlaşma endeksi neden yükselir?",
  "hook": "Toplam satış değişmediği hâlde bir pazarın yoğunlaşma endeksi neden yükselir?",
  "bigIdea": "Herfindahl–Hirschman endeksi yüzde cinsinden pazar paylarının karelerini toplar. Büyük bir paya eklenen bir puan daha büyük kare farkı yarattığı için eşit dağılımdan uzaklaşma endeksi yükseltir.",
  "story": [
    "Dört yayınevi aynı tanımlı pazarda satışların yüzde yirmi beşer payına sahip. B’nin payından A’ya puan aktarıldığında C ile D’nin satışı değişmiyor. Hangi firmanın büyüdüğünü ve payların kareleri toplamının nasıl değiştiğini birlikte izle.",
    "Endeksin anlamı pazarın tanımına bağlıdır. Aynı yayınevleri tek tür kitap için ölçüldüğünde ve bütün yayıncılık içinde ölçüldüğünde ayrı paylara sahip olabilir. İndeks tek başına fiyat davranışı veya hukuki sonuç saptamaz."
  ],
  "core": [
    {
      "heading": "Pazar payı",
      "body": "Bir işletmenin satışlarının tanımlanan pazar toplamına oranı. Herfindahl–Hirschman endeksi yüzde cinsinden pazar paylarının karelerini toplar. Büyük bir paya eklenen bir puan daha büyük kare farkı yarattığı için eşit dağılımdan uzaklaşma endeksi yükseltir."
    },
    {
      "heading": "HHI hesabı",
      "body": "Yüzde cinsinden payların karelerinin toplamı. Payları 35, 15, 25 ve 25 olarak yaz. Toplamları yine yüzdür. Kareleri 1.225 + 225 + 625 + 625 = 2.700 eder. İlk durumda dört kez 625 toplamı 2.500’dür."
    },
    {
      "heading": "Yüzde puan",
      "body": "İki yüzde değerinin aritmetik farkını gösteren birim. B’nin payı sıfıra iner. Üç pozitif payla endeks yeniden hesaplanır. Endeksin anlamı pazarın tanımına bağlıdır. Aynı yayınevleri tek tür kitap için ölçüldüğünde ve bütün yayıncılık içinde ölçüldüğünde ayrı paylara sahip olabilir. İndeks tek başına fiyat davranışı veya hukuki sonuç saptamaz."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. B’den A’ya geçen yüzde puan ayarını değiştirince “Pazar payı (%)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "B’den A’ya geçen yüzde puan · 0 puan",
        "predict": "Hiç aktarım yokken dört eşit payın kareleri kaç eder?",
        "do": "“B’den A’ya geçen yüzde puan” ayarını 0 puan olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A = 25 / B = 25 / C = 25 / D = 25. Yüzde payların kareleri toplamı (HHI) 2.500.",
        "explain": "Her firmanın katkısı 625’tir ve dört eşit katkı 2.500 eder."
      },
      {
        "title": "B’den A’ya geçen yüzde puan · 10 puan",
        "predict": "On puan aktarınca iki kare birbirini neden götürmez?",
        "do": "“B’den A’ya geçen yüzde puan” ayarını 10 puan olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A = 35 / B = 15 / C = 25 / D = 25. Yüzde payların kareleri toplamı (HHI) 2.700.",
        "explain": "Kare alma doğrusal değildir. Bir pay büyürken diğerinin eşit miktarda küçülmesi karelerin toplamını korumaz."
      },
      {
        "title": "B’den A’ya geçen yüzde puan · 25 puan",
        "predict": "Bütün 25 puan A’ya geçtiğinde hangi firmalar endekse sıfır katkı yapar?",
        "do": "“B’den A’ya geçen yüzde puan” ayarını 25 puan olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A = 50 / B = 0 / C = 25 / D = 25. Yüzde payların kareleri toplamı (HHI) 3.750.",
        "explain": "B’nin payı sıfıra iner. Üç pozitif payla endeks yeniden hesaplanır."
      }
    ]
  },
  "wow": [
    {
      "title": "Yüzde puan",
      "body": "Hiç aktarım yokken dört eşit payın kareleri kaç eder? Her firmanın katkısı 625’tir ve dört eşit katkı 2.500 eder. Yüzde payların kareleri toplamı (HHI) 2.500."
    },
    {
      "title": "Pazar tanımı",
      "body": "On puan aktarınca iki kare birbirini neden götürmez? Kare alma doğrusal değildir. Bir pay büyürken diğerinin eşit miktarda küçülmesi karelerin toplamını korumaz. Yüzde payların kareleri toplamı (HHI) 2.700."
    },
    {
      "title": "Yoğunlaşma",
      "body": "Bütün 25 puan A’ya geçtiğinde hangi firmalar endekse sıfır katkı yapar? B’nin payı sıfıra iner. Üç pozitif payla endeks yeniden hesaplanır. Yüzde payların kareleri toplamı (HHI) 3.750."
    }
  ],
  "worked": {
    "prompt": "On puan B’den A’ya aktarılırsa yeni endeks başlangıçtan kaç puan yüksek olur?",
    "steps": [
      "Payları 35, 15, 25 ve 25 olarak yaz. Toplamları yine yüzdür.",
      "Kareleri 1.225 + 225 + 625 + 625 = 2.700 eder. İlk durumda dört kez 625 toplamı 2.500’dür."
    ],
    "result": "Endeks 200 puan yükselir. Satış toplamı sabit kalırken yoğunlaşma değişmiştir."
  },
  "misconceptions": [
    {
      "myth": "Endeks yalnız firma sayısına bakar.",
      "truth": "Firma sayısı aynı kalırken payların birbirinden uzaklaşması endeksi artırabilir."
    },
    {
      "myth": "Payları kesir veya yüzde yazmak aynı endeks sayısını verir.",
      "truth": "Yüzdeyle hesaplanan kareler toplamı kesirle hesaplanandan on bin kat büyüktür."
    }
  ],
  "glossary": [
    {
      "term": "Pazar payı",
      "definition": "Bir işletmenin satışlarının tanımlanan pazar toplamına oranı."
    },
    {
      "term": "HHI",
      "definition": "Yüzde cinsinden payların karelerinin toplamı."
    },
    {
      "term": "Yüzde puan",
      "definition": "İki yüzde değerinin aritmetik farkını gösteren birim."
    },
    {
      "term": "Pazar tanımı",
      "definition": "Ürün, yer ve dönem bakımından karşılaştırılan kapsam."
    },
    {
      "term": "Yoğunlaşma",
      "definition": "Satışların az sayıda katılımcıda toplanma derecesi."
    }
  ],
  "bridge": {
    "body": "Bir pazar çalışmasında önce payların aynı dönemi ve aynı ürün grubunu kapsadığını doğrula. Endekste bir artış görünce satış hacmindeki değişimi ayrıca sor.",
    "topics": [
      "Pazar payı",
      "HHI",
      "Yüzde puan"
    ]
  },
  "quiz": [
    {
      "question": "B’den A’ya geçen yüzde puan → 0 puan. “A” satırında hangi değeri bulursun?",
      "options": [
        "%25",
        "%35",
        "%50"
      ],
      "answer": 0,
      "explanation": "Her firmanın katkısı 625’tir ve dört eşit katkı 2.500 eder. Yüzde payların kareleri toplamı (HHI) 2.500."
    },
    {
      "question": "Pazar Payları ve Yoğunlaşma Endeksi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Firma sayısı aynı kalırken payların birbirinden uzaklaşması endeksi artırabilir.",
        "Endeks yalnız firma sayısına bakar.",
        "Payları kesir veya yüzde yazmak aynı endeks sayısını verir."
      ],
      "answer": 0,
      "explanation": "Firma sayısı aynı kalırken payların birbirinden uzaklaşması endeksi artırabilir. Endeksin anlamı pazarın tanımına bağlıdır. Aynı yayınevleri tek tür kitap için ölçüldüğünde ve bütün yayıncılık içinde ölçüldüğünde ayrı paylara sahip olabilir. İndeks tek başına fiyat davranışı veya hukuki sonuç saptamaz."
    },
    {
      "question": "B’den A’ya geçen yüzde puan → 25 puan. “A” satırında hangi değeri bulursun?",
      "options": [
        "%25",
        "%50",
        "%35"
      ],
      "answer": 1,
      "explanation": "B’nin payı sıfıra iner. Üç pozitif payla endeks yeniden hesaplanır. Yüzde payların kareleri toplamı (HHI) 3.750."
    }
  ],
  "next": [
    {
      "href": "lorenz-egrisi-ve-gini.html",
      "title": "Lorenz Eğrisi ve Gini Katsayısı",
      "why": "Dört kişinin toplam geliri aynı kalırken eşitliğe yaklaştığımızı eğrinin neresinde görebiliriz?"
    },
    {
      "href": "banzhaf-oy-gucu.html",
      "title": "Ağırlıklı Oylamada Banzhaf Gücü",
      "why": "Dört oy taşıyan bir üye, üç oy taşıyan üyeden neden her kurulda daha güçlü çıkmaz?"
    }
  ],
  "sources": [
    {
      "title": "ABD Adalet Bakanlığı · HHI hesabı",
      "url": "https://www.justice.gov/atr/herfindahl-hirschman-index",
      "note": "Yüzde pazar paylarının karelerini toplamaya dayanan endeksi tanımlar."
    },
    {
      "title": "Minneapolis Merkez Bankası · Kareli paylarla örnek",
      "url": "https://www.minneapolisfed.org/article/2000/a-widget-example-of-the-herfindahlhirschman-index",
      "note": "Bir firmanın pay değişiminin yoğunlaşma hesabına etkisini sayısal bir örnekte gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
