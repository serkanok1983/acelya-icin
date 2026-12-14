window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bekleme-gucu-ve-yillik-tuketim"] = {
  "slug": "bekleme-gucu-ve-yillik-tuketim",
  "title": "Bir Watt Beklemenin Yıllık Karşılığı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki bekleme ışığı da aynı parlaklıkta. Sayaçlardan biri ötekinden sekiz kat hızlı dönüyor. Bir turu tamamlamak için hangisi yüz gün bekler?",
  "hook": "Gece salona giriyorsun. İki ekran da karanlık, ikisinde de küçücük bir ışık yanıyor. Yüz gün sonra ekranlardan biri beklemede 1 kWh, öteki 8 kWh harcamış olabilir mi?",
  "predict": "Seçtiğin sürede sayaçların her biri kaç tam tur atar? Son turların kesirlerini de eklersen iki okuma arasında kaç kilovatsaat fark beklersin?",
  "transfer": {
    "prompt": "Bir ekran günde bir saat 40 W güçle çalışıyor, kalan 23 saatte 2 W çekiyor. Günlük tüketimin çoğu hangi sırada gerçekleşiyor?",
    "answer": "Çalışma sırasında 40 Wh, beklerken 2 × 23 = 46 Wh enerji harcanır. Beklemedeki güç yirmide bir düzeyinde olsa da bekleme süresi yeterince uzun olduğu için günlük toplamda bu pay daha büyüktür."
  },
  "bigIdea": "Bekleme gücü, aygıtın her saat ne kadar enerji harcadığını belirler. Her gün aynı süre bekleyen iki aygıtta gün sayısı arttıkça tüketim farkı büyür. Güçlerin oranı sabit kaldığından tüketimlerin oranı korunur.",
  "story": [
    "Saatin akrebi her on iki saatte bir aynı yere döner. Gözünü kısa bir süre kapatıp ibreyi bıraktığın yerde bulursan ne kadar zaman geçtiğini yalnız o konumdan söyleyemezsin. Bu derste kullanacağın enerji sayacının da böyle bir özelliği var. Tamamladığı her turu altında ayrı bir kutuya kaydediyor.",
    "İki ekranı her gün dört saat kullanıp kalan yirmi saatte beklemeye bıraktığını düşün. Gündüz çalışırken tükettikleri enerji şimdilik hesabın dışında. Yalnızca bekleme saatlerini topladığında yüz günde her biri için iki bin saat elde edersin. Peki bu eşit sürelerde sayaçlar neden aynı sayıda tur atmaz?",
    "Sayaçların başına her yüz günde bir döndüğünü hayal et. Her seferinde iki ibreyi de tepede görürsün. Kutu sayılarını kaydetmeyi unutursan biri sekiz tur atarken diğerinin yalnız bir kez döndüğünü kaçırırsın. Yılın sonundaki küçük farkları okurken de bu kez dolmamış son kutuları hesaba kat."
  ],
  "core": [
    {
      "heading": "Bir turun süresi",
      "body": "Sayaç bir turda 1.000 Wh, yani 1 kWh kaydediyor. 4 W çeken aygıt bunu 250 bekleme saatinde biriktirir. 0,5 W çeken aygıtın ise aynı miktara ulaşması 2.000 bekleme saati sürer.",
      "formula": "Bir tur için gereken süre (saat) = 1.000 Wh / bekleme gücü (W)"
    },
    {
      "heading": "Günden saate, saatten enerjiye",
      "body": "Günde 20 saat bekleyen aygıt 180 günde 3.600, 365 günde 7.300 saat bekler. Bu süreyi watt cinsinden güçle çarptığında watt-saat bulursun. Kilovatsaate geçerken bine böl.",
      "formula": "Bekleme enerjisi (kWh) = güç (W) × günlük bekleme saati × gün sayısı / 1.000"
    },
    {
      "heading": "Bir aygıtın bütün günü",
      "body": "Dört saati çalışma, yirmi saati bekleme olarak ayırdık. Tam günlük tüketim istenirse iki bölümün enerjilerini ayrı hesaplayıp toplarsın. Çalışırken farklı güç çeken iki ekranın toplam tüketim sırasını yalnız bu çizimle belirleyemezsin."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Günlük bekleme süresini ayarla</a>. Sayaçlarda gün sayısını değiştirdin. Atölyede takvim hep 365 gün. Şimdi çemberdeki her çizgi bir bekleme saatini gösteriyor. Günde kaç saat bekleyeceğini seçip alttaki yıllık tüketimleri karşılaştır.",
    "experiments": [
      {
        "id": "deney-beklemesiz-gun",
        "title": "Hiç beklemeyen aygıt",
        "predict": "Günde sıfır saat bekleyen bir ekranın elektrik tüketimi hakkında ne söyleyebilirsin?",
        "do": "Sürgüyü 0 saate getir. İki ekranda da hangi tüketim türünü ölçtüğüne bak.",
        "observe": "İki aygıtın yıllık bekleme enerjisi de sıfır. Çalışma sırasında ne kadar harcadıkları görünmüyor.",
        "explain": "Beklemede hiç zaman geçirmediysen o moda yazacağın enerji sıfır olur. Kullanım saatlerini ayrıca hesaplamalısın."
      },
      {
        "id": "deney-on-iki-saatlik-dusuk-yuk",
        "title": "Günün yarısında bekle",
        "predict": "Aynı aygıtın günlük bekleme süresini 6 saatten 12 saate çıkarırsan iki sayaç arasındaki fark ne olur?",
        "do": "6 saatte iki değeri çıkar. 12 saatte yeni farkı hesapla ve ilkinin iki katıyla karşılaştır.",
        "observe": "İlk fark 8,76 − 1,095 = 7,665 kWh. İkincisi 17,52 − 2,19 = 15,33 kWh.",
        "explain": "Çemberlerde renklenen saat sayısı ikiye katlanınca alt şeritlerin uzunluğu ve aralarındaki fark da ikiye katlanıyor."
      },
      {
        "id": "deney-kesintisiz-bekleme",
        "title": "Yirmi saati arada bul",
        "predict": "Bir yılda günde 20 saat bekleyen 4 W’lık ekranı, sürgüde 20 seçeneği olmadan nasıl sınarsın?",
        "do": "18 ve 24 saati sırayla dene. İki okuma arasındaki farkın üçte birini 18 saatlik okumaya ekle.",
        "observe": "26,28 ile 35,04 kWh arasında 8,76 kWh var. Üçte biri 2,92 kWh. 26,28 + 2,92 = 29,2 kWh.",
        "explain": "18 ile 24 saatlik ayarlar arasında 6 saat var. İki saatlik artış bunun üçte biri. Güç sabit olduğu için tüketimde de aynı payı alabilirsin."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir wattı bir yıl açık tut",
      "body": "Bir aygıt tüm yıl durmadan 1 W çekerse 365 × 24 = 8.760 saat sonunda 8.760 Wh, yani 8,76 kWh tüketir. Günlük bekleme 20 saatle sınırlıysa 7,3 kWh elde edersin."
    },
    {
      "title": "Yarım yıl mı, 180 gün mü?",
      "body": "365 günlük toplamı ikiye bölmek 182,5 günlük tüketimi verir. 4 W çeken aygıtta 180 günle aradaki 2,5 gün, fazladan 200 Wh demektir."
    },
    {
      "title": "Eşit tur için başka bir yol",
      "body": "4 W çeken aygıt iki buçuk saat beklediğinde 10 Wh harcar. 0,5 W çeken aygıt aynı enerjiyi yirmi saatte kullanır. Günlük bekleme saatleri de farklıysa iki sayacı eşitleyebilirsin."
    }
  ],
  "worked": {
    "title": "Sayaç fotoğrafından takvimi bul",
    "prompt": "Bir fotoğrafta 4 W’lık aygıtın altında dokuz dolu kutu ve onda altısı dolu bir kutu var. Günde 20 saat beklediğine göre fotoğraf kaç gün sonra çekildi?",
    "steps": [
      "9,6 kWh, 9.600 Wh eder. Tüketimi watt-saat cinsine çevir.",
      "9.600 Wh’yi 4 W’a böl. Toplam 2.400 bekleme saati geçmiş.",
      "Her gün 20 saat sayıldığına göre 2.400 / 20 = 120 gün."
    ],
    "result": "120 gün sonra öteki sayaçta da 1.200 Wh görmeyi beklersin. Bu, bir tam kutu ve sonraki kutunun beşte biridir."
  },
  "misconceptions": [
    {
      "myth": "İbreler aynı yerdeyse tüketimler eşittir.",
      "truth": "İbre son turun içinde nerede olduğunu gösterir. Önceki tam turları öğrenmek için dolu kutuları saymalısın."
    },
    {
      "myth": "Bekleme gücü sekiz kat büyükse yıllık toplam tüketim de sekiz kat büyüktür.",
      "truth": "Bu oran eşit bekleme süreleri için bekleme enerjisini karşılaştırır. Çalışırken çekilen güç ve kullanım süresi de toplamı etkiler."
    }
  ],
  "glossary": [
    {
      "term": "Bekleme gücü",
      "definition": "Aygıt bekleme modundayken çektiği elektrik gücü."
    },
    {
      "term": "Bekleme süresi",
      "definition": "Aygıtın bekleme modunda geçirdiği süre."
    },
    {
      "term": "Yıllık tüketim",
      "definition": "Belirlenmiş bir yıl içinde kullanılan toplam enerji."
    },
    {
      "term": "Kilovatsaat",
      "definition": "1 kW gücün bir saat boyunca aktardığı enerji."
    },
    {
      "term": "Çalışma modu",
      "definition": "Aygıtın etkin çalışma veya bekleme gibi bir durumu."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Günü üç bölüme ayır. Etkin çalışma, bekleme ve tamamen kapanma için ayrı süreler yaz. Her birinin gücünü sabit varsayarak günün enerjisini hesapla. Hangi bölümün süresini bir saat kısaltmak en büyük farkı yaratır? Boşalan saati hangi moda eklediğini de belirt."
    ],
    "topics": [
      "Bekleme gücü",
      "Yıllık tüketim",
      "Çalışma modu"
    ]
  },
  "quiz": [
    {
      "question": "20 saat boyunca 0,5 W çeken ekranın bekleme enerjisi nedir?",
      "options": [
        "10 Wh",
        "10 kWh",
        "40 Wh"
      ],
      "answer": 0,
      "explanation": "0,5 W ile 20 saati çarptığında 10 Wh bulursun. Bu 0,01 kWh eder."
    },
    {
      "question": "Gün sayısı sabitken bekleme süresini iki katına çıkarmak hangisini sabit bırakır?",
      "options": [
        "Toplam enerjiyi",
        "Tüketimlerin farkını",
        "İki pozitif tüketimin oranını"
      ],
      "answer": 2,
      "explanation": "Her iki aygıtın da bekleme süresi ikiye katlanırsa oranı oluşturan ortak çarpan sadeleşir."
    },
    {
      "question": "1,8 kWh’lik okumada kaç kutu bütünüyle dolmuştur?",
      "options": [
        "İki",
        "Bir",
        "Sekiz"
      ],
      "answer": 1,
      "explanation": "Bir kutu dolduktan sonra kalan 0,8 kWh, ikinci kutunun onda sekizini doldurur."
    }
  ],
  "next": [
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Bir aygıtta ölçülen gücün akım ve gerilimle ilişkisini incele."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç",
      "why": "Enerjiyi watt-saat ve joule cinsinden hesaplayıp aynı işi nasıl anlattıklarını gör."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Bekleme gücünü ölçme",
      "url": "https://www.energy.gov/cmei/femp/measuring-standby-power",
      "note": "Kullanılmadan bekleyen aygıtın elektrik çekişinin nasıl tanımlandığını açıklar."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "365 gün": {
      "at": 274,
      "question": "İki ibre de tepede duruyor. Tüketimlerinin aynı olmadığını hangi ayrıntıdan anlıyorsun?",
      "description": "100. günde iki ibre de tam bir turun sonunda. Solda sekiz dolu kutu, sağda bir dolu kutu var."
    },
    "180 gün": {
      "at": 500,
      "question": "Doksanıncı günde sağdaki ibre soldakinden daha ileride. Hangi aygıt daha çok enerji harcadı?",
      "description": "Soldaki sayaç 7 tam tur ve turun beşte birini tamamladı. Sağdaki henüz ilk turunda ve 0,9 kWh gösteriyor."
    }
  }
};
