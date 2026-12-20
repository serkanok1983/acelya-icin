window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["meydanda-golgeli-oturma"] = {
  "predict": "Gölge 11.00’den 13.00’e kadar sürüyor. Seçtiğin grupta sayaç hangi saatlerde işleyecek ve kaç koltuk-saatte duracak?",
  "transfer": {
    "prompt": "Önce altı kişi bir saat, sonra dört kişi yarım saat gölgede oturdu. Tek bir doluluk sayısıyla hesap yapabilir misin?",
    "answer": "İki aralığı ayırırım. İlk bölüm 6, ikinci bölüm 2 koltuk-saat getirir. Toplam 8 koltuk-saat eder."
  },
  "slug": "meydanda-golgeli-oturma",
  "title": "Meydanda Gölge ve Koltuk-Saat",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Gölge geldiğinde bankta hâlâ biri var mı? İki saatlik oturmayı öğlene doğru kaydır. Turkuaz şeridi en uzun hâline getir.",
  "hook": "Gölge geldiğinde bankta hâlâ biri var mı? Bir meydanda bank iki saat gölgede kalıyor. Ziyaretçiler de iki saat oturuyor. Bu iki bilgiyle ne kadar gölgeden yararlandıklarını hesaplayabilir misin?",
  "bigIdea": "Yalnızca gölge ile kullanımın kesiştiği süreyi say. Doluluk değişmiyorsa bu süreyi dolu koltuk sayısıyla çarparak koltuk-saat bulursun.",
  "story": [
    "Meydanı gözlemleyen iki kişi ayrı kayıt tutuyor. Birinin çizelgesinde gölge 11.00’de başlıyor, 13.00’te bitiyor. Diğeri on koltuğun sabah 10.00’dan öğlene kadar dolu kaldığını yazmış. Tek bir çizelgeye bakarak insanların gölgede ne kadar oturduğunu söyleyebilir misin?",
    "İki çizelgeyi üst üste koy. İlk saatte insanlar güneşte. Sonraki saatte on kişi de gölgede. Öğlen kalkıp gidiyorlar, gölge bir saat daha boş koltukların üstünde kalıyor. İnsanların saatini bir saat ileri kaydırırsan gölgenin süresi hiç değişmeden gölgeli kullanım iki katına çıkar."
  ],
  "core": [
    {
      "heading": "Ortak süreyi bul",
      "body": "Gölge ve kullanım aralıklarından hangisi daha geç başlıyorsa sayacı o an çalıştır. İkisinden biri biter bitmez durdur. İkinci aralık birincinin bittiği anda başlıyorsa ortak süre sıfırdır.",
      "formula": "Ortak süre = en büyük(0, erken bitiş − geç başlangıç)"
    },
    {
      "heading": "Yarım saat nasıl beş olur?",
      "body": "On kişi yarım saat boyunca gölgede oturursa her biri yarım koltuk-saat katkı yapar. Toplam beş koltuk-saat elde edersin. Bu, beş kişinin birer saat gölgede oturmasıyla aynı miktardır.",
      "formula": "Gölgeli kullanım = dolu ve gölgeli koltuk sayısı × saat"
    },
    {
      "heading": "Gölge yer değiştirirken",
      "body": "Gerçek bir meydanda ağacın gölgesi tek tek koltukların üzerinden geçer. Sayı değiştiğinde yeni bir satır aç. İlk yarım saatte sekiz, sonrasında dört koltuk gölgede kullanılmışsa iki ayrı çarpım gerekir.",
      "formula": "8 × 0,5 + 4 × 0,5 = 6 koltuk-saat"
    },
    {
      "heading": "Tek bir anın süresi",
      "body": "Bir grubun son kalktığı an yeni gölgenin ilk anıyla çakışabilir. İki aralık takvimde aynı noktaya değer ama ortak bir uzunlukları yoktur. Bu buluşmanın toplam süreye katkısı sıfırdır.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Bir saat uzayan pazar</strong>",
        "On koltuk 10.00’dan 13.00’e kadar dolu. Gölge 11.30’da başlayıp iki saat sürüyor. Oturulan sürenin ne kadarı gölgede geçer?",
        "Gölge 13.30’a kadar sürer. İnsanlar 13.00’te kalktığı için ortak aralık 11.30–13.00 olur.",
        "On koltuğun her biri 1,5 saat gölgede kullanıldı. Toplam 10 × 1,5 = 15 koltuk-saat.",
        "Toplam kullanım 10 × 3 = 30 koltuk-saat. Gölgeli pay 15 / 30 = 0,5.",
        "Kullanımın yarısı gölgede geçer. Gölgenin son yarım saatinde ise meydanda kimse kalmamıştır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#ayni-saat\">Gölgeyle buluşma</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Gölgeyle buluşma",
        "id": "deney-ayni-saat",
        "predict": "Aynı süre kullanılan iki meydanda gölgede geçirilen toplam süre neden farklı olabilir?",
        "do": "İki saatlik oturmayı öğlene doğru kaydır. Turkuaz şeridi en uzun hâline getir.",
        "observe": "Saat 11’de başlayan kullanım iki saat boyunca gölgeyle çakışır. 13’te başlayan kullanımın ortak süresi sıfırdır.",
        "explain": "Sürgüde 0,25 saat 15 dakikadır. Dolu koltuk sayısı seçtiğin iki saat boyunca sabit kabul edilir."
      },
      {
        "title": "Sabah gölgesinin ilk saati",
        "predict": "Sabah dokuzda gelen gölgenin ne kadarı kullanılabilir?",
        "do": "Başlangıcı 09.00’a al. Gölgenin hangi saatte kalktığını bul.",
        "observe": "Gölge 11.00’de ayrılıyor. Sabah grubu 10.00 ile 11.00 arasında 10 koltuk-saat kazanıyor.",
        "explain": "Gölgenin ilk saati boyunca on koltuk da boş kalıyor.",
        "id": "deney-sabah-golgesinin-ilk-saati"
      },
      {
        "title": "Öğle sınırında çakışma",
        "predict": "Öğlen gelen gölge sabah grubunu yakalar mı?",
        "do": "Gölgeyi 12.00’de başlat. Her iki satırda da ortak saatleri izle.",
        "observe": "Sabah grubu tam o anda ayrılıyor. 13.00 ile 14.00 arasında öğleden sonra grubu 10 koltuk-saat kazanıyor.",
        "explain": "Sabah grubunun bitişiyle gölgenin başlangıcı yalnızca bir anda buluşur. Saat hesabına girecek uzunlukta bir aralık oluşmaz.",
        "id": "deney-ogle-sinirinda-cakisma"
      },
      {
        "title": "Kullanımdan sonra gelen gölge",
        "predict": "Öğleden sonra grubunun son saatini gölgede geçirmesi için başlangıcı en geç kaça almalısın?",
        "do": "Önce 15.00’i seç. Ardından başlangıcı bir saat erkene çek.",
        "observe": "15.00’te iki toplam da sıfır. 14.00’te ikinci satırda 10 koltuk-saat beliriyor.",
        "explain": "Grup 15.00’te ayrıldığı için 14.00’te başlayan gölgenin yalnız ilk saati kullanılır.",
        "id": "deney-kullanimdan-sonra-gelen-golge"
      }
    ]
  },
  "wow": [
    {
      "title": "Sıfırın iki nedeni",
      "body": "Boş koltukların üzerinde gölge olabilir. Dolu koltuklar güneşte de kalabilir. İki durumda da gölgeli kullanım sayacı durur."
    },
    {
      "title": "Tam örtüşme",
      "body": "Gölgeyi 10.00’da başlatırsan sabah grubu, 13.00’te başlatırsan öğleden sonra grubu 20 koltuk-saatin tamamını kullanır."
    },
    {
      "title": "Aynı toplam, farklı meydan",
      "body": "On kişi birer saat, beş kişi ikişer saat oturmuş olabilir. Toplamdan tek başına kaç kişinin yararlandığını çıkaramazsın."
    }
  ],
  "worked": {
    "title": "Yarım saatlik karşılaşma",
    "prompt": "Gölge 11.00–13.00 arasında. On kişi 12.30’da gelip iki saat oturdu. Toplam kaç koltuk-saat gölge aldılar?",
    "steps": [
      "İki başlangıçtan geç olanı 12.30.",
      "İki bitişten erken olanı 13.00. Ortak süre yarım saattir.",
      "10 koltuğu 0,5 saatle çarparız."
    ],
    "result": "Toplam 5 koltuk-saat. Kişi başına ise yarım saat düşer."
  },
  "misconceptions": [
    {
      "myth": "İki saat gölge her zaman yirmi koltuk-saat verir.",
      "truth": "Bu değer ancak on yerin tamamı aynı iki saat boyunca kullanılırsa elde edilir."
    },
    {
      "myth": "Bitiş anına dokunmak bir saatlik çakışmadır.",
      "truth": "Tek bir ortak anın süre uzunluğu sıfırdır."
    }
  ],
  "glossary": [
    {
      "term": "Koltuk-saat",
      "definition": "Bir oturma yerinin bir saat kullanılmasıyla oluşan miktar."
    },
    {
      "term": "Zaman çakışması",
      "definition": "İki etkinliğin birlikte sürdüğü ortak süre."
    },
    {
      "term": "Kullanım aralığı",
      "definition": "Oturma yerlerinin dolu kabul edildiği zaman dilimi."
    },
    {
      "term": "Gölge aralığı",
      "definition": "Oturma yüzeyinin gölgede kaldığı zaman dilimi."
    },
    {
      "term": "Doluluk",
      "definition": "Belirli bir anda kullanılan oturma yerlerinin payı."
    }
  ],
  "bridge": {
    "heading": "Bir ağacın altına kaç bank sığar?",
    "body": [
      "Her on dakikada bir aynı anda hem gölgede hem dolu olan yerleri say. Tek bir öğle fotoğrafıyla bu kayıtlar arasından hangisi gün boyu kullanımı daha iyi tahmin eder? Neden?"
    ],
    "topics": [
      "Koltuk-saat",
      "Kullanım aralığı",
      "Doluluk"
    ]
  },
  "quiz": [
    {
      "question": "Beş kişi gölgede 12 dakika oturdu. Toplam katkı nedir?",
      "options": [
        "5 koltuk-saat",
        "1 koltuk-saat",
        "12 koltuk-saat"
      ],
      "answer": 1,
      "explanation": "Beş kişi için 60 koltuk-dakika birikir. Altmış dakika bir saattir."
    },
    {
      "question": "Gölge 11.00–13.00, kullanım 13.00–15.00. Ortak süre ne kadar?",
      "options": [
        "0 saat",
        "1 saat",
        "2 saat"
      ],
      "answer": 0,
      "explanation": "13.00 yalnızca ortak sınırdır. İki aralık birlikte sürmüyor."
    },
    {
      "question": "10 koltuk-saat bilgisi tek başına hangisini söyler?",
      "options": [
        "Ziyaretçi sayısını",
        "Gölgenin başlama saatini",
        "Toplam gölgeli oturma miktarını"
      ],
      "answer": 2,
      "explanation": "Kişi sayısıyla kişi başına düşen süreyi ayırmak için ek kayıt gerekir."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın koltuk-saat kavramıyla ilişkilendir."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı",
      "why": "Mimarlık Tarihi ve Yapı dersindeki örneği bu çalışmada kullandığın koltuk-saat kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bakanlığı · Pasif güneş tasarımı",
      "url": "https://www.energy.gov/sites/prod/files/guide_to_passive_solar_home_design.pdf",
      "note": "Güneşin geliş açısı, gölgeleme ve yapıdaki ısıl depolamanın birlikte düşünülmesini sağlar."
    },
    {
      "title": "Global Designing Cities Initiative · Yaya araç kutusu",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-toolbox/",
      "note": "Kesintisiz geçiş, kaldırım, kavşak ve bekleme alanlarının birlikte değerlendirilmesini önerir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sabah 10–12": {
      "at": 300,
      "question": "Saat 11.30’da on koltuk da dolu. Neden sayaçta henüz yalnız beş koltuk-saat var?",
      "description": "Gölgeli kullanım 11.00’de başladı. 11.30’da on kişinin her biri yarım saat gölgede kaldı."
    },
    "Öğleden sonra 13–15": {
      "at": 300,
      "question": "11.30’da gölge yerindeyken sayaç neden sıfırda? İki şeridin birbirine değdiği anda ne olacak?",
      "description": "Saat 11.30. Koltuklar gölgede ve boş. Oturma aralığı gölgenin bittiği 13.00’te başlıyor."
    }
  },
  "reading": {
    "question": "Gölge geldiğinde bankta hâlâ biri var mı?",
    "intro": "Bir meydanda bank iki saat gölgede kalıyor. Ziyaretçiler de iki saat oturuyor. Bu iki bilgiyle ne kadar gölgeden yararlandıklarını hesaplayabilir misin?",
    "lens": "İki şeridin aynı anda dolu olduğu ilk ve son noktayı bul. Sayaç hangi anda duruyor?",
    "practice": "Takvimleri çakıştır",
    "takeaway": "Yalnızca gölge ile kullanımın kesiştiği süreyi say. Doluluk değişmiyorsa bu süreyi dolu koltuk sayısıyla çarparak koltuk-saat bulursun."
  }
};
