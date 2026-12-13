window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birim-ogrenme-egrisi"] = {
  "slug": "birim-ogrenme-egrisi",
  "title": "Tekil Ürün Süresinde Öğrenme Eğrisi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Sekizinci ürünün üretim süresi neden üçüncü ürünün süresinden sabit bir miktar çıkarılarak bulunamaz?",
  "hook": "Sekizinci ürünün üretim süresi neden üçüncü ürünün süresinden sabit bir miktar çıkarılarak bulunamaz?",
  "predict": "İlk birim 100 saat sürüyorsa sekizinci birim kaç saatte tamamlanacak?",
  "transfer": {
    "prompt": "Bir seramikçi dördüncü kâseyi 50 dakikada tamamlıyor. Birim öğrenme eğrisi yüzde 80 ise on altıncı kâse için kaç dakika beklersin?",
    "answer": "Dördüncüden sekizinciye ve sekizinciden on altıncıya geçerken üretim sırası iki kez katlanır. Süre önce 50 × 0,80 = 40, sonra 40 × 0,80 = 32 dakikaya iner. Bu tahmin yalnız on altıncı kâse içindir."
  },
  "bigIdea": "Birim öğrenme eğrisindeki yüzde, üretim sırası iki katına çıktığında yeni birimin süresinin ne kadarının kaldığını söyler. Yüzde 80 eğrisinde her ikiye katlamada önceki sürenin beşte biri kazanılır.",
  "story": [
    "Bir atölye ilk örneği hazırlamak için 100 saat harcıyor. Üretim sırası 1’den 2’ye, 2’den 4’e ve 4’ten 8’e çıktığında tek ürünün yapım süresi aynı oranda küçülüyor. Önce hangi ürünün süresini ölçtüğünü belirle.",
    "Tekil ürün eğrisi ile birikimli ortalama eğri aynı başlık altında kullanılabilir ancak sayıları farklıdır. Bu örnek yalnız seçili sıradaki ürünün süresini verir. Değişen ekip veya tasarım, geçmişten kestirilen oranın ileride sürmesini engelleyebilir."
  ],
  "core": [
    {
      "heading": "Üretim sırası",
      "body": "Ürünün ilk birimden itibaren aldığı sıra numarası. Birim öğrenme eğrisindeki yüzde, üretim sırası iki katına çıktığında yeni birimin süresinin ne kadarının kaldığını söyler. Yüzde 80 eğrisinde her ikiye katlamada önceki sürenin beşte biri kazanılır."
    },
    {
      "heading": "İkiye katlama",
      "body": "Birikmiş üretim sırasının iki katına çıkması. Birinci üründen sekizinciye üç kez ikiye katlanır. İkinci ürün 100 × 0,8 = 80 saattir. Dördüncü ürün 64 saat, sekizinci ürün 64 × 0,8 = 51,2 saat sürer."
    },
    {
      "heading": "Öğrenme oranı",
      "body": "İki kat sıra için yeni sürenin önceki süreye oranı. Süre hiçbir ikiye katlamada düşmez, her seçili ürün ilk ürün kadar sürer. Tekil ürün eğrisi ile birikimli ortalama eğri aynı başlık altında kullanılabilir ancak sayıları farklıdır. Bu örnek yalnız seçili sıradaki ürünün süresini verir. Değişen ekip veya tasarım, geçmişten kestirilen oranın ileride sürmesini engelleyebilir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Her iki katına çıkışta kalan süre ayarını değiştirince “Tek ürün için saat” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Her iki katına çıkışta kalan süre · 70 %",
        "predict": "Yüzde 70 öğrenme eğrisinde dördüncü ürün için iki katsayı mı gerekir?",
        "do": "“Her iki katına çıkışta kalan süre” ayarını 70 % olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "1. ürün = 100 / 2. ürün = 70 / 4. ürün = 49 / 8. ürün = 34,3. Sekizinci ürün 34,3 saat sürer. İlk ürün 100 saat.",
        "explain": "Birinci ürünle dördüncü arasında iki katlama olduğundan 0,7 iki kez çarpılır."
      },
      {
        "title": "Her iki katına çıkışta kalan süre · 80 %",
        "predict": "Yüzde 80 değerini seksen saatlik sabit tasarruf gibi okuyabilir misin?",
        "do": "“Her iki katına çıkışta kalan süre” ayarını 80 % olarak seç. Sabit örnekle yan yana oku.",
        "observe": "1. ürün = 100 / 2. ürün = 80 / 4. ürün = 64 / 8. ürün = 51,2. Sekizinci ürün 51,2 saat sürer. İlk ürün 100 saat.",
        "explain": "Yüzde kalan süreyi belirler ve her adımda daha küçük bir tabana uygulanır."
      },
      {
        "title": "Her iki katına çıkışta kalan süre · 100 %",
        "predict": "Değer yüzde yüze ulaştığında grafiğin dört sütunu ne anlatır?",
        "do": "“Her iki katına çıkışta kalan süre” ayarını 100 % olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "1. ürün = 100 / 2. ürün = 100 / 4. ürün = 100 / 8. ürün = 100. Sekizinci ürün 100 saat sürer. İlk ürün 100 saat.",
        "explain": "Süre hiçbir ikiye katlamada düşmez, her seçili ürün ilk ürün kadar sürer."
      }
    ]
  },
  "wow": [
    {
      "title": "Öğrenme oranı",
      "body": "Yüzde 70 öğrenme eğrisinde dördüncü ürün için iki katsayı mı gerekir? Birinci ürünle dördüncü arasında iki katlama olduğundan 0,7 iki kez çarpılır. Sekizinci ürün 34,3 saat sürer. İlk ürün 100 saat."
    },
    {
      "title": "Birim süresi",
      "body": "Yüzde 80 değerini seksen saatlik sabit tasarruf gibi okuyabilir misin? Yüzde kalan süreyi belirler ve her adımda daha küçük bir tabana uygulanır. Sekizinci ürün 51,2 saat sürer. İlk ürün 100 saat."
    },
    {
      "title": "Birikimli ortalama",
      "body": "Değer yüzde yüze ulaştığında grafiğin dört sütunu ne anlatır? Süre hiçbir ikiye katlamada düşmez, her seçili ürün ilk ürün kadar sürer. Sekizinci ürün 100 saat sürer. İlk ürün 100 saat."
    }
  ],
  "worked": {
    "prompt": "Yüzde 80 eğrisiyle sekizinci ürünün kaç saatte biteceğini bul.",
    "steps": [
      "Birinci üründen sekizinciye üç kez ikiye katlanır. İkinci ürün 100 × 0,8 = 80 saattir.",
      "Dördüncü ürün 64 saat, sekizinci ürün 64 × 0,8 = 51,2 saat sürer."
    ],
    "result": "51,2 saat yalnız sekizinci ürüne aittir. İlk sekiz ürünün ortalama süresi için aradaki ürünler de hesaba girer."
  },
  "misconceptions": [
    {
      "myth": "Yüzde 80 eğrisi yüzde 80 tasarruf demektir.",
      "truth": "Sürenin yüzde 80’i kalır, iki katlamadaki oransal tasarruf yüzde 20’dir."
    },
    {
      "myth": "Sekizinci ürün sekiz katlama sonra gelir.",
      "truth": "Birden sekize sırasıyla iki, dört ve sekiz üzerinden üç katlama yeterlidir."
    }
  ],
  "glossary": [
    {
      "term": "Üretim sırası",
      "definition": "Ürünün ilk birimden itibaren aldığı sıra numarası."
    },
    {
      "term": "İkiye katlama",
      "definition": "Birikmiş üretim sırasının iki katına çıkması."
    },
    {
      "term": "Öğrenme oranı",
      "definition": "İki kat sıra için yeni sürenin önceki süreye oranı."
    },
    {
      "term": "Birim süresi",
      "definition": "Belirli bir ürünün tek başına gerektirdiği iş süresi."
    },
    {
      "term": "Birikimli ortalama",
      "definition": "İlk üründen seçili sıraya kadar gerçekleşen sürelerin ortalaması."
    }
  ],
  "bridge": {
    "body": "Bir üretim çizelgesinde iki, dört ve sekizinci birim sürelerini ayrı al. Oranlar değişiyorsa tek katsayılı bir eğrinin hangi aralık için savunulabileceğini tartış.",
    "topics": [
      "Üretim sırası",
      "İkiye katlama",
      "Öğrenme oranı"
    ]
  },
  "quiz": [
    {
      "question": "Her iki katına çıkışta kalan süre → 70 %. “8. ürün” satırında hangi değeri bulursun?",
      "options": [
        "34,3 saat",
        "51,2 saat",
        "100 saat"
      ],
      "answer": 0,
      "explanation": "Birinci ürünle dördüncü arasında iki katlama olduğundan 0,7 iki kez çarpılır. Sekizinci ürün 34,3 saat sürer. İlk ürün 100 saat."
    },
    {
      "question": "Tekil Ürün Süresinde Öğrenme Eğrisi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Sürenin yüzde 80’i kalır, iki katlamadaki oransal tasarruf yüzde 20’dir.",
        "Yüzde 80 eğrisi yüzde 80 tasarruf demektir.",
        "Sekizinci ürün sekiz katlama sonra gelir."
      ],
      "answer": 0,
      "explanation": "Sürenin yüzde 80’i kalır, iki katlamadaki oransal tasarruf yüzde 20’dir. Tekil ürün eğrisi ile birikimli ortalama eğri aynı başlık altında kullanılabilir ancak sayıları farklıdır. Bu örnek yalnız seçili sıradaki ürünün süresini verir. Değişen ekip veya tasarım, geçmişten kestirilen oranın ileride sürmesini engelleyebilir."
    },
    {
      "question": "Her iki katına çıkışta kalan süre → 100 %. “8. ürün” satırında hangi değeri bulursun?",
      "options": [
        "34,3 saat",
        "100 saat",
        "51,2 saat"
      ],
      "answer": 1,
      "explanation": "Süre hiçbir ikiye katlamada düşmez, her seçili ürün ilk ürün kadar sürer. Sekizinci ürün 100 saat sürer. İlk ürün 100 saat."
    }
  ],
  "next": [
    {
      "href": "montaj-hatti-dengeleme.html",
      "title": "Sabit İş Sırasında İstasyon Dengeleme",
      "why": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?"
    },
    {
      "href": "ekonomik-siparis-miktari.html",
      "title": "Sipariş Sıklığı ile Stok Maliyetini Dengelemek",
      "why": "Daha seyrek sipariş vermek sipariş giderini düşürürken toplam gideri neden artırabilir?"
    }
  ],
  "sources": [
    {
      "title": "NASA · Maliyet tahmininde öğrenme eğrileri",
      "url": "https://www.nasa.gov/wp-content/uploads/2020/11/ceh_appq.pdf",
      "note": "Tekil ürün ve birikimli ortalama süre modellerini ayırarak öğrenme oranının yorumunu açıklar."
    },
    {
      "title": "GAO · Öğrenme eğrisi modelleri",
      "url": "https://www.energy.gov/sites/default/files/2024-08/gao-20-195g.pdf#page=390",
      "note": "Üretim iki katına çıktığında maliyet veya sürenin hangi varsayımlarla kestirildiğini inceler."
    }
  ],
  "revision": "Aralık 2026"
};
