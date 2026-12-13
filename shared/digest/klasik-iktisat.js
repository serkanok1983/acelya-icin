window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["klasik-iktisat"] = {
  "predict": "Bir kumaşa dörtte üç birim tahıl vermek iki tarafa da kazanç sağlayacak mı?",
  "transfer": {
    "prompt": "Bir saatte Ece 6 afiş ya da 3 çizim, Can 4 afiş ya da 1 çizim hazırlıyor. Bir çizim siparişini kime vermek daha az afişten vazgeçmek demek?",
    "answer": "Ece bir çizim yaparken 2 afişten, Can ise 4 afişten vazgeçer. Çizimi Ece’ye vermek daha az afişe mal olur. Can’ın afişteki karşılaştırmalı üstünlüğü, bir afiş için daha az çizimden vazgeçmesinden gelir."
  },
  "slug": "klasik-iktisat",
  "title": "Klasik İktisat: Üretim, Ticaret ve Bölüşüm",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Üretkenlik ile fırsat maliyeti aynı şeyi mi ölçer? Smith, Ricardo, Malthus ve Mill’i okuyup iki üreticinin ticaret koşullarını hesapla.",
  "hook": "A atölyesi hem kumaşı hem tahılı B’den daha hızlı üretiyor. Bir top kumaşa karşılık bir çuval tahılın dörtte üçü önerilse iki taraf da alışverişe razı olur mu? Önce her atölyenin kumaş dokurken ne kadar tahıldan vazgeçtiğini bul.",
  "bigIdea": "Üretim kapasitesi, bir mal için vazgeçilen diğer mal ve üretilen gelirin nasıl bölüşüldüğü ayrı sorulardır.",
  "story": [
    "Adam Smith Milletlerin Zenginliği’nde (1776) iş bölümünü üretkenlik, değişim ve pazarın genişliğiyle ilişkilendirdi. Ricardo’nun Siyasal İktisadın ve Vergilendirmenin İlkeleri (1817), ücret, kâr ve rantın yanı sıra ticaretin göreli maliyetler üzerinden nasıl anlaşılacağını tartışır. Dersteki atölye modeli Ricardo’nun özgün sayılarını kullanmaz.",
    "Malthus Nüfus İlkesi Üzerine Bir Deneme’nin (1798) ilk sürümünde nüfusun, engelleyici koşullar yokken, geçim araçlarından daha hızlı büyüyebileceğini savundu. Mill Siyasal İktisadın İlkeleri’nde (1848) üretimin maddi koşulları ile gelirin bölüşümünü belirleyen kuralların farklı biçimlerde değişebileceğini vurguladı."
  ],
  "core": [
    {
      "heading": "Smith ve iş bölümü",
      "body": "İşi aşamalara ayırmak öğrenme, zaman tasarrufu ve araç kullanımı üzerinden üretkenliği değiştirebilir. Aynı atölyedeki görevlerin ayrılması bazı işlemlerin tekrarını kolaylaştırır. Smith uzmanlaşmanın imkânını pazarın genişliğiyle de ilişkilendirir."
    },
    {
      "heading": "Ricardo ve göreli maliyet",
      "body": "Ticaret örneğinde önemli olan, bir malı üretirken vazgeçilen öteki malın miktarıdır. Bir üretici iki malı da daha az saatte yapabilir. Saatleri bir malın ötekine göre maliyetine çevirdiğinde uzmanlaşma gerekçesi değişebilir."
    },
    {
      "heading": "Malthus ve nüfus varsayımları",
      "body": "Nüfusun potansiyel artışı ile geçim araçlarının artışı farklı hızlar gösterebilir. Malthus’un ilk denemesi, engelleyici etkenler olmadığında hızlı nüfus artışını tartışır. Geçim araçlarını farklı bir artış varsayımıyla karşılaştırır."
    },
    {
      "heading": "Mill ve bölüşüm kurumları",
      "body": "Üretim olanaklarıyla ürünün kimler arasında hangi kurallarla paylaşıldığı farklı düzeylerde incelenebilir. Bir kooperatif aynı araçlarla aynı miktarı üretebilir. Ürünün ücret, ortak gelir veya başka bir ödeme olarak dağıtılması kurallara bağlıdır."
    }
  ],
  "lab": {
    "intro": "<a href='#iki-dokumaci'>Kumaşı hızlı dokuyan neden her işi kendi yapmasın?</a>",
    "experiments": [
      {
        "title": "İki maliyeti hesapla",
        "predict": "A her iki malda da daha hızlıysa B hangi malda avantajlı olabilir?",
        "do": "İki üreticide fırsat maliyeti bölümünde başlangıç değerlerini kullan. Bir kumaşın iki tarafta kaç tahıla mal olduğunu karşılaştır.",
        "observe": "A’da 0,5, B’de 1 tahıl. Tahılda karşılaştırmalı avantaj B’dedir.",
        "explain": "Fırsat maliyeti mutlak saat farkından değil, aynı üreticinin saat oranından hesaplanır."
      },
      {
        "title": "Eşitliğin iki yanı",
        "predict": "B bir kumaşı daha hızlı üretebilirse hangi noktada uzmanlaşma yönü değişir?",
        "do": "B · bir kumaş değerini 6 saatten önce 3 saate, sonra 1 saate getir.",
        "observe": "3 saatte oranlar eşitlenir. 1 saatte B’nin kumaş maliyeti A’nın altına iner.",
        "explain": "Mutlak üretkenlik değişimi oranları eşitlediğinde karşılıklı kazanç aralığı kapanır."
      },
      {
        "title": "Bölüşüm ölçütü",
        "predict": "Üretim aynı kalırken kimin geliri değişebilir?",
        "do": "Argüman haritasında Mill ve bölüşüm kurumları savını seç. Üretim sabitken iki paylaşım biçimi yaz.",
        "observe": "Çıktı miktarı aynıyken ödeme kuralları farklılaşabilir.",
        "explain": "Toplam üretim değişikliği ile gelirin kime gittiğini ayrı ölçmek gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Daha hızlı olmak yetmez",
      "body": "Bir üretici iki malı da daha hızlı yapabilir. Oranlar farklıysa öteki üreticinin karşılaştırmalı üstünlüğü olabilir."
    },
    {
      "title": "Uçta kazanç sıfır",
      "body": "Değişim oranı tam fırsat maliyetine eşitse, ilgili taraf kendi üretimine göre bir kazanç elde etmez."
    },
    {
      "title": "Üretkenliğin iki ölçüsü",
      "body": "Saat başına mal miktarı ile bir mal için vazgeçilen diğer malın miktarı farklı hesapları gerektirir."
    }
  ],
  "worked": {
    "title": "Bir kumaşın tahıl karşılığı",
    "prompt": "A kumaşı 2, tahılı 4 saatte. B her iki malı da 6 saatte üretiyor. Bir kumaş için karşılıklı yararlı bir oran bul.",
    "steps": [
      "A’da 2 ÷ 4 = 0,5 tahıldan vazgeçildiğini hesapla.",
      "B’de 6 ÷ 6 = 1 tahıl maliyeti olduğunu hesapla.",
      "İki oranın arasında, örneğin 0,75 tahıl seç."
    ],
    "result": "A bir kumaş yapacağı iki saatte yarım birim tahıl, B ise bir birim tahıl üretirdi. Bir kumaş karşılığında ¾ birim tahıl iki sınırın arasındadır. A kumaşı vererek kendi maliyetinin üzerinde tahıl alır. B de kumaşı kendisi üretirken vazgeçeceğinden daha az tahıl verir."
  },
  "misconceptions": [
    {
      "myth": "Mutlak üstünlük, bütün mallarda karşılaştırmalı üstünlüktür.",
      "truth": "Üretimde daha az saat kullanma ile göreli fırsat maliyeti ayrı sonuç verebilir."
    },
    {
      "myth": "Toplam kazanç her çalışanın gelir artışını ölçer.",
      "truth": "Bölüşüm, geçiş maliyeti ve üreticiler içindeki farklı etkiler için ek bilgi gerekir."
    }
  ],
  "glossary": [
    {
      "term": "İş bölümü",
      "definition": "Bir üretim sürecinin farklı görevler arasında paylaşılması."
    },
    {
      "term": "Fırsat maliyeti",
      "definition": "Bir seçenek seçilirken vazgeçilen en iyi alternatifin değeri."
    },
    {
      "term": "Mutlak üstünlük",
      "definition": "Aynı çıktıyı daha az girdiyle üretme olanağı."
    },
    {
      "term": "Karşılaştırmalı üstünlük",
      "definition": "Bir malı daha düşük fırsat maliyetiyle üretebilme."
    },
    {
      "term": "Bölüşüm",
      "definition": "Üretimin getirdiği gelir ve ürünün kimler arasında nasıl paylaşıldığı."
    }
  ],
  "bridge": {
    "body": [
      "Mikro iktisat arz, talep ve firma kararlarına başka bir ölçme çerçevesi verir. Ricardo’nun göreli maliyetinden bir firma ya da ekonomi hakkında genelleme yaparken hangi varsayımların değiştiğini yaz."
    ],
    "topics": [
      "Üretkenlik",
      "Ticaret",
      "Bölüşüm"
    ]
  },
  "quiz": [
    {
      "question": "A bir kumaşı 3, bir tahılı 6 saatte yapıyorsa kumaşın maliyeti nedir?",
      "options": [
        "0,5 tahıl",
        "2 tahıl",
        "3 tahıl"
      ],
      "answer": 0,
      "explanation": "Bir kumaş için harcanan üç saat, tahıl üretiminde 3 ÷ 6 = 0,5 birime ayrılabilirdi."
    },
    {
      "question": "İki üreticinin fırsat maliyeti aynıysa basit model ne gösterir?",
      "options": [
        "Kazanç aralığı genişler",
        "Göreli fark kapanır",
        "Bir taraf her zaman kazanır"
      ],
      "answer": 1,
      "explanation": "Aynı oran karşılıklı pozitif kazanç gösterecek iki ayrı sınır bırakmaz."
    },
    {
      "question": "Üretim değişmeden farklı ücret kuralları uygulanırsa hangi başlık özellikle değişir?",
      "options": [
        "Saatin süresi",
        "Mal sayısı",
        "Bölüşüm"
      ],
      "answer": 2,
      "explanation": "Üretilen çıktının kimler arasında paylaşıldığı, üretim miktarı sabitken de değişebilir."
    }
  ],
  "next": [
    {
      "href": "marx-ve-marksist-gelenek.html",
      "title": "Marx ve Marksist Gelenek",
      "why": "Ücret ve artı-değer ayrımını başka bir teorik çerçevede incele"
    },
    {
      "href": "mikro-ekonomi-ve-uretim-faktorleri.html",
      "title": "Mikro Ekonomi: Piyasa Dengesi, Tüketici ve Firma",
      "why": "Üretim ve piyasa dengesini mikro iktisat örnekleriyle karşılaştır"
    }
  ],
  "sources": [
    {
      "title": "Adam Smith, Milletlerin Zenginliği",
      "url": "https://www.gutenberg.org/ebooks/3300",
      "note": "İş bölümü, pazar ve işin etkileri."
    },
    {
      "title": "David Ricardo, Siyasal İktisadın ve Vergilendirmenin İlkeleri",
      "url": "https://www.gutenberg.org/ebooks/33310",
      "note": "VII. bölüm ve dış ticaret örneği."
    },
    {
      "title": "T. R. Malthus, Nüfus İlkesi Üzerine Bir Deneme",
      "url": "https://www.gutenberg.org/ebooks/4239",
      "note": "1798 baskısının nüfus varsayımları."
    },
    {
      "title": "John Stuart Mill, Siyasal İktisadın İlkeleri",
      "url": "https://www.gutenberg.org/ebooks/30107",
      "note": "Üretim ve bölüşüm ayrımı."
    }
  ],
  "revision": "Aralık 2026"
};
