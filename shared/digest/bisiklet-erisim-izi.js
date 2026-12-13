window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bisiklet-erisim-izi"] = {
  "slug": "bisiklet-erisim-izi",
  "title": "Bisikletle Erişim ve Yol Ağı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı sürede aynı hızla yol alan iki bisikletli neden haritada farklı uzaklıklara erişir? Sabit hız ve süre yol boyunca erişilebilen mesafeyi verir.",
  "hook": "Aynı sürede aynı hızla yol alan iki bisikletli neden haritada farklı uzaklıklara erişir? İki mahallede bisikletli dakikada 200 metre ilerliyor.",
  "predict": "Sürüş bitince daha dolambaçlı ağda kuş uçuşu kaç metreye erişilebilir?",
  "transfer": {
    "prompt": "Haritada iki kilometre uzaktaki kütüphaneye gitmek için nehir yüzünden üç kilometre pedal çeviriyorsun. Yeni köprüyle yol 2,4 kilometreye iniyor. Saatte 12 kilometre hızla kaç dakika kazanırsın?",
    "answer": "Eski rotanın dolambaç katsayısı 1,5, yenisininki 1,2 olur. Saatte 12 kilometre, dakikada 200 metre demektir. Yol 600 metre kısaldığı için üç dakika kazanırsın."
  },
  "bigIdea": "Sabit hız ve süre yol boyunca erişilebilen mesafeyi verir. Bu mesafeyi dolambaç katsayısına bölmek iki nokta arasındaki doğrusal uzaklığı verir.",
  "story": [
    "İki mahallede bisikletli dakikada 200 metre ilerliyor. Birinci ağda en kısa kullanılabilir yol kuş uçuşu uzaklığın 1,2 katı. İkinci ağda nehir geçişleri nedeniyle bu katsayı 1,6 oluyor. Kısa bir sürüşte bile iki mahallede erişim farkı görülür mü?",
    "Mahallendeki iki okul eşit kuş uçuşu uzaklıktaysa hangi bağlantının yol süresini uzattığını güzergâh üstünde nasıl gösterebilirsin? Katsayı, yön ve varış noktasına göre değişebilir. Dairesel bir erişim alanı çıkarılmıyor. Yokuş, trafik ve bisiklet park süresi modele katılmadı. Süre artınca iki doğrusal erişim uzaklığı arasındaki fark ne olur?"
  ],
  "core": [
    {
      "heading": "Dolambaç katsayısı",
      "body": "Yol boyunca uzaklığın kuş uçuşu uzaklığa oranı. Sabit hız ve süre yol boyunca erişilebilen mesafeyi verir. Bu mesafeyi dolambaç katsayısına bölmek iki nokta arasındaki doğrusal uzaklığı verir.",
      "formula": "Kuş uçuşu erişim uzaklığı = 0,2 km/dk × sürüş süresi / dolambaç katsayısı."
    },
    {
      "heading": "Üç kilometrenin haritadaki karşılığı",
      "body": "Paydaki mesafe iki bisikletli için aynıdır. Ayrım yolu ne kadar doğrudan kullanabildiklerinden doğar. On beş dakikada ağ üzerinde üç kilometre ilerlenir. Doğrudan uzaklık birinci ağda 3 / 1,2 = 2,5 km, ikinci ağda 3 / 1,6 = 1,875 km olur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Katsayı, yön ve varış noktasına göre değişebilir. Dairesel bir erişim alanı çıkarılmıyor. Yokuş, trafik ve bisiklet park süresi modele katılmadı. Bir ağdaki yol parçalarının alternatif güzergâhlar sunabilmesi."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Bisikletle Erişim ve Yol Ağı grafiğine dön</a>. Yatay eksen sürüş için ayrılan süre (dk), düşey eksen km. Kesikli çizgi Katsayısı 1,6 olan ağ durumunu gösterir.",
    "experiments": [
      {
        "title": "Beş dakikalık erişim",
        "predict": "Kısa bir sürüşte bile iki mahallede erişim farkı görülür mü?",
        "do": "“Sürüş için ayrılan süre” sürgüsünde 5 dk değerini seç. Katsayısı 1,2 olan ağ ile Katsayısı 1,6 olan ağ satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Sürüş için ayrılan süre 5 dk değerinde Katsayısı 1,2 olan ağ için 0,833 km, Katsayısı 1,6 olan ağ için 0,625 km okunur.",
        "explain": "Aynı sürüş mesafesi iki farklı katsayıya bölündüğünde küçük sürelerde de farklı doğrusal mesafeler çıkar."
      },
      {
        "title": "Üç kilometrenin haritadaki karşılığı",
        "predict": "On beş dakikada iki kişi aynı kilometreyi mi pedallar?",
        "do": "“Sürüş için ayrılan süre” sürgüsünde 15 dk değerini seç. Katsayısı 1,2 olan ağ ile Katsayısı 1,6 olan ağ satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Sürüş için ayrılan süre 15 dk değerinde Katsayısı 1,2 olan ağ için 2,5 km, Katsayısı 1,6 olan ağ için 1,875 km okunur.",
        "explain": "Paydaki mesafe iki bisikletli için aynıdır. Ayrım yolu ne kadar doğrudan kullanabildiklerinden doğar."
      },
      {
        "title": "Ağlar arasındaki açıklık",
        "predict": "Süre artınca iki doğrusal erişim uzaklığı arasındaki fark ne olur?",
        "do": "“Sürüş için ayrılan süre” sürgüsünde 25 dk değerini seç. Katsayısı 1,2 olan ağ ile Katsayısı 1,6 olan ağ satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Sürüş için ayrılan süre 25 dk değerinde Katsayısı 1,2 olan ağ için 4,167 km, Katsayısı 1,6 olan ağ için 3,125 km okunur.",
        "explain": "Aynı katsayılar korunursa süreyi uzatmak her iki erişimi ve aradaki mutlak farkı orantılı büyütür."
      }
    ]
  },
  "wow": [
    {
      "title": "Beş dakikalık erişim",
      "body": "Aynı sürüş mesafesi iki farklı katsayıya bölündüğünde küçük sürelerde de farklı doğrusal mesafeler çıkar. Katsayısı 1,2 olan ağ için 0,833 km, Katsayısı 1,6 olan ağ için 0,625 km okunur."
    },
    {
      "title": "Üç kilometrenin haritadaki karşılığı",
      "body": "Paydaki mesafe iki bisikletli için aynıdır. Ayrım yolu ne kadar doğrudan kullanabildiklerinden doğar. Katsayısı 1,2 olan ağ için 2,5 km, Katsayısı 1,6 olan ağ için 1,875 km okunur."
    },
    {
      "title": "Ağlar arasındaki açıklık",
      "body": "Aynı katsayılar korunursa süreyi uzatmak her iki erişimi ve aradaki mutlak farkı orantılı büyütür. Katsayısı 1,2 olan ağ için 4,167 km, Katsayısı 1,6 olan ağ için 3,125 km okunur."
    }
  ],
  "worked": {
    "title": "Üç kilometrenin haritadaki karşılığı",
    "prompt": "İki mahallede bisikletli dakikada 200 metre ilerliyor. Birinci ağda en kısa kullanılabilir yol kuş uçuşu uzaklığın 1,2 katı. İkinci ağda nehir geçişleri nedeniyle bu katsayı 1,6 oluyor. Sürüş için ayrılan süre 15 dk için Katsayısı 1,2 olan ağ ve Katsayısı 1,6 olan ağ değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Sürüş için ayrılan süre 15 dk için iki durumu aynı birimle yaz. Kuş uçuşu erişim uzaklığı = 0,2 km/dk × sürüş süresi / dolambaç katsayısı.",
      "On beş dakikada ağ üzerinde üç kilometre ilerlenir. Doğrudan uzaklık birinci ağda 3 / 1,2 = 2,5 km, ikinci ağda 3 / 1,6 = 1,875 km olur.",
      "Çizelgenin 15 dk satırında hesabı denetle. Katsayısı 1,2 olan ağ için 2,5 km, Katsayısı 1,6 olan ağ için 1,875 km okunur."
    ],
    "result": "Katsayısı 1,2 olan ağ için 2,5 km, Katsayısı 1,6 olan ağ için 1,875 km okunur. Paydaki mesafe iki bisikletli için aynıdır. Ayrım yolu ne kadar doğrudan kullanabildiklerinden doğar."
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
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Mahallendeki iki okul eşit kuş uçuşu uzaklıktaysa hangi bağlantının yol süresini uzattığını güzergâh üstünde nasıl gösterebilirsin? Katsayı, yön ve varış noktasına göre değişebilir. Dairesel bir erişim alanı çıkarılmıyor. Yokuş, trafik ve bisiklet park süresi modele katılmadı."
    ],
    "topics": [
      "Dolambaç katsayısı",
      "Kuş uçuşu uzaklık",
      "Bağlanırlık"
    ]
  },
  "quiz": [
    {
      "question": "Yeni bir köprü ağ yolunu kısaltırken kuş uçuşu uzaklık sabitse katsayı nasıl değişir?",
      "options": [
        "Azalır",
        "Artar",
        "Mutlaka birin altına iner"
      ],
      "answer": 0,
      "explanation": "Sabit hız ve süre yol boyunca erişilebilen mesafeyi verir. Bu mesafeyi dolambaç katsayısına bölmek iki nokta arasındaki doğrusal uzaklığı verir. Paydaki mesafe iki bisikletli için aynıdır. Ayrım yolu ne kadar doğrudan kullanabildiklerinden doğar."
    },
    {
      "question": "Bisikletle Erişim ve Yol Ağı örneğinde Sürüş için ayrılan süre 5 dk iken “Katsayısı 1,6 olan ağ” için hangi değer elde edilir?",
      "options": [
        "0,625 km",
        "1,625 km",
        "2,625 km"
      ],
      "answer": 0,
      "explanation": "Kuş uçuşu erişim uzaklığı = 0,2 km/dk × sürüş süresi / dolambaç katsayısı. Katsayısı 1,2 olan ağ için 0,833 km, Katsayısı 1,6 olan ağ için 0,625 km okunur."
    },
    {
      "question": "Bisikletle Erişim ve Yol Ağı örneğinde Sürüş için ayrılan süre 25 dk iken “Katsayısı 1,2 olan ağ” için hangi değer elde edilir?",
      "options": [
        "4,167 km",
        "6,25 km",
        "10,417 km"
      ],
      "answer": 0,
      "explanation": "Kuş uçuşu erişim uzaklığı = 0,2 km/dk × sürüş süresi / dolambaç katsayısı. Katsayısı 1,2 olan ağ için 4,167 km, Katsayısı 1,6 olan ağ için 3,125 km okunur."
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
  "revision": "Aralık 2026"
};
