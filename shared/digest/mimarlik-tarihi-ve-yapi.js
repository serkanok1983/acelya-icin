window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mimarlik-tarihi-ve-yapi"] = {
  "predict": "Sarkan zincirin biçimi çevrildiğinde kırmızı noktanın iki mesnet arasındaki doğruya uzaklığı ne olacak?",
  "transfer": {
    "prompt": "Bir taş köprünün kemerini çizerken yalnızca üst üste binen düşey yükleri gösterdin. Kemerin iki ucundaki ayakları anlamak için hangi kuvveti daha göstermelisin?",
    "answer": "Taşlar arasındaki basınç kuvveti kemer boyunca yön değiştirir. Kemerin uçlarında bu kuvvetin yatay bir bileşeni vardır ve ayakları dışa doğru iter. Ayakların bu itkiye nasıl karşı koyduğunu çizime eklemelisin."
  },
  "slug": "mimarlik-tarihi-ve-yapi",
  "title": "Mimarlık Tarihi ve Yapı: Taşı Ayakta Tutan Biçim",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir zinciri ters çevirerek kemerin yük yolunu araştır. Ardından kubbe kesitleri ve bir tapınak cephesi üzerinden ölçünün hangi iddiayı desteklediğini sına.",
  "hook": "Bir taş kemerin tepesinden aşağı doğru düşen bir çizgi hayal et. Taşlar ortada asılı dururken yük iki yandaki ayaklara nasıl ulaşıyor?",
  "bigIdea": "Asılı zincirin ters biçimi, aynı yük dağılımı altında basınçla dengelenebilecek bir kemeri düşünmeyi sağlar. Yapının kesitiyle yük yolunu karşılaştır. Bir kubbeye geçtiğinde yatay halkaların da hesaba katılması gerekir.",
  "story": [
    "İki eşit yükseklikteki noktaya bir zincirin uçlarını as. Zincir ortada sarkar. En alt halkasına bir ip bağladığını düşün. Şimdi zincirin fotoğrafını baş aşağı çevir. İşaretlediğin halka, yeni biçimin en üstüne çıktı. Taş ustası bu çizgiye baksa bir kemer görebilir. Peki zincirin çekilerek aldığı biçim, birbirine basan taşlara neden yol göstersin?",
    "Robert Hooke’un zincir benzetmesinde anahtar, her noktada kuvvetlerin nasıl dengelendiğidir. Asılı zincirde bir halkayı iki komşusu yukarı doğru çeker. Ters görüntüde onun yerindeki taşa iki komşusu aşağıdan destek verir. Yüklerin dağılımını da koruduğunda bu iki denge birbirinin karşılığıdır. Şimdi kemerin bir yanına fazladan yük ekle. Eski fotoğrafın verdiği eğri hâlâ iyi bir kılavuz mu?",
    "Bu soruyu kubbeye taşımak için Roma’daki Pantheon’u düşün. Kubbe tepesinde bir göz, yani dairesel bir açıklık var. Yapıyı ortadan kesersen iki yanda birer eğri görürsün. Yukarıdan bakınca bir de gözü ve onun çevresindeki halkaları fark edersin. Tek kesitin sakladığı kuvvetleri anlamak için atölyede küresel kabuk modelini aç.",
    "Bir tarihçi için aynı yapı başka bir soru daha doğurur. Bir kubbenin iç çapıyla yüksekliği birbirine yakınsa tasarımcının bunu amaçladığını nasıl anlarsın? Ölçüm, yapım tekniği ve yazılı kaynak farklı kanıtlar sunar. Ayasofya’nın onarım evrelerini ya da Sinan’ın farklı taşıyıcı düzenlerini karşılaştırırken ölçüyü hangi döneme ve hangi yapı parçasına bağladığını da yaz."
  ],
  "core": [
    {
      "heading": "Çekmeden basınca",
      "body": "Uzunluğu boyunca birim ağırlığı sabit olan bir zincir kendi ağırlığıyla sarkınca katener denen eğriyi alır. Yalnız yatay açıklık boyunca düzgün dağılmış düşey yük taşıyan ağırlıksız bir ip ise parabol biçimini alır. Aynı açıklıkta iki sonucun farklı çıkması yükü nerede ölçtüğünle ilgilidir.",
      "formula": "H = qL² / (8f)",
      "formulaNote": "Parabol modelinde q yatay uzunluk başına yük, L açıklık ve f yükselmedir. H yatay itkiyi verir. Kemerin ayrıca kendi ağırlığı varsa onun etkisini de hesaba katmak gerekir."
    },
    {
      "heading": "Taşın sınırı, kuvvetin yolu",
      "body": "İki taşın birleştiği yüzeye derz denir. Her derzde basınç bileşkesinin geçtiği noktaları birleştirirsen itki çizgisini bulursun. Aynı yükler altında birden çok denge çizgisi bulunabilir. Heyman’ın ideal modelinde çekme ve kayma yoktur, ezilme hesaba katılmaz ve mesnetler sabittir. Bu koşullarda taş içinde kalan bir çizgi bulmak dengeye kanıt sağlar.",
      "formula": "ρ = en büyük |e| / (t/2)",
      "formulaNote": "e merkezden sapma, t halka kalınlığıdır. ρ = 1 olduğunda çizgi bir yerde sınıra değer. Gerçek bir yapıda malzemenin durumu ve mesnet hareketleri ayrıca incelenir."
    },
    {
      "heading": "Derz nerede açılabilir?",
      "body": "İtki çizgisi halkanın yüzüne eriştiğinde derz bir menteşe gibi dönmeye başlayabilir. Bu olası dönme noktasına mafsal diyoruz. Simetrik yarım daire örneğinde sınır kalınlığa yaklaşırken tepeyi, iki yan bölgeyi ve iki üzengiyi, yani kemerin ayaklara oturduğu noktaları izle.",
      "formula": "t<sub>min</sub> / R ≈ 0,1075",
      "formulaNote": "Yalnız kendi ağırlığını taşıyan yarım dairede, merkezden çıkan doğrular boyunca kesilmiş derzler için yaklaşık değerdir. R, kemer ekseninin yarıçapıdır. Farklı derz yönleri sonucu değiştirebilir."
    },
    {
      "heading": "Kubbedeki iki doğrultu",
      "body": "İnce bir küresel kabuğu önce tepeden aşağı inen portakal dilimleri, sonra yatay halkalar hâlinde düşün. Gözsüz, sabit kalınlıklı kabuğun kendi ağırlığı altındaki zar modelinde meridyenler basınç taşır. Çember kuvveti ise tepeden yaklaşık 51,8° uzaklıkta işaret değiştirir. Bir kemer kesitinden bu iki doğrultuyu birden okuyamazsın.",
      "formula": "N<sub>φ</sub> = −qa / (1 + cos φ) · N<sub>θ</sub> = qa [1/(1 + cos φ) − cos φ]",
      "formulaNote": "q yüzey ağırlığı, a yarıçap ve φ tepeden ölçülen açıdır. Eksi basınç, artı çekme gösterir. Göz veya fener eklenince yükler ve sınır koşulları değişir."
    },
    {
      "heading": "Cephede hangi oran tasarlanmış?",
      "body": "Vitruvius’un eustylos düzeninde sütun çapını bir modül sayarsın. Yükseklik 9,5 modül, orta açıklık 3 modül, öteki açıklıklar 2,25 modüldür. Bu kuralları önce yazıp cephenin ölçülerini sınamakla, yüzlerce ölçü arasından ilginç bir oran seçmek farklı kanıtlar üretir.",
      "formula": "n ölçüden n(n − 1)/2 çift",
      "formulaNote": "Sekiz uzunlukla 28 karşılaştırma yapabilirsin. On altı uzunlukta bu sayı 120’ye çıkar. Atölye, eşit uzunluk çiftlerini oran aramasından çıkarır."
    }
  ],
  "lab": {
    "intro": "“Kemer ve itki çizgisi” bölümünde “İnce zincir eğrisi” örneğini aç. Görünümü asılı zincire geçirip animasyondaki iki eğriyi ara. Ardından <a href='#sutun-modulu-atolyesi'>18 metrelik cephede sütun sayısını değiştir.</a> Modül boyu ile sütun yüksekliği hakkındaki tahminini kaydet.",
    "experiments": [
      {
        "title": "En ince yarım daire ve beş mafsal",
        "predict": "Yarım dairede bir santimetrelik fark çizginin içeride kalmasına yeter mi?",
        "do": "“İnce yarım daire” örneğinde halka kalınlığını önce 0,53 sonra 0,54 metre yap. İkinci durumda en küçük ve en büyük itkiyi ayrı ayrı göster.",
        "observe": "Modelde sınır yaklaşık 0,537 metre. İki çizgideki temas adayları tepede, iki yanda ve iki üzengide toplanır.",
        "explain": "0,54 metrede iki çizgi birbirine çok yakındır. Beş konumu iki çizgiden birlikte okursun. Hepsinin aynı anda mafsallaştığını bu kare tek başına göstermez."
      },
      {
        "title": "Sivri kemer neden tepedeki yükü sever?",
        "predict": "Tepe yükünde iki kemerin itki çizgileri nerede farklılaşıyor?",
        "do": "“Sivri kemer, tepede yük” örneğini aç. Eksen biçimini yarım daireye çevir. Sonra tekil yükü yana sürükle.",
        "observe": "Tepedeki 150 kN yükle sapma sivri kemerde yaklaşık %72, yarım dairede %108. Yük yana kayınca simetri bozulur.",
        "explain": "Tekil yük çizginin yönünü değiştirir. Sivri tepe bu örnekte yük yoluna daha iyi uyar. Eksen seçimiyle yükselmenin de değiştiğini karşılaştırmana ekle."
      },
      {
        "title": "Kubbede çember çekmesi nerede başlar?",
        "predict": "Kubbe 50°’de biterse çember kuvveti çekmeye döner mi?",
        "do": "“Tonoz ve kubbe” bölümünde “Yarım küre” ile “Basık kubbe (50°)” örneklerini aç. İşaret değişimini ve yatay itkiyi ayrı ayrı oku.",
        "observe": "Yarım kürede geçiş 51,8° dolayında. Basık örnek bu açıya erişmez. Tabanındaki yatay itki ise 0,391 qa olur.",
        "explain": "Çember çekmesinin kaybolması tabandaki bütün kuvvetleri sıfırlamaz. İki niceliği farklı doğrultularda okursun."
      },
      {
        "title": "Altın oranı aramak, bulmak, kanıtlamak",
        "predict": "Ölçü sayısını ikiye katlarsan aday çiftler kaç katına çıkar?",
        "do": "“Oran sistemleri” bölümünde altın oran aramasına geç. Toleransı %2’de tut. Rastgele uzunluk sayısını 8’den 16’ya çıkar.",
        "observe": "Olası çift sayısı 28’den 120’ye çıkar. Eşit uzunluklar bulunursa gösterilen oran sayısı azalabilir.",
        "explain": "Bir değere yaklaşmak için daha çok fırsat doğdu. Tasarım kararı hakkında konuşabilmek için ölçüleri önceden seçmek ve dönem kaynaklarını incelemek gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Düz görünen zincir",
      "body": "Zincir dönerken bir an için dümdüz görünür. Halkaları tek bir doğrultuda görmen zincirin boyunun kısaldığını göstermez. Görüş doğrultusundaki derinlik kaybolmuştur."
    },
    {
      "title": "Pantheon’un gözü",
      "body": "Yaklaşık 43,3 metre iç çap ve 9,1 metre göz çapıyla oran 0,21 olur. Küre modeli bu oranı yaklaşık 12°’lik bir açıya bağlar. “Pantheon gibi göz” seçeneğinin nereden geldiğini böyle okuyabilirsin."
    },
    {
      "title": "Bir sayının iki öyküsü",
      "body": "Çember kuvvetini sıfıra eşitlediğinde cos²φ + cos φ − 1 = 0 elde edersin. Pozitif kök yaklaşık 0,618’dir. Bu sayı denge hesabından çıktı. Tasarımcının altın oran kullandığı iddiası için ayrı kanıt gerekir."
    }
  ],
  "worked": {
    "title": "Kubbenin tabanında iki kuvvet",
    "prompt": "Yüzey ağırlığı 20 kN/m², yarıçapı 20 m olan gözsüz küresel kabukta tabanı 90°’den 50°’ye alırsan çember kuvveti ve yatay itki nasıl değişir?",
    "steps": [
      "Önce kuvvet ölçeğini hesapla. qa = 20 × 20 = 400 kN/m.",
      "Yarım kürede cos 90° = 0. Çember kuvveti +400 kN/m, tabandaki meridyen kuvvetinin yatay bileşeni sıfırdır.",
      "50° için cos φ ≈ 0,643. Çemberde 400 × (1/1,643 − 0,643) ≈ −14 kN/m bulursun. Eksi işareti basıncı gösterir.",
      "Meridyen kuvvetinin büyüklüğü 400 / 1,643 ≈ 243,5 kN/m. Yatay bileşeni yaklaşık 243,5 × 0,643 ≈ 156,5 kN/m.",
      "Taban yarıçapı 20 sin 50° ≈ 15,32 m. İdeal çekme halkasında kuvvet 156,5 × 15,32 ≈ 2.398 kN olur."
    ],
    "result": "Basık örnekte çember basınçta kaldı ve tabandaki yatay itki arttı. Atölyede 0,391 qa ile 0,300 qa² değerlerini karşılaştır. İlki uzunluk başına kuvveti, ikincisi halkadaki kuvveti verir."
  },
  "misconceptions": [
    {
      "myth": "İtki çizgisi orta üçte birden çıkarsa kemer yıkılır.",
      "truth": "Orta üçte bir koşulu doğrusal gerilme dağılımında kesitin tümünü basınçta tutar. İdeal yığma modelinde derzin bir kısmı açıldığında da denge mümkün olabilir."
    },
    {
      "myth": "Tek bir çatlak bütün kubbenin durumunu gösterir.",
      "truth": "Çatlağın konumu, zaman içindeki değişimi, malzeme ve mesnet hareketleri ayrı ayrı incelenir. Bu öğretim modeli gerçek yapıların güvenliğini değerlendiremez."
    },
    {
      "myth": "Bir oranın yakın çıkması tasarım kararını kanıtlar.",
      "truth": "Aday ölçü sayısı arttıkça rastlantısal yakınlıklar çoğalır. Hangi ölçülerin tasarıma yön verdiğini araştırmak için dönem kaynaklarına ve karşılaştırmalı ölçümlere dön."
    },
    {
      "myth": "Üslup adları bütün bölgelerde aynı yılları kapsar.",
      "truth": "Üslup adları sonradan kurulan sınıflandırmalardır. Bir yapının farklı yapım evreleri farklı dönem özellikleri taşıyabilir."
    }
  ],
  "glossary": [
    {
      "term": "İtki çizgisi",
      "definition": "Kemerin her derzinde, o derzin bir yanındaki kuvvetlerin bileşkesinin derzi deldiği noktaları birleştiren eğri."
    },
    {
      "term": "Mafsal",
      "definition": "İtki çizgisinin halka yüzüne değdiği derzde açılan menteşe; simetrik bir kemerde beş mafsal bir yıkılma mekanizması kurar."
    },
    {
      "term": "Katener (zincir eğrisi)",
      "definition": "Kendi ağırlığıyla asılı düzgün bir zincirin biçimi, y = a cosh(x/a); ters çevrilince kendi ağırlığını yalnız basınçla taşıyan kemer olur."
    },
    {
      "term": "Çember kuvveti",
      "definition": "Kubbede yatay halkalar boyunca akan kuvvet; tepede basınç, yarım kürede tepeden 51,8°'yi geçen alt bölgede çekmedir."
    },
    {
      "term": "Pandantif",
      "definition": "Kare bir mekânın köşelerinde yukarı doğru genişleyen küresel üçgen; daire tabanlı kubbenin yükünü dört köşe ayağına indirir."
    },
    {
      "term": "Tromp",
      "definition": "Köşeye atılan küçük kemer ya da yarım koni; kareyi sekizgene çevirir. Ayakta kalan en eski örneği Firuzabad'daki Ardeşir Sarayı'ndadır."
    },
    {
      "term": "Uçan payanda",
      "definition": "Tonozun ve rüzgârın yatay itkisini yan nefin üstünden atlayan bir yarım kemerle dıştaki ağır bir ayağa ileten öğe."
    },
    {
      "term": "Modül",
      "definition": "Vitruvius'ta cepheyi belirli bir sayıya bölünce elde edilen birim; bütün ölçüler onun tam sayı ve kesir katlarıdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Yapı statiğinde aynı yükler için olası denge çizgilerini, mimarlık tarihinde aynı yapı için farklı dönemlere ait belgeleri karşılaştırırsın. Bir rölöve üzerinde çatlağın konumunu işaretle. Sonra gözlemin tarihini, onarım kaydını ve hesapta sabit kabul ettiğin mesnetleri ayrı katmanlarda göster. Modelin sınanması için hangi bilginin eksik kaldığını belirt."
    ],
    "topics": [
      "Yapı statiği",
      "Plastik limit çözümlemesi",
      "Plak ve kabuk kuramı",
      "Doğrusal programlama",
      "Yığma yapıların onarımı",
      "Mimarlık tarihi yazımı",
      "Rölöve ve ölçüm"
    ]
  },
  "quiz": [
    {
      "question": "Varsayılan yarım daire kemerin (L 10 m, t 1 m) bütün ölçülerini iki katına çıkarıyorsun (L 20 m, t 2 m). En ortadaki çizginin yatay itkisi H ve geometrik güvenlik katsayısı ne olur?",
      "options": [
        "H iki katına çıkar, katsayı yarıya iner",
        "H dört katına çıkar, katsayı değişmez",
        "H sekiz katına çıkar, katsayı değişmez",
        "İkisi de değişmez"
      ],
      "answer": 1,
      "explanation": "1 m derinlik başına ağırlık alanla, yani L² ile büyür; kol uzunlukları ve yükseklik L ile büyüdüğü için H = moment ÷ yükseklik de L² ile büyür. Sayfada H 61,9 kN'dan 247,5 kN'a çıkar, katsayı 1,86'da kalır: güvenli kuramda kararlılık bir geometri sorusudur."
    },
    {
      "question": "Zar kuramına göre aşağıdaki küresel kubbelerden hangisinde çember kuvveti hiçbir yerde çekmeye dönmez?",
      "options": [
        "Yarım küre (tabana kadar 90°)",
        "Tabana kadar 60°'lik kubbe",
        "Tabana kadar 50°'lik basık kubbe",
        "Gözlü ve fenerli yarım küre"
      ],
      "answer": 2,
      "explanation": "Gözsüz kubbede çekme 51,8°'de başlar; 50°'de kesilen kubbe o bölgeye hiç inmez. 60°'lik kubbede 51,8° ile 60° arası çekmededir, fener ise tepe halkasını da çekmeye sokar. Bedel: 50°'lik kubbe tabanda 0,391 qa'lık yatay itki yapar."
    },
    {
      "question": "Bir yapıdan 8 ölçü aldın ve 28 ikili oranda φ aradın. Ölçü sayısını 16'ya çıkarırsan karşılaştırabileceğin oran sayısı yaklaşık kaç olur?",
      "options": [
        "32",
        "56",
        "120",
        "256"
      ],
      "answer": 2,
      "explanation": "n ölçüden n(n − 1)/2 çift çıkar: 16 × 15 / 2 = 120. Çift sayısı ölçü sayısının karesiyle büyüdüğü için rastlantısal isabet olasılığı hızla artar; sayfada %51'den %94'e çıkar."
    }
  ],
  "next": [
    {
      "href": "statik.html",
      "title": "Statik: Yük, Mesnet ve Denge",
      "why": "Kemerin üzengi tepkilerinin ve yatay itkisinin arkasındaki denge denklemleri: mesnet tepkileri, yayılı yük ve kafesler."
    },
    {
      "href": "mukavemet.html",
      "title": "Mukavemet: Gerilme, Sehim ve Burkulma",
      "why": "Güvenli kuramın dışarıda bıraktığı soru: malzemenin içindeki gerilme, sehim ve ince elemanların burkulması."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri: Kaçış Noktaları, Duvar Kâğıdı Grupları ve Girih",
      "why": "Kubbelerin ve duvarların üstündeki İslam geometrik desenleri, girih ve duvar kâğıdı simetri grupları; resimde mekânı kuran perspektif."
    },
    {
      "href": "altin-oran.html",
      "title": "Altın Oran: φ Sayısı, Sarmallar ve Yaprak Dizilimi",
      "why": "φ'nin matematiği ve nerede gerçekten bulunduğu; Parthenon ve piramit iddialarını tartan efsane ve kanıt bölümü."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Line of thrust",
      "url": "https://en.wikipedia.org/wiki/Line_of_thrust",
      "note": "İtki çizgisi, Heyman'ın 1966 \"The stone skeleton\" makalesi ve üç varsayımı, Poleni'nin 1748 raporu (İngilizce)."
    },
    {
      "title": "Wikipedia · Hagia Sophia",
      "url": "https://en.wikipedia.org/wiki/Hagia_Sophia",
      "note": "532–537 yapımı, 553, 557 ve 558 depremleri, yeniden kurulan kubbe ve ölçüler; 558 çöküşü ile 562/563 tarihleri için maddenin bölümleri birbirini tutmaz (İngilizce)."
    },
    {
      "title": "Vitruvius · The Ten Books on Architecture (Morgan, 1914), Project Gutenberg",
      "url": "https://www.gutenberg.org/ebooks/20239",
      "note": "Kaynak metin: I.3 sağlamlık, kullanışlılık, güzellik; III.1 insan bedeninin oranları; III.3 eustylos cephe ve modül (İngilizce çeviri)."
    },
    {
      "title": "Wikipedia · Catenary",
      "url": "https://en.wikipedia.org/wiki/Catenary",
      "note": "Hooke'un 1671 duyurusu, 1675 anagramı ve 1705'te vasisinin yayımladığı çözüm; Gregory'nin 1697 incelemesi; Poleni'nin kemeri asılı zincirle Aziz Petrus kubbesine bağlayan 1748 çizimi (İngilizce)."
    },
    {
      "title": "Wikipedia · Golden ratio",
      "url": "https://en.wikipedia.org/wiki/Golden_ratio",
      "note": "Zeising, Fechner, Pacioli'ye ilişkin 1799 yanlışı, Modulor ve tartışmalı gözlemler: Parthenon ve Büyük Piramit iddialarının değerlendirmesi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 400,
      "question": "Zincir çizgi gibi göründüğünde kırmızı nokta ile iki uç hangi hizaya geldi?",
      "description": "Önden bakışta üç nokta aynı yatay doğrultuda. Zincir bu sırada görüş doğrultusunda derinliğe uzanıyor."
    },
    "Kılavuzları göster": {
      "at": 600,
      "question": "Kırmızı noktanın üstteki uzaklığı ile soluk eğrinin alttaki uzaklığı eşitlendi mi?",
      "description": "Kırmızı nokta mesnetlerin yaklaşık 84 birim üstünde. Başlangıçtaki ince eğrinin ortası 119 birim aşağıda. Dönüş hâlâ sürüyor."
    }
  }
};
