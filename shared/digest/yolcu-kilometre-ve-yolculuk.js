window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yolcu-kilometre-ve-yolculuk"] = {
  "predict": "Son dört kilometrede araçta kalanlar toplama kaç yolcu-kilometre ekler?",
  "transfer": {
    "prompt": "Bir yolculukta 30 kişi bindi, herkes ortalama 5 kilometre gitti. Toplamı bulmak için ara durağı bilmen gerekir mi?",
    "answer": "Gerekmez. Otuz kişiyi ortalama beş kilometreyle çarparım. Toplam 150 yolcu·km olur. Bu bilgiyle her kesitteki doluluğu tek başına çıkaramam."
  },
  "slug": "yolcu-kilometre-ve-yolculuk",
  "title": "Otuz Yolculuk Kaç Yolcu-Kilometre Eder?",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Otuz yolcudan hangilerinin yolu durak değişince uzar? Devam edenlerin sayısını 15’e getir. Ara durağı 2’den 3’e kaydır.",
  "hook": "Otuz yolcudan hangilerinin yolu durak değişince uzar? Otobüs altı kilometre gidiyor. On beş kişi ara durakta iniyor, öbürleri sonuna kadar kalıyor. Ara durak bir kilometre ileri taşınsa toplam yolcu-kilometrenin otuz artmasını bekler misin?",
  "bigIdea": "Bir yol kesitinin uzunluğu ile o kesitteki yolcu sayısının çarpımı, taşınan yolcu-kilometreyi verir. Aynı toplamı her yolcunun kendi mesafesini toplayarak da bulabilirsin.",
  "story": [
    "İki hatta da aynı anda otuz yolcu biniyor. İlk hatta herkes iki kilometre gidiyor, sonra seçtiğin sayıda yolcu dört kilometre daha devam ediyor. Karşılaştırma hattında otuz yolcunun her biri üç kilometre gidiyor. Herkes ilk iki kilometrede inerse hangi hat daha çok yolcu-kilometre üretir?",
    "Sadece turnike girişini ölçen bir işletmeci, yolcu-kilometreyi tahmin etmek için hangi iniş veya kesit doluluğu bilgisini toplamalıdır? Ayakta ve oturan yolcular eşit sayılır. Aktarma, konfor, gelir ve enerji bu büyüklükten doğrudan çıkarılamaz. İki kilometrelik ilk kesitte boş koltuklar hesaplanmaz. Herkes son durağa gittiğinde biniş sayısının sabitliği neyi gizler?"
  ],
  "core": [
    {
      "heading": "Yolcu-kilometre",
      "body": "Bir yolcunun bir kilometre taşınmasına karşılık gelen miktar. Yolcu-kilometre, her kesitin uzunluğuyla o kesitte taşınan yolcu sayısının çarpımlarını toplar. Biniş sayısı tek başına yolcuların ne kadar uzağa taşındığını vermez.",
      "formula": "İlk hat = 30 × 2 + x × 4 yolcu·km. Karşılaştırma hattı = 30 × 3 yolcu·km."
    },
    {
      "heading": "İkinci kesitte yarı doluluk",
      "body": "Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez. On beş yolcu devam ederse ilk kesitte 60, ikinci kesitte 60 yolcu·km oluşur. İki kesitin toplamı 120, diğer hattın toplamı 90 yolcu·km olur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Ayakta ve oturan yolcular eşit sayılır. Aktarma, konfor, gelir ve enerji bu büyüklükten doğrudan çıkarılamaz. İki kilometrelik ilk kesitte boş koltuklar hesaplanmaz. Toplam yolcu-kilometrenin yolculuk sayısına bölümü."
    },
    {
      "heading": "İki yönden say",
      "body": "Yatay eksen kilometreyi, düşey eksen yolcu sayısını gösteriyor. Grafiği yukarıdan aşağı tararsan her ince şerit bir yolcunun mesafesini verir. Soldan sağa bir kilometre genişliğinde kesersen o bölümde kaç kişi bulunduğunu okursun. İki sayım aynı alanı kaplar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yolcuların yarısı inerse</strong>",
        "İlk iki kilometrede 30 yolcu var. Kalan dört kilometrede 15 kişi devam ediyor. Hangi kesit daha fazla yolcu·km üretir?",
        "İlkinde 30 × 2 = 60, ikincisinde 15 × 4 = 60 yolcu·km bulursun.",
        "İki kesit eşit katkı verir. Yolcu sayısı yarıya inerken mesafe iki katına çıktı."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#yolcu-alani\">Sayıları yol boyunca topla</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Sayıları yol boyunca topla",
        "id": "deney-yolcu-alani",
        "predict": "Ara durağı bir kilometre ileri alırsan neden her yolcu toplamı artırmaz?",
        "do": "Devam edenlerin sayısını 15’e getir. Ara durağı 2’den 3’e kaydır.",
        "observe": "Yeşil alan 30 birim artarken sarı alan 15 birim azalır. Toplam artış 15 yolcu·km olur.",
        "explain": "Bu şemada bütün yolcular ilk durakta biniyor. Ara durakta yeni yolcu alınmadığı için ikinci bölüm ilkinden daha yüksek olamaz."
      },
      {
        "title": "İlk durakta herkes iner",
        "predict": "Herkes ilk iki kilometrede inerse hangi hat daha çok yolcu-kilometre üretir?",
        "do": "“İkinci kesitte kalan yolcu” sürgüsünde 0 kişi değerini seç. İki kesitli hat ile Üç kilometrelik hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İkinci kesitte kalan yolcu 0 kişi değerinde İki kesitli hat için 60 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur.",
        "explain": "Yolcular ilk kesitten sonra inince ikinci kesit yolcu-kilometreye katkı yapmaz. Diğer hatta daha uzun yolculuk yapılır.",
        "id": "deney-ilk-durakta-herkes-iner"
      },
      {
        "title": "İkinci kesitte yarı doluluk",
        "predict": "Yolcuların yarısı devam ederse iki kesitin katkıları eşit olur mu?",
        "do": "“İkinci kesitte kalan yolcu” sürgüsünde 15 kişi değerini seç. İki kesitli hat ile Üç kilometrelik hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İkinci kesitte kalan yolcu 15 kişi değerinde İki kesitli hat için 120 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur.",
        "explain": "Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez.",
        "id": "deney-ikinci-kesitte-yari-doluluk"
      },
      {
        "title": "Bütün yolcular son durakta",
        "predict": "Herkes son durağa gittiğinde biniş sayısının sabitliği neyi gizler?",
        "do": "“İkinci kesitte kalan yolcu” sürgüsünde 30 kişi değerini seç. İki kesitli hat ile Üç kilometrelik hat satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "İkinci kesitte kalan yolcu 30 kişi değerinde İki kesitli hat için 180 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur.",
        "explain": "Araçtaki otuz yolcu altı kilometre boyunca kalınca ortalama yolculuk da altı kilometreye ulaşır.",
        "id": "deney-butun-yolcular-son-durakta"
      }
    ]
  },
  "wow": [
    {
      "title": "İlk durakta herkes iner",
      "body": "Yolcular ilk kesitten sonra inince ikinci kesit yolcu-kilometreye katkı yapmaz. Diğer hatta daha uzun yolculuk yapılır. İki kesitli hat için 60 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    },
    {
      "title": "İkinci kesitte yarı doluluk",
      "body": "Kısa kesitte çok yolcu ile uzun kesitte az yolcu aynı çarpımı verebilir. Bu eşitlik dolulukların eşit olduğu anlamına gelmez. İki kesitli hat için 120 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    },
    {
      "title": "Bütün yolcular son durakta",
      "body": "Araçtaki otuz yolcu altı kilometre boyunca kalınca ortalama yolculuk da altı kilometreye ulaşır. İki kesitli hat için 180 yolcu·km, Üç kilometrelik hat için 90 yolcu·km okunur."
    }
  ],
  "worked": {
    "title": "On beş kişinin bir kilometresi",
    "prompt": "Ara durak ikinci kilometreden üçüncüye taşınırsa 15 kişinin ara durakta indiği hatta toplam ne kadar artar?",
    "steps": [
      "Başlangıçta 30 × 2 + 15 × 4 = 120 yolcu·km taşınır.",
      "Durak değişince 30 × 3 + 15 × 3 = 135 yolcu·km olur.",
      "İkinci toplamdan birinciyi çıkar. Fark 15 yolcu·km."
    ],
    "result": "Son durağa gidenlerin mesafesi sabit. Yalnız erken inen 15 kişi birer kilometre daha gitti."
  },
  "misconceptions": [
    {
      "myth": "Otuz biniş otuz yolcu-kilometredir.",
      "truth": "Her yolcunun bir kilometre gittiği özel durumda bu iki sayısal değer eşleşir."
    },
    {
      "myth": "Boş koltuklar yolcu-kilometreye katılır.",
      "truth": "Boş kapasite bir yolcu taşımadığı için yolcu-kilometre üretmez."
    }
  ],
  "glossary": [
    {
      "term": "Yolcu-kilometre",
      "definition": "Bir yolcunun bir kilometre taşınmasına karşılık gelen miktar."
    },
    {
      "term": "Biniş sayısı",
      "definition": "İncelenen hatta araçlara yapılan girişlerin toplamı."
    },
    {
      "term": "Kesit yükü",
      "definition": "İki ardışık durak arasında araçta bulunan yolcu sayısı."
    },
    {
      "term": "Yolculuk mesafesi",
      "definition": "Bir yolcunun binişten inişe kadar kat ettiği yol."
    },
    {
      "term": "Ortalama yolculuk",
      "definition": "Toplam yolcu-kilometrenin yolculuk sayısına bölümü."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Sadece turnike girişini ölçen bir işletmeci, yolcu-kilometreyi tahmin etmek için hangi iniş veya kesit doluluğu bilgisini toplamalıdır? Ayakta ve oturan yolcular eşit sayılır. Aktarma, konfor, gelir ve enerji bu büyüklükten doğrudan çıkarılamaz. İki kilometrelik ilk kesitte boş koltuklar hesaplanmaz."
    ],
    "topics": [
      "Yolcu-kilometre",
      "Kesit yükü",
      "Ortalama yolculuk"
    ]
  },
  "quiz": [
    {
      "question": "Ara durağın yerinin toplamı etkilememesi için ne olmalı?",
      "options": [
        "Otuz yolcunun hepsi devam etmeli",
        "Herkes ara durakta inmeli",
        "Ara durak ortada olmalı"
      ],
      "answer": 0,
      "explanation": "Kimse inmezse iki kesitin yüksekliği aynı kalır. Bölme çizgisini kaydırmak toplam alanı değiştirmez."
    },
    {
      "question": "Otuz yolcunun her biri üç kilometre giderse toplam kaç yolcu·km elde edilir?",
      "options": [
        "90 yolcu·km",
        "135 yolcu·km",
        "225 yolcu·km"
      ],
      "answer": 0,
      "explanation": "Otuz yolcunun üçer kilometresini toplayınca 90 yolcu·km elde edilir."
    },
    {
      "question": "Otuz yolcunun hepsi önce iki, ardından dört kilometre yol alırsa toplam kaç yolcu·km oluşur?",
      "options": [
        "180 yolcu·km",
        "270 yolcu·km",
        "450 yolcu·km"
      ],
      "answer": 0,
      "explanation": "30 × (2 + 4) = 180 yolcu·km. İkinci kesitte aynı kişileri yeniden yolcu olarak saymadık."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın yolcu-kilometre kavramıyla ilişkilendir."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Üretim Planlama dersindeki örneği bu çalışmada kullandığın yolcu-kilometre kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Transportation Research Board · İşletme kavramları",
      "url": "https://www.nationalacademies.org/read/24766/chapter/4",
      "note": "Toplu taşıma süresinin duruş, hareket, bekleme ve işletme koşullarına bağlı bileşenlerini açıklar."
    },
    {
      "title": "Transportation Research Board · Yolcu açısından hizmet kalitesi",
      "url": "https://www.nationalacademies.org/read/24766/chapter/5",
      "note": "Hizmet sıklığı, erişim, güvenilirlik ve seyahat süresini yolcu açısından inceler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Otuz yolcudan hangilerinin yolu durak değişince uzar?",
    "intro": "Otobüs altı kilometre gidiyor. On beş kişi ara durakta iniyor, öbürleri sonuna kadar kalıyor. Ara durak bir kilometre ileri taşınsa toplam yolcu-kilometrenin otuz artmasını bekler misin?",
    "lens": "Sarı noktalar araçtan ayrıldığında otobüsün kaç kilometre gittiğine bak. Bundan sonraki bir kilometrenin katkısını öncekiyle karşılaştır.",
    "practice": "İki alanı birleştir",
    "takeaway": "Bir yol kesitinin uzunluğu ile o kesitteki yolcu sayısının çarpımı, taşınan yolcu-kilometreyi verir. Aynı toplamı her yolcunun kendi mesafesini toplayarak da bulabilirsin."
  },
  "moments": {
    "10 kişi": {
      "at": 500,
      "question": "Otobüs üçüncü kilometrede. İkinci kesit şu ana kadar ne ekledi?",
      "description": "İkinci kilometreden beri 10 yolcu birer kilometre yol aldı. İlk 60 yolcu·km’ye 10 daha eklenir."
    },
    "20 kişi": {
      "at": 500,
      "question": "Üçüncü kilometrede ilk kesitteki 60 yolcu·km’ye ne eklenir?",
      "description": "Yirmi yolcu ikinci kesitte birer kilometre gitti. Toplam şimdi 60 + 20 = 80 yolcu·km."
    }
  }
};
