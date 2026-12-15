window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ozel-adlarda-yazim-varyantlari"] = {
  "predict": "Borç kaydında seçtiğin meslek, iki adın aynı kişiye ait olma ihtimalini nasıl etkiler?",
  "transfer": {
    "prompt": "Bir kitabın kapağında “S. Çelik”, ön sözünde “Selma Çelik” yazıyor. Başka bir kitapta da “S. Çelik” imzasını gördün. Dizininde bu üç adı nasıl ilişkilendirirsin?",
    "answer": "İlk kitaptaki imzaların aynı kişiye ait olduğunu eser içindeki görev ve atıflardan sınarsın. İkinci kitap için tek başına baş harf yeterli olmaz. Her yazımı kaynağıyla saklarsan yeni bir belge geldiğinde eşlemeyi düzeltebilirsin."
  },
  "slug": "ozel-adlarda-yazim-varyantlari",
  "title": "Özel Adlarda Yazım ve Kimlik Eşleme",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir harf yüzünden bir borç yanlış kişiye yazılabilir. Meryem ile Meriem’in kayıtlarında mahalleyi ve mesleği karşılaştır, hangi bilgiyi arayacağına karar ver.",
  "hook": "Meryem kâğıt satın almış. Meriem’in hanesine cilt bezi borcu yazılmış. Bu iki kaydı aynı kişiye bağlamadan önce hangi ayrıntıyı kontrol edersin?",
  "bigIdea": "Benzer adlar, incelenecek bir kayıt çifti bulmana yardım eder. Mahalle, meslek, tarih ve adresi karşılaştırarak bağı sınarsın. İlk yazımları korursan yeni kanıt geldiğinde kararını değiştirebilirsin.",
  "story": [
    "Bir kitapçının iki eski defterini dizine geçiriyorsun. İlk defterde Meryem iki deste kâğıt almış. İkincisinde Meriem bir cilt bezi borçlanmış. Bilgisayarda “Meryem” diye aradığında yalnız ilk kaydı görüyorsun. Öteki adın dördüncü harfi farklı.",
    "İki adı aynı biçimde yazmak cazip. Böylece tek aramada hem kâğıdı hem cilt bezini bulabileceksin. Ama aynı mahallede iki ciltçi varsa birinin borcu ötekinin adına geçebilir. Bir arama kolaylığı, fark etmeden bir kimlik iddiasına dönüştü.",
    "İki kartı da olduğu gibi saklayıp aralarına bir soru işareti koyduğunu düşün. Şimdi ikinci karttaki mesleği değiştir. Bu küçük denemeyle ortak mahalleye ne kadar güvendiğini ve mesleğin kararında ne kadar payı olduğunu ayırabilirsin."
  ],
  "core": [
    {
      "heading": "Harfleri karşılaştır",
      "body": "Meryem ve Meriem yazımlarında dördüncü harf sırasıyla “y” ve “i”. Bir yazıcı aynı adı iki biçimde kaydetmiş olabilir. İki ayrı kişi de bu adları taşıyabilir. Yazım farkını olduğu gibi kopyalayarak iki olasılığı da açık tut."
    },
    {
      "heading": "Aynı mahallede kaç ciltçi var?",
      "body": "Bir ipucunun ayırt etme gücü çevresine bağlıdır. Yokuş Mahallesi’nde bir ciltçi varsa meslek benzerliği daha çok iş görür. Bir ciltçiler çarşısında ise aynı işi yapan çok sayıda kişi bulursun. Dönemin dükkân listesini aramanın nedeni bu."
    },
    {
      "heading": "Adı ve kişiyi ayrı kaydet",
      "body": "Bir yetke kaydında kişi için tercih edilen ad, başka yazılışlar ve ayırt edici bilgiler birlikte tutulabilir. Bu örnekte iki satıra ayrı kayıt numaraları ver. Eşleşme henüz belirsizse iki adı hangi gerekçeyle ilişkilendirdiğini bir notta belirt."
    }
  ],
  "lab": {
    "intro": "Önce iki adı farklı biçimleriyle dizine geçir. Birbirine bağlamak istediğin kayıtların yanına gerekçeni ve hâlâ ihtiyaç duyduğun bilgiyi ekle.",
    "experiments": [
      {
        "title": "Satış kaydı · ilk okuma",
        "predict": "İlk defterdeki müşteriyi yeniden bulmak için adı dışında neleri kaydedersin?",
        "do": "“Satış kaydı”nı seç. Alınan malı bir yana, kişiyi tanıtan sözcükleri başka bir yana yaz.",
        "observe": "Yokuş Mahallesi ile ciltçilik müşteriyi tanıtmaya yardım ediyor. İki deste kâğıt bu alışverişin miktarı.",
        "explain": "İkinci alışverişte alınan mal değişebilir. Bu yüzden mal adının aynen tekrarlanmasını beklemeye gerek yok."
      },
      {
        "title": "Borç kaydı · karşılaştırma",
        "predict": "İki kaydı yan yana getirdiğinde ilk yazım farkı hangi harfte ortaya çıkar?",
        "do": "“Borç kaydı”nı aç. İki adı soldan sağa oku. Sonra yan yana görünümde mahalle ve mesleği karşılaştır.",
        "observe": "İlk üç harf aynı. Ardından “y” ve “i” geliyor. İki kartta da aynı mahallede ciltçilik yazılı.",
        "explain": "Ortak bilgiler bir bağ düşündürüyor. Kaç ciltçinin bu özellikleri taşıdığını öğrenirsen eşleşmenin gücünü daha iyi tartabilirsin."
      },
      {
        "title": "Yetke kaydı · sınır",
        "predict": "Borç kartında terzi yazsaydı iki kaydın farklı kişilere ait olduğuna hemen karar verir miydin?",
        "do": "Animasyonda “Terzi”yi seç. Kayıtların aynı gün ve yirmi yıl arayla yazıldığı iki ayrı durum düşün.",
        "observe": "Ortak mahalle yerinde kalıyor. Tarih farkını sınayacak gün ya da yıl bilgisi bu iki kartta yok.",
        "explain": "Zaman aralığı uzadığında bir kişinin mesleğini değiştirmiş olabileceğini de araştırmak istersin."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir harflik arama",
      "body": "Meryem diye bire bir arama yaptığında Meriem sonucunu kaçırırsın. İki yazımı da aramak erişimi artırır. Bulduğun her kaydı tek kişiye bağlamak ise ayrı bir karardır."
    },
    {
      "title": "Bir mahalle, iki anlam",
      "body": "Yokuş Mahallesi bir defterde iş yerini, ötekinde ev adresini gösterebilir. İki sütunu karşılaştırmadan önce başlıkları ve defterlerin düzenlenme amacını incele."
    },
    {
      "title": "Kopyalanan yanlış",
      "body": "İkinci defter birinciden kopyalandıysa aynı meslek bilgisi iki kez yazılmış olabilir. Kayıtların nasıl oluştuğunu öğrenmek, kaç bağımsız ipucun olduğunu da değiştirir."
    }
  ],
  "worked": {
    "title": "İki ayrı N. Kaya",
    "prompt": "Aynı yıl bir derginin iki sayısında “N. Kaya” imzalı yazılar var. İlk yazar listesinde Nermin Kaya, ikincisinde Nevin Kaya yer alıyor. Dizini nasıl hazırlarsın?",
    "steps": [
      "İki imzayı da sayı ve sayfa bilgisiyle kaydet. Baş harfin iki ada da uyduğunu göster.",
      "Her yazıyı kendi sayısındaki içerik listesiyle karşılaştır. Tam adı doğrudan yazı başlığına bağlayan bir satır ara.",
      "Bağ kurulana kadar her yazının yanına olası adı ve dayandığın listeyi belirt."
    ],
    "result": "İki imzayı ayrı tutarım. Bir sayının genel yazar listesi, listedeki kişinin hangi yazıyı yazdığını her zaman göstermeyebilir."
  },
  "misconceptions": [
    {
      "myth": "Adı aynı yazılan iki satırı birleştirebilirim.",
      "truth": "Aynı adı taşıyan kişiler bulunabilir. Aynı dükkân numarası veya tutarlı bir tarih dizisi gibi başka bir ipucu ara."
    },
    {
      "myth": "Farklı meslekler her durumda iki kişiyi gösterir.",
      "truth": "Tarihleri bilinmeyen kayıtlar arasında yıllar geçmiş olabilir. Bir kişi zaman içinde iş değiştirmiş ya da birden çok iş yapmış olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Ad varyantı",
      "definition": "Aynı adın farklı belgelere geçen yazılış biçimlerinden biri."
    },
    {
      "term": "Kimlik eşleme",
      "definition": "Farklı kayıtlardaki ifadelerin aynı varlığa ait olup olmadığını araştırma."
    },
    {
      "term": "Yetke kaydı",
      "definition": "Bir kişi veya yer için ad biçimlerini ve onu ayırt eden bilgileri toplu tutan kayıt."
    },
    {
      "term": "Tanık",
      "definition": "Bir metnin belirli bir yerdeki okumasını koruyan yazılı kaynak."
    },
    {
      "term": "Editör",
      "definition": "Yayıma hazırladığı metin için seçimini ve bu seçimin dayanağını açıklayan kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Ad varyantı",
      "Kimlik eşleme",
      "Yetke kaydı"
    ],
    "body": [
      "Bir sınıf dizininde iki eşleme kuralını dene. İlk kural yalnız adın harflerine, ikincisi ortak adresle mesleğe baksın. Kimliği başka bilgilerle doğrulanmış birkaç örnekte hangi kuralın aynı kişiyi ikiye ayırdığını, hangisinin iki kişiyi yanlışlıkla birleştirdiğini say. Arama yaparken ve borç kaydı tutarken bu iki hata neden farklı önem taşıyabilir?"
    ]
  },
  "quiz": [
    {
      "question": "İki karttaki adlar nerede ayrılıyor?",
      "options": [
        "Dördüncü harfte",
        "İlk harfte",
        "Son iki harfte"
      ],
      "answer": 0,
      "explanation": "Meryem ve Meriem adlarında “Mer” ortak. Ardından “y” ve “i” geliyor."
    },
    {
      "question": "Hangisi ortak mesleğin ayırt etme gücünü azaltır?",
      "options": [
        "Aynı dükkân numarasının bulunması",
        "Mahallede çok sayıda ciltçi bulunması",
        "Adların farklı defterlerde olması"
      ],
      "answer": 1,
      "explanation": "Çok sayıda kişi bu mesleği yapıyorsa aynı mesleği paylaşan farklı kişilere rastlamak kolaylaşır."
    },
    {
      "question": "Yeni bir bulguya göre kimlik eşlemesini düzeltmeyi ne kolaylaştırır?",
      "options": [
        "İki adı aynı yazıma çevirmek",
        "İlk kartı silip borcu ikinciye taşımak",
        "İki özgün kaydı ve bağın gerekçesini saklamak"
      ],
      "answer": 2,
      "explanation": "Özgün bilgiler korununca yanlış bağlantıyı kaldırabilir ve her kaydı kendi kaynağından yeniden inceleyebilirsin."
    }
  ],
  "next": [
    {
      "href": "siir-cozumleme.html",
      "title": "Şiir Çözümleme",
      "why": "Metindeki bir tercihin sözcük ve dize sınırına etkisini incele."
    },
    {
      "href": "akademik-yazma-ve-kaynak-kullanimi.html",
      "title": "Akademik Yazma",
      "why": "Bir editör kararını hangi kaynağa dayandırdığını belirt."
    }
  ],
  "sources": [
    {
      "title": "TEI P5 · Kişi adları",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-persName.html",
      "note": "Bir kişi adının metinde geçtiği yeri ve özgün yazılışını nasıl kaydedebileceğini incele."
    },
    {
      "title": "TEI P5 · Adlar, tarihler, kişiler ve yerler",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ND.html",
      "note": "Belgedeki adlarla kişiler hakkındaki bilgileri birbiriyle ilişkilendirmenin farklı yollarını karşılaştır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Ciltçi": {
      "at": 945,
      "question": "Adların yazılışı farklıyken hangi iki satırda eşitlik işareti var?",
      "description": "Üstte “y” ve “i” harfleri ayrılıyor. Yokuş Mahallesi ile ciltçilik satırları iki kartta da aynı."
    },
    "Terzi": {
      "at": 931,
      "question": "Meslek satırında iki ayrı sözcük görünürken hangi ortak bilgi kaldı?",
      "description": "Borç kartına terzi yazılmış. Satış kaydında ciltçi yazıyor. Mahalle satırında hâlâ eşitlik işareti var."
    }
  }
};
