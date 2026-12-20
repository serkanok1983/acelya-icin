window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sayisal-gostergenin-kuantalama-araligi"] = {
  "slug": "sayisal-gostergenin-kuantalama-araligi",
  "title": "Sayısal Göstergenin Son Basamağı",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir ölçü aleti neden bir anda bir milimetre sıçrar? Adımı 1 mm seç. Uzunluğu 10,49’dan 10,50’ye getir. Sonra adımı 0,2 mm yap.",
  "moments": {
    "0,5 birim": {
      "at": 500,
      "question": "İmleç şeridin tam ortasında. Bir sonraki okumaya geçmek için kalınlığın ne kadar artması gerekiyor?",
      "description": "Gerçek kalınlık 10,5 mm. Gösterge 10,5 mm, şeridin ortası imleçle çakışıyor."
    },
    "0,2 birim": {
      "at": 500,
      "question": "10,5 mm iki olası okumanın tam ortasında. Neden ekranda 10,6 yazıyor?",
      "description": "Gerçek kalınlık 10,5 mm. İmleç şeridin dolu sol ucunda ve ekran 10,6 mm gösteriyor."
    }
  },
  "hook": "Bir ölçü aleti neden bir anda bir milimetre sıçrar? İnce bir kâğıt şeridini kat kat ekliyorsun. Uzun süre aynı değeri okudun. Son kâğıdı koyunca ekran değişti. Yığının birden kalınlaşması dışında hangi açıklama var?",
  "predict": "İmleç kalınlık arttıkça ilerliyor. İşaretli şeridin iki ucunda gösterge ne yapacak ve aynı sayıyı ne kadar geniş bir aralıkta okuyacaksın?",
  "transfer": {
    "prompt": "Adım 0,2 mm iken ekranda 10 mm yazıyorsa gerçek uzunluk 10,1 mm olabilir mi?",
    "answer": "Bu yuvarlama kuralıyla olamaz. 9,9 mm’den başlayan aralığın sağ ucu 10,1 mm’dir. Tam orada gösterge 10,2 mm’ye geçer."
  },
  "bigIdea": "Kuantalama, sürekli değerlerin bir aralığını tek bir sayıyla gösterir. En yakın adıma yuvarlayan ideal göstergede yalnız yuvarlamadan doğan hata en fazla yarım adımdır.",
  "story": [
    "Cetvele eşit aralıklarla işaret koyduğunu düşün. Her işaretin iki komşusuna olan uzaklığı aynı. Araya düşen her kalınlığı en yakın çizgiye yazdığında iki çizginin tam ortası bir karar noktasına dönüşür. İnce bir değişiklik bazen sayıyı hiç değiştirmez, bazen de ekranda tam bir adımlık sıçrama yaratır.",
    "Şimdi aynı dört mastarı önce hassas, sonra daha kaba bir ayarla oku. Bu modelde mastarlar aynı kalır. Yeni ayarda iki parçanın aynı sayıya düşmesi, parçaların birden eşit kalınlığa gelmesinden kaynaklanamaz. Değişen, göstergeye hangi değerleri birlikte yazdırdığındır."
  ],
  "core": [
    {
      "heading": "Komşuların ortasını bul",
      "body": "Ekrandaki ardışık değerler 10,4, 10,6 ve 10,8 mm olsun. İlk ikisinin ortası 10,5, son ikisinin ortası 10,7 mm’dir. Örnekte tam ortada üst değeri seçiyoruz. Bu yüzden 10,5 mm, 10,6 olarak görünürken 10,7 mm artık 10,8 olarak görünür.",
      "formula": "10,5 ≤ x &lt; 10,7"
    },
    {
      "heading": "Hata sınırını oku",
      "body": "Gösterilen sayı aralığın merkezindedir. En uzak gerçek değer merkeze yarım adım kadar uzakta olabilir. Bir adımın tamamını hata sınırı almak, aralığın bir ucundan öbürüne kadar olan mesafeyi merkezden ölçülmüş gibi kullanmak olur.",
      "formula": "|gösterge − x| ≤ Δ/2"
    },
    {
      "heading": "Bir varsayım daha ekle",
      "body": "Yalnız yuvarlamadan gelen hatanın −Δ/2 ile +Δ/2 arasında düzgün dağıldığını varsayalım. Bu dağılımın varyansı Δ²/12, standart sapması Δ/√12 olur. Standart belirsizlik için ikinci değeri kullanırız. Bir ölçümde oluşabilecek en büyük hata daha büyüktür.",
      "formula": "Δ = 0,2 mm için u ≈ 0,0577 mm",
      "formulaNote": "Çözünürlük, sıfır kayması veya kalibrasyon hatası gibi öteki belirsizlik kaynaklarını tek başına açıklamaz."
    },
    {
      "heading": "Eşit uzaklıktaki iki sayı",
      "body": "Gösterge 10 ve 11 yazabiliyor. Tam 10,5’te hangisini seçmeli? Burada eşit uzaklıkta üst değeri seçiyoruz. Bu yüzden aynı okumanın aralığına sol sınır giriyor, sağ sınır bir sonraki okumaya kalıyor. Aletin kendi kuralını bilmek bu noktada önemlidir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Bir sayıyı aralığa aç</strong>",
        "0,5 mm adımlı göstergede 10,5 mm okuyorsun. Kalınlık hangi aralıkta olabilir ve düzgün dağılım varsayımıyla standart belirsizlik ne çıkar?",
        "Komşular 10 ve 11 mm. Orta noktaları bul. Alt eşik 10,25, üst eşik 10,75 mm.",
        "Üst değere yuvarlama kuralı gereği alt eşiği dâhil et, üst eşiği sonraki okumaya bırak.",
        "Yarım adım 0,25 mm. Standart belirsizlik için 0,5’i √12’ye böl.",
        "10,25 ≤ x &lt; 10,75 mm. Yalnızca yuvarlamadan gelen standart belirsizlik yaklaşık 0,1443 mm."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#ekran-esigi\">Ekranın sıçradığı yeri bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Ekranın sıçradığı yeri bul",
        "id": "deney-ekran-esigi",
        "predict": "Gerçek uzunluk 10,50 mm olduğunda 0,2 mm ve 1 mm adımlı göstergeler ne yazar?",
        "do": "Adımı 1 mm seç. Uzunluğu 10,49’dan 10,50’ye getir. Sonra adımı 0,2 mm yap.",
        "observe": "Aynı 10,50 mm değeri ilkinde 11, daha küçük adımda 10,6 görünür.",
        "explain": "Alt uç dolu, üst uç boş daireyle işaretli. Sarı çizgi gerçek uzunluğu, alttaki fark ekran eksi gerçek uzunluğu gösterir."
      },
      {
        "id": "deney-ince-adim",
        "title": "Yüzde bir milimetre",
        "predict": "0,01 mm adımda hangi kalınlıklar değişmeden gösterilebilir?",
        "do": "En ince adımı seç. Dört satırdaki gerçek değerleri göstergedeki karşılıklarıyla eşleştir.",
        "observe": "Dört değer de adımın tam katıdır. Bu örneklerde yuvarlama hatası sıfırdır.",
        "explain": "Bu gözlem, tanımadığın bir parçanın da aynı hassasiyetle ölçüleceğini göstermez. Onun değeri iki çizgi arasına düşebilir."
      },
      {
        "id": "deney-ayni-gostergeye-dusen-mastarlar",
        "title": "İki parça aynı okumada",
        "predict": "0,2 mm adımda 10,37 ve 10,48 mm’lik parçalar aynı sayıya mı yuvarlanır?",
        "do": "Adımı 0,2 mm yap. İlk iki ve son iki okumayı ayrı ayrı karşılaştır.",
        "observe": "İlk iki gösterge 10,2 mm, son ikisi 10,4 mm olur.",
        "explain": "10,4’e düşen aralık 10,3’te başlar ve 10,5’ten hemen önce biter. 10,37 ile 10,48 bu sınırların arasındadır."
      },
      {
        "id": "deney-kaba-adim-ve-bilgi-kaybi",
        "title": "Dört değer tek sayıda",
        "predict": "1 mm adımda kaç ayrı okuma kalır ve hata sınırı ne olur?",
        "do": "En kaba ayarı seç. 10,48’in 10’a ve 11’e uzaklıklarını karşılaştır.",
        "observe": "Dördü de 10 mm görünür. En büyük gerçek kalınlık bile 10,5 mm eşiğini geçmez.",
        "explain": "Yarım adım 0,5 mm’dir. Düzgün dağılım varsayımında standart belirsizlik ise yaklaşık 0,2887 mm çıkar."
      }
    ]
  },
  "wow": [
    {
      "title": "Sıçrama anı",
      "body": "0,5 mm adımda 10,749 ile 10,750 mm arasında yalnızca 0,001 mm var. Yine de gösterge 10,5’ten 11’e geçer."
    },
    {
      "title": "Aynı değere iki yol",
      "body": "10,37 mm yukarı, 10,48 mm aşağı yuvarlanarak aynı 10,4 mm değerine gelir. Aynı okuma hatanın yönünü bile söylemez."
    },
    {
      "title": "Son sıfır",
      "body": "Bir ekrana fazladan sıfır yazmak yeni eşik oluşturmaz. Gerçek çözünürlüğü sınamak için ekrandaki sayıyı değiştiren en küçük adımı araştır."
    }
  ],
  "worked": {
    "title": "Yüzde bir milimetrelik geçiş",
    "prompt": "Bir milimetrelik adımlarda 10,49 ile 10,50 mm nasıl görünür?",
    "steps": [
      "10,49’un 10’a uzaklığı 0,49 mm.",
      "11’e uzaklığı 0,51 mm. En yakın değer 10’dur.",
      "10,50 iki komşuya da yarım milimetre uzaktır."
    ],
    "result": "İkinci değer 11’e yuvarlanır. Uzunluk yalnızca 0,01 mm değişirken ekran bir adım sıçrar."
  },
  "misconceptions": [
    {
      "myth": "Gösterge aynıysa iki kalınlık da aynıdır.",
      "truth": "Adımın içindeki tüm değerler aynı sayıyla temsil edilebilir. İki kalınlığı ayırmak için daha ince çözünürlük gerekebilir."
    },
    {
      "myth": "Yarım adım her zaman standart belirsizliktir.",
      "truth": "Yarım adım en yakına yuvarlamadaki hata sınırıdır. Standart belirsizlik, seçilen olasılık dağılımının standart sapmasından elde edilir."
    }
  ],
  "glossary": [
    {
      "term": "Kuantalama",
      "definition": "Sürekli bir değerin sonlu aralıklarla ayrılmış gösterge değerlerinden birine atanması."
    },
    {
      "term": "Çözünürlük",
      "definition": "Bir göstergede algılanabilen en küçük değer değişimi."
    },
    {
      "term": "Düzgün dağılım",
      "definition": "Eşit genişlikteki alt aralıkların eşit olasılığa sahip olduğu dağılım."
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
      "Aynı mastarı hareketsiz tutup tekrar tekrar oku. Gösterge çizgiler arasında hiç geçiş yapmıyorsa okumaların ortalaması tek başına aralık içindeki gerçek konumu bulamaz. Tekrarlanabilirlikle çözünebilir en küçük değişimin ayrı değerlendirilmesi bu durumda önemlidir."
    ],
    "topics": [
      "Kuantalama",
      "Çözünürlük",
      "Düzgün dağılım"
    ]
  },
  "quiz": [
    {
      "question": "İdeal göstergede adım 0,5 mm ise yuvarlama hatasının en büyük mutlak değeri nedir?",
      "options": [
        "0,5 mm",
        "0,25 mm",
        "1 mm"
      ],
      "answer": 1,
      "explanation": "En uzak nokta iki komşunun tam ortasında, bir değerden yarım adım uzaktadır."
    },
    {
      "question": "Kuantalama bileşenini yarıya indirmek için ne yapılabilir?",
      "options": [
        "Aynı sabit ekranı iki kez okumak",
        "Bütün gösterimlere bir basamak sıfır eklemek",
        "Adımı yarıya indirmek"
      ],
      "answer": 2,
      "explanation": "Düzgün modelde standart belirsizlik adımla doğru orantılıdır."
    },
    {
      "question": "İki mastarın göstergede aynı çıkması neyi destekler?",
      "options": [
        "Aynı kuantalama aralığına düşmüş olabilirler",
        "Kalınlıkları atom ölçeğinde eşittir",
        "Gösterge mutlaka arızalıdır"
      ],
      "answer": 0,
      "explanation": "Bir gösterim, tek bir gerçek değerin yanında çevresindeki bir aralığı da temsil eder."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Çözünürlük dışındaki belirsizlik kaynaklarının nasıl toplandığını incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Ara adımlardaki yuvarlama farklarının sonuca taşınmasını izle."
    },
    {
      "href": "genlik-nicemleme.html",
      "title": "Genlik Nicemlemesi ve Hata",
      "why": "Bir ses örneğini sınırlı sayıda genlik düzeyiyle temsil et."
    }
  ],
  "sources": [
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/typeb.html",
      "title": "NIST · Type B evaluation",
      "note": "Çözünürlük veya bir sınırdan standart belirsizlik çıkarma koşullarını verir."
    },
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir ölçü aleti neden bir anda bir milimetre sıçrar?",
    "intro": "İnce bir kâğıt şeridini kat kat ekliyorsun. Uzun süre aynı değeri okudun. Son kâğıdı koyunca ekran değişti. Yığının birden kalınlaşması dışında hangi açıklama var?",
    "lens": "Sarı işaretin şeride girdiği ve çıktığı iki değeri oku. Tam eşikte hangi sayı ekrana geliyor?",
    "practice": "Bir okumanın iki ucunu belirle",
    "takeaway": "Kuantalama, sürekli değerlerin bir aralığını tek bir sayıyla gösterir. En yakın adıma yuvarlayan ideal göstergede yalnız yuvarlamadan doğan hata en fazla yarım adımdır."
  }
};
