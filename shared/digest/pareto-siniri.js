window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pareto-siniri"] = {
  "predict": "Seçtiğin sürede M’yi eleyebilir misin, hangi tasarım iki ölçütte de üstün gelir?",
  "transfer": {
    "prompt": "Üç kulaklıktan A 200 gram ve 20 saat dayanıyor, B 180 gram ve 20 saat, C 210 gram ve 30 saat. Yalnızca hafiflik ve pil ömrü önemliyse hangilerini listende tutarsın?",
    "answer": "B, A kadar uzun çalışıyor ve daha hafif. Bu yüzden A’yı eleyebilirsin. B ile C arasında ise daha uzun pil ömrü için fazladan 30 gram taşımaya razı olup olmadığına sen karar verirsin."
  },
  "slug": "pareto-siniri",
  "title": "İki Ölçütlü Tasarımda Pareto Sınırı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Hem ucuzluğu hem kısa süreyi isteyen bir tasarımcı hangi seçenekleri baştan eleyebilir?",
  "hook": "Hem ucuzluğu hem kısa süreyi isteyen bir tasarımcı hangi seçenekleri baştan eleyebilir?",
  "bigIdea": "Bir tasarım diğerinden her ölçütte en az onun kadar iyi ve en az bir ölçütte daha iyi ise ona baskındır. Hiçbir başka seçeneğin baskın olmadığı tasarımlar bu sonlu kümenin Pareto sınırını oluşturur.",
  "story": [
    "Bir ekip üç teslimat tasarımını inceliyor. K tasarımı 4 gün ve 8 maliyet birimi, L tasarımı 6 gün ve 5 birim gerektiriyor. M’nin maliyeti 6 birimken teslim süresini değiştir. Her iki ölçütte de küçük değer tercih edilir.",
    "Sınır seçenekleri daraltır ama tek başına zamanla maliyet arasında kur çevrimi yapmaz. Dördüncü bir tasarım ortaya çıkarsa eski sınırdaki bir nokta baskılanabilir. Sonuç yalnız gösterilen aday kümesi için geçerlidir."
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
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. M tasarımının süresi ayarını değiştirince “Tasarıma baskın olan alternatif sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "M tasarımının süresi · 4 gün",
        "predict": "M dört gün sürdüğünde K ile süre eşitliği hangi ölçütü belirleyici kılar?",
        "do": "“M tasarımının süresi” ayarını 4 gün olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "K = 1 / L = 0 / M = 0. Baskılanmayan tasarımlar: L, M. M için süre 4, maliyet 6.",
        "explain": "M daha düşük maliyetle aynı süreyi sağladığında K’yı baskılar."
      },
      {
        "title": "M tasarımının süresi · 6 gün",
        "predict": "M altı gün sürerken onu hangi aday iki ölçütü birlikte karşılayarak eler?",
        "do": "“M tasarımının süresi” ayarını 6 gün olarak seç. Sabit örnekle yan yana oku.",
        "observe": "K = 0 / L = 0 / M = 1. Baskılanmayan tasarımlar: K, L. M için süre 6, maliyet 6.",
        "explain": "L aynı teslim süresinde bir birim daha düşük maliyete sahiptir."
      },
      {
        "title": "M tasarımının süresi · 8 gün",
        "predict": "M’nin süresi sekiz güne çıkınca K daha hızlı olduğu için mutlaka baskın mı?",
        "do": "“M tasarımının süresi” ayarını 8 gün olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "K = 0 / L = 0 / M = 1. Baskılanmayan tasarımlar: K, L. M için süre 8, maliyet 6.",
        "explain": "K daha pahalı kaldığı için hız tek başına baskınlık yaratmaz."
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
    "prompt": "M altı günde teslim ediyorsa hangi tasarım onu eleyebilir?",
    "steps": [
      "M ile L aynı sürede teslim eder. M’nin maliyeti 6, L’nin maliyeti 5’tir.",
      "L, M’den daha pahalı veya daha yavaş olduğu hiçbir ölçüt bırakmaz. K ise L’den hızlı ama pahalıdır."
    ],
    "result": "M baskılanır. K ve L arasında tercih yapmak için ek bir öncelik gerekir."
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
      "question": "M tasarımının süresi → 4 gün. “M” satırında hangi değeri bulursun?",
      "options": [
        "1 tasarım",
        "2 tasarım",
        "0 tasarım"
      ],
      "answer": 2,
      "explanation": "M daha düşük maliyetle aynı süreyi sağladığında K’yı baskılar. Baskılanmayan tasarımlar: L, M. M için süre 4, maliyet 6."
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
  "revision": "Aralık 2026"
};
