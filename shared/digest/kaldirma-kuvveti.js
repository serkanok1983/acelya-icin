window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kaldirma-kuvveti"] = {
  "moments": {
    "Geniş blok": {
      "at": 800,
      "question": "Alt yüz 12 cm derindeyken üst yüz kaç santimetre suyun altında? Toplama kabı en son hangi anda doluyordu?",
      "description": "Üst yüz 2 cm derinde. Alt yüz 10 cm’ye ulaştığında son damlalarla toplam 1.000 mL su birikti. Sonraki 2 cm’de su miktarı değişmedi."
    },
    "Yarı genişlikte blok": {
      "at": 800,
      "question": "Kuvvet 5 N değerine ulaştığında sarı çizgi neden yataylaştı? Toplanan suyun kütlesi bu değeri doğruluyor mu?",
      "description": "Yüksekliği 10 cm olan blok tümüyle suyun içinde. Toplanan 500 mL suyun kütlesi 0,5 kg. Modelde ağırlığı 0,5 × 10 = 5 N."
    }
  },
  "slug": "kaldirma-kuvveti",
  "predict": "Genişliği yarıya inen bir blok tamamen battığında toplanan suyun hacmi nasıl değişecek?",
  "transfer": {
    "prompt": "Hacmi aynı fakat havada 25 N gelen ikinci bir blok da tamamen suya girdi. Tartıdaki azalma değişir mi?",
    "answer": "İkisi de 0,6 litre suyu yerinden eder. Kaldırma kuvveti yine 6 N olur. İkinci tartıda 25 − 6 = 19 N okursun."
  },
  "title": "Kaldırma Kuvveti: Suyun İçinde Tartmak",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir bloğu suya daldırırken tartıdaki eksilmeyi ölç. Bloğun tamamı battıktan sonra neden daha fazla su taşmadığını açıkla.",
  "hook": "Bir cismi suya daldırdığında tartıda kaybolan ağırlık nereye gider? Bir metal bloğu yaya asıp ağzına kadar su dolu bir kaba indir. Yay kısalırken taşan suyu bir kapta biriktir. Bu iki gösterge arasında ne tür bir ilişki bekliyorsun?",
  "bigIdea": "Sıvı, cismin alt yüzünü üst yüzünden daha büyük basınçla iter. Yukarı yönlü <strong>kaldırma kuvveti</strong> cismin yerinden ettiği sıvının ağırlığına eşittir.",
  "story": [
    "MÖ 3. yüzyılda Sicilya'daki Siraküza'da yaşayan Arşimet, <em>Yüzen Cisimler Üzerine</em> adlı iki kitaplık eserinde sıvıları ilk kez matematiksel bir kuramla ele aldı. Sıvının doğasına dair bir varsayımla yola çıktı: sıvının daha az bastırılan kısmı, daha çok bastırılan kısmı tarafından yerinden itilir. Önce durgun bir sıvının yüzeyinin, merkezi Dünya'nın merkezinde olan bir küre olduğunu kanıtladı; sonra bugün adıyla anılan sonuca vardı: sıvıdan hafif bir cisim, ağırlığı kadar sıvının yerini alıncaya dek batar; sıvıdan ağır bir cisim dibe iner ve sıvının içinde tartılırsa, yerini aldığı sıvının ağırlığı kadar hafif gelir. Birinci kitap, yüzen bir küre diliminin her zaman ekseni düşey konumda dengeye geldiğinin kanıtıyla biter; ikinci kitap aynı soruyu paraboloid dilimleri için sorar ve hangi oranlarda dik konuma döndüklerini, hangilerinde devrildiklerini inceler. Bunlar yüzen cisimlerin kararlılığı üzerine bilinen ilk matematiksel sonuçlardır. Eserin Yunanca metni bize bir rastlantıyla ulaştı: 10. yüzyılda kopyalanan bir el yazması kazınmış, üstüne 1229'da bir dua kitabı yazılmıştı. Danimarkalı filolog Johan Ludvig Heiberg, 1899'da basılan bir katalogdaki birkaç satırdan silik metnin Arşimet'e ait olduğunu anladı; 1906'da el yazmasını İstanbul'da inceleyip sayfalarını fotoğrafladı. O güne dek eser yalnızca Willem van Moerbeke'nin 1269'da yaptığı Latince çeviriden biliniyordu.",
    "Arşimet’in hamamdan “Buldum!” diye çıktığı hikâye kendi eserlerinde geçmez. Romalı mimar Vitruvius bunu yaklaşık iki yüzyıl sonra anlatır. Kral II. Hieron, tacına gümüş karıştığından kuşkulanır. Anlatıya göre Arşimet, taçla aynı kütledeki altını suya daldırır ve taşan suyu tacın taşırdığıyla karşılaştırır. Şimdi bu <strong>efsaneyi</strong> bir ölçüm sorusuna dönüştür. Bir kilogramlık tacın kütlesinin yüzde 30’u gümüş olsa hacim farkı yaklaşık 13 cm³ olur. Çapı 20 cm olan bir kabın su yüzeyi yaklaşık 314 cm². Seviyedeki fark 13/314 cm, yani yalnızca 0,4 mm. Kabın kenarında yüzey gerilimiyle biriken ya da tacı çıkarırken üzerinde kalan su bu farkı örtebilir. Aynı hacim farkını bir terazide arasan ne kadar hassas bir ölçüm gerekir?",
    "1586'da 22 yaşındaki Galileo Galilei, <em>La Bilancetta</em> (“Küçük Terazi”) adlı kısa bir yazıda bu kuşkuyu dile getirdi: taşırma yöntemi ona fazla kaba geliyordu; Arşimet'in kendi kaldıraç yasasını kendi kaldırma ilkesiyle birleştirmiş olması daha akla yatkındı. Önerdiği yöntem bugün <strong>hidrostatik tartım</strong> diye bilinir. Metal, ortasından asılı bir terazinin bir koluna asılır ve havada öbür koldaki bir karşı ağırlıkla dengelenir. Metal suya daldırılınca hafifler; dengeyi yeniden kurmak için karşı ağırlık askı noktasına doğru kaydırılır ve yeni yeri metalin yoğunluğunu verir. Saf altın ve saf gümüş için bu yerler işaretlenirse alaşımın işareti ikisinin arasına düşer ve iki aralığın oranı karışımdaki altın ile gümüşün kütlece oranını söyler. Galileo aralıkları kesin ölçmek için kola ince bir tel sarıp sarımları saymayı önerdi; yazı ancak ölümünden sonra yayımlandı. Arşimet'in tacı gerçekte nasıl sınadığını, hatta sınayıp sınamadığını bilmiyoruz; ama Galileo'nun yöntemi Arşimet'in kendi eserindeki ilkeye dayanır. Sayfanın Kral tacı sekmesi bu fikrin sadeleşmiş bir hâlidir: 13 cm³'lük hacim farkı orada 0.128 N'luk bir kuvvet farkı olarak doğrudan okunur.",
    "Gemiler büyüyüp ağırlaştıkça Arşimet'in iki sorusu, “ne kadar batar?” ve “devrilir mi?”, mühendisliğin gündelik işi oldu. Fransız matematikçi ve hidrografi profesörü Pierre Bouguer, 1746'da yayımlanan <em>Traité du navire</em> (Gemi Üzerine İnceleme) adlı kitabında <strong>metasantr</strong> kavramını ve adını ortaya koydu: hafifçe yatan bir gemide kaldırma kuvvetinin etki çizgisinin simetri eksenini kestiği nokta. Ağırlık merkezi bu noktanın altında kaldıkça gemi kendini doğrultur. Leonhard Euler, 1749'da yayımlanan <em>Scientia navalis</em>'te bağımsız olarak eşdeğer bir ölçüte vardı. Batma sorusu ise bir yasaya dönüştü: aşırı yüklenip batan “tabut gemilere” karşı yıllarca kampanya yürüten İngiliz milletvekili Samuel Plimsoll'ün çabasıyla 1876'da İngiliz ticaret gemilerinin bordasına yükleme işareti konması zorunlu oldu. O yasa işaretin yerini gemi sahibine bırakıyordu; yüksekliği ancak 1894'teki yasayla bağlayıcı biçimde belirlendi. Bugünkü yükleme işaretinde tatlı su, tropik, yaz ve kış için ayrı çizgiler vardır: aynı gemi tatlı suda daha derine batar, çünkü batan hacim sıvının yoğunluğuyla ters orantılıdır."
  ],
  "core": [
    {
      "heading": "Üst ve alt yüzü karşılaştır",
      "body": "Dik duran bir bloğun alt yüzü üst yüzünden daha derindedir. Yan yüzlerdeki yatay kuvvetler birbirini dengeler. Aşağı ve yukarı yönlü iki basınç kuvvetinin farkı ise suyun bloğa uyguladığı net kuvveti verir.",
      "more": "Basınç artarken kaldırma kuvveti nasıl sabit kalır?",
      "further": [
        "<strong>Basınç artarken kaldırma kuvveti nasıl sabit kalır?</strong> Animasyonda geniş bloğun alt yüzü 12 cm derindeyken üst yüzü 2 cm derinde. Üstteki gösterge basıncı 200 Pa, alttaki 1.200 Pa. Düşey yan yüzlere gelen yatay kuvvetler birbirini dengeler. Alt ve üst yüzlerin basınç farkı 1.000 Pa. Bu farkı 100 cm², yani 0,01 m² ile çarpınca yukarı doğru 10 N bulursun. Bloğu 3 cm daha indir. Her iki basınca da 300 Pa ekledin. Bu kez farkı 50 cm² ile çarparsan ne olur? Dar blok deneyini kullanarak sonucunu denetle.",
        "P = P₀ + ρ<sub>s</sub>gh  ⇒  F<sub>k</sub> = (P<sub>alt</sub> − P<sub>üst</sub>)·A = ρ<sub>s</sub>gHA = ρ<sub>s</sub>gV",
        "Düz, yatay uçları olan silindir ya da blok tamamen batmışsa H tam yüksekliği, A taban alanını gösterir. Kısmen batmışsa H yerine suyun içindeki yüksekliği kullan. Sıvının yoğunluğunu sabit alıyoruz.",
        "<strong>Arşimet ilkesi: biçim fark etmez</strong> Silindirde hesap kolaydı; peki bir taş ya da bir taç gibi düzensiz bir biçimde? Cismi düşüncede çıkar ve boşalan yeri aynı biçimde bir sıvı parçası doldursun. Durgun sıvıda bu parça ne batar ne yükselir; demek ki çevresindeki sıvının ona uyguladığı basınç kuvvetlerinin toplamı tam onun ağırlığı kadardır ve yukarı doğrudur. Çevredeki sıvı o boşlukta ne bulunduğunu bilemez; cisim geri konunca aynı yüzeye aynı basınçları uygular. Sonuç <strong>Arşimet ilkesidir</strong>: kısmen ya da tamamen batmış her cisim, yerini aldığı sıvının ağırlığı kadar yukarı itilir. Kuvvetin etki çizgisi, yerinden edilen sıvının ağırlık merkezinden, yani <strong>kaldırma merkezinden</strong> geçer. Lisans dilinde aynı şey tek satırdır: diverjans teoreminin bir sonucu yüzey integralini hacim integraline çevirir ve hidrostatik denge ∇P = ρ<sub>s</sub><strong>g</strong> olduğundan kuvvet, o hacimdeki sıvının ağırlığına eşit ve ters çıkar. Bu türetme iki şeyi sessizce varsayar: sıvı cismin altına ulaşır ve <strong>g</strong>, kabın içinde hissedilen etkin yerçekimidir. Altına hiç su sızmayan, dibe yapışık düz bir blok tabana bastırılır; hızlanan bir otomobilde helyum balonu öne gider; yörüngedeki bir uzay istasyonunda kaldırma kuvveti ortadan kalkar.",
        "F<sub>k</sub> = −∮ P<strong>n</strong> dA = −∫ ∇P dV = −ρ<sub>s</sub><strong>g</strong>V<sub>bat</sub>",
        "<strong>n</strong> dışa dönük birim normal, <strong>g</strong> aşağı yönlü yerçekimi vektörü; sonuç yukarı doğrudur. Kısmen batmış cisimde gösterge basıncı P − P₀ yüzeyin üstünde sıfırdır, bu yüzden integral yalnız batan hacmi görür."
      ]
    },
    {
      "heading": "Yayın neden kısaldığını bul",
      "body": "Durgun blok üzerinde aşağı doğru ağırlık, yukarı doğru yay kuvveti ve kaldırma kuvveti vardır. Su yükün bir kısmını taşıdığında yay daha az gerilir. Tartının gösterdiği bu değere görünür ağırlık denir.",
      "more": "Yüzmek, batmak, askıda kalmak",
      "further": [
        "<strong>Yüzmek, batmak, askıda kalmak</strong> Cismin ağırlığı G = ρ<sub>c</sub>Vg (ρ<sub>c</sub> cismin yoğunluğu), tamamen batınca görebileceği en büyük kaldırma kuvveti ρ<sub>s</sub>Vg'dir. İkisinde de aynı V bulunduğundan kararı ağırlık değil, iki yoğunluğun karşılaştırması verir. ρ<sub>c</sub> < ρ<sub>s</sub> ise cisim, kaldırma kuvveti ağırlığına eşitlenene dek batar ve orada durur; batan oran yoğunluk oranına eşittir. 917 kg/m³'lük buz tatlı suda yüzde 91.88, deniz suyunda yüzde 89.46 batar. ρ<sub>c</sub> > ρ<sub>s</sub> ise cisim dibe iner ve aradaki farkı taban taşır. İki yoğunluk eşitse cisim her derinlikte askıda kalır; denizaltılar balast tanklarına su alıp boşaltarak, birçok balık yüzme kesesindeki gaz miktarını ayarlayarak bu sınırın iki yanına geçer. İçi boş cisimlerde önemli olan <strong>ortalama yoğunluktur</strong>: çelik bir gemi, gövdesindeki havayla birlikte sudan hafiftir.",
        "V<sub>bat</sub>/V = ρ<sub>c</sub>/ρ<sub>s</sub>  (ρ<sub>c</sub> < ρ<sub>s</sub>)   ·   N = (ρ<sub>c</sub> − ρ<sub>s</sub>)Vg  (ρ<sub>c</sub> > ρ<sub>s</sub>)",
        "N, dipteki cismi taşıyan taban tepkisidir ve cismin sıvı içindeki görünür ağırlığına eşittir. Sayfada 24.7 kg'lık demir silindir suda dibe iner (N = 211.9 N), cıvada yüzer.",
        "<strong>Görünür ağırlık: yoğunluğu terazide okumak</strong> Batmış bir cismi dinamometreye asarsan okuduğun değer ağırlık değil, ağırlık ile kaldırma kuvvetinin farkıdır: <strong>görünür ağırlık</strong>. Cismin ağırlığı sıvıda değişmez; değişen, onu taşıyan kuvvetlerin paylaşımıdır. Havadaki ve sudaki iki okuma, hacmi hiç ölçmeden yoğunluğu verir: farkları kaldırma kuvvetidir ve ρ<sub>s</sub>gV'ye eşit olduğu için hacmi, havadaki okuma da kütleyi taşır. Yöntemin bir zayıf noktası var: yoğunluk, iki büyük sayının küçük farkına bölünerek bulunur. 1 kg'lık altın bir taçta fark ağırlığın yalnız on dokuzda biridir (0.51 N). 0.01 N bölmeli bir dinamometrede her okuma ±0.005 N belirsizse fark ±0.01 N belirsiz olur ve bu, yoğunluğa yüzde 2'lik bir belirsizlik taşır. Hassas ölçüm için fark büyük, bölme küçük olmalıdır.",
        "G′ = G − F<sub>k</sub>   ·   ρ<sub>c</sub> = ρ<sub>s</sub>·G/(G − G′)   ·   δρ/ρ ≤ δG/G + δF<sub>k</sub>/F<sub>k</sub>",
        "Son bağıntı en kötü durum sınırıdır: sayfanın taç sekmesindeki 19 197 ± 390 kg/m³'te ±390, 19 197 × (0.005/9.81 + 0.01/0.51) çarpımıdır."
      ]
    },
    {
      "heading": "Serbest bırakırsan",
      "body": "Ortalama yoğunluğu sudan küçük bir cisim kısmen batarak yüzer. Kendi ağırlığı kadar suyu yerinden ettiğinde dengeye gelir. Su daha yoğunsa bu ağırlığa ulaşmak için cismin daha azının batması yeterlidir.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Yüzen cismin saati ve dengesi</strong> Yan yüzleri düşey olan yüzen bir cismi dengeden x kadar bastırırsan batan hacim Ax kadar artar ve ek kaldırma kuvveti ρ<sub>s</sub>gAx onu geri iter: su, sertliği k = ρ<sub>s</sub>gA olan bir yay gibi davranır ve küçük salınımlar basit harmoniktir. Dengede m = ρ<sub>s</sub>Ah₀ olduğundan A sadeleşir; yüzen cisim, ip boyu kendi batma derinliği h₀ kadar olan bir sarkaçla aynı periyotta salınır. Gerçek cisim çevresindeki suyu da sürükler (<strong>eklenmiş kütle</strong>) ve dalga yayarak enerji kaybeder; daha yavaş salınır, daha çabuk durur. İkinci sınav dik durmaktır. Cisim hafifçe yatınca batan kısmın biçimi değişir ve kaldırma merkezi B alçalan tarafa kayar. B'den geçen düşey çizginin cismin simetri eksenini kestiği nokta <strong>metasantrdır</strong> (M). M ağırlık merkezi G'nin üstündeyse ağırlık ile kaldırma kuvveti cismi doğrultan bir tork oluşturur, altındaysa devirir. BM = I/V<sub>bat</sub>; I, su hattı kesitinin yatma eksenine göre alan atalet momentidir.",
        "T₀ = 2π√(m/(ρ<sub>s</sub>gA)) = 2π√(h₀/g)   ·   GM = I/V<sub>bat</sub> − BG",
        "Düşey silindirde I = πD⁴/64 ve GM = D²/(16h₀) − (H − h₀)/2. Sayfanın varsayılan çam silindirinde h₀ = 5.01 cm, T₀ = 0.449 s ve GM ≈ +2.5 cm; çap 10 cm'ye inince GM = −1.25 cm olur ve silindir dik duramaz.",
        "<strong>Bir buzdağı ne kadar derin, ne kadar kararlı?</strong>",
        "Kenarları düşey, tepesi düz, uzun bir buz kütlesi deniz suyunda (ρ<sub>s</sub> = 1025 kg/m³) yüzüyor ve tepesi su yüzünden 30 m yüksekte. Buzun yoğunluğunu 917 kg/m³ al. Kütlenin toplam kalınlığını ve su altındaki derinliğini bul, küçük düşey salınımlarının periyodunu eklenmiş kütleyi ihmal ederek hesapla ve uzun ekseni çevresinde devrilmemesi için eninin en az ne olması gerektiğini bul.",
        "Önce görünen 30 metrenin hangi kesre karşılık geldiğini bul. Batan pay s = ρ<sub>c</sub>/ρ<sub>s</sub> = 917/1025 ≈ 0,8946. Görünen pay 1 − s ≈ 0,1054. Buzun kenarları düşey olduğu için hacim oranı yükseklik oranına eşit. Toplam kalınlık H = 30/(1 − s) ≈ 284,7 m. Suyun altında h₀ = H − 30 ≈ 254,7 m kalıyor.",
        "Buzu dengeden x kadar aşağı it. Yerinden ettiği ek suyun ağırlığı ρ<sub>s</sub>gAx kadar. Yukarı doğru bu kuvvet için mẍ = −ρ<sub>s</sub>gAx yaz. Denge koşulu m = ρ<sub>s</sub>Ah₀ olduğundan ẍ = −(g/h₀)x kalır. Bu, 254,7 m uzunluğundaki bir sarkacın küçük açı denklemiyle aynı biçimde. T₀ = 2π√(254,7/9,81) s ≈ 32 s. Taban alanı A’nın iki taraftan nasıl sadeleştiğine bak.",
        "Kararlılık: kaldırma merkezi B batan kısmın ortasında, tabandan h₀/2 ≈ 127 m yukarıdadır; ağırlık merkezi G tabandan H/2 ≈ 142 m yukarıda. BG = (H − h₀)/2 = 15.0 m: G, B'nin üstündedir. Eni W olan uzun bir blokta su hattı kesitinin birim boydaki atalet momenti I = W³/12, batan hacim W·h₀'dır; bu yüzden BM = I/V = W²/(12h₀).",
        "Koşul GM = BM − BG > 0: W²/(12h₀) > (H − h₀)/2, yani W² > 6h₀(H − h₀) = 6 × 254.7 m × 30.0 m ≈ 45 850 m² ve W > 214 m. Oranlarla yazınca W/H > √(6s(1 − s)) = √(6 × 0.8946 × 0.1054) ≈ 0.75: eni kalınlığının dörtte üçünden dar bir buz kütlesi dik duramaz, yan yatıp devrilir.",
        "Sayfada küçük ölçekte dene: Cisim Buz (0 °C), Sıvı Deniz suyu, H = 10 cm seç; Kuram sütunu 0.6000 s gösterir, yani 2π√(0.08946 m / 9.81 m/s²). Silindirde BM = D²/(16h₀) olduğundan sınır D > √(8h₀(H − h₀)) ≈ 8.7 cm'dir: D = 8.5 cm'de GM uyarısı belirir, 9.0 cm'de kaybolur.",
        "Modelde 30 metrelik görünür bölüm, yaklaşık 285 m toplam kalınlığa ve 255 m batmış bölüme karşılık gelir. Oranı 255/285 ≈ 0,895 olarak denetleyebilirsin. Hacmin aynı kesri yer değiştiren deniz suyunu belirler. Yaklaşık 32 saniyelik düşey salınım hesabı, buzla birlikte ivmelenen suyu hesaba katmaz."
      ]
    }
  ],
  "lab": {
    "intro": "Yüzen ve ipe asılı cisimlerin dengesini ayrı ayrı incele. <a href='#iki-kup'>Aynı hacimdeki iki küp suya bırakılınca ne değişir?</a>",
    "experiments": [
      {
        "title": "Dengeye geri dön",
        "predict": "Yüzen bloğu hafifçe bastırıp bıraktığında bir salınım kaç saniye sürecek?",
        "do": "Serbest bırak bölümünde varsayılan ayarlarla (Çam ağacı, Tatlı su, H = 10 cm, D = 20 cm) Salınım periyodu satırını birkaç saniye izle. Sonra Doğrusal sönüm oranı ζ'yı ve Sürükleme katsayısı C<sub>d</sub>'yi 0'a çek, Bırakma konumu y₀'ı −3.0 cm'ye getir. Ardından ζ'yı 0.20 yapıp Sıfırla'ya bas. En sonda ζ'yı yeniden 0 yap, Silindir çapı D'yi 10 cm'ye indir ve Sıfırla'ya bas.",
        "observe": "Kuram sütunu 0.4490 s yazar. Varsayılan ayarlarda ilk ölçüm 0.4506 s'dir (+0.34 %); dört beş saniyede 0.4496 s'ye (+0.13 %) iner ve orada kalır. Yaklaşık 8 saniyede durum satırı “Yüzüyor ve dengede” der, Batan oran 10 saniye dolaylarında 50.10 %'ta durulur. ζ = 0 ve C<sub>d</sub> = 0 iken silindir −3.0 ile −7.0 cm arasında durmadan salınır; ölçüm 0.4490 s, Fark 0.00 %. ζ = 0.20'de 0.4583 s (+2.06 %). D = 10 cm'de periyot yine 0.4490 s'dir, ama bir uyarı belirir: GM = −1.25 cm, gerçek bir silindir yan yatardı.",
        "explain": "Su, sertliği ρ<sub>s</sub>gA olan bir yaydır; kütle de ρ<sub>s</sub>Ah₀ olduğundan A sadeleşir ve periyot yalnız h₀'a bağlıdır. Doğrusal sönüm salınımı 1/√(1 − ζ²) kat yavaşlatır: ζ = 0.05 için 1.0013, ζ = 0.20 için 1.0206; sayfanın notu bu çarpanı yazar. İlk salınımlarda genlik büyük olduğu için hızın karesiyle büyüyen sürükleme de büyüktür ve fark biraz daha açılır. Çapı küçültmek periyoda dokunmaz, ama su hattının atalet momenti D⁴ ile küçüldüğü için metasantr ağırlık merkezinin altına iner.",
        "id": "deney-yuzen-cismin-saati"
      },
      {
        "title": "Buzun görünen kısmı",
        "predict": "Tatlı sudan deniz suyuna geçen buzun ne kadarı yüzeyde kalır?",
        "do": "Serbest bırak bölümünde önce ζ'yı 0.05'e, C<sub>d</sub>'yi 1.00'e, D'yi 20 cm'ye döndür ya da sayfayı yenile: sönüm sıfırken cisim hiç durulmaz. Cisim menüsünden Buz (0 °C) seç ve salınım sönünce (10 saniye kadar) Batan oran satırını oku. Sıvı menüsünden sırayla Deniz suyu, Gliserin ve Etil alkol seç. Sonra Sıvı'yı Tatlı su, Cisim'i Demir yap; demir dibe oturunca Sıvı'yı Cıva'ya çevir.",
        "observe": "Buz tatlı suda 91.88 %, deniz suyunda 89.46 %, gliserinde 72.72 % batık durur; Ölçülen sütunu salınım sönünce kuramla aynı değeri gösterir. Etil alkolde buz dibe iner ve taban 3.945 N tepki uygular. Demir suda dibe oturur: Dipte görünür ağırlık 211.9 N, Fark 0.00 %. Cıvaya geçince demir dipten kalkıp yükselir ve batan oranı 58.18 % olarak durulur; periyot satırı 0.4845 s ölçer, kuram 0.4839 s.",
        "explain": "Batan oran ρ<sub>c</sub>/ρ<sub>s</sub>'dir: aynı buz, yoğun sıvıda daha yüksekte durur. Oran 1'i aşınca cisim batar ve farkı taban taşır: demirde (7874 − 998) kg/m³ × 9.81 m/s² × 3.142×10⁻³ m³ = 211.9 N. Cıva (13 534 kg/m³) demirden yoğun olduğu için demir onda yüzer; altın ise cıvada bile batar. Zeytinyağı bir bıçak sırtıdır: 917'ye karşı 915 kg/m³ ile sayfa buzu yavaşça batırır, ama gerçek yağ ve buz örneklerinin yoğunlukları bu farktan fazla değişebilir.",
        "id": "deney-buz-ve-demir-karari-yogunluk-orani-verir"
      },
      {
        "title": "Derine in",
        "predict": "Tam batmış bloğu aşağı indirdikçe iki tartı da değişmeyi sürdürür mü?",
        "do": "Dinamometre ve taşırma kabı bölümünde varsayılan ayarlarla (Alüminyum, Tatlı su, H = 10 cm) Askıyı indirme z kaydırıcısını 7 cm'ye getir ve akış bitince tabloyu oku. Aynısını 14 cm ve 17 cm'de yap; en sonda 19 cm'ye indir. Grafikte okumanın daldırma derinliğiyle nasıl değiştiğine bak.",
        "observe": "7 cm'de cisim 4.47 cm batmıştır: G′ = 2.211 N, F<sub>k</sub> = 0.438 N ve terazide 44.7 g taşan su vardır; onun ağırlığı da 0.438 N'dur. 14 ve 17 cm'de cisim tamamen batıktır ve okuma 1.670 N'da kalır: F<sub>k</sub> = 0.979 N, terazi 99.8 g. 19 cm'de cisim kabın dibine oturur, dinamometre 0.982 N'a düşer ve Fark sütunu −41.18 % yazar; terazi ise 99.8 g'da kalır.",
        "explain": "Kaldırma kuvveti batan hacimle orantılıdır: girerken her santimetre için ρ<sub>s</sub>gA = 0.0979 N artar. Askı 1 cm inince cisim yalnız 0.895 cm batar, çünkü okuma azaldıkça yay kısalır. Tamamen batınca alt ve üst yüzdeki basınç aynı miktarda artar, fark sabit kalır. Taşan suyun ağırlığı her durakta F<sub>k</sub>'ye eşittir: Arşimet ilkesinin doğrudan sınaması. Dipte taban da cismi iter (N = 0.688 N); dinamometre artık G − F<sub>k</sub> − N gösterir ve G − G′ farkını kaldırma kuvveti sanmak yanıltır.",
        "id": "deney-derinlik-kaldirma-kuvvetini-artirir-mi"
      },
      {
        "title": "Tacın içini görmeden",
        "predict": "Aynı ağırlıkta iki tacın su içindeki tartı farkı neden kaynaklanabilir?",
        "do": "Kral tacı bölümünde varsayılan ayarlarla (gümüş oranı 30 %, duyarlılık 0.01 N) Suya daldır'a bas ve taçlar suya inince tabloyu oku. Sonra Kuşkulu taçta gümüş oranı kaydırıcısını 10 %'a, Dinamometre duyarlılığı menüsünü 0.1 N'a getir. En sonda duyarlılığı yeniden 0.01 N yap.",
        "observe": "30 %'de saf altın suda 9.30 N, kuşkulu taç 9.17 N gösterir; ölçülen yoğunluklar 19 197 ± 390 ve 15 297 ± 250 kg/m³ (Fark −0.53 % ve −0.77 %), hacimler 52.1 ve 65.4 cm³'tür. Karar kutusu kuşkulu tacı sahte bulur, terazi 4.4° saf altın tarafına eğilir. 10 % ve 0.1 N'da iki taç da suda 9.3 N okur ve sayfa “ayırt edilemiyor” der; oysa terazi yine 1.5° eğiktir. 0.01 N'a dönünce kuşkulu taç 17 801 ± 330 kg/m³ çıkar: sahte.",
        "explain": "Aynı kütlede gümüşlü taç daha büyüktür ve daha çok su yerinden eder: 30 %'de 13.05 cm³ fazla hacim, 0.128 N fazla kaldırma kuvveti demektir. Yoğunluk ρ<sub>su</sub>·G<sub>hava</sub>/F<sub>k</sub> ile bulunur; küçük F<sub>k</sub>'nin ±0.01 N'luk belirsizliği sonuca yüzde 2'ye varan bir pay ekler. 10 %'de fark yalnız 0.043 N'dur ve 0.1 N bölmeli bir ölçek onu göremez. Eşit kollu terazi ise iki kuvveti doğrudan karşılaştırdığı için küçük farkı da gösterir; eğimin derece cinsinden büyüklüğü sayfada yalnızca görsel bir ölçektir.",
        "id": "deney-kral-taci-hangi-dinamometre-hileyi-yakalar"
      }
    ]
  },
  "wow": [
    {
      "title": "1300 metrelik ilk ve son yolculuk",
      "body": "10 Ağustos 1628'de İsveç'in 64 toplu yeni savaş gemisi Vasa, Stockholm limanından ilk yolculuğuna çıktı. İlk rüzgâr darbesinde yan yatıp yavaşça doğruldu; yaklaşık 1300 metre sonra gelen daha sert ikinci darbe açık alt top kapaklarını suyun altına soktu ve gemi 32 metre derine battı. Gemi tepeden ağırdı: iki top güvertesi ve ağır üst yapısı ağırlık merkezini yükseltmişti, doğrultma payı çok küçüktü. O yaz yapılan bir denemede otuz kişi güvertede bir yandan öbür yana koşmuş, amiral gemi devrilecek diye denemeyi üç turdan sonra durdurmuştu. Vasa 24 Nisan 1961'de dipten çıkarıldı; bugün Stockholm'deki müzesinde duruyor."
    },
    {
      "title": "Spor bilimindeki kral tacı",
      "body": "Vücut yağ oranını ölçmenin uzun süre altın standart sayılan yöntemi kral tacının sınavıdır: kişi havada, sonra ciğerlerindeki havayı sonuna kadar verip suyun altında tartılır; ciğerlerde kalan hava hesaptan düşülür ve iki tartıdan vücut yoğunluğu çıkar. Yöntemi 1942'de ABD'de Albert Behnke ve arkadaşları başlattı. Amerikalı biyofizikçi William Siri, yağ dokusunun yoğunluğunu 0.90, yağsız dokununkini 1.10 g/cm³ alıp hacimlerin toplandığını varsayarak yağ oranını yüzde (495/ρ − 450) diye yazdı; ρ g/cm³ cinsindendir. Bu, sayfanın kuşkulu taçtaki gümüş oranını bulduğu karışım kuralının ta kendisidir. Vücut yoğunluğu 1.05 g/cm³ çıkan birinde formül yaklaşık yüzde 21 verir."
    },
    {
      "title": "Bir sıcak hava balonu ne kadar yük kaldırabilir?",
      "body": "1783’te Paris’te Pilâtre de Rozier ile d’Arlandes’i taşıyan balonu da Arşimet kuvveti kaldırdı. Dışarıdaki havanın yoğunluğunu 1,20 kg/m³, içerideki sıcak havanınkini 0,95 kg/m³ al. Balon her metreküpte 1,20 kg havanın yerini kaplıyor, içinde ise 0,95 kg hava taşıyor. Aradaki 0,25 kg farkı 2.000 m³ ile çarptığında 500 kg bulursun. Yolcuların payını hesaplamak için bu sayıdan balonun kumaşını, sepeti ve diğer donanımı da düşmelisin."
    }
  ],
  "worked": {
    "title": "İki tartı",
    "prompt": "Havada 18 N okunan bir cisim suya girdiğinde 0,6 litre su taşırdı. Yay şimdi kaç newton gösterir?",
    "result": "Tartı 18 − 6 = 12 N gösterir. Eksilen 6 N, taşan suyun ağırlığıdır.",
    "steps": [
      "Bir litre suyu 1 kg alırsak taşan su 0,6 kg gelir.",
      "Yerçekimi ivmesini 10 m/s² al. Su 0,6 × 10 = 6 N ağırlığında."
    ]
  },
  "misconceptions": [
    {
      "myth": "Ağır cisimler batar, hafif cisimler yüzer.",
      "truth": "Kararı ağırlık değil yoğunluk verir. Sayfada 24.7 kg'lık demir silindir cıvada yüzer ve batan oranı 58.18 %'de kalır; aynı boyda 60.6 kg'lık altın silindir ise cıvada bile dibe iner. On binlerce tonluk çelik gemiler yüzer, çünkü gövdedeki havayla birlikte ortalama yoğunlukları sudan küçüktür; küçük bir çelik bilye ise batar. Kütleyle birlikte hacmi de iki katına çıkarırsan sonuç değişmez."
    },
    {
      "myth": "Cisim derine indikçe kaldırma kuvveti büyür, çünkü basınç artar.",
      "truth": "Basınç artar, ama alt ve üst yüzde aynı miktarda artar; aradaki fark, yani kaldırma kuvveti, sıkışmayan bir cisim için her derinlikte aynıdır. Dinamometre sekmesinde 100 cm³'lük alüminyum tamamen battıktan sonra askıyı 14 cm'den 18 cm'ye indirsen de okuma 1.670 N'da kalır. Sıkışabilen cisimlerde tersi olur: dalgıç giysisindeki gaz kabarcıkları ve ciğerlerdeki hava derinde sıkışır, hacim küçülür ve kaldırma kuvveti azalır. Derine inen dalgıç bu yüzden yüzerlik yeleğine hava ekler."
    },
    {
      "myth": "Buzun onda dokuzu her zaman suyun altındadır.",
      "truth": "Batan oran ρ<sub>buz</sub>/ρ<sub>s</sub>'dir, yani sıvıya bağlıdır. Sayfada aynı buz silindir tatlı suda 91.88 %, deniz suyunda 89.46 %, gliserinde 72.72 % batar, etil alkolde dibe iner. Gerçek buzdağları sıkışmış kardan oluşan buzul buzudur; içlerindeki hava kabarcıkları yoğunluklarını 917 kg/m³'ün biraz altına indirebilir, deniz suyunun yoğunluğu da sıcaklık ve tuzlulukla değişir. “Onda dokuz” bu yüzden yalnızca kaba bir kuraldır."
    },
    {
      "myth": "Suya giren cismin ağırlığı azalır.",
      "truth": "Ağırlık G = mg, Dünya'nın cismi çekme kuvvetidir ve sıvıda değişmez. Azalan, dinamometrenin okuduğu <strong>görünür ağırlıktır</strong>: sıvı yükün bir kısmını üstlenir. Dinamometre sekmesinin tablosunda Havada ağırlık G satırı 2.649 N'da kalırken görünür ağırlık 1.670 N'a iner; aradaki 0.979 N, terazideki 99.8 g taşan suyun ağırlığıdır."
    }
  ],
  "glossary": [
    {
      "term": "Kaldırma kuvveti",
      "definition": "Akışkana batmış bir cisme, yüzeyindeki basınç farkından doğan ve yukarı doğru etkiyen net kuvvet; bu defterde F<sub>k</sub> ile gösterilir."
    },
    {
      "term": "Arşimet ilkesi",
      "definition": "Kaldırma kuvvetinin, cismin yerini aldığı akışkanın ağırlığına eşit olduğunu söyleyen ilke: F<sub>k</sub> = ρ<sub>s</sub>gV<sub>bat</sub>."
    },
    {
      "term": "Ortalama yoğunluk",
      "definition": "Bir cismin toplam kütlesinin toplam hacmine oranı, ρ = m/V; içi boş ya da karışık cisimlerin yüzüp yüzmeyeceğine bu karar verir."
    },
    {
      "term": "Görünür ağırlık (G′)",
      "definition": "Sıvı içindeki cismi dengede tutmak için gereken kuvvet, G′ = G − F<sub>k</sub>; dinamometrenin okuduğu değer."
    },
    {
      "term": "Hidrostatik tartım",
      "definition": "Bir cismi havada ve sıvı içinde tartıp yoğunluğunu ρ<sub>c</sub> = ρ<sub>s</sub>·G/(G − G′) bağıntısıyla bulma yöntemi."
    },
    {
      "term": "Kaldırma merkezi (B)",
      "definition": "Cismin yerinden ettiği sıvının ağırlık merkezi; kaldırma kuvvetinin etki çizgisi bu noktadan geçer."
    },
    {
      "term": "Metasantr (M)",
      "definition": "Hafifçe yatan yüzen cisimde, kaldırma kuvvetinin etki çizgisinin cismin simetri eksenini kestiği nokta."
    },
    {
      "term": "Metasantr yüksekliği (GM)",
      "definition": "Ağırlık merkezi G'den metasantr M'ye uzaklık; pozitifse yüzen cisim küçük yatmalarda kendini doğrultur, negatifse devrilir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede kaldırma kuvveti bir formüldür; <strong>Fizik I</strong> derslerinde akışkanlar bölümünün ilk büyük sonucu olarak basınçtan türetilir. <strong>Akışkanlar Mekaniği</strong> dersi hidrostatikle başlar: durgun akışkanda kayma gerilmesi yoktur, geriye skaler bir basınç kalır ve her akışkan parçası için ∇P = ρ<strong>g</strong> yazılır. Kaldırma kuvveti bu denklemin diverjans teoremiyle bir satırlık sonucudur; aynı araçlarla baraj kapaklarına ve eğri yüzeylere etkiyen kuvvetler ve basınç merkezi hesaplanır. Yoğunluğu derinlikle değişen akışkanlarda ilke yerel biçimde işler: çevresinden hafif bir su ya da hava parseli yükselir, ağır olanı batar. <strong>Oşinografi</strong> ve atmosfer bilimlerinde bu tabakalanmanın sertliği Brunt–Väisälä frekansıyla ölçülür, N² = −(g/ρ)(dρ/dz) (okyanusta ρ potansiyel yoğunluktur): yerinden oynatılan bir parsel, sayfadaki yüzen silindir gibi bu frekansla salınır ve okyanusta periyodu dakikalardan saatlere uzanır. Okyanusu izleyen 4000'e yakın Argo şamandırası da Arşimet'le çalışır: kütlesini değil hacmini değiştirir. Yağı gövdesine çekip küçülerek 2000 metreye iner, sonra yağı dıştaki kauçuk keseye basıp şişer ve sıcaklıkla tuzluluğu ölçerek yüzeye çıkar. Deniz suyu o derinlikte yüzeydekinden yalnızca yüzde bir kadar daha yoğun olduğu için hacmi yüzde bir kadar değiştirmek yeter.",
      "<strong>Gemi inşaatı ve denizcilik</strong> bölümlerinde aynı fikir bir mühendislik disiplinine dönüşür. Gemi hidrostatiği ve stabilitesi derslerinde her su çekimi için deplasman, kaldırma merkezi ve su hattı alanının atalet momenti hesaplanır; yükleme durumları GM = KB + BM − KG ile denetlenir (K omurga, ölçüm başlangıcı). Küçük açıların ötesinde doğrultucu kol GZ yatma açısına karşı çizilir ve geminin hangi açıya kadar kendini doğrultacağını bu eğri söyler. GM yalpa periyodunu da belirler: eylemsizlik yarıçapı k olan bir gemide, çevredeki suyun katkısı ihmal edilince T ≈ 2πk/√(g·GM); GM'si büyük “sert” bir gemi kısa ve sarsıcı, küçük olan uzun ve yumuşak yalpalar. Yükleme çizgisi de Arşimet'ten çıkar: tatlı suda gemi Δ/(4·TPC) milimetre daha derine batar; Δ ton cinsinden deplasman, TPC bir santimetre batış için gereken tondur. <strong>Jeofizikte</strong> aynı denge <strong>izostazi</strong> adını alır: yer kabuğu, jeolojik zaman ölçeğinde akan daha yoğun mantonun üstünde yüzer gibi durur ve yüksek dağların altında kabuk, buzdağının su altındaki kısmı gibi derin bir kök salar."
    ],
    "topics": [
      "Hidrostatik denge: ∇P = ρg",
      "Basınç merkezi ve yüzeylere etkiyen kuvvetler",
      "Metasantr yüksekliği ve GZ eğrisi",
      "Yalpa ve dalıp çıkma salınımları",
      "Eklenmiş kütle",
      "Brunt–Väisälä frekansı",
      "Yükleme çizgisi ve deplasman",
      "İzostazi"
    ]
  },
  "quiz": [
    {
      "question": "Suda 3 N hafifleyen bir cisim kaç newtonluk suyun yerini aldı?",
      "answer": 1,
      "options": [
        "6 N",
        "3 N",
        "9 N",
        "30 N"
      ],
      "explanation": "Kaldırma kuvveti yer değiştiren suyun ağırlığı kadardır."
    },
    {
      "question": "Bir bardak tatlı suda bir buz küpü yüzüyor. Buz tamamen eriyince su seviyesi ne olur? (Sıcaklık farklarını ihmal et.)",
      "options": [
        "Yükselir; eriyen buz bardağa su ekler",
        "Alçalır; buz eriyince küçülür",
        "Değişmez",
        "Buzun ne kadarının su üstünde kaldığına bağlıdır"
      ],
      "answer": 2,
      "explanation": "Yüzen buz kendi ağırlığı kadar suyun yerini alır. Eriyince aynı ağırlıkta suya dönüşür ve bu su, buzun batık kısmının kapladığı hacmi tam doldurur; su üstündeki kısım, erirken küçülme payıdır. Deniz suyunda yüzen tatlı su buzu eriyince seviye çok az yükselir, çünkü erime suyu deniz suyundan yaklaşık yüzde 2.5 daha az yoğundur. Deniz seviyesini yükselten başlıca etkenler karadaki buzun erimesi ve ısınan suyun genleşmesidir."
    },
    {
      "question": "Bir taş havada 3.00 N, tamamen suya (998 kg/m³) batırılmışken 1.90 N geliyor. Taşın yoğunluğu yaklaşık ne kadardır?",
      "options": [
        "Yaklaşık 1580 kg/m³",
        "Yaklaşık 1720 kg/m³",
        "Yaklaşık 2720 kg/m³",
        "Hacmi ayrıca ölçülmeden bulunamaz"
      ],
      "answer": 2,
      "explanation": "Kaldırma kuvveti iki okumanın farkıdır: 3.00 N − 1.90 N = 1.10 N. Bu, taşın hacmi kadar suyun ağırlığıdır; buradan V ≈ 112 cm³. Yoğunluk = suyun yoğunluğu × havadaki okuma / kaldırma kuvveti = 998 × 3.00/1.10 ≈ 2720 kg/m³, granitinkine yakın. 1580 kg/m³ havadaki okumayı sudaki okumaya, 1720 kg/m³ sudaki okumayı kaldırma kuvvetine bölmekten çıkar. Hacmi ayrıca ölçmek gerekmez: su onu bizim yerimize ölçer."
    }
  ],
  "next": [
    {
      "href": "basinc.html",
      "title": "Basınç: Hidrostatik, Pascal İlkesi ve Hidrolik",
      "why": "Kaldırma kuvvetinin kökü P = P₀ + ρgh. Derinlik ve kap biçimi sekmesinde basıncın kabın biçimine değil derinliğe bağlı olduğunu, U-tüpü ve hidrolik kaldıraçla Pascal ilkesini ölç."
    },
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "Yüzen silindir, sertliği ρ<sub>s</sub>gA olan bir yaydı. Aynı T = 2π√(m/k) bağıntısını bu kez gerçek bir yayda, kütle ve yay sabiti kaydırıcılarıyla dene."
    },
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      "why": "Galileo'nun terazisi Arşimet'in kaldıraç yasasına dayanıyordu; metasantr kararlılığı da bir tork dengesidir. Kaldıraç sekmesinde momentleri dengele."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği: Süreklilik, Bernoulli ve Viskozite",
      "why": "Durgun akışkandan akan akışkana geç: Venturi borusunda süreklilik ve Bernoulli, boşalan bir tankta Torricelli yasası, borularda viskoz akış."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 14.4 Archimedes' Principle and Buoyancy",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy",
      "note": "Kaldırma kuvvetinin basınç farkından çıkışı, cismin yerine sıvı koyma argümanı, batan oran ve havada-suda tartımla yoğunluk ölçümü; çözümlü örneklerle (İngilizce, açık ders kitabı)."
    },
    {
      "title": "HyperPhysics · Buoyancy",
      "url": "http://hyperphysics.phy-astr.gsu.edu/hbase/pbuoy.html",
      "note": "“Su topu” argümanıyla Arşimet ilkesi, eşit hacimlerin eşit kaldırma kuvveti görmesi (mantar, alüminyum, kurşun) ve tacın yoğunluğu; kısa ve formül odaklı."
    },
    {
      "title": "Wikipedia · Metacentric height",
      "url": "https://en.wikipedia.org/wiki/Metacentric_height",
      "note": "Kaldırma merkezi, metasantr, BM = I/V, doğrultucu kol GZ, GM ile yalpa periyodu arasındaki ilişki ve Vasa örneği (İngilizce)."
    },
    {
      "title": "Wikipedia · Archimedes Palimpsest",
      "url": "https://en.wikipedia.org/wiki/Archimedes_Palimpsest",
      "note": "Yüzen Cisimler Üzerine'nin tek Yunanca kopyasını saklayan el yazmasının öyküsü: 1229'daki dua kitabı, Heiberg'in 1906 incelemesi ve modern görüntüleme (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir cismi suya daldırdığında tartıda kaybolan ağırlık nereye gider?",
    "intro": "Bir metal bloğu yaya asıp ağzına kadar su dolu bir kaba indir. Yay kısalırken taşan suyu bir kapta biriktir. Bu iki gösterge arasında ne tür bir ilişki bekliyorsun?",
    "lens": "Blok suya girdikçe toplama kabına bak. Bloğun üst yüzü suya değdikten sonra son damlalar da düştüğünde yeni su taşıyor mu?",
    "practice": "Suyun taşıdığı payı ölç",
    "takeaway": "Tartının kaybettiği payı bulmak için suyun içinde kalan hacmi izle. Katı blok bütünüyle suya girdiğinde hacim değişmez. Daha derine inmek tek başına kaldırma kuvvetini artırmaz."
  }
};
