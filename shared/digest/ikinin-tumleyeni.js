window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ikinin-tumleyeni"] = {
  "slug": "ikinin-tumleyeni",
  "predict": "Aynı dört biti ikinin tümleyeni olarak okuduğunda hangi sayıyı bulacaksın?",
  "transfer": {
    "prompt": "Dört bitlik bir sayacı 0111 konumundan bir adım ilerletiyorsun. Aynı ışık dizisi bir ekranda 8, diğerinde −8 görünüyor. İkisi de doğru okuyabilir mi?",
    "answer": "Yeni desen 1000 olur. İşaretsiz okumada en soldaki bitin ağırlığı 8, ikinin tümleyeninde ise −8’dir. İkinci gösterimde dört bitin taşıyabildiği en büyük pozitif sayıyı aşmış olursun."
  },
  "title": "Dört Bitte İkinin Tümleyeni",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir sayaç 0111’den 1000’e geçtiğinde neden bir okuyucu sekiz, başka bir okuyucu eksi sekiz görür?",
  "hook": "Bir sayaç 0111’den 1000’e geçtiğinde neden bir okuyucu sekiz, başka bir okuyucu eksi sekiz görür?",
  "bigIdea": "Her biti bulunduğu basamağın ağırlığıyla çarp ve topla. Dört bit için ağırlıklar soldan sağa −8, 4, 2 ve 1’dir. Soldaki bit bir olduğunda işaretli değer, işaretsiz değerden on altı daha küçüktür.",
  "story": [
    "Dört lambanın açık veya kapalı olması bir veri yolundaki dört biti temsil ediyor. Aynı desenin işaretsiz yorumunda bütün ağırlıklar pozitifken ikinin tümleyeninde en soldaki basamağın ağırlığı eksi sekizdir.",
    "Burada sözcük genişliği dört bitle sabittir. Başına sıfır ya da işaret biti eklemek farklı genişlikte bir kayıt oluşturur. Taşmada programlama dilinin nasıl davrandığı bu temsil kuralından ayrıca belirlenir."
  ],
  "core": [
    {
      "heading": "Bit değeri",
      "body": "İki değerden birini taşıyan ikili basamak. Her biti bulunduğu basamağın ağırlığıyla çarp ve topla. Dört bit için ağırlıklar soldan sağa −8, 4, 2 ve 1’dir. Soldaki bit bir olduğunda işaretli değer, işaretsiz değerden on altı daha küçüktür."
    },
    {
      "heading": "Sözcük genişliği",
      "body": "Bir değere ayrılan bit konumlarının sayısı. İşaretsiz ağırlıkların toplamı sekiz, dört, iki ve birin toplamı olan on beştir. İşaretli okumada ilk katkıyı eksi sekiz al. Diğer üç katkının toplamı yedidir."
    },
    {
      "heading": "İşaretsiz yorum",
      "body": "Bütün basamak ağırlıklarının pozitif olduğu okuma. İşaret ve büyüklük gösteriminde soldaki bit işareti, kalan üç bit yediyi verir. İkinin tümleyeninde ise aynı dizinin değeri eksi birdir. Burada sözcük genişliği dört bitle sabittir. Başına sıfır ya da işaret biti eklemek farklı genişlikte bir kayıt oluşturur. Taşmada programlama dilinin nasıl davrandığı bu temsil kuralından ayrıca belirlenir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Bit deseninin işaretsiz değeri ayarını değiştirince “Basamak katkısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Bit deseninin işaretsiz değeri · 7 işaretsiz değer",
        "predict": "0111 iki yorumda aynı sayıyı mı verir?",
        "do": "“Bit deseninin işaretsiz değeri” ayarını 7 işaretsiz değer olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "En soldaki bit = 0 / İkinci bit = 4 / Üçüncü bit = 2 / Birler biti = 1. 0111 dizisinin işaretsiz değeri 7, dört bit ikinin tümleyeni değeri 7.",
        "explain": "En soldaki bit sıfır olduğundan iki yorumun basamak toplamı eşittir."
      },
      {
        "title": "Bit deseninin işaretsiz değeri · 8 işaretsiz değer",
        "predict": "1000 deseninin tek yanık biti hangi katkıyı yapar?",
        "do": "“Bit deseninin işaretsiz değeri” ayarını 8 işaretsiz değer olarak seç. Sabit örnekle yan yana oku.",
        "observe": "En soldaki bit = -8 / İkinci bit = 0 / Üçüncü bit = 0 / Birler biti = 0. 1000 dizisinin işaretsiz değeri 8, dört bit ikinin tümleyeni değeri -8.",
        "explain": "İşaretli ağırlığı eksi sekizdir. Diğer bitlerin katkısı sıfırdır."
      },
      {
        "title": "Bit deseninin işaretsiz değeri · 15 işaretsiz değer",
        "predict": "1111’i eksi yedi okuyan biri hangi gösterimi kullanmıştır?",
        "do": "“Bit deseninin işaretsiz değeri” ayarını 15 işaretsiz değer olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "En soldaki bit = -8 / İkinci bit = 4 / Üçüncü bit = 2 / Birler biti = 1. 1111 dizisinin işaretsiz değeri 15, dört bit ikinin tümleyeni değeri -1.",
        "explain": "İşaret ve büyüklük gösteriminde soldaki bit işareti, kalan üç bit yediyi verir. İkinin tümleyeninde ise aynı dizinin değeri eksi birdir."
      }
    ]
  },
  "wow": [
    {
      "title": "İşaretsiz yorum",
      "body": "0111 iki yorumda aynı sayıyı mı verir? En soldaki bit sıfır olduğundan iki yorumun basamak toplamı eşittir. 0111 dizisinin işaretsiz değeri 7, dört bit ikinin tümleyeni değeri 7."
    },
    {
      "title": "İkinin tümleyeni",
      "body": "1000 deseninin tek yanık biti hangi katkıyı yapar? İşaretli ağırlığı eksi sekizdir. Diğer bitlerin katkısı sıfırdır. 1000 dizisinin işaretsiz değeri 8, dört bit ikinin tümleyeni değeri -8."
    },
    {
      "title": "Basamak ağırlığı",
      "body": "1111’i eksi yedi okuyan biri hangi gösterimi kullanmıştır? İşaret ve büyüklük gösteriminde soldaki bit işareti, kalan üç bit yediyi verir. İkinin tümleyeninde ise aynı dizinin değeri eksi birdir. 1111 dizisinin işaretsiz değeri 15, dört bit ikinin tümleyeni değeri -1."
    }
  ],
  "worked": {
    "prompt": "1111 deseninde bütün lambalar açıkken sonuç neden eksi birdir?",
    "steps": [
      "İşaretsiz ağırlıkların toplamı sekiz, dört, iki ve birin toplamı olan on beştir.",
      "İşaretli okumada ilk katkıyı eksi sekiz al. Diğer üç katkının toplamı yedidir."
    ],
    "result": "Eksi sekize yedi eklenince −1 bulunur. Dört bitin her biri aynı konumda kalmıştır."
  },
  "misconceptions": [
    {
      "myth": "En soldaki bir her zaman eksi bir anlamına gelir.",
      "truth": "Bu bitte taşınan ağırlık sözcük genişliğine bağlıdır ve dört bitte eksi sekizdir."
    },
    {
      "myth": "Dört bitle artı sekiz ve eksi sekiz birlikte saklanır.",
      "truth": "Dört bit ikinin tümleyeni aralığı eksi sekizden artı yediye kadardır."
    }
  ],
  "glossary": [
    {
      "term": "Bit",
      "definition": "İki değerden birini taşıyan ikili basamak."
    },
    {
      "term": "Sözcük genişliği",
      "definition": "Bir değere ayrılan bit konumlarının sayısı."
    },
    {
      "term": "İşaretsiz yorum",
      "definition": "Bütün basamak ağırlıklarının pozitif olduğu okuma."
    },
    {
      "term": "İkinin tümleyeni",
      "definition": "En üst basamağa negatif ağırlık veren işaretli tamsayı gösterimi."
    },
    {
      "term": "Basamak ağırlığı",
      "definition": "Bir konumdaki bir bitinin toplama yaptığı katkı."
    }
  ],
  "bridge": {
    "body": "Bir dosya biçiminde dört bitlik sıcaklık farkları saklanıyorsa alıcının hangi yorumu kullanacağını belirt. En küçük ve en büyük değerleri seçerek iki okuyucunun çıktısını karşılaştır.",
    "topics": [
      "Bit",
      "Sözcük genişliği",
      "İşaretsiz yorum"
    ]
  },
  "quiz": [
    {
      "question": "Bit deseninin işaretsiz değeri → 7 işaretsiz değer. “En soldaki bit” satırında hangi değeri bulursun?",
      "options": [
        "0 birim",
        "-8 birim",
        "4 birim"
      ],
      "answer": 0,
      "explanation": "En soldaki bit sıfır olduğundan iki yorumun basamak toplamı eşittir. 0111 dizisinin işaretsiz değeri 7, dört bit ikinin tümleyeni değeri 7."
    },
    {
      "question": "Dört Bitte İkinin Tümleyeni örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Bu bitte taşınan ağırlık sözcük genişliğine bağlıdır ve dört bitte eksi sekizdir.",
        "En soldaki bir her zaman eksi bir anlamına gelir.",
        "Dört bitle artı sekiz ve eksi sekiz birlikte saklanır."
      ],
      "answer": 0,
      "explanation": "Bu bitte taşınan ağırlık sözcük genişliğine bağlıdır ve dört bitte eksi sekizdir. Burada sözcük genişliği dört bitle sabittir. Başına sıfır ya da işaret biti eklemek farklı genişlikte bir kayıt oluşturur. Taşmada programlama dilinin nasıl davrandığı bu temsil kuralından ayrıca belirlenir."
    },
    {
      "question": "Bit deseninin işaretsiz değeri → 15 işaretsiz değer. “En soldaki bit” satırında hangi değeri bulursun?",
      "options": [
        "0 birim",
        "-8 birim",
        "4 birim"
      ],
      "answer": 1,
      "explanation": "İşaret ve büyüklük gösteriminde soldaki bit işareti, kalan üç bit yediyi verir. İkinin tümleyeninde ise aynı dizinin değeri eksi birdir. 1111 dizisinin işaretsiz değeri 15, dört bit ikinin tümleyeni değeri -1."
    }
  ],
  "next": [
    {
      "href": "ikili-sabit-nokta.html",
      "title": "İkili Sabit Noktada Onda Üç",
      "why": "Ondalık sistemde tek basamakla yazılan 0,3 değerini ikili sabit noktada neden tam tutturamayız?"
    },
    {
      "href": "gray-kodu.html",
      "title": "Gray Kodunda Komşu Sayaç Durumları",
      "why": "Bir sayaç 7'den 8'e geçerken dört işaret birden değişiyor. Aynı sayıları tek bitlik geçişlerle sıralayabilir misin?"
    }
  ],
  "sources": [
    {
      "title": "Cornell · İkinin tümleyenine giriş",
      "url": "https://www.cs.cornell.edu/~tomf/notes/cps104/twoscomp.html",
      "note": "Aynı bit dizisinin işaretsiz değerini ve ikinin tümleyeni karşılığını örneklerle ayırır."
    },
    {
      "title": "Cornell · Sayı temsilleri",
      "url": "https://www.cs.cornell.edu/courses/cs3410/2026sp/notes/numbers.html",
      "note": "Sözcük genişliğine göre ikili basamakların ve işaret bitinin yorumunu verir."
    }
  ],
  "revision": "Aralık 2026"
};
