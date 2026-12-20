window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["internet-ve-ag-teknolojileri"] = {
  "slug": "internet-ve-ag-teknolojileri",
  "predict": "KA ikinci sırada varacak. Önce LE gelirse, önce M gelirse uygulama o anda kaçar harf okuyabilir?",
  "transfer": {
    "prompt": "Bir ses kaydının saniyelik bölümleri 2, 1, 4, 4, 3 sırasıyla geliyor. Oynatıcı arada boşluk bırakmadan baştan çalıyor. Her varıştan sonra kaydın kaç saniyesi çalınmaya hazırdır?",
    "answer": "Sırayla 0, 2, 2, 2 ve 4 saniye. İlk bölüm gelince ikinci bölüm de hazır. Dördüncü bölümün ikinci kopyası üçüncü bölümün yerini tutamaz. Üçüncü bölüm gelince dört saniyenin tamamı hazır olur."
  },
  "title": "İnternet: Paket, Pencere, Önek, Ad",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "KALEM’in parçalarını iki farklı sırada al. Bir harf eksikken uygulamanın ne okuyabildiğini bul, sonra KARTAL’ın bir parçasını iki kez teslim al.",
  "hook": "Son harf önce gelirse KALEM’i nasıl okursun? Bir arkadaşın KA, LE ve M yazan üç kart gönderdi. Son kart eline ulaştığında ötekiler hâlâ yolda. Şimdi önünde iki iş var. Gelen kartı nereye koyacağını ve arkadaşının yazdıklarını nereden başlayarak okuyabileceğini bul.",
  "bigIdea": "Alıcı gelen parçaları <strong>iletideki yerlerine</strong> koyar. Başından başlayıp ilk boşluğa kadar olan bölümü uygulamaya verir. Bir parçanın varış anı ile okunabildiği an bu yüzden farklı olabilir.",
  "story": [
    "1960'ların başında iki mühendis birbirinden habersiz aynı fikre vardı: veriyi tek bir sürekli hat yerine küçük parçalar hâlinde göndermek. RAND'da Paul Baran, bir saldırıda santralleri yıkılsa bile ayakta kalacak bir haberleşme ağı tasarlıyor, parçaların yollarını kendilerinin bulmasını istiyordu. İngiltere'de Donald Davies aynı parçalara 1965'te bir ad verdi: <strong>paket</strong>. MIT'de Leonard Kleinrock ise kuyruk teorisiyle veri ağlarındaki beklemenin matematiğini yazıyordu. ABD Savunma Bakanlığı'nın araştırma kolu ARPA bu fikri 1969'da gerçeğe dönüştürdü. İlk yönlendiriciler, BBN şirketinin yaptığı buzdolabı boyutundaki IMP'lerdi. 29 Ekim 1969'da UCLA'da Charley Kline, Stanford Araştırma Enstitüsü'nde (SRI) Bill Duvall'ın başında durduğu bilgisayara bağlanmayı denedi: 'LOGIN' yazacaktı, iki harften sonra karşı taraf çöktü. Yaklaşık bir saat sonra yeniden denediler ve bu kez oldu. Aralık 1969'da ARPANET'in dört düğümü vardı: UCLA, SRI, Santa Barbara ve Utah.",
    "Birkaç yıl içinde başka ağlar da doğdu: radyo ağları, uydu ağları, yerel ağlar. Sorun, hepsinin farklı dil konuşmasıydı. Mayıs 1974'te Vint Cerf ve Bob Kahn, 'Paket Ağlarının Birbiriyle Haberleşmesi İçin Bir Protokol' başlıklı makaleyle çözümü yazdı: her ağ kendi iç işini bildiği gibi yapsın, ama aralarına giren bir <strong>geçit</strong> ortak bir zarf biçimini anlasın. Zamanla bu tasarım ikiye ayrıldı: zarf IP, zarfların kaybolmasını uçlarda telafi eden kurallar bütünü TCP oldu. 1 Ocak 1983'te ARPANET eski protokolü NCP'yi kapatıp TCP/IP'ye geçti; mühendisler o güne 'bayrak günü' der. Aynı yılın sonunda Paul Mockapetris, o güne dek tek bir dosyada elle tutulan ve bütün bilgisayarlara kopyalanan isim listesinin (HOSTS.TXT) yerine dağıtık bir sistem önerdi: <strong>DNS</strong>. Uluslararası Standartlar Örgütü 1984'te yedi katmanlı OSI modelini yayımladı; yıllar süren 'protokol savaşlarında' OSI kâğıt üzerinde daha düzenliydi ama TCP/IP çalışan kod ve açık belgelerle kazandı. Bugün OSI bir sınıflandırma dili olarak, TCP/IP ise kabloların içinde yaşıyor.",
    "Mart 1989'da CERN'de Tim Berners-Lee, bu ağın üstüne bir uygulama önerdi: birbirine bağlı belgeler. İlk web sitesi 1991'de dış dünyaya açıldı. Ağ büyüdükçe adresler tükenmeye başladı; 1993'te sınıf tabanlı adresleme bırakıldı ve sayfadaki hesaplayıcının kullandığı <strong>CIDR</strong> düzeni geldi. Türkiye de aynı yıl bağlandı: kayıtlara göre 12 Nisan 1993'te ODTÜ'den, Ankara ile Washington arasında saniyede 64 kilobitlik kiralık bir hat açıldı; bu hız 3 megabaytlık tek bir fotoğrafı altı dakikada taşır. 3 Şubat 2011'de IANA elindeki son IPv4 bloklarını dağıttı. Ağın felsefesi ise ilk günden değişmedi: ortası yalın, uçları akıllıdır. Yönlendiriciler yalnızca başlığa bakıp paketi ileri atar; hata düzeltme, sıralama ve şifreleme iki uçtaki bilgisayarlara kalır. Jon Postel'in 1980'de TCP belgesine yazdığı ilke hâlâ anılır: gönderirken tutucu, alırken hoşgörülü ol."
  ],
  "core": [
    {
      "heading": "Yol boyunca hangi bilgi gerekli?",
      "body": "KA ile M aynı alıcıya gidiyor. Bir yönlendirici, paketin <strong>hedef adresine</strong> bakarak onu sıradaki durağa gönderir. Farklı yollardaki beklemeler değişebilir. Bu yüzden son gönderilen parça ilk varan olabilir.",
      "formula": "d<sub>uçtan uca</sub> = Σ d<sub>bağlantı</sub> + R · d<sub>işlem</sub>;  TTL<sub>varış</sub> = TTL<sub>çıkış</sub> − R",
      "formulaNote": "R, yoldaki yönlendirici sayısıdır (bağlantı sayısı − 1); uç bilgisayarlar TTL'i azaltmaz. Varsayılan ağda 1 + 4 + 7 + 2 + 5 + 1 = 20 ms bağlantı gecikmesine 5 × 0,5 ms eklenir: 22,5 ms; 64 ile çıkan paket 59 ile varır. Modelde kuyrukta bekleme yoktur. Linux ve macOS paketleri TTL = 64 ile, Windows 128 ile yola çıkarır.",
      "more": "Yol maliyeti ve paketin yaşam sayacı",
      "further": [
        "Eski telefon ağı iki kişi için bir hattı baştan sona ayırırdı; internet öyle yapmaz. Veri çoğunlukla 1.500 baytı aşmayan parçalara bölünür ve her parçanın önüne bir <strong>başlık</strong> eklenir: kaynak adresi, hedef adresi, uzunluk, bir de yaşam sayacı. Her <strong>yönlendirici</strong> paketi alır, hedef adrese bakar, tablosunda 'bu adres için sıradaki komşu kim' sorusunun cevabını bulur ve paketi ona verir. Paket yolun tamamını yanında taşımaz; her durakta yalnızca bir sonraki adım seçilir. Sayfanın ilk sekmesindeki öğretim ağında altı yönlendirici ve on bir bağlantı var. Her yönlendirici ağın haritasını bilir (buna <strong>bağlantı durumu</strong> yöntemi denir) ve hedefe en ucuz yolu Dijkstra algoritmasıyla kendi başına hesaplar; maliyet olarak ister toplam gecikmeyi, ister atlama sayısını seçersin. Yaşam sayacı <strong>TTL</strong> her yönlendiricide bir azalır; sıfıra inen paket atılır. Böylece yanlış kurulmuş bir tablo paketleri sonsuza dek döndüremez. Traceroute programı bu kuralı bir ölçme aracına çevirir: TTL'i 1, 2, 3 diye artırarak sonda paketleri gönderir, her seferinde paketi atan yönlendirici 'süre aşıldı' iletisiyle adresini bildirir. Sayfadaki traceroute tablosu tam olarak bunu yapar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kartın yeri nerede yazıyor?",
      "body": "Kartın üzerinde 2 yazınca LE’yi ikinci yuvaya koydun. TCP’de konumun birimi <strong>bayt</strong>tır. Bu örnekte her harf bir bayt. Saymaya 1’den başlarsan KA 1’de, LE 3’te, M 5’te başlar. Gerçek bağlantıda başlangıç numarası değişebilir.",
      "formula": "Çerçeve baytı = L + n · H + dolgu;  H = 20 (TCP) + 20 (IPv4) + 14 + 4 (Ethernet) = 58 bayt;  n = ⌈L / MSS⌉,  MSS = MTU − 40 (IPv4)",
      "formulaNote": "L uygulama verisi, n segment sayısı. MTU 1.500 baytken MSS 1.460 bayttır. 1.000 baytlık veri 1.058 baytlık tek çerçeve olur (ek yük %5,5); 1 baytlık veri, Ethernet'in en az 46 baytlık yük kuralı yüzünden 5 bayt dolguyla 64 baytlık çerçeveye biner (ek yük %98,4). Başlıklar seçeneksiz sayılır. IPv6'da IP başlığı 40 bayttır: H 78 bayta çıkar, MSS = MTU − 60 = 1.440 bayta iner. Sayfa ayrıca kablodaki gerçek bedeli de yazar: her çerçeveye 8 baytlık önsöz ve 12 baytlık boşluk eklenir.",
      "more": "Sarmalama, başlıklar ve taşınabilen veri",
      "further": [
        "Tarayıcının yazdığı HTTP isteği doğrudan kabloya gitmez; aşağı inerken her katman kendi zarfını ekler. Taşıma katmanı (TCP) port numaralarını ve sıra numarasını yazar, ağ katmanı (IP) dünya çapında geçerli adresleri ekler, veri bağı katmanı (Ethernet ya da Wi-Fi) yalnızca yerel ağda anlamlı donanım adreslerini koyar ve en sonda her şey bit olup fibere ya da havaya çıkar. Alıcı tarafta zarflar ters sırayla açılır. Bu düzenin gücü <strong>bağımsızlıktır</strong>: Wi-Fi'den fibere geçtiğinde yalnızca en dış zarf değişir, TCP ve HTTP bunu fark etmez. Aynı sayede HTTP de alttakilere dokunmadan yenilenebildi: HTTP/1.1 (1997) ve HTTP/2 (2015) TCP üstünde çalışır, HTTP/3 (2022) ise UDP üstüne kurulu QUIC'i kullanır. Zarfların bir bedeli vardır ve sayfadaki <strong>Sarmalama</strong> bölümü bu bedeli bayt bayt sayar: bir segmentin taşıyabileceği en çok veri, <strong>MSS</strong>, bağlantının en büyük paket boyundan (MTU) IP ve TCP başlıkları çıkınca kalandır; daha uzun veriyi TCP birden çok segmente böler. Yedi katmanlı OSI modelinin oturum ve sunum basamakları TCP/IP'de ayrı birer katman olarak yaşamaz; mühendisler çoğu zaman dört ya da beş katmandan söz eder."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Boşluk varsa neyi bekliyoruz?",
      "body": "KA ile M ulaşmışken ilk eksik bayt 3’tür. Alıcı M’yi saklayabilir ve gönderene sırada hangi baytı beklediğini bildirebilir. Eksik veri yeniden gönderilirse aynı yere yerleşir. Aynı baytı iki kez almak metne bir harf eklemez.",
      "formula": "Gönderim / paket = 1/s (dur ve bekle, seçici yineleme);  1 + min(W, TO) · p/(1 − p) (N geri git, q = 0)",
      "formulaNote": "s = (1 − p)(1 − q): segmentin ve onayının kaybolmama olasılığı; TO = 1 + r + g dilim. p = 0,10, q = 0, r = 4, g = 0 için 1/0,9 = 1,111 ve 1 + 5 · 0,1/0,9 = 1,556. Verim η, teslim edilen paketin geçen dilime oranıdır: dur ve bekle'de 1/[(1 + r) + (1/s − 1) · TO], N geri git'te (W ≥ 1 + r iken) 1/[1 + TO · p/(1 − p)].",
      "more": "Onay, pencere ve yeniden gönderim",
      "further": [
        "IP paketleri kaybedebilir, geciktirebilir, sırasını karıştırabilir; güvenilirliği iki uç kendi arasında kurar. Veriye <strong>sıra numarası</strong> verilir; alıcı aldığını <strong>onayla</strong> (ACK) bildirir; onayı süresinde gelmeyen parça yeniden yollanır. Adı ARQ'dur; üç klasik biçimi ikinci sekmede yan yana durur. <strong>Dur ve bekle</strong> her segmentten sonra onayı bekler; kayıp olmasa bile zamanın çoğu beklemekle geçer. <strong>N geri git</strong> onay beklemeden W segmentlik bir pencereyi doldurur; ama alıcı sırasız geleni attığı için tek kayıp, arkasından gidenlerin hepsini yeniden yollatır. <strong>Seçici yineleme</strong> alıcıda arabellek tutar ve yalnızca kaybolanı yeniden gönderir. Kuram kısa bir olasılık hesabı: denemenin başarı olasılığı s ise deneme sayısı geometrik dağılır, beklenen değeri 1/s'dir. Gidiş-dönüş süresi r dilimse dur ve bekle'de başarılı deneme 1 + r, başarısız deneme TO dilim tutar. N geri git'te paket başına beklenen kayıp p/(1 − p)'dir ve her biri TO dilime mal olur. Model yalındır: zaman dilimli, r sabit, kayıplar bağımsız. Gerçek TCP ikisinin arasında durur: onayları birikimlidir, ama alıcı sırasız geleni saklar, SACK seçeneğiyle eksikleri bildirir; gönderici çoğu kaybı zaman aşımını beklemeden, üç yinelenen onaydan anlar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı adrese giden yollar",
      "body": "Bir binaya mektup yollarken önce sokağı, sonra kapı numarasını okursun. IP adresinin başındaki ortak bitler de adresleri gruplar. <strong>Önek</strong> uzadıkça aynı gruba sığan adres sayısı azalır. Atölyedeki /24 ile /26 örneklerini karşılaştır.",
      "formula": "Kullanılabilir adres = 2<sup>32 − n</sup> − 2  (n ≤ 30);  Ağ = Adres AND Maske",
      "formulaNote": "n önek uzunluğu. /31 ve /32 istisnadır: iki yönlendirici arasındaki hatlarda /31'in iki adresi de kullanılabilir (2000'de eklenen kural), /32 tek bir cihazı gösterir. Sayfa ikisini de böyle hesaplar. h cihazlık bir alt ağ için 2<sup>b</sup> ≥ h + 2 koşulunu sağlayan en küçük b seçilir; önek 32 − b olur.",
      "more": "IPv4 önekleri ve alt ağ hesabı",
      "further": [
        "Bir IPv4 adresi 32 bittir; noktalarla ayrılmış dört sayı yalnızca insan okusun diyedir. '/24' eki, soldaki 24 bitin <strong>ağ kısmı</strong>, kalan 8 bitin cihaz kısmı olduğunu söyler. Aynı ağdaki cihazlar birbirine yönlendirici olmadan ulaşır; farklı ağdakiler için paket varsayılan geçide verilir. Ağ adresi, adresle maskenin bit bit VE'lenmesidir. Cihaz bitlerinin hepsi sıfır olan adres ağın adı, hepsi bir olan adres <strong>yayın</strong> adresidir; ikisi de cihazlara verilmez, bu yüzden kullanılabilir adres sayısı toplamdan iki eksiktir. Öneke eklenen her bit ağ sayısını ikiye katlar, ağ başına adresi yarıya indirir: /24'te 254 cihaz, /26'da 62, /30'da yalnızca 2. Eski A, B, C sınıfları ağın boyunu adresin ilk bitlerine bağlıyordu; bu düzen 1993'te bırakıldı ve bugün boyu yalnızca önek uzunluğu belirler. Böylece bir blok, ihtiyaca göre farklı boylarda alt ağlara bölünebilir (sayfadaki VLSM bölümü). Omurgadaki yönlendiriciler tek tek adresleri değil, bu önekleri bilir; birden çok önek uyuyorsa <strong>en uzun önek</strong> kuralı paketi en özel rotaya gönderir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Alıcının adresini nasıl bulursun?",
      "body": "Arkadaşın sana sayfanın adını verdi. Tarayıcı bağlanmadan önce DNS yardımıyla bu ada karşılık gelen bir adres bulabilir. Yanıt hâlâ geçerliyse kayıtlı kopya kullanılabilir. Aynı adı ikinci kez sorduğunda kaç adımın atlandığına bak.",
      "formula": "Soğuk çözümleme: kök → TLD → yetkili = 3 sorgu (+ her takma ad için yeni sorgular);  önbellekte varsa: 0",
      "formulaNote": "Kayıtların da bir 'TTL'i vardır ama bu, paketlerdeki yaşam sayacı değil, kaydın önbellekte kalma süresidir (saniye). Sayfadaki öğretim değerleri: A kaydı 300 s, CNAME 600 s, TLD'nin verdiği yönlendirme 3.600 s, kökün verdiği yönlendirme 86.400 s, olumsuz yanıt 60 s.",
      "more": "DNS kayıtları ve önbellek süreleri",
      "further": [
        "Yönlendiriciler isim bilmez, sayı bilir. 'tr.wikipedia.org' yazdığında bilgisayarın önce yakınındaki bir <strong>özyinelemeli çözümleyiciye</strong> (çoğunlukla internet sağlayıcının ya da 1.1.1.1 gibi açık bir sunucunun) sorar. Çözümleyici cevabı bilmiyorsa yukarıdan aşağıya iner (sayfadaki adıyla <strong>yinelemeli çözümleme</strong>): önce <strong>kök</strong> sunuculara ('org'u kim yönetiyor?'), sonra üst düzey alan (TLD) sunucusuna ('wikipedia.org'u kim yönetiyor?'), en sonda alan adının <strong>yetkili</strong> sunucusuna ('tr.wikipedia.org'un adresi ne?'). Kök ve TLD sunucuları adresi vermez, yalnızca 'şuna sor' der; bu yanıta <strong>yönlendirme</strong> denir. Her yanıt, kayıt sahibinin belirlediği süre boyunca önbellekte tutulur; aynı soru yeniden gelirse yol hiç yürünmez. Kök sunucular harflerle anılır, a'dan m'ye on üç tane; ama her harfin adresini dünyaya dağılmış çok sayıda makine paylaşır (anycast) ve soru çoğunlukla en yakındakine ulaşır. Sayfanın dördüncü sekmesi bu düzenin küçük bir modelidir: bir kök, dört TLD ve dört yetkili sunucu. Gerçek sorgu gönderilmez; adlar, örnekler için ayrılmış example ailesindendir. Önbellek ise gerçekteki gibi çalışır: yönlendirmeleri, yanıtları, takma adları (CNAME) ve 'böyle bir ad yok' yanıtını sürelerince saklar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "KARTAL’da gördüğün boşluğu düşün. Bir parçanın geç gelmesini ilk sekmede, kaybolan parçanın yeniden yollanmasını ikinci sekmede incele. Son iki sekmede adresi ve adı izle. Bütün yollar ve sorgular bu sayfadaki öğretim modelinde çalışır.",
    "experiments": [
      {
        "title": "Kopan bağlantı, biten ömür",
        "predict": "R3 ile R5 arasındaki bağlantı kapanınca bir durak eksiliyor. Gecikmelerin toplamı da azalır mı? Hangi iki sayıyı karşılaştırırsın?",
        "do": "<strong>01 · Paketin yolculuğu</strong> sekmesinde <strong>Ağı sıfırla</strong>, sonra <strong>Paketi gönder</strong> düğmesine (ya da Boşluk tuşuna) bas; altı kartı ve traceroute tablosunu oku. <strong>R3–R5 kopsun</strong> düğmesine bas ve kartları yeniden oku. Ardından <strong>Ağı sıfırla</strong> ve <strong>TTL = 3</strong>.",
        "observe": "Başta yol K → R1 → R3 → R5 → R4 → R6 → H: ölçülen 22,5 ms, formül 22,5 ms, fark 0,0 ms; varıştaki TTL 59, yol uzunluğu “6 bağlantı · 5 yönlendirici”, RTT 45,0 ms. Traceroute'un RTT sütunu 2,5 · 11,5 · 26,5 · 31,5 · 42,5 · 45,0 ms diye büyür. Bağlantı kopunca yol K → R1 → R2 → R4 → R6 → H olur: 24,0 ms, TTL 60, “5 bağlantı · 4 yönlendirici”. TTL = 3 ile ölçülen kartı “Varmadı · TTL bitti”, TTL kartı “0 · R5 attı” der; durum satırı paketin 13,0 ms sonra atıldığını ve TTL'in en az 6 olması gerektiğini yazar.",
        "explain": "İlk yolda bağlantılar 1 + 4 + 7 + 2 + 5 + 1 = 20 ms, beş yönlendirici 5 × 0,5 = 2,5 ms tutar. Yedek yolda 1 + 6 + 9 + 5 + 1 = 22 ms ve 4 × 0,5 = 2 ms: daha az durak, daha uzun süre. TTL'i R1 2'ye, R3 1'e, R5 0'a indirir; paket R5'e 1 + 0,5 + 4 + 0,5 + 7 = 13,0 ms'de varır ve atılır. Yolda beş yönlendirici olduğundan TTL en az 6 olmalıdır. Traceroute'un ilk satırı: gidiş 1 ms, dönüş 1 ms, R1'in işlemi 0,5 ms. Modelde kopmayı herkes aynı anda öğrenir ve kuyruk yoktur; gerçek ağda yeni yolların yayılması zaman alır."
      },
      {
        "title": "Aynı kanal, üç protokol",
        "predict": "KARTAL’ın yalnız T kartı kayboldu. Alıcı AL’yi saklarsa hangi parçayı yeniden göndermeye gerek kalmaz? Üç yöntemin hangisinde bu avantajı görmeyi bekliyorsun?",
        "do": "<strong>02 · Güvenilir aktarım</strong> sekmesinde <strong>Aktarımı sıfırla</strong> (N geri git, W = 8, r = 4 dilim, p = 0,10, tohum 2026). Üç protokolün tablosunu oku. <strong>Ağır kayıp: p = 0,30</strong> düğmesine bas. Son olarak <strong>Kayıpsız kanal</strong> düğmesine bas ve <strong>Protokol</strong> menüsünden Dur ve bekle'yi seç.",
        "observe": "p = 0,10: Dur ve bekle paket başına 1,118 gönderim (kuram 1,111), verim %17,9 (kuram %18,0). N geri git 1,587 gönderim (1,556), verim %62,9 (%64,3). Seçici yineleme 1,118 gönderim (1,111), verim %83,3 (kuram hücresi “≤ %90,0”). p = 0,30: N geri git 3,153 gönderim (3,143), verim %31,7 (%31,8); Seçici yineleme 1,437 gönderim, verim %59,5. Kayıpsız kanalda Dur ve bekle'nin verimi %20,0'da kalır, N geri git %99,8'e çıkar.",
        "explain": "Dur ve bekle ile seçici yineleme yalnızca kaybolanı yineler: 1/(1 − p) = 1,111. N geri git'te her kayıp TO = 1 + r = 5 dilime mal olur, çünkü arkasındaki dört segment de yinelenir: 1 + 5 · 0,1/0,9 = 1,556; p = 0,30'da 3,143. Dur ve bekle'de her segment 5 dilim tutar; verim en çok 1/5 olur. Seçici yinelemenin kuramı üst sınırdır: penceredeki ilk segment kaybolunca gönderici bekler. Kayıpsız kanaldaki %99,8, son onayları bekleyen dört dilimdir. Yüzde bir iki sapma hata değil, örneklemin saçılmasıdır: <strong>Aktarımı sıfırla</strong>, sonra <strong>Yeni tohum</strong> (2027); N geri git 1,542 gönderime ve %64,6 verime geçer."
      },
      {
        "title": "Önek uzadıkça ağ daralır",
        "predict": "192.0.2.77 ve 192.0.2.130 adreslerinin ilk üç sayısı aynı. /24 yerine /26 seçtiğinde hangi adres ötekiyle aynı grubun dışında kalır?",
        "do": "<strong>03 · Adresler ve alt ağlar</strong> sekmesinde <strong>Adresleri sıfırla</strong>. Kartları ve renkli ikili gösterimi oku. <strong>Önek uzunluğu</strong> kaydırıcısını 24'e çek, sonra <strong>/31 dene</strong> ve <strong>/32 dene</strong> düğmelerine bas. Aşağıdaki VLSM bölümünde <strong>Alt ağ başına cihaz sayıları</strong> kutusunda 100, 50, 20, 2 yazdığını gör ve tabloyu oku.",
        "observe": "/26: ağ 192.0.2.64/26, yayın 192.0.2.127, maske 255.255.255.192, cihaz aralığı 192.0.2.65 – 192.0.2.126, “62 / 64”; ikinci adres kartı “Hayır · 192.0.2.128/26”. /24'te aynı kart “Evet · aynı ağ”, adres kartı “254 / 256” olur. /31: “2 / 2”, yayın kartı “Yok · /31 bağlantısı”, aralık 192.0.2.76 – 192.0.2.77. /32: “1 / 1”. VLSM tablosu sırayla 192.0.2.0/25, 192.0.2.128/26, 192.0.2.192/27 ve 192.0.2.224/30 verir; 228 adres dağıtılmış, 28 adres boş kalmıştır.",
        "explain": "77 = 01001101; /26 son sekizlinin ilk iki bitini ağa verir, '01' ile başlayan adresler 64–127 bloğundadır. 130 = 10000010 ise '10' ile başlar: komşu blok, 128–191. /31'de ağ ve yayın adresi ayırmak iki adresi de tüketirdi; noktadan noktaya hatlarda ikisi de cihaza verilir. VLSM'de her isteğe, iki özel adresle birlikte sığdığı en küçük ikinin kuvveti düşer: 100 + 2 → 128, 50 + 2 → 64, 20 + 2 → 32, 2 + 2 → 4; toplam 228. 172 cihaz için harcanan fazladan 56 adres bu yuvarlamanın bedelidir. Hiçbir adımda 'C sınıfı' demedik: sınıflar 1993'te bırakıldı, boyu yalnızca önek belirler."
      },
      {
        "title": "Önbellek ısınınca kaç soru kalır?",
        "predict": "Modelde www.example.com adres kaydı beş dakika, takma ad on dakika geçerli. Aynı soruyu hemen ve beş dakika sonra sorduğunda hangi kayıt yeniden aranır?",
        "do": "<strong>04 · Adlar: DNS</strong> sekmesinde <strong>DNS'i sıfırla</strong>; bu düğme www.example.com A sorusunu bir kez boş önbellekle çözer. Kartları ve adım tablosunu oku. Sonra sırayla: <strong>Çöz</strong>; <strong>+ 5 dk</strong> ve <strong>Çöz</strong>; <strong>+ 1 sa</strong> ve <strong>Çöz</strong>; <strong>+ 1 gün</strong> ve <strong>Çöz</strong>. Her seferinde sorgu kartını, süreyi ve önbellek tablosundaki kalan TTL'leri izle.",
        "observe": "Sıfırlamadan sonra: 4 sorgu, 110 ms; zincir www.example.com → example.com → A 192.0.2.10. Hemen yeniden: 0 sorgu, kazanç kartı “4 sorgu · 110 ms”. Beş dakika sonra: 1 sorgu, 20 ms. Bir saat daha sonra: 3 sorgu, 80 ms. Bir gün daha sonra: yeniden 4 sorgu, 110 ms. Toplam kartı “12 / 20 sorgu” gösterir: önbellek beş çözümlemede yirmi sorgunun sekizini gereksiz kıldı.",
        "explain": "Soğuk yol kök (30 ms), com TLD (40 ms) ve yetkili sunucudur (20 ms); www bir takma ad çıktığı için asıl ad aynı sunucuya bir kez daha sorulur: 30 + 40 + 20 + 20 = 110 ms. 300 saniye sonra yalnızca A kaydının süresi dolmuştur; tek soru doğrudan yetkili sunucuya gider. t = 3.900 s'de takma ad ve example.com yönlendirmesi de silinmiştir, ama kökün verdiği com yönlendirmesi bir gün yaşar: kök atlanır, 40 + 20 + 20 = 80 ms. Bir gün sonra hiçbir şey kalmaz. Modelde her bölgenin tek sunucusu vardır ve hep yanıt verir. <strong>Olmayan ad</strong> düğmesini de dene: 'yok' yanıtı bile 60 saniye saklanır."
      }
    ]
  },
  "wow": [
    {
      "title": "İlk mesaj iki harfti",
      "body": "29 Ekim 1969'da UCLA'dan SRI'a gönderilmek istenen 'LOGIN' kelimesinin yalnızca 'LO' kısmı ulaştı; alıcı bilgisayar çöktü ve tam bağlantı ancak bir saat kadar sonra kurulabildi. Ağın ilk yönlendiricileri (IMP) buzdolabı boyutundaydı, aralarındaki hatlar saniyede 50 kilobit taşıyordu. Aralık 1969'da ağın dört düğümü vardı; bugün bağlı cihazlar milyarlarla sayılıyor."
    },
    {
      "title": "Adres stoku 2011'de tükendi",
      "body": "IPv4'te 2³² = 4.294.967.296 adres vardır. 3 Şubat 2011'de IANA elindeki son beş büyük bloğu (/8) bölgesel kayıt kuruluşlarına dağıttı; merkezî stok bitti. Ardılı IPv6 128 bit kullanır: 2¹²⁸ ≈ 3,4 × 10³⁸ adres. Bunu Dünya'nın yüzeyine (5,1 × 10¹⁴ m²) bölersen metrekare başına yaklaşık 6,7 × 10²³ adres düşer; bir mol maddedeki tanecik sayısıyla (6,02 × 10²³) aynı mertebede. IPv4 yine de yaşıyor: NAT sayesinde bir evin bütün cihazları tek bir genel adresi paylaşıyor."
    },
    {
      "title": "Işıktan hızlı veri yok",
      "body": "Kıtalar arası trafiğin çok büyük bölümü okyanus tabanındaki fiber kablolardan geçer ve camın içinde ışık boşluktakinden yavaştır: saniyede yaklaşık 200.000 km. İstanbul–San Francisco arası büyük daire boyunca 10.800 km'dir; tek yön en az 54 ms, gidiş-dönüş en az 108 ms. Kablolar düz çizgi izlemediği için ölçülen süre bunun üstünde kalır. Bant genişliğini artırmak bu sınırı kıpırdatmaz; borsalarda işlem yapan şirketlerin sunucularını borsanın veri merkezine taşımasının nedeni budur."
    }
  ],
  "worked": {
    "title": "AL geldi, T nerede?",
    "prompt": "KARTAL sözcüğünde KAR ilk üç yeri, T dördüncü yeri, AL son iki yeri tutuyor. Önce AL, sonra KAR geldi. Uygulama o anda ne okuyabilir? T gelince kaç harf daha açılır?",
    "steps": [
      "Altı kutu çiz. AL’yi 5 ve 6 numaralı kutulara yaz. 1 numara boş. Baştan okuyabildiğin tek bir harf bile yok.",
      "KAR’ı 1, 2 ve 3 numaralı kutulara yaz. Okumaya başla. Dördüncü kutuda durman gerekir. Şimdi beş harfin var, üçünü verebilirsin.",
      "Dördüncü kutuya T yaz. Beşinci ve altıncı kutular zaten doluydu. T’den başlayarak TAL’ı tek seferde oku."
    ],
    "result": "Son kart yalnızca bir harf taşıdı ve üç harfin daha okunmasını sağladı. Aynı AL kartı bir daha gelirse iki kutuyu yeniden kullanır, sözcüğü uzatmaz."
  },
  "misconceptions": [
    {
      "myth": "İnternet ile Web aynı şeydir.",
      "truth": "İnternet 1969'da doğan paket ağının devamıdır; Web ise 1989'da önerilen, onun üstünde çalışan bir uygulamadır. Ağ üzerinden e-posta 1971'de gönderilmeye başlandı; Web'den yaklaşık yirmi yıl yaşlıdır. Oyun sunucuları, görüntülü aramalar ve bu sayfada modellenen DNS sorguları Web'in parçası değildir ama hepsi internettir."
    },
    {
      "myth": "Veri tek bir kablodan, tek bir yoldan hedefe gider.",
      "truth": "Veri paketlere bölünür ve her paket yönlendirme tablolarının o andaki kararına göre gider; bir hat koparsa ya da tablo değişirse aynı dosyanın iki paketi farklı yollardan dolaşabilir. Sırayı ve eksikleri alıcıdaki TCP toparlar. Sayfada <strong>R3–R5 kopsun</strong> düğmesine bastığında bunu görürsün: sıradaki paket R2 ve R4 üzerinden giden yedek yola geçer."
    },
    {
      "myth": "En az duraktan geçen yol en hızlı yoldur.",
      "truth": "Atlama sayısı ile gecikme farklı ölçütlerdir. Sayfanın varsayılan ağında <strong>Yol ölçütü</strong> menüsünden 'En az atlama'yı seçersen paket 5 bağlantılı yoldan 24,0 ms'de gider; 'En az toplam gecikme' ise 6 bağlantılı yolu seçer ve 22,5 ms'de varır. Yönlendirme protokolleri bu yüzden bağlantılara maliyet atar; hangi yolun 'en kısa' olduğu maliyetin tanımına bağlıdır."
    },
    {
      "myth": "IP adresi, cihazın değişmez kimliğidir.",
      "truth": "Adres çoğunlukla DHCP ile geçici verilir ve ağ değiştirince değişir; evdeki telefon, bilgisayar ve televizyon dış dünyaya tek bir genel adresle çıkar (NAT). Donanıma işlenen kimlik MAC adresidir; o da yalnızca yerel ağda görünür ve güncel telefonlar her Wi-Fi ağı için rastgele bir MAC adresi kullanabilir."
    }
  ],
  "glossary": [
    {
      "term": "Paket",
      "definition": "Verinin, başına kaynak ve hedef adresleri eklenmiş, tek başına yolculuk eden parçası; Ethernet'te en çok 1.500 bayt."
    },
    {
      "term": "Yönlendirici (router)",
      "definition": "Paketi alıp hedef adresine göre tablosundan sıradaki komşuyu seçen ve paketi ona ileten cihaz."
    },
    {
      "term": "TTL",
      "definition": "Paket başlığındaki yaşam sayacı; her yönlendiricide bir azalır, sıfırda paket atılır ve kaynağa 'süre aşıldı' iletisi döner."
    },
    {
      "term": "MSS",
      "definition": "Bir TCP segmentinin taşıyabileceği en çok veri; bağlantının en büyük paket boyundan (MTU) IP ve TCP başlıkları çıkarılarak bulunur."
    },
    {
      "term": "ARQ",
      "definition": "Onayı zamanında gelmeyen veriyi yeniden göndererek kayıplı bir kanalda güvenilir aktarım sağlayan yöntemlerin ortak adı."
    },
    {
      "term": "Tıkanıklık penceresi (cwnd)",
      "definition": "Göndericinin, onayı gelmeden yolda tutmasına izin verdiği segment sayısı; kayıp yokken büyütülür, kayıp görülünce küçültülür."
    },
    {
      "term": "CIDR öneki",
      "definition": "Adresin kaç bitinin ağ kısmı olduğunu söyleyen /n gösterimi; kalan 32 − n bit cihazlara ayrılır."
    },
    {
      "term": "DNS",
      "definition": "Alan adlarını IP adreslerine çeviren, kök → TLD → yetkili sunucu hiyerarşisiyle çalışan dağıtık sistem."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede ağ bir dizi protokol adıdır; 'Bilgisayar Ağları' dersinde her biri bir <strong>algoritma ve bir matematik problemi</strong> olur. İlk hesap gecikmedir: L bitlik bir paketi R bit/s'lik hattan itmek L/R, d kilometrelik hattı s hızıyla geçmek d/s sürer; 1.500 baytlık paket 10 Mbit/s'lik hatta 12.000 bit / 10⁷ bit/s = 1,2 ms'de çıkar; camın içinde saniyede 200.000 km yol alan ışık 5.570 km'lik bir okyanus kablosunu 28 ms'de aşar. Üçüncü terim yönlendiricideki bekleyiştir ve kuyruk teorisinin konusudur: saniyede ortalama λ paketin geldiği, μ paketin işlendiği en yalın modelde (M/M/1) ortalama kalış süresi 1/(μ − λ)'dır; yük kapasiteye yaklaştıkça gecikme sınırsız büyür. Kleinrock'un 1960'lardaki tezi bu sorunun peşindeydi. TCP'nin 'ne hızda göndereyim' sorusunu 1988'de Van Jacobson'ın tıkanıklık denetimi cevapladı: kayıp yoksa pencereyi birer birer artır, kayıp görünce yarıya indir. Bu, kontrol teorisindeki bir geri besleme döngüsüdür; sayfanın ikinci sekmesindeki testere dişi onun en yalın hâlidir.",
      "Yönlendirme tabloları çizge algoritmalarıyla dolar: OSPF her yönlendiricide Dijkstra'yı çalıştırır (sayfanın ilk sekmesindeki öğretim ağı bunun küçük bir modelidir); ağların ağını birbirine bağlayan BGP ise komşuların ilan ettiği yolları, ticari anlaşmaları da gözeterek karşılaştıran bir yol-vektör yöntemidir. İkinci köprü güvenliktir: HTTPS, HTTP ile TCP arasına TLS zarfını koyar; 2018'de standartlaşan TLS 1.3 bağlantıyı tek gidiş-dönüşte kurar ve anahtar değişimi asal sayıların ya da eliptik eğrilerin aritmetiğine dayanır. Üçüncüsü dağıtık sistemlerdir: DNS önbelleği, anycast ve videoyu en yakın sunucudan getiren içerik dağıtım ağları aynı soruya cevap arar: dünyanın her yerinden gelen istekler tutarlı ve hızlı nasıl karşılanır? En altta ise bilgi kuramı durur: Shannon'ın C = B log<sub>2</sub>(1 + S/N) bağıntısı, B hertz genişliğindeki gürültülü bir kanaldan saniyede en çok kaç bit geçebileceğini söyler."
    ],
    "topics": [
      "Gecikme bileşenleri ve kuyruk teorisi (M/M/1)",
      "Tıkanıklık denetimi ve geri besleme",
      "En kısa yol algoritmaları: Dijkstra, Bellman–Ford",
      "TLS ve açık anahtarlı kriptografi",
      "Dağıtık sistemler ve önbellekleme",
      "Bilgi kuramı: Shannon kapasitesi"
    ]
  },
  "quiz": [
    {
      "question": "BALIK için BA ilk iki, L üçüncü, IK son iki yeri tutuyor. IK ve BA ulaştı. Şimdi hangi bölüm baştan kesintisiz okunur?",
      "options": [
        "IK",
        "BA",
        "BAIK",
        "BALIK"
      ],
      "answer": 1,
      "explanation": "İlk iki konum dolu, üçüncü konum boş. IK son iki kutuda bekler. L gelince üç harf daha teslim edilebilir."
    },
    {
      "question": "Dört baytlık bir iletinin ilk iki baytı 1 ve 2 numaralı yerlere yazıldı. Aynı iki bayt aynı numaralarla tekrar geldi. İlk boş yer hangisi?",
      "options": [
        "1. yer",
        "2. yer",
        "3. yer",
        "Boş yer kalmadı"
      ],
      "answer": 2,
      "explanation": "Kopyalar aynı konumları gösterir. İki varıştan sonra da yalnız iki farklı bayt tamamlanmıştır."
    },
    {
      "question": "Öğretim ağındaki iki yol aynı hedefe gidiyor. X yolunda iki bağlantının gecikmeleri 8 ve 9 ms, Y yolundaki üç bağlantının her biri 4 ms. Yalnız bağlantı süreleriyle hangi yol önce varır?",
      "options": [
        "Y yolu 5 ms önce",
        "X yolu 1 ms önce",
        "Yolu seçmek için sözcük gerekir",
        "İkisi aynı anda"
      ],
      "answer": 0,
      "explanation": "X için 8 + 9 = 17 ms, Y için 4 + 4 + 4 = 12 ms. Bir durak fazla olsa bile toplam süre beş milisaniye daha kısa."
    }
  ],
  "next": [
    {
      "href": "siber-guvenlik.html",
      "title": "Siber Güvenlik Laboratuvarı: Şifre, Özet ve Anahtar",
      "why": "Paket açık bir zarftır. Oyuncak boyutta Diffie–Hellman, iki ucun herkesin dinlediği bir hatta ortak anahtarı nasıl kurduğunu; SHA-256 ve HMAC de iletinin yolda değişmediğinin nasıl kanıtlandığını gösterir."
    },
    {
      "href": "yol-bulma-algoritmalari.html",
      "title": "Yol Bulma: Az Adım mı, Az Maliyet mi?",
      "why": "Aynı ağırlıklı ızgarada BFS, Dijkstra ve A* çalışır; bu sayfadaki 'en az atlama mı, en az gecikme mi' sorusunun algoritma tarafını adım adım izlersin."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Yönlendiriciler ve bağlantılar bir çizgedir: kendi ağını çiz, kenarlara ağırlık ver; Ağaçlar sekmesinde Kruskal ya da Prim ile bütün düğümleri en ucuza bağlayan kapsayan ağacı buldur."
    },
    {
      "href": "asal-rsa.html",
      "title": "Asal Sayılar ve RSA: Elekten Şifreye",
      "why": "Sunucunun kimliğini kanıtlayan sertifikaların altındaki aritmetik: büyük asallar, mod alma ve anahtar üretimi."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Internet protocol suite",
      "url": "https://en.wikipedia.org/wiki/Internet_protocol_suite",
      "note": "TCP/IP katmanları, tarihçesi (Cerf–Kahn 1974, 1 Ocak 1983 geçişi) ve OSI ile karşılaştırma (İngilizce)."
    },
    {
      "title": "Wikipedia · ARPANET",
      "url": "https://en.wikipedia.org/wiki/ARPANET",
      "note": "29 Ekim 1969'daki ilk mesaj, IMP'ler, 50 kbit/s'lik hatlar ve ilk dört düğüm (İngilizce)."
    },
    {
      "title": "MDN · HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
      "note": "Tarayıcının en üst katmanda konuştuğu dil: istek, cevap, başlıklar; 'Evolution of HTTP' rehberi HTTP/0.9'dan HTTP/3'e sürümleri anlatır."
    },
    {
      "title": "Vikipedi · İnternet",
      "url": "https://tr.wikipedia.org/wiki/%C4%B0nternet",
      "note": "Genel tarihçe, Türkiye'nin 12 Nisan 1993'teki ilk bağlantısı ve temel kavramların Türkçe karşılıkları."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Son harf önce gelirse KALEM’i nasıl okursun?",
    "intro": "Bir arkadaşın KA, LE ve M yazan üç kart gönderdi. Son kart eline ulaştığında ötekiler hâlâ yolda. Şimdi önünde iki iş var. Gelen kartı nereye koyacağını ve arkadaşının yazdıklarını nereden başlayarak okuyabileceğini bul.",
    "lens": "KA ulaştığı anda dur. Alıcıdaki üç yuvayı soldan sağa tara. Uygulamanın okuyabildiği son harf hangisi? En hızlı yolu değiştirip aynı ana yeniden bak.",
    "practice": "Gelen harfleri yerine koy",
    "takeaway": "Bir parçanın önce gelmesi, onun önce okunacağı anlamına gelmez. Alıcı ilk boşluğa kadar teslim edebilir. Boşluk kapanınca daha önce gelmiş birkaç parça birden okunabilir. TCP bu sırayı baytların konumuyla izler."
  },
  "moments": {
    "Ortadaki yol": {
      "at": 680,
      "question": "Varış satırında LE önce yazıyor. Teslim edilen metnin başında neden KA var?",
      "description": "LE ikinci yuvada bekledi. KA gelince baştan itibaren dört harf tamamlandı. Uygulama KALE’yi okuyabiliyor, M hâlâ yolda."
    },
    "Alttaki yol": {
      "at": 680,
      "question": "İki kart burada da ulaştı. Teslim satırında M neden görünmüyor?",
      "description": "M son yuvada, KA ilk yuvada. İkinci yuvada LE eksik olduğu için teslim edilen bölüm KA’da bitiyor."
    }
  }
};
