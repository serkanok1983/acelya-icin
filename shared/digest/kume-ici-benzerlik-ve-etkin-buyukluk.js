window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kume-ici-benzerlik-ve-etkin-buyukluk"] = {
  "predict": "Yüz kaydın verdiği bilgi yaklaşık kaç bağımsız gözleme karşılık gelecek?",
  "transfer": {
    "prompt": "Kırk evin ısınma alışkanlıklarını araştırıyorsun. Aynı apartmandaki daireler birbirine çok benziyorsa dört apartmandan onar daire mi, on apartmandan dörder daire mi seçerdin?",
    "answer": "Diğer koşullar aynıysa on apartmandan dörder daire seçmek daha çok bilgi sağlar. Aynı binadaki ortak ısıtma düzeni, yanıtların bir bölümünü birbirine benzetir. Daha çok binaya ulaşınca farklı ısıtma düzenlerini gözleme şansı artar."
  },
  "slug": "kume-ici-benzerlik-ve-etkin-buyukluk",
  "title": "Küme İçi Benzerlik ve Etkin Büyüklük",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Yüz öğrenciyi yirmi sınıftan beşer kişi seçerek dinliyorsun. Aynı sınıftaki yanıtlar birbirine benzedikçe bağımsız yüz yanıta göre ne kaybedilir?",
  "hook": "Yüz öğrenciyi yirmi sınıftan beşer kişi seçerek dinliyorsun. Aynı sınıftaki yanıtlar birbirine benzedikçe bağımsız yüz yanıta göre ne kaybedilir?",
  "bigIdea": "Küme içindeki benzerlik, aynı sayıdaki bağımsız gözleme göre ortalamanın varyansını büyütebilir.",
  "story": [
    "Aynı sınıfta oturanlar derslik koşullarını paylaşıyor. Modelde her sınıftan beş gözlem var. Sınıflar bağımsız, her öğrencinin varyansı aynı ve bir sınıf içindeki her öğrenci çiftinin korelasyonu eşit. Gözlem sayısı bütün ayarlarda yüz.",
    "Etkin büyüklük gerçekten görüşülen kişi sayısı değildir. ρ = 1 olduğunda bile yüz kişi konuşmuştur. Sınıfların öğrenci sayıları farklıysa, sınıf seçimi olasılıkları değişiyorsa veya ağırlıklar kullanılıyorsa bu kısa hesap doğrudan taşınamaz."
  ],
  "core": [
    {
      "heading": "Küme",
      "body": "Eşit büyüklükteki kümeler için ortalamanın varyans oranı 1 + (m − 1)ρ olur. Her öğrenci kendi sınıfındaki dört başka öğrenciyle ortak değişkenlik taşır. Bu yüzden ρ terimi dörtle çarpılır. Yüzü bu orana bölerek aynı varyansı verecek bağımsız gözlem sayısına karşılık gelen büyüklüğü bul."
    },
    {
      "heading": "Sınıf içi korelasyon",
      "body": "Korelasyon 0,2 iken tasarım etkisi 1 + 4 × 0,2 = 1,8 olur. Yüz gözlem, ortalama için yaklaşık 55,6 bağımsız gözleme eşdeğer varyans taşır. Her sınıfta beş kişi aynı türden bilgi taşıyınca yirmi bağımsız sınıf kalır."
    },
    {
      "heading": "Tasarım etkisi",
      "body": "Sınıf içi ortak değişim sıfırda iken 1 + 4ρ değeri bire iner. Kişi sayısı sabittir. Aynı bilgiyi paylaşmak ortalamanın varyansını değiştirir. Etkin büyüklük gerçekten görüşülen kişi sayısı değildir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Yüz öğrenciyi yirmi sınıftan beşer kişi seçerek dinliyorsun. Aynı sınıftaki yanıtlar birbirine benzedikçe bağımsız yüz yanıta göre ne kaybedilir?",
    "experiments": [
      {
        "title": "Bağımsız sınıf arkadaşları",
        "predict": "“Küme içi korelasyon” için 0 seçildiğinde tasarım etkisi için hangi değeri beklersin?",
        "do": "“Küme içi korelasyon” sürgüsünü ilk konuma (0) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Bilgi özeti sırasıyla okunduğunda birim sayısı için tabloda şu değerler görülür: Gözlem sayısı → 100, Eşdeğer bağımsız sayı → 100. Hesabın sonucu 1 kat.",
        "explain": "Her sınıfta beş kişi aynı türden bilgi taşıyınca yirmi bağımsız sınıf kalır. Korelasyon 0,2 iken tasarım etkisi 1 + 4 × 0,2 = 1,8 olur. Yüz gözlem, ortalama için yaklaşık 55,6 bağımsız gözleme eşdeğer varyans taşır."
      },
      {
        "title": "Yüz gözlemin bilgi karşılığı",
        "predict": "Küme içi korelasyon 0 yerine 0,4 olduğunda tasarım etkisi nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0) oku. Ardından 0,4 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Tasarım etkisi ilk ayarda 1 kat, 0,4 seçildiğinde 2,6 kat. İki durumda da hesap kuralı aynı.",
        "explain": "Eşit büyüklükteki kümeler için ortalamanın varyans oranı 1 + (m − 1)ρ olur. Her öğrenci kendi sınıfındaki dört başka öğrenciyle ortak değişkenlik taşır. Bu yüzden ρ terimi dörtle çarpılır. Yüzü bu orana bölerek aynı varyansı verecek bağımsız gözlem sayısına karşılık gelen büyüklüğü bul."
      },
      {
        "title": "Aynı yanıtı veren beşli",
        "predict": "“Küme içi korelasyon” için 1 seçildiğinde elde edeceğin tasarım etkisi hangi varsayıma bağlı kalır?",
        "do": "“Küme içi korelasyon” sürgüsünde 1 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "1 ayarında tasarım etkisi 5 kat olarak okunur. Başlangıç ayarındaki gösterge 2,6 kat idi.",
        "explain": "Etkin büyüklük gerçekten görüşülen kişi sayısı değildir. ρ = 1 olduğunda bile yüz kişi konuşmuştur. Sınıfların öğrenci sayıları farklıysa, sınıf seçimi olasılıkları değişiyorsa veya ağırlıklar kullanılıyorsa bu kısa hesap doğrudan taşınamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Küme ve başlangıç değeri",
      "body": "“Küme içi korelasyon” için 0 seçildiğinde tasarım etkisi 1 kat. Her sınıfta beş kişi aynı türden bilgi taşıyınca yirmi bağımsız sınıf kalır."
    },
    {
      "title": "Sınıf içi korelasyon ve karşılaştırma",
      "body": "Korelasyon 0,2 iken tasarım etkisi 1 + 4 × 0,2 = 1,8 olur. Yüz gözlem, ortalama için yaklaşık 55,6 bağımsız gözleme eşdeğer varyans taşır."
    },
    {
      "title": "Tasarım etkisi ve yorum sınırı",
      "body": "Etkin büyüklük gerçekten görüşülen kişi sayısı değildir. ρ = 1 olduğunda bile yüz kişi konuşmuştur. Sınıfların öğrenci sayıları farklıysa, sınıf seçimi olasılıkları değişiyorsa veya ağırlıklar kullanılıyorsa bu kısa hesap doğrudan taşınamaz."
    }
  ],
  "worked": {
    "title": "Küme İçi Benzerlik ve Etkin Büyüklük · hesabı kur",
    "prompt": "Yüz gözlemin bilgi karşılığı. Yüz öğrenciyi yirmi sınıftan beşer kişi seçerek dinliyorsun. Aynı sınıftaki yanıtlar birbirine benzedikçe bağımsız yüz yanıta göre ne kaybedilir?",
    "steps": [
      "Korelasyon 0,2 iken tasarım etkisi 1 + 4 × 0,2 = 1,8 olur.",
      "Yüz gözlem, ortalama için yaklaşık 55,6 bağımsız gözleme eşdeğer varyans taşır."
    ],
    "result": "Küme içindeki benzerlik, aynı sayıdaki bağımsız gözleme göre ortalamanın varyansını büyütebilir."
  },
  "misconceptions": [
    {
      "myth": "Yüz kişiden cevap almak her zaman yüz bağımsız yanıt kadar bilgi verir.",
      "truth": "Her sınıfta beş kişi aynı türden bilgi taşıyınca yirmi bağımsız sınıf kalır. Sınıf içi ortak değişim sıfırda iken 1 + 4ρ değeri bire iner."
    },
    {
      "myth": "Korelasyon yalnız örneklem ortalamasının birimini değiştirir.",
      "truth": "Etkin büyüklük gerçekten görüşülen kişi sayısı değildir. ρ = 1 olduğunda bile yüz kişi konuşmuştur. Sınıfların öğrenci sayıları farklıysa, sınıf seçimi olasılıkları değişiyorsa veya ağırlıklar kullanılıyorsa bu kısa hesap doğrudan taşınamaz."
    }
  ],
  "glossary": [
    {
      "term": "Küme",
      "definition": "Aynı seçim biriminde veya ortamda bir araya gelen gözlemler."
    },
    {
      "term": "Sınıf içi korelasyon",
      "definition": "Aynı kümedeki iki farklı gözlemin modeldeki korelasyonu."
    },
    {
      "term": "Tasarım etkisi",
      "definition": "İki örnekleme düzenindeki kestirim varyanslarının oranı."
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
      "Aynı yüz görüşmeyi daha az sayıda büyük sınıfa ya da daha çok sayıda küçük sınıfa yay. Pozitif küme içi korelasyonda her öğrencinin paylaştığı sınıf arkadaşlarının sayısı azaldıkça tasarım etkisi de azalır. Seyahat maliyeti bu istatistiksel kazancın karşısına çıkabilir."
    ],
    "topics": [
      "Küme",
      "Sınıf içi korelasyon",
      "Tasarım etkisi"
    ]
  },
  "quiz": [
    {
      "question": "Korelasyon bir iken etkin büyüklük kaçtır?",
      "options": [
        "5 kişi",
        "20 kişi",
        "100 kişi"
      ],
      "answer": 1,
      "explanation": "Her sınıfta beş kişi aynı türden bilgi taşıyınca yirmi bağımsız sınıf kalır."
    },
    {
      "question": "Korelasyon sıfır iken tasarım etkisi nedir?",
      "options": [
        "Beş kat",
        "Sıfır kat",
        "Bir kat"
      ],
      "answer": 2,
      "explanation": "Sınıf içi ortak değişim sıfırda iken 1 + 4ρ değeri bire iner."
    },
    {
      "question": "Etkin büyüklüğün azalması neyi değiştirir?",
      "options": [
        "Ortalamanın belirsizliğini",
        "Görüşülen gerçek kişi sayısını",
        "Sınıf başına seçilen kişiyi"
      ],
      "answer": 0,
      "explanation": "Kişi sayısı sabittir. Aynı bilgiyi paylaşmak ortalamanın varyansını değiştirir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Küme ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Sınıf içi korelasyon yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson07",
      "title": "Penn State · Cluster sampling",
      "note": "Aynı küme içindeki birimler ve küme örneklemesi için tasarım denklemlerini sunar."
    },
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson01",
      "title": "Penn State · Estimating population mean and total",
      "note": "Sonlu bir evrenden seçim ve ortalamanın örnekleme varyansını ele alır."
    }
  ],
  "revision": "Aralık 2026"
};
