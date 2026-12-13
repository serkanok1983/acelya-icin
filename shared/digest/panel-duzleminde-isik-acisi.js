window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["panel-duzleminde-isik-acisi"] = {
  "predict": "Panel döndüğünde altın parantezin uzunluğu başlangıçtaki değerin yaklaşık yüzde kaçı olur?",
  "transfer": {
    "prompt": "Güneş ışığı bir tavan penceresine dik düşüyor. Işınların yönüyle pencerenin normali arasındaki açıyı 60° yaparsan içeri giren doğrudan ışık nasıl değişir?",
    "answer": "Işınlara karşıdan bakınca pencerenin görünen alanı yarıya iner çünkü 60°’nin kosinüsü 0,5’tir. Camdaki kayıpları yok sayarsan içeri giren doğrudan ışığın gücü de yarıya iner. Gökyüzünden yayılan ışık için aynı oranı kullanamazsın."
  },
  "slug": "panel-duzleminde-isik-acisi",
  "title": "Panel Düzleminde Işığın Geliş Açısı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Işın ile yüzey normali arasındaki açı büyürken panelin aldığı doğrudan ışık nasıl değişir? Bir yüzeyin ışınlara sunduğu izdüşüm geliş açısının kosinüsüyle azalır.",
  "hook": "Işın ile yüzey normali arasındaki açı büyürken panelin aldığı doğrudan ışık nasıl değişir? Doğrudan ışın doğrultusuna dik ölçülen ışınım 800 W/m².",
  "bigIdea": "Bir yüzeyin ışınlara sunduğu izdüşüm geliş açısının kosinüsüyle azalır. Gökyüzünden farklı yönlerde gelen yayılı bileşen doğrudan bileşenle aynı açı kuralına indirgenemez.",
  "story": [
    "Doğrudan ışın doğrultusuna dik ölçülen ışınım 800 W/m². Paneli çevirirken düzleme düşen doğrudan bileşeni izle. İkinci seride aynı doğrudan ışığa örnek olarak sabit 100 W/m² yayılı katkı ekleniyor. Normal doğrultuda gelişte doğrudan bileşen neden en büyüktür?",
    "Bir gölge çizgisi güneşi kapattığında panelde hâlâ ışık ölçülüyorsa doğrudan ve yayılı ışığı ayırt etmek için hangi yönden ölçüm alırsın? Yayılı katkının sabitliği bu alıştırmanın varsayımıdır. Gerçekte panelin eğimi, gökyüzü dağılımı, yer yansıması ve optik kayıplar miktarı değiştirebilir. Doksan derecede ikinci seride neden sıfırdan büyük bir değer kalır?"
  ],
  "core": [
    {
      "heading": "Yüzey normali",
      "body": "Yüzeye dik doğrultudaki hayali çizgi. Bir yüzeyin ışınlara sunduğu izdüşüm geliş açısının kosinüsüyle azalır. Gökyüzünden farklı yönlerde gelen yayılı bileşen doğrudan bileşenle aynı açı kuralına indirgenemez.",
      "formula": "Doğrudan düzlem ışınımı = 800 × cos(θ). İkinci seride buna 100 W/m² eklenir. Açı yüzey normalinden ölçülür."
    },
    {
      "heading": "Yüzeyin izdüşümü",
      "body": "Açının yarıya gelmesi enerjiyi doğrusal biçimde yarılamaz. İzdüşümü kosinüs belirler. 45°'de kosinüs yaklaşık 0,7071 olduğundan 800 × 0,7071 ≈ 565,685 W/m² doğrudan katkı gelir. Yayılı örnek eklenince 665,685 W/m² okunur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Yayılı katkının sabitliği bu alıştırmanın varsayımıdır. Gerçekte panelin eğimi, gökyüzü dağılımı, yer yansıması ve optik kayıplar miktarı değiştirebilir. Bir yüzeyin başka bir doğrultuya dik görünür alanı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Panel Düzleminde Işığın Geliş Açısı grafiğine dön</a>. Yatay eksen ışın ile normal arasındaki açı (°), düşey eksen W/m². Kesikli çizgi Doğrudan ve örnek yayılı durumunu gösterir.",
    "experiments": [
      {
        "title": "Tam karşıdan gelen ışık",
        "predict": "Normal doğrultuda gelişte doğrudan bileşen neden en büyüktür?",
        "do": "“Işın ile normal arasındaki açı” sürgüsünde 0 ° değerini seç. Yalnız doğrudan ile Doğrudan ve örnek yayılı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Işın ile normal arasındaki açı 0 ° değerinde Yalnız doğrudan için 800 W/m², Doğrudan ve örnek yayılı için 900 W/m² okunur.",
        "explain": "Normal boyunca gelişte izdüşüm gerçek alana eşittir. Kosinüs çarpanı bir olur."
      },
      {
        "title": "Yüzeyin izdüşümü",
        "predict": "Kırk beş derecede doğrudan ışık başlangıcın yarısı mıdır?",
        "do": "“Işın ile normal arasındaki açı” sürgüsünde 45 ° değerini seç. Yalnız doğrudan ile Doğrudan ve örnek yayılı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Işın ile normal arasındaki açı 45 ° değerinde Yalnız doğrudan için 565,685 W/m², Doğrudan ve örnek yayılı için 665,685 W/m² okunur.",
        "explain": "Açının yarıya gelmesi enerjiyi doğrusal biçimde yarılamaz. İzdüşümü kosinüs belirler."
      },
      {
        "title": "Sıyıran ışın ve gökyüzü",
        "predict": "Doksan derecede ikinci seride neden sıfırdan büyük bir değer kalır?",
        "do": "“Işın ile normal arasındaki açı” sürgüsünde 90 ° değerini seç. Yalnız doğrudan ile Doğrudan ve örnek yayılı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Işın ile normal arasındaki açı 90 ° değerinde Yalnız doğrudan için 0 W/m², Doğrudan ve örnek yayılı için 100 W/m² okunur.",
        "explain": "Işın yüzeye paralel olurken doğrudan bileşen silinir. Sabit yayılı katkı ikinci seriyi yukarıda tutar."
      }
    ]
  },
  "wow": [
    {
      "title": "Tam karşıdan gelen ışık",
      "body": "Normal boyunca gelişte izdüşüm gerçek alana eşittir. Kosinüs çarpanı bir olur. Yalnız doğrudan için 800 W/m², Doğrudan ve örnek yayılı için 900 W/m² okunur."
    },
    {
      "title": "Yüzeyin izdüşümü",
      "body": "Açının yarıya gelmesi enerjiyi doğrusal biçimde yarılamaz. İzdüşümü kosinüs belirler. Yalnız doğrudan için 565,685 W/m², Doğrudan ve örnek yayılı için 665,685 W/m² okunur."
    },
    {
      "title": "Sıyıran ışın ve gökyüzü",
      "body": "Işın yüzeye paralel olurken doğrudan bileşen silinir. Sabit yayılı katkı ikinci seriyi yukarıda tutar. Yalnız doğrudan için 0 W/m², Doğrudan ve örnek yayılı için 100 W/m² okunur."
    }
  ],
  "worked": {
    "title": "Yüzeyin izdüşümü",
    "prompt": "Doğrudan ışın doğrultusuna dik ölçülen ışınım 800 W/m². Paneli çevirirken düzleme düşen doğrudan bileşeni izle. İkinci seride aynı doğrudan ışığa örnek olarak sabit 100 W/m² yayılı katkı ekleniyor. Işın ile normal arasındaki açı 45 ° için Yalnız doğrudan ve Doğrudan ve örnek yayılı değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Işın ile normal arasındaki açı 45 ° için iki durumu aynı birimle yaz. Doğrudan düzlem ışınımı = 800 × cos(θ). İkinci seride buna 100 W/m² eklenir. Açı yüzey normalinden ölçülür.",
      "45°'de kosinüs yaklaşık 0,7071 olduğundan 800 × 0,7071 ≈ 565,685 W/m² doğrudan katkı gelir. Yayılı örnek eklenince 665,685 W/m² okunur.",
      "Çizelgenin 45 ° satırında hesabı denetle. Yalnız doğrudan için 565,685 W/m², Doğrudan ve örnek yayılı için 665,685 W/m² okunur."
    ],
    "result": "Yalnız doğrudan için 565,685 W/m², Doğrudan ve örnek yayılı için 665,685 W/m² okunur. Açının yarıya gelmesi enerjiyi doğrusal biçimde yarılamaz. İzdüşümü kosinüs belirler."
  },
  "misconceptions": [
    {
      "myth": "Açı yüzeyden ölçülür.",
      "truth": "Bu bağıntıda başlangıç doğrultusu yüzeye dik normaldir."
    },
    {
      "myth": "Doksan derecede panel kesinlikle hiç ışık almaz.",
      "truth": "Doğrudan katkı sıfıra inerken yayılı ve yansıyan ışık bulunabilir."
    }
  ],
  "glossary": [
    {
      "term": "Yüzey normali",
      "definition": "Yüzeye dik doğrultudaki hayali çizgi."
    },
    {
      "term": "Geliş açısı",
      "definition": "Işın doğrultusunun yüzey normaliyle yaptığı açı."
    },
    {
      "term": "Doğrudan ışınım",
      "definition": "Güneş doğrultusundan saçılmadan gelen ışınım bileşeni."
    },
    {
      "term": "Yayılı ışınım",
      "definition": "Gökyüzünün farklı yönlerinden gelen saçılmış ışınım."
    },
    {
      "term": "İzdüşüm",
      "definition": "Bir yüzeyin başka bir doğrultuya dik görünür alanı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir gölge çizgisi güneşi kapattığında panelde hâlâ ışık ölçülüyorsa doğrudan ve yayılı ışığı ayırt etmek için hangi yönden ölçüm alırsın? Yayılı katkının sabitliği bu alıştırmanın varsayımıdır. Gerçekte panelin eğimi, gökyüzü dağılımı, yer yansıması ve optik kayıplar miktarı değiştirebilir."
    ],
    "topics": [
      "Yüzey normali",
      "Doğrudan ışınım",
      "İzdüşüm"
    ]
  },
  "quiz": [
    {
      "question": "Doğrudan ışınım hangi geliş açısında yarıya iner?",
      "options": [
        "60°",
        "45°",
        "30°"
      ],
      "answer": 0,
      "explanation": "Bir yüzeyin ışınlara sunduğu izdüşüm geliş açısının kosinüsüyle azalır. Gökyüzünden farklı yönlerde gelen yayılı bileşen doğrudan bileşenle aynı açı kuralına indirgenemez. Açının yarıya gelmesi enerjiyi doğrusal biçimde yarılamaz. İzdüşümü kosinüs belirler."
    },
    {
      "question": "Panel Düzleminde Işığın Geliş Açısı örneğinde Işın ile normal arasındaki açı 0 ° iken “Doğrudan ve örnek yayılı” için hangi değer elde edilir?",
      "options": [
        "900 W/m²",
        "1350 W/m²",
        "2250 W/m²"
      ],
      "answer": 0,
      "explanation": "Doğrudan düzlem ışınımı = 800 × cos(θ). İkinci seride buna 100 W/m² eklenir. Açı yüzey normalinden ölçülür. Yalnız doğrudan için 800 W/m², Doğrudan ve örnek yayılı için 900 W/m² okunur."
    },
    {
      "question": "Panel Düzleminde Işığın Geliş Açısı örneğinde Işın ile normal arasındaki açı 90 ° iken “Yalnız doğrudan” için hangi değer elde edilir?",
      "options": [
        "0 W/m²",
        "1 W/m²",
        "2 W/m²"
      ],
      "answer": 0,
      "explanation": "Doğrudan düzlem ışınımı = 800 × cos(θ). İkinci seride buna 100 W/m² eklenir. Açı yüzey normalinden ölçülür. Yalnız doğrudan için 0 W/m², Doğrudan ve örnek yayılı için 100 W/m² okunur."
    }
  ],
  "next": [
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın yüzey normali kavramıyla ilişkilendir."
    },
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Yenilenebilir Enerji dersindeki örneği bu çalışmada kullandığın yüzey normali kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Sandia PVPMC · Panel düzlemindeki ışınım",
      "url": "https://pvpmc.sandia.gov/modeling-guide/1-weather-design-inputs/plane-of-array-poa-irradiance/",
      "note": "Doğrudan, yayılı ve yerden yansıyan ışınım bileşenlerini ayırır."
    },
    {
      "title": "Sandia PVPMC · PVWatts güç modeli",
      "url": "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/point-value-models/pvwatts/",
      "note": "Işınım, hücre sıcaklığı ve doğru akım gücü arasındaki basitleştirilmiş ilişkiyi açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
