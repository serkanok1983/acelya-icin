window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karin-su-esdegeri"] = {
  "slug": "karin-su-esdegeri",
  "predict": "Sıkı karla seyrek kar eridiğinde hangi yükseklikte su katmanları kalır? Aralarındaki oranı nasıl tahmin edersin?",
  "transfer": {
    "prompt": "20 cm kalınlıkta ve 250 kg/m³ yoğunlukta bir örtüyle 25 cm kalınlıkta ve 200 kg/m³ yoğunlukta bir örtü aynı suyu verir mi?",
    "answer": "Birincisi 0,20 × 250 = 50, ikincisi 0,25 × 200 = 50 kg/m² eder. İki örtüden de aynı alana yayılmış 50 mm su çıkar."
  },
  "title": "Kar Örtüsünün Su Eşdeğeri",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kar örtüsü inceldi. Su kaybettiğini nereden biliyoruz? Yoğunluğu 150 kg/m³ yap. Son kalınlığı 30 cm’den 15 cm’ye indir.",
  "hook": "Kar örtüsü inceldi. Su kaybettiğini nereden biliyoruz? Dün otuz santimetre olan kar bugün on beş santimetre. Belki bir kısmı eriyip gitti. Belki de taneler birbirine yaklaştı. Bu iki açıklamayı ayırmak için kalınlığın yanında ne ölçebilirsin?",
  "bigIdea": "Karın su eşdeğeri birim alandaki kütleye bağlıdır. Aynı alan üzerinde su kaybetmeden sıkışan karın yoğunluğu artar, eridiğinde vereceği suyun yüksekliği korunur.",
  "story": [
    "İki kar örneğini taban alanları eşit, saydam kaplara al. Üst yüzeyleri aynı hizada iken kaplara birer çizgi çek. Yalnız bu çizgilere bakarsan içlerinde aynı miktarda su saklı olduğunu düşünebilirsin. Fakat kapları bir teraziye koysan aynı sonucu bekler miydin?",
    "Her iki kaptaki karın taneleri arasında hava var. Birinde daha çok buz, diğerinde daha çok boşluk bulunabilir. Kar eridikçe taneciklerin arasındaki hava dışarı çıkar. Su kaybetmediysen sıvının kütlesi ilk örnekteki karın kütlesine eşit olur. İşte bu yüzden başlangıçtaki tartım sana erimeden sonra kalacak suyu önceden söyleyebilir.",
    "Kar yüksekliğini santimetre, su yüksekliğini milimetre olarak okuyacağız. İlk çizgi 20 cm’deyse onu önce 200 mm diye yaz. Böylece kar çizgisini su çizgisiyle karşılaştırırken cetvelin birimini değiştirmemiş olursun."
  ],
  "core": [
    {
      "heading": "Karın ne kadarı suya karşılık gelir?",
      "body": "Sıvı suyun yoğunluğunu yaklaşık 1.000 kg/m³ alalım. Karın ortalama yoğunluğu 100 kg/m³ ise aynı hacimdeki suyun onda biri kadar kütlesi vardır. Bu yüzden eriyen su eşit taban alanında ilk kalınlığın onda birine ulaşır.",
      "formula": "Su eşdeğeri (mm) = kar kalınlığı (mm) × kar yoğunluğu / su yoğunluğu"
    },
    {
      "heading": "Yoğunluğu tartıyla bul",
      "body": "Bir metrekarede 20 cm kar varsa karın hacmi 0,20 m³ olur. Bu örnek 60 kg gelirse yoğunluk 60 / 0,20 = 300 kg/m³ çıkar. Böylece 20 cm sıkı karın neden 60 mm su vereceğini daha eritmeden söyleyebilirsin."
    },
    {
      "heading": "Bütün yamacı bir örnekle tartabilir misin?",
      "body": "Rüzgârın biriktirdiği karla açık bir sırtın karı aynı kalınlık ve yoğunlukta olmayabilir. Bir alan için toplam suyu hesaplarken her bölümün kendi su eşdeğerini alanıyla çarp. Büyük bölüme ait ölçüm toplama daha fazla katkı yapar."
    },
    {
      "heading": "Bir metrekareyi tart",
      "body": "Bir metrekaredeki karın kalınlığını metreyle yazıp yoğunluğuyla çarp. Bulduğun kilogram sayısı, su yoğunluğunu 1.000 kg/m³ aldığında litre sayısına da eşittir. Bir metrekareye yayılan her litre bir milimetre su yüksekliği verir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Cetvelin yanına bir terazi koy</strong>",
        "Tabanı 0,5 m² olan bir kapta 30 cm kar var. Kabın darasını çıkarınca kar 30 kg geliyor. Yoğunluğu ve su eşdeğerini bul.",
        "Kalınlığı metreye çevir. Kar hacmi 0,5 × 0,30 = 0,15 m³ olur.",
        "30 kg kütleyi 0,15 m³ hacme böldüğünde 200 kg/m³ bulursun.",
        "300 mm × 200 / 1.000 = 60 mm. Bu taban alanında 60 × 0,5 = 30 litre su eder.",
        "30 litre su yaklaşık 30 kg gelir. Böylece erimeden önce tarttığın kütleyi ikinci bir yoldan doğruladın."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kar-sikismasi\">Aynı karı sıkıştır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aynı karı sıkıştır",
        "id": "deney-kar-sikismasi",
        "predict": "Kütle kaybı olmadan karın kalınlığını yarıya indirirsen su eşdeğeri ne olur?",
        "do": "Yoğunluğu 150 kg/m³ yap. Son kalınlığı 30 cm’den 15 cm’ye indir.",
        "observe": "Aynı sayıda nokta daha dar bir hacme sığar. Su düzeyi değişmez.",
        "explain": "Noktalar eşit kütle paylarını gösteriyor. Burada sıkışma boyunca erime, su kaybı ve yeni kar yağışı yok."
      },
      {
        "title": "Aynı santimetre, iki ayrı sonuç",
        "predict": "10 cm karın iki kaptan da 10 mm su vermesi için yoğunluklar nasıl olmalı?",
        "do": "Sürgüyü 10 cm yap. Önce santimetreyi milimetreye çevir, sonra iki sonucu sırayla oku.",
        "observe": "100 mm kardan solda 10, sağda 30 mm su elde ediliyor.",
        "explain": "10 mm sonucu, karın yoğunluğu 100 kg/m³ iken çıkıyor. Aynı sonucu sağda da alman için yoğunluğun burada da 100 kg/m³ olması gerekirdi.",
        "id": "deney-ortusuz-zemin"
      },
      {
        "title": "Bir metrekareyi tart",
        "predict": "20 cm kalınlığındaki sıkı kardan bir metrekarede kaç litre su çıkar?",
        "do": "20 cm’yi seç. Su yüksekliğini oku. Bir metrekarede her milimetrenin bir litre tuttuğunu kullan.",
        "observe": "Sol örnekten 20 mm, sağ örnekten 60 mm su çıkar. Bir metrekarede bu miktarlar 20 ve 60 litredir.",
        "explain": "İki kapta alan ve ilk yükseklik aynı. Suyun üç katına çıkması, karın üç kat yoğun olmasından kaynaklanıyor.",
        "id": "deney-es-kalinlikta-iki-ortu"
      },
      {
        "title": "Üçte bir kalınlıkta eşitle",
        "predict": "Sağdaki 10 cm sıkı kardan çıkan suyu solda kaç santimetre karla elde edersin?",
        "do": "Önce 10 cm’de sağdaki sonucu kaydet. Sonra 30 cm’yi seçip soldaki sonucu oku.",
        "observe": "Sağdaki 10 cm kar da soldaki 30 cm kar da 30 mm su veriyor.",
        "explain": "Bir örneğin kalınlığını üçe katlayarak ötekinin üç kat yüksek yoğunluğunu dengelemiş oldun.",
        "id": "deney-yogunlugun-izi"
      }
    ]
  },
  "wow": [
    {
      "title": "Kar incelirken kütle sabit kalabilir",
      "body": "Örtü 20 cm’den 10 cm’ye sıkışsın. Kütle ve taban alanı değişmezse yoğunluk ikiye katlanır. Su eşdeğeri korunur."
    },
    {
      "title": "Milimetreyi litreye çevir",
      "body": "60 mm su veren kar örneğini 2 m² alandan toplarsan 120 litre su elde edersin. Alan iki katına çıkınca yükseklik aynı kalır, hacim iki katına çıkar."
    },
    {
      "title": "Erimeyi yarıda durdur",
      "body": "Çizimde iki kar örneğinin de yarısı eridiğinde alttaki su yüksekliklerinin oranı çoktan üçe ulaşmış olur. Doğada iki örtünün aynı hızla eriyeceğini bundan çıkaramazsın."
    }
  ],
  "worked": {
    "title": "Yarı yüksekliğe inince",
    "prompt": "Yoğunluğu 150 kg/m³, kalınlığı 30 cm olan kar kütle kaybetmeden 15 cm’ye inerse son yoğunluk nedir?",
    "steps": [
      "Bir metrekaredeki ilk hacim 0,30 m³ olur.",
      "0,30 × 150 = 45 kg kar var. Son hacim 0,15 m³.",
      "Kütleyi yeni hacme böl. 45 / 0,15 = 300 kg/m³."
    ],
    "result": "Yoğunluk iki katına çıktı. Erimiş su hâlâ 45 litre, yani aynı yüzeyde 45 mm eder."
  },
  "misconceptions": [
    {
      "myth": "Bir santimetre kar her zaman bir milimetre su getirir.",
      "truth": "Bu dönüşüm ancak karın ortalama yoğunluğu su yoğunluğunun onda biri olduğunda geçerlidir."
    },
    {
      "myth": "Kar oturunca su eşdeğeri de kesinlikle düşer.",
      "truth": "Kütle kaybı olmadan sıkışan bir kar sütunu incelirken su eşdeğerini koruyabilir."
    }
  ],
  "glossary": [
    {
      "term": "Su eşdeğeri",
      "definition": "Kar eridiğinde aynı yatay alanda oluşacak sıvı su kalınlığı."
    },
    {
      "term": "Kar yoğunluğu",
      "definition": "Örtünün içerdiği hava boşlukları dahil hacim başına kar kütlesi."
    },
    {
      "term": "Kar sütunu",
      "definition": "Yüzeyden zemine kadar düşey doğrultuda örneklenen örtü."
    },
    {
      "term": "Sıkışma",
      "definition": "Örtünün aynı kütleyi daha küçük hacimde barındıracak biçimde yoğunlaşması."
    },
    {
      "term": "Alan ortalaması",
      "definition": "Nokta ölçümlerinin temsil ettiği farklı yüzeyler hesaba katılarak elde edilen değer."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir yamacın dörtte üçünde 20 mm, kalan bölümünde 60 mm su eşdeğeri ölçtün. İki sayının basit ortalaması neden bütün yamacı temsil etmeyebilir? Yamacı dört eş parçaya çizip her birine kendi ölçümünü yerleştir."
    ],
    "topics": [
      "Su eşdeğeri",
      "Kar sütunu",
      "Alan ortalaması"
    ]
  },
  "quiz": [
    {
      "question": "Sıkışma sırasında kütlenin korunup korunmadığını hangi ölçü sınar?",
      "options": [
        "Yalnız kalınlığa bakmak",
        "Yalnız karın rengine bakmak",
        "Aynı alandaki karı iki kez tartmak"
      ],
      "answer": 2,
      "explanation": "Alan sabitken toplam kütle su eşdeğerini verir. Kalınlık değişebilir ama toplam kütle korunabilir."
    },
    {
      "question": "Yoğunluğu 300 kg/m³ olan 40 cm kar kaç mm su verir?",
      "options": [
        "40 mm",
        "120 mm",
        "12 mm"
      ],
      "answer": 1,
      "explanation": "400 mm’nin 300 / 1.000 kadarı 120 mm’dir."
    },
    {
      "question": "Kar kalınlığı yarıya indi. Alan ve kütle aynı kaldı. Yoğunluk nasıl değişti?",
      "options": [
        "İkiye katlandı",
        "Aynı kaldı",
        "Yarıya indi"
      ],
      "answer": 0,
      "explanation": "Aynı kütle yarısı kadar hacme sığdı. Kütlenin hacme oranı iki katına çıktı."
    }
  ],
  "next": [
    {
      "href": "faz-diyagramlari-ve-hal-degisimleri.html",
      "title": "Faz Diyagramları",
      "why": "Bir buz örneğinin erimesi sırasında sıcaklık ve hâl değişimini ayır. Ölçtüğün kütleye ne olur?"
    },
    {
      "href": "atmosfer-ve-hava.html",
      "title": "Atmosfer ve Hava",
      "why": "Yağışın kar ya da yağmur olarak düşmesinde hava sıcaklığının rolünü incele."
    }
  ],
  "sources": [
    {
      "title": "USGS · Kar erimesi ve akış",
      "url": "https://www.usgs.gov/water-science-school/science/snowmelt-runoff-and-water-cycle",
      "note": "Kar örtüsündeki suyun havza akışına nasıl katıldığını anlatır."
    },
    {
      "title": "USGS · Buz, kar ve buzullar",
      "url": "https://www.usgs.gov/water-science-school/science/ice-snow-and-glaciers-and-water-cycle",
      "note": "Katı haldeki su depolarının su döngüsündeki yerini gösterir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "20 cm": {
      "at": 500,
      "question": "Başlangıçtaki 20 cm karın yarısı eriyince sağdaki su seviyesi soldakinin kaç katı?",
      "description": "İki kapta da 10 cm kar kaldı. Solda 10, sağda 30 mm su birikti."
    },
    "10 cm": {
      "at": 500,
      "question": "Sıkı karın yalnız yarısı eridi. Şimdiden biriken su soldaki örneğin tamamından çıkacak suyu aşar mı?",
      "description": "İki kapta da 5 cm kar kaldı. Solda 5 mm, sağda 15 mm su var."
    }
  },
  "reading": {
    "question": "Kar örtüsü inceldi. Su kaybettiğini nereden biliyoruz?",
    "intro": "Dün otuz santimetre olan kar bugün on beş santimetre. Belki bir kısmı eriyip gitti. Belki de taneler birbirine yaklaştı. Bu iki açıklamayı ayırmak için kalınlığın yanında ne ölçebilirsin?",
    "lens": "Aynı kalınlıkla başlayan iki kar örneğinde eriyen suyun düzeyini izle. Sık örnekte aynı yükseklikte neden daha çok su var?",
    "practice": "Kalınlık değişirken kütleyi izle",
    "takeaway": "Karın su eşdeğeri birim alandaki kütleye bağlıdır. Aynı alan üzerinde su kaybetmeden sıkışan karın yoğunluğu artar, eridiğinde vereceği suyun yüksekliği korunur."
  }
};
