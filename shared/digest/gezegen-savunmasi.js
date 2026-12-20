window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gezegen-savunmasi"] = {
  "slug": "gezegen-savunmasi",
  "predict": "Uydu bir tam tur atıp çemberin tepesine döndüğünde hız oku hangi yöne, ivme oku hangi yöne bakacak?",
  "transfer": {
    "prompt": "Bir tur sonunda ilk hızına dönen uydu bütün tur boyunca ivmesiz miydi?",
    "answer": "Hayır. Tam turdaki toplam hız değişimi sıfırdır. Her kısa aralıkta hızın yönü değiştiği için o anlarda ivmesi vardır."
  },
  "title": "Gezegen Savunması: Newton'un Topuyla Yörünge",
  "field": "Oyun",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Sürati değişmeyen bir uydu nasıl ivmelenir? Dönüşü 90° seçip yönü değiştir. Sonra deneyi 180° konumunda tekrarla.",
  "moments": {
    "Saat yönünde": {
      "at": 250,
      "question": "Uydu aşağı doğru giderken ivmenin sola bakmasını çemberin merkeziyle nasıl ilişkilendirirsin?",
      "description": "Uydu çemberin sağında. Hız aşağıya, ivme sola bakıyor."
    },
    "Saat yönünün tersine": {
      "at": 250,
      "question": "Çeyrek turda uydu solda. Merkez ve teğet, iki okun yönünü nasıl belirliyor?",
      "description": "Uydu çemberin solunda. Hız aşağıya, ivme sağa bakıyor."
    }
  },
  "hook": "Sürati değişmeyen bir uydu nasıl ivmelenir? Çemberin en tepesindeki iki uydu aynı anda yola çıkıyor. Birini sağa, ötekini sola gönder. Çeyrek tur sonra ikisinin burnu da aşağı bakar. Şimdi yörüngelerinin nereye kıvrıldığına bak.",
  "bigIdea": "Hızın yönü de değişebilir. Düzgün çembersel harekette hız çembere teğettir. İvme her an merkeze yönelir ve hızın doğrultusuna diktir.",
  "story": [
    "Gece gökyüzünde bir ışık noktasını izlediğini düşün. Eşit aralıklarla çekilmiş görüntülerde noktanın geçtiği yerlere birer işaret koy. İşaretler çember üzerinde eşit aralıklara düşebilir. Bu sana süratin sabit olduğunu söyler. Yönü görmek içinse bir işaretten bir sonrakine doğru bir ok çizmelisin.",
    "Şimdi her oku yönünü ve boyunu koruyarak boş bir kâğıtta aynı başlangıç noktasına taşı. Soldaki şekil uydunun nerede olduğunu, sağdaki şekil o anda nasıl hareket ettiğini anlatır. İkinci çemberi uzaydaki başka bir yörünge sanmamak için eksenlerin birimlerini sor. İlki uzunluk, ikincisi hız birimleriyle ölçülür.",
    "Bir turu dört eşit süreye böl. İlkinde uydunun hangi yandan geçtiği iki koşulda değişir. Yarım turun sonunda ise iki uydu da çemberin en altındadır. Aynı anda aynı konuma gelen iki cismin bundan sonraki hareketini ayırmak için bir fotoğraf daha çekmen ya da hızlarını bilmen gerekir."
  ],
  "core": [
    {
      "heading": "Bir anlık düz yol",
      "body": "Uyduyu bulunduğu yerde çemberden serbest bıraktığını düşün. Üzerine başka kuvvet etki etmezse o andaki hızını koruyarak teğet boyunca ilerler. Yörüngede kalan uydu ise bu düz yoldan sürekli merkeze doğru sapar.",
      "more": "Bağıntıyı ayrıntılı incele",
      "further": [
        "<strong>Bir çember, iki ayrı soru</strong>",
        "Merkezden uyduya uzanan çizgi konumu, turkuaz ok anlık hızı gösterir. Kısacık bir süre boyunca konumun nasıl değişeceğini hız okundan tahmin edersin. Tam dairesel harekette yarıçap sabit kaldığı için hız her an o yarıçapa diktir.",
        "v = 2πr / T"
      ]
    },
    {
      "heading": "İki hız okunu çıkar",
      "body": "Çemberin tepesinde sağa ilerleyen bir uyduyu biraz önce ve biraz sonra düşün. İlk okun yukarı, ikincisinin aşağı bileşeni var. Eşit süreler seçersen yatay bileşenler eşittir. Son hızdan ilkini çıkarınca yatay fark sıfır, düşey fark aşağı yönlü olur.",
      "formula": "a = lim<sub>Δt→0</sub> Δv / Δt"
    },
    {
      "heading": "İvmenin büyüklüğünü bul",
      "body": "Bir sürede yarıçap küçük bir açı kadar dönünce hız oku da aynı açı kadar döner. Açı radyan cinsinden Δθ ise hız ucunun çizdiği yay vΔθ olur. Küçük açılarda bu uzunluk hız farkının büyüklüğüne yaklaşır. Δθ/Δt yerine v/r yazdığında merkezcil ivmeyi elde edersin.",
      "formula": "a = v² / r<br>GM/r² = v²/r  ⇒  v = √(GM/r)"
    },
    {
      "heading": "Daireden elipse",
      "body": "Dairesel yörüngede çekim her an hıza diktir. Elipste ise uydu yaklaşıp uzaklaşabilir. Merkeze yaklaşırken hızlanır, uzaklaşırken yavaşlar. İdeal iki cisim modelinde özgül mekanik enerji sabittir. Aynı yarı büyük eksene sahip elipslerde aynı uzaklıktaki süratler eşittir.",
      "formula": "ε = v²/2 − GM/r = −GM/(2a)<br>v² = GM(2/r − 1/a)",
      "formulaNote": "Burada a yarı büyük eksendir. Önceki bölümdeki ivme simgesiyle karıştırma."
    },
    {
      "heading": "Daha geniş bir yörünge",
      "body": "Sürat formülünü bir turun uzunluğuyla birleştir. Yarıçap dört katına çıktığında gidilecek yol dört katına çıkar, sürat yarıya iner. Bu yüzden tur süresi sekiz katına çıkar. Kepler’in üçüncü yasası aynı ilişkiyi elipsin yarı büyük ekseni için verir.",
      "formula": "T² = 4π²a³/(GM)",
      "more": "Ek çözüm ve oyun alıştırması",
      "further": [
        "<strong>Tur süresinin ölçeği</strong>",
        "Aynı gezegen çevresinde dairesel yörüngede dolanan iki uydudan biri merkezden ötekinin dokuz katı uzakta. İçteki uydunun turu iki saatse dıştaki kaç saatte döner?",
        "Çemberin uzunluğu yarıçapla doğru orantılı. Dıştaki uydu dokuz kat yol alır.",
        "Sürat yarıçapın kareköküyle ters orantılı. Dıştaki uydunun sürati içtekinin üçte biridir.",
        "Süre oranı 9 / (1/3) = 27. Kepler yasasıyla da 9 üzeri 3/2 aynı değeri verir.",
        "Dıştaki uydu 2 × 27 = 54 saatte bir tur atar.",
        "<strong>Çeyrek tur</strong>",
        "Saat yönünde ilerleyen uydu sağ uçta hangi yöne gider?",
        "Zaman çubuğunu %25’e taşı. Önce yarıçapı, sonra ona dik oku bul.",
        "Turkuaz ok aşağı, mercan rengi ok sola bakar.",
        "Sağ uçta çemberin merkezi soldadır. Hız bu noktadaki düşey teğet boyunca ilerler."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#teget-ve-merkez\">Dönüşte hız okunu izle</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Dönüşte hız okunu izle",
        "id": "deney-newton-un-topu-dusmek-nerede-biter",
        "predict": "Çeyrek tur sonra iki uydu neden aynı yöne gidip farklı yönlere ivmeleniyor?",
        "do": "Dönüşü 90° seçip yönü değiştir. Sonra deneyi 180° konumunda tekrarla.",
        "observe": "Çeyrek turda hız okları aynı yöne bakar. Yarım turda ise uydu aynı noktaya gelirken hız okları ters yönlere bakar.",
        "explain": "Üstteki küçük işaret başlangıcı gösterir. Turkuaz ok hız, sarı ok ivmedir. 90° iki ok arasındaki açıdır."
      },
      {
        "id": "deney-kepler-in-ucuncu-yasasini-kendi-olcumunle-sina",
        "title": "Aynı anda karşı uçlar",
        "predict": "Yönü değiştirip aynı çeyrek turu izlediğinde uydular aynı yerde mi?",
        "do": "Koşulları %25 konumunda karşılaştır. İki uydunun merkeze göre yerlerini işaretle.",
        "observe": "Biri sağda, diğeri solda. İki hız da aşağıya bakıyor.",
        "explain": "Eşit süre, eşit konum anlamına gelmez. Doğru bir yön karşılaştırması için iki cismin nerede olduğunu da belirt."
      },
      {
        "id": "deney-kacis-esigi-ve-yonun-onemsizligi",
        "title": "Alt noktada buluşma",
        "predict": "Yarım tur sonra iki hız okunu üst üste koyabilir misin?",
        "do": "İlerlemeyi %50’ye getir. Koşullar arasında geçerken ivme okunu izle.",
        "observe": "Aşağıdaki ortak noktada iki ivme de yukarı doğru. Hızlar ters yönlü.",
        "explain": "Aynı noktada yarıçap da merkez de aynıdır. Hızın yönünü ise o noktaya hangi taraftan geldiğin belirler."
      },
      {
        "id": "deney-oyunda-asteroide-sirtini-donerek-ates-et",
        "title": "Hızın ucundaki halka",
        "predict": "Sağdaki iz neden merkezden uzaklaşıp yakınlaşmıyor?",
        "do": "Her iki koşulda da ilk ve son çeyreğin turkuaz oklarını karşılaştır.",
        "observe": "Okun ucu merkezden hep aynı uzaklıkta kalır. İz bir çemberdir.",
        "explain": "Hız oku değişse de boyu değişmez. Uçtaki çemberin yarıçapı yörünge yarıçapını değil sürati temsil eder."
      }
    ]
  },
  "wow": [
    {
      "title": "Tam turda iki ortalama",
      "body": "Bir tur bittiğinde başlangıç noktasına döndüğün için yer değiştirmen sıfırdır. Ortalama hızın sıfır, ortalama süratin ise 2πr/T olur."
    },
    {
      "title": "Hız uzayında çember",
      "body": "Konum düzlemindeki çemberin yarıçapını iki katına çıkarırsan hız düzlemindeki çember küçülür. Aynı gezegen için yeni sürat eskisinin 1/√2 katıdır."
    },
    {
      "title": "84 dakika yalnızca yoğunluğa bakar",
      "body": "Yüzeyi sıyıran dairesel yörüngenin periyodu T = 2π√(R³/GM)'dir. Kütleyi yoğunlukla yazarsan yarıçap sadeleşir: T = √(3π/(Gρ)). Dünya'nın ortalama yoğunluğu (5514 kg/m³) için bu 84.3 dakikadır. Aynı yoğunlukta bir çakıl taşının da, dev bir gezegenin de yüzeyine teğet turu 84 dakika sürerdi. Sayfanın zaman birimi τ, işte bu sürenin 2π'de biridir."
    }
  ],
  "worked": {
    "title": "Sağ ve sol uç",
    "prompt": "Üst noktadan ters yönlerde yola çıkan eşit süratli iki uydu çeyrek tur sonra ne yapar?",
    "steps": [
      "Saat yönünde giden sağ uca varır. Merkez onun solundadır.",
      "Öteki sol uca varır. Merkez onun sağındadır.",
      "İki uydu da çemberin alt yarısına geçmek üzeredir. Hızları aşağı yönlüdür."
    ],
    "result": "Hızları aynı, merkezcil ivmeleri zıt yönlüdür. Hız oku tek başına merkezin nerede olduğunu söylemez."
  },
  "misconceptions": [
    {
      "myth": "Sabit sürat, sıfır ivme demektir.",
      "truth": "Eşit uzunluktaki iki ok farklı yönleri gösterdiğinde farkları sıfır olmaz. Daire boyunca tam da bu gerçekleşir."
    },
    {
      "myth": "Merkeze doğru ivmelenen her cisim merkeze yaklaşır.",
      "truth": "Tam dairesel harekette hızın yarıçap doğrultusundaki bileşeni sıfırdır. İvme hareketi büker ve merkezden uzaklık değişmez."
    }
  ],
  "glossary": [
    {
      "term": "Dairesel hız (v_c)",
      "definition": "Belirli bir uzaklıkta çember yörüngede kalmak için gereken yatay hız, √(GM/r); namluda 0.953 R/τ."
    },
    {
      "term": "Kaçış hızı (v_e)",
      "definition": "Özgül enerjiyi sıfır yapan, yönden bağımsız hız, √(2GM/r) = √2·v_c; namluda 1.348 R/τ."
    },
    {
      "term": "Özgül enerji (ε)",
      "definition": "Birim kütle başına toplam mekanik enerji, v²/2 − GM/r; işareti yörüngenin bağlı mı kaçan mı olduğunu söyler."
    },
    {
      "term": "Özgül açısal momentum (h)",
      "definition": "Birim kütle başına açısal momentum; merkezî kuvvette sabittir ve yörüngenin ne kadar basık olacağını belirler."
    },
    {
      "term": "Yarı büyük eksen (a)",
      "definition": "Elipsin uzun ekseninin yarısı; yerberi ile yerötenin ortalamasıdır ve a = −GM/(2ε) ile enerjiye bağlıdır."
    },
    {
      "term": "Yerberi ve yeröte",
      "definition": "Yörüngenin çekim merkezine en yakın ve en uzak noktaları; sayfa ikisini de merkezden ölçer, yüzeyden değil."
    },
    {
      "term": "Vis-viva denklemi",
      "definition": "Yörüngenin herhangi bir noktasındaki hızı uzaklığa ve yarı büyük eksene bağlayan enerji bağıntısı: v² = GM(2/r − 1/a)."
    },
    {
      "term": "Simplektik bütünleyici",
      "definition": "Hareket denklemlerinin faz uzayı alanını koruma özelliğini adım adım taşıyan sayısal yöntem; enerji hatası birikmez, sınırlı kalır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Dairesel yörüngede konumla hızın dikliğini bir skaler çarpımla gösterebilirsin. Konum vektörünün kendisiyle çarpımı r² sabittir. Zamana göre türev aldığında 2<span class=vec>r</span> · <span class=vec>v</span> = 0 çıkar. Bu işlemi bir kez daha uygularsan hızın karesi ile ivmenin içeriye bakan bileşeni arasındaki bağı elde edersin.",
      "Bir sayısal yöntemi sınamak için her turda yarıçapı ve özgül enerjiyi kaydet. Zaman adımını yarıya indirdiğinde bu niceliklerin ne kadar sapmaya uğradığını karşılaştır. Modelin kendi varsayımları ile hesaplamanın getirdiği hatayı böyle ayırabilirsin."
    ],
    "topics": [
      "Merkezî kuvvet ve etkin potansiyel",
      "Kepler problemi ve konik kesitler",
      "Hohmann aktarması ve Δv bütçesi",
      "Üç cisim problemi ve Lagrange noktaları",
      "Simplektik bütünleyiciler",
      "Hamilton mekaniği ve faz uzayı"
    ]
  },
  "quiz": [
    {
      "question": "Uydu çemberin en altındayken merkezcil ivme nereye bakar?",
      "options": [
        "Hızla aynı yöne",
        "Yukarı",
        "Aşağı"
      ],
      "answer": 1,
      "explanation": "Çemberin merkezi uydunun tam üstündedir. Dönüş yönü bu konumu değiştirmez."
    },
    {
      "question": "Çemberin en solunda merkeze doğru olan ivme nereye bakar?",
      "options": [
        "Sağa",
        "Aşağı",
        "Yukarı"
      ],
      "answer": 0,
      "explanation": "Çemberin merkezine gitmek için sol uçtan sağa ilerlersin."
    },
    {
      "question": "Aynı gezegen için yarıçap dört katına çıkınca dairesel yörünge süresi nasıl değişir?",
      "options": [
        "İki katına çıkar",
        "Dört katına çıkar",
        "Sekiz katına çıkar"
      ],
      "answer": 2,
      "explanation": "Yol dört katına çıkar, sürat yarılanır. Bir tur sekiz kat uzun sürer."
    }
  ],
  "next": [
    {
      "href": "kepler-yasalari.html",
      "title": "Kepler Yasaları — Gezegen Yörüngeleri",
      "why": "Yarı büyük eksen değiştiğinde tur sürelerini ölçerek Kepler yasasını sına."
    },
    {
      "href": "konik-kesitler.html",
      "title": "Konik Kesitler",
      "why": "Çemberle elips arasındaki geometrik bağı odaklar üzerinden incele."
    },
    {
      "href": "dairesel-hareket.html",
      "title": "Dairesel Hareket — Merkezcil Kuvvet",
      "why": "Merkezcil ivme ile yarıçap arasındaki ilişkiyi kuvvetler üzerinden açıkla."
    },
    {
      "href": "asteroids.html",
      "title": "Asteroids",
      "why": "Kuvvetsiz bir hareketin düz gidişini eğrisel yörüngeyle karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 13.4 Satellite Orbits and Energy",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/13-4-satellite-orbits-and-energy",
      "note": "Dairesel hız, yörünge enerjisi ve periyot; komşu bölümlerde kaçış hızı ve Kepler yasaları (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Feynman Lectures on Physics · Cilt I, Bölüm 9: Newton's Laws of Dynamics",
      "url": "https://www.feynmanlectures.caltech.edu/I_09.html",
      "note": "Feynman bir gezegen yörüngesini elle, yarım adım kaydırılmış hızlarla adım adım hesaplar; sayfadaki bütünleyicinin akrabası (İngilizce)."
    },
    {
      "title": "NASA · DART Mission Impact Changed Asteroid's Motion in Space",
      "url": "https://www.nasa.gov/news-release/nasa-confirms-dart-mission-impact-changed-asteroids-motion-in-space/",
      "note": "11 Ekim 2022 tarihli duyuru: 11 saat 55 dakikadan 11 saat 23 dakikaya, ±2 dakika; 73 saniyelik başarı eşiği (İngilizce)."
    },
    {
      "title": "Wikipedia · Newton's cannonball",
      "url": "https://en.wikipedia.org/wiki/Newton%27s_cannonball",
      "note": "Düşünce deneyinin 1728 tarihli kaynağı, özgün çizim ve Voyager Altın Plağı'ndaki yeri (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sürati değişmeyen bir uydu nasıl ivmelenir?",
    "intro": "Çemberin en tepesindeki iki uydu aynı anda yola çıkıyor. Birini sağa, ötekini sola gönder. Çeyrek tur sonra ikisinin burnu da aşağı bakar. Şimdi yörüngelerinin nereye kıvrıldığına bak.",
    "lens": "Çeyrek tur anında görüntüyü tut. Uydudan merkeze bir doğru çizdiğini düşün. Hangi ok bu doğru üzerinde kalıyor?",
    "practice": "Teğeti ve merkezi ayırt et",
    "takeaway": "Hızın yönü de değişebilir. Düzgün çembersel harekette hız çembere teğettir. İvme her an merkeze yönelir ve hızın doğrultusuna diktir."
  }
};
