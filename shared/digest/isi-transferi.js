window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isi-transferi"] = {
  "slug": "isi-transferi",
  "predict": "Termometre duvarın orta çizgisine geldiğinde ne gösterecek? İki taraftaki sıcaklık düşüşlerinin oranı kaç olacak?",
  "transfer": {
    "prompt": "İç yüzeyi 28 °C, dış yüzeyi 8 °C olan iki katmanlı bir duvarda birleşim yeri 12 °C. Dıştaki katmanın direncini biliyorsan içtekinin direncini nasıl bulursun?",
    "answer": "İç katmanda 28 − 12 = 16 derece, dış katmanda 12 − 8 = 4 derece düşüş var. Aynı akıyla bu farkları üretmek için iç katmanın direnci dıştakinin dört katı olmalı. Kalınlıkları bilmeden de oranı bulabilirsin."
  },
  "title": "Isının İzlediği Yollar",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Duvarın iki yüzü 30 ve 10 °C. Ortası neden her zaman 20 °C olmaz? İki levhayı ters çevir, termometreyi gezdir ve ısının izlediği yolu bul.",
  "hook": "Bir duvarı tam ortasından açıp içine bir termometre koyabilseydin ne okurdun? Sıcak yüzey 30 °C, soğuk yüzey 10 °C. İlk akla gelen 20 °C cevabının gizli bir varsayımı var.",
  "bigIdea": "Yüzeyler arasındaki 20 derecelik farkı iki levha paylaşır. Payları eşitse ortada 20 °C okursun. Sıcak taraftaki levha üç kat dirençliyse farkın dörtte üçü orada oluşur. İlk 15 dereceyi çıktığında birleşim yerinde <strong>15 °C</strong> kalır.",
  "story": [
    "İki eş kalınlıkta levhayı birbirine bastırdın. Aralarında boşluk yok ve yüzeyleri tam temas ediyor. Sıcaklıklar artık değişmiyor. Beyaz işareti soldan sağa ilerletirken bir ısınma sürecini seyretmiyorsun. Aynı anda farklı derinliklerde ölçülen sıcaklıkları okuyorsun.",
    "İlk levhaya her saniye 5 joule enerji girdiğini, ötekinden ise yalnızca 3 joule çıktığını düşün. Aradaki 2 joule her saniye içeride kalırdı. Duvarın sıcaklığı sabitken, başka bir çıkış da yoksa bu mümkün mü? İki levha aynı enerjiyi iletirken birinin iki yüzü arasındaki sıcaklık farkı daha büyük olabilir.",
    "Şimdi ikinci levhayı ilkinin arkasından alıp yanına koy. Her biri tek başına sıcak ortamla soğuk ortam arasında bir geçit oldu. Artık birinden çıkan enerji ötekine girmiyor. Bir odanın pencerelerinden ve duvarlarından geçen ısıyı hesaplarken bu iki ayrı yolu toplarsın."
  ],
  "core": [
    {
      "heading": "Aynı akı, iki farklı sıcaklık düşüşü",
      "body": "Isı akısı q, bir metrekareden geçen gücü gösterir. Duvarın sıcaklığı sabitse ve içeride enerji üretilmiyorsa birinci levhadan çıkan enerji ikinciye girer. İkisi de aynı alanı kapladığından akıları eşittir. Isıl direnç R büyüdükçe aynı akı için gereken sıcaklık farkı da büyür.",
      "formula": "R = L/k  ·  q = ΔT/(R₁ + R₂)  ·  ΔT₁ = qR₁",
      "formulaNote": "R için birim m²·K/W, q için W/m². Sıcaklık farkı ΔT, kelvin ve Celsius ölçeklerinde aynı sayıyla ifade edilir.",
      "more": "İnce yalıtım kalın duvardan nasıl daha dirençli olur?",
      "further": "Düz levhanın kalınlığını metre cinsinden yaz. Bu değeri, yani L’yi, malzemenin ısıl iletkenliğine (k) bölersen birim alan için ısıl direnci bulursun. İletkenliği 20 kat düşük bir levha, diğerinin yalnız onda biri kadar kalınlıkta olsa bile iki kat direnç gösterir.",
      "advancedFormula": true
    },
    {
      "heading": "Havadan duvara bir adım daha",
      "body": "Oda havası 20 °C iken duvarın iç yüzeyi 14 °C olabilir. Hava ile yüzey arasında taşınım yoluyla ısı aktarılır. Taşınım katsayısı h arttıkça aynı akı için gereken fark küçülür. Bu sınırın direnci 1/h olur.",
      "formula": "q = h(T<sub>yüzey</sub> − T<sub>akışkan</sub>)",
      "formulaNote": "Bu yazımda yüzeyden havaya giden akı pozitif. Hava daha sıcaksa akının yönü tersine döner."
    },
    {
      "heading": "Bir yüzeyden iki çıkış",
      "body": "Sıcak levha havaya taşınımla, çevresindeki yüzeylere ışınımla enerji aktarabilir. Bu iki yol aynı anda açıktır. Levhayı aynı sıcaklıkta tutmak için ikisinden de kaybettiği gücü yerine koyarsın.",
      "formula": "q = εσ(T<sub>levha</sub><sup>4</sup> − T<sub>çevre</sub><sup>4</sup>)",
      "formulaNote": "ε yüzeyin yayma katsayısıdır. Burada σ, Stefan–Boltzmann sabitidir. Levha daha sıcaksa net akı dışarı yönelir.",
      "more": "Net ışınımı neden kelvinle hesaplarız?",
      "further": "Çevre de levhaya ışınım gönderir. Büyük ve tek sıcaklıklı bir çevrede her yönün katkısını mutlak sıcaklığın dördüncü kuvvetiyle bulur, sonra farkı alırsın. 0 °C’de levha hâlâ 273,15 kelvindir ve ışınım yayar.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Yalıtımın sıcaklık farkındaki payı",
        "predict": "Yalıtımla iç yüzeyin sıcaklığı odanın sıcaklığına yaklaşır mı?",
        "do": "Dış taşınım katsayısını 20 W/(m²·K) değerinde tut. Yalıtımı önce 0 cm, sonra 6 cm yap. İç yüzey sıcaklığını ve akıyı karşılaştır.",
        "observe": "İç yüzey yaklaşık 14,12 °C’den 18,70 °C’ye ısınırken akı 47,06 W/m²’den 10,39 W/m²’ye düşüyor.",
        "explain": "İç yüzeyle hava arasındaki fark başlangıçta 5,88 derece, sonra 1,30 derece. İki sayıyı da iç taşınım katsayısı olan 8 ile çarpıp akıyı kontrol et."
      },
      {
        "title": "Yüzey direnci",
        "predict": "Dış taşınım katsayısı sekiz katına çıkarsa akı kaç katına çıkar?",
        "do": "Yalıtım 6 cm iken dış taşınım katsayısını önce 5, sonra 40 W/(m²·K) yap.",
        "observe": "Akı yaklaşık 9,64 W/m²’den 10,53 W/m²’ye çıkıyor. Bu, yaklaşık %9 artış demek.",
        "explain": "Dış yüzeyin direnci 0,20’den 0,025 m²·K/W değerine indi. Yalıtımın 1,50 m²·K/W direnci hâlâ toplamın büyük kısmını oluşturuyor."
      },
      {
        "title": "Yayma katsayısı",
        "predict": "Işınım yolunu kapatınca levhadan enerji çıkışı duracak mı?",
        "do": "Açık yüzey bölümünde levha sıcaklığını 60 °C, taşınım katsayısını 6 W/(m²·K) yap. Yayma katsayısını sıfıra indir.",
        "observe": "Işınım sıfıra iniyor. Toplam akı 240 W/m² değerinde kalıyor.",
        "explain": "Sıcaklık farkı 40 derece. Taşınım yoluyla metrekare başına hâlâ 6 × 40 = 240 watt aktarılıyor."
      }
    ],
    "intro": "Animasyonda yüzey sıcaklıklarını biliyordun. <a href=\"#duvar\">Duvar deneyinde</a> bu kez iki yandaki havanın sıcaklığını biliyorsun. Duvarla hava arasındaki sıcaklık farklarını da hesaba kat. <a href=\"#yuzey\">Açık yüzeyde</a> ise aynı levhadan çıkan iki enerji yolunu araştır."
  },
  "wow": [
    {
      "title": "Duvarı ters çevir",
      "body": "3R ve R katmanlarını yer değiştirirsen toplam direnç aynı kalır. Sıcak yüzden 5 derece düşerek birleşim yerine gelirsin. Termometre bu kez 25 °C gösterir."
    },
    {
      "title": "Gözden kaçan iki katman",
      "body": "Duvar modelinde yalıtımı kaldırsan da iki hava tabakasının dirençleri toplamı 0,175 m²·K/W eder. Bu değer gövde direncinin %70’i kadardır."
    },
    {
      "title": "Sıcaklık iki katına mı çıktı?",
      "body": "20 °C’den 40 °C’ye çıkan levhanın mutlak sıcaklığı 293,15 K’den 313,15 K’ye yükselir. Işınımı hesaplarken bu iki sayıyı kullanırsın."
    }
  ],
  "worked": {
    "title": "Yirmi derecenin dağılımı",
    "prompt": "İç hava 20 °C, dış hava 0 °C. Gövde 20 cm, yalıtım 6 cm kalınlığında. İletkenlikleri sırasıyla 0,80 ve 0,04 W/(m·K). İç ve dış taşınım katsayıları 8 ve 20 W/(m²·K). Her katmandaki sıcaklık düşüşü ne kadar?",
    "steps": [
      "Gövdenin direnci 0,20 / 0,80 = 0,25. Yalıtımınki 0,06 / 0,04 = 1,50. İç ve dış hava için 1/8 = 0,125 ve 1/20 = 0,05 ekle.",
      "Toplam direnç 1,925 m²·K/W. Akı 20 / 1,925 ≈ 10,39 W/m².",
      "Her düşüşü bulmak için akıyı o bölümün direnciyle çarp. Örneğin yalıtımda (20 / 1,925) × 1,50 ≈ 15,58 derece düşüş olur. Dört düşüş sırasıyla 1,30, 2,60, 15,58 ve 0,52 derecedir.",
      "İç yüzey 18,70 °C, gövde ile yalıtımın birleşimi yaklaşık 16,10 °C, dış yüzey 0,52 °C. Son 0,52 dereceyi de çıkarınca dış havaya ulaşırsın."
    ],
    "result": "Yalnız 6 cm’lik yalıtımda farkın yaklaşık %78’i oluştu. Akının değişmediğini, her sıcaklık düşüşünü kendi direncine bölerek kontrol edebilirsin."
  },
  "misconceptions": [
    {
      "myth": "Duvarın ortasındaki sıcaklık iki yüzeyin ortalamasıdır.",
      "truth": "Sıcaklık farkı dirençlere göre paylaşılır. İki yarının dirençleri eşitse orta noktada aritmetik ortalamayı okursun."
    },
    {
      "myth": "İki kat yalıtım, yarı yarıya ısı kaybı demektir.",
      "truth": "Yalıtımın direnci iki katına çıkar. Gövde ve yüzey dirençleri aynı kalır. Bu yüzden toplam direnç iki katına ulaşmaz."
    }
  ],
  "glossary": [
    {
      "term": "Isı akısı",
      "definition": "Birim yüzeyden birim zamanda geçen ısı enerjisi."
    },
    {
      "term": "İletkenlik",
      "definition": "Sıcaklık gradyanını iletim akısına bağlayan malzeme özelliği."
    },
    {
      "term": "Taşınım",
      "definition": "Akışkan hareketinin ve yüzeydeki ısı geçişinin birlikte etkisi."
    },
    {
      "term": "Yayma katsayısı",
      "definition": "Yüzeyin aynı sıcaklıktaki kara cisme göre ışınım yayma oranı."
    },
    {
      "term": "Kararlı durum",
      "definition": "Sıcaklıkların ve akıların zamana göre değişmediği durum."
    }
  ],
  "bridge": {
    "body": [
      "Duvar ısınmaya başladığında giren ve çıkan akılar farklı olabilir. Aralarındaki farkı duvarın sıcaklık değişimine bağlamak için her katmanın yoğunluğuna ve özgül ısı kapasitesine de ihtiyacın var. Bu değişimi hem zamana hem konuma göre izleyen bağıntı ısı denklemidir."
    ],
    "topics": [
      "Isı denklemi",
      "Isı değiştiriciler",
      "Sınır koşulları"
    ],
    "heading": "Isıtmayı yeni açtığında"
  },
  "quiz": [
    {
      "question": "Sıcak taraf 32 °C, soğuk taraf 8 °C. İlk levhanın direnci ikincinin iki katı. Birleşim yerinde ne okursun?",
      "options": [
        "24 °C",
        "16 °C",
        "20 °C"
      ],
      "answer": 1,
      "explanation": "24 derecelik farkın üçte ikisi ilk levhada oluşur. Sıcak yüzden başla ve 32’den 16 çıkar."
    },
    {
      "question": "Levha ve çevresindeki yüzeyler aynı sıcaklıkta, hava daha soğuk. Levha hangi yolla net enerji kaybeder?",
      "options": [
        "Yalnız taşınımla",
        "Yalnız ışınımla",
        "Her iki yolla"
      ],
      "answer": 0,
      "explanation": "Levhanın aldığı ve verdiği ışınım eşit. Hava ile levha arasındaki sıcaklık farkı ise taşınıma yol açar."
    },
    {
      "question": "İki eş alanlı levha art arda duruyor. İlki her saniye 6 J alıp ikinciye 4 J veriyor. Başka alışveriş yoksa ne söylersin?",
      "options": [
        "İkisi de kararlı sıcaklıktadır.",
        "İkinci levhanın direnci sıfırdır.",
        "İlk levhada saniyede 2 J birikiyor."
      ],
      "answer": 2,
      "explanation": "Her saniye 6 − 4 = 2 J ilk levhada kalıyor. Kararlı duvarda kullandığımız eşit akı varsayımını burada uygulayamayız."
    }
  ],
  "next": [
    {
      "href": "yapi-fizigi.html",
      "title": "Yapı Fiziği: Isı, Işık ve Ses",
      "why": "Pencere ve duvarı iki ayrı ısı yolu olarak ele al. Cepheden bir saniyede çıkan enerjiyi bul."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      "why": "Sıcaklık sabit kalırken ısı alışverişi sürebilir mi? Bir çevrimin enerji dengesini kur."
    }
  ],
  "sources": [
    {
      "title": "OpenStax University Physics · Isı aktarımı",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer",
      "note": "İletim ve net ışınım."
    },
    {
      "title": "MIT 2.005 · Isı aktarımı bağıntıları",
      "url": "https://web.mit.edu/gallup/www/class/005cheatsheet.pdf",
      "note": "Seri ve paralel ısıl dirençler."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "3R": {
      "at": 500,
      "question": "Termometrenin gösterdiği değeri iki yüzeyle ayrı ayrı karşılaştır. Aynı kalınlıktaki katmanlardan hangisinde daha büyük sıcaklık düşüşü gördün?",
      "description": "Birleşim yeri 15 °C. İlk katmanda 15, ikinci katmanda 5 derece düşüş var. Her iki katmandan da 5 W/m² akı geçiyor."
    },
    "R": {
      "at": 500,
      "question": "İki taraftaki çizgiler birleşirken eğim değişiyor mu? İlk katmanın direncini üçte birine indirince sıcaklık düşüşleri ve ısı akısı nasıl değişti?",
      "description": "Birleşim yeri 20 °C. Sıcaklık iki katmanda da 10 derece düşüyor. Isı akısı 10 W/m²."
    }
  },
  "reading": {
    "question": "Duvarın tam ortası kaç derece?",
    "intro": "Bir elini sıcak levhaya, ötekini soğuk levhaya koyduğunu düşün. İki levha eşit kalınlıkta. Biri ısıyı daha güç iletiyorsa aynı miktarda enerjiyi geçirmek için iki yüzü arasında daha büyük sıcaklık farkı gerekir.",
    "lens": "Beyaz uç iki levhanın birleştiği yere geldiğinde sıcaklığı oku. Çizgi hangi tarafta daha dik?",
    "practice": "Termometreyi sen yerleştir",
    "takeaway": "Isı iki levhayı sırayla geçer. Her levhadaki sıcaklık düşüşü, o levhanın toplam dirençteki payına bağlıdır. Levhaları yer değiştirince toplam direnç aynı kalır. Ortadaki termometreyse sıcak tarafta hangi levha olduğunu ele verir."
  }
};
