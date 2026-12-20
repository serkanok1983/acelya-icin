window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["tarihi-adres-ve-sokak-adi"] = {
  "slug": "tarihi-adres-ve-sokak-adi",
  "predict": "İki plandaki hanlar hizalanınca eski ve yeni yollar hangi tarafta buluşacak? Buluşmaları kapıyı bulmaya yeter mi?",
  "transfer": {
    "prompt": "Bir meydanın yeni ve eski adları aynı öğrenci fotoğrafının arkasına yazılmış. İki adın aynı yeri gösterdiğini nasıl sınarsın?",
    "answer": "Ad değişikliği kararını ve iki döneme ait planları ararım. Fotoğraftaki sabit yapıların cephelerini ve meydana giren sokakları planlardaki konumlarıyla karşılaştırırım."
  },
  "title": "Tarihsel Adreste Değişen Sokak Adları",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yolun konumu ile kapı cetvelini ayrı değiştirerek eski 6 numaranın bugünkü karşılığını arıyor.",
  "hook": "Sokak adı değişince kapı aynı yerde mi kalır? Eski bir faturada Değirmen Sokağı 6 yazıyor. Mahallede bugün Pınar Sokağı 6 var. İkisinin de Kemer Han’a yakın olduğunu öğrendin. Dükkânın yerini bulmuş sayılır mısın?",
  "bigIdea": "Eski bir adresi bugünkü haritaya taşırken önce yerinde kaldığını doğrulayabildiğin yapılardan başla. Sokağın güzergâhı, adı ve kapı numaraları birbirinden bağımsız değişebilir.",
  "story": [
    "Adres defterinde üç ipucu var. Çam Mahallesi arayacağın bölgeyi daraltıyor. Değirmen Sokağı 6 seni bir kapıya yöneltiyor. “Kemer Han yanı” ise farklı tarihlerde hazırlanmış planları karşılaştırmak için bir komşu yapı veriyor. Hanın yerinde kaldığını varsayarak avluları çakıştır. Kavşaklar da aynı yere geliyor mu?",
    "İlk planda Pınar adı, hanın önünde kıvrılan yolun yeni adı. İkinci olasılıkta hanın arkasında ayrı bir yol açılıyor. Hayalî planlardaki bu iki durumdan hangisinin belgedeki karara uyduğunu sınamak için cümlenin fiiline bak. Bir yolun adını değiştirmekle yeni bir yol açmak farklı izler bırakır."
  ],
  "core": [
    {
      "heading": "Krokide iki dayanak",
      "body": "Bir hanın köşesiyle bir çeşmenin yerini bulduğunu düşün. Yalnız hanı çakıştırırsan ikinci haritayı köşenin çevresinde döndürebilirsin. Çeşmenin de üst üste gelmesi yönü sınar. Sonra kavşaklara bakarak hizalamayı yeniden denetle."
    },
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
    "intro": "Kayıtta kalıcı olabilecek bir komşuyu bul. Kararın bildirdiği değişikliği kendi cümlenle yazarken kapı numarasına ne olduğuna dikkat et.",
    "experiments": [
      {
        "title": "Hanı referans al",
        "predict": "Sokak adını kapatsan hangi iki bilgiyle aramaya devam edersin?",
        "do": "“Eski adres defteri” kaydında sokak adını kapat. Mahalle ve komşu yapıyı ayır.",
        "observe": "Çam Mahallesi ile Kemer Han bilgisi kalıyor. “Han yanı” ifadesi yapının hangi tarafını arayacağını söylemiyor.",
        "explain": "Komşu yapı arama alanını daraltır. Hanın çevresinde birden çok kapı bulunabilir.",
        "id": "deney-eski-adres-defteri-ilk-okuma"
      },
      {
        "title": "İki adı bağlayan söz",
        "predict": "Karar mevcut bir yolu mu adlandırıyor, yeni bir yol mu açıyor?",
        "do": "“Ad değişimi kararı” kaydını oku. “Bundan böyle” sözünün önündeki ve arkasındaki adları karşılaştır.",
        "observe": "Cümle Değirmen Sokağı’nın Pınar adını alacağını söylüyor. Yeni bir yol açıldığını bildirmiyor.",
        "explain": "Planları üst üste getirdiğinde iki yolun çakıştığı örnek bu kararla uyumlu. Kararın hangi mahalleye ait olduğunu da kontrol et.",
        "id": "deney-ad-degisimi-karari-karsilastirma"
      },
      {
        "title": "Kapı numarasının izi",
        "predict": "6 numaranın korunduğunu göstermek için kararda ne ararsın?",
        "do": "Kararda 6 sayısını ara. Eski ve yeni numaraların birlikte görülebileceği bir belge öner.",
        "observe": "Eski adres kaydında 6 yazıyor. Ad değişimi kararında kapılardan söz edilmiyor.",
        "explain": "Eski ve yeni numaraları eşleyen bir cetvel ya da dönem planı olmadan yeni kapı numarası belirsiz kalır.",
        "id": "deney-toponim-sinir"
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
    "title": "Ad aynı, kapı farklı",
    "prompt": "1910’da Çınar Sokağı 8’in karşısında çeşme var. 1930 planında çeşmenin karşısında 10 yazıyor. Neyi ararsın?",
    "steps": [
      "Önce çeşmenin taşınmadığını ve aynı cepheye baktığını doğrula. Sokağın iki ucunu da karşılaştır.",
      "Sonra numaralandırma cetvelinde eski 8’i ara. Yeni 10’la aynı parsele kaydedilmiş mi?"
    ],
    "result": "Cetvel iki kapıyı ilişkilendirirse yer konusunda dayanağın güçlenir. Aynı yapının ayakta kalıp kalmadığı ayrı bir inceleme gerektirir."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sokak adı değişince kapı aynı yerde mi kalır?",
    "intro": "Eski bir faturada Değirmen Sokağı 6 yazıyor. Mahallede bugün Pınar Sokağı 6 var. İkisinin de Kemer Han’a yakın olduğunu öğrendin. Dükkânın yerini bulmuş sayılır mısın?",
    "lens": "Han avlusunun köşeleri çakışıncaya kadar bekle. Sonra yol çizgilerini izle. İkisi de hanın aynı yüzünden geçiyor mu?",
    "takeaway": "Bir sokağın adını haritayla ve kararla izlersin. Tek bir kapının izini sürmek içinse eski ve yeni numaraları bağlayan ayrıca bir kayda ihtiyaç duyabilirsin.",
    "practice": "Ad değişikliği kararını oku"
  },
  "moments": {
    "Sokak yeniden adlandırılmış": {
      "at": 935,
      "question": "İki adın yolu hanın hangi yanında çakıştı?",
      "description": "Kavşakları ve han önündeki iki güzergâhı eşleştir."
    },
    "Ayrı bir sokak açılmış": {
      "at": 935,
      "question": "Aynı mahallede hangi iki güzergâhı görüyorsun?",
      "description": "Hanın önündeki yol ile arkasındaki yolu ayır."
    }
  }
};
