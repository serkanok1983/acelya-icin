window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bolgesel-isida-hat-kaybi"] = {
  "slug": "bolgesel-isida-hat-kaybi",
  "title": "Isı Hattında Uzaklık ve Kayıp",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki ısı hattı aynı binaları besliyorsa neden farklı miktarda ısıyı yolda bırakabilir? Birim uzunluk başına güç kaybı, hat uzunluğu ve çalışma süresiyle çarpıldığında kaybedilen ısı enerjisine dönüşür.",
  "hook": "İki ısı hattı aynı binaları besliyorsa neden farklı miktarda ısıyı yolda bırakabilir? Bir yerleşkede aynı güzergâh için iki dağıtım hattı düşün.",
  "predict": "İki hat arasındaki anlık güç farkı bir günde kaç kilovatsaat eder?",
  "transfer": {
    "prompt": "Bir ısı dağıtım hattının 80 metresinde yalıtım yenileniyor. Metre başına kayıp 15 W’tan 10 W’a iniyor. Hat günde 10 saat çalışırsa günlük tasarruf nedir?",
    "answer": "Her metredeki 5 W fark, 80 metrede 400 W eder. Bu güç farkı 10 saat boyunca korunursa enerji tasarrufu 4.000 Wh, yani 4 kWh olur."
  },
  "bigIdea": "Birim uzunluk başına güç kaybı, hat uzunluğu ve çalışma süresiyle çarpıldığında kaybedilen ısı enerjisine dönüşür. Enerji hesabının birimleri bunu kontrol etmeyi sağlar.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Isı Hattında Uzaklık ve Kayıp grafiğine dön</a>. Yatay eksen güzergâh uzunluğu (m), düşey eksen kWh. Kesikli çizgi Metrede 10 W kayıp durumunu gösterir.",
    "experiments": [
      {
        "title": "Hat başlangıcındaki değer",
        "predict": "Sıfır uzunlukta bu model hangi kayıpları yine de dışarıda bırakır?",
        "do": "“Güzergâh uzunluğu” sürgüsünde 0 m değerini seç. Metrede 18 W kayıp ile Metrede 10 W kayıp satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güzergâh uzunluğu 0 m değerinde Metrede 18 W kayıp için 0 kWh, Metrede 10 W kayıp için 0 kWh okunur.",
        "explain": "Güzergâh sıfırsa uzunluğa bağlı dağıtım kaybı da sıfırdır. Merkezdeki işletme kayıpları bu hesabın dışındadır."
      },
      {
        "title": "İki yüz metre boyunca ısı",
        "predict": "İki yüz metrede bir günlük fark kaç kilovatsaat olur?",
        "do": "“Güzergâh uzunluğu” sürgüsünde 200 m değerini seç. Metrede 18 W kayıp ile Metrede 10 W kayıp satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güzergâh uzunluğu 200 m değerinde Metrede 18 W kayıp için 86,4 kWh, Metrede 10 W kayıp için 48 kWh okunur.",
        "explain": "Metre başına sekiz watt fark iki yüz metre ve yirmi dört saat boyunca 38,4 kWh fark yaratır."
      },
      {
        "title": "Uzayan dağıtım hattı",
        "predict": "Aynı güzergâh iki kat uzarsa kayıpların oranı değişir mi?",
        "do": "“Güzergâh uzunluğu” sürgüsünde 400 m değerini seç. Metrede 18 W kayıp ile Metrede 10 W kayıp satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Güzergâh uzunluğu 400 m değerinde Metrede 18 W kayıp için 172,8 kWh, Metrede 10 W kayıp için 96 kWh okunur.",
        "explain": "Her iki kayıp uzunlukla aynı oranda büyür. Mutlak fark artarken 18/10 oranı korunur."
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
    "title": "İki yüz metre boyunca ısı",
    "prompt": "Bir yerleşkede aynı güzergâh için iki dağıtım hattı düşün. Gidiş ve dönüş birlikte, metre başına sürekli 18 W ya da 10 W ısı kaybediyor. İzlenen süre bir gün. Hat uzunluğunu değiştir. Güzergâh uzunluğu 200 m için Metrede 18 W kayıp ve Metrede 10 W kayıp değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Güzergâh uzunluğu 200 m için iki durumu aynı birimle yaz. Günlük ısı kaybı (kWh) = uzunluk (m) × doğrusal kayıp (W/m) × 24 (saat) / 1000.",
      "İki yüz metrede hatlar 3.600 ve 2.000 W kaybeder. Bir günde 3,6 × 24 = 86,4 kWh ve 2 × 24 = 48 kWh ısı çevreye geçer.",
      "Çizelgenin 200 m satırında hesabı denetle. Metrede 18 W kayıp için 86,4 kWh, Metrede 10 W kayıp için 48 kWh okunur."
    ],
    "result": "Metrede 18 W kayıp için 86,4 kWh, Metrede 10 W kayıp için 48 kWh okunur. Metre başına sekiz watt fark iki yüz metre ve yirmi dört saat boyunca 38,4 kWh fark yaratır."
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
      "question": "Gerçek ölçümde ısı kaybını enerji olarak karşılaştırmak için ne gerekir?",
      "options": [
        "Kayıp gücüyle birlikte geçen süre",
        "Yalnız borunun adı",
        "Yalnız bir anlık yükseklik"
      ],
      "answer": 0,
      "explanation": "Birim uzunluk başına güç kaybı, hat uzunluğu ve çalışma süresiyle çarpıldığında kaybedilen ısı enerjisine dönüşür. Enerji hesabının birimleri bunu kontrol etmeyi sağlar. Metre başına sekiz watt fark iki yüz metre ve yirmi dört saat boyunca 38,4 kWh fark yaratır."
    },
    {
      "question": "Isı Hattında Uzaklık ve Kayıp örneğinde Güzergâh uzunluğu 0 m iken “Metrede 10 W kayıp” için hangi değer elde edilir?",
      "options": [
        "0 kWh",
        "1 kWh",
        "2 kWh"
      ],
      "answer": 0,
      "explanation": "Günlük ısı kaybı (kWh) = uzunluk (m) × doğrusal kayıp (W/m) × 24 (saat) / 1000. Metrede 18 W kayıp için 0 kWh, Metrede 10 W kayıp için 0 kWh okunur."
    },
    {
      "question": "Isı Hattında Uzaklık ve Kayıp örneğinde Güzergâh uzunluğu 400 m iken “Metrede 18 W kayıp” için hangi değer elde edilir?",
      "options": [
        "172,8 kWh",
        "259,2 kWh",
        "432 kWh"
      ],
      "answer": 0,
      "explanation": "Günlük ısı kaybı (kWh) = uzunluk (m) × doğrusal kayıp (W/m) × 24 (saat) / 1000. Metrede 18 W kayıp için 172,8 kWh, Metrede 10 W kayıp için 96 kWh okunur."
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
  "revision": "Aralık 2026"
};
