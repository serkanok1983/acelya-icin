window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["marx-ve-marksist-gelenek"] = {
  "predict": "Mekik sekizinci sırayı bitirdiğinde artı emeğe kaç sıra düşecek? Bu sıraları gerekli emeğe bölersen hangi oranı bulacaksın?",
  "transfer": {
    "prompt": "Atölyede gerekli emek ile artı emeğin ikisi de üçer saatten beşer saate çıktı. Gün uzadığına göre artı-değer oranı arttı mı?",
    "answer": "İlk gün 3/3, ikinci gün 5/5 elde edersin. Artı emek iki saat uzadı ama gerekli emek de aynı oranda arttı. Artı-değer oranı %100, artı emeğin gündeki payı da %50 olarak kaldı."
  },
  "slug": "marx-ve-marksist-gelenek",
  "title": "Marx ve Marksist Gelenek",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Bir dokuma tezgâhında sekiz saatlik iş gününü iki ayrı paydayla oku. Marx’ın değer hesabını, Engels’in üretim ilişkilerini ve Gramsci’nin rıza sorusunu aynı atölyede sına.",
  "hook": "Kumaşın yarısı altın rengine döndü. Yanındaki hesapta %100 yazıyor. Tezgâh sekiz saat çalıştıysa aynı dört saat hem günün yarısı hem de bir başka sürenin tamamı olabilir mi?",
  "bigIdea": "Marx’ın modelinde iş gününü iki parçaya ayırırsın. Artı emeğin gün içindeki payını hesaplarken bütün günü, artı-değer oranını hesaplarken gerekli emeği ölçü alırsın. Aynı atölyede mülkiyeti ve rızayı anlamak için başka kanıtlara da ihtiyaç var.",
  "story": [
    "Bir dokumacının tezgâhını sekiz saat boyunca izlediğini düşün. Dördüncü saatin sonunda mekik aynı iplikle aynı hızda yoluna devam ediyor. Kumaşta bir sınır göremiyorsun. Peki sahnede hangi ölçüte göre renk değişiyor? Renkler, Marx’ın bir iş gününü çözümlerken yaptığı kuramsal ayrımı görünür kılıyor.",
    "Marx, <em>Kapital</em>’in ilk cildinde işçinin belirli bir süre için sattığı çalışma kapasitesine <strong>emek gücü</strong> der. Onun kuramında emek gücünün değeri, bu kapasitenin yeniden üretilmesi için gereken geçim araçlarıyla ilişkilidir. İşçi, bu değerin karşılığını günün bir bölümünde yaratabilir. Geri kalan sürede yarattığı yeni değeri açıklamak için Marx artı-değer kavramını kullanır.",
    "Mekiği bir an durdur ve tezgâhın kime ait olduğunu sor. Ortaklarına ait bir kooperatifte de ücretli işçi çalıştıran bir işletmede de aynı kumaşı görebilirsin. Engels’in üretimin örgütlenişiyle ilgili sorusunu araştırmak için karar ve mülkiyet kayıtlarına bak. Gramsci’nin rıza sorusuna geçince, vardiya kuralının işçiler arasında nasıl savunulduğunu ya da eleştirildiğini de dinle."
  ],
  "core": [
    {
      "heading": "Bir saati hangi birimle karşılaştırıyorsun?",
      "body": "Her saat eşit yeni değer yaratılsın ve emek gücü değerinden satın alınsın. Günün altı saati bu değeri karşılıyor, iki saati artı emek olarak kalıyorsa artı-değer oranı üçte bir çıkar. İki saat bütün günün ise dörtte biridir. Bu iki kesrin payları aynı. Paydalar, sorduğun soruya göre değişiyor.",
      "formula": "Artı-değer oranı = artı emek / gerekli emek<br>Gün içindeki pay = artı emek / (gerekli emek + artı emek)",
      "formulaNote": "Renk değişimi kuramsal bir sınırı işaretler. İşçinin gerçekte saat kaçta ücret aldığına ilişkin bilgi vermez."
    },
    {
      "heading": "Engels’in sorusuyla tezgâha yeniden bak",
      "body": "Tek bir kumaşın arkasında iplik eğiren, boyayan, tezgâhı kuran ve dokuyan çok sayıda kişi olabilir. Engels, üretimin toplumsal niteliği ile ürüne özel olarak el konulması arasındaki gerilimi inceler. Vardiya çizelgesinden iş bölümünü görebilirsin. Ürünün satışına kimin karar verdiğini anlamak içinse mülkiyet, yönetim ve sözleşme kayıtlarını karşılaştır."
    },
    {
      "heading": "Gramsci’nin hegemonya kavramıyla uyumu sorgula",
      "body": "Herkes aynı vardiyaya zamanında geliyor. Biri kesintiden çekiniyor, diğeri vardiyayı adil buluyor. Gramsci’nin hegemonya kavramı, bir düzenin olağan ve meşru kabul edilmesinde kültürel ve siyasal önderliğin rolüne dikkat çeker. İşçilerin anlattıklarıyla okulda, sendikada ve yerel basında dolaşan gerekçeler arasında nasıl bir ilişki var?"
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "İki farklı payda",
        "predict": "Üç saat artı emek, dokuz saatlik bir günün yüzde kaçı? Aynı sayı artı-değer oranı olur mu?",
        "do": "Marx’ın modelinde iş günü bölümünde 6 saat gerekli emek ve 3 saat artı emek seç.",
        "observe": "Artı-değer oranı yüzde 50, gün içindeki pay yüzde 33,33 görünür.",
        "explain": "İlk oran 3’ü gerekli emeğe, ikinci oran 3’ü toplam güne böler."
      },
      {
        "title": "Artı emek kalmazsa",
        "predict": "Gerekli emek kalırken artı emek sıfır olursa iki oran ne olur?",
        "do": "Artı emek değerini 0 yap, gerekli emeği 6’da tut.",
        "observe": "İş günü 6 saattir. İki oran da yüzde 0’dır.",
        "explain": "İki göstergede de pay sıfırdır. Paydalar pozitif kalır."
      },
      {
        "title": "Uyum ve rıza",
        "predict": "Tüm çalışanlar aynı vardiyaya geliyorsa kuralı herkesin benimsediğini söyleyebilir misin?",
        "do": "Argüman haritasından Gramsci ve hegemonya seçeneğini aç. İtirazı oku. Gecikmenin ücret kesintisine yol açtığı bir durum düşün.",
        "observe": "Yaptırımdan kaçınan kişi ile kuralı adil bulan kişinin işe geliş saatleri birebir örtüşebilir.",
        "explain": "Geliş saati davranışı kaydeder. Rıza hakkında bir yargıya varmak için çalışanların gerekçelerini, itiraz etme olanaklarını ve olası yaptırımları da araştırman gerekir."
      }
    ],
    "intro": "Önce iş günü bölümünde iki süreyi ayrı ayrı değiştir. Sonra argüman haritasında Marx, Engels ve Gramsci arasında geçiş yap. Her görüş için tezgâhta görebildiğin bir ayrıntıyı ve başka bir kaynaktan araştırman gereken bir soruyu yaz."
  },
  "wow": [
    {
      "title": "Yüzde yüzün üzerine çıkmak",
      "body": "Sekiz saatlik günde gerekli emek iki saatse artı emek altı saattir. Günün %75’ini gösteren altı sıra, gerekli emeğin üç katıdır. Böylece artı-değer oranı %300 olabilir."
    },
    {
      "title": "Metanın iki yanı",
      "body": "Bir şeyin kullanım işlevi ile değer ilişkisinin nasıl açıklandığı Kapital’de ayrı tartışma konusu olur."
    },
    {
      "title": "Kültür ve idare",
      "body": "Gramsci, kabulün gündelik kurumlarda nasıl oluştuğu sorusunu siyasal yaptırımın yanında ele alır."
    }
  ],
  "worked": {
    "title": "İki sıra renk değiştirince",
    "prompt": "Sekiz saatlik iş gününde gerekli emek dörtten altı saate çıkıyor. Artı emeğin payı ve artı-değer oranı nasıl değişir?",
    "steps": [
      "İlk durumda kalan 8 − 4 = 4 saati bütün güne böl. Günün 4/8’i, yani %50’si artı emektir. Gerekli emeğe oranı 4/4 = %100 olur.",
      "Gerekli emek altı saat olunca 8 − 6 = 2 saat kalır. Bütün güne göre 2/8 = %25, gerekli emeğe göre 2/6 ≈ %33,3 elde edersin.",
      "İlk kesirde payda sekiz saatte kaldı. İkincide pay küçülürken payda dörtten altıya çıktı."
    ],
    "result": "Artı emeğin gün içindeki payı yarıya indi. Artı-değer oranı ise ilk değerinin üçte birine düştü. İki sıralık değişiklik iki ölçüde farklı büyüklükte göründü."
  },
  "misconceptions": [
    {
      "myth": "Artı-değer oranı bir şirketin kâr marjıdır.",
      "truth": "Bu oran Marx’ın gerekli ve artı emek ayrımına dayanır. Bir muhasebe oranı için farklı büyüklükler gerekir."
    },
    {
      "myth": "Tezgâhta üretim iki katına çıktıysa artı-değer oranı da iki katına çıkar.",
      "truth": "Dokunan metreyi bilmek, emek gücünün değerini karşılayan süreyi vermez. Oranı kurmak için bu süreyle toplam iş gününün ne olduğunu ayrıca bilmen gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Meta",
      "definition": "Değişim için üretilen ve belirli bir kullanım işlevi olan ürün."
    },
    {
      "term": "Emek gücü",
      "definition": "Marx’ın kuramında çalışabilme kapasitesi."
    },
    {
      "term": "Gerekli emek",
      "definition": "İş gününde emek gücünün değerine denk düşen teorik süre."
    },
    {
      "term": "Artı emek",
      "definition": "Gerekli emek zamanının ötesindeki çalışma süresi."
    },
    {
      "term": "Hegemonya",
      "definition": "Gramsci’de toplumsal ve kültürel önderlik yoluyla rıza kurma ilişkisi."
    }
  ],
  "bridge": {
    "body": [
      "Klasik iktisadın üretim ve bölüşüm sorularıyla Marx’ın kullandığı kategorileri karşılaştır. Frankfurt Okulu dersinde kültür, ideoloji ve kamusal tartışmanın yeni rollerini incele."
    ],
    "topics": [
      "Üretim",
      "Sınıf",
      "Rıza"
    ]
  },
  "quiz": [
    {
      "question": "Dört saat artı emek, dört saat gerekli emek için artı-değer oranı nedir?",
      "options": [
        "Yüzde 50",
        "Yüzde 100",
        "Yüzde 200"
      ],
      "answer": 1,
      "explanation": "Artı-değer oranının paydası toplam gün değil, dört saat gerekli emektir."
    },
    {
      "question": "Aynı makineyi kullanan iki atölyede üretim kararlarını kimin aldığını en iyi hangi bilgi ayırt eder?",
      "options": [
        "Tezgâh başına saatlik üretim",
        "Mülkiyet kayıtları ve yönetim sözleşmeleri",
        "Aylık üretim ve satış toplamı"
      ],
      "answer": 1,
      "explanation": "Üretim miktarı iki atölyede aynı olabilir. Yetkinin nasıl dağıtıldığını sözleşme ve karar kayıtlarından araştırabilirsin."
    },
    {
      "question": "Bir vardiya kuralının benimsendiğini araştırırken devam çizelgesine ne eklersin?",
      "options": [
        "İplik maliyetindeki aylık değişimi",
        "Günlük toplam çalışma saatini",
        "Çalışanların gerekçelerini ve itirazın olası sonuçlarını"
      ],
      "answer": 2,
      "explanation": "Aynı uyum farklı gerekçelerle ortaya çıkabilir. Yaptırım olasılığı ile benimsemeyi ayırmak için her ikisi hakkında da kanıt gerekir."
    }
  ],
  "next": [
    {
      "href": "klasik-iktisat.html",
      "title": "Klasik İktisat: Üretim, Ticaret ve Bölüşüm",
      "why": "Klasik iktisatta üretim ve bölüşüm sorunlarını incele"
    },
    {
      "href": "frankfurt-okulu-ve-habermas.html",
      "title": "Frankfurt Okulu ve Habermas",
      "why": "Eleştirel kuramın kültür ve kamusal tartışma sorularına bak"
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy, Karl Marx",
      "url": "https://plato.stanford.edu/entries/marx/",
      "note": "Tarih, üretim ve siyasal iktisat eleştirisi."
    },
    {
      "title": "Karl Marx, Kapital I, Bölüm 9",
      "url": "https://www.marxists.org/archive/marx/works/1867-c1/ch09.htm",
      "note": "İşgünü ve artı-değer oranına ilişkin birincil metin."
    },
    {
      "title": "Friedrich Engels, Ütopik ve Bilimsel Sosyalizm",
      "url": "https://www.marxists.org/archive/marx/works/1880/soc-utop/index.htm",
      "note": "Yayının tarihçesi ve üretim ilişkileri."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Antonio Gramsci",
      "url": "https://plato.stanford.edu/entries/gramsci/",
      "note": "Hapishane Defterleri ve hegemonya."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "4 saat": {
      "at": 750,
      "question": "Altıncı sıranın sonunda iki altın renkli sırayı hangi iki toplamla karşılaştırıyorsun?",
      "description": "Dört turkuaz ve iki altın renkli sıra tamamlandı. İki saati sekiz saatlik günle ve dört saatlik gerekli emekle karşılaştırıyorsun."
    },
    "6 saat": {
      "at": 750,
      "question": "Mekik altıncı sırayı bitirdiğinde neden henüz altın renkli sıra göremiyorsun?",
      "description": "Altı turkuaz sıra gerekli emek süresini yeni tamamladı. Sekiz saatlik günün iki sırası hâlâ dokunmayı bekliyor."
    }
  }
};
