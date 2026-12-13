window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["standart-puan-ve-referans-grubu"] = {
  "slug": "standart-puan-ve-referans-grubu",
  "predict": "Aynı sınav puanı iki grubun ortalamasından kaçar standart sapma uzakta kalacak?",
  "transfer": {
    "prompt": "Bir koşucu 100 metreyi 13 saniyede bitiriyor. Grubun ortalaması 15 saniye, standart sapması bir saniye. Standart puanın eksi çıkması koşucunun yavaş olduğunu mu gösterir?",
    "answer": "Koşucunun süresi ortalamanın iki standart sapma altındadır, yani standart puanı −2’dir. Bu yarışta kısa süre daha hızlı koşmak demektir. Eksi işaretini yorumlarken ölçtüğün büyüklüğün neyi anlattığını düşün."
  },
  "title": "Standart Puanın Referans Grubu",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki sınıfta aynı ham puanı alan bir öğrenci neden iki farklı standart puan görür? Ortalamayı ve yayılımı ayrı ayrı hesaba kat.",
  "hook": "İki sınıfta aynı ham puanı alan bir öğrenci neden iki farklı standart puan görür? Ortalamayı ve yayılımı ayrı ayrı hesaba kat.",
  "bigIdea": "Bir standart puan, sonucun seçilen grubun ortalamasından kaç grup standart sapması uzakta olduğunu söyler.",
  "story": [
    "Birinci sınıfın puan ortalaması 60 ve standart sapması 10 puandır. İkinci sınıfta bu sayılar 70 ve 5’tir. Aynı ölçekteki bir deneme puanını her iki grubun dağılımıyla karşılaştırıyorsun. Amaç, bir öğrencinin yeteneği hakkında etiket koymak değil, ölçümün hangi grubun merkezinden ne kadar uzak olduğunu bulmaktır.",
    "Bir z puanını yüzde sırasına çevirmek için dağılımın biçimini de bilmek gerekir. Standartlaştırma, çarpık bir dağılımı kendiliğinden normal dağılıma dönüştürmez. İki sınıftaki sınavların ölçtüğü beceriler farklıysa konum eşitlemenin yorumu da sınırlanır."
  ],
  "core": [
    {
      "heading": "Standart puan",
      "body": "Ham puandan grubun ortalamasını çıkar ve o grubun standart sapmasına böl. Aradaki fark puan cinsinden, bölen de puan cinsinden olduğu için bölümün birimi kalmaz. Negatif standart puan merkezden aşağıda, pozitif değer yukarıda konum bildirir."
    },
    {
      "heading": "Referans grubu",
      "body": "65 puan için ilk sınıfta (65 − 60) / 10 = 0,5, ikincide (65 − 70) / 5 = −1 çıkar. İşaret değişimi aynı puanın iki farklı merkezle karşılaştırıldığını gösterir. Ölçüm referans ortalamasına eşit olunca pay sıfır olur."
    },
    {
      "heading": "Ham puan",
      "body": "On puanlık artışı on puanlık standart sapmaya böldüğünde bir standart sapmaya karşılık gelir. Aynı merkez ve yayılım, kuyruklarda aynı sayıda kişi bulunmasını gerektirmez. Bir z puanını yüzde sırasına çevirmek için dağılımın biçimini de bilmek gerekir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. İki sınıfta aynı ham puanı alan bir öğrenci neden iki farklı standart puan görür? Ortalamayı ve yayılımı ayrı ayrı hesaba kat.",
    "experiments": [
      {
        "title": "İki merkezden aşağıda",
        "predict": "“Ham puan” için 50 puan seçildiğinde birinci gruptaki standart puan için hangi değeri beklersin?",
        "do": "“Ham puan” sürgüsünü ilk konuma (50 puan) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Referans grubu sırasıyla okunduğunda standart puan (z) için tabloda şu değerler görülür: Birinci grup → -1 z, İkinci grup → -4 z. Hesabın sonucu -1 z.",
        "explain": "Ölçüm referans ortalamasına eşit olunca pay sıfır olur. 65 puan için ilk sınıfta (65 − 60) / 10 = 0,5, ikincide (65 − 70) / 5 = −1 çıkar. İşaret değişimi aynı puanın iki farklı merkezle karşılaştırıldığını gösterir."
      },
      {
        "title": "Gruplar arasında yer değişimi",
        "predict": "Ham puan 50 puan yerine 65 puan olduğunda birinci gruptaki standart puan nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (50 puan) oku. Ardından 65 puan seçerek aynı göstergeyi karşılaştır.",
        "observe": "Birinci gruptaki standart puan ilk ayarda -1 z, 65 puan seçildiğinde 0,5 z. İki durumda da hesap kuralı aynı.",
        "explain": "Ham puandan grubun ortalamasını çıkar ve o grubun standart sapmasına böl. Aradaki fark puan cinsinden, bölen de puan cinsinden olduğu için bölümün birimi kalmaz. Negatif standart puan merkezden aşağıda, pozitif değer yukarıda konum bildirir."
      },
      {
        "title": "Yayılımın etkisi",
        "predict": "“Ham puan” için 80 puan seçildiğinde elde edeceğin birinci gruptaki standart puan hangi varsayıma bağlı kalır?",
        "do": "“Ham puan” sürgüsünde 80 puan seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "80 puan ayarında birinci gruptaki standart puan 2 z olarak okunur. Başlangıç ayarındaki gösterge 0,5 z idi.",
        "explain": "Bir z puanını yüzde sırasına çevirmek için dağılımın biçimini de bilmek gerekir. Standartlaştırma, çarpık bir dağılımı kendiliğinden normal dağılıma dönüştürmez. İki sınıftaki sınavların ölçtüğü beceriler farklıysa konum eşitlemenin yorumu da sınırlanır."
      }
    ]
  },
  "wow": [
    {
      "title": "Standart puan ve başlangıç değeri",
      "body": "“Ham puan” için 50 puan seçildiğinde birinci gruptaki standart puan -1 z. Ölçüm referans ortalamasına eşit olunca pay sıfır olur."
    },
    {
      "title": "Referans grubu ve karşılaştırma",
      "body": "65 puan için ilk sınıfta (65 − 60) / 10 = 0,5, ikincide (65 − 70) / 5 = −1 çıkar. İşaret değişimi aynı puanın iki farklı merkezle karşılaştırıldığını gösterir."
    },
    {
      "title": "Ham puan ve yorum sınırı",
      "body": "Bir z puanını yüzde sırasına çevirmek için dağılımın biçimini de bilmek gerekir. Standartlaştırma, çarpık bir dağılımı kendiliğinden normal dağılıma dönüştürmez. İki sınıftaki sınavların ölçtüğü beceriler farklıysa konum eşitlemenin yorumu da sınırlanır."
    }
  ],
  "worked": {
    "title": "Standart Puanın Referans Grubu · hesabı kur",
    "prompt": "Gruplar arasında yer değişimi. İki sınıfta aynı ham puanı alan bir öğrenci neden iki farklı standart puan görür? Ortalamayı ve yayılımı ayrı ayrı hesaba kat.",
    "steps": [
      "65 puan için ilk sınıfta (65 − 60) / 10 = 0,5, ikincide (65 − 70) / 5 = −1 çıkar.",
      "İşaret değişimi aynı puanın iki farklı merkezle karşılaştırıldığını gösterir."
    ],
    "result": "Bir standart puan, sonucun seçilen grubun ortalamasından kaç grup standart sapması uzakta olduğunu söyler."
  },
  "misconceptions": [
    {
      "myth": "Her standart puan bir normal dağılım yüzdeliğine doğrudan çevrilebilir.",
      "truth": "Ölçüm referans ortalamasına eşit olunca pay sıfır olur. On puanlık artışı on puanlık standart sapmaya böldüğünde bir standart sapmaya karşılık gelir."
    },
    {
      "myth": "Aynı ham puan bütün gruplarda aynı standart puanı verir.",
      "truth": "Bir z puanını yüzde sırasına çevirmek için dağılımın biçimini de bilmek gerekir. Standartlaştırma, çarpık bir dağılımı kendiliğinden normal dağılıma dönüştürmez. İki sınıftaki sınavların ölçtüğü beceriler farklıysa konum eşitlemenin yorumu da sınırlanır."
    }
  ],
  "glossary": [
    {
      "term": "Standart puan",
      "definition": "Merkezden uzaklığın grubun standart sapması cinsinden karşılığı."
    },
    {
      "term": "Referans grubu",
      "definition": "Konumu değerlendirmek için özetleri kullanılan gözlem topluluğu."
    },
    {
      "term": "Ham puan",
      "definition": "Ölçek dönüşümü yapılmadan önce ölçekte görülen değer."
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
      "Bir sınıftaki bütün puanlara aynı sabiti ekleyip ortalamayı da yeniden hesapla. Ardından puanların hepsini pozitif bir katsayıyla çarp. Her işlemde merkez ve yayılım doğru güncellenirse z puanının nasıl korunduğunu denklemle inceleyebilirsin."
    ],
    "topics": [
      "Standart puan",
      "Referans grubu",
      "Ham puan"
    ]
  },
  "quiz": [
    {
      "question": "Ham puan 70 iken ikinci grubun z değeri nedir?",
      "options": [
        "İki",
        "Sıfır",
        "Bir"
      ],
      "answer": 1,
      "explanation": "Ölçüm referans ortalamasına eşit olunca pay sıfır olur."
    },
    {
      "question": "Birinci grupta on puan artış z değerini ne kadar artırır?",
      "options": [
        "On birim",
        "Yarım birim",
        "Bir birim"
      ],
      "answer": 2,
      "explanation": "On puanlık artışı on puanlık standart sapmaya böldüğünde bir standart sapmaya karşılık gelir."
    },
    {
      "question": "Yüzde sırasını yalnız z puanından çıkarmak için eksik bilgi nedir?",
      "options": [
        "Dağılımın biçimi",
        "Öğrencinin numarası",
        "Puanın yazı tipi"
      ],
      "answer": 0,
      "explanation": "Aynı merkez ve yayılım, kuyruklarda aynı sayıda kişi bulunmasını gerektirmez."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Standart puan ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Referans grubu yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm",
      "title": "NIST · Measures of Scale",
      "note": "Yayılım ölçülerinin aykırı değerlere duyarlılığını karşılaştırır."
    },
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.zscore.html",
      "title": "SciPy · Standard scores",
      "note": "Bir değerin referans grubunun merkez ve yayılımına göre konumunu açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
