window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kirinim-izgarasi"] = {
  "predict": "Yarık sayısı yarıya indiğinde zinciri kapatan ilk faz farkı kaç derece olur?",
  "transfer": {
    "prompt": "Aynı ızgaranın yalnız dört yarığını aydınlatırsan 560 nm ışık için ilk sönmedeki yol farkı ne olur?",
    "answer": "Dört ok kare oluşturur. 90° faz farkı için dalga boyunun dörtte biri gerekir. 560/4 = 140 nm olur."
  },
  "slug": "kirinim-izgarasi",
  "title": "Kırınım Izgarası: Işığın Parmak İzini Okuyan Çizgiler",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir kırınım ızgarasındaki dalgaları uç uca ekle. Ok sayısı arttıkça ilk sönme için gereken faz farkının nasıl değiştiğini ölç.",
  "hook": "Izgaraya daha çok yarık eklemek ilk karanlığı neden merkeze yaklaştırır? Eşit uzunlukta birkaç oku uç uca diz. Başlangıçta hepsi ileri baksın. Her yeni oku bir öncekine göre aynı miktarda döndür. İlk kez başlangıca dönmen için ok başına ne kadar dönmek gerekir?",
  "bigIdea": "Her yarıktan gelen dalga bir okla gösterilebilir. Okların boyu katkıların büyüklüğünü, aralarındaki açı <strong>faz farkını</strong> verir. Zincir kapanırsa toplam elektrik alanı ve ışık şiddeti sıfıra iner.",
  "story": [
    "Francis Hopkinson bir ipek mendili gerip uzaktaki sokak lambasına baktığında koyu çizgiler gördü. Mendili sağa sola oynatınca çizgiler yerinde kaldı. Gördüğü şey ipliklerin görüntüsüyse neden onlarla birlikte hareket etmiyordu? Hopkinson’ın 1785’te mektupla anlattığı bu gözlemi David Rittenhouse düzenli aralıklarla gerdiği kıllarla tekrarladı. Ortadaki renksiz çizginin iki yanında renkli görüntüler belirdi. Şimdi animasyondaki okları düşün. Izgarayı yana kaydırmak komşu yarıkların aralığını değiştirmez. Bu yüzden aynı yönde baktığında komşu oklar arasındaki faz farkı da korunur. Joseph Fraunhofer, ince tellerden yaptığı ızgaraları kullanarak tayf çizgilerinin yerini dalga boyu ölçümüne dönüştürdü.",
    "Çizgilerin anlamını 1859'da Heidelberg'de Gustav Kirchhoff ile Robert Bunsen çözdü: her element alevde kendine özgü parlak çizgiler yayar ve daha sıcak bir kaynağın önünde dururken aynı çizgileri karanlık olarak soğurur. Güneş'in karanlık D çifti, Güneş atmosferindeki sodyumun imzasıydı. İkili, prizmalı spektroskoplarıyla 1860'ta Dürkheim maden suyunda iki mavi çizgiden sezyumu, 1861'de lepidolit mineralinde koyu kırmızı çizgilerden rubidyumu buldu; iki elementin adı da Latincede bu renkleri anlatır. 18 Ağustos 1868'deki tam Güneş tutulmasında, aralarında Hindistan'daki Jules Janssen'in de bulunduğu gözlemciler, Güneş'in kenarındaki çıkıntıların tayfında sodyumun D çizgilerine çok yakın, parlak sarı bir çizgi gördü. Norman Lockyer aynı yılın Ekim'inde çizgiyi İngiltere'den gözledi, ona D₃ adını verdi ve Dünya'da bilinmeyen bir elementten geldiğini öne sürdü: Yunanca Güneş'ten <strong>helyum</strong>. Kanıt 27 yıl bekledi: William Ramsay 1895'te uranyum minerali kleveitten çıkan gazda aynı sarı çizgiyi gördü.",
    "Ölçümün inceliği ızgaranın kalitesine bağlıydı ve 19. yüzyılın sonunda en iyileri Baltimore'dan çıktı. Johns Hopkins Üniversitesi'nde Henry Rowland, elmas uçla metal ya da cama on binlerce çizgiyi eşit aralıkla çizen son derece hassas bölme makineleri kurdu; içbükey ızgaralarını 1882'de tanıttı, 1888'de Güneş tayfının fotoğrafik haritasını, 1898'de Güneş dalga boyları tablosunu yayımladı. Bu arada Basel'de bir kız okulunda matematik öğreten 60 yaşındaki Johann Balmer, Anders Ångström'ün ölçtüğü dört hidrojen çizgisinin dalga boylarında bir düzen aradı ve 1885'te hepsinin tek bir sabitle, λ = B·n²/(n² − 4) biçiminde yazılabildiğini buldu; B yaklaşık 364.6 nm'dir. Formül n = 7 için 397.0 nm'de beşinci bir çizgi öngördü ve Basel'deki meslektaşı Eduard Hagenbach, Ångström'ün o yerde bir çizgi gözlemiş olduğunu haber verdi: sayfadaki Hε. Johannes Rydberg 1888–1890'da formülü dalga sayısıyla yeniden yazıp genelleştirdi. Formülün neden işlediğini 1913'te Niels Bohr'un atom modeli açıkladı: Rydberg sabiti elektronun kütlesi ve yükü, Planck sabiti ve ışık hızı gibi temel sabitlerden hesaplanabiliyordu."
  ],
  "core": [
    {
      "heading": "Aynı yöne bakan oklar",
      "body": "Tam karşıda tüm yarıklardan gelen ışığın yolları eşittir. Okları aynı yönü koruyarak eklersen tek bir uzun ok oluşur. Eş genlikli altı yarığın toplam alan genliği bir yarığınkinin altı katı olur.",
      "more": "Oklar kapanınca ışık neden kayboluyor?",
      "further": [
        "<strong>Oklar kapanınca ışık neden kayboluyor?</strong> Izgaraya dik gelen tek renkli bir dalga düşün. Araları d kadar açık iki komşu yarığın uzak bir ekrana gönderdiği ışığın yol farkı, θ yönünde d·sin θ olur. Bir dalga boyu fazladan yol, bir tam dönüşe karşılık gelir. Yol farkı dalga boyunun altıda biriyse her yeni oku çizerken 60° dönersin. Üç oku uç uca eklediğinde son uç başlangıçtan iki ok boyu uzaktadır. Aynı şekilde üç ok daha ekle. Altıgen kapanır ve toplam genlik sıfır olur. Bu okların her birine <strong>fazör</strong> diyoruz. N eş fazör, aralarındaki açı 360°/N olduğunda ilk kez kapanır. Yarık sayısını iki katına çıkarınca ilk karanlığa ulaşmak için gereken faz farkı yarıya iner.",
        "I(θ) = I<sub>1</sub>(θ)·[sin(Nγ)/sin γ]²,  γ = φ/2 = πd·sin θ/λ",
        "I₁, tek yarığın θ yönündeki şiddetidir. Animasyonda çok dar yarıklar için yalnızca köşeli parantezdeki çarpanın karesini N²’ye bölerek çizdik. γ, π’nin tam katı olduğunda bu oranı limitten 1 bulursun.",
        "<strong>Izgara denklemi, mertebeler ve renk sırası</strong> Ana tepelerin yeri yalnız d'ye ve λ'ya bağlıdır: d·sin θ = mλ. sin θ 1'i aşamayacağından en yüksek <strong>mertebe</strong> m<sub>max</sub> = ⌊d/λ⌋'dır. Milimetrede 600 çizgilik ızgarada d = 1.667 µm; He-Ne lazerinin 632.8 nm'si için θ₁ = 22.31°, θ₂ = 49.41°, m = 3 ise sin θ = 1.14 isteyeceği için yoktur. Açı λ ile büyür, bu yüzden kırmızı mordan çok sapar; prizmada sıra terstir. Denklemin türevi <strong>açısal dağıtımı</strong> verir: yüksek mertebe ve sık çizgi renkleri daha geniş açıya yayar. Beyaz ışıkta birinci mertebe temizdir (2 × 380 > 750 nm), ama ikinci mertebenin 570–750 nm kısmı üçüncünün 380–500 nm kısmıyla aynı açılara düşer, çünkü 2λ₂ = 3λ₃; spektrograflar bu yüzden mertebe ayırıcı süzgeç kullanır. Işık eğik gelirse sağ taraf aynı kalır, sol taraf d(sin θ<sub>m</sub> − sin θ<sub>i</sub>) olur.",
        "d·sin θ = mλ  ·  dθ/dλ = m/(d·cos θ)",
        "m = 0, ±1, ±2, …; açılar ızgara normalinden ölçülür. dθ/dλ, iki yakın rengin kaç radyan ayrıldığını söyler."
      ]
    },
    {
      "heading": "Bir çokgen kur",
      "body": "Üç eşit oku her seferinde 120° döndürerek eklersen bir üçgen kapanır. Altı okta 60° yeter. Bu açı dalgaların faz farkını anlatır. Işığa baktığın yönün yüzey normaline göre yaptığı açı farklıdır.",
      "more": "Tek yarık zarfı ve kaybolan mertebeler",
      "further": [
        "<strong>Tek yarık zarfı ve kaybolan mertebeler</strong> Gerçek yarıkların bir genişliği a vardır ve her yarık ışığı tek yarık deseninin (sin β/β)² <strong>zarfı</strong> içinde yollar. Izgaranın deseni iki çarpanın çarpımıdır: N yarık tepelerin yerini ve inceliğini, zarf parlaklıklarını belirler. d/a bir tam sayıysa o mertebe zarfın sıfırına düşer ve kaybolur: sayfadaki d = 3a ayarında (d = 6.00 µm, a = 2.00 µm) m = ±3, ±6, ±9 yoktur. Zarfın eğimi bir iz daha bırakır: çarpımın tepeleri merkeze doğru çekilir. Sayfanın varsayılan ayarında (d = 5.00 µm, a = 1.50 µm, λ = 632.8 nm) N = 2'de birinci tepe 7.0462°'de, kuramın 7.2709°'sinden 3.09 % içeridedir; N = 10'da 7.2638°'dedir (−0.10 %). Kayma, zarfın eğiminin tepenin eğriliğine oranıdır ve eğrilik N² ile büyüdüğü için kabaca 1/N² ile söner. Sıfırlar ise ızgara çarpanının sıfırlarıdır, kıpırdamaz; Δ(sin θ) = λ/(Nd) bu yüzden tam çıkar.",
        "I/I<sub>0</sub> = (sin β/β)²·[sin Nγ/(N sin γ)]²,  β = πa·sin θ/λ = (a/d)·γ",
        "d/a = p tam sayıysa m = ±p, ±2p, … kaybolur. N = 2 için bu, çift yarık sayfasındaki cos² × zarf deseninin kendisidir.",
        "<strong>Çözme gücü: R = mN ve Rayleigh ölçütü</strong> λ ve λ + Δλ aynı mertebede biraz farklı açılara düşer. sin θ cinsinden iki tepenin aralığı mΔλ/d, her tepenin ilk sıfırına uzaklığı λ/(Nd)'dir. <strong>Rayleigh ölçütüne</strong> göre iki çizgi, birinin tepesi ötekinin ilk sıfırına düştüğünde ayrılmış sayılır: mΔλ/d = λ/(Nd), yani λ/Δλ = mN. d sadeleşti: <strong>çözme gücü</strong> çizgilerin sıklığına değil, ışığı alan çizgi sayısına ve mertebeye bağlıdır. Sodyumun D çifti için λ/Δλ = 986.4: birinci mertebede en az 987, ikincide 494 çizgi gerekir. Daha derin bir sınır da var: mN = Nd·sin θ/λ = W·sin θ/λ olduğundan dik gelişte çözme gücü, aydınlatılan genişliğin W kaç dalga boyu olduğunu aşamaz. Ölçüt bir uzlaşımdır: eşit parlaklıktaki iki çizgide sınırdaki çukur 19 % derinliktedir (8/π² = 0.81); D₂, D₁'den iki kat parlak olduğundan sayfada sınırdaki çukur yalnız 2 % civarındadır.",
        "R = λ/Δλ = mN  ·  R ≤ W/λ (dik geliş)",
        "N ışık alan çizgi sayısı, W = Nd aydınlatılan genişlik. Sayfada 'Çözme gücü R = |m|·N' kartında okunur."
      ]
    },
    {
      "heading": "Renkleri ayır",
      "body": "Bir ızgarada yarıklar arasındaki uzaklık sabitse farklı dalga boyları farklı yönlerde yeniden aynı faza gelir. Yakın renkleri ayırabilmek için tepe merkezlerinin uzaklığı kadar tepelerin genişliğini de bilmelisin.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Balmer, Rydberg ve protonun kütlesi</strong> Hidrojenin görünür çizgileri, elektronun n = 3, 4, 5, … düzeylerinden n = 2'ye inişleridir ve dalga sayıları Rydberg formülüne uyar. Bohr modeli sabiti temel sabitlerden verir: R<sub>∞</sub> = mₑe⁴/(8ε₀²h³c) = 10 973 731.568 m⁻¹. Bu değer sonsuz ağır bir çekirdek içindir. Gerçekte proton da ortak kütle merkezi çevresinde döner; elektron kütlesinin yerine <strong>indirgenmiş kütle</strong> μ = mₑmₚ/(mₑ + mₚ) girer ve hidrojenin sabiti 0.054 % küçülür: R<sub>H</sub> = 10 967 758 m⁻¹. Bir tuzak daha var: ızgara havadaki dalga boyunu ölçer, formül vakumdakini ister. Hα'da havanın kırılma indisi 1.000276'dır; dönüşüm atlanırsa R 0.028 % büyük çıkar, indirgenmiş kütle etkisinin yarısı kadar. Sayfada 0.01°'lik ölçekle ölçülen bütün Balmer çizgileri R = 1.09672 × 10⁷ m⁻¹ verir: R<sub>H</sub>'den yalnız 0.005 %, R<sub>∞</sub>'dan 0.059 % uzak. Ölçüm protonun kütlesini görür.",
        "1/λ<sub>vak</sub> = R<sub>H</sub>·(1/2² − 1/n²),  R<sub>H</sub> = R<sub>∞</sub>/(1 + mₑ/mₚ),  λ<sub>vak</sub> = n<sub>hava</sub>·λ<sub>hava</sub>",
        "n = 3, 4, 5, 6, 7 sırasıyla Hα, Hβ, Hγ, Hδ, Hε; mₑ/mₚ = 1/1836.15. Döteryumda çekirdek iki kat ağırdır ve bütün çizgiler 0.027 % kısalır.",
        "<strong>Sodyum çiftini ayırmak için kaç çizgi?</strong>",
        "Sodyumun iki sarı çizgisinin dalga boyları 588,9950 ve 589,5924 nm. Milimetrede 600 çizgili bir ızgarayı dik aydınlatıyorsun. Birinci ve ikinci mertebede bu çifti ayırmak için en az kaç çizgi aydınlanmalı? Dürbünün açısını 0,01° aralıklarla okuyabiliyorsan iki tepe arasına kaç adım sığar?",
        "Ortalama dalga boyu 589,2937 nm. Aradaki fark yalnızca 0,5974 nm. Oranları yaklaşık 986,43 olduğu için Rayleigh ölçütüne göre mN en az bu değere ulaşmalı.",
        "Çizgi sayısını yukarı yuvarla. Birinci mertebede 987 çizgi, ikinci mertebede 494 çizgi gerekiyor. Milimetreye 600 çizgi sığdığı için aydınlatılan genişlikler sırasıyla 987/600 = 1,645 mm ve 494/600 ≈ 0,8233 mm.",
        "d = 1/600 mm için sin θ = mλ/d bağıntısını kullan. Birinci mertebede 20,6952° ve 20,7172° bulursun. Araları yaklaşık 0,022°. İkinci mertebede 44,9747° ile 45,0328° arasındaki fark yaklaşık 0,058°.",
        "Dürbündeki ölçekte ilk fark iki, ikinci fark altı adıma yakın. Ama tek bir geniş tepe görüyorsan daha ince işaretler onu ikiye ayıramaz. Önce ızgaranın yeterince dar tepeler üretmesi gerekiyor.",
        "Spektrometrede <strong>Na çifti, m = 1</strong> düğmesine bas. Genişliği 1,65 mm’den 1,64 mm’ye indir. Aydınlanan çizgi sayısı 990’dan 984’e düşüp 987 eşiğinin altına indiğinde Rayleigh kartını yeniden oku.",
        "Sodyum çiftini ideal ızgarada ayırmak için birinci mertebede en az 987, ikinci mertebede 494 çizginin aydınlanması gerekir. İkinci mertebede çizgilerin açısal aralığı da 0,022°’den 0,058°’ye çıkar. Aydınlatılan çizgi sayısını ve açıyı okuduğun ölçeğin çözünürlüğünü iki ayrı sınır olarak karşılaştır."
      ]
    }
  ],
  "lab": {
    "intro": "Okla bulduğun ilk karanlığı gerçek bir çizgi çiftini ayırma problemiyle karşılaştır.",
    "experiments": [
      {
        "title": "Tepenin genişliği",
        "predict": "Yarık sayısı artınca tepenin yönü mü genişliği mi daha çok değişir?",
        "do": "Desen bölümünde Sıfırla'ya, sonra N = 2 düğmesine bas; grafik m = 0 ile m = 1 arasını gösterir. Tablodaki açı, Δ(sin θ) ve ikincil maksimum satırlarını oku. Ardından N = 10'a bas, Grafik aralığını 'Seçili ana maksimumun çevresi' yap ve tepenin daralışına bak.",
        "observe": "Kuram iki durumda da θ₁ = 7.2709° der. N = 2'de ölçülen tepe 7.0462° (−3.09 %), Δ(sin θ) 0.063280, ikincil maksimum 0; N = 10'da 7.2638° (−0.10 %), Δ(sin θ) 0.012656, yani tam beş kat dar, ve 8 ikincil maksimum. İki durumda da Δ(sin θ) satırının farkı 0.00 %'dır; merkez tepe kartı N² = 4'ten 100'e çıkar.",
        "explain": "Tepelerin yerini d belirler, N değil. N, fazör zincirinin ne çabuk kapandığını belirler: ilk sıfır Nφ = 2π'de, yani λ/(Nd)'dedir. Sıfırlar ızgara çarpanından geldiği için zarf onları kaydıramaz. Tepenin içeri kayması ise tek yarık zarfının eğiminden gelir ve tepe daraldıkça kabaca 1/N² ile söner: N = 100'de ölçülen açı 7.2708°'dir, kuramdan yalnız 0.0001° içeride.",
        "id": "deney-iki-yariktan-on-yariga"
      },
      {
        "title": "Sarı çizgi çifti",
        "predict": "Aydınlatılan ızgara genişliği azalınca iki yakın çizgi hâlâ seçilir mi?",
        "do": "Spektrometre bölümünde Sıfırla'ya, sonra 'Na çifti, m = 1' düğmesine bas; 'Kıl çizgisinde' kartını ve durum satırını oku. Kıl çizgisini çizgiye hizala'ya bas, 'Tek okumadan λ' kartını not et; −0.01°'ye iki kez basıp öbür çizgiyi oku. W'yi 1.65 ve 1.64 mm yapıp her seferinde 'Na çifti, m = 1'e yeniden bas. Son olarak W = 2.00 mm'de 'Na çifti, m = 2'ye bas, hizala; +0.1°'ye bir kez basıp yeniden hizala.",
        "observe": "W = 2.00 mm'de kart 'Na D₂ ile Na D₁ arası, m = +1' der; durum satırı R = 1200 ≥ 986.4 ve çukur %39.7 verir. Hizalama D₁'i 20.72°'de 589.67 nm, iki adım sonra D₂'yi 20.70°'de 589.12 nm okur: fark 0.55 nm, gerçeğinden %8 az. 1.65 mm'de ölçüt hâlâ 'çözülür', çukur yalnız %2.0; 1.64 mm'de kart 'Na D₂ + Na D₁, m = +1' ve 'çözülmemiş: tek çizgi gibi görünür' der. İkinci mertebede 588.95 ve 589.56 nm: fark 0.61 nm, sapma %2.",
        "explain": "Rayleigh sınırı N = λ/(mΔλ)'dır: birinci mertebede 990 çizgi geçer, 984 geçemez. D₂, D₁'den iki kat parlak olduğundan sınırdaki çukur eşit çizgilerdeki 19 % değil, 2 % kadardır; ölçüt bir uzlaşımdır. Okumada asıl sınır ölçektir: birinci mertebedeki 0.022°'lik aralık 0.01°'lik adımlarla 0.02° okunur. İkinci mertebede açısal dağıtım m/(d·cos θ) 2.6 kat büyür, aralık 0.058°'ye çıkar ve aynı yuvarlama Δλ'yı yalnız %2 bozar.",
        "id": "deney-sodyum-ciftini-ayir-sonra-olc"
      },
      {
        "title": "Tayftan sabite",
        "predict": "Aynı çizgiyi iki yanda ölçmek başlangıç yönü hatasına karşı nasıl yardımcı olur?",
        "do": "Spektrometre bölümünde Sıfırla'ya bas (hidrojen, 600 çizgi/mm, W = 2.00 mm) ve Bütün çizgileri ölç düğmesine bas. Kayıt tablosunu ve Rydberg tablosunu oku. Sonra Ölçeğin sıfırı kaymış kutusunu işaretle (kayıtlar silinir), yeniden ölç ve Hα satırına bak.",
        "observe": "28 okuma ve sıfır okuması gelir: Hα iki, öbür dört çizgi üçer mertebede, her biri iki yandan. Hα, m = 1: θ = 23.190°, λ = 656.30 nm, NIST'ten +0.003 %. Rydberg tablosu R = 1.09672 × 10⁷ m⁻¹ gösterir: R<sub>H</sub>'den −0.005 %, R<sub>∞</sub>'dan −0.059 %. Sıfır hatasıyla Hα okumaları +23.49° ve −22.89° olur, ama θ ve R hiç değişmez.",
        "explain": "Ölçüm R<sub>H</sub>'yi seçer: çekirdek sonsuz ağır değildir. Bunu görmek iki dikkat ister. Hava–vakum dönüşümü atlansa R 0.028 % büyürdü. θ = (φ₊ − φ₋)/2 ise ölçeğin sıfır hatasını götürür; sıfır düzeltmesi yapmadan yalnız + yandaki okumalar kullanılsaydı hata −1.07 % olurdu, aranan etkinin yirmi katı.",
        "id": "deney-rydberg-sabiti-ve-protonun-kutlesi"
      },
      {
        "title": "Disk izleri",
        "predict": "İki yandaki lekelerin uzaklığı büyürse hesaplanan iz aralığı nasıl değişir?",
        "do": "CD, DVD ve Blu-ray bölümünde Sıfırla'ya bas ve tablodaki iz aralığını oku (imleçler ±4.0 cm'de). İmleçleri ±1 lekelerine koy düğmesine bas. D'yi 30 cm yapıp düğmeye yeniden bas. Son olarak Disk menüsünden DVD'yi, sonra Blu-ray'i seç ve üç lazeri dene.",
        "observe": "Kartlar θ₁ = 23.97° ve y₁ = 4.446 cm der. İmleçler ±4.0 cm'deyken p = 1750 nm (+9.39 %); lekelere konunca ±4.4 cm ve p = 1614 nm (+0.87 %), cetvel belirsizliği ± 10.6 nm. D = 30 cm'de ±13.3 cm ve p = 1604 nm (+0.24 %, ± 3.5 nm). DVD 650 nm'de tek mertebe verir, 61.45°'de. Blu-ray hiçbir lazerle birinci mertebe vermez.",
        "explain": "p = λ/sin(atan(Δy/2D)). Cetvelin ±0.5 mm hatası sabittir; D büyüdükçe lekeler açılır ve göreli hata küçülür. Blu-ray'de λ/p, 405 nm için 1.27, 650 nm için 2.03'tür ve sin θ 1'i aşamaz: dik gelişte renk yoktur. Eğik gelişte iki sinüsün farkı 2'ye kadar çıkabildiğinden koşul λ < 2p = 640 nm'ye gevşer; Blu-ray'in parıltısı eğik bakıştan gelir.",
        "id": "deney-bir-cd-nin-iz-araligini-cetvelle-olc"
      }
    ]
  },
  "wow": [
    {
      "title": "Önce Güneş'te, sonra Dünya'da",
      "body": "Helyumun sarı D₃ çizgisi bugünkü ölçümle 587.56 nm'dedir, sodyumun D₂ çizgisinden yalnız 1.43 nm kısa. 1868'de tutulmayı izleyenlerin bir kısmı onu önce sodyum sandı. Oysa ayırmak için λ/Δλ ≈ 410 yeter: sayfadaki 600 çizgi/mm'lik ızgaranın 0.7 mm'lik bir şeridi birinci mertebede işi görürdü. Element 1895'e kadar yalnız Güneş'te biliniyordu; bugün evrendeki sıradan maddenin kütlece yaklaşık dörtte biri helyumdur."
    },
    {
      "title": "Çekirdeğin kütlesini gösteren çizgi",
      "body": "Döteryumun çekirdeği protondan iki kat ağırdır; indirgenmiş kütle elektronunkine biraz daha yaklaşır ve bütün çizgiler 0.027 % kısalır, Hα'da 0.18 nm. 1931'in sonunda Harold Urey bu kaymayı aradı: Ferdinand Brickwedde beş litre sıvı hidrojeni buharlaştırıp 1 mililitreye indirdi, ağır izotop zenginleşti ve Balmer çizgilerinin hemen kısa dalga yanında sönük eşler belirdi. Ayırmak için λ/Δλ ≈ 3700 gerekir. Urey 1934 Nobel Kimya Ödülü'nü aldı."
    },
    {
      "title": "Bir karanlık çizgide kaç kat ışık saklı?",
      "body": "Altı yarığın 60° faz farkıyla karanlık verdiği yönde üç yarığı ört. Açık kalan üç komşu yarıktan gelen fazörler, iki ok boyunda bir bileşke verir. Işık şiddeti o yönde tek bir yarığınkinin dört katına çıktı. Animasyonda üç yarığa geçince gördüğün yaklaşık %44,4 ise bu sonucun, üç yarığın birlikte eriştiği dokuz birimlik en büyük şiddete oranı."
    }
  ],
  "worked": {
    "title": "Sekiz okun ilk dönüşü",
    "prompt": "Sekiz yarık eşit katkı yapıyor. İlk tam sönme için iki komşu arasındaki yol farkı ne olmalı?",
    "result": "Yol farkı λ/8 olmalı. Örneğin 560 nm için bu 70 nm eder.",
    "steps": [
      "Bir tam tur 360°. Sekiz eşit adıma bölünce 45° bulunur.",
      "45° bir dönemin sekizde biridir. Aynı payı dalga boyundan al."
    ]
  },
  "misconceptions": [
    {
      "myth": "Yarık sayısını artırırsan parlak saçaklar birbirinden uzaklaşır.",
      "truth": "Izgara denkleminde birinci parlak yönü bulmak için d·sin θ = λ yazarsın. Denklemde yarık sayısı yok. Animasyonda hem üç hem altı yarıkla θ = 30° buldun. Gerçek bir yarığın kendi kırınım deseni de var. Bu zarfın eğimi, bileşik desenin tepesini biraz kaydırabilir. Yarıklardan daha fazlasını aydınlatarak tepeyi daralttığında kayma azalır."
    },
    {
      "myth": "Milimetrede daha çok çizgisi olan ızgara her zaman daha iyi ayırır.",
      "truth": "Çözme gücü R = mN = W·sin θ/λ'dır: sık çizgi daha geniş açılar verir ama izin verilen en yüksek mertebeyi düşürür. W = 2.00 mm'de 600 çizgi/mm'lik ızgara sodyum çiftini ikinci mertebede R = 2400 ile, 1200 çizgi/mm'lik ızgara birinci mertebede yine R = 2400 ile ayırır; ikisi de çifti 45°'ye yollar. Çözme gücünü artırmanın yolu aydınlatılan genişliği büyütmektir."
    },
    {
      "myth": "CD'nin renkleri boyadan ya da sabun köpüğündeki gibi ince bir zardan gelir.",
      "truth": "Renkler 1.6 µm aralıklı spiral izin kırınımıdır. İnce zar girişimi bakış açısıyla dar bir renk aralığında oynar; ızgara ise açı değiştikçe bütün tayfı sırayla gösterir. Sayfada lazeri 650'den 405 nm'ye çevir: ±1 lekeleri 23.97°'den 14.66°'ye iner, çünkü kısa dalga daha az sapar. DVD'nin izleri daha sık olduğu için aynı kırmızı 61.45°'ye gider."
    },
    {
      "myth": "Izgara renkleri prizma gibi sıralar: en çok mor sapar.",
      "truth": "Prizmada mor en çok sapar, çünkü camın kırılma indisi kısa dalgada büyüktür. Izgarada sıra terstir: sin θ = mλ/d olduğundan en çok kırmızı sapar. Spektrometrede 600 çizgi/mm ile birinci mertebede kırmızı Hα (656 nm) 23.19°'de, mor Hδ (410 nm) 14.25°'de durur. Prizmanın ayırması camın malzemesine bağlıdır; ızgaranınki yalnız geometriye, bu yüzden dalga boyu ölçmek için ızgara tercih edilir."
    }
  ],
  "glossary": [
    {
      "term": "Kırınım ızgarası",
      "definition": "Eşit aralıklı çok sayıda yarık ya da çizgiden oluşan, ışığı dalga boyuna göre belirli açılara ayıran optik eleman; geçirgen ya da yansıtıcı olabilir."
    },
    {
      "term": "Izgara sabiti (d)",
      "definition": "Komşu iki çizginin merkezleri arasındaki uzaklık; çizgi yoğunluğunun tersidir, 600 çizgi/mm için d = 1.667 µm."
    },
    {
      "term": "Mertebe (m)",
      "definition": "Komşu çizgilerden gelen dalgaların yol farkının kaç tam dalga boyu olduğu; m = 0 düz geçen ışıktır."
    },
    {
      "term": "İkincil maksimum",
      "definition": "N yarıklı desende iki ana tepe arasındaki N − 2 küçük tepeden her biri; ortadakiler N büyüdükçe 1/N² gibi söner, ana tepenin hemen yanındaki ise ana tepenin %4.7'sinin altına hiç inmez."
    },
    {
      "term": "Çözme gücü (R)",
      "definition": "Bir tayf aletinin ayırabildiği en küçük dalga boyu farkının ölçüsü, R = λ/Δλ; ızgarada R = mN."
    },
    {
      "term": "Rayleigh ölçütü",
      "definition": "İki çizginin, birinin tepesi ötekinin ilk sıfırına düştüğünde ayrılmış sayılması uzlaşımı."
    },
    {
      "term": "Rydberg sabiti",
      "definition": "Hidrojen benzeri atomların tayf çizgilerinin dalga sayılarını veren sabit; sonsuz ağır çekirdek için R∞ = 10 973 731.568 m⁻¹."
    },
    {
      "term": "İndirgenmiş kütle (μ)",
      "definition": "İki cisimli bir sistemi tek cisim gibi ele almayı sağlayan etkin kütle, μ = mₑmₚ/(mₑ + mₚ); hidrojende elektron kütlesinden 0.054 % küçüktür."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede ızgara d·sin θ = mλ'dır; üniversitede <strong>Fizik II</strong> ve <strong>Optik</strong> derslerinde aynı desen bir Fourier dönüşümünden çıkar. Uzak alanda ekrandaki genlik, açıklık fonksiyonunun Fourier dönüşümüdür: eşit aralıklı N dar yarık bir 'tarak'tır, dönüşümü de periyodik tepelerden oluşan bir taraktır. Tarağın sonlu genişliği Nd her dişi 1/N incelikte dar bir sinc'e yayar, yarık genişliği a ise bütün tarağı geniş bir sinc zarfıyla çarpar. <strong>Fourier optiği</strong> buradan merceklerin görüntü oluşturmasını, uzaysal süzgeçleri ve holografiyi kurar. Aynı matematik üç boyuta geçince <strong>X ışını kırınımı</strong> olur: kristaldeki atom düzlemleri bir ızgaradır ve Bragg koşulu 2d·sin θ = nλ kristallerin içini okutur. Optik derslerinde iki tasarım da öğrenilir: çizgi yüzleri eğik kesilmiş, ışığın çoğunu tek bir mertebeye yollayan <strong>blaze ızgaralar</strong> ve onlarca mertebede birden çalışıp mertebeleri ikinci bir ızgara ya da prizmayla dik yönde ayıran <strong>eşel (echelle) spektrografları</strong>.",
      "<strong>Atom Fiziği</strong> ve <strong>Spektroskopi</strong> derslerinde Balmer çizgileri inceldikçe yeni fizik çıkar: Hα, 0.014 nm aralıklı bileşenlerden oluşur (ince yapı); onları ayırmak için λ/Δλ ≈ 47 000 gerekir, sayfanın Hα için ulaşabildiği en yüksek çözme gücünün (24 000) iki katı. Dirac denklemi ince yapıyı, kuantum elektrodinamiği Lamb kaymasını açıklar. <strong>Astrofizikte</strong> ızgara yıldızların bileşimini, sıcaklığını ve hızını okur: çizgilerin Doppler kayması Δλ/λ = v/c'dir. 1929'da Edwin Hubble, galaksilerin tayf çizgilerindeki kırmızıya kaymanın uzaklıkla büyüdüğünü gösterdi. 1995'te Michel Mayor ve Didier Queloz, 51 Pegasi yıldızının hızındaki 4.2 günlük bir salınımdan Güneş benzeri bir yıldızın çevresindeki ilk gezegeni buldu. Bugün eşel spektrografları saniyede yaklaşık bir metrelik hız değişimlerini, yani 3 × 10⁻⁹ düzeyinde bir Δλ/λ'yı izliyor. Bu, aletin yaklaşık 10⁵'lik çözme gücünün verdiği 10⁻⁵'ten binlerce kat incedir: tek bir çizgi ayrılmaz, binlerce çizginin merkezi birlikte izlenir."
    ],
    "topics": [
      "Fizik II / Optik",
      "Fourier optiği",
      "Blaze ve eşel ızgaralar",
      "X ışını kırınımı ve Bragg yasası",
      "Atom Fiziği: ince yapı ve Lamb kayması",
      "Astronomik spektroskopi ve kırmızıya kayma"
    ]
  },
  "quiz": [
    {
      "question": "Beş eşit okla ilk kapanışta komşu faz farkı kaç derecedir?",
      "answer": 0,
      "options": [
        "72°",
        "36°",
        "90°",
        "120°"
      ],
      "explanation": "360 dereceyi beş eşit adıma ayırınca 72 derece çıkar."
    },
    {
      "question": "Milimetrede 600 çizgilik bir ızgaraya beyaz ışık (380–750 nm) dik geliyor. Hangisi doğrudur?",
      "options": [
        "Birinci ve ikinci mertebe tayfları üst üste biner",
        "İkinci mertebenin kırmızı yanı, üçüncü mertebenin mor-mavi kısmıyla aynı açılara düşer",
        "Bütün mertebeler birbirinden karanlık boşluklarla ayrılır",
        "Mertebeler yalnız 1200 çizgi/mm'lik ızgarada örtüşür"
      ],
      "answer": 1,
      "explanation": "Bir açıya gelen dalga boyları λ = d·sin θ/m'dir. 2 × 380 = 760 > 750 olduğundan birinci ile ikinci mertebe arasında boşluk kalır. Ama 3 × 380 = 1140 < 2 × 750 = 1500: ikinci mertebenin 570–750 nm kısmı üçüncünün 380–500 nm kısmıyla örtüşür, çünkü 2λ₂ = 3λ₃. Bu sınırlar d'yi içermez; mertebeler var oldukça her ızgarada aynıdır. Spektrometrede beyaz ışıkla dürbünü 49°'ye çevir: kart 628.9 ve 419.3 nm'yi birlikte gösterir."
    },
    {
      "question": "Döteryumun Hα çizgisi hidrojeninkinden 0.18 nm kısadır (656.10 ve 656.28 nm). Milimetrede 600 çizgilik bir ızgarayla ikinci mertebede bu iki çizgiyi Rayleigh ölçütüyle ayırmak için en az ne genişlikte bir şerit aydınlatılmalıdır?",
      "options": [
        "Yaklaşık 0.3 mm",
        "Yaklaşık 3 mm",
        "Yaklaşık 6 mm",
        "Yaklaşık 30 mm"
      ],
      "answer": 1,
      "explanation": "Gereken çözme gücü λ/Δλ ≈ 656.2/0.18 ≈ 3650. İkinci mertebede 2N ≥ 3650 için en az 1823 çizgi gerekir; d = 1/600 mm olduğundan W = N·d ≈ 3.04 mm. Birinci mertebede iki katı, yaklaşık 6 mm gerekirdi. Urey'in 1931'de döteryumu tanıdığı kayma tam bu büyüklükteydi."
    }
  ],
  "next": [
    {
      "href": "klasik-girisim.html",
      "title": "Young'un Çift Yarık Deneyi",
      "why": "Izgaranın N = 2 hâli: yol farkı, cos² saçakları ve tek yarık zarfı orada iki yarık ve bir cetvelle ölçülür."
    },
    {
      "href": "optik-yansima-kirilma.html",
      "title": "Işığın Yansıması ve Kırılması",
      "why": "Prizma renkleri ters sırayla ayırır, en çok mor sapar; dispersiyonun kaynağını, Sellmeier denklemini ve en küçük sapmayı gör."
    },
    {
      "href": "kara-cisim-isimasi.html",
      "title": "Kara Cisim Işıması",
      "why": "Çizgi tayfının karşıtı: akkor cisimlerin sürekli tayfı ve biçimini yalnız sıcaklığın belirlediği Planck eğrisi."
    },
    {
      "href": "kuantum-mekanigi.html",
      "title": "Kuantum Çift Yarık",
      "why": "Elektronlar da kırınır: aynı girişim saçakları, tek tek gelen parçacıklarla nokta nokta birikir."
    }
  ],
  "sources": [
    {
      "title": "Feynman Lectures · Vol. I, Ch. 30 Diffraction",
      "url": "https://www.feynmanlectures.caltech.edu/I_30.html",
      "note": "N eş salınıcının bileşke genliği (fazör çokgeni), kırınım ızgarası ve ızgaranın çözme gücü; ilk dört kavram kartının dayanağı (İngilizce)."
    },
    {
      "title": "OpenStax · University Physics Vol. 3, 4.4 Diffraction Gratings",
      "url": "https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings",
      "note": "Çok yarıktan ızgaraya geçiş (N − 2 ikincil maksimum), ızgara denklemi ve beyaz ışıkla çözümlü örnek (İngilizce, açık ders kitabı)."
    },
    {
      "title": "NIST · CODATA 2022, Rydberg constant",
      "url": "https://physics.nist.gov/cgi-bin/cuu/Value?ryd",
      "note": "R∞ = 10 973 731.568 157(12) m⁻¹; sayfanın R_H değeri bu sabitten ve proton-elektron kütle oranından hesaplanır."
    },
    {
      "title": "Wikipedia · Diffraction grating",
      "url": "https://en.wikipedia.org/wiki/Diffraction_grating",
      "note": "Tarihçe (Rittenhouse, Fraunhofer, Nobert, Rowland), ızgara türleri, CD ve DVD örnekleri ve ince zar girişimiyle farkı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Altı": {
      "at": 250,
      "question": "Altıgen ilk kez kapandığında gözlem yönü ve komşu oklar arasındaki açı kaç derece? Karanlığı hangi iki göstergeden anlıyorsun?",
      "description": "Altı ok 60° faz farkında kapanıyor. Gözlem yönü yaklaşık 4,8°. Nokta halkayla örtüşürken şiddet sıfıra iniyor."
    },
    "Üç": {
      "at": 500,
      "question": "İlk üçgenin kapandığı kareye dön. Altıgenin kapanması için gereken faz farkının kaç katını kullandın?",
      "description": "Üç ok 120° faz farkında üçgeni kapatıyor. Gözlem yönü yaklaşık 9,6°. Gösterge ilk sıfırı işaretliyor."
    }
  },
  "reading": {
    "question": "Izgaraya daha çok yarık eklemek ilk karanlığı neden merkeze yaklaştırır?",
    "intro": "Eşit uzunlukta birkaç oku uç uca diz. Başlangıçta hepsi ileri baksın. Her yeni oku bir öncekine göre aynı miktarda döndür. İlk kez başlangıca dönmen için ok başına ne kadar dönmek gerekir?",
    "lens": "Son okun ucunu başlangıç halkasına kadar izle. Üç ve altı yarıkta okların kapandığı anlarda faz farkını ve gözlem yönünü karşılaştır.",
    "practice": "Ok zincirini kapat",
    "takeaway": "İlk kapanışta bir tam dönüş yarıklar arasında eşit paylaşılır. Daha fazla yarıkla daha küçük faz farkı yeter. Böylece aynı aralıklı ızgarada ana tepenin iki yanındaki ilk karanlıklar yaklaşır."
  }
};
