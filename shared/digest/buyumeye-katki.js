window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["buyumeye-katki"] = {
  "slug": "buyumeye-katki",
  "title": "Toplam Büyümede Alt Grupların Katkısı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir atölye yüzde on büyürken iki atölyenin toplam üretimi neden yalnız yüzde dört artar?",
  "hook": "Bir atölye yüzde on büyürken iki atölyenin toplam üretimi neden yalnız yüzde dört artar?",
  "predict": "İki atölyenin toplam üretimi yüz parçayı aşacak mı, altında mı kalacak?",
  "transfer": {
    "prompt": "Bir matbaa ayda 900 dergi ve 100 kitap basıyor. Dergi adedi sabitken kitap adedi iki katına çıkıyor. Toplam baskı adedi yüzde kaç artar?",
    "answer": "Başlangıçta kitapların payı yüzde 10’dur. Kitap sayısındaki yüzde 100 artış toplam üretime 10 yüzde puan katkı yapar. Basılan yayın sayısının 1.000’den 1.100’e çıkması da aynı sonucu verir."
  },
  "bigIdea": "Bir grubun katkısı, başlangıçtaki toplam içindeki payı ile kendi değişim oranının çarpımıdır. Karşılaştırılabilir fiziksel birimler kullanıldığında katkılar toplam büyüme oranını verir.",
  "story": [
    "İki atölye aynı tür parçadan başlangıçta 60 ve 40 adet üretir. İkinci atölyenin üretimi yüzde beş azalırken birincinin değişimini sen seçersin. Böylece toplam değişimi hem parça sayısından hem başlangıç payıyla ağırlıklandırılmış oranlardan okuyabilirsin.",
    "Derste iki atölyenin ürettiği parçalar aynı tanıma ve kaliteye sahiptir. Zincirlenmiş ulusal hesap serilerini aynı basit toplama kuralıyla bir araya getirmek geçerli olmayabilir. Miktarla değer arasındaki farkı belirtmek gerekir."
  ],
  "core": [
    {
      "heading": "Katkı payı",
      "body": "Bir grubun toplam değişime eklediği yüzde puan miktarı. Bir grubun katkısı, başlangıçtaki toplam içindeki payı ile kendi değişim oranının çarpımıdır. Karşılaştırılabilir fiziksel birimler kullanıldığında katkılar toplam büyüme oranını verir."
    },
    {
      "heading": "Başlangıç ağırlığı",
      "body": "Bir bileşenin ilk dönemdeki toplam içindeki payı. Altmış parçanın yüzde onu altı parçadır. Kırk parçanın yüzde beşi iki parçadır. Yeni miktarları 66 + 38 = 104 olarak topla. Başlangıçta 100 parça vardı."
    },
    {
      "heading": "Değişim oranı",
      "body": "Farkın ilk dönemdeki miktara bölümü. İkinci atölyenin başlangıç payı ve yüzde beşlik kaybı sabittir. Derste iki atölyenin ürettiği parçalar aynı tanıma ve kaliteye sahiptir. Zincirlenmiş ulusal hesap serilerini aynı basit toplama kuralıyla bir araya getirmek geçerli olmayabilir. Miktarla değer arasındaki farkı belirtmek gerekir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Birinci atölyenin üretim değişimi ayarını değiştirince “Toplam değişime katkı (yüzde puan)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Birinci atölyenin üretim değişimi · 0 %",
        "predict": "Birinci atölye yerinde saydığında toplam niçin yüzde beş düşmez?",
        "do": "“Birinci atölyenin üretim değişimi” ayarını 0 % olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Birinci atölye = 0 / İkinci atölye = -2 / Toplam = -2. Başlangıçta 100 parçadan yeni toplam 98 parçaya geçilir.",
        "explain": "İkinci atölye ilk üretimin yalnız yüzde kırkını temsil eder."
      },
      {
        "title": "Birinci atölyenin üretim değişimi · 10 %",
        "predict": "Birinci atölye yüzde on büyüdüğünde altı parça ile altı puan niçin sayıca eşit çıkar?",
        "do": "“Birinci atölyenin üretim değişimi” ayarını 10 % olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Birinci atölye = 6 / İkinci atölye = -2 / Toplam = 4. Başlangıçta 100 parçadan yeni toplam 104 parçaya geçilir.",
        "explain": "Başlangıç toplamı tam 100 parçadır, başka bir toplamda bu sayılar değişirdi."
      },
      {
        "title": "Birinci atölyenin üretim değişimi · 20 %",
        "predict": "Yüzde yirmi büyümede hangi katkı sabit kalır?",
        "do": "“Birinci atölyenin üretim değişimi” ayarını 20 % olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Birinci atölye = 12 / İkinci atölye = -2 / Toplam = 10. Başlangıçta 100 parçadan yeni toplam 110 parçaya geçilir.",
        "explain": "İkinci atölyenin başlangıç payı ve yüzde beşlik kaybı sabittir."
      }
    ]
  },
  "wow": [
    {
      "title": "Değişim oranı",
      "body": "Birinci atölye yerinde saydığında toplam niçin yüzde beş düşmez? İkinci atölye ilk üretimin yalnız yüzde kırkını temsil eder. Başlangıçta 100 parçadan yeni toplam 98 parçaya geçilir."
    },
    {
      "title": "Fiziksel miktar",
      "body": "Birinci atölye yüzde on büyüdüğünde altı parça ile altı puan niçin sayıca eşit çıkar? Başlangıç toplamı tam 100 parçadır, başka bir toplamda bu sayılar değişirdi. Başlangıçta 100 parçadan yeni toplam 104 parçaya geçilir."
    },
    {
      "title": "Yüzde puan",
      "body": "Yüzde yirmi büyümede hangi katkı sabit kalır? İkinci atölyenin başlangıç payı ve yüzde beşlik kaybı sabittir. Başlangıçta 100 parçadan yeni toplam 110 parçaya geçilir."
    }
  ],
  "worked": {
    "prompt": "Birinci atölye yüzde on büyüdüğünde toplam ve iki katkı ne olur?",
    "steps": [
      "Altmış parçanın yüzde onu altı parçadır. Kırk parçanın yüzde beşi iki parçadır.",
      "Yeni miktarları 66 + 38 = 104 olarak topla. Başlangıçta 100 parça vardı."
    ],
    "result": "Birinci atölye +6, ikincisi −2 yüzde puan getirir. Toplam büyüme yüzde 4 olur."
  },
  "misconceptions": [
    {
      "myth": "İki büyüme oranının basit ortalaması her zaman yeterlidir.",
      "truth": "Bileşenlerin ağırlıkları farklı olduğunda basit ortalama toplamı temsil etmez."
    },
    {
      "myth": "Negatif katkı üretimin tamamen durduğu anlamına gelir.",
      "truth": "Bir grup hâlâ üretirken ilk döneme göre daha az üretmiş olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Katkı payı",
      "definition": "Bir grubun toplam değişime eklediği yüzde puan miktarı."
    },
    {
      "term": "Başlangıç ağırlığı",
      "definition": "Bir bileşenin ilk dönemdeki toplam içindeki payı."
    },
    {
      "term": "Değişim oranı",
      "definition": "Farkın ilk dönemdeki miktara bölümü."
    },
    {
      "term": "Fiziksel miktar",
      "definition": "Aynı ölçü birimiyle sayılan üretim."
    },
    {
      "term": "Yüzde puan",
      "definition": "Yüzde ölçeği üzerinde ifade edilen toplamsal fark."
    }
  ],
  "bridge": {
    "body": "Bir ulaşım raporunda iki hattın yolcu sayısını al. Önceki yılın yolcu paylarıyla ağırlıklandırarak hangi hattın toplam artışa kaç puan kattığını hesapla.",
    "topics": [
      "Katkı payı",
      "Başlangıç ağırlığı",
      "Değişim oranı"
    ]
  },
  "quiz": [
    {
      "question": "Birinci atölyenin üretim değişimi → 0 %. “Toplam” satırında hangi değeri bulursun?",
      "options": [
        "4 yüzde puan",
        "-2 yüzde puan",
        "10 yüzde puan"
      ],
      "answer": 1,
      "explanation": "İkinci atölye ilk üretimin yalnız yüzde kırkını temsil eder. Başlangıçta 100 parçadan yeni toplam 98 parçaya geçilir."
    },
    {
      "question": "Toplam Büyümede Alt Grupların Katkısı örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "İki büyüme oranının basit ortalaması her zaman yeterlidir.",
        "Bileşenlerin ağırlıkları farklı olduğunda basit ortalama toplamı temsil etmez.",
        "Negatif katkı üretimin tamamen durduğu anlamına gelir."
      ],
      "answer": 1,
      "explanation": "Bileşenlerin ağırlıkları farklı olduğunda basit ortalama toplamı temsil etmez. Derste iki atölyenin ürettiği parçalar aynı tanıma ve kaliteye sahiptir. Zincirlenmiş ulusal hesap serilerini aynı basit toplama kuralıyla bir araya getirmek geçerli olmayabilir. Miktarla değer arasındaki farkı belirtmek gerekir."
    },
    {
      "question": "Birinci atölyenin üretim değişimi → 20 %. “Toplam” satırında hangi değeri bulursun?",
      "options": [
        "-2 yüzde puan",
        "4 yüzde puan",
        "10 yüzde puan"
      ],
      "answer": 2,
      "explanation": "İkinci atölyenin başlangıç payı ve yüzde beşlik kaybı sabittir. Başlangıçta 100 parçadan yeni toplam 110 parçaya geçilir."
    }
  ],
  "next": [
    {
      "href": "girdi-cikti-gereksinimi.html",
      "title": "Girdi–Çıktı Modelinde Brüt Üretim",
      "why": "Seksen birim nihai talebi karşılamak için neden seksenden fazla üretim gerekebilir?"
    },
    {
      "href": "laspeyres-ve-paasche.html",
      "title": "Fiyat Endekslerinde İki Sepet",
      "why": "Aynı iki fiyat artışını izleyen iki endeks neden ayrı değerler verir?"
    }
  ],
  "sources": [
    {
      "title": "BEA · Ulusal hesaplarda değişim ve büyüme",
      "url": "https://www.bea.gov/resources/methodologies/nipa-handbook/pdf/chapters-01-04.pdf",
      "note": "Toplam üretimde bir bileşenin değişime katkısını ve ağırlık seçimini tartışır."
    },
    {
      "title": "BEA · Ulusal hesapların okunması",
      "url": "https://apps.bea.gov/scb/pdf/misc/nipaguid.pdf",
      "note": "Ekonominin büyümesi ile tek tek bileşenlerin büyümesinin neden farklı büyüklükler olduğunu açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
