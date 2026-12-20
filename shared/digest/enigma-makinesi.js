window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["enigma-makinesi"] = {
  "slug": "enigma-makinesi",
  "predict": "İlk ve ikinci A için sağdaki pencerede hangi harfler göründüğünde sinyal yol almaya başlar?",
  "transfer": {
    "prompt": "Dördüncü basışın sonunda pencereler AAE ise beşinci basışın sinyali hangi konumda ilerler?",
    "answer": "Beşinci basış AAE ile başlar. Bu örnekte sağ rotor bir adım daha ilerleyip F’ye gelir. Sinyal AAF konumundaki yoldan geçer."
  },
  "title": "Enigma: Her Harften Önce Değişen Yol",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "Aynı tuşa iki kez bastığında makinenin içinde ne değişir? Beş basışın her birinde hareketten hemen önceki ve sonraki pencereleri karşılaştır.",
  "hook": "Aynı tuşa iki kez bastığında makinenin içinde ne değişir? Bir daktiloda aynı tuşa iki kez basarsan kâğıtta iki aynı harf görmeyi beklersin. Enigma’da tuşa her basışın bir de mekanik sonucu var. İki A arasındaki kısa sürede pencereleri izleyelim.",
  "bigIdea": "Enigma’da bir tuşa basınca önce çarklar belirli bir düzenle ilerler. Ardından sinyal bu yeni konumda bir yol izler ve bir lamba yanar. Aynı tuşa yeniden bastığında çarkların konumu değişmiştir.",
  "story": [
    "Bir kişi tuşa bassın, bir kişi pencerelere baksın, bir başkası da yanan lambayı kaydetsin. İlk kişi defterine beş A yazarken sonuncusu beş farklı harf kaydediyor. Bu iki kaydı yan yana koyunca aradaki hareket kayboluyor. Pencereleri izleyen kişinin kaydı olsaydı ilk iki A’nın neden farklı lambaları yaktığını nerede arardın?",
    "Radyo bir mesajı hızla uzağa taşır; fakat aynı yayını başka bir alıcı da dinleyebilir. Science Museum küratörü Elizabeth Bruton'ın anlattığı tarihçe, Enigma'nın 1923'te sivil kullanımla ortaya çıkışını bu haberleşme ihtiyacına bağlar. Sonraki askerî modeller, hareketli rotorları ve elektrik devrelerini kullanarak sabit bir harf değiştirmeden çok daha karmaşık bir yapı kurdu. Bu sayfa, Enigma I ailesindeki üç tek çentikli rotorun eğitim modelidir; bütün Enigma çeşitlerini temsil etmez.",
    "Çözüm tek bir kişinin bir anda bulduğu sihirli anahtar değildi. Marian Rejewski, Jerzy Różycki ve Henryk Zygalski'nin Polonya'daki çalışmaları; Fransızların sağladığı gizli bilgiler ve matematiksel çözümleme birlikte ilerledi. Temmuz 1939'da Varşova yakınındaki toplantıda Polonyalılar yöntemlerini ve bulgularını Fransız ve İngiliz meslektaşlarıyla paylaştı. Bletchley Park'ta Alan Turing, Gordon Welchman ve geniş ekipler bu birikim üzerinde çalıştı.",
    "Bir aygıtın doğru modelini kurmak da kaynakları dikkatle okumayı gerektirir. David Hamer'in mekanizma incelemesi, orta rotorun neden iki ardışık tuşta ilerleyebildiğini adım tablosuyla açıklar. Tony Sale'nin tek harflik örneği ise elektrik hesabında rotorların AAA'da durduğunu, gerçek tuşa basışın bundan önceki AAZ durumundan başlaması gerektiğini özellikle belirtir. Tek bir adımı yanlış yere koymak, bütün şifreli mesajı değiştirir."
  ],
  "core": [
    {
      "heading": "Pencere neyi gösterir?",
      "body": "Rotor, üzerinde bir harf halkası taşıyan döner bir parçadır. Küçük pencerede bu halkadan tek bir harf görürsün. Üç pencereyi soldan sağa okuyunca makinenin o andaki konumunu kaydedebilirsin.",
      "formula": "s<sub>t+1</sub> = T(s<sub>t</sub>)<br>c<sub>t</sub> = F<sub>s(t+1)</sub>(p<sub>t</sub>)",
      "formulaNote": "s rotor pencereleri, p giriş, c çıktı harfi. Sayfadaki küçük ASCII harfleri büyütülür; alfabe dışı simgeler korunur ve adım attırmaz. Bu son özellik ekran kolaylığıdır.",
      "more": "Tuş ile lamba arasında geçen an",
      "further": [
        "Başlangıçta üç pencerede de A görüyorsun. İlk tuşa bastığında sağdaki döner parça, yani rotor, bir adım ilerler. Elektrik yolu artık AAB konumunda kurulur. İkinci tuşta aynı rotor bir adım daha ilerler ve AAC görünür. Bir <strong>durum makinesi</strong> böyle çalışır. Çıktıyı bulmak için bastığın tuşla birlikte mekanizmanın o sıradaki durumunu da bilmelisin."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki anı ayır",
      "body": "Başlangıçta pencerelerde AAA var. İlk A’ya bastığında sağdaki çark bir adım ilerliyor. Pencereler AAB olduğunda sinyal yolculuğuna başlıyor. İkinci basış aynı AAB konumundan başlıyor ama sinyal bu kez AAC konumunda yola çıkıyor.",
      "formula": "Sağ: daima<br>Orta: sağ devirde VEYA orta devirde<br>Sol: orta devirde",
      "formulaNote": "I–V rotorlarının devir pencere harfleri Q, E, V, J, Z'dir. Halka ayarı bu pencere harflerini değiştirmez; çentik harf halkasına bağlıdır.",
      "more": "Çift adım: iki tuşta iki hareket",
      "further": [
        "Sağ rotor her tuşta ilerler. Sağ rotor devir harfindeyse orta rotor da ilerler; orta rotor kendi devir harfindeyse hem kendisi hem sol rotor ilerler. Kararlar aynı <em>tuş öncesi</em> pencerelerden alınır. Böylece sağ rotor orta rotoru devir harfine getirince, izleyen tuşta orta tekrar ilerleyebilir. <strong>Çift adım</strong>, tek tuşta iki basamak atlamak değil iki ardışık tuşta birer basamak atmaktır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir ışığın izini sür",
      "body": "Sinyal önce sağdaki III numaralı rotora girer. II ve I üzerinden yansıtıcıya ulaşır. Dönüşte rotorları ters sırayla geçip lambaya ulaşır. Çarklar tek basışın bu iki bölümünde aynı konumda kalır.",
      "formula": "R<sub>p, r</sub>(x) ≡ w(x+p−r)−p+r (mod 26)",
      "formulaNote": "x, p, r için A=0,…, Z=25; hepsi boyutsuz indis. UI'da halka A=01 diye de etiketlenir; formülde A'nın indisi 0'dır.",
      "more": "Pencere ve halka aynı ayar değildir",
      "further": [
        "Rotorun kablo bağlantısı bir permütasyon w olsun. Pencerede p, halkada r varsa giriş x önce p−r kadar rotorun iç koordinatına kayar; kablodan geçer, çıkış tekrar dış koordinata döner. İleri yol w, geri yol w⁻¹ kullanır. Pencere ile halkayı aynı miktarda değiştirirsen p−r korunur, dolayısıyla sabit durum eşlemesi değişmez. Fakat hareket sırasında devir kararı pencere harfine bağlıdır; bu sabit-durum eşitliği bütün mesajların eşitliğini garanti etmez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı eşleme neden kendini geri alır?",
      "body": "Sabit durumda fiş tahtası ve rotorlar üzerinden yansıtıcıya gidiş P olsun. Dönüş yolu bunun tersi P⁻¹'dir. <strong>Yansıtıcı</strong> U harfleri karşılıklı çiftlere bağlar, yani U²=I. Bütün eşleme F=P⁻¹UP olduğundan iki uygulamada ortadaki PP⁻¹ ve ardından U² sadeleşir: F²=I. Böyle kendi tersi olan dönüşüme <strong>involüsyon</strong> denir. Üstelik U hiçbir harfi kendine bağlamaz: F(x)=x olsaydı U(P(x))=P(x) gerekirdi; bu mümkün değildir.",
      "formula": "F = P⁻¹UP<br>F² = P⁻¹U²P = I",
      "formulaNote": "Bileşkeler sağdan sola uygulanır; I burada birim eşleme, Rotor I adı değildir. Sabit noktasızlık bütün elektrik yolunun özelliğidir; tek bir rotorun ara harfi değiştirmemesi mümkündür."
    },
    {
      "heading": "Bir mesajın tersi, başlangıçtan başlar",
      "body": "Aynı anahtar ayarlarıyla aynı başlangıca dönersen her harf yerinde aynı sₜ durumu tekrar oluşur; hareket kuralı girilen A–Z harfinin hangisi olduğuna bağlı değildir. Her konumdaki F kendi tersi olduğundan şifreli harf tekrar düz harfe döner. Son pencereden devam edersen farklı durum dizisi kullanmış olursun. Tersinirlik, saldırganın anahtarı bulamayacağını kanıtlamaz: belirli yapıların, muhtemel metin parçalarının ve işletim usullerinin açığa çıkardığı bilgiler ayrıca incelenir.",
      "formula": "F<sub>s(t)</sub>(F<sub>s(t)</sub>(x)) = x",
      "formulaNote": "Aynı s(t) koşulu esastır. Bu model voltaj, akım veya temas arızasını değil, ideal sayısal temas eşlemelerini ve belirli adım kuralını hesaplar."
    }
  ],
  "lab": {
    "intro": "Atölyede aynı girişin art arda iki basışını izle. Önce pencereleri, ardından bu konumlarda yanan lambaları kaydet.",
    "experiments": [
      {
        "title": "Beş A ve doğru başlangıç",
        "predict": "İkinci A’nın izini ilkinden ayıran değişikliği daha lamba yanmadan görebilir misin?",
        "do": "Mesaj ve yol bölümünde AAAAA referansını seç. İzlenen tuşu 2’ye getir. İki satırın pencerelerini karşılaştır. Tam harf izinde III numaralı rotordan çıkan harfi bul. Sonra beşinci tuşa geç ve Sonucu aynı başlangıçla geri işle düğmesine bas.",
        "observe": "İlk adımda AAB, ikincide AAC görünür. Sağ rotordan ilkinde C, ikincide D çıkar. İlk iki lamba B ve D’dir. Beş tuş sonunda AAF görünür. BDZGO dizisini ilk ayarlarla geri işleyince AAAAA elde edersin.",
        "explain": "Fark ilk rotorda başlar. Geri dönüşte aynı bağlantılar ters yönde izlenir. Her tuşun kendi eşlemesini tekrar bulabilmek için başlangıç pencerelerini de önceki denemedeki gibi AAA yaparsın."
      },
      {
        "title": "Orta rotorun iki komşu adımı",
        "predict": "ADU başlangıcından üç tuş sonra hangi pencereyi beklersin? Sağ rotorun bir turu bitmeden orta rotor iki kez ilerleyebilir mi?",
        "do": "Çift adım sekmesinde Adımı sıfırla. Basılan tuş sayısını 0 yap, Bir tuş daha düğmesiyle üç kez ilerle. Halka ayarlarını AAA'dan BDF'ye değiştir ve adım tablosunu karşılaştır.",
        "observe": "ADU→ADV→AEW→BFX. İlk hareket yalnız sağ; ikincisi orta+sağ; üçüncüsü sol+orta+sağ. Sayaçlar sol 1, orta 2, sağ 3; ardışık orta hareketi çifti 1. Halka BDF olsa da aynı pencereler ve aynı sayaçlar çıkar.",
        "explain": "İkinci tuştan önce sağ III rotoru V'dedir; orta D→E olur. Üçüncüden önce orta II rotoru E'dedir; kendisi E→F ve sol A→B olur. Her rotor bir tuşta en fazla bir basamak ilerler. Halka elektrik yolunu değiştirir, çentiğin devir pencere harfini değiştirmez."
      },
      {
        "title": "Rotorları durdur: G ile P bir çift",
        "predict": "G'yi P'ye götüren aynı sabit eşleme P'yi nereye götürür? 26 harf arasında kendine dönen bir harf var mı?",
        "do": "Duran rotorlar sekmesinde Duran rotorları sıfırla. Giriş harfi G iken yolu incele; sonra P seç. Tam 26 harf eşlemesini aç ve karşılıklı çiftleri oku.",
        "observe": "AAA pencere ve AAA halkada G→P; ikinci aynı eşleme G'yi geri verir. Giriş P seçilince P→G, ikinci eşleme P olur. Kendine eşlenen 0/26, toplam 13 çift vardır. G'nin ara yolu G→C→D→F→S→S→E→P'dir; tekrarlanan fiş/terminal durakları burada yazılmadı.",
        "explain": "Gidiş kablolarının tersinden dönülür ve yansıtıcı çiftleri karşılıklıdır. Yoldaki S→S tek rotor geçişidir; bütün makinenin hiçbir harfi kendine eşlememesiyle çelişmez. Bu sekmede adım yoktur; mesaj sekmesindeki gerçek ilk tuşla doğrudan karıştırma."
      },
      {
        "title": "Halka değişince, pencere de değişmeli mi?",
        "predict": "Yalnız sağ halkayı A'dan B'ye çevirmek G'nin çıktısını değiştirir mi? Üç pencereyi ve üç halkayı birlikte BBB yapmak aynı sabit eşlemeyi geri verir mi?",
        "do": "Duran rotorları sıfırla ile G'ye dön. Yalnız sağ halka B düğmesine, ardından Pencere ve halka BBB düğmesine bas; seçili dönüşümü ve tam harf tablosunu karşılaştır.",
        "observe": "AAA/AAA için G→P; AAA/AAB için G→E; BBB/BBB için yeniden G→P. Son durumda yalnız G değil 26 harfin bütün sabit eşlemesi AAA/AAA ile aynıdır. Kendine eşlenen her durumda 0/26 kalır.",
        "explain": "Sağ p−r önce 0, yalnız halka değişince −1, ikisi BBB olunca tekrar 0 olur. Üç rotorun bütün göreli elektrik kaymaları korununca sabit P aynı kalır. Bu gözlem, farklı pencere devir zamanlarıyla ilerleyen uzun mesajların da aynı olacağını söylemez."
      }
    ]
  },
  "wow": [
    {
      "title": "G ile P bir çift",
      "body": "Rotorları AAA konumunda sabit tuttuğunda G’den çıkan yol P’ye varır. P’den başlarsan aynı yolu ters yönde izleyip G’ye dönersin. Bu ayarda 26 harfin her birini eşine bağlarsan 13 çift elde edersin. Bir adım sonra çiftleri yeniden kontrol etmen gerekir."
    },
    {
      "title": "Beş rotordan üç yer: 60 düzen",
      "body": "I–V arasından sol, orta ve sağa ayrı rotor seçmenin 5×4×3=60 yolu vardır. Bu yalnız rotor sırası sayımıdır; halka, pencere ve fiş ayarları dahil değildir. 60 sayısını bütün anahtar uzayı veya saldırı maliyeti diye okumak yanlış olur."
    },
    {
      "title": "On fişi sayarken sıra iki kez aldatır",
      "body": "Tam 10 ayrık fiş çifti için 26! / (6!·2¹⁰·10!) = 150.738.274.937.250 farklı fiş eşlemesi vardır. 6 harf boşta kalır; her çiftin iki yazılışını ve 10 çiftin kendi aralarındaki sırasını bölmek gerekir. Bu kombinatorik sayı güvenlik garantisi değildir; sayfadaki 0–13 çift seçeneği de bütün tarihsel anahtarların 13 fiş kullandığı anlamına gelmez."
    }
  ],
  "worked": {
    "title": "İki A ve iki pencere",
    "prompt": "Bu örnekte ilk iki A için hangi pencere konumu hangi lambayla eşleşir?",
    "steps": [
      "Birinci basışta sağ çark B konumuna gelir.",
      "AAB konumundaki yolu izlediğinde B lambası yanar.",
      "İkinci basışta sağ çark C’ye ilerler. AAC konumunda D lambası yanar."
    ],
    "result": "Aynı tuşla iki ayrı konumda B ve D lambaları yandı. İkinci basışta pencere harfi ile lamba harfi de farklı."
  },
  "misconceptions": [
    {
      "myth": "Enigma'da çözmek için rotorları geriye çevirmek gerekir.",
      "truth": "Aynı ayar ve başlangıç kurulur, şifreli A–Z harfleri aynı ileri adım kuralıyla işlenir. Her karşılaşılan sabit eşleme kendi tersidir; mekanik adımı ters yürütmek gerekmez."
    },
    {
      "myth": "Çift adım, orta rotorun tek tuşta iki harf atlamasıdır.",
      "truth": "Orta rotor iki ardışık tuşta birer basamak ilerleyebilir. ADU→ADV→AEW→BFX dizisinde D→E ve E→F ayrı tuşlardadır."
    },
    {
      "myth": "Hiçbir harf kendine dönüşmediği için şifre daha güvenlidir.",
      "truth": "Bu zorunluluk aynı zamanda bilgi verir: düz metin parçasını belli konuma yerleştirme tahmininde herhangi bir A–Z harfi şifreli harfle aynıysa o yerleştirme elenir. Koşul tek başına doğru anahtarı buldurmaz. Ekranda aynen kalan noktalama bu A–Z iddiasının dışında tutulur."
    },
    {
      "myth": "Aynı pencere ve halka farkı bütün mesajları aynı yapar.",
      "truth": "p−r eşitliği sabit elektrik eşlemesini korur. Adım mekanizması pencere çentiklerini izlediği için değişik başlangıçlar devirlere farklı anlarda ulaşabilir; hareketli mesajın eşitliği ayrıca sınanmalıdır."
    }
  ],
  "glossary": [
    {
      "term": "Rotor",
      "definition": "26 giriş ve çıkış temasını belirli bir permütasyonla bağlayan, dönünce dışarıdan görülen eşlemesi değişen parça."
    },
    {
      "term": "Pencere",
      "definition": "Rotorun o andaki indeks halkası konumunu gösteren harf; bu sayfada sol→orta→sağ yazılır."
    },
    {
      "term": "Halka ayarı",
      "definition": "Kablolama ile indeks halkası arasındaki göreli konumu belirleyen Ringstellung ayarı."
    },
    {
      "term": "Devir harfi",
      "definition": "Tuş öncesi pencerede göründüğünde soldaki rotorun adımına yol açan çentik konumu harfi."
    },
    {
      "term": "Yansıtıcı (UKW)",
      "definition": "26 teması 13 ayrık çifte bağlayıp yolu rotorların ters yönüne gönderen parça."
    },
    {
      "term": "Fiş tahtası",
      "definition": "Seçili ayrık harf çiftlerini girişte ve dönüşte birbirleriyle değiştiren Steckerbrett."
    },
    {
      "term": "İnvolüsyon",
      "definition": "İki kez uygulandığında birim eşlemeyi veren, kendi tersine eşit dönüşüm."
    },
    {
      "term": "Sabit nokta",
      "definition": "Bir F dönüşümünde F(x)=x koşulunu sağlayan x; bu modelin bütün elektrik eşlemesinde bulunmaz."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Soyut Cebir</strong>'de F=P⁻¹UP bir <strong>eşlenik dönüşüm</strong> örneğidir: U'nun çift yapısını P ile yeniden etiketlersin. Bu yüzden 13 çift ve sabit nokta yokluğu bütün rotor/fiş ayarlarında korunur. Bir tek rotorun ters kablosunu bulmak da permütasyon tersini hesaplamaktır: w(a)=b ise w⁻¹(b)=a. <strong>Kombinatorik</strong>'te tam k fişin sayımı 26!/[(26−2k)!·2ᵏ·k!] olur; sıralı seçimlerin hangi nedenlerle aynı fiziksel eşlemeye denk geldiğini açıklar.",
      "<strong>Otomata Kuramı</strong>'nda elektriksel eşlemeyi ve durum geçişini ayrı tanımlarsın. F sabit durumda birebirdir; mekanik T ise burada değildir: I–II–III için AEA ve BFA başlangıçları bir tuş sonra aynı BFB'ye gider. <strong>Kriptografiye Giriş</strong> başka bir soru sorar: anahtarı bilmeyen gözlemci ne öğrenebilir? Aynı harfe dönüşün yasak olması, beklenen mesaj parçaları ve kullanım usulleri bu sorunun parçalarıdır. BDZGO sonucunu üretmek bir doğrulama örneğidir; bütün kurallar için ayrıca mekanizma, kablolar ve bağımsız örnekler sınanır."
    ],
    "topics": [
      "Permütasyon ve ters eşleme",
      "Eşleniklik ve çevrim yapısı",
      "Sonlu durum makineleri",
      "Kombinatorik sayma",
      "Bilinen düz metin ve ipucu",
      "Model doğrulama"
    ]
  },
  "quiz": [
    {
      "question": "İkinci basışta pencereler hangi anda AAC olur?",
      "options": [
        "Yansıtıcıya ulaşınca",
        "Lamba söndükten sonra",
        "Sinyal ilk rotora girmeden önce",
        "Üçüncü tuşa basıldıktan sonra"
      ],
      "answer": 2,
      "explanation": "Önce sağ çark B’den C’ye ilerler. Sinyal bundan sonra yeni konumdaki yola girer."
    },
    {
      "question": "Sabit AAA/AAA ve BBB/BBB durumlarında 26 harfin eşlemeleri aynı. Buradan hangi sonuç çıkar?",
      "options": [
        "Her uzunluktaki bütün hareketli mesajlar da aynı çıkar",
        "Sabit elektrik kaymaları p−r korunmuştur; hareketli mesaj ayrıca incelenmelidir",
        "Halka ayarı hiçbir durumda etkisiz değildir, dolayısıyla gözlem yanlıştır",
        "Başlangıç penceresi artık çözüme gerekmez"
      ],
      "answer": 1,
      "explanation": "İki durumda üç rotorun p−r farkı 0'dır. Ancak pencere devir harfleri farklı anlarda görülebilir; duran elektrik eşlemesinden bütün mekanik zaman dizisinin eşitliği çıkmaz."
    },
    {
      "question": "Sabit bir durumda G→P gözleniyor. Aynı durumda P'ye uygulama ve G'nin kendine eşlenme olasılığı hakkında hangisi doğrudur?",
      "options": [
        "P→G; bütün makinede G→G mümkün değildir",
        "P→P; rotorlar sabitken bütün harfler sabittir",
        "P'nin çıktısı rastgele seçilir",
        "G→G, fiş sayısı 13 olunca zorunludur"
      ],
      "answer": 0,
      "explanation": "F²=I karşılıklılığı P→G'yi verir. F'nin sabit noktası olsaydı U'nun da olurdu; modeldeki B/C yansıtıcıları sabit noktasızdır. Bu sonuç ideal modelin bütün A–Z eşlemesi içindir."
    }
  ],
  "next": [
    {
      "href": "sezar-sifre.html",
      "title": "Sezar Şifresi",
      "why": "Sabit tek kaydırmanın koruduğu frekans örüntüsünü, Enigma'nın durumla değişen eşlemesiyle karşılaştır."
    },
    {
      "href": "mantik-kapilari.html",
      "title": "Mantık Kapıları",
      "why": "Giriş, çıktı, durum ve tersinirlik kavramlarını Boolean işlemlerinin doğruluk tablolarına taşı."
    }
  ],
  "sources": [
    {
      "title": "Crypto Museum · Enigma explained",
      "url": "https://www.cryptomuseum.com/crypto/enigma/working.htm",
      "note": "Rotor adımı, halka/çentik bağı ve fiş tahtası. Modelin I–V/B/C kabloları aynı müzenin Enigma wiring tablosuyla doğrulandı; olası ayar sayısı güvenlik gücü yerine kullanılmadı."
    },
    {
      "title": "David H. Hamer · Double stepping",
      "url": "https://www.cryptomuseum.com/people/hamer/files/double_stepping.pdf",
      "note": "Özgün mekanizma incelemesi; Tablo 1 III–II–I sırasındaki ADO→…→BFU adımlarını verir. 'Çift', iki ayrı ardışık tuş anlamındadır."
    },
    {
      "title": "Tony Sale · A detailed working through",
      "url": "https://www.codesandciphers.org.uk/enigma/example1.htm",
      "note": "Sabit AAA elektrik durumunda G↔P, ara kablo yolu ve 13 çift. Son teknik not gerçek ilk tuş için AAZ başlangıcını ayırır."
    },
    {
      "title": "Science Museum · Breaking Enigma",
      "url": "https://blog.sciencemuseum.org.uk/breaking-enigma-a-story-of-european-co-operation/",
      "note": "Elizabeth Bruton'ın müze araştırması: Polonya, Fransa ve Britanya katkıları, Temmuz 1939 paylaşımı; tek kişilik başarı anlatısından ayrılır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Birinci konum": {
      "at": 580,
      "question": "Sağ rotor ilerledikten sonra A hangi üç harften geçerek yansıtıcıya ulaştı?",
      "description": "Pencerelerde AAB yazıyor. Altın iz III, II ve I üzerinden C, D ve F’ye ilerledi. Sinyal şimdi yansıtıcıda."
    },
    "İkinci konum": {
      "at": 580,
      "question": "İki A’nın izleri daha ilk rotorda hangi harflerle birbirinden ayrılıyor?",
      "description": "Pencerelerde AAC yazıyor. İlk rotordan D çıktı. Yansıtıcıya gelen harf bu kez N."
    }
  },
  "reading": {
    "question": "Aynı tuşa iki kez bastığında makinenin içinde ne değişir?",
    "intro": "Bir daktiloda aynı tuşa iki kez basarsan kâğıtta iki aynı harf görmeyi beklersin. Enigma’da tuşa her basışın bir de mekanik sonucu var. İki A arasındaki kısa sürede pencereleri izleyelim.",
    "lens": "Önce penceredeki üç harfi oku. Altın iz ilk rotordan çıktığı anda gördüğün harfi not et ve ikinci basışla karşılaştır.",
    "practice": "Tuşun iki anını ayır",
    "takeaway": "Bir basışı anlatırken önce pencereyi, sonra sinyalin izlediği yolu, en son yanan lambayı söyle. Pencerede gördüğün harfle lambanın gösterdiği harf farklı görevler üstlenir."
  }
};
