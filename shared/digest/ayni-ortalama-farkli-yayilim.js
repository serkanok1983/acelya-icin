window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ayni-ortalama-farkli-yayilim"] = {
  "slug": "ayni-ortalama-farkli-yayilim",
  "title": "Aynı Ortalama, Farklı Yayılım",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Beş otobüs yolculuğunun ortalaması hep 12 dakika. Yolcu, ortalama aynı kaldığı hâlde bir gün niçin daha erken yola çıkmak isteyebilir?",
  "hook": "Beş otobüs yolculuğunun ortalaması hep 12 dakika. Yolcu, ortalama aynı kaldığı hâlde bir gün niçin daha erken yola çıkmak isteyebilir?",
  "predict": "En erken ve en geç gelen hat arasında kaç dakika fark olacak?",
  "transfer": {
    "prompt": "İki müzik grubunun üçer kaydı var. Birinin kayıtları 3, 4 ve 5 dakika, ötekininkiler 2, 4 ve 6 dakika sürüyor. Hangisinin süreleri daha öngörülebilir görünüyor?",
    "answer": "Her grubun ortalaması dört dakika. İkinci grupta merkezden uzaklıklar iki katına çıktığından standart sapma da iki katına çıkar. Elimizdeki üçer kayda göre ilk grubun süreleri ortalamaya daha yakın."
  },
  "bigIdea": "Ortalamayı sabit tutarak uç yolculukları merkezden uzaklaştırabilir ve standart sapmayı artırabilirsin.",
  "story": [
    "Bir durakta beş yolculuğu izliyorsun. İlk çizelgede beşi de 12 dakika sürüyor. İkinci çizelgede bazı araçlar erken, bazıları geç geliyor. İki çizelge de bütün yolculuk sürelerini veriyor. Karar verirken yalnız toplam süreyi bilen birinin ulaşamadığı bilgiyi arıyorsun.",
    "Kare alma işlemi uçtaki yolculuklara daha büyük ağırlık verir. İki tarifeyi aynı birimde karşılaştır. Beş dakikalık gecikmenin bir bağlantıyı kaçırmaya yetip yetmediğini standart sapmadan tek başına çıkaramazsın. O soru için son aktarma saatini de bilmek gerekir."
  ],
  "core": [
    {
      "heading": "Sapma",
      "body": "Süreler 12 − 2k, 12 − k, 12, 12 + k ve 12 + 2k dakika. Merkezin iki yanındaki sapmalar çiftler halinde birbirini götürür. İşaretli farkların ortalaması bu yüzden yayılımı ölçemez. Kareli farkları ortala, sonra karekök al. Beş yolculuğun tamamı ele alındığı için payda beştir."
    },
    {
      "heading": "Evren varyansı",
      "body": "k = 2 iken 8, 10, 12, 14 ve 16 dakikayı yaz. Merkeze göre kareli farkların toplamı 40 dakika karedir. Beşe bölüp karekök alınca yaklaşık 2,83 dakika bulursun. Erken varışların kaybettirdiği dakika kadar geç varışlar ekleniyor."
    },
    {
      "heading": "Standart sapma",
      "body": "Her uzaklık iki katına çıkınca karesi dört katına çıkar. Karekök alındığında kalan çarpan ikidir. Toplamı bulmak için ortalamayı gözlem sayısıyla çarparsın. Sıralamayı belirlemek için ayrı bilgi gerekir. Kare alma işlemi uçtaki yolculuklara daha büyük ağırlık verir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Beş otobüs yolculuğunun ortalaması hep 12 dakika. Yolcu, ortalama aynı kaldığı hâlde bir gün niçin daha erken yola çıkmak isteyebilir?",
    "experiments": [
      {
        "title": "Simetriyi koru",
        "predict": "“Merkezden uzaklaşma katsayısı” için 0 seçildiğinde evren standart sapması için hangi değeri beklersin?",
        "do": "“Merkezden uzaklaşma katsayısı” sürgüsünü ilk konuma (0) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Yolculuk sırası sırasıyla okunduğunda yolculuk süresi (dk) için tabloda şu değerler görülür: 1 → 12 dk, 2 → 12 dk, 3 → 12 dk, 4 → 12 dk, 5 → 12 dk. Hesabın sonucu 0 dk.",
        "explain": "Erken varışların kaybettirdiği dakika kadar geç varışlar ekleniyor. k = 2 iken 8, 10, 12, 14 ve 16 dakikayı yaz. Merkeze göre kareli farkların toplamı 40 dakika karedir. Beşe bölüp karekök alınca yaklaşık 2,83 dakika bulursun."
      },
      {
        "title": "Dakikalar geri gelsin",
        "predict": "Merkezden uzaklaşma katsayısı 0 yerine 1,5 olduğunda evren standart sapması nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0) oku. Ardından 1,5 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Evren standart sapması ilk ayarda 0 dk, 1,5 seçildiğinde 2,1213 dk. İki durumda da hesap kuralı aynı.",
        "explain": "Süreler 12 − 2k, 12 − k, 12, 12 + k ve 12 + 2k dakika. Merkezin iki yanındaki sapmalar çiftler halinde birbirini götürür. İşaretli farkların ortalaması bu yüzden yayılımı ölçemez. Kareli farkları ortala, sonra karekök al. Beş yolculuğun tamamı ele alındığı için payda beştir."
      },
      {
        "title": "Bağlantıya yetişmek",
        "predict": "“Merkezden uzaklaşma katsayısı” için 3 seçildiğinde elde edeceğin evren standart sapması hangi varsayıma bağlı kalır?",
        "do": "“Merkezden uzaklaşma katsayısı” sürgüsünde 3 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "3 ayarında evren standart sapması 4,2426 dk olarak okunur. Başlangıç ayarındaki gösterge 2,1213 dk idi.",
        "explain": "Kare alma işlemi uçtaki yolculuklara daha büyük ağırlık verir. İki tarifeyi aynı birimde karşılaştır. Beş dakikalık gecikmenin bir bağlantıyı kaçırmaya yetip yetmediğini standart sapmadan tek başına çıkaramazsın. O soru için son aktarma saatini de bilmek gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Sapma ve başlangıç değeri",
      "body": "“Merkezden uzaklaşma katsayısı” için 0 seçildiğinde evren standart sapması 0 dk. Erken varışların kaybettirdiği dakika kadar geç varışlar ekleniyor."
    },
    {
      "title": "Evren varyansı ve karşılaştırma",
      "body": "k = 2 iken 8, 10, 12, 14 ve 16 dakikayı yaz. Merkeze göre kareli farkların toplamı 40 dakika karedir. Beşe bölüp karekök alınca yaklaşık 2,83 dakika bulursun."
    },
    {
      "title": "Standart sapma ve yorum sınırı",
      "body": "Kare alma işlemi uçtaki yolculuklara daha büyük ağırlık verir. İki tarifeyi aynı birimde karşılaştır. Beş dakikalık gecikmenin bir bağlantıyı kaçırmaya yetip yetmediğini standart sapmadan tek başına çıkaramazsın. O soru için son aktarma saatini de bilmek gerekir."
    }
  ],
  "worked": {
    "title": "Aynı Ortalama, Farklı Yayılım · hesabı kur",
    "prompt": "Dakikalar geri gelsin. Beş otobüs yolculuğunun ortalaması hep 12 dakika. Yolcu, ortalama aynı kaldığı hâlde bir gün niçin daha erken yola çıkmak isteyebilir?",
    "steps": [
      "k = 2 iken 8, 10, 12, 14 ve 16 dakikayı yaz.",
      "Merkeze göre kareli farkların toplamı 40 dakika karedir.",
      "Beşe bölüp karekök alınca yaklaşık 2,83 dakika bulursun."
    ],
    "result": "Ortalamayı sabit tutarak uç yolculukları merkezden uzaklaştırabilir ve standart sapmayı artırabilirsin."
  },
  "misconceptions": [
    {
      "myth": "Çok küçük standart sapma, en uzun sürenin tam kaç dakika olduğunu söyler.",
      "truth": "Erken varışların kaybettirdiği dakika kadar geç varışlar ekleniyor. Her uzaklık iki katına çıkınca karesi dört katına çıkar. Karekök alındığında kalan çarpan ikidir."
    },
    {
      "myth": "Aynı toplam süre, beş ölçümün eşit dağıldığını gösterir.",
      "truth": "Kare alma işlemi uçtaki yolculuklara daha büyük ağırlık verir. İki tarifeyi aynı birimde karşılaştır. Beş dakikalık gecikmenin bir bağlantıyı kaçırmaya yetip yetmediğini standart sapmadan tek başına çıkaramazsın. O soru için son aktarma saatini de bilmek gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Sapma",
      "definition": "Bir sürenin seçilen merkezden işaretli farkı."
    },
    {
      "term": "Evren varyansı",
      "definition": "Kareli sapmaların bütün kayıtlar üzerindeki ortalaması."
    },
    {
      "term": "Standart sapma",
      "definition": "Varyansın, özgün ölçüm birimine döndüren karekökü."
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
      "İki tarifenin her biri beş süreyle bütünüyle biliniyor. Bağlantıya yetişmek için en çok 14 dakika varsa her iki tarifede bu sınırı aşan yolculukları ayrıca say. Tek bir yayılım özeti hangi taraftaki riskin büyüdüğünü söylemez."
    ],
    "topics": [
      "Sapma",
      "Evren varyansı",
      "Standart sapma"
    ]
  },
  "quiz": [
    {
      "question": "Sürelerin toplamı k büyürken ne yapar?",
      "options": [
        "Sıfıra iner",
        "60 dakikada kalır",
        "İkiye katlanır"
      ],
      "answer": 1,
      "explanation": "Erken varışların kaybettirdiği dakika kadar geç varışlar ekleniyor."
    },
    {
      "question": "k iki katına çıkarsa standart sapma nasıl değişir?",
      "options": [
        "Dört katına çıkar",
        "Sabit kalır",
        "İki katına çıkar"
      ],
      "answer": 2,
      "explanation": "Her uzaklık iki katına çıkınca karesi dört katına çıkar. Karekök alındığında kalan çarpan ikidir."
    },
    {
      "question": "Beş yolculukta hangi bilgi ortalamadan geri kazanılabilir?",
      "options": [
        "Toplam yolculuk süresi",
        "En uzun yolculuk",
        "En kısa yolculuk"
      ],
      "answer": 0,
      "explanation": "Toplamı bulmak için ortalamayı gözlem sayısıyla çarparsın. Sıralamayı belirlemek için ayrı bilgi gerekir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Sapma ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Evren varyansı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm",
      "title": "NIST · Measures of Scale",
      "note": "Yayılım ölçülerinin aykırı değerlere duyarlılığını karşılaştırır."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/sd.html",
      "title": "R · Standard Deviation",
      "note": "Örneklem standart sapmasında kullanılan paydayı belgeler."
    }
  ],
  "revision": "Aralık 2026"
};
