window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["baski-kalibinda-ters-goruntu"] = {
  "slug": "baski-kalibinda-ters-goruntu",
  "title": "Baskı kalıbında ters görüntü",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ok sola döndüğünde nokta neden hâlâ üstte? Altın noktayı merkeze taşı. Baskıyla yarım tur dönüşü karşılaştır.",
  "hook": "Ok sola döndüğünde nokta neden hâlâ üstte? Bir ok çizip üst köşesine nokta koydun. Damgayı kâğıda bastığında ok ters yöne bakıyor. Arkadaşın kâğıdı masada çevirerek aynı deseni yapabileceğini söylüyor.",
  "predict": "Baskıda ok sola baktığında kuyruk hizasındaki küçük nokta hangi köşeye geçmiş olacak?",
  "transfer": {
    "prompt": "Kalıpta yalnız merkeze yerleştirilmiş bir çember var. Bu iki işlemi ayırmak için nereye işaret koyarsın?",
    "answer": "Üst kenara yakın bir nokta eklerim. Düşey eksene göre yansıma üst payı korur. Yarım tur dönüşte nokta alt kenara yaklaşır."
  },
  "bigIdea": "Düşey eksene göre yansıma sağla solu değiştirir, yüksekliği korur. Yarım tur dönüşte yukarı ile aşağı da yer değiştirir.",
  "story": [
    "Bir sergi için yön kartı basıyorsun. Kalıba sağa bakan bir ok kestin. İlk deneme sola bakıyor. Arkadaşın “Kartı ters çeviririz,” diyor. Kartın üst köşesine küçük bir logo eklenecek olmasaydı bu çözüm akla yatardı. Logo yerini tutacak mı?",
    "Kalemle bir kâğıda sağa bakan ok çiz. Sol üst köşesine bir nokta koy. Kâğıdı masadan kaldırmadan yarım tur çevir. Ok artık sola, nokta sağ alta geçti. Şimdi ilk çizime dön ve kâğıdın arkasını ışığa tutarak desene öteki yüzden bak. Üst kenarı yukarıda tut. Nokta bu kez nereye gitti?",
    "Kalıbın boyalı yüzüyle kâğıt basılırken birbirine bakar. İkisini de görmek için ayırdığında bakış yönlerinden biri tersine döner. Animasyon bu ilişkiyi gösteren geometrik bir modeldir. Yandan görünüşte deseni bir çizgiye inmiş görmen, baskı sırasında mürekkebin sıkışıp daraldığı anlamına gelmez."
  ],
  "core": [
    {
      "heading": "Yönü sabitle",
      "body": "Önce kalıbın ve kartın üst kenarlarını işaretle. Baskıyı hangi kenarı yukarıda tutarak okuduğun önemlidir. Her iki üste aynı yönü verirsen sağ ile solun yer değiştirmesini tek başına izleyebilirsin."
    },
    {
      "heading": "Eksene uzaklık",
      "body": "Kalıbın ortasından geçen düşey doğruyu sıfır kabul et. Sağı artı, solu eksiyle göster. Yansıyan bir noktanın doğruya uzaklığı korunur ve işareti değişir. Yükseklik aynı kalır.",
      "formula": "(x, y) → (−x, y)",
      "formulaNote": "Burada x ve y merkezden ölçülüyor. Okun ucu +83’ten −83’e geçerken nokta hep aynı yatay çizgide kalır."
    },
    {
      "heading": "Yanıltıcı simetri",
      "body": "Okun üst ve alt yarıları birbirine çok benzer. Bu yüzden oku tek başına gördüğünde yarım turla yansımayı karıştırabilirsin. Üstteki nokta simetriyi bozar. Yarım turda alta gideceği için sana ikinci bir denetim sağlar."
    },
    {
      "heading": "Ölçüye bir yön ekle",
      "body": "Kalıp ile kâğıdı karşılaştırmadan önce ikisinin de üst kenarını işaretle. Yönü belirlemeden tuttuğun cetvel bir uzaklık verir ama bu uzaklığın hangi kenardan ölçüldüğünü sonraki okura anlatmaz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Logoyu kalıba yerleştir</strong>",
        "300 birimlik kartın sol kenarından 42, üstünden 18 birim içeride bir logo isteniyor. Tek doğrudan baskıda kalıbı nasıl hazırlarsın?",
        "Sol ve sağ kenarın birbirine karşılık geldiğini belirle. Baskıdaki 42 birim kalıpta sağdan ölçülür.",
        "Soldan ölçü istenirse 300 − 42 = 258 birim bulursun.",
        "Üst kenarlar aynı yönde. Yukarıdan 18 birim ölçüp kalıpta noktayı işaretle.",
        "Kalıptaki konum soldan 258, üstten 18 birim. Geriye doğru kontrol ettiğinde 300 − 258 = 42 elde edersin."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kalip-izi\">Kalıbı çevir, izi bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kalıbı çevir, izi bul",
        "id": "deney-kalip-izi",
        "predict": "Ters dönen bir okun doğrudan baskı mı, yarım tur dönüş mü olduğunu hangi ikinci izle anlarsın?",
        "do": "Altın noktayı merkeze taşı. Baskıyla yarım tur dönüşü karşılaştır.",
        "observe": "Ortadaki nokta iki durumda da soldan 50 mm uzakta. Okun yanındaki konumu değişir.",
        "explain": "Yalnız yatay cetvelde iki işlem aynı sonucu verir. Okun üstündeki iz düşey konumu da sınamana yarar."
      },
      {
        "title": "Kalıbın yüzü",
        "predict": "Desen baskıda hangi işaret sayesinde ayırt edilebilir?",
        "do": "“Kalıbın yüzü” ile başla. Okun ucunu ve noktanın kuyrukla ilişkisini tarif et.",
        "observe": "Uç sağda, nokta solda ve kuyruğun üstünde duruyor.",
        "explain": "Bir işaret yatay yönü, diğeri üst ve alt ayrımını sınamana yardım eder.",
        "id": "deney-kalibin-yuzu-ilk-okuma"
      },
      {
        "title": "Kâğıttaki iz",
        "predict": "Sola bakan baskıda nokta sağ alta inmiş olabilir mi?",
        "do": "“Kâğıttaki iz” görünümünde önce noktayı bul. Başlangıçtaki yüksekliğine bak.",
        "observe": "Nokta sağ üstte, okun ucu soldadır. Nokta yine kuyruğun üzerinde.",
        "explain": "Düşey eksene göre yansıma, noktanın üst kenara uzaklığını korur.",
        "id": "deney-kagittaki-iz-karsilastirma"
      },
      {
        "title": "Asimetri",
        "predict": "Aynı karta iki kez ayna işlemi uygularsan ne olur?",
        "do": "“Yan yana” ile baskıdaki noktanın yerine bak. Onu bir kez daha aynı eksenin karşı yanına taşı.",
        "observe": "İkinci yansımada nokta yeniden sol üstte, ok ucu sağdadır.",
        "explain": "Her aktarım yatay konumun işaretini değiştirir. İkinci işaret değişimi ilkini geri alır.",
        "id": "deney-asimetri-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Ters harfi elle yakala",
      "body": "Büyük bir F harfini kâğıda yazıp arkadan ışığa tut. Düşey gövdenin hangi tarafta kaldığına ve uzun kolun hâlâ üstte olup olmadığına bak."
    },
    {
      "title": "Sıfırda kalan iz",
      "body": "Düşey eksenin tam üstüne bir işaret yerleştir. Çevresindeki bütün desen yansırken bu işaretin yeri değişmez. Kayıt kontrolü için iyi bir sabit noktadır."
    },
    {
      "title": "Sayıyı gizleyen motif",
      "body": "Düşey simetri ekseni olan bir kalp çiz. Bir ve iki aktarımdan sonra aynı görünür. Aktarım sayısını izlemek için kalbin tek yanına küçük bir çentik ekle."
    }
  ],
  "worked": {
    "title": "Üst köşedeki yıldız",
    "prompt": "100 mm genişliğinde ve 60 mm yüksekliğinde bir kalıpta yıldız soldan 15, üstten 8 mm uzakta. Baskıda nerede görünür?",
    "steps": [
      "Sağ kenara kalan uzaklık 100 − 15 = 85 mm.",
      "Bu pay baskıda sol kenarla yıldız arasına geçer.",
      "Üst kenarın yönünü koruduğunda düşey uzaklık 8 mm kalır."
    ],
    "result": "Yarım tur çevirseydin üstten uzaklık 60 − 8 = 52 mm olurdu."
  },
  "misconceptions": [
    {
      "myth": "Sola bakan her ok bir yansımanın ürünüdür.",
      "truth": "Yarım tur dönüş de okun yönünü değiştirir. Noktanın üstte mi altta mı olduğuna bakmadan iki olasılığı ayıramazsın."
    },
    {
      "myth": "Kalın kâğıt baskı yönünü korur.",
      "truth": "Tek doğrudan aktarımda yönü yüzlerin karşı karşıya gelişi belirler. Kâğıdın kalınlığı bu geometrik ilişkiyi değiştirmez."
    }
  ],
  "glossary": [
    {
      "term": "Kalıp yüzü",
      "definition": "Baskı malzemesini taşıyarak doğrudan karşı yüzeye geçiren taraf."
    },
    {
      "term": "Ayna görüntüsü",
      "definition": "Yansımada sağ ve sol ilişkileri tersine dönen görünüm."
    },
    {
      "term": "Asimetri",
      "definition": "Bir şeklin iki yanının yansımada üst üste gelmemesi."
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
      "Kalıp yüzü",
      "Ayna görüntüsü",
      "Asimetri"
    ],
    "body": [
      "Bu iki dönüşümü koordinatlarla karşılaştır. Merkez etrafında yarım tur için hem x hem y işaret değiştirir. Düşey eksendeki yansımada yalnız x değişir. Üç noktayı saat yönünde işaretleyip her iki işlemi uygula. Noktaların dolaşım sırası hangi işlemde tersine döner?"
    ]
  },
  "quiz": [
    {
      "question": "Baskıda üst payı koruyan işlem hangisidir?",
      "options": [
        "Yarım tur dönüş",
        "Düşey eksene göre yansıma",
        "Yatay eksene göre yansıma"
      ],
      "answer": 1,
      "explanation": "Sağ ve sol birbirinin yerini alırken üst kenara uzaklık sabit kalır."
    },
    {
      "question": "Mürekkebi taşıyıp kâğıda aktaran bölüme ne ad verilir?",
      "options": [
        "Ayna görüntüsü",
        "Asimetri",
        "Kalıp yüzü"
      ],
      "answer": 2,
      "explanation": "Kalıp yüzü doğrudan kâğıda temas eder. Baskıdaki yönü anlamak için bu yüzü karşıdan incele."
    },
    {
      "question": "Bir damganın baskısında kulplu bir fincanın kulpu sağda olmalı. Tek aktarım yapacaksan kalıp yüzünde kulp nerede görünür?",
      "options": [
        "Kalıbın yüzüne karşıdan bakıldığında kulp solda görünmelidir.",
        "Kalıbı büyütmek sağa bakan oku sola çevirir.",
        "Kalın kâğıda baskı alınca okun yönü değişmez."
      ],
      "answer": 0,
      "explanation": "Baskıya bakarken görmek istediğin fincanı ve kulpunu çiz. Fincanın dikey orta çizgisine göre şeklin sağını soluyla değiştir."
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
      "title": "MoMA · Ağaç baskı",
      "url": "https://www.moma.org/collection/terms/woodcut",
      "note": "Ağaç kalıptan baskı tekniğini ve koleksiyondaki baskı örneklerini incele."
    },
    {
      "title": "National Gallery of Art · Biçim",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-shape",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 500,
      "question": "Sağdaki yüzü tam yandan gördüğünde ok ucu ile küçük noktanın hangi koordinatı aynı oldu?",
      "description": "Desen ortadaki düşey doğruya kadar daraldı. Uçla nokta aynı yatay konumda, farklı yüksekliklerde."
    },
    "Kılavuzları göster": {
      "at": 750,
      "question": "Uç eksenin hangi yanına geçti? Noktanın yüksekliği bu sırada değişti mi?",
      "description": "Kalıptaki uç +83’te. Dönen yüzün izdüşümünde uç yaklaşık −59’da. İki nokta aynı yatay kılavuz üzerinde duruyor."
    }
  },
  "reading": {
    "question": "Ok sola döndüğünde nokta neden hâlâ üstte?",
    "intro": "Bir ok çizip üst köşesine nokta koydun. Damgayı kâğıda bastığında ok ters yöne bakıyor. Arkadaşın kâğıdı masada çevirerek aynı deseni yapabileceğini söylüyor.",
    "lens": "Ok ucuyla noktayı birlikte izle. Nokta orta çizgiyi geçerken üst kenardan ne kadar uzaklaşıyor?",
    "practice": "İki dönüşümü ayır",
    "takeaway": "Düşey eksene göre yansıma sağla solu değiştirir, yüksekliği korur. Yarım tur dönüşte yukarı ile aşağı da yer değiştirir."
  }
};
