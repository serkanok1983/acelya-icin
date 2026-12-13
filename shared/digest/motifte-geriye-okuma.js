window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["motifte-geriye-okuma"] = {
  "predict": "İkinci ve üçüncü vuruşlarda fa ile mi hangi sırada duyulacak?",
  "transfer": {
    "prompt": "Bir ezginin ilk beş sesi do–mi–sol–mi–do. Bu sesleri tersten çaldığında değişiklik duymadın. Geriye okumayı işiterek sınamak için tek bir sesi nerede değiştirirsin?",
    "answer": "İkinci sesi re yaparsan ileri sıra do–re–sol–mi–do olur. Geriye okumada re dördüncü sıraya geçer. Yalnız ortadaki sesi değiştirseydin o ses iki yönde de üçüncü sırada kalacağı için simetri korunurdu."
  },
  "slug": "motifte-geriye-okuma",
  "title": "Motifi sondan başa duymak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir çellist defterine re, fa, mi, la yazıyor. Dört notalık bir motifin sondan başa çalındığını, yalnızca genel iniş çıkış izlenimine kapılmadan nasıl denetlersin?",
  "hook": "Dört notalık bir motifin sondan başa çalındığını, yalnızca genel iniş çıkış izlenimine kapılmadan nasıl denetlersin?",
  "bigIdea": "Yalnız uçları bilmek tam sırayı vermez. Dört konumun tamamı geriye okumayı sınamak için ölçüt sağlar. İkinci dizinin birinci sesi ilkinin dördüncüsüne, ikincisi ilkinin üçüncüsüne karşılık gelir.",
  "story": [
    "Bir çellist defterine re, fa, mi, la yazıyor. Yan sayfaya dört boş kutu çizip ilk sayfayı sondan başlayarak kopyalıyor. Her iki satırda sesler eşit aralıklı. İki dizinin başını ve sonunu karşılaştırdıktan sonra ortadaki iki notayı da denetime kat.",
    "“Re–fa–mi–la. Dört ses soldan sağa eşit aralıkla duyulur.” “La–mi–fa–re. Başlangıç aralığı ve tek tek seslerin uzunluğu aynı.” Eşleme kalan iki konumda da geçerlidir. Dört perdeden oluşan sıra başka ses eklenmeden tam tersine çevrilmiştir. Bu deneyde bütün süreler eş seçildi. Eşit olmayan sürelerle geriye okurken yalnız perde sırasının mı, perde ve süre çiftlerinin birlikte mi ters çevrildiğini ayrıca belirtmek gerekir."
  ],
  "core": [
    {
      "heading": "Geriye okuma",
      "body": "Bir ezgisel sıranın son elemanından başlayarak geriye doğru yeniden kurulması. İlk dizinin başı re, sonu la ve ortadaki sesleri sırasıyla fa ile mi’dir. Yalnız uçları bilmek tam sırayı vermez. Dört konumun tamamı geriye okumayı sınamak için ölçüt sağlar."
    },
    {
      "heading": "Konum eşlemesi",
      "body": "Bir dizideki sesin başka dizide hangi sıra numarasına denk geldiğini belirleme. İkinci dizinin birinci sesi ilkinin dördüncüsüne, ikincisi ilkinin üçüncüsüne karşılık gelir. Eşleme kalan iki konumda da geçerlidir. Dört perdeden oluşan sıra başka ses eklenmeden tam tersine çevrilmiştir."
    },
    {
      "heading": "Perde sırası",
      "body": "Bir ezgide işitilen ses yüksekliklerinin zamana göre dizilişi. Başlangıç motifinin içindeki sol ve mi’yi sondan başa sırala. Bu deneyde bütün süreler eş seçildi. Eşit olmayan sürelerle geriye okurken yalnız perde sırasının mı, perde ve süre çiftlerinin birlikte mi ters çevrildiğini ayrıca belirtmek gerekir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "İleri sıra · ilk okuma",
        "predict": "Dört notalık bir motifin sondan başa çalındığını, yalnızca genel iniş çıkış izlenimine kapılmadan nasıl denetlersin?",
        "do": "“İleri sıra” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "İlk dizinin başı re, sonu la ve ortadaki sesleri sırasıyla fa ile mi’dir.",
        "explain": "Yalnız uçları bilmek tam sırayı vermez. Dört konumun tamamı geriye okumayı sınamak için ölçüt sağlar."
      },
      {
        "title": "Geriye okuma · karşılaştırma",
        "predict": "“Geriye okuma” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? İlk dizinin başı re, sonu la ve ortadaki sesleri sırasıyla fa ile mi’dir.",
        "do": "“Geriye okuma” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "İkinci dizinin birinci sesi ilkinin dördüncüsüne, ikincisi ilkinin üçüncüsüne karşılık gelir.",
        "explain": "Eşleme kalan iki konumda da geçerlidir. Dört perdeden oluşan sıra başka ses eklenmeden tam tersine çevrilmiştir."
      },
      {
        "title": "Perde sırası · sınır",
        "predict": "Geri sıradaki en tiz sesin hangi konuma geçeceğini notaları tek tek ters çevirmeden tahmin edebilir misin?",
        "do": "İleri sırada en tiz sesin yerini işaretle. Dört konumlu geriye eşlemede bu konumun karşılığını bul.",
        "observe": "İleri dizinin dördüncü sesi la, geri dizinin birinci sesidir. En tiz perde değişmeden başlangıca taşınır.",
        "explain": "Bu deneyde bütün süreler eş seçildi. Eşit olmayan sürelerle geriye okurken yalnız perde sırasının mı, perde ve süre çiftlerinin birlikte mi ters çevrildiğini ayrıca belirtmek gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "İleri sıra",
      "body": "İlk dizinin başı re, sonu la ve ortadaki sesleri sırasıyla fa ile mi’dir. Yalnız uçları bilmek tam sırayı vermez. Dört konumun tamamı geriye okumayı sınamak için ölçüt sağlar."
    },
    {
      "title": "Geriye okuma",
      "body": "İkinci dizinin birinci sesi ilkinin dördüncüsüne, ikincisi ilkinin üçüncüsüne karşılık gelir. Eşleme kalan iki konumda da geçerlidir. Dört perdeden oluşan sıra başka ses eklenmeden tam tersine çevrilmiştir."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Bu deneyde bütün süreler eş seçildi. Eşit olmayan sürelerle geriye okurken yalnız perde sırasının mı, perde ve süre çiftlerinin birlikte mi ters çevrildiğini ayrıca belirtmek gerekir."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte geriye okuma",
    "prompt": "Birinin re–sol–mi–la motifini la–sol–mi–re olarak geri yazdığını düşün. Hangi konumlar düzeltme ister?",
    "steps": [
      "Uçları karşılaştır. La ve re ters sıradaki doğru uçlardır.",
      "Başlangıç motifinin içindeki sol ve mi’yi sondan başa sırala."
    ],
    "result": "İkinci ve üçüncü konum yer değiştirmelidir. Tam geri sıra la–mi–sol–re olur."
  },
  "misconceptions": [
    {
      "myth": "Yalnız ilk ve son ses yer değiştirince her motif tam geri okunmuş olur.",
      "truth": "Yalnız uçları bilmek tam sırayı vermez. Dört konumun tamamı geriye okumayı sınamak için ölçüt sağlar. İkinci ve üçüncü konum yer değiştirmelidir. Tam geri sıra la–mi–sol–re olur."
    },
    {
      "myth": "Geri okuma bütün notaların başlangıç perdesine göre yansıtılmasıdır.",
      "truth": "Eşleme kalan iki konumda da geçerlidir. Dört perdeden oluşan sıra başka ses eklenmeden tam tersine çevrilmiştir. Bu deneyde bütün süreler eş seçildi. Eşit olmayan sürelerle geriye okurken yalnız perde sırasının mı, perde ve süre çiftlerinin birlikte mi ters çevrildiğini ayrıca belirtmek gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Geriye okuma",
      "definition": "Bir ezgisel sıranın son elemanından başlayarak geriye doğru yeniden kurulması."
    },
    {
      "term": "Konum eşlemesi",
      "definition": "Bir dizideki sesin başka dizide hangi sıra numarasına denk geldiğini belirleme."
    },
    {
      "term": "Perde sırası",
      "definition": "Bir ezgide işitilen ses yüksekliklerinin zamana göre dizilişi."
    },
    {
      "term": "İcra",
      "definition": "Bir ezginin belirli bir zamanda ses, vurgu ve süre seçimleriyle gerçekleştirilmesi."
    },
    {
      "term": "Karşılaştırmalı dinleme",
      "definition": "Bir değişkeni izlemek için iki ses örneğini aynı ölçüte göre yeniden dinleme."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Geriye okuma",
      "Konum eşlemesi",
      "Perde sırası"
    ],
    "body": [
      "“Motifi sondan başa duymak” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Birinin re–sol–mi–la motifini la–sol–mi–re olarak geri yazdığını düşün. Hangi konumlar düzeltme ister? Başlangıç motifinin içindeki sol ve mi’yi sondan başa sırala. Bu deneyde bütün süreler eş seçildi. Eşit olmayan sürelerle geriye okurken yalnız perde sırasının mı, perde ve süre çiftlerinin birlikte mi ters çevrildiğini ayrıca belirtmek gerekir."
    ]
  },
  "quiz": [
    {
      "question": "“İleri sıra” ile “Geriye okuma” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Yalnız ilk ve son ses yer değiştirince her motif tam geri okunmuş olur",
        "İkinci dizinin birinci sesi ilkinin dördüncüsüne, ikincisi ilkinin üçüncüsüne karşılık gelir.",
        "Geri okuma bütün notaların başlangıç perdesine göre yansıtılmasıdır"
      ],
      "answer": 1,
      "explanation": "Eşleme kalan iki konumda da geçerlidir. Dört perdeden oluşan sıra başka ses eklenmeden tam tersine çevrilmiştir."
    },
    {
      "question": "Bir ezgisel sıranın son elemanından başlayarak geriye doğru yeniden kurulması Bu tanım hangi terime ait?",
      "options": [
        "Konum eşlemesi",
        "Perde sırası",
        "Geriye okuma"
      ],
      "answer": 2,
      "explanation": "Geriye okuma bu örnekte şöyle izlenebilir: İlk dizinin başı re, sonu la ve ortadaki sesleri sırasıyla fa ile mi’dir."
    },
    {
      "question": "Birinin re–sol–mi–la motifini la–sol–mi–re olarak geri yazdığını düşün. Hangi konumlar düzeltme ister?",
      "options": [
        "İkinci ve üçüncü konum yer değiştirmelidir. Tam geri sıra la–mi–sol–re olur.",
        "Geri okuma bütün notaların başlangıç perdesine göre yansıtılmasıdır.",
        "Yalnız ilk ve son ses yer değiştirince her motif tam geri okunmuş olur."
      ],
      "answer": 0,
      "explanation": "Uçları karşılaştır. La ve re ters sıradaki doğru uçlardır. Başlangıç motifinin içindeki sol ve mi’yi sondan başa sırala."
    }
  ],
  "next": [
    {
      "href": "muzik-kurami-ve-akort.html",
      "title": "Müzik Kuramı ve Akort",
      "why": "Sesler arasındaki uzaklığın akort sistemleriyle ilişkisini araştır."
    },
    {
      "href": "ritim-olcu-ve-poliritmi.html",
      "title": "Ritim, Ölçü ve Poliritmi",
      "why": "İcradaki başlangıçları ölçü çizgisi ve vuruşla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Puget Sound Üniversitesi · Ezgisel dönüşümler",
      "url": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
      "note": "Robert Hutchinson’ın açık ders kitabında ezgisel dönüşümler bölümündeki gösterim ve müzikal örnekler."
    },
    {
      "title": "Puget Sound Üniversitesi · Motif",
      "url": "https://musictheory.pugetsound.edu/mt21c/MotiveSection.html",
      "note": "Robert Hutchinson’ın açık ders kitabında motif bölümündeki gösterim ve müzikal örnekler."
    }
  ],
  "revision": "Aralık 2026"
};
