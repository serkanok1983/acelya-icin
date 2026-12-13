window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ibre-ve-cetvelde-paralaks"] = {
  "slug": "ibre-ve-cetvelde-paralaks",
  "predict": "Gözünü yana kaydırınca cetveldeki kesişim ibrenin hangi tarafına düşecek?",
  "transfer": {
    "prompt": "Bir duvar saatinin yelkovanı kadrandan biraz uzakta. Yan koltuğa kaydığında ucun gösterdiği dakika çizgisi değişiyor. Saatin tasarımında neyi değiştirirdin?",
    "answer": "Yelkovanı kadrana yaklaştırırdım. Bakış açısı değiştiğinde gözünden yelkovanın ucuna uzanan doğrunun kadranı kestiği nokta daha az kayar. Böylece farklı koltuklardan yapılan okumalar birbirine yaklaşır."
  },
  "title": "İbre ile Cetvel Arasında Paralaks",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı ibreyi sağdan ve soldan okuyan iki kişi neden farklı çizgiler seçebilir?",
  "hook": "Aynı ibreyi sağdan ve soldan okuyan iki kişi neden farklı çizgiler seçebilir?",
  "bigIdea": "İbre ile ölçek arasındaki açıklık ve görüş açısı birlikte görünür kaymayı belirler; dik bakışta kayma sıfırdır.",
  "story": [
    "Bir ibre, üzeri işaretli düz ölçeğin 5 mm önünde duruyor. Ölçeği yandan görünce görüş ışını ibrenin arkasında başka bir çizgiyle kesişiyor. Modelde açının işareti görünür kaymanın yönünü belirler. Sıfır açı dik bakıştır.",
    "İbre ve ölçek aynı düzlemde olsaydı bu geometrik kayma kaybolurdu. Atölye gözün odaklanmasını, kalın çizgiyi ve ibrenin salınımını modellemez. Açı düzlemin yüzeyinden ölçülüyorsa önce dike göre açıya dönüştür."
  ],
  "core": [
    {
      "heading": "Paralaks",
      "body": "Yan kesitte ibre ile ölçek arası açıklık bir dik kenar, görünür kayma öteki dik kenardır. Dike göre bakış açısı θ için kayma = 5 tan θ olur. Bakış yönünü ters çevirerek büyüklüğün ve işaretin başına geleni ayır."
    },
    {
      "heading": "Görüş doğrultusu",
      "body": "Açı +30° iken tan 30° yaklaşık 0,577'dir. 5 mm açıklıkla çarpınca +2,89 mm kayma bulunur. Açıyı −30° yapınca aynı büyüklük ters işaret alır; iki okuma arasındaki açıklık yaklaşık 5,77 mm'dir. Açıklık sıfıra ulaştığında görüş ışınının ikinci düzleme uzanan yatay yolu da sıfırdır."
    },
    {
      "heading": "Düzleme normal",
      "body": "45 derecenin tanjantı birdir; kayma açıklık kadar olur. Tanjant tek fonksiyondur ve bakışın işareti kaymanın yönüne geçer. İbre ve ölçek aynı düzlemde olsaydı bu geometrik kayma kaybolurdu."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Aynı ibreyi sağdan ve soldan okuyan iki kişi neden farklı çizgiler seçebilir?",
    "experiments": [
      {
        "title": "Soldan okuma",
        "predict": "“Dik doğrultudan bakış açısı” için -45 ° seçildiğinde görünür konum kayması için hangi değeri beklersin?",
        "do": "“Dik doğrultudan bakış açısı” sürgüsünü ilk konuma (-45 °) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Bakış sırasıyla okunduğunda okuma kayması (mm) için tabloda şu değerler görülür: Dik bakış → 0 mm, Seçili bakış → -5 mm. Hesabın sonucu -5 mm.",
        "explain": "Açıklık sıfıra ulaştığında görüş ışınının ikinci düzleme uzanan yatay yolu da sıfırdır. Açı +30° iken tan 30° yaklaşık 0,577'dir. 5 mm açıklıkla çarpınca +2,89 mm kayma bulunur. Açıyı −30° yapınca aynı büyüklük ters işaret alır; iki okuma arasındaki açıklık yaklaşık 5,77 mm'dir."
      },
      {
        "title": "Dik bakış",
        "predict": "Dik doğrultudan bakış açısı -45 ° yerine 0 ° olduğunda görünür konum kayması nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (-45 °) oku. Ardından 0 ° seçerek aynı göstergeyi karşılaştır.",
        "observe": "Görünür konum kayması ilk ayarda -5 mm, 0 ° seçildiğinde 0 mm. İki durumda da hesap kuralı aynı.",
        "explain": "Yan kesitte ibre ile ölçek arası açıklık bir dik kenar, görünür kayma öteki dik kenardır. Dike göre bakış açısı θ için kayma = 5 tan θ olur. Bakış yönünü ters çevirerek büyüklüğün ve işaretin başına geleni ayır."
      },
      {
        "title": "Sağdan okuma",
        "predict": "“Dik doğrultudan bakış açısı” için 45 ° seçildiğinde elde edeceğin görünür konum kayması hangi varsayıma bağlı kalır?",
        "do": "“Dik doğrultudan bakış açısı” sürgüsünde 45 ° seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "45 ° ayarında görünür konum kayması 5 mm olarak okunur. Başlangıç ayarındaki gösterge 0 mm idi.",
        "explain": "İbre ve ölçek aynı düzlemde olsaydı bu geometrik kayma kaybolurdu. Atölye gözün odaklanmasını, kalın çizgiyi ve ibrenin salınımını modellemez. Açı düzlemin yüzeyinden ölçülüyorsa önce dike göre açıya dönüştür."
      }
    ]
  },
  "wow": [
    {
      "title": "Paralaks ve başlangıç değeri",
      "body": "“Dik doğrultudan bakış açısı” için -45 ° seçildiğinde görünür konum kayması -5 mm. Açıklık sıfıra ulaştığında görüş ışınının ikinci düzleme uzanan yatay yolu da sıfırdır."
    },
    {
      "title": "Görüş doğrultusu ve karşılaştırma",
      "body": "Açı +30° iken tan 30° yaklaşık 0,577'dir. 5 mm açıklıkla çarpınca +2,89 mm kayma bulunur. Açıyı −30° yapınca aynı büyüklük ters işaret alır; iki okuma arasındaki açıklık yaklaşık 5,77 mm'dir."
    },
    {
      "title": "Düzleme normal ve yorum sınırı",
      "body": "İbre ve ölçek aynı düzlemde olsaydı bu geometrik kayma kaybolurdu. Atölye gözün odaklanmasını, kalın çizgiyi ve ibrenin salınımını modellemez. Açı düzlemin yüzeyinden ölçülüyorsa önce dike göre açıya dönüştür."
    }
  ],
  "worked": {
    "title": "İbre ile Cetvel Arasında Paralaks · hesabı kur",
    "prompt": "Dik bakış. Aynı ibreyi sağdan ve soldan okuyan iki kişi neden farklı çizgiler seçebilir?",
    "steps": [
      "Açı +30° iken tan 30° yaklaşık 0,577'dir.",
      "5 mm açıklıkla çarpınca +2,89 mm kayma bulunur.",
      "Açıyı −30° yapınca aynı büyüklük ters işaret alır; iki okuma arasındaki açıklık yaklaşık 5,77 mm'dir."
    ],
    "result": "İbre ile ölçek arasındaki açıklık ve görüş açısı birlikte görünür kaymayı belirler; dik bakışta kayma sıfırdır."
  },
  "misconceptions": [
    {
      "myth": "İbre ile ölçek arası uzaklık paralaksı etkilemez.",
      "truth": "Açıklık sıfıra ulaştığında görüş ışınının ikinci düzleme uzanan yatay yolu da sıfırdır. 45 derecenin tanjantı birdir; kayma açıklık kadar olur."
    },
    {
      "myth": "Gözün herhangi bir yön değiştirmesi okumayı hep büyütür.",
      "truth": "İbre ve ölçek aynı düzlemde olsaydı bu geometrik kayma kaybolurdu. Atölye gözün odaklanmasını, kalın çizgiyi ve ibrenin salınımını modellemez. Açı düzlemin yüzeyinden ölçülüyorsa önce dike göre açıya dönüştür."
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
