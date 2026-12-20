window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cati-sarnici-ve-tasma"] = {
  "slug": "cati-sarnici-ve-tasma",
  "title": "Çatı Sarnıcında Taşma",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yağış miktarı değişmeden sarnıcın taşmasını nasıl azaltırsın? İkinci yağışı 10 mm’de tut. Kullanımı sıfırdan 500 litreye, sonra 800 litreye çıkar.",
  "hook": "Yağış miktarı değişmeden sarnıcın taşmasını nasıl azaltırsın? Birinci yağmur 2.000 litrelik sarnıcı ağzına kadar doldurdu. Aynı hafta ikinci yağmur bekleniyor. Bahçede zaten kullanacağın 500 litreyi bu yağmurdan önce çekmek sana kaç litre kazandırır?",
  "predict": "Yağmur kesilince sağdaki sarnıca kaç litre yeni su eklenmiş olacak? Taşma kabında kaç litre bekliyorsun?",
  "transfer": {
    "prompt": "Dolu sarnıçta 600 litre yer açtın. Çatıdan sadece 400 litre gelirse kalan boşluk ne olur?",
    "answer": "Gelen 400 litrenin tamamı sığar. Son durumda 200 litre boşluk var. Taşma yokken bile sarnıç tam dolmayabilir."
  },
  "bigIdea": "Sarnıç bir yağıştan en fazla o anda boş olan hacim kadar su tutar. İki yağış arasında kullanılan su bu boşluğu büyütür, ancak kazanım ikinci yağıştan gelen suyu aşamaz.",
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
    },
    {
      "heading": "Çatıdan depoya",
      "body": "Çatının alanı 100 metrekare. Bir milimetre yağış her metrekareye bir litre su bırakır. Oluklardan sarnıca ulaşan payı %80 kabul ettiğimizde her milimetre için 80 litre gelir. Çatıdaki kayıpla depodan taşan suyu ayrı hesapla.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Taşma kabından yağmura</strong>",
        "Sarnıçta önceden 1.200 litre vardı. Yağmur bittiğinde sarnıç dolu, yanındaki kapta 240 litre var. Taşma kabı önceden boşsa çatıya kaç mm yağış düştü?",
        "Başlangıçta boş yer 2.000 − 1.200 = 800 litreydi. Sarnıç dolduğuna göre 800 litre tutuldu.",
        "Taşma kabındaki 240 litreyi ekle. Oluk 1.040 litre getirmiş.",
        "Her milimetrede 80 litre geldiği için 1.040 / 80 = 13 mm yağış düşmüş.",
        "13 mm sürgüde yok. Yine de 10 mm’de taşma olmadığını ve 15 mm’de 400 litre taştığını kontrol edip 240 litrenin bu iki ayarın arasına düştüğünü görebilirsin."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-saganak\">İki yağmur arasında su kullan</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki yağmur arasında su kullan",
        "id": "deney-iki-saganak",
        "predict": "İlk yağmur sarnıcı doldurduysa ikinciden gelen suyun tamamı hangi durumda içeride kalır?",
        "do": "İkinci yağışı 10 mm’de tut. Kullanımı sıfırdan 500 litreye, sonra 800 litreye çıkar.",
        "observe": "Son deponun düzeyi sabit görünse de yeni suyun miktarı artar. Taşan su 800 litreden sıfıra iner.",
        "explain": "Mavi bölüm ilk yağıştan sonra kalan su, yeşil bölüm ikinci yağıştan tutulan sudur. Renkler iki hacmi ayırmaya yarar."
      },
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
    "title": "İkinci yağışın payı",
    "prompt": "Dolu depodan 500 litre çektin. Yeni yağış 10 milimetreyse ne kadar su taşar?",
    "steps": [
      "İlk yağmurdan sonra 2.000 litre vardı. Şimdi 1.500 litre kaldı.",
      "Çatıdan 10 × 80 = 800 litre su geliyor.",
      "Boşluk 500 litre olduğu için 800 − 500 = 300 litre su taşar."
    ],
    "result": "Bahçede suyu daha sonra kullansaydın ikinci yağışın 800 litresi de taşacaktı. Zamanlama 500 litre fark yarattı."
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
      "question": "Başlangıçta ve sonda sarnıç doluysa arada yeni su tutulmuş olabilir mi?",
      "options": [
        "Hayır, seviye değişmedi",
        "Evet, iki ölçüm arasında su çekildiyse",
        "Yalnız çatı büyüdüyse"
      ],
      "answer": 1,
      "explanation": "Yeni su çekilen hacmi doldurabilir. Sadece iki sonuca bakmak aradaki girişi ve çıkışı göstermez."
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
  },
  "reading": {
    "question": "Yağış miktarı değişmeden sarnıcın taşmasını nasıl azaltırsın?",
    "intro": "Birinci yağmur 2.000 litrelik sarnıcı ağzına kadar doldurdu. Aynı hafta ikinci yağmur bekleniyor. Bahçede zaten kullanacağın 500 litreyi bu yağmurdan önce çekmek sana kaç litre kazandırır?",
    "lens": "Sağ sarnıçtaki son boşluk dolana kadar oluktan geleni say. Bundan sonraki damlaların hangi kaba aktığını izle.",
    "practice": "İki yağış için yer aç",
    "takeaway": "Sarnıç bir yağıştan en fazla o anda boş olan hacim kadar su tutar. İki yağış arasında kullanılan su bu boşluğu büyütür, ancak kazanım ikinci yağıştan gelen suyu aşamaz."
  }
};
