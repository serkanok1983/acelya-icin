window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sosyal-modeller-ve-aglar"] = {
  slug: "sosyal-modeller-ve-aglar",
  predict: "Katılım zinciri beşinci kişiden altıncı kişiye geçebilecek mi?",
  transfer: {
    prompt: "İki okuma kulübünde de üyeler kendi aralarında sık sık görüşüyor. Kulüpler arası tek tanışıklık Ayşe’yle Ali arasında. Bu bağ koparsa az sayıda arkadaşı olan iki kişi bütün ağı nasıl etkiler?",
    answer: "Kulüplerin içinde pek çok alternatif yol bulunabilir ama kulüpler arasındaki bütün yollar bu tek bağdan geçer. Bağ kopunca ağ iki parçaya ayrılır. Kişilerin kaç tanıdığı olduğu kadar kimleri birbirine bağladığı da önemlidir."
  },
  title: "Sosyal Modeller ve Ağlar: Basit Kurallar, Şaşırtıcı Toplumlar",
  field: "Tarih ve Toplum",
  level: "Lise–Lisans",
  minutes: 40,
  tagline:
    "Komşularının üçte birinin kendine benzemesini isteyen ajanlar ayrışmış bir harita çizer; tek kişilik bir fark bir kalabalığı yatıştırır. Toplum modelleri neyi gösterir, neyi asla gösteremez?",
  hook:
    "İki kalabalık düşün: her biri 100 kişi, ortalama öfkeleri neredeyse aynı, aralarındaki tek fark bir kişinin eşiği. Birinde herkes sokağa dökülür, ötekinde kışkırtıcı tek başına kalır. Ertesi gün gazeteler birine \"öfkeli kalabalık\", ötekine \"tek kişilik taşkınlık\" der; oysa iki kalabalığın insanları hemen hemen aynıdır.",
  bigIdea:
    "Toplum modelleri tahmin makinesi değil, <strong>düşünme araçlarıdır</strong>: basit bireysel kuralların şaşırtıcı birleşik sonuçlar doğurabildiğini gösterirler, ama tersine giderek bir haritadan ya da bir olaydan insanların niyetini okumaya izin vermezler.",
  story: [
    "Thomas Schelling bir ekonomistti; 1956'dan başlayarak RAND Corporation'la çalıştı, 1958'den itibaren Harvard'da ekonomi profesörüydü. 1969'da <em>American Economic Review</em>'da kısa bir \"Models of Segregation\" makalesi, 1971'de <em>Journal of Mathematical Sociology</em>'de uzun \"Dynamic Models of Segregation\" çalışmasını yayımladı; 1978'de bunları <em>Micromotives and Macrobehavior</em> (Küçük güdüler ve büyük davranış) kitabında genişletti. Hesaplarını bilgisayarla değil elle yaptı: 13 satır ve 16 sütunluk bir tahtada, iki renk pul ve boş kareler. Sorusu yalındı: kimse ayrışmış bir mahalle istemese, herkes yalnızca \"çok azınlıkta kalmamayı\" dilese ne olur? Cevabı, ajan tabanlı modellemenin en çok anılan örneklerinden biri oldu. Schelling 2005'te Nobel ekonomi ödülünü Robert Aumann ile paylaştı; ödül, oyun kuramıyla çatışma ve işbirliği anlayışını derinleştirdikleri içindi.",
    "Mark Granovetter 1970'te Harvard'da sosyoloji doktorasını, Massachusetts'in Newton kentinde insanların işlerini nasıl bulduğunu araştırarak tamamladı. Bulgusu 1973'te <em>American Journal of Sociology</em>'de \"The Strength of Weak Ties\" (Zayıf bağların gücü) adıyla çıktı; \"Alienation Reconsidered\" başlıklı ilk biçimi 1969'da <em>American Sociological Review</em> tarafından geri çevrilmişti. 1980'lerin ortasında makale sosyolojinin en çok atıf alan çalışmalarından biri sayılıyordu. Tez 1974'te <em>Getting a Job</em> adıyla kitap oldu. 1978'de aynı dergide \"Threshold Models of Collective Behavior\" yayımlandı: kalabalığın davranışını, herkesin \"kaç kişi katılırsa ben de katılırım\" eşiğinin dağılımından hesaplayan model.",
    "Ağların öyküsü bir mektup oyunuyla başladı. Stanley Milgram 1967'de <em>Psychology Today</em>'de, Travers ile birlikte 1969'da <em>Sociometry</em>'de, Omaha ve Wichita'daki gönüllülerin Boston'daki bir hedefe mektubu yalnız adıyla tanıdıkları birine vererek ulaştırmaya çalıştığı deneyi anlattı. Ulaşan zincirler ortalama beş buçuk ile altı adım sürdü; \"altı derece\" deyişi buradan yayıldı, ama Milgram bu ifadeyi hiç kullanmadı. Otuz yıl sonra, 1998'de Duncan Watts ile Steven Strogatz <em>Nature</em>'da küçük dünya ağlarının basit bir modelini verdi; 1999'da Barabási ile Albert <em>Science</em>'ta çok bağlantılı göbekleri üreten büyüyen ağ modelini. Bu iki makale ağ biliminin modern dönemini açtı.",
    "Her modelin bir de eleştiri öyküsü var. Judith Kleinfeld 2002'de Milgram'ın başlangıç kişilerinin rastgele seçilmediğini ve kaybolan mektupların ölçümü bozduğunu yazdı. Broido ile Clauset 2019'da yaklaşık 1000 gerçek ağın yalnız %4'ünün güçlü biçimde \"ölçeksiz\" olduğunu buldu. Robin Dunbar'ın 1992'de primat verisinden çıkardığı yaklaşık 150 kişilik grup büyüklüğü, 2021'de aynı yöntemle yeniden hesaplandığında 2 ile 520 arasına yayılan aralıklar verdi. Bu sayfa her modeli bu eleştirileriyle birlikte sunar: toplum bilimlerinde model kurmak, modelin neyi açıklamadığını da söylemeyi gerektirir.",
  ],
  core: [
    {
      heading: "Ajan tabanlı model: kuralı bireye yaz, sonucu topluma sor",
      body:
        "Fizikte çoğu zaman bütün sistemi anlatan bir denklem yazarız. Toplumda böyle bir denklem genellikle yoktur; bunun yerine her bireye (<strong>ajana</strong>) yerel bir kural verilir ve sonuç, kuralların etkileşiminden kendiliğinden <strong>ortaya çıkar</strong>. Schelling'in ajanı yalnız sekiz komşusuna bakar: kendi grubundan olanların oranı t'den küçükse taşınır. Kimse ayrışma istemez, kimse bütün haritayı görmez; ama zincirleme taşınmalar, bir ajanın gidişi eski komşularının oranını değiştirdiği için yeni taşınmalar tetikler. Böyle bir model bir olgunun <em>nasıl olabileceğini</em> gösterir; gerçekte <em>neden olduğunu</em> göstermez. Aynı ayrışmış haritayı güçlü önyargı, yasal baskı ya da gelir farkı da üretebilir.",
      formula: "memnun ⇔ (kendi grubundan komşu) ≥ t · (dolu komşu)",
      formulaNote: "t = %33 \"en az üçte biri benim gibi olsun\" demektir: ajan, kendi mahallesinde azınlık olmaya razıdır.",
    },
    {
      heading: "Rastgele düzey: ayrışmayı neye göre ölçeriz?",
      body:
        "\"Komşularımın %64'ü benim grubumdan\" sözü tek başına bir şey söylemez; önce hiçbir tercih olmasaydı ne beklenirdi, onu bilmek gerekir. B grubunun payı f ise, rastgele dağılmış bir ızgarada bir A ajanının komşularının beklenen benzer oranı 1 − f, bir B ajanınınki f'dir. Ajanlar üzerinden ortalama alınca rastgele düzey çıkar. Eşit gruplarda bu %50'dir; B grubu %20 olunca %68'e çıkar, çünkü çoğunluk rastgele dağılımda bile çoğunlukla çevrilidir. Sayfa ayrıca Schelling'in kendi ölçüsünü verir: bütün benzer komşu sayısının bütün farklı komşu sayısına oranı. Eşit gruplu rastgele bir ızgarada bu oran 1'e yakındır (varsayılan başlangıçta 0,99). Schelling 1971'de elle bulduğu oranları bu ölçüyle verdi: üçte bir isteğinde 1,5'in altında, yarı isteğinde 4'ün üstünde.",
      formula: "beklenen benzerlik = (1 − f)² + f²",
      formulaNote: "f: B grubunun payı. f = 0,5 için 0,25 + 0,25 = 0,5; f = 0,2 için 0,64 + 0,04 = 0,68.",
    },
    {
      heading: "Eşik modeli ve örümcek ağı yöntemi",
      body:
        "Granovetter'in modelinde her kişinin bir <strong>eşiği</strong> θ vardır: katılmadan önce kaç kişinin katıldığını görmesi gerektiği. F(x), eşiği x ya da daha küçük olanların sayısıysa, katılanların sayısı r(t + 1) = F(r(t)) ile adım adım büyür. Grafikte bu, F eğrisi ile F(x) = x doğrusu arasında gidip gelen bir merdivendir. Merdiven, F'nin doğruyu ilk kez yukarıdan kestiği noktada durur: orada F(r) = r'dir, yani katılanlar tam da katılmaya ikna olanlardır. Bu yüzden sonucu ortalama eşik değil, dağılımın <em>en alt ucundaki</em> biçim belirler. Düzgün kalabalıkta (0, 1, …, 99) her adımda bir kişi eklenir; eşiği 1 olan yerine eşiği 2 olan biri gelince merdiven ilk basamakta takılır.",
      formula: "r(t + 1) = F(r(t)),  denge: F(r*) = r*",
      formulaNote: "r(0) = 0; eşiği 0 olan \"kışkırtıcılar\" ilk adımı atar. Denge, sıfırdan başlayınca ulaşılan ilk köktür.",
    },
    {
      heading: "Kritik sapma: süreklide sıçrama, sonlu kalabalıkta bulanıklık",
      body:
        "Eşikler ortalaması μ = 25, sapması σ olan normal dağılımdan gelsin: F(x) = 100·Φ((x − μ)/σ). σ küçükken kışkırtıcı azdır, F doğruyu küçük bir r'de keser. σ büyüdükçe alt kuyruk kalınlaşır ve bir an F doğruya yalnız <em>teğet</em> olur: F(r) = r ve F′(r) = 1. Bu <strong>kritik sapma</strong> σc'dir; sayfa ikiye bölmeyle 12,22 bulur (Granovetter: ≈ 12,2). Hemen altında denge 4,6 kişi, hemen üstünde 100 kişidir. Granovetter de dengenin kritik noktaya kadar yavaşça \"yaklaşık altıya\" çıktığını, sonra 100'e yakın bir değere sıçradığını yazar; bu sıçramanın matematiksel açıklaması kolaydır, ama ona göre toplumbilimsel bir karşılığı yoktur. Üstelik sıçrama, kesirli insanlardan oluşan sürekli kalabalığa aittir. σ = 12,3'te sürekli F ile doğru arasındaki en dar boşluk, r ≈ 6,1'de, yalnız 0,12 kişidir; oysa 100 gerçek kişilik bir kalabalıkta eşiği 6'nın altında kalanların sayısı rastlantıyla ±2,4 kişi kadar oynar. Sonlu kalabalıkta keskin sıçrama, olasılığı yavaşça artan bir eğilime dönüşür.",
      formula: "σ = σc ⇔ F(r) = r ve F′(r) = (100/σ)·φ((r − μ)/σ) = 1",
      formulaNote: "φ standart normal yoğunluk. Teğet noktası r ≈ 6,2 kişi, yani ortalamanın yaklaşık 1,54 sapma altıdır.",
    },
    {
      heading: "Küçük dünya, göbekler ve zayıf bağlar",
      body:
        "Bir ağ iki sayıyla özetlenebilir: <strong>kümelenme</strong> C (arkadaşlarımın birbirini tanıma olasılığı) ve <strong>ortalama yol</strong> L (bir kişiden ötekine en az kaç el). Düzenli halkada C yüksek, L uzundur; rastgele çizgede C sıfıra yakın, L kısadır. Watts ve Strogatz kenarların yalnız %1'ini rastgele yeniden bağlamanın L'yi düzenli halkadakinin beşte birine indirdiğini (n = 1000, k = 10 için 50,45'ten 9 civarına; rastgele çizgede yaklaşık 3), C'ye ise pek dokunmadığını gösterdi. p biraz daha büyüyünce L rastgele düzeye yaklaşır, C ise ancak p 0,1'i geçince belirgin biçimde düşer. Barabási–Albert modelinde yeni düğümler zaten çok bağlantılı olanlara bağlanmayı yeğler ve derece dağılımı kuyruğu k⁻³ gibi azalan bir <strong>güç yasası</strong> olur; bunun gerçek ağlarda ne kadar yaygın olduğu tartışmalıdır. Granovetter'in savı ise ağın yapısıyla bağ gücünü birleştirir: iki çevreyi birleştiren tek yol olan <strong>köprü</strong> genellikle zayıf bir bağdır, yeni bilgi de çoğu zaman oradan gelir.",
      formula: "C(0) = 3(k − 2)/(4(k − 1)),  L<sub>rastgele</sub> ≈ ln n / ln k",
      formulaNote: "k = 10 için C(0) = 24/36 ≈ 0,667; n = 1000 için ln 1000 / ln 10 = 3.",
    },
  ],
  lab: {
    intro:
      "Sayfa beş sekmeli bir \"model ile yayımlanmış bulgu\" laboratuvarıdır ve bütün rastlantı tohumludur: aynı tohum ve aynı ayarlar aynı sonucu verir, aşağıdaki sayılar varsayılan tohum 1 içindir. <strong>01 · Schelling: ayrışma</strong> sekmesinde eşik t, boş kare oranı, B grubunun payı, ızgara ve taşınma kuralı seçilir; <strong>Çalıştır</strong> dengeye kadar tur atar, eşik taraması bütün t değerlerini arka planda dener. <strong>02 · Eşikler ve çığ</strong> Granovetter'in kalabalıklarını, <strong>03 · Küçük dünya</strong> Watts–Strogatz ağını ve Milgram'ın kayıp mektuplarını, <strong>04 · Göbekler</strong> büyüyen ağları, <strong>05 · Zayıf bağlar</strong> bağ silme deneyini ve Dunbar tahminlerini içerir. Her sekmenin altında \"ne gösterir, ne göstermez\" notları vardır; <kbd>R</kbd> tuşu etkin sekmeyi sıfırlar.",
    experiments: [
      {
        title: "Hafif tercih, belirgin örüntü",
        predict: "Herkes komşularının yalnız üçte birinin kendine benzemesini istiyor. Başlangıçta benzerlik %50 civarında; dengede %55 mi, %65 mi, %80 mi olur? İsteği yarıya çıkarmak sonucu ne kadar değiştirir?",
        do: "01 sekmesinde varsayılanlarla (t = %33, %25 boş, eşit gruplar, 40 × 40, en yakın kare) <strong>Çalıştır</strong>'a bas. Sonra <strong>Schelling: yarı</strong> düğmesine basıp yeniden çalıştır. Son olarak <strong>Schelling: üçte bir</strong>'e dön, <strong>Taşınma kuralı</strong>'nı \"Uygun boş karelerden rastgele biri\" yapıp çalıştır.",
        observe: "Üçte birde benzerlik %50,4'ten 4 turda %64,0'a çıkar, benzer/farklı oranı 0,99'dan 1,69'a. Yarıda 6 turda %78,4 ve 3,43; hiç farklı komşusu olmayanlar %33,3. Rastgele kuralla üçte bir bile 7 turda %73,6 ve 2,58 verir.",
        explain: "Taşınan her ajan eski komşularının oranını düşürür ve yeni taşınmalar tetikler. Sıralama Schelling'in 1971 bulgusuyla aynıdır (üçte bir hafif, yarı çarpıcı), ama sayılar ayrıntıya duyarlıdır: onun 13 × 16 tahtasında oran üçte birde 1,5'in altında, yarıda 4'ün üstündeydi, burada 1,69 ve 3,43; taşınma kuralını değiştirmek oranı bir buçuk kat artırdı. Model niteliksel bir dersi taşır, nicel bir ölçü taşımaz.",
      },
      {
        title: "Tek kişi, iki kalabalık",
        predict: "Eşikleri 0, 1, 2, …, 99 olan bir kalabalıkta kaç kişi katılır? Eşiği 1 olan tek kişi eşiği 2 olan biriyle değişirse ortalama eşik ne kadar değişir, sonuç ne kadar?",
        do: "02 sekmesinde <strong>Düzgün</strong> düğmesine bas, <strong>Sonunda katılan</strong> ve <strong>Kalabalığın ortalama eşiği</strong> kutularını oku. Sonra <strong>Tek kişiyi değiştir</strong>'e bas; mor merdivene ve \"Bir gazete ne yazardı?\" kutusuna bak.",
        observe: "Düzgün kalabalıkta 100 / 100 katılır, 100 adım sürer, ortalama 49,50. Tek kişi değişince ortalama 49,51 olur, katılan 1 / 100'e düşer; merdiven ilk basamakta takılır. Gazete kutusu \"Öfkeli kalabalık\"tan \"Tek kişi taşkınlık\"a geçer.",
        explain: "F(1) = 1 olduğu için r = 1 bir dengedir: kışkırtıcıdan sonra, tam bir kişi görmeyi bekleyen kimse kalmamıştır. Ortalama gibi özet sayılar dizilişteki tek bir boşluğu göremez. Granovetter'in dersi budur: birleşik bir olaydan bireylerin eğilimini okumak yanıltıcıdır.",
      },
      {
        title: "Kritik sapma ve sonlu kalabalık",
        predict: "Sürekli modelde σ = 12,1 ile 12,3 arasında denge 4,6'dan 100'e sıçrıyor. Aynı iki σ ile çekilmiş 100 kişilik gerçek bir kalabalıkta da sıçrama görür müsün?",
        do: "02 sekmesinde <strong>σ = 12,1</strong> ve <strong>σ = 12,3</strong> düğmelerine sırayla bas; <strong>Sürekli model: denge</strong>, <strong>Kritik sapma σc</strong> ve <strong>Sonunda katılan</strong> kutularını karşılaştır. Sonra <strong>Tohum (normal kalabalık)</strong> kutusuna 15 yaz (sonuç yazarken güncellenir) ve iki σ düğmesini yeniden dene; düğmeler tohumu değiştirmez. Son olarak tohumu 1'e döndürüp σ kaydırıcısını 15'e çek ve durum satırını oku.",
        observe: "σc = 12,22 (Granovetter ≈ 12,2). Sürekli denge 4,6 ve 100,0. Tohum 1 kalabalığı ise iki σ'da da 1 / 100'de durur. Tohum 15'te σ = 12,1 ile 7 / 100, σ = 12,3 ile 100 / 100 (15 adım) çıkar. Tohum 1 ile σ = 15'te sürekli model neredeyse herkesin katılacağını söylerken kalabalıkta yalnız 9 kişi katılır; durum satırı bu ayrılığı açıkça yazar. Bu kalabalık ancak σ = 16,4'te çığa dönüşür.",
        explain: "Tohum 1'de eşiği 0 olan tam 1 kişi var, sonraki en düşük eşik 1,78 (σ = 12,3'te 1,40): ikinci kişiyi harekete geçirecek kimse yok. Sürekli model F(0) ≈ 1,9–2,1 \"kesirli kişi\" ile başlar ve kesirli adımlarla tırmanır. Kritik noktada F ile doğru arasındaki boşluk birkaç onda bir kişidir, rastlantı ise birkaç kişiliktir; hangi tarafa düşüleceğini tohum belirler.",
      },
      {
        title: "Birkaç kısa yol ve kaybolan mektuplar",
        predict: "1000 kişilik bir halkada her kişi en yakın 10 komşusunu tanıyor. Kenarların yalnız %1'ini rastgele yeniden bağlarsan ortalama yol kaç kat kısalır, kümelenme ne kadar düşer?",
        do: "03 sekmesinde <strong>p = 0: düzenli</strong>'ye, sonra <strong>p = 0,01</strong>'e bas; <strong>Kümelenme C(p)</strong>, <strong>Ortalama yol L(p)</strong> ve <strong>Yeniden bağlanan kenar</strong> kutularını oku. Milgram kartında kaybolma olasılığı q'yu 0,25'te bırak, sonra 0,50 yap.",
        observe: "p = 0'da C 0,667, L 50,45. p = 0,01'de 5000 kenardan 45'i yer değiştirir: C 0,649, L 9,09 (oranlar 0,974 · 0,180). q = 0,25'te ulaşan zincirlerin ortalaması 6,38 adım, ulaşma oranı %10,7; q = 0,50'de 3,20 adım ve ulaşan yalnız %1,6.",
        explain: "Kısa yollar uzak bölgeleri birleştirir, ama üçgenleri pek bozmaz. Milgram kartı Kleinfeld'in kaygısını gösterir: uzun zincirler daha çok mektup kaybeder, bu yüzden ulaşanların ortalaması gerçek uzaklıktan (9,09) kısadır. Buradaki ağ Milgram'ın ağı değildir; yalnız kaybın ölçümü hangi yöne çarpıttığını gösterir.",
      },
    ],
  },
  wow: [
    {
      title: "296 mektup, 64 varış",
      body:
        "Milgram'ın denemelerinden birinde 296 mektuptan 232'si hedefe hiç ulaşmadı, ulaşan oranı %21,6 idi; \"altı derece\" efsanesi kalan 64 zincirden doğdu. 2003'te Dodds, Muhamad ve Watts 18 hedefe 24 163 e-posta zinciriyle denemeyi yineledi ve kayıpları hesaba kattıktan sonra da ortalama yaklaşık altı adım buldu. Facebook'ta iki kullanıcı arasındaki ortalama uzaklık 2011 verisinde 4,74 adım, 2016'da 4,57 adım olarak hesaplandı; arada ortalama 3,74 ve 3,57 kişi. Bunlar o platformun ağına ait sayılardır.",
    },
    {
      title: "Ölçeksiz ağlar sanıldığı kadar yaygın değil",
      body:
        "Birçok gerçek ağın derece dağılımının güç yasasına uyduğu yıllarca neredeyse kabul edilmiş bir olgu gibi anlatıldı. Broido ve Clauset (2019, <em>Nature Communications</em>) yaklaşık 1000 ağ veri kümesini sıkı istatistik sınamalarından geçirdi: yalnız %4'ü ölçeksiz yapı için en güçlü kanıtı, %52'si en zayıf kanıtı gösterdi. Sosyal ağlar için sonuçları \"en iyi ihtimalle zayıf ölçeksiz\" oldu; tartışma, karşı görüşleriyle birlikte sürüyor.",
    },
    {
      title: "150 mi, 2 ile 520 arası mı?",
      body:
        "Robin Dunbar 1992'de 38 primat cinsinin verisine dayanan bir regresyondan insan için 148 kişilik ortalama grup büyüklüğü çıkardı (%95 aralığı 100–230) ve bunu keşif niteliğinde bir tahmin saydı. Lindenfors, Wartel ve Lind (2021) aynı yaklaşımı güncel veriyle yinelediklerinde ortalamalar yönteme göre 69–109 ve 16–42, aralıklar 4–520 ve 2–336 çıktı. Dunbar, karşılaştırmanın insansı maymun verisiyle yapılması gerektiğini savunuyor.",
    },
  ],
  worked: {
    title: "Granovetter kalabalığında merdiveni elle çıkmak",
    prompt:
      "100 kişilik sürekli bir kalabalığın eşikleri μ = 25, σ = 12,1 olan normal dağılıma uysun: F(x) = 100·Φ((x − 25)/12,1). r(0) = 0'dan başlayıp r(t + 1) = F(r(t)) yinelemesinin ilk adımlarını hesapla, nereye yakınsadığını bul ve σ = 12,3 ile karşılaştır. Sonra tohum 1 kalabalığının neden 1 kişide durduğunu açıkla.",
    steps: [
      "İlk adım: F(0) = 100·Φ(−25/12,1) = 100·Φ(−2,066) ≈ 100 × 0,0194 = 1,94 kişi. Eşiği sıfır ya da altında olan \"kışkırtıcılar\" beklenen değerde iki kişiye yakındır.",
      "Sonraki adımlar: F(1,94) = 100·Φ(−1,906) ≈ 2,83; F(2,83) ≈ 3,35; ardından 3,68, 3,90, 4,06, 4,18… Artışlar her adımda küçülür ve yineleme r* ≈ 4,55 kişiye yakınsar. Sayfa <strong>Sürekli model: denge</strong> kutusunda 4,6 gösterir.",
      "σ = 12,3 ile: F(0) = 100·Φ(−2,033) ≈ 2,11, sonra 3,13, 3,77, 4,22, 4,56… Bu kez F(r) − r hiç sıfıra inmez; en dar yerde, r ≈ 6,1 kişide, yalnız 0,12 kişidir. Merdiven bu darboğazdan yavaşça geçer ve 100,0'a ulaşır. Sıçramanın sınırı σc = 12,22'dir: orada F doğruya r ≈ 6,2'de teğettir.",
      "Sonlu kalabalık: 100 kişiden eşiği 6'nın altında kalanların sayısı ortalama 100 × Φ(−1,545) ≈ 6 kişi, standart sapması √(100 × 0,061 × 0,939) ≈ 2,4 kişidir. 0,12 kişilik bir boşluk bu dalgalanmanın içinde kaybolur.",
      "Tohum 1: çekilen kalabalıkta eşiği 0 olan tam 1 kişi var (beklenen 1,94 yerine), sonraki en düşük eşik σ = 12,1'de 1,78, σ = 12,3'te 1,40. İkisi de 1'den büyük; birinci adımdan sonra kimse katılmaz ve çığ r = 1'de durur.",
    ],
    result:
      "Sürekli model σ = 12,1 için yaklaşık 4,55’e, 12,3 için yaklaşık 100’e yaklaşır. İlk sayının kesirli olması onun sürekli bir model dengesi olmasındandır. Gerçek bir yüz kişilik dizide ise sonraki katılımı, sıradaki kişinin eşiğinin o andaki katılımcı sayısını aşıp aşmaması belirler.",
  },
  misconceptions: [
    {
      myth: "Ayrışmış bir harita, insanların güçlü önyargıları olduğunu kanıtlar.",
      truth:
        "Schelling'in modeli tam tersini gösterir: \"üçte biri benim gibi olsun\" diyen ılımlı ajanlar da belirgin ayrışma üretir. Ama bu, gerçek bir kentteki ayrışmanın hafif tercihlerden doğduğunu da kanıtlamaz. Kurumların uygulamaları, yasal baskı ya da gelir farkı aynı haritayı üretebilir; birleşik örüntüden bireysel niyete geri gidilemez. Hangisinin ne kadar etkili olduğu veriyle araştırılır.",
    },
    {
      myth: "Bir kalabalığın ne yapacağını ortalama eşik ya da ortalama öfke belirler.",
      truth:
        "Granovetter'in düzgün kalabalığında tek bir kişinin eşiğini 1'den 2'ye çıkarmak ortalamayı yalnız 0,01 değiştirir, sonucu 100 kişiden 1 kişiye düşürür. Merdiven dağılımın en alt ucunda takılır; önemli olan eşiklerin dizilişidir.",
    },
    {
      myth: "Herkes herkese altı adım uzaklıktadır; bu ölçülmüş bir doğa yasasıdır.",
      truth:
        "Milgram'ın zincirlerinin çoğu hiç ulaşmadı, başlangıç kişileri rastgele seçilmedi ve \"altı derece\" ifadesini kendisi kullanmadı. Sonraki çalışmalar belirli gruplarda (e-posta kullanıcıları, bir platformun üyeleri) yaklaşık 4,5 ile 6 adım arasında ortalamalar buldu. Bunlar ölçülen ağa özgü sayılardır, insanlığın evrensel sabiti değil.",
    },
    {
      myth: "Dunbar sayısı, insanın en çok 150 ilişki kurabileceğini gösteren kesin bir beyin sınırıdır.",
      truth:
        "148, primat verisinden yapılan bir regresyonun keşif niteliğindeki tahminiydi ve kendi aralığı bile 100–230 idi. Aynı yaklaşım güncel veriyle 2 ile 520 arasına yayılan aralıklar verdi; yazarlar bu yolla bilişsel bir üst sınır çıkarılamayacağı sonucuna vardı. Sayı tartışmalıdır.",
    },
  ],
  glossary: [
    { term: "Ajan tabanlı model", definition: "Sistemi, yerel kurallarla davranan çok sayıda bireyin (ajanın) etkileşimi olarak kuran ve birleşik sonucu benzetimle bulan model." },
    { term: "Eşik (θ)", definition: "Bir kişinin bir davranışa katılmadan önce katılmış görmesi gereken kişi sayısı ya da oranı." },
    { term: "Kritik sapma (σc)", definition: "Normal eşik dağılımında, sürekli modelin dengesinin küçük bir değerden kalabalığın tamamına sıçradığı standart sapma; μ = 25 için yaklaşık 12,2." },
    { term: "Kümelenme katsayısı (C)", definition: "Bir düğümün komşuları arasında gerçekten var olan bağların, olabilecek bütün bağlara oranının ağ üzerinden ortalaması." },
    { term: "Ortalama yol uzunluğu (L)", definition: "Bütün düğüm çiftleri arasındaki en kısa yolun, kenar sayısıyla ölçülen ortalaması." },
    { term: "Tercihli bağlanma", definition: "Büyüyen bir ağda yeni düğümün eski bir düğüme, onun derecesiyle orantılı olasılıkla bağlanması; \"zengin daha da zenginleşir\" mekanizması." },
    { term: "Köprü", definition: "Silindiğinde iki düğüm kümesi arasında başka yol bırakmayan bağ; Granovetter'e göre köprüler genellikle zayıf bağlardır." },
    { term: "Ölçeksiz ağ", definition: "Derece dağılımının kuyruğu P(k) ∝ k⁻ᵞ biçiminde güç yasasına uyan ağ; gerçek ağlarda ne kadar yaygın olduğu tartışmalıdır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Bu sayfanın modelleri üniversitede birkaç dersin kesişiminde durur. Sosyolojide <strong>Sosyal Ağ Analizi</strong> ve <strong>Nicel Araştırma Yöntemleri</strong>, ekonomide <strong>Oyun Kuramı</strong> ve <strong>Toplumsal Seçim</strong>, bilgisayar biliminde <strong>Ağ Bilimi</strong> ve <strong>Hesaplamalı Sosyal Bilim</strong> dersleri aynı soruları sorar. Matematiksel araçlar tanıdıktır: eşik modeli tek boyutlu bir <em>yineleme haritası</em> ve sabit noktalarının kararlılığıdır (F′(r*) < 1 ise kararlı); kritik sapma bir <em>eyer-düğüm çatallanması</em>dır; Barabási–Albert dağılımı bir \"ana denklem\"in çözümüdür; L ve C, çizge kuramının genişlik öncelikli arama ve üçgen sayımıyla hesaplanır.",
      "Asıl üniversite dersi ise yöntem bilgisidir. Bir ajan tabanlı modeli nasıl <strong>doğrularsın</strong>? Sonucun taşınma sırası, kenar koşulu ya da tohum gibi ayrıntılara ne kadar duyarlı olduğunu sınamak (duyarlılık çözümlemesi), modelin \"nasıl olabilir\" sorusunu yanıtladığını ama \"gerçekte neden oldu\" sorusunu veriye bıraktığını kabul etmek, bir güç yasasını log–log grafikte düz bir çizgiye bakarak değil, en çok olabilirlik kestirimi ve rakip dağılımlarla karşılaştırarak sınamak bu bilginin parçalarıdır. Broido–Clauset tartışması ve Dunbar sayısının yeniden hesaplanması, iyi bir sorunun bile sayısal cevabının ne kadar kırılgan olabileceğini gösteren iki güncel örnektir.",
    ],
    topics: ["Sosyal ağ analizi", "Ajan tabanlı modelleme", "Yineleme haritaları ve çatallanma", "Rastgele çizgeler", "Güç yasalarının istatistiksel sınanması", "Model doğrulama ve duyarlılık çözümlemesi"],
  },
  quiz: [
    {
      question: "Granovetter'in düzgün kalabalığında (eşikler 0, 1, …, 99) eşiği 1 olan kişi yerine eşiği 2 olan biri gelir. Hangisi doğrudur?",
      options: [
        "Ortalama eşik çok az değiştiği için katılan sayısı da çok az değişir, 99 kişi olur",
        "Ortalama eşik 0,01 artar ama katılan sayısı 100'den 1'e düşer",
        "Ortalama eşik değişmez, yalnız çığ biraz yavaşlar",
        "Kışkırtıcı da katılmaz, çığ hiç başlamaz",
      ],
      answer: 1,
      explanation: "Kışkırtıcı (θ = 0) yine katılır, ama artık bir kişi görmeyi yeterli bulan kimse yoktur: F(1) = 1 olduğu için r = 1 bir dengedir. Ortalama 49,50'den 49,51'e çıkar; sonuç ortalamayla değil, dağılımın alt ucundaki boşlukla belirlenir.",
    },
    {
      question: "Sürekli modelde σ = 12,3 kritik sapmanın (12,22) üstünde ve denge 100 kişi. Sayfadaki tohum 1 kalabalığı ise 1 kişide duruyor. En iyi açıklama hangisi?",
      options: [
        "Sayfanın normal dağılım hesabı hatalıdır",
        "Sonlu kalabalıkta kritik bölgedeki fark birkaç onda bir kişidir; eşiklerin rastlantısal dizilişi (burada eşiği ≤ 1 olan tek kişi) sonucu belirler",
        "σ büyüdükçe çığ her zaman küçülür",
        "Sürekli model yalnız ortalama eşik 50 olduğunda geçerlidir",
      ],
      answer: 1,
      explanation: "Sürekli modelde F ile doğru arasındaki en dar boşluk 0,12 kişi, eşiği 6'nın altında kalanların rastlantısal oynaması ise yaklaşık ±2,4 kişidir. Tohum 1'de ikinci en düşük eşik 1,40 olduğu için merdiven ilk basamakta takılır; tohum 15 aynı σ'da 100 kişiye ulaşır.",
    },
    {
      question: "Milgram tipi bir deneyde her el değiştirmede mektubun kaybolma olasılığı q olsun. q büyüdükçe ulaşan zincirlerin ortalama uzunluğu ne olur?",
      options: [
        "Gerçek ortalama uzaklığa eşit kalır",
        "Artar, çünkü mektuplar dolaşır",
        "Azalır, çünkü d adımlık bir zincirin ulaşma olasılığı (1 − q)ᵈ uzun zincirleri daha çok eler",
        "q'dan bağımsızdır, yalnız ulaşma oranı değişir",
      ],
      answer: 2,
      explanation: "Ulaşanlar kısa zincirlere doğru seçilmiş bir örnektir. Sayfadaki ağda gerçek ortalama 9,09 adımken q = 0,25'te ulaşanların ortalaması 6,38, q = 0,50'de 3,20 adımdır. Kleinfeld'in Milgram eleştirisinin bir parçası bu seçilim yanlılığıdır.",
    },
  ],
  next: [
    { href: "oyun-kurami.html", title: "Oyun Kuramı: Nash Dengesi, Minimaks ve İşbirliğinin Evrimi", why: "Schelling'in Nobel'ini getiren alan: Nash dengesi, karma stratejiler, tutsak ikilemi turnuvası ve evrimsel oyunlar; bireysel seçimden birleşik sonuca başka bir yol." },
    { href: "salgin-modelleri-sir.html", title: "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar", why: "Eşik mantığının bulaşıcı akrabası: R₀, sürü bağışıklığı, sonlu toplumda rastlantı ve derece dağılımı verilmiş bir ağ üzerinde salgın." },
    { href: "cizge-teorisi.html", title: "Çizge Teorisi: Yapı, Değişmezler ve Teoremler", why: "Ağ biliminin matematiksel temeli: derece, ağaçlar, boyama ve düzlemsellik; C ve L'nin üzerine kurulduğu dil." },
    { href: "karar-ve-bilissel-yanliliklar.html", title: "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?", why: "Modellerdeki basit ajan kurallarının arkasındaki gerçek insan: yargı yanlılıkları, beklenen fayda ve beklenti kuramı, kanıtın gücü." },
  ],
  sources: [
    { title: "Wikipedia · Thomas Schelling", url: "https://en.wikipedia.org/wiki/Thomas_Schelling", note: "1969 ve 1971 ayrışma makaleleri, 1978 kitabı, RAND ve Harvard yılları, Aumann ile paylaşılan 2005 Nobel ekonomi ödülü (İngilizce)." },
    { title: "Wikipedia · Small-world experiment", url: "https://en.wikipedia.org/wiki/Small-world_experiment", note: "Milgram 1967 ve Travers–Milgram 1969, 296 mektuptan 232'sinin ulaşmaması, Kleinfeld 2002 eleştirisi, Dodds ve arkadaşları 2003, Facebook ölçümleri (İngilizce)." },
    { title: "Broido ve Clauset · Scale-free networks are rare (arXiv)", url: "https://arxiv.org/abs/1801.03400", note: "Yaklaşık 1000 ağ veri kümesinde güç yasası sınaması: %4 en güçlü, %52 en zayıf kanıt; Nature Communications 10, 1017 (2019) (İngilizce)." },
    { title: "Wikipedia · Dunbar's number", url: "https://en.wikipedia.org/wiki/Dunbar%27s_number", note: "Dunbar 1992 tahmini (148, 100–230), Lindenfors, Wartel ve Lind 2021 yeniden hesaplaması ve Dunbar'ın yanıtı; tartışmalı ifadeler sayfada işaretli (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
