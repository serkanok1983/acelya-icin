window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["akiferde-ozgul-verim"] = {
  "slug": "akiferde-ozgul-verim",
  "title": "Akiferde Özgül Verim",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki akiferde de su seviyesi bir metre indi. Aynı hacimdeki zeminden farklı miktarda suyun süzülmesini yirmi eş pay üzerinden incele.",
  "hook": "Bir havuzda su bir metre alçalınca yüzey alanından ne kadar su eksildiğini hesaplayabilirsin. Peki havuz ağzına kadar çakılla doluysa aynı hesap işe yarar mı? Çakılların arasına yakından bak.",
  "predict": "İki kesitte de su seviyesi aynı miktarda düşerse her birinden kaç metreküp su ayrılır? İki miktarın oranını nereden okuyabilirsin?",
  "transfer": {
    "prompt": "Bir serbest akiferin 200 m²’lik kesiminde su tablası 50 cm düştü. Özgül verim 0,15 ise yerçekimiyle ne kadar su ayrılır?",
    "answer": "Su tablasının geçtiği zemin hacmi 200 × 0,5 = 100 m³ olur. Bunun yüzde 15’i, yani 15 m³ su süzülür. Hacmin geri kalanında katı tanelerle gözeneklerde tutulan su bulunur."
  },
  "bigIdea": "Su tablası inerken geride taneler ve gözeneklere tutunmuş su kalır. Özgül verim, yerçekimiyle ayrılan su hacminin etkilenen zemin hacmine oranıdır.",
  "story": [
    "Yan yana iki saydam kutu düşün. Birini ince, ötekini daha iri taneli bir malzemeyle doldurmuşsun. İkisinin de bütün gözenekleri suyla dolu. Alttan suyu yavaşça boşaltıp her iki kutuda da su seviyesini aynı miktarda düşürüyorsun. Çıkan suyu ayrı kaplara toplasan kapların aynı seviyeye kadar dolmasını bekler miydin?",
    "Kutuya yandan baktığında önce katı taneleri fark edersin. Bunların kapladığı yerde zaten su yoktu. Bir de taneciklerin yüzeyine tutunan ve küçük boşluklarda kalan su var. Tanelerin arasındaki boşlukları tek tek ölçsen bile bunlardan ne kadar suyun serbestçe ayrılacağını bulmak için bir bilgiye daha ihtiyacın var.",
    "Şimdi kutuları bir arazi kesitine büyüt. İki serbest akiferin de yatay alanı 1.000 m². Aynı düşüş için iki farklı özgül verimi sınayacağız. Örnek değerleri 0,10 ve 0,25 olarak verdik. Ekrandaki tanelerin sayısına bakarak bu değerleri hesaplamaya çalışma. Ölçü cetvelin alttaki yirmi kutu."
  ],
  "core": [
    {
      "heading": "Önce zeminin hacmini bul",
      "body": "Serbest bir akiferde doygun bölgenin üst sınırını su tablası olarak izliyoruz. Bu sınır yatayda 1.000 m² boyunca eşit biçimde yarım metre inerken iki konum arasında 500 m³ zemin kalır. Bu sayıdan suya geçmek için bir adım daha gerekiyor.",
      "formula": "Etkilenen zemin hacmi = yatay alan × seviye düşüşü"
    },
    {
      "heading": "Süzülebilen suyun payı",
      "body": "Özgül verimi 0,10 olan kesitte her 1 m³ doygun zeminden yerçekimiyle yaklaşık 0,10 m³ su ayrılabilir. Etkilenen katmanı yirmi eş hacme böldüğünü düşün. İki pay kadar su, toplamın onda biridir. Beş pay ise dörtte birini temsil eder.",
      "formula": "Ayrılan su hacmi = zemin hacmi × özgül verim"
    },
    {
      "heading": "Neyi ölçmedik?",
      "body": "Yirmi payın ikisi kadar su çıktığında geri kalan on sekiz payın tümünü kayaya ayıramazsın. Bir kısmında hâlâ su bulunur. Gözeneklilik toplam boşlukların payını ölçer. Ne kadar suyun tutulduğunu bilmiyorsan yalnız özgül verimden gözenekliliği bulamazsın."
    }
  ],
  "lab": {
    "intro": "<a href='#karsilastirma'>Su tablasını indir</a>. Önce etkilenmiş zemin hacmini hesapla. Her iki zeminde bu hacmin ne kadarına karşılık gelen suyun ayrıldığını karşılaştır.",
    "experiments": [
      {
        "title": "En küçük adımı büyüt",
        "predict": "Çeyrek metrelik düşüşte sağdaki kesitten 250 m³ su ayrılabilir mi?",
        "do": "Sürgüyü 0,25 m’ye getir. Önce 1.000 m² ile 0,25 m’yi çarp. Ardından iki su miktarına bak.",
        "observe": "Etkilenen zemin 250 m³. Solda 25 m³, sağda 62,5 m³ su ayrılıyor.",
        "explain": "250 m³ katı taneleri de içeren zemin hacmi. Sağdaki örneğin özgül verimi dörtte bir olduğu için bunun dörtte biri kadar su çıkıyor.",
        "id": "deney-degismeyen-su-tablasi"
      },
      {
        "title": "Yirmi eş payı ölçeklendir",
        "predict": "Bir metrelik düşüşte her pay kaç metreküplük hacmi temsil eder?",
        "do": "1 m’yi seç. 1.000 m³ zemini yirmiye böl. Sonuçları çizimdeki iki ve beş payla karşılaştır.",
        "observe": "Her pay 50 m³. İki pay 100 m³, beş pay 250 m³ suya karşılık geliyor.",
        "explain": "İki kesitte de aynı alanı ve aynı seviye değişimini kullandın. Aradaki 150 m³ fark, üç paya eşit.",
        "id": "deney-bir-metrelik-dusum"
      },
      {
        "title": "Düşüş iki katına çıkarsa",
        "predict": "Seviye düşüşü 1 m’den 2 m’ye çıktığında su miktarlarının oranı da iki katına çıkar mı?",
        "do": "1 m ve 2 m ayarlarında sağdaki su miktarını soldakine böl. Her iki sonucu not et.",
        "observe": "1 m’de 250 / 100, 2 m’de 500 / 200 elde edersin. İki bölüm de 2,5 eder.",
        "explain": "Aynı çarpan iki su hacmini de büyütüyor. Oranı hesaplarken ortak alan ve ortak düşüş sadeleşiyor.",
        "id": "deney-iki-farkli-depolama-egimi"
      }
    ]
  },
  "wow": [
    {
      "title": "Çeyrek metre, yarım metreküp",
      "body": "0,25 m ayarında sağda 62,5 m³ görürsün. Virgülden sonraki yarım metreküp, 500 litre suya denk gelir."
    },
    {
      "title": "Sıfırda oran arama",
      "body": "Seviye düşüşü sıfırken iki sonuç da sıfırdır. Bu iki sonucu birbirine bölerek 2,5 oranını bulamazsın. Oranı sınamak için sıfırdan büyük bir düşüş seç."
    },
    {
      "title": "Aynı su, farklı seviye",
      "body": "1.000 m² alanda 100 m³ su ayrılması için 0,10 verimli zeminde 1 m düşüş gerekir. Verim 0,25 olursa 0,4 m düşüş aynı hacmi verir."
    }
  ],
  "worked": {
    "title": "Kayıp verimi bul",
    "prompt": "Yatay alanı 600 m² olan bir serbest akifer örneğinde su seviyesi eşit biçimde 0,5 m indi. Ayrılan su 45 m³ ise bu kesitin özgül verimi nedir?",
    "steps": [
      "İki seviye arasındaki zemin hacmi 600 × 0,5 = 300 m³ olur.",
      "Ayrılan 45 m³ suyu 300 m³ zemin hacmine böl. Oran 0,15 çıkar.",
      "Bu oranı yirmilik cetvele taşı. 20 × 0,15 = 3 pay renklenmeli."
    ],
    "result": "Özgül verim 0,15 olur. Her biri 15 m³’lük üç pay, toplam 45 m³ suyu geri verir."
  },
  "misconceptions": [
    {
      "myth": "Özgül verim tüm boşlukların hacim oranına eşittir.",
      "truth": "Gözeneklerde kalan su, boşluk oranı ile boşalabilir su oranının farklı olmasına yol açar."
    },
    {
      "myth": "Ölçülen düşüm tek başına çekilen su miktarını verir.",
      "truth": "Depolama değişimini hesaplamak için etkilenmiş alan ve malzemenin özgül verimi de gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Özgül verim",
      "definition": "Yerçekimiyle boşalabilen suyun zemin hacmine oranı."
    },
    {
      "term": "Gözeneklilik",
      "definition": "Toplam boşluk hacminin zemin hacmine bölümü."
    },
    {
      "term": "Su tablası",
      "definition": "Serbest akiferin üstünde basıncın atmosfer basıncına ulaştığı yüzey."
    },
    {
      "term": "Tutulan su",
      "definition": "Drenajdan sonra yüzey kuvvetleriyle gözeneklerde kalabilen su."
    },
    {
      "term": "Serbest akifer",
      "definition": "Üst sınırı basınç altında kapatılmamış bir su tablasıyla belirlenen akifer."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir kuyudaki ölçüm tüm arazinin ortalamasını ne ölçüde temsil ediyor? Düşüş bir uçta 0,25 m, öteki uçta 1 m olursa alanı parçalara böl. İki bölgedeki değişimi kendi alanlarıyla çarpıp topla. Çıkan sonucu yalnız ilk kuyuya dayanan hesapla karşılaştır."
    ],
    "topics": [
      "Özgül verim",
      "Su tablası",
      "Serbest akifer"
    ]
  },
  "quiz": [
    {
      "question": "1.000 m² alanda yarım metre düşüş ne kadar zemini etkiler?",
      "options": [
        "50 m³",
        "500 m³",
        "1.000 m³"
      ],
      "answer": 1,
      "explanation": "1.000 × 0,5 = 500 m³. Süzülen miktarı bulmak için bu hacmi özgül verimle çarpmak gerekir."
    },
    {
      "question": "Yirmi eş payın beşi kadar su veren zeminin özgül verimi nedir?",
      "options": [
        "0,05",
        "0,20",
        "0,25"
      ],
      "answer": 2,
      "explanation": "Beş payı yirmiye böl. 5 / 20 = 0,25, yani toplam hacmin dörtte biri."
    },
    {
      "question": "Özgül verimi 0,10 olan bir zeminin geri kalan hacmi için ne biliyorsun?",
      "options": [
        "Taneler ve tutulmuş su bulunabilir",
        "Tamamı boşluktur",
        "Tamamı sudur"
      ],
      "answer": 0,
      "explanation": "Özgül verim süzülen suyun payını verir. Kalan hacimdeki katı ve su paylarını ayrı ayrı belirlemez."
    }
  ],
  "next": [
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Suyun ne kadarının süzüldüğünü buldun. Bu miktarın ne kadar sürede geçtiğini de ölçersen debiyi hesaplayabilirsin."
    },
    {
      "href": "basinc.html",
      "title": "Basınç",
      "why": "Bir su sütununun yüksekliği ile tabandaki basınç arasındaki ilişkiyi araştır."
    }
  ],
  "sources": [
    {
      "title": "The Groundwater Project · Depolama parametreleri",
      "url": "https://books.gw-project.org/basic-hydrogeology-an-introduction-to-the-fundamentals-of-groundwater-science/chapter/storage-parameters/",
      "note": "Serbest ve basınçlı akiferlerde suyun depolanma biçimlerini karşılaştırır."
    },
    {
      "title": "USGS · Yeraltı suyu akışı",
      "url": "https://www.usgs.gov/water-science-school/science/groundwater-flow-and-water-cycle",
      "note": "Yeraltındaki akış, sızma ve yüzey suyuyla bağlantıyı açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "1 m": {
      "at": 500,
      "question": "Su tablası yarım metre indiğinde 500 m³’lük kesitten iki tarafta kaç metreküp su ayrıldı?",
      "description": "İki sınırın arası 0,5 m. Sayaçlar solda 50, sağda 125 m³ gösteriyor."
    },
    "0,5 m": {
      "at": 500,
      "question": "Düşüş şu an çeyrek metre. Sağdaki 62,5 m³ su yirmi eş payın kaçına denk geliyor?",
      "description": "Etkilenen hacim 250 m³. Solda 25 m³, sağda 62,5 m³ görünüyor."
    }
  }
};
