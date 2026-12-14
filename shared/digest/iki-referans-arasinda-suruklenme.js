window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-referans-arasinda-suruklenme"] = {
  "slug": "iki-referans-arasinda-suruklenme",
  "predict": "Son denetimde alet 1 mm eksik ölçerse 50 mm’lik okumayı nasıl düzeltirsin? Hata hangi anda sıfıra iner?",
  "transfer": {
    "prompt": "Saatin öğlen 2 dakika geri, akşam altıda 4 dakika ileri. Sapma düzenli değişiyorsa saat üçte çektiğin fotoğrafın zaman damgası ne gösterir?",
    "answer": "Altı saatte toplam 6 dakika kazanan saat üç saatte 3 dakika kazanır. Başlangıçta 2 dakika gerideydi, dolayısıyla gerçek saat 15.00 iken fotoğrafta 15.01 yazar."
  },
  "title": "İki Referans Arasında Sürüklenme",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Alet sabah da öğleden sonra da 50 mm gösteriyor. Referans çubuğunun boyu sabitken okuması değişiyorsa ölçümün hangi dakikada yapıldığı neden önemli?",
  "hook": "Defterdeki bir satırın üzerine su döküldü. Uzunluk hâlâ okunuyor, 50 mm. Fakat ölçüm saati silinmiş. Aletin aynı referans çubuğunu başlangıçta 1 mm, yüz dakika sonra 3 mm uzun ölçtüğünü biliyorsun. Kayıp saati bulmadan bu satıra tek bir düzeltilmiş uzunluk yazabilir misin?",
  "bigIdea": "Önce aletin ne kadar fazla ya da eksik gösterdiğini bul. Ham okumadan bu işaretli hatayı çıkar. İki denetimin arasındaki hatayı hesaplarken zaman içinde nasıl değiştiğine ilişkin bir varsayım yapıyorsun.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Ölçüm zamanını ayarla.</a> Burada son hata +3 mm. Aynı ham okumayı önce başlangıçta, sonra ortada ve bitişte düzelt. Animasyonda son hatayı −1 mm seçip tahmininin hangi noktada değiştiğini incele.",
    "experiments": [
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
    "title": "Negatif hatayla karşılaşınca",
    "prompt": "İlk hata +1 mm, son hata −1 mm. Düzgün değişim varsayımı altında 75. dakikadaki 50 mm okumasını düzelt.",
    "steps": [
      "Toplam değişim −1 − 1 = −2 mm.",
      "Yüz dakikanın dörtte üçü geçince değişim −1,5 mm olur.",
      "Başlangıç hatası +1 mm idi. Şimdiki hata 1 − 1,5 = −0,5 mm.",
      "50 − (−0,5) = 50,5 mm bulursun."
    ],
    "result": "Düzeltilmiş uzunluk 50,5 mm. Hata negatif olduğu için başlangıçtaki çıkarma işlemi bu kez sayıyı artırdı."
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
      "question": "40 mm’lik referans 39 mm okunursa hata kaçtır?",
      "options": [
        "−1 mm",
        "+1 mm",
        "0 mm"
      ],
      "answer": 0,
      "explanation": "Okunan değerden referansı çıkar. 39 − 40 = −1 mm."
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
  }
};
