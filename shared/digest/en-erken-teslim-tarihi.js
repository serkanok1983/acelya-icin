window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["en-erken-teslim-tarihi"] = {
  "slug": "en-erken-teslim-tarihi",
  "predict": "İşleri teslim gününe göre sıralarsan hangisi gecikecek, yoksa hepsi yetişecek mi?",
  "transfer": {
    "prompt": "Bir yazıcıda basılmayı bekleyen iki iş var. Altı dakikalık afişin teslimine yedi, iki dakikalık biletin teslimine sekiz dakika kalmış. Önce kısa işi basmak iyi fikir mi?",
    "answer": "Bileti önce basarsan afiş sekizinci dakikada biter ve bir dakika gecikir. Afişle başlarsan işler altıncı ve sekizinci dakikalarda tamamlanır. Bu sırada iki teslim tarihini de tutturursun."
  },
  "title": "Tek Makinede En Erken Teslim Tarihi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Geç kalan en kötü işi korumak için süreleri mi, teslim tarihlerini mi sıralamalısın?",
  "hook": "Geç kalan en kötü işi korumak için süreleri mi, teslim tarihlerini mi sıralamalısın?",
  "bigIdea": "En erken teslim tarihi kuralı işleri artan teslim tarihine göre dizer. Tek makinede bütün işler başlangıçta hazırken en büyük teslim sapmasını en küçük yapar. Sapma tamamlanma günü eksi teslim günüdür, erkenden biten işler için negatif olabilir.",
  "story": [
    "Tek bir makine başta hazır üç işi ara vermeden yapıyor. A dört gün sürüyor ve yedinci gün, C üç gün sürüyor ve sekizinci gün teslim edilmeli. B iki gün sürüyor. B’nin teslim tarihini değiştirerek işlerin bitişini kronolojik sırayla izle.",
    "Bu kural ortalama bekleme süresini veya geç iş sayısını en aza indirme garantisi vermez. İşlerin farklı günlerde gelmesi, farklı makineler veya öncelik zorunluluğu problemin koşullarını değiştirir. Eşit vadede burada harf sırası kullanılır."
  ],
  "core": [
    {
      "heading": "Teslim tarihi",
      "body": "İşin tamamlanmasının beklendiği hedef gün. En erken teslim tarihi kuralı işleri artan teslim tarihine göre dizer. Tek makinede bütün işler başlangıçta hazırken en büyük teslim sapmasını en küçük yapar. Sapma tamamlanma günü eksi teslim günüdür, erkenden biten işler için negatif olabilir."
    },
    {
      "heading": "Tamamlanma zamanı",
      "body": "İşin makineden çıktığı gerçek zaman. A ve B aynı vadede olduğundan A önce yapılır. A dördüncü, B altıncı, C dokuzuncu günde tamamlanır. Tamamlanmadan vade gününü çıkar. A için 4 − 7, B için 6 − 7, C için 9 − 8 hesaplanır."
    },
    {
      "heading": "Teslim sapması",
      "body": "Tamamlanma zamanı ile hedef tarih arasındaki işaretli fark. Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez. Bu kural ortalama bekleme süresini veya geç iş sayısını en aza indirme garantisi vermez. İşlerin farklı günlerde gelmesi, farklı makineler veya öncelik zorunluluğu problemin koşullarını değiştirir. Eşit vadede burada harf sırası kullanılır."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. B işinin teslim günü ayarını değiştirince “Teslim sapması (gün)” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "B işinin teslim günü · 3 gün",
        "predict": "B üçüncü gün teslim edilecekse niçin başa gelir?",
        "do": "“B işinin teslim günü” ayarını 3 gün olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "B = -1 / A = -1 / C = 1. İş sırası B → A → C. En büyük teslim sapması 1 gün.",
        "explain": "Kural işlem süresine değil üç vadenin sıralamasına bakar."
      },
      {
        "title": "B işinin teslim günü · 7 gün",
        "predict": "B yedinci güne geldiğinde negatif sapma ne anlama gelir?",
        "do": "“B işinin teslim günü” ayarını 7 gün olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A = -3 / B = -1 / C = 1. İş sırası A → B → C. En büyük teslim sapması 1 gün.",
        "explain": "İş vadesinden önce bitmiştir. İşin süresi veya maliyeti negatif değildir."
      },
      {
        "title": "B işinin teslim günü · 10 gün",
        "predict": "Teslim günü ona ötelenince B’nin son sıraya gelmesi bitiş gününü uzatır mı?",
        "do": "“B işinin teslim günü” ayarını 10 gün olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A = -3 / C = -1 / B = -1. İş sırası A → C → B. En büyük teslim sapması -1 gün.",
        "explain": "Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez."
      }
    ]
  },
  "wow": [
    {
      "title": "Teslim sapması",
      "body": "B üçüncü gün teslim edilecekse niçin başa gelir? Kural işlem süresine değil üç vadenin sıralamasına bakar. İş sırası B → A → C. En büyük teslim sapması 1 gün."
    },
    {
      "title": "Azami sapma",
      "body": "B yedinci güne geldiğinde negatif sapma ne anlama gelir? İş vadesinden önce bitmiştir. İşin süresi veya maliyeti negatif değildir. İş sırası A → B → C. En büyük teslim sapması 1 gün."
    },
    {
      "title": "Kesintisiz işlem",
      "body": "Teslim günü ona ötelenince B’nin son sıraya gelmesi bitiş gününü uzatır mı? Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez. İş sırası A → C → B. En büyük teslim sapması -1 gün."
    }
  ],
  "worked": {
    "prompt": "B’nin vadesi yedinci gün olduğunda harf sırasıyla hangi sapmalar oluşur?",
    "steps": [
      "A ve B aynı vadede olduğundan A önce yapılır. A dördüncü, B altıncı, C dokuzuncu günde tamamlanır.",
      "Tamamlanmadan vade gününü çıkar. A için 4 − 7, B için 6 − 7, C için 9 − 8 hesaplanır."
    ],
    "result": "Sapmalar −3, −1 ve +1 gündür. En büyük sapma C’de bir gündür."
  },
  "misconceptions": [
    {
      "myth": "En kısa iş önce yapılmalıdır.",
      "truth": "Bu farklı bir amaç için uygun olabilir. En büyük teslim sapmasında belirleyici anahtar vadedir."
    },
    {
      "myth": "Negatif sapma gecikmiş iş demektir.",
      "truth": "Negatif sapma teslim tarihinden önce bitişi gösterir."
    }
  ],
  "glossary": [
    {
      "term": "Teslim tarihi",
      "definition": "İşin tamamlanmasının beklendiği hedef gün."
    },
    {
      "term": "Tamamlanma zamanı",
      "definition": "İşin makineden çıktığı gerçek zaman."
    },
    {
      "term": "Teslim sapması",
      "definition": "Tamamlanma zamanı ile hedef tarih arasındaki işaretli fark."
    },
    {
      "term": "Azami sapma",
      "definition": "Bütün işlerin teslim sapmalarının en büyük değeri."
    },
    {
      "term": "Kesintisiz işlem",
      "definition": "Başladıktan sonra duraklatılmadan tamamlanan iş."
    }
  ],
  "bridge": {
    "body": "Üç basılı işin vade kartlarını değiştirip her sırada son bitiş gününü ve en büyük sapmayı ayrı hesapla. Aynı toplam iş yükünün farklı gecikme sonuçları doğurduğunu göster.",
    "topics": [
      "Teslim tarihi",
      "Tamamlanma zamanı",
      "Teslim sapması"
    ]
  },
  "quiz": [
    {
      "question": "B işinin teslim günü → 3 gün. “C” satırında hangi değeri bulursun?",
      "options": [
        "-1 gün",
        "1 gün",
        "2 gün"
      ],
      "answer": 1,
      "explanation": "Kural işlem süresine değil üç vadenin sıralamasına bakar. İş sırası B → A → C. En büyük teslim sapması 1 gün."
    },
    {
      "question": "Tek Makinede En Erken Teslim Tarihi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "En kısa iş önce yapılmalıdır.",
        "Bu farklı bir amaç için uygun olabilir. En büyük teslim sapmasında belirleyici anahtar vadedir.",
        "Negatif sapma gecikmiş iş demektir."
      ],
      "answer": 1,
      "explanation": "Bu farklı bir amaç için uygun olabilir. En büyük teslim sapmasında belirleyici anahtar vadedir. Bu kural ortalama bekleme süresini veya geç iş sayısını en aza indirme garantisi vermez. İşlerin farklı günlerde gelmesi, farklı makineler veya öncelik zorunluluğu problemin koşullarını değiştirir. Eşit vadede burada harf sırası kullanılır."
    },
    {
      "question": "B işinin teslim günü → 10 gün. “C” satırında hangi değeri bulursun?",
      "options": [
        "-3 gün",
        "0 gün",
        "-1 gün"
      ],
      "answer": 2,
      "explanation": "Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez. İş sırası A → C → B. En büyük teslim sapması -1 gün."
    }
  ],
  "next": [
    {
      "href": "kritik-yol-ve-bolluk.html",
      "title": "Proje Ağında Kritik Yol ve Bolluk",
      "why": "Bir işi bir gün hızlandırmak hangi durumda projenin bitiş tarihini hiç değiştirmez?"
    },
    {
      "href": "minimaks-pismanlik.html",
      "title": "Belirsizlikte En Küçük Azami Pişmanlık",
      "why": "Hangi günün geleceği bilinmiyorsa, sonradan en fazla ne kadar fırsat kaçırmış olabileceğini nasıl sınırlarsın?"
    }
  ],
  "sources": [
    {
      "title": "Kleinberg ve Tardos · Teslim zamanına göre sıralama",
      "url": "https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/04GreedyAlgorithmsI.pdf",
      "note": "Bir makinede en büyük teslim sapmasını azaltan iş sırası için yer değiştirme gerekçesini verir."
    },
    {
      "title": "Washington Üniversitesi · Açgözlü çizelgeleme",
      "url": "https://courses.cs.washington.edu/courses/cse417/24au/lectures/Lecture10/Lecture10_ho.pdf",
      "note": "İş süreleri ile teslim tarihlerini kullanarak açgözlü sıralamayı kurar."
    }
  ],
  "revision": "Aralık 2026"
};
