window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["maxwell-denklemleri-ve-alanlar"] = {
  "predict": "Süre dolunca alan göstergesinin hangi bölümü dolacak? İlk %16’lık bölümü hesabında nasıl kullanırsın?",
  "transfer": {
    "prompt": "Bir gösterge %20’den %80’e yükseldi. Aynı sürede akımı yarıya indirirsen yeni son gösterge neden %40 çıkmaz?",
    "answer": "İlk artış 60 yüzde puan. Akımla orantılı değişen kısım bu artıştır. Yarısı 30 puan olur. %20 başlangıca ekleyince %50 bulunur."
  },
  "slug": "maxwell-denklemleri-ve-alanlar",
  "title": "Maxwell Denklemleri: Akı, Dolaşım ve Işık",
  "field": "Fizik",
  "level": "Lisans",
  "minutes": 40,
  "tagline": "Kondansatörün telinden ve levhaların arasından geçen iki yüzeyi karşılaştır. İletim ve yer değiştirme akımlarını ayrı ayrı izle.",
  "hook": "Arada tel yokken akımın izini nasıl sürersin? Bir kondansatörün levhaları arasında boşluk var. Soldan gelen yükler levhada birikiyor. Aynı çembere gerilen bir zarı önce teli kesecek, sonra levhaların arasından geçecek biçimde düşün. İki durumda da aynı toplamı nasıl bulursun?",
  "bigIdea": "Bir levhaya ulaşan yükler aradaki boşlukta elektrik alanı değiştirir. Maxwell bu değişimi de hesaba kattığı için aynı çevrenin manyetik alan dolaşımı hangi yüzeyi seçtiğimize bağlı kalmaz.",
  "story": [
    "Michael Faraday'ın defterinde 29 Ağustos 1831 tarihli bir deney kayıtlıdır: bir demir halkanın iki yanına iki ayrı bobin sarmış, birini pile bağladığı anda öbüründeki galvanometrenin iğnesi kısa bir an oynamıştı. Akım değil, akımın <em>değişimi</em> öteki bobinde akım doğuruyordu. Joseph Henry benzer gözlemleri 1832'de bağımsız olarak yaptı, ama ilk yayımlayan Faraday oldu. Faraday düşüncelerini matematik diliyle yazmadı; uzayı dolduran kuvvet çizgileriyle düşündü. Bu çizgileri denkleme döken kişi bir kuşak sonra James Clerk Maxwell oldu.",
    "Maxwell, 1861–1862'de dört bölüm hâlinde yayımlanan <em>On Physical Lines of Force</em> makalesinin üçüncü bölümünde Ampère yasasına yeni bir terim ekledi: <strong>yer değiştirme akımı</strong>. Ders kitapları bu terimi genellikle dolan kondansatörün çelişkisiyle tanıtır (bu sayfanın 02. sekmesi de öyle yapar). Tarihî kayıt daha karışıktır: Maxwell terimi dönen moleküler girdaplardan oluşan bir mekanik modelle türetmiş, açıklamasında dielektriklerin kutuplanmasını öne çıkarmıştı; aklından tam olarak neyin geçtiği hâlâ tartışılır. Kesin olan şudur: aynı makalede bulduğu dalga hızı ışık hızına çok yakın çıktı.",
    "Asıl birleştirici metin, Royal Society'de 8 Aralık 1864'te okunan ve 1865'te <em>Philosophical Transactions</em>'ın 155. cildinde (s. 459–512) yayımlanan <em>A Dynamical Theory of the Electromagnetic Field</em>'dir. Maxwell burada yirmi denklem yazdı ve ışığın, alan içinde elektromanyetik yasalarla yayılan bir bozulma olduğu sonucuna vardı. Bugün bildiğimiz dört denklemi 1884'te Oliver Heaviside yazdı: on altısında okulu bırakmış, telgraf memurluğu yapmış bu kendi kendini yetiştirmiş mühendis, Maxwell'in yirmi denkleminin on ikisini diverjans ve rotasyonel diliyle dört diferansiyel denkleme indirdi.",
    "Dalgaları ilk kez laboratuvarda üreten ve yakalayan Heinrich Hertz oldu. 1886–1889 arasında Karlsruhe'de, aralarında 7.5 mm'lik kıvılcım aralığı bulunan iki bir metrelik telden bir verici kurdu; frekansı yaklaşık 50 MHz'ti. Alıcı, uçları arasında mikrometre ayarlı kıvılcım aralığı olan tek bir tel halkaydı. Vericiyi bir çinko levhadan yaklaşık 12 metre uzağa koyarak duran dalgalar oluşturdu; yansımayı, kutuplanmayı ölçtü ve dalgaların ışık hızıyla ilerlediği sonucuna vardı. Hertz 1894'te, 36 yaşında öldü."
  ],
  "core": [
    {
      "heading": "Akı yüzeye bağlıdır",
      "body": "Rüzgâra karşı tuttuğun bir kasnağı yana yatırınca içinden daha az hava geçer. Elektrik alanı akısı için de yüzeye dik bileşen önemlidir. Kapalı bir yüzeyde içeri ve dışarı yönelen katkıları ayrı işaretlerle toplarsın.",
      "formula": "∮ E·dA = Q<sub>iç</sub>/ε₀  ⇔  ∇·E = ρ/ε₀",
      "formulaNote": "2 nC için Q/ε₀ = 225.88 N·m²/C. Simetri yoksa yasa akıyı verir ama alanı tek başına vermez.",
      "advancedFormula": true,
      "more": "Akı: kapalı yüzey yalnız içeriyi sayar",
      "further": [
        "Kapalı bir yüzeyi küçük hücrelere böl, her hücrede alanın dışa dik bileşenini hücre alanıyla çarp ve topla: bu <strong>akıdır</strong>. Gauss yasası, sonucun yüzeyin biçimine ve dışarıdaki yüklere hiç bakmadığını söyler. Dışarıdaki bir yükün çizgileri yüzeye bir yerden girer, başka bir yerden çıkar; giren ve çıkan akı birbirini götürür. Bu yüzden 01. sekmede küre de olsa, merkezden kaydırılmış bir küp de olsa ölçülen değer içerideki yükü verir. Diverjans teoremi aynı yasayı noktasal biçime çevirir: alan bir noktadan net olarak yalnız orada yük varsa dışarı fışkırır."
      ]
    },
    {
      "heading": "İki uçlu mıknatıs",
      "body": "Bir mıknatısın yalnız kuzey ucunu çevreleyen bir kutu düşün. Kutunun dışarıdaki yüzünden çıkan manyetik alan, mıknatısın içinden geçen yüzde kutuya geri girer. Kapalı yüzeyin net manyetik akısı sıfır olur.",
      "formula": "∮ B·dA = 0  ⇔  ∇·B = 0",
      "formulaNote": "Kesilen kutuplu kürede sarılan bağlı yük πR²P(1 − u₀²) = 5.890 nC; mıknatısta karşılığı tam sıfırdır.",
      "advancedFormula": true,
      "more": "∮B·dA = 0: kutuplu küre ile mıknatıs neden ayrışır?",
      "further": [
        "Sayfadaki iki kürenin dışarıdaki alanı aynı biçimdedir: ikisi de birer dipol. İçeride ise yolları ayrılır. Kutuplanmış kürede E içeride düzgündür ve P'ye ters yönlüdür (−P/(3ε₀)), çünkü yüzeyde <strong>bağlı yük</strong> σ = P cos θ birikmiştir: bir yarıküre artı, öbürü eksi. Mıknatıslanmış kürede B içeride de düzgündür ama M ile aynı yöndedir ((2/3)μ₀M = 10.0 mT), çünkü onun kaynağı yüzeyde dönen akımlardır, manyetik yük değil. Kaynak küreyi kesen bir yüzey kutuplu kürede artı yüklü yarının bir parçasını sarar ve net elektrik akısı görür; mıknatısta ise B çizgileri içeriden geri döndüğü için her çizgi yüzeyden bir kez girer, bir kez çıkar. Tek bir manyetik kutup hiç gözlenmedi; ikinci Gauss yasası bunu söyler."
      ]
    },
    {
      "heading": "Çevre boyunca topla",
      "body": "Akıda yüzeyi delen bileşene bakıyorduk. Dolaşımda ise küçük adımlarla kapalı bir yolu izler, her adımda yola paralel alanı toplarız. Manyetik akı değişirken elektrik alanı böyle bir yol boyunca dolaşım gösterebilir.",
      "formula": "∮ E·dl = −dΦ<sub>B</sub>/dt  ⇔  ∇×E = −∂B/∂t",
      "formulaNote": "Yolu solenoidin dışında büyütmek dolaşımı değiştirmez: akı yalnız solenoidin içindedir. Yolda E zayıflar, yol uzar, çarpım aynı kalır.",
      "advancedFormula": true,
      "more": "Dolaşım: Faraday, ve akı geçmeyen yoldaki E",
      "further": [
        "Kapalı bir yol boyunca alanın yola teğet bileşenini topla: bu <strong>dolaşımdır</strong>. Faraday yasası, E'nin dolaşımının yolun sardığı manyetik akının değişim hızına eşit olduğunu söyler (eksi işareti Lenz kuralı). Sonsuz bir solenoidde B yalnız içeridedir, ama indüklenen E dışarıda da vardır: (R²/2r)|dB/dt|. Solenoidi sarmayan bir yolda E sıfır değildir, ama yolun bir yanında akışla aynı, öbür yanında ters yönde ilerlenir ve toplam sıfır çıkar. Sayfa E'nin biçimini eş merkezli çemberlerdeki simetriden alır; ölçtüğü şey bu alanın keyfi biçimli yollardaki sayısal çizgi integrali ve ayrıca yolun içindeki akının zaman türevidir. İki bağımsız hesabın uyuşması, Stokes teoreminin sınavıdır."
      ]
    },
    {
      "heading": "Bir çemberin iki iç yüzeyi",
      "body": "Sabun köpüğünden bir zarı tele gerdiğini düşün. Zarı şişirince çevresi yerinde kalır. İlk yüzey iletim akımını keserken ikincisi levhaların arasına uzanabilir. İkinci hesapta değişen elektrik akısının katkısı belirir.",
      "formula": "∮ B·dl = μ₀(I<sub>iç</sub> + ε₀ dΦ<sub>E</sub>/dt)  ⇔  ∇×B = μ₀J + μ₀ε₀ ∂E/∂t",
      "formulaNote": "ε₀ dΦ_E/dt bir yük akışı değildir; birimi amperdir ve Ampère yasasında akımla aynı rolü oynar.",
      "advancedFormula": true,
      "more": "Yer değiştirme akımı: aynı yol, iki yüzey",
      "further": [
        "Ampère yasası bir yolun dolaşımını yolun sınırladığı yüzeyden geçen akıma bağlar. Ama bir yolun sınırladığı sonsuz sayıda yüzey vardır. Dolan kondansatörde düz disk (S₁) teli keser ve I'yı sayar; aynı yoldan plakaların arasına inen bir kap (S₂) teli hiç kesmez. Yalnız iletim akımıyla iki yüzey farklı cevap verir. Maxwell'in terimi ε₀ dΦ<sub>E</sub>/dt bu açığı kapatır: plakalar arasında yük birikirken E büyür ve değişen elektrik akısı, kesilen akımın yerini tam tutar. Yolu plakaların arasına indirirsen iki yüzey de yalnız yer değiştirme akımını sayar ve B = μ₀I<sub>d</sub>/(2πs) olur: orada hiç yük akmadığı hâlde B sıfır değildir. Bu terim olmadan ∇×B = μ₀J ile ∇·J = −∂ρ/∂t (yük korunumu) çelişir, çünkü bir rotasyonelin diverjansı her zaman sıfırdır.",
        "<strong>Dolan kondansatörde yer değiştirme akımı</strong>",
        "Yarıçapı a = 10.0 cm olan dairesel plakalı bir kondansatör I = 1.00 A sabit akımla dolduruluyor; kenar alanı yok sayılıyor. Plakalar arasında (a) dE/dt'yi, (b) yer değiştirme akım yoğunluğunu J_d, (c) eksenden s = 5.0 cm'lik çemberin içinden geçen yer değiştirme akımını ve (d) plakaların arasında bu çember üzerindeki B'yi bul. Sonucu sayfanın S₂ kartıyla karşılaştır.",
        "Plakalar arasındaki alan E = σ/ε₀ = Q/(ε₀πa²). Türevini al: dE/dt = I/(ε₀πa²) = (1.00 A)/(8.854×10⁻¹² F/m × 0.03142 m²) ≈ 3.595×10¹² V/(m·s). Sayfa bunu 3595 GV/(m·s) olarak yazar.",
        "J_d = ε₀ dE/dt = I/(πa²) = 1.00 A / 0.03142 m² ≈ 31.83 A/m². ε₀ sadeleşir: yer değiştirme akımının toplamı, plakalara gelen akımın ta kendisidir.",
        "s = 5.0 cm'lik dairenin içinden geçen pay alan oranıdır: I_d = J_d·πs² = I·s²/a² = 1.00 A × 0.25 = 0.250 A.",
        "Simetriden B çember boyunca sabit ve teğettir: B·2πs = μ₀I_d, yani B = μ₀I·s/(2πa²) = (4π×10⁻⁷ T·m/A × 1.00 A × 0.050 m)/(2π × 0.0100 m²) = 1.0×10⁻⁶ T = 1.0 µT. Aynı uzaklıkta telin çevresinde B = μ₀I/(2πs) = 4.0 µT olurdu; aralıkta yolun sardığı akım dörtte birdir.",
        "Sayfada dene: 02. sekmede Ampère–Maxwell deneyinin varsayılanında yol plakaların 5 cm üstündedir ve yolda B = 4.000 µT okunur; S₂ kabı 0.2500 A yer değiştirme akımı (bulduğumuz sayı) ile plakanın 0.7500 A'lik payını toplar. <strong>Yol plakaların arasında</strong>'ya basınca (z₀ = 0) Biot–Savart toplamı 0.250321 A ve yolda B = 1.001 µT verir: kuramdan farkı +0.128 %, kaynağı parçalanmış akım şeritleri.",
        "Levhalar arasındaki akı değişimi, 5 cm yarıçaplı çember için 0,25 A yer değiştirme akımına ve yaklaşık 1,0 µT manyetik alana karşılık gelir. Çemberin yarıçapı levhanınkinin yarısıdır. Düzgün alan varsayımıyla çevrelediği alan, dolayısıyla toplam akının payı dörtte birdir."
      ]
    },
    {
      "heading": "Değişim nasıl ilerler?",
      "body": "Boş uzayda zamana göre değişen elektrik ve manyetik alanlar birbirleriyle bağlantılıdır. Maxwell denklemleri bu iki alanın birlikte dalga biçiminde ilerlemesine izin verir. Düzlem dalgada iki alan da ilerleme yönüne diktir.",
      "formula": "∇²E = μ₀ε₀ ∂²E/∂t²,  c = 1/√(μ₀ε₀),  E = cB",
      "formulaNote": "04. sekmede 100 MHz ve E₀ = 30 V/m: λ = 2.998 m, B₀ = 100.1 nT, ⟨S⟩ = 1.194 W/m², ⟨u⟩ = 3.984 nJ/m³.",
      "advancedFormula": true,
      "more": "Dört denklemden dalga denklemine",
      "further": [
        "Yükün ve akımın olmadığı boşlukta Faraday'ın iki yanının rotasyonelini al ve sağ yana Ampère–Maxwell'i koy: ∇×(∇×E) = −μ₀ε₀ ∂²E/∂t². Vektör özdeşliği ∇×(∇×E) = ∇(∇·E) − ∇²E ve ∇·E = 0 ile bu, ∇²E = μ₀ε₀ ∂²E/∂t² dalga denklemidir. Hızı CODATA 2022 sabitlerinden 1/√(μ₀ε₀) = 299792457.9998 m/s çıkar; tanım gereği tam olan c = 299792458 m/s'den farkı yalnız sabitlerin 11 basamağa yuvarlanmasıdır. x yönünde giden E<sub>y</sub> = f(x − ct) için Faraday B<sub>z</sub> = E<sub>y</sub>/c verir: E, B ve ilerleme yönü karşılıklı diktir, enerji akısı Poynting vektörü S = E×B/μ₀ ile taşınır."
      ]
    }
  ],
  "lab": {
    "intro": "Kapalı yüzeyle kapalı yolu karıştırma. Her bölümde önce yüzeyden geçen mi, çevre boyunca toplanan mı ölçülüyor, belirle.",
    "experiments": [
      {
        "title": "Dış yükün izi",
        "predict": "Kutunun dışındaki yükün alanı yüzeyde görünürken net akı sıfır olabilir mi?",
        "do": "İlk bölümde yükleri dışarı taşıyan hazır örneği aç. Altı yüzün ayrı katkılarını işaretleriyle topla ve net akıyla karşılaştır.",
        "observe": "Yükler dışarıdayken hesaplanan net akı sıfıra çok yakındır.",
        "explain": "İçeri ve dışarı katkılar birbirini götürür. Sayısal toplamada küçük bir artık görülebilir.",
        "id": "deney-disaridaki-yuk-akiyi-degistirir-mi"
      },
      {
        "title": "Kesilen mıknatıs",
        "predict": "Yalnızca bir ucu çevrelersen tek kutup elde eder misin?",
        "do": "Mıknatısı kes seçeneğini aç. Ağ çözünürlüğünü önce 64, sonra 128 yap. Net akının çıkan akıya oranına bak.",
        "observe": "Giren ve çıkan akılar büyük, toplamları ise karşılaştırıldığında küçüktür.",
        "explain": "Hesap ağı inceldikçe kalan sayısal hatayı fiziksel etkiden ayırmak kolaylaşır.",
        "id": "deney-miknatisi-kesmek-tek-kutup-verir-mi"
      },
      {
        "title": "Halkanın çevresinde",
        "predict": "Manyetik alan yol üzerinde sıfırken elektrik alanının dolaşımı olabilir mi?",
        "do": "Faraday örneğini aç. İlk çevreyle solenoidi sarmayan yolu karşılaştır. Manyetik alanın en yüksek olduğu anda ölçümü tekrarla.",
        "observe": "Varsayılan örnekte çevre boyunca toplam yaklaşık −49,35 mV olur.",
        "explain": "Yolun çevrelediği manyetik akının değişimi, yol üzerindeki yerel manyetik alandan ayrı bir büyüklüktür.",
        "id": "deney-aki-gecmeyen-yolda-e-var-mi"
      },
      {
        "title": "İki yüzeyde aynı toplam",
        "predict": "İkinci yüzeyde yalnız levhadaki akımı sayarsan ne eksik kalır?",
        "do": "Dolan kondansatör örneğini aç. İki yüzeyin toplamlarını karşılaştır. Maxwell terimini kaldırdığında hangi eşitliğin bozulduğunu bul.",
        "observe": "1 A toplamın 0,75 A kadarı iletimden, 0,25 A kadarı alan değişiminden gelir.",
        "explain": "Yüzeyin aralıktan geçen kısmını da hesabın içine aldığında iki toplam eşleşir.",
        "id": "deney-kondansatorde-iki-yuzey-bir-cevap"
      }
    ]
  },
  "wow": [
    {
      "title": "Işık hızı, iki masa deneyinden",
      "body": "ε₀ durgun yükler arasındaki kuvveti, μ₀ akımlar arasındaki kuvveti ölçekler; ikisinin tanımında da ışık geçmez. Yine de 1/√(μ₀ε₀) CODATA 2022 değerleriyle 299792457.9998 m/s çıkar. Maxwell 1864'te, denklemlerinden çıkan dalga hızının ölçülen ışık hızıyla bu kadar iyi uyuşmasından yola çıkarak ışığın bir elektromanyetik bozulma olduğu sonucuna vardı."
    },
    {
      "title": "μ₀ artık ölçülüyor",
      "body": "2019'a kadar μ₀ amperin tanımı gereği tam 4π×10⁻⁷ H/m'ydi. SI yeniden tanımlanınca c, h ve e tam oldu; μ₀ ise deneyle belirlenen bir sabite dönüştü. CODATA 2022 değeri 4π × 0.99999999987(16) × 10⁻⁷ H/m: eski değerden farkı kendi belirsizliğinin içinde kalıyor."
    },
    {
      "title": "Bugünkü bilgisayar yöntemi 1966'dan",
      "body": "Sayfanın 03. sekmesindeki ızgara, Kane Yee'nin 1966'da önerdiği düzendir: E ve H bileşenleri uzayda ve zamanda yarım adım kaydırılmış noktalarda tutulur. 'FDTD' kısaltmasını Allen Taflove 1980'de koydu. Yöntem bugün antenlerden fotonik yapılara kadar pek çok elektromanyetik benzetimde kullanılır; bu sekmedeki tek boyutlu sürüm onun en yalın hâlidir."
    }
  ],
  "worked": {
    "title": "Bir amperi iki parçaya ayır",
    "prompt": "Dolan bir kondansatörün telinden 1 A geçiyor. Başka bir yüzey levha üzerindeki 0,75 A akımı kesiyor. Eksik katkıyı ne karşılar?",
    "steps": [
      "İki yüzeyin sınırı aynı. İlk yüzeyde toplam 1 A.",
      "İkinci yüzeyde 1 − 0,75 = 0,25 A eksik görünüyor.",
      "Boşluktaki elektrik akısının değişimi 0,25 A eşdeğer katkı verir."
    ],
    "result": "İkinci toplam da 0,75 + 0,25 = 1 A. Boşluğu yüklerin aşması gerekmez."
  },
  "misconceptions": [
    {
      "myth": "Yer değiştirme akımı, plakalar arasındaki boşluktan sızan bir yük akışıdır.",
      "truth": "Aralıktan hiçbir yük geçmez. ε₀ dΦ_E/dt, değişen elektrik alanın Ampère yasasındaki payıdır; birimi amperdir ve manyetik alanı tıpkı bir akım gibi döndürür, ama taşınan bir şey yoktur."
    },
    {
      "myth": "Manyetik alanın sıfır olduğu yerde indüklenen E de sıfırdır.",
      "truth": "Sonsuz solenoidin dışında B sıfırdır, ama değişen içerideki akı dışarıda da E = (R²/2r)|dB/dt| büyüklüğünde dönen bir alan doğurur. Faraday yasası noktasal olarak ∇×E = −∂B/∂t der: dışarıda E'nin dönmesi sıfırdır, kendisi değil."
    },
    {
      "myth": "Bir mıknatısı ikiye kesersen yalnız kuzey kutbunu ayırmış olursun.",
      "truth": "Her parça yeniden iki kutuplu bir mıknatıstır. B çizgilerinin başı ve sonu yoktur; mıknatısın yarısını saran bir yüzey de net sıfır akı görür. Kutuplanmış bir dielektrikte ise yüzeyde gerçek bağlı yük vardır ve kesilen yüzey onu sayar."
    },
    {
      "myth": "Gauss yasası her durumda alanı bulmaya yeter.",
      "truth": "Yasa her kapalı yüzeyde akıyı verir; ama alanı çıkarmak için simetri gerekir (küre, sonsuz tel, sonsuz düzlem). Kayık küpün yüzlerinde alan bir yerden öbürüne değişir; sayfa onu hücre hücre toplamak zorunda kalır."
    }
  ],
  "glossary": [
    {
      "term": "Akı (Φ)",
      "definition": "Bir vektör alanının yüzeye dik bileşeninin yüzey boyunca toplamı; elektrik akısının birimi V·m, manyetik akınınki weber (Wb = T·m²)."
    },
    {
      "term": "Dolaşım",
      "definition": "Alanın kapalı bir yolun teğeti boyunca çizgi integrali; E için birimi volttur ve indüklenen emk'ye eşittir."
    },
    {
      "term": "Diverjans ve rotasyonel",
      "definition": "∇·F bir noktadan net dışa akışı, ∇×F o noktadaki dönmeyi ölçer; Gauss ve Stokes teoremleri bunları akı ve dolaşıma bağlar."
    },
    {
      "term": "Yer değiştirme akımı",
      "definition": "ε₀ dΦ_E/dt terimi; yük taşımadan, değişen elektrik alan aracılığıyla manyetik alanı döndüren akım payı."
    },
    {
      "term": "Bağlı yük",
      "definition": "Kutuplanmış bir maddede moleküllerin hizalanmasıyla yüzeyde (σ = P·n) ya da içeride beliren, maddeden ayrılamayan yük."
    },
    {
      "term": "Poynting vektörü (S)",
      "definition": "S = E×B/μ₀; elektromanyetik enerjinin birim alandan birim zamanda akışı, W/m²."
    },
    {
      "term": "Courant sayısı (S)",
      "definition": "S = cΔt/Δx; FDTD'de bir zaman adımında dalganın kaç hücre yol aldığı. Bir boyutlu Yee ızgarası S ≤ 1 iken kararlıdır."
    },
    {
      "term": "Sayısal dağılım",
      "definition": "Ayrık ızgarada dalga hızının dalga boyuna bağlı hâle gelmesi; kısa dalgalar ızgarada c'den yavaş ilerler."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Fizik II'de Maxwell denklemleri genellikle integral biçimde, simetrik örneklerle görülür; <strong>Elektromanyetik Teori</strong> dersinde ise diferansiyel biçim, skaler ve vektör potansiyeller (φ, A), ayar (gauge) serbestliği, sınır koşulları ve ışıma ön plana çıkar. Bu sayfada ölçtüğün kavramlar oradaki ilk adımlardır: diverjans ve Stokes teoremleri (<strong>Vektör Analizi</strong> ya da Çok Değişkenli Kalkülüs), maddede D = ε₀E + P ve H = B/μ₀ − M alanları, kutuplanmış küre ile mıknatıslanmış kürenin klasik sınav problemleri ve sınırda Fresnel katsayılarının türetilişi. Maxwell denklemlerinin Lorentz dönüşümleri altında biçim değiştirmemesi de özel göreliliğin doğuşunda belirleyici oldu.",
      "03. sekmedeki yöntem <strong>Hesaplamalı Elektromanyetik</strong> derslerinin çekirdeğidir. Yee'nin 1966 ızgarası, 1928'de Courant, Friedrichs ve Lewy'nin bulduğu koşullu kararlılık ilkesine uyar: bir boyutta S = cΔt/Δx ≤ 1. S < 1'de sayısal dağılım darbeyi yavaşlatır ve dar darbede etkisi büyür; S = 1'de bir boyutlu ızgara dalgayı tam öteler. Gerçek mühendislik kodları bunu üç boyuta, kayıplı ve dağınık ortamlara, mükemmel eşlenmiş soğurucu katmanlara (PML) genişletir. Kuantum tarafında ise aynı alanlar foton olarak nicemlenir: kuantum elektrodinamiği."
    ],
    "topics": [
      "Vektör analizi: Gauss ve Stokes teoremleri",
      "Maddede Maxwell denklemleri (D, H)",
      "Potansiyeller ve ayar dönüşümü",
      "Elektromanyetik ışıma ve antenler",
      "Dalga kılavuzları ve Fresnel denklemleri",
      "FDTD ve CFL kararlılığı",
      "Özel görelilik ve alan tensörü"
    ]
  },
  "quiz": [
    {
      "question": "Tam aralıkta iletim akımı yoksa 2 A toplamı ne karşılar?",
      "answer": 1,
      "options": [
        "1 A iletim",
        "2 A yer değiştirme akımı",
        "Sıfır katkı",
        "2 V gerilim"
      ],
      "explanation": "Elektrik akısının değişiminden gelen katkı toplamı tek başına sağlar."
    },
    {
      "question": "Kapalı bir yüzeyde net manyetik akı nedir?",
      "answer": 0,
      "options": [
        "Sıfır",
        "Her zaman artı",
        "Her zaman eksi",
        "Yalnız hacme bağlı"
      ],
      "explanation": "Manyetik alanın içeri ve dışarı yönlü akıları dengelenir."
    },
    {
      "question": "Bir yol boyunca alanın hangi bileşenini toplarsın?",
      "answer": 2,
      "options": [
        "Yüzeye dik",
        "Yola dik",
        "Yola teğet",
        "Daima düşey"
      ],
      "explanation": "Her kısa adımla aynı doğrultudaki bileşen dolaşıma katkıda bulunur."
    }
  ],
  "next": [
    {
      "href": "manyetik-alan.html",
      "title": "Manyetik Alan Laboratuvarı: Akımdan Alana, Alandan Akıma",
      "why": "B'nin kaynakları ayrıntısıyla: halkanın Biot–Savart toplamı, Ampère yolu, paralel tellerin çekimi ve bobinden mıknatıs geçirerek Faraday–Lenz."
    },
    {
      "href": "lorentz-kuvveti.html",
      "title": "Lorentz Kuvveti: Yüklü Parçacık Laboratuvarı",
      "why": "Alanların yüklere ne yaptığı: F = q(E + v×B) ile çember ve sarmal yörüngeler, siklotron ve kütle spektrometresi."
    },
    {
      "href": "elektromanyetik-dalgalar-ve-polarizasyon.html",
      "title": "Elektromanyetik Dalgalar ve Polarizasyon: Malus, Brewster, Dalga Plakaları",
      "why": "Denklemlerin öngördüğü dalganın yönü: doğrusal, dairesel ve eliptik polarizasyon, Malus yasası, Fresnel katsayıları ve Brewster açısı ölçülerek."
    },
    {
      "href": "optik-yansima-kirilma.html",
      "title": "Işığın Yansıması ve Kırılması: Snell, Fresnel ve Tam İç Yansıma",
      "why": "03. sekmedeki r ve R'nin eğik gelişe genişlemesi: Snell yasası, Fresnel katsayıları ve tam iç yansıma."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 2, 16.1 Maxwell's Equations and Electromagnetic Waves",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves",
      "note": "Dört denklem, yer değiştirme akımı ve kondansatörde aynı sınırı paylaşan iki yüzey örneği (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · A Dynamical Theory of the Electromagnetic Field",
      "url": "https://en.wikipedia.org/wiki/A_Dynamical_Theory_of_the_Electromagnetic_Field",
      "note": "Makalenin 8 Aralık 1864'te okunuşu, Phil. Trans. 155 (1865), yirmi denklem ve ışığın elektromanyetik bozulma oluşu (İngilizce)."
    },
    {
      "title": "Wikipedia · Displacement current",
      "url": "https://en.wikipedia.org/wiki/Displacement_current",
      "note": "Kondansatör tartışması ve Maxwell'in terimi 1861 makalesinin üçüncü bölümünde moleküler girdap modeliyle türetişi; asıl güdünün tartışmalı oluşu (İngilizce)."
    },
    {
      "title": "Wikipedia · Heinrich Hertz",
      "url": "https://en.wikipedia.org/wiki/Heinrich_Hertz",
      "note": "1886–1889 Karlsruhe deneyleri: kıvılcım aralıklı dipol, halka alıcı, yaklaşık 50 MHz, çinko levhayla duran dalgalar ve kutuplanma (İngilizce)."
    },
    {
      "title": "NIST CODATA · vacuum magnetic permeability μ₀",
      "url": "https://physics.nist.gov/cgi-bin/cuu/Value?mu0",
      "note": "μ₀ = 1.25663706127(20)×10⁻⁶ N/A², 2022 önerilen değeri; ε₀ aynı sitenin ayrı sayfasında: 8.8541878188(14)×10⁻¹² F/m."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Arada tel yokken akımın izini nasıl sürersin?",
    "intro": "Bir kondansatörün levhaları arasında boşluk var. Soldan gelen yükler levhada birikiyor. Aynı çembere gerilen bir zarı önce teli kesecek, sonra levhaların arasından geçecek biçimde düşün. İki durumda da aynı toplamı nasıl bulursun?",
    "lens": "Beyaz çentiğin yerini aklında tut. Turkuaz bölümün ne kadar uzadığını ölç. Başlangıçtaki dolu kısmı da artışa ekledin mi?",
    "takeaway": "Bir çevrede manyetik alanı hesaplarken yüzeyden geçen iletim akımını ve elektrik akısının değişiminden gelen katkıyı birlikte say. Bu toplam aynı sınıra sahip yüzeylerde korunur.",
    "practice": "Aynı çembere iki yüzey ger"
  },
  "moments": {
    "Tam akım": {
      "at": 500,
      "question": "Başlangıç düzeyine kaç yüzde puan ekledin?",
      "description": "Gösterge %16’dan %58’e çıktı. Eklenen 42 yüzde puandır."
    },
    "Yarı akım": {
      "at": 500,
      "question": "Göstergeyi okurken beyaz çentiğin solunda hangi payı ayırırsın?",
      "description": "Başlangıçtaki %16’ya 21 puan eklenmiş durumda. Gösterge %37."
    }
  }
};
