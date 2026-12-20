window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["finans-matematigi"] = {
  "slug": "finans-matematigi",
  "predict": "Üçüncü yılın 600 birimi iki adım geri gelince hangi yılda durur? O anda gördüğün üç tutarı toplayabilir misin?",
  "transfer": {
    "prompt": "Bir oyunda bugün 200 puan alabilirsin. Öteki seçenek bir tur sonra 110, iki tur sonra 120 puan. Eldeki puanlar her tur %10 büyüyor. İkinci turun sonunda kaç puan fark olur?",
    "answer": "İlk seçenek iki kez büyür. 200 × 1,10² = 242 puan. İkinci seçenekte ilk 110 puan bir turda 121 olur. Son 120 puan o anda geldiği için toplam 241 puan. Aynı tur sonunda ilk seçenek bir puan önde."
  },
  "title": "Faiz ve Paranın Zamanı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 22,
  "tagline": "Bileşik faiz, iskonto ve net bugünkü değerle farklı tarihlerdeki kurgusal ödemeleri karşılaştırın.",
  "hook": "Bugün 500 birim almakla üç yıl sonra 600 birim almak arasında seçim yapacaksın. Kararını vermeden önce bu iki tutarı hangi tarihte karşılaştırırsın?",
  "bigIdea": "Bir yıl boyunca %10 büyüyen 100 PB, yıl sonunda 110 PB olur. O hâlde bir yıl sonraki 110 PB’nin bugünkü karşılığını bulmak için 1,10’a böl. Zamanı bir yıl daha geriye alacaksan aynı işlemi tekrarla. Buna iskonto denir.",
  "story": [
    "Bir takvim üzerinde bugünkü bir tutarı ileri taşırsanız bileşik büyümeyi görürsünüz. Aynı yoldan geriye döndüğünüzde iskonto yaparsınız. Her adım bir çarpan kullanır ve iki işlemin birbirinin tersi olması birimlerin eşleşmesine bağlıdır.",
    "Proje değerlendirmesinde bütün giderler aynı anda çıkmaz ve bütün gelirler aynı gün tahsil edilmez. Bir takvim, gelecekteki safi para akışını düşünmeye yardım eder. İşletmenin muhasebe kârı ve projeden gelen net nakit akışı iki ayrı kavramdır."
  ],
  "core": [
    {
      "heading": "İkinci yılın fazladan bir birimi",
      "body": "100 PB ilk yıl 10 PB faiz getiriyor. Basit faizde ikinci yıl da başlangıçtaki 100 PB üzerinden 10 PB gelir. Bileşik faizde ilk yılın faizi de bakiyeye girer. İkinci yıl 110 PB’nin %10’u olan 11 PB eklenir. İki yılın sonunda 120 ve 121 PB görürsün.",
      "more": "Yıllık orandan dönemlik orana geç",
      "formula": "GD = BD(1 + j/m)<sup>mt</sup>",
      "advancedFormula": true,
      "further": [
        "BD başlangıçtaki bugünkü değeri, GD gelecekteki değeri gösterir. Yıllık nominal oran j, yıl içinde m eşit döneme bölünüyor. Her dönemde j/m oranı uygulanıyor. t yılda mt dönem var.",
        "Yıllık nominal %12 aylık bileşirse her ay %1 eklenir. Bir yıldaki toplam artış 1,01¹² − 1 ≈ %12,68 olur. Bu, etkin yıllık orandır. Oran sabit, kesinti ve ek ödeme yok."
      ]
    },
    {
      "heading": "Takvimde geri yürü",
      "body": "İki yıl sonraki 121 PB’yi her yıl için 1,10’a böl. Önce 110, sonra 100 PB’ye dönersin. Aynı oranla bir yıl sonraki 121 PB için tek bölme yeter. Ödeme aynı olsa da bugünkü karşılığı 110 PB olur.",
      "more": "Fiyatlarla oranın dönemini eşleştir",
      "further": [
        "Yıllık akışlara yıllık oran uygula. Ay ay hesap yaparken aylık oran gerekir. Sabit fiyatlarla yazdığın reel tutarları reel oranla, o yılın fiyatlarıyla yazdığın nominal tutarları nominal oranla eşleştir."
      ]
    },
    {
      "heading": "Bugünün giderini hesaba kat",
      "body": "Gelirleri artı, giderleri eksi işaretiyle yaz. Her satırı bugüne taşı ve topla. Bu toplam net bugünkü değerdir (NBD). Bugün ödenen 1.000 PB bir yıl bile beklemediği için hesapta −1.000 olarak kalır.",
      "more": "Her satır için aynı kuralı yaz",
      "formula": "NBD = ∑ C<sub>t</sub> / (1 + r)<sup>t</sup>",
      "advancedFormula": true,
      "further": [
        "C, ilgili tarihin işaretli nakit akışı. t, bugünle o tarih arasındaki yıl sayısı. r, ondalık biçimde sabit yıllık iskonto oranı. Bugün t = 0 ve bölen 1. Ödemeler yıl sonunda yapılıyor.",
        "Bu örnekte gelecek akışların hepsi pozitif olduğu için oran yükselince NBD düşer. İleride giderler de varsa her satırın işaretini yeniden incele. Hesabın sonucu seçtiğin oran ve kurmaca ödemeler için geçerli."
      ]
    }
  ],
  "lab": {
    "intro": "<a href='#sahne-perdesi-atolyesi'>Kulübün perdesi için iki birikim planını karşılaştır.</a> İlk yıl oluşan farkı bul. Sonra bugünkü gideri ve gelecekteki gelirleri <a href='#nbd'>aynı takvimde</a> incele.",
    "experiments": [
      {
        "title": "Faiz ne zaman yeniden büyür?",
        "predict": "Yıllık nominal oran %10 kalırken aylık bileştirmeye geçersen ilk fark beşinci yılda mı, daha önce mi görünür?",
        "do": "Bileşik faizin zaman çizgisinde vadeyi beş yıl seç. Yıllık ve aylık bileştirmede ilk ve son satırları karşılaştır.",
        "observe": "İlk yılın sonunda yıllık bileştirmede 1.100, aylıkta yaklaşık 1.104,71 PB var. Beşinci yılda tutarlar yaklaşık 1.610,51 ve 1.645,31 PB. Basit faizle ikisinde de 1.500 PB birikir.",
        "explain": "Aylık bileştirmede ocak sonunda eklenen faiz şubat hesabına girer. Yıllık bileştirmede ilk faiz ancak ikinci yılda yeniden faiz kazanır.",
        "id": "deney-faiz-uzerinde-faiz"
      },
      {
        "title": "Takvim ne zaman fark yaratmaz?",
        "predict": "600 PB’yi ilk yıla taşıdığında net değerin değişmemesi için hangi oranı seçerdin?",
        "do": "Ödeme sırasını değiştirdiğin alıştırmada oranı sıfırla. Kutuyu işaretle ve kaldır. İkinci grafikte de yıllık iskontoyu %0, son geliri 600 PB yap.",
        "observe": "İki takvimde de gelirlerin bugünkü toplamı 1.300 PB, net değer 300 PB. İkinci grafikte iki çizgi üst üste geliyor.",
        "explain": "Her tarih için bölen 1. Sıfır oranlı bu hesapta aynı tutarın tarihi sonucu etkilemiyor.",
        "id": "deney-iskonto-sifir"
      },
      {
        "title": "Hangi satır sabit kalır?",
        "predict": "Yalnız yıllık iskonto oranını üç katına çıkarırsan net değer hangi yönde değişir?",
        "do": "İkinci grafikte son geliri 600 PB tut. İskontoyu %10’dan %30’a çıkar. Bugünkü gideri ve üçüncü yılın gelirini tabloda karşılaştır.",
        "observe": "Net değer yaklaşık 54,09 PB’den −259,44 PB’ye düşüyor. Son ödemenin karşılığı 450,79 PB’den 273,10 PB’ye iniyor. Bugünkü gider iki durumda da −1.000 PB.",
        "explain": "Oran yükselince gelecekteki üç geliri de daha büyük sayılara böldün. Bugünün gideri için geçen süre sıfır olduğu için bölen değişmedi.",
        "id": "deney-ayni-akis-daha-yuksek-oran"
      }
    ]
  },
  "wow": [
    {
      "title": "Bugün değişmez",
      "body": "Bugün yapılan ödeme kaç yıllık analize bakılırsa bakılsın t = 0 satırında aynen yer alır."
    },
    {
      "title": "Daha erken ödeme",
      "body": "Pozitif iskonto oranında iki eşit pozitif ödemeden daha erken olanın bugünkü değeri daha büyüktür."
    },
    {
      "title": "İki ayrı yüzde",
      "body": "Nominal yıllık oran ile etkin yıllık oran, aynı tutarı bir yıl sonunda farklı biçimlerde ifade edebilir."
    }
  ],
  "worked": {
    "title": "Sahnenin gideri bugün, bilet gelirleri üç yılda",
    "prompt": "Kulüp bugün 1.000 PB harcıyor. İlk yıl sonunda 300, ikinci yıl sonunda 400, üçüncü yıl sonunda 600 PB alıyor. Yıllık %10 iskonto ile gelirlerin bugünkü değeri gideri ne kadar aşar?",
    "steps": [
      "İlk geliri bir yıl geri getir. %10 için çarpan 1 + 0,10 = 1,10. Bugünkü karşılık 300 ÷ 1,10 ≈ 272,73 PB.",
      "İkinci geliri iki yıl geri getir. 400 ÷ 1,10² ≈ 330,58 PB. İlk gelirden bir kez fazla böldün.",
      "Son geliri önce iki yıl geri getir. 600 ÷ 1,10² ≈ 495,87 PB hâlâ birinci yılda. Bugün için toplam üç adım gerekir. 600 ÷ 1,10³ ≈ 450,79 PB.",
      "Gelirleri ara değerleri yuvarlamadan topla. Sonucu iki ondalığa yuvarlayınca 1.054,09 PB bulursun. Bugünkü gideri çıkar. 1.054,09 − 1.000 = 54,09 PB."
    ],
    "result": "Bu takvim ve oranla net bugünkü değer yaklaşık 54,09 PB. Ekrandaki yuvarlanmış üç satırı doğrudan toplarsan 0,01 PB’lik fark görürsün. Şimdi en büyük ödeme iki yıl erken gelirse ne olacağını düşün."
  },
  "misconceptions": [
    {
      "myth": "% 12 yıllık ve % 1 aylık her durumda aynı anlama gelir.",
      "truth": "Aylık % 1 bileşik, % 12 nominal oranı verir. Etkin yıllık oran yaklaşık % 12,68."
    },
    {
      "myth": "NBD'de gelecekteki para doğrudan bugünkü giderden çıkarılabilir.",
      "truth": "Önce gelecekteki parayı seçilen oran ve süreyle bugüne indirgeyin."
    }
  ],
  "glossary": [
    {
      "term": "Anapara",
      "definition": "Faiz hesabının başlangıcındaki tutar."
    },
    {
      "term": "Bileşik faiz",
      "definition": "Faizlerin sonraki dönemlerde bakiyeye katıldığı hesap."
    },
    {
      "term": "İskonto oranı",
      "definition": "Gelecekteki akışı bugüne dönüştüren dönemlik oran."
    },
    {
      "term": "Nakit akışı",
      "definition": "Belli bir tarihte ödenen veya tahsil edilen para."
    },
    {
      "term": "Net bugünkü değer",
      "definition": "Bütün işaretli akışların bugünkü değerleri toplamı."
    }
  ],
  "bridge": {
    "body": [
      "Finans derslerinde iskonto oranının riskle ilişkisi ve alternatif proje karşılaştırmaları incelenir. Tablodaki tek oran yerine birden çok senaryoyla duyarlılık sınanabilir."
    ],
    "topics": [
      "Sermaye bütçelemesi",
      "Risk ve iskonto",
      "Duyarlılık analizi"
    ]
  },
  "quiz": [
    {
      "question": "İki yıl sonraki 242 PB’nin yıllık %10 iskonto ile bugünkü karşılığı nedir?",
      "options": [
        "220 PB",
        "200 PB",
        "193,60 PB"
      ],
      "answer": 1,
      "explanation": "İlk bölme 220 PB’yi birinci yıla, ikincisi 200 PB’yi bugüne getirir. Her adımda 1,10’a böldün."
    },
    {
      "question": "100 PB yılda %10 ile bir kez bileşiyor. İki yılın sonunda basit faiz hesabına göre fazladan kaç PB var?",
      "options": [
        "1 PB",
        "10 PB",
        "21 PB"
      ],
      "answer": 0,
      "explanation": "Basit faizle 120 PB, bileşik faizle 121 PB var. İlk yılın 10 PB faizinin %10’u aradaki 1 PB’yi oluşturur."
    },
    {
      "question": "Bugün 500 PB gider, ilk yıl 200 ve ikinci yıl 350 PB gelir var. %0 iskonto ile net bugünkü değer kaçtır?",
      "options": [
        "550 PB",
        "−500 PB",
        "50 PB"
      ],
      "answer": 2,
      "explanation": "Her bölen 1 olduğu için −500 + 200 + 350 = 50 PB. Sıfır iskonto gideri ortadan kaldırmaz."
    }
  ],
  "next": [
    {
      "href": "us-ve-logaritma.html",
      "title": "Üstel Fonksiyon ve Logaritma: Büyüme, Yarılanma ve Logaritmik Ölçek",
      "why": "Bileşik büyümenin üstel yapısını ve tersini inceleyin."
    },
    {
      "href": "isletme-bilimi-ve-yonetim.html",
      "title": "İşletme Bilimi: Başabaş, Yatırım, Mali Tablolar ve Karar",
      "why": "Proje değerlemesini bütçe ve yönetim kararlarıyla ilişkilendirin."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Paranın zaman değeri",
      "url": "https://openstax.org/books/principles-finance/pages/7-4-applications-of-tvm-in-finance",
      "note": "Dönem eşleştirmesi ve bileşik faiz."
    },
    {
      "title": "OpenStax · Net bugünkü değer",
      "url": "https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method",
      "note": "Nakit akışlarını iskonto etme."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Üç yılın geliri 1.300 birim. Bugün harcanan 1.000 birimi karşılıyor mu?",
    "intro": "Bir tiyatro kulübünün kurmaca bütçesine bakıyorsun. Kulüp bugün sahne kuruyor. Yıl sonlarında 300, 400 ve 600 para birimi (PB) alacak. Her ödemeyi bugünkü karşılığına çevirip giderle öyle karşılaştır.",
    "lens": "En alttaki 600 birimi izle. İlk iki adımda hangi yıla geldi? Üç parayı ancak aynı tarihe ulaştıklarında topla.",
    "practice": "Kulübün ödeme takvimini değiştir",
    "takeaway": "Yıllık %10 iskonto ile gelirlerin bugünkü toplamı yaklaşık 1.054,09 PB. Bugün harcanan 1.000 PB’yi 54,09 PB aşıyor. Aynı toplam gelirin yeterli olup olmadığını sınarken ödeme tarihlerini ve kullandığın oranı da belirt."
  },
  "moments": {
    "%10": {
      "at": 620,
      "question": "İki ödeme bugüne geldi. En alttaki 495,87 birimi onlarla toplayabilmek için hangi işlemi bir kez daha yapacaksın?",
      "description": "İlk iki tutar bugün 272,73 ve 330,58 PB. En alttaki para üçüncü yıldan birinci yıla geldi. Karşılığı yaklaşık 495,87 PB."
    },
    "%0": {
      "at": 620,
      "question": "En alttaki para henüz bugüne ulaşmadı. Bir durak daha ilerlediğinde değeri neden aynı kalacak?",
      "description": "İlk iki ödeme bugün 300 ve 400 PB. En alttaki 600 PB birinci yılda. İki kez 1’e bölündü."
    }
  }
};
