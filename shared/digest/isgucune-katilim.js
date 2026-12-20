window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isgucune-katilim"] = {
  "slug": "isgucune-katilim",
  "predict": "Yeni katılanlardan sonra iş arayanlar işgücünün yüzde kaçını oluşturacak?",
  "transfer": {
    "prompt": "Başlangıçtaki on işsizden beşi işe girer, kimse yeni iş aramazsa katılım nasıl değişir?",
    "answer": "İşgücü yine 70 kişi, katılım %70 kalır. İşsiz sayısı ise beş kişiye iner. İşsizlik oranı 5/70 ile yaklaşık %7,14 olur."
  },
  "title": "İşgücüne Katılım, İstihdam ve İşsizlik",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İş bulanların sayısı artarken işsizlik oranı nasıl yükselebilir? Önce iki sayıyı da sıfırla. Sonra beş kişiyi işe yerleştir ve on yeni iş arayan ekle.",
  "hook": "İş bulanların sayısı artarken işsizlik oranı nasıl yükselebilir? Yüz yetişkinin yaşadığı bir yerde altmış kişi çalışıyor, on kişi iş arıyor ve çalışmaya hazır. Beş kişi işe başladı. Aynı sırada daha önce iş aramayan on kişi iş aramaya koyuldu. Sayılar ne anlatıyor?",
  "bigIdea": "İşsizlik oranının paydası çalışanlarla işsizlerin toplamıdır. Katılım ve istihdam oranlarında ise çalışma çağındaki nüfusu kullanırız. Farklı paydalar nedeniyle oranlar aynı yönde değişebilir.",
  "story": [
    "Yüz çalışma çağındaki yetişkinin 60’ı çalışıyor, 10’u işsiz ve iş arıyor. Kalan 30 kişi başlangıçta işgücüne dahil değil. Bu son gruptan bazı kişiler çalışmaya hazır biçimde iş aramaya başladığında çalışan sayısı aynı kalır.",
    "Bu örnek sabit çalışma çağındaki nüfus ve açıkça tanımlanmış üç durum kullanır. Bir anketin referans haftası, işe hazır olma ve aktif arama ölçütleri değişirse sınıflandırma da değişebilir. Çizelge kişilerin neden iş aramadığını açıklamaz.",
    "Bir kursun son gününde altı mezun ertesi sabah iş aramaya başlayacağını söyledi. Hiçbiri önceki hafta çalışmıyordu. Bir hafta sonra görüşmeyi tekrarladığımızda yalnızca kimin çalıştığını sormak, mezunların işgücündeki yerini belirlememize yeter mi?"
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
    },
    {
      "heading": "Noktalar hangi sınırı geçiyor?",
      "body": "Mavi gruptan sarıya geçen biri hem işsiz sayısını hem işgücünü artırıyor. Sarıdan yeşile geçen biri işgücünün içinde yer değiştiriyor. İşsiz sayısı düşerken işgücünün büyüklüğü değişmiyor.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İş aramaya başlayan on kişi</strong>",
        "İş aramaya on kişi daha başladığında üç oranı yan yana yaz.",
        "İstihdam yine 60, işsiz sayısı 20 ve yeni işgücü 80 kişidir.",
        "İstihdam oranı 60/100, katılım 80/100, işsizlik 20/80 hesabıyla bulunur.",
        "Oranlar sırasıyla yüzde 60, yüzde 80 ve yüzde 25’tir. Kimsenin işini kaybetmesi gerekmedi."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#isgucu-gecisi\">İki geçişi aynı anda izle</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "İki geçişi aynı anda izle",
        "id": "deney-isgucu-gecisi",
        "predict": "Aynı ay içinde hem istihdam oranı hem işsizlik oranı yükselebilir mi?",
        "do": "Önce iki sayıyı da sıfırla. Sonra beş kişiyi işe yerleştir ve on yeni iş arayan ekle.",
        "observe": "İlk geçiş yalnız sarı ile yeşili etkiler. İkincisinde mavi grup küçülür.",
        "explain": "Örnekte yeni arayanların işi yok ve hepsi çalışmaya hazır. Mavi noktalar işgücünün dışında kalanları temsil ediyor."
      },
      {
        "title": "İş aramaya başlayan kişi · 0 kişi",
        "predict": "Yeni katılımcı yokken hangi oran yalnız 70 kişiyi payda yapar?",
        "do": "“İş aramaya başlayan kişi” ayarını 0 kişi olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İstihdam oranı = 60 / İşgücüne katılım = 70 / İşsizlik oranı = 14,285714. 100 yetişkin içinde çalışan 60 kişi, iş arayan 10 kişi.",
        "explain": "İşsizler yalnız işgücüne bölünür, işgücü dışındaki 30 kişi bu paydada yer almaz.",
        "id": "deney-is-aramaya-baslayan-kisi-0-kisi"
      },
      {
        "title": "İş aramaya başlayan kişi · 10 kişi",
        "predict": "On yeni katılımcı çalışmaya başlamazsa istihdam oranı neden sabit?",
        "do": "“İş aramaya başlayan kişi” ayarını 10 kişi olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İstihdam oranı = 60 / İşgücüne katılım = 80 / İşsizlik oranı = 25. 100 yetişkin içinde çalışan 60 kişi, iş arayan 20 kişi.",
        "explain": "Çalışan sayısı ve çalışma çağındaki toplam nüfus değişmemiştir.",
        "id": "deney-is-aramaya-baslayan-kisi-10-kisi"
      },
      {
        "title": "İş aramaya başlayan kişi · 20 kişi",
        "predict": "Yirmi kişi iş aramaya geçtiğinde işsizlikle katılım aynı yönde mi hareket eder?",
        "do": "“İş aramaya başlayan kişi” ayarını 20 kişi olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İstihdam oranı = 60 / İşgücüne katılım = 90 / İşsizlik oranı = 33,333333. 100 yetişkin içinde çalışan 60 kişi, iş arayan 30 kişi.",
        "explain": "Yeni arayanlar iki oranın da payına girer, paydalar ise farklıdır.",
        "id": "deney-is-aramaya-baslayan-kisi-20-kisi"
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
    "title": "Beş işe giriş, on yeni başvuru",
    "prompt": "On yeni kişi iş arıyor, önceki işsizlerin beşi işe başlıyor. Yeni oranlar nedir?",
    "steps": [
      "Çalışan sayısı 60 + 5 = 65 olur.",
      "İşsiz sayısı 10 − 5 + 10 = 15’tir.",
      "İşgücünde 65 + 15 = 80 kişi var. İşsizlik oranı 15/80 olur."
    ],
    "result": "İşgücüne katılım %80, istihdam %65 ve işsizlik %18,75. Başlangıçta işsizlik yaklaşık %14,29’du."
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
      "question": "Yeni işe giren bir işsiz hangi iki grubun toplamını sabit bırakır?",
      "options": [
        "Çalışanlar ve işsizler",
        "İşsizler ve işgücü dışındakiler",
        "Çalışanlar ve işgücü dışındakiler"
      ],
      "answer": 0,
      "explanation": "İşe başlayan kişi zaten işgücündeydi. İşgücünün yalnızca bileşimi değişir."
    },
    {
      "question": "Çalışmayan birini işsiz olarak sınıflandırmak için neyi araştırırsın?",
      "options": [
        "İşsiz sayılmak için anketin arama ve çalışmaya hazır olma koşulları da değerlendirilir.",
        "Çalışmayan herkes işsiz sayılır.",
        "İşsizlik ve istihdam oranları toplamı yüzdür."
      ],
      "answer": 0,
      "explanation": "Çalışmayan kişi iş aramıyorsa ya da çalışmaya hazır değilse bu örnekte işgücünün dışında kalır. Bu yüzden çalışıp çalışmadığını sormak yetmez."
    },
    {
      "question": "60 kişi çalışıyor, 10 kişi işsiz. Daha önce işgücünde olmayan 20 kişi çalışmaya hazır ve iş aramaya başladı. İşsizlik oranı ne olur?",
      "options": [
        "%14,285714",
        "%33,333333",
        "%25"
      ],
      "answer": 1,
      "explanation": "Yeni arayanlarla işsiz sayısı 10 + 20 = 30 olur. İşgücü 60 + 30 = 90 kişi. İşsizlerin bu gruptaki payı 30/90, yani yaklaşık %33,33’tür."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "İş bulanların sayısı artarken işsizlik oranı nasıl yükselebilir?",
    "intro": "Yüz yetişkinin yaşadığı bir yerde altmış kişi çalışıyor, on kişi iş arıyor ve çalışmaya hazır. Beş kişi işe başladı. Aynı sırada daha önce iş aramayan on kişi iş aramaya koyuldu. Sayılar ne anlatıyor?",
    "lens": "İşgücü dışından gelenlerin hangi bölüme geçtiğini izle. İşgücünün büyüklüğü aynı olduğunda bile işsiz sayısı nasıl değişiyor?",
    "practice": "İki hareketi ayır",
    "takeaway": "İşsizlik oranının paydası çalışanlarla işsizlerin toplamıdır. Katılım ve istihdam oranlarında ise çalışma çağındaki nüfusu kullanırız. Farklı paydalar nedeniyle oranlar aynı yönde değişebilir."
  },
  "moments": {
    "İş aramaya başlıyor": {
      "at": 960,
      "question": "İşgücü seksen kişiye çıktığında iş arayanların payı ne oldu?",
      "description": "Yirmi işsiz ve altmış çalışan var. Pay 20/80, yani %25."
    },
    "İşte çalışmaya başlıyor": {
      "at": 960,
      "question": "Bu kez işgücü yine seksen kişiyken işsizlik neden daha düşük?",
      "description": "On kişi doğrudan çalışmaya başladı. On işsizin seksen kişilik işgücündeki payı %12,5."
    }
  }
};
