window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kirinim-ve-cozunurluk"] = {
  "predict": "Açıklık en büyük değerine ulaştığında iki yıldızın ışık izleri arasında nasıl bir çukur görmeyi bekliyorsun?",
  "transfer": {
    "prompt": "İki gözlemevi aynı yıldız çiftini inceliyor. Biri 40 mm çaplı aynayla 600 nm ışıkta, öteki 30 mm çaplı aynayla 450 nm ışıkta çalışıyor. Hava ve mercek kusurlarını ihmal edersen hangi gözlemevinin Rayleigh sınırı daha küçük?",
    "answer": "İki gözlemevinde de dalga boyunun çapa oranı aynı. Birimleri metreye çevirince 600 × 10⁻⁹ / 0,040 ve 450 × 10⁻⁹ / 0,030 işlemleri 0,000015 verir. İkisinin sınırı da yaklaşık 0,0000183 radyan. Büyük aynanın sağladığı avantajı daha uzun dalga boyu dengeliyor."
  },
  "slug": "kirinim-ve-cozunurluk",
  "title": "Kırınım ve Çözünürlük: Tek Yarık, Rayleigh ve Abbe",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "İki yıldızın tek bir lekeye dönüştüğünü gör. Ayna çapıyla lekeleri ayır, ardından aynı dalga etkisini bir yarıkta ve mikroskopta araştır.",
  "hook": "Aynı yıldız çiftine bakan iki gözlemciden biri tek bir ışık lekesi görüyor, öteki iki yıldızı seçebiliyor. Aynayı değiştirseler sonuç da değişir mi?",
  "bigIdea": "Işığın açıklığın farklı noktalarından geçen parçaları bazı yönlerde birbirini güçlendirir, bazı yönlerde söndürür. Bu yayılmaya <strong>kırınım</strong> diyoruz. Bir noktanın lekesi ne kadar dar olursa komşu bir noktayı ayırt etmek o kadar kolaylaşır.",
  "story": [
    "Bir fotoğrafın üzerinde yan yana iki küçük yansıma olduğunu düşün. Yakınlaştırınca her biri birkaç piksele yayılır. Ayrıntıyı kaybetmeden fotoğrafı büyütmen için iki yansımanın ilk kayıtta birbirinden ayırt edilebilmesi gerekir.",
    "Şimdi kayıt anına dön. Bir noktanın görüntüsünü daraltmanın iki yolu var. Işığı toplayan açıklığı genişletebilir veya daha kısa dalga boyunda gözlem yapabilirsin. Önceden kaydettiğin görüntüyü büyütmek bu iki işlemin yerini tutmaz."
  ],
  "core": [
    {
      "heading": "Tek yıldızın çevresindeki karanlık halka",
      "body": "Dairesel aynada bir yıldızın görüntüsünün ortası parlaktır. İlk karanlık halkaya kadar uzanan bu bölgeye <strong>Airy diski</strong> denir. Dalga boyu λ uzadıkça disk genişler, aynanın çapı D büyüdükçe daralır.",
      "more": "Halkanın açısı nasıl bulunur?",
      "further": "Merkezden ilk karanlık halkaya kadar olan küçük açıyı radyan cinsinden yaklaşık 1,22 λ/D verir. Katsayı, açıklığın dairesel olmasından gelir. Bir radyan yaklaşık 206 265 yay saniyesidir. Çift yıldızın küçük aralığını yay saniyesi (″) ile ifade etmek kullanışlıdır.",
      "formula": "θ ≈ 1,22 λ / D",
      "formulaNote": "Oran almadan önce λ ve D için aynı uzunluk birimini kullan.",
      "advancedFormula": true
    },
    {
      "heading": "İki görüntüyü karşılaştır",
      "body": "<strong>Rayleigh ölçütünde</strong> eş parlaklıktaki iki bağımsız noktanın ayırt edilme sınırı, birinin merkezinin ötekinin ilk karanlık halkasına gelmesidir. İki merkezin açısal uzaklığı bu değere eşit ya da daha büyükse ölçüt sağlanır.",
      "more": "Eğriyi nasıl okumalı?",
      "further": "Her yıldız için ayrı bir şiddet eğrisi çiz ve aynı açıdaki değerleri topla. Yıldızlar birbirinden bağımsız olduğu için kararlı bir faz ilişkisi yoktur. Ölçtüğün toplam şiddet, iki kaynağın ayrı ayrı ürettiği şiddetlerin toplamıdır."
    },
    {
      "heading": "Daireyi bir yarıkla değiştir",
      "body": "Genişliği a olan uzun, dar bir yarığı tek renkli ışıkla aydınlat. Uzakta merkezde aydınlık bir şerit, iki yanında karanlık çizgiler belirir. Yarığı daralttığında merkez şeridi genişler.",
      "more": "Bir karanlık çizgiden ötekine",
      "further": "Merkezden ilk karanlık çizgiye açıyı θ, ekran uzaklığını L ile göster. Düz ekrandaki tek taraflı mesafe y = L tan θ olur. Küçük açılarda y ≈ Lλ/a yazabilirsin. Ortadaki şeridin iki yanını da sayarsan genişlik 2y olur.",
      "formula": "sin θ = λ/a   ·   β = πa sin θ/λ   ·   I/I₀ = (sin β/β)²",
      "formulaNote": "Uzak alan deseninde I₀ merkezdeki ışık şiddetidir. İlk sıfır β = π değerinde görülür. Merkezde β sıfıra yaklaşırken oran 1’e yaklaşır.",
      "advancedFormula": true
    },
    {
      "heading": "Mikroskopta hangi ayrıntıyı arıyorsun?",
      "body": "Objektifin ışık topladığı açı ve ortamın kırılma indisi, <strong>sayısal açıklığı</strong> (NA) belirler. Daha büyük NA, daha ince ayrıntıları seçmeyi sağlar. Tekrarlanan bir çizgi desenini çözmekle iki noktayı ayırmak farklı ölçütler gerektirir.",
      "more": "Abbe ve Rayleigh değerlerini yan yana oku",
      "further": "NA = n sin u bağıntısında n ortamın kırılma indisi, u ışık konisinin yarı açısıdır. İdeal mikroskopta uygun aydınlatmayla ayırt edilebilen çizgi deseninin en küçük periyodu için Abbe sınırını, bağımsız iki nokta için Rayleigh ölçütünü kullan.",
      "formula": "d<sub>Abbe</sub> = λ/(2 NA)   ·   d<sub>Rayleigh</sub> ≈ 0,61 λ/NA",
      "formulaNote": "Burada uzunluklar görüntü düzlemine paralel yönde ve örnek üzerinde ölçülür.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#cift-yildiz'>Yıldız çiftinde</a> gördüğün etkiyi dar bir yarıkta ve mikroskopta ara. Her denemede önce karşılaştıracağın iki büyüklüğün birimlerini kontrol et.",
    "experiments": [
      {
        "title": "Ekran uzaklaşırsa",
        "predict": "Yarık aynı kalırken ekranı iki kat uzağa taşırsan hangi büyüklük sabit kalır, ilk karanlık çizginin açısı mı yoksa merkezden uzaklığı mı?",
        "do": "<a href='#tek-yarik'>Tek yarık</a> bölümünde başlangıç değerleriyle başla. Ekran uzaklığını 1,5 m’den 3 m’ye getir.",
        "observe": "Açı yaklaşık 11 mrad olarak kalır. İlk karanlık çizgi merkezden 16,5 mm uzaktayken 33 mm uzağa gider. Merkez şeridinin genişliği de yaklaşık 33 mm’den 66 mm’ye çıkar.",
        "explain": "Yarık genişliği ve dalga boyu açıyı belirler. Ekran uzaklığı bu açının düzlemde kaç milimetreye karşılık geldiğini değiştirir."
      },
      {
        "title": "Yıldızların rengini değiştir",
        "predict": "Aynı çapta 10″ aralığı ayırabilen bir teleskop 7″ aralıkta kırmızı ışıkla da yeterli olacak mı?",
        "do": "<a href='#rayleigh'>Rayleigh deneyinde</a> çapı 20 mm ve aralığı 7″ seç. Dalga boyunu 550 nm’den 700 nm’ye getir.",
        "observe": "Sınır yaklaşık 6,92″ iken 8,81″ olur. Aynı çift önce ölçütü karşılarken ikinci denemede sınırın altında kalır.",
        "explain": "Uzun dalga boyu ilk karanlık halkanın açısını büyütür. Yıldızların açısal aralığı değişmese de parlak diskler daha çok örtüşür."
      },
      {
        "title": "Aralığı 350 nm olan iki nokta",
        "predict": "550 nm ışıkta, sayısal açıklığı 0,65’ten 1,30’a çıkarırsan iki noktayı ayırt etmek kolaylaşır mı?",
        "do": "<a href='#abbe'>Mikroskopta</a> aralığı 350 nm’de tut. NA değerini değiştirirken iki eşiği ve şiddet eğrisini birlikte izle.",
        "observe": "Abbe sınırı yaklaşık 423,1 nm’den 211,5 nm’ye, Rayleigh sınırı 516,2 nm’den 258,1 nm’ye iner. 350 nm aralık ikinci denemede iki sınırı da aşar.",
        "explain": "Sayısal açıklık arttığında her bir noktanın görüntüsü daralır. 1’den büyük NA değeri için objektif ile örnek arasında kırılma indisi yeterince yüksek bir ortam gerekir."
      },
      {
        "title": "Mikrometreyle nanometreyi buluştur",
        "predict": "Yarığın genişliği 50 mikrometre, ışığın dalga boyu 550 nanometre. İlk karanlık çizginin açısını hangi oran verir?",
        "do": "<a href='#kirinim-minimum-atolyesi'>Atölyeye</a> ilk tahminini ve birim dönüşümünü yaz. Ardından atölye değerlerini laboratuvarda aç.",
        "observe": "50 µm, 50 000 nm eder. sin θ = 550 / 50 000 = 0,011 bulunur. Açı yaklaşık 11 mrad.",
        "explain": "Tek yarığın ilk minimumu için β = π gerekir. Buradan a sin θ = λ çıkar. Dairesel açıklığın 1,22 katsayısı bu hesapta kullanılmaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir ışık demetinin karanlık bıraktığı yer",
      "body": "Bir açıklıktan geçen ışık, bazı yönlerde kendi kendini söndürebilir. Birinci minimumdaki yolu ikiye bölüp eşleri karşılaştırırsan yarım dalga farkını görebilirsin."
    },
    {
      "title": "Bir ekran büyürken açı aynı kalır",
      "body": "Uzak alan koşulları sağlandığında ekranı iki kat uzağa taşırsan iki karanlık çizgi arasındaki uzaklık iki katına çıkar. Bu, yıldızları ayırt etme gücünü artırmaz."
    },
    {
      "title": "Sıvı ne işe yarar?",
      "body": "Aynı ışık konisi için kırılma indisi arttıkça sayısal açıklık büyür. Uygun objektifle birlikte kullanılan daldırma sıvısı daha küçük aralıkları seçmeye yardım eder."
    }
  ],
  "worked": {
    "title": "Bir ayna, bir çift yıldız",
    "prompt": "Ayna çapı 20 mm, gözlenen ışığın dalga boyu 550 nm. Merkezleri 10 yay saniyesi aralıklı iki eş parlaklıkta yıldız Rayleigh ölçütüne göre ayrılır mı?",
    "steps": [
      "Çapı ve dalga boyunu metreyle yaz. 20 mm = 0,020 m ve 550 nm = 0,00000055 m.",
      "İlk karanlık halkanın açısını bul. 1,22 × 0,00000055 / 0,020 = 0,00003355 radyan.",
      "Yıldızların aralığı ile aynı birime geç. 0,00003355 × 206 265 ≈ 6,92 yay saniyesi.",
      "10″, 6,92″ değerinden büyük. Aralık, sınırın yaklaşık 1,45 katı."
    ],
    "result": "İdeal koşullarda iki yıldız Rayleigh ölçütünü karşılar. Bir sonraki yıldız çifti daha yakın. Onları da ayırabilmek için ne kadar büyük bir ayna gerekir?"
  },
  "misconceptions": [
    {
      "myth": "Tek bir yarıkta girişim olamaz.",
      "truth": "Yarığın farklı bölgelerinden gelen dalgalar da girişim yapar. Çift yarık deneyinde iki yarığın merkezleri arasındaki uzaklık ayrıca saçakların aralığını belirler."
    },
    {
      "myth": "Yarığı daraltırsam ekrandaki aydınlık şerit de daralır.",
      "truth": "Uzak alanda sin θ = λ/a. Yarık daraldığında ilk karanlık çizgi merkezden uzaklaşır."
    },
    {
      "myth": "Abbe sınırını aşınca iki nokta mutlaka Rayleigh ölçütünü de karşılar.",
      "truth": "Çizgi deseninin periyodu için λ/(2 NA) ile iki bağımsız nokta için 0,61 λ/NA aynı sayı değildir. Ölçütü gözlemine göre seç."
    }
  ],
  "glossary": [
    {
      "term": "Kırınım",
      "definition": "Dalganın bir açıklıktan geçerken ya da engelin çevresinden yayılırken sergilediği yön dağılımı."
    },
    {
      "term": "Fraunhofer kırınımı",
      "definition": "Uzak alanda veya uygun bir merceğin odak düzleminde gözlenen kırınım deseni."
    },
    {
      "term": "β (beta)",
      "definition": "Tek yarıkta yönü ve yarık genişliğini dalga boyuyla ilişkilendiren boyutsuz değişken. β = πa sin θ/λ."
    },
    {
      "term": "Airy diski",
      "definition": "İdeal dairesel açıklıkta bir noktanın görüntüsünün ilk karanlık halkayla çevrili aydınlık merkezi."
    },
    {
      "term": "Rayleigh ölçütü",
      "definition": "Bir noktanın merkezi diğerinin ilk karanlık halkasına geldiğinde ayırma sınırını tanımlayan kural."
    },
    {
      "term": "Sayısal açıklık (NA)",
      "definition": "Kırılma indisi n ile objektifin topladığı ışık konisinin yarı açısının sinüsünün çarpımı."
    },
    {
      "term": "Abbe sınırı",
      "definition": "Klasik bir mikroskopta uygun aydınlatmayla ayırt edilebilen en küçük yanal desen periyodu için λ/(2 NA) değeri."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Uzak alandaki dalganın karmaşık genliği, açıklıktaki alanın Fourier dönüşümüyle ilişkilidir. Şiddeti bulmak için bu genliğin mutlak değerinin karesini alırsın. Dikdörtgen yarıkta sin β/β, dairesel açıklıkta bir Bessel fonksiyonu ortaya çıkar.",
      "Bir çift yıldızın eğrisini oluşturmak için tek yıldızın şiddet desenini iki ayrı konuma kaydırıp topladın. Bu işlem, birbirinden bağımsız birçok noktayla kurulan bir görüntünün nasıl oluştuğuna da ışık tutar."
    ],
    "topics": [
      "Fourier optiği",
      "Nokta yayılım fonksiyonu",
      "Bessel fonksiyonları"
    ]
  },
  "quiz": [
    {
      "question": "Uzak alanda yarık genişliği ve ekran uzaklığı aynı anda iki katına çıkıyor. Dalga boyu sabit ve açılar küçük. Merkez şeridinin genişliği yaklaşık nasıl değişir?",
      "options": [
        "Yarıya iner.",
        "İki katına çıkar.",
        "Aynı kalır."
      ],
      "answer": 2,
      "explanation": "2y ≈ 2Lλ/a bağıntısında L ve a aynı oranda değişir. Açı küçülse bile ekrandaki genişlik yaklaşık aynı kalır."
    },
    {
      "question": "Bir yıldız çiftinin aralığı 8″. Mevcut teleskobun Rayleigh sınırı 12″. Aynı dalga boyunda çapı iki katına çıkarırsan ne olur?",
      "options": [
        "Sınır 6″ olur, iki yıldız ayrılır.",
        "Sınır 24″ olur, yıldızlar birleşir.",
        "Sınır 12″ kalır, yalnız parlaklık değişir."
      ],
      "answer": 0,
      "explanation": "Sınır çapla ters orantılıdır. 8″ aralık yeni 6″ sınırından büyüktür."
    },
    {
      "question": "Mikroskopta Abbe sınırı 400 nm, Rayleigh sınırı 488 nm. Aralığı 450 nm olan iki bağımsız nokta için hangi yorum doğrudur?",
      "options": [
        "İki sınır da aşılır.",
        "Noktalar Rayleigh ölçütünü karşılamaz.",
        "450 nm, Abbe sınırının altında kalır."
      ],
      "answer": 1,
      "explanation": "450 nm, 400 ile 488 arasındadır. İki noktanın aralığını 488 nm ile karşılaştırmak gerekir."
    }
  ],
  "next": [
    {
      "href": "klasik-girisim.html",
      "title": "Young'un Çift Yarık Deneyi: Işığın Girişimi",
      "why": "Bir yarığa ikincisini ekle ve aydınlık saçakların aralığını izle."
    },
    {
      "href": "optik-yansima-kirilma.html",
      "title": "Işığın Yansıması ve Kırılması: Snell, Fresnel ve Tam İç Yansıma",
      "why": "Sayısal açıklıkta ortamın rolünü kırılma üzerinden incele."
    },
    {
      "href": "elektromanyetik-dalgalar-ve-polarizasyon.html",
      "title": "Elektromanyetik Dalgalar ve Polarizasyon: Malus, Brewster, Dalga Plakaları",
      "why": "Işığın dalga oluşunu bu kez kutuplanma üzerinden gözle."
    },
    {
      "href": "mercek-isinlari.html",
      "title": "İnce Mercekler: Işın Diyagramı ve Görüntü Oluşumu",
      "why": "Işın çiziminde tek noktaya odaklanan ışığın gerçek görüntüsüyle bağlantı kur."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · 4.5 Circular Apertures and Resolution",
      "url": "https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution",
      "note": "Dairesel açıklıkta kırınım ve Rayleigh ölçütünün görsel açıklaması."
    },
    {
      "title": "Feynman Lectures · Vol. I, Ch. 30: Diffraction",
      "url": "https://www.feynmanlectures.caltech.edu/I_30.html",
      "note": "Kırınım integralinin fikri ve açıklıktan yayılan dalganın yön dağılımı; girişim bölümünün devamı (İngilizce)."
    },
    {
      "title": "Wikipedia · Rayleigh criterion",
      "url": "https://en.wikipedia.org/wiki/Rayleigh_criterion",
      "note": "İki noktanın çözünürlük tanımı ve 1,22 λ/D ölçeği (İngilizce)."
    },
    {
      "title": "Wikipedia · Abbe diffraction limit",
      "url": "https://en.wikipedia.org/wiki/Abbe_diffraction_limit",
      "note": "d_min = λ/(2 NA) ve mikroskop çözünürlük tarihi (İngilizce)."
    },
    {
      "title": "MIT OCW · 8.03 Physics III: Vibrations and Waves",
      "url": "https://ocw.mit.edu/courses/8-03-physics-iii-vibrations-and-waves-fall-2004/pages/lecture-notes/",
      "note": "Dalga optiği ve kırınım notları; Fraunhofer düzeni (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Daha geniş": {
      "at": 500,
      "question": "Beyaz işaretin iki yanında turkuaz eğri yükseliyor mu? Işık şeridinde bunun karşılığı nerede?",
      "description": "Beyaz noktada bir çukur var. Işık şeridinde iki parlak bölgenin arasında daha sönük bir aralık görülüyor."
    },
    "Daha yakın": {
      "at": 500,
      "question": "İki ince eğrinin tepe noktaları ayrı. Toplam ışığı gösteren turkuaz eğride kaç ana tepe seçebiliyorsun?",
      "description": "İki kaynak aynı açıklıkta daha fazla örtüşüyor. Beyaz işaret ortadaki tek ana tepenin üstünde. Işık şeridinde araya karanlık bir çizgi girmiyor."
    }
  },
  "reading": {
    "question": "Gökte iki yıldız varken neden tek bir leke görebilirsin?",
    "intro": "Bir yıldızın ışığı teleskopta küçük bir diske yayılır. Yanındaki yıldızın ışığı da öyle. Diskler üst üste geldiğinde iki kaynağı seçmek zorlaşır. Bu kez yıldızlar yerinde kalsın, yalnızca teleskobun açıklığı değişsin.",
    "lens": "Açıklık büyürken ışık lekelerinin tam ortasına bak. Alttaki eğride bir tepe mi görüyorsun, aralarında çukur olan iki tepe mi?",
    "practice": "Yıldız çiftini ayıracak açıklığı bul",
    "takeaway": "İki yıldızı ayırmak için önce her birinin ışığının ne kadar yayıldığına bak. Dalga boyu aynıyken daha geniş bir açıklık daha dar bir leke verir. Bir çözünürlük değeri okurken hangi ölçütün, hangi görüntü için kullanıldığını da sor."
  }
};
