window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bootstrap-ortalamalarinin-tam-dagilimi"] = {
  "slug": "bootstrap-ortalamalarinin-tam-dagilimi",
  "title": "Bootstrap Ortalamalarının Tam Dağılımı",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Aynı ortalamayı veren kaç farklı çekiliş yapabilirsin? Önce 3’ü seç. Her taşa üç ekleyip aynı kartların yeni ortalamasını oku.",
  "hook": "Aynı ortalamayı veren kaç farklı çekiliş yapabilirsin? Bir torbada 0, 3 ve 6 yazılı üç taş var. Her çekişte taşı geri koyup torbayı karıştırıyorsun. Üç çekişte ortalamayı 3 yapan bütün yolları bulmaya çalış. Taşların sırası değiştiğinde kartın da değiştiğini unutma.",
  "predict": "Üç çekilişin ortalaması hangi değerde en sık toplanır? Her renkten birer taş içeren kartları sayman yeterli mi?",
  "transfer": {
    "prompt": "0, 3 ve 6 yazılı taşlardan üç çekişin ortalaması 1 olabilir mi?",
    "answer": "Toplamın 3 olması yeterli. İki sıfırla bir üç gerekir. Üçün ilk, ikinci veya son çekişte gelmesi üç ayrı kart verir."
  },
  "bigIdea": "Bootstrap, eldeki gözlemlerden geri koyarak yeniden örnekler üretir. Her sıranın eşit şansı varsa bir ortalamanın olasılığı, onu veren sıraların tüm sıralar içindeki payıdır.",
  "story": [
    "Bir kartta mavi, sarı, yeşil taş var. Altına 0 + 3 + 6 yazıp üçe bölüyorsun. Sonuç 3. Taşların yerlerini değiştirince kartın görünüşü değişiyor ama hesap aynı kalıyor. İlk sıraya üç renkten birini koyabilirsin. İkinciye kalan iki renkten birini seçince son renk belli. Böyle altı kart yaptın. Peki aynı sonucu veren bir kart daha var mı?",
    "Sarı taşı üç kez çekersen yine 3 bulursun. Çünkü her çekişten sonra taşı torbaya geri koydun. Bu tek kural hesabın bütününü değiştiriyor. Her çekişte üç olasılık bulunduğundan toplam 27 kartın var. Geri koymadan üç farklı taşı seçseydin yalnız altı sıralama olur, hangi sırayı seçersen seç ortalama 3 çıkardı.",
    "Şimdi taşların birer ölçümü temsil ettiğini düşün. Elindeki kayıtları tekrar tekrar kullanarak bir örneklemden ötekine ortalamanın ne kadar değişebileceğini araştırıyorsun. Bu işleme <strong>bootstrap</strong> denir. Burada örneklem küçük olduğu için olası bütün seçimleri tek tek görebiliyoruz."
  ],
  "core": [
    {
      "heading": "Çekiliş sırası neden önemli?",
      "body": "İlk iki çekilişte mavi ve sarı geldi. Maviyle başlayıp sarıyla sürdürmekle sarıyla başlayıp maviyle sürdürmek aynı toplama ulaşır. Fakat bunlar iki ayrı olaydır. Her bir kartın olasılığı 1/27. Bir ortalamanın olasılığını hesaplarken ona çıkan bütün yolları birleştir.",
      "formula": "P(ortalama = 3) = (6 + 1) / 27 = 7/27",
      "formulaNote": "Üçü de mavi olan yalnız bir kart var. Bu yüzden 3 ortalaması, 0 ortalamasından yedi kat olası."
    },
    {
      "heading": "Ortalamaların dağılımı",
      "body": "Kartları sonuçlarına göre sıralayınca 0’dan 6’ya yedi ayrı yığın oluşur. Yükseklikler soldan sağa 1, 3, 6, 7, 6, 3 ve 1. Her yığından tek bir kart almak en kalabalık yığının payını küçültür. Ortalamaların ne kadar yayıldığını bulmak için her birini kendi sıklığı kadar hesaba katmalısın."
    },
    {
      "heading": "Standart hatayı gözünle tart",
      "body": "Yığınların denge noktası 3. Her kartın değerinden 3 çıkar, farkın karesini al. Yirmi yedi kareyi topla ve 27’ye böl. Böylece ortalamaların varyansını bulursun. Bunun karekökü, ortalama için <strong>bootstrap standart hatası</strong>. Uzak bir kartın etkisinin neden büyüdüğünü görmek için 1 ve 3 birim uzaktaki iki kartın kareli uzaklıklarını karşılaştır.",
      "formula": "√[(2 × 1 × 9 + 2 × 3 × 4 + 2 × 6 × 1) / 27] = √2",
      "formulaNote": "Merkezdeki yedi kartın uzaklığı sıfır. Yine de 27’ye bölerken bu kartları sayıyoruz."
    },
    {
      "heading": "Eşit şans kime ait?",
      "body": "Her kutu üç çekilişi sırayla kaydeder. İlkinde üç, ikincisinde üç, sonuncusunda yine üç seçenek var. Dolayısıyla her sıralı kartın olasılığı 1/27 olur. Yirmi yedi kartı aynı ortalamayı verenlere göre topladığında grupların olasılıkları ise farklılaşır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Ortalaması 2 olan kartlar</strong>",
        "0, 3 ve 6 taşlarından geri koyarak üç kez çek. Ortalama 2 gelme olasılığı nedir?",
        "Ortalama 2 ise üç taşın toplamı 6 olmalı.",
        "0, 0, 6 üçlüsündeki tek 6’yı üç farklı yere koyabilirsin.",
        "0, 3, 3 üçlüsündeki tek 0 için de üç yer var. Başka üçlü 6 toplamını vermiyor.",
        "Altı kartın her biri 1/27 olasılık taşıyor. Aradığın olasılık 6/27 = 2/9."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#cekilis-izleri\">Aynı ortalamaya kaç yol var?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aynı ortalamaya kaç yol var?",
        "id": "deney-cekilis-izleri",
        "predict": "Üç taşın her birine üç eklenirse en kalabalık kart grubunun sayısı değişir mi?",
        "do": "Önce 3’ü seç. Her taşa üç ekleyip aynı kartların yeni ortalamasını oku.",
        "observe": "İşaretli yedi kart yerinde kalır. Ortalamaları 3’ten 6’ya taşınır.",
        "explain": "Kaydırıcı ilk torbadaki ortalamayı seçer. Her değere üç eklemek toplamı dokuz, ortalamayı üç artırır."
      },
      {
        "id": "deney-cakisan-kayitlar",
        "title": "İki ayrı taşta aynı sayı",
        "predict": "İki taşta da 3 yazarsa üç kez 3 çekmenin kaç yolu olur?",
        "do": "Son taşı 3 yap. 0, 3 ve 3 kayıtlarından kurulan ortalamaların en sağdaki yığınına bak.",
        "observe": "Ortalama 3 olan sekiz kart var. Dört yığındaki kart sayıları 1, 6, 12 ve 8. Standart hata yaklaşık 0,8165 birim.",
        "explain": "3 yazan iki taşı renklerinden ayırt edebilirsin. Üç çekilişin her birinde iki seçenek varsa 2 × 2 × 2 = 8 farklı kart aynı ortalamayı verir."
      },
      {
        "id": "deney-dagilimin-merkezine-uzaklik",
        "title": "Dolu yığınların arasındaki boşluk",
        "predict": "Üçüncü taşı 6’dan 9’a çıkarırsan 8 ortalamasını hangi üç taşla elde edebilirsin?",
        "do": "6 ayarında dolu yığınları say. Ardından 9’u seçip çizimde 8’e karşılık gelen yere bak. Sonucu tablodan denetle.",
        "observe": "Üçüncü taş 9 iken ortalama 8’i veren kart yok. En büyük iki farklı ortalama 7 ve 9. Standart hata yaklaşık 1,4142’den 2,1602 birime çıktı.",
        "explain": "Ortalama 8 için toplam 24 gerekir. Üç tane 9 alırsan toplam 27 olur. Birini 3’le değiştirince toplam 21’e iner. Bu iki toplamın arasına düşen bir seçim yok."
      },
      {
        "id": "deney-uzak-ucuncu-gozlem",
        "title": "Bir taş uzaklaşırsa",
        "predict": "Son taşı 15 yapınca en sağdaki yığında kaç kart olması gerekir? O tek yığının standart hataya etkisi ne yönde olur?",
        "do": "9 ve 15 ayarlarında en sağdaki yığının yüksekliğini ve standart hatayı karşılaştır.",
        "observe": "En sağda yine yalnız bir kart var. Standart hata yaklaşık 2,1602 birimden 3,7417 birime çıktı.",
        "explain": "En sağdaki kart için son taşı üç kez seçmen gerekiyor. Olasılık aynı kaldı ama kartın değeri dağılımın merkezinden daha da uzaklaştı. Son taşı içeren öteki kartlar da yer değiştirdi."
      }
    ]
  },
  "wow": [
    {
      "title": "Torbadaki hiçbir taşta yazmayan sayı",
      "body": "0, 0 ve 3 çekersen ortalama 1 olur. Taşlar arasında 1 yok. Yeniden örnekleme sırasında yalnız gördüğün değerleri çekersin ama bunların ortalaması yeni bir değer olabilir."
    },
    {
      "title": "Sütunlar aynı, yayılım farklı",
      "body": "Her taşı iki katına çıkar. Ortalamalar da iki katına çıkar. Yığınların yükseklikleri aynı kaldığı hâlde aralarındaki sayısal uzaklıklar ikiye katlandığından standart hata da iki katına çıkar."
    },
    {
      "title": "Kartların ayna eşleri",
      "body": "Her kartta 0 ile 6’nın yerini değiştir, 3’e dokunma. Ortalaması 1 olan her kartın karşısında ortalaması 5 olan bir kart bulursun. Dağılımın iki yarısının birbirine uyması bu eşleştirmeden geliyor."
    }
  ],
  "worked": {
    "title": "Sarı kartı unutma",
    "prompt": "0, 3 ve 6 taşlarından ortalaması 3 olan kaç kart oluşur?",
    "steps": [
      "Üç taşın toplamı 3 × 3 = 9 olmalı.",
      "Üç farklı taş 3 × 2 × 1 = 6 sırada çekilebilir.",
      "Tek rengin yettiği 3, 3, 3 kartını da ekle."
    ],
    "result": "Yedi sıra buldun. 0 veya 6 taşını iki kez kullanarak 9’a ulaşamazsın. Olasılık 7/27 olur."
  },
  "misconceptions": [
    {
      "myth": "Yedi olası ortalamanın her birinin şansı eşit.",
      "truth": "Eşit şanslı olanlar sıralı çekilişler. Aynı ortalamayı veren kartların sayısı yığından yığına değişir."
    },
    {
      "myth": "Bütün kartları saydıysam ilk örneğimin evreni iyi temsil ettiğini kanıtladım.",
      "truth": "Sayım elindeki üç kayda dayanır. Hiç kaydetmediğin bir ölçümü geri koyarak seçemezsin. Başlangıçtaki temsil sorununu daha çok kart yazmak çözmez."
    }
  ],
  "glossary": [
    {
      "term": "Bootstrap",
      "definition": "Gözlenen kayıtlardan yerine koyarak yeni örnekler oluşturma yöntemi."
    },
    {
      "term": "Sıralı çekiliş",
      "definition": "Seçimlerin sırasının ayrı bir yol olarak sayıldığı sonuç."
    },
    {
      "term": "Bootstrap standart hatası",
      "definition": "Yeniden örneklem istatistiğinin dağılımındaki standart sapma."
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
      "On kayıtla aynı işlemi yapsan on milyar sıralı seçim oluşurdu. Hepsini listelemek yerine rastgele çok sayıda örneklem kurup standart hatayı kestirebilirsin. Tekrar sayısını artırmak bu benzetimin dalgalanmasını azaltır. Zaman içinde ilişkili ölçümleri tek tek çekmek ise peş peşe gelmelerinden kaynaklanan bilgiyi kaybettirebilir."
    ],
    "topics": [
      "Bootstrap",
      "Sıralı çekiliş",
      "Bootstrap standart hatası"
    ]
  },
  "quiz": [
    {
      "question": "Yalnız üç farklı taşın seçildiği sıraları saysaydın hangi kart eksik kalırdı?",
      "options": [
        "3, 3, 3",
        "6, 0, 3",
        "0, 3, 6"
      ],
      "answer": 0,
      "explanation": "Geri koyma tek bir taşın üç çekişte de gelmesine olanak tanır."
    },
    {
      "question": "Taşlarda 0, 3, 6 yazıyor. Hangi ortalamaya ulaşmak daha olası?",
      "options": [
        "0 ortalamasına",
        "3 ortalamasına",
        "6 ortalamasına"
      ],
      "answer": 1,
      "explanation": "3 için yedi farklı kart var. İki uçtaki sonuçların her birine yalnız bir kartla ulaşabiliyorsun."
    },
    {
      "question": "Bütün taşların değerini ikiye katlarsan ortalamanın standart hatası nasıl değişir?",
      "options": [
        "Sabit kalır",
        "Dört katına çıkar",
        "İki katına çıkar"
      ],
      "answer": 2,
      "explanation": "Ortalamaların merkeze uzaklıkları iki katına, kareleri dört katına çıkar. Karekök alınca çarpan 2 olur."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Torbadaki kayıtların nereden geldiğinin sonucu nasıl etkilediğini incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Dağılımın yayılımından belirsizlik aralığına nasıl geçildiğini araştır."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/boot/html/boot.html",
      "title": "R · Bootstrap resampling",
      "note": "Yeniden örnekleme ile istatistik dağılımı üretme işlemini tanımlar."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/ecdf.html",
      "title": "R · Empirical Cumulative Distribution Function",
      "note": "Görgül dağılımın basamaklarını ve eşit değerlerin sayımını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "0, 3, 6": {
      "at": 500,
      "question": "On dördüncü karttaki üç sarı taşın ortalaması kaç? Üç farklı rengi taşıyan bir kart da o yığına girer mi?",
      "description": "(3 + 3 + 3) / 3 = 3. Mavi, sarı ve yeşil taşların toplamı da 9. İki kart aynı yığına gidiyor."
    },
    "0, 6, 12": {
      "at": 500,
      "question": "Üç sarı taşın olduğu kartın ortalaması 6. Sarı taş kullanmadan aynı ortalamayı kurabilir misin?",
      "description": "Üç sarı taşın toplamı 18. Yalnız 0 ve 12 seçersen toplamın 12’nin katı olması gerekir. En az bir sarı taş kullanmalısın."
    }
  },
  "reading": {
    "question": "Aynı ortalamayı veren kaç farklı çekiliş yapabilirsin?",
    "intro": "Bir torbada 0, 3 ve 6 yazılı üç taş var. Her çekişte taşı geri koyup torbayı karıştırıyorsun. Üç çekişte ortalamayı 3 yapan bütün yolları bulmaya çalış. Taşların sırası değiştiğinde kartın da değiştiğini unutma.",
    "lens": "Ortadaki yığına giden kartların renklerine bak. Üç taş aynı renkteyken de bu yığına katılabilen kartı bul.",
    "practice": "Kartlardaki yolları say",
    "takeaway": "Bootstrap, eldeki gözlemlerden geri koyarak yeniden örnekler üretir. Her sıranın eşit şansı varsa bir ortalamanın olasılığı, onu veren sıraların tüm sıralar içindeki payıdır."
  }
};
