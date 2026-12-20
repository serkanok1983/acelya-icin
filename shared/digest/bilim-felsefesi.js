window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilim-felsefesi"] = {
  "slug": "bilim-felsefesi",
  "title": "Bilim Felsefesi: Sınır, Sınama, Devrim ve Gerçeklik",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Bir radarın okuduğu hızı iki modelin öngörüleriyle karşılaştır. Aynı ölçümde hata sınırı daralınca iki öngörüyü birden nasıl eleyebilirsin?",
  "hook": "İki tahmin birbirinden uzaksa biri mutlaka tutar mı? Bir otomobil ilk üç geçidi saatte 10, 20 ve 30 kilometre hızla geçiyor. Ece her geçitte hızın 10 artacağını düşünüyor. Can üçüncü geçitten sonra 30’da kalacağını söylüyor. Elinde tek bir radar var.",
  "predict": "Ortak iz üçüncü, ayrılan iz beşinci geçitte. Radar en çok 2 km/sa yanılıyorsa seçtiğin geçitte iki modeli birden eleyebileceğin bir okuma var mı?",
  "transfer": {
    "prompt": "Bir depoda iki model sabah sıcaklığını 8 ve 14 derece öngörüyor. Termometre 11 derece gösterdi. En büyük hata 3 dereceyse ve sonra aynı okuma için 1 dereceye indirilirse ne değişir? Hangi ek kontrolü istersin?",
    "answer": "İlk aralık 8–14 derece. Her iki tahmin de tam sınırda. İkinci aralık 10–12 derece olduğu için ikisi de dışarıda. Hata sınırının gerçekten 1 derece olduğunu denetlemek için termometreyi bilinen bir sıcaklıkta sınar veya başka bir cihazla karşılaştırırım."
  },
  "bigIdea": "Bir modele uyan ölçüm rakibine de uyabilir. Modeller ayrıştığında bile sonuç ikisini de şaşırtabilir. <strong>İyi bir sınama</strong> için ölçümden önce her modelin ne beklediğini ve ne kadar hataya izin verdiğini yaz.",
  "story": [
    "Ece kamerayı üçüncü geçide koyuyor. Ekranda 30’u görünce defterine bir yıldız çiziyor. Can da aynı satıra bir yıldız koyuyor. Üç ölçüm, üç isabet. Hangisinin otomobilin hareketini daha iyi açıkladığını anlamak için ikisinin ayrılacağı bir yer bulmaları gerekiyor.",
    "Beşinci geçitte 40’ı okuduklarında ikisi de susuyor. Ece, “Rakamlar doğru ama belki de yanlış geçitteyiz” diyor. Dördüncü geçitte onun modeli gerçekten 40 beklerdi. Can bir fotoğraf çıkarıyor. Fotoğrafta hem radar hem beşinci geçidin tabelası var. Bir itirazı böylece sınadılar. Cihazın doğru ölçüp ölçmediği hâlâ açık.",
    "Bilim tarihinde benzer bir akıl yürütme, Uranüs’ün beklenen yörüngeden sapmasını açıklamak için kullanıldı. Başka bir gezegenin çekimi hesaba katılırsa ne olurdu? Hesap gökyüzünde nereye bakılacağını da söyledi. 1846’da Neptün bulundu. Merkür için de bir gezegen arandı. Bu kez arayış sonuç vermedi. Yörüngedeki fazladan kaymayı daha sonra genel görelilik açıkladı."
  ],
  "core": [
    {
      "heading": "Önce modelleri konuştur",
      "body": "Artış modeli dördüncü geçitte 40, beşincide 50 bekler. Sabit hız modeli ikisinde de 30 bekler. Bu sayılar <strong>öngörü</strong>. Bir modelin hangi gözlemle çatışacağını önceden tarif edebiliyorsan yanlışlanabilir bir iddian var.",
      "more": "Bir örnek neyi gösterebilir?",
      "further": [
        "“Her geçitte hız artar” diyen kişiye hızın aynı kaldığı tek bir geçiş göstermen yeter. “Hızın arttığı en az bir geçiş vardır” diyen kişiyi çürütmek içinse bütün ilgili geçişleri denetlemen gerekir. Sınır çizme bölümündeki iki metal örneğinde de bu farkı ara."
      ]
    },
    {
      "heading": "İbrenin iki yanını oku",
      "body": "Radarın en fazla 2 km/sa yanıldığını varsay. Gösterge 40 ise gerçek hız 38 ile 42 arasında, uçlar dâhil. Bir öngörü bu aralığa düşerse o ölçümle <strong>uyumludur</strong>. Bir başka model de aynı aralığa girebilir.",
      "more": "Sınamadaki çıkarımı denetle",
      "further": [
        "T, model ve sınama için kabul ettiğin koşulların bütünü olsun. O ise beklenen gözlem. T doğruysa O beklenir. O gerçekleşmediğinde bu kabullerin tümü birlikte doğru olamaz. Buna <strong>modus tollens</strong> denir. O gerçekleştiğinde başka açıklamalar da mümkün kalır."
      ],
      "formula": "T ⇒ O, ¬O ⊢ ¬T",
      "formulaNote": "⇒ işareti koşulu, ¬ olumsuzlamayı, ⊢ ise öncüllerden çıkarılabilen sonucu belirtir.",
      "advancedFormula": true
    },
    {
      "heading": "Hangi varsayımı sınadın?",
      "body": "“Radar beşinci geçitte” ve “Cihaz en fazla 2 km/sa yanılır” birer <strong>yardımcı varsayım</strong>. Bir uyuşmazlık gördüğünde tabelanın fotoğrafına bakabilir, radarı bilinen hızlarda deneyebilirsin. Her kontrol farklı bir soruyu yanıtlar.",
      "more": "Uranüs ile Merkür’de aynı itiraz",
      "further": [
        "Duhem ve Quine’ın tartıştığı güçlük, bir öngörüyü sınarken bir grup kabulü birlikte sınamamızdır. Duhem–Quine sekmesinde kuramı H, bilinen gezegenler ve hesaplarla ilgili kabulleri Y₁ ve Y₂ temsil eder. Her birini tek tek bırakmak mantıksal çelişkiyi çözebilir. Hangisinin gözden geçirilmesi gerektiğine ilişkin kanıtı yeni gözlemlerden ararsın."
      ]
    },
    {
      "heading": "Başarısızlıktan sonra ne olur?",
      "body": "Bir araştırmacı ilk uyumsuzlukta modeli bırakmak istemeyebilir. Yaptığı düzeltme henüz bakmadığın bir geçitteki hız için yeni bir tahmin veriyor mu? Tahminin tutması, yalnızca eski ölçüme uyacak bir düzeltmeden daha fazla bilgi sağlar.",
      "more": "Kuhn ile Lakatos’un sorularını karşılaştır",
      "further": [
        "Kuhn’un olağan biliminde araştırmacılar örnek aldıkları çözümleri yeni sorunlara uygular. Bir aykırılık hemen devrim doğurmaz. Lakatos bir araştırma programındaki değişikliklerin yeni öngörüler üretip üretmediğine, bunlardan hangilerinin gözlemle desteklendiğine bakar. Sekmelerdeki puanları ve zaman aralıklarını bu fikirleri tartışmak için biz seçtik."
      ]
    }
  ],
  "lab": {
    "intro": "Her örnekte hangi iddiayı sınadığını ve hangi sonucu onunla bağdaşmaz sayacağını önce yaz. Sonra tek bir kabulü değiştirip ilk kararını denetle.",
    "experiments": [
      {
        "id": "deney-metal-ve-demir-gezegen-iki-olcut-ters-yone",
        "title": "Bütün metaller mi, bir gezegen mi?",
        "predict": "Bir örnek bulmak hangi iddiayı destekler? Bütün metallerin genleştiğini mi, demirden bir gezegenin varlığını mı?",
        "do": "Sınır çizme sekmesinde metal iddiası için Bilimsel, demir gezegen için Bilimsel değil seç. Yanlışlama ile doğrulama sütunlarını karşılaştır.",
        "observe": "İlk yanıtta yanlışlanabilirlikle uyum 1 / 1, doğrulanabilirlikle uyum 0 / 1. İkinciden sonra bunlar 2 / 2 ve 0 / 2 oluyor.",
        "explain": "Koşulları sağlayan tek karşı örnek evrensel iddiayla çatışır. Bir demir gezegen bulmak varlık iddiasını doğrular. Ulaşabildiğin bölgelerde hiç bulamaman geri kalanını açık bırakır."
      },
      {
        "id": "deney-ayni-hamle-iki-farkli-tarih",
        "title": "Görünmeyen bir gezegen daha",
        "predict": "Bilinen gezegenlerin yeterli olduğu varsayımını bırakırsan Uranüs ve Merkür için aynı sonuca mı ulaşırsın?",
        "do": "Duhem–Quine sekmesinde Uranüs için yalnız Y₁ işaretini kaldır. Merkür’ü seçip aynı işlemi yap. Sonra Y₁’i geri getir ve H’yi bırak.",
        "observe": "Yalnız Y₁’i bırakınca iki tabloda da 16 satırdan biri tutarlı. Uranüs’te Neptün bulundu. Merkür için aranan Vulkan bulunamadı. H’yi bırakınca Merkür’ün altında 1915 açıklaması görünüyor.",
        "explain": "İki durumda da yeni gezegen olasılığı mantıksal olarak açık. Neptün gözlemi bu olasılığa ek dayanak sağladı. Merkür’de sapmayı açıklayan hesap genel görelilikle geldi."
      },
      {
        "id": "deney-ayni-degerler-farkli-secim",
        "title": "Aynı puanlarla başka karar",
        "predict": "Kopernik’e ve Ptolemaios’a verilen puanlar sabitken yalnız tutarlılığın ağırlığını artırırsan sıralama değişir mi?",
        "do": "Kuhn sekmesinde kuram seçimine git. Diğer ağırlıkları 1’de bırak. Tutarlılık ağırlığını 1, 2 ve 3 yap.",
        "observe": "Ptolemaios ve Kopernik sırasıyla 14 ve 16 puanla başlar. Sonra 18 ve 18’de buluşur. Son denemede toplamlar 22 ve 20 olur.",
        "explain": "Ağırlık bir basamak arttığında Ptolemaios 4, Kopernik 2 puan daha kazanıyor. Bu öğretim örneği, ortak değerlere farklı ağırlıklar veren kişilerin neden ayrışabildiğini gösterir."
      },
      {
        "id": "deney-pencere-hukmu-degistirir",
        "title": "Son kaç adıma baktın?",
        "predict": "Bir araştırma programını yalnız son adımına göre değerlendirince daha önceki hangi başarıları dışarıda bırakabilirsin?",
        "do": "Lakatos sekmesinde Newton programını aç. Değerlendirme penceresini 3’ten 1’e indir. Sonra yeniden 3’e çıkar.",
        "observe": "Üç adımda doğrulanan iki öngörü var. Son adım tek başına kaldığında Vulkan görünüyor ve programın etiketi değişiyor.",
        "explain": "Önceki başarılar tarihten silinmedi. Sen daha kısa bir süreyi değerlendirdin. Bu pencereden çıkan etiketi yorumlarken süreyi de belirtmelisin."
      }
    ]
  },
  "wow": [
    {
      "title": "Yarım kalan tahmin",
      "body": "Beklenen hız 40 ise “yaklaşık 40” diyen bir modelle “39 ile 41 arasında” diyen modeli sınamak için ne bilmen gerekir? Yaklaşık sözcüğünün sınırını ölçümden önce belirle."
    },
    {
      "title": "Gözlemden önce adres vermek",
      "body": "Neptün örneğinde yeni bir gezegen önerisi gökyüzünün hangi bölgesine bakılacağını da söyledi. Araştırmacılar bu ek öngörüyü doğrudan sınayabildi."
    },
    {
      "title": "Tek bir doğru çizgi var mı?",
      "body": "Üç ölçüm noktasından geçen düz bir çizgi çiz. Şimdi aynı noktalara uğrayan ama sonrasında bükülen bir eğri düşün. Dördüncü ölçüm için ikisinden aynı sonucu bekler misin?"
    }
  ],
  "worked": {
    "title": "İki isabetten iki uyuşmazlığa",
    "prompt": "Radar üçüncü geçitte 30, beşincide 40 km/sa gösteriyor. Her iki ölçümde hata en çok 2 km/sa. Artış ve sabit hız modellerinden hangileri hangi ölçümle uyuşuyor?",
    "steps": [
      "Üçüncü geçitte Ece 10 + 10 + 10 = 30, Can da 30 bekliyor. Ölçümün alt sınırı 30 − 2 = 28, üst sınırı 30 + 2 = 32. İki öngörü de aralıkta.",
      "Beşinci geçitte Ece iki kez daha 10 ekliyor ve 50 buluyor. Can 30’da kalıyor. Bu kez öngörülerin arasında 20 km/sa fark var.",
      "Gösterge 40. Alt sınır 40 − 2 = 38, üst sınır 40 + 2 = 42. Can’ın 30’u alt sınırın 8 altında, Ece’nin 50’si üst sınırın 8 üstünde.",
      "Ölçüm yerini ve hata sınırını doğru kabul ediyorsan beşinci geçitte iki öngörüyü de ele. Bu kabullerden şüphe ediyorsan tabelayı ve cihazı ayrıca denetle."
    ],
    "result": "İlk ölçüm ikisiyle de uyuştu. İkinci ölçümde ikisi de aralık dışında kaldı. İki seçenek sunulmuş olması bunlardan birinin doğru olmasını gerektirmiyor."
  },
  "misconceptions": [
    {
      "myth": "Öngörü tutunca model kanıtlanır.",
      "truth": "Üçüncü geçitte iki model de 30 bekler. 30 okumak ikisini ayırmaya yetmez."
    },
    {
      "myth": "Öngörüler farklıysa ölçüm tek bir kazanan verir.",
      "truth": "30 ile 50 arasında tam ortada kalan 40 okumasını dene. Hata sınırı 10 olursa ikisi de uyumlu, 2 olursa ikisi de dışarıda."
    },
    {
      "myth": "Bir uyuşmazlık yalnız kuramı sorgulatır.",
      "truth": "Ölçümün yeri ve aracın hata sınırı da bu testte kullanıldı. Hangisinin sorunlu olduğunu öğrenmek için ek denetim yap."
    }
  ],
  "glossary": [
    {
      "term": "Sınır çizme sorunu",
      "definition": "Bilimi bilim olmayandan (sahte bilim ya da metafizik) ayıracak bir ölçüt bulunup bulunamayacağı sorusu."
    },
    {
      "term": "Yanlışlanabilirlik",
      "definition": "Bir kuramın, onunla çelişen olanaklı bir gözlemin tanımlanabilmesi özelliği; Popper'ın bilimsellik ölçütü."
    },
    {
      "term": "Yardımcı varsayım",
      "definition": "Bir kuramdan sınanabilir bir öngörü çıkarmak için ona eklenen, aletler, başlangıç koşulları ya da öbür cisimler hakkındaki öncül."
    },
    {
      "term": "Eksik belirlenim",
      "definition": "Eldeki kanıtın, birbiriyle bağdaşmayan birden çok kuram arasında tek başına seçim yapmaya yetmemesi."
    },
    {
      "term": "Paradigma",
      "definition": "Kuhn'da bir bilim topluluğunun ortak bağlılıkları (disiplin matrisi) ya da örnek aldığı sorun çözümleri."
    },
    {
      "term": "Ölçüşemezlik",
      "definition": "Ardışık paradigmaların yöntem, gözlem ya da anlam bakımından ortak bir ölçüyle tam karşılaştırılamaması; hiç karşılaştırılamamak demek değildir."
    },
    {
      "term": "Araştırma programı",
      "definition": "Lakatos'ta ortak bir sert çekirdeği ve onu çürütmelere karşı koruyan değişebilir bir yardımcı varsayım kuşağını paylaşan kuramlar dizisi."
    },
    {
      "term": "Görgül yeterlilik",
      "definition": "Bir kuramın gözlenebilir şeyler ve olaylar hakkında söylediklerinin doğru olması; van Fraassen'e göre bilimin amacı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bilim felsefesinde bir kuramı destekleyen gözlemin başka bir kuramla da açıklanıp açıklanamadığını sorarsın. İki rakip açıklamanın aynı veriyle uyuşması, eksik belirlenim tartışmasına giriş sağlar.",
      "Bilimsel gerçekçilik tartışmasında başka bir soru açılır. Bir kuramın öngörüleri uzun süre başarılı olursa onun gözleyemediğimiz varlıklara ilişkin söylediklerine de inanmak için ne kadar gerekçemiz olur?"
    ],
    "topics": [
      "Sınır çizme ve sahte bilim",
      "Duhem–Quine tezi ve eksik belirlenim",
      "Bilimsel devrimler ve ölçüşemezlik",
      "Araştırma programları yöntembilimi",
      "Bilimsel gerçekçilik ve kurucu görgücülük",
      "Bayesçi onay kuramı"
    ]
  },
  "quiz": [
    {
      "question": "Beşinci geçitte radar 48, en büyük hata 2 km/sa. Neyi söyleyebilirsin?",
      "options": [
        "İki model de uyumlu",
        "Yalnız 50 öngörüsü uyumlu",
        "İki model de elenir"
      ],
      "answer": 1,
      "explanation": "Aralık 46–50. Üst sınır da aralığa dâhil. 30 bu aralığın dışında."
    },
    {
      "question": "Üçüncü geçitte kusursuz bir cihaz 30 gösterdi. Bu ölçümle hangi kararı verebilirsin?",
      "options": [
        "Artış modeli kesin doğru",
        "Sabit hız modeli elendi",
        "İki model hâlâ mümkün"
      ],
      "answer": 2,
      "explanation": "İkisi de tam 30 bekliyor. İki öngörü aynıyken cihazı daha hassas yapmak onları ayıramaz."
    },
    {
      "question": "Fotoğrafta radarın dördüncü geçitte olduğu görülüyor. Hangi kabulü düzeltmelisin?",
      "options": [
        "Ölçümün yapıldığı yeri",
        "Radarın hata sınırını",
        "Sabit hız modelinin öngörüsünü"
      ],
      "answer": 0,
      "explanation": "Fotoğraf konumu denetliyor. O noktada artış modeli 40 öngörüyor. Cihazın hata sınırı için ayrı kanıt gerekir."
    }
  ],
  "next": [
    {
      "href": "epistemoloji.html",
      "title": "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım",
      "why": "Bir gözlemden genel bir sonuca geçerken hangi varsayımları kullandığını araştır."
    },
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem, Ölçme ve Belirsizlik: Basamak, Yayılım, Hata ve Uydurma",
      "why": "Bu dersteki kesin hata sınırıyla bir ölçüm belirsizliği ifadesinin farkını incele."
    },
    {
      "href": "bilim-tarihinden-deneyler.html",
      "title": "Bilim Tarihinden Deneyler: Eratosthenes, Galileo, Kepler, Cavendish, Rømer",
      "why": "Bir deneyin tarihini okurken ölçümden önce yapılan öngörüyü ara."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Bir sonucun bir varsayımla ne ölçüde uyuştuğunu istatistikte nasıl sınadığımızı gör."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Underdetermination of Scientific Theory",
      "url": "https://plato.stanford.edu/entries/scientific-underdetermination/",
      "note": "Uranüs ile Merkür karşılaştırması ve yardımcı varsayımların sınanması."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Science and Pseudo-Science",
      "url": "https://plato.stanford.edu/entries/pseudo-science/",
      "note": "Yanlışlanabilirlik ve bilimsel sınır çizme tartışması."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Thomas Kuhn",
      "url": "https://plato.stanford.edu/entries/thomas-kuhn/",
      "note": "Olağan bilim, aykırılıklar ve kuram seçiminde kullanılan değerler."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Imre Lakatos",
      "url": "https://plato.stanford.edu/entries/lakatos/",
      "note": "Araştırma programlarının yeni öngörüler üzerinden değerlendirilmesi."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Scientific Realism",
      "url": "https://plato.stanford.edu/entries/scientific-realism/",
      "note": "Öngörü başarısından doğruluğa geçişte kullanılan gerekçeler ve itirazlar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Ayrılan iz üzerinde": {
      "at": 605,
      "question": "İbre iki öngörüden hangisine daha yakın? Hata sınırı kaç olsaydı her ikisi de ölçümle bağdaşırdı?",
      "description": "Beşinci geçitte ibre 40’ta durdu. Kare 30’da, daire 50’de. İki işaret de ibreden 10 km/sa uzakta."
    },
    "Ortak iz üzerinde": {
      "at": 605,
      "question": "İbreyle aynı hizada kaç işaret var? Cihazın daha hassas olması burada modelleri ayırabilir mi?",
      "description": "Üçüncü geçitte ibre, kare ve daire 30 çizgisi üzerinde. İki öngörü de ibrenin gösterdiği değerle aynı."
    }
  },
  "reading": {
    "question": "İki tahmin birbirinden uzaksa biri mutlaka tutar mı?",
    "intro": "Bir otomobil ilk üç geçidi saatte 10, 20 ve 30 kilometre hızla geçiyor. Ece her geçitte hızın 10 artacağını düşünüyor. Can üçüncü geçitten sonra 30’da kalacağını söylüyor. Elinde tek bir radar var.",
    "lens": "Daire Ece’nin, kare Can’ın öngörüsü. İbre durunca her işarete uzaklığını oku. Beyaz yayın içine hangi işaretler düşüyor?",
    "practice": "Radarı yeniden ayarla",
    "takeaway": "Üçüncü geçitte iki model de 30’u öngördü. Beşincide biri 30, diğeri 50 bekledi ama radar 40 gösterdi. Hata en çok 2 ise iki model de bu ölçümle çatışır. Bir sınamayı tasarlarken hangi sonucu hangi varsayımlarla bağdaşmaz sayacağını önceden belirt."
  }
};
