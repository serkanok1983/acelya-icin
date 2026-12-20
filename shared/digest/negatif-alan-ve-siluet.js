window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["negatif-alan-ve-siluet"] = {
  "predict": "Orta şerit bir parçanın enine ulaştığında iki dış kenarda kaçar birim yer kalmış olacak?",
  "transfer": {
    "prompt": "Bir afişte iki siyah şekli de beşer birim sağa kaydırdın. Ortadaki beyaz harf nasıl değişir?",
    "answer": "İki sınır aynı yönde aynı miktarda ilerlediği için harfin genişliği korunur. Harfin merkezi sağa kayar ve dıştaki sağ boşluk daralır."
  },
  "slug": "negatif-alan-ve-siluet",
  "title": "Negatif alan ve siluet",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Çizmediğin vazonun biçimini nasıl değiştirirsin? İki iç kenarı uzaklaştır. Sonra renkleri tersine çevirip aynı kesitten tekrar ölç.",
  "hook": "Çizmediğin vazonun biçimini nasıl değiştirirsin? İki koyu kâğıt parçasını masaya koydun. Aralarında açık renk bir vazo belirdi. Vazonun boynunu kalınlaştırmak için makasa ihtiyacın var mı?",
  "bigIdea": "Bir kenar aynı anda iki biçimin sınırı olabilir. Ortadaki açıklığı büyütürken iki yan parçanın genişliğini korursan dış paylar küçülür.",
  "story": [
    "Bir tiyatro afişine sahneye açılan bir geçit çizmen isteniyor. Masanda aynı boyda iki lacivert kâğıt var. Bunları iki yana koyup gözlerini kıs. Önce iki kanat görebilirsin. Şimdi yalnızca aradaki aydınlık şeride odaklan. Şeridin sağ sınırını kalemle izlesen hangi kanadın kenarından geçersin?",
    "Kâğıtları dışa doğru kaydırırken gözünü afişin kenarına çevir. Ortaya ışık doluyor gibi görünse de zeminin açık renkli bölümüne tek bir santimetrekare eklemedin. İçeride kazandığın genişliği, dışarıda bıraktığın paylardan aldın. Bunu kanıtlamak için şeridin ve iki kanadın aynı yükseklikte olduğu bir sıradan yatay ölçü al.",
    "Şimdi afişin ortasındaki bölgeyi başlı başına bir kapı olarak düşün. Kanatlar yerinden oynamadı, ama çizgiyi kime ait saydığın değişti. Bu küçük dikkat değişikliğini bir arkadaşına da denet. Ona kapı gördüğünü söylemeden önce ilk fark ettiği biçimi tarif etmesini iste."
  ],
  "core": [
    {
      "heading": "Boşluğun sınırını çiz",
      "body": "Biçimler arasındaki veya çevresindeki alanı, kendi sınırı olan bir şekil gibi ele aldığında negatif alanı incelersin. Sınırı görünür kılmak için şeridi ayrıca boyamak gerekmez. Soldaki parçanın sağ kenarıyla sağdakinin sol kenarı yeter."
    },
    {
      "heading": "Silueti kaymadan ayır",
      "body": "Bir parçanın içindeki dokuyu silsen geriye kalan dış biçim onun siluetidir. Parçayı ötele, sonra eski yerine geri getir. Dış çizgi ilk izinin üzerine oturuyorsa konum değişmiş, siluet korunmuştur."
    },
    {
      "heading": "Afişi bir satırdan oku",
      "body": "Parçaların hizasında soldan sağa beş uzunluk say. Dış pay, parça, açıklık, parça ve ikinci dış pay. İki parçanın toplam eni 120, afişinki 300 birim. Dolayısıyla üç açık bölüm aralarında 180 birimi paylaşır.",
      "formula": "Sol pay + açıklık + sağ pay = 180",
      "formulaNote": "Orta şeridin yüksekliği 96 birim kaldığı için burada enin dört katına çıkması alanı da dört katına çıkarır."
    },
    {
      "heading": "Bakışla ölçüyü ayır",
      "body": "Vazoyu görmeyi bırakıp yanlardaki kâğıtları birer şekil olarak okumayı dene. Gözün hangi bölümü öne alırsa alsın cetvelin iki ucunu aynı kenarlara koyarsan aynı genişliği ölçersin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Başlığa yer aç</strong>",
        "Genişliği 300 birim olan afişte her iki kanat 60’ar birim. Ortadaki başlık için 90 birim yer istiyorsun. Solda 55 birim pay kalmalı. Sağ pay ne olur?",
        "İki kanat için 120 birim ayır. Geriye 180 birim açık alan genişliği kalır.",
        "Başlık için 90 birimi ortaya ver. İki dış payın toplamı artık 90 birim.",
        "Sol payı 55 birime sabitle. Sağda 90 − 55 = 35 birim kalır.",
        "Başlık sığar. Orta şeridin sol sınırı 115, sağ sınırı 205 birimdedir. Şeridin merkezi afişin merkezinden 10 birim sağa kayar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#vazo-araligi\">Boşlukta bir vazo</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Boşlukta bir vazo",
        "id": "deney-vazo-araligi",
        "predict": "Renkler yer değiştirdiğinde vazonun boyun genişliğinin aynı kaldığını nasıl gösterirsin?",
        "do": "İki iç kenarı uzaklaştır. Sonra renkleri tersine çevirip aynı kesitten tekrar ölç.",
        "observe": "40 birimi seçtiğinde iki görünümde de merkezin her iki yanında 20 birim kalır.",
        "explain": "İç kenarların konumunu değiştirmek açıklığı etkiler. Renkleri tersine çevirmek hangi bölümü önde gördüğünü etkileyebilir."
      },
      {
        "title": "Dar açıklık",
        "predict": "Dar açıklığa bir kanadın eninin ne kadarı sığar?",
        "do": "“Dar açıklık” seçiliyken bir kanadın enini gözünle üçe böl. Bir dilimi ortaya taşıdığını düşün.",
        "observe": "20 birimlik dilim açık şeride tam sığar. Tek kanat bu dilimlerden üçünü içerir.",
        "explain": "Tek bir parçayı ölçü olarak seçtiğinde görüntüyü büyütsen bile üçte bir ilişkisi korunur.",
        "id": "deney-dar-aciklik-ilk-okuma"
      },
      {
        "title": "Geniş açıklık",
        "predict": "Geniş açıklığa aynı kâğıttan bir tane daha sığar mı?",
        "do": "“Geniş açıklık” görünümünde yeni kanadı ortala. İki yanında kalacak aralıkları hesapla.",
        "observe": "80 birimden 60 çıkınca 20 kalır. Ortalarsan iki yanda 10’ar birim görünür.",
        "explain": "Dar açıklığın tamamını bu kez iki ince açıklığa paylaştırmış olursun.",
        "id": "deney-genis-aciklik-karsilastirma"
      },
      {
        "title": "İç kenar",
        "predict": "Ortadaki artışın ne kadarı soldan geldi?",
        "do": "“Yan yana” görünümünde yalnız sol dış kenara bak. Kılavuzlu animasyonun ilk ve son karelerini karşılaştır.",
        "observe": "Sol pay 80’den 50’ye düştü. Sağ pay da 30 birim azaldı.",
        "explain": "İki kanadın birlikte hareketi ortayı 60 birim açar. Yalnız birini aynı kadar kaydırsan 30 birim kazanırdın.",
        "id": "deney-ic-kenar-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir harfin içindeki oda",
      "body": "Kâğıttan bir O kes. İçte kalan ovali ayrı bir parça gibi tarif et. Harfin dış çizgisine hiç dokunmadan yalnız bu ovali küçültürsen harf daha kalın görünür."
    },
    {
      "title": "Aynı aralık, farklı alan",
      "body": "Üstte 20 birimlik aralık bırakıp kanatların alt uçlarını aç. Altta aralık 80’e çıkarsa ortada bir yamuk oluşur. Tek bir sıranın ölçüsü artık bütün boşluğu tarif etmez."
    },
    {
      "title": "Bir geçidin ölçeği",
      "body": "Ortaya minicik bir insan silueti yerleştir. Aynı iki parça birden yüksek duvarları çağrıştırabilir. Cetvelin değeri sabit kaldığı hâlde okurun ölçek duygusu değişir."
    }
  ],
  "worked": {
    "title": "İki yandan açılan boyun",
    "prompt": "Vazonun boynu 24 birim. Sağ ve sol kenarları merkezden altışar birim uzaklaştırırsan yeni açıklık kaç olur?",
    "steps": [
      "İlk durumda merkezin iki yanında 12’şer birim var.",
      "Her yarıya altı birim ekle. Yeni yarı genişlik 18 birim.",
      "İki payı topla. Boyun genişliği 36 birime çıktı."
    ],
    "result": "İki kenar ters yönlere gittiği için açıklık 12 birim arttı. İkisini aynı yöne taşısaydın açıklık korunurdu."
  },
  "misconceptions": [
    {
      "myth": "Açıklık büyürse toplam açık alan da büyür.",
      "truth": "Afişin sınırları sabitken iki parça üst üste gelmeden ve dışarı taşmadan yer değiştirirse açık alanın dağılımı değişir. Toplamı korunur."
    },
    {
      "myth": "Negatif alanın açık renk olması gerekir.",
      "truth": "Beyaz iki kâğıdı siyah zemine koy. Aralarında kalan karanlık şerit de aynı sınır ilişkisini kurar."
    }
  ],
  "glossary": [
    {
      "term": "Negatif alan",
      "definition": "Bir biçimin çevresinde veya biçimler arasında kalan, kendine özgü bir sınır oluşturan alan."
    },
    {
      "term": "Siluet",
      "definition": "Bir nesnenin iç ayrıntılardan arınmış dış biçimi."
    },
    {
      "term": "İç kenar",
      "definition": "Komşu iki parça arasındaki boşluğa bakan sınır."
    },
    {
      "term": "Biçimsel çözümleme",
      "definition": "Görsel bir düzeni sınır, ton, aralık ve yerleşim gibi özellikleri üzerinden inceleme."
    },
    {
      "term": "Görsel kanıt",
      "definition": "Bir yorumu sınamak için yapıtta gösterilebilen biçim veya ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Negatif alan",
      "Siluet",
      "İç kenar"
    ],
    "body": [
      "Şekil ve zemin algısını sınamak için aynı açıklığı iki afişte koru. Birinde kanatları, ötekinde aradaki şeridi belirginleştiren başlıklar seç. Her okurun ilk gördüğü biçimi kaydet. Başlığı ve geometrik aralığı ayrı ayrı değiştirmek yorumun hangi ipucuna duyarlı olduğunu gösterir."
    ]
  },
  "quiz": [
    {
      "question": "Boyun genişliğini hangi iki nokta belirler?",
      "options": [
        "En dıştaki iki köşe",
        "Aynı yükseklikte iki iç kenar",
        "Kâğıdın üst ve alt ucu"
      ],
      "answer": 1,
      "explanation": "Yatay bir kesitte iç kenarlar arasındaki uzaklık o kesitin açıklığıdır."
    },
    {
      "question": "İki lacivert kanat arasında kalan biçime ne ad verilir?",
      "options": [
        "Siluet",
        "İç kenar",
        "Negatif alan"
      ],
      "answer": 2,
      "explanation": "Kanatlar arasındaki şerit, kenarların tanımladığı negatif alandır."
    },
    {
      "question": "Bir kolajda iki pencere pervazı 30 birim aralıkla duruyor. Her biri dışa doğru 5 birim kayarsa açıklık ne olur?",
      "options": [
        "Aralık 40 birime çıkar. Pervazların kendi enleri sabit kalır.",
        "Açık alan dört kat genişlediğinde her koyu parça da dört kat büyür.",
        "Şeridi genişletmek için parçaların enini artırmak gerekir."
      ],
      "answer": 0,
      "explanation": "Sol kenarın sola kaymasıyla açıklığa 5 birim eklenir. Sağ kenarın sağa kayması da açıklığa 5 birim ekler."
    }
  ],
  "next": [
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Bir görsel öğenin yerleştirilmesinin bütün kompozisyona etkisini incele."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri",
      "why": "Çizimdeki sınır ve tekrarları geometrik bir yöntemle yeniden kur."
    }
  ],
  "sources": [
    {
      "title": "National Gallery of Art · Biçim",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-shape",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 500,
      "question": "Bir üçüncü parçayı buraya koysan kaç birimi açık şeridin dışına taşar?",
      "description": "Ortadaki şerit 50 birim genişliğinde. Lacivert parçalardan her birinin eni 60 birim."
    },
    "Kılavuzları göster": {
      "at": 800,
      "question": "İki dış paydan eksilen genişliği toplarsan orta şeritteki artışı bulabilir misin?",
      "description": "Ortadaki taralı alanın eni 68, iki dış payın her biri 56 birim. Başlangıçta dış paylar 80’er birimdi."
    }
  },
  "reading": {
    "question": "Çizmediğin vazonun biçimini nasıl değiştirirsin?",
    "intro": "İki koyu kâğıt parçasını masaya koydun. Aralarında açık renk bir vazo belirdi. Vazonun boynunu kalınlaştırmak için makasa ihtiyacın var mı?",
    "lens": "Orta şeridi iki iç kenardan ölç. Parçalar uzaklaşırken dış paylarda kaybolan genişliği bul.",
    "practice": "Boşluğun iki kenarını izle",
    "takeaway": "Bir kenar aynı anda iki biçimin sınırı olabilir. Ortadaki açıklığı büyütürken iki yan parçanın genişliğini korursan dış paylar küçülür."
  }
};
