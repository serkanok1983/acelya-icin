window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birini-disarida-birakma-jackknife"] = {
  "slug": "birini-disarida-birakma-jackknife",
  "title": "Birini Dışarıda Bırakarak Jackknife",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Ortalamanın en çok hangi tartıma bağlı olduğunu nasıl anlarsın? Dördüncü kaydı dışarıda bırak. Değerini 15’ten 21 grama yükselt.",
  "hook": "Ortalamanın en çok hangi tartıma bağlı olduğunu nasıl anlarsın? Dört paketi tarttın. Birinin etiketi silinmiş. Eksik olanın hangi paket olduğu sonucu ne kadar değiştirir? Her paketi bir kez kenara alıp kalanları yeniden tartmak yerine sayıları kullan.",
  "predict": "Hangi kaydı dışarıda bıraktığında kalan üçünün ortalaması en düşük olacak?",
  "transfer": {
    "prompt": "Bir tartım tam ortalamaya eşitse o tartımı kaldırmak ortalamayı değiştirir mi?",
    "answer": "Hayır. Dört tartımın toplamı 4m iken m çıkınca 3m kalır. Üç tartıma bölünce yine m elde ederim."
  },
  "bigIdea": "Jackknife yönteminde her seferinde tek bir gözlemi dışarıda bırakıp tahmini yeniden hesaplarsın. Sonuçları karşılaştırırken başlangıçtaki veri grubunu her turda geri kur.",
  "story": [
    "Terazide 4, 6, 8 gram ve değiştirilebilir bir son tartım kaydedildi. Dört alt örneğin her birinde farklı bir tartımı dışarıda bırakıyorsun. Bu değerler birbirinden bağımsız dört yeni deney olamaz çünkü her iki alt örneğin iki kaydı ortaktır.",
    "Bir gözlemi çıkarma kuralı her istatistik için eşit derecede iyi çalışmaz. Ortanca gibi sıçrayabilen istatistiklerde küçük bir örneğin davranışı farklıdır. Büyük bir kayıt çıkarılınca tahminin değişmesi kaydı silmek için kendi başına gerekçe oluşturmaz.",
    "Bir fotoğrafçı rüzgârın şiddetini dört çekimde sallanan bir dalın ucundan ölçmüştü. Son karede dal ötekilerden çok daha uzaktaydı. O kareyi atınca sonuç değişiyordu. Peki o anda kuvvetli bir rüzgâr esmiş olamaz mıydı? Sayının etkisiyle karenin güvenilirliğini ayrı ayrı araştırdık."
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
    },
    {
      "heading": "Kaydın etkisi ve yönü",
      "body": "Dört tartımın ortalaması m olsun. Bir tartımın değeri x ise o tartım çıkarıldığında geriye 4m − x toplamı kalır. Üçe bölüp ilk ortalamayı çıkarırsan değişim (m − x)/3 olur. Büyük bir değer çıkarıldığında ortalama aşağı kayar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Birini Dışarıda Bırakarak Jackknife · hesabı kur</strong>",
        "Bir gözlemi çıkar. Dört tartımın her birini sırayla çıkar. Hangi tartımı çıkardığında ortalama en fazla yer değiştiriyor, bu değişimleri nasıl ölçeklersin?",
        "Son tartım 10 gram olduğunda alt ortalamalar 8, 22/3, 20/3 ve 6 gramdır. Merkez 7 gramdır.",
        "Üç bölü dört düzeltmesiyle standart hata √(5/3) ≈ 1,291 gram bulunur.",
        "Her kayıt sırayla çıkarıldığında tahminin nasıl oynadığı, kayıt etkisini ve jackknife standart hatasını görünür kılar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#bos-tarti\">Bir ağırlığı kaldır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Bir ağırlığı kaldır",
        "id": "deney-bos-tarti",
        "predict": "Dördüncü tartım büyürken onu dışarıda bıraktığın ortalama da büyür mü?",
        "do": "Dördüncü kaydı dışarıda bırak. Değerini 15’ten 21 grama yükselt.",
        "observe": "Seçili nokta 6 gramda durur. Sarı çizgi 8,25’ten 9,75 grama gider.",
        "explain": "Sarı çizgi dört tartımın ortalaması. Noktalar üstten alta birinci, ikinci, üçüncü ve dördüncü kayıt yokken bulduğun değerlerdir."
      },
      {
        "title": "İki eşit tartım",
        "predict": "“Son tartım” için 8 g seçildiğinde jackknife standart hatası için hangi değeri beklersin?",
        "do": "“Son tartım” sürgüsünü ilk konuma (8 g) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Dışarıda kalan kart sırasıyla okunduğunda kalanların ortalaması (g) için tabloda şu değerler görülür: 1 → 7,3333 g, 2 → 6,6667 g, 3 → 6 g, 4 → 6 g. Hesabın sonucu 0,9574 g.",
        "explain": "Her kayıt yalnız bir kez çıkarılır. Böylece dört alt liste oluşur. Son tartım 10 gram olduğunda alt ortalamalar 8, 22/3, 20/3 ve 6 gramdır. Merkez 7 gramdır. Üç bölü dört düzeltmesiyle standart hata √(5/3) ≈ 1,291 gram bulunur.",
        "id": "deney-iki-esit-tartim"
      },
      {
        "title": "Bir gözlemi çıkar",
        "predict": "Son tartım 8 g yerine 14 g olduğunda jackknife standart hatası nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (8 g) oku. Ardından 14 g seçerek aynı göstergeyi karşılaştır.",
        "observe": "Jackknife standart hatası ilk ayarda 0,9574 g, 14 g seçildiğinde 2,1602 g. İki durumda da hesap kuralı aynı.",
        "explain": "Dört alt ortalamanın kendi ortalamasından kareli farklarını topla. Jackknife varyansı için bu toplamı (n − 1) / n ile çarp. Sonucun karekökü standart hatadır. Ortalama istatistiği için bu ifade sıradan örneklem standart sapmasının √n’ye bölünmesiyle aynı sonucu verir.",
        "id": "deney-bir-gozlemi-cikar"
      },
      {
        "title": "Son kaydın etkisi",
        "predict": "“Son tartım” için 24 g seçildiğinde elde edeceğin jackknife standart hatası hangi varsayıma bağlı kalır?",
        "do": "“Son tartım” sürgüsünde 24 g seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "24 g ayarında jackknife standart hatası 4,5735 g olarak okunur. Başlangıç ayarındaki gösterge 2,1602 g idi.",
        "explain": "Bir gözlemi çıkarma kuralı her istatistik için eşit derecede iyi çalışmaz. Ortanca gibi sıçrayabilen istatistiklerde küçük bir örneğin davranışı farklıdır. Büyük bir kayıt çıkarılınca tahminin değişmesi kaydı silmek için kendi başına gerekçe oluşturmaz.",
        "id": "deney-son-kaydin-etkisi"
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
    "title": "Son paketi kaldırınca",
    "prompt": "3, 6, 9 ve 15 gramlık dört pakette sonuncuyu kaldırınca ortalama kaç gram düşer?",
    "steps": [
      "Toplam 33 gram, ortalama 33/4 = 8,25 gram.",
      "15 gramı çıkar. Kalan toplam 18 gram.",
      "Üç paketin ortalaması 18/3 = 6 gram."
    ],
    "result": "Değişim 6 − 8,25 = −2,25 gramdır. Diğer üç paketi tek tek kaldırdığında daha küçük bir kayma görürsün."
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
      "question": "En etkili tartım mutlaka yanlış mı ölçülmüştür?",
      "options": [
        "Evet, en büyük değişim hatayı kanıtlar",
        "Yalnız etkisine bakarak bilemeyiz",
        "Evet, kaydı silmek yeterlidir"
      ],
      "answer": 1,
      "explanation": "Gerçekten ağır bir paket de ortalamayı fazla etkileyebilir. Ölçüm kaydını ayrıca denetlemek gerekir."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Ortalamanın en çok hangi tartıma bağlı olduğunu nasıl anlarsın?",
    "intro": "Dört paketi tarttın. Birinin etiketi silinmiş. Eksik olanın hangi paket olduğu sonucu ne kadar değiştirir? Her paketi bir kez kenara alıp kalanları yeniden tartmak yerine sayıları kullan.",
    "lens": "Boş iskemledeki değeri oku. Dört işaretin hangisi sarı çizgiden en uzağa gidiyor?",
    "practice": "Bir tartımın etkisini ölç",
    "takeaway": "Jackknife yönteminde her seferinde tek bir gözlemi dışarıda bırakıp tahmini yeniden hesaplarsın. Sonuçları karşılaştırırken başlangıçtaki veri grubunu her turda geri kur."
  },
  "moments": {
    "12 birim": {
      "at": 970,
      "question": "Son tartım çıkınca sarı çizginin ne kadar soluna geldin?",
      "description": "Dört tartımın ortalaması 7,5 gram. 12 gramı çıkarınca 6 grama, yani 1,5 gram sola geldin."
    },
    "18 birim": {
      "at": 970,
      "question": "18 gramı çıkarmak neden kalanların ortalamasını yine 6 yapıyor?",
      "description": "Kalan tartımlar 4, 6 ve 8 gram. Dört tartımın birlikte verdiği ortalama ise bu kez 9 gram."
    }
  }
};
