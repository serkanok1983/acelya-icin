window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ozel-adlarda-yazim-varyantlari"] = {
  "predict": "Borç kaydında seçtiğin meslek, iki adın aynı kişiye ait olma ihtimalini nasıl etkiler?",
  "transfer": {
    "prompt": "Aynı ad ve meslek iki ayrı sokakta geçiyor. Hangi ek belge taşınma ihtimalini sınamana yardım eder?",
    "answer": "Önce iki kaydın tarihlerini karşılaştırırım. Ardından eski ve yeni adresi birlikte veren bir taşınma kaydı ararım. İki adresi birbirine bağlayan bu kayıt, sırf ad benzerliğinden güçlüdür."
  },
  "slug": "ozel-adlarda-yazim-varyantlari",
  "title": "Özel Adlarda Yazım ve Kimlik Eşleme",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir harf yüzünden birini gözden kaçırabilir misin? Lale adını ara. Mahalle ve mesleği ekledikten sonra Lâle yazımını da sonuçlara kat.",
  "hook": "Bir harf yüzünden birini gözden kaçırabilir misin? Bir atölyenin satış defterinde Meryem, borç defterinde Meriem yazıyor. İki kaydı hemen birleştirirsen iki ayrı insanın hesabını karıştırabilirsin. Ayrı tutarsan aynı kişinin izini kaybedebilirsin.",
  "bigIdea": "Arama sırasında adın olası yazımlarını birlikte tarayabilirsin. Sonuçları birleştirmeden önce yer, tarih ve mesleği karşılaştır. Özgün yazımları saklarsan kararı yeniden inceleyebilirsin.",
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
    },
    {
      "heading": "Aramaya giren, kayda kalan",
      "body": "Dizinde tek bir arama biçimi kullanmak aynı adın farklı yazımlarını yan yana getirir. Belgeyi aktarırken ise her kaydın kendi yazımını tut. Böylece kimlikleri eşleştirirken hangi harfi yorumlayarak değiştirdiğin denetlenebilir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki ayrı N. Kaya</strong>",
        "Aynı yıl bir derginin iki sayısında “N. Kaya” imzalı yazılar var. İlk yazar listesinde Nermin Kaya, ikincisinde Nevin Kaya yer alıyor. Dizini nasıl hazırlarsın?",
        "İki imzayı da sayı ve sayfa bilgisiyle kaydet. Baş harfin iki ada da uyduğunu göster.",
        "Her yazıyı kendi sayısındaki içerik listesiyle karşılaştır. Tam adı doğrudan yazı başlığına bağlayan bir satır ara.",
        "Bağ kurulana kadar her yazının yanına olası adı ve dayandığın listeyi belirt.",
        "İki imzayı ayrı tutarım. Bir sayının genel yazar listesi, listedeki kişinin hangi yazıyı yazdığını her zaman göstermeyebilir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-defter\">Adı aynı olan kaç kişi var?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Adı aynı olan kaç kişi var?",
        "id": "deney-iki-defter",
        "predict": "Bütün alanlara tek bir kayıt uyarsa iki belgenin aynı kişiden söz ettiği kesin mi?",
        "do": "Lale adını ara. Mahalle ve mesleği ekledikten sonra Lâle yazımını da sonuçlara kat.",
        "observe": "Tek yazımla üç koşula birden uyan satır kalmaz. İki yazımla bir aday görünür.",
        "explain": "Bu kurmaca defterde yalnız üç kayıt var. Seçilen satır dışındaki belgelerde aynı özellikleri taşıyan biri bulunabilir."
      },
      {
        "title": "Satış kaydı",
        "predict": "İlk defterdeki müşteriyi yeniden bulmak için adı dışında neleri kaydedersin?",
        "do": "“Satış kaydı”nı seç. Alınan malı bir yana, kişiyi tanıtan sözcükleri başka bir yana yaz.",
        "observe": "Yokuş Mahallesi ile ciltçilik müşteriyi tanıtmaya yardım ediyor. İki deste kâğıt bu alışverişin miktarı.",
        "explain": "İkinci alışverişte alınan mal değişebilir. Bu yüzden mal adının aynen tekrarlanmasını beklemeye gerek yok.",
        "id": "deney-satis-kaydi-ilk-okuma"
      },
      {
        "title": "Borç kaydı",
        "predict": "İki kaydı yan yana getirdiğinde ilk yazım farkı hangi harfte ortaya çıkar?",
        "do": "“Borç kaydı”nı aç. İki adı soldan sağa oku. Sonra yan yana görünümde mahalle ve mesleği karşılaştır.",
        "observe": "İlk üç harf aynı. Ardından “y” ve “i” geliyor. İki kartta da aynı mahallede ciltçilik yazılı.",
        "explain": "Ortak bilgiler bir bağ düşündürüyor. Kaç ciltçinin bu özellikleri taşıdığını öğrenirsen eşleşmenin gücünü daha iyi tartabilirsin.",
        "id": "deney-borc-kaydi-karsilastirma"
      },
      {
        "title": "Yetke kaydı",
        "predict": "Borç kartında terzi yazsaydı iki kaydın farklı kişilere ait olduğuna hemen karar verir miydin?",
        "do": "Animasyonda “Terzi”yi seç. Kayıtların aynı gün ve yirmi yıl arayla yazıldığı iki ayrı durum düşün.",
        "observe": "Ortak mahalle yerinde kalıyor. Tarih farkını sınayacak gün ya da yıl bilgisi bu iki kartta yok.",
        "explain": "Zaman aralığı uzadığında bir kişinin mesleğini değiştirmiş olabileceğini de araştırmak istersin.",
        "id": "deney-yetke-kaydi-sinir"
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
    "title": "Bir aday neden kayboldu?",
    "prompt": "Aradığın kişi Çınar Mahallesi’nde terzilik yapan Lale. Defterde iki Lale ve bir Lâle var. Hangisini önce incelemelisin?",
    "steps": [
      "Yalnız Lale yazımı iki satır getirir. Biri Göl Mahallesi’nde.",
      "Diğer Lale Çınar’da ama dokumacı olarak kayıtlı.",
      "Lâle yazımını ekleyince Çınar’daki terzinin kaydı da görünür."
    ],
    "result": "Üç özelliği de taşıyan kaydı önce incelersin. Belge tarihlerini sınamadan kesin birleştirme yapmazsın."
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
      "question": "Bir katalogda iki yazımı birlikte aramak için neyi korumalısın?",
      "options": [
        "Özgün adları ve ortak arama anahtarını",
        "Yalnız en sık yazımı",
        "Yalnız en yeni kaydı"
      ],
      "answer": 0,
      "explanation": "Özgün yazım kaynağa dönmeyi, arama anahtarı iki olasılığı birlikte görmeyi sağlar."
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
  },
  "reading": {
    "question": "Bir harf yüzünden birini gözden kaçırabilir misin?",
    "intro": "Bir atölyenin satış defterinde Meryem, borç defterinde Meriem yazıyor. İki kaydı hemen birleştirirsen iki ayrı insanın hesabını karıştırabilirsin. Ayrı tutarsan aynı kişinin izini kaybedebilirsin.",
    "lens": "Önce adların ayrıldığı harfi bul. İkinci defterde yalnız mesleği değiştirdiğinde mahalle satırının ne söylediğine bak.",
    "practice": "Kayıtları tek tek ele",
    "takeaway": "Arama sırasında adın olası yazımlarını birlikte tarayabilirsin. Sonuçları birleştirmeden önce yer, tarih ve mesleği karşılaştır. Özgün yazımları saklarsan kararı yeniden inceleyebilirsin."
  }
};
