window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["saydam-boya-katmanlari"] = {
  "slug": "saydam-boya-katmanlari",
  "title": "Saydam boya katmanlarının sırası",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki yarı saydam kat bütün beyazı örter mi? Örtücülüğü %80 yap. Üstteki rengi değiştirirken beyaz şeridin boyunu izle.",
  "hook": "İki yarı saydam kat bütün beyazı örter mi? Beyaz zeminin üzerine iki renk sürüyorsun. Her biri alttakinin yarısını gizliyor. İkinci fırça ilkinde kalan beyazın ne kadarını örtebilir?",
  "predict": "İkisi de %58 örtücü olan bir mavi, bir sarı izin sırasını ters çevirince hangi noktalar renk değiştirir?",
  "transfer": {
    "prompt": "Birinci kat %60, ikinci kat %25 örtüyor. Zemin payını değiştirmeden sıralarını tersine çevirebilir misin?",
    "answer": "%40 × %75 = %30 kalır. Çarpanların sırasını değiştirsem de aynı payı bulurum. Üstte kalan rengin katkısı ise değişir."
  },
  "bigIdea": "Her yeni kat altta gördüğü rengin bir bölümünü geçirir. Zeminden gelen payı bulmak için geçirgenlikleri çarp. En üstteki renk bir sonraki katla örtülmez.",
  "story": [
    "Bir dijital afişe çapraz iki fırça izi attığını düşün. Sarı sağdan, mavi soldan geliyor. İlk kopyada sarıyı bitirip üzerine mavi çekiyorsun. İkinci kopyada renklerin yerini, saydamlığını ve biçimini koruyup yalnızca katmanların sırasını değiştiriyorsun.",
    "Arkadaşına afişin yalnızca tek renkli uçlarını göster. Hangi kopyada mavinin üstte olduğunu ayırt edebilir mi? Şimdi ortadaki kesişimi aç. Aynı iki uç arasındaki bu küçük bölge, resmin yapılma sırasını ele veren bir kayıt gibi çalışıyor.",
    "Fırça izlerini düz dikdörtgenlere dönüştürdüğünde de aynı etkiyi bulursan ayrıntılı kenarlar olmadan da farkı açıklayabilirsin. Atölyedeki karşılaştırma bu yüzden yalın. İki şeklin ortak alanını bir parmağınla örtüp açarak hangi kanıtın kaybolduğunu sınayabilirsin."
  ],
  "core": [
    {
      "heading": "Bir noktada kaç iz var?",
      "body": "Soldaki mavi uçta yalnızca mavi ve zemin var. Sağdaki sarı uçta yalnızca sarı ve zemin var. Ortada ise iki boya da aynı noktaya değiyor. Sıranın etkisini araştırırken uçları sabit kalan karşılaştırma noktaları olarak kullan."
    },
    {
      "heading": "İlk rengin payını izle",
      "body": "İlk katman bir noktadaki rengin %58’ini belirler. İkincisi gelince önceki görünümün %42’si korunur. İlk rengin son payı 0,58 × 0,42 = 0,2436 olur. Zeminin iki katmandan kalan payı 0,42 × 0,42 = 0,1764’tür."
    },
    {
      "heading": "Ekrandan boya kutusuna",
      "body": "Burada normal birleştirme kipinde, opak bir zemin üzerinde renk bileşenlerinin sayısal ağırlıklarını izliyorsun. Kâğıt üzerinde aynı iki boyayı sürersen emilim ve pigmentlerin ışığı saçması da devreye girer. Sayısal ağırlıkları boya miktarı diye okuyamazsın."
    },
    {
      "heading": "Şeridi bir bütüne tamamla",
      "body": "Pay şeridindeki ilk parça üstteki boya, ikincisi alttaki boyadan görünen bölüm. Beyaz parça iki kattan da geçen zemin. Bu üçünü topladığında bütün şeridi elde edersin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İlk rengin ne kadarı kaldı?</strong>",
        "Önce %60 örtücü mavi, ardından %25 örtücü sarı sürüyorsun. Üstte olmasına rağmen sarının payı mavininkinden küçük olabilir mi?",
        "Sarı son görünümün %25’ini alır. Önceki görünümün %75’i kalır.",
        "Mavi başlangıçta %60 paya sahipti. Son payı 0,60 × 0,75 = 0,45 olur.",
        "Zemin için 0,40 × 0,75 = 0,30 kalır. Üç payın toplamı %100 eder.",
        "Mavinin payı %45, sarınınki %25, zeminin payı %30. Üst katın daha büyük pay alması iki iz aynı örtücülükteyken yaptığın karşılaştırmanın sonucuydu."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#boya-sirasi\">En alttaki beyazı bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "En alttaki beyazı bul",
        "id": "deney-boya-sirasi",
        "predict": "Renk değişirken kâğıdın görünen payı nasıl sabit kalır?",
        "do": "Örtücülüğü %80 yap. Üstteki rengi değiştirirken beyaz şeridin boyunu izle.",
        "observe": "İki kez %20 geçirildiğinde başlangıçtaki zeminden %4 kalır.",
        "explain": "Bu bir sayısal katman modelidir. Gerçek pigmentlerin ışığı soğurma ve saçma özelliklerini ayrıca ölçmek gerekir."
      },
      {
        "title": "Mavi üstte",
        "predict": "Soldaki mavi uçtan ortaya ilerlerken sarının başladığı yeri nereden anlarsın?",
        "do": "Mavi üstte görünümünü seç. Mavi alanın ortasından sağa yatay bir çizgi izlediğini düşün.",
        "observe": "Kesişime girerken mavi görünüm değişiyor. Sarı iz, mavinin bitiminden önce seçilmeye başlıyor.",
        "explain": "Mavi katman alttaki görünümün %42’sini geçiriyor. Altında sarı bulunan noktayla yalnızca zemin bulunan nokta farklı görünüyor.",
        "id": "deney-mavi-ustte-ilk-okuma"
      },
      {
        "title": "Sarı üstte",
        "predict": "Sarı üstteyken dikdörtgenlerin konumlarını eski görüntüden ayırt edebilir misin?",
        "do": "İki resmi yan yana aç. Önce üst sol köşeleri, sonra kesişimlerin tam ortalarını karşılaştır.",
        "observe": "Tek katlı köşe aynı mavi kalıyor. Ortada sarı daha baskın hâle geliyor.",
        "explain": "İki resimde de sınırlar aynı yerde. Kesişimde %58 pay alan renk değişince aynı biçim başka bir renk taşıyor.",
        "id": "deney-sari-ustte-karsilastirma"
      },
      {
        "title": "Katman sırası",
        "predict": "Mavinin tek başına olduğu köşe de değişseydi sıra değişikliği bunu açıklar mıydı?",
        "do": "Mavi üstte ve Sarı üstte seçenekleri arasında geçiş yap. Mavinin üst kenarına yakın bir noktayı izle.",
        "observe": "Sarı o noktaya hiç değmediği için mavi köşede renk değişimi yok.",
        "explain": "Tek katlı bölgede de fark görseydin örtücülük, zemin veya renk ayarı gibi ikinci bir değişkeni araştırman gerekirdi.",
        "id": "deney-katman-sirasi-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Yarım artı yarım",
      "body": "Örtücülüğü %50 olan iki katmandan sonra zeminin dörtte biri hâlâ görünür. İlk katmandan kalan yarının da yarısını korudun."
    },
    {
      "title": "Sıranın iz bırakmadığı kesişim",
      "body": "İki katmanda tam aynı maviyi kullan. Ton tek katlı uçlara göre derinleşebilir. Yine de üstte hangi mavi iz olduğunu kesişimin renginden ayıramazsın."
    },
    {
      "title": "Değişen piksellerin haritası",
      "body": "İki son görüntünün renk değerlerini nokta nokta karşılaştır. Tam uyuşan yerleri silersen iki fırça izinin ortasında yalnızca kesişimin biçimi kalır."
    }
  ],
  "worked": {
    "title": "İki kez yarıya indir",
    "prompt": "Her kat görünümün yarısını örtüyorsa üç bileşenin son payları nedir?",
    "steps": [
      "İlk katın ardından yarısı boya, yarısı zemin.",
      "İkinci kat iki payın da yarısını geçirir. İkisi de dörtte bire iner.",
      "Üstteki renk görünümün kalan yarısını sağlar."
    ],
    "result": "Üst kat %50, alt kat %25, zemin %25. Renk sırasını ters çevirdiğinde en büyük pay el değiştirir."
  },
  "misconceptions": [
    {
      "myth": "İki katın örtücülüklerini toplarsam zeminin görünür payını bulurum.",
      "truth": "İkinci kat, ilkinden sonra kalan zemin payını azaltır. %58 örtücülükteki iki kattan sonra zemin %17,64 pay taşır."
    },
    {
      "myth": "Üstteki rengin payı her zaman daha büyüktür.",
      "truth": "Farklı örtücülüklerde ince bir üst kat, alttaki daha örtücü rengin geniş bir payını koruyabilir."
    }
  ],
  "glossary": [
    {
      "term": "Örtücülük",
      "definition": "Bir katmanın altındaki görünümü ne ölçüde kapattığını belirten özellik."
    },
    {
      "term": "Kesişim bölgesi",
      "definition": "İki biçimin de örtmüş olduğu ortak yüzey parçası."
    },
    {
      "term": "Katman sırası",
      "definition": "Görüntü öğelerinin alttan üste hangi dizilişle birleştirildiği."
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
      "Örtücülük",
      "Kesişim bölgesi",
      "Katman sırası"
    ],
    "body": [
      "Bilgisayar grafiğinde bu hesabı her renk kanalı için ayrı yaparsın. İki katın sırasını değiştirdiğinde sonuçlardaki farkı hesapla. Örtücülüklerden biri sıfırken veya iki renk aynıyken neden fark kalmadığını bu yolla gösterebilirsin."
    ]
  },
  "quiz": [
    {
      "question": "İki katın her biri %90 örtüyor. Beyazın payı kaçtır?",
      "options": [
        "%10",
        "%1",
        "%20"
      ],
      "answer": 1,
      "explanation": "Her geçişte payın onda biri kalır. İki geçişin ardından yüzde bir kalır."
    },
    {
      "question": "İki kat da %50 örtücü. İlk rengin son görüntüdeki payı ne kadar?",
      "options": [
        "%25",
        "%50",
        "%75"
      ],
      "answer": 0,
      "explanation": "Başlangıçtaki yarım paydan ikinci katın bıraktığı yarısı kalır. 0,50 × 0,50 = 0,25."
    },
    {
      "question": "Kesişimde iki farklı rengin sırasını değiştirdin. Her birinin örtücülüğü sabit. Hangi pay kesinlikle korunur?",
      "options": [
        "Mavinin payı",
        "Sarının payı",
        "Zeminin payı"
      ],
      "answer": 2,
      "explanation": "Zeminin görünür payı iki katın geçirdiği oranların çarpımıdır. Çarpanların sırası değeri değiştirmez."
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
      "title": "National Gallery of Art · Renk",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-color",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    },
    {
      "title": "W3C · Compositing and Blending, Source Over",
      "url": "https://www.w3.org/TR/compositing-1/#porterduffcompositingoperators_srcover",
      "note": "Üst rengin alttaki görünümle hangi ağırlıklarla birleştiğini tanımlayan model."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 710,
      "question": "İkinci izler ortayı geçtiğinde iki resmin hangi bölümünde farklı bir ton gördün?",
      "description": "Mavi ve sarı iki resmin ortasında da kesişti. Soldaki kesişim maviye, sağdaki sarıya yakın."
    },
    "Kılavuzları göster": {
      "at": 710,
      "question": "Alttaki şeritlerin hangi bölümü aynı genişlikte kalırken renk değiştirdi?",
      "description": "İki şeritte de ilk bölüm %58 genişlikte. Bu bölüm solda mavi, sağda sarı."
    }
  },
  "reading": {
    "question": "İki yarı saydam kat bütün beyazı örter mi?",
    "intro": "Beyaz zeminin üzerine iki renk sürüyorsun. Her biri alttakinin yarısını gizliyor. İkinci fırça ilkinde kalan beyazın ne kadarını örtebilir?",
    "lens": "İki resmin kesişen bölgelerini karşılaştır. Bir tek fırçanın geçtiği uçları renk örneği olarak kullan.",
    "practice": "Zeminin payını ölç",
    "takeaway": "Her yeni kat altta gördüğü rengin bir bölümünü geçirir. Zeminden gelen payı bulmak için geçirgenlikleri çarp. En üstteki renk bir sonraki katla örtülmez."
  }
};
