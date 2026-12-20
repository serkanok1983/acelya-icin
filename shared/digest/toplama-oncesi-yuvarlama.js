window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["toplama-oncesi-yuvarlama"] = {
  "predict": "Beş levhanın her birini 1,2 diye yazdığında toplam 6,0 oluyor. Ölçtüğün sayıları yalnız en sonda yuvarlarsan aradaki fark kaç onda bir olur?",
  "transfer": {
    "prompt": "1,21 ve 1,29 birimlik iki levhayı tek tek onda bire yuvarlamakla sonda yuvarlamak aynı sonucu verir mi?",
    "answer": "İlkinde 1,2 + 1,3 = 2,5 bulurum. Tam toplam da 2,50’dir. Yuvarlamayla birinden eksilen yüzde bir diğerine eklendi."
  },
  "slug": "toplama-oncesi-yuvarlama",
  "title": "Toplamadan Önce mi Sonra mı Yuvarlamalı?",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir levhada görünmeyen fark on levhada ne kadar büyür? Beş levhayla başla. Uzunluğu 1,24’ten 1,26’ya çıkarıp farkın işaretini izle.",
  "hook": "Bir levhada görünmeyen fark on levhada ne kadar büyür? Defterine uzunlukları yalnız bir ondalık basamakla yazıyorsun. Her levha aynı kalıptan çıktığı için her satırda aynı rakamı siliyorsun. Bu küçük farklar kendiliğinden birbirini götürür mü?",
  "bigIdea": "Yuvarlama her işlemde küçük bir fark yaratabilir. Bu farklar aynı yöndeyse birikir. Hesap boyunca eldeki basamakları koruyup gereken yuvarlamayı sonda yapmak birikimi önler.",
  "story": [
    "Cetvelin yüzdelik bölmelerini de okuyabildiğini düşün. İlk levha 1,24 birim. Defterdeki sütun yalnız onda birlere yer ayırdığı için 1,2 yazıyorsun. Ölçünün sonunda kalan dört küçük çizgiyi şimdilik sarıya boya. Bir levhada göze çarpmayan bu bölümden beş tane var.",
    "Sarı uçları büyütüp yan yana diz. İlk iki levhadan sekiz küçük kutu aldın. Üçüncüyü de eklediğinde on iki kutun oldu. Daha son iki levhaya gelmeden bir onda birlik çizgiyi aştın. Tek tek görünmeyen payların toplamda nasıl yeniden karşına çıktığını şimdi sayabilirsin."
  ],
  "core": [
    {
      "heading": "Hangi sayıyı yuvarladın?",
      "body": "1,24 sayısı 1,2’ye 0,04, 1,3’e 0,06 uzakta. En yakın onda birliği yazdığında 0,04 eksik kaydettin. Beş levhada da aynı yönde hata yaparsan toplamdan 5 × 0,04 = 0,20 birim silinir. Levhalardan hiçbirini fiziksel olarak kesmedin. Eksilen pay kayıtta."
    },
    {
      "heading": "İki hesabı ayrı tut",
      "body": "İlk hesapta her levhanın kaydını yuvarla ve bu kayıtları topla. İkincide yüzdelikleri koru, hepsini topla ve sonucu en yakın onda birliğe yuvarla. İki sonucu karşılaştırırken çıkarma sırasını değiştirme.",
      "formula": "Fark = önce yuvarlananların toplamı − sonda yuvarlanan toplam",
      "formulaNote": "Sonuç negatifse ilk yöntem daha kısa, pozitifse daha uzun bir ölçü verdi."
    },
    {
      "heading": "Birbirini götüren hatalar",
      "body": "Her parçanın uzunluğu aynı olmak zorunda değil. Yan yana 1,24 ve 1,26 birimlik iki parça koy. Birini 1,2, öbürünü 1,3 yazınca birindeki 0,04 kayıp öbüründeki 0,04 fazlayla dengeleniyor. Böyle bir dengeyi ölçüleri görmeden varsayamazsın."
    },
    {
      "heading": "İşaret değiştiren fark",
      "body": "1,24 sayısını 1,2’ye yuvarlamak dört yüzde bir eksiltir. 1,26’yı 1,3’e yuvarlamak dört yüzde bir ekler. Birer tane kullanırsan bu iki fark birbirini götürür. Tek boy levhalarda aynı işaret art arda geldiğinden böyle bir dengeleme yoktur.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Bir karışık sıranın toplamı</strong>",
        "Üç çıta 1,24 cm, iki çıta 1,26 cm. Önce her birini, sonra yalnız toplamı onda bir santimetreye yuvarla.",
        "Üç kısa çıtayı 1,2 cm, iki uzun çıtayı 1,3 cm yaz. 3 × 1,2 + 2 × 1,3 = 6,2 cm.",
        "Tam değerlerde 3 × 1,24 + 2 × 1,26 = 3,72 + 2,52 = 6,24 cm.",
        "6,24 değerini en yakın onda birliğe yuvarla. 6,2 cm bulursun.",
        "Her iki hesapta 6,2 cm elde ettin. İlk yöntemde üç kaybın ikisi karşı yöndeki iki artışla dengelendi."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#onda-bir\">Küçük payları bir araya getir</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Küçük payları bir araya getir",
        "id": "deney-onda-bir",
        "predict": "Her levhayı onda bire yuvarlamak toplamı yalnızca küçültür mü?",
        "do": "Beş levhayla başla. Uzunluğu 1,24’ten 1,26’ya çıkarıp farkın işaretini izle.",
        "observe": "Soldaki eksilen paylar yerini sağdaki eklenen paylara bırakır. −0,2 farkı +0,2 olur.",
        "explain": "Her kutu bir yüzde birliktir. Fark, önce yuvarlanan toplamdan sonda yuvarlanan toplam çıkarılarak bulunur. Tam ortada üst komşuyu seçiyoruz."
      },
      {
        "id": "deney-asagi-yuvarlanan-citalar",
        "title": "Aynı yöne beş küçük kayıp",
        "predict": "Beş çıtanın her biri 1,02 cm ise önce her birini yuvarlayınca ne kadar eksik yazarsın?",
        "do": "Parça uzunluğunu 1,02 cm seç. İki işaret arasındaki mesafeyi ve farkın işaretini oku.",
        "observe": "İlk hesap 5 cm, sonda yuvarlanan toplam 5,1 cm. Fark −0,1 cm.",
        "explain": "Her bir ölçüyü 1,0 cm yazmak 0,02 cm kaybettirir. Bu beş küçük pay birleşince onda bir santimetre eder."
      },
      {
        "id": "deney-basamagin-oteki-yani",
        "title": "İşaretin değiştiği yer",
        "predict": "Uzunluğu 1,04 cm’den 1,06 cm’ye çıkarmak erken yuvarlamanın etkisini hangi yönde değiştirir?",
        "do": "1,04 ve 1,06 cm ayarlarında üstteki sarı noktanın kesikli çizgiye göre konumunu karşılaştır.",
        "observe": "İlk durumda 5,0 − 5,2 = −0,2 cm, ikincisinde 5,5 − 5,3 = +0,2 cm. Sarı nokta çizginin sağına geçiyor.",
        "explain": "1,04 en yakın onda birliğe inerken 1,06 bir üst onda birliğe çıkar. Her iki durumda da tek çıtadaki farkın büyüklüğü 0,04 cm."
      },
      {
        "id": "deney-toplamin-son-basamagi",
        "title": "İki işaret üst üste gelirse",
        "predict": "Her iki yöntem aynı sonucu verirse beş ölçünün tam toplamını da gördüğünü söyleyebilir misin?",
        "do": "1,09 cm seç. İki işaretin yeriyle kesikli çizgiyi karşılaştır.",
        "observe": "İki yöntem de 5,5 cm gösteriyor. Aralarındaki fark sıfır. Kesikli çizgideki tam toplam ise 5,45 cm.",
        "explain": "Bu deneyde eşit uzaklıktaki iki seçenekten büyüğünü alıyoruz. 5,45 böylece 5,5 olur. Tek tek 1,1 cm yazılan beş ölçü de aynı yere ulaşır."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir onda birden iki kat büyük",
      "body": "1,24’ü 1,2 diye yazarken gözden çıkardığın pay yarım basamaktan küçük. Beşini toplayınca tam iki onda birlik birikiyor. Hesabı 6,0’dan 6,2’ye bu küçük farklar taşıyor."
    },
    {
      "title": "Eşitlik her zaman tamlık demek mi?",
      "body": "İki farklı sırayla 5,5 cm bulabilirsin. Tam toplam 5,45 cm ise iki hesap da aynı yönde 0,05 cm fazla yazmış olur."
    },
    {
      "title": "Bir rakamı geri alabilir misin?",
      "body": "Yalnız 1,2 yazılı bir kayıtla parçanın 1,22 mi yoksa 1,24 mü olduğunu bulamazsın. Sonuna sıfır eklemek hangi sarı ucun kaybolduğunu söylemez."
    }
  ],
  "worked": {
    "title": "Aynı kalıptan beş levha",
    "prompt": "1,26 birimlik beş levha için önce ve sonra yuvarlamayla ne bulursun?",
    "steps": [
      "Onda bire yuvarlanan tek levha 1,3 birim olur.",
      "Önce yuvarladığında 5 × 1,3 = 6,5 çıkar.",
      "Tam uzunluklarla 5 × 1,26 = 6,30 bulursun."
    ],
    "result": "Sonda yuvarlayınca 6,3 yazarsın. Önce yuvarlamak toplamı 0,2 birim büyüttü."
  },
  "misconceptions": [
    {
      "myth": "Sonuç tek ondalık basamaklıysa ara işlemlerde de tek basamak kullanmalıyım.",
      "truth": "Elindeki ek basamakları koruyup son toplamı istenen duyarlıkta yazabilirsin."
    },
    {
      "myth": "Yuvarlama hataları çok sayıda parçada birbirini dengeler.",
      "truth": "Aynı uzunluktaki her parça aynı yönde yuvarlanırsa kayıplar ya da fazlalar birikir."
    }
  ],
  "glossary": [
    {
      "term": "Erken yuvarlama",
      "definition": "Ara hesapların son raporlama aşamasından önce daha az basamakla değiştirilmesi."
    },
    {
      "term": "Koruma basamağı",
      "definition": "Ara işlemde sayısal kaybı azaltmak için elde tutulan ek basamak."
    },
    {
      "term": "İşaretli fark",
      "definition": "Karşılaştırılan iki sonucun sırası belirtilerek alınan farkı."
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
      "En yakın 0,1 cm’ye yuvarlarken her ölçüde en çok 0,05 cm fark oluşur. Beş ölçüde bu farkların toplamının büyüklüğü en çok 0,25 cm olabilir. Yalnız son toplamı yuvarlarsan tam toplama göre fark en çok 0,05 cm olur. Ölçüm aletinin kendi belirsizliğini bu hesaptan ayrı değerlendir."
    ],
    "topics": [
      "Erken yuvarlama",
      "Koruma basamağı",
      "İşaretli fark"
    ]
  },
  "quiz": [
    {
      "question": "Aynı yönde yapılan küçük yuvarlama hataları için ne beklenir?",
      "options": [
        "Her zaman sıfırlanırlar",
        "Toplamı hiç etkilemezler",
        "Toplamda birikebilirler"
      ],
      "answer": 2,
      "explanation": "Aynı işaretli farklar toplanır. Ölçü sayısı artınca toplam fark büyüyebilir."
    },
    {
      "question": "Beş tane 1,08 cm ölçüsünü toplayıp yalnız sonda onda bire yuvarlarsan kaç bulursun?",
      "options": [
        "5,4 cm",
        "5,5 cm",
        "5,0 cm"
      ],
      "answer": 0,
      "explanation": "Tam toplam 5,40 cm. Onda bir basamağında 5,4 cm yazarsın."
    },
    {
      "question": "Erken yuvarlanmış toplamdan sonda yuvarlanmış toplamı çıkarınca −0,2 cm buldun. Hangisi daha büyük?",
      "options": [
        "Erken yuvarlanan",
        "Sonda yuvarlanan",
        "İkisi eşit"
      ],
      "answer": 1,
      "explanation": "Negatif fark, ilk toplamın ikinci toplamdan 0,2 cm küçük olduğunu gösteriyor."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Aletin baştan hangi basamağa kadar ölçebildiğini incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Ek basamakları saklamanın başka hesaplarda nasıl fark yarattığını araştır."
    }
  ],
  "sources": [
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    },
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/typeb.html",
      "title": "NIST · Type B evaluation",
      "note": "Çözünürlük veya bir sınırdan standart belirsizlik çıkarma koşullarını verir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "1,24 birim": {
      "at": 600,
      "question": "Üçüncü levha bitti. Sarı payların toplamı ilk onda birlik çizgiyi geçti mi?",
      "description": "Üç levhadan 3 × 4 = 12 küçük kutu geldi. Pay 0,12 birim. 3,72’yi sonda yuvarlayınca 3,7 bulursun, tek tek yuvarlayınca 3,6."
    },
    "1,22 birim": {
      "at": 600,
      "question": "Üç sarı pay 0,1’e ulaşmadı. Buna rağmen onda bire yuvarlanmış toplam neden değişti?",
      "description": "Altı kutu 0,06 birim eder. 3,66 sayısı 3,7’ye daha yakın. Bütün bir onda bir birikmeden de sonuç yukarı yuvarlanabilir."
    }
  },
  "reading": {
    "question": "Bir levhada görünmeyen fark on levhada ne kadar büyür?",
    "intro": "Defterine uzunlukları yalnız bir ondalık basamakla yazıyorsun. Her levha aynı kalıptan çıktığı için her satırda aynı rakamı siliyorsun. Bu küçük farklar kendiliğinden birbirini götürür mü?",
    "lens": "Levhaların ucundaki sarı payları izle. Hangi adımda toplamı onda bire yuvarladığında farklı bir sonuç çıkıyor?",
    "practice": "Yüzde birlikleri izle",
    "takeaway": "Yuvarlama her işlemde küçük bir fark yaratabilir. Bu farklar aynı yöndeyse birikir. Hesap boyunca eldeki basamakları koruyup gereken yuvarlamayı sonda yapmak birikimi önler."
  }
};
