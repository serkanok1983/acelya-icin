window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["standart-puan-ve-referans-grubu"] = {
  "slug": "standart-puan-ve-referans-grubu",
  "predict": "Aynı sınav puanı iki grubun ortalamasından kaçar standart sapma uzakta kalacak?",
  "transfer": {
    "prompt": "Grubun ortalaması 70 ve standart sapması 5 iken 60 puan alan kişinin z değeri nedir?",
    "answer": "60 − 70 = −10 puan. Beşe bölünce −2 çıkar. Ortalamanın iki standart sapma altında kalır."
  },
  "title": "Standart Puanın Referans Grubu",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir sınav kâğıdına neden iki ayrı standart puan yazılabilir? Puanı 80 yap. B grubunun standart sapmasını 5’ten 10’a çıkar.",
  "hook": "Bir sınav kâğıdına neden iki ayrı standart puan yazılabilir? Sınavdan 70 puan aldın. İlk sınıfın ortalaması 60, ikincininki 70. İlkinde ortalamanın üstündesin. Peki aradaki on puan o sınıfta büyük bir fark mı?",
  "bigIdea": "Standart puan, ham puanın grup ortalamasından farkını o grubun standart sapmasıyla ölçer. Sonucun işareti hangi tarafta olduğunu gösterir.",
  "story": [
    "Birinci sınıfın puan ortalaması 60 ve standart sapması 10 puandır. İkinci sınıfta bu sayılar 70 ve 5’tir. Aynı ölçekteki bir deneme puanını her iki grubun dağılımıyla karşılaştırıyorsun. Amaç, bir öğrencinin yeteneği hakkında etiket koymak değil, ölçümün hangi grubun merkezinden ne kadar uzak olduğunu bulmaktır.",
    "Bir z puanını yüzde sırasına çevirmek için dağılımın biçimini de bilmek gerekir. Standartlaştırma, çarpık bir dağılımı kendiliğinden normal dağılıma dönüştürmez. İki sınıftaki sınavların ölçtüğü beceriler farklıysa konum eşitlemenin yorumu da sınırlanır.",
    "Prova sınavının sonunda bir öğrenci, ‘İki arkadaşım da benden beş puan fazla aldı. Aramızdaki fark iki sınıfta da aynı mı?’ diye sordu. Bir sınıfta beş puan bir standart sapma, ötekinde yarım standart sapma ediyordu. Ham puan cetvelini iki kez çizip birinin aralıklarını genişlettik."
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
    },
    {
      "heading": "Ölçü birimi de gruba ait",
      "body": "Bir cetvelin sıfırını ortalamaya taşı. Her aralığı bir standart sapma kadar aç. Puanın değişmeden cetvelin aralıkları genişlerse aynı uzaklığı daha az bölmede geçersin. Merkezde duran bir puanın ise cetvel genişlese de yeri değişmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Standart Puanın Referans Grubu · hesabı kur</strong>",
        "Gruplar arasında yer değişimi. İki sınıfta aynı ham puanı alan bir öğrenci neden iki farklı standart puan görür? Ortalamayı ve yayılımı ayrı ayrı hesaba kat.",
        "65 puan için ilk sınıfta (65 − 60) / 10 = 0,5, ikincide (65 − 70) / 5 = −1 çıkar.",
        "İşaret değişimi aynı puanın iki farklı merkezle karşılaştırıldığını gösterir.",
        "Bir standart puan, sonucun seçilen grubun ortalamasından kaç grup standart sapması uzakta olduğunu söyler."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-cetvel\">Aynı puanı iki cetvelde oku</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aynı puanı iki cetvelde oku",
        "id": "deney-iki-cetvel",
        "predict": "İki grubun ortalamaları farklıyken aynı puan iki grupta da ortalamanın iki standart sapma üstüne düşebilir mi?",
        "do": "Puanı 80 yap. B grubunun standart sapmasını 5’ten 10’a çıkar.",
        "observe": "B’de beyaz nokta yerinde dururken kalın çizgi uzar. Standart puan 2’den 1’e iner.",
        "explain": "İki standart puanın eşit olması iki grupta da aynı sayıda kişiyi geçtiğini göstermez. Bunun için dağılımları da bilmelisin."
      },
      {
        "title": "İki merkezden aşağıda",
        "predict": "“Ham puan” için 50 puan seçildiğinde birinci gruptaki standart puan için hangi değeri beklersin?",
        "do": "“Ham puan” sürgüsünü ilk konuma (50 puan) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Referans grubu sırasıyla okunduğunda standart puan (z) için tabloda şu değerler görülür: Birinci grup → -1 z, İkinci grup → -4 z. Hesabın sonucu -1 z.",
        "explain": "Ölçüm referans ortalamasına eşit olunca pay sıfır olur. 65 puan için ilk sınıfta (65 − 60) / 10 = 0,5, ikincide (65 − 70) / 5 = −1 çıkar. İşaret değişimi aynı puanın iki farklı merkezle karşılaştırıldığını gösterir.",
        "id": "deney-iki-merkezden-asagida"
      },
      {
        "title": "Gruplar arasında yer değişimi",
        "predict": "Ham puan 50 puan yerine 65 puan olduğunda birinci gruptaki standart puan nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (50 puan) oku. Ardından 65 puan seçerek aynı göstergeyi karşılaştır.",
        "observe": "Birinci gruptaki standart puan ilk ayarda -1 z, 65 puan seçildiğinde 0,5 z. İki durumda da hesap kuralı aynı.",
        "explain": "Ham puandan grubun ortalamasını çıkar ve o grubun standart sapmasına böl. Aradaki fark puan cinsinden, bölen de puan cinsinden olduğu için bölümün birimi kalmaz. Negatif standart puan merkezden aşağıda, pozitif değer yukarıda konum bildirir.",
        "id": "deney-gruplar-arasinda-yer-degisimi"
      },
      {
        "title": "Yayılımın etkisi",
        "predict": "“Ham puan” için 80 puan seçildiğinde elde edeceğin birinci gruptaki standart puan hangi varsayıma bağlı kalır?",
        "do": "“Ham puan” sürgüsünde 80 puan seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "80 puan ayarında birinci gruptaki standart puan 2 z olarak okunur. Başlangıç ayarındaki gösterge 0,5 z idi.",
        "explain": "Bir z puanını yüzde sırasına çevirmek için dağılımın biçimini de bilmek gerekir. Standartlaştırma, çarpık bir dağılımı kendiliğinden normal dağılıma dönüştürmez. İki sınıftaki sınavların ölçtüğü beceriler farklıysa konum eşitlemenin yorumu da sınırlanır.",
        "id": "deney-yayilimin-etkisi"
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
    "title": "Farklı uzaklıklar, aynı sayı",
    "prompt": "80 puanın iki cetvelde de aynı yere düşmesi için hangi aralıklar gerekir?",
    "steps": [
      "İlk cetvelde 80 − 60 = 20 puan fark var.",
      "10 puanlık bölmelerle iki aralık ilerlersin.",
      "İkinci cetvelde 80 − 70 = 10 puan farkı ikiye böl."
    ],
    "result": "İkinci cetvelde 5 puanlık bölmeler kullanırsan ikisinde de z = 2 bulursun."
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
      "question": "Bir grupta herkes aynı puanı aldı. Standart puan ne olur?",
      "options": [
        "Herkesin puanı sıfırdır",
        "Tanımsız kalır",
        "Herkesin puanı birdir"
      ],
      "answer": 1,
      "explanation": "Bütün farklar sıfırdır. Standart sapma da sıfır olunca bölme yapılamaz."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir sınav kâğıdına neden iki ayrı standart puan yazılabilir?",
    "intro": "Sınavdan 70 puan aldın. İlk sınıfın ortalaması 60, ikincininki 70. İlkinde ortalamanın üstündesin. Peki aradaki on puan o sınıfta büyük bir fark mı?",
    "lens": "İki cetvelde de önce sıfırın hangi puana karşılık geldiğini bul. Sonra öğrencinin işaretine kadar kaç bölme geçtiğini say.",
    "practice": "İki cetvelin aralıklarını karşılaştır",
    "takeaway": "Standart puan, ham puanın grup ortalamasından farkını o grubun standart sapmasıyla ölçer. Sonucun işareti hangi tarafta olduğunu gösterir."
  },
  "moments": {
    "70 puan": {
      "at": 900,
      "question": "İki cetvelden hangisinde 70 tam merkeze düştü?",
      "description": "B grubunun ortalaması 70 olduğu için fark sıfır. A’da on puanlık fark bir bölmeye denk gelir."
    },
    "80 puan": {
      "at": 900,
      "question": "Yirmi puanlık ve on puanlık farklar nasıl eşitlendi?",
      "description": "A’da bir aralık on puan, B’de beş puan. 80 her iki ortalamanın da iki aralık üstünde."
    }
  }
};
