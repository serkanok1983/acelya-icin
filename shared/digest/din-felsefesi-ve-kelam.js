window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["din-felsefesi-ve-kelam"] = {
  "slug": "din-felsefesi-ve-kelam",
  "title": "Din Felsefesi ve Kelâm: Argümanı Öncül Öncül Okumak",
  "field": "Din ve İnanç",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Yıldızlı bir taş hangi kutudan gelmiş olabilir? Bir gözlemin bir görüşü desteklemesiyle öncüllerin bir sonucu zorunlu kılmasını ayır.",
  "hook": "Bir işaret hangi durumda karar vermeye yetmez? İki kutuda onar taş var. Arkadaşın yirmi taşı karıştırıp rastgele birini seçti. Yalnızca üstünde yıldız olduğunu biliyorsun. Taşın hangi kutudan geldiğini kesin söyleyebilir misin?",
  "predict": "Yıldızlı taşı görünce ikinci kutuya verdiğin olasılık artacak mı, aynı mı kalacak? Hangi iki sayıyı karşılaştırırsın?",
  "transfer": {
    "prompt": "Bir arkadaşın “Özgür iradenin yanlış seçime imkân verdiğini gösterdim. Demek ki orman yangınında bir hayvanın neden acı çektiğini de açıkladım” diyor. Yanıtında hangi iki soruyu ayırırsın?",
    "answer": "Özgür seçim ile yanlışın aynı dünyada bulunabilmesi mantıksal bir olasılık gösterir. Bu yangının insan seçiminden kaynaklandığını ya da söz konusu acıya neden izin verildiğini henüz bilmiyorum. Belirli olay için ek bir açıklama gerekir. Acının bir görüş altında ne kadar beklendiği de ayrı bir soru."
  },
  "bigIdea": "Din felsefesinde kötülük sorununu iki ayrı soruyla inceleyebilirsin. Tanrı’nın varlığı ile kötülüğün varlığı mantıken bağdaşır mı? Bağdaşabiliyorsa bile karşılaştığımız acılar bir görüş altında ötekine göre daha az mı beklenir? Birine yanıt verdiğinde öteki hâlâ açık kalabilir.",
  "story": [
    "Arkadaşın kapalı elini açıyor. Yıldızlı taşı gördün. “Bunun ikinci kutudan gelme olasılığı arttı” diyorsun. Arkadaşın ilk kutudaki yıldızları gösterip “Oradan da gelebilir” diye itiraz ediyor. İkiniz de haklı olabilirsiniz. O sana mümkün bir başka yol gösterdi. Sen iki yolun ne kadar olası olduğunu karşılaştırmıştın.",
    "Din felsefesinde bu ayrımın bir karşılığını kötülük sorununda bulursun. Mantıksal itirazda, Tanrı’ya yüklenen niteliklerle kötülüğün aynı dünyada bulunmasının çelişki doğurduğu ileri sürülür. Böyle bir çelişkiyi göstermek için iyi bir varlığın hangi kötülükleri önleyeceği konusunda ek öncüllere ihtiyaç duyulur. Bu öncülleri haritada tek tek çıkarabilirsin.",
    "Şimdi bir orman yangınında acı çeken bir hayvanı düşün. William Rowe böyle bir örnekle, daha büyük bir iyilikten vazgeçmeden önlenebilecek acıların bulunup bulunmadığını sorar. Paul Draper ise haz ve acı hakkındaki gözlemleri iki ayrı görüş altında karşılaştırır. Taşların aksine burada önümüzde sayabileceğimiz iki kutu yok. Bir görüşün hangi gözlemleri ne ölçüde beklettiği tartışmanın bir parçası.",
    "Kelâmda ahlaki değerlerin nasıl bilindiği de tartışılır. Bir eylemin iyi olduğunu akılla kavrayabilir miyiz? Vahiy hangi bilgiyi sağlar? Kelâm ve felsefe sekmesinde hüsün ve kubuh üzerine Mu‘tezile, Eş‘ariyye ve Mâtürîdiyye sütunlarını karşılaştır. Bir görüşü eleştirmeden önce onun iyi ve kötü hakkında hangi gerekçeyi kabul ettiğini yaz."
  ],
  "core": [
    {
      "heading": "Ne zaman bir olasılığı elersin?",
      "body": "İlk kutuda hiç yıldız olmasaydı yıldızlı taşın ikinci kutudan geldiğini kesin söylerdin. Gerekçen iki <strong>öncüle</strong> dayanır. Taş sadece bu iki kutudan birinden gelebilir ve ilk kutuda yıldız yoktur. İlk kutuda bir yıldız bulman bu çıkarımı nasıl etkiler?",
      "more": "Geçerli bir çıkarımın öncülleri doğru mu?",
      "further": [
        "Öncüller doğruyken sonucun yanlış olması imkânsızsa çıkarım <strong>geçerlidir</strong>. Öncüller gerçekten de doğruysa argüman <strong>sağlamdır</strong>. İlk kutuda bir yıldız bulman, örnekteki ikinci öncülün yanlış olduğunu gösterir. Çekilen taş yine de ikinci kutudan gelmiş olabilir.",
        "Argüman haritasında bir öncülü askıda bırakırsan program yalnız kabul ettiğin öncüllerle çalışır. Bunların hepsinin doğru, sonucun yanlış olduğu bir durum bulursa onu <strong>karşı model</strong> olarak gösterir."
      ]
    },
    {
      "heading": "Ne zaman bir görüş güçlenir?",
      "body": "İki kutuda da yıldız varsa ikisi de mümkündür. Yıldız ikinci kutuda daha sık görülüyorsa bu gözlem ikinci kutuyu destekler. İkinci kutunun gözlemden sonraki payını bulmak için başlangıçta kutulara verdiğin olasılıkları da bilmen gerekir.",
      "more": "Aynı kanıtı Bayes kuralıyla izle",
      "further": [
        "Kötülük sorunu sekmesindeki iki seçenekli modelde T teizmi, HI kayıtsızlık hipotezini, E haz ve acıyla ilgili gözlemleri temsil eder. Gözlemin her iki görüş altında ne kadar beklenir olduğunu varsayıyorsun. Olasılıkların oranını buna göre güncelliyorsun.",
        "Örnek değerlerde 0,30 / 0,60 = 0,50. T’nin HI’ya oranı yarıya iner. T altında E’ye 0,55 verirsen çarpan yaklaşık 0,92 olur. Eşit başlangıçta T’nin yeni payı %47,8 olur. Modeldeki kuşkucu teizm örneğinde 0,05 ile 0,95 arasındaki değerler aynı payı %7,7 ile %61,3 arasına taşır. Bunlar tartışmalı varsayımların etkisini gösteren öğretim değerleridir."
      ],
      "formula": "P(T | E) / P(HI | E) = [P(T) / P(HI)] × [P(E | T) / P(E | HI)]",
      "formulaNote": "Gözlemden sonraki oran, başlangıç oranı ile Bayes çarpanının çarpımıdır. Modelde iki görüşün birbirini dışladığı ve başka seçenek olmadığı varsayılıyor.",
      "advancedFormula": true
    },
    {
      "heading": "Kötülük sorusunda neyi savunuyorsun?",
      "body": "“Tamamen iyi ve her şeye gücü yeten bir Tanrı varsa hiçbir kötülük olmaz” diyen kişinin gerekçesini sor. Bir kötülüğe izin vermek için iyi bir neden olabileceğini gösterirsen bu genel iddiaya itiraz etmiş olursun. Belirli bir acının nedenini açıklamak ayrı bir iş.",
      "more": "Savunma, teodise ve kanıtsal itiraz",
      "further": [
        "Plantinga’nın özgür irade <strong>savunması</strong>, özgür seçimlerin iyiliği ile yanlış seçimlerin mümkün olması arasında bağ kurar. Amacı tutarlı bir olasılık göstermektir. Bir <strong>teodise</strong> ise Tanrı’nın kötülüğe neden izin verdiğini açıklamayı amaçlar.",
        "Draper’ın kanıtsal itirazında soru değişir. Haz ve acının canlılar arasındaki dağılımını teizm altında mı, bu dağılımı insan dışı kişilerin iyi veya kötü niyetli eylemlerine bağlamayan kayıtsızlık hipotezi altında mı daha çok bekleriz? Görüşlerin başlangıç ağırlıkları ve birbirlerini dışlayıp dışlamadıkları ayrıca tartışılır. Kutularda bu bilgileri baştan vermiştik."
      ]
    },
    {
      "heading": "Kelâmda başlangıçtan ne çıkar?",
      "body": "Kelâm, İslam inancının esaslarını akıl ve dinî kaynaklarla temellendiren bir disiplindir. Haritadaki kozmolojik argümanda başlayan her şeyin bir nedeni olduğunu ve evrenin başladığını kabul et. Evrenin bir nedeni olduğu çıkar. Peki bu nedenin kişisel olduğunu hangi öncül söylüyor?",
      "more": "Başlangıç ve bağımlılık neden ayrı sorular?",
      "further": [
        "Hudûs delilinde âlemin sonradan var olması önem taşır. İbn Sînâ’nın imkân delilinde bir şeyin varlığını kendi başına açıklayıp açıklayamayacağını sorarsın. Bir şeyin hep var olduğunu düşünmek bu bağımlılık sorusunu ortadan kaldırmaz.",
        "Anselmus’un ontolojik argümanına karşı Gaunilo’nun ada örneğinde ise tartışma kavramdan varlığa geçiştedir. Haritada iki argümanın ortak biçimini incele. Bir ada için kabul etmeyeceğin öncülü öbür argümanda kabul ediyorsan aradaki farkı açıkla."
      ],
      "formula": "B → C, B, C → T ⊢ T",
      "formulaNote": "B evrenin başladığını, C bir nedeni olduğunu, T ise bu nedenin zamansız, maddesiz ve kişisel olduğunu anlatır. Üçüncü öncül C’den T’ye geçişi sağlar. Bu şema haritadaki kısaltılmış biçimdir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#yildizli-taslar\">Yıldızlı taşlara</a> dönüp ikinci kutudaki yıldızları sıfırla. Sonra <a href=\"#tab-harita\">argüman haritasında</a> bir öncülü askıda bırak. Bir seçeneği elemek ve kararı ertelemek arasındaki farkı izle.",
    "experiments": [
      {
        "title": "Nedenin niteliği",
        "predict": "Evrenin bir nedeni olduğunu kabul edersen bu nedenin kişisel olduğunu da kabul etmen gerekir mi?",
        "do": "Argüman haritasında kalâm kozmolojik argümanını seç. İlk iki öncülü kabul et. Üçüncüyü önce askıda bırak, sonra kabul et. Ara sonuç ve sonuca bak.",
        "observe": "İlk iki öncülle evrenin bir nedeni olduğu çıkıyor. Karşı modelde B ve C doğru, T yanlış. Üçüncü öncülü ekleyince bu karşı model kalmıyor.",
        "explain": "Üçüncü öncül nedenin özelliklerini belirtiyor. Geçerli bir çıkarım elde etmen, bu özellikler için gereken gerekçeyi kendiliğinden sağlamıyor.",
        "id": "deney-kalam-da-hangi-oncul-neyi-tasir"
      },
      {
        "title": "Gaunilo’nun adası",
        "predict": "Bir varlığı düşünebilmekten onun gerçek olduğuna geçen çıkarımı bir ada için de kabul eder misin?",
        "do": "Haritada Anselmus’u seç. “İkizini yan yana göster” düğmesiyle iki argümanın ikinci öncüllerini karşılaştır. Ardından Plantinga’nın kipsel argümanının ikizini aç.",
        "observe": "İlk çiftte haritanın kısaltılmış biçimleri örtüşüyor. İkinci çiftte başlangıçtaki iki olanak öncülü birlikte doğru olamıyor.",
        "explain": "İlk çiftte ada ile diğer varlık arasında ilgili bir fark ararsın. İkinci çiftte hangi olanak öncülünü neden kabul ettiğini açıklaman gerekir.",
        "id": "deney-gaunilo-testi-ve-ters-kipsel-arguman"
      },
      {
        "title": "Kötülüğe ilişkin iki soru",
        "predict": "Tutarlı bir olasılık bulursan aynı görüşün gözlemden sonra ağırlık kaybetmesi mümkün mü?",
        "do": "Kötülük sorunu sekmesinde önce Mackie’nin kümesini, sonra özgür irade savunmasını seç. Bayes panelinde Draper örneği ile %80 önselli örneği karşılaştır.",
        "observe": "Mackie’nin kümesinde sekiz satırdan hiçbiri uymuyor. Savunmada on altı satırdan biri uyuyor. Bayes panelinde %50, %33,3’e düşüyor. %80 ise %66,7’ye düşüyor.",
        "explain": "İlk araç birlikte doğru olabilecek önermeleri arıyor. İkincisi bir gözlemin ağırlıkları nasıl değiştirdiğini hesaplıyor. Çarpan iki durumda da 0,50. Başlangıçlar farklı olduğu için son paylar farklı.",
        "id": "deney-mackie-nin-kumesi-ve-ozgur-irade-savunmasi"
      },
      {
        "title": "Pascal’ın bahsinde sonlu kazanç",
        "predict": "Tanrı’nın varlığına verilen olasılığı değiştirmeden bahiste tercih edilen eylemi değiştirebilir misin?",
        "do": "İman ve akıl sekmesinde “Küçük ama artı olasılık” seçeneğini aç. Sonsuz kazancı kapat. Kazancı 1000’den 100’e indir. Sıfırla ve karma strateji seçeneğini dene.",
        "observe": "Olasılık 0,01 iken bahse girmenin beklenen değeri 9,01’den 0,01’e iner. Girmemeninki 0,89’da kalır. Sonsuz kazançla yazı tura seçeneği de sonsuz beklenen değer verir.",
        "explain": "Pascal’ın bahsi verilen olasılık ve kazançlarla nasıl davranmanın akla uygun olacağını tartışır. Kazancı değiştirmek bir varlık iddiasına yeni gözlem eklemez.",
        "id": "deney-pascal-in-bahsi-sonsuzluk-cok-tanri-yazi-tura"
      }
    ]
  },
  "wow": [
    {
      "title": "Kaybolan on altı aday",
      "body": "İki kutuda ikişer yıldız varsa yirmi taşın on altısını elersin. Bunca adayı elemek, taşın hangi kutudan geldiğine ilişkin olasılığı hiç değiştirmez."
    },
    {
      "title": "Bir kitabın adına yanıt",
      "body": "Gazzâlî’nin Filozofların Tutarsızlığı adlı eserine İbn Rüşd, Tutarsızlığın Tutarsızlığı adlı eserle karşılık verdi. İki düşünürün nedensellik konusunda neleri kabul ettiğini tabloda karşılaştır."
    },
    {
      "title": "Boş hücre",
      "body": "Karşılaştırma tablosunda bir hücre boşsa kullanılan kaynaklardan o görüş çıkarılamamıştır. Bunun kendisi o düşünürün konuyu hiç ele almadığını göstermez."
    }
  ],
  "worked": {
    "title": "Aynı kanıt, farklı sonsallar",
    "prompt": "İki tür kutu var. İlk türde on taşın ikisi, ikinci türde altısı yıldızlı. İlk denemede her türden bir kutu kullan. İkinci denemede ilk türden dört özdeş kutu, ikinci türden tek kutu kullan. Tüm taşları karıştırıp eşit olasılıkla birini çek. Yıldız gördüğünde hangi tür daha olası?",
    "steps": [
      "Önce birer kutu var. Yirmi taşın onu ikinci türden. Yıldızı görmeden önce ikinci türün payı 10/20, yani yarı yarıya.",
      "Yıldızı görünce yalnızca 2 + 6 = 8 aday kalıyor. Altısı ikinci türden. Yeni payı 6/8, yani dörtte üç.",
      "Şimdi ilk türden dört kutu var. Elli taşın sadece onu ikinci türden. Başlangıç payı 10/50, yani beşte bir.",
      "İlk türün dört kutusunda 4 × 2 = 8 yıldız var. İkinci kutudaki altıyı ekle. İkinci türün yeni payı 6/14. Bu sayı beşte birden büyük, yarıdan küçük."
    ],
    "result": "Gözlemden sonraki olasılığa sonsal olasılık denir. İkinci türün sonsal olasılığı ilk denemede 6/8, ikincide 6/14 oldu. Yıldızı görmek iki denemede de ikinci türü destekledi. İkinci denemede ilk tür yine daha olası."
  },
  "misconceptions": [
    {
      "myth": "Bir görüşü destekleyen kanıt onu en olası görüş yapar.",
      "truth": "İkinci türün payı 1/5’ten 6/14’e çıktığında gözlem onu destekler. İlk türün payı 8/14 olduğu için en olası görüş hâlâ ilkidir."
    },
    {
      "myth": "Bir öncülü reddedersem sonucun yanlış olduğunu gösteririm.",
      "truth": "Yalnız bu gerekçeyi kullanmayı bıraktın. Sonuç başka bir yolla savunulabilir. Haritadaki Ret düğmesi de karşıt önermeyi otomatik olarak kabul etmez."
    },
    {
      "myth": "Her kozmolojik argüman bir başlangıç gerektirir.",
      "truth": "İbn Sînâ’nın imkân delili varlığın bağımlılığını inceler. Zamanın ilk anı olup olmadığı ayrı bir sorudur."
    },
    {
      "myth": "Bahiste ödülü büyütmek görüşün olasılığını yükseltir.",
      "truth": "Ödülü büyütünce beklenen kazanç değişir. Verdiğin olasılık ayrı bir girdidir."
    }
  ],
  "glossary": [
    {
      "term": "Geçerlilik",
      "definition": "Öncüllerin tümünün doğru ve sonucun yanlış olduğu bir durumun bulunmaması."
    },
    {
      "term": "Sağlamlık",
      "definition": "Bir argümanın hem geçerli olması hem de bütün öncüllerinin gerçekten doğru olması."
    },
    {
      "term": "Karşı model",
      "definition": "Kabul edilen öncüllerin hepsinin doğru, sonucun yanlış olduğu bir durum."
    },
    {
      "term": "Savunma ve teodise",
      "definition": "Savunma tutarlı bir olasılık gösterir. Teodise, Tanrı’nın kötülüğe neden izin verdiğini açıklamayı amaçlar."
    },
    {
      "term": "Bayes çarpanı",
      "definition": "Aynı gözlemin iki görüş altındaki olasılıklarının oranı. Bu oran, görüşlerin başlangıçtaki olasılık oranını günceller."
    },
    {
      "term": "Kuşkucu teizm",
      "definition": "İyilikler, kötülükler ve aralarındaki ilişkiler hakkındaki bilgimizin temsilî olduğuna inanmak için iyi bir gerekçemiz olmadığı tezi (Wykstra, Bergmann)."
    },
    {
      "term": "Hudûs delili",
      "definition": "Kelâmda âlemin sonradan var olmasından bir yaratıcıya giden delil."
    },
    {
      "term": "Kesb",
      "definition": "Eş‘arî ve Mâtürîdî kelâmında insanın fiilini kazanması. Fiilin yaratılmasıyla insanın sorumluluğu arasındaki ilişkiyi açıklayan kavram."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Kutu örneğini bir olasılık ağacına çiz. İlk dallara kutu türlerinin başlangıç paylarını, ikinci dallara o türde yıldız görme olasılıklarını yaz. Şimdi hangi sayıların gözleme, hangilerinin kabul ettiğin düzene dayandığını ayır. Bayesçi epistemolojinin bir sorusu da bu başlangıç paylarını nasıl gerekçelendireceğindir.",
      "Argüman haritasında ise başlangıçtan nedene geçen koşullu önermeyi seç. Yüklemler mantığıyla bütün başlayanlar hakkında bir önerme kurarak evrene nasıl uygulandığını incele. Kip mantığında bir şeyin mümkün olmasıyla zorunlu olmasını farklı işaretlerle yazmayı öğrenirsin."
    ],
    "topics": [
      "Önermeler ve yüklemler mantığı",
      "Kip mantığı ve S5",
      "Bayesçi epistemoloji",
      "Karar kuramı ve beklenen fayda",
      "Kanıtçılık ve inancın etiği",
      "Kelâm ve İslam felsefesi tarihi",
      "Hint felsefesinde Nyāya ve Budist mantık"
    ]
  },
  "quiz": [
    {
      "question": "İlk türden dört kutuda sekiz yıldız, ikinci türden tek kutuda altı yıldız var. Her kutuda on taş olduğuna göre rastgele seçilen taşın yıldızlı olduğunu öğrenince ne değişir?",
      "options": [
        "İkinci türün payı artar ama yarıyı geçmez.",
        "İkinci türün payı artar ve yarıyı geçer.",
        "İlk türden daha çok yıldız olduğu için ikinci türün payı azalır."
      ],
      "answer": 0,
      "explanation": "İkinci türün payı 10/50’den 6/14’e çıktı. İlk türde sekiz yıldız olduğu için ikinci tür henüz çoğunlukta değil."
    },
    {
      "question": "Kalâm argümanında ilk iki öncülü kabul edip nedenin özellikleri konusunda yargını askıya aldın. Ne söyleyebilirsin?",
      "options": [
        "Evrenin başladığı bile belirsiz kaldı.",
        "Evrenin bir nedeni olduğu çıkar. Kişisel olduğu açık kalır.",
        "Nedenin kişisel olmadığı çıkar."
      ],
      "answer": 1,
      "explanation": "Kabul ettiğin iki öncül başlangıçtan bir nedene götürür. Kişisellik hakkında karar vermek için ek gerekçe gerekir."
    },
    {
      "question": "Tanrı ile kötülüğün bir arada bulunduğu tutarlı bir durum gösteren savunma hangi itirazı doğrudan yanıtlar?",
      "options": [
        "Acının bu dünyadaki dağılımı teizm altında daha az beklenir.",
        "Bir insanın acıya verdiği anlam zamanla değişebilir.",
        "Tanrı ile kötülüğün birlikte var olması mantıken imkânsızdır."
      ],
      "answer": 2,
      "explanation": "Tek bir tutarlı olanak imkânsızlık iddiasına yanıt verir. Gerçek dünyadaki acıların hangi görüş altında daha olası olduğunu ayrıca tartışmalısın."
    }
  ],
  "next": [
    {
      "href": "mantik-ve-argumantasyon.html",
      "title": "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar",
      "why": "Bir doğruluk tablosunda karşı modelin hangi satırda belirdiğini bul."
    },
    {
      "href": "karsilastirmali-dinler-tarihi.html",
      "title": "Karşılaştırmalı Dinler Tarihi: Tanımlar, Gelenekler, Kutsal Metinler, Sayılar",
      "why": "Dinî gelenekleri karşılaştırırken bir kaynağın hangi yargıya izin verdiğini incele."
    },
    {
      "href": "epistemoloji.html",
      "title": "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım",
      "why": "Gözlemin bir görüşe verdiği desteği yeni bir örnekte tart."
    },
    {
      "href": "felsefi-dusunce-deneyleri.html",
      "title": "Felsefi Düşünce Deneyleri: Tramvay, Theseus, Çin Odası, Mary ve Peçe",
      "why": "Gaunilo’nun adası gibi bir düşünce deneyini başka bir savı sınamak için kullan."
    }
  ],
  "sources": [
    {
      "title": "SEP · Ontological Arguments",
      "url": "https://plato.stanford.edu/entries/ontological-arguments/",
      "note": "Anselmus’un argümanıyla Gaunilo’nun ada örneğini ve kipsel argümanları karşılaştır."
    },
    {
      "title": "SEP · Cosmological Argument",
      "url": "https://plato.stanford.edu/entries/cosmological-argument/",
      "note": "İbn Sînâ’nın olumsallık argümanı, Gazzâlî ve kalâm, Thomas’ın Beş Yol’u, Leibniz’in Yeter Neden İlkesi, Hume’un eleştirisi ve Craig (1979) (İngilizce)."
    },
    {
      "title": "IEP · The Logical Problem of Evil",
      "url": "https://iep.utm.edu/evil-log/",
      "note": "Mackie (1955), Plantinga’nın özgür irade savunması, savunma ile teodise ayrımı ve Mackie’nin 1982’deki kabulü (İngilizce)."
    },
    {
      "title": "TDV İslâm Ansiklopedisi · Hüsün ve Kubuh",
      "url": "https://islamansiklopedisi.org.tr/husun-ve-kubuh",
      "note": "İyi ve kötünün aklî mi şer‘î mi olduğu konusunda Mutezile, Eş‘ariyye ve Mâtürîdiyye’nin görüşleri (Türkçe)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · The Problem of Evil",
      "url": "https://plato.stanford.edu/entries/evil/",
      "note": "3.3 bölümünde Draper’ın karşılaştırması, başlangıç olasılıkları ve görüşlerin birbirini dışlayıp dışlamadığı tartışılıyor. Dersteki sayılar temsili."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir işaret hangi durumda karar vermeye yetmez?",
    "intro": "İki kutuda onar taş var. Arkadaşın yirmi taşı karıştırıp rastgele birini seçti. Yalnızca üstünde yıldız olduğunu biliyorsun. Taşın hangi kutudan geldiğini kesin söyleyebilir misin?",
    "lens": "İlk kutuda her zaman iki yıldız var. Yıldızlı taşlar alt sıraya inince ayırıcı çizginin iki yanını say. İkinci denemede hangi taraf değişiyor?",
    "practice": "Gözlemden önce ve sonra kutuların payını karşılaştır",
    "takeaway": "Yıldız, ikinci kutunun payını yarıdan dörtte üçe çıkardı. İlk kutudan gelen iki aday da kaldı. Bir tartışmada önce iddianın gücünü sor. Karşı görüşle çelişen bir durum mu buldun, yoksa o görüşte daha az beklediğin bir gözlem mi yaptın?"
  },
  "moments": {
    "10 taşın 6’sı": {
      "at": 860,
      "question": "Alt sıradaki sekiz taştan hangileri “Kesinlikle ikinci kutudan geldi” demene engel oluyor?",
      "description": "Çizginin solunda ilk kutudan iki, sağında ikinci kutudan altı yıldızlı taş var. İkinci kutunun payı 6/8. Soldaki iki taş hâlâ mümkün."
    },
    "10 taşın 2’si": {
      "at": 860,
      "question": "Yirmi adaydan dördü kaldı. Kutuların payı da değişti mi?",
      "description": "Her kutudan ikişer yıldızlı taş kaldı. İşaret, seçilen taş hakkında bilgi verdi ama hangi kutudan geldiği konusunda iki kutu da aynı ölçüde olası."
    }
  }
};
