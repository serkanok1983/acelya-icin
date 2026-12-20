window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yanitlamama-ve-grup-agirliklari"] = {
  "predict": "İki kurs grubunun ortalamasına eşit ağırlık verdiğinde hesaplanan süre bütün yanıtların ham ortalamasına göre artacak mı, azalacak mı?",
  "transfer": {
    "prompt": "Akşamdan bütün zarflar gelirse ikinci ayar neden artık sonucu değiştirmez?",
    "answer": "Kırk kişi de yanıtlayınca eksik kişi sayısı sıfır olur. Hangi süreyi seçersem seçeyim sıfır kişiyle çarptığım için toplam aynı kalır."
  },
  "slug": "yanitlamama-ve-grup-agirliklari",
  "title": "Yanıtlamama ve Grup Ağırlıkları",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Anket zarfları eksikken bir grubun sesini nasıl geri getirirsin? Zarf sayısını 10’a indir. Eksik grubun ortalamasını 20’den 28’e çıkar.",
  "hook": "Anket zarfları eksikken bir grubun sesini nasıl geri getirirsin? Sabah ve akşam kurslarında kırkar kişi var. Sabaha gelenlerin hepsi, akşama gelenlerin yalnız bir kısmı yol süresini yazdı. Sadece zarfları sayarsan hangi grubun yolculuğu sonuçta daha çok yer tutar?",
  "bigIdea": "Grup ağırlıkları bilinen katılımcı dağılımını geri getirir. Yanıtlayanlarla yanıtlamayanlar aynı grubun içinde de ayrışıyorsa kalan farkı gözlenen yanıtlardan öğrenemeyiz.",
  "story": [
    "Bir kursun sabah ve akşam oturumunda eşit sayıda katılımcı vardır. Hazırlık süresi sabah yanıtlarında ortalama 10, akşam yanıtlarında ortalama 20 dakikadır. Sabah grubundan 40 yanıt alınmıştır. Akşamdan gelen yanıtları artırıp azaltırken bu iki grup ortalamasını sabit tutuyorsun.",
    "Grup ağırlığı gözlenen bileşim farkına müdahale eder. Akşam grubunda hızlı hazırlananlar daha sık cevap verdiyse gözlenmeyen bu fark sürer. Geri arama veya bağımsız bir kayıt olmadan grupların içindeki yanıtlamama etkisini ölçtüğünü iddia edemezsin.",
    "İki yoklama kâğıdını üst üste koyduğumda akşam grubunda bir dizi boş satır gördüm. Eğitmen o gün son otobüsü yakalamak isteyenlerin erken çıktığını söyledi. Acele edenlerin yolculukları daha uzunsa ankette kalanların verdiği süreleri çoğaltarak bu farkı öğrenebilir miyim?"
  ],
  "core": [
    {
      "heading": "Yanıtlama eğilimi",
      "body": "Ham ortalama her cevap veren kişiye eşit ağırlık verir. Grup ağırlıklı ortalama ise sabah ve akşamın bilinen yarı yarıya paylarını kullanır. Örneğin az temsil edilen akşam grubunda bir kişi, topluluk içindeki daha büyük bir pay adına konuşur."
    },
    {
      "heading": "Son tabakalama",
      "body": "Akşamdan on yanıt geldiğinde ham ortalama (40 × 10 + 10 × 20) / 50 = 12 dakikadır. Grup paylarıyla sonuç 15 dakika ve fark −3 dakikadır. Kırkar yanıt grupları yarı yarıya temsil eder. İki hesap da 10 ile 20’nin ortalamasını alır."
    },
    {
      "heading": "Ham ortalama",
      "body": "Az dönüş yapan grubun 20 dakikalık ortalaması ham hesapta düşük ağırlık alır. Bilinen grup büyüklüğü, eksik kişilerin kendi sürelerini doğrudan göstermez. Grup ağırlığı gözlenen bileşim farkına müdahale eder."
    },
    {
      "heading": "Hangi ortalamayı biliyoruz?",
      "body": "Sabahın kırk yanıtı ortalama 10, akşamdan gelen yanıtlar ortalama 20 dakika. Gruptaki kişi sayılarını bildiğin için iki ortalamayı yarı yarıya birleştirebilirsin. Ama akşam grubunun tamamının 20 dakikada geldiğini kabul edersen ek bir varsayım yapmış olursun.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yanıtlamama ve Grup Ağırlıkları · hesabı kur</strong>",
        "Yanıt sayısını artır. Sabah ve akşam grupları aynı büyüklükteyken sabah anketi daha sık dönüyorsa bütün yanıtları tek listede toplamak neyi değiştirir?",
        "Akşamdan on yanıt geldiğinde ham ortalama (40 × 10 + 10 × 20) / 50 = 12 dakikadır.",
        "Grup paylarıyla sonuç 15 dakika ve fark −3 dakikadır.",
        "Yanıt sayıları grup büyüklüklerini yansıtmıyorsa ham ortalama ile grup paylarına göre ağırlıklı ortalama ayrışabilir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#eksik-zarflar\">Boş satırlar sonucu ne kadar değiştirir?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Boş satırlar sonucu ne kadar değiştirir?",
        "id": "deney-eksik-zarflar",
        "predict": "Yanıt vermeyenler daha uzun yol geliyorsa iki gruba eşit ağırlık vermek gerçek ortalamayı bulmaya yeter mi?",
        "do": "Zarf sayısını 10’a indir. Eksik grubun ortalamasını 20’den 28’e çıkar.",
        "observe": "Mavi ve yeşil nokta sabit kalırken sarı nokta 15’ten 18’e gider.",
        "explain": "Sarı nokta kurduğun varsayımın sonucudur. Gerçek bir ankette eksik kişileri ayrıca izlemeden bu değeri doğrudan göremezsin."
      },
      {
        "title": "Az sayıda akşam yanıtı",
        "predict": "“Akşam grubundan yanıt” için 5 kişi seçildiğinde ham eksi grup ağırlıklı ortalama için hangi değeri beklersin?",
        "do": "“Akşam grubundan yanıt” sürgüsünü ilk konuma (5 kişi) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Özetleme biçimi sırasıyla okunduğunda ortalama (dk) için tabloda şu değerler görülür: Yanıtların ortalaması → 11,1111 dk, Grup payları eşit → 15 dk. Hesabın sonucu -3,8889 dk.",
        "explain": "Kırkar yanıt grupları yarı yarıya temsil eder. İki hesap da 10 ile 20’nin ortalamasını alır. Akşamdan on yanıt geldiğinde ham ortalama (40 × 10 + 10 × 20) / 50 = 12 dakikadır. Grup paylarıyla sonuç 15 dakika ve fark −3 dakikadır.",
        "id": "deney-az-sayida-aksam-yaniti"
      },
      {
        "title": "Yanıt sayısını artır",
        "predict": "Akşam grubundan yanıt 5 kişi yerine 25 kişi olduğunda ham eksi grup ağırlıklı ortalama nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (5 kişi) oku. Ardından 25 kişi seçerek aynı göstergeyi karşılaştır.",
        "observe": "Ham eksi grup ağırlıklı ortalama ilk ayarda -3,8889 dk, 25 kişi seçildiğinde -1,1538 dk. İki durumda da hesap kuralı aynı.",
        "explain": "Ham ortalama her cevap veren kişiye eşit ağırlık verir. Grup ağırlıklı ortalama ise sabah ve akşamın bilinen yarı yarıya paylarını kullanır. Örneğin az temsil edilen akşam grubunda bir kişi, topluluk içindeki daha büyük bir pay adına konuşur.",
        "id": "deney-yanit-sayisini-artir"
      },
      {
        "title": "Eşit temsil",
        "predict": "“Akşam grubundan yanıt” için 40 kişi seçildiğinde elde edeceğin ham eksi grup ağırlıklı ortalama hangi varsayıma bağlı kalır?",
        "do": "“Akşam grubundan yanıt” sürgüsünde 40 kişi seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "40 kişi ayarında ham eksi grup ağırlıklı ortalama 0 dk olarak okunur. Başlangıç ayarındaki gösterge -1,1538 dk idi.",
        "explain": "Grup ağırlığı gözlenen bileşim farkına müdahale eder. Akşam grubunda hızlı hazırlananlar daha sık cevap verdiyse gözlenmeyen bu fark sürer. Geri arama veya bağımsız bir kayıt olmadan grupların içindeki yanıtlamama etkisini ölçtüğünü iddia edemezsin.",
        "id": "deney-esit-temsil"
      }
    ]
  },
  "wow": [
    {
      "title": "Yanıtlama eğilimi ve başlangıç değeri",
      "body": "“Akşam grubundan yanıt” için 5 kişi seçildiğinde ham eksi grup ağırlıklı ortalama -3,8889 dk. Kırkar yanıt grupları yarı yarıya temsil eder. İki hesap da 10 ile 20’nin ortalamasını alır."
    },
    {
      "title": "Son tabakalama ve karşılaştırma",
      "body": "Akşamdan on yanıt geldiğinde ham ortalama (40 × 10 + 10 × 20) / 50 = 12 dakikadır. Grup paylarıyla sonuç 15 dakika ve fark −3 dakikadır."
    },
    {
      "title": "Ham ortalama ve yorum sınırı",
      "body": "Grup ağırlığı gözlenen bileşim farkına müdahale eder. Akşam grubunda hızlı hazırlananlar daha sık cevap verdiyse gözlenmeyen bu fark sürer. Geri arama veya bağımsız bir kayıt olmadan grupların içindeki yanıtlamama etkisini ölçtüğünü iddia edemezsin."
    }
  ],
  "worked": {
    "title": "Otobüse yetişenler",
    "prompt": "Akşamdan 10 zarf geldi. Kalan 30 kişi ortalama 28 dakika yol geldiyse gerçek ortalama ne olur?",
    "steps": [
      "Sabah toplam 400 dakika, akşam zarfları toplam 200 dakika ediyor.",
      "Otuz kişinin 30 × 28 = 840 dakikasını ekle.",
      "1.440 dakikayı 80 kişiye böl."
    ],
    "result": "Bütün grubun ortalaması 18 dakika. Eşit ağırlıkla bulduğun 15 dakika, gerçek değerin üç dakika altında kaldı."
  },
  "misconceptions": [
    {
      "myth": "Bir grubun az cevap vermesi bütün yanıtların eşit temsil gücünü korur.",
      "truth": "Kırkar yanıt grupları yarı yarıya temsil eder. İki hesap da 10 ile 20’nin ortalamasını alır. Az dönüş yapan grubun 20 dakikalık ortalaması ham hesapta düşük ağırlık alır."
    },
    {
      "myth": "Tabaka ağırlığı grubun içindeki her yanıtlamama farkını giderir.",
      "truth": "Grup ağırlığı gözlenen bileşim farkına müdahale eder. Akşam grubunda hızlı hazırlananlar daha sık cevap verdiyse gözlenmeyen bu fark sürer. Geri arama veya bağımsız bir kayıt olmadan grupların içindeki yanıtlamama etkisini ölçtüğünü iddia edemezsin."
    }
  ],
  "glossary": [
    {
      "term": "Yanıtlama eğilimi",
      "definition": "Davet edilen kişinin ankete cevap verme olasılığı."
    },
    {
      "term": "Son tabakalama",
      "definition": "Örneklemi bilinen topluluk grup paylarına göre ağırlıklandırma."
    },
    {
      "term": "Ham ortalama",
      "definition": "Gelen her yanıta eşit ağırlık veren aritmetik ortalama."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Yanıt vermeyen akşam katılımcılarından rastgele küçük bir alt gruba ikinci kez ulaş. Bu alt grubun ortalaması geri kalan yanıtlayıcılardan ayrışırsa, bilinen grup ağırlıklarının düzeltemediği bir farkı araştırmak için bağımsız veri elde edersin."
    ],
    "topics": [
      "Yanıtlama eğilimi",
      "Son tabakalama",
      "Ham ortalama"
    ]
  },
  "quiz": [
    {
      "question": "Eşit ağırlıklandırmayı hangi bilgiye dayanarak yaptık?",
      "options": [
        "İki gruptan gelen zarf sayısına",
        "Eksik kişilerin ortalama süresine",
        "İki grubun kayıtlı kişi sayısına"
      ],
      "answer": 2,
      "explanation": "Kırkar kişi oldukları için katılımcıların yarısı sabah, yarısı akşam grubuna ait."
    },
    {
      "question": "Akşamdan az kişi yanıtladığında ham ortalama hangi yöne kayar?",
      "options": [
        "Sabah ortalamasına",
        "Akşam ortalamasına",
        "Yirmi dakikanın üstüne"
      ],
      "answer": 0,
      "explanation": "Az dönüş yapan grubun 20 dakikalık ortalaması ham hesapta düşük ağırlık alır."
    },
    {
      "question": "Grup ağırlığı hangi bilgiyi tek başına sağlayamaz?",
      "options": [
        "Gözlenen cevap sayısını",
        "Yanıtlamayanların grup içi ortalamasını",
        "Sabahın topluluk payını"
      ],
      "answer": 1,
      "explanation": "Bilinen grup büyüklüğü, eksik kişilerin kendi sürelerini doğrudan göstermez."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Yanıtlama eğilimi ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Son tabakalama yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson11",
      "title": "Penn State · Applied problems for survey sampling",
      "note": "Yanıtlamama ve geri dönüşlerin ikinci aşamada incelenmesini açıklar."
    },
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson06",
      "title": "Penn State · Stratified sampling",
      "note": "Tabaka paylarının tahmine ve varyansa nasıl katıldığını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Anket zarfları eksikken bir grubun sesini nasıl geri getirirsin?",
    "intro": "Sabah ve akşam kurslarında kırkar kişi var. Sabaha gelenlerin hepsi, akşama gelenlerin yalnız bir kısmı yol süresini yazdı. Sadece zarfları sayarsan hangi grubun yolculuğu sonuçta daha çok yer tutar?",
    "lens": "Akşamdan gelen zarf sayısı düşerken iki ortalamayı izle. Değişmeyen çizginin hangi iki sayıyı eşit ağırlıkla topladığını bul.",
    "practice": "Eksik yanıtlar için bir varsayım kur",
    "takeaway": "Grup ağırlıkları bilinen katılımcı dağılımını geri getirir. Yanıtlayanlarla yanıtlamayanlar aynı grubun içinde de ayrışıyorsa kalan farkı gözlenen yanıtlardan öğrenemeyiz."
  },
  "moments": {
    "10 zarf": {
      "at": 800,
      "question": "Akşamdan on kişi yanıtlayınca elli zarfın kaçı sabaha ait?",
      "description": "Kırk zarf sabah grubundan gelir. Sabahın payı beşte dörde çıktığı için ham ortalama 12 dakikaya iner."
    },
    "25 zarf": {
      "at": 800,
      "question": "Akşamdan 25 yanıt geldiğinde iki ortalama niye hâlâ farklı?",
      "description": "Gelen 65 zarfın 40’ı sabaha ait. Ham ortalama yaklaşık 13,85 dakika iken eşit ağırlıkla 15 dakika bulursun."
    }
  }
};
