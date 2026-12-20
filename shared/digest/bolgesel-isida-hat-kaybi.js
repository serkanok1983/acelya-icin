window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bolgesel-isida-hat-kaybi"] = {
  "slug": "bolgesel-isida-hat-kaybi",
  "title": "Isı Hattında Uzaklık ve Kayıp",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yalıtımı daha iyi olan borudan daha çok ısı kaçabilir mi? Süreyi 24 saate çıkar. İkinci hattı 150 metreden 200 metreye uzat.",
  "hook": "Yalıtımı daha iyi olan borudan daha çok ısı kaçabilir mi? Aynı iki bina arasındaki bir hat düz ilerliyor. İkinci hat bahçeyi dolaşıyor ama yalıtımı daha iyi. Yalnız bir metredeki kaybı ölçerek bütün hattın kaybına karar verebilir misin?",
  "predict": "İki hat arasındaki anlık güç farkı bir günde kaç kilovatsaat eder?",
  "transfer": {
    "prompt": "Eşitlik uzunluğu, iki hattı da günde 12 saat çalıştırırsan değişir mi?",
    "answer": "İki toplamı da aynı sayıya böldüğüm için eşitlik 180 metrede kalır. Bir günlük enerji kaybı ise 21,6 kWh’a iner."
  },
  "bigIdea": "Hattın toplam güç kaybı metre başına kayıpla uzunluğun çarpımıdır. Sabit güç kaybını süreyle çarptığında çevreye geçen enerjiyi bulursun.",
  "story": [
    "Bir yerleşkede aynı güzergâh için iki dağıtım hattı düşün. Gidiş ve dönüş birlikte, metre başına sürekli 18 W ya da 10 W ısı kaybediyor. İzlenen süre bir gün. Hat uzunluğunu değiştir. Sıfır uzunlukta bu model hangi kayıpları yine de dışarıda bırakır?",
    "Aynı uzunlukta iki hat kışın eşit kaybediyorsa yaz işletmelerini karşılaştırmak için hatların sıcaklıklarını ve çalışma saatlerini nasıl kaydedersin? Birim kayıp sabittir ve gidiş-dönüş çiftini zaten kapsar. Zemin sıcaklığı, yıl içi değişim ve binalarda yararlı ısı ayrı tutulmuştur. Aynı güzergâh iki kat uzarsa kayıpların oranı değişir mi?"
  ],
  "core": [
    {
      "heading": "Doğrusal kayıp",
      "body": "Dağıtım güzergâhının her metresi başına ısı kayıp gücü. Birim uzunluk başına güç kaybı, hat uzunluğu ve çalışma süresiyle çarpıldığında kaybedilen ısı enerjisine dönüşür. Enerji hesabının birimleri bunu kontrol etmeyi sağlar.",
      "formula": "Günlük ısı kaybı (kWh) = uzunluk (m) × doğrusal kayıp (W/m) × 24 (saat) / 1000."
    },
    {
      "heading": "İki yüz metre boyunca ısı",
      "body": "Metre başına sekiz watt fark iki yüz metre ve yirmi dört saat boyunca 38,4 kWh fark yaratır. İki yüz metrede hatlar 3.600 ve 2.000 W kaybeder. Bir günde 3,6 × 24 = 86,4 kWh ve 2 × 24 = 48 kWh ısı çevreye geçer."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Birim kayıp sabittir ve gidiş-dönüş çiftini zaten kapsar. Zemin sıcaklığı, yıl içi değişim ve binalarda yararlı ısı ayrı tutulmuştur. Kayıp gücünün süre boyunca biriktirdiği enerji miktarı."
    },
    {
      "heading": "Dolambacın sınırı",
      "body": "Kısa hat 100 metre ve metre başına 18 W kaybediyor. İkinci hattın her metresinde 10 W kayıp var. İki güzergâhın toplam kaybını eşitlemek için ilk hattın watt cinsinden kaybını 10 W/m’ye böl.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki yüz metre boyunca ısı</strong>",
        "200 metrelik iki hatta metre başına 18 W ve 10 W kayıp var. Bir günlük enerji kayıplarının farkı nedir?",
        "Güzergâh uzunluğu 200 m için iki durumu aynı birimle yaz. Günlük ısı kaybı (kWh) = uzunluk (m) × doğrusal kayıp (W/m) × 24 (saat) / 1000.",
        "İki yüz metrede hatlar 3.600 ve 2.000 W kaybeder. Bir günde 3,6 × 24 = 86,4 kWh ve 2 × 24 = 48 kWh ısı çevreye geçer.",
        "Çizelgenin 200 m satırında hesabı denetle. Metrede 18 W kayıp için 86,4 kWh, Metrede 10 W kayıp için 48 kWh okunur.",
        "Metrede 18 W kayıp için 86,4 kWh, Metrede 10 W kayıp için 48 kWh okunur. Metre başına sekiz watt fark iki yüz metre ve yirmi dört saat boyunca 38,4 kWh fark yaratır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#boru-suresi\">İki hattı aynı sürede çalıştır</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "İki hattı aynı sürede çalıştır",
        "id": "deney-boru-suresi",
        "predict": "Metre başına daha az ısı kaçıran boru hangi uzunlukta kısa hatla aynı kayba ulaşır?",
        "do": "Süreyi 24 saate çıkar. İkinci hattı 150 metreden 200 metreye uzat.",
        "observe": "İnce şeritler 180 metrede eşitlenir. Daha sonra yeşil şerit daha uzun olur.",
        "explain": "Gidiş ve dönüşün kaybı birlikte verilmiştir. Toplamı ikinci kez ikiyle çarpmıyoruz."
      },
      {
        "title": "Hat başlangıcındaki değer",
        "predict": "Sıfır uzunlukta bu model hangi kayıpları yine de dışarıda bırakır?",
        "do": "“Güzergâh uzunluğu” sürgüsünde 0 m değerini seç. Metrede 18 W kayıp ile Metrede 10 W kayıp satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güzergâh uzunluğu 0 m değerinde Metrede 18 W kayıp için 0 kWh, Metrede 10 W kayıp için 0 kWh okunur.",
        "explain": "Güzergâh sıfırsa uzunluğa bağlı dağıtım kaybı da sıfırdır. Merkezdeki işletme kayıpları bu hesabın dışındadır.",
        "id": "deney-hat-baslangicindaki-deger"
      },
      {
        "title": "İki yüz metre boyunca ısı",
        "predict": "İki yüz metrede bir günlük fark kaç kilovatsaat olur?",
        "do": "“Güzergâh uzunluğu” sürgüsünde 200 m değerini seç. Metrede 18 W kayıp ile Metrede 10 W kayıp satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güzergâh uzunluğu 200 m değerinde Metrede 18 W kayıp için 86,4 kWh, Metrede 10 W kayıp için 48 kWh okunur.",
        "explain": "Metre başına sekiz watt fark iki yüz metre ve yirmi dört saat boyunca 38,4 kWh fark yaratır.",
        "id": "deney-iki-yuz-metre-boyunca-isi"
      },
      {
        "title": "Uzayan dağıtım hattı",
        "predict": "Aynı güzergâh iki kat uzarsa kayıpların oranı değişir mi?",
        "do": "“Güzergâh uzunluğu” sürgüsünde 400 m değerini seç. Metrede 18 W kayıp ile Metrede 10 W kayıp satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güzergâh uzunluğu 400 m değerinde Metrede 18 W kayıp için 172,8 kWh, Metrede 10 W kayıp için 96 kWh okunur.",
        "explain": "Her iki kayıp uzunlukla aynı oranda büyür. Mutlak fark artarken 18/10 oranı korunur.",
        "id": "deney-uzayan-dagitim-hatti"
      }
    ]
  },
  "wow": [
    {
      "title": "Hat başlangıcındaki değer",
      "body": "Güzergâh sıfırsa uzunluğa bağlı dağıtım kaybı da sıfırdır. Merkezdeki işletme kayıpları bu hesabın dışındadır. Metrede 18 W kayıp için 0 kWh, Metrede 10 W kayıp için 0 kWh okunur."
    },
    {
      "title": "İki yüz metre boyunca ısı",
      "body": "Metre başına sekiz watt fark iki yüz metre ve yirmi dört saat boyunca 38,4 kWh fark yaratır. Metrede 18 W kayıp için 86,4 kWh, Metrede 10 W kayıp için 48 kWh okunur."
    },
    {
      "title": "Uzayan dağıtım hattı",
      "body": "Her iki kayıp uzunlukla aynı oranda büyür. Mutlak fark artarken 18/10 oranı korunur. Metrede 18 W kayıp için 172,8 kWh, Metrede 10 W kayıp için 96 kWh okunur."
    }
  ],
  "worked": {
    "title": "Bahçeyi ne kadar dolaşabiliriz?",
    "prompt": "İkinci hat hangi uzunlukta ilk hat kadar ısı kaybeder?",
    "steps": [
      "İlk hat boyunca kayıp 100 × 18 = 1.800 W.",
      "1.800 W’ı metre başına 10 W’a bölünce 180 m çıkar.",
      "Bir günde 1,8 kW × 24 saat = 43,2 kWh kaybolur."
    ],
    "result": "İkinci hat 80 m fazla yol yapana kadar metre başına kazancın bir bölümü korunur."
  },
  "misconceptions": [
    {
      "myth": "W/m günlük kayıptır.",
      "truth": "W/m uzunluk başına güçtür, enerji elde etmek için uzunluk ve süre gerekir."
    },
    {
      "myth": "Gidiş dönüş için yine ikiyle çarpılır.",
      "truth": "Burada verilen çift hat değeri iki borunun toplamıdır."
    }
  ],
  "glossary": [
    {
      "term": "Doğrusal kayıp",
      "definition": "Dağıtım güzergâhının her metresi başına ısı kayıp gücü."
    },
    {
      "term": "Isı ağı",
      "definition": "Merkezden birden fazla yapıya ısı aktaran bağlantılar."
    },
    {
      "term": "Çalışma süresi",
      "definition": "Belirlenen kayıp gücünün etkili kaldığı zaman."
    },
    {
      "term": "Kayıp gücü",
      "definition": "Birim zamanda hattın çevreye verdiği ısı."
    },
    {
      "term": "Isı enerjisi",
      "definition": "Kayıp gücünün süre boyunca biriktirdiği enerji miktarı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı uzunlukta iki hat kışın eşit kaybediyorsa yaz işletmelerini karşılaştırmak için hatların sıcaklıklarını ve çalışma saatlerini nasıl kaydedersin? Birim kayıp sabittir ve gidiş-dönüş çiftini zaten kapsar. Zemin sıcaklığı, yıl içi değişim ve binalarda yararlı ısı ayrı tutulmuştur."
    ],
    "topics": [
      "Doğrusal kayıp",
      "Çalışma süresi",
      "Isı enerjisi"
    ]
  },
  "quiz": [
    {
      "question": "Bir hattın kaybını W/m ile verdik. Uzunlukla çarpınca hangi birim kalır?",
      "options": [
        "Watt",
        "Kilovatsaat",
        "Metrekare"
      ],
      "answer": 0,
      "explanation": "Metreler sadeleşir. Enerjiye ulaşmak için hâlâ süreyle çarpmak gerekir."
    },
    {
      "question": "Yalnız boru uzunluğunu hesaba katarsan uzunluğu sıfır olan hatta kaç kWh kayıp bulursun?",
      "options": [
        "0 kWh",
        "1 kWh",
        "2 kWh"
      ],
      "answer": 0,
      "explanation": "Metre başına kaybı toplam uzunlukla çarparız. Bu modelde uzunluk sıfırsa sonuç da sıfırdır. Bağlantı parçaları ayrıca hesaba katılmıyor."
    },
    {
      "question": "400 metrelik hatta her metrede 18 W kayboluyor. Bir günde kaç kWh enerji kaybı oluşur?",
      "options": [
        "172,8 kWh",
        "259,2 kWh",
        "432 kWh"
      ],
      "answer": 0,
      "explanation": "400 × 18 = 7.200 W, yani 7,2 kW kayıp var. Bir tam gün için 7,2 × 24 = 172,8 kWh bulursun."
    }
  ],
  "next": [
    {
      "href": "isi-transferi.html",
      "title": "Isının İzlediği Yollar",
      "why": "Isının İzlediği Yollar dersindeki örneği bu çalışmada kullandığın doğrusal kayıp kavramıyla ilişkilendir."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik",
      "why": "Termodinamik dersindeki örneği bu çalışmada kullandığın doğrusal kayıp kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Bölgesel enerji",
      "url": "https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/District_Energy_Fact_Sheet.pdf",
      "note": "Bir merkezle birden fazla bina arasındaki ısı dağıtım ağını tanıtır."
    },
    {
      "title": "Passive House Institute · Isı köprüleri",
      "url": "https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/thermal_bridge_definition",
      "note": "Düz yüzey hesabından sapan yerel ısı akışını tanımlar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yalıtımı daha iyi olan borudan daha çok ısı kaçabilir mi?",
    "intro": "Aynı iki bina arasındaki bir hat düz ilerliyor. İkinci hat bahçeyi dolaşıyor ama yalıtımı daha iyi. Yalnız bir metredeki kaybı ölçerek bütün hattın kaybına karar verebilir misin?",
    "lens": "İki renkli hattın ulaştığı uzunluk aynıyken üzerlerindeki dalgalı izleri karşılaştır. Bir günün sonunda kaç kilovatsaat kaybolduğunu oku.",
    "practice": "Kısa yol ile iyi yalıtımı tart",
    "takeaway": "Hattın toplam güç kaybı metre başına kayıpla uzunluğun çarpımıdır. Sabit güç kaybını süreyle çarptığında çevreye geçen enerjiyi bulursun."
  },
  "moments": {
    "100 m": {
      "at": 500,
      "question": "İki hatta da 50 metreye gelince günlük enerji farkı nedir?",
      "description": "Birinci hat 21,6 kWh, ikincisi 12 kWh kaybeder. Aradaki fark 9,6 kWh."
    },
    "50 m": {
      "at": 500,
      "question": "Hat 25 metre olduğunda günlük kayıp hangi seçenekte 6 kWh olur?",
      "description": "Metre başına 10 W kaybeden hatta 250 W güç kaybı bir günde 6 kWh eder."
    }
  }
};
