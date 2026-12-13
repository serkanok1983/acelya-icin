window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["emsal-ve-taban-oturumu"] = {
  "slug": "emsal-ve-taban-oturumu",
  "predict": "Katlar eşit paylaşıldığında iki binanın tabanı kaçar metrekare kaplar?",
  "transfer": {
    "prompt": "Dört katlı bir binanın yerine sekiz katlı bir bina yapılacak. Her binanın kendi katları eşit büyüklükte. Parsel ve toplam kat alanı aynıysa açık alan iki katına çıkar mı?",
    "answer": "Yeni yapının taban alanı yarıya iner. Örneğin 800 m² parselde 400 m² oturum 200 m²’ye inerse açık alan 400’den 600 m²’ye çıkar. Açık alandaki artış yüzde 50’dir."
  },
  "title": "Emsal, Kat Sayısı ve Taban Oturumu",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Parselin emsali sabitken kat sayısı zeminde kaplanan alanı nasıl değiştirir? Emsal, sayılan toplam kat alanının parsel alanına oranıdır.",
  "hook": "Parselin emsali sabitken kat sayısı zeminde kaplanan alanı nasıl değiştirir? Bin metrekarelik iki parsel düşün.",
  "bigIdea": "Emsal, sayılan toplam kat alanının parsel alanına oranıdır. Kat alanları eşitse binanın zemindeki oturumu toplam kat alanının kat sayısına bölünmesiyle bulunur.",
  "story": [
    "Bin metrekarelik iki parsel düşün. Birinde sayılan toplam kat alanı 1.200 m², öbüründe 1.800 m². Her binada katların alanı birbirine eşit. Kat sayısını değiştirerek aynı toplam alanın zemine nasıl dağıldığını incele. İki katlı durumda hangi parselde zeminde daha çok alan kaplanır?",
    "Aynı taban alanına sahip iki binanın sokakta farklı gölgeler oluşturmasını araştırmak için parsel hesabına hangi geometrik bilgileri eklersin? Sayılan alan tanımı yere ve düzenlemeye göre değişir. Buradaki sayılar tasarım alıştırmasıdır. Çekme mesafesi, avlu, otopark ve kat yükseklikleri modele dahil edilmez. Altı katlı modelde tabanlar küçülürken toplam alanlar değişir mi?"
  ],
  "core": [
    {
      "heading": "Emsal",
      "body": "Sayılan kat alanları toplamının parsel alanına oranı. Emsal, sayılan toplam kat alanının parsel alanına oranıdır. Kat alanları eşitse binanın zemindeki oturumu toplam kat alanının kat sayısına bölünmesiyle bulunur.",
      "formula": "Toplam kat alanı = emsal × parsel alanı. Eş katlı modelde taban alanı = toplam kat alanı / kat sayısı."
    },
    {
      "heading": "Kat alanını zemine bölüştür",
      "body": "Dört kat varsayımı her toplamı dört eş parçaya ayırır. Oturum payları yüzde otuz ile yüzde kırk beştir. Dört katta 1.200 / 4 = 300 m², 1.800 / 4 = 450 m² yer kaplanır. Bu iki sayı parselde zemine oturan alanları gösterir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Sayılan alan tanımı yere ve düzenlemeye göre değişir. Buradaki sayılar tasarım alıştırmasıdır. Çekme mesafesi, avlu, otopark ve kat yükseklikleri modele dahil edilmez. Bu örnekte bütün eş katların alanlarının toplamı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Emsal, Kat Sayısı ve Taban Oturumu grafiğine dön</a>. Yatay eksen eş alanlı kat sayısı (kat), düşey eksen m². Kesikli çizgi Emsal 1,8 durumunu gösterir.",
    "experiments": [
      {
        "title": "İki katta geniş taban",
        "predict": "İki katlı durumda hangi parselde zeminde daha çok alan kaplanır?",
        "do": "“Eş alanlı kat sayısı” sürgüsünde 2 kat değerini seç. Emsal 1,2 ile Emsal 1,8 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Eş alanlı kat sayısı 2 kat değerinde Emsal 1,2 için 600 m², Emsal 1,8 için 900 m² okunur.",
        "explain": "Aynı kat sayısında emsali yüksek parselin toplam alanı ve dolayısıyla taban oturumu büyüktür."
      },
      {
        "title": "Kat alanını zemine bölüştür",
        "predict": "Dört eş katta emsal farkı taban alanına nasıl yansır?",
        "do": "“Eş alanlı kat sayısı” sürgüsünde 4 kat değerini seç. Emsal 1,2 ile Emsal 1,8 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Eş alanlı kat sayısı 4 kat değerinde Emsal 1,2 için 300 m², Emsal 1,8 için 450 m² okunur.",
        "explain": "Dört kat varsayımı her toplamı dört eş parçaya ayırır. Oturum payları yüzde otuz ile yüzde kırk beştir."
      },
      {
        "title": "Altı katta daralan oturum",
        "predict": "Altı katlı modelde tabanlar küçülürken toplam alanlar değişir mi?",
        "do": "“Eş alanlı kat sayısı” sürgüsünde 6 kat değerini seç. Emsal 1,2 ile Emsal 1,8 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Eş alanlı kat sayısı 6 kat değerinde Emsal 1,2 için 200 m², Emsal 1,8 için 300 m² okunur.",
        "explain": "Toplam alan girdi olarak sabit tutulduğundan kat eklemek yalnız kat başına düşen alanı değiştirir."
      }
    ]
  },
  "wow": [
    {
      "title": "İki katta geniş taban",
      "body": "Aynı kat sayısında emsali yüksek parselin toplam alanı ve dolayısıyla taban oturumu büyüktür. Emsal 1,2 için 600 m², Emsal 1,8 için 900 m² okunur."
    },
    {
      "title": "Kat alanını zemine bölüştür",
      "body": "Dört kat varsayımı her toplamı dört eş parçaya ayırır. Oturum payları yüzde otuz ile yüzde kırk beştir. Emsal 1,2 için 300 m², Emsal 1,8 için 450 m² okunur."
    },
    {
      "title": "Altı katta daralan oturum",
      "body": "Toplam alan girdi olarak sabit tutulduğundan kat eklemek yalnız kat başına düşen alanı değiştirir. Emsal 1,2 için 200 m², Emsal 1,8 için 300 m² okunur."
    }
  ],
  "worked": {
    "title": "Kat alanını zemine bölüştür",
    "prompt": "Bin metrekarelik iki parsel düşün. Birinde sayılan toplam kat alanı 1.200 m², öbüründe 1.800 m². Her binada katların alanı birbirine eşit. Kat sayısını değiştirerek aynı toplam alanın zemine nasıl dağıldığını incele. Eş alanlı kat sayısı 4 kat için Emsal 1,2 ve Emsal 1,8 değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Eş alanlı kat sayısı 4 kat için iki durumu aynı birimle yaz. Toplam kat alanı = emsal × parsel alanı. Eş katlı modelde taban alanı = toplam kat alanı / kat sayısı.",
      "Dört katta 1.200 / 4 = 300 m², 1.800 / 4 = 450 m² yer kaplanır. Bu iki sayı parselde zemine oturan alanları gösterir.",
      "Çizelgenin 4 kat satırında hesabı denetle. Emsal 1,2 için 300 m², Emsal 1,8 için 450 m² okunur."
    ],
    "result": "Emsal 1,2 için 300 m², Emsal 1,8 için 450 m² okunur. Dört kat varsayımı her toplamı dört eş parçaya ayırır. Oturum payları yüzde otuz ile yüzde kırk beştir."
  },
  "misconceptions": [
    {
      "myth": "Emsal doğrudan kat sayısıdır.",
      "truth": "Aynı emsal farklı taban oturumları ve kat sayılarıyla sağlanabilir."
    },
    {
      "myth": "Açık zemin mutlaka yeşil alandır.",
      "truth": "Yapı tabanı dışında kalan alanın malzemesi ve kullanımı ayrıca belirlenir."
    }
  ],
  "glossary": [
    {
      "term": "Emsal",
      "definition": "Sayılan kat alanları toplamının parsel alanına oranı."
    },
    {
      "term": "Parsel",
      "definition": "Alan hesabında sınırları belirlenmiş arazi parçası."
    },
    {
      "term": "Taban oturumu",
      "definition": "Binanın zemin üzerinde kapladığı alan."
    },
    {
      "term": "Kat alanı",
      "definition": "Modelde bir tek kat için hesaba giren yatay alan."
    },
    {
      "term": "Toplam kat alanı",
      "definition": "Bu örnekte bütün eş katların alanlarının toplamı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı taban alanına sahip iki binanın sokakta farklı gölgeler oluşturmasını araştırmak için parsel hesabına hangi geometrik bilgileri eklersin? Sayılan alan tanımı yere ve düzenlemeye göre değişir. Buradaki sayılar tasarım alıştırmasıdır. Çekme mesafesi, avlu, otopark ve kat yükseklikleri modele dahil edilmez."
    ],
    "topics": [
      "Emsal",
      "Taban oturumu",
      "Toplam kat alanı"
    ]
  },
  "quiz": [
    {
      "question": "Kat sayısı iki katına çıkarılırsa eş katlı bir binanın tabanı ne olur?",
      "options": [
        "Toplam kat alanı sabitse yarıya iner",
        "Her durumda aynı kalır",
        "Parselden daha büyük olur"
      ],
      "answer": 0,
      "explanation": "Emsal, sayılan toplam kat alanının parsel alanına oranıdır. Kat alanları eşitse binanın zemindeki oturumu toplam kat alanının kat sayısına bölünmesiyle bulunur. Dört kat varsayımı her toplamı dört eş parçaya ayırır. Oturum payları yüzde otuz ile yüzde kırk beştir."
    },
    {
      "question": "Emsal, Kat Sayısı ve Taban Oturumu örneğinde Eş alanlı kat sayısı 2 kat iken “Emsal 1,8” için hangi değer elde edilir?",
      "options": [
        "900 m²",
        "1350 m²",
        "2250 m²"
      ],
      "answer": 0,
      "explanation": "Toplam kat alanı = emsal × parsel alanı. Eş katlı modelde taban alanı = toplam kat alanı / kat sayısı. Emsal 1,2 için 600 m², Emsal 1,8 için 900 m² okunur."
    },
    {
      "question": "Emsal, Kat Sayısı ve Taban Oturumu örneğinde Eş alanlı kat sayısı 6 kat iken “Emsal 1,2” için hangi değer elde edilir?",
      "options": [
        "200 m²",
        "300 m²",
        "500 m²"
      ],
      "answer": 0,
      "explanation": "Toplam kat alanı = emsal × parsel alanı. Eş katlı modelde taban alanı = toplam kat alanı / kat sayısı. Emsal 1,2 için 200 m², Emsal 1,8 için 300 m² okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın emsal kavramıyla ilişkilendir."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın emsal kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "New York City Planning · İmar kavramları",
      "url": "https://zr.planning.nyc.gov/article-i/chapter-2",
      "note": "Kat alanı oranı, taban alanı ve parsel gibi tanımları okuyabileceğin birincil örnek."
    },
    {
      "title": "ABD Enerji Bakanlığı · Pasif güneş tasarımı",
      "url": "https://www.energy.gov/sites/prod/files/guide_to_passive_solar_home_design.pdf",
      "note": "Güneşin geliş açısı, gölgeleme ve yapıdaki ısıl depolamanın birlikte düşünülmesini sağlar."
    }
  ],
  "revision": "Aralık 2026"
};
