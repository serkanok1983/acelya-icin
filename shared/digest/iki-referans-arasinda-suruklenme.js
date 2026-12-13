window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iki-referans-arasinda-suruklenme"] = {
  "slug": "iki-referans-arasinda-suruklenme",
  "predict": "Son ölçümde ham değer 50 ise düzeltmeden sonra kaç okuyacaksın?",
  "transfer": {
    "prompt": "Saatin öğlen 2 dakika geri, akşam altıda 4 dakika ileri. Sapma düzenli değişiyorsa saat üçte çektiğin fotoğrafın zaman damgası ne gösterir?",
    "answer": "Altı saatte toplam 6 dakika kazanan saat üç saatte 3 dakika kazanır. Başlangıçta 2 dakika gerideydi, dolayısıyla gerçek saat 15.00 iken fotoğrafta 15.01 yazar."
  },
  "title": "İki Referans Arasında Sürüklenme",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir cihaz oturum sonunda başlangıca göre daha fazla sapıyorsa ortadaki okumayı nasıl düzeltirsin?",
  "hook": "Bir cihaz oturum sonunda başlangıca göre daha fazla sapıyorsa ortadaki okumayı nasıl düzeltirsin?",
  "bigIdea": "İki denetim arasındaki hata doğrusal değişiyorsa zaman damgası, ham okumayı o ana uygun ara hatayla düzeltmeye yarar.",
  "story": [
    "Uzunluk okumadan önce ve sonra aynı referans çubuğunu ölçüyorsun. Cihaz başlangıçta 1 mm, yüz dakika sonra 3 mm fazla gösteriyor. Oturum içinde bir parçadan alınan ham okuma 50 mm. Okumanın zamanını değiştirerek zaman bilgisinin düzeltmeye etkisini izle.",
    "Başta ve sonda yapılan iki denetim, arada bir sıçrama olup olmadığını tek başına söylemez. Sıcaklığın aniden değiştiği bir oturumda doğrusal ara değer yanıltıcı olabilir. Bir ara denetim bu varsayımı sınar."
  ],
  "core": [
    {
      "heading": "Sürüklenme",
      "body": "İki denetim arası hata artışı 2 mm, geçen süre 100 dakikadır. Doğrusal sürüklenme varsayımıyla t dakikadaki hata 1 + 0,02t mm olur. Gösterge fazla okuduğu için bu hata tahminini 50 mm'den çıkar."
    },
    {
      "heading": "Referans denetimi",
      "body": "Ölçüm 25. dakikada alındıysa artış 25 × 0,02 = 0,5 mm'dir. Başlangıç hatasını ekleyince toplam hata 1,5 mm olur. Ham 50 mm okumadan 1,5 çıkararak 48,5 mm elde et. Yolun yarısında kestirilen hata +2 mm olduğu için 50'den 2 çıkarılır."
    },
    {
      "heading": "Ara değer",
      "body": "Bir ara denetim, iki noktayı birleştiren doğrudan sapmayı görünür kılar. Pozitif gösterge hatası cihazın fazla okuduğunu belirtir. Başta ve sonda yapılan iki denetim, arada bir sıçrama olup olmadığını tek başına söylemez."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir cihaz oturum sonunda başlangıca göre daha fazla sapıyorsa ortadaki okumayı nasıl düzeltirsin?",
    "experiments": [
      {
        "title": "Oturum başı",
        "predict": "“Ölçüm zamanı” için 0 dk seçildiğinde düzeltilmiş uzunluk için hangi değeri beklersin?",
        "do": "“Ölçüm zamanı” sürgüsünü ilk konuma (0 dk) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Referans zamanı sırasıyla okunduğunda gösterge hatası (mm) için tabloda şu değerler görülür: Başlangıç → 1 mm, Ölçüm anı → 1 mm, Bitiş → 3 mm. Hesabın sonucu 49 mm.",
        "explain": "Yolun yarısında kestirilen hata +2 mm olduğu için 50'den 2 çıkarılır. Ölçüm 25. dakikada alındıysa artış 25 × 0,02 = 0,5 mm'dir. Başlangıç hatasını ekleyince toplam hata 1,5 mm olur. Ham 50 mm okumadan 1,5 çıkararak 48,5 mm elde et."
      },
      {
        "title": "İki denetimin ortası",
        "predict": "Ölçüm zamanı 0 dk yerine 50 dk olduğunda düzeltilmiş uzunluk nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 dk) oku. Ardından 50 dk seçerek aynı göstergeyi karşılaştır.",
        "observe": "Düzeltilmiş uzunluk ilk ayarda 49 mm, 50 dk seçildiğinde 48 mm. İki durumda da hesap kuralı aynı.",
        "explain": "İki denetim arası hata artışı 2 mm, geçen süre 100 dakikadır. Doğrusal sürüklenme varsayımıyla t dakikadaki hata 1 + 0,02t mm olur. Gösterge fazla okuduğu için bu hata tahminini 50 mm'den çıkar."
      },
      {
        "title": "Oturum sonu",
        "predict": "“Ölçüm zamanı” için 100 dk seçildiğinde elde edeceğin düzeltilmiş uzunluk hangi varsayıma bağlı kalır?",
        "do": "“Ölçüm zamanı” sürgüsünde 100 dk seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "100 dk ayarında düzeltilmiş uzunluk 47 mm olarak okunur. Başlangıç ayarındaki gösterge 48 mm idi.",
        "explain": "Başta ve sonda yapılan iki denetim, arada bir sıçrama olup olmadığını tek başına söylemez. Sıcaklığın aniden değiştiği bir oturumda doğrusal ara değer yanıltıcı olabilir. Bir ara denetim bu varsayımı sınar."
      }
    ]
  },
  "wow": [
    {
      "title": "Sürüklenme ve başlangıç değeri",
      "body": "“Ölçüm zamanı” için 0 dk seçildiğinde düzeltilmiş uzunluk 49 mm. Yolun yarısında kestirilen hata +2 mm olduğu için 50'den 2 çıkarılır."
    },
    {
      "title": "Referans denetimi ve karşılaştırma",
      "body": "Ölçüm 25. dakikada alındıysa artış 25 × 0,02 = 0,5 mm'dir. Başlangıç hatasını ekleyince toplam hata 1,5 mm olur. Ham 50 mm okumadan 1,5 çıkararak 48,5 mm elde et."
    },
    {
      "title": "Ara değer ve yorum sınırı",
      "body": "Başta ve sonda yapılan iki denetim, arada bir sıçrama olup olmadığını tek başına söylemez. Sıcaklığın aniden değiştiği bir oturumda doğrusal ara değer yanıltıcı olabilir. Bir ara denetim bu varsayımı sınar."
    }
  ],
  "worked": {
    "title": "İki Referans Arasında Sürüklenme · hesabı kur",
    "prompt": "İki denetimin ortası. Bir cihaz oturum sonunda başlangıca göre daha fazla sapıyorsa ortadaki okumayı nasıl düzeltirsin?",
    "steps": [
      "Ölçüm 25. dakikada alındıysa artış 25 × 0,02 = 0,5 mm'dir.",
      "Başlangıç hatasını ekleyince toplam hata 1,5 mm olur.",
      "Ham 50 mm okumadan 1,5 çıkararak 48,5 mm elde et."
    ],
    "result": "İki denetim arasındaki hata doğrusal değişiyorsa zaman damgası, ham okumayı o ana uygun ara hatayla düzeltmeye yarar."
  },
  "misconceptions": [
    {
      "myth": "Oturumun her anına bitiş hatası uygulanmalıdır.",
      "truth": "Yolun yarısında kestirilen hata +2 mm olduğu için 50'den 2 çıkarılır. Bir ara denetim, iki noktayı birleştiren doğrudan sapmayı görünür kılar."
    },
    {
      "myth": "İki referans noktası arada bir sıçrama olmadığını kanıtlar.",
      "truth": "Başta ve sonda yapılan iki denetim, arada bir sıçrama olup olmadığını tek başına söylemez. Sıcaklığın aniden değiştiği bir oturumda doğrusal ara değer yanıltıcı olabilir. Bir ara denetim bu varsayımı sınar."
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
      "Referans çubuğunu oturumun tam ortasında tekrar ölç. İki uç ölçümün öngördüğü ortanca zamandaki hata 2 mm'dir. Bu üçüncü ölçümün belirsizliğiyle birlikte farkını incelemek, doğrusal sürüklenme modeline bağımsız bir denetim sağlar."
    ],
    "topics": [
      "Sürüklenme",
      "Referans denetimi",
      "Ara değer"
    ]
  },
  "quiz": [
    {
      "question": "50. dakikada 50 mm okunduğunda doğrusal düzeltme ne verir?",
      "options": [
        "52 mm",
        "48 mm",
        "49 mm"
      ],
      "answer": 1,
      "explanation": "Yolun yarısında kestirilen hata +2 mm olduğu için 50'den 2 çıkarılır."
    },
    {
      "question": "İki uç denetimi değişmezken ara saatteki kayıt özellikle neyi sınar?",
      "options": [
        "Parçanın rengini",
        "Dakikanın saniye karşılığını",
        "Zaman içindeki değişimin yaklaşık doğrusal oluşunu"
      ],
      "answer": 2,
      "explanation": "Bir ara denetim, iki noktayı birleştiren doğrudan sapmayı görünür kılar."
    },
    {
      "question": "Hata +3 mm olarak tanımlanırsa düzeltme hangi yöndedir?",
      "options": [
        "Göstergeden 3 mm çıkarılır",
        "Göstergeye 3 mm eklenir",
        "Gösterge üçe bölünür"
      ],
      "answer": 0,
      "explanation": "Pozitif gösterge hatası cihazın fazla okuduğunu belirtir."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Sürüklenme ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Referans denetimi yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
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
  "revision": "Aralık 2026"
};
