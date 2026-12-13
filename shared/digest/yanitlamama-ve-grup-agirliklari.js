window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yanitlamama-ve-grup-agirliklari"] = {
  "predict": "İki kurs grubunun ortalamasına eşit ağırlık verdiğinde hesaplanan süre bütün yanıtların ham ortalamasına göre artacak mı, azalacak mı?",
  "transfer": {
    "prompt": "Bir tiyatroda seyircilerin dörtte biri öğrenci. Ankete ise öğrenciler ve diğer seyirciler eşit sayıda katılıyor. Grupların ortalama puanları sırasıyla 8 ve 4 ise seyirci dağılımına göre düzeltilmiş ortalama kaçtır?",
    "answer": "Yanıtları doğrudan birleştirince iki grup eşit ağırlık alır ve ortalama 6 çıkar. Seyirci paylarını kullanırsan 8 × 0,25 + 4 × 0,75 = 5 bulursun. Bu düzeltme her grubun içindeki yanıtlamama sorununu tek başına çözmez."
  },
  "slug": "yanitlamama-ve-grup-agirliklari",
  "title": "Yanıtlamama ve Grup Ağırlıkları",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Sabah ve akşam grupları aynı büyüklükteyken sabah anketi daha sık dönüyorsa bütün yanıtları tek listede toplamak neyi değiştirir?",
  "hook": "Sabah ve akşam kurslarına eşit sayıda kişi katılıyor. Sabah grubundan 40 anket döndü. Akşam grubundan daha az yanıt geldiğinde kursun ortalama hazırlık süresini hangi yanıtlar daha çok etkiler?",
  "bigIdea": "Ham ortalamada her yanıt eşit ağırlık alır. İki grup gerçekte eşit büyüklükteyse grup ortalamalarına eşit ağırlık vermek de mümkündür. Bu düzeltme, aynı grupta yanıt verenlerle vermeyenler arasındaki olası farkı gidermez.",
  "story": [
    "Bir kursun sabah ve akşam oturumunda eşit sayıda katılımcı vardır. Hazırlık süresi sabah yanıtlarında ortalama 10, akşam yanıtlarında ortalama 20 dakikadır. Sabah grubundan 40 yanıt alınmıştır. Akşamdan gelen yanıtları artırıp azaltırken bu iki grup ortalamasını sabit tutuyorsun.",
    "Grup ağırlığı gözlenen bileşim farkına müdahale eder. Akşam grubunda hızlı hazırlananlar daha sık cevap verdiyse gözlenmeyen bu fark sürer. Geri arama veya bağımsız bir kayıt olmadan grupların içindeki yanıtlamama etkisini ölçtüğünü iddia edemezsin."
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Sabah ve akşam grupları aynı büyüklükteyken sabah anketi daha sık dönüyorsa bütün yanıtları tek listede toplamak neyi değiştirir?",
    "experiments": [
      {
        "title": "Az sayıda akşam yanıtı",
        "predict": "“Akşam grubundan yanıt” için 5 kişi seçildiğinde ham eksi grup ağırlıklı ortalama için hangi değeri beklersin?",
        "do": "“Akşam grubundan yanıt” sürgüsünü ilk konuma (5 kişi) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Özetleme biçimi sırasıyla okunduğunda ortalama (dk) için tabloda şu değerler görülür: Yanıtların ortalaması → 11,1111 dk, Grup payları eşit → 15 dk. Hesabın sonucu -3,8889 dk.",
        "explain": "Kırkar yanıt grupları yarı yarıya temsil eder. İki hesap da 10 ile 20’nin ortalamasını alır. Akşamdan on yanıt geldiğinde ham ortalama (40 × 10 + 10 × 20) / 50 = 12 dakikadır. Grup paylarıyla sonuç 15 dakika ve fark −3 dakikadır."
      },
      {
        "title": "Yanıt sayısını artır",
        "predict": "Akşam grubundan yanıt 5 kişi yerine 25 kişi olduğunda ham eksi grup ağırlıklı ortalama nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (5 kişi) oku. Ardından 25 kişi seçerek aynı göstergeyi karşılaştır.",
        "observe": "Ham eksi grup ağırlıklı ortalama ilk ayarda -3,8889 dk, 25 kişi seçildiğinde -1,1538 dk. İki durumda da hesap kuralı aynı.",
        "explain": "Ham ortalama her cevap veren kişiye eşit ağırlık verir. Grup ağırlıklı ortalama ise sabah ve akşamın bilinen yarı yarıya paylarını kullanır. Örneğin az temsil edilen akşam grubunda bir kişi, topluluk içindeki daha büyük bir pay adına konuşur."
      },
      {
        "title": "Eşit temsil",
        "predict": "“Akşam grubundan yanıt” için 40 kişi seçildiğinde elde edeceğin ham eksi grup ağırlıklı ortalama hangi varsayıma bağlı kalır?",
        "do": "“Akşam grubundan yanıt” sürgüsünde 40 kişi seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "40 kişi ayarında ham eksi grup ağırlıklı ortalama 0 dk olarak okunur. Başlangıç ayarındaki gösterge -1,1538 dk idi.",
        "explain": "Grup ağırlığı gözlenen bileşim farkına müdahale eder. Akşam grubunda hızlı hazırlananlar daha sık cevap verdiyse gözlenmeyen bu fark sürer. Geri arama veya bağımsız bir kayıt olmadan grupların içindeki yanıtlamama etkisini ölçtüğünü iddia edemezsin."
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
    "title": "Yanıtlamama ve Grup Ağırlıkları · hesabı kur",
    "prompt": "Yanıt sayısını artır. Sabah ve akşam grupları aynı büyüklükteyken sabah anketi daha sık dönüyorsa bütün yanıtları tek listede toplamak neyi değiştirir?",
    "steps": [
      "Akşamdan on yanıt geldiğinde ham ortalama (40 × 10 + 10 × 20) / 50 = 12 dakikadır.",
      "Grup paylarıyla sonuç 15 dakika ve fark −3 dakikadır."
    ],
    "result": "Yanıt sayıları grup büyüklüklerini yansıtmıyorsa ham ortalama ile grup paylarına göre ağırlıklı ortalama ayrışabilir."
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
      "question": "İki gruptan kırkar kişi yanıtlayınca iki ortalama nasıl olur?",
      "options": [
        "Biri 10 diğeri 20",
        "İkisi de 12 dakika",
        "İkisi de 15 dakika"
      ],
      "answer": 2,
      "explanation": "Kırkar yanıt grupları yarı yarıya temsil eder. İki hesap da 10 ile 20’nin ortalamasını alır."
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
  "revision": "Aralık 2026"
};
