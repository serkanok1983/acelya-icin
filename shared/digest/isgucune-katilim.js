window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isgucune-katilim"] = {
  "slug": "isgucune-katilim",
  "predict": "Yeni katılanlardan sonra iş arayanlar işgücünün yüzde kaçını oluşturacak?",
  "transfer": {
    "prompt": "Bir kasabada 90 kişi çalışıyor, 10 kişi iş arıyor. İş arayanlardan beşi aramayı bırakıyor. Kimse işe girmediği hâlde işsizlik oranı düşebilir mi?",
    "answer": "Başta işgücündeki 100 kişinin 10’u işsizdir. Sonra işgücü 95 kişiye, işsiz sayısı beşe iner. İşsizlik oranı yüzde 10’dan yaklaşık yüzde 5,3’e düşerken çalışanların sayısı aynı kalır."
  },
  "title": "İşgücüne Katılım, İstihdam ve İşsizlik",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kasabada kimse işini kaybetmeden ölçülen işsizlik oranı nasıl artabilir?",
  "hook": "Bir kasabada 60 kişi çalışıyor, 10 kişi iş arıyor. İşgücüne on kişi daha katılacak. Bu kişilerin hemen işe başlamasıyla iş aramaya başlaması arasında işsizlik oranı bakımından nasıl bir fark beklersin? İki durumda da katılımın nereye ulaştığına bak.",
  "bigIdea": "Çalışanlarla işsizler birlikte işgücünü oluşturur. İşsizlik oranı, işsizlerin işgücü içindeki payıdır. İstihdam oranını bulurken çalışanları, katılım oranını bulurken işgücünü çalışma çağındaki nüfusa bölersin.",
  "story": [
    "Yüz çalışma çağındaki yetişkinin 60’ı çalışıyor, 10’u işsiz ve iş arıyor. Kalan 30 kişi başlangıçta işgücüne dahil değil. Bu son gruptan bazı kişiler çalışmaya hazır biçimde iş aramaya başladığında çalışan sayısı aynı kalır.",
    "Bu örnek sabit çalışma çağındaki nüfus ve açıkça tanımlanmış üç durum kullanır. Bir anketin referans haftası, işe hazır olma ve aktif arama ölçütleri değişirse sınıflandırma da değişebilir. Çizelge kişilerin neden iş aramadığını açıklamaz."
  ],
  "core": [
    {
      "heading": "İşgücü",
      "body": "İstihdamdakiler ile işsiz tanımını karşılayan kişilerin toplamı. İstihdam oranı çalışanları çalışma çağındaki nüfusa böler. İşsizlik oranı ise işsizleri işgücüne, yani istihdamdakilerle işsizlerin toplamına böler. Katılım oranı üçüncü bir oran olup işgücünü nüfusa bağlar."
    },
    {
      "heading": "İstihdam oranı",
      "body": "Çalışan sayısının çalışma çağındaki nüfusa oranı. İstihdam yine 60, işsiz sayısı 20 ve yeni işgücü 80 kişidir. İstihdam oranı 60/100, katılım 80/100, işsizlik 20/80 hesabıyla bulunur."
    },
    {
      "heading": "İşsizlik oranı",
      "body": "İşsiz sayısının işgücüne oranı. Yeni arayanlar iki oranın da payına girer, paydalar ise farklıdır. Bu örnek sabit çalışma çağındaki nüfus ve açıkça tanımlanmış üç durum kullanır. Bir anketin referans haftası, işe hazır olma ve aktif arama ölçütleri değişirse sınıflandırma da değişebilir. Çizelge kişilerin neden iş aramadığını açıklamaz."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. İş aramaya başlayan kişi ayarını değiştirince “Oran (%)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "İş aramaya başlayan kişi · 0 kişi",
        "predict": "Yeni katılımcı yokken hangi oran yalnız 70 kişiyi payda yapar?",
        "do": "“İş aramaya başlayan kişi” ayarını 0 kişi olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İstihdam oranı = 60 / İşgücüne katılım = 70 / İşsizlik oranı = 14,285714. 100 yetişkin içinde çalışan 60 kişi, iş arayan 10 kişi.",
        "explain": "İşsizler yalnız işgücüne bölünür, işgücü dışındaki 30 kişi bu paydada yer almaz."
      },
      {
        "title": "İş aramaya başlayan kişi · 10 kişi",
        "predict": "On yeni katılımcı çalışmaya başlamazsa istihdam oranı neden sabit?",
        "do": "“İş aramaya başlayan kişi” ayarını 10 kişi olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İstihdam oranı = 60 / İşgücüne katılım = 80 / İşsizlik oranı = 25. 100 yetişkin içinde çalışan 60 kişi, iş arayan 20 kişi.",
        "explain": "Çalışan sayısı ve çalışma çağındaki toplam nüfus değişmemiştir."
      },
      {
        "title": "İş aramaya başlayan kişi · 20 kişi",
        "predict": "Yirmi kişi iş aramaya geçtiğinde işsizlikle katılım aynı yönde mi hareket eder?",
        "do": "“İş aramaya başlayan kişi” ayarını 20 kişi olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İstihdam oranı = 60 / İşgücüne katılım = 90 / İşsizlik oranı = 33,333333. 100 yetişkin içinde çalışan 60 kişi, iş arayan 30 kişi.",
        "explain": "Yeni arayanlar iki oranın da payına girer, paydalar ise farklıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "İşsizlik oranı",
      "body": "Yeni katılımcı yokken hangi oran yalnız 70 kişiyi payda yapar? İşsizler yalnız işgücüne bölünür, işgücü dışındaki 30 kişi bu paydada yer almaz. 100 yetişkin içinde çalışan 60 kişi, iş arayan 10 kişi."
    },
    {
      "title": "Katılım oranı",
      "body": "On yeni katılımcı çalışmaya başlamazsa istihdam oranı neden sabit? Çalışan sayısı ve çalışma çağındaki toplam nüfus değişmemiştir. 100 yetişkin içinde çalışan 60 kişi, iş arayan 20 kişi."
    },
    {
      "title": "Referans dönemi",
      "body": "Yirmi kişi iş aramaya geçtiğinde işsizlikle katılım aynı yönde mi hareket eder? Yeni arayanlar iki oranın da payına girer, paydalar ise farklıdır. 100 yetişkin içinde çalışan 60 kişi, iş arayan 30 kişi."
    }
  ],
  "worked": {
    "prompt": "İş aramaya on kişi daha başladığında üç oranı yan yana yaz.",
    "steps": [
      "İstihdam yine 60, işsiz sayısı 20 ve yeni işgücü 80 kişidir.",
      "İstihdam oranı 60/100, katılım 80/100, işsizlik 20/80 hesabıyla bulunur."
    ],
    "result": "Oranlar sırasıyla yüzde 60, yüzde 80 ve yüzde 25’tir. Kimsenin işini kaybetmesi gerekmedi."
  },
  "misconceptions": [
    {
      "myth": "Çalışmayan herkes işsiz sayılır.",
      "truth": "İşsiz sayılmak için anketin arama ve çalışmaya hazır olma koşulları da değerlendirilir."
    },
    {
      "myth": "İşsizlik ve istihdam oranları toplamı yüzdür.",
      "truth": "Bu iki oran farklı paydalar kullandığından birbirinin tümleyeni değildir."
    }
  ],
  "glossary": [
    {
      "term": "İşgücü",
      "definition": "İstihdamdakiler ile işsiz tanımını karşılayan kişilerin toplamı."
    },
    {
      "term": "İstihdam oranı",
      "definition": "Çalışan sayısının çalışma çağındaki nüfusa oranı."
    },
    {
      "term": "İşsizlik oranı",
      "definition": "İşsiz sayısının işgücüne oranı."
    },
    {
      "term": "Katılım oranı",
      "definition": "İşgücündeki kişi sayısının çalışma çağındaki nüfusa oranı."
    },
    {
      "term": "Referans dönemi",
      "definition": "Kişinin çalışma durumunun değerlendirildiği zaman aralığı."
    }
  ],
  "bridge": {
    "body": "İki kasabanın işsizlik oranlarını karşılaştırırken nüfus ve katılımı da iste. İş aramaktan vazgeçenlerin sayısı değişirse aynı istihdam tablosu başka bir oran üretebilir.",
    "topics": [
      "İşgücü",
      "İstihdam oranı",
      "İşsizlik oranı"
    ]
  },
  "quiz": [
    {
      "question": "İş aramaya başlayan kişi → 0 kişi. “İşsizlik oranı” satırında hangi değeri bulursun?",
      "options": [
        "%14,285714",
        "%25",
        "%33,333333"
      ],
      "answer": 0,
      "explanation": "İşsizler yalnız işgücüne bölünür, işgücü dışındaki 30 kişi bu paydada yer almaz. 100 yetişkin içinde çalışan 60 kişi, iş arayan 10 kişi."
    },
    {
      "question": "İşgücüne Katılım, İstihdam ve İşsizlik örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "İşsiz sayılmak için anketin arama ve çalışmaya hazır olma koşulları da değerlendirilir.",
        "Çalışmayan herkes işsiz sayılır.",
        "İşsizlik ve istihdam oranları toplamı yüzdür."
      ],
      "answer": 0,
      "explanation": "İşsiz sayılmak için anketin arama ve çalışmaya hazır olma koşulları da değerlendirilir. Bu örnek sabit çalışma çağındaki nüfus ve açıkça tanımlanmış üç durum kullanır. Bir anketin referans haftası, işe hazır olma ve aktif arama ölçütleri değişirse sınıflandırma da değişebilir. Çizelge kişilerin neden iş aramadığını açıklamaz."
    },
    {
      "question": "İş aramaya başlayan kişi → 20 kişi. “İşsizlik oranı” satırında hangi değeri bulursun?",
      "options": [
        "%14,285714",
        "%33,333333",
        "%25"
      ],
      "answer": 1,
      "explanation": "Yeni arayanlar iki oranın da payına girer, paydalar ise farklıdır. 100 yetişkin içinde çalışan 60 kişi, iş arayan 30 kişi."
    }
  ],
  "next": [
    {
      "href": "yoksulluk-acigi.html",
      "title": "Yoksulluk Sınırı ve Açık Endeksi",
      "why": "Eşik altında aynı sayıda hane kalırken yoksulluk açığı azalabilir mi?"
    },
    {
      "href": "esdeger-hane-geliri.html",
      "title": "Hane Büyüklüğü ve Eşdeğer Gelir",
      "why": "Aynı hanede bir odanın ve bir mutfağın paylaşılması gelir karşılaştırmasını nasıl etkiler?"
    }
  ],
  "sources": [
    {
      "title": "ILO · İşgücü araştırması tanımları",
      "url": "https://ilostat.ilo.org/databases/lfs/description/",
      "note": "Çalışanları, işsizleri ve işgücünün dışında kalanları ayıran araştırma tanımlarını verir."
    },
    {
      "title": "Dünya Bankası · İstihdamın nüfusa oranı",
      "url": "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SL.EMP.TOTL.SP.ZS",
      "note": "İstihdam oranının hesaplanmasında kullanılan nüfus paydasını belirtir."
    }
  ],
  "revision": "Aralık 2026"
};
