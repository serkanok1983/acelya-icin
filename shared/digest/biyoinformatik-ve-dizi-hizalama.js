window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["biyoinformatik-ve-dizi-hizalama"] = {
  "slug": "biyoinformatik-ve-dizi-hizalama",
  "title": "Biyoinformatik: Dizileri Hizalamak, Ağaç Kurmak",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 55,
  "tagline": "İki bileklikte aynı boncukları ara. Boşluğun yerini değiştir, eşit puan alan üç dizilişi ayırt et ve bir soy ağacının hangi kanıta dayandığını sorgula.",
  "hook": "Bir boncuk fazlaysa bütün sıra mı değişmiştir? İki bileklik aynı desenle başlıyor. Üçüncü boncuktan sonra renkler bir türlü birbirini tutmuyor. Belki de ustanın yaptığı tek şey araya bir taş eklemekti. Boncukların sırasını bozmadan bu fikri nasıl sınarsın?",
  "predict": "Pembe taşın yerini aklında tut. Seçtiğin noktada bir boşluk açılınca üst sıradaki altı boncuktan kaçı alttaki eşiyle buluşacak?",
  "transfer": {
    "prompt": "İki şarkının nakaratında aynı dört nota, geri kalanında bambaşka ezgiler var. “Bu şarkılar aynı” diyen birine hangi karşılaştırmayı gösterirdin?",
    "answer": "Önce dört notayı birlikte işaretler, ardından bu bölümün her parçanın ne kadarını kapladığını gösterirdim. Ortak motif yerel bir benzerliktir. Motifin ne kadar yaygın olduğunu bilmeden ortak bir kaynaktan geldiğine de karar veremem."
  },
  "bigIdea": "<strong>Hizalama</strong>, iki dizide hangi öğelerin birbirinin karşılığı olabileceğini gösterir. Biyoinformatikte de DNA ya da protein dizileri karşılaştırılırken bu soru sorulur. Bir hizalama puanını yorumlamak için hem karşılaştırma kuralını hem de başka olası eşleşmeleri bilmek gerekir.",
  "story": [
    "Bir müzede aynı motifin iki kopyasını yan yana getirdiğini düşün. İpleri soldan tutturduğunda sağ uçlar birbirine uymuyor. Üstteki iki boncuğun arasına parmağını koyup bir boncukluk yer açıyorsun. Sağda dört çift birden üst üste geliyor. Gözünü dört ayrı kusurdan tek bir kaymaya çeviren şey, hangi boncuğu hangisiyle okuduğun.",
    "Şimdi müze görevlisi üçüncü bir bileklik getiriyor. Ortasında birbirine benzeyen üç taş var. Bu kez parmağını üç ayrı yerde tutabiliyorsun. Üçü de düzgün görünüyor. Büyüteci eline almadan önce defterine üç olasılığı da çizersen sonradan gördüğün işlemenin hangi yorumları elediğini de anlatabilirsin.",
    "Bir soy ağacındaki çatallanma da buna benzer bir yorum içerir. Yakın duran iki uç için hangi sütunları karşılaştırdık? Kararsız kaldığımız sütunları çıkarınca aynı ikili yine yakın mı? Bir şeklin ne kadar düzgün çizildiği, altında yatan eşleştirmelerin ne kadar sağlam olduğunu söylemez."
  ],
  "core": [
    {
      "heading": "Hangi iki öğeyi karşılaştırıyoruz?",
      "body": "İki sırayı soldan başlatırsan üçüncü taşlar karşı karşıya gelir. Üstte üçüncü yere boşluk koyarsan üst sıranın üçüncü taşı alttaki dördüncüyle eşleşir. Boşluk bir yer tutar. İpin üstünde yeni bir taş yoktur.",
      "more": "Bir satırdaki boşluğu öteki satırda bir ekleme gibi okuyabilirsin. Geçmişteki diziyi bilmiyorsan ilk satırda bir kayıp da aynı görüntüyü verebilir.",
      "further": "Nokta grafiğinde bir eksen birinci, öbürü ikinci dizinin sırasını gösterir. Eşleşen öğelerin noktaları yan yana ilerledikçe bir köşegen belirir. Bir basamak ötede süren köşegen, kaymanın görsel izidir.",
      "advancedFormula": false
    },
    {
      "heading": "Eşleşmenin bedeli",
      "body": "Bir çift aynıysa iki puan kazan. Farklıysa bir, boşluk varsa iki puan kaybet. Böylece fazladan boşluk açarak elde ettiğin her eşleşme için ödediğin bedeli de hesaba katarsın. Bunlar bu oyun için seçtiğimiz kurallar.",
      "more": "Bir eşleşmeyi uyumsuz bir çifte çevirdiğinde puanın üç düşer. Önce kazandığın iki puanı geri verir, sonra bir puan daha kaybedersin.",
      "further": "En iyi puan, seçilen kurallara ve izin verilen dizilişlere bağlıdır. Birden çok diziliş aynı en yüksek puanı alabilir. Bilgisayarın ekranda yalnız birini göstermesi bu olasılığı ortadan kaldırmaz.",
      "advancedFormula": false
    },
    {
      "heading": "Desenin tamamı mı, bir bölümü mü?",
      "body": "İki bileklikte aynı dört taşın yan yana durduğunu düşün. Uçlar bütünüyle farklı olabilir. Yerel hizalama ortak parçayı öne çıkarır. Küresel hizalama iki sıranın tamamını hesaba katar. Biri motifin, öbürü bütün bilekliğin benzerliğini sorar.",
      "more": "Bir kitapta aynı nakaratı bulmakla iki kitabı ilk satırdan son satıra karşılaştırmak farklı sorulardır. Ortak bölümün ne kadar yer tuttuğunu mutlaka söyle.",
      "further": "Sık tekrarlanan kısa motiflere pek çok yerde rastlayabilirsin. Daha çok yere baktığında, sırf şans eseri iyi bir eş bulma olasılığın da yükselir.",
      "advancedFormula": false
    },
    {
      "heading": "Puan nasıl bir ağaca dönüşür?",
      "body": "Birbirine karşılık geldiğini düşündüğün sütunlardaki farkları sayınca her çift için bir uzaklık elde edebilirsin. Az fark, o sütunlarda daha çok benzerlik demektir. Dalların nasıl bağlanacağına karar verirken diğer çiftlerin uzaklıkları da önem taşır.",
      "more": "Bazı çizimlerde en yakın iki uç kâğıt üzerinde uzakta durur. Dalları birleşme noktasından döndür. Uçların sırası değişir ama hangi dalların önce birleştiği aynı kalır.",
      "further": "Bir konum zaman içinde birkaç kez değişmiş olabilir. Bugün gördüğün fark sayısı geçmişteki değişimlerin tamamını vermez. Ağaç tahmini, değişim hızları hakkında yapılan varsayımlara da bağlıdır.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Her seferinde hangi bilginin değiştiğini belirt. Sonucu puanın yanında bir sütun ya da bir dal göstererek açıkla.",
    "experiments": [
      {
        "title": "Bir taşın iki geçmişi",
        "id": "deney-rastgele-dizide-gen-var-mi",
        "predict": "Bir satırda fazladan taş varsa hangi bilekliğin önce yapıldığını çıkarabilir misin?",
        "do": "Boşluğun karşısına düşen taşı işaretle. Önce alttaki bilekliğe bir taş eklendiğini, sonra üsttekinden bir taş düştüğünü varsay.",
        "observe": "İki öykü de aynı son görüntüye çıkar. İplerin eski hâline dair bir kayıt var mı?",
        "explain": "Hizalama bir farkı gösterir. Geçmişteki değişimin yönünü saptamak için ayrı bir kanıta ihtiyaç duyarsın."
      },
      {
        "title": "Eşitliği boz",
        "id": "deney-tablo-en-iyiyi-gercekten-bulur-mu",
        "predict": "Yalnız dış hatlara bakınca kaç farklı yer aynı puanı alacak?",
        "do": "Boncuk alıştırmasında boşluğu ikinci yerden dördüncüye kadar kaydır. İşlemeleri açıp üç puanı yeniden oku.",
        "observe": "Boşluk hep aynı bedeli taşıyor. Kaybedilen üç puanın geldiği çifti göster.",
        "explain": "Yeni bir özellik ekleyince hangi çiftleri eş saydığın değişir. Eşitliği bozan, işlemenin konumudur."
      },
      {
        "title": "Rastlantıya yer aç",
        "id": "deney-puan-yuksek-ama-sans-eseri-mi",
        "predict": "Sadece iki renkli bir desende tek bir ortak renk bulmak ne kadar şaşırtıcı olurdu?",
        "do": "Bir siyah, bir beyaz taşlı iki bileklik çiz. İkinci bilekliğin iki olası sırasını ilkinin altına yaz.",
        "observe": "İki sıradan biri bütünüyle örtüşür. İki olasılık eşit ağırlıktaysa tam eşleşme bile sık görülür.",
        "explain": "Bir puanın ne kadar şaşırtıcı olduğu, rastlantı durumunda hangi dizilişlerin ne sıklıkla çıkabileceğine bağlıdır."
      },
      {
        "title": "Ağacı döndür",
        "id": "deney-upgma-ne-zaman-yanilir",
        "predict": "Bir ağacın uçlarında yazan iki adı yer değiştirince akrabalık da değişir mi?",
        "do": "Önce A ve B’yi birleştir, sonra bu dala C’yi bağla. A ile B’nin dallarını kendi birleşim noktasından döndür.",
        "observe": "Uçlar şimdi B, A, C sırasında. C’ye en yakın yazı değişti. İlk ortak dalı izlediğinde kimler birleşiyor?",
        "explain": "Akrabalık yorumunu komşu yazılara dayandırırsan aynı ağacın iki çiziminde iki ayrı sonuca varırsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir boşluğun izi",
      "body": "Sırayı bir konum kaydırmak, sağdaki dört çifti tek harekette düzeltir. Dört uyumsuzluk dört ayrı olay gerektirmeyebilir."
    },
    {
      "title": "Aynı puanın üç sahibi",
      "body": "İşlemeleri kapatınca üç dörtgenin her biri tek başına kalabilir. Birini seçmek için yalnızca puana bakmak yetmez."
    },
    {
      "title": "Dallar dönebilir",
      "body": "Bir birleşim noktasını menteşe gibi düşün. Dalların yerini değiştirip bütün akrabalık ilişkilerini koruyabilirsin."
    }
  ],
  "worked": {
    "title": "Büyüteç neyi değiştirdi?",
    "prompt": "Üstte iki, altta üç dörtgen var. İkinci, üçüncü ve dördüncü yere boşluk koyan üç kişi de 8 puan bulmuş. İşlemeleri görünce neden yalnız biri 8 puanda kalıyor?",
    "steps": [
      "Şekillere bakınca üç kişinin de beş çifti uyuyor. Bir boşluk için iki puan düş. 5 × 2 − 2 = 8.",
      "Nokta soldaki dörtgene, çarpı sağdakine ait. Alttaki ortanca dörtgenin üzerinde işaret yok.",
      "Üçüncü yeri boş bırakırsan iki işleme de eşiyle buluşur. Diğer iki yerde birer çift farklı görünür.",
      "Bir çiftin katkısı +2’den −1’e iner. Bu iki dizilişin puanı 4 × 2 − 1 − 2 = 5 olur."
    ],
    "result": "Üçüncü yer 8 puanı korur. İlk karşılaştırmada göz ardı ettiğin bir ayrıntı, üç olasılığı birbirinden ayırdı."
  },
  "misconceptions": [
    {
      "myth": "Boşluk eksik bir taşın yerini kesin olarak gösterir.",
      "truth": "İki dizinin bugünkü hâli, bir kayıpla bir eklemeyi ayırmaya her zaman yetmez."
    },
    {
      "myth": "En iyi hizalama tektir.",
      "truth": "Aynı puana ulaşan farklı dizilişler bulunabilir. Tekrarlanan öğeler bunun iyi bir örneğidir."
    },
    {
      "myth": "Çizimde yan yana duran uçlar en yakın akrabadır.",
      "truth": "Dalların ortak düğümlerini izle. Düğümü döndürmek yakınlık ilişkilerini korur."
    }
  ],
  "glossary": [
    {
      "term": "Dizi",
      "definition": "Sırası önem taşıyan öğeler bütünü."
    },
    {
      "term": "Hizalama",
      "definition": "İki dizinin karşılaştırılan öğelerini aynı sütunda gösteren düzen."
    },
    {
      "term": "Boşluk",
      "definition": "Karşı satırda tek kalan bir öğenin hizasında açılan yer."
    },
    {
      "term": "Motif",
      "definition": "Bir dizi içinde ayırt edilebilen kısa örüntü."
    },
    {
      "term": "Uzaklık",
      "definition": "İki dizinin farklılığını seçilen kurala göre ifade eden sayı."
    },
    {
      "term": "Düğüm",
      "definition": "Bir soy ağacında dalların birleştiği nokta."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Algoritmalar dersinde en iyi puanla o puana ulaştıran yolları ayrı ayrı düşünebilirsin. Bir kavşağa eşit uzunlukta iki yol geliyorsa mesafeyi bilmek hangi yoldan geçildiğini söylemez.",
      "İstatistikte bir benzerliğin rastlantıyla ne sıklıkta oluşacağı sorulur. Soy ağaçlarında buna ikinci bir soru eklenir. Belirsiz sütunlara ilişkin kararını değiştirince hangi dallar yine birlikte kalıyor?"
    ],
    "topics": [
      "Dinamik programlama",
      "Log-olabilirlik oranı",
      "Permütasyon testi",
      "Uç değer (Gumbel) dağılımı",
      "Jukes–Cantor ve değişim modelleri",
      "Komşu birleştirme ve UPGMA",
      "Çoklu hizalama ve gizli Markov modelleri"
    ]
  },
  "quiz": [
    {
      "question": "Bir eşleşme uyumsuz çifte döndü. Diğer her şey aynıysa 8 puana ne olur?",
      "options": [
        "7’ye iner.",
        "6’ya iner.",
        "5’e iner."
      ],
      "answer": 2,
      "explanation": "İki puanlık ödül kalkar ve bir puanlık ceza gelir. Toplam kayıp üçtür."
    },
    {
      "question": "İki uzun ezginin yalnız bir ölçüsü aynı. Hangi bilgi doğrudan destekleniyor?",
      "options": [
        "Kısa bir ortak motif var.",
        "Bestecileri aynı.",
        "Ezgiler baştan sona aynı."
      ],
      "answer": 0,
      "explanation": "Benzerliği gördüğün bölüm bir ölçüyle sınırlı. Diğer bölümler ve kaynak için ayrıca kanıt gerekir."
    },
    {
      "question": "Bir düğüm çevresinde iki dal döndürüldü. Ne korunur?",
      "options": [
        "Uçların soldan sağa sırası",
        "Aynı düğümde birleşen dallar",
        "Her ucun sayfadaki yeri"
      ],
      "answer": 1,
      "explanation": "Bağlantı kesilmediği için ortak düğüm değişmez. Uçların konumları değişebilir."
    }
  ],
  "next": [
    {
      "href": "algoritmalar.html",
      "title": "Algoritmalar: Adımları Say",
      "why": "Birden çok yol aynı değeri verdiğinde algoritmanın neyi sakladığını incele."
    },
    {
      "href": "gen-ifadesi-ve-molekuler-biyoloji.html",
      "title": "Gen İfadesi ve Moleküler Bilgi Akışı Laboratuvarı",
      "why": "Dizideki bilginin bir hücrede nasıl karşılık bulduğunu araştır."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Soy boyunca bir özelliğin yaygınlaşmasını hangi kanıtların açıkladığını tartış."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Gördüğün kadar güçlü bir benzerliğin rastlantıyla ortaya çıkma olasılığını sorgula."
    }
  ],
  "sources": [
    {
      "title": "EMBL-EBI · What is sequence alignment?",
      "url": "https://www.ebi.ac.uk/training/online/courses/guide-to-sequence-analysis-tools/sequence-alignment/",
      "note": "Bir hizalamanın satırları, sütunları ve boşlukları nasıl okunur?"
    },
    {
      "title": "Wikipedia: Needleman–Wunsch algorithm",
      "url": "https://en.wikipedia.org/wiki/Needleman%E2%80%93Wunsch_algorithm",
      "note": "1970 makalesi, dinamik programlamanın dizilere ilk uygulamalarından biri; O(nm) karmaşıklık ve GCATGCG / GATTACA örneği."
    },
    {
      "title": "PubMed: Henikoff ve Henikoff 1992, Amino acid substitution matrices from protein blocks",
      "url": "https://pubmed.ncbi.nlm.nih.gov/1438297/",
      "note": "PNAS, 15 Kasım 1992: 500'den fazla protein grubundan yaklaşık 2000 blok; BLOSUM matrisleri."
    },
    {
      "title": "PubMed: Altschul ve ark. 1990, Basic local alignment search tool",
      "url": "https://pubmed.ncbi.nlm.nih.gov/2231712/",
      "note": "J Mol Biol, 5 Ekim 1990, NCBI: BLAST ve yerel hizalama puanlarının istatistiği."
    },
    {
      "title": "PubMed: Saitou ve Nei 1987, The neighbor-joining method",
      "url": "https://pubmed.ncbi.nlm.nih.gov/3447015/",
      "note": "Mol Biol Evol, Temmuz 1987: komşu birleştirme ve UPGMA dahil beş yöntemle benzetim karşılaştırması."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir boncuk fazlaysa bütün sıra mı değişmiştir?",
    "intro": "İki bileklik aynı desenle başlıyor. Üçüncü boncuktan sonra renkler bir türlü birbirini tutmuyor. Belki de ustanın yaptığı tek şey araya bir taş eklemekti. Boncukların sırasını bozmadan bu fikri nasıl sınarsın?",
    "lens": "İlk iki çifti yerinde bırak. Üst sırada bir yer açıldığında sarı boncuğun altına bak. Kaç çiftin yeniden buluştuğunu say.",
    "practice": "Boşluğu kaydır, aynı puanı veren yerleri bul",
    "takeaway": "Hizalama, hangi konumları karşılaştıracağını belirler. Eşit puanlı iki diziliş farklı çiftler önerebilir. Akrabalık hakkında konuşurken hem benzerliğin rastlantıyla ne kadar açıklanabildiğini hem de hangi eşlerin belirsiz kaldığını belirt."
  },
  "moments": {
    "Fazladan pembe taşın karşısı": {
      "at": 950,
      "question": "Boşluk hangi taşı tek başına bıraktı ve sağındaki kaç çift yeniden buluştu?",
      "description": "Üçüncü sütunda pembe taş yalnız kaldı. Sağında dört çift, solunda iki çift aynı rengi ve işareti taşıyor."
    },
    "Bir konum daha sağda": {
      "at": 950,
      "question": "Beş çift birbirini tutuyor. Boşluk dışında puan kaybettiren sütun hangisi?",
      "description": "Üçüncü sütunda sarı ile pembe karşı karşıya. Dördüncü sütunda alttaki sarı boncuğun üstü boş."
    }
  }
};
