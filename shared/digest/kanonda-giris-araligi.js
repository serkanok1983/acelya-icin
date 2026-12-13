window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kanonda-giris-araligi"] = {
  "slug": "kanonda-giris-araligi",
  "predict": "Üstteki do başladığı anda altta hangi nota çalıyor olacak?",
  "transfer": {
    "prompt": "Bir koroda üç grup aynı sekiz vuruşluk cümleye ikişer vuruş arayla giriyor. Üç grubu birden kaç vuruş boyunca duyarsın?",
    "answer": "Üçüncü grup başladığında ilk grup dört vuruşu tamamlamıştır. İlk grubun cümlesi bitene kadar dört vuruş daha geçer. Üç sesin üst üste geldiği bölüm bu dört vuruştur."
  },
  "title": "Kanonda ikinci ses ne zaman girer?",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir prova odasında iki çalgıcı aynı üç notalık cümleyi paylaşır. Kanondaki iki ses aynı ezgiyi çalarken ikinci girişin yerini kaydırmak üst üste duyulan bölümü nasıl değiştirir?",
  "hook": "Kanondaki iki ses aynı ezgiyi çalarken ikinci girişin yerini kaydırmak üst üste duyulan bölümü nasıl değiştirir?",
  "bigIdea": "Üç vuruşluk öncü cümleden bir vuruş geçince izleyici ses girer. Geriye birlikte duyulacak iki vuruş kalır. Geç gelen üst ses ilk çizginin son vuruşunu paylaşır. Ortak süre 0,4 saniyeye iner.",
  "story": [
    "Bir prova odasında iki çalgıcı aynı üç notalık cümleyi paylaşır. İkinci çalgıcı cümleyi bir oktav yukarıdan tekrar eder. Şef iki denemede farklı bir giriş işareti verecek. İlk ses susmadan önce ikincinin kaç vuruş boyunca ona eşlik ettiğini dinleyip say.",
    "“İlk ses do–re–mi. Üstteki do–re–mi ilk sesin re notasına denk gelecek biçimde girer.” “Üstteki do bu kez alttaki mi ile aynı anda girer. Her vuruş yine 0,4 saniyedir.” Cümlelerin iç aralıkları ve süreleri aynı kaldığı halde giriş gecikmesi arttığı için paylaşılan zaman bir vuruş kısalmıştır. Bu küçük kanonda cümleler birer kez çalınır. Uzun bir kanonda ilk cümle yinelenebilir veya yeni malzeme eklenebilir. Burada ölçülen örtüşme o düzenlemelere doğrudan aktarılamaz."
  ],
  "core": [
    {
      "heading": "Giriş gecikmesi",
      "body": "İzleyici sesin başlangıcıyla öncü sesin başlangıcı arasındaki süre. İkinci giriş birinci sesin ikinci vuruşuna rastlar. İki çizgi iki vuruş boyunca örtüşür. Üç vuruşluk öncü cümleden bir vuruş geçince izleyici ses girer. Geriye birlikte duyulacak iki vuruş kalır."
    },
    {
      "heading": "Kanon",
      "body": "Bir sesin sunduğu ezgiyi başka bir sesin belirli bir gecikmeyle izlediği düzen. Geç gelen üst ses ilk çizginin son vuruşunu paylaşır. Ortak süre 0,4 saniyeye iner. Cümlelerin iç aralıkları ve süreleri aynı kaldığı halde giriş gecikmesi arttığı için paylaşılan zaman bir vuruş kısalmıştır."
    },
    {
      "heading": "Örtüşme süresi",
      "body": "İki ses çizgisinin aynı zaman aralığında birlikte sürdüğü bölümün uzunluğu. Üç vuruş gecikmeyi çıkardıktan sonra ilk sesin kalan bölümünü say. Bu küçük kanonda cümleler birer kez çalınır. Uzun bir kanonda ilk cümle yinelenebilir veya yeni malzeme eklenebilir. Burada ölçülen örtüşme o düzenlemelere doğrudan aktarılamaz."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Bir vuruş sonra · ilk okuma",
        "predict": "Kanondaki iki ses aynı ezgiyi çalarken ikinci girişin yerini kaydırmak üst üste duyulan bölümü nasıl değiştirir?",
        "do": "“Bir vuruş sonra” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "İkinci giriş birinci sesin ikinci vuruşuna rastlar. İki çizgi iki vuruş boyunca örtüşür.",
        "explain": "Üç vuruşluk öncü cümleden bir vuruş geçince izleyici ses girer. Geriye birlikte duyulacak iki vuruş kalır."
      },
      {
        "title": "İki vuruş sonra · karşılaştırma",
        "predict": "“İki vuruş sonra” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? İkinci giriş birinci sesin ikinci vuruşuna rastlar. İki çizgi iki vuruş boyunca örtüşür.",
        "do": "“İki vuruş sonra” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Geç gelen üst ses ilk çizginin son vuruşunu paylaşır. Ortak süre 0,4 saniyeye iner.",
        "explain": "Cümlelerin iç aralıkları ve süreleri aynı kaldığı halde giriş gecikmesi arttığı için paylaşılan zaman bir vuruş kısalmıştır."
      },
      {
        "title": "Örtüşme süresi · sınır",
        "predict": "Birinci sesin mi’siyle aynı anda üstte hangi nota başlar?",
        "do": "Alt sesteki üçüncü başlangıçta her iki icranın üst çizgisine bak. Nota adlarını kendi sırasında say.",
        "observe": "Bir vuruş gecikmede alttaki mi ile üstteki re, iki vuruş gecikmede alttaki mi ile üstteki do birlikte başlar.",
        "explain": "Bu küçük kanonda cümleler birer kez çalınır. Uzun bir kanonda ilk cümle yinelenebilir veya yeni malzeme eklenebilir. Burada ölçülen örtüşme o düzenlemelere doğrudan aktarılamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir vuruş sonra",
      "body": "İkinci giriş birinci sesin ikinci vuruşuna rastlar. İki çizgi iki vuruş boyunca örtüşür. Üç vuruşluk öncü cümleden bir vuruş geçince izleyici ses girer. Geriye birlikte duyulacak iki vuruş kalır."
    },
    {
      "title": "İki vuruş sonra",
      "body": "Geç gelen üst ses ilk çizginin son vuruşunu paylaşır. Ortak süre 0,4 saniyeye iner. Cümlelerin iç aralıkları ve süreleri aynı kaldığı halde giriş gecikmesi arttığı için paylaşılan zaman bir vuruş kısalmıştır."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Bu küçük kanonda cümleler birer kez çalınır. Uzun bir kanonda ilk cümle yinelenebilir veya yeni malzeme eklenebilir. Burada ölçülen örtüşme o düzenlemelere doğrudan aktarılamaz."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte giriş gecikmesi",
    "prompt": "Beş vuruş süren bir cümleyi izleyici ses üç vuruş sonra başlatıyor. İlk cümle bitene kadar kaç vuruş paylaşılır?",
    "steps": [
      "İlk sesin ardışık beş vuruşluk süresini bir şerit halinde düşün.",
      "Üç vuruş gecikmeyi çıkardıktan sonra ilk sesin kalan bölümünü say."
    ],
    "result": "İki ses ilk cümle bitene kadar iki vuruş birlikte duyulur."
  },
  "misconceptions": [
    {
      "myth": "İkinci ses geç girerse ezgiyi tamamlamak için hızlanmalıdır.",
      "truth": "Üç vuruşluk öncü cümleden bir vuruş geçince izleyici ses girer. Geriye birlikte duyulacak iki vuruş kalır. İki ses ilk cümle bitene kadar iki vuruş birlikte duyulur."
    },
    {
      "myth": "Oktav farkı tek başına iki sesin giriş zamanını belirler.",
      "truth": "Cümlelerin iç aralıkları ve süreleri aynı kaldığı halde giriş gecikmesi arttığı için paylaşılan zaman bir vuruş kısalmıştır. Bu küçük kanonda cümleler birer kez çalınır. Uzun bir kanonda ilk cümle yinelenebilir veya yeni malzeme eklenebilir. Burada ölçülen örtüşme o düzenlemelere doğrudan aktarılamaz."
    }
  ],
  "glossary": [
    {
      "term": "Giriş gecikmesi",
      "definition": "İzleyici sesin başlangıcıyla öncü sesin başlangıcı arasındaki süre."
    },
    {
      "term": "Kanon",
      "definition": "Bir sesin sunduğu ezgiyi başka bir sesin belirli bir gecikmeyle izlediği düzen."
    },
    {
      "term": "Örtüşme süresi",
      "definition": "İki ses çizgisinin aynı zaman aralığında birlikte sürdüğü bölümün uzunluğu."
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
      "Giriş gecikmesi",
      "Kanon",
      "Örtüşme süresi"
    ],
    "body": [
      "“Kanonda ikinci ses ne zaman girer?” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Beş vuruş süren bir cümleyi izleyici ses üç vuruş sonra başlatıyor. İlk cümle bitene kadar kaç vuruş paylaşılır? Üç vuruş gecikmeyi çıkardıktan sonra ilk sesin kalan bölümünü say. Bu küçük kanonda cümleler birer kez çalınır. Uzun bir kanonda ilk cümle yinelenebilir veya yeni malzeme eklenebilir. Burada ölçülen örtüşme o düzenlemelere doğrudan aktarılamaz."
    ]
  },
  "quiz": [
    {
      "question": "“Bir vuruş sonra” ile “İki vuruş sonra” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "İkinci ses geç girerse ezgiyi tamamlamak için hızlanmalıdır",
        "Geç gelen üst ses ilk çizginin son vuruşunu paylaşır. Ortak süre 0,4 saniyeye iner.",
        "Oktav farkı tek başına iki sesin giriş zamanını belirler"
      ],
      "answer": 1,
      "explanation": "Cümlelerin iç aralıkları ve süreleri aynı kaldığı halde giriş gecikmesi arttığı için paylaşılan zaman bir vuruş kısalmıştır."
    },
    {
      "question": "İzleyici sesin başlangıcıyla öncü sesin başlangıcı arasındaki süre Bu tanım hangi terime ait?",
      "options": [
        "Kanon",
        "Örtüşme süresi",
        "Giriş gecikmesi"
      ],
      "answer": 2,
      "explanation": "Giriş gecikmesi bu örnekte şöyle izlenebilir: İkinci giriş birinci sesin ikinci vuruşuna rastlar. İki çizgi iki vuruş boyunca örtüşür."
    },
    {
      "question": "Beş vuruş süren bir cümleyi izleyici ses üç vuruş sonra başlatıyor. İlk cümle bitene kadar kaç vuruş paylaşılır?",
      "options": [
        "İki ses ilk cümle bitene kadar iki vuruş birlikte duyulur.",
        "Oktav farkı tek başına iki sesin giriş zamanını belirler.",
        "İkinci ses geç girerse ezgiyi tamamlamak için hızlanmalıdır."
      ],
      "answer": 0,
      "explanation": "İlk sesin ardışık beş vuruşluk süresini bir şerit halinde düşün. Üç vuruş gecikmeyi çıkardıktan sonra ilk sesin kalan bölümünü say."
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
      "title": "Puget Sound Üniversitesi · Müzikal doku",
      "url": "https://musictheory.pugetsound.edu/mt21c/Texture.html",
      "note": "Robert Hutchinson’ın açık ders kitabında müzikal doku bölümündeki gösterim ve müzikal örnekler."
    },
    {
      "title": "Puget Sound Üniversitesi · Motif",
      "url": "https://musictheory.pugetsound.edu/mt21c/MotiveSection.html",
      "note": "Robert Hutchinson’ın açık ders kitabında motif bölümündeki gösterim ve müzikal örnekler."
    }
  ],
  "revision": "Aralık 2026"
};
