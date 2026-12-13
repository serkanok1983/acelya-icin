window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birini-disarida-birakma-jackknife"] = {
  "slug": "birini-disarida-birakma-jackknife",
  "title": "Birini Dışarıda Bırakarak Jackknife",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Dört tartımın her birini sırayla çıkar. Hangi tartımı çıkardığında ortalama en fazla yer değiştiriyor, bu değişimleri nasıl ölçeklersin?",
  "hook": "Terazide art arda dört tartım yaptın. Birini yanlış yazmış olabileceğini düşünüyorsun. Hangi kayıt ortalamayı en çok etkiliyor? Her seferinde yalnızca bir tartımı dışarıda bırakıp sonucu aynı cetvele işle.",
  "predict": "Hangi kaydı dışarıda bıraktığında kalan üçünün ortalaması en düşük olacak?",
  "transfer": {
    "prompt": "Üç sahnenin süreleri 2, 2 ve 8 dakika. Her seferinde birini çıkarıp kalanların ortalamasına bakarsan hangi sahnenin etkisi en belirgin olur?",
    "answer": "Üç sahnenin ortalaması dört dakikadır. Kısa sahnelerden birini çıkarınca ortalama beşe yükselir, uzun sahneyi çıkarınca ikiye düşer. Sekiz dakikalık kaydın etkisinin büyük olması, o kaydın hatalı olduğunu göstermez."
  },
  "bigIdea": "Her tartımı sırayla dışarıda bırakınca dört yeni ortalama elde edersin. Bu ortalamaların ne kadar yayıldığı jackknife standart hatasının hesabına girer. Dört ortalama ortak kayıtlar içerdiği için onları bağımsız deneylerin sonuçları gibi kullanamazsın.",
  "story": [
    "Terazide 4, 6, 8 gram ve değiştirilebilir bir son tartım kaydedildi. Dört alt örneğin her birinde farklı bir tartımı dışarıda bırakıyorsun. Bu değerler birbirinden bağımsız dört yeni deney olamaz çünkü her iki alt örneğin iki kaydı ortaktır.",
    "Bir gözlemi çıkarma kuralı her istatistik için eşit derecede iyi çalışmaz. Ortanca gibi sıçrayabilen istatistiklerde küçük bir örneğin davranışı farklıdır. Büyük bir kayıt çıkarılınca tahminin değişmesi kaydı silmek için kendi başına gerekçe oluşturmaz."
  ],
  "core": [
    {
      "heading": "Jackknife",
      "body": "Dört alt ortalamanın kendi ortalamasından kareli farklarını topla. Jackknife varyansı için bu toplamı (n − 1) / n ile çarp. Sonucun karekökü standart hatadır. Ortalama istatistiği için bu ifade sıradan örneklem standart sapmasının √n’ye bölünmesiyle aynı sonucu verir."
    },
    {
      "heading": "Alt tahmin",
      "body": "Son tartım 10 gram olduğunda alt ortalamalar 8, 22/3, 20/3 ve 6 gramdır. Merkez 7 gramdır. Üç bölü dört düzeltmesiyle standart hata √(5/3) ≈ 1,291 gram bulunur. Her kayıt yalnız bir kez çıkarılır. Böylece dört alt liste oluşur."
    },
    {
      "heading": "Etki",
      "body": "En büyük değerin yokluğunda geriye kalan sayıların ortalaması daha düşüktür. Birini çıkarma ölçeklemesi n için (n − 1) / n oranını kullanır. Bir gözlemi çıkarma kuralı her istatistik için eşit derecede iyi çalışmaz."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Dört tartımın her birini sırayla çıkar. Hangi tartımı çıkardığında ortalama en fazla yer değiştiriyor, bu değişimleri nasıl ölçeklersin?",
    "experiments": [
      {
        "title": "İki eşit tartım",
        "predict": "“Son tartım” için 8 g seçildiğinde jackknife standart hatası için hangi değeri beklersin?",
        "do": "“Son tartım” sürgüsünü ilk konuma (8 g) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Dışarıda kalan kart sırasıyla okunduğunda kalanların ortalaması (g) için tabloda şu değerler görülür: 1 → 7,3333 g, 2 → 6,6667 g, 3 → 6 g, 4 → 6 g. Hesabın sonucu 0,9574 g.",
        "explain": "Her kayıt yalnız bir kez çıkarılır. Böylece dört alt liste oluşur. Son tartım 10 gram olduğunda alt ortalamalar 8, 22/3, 20/3 ve 6 gramdır. Merkez 7 gramdır. Üç bölü dört düzeltmesiyle standart hata √(5/3) ≈ 1,291 gram bulunur."
      },
      {
        "title": "Bir gözlemi çıkar",
        "predict": "Son tartım 8 g yerine 14 g olduğunda jackknife standart hatası nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (8 g) oku. Ardından 14 g seçerek aynı göstergeyi karşılaştır.",
        "observe": "Jackknife standart hatası ilk ayarda 0,9574 g, 14 g seçildiğinde 2,1602 g. İki durumda da hesap kuralı aynı.",
        "explain": "Dört alt ortalamanın kendi ortalamasından kareli farklarını topla. Jackknife varyansı için bu toplamı (n − 1) / n ile çarp. Sonucun karekökü standart hatadır. Ortalama istatistiği için bu ifade sıradan örneklem standart sapmasının √n’ye bölünmesiyle aynı sonucu verir."
      },
      {
        "title": "Son kaydın etkisi",
        "predict": "“Son tartım” için 24 g seçildiğinde elde edeceğin jackknife standart hatası hangi varsayıma bağlı kalır?",
        "do": "“Son tartım” sürgüsünde 24 g seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "24 g ayarında jackknife standart hatası 4,5735 g olarak okunur. Başlangıç ayarındaki gösterge 2,1602 g idi.",
        "explain": "Bir gözlemi çıkarma kuralı her istatistik için eşit derecede iyi çalışmaz. Ortanca gibi sıçrayabilen istatistiklerde küçük bir örneğin davranışı farklıdır. Büyük bir kayıt çıkarılınca tahminin değişmesi kaydı silmek için kendi başına gerekçe oluşturmaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Jackknife ve başlangıç değeri",
      "body": "“Son tartım” için 8 g seçildiğinde jackknife standart hatası 0,9574 g. Her kayıt yalnız bir kez çıkarılır. Böylece dört alt liste oluşur."
    },
    {
      "title": "Alt tahmin ve karşılaştırma",
      "body": "Son tartım 10 gram olduğunda alt ortalamalar 8, 22/3, 20/3 ve 6 gramdır. Merkez 7 gramdır. Üç bölü dört düzeltmesiyle standart hata √(5/3) ≈ 1,291 gram bulunur."
    },
    {
      "title": "Etki ve yorum sınırı",
      "body": "Bir gözlemi çıkarma kuralı her istatistik için eşit derecede iyi çalışmaz. Ortanca gibi sıçrayabilen istatistiklerde küçük bir örneğin davranışı farklıdır. Büyük bir kayıt çıkarılınca tahminin değişmesi kaydı silmek için kendi başına gerekçe oluşturmaz."
    }
  ],
  "worked": {
    "title": "Birini Dışarıda Bırakarak Jackknife · hesabı kur",
    "prompt": "Bir gözlemi çıkar. Dört tartımın her birini sırayla çıkar. Hangi tartımı çıkardığında ortalama en fazla yer değiştiriyor, bu değişimleri nasıl ölçeklersin?",
    "steps": [
      "Son tartım 10 gram olduğunda alt ortalamalar 8, 22/3, 20/3 ve 6 gramdır. Merkez 7 gramdır.",
      "Üç bölü dört düzeltmesiyle standart hata √(5/3) ≈ 1,291 gram bulunur."
    ],
    "result": "Her kayıt sırayla çıkarıldığında tahminin nasıl oynadığı, kayıt etkisini ve jackknife standart hatasını görünür kılar."
  },
  "misconceptions": [
    {
      "myth": "Dört alt ortalama dört bağımsız deneydir.",
      "truth": "Her kayıt yalnız bir kez çıkarılır. Böylece dört alt liste oluşur. En büyük değerin yokluğunda geriye kalan sayıların ortalaması daha düşüktür."
    },
    {
      "myth": "Bir kayıt ortalamayı çok etkiliyorsa o ölçüm kesin yanlıştır.",
      "truth": "Bir gözlemi çıkarma kuralı her istatistik için eşit derecede iyi çalışmaz. Ortanca gibi sıçrayabilen istatistiklerde küçük bir örneğin davranışı farklıdır. Büyük bir kayıt çıkarılınca tahminin değişmesi kaydı silmek için kendi başına gerekçe oluşturmaz."
    }
  ],
  "glossary": [
    {
      "term": "Jackknife",
      "definition": "Her seferinde tek bir gözlemi çıkararak tahminin değişimini ölçme."
    },
    {
      "term": "Alt tahmin",
      "definition": "Bir gözlem dışarıda bırakıldığında elde edilen istatistik."
    },
    {
      "term": "Etki",
      "definition": "Bir kaydın tahmini ne yönde ve ne büyüklükte değiştirdiği."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Ortalama yerine en büyük değeri izle. En büyük gözlem hariç hangi kayıt çıkarılırsa çıkarılsın sonuç aynı kalabilir. Ortalama için düzgün çalışan bir yeniden örnekleme kuralını başka bir istatistiğe taşırken bu sıçramaları incelemek gerekir."
    ],
    "topics": [
      "Jackknife",
      "Alt tahmin",
      "Etki"
    ]
  },
  "quiz": [
    {
      "question": "Dört kayıttan tek tek çıkarınca hangi sayıda alt ortalama elde edilir?",
      "options": [
        "On iki",
        "Dört",
        "Üç"
      ],
      "answer": 1,
      "explanation": "Her kayıt yalnız bir kez çıkarılır. Böylece dört alt liste oluşur."
    },
    {
      "question": "En yüksek tartım çıkarılırsa kalan ortalama hangi yöne gider?",
      "options": [
        "Yukarı",
        "Mutlaka sıfıra",
        "Aşağı"
      ],
      "answer": 2,
      "explanation": "En büyük değerin yokluğunda geriye kalan sayıların ortalaması daha düşüktür."
    },
    {
      "question": "Kareli farkların toplamı standart hata için neyle çarpılıp kökü alınır?",
      "options": [
        "Üç bölü dört",
        "Dört bölü üç",
        "Dört"
      ],
      "answer": 0,
      "explanation": "Birini çıkarma ölçeklemesi n için (n − 1) / n oranını kullanır."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Jackknife ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Alt tahmin yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/boot/html/empinf.html",
      "title": "R · Empirical influence values",
      "note": "Bir gözlemi dışarıda bırakarak etki değerlendirmesini açıklar."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/boot/html/boot.html",
      "title": "R · Bootstrap resampling",
      "note": "Yeniden örnekleme ile istatistik dağılımı üretme işlemini tanımlar."
    }
  ],
  "revision": "Aralık 2026"
};
