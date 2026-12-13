window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isaretlemede-hedef-genisligi"] = {
  "slug": "isaretlemede-hedef-genisligi",
  "predict": "İki hedef aynı genişliğe ulaştığında hangisinin güçlük indisi daha büyük olur?",
  "transfer": {
    "prompt": "Bir ses mikserinde imleci sağa kaydırarak dar bir düğmeye ulaşacaksın. Düğmeyi iki kat yüksek yapmak mı, iki kat geniş yapmak mı hedefe ulaşmayı kolaylaştırır?",
    "answer": "Fitts modelinde yatay harekette sağa ve sola ne kadar yanılabileceğin önemlidir. Genişliği artırmak bu payı büyütür ve güçlük indisini düşürür. Yüksekliği artırdığında yatay pay aynı kalır."
  },
  "title": "İşaretlemede Hedef Genişliği ve Fitts Yasası",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İşaretçi aynı uzaklığı katederken düğmenin genişlemesi seçim hareketini ne kadar kolaylaştırır? İşaretleme hareketinin uzaklık ve hedef genişliğinden hesaplanan model değeri.",
  "hook": "Bir çizim uygulamasında iki düğme imleçten 96 ve 192 piksel uzakta. Merkezlerini oynatmadan iki düğmeyi de genişlettiğinde tıklama ne kadar kolaylaşır? Uzak düğmeyi yakındaki kadar kolay seçmek için hangi genişlik gerekir?",
  "bigIdea": "Fitts yasasının Shannon biçiminde <strong>güçlük indisini</strong> uzaklığın tıklanabilir genişliğe oranı belirler. Uzaklık iki katına çıkarsa aynı indisi korumak için genişliği de iki katına çıkarmak gerekir. İndisi süreye çevirmek için ayrıca ölçüm yapmalısın.",
  "story": [
    "Bir çizim aracında imleçten düğme merkezine uzaklık ilk yerleşimde 96, diğerinde 192 pikseldir. İmleç yatay hareket ediyor. Her iki yerleşimde de düğmenin yatay genişliğini aynı miktarda değiştir ve seçimin kuramsal güçlük indisini karşılaştır. Sekiz piksellik dar düğmelerde hangi konumun güçlük indisi daha yüksektir?",
    "Bir arayüzün araç çubuğunu büyütürken hedef genişlemesiyle hedefin uzaklaşması birlikte gerçekleşirse kullanıcı deneyi için hangi iki uzunluğu ayrı ayrı kaydedersin? Bu düzen tek boyutlu bir işaretleme modeli kullanır. Ölçülen süre, hata oranı ve kullanıcılar arasındaki farklar grafikte yoktur. Çıkan bit değeri bir erişilebilirlik uygunluk ölçütü değildir. Genişlik altmış dört olunca uzaklık farkı indisten bütünüyle silinir mi?"
  ],
  "core": [
    {
      "heading": "Güçlük indisi",
      "body": "İşaretleme hareketinin uzaklık ve hedef genişliğinden hesaplanan model değeri. Fitts yasasının Shannon biçiminde güçlük indisi, hedefe uzaklığın hareket doğrultusundaki hedef genişliğine oranıyla belirlenir. Gerçek hareket süresine geçmek için ölçümle elde edilen katsayılar gerekir.",
      "formula": "Güçlük indisi = log₂(1 + D/W). D imleçten merkeze uzaklık, W hareket doğrultusundaki seçilebilir hedef genişliğidir. Oran için ikisini aynı birimde kullan."
    },
    {
      "heading": "Uzaklık ve hedef oranı",
      "body": "Logaritma hareket süresini doğrudan vermez. Buradaki 2 ile 2,807 değerleri iki yerleşimin girdiği kuramsal güçlük düzeyleridir. Genişlik 32 piksel olduğunda yakın düğmede 1 + 96/32 = 4, dolayısıyla indis 2 bittir. Uzakta 1 + 192/32 = 7 bulunur ve log₂(7) yaklaşık 2,807 bittir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Bu düzen tek boyutlu bir işaretleme modeli kullanır. Ölçülen süre, hata oranı ve kullanıcılar arasındaki farklar grafikte yoktur. Çıkan bit değeri bir erişilebilirlik uygunluk ölçütü değildir. İşaretleme hareketinin başlangıcından bitimine kadar ölçülen süre."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">İşaretlemede Hedef Genişliği ve Fitts Yasası grafiğine dön</a>. Yatay eksen seçilebilir hedef genişliği (px), düşey eksen bit. Kesikli çizgi 192 piksel uzaktaki düğme durumunu gösterir.",
    "experiments": [
      {
        "title": "Dar hedefe uzanmak",
        "predict": "Sekiz piksellik dar düğmelerde hangi konumun güçlük indisi daha yüksektir?",
        "do": "“Seçilebilir hedef genişliği” sürgüsünde 8 px değerini seç. 96 piksel uzaktaki düğme ile 192 piksel uzaktaki düğme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Seçilebilir hedef genişliği 8 px değerinde 96 piksel uzaktaki düğme için 3,7 bit, 192 piksel uzaktaki düğme için 4,644 bit okunur.",
        "explain": "Aynı darlıkta daha uzaktaki düğmenin D/W oranı daha yüksektir. İndis bu oranla birlikte artar."
      },
      {
        "title": "Uzaklık ve hedef oranı",
        "predict": "Otuz iki pikselde yakın hedefte tam iki bit hangi orandan gelir?",
        "do": "“Seçilebilir hedef genişliği” sürgüsünde 32 px değerini seç. 96 piksel uzaktaki düğme ile 192 piksel uzaktaki düğme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Seçilebilir hedef genişliği 32 px değerinde 96 piksel uzaktaki düğme için 2 bit, 192 piksel uzaktaki düğme için 2,807 bit okunur.",
        "explain": "Logaritma hareket süresini doğrudan vermez. Buradaki 2 ile 2,807 değerleri iki yerleşimin girdiği kuramsal güçlük düzeyleridir."
      },
      {
        "title": "Geniş düğmenin sınırı",
        "predict": "Genişlik altmış dört olunca uzaklık farkı indisten bütünüyle silinir mi?",
        "do": "“Seçilebilir hedef genişliği” sürgüsünde 64 px değerini seç. 96 piksel uzaktaki düğme ile 192 piksel uzaktaki düğme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Seçilebilir hedef genişliği 64 px değerinde 96 piksel uzaktaki düğme için 1,322 bit, 192 piksel uzaktaki düğme için 2 bit okunur.",
        "explain": "Her iki düğme genişleyince seçim kolaylaşır. Buna rağmen uzak hedefteki D/W oranı daha büyük olduğu için indisler eşitlenmez."
      }
    ]
  },
  "wow": [
    {
      "title": "Dar hedefe uzanmak",
      "body": "Aynı darlıkta daha uzaktaki düğmenin D/W oranı daha yüksektir. İndis bu oranla birlikte artar. 96 piksel uzaktaki düğme için 3,7 bit, 192 piksel uzaktaki düğme için 4,644 bit okunur."
    },
    {
      "title": "Uzaklık ve hedef oranı",
      "body": "Logaritma hareket süresini doğrudan vermez. Buradaki 2 ile 2,807 değerleri iki yerleşimin girdiği kuramsal güçlük düzeyleridir. 96 piksel uzaktaki düğme için 2 bit, 192 piksel uzaktaki düğme için 2,807 bit okunur."
    },
    {
      "title": "Geniş düğmenin sınırı",
      "body": "Her iki düğme genişleyince seçim kolaylaşır. Buna rağmen uzak hedefteki D/W oranı daha büyük olduğu için indisler eşitlenmez. 96 piksel uzaktaki düğme için 1,322 bit, 192 piksel uzaktaki düğme için 2 bit okunur."
    }
  ],
  "worked": {
    "title": "Uzaklık ve hedef oranı",
    "prompt": "Bir çizim aracında imleçten düğme merkezine uzaklık ilk yerleşimde 96, diğerinde 192 pikseldir. İmleç yatay hareket ediyor. Her iki yerleşimde de düğmenin yatay genişliğini aynı miktarda değiştir ve seçimin kuramsal güçlük indisini karşılaştır. Seçilebilir hedef genişliği 32 px için 96 piksel uzaktaki düğme ve 192 piksel uzaktaki düğme değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Seçilebilir hedef genişliği 32 px için iki durumu aynı birimle yaz. Güçlük indisi = log₂(1 + D/W). D imleçten merkeze uzaklık, W hareket doğrultusundaki seçilebilir hedef genişliğidir. Oran için ikisini aynı birimde kullan.",
      "Genişlik 32 piksel olduğunda yakın düğmede 1 + 96/32 = 4, dolayısıyla indis 2 bittir. Uzakta 1 + 192/32 = 7 bulunur ve log₂(7) yaklaşık 2,807 bittir.",
      "Çizelgenin 32 px satırında hesabı denetle. 96 piksel uzaktaki düğme için 2 bit, 192 piksel uzaktaki düğme için 2,807 bit okunur."
    ],
    "result": "96 piksel uzaktaki düğme için 2 bit, 192 piksel uzaktaki düğme için 2,807 bit okunur. Logaritma hareket süresini doğrudan vermez. Buradaki 2 ile 2,807 değerleri iki yerleşimin girdiği kuramsal güçlük düzeyleridir."
  },
  "misconceptions": [
    {
      "myth": "İki bitlik bir hedef iki saniyede seçilir.",
      "truth": "Bit cinsinden indis bir zaman birimi taşımaz. Süreyi kestirmek için deneyden elde edilen kesişim ve eğim gerekir."
    },
    {
      "myth": "Düğmenin çizilen kenarı her zaman hedef sınırıdır.",
      "truth": "Görünür simge ve tıklanabilen alan farklı olabilir. Hesapta seçilebilir bölgenin genişliği kullanılır."
    }
  ],
  "glossary": [
    {
      "term": "Güçlük indisi",
      "definition": "İşaretleme hareketinin uzaklık ve hedef genişliğinden hesaplanan model değeri."
    },
    {
      "term": "Hedef genişliği",
      "definition": "Hareket yönünde işaretçinin hedef içinde kalabileceği seçilebilir uzunluk."
    },
    {
      "term": "Hareket genliği",
      "definition": "Başlangıç noktasından hedefin merkezine olan uzaklık."
    },
    {
      "term": "İşaretleme",
      "definition": "Bir imleç veya benzeri araçla seçilebilir bir hedefe yönelme."
    },
    {
      "term": "Hareket süresi",
      "definition": "İşaretleme hareketinin başlangıcından bitimine kadar ölçülen süre."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir arayüzün araç çubuğunu büyütürken hedef genişlemesiyle hedefin uzaklaşması birlikte gerçekleşirse kullanıcı deneyi için hangi iki uzunluğu ayrı ayrı kaydedersin? Bu düzen tek boyutlu bir işaretleme modeli kullanır. Ölçülen süre, hata oranı ve kullanıcılar arasındaki farklar grafikte yoktur. Çıkan bit değeri bir erişilebilirlik uygunluk ölçütü değildir."
    ],
    "topics": [
      "Güçlük indisi",
      "Hareket genliği",
      "Hareket süresi"
    ]
  },
  "quiz": [
    {
      "question": "Hem uzaklık hem hedef genişliği iki katına çıkarsa kuramsal indis nasıl değişir?",
      "options": [
        "Oran sabit kaldığı için aynı kalır",
        "Her zaman iki katına çıkar",
        "Bir bit azalır"
      ],
      "answer": 0,
      "explanation": "Fitts yasasının Shannon biçiminde güçlük indisi, hedefe uzaklığın hareket doğrultusundaki hedef genişliğine oranıyla belirlenir. Gerçek hareket süresine geçmek için ölçümle elde edilen katsayılar gerekir. Logaritma hareket süresini doğrudan vermez. Buradaki 2 ile 2,807 değerleri iki yerleşimin girdiği kuramsal güçlük düzeyleridir."
    },
    {
      "question": "İşaretlemede Hedef Genişliği ve Fitts Yasası örneğinde Seçilebilir hedef genişliği 8 px iken “192 piksel uzaktaki düğme” için hangi değer elde edilir?",
      "options": [
        "4,644 bit",
        "6,966 bit",
        "11,61 bit"
      ],
      "answer": 0,
      "explanation": "Güçlük indisi = log₂(1 + D/W). D imleçten merkeze uzaklık, W hareket doğrultusundaki seçilebilir hedef genişliğidir. Oran için ikisini aynı birimde kullan. 96 piksel uzaktaki düğme için 3,7 bit, 192 piksel uzaktaki düğme için 4,644 bit okunur."
    },
    {
      "question": "İşaretlemede Hedef Genişliği ve Fitts Yasası örneğinde Seçilebilir hedef genişliği 64 px iken “96 piksel uzaktaki düğme” için hangi değer elde edilir?",
      "options": [
        "1,322 bit",
        "2,322 bit",
        "3,322 bit"
      ],
      "answer": 0,
      "explanation": "Güçlük indisi = log₂(1 + D/W). D imleçten merkeze uzaklık, W hareket doğrultusundaki seçilebilir hedef genişliğidir. Oran için ikisini aynı birimde kullan. 96 piksel uzaktaki düğme için 1,322 bit, 192 piksel uzaktaki düğme için 2 bit okunur."
    }
  ],
  "next": [
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın güçlük indisi kavramıyla ilişkilendir."
    },
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Görsel Sanatlar ve Kompozisyon dersindeki örneği bu çalışmada kullandığın güçlük indisi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "I. Scott MacKenzie · Fitts yasası ve arayüz tasarımı",
      "url": "https://www.yorku.ca/mack/hci1992.html",
      "note": "İşaretleme deneylerinde uzaklık ve hedef genişliğine dayanan güçlük indislerini, ölçümü ve modelin sınırlarını karşılaştırır."
    },
    {
      "title": "W3C · Arayüzde hedef boyutu",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum",
      "note": "İşaretçiyle seçilen arayüz hedeflerinin boyutu ve aralığının erişime etkisini somut örneklerle açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
