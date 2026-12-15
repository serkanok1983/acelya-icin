window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["buyumeye-katki"] = {
  "slug": "buyumeye-katki",
  "title": "Toplam Büyümede Alt Grupların Katkısı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Altmış ve kırk parçayla başlayan iki atölyenin kazançlarını ve kayıplarını eşleştir. Bir atölyedeki yüzde değişimin toplamı kaç puan oynattığını hesapla.",
  "hook": "Üretim toplantısında iki haber var. Büyük atölye altı parça fazla üretmiş, küçük olan yavaşlamış. Hangi kayıpta bu altı parça açığı kapatmaya yetmez?",
  "predict": "Altı yeni parçayı eksilenlerle bire bir eşleştirsen geriye artı mı eksi mi kalır? Kaç tane?",
  "transfer": {
    "prompt": "Bir matbaa ayda 900 dergi ve 100 kitap basıyor. Dergi adedi sabitken kitap adedi iki katına çıkıyor. Toplam baskı adedi yüzde kaç artar?",
    "answer": "Başlangıçta kitapların payı yüzde 10’dur. Kitap sayısındaki yüzde 100 artış toplam üretime 10 yüzde puan katkı yapar. Basılan yayın sayısının 1.000’den 1.100’e çıkması da aynı sonucu verir."
  },
  "bigIdea": "Büyüme oranını her atölyenin kendi başlangıç üretimiyle çarp. Böylece iki değişimi de parça cinsinden ifade edebilirsin. Net değişimi toplam başlangıç üretimine böldüğünde iki atölyenin birlikte ne kadar büyüdüğünü bulursun.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Karşılaştırmayı aç</a>. İlk üç denemede ikinci atölyenin kaybını %5’te tut. Ardından animasyonun iki örneğini aç. Bu kez birinci atölye %10 büyürken ikinci atölyedeki kayıp değişecek.",
    "experiments": [
      {
        "title": "Birinci atölyenin üretim değişimi · 0 %",
        "predict": "Birinci atölye 60 parçada kalırsa toplam üretim ne kadar düşer?",
        "do": "Birinci atölye için %0, ikinci atölye için %5 kayıp seç. Bu örneği sabitle.",
        "observe": "İkinci atölye 40 yerine 38 parça üretiyor. İki atölyenin toplamı 98.",
        "explain": "İki parça, küçük atölyenin üretiminin %5’i, başlangıç toplamının ise %2’si."
      },
      {
        "title": "Birinci atölyenin üretim değişimi · 10 %",
        "predict": "Birinci atölyenin %10 artışı iki parçalık kaybı karşılayacak mı?",
        "do": "İlk atölyeyi %10 büyüt. İkinci atölyede kayıp yine %5 olsun. İki katkıyı oku.",
        "observe": "Birinci atölyeden altı parça daha geldi. İki eksiği kapattıktan sonra dört parça kaldı.",
        "explain": "Yüzde değişimlerin ortalaması %2,5 olurdu. Başlangıç üretimlerini hesaba katınca toplam %4 büyür."
      },
      {
        "title": "Birinci atölyenin üretim değişimi · 20 %",
        "predict": "Birinci atölyenin büyüme hızı iki katına çıkarsa toplamın büyüme hızı da iki katına çıkar mı?",
        "do": "İlk atölye için %20 artış, ikinci için %5 kayıp seç. Toplam satırını önceki sonuçla karşılaştır.",
        "observe": "İlk katkı 6 puandan 12’ye çıktı. Kayıp yine 2 puan. Yeni toplam 110 parça.",
        "explain": "İki katına çıkan ilk katkı oldu. Net büyüme %4’ten %10’a çıktı çünkü ikinci atölyedeki eksik iki parçayla sınırlı kaldı."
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
    "title": "Yeni toplam yüzün altında",
    "prompt": "Birinci atölye %10 büyüyor. İkincisi %20 küçülüyor. Toplamda on puanlık bir kayıp bekleyen birine hesabı nasıl gösterirsin?",
    "steps": [
      "İlk atölye 60 × 0,10 = 6 parça ekliyor.",
      "İkincide 40 × 0,20 = 8 parça eksiliyor.",
      "Yeni üretimler 66 ve 32. Toplam 98 parçayı başlangıçtaki 100 parçayla karşılaştır."
    ],
    "result": "Net değişim −2 parça. İlk katkı +6, ikincisi −8 yüzde puanı. Toplam üretim %2 küçüldü."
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
      "question": "40 parçalık atölyede %20 kayıp varsa kaç parça kalır?",
      "options": [
        "32",
        "20",
        "38"
      ],
      "answer": 0,
      "explanation": "Kırkın beşte biri sekizdir. Kırktan sekiz çıkınca 32 kalır."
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
  }
};
