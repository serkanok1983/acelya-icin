window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["emsal-ve-taban-oturumu"] = {
  "slug": "emsal-ve-taban-oturumu",
  "predict": "Katlar eşit paylaşıldığında iki binanın tabanı kaçar metrekare kaplar?",
  "transfer": {
    "prompt": "Toplam alan 1.200 m² olmasına rağmen üç katlı bir yapının tabanı 500 m² olabilir mi?",
    "answer": "Katları eşit seçersem 400 m² çıkar. Alt kata 500, iki üst kata 350’şer m² ayırırsam toplam yine 1.200 m² olur."
  },
  "title": "Emsal, Kat Sayısı ve Taban Oturumu",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Daha çok kat alanı, daha küçük bir bahçe mi demektir? Önce dört kat ve 1,2 emsal seç. Sonra altı kat ve 1,8 emsali dene.",
  "hook": "Daha çok kat alanı, daha küçük bir bahçe mi demektir? Bin metrekarelik bir bahçe maketinde kare bir bina var. Her kata bir karton yerleştiriyorsun. Toplam döşeme alanını artırmak için kartonları genişletmek mi gerekir, yoksa bir kat daha ekleyebilir misin?",
  "bigIdea": "Kat alanları eşitse taban oturumunun parseldeki payı emsalin kat sayısına bölümüdür. İkisini aynı oranda artırırsan açık alan değişmez.",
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
    },
    {
      "heading": "Üstten ve yandan oku",
      "body": "Üstten görünüşte sarı kare yapının zeminde kapladığı alan. Sağda aynı tabanı kullanan katları say. Kat alanı hesabına her katın tamamını alıyor, yapı dışındaki alanı açık kabul ediyoruz. Yeşilin tamamının kullanılabilir bahçe olması ayrıca tasarıma bağlıdır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Dört eş kat</strong>",
        "Bin metrekarelik arsada emsal 1,2’den 1,8’e çıkarsa dört eş katlı yapının tabanı ne kadar büyür?",
        "İki toplam kat alanını da dörde böl. İlki 1.200 / 4 = 300 m², ikincisi 1.800 / 4 = 450 m².",
        "Taban 150 m² büyür. Toplamdaki 600 m² artış dört kata dağılmıştır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#bahce-payi\">Bahçeye yer aç</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Bahçeye yer aç",
        "id": "deney-bahce-payi",
        "predict": "Dört katlı bir binanın emsali 1,2’den 1,8’e çıkarsa bahçenin büyüklüğünü kaç katla korursun?",
        "do": "Önce dört kat ve 1,2 emsal seç. Sonra altı kat ve 1,8 emsali dene.",
        "observe": "İki parsel görünüşünde de 700 m² açık alan var. Katların sayısı ve toplam alanı ise farklı.",
        "explain": "Parselin kenarları sabit kalıyor. Yandan görünüşte her katın yüksekliği çizimi kolaylaştırmak için aynı tutuldu."
      },
      {
        "title": "İki katta geniş taban",
        "predict": "İki katlı durumda hangi parselde zeminde daha çok alan kaplanır?",
        "do": "“Eş alanlı kat sayısı” sürgüsünde 2 kat değerini seç. Emsal 1,2 ile Emsal 1,8 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Eş alanlı kat sayısı 2 kat değerinde Emsal 1,2 için 600 m², Emsal 1,8 için 900 m² okunur.",
        "explain": "Aynı kat sayısında emsali yüksek parselin toplam alanı ve dolayısıyla taban oturumu büyüktür.",
        "id": "deney-iki-katta-genis-taban"
      },
      {
        "title": "Kat alanını zemine bölüştür",
        "predict": "Dört eş katta emsal farkı taban alanına nasıl yansır?",
        "do": "“Eş alanlı kat sayısı” sürgüsünde 4 kat değerini seç. Emsal 1,2 ile Emsal 1,8 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Eş alanlı kat sayısı 4 kat değerinde Emsal 1,2 için 300 m², Emsal 1,8 için 450 m² okunur.",
        "explain": "Dört kat varsayımı her toplamı dört eş parçaya ayırır. Oturum payları yüzde otuz ile yüzde kırk beştir.",
        "id": "deney-kat-alanini-zemine-bolustur"
      },
      {
        "title": "Altı katta daralan oturum",
        "predict": "Altı katlı modelde tabanlar küçülürken toplam alanlar değişir mi?",
        "do": "“Eş alanlı kat sayısı” sürgüsünde 6 kat değerini seç. Emsal 1,2 ile Emsal 1,8 satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Eş alanlı kat sayısı 6 kat değerinde Emsal 1,2 için 200 m², Emsal 1,8 için 300 m² okunur.",
        "explain": "Toplam alan girdi olarak sabit tutulduğundan kat eklemek yalnız kat başına düşen alanı değiştirir.",
        "id": "deney-alti-katta-daralan-oturum"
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
    "title": "Fazladan iki kat",
    "prompt": "Emsali 1,2 olan dört katlı yapı 700 m² açık alan bırakıyor. Emsal 1,8 olursa aynı açıklık için kaç eş kat gerekir?",
    "steps": [
      "Açık alanı 1.000’den çıkar. Taban 300 m² olmalı.",
      "Yeni toplam kat alanı 1,8 × 1.000 = 1.800 m² olur.",
      "Her katta 300 m² varsa 1.800’ü 300’e böl."
    ],
    "result": "Altı kat gerekir. İki kat ekledin ama üstten bakınca aynı sarı kareyi görüyorsun."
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
      "question": "Hangi iki değer taban oturumunun parseldeki payını verir?",
      "options": [
        "Emsal bölü eş kat sayısı",
        "Emsal çarpı kat sayısı",
        "Parsel alanı artı emsal"
      ],
      "answer": 0,
      "explanation": "Bir kattaki alan toplamın kat sayısına bölümüdür. Bunu parsel alanına bölünce emsalin kat sayısına bölümü kalır."
    },
    {
      "question": "Bin metrekarelik arsada 1,8 emsalin tamamını iki eş kata bölersen taban ne kadar yer kaplar?",
      "options": [
        "900 m²",
        "1350 m²",
        "2250 m²"
      ],
      "answer": 0,
      "explanation": "1.800 metrekareyi ikiye bölünce kat başına 900 metrekare düşer."
    },
    {
      "question": "Bin metrekarelik arsada 1,2 emsalin tamamını altı eş kata bölersen taban alanı kaç metrekaredir?",
      "options": [
        "200 m²",
        "300 m²",
        "500 m²"
      ],
      "answer": 0,
      "explanation": "Toplam 1.200 metrekareyi altıya böldüğünde bir kat 200 metrekare eder."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Daha çok kat alanı, daha küçük bir bahçe mi demektir?",
    "intro": "Bin metrekarelik bir bahçe maketinde kare bir bina var. Her kata bir karton yerleştiriyorsun. Toplam döşeme alanını artırmak için kartonları genişletmek mi gerekir, yoksa bir kat daha ekleyebilir misin?",
    "lens": "Binaya yeni bir kat eklenirken tabanın iki kenarına da bak. Her iki parselde toplam alanın nasıl korunduğunu ölç.",
    "practice": "Bahçenin payını değiştir",
    "takeaway": "Kat alanları eşitse taban oturumunun parseldeki payı emsalin kat sayısına bölümüdür. İkisini aynı oranda artırırsan açık alan değişmez."
  },
  "moments": {
    "6 kat": {
      "at": 490,
      "question": "İki bina da dört kata ulaştığında taban alanlarını hangi sayı ayırıyor?",
      "description": "Toplam kat alanları arasında 600 m² fark var. Dört eş kata paylaştırıldığında tabanların farkı 150 m² olur."
    },
    "4 kat": {
      "at": 490,
      "question": "İki yapıda da üç eş kat varken tabanlar ne kadar yer kaplıyor?",
      "description": "Üç katlı durumda 1.200 m² üçe bölününce 400 m², 1.800 m² üçe bölününce 600 m² taban elde edilir."
    }
  }
};
