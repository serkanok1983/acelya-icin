window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kristal-yapilar"] = {
  "predict": "Bir atomu köşeden seçmek yerine sarı küpün tam ortasından seçersen sağdaki sekiz dilimden kaçı o küpe ait olur?",
  "transfer": {
    "prompt": "Bu kez köşeler dışında yalnızca on iki ayrıtın tam ortasında birer atom merkezi var. Bir ayrıtı dört küp paylaşıyorsa hücreye kaç atom düşer?",
    "answer": "Köşeler yine toplam bir atom verir. Her ayrıtın katkısı dörtte bir olduğundan on iki ayrıt 12 × 1/4 = 3 atom ekler. Bu örnekte de toplam dört çıkar. Aynı sayı, aynı yerleşim demek değildir."
  },
  "slug": "kristal-yapilar",
  "title": "Kristal Yapılar: Küre İstiflerinden X Işını Desenlerine",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Kristal küpünü döndür. Köşedeki bir atomun kaç komşuya ait olduğunu bulup aynı kuralı yüzlere ve gövde merkezine uygula.",
  "hook": "Sekiz köşesinde de birer atom gördüğün küpte neden hücre başına tek atom düşebilir? Küp biçimindeki saydam kutuları arada boşluk bırakmadan üst üste ve yan yana dizdiğini düşün. Tam köşelerin birleştiği yere bir nokta koy. Kutuları tek tek sayarken aynı noktayı kaç kez işaretledin?",
  "bigIdea": "Bir kristalde aynı noktayı komşu hücreler tekrar tekrar gösterebilir. Atom merkezinin kaç hücreye ait olduğunu say. Her hücreye düşen <strong>payı</strong> bulmak için bir bütünü bu sayıya böl.",
  "story": [
    "1611'in yeni yılında Johannes Kepler, Prag'daki dostu ve zaman zaman hamisi olan Baron Wackher von Wackhenfels'e küçük bir risale armağan etti: <em>Strena seu de Nive Sexangula</em>, 'Yeni yıl armağanı ya da altı köşeli kar tanesi üzerine'. Sorusu basitti: kar taneleri neden hep altı köşelidir? Kepler cevabı küçük kürelerin düzenli istifinde aradı. Küre istiflerine merakı, Sir Walter Raleigh'in gülle yığınlarını saymak için formül istediği İngiliz matematikçi Thomas Harriot'la 1606'daki yazışmasından kalmıştı. Risalede, her kürenin on iki komşuyla sarıldığı istifin olabilecek en sıkı istif olduğunu yazdı, ama kanıtlayamadı; bu tek cümle matematiğin en inatçı sorularından birine dönüştü. Kar tanesinde ise doğru yere bakmıştı: altıgenlik gerçekten küçük birimlerin düzenli dizilişinden gelir; yalnız bu birimler sıkı istiflenmiş küreler değil, hidrojen bağlarıyla altıgen halkalar kuran su molekülleridir. Kepler'in istifinin doluluğu, π/(3√2) ≈ 0.7405, sayfanın Birim hücre sekmesindeki grafikte en uzun iki çubuğun, FCC ile ideal HCP'nin ucunda yazar.",
    "Kristalin içini düşünmenin bir yolu da onu kırmaktı. Anlatılana göre rahip René Just Haüy bir kalsit kristalini elinden düşürdü ve parçaların hepsinin aynı eğik kutu biçiminde kırıldığını gördü. Efsane süslenmiş olabilir, ama 1784'te yayımladığı fikir sağlamdı: kristal, aynı biçim ve boydaki küçük blokların üç yönde istiflenmesidir ve her yüz bu blokların basamaklarıyla oluşur. Bu yüzden bir yüzün eksenleri kestiği uzaklıkların oranı küçük tam sayılardır; William Miller 1839'da her yüze bugün de kullandığımız üç tam sayılı (hkl) etiketini verdi. 1850'de Auguste Bravais, her noktasından bakınca çevresi aynı görünen üç boyutlu nokta dizilerinin yalnız 14 türü olduğunu yayımladı; 1890'ların başında Fedorov ile Schoenflies bu örgülere dönme, yansıma, vida ekseni ve kayma düzlemi simetrilerini ekleyerek 230 uzay grubunu birbirinden bağımsız saydı. Kristalografinin iskeleti, tek bir atom görülmeden kurulmuştu.",
    "Atomlara giden yol 1912'de Münih'te, Paul Ewald ile Max von Laue'nin İngiliz Bahçesi'ndeki bir sohbetinde açıldı. Laue, X ışınlarının dalga boyu atomlar arası uzaklık mertebesindeyse bir kristalin onlar için üç boyutlu bir kırınım ızgarası olacağını düşündü. Walter Friedrich ile Paul Knipping bir bakır sülfat kristalinin arkasına fotoğraf plağı koydu; plakta merkezdeki lekenin çevresinde düzenli lekeler belirdi. Aynı yıl Cambridge'de 22 yaşında, birinci yıl araştırma öğrencisi olan Lawrence Bragg, nehir kıyısında yürürken lekeleri çok daha basit okumanın yolunu buldu: her biri paralel atom düzlemlerinden bir yansımaydı ve yalnız 2d·sin θ = nλ sağlandığında güçlüydü. Babası William Henry Bragg, Leeds'te kristali hassas açılarla döndürüp yansımaların enerjisini ölçen bir aygıt kurdu. Lawrence 1913'te yayımladığı makalede kaya tuzunun yapısını çözdü; aynı yıl baba ile oğul elmasınkini yayımladı. Tuzda NaCl molekülü yoktu: her iyon altı zıt iyonla eşit uzaklıkta çevriliydi. Herkes ikna olmadı. Lawrence Eylül 1927'de <em>Nature</em>'da, tuzdaki sodyum ile klor eşitliğinin atomların çift çift eşleşmesinden değil bir 'satranç tahtası' düzeninden, yani geometriden geldiğini yazınca, kimyacı Henry Armstrong iki hafta sonra 'Zavallı sofra tuzu!' başlıklı bir mektupla karşılık verdi: 'Kimya ne satranç ne de geometridir.' Oysa baba ile oğul 1915 Nobel Fizik Ödülü'nü çoktan paylaşmıştı.",
    "Kristalin tanımı da yerinde durmadı. 8 Nisan 1982 sabahı ABD Ulusal Standartlar Bürosu'nda (bugünkü NIST) Dan Shechtman, hızla soğutulmuş bir alüminyum–mangan alaşımını elektron mikroskobunda inceledi ve her biri on parlak noktadan oluşan iç içe halkalar gördü. Kendi kendine İbranice 'Böyle bir yaratık olamaz' dedi, defterine de '10 Fold???' (on katlı???) yazdı. Periyodik bir örgüde bu olanaksızdır: kendini öteleyerek tekrarlayan bir desen yalnız 2, 3, 4 ya da 6 katlı dönme simetrisi taşıyabilir. Laboratuvarın başı ona bir kristalografi kitabı verip okumasını önerdi; Shechtman'ın sonradan anlattığına göre araştırma grubundan ayrılması da istendi. İki kez Nobel almış Linus Pauling en sert eleştirmenleri arasındaydı. Ama lekeler keskindi: atomlar düzenliydi, yalnız desen kendini hiç tekrarlamıyordu. Bu yapılara bugün <strong>kuvazikristal</strong> denir. Uluslararası Kristalografi Birliği 1992'de kristali 'kırınım deseni esasen kesikli olan her katı' diye yeniden tanımladı; Shechtman 2011 Nobel Kimya Ödülü'nü aldı. 2009'da Rusya'daki Khatyrka ırmağından alınmış örneklerde doğal bir kuvazikristal de bulundu."
  ],
  "core": [
    {
      "heading": "Tekrarlanan parçayı seç",
      "body": "Bir duvar kâğıdında aynı desenin nerede yeniden başladığını bulur gibi kristaldeki tekrarları ara. Birim hücreyi üç ayrı doğrultuda öteleyerek bütün kristali kurabilirsin. Buradaki küplerde her işaretli konumda tek atom bulunduğunu varsayıyoruz.",
      "more": "Örgü ve baz: kristalin tarifi",
      "further": [
        "<strong>Örgü ve baz: kristalin tarifi</strong> Bir kristali tarif etmek için iki şey yeter. <strong>Örgü</strong>, her noktasından bakınca çevresi aynı görünen sonsuz bir nokta dizisidir: içinde atom olmayan matematiksel bir iskelet. <strong>Baz</strong>, her örgü noktasına konan atom grubudur. Bakırda baz tek atomdur ve örgü yüzey merkezli kübiktir (kübik F). Elmasta aynı F örgüsünün her noktasına iki atom konur: biri noktanın üstüne, öbürü cisim köşegeninin dörtte biri ötesine. Kaya tuzunda da örgü F'dir, baz bir Cl⁻ ile bir Na⁺'dır. CsCl ise BCC değildir: köşedeki Cl⁻ ile merkezdeki Cs⁺ farklı iyonlar olduğundan merkez bir örgü noktası sayılmaz; örgü basit kübik, baz iki iyonludur. Simetrilerine göre yedi kristal sistemi ve yalnız 14 Bravais örgüsü vardır; sayfadaki yapıların hepsi kübik ve hekzagonal sistemlerdendir.",
        "R = n₁<strong>a</strong>₁ + n₂<strong>a</strong>₂ + n₃<strong>a</strong>₃",
        "n₁, n₂, n₃ tam sayılar; a₁, a₂, a₃ hücrenin kenar vektörleri. Kristaldeki her atom, bazdaki bir atomun böyle bir R vektörüyle ötelenmiş kopyasıdır.",
        "<strong>Hücreyi saymak: paylar, komşular, doluluk</strong> Hücrenin köşesindeki bir atom sekiz hücreye ortaktır, bu yüzden bir hücreye 1/8'i düşer; kenar ortasındaki 1/4, yüz merkezindeki 1/2, içerideki 1. Basit kübikte 8·1/8 = 1, BCC'de 8·1/8 + 1 = 2, FCC'de 8·1/8 + 6·1/2 = 4, elmasta 8·1/8 + 6·1/2 + 4 = 8 atom bulunur. Küreleri komşularına değene kadar şişirirsen <strong>temas koşulu</strong> r'yi a cinsinden verir: basit kübikte küp kenarı boyunca a = 2r, BCC'de cisim köşegeni boyunca a√3 = 4r, FCC'de yüz köşegeni boyunca a√2 = 4r. Kürelerin hücrede kapladığı pay, yani <strong>doluluk oranı</strong>, buradan tek satırda çıkar ve sert küre modelinde yalnız geometriye bağlıdır: hangi metal olursa olsun FCC yüzde 74, BCC yüzde 68, basit kübik yüzde 52, elmas yapı yüzde 34 doludur. Komşu sayısı da aynı sırayı izler: 12, 8, 6, 4. Aynı sayım yoğunluğu da verir: hücrenin kütlesi n atomun kütlesi, hacmi a³'tür.",
        "η = n·(4/3)πr³ / a³  ·  ρ = n·M / (N<sub>A</sub>·a³)",
        "FCC: n = 4, r = a√2/4 ⇒ η = π√2/6 ≈ 0.7405. BCC: n = 2, r = a√3/4 ⇒ η = π√3/8 ≈ 0.6802. M molar kütle, N<sub>A</sub> Avogadro sabiti."
      ]
    },
    {
      "heading": "Köşeden gövdeye geç",
      "body": "Bir köşenin altında dört, üstünde dört küp bulursun. Her biri o köşeyi sekizde bir payla sayar. Gövde merkezindeki atomu çevreleyen küp ise bu merkezi hiçbir komşusuyla paylaşmaz. Buradaki kesirler aynı atomu iki kez saymamızı önler.",
      "more": "Sıkı paket: ABC mi, AB mi?",
      "further": [
        "<strong>Sıkı paket: ABC mi, AB mi?</strong> Masaya bilyeleri olabildiğince sık dizersen her biri altı komşuyla çevrili bir altıgen katman elde edersin; düzlemin yüzde 90.69'u dolar. İkinci katman alttaki çukurların yarısına oturur (B). Üçüncü katman için iki seçenek vardır: ilk katmanın tam üstüne gelirse (A) ABAB… dizisi <strong>altıgen sıkı paketi</strong> (HCP), kalan çukurların üstüne gelirse (C) ABCABC… dizisi FCC'yi verir; FCC'nin (111) düzlemleri tam bu katmanlardır. İki istifte de katman aynı, katman aralığı aynı (√(2/3)·2r ≈ 0.8165·2r) ve her kürenin 12 komşusu vardır; doluluk da bu yüzden aynıdır, π/(3√2) ≈ 0.7405. Aslında A, B, C harflerinin art arda iki kez aynı gelmediği her dizi bu doluluğu verir; Kepler sanısı (bugün teorem) hiçbir düzenlemenin onu geçemeyeceğini söyler. İdeal HCP'de c/a = √(8/3) ≈ 1.633'tür; gerçek metaller bundan sapar: magnezyumda 1.624, çinkoda 1.856.",
        "c/a = 2·√(2/3) = √(8/3) ≈ 1.633",
        "c, iki A katmanı arasındaki uzaklık (iki katman aralığı); a, katmandaki komşu atomlar arası uzaklık, yani 2r."
      ]
    },
    {
      "heading": "Katmanları üst üste getir",
      "body": "Bir katmandaki eş bilyelerin arasındaki oyuklara ikinci katmanı oturt. Üçüncü katmanı ilk katmanın tam üstüne getirebilir ya da başka oyuklara yerleştirebilirsin. Tek bir katmanda aynı sıklıkta duran bilyeler böylece farklı üç boyutlu kristal düzenleri kurar.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Miller indisleri ve düzlem aralığı</strong> Paralel atom düzlemlerinden oluşan bir aileyi üç tam sayıyla adlandırırız. Düzlemin eksenleri kestiği noktaları a biriminde yaz (ör. 1, 1, 1 ya da 1, ∞, ∞), terslerini al (1, 1, 1 ya da 1, 0, 0) ve kesirleri temizle: (111), (100). Sıfır indis düzlemin o eksene paralel olduğunu, üst çizgi negatif kesişimi gösterir: (<span class=ov>1</span>11). (hkl) ailesi, a birimiyle hx + ky + lz = m (m tam sayı) düzlemlerinin kümesidir; normal vektörü (h, k, l) olduğundan m ile m + 1 düzlemleri arasındaki uzaklık a/√(h² + k² + l²) olur. İndisler büyüdükçe düzlemler sıklaşır ama her birinde daha az atom bulunur. En sık dizilmiş düzlem yapıdan yapıya değişir: basit kübikte (100), BCC'de (110), FCC'de (111). Metaller kalıcı biçim değiştirirken çoğunlukla bu sık düzlemler boyunca kayar: FCC'de {111}, BCC'de çoğunlukla {110}.",
        "d<sub>hkl</sub> = a / √(h² + k² + l²)",
        "Yalnız kübik hücrede geçerli. (100) için d = a, (110) için 0.7071a, (111) için 0.5774a; (200) ailesi (100)'ün iki kat sık sürümüdür, d = a/2.",
        "<strong>Bragg yasası, yapı çarpanı ve indisleme</strong> Aralığı d olan paralel düzlemlerden yansıyan dalgalarda, komşu iki düzlemden dönenler arasında 2d·sin θ yol farkı oluşur; fark dalga boyunun tam katıysa dalgalar güçlenir. n'inci mertebeyi (nh nk nl) ailesinin birinci mertebesi saymak koşulu λ = 2d<sub>hkl</sub>·sin θ yapar; kübikte d = a/√N koyunca sin²θ = (λ²/4a²)·N çıkar, N = h² + k² + l². Hangi N'lerin görüneceğini <strong>yapı çarpanı</strong> söyler: hücredeki atomların saçtığı dalgaların fazlarıyla toplamı. BCC'de merkez atomları her (100) düzlem çiftinin tam ortasında bir katman oluşturur; h + k + l tekse iki katkı birbirini götürür. FCC'de indisler karışıksa (hem tek hem çift) F = 0'dır. Geriye kalan N dizileri yapının parmak izidir: basit kübik 1, 2, 3, 4, 5, 6, 8; BCC 2, 4, 6, 8; FCC 3, 4, 8, 11, 12; elmas 3, 8, 11, 16. Desendeki sin²θ oranlarını bu dizilerle eşleştirmek <strong>indisleme</strong>dir; sin²θ–N doğrusunun eğimi λ²/(4a²) de örgü sabitini verir.",
        "F<sub>hkl</sub> = Σ<sub>j</sub> f<sub>j</sub>·e<sup>2πi(hx<sub>j</sub> + ky<sub>j</sub> + lz<sub>j</sub>)</sup>",
        "f<sub>j</sub> j'inci atomun saçma çarpanı (sıfır açıda elektron sayısı, açı büyüdükçe azalır), x<sub>j</sub>, y<sub>j</sub>, z<sub>j</sub> hücredeki kesirli konumu. BCC: F = f·[1 + e<sup>iπ(h+k+l)</sup>], h + k + l tekse sıfır. Şiddet p·|F|²·LP ile orantılıdır (p çokluk, LP açıya bağlı Lorentz–kutuplanma çarpanı). Modelin sınırı: gerçek kristalde ısıl titreşim her f'yi e<sup>−B·s²</sup> kadar küçültür (Debye–Waller, s = sin θ/λ); sayfa bunu yok saydığı için yüksek açılı tepeleri olduğundan güçlü gösterir.",
        "<strong>Bilinmeyen metal: indisle, a'yı bul, yoğunlukla doğrula</strong>",
        "Kübik bir metal tozunun Cu Kα₁ (λ = 1.540593 Å) desenindeki ilk üç tepe 2θ = 44.671°, 65.020° ve 82.331°'dedir. Metalin yoğunluğu 7.87 g/cm³, molar kütlesi 55.845 g/mol. Örgüyü belirle, örgü sabitini bul ve hücredeki atom sayısını hesapla.",
        "2θ'yı ikiye bölüp sin²θ'yı hesapla: θ = 22.3355°, 32.5100°, 41.1655° için sin²θ = 0.14442, 0.28885, 0.43328. Birincisine bölünce oranlar 1 : 2.000 : 3.000 olur.",
        "Oranları izinli N dizileriyle karşılaştır: 1 : 2 : 3 hem basit kübiğe (N = 1, 2, 3: (100), (110), (111)) hem BCC'ye (N = 2, 4, 6: (110), (200), (211)) uyar. FCC (3 : 4 : 8, yani 1 : 1.33 : 2.67) ve elmas (3 : 8 : 11) elenir.",
        "Her aday için a'yı Bragg yasasından çıkar: a = λ√N/(2 sin θ), ilk tepe için sin θ = 0.38003. Basit kübikte (N = 1) a = 1.540593 Å/(2 × 0.38003) = 2.0269 Å; BCC'de (N = 2) a = 2.0269 Å × √2 = 2.8665 Å.",
        "Yoğunlukla karar ver: Z = ρN<sub>A</sub>a³/M. a = 2.0269 × 10⁻⁸ cm için a³ = 8.328 × 10⁻²⁴ cm³ ve Z = (7.87 g/cm³ × 6.022 × 10²³ mol⁻¹ × 8.328 × 10⁻²⁴ cm³)/(55.845 g/mol) = 0.71; hücrede atomun bir kesri bulunamaz. BCC'de a³ = 2.355 × 10⁻²³ cm³ ve Z = 2.00.",
        "Sayfada dene: X-ışını kırınımı sekmesi tam bu örnekle açılır. İndisleme adayları kartı 'P: a = 2.0269 Å, Z = 0.71 · I: a = 2.8665 Å, Z = 2.00' yazar, uydurulan a 2.86650 Å'dur. Dalga boyunu Mo Kα₁ yapınca 28 çizgi belirir; oranlarda 7 görünür ve basit kübik elenir, çünkü h² + k² + l² = 7 olamaz.",
        "Ölçülen ilk üç tepe için sin²θ oranları 1, 2 ve 3’tür. Aynı oranlar basit kübik ve hacim merkezli kübik örgülerden gelebilir. Yoğunluk bilgisiyle birlikte değerlendirdiğinde hücre başına iki atom ve 2,8665 Å kenar uzunluğu elde edersin. Demir örneğinde örgü yorumunu güçlendiren kanıt budur."
      ]
    }
  ],
  "lab": {
    "intro": "Hücreye düşen atom sayısını buldun. Şimdi atomların ne kadar yer kapladığını, katmanların nasıl sıralandığını ve bu sıralanışın kırınım deseninde hangi izleri bıraktığını incele. <a href='#komsu-kabugu-atolyesi'>Komşuları sayarak iki kristali ayırabilir misin?</a> İki bilye istifinin ilk hangi kabukta ayrıldığını tahmin et, ardından sayımları birim hücre modelinde karşılaştır. Sayfa üç sekmedir ve her sekmenin kendi <strong>Sıfırla</strong> düğmesi vardır. <strong>Birim hücre</strong>'de <strong>Yapı</strong> ve <strong>Örnek madde</strong> menüleriyle yedi yapı ve on dört gerçek madde arasında gezinir, <strong>Küre yarıçapı r / r<sub>temas</sub></strong> kaydırıcısıyla küreleri noktadan temasa büyütürsün; <strong>Ölçüm ve kuram</strong> tablosu hücredeki atom sayısını, komşu sayısını ve doluluğu geometriden ölçüp formülle karşılaştırır, ± değeri 32 rastgele kaydırmalı ölçümün standart hatasıdır. <strong>Düzlemler ve Miller indisleri</strong>'nde h, k, l menüleri ya da hazır düğmelerle bir düzlem ailesi seçer, aralığını, düzlemdeki atom yoğunluğunu ve katmanların istif sırasını okursun. <strong>X-ışını kırınımı</strong>'nda toz deseni Bragg yasası ve yapı çarpanıyla üretilir; tepe tablosu sin²θ oranlarını ve indisleri, <strong>Uydurulan a</strong> kartı en küçük karelerle bulunan örgü sabitini verir. <strong>Bilinmeyen örnek getir</strong> düğmesi seni bir yapı bulma sınavına sokar.",
    "experiments": [
      {
        "title": "Boşlukları karşılaştır",
        "predict": "Küreler birbirine değdiğinde yüzey merkezli küp ile ideal sıkı paketlenmiş altıgen yapı farklı oranlarda mı dolar?",
        "do": "Birim hücre bölümünde küre yarıçapı 1.00 (temas) iken <strong>Yapı</strong> menüsünden sırayla Elmas kübik, Basit kübik (SC), Hacim merkezli kübik (BCC), Yüzey merkezli kübik (FCC) ve Altıgen sıkı paket (HCP) seç; tablodan atom sayısını, koordinasyonu ve doluluğu not et. Sonra FCC'de kaydırıcıyı 0.50'ye çek.",
        "observe": "Doluluk: elmas (Si) 0.3398 ± 0.0004 (kuram 0.3401), SC 0.5237 ± 0.0001 (0.5236), BCC 0.6800 ± 0.0003 (0.6802), FCC 0.7410 ± 0.0006 (0.7405), ideal HCP 0.7402 ± 0.0002 (0.7405). Hücredeki atom 8.000, 1.000, 2.000, 4.000 ve altıgen prizmada 6.000; komşular 4, 6, 8, 12, 12. 0.50'de FCC doluluğu 0.0926 ± 0.0002'ye iner, atom sayısı yine 4.000'dir.",
        "explain": "Doluluk n·r³/a³ ile orantılıdır ve temas koşulu r/a'yı sabitler. BCC'de merkez atomu köşedekileri birbirinden uzak tutar: küreler yalnız cisim köşegeni boyunca değer, köşedekiler birbirine değmez. Elmasta her atomun yalnız dört bağı vardır, aralarda büyük boşluk kalır. Yarıçap yarıya inince doluluk 0.5³ = 1/8 katına iner (0.7405/8 = 0.0926); paylar ise kürenin boyuna değil konumuna bağlıdır. Beş yapının hepsinde ölçülenle kuram arasındaki fark ±'nın iki katından küçüktür: yalnız örnekleme hatası.",
        "id": "deney-hangi-istif-en-siki"
      },
      {
        "title": "Üçüncü katmanı bul",
        "predict": "İlk iki katmanı aynı görünen iki sıkı istifte üçüncü katman hangi yapıda ilk katmanın tam üstüne gelir?",
        "do": "Düzlemler ve Miller indisleri bölümünde Yapı FCC ve indisler (111) iken tabloyu ve <strong>Atom katmanlarının sırası</strong> kartını oku, <strong>Düzleme dik bak</strong>'a bas. Sonra Yapı menüsünden Altıgen sıkı paket (HCP, bazal katmanlar) seç.",
        "observe": "FCC (111): d = 0.5774a, düzlemde 2.3094 atom/a², düzlemsel doluluk 0.9069, istif A B C A …, 'periyot 3 katman'. HCP: d = c/2 = 0.8165a, 1.1547/a², doluluk 0.9069, istif A B A B …; 'Aynı büyüklükler 2r birimiyle' satırı 1.1547/(2r)² ve 0.8165·2r yazar. FCC'nin değerleri 2r = 0.7071a ile çevrilince aynı iki sayı çıkar: 2.3094 × 0.5 = 1.1547 ve 0.5774/0.7071 = 0.8165.",
        "explain": "İki yapı aynı altıgen katmanı aynı aralıkla üst üste koyar; atom başına hacim (4√2·r³) ve doluluk bu yüzden aynıdır. Fark üçüncü katmandadır: alttaki grafikte 3. katmanın halkaları FCC'de yeni bir C konumunda, HCP'de ilk katmanın tam üstündedir. FCC'nin kübik simetrisi sıkı paket katmanı dört yönde ({111} ailesi) tekrarlar, her birinde üç sıkı paket doğrultu vardır: 12 kolay kayma sistemi. Magnezyum ve çinkoda oda sıcaklığında çoğunlukla yalnız bazal düzlemin üç doğrultusu çalışır; bakırın kolay, bu ikisinin zor biçimlenmesinin başlıca nedenlerinden biri budur.",
        "id": "deney-fcc-ile-hcp-ayni-katman-farkli-istif"
      },
      {
        "title": "Demir ve bakırın çizgileri",
        "predict": "Demirden bakıra geçtiğinde ilk üç kırınım tepesinin sinüs kareleri arasındaki oranlar aynı kalır mı?",
        "do": "X-ışını kırınımı sekmesi α-Fe ve Cu Kα₁ ile açılır. <strong>Sönen yansımaları işaretle</strong> açıkken tepe tablosunun ilk üç satırını ve kesikli çizgileri oku. Sonra Yapı menüsünden Yüzey merkezli kübik (FCC) seç (Cu yüklenir) ve aynısını yap.",
        "observe": "α-Fe: 44.671° (110), 65.020° (200), 82.331° (211); sin²θ oranları 1 : 2 : 3. (100) 31.18°'de, (111) 55.48°'de, (210) 73.87°'de yalnız kesikli çizgi olarak görünür. Cu: 43.317° (111) en güçlü, 50.449° (200), 74.126° (220); oranlar 1 : 1.3333 : 2.6667, yani 3 : 4 : 8. Uydurulan a: demirde 2.86650 Å, bakırda 3.61500 Å.",
        "explain": "BCC'de h + k + l tek olan bütün yansımalar söner, geriye N = 2, 4, 6 … kalır; FCC'de karışık indisliler söner, geriye 3, 4, 8, 11 … kalır. Boşlukların dizisi örgüyü, tepelerin yeri a'yı verir. Desen gürültüsüz olduğu için ayrık tepeler tam yerinde bulunur ve uydurulan a girilene eşit çıkar; gerçek bir ölçümde Kα₂ çizgisi, gürültü ve örnek konumundaki küçük hatalar belirsizlik ekler.",
        "id": "deney-demir-ile-bakirin-parmak-izi"
      },
      {
        "title": "Zayıf tepeyi büyüt",
        "predict": "Kaya tuzundan silvine geçtiğinde ilk çizgi gerçekten kayboluyor mu, yoksa şiddet ölçeğini değiştirince yeniden seçilebiliyor mu?",
        "do": "Yapı menüsünden Kaya tuzu (NaCl) seç, (111) ve (200) şiddetlerini oku. Örnek madde menüsünden KCl (silvin)'i seç ve <strong>Logaritmik şiddet ekseni</strong>'ni aç. Sonra Sezyum klorür (CsCl) ve Elmas kübik (Si) seç.",
        "observe": "NaCl: (111) 27.366°'de % 8.5, (200) 31.703°'de % 100; durum satırı oranı 0.085 yazar. KCl: (111) 24.485°'de yalnız % 0.5; doğrusal eksende seçilmez, logaritmik eksende belirir. CsCl: (100) % 36.1, (110) % 100, (111) % 12.2, (200) % 17.7; tek çizgiler komşularından zayıftır ama sönmeye yaklaşmaz. Si: 28.442° (111), 47.302° (220), 56.121° (311); (200) 32.96°'de, (222) 58.86°'de yalnız kesikli çizgidir ve F tablosu ikisine de 'söner' yazar.",
        "explain": "Kaya tuzunda tek indisliler 4(f<sub>Cl⁻</sub> − f<sub>Na⁺</sub>), çift indisliler 4(f<sub>Cl⁻</sub> + f<sub>Na⁺</sub>) ile saçar; iki iyon eşit saçınca fark sıfıra yaklaşır ve KCl'nin deseni a/2 kenarlı basit kübiğe benzer. CsCl'de tek çizgiler f<sub>Cs⁺</sub> − f<sub>Cl⁻</sub> ile saçar ve bu fark büyüktür (F tablosu: (100) 34.43, (110) 58.80 elektron). Silisyumda iki FCC alt örgüsü h + k + l = 4n + 2 yansımalarında birbirini götürür; gerçek silisyumda (222), küresel olmayan bağ elektronları yüzünden çok zayıf da olsa görünür. Şiddetler modelin değerleridir: ısıl titreşim yok sayıldığından gerçekte yüksek açılı çizgiler daha zayıftır.",
        "id": "deney-zayif-cizgiler-tuz-silvin-sezyum-klorur-ve-silisyum"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir kristalin atomlarını sayıp Avogadro sabitini bulmak",
      "body": "Yoğunluk formülünü ters çevir: N<sub>A</sub> = 8M/(ρa³). Sayfadaki silisyum değerleri (a = 5.431020511 Å, ρ = 2.3290 g/cm³, M = 28.085 g/mol) 6.022 × 10²³ mol⁻¹ verir. Uluslararası Avogadro projesi bunu en uç biçimde yaptı: yüzde 99.9995 silisyum-28'den 1 kg'lık, yaklaşık 94 mm çaplı küreler yonttu. NIST'in benzetmesiyle bu küreler Dünya büyüklüğüne şişirilse, en yüksek dağ ile en derin çukur arasındaki fark 3–5 metre olurdu. Kürenin hacmi ve kristalin örgü sabiti ölçülerek atomlar sayıldı; bu sayım, 2019'da sabitlenen N<sub>A</sub> = 6.02214076 × 10²³ mol⁻¹ değerinin dayanaklarından biridir."
    },
    {
      "title": "25 yaşında Nobel, babasının gölgesinde",
      "body": "Lawrence Bragg, babasıyla paylaştığı 1915 Nobel Fizik Ödülü'nü 25 yaşında aldı: ödülü birlikte alan tek baba–oğul onlardır ve Lawrence bugün hâlâ bilim dallarında Nobel alan en genç kişidir. Denklemi bulan oydu, ama babası sonuçları toplantılarda anlatırken onu adını vermeden 'oğlum' diye andı; Lawrence bu kırgınlığı hiç atlatamadı ve OpenStax Chemistry 2e gibi kitaplar denklemi bugün bile babaya yazar. 1938'de Cambridge'deki Cavendish Laboratuvarı'nın başına geçti: Şubat 1953'te Watson ile Crick, King's College'da Rosalind Franklin'in çektiği X ışını desenlerine de dayanan DNA çift sarmalını onun yönettiği laboratuvarda duyurdu."
    },
    {
      "title": "Yüzde 65'ten yüzde 74'e: 3 gigabaytlık kanıt",
      "body": "Bir kavanoza bilyeleri rastgele dökersen hacmin yaklaşık yüzde 65'i dolar; katman katman dizersen yüzde 74'e çıkarsın. Bunun en iyisi olduğunu göstermek için Thomas Hales ve öğrencisi Samuel Ferguson, beş binden fazla düzenleme için yaklaşık yüz bin doğrusal programlama problemi çözdü; 1998'de tamamlanan kanıt 250 sayfa not ile 3 gigabayt program, veri ve sonuçtan oluşuyordu. On iki hakemlik kurul dört yıl çalıştı; başkanı Gábor Fejes Tóth 2003'te kurulun kanıttan 'yüzde 99 emin' olduğunu, ama bütün bilgisayar hesaplarını onaylayamadığını bildirdi. Kalan kuşkuyu, Hales'in yönettiği Flyspeck projesi kanıtı baştan sona bilgisayarlı ispat denetleyicilerine doğrulatarak 2014'te giderdi."
    }
  ],
  "worked": {
    "title": "Altı yüzün hesabı",
    "prompt": "Kübün sekiz köşesinde ve altı yüzünün ortasında birer atom merkezi var. Gövde merkezinde atom yok. Bir hücreye kaç atom düşer?",
    "steps": [
      "Sekiz köşe ayrı ayrı sekizde bir pay verir. 8 × 1/8 = 1 atom.",
      "Bir yüz iki komşu küpün ortak sınırıdır. Yüzün ortasındaki atomun yarısını bu küpe yaz.",
      "Altı yüzün katkısı 6 × 1/2 = 3 atomdur. Arkada kalan yüzleri de bu toplama kattık."
    ],
    "result": "Köşeler ve yüzler birlikte 1 + 3 = 4 atom verir. Çizimdeki on dört işaretin hepsini tam saymak komşuların paylarını da bu küpe eklerdi."
  },
  "misconceptions": [
    {
      "myth": "Sofra tuzu NaCl moleküllerinden oluşur.",
      "truth": "Kristalde her Na⁺ altı Cl⁻ ile, her Cl⁻ altı Na⁺ ile eşit uzaklıkta çevrilidir; hiçbir çift ötekilerden daha 'birbirine ait' değildir. NaCl yalnız 1 : 1 oranını anlatan formül birimidir; hücrede 4 formül birimi, yani 4 Na⁺ ve 4 Cl⁻ bulunur. Sayfada Kaya tuzu (NaCl) seçince iyon sayısı 8.000 (4.000 + 4.000) çıkar; koordinasyon satırı Cl⁻ çevresinde 6 komşu yazar, hepsi Na⁺, en yakın komşu kartı da uzaklığı 2.8201 Å verir."
    },
    {
      "myth": "Kırınım deseninde bir çizgi yoksa kristalde o düzlemler de yoktur.",
      "truth": "BCC demirin (100) düzlemleri, küpün yüzleri olarak oradadır. Ama hacim merkezindeki atomlar iki (100) düzleminin tam ortasında aynı yoğunlukta bir katman oluşturur ve yarım dalga boyu farkla saçar: yapı çarpanı sıfırdır. Eksik çizgi eksik düzlem değil, simetrinin parmak izidir. Düzlemler sekmesinde BCC ve (100) seç: 'F = 0' ve 'Hücredeki 2 atomdan 1 tanesi bu düzlemlerin arasında' yazar."
    },
    {
      "myth": "BCC'nin ortasında fazladan atom olduğu için en sıkı istif odur.",
      "truth": "BCC'nin doluluğu 0.6802, FCC'ninki 0.7405'tir. Merkez atomu köşeleri birbirinden uzaklaştırır; küreler yalnız cisim köşegeni boyunca değer, köşedeki küreler birbirine değmez. Bu yüzden BCC'de her atomun 8 komşusu, FCC'de 12 komşusu vardır."
    },
    {
      "myth": "FCC ile HCP aynı yapıdır; ikisi de yüzde 74 doludur ve 12 komşuludur.",
      "truth": "Katman aralığı, doluluk, komşu sayısı, hatta ikinci kabuk aynıdır: 6 atom, en yakın uzaklığın √2 katında. Fark istiftedir (FCC'de ABCABC…, HCP'de ABAB…) ve üçüncü kabukta görünür: HCP'de her atomun tam üstünde ve altında, 1.633 katta birer atom vardır; FCC'nin üçüncü kabuğu 1.732 katta 24 atomdur. Birim hücre sekmesindeki İkinci komşu kabuğu kartı ikisinde de 'ilk kabuğa oranı 1.4142' yazar, üçüncü kabukta ise '2 atom, oran 1.6330' ile '24 atom, oran 1.7321'. Bu fark simetriyi, kırınımı ve kayma sistemlerini değiştirir: bakır kolay, magnezyum ve çinko oda sıcaklığında zor şekillenir."
    }
  ],
  "glossary": [
    {
      "term": "Örgü (Bravais örgüsü)",
      "definition": "Her noktasından bakınca çevresi aynı görünen sonsuz nokta dizisi; üç boyutta tam 14 türü vardır."
    },
    {
      "term": "Baz",
      "definition": "Her örgü noktasına yerleştirilen atom ya da iyon grubu; örgü ile baz birlikte kristal yapıyı verir."
    },
    {
      "term": "Birim hücre",
      "definition": "Ötelemelerle bütün kristali boşluksuz dolduran kutu; kübik F hücresinde dört örgü noktası, ilkel hücrede bir örgü noktası bulunur."
    },
    {
      "term": "Koordinasyon sayısı",
      "definition": "Bir atomun en yakın uzaklıktaki komşu sayısı: basit kübikte 6, BCC'de 8, FCC ve HCP'de 12, elmasta 4."
    },
    {
      "term": "Doluluk oranı",
      "definition": "Atomlar sert küre sayıldığında kürelerin hücre hacminde kapladığı pay, η = n·(4/3)πr³/V; paketleme oranı da denir."
    },
    {
      "term": "Miller indisleri (hkl)",
      "definition": "Bir düzlem ailesinin eksen kesişimlerinin terslerinden elde edilen en küçük tam sayı üçlüsü; negatif indis üst çizgiyle yazılır."
    },
    {
      "term": "Bragg yasası",
      "definition": "λ = 2d·sin θ: aralığı d olan düzlemlerden yansıyan X ışınlarının güçlendiği koşul; θ ışının düzlemlerle yaptığı açı, desendeki 2θ ise gelen ve saçılan ışın arasındaki açıdır."
    },
    {
      "term": "Yapı çarpanı ve sönme",
      "definition": "Hücredeki atomların saçtığı dalgaların fazlı toplamı F<sub>hkl</sub>; sıfırsa Bragg koşulu sağlansa bile yansıma görülmez (sistematik sönme)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın üç sekmesi, üniversitede üç dersin ilk haftalarıdır. <strong>Malzeme Bilimi</strong> dersleri atom sayımı, doluluk, yoğunluk ve Miller indisleriyle başlar; kayma, difüzyon ve faz dönüşümleri bunların üstüne kurulur. <strong>Anorganik Kimya</strong>'da iyonik katılar yarıçap oranı kuralı ve örgü enerjisiyle işlenir: bir iyonun bütün komşularıyla elektrostatik etkileşimi Madelung sabiti denen tek bir sayıyla özetlenir (kaya tuzu için yaklaşık 1.748). KCl'nin kurala uymaması (oran 0.762, sekizli öngörü, gerçekte altılı) kuralın neden kaba bir rehber olduğunu gösterir. <strong>Kristalografi</strong> 230 uzay grubunu ve bir desenden yapı çözmeyi öğretir: tek kristalde binlerce yansımanın şiddeti ölçülür, toz desenleri Rietveld yöntemiyle bütünüyle bir modele uydurulur.",
      "<strong>Katıhal Fiziği</strong>'nde Bragg yasası daha güçlü bir dile çevrilir: <strong>ters örgü</strong>. Her (hkl) ailesine düzlemlere dik, boyu 2π/d<sub>hkl</sub> olan bir <strong>G</strong> vektörü karşılık gelir; kırınım koşulu, saçılan ve gelen dalga vektörlerinin farkının böyle bir vektöre eşit olmasıdır (Δ<strong>k</strong> = <strong>G</strong>). Saçılma esnek olduğundan |k| = |k′| = 2π/λ ve |Δk| = 2k·sin θ'dır; bunu n'inci mertebenin |G| = 2πn/d değerine eşitlemek nλ = 2d·sin θ verir: Bragg yasası tek satırda çıkar. Bu koşulun geometrik çizimi <strong>Ewald küresi</strong>dir. Aynı koşul kristaldeki elektronlar için de geçerlidir: dalga vektörü ters örgünün Wigner–Seitz hücresinin, yani <strong>Brillouin bölgesinin</strong> sınırına varan bir elektron Bragg yansımasına uğrar, duran dalgaya döner ve enerji bantları arasında bir boşluk açılır. Metal, yalıtkan ve yarı iletken ayrımı bu bantların nasıl dolduğuna bağlıdır. Proteinlerin ve virüslerin yapısı da aynı ilkeyle, ama binlerce atomlu bazlarla çözülür; oradaki asıl güçlük, ölçülen şiddetlerin dalgaların fazını taşımamasıdır."
    ],
    "topics": [
      "Ters örgü ve Ewald küresi",
      "Brillouin bölgeleri ve bant yapısı",
      "Uzay grupları",
      "Kristal kusurları ve dislokasyonlar",
      "Rietveld arıtımı",
      "Protein kristalografisi ve faz problemi",
      "Nötron ve elektron kırınımı"
    ]
  },
  "quiz": [
    {
      "question": "Bir atom merkezi iki küpün paylaştığı yüzün ortasında. Tek bir küpe hangi payı yazarsın?",
      "options": [
        "1/8",
        "1/2",
        "1/4",
        "1 tam"
      ],
      "answer": 1,
      "explanation": "Yüz iki komşuya ait olduğu için ikisine de yarım pay yazılır. İki yarım toplam bir atom eder."
    },
    {
      "question": "Kübik bir metalin ilk dört tepesinin sin²θ oranları 1 : 1.333 : 2.667 : 3.667'dir. Örgü hangisidir?",
      "options": [
        "Basit kübik",
        "BCC",
        "FCC",
        "Elmas kübik"
      ],
      "answer": 2,
      "explanation": "Oranları 3 ile çarp: 3 : 4 : 8 : 11, yani (111), (200), (220), (311); hepsinin indisleri ya tümüyle tek ya tümüyle çift. Basit kübik ve BCC 1 : 2 : 3 : 4 dizisi verir; elmasta (200) söndüğü için oranlar 1 : 2.667 : 3.667 : 5.333 olur. Sayfadaki bakır ve alüminyum tam bu diziyi verir."
    },
    {
      "question": "Aynı demir tozunu Cu Kα₁ (1.5406 Å) yerine Mo Kα₁ (0.7093 Å) ışınıyla incelersen (110) tepesi nereye kayar?",
      "options": [
        "Daha büyük açıya, yaklaşık 2θ = 90°'ye",
        "Daha küçük açıya, yaklaşık 2θ = 20°'ye",
        "Yerinde kalır; tepenin yeri yalnız d'ye bağlıdır",
        "Tepe tümüyle kaybolur"
      ],
      "answer": 1,
      "explanation": "d = 2.0269 Å sabittir; sin θ = λ/(2d) dalga boyuyla orantılı küçülür: 0.7093/4.0538 = 0.175, θ ≈ 10.08°, 2θ ≈ 20.15°. Sayfa 20.154° bulur. Kısa dalga boyu daha büyük N'lere de erişir: 5°–150° arasında çizgi sayısı 6'dan 28'e çıkar."
    }
  ],
  "next": [
    {
      "href": "kirinim-izgarasi.html",
      "title": "Kırınım Izgarası",
      "why": "Bragg yasasının tek boyutlu akrabası, d·sin θ = mλ. Yarık sayısı N'yi 2'den 10'a çıkarınca tepeler keskinleşir; milyonlarca düzlemli bir kristalin Bragg tepelerinin neden bu kadar dar olduğunun cevabı da budur."
    },
    {
      "href": "yari-iletkenler-ve-bant-yapisi.html",
      "title": "Yarı İletkenler ve Bant Yapısı: Bant Aralığı, Katkı ve p–n Eklemi",
      "why": "Düzenli örgünün elektronlar için sonucu: periyodik potansiyel izinli bantlar ve yasak aralıklar açar; silisyumun yarı iletkenliği buradan gelir."
    },
    {
      "href": "metalurji-ve-malzeme-muhendisligi.html",
      "title": "Malzeme Bilimi: Faz Diyagramı, Çekme Deneyi ve Difüzyon",
      "why": "BCC ferrit ile FCC östenit çeliğin içinde: demir–karbon diyagramında bir nokta seç, kaldıraç kuralıyla faz oranlarını oku; çekme deneyinde pekleşmeyi, difüzyon sekmesinde karbürlemeyi izle."
    },
    {
      "href": "periyodik-tablo.html",
      "title": "Periyodik Tablo Laboratuvarı",
      "why": "Bu sayfadaki elementleri tabloda bul: Aile vurgula menüsünde Metaller seçeneği Fe, W, Cu, Al, Mg ve Zn'yi, Yarı metaller seçeneği elmas yapılı Si ile Ge'yi ve basit kübik polonyumu öne çıkarır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 10.6 Lattice Structures in Crystalline Solids",
      "url": "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids",
      "note": "Basit kübik, BCC, FCC ve HCP hücreleri, koordinasyon sayısı, NaCl gibi iyonik yapılar, yoğunluk ve yarıçap örnekleri; Örnek 10.19'da Bragg denklemi (İngilizce, açık ders kitabı). Kitap denklemi W. H. Bragg'a atfeder; denklemi oğlu W. L. Bragg türetmişti."
    },
    {
      "title": "Wikipedia · Kepler conjecture",
      "url": "https://en.wikipedia.org/wiki/Kepler_conjecture",
      "note": "Kepler'in 1611 risalesi, Harriot ve gülle yığınları, Gauss 1831, Hilbert 1900, Hales'in 1998 kanıtı, hakem kurulu ve Flyspeck (İngilizce)."
    },
    {
      "title": "Wikipedia · X-ray crystallography",
      "url": "https://en.wikipedia.org/wiki/X-ray_crystallography",
      "note": "Tarihçe: Haüy 1784, Miller 1839, Ewald ile Laue'nin 1912 sohbeti, Friedrich ve Knipping'in bakır sülfat deneyi, Braggların 1913 makaleleri ve 1915 Nobel'i (İngilizce)."
    },
    {
      "title": "Nobel Prize · Chemistry 2011, popular information",
      "url": "https://www.nobelprize.org/prizes/chemistry/2011/popular-information/",
      "note": "Shechtman'ın 8 Nisan 1982 gözlemi, on katlı simetri, karşılaştığı direnç ve Kristalografi Birliği'nin 1992'deki yeni kristal tanımı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sekiz köşesinde de birer atom gördüğün küpte neden hücre başına tek atom düşebilir?",
    "intro": "Küp biçimindeki saydam kutuları arada boşluk bırakmadan üst üste ve yan yana dizdiğini düşün. Tam köşelerin birleştiği yere bir nokta koy. Kutuları tek tek sayarken aynı noktayı kaç kez işaretledin?",
    "lens": "Solda sarı merkezle kesişen küpleri say. Sağdaki halka bir tek atomu gösteriyor. Köşeden gövde merkezine geçtiğinde seçilen küpün payı nasıl değişiyor?",
    "practice": "Bir küpteki payları topla",
    "takeaway": "Köşeyi sekiz hücre, yüzün ortasını iki hücre paylaşır. Gövde merkezini ise tek bir hücre içeriyor. Küpü çevirmek görünür noktaları değiştirir ama hücre başına düşen atom sayısını değiştirmez."
  },
  "moments": {
    "Sekiz hücrenin ortak köşesi": {
      "at": 910,
      "question": "Sağdaki halkada tek dilim doldu. Bu bir köşenin payıysa sekiz köşe birlikte kaç atom eder?",
      "description": "Sarı nokta sekiz hücrenin ortak köşesi. Bu atomun yalnız sekizde biri seçilen hücreye yazılıyor. Aynı payı sekiz ayrı köşeden alınca toplam bir atom elde edersin."
    },
    "Hücrenin gövde merkezi": {
      "at": 910,
      "question": "Halkanın tamamı sarı oldu. Gövde merkezinin payını köşelere eklediğinde hücreye kaç atom düşer?",
      "description": "Sarı küpün gövde merkezini başka hiçbir hücre paylaşmıyor. Bu kez sekiz dilim de aynı hücrenin. Bir tam atom ve sekiz köşe payı birlikte iki atom eder."
    }
  }
};
