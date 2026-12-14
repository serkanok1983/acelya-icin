window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yerinde-elektrik-kullanimi"] = {
  "predict": "Güneş batana kadar şebekeye kaç kilovatsaat gidecek? Gece evin kaç kilovatsaat alması gerekecek?",
  "transfer": {
    "prompt": "Komşunun çatısı gündüz 10 kWh üretiyor. Ev gündüz 6, gece 8 kWh tüketiyor. Şebekeden aldığı miktarla günün sonunda net aldığı miktar neden farklı?",
    "answer": "Gündüz 6 kWh içeride kullanılır ve 4 kWh dışarı verilir. Gecenin 8 kWh gereksinimi bütünüyle şebekeden gelir. Net alım ise 8 − 4 = 4 kWh. Bu farkı günün toplam tüketiminden üretimi çıkararak da bulabilirsin."
  },
  "slug": "yerinde-elektrik-kullanimi",
  "title": "Güneş Elektriğini Yerinde Kullanmak",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Çatı 12 kWh üretiyor, ev 12 kWh tüketiyor. Bir cihazın çalışma saatini değiştirip güneş batınca sayacın hangi yönde ilerlediğini izle.",
  "hook": "Ev bugün tam tükettiği kadar elektrik üretti. Öyleyse güneş batınca şebekeden neden elektrik çekiyor? Evde pil yok. Pencerelere ulaşan ışık noktalarını ve dışarı gidenleri ayrı say.",
  "bigIdea": "Çatıdan gelen elektriği <strong>üretildiği sırada</strong> evde kullanırsan öz tüketim gerçekleşir. Fazlası şebekeye gider. Başka bir saatte üretim yetmezse eksiği şebekeden alırsın. Gün sonundaki tek bir fark bu iki akışı gizleyebilir.",
  "story": [
    "Sabah çamaşır makinesinin başındasın. Makineyi şimdi de çalıştırabilirsin, eve döndüğünde de. İki durumda da makine aynı programda aynı elektriği kullanacak. Çatıda biriken ışığı geceye taşıyacak pil yok. Başlatma düğmesine ne zaman bastığın evin dışındaki sayacı nasıl etkiler?",
    "Çift yönlü sayacın iki kaydını ayrı kâğıtlara yaz. Gündüz evde kullanılmayan her kilovatsaat ilk kâğıda, gece alınan her kilovatsaat ikinciye gitsin. İki kâğıtta da 4 yazıyorsa birini ötekinden çıkardığında sıfır bulursun. Oysa her kâğıtta ayrı bir alışverişin izi duruyor."
  ],
  "core": [
    {
      "heading": "Aynı saate sığan bölüm",
      "body": "Güneşli bir saatte 3 kWh ürettin ve 2 kWh tükettin. İki akışın o saat boyunca sabit olduğunu varsay. Evde 2 kWh kalır. Üretimin kalan 1 kWh’si şebekeye çıkar. Üretimle tüketimin yerini değiştirirsen bu kez 1 kWh eksik kalır.",
      "formula": "Öz tüketim = aynı anda karşılaşan üretim ile talebin küçük olanı"
    },
    {
      "heading": "İki yönde iki hesap",
      "body": "Gündüz 12 kWh üretip 8 kWh kullanırsan kalan 4 kWh dışarıya gider. Günlük tüketimin de 12 kWh olduğuna göre geceye 4 kWh talep kalır. O saatte çatının katkısı sıfırdır.",
      "formula": "Şebekeye verilen = üretim − öz tüketim<br>Şebekeden alınan = tüketim − öz tüketim"
    },
    {
      "heading": "Bir saatin içinde saklanan fark",
      "body": "İlk yarım saatte yalnız üretim, ikinci yarım saatte yalnız tüketim olsun. İkisinin de miktarı 1 kWh. Saatin toplamlarına bakarsan çakıştıklarını sanabilirsin. Yarım saatlik kayıtlarda ise elektriğin bir ara dışarı çıktığını görürsün."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Tüketimi gündüze kaydır</a>. İki kutu grubunda ev simgesinin kaç kez göründüğünü say. Bu simgeler aynı enerjiyi iki farklı hesapta gösteriyor.",
    "experiments": [
      {
        "title": "Üretim varken boş bina",
        "predict": "Bütün tüketimi geceye bırakırsan gündüz üretilen elektrikten evde ne kadar kullanırsın?",
        "do": "Gündüze alınan tüketimi 0 kWh yap. Okların iki grupta hangi yönlere baktığını incele.",
        "observe": "Evde doğrudan kullanılan miktar sıfır. Şebekeye 12 kWh gider, şebekeden 12 kWh gelir.",
        "explain": "Üretim bittiğinde tüketim yeni başlıyor. Çatıdan gelen elektriği bekletecek bir pil yok."
      },
      {
        "title": "Gündüz ile gece arasında paylaşım",
        "predict": "Gündüze 6 kWh alırsan güneş elektriğinin hangi kesri içeride kalır?",
        "do": "6 kWh’yi seç. Önce üretimdeki, ardından tüketimdeki ev simgelerini say.",
        "observe": "Her grupta altı ev var. Yerinde kullanılan 6 kWh, üretimin yarısı.",
        "explain": "İki grubu toplama. Aynı 6 kWh ilkinde üretimin nereye gittiğini, ikincisinde tüketimin nereden geldiğini anlatıyor."
      },
      {
        "title": "Talep üretimle buluştuğunda",
        "predict": "Günlük tüketimin tamamını güneşli saatlere alırsan şebekeyle alışveriş kalır mı?",
        "do": "Sürgüyü 12 kWh’ye getir. Kutularda kalan okları ara.",
        "observe": "İki grupta da on iki ev simgesi var. Şebekeden alınan miktar sıfır.",
        "explain": "Bu sonuç gündüz üretimiyle talebin tam çakışmasına bağlı. Daha kısa aralıklarda bu koşul bozulabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "İki ayrı yüzde",
      "body": "Üretim 12 kWh, tüketim 8 kWh ve öz tüketim 6 kWh ise ürettiğinin %50’sini evde kullanır, gereksiniminin %75’ini çatıdan karşılarsın."
    },
    {
      "title": "Bir cihaz, iki sayaç",
      "body": "Gece kullandığın 1 kWh’yi gündüzün üretim fazlası olan bir saatine taşı. Hem şebekeden aldığın hem de şebekeye verdiğin miktar 1 kWh azalır."
    },
    {
      "title": "Fatura için hangi bilgi eksik?",
      "body": "Aldığın ve verdiğin elektrik eşit olsa bile para hesabı için alış ve satış bedellerini, varsa sabit ücretleri de bilmen gerekir."
    }
  ],
  "worked": {
    "title": "Bir yıkamayı erkene al",
    "prompt": "Ev gündüz 3 kWh, gece 9 kWh tüketiyor. Gece yapacağın işlerden 3 kWh’lik kısmı öğleye aldığında çatının 12 kWh’lik üretimi nasıl paylaşılır?",
    "steps": [
      "Başta 3 kWh evde kullanılır, 12 − 3 = 9 kWh dışarı gider. Gece şebekeden 9 kWh alınır.",
      "Yeni gündüz tüketimi 3 + 3 = 6 kWh. Üretimin 6 kWh’si dışarıya kalır.",
      "Gece 9 − 3 = 6 kWh alınır. Günlük talep hâlâ 12 kWh."
    ],
    "result": "Şebekeye verilen ve şebekeden alınan miktarlar üçer kilovatsaat azaldı. Evde kullanılan güneş elektriği iki katına çıktı."
  },
  "misconceptions": [
    {
      "myth": "Net alım sıfırsa ev şebekeden bağımsızdır.",
      "truth": "Gecenin tüm elektriği şebekeden gelse de gündüz o kadar elektrik dışarı verildiğinde fark sıfır çıkar."
    },
    {
      "myth": "Çalışma saatini değiştirince cihaz daha az elektrik harcar.",
      "truth": "Aynı program aynı enerjiyi kullanabilir. Değişen, enerjinin hangi kaynaktan geldiğidir."
    }
  ],
  "glossary": [
    {
      "term": "Öz tüketim",
      "definition": "Yerel üretimin aynı anda aynı yerde kullanılan bölümü."
    },
    {
      "term": "Şebekeye verme",
      "definition": "Evde kullanılmayan üretimin elektrik ağına aktarılması."
    },
    {
      "term": "Şebekeden alım",
      "definition": "Çatıdaki üretimin karşılamadığı ihtiyacın elektrik ağından sağlanması."
    },
    {
      "term": "Yük kaydırma",
      "definition": "Bir işin enerji gereksinimini değiştirmeden çalışma saatini değiştirme."
    },
    {
      "term": "Zaman çözünürlüğü",
      "definition": "Üretimi ve tüketimi kaydederken ayırt edebildiğin en kısa zaman aralığı."
    }
  ],
  "bridge": {
    "heading": "Bulut ne zaman geçti?",
    "body": [
      "Aynı günün bir saatlik ve beş dakikalık kayıtlarını karşılaştır. Çatının gölgelendiği beş dakikada makine çalışıyorsa hangi kayıtta şebekeden alımı fark edebilirsin?"
    ],
    "topics": [
      "Öz tüketim",
      "Şebekeden alım",
      "Zaman çözünürlüğü"
    ]
  },
  "quiz": [
    {
      "question": "Gündüz 12 kWh üretip 9 kWh kullanırsan şebekeye ne kadar verirsin?",
      "options": [
        "9 kWh",
        "3 kWh",
        "21 kWh"
      ],
      "answer": 1,
      "explanation": "Üretimin 9 kWh’si evde kaldı. Dışarıya 12 − 9 = 3 kWh çıktı."
    },
    {
      "question": "10 kWh üretimin 4 kWh’si evde kullanıldı. Öz tüketimin üretimdeki payı kaç?",
      "options": [
        "%40",
        "%60",
        "%100"
      ],
      "answer": 0,
      "explanation": "Yerinde kullanılan 4 kWh’yi üretilen 10 kWh’ye böl."
    },
    {
      "question": "Gündüz 5 kWh veren ev, gece 8 kWh alıyor. Net alım ne kadardır?",
      "options": [
        "13 kWh",
        "8 kWh",
        "3 kWh"
      ],
      "answer": 2,
      "explanation": "İki yöndeki değerlerin farkı 8 − 5 = 3 kWh."
    }
  ],
  "next": [
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Bulut geçişinin çatıdaki güç eğrisini nasıl değiştirdiğini araştır."
    },
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Bir cihazın gücünden bir program boyunca harcadığı enerjiye geç."
    }
  ],
  "sources": [
    {
      "title": "Sandia PVPMC · PVWatts güç modeli",
      "url": "https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/point-value-models/pvwatts/",
      "note": "Işınım, hücre sıcaklığı ve doğru akım gücü arasındaki basitleştirilmiş ilişkiyi açıklar."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "8 kWh": {
      "at": 500,
      "question": "Şu anda alım sayacı sıfır. Gece ne kadar elektrik gerekeceğini pencerelerden nasıl çıkardın?",
      "description": "Sekiz pencere aydınlandı. Şebekeye 4 kWh gitti, alım sayacı hâlâ sıfırda."
    },
    "4 kWh": {
      "at": 500,
      "question": "Gündüz şebekeye verilen 8 kWh ile karanlık kalan sekiz pencere arasındaki ilişkiyi nasıl açıklarsın?",
      "description": "Dört pencere aydınlandı. Şebekeye 8 kWh gitti, alım sayacı sıfırda."
    }
  }
};
