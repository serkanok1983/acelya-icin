window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["saydam-boya-katmanlari"] = {
  "slug": "saydam-boya-katmanlari",
  "title": "Saydam boya katmanlarının sırası",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Renkli iki asetatı bir ışık masası yerine dijital bir çizim yüzeyinde modelliyorsun. İki saydam renk aynı alanı kaplarken yalnızca sürülme sırası değişirse görüntünün hangi bölgesi değişir?",
  "hook": "İki saydam renk aynı alanı kaplarken yalnızca sürülme sırası değişirse görüntünün hangi bölgesi değişir?",
  "predict": "Boyaların sırası değişince tek katlı bölgelerde de ton farkı görecek misin?",
  "transfer": {
    "prompt": "Bir dijital çizimde beyaz kâğıdın üstüne yüzde 50 örtücülükte kırmızı, ardından aynı örtücülükte mavi sürüyorsun. Kesişimde alttaki kırmızı ile beyaz kâğıdın son görüntüye katkıları nasıl karşılaştırılır?",
    "answer": "İlk katmanda kırmızı ve beyazın payları yarı yarıyadır. Mavi katman bu karışımın yarısını örter, kalan yarısında iki rengin payları yine eşittir. Böylece kırmızı ile beyazın her biri son görünümün dörtte birine katkı verir."
  },
  "bigIdea": "Bu çizim yönteminde en son gelen katman altta birikmiş görünümün bir bölümünü örter. Sarı üstteyken ortak bölge sarıya yaklaşır. Yalnız mavi ve yalnız sarı bölgeler aynı kalır.",
  "story": [
    "Renkli iki asetatı bir ışık masası yerine dijital bir çizim yüzeyinde modelliyorsun. Her dikdörtgen alttaki rengi kısmen gösteriyor. Önce yalnız maviye, sonra yalnız sarıya ve en son ortak bölgeye bak. Sırayı tersine çevirmenin izini hangi alanda arayacağını seç.",
    "“Sarı dikdörtgen önce, yüzde 58 örtücülükteki mavi dikdörtgen sonra çizildi.” “Mavi dikdörtgen önce, aynı örtücülükteki sarı dikdörtgen sonra çizildi.” Sıralamayı yalnızca iki katmanın da bulunduğu yerde okuyabilirsin. Tek katlı bölgede sıra karşılaştırması yapacak ikinci bir katman yoktur. Bu örnek ekrandaki saydam katmanların sırayla birleştirilmesini gösterir. Gerçek boyada pigmentin ışığı saçması, zeminin emiciliği ve kuruma derecesi sonucu ayrıca etkiler."
  ],
  "core": [
    {
      "heading": "Örtücülük",
      "body": "Bir katmanın altındaki görünümü ne ölçüde kapattığını belirten özellik. İki dikdörtgenin kesişiminde üstteki mavi ortak renge daha çok yön veriyor. Bu çizim yönteminde en son gelen katman altta birikmiş görünümün bir bölümünü örter."
    },
    {
      "heading": "Kesişim bölgesi",
      "body": "İki biçimin de örtmüş olduğu ortak yüzey parçası. Sarı üstteyken ortak bölge sarıya yaklaşır. Yalnız mavi ve yalnız sarı bölgeler aynı kalır. Sıralamayı yalnızca iki katmanın da bulunduğu yerde okuyabilirsin. Tek katlı bölgede sıra karşılaştırması yapacak ikinci bir katman yoktur."
    },
    {
      "heading": "Katman sırası",
      "body": "Görüntü öğelerinin alttan üste hangi dizilişle birleştirildiği. Tek katlı bölgede sıra değiştirilse de boyanan rengin aynı kalmasını beklersin. Bu örnek ekrandaki saydam katmanların sırayla birleştirilmesini gösterir. Gerçek boyada pigmentin ışığı saçması, zeminin emiciliği ve kuruma derecesi sonucu ayrıca etkiler."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Mavi üstte · ilk okuma",
        "predict": "İki saydam renk aynı alanı kaplarken yalnızca sürülme sırası değişirse görüntünün hangi bölgesi değişir?",
        "do": "“Mavi üstte” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "İki dikdörtgenin kesişiminde üstteki mavi ortak renge daha çok yön veriyor.",
        "explain": "Bu çizim yönteminde en son gelen katman altta birikmiş görünümün bir bölümünü örter."
      },
      {
        "title": "Sarı üstte · karşılaştırma",
        "predict": "“Sarı üstte” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? İki dikdörtgenin kesişiminde üstteki mavi ortak renge daha çok yön veriyor.",
        "do": "“Sarı üstte” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Sarı üstteyken ortak bölge sarıya yaklaşır. Yalnız mavi ve yalnız sarı bölgeler aynı kalır.",
        "explain": "Sıralamayı yalnızca iki katmanın da bulunduğu yerde okuyabilirsin. Tek katlı bölgede sıra karşılaştırması yapacak ikinci bir katman yoktur."
      },
      {
        "title": "Katman sırası · sınır",
        "predict": "Katman sırasını bulmak için iki dikdörtgenin dışında kalan zemini seçmek yeterli mi?",
        "do": "Her iki görünümde önce dış zemini, ardından iki renkli parçanın ortak köşesini karşılaştır.",
        "observe": "Dış zemin iki örnekte örtülmez. Uygulama sırasının izi yalnız iki saydam rengin üst üste geldiği alanda ortaya çıkar.",
        "explain": "Bu örnek ekrandaki saydam katmanların sırayla birleştirilmesini gösterir. Gerçek boyada pigmentin ışığı saçması, zeminin emiciliği ve kuruma derecesi sonucu ayrıca etkiler."
      }
    ]
  },
  "wow": [
    {
      "title": "Mavi üstte",
      "body": "İki dikdörtgenin kesişiminde üstteki mavi ortak renge daha çok yön veriyor. Bu çizim yönteminde en son gelen katman altta birikmiş görünümün bir bölümünü örter."
    },
    {
      "title": "Sarı üstte",
      "body": "Sarı üstteyken ortak bölge sarıya yaklaşır. Yalnız mavi ve yalnız sarı bölgeler aynı kalır. Sıralamayı yalnızca iki katmanın da bulunduğu yerde okuyabilirsin. Tek katlı bölgede sıra karşılaştırması yapacak ikinci bir katman yoktur."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Bu örnek ekrandaki saydam katmanların sırayla birleştirilmesini gösterir. Gerçek boyada pigmentin ışığı saçması, zeminin emiciliği ve kuruma derecesi sonucu ayrıca etkiler."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte örtücülük",
    "prompt": "İki saydam fırça izi kesişiyor. Üst üste hiç gelmeyen köşede de renk değişmişse yalnızca sıra değişimi yeterli bir açıklama mıdır?",
    "steps": [
      "Köşede aynı noktaya kaç katmanın uygulandığını belirle.",
      "Tek katlı bölgede sıra değiştirilse de boyanan rengin aynı kalmasını beklersin."
    ],
    "result": "Köşedeki değişim için örtücülük, zemin veya renk gibi ek bir fark aranır."
  },
  "misconceptions": [
    {
      "myth": "Katmanlar aynı ölçüde saydamsa uygulama sırası önemsizdir.",
      "truth": "Bu çizim yönteminde en son gelen katman altta birikmiş görünümün bir bölümünü örter. Köşedeki değişim için örtücülük, zemin veya renk gibi ek bir fark aranır."
    },
    {
      "myth": "Kesişimdeki her renk değişimi tek katlı bölgede de görülmelidir.",
      "truth": "Sıralamayı yalnızca iki katmanın da bulunduğu yerde okuyabilirsin. Tek katlı bölgede sıra karşılaştırması yapacak ikinci bir katman yoktur. Bu örnek ekrandaki saydam katmanların sırayla birleştirilmesini gösterir. Gerçek boyada pigmentin ışığı saçması, zeminin emiciliği ve kuruma derecesi sonucu ayrıca etkiler."
    }
  ],
  "glossary": [
    {
      "term": "Örtücülük",
      "definition": "Bir katmanın altındaki görünümü ne ölçüde kapattığını belirten özellik."
    },
    {
      "term": "Kesişim bölgesi",
      "definition": "İki biçimin de örtmüş olduğu ortak yüzey parçası."
    },
    {
      "term": "Katman sırası",
      "definition": "Görüntü öğelerinin alttan üste hangi dizilişle birleştirildiği."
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
      "Örtücülük",
      "Kesişim bölgesi",
      "Katman sırası"
    ],
    "body": [
      "“Saydam boya katmanlarının sırası” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: İki saydam fırça izi kesişiyor. Üst üste hiç gelmeyen köşede de renk değişmişse yalnızca sıra değişimi yeterli bir açıklama mıdır? Tek katlı bölgede sıra değiştirilse de boyanan rengin aynı kalmasını beklersin. Bu örnek ekrandaki saydam katmanların sırayla birleştirilmesini gösterir. Gerçek boyada pigmentin ışığı saçması, zeminin emiciliği ve kuruma derecesi sonucu ayrıca etkiler."
    ]
  },
  "quiz": [
    {
      "question": "“Mavi üstte” ile “Sarı üstte” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Katmanlar aynı ölçüde saydamsa uygulama sırası önemsizdir",
        "Sarı üstteyken ortak bölge sarıya yaklaşır. Yalnız mavi ve yalnız sarı bölgeler aynı kalır.",
        "Kesişimdeki her renk değişimi tek katlı bölgede de görülmelidir"
      ],
      "answer": 1,
      "explanation": "Sıralamayı yalnızca iki katmanın da bulunduğu yerde okuyabilirsin. Tek katlı bölgede sıra karşılaştırması yapacak ikinci bir katman yoktur."
    },
    {
      "question": "Bir katmanın altındaki görünümü ne ölçüde kapattığını belirten özellik Bu tanım hangi terime ait?",
      "options": [
        "Kesişim bölgesi",
        "Katman sırası",
        "Örtücülük"
      ],
      "answer": 2,
      "explanation": "Örtücülük bu örnekte şöyle izlenebilir: İki dikdörtgenin kesişiminde üstteki mavi ortak renge daha çok yön veriyor."
    },
    {
      "question": "İki saydam fırça izi kesişiyor. Üst üste hiç gelmeyen köşede de renk değişmişse yalnızca sıra değişimi yeterli bir açıklama mıdır?",
      "options": [
        "Köşedeki değişim için örtücülük, zemin veya renk gibi ek bir fark aranır.",
        "Kesişimdeki her renk değişimi tek katlı bölgede de görülmelidir.",
        "Katmanlar aynı ölçüde saydamsa uygulama sırası önemsizdir."
      ],
      "answer": 0,
      "explanation": "Köşede aynı noktaya kaç katmanın uygulandığını belirle. Tek katlı bölgede sıra değiştirilse de boyanan rengin aynı kalmasını beklersin."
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
      "title": "National Gallery of Art · Renk",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-color",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    }
  ],
  "revision": "Aralık 2026"
};
