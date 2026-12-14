window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["okyanus-ve-gelgitler"] = {
  predict: "Dünya’nın merkezindeki ivmeyi üç satırdan da çıkardığında hangi ok sıfıra iner? Uzak ve yakın kıyıdaki okların yönleri ve boyları nasıl olur?",
  transfer: {
    "prompt": "Bir modelde Ay’a uzaklığı iki katına çıkarıp kütleyi sabit tuttun. Merkezdeki çekim ivmesiyle yakın kıyının merkeze göre fark ivmesi hangi oranlarda küçülür?",
    "answer": "Çekim ivmesi uzaklığın karesiyle ters orantılıdır. Merkezdeki değer dörtte bire iner. Dünya’nın yarıçapı uzaklığa göre çok küçükse gelgit ivmesi 2GMR/d³ ile yaklaşık hesaplanır. İki kat uzaklıkta eski farkın yaklaşık sekizde biri kalır."
  },
  slug: "okyanus-ve-gelgitler",
  title: "Okyanus ve Gelgitler: Çekim Farkından Tsunamiye",
  field: "Yer ve Çevre Bilimleri",
  level: "Lise–Lisans",
  minutes: 35,
  tagline: "Ay, Dünya’nın iki kıyısını da kendine çeker. Merkezin hareketini hesaba katınca oklardan biri neden tersine döner? Ay’ı uzaklaştırıp farkı ölç.",
  moments: {
    "Ay daha yakın": {
      "at": 820,
      "question": "Uzak kıyının oku artık sola bakıyor. İlk karedeki +35,88 ile merkezdeki +37,15 değerleri bu yönü nasıl açıklıyor?",
      "description": "Ay 363.300 km uzakta. Merkezin ivmesi çıkarıldığında ortada sıfır, uzak kıyıda −1,27 ve yakın kıyıda +1,34 µm/s² okunuyor. Fark okları büyütülüyor."
    },
    "Ay daha uzak": {
      "at": 820,
      "question": "Uzak kıyının ivmesi başlangıçta sağa doğruydu. Şimdi gördüğün eksi işareti hangi iki değerin karşılaştırmasından geliyor?",
      "description": "Ay 405.500 km uzakta. Merkez satırında sıfır, uzak kıyıda −0,92 ve yakın kıyıda +0,96 µm/s² okunuyor. Fark okları büyütülüyor."
    }
  },
  hook: "Ay sağında. Yakın kıyıdaki suyu da uzaktaki suyu da sağa doğru çekiyor. Öyleyse Dünya’nın merkezinden bakan biri, uzak kıyıdaki suyun sola doğru ivmelendiğini nasıl görebilir?",
  bigIdea: "Dünya’nın merkezi de Ay’a doğru ivmelenir. Suya merkezden baktığında gördüğün <strong>gelgit ivmesi</strong>, o noktadaki çekim ivmesiyle merkezin ivmesi arasındaki farktır. Uzak tarafta su merkezin gerisinde kalır. Yakın tarafta ise merkezden daha hızlı ivmelenir.",
  story: [
    "Ay’ın çekimi her yerde aynı olsaydı ne görürdün? Dünya’nın merkeziyle iki kıyı da aynı yönde, aynı ivmeyle hareket ederdi. Üç okun ucunu üst üste getirsen aralarında boşluk kalmazdı. Newton’un 1687’de yayımladığı <em>Principia</em>’da ele aldığı sorunun anahtarı, gerçekte bu küçük boşluğun bulunmasıydı. Deniz düzeyindeki değişimi anlamak için önce bu farkı ölçelim.",
    "Pierre-Simon Laplace 1775'te dinamik kuramı başlattı ve 1776'da okyanus akışı için tek bir doğrusal kısmi diferansiyel denklem takımı kurdu. Soru artık ‘su nerede durur?’ değil, ‘dönen bir gezegendeki okyanus bu periyodik itmeye nasıl tepki verir?’ sorusuydu. Bu denklemlerin dönen bir küre üzerindeki çözümlerinde gelgit, havzaların içinde bir nokta çevresinde döner: bugün bunlara <strong>amfidromik sistemler</strong> denir. Gözlem tarafında William Whewell, kıyı kayıtlarından eş gelgit çizgileri çizerek 1836'da neredeyse küresel bir harita yayımladı ve suyun hiç yükselip alçalmadığı bir nokta olabileceğini ileri sürdü; böyle bir noktanın varlığı 1840'ta Kaptan William Hewett'in Kuzey Denizi'ndeki dikkatli iskandil ölçümleriyle doğrulandı.",
    "Kuramın havza ayrıntılarını tam çözemediği yerde Lord Kelvin (William Thomson) 1867'den başlayarak başka bir yol açtı: gelgit kaydını, dönemleri gökbilimden bilinen kosinüslerin toplamı olarak yazıp her birinin genliğini ve evresini kayıttan çıkarmak. Bu <strong>harmonik analizin</strong> ters işlemi, yani tahmin, 1872–73'te Edward Roberts'ın katkısıyla tasarlanıp Légé'nin atölyesinde yapılan ilk mekanik gelgit tahmin makinesine verildi: bileşenleri mekanik olarak toplayıp gelgit eğrisini çizen bir analog hesap makinesi. Tahminler 1960'lara, bazı ülkelerde 1970'lere kadar böyle makinelerle yapıldı; 1944 Normandiya çıkarmasının gelgit tahminlerinde de Thomson'un makinesinden türeyen pirinç makineler kullanıldı. Arthur Doodson 1921'de gelgit potansiyelinin ilk modern harmonik açılımını yayımladı ve 388 ayrı gelgit frekansı ayırdı.",
    "Dalgaların matematiği de aynı yüzyılda olgunlaştı. George Green 1838'de, derinliği ve genişliği yavaşça değişen sığ bir kanalda ilerleyen dalganın yüksekliğinin derinliğin dördüncü kökü ile ters orantılı büyüdüğünü gösterdi; bugün buna <strong>Green yasası</strong> denir. George Biddell Airy 1841'de sonlu derinlikteki küçük genlikli dalgaların doğru türetilişini yayımladı: ω² = gk tanh(kh). Bu tek bağıntı hem açık denizdeki rüzgâr dalgasını hem okyanusu bir jet hızında geçen tsunamiyi anlatır; sayfanın dördüncü sekmesi bu iki ucu yan yana koyar."
  ],
  core: [
    {
      "heading": "Sola bakan ok nasıl ortaya çıkıyor?",
      "body": "Sağa artı işareti ver. Ay 363.300 km uzaktayken Dünya’nın merkezinde yaklaşık +37,15 µm/s², uzak kıyıda +35,88 µm/s² ölçersin. Merkezdeki gözlemci için fark 35,88 − 37,15 = −1,27 µm/s². Eksi işareti Ay’ın suyu ittiği anlamına gelmez. Merkez sağa doğru daha çok ivmeleniyor. Yakın kıyıda ise 38,49 − 37,15 ≈ +1,34 µm/s² bulursun. Çizimde sayıları metre yerine mikrometreyle gösterdik. Bir metrede bir milyon mikrometre var.",
      "formula": "Yakın kıyıda fark = GM/(d − R)² − GM/d² ≈ 2GMR/d³",
      "formulaNote": "M Ay’ın kütlesi, R Dünya’nın yarıçapı, d iki merkezin uzaklığıdır. Uzak kıyıda d − R yerine d + R yaz. R/d küçükken ilk terim iki tarafta hemen hemen eşit büyüklükte ve ters işaretlidir. Çizimde iki fark da tam bağıntıyla hesaplandı."
    },
    {
      "heading": "İki şişkinlik ve Güneş'in payı",
      "body": "Gelgit ivmesi Ay doğrultusunda iki yana dışarı, ona dik çemberde içeri doğrudur: yan noktadaki ivme yakın yüzdekinin yaklaşık yarısıdır ve merkeze bakar. Bu alan bir potansiyelden türer, Φ ≈ −(GMR²/d³)·P₂(cos θ), P₂ = (3cos²θ − 1)/2. Denge yüzeyi η = −Φ/g olduğundan en yüksek ile en alçak nokta arasındaki fark (3/2)(M/M<sub>D</sub>)(R/d)³R'dir: Ay için 0.535 m. Aynı formülde Güneş'in kütlesi 27 milyon kat büyük, uzaklığı 389 kat fazladır; küpü alınca Güneş'in gelgiti Ay'ınkinin 0.46 katına iner.",
      "formula": "Δη = (3/2)(M/M<sub>D</sub>)(R/d)³·R",
      "formulaNote": "M<sub>D</sub> Dünya'nın kütlesi. Ay ile Güneş aynı doğrultudayken (yeni ay ve dolunay) etkiler toplanır, dik açıdayken birbirinden çıkar."
    },
    {
      "heading": "Gerçek gelgit: havza, bileşenler ve harmonik analiz",
      "body": "Okyanus denge gelgitini izleyemez: uzun dalgalar okyanusu geçerken Dünya'nın dönüşüyle aynı mertebede zaman harcar, kıtalar yolu keser, Coriolis etkisi dalgayı havza içinde döndürür. Sonuç, gelgitin bir <strong>amfidromik nokta</strong> çevresinde döndüğü, açıklığın merkezde sıfır, kıyıda büyük olduğu sistemlerdir; rezonansa yakın körfezlerde açıklık on metreyi aşar. Ama kayıt hep aynı frekansları taşır: M₂ (12.42 sa), S₂ (12.00 sa), K₁ (23.93 sa), O₁ (25.82 sa). M₂ ile S₂'nin toplamı bir vurudur ve 14.77 günlük büyük–küçük gelgit döngüsünü verir; bu süre tam olarak yarım sinodik aydır (29.53/2 gün), çünkü iki frekansın farkı Ay'ın Güneş'e göre dolanımının iki katıdır. Frekanslar bilindiği için kayıttan yalnız genlik ve evre çıkarılır: her bileşene bir cos ve bir sin sütunu, normal denklemler (XᵀX)b = Xᵀη ve A = √(a² + b²). İki frekansı ayırmak için kayıt en az 1/|f₁ − f₂| uzunlukta olmalıdır (Rayleigh ölçütü): M₂–S₂ için 14.77, K₁–O₁ için 13.66 gün. Daha kısa kayıtta sütunlar birbirine benzer, sistem kötü koşullanır; yeterli kayıtta genlik hatası σ√(2/N) olur.",
      "formula": "T<sub>büyük–küçük</sub> = 1/(1/T<sub>S₂</sub> − 1/T<sub>M₂</sub>) ≈ 14.77 gün,  δA ≈ σ√(2/N)",
      "formulaNote": "σ ölçüm gürültüsü, N örnek sayısı: saatlik 30 günlük kayıtta N = 721, σ = 5 cm için δA ≈ 0.26 cm. K₁ ve O₁ art arda iki yüksek suyu eşitsiz yapar; 02 sekmesinde Biloxi, MS'de günlükler baskındır ve günde 1.037 yüksek su sayılır."
    },
    {
      "heading": "Deniz suyu: eğri bir durum denklemi ve tabakalaşma",
      "body": "Deniz suyunun yoğunluğu sıcaklıkla azalır, tuzlulukla artar; ama ilişki doğrusal değildir: soğuk suda sıcaklığın etkisi zayıflar, saf su 3.98 °C'de en yoğundur. Bu bükümün sonucu <strong>kabelleşmedir</strong>: yoğunlukları eşit iki su kütlesi karışınca karışım, her ikisinden de yoğun olabilir ve batar. Fazla, ikinci türevlerle −½f(1 − f)ΔᵀHΔ biçiminde yazılır; H durum denkleminin Hessian'ıdır. Soğuk suda ρ(T)'nin bükümü baskın olduğu için fazla çoğunlukla pozitiftir; yoğunlukları eşit iki su için okyanusun sıcaklık ve tuzluluk aralığında hep pozitiftir. Ama tuzluluk farkı büyük, sıcaklık farkı küçük olan bazı karışımlar ağırlıklı ortalamadan biraz hafif çıkar. Düşeyde yoğunluk aşağı doğru artıyorsa sütun kararlıdır; yukarı itilen bir su parçası N frekansıyla salınır.",
      "formula": "N² = (g/ρ)·dρ/dz  (z aşağı doğru)",
      "formulaNote": "N² > 0 kararlı, N² < 0 kararsız sütun. Termoklinde N² ≈ 6 × 10⁻⁴ s⁻², salınım dönemi 2π/N ≈ 4 dakika."
    },
    {
      "heading": "Dispersiyon: derin su, sığ su ve tsunami",
      "body": "Doğrusal dalga kuramı açısal frekansı dalga sayısına bağlar. Derin suda (kh ≫ 1) tanh ≈ 1, c = √(g/k): uzun dalga hızlı gider ve grup hızı fazın yarısıdır, c<sub>g</sub> = c/2, yani tepeler paketin arkasında doğup önünde kaybolur. Sığ suda (kh ≪ 1) tanh(kh) ≈ kh, c = c<sub>g</sub> = √(gh): hız yalnız derinliğe bağlıdır. 200 km dalga boylu bir tsunami 4 km derinlikte kh = 0.126 ile sığ su dalgasıdır ve saatte 700 kilometreden hızlı ilerler. Kıyıya yaklaşırken dönem sabit kalır, enerji akısı (½ρgA²)·c<sub>g</sub> korunur; sığ suda c<sub>g</sub> ∝ √h olduğundan A ∝ h<sup>−1/4</sup> (Green yasası). Derin suda başlayan rüzgâr dalgasında bu üs yanlıştır, çünkü açık denizde c<sub>g</sub> derinliğe bağlı değildir.",
      "formula": "ω² = gk·tanh(kh),  c<sub>g</sub> = (c/2)[1 + 2kh/sinh(2kh)]",
      "formulaNote": "c = ω/k faz hızı, c<sub>g</sub> = dω/dk grup hızı. Sınırlar: kh > π derin, kh < π/10 sığ."
    }
  ],
  lab: {
    "intro": "Önce Ay’ı yakın ve uzak konumlara getirip ivme farkını denge modelindeki su yüksekliğiyle karşılaştır. Sonra <a href='#iki-limanda-gelgit-atolyesi'>iki limanda suyun ne sıklıkta yükseldiğini tahmin et</a>. Eastport ve Biloxi’nin örnek kayıtlarında tepeleri say. İstasyonlardan alınan genliklerle kurulan bu kayıtlarda başlangıç evreleri sıfır seçildi. Son iki bölümde tuzluluk ve sıcaklığın yoğunluğu, derinliğin ise dalgaların yol alışını nasıl etkilediğini incele.",
    "experiments": [
      {
        "title": "Uzaklığın küpü",
        "predict": "Ay’ın uzaklığı 363.300 km’den 405.500 km’ye çıkıyor. Bu yaklaşık %12’lik değişim, modelde yüksek ve alçak su arasındaki farkı da %12 mi azaltır?",
        "do": "01 · Gelgit kuvveti sekmesinde önce <strong>Ay · yerberi</strong>, sonra <strong>Ay · yeröte</strong> düğmesine bas ve iki durumda da denge yükseltisi farkını ve Güneş/cisim oranını oku. Sonra <strong>Çok yakın bir ay</strong> düğmesine bas.",
        "observe": "Yakın konumda açıklık 0,641 m, uzak konumda 0,461 m. Yaklaşık %28 azalma var. İki açıklığın oranı 1,39. Uzaklık oranını küpe yükselttiğinde de yaklaşık 1,39 bulursun.",
        "explain": "Gelgit ivmesi çekimin farkıdır ve 1/d³ ile değişir: % 11.6'lık uzaklık değişimi % 39'luk gelgit değişimi demektir. Yaklaşımın hatası ±3R/(2d) olduğundan cisim yaklaştıkça yakın şişkinlik uzaktakinden belirgin biçimde büyür; 2GMR/d³ yalnız uzak bir cisim için iyidir."
      },
      {
        "title": "İki gelgit bileşeni ne zaman buluşur?",
        "predict": "Bir bileşen 12,42 saatte, diğeri 12 saatte bir tekrarlanıyor. Birlikte tepeye çıktıktan sonra yeniden aynı evreye gelmeleri kaç gün sürer? Kısa bir kayıt bu süreyi gösterir mi?",
        "do": "02 · Ay, Güneş ve gelgit takvimi sekmesini varsayılanda (San Francisco, CA; 30 gün; gürültü σ 5 cm) aç; büyük–küçük gelgit dönemine, açıklığa, koşul sayısına ve tablodaki geri kazanılan genliklere bak. Sonra <strong>Kayıt uzunluğu</strong>nu 10 gün yap. En son 30 güne dönüp <strong>Uydurulan bileşenler</strong> menüsünden Yalnız M₂'yi seç.",
        "observe": "Ölçülen dönem 14.767 gün, kuram 14.765 gün (+0.01 %). Açıklık büyük gelgitte 143.4 cm, küçük gelgitte 88.6 cm: tam olarak 2(58.0 + 13.7) ve 2(58.0 − 13.7). Koşul sayısı 1.48, beklenen genlik hatası 0.26 cm; S₂ 13.7 yerine 13.83, K₁ 36.8 yerine 36.94 çıkar. 10 günde dönem ‘— (kayıt kısa)’ olur, koşul sayısı 1.84'e, beklenen genlik hatası 0.46 cm'ye çıkar (tabloda en büyük gerçek hata O₁'de 0.45 cm) ve durum satırı kaydın ayırma süresinden kısa olduğunu söyler. Yalnız M₂ uyumunda artık RMS 4.98 cm'den 33.62 cm'ye fırlar.",
        "explain": "İki yakın frekansın toplamı bir vurudur; zarfın dönemi frekans farkının tersidir ve aynı süre, en küçük karelerin iki bileşeni ayırabilmesi için gereken en kısa kayıttır. 10 günde M₂ ile S₂ birbirine göre bir turun yalnız üçte ikisi kadar kayar; sütunlar birbirine benzer ve gürültü ikisi arasında paylaşılır. Modelde bulunmayan bileşenler ise yok olmaz: artığa ve öteki genliklere sızar. κ'nın 1.41'in altına inmemesi ise sütun boylarındandır (sabit √N, kosinüs ve sinüs √(N/2)): anlamlı olan bunun üstündeki kısımdır.",
        "id": "deney-on-dort-bucuk-gunluk-vuru-ve-kayit-uzunlugu"
      },
      {
        "title": "Eşit yoğunlukta iki su, karışınca batar",
        "predict": "Biri 2 °C ve 34,50 tuzlulukta, öteki 15 °C ve 37,07 tuzlulukta iki su örneğinin yoğunlukları neredeyse eşit. Eşit miktarda karıştırırsan karışımın yoğunluğu bu iki değerin arasında mı kalır?",
        "do": "03 · Tuzluluk, sıcaklık ve yoğunluk sekmesini varsayılanda aç. Sonra <strong>Durum denklemi</strong> menüsünden Doğrusal yaklaşımı seç; ardından UNESCO'ya dönüp <strong>Yalnız tuzluluk farkı</strong> düğmesine bas.",
        "observe": "ρ<sub>A</sub> 1027.571, ρ<sub>B</sub> 1027.569 kg/m³; karışım 1027.813 kg/m³. Fazla +0.243 kg/m³, ikinci türevlerden kuram +0.242 kg/m³; hacim −2.37 × 10⁻⁴ oranında küçülür. Doğrusal denklemde fazla 0.000 olur; yalnız tuzluluğu farklı iki suda da 0.000 ve durum satırı ‘ρ tuzlulukla neredeyse doğrusal’ der.",
        "explain": "Yoğunluk sıcaklığa göre bükülü bir eğridir; karışım noktası A ile B'yi birleştiren doğrunun ortasındadır ve T–S çizgesinde eş yoğunluk eğrilerinin daha yoğun tarafına düşer. Etki tuzluluktan değil, ρ(T)'nin eğriliğinden ve T–S karışık terimden gelir."
      },
      {
        "title": "Tsunami jet hızında, rüzgâr dalgası değil",
        "predict": "Aynı okyanusta dalga boyu 200 km olan bir dalgayla 100 m olan bir dalga yarışıyor. Derinlik 4 km iken hangisinin tepesi daha hızlı ilerler? 10 m derinlikte fark nasıl değişir?",
        "do": "04 · Derin ve sığ su dalgaları sekmesinde <strong>Tsunami: 200 km, 4000 m</strong> düğmesine bas, sonra <strong>Derin: 100 m, 4000 m</strong> düğmesine bas; iki durumda hızları, geçiş süresini ve kıyıdaki genliği oku.",
        "observe": "Tsunamide c = 197.5 m/s, √(gh) = 198.1 m/s (713 km/sa), 1000 km 1.40 saatte geçilir; kıyıda genlik enerji akısıyla 2.227 m, Green yasasıyla 2.236 m (+0.4 %, ‘uyuşur’). Derin suda tepe hızı 12.44 m/s ölçülür (kuram 12.49 m/s), zarf hızı 6.263 m/s (kuram 6.247 m/s), oran 0.5000. Kıyıda genlik 0.466 m'dir; Green yasası 2.236 m vererek +379.5 % yanılır.",
        "explain": "Dalga boyu derinliğin 50 katı olan tsunami okyanusta sığ su dalgasıdır: hızı yalnız derinliğe bağlıdır ve grup hızı faz hızına eşittir. 100 m'lik dalga ise kh = 251 ile derin su dalgasıdır: enerjisi c/2 ile taşınır ve kıyıda c<sub>g</sub> önce artıp sonra azaldığı için genliği h<sup>−1/4</sup> gibi büyümez. Tepe hızındaki −0.43 %'lük fark ölçüm yönteminden gelir: paket sonlu genişliktedir ve zarfın eğimi tepeyi biraz geri çeker."
      }
    ]
  },
  wow: [
    {
      "title": "Büyük çekim, küçük fark",
      "body": "Güneş’in Dünya’nın merkezinde oluşturduğu ivme Ay’ınkinden yaklaşık 179 kat büyük. Buna rağmen iki kıyı arasında yarattığı ivme farkı Ay’ın oluşturduğunun yaklaşık %46’sı. Güneş o kadar uzakta ki iki kıyıya uzaklıkları oransal olarak birbirine çok yakın."
    },
    {
      "title": "Yarım metrelik sürücü, on altı metrelik gelgit",
      "body": "Denge gelgiti büyük gelgitte bile 80 santimetre kadar bir açıklık verir. Kasım 1998'de Fundy Körfezi'ndeki Burntcoat Head'de ise 16.3 metrelik açıklık ölçüldü. Aradaki farkı yaratan kuvvet değil, okyanusun ve kıyının geometrisidir: havzanın dinamik tepkisi ve rezonansı zayıf sürücüyü yerel olarak katlarca büyütür."
    },
    {
      "title": "Bir makinenin çizdiği çıkarma günü",
      "body": "Kelvin'in 1872–73'te tasarladığı gelgit tahmin makinesi, gelgit bileşenlerinin kosinüslerini mekanik olarak toplayan bir analog hesap makinesiydi. 1876 ve 1879 makineleri bir limanın bütün yıllık eğrisini dört saat kadarda çiziyordu; benzerleri 1960'lara kadar kullanıldı. 1944 Normandiya çıkarmasının gelgit tahminlerinde de bu soydan pirinç makineler çalıştı."
    }
  ],
  reasoning: [
    {
      "title": "Aynı gökyüzü, farklı limanlar",
      "example": "Aynı gün iki limanda su düzeyi ölçülüyor. Birinde iki belirgin tepe, diğerinde tek baskın tepe görülüyor. Her ikisi için de Ay’a uzaklık yaklaşık aynı.",
      "prompt": "Üç ivme okuyla bu gözlemleri tek başına açıklayabilir misin? Hangi ek verileri istersin?",
      "model": "Oklar hareketi başlatan farkı gösterir. Suyun buna nasıl yanıt verdiği havzanın biçimine, derinliğine ve öteki gelgit bileşenlerine de bağlıdır. Her iki limanın uzun süreli su seviyesi kaydını ve deniz tabanı haritasını karşılaştırırdım."
    }
  ],
  worked: {
    "title": "İki kıyıdan bir limanın su düzeyine",
    "prompt": "Dünya’nın yarıçapını 6.371 km, Ay’ın ortalama uzaklığını 384.400 km, GM değerini 4,903 × 10¹² m³/s² ve Ay’ın kütlesini Dünya’nınkinin 0,01230 katı al. Gelgit ivmesini yerçekimi ivmesiyle (9,82 m/s²) karşılaştır. Güneş, Ay’ın 2,707 × 10⁷ katı kütleye sahip ve 1,496 × 10¹¹ m uzakta. İki cismin denge gelgitine katkısı ne kadar? Etkileri hangi aralıkla birbirini güçlendirir?",
    "steps": [
      "Önce iki uzunluğu metreye çevir. 2GMR/d³ ≈ 1,10 × 10⁻⁶ m/s² bulursun. Bunu 9,82 m/s²’ye bölünce 1,12 × 10⁻⁷ çıkar. Yakın kıyı için tam fark yaklaşık 1,13 µm/s². Animasyondaki iki uzaklık arasında bir değer bulman beklenir.",
      "R/d ≈ 0,01657. Bu oranı küpe yükseltip (3/2) × 0,01230 × R ile çarp. Denge modelinde yüksek ve alçak suyun farkı yaklaşık 0,535 m. Laboratuvarda tam potansiyelle hesaplanan 0,541 m değerine ne kadar yaklaştığına bak.",
      "Aynı hesabı Güneş için oranlayalım. 2,707 × 10⁷ × (3,844 × 10⁸ / 1,496 × 10¹¹)³ ≈ 0,459. Güneş’in katkısı yaklaşık 0,459 × 0,535 = 0,246 m.",
      "Ay ve Güneş aynı doğrultudayken toplam 0,535 + 0,246 ≈ 0,78 m. Dünya’dan bakıldığında aralarında dik açı varken fark 0,535 − 0,246 ≈ 0,29 m.",
      "Güneş ve Ay kaynaklı başlıca yarı günlük bileşenlerin frekans farkını bul. Saat başına 1/12 − 1/12,4206 çevrim. Bir tam çevrim fark için gereken süre bunun tersidir. Yaklaşık 354 saat, yani 14,77 gün bulursun."
    ],
    "result": "Denge modelinde Ay’ın gelgit açıklığı yaklaşık 0,54 m, Güneş’inki 0,25 m’dir. Aynı doğrultuda etkiler birbirini güçlendirir, dik doğrultularda kısmen dengeler. Yaklaşık 0,78 m ve 0,29 m bu iki durum içindir. Gerçek bir limanın gelgit cetvelini çıkarmak için kıyı biçimini ve havzanın dalgaya verdiği yanıtı da bilmek gerekir."
  },
  misconceptions: [
    {
      myth: "Uzak taraftaki şişkinliği merkezkaç kuvvet iter; Ay yalnız yakın taraftaki suyu çeker.",
      truth:
        "Durağan bir gözlemcinin (eylemsiz çerçeve) gözüyle bakınca Dünya'nın bütünü Ay'a doğru 3.32 × 10⁻⁵ m/s² ile düşer. Uzak yüzdeki su aynı yöne 1.07 × 10⁻⁶ m/s² daha az ivmelenir, yani merkezin gerisinde kalır: şişkinlik budur ve hiçbir itme gerekmez. Dünya'nın kendi dönüşünden gelen merkezkaç etki gelgitle ilgisizdir; Dünya–Ay ortak kütle merkezi çevresindeki dolanımdan gelen eylemsizlik terimi ise Dünya'nın her noktasında aynıdır ve merkezin çekimini götürmekten başka iş yapmaz.",
    },
    {
      myth: "Gelgitte Güneş'in etkisi Ay'ınkinden büyük olmalı, çünkü Güneş çok daha güçlü çeker.",
      truth:
        "Çekim 1/d² ile, çekim farkı 1/d³ ile azalır. Güneş Dünya'yı yaklaşık 179 kat güçlü çeker, ama Dünya'nın bir yüzüyle öteki yüzü arasındaki fark Güneş için çok küçüktür; gelgit etkisi Ay'ınkinin yaklaşık 0.46 katıdır. 01 sekmesindeki Güneş/cisim oranı bunu doğrudan gösterir.",
    },
    {
      myth: "İki su kütlesi karışınca yoğunluk her zaman ikisinin arasında bir değer olur.",
      truth:
        "Deniz suyunun durum denklemi eğri olduğu için eşit yoğunluklu iki su karışınca karışım daha yoğun olup batabilir (kabelleşme); 03 sekmesinin varsayılanında fazla +0.243 kg/m³'tür. Fazlanın işareti ikinci türevlere bağlıdır: −2 °C ve 40 tuzluluktaki su ile 0 °C ve 30 tuzluluktaki suyu yarı yarıya karıştırırsan karışım ağırlıklı ortalamadan 0.012 kg/m³ hafif çıkar (yine de iki yoğunluğun arasındadır). Doğrusal bir denklemde fazla tam sıfırdır.",
    },
    {
      myth: "Tsunami açık denizde de dev bir dalgadır; Green yasası her dalganın kıyıda nasıl büyüdüğünü verir.",
      truth:
        "Açık okyanusta tsunaminin genliği dalga boyunun yanında önemsizdir (sayfanın örneğinde 200 km'lik dalgada 0.5 m) ve hareket bütün su sütununu kaplar. Yavaşlayınca enerji akısı korunur ve genlik büyür. Green yasası A ∝ h<sup>−1/4</sup> yalnız iki uçta da sığ su dalgası için geçerlidir; açık denizde derin su dalgası olarak başlayan rüzgâr dalgasında 04 sekmesi bu yasanın genliği yaklaşık beş kat abarttığını gösterir.",
    },
  ],
  glossary: [
    { term: "Gelgit ivmesi", definition: "Bir cismin bir noktaya uyguladığı çekim ivmesi ile Dünya'nın merkezine uyguladığı çekim ivmesi arasındaki fark; uzaklığın küpüyle azalır." },
    { term: "Denge gelgiti", definition: "Karasız, dönmeyen ve her an gelgit potansiyeline uyum sağlayan bir okyanusun alacağı yüzey; gerçek gelgitin yalnızca sürücüsüdür." },
    { term: "Amfidromik nokta", definition: "Gelgit dalgasının çevresinde döndüğü, açıklığın sıfıra yaklaştığı nokta; eş gelgit çizgileri buradan ışın gibi çıkar." },
    { term: "Gelgit bileşeni", definition: "Gelgit kaydında dönemi gökbilimden bilinen tek bir kosinüs terimi; ör. M₂ (12.42 sa), S₂ (12.00 sa), K₁ (23.93 sa), O₁ (25.82 sa)." },
    { term: "Büyük ve küçük gelgit", definition: "Ay ile Güneş'in etkileri aynı yöndeyken oluşan en büyük açıklık ile dik açıdayken oluşan en küçük açıklık; aralarındaki döngü yaklaşık 14.77 gündür." },
    { term: "Kabelleşme", definition: "Durum denkleminin eğriliği yüzünden, iki su kütlesinin karışımının her ikisinden daha yoğun olup batması." },
    { term: "Brunt–Väisälä frekansı (N)", definition: "Kararlı tabakalaşmış bir akışkanda düşey itilen parçanın salınım frekansı, N² = (g/ρ)dρ/dz; kaldırma frekansı da denir." },
    { term: "Grup hızı", definition: "Bir dalga paketinin zarfının, dolayısıyla enerjinin ilerleme hızı, c<sub>g</sub> = dω/dk; derin suda faz hızının yarısı, sığ suda ona eşittir." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Gelgit kuvveti, <strong>Klasik Mekanik</strong> dersinde potansiyelin çok kutuplu açılımının ilk somut örneğidir: 1/|D − r| Legendre polinomlarıyla açılınca tek kutup ve çift kutup terimleri düşer, gelgit P₂ ile başlar. Aynı fikir Roche sınırını, Ay'ın Dünya'ya hep aynı yüzünü göstermesini ve gelgit sürtünmesiyle günün uzamasını anlatır. Gerçek okyanusa geçmek için <strong>Jeofizik Akışkanlar Dinamiği</strong> derslerinde dönen bir küre üzerindeki sığ su denklemleri (Laplace'ın gelgit denklemleri), Kelvin dalgaları ve havza rezonansı çalışılır; harmonik analiz ise <strong>Sayısal Yöntemler</strong> ve <strong>Sinyal İşleme</strong> derslerindeki en küçük kareler ve Fourier çözümlemesiyle aynı matematiktir.",
      "Deniz suyunun durum denklemi <strong>Fiziksel Oşinografi</strong>nin temelidir: potansiyel sıcaklık, basıncın sıkıştırma etkisi ve bugünkü TEOS-10 standardı, kabelleşmenin ve termobarik etkinin derin su oluşumundaki rolü bu derste ele alınır. Dalga tarafında, ω² = gk tanh(kh) bağıntısı potansiyel akış ve sınır koşullarından türetilir; dalga paketleri ve durağan faz yöntemi <strong>Matematiksel Fizik</strong>te, doğrusal olmayan dalgalar, kırılma ve tsunami yayılımı ise kıyı mühendisliğinde karşına çıkar.",
    ],
    topics: ["Legendre polinomları ve çok kutuplu açılım", "Laplace gelgit denklemleri", "Kelvin dalgaları ve amfidromik sistemler", "En küçük kareler ve Fourier analizi", "Deniz suyu durum denklemi (TEOS-10)", "İç dalgalar ve kaldırma frekansı", "Dispersiyon ve grup hızı", "Sığ su denklemleri ve tsunami"],
  },
  quiz: [
    {
      question: "Ay bugünkü uzaklığının yarısında olsaydı (kütlesi aynı), denge gelgitinin açıklığı yaklaşık kaç katına çıkardı?",
      options: ["2 katına", "4 katına", "8 katına", "16 katına"],
      answer: 2,
      explanation: "Açıklık (R/d)³ ile orantılıdır: d yarıya inince (1/2)⁻³ = 8. Çekimin kendisi 1/d² ile yalnız 4 kat artardı; gelgit farkla ilgilendiği için bir kuvvet daha hızlı değişir. Bu kadar yakında 2GMR/d³'ün hatası da ikiye katlanır (±3R/(2d) ≈ % 5); 01 sekmesinde uzaklığı 192.2 bin km yapınca yükselti farkı 0.541 m'den 4.379 m'ye, yani 8.09 katına çıkar; 8'den fazlası tam potansiyelin yüksek mertebeli terimlerindendir.",
    },
    {
      question: "Bir tsunami 4000 m derin okyanustan 1000 m derinliğindeki bir kıta yamacına geçiyor. Hızı yaklaşık ne olur?",
      options: ["Değişmez, çünkü dalga boyu çok uzun", "Yarıya iner", "Dörtte bire iner", "İki katına çıkar"],
      answer: 1,
      explanation: "Tsunami okyanusta bile sığ su dalgasıdır (dalga boyu derinliğin onlarca katı), bu yüzden c ≈ √(gh). Derinlik dörtte bire inince hız √(1/4) = 1/2 katına iner: yaklaşık 198 m/s'den 99 m/s'ye. Dönem sabit kaldığı için dalga boyu da yarıya iner ve enerji daha dar bir bölgeye sıkışır.",
    },
    {
      question: "Saatlik bir gelgit kaydından M₂ (12.42 sa) ile S₂ (12.00 sa) genliklerini ayrı ayrı bulmak istiyorsun. Gürültü azsa bile kayıt yaklaşık en az ne kadar olmalıdır?",
      options: ["Bir gün, çünkü iki bileşen de günde iki kez döner", "Yaklaşık 15 gün", "Bir yıl", "Örnek sayısı yeterliyse süre önemli değildir"],
      answer: 1,
      explanation: "İki frekansı ayırmak için kayıt, aralarındaki göreli evrenin bir tam tur kaydığı süre kadar olmalıdır: 1/|f₁ − f₂| ≈ 14.77 gün. Daha kısa kayıtta iki kosinüs birbirine benzer, en küçük kareler sistemi kötü koşullanır ve gürültü genlikler arasında paylaşılır. 02 sekmesinde kaydı 10 güne indirince koşul sayısı ve beklenen genlik hatası büyür, büyük–küçük gelgit dönemi ölçülemez.",
    },
  ],
  next: [
    { href: "dalga-superpozisyonu.html", title: "Dalga Süperpozisyonu: Girişim, Vuru ve Dalga Paketleri", why: "Büyük–küçük gelgitin arkasındaki vuruyu ve dalga paketinde grup hızını, girişimden başlayarak genel biçimiyle incele." },
    { href: "ay-evreleri.html", title: "Ay Evreleri, Tutulmalar ve Mevsimler", why: "Büyük gelgitin neden yeni ay ve dolunayda geldiğini anlamak için Ay–Güneş geometrisini ve evreleri izle; sinodik ve yıldızıl ay sekmesindeki 29.53 günün yarısı, buradaki 14.77 günlük döngüdür." },
    { href: "atmosfer-ve-hava.html", title: "Atmosfer ve Hava: Basınç, Bulut Tabanı, Kararlılık ve Coriolis", why: "Okyanustaki N² ve tabakalaşmanın atmosferdeki karşılığı: kararlılık sekmesinde itilen hava parselinin salınımını say, Coriolis'in akışı nasıl çevirdiğini gör." },
    { href: "kepler-yasalari.html", title: "Kepler Yasaları — Gezegen Yörüngeleri", why: "Ay'ın yerberi ile yeröte arasında gidip gelmesinin kaynağı olan eliptik yörüngeyi Newton'un çekim yasasından sayısal olarak çöz." },
  ],
  sources: [
    {
      "title": "NOAA · What Causes Tides?",
      "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html",
      "note": "Ay ve Güneş’in gelgit üzerindeki etkilerini uzaklık ve kütle açısından karşılaştırır."
    },
    {
      "title": "NOAA · The Battery İstasyonunun Gelgit Bileşenleri",
      "url": "https://tidesandcurrents.noaa.gov/harcon.html?id=8518750",
      "note": "New York’taki istasyon için NOAA’nın yayımladığı genlik, faz ve açısal hız tablosu. M₂, S₂ ve öteki bileşenleri gerçek istasyon verileriyle karşılaştırabilirsin (İngilizce)."
    },
    {
      "title": "Wikipedia · Tide-predicting machine",
      "url": "https://en.wikipedia.org/wiki/Tide-predicting_machine",
      "note": "Kelvin'in 1872–73 makinesi, Roberts ve Légé'nin payları, 1876 ve 1879 makinelerinin hızı, 1960'lara uzanan kullanım ve 1944 Normandiya tahminleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Airy wave theory",
      "url": "https://en.wikipedia.org/wiki/Airy_wave_theory",
      "note": "Airy'nin 1841'de yayımladığı doğru türetiliş, dispersiyon bağıntısı, derin su (h > λ/2) ve sığ su (h < λ/20) sınırları (İngilizce)."
    },
    {
      "title": "Wikipedia · Green's law",
      "url": "https://en.wikipedia.org/wiki/Green%27s_law",
      "note": "George Green'in 1838 makalesi, h<sup>−1/4</sup> ve b<sup>−1/2</sup> bağımlılığı, enerji akısıyla ilişkisi ve kıyıya çok yakında geçersizliği (İngilizce)."
    }
  ],
  revision: "Aralık 2026",
};
