window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mimarlik-tarihi-ve-yapi"] = {
  "predict": "Kırmızı nokta uçların hizasına geldiğinde zincirin gerçek boyu değişmiş olabilir mi? Dönüşün sonunda ortadaki noktayla bu hiza arasında ne kadar uzaklık kalacak?",
  "transfer": {
    "prompt": "Bir gravürdeki taş köprü, daha geç bir çizimde aynı açıklıkta ama daha basık görünüyor. Bir arkadaşın “İkinci dönemde ayaklara binen bütün kuvvetler artmış” diyor. Bu yorumu sınamak için hangi ölçüyü ve hangi belgeyi ararsın?",
    "answer": "Ölçekli iki kesitte açıklığı ve ayak hizasından tepeye yükselmeyi ölçerim. Yatayda eşit dağılmış aynı yol yükü altında basık örnekte yatay itki daha büyük olur. Düşey pay aynı kalır. İki çizimin aynı bakış açısını ve gerçekten farklı yapım evrelerini gösterdiğini bilmem gerekir. Onarım kayıtlarında köprü döşemesinin veya dolgunun değişip değişmediğini araştırırım."
  },
  "slug": "mimarlik-tarihi-ve-yapi",
  "title": "Mimarlık Tarihi ve Yapı: Taşı Ayakta Tutan Biçim",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir zinciri ters çevir, ardından taş köprünün kemerini alçalt. Yükün iki ayağa nasıl aktarıldığını izle. Kubbede hangi kuvveti tek kesitte göremezsin?",
  "hook": "Köprünün üzerinden geçenler aşağı doğru ağırlık verir. Peki kemerin ayakları niçin dışarı doğru bir itkiye de karşı koymak zorunda?",
  "bigIdea": "Zincirde halkalar birbirini çeker. Ters biçimli bir kemerde taşlar birbirine basar. Aynı yük dağılımını korursan bu iki dengeyi karşılaştırabilirsin. <strong>Ayaklara</strong> ulaşan kuvveti iki bileşene ayır. Biri aşağıya, diğeri dışarıya yönelir. Kemerin yüksekliği bu iki bileşeni farklı etkiler.",
  "story": [
    "İki eşit yükseklikteki noktaya bir zincirin uçlarını as. Zincir ortada sarkar. En alt halkasına bir ip bağladığını düşün. Şimdi zincirin fotoğrafını baş aşağı çevir. İşaretlediğin halka, yeni biçimin en üstüne çıktı. Taş ustası bu çizgiye baksa bir kemer görebilir. Peki zincirin çekilerek aldığı biçim, birbirine basan taşlara neden yol göstersin?",
    "Robert Hooke’un zincir benzetmesinde anahtar, her noktada kuvvetlerin nasıl dengelendiğidir. Asılı zincirde bir halkayı iki komşusu yukarı doğru çeker. Ters görüntüde onun yerindeki taşa iki komşusu aşağıdan destek verir. Yüklerin dağılımını da koruduğunda bu iki denge birbirinin karşılığıdır. Şimdi kemerin bir yanına fazladan yük ekle. Eski fotoğrafın verdiği eğri hâlâ iyi bir kılavuz mu?",
    "Bu soruyu kubbeye taşımak için Roma’daki Pantheon’u düşün. Kubbe tepesinde bir göz, yani dairesel bir açıklık var. Yapıyı ortadan kesersen iki yanda birer eğri görürsün. Yukarıdan bakınca bir de gözü ve onun çevresindeki halkaları fark edersin. Tek kesitin sakladığı kuvvetleri anlamak için atölyede küresel kabuk modelini aç.",
    "Bir tarihçi için aynı yapı başka bir soru daha doğurur. Bir kubbenin iç çapıyla yüksekliği birbirine yakınsa tasarımcının bunu amaçladığını nasıl anlarsın? Ölçüm, yapım tekniği ve yazılı kaynak farklı kanıtlar sunar. Ayasofya’nın onarım evrelerini ya da Sinan’ın farklı taşıyıcı düzenlerini karşılaştırırken ölçüyü hangi döneme ve hangi yapı parçasına bağladığını da yaz."
  ],
  "core": [
    {
      "heading": "Önce yükün yerini bul",
      "body": "Bir zincirin her halkası komşu halkaları kendine doğru çeker. Sarkma biçimine <strong>zincir eğrisi</strong> denir. Şimdi yükü eşit yatay aralıklarla yerleştir. Örneğin yolun her metresi aynı ağırlığı getirsin. Taşıyıcının kendi ağırlığını ihmal edersen bu kez bir <strong>parabol</strong> elde edersin.",
      "more": "İki eğri neden birbirine benziyor?",
      "further": "Düz bir yolun her metresinde eşit yük var. Zincirin ise kıyılara yakın, dikleşen bölümlerinde bir metre yatay aralığa daha fazla halka sığıyor. Sarkma azsa bu farkı gözle seçmek zor. Kemerin biçimini ararken önce yükü hangi uzunluğa göre dağıttığını belirt."
    },
    {
      "heading": "Aynı yük, farklı yatay itki",
      "body": "Kemerin oturduğu desteklere <strong>mesnet</strong>, aralarındaki yatay uzaklığa <strong>açıklık</strong> denir. Yük simetrikse her ayak ağırlığın yarısını taşır. Aynı açıklıkta kemeri alçalttığında yatay itki büyür. İki ayağın dışa doğru itildiğini düşün.",
      "more": "Parabolde yükseklik neden paydada?",
      "further": "Kemeri tepeden ikiye böl. Sol yarının ağırlığı qL/2, bu yükün merkeze yatay uzaklığı L/4. Tepeye göre dengeyi yazarken mesnetteki yatay itkinin kolu yükselme f kadardır. İki momenti eşitleyince H × f = qL² / 8 çıkar. f küçülürse aynı moment için H büyümelidir.",
      "advancedFormula": true,
      "formula": "H = qL² / (8f)",
      "formulaNote": "q yolun her metresine düşen yük, L açıklık, f mesnet hizasından tepeye yükselmedir. İdeal parabolün kendi ağırlığını hesaba katmıyoruz."
    },
    {
      "heading": "Taşların arasından geçen çizgi",
      "body": "İki taşın birleştiği yüzeye <strong>derz</strong> denir. Her derzde kuvvetlerin bileşkesinin geçtiği noktayı işaretle. Bu noktaların çizdiği yolu <strong>itki çizgisi</strong> diye adlandırırız. Aynı kemerde aynı yükler altında birden çok denge çizgisi bulabilirsin.",
      "more": "Çizgi taşın kenarına varırsa ne olur?",
      "further": [
        "İtki çizgisi halkanın yüzüne eriştiğinde derz bir menteşe gibi dönmeye başlayabilir. Bu olası dönme noktasına mafsal diyoruz. Simetrik yarım daire örneğinde sınır kalınlığa yaklaşırken tepeyi, iki yan bölgeyi ve iki üzengiyi, yani kemerin ayaklara oturduğu noktaları izle.",
        "Heyman’ın ideal modelinde taşların ezilmediğini, derzlerin kaymadığını ve çekme taşımadığını kabul ediyoruz. Sabit mesnetlerle bir denge çizgisinin taşın içinde kalabilmesi bu model için yeterlidir. Gerçek bir yapının durumuna bu çizimden karar veremezsin.",
        "t<sub>min</sub> / R ≈ 0,1075 değeri yalnız kendi ağırlığı altındaki yarım daire örneğinde, merkezden geçen doğrularla kesilmiş derzler için geçerlidir. R kemer ekseninin yarıçapıdır."
      ],
      "advancedFormula": true,
      "formula": "ρ = en büyük |e| / (t/2)",
      "formulaNote": "e merkezden sapma, t halka kalınlığıdır. ρ = 1 olduğunda çizgi bir yerde sınıra değer. Gerçek bir yapıda malzemenin durumu ve mesnet hareketleri ayrıca incelenir."
    },
    {
      "heading": "Kubbeyi bir de yukarıdan oku",
      "body": "Kubbeyi tek bir düşey kesitte görürsen yan yana kemerler hayal edebilirsin. Şimdi yatay bir kesit al. Bu kez bir çember görüyorsun. İnce bir kubbedeki yükleri anlamak için tepeden aşağı inen dilimleri ve bu dilimleri çevreleyen halkaları birlikte incele.",
      "more": "Çember kuvveti nerede yön değiştirir?",
      "further": "İnce bir küresel kabuğu önce tepeden aşağı inen portakal dilimleri, sonra yatay halkalar hâlinde düşün. Gözsüz, sabit kalınlıklı kabuğun kendi ağırlığı altındaki zar modelinde meridyenler basınç taşır. Çember kuvveti ise tepeden yaklaşık 51,8° uzaklıkta işaret değiştirir. Bir kemer kesitinden bu iki doğrultuyu birden okuyamazsın.",
      "advancedFormula": true,
      "formula": "N<sub>φ</sub> = −qa / (1 + cos φ) &nbsp; ve &nbsp; N<sub>θ</sub> = qa [1/(1 + cos φ) − cos φ]",
      "formulaNote": "q yüzey ağırlığı, a yarıçap ve φ tepeden ölçülen açıdır. Eksi basınç, artı çekme gösterir. Göz veya fener eklenince yükler ve sınır koşulları değişir."
    },
    {
      "heading": "Aynı yapının hangi hâline bakıyorsun?",
      "body": "Bir yapının ilk çizimiyle onarımdan sonraki kesitini yan yana koy. Birinde iç çapı, ötekinde dış çapı ölçersen iki sayı farklı çıkar. Önce ölçü uçlarını işaretle. Aynı kesiti ve tarihi bulduğunda bir tasarım kuralını sınamaya başlayabilirsin.",
      "more": "Önceden yazılmış ölçü kuralı neden önemli?",
      "further": "Vitruvius’un eustylos düzeninde sütun çapını bir modül sayarsın. Yükseklik 9,5 modül, orta açıklık 3 modül, öteki açıklıklar 2,25 modüldür. Bu kuralları önce yazıp cephenin ölçülerini sınamakla, yüzlerce ölçü arasından ilginç bir oran seçmek farklı kanıtlar üretir.",
      "advancedFormula": true,
      "formula": "n ölçüden n(n − 1)/2 çift",
      "formulaNote": "Sekiz uzunlukla 28 karşılaştırma yapabilirsin. On altı uzunlukta bu sayı 120’ye çıkar. Atölye, eşit uzunluk çiftlerini oran aramasından çıkarır."
    }
  ],
  "lab": {
    "intro": "İlk deneydeki parabolü taş kemerle karşılaştır. “İnce zincir eğrisi” örneğinde taşların ağırlığını da izleyebilirsin. Sonra <a href=\"#sutun-modulu-atolyesi\">18 metrelik cepheye iki sütun ekle</a> ve yeni sütunların boyunu tahmin et.",
    "experiments": [
      {
        "title": "Yarım dairede bir santimetrenin etkisi",
        "predict": "Kalınlığa bir santimetre eklemek itki çizgisinin taş içinde kalmasına yeter mi? Sınırda hangi derzleri izlemelisin?",
        "do": "“İnce yarım daire” örneğinde halka kalınlığını önce 0,53 sonra 0,54 metre yap. İkinci durumda en küçük ve en büyük itkiyi ayrı ayrı göster.",
        "observe": "Modelde sınır yaklaşık 0,537 metre. İki çizgideki temas adayları tepede, iki yanda ve iki üzengide toplanır.",
        "explain": "0,54 metrede iki çizgi birbirine çok yakındır. Beş konumu iki çizgiden birlikte okursun. Hepsinin aynı anda mafsallaştığını bu kare tek başına göstermez.",
        "id": "deney-en-ince-yarim-daire-ve-bes-mafsal"
      },
      {
        "title": "Yükü tepeden yana taşı",
        "predict": "Tepe yükünde iki kemerin itki çizgileri nerede farklılaşıyor?",
        "do": "“Sivri kemer, tepede yük” örneğini aç. Eksen biçimini yarım daireye çevir. Sonra tekil yükü yana sürükle.",
        "observe": "Tepedeki 150 kN yükle sapma sivri kemerde yaklaşık %72, yarım dairede %108. Yük yana kayınca simetri bozulur.",
        "explain": "Yükü bir noktaya topladığında itki çizgisi orada yön değiştiriyor. Sivri tepe bu örnekte o yola daha iyi uyuyor. Kemerin biçimiyle birlikte yüksekliğin de değiştiğini karşılaştırmana ekle.",
        "id": "deney-sivri-kemer-neden-tepedeki-yuku-sever"
      },
      {
        "title": "Kubbede yatay halka ve düşey kesit",
        "predict": "Kubbe 50°’de biterse çember kuvveti çekmeye döner mi?",
        "do": "“Tonoz ve kubbe” bölümünde “Yarım küre” ile “Basık kubbe (50°)” örneklerini aç. İşaret değişimini ve yatay itkiyi ayrı ayrı oku.",
        "observe": "Yarım kürede geçiş 51,8° dolayında. Basık örnek bu açıya erişmez. Tabanındaki yatay itki ise 0,391 qa olur. Burada q yüzey ağırlığı, a kürenin yarıçapı.",
        "explain": "Çember çekmesinin kaybolması tabandaki bütün kuvvetleri sıfırlamaz. Örneğin q = 20 kN/m² ve a = 20 m iken 50°’deki çember kuvveti yaklaşık −14 kN/m, tabandaki yatay itki ise yaklaşık 156,5 kN/m. Eksi işareti çemberdeki basıncı gösterir.",
        "id": "deney-kubbede-cember-cekmesi-nerede-baslar"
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
    "title": "İki köprü, aynı yol yükü",
    "prompt": "12 metrelik açıklığı geçen parabol biçimli bir kemere yolun her metresi 4 kilonewton yük veriyor. Tepe yüksekliği 4 metreden 2 metreye inerse ayaklara iletilen kuvvetler nasıl değişir? Bu örnekte kemerin kendi ağırlığını ihmal et.",
    "steps": [
      "Önce bütün yolu hesaba kat. Metre başına 4 kilonewton ile 12 metreyi çarp. Toplam 48 kilonewton, kısaca 48 kN bulursun.",
      "Yük iki tarafa eşit dağılıyor. Her ayağın düşey payı 48 / 2 = 24 kN. Kemerin yükselmesi bu payı değiştirmiyor.",
      "Yatay itkiyi H = qL² / (8f) ile bul. İlk durumda 4 × 12² / (8 × 4) = 18 kN. Bu değer her ayakta dışa doğru etki eder.",
      "Yüksekliği 2 metreye indir. Payda yarıya düştü. Yatay itki 4 × 12² / (8 × 2) = 36 kN oldu."
    ],
    "result": "Her iki durumda da bir ayağa düşen düşey yük 24 kN. Yatay itki 18 kN’dan 36 kN’a çıktı. Şimdi bu kez yüksekliği sabit tutup yol yükünü iki katına çıkar. Hangi oklar uzayacak?"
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
      "definition": "Bir derzin bir kenarı çevresinde dönmesine izin veren bağlantı. İtki çizgisinin kenara ulaşması olası mafsal yerini gösterir."
    },
    {
      "term": "Katener (zincir eğrisi)",
      "definition": "Kendi ağırlığı altında asılı düzgün bir zincirin eğrisi. Aynı yük dağılımında ters biçimi basınçla taşınan bir kemere örnek olur."
    },
    {
      "term": "Çember kuvveti",
      "definition": "Kubbede yatay halka boyunca etkiyen kuvvet. Kendi ağırlığını taşıyan düzgün, ince ve gözsüz yarım küre modelinde tepeden yaklaşık 51,8° sonra çekmeye geçer."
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
      "Yapı statiğinde aynı yükler için olası denge çizgilerini, mimarlık tarihinde aynı yapı için farklı dönemlere ait belgeleri karşılaştırırsın. Bir rölöve üzerinde çatlağın konumunu işaretle. Sonra gözlemin tarihini, onarım kaydını ve hesapta sabit kabul ettiğin mesnetleri ayrı katmanlarda göster. Modelin sınanması için hangi bilginin eksik kaldığını belirt.",
      "Kendi ağırlığını taşıyan yarım daire kemerde, kesitteki uzunlukların her birini ikiye katla. Bir metre derinlik başına kesit alanı ve ağırlık dört katına çıkar. Moment kolları iki katına çıktığı için ağırlık momenti sekiz kat büyür. Yüksekliğe böldüğünde yatay itki de dört katına çıkar. Başlangıçtaki köprü örneğinde ise metre başına yol yükü sabitti. Bu iki deneyi karşılaştırırken hangi yükü nasıl değiştirdiğini yaz."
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
      "question": "Açıklık ve her metreye düşen yol yükü sabit. İdeal parabol kemerin yükselmesini yarıya indiriyorsun. Her bir ayakta ne beklenir?",
      "options": [
        "Yalnız düşey yük iki katına çıkar.",
        "Yatay itki iki katına çıkar, düşey yük sabit kalır.",
        "İki bileşen de yarıya iner.",
        "Yalnız yatay itki yarıya iner."
      ],
      "answer": 1,
      "explanation": "Toplam yük sabit ve ayaklar arasında eşit paylaşılıyor. Yükselme yarıya inince yatay itkinin moment kolu kısalıyor. Dengeyi korumak için yatay itki iki katına çıkıyor."
    },
    {
      "question": "Sabit kalınlıklı, gözsüz ve yalnız kendi ağırlığını taşıyan küresel bir kubbede çember kuvveti tepeden 51,8° sonra çekmeye geçiyor. Kubbe nerede biterse bu bölgeye hiç ulaşmaz?",
      "options": [
        "90°",
        "60°",
        "50°",
        "75°"
      ],
      "answer": 2,
      "explanation": "50°’de biten kubbe işaret değişimine varmadan sona erer. Bu, tabanda yatay itki bulunmadığı anlamına gelmez."
    },
    {
      "question": "İki farklı tarihe ait kubbe çizimindeki çaplar uyuşmuyor. Bir onarımın çapı değiştirdiğini söylemeden önce hangi kanıtı ararsın?",
      "options": [
        "Çizimlerdeki renk sayısını",
        "Yapının üslup etiketini",
        "Aynı sınırlar arasında ölçekli ölçülerle tarihli onarım kayıtlarını",
        "Çap ile yüksekliğin altın orana yakınlığını"
      ],
      "answer": 2,
      "explanation": "Bir çizim iç çapı, öteki dış çapı gösterebilir. Aynı ölçüm noktalarını kullandıktan sonra tarihlerle onarım belgelerini karşılaştırmak gerekir."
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
      "at": 800,
      "question": "Kırmızı noktanın yükseldiği mesafe ile ince eğrinin sarktığı mesafeyi hangi çizgiye göre karşılaştırırsın?",
      "description": "İki ucu birleştiren yatay çizgi simetri eksenidir. Kırmızı nokta bu eksenin yaklaşık 119 birim üstünde. İlk eğrinin ortası aynı miktarda aşağıda."
    }
  },
  "reading": {
    "question": "Kemer, köprünün ayaklarını neden dışa doğru iter?",
    "intro": "Bir zinciri iki ucundan tut. Ortadaki halka aşağı sarkar. Aynı eğriyi ters çevirdiğinde taş kemerin tepesiyle karşılaşırsın. Yükün nereye gittiğini anlamak için önce uçlardaki kuvvetlerin yönüne bakacağız.",
    "lens": "İki sarı nokta kemerin oturduğu yerleri gösteriyor. Uçlar sabitken kırmızı halkanın dönüşünü soldaki küçük çizimden de izle. Kılavuzları açıp sarkma ile yükselmeyi karşılaştır.",
    "practice": "Açıklığı koru, kemeri alçalt",
    "takeaway": "Önce yükün nasıl dağıldığını ve ayakların nerede olduğunu belirle. Biçimi değiştirirken yatay itkiyi düşey paydan ayrı izle. Tarihî bir yapıyı yorumlarken de kullandığın çizimin hangi yapım evresini gösterdiğini sor."
  }
};
