window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-referans-arasinda-suruklenme"] = {
  "slug": "iki-referans-arasinda-suruklenme",
  "predict": "Son denetimde alet 1 mm eksik ölçerse 50 mm’lik okumayı nasıl düzeltirsin? Hata hangi anda sıfıra iner?",
  "transfer": {
    "prompt": "Başlangıç hatası +2 mm, bitiş hatası −2 mm ise doğrusal varsayımda tam ortada kaç milimetre düzeltirsin?",
    "answer": "İşaretli hataların ortalaması sıfır. Tam ortada okumayı olduğu gibi alırım. Bu, başka zamanlarda da hata olmadığı anlamına gelmez."
  },
  "title": "İki Referans Arasında Sürüklenme",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki denetim arasındaki dakikalarda alet ne yaptı? Saati 50’ye getir. Ek sapmayı açıp iki noktayı karşılaştır. Sonra saati sona götür.",
  "hook": "İki denetim arasındaki dakikalarda alet ne yaptı? Bir parçayı sabah ve öğle arasında ölçtün. Bilinen bir referansla yaptığın ilk denetimde alet bir, son denetimde üç milimetre fazla okudu. Ortalarda iki milimetre fazla gösterdiğinden ne kadar eminsin?",
  "bigIdea": "İki denetim arasında hatayı zamana göre paylaştırmak doğrusal sürüklenme varsayımına dayanır. Düzeltilmiş değer, okumadan tahmin edilen işaretli hata çıkarılarak bulunur.",
  "story": [
    "Ölçüme başlamadan önce boyunun 40 mm olduğunu bildiğin bir çubuğu alete yerleştirdin. Gösterge 41 mm yazıyor. Aynı çubuk yüz dakika sonra 43 mm görünüyor. Çubuk değişmediyse aletin gösterdiği fazlalık iki denetim arasında 2 mm artmış. Bu değişime <strong>sürüklenme</strong> diyoruz.",
    "Arada bir parçayı ölçtün ve 50 mm okudun. Parçanın ölçüm saatini yeniden buldun. İlk denetimden 25 dakika geçmiş. Bu sürede hatanın da toplam değişimin dörtte biri kadar arttığını varsayarsan 1 mm’ye yarım milimetre eklemen gerekir. Aletin ne kadar fazla gösterdiğini artık biliyorsun. Ham okumaya hangi işlemi uygulayacaksın?"
  ],
  "core": [
    {
      "heading": "Hatayla düzeltmenin işaretleri",
      "body": "Hatayı, aletin gösterdiği değerden bilinen referans değerini çıkararak tanımla. Hata +1 mm ise gösterge yüksek okuyor. O anki okumayı düzeltmek için 1 mm çıkarırsın. Hata −1 mm olduğundaysa eksiyi çıkarmak okumaya 1 mm eklemek demektir.",
      "formula": "Düzeltilmiş değer = ham okuma − tahmin edilen hata",
      "formulaNote": "Bu hesapta aletin çevredeki uzunluklara da aynı miktarı eklediğini varsayıyoruz."
    },
    {
      "heading": "İki ölçüm arasında yol almak",
      "body": "Yüz dakikada hatanın +1 mm’den +3 mm’ye çıktığını biliyorsun. İki noktayı bir doğruyla birleştirirsen dakikada 0,02 mm artış varsayırsın. t dakika geçtiğinde başlangıç hatasına 0,02 × t eklersin. Son hata −1 mm seçilirse eğim de işaret değiştirir.",
      "formula": "e(t) = 1 + (son hata − 1) × t / 100",
      "formulaNote": "Hataları milimetre, geçen süreyi dakika cinsinden yaz. Bu eşitliği iki denetimin arasındaki zamanlarda kullan."
    },
    {
      "heading": "Aradaki doğruyu nasıl sınarsın?",
      "body": "Aletin göstergesi ilk seksen dakika değişmeyip son yirmi dakikada hızla kaymış olabilir. Uç noktalar yine aynı olur. Yarı sürede referans çubuğunu yeniden ölçersen iki açıklamayı ayırt etmeye başlayabilirsin. Tek bir ek ölçüm bile aradaki doğrudan sapmayı gösterebilir."
    },
    {
      "heading": "Bir ara ölçümün gücü",
      "body": "Uçlardan geçen doğruyu bir tahmin olarak çiz. Arada aldığın bir referans ölçümü bu doğruyla uyuşmayabilir. O zaman aynı iki ucun farklı bir değişim öyküsüyle de bağdaşabildiğini görürsün. Bir ara denetim bile bütün dakikaları doğrudan ölçmüş sayılmaz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Negatif hatayla karşılaşınca</strong>",
        "İlk hata +1 mm, son hata −1 mm. Düzgün değişim varsayımı altında 75. dakikadaki 50 mm okumasını düzelt.",
        "Toplam değişim −1 − 1 = −2 mm.",
        "Yüz dakikanın dörtte üçü geçince değişim −1,5 mm olur.",
        "Başlangıç hatası +1 mm idi. Şimdiki hata 1 − 1,5 = −0,5 mm.",
        "50 − (−0,5) = 50,5 mm bulursun.",
        "Düzeltilmiş uzunluk 50,5 mm. Hata negatif olduğu için başlangıçtaki çıkarma işlemi bu kez sayıyı artırdı."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#ara-denetim\">İki denetim arasına bir nokta koy</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki denetim arasına bir nokta koy",
        "id": "deney-ara-denetim",
        "predict": "Başta ve sonda aynı hataları ölçmek aradaki düzeltmeyi tek başına belirler mi?",
        "do": "Saati 50’ye getir. Ek sapmayı açıp iki noktayı karşılaştır. Sonra saati sona götür.",
        "observe": "Ortadaki fark 2 mm olur. Son denetimde iki nokta yeniden buluşur.",
        "explain": "Kesikli çizgi doğrusal tahmin. Mavi çizgi seçtiğin olası zaman akışını, düşey eksen milimetre cinsinden hatayı gösterir."
      },
      {
        "id": "deney-oturum-basi",
        "title": "İlk denetim",
        "predict": "Ölçüm başlangıç denetimiyle aynı anda yapıldıysa 50 mm’den ne kadar çıkarmalısın?",
        "do": "Zamanı 0 dakikaya çek. Sarı noktayla ilk denetimin çakıştığını kontrol et.",
        "observe": "İlk hata +1 mm. Düzeltilmiş uzunluk 49 mm çıkıyor.",
        "explain": "Zaman geçmediği için sonradan ortaya çıkan 2 mm’lik artışın hiçbir payını eklemiyoruz."
      },
      {
        "id": "deney-iki-denetimin-ortasi",
        "title": "Yarı süredeki düzeltme",
        "predict": "Hata 1 mm’den 3 mm’ye doğru düzenli artıyorsa 50. dakikada kaç milimetreye ulaşır?",
        "do": "50. dakikayı seçip sarı noktayı oku. Sonra 25 ve 75. dakikaları karşılaştır.",
        "observe": "Hata ortada +2 mm, düzeltilmiş uzunluk 48 mm. İki yanındaki zamanlarda uzunluklar 48,5 ve 47,5 mm.",
        "explain": "Her 25 dakikalık artışta tahmin edilen hata yarım milimetre artar. Ham okuma sabit tutulduğu için düzeltilmiş değer aynı miktarda azalır."
      },
      {
        "id": "deney-oturum-sonu",
        "title": "Son denetimi kullan",
        "predict": "Son anda alınan 50 mm’lik bir okumaya başlangıç düzeltmesini uygulamak sonucu ne kadar değiştirir?",
        "do": "100. dakikayı seç. Bulduğun değeri ilk dakikadaki 49 mm ile karşılaştır.",
        "observe": "Son denetimde hata +3 mm. Doğru düzeltmeyle 47 mm bulursun. Başlangıç düzeltmesiyle 2 mm fazla yazardın.",
        "explain": "İki denetim arasındaki 2 mm, gösterge hatasının ne kadar değiştiğidir. Sondaki toplam hatayı bulmak için başlangıçta zaten var olan 1 mm’yi de hesaba kat."
      }
    ]
  },
  "wow": [
    {
      "title": "Fazla gösterirken eksik göstermeye geçmek",
      "body": "Hata +1’den −1’e düzenli inerse 50. dakikada doğru değer okunur. Tam bu anda hangi düzeltmeyi yaparsan yap, sıfırdan farklıysa okumayı bozarsın."
    },
    {
      "title": "Aynı sayı iki farklı uzunluğu saklıyor",
      "body": "Gösterge her iki anda da 50 mm yazarken başlangıçta 49 mm, sonda 47 mm bulabilirsin. Ölçümün kaydına zamanı eklemek bu iki olasılığı ayırır."
    },
    {
      "title": "İki ölçü arasındaki mesafe",
      "body": "Aynı dakikada 50 ve 54 mm okudun. İki okumadan da 2 mm çıkarırsan aralarındaki 4 mm değişmez. Farklı zamanlarda alırsan düzeltmeler artık birbirini götürmeyebilir."
    }
  ],
  "worked": {
    "title": "İki farklı öğle arası",
    "prompt": "Yüz dakikada hata +1 mm’den +3 mm’ye çıkıyor. Ortada hata +4 mm ölçüldüyse 50 mm okuması için iki düzeltme ne verir?",
    "steps": [
      "İlk modele göre yarı yolda hata (1 + 3)/2 = 2 mm.",
      "50’den iki çıkarınca 48 mm bulursun.",
      "Ara denetimdeki hatayı çıkarırsan 50 − 4 = 46 mm."
    ],
    "result": "Uçlar değişmese de ara denetim düzeltmeyi iki milimetre değiştirir."
  },
  "misconceptions": [
    {
      "myth": "Hatanın büyüklüğünü her zaman ham okumadan çıkarırım.",
      "truth": "Eksi işareti aletin düşük okuduğunu söyler. Bu durumda eksik kalan payı değere eklemen gerekir."
    },
    {
      "myth": "Başlangıçla bitişi ölçmek değişimin her dakika eşit olduğunu gösterir.",
      "truth": "İki uç noktadan bir doğru çizebilirsin. Arada gerçekten ne olduğunu araştırmak için ek denetimler gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Sürüklenme",
      "definition": "Aynı girdiye karşı cihaz yanıtının zaman içinde değişmesi."
    },
    {
      "term": "Referans denetimi",
      "definition": "Değeri bilinen bir nesneyi ölçerek o andaki gösterge hatasını yoklama."
    },
    {
      "term": "Ara değer",
      "definition": "İki bilinen nokta arasında bir değişim kuralına dayanarak hesaplanan değer."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Farklı bir değişim kuralını aynı iki denetimle sına. Örneğin +1 mm hatanın bir süre sabit kalıp bir anda +3 mm’ye sıçradığını düşün. Sıçramanın hemen öncesiyle sonrasında alınmış denetimler doğrusal modelin hangi aralıkta yetersiz kaldığını gösterebilir."
    ],
    "topics": [
      "Sürüklenme",
      "Referans denetimi",
      "Ara değer"
    ]
  },
  "quiz": [
    {
      "question": "İki denetim arasındaki doğrunun uygunluğunu hangi veri doğrudan sınar?",
      "options": [
        "Arada yapılan bir referans ölçümü",
        "Başlangıç saatinin yazı tipi",
        "Denetim çizgisinin rengi"
      ],
      "answer": 0,
      "explanation": "İç noktadaki hatayı bağımsız olarak ölçüp doğru üzerindeki tahminle karşılaştırabilirsin."
    },
    {
      "question": "Hata +1 mm’den +3 mm’ye doğrusal artarken 50. dakikada okunan 50 mm nasıl düzeltilir?",
      "options": [
        "49 mm",
        "48 mm",
        "47 mm"
      ],
      "answer": 1,
      "explanation": "Orta noktada hata +2 mm. Ham okumadan 2 mm çıkar."
    },
    {
      "question": "Ara değerin beklenmedik biçimde sıçradığını hangi bilgi ortaya çıkarabilir?",
      "options": [
        "Yalnız başlangıç saati",
        "Yalnız son hata",
        "Ek referans ölçümü"
      ],
      "answer": 2,
      "explanation": "Ara denetim, gözlenen hatayı çizdiğin doğrunun o anki değeriyle karşılaştırmanı sağlar."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Bilinen bir referansın ölçümdeki rolünü incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "İki nokta arasındaki değerleri başka eğrilerle kestirmenin sonuçlarını araştır."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm",
      "title": "NIST · Calibration",
      "note": "Karşılaştırma ölçümleriyle bir ölçüm sisteminin kalibrasyonunu ele alır."
    },
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "+3 birim": {
      "at": 500,
      "question": "İbre 50. dakikada hangi hatayı gösteriyor? Sarı işaretten ne kadar sola gitmelisin?",
      "description": "İki hatanın ortalaması +2 mm. 50 mm’den 2 mm çıkarınca turkuaz işaretteki 48 mm’ye geliyorsun."
    },
    "−1 birim": {
      "at": 500,
      "question": "50. dakikada cetvelin altındaki işaretler neden çakıştı?",
      "description": "Başlangıçtaki +1 mm ile sondaki −1 mm’nin ortalaması sıfır. Düzeltme gerekmediği için iki değer de 50 mm."
    }
  },
  "reading": {
    "question": "İki denetim arasındaki dakikalarda alet ne yaptı?",
    "intro": "Bir parçayı sabah ve öğle arasında ölçtün. Bilinen bir referansla yaptığın ilk denetimde alet bir, son denetimde üç milimetre fazla okudu. Ortalarda iki milimetre fazla gösterdiğinden ne kadar eminsin?",
    "lens": "50. dakikada dur. Sonda alet eksik gösterdiğinde hatanın sıfırdan geçtiği noktayı bul.",
    "practice": "Araya bir denetim ekle",
    "takeaway": "İki denetim arasında hatayı zamana göre paylaştırmak doğrusal sürüklenme varsayımına dayanır. Düzeltilmiş değer, okumadan tahmin edilen işaretli hata çıkarılarak bulunur."
  }
};
