window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isaretlemede-hedef-genisligi"] = {
  "slug": "isaretlemede-hedef-genisligi",
  "predict": "İki hedef aynı genişliğe ulaştığında hangisinin güçlük indisi daha büyük olur?",
  "transfer": {
    "prompt": "A düğmesi 120 px uzakta ve 30 px genişlikte. B 240 px uzakta ve 60 px genişlikte. Hangisinin indisi büyüktür?",
    "answer": "İkisinde de yol genişliğin dört katıdır. Dolayısıyla log₂(1 + 4) yaklaşık 2,32 bit çıkar. Uzaklık tek başına sonucu belirlemez."
  },
  "title": "İşaretlemede Hedef Genişliği ve Fitts Yasası",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Simgeye dokunmadan düğmeye basabilir misin? İmleci 160 piksele taşı. Etkin alanı genişletip aynı konumda sonucu karşılaştır.",
  "hook": "Simgeye dokunmadan düğmeye basabilir misin? Küçük bir simgenin yanına dokundun ve menü açıldı. Parmağın çizimin dışına taşsa bile telefon dokunduğun yeri düğmenin içinde saymış olabilir.",
  "bigIdea": "Yatay bir harekette hedef genişliği, dokunuşu kabul eden aralığın enidir. Merkeze kadar alınan yolu bu genişliğe oranlayarak iki hedefin güçlüğünü karşılaştırabilirsin.",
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
    },
    {
      "heading": "Çizimi ve alanı ayır",
      "body": "Bir simgenin çevresinde de dokunmayı kabul eden boşluk bırakabilirsin. Yanında başka bir düğme varsa iki alanın sınırlarını ayrıca denetle. Aynı noktanın iki işlevi birden tetiklemesini istemezsin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Uzaklık ve hedef oranı</strong>",
        "Bir çizim aracında imleçten düğme merkezine uzaklık ilk yerleşimde 96, diğerinde 192 pikseldir. İmleç yatay hareket ediyor. Her iki yerleşimde de düğmenin yatay genişliğini aynı miktarda değiştir ve seçimin kuramsal güçlük indisini karşılaştır. Seçilebilir hedef genişliği 32 px için 96 piksel uzaktaki düğme ve 192 piksel uzaktaki düğme değerlerini hesaplayıp aradaki farkı açıkla.",
        "Seçilebilir hedef genişliği 32 px için iki durumu aynı birimle yaz. Güçlük indisi = log₂(1 + D/W). D imleçten merkeze uzaklık, W hareket doğrultusundaki seçilebilir hedef genişliğidir. Oran için ikisini aynı birimde kullan.",
        "Genişlik 32 piksel olduğunda yakın düğmede 1 + 96/32 = 4, dolayısıyla indis 2 bittir. Uzakta 1 + 192/32 = 7 bulunur ve log₂(7) yaklaşık 2,807 bittir.",
        "Çizelgenin 32 px satırında hesabı denetle. 96 piksel uzaktaki düğme için 2 bit, 192 piksel uzaktaki düğme için 2,807 bit okunur.",
        "96 piksel uzaktaki düğme için 2 bit, 192 piksel uzaktaki düğme için 2,807 bit okunur. Logaritma hareket süresini doğrudan vermez. Buradaki 2 ile 2,807 değerleri iki yerleşimin girdiği kuramsal güçlük düzeyleridir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#isabet-payi\">Görünen düğme, çalışan alan</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Görünen düğme, çalışan alan",
        "id": "deney-isabet-payi",
        "predict": "Çizimi aynı kalan bir düğmeye hangi değişiklikle daha kolay isabet edebilirsin?",
        "do": "İmleci 160 piksele taşı. Etkin alanı genişletip aynı konumda sonucu karşılaştır.",
        "observe": "İlk sınır 168’de, ikinci sınır 156’da başlıyor. 160 yalnız geniş alana giriyor.",
        "explain": "Örnek yatay uzaklığı inceler. Gösterilen indis bir süre ölçümü değildir. Gerçek kullanıcıların hızını anlamak için ayrıca zaman tutmalısın."
      },
      {
        "title": "Dar hedefe uzanmak",
        "predict": "Sekiz piksellik dar düğmelerde hangi konumun güçlük indisi daha yüksektir?",
        "do": "“Seçilebilir hedef genişliği” sürgüsünde 8 px değerini seç. 96 piksel uzaktaki düğme ile 192 piksel uzaktaki düğme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Seçilebilir hedef genişliği 8 px değerinde 96 piksel uzaktaki düğme için 3,7 bit, 192 piksel uzaktaki düğme için 4,644 bit okunur.",
        "explain": "Aynı darlıkta daha uzaktaki düğmenin D/W oranı daha yüksektir. İndis bu oranla birlikte artar.",
        "id": "deney-dar-hedefe-uzanmak"
      },
      {
        "title": "Uzaklık ve hedef oranı",
        "predict": "Otuz iki pikselde yakın hedefte tam iki bit hangi orandan gelir?",
        "do": "“Seçilebilir hedef genişliği” sürgüsünde 32 px değerini seç. 96 piksel uzaktaki düğme ile 192 piksel uzaktaki düğme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Seçilebilir hedef genişliği 32 px değerinde 96 piksel uzaktaki düğme için 2 bit, 192 piksel uzaktaki düğme için 2,807 bit okunur.",
        "explain": "Logaritma hareket süresini doğrudan vermez. Buradaki 2 ile 2,807 değerleri iki yerleşimin girdiği kuramsal güçlük düzeyleridir.",
        "id": "deney-uzaklik-ve-hedef-orani"
      },
      {
        "title": "Geniş düğmenin sınırı",
        "predict": "Genişlik altmış dört olunca uzaklık farkı indisten bütünüyle silinir mi?",
        "do": "“Seçilebilir hedef genişliği” sürgüsünde 64 px değerini seç. 96 piksel uzaktaki düğme ile 192 piksel uzaktaki düğme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Seçilebilir hedef genişliği 64 px değerinde 96 piksel uzaktaki düğme için 1,322 bit, 192 piksel uzaktaki düğme için 2 bit okunur.",
        "explain": "Her iki düğme genişleyince seçim kolaylaşır. Buna rağmen uzak hedefteki D/W oranı daha büyük olduğu için indisler eşitlenmez.",
        "id": "deney-genis-dugmenin-siniri"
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
    "title": "Yirmi piksel solda",
    "prompt": "Merkezi 180’de olan bir hedefe 160’ta dokundun. Etkin genişlik 24’ten 48 piksele çıktığında ne olur?",
    "steps": [
      "Dokunuşun merkezden 20 piksel uzakta.",
      "İlk düğmenin yarı genişliği 12 piksel. Dokunuş dışarıda.",
      "Yeni yarı genişlik 24 piksel. Bu kez dokunuş kabul edilir."
    ],
    "result": "İmlecin konumu ve görünen simge sabit kaldı. Kabul edilen aralık genişledi."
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
      "question": "Merkeze uzaklık 15 px. Hangi etkin en bu noktayı içerir?",
      "options": [
        "32 px",
        "24 px",
        "20 px"
      ],
      "answer": 0,
      "explanation": "İki yana 16 piksel uzanan bir alan 15 piksel uzaktaki noktayı kapsar."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Simgeye dokunmadan düğmeye basabilir misin?",
    "intro": "Küçük bir simgenin yanına dokundun ve menü açıldı. Parmağın çizimin dışına taşsa bile telefon dokunduğun yeri düğmenin içinde saymış olabilir.",
    "lens": "Başlangıçla merkez arasına kaç düğme genişliği sığdığını bul. Genişliği artırırken iki merkezin konumunu izle.",
    "practice": "İsabet sınırını ara",
    "takeaway": "Yatay bir harekette hedef genişliği, dokunuşu kabul eden aralığın enidir. Merkeze kadar alınan yolu bu genişliğe oranlayarak iki hedefin güçlüğünü karşılaştırabilirsin."
  },
  "moments": {
    "48 px": {
      "at": 500,
      "question": "Genişlik 30 piksele çıktığında uzak yol hâlâ yakın yolun iki katı mı?",
      "description": "Merkezler 96 ve 192 pikselde. Genişlik değişirken yol oranı iki olarak kalır."
    },
    "24 px": {
      "at": 500,
      "question": "18 piksellik hedefte hangi yol daha fazla düğme genişliği içeriyor?",
      "description": "İkinci yol yaklaşık 10,67 genişlik. Birinci yol yaklaşık 5,33 genişlik tutuyor."
    }
  }
};
