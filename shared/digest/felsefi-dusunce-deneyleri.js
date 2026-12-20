window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["felsefi-dusunce-deneyleri"] = {
  "slug": "felsefi-dusunce-deneyleri",
  "predict": "Son kapının arkasında sıfırdan büyük bir pay var. Onu görmeden hangi sayının artacağından eminsin? En düşük pay mı, dağıtılan toplam mı?",
  "transfer": {
    "prompt": "Üç atölye için iki çalışma programı var. Birinde her atölyeye 6 saat, diğerinde sırasıyla 7, 8 ve 9 saat ayrılıyor. İki arkadaş da ikinciyi seçti. Toplam süreyi artırıp en kısa süreyi azaltan üçüncü bir program kur. Kim hangi gerekçeyle oyunu değiştirir?",
    "answer": "Örneğin 5, 9 ve 12 saat öner. Toplam 24’ten 26’ya yükselir. En kısa süre 7’den 5’e düşer. Toplamı büyütmek isteyen üçüncü programa geçer. En az süre verilen atölyeyi gözeten ikinci programda kalır. Bu kez 26 saatin gerçekten ayrılabilir olduğunu da varsaydın."
  },
  "title": "Felsefi Düşünce Deneyleri: Hayal Edilen Durum, Gerçek Sorun",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Aynı oyu veren iki arkadaşın gerekçelerini beş payı yeniden dağıtarak sına. Sonra geminin kalaslarını değiştir ve hangi ilkeye bağlı kaldığını düşün.",
  "hook": "İkiniz de B’ye oy verdiniz. Aynı şeyi mi savunuyorsunuz? Beş kapıdan birinin ardındaki pay senin olacak. Hangisi olduğunu öğrenmeden bir dağılım seçeceksin. Sen en az alanı gözetiyorsun. Arkadaşın dağıtılan toplamı önemsiyor.",
  "bigIdea": "Bir <strong>düşünce deneyinde</strong> hayalî bir durum kurup bir fikri sınarsın. Önce kararının gerekçesini söyle. Sonra tek bir ayrıntıyı değiştir. İlk gerekçen seni hâlâ savunmak istediğin karara götürüyor mu?",
  "story": [
    "Arkadaşın oy pusulasını açıyor. İkiniz de B yazmışsınız. “En az alanın payı artsın istedin, değil mi?” diye soruyorsun. “Onu hiç hesaplamadım” diyor. “Ben sadece hepsini topladım.” Aynı sonuca iki ayrı yoldan varmışsınız. Bunu başkasına nasıl gösterebilirsiniz?",
    "Arkadaşın bir kâğıda beş yeni sayı yazıyor. En küçük pay 20’ye iniyor ama toplam 425’e çıkıyor. Bu kez oylarınız ayrılıyor. Bunun üzerine başka bir arkadaşınız “Toplamı siz seçiyorsanız beş kişiye de 85 versenize” diyor. İtirazı yerinde. Hangi paylaşımların mümkün olduğunu belirtmeden adil bir seçim yaptığınızı söylemek zor.",
    "John Rawls’un <strong>cehalet peçesi</strong> de bilgiyi sınırlayan bir düşünce deneyi. Toplumdaki yerini bilmeseydin temel kurumların hangi ilkelere göre işlemesini isterdin? Beş kapı bu sorunun bir parçasını canlandırıyor. Gerçek bir toplumda hangi özgürlüklerin güvence altında olduğunu, eğitime kimin erişebildiğini de sormak gerekir."
  ],
  "core": [
    {
      "heading": "Neyi bilmediğini söyle",
      "body": "Kapıların ardındaki payları karşılaştırabilirsin. Bilmediğin şey, hangi payın sana düşeceği. Bu bilgi eksikliği seni kendi çıkarının ötesini düşünmeye çağırır. Beş kapıdan birine mutlaka girecek olman her kapının eşit olasılıkla açılacağını gösterir mi?",
      "more": "Rawls neden konum bilgisini gizler?",
      "further": [
        "Kimin hangi konuma geçeceğini önceden bilmek, kişiye kuralları kendi lehine tasarlama fırsatı verir. Rawls, başlangıç durumunda tarafların topluma ilişkin genel bilgileri koruyup kendilerine ilişkin bilgileri bir kenara bırakmasını ister. Adalet sekmesindeki eşit olasılıklı çekilişi bu derse biz ekledik."
      ]
    },
    {
      "heading": "İki karar kuralını ayır",
      "body": "Bir seçenekten alabileceğin en küçük paya bak. Seçenekler arasında bu payı en çok yükselten düzeni seçersen <strong>maximin</strong> kuralını uygulamış olursun. Arkadaşınsa beş payın toplamına bakıyor. Bir kapıya fazladan bir pul eklenirse bu iki sayı da artar mı?",
      "more": "Ortalama ile risk hesabını karşılaştır",
      "further": [
        "İki düzende de beş pay olduğu için toplamı büyük olanın ortalaması da büyük. Adalet sekmesindeki ρ işareti riskten kaçınmanın derecesini gösterir. Eşit olasılık varsayımıyla ρ sıfırken ortalama belirleyicidir. Katsayı arttıkça küçük paylar daha çok ağırlık kazanır. Bu hesap riskli bir seçeneği hangi sabit paya denk gördüğünü anlatır."
      ],
      "formula": "KE = (⅕ × Σ xᵢ<sup>1−ρ</sup>)<sup>1/(1−ρ)</sup>",
      "formulaNote": "xᵢ beş pozitif paydan biridir. Σ beş terimi toplar. ρ = 1 için bu ifade yerine beş payın çarpımının beşinci kökünü alırsın. KE, kesinlik eşdeğeridir.",
      "advancedFormula": true
    },
    {
      "heading": "İlk gerekçene itiraz et",
      "body": "“Toplam arttığında en az alan da daha çok alır” diyen birine ne gösterirdin? Toplamı büyüyen ama bir payı küçülen bir örnek ara. Küçülen pay önceki en küçük payın da altına inerse bir <strong>karşı örnek</strong> buldun.",
      "more": "Bir gemi ve iki ölçüt",
      "further": [
        "Theseus’un gemisinin kalaslarını tek tek yenilediğini düşün. Yolculuğunu sürdüren gemiyi mi, özgün parçaları mı izlersin? Eski kalasları bir araya getirip ikinci bir gemi yapmak iki ölçütün farklı nesneleri gösterebilmesini sağlar. Aynı ayrımı Kimlik sekmesinde anıları paylaşıp ayrı hayatlar süren iki kişi için sınayabilirsin."
      ]
    },
    {
      "heading": "Kararını başka bir durumda sına",
      "body": "Tramvay örneğinde beş kişiyi kurtarma sonucu aynı kalırken bir başkasının nasıl zarar gördüğü değişir. Çin odasında da doğru cevabı vermek ile cevabın anlamını bilmek ayrılabilir. Her seferinde iki yargıyı ayıran ayrıntıyı bul.",
      "more": "Sonuç, amaç ve araç",
      "further": [
        "Çifte etki öğretisindeki tartışmalardan biri, kötü bir sonucu öngörmek ile onu amaca ulaşmanın aracı olarak istemek arasındaki ayrımdır. Döngüdeki işçi orada olmasaydı tramvay geri dönerdi. Bazı yorumcular işçinin bedeninin aracı durdurması ile ölmesini birbirinden ayırır. Ahlak sekmesindeki eşleşme yalnızca orada tanımlanan yorumu sınar."
      ]
    }
  ],
  "lab": {
    "intro": "Her denemede önce kararını yaz. Tek bir koşulu değiştirdiğinde yanıtın değişiyorsa buna yol açan ayrıntıyı açıkla.",
    "experiments": [
      {
        "id": "deney-oruntun-hangi-ilkeye-uyuyor",
        "title": "Tramvayda hangi ayrım işe yarıyor?",
        "predict": "Makasta ve döngüde kolu çeken ama köprüde kimseyi itmeyen birinin üç kararını da yalnız kurtulanların sayısıyla açıklayabilir misin?",
        "do": "Ahlak sekmesinde Makas ve Döngü için evet, Köprü için hayır de. Sonra yalnız Döngü yanıtını hayıra çevir.",
        "observe": "İlk üç yanıtın tümü kişisel güç ayrımıyla uyuşuyor. Çifte etki satırı 2 / 3 gösteriyor. Döngüyü değiştirince bu satır 3 / 3 oluyor.",
        "explain": "Üç durumda da beş kişi kurtulabilir. İlk örüntüde kişi kolu çekmekle birini itmek arasında ayrım yapıyor. Eşleşme bu kararları betimliyor. Bir ilkeyi savunmak için neden bu ayrımın önemli olduğunu da açıklamalısın."
      },
      {
        "id": "deney-kalaslar-nereye-giderse-gemi-oraya-mi-gider",
        "title": "Eski kalaslarla ikinci bir gemi",
        "predict": "Bütün kalaslar değişince eski kalasların saklanması hangi görüşün kararını etkiler?",
        "do": "Kimlik sekmesinde önce Plutarkhos’u, ardından Hobbes’u seç. İki gemideki özgün kalasları say. Son olarak Yarı yarıya seçeneğini dene.",
        "observe": "Hobbes örneğinde özgün kalasların hepsi B’de. Çoğunluk ölçütü B’yi, süreklilik A’yı gösteriyor. Kalaslar 15’e 15 bölününce çoğunluk kalmıyor.",
        "explain": "Yolculuğu izleyen kişi için onarılan gemi aynı rotada kalıyor. Malzemeyi izleyen kişinin gerekçesi ise sökülen kalasların başına ne geldiğine bağlı."
      },
      {
        "id": "deney-kusursuz-yanit-sifir-anlama",
        "title": "Soruyu anlamadan cevap vermek",
        "predict": "Çince bilmeden beş soruya doğru yanıt verirsen üçüncü sorunun ne anlama geldiğini de bilebilir misin?",
        "do": "Zihin sekmesinde her kâğıdın simgelerini kural kitabında bul. Karşılarındaki işaretleri seç. Beş kâğıt bitince çevirileri aç.",
        "observe": "Beş eşleşme de doğruysa sayaç 5 / 5 gösterir. Üçüncü kâğıtta Çince anlayıp anlamadığın sorulmuş. Kuralları izleyerek anladığını bildirdin.",
        "explain": "Searle, doğru simgeleri üretmenin anlamaya yetip yetmediğini sorar. Karşı görüşlerden biri anlamayı odadaki kişiyle birlikte bütün sisteme yükler. Bu kısa deneme sistemin anlayıp anlamadığına tek başına karar verdirmez."
      },
      {
        "id": "deney-riskten-kacindikca-secim-nasil-kayar",
        "title": "B’ye çıkan iki yol",
        "predict": "Düşük paylara daha fazla ağırlık verdikçe ortalaması en yüksek olan düzeni seçmeyi sürdürür müsün?",
        "do": "Adalet sekmesinde riskten kaçınma derecesini önce 0, sonra 1,5 ve 2 yap. Beklenen fayda satırıyla maximin satırını karşılaştır.",
        "observe": "Beklenen fayda hesabı sırasıyla C, D ve B’yi seçiyor. Maximin üç denemede de B’de kalıyor.",
        "explain": "Katsayı 2 olduğunda iki kuralın seçimi aynı. Katsayıyı düşürünce yalnız biri değişiyor. Böylece B oyunu tek başına görerek kuralı çıkaramayacağını bir kez daha gösterdin."
      }
    ]
  },
  "wow": [
    {
      "title": "Toplamı sabit tut",
      "body": "B’nin 330 birimini eşit dağıtınca beş pay da 66 olur. Toplamla ilgilenen iki seçenek arasında kararsız kalabilir. En düşük payı gözeten içinse fark 21 birim."
    },
    {
      "title": "İki kişiye birden aynı kişi diyebilir misin?",
      "body": "Bir düşünce deneyinde iki ayrı kişi senin tüm anılarını paylaşsın. İkisi de seninle özdeş olsaydı birbirleriyle de özdeş olmaları gerekirdi. Bu güçlük, anı sürekliliğinin kimlik için yeterli olup olmadığını tartışmaya açar."
    },
    {
      "title": "Kırmızıyı ilk kez görmek",
      "body": "Mary renklerin fiziğini tüm ayrıntılarıyla biliyor. İlk kez kırmızı gördüğünde bir olgu mu öğrendi, yoksa yeni bir tanıma becerisi mi kazandı? İki açıklamayı ayıracak bir soru kur."
    }
  ],
  "worked": {
    "title": "B’de anlaşanlar C’de ne yapar?",
    "prompt": "A’da herkes 40 alıyor. B’de paylar 45, 50, 60, 75 ve 100. C’de 20, 55, 80, 110 ve 160. Önce A ile B, sonra B ile C arasında oy verin. Sen en küçük payı, arkadaşın toplamı büyütmek istiyor.",
    "steps": [
      "A’da en küçük pay 40. Toplam 5 × 40 = 200.",
      "B’de en küçük pay 45. Toplam 45 + 50 + 60 + 75 + 100 = 330. Hem 45 > 40 hem 330 > 200. İkiniz de B’yi seçersiniz.",
      "C’nin ilk payı 20. Kalan dört payın hepsi bundan büyük. En küçük pay 45’ten 20’ye indiği için sen B’de kalırsın.",
      "C’nin toplamı 20 + 55 + 80 + 110 + 160 = 425. Arkadaşın 330 yerine 425’i seçer. Onun oyu C’ye gider."
    ],
    "result": "C, “Toplam artarsa en küçük pay da artar” iddiasına karşı örnektir. Bu hesapla iki ilkenin farklı kararlar verebildiğini gösterdin. Hangisini savunacağın için ayrıca bir gerekçe gerekiyor."
  },
  "misconceptions": [
    {
      "myth": "Toplam değişmediyse en küçük pay da sabittir.",
      "truth": "C’de 30 birimi son kapıdan ilkine taşı. Toplam 425 kalır. En küçük pay 20’den 50’ye çıkar."
    },
    {
      "myth": "Yerimi bilmiyorsam bütün kapıların olasılığı eşittir.",
      "truth": "Hangi kapıya gideceğini bilmemek, seçimin nasıl yapıldığını söylemez. Her kapıya birer bilet koyulması ek bir koşuldur."
    },
    {
      "myth": "Çoğunluğun kararı doğru ilkeyi gösterir.",
      "truth": "Anket kaç kişinin hangi yanıtı verdiğini gösterir. Bir eylemi savunurken o eylemin neden haklı görülebileceğini ayrıca açıklarsın."
    }
  ],
  "glossary": [
    {
      "term": "Düşünce deneyi",
      "definition": "Bir düşünceyi sınamak için koşullarını açıkça belirlediğin hayalî durum."
    },
    {
      "term": "Sezgi",
      "definition": "Bir durum karşısında gerekçelerini tek tek incelemeden önce verdiğin ilk yargı."
    },
    {
      "term": "Çifte etki öğretisi",
      "definition": "Öngörülen bir zarara yan etki olarak yol açmak ile o zararı araç olarak amaçlamak arasında ahlaki ayrım yapan öğreti."
    },
    {
      "term": "R ilişkisi",
      "definition": "Parfit’te anıların, niyetlerin ve diğer psikolojik bağlantıların uygun nedenlerle süreklilik göstermesi."
    },
    {
      "term": "Güçlü yapay zekâ",
      "definition": "Searle’ün tartıştığı, uygun programı çalıştırmanın bir bilgisayarın gerçekten anlaması için yeterli olduğu görüşü."
    },
    {
      "term": "Fizikselcilik",
      "definition": "Var olan her şeyin fiziksel olduğu ya da fiziksel olana dayandığı görüşü."
    },
    {
      "term": "Maximin",
      "definition": "Her seçeneğin en küçük getirisini bulup bunların en büyüğünü seçme kuralı."
    },
    {
      "term": "Deneysel felsefe",
      "definition": "Felsefi sorulara verilen yanıtları ve bu yanıtları etkileyen etkenleri deney ve anketlerle araştıran yaklaşım."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir felsefe seminerinde beş kapı örneğini iki biçimde savunabilirsin. Önce geçerli bir çıkarım kur. Sonra en tartışmalı öncülü seçip onu zorlayacak yeni bir durum tasarla.",
      "Deneysel felsefede aynı senaryonun iki sürümünü farklı gruplara verip yanıtları karşılaştırabilirsin. Hangi sözcüğü değiştirdiğini ve kişileri nasıl seçtiğini kaydet. Yanıt farkı için başka açıklamalar da ara."
    ],
    "topics": [
      "Etik kuramları",
      "Kişisel kimlik",
      "Zihin felsefesi",
      "Siyaset felsefesi",
      "Karar kuramı",
      "Bilim felsefesi",
      "Deneysel felsefe"
    ]
  },
  "quiz": [
    {
      "question": "İki kişi de B’yi seçti. Aralarındaki gerekçe farkını hangi yeni dağılım açığa çıkarır?",
      "options": [
        "Her payı beş artıran",
        "Toplamı artırıp en küçük payı düşüren",
        "Her payı beş azaltan"
      ],
      "answer": 1,
      "explanation": "İlk ve son değişiklikte iki ölçüt aynı yönde hareket eder. İkinci değişiklikte toplam artarken en düşük pay küçülür."
    },
    {
      "question": "C’de beşinci paydan birinciye 120 birim aktardın. Şimdi en küçük pay kaç?",
      "options": [
        "40 birim",
        "55 birim",
        "140 birim"
      ],
      "answer": 0,
      "explanation": "Paylar 140, 55, 80, 110 ve 40 oldu. Birinci pay büyüdü ama beşinci pay 160 − 120 = 40’a indi."
    },
    {
      "question": "Eski kalaslarla ikinci bir gemi yapmak hangi iki ölçütü ayırır?",
      "options": [
        "Boy ile genişliği",
        "Hız ile yolculuk süresini",
        "Özgün parçaları korumak ile kesintisiz kullanımı"
      ],
      "answer": 2,
      "explanation": "Eski parçalar yeni kurulan gemide bulunurken onarılan gemi yolculuklarını sürdürebilir. Her iki ölçütü de tek bir geminin karşılaması gerekmez."
    }
  ],
  "next": [
    {
      "href": "epistemoloji.html",
      "title": "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım",
      "why": "Bilginin bir tanımını Gettier örnekleriyle sına."
    },
    {
      "href": "mantik-ve-argumantasyon.html",
      "title": "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar",
      "why": "Bir düşünce deneyini öncüllerine ayır ve sonucun onlardan çıkıp çıkmadığına bak."
    },
    {
      "href": "bilinc-kuramlari.html",
      "title": "Bilinç: Zor Sorun, Maskeleme, Dikkat Kırpması, Kuramlar ve Cogitate",
      "why": "Mary’nin gördüğü kırmızıdan yola çıkarak bilinç üzerine nasıl deney yapılabileceğini incele."
    },
    {
      "href": "makine-ogrenmesi-derin-ogrenme-llm.html",
      "title": "Makine Öğrenmesi: Gradyan İnişi, Sinir Ağları ve Dil Modelleri",
      "why": "Çin odasındaki simge eşleştirme ile bir dil modelinin nasıl öğrendiğini karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Original Position",
      "url": "https://plato.stanford.edu/entries/original-position/",
      "note": "Başlangıç durumu ve maximin kuralının hangi özel koşullarda savunulduğu için 6.2 bölümüne bak."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Thought Experiments",
      "url": "https://plato.stanford.edu/entries/thought-experiment/",
      "note": "Düşünce deneylerinde bir savın nasıl sınandığına ilişkin farklı yaklaşımlar."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Doctrine of Double Effect",
      "url": "https://plato.stanford.edu/entries/double-effect/",
      "note": "Araç ile yan etki ayrımına yöneltilen itirazlar."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · The Chinese Room Argument",
      "url": "https://plato.stanford.edu/entries/chinese-room/",
      "note": "Searle’ün savı ile anlamayı bütün sisteme yükleyen görüşün karşılaştırması."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "A düzeni": {
      "at": 570,
      "question": "Son pay 20 de olabilir, 60 da. Bu iki durumda en düşük pay ne olur?",
      "description": "A’da dört kapı açık. Dördünde de 40 var. Beşinci kapının perdesi kapalı."
    },
    "B düzeni": {
      "at": 570,
      "question": "Görünen en küçük pay kaç? Beşinci kapıya ne koyarsan koy bu sayıyı neden yükseltemezsin?",
      "description": "B’de 45, 50, 60 ve 75 görünüyor. Beşinci pay hâlâ kapalı. İlk dört payın toplamı 230."
    }
  },
  "reading": {
    "question": "İkiniz de B’ye oy verdiniz. Aynı şeyi mi savunuyorsunuz?",
    "intro": "Beş kapıdan birinin ardındaki pay senin olacak. Hangisi olduğunu öğrenmeden bir dağılım seçeceksin. Sen en az alanı gözetiyorsun. Arkadaşın dağıtılan toplamı önemsiyor.",
    "lens": "Önce A’da, sonra B’de perdelerin açılmasını izle. Her pul 5 birim. Son perde kalkmadan önce en küçük pay için ne söyleyebilirsin?",
    "practice": "Bir oyu değiştir, toplamı koru",
    "takeaway": "B’de hem en düşük pay hem toplam A’dakinden büyük. İkiniz de B’yi seçtiniz. C’de toplam büyürken en küçük pay düştü ve oylarınız ayrıldı. Bir düşünce deneyinde gerekçeni sınamak için başka bir ilkenin seni farklı bir karara götüreceği bir durum kur."
  }
};
