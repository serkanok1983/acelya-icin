window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["populasyon-genetigi"] = {
  "predict": "İki sarı alanın toplamı başlangıçta %32. Seçtiğin yolun sonunda bu toplam başlangıca göre daha küçük mü, daha büyük mü, yoksa aynı mı olacak?",
  "transfer": {
    "prompt": "Bir adada 50 birey var. İncelenen gen her bireyde iki kopya ve 100 kopyanın 30’u A. Sayımdan kaç bireyin A taşıdığını kesin olarak bulabilir misin?",
    "answer": "En az 15 bireyde ikişer A, en çok 30 bireyde birer A olabilir. Aradaki dağılımları ayırmak için AA veya Aa sayısını da bilmeliyim. A sıklığının %30 olduğunu söyleyebilirim."
  },
  "slug": "populasyon-genetigi",
  "title": "Popülasyon Genetiği: Gen Havuzunun Matematiği",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 50,
  "tagline": "Sekiz bireyde on altı gen kopyasını yeniden eşleştir. Bir alelin sıklığı sabitken onu taşıyan birey sayısının nasıl değişebildiğini gör.",
  "hook": "Sekiz A kopyası kaç bireyde bulunabilir? Sekiz kartın her birinde iki yuva var. Elinde sekiz A ve sekiz a taşı tutuyorsun. Önce aynı harfleri yan yana koy. Şimdi her A’yı bir a ile eşleştir. Tek bir taş eklemeden A taşıyan birey sayısını değiştirdin. Peki aynı eşleşmeleri şansa bıraksan ne beklerdin?",
  "bigIdea": "Bir genin farklı biçimlerine <strong>alel</strong> denir. A ve a iki alel olsun. Her bireyde bu genden iki kopya varsa AA, Aa ve aa olmak üzere üç farklı çift görülebilir. Bireyin o gen bakımından taşıdığı çift onun <strong>genotipini</strong> verir.",
  "story": [
    "Sekiz kartın dördüne ikişer A, kalanına ikişer a koydun. Her A taşıyan kartta iki A var. Bir arkadaşın dört kartı sayıp “Grubun yarısında A var” diyor. Sen sekiz taşı sayıp “Kopyaların yarısı A” diyorsun. İki cümledeki yarımın aynı şeyi anlatıp anlatmadığını sınayabilirsin.",
    "AA yazan bir kartla aa yazan bir kartı seç. Aralarında birer taş değiştirince ikisi de Aa oldu. Şimdi beş kartta A var ama sayı hâlâ sekiz A. Her kartta birer A olana kadar devam edersen bireylerin tamamı A taşırken bütün kopyaların yalnız yarısı A kalır.",
    "Kareye geri dön. Onun kenarları, elindeki on altı taş tükenirken değişen bir torbayı göstermiyor. Her seçimde aynı olasılıkları koruyan iki bağımsız kaynağı gösteriyor. Kartlarda tam olarak ne gördüğünle bu modelde ne beklediğin farklı soruları yanıtlıyor."
  ],
  "core": [
    {
      "heading": "Paydada kim var?",
      "body": "Dört AA, sıfır Aa ve dört aa saydığında sekiz birey ve on altı kopya görürsün. Bir AA iki A verir, bir Aa yalnız bir A verir. A sıklığını bulurken paya sekiz A, paydaya on altı kopya yaz. Sonuç 0,5.",
      "more": "Genotipleri sayarken her kart tek oy verir. AA sıklığı 4/8, Aa sıklığı 0/8 ve aa sıklığı 4/8. Üçü birlikte 1 eder.",
      "further": "A’nın sıklığına p, a’nın sıklığına q diyelim. Bu modelde iki seçenek bulunduğu için p + q = 1.",
      "formula": "p = (2 × AA sayısı + Aa sayısı) / (2 × birey sayısı)",
      "formulaNote": "Bir kopyanın sayımdaki ağırlığı, harfin büyük ya da küçük yazılmasına bağlı değildir.",
      "advancedFormula": true
    },
    {
      "heading": "İki sarı alan neden birlikte sayılır?",
      "body": "Karede iki bağımsız seçimin her birinde A gelme olasılığı p olsun. Önce A, sonra a olasılığı p × q. Önce a, sonra A olasılığı q × p. Bu iki durum aynı genotipi verir. Birlikte görülme payları 2pq olur.",
      "more": "A’nın payı 0,2 ise ötekinin payı 0,8. İkisini yer değiştirince çarpım aynı kaldığından sarı alan yine %32 eder. İki köşedeki kareler ise büyüklüklerini değiş tokuş eder.",
      "further": "Rastgele eşleşmede iki kaynaktaki alel sıklıkları aynıysa bu oranları beklersin. Kuşaklar boyunca sıklığın da sabit kalması için seçilim, göç, mutasyon ve sonlu sayıda bireyden kaynaklanan rastgele dalgalanma gibi etkileri dışarıda bırakırız.",
      "formula": "p² + 2pq + q² = 1",
      "formulaNote": "Sırayla AA, Aa ve aa genotiplerinin Hardy–Weinberg modelindeki beklenen payları.",
      "advancedFormula": true
    },
    {
      "heading": "Beklenti ile sayımın farkı",
      "body": "Kenarlar eşitken sarı alan yarım karedir. Bu, bağımsız seçimlerle oluşturulan sekiz birey için ortalama dört Aa beklediğini anlatır. Her küçük grupta tam dört Aa sayman gerekmez. Tek bir sayım modelin bütün varsayımlarını sınayamaz.",
      "more": "Kartlarda kopya sayısını ayrıca sabitliyorsun. Bir karttan ötekine taş verirken geriye kalan seçenekler değişir. Karenin verdiği beklentiyi bir karşılaştırma noktası olarak kullan.",
      "further": "Küçük gruplarda kuşaktan kuşağa aktarılan kopyaların payı salt rastlantıyla da değişebilir. Buna genetik sürüklenme denir. Kart takasında ise aynı bireyler arasında taş değiştirdiğin için yeni bir kuşak kurmuyorsun.",
      "advancedFormula": false
    },
    {
      "heading": "İki grubu birleştirince",
      "body": "Eşit büyüklükte iki grupta A sıklığı 0,2 ve 0,8 olsun. Her grupta bağımsız eşleşme varsa ikisinde de %32 Aa beklersin. Sayımları birleştirince beklenen ortalama yine %32. Bütün bireyler baştan beri tek havuzda eşleşseydi %50 beklerdin.",
      "more": "Aradaki 18 yüzde puanlık farkı açıklamak için seçilim varsaymak zorunda kalmadın. Kimlerin kimlerle eşleşebildiğine ilişkin bilgi, karşılaştırdığın beklentiyi değiştirdi.",
      "further": "Bu örnek Wahlund etkisini gösterir. Bir gen konumunda gözlenen sıklıklar, özellikle insanlar hakkında keskin ve değişmez grup sınırları çizmeye yetmez.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Bir tabloyu okurken önce neyi sabit tuttuğunu yaz. Ardından saydığın birimi belirt.",
    "experiments": [
      {
        "title": "İki uç, tek pay",
        "id": "deney-ford-un-guveleri-ve-akraba-evliligi",
        "predict": "A’nın payı %20’den %80’e çıkarsa Aa payı kaç olur?",
        "do": "Animasyonda ilk yolu seç. Başta, ortada ve sonda sarı çubuğu başlangıç çizgisiyle karşılaştır.",
        "observe": "Başta ve sonda sarı çubuk aynı yerde. Arada ulaştığı en büyük payı oku.",
        "explain": "p ile q yer değiştirince çarpımları korunur. Toplamları sabitken birbirlerine eşit olduklarında çarpımları en büyüktür."
      },
      {
        "title": "Kopya ve birey",
        "id": "deney-heterozigotluk-saati",
        "predict": "İlk takas A taşıyan kartların sayısını iki katına çıkarır mı?",
        "do": "Sekiz A ile başla. Takas sayısını sıfırdan bire getir. En az bir A gördüğün kartları say.",
        "observe": "Üç AA ve iki Aa var. Beş birey A taşıyor. Bu kartlardaki toplam A sayısı hâlâ sekiz.",
        "explain": "İki kopya aynı kartta durduğunda iki kez sayılan şey aleldir. Kartı bir kez sayarsın."
      },
      {
        "title": "Tek ve çift",
        "id": "deney-cekinik-mi-baskin-mi-ve-orak-hucre",
        "predict": "Dört A kopyasıyla bir tek Aa kartı kurabilir misin?",
        "do": "Dört A seçeneğini işaretle. Mümkün olan bütün takas sayılarına git ve Aa sayılarını yaz.",
        "observe": "Her takas bir AA ile bir aa yerine iki Aa bırakıyor. Aa sayısı ikişer artıyor.",
        "explain": "AA çiftlerine ayrılan A sayısı daima çifttir. Dört A’dan bir çift sayı çıkarınca kalan yine çifttir."
      },
      {
        "title": "İki grup, iki beklenti",
        "id": "deney-cizilen-sinirlar-degismeyen-kisi",
        "predict": "İki eşit grubun A sıklıklarını ortalayıp tek kare çizdiğinde neyi varsaymış olursun?",
        "do": "İlk yolun iki ucunda gördüğün Aa yüzdelerini ortala. Ortadaki karede okuduğun yüzdeyle karşılaştır.",
        "observe": "İki uç ortalama %32 veriyor. Ortadaki kare %50 gösteriyor. Bireyler aynıyken hesap değişti.",
        "explain": "Birleştirilmiş kare, ayrı gruplardaki bireylerin de rastgele eşleşebileceği ortak bir havuzu temsil eder."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı pay, iki uç",
      "body": "Kopyaların yarısı A iken Aa kartlarının sayısı sıfır da olabilir, sekiz de. Her iki dizilişte de A sayısı sekizdir."
    },
    {
      "title": "Yarım kare sınırı",
      "body": "Bağımsız ve aynı olasılıklı iki seçimde farklı harflerin gelme olasılığı en çok yarımdır. Kartları elle dizince bu sınırı aşabilirsin."
    },
    {
      "title": "Seçim değişince",
      "body": "Bir grubun içine hangi bireyleri aldığın, hesapladığın sıklığı değiştirebilir. Bunu görmek için tek bir bireyin genotipinin değişmesi gerekmez."
    }
  ],
  "worked": {
    "title": "Dört A varken üç Aa mümkün mü?",
    "prompt": "Sekiz karttaki on altı kopyanın dördü A. Karede üç Aa bekleniyor. Aynı kartlarla üç Aa elde etmeyi denediğinde seni ne durduruyor?",
    "steps": [
      "Dört A ve on iki a var. Karenin kenarlarında p = 4/16 = 0,25 ve q = 0,75 al.",
      "İki sarı parçanın toplamı 2 × 0,25 × 0,75 = 0,375. Sekizle çarpınca bağımsız seçimlerde ortalama üç Aa beklersin.",
      "Üç Aa kartı kursan üç A harcarsın. Son A’yı bir AA kartına koymak için ikinci bir A gerekirdi.",
      "Geriye kalan tek A da bir a ile eşleşir. Dört A sabitken Aa sayısı yalnızca 0, 2 ya da 4 olabilir."
    ],
    "result": "Kartlarda tam dört A olmasını şart koştun. Karede ise her seçimde A gelme olasılığı dörtte bir. Bu olasılık sekiz bireyde kaç A bulunacağını sabitlemez."
  },
  "misconceptions": [
    {
      "myth": "Büyük harfle gösterilen alel daha yaygındır.",
      "truth": "Harf bir etikettir. Bir alelin ne kadar yaygın olduğunu kopyaları sayarak öğrenirsin."
    },
    {
      "myth": "A’nın payı %50 ise bireylerin yarısı Aa’dır.",
      "truth": "Bu, bağımsız ve eşit olasılıklı iki seçim için beklenen orandır. Gerçek sayımı ayrıca yapmalısın."
    },
    {
      "myth": "Beklentiden her sapma seçilim gösterir.",
      "truth": "Örneklem dalgalanması ve grupların nasıl bir araya geldiği de sayımı değiştirebilir."
    }
  ],
  "glossary": [
    {
      "term": "Popülasyon",
      "definition": "Belirli bir yer ve zamanda incelenen aynı türe ait bireyler topluluğu."
    },
    {
      "term": "Alel",
      "definition": "Bir genin alternatif biçimlerinden biri."
    },
    {
      "term": "Genotip",
      "definition": "Bireyin incelenen konumda taşıdığı alellerin bileşimi."
    },
    {
      "term": "Homozigot",
      "definition": "Bir konumda iki aynı aleli taşıyan birey."
    },
    {
      "term": "Heterozigot",
      "definition": "Bir konumda iki farklı aleli taşıyan birey."
    },
    {
      "term": "Sürüklenme",
      "definition": "Sonlu bir popülasyonda alel sıklığının kuşaklar arasında şansa bağlı değişimi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Olasılık dersinde yerine koyarak ve koymadan çekilişleri karşılaştır. Bir torbada dört A ve on iki a varsa ilk A’yı ayırdıktan sonra kalan on beş taşın yalnız üçü A’dır. Bağımsızlık varsayımının nerede bozulduğunu böyle görebilirsin.",
      "Popülasyon genetiğinde aynı ayrımı zaman boyunca izlersin. Wright–Fisher modelinde bir kuşakta gözlediğin pay bir sonraki kuşağın seçim olasılığını belirler. Her yeni örnekleme sıklığı bir kez daha değiştirebilir."
    ],
    "topics": [
      "Wright–Fisher ve Moran modelleri",
      "Difüzyon yaklaşımı ve Kimura formülleri",
      "Koalesan kuramı",
      "F istatistikleri ve popülasyon yapısı",
      "Nötr kuram ve moleküler saat",
      "Mutasyon–seçilim dengesi ve genetik yük"
    ]
  },
  "quiz": [
    {
      "question": "İki AA, dört Aa, iki aa olan sekiz bireyde A sıklığı nedir?",
      "options": [
        "4/16",
        "8/16",
        "6/8"
      ],
      "answer": 1,
      "explanation": "İki AA dört, dört Aa dört A getirir. Paydada sekiz bireyin on altı kopyası vardır."
    },
    {
      "question": "A’nın payı 0,8’den 0,2’ye inince bağımsız eşleşmede hangi beklenti korunur?",
      "options": [
        "AA sıklığı",
        "aa sıklığı",
        "Aa sıklığı"
      ],
      "answer": 2,
      "explanation": "İki sarı parçanın toplamı her iki durumda da 2 × 0,8 × 0,2 = 0,32 eder."
    },
    {
      "question": "Tam dört A kopyasıyla hangisi kurulabilir?",
      "options": [
        "Bir AA ve iki Aa",
        "Üç Aa ve hiç AA",
        "İki AA ve bir Aa"
      ],
      "answer": 0,
      "explanation": "Bir AA iki, iki Aa toplam iki A gerektirir. Öteki seçenekler üç ve beş A ister."
    }
  ],
  "next": [
    {
      "href": "genetik-caprazlama.html",
      "title": "Genetik Çaprazlama: Mendel Oranları, Ki-Kare ve Bağlı Genler",
      "why": "Tek bir ebeveyn çiftinde olası genotipleri sayıp popülasyon beklentisiyle karşılaştır."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Kuşaklar boyunca üreme başarısındaki farkın etkisini izle."
    },
    {
      "href": "rastgele-yuruyus.html",
      "title": "Rastgele Yürüyüş: √N Yasası, Difüzyon ve Geri Dönüş",
      "why": "Birçok rastgele küçük değişimin ne kadar farklı sonuçlara ulaşabildiğini araştır."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Gözlenen sayılarla beklenenler arasındaki farkı örneklem büyüklüğüyle birlikte değerlendir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax Biology 2e · Population Evolution",
      "url": "https://openstax.org/books/biology-2e/pages/19-1-population-evolution",
      "note": "Alel sıklığı, gen havuzu ve Hardy–Weinberg beklentisinin kapsamı."
    },
    {
      "title": "Wikipedia: Hardy–Weinberg principle",
      "url": "https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle",
      "note": "Yule, Punnett ve Hardy, Weinberg 1908, 1943'te Stern; Ford 1971 kaplan güvesi sayımı ve χ² = 0,83."
    },
    {
      "title": "Wikipedia: Modern synthesis (20th century)",
      "url": "https://en.wikipedia.org/wiki/Modern_synthesis_(20th_century)",
      "note": "Fisher 1918 ve 1930, Haldane'nin 1920'lerdeki makaleleri, Wright 1932, Huxley 1942."
    },
    {
      "title": "Wikipedia: Neutral theory of molecular evolution",
      "url": "https://en.wikipedia.org/wiki/Neutral_theory_of_molecular_evolution",
      "note": "Kimura 1968, King ve Jukes 1969; kuramın seçilimle ilişkisi."
    },
    {
      "title": "NHGRI Talking Glossary: Race",
      "url": "https://www.genome.gov/genetics-glossary/Race",
      "note": "Irk bir toplumsal yapı olarak; kendi beyanına dayalı gruplar içindeki çeşitlilik gruplar arasındakinden fazla."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "0,2’den 0,8’e": {
      "at": 500,
      "question": "Sarı parçaların her biri turkuaz kareyle aynı büyüklükte. Aa çubuğu neden AA’nın iki katı?",
      "description": "A ve a eşit payda. Her sarı parça %25. İki farklı sırayla oluşan Aa birlikte %50 ediyor."
    },
    "0,2’den 0,5’e": {
      "at": 500,
      "question": "Sarı parçaların uzun kenarı kısalırken toplam alan nasıl büyüdü?",
      "description": "Kısa kenar 0,2’den 0,35’e uzarken uzun kenar 0,8’den 0,65’e indi. İki alanın toplamı %32’den %45,5’e çıktı."
    }
  },
  "reading": {
    "question": "Sekiz A kopyası kaç bireyde bulunabilir?",
    "intro": "Sekiz kartın her birinde iki yuva var. Elinde sekiz A ve sekiz a taşı tutuyorsun. Önce aynı harfleri yan yana koy. Şimdi her A’yı bir a ile eşleştir. Tek bir taş eklemeden A taşıyan birey sayısını değiştirdin. Peki aynı eşleşmeleri şansa bıraksan ne beklerdin?",
    "lens": "Karenin üst ve sol kenarından bağımsız birer harf geldiğini düşün. Sarı parçaların biri A ile a’yı, öteki a ile A’yı buluşturuyor. Kenarlar değişirken ikisinin toplamını izle.",
    "practice": "Kopyaları sabit tutup eşleri değiştir",
    "takeaway": "Alel sıklığını bulmak için gen kopyalarını, genotip sıklığını bulmak için bireyleri sayarsın. Aynı alel sıklığı birden çok dağılımla bağdaşır. Hardy–Weinberg modeli, kopyalar bağımsız olarak bir araya geldiğinde hangi oranları bekleyeceğini söyler."
  }
};
