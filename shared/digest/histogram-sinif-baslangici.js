window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["histogram-sinif-baslangici"] = {
  "slug": "histogram-sinif-baslangici",
  "predict": "İlk iki bölmeye kaçar boncuk düşecek, bu bölmeler eşit yükseklikte mi olacak?",
  "transfer": {
    "prompt": "Bir kitapçıda bekleme süreleri 4, 5 ve 6 dakika. Kutular 0’dan başlayıp beşer dakika ilerliyor. Tam 5 dakikalık beklemeyi iki kez saymadan hangi kutuya koyarsın?",
    "answer": "Sol ucu dâhil, sağ ucu hariç tutarsan 5 dakikayı ikinci kutuya yazarsın. İlk kutuda bir, ikinci kutuda iki kişi olur. Uçlar için aynı kuralı tüm kutularda kullanmak toplam sayıyı korur."
  },
  "title": "Histogramda Sınıf Başlangıcı",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı on değer iki histogramda farklı tepeler gösterebilir mi? Sınıf genişliğini sabit tutup yalnız sınıfların başladığı noktayı kaydır.",
  "hook": "Aynı on değer iki histogramda farklı tepeler gösterebilir mi? Sınıf genişliğini sabit tutup yalnız sınıfların başladığı noktayı kaydır.",
  "bigIdea": "Bir sınırın üzerinden kayan gözlemler, değerler değişmeden histogramın en dolu kutusunu değiştirebilir.",
  "story": [
    "Bir atölyede ölçülen uzunluklar 10, 11, 11, 12, 14, 15, 15, 17, 18 ve 19 birim. Duvara asılan özet çizim için beş birim genişlikte üç kutu ayrılmış. Cetvelin sıfırını değil, kutuların sol sınırlarını kaydırıyorsun. Ham ölçülere dokunulmuyor.",
    "Çubuk yüksekliği burada doğrudan sıklığa karşılık gelir çünkü genişlikler eşittir. Eşit olmayan genişliklerle yoğunluk histogramı kurarsan alanları kullanman gerekir. Bir tepeyi veri kaynağındaki ayrı bir grubun kanıtı saymadan önce farklı sınırlarla yeniden çiz."
  ],
  "core": [
    {
      "heading": "Sınıf genişliği",
      "body": "Her sınıf sol ucunu içerir, sağ ucunu sonraki sınıfa bırakır. Sol sınırı 10 seçince 15 değeri ikinci kutuya girer. Sınırı bir birim sola kaydırınca çizgilerin üzerinden geçen gözlemler sınıf değiştirir. Her durumda üç sayımın toplamını onla karşılaştır."
    },
    {
      "heading": "Sıklık",
      "body": "İlk sınır 10 iken 10–15 kutusu beş, 15–20 kutusu beş kayıt alır. İlk sınırı 9 yaptığında 9–14 kutusunda dört, 14–19 kutusunda beş, son kutuda bir kayıt vardır. Sol kapalı sınır 15’i ikinci kutuya yerleştirir ve çift sayımı engeller."
    },
    {
      "heading": "Yarı açık aralık",
      "body": "Her değer bir ve yalnız bir kutuya girer. Kutu sınırları değişse de sayıları topladığında on çıkar. Yoğunluk yükseklik başına birim taşır. Aralığın genişliğiyle çarpılınca sınıfın payı elde edilir. Çubuk yüksekliği burada doğrudan sıklığa karşılık gelir çünkü genişlikler eşittir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Aynı on değer iki histogramda farklı tepeler gösterebilir mi? Sınıf genişliğini sabit tutup yalnız sınıfların başladığı noktayı kaydır.",
    "experiments": [
      {
        "title": "İlk kutuyu yerleştir",
        "predict": "“İlk sınıfın alt sınırı” için 5 birim seçildiğinde en dolu sınıftaki kayıt için hangi değeri beklersin?",
        "do": "“İlk sınıfın alt sınırı” sürgüsünü ilk konuma (5 birim) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Sınıf aralığı sırasıyla okunduğunda kayıt sayısı için tabloda şu değerler görülür: 5–<10 → 0, 10–<15 → 5, 15–<20 → 5. Hesabın sonucu 5 adet.",
        "explain": "Sol kapalı sınır 15’i ikinci kutuya yerleştirir ve çift sayımı engeller. İlk sınır 10 iken 10–15 kutusu beş, 15–20 kutusu beş kayıt alır. İlk sınırı 9 yaptığında 9–14 kutusunda dört, 14–19 kutusunda beş, son kutuda bir kayıt vardır."
      },
      {
        "title": "Sınırdan geçen kayıtlar",
        "predict": "İlk sınıfın alt sınırı 5 birim yerine 8 birim olduğunda en dolu sınıftaki kayıt nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (5 birim) oku. Ardından 8 birim seçerek aynı göstergeyi karşılaştır.",
        "observe": "En dolu sınıftaki kayıt ilk ayarda 5 adet, 8 birim seçildiğinde 4 adet. İki durumda da hesap kuralı aynı.",
        "explain": "Her sınıf sol ucunu içerir, sağ ucunu sonraki sınıfa bırakır. Sol sınırı 10 seçince 15 değeri ikinci kutuya girer. Sınırı bir birim sola kaydırınca çizgilerin üzerinden geçen gözlemler sınıf değiştirir. Her durumda üç sayımın toplamını onla karşılaştır."
      },
      {
        "title": "En kalabalık kutu",
        "predict": "“İlk sınıfın alt sınırı” için 10 birim seçildiğinde elde edeceğin en dolu sınıftaki kayıt hangi varsayıma bağlı kalır?",
        "do": "“İlk sınıfın alt sınırı” sürgüsünde 10 birim seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "10 birim ayarında en dolu sınıftaki kayıt 5 adet olarak okunur. Başlangıç ayarındaki gösterge 4 adet idi.",
        "explain": "Çubuk yüksekliği burada doğrudan sıklığa karşılık gelir çünkü genişlikler eşittir. Eşit olmayan genişliklerle yoğunluk histogramı kurarsan alanları kullanman gerekir. Bir tepeyi veri kaynağındaki ayrı bir grubun kanıtı saymadan önce farklı sınırlarla yeniden çiz."
      }
    ]
  },
  "wow": [
    {
      "title": "Sınıf genişliği ve başlangıç değeri",
      "body": "“İlk sınıfın alt sınırı” için 5 birim seçildiğinde en dolu sınıftaki kayıt 5 adet. Sol kapalı sınır 15’i ikinci kutuya yerleştirir ve çift sayımı engeller."
    },
    {
      "title": "Sıklık ve karşılaştırma",
      "body": "İlk sınır 10 iken 10–15 kutusu beş, 15–20 kutusu beş kayıt alır. İlk sınırı 9 yaptığında 9–14 kutusunda dört, 14–19 kutusunda beş, son kutuda bir kayıt vardır."
    },
    {
      "title": "Yarı açık aralık ve yorum sınırı",
      "body": "Çubuk yüksekliği burada doğrudan sıklığa karşılık gelir çünkü genişlikler eşittir. Eşit olmayan genişliklerle yoğunluk histogramı kurarsan alanları kullanman gerekir. Bir tepeyi veri kaynağındaki ayrı bir grubun kanıtı saymadan önce farklı sınırlarla yeniden çiz."
    }
  ],
  "worked": {
    "title": "Histogramda Sınıf Başlangıcı · hesabı kur",
    "prompt": "Sınırdan geçen kayıtlar. Aynı on değer iki histogramda farklı tepeler gösterebilir mi? Sınıf genişliğini sabit tutup yalnız sınıfların başladığı noktayı kaydır.",
    "steps": [
      "İlk sınır 10 iken 10–15 kutusu beş, 15–20 kutusu beş kayıt alır.",
      "İlk sınırı 9 yaptığında 9–14 kutusunda dört, 14–19 kutusunda beş, son kutuda bir kayıt vardır."
    ],
    "result": "Bir sınırın üzerinden kayan gözlemler, değerler değişmeden histogramın en dolu kutusunu değiştirebilir."
  },
  "misconceptions": [
    {
      "myth": "Histogramdaki en yüksek kutunun konumu ölçümlerin değişmez özelliğidir.",
      "truth": "Sol kapalı sınır 15’i ikinci kutuya yerleştirir ve çift sayımı engeller. Her değer bir ve yalnız bir kutuya girer. Kutu sınırları değişse de sayıları topladığında on çıkar."
    },
    {
      "myth": "Beş birim genişliğindeki iki komşu kutu aynı sınırdaki kaydı birlikte sayar.",
      "truth": "Çubuk yüksekliği burada doğrudan sıklığa karşılık gelir çünkü genişlikler eşittir. Eşit olmayan genişliklerle yoğunluk histogramı kurarsan alanları kullanman gerekir. Bir tepeyi veri kaynağındaki ayrı bir grubun kanıtı saymadan önce farklı sınırlarla yeniden çiz."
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
      "Kutuların genişliğini de değiştirmek istersen karşılaştırma ölçüsünü seçmen gerekir. Genişlikleri farklı kutularda yükseklik yerine alanı sıklıkla orantılı tutan yoğunluk histogramını düşün. Küçük bir kutuyu yüksek görmek tek başına çok gözlem demek değildir."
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
        "10 ile 15 arasına",
        "İki sınıfa da",
        "15 ile 20 arasına"
      ],
      "answer": 2,
      "explanation": "Sol kapalı sınır 15’i ikinci kutuya yerleştirir ve çift sayımı engeller."
    },
    {
      "question": "Kaydırılan sınır hangi özelliği korur?",
      "options": [
        "On kaydın tamamını",
        "Tepe sınıfının etiketini",
        "Her çubuğun boyunu"
      ],
      "answer": 0,
      "explanation": "Her değer bir ve yalnız bir kutuya girer. Kutu sınırları değişse de sayıları topladığında on çıkar."
    },
    {
      "question": "Sınıf genişlikleri farklı bir yoğunluk histogramında olasılık hangi büyüklükle okunur?",
      "options": [
        "Yalnız yüksekliğiyle",
        "Çubuğun alanıyla",
        "Sol kenar rengiyle"
      ],
      "answer": 1,
      "explanation": "Yoğunluk yükseklik başına birim taşır. Aralığın genişliğiyle çarpılınca sınıfın payı elde edilir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Sınıf genişliği ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Sıklık yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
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
  "revision": "Aralık 2026"
};
