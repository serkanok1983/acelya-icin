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
  "bigIdea": "Histogramın sütunları, belirli aralıklara düşen kayıtları sayar. Aralıkların genişliği aynı kaldığında bile başlangıç yerini değiştirmek birkaç kaydı komşu sütuna taşıyabilir.",
  "story": [
    "Bir marangoz on tahta çıtanın uzunluğunu ölçüyor. Kayıtları küçükten büyüğe sırala. 10, 11, 11, 12, 14, 15, 15, 17, 18 ve 19. Her çıtaya bir boncuk ayır ve üzerine uzunluğunu yaz. İki boncuğun üstünde 11, iki tanesinde 15 yazıyor. Bu çiftlerin her biri cetvelde aynı yere gelecek. Yine de toplam on boncuğun var.",
    "Çıtaları beşer birimlik boy gruplarına ayıracaksın. İlk grup 10 ile başlarsa iki tane 15 tam bir sınırda durur. Sınırı bir birim sola alırsan bu iki çıta yine ikinci gruptadır ama 14 de onlara katılır. İkinci grupta fazladan bir çıta mı var? Sağ sınırına bak. Şimdi 19 o gruptan çıkmış olmalı."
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
      "body": "Bu çizimde sınıfların genişlikleri eşit ve yükseklik kayıt sayısı. Daha geniş aralıkları daha dar olanlarla karşılaştırırken geniş sütunun daha fazla kayıt toplama olanağı vardır. Bir olasılık yoğunluğu histogramında her sütunun alanını o aralığa düşen paya eşitleriz. Genişlik arttıkça aynı payı daha kısa sütunla gösterebiliriz.",
      "formula": "Yoğunluk = sınıftaki kayıt sayısı / (toplam sayı × sınıf genişliği)",
      "formulaNote": "On kayıttan beşinin düştüğü beş birimlik bir aralıkta yoğunluk 0,1 olur. Alan 5 × 0,1 = 0,5’tir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Çizimi aç</a>. İlk sınıfın alt sınırını değiştirirken her seferinde üç sütunun sayılarını soldan sağa yaz. Sonra bir de yalnız en yüksek sütunun kaç kayıt taşıdığını oku.",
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
        "observe": "6’da sayılar 1, 6 ve 3. 7’de 3, 4 ve 3. İlk sütunda iki kayıt birden arttı.",
        "explain": "Sağ uç 11’den 12’ye geçerken her iki 11 de ilk sınıfa girdi. 16 değerinde kayıt olmadığı için ikinci sınıfa öteki taraftan katılan olmadı."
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
      "body": "Bir bölmeye giren 14 ile öbür taraftan ayrılan 19’u aynı renkle işaretle. Beş kayıtlık sütun değişmeden kaldığında iki boncuğun yer değiştirdiğini ancak etiketlerinden anlarsın."
    },
    {
      "title": "Onu yeniden bul",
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
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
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
      "question": "İlk sınır 10 iken 15 hangi sınıfa girer?",
      "options": [
        "İlk sınıfa",
        "İki sınıfa da",
        "İkinci sınıfa"
      ],
      "answer": 2,
      "explanation": "İkinci sınıf 15’i içeren sol sınırla başlar. İlk sınıfın sağ sınırı açık kalır."
    },
    {
      "question": "Kaydırılan sınır hangi özelliği korur?",
      "options": [
        "On kaydın tamamını",
        "Tepe sınıfının etiketini",
        "Her çubuğun boyunu"
      ],
      "answer": 0,
      "explanation": "Seçeneklerin tümünde üç sınıf birlikte en küçük ve en büyük değer dâhil her ölçümü bir kez kapsıyor."
    },
    {
      "question": "Sınıf genişlikleri farklı bir yoğunluk histogramında olasılık hangi büyüklükle okunur?",
      "options": [
        "Yalnız yüksekliğiyle",
        "Çubuğun alanıyla",
        "Sol kenar rengiyle"
      ],
      "answer": 1,
      "explanation": "Yoğunlukla aralık genişliğini çarptığında o aralıktaki payı bulursun. Bu çarpım sütunun alanıdır."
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
  }
};
