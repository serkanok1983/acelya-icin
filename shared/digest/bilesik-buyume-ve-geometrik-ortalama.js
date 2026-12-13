window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilesik-buyume-ve-geometrik-ortalama"] = {
  "slug": "bilesik-buyume-ve-geometrik-ortalama",
  "title": "Bileşik Değişimde Geometrik Ortalama",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "100 puanlık bir endeks önce yüzde 25 yükseliyor. Onu başladığı değere hangi ikinci dönem yüzdesi geri getirir?",
  "hook": "100 puanlık bir endeks önce yüzde 25 yükseliyor. Onu başladığı değere hangi ikinci dönem yüzdesi geri getirir?",
  "predict": "İki dönem sonunda başlangıçtaki 100 birimin ne kadarı kalacak?",
  "transfer": {
    "prompt": "Bir görselin genişliğini önce yüzde 50 artırıp sonra yüzde 50 azaltıyorsun. İki işlem yerine genişliğe tek bir yüzde değişimi uygulasaydın hangi değeri seçerdin?",
    "answer": "Başlangıç genişliğini 100 piksel alırsan ilk işlemle 150, ikinciyle 75 piksel elde edersin. İki çarpanın çarpımı 1,5 × 0,5 = 0,75 olduğuna göre tek adımda yüzde 25 küçültmek aynı sonucu verir."
  },
  "bigIdea": "Ardışık yüzdelerde her dönemin tabanı değişir. Eşdeğer sabit oran, değişim çarpanlarının geometrik ortalamasından gelir.",
  "story": [
    "Bir kurul iki dönemlik bir üretim endeksi yayımlıyor. İlk dönemin sonunda 125 puan görülüyor. İkinci yüzdelik değişimin tabanı artık 125. İki dönemi aynı başlangıç tabanına uygulanıyormuş gibi toplamak, kaybın ve kazancın hangi miktar üzerinden hesaplandığını unutturur.",
    "Hesap endeksin pozitif kaldığı ve dönemlerin eşit sürdüğü bir örneğe aittir. Bir döneme dışarıdan eklenen miktar saf büyümeyle karıştırılırsa son değeri başlangıca oranlamak birimin kendi artışını yanlış anlatabilir."
  ],
  "core": [
    {
      "heading": "Değişim çarpanı",
      "body": "Her dönemin yüzdesini çarpana çevir. İki dönem için çarpanların çarpımı son değerin ilk değere oranıdır. İki eşit dönem boyunca her defasında aynı çarpan kullanılsaydı, bu çarpanın karesi toplam orana eşit olurdu. Aranan oran karekökten bir çıkarılarak bulunur."
    },
    {
      "heading": "Geometrik ortalama",
      "body": "İlk çarpan 1,25 ve ikinci çarpan 0,80 ise çarpım 1 olur. Başlangıçla bitiş 100 puandır. Eşdeğer dönemlik oran sıfırdır, yüzdelerin aritmetik ortalaması ise %2,5 verir. 125’in yüzde 20’si 25 puandır. Bu düşüş 125’i başlangıç değerine getirir."
    },
    {
      "heading": "Endeks",
      "body": "Tekrarlanan iki eşit çarpanın çarpımı toplam büyüme çarpanını vermelidir. Bir dönemin son değeri sonraki dönemin başlangıç değeridir. Hesap endeksin pozitif kaldığı ve dönemlerin eşit sürdüğü bir örneğe aittir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. 100 puanlık bir endeks önce yüzde 25 yükseliyor. Onu başladığı değere hangi ikinci dönem yüzdesi geri getirir?",
    "experiments": [
      {
        "title": "Önce artış sonra kayıp",
        "predict": "“İkinci dönem değişimi” için -40 % seçildiğinde eşdeğer dönemlik değişim için hangi değeri beklersin?",
        "do": "“İkinci dönem değişimi” sürgüsünü ilk konuma (-40 %) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Dönem sonu sırasıyla okunduğunda endeks puanı için tabloda şu değerler görülür: Başlangıç → 100, İlk dönem → 125, İkinci dönem → 75. Hesabın sonucu -13,3975 %.",
        "explain": "125’in yüzde 20’si 25 puandır. Bu düşüş 125’i başlangıç değerine getirir. İlk çarpan 1,25 ve ikinci çarpan 0,80 ise çarpım 1 olur. Başlangıçla bitiş 100 puandır. Eşdeğer dönemlik oran sıfırdır, yüzdelerin aritmetik ortalaması ise %2,5 verir."
      },
      {
        "title": "Başlangıcı yakala",
        "predict": "İkinci dönem değişimi -40 % yerine -10 % olduğunda eşdeğer dönemlik değişim nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (-40 %) oku. Ardından -10 % seçerek aynı göstergeyi karşılaştır.",
        "observe": "Eşdeğer dönemlik değişim ilk ayarda -13,3975 %, -10 % seçildiğinde 6,066 %. İki durumda da hesap kuralı aynı.",
        "explain": "Her dönemin yüzdesini çarpana çevir. İki dönem için çarpanların çarpımı son değerin ilk değere oranıdır. İki eşit dönem boyunca her defasında aynı çarpan kullanılsaydı, bu çarpanın karesi toplam orana eşit olurdu. Aranan oran karekökten bir çıkarılarak bulunur."
      },
      {
        "title": "İki artışın bileşkesi",
        "predict": "“İkinci dönem değişimi” için 20 % seçildiğinde elde edeceğin eşdeğer dönemlik değişim hangi varsayıma bağlı kalır?",
        "do": "“İkinci dönem değişimi” sürgüsünde 20 % seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "20 % ayarında eşdeğer dönemlik değişim 22,4745 % olarak okunur. Başlangıç ayarındaki gösterge 6,066 % idi.",
        "explain": "Hesap endeksin pozitif kaldığı ve dönemlerin eşit sürdüğü bir örneğe aittir. Bir döneme dışarıdan eklenen miktar saf büyümeyle karıştırılırsa son değeri başlangıca oranlamak birimin kendi artışını yanlış anlatabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Değişim çarpanı ve başlangıç değeri",
      "body": "“İkinci dönem değişimi” için -40 % seçildiğinde eşdeğer dönemlik değişim -13,3975 %. 125’in yüzde 20’si 25 puandır. Bu düşüş 125’i başlangıç değerine getirir."
    },
    {
      "title": "Geometrik ortalama ve karşılaştırma",
      "body": "İlk çarpan 1,25 ve ikinci çarpan 0,80 ise çarpım 1 olur. Başlangıçla bitiş 100 puandır. Eşdeğer dönemlik oran sıfırdır, yüzdelerin aritmetik ortalaması ise %2,5 verir."
    },
    {
      "title": "Endeks ve yorum sınırı",
      "body": "Hesap endeksin pozitif kaldığı ve dönemlerin eşit sürdüğü bir örneğe aittir. Bir döneme dışarıdan eklenen miktar saf büyümeyle karıştırılırsa son değeri başlangıca oranlamak birimin kendi artışını yanlış anlatabilir."
    }
  ],
  "worked": {
    "title": "Bileşik Değişimde Geometrik Ortalama · hesabı kur",
    "prompt": "Başlangıcı yakala. 100 puanlık bir endeks önce yüzde 25 yükseliyor. Onu başladığı değere hangi ikinci dönem yüzdesi geri getirir?",
    "steps": [
      "İlk çarpan 1,25 ve ikinci çarpan 0,80 ise çarpım 1 olur.",
      "Başlangıçla bitiş 100 puandır.",
      "Eşdeğer dönemlik oran sıfırdır, yüzdelerin aritmetik ortalaması ise %2,5 verir."
    ],
    "result": "Ardışık yüzdelerde her dönemin tabanı değişir. Eşdeğer sabit oran, değişim çarpanlarının geometrik ortalamasından gelir."
  },
  "misconceptions": [
    {
      "myth": "Yüzde 25 artış ve yüzde 25 düşüş birbirini tam götürür.",
      "truth": "125’in yüzde 20’si 25 puandır. Bu düşüş 125’i başlangıç değerine getirir. Tekrarlanan iki eşit çarpanın çarpımı toplam büyüme çarpanını vermelidir."
    },
    {
      "myth": "Bileşik büyüme oranı iki yüzde toplanıp ikiye bölünerek her zaman bulunur.",
      "truth": "Hesap endeksin pozitif kaldığı ve dönemlerin eşit sürdüğü bir örneğe aittir. Bir döneme dışarıdan eklenen miktar saf büyümeyle karıştırılırsa son değeri başlangıca oranlamak birimin kendi artışını yanlış anlatabilir."
    }
  ],
  "glossary": [
    {
      "term": "Değişim çarpanı",
      "definition": "Son değerin başlangıç değerine oranı."
    },
    {
      "term": "Geometrik ortalama",
      "definition": "Pozitif çarpanların çarpımının sayıları kadar dereceden kökü."
    },
    {
      "term": "Endeks",
      "definition": "Başlangıç değerine göre ölçeklenmiş gösterge."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Dönemleri yer değiştirerek ara endeks ile son endeksi karşılaştır. Büyüme çarpanları çarpılırken sıra son değeri değiştirmez; ara düzey değişir. Başlangıç veya bitişte dışarıdan eklenen miktarlar bu sıralama özelliğini bozabilir."
    ],
    "topics": [
      "Değişim çarpanı",
      "Geometrik ortalama",
      "Endeks"
    ]
  },
  "quiz": [
    {
      "question": "Yüzde 25 artışın ardından başlangıca hangi düşüş döndürür?",
      "options": [
        "Yüzde 20",
        "Yüzde 25",
        "Yüzde 5"
      ],
      "answer": 0,
      "explanation": "125’in yüzde 20’si 25 puandır. Bu düşüş 125’i başlangıç değerine getirir."
    },
    {
      "question": "İki dönemin ortak çarpanı toplam çarpandan nasıl bulunur?",
      "options": [
        "İki çıkarılarak",
        "Karekök alınarak",
        "İkiye bölünerek"
      ],
      "answer": 1,
      "explanation": "Tekrarlanan iki eşit çarpanın çarpımı toplam büyüme çarpanını vermelidir."
    },
    {
      "question": "İkinci yüzde hangi tabana uygulanır?",
      "options": [
        "100 puana",
        "25 puana",
        "125 puana"
      ],
      "answer": 2,
      "explanation": "Bir dönemin son değeri sonraki dönemin başlangıç değeridir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Değişim çarpanı ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Geometrik ortalama yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gmean.html",
      "title": "SciPy · Geometric mean",
      "note": "Pozitif çarpanların geometrik ortalamasını tanımlar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm",
      "title": "NIST · Measures of Location",
      "note": "Bir veri kümesinin merkezini özetleyen farklı ölçüleri açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
