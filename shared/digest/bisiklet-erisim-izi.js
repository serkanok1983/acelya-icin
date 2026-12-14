window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bisiklet-erisim-izi"] = {
  "slug": "bisiklet-erisim-izi",
  "title": "Bisikletle Erişim ve Yol Ağı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki bisikletin sayacı da 2 km gösteriyor. Biri evden yalnız 1.250 metre uzaklaşmış. Sokakları izleyip farkın nereden geldiğini bul.",
  "hook": "Eve dönmek için iki kilometre pedal çevirdin. Haritada başlangıçla bitiş arasına düz bir çizgi çekince 1.250 metre ölçüyorsun. Kalan 750 metre nerede?",
  "predict": "Altın renkli rotanın sonunda sayaç kaç metre gösterecek? Başlangıca düz bir çizgi çeksen kaç metre ölçersin?",
  "transfer": {
    "prompt": "Park evinden kuş uçuşu 900 metre uzakta. Sayacın parkta 1,35 km gösteriyor. Yeni geçit sürüşü 270 metre kısaltırsa katsayı nasıl değişir?",
    "answer": "İlk katsayı 1.350 / 900 = 1,5. Geçitle yol 1.080 metre olur. Park aynı yerde olduğundan payda 900 kalır. Yeni katsayı 1.080 / 900 = 1,2 çıkar."
  },
  "bigIdea": "Yolu virajlarıyla ölçtüğünde sayacın gösterdiği mesafeyi bulursun. Başlangıçla varışı düz bir çizgiyle birleştirdiğinde ise kuş uçuşu uzaklığı ölçersin. İlkini ikinciye bölersen dolambaç katsayısını elde edersin.",
  "story": [
    "Kütüphanenin kapısını nehrin öbür kıyısından görebiliyorsun. Haritada aranız birkaç yüz metre. Bisikletle önce köprüye kadar gitmen, karşıya geçip kıyı boyunca geri dönmen gerekiyor. Tekerleğin saydığı her metre seni kütüphaneye yaklaştırıyor mu?",
    "İki rotanın da uzunluğunu birer iple göster. Her ipin bir ucunu haritadaki başlangıca tutturup öbür ucunu sokakları izleyerek varışa getir. İpleri gerdiğinde boyları aynı. Haritadaki uçlarıysa farklı yerlerde. Dolambaçları ölçmek için hem gerilmiş ipin boyunu hem de uçların haritadaki uzaklığını bilmen gerekir."
  ],
  "core": [
    {
      "heading": "İki uzaklıktan tek oran",
      "body": "Bir yolun uzunluğu 1.600 metre, uçlarının arası 1.000 metre olsun. Her bir metre kuş uçuşu uzaklık için ortalama 1,6 metre sürmüşsün. Bu katsayı bu rotaya aittir. Komşu sokaktan başlayan biri başka bir değer bulabilir.",
      "formula": "k = yol uzunluğu / kuş uçuşu uzaklık"
    },
    {
      "heading": "Dakikayı metreye çevir",
      "body": "Sabit hızla dakikada 200 metre gidersen beş dakikada 1.000 metre yol alırsın. Haritadaki düz uzaklığı bulmak için bu yolu katsayıya böl. Katsayı büyüdükçe aynı sürenin sonunda erişebildiğin düz uzaklık küçülür.",
      "formula": "Uzaklık (m) = 200 × süre (dk) / k"
    },
    {
      "heading": "Çemberin sınırı",
      "body": "Erişim yarıçapı aynı katsayının her yönde geçerli olduğunu varsayar. Bir kıyı yolunda doğuya kesintisiz sürerken kuzeye geçmek için tek köprüye bağımlı olabilirsin. Gerçek bir erişim haritası için sokakları ayrı ayrı izlemek gerekir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Sürüş süresini değiştir</a>. Girintili çizgileri takip et. Sonra uçları birleştiren düz çizgileri karşılaştır. Görseldeki iki rota birer örnek.",
    "experiments": [
      {
        "title": "Beş dakikalık erişim",
        "predict": "Beş dakikada sayacın gösterdiği bir kilometrenin ne kadarı düz uzaklığa karşılık gelir?",
        "do": "Beş dakikayı seç. Her rotada iki uç arasındaki uzaklığı oku.",
        "observe": "İlk rotada yaklaşık 833, ikinci rotada 625 metre ölçülüyor.",
        "explain": "Aynı 1.000 metreyi önce 1,2’ye, sonra 1,6’ya böl. Uzun sapmalar düz uzaklıktan daha çok götürüyor."
      },
      {
        "title": "Üç kilometrenin haritadaki karşılığı",
        "predict": "15 dakikalık sürüşte iki varışın başlangıca uzaklıkları kaç metre farklı olur?",
        "do": "15 dakikayı seçip kilometre değerlerini metreye çevir.",
        "observe": "İki sayaç da 3 km. Uzaklıklar 2.500 ve 1.875 metre, aradaki fark 625 metre.",
        "explain": "İkinci uzaklık ilkinin 1,2 / 1,6 = 0,75 katıdır. İlk uzaklığın dörtte biri kadar fark oluşur."
      },
      {
        "title": "Ağlar arasındaki açıklık",
        "predict": "Süreyi beş katına çıkarınca uzaklıklar arasındaki fark da beş katına çıkar mı?",
        "do": "5 ve 25 dakikadaki farkları karşılaştır. Yuvarlamayı en sona bırak.",
        "observe": "Fark yaklaşık 208,3 metreden 1.041,7 metreye çıkıyor.",
        "explain": "Hızı ve iki katsayıyı sabit tuttuğun için her uzaklık ve dolayısıyla aralarındaki fark süreyle aynı oranda artar."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı hız, farklı erişim",
      "body": "1,6 katsayılı rotada 15 dakikanın sonunda eriştiğin düz uzaklığa 1,2 katsayılı rotada 11 dakika 15 saniyede erişirsin."
    },
    {
      "title": "Köprü neyi değiştirir?",
      "body": "Yeni bir geçit evinle okulunun yerini değiştirmeden yolunu kısaltır. Bu kez oranın payı küçülürken paydası sabit kalır."
    },
    {
      "title": "Turun son metresi",
      "body": "Evin önünden çıkıp aynı noktaya dönersen sayacın artar. Uçlar arasındaki uzaklık sıfır olduğu için bu tura sonlu bir dolambaç katsayısı veremezsin."
    }
  ],
  "worked": {
    "title": "Kütüphaneye yetişebilir misin?",
    "prompt": "Kütüphane kuş uçuşu 2 km uzakta. Kapanmasına 15 dakika var. Dakikada 200 metre gidiyorsun. Hangi ağda zamanında varırsın?",
    "steps": [
      "Hedef sabit olduğu için bu kez çarp. 1,2 katsayılı yolda 2 × 1,2 = 2,4 km, diğerinde 2 × 1,6 = 3,2 km sürmen gerekir.",
      "2.400 / 200 = 12 dakika. Öteki rota 3.200 / 200 = 16 dakika sürer.",
      "Sürgüde 15 dakikayı seç. İlk ağdaki 2,5 km hedefi aşar. İkinci ağdaki 1,875 km hedefin gerisinde kalır."
    ],
    "result": "İlk rotadan gidersen üç dakika erken, ikinci rotadan gidersen bir dakika geç varırsın."
  },
  "misconceptions": [
    {
      "myth": "Harita yarıçapı bisiklette gidilen yoldur.",
      "truth": "Gidilen yol sokakları izler, yarıçap başlangıçla bitişi doğrudan birleştirir."
    },
    {
      "myth": "Bir mahalle için tek katsayı her yönü anlatır.",
      "truth": "Köprüler ve çıkmaz sokaklar aynı mahallede yönlere göre farklılık yaratabilir."
    }
  ],
  "glossary": [
    {
      "term": "Dolambaç katsayısı",
      "definition": "Yol boyunca uzaklığın kuş uçuşu uzaklığa oranı."
    },
    {
      "term": "Ağ uzaklığı",
      "definition": "Bağlı yol parçaları üzerinde kat edilen uzunluk."
    },
    {
      "term": "Kuş uçuşu uzaklık",
      "definition": "İki konum arasındaki doğrusal geometrik mesafe."
    },
    {
      "term": "Süre bütçesi",
      "definition": "Yolculuğa ayrılabilecek toplam dakika miktarı."
    },
    {
      "term": "Bağlanırlık",
      "definition": "Bir ağdaki yol parçalarının alternatif güzergâhlar sunabilmesi."
    }
  ],
  "bridge": {
    "heading": "Kırmızı ışığın bedeli",
    "body": [
      "İki dakika boyunca ışıkta beklersen 15 dakikalık bütçenden kaç metre eksilir? Kısa bir yolun daha uzun sürmesi için kaç kavşakta ne kadar beklemen gerektiğini hesapla."
    ],
    "topics": [
      "Dolambaç katsayısı",
      "Kuş uçuşu uzaklık",
      "Bağlanırlık"
    ]
  },
  "quiz": [
    {
      "question": "Sayacın 1,8 km, düz uzaklık 1,5 km gösteriyor. Katsayı kaç?",
      "options": [
        "1,2",
        "0,83",
        "1,5"
      ],
      "answer": 0,
      "explanation": "1,8 / 1,5 = 1,2. Bu oranın birimi yoktur."
    },
    {
      "question": "Aynı iki noktayı birleştiren yeni geçit neyi kısaltabilir?",
      "options": [
        "Uçların düz uzaklığını",
        "En kısa sürüş yolunu",
        "Ölçekteki bir kilometreyi"
      ],
      "answer": 1,
      "explanation": "Köprü yeni bir bağlantı sağlar. İki nokta ise yerinde kalır."
    },
    {
      "question": "10 dakikada 2 km yol aldın. Katsayı 1,6 ise düz uzaklık kaçtır?",
      "options": [
        "3,2 km",
        "2 km",
        "1,25 km"
      ],
      "answer": 2,
      "explanation": "Yolun 1,6 kat uzun olduğunu biliyorsun. 2 / 1,6 = 1,25 km."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın dolambaç katsayısı kavramıyla ilişkilendir."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın dolambaç katsayısı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Global Designing Cities Initiative · Yaya araç kutusu",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-toolbox/",
      "note": "Kesintisiz geçiş, kaldırım, kavşak ve bekleme alanlarının birlikte değerlendirilmesini önerir."
    },
    {
      "title": "Transportation Research Board · Yolcu açısından hizmet kalitesi",
      "url": "https://www.nationalacademies.org/read/24766/chapter/5",
      "note": "Hizmet sıklığı, erişim, güvenilirlik ve seyahat süresini yolcu açısından inceler."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "10 dakika": {
      "at": 500,
      "question": "İki sayaç da 1.000 metreyi gösteriyor. Alttaki bisikletin başlangıca daha yakın kaldığını hangi iki uzunluktan anladın?",
      "description": "Beş dakika geçti. İki bisiklet de 1.000 metre yol aldı. Başlangıçtan uzaklıkları yaklaşık 833 metre ve 625 metre."
    },
    "5 dakika": {
      "at": 500,
      "question": "500 metrelik iki yolu ip gibi düzleştirsen uçları nerede buluşur? Şimdi iki düz uzaklık arasındaki farkı hangi dönüşler açıklıyor?",
      "description": "İki buçuk dakika geçti. Yolların ikisi de 500 metre. Düz uzaklıklar yaklaşık 417 metre ve 313 metre."
    }
  }
};
