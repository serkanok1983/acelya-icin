window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["histogram-sinif-baslangici"] = {
  "slug": "histogram-sinif-baslangici",
  "predict": "İlk bölmenin sol ucunu seç. 14 ve 19 yazılı boncuklar hangi bölmelere düşecek? İlk iki sütun aynı yüksekliğe ulaşacak mı?",
  "transfer": {
    "prompt": "Bir kitapçıda bekleme süreleri 4, 5 ve 6 dakika. Kutular 0’dan başlayıp beşer dakika ilerliyor. Tam 5 dakikalık beklemeyi iki kez saymadan hangi kutuya koyarsın?",
    "answer": "Sol ucu dâhil, sağ ucu hariç tutarsan 5 dakikayı ikinci kutuya yazarsın. İlk kutuda bir, ikinci kutuda iki kişi olur. Uçlar için aynı kuralı tüm kutularda kullanmak toplam sayıyı korur."
  },
  "title": "Histogramda Sınıf Başlangıcı",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir cetvel, on boncuk, üç bölme. Başlangıcı bir birim kaydır. Hiçbir ölçüm değişmeden histogramın iki eşit sütunu nasıl üç sütuna dönüşür?",
  "hook": "İki kişi aynı on parçayı ölçmüş. Biri sonuçları duvara asınca yan yana iki eşit sütun görüyorsun. Ötekinin çiziminde üçüncü bir sütun daha var. Kayıtları karşılaştırdığında tek bir fark bile bulamıyorsun. O zaman çizimlerin neresine bakmalısın?",
  "bigIdea": "Histogramda aynı verileri farklı biçimlerde gruplayabilirsin. Sınırları bir birim kaydırman bile bazı kayıtları komşu sütunlara taşır. Çizimi yorumlarken önce aralıkların nerede başladığına ve ne kadar geniş olduğuna bak.",
  "story": [
    "Bir marangoz on çıtanın uzunluğunu ölçüp sonuçları küçükten büyüğe sıralıyor. Cetvele sırasıyla 10, 11, 11, 12, 14, 15, 15, 17, 18 ve 19 yazılı boncukları diz. İki 11 üst üste gelecek. İki 15 de öyle. Her boncuk ayrı bir çıtayı temsil ediyor.",
    "Cetveli beşer birimlik bölmelere ayır. Önce 10’dan, sonra 9’dan başla. İki çizimden birinde yalnız iki dolu bölme, diğerinde üç dolu bölme göreceksin. Ölçümler aynı kaldığına göre bu farkı hangi boncuk açıklıyor?"
  ],
  "core": [
    {
      "heading": "Sınır üstündeki çıtanın yeri",
      "body": "Önce komşu kutuların paylaştığı sınır için bir karar ver. Burada sol uç dâhil, sağ uç hariç. Matematikte [10, 15) yazımıyla bunu anlatırız. Köşeli parantez 10’u içeri alır. Yuvarlak parantez 15’in bir sonraki aralığa ait olduğunu bildirir.",
      "formula": "[10, 15)   →   10 ≤ x &lt; 15"
    },
    {
      "heading": "Beş kayıt hep aynı beş kayıt mı?",
      "body": "Başlangıç 10 iken ikinci sınıf [15, 20). İki tane 15 ile 17, 18 ve 19 burada. Başlangıcı 9’a getirince ikinci sınıf [14, 19) olur. Soldan 14 girer, sağdan 19 çıkar. Sütunun yüksekliği aynı kaldığı hâlde içerideki grubun bir üyesi değişti."
    },
    {
      "heading": "Sayı mı, alan mı?",
      "body": "Buraya kadar her aralık beş birim genişliğindeydi. Yükseklik, o aralığa düşen kayıt sayısını gösteriyordu. Peki bir sınıfı iki kat genişletirsek ne olur? <strong>Yoğunluk histogramında</strong> her kayda eşit alan ayırırız. Kayıt sayısı sabitken genişlik iki katına çıkarsa yükseklik yarıya iner. Böylece sütunun alanı, o sınıftaki kayıtların toplam içindeki payını verir.",
      "formula": "Sınıfın payı = genişlik × yoğunluk",
      "formulaNote": "Beş çıtanın on çıta içindeki payı 5 / 10 = 0,5. Bu payı beş birime yayarsan yoğunluk 0,5 / 5 = 0,1 olur."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a> ve başlangıcı değiştir. Her seferinde üç sütunun kayıt sayılarını soldan sağa yaz. Yalnız en yüksek sütunu izleseydin hangi değişimi kaçırırdın?",
    "experiments": [
      {
        "id": "deney-ilk-kutuyu-yerlestir",
        "title": "Solda boş yer aç",
        "predict": "İlk sınır 5 olursa en küçük ölçüm olan 10 ilk kutuya mı girer?",
        "do": "Başlangıcı 5 yap. Tablonun ilk iki satırında 10’un hangi tarafta dâhil edildiğini kontrol et.",
        "observe": "[5, 10) boş. [10, 15) beş, [15, 20) beş kayıt taşıyor.",
        "explain": "İlk çıta tam ilk aralığın sağ ucuna denk geliyor. Kural onu bir sonraki kutuya gönderiyor."
      },
      {
        "id": "deney-sinirdan-gecen-kayitlar",
        "title": "Sınırı iki aynı sayıdan geçir",
        "predict": "Sınır bir birim kaydığında bir sütundan iki kayıt birden çıkabilir mi?",
        "do": "Başlangıcı 6’ya, ardından 7’ye getir. İlk iki sütunun yüksekliklerini sırayla yaz.",
        "observe": "Başlangıç 6 iken sütunlarda sırasıyla 1, 6 ve 3 kayıt var. Başlangıcı 7’ye alınca sayılar 3, 4 ve 3 oluyor. İlk sütuna iki kayıt birden geçiyor.",
        "explain": "İlk sütunun sağ sınırı 11’den 12’ye kayınca her iki 11 de ilk sınıfa geçer. Uzunluğu 16 birim olan bir çıta bulunmadığından ikinci sınıfa sağdan yeni kayıt girmez."
      },
      {
        "id": "deney-en-kalabalik-kutu",
        "title": "Aynı tepeden iki görünüş",
        "predict": "Başlangıç 9’dan 10’a gelince en yüksek sütunda daha fazla kayıt mı görürsün?",
        "do": "Sırayla 9 ve 10’u seç. Önce göstergedeki sayıya bak, ardından tablodaki üç satırı karşılaştır.",
        "observe": "9’da 4, 5 ve 1 kayıt var. 10’da 5, 5 ve 0. Her iki denemede gösterge beş.",
        "explain": "En yüksek sütunu tek başına tarif etmek, aynı yükseklikte ikinci bir sütunun olup olmadığını gizleyebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Sütun boyu bir takası gizleyebilir",
      "body": "Başlangıcı 10’dan 9’a aldığında 14 orta bölmeye girer, 19 son bölmeye geçer. Sadece sütunun boyuna bakarsan bu takası fark edemezsin."
    },
    {
      "title": "Toplam kaç olmalı?",
      "body": "Her ölçüm bir kez sayıldığında üç sütunun toplamı her ayarda ondur. Toplam on biri bulursa önce tam sınırlardaki kayıtları iki kez sayıp saymadığına bak."
    },
    {
      "title": "Çıtaları geri kurabilir misin?",
      "body": "[10, 15) içinde beş parça olduğunu biliyorsun. Bu beşinin tümü 11 de olabilir. Tek başına sütun boyundan ölçümlerin gerçek listesini elde edemezsin."
    }
  ],
  "worked": {
    "title": "Sekizden başlayan cetvel",
    "prompt": "Sınıfların genişliği beş. Alt sınırı 8 seçtiğinde hangi sütun en yüksek olur? İki tane 15’i de say.",
    "steps": [
      "Üç sol ucu sırayla yaz. Başlangıçlar 8, 13 ve 18.",
      "[8, 13) aralığına 10, 11, 11 ve 12 düşer.",
      "[13, 18) içinde 14, 15, 15 ve 17 var. Son sütunda 18 ve 19 kalır."
    ],
    "result": "İlk iki sütun dörder kayıtla aynı yüksekliğe ulaşır. Üçüncüde iki kayıt vardır. 4 + 4 + 2 = 10 hesabı bütün çıtaları saydığını doğrular."
  },
  "misconceptions": [
    {
      "myth": "Tek bir tepe görürsem en yaygın ölçümü bulmuş olurum.",
      "truth": "En yüksek sütun bir aralığı gösterir. İçeride hangi tekil değerin en sık görüldüğünü bulmak için ham kayıtlara dön."
    },
    {
      "myth": "İki sütun aynı yükseklikteyse her zaman aynı olasılığı taşır.",
      "truth": "Yoğunluk grafiğinde eşit yükseklikte ama iki kat geniş bir sütunun alanı, dolayısıyla olasılığı da iki kattır."
    }
  ],
  "glossary": [
    {
      "term": "Sınıf genişliği",
      "definition": "Bir aralığın üst ve alt sınırları arasındaki uzaklık."
    },
    {
      "term": "Sıklık",
      "definition": "Bir sınıfa düşen gözlemlerin sayısı."
    },
    {
      "term": "Yarı açık aralık",
      "definition": "Bir ucunu içeren, öteki ucunu dışarıda bırakan aralık."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir veri kümesinin tek bir özelliğini sayı ile ifade eden değer. Bu derste en kalabalık sınıftaki kayıt sayısını izliyorsun."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Tek bir başlangıç yerine birkaç kaydırmayı birlikte inceleyebilirsin. Belirgin bir tepe yalnız bir ayarda çıkıyorsa onu anlatırken hangi sınırları seçtiğini de göster. Özellikle küçük veri kümelerinde ham noktaları da vermek okuyucunun bu seçimi değerlendirmesini kolaylaştırır."
    ],
    "topics": [
      "Sınıf genişliği",
      "Sıklık",
      "Yarı açık aralık"
    ]
  },
  "quiz": [
    {
      "question": "İlk sınıf 10’dan başlıyor. Aralıklar beşer birim genişliğinde ve sol uçlar sınıfa dâhil. Uzunluğu 15 birim olan iki çıtayı nereye yazarsın?",
      "options": [
        "İkisini de ilk sınıfa",
        "Birini ilk, diğerini ikinci sınıfa",
        "İkisini de ikinci sınıfa"
      ],
      "answer": 2,
      "explanation": "İlk sınıf [10, 15) olduğu için 15’i içermez. İki ayrı çıta aynı ölçüye sahip. İkisini de [15, 20) sınıfına birer kez yazarsın."
    },
    {
      "question": "Başlangıç 10’dan 9’a kayınca ortadaki sütun hâlâ beş kayıt gösteriyor. Bu nasıl mümkün?",
      "options": [
        "14 girdi, 19 çıktı.",
        "Ölçümler sabit olduğu için sınıfın üyeleri değişmedi.",
        "İki tane 15 birbirini dengeledi."
      ],
      "answer": 0,
      "explanation": "[15, 20) aralığı [14, 19) oldu. İki 15 de yerinde kaldı. Sınırların birinden giren tek kayıt, diğerinden çıkan tek kaydı sayıca dengeledi."
    },
    {
      "question": "Bir yoğunluk histogramında soldaki sütunun genişliği 4, yüksekliği 0,1. Sağdakinin genişliği 8, yüksekliği 0,075. Hangi sınıfta daha fazla kayıt var?",
      "options": [
        "Solda, çünkü sütun daha yüksek.",
        "Sağda, çünkü sütunun alanı daha büyük.",
        "Sayılar eşit, çünkü geniş sütun daha kısa."
      ],
      "answer": 1,
      "explanation": "Soldaki alan 4 × 0,1 = 0,4, sağdaki alan 8 × 0,075 = 0,6. Sağ sütun daha kısa olsa da kayıtların %60’ını içeriyor."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Bir ölçümü listede tek başına görmekle onu bir aralık içinde saymayı karşılaştır."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Kesikli sütunlardan sürekli bir eğriye geçtiğinde bir aralığın olasılığını alanla bul."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/graphics/html/hist.html",
      "title": "R · Histograms",
      "note": "Aralık uçlarının hangi sınıfa dahil edildiğini ve yoğunluğu açıklar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm",
      "title": "NIST · Histogram",
      "note": "Sınıflamanın dağılımın görünüşüne etkisini örneklerle gösterir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "10’da başla": {
      "at": 360,
      "question": "İki tane 15 hangi bölmenin sol kenarında?",
      "description": "İkinci bölme 15’te başlıyor. İki boncuk da burada ve 14 ilk bölmede."
    },
    "9’da başla": {
      "at": 360,
      "question": "Üçüncü bölme tam hangi boncuğun altında başlıyor?",
      "description": "19 son bölmenin ilk değeri. 14 ise ikinci bölmenin sol kenarında."
    }
  },
  "reading": {
    "question": "Tam 15 birimlik bir çıtayı hangi sütuna yazarsın?",
    "intro": "Histogramda her sütun bir ölçüm aralığını, yani bir sınıfı temsil eder. İlk sınıfa 10 birimden başlayıp 15 birimin altında kalan ölçümleri yazarsan tam 15 birimlik çıta ikinci sınıfa girer.",
    "lens": "İlk sınırı 10’dan 9’a kaydırırken 14 ve 19 yazılı boncukların hangi bölmelere geçtiğine bak.",
    "takeaway": "Sınırlar kayınca sütunun boyu aynı kalsa bile içindeki ölçümler değişebilir. Yoğunluk histogramında bir sınıfın payını sütunun alanından okursun."
  }
};
