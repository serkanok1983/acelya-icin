window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ibre-ve-cetvelde-paralaks"] = {
  "slug": "ibre-ve-cetvelde-paralaks",
  "predict": "İbre ile cetvelin arası 5 mm. Dik bakıştan 45° ayrıldığında okuma sıfırın hangi tarafında, kaç milimetre uzağında olacak?",
  "transfer": {
    "prompt": "Bir duvar saatinin yelkovanı kadrandan biraz uzakta. Yan koltuğa kaydığında ucun gösterdiği dakika çizgisi değişiyor. Saatin tasarımında neyi değiştirirdin?",
    "answer": "Yelkovanı kadrana yaklaştırırdım. Bakış açısı değiştiğinde gözünden yelkovanın ucuna uzanan doğrunun kadranı kestiği nokta daha az kayar. Böylece farklı koltuklardan yapılan okumalar birbirine yaklaşır."
  },
  "title": "İbre ile Cetvel Arasında Paralaks",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İbre yerinden oynamıyor. Başını sağa eğince okuduğun değer hangi yöne kayar? Bakış çizgisini cetvele kadar izle.",
  "hook": "Arkadaşın cetvelde sağdaki çizgiyi, sen soldakini okuyorsun. İbre hiç kıpırdamadıysa ikinizin de gördüğünü tek bir çizimle açıklayabilir misin? Gözünü ibrenin tam üzerine getirdiğinde hangi çizgiyi seçersin?",
  "bigIdea": "Gözünle ibrenin ucundan geçen doğru, cetveli okuduğun noktada keser. Gözünü sağa kaydırınca bu nokta sola gider. İbreyle cetvel arasındaki açıklık büyüdükçe aynı bakış açısında kayma da büyür.",
  "story": [
    "Bir cetvelin üzerine ince bir çubuk tut. Ucunu sıfır çizgisinin tam 5 mm üzerinde sabitle. Cetvele dik baktığında uçla sıfır aynı hizada görünür. Başını sağa kaydırdığında ikisi ayrılır. Bir arkadaşından karşı tarafa geçip aynı cetveli okumasını iste. İki iz arasındaki uzaklığı cetvelin çizgileriyle ölçebilirsiniz.",
    "Bu kez gözden çubuğun ucuna hayalî bir doğru çiz. Aynı yönde devam edersen cetvele sıfırın solunda varırsın. Deneyde açının işaretini bu son parçanın yönüne göre seçiyoruz. Sağa doğru ilerliyorsan açı pozitif, sola doğru ilerliyorsan negatiftir."
  ],
  "core": [
    {
      "heading": "İki düzlem",
      "body": "Paralaks, bakış yeri değişince yakındaki bir işaretin daha uzaktaki ölçeğe göre yer değiştirmiş görünmesidir. Burada yakın işaret ibrenin ucu, uzaktaki ölçek cetveldir."
    },
    {
      "heading": "Dik üçgeni kur",
      "body": "İbrenin ucundan cetvele bir dik indir. Bu dikmenin uzunluğu 5 mm. Cetvel üzerindeki öteki kenar, gördüğün çizgiyle sıfır arasındaki farktır. Dikten ölçülen yönlü açı θ ise kayma 5 mm × tan θ olur."
    },
    {
      "heading": "İşareti seç",
      "body": "Sağdan bakışta gözden ibreye giden doğru sola yönelir. Bu derste sağdan 45° bakmak −45° ayarına, soldan 45° bakmak +45° ayarına karşılık gelir. Her iki durumda da kaymanın büyüklüğü 5 mm’dir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">İbre ve açı sürgüsüne dön</a>. Açı, gözden ibreye doğru bakarken düşeyden ne kadar saptığını gösterir. Cetvelde sağ yönü pozitif alıyoruz.",
    "experiments": [
      {
        "id": "deney-soldan-okuma",
        "title": "Göz sağda, iz solda",
        "predict": "Gözün sağdayken bakış doğrusu dikle 45° yapıyor. Sıfırdan kaç milimetre uzakta ve hangi yönde okursun?",
        "do": "Açıyı −45° yap. Doğruyu ibre ucunun ötesine, cetvele kadar uzat.",
        "observe": "Cetveldeki işaret sıfırın 5 mm solunda. Kayma −5 mm.",
        "explain": "Dik üçgenin dar açıları 45’er derece olduğundan iki dik kenarı eşit. Düşeydeki 5 mm açıklık, yatayda 5 mm kayma verir."
      },
      {
        "id": "deney-dik-bakis",
        "title": "Dik bakış",
        "predict": "İbreyle cetvel arasında hâlâ boşluk varsa hangi açıda okuma sıfır olur?",
        "do": "Açıyı −45°’den 0°’ye getir. Kesişim noktasının izini sür.",
        "observe": "Göz, ibre ucu ve sıfır çizgisi aynı doğruya gelir. Kayma 0 mm’dir.",
        "explain": "Boşluk tek başına okumayı kaydırmaz. Bakış cetvele dik olduğunda yatay bileşen kaybolur."
      },
      {
        "id": "deney-sagdan-okuma",
        "title": "Karşı taraftan bak",
        "predict": "Gözün bu kez solda. Önceki −45° okumasıyla yeni +45° okuması arasında kaç milimetre bekliyorsun?",
        "do": "+45°’yi seç. Gördüğün değerden sağdan bakışta bulduğun değeri çıkar.",
        "observe": "Yeni okuma +5 mm. İki okuma arasındaki fark 5 − (−5) = 10 mm.",
        "explain": "Eşit büyüklükteki ters açılar, sıfırın iki yanında eşit uzaklıktaki çentikleri gösterir. Bu nedenle iki okumanın orta noktası sıfırdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynalı kadran",
      "body": "İbrenin arkasında ince bir ayna varsa gözünü ibreyle görüntüsü örtüşene kadar kaydır. Bu hizalama, bakışın aynaya dik olup olmadığını anlamana yardım eder."
    },
    {
      "title": "Açıklığı yarıya indir",
      "body": "İbreyi cetvele 2,5 mm kalıncaya kadar yaklaştır. Bakış aynı kaldığında üçgenin iki dik kenarı da yarıya iner. 45°’deki kaymanın büyüklüğü artık 2,5 mm olur."
    },
    {
      "title": "İki okumanın ortası",
      "body": "+30° ile −30° okumaları birbirini dengeler. +30° ile −15° ise aynı uzaklıktaki karşılıklı çentiklere düşmez. İkisini ortalamak dik bakışın yerini tutmaz."
    }
  ],
  "worked": {
    "title": "İki okuma kaç çizgi ayrılır?",
    "prompt": "Cetvelin komşu çizgileri 1 mm aralıklı. İbre sıfırın 5 mm üzerindeyken +30° ve −30° ile yapılan okumalar kaç çizgi aralığı ayrılır?",
    "steps": [
      "Her iki açının tanjantının mutlak değeri 1/√3’tür. Kaymanın büyüklüğü 5/√3 mm, yaklaşık 2,887 mm olur.",
      "Bir okuma sıfırın sağında, öbürü solunda. Aradaki uzaklık 10/√3 mm’dir.",
      "Son adımda 1 mm’lik çizgi aralığına böl. İlk iki değeri yuvarlamadan hesapla."
    ],
    "result": "İki okuma yaklaşık 5,77 çizgi aralığı ayrılır. Yalnız tam çentiklere yuvarlarsan altı aralık sayarsın."
  },
  "misconceptions": [
    {
      "myth": "İbre sabitse herkes aynı değeri okur.",
      "truth": "İbreyle cetvel aynı düzlemde değilse iki gözlemci aynı uçtan geçen farklı doğrular izleyebilir."
    },
    {
      "myth": "Göz sağa giderse okuma da sağa kayar.",
      "truth": "Doğru, gözden ibreye ve sonra cetvele uzanır. Göz sağa giderken ibrenin ötesindeki kesişim sola kayar."
    }
  ],
  "glossary": [
    {
      "term": "Paralaks",
      "definition": "Bakış doğrultusu değiştiğinde farklı uzaklıktaki iki işaretin göreli yer değiştirmesi."
    },
    {
      "term": "Görüş doğrultusu",
      "definition": "Göz ile görünen işareti birleştiren düz çizgi."
    },
    {
      "term": "Düzleme normal",
      "definition": "Düzleme dik olan ve burada sıfır bakış açısını tanımlayan doğrultu."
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
      "Bazı kadranlarda ibrenin arkasına ince bir ayna konur. İbre görüntüsüyle çakışacak biçimde bakmak görüş doğrultusunu denetlemeye yardım eder. Yan kesitte ayna görüntüsünü de yerleştirerek bu yöntemin dik bakışı nasıl desteklediğini açıklayabilirsin."
    ],
    "topics": [
      "Paralaks",
      "Görüş doğrultusu",
      "Düzleme normal"
    ]
  },
  "quiz": [
    {
      "question": "İbre ölçeğe tamamen yaklaştırılırsa model ne öngörür?",
      "options": [
        "Geometrik kayma sıfıra iner",
        "Her açıda kayma iki kat artar",
        "İbrenin gerçek değeri ikiye bölünür"
      ],
      "answer": 0,
      "explanation": "Açıklık sıfıra ulaştığında görüş ışınının ikinci düzleme uzanan yatay yolu da sıfırdır."
    },
    {
      "question": "Dike göre +45° bakışta 5 mm açıklığın görünür kayması kaç mm olur?",
      "options": [
        "0 mm",
        "+5 mm",
        "+2,5 mm"
      ],
      "answer": 1,
      "explanation": "45 derecenin tanjantı birdir; kayma açıklık kadar olur."
    },
    {
      "question": "Bakış yönleri +15° ve −15° olduğunda iki kayma nasıldır?",
      "options": [
        "İkisi de pozitif ve eşittir",
        "Biri diğerinin iki katıdır",
        "Büyüklükleri eşit, işaretleri terstir"
      ],
      "answer": 2,
      "explanation": "Tanjant tek fonksiyondur ve bakışın işareti kaymanın yönüne geçer."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Paralaks ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Görüş doğrultusu yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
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
  "revision": "Aralık 2026"
};
