window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karin-su-esdegeri"] = {
  "slug": "karin-su-esdegeri",
  "predict": "Sıkı karla seyrek kar eridiğinde hangi yükseklikte su katmanları kalır? Aralarındaki oranı nasıl tahmin edersin?",
  "transfer": {
    "prompt": "Gece boyunca kar örtüsü 30 santimetreden 20 santimetreye iniyor. Hiç kar eklenmediğini ve örtüden su ya da kar kaybolmadığını biliyorsun. Eridiğinde elde edeceğin su da azalır mı?",
    "answer": "Aynı alan üzerindeki karın toplam kütlesi korunur. Kar sıkışınca ortalama yoğunluğu bir buçuk katına çıkar. Daha ince örtünün su eşdeğeri yine aynıdır."
  },
  "title": "Kar Örtüsünün Su Eşdeğeri",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kar cetveli iki yerde de 20 cm gösteriyor. İki örneği erit ve eşit kalınlıktaki karların nasıl üç kat farklı miktarda su verebildiğini gör.",
  "hook": "Karda yürürken bir adımda bileğine kadar gömülüyor, bir sonrakinde çok az batıyorsun. İki yerde de kar 20 cm kalınlığında. Birer metrekarelik örtüyü ayrı kaplarda eritirsen su seviyeleri de eşit çıkar mı?",
  "bigIdea": "Aynı hacimde daha yoğun karın kütlesi daha büyüktür. Kar eridiğinde suyu aynı alana yayarak ölçtüğün kalınlığa su eşdeğeri denir. Bu ölçü hem kar kalınlığına hem de ortalama yoğunluğa bağlıdır.",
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
    }
  ],
  "lab": {
    "intro": "<a href='#karsilastirma'>Kar örtüsünün kalınlığını ayarla</a>. Önce iki örnekteki yoğunluk farkını sabit tut. Sonra cetveli iki katına çıkardığında çıkan suyun nasıl değiştiğini araştır.",
    "experiments": [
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
    "title": "Cetvelin yanına bir terazi koy",
    "prompt": "Tabanı 0,5 m² olan bir kapta 30 cm kar var. Kabın darasını çıkarınca kar 30 kg geliyor. Yoğunluğu ve su eşdeğerini bul.",
    "steps": [
      "Kalınlığı metreye çevir. Kar hacmi 0,5 × 0,30 = 0,15 m³ olur.",
      "30 kg kütleyi 0,15 m³ hacme böldüğünde 200 kg/m³ bulursun.",
      "300 mm × 200 / 1.000 = 60 mm. Bu taban alanında 60 × 0,5 = 30 litre su eder."
    ],
    "result": "30 litre su yaklaşık 30 kg gelir. Böylece erimeden önce tarttığın kütleyi ikinci bir yoldan doğruladın."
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
      "question": "20 cm kar kaç milimetre kalınlığındadır?",
      "options": [
        "2 mm",
        "20 mm",
        "200 mm"
      ],
      "answer": 2,
      "explanation": "Her santimetrede on milimetre bulunduğundan 20’yi 10 ile çarparız."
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
  }
};
