window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sicim-teorisi"] = {
  "slug": "sicim-teorisi",
  "predict": "İki denemede de nokta yolun ortasında kesitin en altındayken cetvelde kaçar tam tur işaretlenmiş olur?",
  "transfer": {
    "prompt": "Bir arkadaşın r = 1 seçti. Sayıları değiştirmeden de iki toplamın eşit olduğunu gördü. Bu gözlemden sayıları değiştirmenin gereksiz olduğu çıkar mı?",
    "answer": "Bir sayısının tersi yine birdir. Arkadaşım aynı yarıçapı kendisiyle karşılaştırdı. Yarıçapı 0,5 seçip karşısına 2 koyarsam ilk sayıları koruduğumda 5 ve 16,25 bulurum. Bu örnek genellemenin sınırını gösterir."
  },
  "title": "Sicim Teorisi: Hesaplanabilen Kısım",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "İnce bir tüpte saklı turları say. Sonra bir sicim modelinde küçük ve büyük iki çemberin hangi koşulda aynı sonucu verdiğini araştır.",
  "hook": "Bir çemberi küçültüp ötekini büyütürsen aynı sonucu nasıl bulabilirsin? Bir kâğıt tüpün çevresine iki renk iplik sardığını düşün. İkisi de aynı işarette başlayıp öteki uçta aynı işarette bitiyor. Biri tüpü bir kez, öteki beş kez dolanıyor. Tüp uzaktan bir çizgi gibi göründüğünde bu farkı hangi kayıt saklar?",
  "bigIdea": "Kapalı bir sicimin bir çembere kaç kez sarıldığı, modelde hangi değerleri alabileceğini etkiler. Sicim kuramı doğanın temel yapısı için önerilmiş, henüz doğrulanmamış bir kuramdır. Temel parçacıkların titreşen sicimler olduğunu gösteren somut deneysel kanıt yoktur.",
  "story": [
    "1960’larda araştırmacılar, proton gibi güçlü etkileşime katılan parçacıkların, yani <strong>hadronların</strong> özelliklerini bir grafiğe yerleştirdiler. Bazı ailelerde yatay eksene kütlenin karesini, düşey eksene spini yazdıklarında noktalar neredeyse bir doğru üzerinde sıralanıyordu. 1968’de Gabriele Veneziano saçılma için Euler’in beta fonksiyonunu kullanan bir model önerdi. Ardından Yoichiro Nambu, Holger Nielsen ve Leonard Susskind, bu tür bağıntıların titreşen bir sicimle nasıl açıklanabileceğini incelediler. Buradaki tarihsel hareket noktası, farklı parçacıklara ait ölçümlerin ortak bir düzen göstermesiydi.",
    "Güçlü etkileşimi açıklamada kuarklar ve gluonlar öne çıkınca fizikçiler sicim modelinin başka bir özelliğini yeniden ele aldılar. Modelde kütlesiz ve spini iki olan bir durum ortaya çıkıyordu. Kütle çekiminin kuantumu için de bu özellikler bekleniyordu. Böylece başlangıçta hadronları açıklamak amacıyla geliştirilen bir fikir, kütle çekiminin kuantum kuramını arayanlar için yeni bir araştırma konusuna dönüştü. Bu özelliğin modelde ortaya çıkması, doğada böyle bir parçacığın gözlendiği anlamına gelmez.",
    "Farklı görünen iki modelin hesapları her düzeyde uyuşursa hangisini seçersin? 1990’larda fizikçiler, farklı sicim kuramlarını birbirine bağlayan dönüşümleri bu soruyla araştırdı. Bu derste küçük bir örneği sınayacaksın. Bir çemberin yarıçapını değiştirip sonra belirli iki sayının yerini değiştiriyorsun. Aynı kütleleri yeniden bulursan dönüşümün formülde hangi terimleri değiştirdiğine bak. Eşitlik tek bir sonuç için mi geçerli, yoksa bütün izinli durumlara uzanan bir kural mı?",
    "Bir matematiksel modelin içinde doğru bir sonuç çıkarmakla modelin doğaya uyduğunu göstermek için farklı türde kanıtlar gerekir. İlkinde bağıntının kabul ettiğin varsayımlardan çıktığını gösterebilirsin. İkincisinde başka açıklamalardan ayırt edilebilecek bir öngörüye ve o öngörüyü sınayabilecek gözlemlere ihtiyacın var. Atölyede karşılaştırdığın kütleleri iki farklı hesap üretiyor. İki hesabın uyuşmasının neyi doğruladığını defterine yazarken bu ayrımı koru."
  ],
  "core": [
    {
      "heading": "Bir nokta ile bir halka",
      "body": "Hareket eden bir noktanın yerini zaman boyunca işaretlersen bir çizgi oluşur. Aynı işlemi küçük bir halkanın her noktası için yaptığında bir yüzey elde edersin. Sicim modelinde bu yüzey halkanın hem ilerlemesini hem biçim değiştirmesini anlatır.",
      "more": "Noktadan sicime: dünya çizgisi, dünya yüzeyi",
      "further": [
        "<strong>Noktadan sicime: dünya çizgisi, dünya yüzeyi</strong> Noktasal bir parçacık uzayzamanda bir çizgi süpürür; sicim ise bir yüzey, <strong>dünya yüzeyi</strong>. Görelilikte serbest bir parçacığın eylemi dünya çizgisinin uzunluğuyla (öz zamanla) orantılıdır ve parçacık bu uzunluğu uç değer yapan yolu izler. Sicim için aynı ilke bir boyut yukarı taşınır: eylem, süpürülen yüzeyin alanıdır. Bu eylemden çıkan hareket denklemi tanıdıktır: sicim üzerindeki enine dalgalar bir dalga denklemine uyar. Sıradan telde dalga hızı v = √(T/μ) ile hem gerilime hem telin kütlesine bağlıdır; kuramdaki sicimin ayrı bir kütle yoğunluğu yoktur, tek parametresi gerilimdir ve dalgalar ışık hızıyla gider. Gerilim bir uzunluk ölçeği tanımlar; ne kadar büyükse sicim o kadar kısadır. Hadron modelinde gerilim 1 GeV/fm, uzunluk 10⁻¹⁵ m idi; kütle çekimi kuramı olarak sicim, Planck uzunluğuna (10⁻³⁵ m) yakın düşünülür. <strong>4 · Ölçekler</strong> sekmesinin notu bunu açıkça söyler: √α′ bilinmeyen bir parametredir, ölçülmüş değildir.",
        "S = −T·∫dA,  T = 1/(2πα′)",
        "Nambu–Goto eylemi: T gerilim, dA dünya yüzeyinin alan parçası. α′ (Regge eğimi) sicim uzunluğunun karesidir: ℓ<sub>s</sub> = √α′ (ħ = c = 1 birimlerinde).",
        "<strong>Düzeyler ve durum sayımı: kütle merdiveni</strong> İki ucu sabit telin kipleri sin(nπx/L) biçimindedir, frekansları temel frekansın tam katlarıdır. Kuantum mekaniğinde her kip bir harmonik salınıcıdır; m numaralı kipe bir kuantum eklemek enerjiyi m birim artırır. Uyarılmış kuantumların kip numaralarının toplamına <strong>düzey</strong> denir: N. Görelilikli sicimde bu titreşim enerjisi dışarıdan kütle olarak görünür; açık bosonik sicimde α′M² = N − 1 olur. Peki bir düzeyde kaç bağımsız durum vardır? N'yi tam sayıların toplamı olarak yazmanın her yolu, yani her <strong>bölüntü</strong>, bir osilatör listesidir ve her osilatör 24 enine yönden birini taşır. N = 2 için iki yol vardır: 2 numaralı kipten tek kuantum (24 durum) ya da 1 numaralı kipten iki kuantum (yönler sırasız seçilir: 24·25/2 = 300). Toplam 324 eder; bu, 25 uzay boyutunda simetrik ve izsiz bir tensörün bileşen sayısıdır: 25·26/2 − 1. <strong>2 · Kip sayımı ve kütle</strong> sekmesi aynı sayımı N = 30'a kadar yapar. Sayılar çok hızlı büyür: büyük N'de ln d(N), 4π√N gibi artar. Sekmedeki eğim okuması N = 100 çevresinde 11,335'tir; sınır değer 4π = 12,566'ya çok yavaş yaklaşır.",
        "α′M² = N − 1,  ∑ d(N)·q<sup>N</sup> = ∏<sub>m ≥ 1</sub> (1 − q<sup>m</sup>)<sup>−24</sup>",
        "d(N), N düzeyindeki durum sayısıdır: 1, 24, 324, 3200, 25 650, … Açık süpersicimde takyon yoktur ve merdiven M² = N/α′ ile kütlesiz düzeyden başlar. Durum sayısının üstel büyümesi Hagedorn davranışı diye anılır ve bir sıcaklık ölçeği tanımlar: k<sub>B</sub>T<sub>H</sub> = 1/(4π√α′)."
      ]
    },
    {
      "heading": "Dolanmayı say",
      "body": "Tüpün çevresinde bir tur attığında aynı yere dönersin. Modelde uzayın bir yönünün böyle kapandığını düşün. Bir sicim halkası bu yönü birden çok kez dolanabilir. Sarım sayısı w, bu dolanmayı tam sayıyla kaydeder. Tüp çizimi bu fikri canlandırmak için kullanılıyor.",
      "more": "Neden 26, neden 10?",
      "further": [
        "<strong>Neden 26, neden 10?</strong> Kuantum mekaniğinde hiçbir salınıcı tam duramaz; frekansı ω olan kipin ħω/2 kadar <strong>sıfır noktası enerjisi</strong> vardır. Sicimin frekansları 1, 2, 3, … ile orantılı sonsuz kipi olduğundan toplam ½(1 + 2 + 3 + …) biçiminde ıraksar. Fizikçiler bu toplama zeta düzenlileştirmesiyle −1/12 değerini atar; böylece her enine yön −1/24, sicimin titreşebildiği D − 2 enine yön birlikte −(D − 2)/24 katkı verir ve bosonik sicimin kütle formülü α′M² = N − a, a = (D − 2)/24 olur. Şimdi N = 1 düzeyine bak: burada D − 2 bileşenli bir vektör vardır. Görelilikte bu kadar bileşen ancak foton gibi kütlesiz bir parçacığa yeter; kütleli bir vektör D − 1 bileşen ister. Öyleyse bu düzey kütlesiz olmalı: a = 1, yani D = 26. Sekmede sınayabilirsin: <strong>Enine yön sayısı d = D − 2</strong> menüsünden 2'yi seçince N = 1 düzeyinde 2 durum ve α′M² = 0,917 okursun; kütleli bir vektör 3 durum ister, biri eksiktir. Fermiyonlar eklenip süpersimetri kurulunca aynı mantık D = 10 verir. Boyut sayısı bir tercih değil, kuramın iç tutarlılığının dayattığı bir sonuçtur.",
        "a = (D − 2)/24 = 1  ⇒  D = 26",
        "Σn = −1/12 sıradan bir eşitlik değildir; ıraksak toplama anlamlı sonlu bir değer atayan zeta düzenlileştirmesidir. Aynı D = 26 sonucu, toplamı hiç kullanmayan yöntemlerle de çıkar."
      ]
    },
    {
      "heading": "İki katkıyı izle",
      "body": "Yarıçapı sicimin doğal uzunluk birimiyle ölçüp r diyelim. Çember boyunca harekete ilişkin tam sayı n olsun. Kütle karesi hesabındaki iki katkıdan biri n²/r², öteki w²r² ile orantılıdır. Yarıçap artınca ilki küçülür, ikincisi büyür. Bu iki terimin toplamını izleyerek T-ikiliği denen ilişkiyi görebilirsin.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Küçük çemberle büyük çemberin ortak hesabı</strong> Animasyonda yol boyunca ilerlerken bir yandan da çemberin çevresinde dolandın. Şimdi yalnızca çemberi düşün. Uzunluğu 2πR olan bu çemberi beş kez saran bir ipin uzunluğu 10πR olur. Yarıçapı küçültürsen aynı sayıda sarım için daha az ipe ihtiyacın var. Kapalı sicim modelinde de sarımın enerjiye katkısı, tur sayısının mutlak değeri |w| ile yarıçapın çarpımına bağlıdır. Öte yandan çember boyunca izinli momentum n/R’dir. Bu kez yarıçap paydada. Kütle formülünde R yerine α′/R yazıp n ile w’nin yerini değiştir. İlk iki terim birbirinin yerine geçer. Sağ ve sol titreşim düzeylerini bağlayan n·w ise korunur. Bu eşleşme <strong>T-ikiliği</strong> için bir örnektir. Animasyondaki açık sarmal yolu bir sicimin fotoğrafı gibi yorumlama. Yalnızca çevresinde dolanabildiğin bir yönü resmediyor.",
        "α′M² = α′(n/R)² + (wR)²/α′ + 2(N + Ñ − 2),  N − Ñ = n·w",
        "n momentum sayısı, w sarım sayısı, N ve Ñ sağa ve sola giden titreşimlerin düzeyleridir (bosonik kapalı sicim, ħ = c = 1). T-ikiliği serbest sicimin spektrumunda ve pertürbasyon kuramının her mertebesinde kanıtlıdır. Süpersicimde IIA ile IIB kuramlarını, ayrıca iki heterotik kuramı birbirine bağlar; açık sicimde uç koşullarını serbestten sabite çevirir.",
        "<strong>İkilikler ve hologram</strong> 1990'larda bulunan ikilikler, 'beş ayrı kuram' tablosunu 'tek kuramın beş görünümü' resmine çevirdi; bu resim güçlü kanıtlarla desteklenir ama tam bir ispatı yoktur. <strong>S-ikiliği</strong>, bir kuramın güçlü etkileşimli hâlinin başka bir kuramın zayıf etkileşimli hâliyle aynı olduğunu söyler; hesaplanamayan bir problem, öteki tarafta kolay bir probleme dönüşür. En çarpıcı örnek Maldacena'nın sanısıdır: içinde kütle çekimi olan bir uzay (AdS₅ × S⁵), sınırında yaşayan ve kütle çekimi içermeyen bir kuantum alan kuramına denktir. Bir hacmin bilgisinin yüzeyine sığması <strong>holografik ilke</strong>dir ve kökü kara deliklerdedir: Bekenstein ve Hawking'e göre kara delik entropisi hacmiyle değil, ufkunun alanıyla orantılıdır. Bu formül de henüz gözlemle sınanmamıştır; Strominger ve Vafa'nın onu D-brane sayarak yeniden üretmesi, sicim kuramının en somut <em>kuramsal</em> başarısı sayılır. <strong>4 · Ölçekler</strong> sekmesinin altındaki üç kutu bu ayrımı tek bakışta verir: T-ikiliği ve durum sayımı kanıtlı matematiktir; S-ikiliği, AdS/CFT ve M-kuramı birer sanıdır.",
        "S<sub>BH</sub> = k<sub>B</sub>c³A / (4Għ)",
        "A ufuk alanı. Planck alanı ℓ<sub>P</sub>² = Għ/c³ cinsinden S/k<sub>B</sub> = A/(4ℓ<sub>P</sub>²): entropi, ufuktaki Planck alanı sayısının dörtte biridir.",
        "<strong>Enerji büyüyünce çarpıştırıcının yarıçapı ne kadar artar?</strong>",
        "Sabit 8 teslalık bir manyetik alanda ters yönlerde dolaşan iki proton demeti düşün. Toplam çarpışma enerjisini 13,6 TeV’den Planck enerjisine yükselttiğinde ideal bir çemberin yarıçapı kaç ışık yılına çıkar? Önce hangi niceliklerin orantılı olduğunu bul, sonra Ölçekler bölümünü kullan.",
        "Planck enerjisini E<sub>P</sub> = √(ħc⁵/G) ile hesapla. ħ = 1,0546 × 10⁻³⁴ J·s, c = 2,998 × 10⁸ m/s ve G = 6,674 × 10⁻¹¹ m³·kg⁻¹·s⁻² alırsan yaklaşık 1,956 × 10⁹ J elde edersin. 1 GeV yaklaşık 1,602 × 10⁻¹⁰ J olduğuna göre bu 1,221 × 10¹⁹ GeV eder.",
        "Alana dik giden proton için momentum p = eBρ. Burada ρ bükülme yarıçapı. Proton ışık hızına çok yakın hareket ediyorsa tek protonun enerjisi yaklaşık pc olur. İki eş enerjili protonun toplamı E olduğundan ρ ≈ E/(2ecB).",
        "Başlangıçta proton başına 6,8 TeV düşüyor. Enerjiyi elektronvolt cinsinden yazınca yük sadeleşir. ρ ≈ 6,8 × 10¹²/(2,998 × 10⁸ × 8) m ≈ 2.835 m. İdeal çemberin çevresi 17,8 km. Gerçek bir halkada doğrusal bölümler de bulunduğu için tünel daha uzun olabilir.",
        "Manyetik alan sabitken yarıçap enerjiyle aynı oranda artar. Enerjilerin oranı 1,221 × 10¹⁹/(1,36 × 10⁴) ≈ 8,98 × 10¹⁴. Başlangıç yarıçapını bu sayıyla çarpınca yaklaşık 2,54 × 10¹⁸ m bulursun. Bir ışık yılı 9,461 × 10¹⁵ m olduğundan yarıçap yaklaşık 269 ışık yılı eder.",
        "Varsayımsal halkanın yalnız bükme bölümü için çıkan çevre yaklaşık 1.690 ışık yılıdır. Bu hesap bir uzunluk ölçeğini karşılaştırmaya yarar. Halkanın kurulabilirliği veya sicimlerin varlığı hakkında deneysel kanıt sunmaz. Buradaki çıkarımın sınırı, kullandığın bağıntının yalnız yörünge eğriliğini vermesidir."
      ]
    }
  ],
  "lab": {
    "intro": "Önce tanıdık bir telin titreşimlerini incele. Sonra modelin izin verdiği durumları say ve iki çemberin tek bir toplam yerine bütün düzeylerde uyuşup uyuşmadığını araştır.",
    "experiments": [
      {
        "title": "Teldeki ritmi değiştir",
        "predict": "Temel titreşimden üçüncü harmoniğe geçtiğinde ölçülen frekans kaç katına çıkar ve kuramla arasındaki fark nasıl değişir?",
        "do": "<strong>1 · Titreşen sicim</strong> bölümünde varsayılan ayarlarla <strong>Ölçülen frekans</strong> okumasını bekle (<strong>Ağır çekim</strong> menüsünde 'Temel periyot 1 saniyede' işi hızlandırır). <strong>3. harmonik</strong> düğmesine bas. Sonra <strong>Harmonik numarası n</strong> kaydırıcısını 8 yap ve <strong>Izgara aralığı sayısı</strong> menüsünde sırayla 40, 80 ve 160'ı dene. Son olarak 40 aralığa dön ve <strong>Courant sayısı</strong> menüsünden C = 1'i seç.",
        "observe": "Temel kipte kuram 203,52 Hz, ölçülen 203,51 Hz'tir (fark −0,005 %). 3. harmonikte kuram 610,56 Hz, ölçülen 610,29 Hz (−0,043 %). n = 8'de kuram 1628,15 Hz'tir; ölçülen 40 aralıkta 1607,95 Hz (−1,241 %), 80 aralıkta 1623,13 Hz (−0,309 %), 160 aralıkta 1626,90 Hz (−0,077 %) çıkar. Her seferinde <strong>Izgaranın kendi frekansı</strong> okuması ölçümle örtüşür. C = 1 seçince 40 aralıkta bile 1628,15 Hz okursun.",
        "explain": "İdeal telde f<sub>n</sub> = n·v/(2L) kesindir: 3. harmonik tam 3 kat hızlıdır. Kalan fark telin değil, sayısal yöntemin özelliğidir: ızgara kısa dalgaları biraz yavaş taşır ve hata, bir dalga boyuna düşen aralık sayısının karesiyle ters orantılıdır; aralığı ikiye bölünce fark dörtte bire iner (1,241 → 0,309 → 0,077). C = 1 özel durumdur: şema ızgara noktalarında kesin çözümü verir. Menüdeki C = 1,02 ise CFL koşulunu aşar; varsayılan telde hesap yüz adım kadar sonra 'Kararsız' diye durur ve frekans 'Ölçülemez' olur.",
        "id": "deney-yuksek-kip-daha-hizli-mi-titrer-fark-kimin"
      },
      {
        "title": "Aynı düzeye çıkan yollar",
        "predict": "Üçüncü düzeydeki farklı titreşim birleşimlerinin durum sayılarını toplarsan bağımsız sayımla aynı sonucu bulur musun?",
        "do": "<strong>2 · Kip sayımı ve kütle</strong> bölümünde <strong>Düzey N</strong> kaydırıcısını 3'e getir ve bölüntü tablosunu oku. Sonra <strong>N = 4</strong>, <strong>N = 1: kütlesiz vektör</strong> ve <strong>N = 0: takyon</strong> düğmelerine bas. En sonda <strong>Enine yön sayısı d = D − 2</strong> menüsünden '2 (D = 4: tutarsız, karşılaştırma için)' seçeneğini seç ve Düzey N kaydırıcısını 1'e getir.",
        "observe": "N = 3 tablosu: α₋₁³ 2600, α₋₂ α₋₁ 576, α₋₃ 24 durum; toplam 3200. <strong>Üreteç fonksiyon katsayısı</strong> da 3200'dür, fark 0. N = 4'te 5 bölüntü ve 25 650 durum vardır. N = 1'de 24 durum ve α′M² = 0, N = 0'da tek durum ve α′M² = −1 okursun. d = 2 seçilince N = 1 düzeyinde 2 durum kalır ve <strong>Kütle karesi α′M²</strong> 0,917 olur; durum satırı bunun neden tutarsız olduğunu anlatır.",
        "explain": "Farklı kip numaraları bağımsız seçilir: 24 × 24 = 576. Aynı kipten k kuantum varsa yönlerin sırası önemsizdir, yinelemeli seçim sayılır: C(24 + k − 1, k); k = 3 için C(26, 3) = 2600. Sayım ile katsayının iki ayrı yoldan aynı sayıyı vermesi hesabın sağlamasıdır. N = 1'deki 24 durum ancak kütlesiz bir vektörün kutuplanmalarına yeter; d = 2'de aynı düzey kütleli çıkar ve bir durum eksik kalır. 26 boyutu seçen bu sayımdır. N = 0'daki takyon ise bosonik sicimin gerçekçi bir kuram olmadığını gösterir.",
        "id": "deney-durumlari-kendin-say-3200-nereden-geliyor"
      },
      {
        "title": "İki merdiveni karşılaştır",
        "predict": "İkinci yarıçapı birincinin 1,5 katı yaptığında hangi düzeyler ayrılıyor, ters yarıçapa döndüğünde ne görüyorsun?",
        "do": "<strong>3 · Sarılı boyut ve T-ikiliği</strong> bölümünü aç ve varsayılan okumaları not et. <strong>R′ = 1,5·R dene</strong> düğmesine bas, merdiven grafiğindeki renklere bak. <strong>R′ = α′/R yap</strong> düğmesiyle geri dön. Sonra <strong>Öz-ikili: R = √α′</strong> düğmesine bas ve <strong>Kütlesiz durum: R / R′</strong> okumasını izle.",
        "observe": "Varsayılanda <strong>R · R′ / α′</strong> 1,000'dir; iki yarıçapta da 11 322 029 durum vardır ve <strong>Sıralı spektrumda farklı düzey</strong> 0 / 10 okunur. R′ = 2,144 √α′ olunca çarpım 3,031'e çıkar, 25 / 26 düzey farklıdır, R′'de 11 225 937 durum kalır ve merdiven turuncuya döner. R′ = α′/R ile yeniden 0 / 10 görürsün. Öz-ikili yarıçapta kütlesiz durum sayısı 576'dan 676'ya çıkar.",
        "explain": "R'de momentum taşıyan en hafif durumlar (n = ±1, α′M² = −3,500) R′'de sarım durumu olarak aynı kütleyle karşına çıkar; tablonun son sütunu bu eşlemeyi satır satır gösterir. Rastgele iki yarıçap farklı spektrum verir: eşitlik çemberin büyüklüğüne değil, R·R′ = α′ koşuluna bağlıdır. R = √α′'de çember kendi eşidir ve n = w = ±1 gibi sektörler tam kütlesiz olur: 100 yeni kütlesiz durum (durum satırı hangi sektörden kaçının geldiğini sayar). Bu sonuç kuramın içinde kesindir; doğada sarılı bir boyut bulunduğunu göstermez. Model her yarıçapta takyon içerir.",
        "id": "deney-t-ikiligi-iki-cemberi-spektrumdan-ayirt-edebilir-misin"
      },
      {
        "title": "Ölçekler arasındaki uzaklık",
        "predict": "Çarpışma enerjisini sabit tutup mıknatıs alanını iki katına çıkarırsan bükülme yarıçapı ve Planck enerjisine kalan basamak sayısı nasıl değişir?",
        "do": "<strong>4 · Ölçekler</strong> bölümünde varsayılan <strong>LHC: 13,6 TeV</strong> okumalarını yaz. <strong>100 TeV</strong> düğmesine bas; ardından <strong>Bükücü mıknatıs alanı B</strong> kaydırıcısını 16,0 T yap. B'yi yeniden 8,0 T'ya getir ve <strong>Planck enerjisi</strong> düğmesine bas. En sonda sekmenin altındaki üç kutuyu oku.",
        "observe": "13,6 TeV'de <strong>E / E<sub>P</sub></strong> 1,11·10⁻¹⁵, <strong>Eksik basamak</strong> 14,95, <strong>Bükme yarıçapı ρ</strong> 2,84 km, <strong>Bükme çevresi 2πρ</strong> 17,8 km'dir. 100 TeV'de eksik basamak 14,09, çevre 131 km olur; 16,0 T ile 65,5 km'ye iner. Planck enerjisinde ρ 269 ışık yılı, 2πρ 1690 ışık yılıdır: LHC tünelinin 5,99·10¹⁴ katı. Üstteki tabloda hesaplanan Planck birimleri CODATA değerleriyle on milyonda bir düzeyinde uyuşur.",
        "explain": "ρ = (E/2)/(e·c·B): yarıçap enerjiyle doğru, alanla ters orantılıdır. Enerjiyi 7,35 katına çıkarmak logaritmik eksende bir basamak bile etmez (log₁₀ 7,35 ≈ 0,87); 15 basamaklık açığın 14'ü yerinde durur. Bu bir boyut analizidir: 2πρ gerçek tünel boyu değildir ve sicim ölçeğinin Planck ölçeğine yakın olduğu bir varsayımdır. Üç kutu da aynı ayrımı yapar: spektrum hesabı kesindir; AdS/CFT ve M-kuramı sanıdır; deneysel destek şimdiye dek yoktur.",
        "id": "deney-planck-olcegine-kac-basamak-var"
      }
    ]
  },
  "wow": [
    {
      "title": "Euler'in fonksiyonu, Veneziano'nun formülü",
      "body": "Sicim kuramının ilk denklemi fizik için yazılmamıştı. Euler'in 1730'larda incelediği beta fonksiyonunu 1968'de Veneziano hadron saçılmasını anlatmak için kullandı; bir-iki yıl içinde formülün titreşen bir ipin matematiği olduğu anlaşıldı. Kuram güçlü kuvveti açıklamak için doğdu, o işi 1973'te kuantum renk dinamiğine kaptırdı ve 1974'te kütle çekimi kuramı adayı olarak yeniden yorumlandı."
    },
    {
      "title": "Aynı kesit iki ayrı öykü anlatıyor",
      "body": "Yolun yarısında bir karınca yarım, öteki iki buçuk tur atmış. İkisi de çemberin en alt noktasında görünüyor. Kesitin büyütülmüş tek bir fotoğrafı bile aradaki iki tam turu geri getiremez. Eksik bilgi, fotoğrafın çözünürlüğünde mi yoksa kaydın süresinde mi? Tüm yol boyunca üst işarete dönüşleri kaydedersen iki karıncayı ayırabilirsin."
    },
    {
      "title": "1 + 2 + 3 + … = −1/12 ve 26 boyut",
      "body": "Bosonik sicimin sıfır noktası enerjisi sonsuz bir toplamdır. Bu toplama zeta düzenlileştirmesiyle −1/12 değeri atanınca, kuramın kütlesiz bir foton barındırabilmesi için uzayzamanın tam 26 boyutlu olması gerektiği çıkar; süpersimetriyle sayı 10'a iner. Ramanujan'ın 1913'te Hardy'ye yazdığı ilk mektupta da yer alan bu tuhaf toplam, bir fizik kuramının boyut sayısını belirler."
    }
  ],
  "worked": {
    "title": "Yarım ile ikiyi eşleştir",
    "prompt": "Yarıçap 0,5 iken momentum sayısı 1, sarım sayısı 2 olsun. Yarıçapı 2 olan çemberde aynı toplamı nasıl elde edersin?",
    "steps": [
      "Küçük çemberde momentum katkısı (1 ÷ 0,5)² = 4. Sarım katkısı (2 × 0,5)² = 1. Toplam 5.",
      "Büyük çemberde sayıları korursan bu kez (1 ÷ 2)² + (2 × 2)² = 0,25 + 16 = 16,25 bulursun.",
      "Büyük çemberde momentum sayısını 2, sarım sayısını 1 yap. Katkılar (2 ÷ 2)² = 1 ve (1 × 2)² = 4 olur."
    ],
    "result": "Toplam yeniden 5 oldu. İlk çemberdeki büyük katkı momentumdan, ikinci çemberdeki ise sarımdan geldi."
  },
  "misconceptions": [
    {
      "myth": "Sicim kuramı kanıtlanmış bir kuramdır; yalnızca ayrıntıları eksik.",
      "truth": "Bir sicim modelinin matematiksel tutarlılığını denetleyebilir, belirli terimlerin birbirini götürdüğünü gösterebilirsin. Bunun için bir hızlandırıcıya ihtiyacın yok. Buna karşılık temel parçacıkların gerçekten sicim titreşimleri olduğuna karar verebilmek için bu açıklamayı rakiplerinden ayıran deneysel kanıt gerekir. Ekrandaki durum sayımı böyle bir kanıt sağlamaz."
    },
    {
      "myth": "Sicimler bir maddeden yapılmış, tam Planck boyunda minik iplerdir.",
      "truth": "Kuramda sicim bir maddeden yapılmış değildir; madde sicimin titreşim hâllerinden ibarettir ve ipin 'neyden olduğu' sorusunun kuramda bir karşılığı yoktur. Uzunluğu da ölçülmüş bir sabit değildir: sicim ölçeği kuramın bir parametresidir ve Planck uzunluğuna eşit değil, ona yakın olması beklenir."
    },
    {
      "myth": "Fazla boyutlar başka evrenler ya da paralel dünyalardır.",
      "truth": "Kuramdaki fazla boyutlar başka bir yerde değildir; uzayın her noktasında, kıvrılmış ve çok küçük olarak durur. Bahçe hortumunun ikinci boyutu başka bir evrende değil, hortumun kendisindedir. 'Çoklu evren' sözü ise ayrı ve tartışmalı bir fikirdir: fazla boyutların farklı sarılma biçimleri farklı fizik yasaları verir ve bunların sayısı için anılan 10⁵⁰⁰ bir sayım değil, kaba bir tahmindir."
    },
    {
      "myth": "1. sekmedeki tel kuramdaki sicimin kendisidir: harmonik numarası büyüdükçe parçacık ağırlaşır.",
      "truth": "Tel yalnızca bir benzetmedir. Klasik telde yüksek harmonik daha hızlı titrer ama tel ağırlaşmaz; enerjisi genliğe bağlıdır ve her değeri alabilir. Kuantum sicimde uyarılma tam sayılı bir düzeyle sayılır ve dışarıdan kütle olarak görünür: bosonik açık sicimde α′M² = N − 1. Kuramdaki sicimin ayrı bir kütle yoğunluğu da yoktur. İki sistemin ortak yanı, titreşimin tam sayılarla numaralanan kiplere ayrılmasıdır."
    }
  ],
  "glossary": [
    {
      "term": "Sicim gerilimi (T) ve α′",
      "definition": "Sicimin birim uzunluk başına enerjisi; T = 1/(2πα′). α′ (Regge eğimi) sicim uzunluğunun karesidir ve kuramın boyut taşıyan tek parametresidir."
    },
    {
      "term": "Süpersimetri",
      "definition": "Her bosona bir fermiyon, her fermiyona bir boson eş öngören simetri; süpersicim kuramının tutarlılığı için gereklidir, ama eş parçacıkların hiçbiri bugüne dek gözlenmemiştir."
    },
    {
      "term": "Düzey (N) ve durum sayısı d(N)",
      "definition": "N, uyarılmış osilatörlerin kip numaralarının toplamıdır; d(N) o düzeydeki bağımsız durumların sayısıdır ve 24 enine yön için 1, 24, 324, 3200 … diye büyür."
    },
    {
      "term": "Takyon",
      "definition": "Kütle karesi negatif olan durum; ışıktan hızlı bir parçacık değil, kuramın çevresinde kurulduğu boşluğun kararsız olduğunun işaretidir."
    },
    {
      "term": "Graviton",
      "definition": "Kütle çekimini taşıdığı varsayılan, henüz gözlenmemiş kütlesiz spin-2 parçacık; kuramda kapalı sicimin kütlesiz düzeyinde kendiliğinden çıkar."
    },
    {
      "term": "Sarım sayısı (w)",
      "definition": "Kapalı bir sicimin sarılı boyutun çemberini kaç kez doladığını sayan tam sayı; noktasal parçacıkta karşılığı yoktur."
    },
    {
      "term": "İkilik (dualite)",
      "definition": "Görünüşte farklı iki tanımın aynı fiziği anlatması; T-ikiliği yarıçapları (R ↔ α′/R), S-ikiliği etkileşim şiddetlerini (g ↔ 1/g) değiş tokuş eder."
    },
    {
      "term": "Planck ölçeği",
      "definition": "ħ, G ve c sabitlerinden boyut analiziyle kurulan ölçek: ℓ<sub>P</sub> ≈ 1,616·10⁻³⁵ m, E<sub>P</sub> ≈ 1,22·10¹⁹ GeV; kütle çekimin kuantum etkilerinin önem kazanması beklenir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sicim kuramı bir lisans dersi değildir, ama ona giden yol lisansta döşenir. Üç taşıyıcı sütun vardır: Analitik Mekanik dersinde en küçük eylem ilkesiyle kurulan <strong>Lagrange mekaniği</strong> (Nambu–Goto eylemi onun bir uygulamasıdır), parçacıkları alanların kuantumları olarak gören <strong>kuantum alan kuramı</strong> ve kütle çekimini uzayzaman eğriliği olarak anlatan <strong>genel görelilik</strong>. Son ikisi, sicimden farklı olarak, sayısız deneyle sınanmış kuramlardır; sorun birleştikleri yerde çıkar: kuantum alan kuramıyla hesaplanan graviton saçılmaları yüksek enerjide denetlenemeyen sonsuzluklar verir. Sicim, etkileşim noktasını bir yüzeye yayarak bunları yumuşatmayı önerir. Laboratuvardaki dört sekme de birer lisans konusuna açılır: dalga denkleminin sayısal çözümü ve CFL koşulu Sayısal Analiz'e, bölüntüler ve üreteç fonksiyonlar Ayrık Matematik'e, durum sayısından sıcaklığa geçiş İstatistiksel Fizik'e, bükme yarıçapı Fizik II'ye çıkar. MIT'de Barton Zwiebach'ın lisans öğrencileri için tasarladığı 8.251 dersi bu yolu özel görelilik, temel kuantum mekaniği ve elektromanyetizma bilen bir öğrenciyle yürür; ders notları ve problem setleri açıktır.",
      "Matematik tarafında sicim kuramı bir diferansiyel geometri ve topoloji okuludur: Calabi–Yau uzayları, Riemann yüzeyleri, Lie grupları (E₈ ve SO(32) bunlardandır), konformal alan kuramı. Duran dalga, Fourier kipleri, harmonik salınıcı ve simetri gibi ilk yıl kavramlarının her biri burada ileri bir biçimde yeniden karşına çıkar. Alanın bugünkü sınırı iki uçtadır: bir yanda AdS/CFT'nin kuark-gluon plazması ve kuantum dolanıklık gibi sorulara bir hesap aracı olarak uygulanması, öte yanda kuramın hangi gözlemle çürütülebileceği sorusu. İkincisine dürüst bir cevap verebilen kuşak, bu alanın geleceğini belirleyecek."
    ],
    "topics": [
      "Lagrange mekaniği ve eylem ilkesi",
      "Kuantum harmonik salınıcı",
      "Dalga denkleminin sayısal çözümü",
      "Bölüntüler ve üreteç fonksiyonlar",
      "Kuantum alan kuramı",
      "Genel görelilik",
      "Diferansiyel geometri ve Calabi–Yau uzayları",
      "Kara delik termodinamiği"
    ]
  },
  "quiz": [
    {
      "question": "Çemberin yarıçapı iki katına çıkıyor. Momentum ve sarım sayıları sabit. Sarım katkısı nasıl değişir?",
      "options": [
        "İki katına çıkar.",
        "Yarıya iner.",
        "Dört katına çıkar.",
        "Dörtte bire iner."
      ],
      "answer": 2,
      "explanation": "Sarım katkısında yarıçapın karesi bulunur. Yarıçapı ikiyle çarpmak bu terimi dörtle çarpar."
    },
    {
      "question": "Yarıçapı R = 4 √α′ olan bir çemberin spektrumu hangi yarıçaplı çemberinkiyle düzey düzey aynıdır ve R'deki n = 1 momentum durumunun karşılığı orada nedir?",
      "options": [
        "2 √α′; yine n = 1 momentum durumu",
        "0,5 √α′; w = 2 sarım durumu",
        "0,25 √α′; w = 1 sarım durumu",
        "Hiçbiri; her yarıçapın spektrumu kendine özgüdür"
      ],
      "answer": 2,
      "explanation": "T-ikiliği R ↔ α′/R ve n ↔ w değiş tokuşudur: 4 √α′'nin eşi 0,25 √α′'dir. Sağlaması: R = 4'te n = 1 momentumunun katkısı α′(n/R)² = 1/16; R′ = 0,25'te w = 1 sarımının katkısı (wR′)²/α′ = 1/16. Büyük çemberde ucuz olan momentum, küçük çemberde ucuz olan sarımla yer değiştirir. Sekmede iki kaydırıcıyı uçlara çekip deneyebilirsin."
    },
    {
      "question": "13,6 TeV'lik bir çarpıştırıcıda 'eksik basamak' 14,95'tir. Enerjiyi tam 10 katına, 136 TeV'e çıkarırsan bu okuma ne olur ve aynı mıknatıslarla bükme çevresi nasıl değişir?",
      "options": [
        "1,495 olur; çevre değişmez",
        "13,95 olur; çevre 10 katına çıkar",
        "4,95 olur; çevre 10 katına çıkar",
        "13,95 olur; çevre 100 katına çıkar"
      ],
      "answer": 1,
      "explanation": "Eksik basamak log₁₀(E<sub>P</sub>/E) olduğundan enerjiyi 10 katına çıkarmak onu yalnızca 1 azaltır: 13,95. Bükme yarıçapı ρ = (E/2)/(e·c·B) enerjiyle doğru orantılıdır; çevre 17,8 km'den 178 km'ye çıkar. Her yeni basamak on kat büyük bir halka ister ve geriye hâlâ yaklaşık 14 basamak kalır. Doğrudan sınamanın neden ulaşılmaz göründüğü bu orandan okunur."
    }
  ],
  "next": [
    {
      "href": "duran-dalgalar.html",
      "title": "Duran Dalgalar: Tel, Hava Sütunu ve Harmonikler",
      "why": "1. sekmedeki telin tam hâli: titreştiricinin frekansını değiştirip rezonansı ara, teli farklı noktalardan çekince hangi harmoniklerin kaybolduğunu gör."
    },
    {
      "href": "kuantum-dalga.html",
      "title": "Kuantum Dalga Fonksiyonu: Kuyular, Süperpozisyon ve Tünelleme",
      "why": "Sicimin her kipi bir harmonik osilatördür: osilatörün eşit aralıklı enerji düzeylerini Schrödinger denklemini ızgarada çözerek bul ve kesin değerlerle karşılaştır."
    },
    {
      "href": "lorentz-kuvveti.html",
      "title": "Lorentz Kuvveti: Yüklü Parçacık Laboratuvarı",
      "why": "Ölçekler sekmesindeki bükme yarıçapının kaynağı: manyetik alanda dönen yüklü parçacığın yörüngesinden r = mv/(|q|B) bağıntısını ölç."
    },
    {
      "href": "gorelilik-uzayzaman.html",
      "title": "Özel Görelilik: Uzay-Zaman Diyagramı",
      "why": "Dünya çizgisinin ne olduğunu Minkowski diyagramında gör; sicimin dünya yüzeyi bu çizginin bir boyut büyüğüdür."
    }
  ],
  "sources": [
    {
      "title": "MIT OCW · 8.251 String Theory for Undergraduates (Zwiebach)",
      "url": "https://ocw.mit.edu/courses/8-251-string-theory-for-undergraduates-spring-2007/",
      "note": "Lisans düzeyinde sicim kuramına giriş; ders notları, problem setleri ve sınavlar (İngilizce)."
    },
    {
      "title": "Wikipedia · History of string theory",
      "url": "https://en.wikipedia.org/wiki/History_of_string_theory",
      "note": "Veneziano'dan iki süpersicim devrimine, D-brane'lere ve AdS/CFT'ye tarih sırası; isimler ve yıllar."
    },
    {
      "title": "Wikipedia · String theory",
      "url": "https://en.wikipedia.org/wiki/String_theory",
      "note": "Beş süpersicim kuramı, ikilikler, kara delik entropisi hesabı ve eleştiriler için kapsamlı başlangıç noktası."
    },
    {
      "title": "Maldacena (1997) · The Large N Limit of Superconformal Field Theories and Supergravity",
      "url": "https://arxiv.org/abs/hep-th/9711200",
      "note": "AdS/CFT sanısının ortaya atıldığı makale (27 Kasım 1997); özeti neyin öne sürüldüğünü görmek için okunabilir."
    },
    {
      "title": "Strominger & Vafa (1996) · Microscopic Origin of the Bekenstein-Hawking Entropy",
      "url": "https://arxiv.org/abs/hep-th/9601029",
      "note": "Beş boyutlu uç kara deliklerin entropisinin durum sayımıyla elde edildiği makale; defterdeki kara delik entropisi hesabının birincil kaynağı."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Beş tam tur": {
      "at": 500,
      "question": "Nokta çemberin altında. Önceki geçişlerden kaçını cetvelde görüyorsun? Yalnızca sağdaki görüntüye bakmak neden yetmez?",
      "description": "Sağdaki nokta altta. Yarı yolda 2,5 tur birikmiş. Alttaki cetvelde iki geçiş işaretli."
    },
    "Bir tam tur": {
      "at": 500,
      "question": "Yarı yolda kesitteki nokta beş turluk denemeyle aynı yerde. Hangi kayda bakarsan henüz bir tam turun bitmediğini anlarsın?",
      "description": "Sağdaki kesitte nokta altta. Cetvelin yarısı dolu, fakat üst işarete dönüş çizgisi yok. Yalnız yarım tur tamamlandı."
    }
  },
  "reading": {
    "question": "Bir çemberi küçültüp ötekini büyütürsen aynı sonucu nasıl bulabilirsin?",
    "intro": "Bir kâğıt tüpün çevresine iki renk iplik sardığını düşün. İkisi de aynı işarette başlayıp öteki uçta aynı işarette bitiyor. Biri tüpü bir kez, öteki beş kez dolanıyor. Tüp uzaktan bir çizgi gibi göründüğünde bu farkı hangi kayıt saklar?",
    "lens": "Sarı nokta üst işarete her döndüğünde alttaki cetvelde bir çizgi beliriyor. Yolun yarısında sağdaki kesitle bu çizgileri birlikte oku.",
    "practice": "İki çemberi eşleştir",
    "takeaway": "İki çemberde aynı toplamı bulmak için yarıçapı tersine çevirirken momentum ve sarım sayılarını da değiş tokuş ettik. Böyle bir eşitlik modelin matematiksel bir özelliğidir. Doğadaki karşılığını sınamak ayrıca gözlem gerektirir."
  }
};
