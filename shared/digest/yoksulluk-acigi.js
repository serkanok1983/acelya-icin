window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yoksulluk-acigi"] = {
  "predict": "Destekten sonra kaç hane eşiğin altında kalacak ve hangi hanenin açığı sürecek?",
  "transfer": {
    "prompt": "Yoksulluk sınırı 100 birim. Bir köyde iki hanenin gelirleri 90 ve 120, diğerinde 50 ve 120 birim. Yoksul hane oranı aynıysa göreli yoksulluk açığı da aynı mıdır?",
    "answer": "Her köyde hanelerin yarısı sınırın altında kalıyor. İlk köyde eksik 10 birimi sınıra bölüp iki hane üzerinde ortaladığında yüzde 5 bulursun. İkinci köyde 50 birim eksik olduğundan endeks yüzde 25’e çıkar."
  },
  "slug": "yoksulluk-acigi",
  "title": "Yoksulluk Sınırı ve Açık Endeksi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Eşik altında aynı sayıda hane kalırken yoksulluk açığı azalabilir mi?",
  "hook": "Eşik altında aynı sayıda hane kalırken yoksulluk açığı azalabilir mi?",
  "bigIdea": "Açık, sınırla gelir arasındaki pozitif farktır. Göreli açık endeksi, her açığı sınıra bölüp bütün haneler üzerinde ortalar. Sınırın üzerindekilerin katkısı sıfırdır.",
  "story": [
    "Dört eşit ağırlıklı hane için dönemlik sınırı 100 gelir birimi kabul et. B, C ve D’nin gelirleri 80, 120 ve 160 birim olarak kalıyor. A’nın gelirini değiştirerek hem sınırın altında kaç kişi kaldığını hem açığın derinliğini ayrı izle.",
    "Bu küçük örnekte herkes tek kişilik bir haneyi temsil eder. Örnekleme ağırlığı, bölgesel fiyat farkı ve hane büyüklüğü hesaba katılmamıştır. Gerçek bir uygulamada eşik, para birimi ve fiyat yılı birlikte belirtilmelidir."
  ],
  "core": [
    {
      "heading": "Yoksulluk sınırı",
      "body": "Karşılaştırmada asgari kabul edilen gelir veya tüketim düzeyi. Açık, sınırla gelir arasındaki pozitif farktır. Göreli açık endeksi, her açığı sınıra bölüp bütün haneler üzerinde ortalar. Sınırın üzerindekilerin katkısı sıfırdır."
    },
    {
      "heading": "Baş sayım oranı",
      "body": "Geliri sınırın altında kalanların toplam nüfusa oranı. Başlangıçta gelir eksikleri 60, 20, 0 ve 0 birimdir. Toplam açığı dört haneye dağıt. Yeni toplam açık 20 + 20 = 40 birim olur. 40 / (4 × 100) hesabı %10 verir."
    },
    {
      "heading": "Göreli açık",
      "body": "Eksik gelirin yoksulluk sınırına bölümü. Eşikteki hanenin açığı sıfırdır, B’nin yirmi birimlik açığı sürer. Bu küçük örnekte herkes tek kişilik bir haneyi temsil eder. Örnekleme ağırlığı, bölgesel fiyat farkı ve hane büyüklüğü hesaba katılmamıştır. Gerçek bir uygulamada eşik, para birimi ve fiyat yılı birlikte belirtilmelidir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. A hanesinin geliri ayarını değiştirince “Eşiğe eksik kalan gelir birimi” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "A hanesinin geliri · 40 birim",
        "predict": "A hanesi 40 birimdeyken C hanesinin fazlası A’nın açığını kapatır mı?",
        "do": "“A hanesinin geliri” ayarını 40 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A hanesi = 60 / B hanesi = 20 / C hanesi = 0 / D hanesi = 0. Eşik altındaki oran %50, ortalama göreli açık %20.",
        "explain": "Endekste eşiğin üzerindeki fark sıfırlanır, başka bir hanenin açığından düşülmez."
      },
      {
        "title": "A hanesinin geliri · 80 birim",
        "predict": "A ve B eşit gelire ulaştığında açık sayısı ile açık miktarı nasıl ayrılır?",
        "do": "“A hanesinin geliri” ayarını 80 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A hanesi = 20 / B hanesi = 20 / C hanesi = 0 / D hanesi = 0. Eşik altındaki oran %50, ortalama göreli açık %10.",
        "explain": "Aynı sayıda hane sınırın altında kalırken eksik tutar küçülür."
      },
      {
        "title": "A hanesinin geliri · 100 birim",
        "predict": "A’nın geliri tam sınırdayken sınır altında hangi hane kalır?",
        "do": "“A hanesinin geliri” ayarını 100 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A hanesi = 0 / B hanesi = 20 / C hanesi = 0 / D hanesi = 0. Eşik altındaki oran %25, ortalama göreli açık %5.",
        "explain": "Eşikteki hanenin açığı sıfırdır, B’nin yirmi birimlik açığı sürer."
      }
    ]
  },
  "wow": [
    {
      "title": "Göreli açık",
      "body": "A hanesi 40 birimdeyken C hanesinin fazlası A’nın açığını kapatır mı? Endekste eşiğin üzerindeki fark sıfırlanır, başka bir hanenin açığından düşülmez. Eşik altındaki oran %50, ortalama göreli açık %20."
    },
    {
      "title": "Ağırlık",
      "body": "A ve B eşit gelire ulaştığında açık sayısı ile açık miktarı nasıl ayrılır? Aynı sayıda hane sınırın altında kalırken eksik tutar küçülür. Eşik altındaki oran %50, ortalama göreli açık %10."
    },
    {
      "title": "Eşik altı gelir",
      "body": "A’nın geliri tam sınırdayken sınır altında hangi hane kalır? Eşikteki hanenin açığı sıfırdır, B’nin yirmi birimlik açığı sürer. Eşik altındaki oran %25, ortalama göreli açık %5."
    }
  ],
  "worked": {
    "prompt": "A hanesi 40’tan 80’e çıkarsa dört hanenin göreli açığı kaç puan azalır?",
    "steps": [
      "Başlangıçta gelir eksikleri 60, 20, 0 ve 0 birimdir. Toplam açığı dört haneye dağıt.",
      "Yeni toplam açık 20 + 20 = 40 birim olur. 40 / (4 × 100) hesabı %10 verir."
    ],
    "result": "Endeks %20’den %10’a düşer. Sınır altındaki hane sayısı iki olarak kalır."
  },
  "misconceptions": [
    {
      "myth": "Açık yalnız yoksul hanelere bölünür.",
      "truth": "Bu endekste toplam açık bütün nüfusa bölünür. Yalnız sınır altındakilerin ortalaması farklı bir soruyu yanıtlar."
    },
    {
      "myth": "Sınırın üzerine çıkmadan iyileşme ölçülemez.",
      "truth": "Açık endeksi sınır aşılmadan da aynı hane içindeki gelir artışını gösterir."
    }
  ],
  "glossary": [
    {
      "term": "Yoksulluk sınırı",
      "definition": "Karşılaştırmada asgari kabul edilen gelir veya tüketim düzeyi."
    },
    {
      "term": "Baş sayım oranı",
      "definition": "Geliri sınırın altında kalanların toplam nüfusa oranı."
    },
    {
      "term": "Göreli açık",
      "definition": "Eksik gelirin yoksulluk sınırına bölümü."
    },
    {
      "term": "Ağırlık",
      "definition": "Bir gözlemin toplamda temsil ettiği kişi veya hane sayısı."
    },
    {
      "term": "Eşik altı gelir",
      "definition": "Sınırdan kesin olarak küçük olan gelir."
    }
  ],
  "bridge": {
    "body": "Bir destek programının öncesi ve sonrasında iki göstergeyi yan yana oku. Hane sayısındaki değişimle gelir eksiğindeki değişimi ayrı cümlelerle anlat.",
    "topics": [
      "Yoksulluk sınırı",
      "Baş sayım oranı",
      "Göreli açık"
    ]
  },
  "quiz": [
    {
      "question": "A hanesinin geliri → 40 birim. “A hanesi” satırında hangi değeri bulursun?",
      "options": [
        "20 birim",
        "60 birim",
        "0 birim"
      ],
      "answer": 1,
      "explanation": "Endekste eşiğin üzerindeki fark sıfırlanır, başka bir hanenin açığından düşülmez. Eşik altındaki oran %50, ortalama göreli açık %20."
    },
    {
      "question": "Yoksulluk Sınırı ve Açık Endeksi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Açık yalnız yoksul hanelere bölünür.",
        "Bu endekste toplam açık bütün nüfusa bölünür. Yalnız sınır altındakilerin ortalaması farklı bir soruyu yanıtlar.",
        "Sınırın üzerine çıkmadan iyileşme ölçülemez."
      ],
      "answer": 1,
      "explanation": "Bu endekste toplam açık bütün nüfusa bölünür. Yalnız sınır altındakilerin ortalaması farklı bir soruyu yanıtlar. Bu küçük örnekte herkes tek kişilik bir haneyi temsil eder. Örnekleme ağırlığı, bölgesel fiyat farkı ve hane büyüklüğü hesaba katılmamıştır. Gerçek bir uygulamada eşik, para birimi ve fiyat yılı birlikte belirtilmelidir."
    },
    {
      "question": "A hanesinin geliri → 100 birim. “A hanesi” satırında hangi değeri bulursun?",
      "options": [
        "60 birim",
        "20 birim",
        "0 birim"
      ],
      "answer": 2,
      "explanation": "Eşikteki hanenin açığı sıfırdır, B’nin yirmi birimlik açığı sürer. Eşik altındaki oran %25, ortalama göreli açık %5."
    }
  ],
  "next": [
    {
      "href": "lorenz-egrisi-ve-gini.html",
      "title": "Lorenz Eğrisi ve Gini Katsayısı",
      "why": "Dört kişinin toplam geliri aynı kalırken eşitliğe yaklaştığımızı eğrinin neresinde görebiliriz?"
    },
    {
      "href": "esdeger-hane-geliri.html",
      "title": "Hane Büyüklüğü ve Eşdeğer Gelir",
      "why": "Aynı hanede bir odanın ve bir mutfağın paylaşılması gelir karşılaştırmasını nasıl etkiler?"
    }
  ],
  "sources": [
    {
      "title": "Dünya Bankası · Göreli yoksulluk açığı",
      "url": "https://data360files.worldbank.org/data360-data/metadata/WB_WDI/WB_WDI_SI_POV_GAPS.pdf",
      "note": "Hane açıklarının eşiğe ve toplam nüfusa göre nasıl oranlandığını açıklar."
    },
    {
      "title": "Dünya Bankası · Hane araştırmalarından göstergelere",
      "url": "https://datanalytics.worldbank.org/PIP-Methodology/",
      "note": "Araştırma verisinden yoksulluk oranı ve yoksulluk açığı üretirken kullanılan yöntemleri belgeler."
    }
  ],
  "revision": "Aralık 2026"
};
