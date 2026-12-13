window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bekleme-gucu-ve-yillik-tuketim"] = {
  "slug": "bekleme-gucu-ve-yillik-tuketim",
  "title": "Bir Watt Beklemenin Yıllık Karşılığı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bekleme modundaki küçük bir güç farkı yıl sonunda ne kadar enerjiye dönüşür? Enerji, gücün süreyle birikimidir.",
  "hook": "Bekleme modundaki küçük bir güç farkı yıl sonunda ne kadar enerjiye dönüşür? İki aygıt aynı işlevi görüyor, bekleme modunda biri 4 W, diğeri 0,5 W çekiyor.",
  "predict": "Takvim son güne geldiğinde iki sayaç arasında kaç kilovatsaat fark oluşur?",
  "transfer": {
    "prompt": "Bir ekran günde bir saat 40 W güçle çalışıyor, kalan 23 saatte 2 W çekiyor. Günlük tüketimin çoğu hangi sırada gerçekleşiyor?",
    "answer": "Çalışma sırasında 40 Wh, beklerken 2 × 23 = 46 Wh enerji harcanır. Beklemedeki güç yirmide bir düzeyinde olsa da bekleme süresi yeterince uzun olduğu için günlük toplamda bu pay daha büyüktür."
  },
  "bigIdea": "Enerji, gücün süreyle birikimidir. Watt ile kilovatsaat arasındaki dönüşüm yapıldığında düşük ama uzun süren bir yük görünür hale gelir.",
  "story": [
    "İki aygıt aynı işlevi görüyor, bekleme modunda biri 4 W, diğeri 0,5 W çekiyor. Her gün seçtiğin süre boyunca bu modda kalıyorlar. Yalnız bekleme tüketimini 365 gün boyunca topla. Bekleme saati sıfırken bu grafikten toplam elektrik tüketimi okunur mu?",
    "Bir priz ölçerle yıllık tahmin üretmeden önce aygıtın bekleme, uyku ve aktif modları arasında ne sıklıkta geçtiğini nasıl ayırt edersin? Her gün aynı bekleme süresi ve sabit çekiş varsayılır. Etkin çalışma ve tamamen kapalı kalma tüketimleri bu karşılaştırmaya dahil edilmez. Günün tamamında beklemede kalan iki çekişin oranı kaçtır?"
  ],
  "core": [
    {
      "heading": "Bekleme gücü",
      "body": "Aygıt asıl işlevi sunmazken ölçülen elektrik çekişi. Enerji, gücün süreyle birikimidir. Watt ile kilovatsaat arasındaki dönüşüm yapıldığında düşük ama uzun süren bir yük görünür hale gelir.",
      "formula": "Yıllık bekleme tüketimi (kWh) = bekleme gücü (W) × günlük saat × 365 / 1000."
    },
    {
      "heading": "On iki saatlik düşük yük",
      "body": "Yılda 4.380 bekleme saati birikir. 3,5 W fark bu süre boyunca 15,33 kWh eder. Günde on iki saat beklemede ilk aygıt 4 × 12 × 365 / 1000 = 17,52 kWh, ikinci aygıt 0,5 × 12 × 365 / 1000 = 2,19 kWh kullanır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Her gün aynı bekleme süresi ve sabit çekiş varsayılır. Etkin çalışma ve tamamen kapalı kalma tüketimleri bu karşılaştırmaya dahil edilmez. Aygıtın farklı işlev ve çekiş gösteren işletme durumu."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Bir Watt Beklemenin Yıllık Karşılığı grafiğine dön</a>. Yatay eksen günlük bekleme süresi (saat), düşey eksen kWh/yıl. Kesikli çizgi 0,5 watt bekleme durumunu gösterir.",
    "experiments": [
      {
        "title": "Beklemesiz gün",
        "predict": "Bekleme saati sıfırken bu grafikten toplam elektrik tüketimi okunur mu?",
        "do": "“Günlük bekleme süresi” sürgüsünde 0 saat değerini seç. 4 watt bekleme ile 0,5 watt bekleme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Günlük bekleme süresi 0 saat değerinde 4 watt bekleme için 0 kWh/yıl, 0,5 watt bekleme için 0 kWh/yıl okunur.",
        "explain": "Seçilen modda süre yoksa o moda yazılan enerji de yoktur. Aygıtın diğer modları hakkında ek bilgi gerekir."
      },
      {
        "title": "On iki saatlik düşük yük",
        "predict": "Yarım gün bekleme yıllık farkı hangi işlemlerle verir?",
        "do": "“Günlük bekleme süresi” sürgüsünde 12 saat değerini seç. 4 watt bekleme ile 0,5 watt bekleme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Günlük bekleme süresi 12 saat değerinde 4 watt bekleme için 17,52 kWh/yıl, 0,5 watt bekleme için 2,19 kWh/yıl okunur.",
        "explain": "Yılda 4.380 bekleme saati birikir. 3,5 W fark bu süre boyunca 15,33 kWh eder."
      },
      {
        "title": "Kesintisiz bekleme",
        "predict": "Günün tamamında beklemede kalan iki çekişin oranı kaçtır?",
        "do": "“Günlük bekleme süresi” sürgüsünde 24 saat değerini seç. 4 watt bekleme ile 0,5 watt bekleme satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Günlük bekleme süresi 24 saat değerinde 4 watt bekleme için 35,04 kWh/yıl, 0,5 watt bekleme için 4,38 kWh/yıl okunur.",
        "explain": "Çalışma süresi ortak olduğu için enerji oranı güç oranına eşittir. 4 watt 0,5 wattın sekiz katıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Beklemesiz gün",
      "body": "Seçilen modda süre yoksa o moda yazılan enerji de yoktur. Aygıtın diğer modları hakkında ek bilgi gerekir. 4 watt bekleme için 0 kWh/yıl, 0,5 watt bekleme için 0 kWh/yıl okunur."
    },
    {
      "title": "On iki saatlik düşük yük",
      "body": "Yılda 4.380 bekleme saati birikir. 3,5 W fark bu süre boyunca 15,33 kWh eder. 4 watt bekleme için 17,52 kWh/yıl, 0,5 watt bekleme için 2,19 kWh/yıl okunur."
    },
    {
      "title": "Kesintisiz bekleme",
      "body": "Çalışma süresi ortak olduğu için enerji oranı güç oranına eşittir. 4 watt 0,5 wattın sekiz katıdır. 4 watt bekleme için 35,04 kWh/yıl, 0,5 watt bekleme için 4,38 kWh/yıl okunur."
    }
  ],
  "worked": {
    "title": "On iki saatlik düşük yük",
    "prompt": "İki aygıt aynı işlevi görüyor, bekleme modunda biri 4 W, diğeri 0,5 W çekiyor. Her gün seçtiğin süre boyunca bu modda kalıyorlar. Yalnız bekleme tüketimini 365 gün boyunca topla. Günlük bekleme süresi 12 saat için 4 watt bekleme ve 0,5 watt bekleme değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Günlük bekleme süresi 12 saat için iki durumu aynı birimle yaz. Yıllık bekleme tüketimi (kWh) = bekleme gücü (W) × günlük saat × 365 / 1000.",
      "Günde on iki saat beklemede ilk aygıt 4 × 12 × 365 / 1000 = 17,52 kWh, ikinci aygıt 0,5 × 12 × 365 / 1000 = 2,19 kWh kullanır.",
      "Çizelgenin 12 saat satırında hesabı denetle. 4 watt bekleme için 17,52 kWh/yıl, 0,5 watt bekleme için 2,19 kWh/yıl okunur."
    ],
    "result": "4 watt bekleme için 17,52 kWh/yıl, 0,5 watt bekleme için 2,19 kWh/yıl okunur. Yılda 4.380 bekleme saati birikir. 3,5 W fark bu süre boyunca 15,33 kWh eder."
  },
  "misconceptions": [
    {
      "myth": "Dört watt yılda dört kilovatsaattir.",
      "truth": "Enerji değeri için gün sayısı ve bekleme saatleriyle çarpmak gerekir."
    },
    {
      "myth": "Bekleme tüketimi sıfırsa aygıt elektrik kullanmaz.",
      "truth": "Aktif modda çekilen enerji bu grafikte sayılmamıştır."
    }
  ],
  "glossary": [
    {
      "term": "Bekleme gücü",
      "definition": "Aygıt asıl işlevi sunmazken ölçülen elektrik çekişi."
    },
    {
      "term": "Bekleme süresi",
      "definition": "Aygıtın tanımlanan düşük güç durumunda kaldığı süre."
    },
    {
      "term": "Yıllık tüketim",
      "definition": "Sınırları belirlenmiş bir yıllık dönemde kullanılan enerji."
    },
    {
      "term": "Kilovatsaat",
      "definition": "Bir kilovat gücün bir saatte karşılık geldiği enerji."
    },
    {
      "term": "Çalışma modu",
      "definition": "Aygıtın farklı işlev ve çekiş gösteren işletme durumu."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir priz ölçerle yıllık tahmin üretmeden önce aygıtın bekleme, uyku ve aktif modları arasında ne sıklıkta geçtiğini nasıl ayırt edersin? Her gün aynı bekleme süresi ve sabit çekiş varsayılır. Etkin çalışma ve tamamen kapalı kalma tüketimleri bu karşılaştırmaya dahil edilmez."
    ],
    "topics": [
      "Bekleme gücü",
      "Yıllık tüketim",
      "Çalışma modu"
    ]
  },
  "quiz": [
    {
      "question": "Bir watt sürekli bekleme yılda kaç kilovatsaat eder?",
      "options": [
        "8,76 kWh",
        "0,365 kWh",
        "365 kWh"
      ],
      "answer": 0,
      "explanation": "Enerji, gücün süreyle birikimidir. Watt ile kilovatsaat arasındaki dönüşüm yapıldığında düşük ama uzun süren bir yük görünür hale gelir. Yılda 4.380 bekleme saati birikir. 3,5 W fark bu süre boyunca 15,33 kWh eder."
    },
    {
      "question": "Bir Watt Beklemenin Yıllık Karşılığı örneğinde Günlük bekleme süresi 0 saat iken “0,5 watt bekleme” için hangi değer elde edilir?",
      "options": [
        "0 kWh/yıl",
        "1 kWh/yıl",
        "2 kWh/yıl"
      ],
      "answer": 0,
      "explanation": "Yıllık bekleme tüketimi (kWh) = bekleme gücü (W) × günlük saat × 365 / 1000. 4 watt bekleme için 0 kWh/yıl, 0,5 watt bekleme için 0 kWh/yıl okunur."
    },
    {
      "question": "Bir Watt Beklemenin Yıllık Karşılığı örneğinde Günlük bekleme süresi 24 saat iken “4 watt bekleme” için hangi değer elde edilir?",
      "options": [
        "35,04 kWh/yıl",
        "52,56 kWh/yıl",
        "87,6 kWh/yıl"
      ],
      "answer": 0,
      "explanation": "Yıllık bekleme tüketimi (kWh) = bekleme gücü (W) × günlük saat × 365 / 1000. 4 watt bekleme için 35,04 kWh/yıl, 0,5 watt bekleme için 4,38 kWh/yıl okunur."
    }
  ],
  "next": [
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Elektrik Mühendisliği dersindeki örneği bu çalışmada kullandığın bekleme gücü kavramıyla ilişkilendir."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç",
      "why": "İş, Enerji ve Güç dersindeki örneği bu çalışmada kullandığın bekleme gücü kavramıyla ilişkilendir."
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
  "revision": "Aralık 2026"
};
