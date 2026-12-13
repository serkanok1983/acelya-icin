window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["tarihi-adres-ve-sokak-adi"] = {
  "slug": "tarihi-adres-ve-sokak-adi",
  "predict": "Kemer Han’ın avlularını üst üste getirdiğinde iki yolun çizgileri nasıl görünecek? Bu görüntü 6 numaralı kapıyı bulmana yetecek mi?",
  "transfer": {
    "prompt": "Bir fotoğrafta “Çınar Sokak 12” tabelalı evin yanında bir çeşme görüyorsun. Bugün aynı numaranın yanında çeşme yok. Evin yıkıldığına karar vermeden önce hangi izleri ararsın?",
    "answer": "Eski numaralarla yenilerini eşleyen bir kayıt ve dönem haritalarındaki parsel sınırlarını ara. Çeşmenin taşınması ya da kapı numarasının değişmesi de farkı açıklayabilir. Fotoğraftaki adresi özgün hâliyle sakla ki eşlemeyi yeniden denetleyebilesin."
  },
  "title": "Tarihsel Adreste Değişen Sokak Adları",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki planda da Pınar Sokağı yazıyor. Haritaları hanın avlusuna göre hizala. Eski dükkânı hangi kapıda ararsın?",
  "hook": "Eski bir faturayı dükkâna ulaştırman gerekiyor. Adreste Değirmen Sokağı 6 yazıyor. Bugün mahallede Pınar Sokağı 6 var. Zarfı bu kapıya bırakmadan önce iki haritada neyi karşılaştırırsın?",
  "bigIdea": "Sokağın adını, izlediği yolu ve dükkânın kapı numarasını ayrı ayrı doğrula. İki adın aynı yola verildiğini belgeleyen bir belediye kararı bulsan bile kapı numaralarının değişip değişmediğini ayrıca araştır.",
  "story": [
    "Adres defterinde üç ipucu var. Çam Mahallesi arayacağın bölgeyi daraltıyor. Değirmen Sokağı 6 seni bir kapıya yöneltiyor. “Kemer Han yanı” ise farklı tarihlerde hazırlanmış planları karşılaştırmak için bir komşu yapı veriyor. Hanın yerinde kaldığını varsayarak avluları çakıştır. Kavşaklar da aynı yere geliyor mu?",
    "İlk planda Pınar adı, hanın önünde kıvrılan yolun yeni adı. İkinci olasılıkta hanın arkasında ayrı bir yol açılıyor. Hayalî planlardaki bu iki durumdan hangisinin belgedeki karara uyduğunu sınamak için cümlenin fiiline bak. Bir yolun adını değiştirmekle yeni bir yol açmak farklı izler bırakır."
  ],
  "core": [
    {
      "heading": "Numarataj",
      "body": "Bir belediye, aynı sokakta yeni girişler açıldığında kapı numaralarını yeniden düzenleyebilir. Eski 6 numara bugünkü 10 numara olduysa iki kaydı bağlayacak en yararlı belge, eski ve yeni numaraları yan yana veren bir numarataj cetvelidir."
    },
    {
      "heading": "Parsel",
      "body": "Harita üzerinde sınırları çizilmiş bir arazi parçasını izlemek, kapı numarası değiştiğinde de yer bulmana yardım eder. Fakat aynı parselde eski dükkân yıkılıp yerine başka bir bina yapılmış olabilir. Yapının geçmişi ayrı bir araştırma gerektirir."
    },
    {
      "heading": "Toponim",
      "body": "Değirmen ve Pınar birer yer adı, yani toponimdir. Birini diğerine bağlarken karar tarihini de kaydet. Sonradan verilen bir adı eski deftere taşımak, belgenin yazıldığı gün kullanılan adın izini silebilir."
    }
  ],
  "lab": {
    "intro": "Bu ders için hazırlanan adresi ve belediye kararını yan yana aç. Haritadaki iki olasılıktan hangisinin karardaki ifadeyle uyumlu olduğunu düşün.",
    "experiments": [
      {
        "title": "Eski adres defteri · ilk okuma",
        "predict": "Sokak tabelası kaybolursa dükkânı aramaya nereden başlarsın?",
        "do": "“Eski adres defteri” kaydında sokak adını kapat. Mahalle ve komşu yapıyı ayır.",
        "observe": "Çam Mahallesi ile Kemer Han bilgisi kalıyor. “Han yanı” ifadesi yapının hangi tarafını arayacağını söylemiyor.",
        "explain": "Komşu yapı arama alanını daraltır. Hanın çevresinde birden çok kapı bulunabilir."
      },
      {
        "title": "Ad değişimi kararı · karşılaştırma",
        "predict": "Karardaki hangi ifade iki sokak adını tek yola bağlıyor?",
        "do": "“Ad değişimi kararı” kaydını oku. “Bundan böyle” sözünün önündeki ve arkasındaki adları karşılaştır.",
        "observe": "Cümle Değirmen Sokağı’nın Pınar adını alacağını söylüyor. Yeni bir yol açıldığını bildirmiyor.",
        "explain": "Planları üst üste getirdiğinde iki yolun çakıştığı örnek bu kararla uyumlu. Kararın hangi mahalleye ait olduğunu da kontrol et."
      },
      {
        "title": "Toponim · sınır",
        "predict": "Sokak adı değiştiğinde dükkânın numarasını da yeni adrese aynen geçirir misin?",
        "do": "Kararda 6 sayısını ara. Eski ve yeni numaraların birlikte görülebileceği bir belge öner.",
        "observe": "Eski adres kaydında 6 yazıyor. Ad değişimi kararında kapılardan söz edilmiyor.",
        "explain": "Eski ve yeni numaraları eşleyen bir cetvel ya da dönem planı olmadan yeni kapı numarası belirsiz kalır."
      }
    ]
  },
  "wow": [
    {
      "title": "Tek bir nokta yetmeyebilir",
      "body": "Bir kâğıdı köşesinden tutup çevirdiğinde o nokta sabit kalır. İki avlu çakışsa bile yönü denetlemek için ikinci bir kavşağa bak."
    },
    {
      "title": "İki yol aynı mahallede",
      "body": "İki farklı sokakta da 6 numaralı kapı olabilir. Mahalle ve kapı numarası eşleştiğinde bile hanın hangi tarafında kaldığına bak."
    },
    {
      "title": "Adın da bir tarihi var",
      "body": "Bir kararı tarih sırasına yerleştirirken imza gününü ve yeni adın yürürlüğe girdiği günü ayır. İki tarih arasındaki kayıtlarda eski adla karşılaşabilirsin."
    }
  ],
  "worked": {
    "title": "İskele Yolu’ndaki eski kapı",
    "prompt": "İskele Yolu’nun adı Liman Caddesi oldu. Bir numarataj cetvelinde “eski 8, yeni 14” yazıyor. Haritanda eski 8 numaralı dükkânın yerini nasıl gösterirsin?",
    "steps": [
      "Kararın ve cetvelin aynı mahalleye ve aynı yola ait olduğunu doğrula.",
      "Eski kaydın cetveldeki değişiklikten önce düzenlendiğini kontrol et.",
      "Eski 8’i aynı satırdaki yeni 14 ile eşleştir."
    ],
    "result": "İskele Yolu 8 kaydını korur, yanına Liman Caddesi 14 eşlemesini ve kayıt tarihlerini eklerim. Dükkânı aynı kişinin işlettiğini bu bilgilerle söyleyemem."
  },
  "misconceptions": [
    {
      "myth": "İki planda 6 yazıyorsa aynı kapıyı buldum.",
      "truth": "Yolun iki tarihte de aynı numaralandırma düzenini kullandığını gösteren kayda ihtiyaç var."
    },
    {
      "myth": "Yeni bir sokak adı görürsem orada yeni bir yol açılmıştır.",
      "truth": "Eski yol yeniden adlandırılmış olabilir. Karardaki fiili oku ve kavşakların yerini karşılaştır."
    }
  ],
  "glossary": [
    {
      "term": "Numarataj",
      "definition": "Yapı girişlerinin idari düzen içinde numaralandırılması."
    },
    {
      "term": "Parsel",
      "definition": "Haritada veya tapu kaydında sınırları tanımlanmış arazi birimi."
    },
    {
      "term": "Toponim",
      "definition": "Bir yerin veya coğrafi unsurun adlandırılmasında kullanılan özel ad."
    },
    {
      "term": "Kaynak bağlamı",
      "definition": "Bir kaydın üretildiği zaman, yer, amaç ve kullanım ilişkileri."
    },
    {
      "term": "Doğrulama",
      "definition": "Bir iddiayı ondan bağımsız olabilecek başka bir kayıt üzerinden sınama."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Numarataj",
      "Parsel",
      "Toponim"
    ],
    "body": [
      "İki tarihli haritayı karşılaştırırken seçtiğin ortak noktaları ve her noktanın neden güvenilir olduğunu yaz. Sonra bir noktayı dışarıda bırakıp haritaları yeniden hizala. Dükkânın yeri değişiyorsa bu belirsizliği haritana nasıl yansıtırsın?"
    ]
  },
  "quiz": [
    {
      "question": "İki adın aynı yola ait olduğuna dair en açık kanıt hangisidir?",
      "options": [
        "İki belgede de 6 yazması",
        "Değirmen Sokağı’na Pınar adını veren karar",
        "Aynı mahallede iki dükkân bulunması"
      ],
      "answer": 1,
      "explanation": "Ad değişimi kararı eski ve yeni adı aynı yol için kullanır. Kapı numarasına ayrıca bakmak gerekir."
    },
    {
      "question": "Kapı numaraları değiştiğinde eski girişi hangi kayıtla izleyebilirsin?",
      "options": [
        "Bir sokak adları listesiyle",
        "Mahallenin nüfus toplamıyla",
        "Eski ve yeni numaraları eşleyen cetvelle"
      ],
      "answer": 2,
      "explanation": "Numarataj cetvelinde aynı giriş için iki dönemin numaralarını yan yana bulabilirsin."
    },
    {
      "question": "Han ile kavşaklar çakışıyor ama yeni yol hanın öteki yanından geçiyor. En makul yorum hangisi?",
      "options": [
        "Ayrı bir yol açılmış olabilir.",
        "Bütün binalar taşınmıştır.",
        "Yeni yol eskisinin aynısıdır."
      ],
      "answer": 0,
      "explanation": "Hanın iki yanında görülen çizgiler iki farklı güzergâha işaret eder. Karar metniyle bu yorumu sınayabilirsin."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Bir tarihsel kaydın ölçüm ve yer seçimiyle ilişkisini araştır."
    },
    {
      "href": "arkeoloji-ve-tarihleme.html",
      "title": "Arkeoloji ve Tarihleme",
      "why": "Belgenin tarihlendirilmesini maddi buluntunun bağlamıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Penn State Libraries · Sanborn harita koleksiyonu",
      "url": "https://guides.libraries.psu.edu/sanbornmaps",
      "note": "Kütüphanenin kendi koleksiyonunda aynı yerleşimin yapı ve sokaklarını farklı yılların haritalarıyla karşılaştır."
    },
    {
      "title": "National Archives · Yazılı belgeyi çözümlemek",
      "url": "https://www.archives.gov/education/lessons/worksheets/analyze-a-written-document-intermediate",
      "note": "Yazar, tarih ve amaç üzerine soruları belgenin içinden gösterebildiğin izlerle yanıtla."
    }
  ],
  "revision": "Aralık 2026"
};
