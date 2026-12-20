window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yol-bulma-algoritmalari"] = {
  "predict": "Seçtiğin yolda ilk beş adımda ne kadar ödeyeceksin? Hedefe vardığında fişinde hangi toplamı görmeyi bekliyorsun?",
  "transfer": {
    "prompt": "Ağa daha hızlı bir tren hattı eklendi. A* aramasında kalan süreyi eskiden ağdaki en yüksek hızla hesaplıyordun. Bu tahmine hâlâ güvenebilir misin?",
    "answer": "Yeni tren, kuş uçuşu uzaklığı eski en yüksek hıza bölerek bulduğun süreden daha kısa bir sürede hedefe varabilir. Böylece tahmin gerçek maliyeti aşar. Hız sınırını yeni ağa göre güncellersen süre için yeniden alt sınır elde edersin."
  },
  "slug": "yol-bulma-algoritmalari",
  "title": "Yol Bulma: En Kısa Neyin Kısası?",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Köprüden geçmek mi, kıyıyı dolaşmak mı? İki yolun adımlarını ve geçiş bedellerini ayrı say. Haritayı değiştirerek en kısa ve en ucuz yolun ne zaman ayrıldığını bul.",
  "hook": "İki adım daha yürüyerek 34 birim kazanabilir misin? Bir kurye olarak karşı sokağa paket götürüyorsun. Düz yol kısa, ama dokuz kapıda beşer birim ödüyorsun. Üst sokakta her kapı bir birim. Yola çıkmadan önce hangi hesabı yaparsın?",
  "bigIdea": "Yolu bir dizi adım olarak düşün. Her adıma bir çizik atarsan yolun uzunluğunu, her çizginin altına girdiğin yerin fiyatını yazıp toplarsan maliyetini bulursun. Bu iki ölçü farklı yolları öne çıkarabilir.",
  "story": [
    "Bir kurye yürüdüğü her sokak için ücret ödüyor. Düz rota kısa görünüyor ama ilk dokuz geçişin her biri beş birim. Köşeyi döndüğünde her geçişin bir birim tuttuğu paralel bir sokağa çıkabilir. Sokağa girmek ve oradan dönmek fazladan iki adım. Bu iki adım için hangi faturadan vazgeçer?",
    "Edsger W. Dijkstra'nın 1959'da yayımladığı <em>A Note on Two Problems in Connexion with Graphs</em> yalnız üç sayfaydı. İki farklı problem ele alıyordu: düğümleri toplam uzunluğu en küçük olan bir ağaçla bağlamak ve iki düğüm arasında en kısa yolu bulmak. Aynı haritada sorulan bu iki soru aynı problem değildir; hangi büyüklüğü küçülttüğünü söylemek algoritmanın başlangıcıdır.",
    "1968'de Peter Hart, Nils Nilsson ve Bertram Raphael, hedefe ilişkin tahmini bilgiye matematiksel bir çerçeve kuran <em>A Formal Basis for the Heuristic Determination of Minimum Cost Paths</em> makalesini yayımladı. A*'ın yön duygusu, hedefe rastgele yaklaşmak değildir: şimdiye kadar ödenen bedelle kalan bedelin bir kestirimini birlikte kullanır.",
    "Buradaki yol bir kareden komşusuna atılan adımlardan oluşuyor. B ile H aynı sırada. Aralarında dokuz ağır hücre, bir üst sırada ise boş bir koridor var. İlk beş adım sonunda iki gezginin doğuya doğru aldığı yol ile ödediği toplamı karşılaştır. Artık “önde” dediğinde neyi ölçtüğünü söylemen gerekiyor."
  ],
  "core": [
    {
      "heading": "Fişi ilk adımda başlat",
      "body": "Üzerinde durduğun başlangıç karesini sayma. Bir sonraki kareye girmek beş birim, oradan hedefe geçmek bir birim tutarsa iki adımda altı ödersin. Bir yolu denetlemek için önce bu kuralı sabitle.",
      "formula": "C(v₀→…→vₖ)=Σ<sub>i=1…k</sub> w(vᵢ); adım sayısı=k",
      "formulaNote": "w(v) boyutsuz giriş bedeli; duvarın kenarı yoktur. k=0 için boş toplam 0'dır. Hareket iki yönde mümkün olsa da farklı hücre bedellerinde karşı yönlerin maliyeti farklı olabilir.",
      "more": "Haritadaki kareleri ve geçişleri bir çizgeye dönüştür",
      "further": [
        "Her geçilebilir hücre bir düğüm, komşusuna atılan adım bir yönlü kenar olsun. Normal hücreden ağır hücreye geçmek beş birim, aynı sınırı geri geçmek bir birim tutar. Aynı çizginin iki yönde farklı maliyeti olabilir. Başlangıçta henüz hiçbir hücreye girmediğin için sayaç sıfırdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "En az adım için halka halka ilerle",
      "body": "Önce bir adımda gidebileceğin bütün kareleri bul. Sonra iki adımda ulaşabildiklerini ekle. Genişlik öncelikli arama (BFS) bu sırayla ilerlediği için hedefi ilk bulduğunda adım sayısı en küçüktür.",
      "formula": "BFS: önce küçük adım sayısı; eşit bedellerde C=w×k",
      "formulaNote": "Sayfanın BFS tablosundaki g, izlenen yolun gerçek bedelidir; BFS kuyruğu bu g'ye göre sıralanmaz. Animasyon hızı algoritmanın arama kuralını değiştirmez.",
      "more": "Adayları kuyruğa hangi sırayla ekliyoruz?",
      "further": [
        "<strong>Genişlik öncelikli arama</strong> önce bir, sonra iki, sonra üç adımda erişilen düğümleri işler. İlk girenin ilk çıktığı FIFO kuyruğu bu düzeni sağlar. Burada her düğüm ilk keşifte kuyruğa alınır. Bütün kenarlar aynı bedeldeyse en az adımlı yolun en az maliyetli olması da garanti edilir; farklı bedellerde böyle bir genel garanti yoktur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "En ucuz yolu ararken fikrini değiştir",
      "body": "Bir meydana önce sekiz birime ulaşan bir yol buldun. Sonra aynı yere beşe varan bir geçit keşfettin. Dijkstra algoritması bu daha ucuz seçeneği kaydeder ve henüz kesinleşmemiş adaylar arasından bedeli en düşük olanı seçer.",
      "formula": "g(v) ← min[g(v), g(u)+w(v)]",
      "formulaNote": "Başlangıç g=0, keşfedilmemiş düğüm g=∞ ile başlar. Bu sayfada bedeller 1 veya 5; negatif kenar yoktur. Hedefin yalnız kuyruğa eklenmesiyle arama bitirilmez.",
      "more": "Hangi koşulda bir bedeli kesinleştirebilirsin?",
      "further": [
        "g(v), başlangıçtan v'ye şimdiye kadar bulunan en ucuz yolun bedeli olsun. Bir komşuya daha ucuz ulaşabiliyorsan değerini ve geldiği düğümü güncellersin; buna <strong>gevşetme</strong> denir. Kuyruktaki en küçük g seçilir. Negatif olmayan kenarlarda, daha pahalı bir aday üzerinden sonradan dolaşmak kesinleşen bedeli düşüremez. Laboratuvar hedef kuyruktan alınınca durur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hedefin yerinden yararlan",
      "body": "Hedef üç sokak doğuda, iki sokak kuzeyde. Çapraz geçiş yoksa en az beş adım gerekir. A* araması böyle iyimser bir tahmini, o ana kadar ödediğin bedele ekleyerek hangi adayı önce inceleyeceğini seçer.",
      "formula": "h(u)=w<sub>min</sub>(|rᵤ−rₕ|+|cᵤ−cₕ|); h(u)≤w(v)+h(v)",
      "formulaNote": "r satır, c sütun, h alt indisi hedef hücreyi gösterir. Dört yönlü hareket ve pozitif bedel varsayılır. Keyfî bir sezgiye aynı garanti verilmez; yalnız alt sınır olması, her yeniden-açmasız uygulamaya yeterli değildir.",
      "more": "Bir tahminin güvenli olup olmadığını sına",
      "further": [
        "A* önceliği f=g+h'dir. h, hedefe kalan bedel için bir <strong>alt sınır</strong> olur. Burada duvarlar yok sayılır ve Manhattan uzaklığı en küçük giriş bedeliyle çarpılır. Bir hareket bu uzaklığı en çok 1 azaltır, fakat en az o kadar bedel ister. Bu nedenle her kenarda tutarlılık eşitsizliği sağlanır; bu uygulama kuyruktan alınıp kapatılan düğümü yeniden açmak zorunda kalmaz.",
        "<strong>12 maliyetli yol gerçekten en iyi mi?</strong> B ile H arasındaki dokuz hücrenin giriş bedeli beş, diğerlerininki bir birim. Dört yönde hareket ediyorsun. Üst yoldan giderek ödediğin 12 birimden daha az ödemenin mümkün olmadığını nasıl kanıtlarsın?",
        "Yatay fark 10, düşey fark 0; Manhattan alt sınırı 10 adımdır. Bu kadar adımda yalnız sağa gidilebilir. Düz yolun bedeli dokuz ağır giriş ve hedef girişiyle 9×5+1=46'dır.",
        "Başka bir yol en az bir kez ağır sıranın dışına çıkıp geri dönmeli veya yatay yönde geri gitmelidir. Böyle bir sapma en az iki ek adım ister; dolayısıyla düz yol dışındaki yollar en az 12 adımlıdır.",
        "Her geçişin bedeli en az 1 olduğundan bu alternatiflerin maliyeti en az 12'dir. Düz yol zaten 46: hiçbir yolun maliyeti 12'nin altında olamaz.",
        "(4;1)→(3;1) yönünde bir adım, satır 3 üzerinde sağa on adım, sonra (4;11)'e bir adım git. Bu 12 hücre girişi de normal zemindedir; toplam 12×1=12. Alt sınıra ulaşan bir yol bulundu.",
        "A* başlangıçta g=0 ve h=10 kullanır; bu değer gerçek kalan maliyet 12'yi aşmaz. Sayfada Sonucu göster deyip koordinat listesini ve 12 maliyet kartını bu yapıcı kanıtla karşılaştır.",
        "Çapraz adımın olmadığı bu haritada doğrudan giden yol 10 kenarda hedefe ulaşır fakat pahalı hücreleri kullanır. Üst veya alt satıra bir adım çıkıp hedef sütununda geri dönmek iki kenar ekler ve maliyeti 12’ye indirir. Daha düşük maliyetli bir yol olamayacağına dair alt sınır da 12 olduğundan bu dolambaç optimumdur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kurye ile aramayı yapanı ayır",
      "body": "Kuryenin kaç adım attığı ile yol tarifi çıkaran algoritmanın kaç kareyi incelediği farklı sayılardır. Aynı bedelde yol bulan iki yöntemden biri daha az kare incelemiş olabilir. İkisini ayrı ayrı izle.",
      "formula": "h=0 ⇒ f=g",
      "formulaNote": "Sayfada h=0 ile A*, Dijkstra'yla aynı seçme sırasını kullanır; fakat sıfır h değerlerini hazırlama çağrıları yine sayılır. Eşit öncelikteki seçim kuralı sonuç sayaçlarını etkileyebilir.",
      "more": "Kuyruktan seçim ve komşu incelemesi",
      "further": [
        "Kuyruğa eklemek, kuyruktan bir hücre seçmek ve komşu kenarlarını incelemek ayrı işlemlerdir. Bu küçük laboratuvar önceliği bir listeyi tarayarak seçer; tarama karşılaştırmaları ayrıca sayılır. A* bütün geçilebilir hücrelerin h değerini başta hesaplar. Daha az seçilen hücre, bu ek işin ortadan kalktığını veya gerçek işlemci süresinin mutlaka azaldığını göstermez."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Varsayılan haritada önce doğrudan yolun, sonra üst sokağın hesabını denetle. Bütün ücretleri eşitleyerek ve duvar ekleyerek aynı iki yöntemin ne zaman aynı sonuca ulaştığını ara.",
    "experiments": [
      {
        "title": "Kestirme yol pahalıysa",
        "predict": "Aynı haritada en az adımı atan kurye ile en az ödeme yapan kurye arasında kaç birimlik fark oluşur?",
        "do": "Varsayılan haritada iki rota düğmesine sırayla bas. Üç yöntem için karşılaştırma tablosunu aç. Adımları ve maliyetleri iki ayrı sütunda oku.",
        "observe": "BFS yolunda on adım 46 birim, Dijkstra yolunda on iki adım 12 birim tutar. A* da 12 birimlik bir yol bulur.",
        "explain": "BFS’nin kısa yolu dokuz pahalı hücreden geçer. Üst sokağa çıkan kurye hepsini atlar. Hedefe son girişin bedelini iki hesapta da say."
      },
      {
        "title": "Hedef bilgisini kapat",
        "predict": "A* aramasına hedefe kalan bedel için sıfır verirsen rota maliyeti ve incelenen kare sayısı nasıl değişir?",
        "do": "Varsayılan haritada A* aramasını seç. Önce Manhattan tahminiyle, sonra sıfır tahminiyle sonucu göster. Kuyruktan alınan kare sayısını kaydet.",
        "observe": "Pahalı kısa yolda maliyet iki durumda da 12; seçilen hücre sayısı Manhattan'da 13, h=0'da 97 olur. Geçitli duvarlarda Dijkstra ve A* maliyet 22 bulur. Dijkstra 86 hücre ve 349 kuyruk karşılaştırması; A* 66 hücre ve 564 kuyruk karşılaştırması yapar.",
        "explain": "h=0, A* önceliğini g'ye indirir. İyi bir alt sınır aramayı daraltabilir; fakat geniş bir aday kuyruğunu taramanın bedeli vardır. İkinci harita, daha az seçilen hücreyle daha çok kuyruk karşılaştırmasının aynı anda mümkün olduğunu gösterir. Bu sayaçlardan tek başına CPU hız oranı çıkarma."
      },
      {
        "title": "Yol yok demek de bir sonuçtur",
        "predict": "Arada hiç geçit yoksa kuyruk ne zaman boşalır? Bu sonuçla bedeli sıfır olan bir yol arasında ne fark var?",
        "do": "Kapalı duvar haritasını seç. Üç yöntemi karşılaştır. Bir yöntem seçip son karede kuyrukta kaç aday kaldığına bak.",
        "observe": "Duvar varken üç yöntem de başlangıç tarafındaki 54 hücreyi kuyruktan alır. Yol adımı 'Yol yok', maliyet kartı 'Tanımsız' olur. Duvar temizlenince bütün hücreler 1 bedellidir; üçü de 10 adım ve 10 maliyetli yol bulur.",
        "explain": "Sonlu ızgarada erişilebilir adaylar tükenince arama başarısızlıkla biter. Bu, sıfır bedelli bir yol bulunduğu anlamına gelmez. Duvarları temizle yalnız duvarları normale çevirir; başka bir haritada önceden bulunan ağır hücreleri silmez."
      },
      {
        "title": "Hedef zaten ayağının altındaysa",
        "predict": "Hedef zaten bulunduğun karedeyse algoritma kaç kare inceler? Hedefi pahalı komşuya taşırsan giriş kaç birim tutar?",
        "do": "Varsayılan haritada hedefle başlangıcı aynı kareye getir. Sonucu göster. Hedefi 4. satırın 2. sütununa taşı ve yeniden hesapla.",
        "observe": "Aynı hücrede 0 adım, 0 maliyet, 1 kuyruktan alma ve 0 incelenen geçiş vardır. Hedef (4;2)'ye taşınınca bir adımın bedeli 5 olur; çünkü bu hücre varsayılan ağır sıradadır. Yol listesinde başlangıç dahil iki koordinat görünür.",
        "explain": "Arama hedefi kuyruktan alınca tanır; aynı hücrede bile bir seçim yapar. Yol bedeli başlangıçta durduğun yeri değil, yaptığın girişleri sayar. Boş yol toplamı ile erişilmez yolun tanımsız maliyeti böylece birbirinden ayrılır."
      }
    ]
  },
  "wow": [
    {
      "title": "Beş adımlık iki fiş",
      "body": "Düz yolda beş adım 25 birim tutar. Üst sokakta beş adımda yalnız beş birim ödersin. Kestirme o sırada doğuya bir kare daha fazla ilerlemiştir."
    },
    {
      "title": "Duvarlar alt sınırı bozamaz",
      "body": "Duvarsız bir dünyada gereken en az adım sayısı, duvar eklenince küçülemez. Bu yüzden engelleri yok sayan Manhattan hesabı yararlı bir alt sınırdır. Duvarlar onu daha gevşek yapabilir; örneğin başlangıç kestirimi 10 iken gerçek ucuz yol 12 olabilir."
    },
    {
      "title": "Aynı doğru sonuç, farklı arama izi",
      "body": "Varsayılan ağır sıranın hem üstünden hem altından 12 bedelle dolaşılabilir. Sayfanın eşitlik kuralı belirli birini seçer. Farklı doğru uygulamalar aynı maliyeti bulup başka yollar çizebilir ve farklı sayıda düğüm inceleyebilir."
    }
  ],
  "worked": {
    "title": "İki adımın karşılığı",
    "prompt": "On adımda hedefe varabilirsin. İlk dokuz geçiş beşer, son geçiş bir birim. Bir sokak yukarı çıkıp hedefin hizasında geri dönersen her adım yalnız bir birim tutar. Hangisi daha ucuz?",
    "steps": [
      "Doğrudan gidersen dokuz pahalı kareden geçip hedefe girersin. 9 × 5 + 1 = 46 birim ödersin.",
      "Üst sokağa çıkmak için bir adım at. On adım sağa git ve bir adım aşağı in. Hedefe giriş dâhil 12 adımın her biri bir birim tutar.",
      "İki fişi çıkar. 46 − 12 = 34. Dokuz pahalı karenin her birinde dört birimden 36 birim kazanıp iki ek adıma iki birim harcadın."
    ],
    "result": "İki adım uzun olan yol 34 birim daha ucuz. Ücretler eşitlenseydi on adımlık yol öne geçerdi. Şimdi tek bir pahalı geçişin kaldığı bir haritada bu hesabı yeniden kur."
  },
  "misconceptions": [
    {
      "myth": "BFS bütün haritalarda en ucuz yolu bulur.",
      "truth": "BFS en az kenarlı yolu bulur. Kenar bedelleri eşitse bu en az maliyet demektir; 1/5 haritasında aynı çıkarım geçmez."
    },
    {
      "myth": "A* hedefe daha yakın hücreyi seçer; o yüzden mutlaka hızlıdır.",
      "truth": "A* yalnız h'ye değil g+h'ye bakar. Tahminin koşulları, eşitlik kuralı, kuyruğun veri yapısı ve sezgiyi hesaplama işi önemlidir. Sayfada az hücre seçip daha çok kuyruk karşılaştırması yapan bir örnek vardır."
    },
    {
      "myth": "Hedefi kuyruğa ekledim; en ucuz yol artık belli.",
      "truth": "Genel ağırlıklı çizgelerde ilk keşfedilen hedef yolu daha sonra başka bir aday üzerinden ucuzlayabilir. Laboratuvar, koşulları açık olan standart bitiş kuralını kullanır: hedef uygun öncelikle kuyruktan alınınca durur. Bu özel hücreye giriş bedeli modelinde hedefe gelen bütün kenarlar aynı maliyetlidir; genel karşı örneğin burada da gerçekleştiği iddia edilmez."
    },
    {
      "myth": "Yol bulunamadıysa maliyet sıfırdır.",
      "truth": "Erişilmez hedefe ait bir yol maliyeti yoktur. Sıfır maliyet burada başlangıçla hedefin aynı olduğu, hiç hareket gerekmeyen geçerli bir yolu anlatır."
    }
  ],
  "glossary": [
    {
      "term": "Çizge",
      "definition": "Düğümler ve aralarındaki izin verilen bağlantılardan oluşan model."
    },
    {
      "term": "Kenar maliyeti",
      "definition": "Bir geçiş için ödenen bedel; burada gidilen hücrenin 1 veya 5 giriş değeridir."
    },
    {
      "term": "FIFO kuyruğu",
      "definition": "İlk eklenen öğeyi ilk çıkaran veri yapısı; BFS'nin katman düzenini sağlar."
    },
    {
      "term": "Ön küme",
      "definition": "Keşfedilmiş fakat henüz kuyruktan seçilip işlenmemiş aday düğümler kümesi."
    },
    {
      "term": "Gevşetme",
      "definition": "Bir komşuya daha ucuz bir yol bulunduğunda o düğümün geçici bedelini ve öncülünü güncelleme."
    },
    {
      "term": "Kabul edilebilir sezgi",
      "definition": "Hedefe kalan gerçek en küçük maliyeti aşmayan h kestirimi."
    },
    {
      "term": "Tutarlı sezgi",
      "definition": "Her kenarda h(u)≤maliyet(u,v)+h(v) koşulunu sağlayan, hedefte sıfır olan kestirim."
    },
    {
      "term": "Manhattan uzaklığı",
      "definition": "Satır ve sütun farklarının mutlak değerleri toplamı; dört yönlü engelsiz ızgarada en az adım sayısı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Ayrık Matematik</strong> ve <strong>Algoritmalar</strong> derslerinde çizgenin V düğüm, E kenarla gösterimi kullanılır. Komşuluk listesiyle, her düğümü bir kez kuyruğa alan standart BFS'nin işi O(V+E)'dir. Öncelik seçimini doğrusal liste taramasından bir ikili yığına geçirmek Dijkstra'nın iş hesabını değiştirir; animasyonda aynı görünen arama, veri yapısı düzeyinde aynı uygulama olmayabilir. Buradaki sayaçlar çizim ve tüm belleğe kopyalama giderlerini ölçmez.",
      "<strong>Yapay Zekâ</strong>'da bir sezgi çoğu zaman daha basit bir problemin çözümünden üretilir: duvarları kaldırmak gibi. <strong>Optimizasyon</strong>'da ise önce amaç fonksiyonu seçilir; adım, zaman, enerji ve ücret aynı maliyet değildir. Negatif kenarlar veya hareket sırasında değişen bedeller eklenirse, bu sayfanın Dijkstra/A* garantilerini otomatik taşımak yerine algoritmanın koşullarını yeniden incelemek gerekir."
    ],
    "topics": [
      "Çizge gösterimleri",
      "Kuyruklar ve ikili yığın",
      "Gevşetme ve en kısa yollar",
      "Sezgi tasarımı ve problem gevşetme",
      "Doğruluk değişmezleri",
      "Maliyet modeli ve algoritma karmaşıklığı"
    ]
  },
  "quiz": [
    {
      "question": "10 kenarlı bir yol 46, 12 kenarlı başka bir yol 12 maliyetli. BFS'nin ilkini bulması ne gösterir?",
      "options": [
        "BFS toplama hatası yapmıştır",
        "BFS maliyeti değil adım sayısını küçültmektedir",
        "İkinci yol geçersizdir",
        "Dijkstra da zorunlu olarak 46 bulur"
      ],
      "answer": 1,
      "explanation": "Kenar bedelleri eşit değilse en az adımlı ve en ucuz yol farklı olabilir. Doğruluk, hangi amacın tanımlandığına bağlıdır."
    },
    {
      "question": "Bu dört yönlü ızgarada h=Manhattan×en küçük giriş bedeli neden güvenlidir?",
      "options": [
        "Hedefi her zaman ilk sırada seçtiği için",
        "Duvarlardan geçmeye izin verdiği için",
        "Gerçek yolu tam olarak bildiği için",
        "Her adım uzaklığı en çok 1 azaltıp en az o bedeli gerektirdiği için"
      ],
      "answer": 3,
      "explanation": "Bu gerekçe hem alt sınırı hem h(u)≤maliyet(u,v)+h(v) tutarlılığını verir. Arama gerçekte duvarlardan geçmez; yalnız kestirim onları yok sayar."
    },
    {
      "question": "Başlangıç=hedef iken doğru sonuç hangisidir?",
      "options": [
        "0 adım, 0 maliyet, hedef dahil 1 seçim",
        "1 adım, başlangıç hücresinin bedeli",
        "Yol yok, tanımsız maliyet",
        "0 adım, 0 kuyruktan alma"
      ],
      "answer": 0,
      "explanation": "Geçerli yol tek düğümden oluşur; hiç kenar geçilmez ve giriş bedeli ödenmez. Algoritma başlangıcı kuyruktan alıp hedef olduğunu kontrol ettiği için seçim sayısı 1'dir."
    }
  ],
  "next": [
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Yol problemini daha geniş çizge diliyle karşılaştır: düğüm, kenar ve bağlantı yapısı hangi soruları sormana izin verir?"
    },
    {
      "href": "siralama-yarisi.html",
      "title": "Sıralama Yarışı: İş Sayacı",
      "why": "Aynı girdide farklı iş türlerini ayrı say; burada kuyruk seçiminin, orada karşılaştırma ve yazmanın neden süreyle aynı olmadığını incele."
    },
    {
      "href": "veri-yapilari.html",
      "title": "Veri Yapıları Laboratuvarı",
      "why": "FIFO kuyruğu ile öncelik kuyruğunun farkını öğren; bir algoritmanın seçme kuralını hangi yapıların taşıdığını düşün."
    }
  ],
  "sources": [
    {
      "title": "E. W. Dijkstra · A Note on Two Problems in Connexion with Graphs (1959)",
      "url": "https://www.cs.yale.edu/homes/lans/readings/routing/dijkstra-routing-1959.pdf",
      "note": "Numerische Mathematik 1, 269–271; özgün makalenin Yale arşivindeki kopyası. İkinci problem en kısa yoldur."
    },
    {
      "title": "Hart, Nilsson ve Raphael · A Formal Basis… (1968)",
      "url": "https://www.cs.auckland.ac.nz/courses/compsci709s2c/resources/Mike.d/astarNilsson.pdf",
      "note": "Özgün A* makalesinin University of Auckland kopyası; sezgili aramanın biçimsel çerçevesi."
    },
    {
      "title": "UC Berkeley CS188 · Uninformed Search",
      "url": "https://inst.eecs.berkeley.edu/~cs188/textbook/search/uninformed.html",
      "note": "BFS/FIFO ve en az adım; uniform-cost aramanın maliyet önceliği ve negatif kenar sınırı."
    },
    {
      "title": "UC Berkeley CS188 · Informed Search",
      "url": "https://inst.eecs.berkeley.edu/~cs188/textbook/search/informed.html",
      "note": "g+h, sezgi ve alt sınırlar. Bu uygulamanın yeniden açmadan çalışma koşulu olan Manhattan tutarlılığı metinde ayrıca türetilir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "En az adım": {
      "at": 500,
      "question": "Beş hareket sonunda nereye geldin? Fişte neden beş uzun bölüm var?",
      "description": "Kurye sağa doğru beş kare ilerledi. Beş pahalı kapının her biri beş birim. Beş adım için toplam 25 birim ödendi."
    },
    "En düşük maliyet": {
      "at": 420,
      "question": "Beş hareket sonunda hedefe neden yalnız dört sütun yaklaştın? Aynı sayıdaki doğrudan adıma göre ne kadar az ödedin?",
      "description": "Kurye önce üst sokağa çıktı, sonra dört adım sağa gitti. Beş adımın toplamı beş birim. Doğrudan gidişin ilk beş adımına göre 20 birim daha az ödedi."
    }
  },
  "reading": {
    "question": "İki adım daha yürüyerek 34 birim kazanabilir misin?",
    "intro": "Bir kurye olarak karşı sokağa paket götürüyorsun. Düz yol kısa, ama dokuz kapıda beşer birim ödüyorsun. Üst sokakta her kapı bir birim. Yola çıkmadan önce hangi hesabı yaparsın?",
    "lens": "B’den çıkarken ödeme yapma. Beşinci adımda dur ve her rotanın fişine bak. Son adımda hedefe giriş bedelini de say.",
    "practice": "İki yolun aynı bedeli tuttuğu yeri bul",
    "takeaway": "Bir rota seçmeden önce neyi azaltmak istediğini söyle. Adımları sayıyorsan her geçiş eşit. Bedelleri topluyorsan daha uzun bir yol ucuza gelebilir. Bir de kendi rotan kadar iyi başka bir yol olup olmadığını kontrol et."
  }
};
