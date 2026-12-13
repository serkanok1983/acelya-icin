window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kisaltmalarin-acilimi"] = {
  "predict": "Seçtiğin hesapta “kr.” işaretinin açılımını hangi sözcüğe dayanarak önerebilirsin? Bu sözcük yoksa hangi bilgi eksik kalır?",
  "transfer": {
    "prompt": "Bir kütüphane fişinde “c. 2, s. 14” yazıyor. Aynı dizideki bir başka fişte “cilt 3, sayfa 42” ifadesini buldun. İlk fişteki kısaltmaları açmak için ne kazandın?",
    "answer": "Aynı sıradaki sayıların önünde kullanılan açık sözcükler, “cilt” ve “sayfa” okumasını destekler. Bu kanıt o fiş dizisi için güçlüdür. Başka bir defterdeki “c.” için bağlamı yeniden incelemek gerekir."
  },
  "slug": "kisaltmalarin-acilimi",
  "title": "Yazmada Kısaltma Nasıl Açılır?",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Defterdeki “kr.” neyin kısaltması? Elif’in satırını ve sütun başlığını incele. Açılımını hangi sözcüğe dayandırıyorsun?",
  "hook": "Defterde Hasan’ın karşısında “12 kr.” yazıyor. Alt satırda “8 kr.” görsen birimin adını öğrenmiş olur musun? Şimdi Elif’in satırında aynı iki harfin yerine açık yazılmış bir sözcük bulduğunu düşün. Okumanı nasıl savunursun?",
  "bigIdea": "Kısaltmayı açarken aynı işi gören sözcükleri karşılaştır. Tutarın sağında bir kez “kuruş” yazılması, “kr.” işaretinin art arda gelmesinden daha fazla bilgi taşır. Özgün işareti ve önerdiğin açılımı ayrı ayrı kaydet.",
  "story": [
    "Bir defterin tek satırını okurken gözün tanıdık harfleri hemen bir sözcüğe tamamlar. Önce bu alışkanlığı yavaşlat. Hasan’ın adı, 12 sayısı ve “kr.” işareti sayfada gerçekten var. “Kuruş” sözcüğünü ise henüz sen ekledin. Sayfanın hangi ayrıntısı bu eklemeyi başka bir okur için de ikna edici kılabilir?",
    "Elif’in adını ve 8 sayısını parmağınla kapat. Geriye kalan “kuruş” sözcüğü, Hasan’ın satırındaki “kr.” ile aynı sütuna düşüyor. Üstte “Ödenen kuruş” yazdığını da gördüğünde hem başlık hem satır düzeni aynı okumayı destekliyor. Başka bir yazıcının tuttuğu borç defterine geçtiğinde bu sınamayı baştan yap."
  ],
  "core": [
    {
      "heading": "Kısaltma",
      "body": "Metni kopyalarken noktayı bile koru. “12 kr.” diye aktardığında sonraki okur iki harfi kendisi inceleyebilir. İlk kopyanda doğrudan “12 kuruş” yazarsan hangi harflerin belgede bulunduğunu anlaması güçleşir."
    },
    {
      "heading": "Açılım",
      "body": "Bir açılım önerisi, başkasının da izleyebileceği bir gerekçe gerektirir. Örneğin notuna “Bu sütunda Elif’in tutarı 8 kuruş olarak verilmiş. Hasan’ın satırındaki kr. işaretini de kuruş diye okuyorum.” yazabilirsin."
    },
    {
      "heading": "Paralel kullanım",
      "body": "Aynı işaretin başka bir yerde belirmesi yetmeyebilir. Bir tutarın yanında duran sözcükle kişi adının önündeki unvan farklı görevler üstlenir. Önce iki satırın aynı bilgiyi aynı sırayla verip vermediğine bak."
    }
  ],
  "lab": {
    "intro": "Bu örnek kayıtlar ders için hazırlandı. Önce tek satırı oku. Sonra iki kaydı yan yana getirip sözcüklerin sayıların neresinde durduğuna bak.",
    "experiments": [
      {
        "title": "Belirsiz kayıt · ilk okuma",
        "predict": "Hasan’ın satırını eksiksiz kopyalasan hangi harfleri ve işaretleri yazarsın?",
        "do": "“Belirsiz kayıt” görünümünde tutarın sağındaki işareti noktasıyla birlikte aktar. Önerdiğin açılımı ayrı bir satıra yaz.",
        "observe": "12’den sonra “kr.” yazıyor. Sözcüğün kalan harfleri bu satırda görünmüyor.",
        "explain": "Sayı bir miktar veriyor. Aklına gelen birim adını sınamak için başlığa veya aynı sütundaki başka bir kayda ihtiyacın var."
      },
      {
        "title": "Sütun başlığıyla · karşılaştırma",
        "predict": "Birimin tam adını iki ayrı yerde bulabilir misin?",
        "do": "“Sütun başlığıyla” görünümünde önce başlığı kapatarak Elif’in satırını oku. Sonra başlığı da aç.",
        "observe": "Elif’in tutarı “8 kuruş” olarak verilmiş. Başlıkta aynı sözcük “Ödenen kuruş” içinde geçiyor.",
        "explain": "Başlık bütün sütuna bir ad veriyor. Elif’in kaydı bu birimin tutardan sonra nasıl yazıldığını da gösteriyor."
      },
      {
        "title": "Paralel kullanım · sınır",
        "predict": "Elif’in satırı da “8 kr.” olsaydı elinde hangi dayanak kalırdı?",
        "do": "İkinci kayıtta son sözcüğü kapat ve yalnız sütun başlığıyla Hasan’ın satırını karşılaştır.",
        "observe": "Başlıktaki “kuruş” hâlâ okunabiliyor. Bir tutarın yanında açık birim adı görme olanağı kayboluyor.",
        "explain": "Başlık açılımı desteklemeyi sürdürür. Birim adının aynı görevde açıkça kullanıldığını göstermek için başka bir satır ararsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir noktayı korumak",
      "body": "“Kr” ile “kr.” yazımlarını aynı biçime çevirdiğinde belgedeki büyük harf ve nokta ayrımını da silersin. İlk aktarımda bu ayrıntıları kaydet."
    },
    {
      "title": "Satırın yeri",
      "body": "Sayfanın kenarına sonradan düşülmüş bir notta “kuruş” geçebilir. Aynı sözcüğün tutar sütununda görünmesi, Hasan’ın hesabıyla bağını kurmayı kolaylaştırır."
    },
    {
      "title": "On iki kuruşla ne alınırdı?",
      "body": "Birim adını çözsen bile satın alma gücünü hesaplamak için aynı yer ve tarihten ürün fiyatlarına ihtiyaç duyarsın."
    }
  ],
  "worked": {
    "title": "Bir malzeme defterinde iki satır",
    "prompt": "“Gelen adet” başlığının altında “tahta 6 ad.” ve “vida 8 adet” yazıyor. Tahta satırını nasıl yayımlarsın?",
    "steps": [
      "Önce “tahta 6 ad.” satırını aynen aktar.",
      "İkinci satırda 8’in sağındaki “adet” ile ilk satırda 6’nın sağındaki “ad.” biçimini eşleştir.",
      "Başlıktaki birimle karşılaştır ve önerini ayrı bir açıklamaya yaz."
    ],
    "result": "Kaydı “tahta 6 ad.” biçiminde korurum. Vida satırına ve sütun başlığına dayanarak “ad.” işaretini “adet” diye açarım."
  },
  "misconceptions": [
    {
      "myth": "Üç kısaltma, üç ayrı açılım kanıtı sağlar.",
      "truth": "Tekrar, yazıcının tutarlılığını gösterebilir. Harfleri bir sözcüğe tamamlamak için tam yazım veya açıklayıcı bir başlık ara."
    },
    {
      "myth": "Aynı kısaltmayı her defterde aynı biçimde açabilirim.",
      "truth": "Yazıcı, kayıt türü veya sütunun görevi değişirse yeni bağlamı ayrıca incele."
    }
  ],
  "glossary": [
    {
      "term": "Kısaltma",
      "definition": "Yazımda bir sözcüğün belli harf veya işaretlerle kısa gösterimi."
    },
    {
      "term": "Açılım",
      "definition": "Kısaltılmış biçimde temsil edilen tam sözcük veya sözcükler."
    },
    {
      "term": "Paralel kullanım",
      "definition": "Aynı işaretin karşılaştırılabilecek başka bir bağlamda görülmesi."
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
      "Kısaltma",
      "Açılım",
      "Paralel kullanım"
    ],
    "body": [
      "Bir sayfadaki bütün tutarları, kısaltmaları ve açık birim adlarını ayrı sütunlara geçir. Sonra ilk okumanı zorlayan tek bir satır ara. Başlığı değişen bir bölüm mü buldun, yoksa aynı başlık altında farklı birimlerle mi karşılaştın?"
    ]
  },
  "quiz": [
    {
      "question": "Elif’in hangi kaydı Hasan’ın “12 kr.” satırını açmak için en güçlü dayanağı verir?",
      "options": [
        "Aynı sayfada “Elif 8 kr.”",
        "Aynı tutar sütununda “Elif 8 kuruş”",
        "Başka bir defterde “Elif 12”"
      ],
      "answer": 1,
      "explanation": "Aynı görevi üstlenen tam yazım, işareti belirli bir sözcükle eşleştirmeyi sağlar."
    },
    {
      "question": "Belgede gerçekten görülen biçimi hangi not korur?",
      "options": [
        "Hasan’a on iki kuruş ödendi.",
        "Hasan’ın hesabı kapandı.",
        "Hasan 12 kr."
      ],
      "answer": 2,
      "explanation": "İlk not bir açılım içerir. İkinci not hesabın kapandığını varsayar. Son not işareti olduğu gibi verir."
    },
    {
      "question": "Birim çözüldükten sonra da hangi soru için başka kaynağa ihtiyaç var?",
      "options": [
        "Bu parayla kaç ekmek alınabilirdi?",
        "Hasan’ın tutarı kaçtır?",
        "Elif’in satırında hangi birim açıkça yazılıdır?"
      ],
      "answer": 0,
      "explanation": "Tutar ve birim aynı kayıttan okunabilir. Ekmek fiyatını ise bu kayıttan öğrenemiyoruz."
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
      "title": "TEI P5 · Kısaltılmış biçim",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-abbr.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Kısaltılmış biçim."
    },
    {
      "title": "TEI P5 · Kısaltmanın açılımı",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-expan.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Kısaltmanın açılımı."
    }
  ],
  "revision": "Aralık 2026"
};
