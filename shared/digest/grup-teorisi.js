window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["grup-teorisi"] = {
  "slug": "grup-teorisi",
  "predict": "İki işlem sırasının sonunda 1 numaralı köşe nerede olacak? Öteki üç köşe de birbiriyle eşleşecek mi?",
  "transfer": {
    "prompt": "Çeyrek tur yerine yarım tur kullandığında yalnızca 1’in sonucuna bakmak yeterli mi? Köşeleri sol üstten saat yönünde oku.",
    "answer": "Tam eşleşmeyi doğrulamak için diğer numaraları da denetle. İki sırada da sol üstten saat yönünde 4, 3, 2, 1 okunur. Karede yarım turla dikey yansıma sıra değiştirebilir."
  },
  "title": "Grup Teorisi: Simetrinin Dil Bilgisi",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 45,
  "tagline": "Bir kareyi döndür ve yansıt. Numaralı köşeleri izleyip aynı iki hamlenin hangi durumda sıra değiştirebildiğini bul.",
  "hook": "Kareyi önce döndürmekle önce aynalamak ne zaman aynı sonucu verir? Saydam bir karenin dört köşesine farklı numaralar yaz. Yarım tur çevirince kare yine aynı bölgeyi kaplıyor. Şekil yerinde kalsa da sayıların yerleri değişti. İki hareketin gerçekten eşleştiğini nasıl anlarsın?",
  "bigIdea": "İki simetrinin aynı olduğunu göstermek için bütün köşelerin eşleştiğini denetle. Farklı olduklarını göstermek için tek bir uyuşmazlık yeter. <strong>İşlem sırası</strong> bu yüzden grubun yapısına ilişkin bir sorudur.",
  "story": [
    "Her şey bir formül arayışıyla başladı. İkinci dereceden denklemleri Babilliler çözebiliyordu; 1545'te Cardano'nun <em>Ars Magna</em>'sı üçüncü ve dördüncü derece için de kök formüllerini yayımladı; üçüncü derecenin çözümünü önce del Ferro ve Tartaglia bulmuştu, dördüncününkini Cardano'nun öğrencisi Ferrari. Sonra duvar: beşinci derece için yaklaşık iki yüz elli yıl boyunca kimse dört işlem ve kök almayla yazılan genel bir formül bulamadı. 1770–71'de Joseph-Louis Lagrange tuhaf bir yere baktı: bilinen formüllerin neden işlediğini, köklerin birbiriyle <strong>yer değiştirme</strong> biçimlerinde aradı. 1799'da Paolo Ruffini böyle bir formülün <em>olamayacağını</em> gösteren ilk, ama boşluklu kanıtı yayımladı; 1824'te Norveçli Niels Henrik Abel eksiksiz kanıtı, parasını kendi ödediği altı sayfalık bir broşüre sığdırdı. Abel 26 yaşında veremden öldü. Geriye kesin bir 'hayır' kalmıştı, ama hangi denklemin neden çözülemediğini söyleyen genel bir ölçüt yoktu.",
    "Évariste Galois bu soruyu köklerin birbirleriyle kurduğu ilişkiler üzerinden ele aldı. x² = 2 denklemini düşün. İki kök yer değiştirse de toplamları 0, çarpımları −2 kalır. Daha karmaşık denklemlerde kökler arasındaki bütün cebirsel ilişkileri korumak, yapabileceğin yer değişimlerini sınırlar. Katsayıları sabit tutan bu simetriler bir <strong>grup</strong> oluşturur. Denklemin dört işlem ve kök almayla çözülebilmesi için grubun belirli bir biçimde daha basit gruplara ayrılması gerekir. Genel beşinci derecede karşına 120 elemanlı S₅ çıkar. İçindeki 60 elemanlı A₅ grubu hem basittir hem de değişmeli olma koşulunu sağlamaz. İşte bu yüzden bütün beşinci derece denklemleri çözen böyle bir formül yoktur. Galois’nın 1832’deki ölümünün ardından çalışmalarını 1846’da Joseph Liouville yayımladı.",
    "Aynı yüzyılda gruplar başka kapılardan da girdi. Carl Friedrich Gauss 1801'de yayımlanan <em>Disquisitiones Arithmeticae</em>'de, asal bir modülde bütün sıfırdan farklı kalanları tek bir sayının kuvvetleri olarak üreten bir <strong>ilkel kök</strong> bulunduğunu kanıtladı; bugünkü dille mod p çarpma grubu devirlidir. 1854'te Arthur Cayley grubu somut bir örnekten bağımsız, yalnızca işlem tablosuyla tanımladı; sayfadaki çarpım tablolarına onun adı verilir. Grupların bir oyuncağa girmesi de uzun sürmedi: New York eyaletinin Canastota kasabasında posta müdürü olan Noyes Chapman'ın, 15 bulmacasının bir öncülünü (satırları 34 eden on altı numaralı blok) 1874'te arkadaşlarına gösterdiği anlatılır. 1879'da Johnson ve Story, <em>American Journal of Mathematics</em>'te başlangıç düzenlerinin tam yarısının bir parite savıyla çözülemeyeceğini, öteki yarısının ise hep çözülebildiğini kanıtladı. Sam Loyd 1911'deki ölümüne dek, 1891'den beri, bulmacanın mucidi olduğunu ileri sürdü; bu iddia doğru değildir. Loyd'un anlattığına göre 14 ile 15'in yer değiştirdiği düzeni çözene 1.000 dolar ödül koymuştu; anlatıları tarihçilerce pek güvenilir sayılmaz, ama ödülün kazanılamayacağı kesindir: o düzenin çözülemeyeceği 1879'dan beri kanıtlıydı.",
    "Sonraki yüzyılda grup, denklemlerden koptu ve kendi başına bir nesne oldu. 1872'de Felix Klein, Erlangen Programı'nda geometriyi tersine çevirdi: bir geometri, bir dönüşüm grubunun değiştirmediği şeylerin incelenmesidir. 1918'de Emmy Noether, bir fizik sisteminin eylemini değiştirmeyen her sürekli simetrinin bir korunum yasası doğurduğunu kanıtladı: zamanda kaydırmaya karşı simetri enerjinin, uzayda kaydırmaya karşı simetri momentumun korunumunu verir. 1961'de Murray Gell-Mann ve Yuval Ne'eman birbirinden bağımsız olarak parçacıkları SU(3) grubunun örüntülerine dizdi; Gell-Mann 1962'de boş kalan bir yere yeni bir parçacık öngördü ve Ω⁻ 1964'te bulundu. Grup teorisinin kendi büyük projesi ise <strong>sonlu basit grupların sınıflandırılması</strong>ydı; asal sayılar tam sayılar için neyse, basit gruplar da sonlu gruplar için odur. Kanıt, yaklaşık yüz yazarın birkaç yüz makalesine, on binlerce sayfaya yayıldı. Daniel Gorenstein işin bittiğini 1983'te ilan etti; ama İngilizcede 'quasithin' denen bir grup ailesinde boşluk kalmıştı ve onu Michael Aschbacher ile Stephen D. Smith 2004'te 1221 sayfalık bir kanıtla kapattı."
  ],
  "core": [
    {
      "heading": "Bir hareketi geri al",
      "body": "Bir karenin simetrilerini art arda uyguladığında yine karenin bir simetrisini elde edersin. Hiçbir şeyi değiştirmeyen bir hareket ve her hareketi geri alan bir ters vardır. Bileşke alma ayrıca birleşmelidir.",
      "formula": "(a∗b)⁻¹ = b⁻¹ ∗ a⁻¹",
      "formulaNote": "Kanıt tek satır: (a∗b)∗(b⁻¹∗a⁻¹) = a∗(b∗b⁻¹)∗a⁻¹ = a∗a⁻¹ = e. Değişme (a∗b = b∗a) kurallar arasında yoktur; onu sağlayan gruplara Abel grubu denir.",
      "further": [
        "Bir grup, bir küme ve onun iki elemanını birleştiren bir işlemdir; dört şart vardır. <strong>Kapalılık:</strong> sonuç kümeden çıkmaz. <strong>Birleşme:</strong> parantezlerin yeri önemsizdir. <strong>Birim:</strong> hiçbir şeyi değiştirmeyen bir e vardır. <strong>Ters:</strong> her yapılan geri alınabilir. Şartların her biri ayrı ayrı bozulabilir ve sayfanın 02 sekmesi her birine bir karşı örnek bulur. {1, 2, 3, 4, 5} mod 6 çarpmada 2 · 3 = 0 kümeden çıkar; ℤ₆'da çıkarma kapalıdır ama birleşmeli değildir, (0 − 0) − 1 = 5 iken 0 − (0 − 1) = 1; 'büyük olanı al' işleminde 0 birimdir ama 3'ü 0'a geri götüren eleman yoktur. Bütün bunlardan sonra bile dört satırdan güçlü sonuçlar çıkar. İki birim e ve e′ olsaydı e = e∗e′ = e′ olurdu: birim tektir. Sadeleştirme de bedavadır: a∗b = a∗c ise soldan a⁻¹ ile çarp, b = c. Bu yüzden bir grubun işlem tablosunda her satır ve her sütun her elemanı tam bir kez içerir: tablo bir <strong>Latin kare</strong>dir ve bunun için değişme gerekmez. Bir çarpımın tersi de sırayı çevirir: çorabı ve ayakkabıyı giydiğin sıranın tersiyle çıkarırsın."
      ],
      "more": "Dört kural ve onları bozan yapılar",
      "advancedFormula": true
    },
    {
      "heading": "Birleşme ile sırayı ayır",
      "body": "Üç hamlenin önce ilk ikisini tek işlem olarak kaydedebilirsin. Son ikisini tek işlem olarak kaydetmek de aynı sonucu verir. Bu birleşme özelliğidir. Hamlelerin yerlerini değiştirmek için ayrıca değişme özelliği gerekir.",
      "formula": "|{(a, b): ab ≠ ba}| = (2n)² − 2n·k",
      "formulaNote": "Döndürmeler tersleriyle aynı sınıftadır. Tek n için yansımalar tek sınıfta toplanır ve k = (n + 3)/2 olur. Çift n için yarım tur kendi başına bir sınıftır, yansımalar da iki sınıfa ayrılır. Böylece k = (n + 6)/2 çıkar. r’nin m’inci kuvvetinin mertebesi n/ebob(n, m) olur.",
      "further": [
        "Düzgün n kenarlı bir çokgenin <strong>2n simetrisi</strong> vardır. Bunların n tanesi döndürme, n tanesi yansımadır. İki hamleyle hepsini üretebilirsin. r, saat yönünün tersine 360°/n kadar döndürsün. s, kâğıtta sabit bir eksene göre yansıtsın. Bileşkeyi sağdan sola oku. sr yazdığında önce r, sonra s uygularsın. Aynada dönüş yönü tersine döndüğü için sr = r⁻¹s olur. Karede bu, sr = r³s demek. Bir çeyrek turla ters yöndeki çeyrek tur ayrı yerlere götürür. Yarım turu ters yönde yapınca ise aynı yere varırsın. Dolayısıyla sr² = r²s. Peki sıra kaç çiftte önemlidir? Her a için ab = ba eşitliğini sağlayan b’ler a’nın merkezleyicisini oluşturur. Sayıları, grup büyüklüğünün a’nın eşlenik sınıfının büyüklüğüne bölümüdür. Bir sınıf boyunca toplarsan |G| elde edersin. k sınıfta toplam |G|·k çift buldun. Bunu bütün çiftlerin sayısından çıkarırsan sıra değişince farklı sonuç veren çiftleri sayarsın."
      ],
      "more": "Önce hangi hamleyi yaparsın?",
      "advancedFormula": true
    },
    {
      "heading": "Bir köşeyi izle",
      "body": "Bir köşe bütün kare simetrileri altında dört farklı yere gidebilir. Bu yerlere köşenin yörüngesi denir. Köşeyi yerinde bırakan iki hareket vardır. Biri hiçbir şey yapmaz, diğeri o köşeden geçen köşegende yansıtır.",
      "formula": "|G| = |H| · [G : H]  ·  |Yörünge| · |Sabitleyici| = |G|",
      "formulaNote": "[G : H] koset sayısı, yani indeks. Teorem Lagrange'ın adını taşır, ama o 1770–71'de yalnızca bir polinomun değişkenlerini karıştırınca çıkan farklı polinom sayısının n!'i böldüğünü görmüştü. Sonra Gauss ℤₚ* için, Cauchy simetrik gruplar için kanıtladı; her permütasyon grubu için kanıt Camille Jordan'ındır (1861).",
      "further": [
        "H, G'nin içinde kendi başına grup olan bir parçaysa (bir <strong>alt grup</strong>), G'yi H'nin birbirine değmeyen kopyalarıyla döşeyebilirsin: H, g₁H, g₂H, … Bu kopyalara <strong>koset</strong> (yan küme) denir; hepsi H kadar elemanlıdır ve iki koset ya aynıdır ya hiç kesişmez. Döşeme tam çıktığı için |H|, |G|'yi böler. Dₙ'de döndürmeler ⟨r⟩ n elemanlıdır ve indeksi 2'dir: bütün yansımalar öteki kosette, ⟨r⟩s'dedir. Aynı fikir bir desenin simetrisini de sayar. Desenli bir kare karoyu D₄'ün 8 elemanıyla hareket ettir: deseni değiştirmeyenler bir alt grup olan <strong>sabitleyici</strong>yi, ortaya çıkan farklı görüntüler <strong>yörünge</strong>yi oluşturur. Aynı görüntüyü veren elemanlar tam olarak sabitleyicinin bir kosetini doldurduğu için yörünge × sabitleyici = 8 olur. Fırıldak deseninde 2 × 4, tek yatay şeritte 4 × 2, L işaretinde 8 × 1. Tersi ise yanlıştır: 12 elemanlı A₄'ün 6 elemanlı alt grubu yoktur. Kanıt taslağı: 6 elemanlı bir H olsaydı indeksi 2 olurdu; indeksi 2 olan alt grup her elemanın karesini içerir, çünkü G/H iki elemanlıdır. A₄'ün sekiz 3-döngüsünün her biri σ = (σ²)² biçiminde bir karedir; birimle birlikte 9 eleman 6'ya sığmaz."
      ],
      "more": "Lagrange teoremi: yörünge, sabitleyici ve tersinin çöktüğü yer",
      "advancedFormula": true
    },
    {
      "heading": "Döngülerle takip et",
      "body": "Dört kartı her seferinde birer yer ilerlet. Dördüncü hamlede düzen başa döner. Aynı anda başka bir çift yer değiştiriyorsa her iki grubun da başladığı yere gelmesi için ortak dönüş zamanını bul.",
      "formula": "sgn σ = (−1)<sup>n − c</sup> = (−1)<sup>ters düşen çift sayısı</sup>",
      "formulaNote": "c, sabit noktalar dahil döngü sayısı. sgn(στ) = sgn σ · sgn τ olduğundan çift permütasyonlar bir alt grup oluşturur: n! elemanlı Sₙ'nin yarısı, Aₙ.",
      "further": [
        "Bir permütasyonu ayrık döngülere ayırınca iki şey hemen okunur. <strong>Mertebe</strong>, döngü uzunluklarının en küçük ortak katıdır: (1 2 3)(4 5) üç adımlık ve iki adımlık iki çark gibidir, ikisi aynı anda ancak 6 adımda başa döner. <strong>İşaret</strong> ise permütasyonu kaç yer değiştirmeye (transpozisyona) ayırabildiğinin paritesidir. k uzunluklu bir döngü k − 1 yer değiştirmedir: (a₁ … aₖ) = (a₁ aₖ)…(a₁ a₃)(a₁ a₂), en sağdaki önce. Ayrıştırma tek değildir ama paritesi tektir; bunun bir kanıtı, ikinci bir sayımla aynı sonucun çıkmasıdır: sıralamada ters düşen çiftlerin sayısı, her yer değiştirmede tek sayı kadar değişir. Kayan taş bulmacası bu fikrin oyun hâlidir. Boşluğu da bir taş say: her kaydırma boşlukla bir taşın yer değiştirmesidir, permütasyonun paritesini çevirir; aynı anda boşluğu bir kare taşır, sağ alt köşeye sokak uzaklığının paritesini de çevirir. İkisinin toplamı mod 2 hiç değişmez ve çözülmüş tahtada 0'dır. Yalnız 14 ile 15'i değiştirmek pariteyi 1 yapar, boşluğu yerinde bırakır: toplam 1, tahta çözülemez. Tersi de doğrudur, değişmezi çift olan her düzen çözülür; 3 × 3 tahtada bu, 9!/2 = 181.440 düzenin hepsine gerçekten ulaşılarak görülür."
      ],
      "more": "Permütasyonun işareti ve 15 bulmacasının değişmezi",
      "advancedFormula": true
    },
    {
      "heading": "Kalanlarla bir saat kur",
      "body": "Bir saat üzerinde ilerlerken kadran bittiğinde başa dönersin. Kalanlarla işlem yaparken de sonuç seçilen sayıda bir tekrar eder. Çarpma için geri dönüşün mümkün olup olmadığını incelerken yalnızca seçilen kümedeki elemanları kullan.",
      "formula": "a<sup>φ(n)</sup> ≡ 1 (mod n),  φ(n) = n · ∏ (1 − 1/p)",
      "formulaNote": "Çarpım n'yi bölen farklı asallar üzerindendir. İki grubun aynı olup olmadığını da mertebeler ele verir: izomorfizma her elemanı aynı mertebeden bir elemana götürür.",
      "further": [
        "n ile aralarında asal kalanlar mod n çarpmayla bir grup oluşturur: <strong>ℤₙ*</strong>. Eleman sayısı Euler'in φ(n)'sidir, φ(10) = 4 ({1, 3, 7, 9}). Lagrange'tan Euler teoremi tek satırda çıkar: a'nın kuvvetleri ord(a) elemanlı bir alt grup oluşturur, ord(a) φ(n)'yi böler ve a<sup>φ(n)</sup> ≡ 1. n asalken bu Fermat'nın küçük teoremidir. Asıl soru, grubun <strong>devirli</strong> olup olmadığıdır: mertebesi φ(n) olan bir eleman, yani bir <strong>ilkel kök</strong> var mı? Mod 10'da 3'ün kuvvetleri 1, 3, 9, 7 ile bütün grubu dolaşır; mod 8'de ise 3² = 9, 5² = 25, 7² = 49 hepsi 1'e eşittir ve hiçbir eleman 4 adım yürüyemez. Genel cevap şudur: ilkel kök ancak ve ancak n = 1, 2, 4, pᵏ ya da 2pᵏ (p tek asal) iken vardır ve o zaman sayısı φ(φ(n))'dir. Nedeni Çin kalan teoremidir: n = ∏ pᵏ ise ℤₙ* ≅ ∏ ℤ<sub>pᵏ</sub>* olur; tek asal kuvvetlerin çarpanları devirlidir, ℤ<sub>2ᵏ</sub>* ise k ≥ 3 iken kendisi bile devirli değildir (ℤ₈* ≅ ℤ₂ × ℤ₂). İki çarpanın ikisi de çift mertebeliyse en büyük mertebe λ(n), φ(n)'den küçük kalır. ℤ₁₀₀* ≅ ℤ₄* × ℤ₂₅* ≅ ℤ₂ × ℤ₂₀ grubunda λ = 20, φ = 40.",
        "<strong>Sekiz kalanı tek bir döngüde gezebilir misin?</strong>",
        "15 ile aralarında asal kalanlardan birini seç. Her adımda yine seçtiğin sayıyla çarpıp 15’e bölümden kalanı al. 1’e dönene dek sekiz kalanın tümünü ziyaret edebilir misin? Denemeni 2 ile başlat. Sonra öteki seçimleri ve grubun yapısını incele.",
        "15 = 3 · 5 olduğundan 3 ve 5’in katlarını çıkar. Geriye 1, 2, 4, 7, 8, 11, 13 ve 14 kalır. Euler’in fonksiyonuyla da φ(15) = 15 · (1 − 1/3) · (1 − 1/5) = 8 bulursun.",
        "2’nin kuvvetleriyle 2, 4, 8, 1 elde edersin. 7’nin kuvvetleri ise 7, 4, 13, 1 verir. Aynı denemeyi tekrarlarsan 1’in mertebesi 1, 4, 11 ve 14’ün mertebesi 2 çıkar. Kalan dört elemanın mertebesi 4. Her mertebe 8’i böler. Lagrange teoremi de bunu söyler.",
        "Çin kalan teoremiyle a’yı (a mod 3, a mod 5) çiftine gönder. ℤ₁₅* ≅ ℤ₃* × ℤ₅* ≅ ℤ₂ × ℤ₄ elde edersin. Çiftin mertebesi, iki mertebenin en küçük ortak katı. Her ikisi de 4’ü böldüğünden en uzun döngü 4 adımda kapanır. Dolayısıyla ilkel kök yoktur.",
        "Sağlama: ℤ₂ × ℤ₄'te (x, y)'nin mertebesi ekok(ord x, ord y)'dir; mertebe 2 olanlar (1, 0), (0, 2), (1, 2): üç tane; mertebe 4 olanlar y = 1 ya da 3 olan dört eleman. Profil ℤ₁₅*'ınkiyle aynı.",
        "04 bölümünde n = 15, a = 2 seç. Euler teoremine göre 2⁸ ≡ 1 (mod 15). Doğrudan hesapla da 256 = 17 · 15 + 1 bulursun. Bu sırada aynı dört elemanı iki kez dolaştın. İzomorfizma menüsünde ℤ₁₅* ile ℤ₂ × ℤ₄ eşlemesinin 64 çiftin her birinde işlemi koruduğunu denetle.",
        "15 ile aralarında asal sekiz kalanın oluşturduğu grupta en büyük eleman mertebesi 4’tür. Örneğin 2’nin kuvvetlerini izle. Modülo 15’te 2, 4, 8 ve 1 görülür, sonra dizi başa döner. Dördüncü adımda kapanan bu döngü öteki dört kalanı gezemez. Bütün mertebelerin sayımı hiçbir elemanın sekiz kalanı birden dolaşmadığını gösterir."
      ],
      "more": "Mod n çarpma: Euler, ilkel kök ve grubun yapısı",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Kareden beşgene geçince hangi dönme bir aynayla yer değiştirebilir? Önce bir köşeyi seç. İki sırada aynı yere geliyorsa diğer köşeleri denetle. Sonra bu sonucu bütün simetriler için sınayabilirsin.",
    "experiments": [
      {
        "title": "Hangi dönüş ayna ile yer değiştirir?",
        "predict": "Yarım tur ve çeyrek tur aynaya göre aynı davranışı mı gösterir?",
        "do": "01 · Simetri grupları bölümünde kenar sayısını 4 yap. Bileşke için a = r ve b = s seç. İki sıranın sonucunu karşılaştır. Ardından yalnız a’yı r² yap. Tabloda bu iki hücreyi bul. Son olarak kenar sayısını 5 yap ve merkez ile çift sayısını oku.",
        "observe": "Çeyrek turda köşeler farklı yerlere düşüyor. Yarım turda iki sıra eşleşiyor. Karenin 64 sıralı işlem çiftinden 24’ünde sıra önemli.",
        "explain": "Bir dönüşü aynanın öteki tarafına aldığında yönünü tersine çevirmelisin. Yarım tur kendi tersine eşit. Beşgende tam yarım tur köşeleri köşelere taşımaz. Sınıfları sayarak da sonucu denetle. D₄ için 64 − 8 · 5 = 24, D₅ için 100 − 10 · 4 = 60. Sıranın önemli olduğu çiftlerin oranı %37,5’ten %60’a çıktı.",
        "id": "deney-sira-onemli-mi-karede-r-ile-s"
      },
      {
        "title": "Kümenin dışına çıkmak",
        "predict": "Sıfır dışındaki kalanları çarparsan sonuç mutlaka yine sıfırdan farklı mı çıkar?",
        "do": "02 · Grup aksiyomları sekmesinde Yapı menüsünden '{1, …, n − 1}, çarpma mod n' seç (n = 6); dört kartı oku, sonra n'yi 7 yap. Ardından 'ℤₙ, çıkarma a − b mod n' (n = 6) ve en son 'A₄: dört nesnenin çift permütasyonları' seç; Lagrange kartlarını ve bölenler tablosunu oku.",
        "observe": "6’ya göre 2 ile 3’ün çarpımı 0 kalanı veriyor. Seçilen kümede 0 bulunmadığı için kapalılık bozuluyor.",
        "explain": "6 bileşik olduğu için iki sıfırdan farklı kalanın çarpımı 0 olabilir; 7 asalken p | ab ise p | a ya da p | b'dir, sıfır bölen yoktur ve kalanlar ℤ₇* grubunu oluşturur. Çıkarmada a − 0 = a ama 0 − a ≠ a: 0 yalnız sağdan birimdir, birim olmayınca 'ters' sorusu anlamsızdır. Tek bir karşı örnek bir şartı çürütmeye yeter; şartın sağlandığını söylemek için sayfa 6³ = 216 üçlünün hepsini dener. A₄ Lagrange'ın tek yönlü olduğunu gösterir: 10 alt grubun hepsinin mertebesi 12'yi böler, ama 6 bölen olduğu hâlde 6 elemanlı alt grup yoktur.",
        "id": "deney-hangi-aksiyom-bozuluyor"
      },
      {
        "title": "Kartlar ne zaman geri gelir?",
        "predict": "Üçlü bir döngü ve bir takas birlikte yapılırsa ilk düzene kaç hamlede dönülür?",
        "do": "03 · Permütasyonlar sekmesinde varsayılan σ'nın kartlarını oku, sonra <strong>σ'yı uygula</strong>'ya altı kez bas. Bulmacada <strong>Son iki taşı değiştir</strong>'e bas. Sonra Tahta menüsünden '3 × 3 · 8 bulmacası' seç; önce çözülmüş tahtayı, sonra yine Son iki taşı değiştir'i oku.",
        "observe": "Üçlü döngü üçüncü adımda, takas ikinci adımda döner. İki koşul altıncı adımda birlikte sağlanıyor.",
        "explain": "Döngüler iki çark gibidir: 3 ve 2 adımlık çarklar ancak ekok(3, 2) = 6 adımda birlikte başa döner. (1 2 3) iki, (4 5) bir yer değiştirmedir: toplam 5 − 2 = 3, tek; iki satırlı yazımda 2 3 1 5 4 sıralamasının (2, 1), (3, 1), (5, 4) çiftleri de 3 eder. Bulmacada her kaydırma permütasyon paritesini ve boşluğun uzaklık paritesini birlikte çevirir; toplamları değişmez. Takas tahtasında toplam 1 + 0 = 1, çözülmüş tahtada 0: arada hiçbir hamle dizisi yoktur. 3 × 3'te genişlik öncelikli arama 9! = 362.880 düzenin tam yarısına ulaşır; kuramın iki yönü birlikte doğrulanır.",
        "id": "deney-kart-karistirma-ve-15-bulmacasinin-yasak-yarisi"
      },
      {
        "title": "Bütün elemanları gezmek",
        "predict": "Dört elemanlı iki farklı tabloda aynı hamle bütün konumları gezer mi?",
        "do": "04 · Devirli gruplar ve sayılar sekmesinde varsayılanla başla (Modül n = 10, Taban a = 3). Sonra Modül n'yi 8'e, ardından 100'e getir; Taban a 3'te kalsın. Son olarak Karşılaştırılan iki grup menüsünden 'ℤ₄ ve ℤ₂ × ℤ₂' seç.",
        "observe": "10’a göre kalanlar tablosunda 3 ile çarpma dört adımda, 8’e göre iki adımda başa geliyor. Eleman sayılarının aynı olması yeterli olmadı.",
        "explain": "10 = 2 · 5 ölçüte uyar (2pᵏ biçimi), 8 = 2³ ve 100 = 4 · 25 uymaz. Mod 8'de her birimin karesi 1'dir; grup, iki tane iki elemanlı devirli grubun çarpımıdır. Mod 100'de Çin kalan teoremi grubu ℤ₄* × ℤ₂₅* ≅ ℤ₂ × ℤ₂₀ diye ayırır; bir elemanın mertebesi iki bileşenin mertebelerinin ekok'udur ve ekok(2, 20) = 20'yi aşamaz. Euler teoremi yine işler, çünkü 20, 40'ı böler. ℤ₄'te mertebesi 4 olan iki eleman (1 ve 3) vardır, ℤ₂ × ℤ₂'de hiç yoktur; izomorfizma mertebeyi koruduğu için bu fark tek başına iki grubun farklı olduğunu kanıtlar.",
        "id": "deney-ilkel-kok-avi-hangi-modul-devirli"
      }
    ]
  },
  "wow": [
    {
      "title": "43 kentilyon durum, 20 hamle",
      "body": "Ernő Rubik'in 1974'te yaptığı küpün 43.252.003.274.489.856.000 farklı durumu vardır; saniyede bir durum saysan evrenin yaşının yaklaşık yüz katı sürer. Yine de yarım dönüşler de tek hamle sayılınca her durum en fazla 20 hamlede çözülür (yalnızca çeyrek dönüşlerle sınır 26). Bu 'Tanrı'nın sayısı'nı 2010'da Tomas Rokicki, Herbert Kociemba, Morley Davidson ve John Dethridge, Google'ın bağışladığı yaklaşık 35 işlemci-yılıyla kanıtladı. Yöntem düpedüz Lagrange'dı: küp grubunu 19.508.428.800 elemanlı bir alt grubun 2.217.093.120 kosetine böldüler; simetri sayesinde bunlardan yalnızca 55.882.296'sını çözmek yetti."
    },
    {
      "title": "Son iki taşı değiştirirsen ne olur?",
      "body": "Çözülmüş 3 × 3 bulmacada 7 ve 8 numaralı taşları elinle söküp birbirinin yerine koy. Boşluğu atlayarak satır satır oku. Büyük sayının küçükten önce geldiği tek bir çift var. Yatay kaydırma sayıların sırasını korur. Dikey kaydırmada bir taş iki sayının üzerinden geçer. Böyle çiftlerin sayısı iki artabilir, iki azalabilir ya da aynı kalabilir. Tek sayıdan başlayıp sıfıra ulaşamazsın. 9! dizilişin yalnız yarısına ulaşılabilir. 03 bölümündeki arama bu 181.440 düzeni tarar. Yalnız ikisinde en kısa çözüm 31 hamle sürer."
    },
    {
      "title": "Duvar kâğıdı için yalnızca 17 desen",
      "body": "Bir düzlemi iki yönde tekrarlayan bir desenle kaplamanın, simetri bakımından tam 17 türü vardır; ne eksik ne fazla. Listenin tam olduğunu 1891'de Rus kristalograf Evgraf Fedorov kanıtladı, George Pólya 1924'te bağımsız olarak yeniden buldu. Elhamra Sarayı'nın süslemelerinde bunlardan kaçının bulunduğu ise hâlâ tartışılıyor. Üç boyutta, kristaller için sayı 230'dur: Fedorov ve Arthur Schoenflies 1891'de birbirinden bağımsız listeler çıkardı, mektuplaşarak hatalarını ayıkladı ve doğru liste 1892'de tamamlandı. Kristallerden X ışını kırınımı ilk kez 1912'de gözlendi: atomların dizilişi görülmeden önce olası bütün simetrileri sayılmıştı."
    }
  ],
  "worked": {
    "title": "Bir köşe neden yetebilir?",
    "prompt": "Sol üstteki 1’i saat yönünde çeyrek tur döndür ve dikey aynada yansıt. Sırayı değiştirirsen ne olur?",
    "result": "Aynı köşe iki farklı yere gittiği için bu iki işlem sırası farklıdır.",
    "steps": [
      "Dönüş 1’i sağ üste taşır. Dikey ayna onu sol üste geri getirir.",
      "Önce ayna 1’i sağ üste götürür. Çeyrek tur onu sağ alta taşır."
    ]
  },
  "misconceptions": [
    {
      "myth": "Grubun mertebesini bölen her sayı için bir alt grup vardır.",
      "truth": "Lagrange tek yönlüdür: alt grup varsa mertebesi böler. Tersi yanlıştır; 12 elemanlı A₄'ün 6 elemanlı alt grubu yoktur ve sayfanın 02 sekmesi A₄ için 'tersi doğru değil: 6 mertebeli alt grup yok' yazar. Tersi bütün devirli gruplarda ve sonlu Abel gruplarında doğrudur; her grupta da asal kuvvet bölenler için doğrudur (Sylow)."
    },
    {
      "myth": "Grup işlemi her zaman değişmelidir; sıra fark etmez.",
      "truth": "Değişme aksiyomlarda yoktur. Karede önce döndürüp sonra yansıtmak r³s, önce yansıtıp sonra döndürmek rs verir; ikisi farklı eksenlere göre yansımadır ve D₄'ün 64 sıralı çiftinden 24'ü değişmez. Altı elemanlı S₃ değişmeli olmayan en küçük gruptur: sağdan sola okuyunca (1 2)(1 3) = (1 3 2) ama (1 3)(1 2) = (1 2 3). Matris çarpımı, üç boyutlu döndürmeler ve Rubik küpü de değişmeli değildir."
    },
    {
      "myth": "Eleman sayısı aynıysa gruplar aynıdır.",
      "truth": "ℤ₄ ve ℤ₂ × ℤ₂ dörder elemanlıdır ama farklıdır: ℤ₄'te 1 ve 3'ün mertebesi 4'tür, ℤ₂ × ℤ₂'de birim dışındaki her elemanın mertebesi 2'dir. İzomorfizma mertebeyi koruduğu için bu kadarı yeter. Buna karşılık ℤ₅*, sayıları farklı olsa da ℤ₄'ün aynısıdır: 2'nin kuvvetleri 1, 2, 4, 3 olduğundan 2ᵏ ↦ k eşlemesi işlemi korur. Mertebe profilinin aynı olması ise kanıt değildir, yalnız bir ön sınavdır; sayfa bu yüzden bulduğu eşlemeyi bütün çiftlerde sınar."
    },
    {
      "myth": "Normal alt grup, elemanları grubun her elemanıyla değişen alt gruptur.",
      "truth": "Normallik küme düzeyinde bir eşitliktir: her g için gNg⁻¹ = N; elemanların tek tek değişmesi gerekmez. Dₙ'de döndürmelerin alt grubu ⟨r⟩ normaldir ama r ile s değişmez: sr = r⁻¹s ≠ rs. Olan şu: s·r·s⁻¹ = r⁻¹, yani eşlenik alma bir döndürmeyi başka bir döndürmeye götürür, kümeden çıkarmaz. 02 sekmesinde S₃'ü seçince alt grup kafesinde ⟨(1 2 3)⟩'ün dairesi (içinde 3 yazar) dolu, yani normal; iki elemanlı üç alt grubun daireleri (içlerinde 2 yazar) boştur. Her elemanla gerçekten değişen elemanlar ayrı bir kavramdır, grubun merkezi; D₄'te merkez {e, r²}'dir."
    }
  ],
  "glossary": [
    {
      "term": "Grup",
      "definition": "Kapalılık, birleşme, birim ve ters eleman şartlarını sağlayan bir küme ile bir ikili işlem."
    },
    {
      "term": "Mertebe",
      "definition": "Grubun eleman sayısı |G|; bir g elemanının mertebesi ise gᵏ = e olan en küçük pozitif k'dir (toplamsal yazımda k·g = 0)."
    },
    {
      "term": "Abel grubu",
      "definition": "İşlemin değişmeli olduğu grup: her a, b için a∗b = b∗a; işlem tablosu köşegene göre simetriktir."
    },
    {
      "term": "Alt grup ve koset",
      "definition": "Alt grup, aynı işlemle kendi başına grup olan alt kümedir; kosetleri gH grubu çakışmadan döşer ve sayılarına indeks [G : H] denir."
    },
    {
      "term": "Normal alt grup",
      "definition": "Her g için gNg⁻¹ = N olan, yani elemanlarının bütün eşleniklerini içeren alt grup; kosetleri ancak bu durumda G/N bölüm grubunu oluşturur."
    },
    {
      "term": "İzomorfizma",
      "definition": "İki grup arasında işlemi koruyan birebir ve örten eşleme, f(a∗b) = f(a)∗f(b); varsa gruplar yapı olarak aynıdır (ℤ₅* ≅ ℤ₄)."
    },
    {
      "term": "Permütasyonun işareti",
      "definition": "Permütasyonu oluşturan yer değiştirme sayısının paritesine göre +1 (çift) ya da −1 (tek); ayrıştırma tek değildir ama işaret tektir."
    },
    {
      "term": "İlkel kök",
      "definition": "Kuvvetleri ℤₙ*'ın bütün elemanlarını üreten, yani mertebesi φ(n) olan kalan; varsa ℤₙ* devirlidir ve bu ancak n = 1, 2, 4, pᵏ, 2pᵏ iken olur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Matematik bölümlerindeki <strong>Soyut Cebir</strong> dersi tam bu sayfanın kaldığı yerden başlar: koset, normal alt grup, bölüm grubu ve homomorfizma. Normal bir alt grubun kosetleri kendi aralarında yine grup oluşturur; bu, büyük grubu 'katlayıp' küçültmektir: ℤ₁₂'yi ⟨4⟩ = {0, 4, 8} ile katlamak ℤ₄'ü, A₄'ü V₄ ile katlamak ℤ₃'ü verir. Katlamayı sürdürünce her sonlu grup <strong>basit</strong> parçalara ayrılır ve Jordan–Hölder teoremi bu parçaların, sıraları dışında, tek türlü olduğunu söyler: A₄'ün parçaları ℤ₃, ℤ₂, ℤ₂'dir. Ama parçaları bilmek binayı bilmek değildir: ℤ₄ ile ℤ₂ × ℤ₂ aynı iki ℤ₂ parçasından yapılır ve yine de farklıdır. Sylow teoremleri Lagrange'ın tersini asal kuvvetler için kurtarır; sonlu Abel gruplarının yapı teoremi, sayfanın ℤₙ* için yaptığı ayrıştırmayı (ℤ₁₀₀* ≅ ℤ₂ × ℤ₂₀) her sonlu Abel grubuna genelleştirir. Ardından Galois teorisi gelir: bir polinomun kökleri, ancak ve ancak Galois grubu değişmeli basamaklarla parçalanabiliyorsa (<em>çözülebilir</em> ise) kök almayla yazılabilir; S₅ çözülebilir olmadığı için beşinci derecenin genel formülü yoktur.",
      "Fizikte sürekli gruplar (Lie grupları) devreye girer: üç boyutlu döndürmeler sonsuz elemanlı SO(3) grubunu oluşturur ve kuantum mekaniğindeki spin onun 'çift örtüsü' SU(2) ile anlatılır. Standart Model'in parçacıkları SU(3) × SU(2) × U(1) ayar grubunun temsillerine göre dizilir; Noether teoremi her sürekli simetriyi bir korunum yasasına bağlar. Kimyada bir molekülün nokta grubu, hangi titreşimlerin kızılötesi spektrumda görüneceğini önceden söyler; katıhal fiziği ve kristalografi 230 uzay grubuyla çalışır. Bilgisayar biliminde mod p çarpma grubu ve onun ilkel kökleri Diffie–Hellman anahtar değişimini (1976) taşır; eliptik eğri grupları bugün tarayıcının ve telefonun güvenli bağlantılarında kullanılır. Kombinatorikte Burnside lemması, yörünge–sabitleyici eşitliğinden çıkarak bir desenin simetri bakımından kaç farklı boyanışı olduğunu sayar."
    ],
    "topics": [
      "Soyut Cebir: koset, normal alt grup, bölüm grubu",
      "Homomorfizma ve izomorfizma teoremleri",
      "Grup etkileri, yörünge–sabitleyici ve Burnside lemması",
      "Sylow ve Jordan–Hölder teoremleri",
      "Sonlu Abel gruplarının yapı teoremi",
      "Galois teorisi",
      "Lie grupları: SO(3), SU(2), SU(3)",
      "Kriptografide devirli gruplar"
    ]
  },
  "quiz": [
    {
      "question": "Saat yönünde çeyrek turun tersi nedir?",
      "answer": 2,
      "options": [
        "Yarım tur",
        "Aynı çeyrek tur",
        "Saat yönünde üç çeyrek tur",
        "Dikey yansıma"
      ],
      "explanation": "Bir çeyrekle üç çeyrek toplamda tam tur eder."
    },
    {
      "question": "Hangi bulgu iki simetrinin farklı olduğunu kanıtlar?",
      "answer": 0,
      "options": [
        "Bir köşenin farklı yere gitmesi",
        "Kenar boylarının eşitliği",
        "Alanların eşitliği",
        "Bir köşenin aynı kalması"
      ],
      "explanation": "Aynı dönüşüm her noktaya aynı görüntüyü vermelidir."
    },
    {
      "question": "İki ayrık kart döngüsü 3 ve 4 adımda dönüyor. İlk ortak dönüş kaç adım?",
      "answer": 1,
      "options": [
        "7 adım",
        "12 adım",
        "6 adım",
        "4 adım"
      ],
      "explanation": "İlk ortak dönüş iki sayının en küçük ortak katıdır."
    }
  ],
  "next": [
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Döndürme ve yansımayı 2×2 matris olarak yaz; Bileşke ve ters sekmesinde çarpımın sırası sağdan sola okunur ve rs ≠ sr'nin sayısal karşılığı AB ≠ BA olur."
    },
    {
      "href": "asal-rsa.html",
      "title": "Asal Sayılar ve RSA: Elekten Şifreye",
      "why": "Modüler aritmetik sekmesinde Euler fonksiyonu φ(n) ve hızlı üs alma; ℤₙ*'ta Lagrange'tan çıkan a^φ(n) ≡ 1 kuralı RSA anahtarının kalbinde çalışır."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri: Kaçış Noktaları, Duvar Kâğıdı Grupları ve Girih",
      "why": "Grupları desende gör: bir motiften 7 şerit ve 17 duvar kâğıdı grubunu kur, İslam geometrik desenlerinin simetrisini bul."
    },
    {
      "href": "kristal-yapilar.html",
      "title": "Kristal Yapılar: Birim Hücre, Paketleme ve X-Işını Kırınımı",
      "why": "Her yapının 230 uzay grubundan hangisine ait olduğunu yazar: FCC Fm-3m (225), BCC Im-3m (229). Karonun simetri sayımının üç boyuttaki karşılığı."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Group (mathematics)",
      "url": "https://en.wikipedia.org/wiki/Group_(mathematics)",
      "note": "Aksiyomlar, örnekler, tarihçe ve D₄ üzerinden anlatılan simetri grubu; sayfadaki kavramların kapsamlı özeti (İngilizce)."
    },
    {
      "title": "MIT OpenCourseWare · 18.703 Modern Algebra",
      "url": "https://ocw.mit.edu/courses/18-703-modern-algebra-spring-2013/",
      "note": "Lagrange, kosetler, bölüm grupları ve Sylow'a kadar ders notlarıyla açık bir lisans dersi (İngilizce)."
    },
    {
      "title": "Wikipedia · 15 puzzle",
      "url": "https://en.wikipedia.org/wiki/15_puzzle",
      "note": "Chapman'ın bulmacası, Johnson ve Story'nin 1879 parite kanıtı, Loyd'un iddiaları ve en kısa çözüm uzunlukları (İngilizce)."
    },
    {
      "title": "Vikipedi · Évariste Galois",
      "url": "https://tr.wikipedia.org/wiki/%C3%89variste_Galois",
      "note": "Galois'nın yaşamı, düello ve el yazmalarının kaderi (Türkçe)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Çeyrek tur": {
      "at": 340,
      "question": "İlk hamlenin ardından soldaki 1’i aynada nereye taşırsın?",
      "description": "Solda 1 sol alta döndü. Sağda ise 1 yansıma ekseni üzerinde, hâlâ sol üstte."
    },
    "Yarım tur": {
      "at": 340,
      "question": "Yarım tur 1’i köşegenin hangi ucuna getirdi? Ayna şimdi onu oynatır mı?",
      "description": "Solda 1 sağ alta geldi, sağda sol üstte kaldı. İki uç da aynanın üzerinde."
    }
  },
  "reading": {
    "question": "Kareyi önce döndürmekle önce aynalamak ne zaman aynı sonucu verir?",
    "intro": "Saydam bir karenin dört köşesine farklı numaralar yaz. Yarım tur çevirince kare yine aynı bölgeyi kaplıyor. Şekil yerinde kalsa da sayıların yerleri değişti. İki hareketin gerçekten eşleştiğini nasıl anlarsın?",
    "lens": "Önce yalnızca 1 numaralı köşeyi izle. İki işlem de bittiğinde aynı konuma geldiyse diğer üç numarayı da karşılaştır.",
    "practice": "Köşeleri tek tek karşılaştır",
    "takeaway": "Çeyrek turda bir uyuşmazlık buldun. Yarım turda dört numara da eşleşti. Bu sonuçları ayrı ayrı sınadığın için bir örnekten bütün hareketlere genelleme yapman gerekmedi."
  }
};
