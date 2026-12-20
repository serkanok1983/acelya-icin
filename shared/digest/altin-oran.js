window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["altin-oran"] = {
  "slug": "altin-oran",
  "title": "Altın Oran: Kendine Benzeyen Sayı",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Kareyi çıkarınca aynı biçimi nasıl korursun? Kısa kenarı 1 olan bir dikdörtgenin uzun kenarını değiştir.",
  "hook": "Kareyi çıkarınca aynı biçimi nasıl korursun? Bir defter kapağından kesebileceğin en büyük kareyi ayırdın. Artan parçayı çevirip büyüttüğünde tekrar aynı kapağı elde etmek istiyorsun. İlk kapağın boyunu nasıl seçersin?",
  "predict": "Başlangıç oranı 1,8 olursa kareden kalan parça çevrildiğinde daha mı ince görünür?",
  "transfer": {
    "prompt": "Bir kapak 8 cm ile 13 cm ölçülerinde. Kesimden sonra benzerlik tam mı?",
    "answer": "İlk oran 13/8. Kalanın oranı 8/5. Çapraz çarpımlarda 65 ve 64 bulurum. Aradaki fark gözden kaçabilir ama tam benzerlik yok."
  },
  "bigIdea": "Benzer iki dikdörtgende uzun kenarın kısa kenara oranı aynıdır. Kareyi ayırınca bu oran değişmiyorsa başlangıçtaki oran <strong>altın oran</strong> adını alır.",
  "story": [
    "Altın oranın en eski güvenilir kaydı Öklid'in <em>Elementler</em>'idir (MÖ 300 dolayı). Öklid ona 'altın' demedi; 'bir doğruyu <strong>aşırı ve orta oranda bölmek</strong>' dedi: bütün büyük parçaya nasıl oranlanıyorsa, büyük parça küçüğe öyle oranlansın. Bu bölmeye ihtiyacı vardı, çünkü düzgün beşgeni pergel ve cetvelle çizmenin yolu buradan geçer: beşgende köşegenin kenara oranı tam bu orandır ve kesişen iki köşegen birbirini yine bu oranda böler. Pisagorcuların beşgen yıldızı simge olarak kullandığı anlatılır; ama oranı bilinçli olarak incelediklerini gösteren, kendilerinden kalma tek satır yoktur. 'Altın kesit' adının bilinen en eski kullanımı 1789'dadır: Johann Gehler'in Almanca fizik sözlüğünde <em>güldner Schnitt</em> diye geçer. Matematikçi Martin Ohm'un ders kitabının 1835 baskısındaki dipnot, adın o yıllarda yerleşmekte olduğunu gösterir. φ harfini ise 1900'lerin başında Mark Barr, heykeltıraş Fidias'ın adının ilk harfi diye önerdi; Barr sonradan Fidias'ın bu oranı kullandığını pek olası bulmadığını da yazdı. Öklid'in iki bin yıl boyunca özel bir adı bile olmayan oranı, altın unvanını oldukça geç aldı.",
    "Sayı, ikinci kez bambaşka bir kapıdan girdi. 1202'de Pisalı Leonardo (Fibonacci), <em>Liber Abaci</em> adlı hesap kitabında bir tavşan sorusu sordu: her ay yeni bir çift doğuran ve ikinci ayından itibaren üreyen çiftler on iki ay sonra kaça ulaşır? Aylık sayılar 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233 diye gidiyor, cevap 377 çıkıyordu: her sayı önceki ikisinin toplamı. Aynı dizi Hindistan'da çok daha önce, şiir vezinlerindeki kısa ve uzun heceleri sayan Virahanka ve Hemaçandra gibi bilginlerce bulunmuştu. Ardışık terimlerin oranının 1,618…'e yaklaştığını Fibonacci yazmadı; bunu 16. yüzyılda Simon Jacob not etti, 17. yüzyılın başında Kepler yeniden buldu. Bir geometri tanımı ile bir sayma sorusu aynı sayıda buluşmuştu.",
    "Sonra efsane başladı. 1509'da Luca Pacioli, çokyüzlü çizimlerini Leonardo da Vinci'nin yaptığı <em>Divina proportione</em> ('İlahi Oran') kitabını bastı. Pacioli'nin bu oranı sanatçılara güzellik reçetesi diye önerdiği sık söylenir; oysa önerdiği, Vitruvius'un tam sayı oranlarıydı. Leonardo'nun Mona Lisa'da ya da Vitruvius Adamı'nda φ kullandığını gösteren bir belge de yoktur. Dalgayı asıl büyüten 1854'tür: Adolf Zeising, altın oranı doğada ve sanatta 'güzelliğe ve bütünlüğe yönelişin' evrensel yasası ilan etti; Parthenon, piramit ve yüz iddialarının çoğu bu dalgayla yayıldı. Kanıt ne diyor? George Markowsky 1992'deki 'Altın Oran Hakkındaki Yanılgılar' makalesinde bunları tek tek sınadı: Parthenon'un (MÖ 447–432) mimarlarının φ'yi hedeflediğine dair belge yok; ünlü çizimde yapının bir bölümü altın dikdörtgenin dışında kalıyor, ölçüler kaynaktan kaynağa değişiyor. İnsan bedeninde de durum aynı: parmak kemiklerinin oranı kişiden kişiye çok değişir ve çoğu zaman φ'den belirgin biçimde farklıdır. 'En güzel dikdörtgen' iddiası Gustav Fechner'in 1876 dolayındaki deneylerine dayanır; Fechner altın orana yakın dikdörtgenlere bir eğilim bulmuştu, sonraki dikkatli sınamalar ise en iyi ihtimalle sonuçsuz kaldı.",
    "Peki gerçek nerede? Bitkilerin yaprak ve tohum diziliminde: büyüme noktasında her yeni taslak, öncekilerin en az engellediği yerde belirir; bu yerel kural çoğu bitkide ardışık taslakları <strong>altın açıya</strong> (137,5°) yakın bir dönmeyle dizer ve sarmal sayıları Fibonacci sayıları çıkar. Penrose döşemelerinde ve 1982'de keşfedilen yarı kristallerde: beş katlı simetri taşıyan yapılar φ'yi de taşır. Ve bilgisayar biliminde: Öklid'in bölme algoritması en çok adımı ardışık iki Fibonacci sayısında atar; AVL ağacının en kötü yüksekliği φ ile ölçülür. Altın oran süslemenin değil, kendine benzerliğin sayısıdır."
  ],
  "core": [
    {
      "heading": "Bir kesimin iki yüzü",
      "body": "İlk dikdörtgenin uzun kenarına x diyelim. Bir birimlik kareyi çıkarınca geriye 1 ile x − 1 kenarları kalır. 1 ile 2 arasındaki x değerlerinde küçük dikdörtgenin uzun kenarı artık 1 olur.",
      "more": "Aşırı ve orta oran: çubukta ve beşgende",
      "further": [
        "<strong>Aşırı ve orta oran: çubukta ve beşgende</strong> Uzunluğu 1 olan bir çubuğu a (büyük) ve b (küçük) diye ikiye ayır. Öklid'in istediği şudur: bütünün büyüğe oranı, büyüğün küçüğe oranına eşit olsun, (a + b)/a = a/b. Bu ortak orana x dersen x = 1 + 1/x, yani <strong>x² = x + 1</strong> çıkar; pozitif kökü φ'dir ve kesim a = 1/φ = 0,618034… noktasına düşer. Kesimi sağa kaydırdıkça a/b hep büyür, (a + b)/a hep küçülür; biri artan, öteki azalan iki oran yalnızca tek bir yerde buluşabilir. Sayfanın A bölümü bunu ölçtürür: a = 0,7'de oranlar 2,333333 ve 1,428571'dir, altın kesimde ikisi de 1,618034 olur. Aynı oran düzgün beşgende hazır durur (C bölümü): bir kenar ile iki köşegenin oluşturduğu 36°–72°–72° üçgeninde taban açılarından birini ikiye bölünce içinde küçük bir kopyası belirir; kenara s, köşegene d dersen benzerlik d/s = s/(d − s) verir, bu da aynı denklemdir. Köşegenler birbirini yine bu oranda keser ve ortada φ² kat küçük yeni bir beşgen bırakır; yıldız bu yüzden kendi içinde sonsuza kadar yinelenir. Formülün söylediği şey basit ama derindir: φ'nin karesi kendisinden bir fazla, tersi kendisinden bir eksiktir ve bunu yapan başka pozitif sayı yoktur.",
        "φ = (1 + √5)/2 ≈ 1,618034;  d/s = 2·cos 36° = φ",
        "1/φ = φ − 1 ≈ 0,618 ve φ² = φ + 1 ≈ 2,618: aynı ondalık basamaklar, üç farklı sayı.",
        "<strong>Kendine benzerlik bıçak sırtındadır</strong> Kenarları r : 1 olan bir dikdörtgenden, kısa kenarı kadar bir kare kes. Kalan parçanın kenarları 1 ve r − 1'dir; r 2'den küçükse uzun kenarın kısaya oranı 1/(r − 1) olur. 'Kalan parça bütünün küçük kopyası olsun' dersen r = 1/(r − 1), yani yine r² = r + 1 çıkar: tek çözüm φ'dir. Buraya kadarı bilinen hikâye. Daha az anlatılanı şu: bu denge <strong>kararsızdır</strong>. f(r) = 1/(r − 1) dönüşümünün türevi f′(r) = −1/(r − 1)², φ'de tam −φ²'dir. Başlangıç oranı φ'den δ kadar şaşıyorsa bir kare sonra sapma yaklaşık −2,618·δ olur: işaret değiştirir ve büyür. 'Yaklaşık altın' bir dikdörtgen bu yüzden birkaç kare sonra kendini ele verir; 1,618034 de, 8/5 de. Üstelik her ondalık sayı rasyoneldir ve rasyonel oranlı bir dikdörtgende kare kesme sonlu adımda tam bir kareyle biter: 8/5 için oranlar 1,6 → 1,666667 → 1,5 → 2 → 1 diye gider, beşinci kare son parçayı yutar. Bu, Öklid'in en büyük ortak bölen algoritmasının resmidir; her boydan kaç kare kesildiği, oranın sürekli kesir terimlerini verir. φ'de her boydan tam bir kare kesilir ve iş hiç bitmez: kenarların ortak bir ölçüsü yoktur, oran irrasyoneldir.",
        "r → 1/(r − 1);  sabit nokta r = φ,  f′(φ) = −φ² ≈ −2,618",
        "|f′| > 1 olduğundan sabit nokta iticidir: sapma her karede işaret değiştirir ve yaklaşık 2,618 katına çıkar."
      ]
    },
    {
      "heading": "Biçimin değişmediği yer",
      "body": "İlk oran x, ikinci oran 1 ÷ (x − 1). Bu sayıları eşitlersen x² = x + 1 elde edersin. İki kökten yalnız pozitif olan uzunluk oranı olabilir. Değeri yaklaşık 1,618’dir.",
      "more": "Sürekli kesir: 'en irrasyonel' ne demek?",
      "further": [
        "<strong>Sürekli kesir: 'en irrasyonel' ne demek?</strong> φ = 1 + 1/φ eşitliğinde sağdaki φ'nin yerine yine aynı ifadeyi koy ve bunu sonsuza dek sürdür: φ = 1 + 1/(1 + 1/(1 + …)), kısaca [1; 1, 1, 1, …]. Açılımı bir yerde kesince elde edilen kesirlere <strong>yakınsak</strong> denir: 1/1, 2/1, 3/2, 5/3, 8/5, 13/8… yani ardışık Fibonacci sayılarının oranları (F<sub>n+1</sub> = F<sub>n</sub> + F<sub>n−1</sub>). Bir p/q kesrinin başarısını paydasına göre tartmak için hatayı q² ile çarparız. Binet formülünden F<sub>n+1</sub> − φ·F<sub>n</sub> = (−1/φ)<sup>n</sup> çıkar; buradan q = F<sub>n</sub> için q²·|φ − p/q| = F<sub>n</sub>/φ<sup>n</sup> = (1 − (−1/φ²)<sup>n</sup>)/√5 bulunur. Bu sayı bir üstünde bir altında salınarak <strong>1/√5 ≈ 0,447214</strong>'e yaklaşır. Hurwitz teoremi, her irrasyonel sayının q²·hata değeri 1/√5'ten küçük sonsuz sayıda kesri olduğunu söyler; φ bu sınıra yapışır ve sabitin daha da küçültülmesine izin vermeyen sayıdır. Genel kural, ölçekli hatanın kabaca 1/a<sub>k+1</sub> olmasıdır: bir sonraki terim ne kadar büyükse kesir o kadar iyidir. π = [3; 7, 15, 1, 292, …] açılımında 292'den hemen önceki 355/113 için bu değer 0,003406'dır. φ'nin terimleri ise olabilecek en küçük sayı olan 1'dir. 'En irrasyonel' sözünün kesin anlamı budur: kesirlerle en zor yaklaşılan sayı.",
        "F<sub>n</sub> = (φ<sup>n</sup> − (−1/φ)<sup>n</sup>)/√5  ⇒  q²·|φ − F<sub>n+1</sub>/F<sub>n</sub>| = F<sub>n</sub>/φ<sup>n</sup> → 1/√5",
        "Binet formülü ve sonucu. Hata her adımda işaret değiştirir ve φ² ≈ 2,618 kat küçülür; terim başına yalnızca 2·log₁₀φ ≈ 0,418 ondalık basamak kazanılır."
      ]
    },
    {
      "heading": "Yakınlık ve eşitlik",
      "body": "Cetvelin gösterebildiği son basamakta iki değer aynı görünebilir. Kesimi tekrarladığında küçük bir fark büyüyebilir. Tam benzerliği göstermek için ilk ölçü yerine oranların sağladığı denkleme dön.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Logaritmik sarmal: sabit açı, sonlu yol</strong> Altın dikdörtgenden kareleri sırayla kesersen kalan dikdörtgenler bir noktaya doğru daralır: <strong>kutup</strong>. Kutbun çevresinde dönen ve her çeyrek turda yarıçapı φ katına çıkan pürüzsüz eğri <strong>altın sarmal</strong>dır; tam turda büyüme φ⁴ ≈ 6,854102'dir. Bu eğri <strong>logaritmik sarmal</strong> ailesinin bir üyesidir: açı eşit adımlarla artarken yarıçap eşit <em>katlarla</em> büyür, r = a·e<sup>bθ</sup>. Türevi dr/dθ = b·r olduğundan yarıçap ile teğet arasındaki ψ açısı her noktada aynıdır: tan ψ = r/(dr/dθ) = 1/b. Altın sarmalda b ≈ 0,306349 ve ψ ≈ 72,9676°'dir; ama sabit açı altın sarmala özgü değildir, ailenin her üyesinde vardır. Üyeleri birbirinden tek bir sayı ayırır: tam turdaki büyüme g = e<sup>2πb</sup>. İkinci şaşırtıcı özellik uzunluktur: eğri kutbun çevresinde sonsuz kez dolanır, ama kutba kadar olan yolu sonludur, r·√(1 + b²)/b (çözümlü örnek). Karelere çizilen çeyrek çemberler ise bu eğrinin iyi bir taklididir, kendisi değil: bağlantı noktalarında tam üstüne oturur, aralarda yarıçapça en çok +%1,109 ve −%1,097 şaşar. Jakob Bernoulli bu eğriye 'spira mirabilis' dedi ve mezar taşına kazınmasını istedi; Basel'deki taşta ise ustanın kazıdığı, kolları eşit aralıklı bir Arşimet sarmalı durur.",
        "r(θ) = a·e<sup>bθ</sup>,  g = e<sup>2πb</sup>,  tan ψ = 1/b;  altın sarmal: b = ln φ/(π/2) ≈ 0,306349",
        "Büyütmek, eğriyi döndürmekle aynı şeydir; 'Sarmallar' sekmesinde log₁₀(r / r₀) grafiğinin bir doğru çıkması bunun resmidir.",
        "<strong>Altın açı: ışınlardan kurtulmanın yolu</strong> Tam turu altın oranda bölersen küçük parça 360°/φ² ≈ 137,508° olur: <strong>altın açı</strong>. Her yeni tohumu bir öncekinden α kadar döndürüp merkezden √n ile orantılı uzağa koyan basit model (Vogel, 1979) bir ayçiçeği başını şaşırtıcı bir sadakatle çizer; yeter ki α iyi seçilsin. α turun basit bir kesriyse, örneğin 90° = 1/4 tur, tohumlar dört ışına yığılır ve araları boş kalır. α/360 bir kesre yalnızca <em>yakınsa</em> ışınlar kıvrılıp kollara dönüşür ama boşluk kapanmaz: 137,3° için α/360 = 0,38139 sayısı 8/21 = 0,38095'e fazla yakındır ve 21 kol belirir. Çare, hiçbir kesre fazla yaklaşmayan bir sayıdır: 1/φ²'nin sürekli kesri [0; 2, 1, 1, 1, …] diye birlerle sürer. Altın açıda 34 adım sonraki tohum 13 tam turun yalnızca 4,7° gerisine, 55 adım sonraki 21 turun 2,9° ilerisine düşer; göz bu yakın komşuları birleştirip 34 ve 55 sarmal görür. Dürüst olmak gerekirse altın açı bu işi gören tek açı değildir: sürekli kesri sonunda hep 1'lerle süren her açı iyi paketler. 99,502° bunlardan biridir ve Fibonacci yerine Lucas sayılarını (29 ve 47) verir. Bitki de açıyı 'seçmez'; açı, yeni taslağın en az kalabalık yerde belirmesi kuralının sonucudur.",
        "α = 360°/φ² = 360°·(2 − φ) ≈ 137,5078°",
        "1/φ² ≈ 0,381966'nın yakınsakları 1/2, 1/3, 2/5, 3/8, 5/13, 8/21, 13/34, 21/55…: paydalar, tohum sayısı arttıkça sırayla beliren sarmal sayılarıdır.",
        "<strong>Sonsuz tur, sonlu yol: altın sarmalın kutba kalan uzunluğu</strong>",
        "Altın sarmal r(θ) = a·e<sup>bθ</sup> her çeyrek turda φ kat büyür. Sayfanın 'Sarmallar' sekmesinde uzunluk birimi ilk karenin kenarıdır ve 'Ölçüm noktası' 2 iken nokta kutuptan r = 0,459506 birim uzaktadır. (a) b sabitini ve yarıçap ile teğet arasındaki ψ açısını bul. (b) Bu noktadan kutba kadar eğri boyunca gidilecek yolu hesapla. (c) Bu yolun ne kadarı ilk çeyrek turda harcanır?",
        "Büyüme koşulu: r(θ + π/2)/r(θ) = e<sup>bπ/2</sup> = φ ⇒ b = ln φ/(π/2) = 0,481212/1,570796 = 0,306349 rad⁻¹. Tam turda büyüme e<sup>2πb</sup> = φ⁴ = 6,854102.",
        "Açı: kutupsal koordinatlarda teğetin yarıçapla yaptığı açı tan ψ = r/(dr/dθ) ile verilir. dr/dθ = b·r olduğundan tan ψ = 1/b = 3,264251 ve ψ = 72,9676°; θ'ya bağlı değildir.",
        "Yay elemanı: ds = √(r² + (dr/dθ)²) dθ = r·√(1 + b²) dθ. Kutba gitmek θ → −∞ demektir; has olmayan integral yakınsar, çünkü e<sup>bθ</sup> sıfıra gider: s = ∫<sub>−∞</sub><sup>θ₀</sup> a·e<sup>bθ</sup>·√(1 + b²) dθ = r(θ₀)·√(1 + b²)/b. Aynı sonuç s = r/cos ψ diye de yazılır.",
        "Sayılar: √(1 + b²) = 1,045873; √(1 + b²)/b = 3,413991. s = 0,459506 birim × 3,413991 = 1,568749 birim.",
        "İlk çeyrek tur: bir çeyrek tur içeride yarıçap, dolayısıyla kalan yol φ kat küçüktür: 1,568749/φ = 0,969540 birim. Aradaki fark ilk çeyrek turun uzunluğudur: 1,568749 − 0,969540 = 0,599209 birim, yani toplamın 1 − 1/φ = 1/φ² ≈ %38,2'si. Sonraki çeyrek turlar 1/φ oranlı bir geometrik dizi oluşturur ve toplamları kalan %61,8'i verir.",
        "Yarıçap 0,459506 birimken eğri boyunca kutba kalan yol 1,568749 birimdir. Yarıçap ile teğet arasındaki açı 72,9676° olarak sabit kalır. İçeri doğru bir çeyrek turdan sonra yolun 1/φ kadarı kalır. İlk çeyrek tur bu nedenle toplamın yaklaşık %38,2’sini götürür. Eşit açılı dönüşlerde eşit uzunluklar yürünmez."
      ]
    }
  ],
  "lab": {
    "intro": "Kesimden sonra oran farkının nasıl büyüdüğünü izle. Sarmalda ve tohum düzeninde hangi ölçünün değiştiğini ayrıca belirle.",
    "experiments": [
      {
        "title": "Ölçüyü tekrarla",
        "predict": "Altı basamaklı bir oranla başlarsan tekrarlanan kesimler aynı görünümü korur mu?",
        "do": "İlk sekmede 'Sekmeyi sıfırla'ya bas ve A bölümündeki kartları oku. 'Altın kesim: 0,618034' düğmesine bas; ardından 'İkiye bölme adımı n' kaydırıcısını 10'dan 20'ye, sonra 40'a götür. B bölümünde 'Başlangıç oranı' menüsünden '1,618034 (altı basamağa yuvarlanmış)' seç, 'Kesilen kare sayısı'nı 14 yap ve tablonun 'Oran − φ' sütununu yukarıdan aşağı izle. Sonra menüden sırayla '8/5 = 1,6 (Fibonacci kesri)' ve 'φ = (1 + √5)/2 (tam değer)' seç.",
        "observe": "a = 0,7'de oranlar 2,333333 ve 1,428571; altın kesimde ikisi de 1,618034, kalan fark 1,07 × 10⁻⁷. İkiye bölmede hata n = 10'da 0,000358 (sınır 0,000488), n = 20'de 1,03 × 10⁻⁷ (sınır 4,77 × 10⁻⁷), n = 40'ta 1,90 × 10⁻¹³ (sınır 4,55 × 10⁻¹³). Yuvarlanmış dikdörtgende sapma 1,13 × 10⁻⁸ ile başlar, işaret değiştirerek büyür; 12. karede 0,001167, 14. karede 0,008024 olur, son oran 1,626058'dir. 8/5'te oranlar 1,600000 → 1,666667 → 1,500000 → 2,000000 → 1,000000 diye gider ve 5. adımda 'tam kare: bitti' yazar. Tam φ'de 14 karenin hepsinde oran 1,618034 kalır; son sapma 3,86 × 10⁻¹¹.",
        "explain": "İki orandan biri artarken öteki azalır; tek noktada buluşurlar ve o nokta irrasyoneldir, hiçbir ondalık kutu farkı tam sıfır yapamaz. İkiye bölme aralığı her adımda yarılar: hata sınırı 2<sup>−(n+1)</sup>'dir, on adım yaklaşık üç basamak kazandırır. Dikdörtgende φ, r → 1/(r − 1) dönüşümünün itici sabit noktasıdır; sapma her karede −φ² ≈ −2,618 ile çarpılır: 1,13 × 10⁻⁸ × 2,618¹² ≈ 0,0012. Tam φ satırındaki 10⁻¹¹'lik artık da aynı büyümedir; orada büyüyen, bilgisayarın 10⁻¹⁶ mertebesindeki yuvarlama hatasıdır. Altın dikdörtgen kesin bir matematik nesnesidir; ondalık sayıyla ona ancak yaklaşılır.",
        "id": "deney-alti-basamak-yeter-mi-kesim-ve-kararsiz-dikdortgen"
      },
      {
        "title": "Kesirlerin hatası",
        "predict": "Altın oran ve π için payda büyüdükçe ölçekli hata aynı biçimde mi değişir?",
        "do": "İlk sekmenin D bölümünde 'Terim sayısı' 12 ve 'Sayı x' menüsünde φ seçiliyken tablonun 'q² · hata' sütununu ve dört kartı oku. Menüden π'yi seç, 355/113 satırını bul. Sonra e ve √2'yi dene. Son olarak 'Kendi ondalık sayın'ı seç; kutuda 1,618 yazsın.",
        "observe": "φ: [1; 1, 1, 1, …]; ölçekli hata 0,618034; 0,381966; 0,472136; … diye salınıp 0,447209'a varır (1/√5 = 0,447214). Sınırın altında 6 / 12 yakınsak, terim başına 0,4179 basamak (kuram 0,4180); son satır 233/144, hata 2,16 × 10⁻⁵. π: [3; 7, 15, 1, 292, …]; 355/113 satırında hata 2,67 × 10⁻⁷, q²·hata 0,003406; kartlarda 7 / 12 ve 0,7485 basamak. e: 4 / 12 ve 0,9387 basamak. √2: [1; 2, 2, 2, …], ölçekli hata 0,353553'e oturur, 12 / 12. 1,618 yazınca açılım 12 terimde biter: tabloda on bir tane 1'in ardından bir 5 gelir, son yakınsak 809/500, hata 0.",
        "explain": "Paydası 113 olan 355/113 π'ye 2,67 × 10⁻⁷ kadar yaklaşır; paydası daha büyük olan 233/144 ise φ'ye ancak 2,16 × 10⁻⁵ kadar: yaklaşık 80 kat kötü. Sebep bir sonraki terimdir: ölçekli hata kabaca 1/a<sub>k+1</sub>'dir ve π'de 355/113'ün ardından 292 gelir. φ'de büyük terim hiç gelmez; q²·hata Hurwitz sınırı 1/√5'e bir üstten bir alttan yapışır. √2'nin terimleri 2 olduğundan sabiti daha küçüktür: 1/(2√2) ≈ 0,353553. Yazdığın 1,618 rasyoneldir; sondaki 5, 'buradan ötesi φ değil' diyen terimdir. 'En irrasyonel' sözü basamakların düzensizliğini değil, kesirle yaklaşmanın zorluğunu ölçer.",
        "id": "deney-mi-daha-inatci-mi"
      },
      {
        "title": "Çeyrek turu ölç",
        "predict": "Her logaritmik sarmal bir çeyrek turda aynı oranda mı büyür?",
        "do": "'02 · Sarmallar' bölümünde 'Sekmeyi sıfırla'ya bas ve altı kartı oku. 'Ölçüm noktası' kaydırıcısını 0'a, sonra 8'e götür; ψ ile 'Kutba kadar yay uzunluğu' kartlarını izle. Noktayı yeniden 2'ye getir ve 'Nautilus benzeri: g = 3' düğmesine bas; ardından noktayı 6'ya taşı. Son olarak 'Büyüme g, altı basamağa kadar' kutusuna 6,854 yaz.",
        "observe": "Altın sarmalda büyüme çeyrek turda 1,618034, tam turda 6,854102; ψ = 72,9677°. Nokta 0'dan 8'e giderken ψ aynı kalır; yay uzunluğu 4,107035 birimden (nokta 0) 1,568748'e (nokta 2; kuram 1,568749, fark −%0,000079) ve 0,087423'e (nokta 8) iner. Çeyrek çember sapması +%1,109 / −%1,097. g = 3'te çeyrek turda büyüme 1,316074, ψ = 80,0822°; yay nokta 2'de 4,032552, nokta 6'da 1,344184. Durum satırına göre bir tur sonra altın sarmalın yarıçapı bununkinin 2,284701 katı olur. Kutuya 6,854 yazınca çeyrek tur kartı 1,618028 gösterir; durum satırı 'φ = 1,618034 değil' der: sayfa bu sarmalı altın saymaz.",
        "explain": "Sabit ψ altın sarmalın değil, her logaritmik sarmalın imzasıdır: tan ψ = 1/b noktanın yerine değil, yalnızca büyüme hızına bağlıdır. Altın olan, çeyrek turda tam φ kat büyüyen tek üyedir. Yol sonludur, çünkü içeri doğru her çeyrek tur bir öncekinden aynı oranda kısadır; uzunluklar yakınsak bir geometrik seri oluşturur ve toplam r·√(1 + b²)/b eder. Yarıçapla orantılı olduğundan g = 3'te bir tur içeride üçte birine iner: 4,032552 / 3 = 1,344184. g = 3 bir öğretim değeridir; sayfa da bu defter de belirli bir kabuk ölçümüne dayanmıyor, gerçek kabuklarda sayı türe ve bireye göre değişir.",
        "id": "deney-logaritmik-ama-altin-degil"
      },
      {
        "title": "Açıyı az değiştir",
        "predict": "Tohumlar arasındaki açıyı çok az değiştirmek görünür sıraların sayısını etkiler mi?",
        "do": "'03 · Yaprak dizilimi' bölümünde 'Sekmeyi sıfırla'ya bas (α = 137,508°, n = 500). Sırayla '137,3°', '90° (1/4 tur)', '144° (2/5 tur)' ve '99,502° (Lucas)' düğmelerine bas; her seferinde 'Bulunan sarmal aileleri' ile 'Paketleme ölçüsü Q' kartlarını oku. 'Altın açı: 137,508°' düğmesiyle geri dön ve 'Tohum sayısı n'yi 50, 100, 200 ve 1000 yap. Sonra n = 500'e dön, tarama bitince 'Taramada en iyi açı' kartına bak.",
        "observe": "Altın açıda aileler 34 ve 55, Q = 0,8411. 137,3°'de tohumlar 21 kola toplanır (kart '21 kol (ikinci aile zayıf: 97)' yazar) ve Q 0,5773'e düşer; durum satırı nedenini verir: α/360 = 0,38139, 8/21 = 0,38095 kesrine fazla yakın. 90°'de '4 ışın' ve Q = 0,0471; 144°'de '5 ışın' ve Q = 0,0588. 99,502°'de aileler 29 ve 47 (ardışık Lucas sayıları), Q = 0,8262. Altın açıda n = 50, 100, 200 ve 1000 için çiftler 8 ve 13, 13 ve 21, 21 ve 34, 55 ve 89 olur; Q hep 0,8411 kalır. n = 500'de taramanın en iyi açısı 137,518°'dir (Q = 0,8414): altın açıdan 0,010° ötede.",
        "explain": "α turun p/q katıysa her q tohumda aynı yöne dönülür: q ışın, aralarında boşluk. Altın açının sürekli kesri birlerle gittiğinden hiçbir kesre 'fazla' yaklaşmaz. Dürüst kısım: Q yalnızca en dar aralığa bakar ve altın açıda bu aralık merkezdeki 1. ve 4. tohumun arasındadır; Q bu yüzden n ile değişmez. Açıyı azıcık büyütmek o çifti açar, tepe de sonlu n'de altın açının hemen yanına düşer (n = 50'de 137,580°, n = 1000'de 137,512°). Sayfa 'tek en iyi açı' göstermez; gösterdiği, basit kesirlerden uzak durmanın değeridir. Vogel modeli yalnızca geometridir; bitki en iyileme yapmaz.",
        "id": "deney-0-2-derecenin-bedeli"
      }
    ]
  },
  "wow": [
    {
      "title": "137,5° ve bitkisiz ayçiçeği",
      "body": "Ayçiçeği başında gözün seçtiği sarmallar çoğunlukla iki yönde 34 ve 55, büyük başlarda 55 ve 89 ya da 89 ve 144 tanedir: ardışık Fibonacci sayıları. 1992'de Stéphane Douady ve Yves Couder bunu bitkisiz tekrarladı: silikon yağı dolu bir kabın ortasına düzenli aralıklarla bıraktıkları manyetik sıvı damlacıkları birbirini itip kenara doğru sürüklendi; damlatma yeterince sıklaşınca ardışık damlalar arasındaki açı kendiliğinden 137,5°'ye oturdu. Fibonacci bitkinin bilgisi değil, 'en boş yere yerleş' kuralının sonucuydu."
    },
    {
      "title": "Mil-kilometre çevirmek için Fibonacci yeter",
      "body": "1 mil = 1,609 km, φ = 1,618; fark yalnızca binde beş. Bu yüzden ardışık iki Fibonacci sayısı neredeyse bir mil-kilometre tablosudur: 5 mil ≈ 8 km, 8 mil ≈ 13 km, 55 mil ≈ 89 km (gerçek değer 88,5 km). İngiltere'de bir yol levhasını kafadan kilometreye çevirmek için dizinin bir sonraki terimine atlamak yeter. Bu bir doğa yasası değil, hoş bir rastlantıdır: milin uzunluğunu φ belirlemedi."
    },
    {
      "title": "İmkânsız kristal, Nobel ve φ",
      "body": "8 Nisan 1982 sabahı Dan Shechtman, bir alüminyum-mangan alaşımının elektron kırınım deseninde beş katlı simetriyle uyumlu, on noktalı halkalar gördü. Ders kitaplarına göre kristaller bunu yapamazdı; bulgusunu savunurken araştırma grubundan ayrılması istendi. Desen, Roger Penrose'un 1970'lerde bulduğu iki parçalı döşemenin akrabasıydı: o döşemede uçurtma ve ok parçalarının sayı oranı φ'dir ve yarı kristallerde atomlar arası kimi uzaklıkların oranı da altın orana bağlıdır. Shechtman 2011 Nobel Kimya Ödülü'nü aldı; 'yarı kristal' artık bir madde sınıfının adı."
    }
  ],
  "worked": {
    "title": "Bir kapağa iki bakış",
    "prompt": "Uzun kenarı 1,6 ve kısa kenarı 1 olan kapaktan kare çıkarınca oran artar mı?",
    "steps": [
      "Kalan genişlik 1,6 − 1 = 0,6 birim.",
      "Çevrilen parçanın uzun kenarı 1, kısa kenarı 0,6 birim.",
      "Yeni oran 1 ÷ 0,6 ≈ 1,667. Bu ilk orandan biraz büyük."
    ],
    "result": "Kalan parçayı aynı yüksekliğe getirirsen ucu ilk kapağın biraz dışına taşar."
  },
  "misconceptions": [
    {
      "myth": "Parthenon, piramitler, Mona Lisa ve insan bedeni altın orana göre kurulmuştur.",
      "truth": "Hiçbiri için yapanın φ'yi hedeflediğini gösteren belge yoktur; iddialar, istenen oranı veren ölçüm noktalarını sonradan seçmeye dayanır (Markowsky, 1992). Büyük Piramit'te yan yüz yüksekliğinin taban yarısına oranı 1,62'ye yakındır; ama bunu Mısırlıların eğim ölçüsü de açıklar: 14 birim yükseliş, 11 birim yatay (√(1 + (14/11)²) ≈ 1,619). 1,6 dolayında bir sayıya ulaşmak kolaydır: paydası 10'u geçmeyen kesirlerden ikisi φ'nin ±%2, beşi ±%5 yakınındadır. Kanıt, ölçüm kuralını ve toleransı ölçmeden önce koymayı ister. Le Corbusier'nin Modulor'u gibi bilinçli tasarımlar 20. yüzyıla aittir."
    },
    {
      "myth": "Nautilus kabuğu bir altın sarmaldır.",
      "truth": "Kabuk logaritmik bir sarmaldır, bu doğru; ama altın sarmal değildir. Altın sarmal çeyrek turda φ ≈ 1,62 kat, tam turda 6,85 kat büyür. Kabuk ölçümleri bunu desteklemez: kabukların açıları altın sarmalınkinden genellikle belirgin biçimde farklıdır. Sayfadaki 'Nautilus benzeri: g = 3' düğmesi daha yavaş büyüyen bir sarmalı göstermek için seçilmiş bir öğretim değeridir, belirli bir kabuğun ölçümü değildir (çeyrek turda 1,316 kat, ψ ≈ 80,1°); iki eğriyi üst üste koyduğunda bir tur dolmadan ayrılırlar. Logaritmik sarmal, biçimini bozmadan büyüyen her şeyin eğrisidir; çarpanın φ olması gerekmez."
    },
    {
      "myth": "1,618 altın orandır; yeterince basamak yazarsan ya da Fibonacci dizisinde yeterince ilerlersen fark kalmaz.",
      "truth": "Hiçbir zaman. φ irrasyoneldir; ne bir ondalık sayı ne de iki tam sayının oranı ona eşit olabilir. Fibonacci oranları bir alttan bir üstten yaklaşır (1,5; 1,667; 1,6; 1,625; …) ve fark her adımda yaklaşık 2,6 kat küçülür ama sıfır olmaz. Farkın önemsiz olduğunu düşünüyorsan kare kesme sınavına bak: altı basamağı doğru 1,618034 oranlı dikdörtgen, 14 kare sonra 1,626058 oranlı bir parça bırakır; 8/5 oranlı olan beşinci karede tükenir. Yalnızca tam φ kendi kopyasını bırakmayı sürdürür."
    },
    {
      "myth": "Bitkiler Fibonacci sayılarını 'bilir' ve en iyi paketlemeyi veren tek açıyı seçer.",
      "truth": "Bitki sayı saymaz, en iyileme de yapmaz. Büyüme noktasında yeni taslak, oksin hormonunun öncekiler tarafından en az tüketildiği yerde belirir; bu yerel kural çoğu zaman 137,5°'ye yakın açıyı, o da Fibonacci sayılarını doğurur. Altın açı 'tek en iyi' de değildir: sayfada 500 tohum için tepe 137,518°'dedir, 99,502° de neredeyse aynı kalitede paketler. Kural her zaman da tutmaz: 2016'da yayımlanan, 657 ayçiçeği başının sayıldığı gönüllü bilim çalışmasında sayımların çoğu Fibonacci sayısı çıktı; azımsanmayacak bir bölümü ise Lucas sayıları gibi akraba dizilere uydu ya da hiçbirine uymadı."
    }
  ],
  "glossary": [
    {
      "term": "Altın oran (φ)",
      "definition": "(1 + √5)/2 ≈ 1,618034; bir bütünün büyük parçaya oranının, büyük parçanın küçüğe oranına eşit olduğu bölme oranı; x² = x + 1 denkleminin pozitif kökü."
    },
    {
      "term": "Aşırı ve orta oran",
      "definition": "Öklid'in altın bölmeye verdiği ad: bütün büyük parçaya nasıl oranlanıyorsa, büyük parça küçüğe öyle oranlanır."
    },
    {
      "term": "Fibonacci dizisi",
      "definition": "1, 1, 2, 3, 5, 8, 13, …; her terimin önceki ikisinin toplamı olduğu dizi; ardışık terim oranları φ'ye yaklaşır."
    },
    {
      "term": "Sürekli kesir",
      "definition": "Bir sayıyı a₀ + 1/(a₁ + 1/(a₂ + …)) biçiminde iç içe kesirlerle yazma yolu; φ'ninki yalnızca birlerden oluşur: [1; 1, 1, 1, …]."
    },
    {
      "term": "Yakınsak",
      "definition": "Sürekli kesir açılımının bir yerde kesilmesiyle elde edilen p/q kesri; paydası q'yu geçmeyen kesirler içinde |q·x − p| farkını en küçük yapandır."
    },
    {
      "term": "Logaritmik sarmal",
      "definition": "Açı eşit adımlarla artarken yarıçapın eşit katlarla büyüdüğü eğri, r = a·e<sup>bθ</sup>; yarıçapla teğet arasındaki açı her noktada aynıdır."
    },
    {
      "term": "Altın açı",
      "definition": "360°/φ² ≈ 137,5°; tam turun altın oranla bölünmesindeki küçük parça, pek çok bitkide ardışık yaprak ya da tohum taslakları arasındaki dönme açısı."
    },
    {
      "term": "Filotaksi",
      "definition": "Bitkilerde yaprak, tohum ve dalların gövde ya da çiçek tablası üzerindeki dizilim düzeni."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede φ bir ikinci derece denklemin köküdür; Lineer Cebir dersinde bir <strong>özdeğer</strong>: Fibonacci adımı (F<sub>n+1</sub>, F<sub>n</sub>) → (F<sub>n+1</sub> + F<sub>n</sub>, F<sub>n+1</sub>), satırları (1, 1) ve (1, 0) olan 2×2 matrisle çarpmaktır ve bu matrisin karakteristik denklemi λ² = λ + 1, özdeğerleri φ ile −1/φ'dir. Matrisi köşegenleştirip n'inci kuvvetini almak Binet formülünü verir; büyük özdeğer büyümeyi, küçük olan ise oranların φ'ye yaklaşırkenki hatasını yönetir. Aynı yöntem Ayrık Matematik'teki her doğrusal yineleme bağıntısını, Diferansiyel Denklemler'deki sabit katsayılı denklemleri, nüfus modellerini ve Markov zincirlerini çözer. Sayılar Teorisi'nde φ, sürekli kesirlerin ve Diophantus yaklaşımının baş kahramanıdır: Hurwitz teoremi her irrasyonel α için |α − p/q| < 1/(√5·q²) koşulunu sağlayan sonsuz kesir olduğunu söyler ve √5 sabiti tam olarak φ yüzünden büyütülemez. Fibonacci oranlarının 1/(√5·F<sub>n</sub>²) büyüklüğündeki hatası tam bu sınıra dayanır; sayfanın D bölümündeki tablo bunu satır satır gösterir.",
      "Algoritma Analizi'nde φ en kötü durumun ölçüsüdür: Öklid algoritmasının adım sayısı için Lamé'nin 1844 tarihli sınırı ardışık Fibonacci sayılarından gelir (adım sayısı, küçük sayının basamak sayısının beş katını geçmez); n düğümlü bir AVL ağacının yüksekliği yaklaşık 1,44·log₂n'yi aşamaz ve 1,44 = 1/log₂φ'dir; Fibonacci yığınları adını buradan alır. Dinamik sistemlerde 'en irrasyonel' olmak bir dayanıklılık ölçüsüdür: Greene'in 1979'daki sayısal çalışması, frekans oranı altın oran olan düzenli yörüngenin, bozucu etki büyütüldüğünde en son parçalananlardan olduğunu gösterdi; KAM teorisi bu dayanıklılığın nedenini, oranın rasyonel sayılara ne kadar kötü yaklaştırılabildiğine bağlar. Katıhal fiziğinde ise Penrose döşemeleri ve yarı kristaller, periyodik olmadan düzenli olmanın φ ile nasıl mümkün olduğunu gösterir. Kalkülüs de payını alır: kutupsal koordinatlarda yay uzunluğu ve has olmayan integral, sarmalın sonsuz turunu sonlu bir yola sığdırır; kare kesme deneyindeki −φ² çarpanı ise yinelemeli dönüşümlerde sabit nokta kararlılığının (|f′| < 1 çekici, |f′| > 1 itici) ilk örneğidir."
    ],
    "topics": [
      "Lineer Cebir: özdeğerler ve köşegenleştirme",
      "Ayrık Matematik: doğrusal yineleme bağıntıları",
      "Sayılar Teorisi: sürekli kesirler ve Diophantus yaklaşımı",
      "Algoritma Analizi: Öklid, AVL, Fibonacci yığını",
      "Aperiyodik döşemeler ve yarı kristaller",
      "Kalkülüs II: kutupsal koordinatlarda yay uzunluğu, has olmayan integraller",
      "Dinamik sistemler: sabit nokta kararlılığı ve KAM teorisi"
    ]
  },
  "quiz": [
    {
      "question": "İlk kenarlar 1 ve 1,75. Kareden artan dikdörtgenin uzun kenarının kısa kenarına oranı nedir?",
      "options": [
        "3/4",
        "4/3",
        "7/4",
        "1/4"
      ],
      "answer": 1,
      "explanation": "Kalan kenarlar 1 ve 0,75 olduğundan oran 1 ÷ 0,75 = 4/3 olur."
    },
    {
      "question": "Logaritmik sarmalda bir noktadan kutba kalan yol r·√(1 + b²)/b'dir. Tam turda 3 kat büyüyen sarmalda bir noktadan kutba 4,03 birim yol var. Aynı sarmalda tam bir tur daha içerideki noktadan kutba ne kadar yol kalır?",
      "options": [
        "3,03 birim",
        "2,02 birim",
        "1,34 birim",
        "0,59 birim"
      ],
      "answer": 2,
      "explanation": "b sarmalın her yerinde aynıdır; kalan yol yalnızca r ile orantılıdır. Bir tur içeride yarıçap 3 kat küçüktür, yol da öyle: 4,03 / 3 ≈ 1,34 birim. Sayfada g = 3 iken ölçüm noktası 2 ve 6 tam bunu gösterir (4,032552 ve 1,344184). 0,59 birim, 6,85'e bölmenin sonucudur ve altın sarmal için doğru olurdu; yarıya inmek ya da 1 birim eksilmek ise çarpımsal büyümeyi toplamsal sanmaktır."
    },
    {
      "question": "Vogel modelinde aşağıdaki ıraksama açılarından hangisi tohumları düz ışınlara dizer?",
      "options": [
        "137,508°",
        "99,502°",
        "137,3°",
        "135°"
      ],
      "answer": 3,
      "explanation": "135°/360° = 3/8: açı turun tam bir kesridir, sekiz tohumda bir aynı yöne dönülür ve sayfa '8 ışın' yazar (Q = 0,0943). 137,3° bir kesre yalnızca yakındır (8/21); tohumlar ışına değil, kıvrık 21 kola toplanır. 137,508° ve 99,502°'nin sürekli kesirleri birlerle sürer; ikisi de düzgün paketler (Q = 0,8411 ve 0,8262), biri Fibonacci, öteki Lucas sayılarıyla."
    }
  ],
  "next": [
    {
      "href": "fibo.html",
      "title": "Fibonacci: Kareler, Alan ve Eğrilik",
      "why": "Fibonacci kenarlı kareleri döşe; çeyrek yayların eğriliğinin neden sıçradığını ve bu yüzden tam bir altın spiral olmadığını ölç."
    },
    {
      "href": "sierpinski-fraktali-peano-egrisi-altin-oran.html",
      "title": "Sierpiński, Peano ve Altın Oran Laboratuvarı",
      "why": "Üçüncü sekmede r → 1 + 1/r yinelemesini istediğin başlangıçtan çalıştır; işaretli hatayı ve ardışık hataların oranını adım adım izle."
    },
    {
      "href": "penrose-dosemesi.html",
      "title": "Penrose Döşemesi Laboratuvarı",
      "why": "Robinson üçgenlerini böl; iki türün sayı oranının φ'ye yaklaşmasını ve döşemenin neden ötelemeyle kendine çakışmadığını incele."
    },
    {
      "href": "fibo+pascal.html",
      "title": "Fibonacci ve Pascal: Aynı Döşemeyi İki Kez Say",
      "why": "Bir şeridi kısa ve uzun taşlarla döşe; Fibonacci sayılarının Pascal üçgeninin eğik köşegenlerinden nasıl çıktığını gör."
    }
  ],
  "sources": [
    {
      "title": "MacTutor · The Golden Ratio",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Golden_ratio/",
      "note": "Öklid'in aşırı ve orta oranından Mästlin'in 1597'deki ilk ondalık değerine, Kepler'e ve Ohm'un 1835 dipnotuna tarihçe (İngilizce)."
    },
    {
      "title": "Wikipedia · Golden ratio",
      "url": "https://en.wikipedia.org/wiki/Golden_ratio",
      "note": "Gehler, Barr ve Zeising'in rolü, Hurwitz eşitsizliği; Parthenon, piramit, beden ve güzellik iddialarını tartan 'Disputed observations' bölümü (İngilizce)."
    },
    {
      "title": "Wikipedia · Phyllotaxis",
      "url": "https://en.wikipedia.org/wiki/Phyllotaxis",
      "note": "Yaprak ve tohum diziliminin mekanizması: Hofmeister kuralı, oksin ve Douady–Couder'in kendiliğinden örgütlenme çalışması (İngilizce)."
    },
    {
      "title": "Nobel Prize · 2011 Kimya Ödülü basın duyurusu",
      "url": "https://www.nobelprize.org/prizes/chemistry/2011/press-release/",
      "note": "Dan Shechtman ve yarı kristallerin keşfi; 8 Nisan 1982 gözlemi ve altın oranla bağlantısı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kareyi çıkarınca aynı biçimi nasıl korursun?",
    "intro": "Bir defter kapağından kesebileceğin en büyük kareyi ayırdın. Artan parçayı çevirip büyüttüğünde tekrar aynı kapağı elde etmek istiyorsun. İlk kapağın boyunu nasıl seçersin?",
    "lens": "Kısa kenarı bir birim al. Sarı parça döndüğünde bir birimlik kenar artık uzun kenar mı, kısa kenar mı?",
    "practice": "Kalan parçayı ilk levhayla karşılaştır",
    "takeaway": "Sadece ölçüleri karşılaştırmak yerine iki kenarın oranını al. Kalan parçayı döndürmek oranı değiştirmez, ancak hangi kenarı hangisine böleceğini görmeni kolaylaştırır."
  },
  "moments": {
    "Altın oran": {
      "at": 900,
      "question": "Kare kesildikten sonra kalan parçayı döndürünce iki oran nasıl görünüyor?",
      "description": "Her iki oranda da yaklaşık 1,618 yazıyor. İlk dikdörtgenin biçimi küçülerek tekrarlanıyor."
    },
    "1,8": {
      "at": 900,
      "question": "Sarı parçanın oranı başlangıç oranından büyük mü?",
      "description": "Yeni oran 1 ÷ 0,8 = 1,25. İlk oran 1,8 olduğu için kalan şekil kareye daha yakın."
    }
  }
};
