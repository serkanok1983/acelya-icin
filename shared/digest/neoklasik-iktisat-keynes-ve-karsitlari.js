window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["neoklasik-iktisat-keynes-ve-karsitlari"] = {
  "predict": "İlk yirmi birim başkasına gelir olunca bir sonraki harcama kaç birim olacak?",
  "transfer": {
    "prompt": "Bir kentte bütün aileler aynı ay tasarruflarını artırmak için harcamalarını kısıyor. Keynes’in toplam talep yaklaşımında kentteki toplam tasarrufun da mutlaka artmasını bekler misin?",
    "answer": "Bir ailenin harcaması başka birinin gelirine dönüşür. Diğer harcama kalemleri açığı kapatmazsa satışlar ve gelirler düşebilir. Bu düşüş, ailelerin daha çok biriktirme çabasının toplam tasarrufa yansımasını sınırlayabilir."
  },
  "slug": "neoklasik-iktisat-keynes-ve-karsitlari",
  "title": "Neoklasik İktisat, Keynes ve Karşıtları",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 50,
  "tagline": "Fiyat, toplam harcama, dağınık bilgi ve kurumlar hangi sorulara yanıt verir? Yedi iktisadi yaklaşımı ve basit bir çarpanı incele.",
  "hook": "Kasabanın terzisine bir iş için 20 birim ödüyorsun. Terzi bunun bir kısmıyla bakkaldan alışveriş yapıyor. Bakkal da aynı oranda harcarsa bu para kaç el değiştirir ve toplam harcama nereye yaklaşır?",
  "bigIdea": "Bir iktisadi açıklama hangi büyüklüğü sabit tuttuğuna, bilgi ve kurumları nasıl ele aldığına ve hangi zaman aralığını incelediğine göre değişir.",
  "story": [
    "Carl Menger 1871 tarihli İktisadın İlkeleri’nde bir malın ek biriminin karşılayabildiği ihtiyacın önemine baktı. Marshall 1890 tarihli İktisadın İlkeleri’nde arz ve talebi belirli bir piyasa ve zaman aralığı içinde ilişkilendirdi. Avusturya geleneğinin sonraki temsilcilerinden Hayek, 1945’te fiyatların farklı kişilerde bulunan yerel bilgiyi nasıl taşıyabildiğini tartıştı.",
    "Keynes Genel Teori’de (1936) harcama, yatırım ve istihdamın birlikte nasıl belirlendiğini araştırdı. Friedman’ın 1968’de yayımlanan Para Politikasının Rolü yazısı, beklenti ayarlaması ve para politikasının uzun dönem sınırları hakkındadır. Veblen ile Commons, tüketim ve değişimde alışkanlıkların, statünün, hakların ve işleyen kuralların rolünü ayrı yollarla ele aldı."
  ],
  "core": [
    {
      "heading": "Marshall ve kısmi denge",
      "body": "Bir malın fiyat ve miktarını incelemek için bazı diğer koşullar geçici olarak sabit tutulabilir. Kıtlık belirli bir girdinin arzını düşürebilir. Aynı piyasadaki talep ve arz tepkisi, kısa ve uzun dönemde farklı olabilir."
    },
    {
      "heading": "Menger ve marjinal değer",
      "body": "Bir ek birimin önemi, kişinin o birimle karşılayabileceği ihtiyaca bağlıdır. Temel ihtiyacı karşılamış biri ek birimi daha az öncelikli bir işe ayırabilir. Başka koşullar veya kullanıcılar için sıra değişebilir."
    },
    {
      "heading": "Keynes ve toplam talep",
      "body": "Üretim kapasitesi boş kaldığında harcama ve gelir karşılıklı olarak birbirini etkileyebilir. Bir üreticinin yeni harcaması başkasının gelirine dönüşür. O gelirden harcanan bölüm, basit çarpan modelinde yeni bir harcama turu açar."
    },
    {
      "heading": "Hayek ve dağınık bilgi",
      "body": "Fiyat değişimi, bütün ayrıntıları tek bir kişi bilmese de yerel kıtlık bilgisinin bir bölümünü taşıyabilir. Bir ara malın fiyatı arttığında alıcı bunu azaltmayı veya başka bir girdi seçmeyi düşünebilir. Her alıcı ilk şokun kaynağını bilmeyebilir."
    },
    {
      "heading": "Friedman ve beklentiler",
      "body": "Beklentiler yeni koşullara uyum sağladığında para politikasının istihdam üzerindeki kısa ve uzun dönem etkileri ayrışabilir. Nominal hareketlerin ilk anda nasıl algılandığı ve sonraki dönemde ücret, fiyat ve beklentilere nasıl yansıdığı önemlidir."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Birinci ve ikinci tur",
        "predict": "20 birim ilk harcama, yüzde 60 yeniden harcama payıyla ikinci turda ne üretir?",
        "do": "Basit harcama çarpanında 20 birim ve yüzde 60 seç. İkinci tur ile toplam değişimi karşılaştır.",
        "observe": "İkinci tur 12 birim. Bütün turların toplamı 50 birim.",
        "explain": "İkinci tur ilk harcamanın 0,6 katıdır. Toplam ise sonraki turları da içerir."
      },
      {
        "title": "Yeniden harcama kalmazsa",
        "predict": "İlk harcama 20 birimken yeniden harcama sıfıra düşerse toplam değişim ne olur?",
        "do": "Yeniden harcama payını yüzde 0 yap ve ilk yatırımı 20’de bırak.",
        "observe": "İkinci tur 0, çarpan 1 ve toplam değişim 20 olur.",
        "explain": "Modelde yeni harcama turu olmadan yalnız ilk değişim kalır."
      },
      {
        "title": "Fiyatın taşıdığı bilgi",
        "predict": "Bir fiyat artışı, ilk kıtlığın nerede başladığını gösterir mi?",
        "do": "Argüman haritasında Hayek ve dağınık bilgi savını seç. İtiraz ve olası yanıtı aç.",
        "observe": "Kıtlık sinyali ile bütün üretim koşullarının kaydı ayrı şeylerdir.",
        "explain": "Fiyat koordinasyonu incelenirken fiyat dışında kalan değişkenler de önemlidir."
      }
    ]
  },
  "wow": [
    {
      "title": "Çarpan bir toplamdır",
      "body": "Yeniden harcama payı birden küçük olduğunda sonraki turlar küçülür. Toplam değişim ilk turun üzerinde kalabilir."
    },
    {
      "title": "Fiyat ve bilgi",
      "body": "Bir göreli fiyat değişimi, alıcının bilmediği başka bir yerdeki kıtlığa uyum vermesine yarayabilir."
    },
    {
      "title": "Aynı fiyat, ayrı işlem",
      "body": "İade hakkı ve teslim yükümlülüğü değiştiğinde aynı fiyat iki farklı ekonomik ilişkiyi ifade eder."
    }
  ],
  "worked": {
    "title": "20 birimlik ilk yatırım",
    "prompt": "Sabit fiyatlı modelde ilk değişim 20 birim ve marjinal yeniden harcama yüzde 60 ise toplam gelir ne kadar değişir?",
    "steps": [
      "Birinci turun ardından 20 × 0,6 = 12 birim gelir yeniden harcanır.",
      "Geometrik toplamın çarpanı 1 ÷ (1 − 0,6) = 2,5’tir.",
      "İlk 20 birimi 2,5 ile çarp."
    ],
    "result": "İlk 20 birimin 12’si yeniden harcanır, onun da 7,2’si yeni gelire dönüşür. Dizi 20/(1 − 0,60) = 50 birime yaklaşır. Her turda aynı oranın yeniden harcanması ve fiyatların sabit kalması sonucun hesap koşullarıdır."
  },
  "misconceptions": [
    {
      "myth": "Çarpan her ekonomide aynı sayıdır.",
      "truth": "Basit modelde bile yeniden harcama payıyla değişir. Gerçek ekonomide kurumlar ve tepki kanalları farklılaşır."
    },
    {
      "myth": "Bir piyasa fiyatı bütün toplumsal etkilerin kaydıdır.",
      "truth": "Fiyat kimi kıtlıkları aktarır. Piyasa dışında kalan etkiler için başka gözlemler gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Kısmi denge",
      "definition": "Bir piyasayı diğer koşulların bir bölümünü sabit varsayarak inceleme."
    },
    {
      "term": "Marjinal değer",
      "definition": "Bir ek birimle elde edilebilecek kullanımın ya da yararın önemi."
    },
    {
      "term": "Çarpan",
      "definition": "Modelde toplam gelir değişiminin ilk harcama değişimine oranı."
    },
    {
      "term": "Dağınık bilgi",
      "definition": "Farklı kişilerin yerel deneyim ve koşullarına bağlı olarak dağılan bilgi."
    },
    {
      "term": "İşleyen kural",
      "definition": "Commons’ta işlemlerde izin, hak ve yükümlülükleri belirleyen kurumsal düzenleme."
    }
  ],
  "bridge": {
    "body": [
      "Makro iktisat dersinde çarpanı daha fazla varsayımla yeniden incele. Mikro iktisat dersinde hangi sınırda kısmi dengenin geçerli olduğunu ve bir fiyatın nasıl oluştuğunu karşılaştır."
    ],
    "topics": [
      "Piyasa",
      "Toplam talep",
      "Kurum"
    ]
  },
  "quiz": [
    {
      "question": "İlk yatırım 20, yeniden harcama payı yüzde 50 ise toplam model sonucu kaç birim?",
      "options": [
        "20 birim",
        "30 birim",
        "40 birim"
      ],
      "answer": 2,
      "explanation": "Çarpan 1 ÷ (1 − 0,5) = 2’dir. 20 birimin iki katı 40’tır."
    },
    {
      "question": "İki mağaza aynı fiyatla konuşup farklı iade koşulları koyuyor. Hangi ek düzey öne çıkar?",
      "options": [
        "İşleyen kurallar",
        "Takvim başlığı",
        "Yalnız iş bölümü"
      ],
      "answer": 0,
      "explanation": "İşlem fiyatın yanında değiştirilen hak ve sorumluluklarla oluşur."
    },
    {
      "question": "Friedman kartında kısa ve uzun dönemi ne ayırır?",
      "options": [
        "Malın adı",
        "Beklentilerin ayarlanması",
        "Saatin birimi"
      ],
      "answer": 1,
      "explanation": "Beklentiler ve nominal sözleşmeler ayarlandığında başlangıçtaki tepki aynı biçimde sürmeyebilir."
    }
  ],
  "next": [
    {
      "href": "makro-ekonomi-ve-para-politikalari.html",
      "title": "Makro Ekonomi: Çarpanlar, Para ve Büyüme Modelleri",
      "why": "Basit çarpan ile para ve büyüme modellerinin koşullarını incele"
    },
    {
      "href": "klasik-iktisat.html",
      "title": "Klasik İktisat: Üretim, Ticaret ve Bölüşüm",
      "why": "Klasik bölüşüm ve ticaret sorularını tarihsel olarak karşılaştır"
    }
  ],
  "sources": [
    {
      "title": "Alfred Marshall, İktisadın İlkeleri",
      "url": "https://www.econlib.org/library/Marshall/marP.html",
      "note": "Piyasa dengesi ve zaman aralığı."
    },
    {
      "title": "John Maynard Keynes, Genel Teori (1936)",
      "url": "https://bcub.ro/lib2life/The%20general%20theory_Keynes%20John_London_1936.pdf",
      "note": "Bükreş Merkez Üniversite Kütüphanesi. X. bölüm ve çarpan."
    },
    {
      "title": "F. A. Hayek, The Use of Knowledge in Society (1945)",
      "url": "https://www.aeaweb.org/aer/top20/35.4.519-530.pdf",
      "note": "Fiyat ve dağınık bilgi."
    },
    {
      "title": "Milton Friedman, The Role of Monetary Policy (1968)",
      "url": "https://www.aeaweb.org/aer/top20/58.1.1-17.pdf",
      "note": "Beklenti ve uzun dönem sınırları."
    },
    {
      "title": "John R. Commons, Institutional Economics (1931)",
      "url": "https://cooperative-individualism.org/commons-john_institutional-economics-1931.htm",
      "note": "İşlemler ve işleyen kurallar."
    }
  ],
  "revision": "Aralık 2026"
};
