window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cok-cevrimde-sure-olcumu"] = {
  "slug": "cok-cevrimde-sure-olcumu",
  "title": "Bir Çevrimi Çok Çevrim Üzerinden Ölçmek",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kronometreyi on kez başlatmadan on salınımı nasıl ölçersin? Sınırı 0,2 saniyeye getir. Önce beş, sonra on çevrim ölç.",
  "moments": {
    "10 çevrim": {
      "at": 500,
      "question": "Altı tepe gördüğün hâlde neden 0,2 saniyeyi beşe bölüyorsun?",
      "description": "Sarkaç sağ uçta. Başlangıçla birlikte altı tepe ve beş tamamlanmış aralık var."
    },
    "5 çevrim": {
      "at": 500,
      "question": "Üçüncü kutu yarı dolu. Sol ucu tam dönüş saymak ortalama periyodu hangi yönde değiştirir?",
      "description": "Sarkaç sol uçta. İki çevrim tamamlandı, üçüncü çevrimin yarısı geçildi."
    }
  },
  "hook": "Kronometreyi on kez başlatmadan on salınımı nasıl ölçersin? Sarkaç sağ uçta bir an durduğunda saati başlat. Aynı uca dönüşünü say. İlk gördüğün sağ uç bir çevrimin bitişi mi, ölçümün başlangıcı mı?",
  "predict": "Seçtiğin çevrim sayısında başlangıç dâhil kaç tepe göreceksin? Toplam 0,2 saniyelik hata sınırından bir çevrime ne kadar düşer?",
  "transfer": {
    "prompt": "Kronometre sürekli %2 hızlı çalışıyorsa on çevrim ölçmek bu hatayı da onda bire indirir mi?",
    "answer": "Hayır. Saatin kazandığı süre de toplam süreyle birlikte artar. Ölçtüğüm ortalama periyot yine %2 uzun çıkar."
  },
  "bigIdea": "İlk tepeden son tepeye kadar geçen süreyi aradaki tam çevrim sayısına böl. Başlatma ve durdurmanın toplam hata sınırı sabitse çevrim başına pay da aynı sayıya bölünür.",
  "story": [
    "Kronometreyi sağ uçta başlattığında ilk işareti koy. Sarkaç sol uca ulaştığında yön değiştirir. Ama ilk duruma geri dönmek için bir de sağa gitmesi gerekir. Birinci işaretle ikinci sağ uç işareti arasında tam bir çevrim vardır. İşaretleri saymak kolaydır. Ölçtüğün şey ise aralarındaki süredir.",
    "Şimdi iki arkadaşın aynı sarkacı ölçsün. Biri her dönüşte saati yeniden başlatsın, öteki on çevrimi kesintisiz izlesin. İkinci arkadaş yalnızca başta ve sonda düğmeye dokunur. Ona tanıdığımız toplam 0,2 saniyelik hata sınırını ilk arkadaşın on ayrı ölçümüne doğrudan taşıyamayız."
  ],
  "core": [
    {
      "heading": "Başlangıç sıfırıncı işarettir",
      "body": "Sağ uçtan başlayıp solda durursan yarım çevrim ölçmüş olursun. Denge noktasından başlamak da mümkündür. O zaman ilk geçişteki yönü yaz. Sarkaç aynı noktadan ters yönde geçtiğinde henüz başlangıç evresine dönmemiştir."
    },
    {
      "heading": "İki hatanın farkını düşün",
      "body": "Ölçülen süre, durdurma anından başlatma anını çıkararak bulunur. İkisine de aynı gecikme eklenirse fark değişmez. Biri erken, diğeri geç kaydedilirse hatalar birbirini büyütür. Buradaki 0,2 saniye iki etkinin birlikte toplam süreye getirdiği sınırdır."
    },
    {
      "heading": "Sınırı neden bölüyoruz?",
      "body": "Gerçek toplam süre S, ölçüm hatası e ise kronometre S + e gösterir. Bunu tam çevrim sayısına böldüğünde ortalamaya eklenen terim e/n olur. Sayımın doğru ve toplam hata sınırının sabit olduğunu varsayıyoruz.",
      "formula": "<span class=ov>T</span> = (S + e) / n<br>|e| ≤ 0,2 s  ⇒  |e/n| ≤ 0,2 s / n"
    },
    {
      "heading": "Ortalama ile tek turu ayır",
      "body": "Sarkaç yavaşlıyor veya tur süreleri değişiyorsa toplamı çevrim sayısına bölmek yine bir ortalama verir. Fakat tek tek sürelerin eşit olduğunu bu ölçümle sınayamazsın. Bunu öğrenmek için her dönüşü ayrı bir zaman damgasıyla kaydetmen gerekir."
    },
    {
      "heading": "Saatin çözünürlüğü ile elin tepkisi",
      "body": "Başlatırken ve durdururken geçen gecikmeler aynıysa süre farkında birbirini götürebilir. İki gecikmenin eşit olduğunu bilmiyorsan toplam süre ölçümündeki hataya bir üst sınır koy. Burada bu sınırın çevrim sayısıyla değişmediğini varsayıyoruz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>On bir tepe, kaç tam çevrim?</strong>",
        "İlk ve son tepe arasında 16,4 saniye ölçtün. İkisi de dâhil 11 tepe saydın. Toplam süre hatası en fazla 0,2 saniyeyse ortalama periyodun aralığı nedir?",
        "11 tepe 10 tam aralık oluşturur. Ortalama süre 16,4 / 10 = 1,64 saniye.",
        "Toplam sürenin alt sınırı 16,2, üst sınırı 16,6 saniye.",
        "İki ucu da 10’a böl. 1,62 ile 1,66 saniye arasındaki her değer bu gözlemle uyumludur.",
        "Ortalama periyot 1,64 ± 0,02 saniye. Buradaki ± işareti varsaydığımız hata sınırını gösteriyor."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#tepe-sayisi\">Kaç aralık ölçtün?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kaç aralık ölçtün?",
        "id": "deney-tepe-sayisi",
        "predict": "Aynı zamanlama sınırında on bir tepeyi saydığında hatayı ona mı on bire mi bölersin?",
        "do": "Sınırı 0,2 saniyeye getir. Önce beş, sonra on çevrim ölç.",
        "observe": "Tepe sayısı 6’dan 11’e yükselir. Hata sınırı 40’tan 20 milisaniyeye düşer.",
        "explain": "Her yeşil kısa şerit iki tepe arasındaki tam çevrimdir. 1 saniye 1.000 milisaniyedir. Çizimde her çevrimin süresi eşit alınmıştır."
      },
      {
        "id": "deney-tek-gecis",
        "title": "Tek tam dönüş",
        "predict": "Sarkaç bir kez sağ uca dönünce toplam hata sınırı ile çevrim başına sınır arasında fark olur mu?",
        "do": "Sayıyı 1’e getir. Başlangıç işaretiyle ilk dönüşün bir aralık oluşturduğunu doğrula.",
        "observe": "İki sınır da 0,2 saniye. Tek aralık bütün payı alıyor.",
        "explain": "Süreyi bir kez ölçtün ve bir çevrime böldün. Paylaşılacak başka çevrim yok."
      },
      {
        "id": "deney-cevrimleri-birlestir",
        "title": "Çevrimleri ikiye katla",
        "predict": "Dört çevrimden sekiz çevrime geçtiğinde pay ne kadar küçülür?",
        "do": "Önce 4, ardından 8 seç. Gösterilen iki sınırı kendi çevrim sayılarıyla çarp.",
        "observe": "0,05 × 4 ve 0,025 × 8 aynı toplamı, 0,2 saniyeyi verir.",
        "explain": "Yalnızca iki uçta zamanlama yaptın. Sabit toplamı iki kat fazla aralığa böldüğünde her pay yarılanır."
      },
      {
        "id": "deney-uzun-dizide-zamanlama",
        "title": "Bir işaret fazla",
        "predict": "Yirmi çevrim için başlangıçla birlikte kaç sağ uç işareti beklemelisin?",
        "do": "Sürgüyü 20’ye getir. Aralık sayısına bir başlangıç noktası ekle.",
        "observe": "Yirmi aralık için yirmi bir işaret gerekir. Çevrim başına sınır 0,01 saniyedir.",
        "explain": "Yalnızca yirmi işarette durursan on dokuz çevrim ölçmüş olursun. Yanlış sayıyı düzeltmeden daha hassas bir kronometre kullanmak yetmez."
      }
    ]
  },
  "wow": [
    {
      "title": "İki gecikme birbirini silebilir",
      "body": "Başlatma da durdurma da 0,1 saniye gecikirse süre farkı değişmez. Bu yüzden iki gecikmeyi doğrudan toplamak gerçekleşen hatayı vermez."
    },
    {
      "title": "Sayım hatası",
      "body": "On çevrim yerine dokuz çevrim bekleyip süreyi yine ona bölersen sabit periyodu %10 küçük bulursun. Düğmeye zamanında basmak bu hatayı düzeltmez."
    },
    {
      "title": "Eğrinin iki tepesi",
      "body": "Açı eğrisinde bir sağ uçtan sonraki sağ uca bir periyot geçer. Oysa hızın büyüklüğü bu sürede iki kez en büyük değerine ulaşır. Neyi izlediğini seçmek sayımı değiştirir."
    }
  ],
  "worked": {
    "title": "Altı tepe, beş çevrim",
    "prompt": "Altı tepe arasında 9,5 saniye geçti. Toplam sürede en çok 0,2 saniye hata varsa ortalama periyot ne olur?",
    "steps": [
      "Altı tepe aralarında beş tam çevrim bırakır.",
      "9,5 ÷ 5 = 1,9 saniye bulursun.",
      "0,2 ÷ 5 = 0,04 saniye, yani 40 milisaniye."
    ],
    "result": "Ortalama periyodu 1,90 ± 0,04 saniye diye yazabilirsin. Bu sınır yalnız zamanlama hatasını içerir."
  },
  "misconceptions": [
    {
      "myth": "Yirmi çevrim her türlü hatayı yirmiye böler.",
      "truth": "Sabit toplam zamanlama hatası bu şekilde küçülür. Saatin sürekli %1 hızlı çalışması gibi oransal bir hata bu işlemden sonra da kalır."
    },
    {
      "myth": "İlk tepeden onuncu tepeye on çevrim vardır.",
      "truth": "İlk tepe başlangıç işaretidir. Onuncuya kadar geçen dokuz aralığı bir çizgi üzerinde sayabilirsin."
    }
  ],
  "glossary": [
    {
      "term": "Çevrim",
      "definition": "Hareketin aynı seçili evreye dönmesine kadar geçen tam tekrar."
    },
    {
      "term": "Periyot",
      "definition": "Düzenli yinelenen bir hareketin bir tam çevrimi için geçen süre."
    },
    {
      "term": "Hata sınırı",
      "definition": "Belirtilen koşullarda hatanın mutlak büyüklüğüne konulan üst değer."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Çevrimleri birer birer ve tek bir uzun dizi halinde zamanlamanın sınırlarını karşılaştır. İlk yöntemde her çevrim bir başlatma ve durdurma içerir, ikincide yalnız bütün dizinin uçları işaretlenir. Ölçüm düzeninin hata modelini nasıl değiştirdiği bu ayrımda görünür."
    ],
    "topics": [
      "Çevrim",
      "Periyot",
      "Hata sınırı"
    ]
  },
  "quiz": [
    {
      "question": "Bir çevrim için hangi iki anı seçmelisin?",
      "options": [
        "Sağ ve sol uçtaki ardışık dönüşleri",
        "İki ardışık orta nokta geçişini",
        "Sağ uçtaki iki ardışık dönüşü"
      ],
      "answer": 2,
      "explanation": "Sarkaç iki sağ uç arasında başladığı yere bir kez döner. Sağdan sola geçiş bunun yarısıdır."
    },
    {
      "question": "Düzensiz hızla dönen disk için toplam süreyi doğru tur sayısına bölmek ne verir?",
      "options": [
        "O aralıktaki ortalama tur süresini",
        "Her tek turun tam süresini",
        "En hızlı turun süresini"
      ],
      "answer": 0,
      "explanation": "Toplam süre tekil turların sürelerinin toplamıdır ve bölümü aritmetik ortalamadır."
    },
    {
      "question": "Aynı zamanlama kuralıyla tur sayısı iki katına çıkarsa sınır ne olur?",
      "options": [
        "İki katına çıkar",
        "Yarıya iner",
        "Karekök ikiyle çarpılır"
      ],
      "answer": 1,
      "explanation": "Sabit bir toplam süre sınırının çevrim başına düşen payı çevrim sayısına ters orantılıdır."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Bir hata sınırı ile standart belirsizliğin hangi soruları yanıtladığını karşılaştır."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Adım sayısının artmasıyla biriken hesap hatalarını incele."
    }
  ],
  "sources": [
    {
      "url": "https://www.nist.gov/publications/stopwatch-and-timer-calibrations-2009-edition",
      "title": "NIST · Stopwatch and Timer Calibrations",
      "note": "Süre ölçümünde toplam aralık ile insan tepkisinin belirsizlik bütçesindeki ilişkisini örnekler."
    },
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/typeb.html",
      "title": "NIST · Type B evaluation",
      "note": "Çözünürlük veya bir sınırdan standart belirsizlik çıkarma koşullarını verir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kronometreyi on kez başlatmadan on salınımı nasıl ölçersin?",
    "intro": "Sarkaç sağ uçta bir an durduğunda saati başlat. Aynı uca dönüşünü say. İlk gördüğün sağ uç bir çevrimin bitişi mi, ölçümün başlangıcı mı?",
    "lens": "Sarkaç soldan dönerken işaretlenen tepelere bak. Bir sonraki tepeye kadar kalan yolu tam tur hesabına katma.",
    "practice": "Tepe ve aralıkları say",
    "takeaway": "İlk tepeden son tepeye kadar geçen süreyi aradaki tam çevrim sayısına böl. Başlatma ve durdurmanın toplam hata sınırı sabitse çevrim başına pay da aynı sayıya bölünür."
  }
};
