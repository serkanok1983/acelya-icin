window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sonlu-evren-duzeltmesi"] = {
  "slug": "sonlu-evren-duzeltmesi",
  "predict": "Seçtiğin kadar çekmece açıldığında örneklemeden doğan belirsizlik tamamen kaybolacak mı?",
  "transfer": {
    "prompt": "Tek bir çekmece açacaksan geri koyma kuralı neden fark yaratmaz?",
    "answer": "İlk çekilişte bütün çekmeceler seçilebilir. Düzeltme de √((N − 1)/(N − 1)) = 1 olur."
  },
  "title": "Sonlu Evren Düzeltmesi",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Son çekmeceyi açınca belirsizliğin hangi kısmı kaybolur? Örneklemi 25’e getir. Sonra arşivi 25 çekmeceye indir.",
  "hook": "Son çekmeceyi açınca belirsizliğin hangi kısmı kaybolur? Bir müzede dosyaların ortalama puanını istiyorsun. Her çekmecede tek dosya var. Rastgele açtıklarının kulpuna bir işaret bıraksan aynı çekmeceyi yeniden seçmenin önüne geçebilirsin. Bu işaret hesabı nasıl etkiler?",
  "bigIdea": "Sonlu bir evrenden rastgele ve yerine koymadan seçim yaparken örneklem evreni kapladıkça olası örneklem ortalamaları arasındaki fark azalır.",
  "story": [
    "Bir arşivde 100 dosyanın puanlarının evren standart sapması 10. Alt kümeleri eşit olasılıkla seçen bir denetçi okuduğu dosyayı ikinci kez çekemiyor. Diğer çizim her çekişte dosyayı geri koyan bir düzeni gösteriyor. Burada puanların kayıt hatası ayrı tutuluyor.",
    "Sonlu evren düzeltmesi yalnız örnekleme belirsizliğini küçültür. Bir dosyada yanlış veri girişi varsa hepsine bakmak o yanlışı düzeltmez. Sonuç rastgele seçilmiş eşit olasılıklı dosyalar içindir. İlk çekmeceden ardışık dosyalar almak aynı güvenceyi vermez.",
    "Arşivde son iki çekmece kaldı. İkisinden birini açmak son bilinmeyeni de çözer mi? Dosyaların toplam puanını bilmiyorsak kapalı çekmecedeki değer hâlâ sürpriz olabilir. Son çekmeceyi de açtığımız anda hangi sırayla başladığımızın artık hiçbir önemi kalmaz."
  ],
  "core": [
    {
      "heading": "Sonlu evren",
      "body": "Önce yerine koyarak seçim için 10 / √n hesapla. Yerine koymadan çekişte bu değeri √((100 − n) / 99) ile çarp. Paydada 99 görünmesi, verilen 10 puanlık standart sapmanın yüz dosyanın tamamı üzerinde N paydasıyla tanımlanmasına bağlıdır."
    },
    {
      "heading": "Yerine koymadan çekim",
      "body": "n = 25 iken yerine koyarak standart hata 2 puandır. Düzeltme √(75/99) ≈ 0,8704 olduğundan yerine koymadan hata yaklaşık 1,741 puan olur. Son dosya dahil edildiğinde bütün birimler görüldüğü için örnekten örneğe değişim kalmaz."
    },
    {
      "heading": "Örnekleme kesri",
      "body": "İlk çekişte geri koyma seçeneği sonucu henüz değiştiremez. Sistematik yanlış kaydı daha çok saymak hatayı düzeltmez. Kaynakla karşılaştırma gerekir. Sonlu evren düzeltmesi yalnız örnekleme belirsizliğini küçültür."
    },
    {
      "heading": "Aynı sayı, farklı pay",
      "body": "Evrenin standart sapması σ ve büyüklüğü N olsun. Geri koyarak yapılan n bağımsız çekilişte ortalamanın standart hatası σ/√n olur. Geri koymadan basit rastgele örneklemede bu değeri √((N − n)/(N − 1)) ile çarparsın. Burada evren varyansının paydası N’dir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Sonlu Evren Düzeltmesi · hesabı kur</strong>",
        "Arşivi paylaşmak. Yüz dosyalık bir arşivin tamamını okuyunca örneklem ortalamasının örnekleme hatası kalır mı? Aynı dosyayı tekrar seçme olanağını ayrı düşün.",
        "n = 25 iken yerine koyarak standart hata 2 puandır.",
        "Düzeltme √(75/99) ≈ 0,8704 olduğundan yerine koymadan hata yaklaşık 1,741 puan olur.",
        "Yerine koymadan seçimde incelenmemiş evren küçülür; tam sayımda örnekleme belirsizliği sıfıra iner."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kalan-cekmece\">Açılmayan çekmeceleri say</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Açılmayan çekmeceleri say",
        "id": "deney-kalan-cekmece",
        "predict": "Yirmi beş çekmeceyi açmak hangi arşivde örnekleme hatasını sıfıra indirir?",
        "do": "Örneklemi 25’e getir. Sonra arşivi 25 çekmeceye indir.",
        "observe": "Yeşil çubuk kaybolurken sarı çubuk hâlâ iki puan gösterir.",
        "explain": "Her çekilişte dosyayı geri koyarsan yirmi beş seçimde aynı dosya birkaç kez çıkabilir. Tam sayımda bile yanlış puan girişi kalabilir."
      },
      {
        "title": "Tek dosya",
        "predict": "“İncelenen dosya sayısı” için 1 dosya seçildiğinde yerine koymadan standart hata için hangi değeri beklersin?",
        "do": "“İncelenen dosya sayısı” sürgüsünü ilk konuma (1 dosya) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Seçim düzeni sırasıyla okunduğunda standart hata (puan) için tabloda şu değerler görülür: Yerine koyarak → 10 puan, Yerine koymadan → 10 puan. Hesabın sonucu 10 puan.",
        "explain": "Son dosya dahil edildiğinde bütün birimler görüldüğü için örnekten örneğe değişim kalmaz. n = 25 iken yerine koyarak standart hata 2 puandır. Düzeltme √(75/99) ≈ 0,8704 olduğundan yerine koymadan hata yaklaşık 1,741 puan olur.",
        "id": "deney-tek-dosya"
      },
      {
        "title": "Arşivi paylaşmak",
        "predict": "İncelenen dosya sayısı 1 dosya yerine 25 dosya olduğunda yerine koymadan standart hata nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (1 dosya) oku. Ardından 25 dosya seçerek aynı göstergeyi karşılaştır.",
        "observe": "Yerine koymadan standart hata ilk ayarda 10 puan, 25 dosya seçildiğinde 1,7408 puan. İki durumda da hesap kuralı aynı.",
        "explain": "Önce yerine koyarak seçim için 10 / √n hesapla. Yerine koymadan çekişte bu değeri √((100 − n) / 99) ile çarp. Paydada 99 görünmesi, verilen 10 puanlık standart sapmanın yüz dosyanın tamamı üzerinde N paydasıyla tanımlanmasına bağlıdır.",
        "id": "deney-arsivi-paylasmak"
      },
      {
        "title": "Tam sayım",
        "predict": "“İncelenen dosya sayısı” için 100 dosya seçildiğinde elde edeceğin yerine koymadan standart hata hangi varsayıma bağlı kalır?",
        "do": "“İncelenen dosya sayısı” sürgüsünde 100 dosya seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "100 dosya ayarında yerine koymadan standart hata 0 puan olarak okunur. Başlangıç ayarındaki gösterge 1,7408 puan idi.",
        "explain": "Sonlu evren düzeltmesi yalnız örnekleme belirsizliğini küçültür. Bir dosyada yanlış veri girişi varsa hepsine bakmak o yanlışı düzeltmez. Sonuç rastgele seçilmiş eşit olasılıklı dosyalar içindir. İlk çekmeceden ardışık dosyalar almak aynı güvenceyi vermez.",
        "id": "deney-tam-sayim"
      }
    ]
  },
  "wow": [
    {
      "title": "Sonlu evren ve başlangıç değeri",
      "body": "“İncelenen dosya sayısı” için 1 dosya seçildiğinde yerine koymadan standart hata 10 puan. Son dosya dahil edildiğinde bütün birimler görüldüğü için örnekten örneğe değişim kalmaz."
    },
    {
      "title": "Yerine koymadan çekim ve karşılaştırma",
      "body": "n = 25 iken yerine koyarak standart hata 2 puandır. Düzeltme √(75/99) ≈ 0,8704 olduğundan yerine koymadan hata yaklaşık 1,741 puan olur."
    },
    {
      "title": "Örnekleme kesri ve yorum sınırı",
      "body": "Sonlu evren düzeltmesi yalnız örnekleme belirsizliğini küçültür. Bir dosyada yanlış veri girişi varsa hepsine bakmak o yanlışı düzeltmez. Sonuç rastgele seçilmiş eşit olasılıklı dosyalar içindir. İlk çekmeceden ardışık dosyalar almak aynı güvenceyi vermez."
    }
  ],
  "worked": {
    "title": "Arşivin dörtte biri",
    "prompt": "Yüz çekmecenin 25’ini açarsan standart hata kaç puan olur?",
    "steps": [
      "Geri koyarak seçimde 10/√25 = 2 puan bulursun.",
      "Geri koymadan seçerken 75 çekmece kapalı kalır.",
      "Düzeltme için 2’yi √(75/99) ile çarp."
    ],
    "result": "Standart hata yaklaşık 1,74 puana iner. Hangi örneklemi çekeceğimizi önceden bilmiyoruz."
  },
  "misconceptions": [
    {
      "myth": "Yüz dosyayı da sayınca her türlü hata kaynağı yok olur.",
      "truth": "Son dosya dahil edildiğinde bütün birimler görüldüğü için örnekten örneğe değişim kalmaz. İlk çekişte geri koyma seçeneği sonucu henüz değiştiremez."
    },
    {
      "myth": "Örnekleme kesri ne olursa olsun yerine koyma işlemi önemsizdir.",
      "truth": "Sonlu evren düzeltmesi yalnız örnekleme belirsizliğini küçültür. Bir dosyada yanlış veri girişi varsa hepsine bakmak o yanlışı düzeltmez. Sonuç rastgele seçilmiş eşit olasılıklı dosyalar içindir. İlk çekmeceden ardışık dosyalar almak aynı güvenceyi vermez."
    }
  ],
  "glossary": [
    {
      "term": "Sonlu evren",
      "definition": "Üyeleri belirli ve sayısı sınırlı topluluk."
    },
    {
      "term": "Yerine koymadan çekim",
      "definition": "Bir birim seçildikten sonra aynı örneğe yeniden giremez."
    },
    {
      "term": "Örnekleme kesri",
      "definition": "Çekilen birim sayısının evren büyüklüğüne oranı."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Aynı örneklem büyüklüğünü yüz dosyalık ve on bin dosyalık iki arşive uygula. Seçim oranları büyük ölçüde farklı olduğundan düzeltmenin iki arşivde eşit olmamasını beklersin. Standart sapmanın N ya da N−1 paydasıyla tanımlanması eşitlikte kullanılan çarpanı değiştirir."
    ],
    "topics": [
      "Sonlu evren",
      "Yerine koymadan çekim",
      "Örnekleme kesri"
    ]
  },
  "quiz": [
    {
      "question": "Eksiksiz bir sayımda hangi belirsizlik ortadan kalkar?",
      "options": [
        "Eski dosyalardaki ölçme hatası",
        "Yanlış yazılan puanlar",
        "Örnek seçiminin yarattığı değişkenlik"
      ],
      "answer": 2,
      "explanation": "Bütün dosyalar ortalamaya birer kez girer. Hangi dosyayı önce gördüğün sonucu değiştirmez."
    },
    {
      "question": "Yalnız bir dosya seçilince iki düzen nasıl karşılaştırılır?",
      "options": [
        "Aynı standart hatayı verirler",
        "Yerine koymak hatayı sıfırlar",
        "Düzeltme 0,5 olur"
      ],
      "answer": 0,
      "explanation": "İlk çekişte geri koyma seçeneği sonucu henüz değiştiremez."
    },
    {
      "question": "Dosyaların tümünde aynı yazım hatası varsa hangi unsur bunu ortadan kaldırır?",
      "options": [
        "Karekök almak",
        "Kaynağa dönüp veri düzeltmek",
        "Örnekleme kesrini büyütmek"
      ],
      "answer": 1,
      "explanation": "Sistematik yanlış kaydı daha çok saymak hatayı düzeltmez. Kaynakla karşılaştırma gerekir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Sonlu evren ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Yerine koymadan çekim yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson01",
      "title": "Penn State · Estimating population mean and total",
      "note": "Sonlu bir evrenden seçim ve ortalamanın örnekleme varyansını ele alır."
    },
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson06",
      "title": "Penn State · Stratified sampling",
      "note": "Tabaka paylarının tahmine ve varyansa nasıl katıldığını açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Son çekmeceyi açınca belirsizliğin hangi kısmı kaybolur?",
    "intro": "Bir müzede dosyaların ortalama puanını istiyorsun. Her çekmecede tek dosya var. Rastgele açtıklarının kulpuna bir işaret bıraksan aynı çekmeceyi yeniden seçmenin önüne geçebilirsin. Bu işaret hesabı nasıl etkiler?",
    "lens": "Açılmış çekmece sayısını izle. Yirmi beş çekmecede durmakla arşivin tamamına ulaşmak arasında hangi çubuğun boyu sıfıra iniyor?",
    "practice": "Aynı sayıda çekmece aç",
    "takeaway": "Sonlu bir evrenden rastgele ve yerine koymadan seçim yaparken örneklem evreni kapladıkça olası örneklem ortalamaları arasındaki fark azalır."
  },
  "moments": {
    "100 çekmece": {
      "at": 500,
      "question": "Yolun yarısında kaç dosya daha seçilebilir?",
      "description": "Yüz dosyanın ellisi örneklemde. Kalan elli dosya seçilmezse ortalama hâlâ çekilişe bağlıdır."
    },
    "25 çekmece": {
      "at": 950,
      "question": "Seçim bitmek üzereyken neden hâlâ kapalı çekmeceler var?",
      "description": "Bu kez en çok 25 dosya seçiyorsun. Bu sınır arşivin yalnız dörtte birini kapsıyor."
    }
  }
};
