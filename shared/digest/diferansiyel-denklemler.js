window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["diferansiyel-denklemler"] = {
  "slug": "diferansiyel-denklemler",
  "title": "Diferansiyel Denklemler: Yerel Kuraldan Bütün Öyküye",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 45,
  "tagline": "Bir bardağın soğumasını adım adım hesapla. Gerçek sıcaklık tek yönde değişirken sayıların nasıl salınabildiğini araştır.",
  "moments": {
    "4 adım": {
      "at": 500,
      "question": "İkinci adımda kırık çizgi eğrinin altında. Hangi aralık boyunca aynı eğimi kullandığını göstererek bu farkı açıklayabilir misin?",
      "description": "Dört adımın ikisi bitti. x = 0,5’te yaklaşık değer 1,5625."
    },
    "8 adım": {
      "at": 500,
      "question": "Aynı x değerine dört adımda ulaşmak hangi hatayı azalttı? Her adımda hangi bilgiyi yeniledin?",
      "description": "Sekiz adımın dördü bitti. x = 0,5’te yaklaşık değer 1,602."
    }
  },
  "hook": "Bir hesapta sıcak çay soğurken odadan daha soğuk görünüyorsa önce neyi kontrol edersin? Çay ile oda arasındaki fark büyüdükçe soğuma hızının arttığı basit bir model düşün. İlk anda ölçülen hızı uzun süre değişmeden kullanmak nasıl bir sonuç verir?",
  "predict": "x = 0,5’te kırık çizgi ile gerçek eğri arasında nasıl bir fark bekliyorsun? Son adımda bu fark hangi yönde değişir?",
  "transfer": {
    "prompt": "Bir sensörün okuması hedefe saniyede kalan farkın dörtte biri hızla yaklaşıyor. Altı saniyelik tek bir Euler adımı ne yapar?",
    "answer": "Hesap ilk farkın 6/4 katını kapatır. Hedefi başlangıç farkının yarısı kadar aşar. Aynı süreyi üçer saniyelik iki adıma bölersen her adımda kalan farkın yalnız dörtte üçü kapanır."
  },
  "bigIdea": "<strong>Euler yöntemi</strong> ilk noktadaki eğimi kullanır. Eğimi adım uzunluğuyla çarpıp elde ettiğin değişimi başlangıca ekle. Yeni noktaya geldiğinde eğimi yeniden hesapla.",
  "story": [
    "Leonhard Euler, bugün kendi adıyla anılan yöntemi 1768–1770'te yayımlanan <em>Institutionum calculi integralis</em> kitabında önerdi: bulunduğun noktadaki eğimi al, kısa bir h adımı boyunca sabit say, yeni noktada aynısını yap. Fikir o kadar sadedir ki iki buçuk yüzyıl sonra bile her sayısal çözücünün ilk dersidir. Yaklaşık 1900'de iki Alman matematikçi, Carl Runge (1895) ve Wilhelm Kutta (1901), eğimi adımın içinde birkaç yerde okuyup ağırlıklı ortalamasını alarak aynı adımdan çok daha fazla doğruluk çıkardı. Bu sayfanın RK4'ü, onların adını taşıyan ailenin en ünlü üyesidir.",
    "Aynı dönemde Henri Poincaré başka bir soru soruyordu: çözümü formülle yazamıyorsak, yörüngelerin <em>biçimi</em> hakkında ne söyleyebiliriz? 1889'da İsveç Kralı II. Oscar'ın yarışmasını üç cisim problemi üzerine yazdığı bir çalışmayla kazandı. Düzlemdeki akışlar için bugün Poincaré–Bendixson teoremi diye bilinen sonucun zayıf bir biçimini 1892'de ortaya attı ama tam kanıtlayamadı; kanıtı 1901'de Ivar Bendixson verdi. Bir dengenin yakınında doğrusal sistemin akışı doğru tarif ettiğini söyleyen teoremse çok daha geç geldi: David Grobman (1959) ve Philip Hartman (1960). Bu teorem bir koşul koyar: hiçbir özdeğerin gerçel kısmı sıfır olmamalıdır.",
    "Yirminci yüzyılın başında denklemler elektronikten ve biyolojiden geldi. Philips'te vakum tüplü devrelerle çalışan Balthasar van der Pol, genliği başlangıca değil devrenin kendisine bağlı kararlı salınımlar inceledi. 1926 tarihli makalesinde, yavaş birikip birden boşalan türlerine “gevşeme salınımları” adını verdi. Bugün bunları <strong>limit çevrim</strong> denen yalıtılmış kapalı yörüngelerin bir türü sayıyoruz. 1927'de van der Mark ile birlikte, devreyi belirli frekanslarda sürdüklerinde düzensiz bir gürültü duyduklarını <em>Nature</em>'da bildirdiler; o gürültünün deterministik kaos olduğu çok sonra anlaşıldı. Aynı dönemde Alfred Lotka (1925) ve Vito Volterra (1926) av ile avcının döngüsünü birbirinden bağımsız olarak aynı denklemlerle yazdılar."
  ],
  "core": [
    {
      "heading": "Bir başlangıç seç",
      "body": "“Miktar arttıkça büyüme hızı aynı oranda artar” kuralı tek başına yarınki değeri söylemez. Bugünkü miktarı da bilmelisin. Aynı değişim kuralından geçen farklı eğrileri başlangıç değeri ayırır.",
      "formula": "y<sub>k+1</sub> = y<sub>k</sub> + h · f(x<sub>k</sub>, y<sub>k</sub>)<br>y′ = y için y<sub>k+1</sub> = (1 + h) · y<sub>k</sub>",
      "formulaNote": "f sürekli ve y’ye göre yerel Lipschitz koşulunu sağlıyorsa başlangıç noktası yakınında çözüm tektir. Gözlediğin iki kırık çizgi aynı çözümün iki sayısal yaklaşımıdır.",
      "further": [
        "Yön alanındaki her çizgi, bulunduğu noktadaki eğimi gösterir. y′ = y ve y(0) = 1 için ilk eğim 1’dir. Sağa 1/4 birim gittiğinde kalemin 1 × 1/4 kadar yükselir. Şimdi yüksekliğin 1,25 olduğuna göre ikinci eğimin de 1,25. Aynı yatay adımda bu kez 1,25 × 1/4 = 0,3125 yükselir, 1,5625’e varırsın. Tam çözüm e<sup>x</sup> bu noktada yaklaşık 1,649’dur. Yatay mesafe ile eğimin çarpımı, çizimdeki üçgenin düşey kenarını verir.<br><br>Başka bir kuralda dikleşmenin yerini yataylaşma alabilir. Örneğin y′ = y(1 − y/4) için eğim 0 ve 4’te sıfırdır. Bu iki değer arasında eğim pozitif, 4’ün üstünde negatiftir. Dört düzeyinin iki yanından başlayan yakın çözümler ona yaklaşır. Böyle bir sabit çözüme <strong>kararlı denge</strong> denir."
      ],
      "more": "Kalem ikinci adımda neden daha çok yükselir?",
      "advancedFormula": true
    },
    {
      "heading": "Aynı saate kadar hesapla",
      "body": "Bir saatlik hesabı önce dört, sonra sekiz adımda yap. Hatayı karşılaştırırken iki hesabın da aynı anda bittiğine dikkat et. Küçük adımda her yeni eğimi daha kısa süre kullanırsın.",
      "formula": "e(h) ≈ C·hᵖ ⇒ p ≈ log₂[e(h)/e(h/2)]; &nbsp; Euler p = 1, Heun p = 2, RK4 p = 4",
      "formulaNote": "Log–log grafikte hata bir doğru olur ve eğimi p'dir; sayfa eğimi yalnız en küçük üç h'den ölçer.",
      "further": [
        "p. mertebeden bir yöntemin T anındaki küresel hatası küçük h için yaklaşık C·hᵖ'dir: tek adımda yapılan yerel hata hᵖ⁺¹ kadardır, T/h adım biriktiğinde bir h kuvveti düşer. h yarıya inince hata 2ᵖ kat küçülür; bu yüzden log₂[e(h)/e(h/2)] mertebeyi ölçer. Ama bu bir <em>asimptotik</em> iddiadır, yalnızca h → 0 iken geçerlidir. Sayfanın lojistik denkleminde gözlenen mertebe h = 1'den 0.025'e inerken Euler'de 0.89'dan 1.00'a, Heun'da 2.85'ten 2.01'e, RK4'te 4.45'ten 4.01'e yaklaşır. Büyük adımda C·hᵖ'ye eklenen yüksek mertebe terimler henüz küçük değildir."
      ],
      "more": "Mertebe: hata adımla nasıl küçülür?",
      "advancedFormula": true
    },
    {
      "heading": "Dengenin öte yanına geçmek",
      "body": "Bir adımda kalan sıcaklık farkının yarısını çıkarırsan düzenli olarak dengeye yaklaşırsın. Bir buçuk katını çıkarırsan bu kez fark işaret değiştirir. Hesabın salınması, modelde böyle bir hareket olduğu anlamına gelmez.",
      "formula": "yₙ₊₁ = (1 + hλ)·yₙ ⇒ kararlılık için |1 + hλ| ≤ 1, yani h ≤ 2/|λ|",
      "formulaNote": "Heun'un çarpanı 1 + z + z²/2, RK4'ünki 1 + z + z²/2 + z³/6 + z⁴/24'tür (z = hλ).",
      "further": [
        "Doğruluk ile kararlılık ayrı şeylerdir. Test denklemi y′ = λy (λ &lt; 0) için Euler'in her adımı çözümü 1 + hλ ile çarpar. |1 + hλ| &gt; 1 olursa gerçek çözüm sönerken sayısal çözüm işaret değiştirerek büyür; bu yuvarlama değil, yöntemin kendisidir. Gerçel negatif λ için sınır Euler ve Heun'da h|λ| ≤ 2, RK4'te yaklaşık 2.785'tir. Çözümün kendisi yavaş değişirken hızlı sönen bir bileşen varsa (büyük |λ|), adımı doğruluk değil kararlılık belirler: buna <strong>sert</strong> denklem denir. Sayfa ∂f/∂y'yi sayısal yol boyunca hesaplar ve sınır aşılınca durum satırında uyarır.",
        "<strong>Soğuyan kahve oda sıcaklığının altına iner mi?</strong>",
        "20 °C’lik bir odada 80 °C’lik kahvenin sıcaklığı T′ = −0,08(T − 20) kuralına uyuyor. On dakika sonraki sıcaklığı önce beşer dakikalık Euler adımlarıyla hesapla. Adımı iki kez yarıya indirerek hatanın nasıl küçüldüğünü bul. Çok uzun bir adım neyi bozar?",
        "Oda sıcaklığını çıkar. u = T − 20 için u′ = −0,08u ve başlangıç farkı 60 °C olur. Tam çözümden T(10) = 20 + 60 · e<sup>−0,8</sup> ≈ 46,96 °C bulursun.",
        "İlk beş dakikada başlangıç eğimi −0,08 × 60 = −4,8 °C/dk. Kahve 24 derece kaybeder, 56 °C’ye iner. İkinci adımın başında fark yalnızca 36 derecedir. Bu kez kayıp 0,08 × 36 × 5 = 14,4 derece olur. Böylece 41,6 °C bulursun.",
        "Her adımda oda sıcaklığından farkı 1 − 0,08h ile çarpıyorsun. Dört adımda T(10) = 20 + 60 × 0,8⁴ ≈ 44,58 °C, sekiz adımda T(10) = 20 + 60 × 0,9⁸ ≈ 45,83 °C olur. Hatalar yaklaşık 5,36, 2,38 ve 1,13 derecedir.",
        "Ardışık hata oranları yaklaşık 2,25 ve 2,11 olur. Bunların iki tabanındaki logaritmaları 1,17 ve 1,07’dir. Gözlenen mertebe, Euler için beklediğimiz 1’e yaklaşıyor.",
        "Şimdi daha uzun bir süre düşün. Adım 12,5 dakikayı geçtiğinde çarpan negatif olur. Örneğin 15 dakikalık tek adım T = 20 + 60 × (−0,2) = 8 °C verir. Oysa gerçek çözümde sıcaklık farkı daima pozitiftir.",
        "On dakikada tam çözüm yaklaşık 46,96 °C verir. Adım küçüldükçe hesap bu değere yaklaşır. 12,5 dakikadan uzun adımlarda yön değişimi başlar. 25 dakikada farkın büyüklüğü korunur, daha uzun adımlarda büyür. Bu salınımı sayısal yöntem üretir."
      ],
      "more": "Açık yöntemlerin kararlılık sınırı",
      "advancedFormula": true
    },
    {
      "heading": "İki değişkeni birlikte izle",
      "body": "Sarkacın geleceğini bilmek için yalnızca açısını ölçmek yetmez. Aynı açıdan sağa ve sola geçebilir. Açıyla açısal hızı iki eksende gösterirsen bu iki durumu farklı noktalarda görürsün.",
      "formula": "λ = [τ ± √(τ² − 4Δ)]/2, &nbsp; τ = a + d, &nbsp; Δ = ad − bc",
      "formulaNote": "λ = α ± iω ise 2π/ω süre sonra her nokta x(t + 2π/ω) = e^(2πα/ω)·x(t) olur: yörünge aynı ışını bu oranla uzaklaşarak ya da yaklaşarak keser. Sayfa bu oranı ölçer.",
      "further": [
        "x′ = A·x sisteminde özdeğerler λ² − τλ + Δ = 0'dan gelir; τ iz, Δ determinanttır. Δ &lt; 0 ise özdeğerler zıt işaretli gerçeldir: <strong>eyer</strong>. Δ &gt; 0 ve τ² &gt; 4Δ ise düğüm, τ² &lt; 4Δ ise sarmal; τ'nun işareti kararlılığı verir. τ = 0, Δ &gt; 0 ise özdeğerler saf sanaldır: <strong>merkez</strong>. Doğrusal olmayan bir sistemde dengedeki Jacobian bu sınıflamaya sokulur, ama Hartman–Grobman teoremi yalnız Re λ ≠ 0 iken güvence verir. Doğrusal merkez sınırın tam üstündedir: sönümsüz sarkaçta (b = 0) ve Lotka–Volterra'nın iç dengesinde Jacobian merkez der, gerçek merkez olduklarını ise korunan nicelikler (enerji, V = x − ln x + y − 2 ln y) gösterir."
      ],
      "more": "İz, determinant ve doğrusallaştırmanın sınırı",
      "advancedFormula": true
    },
    {
      "heading": "Dışarıdan ritim ekle",
      "body": "Bir salıncağa düzenli aralıklarla kuvvet uygula. Zorlamanın sıklığı doğal salınıma yakınsa hareket büyüyebilir. Sönüm arttıkça salınımın ne kadar büyüdüğü ve en büyük yanıtın görüldüğü frekans değişir.",
      "formula": "ωᵣ = ω₀√(1 − 2ζ²), &nbsp; ζ = c/(2√(mk)); &nbsp; ω = ω₀, c = 0: x = [F/(2mω₀)]·t·sin ω₀t",
      "formulaNote": "Doğrusal büyüme hızı F/(2mω₀)'dır; sayfanın varsayılan m = 1, k = 4, F = 1 değerlerinde 0.2500.",
      "further": [
        "m·x″ + c·x′ + k·x = F·cos ωt doğrusaldır, bu yüzden her çözüm x = xₕ + xₚ biçimindedir. xₕ karakteristik denklemin kökleriyle söner ve başlangıç koşulunu taşır; xₚ = A cos(ωt − φ) kalıcı yanıttır ve başlangıçtan bağımsızdır. Genlik eğrisinin tepesi ω₀'da değil ω₀√(1 − 2ζ²)'dedir: sönüm tepeyi sola kaydırır ve basıklaştırır, ζ ≥ 1/√2 iken tepe hiç kalmaz. c = 0'da iki frekansın toplamı <strong>vuru</strong> yapar (zarf periyodu 2π/|ω − ω₀|); tam rezonansta (ω = ω₀) özel çözüm t·sin ω₀t biçimini alır ve genlik doğrusal büyür."
      ],
      "more": "İkinci mertebe: homojen + özel çözüm ve rezonans",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Soğuma örneğinde hesabın dengeyi aşabildiğini gördün. Şimdi <strong>Yön alanı ve sayısal çözüm</strong> bölümünde büyümeyi incele. Aynı son zamana farklı adımlarla ulaş. Ardından salınan bir sistemde dengeye nasıl yaklaşıldığını izle.",
    "experiments": [
      {
        "title": "Hata kaç kat küçülüyor?",
        "predict": "Hesap adımını yarıya indirmek üç yöntemde de hatayı yarıya mı indirir?",
        "do": "Lojistik denklemde Euler’i seç ve h = 0,5 yap. e(h) değerini e(h/2) değerine böl. Heun ve RK4 için de bu oranı bul. Ardından h = 0,1 ile tekrarla. Son olarak y′ = −2ty denkleminde Euler’i h = 1 ile dene.",
        "observe": "Euler hatası 0,0137’den 0,00664’e iniyor. Heun için gözlenen mertebe 2’ye, RK4 için 4’e yaklaşıyor.",
        "explain": "Hata yaklaşık C · hᵖ ise adımı ikiye bölmek hatayı yaklaşık 2ᵖ kat azaltır. Bu yüzden 2,06 oranının iki tabanındaki logaritması yaklaşık 1,04’tür. Son denemede Euler, ilk adımda t = 0’daki sıfır eğimi kullanır. İkincisinde t = 1’deki eğim −3’tür. Böylece 1,5’ten bir anda −1,5’e iner. Aradaki eğimleri ölçmediğinde çözümün işaretini bile kaçırabilirsin.",
        "id": "deney-adimi-yariya-indir-hata-kac-kat-kuculur"
      },
      {
        "title": "Merkez mi, sarmal mı?",
        "predict": "Sönümü sıfırladığında doğrusal yaklaşım her zaman kesin karar verir mi?",
        "do": "Sekme 02'de Merkez düğmesine bas ve yarıçap oranını oku. Sekme 03'te Sönümlü sarkaç, b = 0.3 ile (0, 0) satırını oku; sonra b'yi 0 yap. Son olarak Model menüsünden Av–avcı (Lotka–Volterra) seç.",
        "observe": "Sönüm 0,3 iken kararlı sarmal görülüyor. Sıfırdayken doğrusal hesap tek başına karar vermiyor. Yörüngeyi ayrıca izlemek gerekiyor.",
        "explain": "Re λ = 0 iken doğrusal olmayan terimler, küçük de olsa, yörüngeyi içe ya da dışa itebilir; Hartman–Grobman burada bir şey söylemez. Sarkaçta enerji, Lotka–Volterra'da V korunur. Bu yüzden yörüngeler kapalı kalır.",
        "id": "deney-dogrusallastirma-ne-zaman-susar"
      },
      {
        "title": "Denge noktasından uzağa",
        "predict": "Dengenin kararsız olması her hareketin sınırsız büyüyeceğini gösterir mi?",
        "do": "Sekme 03'te van der Pol salınıcısı seç; denge tablosunda (0, 0) satırına bak. μ = 0.5, 1, 2 ve 5 için limit çevrim genliğini ve üç periyot kartını kaydet.",
        "observe": "Merkezden uzaklaşan yörünge kapalı bir harekete yaklaşıyor. Genlik 2’ye yakın kalırken periyot yaklaşık 6,38’den 11,61’e çıkıyor.",
        "explain": "x² &lt; 1 iken sönüm negatiftir ve enerji pompalar, x² &gt; 1 iken enerji çeker; denge genliği bu ikisinin ortalamada sıfırlandığı yerdedir. Ortalama yöntemi küçük μ'de 2 verir. Her iki periyot formülü de asimptotiktir: biri μ → 0, öbürü μ → ∞ iken doğruya yaklaşır.",
        "id": "deney-limit-cevrim-genlik-neden-hep-2"
      },
      {
        "title": "Rezonansın yeri",
        "predict": "Sönüm artarsa yalnızca tepe yüksekliği mi değişir?",
        "do": "Sekme 04'te varsayılanla tarama tablosunu oku; sonra c = 1.2, 2 ve 3 yap. Ardından Vuru (c = 0) ve Tam rezonans (c = 0) düğmelerine bas.",
        "observe": "Tepe frekansı yaklaşık 1,98’den 1,41’e düşüyor. Sönüm katsayısı 3’e gelince pozitif frekansta ayrı bir tepe kalmıyor.",
        "explain": "A(ω)'nın paydası (k − mω²)² + (cω)²'dir; türevi sıfırlanınca ωᵣ = ω₀√(1 − 2ζ²) çıkar, yani tepe sola kayar ve ζ ≥ 0.707'de kaybolur. c = 0'da sönen bir xₕ yoktur: iki kosinüs vuru yapar, ω = ω₀'da ise t·sin ω₀t büyür.",
        "id": "deney-sonum-tepeyi-nereye-tasir"
      }
    ]
  },
  "wow": [
    {
      "title": "İki milyon kat, aynı adım",
      "body": "Sayfanın lojistik denkleminde h = 0.025 ile Euler 6.39×10⁻⁴, RK4 3.40×10⁻¹⁰ hata yapar. RK4 adım başına dört kez eğim hesapladığı için karşılaştırma tam adil değildir; ama Euler'e dört kat küçük adım verilse bile hatası yine 10⁻⁴ mertebesinde kalır. Mertebe, işlem sayısından çok daha güçlü bir kaldıraçtır."
    },
    {
      "title": "Kaosu doğuran yanlış",
      "body": "Poincaré'nin II. Oscar'ın 1889 yarışmasını kazanan üç cisim çalışmasında bir hata vardı. Çalışma <em>Acta Mathematica</em>'da basılmak üzereyken, metni yayına hazırlayan Lars Edvard Phragmén hatayı fark etti. Poincaré hatasını kabul etti, yanlış sürümün dağıtılması engellendi ve 1890'da düzeltilmiş bir sürüm yayımlandı. Bugün bu hata kaos kuramının doğumu sayılıyor: hatayı onarırken Poincaré, kaotik hareketin ilk matematiksel tarifine ulaştı."
    },
    {
      "title": "Savaş yıllarındaki balıklar",
      "body": "Deniz biyoloğu Umberto D'Ancona, Adriyatik balık avı kayıtlarında Birinci Dünya Savaşı (1914–18) yıllarında yakalanan avcı balıkların payının arttığını fark etti. Savaşta avcılık azalmıştı; bu yüzden önce av balıklarının çoğalması beklenirdi. D'Ancona'nın sonradan damadı olacak Volterra, 1926 modelini tam bu bilmeceyi açıklamak için kurdu."
    }
  ],
  "worked": {
    "title": "Bir dakikayı ikiye böl",
    "prompt": "Oda 20 °C, çay 80 °C. O andaki soğuma hızı dakikada sıcaklık farkının yarısı. Euler hesabında bir dakika sonra ne bulursun?",
    "result": "İki adımın sonucu 53,75 °C. İlk hızın azaldığını hesaba katınca bir dakikada daha az soğuma bulduk.",
    "steps": [
      "Tek adımda ilk hızla 30 derece çıkar. 80 − 30 = 50 °C.",
      "Yarım dakikada 15 derece çıkar. Şimdi fark 45 derece. İkinci yarıda 11,25 derece daha çıkar."
    ]
  },
  "misconceptions": [
    {
      "myth": "Mertebesi yüksek yöntem her adım uzunluğunda daha doğrudur.",
      "truth": "Mertebe yalnız h → 0 için bir sözdür. Sayfanın lojistik denkleminde h = 1 iken Heun'un hatası 0.0522, Euler'inki 0.0253'tür: ikinci mertebe yöntem iki kat kötüdür. h = 0.5'te sıralama döner (7.24×10⁻³'e karşı 0.0137). C katsayısı yönteme ve denkleme bağlıdır."
    },
    {
      "myth": "Euler'in salınıp büyüyen sonucu bilgisayarın yuvarlama hatasıdır.",
      "truth": "Yuvarlama 10⁻¹⁶ düzeyindedir. Büyüme yöntemin kendi çarpanından gelir: y′ = λy'de her adım 1 + hλ ile çarpar ve |1 + hλ| &gt; 1 ise hata her adımda büyür. Çare daha küçük adım ya da örtük (kapalı) bir yöntemdir, daha çok basamak değil."
    },
    {
      "myth": "Jacobian'ın özdeğerleri her dengenin türünü kesin olarak söyler.",
      "truth": "Yalnız hiperbolik dengelerde, yani hiçbir özdeğerin gerçel kısmı sıfır değilken. Doğrusal merkezde doğrusal olmayan terimler karar verir: aynı Jacobian'la denge gerçek bir merkez, yavaş bir çekici ya da yavaş bir itici olabilir. Sayfa bu yüzden her dengeyi ayrıca benzetimle sınar."
    },
    {
      "myth": "Rezonans tepesi her zaman doğal frekansta, ω = ω₀'dadır.",
      "truth": "Sönümlü salınıcıda genlik tepesi ω₀√(1 − 2ζ²)'dedir ve sönüm arttıkça sola kayar: sayfada c = 0.4'te 1.9799, c = 2'de 1.4142. ζ ≥ 0.707 iken tepe kaybolur. Sönümlü serbest salınımın frekansı ω₀√(1 − ζ²) de başka bir sayıdır; üçü yalnız c → 0 iken birleşir."
    }
  ],
  "glossary": [
    {
      "term": "Yön alanı",
      "definition": "Her (t, y) noktasına f(t, y) eğimli kısa bir çizgi koyan resim; çözüm eğrileri bu çizgilere teğettir."
    },
    {
      "term": "Denge çözümü",
      "definition": "Zamanla değişmeyen çözüm; otonom bir denklemde f(y*) = 0, sistemde iki sıfır eğrisinin kesiştiği nokta."
    },
    {
      "term": "Küresel hata ve mertebe",
      "definition": "Sayısal çözümün belirli bir T anında kesin çözümden sapması; küçük h için ≈ C·hᵖ ise yöntem p. mertebedir."
    },
    {
      "term": "Sert denklem",
      "definition": "Kararlılık sınırının adımı, doğruluğun gerektirdiğinden çok daha küçük olmaya zorladığı denklem; örtük yöntemler bunun için vardır."
    },
    {
      "term": "Jacobian",
      "definition": "Bir vektör alanının kısmi türevlerinden oluşan matris; dengede doğrusallaştırılmış sistemin A matrisi olur."
    },
    {
      "term": "Hiperbolik denge",
      "definition": "Jacobian'ın hiçbir özdeğerinin gerçel kısmı sıfır olmayan denge; Hartman–Grobman teoremi yalnız bunlar için geçerlidir."
    },
    {
      "term": "Limit çevrim",
      "definition": "Komşu yörüngelerin sarılarak yaklaştığı (ya da uzaklaştığı) yalıtılmış kapalı yörünge; genliği başlangıca değil denkleme bağlıdır."
    },
    {
      "term": "Vuru",
      "definition": "Yakın iki frekanslı salınımın toplamında genliğin 2π/|ω − ω₀| periyotla yavaşça büyüyüp küçülmesi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfa, mühendislik ve fen fakültelerinin ikinci yılındaki <strong>Diferansiyel Denklemler</strong> dersinin iskeletidir: birinci mertebe denklemler ve yön alanları, sabit katsayılı ikinci mertebe denklemler, homojen + özel çözüm, sistemler ve özdeğerler. Derste e^(At) matris üsteli, Laplace dönüşümü ve varlık–teklik teoremi (Picard–Lindelöf) eklenir. <strong>Sayısal Analiz</strong> dersi ise sayfanın ilk sekmesini derinleştirir: yerel ve küresel hata, kararlılık bölgeleri, örtük yöntemler ve hatayı kendi kestirip adımı ayarlayan uyarlanır Runge–Kutta çözücüleri.",
      "Üçüncü sekme <strong>Doğrusal Olmayan Dinamik</strong> derslerine açılan kapıdır. Orada doğrusallaştırmanın sustuğu yerlerde merkez manifoldu ve korunan nicelikler, bir dengenin kararlılık değiştirip çevresinde limit çevrim doğurduğu Hopf çatallanması (van der Pol'da μ sıfırdan geçerken orijin sarmal çukurdan sarmal kaynağa döner, ama çevrim sıfır genlikten büyümez, birden yaklaşık 2 yarıçapla belirir: alışılmadık, dejenere bir örnek) ve iki boyutlu akışların neden kaotik olamadığını söyleyen Poincaré–Bendixson teoremi işlenir. Üç boyuta geçince Lorenz sisteminde kaos ortaya çıkar. Dördüncü sekmenin matematiği ise <strong>Titreşimler</strong>, <strong>Devre Analizi</strong> ve <strong>Kontrol Sistemleri</strong> derslerinde transfer fonksiyonu ve frekans yanıtı adıyla geri döner."
    ],
    "topics": [
      "Picard–Lindelöf teoremi",
      "Matris üsteli e^(At)",
      "Örtük yöntemler ve sertlik",
      "Uyarlanır adımlı Runge–Kutta",
      "Hartman–Grobman teoremi",
      "Hopf çatallanması",
      "Poincaré–Bendixson teoremi",
      "Frekans yanıtı ve Laplace dönüşümü"
    ]
  },
  "quiz": [
    {
      "question": "y′ = y ve ilk değer 2. Euler adımı 0,5 ise ilk yeni değer nedir?",
      "answer": 2,
      "options": [
        "1,0",
        "2,5",
        "3,0",
        "4,0"
      ],
      "explanation": "Değişim ilk eğimle adımın çarpımıdır. 2 + 0,5 × 2 = 3."
    },
    {
      "question": "Her adımda fark −0,5 ile çarpılıyor. Ne gözlersin?",
      "answer": 1,
      "options": [
        "Sürekli büyüme",
        "Salınarak yaklaşma",
        "Sabit değer",
        "Tek yönde yaklaşma"
      ],
      "explanation": "İşaret değişir, mutlak değer her seferinde yarıya iner."
    },
    {
      "question": "Bir sarkacın başlangıç açısı dışında ne gerekir?",
      "answer": 2,
      "options": [
        "Yalnız son açı",
        "Sadece periyot",
        "Açısal hız",
        "Sadece genlik"
      ],
      "explanation": "Aynı açıdan ters yönlerde geçmek farklı başlangıç durumları verir."
    }
  ],
  "next": [
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "Dördüncü sekmenin fiziği: yay, enerji, üç sönüm rejimi ve rezonans eğrisi, bu kez gerçek birimlerle ölçülür."
    },
    {
      "href": "av-avci-lotka-volterra.html",
      "title": "Av–Avcı Modeli: Lotka–Volterra Döngüleri ve Ötesi",
      "why": "Burada yalnız doğrusal merkez örneği olan Lotka–Volterra'nın ekolojisi: hasat, gerçekçi av–avcı modeli ve rekabet."
    },
    {
      "href": "lorenz-cekici.html",
      "title": "Lorenz Çekicisi: Kaos ve Kelebek Etkisi",
      "why": "Üçüncü boyut eklenince Poincaré–Bendixson'ın yasağı kalkar: kelebek etkisi, faz hacmi ve Lorenz haritası."
    },
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma: Rastlantıdan Doğan Yasa",
      "why": "En basit diferansiyel denklem y′ = −λy'nin, tek tek rastlantısal bozunmalardan nasıl doğduğunu gösterir."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Euler method",
      "url": "https://en.wikipedia.org/wiki/Euler_method",
      "note": "Yöntemin türetilişi, yerel ve küresel hata, y′ = λy için kararlılık; Euler'in 1768–1770 kitabına atıf (İngilizce)."
    },
    {
      "title": "Wikipedia · Runge–Kutta methods",
      "url": "https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods",
      "note": "Klasik RK4, Butcher tablosu, Runge (1895) ve Kutta (1901) makaleleri, kararlılık bölgeleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Van der Pol oscillator",
      "url": "https://en.wikipedia.org/wiki/Van_der_Pol_oscillator",
      "note": "Gevşeme salınımları, limit çevrim, μ = 0'da 2 yarıçaplı çevrimin belirdiği Hopf geçişi, van der Pol ile van der Mark'ın 1927 gözlemi (İngilizce)."
    },
    {
      "title": "Wikipedia · Lotka–Volterra equations",
      "url": "https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations",
      "note": "Lotka ve Volterra'nın modeli, D'Ancona'nın Adriyatik verisi, korunan nicelik ve iç dengenin merkez olması (İngilizce)."
    },
    {
      "title": "MacTutor · Henri Poincaré",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Poincare/",
      "note": "II. Oscar yarışması, Phragmén'in bulduğu hata ve 1890'daki düzeltilmiş sürüm (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir hesapta sıcak çay soğurken odadan daha soğuk görünüyorsa önce neyi kontrol edersin?",
    "intro": "Çay ile oda arasındaki fark büyüdükçe soğuma hızının arttığı basit bir model düşün. İlk anda ölçülen hızı uzun süre değişmeden kullanmak nasıl bir sonuç verir?",
    "lens": "Büyüme örneğindeki kırık çizgiyi izle. Dört ve sekiz adımda eğimin kaç kez yenilendiğine, ardından gerçek eğriye kalan açıklığa bak.",
    "practice": "Bir adımın süresini değiştir",
    "takeaway": "Diferansiyel denklem o andaki değişimi tarif eder. Bir hesap adımı boyunca bu hızın sabit tutulması yeni bir varsayımdır. Beklenmedik bir sonuçta önce adımı küçültüp aynı zamanı yeniden ölç."
  }
};
