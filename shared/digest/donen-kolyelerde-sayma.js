window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["donen-kolyelerde-sayma"] = {
  "slug": "donen-kolyelerde-sayma",
  "title": "Dönen İki Renkli Kolyeleri Saymak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kolye kaç adım sonra ilk hâline döner? Tekrarlı motifi seç. Birer adım dönüp kırmızı bağların kaybolduğu ilk iki konumu bul.",
  "hook": "Bir kolye kaç adım sonra ilk hâline döner? Boncuklar sırayla sarı ve yeşil. Bir adım çevirince bütün renkler yer değiştiriyor. İkinci adımda aynı görüntüyü elde ettin. Peki en üstteki sarı boncuk ilk tuttuğun boncuk mu?",
  "predict": "Beyaz noktalı boncuk hangi yuvaya gelecek? İki rengin sırayla dizildiği kolye bu dönüşte ilk görünüşünü koruyacak mı?",
  "transfer": {
    "prompt": "Sekiz boncuktan yalnız biri sarıysa kaç farklı başlangıç dizisi oluşur?",
    "answer": "Sarı boncuk sekiz ayrı yuvada görünebilir. Tam turdan önce aynı yuvaya dönmediği için sekiz dizinin hepsi farklıdır."
  },
  "bigIdea": "Döndürmeyle çakışan dizileri tek kolye sayarken her desenin kaç ayrı görünüş verdiğini hesaba katmalısın. Kısa bir motif daha az görünüş üretebilir.",
  "story": [
    "Bir kâğıda çember çiz, saat kadranındaki on iki, üç, altı ve dokuz konumlarına birer yuva aç. Üstteki yuvaya sarı, ötekilere turkuaz boncuk koy. Masanın öbür yanındaki arkadaşın sarıyı altta görüyor. İkiniz gördüğünüzü kâğıda geçirseniz iki ayrı çizim çıkar. Masada ise bir kolye var.",
    "Şimdi sarıların karşılıklı durduğu bir desen kur. Kolyeyi çeyrek tur çevir. Sarılar turkuazların yerine geldi. Bir çeyrek tur daha çevir. Sarılar yine üstte ve altta. Bu kez kâğıttaki işaretleri saklasan başlangıçtan farklı olduğunu anlayamazsın. Beyaz nokta, hangi boncuğu taşıdığını izleyebilmen için çizildi. Renk sayımına katılmıyor.",
    "Sarı boncuğun bir tane olduğu desende dört, iki sarının karşılıklı durduğu desende iki ayrı görünüş buldun. Tek renkli bir kolye ise her yönden aynı. O hâlde 16 boyamayı eşit büyüklükte gruplara ayıramayız. Her dönüşün hangi boyamaları yerinde bıraktığını sayarak başlayalım."
  ],
  "core": [
    {
      "heading": "Dönüş",
      "body": "Yuvalar masada sabit dursun. Dört boncuğu saat yönünde birer yer kaydır. İlk yuvadaki boncuk ikinciye, sonuncu da birinciye gelir. İki adımlık dönüşte her biri tam karşısındaki yuvaya gider."
    },
    {
      "heading": "Yörünge",
      "body": "Aynı dizilişi döndürerek elde ettiğin farklı görünüşler onun yörüngesidir. Tek sarılı örnekte sarı dört yerde de durabilir. Dört görünüşü de aynı kolyeye ait oldukları için bir grupta toplarsın."
    },
    {
      "heading": "Sabit diziliş",
      "body": "Tek bir dönüş seç ve bütün yuvaların dönüşten önceki rengiyle sonraki rengini karşılaştır. Her renk yerini koruyorsa diziliş o dönüşte sabittir. Hangi boncuğun oraya geldiği sonucu etkilemez."
    },
    {
      "heading": "Bir döngüye bir renk",
      "body": "n yuvalı kolyeyi her defasında r adım döndürerek aynı boncuğun uğradığı yerleri izle. Başladığın yere dönünce bir döngüyü tamamladın. Hiç uğramadığın bir yuva varsa oradan devam et. Döngü sayısı n ile r’nin en büyük ortak bölenidir.",
      "formula": "Sabit diziliş sayısı = 2<sup>EBOB(n, r)</sup>"
    },
    {
      "heading": "Çemberde başlangıç seçmek",
      "body": "Dış halkayı saat yönünde bir adım kaydırınca her boncuk bir sonraki yuvaya gider. Uyuşmayı konum konum say. Bir dönüşün deseni koruması için bütün renkler aynı anda eşleşmeli. Aynadaki görüntüyü bu sınamaya katmıyoruz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Dört yuvada altı kolye</strong>",
        "Yalnızca dönüşleri kullanarak çakışan boyamaları aynı kolye say. İki renkle dört yuvadan kaç kolye çıkar?",
        "Hiç çevirmediğinde her boncuğun rengi yerinde kalır. Dört yuvayı bağımsız boyadığın için 16 olasılık var.",
        "Bir adım bütün yuvaları bağlar. Üç adım da aynı döngüyü ters yönde izler. Her iki dönüşte yalnız iki tek renkli boyama sabittir.",
        "İki adımda karşılıklı yuvalar eşleşir. İki çifti birbirinden bağımsız boyarsın. 2 × 2 = 4 boyama yerini korur.",
        "Bir deseni dört ayrı yönden görebiliyorsan her görünüş yalnız sıfır adımda sabittir. İki yönden görebildiğin desense ikişer dönüşte sabittir. Tek renkli deseni dört dönüş de korur. Her kolyeyi toplamda dört kez saydın.",
        "(16 + 2 + 4 + 2) ÷ 4 = 6 farklı kolye bulursun. Bir adımlık dönüşteki iki sabit diziliş, toplam kolye sayısının yalnızca bir parçasıdır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kolye-izi\">Dönünce hangi boncuklar yer değiştirir?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Dönünce hangi boncuklar yer değiştirir?",
        "id": "deney-kolye-izi",
        "predict": "Altı yuvayı iki renkle boyarsan her kolyenin altı farklı görünüşü olur mu?",
        "do": "Tekrarlı motifi seç. Birer adım dönüp kırmızı bağların kaybolduğu ilk iki konumu bul.",
        "observe": "İkinci ve dördüncü adımlarda bütün renkler eşleşir. Altıncı adım başlangıcın tekrarıdır.",
        "explain": "Her kırmızı bağ aynı yuvadaki iki rengin farklı olduğunu gösterir. Boncuklara ayrı kimlik vermiyoruz."
      },
      {
        "title": "Kolye üzerindeki boncuk sayısı · 2",
        "predict": "İki boncuğun rengi farklıysa yer değiştirince görüntü korunur mu?",
        "do": "Boncuk sayısını 2 yap. Bir adım seç ve bu örneği sabitle.",
        "observe": "İki yuvada da A yazıyor. Renkleri eşitleyince iki sabit boyama kalır.",
        "explain": "Sıfır adımda dört, bir adımda iki boyama sabit. Dönüş başına ortalama üç olduğundan üç ayrı kolye yapabilirsin.",
        "id": "deney-kolye-uzerindeki-boncuk-sayisi-2"
      },
      {
        "title": "Kolye üzerindeki boncuk sayısı · 4",
        "predict": "Dört boncukta iki adım attığında hangi yuvalar aynı harfi taşıyacak?",
        "do": "Boncuk sayısını 4 yap. Bir adımı ikiye çıkar. A ve B yuvalarının yerlerini takip et.",
        "observe": "1 ile 3 aynı, 2 ile 4 aynı harfi alır. Alttaki iki adımlık dönüşün değeri 4 olur.",
        "explain": "İki harf aynı renge de boyanabilir. Dört boyamadan ikisi tek renkli, ikisi dönüşümlüdür.",
        "id": "deney-kolye-uzerindeki-boncuk-sayisi-4"
      },
      {
        "title": "Kolye üzerindeki boncuk sayısı · 8",
        "predict": "Sekiz boncukta iki adımı dörde çıkarınca kaç bağımsız renk seçebilirsin?",
        "do": "Boncuk sayısını 8 yap. Önce iki, sonra dört adımlık dönüşü seç.",
        "observe": "İki adımda iki harf, dört adımda dört harf var. Sabit boyama sayısı 4’ten 16’ya yükselir.",
        "explain": "İki adımlık dönüş birer yuva atlayarak dolaşır. Dört adımlık dönüşte ise birbirinin karşısındaki yuvalar çift olur.",
        "id": "deney-kolye-uzerindeki-boncuk-sayisi-8"
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı boncuk mu, aynı renk mi?",
      "body": "Boncuğa koyduğun beyaz nokta bir yolculuk kaydıdır. Yarım turda yerini değiştirir. Sarılar karşılıklıysa bütün yuvaların rengi yine aynı kalır."
    },
    {
      "title": "Hiç çevirmemek de bir işlem",
      "body": "Sıfır adımlık dönüşte her boncuk kendi yuvasında kalır. Dört ayrı döngüye renk seçersin. Dört yuvanın 16 boyaması da bu sınamayı geçer."
    },
    {
      "title": "Altı kolyeyi elle bul",
      "body": "Sıfır, bir, üç ya da dört sarı boncuk için birer tasarım var. İki sarı boncuğu yan yana veya karşılıklı koyabilirsin. Bu iki tasarımı da ekleyince altı kolye olur."
    }
  ],
  "worked": {
    "title": "Üç kez tekrarlanan çift",
    "prompt": "Altı boncuk sırayla sarı ve yeşilse 0 ile 5 adım arasındaki kaç dönüş başlangıcı korur?",
    "steps": [
      "Sıfır adım bütün renkleri korur.",
      "Bir adım renkleri değiştirir, iki adım başlangıcı geri getirir.",
      "İki adımın katlarını say. 0, 2 ve 4."
    ],
    "result": "Üç dönüş deseni korur. Altı başlangıçtan yalnız iki farklı görünüş elde edersin."
  },
  "misconceptions": [
    {
      "myth": "Her tasarım n farklı görüntü oluşturur.",
      "truth": "Tek renkli tasarımın bütün dönüşleri aynı kalır. Dönüş simetrisi arttıkça farklı görüntü sayısı azalabilir."
    },
    {
      "myth": "Bir kolye döndürülebiliyorsa aynadaki biçimi de her zaman aynıdır.",
      "truth": "Dönüşler halkadaki saat yönlü sırayı korur. Deseni ters sıraya çeviren yansıma ayrıca izin verilmesi gereken bir işlemdir."
    }
  ],
  "glossary": [
    {
      "term": "Dönüş",
      "definition": "Konumları halka boyunca sabit sayıda adım kaydıran işlem."
    },
    {
      "term": "Yörünge",
      "definition": "Bir dizinin izinli dönüşlerle alabileceği farklı görüntüler kümesi."
    },
    {
      "term": "Sabit diziliş",
      "definition": "Seçilen dönüş uygulandıktan sonra aynı etiketli görünümü koruyan diziliş."
    },
    {
      "term": "Özdeşlik dönüşü",
      "definition": "Hiçbir konumu değiştirmeyen sıfır adımlık dönüş."
    },
    {
      "term": "Burnside sayımı",
      "definition": "Farklı yörünge sayısını işlemlerin sabit bıraktığı nesne sayılarının ortalamasıyla bulma yöntemi."
    }
  ],
  "bridge": {
    "body": "Sabit kalan tasarımlarla onları koruyan dönüşlerin oluşturduğu çiftleri iki yoldan say. Önce dönüş başına sabit tasarımları topla. Sonra aynı yörüngeye ait tasarımları grupla. Her yörüngenin toplam katkısı n olduğu için dönüş ortalamasının kökeni görülebilir.",
    "topics": [
      "Dönüş",
      "Yörünge",
      "Sabit diziliş"
    ]
  },
  "quiz": [
    {
      "question": "Altı boncuğun hepsi sarıysa kaç farklı görünüş vardır?",
      "options": [
        "Bir görünüş",
        "İki görünüş",
        "Altı görünüş"
      ],
      "answer": 0,
      "explanation": "Her dönüş bütün renkleri yerinde bırakır. Altı konumu ayrı diziler saymak aynı görünüşü tekrarlar."
    },
    {
      "question": "Dört boncuklu bir kolyenin 16 olası boyamasını neden doğrudan dörde bölemeyiz?",
      "options": [
        "Her kolyenin farklı görünüş sayısı aynı değildir.",
        "Her kolyede iki renk de bulunmalıdır.",
        "Tek renkli dizilişler her dönüşte değişir."
      ],
      "answer": 0,
      "explanation": "Tek renkli boyama tek görünüşlüdür. Bir sarı boncuğun bulunduğu bir kolye dört ayrı yönden çizilebilir."
    },
    {
      "question": "Sekiz boncuğu dört adım çevirince kaç boyamanın renkleri yerinde kalır?",
      "options": [
        "4 boyama",
        "16 boyama",
        "256 boyama"
      ],
      "answer": 1,
      "explanation": "Tam karşıdaki yuvalar eşleşir. Dört çiftin her biri için iki renk seçebildiğinden 2⁴ = 16 bulunur."
    }
  ],
  "next": [
    {
      "href": "de-bruijn-dongusu.html",
      "title": "Sekiz İşarette Bütün İkili Üçlüler",
      "why": "Yalnız sıfır ve bir kullanarak sekiz olası üçlünün her birini bir halkada tam bir kez gösterebilir misin?"
    },
    {
      "href": "ramsey-ucgenleri.html",
      "title": "Altı Noktada Tek Renkli Üçgenler",
      "why": "Altı noktanın arasındaki her bağı kırmızı ya da mavi yaparsan tek renkli bir üçgenden kaçınabilir misin?"
    }
  ],
  "sources": [
    {
      "title": "MathWorld · Cauchy–Frobenius önermesi",
      "url": "https://mathworld.wolfram.com/Cauchy-FrobeniusLemma.html",
      "note": "Bir grubun sabit bıraktığı desenlerin ortalamasıyla yörünge sayısının ilişkisini açıklar."
    },
    {
      "title": "MathWorld · Dönüşlere göre kolyeler",
      "url": "https://mathworld.wolfram.com/Necklace.html",
      "note": "Dönüşleri özdeş sayan kolye problemini yansımayı da birleştiren bilezikten ayırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Bir adım": {
      "at": 650,
      "question": "Birinci yuvadan başlayıp sürekli bir adım gidersen neden tek renk seçmen gerekir?",
      "description": "Beyaz nokta ikinci yuvaya geçti. Dört yuva tek bir döngüde birleşiyor. Dış çemberler yeni renklerle uyuşmuyor."
    },
    "İki adım": {
      "at": 650,
      "question": "Beyaz nokta üçüncü yuvaya gelince karşılıklı iki çifti nasıl ayrı ayrı boyayabilirsin?",
      "description": "İki karşılıklı çiftin izleri ayrı. Beyaz nokta altta ama bütün boncukların rengi dış çemberiyle uyuşuyor."
    }
  },
  "reading": {
    "question": "Bir kolye kaç adım sonra ilk hâline döner?",
    "intro": "Boncuklar sırayla sarı ve yeşil. Bir adım çevirince bütün renkler yer değiştiriyor. İkinci adımda aynı görüntüyü elde ettin. Peki en üstteki sarı boncuk ilk tuttuğun boncuk mu?",
    "lens": "Beyaz işaretli boncuğu ve renk dizisini ayrı izle. İlk konumuna dönen renk mi, yoksa boncuğun kendisi mi?",
    "practice": "Renk düzeninin dönüşünü bul",
    "takeaway": "Döndürmeyle çakışan dizileri tek kolye sayarken her desenin kaç ayrı görünüş verdiğini hesaba katmalısın. Kısa bir motif daha az görünüş üretebilir."
  }
};
