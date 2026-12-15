window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["baski-kalibinda-ters-goruntu"] = {
  "slug": "baski-kalibinda-ters-goruntu",
  "title": "Baskı kalıbında ters görüntü",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir okla küçük bir noktanın kalıptan kâğıda geçişini izle. İki işareti birlikte okuyarak ayna görüntüsünü yarım tur dönüşten ayır.",
  "hook": "Kâğıtta sola bakan bir ok istiyorsun. Sağa bakan kalıbı yarım tur döndürmekle aynı sonucu alır mısın? Okun üstündeki nokta karar vermene yardım edecek.",
  "predict": "Baskıda ok sola baktığında kuyruk hizasındaki küçük nokta hangi köşeye geçmiş olacak?",
  "transfer": {
    "prompt": "Bir damganın üzerindeki “R” harfini önce şeffaf bir ara yüzeye, ardından oradan kâğıda aktarıyorsun. Üst kenarlar aynı yönde tutulursa son harf nasıl görünür?",
    "answer": "İlk aktarımda harfin sağ ve sol tarafları yer değiştirir. İkinci aktarım aynı yansımayı bir kez daha uygular. Böylece kâğıda baktığında harfi başlangıçta damganın yüzünde gördüğün yönde okursun."
  },
  "bigIdea": "Temas eden iki yüzü karşıdan ve üst kenarları yukarıda tutarak karşılaştır. Tek aktarımda soldaki işaret sağa geçer, üstteki üstte kalır. Düzlemde yarım tur dönüşte ikisi de yer değiştirir.",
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
    }
  ],
  "lab": {
    "intro": "<a href='#atolye'>Kalıpla izi yan yana getir.</a> Okun ucunu parmağınla kapat. Sadece noktanın yerine bakarak hangi kartın baskı olduğunu bulmayı dene.",
    "experiments": [
      {
        "title": "Kalıbın yüzü · ilk okuma",
        "predict": "Desen baskıda hangi işaret sayesinde ayırt edilebilir?",
        "do": "“Kalıbın yüzü” ile başla. Okun ucunu ve noktanın kuyrukla ilişkisini tarif et.",
        "observe": "Uç sağda, nokta solda ve kuyruğun üstünde duruyor.",
        "explain": "Bir işaret yatay yönü, diğeri üst ve alt ayrımını sınamana yardım eder."
      },
      {
        "title": "Kâğıttaki iz · karşılaştırma",
        "predict": "Sola bakan baskıda nokta sağ alta inmiş olabilir mi?",
        "do": "“Kâğıttaki iz” görünümünde önce noktayı bul. Başlangıçtaki yüksekliğine bak.",
        "observe": "Nokta sağ üstte, okun ucu soldadır. Nokta yine kuyruğun üzerinde.",
        "explain": "Düşey eksene göre yansıma, noktanın üst kenara uzaklığını korur."
      },
      {
        "title": "Asimetri · sınır",
        "predict": "Aynı karta iki kez ayna işlemi uygularsan ne olur?",
        "do": "“Yan yana” ile baskıdaki noktanın yerine bak. Onu bir kez daha aynı eksenin karşı yanına taşı.",
        "observe": "İkinci yansımada nokta yeniden sol üstte, ok ucu sağdadır.",
        "explain": "Her aktarım yatay konumun işaretini değiştirir. İkinci işaret değişimi ilkini geri alır."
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
    "title": "Logoyu kalıba yerleştir",
    "prompt": "300 birimlik kartın sol kenarından 42, üstünden 18 birim içeride bir logo isteniyor. Tek doğrudan baskıda kalıbı nasıl hazırlarsın?",
    "steps": [
      "Sol ve sağ kenarın birbirine karşılık geldiğini belirle. Baskıdaki 42 birim kalıpta sağdan ölçülür.",
      "Soldan ölçü istenirse 300 − 42 = 258 birim bulursun.",
      "Üst kenarlar aynı yönde. Yukarıdan 18 birim ölçüp kalıpta noktayı işaretle."
    ],
    "result": "Kalıptaki konum soldan 258, üstten 18 birim. Geriye doğru kontrol ettiğinde 300 − 258 = 42 elde edersin."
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
      "question": "Kalıpla doğrudan baskısını üst kenarları yukarıda tutarak karşılaştırınca ne görürsün?",
      "options": [
        "Kalın kâğıda baskı alınca okun yönü değişmez",
        "Baskıdaki okun üst ve alt oranları korunurken ucu karşı yana geçer.",
        "Kalıbı büyütmek sağa bakan oku sola çevirir"
      ],
      "answer": 1,
      "explanation": "Okun ucu eksenin öte yanına geçer. Üstteki noktanın yüksekliği korunur."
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
  }
};
