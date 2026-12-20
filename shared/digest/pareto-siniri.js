window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pareto-siniri"] = {
  "predict": "Seçtiğin sürede M’yi eleyebilir misin, hangi tasarım iki ölçütte de üstün gelir?",
  "transfer": {
    "prompt": "M ve L aynı sürede aynı fiyatı verirse yalnız bu bilgilere dayanarak birini silebilir misin?",
    "answer": "İki ölçüt de eşit. Aralarında kesin bir üstünlük yok. Birini seçmek için baskı kalitesi gibi başka bir ölçüte bakabilirim."
  },
  "slug": "pareto-siniri",
  "title": "İki Ölçütlü Tasarımda Pareto Sınırı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir gün erken teslim için bir birim fazla ödemeye değer mi? Maliyet 6 iken M’yi 5 günden 6 güne taşı. Sarı noktanın taralı bölgeye girişini izle.",
  "hook": "Bir gün erken teslim için bir birim fazla ödemeye değer mi? Afişleri fuara yetiştireceksin. Matbaa K dört günde sekiz birime, L altı günde beş birime basıyor. Üçüncü matbaanın teklifini bekliyorsun. Bir günün senin için fiyatını bilmeden de bazı teklifleri eleyebilir misin?",
  "bigIdea": "Bir rakip hiçbir ölçütte daha kötü değilse ve en az birinde daha iyiyse teklifi eler. Bu yolla elenmeyen teklifler Pareto sınırını oluşturur.",
  "story": [
    "Bir ekip üç teslimat tasarımını inceliyor. K tasarımı 4 gün ve 8 maliyet birimi, L tasarımı 6 gün ve 5 birim gerektiriyor. M’nin maliyeti 6 birimken teslim süresini değiştir. Her iki ölçütte de küçük değer tercih edilir.",
    "Sınır seçenekleri daraltır ama tek başına zamanla maliyet arasında kur çevrimi yapmaz. Dördüncü bir tasarım ortaya çıkarsa eski sınırdaki bir nokta baskılanabilir. Sonuç yalnız gösterilen aday kümesi için geçerlidir.",
    "Tasarımcı, teklifi listeden sildiğimi görünce durdurdu. ‘Bu kâğıt daha pahalı ama baskıyı bir gün önce teslim ediyoruz.’ Erken teslimin değeri fuarın açılacağı güne bağlıydı. Teklifleri elerken bir günlük farkın işe yaramayacağına kimin karar vereceğini hiç düşünmemiştim."
  ],
  "core": [
    {
      "heading": "Amaç",
      "body": "Karşılaştırmada büyütülmek veya küçültülmek istenen ölçü. Bir tasarım diğerinden her ölçütte en az onun kadar iyi ve en az bir ölçütte daha iyi ise ona baskındır. Hiçbir başka seçeneğin baskın olmadığı tasarımlar bu sonlu kümenin Pareto sınırını oluşturur."
    },
    {
      "heading": "Baskınlık",
      "body": "Bir adayın bütün ölçütlerde en az eşdeğer ve birinde kesin daha iyi olması. M ile L aynı sürede teslim eder. M’nin maliyeti 6, L’nin maliyeti 5’tir. L, M’den daha pahalı veya daha yavaş olduğu hiçbir ölçüt bırakmaz. K ise L’den hızlı ama pahalıdır."
    },
    {
      "heading": "Pareto sınırı",
      "body": "Başka bir aday tarafından baskılanmayan sonuçlar kümesi. K daha pahalı kaldığı için hız tek başına baskınlık yaratmaz. Sınır seçenekleri daraltır ama tek başına zamanla maliyet arasında kur çevrimi yapmaz. Dördüncü bir tasarım ortaya çıkarsa eski sınırdaki bir nokta baskılanabilir. Sonuç yalnız gösterilen aday kümesi için geçerlidir."
    },
    {
      "heading": "Dikdörtgenin kenarı da önemli",
      "body": "Yatay eksen gün sayısını, düşey eksen maliyeti gösteriyor. M’den sola ve aşağı bak. Taralı bölgenin sağ kenarı aynı sürede daha ucuz, üst kenarı aynı fiyata daha hızlı teklifleri de içerir. Tam aynı noktaya düşen iki teklif eşdeğerdir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "M altı günde teslim ediyorsa hangi tasarım onu eleyebilir?",
        "M ile L aynı sürede teslim eder. M’nin maliyeti 6, L’nin maliyeti 5’tir.",
        "L, M’den daha pahalı veya daha yavaş olduğu hiçbir ölçüt bırakmaz. K ise L’den hızlı ama pahalıdır.",
        "M baskılanır. K ve L arasında tercih yapmak için ek bir öncelik gerekir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#siparis-secimi\">Hangi teklif elenebilir?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Hangi teklif elenebilir?",
        "id": "deney-siparis-secimi",
        "predict": "M teklifinin tek bir ölçütte iyileşmesi hangi durumda elenmesini önler?",
        "do": "Maliyet 6 iken M’yi 5 günden 6 güne taşı. Sarı noktanın taralı bölgeye girişini izle.",
        "observe": "Süreler eşitlenince L’nin bir birimlik fiyat üstünlüğü M’yi elemeye yeter.",
        "explain": "M yeşil, K mavi, L sarıdır. Noktalar çakışırsa üst satırdaki koordinatları karşılaştır."
      },
      {
        "title": "M tasarımının süresi · 4 gün",
        "predict": "M dört gün sürdüğünde K ile süre eşitliği hangi ölçütü belirleyici kılar?",
        "do": "“M tasarımının süresi” ayarını 4 gün olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "K = 1 / L = 0 / M = 0. Baskılanmayan tasarımlar: L, M. M için süre 4, maliyet 6.",
        "explain": "M daha düşük maliyetle aynı süreyi sağladığında K’yı baskılar.",
        "id": "deney-m-tasariminin-suresi-4-gun"
      },
      {
        "title": "M tasarımının süresi · 6 gün",
        "predict": "M altı gün sürerken onu hangi aday iki ölçütü birlikte karşılayarak eler?",
        "do": "“M tasarımının süresi” ayarını 6 gün olarak seç. Sabit örnekle yan yana oku.",
        "observe": "K = 0 / L = 0 / M = 1. Baskılanmayan tasarımlar: K, L. M için süre 6, maliyet 6.",
        "explain": "L aynı teslim süresinde bir birim daha düşük maliyete sahiptir.",
        "id": "deney-m-tasariminin-suresi-6-gun"
      },
      {
        "title": "M tasarımının süresi · 8 gün",
        "predict": "M’nin süresi sekiz güne çıkınca K daha hızlı olduğu için mutlaka baskın mı?",
        "do": "“M tasarımının süresi” ayarını 8 gün olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "K = 0 / L = 0 / M = 1. Baskılanmayan tasarımlar: K, L. M için süre 8, maliyet 6.",
        "explain": "K daha pahalı kaldığı için hız tek başına baskınlık yaratmaz.",
        "id": "deney-m-tasariminin-suresi-8-gun"
      }
    ]
  },
  "wow": [
    {
      "title": "Pareto sınırı",
      "body": "M dört gün sürdüğünde K ile süre eşitliği hangi ölçütü belirleyici kılar? M daha düşük maliyetle aynı süreyi sağladığında K’yı baskılar. Baskılanmayan tasarımlar: L, M. M için süre 4, maliyet 6."
    },
    {
      "title": "Ödünleşim",
      "body": "M altı gün sürerken onu hangi aday iki ölçütü birlikte karşılayarak eler? L aynı teslim süresinde bir birim daha düşük maliyete sahiptir. Baskılanmayan tasarımlar: K, L. M için süre 6, maliyet 6."
    },
    {
      "title": "Aday kümesi",
      "body": "M’nin süresi sekiz güne çıkınca K daha hızlı olduğu için mutlaka baskın mı? K daha pahalı kaldığı için hız tek başına baskınlık yaratmaz. Baskılanmayan tasarımlar: K, L. M için süre 8, maliyet 6."
    }
  ],
  "worked": {
    "title": "Bir günlük avantaj",
    "prompt": "M beş günde altı birime teslim ediyor. Daha ucuz olan L onu eleyebilir mi?",
    "steps": [
      "L bir birim daha ucuz, ama bir gün daha geç.",
      "K bir gün erken, fakat iki birim pahalı.",
      "M’yi elemek için en geç beş günde ve en çok altı birime bir teklif gerekir. Ölçütlerden biri de kesinlikle daha iyi olmalı."
    ],
    "result": "İki rakip de bunu başaramıyor. M listede kalır."
  },
  "misconceptions": [
    {
      "myth": "Sınırın üzerindeki her tasarım aynı ölçüde hızlıdır.",
      "truth": "Sınırdaki tasarımlar farklı süreler karşılığında farklı maliyetler sunabilir."
    },
    {
      "myth": "En ucuz tasarım dışındakiler hemen elenir.",
      "truth": "Daha pahalı bir tasarım süre kazandırıyorsa iki ölçütlü karşılaştırmada kalabilir."
    }
  ],
  "glossary": [
    {
      "term": "Amaç",
      "definition": "Karşılaştırmada büyütülmek veya küçültülmek istenen ölçü."
    },
    {
      "term": "Baskınlık",
      "definition": "Bir adayın bütün ölçütlerde en az eşdeğer ve birinde kesin daha iyi olması."
    },
    {
      "term": "Pareto sınırı",
      "definition": "Başka bir aday tarafından baskılanmayan sonuçlar kümesi."
    },
    {
      "term": "Ödünleşim",
      "definition": "Bir ölçütte iyileşmenin diğerinde bedel gerektirmesi."
    },
    {
      "term": "Aday kümesi",
      "definition": "Karşılaştırmaya alınan bütün uygulanabilir tasarımlar."
    }
  ],
  "bridge": {
    "body": "Ekibin gerçek tercihini öğrenmek için bir günlük kazanç karşılığında ödeyebileceği maliyeti sor. Önce baskılanan adayları ele, sonra kalan ödünleşimleri anlat.",
    "topics": [
      "Amaç",
      "Baskınlık",
      "Pareto sınırı"
    ]
  },
  "quiz": [
    {
      "question": "Pareto sınırında üç teklif varsa bu bize ne söyler?",
      "options": [
        "Üçünün de fiyatı aynıdır.",
        "En ucuz teklif en erken teslim edilir.",
        "Hiçbiri diğerini iki ölçütü birlikte gözeterek eleyemiyor."
      ],
      "answer": 2,
      "explanation": "Sınırda kalmak için bir rakibin kesin üstünlüğünden kaçınmak yeterli. Tercih için ek bilgi gerekebilir."
    },
    {
      "question": "İki Ölçütlü Tasarımda Pareto Sınırı örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Sınırın üzerindeki her tasarım aynı ölçüde hızlıdır.",
        "En ucuz tasarım dışındakiler hemen elenir.",
        "Sınırdaki tasarımlar farklı süreler karşılığında farklı maliyetler sunabilir."
      ],
      "answer": 2,
      "explanation": "Sınırdaki tasarımlar farklı süreler karşılığında farklı maliyetler sunabilir. Sınır seçenekleri daraltır ama tek başına zamanla maliyet arasında kur çevrimi yapmaz. Dördüncü bir tasarım ortaya çıkarsa eski sınırdaki bir nokta baskılanabilir. Sonuç yalnız gösterilen aday kümesi için geçerlidir."
    },
    {
      "question": "M tasarımının süresi → 8 gün. “M” satırında hangi değeri bulursun?",
      "options": [
        "1 tasarım",
        "0 tasarım",
        "2 tasarım"
      ],
      "answer": 0,
      "explanation": "K daha pahalı kaldığı için hız tek başına baskınlık yaratmaz. Baskılanmayan tasarımlar: K, L. M için süre 8, maliyet 6."
    }
  ],
  "next": [
    {
      "href": "minimaks-pismanlik.html",
      "title": "Belirsizlikte En Küçük Azami Pişmanlık",
      "why": "Hangi günün geleceği bilinmiyorsa, sonradan en fazla ne kadar fırsat kaçırmış olabileceğini nasıl sınırlarsın?"
    },
    {
      "href": "kritik-yol-ve-bolluk.html",
      "title": "Proje Ağında Kritik Yol ve Bolluk",
      "why": "Bir işi bir gün hızlandırmak hangi durumda projenin bitiş tarihini hiç değiştirmez?"
    }
  ],
  "sources": [
    {
      "title": "Boyd ve Vandenberghe · Vektör amaçlar ve Pareto noktaları",
      "url": "https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf",
      "note": "Birden çok amaç olduğunda baskınlık ve Pareto optimumu kavramlarını tanımlar."
    },
    {
      "title": "City University of Hong Kong · Çok amaçlı eniyileme",
      "url": "https://optima.cs.cityu.edu.hk/research/moo.html",
      "note": "Farklı amaçların eşzamanlı olarak iyileştirilemediği adayların nasıl seçildiğini açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir gün erken teslim için bir birim fazla ödemeye değer mi?",
    "intro": "Afişleri fuara yetiştireceksin. Matbaa K dört günde sekiz birime, L altı günde beş birime basıyor. Üçüncü matbaanın teklifini bekliyorsun. Bir günün senin için fiyatını bilmeden de bazı teklifleri eleyebilir misin?",
    "lens": "M noktasını L ile aynı hizadan sola ve sağa kaydır. Yatay ve düşey farkların hangi durumda aynı teklifi desteklediğini incele.",
    "practice": "Teklifin yerini değiştir",
    "takeaway": "Bir rakip hiçbir ölçütte daha kötü değilse ve en az birinde daha iyiyse teklifi eler. Bu yolla elenmeyen teklifler Pareto sınırını oluşturur."
  },
  "moments": {
    "5 gün": {
      "at": 940,
      "question": "M beşinci günde hangi üstünlüğünü korudu?",
      "description": "M, L’den bir gün erken geliyor. K daha hızlı olsa da M’den pahalı."
    },
    "7 gün": {
      "at": 940,
      "question": "M yedi güne geldiğinde hangi iki fark L’yi gösteriyor?",
      "description": "L altı günde beş birime teslim ediyor. M’den bir gün erken ve bir birim daha ucuz."
    }
  }
};
