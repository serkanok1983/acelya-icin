window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ayni-ortalama-farkli-yayilim"] = {
  "slug": "ayni-ortalama-farkli-yayilim",
  "title": "Aynı Ortalama, Farklı Yayılım",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ortalama yolculuk süresi değişmeden son vapura yetişenler değişir mi? Sınırı önce 9 sonra 14 yap. İki tarifedeki yeşil noktaları karşılaştır.",
  "hook": "Ortalama yolculuk süresi değişmeden son vapura yetişenler değişir mi? Beş arkadaş farklı hatlarla iskeleye gidiyor. Bir tarife daha düzenli, diğeri hem çok erken hem geç gelen hatlara sahip. Vapurun saatini bilmeden hangi tarifeyi seçersin?",
  "predict": "Beş hattın ortalama yolculuk süresi 12 dakika. Seçtiğin tarifede en erken ve en geç gelenler arasında kaç dakika olacak? Kaç hat vapura yetişecek?",
  "transfer": {
    "prompt": "Kalkış tam 12. dakikadaysa iki tarifeyi yetişen kişi sayısından ayırabilir misin?",
    "answer": "İkisinde de iki erken, bir tam zamanında gelen yolcu var. Üç kişinin yetiştiğini bilmek bekleme sürelerinin aynı olduğunu göstermez."
  },
  "bigIdea": "Ortalama merkezi, yayılım sürelerin birbirinden ne kadar ayrıldığını anlatır. Bir aktarmaya kaç kişinin yetişeceği için ayrıca kalkış saatini bilmek gerekir.",
  "story": [
    "İlk otobüs 8 dakikada geliyor. İkincisi 10, üçüncüsü 12, dördüncüsü 14 dakikada varıyor. Gişe kapanırken son otobüs hâlâ yolda. Başlangıçtaki ortalama doğruysa beş yolculuk toplam 60 dakika sürecek. İlk dördü 44 dakika tuttu. Demek ki sonuncusu 16 dakikada gelecek. Ortalamayı bilen yolcu bile 2 dakika geç kalabilir.",
    "Şimdi her hattın 12 dakikaya uzaklığını yarıya indir. Sekiz dakikalık yolculuk 10 dakikaya uzarken 16 dakikalık yolculuk 14 dakikaya iner. İçteki iki süre de birbirine yaklaşır. Vapurun kapılarını aynı dakikada kapat. Artık herkes yetişiyor. Üstelik beş hat için hâlâ toplam 60 dakika harcanıyor."
  ],
  "core": [
    {
      "heading": "Erken ve geç varışları eşleştir",
      "body": "Birinci ve beşinci hattın sürelerini topla. Aynı işlemi ikinci ve dördüncü hatlar için yap. İki toplam da 24 dakika. Merkezdeki 12 dakikayı eklediğinde toplam 60 olur. Sürgüde her adım k’yı, yani komşu hatların süreleri arasındaki farkı değiştiriyor.",
      "formula": "12 − 2k, 12 − k, 12, 12 + k, 12 + 2k",
      "formulaNote": "En büyük süreden en küçüğü çıkardığında açıklık 4k olur."
    },
    {
      "heading": "Neden farkları kareye alıyoruz?",
      "body": "Sekiz dakikalık yolculuğun ortalamadan sapması −4 dakika, 16 dakikanınki +4 dakika. İşaretli sapmaları toplamak uzun ve kısa yolculukları birbirine sildirir. Karelerini alırsan ikisi de 16 dakika kare katkı yapar. Beş hattın tamamını betimlediğimiz için kareleri toplayıp beşe böleriz. Bulduğumuz sayı evren varyansıdır.",
      "formula": "σ² = (4k² + k² + 0 + k² + 4k²) / 5 = 2k²"
    },
    {
      "heading": "Dakikaya geri dön",
      "body": "Standart sapma, varyansın karekökü. Süreleri dakika cinsinden ölçtüğünde varyansın birimi dakika kare, standart sapmanınki dakikadır. Her sapmayı ikiye katlamak kareler toplamını dört katına çıkarır. Karekök alınca geriye iki kat kalır.",
      "formula": "σ = k√2",
      "formulaNote": "Burada k sıfır ya da pozitiftir. Her veri kümesinde geçerli olan standart sapma hesabını bu beş hat için sadeleştirdik."
    },
    {
      "heading": "Eşiğin hangi yanında?",
      "body": "Süreleri merkeze yaklaştırdığında çok geç gelenler erken, çok erken gelenler ise geç varır. Kalkış sınırını merkezin önüne aldığında bu iki hareketten hangisinin önemli olduğu değişir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Vapura iki dakika kala</strong>",
        "8, 10, 12, 14 ve 16 dakikalık yolculukların standart sapmasını hesapla. Aktarma üst sınırını 14’ten 12 dakikaya çekersen kaç hat daha geç kalır?",
        "Toplam 60 dakikayı beşe böl. Her süreden 12’yi çıkar.",
        "Sapmalar −4, −2, 0, 2 ve 4. Karelerinin toplamı 40.",
        "40/5 = 8 ve √8 ≈ 2,83 dakika. Şimdi iki sınırı aşan süreleri say.",
        "14 dakikayı yalnız 16 aşar. 12 dakikayı hem 14 hem 16 aşar. Bir hat daha geç kalır. Yolculuk sürelerine dokunmadığın için standart sapma hâlâ yaklaşık 2,83 dakikadır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#varis-penceresi\">Aktarma saati kimleri ayırıyor?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aktarma saati kimleri ayırıyor?",
        "id": "deney-varis-penceresi",
        "predict": "Dar dağılım her kalkış saatinde daha çok kişiyi vapura yetiştirir mi?",
        "do": "Sınırı önce 9 sonra 14 yap. İki tarifedeki yeşil noktaları karşılaştır.",
        "observe": "Dokuzuncu dakikada geniş aralıklı tarifede iki, dar aralıklı tarifede sıfır kişi yetişir.",
        "explain": "Kalkış anında varanları da sayıyoruz. Her çizgi bir yolcuyu temsil ediyor."
      },
      {
        "id": "deney-simetriyi-koru",
        "title": "Hatlar üst üste gelirse",
        "predict": "Bütün araçlar aynı anda varırsa hem ortalama hem standart sapma sıfır mı olur?",
        "do": "Katsayıyı sıfıra çek. Tablodaki beş sürenin her birinden 12 çıkar.",
        "observe": "Her satırda 12 dakika var. Sapmaların beşi de sıfır ve gösterge 0 dakika.",
        "explain": "Ortalama 12 dakikada kalırken hiçbir sürenin ortalamaya uzaklığı kalmadı. Sıfıra inen, bu uzaklıkların kareli ortalamasının karekökü."
      },
      {
        "id": "deney-dakikalar-geri-gelsin",
        "title": "En uzunla en kısayı topla",
        "predict": "Komşu süreler arasına 1,5 dakika koyarsan en uzun yolculuk 14 dakikayı aşar mı?",
        "do": "Katsayıyı 1,5 yap. İlk ve son süreleri topla. Ortadaki süreye uzaklıklarını da ölç.",
        "observe": "Süreler 9, 10,5, 12, 13,5 ve 15 dakika. İki uçta toplam 24 dakika, açıklık 6 dakika. Standart sapma yaklaşık 2,1213 dakika.",
        "explain": "İki uçtaki sapmalar 3’er dakika. İçteki iki sapmanın büyüklüğü 1,5 dakika. Varyans (9 + 2,25 + 0 + 2,25 + 9) / 5 = 4,5 dakika kare."
      },
      {
        "id": "deney-baglantiya-yetismek",
        "title": "İskelede kaç kişi kalır?",
        "predict": "Her hattan bir yolcu aktarma yapacak. Katsayı 3 olduğunda 14 dakika sınırını kaç kişi aşar?",
        "do": "Katsayıyı 3’e getir. Tabloda 14’ten büyük her süre için bir işaret koy.",
        "observe": "6, 9 ve 12 dakikalık üç yolculuk zamanında bitti. 15 ve 18 dakikalık iki yolculuk sınırı aştı. Standart sapma yaklaşık 4,2426 dakika.",
        "explain": "Katsayı iki katına çıkınca standart sapma da iki katına çıktı. Geç kalanları belirlemek için süreleri vapurun kalkış saatiyle ayrı ayrı karşılaştırdın."
      }
    ]
  },
  "wow": [
    {
      "title": "Açıklığı koru, içeriyi değiştir",
      "body": "8, 12, 12, 12, 16 dizisinin açıklığı da sekiz dakika. Ancak içteki üç süre merkezde buluştuğundan standart sapma 8, 10, 12, 14, 16 dizisindekinden küçüktür."
    },
    {
      "title": "Karelerin etkisi",
      "body": "Ortalamanın iki dakika uzağında dört yolculuk düşün. Karelere katkısı 4 × 2² = 16 eder. Dört dakika uzaktaki tek yolculuk da aynı katkıyı yapar."
    },
    {
      "title": "Saatleri ileri al",
      "body": "Tüm yolculuklara üç dakika ekle. Ortalama 15 dakikaya çıkar. Her süreyle ortalama arasındaki fark korunduğu için standart sapma değişmez. Yine de vapuru kaçıranlar artabilir."
    }
  ],
  "worked": {
    "title": "Erken kalkan vapur",
    "prompt": "Süreler 6, 9, 12, 15, 18 dakika. Diğer tarifede 10, 11, 12, 13, 14 dakika. Vapur 9. dakikada kalkarsa hangi tarifeyi seçersin?",
    "steps": [
      "Her iki dizinin toplamı 60, ortalaması 12.",
      "İlk tarifede 6 ve 9 dakika sınıra uyuyor.",
      "İkinci tarifede en erken yolcu 10. dakikada geliyor."
    ],
    "result": "İlk tarifede iki kişi yetişir. Kalkış 14’e alınırsa ikinci tarifede beş kişinin hepsi yetişir."
  },
  "misconceptions": [
    {
      "myth": "Ortalama yolculuk 12 dakika sürdüğüne göre herkes 14 dakikada yetişir.",
      "truth": "8 dakikalık yolculuk 16 dakikalık olanı dengeler. Bu ikisinin ortalaması 12 iken yolculardan biri iki dakika gecikir."
    },
    {
      "myth": "Açıklık eşitse standart sapmalar da eşittir.",
      "truth": "Açıklık için iki uç yeter. Standart sapmada iki ucun arasında kalan üç yolculuğun da payı var."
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
      "definition": "Varyansın karekökü. Gözlemler dakika cinsindense standart sapma da dakika cinsindendir."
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
      "Aynı beş süreyi daha büyük bir yolculuk grubundan rastgele seçilmiş örnek olarak düşün. Grubun varyansını tahmin ederken örneklem ortalaması çevresindeki kareler toplamını 5 yerine 4’e bölersin. Ortalamayı bu beş süreden hesapladığın için dört sapmayı bildiğinde beşincisi de bellidir. Burada ise yalnız bu beş hattın kendi yayılımını ölçtük."
    ],
    "topics": [
      "Sapma",
      "Evren varyansı",
      "Standart sapma"
    ]
  },
  "quiz": [
    {
      "question": "Aynı ortalama hangi özelliği sabitler?",
      "options": [
        "En geç varış saatini",
        "Eşit sayıdaki yolculuğun toplam süresini",
        "En erken varış saatini"
      ],
      "answer": 1,
      "explanation": "Toplam süre, gözlem sayısı ile ortalamanın çarpımıdır."
    },
    {
      "question": "k iki katına çıkarsa standart sapma nasıl değişir?",
      "options": [
        "Dört katına çıkar",
        "Sabit kalır",
        "İki katına çıkar"
      ],
      "answer": 2,
      "explanation": "Karelerin ortalaması dört katına çıkar. Bunun karekökü önceki standart sapmanın iki katıdır."
    },
    {
      "question": "Beş yolculukta hangi bilgi ortalamadan geri kazanılabilir?",
      "options": [
        "Toplam yolculuk süresi",
        "En uzun yolculuk",
        "En kısa yolculuk"
      ],
      "answer": 0,
      "explanation": "Beş ile ortalamayı çarparak sürelerin toplamına ulaşabilirsin. Tek tek süreler için daha fazla bilgi gerekir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Beş hattın tümünü betimlemekle beş yolculuktan bir şehir hakkında çıkarım yapmayı karşılaştır."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Dağılımın biçimini sabit tutup standart sapmayı artırınca bir eşiği aşan payı izle."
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
  "revision": "Aralık 2026",
  "moments": {
    "2 dakika": {
      "at": 875,
      "question": "Dördüncü otobüs tam zamanında geldi. Hangi hat hâlâ yolda?",
      "description": "D hattı 14. dakikada yetişti. E hattının iki dakikalık yolu var."
    },
    "1 dakika": {
      "at": 875,
      "question": "Son otobüs de vardığında ilk otobüs kaç dakikadır bekliyor?",
      "description": "A hattı 10, E hattı 14 dakikada ulaştı. Arada dört dakika var ve beş yolcu da yetişti."
    }
  },
  "reading": {
    "question": "Ortalama yolculuk süresi değişmeden son vapura yetişenler değişir mi?",
    "intro": "Beş arkadaş farklı hatlarla iskeleye gidiyor. Bir tarife daha düzenli, diğeri hem çok erken hem geç gelen hatlara sahip. Vapurun saatini bilmeden hangi tarifeyi seçersin?",
    "lens": "Önce ilk gelenle son geleni eşleştir. Ardından 14. dakikada iskeledeki yolcuları say.",
    "practice": "Aktarma sınırını değiştir",
    "takeaway": "Ortalama merkezi, yayılım sürelerin birbirinden ne kadar ayrıldığını anlatır. Bir aktarmaya kaç kişinin yetişeceği için ayrıca kalkış saatini bilmek gerekir."
  }
};
