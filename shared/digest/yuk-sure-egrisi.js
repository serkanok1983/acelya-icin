window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yuk-sure-egrisi"] = {
  "predict": "Sarı sütunlar alta taşındığında toplam kaç kilovatsaat getirecek? Yalnız alttaki sırayı görsen öğle vakti çekilen gücü bulabilir misin?",
  "transfer": {
    "prompt": "Birer saatlik iki tepeyi ayrı ayrı görüyorsun. Bunların arasında mola olduğunu nasıl sınarsın?",
    "answer": "Kayıtların saat etiketlerini bulup iki tepenin arasındaki ölçümlere bakarım. Sıralanmış yükler tek başına molayı göstermez."
  },
  "slug": "yuk-sure-egrisi",
  "title": "Yük-Süre Eğrisini Okumak",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Elektrik sayacından motorların kaçta çalıştığını öğrenebilir misin? Eşiği 5 kW’a getir. Sütunları sırala, sonra sınırı bir birim yükselt.",
  "hook": "Elektrik sayacından motorların kaçta çalıştığını öğrenebilir misin? Bir atölyenin sekiz saatlik çizelgesini kestin. Her kartta o saatin ortalama gücü var. Kartları en yüksekten başlayarak dizdin ama saat numaralarını yazmayı unuttun. Hangi soruları hâlâ yanıtlayabilirsin?",
  "bigIdea": "Yük-süre eğrisinin altında kalan alan enerjiyi verir. Bir düzeyin kaç saat aşıldığını bulabilirsin. Bu saatlerin peş peşe gelip gelmediğini anlamak için zaman sırasını saklamalısın.",
  "story": [
    "Bir deftere her saatin başlama zamanını ve o saatte motorların çektiği ortalama gücü yaz. Her satırı ayrı bir kâğıt şerit olarak düşün. 12 kW yazan şeritleri bir araya topla. Bazıları sabah, bazıları akşam vardiyasından geliyor. Şeritleri sıralamak vardiyaları değiştirmedi. Yalnızca kaydı başka bir soruya göre düzenledin.",
    "Şimdi her şeridin saatini elinle ört. Bir günde kaç saat 6 kW veya daha fazla güç çekildiğini bulmak kolaylaştı. Başta duran altı yüksek sütuna sekiz orta boy sütunu ekle. On dört saat buldun. Fakat bunun art arda on dört saat sürdüğünü söylemek için etiketleri yeniden açman gerekir.",
    "Yandaki atölyede iş gün boyu eşit dağılmış olsun. Sayaç hep 7 kW görsün. İlk atölyenin 12 kW’a çıktığını duyan biri gün sonunda daha çok enerji kullananın o olacağını düşünebilir. İşte kısa süreli bir tepeyle gün boyu süren daha alçak bir yükün yarıştığı yer burası."
  ],
  "core": [
    {
      "heading": "Her tuğlayı birimiyle say",
      "body": "Bir sütunun yatay genişliği bir saati, yüksekliği o saatin ortalama gücünü gösteriyor. Her küçük tuğla 2 kW yüksekliğinde. Dolayısıyla tek bir tuğlanın alanı 2 kWh. 12 kW seçtiğinde altı tuğla üst üste geliyor.",
      "formula": "Enerji (kWh) = ortalama güç (kW) × süre (saat)"
    },
    {
      "heading": "Eğriyi soldan sağa oku",
      "body": "En yüksek sütunları sola al. Altı saat 12 kW, sekiz saat 6 kW, kalan on saat 2 kW düzeyinde. Üst kenarları izlediğinde yük-süre eğrisini elde edersin. Yatayda on ikinci saate geldiğinde en yüksek yükten başlayarak seçtiğin on iki saati kapsarsın. Bu sütunların gücünü saat 12.00’deki güç diye okuyamazsın."
    },
    {
      "heading": "İkinci grafikte neden basamak yok?",
      "body": "Alttaki atölyede birikimli enerjiyi izliyorsun. Her yeni saat toplamı artırıyor. En yüksek yük saatleri bitince her adımda eklenen enerji azalıyor. Bu yüzden 12 kW’tan 6 kW’a indiğinde birikimli eğri hâlâ yükselir, yalnız eğimi yarıya iner."
    },
    {
      "heading": "Çizginin üstünde iki ölçü",
      "body": "Yatay sınırı geçen sütunların genişliklerini toplarsan aşım süresini bulursun. Yalnız sınırın üstündeki parçaların alanını toplarsan güç o sınırda tutulsaydı ne kadar daha az enerji kullanılacağını görürsün.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Saatler eşit uzunlukta olmasaydı</strong>",
        "Bir makine 15 dakika 20 kW, sonra 45 dakika 4 kW çekiyor. Bu iki ölçümün aritmetik ortalaması bir saatin ortalama gücünü verir mi?",
        "Çeyrek saatte kullanılan enerji 20 × 0,25 = 5 kWh.",
        "Kalan üç çeyrek saatte 4 × 0,75 = 3 kWh eklenir.",
        "Toplam 8 kWh’yi bir saate böl. Ortalama güç 8 kW çıkar.",
        "İki sayının basit ortalaması 12 kW olurdu. Yüksek güçte geçirilen süre daha kısa olduğu için iki sütuna eşit genişlik vermek sonucu büyütür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#tepe-saat\">Yoğun saatleri sıraya diz</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Yoğun saatleri sıraya diz",
        "id": "deney-tepe-saat",
        "predict": "Atölye 5 kW sınırını kaç saat aşıyor ve bu saatlerde sınırın üstünde kaç kWh tüketiyor?",
        "do": "Eşiği 5 kW’a getir. Sütunları sırala, sonra sınırı bir birim yükselt.",
        "observe": "Sıralama yeşil alanı değiştirmez. Eşiği yükselttiğinde dört yeşil parçadan ikisi kaybolur.",
        "explain": "Gücü sınıra eşit olan saatleri aşım saymıyoruz. İşin başka bir saate aktarılmadığını varsayıyoruz."
      },
      {
        "id": "deney-suresiz-guc",
        "title": "İlk sütunu ekle",
        "predict": "Süreyi sıfırdan altı saate çıkardığında hangi atölyenin sayacı daha hızlı ilerler?",
        "do": "Sürgüyü önce 0, sonra 6 saate getir. Her atölyenin toplamındaki artışı bul.",
        "observe": "İki sayaç da sıfırdan başlıyor. Altı saatlik seçimde ilk atölye 72 kWh, ikincisi 42 kWh gösteriyor.",
        "explain": "İlk altı saatte basamaklı yükün her saati ötekinden 5 kW daha yüksek. Altı saatle çarpınca 30 kWh fark çıkıyor."
      },
      {
        "id": "deney-en-agir-on-iki-saat",
        "title": "On ikinci saatin içeriği",
        "predict": "On iki saatin hepsini 12 kW ile çarpsan ne kadar fazla enerji sayarsın?",
        "do": "Sürgüyü 12 saate taşı. İlk altı yüksek sütuna orta sıradan kaç sütun eklendiğini bul.",
        "observe": "Altı saat 12 kW, altı saat 6 kW çekiliyor. Toplam 72 + 36 = 108 kWh. Sabit yükte toplam 84 kWh.",
        "explain": "On iki saatin tamamını tepe yükle çarpmak 144 kWh verir. Ortadaki altı sütuna gereksiz yere 6’şar kWh eklemiş olursun."
      },
      {
        "id": "deney-tam-gunluk-toplam",
        "title": "Öne geçen atölyeyi bul",
        "predict": "On sekiz saatin sonunda önde olan atölye gün bitince de önde kalır mı?",
        "do": "18 ve 24 saat değerlerini sırayla seç. Her seferinde iki sayacın farkını hesapla.",
        "observe": "On sekiz saatte 128 ve 126 kWh okuyorsun. Yirmi dört saatte ilk toplam 140, ikinci toplam 168 kWh oluyor.",
        "explain": "Son altı saatte ilk yük 2 kW, ikincisi 7 kW. Aradaki 5 kW fark altı saatte 30 kWh eder. Böylece 2 kWh’lik üstünlük 28 kWh’lik açığa dönüşüyor."
      }
    ]
  },
  "wow": [
    {
      "title": "Eşitlik iki işaretin arasında",
      "body": "On sekiz saatten sonra sabit yük, 2 kWh’lik açığı 5 kW farkla kapatır. Yüklerin basamak boyunca sabit kaldığı modelde 2/5 saat, yani 24 dakika sonra iki birikim eşitlenir."
    },
    {
      "title": "İki kareyi yer değiştir",
      "body": "Öğle saatindeki sütunu bir gece sütunuyla değiştir. Saat sırasına çizdiğin resim değişebilir. Büyükten küçüğe sıraladığın ikinci resim ise aynı kalır."
    },
    {
      "title": "Ortalama yükün yüksekliği",
      "body": "140 kWh’yi 24 saate eşit dağıtsan her saatte yaklaşık 5,83 kW çekerdin. Bu yükseklikte bir dikdörtgenin alanı basamakların toplam alanını verir."
    }
  ],
  "worked": {
    "title": "Motoru yavaşlatmak",
    "prompt": "İki saat 8 kW, iki saat 6 kW çeken motoru bu dört saat boyunca 5 kW ile sınırlarsan ne kadar enerji eksilir?",
    "steps": [
      "Sekizden beşe inince her saatte 3 kWh eksilir.",
      "Altıdan beşe iniş her saatte 1 kWh azaltır.",
      "İkişer saat için 2 × 3 + 2 × 1 = 8 kWh bulursun."
    ],
    "result": "Geri kalan saatler zaten sınırın altındaysa toplam kullanım 40’tan 32 kWh’a iner."
  },
  "misconceptions": [
    {
      "myth": "Sıralamadaki ilk saat gece yarısıdır.",
      "truth": "İlk sütun, günün en yüksek yüklerinden birini temsil ediyor. Başlama saati için eski sıraya dönmen gerekir."
    },
    {
      "myth": "Anlık tepeyi son sütunun toplamından okuyabilirim.",
      "truth": "Birikimli değer enerjiyi verir. Bir saatlik ortalama gücü bulmak için birikimdeki o saatlik artışı süreye bölmelisin."
    }
  ],
  "glossary": [
    {
      "term": "Yük-süre eğrisi",
      "definition": "Güç değerlerinin gerçekleşme süreleriyle büyükten küçüğe sıralanışı."
    },
    {
      "term": "Güç",
      "definition": "Enerjinin aktarılma veya kullanılma hızı."
    },
    {
      "term": "Birikimli enerji",
      "definition": "Seçilen zaman dilimlerinin enerji miktarları toplamı."
    },
    {
      "term": "Tepe yük",
      "definition": "İncelenen dönemin en yüksek güç gereksinimi."
    },
    {
      "term": "Zaman dizisi",
      "definition": "Ölçümleri gerçekleşme sırasıyla saklayan kayıt."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Aynı şebekeye bağlı iki atölyenin toplam yükünü araştır. Her birinin en yüksek saatini yan yana getirmeden önce bunların takvimde aynı saate denk gelip gelmediğine bak. İki yükü önce saat saat toplayıp sonra sıralamakla önce sıralayıp sonra toplamak nasıl farklı sonuçlar verir?"
    ],
    "topics": [
      "Yük-süre eğrisi",
      "Birikimli enerji",
      "Zaman dizisi"
    ]
  },
  "quiz": [
    {
      "question": "Sıralama sonunda ilk iki sütun 8 kW. Bu bilgi neyi kesinleştirir?",
      "options": [
        "Vardiya 8 kW ile başlamış",
        "En az iki saatte ortalama güç 8 kW olmuş",
        "İki tepe peş peşe gelmiş"
      ],
      "answer": 1,
      "explanation": "Her sütun bir saati temsil eder. Yük sırası saatler arasındaki zaman uzaklığını korumaz."
    },
    {
      "question": "Altı saat boyunca güç 12 kW’tan 10 kW’a indiyse günlük enerji kaç kWh azalır?",
      "options": [
        "2 kWh",
        "6 kWh",
        "12 kWh"
      ],
      "answer": 2,
      "explanation": "Her yoğun saatte 2 kWh azalma var. Altısının toplamı 12 kWh eder."
    },
    {
      "question": "Günde 7 kW sabit yükle çalışan atölye 24 saatte kaç kWh tüketir?",
      "options": [
        "168",
        "140",
        "84"
      ],
      "answer": 0,
      "explanation": "Güç her saatte aynı. 24 saatle 7 kW’ı çarparsan 168 kWh bulursun."
    }
  ],
  "next": [
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "İki atölyenin aynı anda çalışmasının şebekenin tepe yüküne etkisini incele."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç",
      "why": "Güç ile enerjiyi zaman üzerinden birbirine dönüştürmeyi başka örneklerde dene."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bilgi İdaresi · Yük faktörü",
      "url": "https://www.eia.gov/tools/glossary/index.php?id=Load_factor",
      "note": "Ortalama yük ve tepe yük gibi kavramların tanımlarını verir."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "12 kW": {
      "at": 320,
      "question": "İlk altı sütunun kaç tuğlası var? Bu sütunların üst sırada peş peşe gelmesi gerekir miydi?",
      "description": "Alt sırada altı sarı sütun var. Altışar tuğladan 36 tuğla, yani 72 kWh ediyor. Üstte aynı sütunlar günün farklı yerlerine dağılmış."
    },
    "10 kW": {
      "at": 320,
      "question": "Sarı sütunların boyu birer tuğla azalınca alttaki ilk altı saatin toplamı kaç kilovatsaat düştü?",
      "description": "Alt sırada beşer tuğlalı altı sarı sütun 60 kWh gösteriyor. Her sütundan 2 kWh eksilince toplam 12 kWh azaldı."
    }
  },
  "reading": {
    "question": "Elektrik sayacından motorların kaçta çalıştığını öğrenebilir misin?",
    "intro": "Bir atölyenin sekiz saatlik çizelgesini kestin. Her kartta o saatin ortalama gücü var. Kartları en yüksekten başlayarak dizdin ama saat numaralarını yazmayı unuttun. Hangi soruları hâlâ yanıtlayabilirsin?",
    "lens": "Sarı sütunların yerini izle. Her birini aynı genişlikte tutarak taşıdığında kaç enerji tuğlası yer değiştirdi?",
    "practice": "Sınırı aşan bölümleri topla",
    "takeaway": "Yük-süre eğrisinin altında kalan alan enerjiyi verir. Bir düzeyin kaç saat aşıldığını bulabilirsin. Bu saatlerin peş peşe gelip gelmediğini anlamak için zaman sırasını saklamalısın."
  }
};
