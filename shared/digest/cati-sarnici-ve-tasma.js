window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cati-sarnici-ve-tasma"] = {
  "slug": "cati-sarnici-ve-tasma",
  "title": "Çatı Sarnıcında Taşma",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Oluktan 1.600 litre su geldiği hâlde sarnıca neden yalnız 800 litre girdi? Çatıdan geleni, sarnıçta kalanı ve taşanı ayrı ayrı izle.",
  "hook": "Komşun yağmurdan sonra sarnıcının ağzına kadar dolduğunu söylüyor. Seninkinde hâlâ boş yer var. Aynı çatı alanına aynı yağmur düştüyse hanginiz bugün daha çok su biriktirmiş olabilirsiniz?",
  "predict": "Yağmur kesilince sağdaki sarnıca kaç litre yeni su eklenmiş olacak? Taşma kabında kaç litre bekliyorsun?",
  "transfer": {
    "prompt": "Bir sarnıçta 70 litre boş yer var. Yağmur 20 m² çatıya eşit biçimde 5 mm düşüyor. Bütün su sarnıca yönlendirilirse ne kadarı taşar?",
    "answer": "Çatının her metrekaresinden beş litre, toplamda 100 litre su gelir. Sarnıcın boş bölümüne 70 litre sığar. Yağış sırasında su kullanılmadığını varsayarsak 30 litre taşar."
  },
  "bigIdea": "Bugün tutabileceğin suyu iki miktardan küçük olanı belirler. Biri oluktan gelen su, öteki yağmur başlarken sarnıçta kalan boşluk. Dünkü suyu da sayarsan sarnıcın son doluluğunu bulursun.",
  "story": [
    "İki evin de çatısı 100 m², sarnıcı 2.000 litre. Bir evde bahçıvan dün bütün suyu kullanmış. Diğerinde sarnıcın dibinde hâlâ 1.200 litre var. İki eve de aynı yağmur yağıyor. Her bir milimetre yağışta her çatıya yüz litre düşüyor. Örneğimizde bunun seksen litresi oluğa ulaşıyor.",
    "Yağmur ölçer 10 mm’yi gösterdiğinde sağdaki sarnıcın kapağını açıp bak. İçerideki su tam üst çizgiye ulaştı. Oysa yanındaki taşma kabı hâlâ kuru. Bu iki gözlemi yan yana koyunca tam dolma anını yakaladığını anlayabilirsin.",
    "Şimdi 10 mm daha yağmur yağsın. Sağ sarnıçta su seviyesi bir milimetre bile yükselmiyor. Bunun sebebi çatının su toplamayı bırakması olabilir mi? Oluktaki akışa ve taşma kabına aynı anda bak. Su hâlâ geliyor ama artık nerede biriktiğini başka bir kapta ölçüyorsun."
  ],
  "core": [
    {
      "heading": "Çatıdan oluğa",
      "body": "Bir milimetre yağmur, bir metrekareye bir litre su bırakır. Çatı alanı 100 m² ve toplama verimi %80 ise yağışın her milimetresi sarnıca 80 litre getirir. Kalan suyu bu örnekte toplama kaybı sayıyoruz.",
      "formula": "Gelen su (L) = yağış (mm) × 100 × 0,8"
    },
    {
      "heading": "Dünden kalan suya yer ayır",
      "body": "Yağış başlarken cetvel 1.200 litreyi gösteriyorsa 2.000 litrelik sarnıcın içinde yalnız 800 litre boş yer vardır. Bu miktarı her milimetrede gelen 80 litreye böldüğünde sarnıcı dolduracak yağışı bulursun.",
      "formula": "Tam dolma eşiği = 800 / 80 = 10 mm"
    },
    {
      "heading": "Taşma kabı bir sayaçtır",
      "body": "İçerideki seviyeye bir kez bakarak yeni biriken suyu ölçemezsin. İlk ölçümü son ölçümden çıkar. Oluktan gelen miktarı da biliyorsan aradaki farkı taşma kabında bulabilirsin. Hesap boyunca sarnıçtan su çekmiyoruz.",
      "formula": "Taşan su = gelen su − yeni tutulan su"
    }
  ],
  "lab": {
    "intro": "<a href='#karsilastirma'>Sarnıçlara farklı yağışlar gönder</a>. Sürgünün altındaki sayılar o yağmurda tutulan yeni suyu veriyor. Son doluluğu bulurken dünden kalan miktarı da ekle.",
    "experiments": [
      {
        "title": "Yağmur başlamadan",
        "predict": "Dünden su kalmışken sağdaki yeni su göstergesi neden sıfır olabilir?",
        "do": "Yağışı 0 mm yap. Sarnıçtaki toplam suyla bugünkü artışı iki ayrı satıra yaz.",
        "observe": "Soldaki sarnıç boş, sağdakinde 1.200 litre var. Bugünkü artış ikisinde de sıfır.",
        "explain": "Bu iki sayıyı ayrı tutarsan dolu bir sarnıcın o gün ne kadar su topladığını ölçebilirsin.",
        "id": "deney-yeni-suyun-baslangici"
      },
      {
        "title": "İlk taşmayı yakala",
        "predict": "10 mm’den 15 mm’ye geçerken gelen 400 litre sağdaki sarnıca sığacak mı?",
        "do": "Sürgüyü önce 10, sonra 15 mm’ye götür. İki sarnıcın yeni su miktarları arasındaki farkı ölç.",
        "observe": "10 mm’de ikisi de 800 litre tutar. 15 mm’de sol 1.200 litreye çıkar, sağda yeni tutulan su 800 litrede kalır.",
        "explain": "Sağ sarnıcın boşluğu 10 mm’de tükendi. Sonraki 5 mm’den gelen 400 litre taşma kabına ayrılır.",
        "id": "deney-sarnica-sigan-pay"
      },
      {
        "title": "İki sarnıç da dolunca",
        "predict": "30 mm yağışta iki sarnıcın taşma kapları arasındaki fark kaç litredir?",
        "do": "Sürgüde 30 mm’yi seç. Her eve gelen 2.400 litreden o sarnıçta yeni tutulan suyu çıkar.",
        "observe": "Solda 2.400 − 2.000 = 400 litre, sağda 2.400 − 800 = 1.600 litre taşar.",
        "explain": "İki sarnıcın da son doluluğu 2.000 litre. Taşan miktarlar arasındaki 1.200 litrelik fark, dünden kalan suya eşit.",
        "id": "deney-tasma-esiginin-otesi"
      }
    ]
  },
  "wow": [
    {
      "title": "İki ayrı eşik",
      "body": "Boş sarnıcı doldurmak için 25 mm, ötekini doldurmak için 10 mm yağmur yeter. İki eşik arasındaki 15 mm, aynı çatıdan gelen 1.200 litreye karşılık gelir."
    },
    {
      "title": "Çatı kaybı ile taşma farklı yerde",
      "body": "20 mm yağışta her çatıya 2.000 litre düşer. 400 litre oluğa ulaşmaz. Sağda ayrıca 800 litre taşar. Bu iki miktar suyun yolculuğunda farklı aşamalara aittir."
    },
    {
      "title": "Bir defterde iki sütun",
      "body": "Bir sütuna son doluluğu, ötekine bu yağmurda tuttuğun suyu yaz. 20 mm yağmurda en dolu sarnıçla en çok yeni suyu tutan sarnıç farklı çıkar."
    }
  ],
  "worked": {
    "title": "Taşma kabından yağmura",
    "prompt": "Sarnıçta önceden 1.200 litre vardı. Yağmur bittiğinde sarnıç dolu, yanındaki kapta 240 litre var. Taşma kabı önceden boşsa çatıya kaç mm yağış düştü?",
    "steps": [
      "Başlangıçta boş yer 2.000 − 1.200 = 800 litreydi. Sarnıç dolduğuna göre 800 litre tutuldu.",
      "Taşma kabındaki 240 litreyi ekle. Oluk 1.040 litre getirmiş.",
      "Her milimetrede 80 litre geldiği için 1.040 / 80 = 13 mm yağış düşmüş."
    ],
    "result": "13 mm sürgüde yok. Yine de 10 mm’de taşma olmadığını ve 15 mm’de 400 litre taştığını kontrol edip 240 litrenin bu iki ayarın arasına düştüğünü görebilirsin."
  },
  "misconceptions": [
    {
      "myth": "Büyük depo her olayda kapasitesi kadar yeni su kazanır.",
      "truth": "Gelen yağış azsa depoya yalnız gelen miktar eklenebilir, önceden doluysa boşluk daha da küçüktür."
    },
    {
      "myth": "Grafik depodaki toplam suyu gösterir.",
      "truth": "Düşey eksen yalnız o yağışta yeni yakalanan suyu ölçer, başlangıçtaki suyu eklemez."
    }
  ],
  "glossary": [
    {
      "term": "Sarnıç",
      "definition": "Çatıdan veya başka bir toplama yüzeyinden gelen suyu biriktiren depo."
    },
    {
      "term": "Boş hacim",
      "definition": "Depo kapasitesinin henüz suyla dolmamış bölümü."
    },
    {
      "term": "Çatı verimi",
      "definition": "Düşen yağışın oluğa ulaşabilen hacim kesri."
    },
    {
      "term": "Taşma",
      "definition": "Boş hacim kalmayınca çıkıştan uzaklaşan su."
    },
    {
      "term": "Tutulan hacim",
      "definition": "Olay sırasında girişten depoya gerçekten eklenen su miktarı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "İki yağmur arasında 300 litre su kullanıldığını düşün. Başta dolu olan sarnıç, yeni yağmurda kaç milimetrelik yağışı taşmadan tutabilir? Aynı aylık toplam yağışın tek seferde düşmesiyle farklı günlere dağılması arasındaki farkı bir takvim üzerinde araştır."
    ],
    "topics": [
      "Sarnıç",
      "Çatı verimi",
      "Tutulan hacim"
    ]
  },
  "quiz": [
    {
      "question": "Her milimetrede oluğa 80 litre geliyor. 5 mm yağmurda ne kadar su gelir?",
      "options": [
        "100 litre",
        "400 litre",
        "500 litre"
      ],
      "answer": 1,
      "explanation": "Çatıya 500 litre düşer. Bunun %80’i, yani 400 litre oluğa ulaşır."
    },
    {
      "question": "Önceden 1.200 litre varken 10 mm yağmur yağdı. Ne kadar su taştı?",
      "options": [
        "0 litre",
        "800 litre",
        "1.200 litre"
      ],
      "answer": 0,
      "explanation": "Gelen 800 litre, depodaki boşluğu tam doldurur."
    },
    {
      "question": "Sarnıç önceden boş, gelen su 2.400 litre. Son ölçümde sarnıçta ne var?",
      "options": [
        "400 litre",
        "2.400 litre",
        "2.000 litre"
      ],
      "answer": 2,
      "explanation": "Kapasite 2.000 litredir. Fazla gelen 400 litre taşma kabındadır."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir mahallede eşit büyüklükte çatılar varsa yağmurdan önce depoların ne kadar boş olduğunu bilmek neden gerekir?"
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Oluktan geçen hacmi akış süresine böl. Aynı suyu daha kısa sürede taşıyan borudaki ortalama debiyi karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "EPA · Yeşil altyapı türleri",
      "url": "https://www.epa.gov/green-infrastructure/types-green-infrastructure",
      "note": "Geçirimli yüzey, yağmur deposu ve bitkili alanın işlevlerini karşılaştırır."
    },
    {
      "title": "USGS · Yüzey akışı",
      "url": "https://www.usgs.gov/water-science-school/science/surface-runoff-and-water-cycle",
      "note": "Yüzeyde ilerleyen suyu sızma ve depolamadan ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "20 mm": {
      "at": 500,
      "question": "Sağdaki sarnıç doldu. İkinci yarıda gelecek 800 litreyi hangi kapta ararsın?",
      "description": "10 mm yağışta iki sarnıç da 800 litre yeni su tuttu. Sağdaki tam doldu. Henüz taşan su yok."
    },
    "10 mm": {
      "at": 500,
      "question": "Dört yüz litre daha gelirse sağ sarnıçta ne kadar boş yer kalır?",
      "description": "5 mm yağıştan 400 litre geldi. Solda 400, sağda 1.600 litre su var. Sağda 400 litrelik yer kaldı."
    }
  }
};
