window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hasarli-metinde-tamamlama"] = {
  "slug": "hasarli-metinde-tamamlama",
  "predict": "Malın adını hangi işarete veya belgeye dayanarak okuyabileceğini düşünüyorsun?",
  "transfer": {
    "prompt": "Yırtılmış bir bilette “Anka…” okunuyor. Düzenleyen şirketin Ankara’ya sefer yaptığını biliyorsun. Kent adını yayımlarken nerede durur, nerede bir öneride bulunursun?",
    "answer": "Görülen dört harfi olduğu gibi aktarır, kalan bölümü açıkça işaretlerim. Örneğin “Anka[ra]” yazıp köşeli ayraçtaki bölümün belirsiz bir tamamlama önerisi olduğunu belirtirim. Sefer listesi bu okuma ihtimalini güçlendirir, kayıp harfleri görünür kılmaz."
  },
  "title": "Hasarlı Metinde Editörün Tamamlaması",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kenarından yırtılmış bir hesap pusulasını aktarıyorsun. Bir yırtığın içindeki sözcüğü tahmin edebildiğinde baskıda hangi harfleri gerçekten görmüş sayılırsın?",
  "hook": "Bir yırtığın içindeki sözcüğü tahmin edebildiğinde baskıda hangi harfleri gerçekten görmüş sayılırsın?",
  "bigIdea": "Boşluğun yeri belirlenebilir. Korunan parçalardan çuvalların içindeki ürünün adı okunamaz. “Arpa” editörün ekidir. Soru işareti önerinin belirsizliğini görünür kılar.",
  "story": [
    "Kenarından yırtılmış bir hesap pusulasını aktarıyorsun. Cümlenin ritmi sana bir isim düşündürüyor. Karşılaştırabileceğin başka bir pusula da var. Metin tamamlandıkça akıcı okunuyor fakat kâğıt üzerindeki harflerle editörün önerisi ayrı işaretlenmezse bir tahmin kolayca belgeye dönüşebilir.",
    "“İki çuval [yırtık] ambara girdi.” “İki çuval [arpa?] ambara girdi.” Aynı tarihli teslim listesinde arpa geçerse öneri güçlenir. O listede başka bir sevkiyat anlatılmış olma ihtimali sürer. Bu derste köşeli ayraç editör müdahalesini gösterir. Bir yayında aynı işaret başka bir anlam taşıyabileceği için önce yayının işaret anahtarına bakılır."
  ],
  "core": [
    {
      "heading": "Lakuna",
      "body": "Hasar ya da kayıp nedeniyle metinde oluşan boşluk. Yırtığın solunda miktar, sağında varış yeri okunuyor. İçeriğin adı kayıptır. Boşluğun yeri belirlenebilir. Korunan parçalardan çuvalların içindeki ürünün adı okunamaz."
    },
    {
      "heading": "Tamamlama",
      "body": "Kaynakta okunamayan bölüme editörün gerekçeyle önerdiği metin. “Arpa” editörün ekidir. Soru işareti önerinin belirsizliğini görünür kılar. Aynı tarihli teslim listesinde arpa geçerse öneri güçlenir. O listede başka bir sevkiyat anlatılmış olma ihtimali sürer."
    },
    {
      "heading": "İşaret anahtarı",
      "body": "Bir yayının kullandığı özel ayraç ve simgelerin açıklaması. Komşu defterdeki ürün adı bu satırın görünür harfleri arasında bulunmaz. Bu derste köşeli ayraç editör müdahalesini gösterir. Bir yayında aynı işaret başka bir anlam taşıyabileceği için önce yayının işaret anahtarına bakılır."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Korunan iz · ilk okuma",
        "predict": "Bir yırtığın içindeki sözcüğü tahmin edebildiğinde baskıda hangi harfleri gerçekten görmüş sayılırsın?",
        "do": "“Korunan iz” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Yırtığın solunda miktar, sağında varış yeri okunuyor. İçeriğin adı kayıptır.",
        "explain": "Boşluğun yeri belirlenebilir. Korunan parçalardan çuvalların içindeki ürünün adı okunamaz."
      },
      {
        "title": "Editörün önerisi · karşılaştırma",
        "predict": "“Editörün önerisi” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Yırtığın solunda miktar, sağında varış yeri okunuyor. İçeriğin adı kayıptır.",
        "do": "“Editörün önerisi” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "“Arpa” editörün ekidir. Soru işareti önerinin belirsizliğini görünür kılar.",
        "explain": "Aynı tarihli teslim listesinde arpa geçerse öneri güçlenir. O listede başka bir sevkiyat anlatılmış olma ihtimali sürer."
      },
      {
        "title": "İşaret anahtarı · sınır",
        "predict": "Çuval sayısını bildirirken arpa okuması kadar tereddüt göstermek gerekir mi?",
        "do": "İki aktarımda da köşeli ayraç dışında kalan miktarı ve içeriği bildiren kısmı ayır.",
        "observe": "İki çuval ifadesi her iki aktarımda okunur. Tahmin işareti yalnız çuvalın içeriğine ilişkindir.",
        "explain": "Bu derste köşeli ayraç editör müdahalesini gösterir. Bir yayında aynı işaret başka bir anlam taşıyabileceği için önce yayının işaret anahtarına bakılır."
      }
    ]
  },
  "wow": [
    {
      "title": "Korunan iz",
      "body": "Yırtığın solunda miktar, sağında varış yeri okunuyor. İçeriğin adı kayıptır. Boşluğun yeri belirlenebilir. Korunan parçalardan çuvalların içindeki ürünün adı okunamaz."
    },
    {
      "title": "Editörün önerisi",
      "body": "“Arpa” editörün ekidir. Soru işareti önerinin belirsizliğini görünür kılar. Aynı tarihli teslim listesinde arpa geçerse öneri güçlenir. O listede başka bir sevkiyat anlatılmış olma ihtimali sürer."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Bu derste köşeli ayraç editör müdahalesini gösterir. Bir yayında aynı işaret başka bir anlam taşıyabileceği için önce yayının işaret anahtarına bakılır."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte lakuna",
    "prompt": "“Üç top [  ] satın alındı” satırına komşu defterden “bez” öneriliyor. Okunmuş metin ile öneriyi nasıl ayırırsın?",
    "steps": [
      "Kaynakta “üç top” ile satın alma fiili korunmuştur.",
      "Komşu defterdeki ürün adı bu satırın görünür harfleri arasında bulunmaz."
    ],
    "result": "“Bez”i gerekçesini ve belirsizliğini söyleyerek editör tamamlaması olarak yaz."
  },
  "misconceptions": [
    {
      "myth": "Önerilen harfleri görülen harfler gibi basmak.",
      "truth": "Boşluğun yeri belirlenebilir. Korunan parçalardan çuvalların içindeki ürünün adı okunamaz. “Bez”i gerekçesini ve belirsizliğini söyleyerek editör tamamlaması olarak yaz."
    },
    {
      "myth": "Malın adını kesinleştirmeden belgeyi tümüyle değersiz saymak.",
      "truth": "Aynı tarihli teslim listesinde arpa geçerse öneri güçlenir. O listede başka bir sevkiyat anlatılmış olma ihtimali sürer. Bu derste köşeli ayraç editör müdahalesini gösterir. Bir yayında aynı işaret başka bir anlam taşıyabileceği için önce yayının işaret anahtarına bakılır."
    }
  ],
  "glossary": [
    {
      "term": "Lakuna",
      "definition": "Hasar ya da kayıp nedeniyle metinde oluşan boşluk."
    },
    {
      "term": "Tamamlama",
      "definition": "Kaynakta okunamayan bölüme editörün gerekçeyle önerdiği metin."
    },
    {
      "term": "İşaret anahtarı",
      "definition": "Bir yayının kullandığı özel ayraç ve simgelerin açıklaması."
    },
    {
      "term": "Tanık",
      "definition": "Bir metnin belirli bir yerdeki okumasını koruyan yazılı kaynak."
    },
    {
      "term": "Editör",
      "definition": "Yayıma hazırladığı metin için seçimini ve bu seçimin dayanağını açıklayan kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Lakuna",
      "Tamamlama",
      "İşaret anahtarı"
    ],
    "body": [
      "“Hasarlı Metinde Editörün Tamamlaması” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: “Üç top [  ] satın alındı” satırına komşu defterden “bez” öneriliyor. Okunmuş metin ile öneriyi nasıl ayırırsın? Komşu defterdeki ürün adı bu satırın görünür harfleri arasında bulunmaz. Bu derste köşeli ayraç editör müdahalesini gösterir. Bir yayında aynı işaret başka bir anlam taşıyabileceği için önce yayının işaret anahtarına bakılır."
    ]
  },
  "quiz": [
    {
      "question": "“Korunan iz” ile “Editörün önerisi” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Önerilen harfleri görülen harfler gibi basmak",
        "“Arpa” editörün ekidir. Soru işareti önerinin belirsizliğini görünür kılar.",
        "Malın adını kesinleştirmeden belgeyi tümüyle değersiz saymak"
      ],
      "answer": 1,
      "explanation": "Aynı tarihli teslim listesinde arpa geçerse öneri güçlenir. O listede başka bir sevkiyat anlatılmış olma ihtimali sürer."
    },
    {
      "question": "Hasar ya da kayıp nedeniyle metinde oluşan boşluk Bu tanım hangi terime ait?",
      "options": [
        "Tamamlama",
        "İşaret anahtarı",
        "Lakuna"
      ],
      "answer": 2,
      "explanation": "Lakuna bu örnekte şöyle izlenebilir: Yırtığın solunda miktar, sağında varış yeri okunuyor. İçeriğin adı kayıptır."
    },
    {
      "question": "“Üç top [  ] satın alındı” satırına komşu defterden “bez” öneriliyor. Okunmuş metin ile öneriyi nasıl ayırırsın?",
      "options": [
        "“Bez”i gerekçesini ve belirsizliğini söyleyerek editör tamamlaması olarak yaz.",
        "Malın adını kesinleştirmeden belgeyi tümüyle değersiz saymak.",
        "Önerilen harfleri görülen harfler gibi basmak."
      ],
      "answer": 0,
      "explanation": "Kaynakta “üç top” ile satın alma fiili korunmuştur. Komşu defterdeki ürün adı bu satırın görünür harfleri arasında bulunmaz."
    }
  ],
  "next": [
    {
      "href": "siir-cozumleme.html",
      "title": "Şiir Çözümleme",
      "why": "Metindeki bir tercihin sözcük ve dize sınırına etkisini incele."
    },
    {
      "href": "akademik-yazma-ve-kaynak-kullanimi.html",
      "title": "Akademik Yazma",
      "why": "Bir editör kararını hangi kaynağa dayandırdığını belirt."
    }
  ],
  "sources": [
    {
      "title": "TEI P5 · Okunamayan boşluğun gösterimi",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-gap.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Okunamayan boşluğun gösterimi."
    },
    {
      "title": "TEI P5 · Editörün eklediği metin",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-supplied.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Editörün eklediği metin."
    }
  ],
  "revision": "Aralık 2026"
};
