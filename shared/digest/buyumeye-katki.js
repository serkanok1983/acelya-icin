window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["buyumeye-katki"] = {
  "slug": "buyumeye-katki",
  "title": "Toplam Büyümede Alt Grupların Katkısı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki atölyeden biri daha hızlı küçülürken toplam üretim artabilir mi? Küçülme oranını %15’te tut. A’nın ilk üretimini 50’den 80’e götür.",
  "hook": "İki atölyeden biri daha hızlı küçülürken toplam üretim artabilir mi? Aynı ürünü yapan iki atölyenin raporu önünde. Birincisi %10 büyüyor, ikincisi %15 küçülüyor. Yüzde işaretlerini kapat. Fazladan kaç parça geldiğini ve kaç parçanın eksildiğini bulmak için hangi iki sayı daha gerekiyor?",
  "predict": "Altı yeni parçayı eksilenlerle bire bir eşleştirsen geriye artı mı eksi mi kalır? Kaç tane?",
  "transfer": {
    "prompt": "Toplam üretim 200 yerine 400 parçadan başlarsa aynı on parçalık artış kaç puan katkı verir?",
    "answer": "İlk durumda 10/200 = %5 iken ikinci durumda 10/400 = %2,5 olur. Aynı artış ikinci toplamın büyümesine 2,5 puan katkı verir."
  },
  "bigIdea": "Her grubun büyüme oranını başlangıç toplamındaki payıyla çarparsak toplam büyümeye katkısını yüzde puan olarak buluruz. Negatif katkıları da işaretleriyle toplarız.",
  "story": [
    "Birinci atölyenin ustası “Yüzde on fazla ürettik” diyor. Öteki “Biz yüzde beş geride kaldık” diye ekliyor. İkisine de aynı soruyu sor. Geçen ay kaç parça yapmıştın? Birinden 60, ötekinden 40 yanıtını alınca iki yüzdenin dayandığı miktarları da biliyorsun.",
    "Masaya altı yeşil pul koy. Her biri büyük atölyede fazladan üretilen bir parçayı göstersin. Küçük atölyede eksilen her parça için bir kırmızı pul bırak. Her kırmızıya karşılık bir yeşili kaldır. Masada kalan pullar sana hem değişimin yönünü hem büyüklüğünü söyleyecek."
  ],
  "core": [
    {
      "heading": "Başlangıç ağırlığı",
      "body": "İlk üretimde her yüz parçadan altmışı birinci atölyeden çıkıyor. Birinci atölye %10 büyürse toplamda yüz parçaya altı yeni parça ekliyor. Başlangıç payı büyüdükçe aynı orandaki artışın toplam üzerindeki etkisi de büyür."
    },
    {
      "heading": "Parçadan yüzde puanına",
      "body": "Başlangıçta 100 parça varsa altı ek parça toplam büyümeye 6 yüzde puanı katar. Başlangıç toplamı 200 parça olsaydı altı ek parçanın katkısı 6 / 200 = 0,03, yani 3 yüzde puanı olurdu."
    },
    {
      "heading": "Eşiği bulmak",
      "body": "İlk atölye altı parça ekliyor. İkinci atölyenin 40 parçasından altısı eksilirse toplam değişmez. Demek ki ikinci atölyenin kaybı %15’i geçince, ilk atölye büyümeyi sürdürse de toplam küçülür."
    },
    {
      "heading": "Karşılıklı iki çubuk",
      "body": "Üst şerit başlangıçtaki yüz parçayı bölüştürüyor. Altta yalnız değişimler var. Başlangıç toplamı tam yüz olduğu için bir parçalık net artış aynı zamanda bir puan büyüme demektir. Başka bir toplamda bu sayılar örtüşmeyebilir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yeni toplam yüzün altında</strong>",
        "Birinci atölye %10 büyüyor. İkincisi %20 küçülüyor. Toplamda on puanlık bir kayıp bekleyen birine hesabı nasıl gösterirsin?",
        "İlk atölye 60 × 0,10 = 6 parça ekliyor.",
        "İkincide 40 × 0,20 = 8 parça eksiliyor.",
        "Yeni üretimler 66 ve 32. Toplam 98 parçayı başlangıçtaki 100 parçayla karşılaştır.",
        "Net değişim −2 parça. İlk katkı +6, ikincisi −8 yüzde puanı. Toplam üretim %2 küçüldü."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#atolye-tartisi\">İki atölyenin ağırlığını değiştir</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "İki atölyenin ağırlığını değiştir",
        "id": "deney-atolye-tartisi",
        "predict": "A %10 büyürken B %15 küçülüyorsa toplam üretim hangi başlangıç dağılımında değişmez?",
        "do": "Küçülme oranını %15’te tut. A’nın ilk üretimini 50’den 80’e götür.",
        "observe": "60’ta iki çubuk eşitlenir. A daha fazla pay aldıkça net değişim pozitife geçer.",
        "explain": "Burada üretim dönem ortalaması olduğu için kesirli parçalar görebilirsin. İki atölyede de aynı birimi kullanıyoruz."
      },
      {
        "title": "Birinci atölyenin üretim değişimi · 0 %",
        "predict": "Birinci atölye 60 parçada kalırsa toplam üretim ne kadar düşer?",
        "do": "Birinci atölye için %0, ikinci atölye için %5 kayıp seç. Bu örneği sabitle.",
        "observe": "İkinci atölye 40 yerine 38 parça üretiyor. İki atölyenin toplamı 98.",
        "explain": "İki parça, küçük atölyenin üretiminin %5’i, başlangıç toplamının ise %2’si.",
        "id": "deney-birinci-atolyenin-uretim-degisimi-0"
      },
      {
        "title": "Birinci atölyenin üretim değişimi · 10 %",
        "predict": "Birinci atölyenin %10 artışı iki parçalık kaybı karşılayacak mı?",
        "do": "İlk atölyeyi %10 büyüt. İkinci atölyede kayıp yine %5 olsun. İki katkıyı oku.",
        "observe": "Birinci atölyeden altı parça daha geldi. İki eksiği kapattıktan sonra dört parça kaldı.",
        "explain": "Yüzde değişimlerin ortalaması %2,5 olurdu. Başlangıç üretimlerini hesaba katınca toplam %4 büyür.",
        "id": "deney-birinci-atolyenin-uretim-degisimi-10"
      },
      {
        "title": "Birinci atölyenin üretim değişimi · 20 %",
        "predict": "Birinci atölyenin büyüme hızı iki katına çıkarsa toplamın büyüme hızı da iki katına çıkar mı?",
        "do": "İlk atölye için %20 artış, ikinci için %5 kayıp seç. Toplam satırını önceki sonuçla karşılaştır.",
        "observe": "İlk katkı 6 puandan 12’ye çıktı. Kayıp yine 2 puan. Yeni toplam 110 parça.",
        "explain": "İki katına çıkan ilk katkı oldu. Net büyüme %4’ten %10’a çıktı çünkü ikinci atölyedeki eksik iki parçayla sınırlı kaldı.",
        "id": "deney-birinci-atolyenin-uretim-degisimi-20"
      }
    ]
  },
  "wow": [
    {
      "title": "İki ayrı on",
      "body": "Her iki atölye de %10 büyüseydi biri altı, diğeri dört parça eklerdi. Toplam yine %10 büyürdü. Ortak oran, parçaların farklı sayıda gelmesine engel olmaz."
    },
    {
      "title": "Yer değiştir",
      "body": "Altmış parçalık atölye %5 küçülsün, kırk parçalık olan %10 büyüsün. Bu kez üç eksiye dört artı karşılık gelir. Aynı oranlar yalnız bir parça kazandırdı."
    },
    {
      "title": "Çıktının birimi",
      "body": "Bir kapı ile bir vida imalatını tek bir parça sayısında toplamak neyi anlatır? Burada ikisi de aynı tür parçayı ürettiği için iki atölyenin çıktılarını doğrudan sayabiliyorsun."
    }
  ],
  "worked": {
    "title": "İki değişim birbirini siliyor",
    "prompt": "A 60 parçadan başlayıp %10 büyüyor. B 40 parçadan başlayıp %15 küçülüyor. Toplam ne olur?",
    "steps": [
      "A’nın üretimi 6 artarak 66 olur.",
      "B’nin üretimi 6 azalarak 34 olur.",
      "Yeni toplam 66 + 34 = 100 eder."
    ],
    "result": "A’nın 6 puanlık katkısını B’nin −6 puanı karşılar. Toplam değişmez."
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
      "question": "Bir grubun büyümesini hangi payla çarparsın?",
      "options": [
        "Başlangıç üretimindeki payıyla",
        "Dönem sonundaki payıyla",
        "Diğer grubun büyüme oranıyla"
      ],
      "answer": 0,
      "explanation": "Grubun ilk miktarına uygulanan oran o gruptaki değişimi verir. Toplamın da ilk değerini kullanırız."
    },
    {
      "question": "Altmış parçalık atölye altı parça ekledi. Ötekinin kırk parçasındaki hangi kayıp toplamı sabit tutar?",
      "options": [
        "%6",
        "%10",
        "%15"
      ],
      "answer": 2,
      "explanation": "40 × 0,15 = 6 parça. Artı ve eksi birbirini götürür."
    },
    {
      "question": "Toplam ilk üretim 300 parça, bir grubun ek üretimi altı parça. Grubun büyümeye katkısı kaç puan?",
      "options": [
        "6 puan",
        "2 puan",
        "18 puan"
      ],
      "answer": 1,
      "explanation": "6 / 300 = 0,02. Toplam üretimin yüzde ikisi kadar ek parça var."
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
  "revision": "Aralık 2026",
  "moments": {
    "%5": {
      "at": 850,
      "question": "İki eksiyi eşleştirince altı yeni parçanın kaçı fazladan kalıyor?",
      "description": "İkinci atölye 38 parçada. İki eksiye karşılık gelecek iki artıyı çıkarınca dört artı kalır."
    },
    "%20": {
      "at": 910,
      "question": "Her yeni parçayla bir eksiği kapatırsan hangi renkten kaç işaret kalacak?",
      "description": "Altı artının karşısında sekiz eksi var. Son iki eksinin üzerinde artı işareti yok."
    }
  },
  "reading": {
    "question": "İki atölyeden biri daha hızlı küçülürken toplam üretim artabilir mi?",
    "intro": "Aynı ürünü yapan iki atölyenin raporu önünde. Birincisi %10 büyüyor, ikincisi %15 küçülüyor. Yüzde işaretlerini kapat. Fazladan kaç parça geldiğini ve kaç parçanın eksildiğini bulmak için hangi iki sayı daha gerekiyor?",
    "lens": "Bir atölyedeki altı artıyla ötekindeki eksileri eşleştir. Hangi koşulda artıların bir kısmı karşılıksız kalıyor?",
    "practice": "İki üretim payını değiştir",
    "takeaway": "Her grubun büyüme oranını başlangıç toplamındaki payıyla çarparsak toplam büyümeye katkısını yüzde puan olarak buluruz. Negatif katkıları da işaretleriyle toplarız."
  }
};
