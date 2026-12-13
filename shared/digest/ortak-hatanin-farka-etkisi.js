window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ortak-hatanin-farka-etkisi"] = {
  "predict": "Cetvel kaymasından sonra iki ucun arasındaki fark kaç birim olacak?",
  "transfer": {
    "prompt": "Bir termometre sabah ve akşam sıcaklığını gerçekte olduğundan 2 derece yüksek gösteriyor. İki ölçümün farkında ve aritmetik ortalamasında bu hata nasıl görünür?",
    "answer": "Akşam değerinden sabah değerini çıkarırken iki eşit hata birbirini götürür. Ortalamayı hesaplarken iki ölçüme eklenen toplam 4 dereceyi ikiye bölersin. Bu nedenle hesaplanan ortalama gerçek ortalamadan 2 derece yüksek kalır."
  },
  "slug": "ortak-hatanin-farka-etkisi",
  "title": "Ortak Hata Fark Ölçümünü Nasıl Etkiler?",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı cetvelle ölçülen iki uzunluğun farkında cetvelin ortak hatasına ne olur?",
  "hook": "Aynı cetvelle ölçülen iki uzunluğun farkında cetvelin ortak hatasına ne olur?",
  "bigIdea": "Kovaryans toplamın ve farkın varyansına karşıt işaretlerle girer. Aynı ortak hata iki işlemde farklı sonuç doğurur.",
  "story": [
    "Bir masanın iki kenarı için standart belirsizlikler birer milimetre. Bazen cetvelin sıfır noktası her ikisini de aynı yönde oynatıyor. Bazen başka bir mekanizma biri artarken ötekini azaltıyor. İki girdinin korelasyonunu seçip toplamı ve farkı karşılaştır.",
    "Korelasyon sıfırı, genel durumda bağımsızlığı kanıtlamaz. İki belirsizliğin eşitliği ve doğrusal toplama ya da çıkarma bu basit hesabın koşullarıdır. Paylaşılan referansın varlığı tek başına ρ değerini sayısal olarak vermez."
  ],
  "core": [
    {
      "heading": "Kovaryans",
      "body": "Korelasyon ρ olduğunda kovaryans burada ρ mm²'dir. Toplamın varyansı 1 + 1 + 2ρ, farkın varyansı 1 + 1 − 2ρ olur. Standart belirsizlik için bu ifadelerin karekökünü al. İşaret değişimi ortak bileşenin hangi işlemde söndüğünü gösterir."
    },
    {
      "heading": "Korelasyon katsayısı",
      "body": "ρ = 0,5 seçildiğinde fark için 2 − 2 × 0,5 = 1 mm² bulunur. Karekökü 1 mm'dir. Toplamın varyansı ise 3 mm² ve standart belirsizliği yaklaşık 1,73 mm'dir. İki ayrı varyans toplanır ve 2 mm² sonucunun karekökü alınır."
    },
    {
      "heading": "Ortak hata bileşeni",
      "body": "Birlikte ve aynı miktarda kayan iki okuma çıkarıldığında ortak kayma sadeleşir. Tam karşıt hareketler toplandığında bir girdinin yükselişi diğerinin düşüşünü dengeler. Korelasyon sıfırı, genel durumda bağımsızlığı kanıtlamaz."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Aynı cetvelle ölçülen iki uzunluğun farkında cetvelin ortak hatasına ne olur?",
    "experiments": [
      {
        "title": "Karşıt hareket",
        "predict": "“Korelasyon katsayısı” için -1 seçildiğinde farkın standart belirsizliği için hangi değeri beklersin?",
        "do": "“Korelasyon katsayısı” sürgüsünü ilk konuma (-1) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Hesap sırasıyla okunduğunda standart belirsizlik (mm) için tabloda şu değerler görülür: Toplam → 0 mm, Fark → 2 mm. Hesabın sonucu 2 mm.",
        "explain": "İki ayrı varyans toplanır ve 2 mm² sonucunun karekökü alınır. ρ = 0,5 seçildiğinde fark için 2 − 2 × 0,5 = 1 mm² bulunur. Karekökü 1 mm'dir. Toplamın varyansı ise 3 mm² ve standart belirsizliği yaklaşık 1,73 mm'dir."
      },
      {
        "title": "Ortaklık yokken",
        "predict": "Korelasyon katsayısı -1 yerine 0 olduğunda farkın standart belirsizliği nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (-1) oku. Ardından 0 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Farkın standart belirsizliği ilk ayarda 2 mm, 0 seçildiğinde 1,4142 mm. İki durumda da hesap kuralı aynı.",
        "explain": "Korelasyon ρ olduğunda kovaryans burada ρ mm²'dir. Toplamın varyansı 1 + 1 + 2ρ, farkın varyansı 1 + 1 − 2ρ olur. Standart belirsizlik için bu ifadelerin karekökünü al. İşaret değişimi ortak bileşenin hangi işlemde söndüğünü gösterir."
      },
      {
        "title": "Tam ortak hareket",
        "predict": "“Korelasyon katsayısı” için 1 seçildiğinde elde edeceğin farkın standart belirsizliği hangi varsayıma bağlı kalır?",
        "do": "“Korelasyon katsayısı” sürgüsünde 1 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "1 ayarında farkın standart belirsizliği 0 mm olarak okunur. Başlangıç ayarındaki gösterge 1,4142 mm idi.",
        "explain": "Korelasyon sıfırı, genel durumda bağımsızlığı kanıtlamaz. İki belirsizliğin eşitliği ve doğrusal toplama ya da çıkarma bu basit hesabın koşullarıdır. Paylaşılan referansın varlığı tek başına ρ değerini sayısal olarak vermez."
      }
    ]
  },
  "wow": [
    {
      "title": "Kovaryans ve başlangıç değeri",
      "body": "“Korelasyon katsayısı” için -1 seçildiğinde farkın standart belirsizliği 2 mm. İki ayrı varyans toplanır ve 2 mm² sonucunun karekökü alınır."
    },
    {
      "title": "Korelasyon katsayısı ve karşılaştırma",
      "body": "ρ = 0,5 seçildiğinde fark için 2 − 2 × 0,5 = 1 mm² bulunur. Karekökü 1 mm'dir. Toplamın varyansı ise 3 mm² ve standart belirsizliği yaklaşık 1,73 mm'dir."
    },
    {
      "title": "Ortak hata bileşeni ve yorum sınırı",
      "body": "Korelasyon sıfırı, genel durumda bağımsızlığı kanıtlamaz. İki belirsizliğin eşitliği ve doğrusal toplama ya da çıkarma bu basit hesabın koşullarıdır. Paylaşılan referansın varlığı tek başına ρ değerini sayısal olarak vermez."
    }
  ],
  "worked": {
    "title": "Ortak Hata Fark Ölçümünü Nasıl Etkiler? · hesabı kur",
    "prompt": "Ortaklık yokken. Aynı cetvelle ölçülen iki uzunluğun farkında cetvelin ortak hatasına ne olur?",
    "steps": [
      "ρ = 0,5 seçildiğinde fark için 2 − 2 × 0,5 = 1 mm² bulunur. Karekökü 1 mm'dir.",
      "Toplamın varyansı ise 3 mm² ve standart belirsizliği yaklaşık 1,73 mm'dir."
    ],
    "result": "Kovaryans toplamın ve farkın varyansına karşıt işaretlerle girer. Aynı ortak hata iki işlemde farklı sonuç doğurur."
  },
  "misconceptions": [
    {
      "myth": "Çıkarma işlemi her zaman iki belirsizliği aritmetik olarak çıkarır.",
      "truth": "İki ayrı varyans toplanır ve 2 mm² sonucunun karekökü alınır. Birlikte ve aynı miktarda kayan iki okuma çıkarıldığında ortak kayma sadeleşir."
    },
    {
      "myth": "Ortak cihaz kullanılması korelasyonun sayısal değerini belirler.",
      "truth": "Korelasyon sıfırı, genel durumda bağımsızlığı kanıtlamaz. İki belirsizliğin eşitliği ve doğrusal toplama ya da çıkarma bu basit hesabın koşullarıdır. Paylaşılan referansın varlığı tek başına ρ değerini sayısal olarak vermez."
    }
  ],
  "glossary": [
    {
      "term": "Kovaryans",
      "definition": "İki girdideki merkezden sapmaların birlikte nasıl değiştiğini ölçen nicelik."
    },
    {
      "term": "Korelasyon katsayısı",
      "definition": "Kovaryansı iki standart sapmanın çarpımına bölen birimsiz oran."
    },
    {
      "term": "Ortak hata bileşeni",
      "definition": "Aynı kaynaktan gelerek birden fazla ölçümün sonucunu birlikte etkileyen bileşen."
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
      "İki ayrı belirsizlik bileşeni düşün: her cetvele özgü rastlantısal oynama ve ikisine ortak bir sıcaklık düzeltmesi. Fark alınca ortak terimin hangi koşulda tam silindiğini yaz. Duyarlılık katsayıları eşit değilse ortak bileşenin bir kısmı kalır."
    ],
    "topics": [
      "Kovaryans",
      "Korelasyon katsayısı",
      "Ortak hata bileşeni"
    ]
  },
  "quiz": [
    {
      "question": "İki belirsizlik 1 mm ve korelasyon sıfırken farkın belirsizliği nedir?",
      "options": [
        "2 mm²",
        "√2 mm",
        "0 mm"
      ],
      "answer": 1,
      "explanation": "İki ayrı varyans toplanır ve 2 mm² sonucunun karekökü alınır."
    },
    {
      "question": "Hatalar eşit büyüklükte ve tam ortaksa hangi işlem bu bileşeni söndürür?",
      "options": [
        "İki okumayı toplamak",
        "Her iki okumaya aynı sabiti eklemek",
        "İki okumayı çıkarmak"
      ],
      "answer": 2,
      "explanation": "Birlikte ve aynı miktarda kayan iki okuma çıkarıldığında ortak kayma sadeleşir."
    },
    {
      "question": "Katsayı −1 iken hangi işlem için belirsizlik sıfır olur?",
      "options": [
        "Toplam",
        "Fark",
        "İki girdinin her biri"
      ],
      "answer": 0,
      "explanation": "Tam karşıt hareketler toplandığında bir girdinin yükselişi diğerinin düşüşünü dengeler."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Kovaryans ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Korelasyon katsayısı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/combination.html",
      "title": "NIST · Combining uncertainty components",
      "note": "Duyarlılık katsayılarını ve ortak değişimin belirsizliğe katkısını gösterir."
    },
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    }
  ],
  "revision": "Aralık 2026"
};
