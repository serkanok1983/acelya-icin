window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["iklim-ve-sera-etkisi"] = {
  "slug": "iklim-ve-sera-etkisi",
  "predict": "Güneş’ten soğurulan güç sabit. Seçtiğin katman yüzeyden çıkan ışınımın ne kadarını geçirecek? Denge kurulduğunda uzaya ve yüzeye doğru hangi güçleri okumayı beklersin?",
  "transfer": {
    "prompt": "Bir uydu dengedeki gezegenden 210 W/m² kızılötesi ışınım alıyor. Bunun 120 W/m²’si doğrudan yüzeyden geliyor. Tek katman geri kalanını yayıyor. Yüzeyin yaydığı toplam gücü ve katmanın soğurma yüzdesini nasıl bulursun?",
    "answer": "Katmandan uzaya 210 − 120 = 90 W/m² gidiyor. Katman aşağıya da 90 W/m² yaydığına göre 180 W/m² soğuruyor. Bu miktarı doğrudan geçen 120’ye eklersem yüzeyden toplam 300 W/m² çıktığını bulurum. Katman 180 ÷ 300 = %60’ını soğurmuş. Yüzeye gelen 210 + 90 da aynı 300’ü veriyor."
  },
  "title": "İklim ve Sera Etkisi: Enerji Dengesinden Geri Beslemeye",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "İki gezegen uzaya aynı gücü yayıyor. Yüzeyleri neden farklı sıcaklıkta? Kızılötesi ışınımı katmandan geçir, uydu ile yüzeyin hesabını karşılaştır.",
  "hook": "Uzaya aynı gücü yayan iki gezegenden biri nasıl daha sıcak olabilir? İki gezegen aynı miktarda güneş ışığı soğuruyor. Bir uydu ikisinden de aynı güçte kızılötesi ışınım alıyor. Yere inip termometreye bakınca farklı değerler okuyorsun. Uydunun göremediği enerji akışını bul.",
  "bigIdea": "Enerji hesabı, sınırı nereye çizdiğine bağlı. Dengedeki gezegen uzaya, Güneş’ten soğurduğu kadar güç yayar. Yüzeyin ise iki kaynağı var. Güneş ışığına atmosferin aşağı doğru yaydığı kızılötesi ışınım da eklenir. Yüzeyin bu toplamı yayabilmesi için daha sıcak olması gerekir.",
  "moments": {
    "Soğurup yeniden yayıyor": {
      "at": 750,
      "question": "Pembe oklardan birini uzaya, diğerini yüzeye kadar izle. Yüzeyden çıkan 480 W/m² hangi iki katkıyla dengeleniyor?",
      "description": "Pembe okların her biri 240 W/m². Aşağı yönlü olanla sarı oku topladığında yüzeye gelen 480 W/m²’yi bulursun."
    },
    "Geçiriyor": {
      "at": 750,
      "question": "Mercan renkli ok katmanı geçince aşağıya yönelen bir dal var mı? Yüzeyin yaydığı akı hangi girişle dengede?",
      "description": "Ok kesilmeden ilerliyor, aşağıya dönen bir dal yok. Güneş’ten gelen 240 W/m² yüzeyin yaydığı 240 W/m²’ye eşit."
    }
  },
  "story": [
    "Fikrin kökü 1824'e, Joseph Fourier'ye uzanır: Fourier fizik yasalarından yola çıkarak atmosferin Dünya'yı boşlukta olacağından daha sıcak tuttuğunu savundu. 1856'da Eunice Newton Foote güneşe bıraktığı cam tüplerde nemli havanın kuru havadan daha çok ısındığını, en güçlü etkiyi de karbondioksitte (o zamanki adıyla “karbonik asit gazı”) bulduğunu yazdı; çalışmasını Ağustos 1856'da Amerikan Bilimi İlerletme Derneği'nin toplantısında Joseph Henry sundu. Düzeneği kızılötesini güneş ışığından ayırmıyordu; ölçtüğü, tüplerin güneşte ne kadar ısındığıydı. 1859'da John Tyndall Londra'da gazların kızılötesi soğurmasını doğrudan ölçen bir düzenek kurdu: su buharı, karbondioksit ve metan gibi hidrokarbonlar ışımayı güçlü biçimde tutuyordu. Ölçümlerini 1861'de Kraliyet Cemiyeti'nde Bakerian Dersi olarak sundu ve atmosferin ısısını tutmada en büyük payın su buharında olduğunu savundu.",
    "1896'da Svante Arrhenius elle yaptığı uzun hesaplarla atmosferdeki CO₂'nin ikiye katlanmasının yüzeyi 5–6 °C ısıtacağını buldu; bugünkü değerlendirmelerden yüksek bir sayı, ama doğru soru. 1938'de Guy Stewart Callendar son yarım yüzyılda hem sıcaklığın hem CO₂'nin arttığına dair kanıt sundu; bilim dünyasının çoğu bu çalışmayı ya tartıştı ya görmezden geldi. Ölçüm meselesini Charles David Keeling çözdü: Mart 1958'den başlayarak Hawaii'deki Mauna Loa Gözlemevi'nde CO₂'yi sürekli ölçtü. Bugün <strong>Keeling eğrisi</strong> diye bilinen dizide Mart 1958'in aylık ortalaması 315,71 ppm'dir; dizide yıldan yıla yükselişin üstüne, kuzey yarıkürede bitki örtüsünün büyüme mevsimini izleyen yıllık bir salınım biner.",
    "Modeller 1960'larda olgunlaştı. 1967'de Syukuro Manabe ve Richard Wetherald, ışınımın yanında konveksiyonu da hesaba katan ve su buharının olumlu geri beslemesini içeren (bağıl nemi sabit tutan) tek sütunlu bir model kurdu: CO₂'nin ikiye katlanması yüzeyi ve troposferi yaklaşık 2 °C ısıtıyor, stratosferi ise soğutuyordu. 1969'da Mikhail Budyko ve William Sellers birbirinden bağımsız olarak enlem boyutlu enerji dengesi modellerinde buz–albedo geri beslemesini işledi; iki model de güneş akısındaki yalnız birkaç yüzdelik bir azalmanın gezegeni bütünüyle buzla kaplı bir duruma sürükleyebileceğini, yani kendi kendini besleyen bir kaçışın mümkün olduğunu düşündürüyordu. 2021 Nobel Fizik Ödülü'nün yarısı Manabe ile Klaus Hasselmann'a birlikte verildi; gerekçe, Dünya iklimini fiziksel olarak modellemek, değişkenliğini nicelemek ve küresel ısınmayı güvenilir biçimde öngörmekti. Öbür yarısı, karmaşık sistemlerdeki düzensizlik ve dalgalanmalar üzerine çalışmaları için Giorgio Parisi'ye gitti.",
    "Bir iklim modelini denetlemek için önce hesabın hangi sınırda yapıldığını belirle. Uydudan ölçtüğün ışınımın bir bölümü yüzeyden doğrudan gelir. Bir bölümü de atmosferdeki gazların ve bulutların yaydığı ışınımdır. Elindeki tek bir toplamdan bu iki payı ayırmak güç. Oysa farklı dalga boylarını ayrı ayrı ölçebilirsen hangi katmanların ne kadar katkı yaptığını araştırabilirsin. Atölyedeki ilk model bütün gezegeni tek bir sıcaklıkla temsil ediyor. İkincisinde yüzeyin üzerine katmanlar ekleyerek aynı toplamın nasıl farklı yollardan oluştuğunu izleyeceksin. Gerçek bir iklim hesabında hava ve okyanus akıntılarıyla taşınan enerji de hesaba girer."
  ],
  "core": [
    {
      "heading": "Önce uyduya bak",
      "body": "Işığın bir bölümü uzaya geri yansır. Yansıyan paya <strong>albedo</strong> denir. Kalanı gezegeni ısıtır. Dünya için tüm yüzeye ve zamana yaydığımızda soğurulan güç metrekarede yaklaşık 240 watt olur. Bu tür birim alan başına güç ölçüsüne <strong>akı</strong> deriz. Uzaya daha azı çıkarsa gezegen enerji biriktirir.",
      "formula": "T* = [S(1 − α)/(4εσ)]<sup>1/4</sup>",
      "formulaNote": "σ = 5,670 × 10⁻⁸ W m⁻² K⁻⁴. ε < 1, atmosferin etkisini tek sayıya sıkıştıran kaba bir ayardır: ε = 0,61 ile T* = 288,68 K olur.",
      "more": "Sıfır boyutlu gezegen ve 255 K",
      "further": [
        "Gezegen güneş ışığını kesit alanıyla (πr²) yakalar, ama bütün yüzeyinden (4πr²) yayar; bu yüzden metrekare başına ortalama gelen akı S/4'tür. Bunun α kadarı yansır. Kalanın εσT⁴ ile dengelendiği sıcaklık <strong>denge sıcaklığıdır</strong>. Dünya için S = 1.361 W/m² ve α = 0,294 ile soğurulan akı 240,2 W/m², ε = 1 iken T* = 255,12 K, yani −18,0 °C'tir. Gözlenen ortalama yüzey 288 K; aradaki 33 kelvinlik açığı ε = 1 kara cisim modeli açıklayamaz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Şimdi yüzeye in",
      "body": "Modelde yüzey güneş ışığını soğuruyor ve kızılötesi ışınım yayıyor. Güneş ışığına saydam tek bir hava katmanı, yüzeyden gelen kızılötesinin bir bölümünü soğuruyor. Katman dengede aldığı gücü eşit iki paya bölüp yukarı ve aşağı yayıyor. Aşağı yönlü pay, yüzeyin yeniden aldığı enerjidir. Yüzey ısındıkça daha çok ışınım yayar.",
      "formula": "T<sub>s</sub> = T<sub>e</sub>[2/(2 − ε)]<sup>1/4</sup>",
      "formulaNote": "Tₑ uzaya çıkan akıdan hesaplanan etkin sıcaklık, ε katmanın kızılötesi soğurma oranı. Tek katmanda ε = 0 için Tₛ = Tₑ, ε = 1 için Tₛ ≈ 1,189 Tₑ. Bu hesapta katman güneş ışığını geçiriyor ve yüzey yalnız ışınımla enerji kaybediyor.",
      "more": "Aynı enerji iki kez mi sayıldı?",
      "further": [
        "Atmosferin üstünden bak. Animasyondaki gezegen, her metrekare için ortalama 240 W güneş enerjisi soğuruyor. Uzaya da 240 W yaymalı. Kızılötesini tümüyle soğuran tek bir katman koyduğunda uzaya çıkan 240 W artık bu katmandan gelir. Aynı sıcaklıktaki katman modelde aşağıya da 240 W yayar. Öyleyse katmanın alttan 480 W alması gerekir. Yüzeye inip kontrol et. Güneş’ten 240, katmandan 240 W alıyor, toplam 480 W yayıyor. İki hesabı birleştirince içerideki alışveriş birbirini götürür. Dışarıdan gelen güç hâlâ 240 W. Yüzeyin iki kat güç yayması için mutlak sıcaklığının yalnızca 2<sup>1/4</sup> katına çıkması yeterli. Çünkü ışıma gücü sıcaklığın dördüncü kuvvetiyle artar. Kısmi soğurmada doğrudan uzaya çıkabilen pay arttıkça bu sıcaklık farkı küçülür."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yeni dengeye giden yol",
      "body": "Aynı güçte iki ısıtıcıyı biri sığ, biri derin iki su kabına koyduğunu düşün. Isı kayıpları başta aynıysa sığ kaptaki sıcaklık daha hızlı artar. Derin kaptaki suyun <strong>ısı sığası</strong> daha büyük. Bir derecelik artış için daha çok enerji gerekir. Bu yüzden okyanuslar iklimin değişime verdiği yanıtı zamana yayar.",
      "formula": "τ = C/(4εσT*³)",
      "formulaNote": "50 m su için C = 2,093 × 10⁸ J m⁻² K⁻¹ ve τ ≈ 1,761 yıl; derinliği iki katına çıkarmak τ'yu iki katına çıkarır.",
      "more": "Dengeye ne kadar sürede varılır?",
      "further": [
        "Isı sığası C (h metrelik su katmanı için C = ρc·h) dengeyi değiştirmez, yalnız yolu değiştirir: C dT/dt = S(1 − α)/4 − εσT⁴. T = T* + δ yazıp T⁴'ü birinci mertebeden açarsan C dδ/dt ≈ −4εσT*³·δ bulursun: sapma üstel söner. Zaman sabiti C ile doğru, T*³ ile ters orantılıdır. Bu doğrusallaştırma yalnız dengenin yakınında geçerlidir; uzaktan başlayan soğuk bir gezegen daha az yaydığı için daha yavaş ısınır, sıcak bir gezegen daha hızlı soğur. Sayfa τ'yu formülden değil, eğriden ölçer ve farkın işaretini bu doğrusal olmayışa bağlar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Akışın dengesi nasıl bozulur?",
      "body": "Karbondioksit belirli dalga boylarında kızılötesi ışınımı soğurur ve yayar. Miktarı arttığında, sıcaklıklar henüz değişmeden, uzaya daha az güç çıkar. Enerji bütçesindeki bu ilk değişimi <strong>ışınımsal zorlama</strong> ile ifade ederiz. Yaklaşık hesapta derişimin her iki katına çıkışı benzer büyüklükte ek zorlama oluşturur.",
      "formula": "ΔF = 5,35 ln(C/C₀) W/m²",
      "formulaNote": "AR6 aralığını 3,71 W/m²'ye bölmek λ ≈ 0,67–1,08 K/(W/m²) verir; bu dönüşüm sayfanın basitleştirmesidir.",
      "more": "Logaritmik zorlama ve duyarlılık",
      "further": [
        "<strong>Radyatif zorlama</strong> ΔF, bir değişikliğin gezegenin enerji bütçesine eklediği metrekare başına güçtür. Myhre ve arkadaşları 1998'de ayrıntılı ışınım hesaplarına basit bir uydurma yaptı: ΔF = 5,35 ln(C/C₀). Logaritmanın sonucu şudur: ln(2C₀/C₀) = ln 2, başlangıç ne olursa olsun; her ikiye katlama aynı 3,71 W/m²'yi ekler. Sayfanın oyuncak bant modeli bir nedenini gösterir: bant merkezi çoktan opaktır, yeni CO₂ kanatları kapatır ve kapanan genişlik ln C ile büyür. Gerçek tayf binlerce soğurma çizgisinden oluşur ve çizgiler basınçla genişler; logaritmik davranış tek bir bandın değil, bu ayrıntılı hesapların sonucudur. Denge sıcaklık değişimi ΔT = λΔF yazılır. IPCC AR6 (2021) denge iklim duyarlılığı için en iyi tahmini 3 °C, “olası” (likely) aralığı da yüksek güvenle 2,5–4 °C olarak verir.",
        "<strong>Dünya'nın enerji bütçesi, adım adım</strong><br>Güneş akısını 1.361 W/m², yansıyan payı 0,294 ve yayma oranını 1 al. Gezegenin soğurduğu ortalama akı ve denge sıcaklığı kaç olur? 50 m su derinliğine eşdeğer ısı sığasıyla gevşeme süresini bul. CO₂ derişimi 278’den 556 ppm’e çıktığında yalnız Planck yanıtıyla bulduğun ısınmayı λ = 0,81 K/(W/m²) için hesapladığın sonuçla karşılaştır.<br><br>Soğurulan akı: S(1 − α)/4 = 1.361 × 0,706 / 4 = 240,2 W/m². Denge: T* = (240,2165 / 5,670 × 10⁻⁸)<sup>1/4</sup> = 255,12 K, yani −18,0 °C. Enerji dengesi sekmesinin varsayılanı tam bu sayıları gösterir.<br><br>Isı sığası: C = ρc·h = 4,186 × 10⁶ J m⁻³ K⁻¹ × 50 m = 2,093 × 10⁸ J m⁻² K⁻¹. Doğrusallaştırılmış geri çağırma katsayısı 4σT*³ = 3,766 W m⁻² K⁻¹.<br><br>τ = C/(4σT*³) = 2,093 × 10⁸ / 3,766 ≈ 5,56 × 10⁷ s; bir yıl 3,156 × 10⁷ s olduğundan τ ≈ 1,761 yıl. Sonuna atla ile sayfa 1,7616 yıl ölçer; aradaki +0,037 %, 200 K'den başlamanın doğrusal olmayış izidir.<br><br>Zorlama: ΔF = 5,35 ln(556/278) = 5,35 × 0,6931 = 3,708 W/m². Planck yanıtı λ<sub>P</sub> = 1/(4σT*³) = 0,2655 K/(W/m²), dolayısıyla geri beslemesiz ΔT₀ ≈ 0,98 K.<br><br>λ = 0,81 K/(W/m²) ile ΔT = λΔF = 3,004 K; Radyatif zorlama sekmesinin varsayılan Denge yanıtı kartı +3,004 K gösterir. Bu model çerçevesinde λ/λ<sub>P</sub> = 3,05 kazancı, 1/(1 − f) ile f ≈ 0,67'lik toplam bir geri beslemeye karşılık gelir.<br><br>1.361 × 0,706 / 4 ≈ 240,2 W/m². Bu akıya karşılık gelen etkin sıcaklık 255,12 K. Derişimi iki katına çıkarmak modelde 3,708 W/m² ek zorlama getiriyor. Bunun sonucunda yalnız Planck yanıtıyla yaklaşık 0,98 K, seçilen duyarlılıkla yaklaşık 3 K ısınma buluyorsun. Aynı zorlama iki durumda farklı bir denge sıcaklığına götürüyor."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İlk değişim kendini nasıl büyütür?",
      "body": "Buz eridikçe altından daha koyu bir yüzey çıkar. Daha az ışık yansır. Daha çok enerji soğurulunca biraz daha buz erir. Bu bir <strong>pozitif geri besleme</strong> örneği. Ters yönde çalışan süreç de var. Isınan gezegen daha çok kızılötesi ışınım yayarak enerji kaybını artırır. Hangi sıcaklıkta duracağını bu etkilerin toplamı belirler.",
      "formula": "ΔT = λ<sub>P</sub>ΔF/(1 − f)",
      "formulaNote": "λ<sub>P</sub> = 1/(4εσT₀³) Planck yanıtıdır. f = 0,5 kazancı 2 yapar, f = 0,75 ise 4.",
      "more": "Geçici yanıt, kazanç ve iki denge",
      "further": [
        "Okyanus ısıyı iki hızda alır. İki kutulu modelde yüzey birkaç yılda yanıtın bir kısmına ulaşır; kalanı derin okyanus ısındıkça yüzyıllarca süren yavaş bir kipte gelir. Zaman sabitleri 2×2 sistemin özdeğerleridir. <strong>Geri besleme</strong> ise ısınmanın kendisinin ek zorlama üretmesidir: her tur bir öncekinin f katını eklerse toplam 1 + f + f² + … = 1/(1 − f) olur; f'nin 1'e yaklaşması kazancı hızla büyütür. Sıcaklıkla değişen bir albedo ise denge eğrisini kıvırabilir: aynı güneş akısında buzlu ve sıcak iki kararlı durum, aralarında kararsız bir denge ve geçmişe bağlı bir <strong>histerezis</strong> döngüsü ortaya çıkar. Buradaki f ve albedo eğrisi öğretim parametreleridir; tam modeller geri beslemeleri W m⁻² K⁻¹ biriminde tek tek hesaplar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk iki deneyde bir gezegenin hangi sıcaklığa, ne kadar sürede varacağını ayrı ayrı araştır. Sonra derişimin ve buz örtüsünün değiştiği iki durumda dengeye yeniden nasıl ulaşıldığını incele.",
    "experiments": [
      {
        "title": "Daha derin su, daha sıcak gezegen mi?",
        "predict": "Aynı başlangıç sıcaklığında su derinliğini 50 metreden 100 metreye çıkarırsan denge sıcaklığı mı değişir, bu sıcaklığa yaklaşma süresi mi? Hangi büyüklüğün iki katına çıkmasını beklersin?",
        "do": "Enerji dengesi bölümünde Dünya için Sonuna atla düğmesini kullan. Denge sıcaklığını ve τ ile gösterilen süreyi yaz. Eşdeğer su derinliğini 100 m yapıp aynı ölçümleri tekrarla.",
        "observe": "50 m için süre yaklaşık 1,76 yıl. 100 m için 3,52 yıl. İkisinde de denge sıcaklığı 255,12 K. Bu, atmosferin geri ışınımını ayrıca hesaba katmayan ilk modelin sonucudur.",
        "explain": "τ, dengeye yakınken sıcaklık farkının başlangıç değerinin yaklaşık %37’sine düşmesi için geçen süredir. Derinlik artınca aynı ısınma için daha fazla enerji gerekir. Dengeyi belirleyen giriş ve çıkış yasaları ise değişmedi.",
        "id": "deney-isi-sigasi-yolu-degistirir-dengeyi-degil"
      },
      {
        "title": "Bir katman daha ekleyince",
        "predict": "Yüzeyden çıkan kızılötesi ışınımı tümüyle soğuran bir katman daha eklersen, yüzey sıcaklığı artarken uzaya giden toplam akı da artmak zorunda mı?",
        "do": "Katmanlı atmosferde tam soğurmayı seç. Bir ve iki katmanın yüzey sıcaklıklarıyla üst sınırdan uzaya çıkan akılarını karşılaştır. Ardından Tek katmanı 288 K’e uydur düğmesine bas.",
        "observe": "Bir katmanda yaklaşık 303,4 K, iki katmanda 335,8 K okuyorsun. Dışarıya çıkan akı ikisinde de yaklaşık 240 W/m². Son düğmeyle soğurma %77’ye iniyor, tek katmanlı modelde yüzey yaklaşık 288,1 K oluyor.",
        "explain": "Ek katman yüzeye dönen akıyı artırıyor. En üstten uzaya giden toplamı ise yine soğurulan güneş ışığı belirliyor. Basit modelde bir ayarla Dünya’nın ortalama sıcaklığına yaklaşmak, gerçek atmosferdeki taşınımı ve bulutları açıkladığımız anlamına gelmez.",
        "id": "deney-bir-katman-iki-katman-uydurma"
      },
      {
        "title": "Aynı derişime iki farklı yoldan",
        "predict": "İki modelde de karbondioksit derişimi 278’den 556 ppm’e çıkıyor. Birinde artış ilk gün, diğerinde yaklaşık 70 yıl boyunca oluyor. 70. yılda yüzey sıcaklıklarının eşit olmasını bekler misin?",
        "do": "Radyatif zorlama ve duyarlılık bölümünde Ani senaryosunda Sonuna atla düğmesine bas. 70. yıldaki yüzey değişimini kaydet. Rampa senaryosunda aynı ölçümü yap.",
        "observe": "Ani artışta 70. yıldaki ısınma yaklaşık 2,18 °C. Kademeli artışta 1,93 °C. Bu ayarlarda son derişim sabit kaldığında iki koşunun da yaklaşacağı denge artışı yaklaşık 3 °C.",
        "explain": "Birden artışta yeni zorlama en baştan etkilidir. Kademeli artışta ilk yıllardaki zorlama daha düşüktür. Derin okyanusun enerji alması uzun sürer. Aynı son derişim, geçmişte aynı miktarda enerji biriktiğini göstermez.",
        "id": "deney-logaritma-ve-iki-zaman-olcegi"
      },
      {
        "title": "Başlangıcın izi silinir mi?",
        "predict": "Güneş ışığı iki gezegende eşit. Başlangıçta biri 230 K, öteki 270 K. Buz örtüsü yüzey sıcaklığına göre değişebiliyorsa iki gezegenin aynı sıcaklıkta dengeye gelmesi gerekir mi?",
        "do": "Geri beslemeler bölümünde önce 230 K, sonra 270 K ile Bu S’de koştur düğmesini kullan. Son sıcaklıklara ve albedolara birlikte bak.",
        "observe": "Soğuk başlangıçta model yaklaşık 247,8 K’de kalıyor. Albedo 0,615. Daha sıcak başlangıçta ise yaklaşık 289,8 K ve 0,28 bulunuyor. Aradaki 261,2 K dengesi küçük sapmalarla bozuluyor.",
        "explain": "Buzlu yüzey daha çok ışık yansıtıyor ve soğuk kalıyor. Koyu yüzey daha çok enerji soğuruyor. İki koşuda gelen güneş ışığı aynı olsa da soğurulan paylar farklı. Bu iki kararlı denge, modelde seçilen buz kuralının bir sonucu.",
        "id": "deney-iki-iklim-tek-gunes"
      }
    ]
  },
  "wow": [
    {
      "title": "Venüs neden uzaktan daha soğuk görünebilir?",
      "body": "Venüs’e Dünya’nın aldığının neredeyse iki katı güneş ışığı düşer. Fakat Venüs bu ışığın yaklaşık %77’sini yansıtır. Uzaya yayılan güçten hesapladığın etkin sıcaklık yalnızca 226,6 K çıkar. Dünya için aynı yöntemle 255 K bulursun. Yüzeylere geçtiğinde sıralama tersine döner. Venüs’ün ortalama yüzey sıcaklığı yaklaşık 737 K. Yoğun atmosferini anlamak için tek katmanlı çizimden daha ayrıntılı bir modele ihtiyaç var."
    },
    {
      "title": "Bir kadın, bir cam tüp, 1856",
      "body": "Eunice Newton Foote, güneşe bıraktığı tüplerden karbondioksitlisinin en çok ısındığını Tyndall'ın ölçümlerinden üç yıl önce yazdı; düzeneği kızılötesini ayırmadığı için bu, sera etkisinin doğrudan ölçümü değil, öncü bir gözlemdi. Çalışmasını Ağustos 1856'da Amerikan Bilimi İlerletme Derneği'nin toplantısında kendisi değil, Joseph Henry okudu; makale aynı yıl American Journal of Science and Arts'ta çıktı."
    },
    {
      "title": "315,71'den 426,07'ye",
      "body": "NOAA'nın Mauna Loa kaydında Mart 1958'in aylık ortalaması 315,71 ppm, Eylül 2026'nınki 426,07 ppm'dir (12 Kasım 2026'da okundu; son yılın verisi ön değerdir). Mevsimlik salınım ayıklanınca aynı iki ay 314,44 ve 429,55 ppm olur. NOAA'nın küresel aylık ortalaması Temmuz 2026 için 426,10 ppm; sayfanın 3. sekmesinde sanayi öncesi başlangıç olarak kullanılan 1750 değeri 278 ppm'dir."
    }
  ],
  "worked": {
    "title": "Uydu 180 görürken yüzey 360 yayabilir mi?",
    "prompt": "Bir gezegenin yüzeyi Güneş’ten 180 W/m² soğuruyor. Tek hava katmanı, yüzeyin yaydığı kızılötesi ışınımın tamamını soğuruyor. Başka bir enerji aktarımı yok. Denge kurulduğunda yüzey ne kadar güç yayıyor?",
    "steps": [
      "Dışarıdan başla. Gezegen enerji biriktirmiyorsa Güneş’ten soğurduğu 180 W/m² kadar gücü uzaya geri yayması gerekir.",
      "Yüzeyden gelen ışınımın tamamını katman soğuruyor. Dolayısıyla uzaya giden 180 W/m²’nin tamamını katman yayıyor.",
      "Katmanın iki yüzü de eşit güç yayıyor. Yukarıya 180 W/m² gönderdiğine göre aşağıya da 180 W/m² yolluyor.",
      "Yüzeye gelenleri topla. Güneş’ten 180, katmandan 180 geliyor. Dengedeki yüzey toplam 360 W/m² yaymalı. Katman da aldığı bu 360’ı ikiye bölüp yayıyor."
    ],
    "result": "İki ölçüm birbiriyle tutarlı. 360 W/m² gezegenin içindeki bir akış. Bunun yalnızca 180 W/m²’si uzaya çıkıyor. Yüzey ile katman arasında dolaşan enerjiyi dışarıdan gelen yeni bir kaynak gibi saymadık."
  },
  "misconceptions": [
    {
      "myth": "Sera gazları enerji yaratır ya da gelen güneş ışığını artırır.",
      "truth": "Katmanlı atmosfer sekmesinde Uzaya giden akı kartı her N ve ε için soğurulan güneş akısına, 240,2 W/m²'ye eşittir. Değişen, yüzeye inen kızılötesidir: aynı enerji yüzey ile katman arasında daha çok gidip gelir ve yüzey bütçesini daha yüksek bir sıcaklıkta kapatır."
    },
    {
      "myth": "CO₂'nin soğurma bandı zaten doymuş; daha fazla CO₂ hiçbir şey değiştirmez.",
      "truth": "Bant merkezi opaktır, ama kanatlar opak değildir; eklenen gaz kanatları kapatır. Bu yüzden zorlama derişimle doğrusal değil logaritmik büyür ve her ikiye katlama aynı yaklaşık 3,7 W/m²'yi ekler. Sayfanın bant tablosu, merkezin henüz doymadığı çok düşük derişimlerde kuralın nasıl bozulduğunu da gösterir."
    },
    {
      "myth": "Zorlama sabitlenince sıcaklık da hemen yeni değerine oturur.",
      "truth": "İki kutulu modelde ani ikiye katlamadan 70 yıl sonra yüzey, denge yanıtının yalnız 72,5 %’sine ulaşmıştır; bu modelde yavaş kipin zaman sabiti 226 yıldır. Geçici yanıt ile denge yanıtı farklı büyüklüklerdir."
    },
    {
      "myth": "Güneş akısı aynıysa gezegenin sıcaklığı da tek bir değerdir.",
      "truth": "Sıcaklıkla değişen albedo birden çok dengeye izin verebilir. Geri beslemeler sekmesinde S/S₀ = 1'de 230 K'den başlayan koşu 247,80 K'e, 270 K'den başlayan 289,79 K'e varır: hangi dengede olduğun geçmişe bağlıdır."
    }
  ],
  "glossary": [
    {
      "term": "Bond albedosu (α)",
      "definition": "Gezegene gelen güneş enerjisinin bütün dalga boyları ve yönler üzerinden geri yansıyan payı."
    },
    {
      "term": "Etkin sıcaklık (T<sub>e</sub>)",
      "definition": "Soğurulan güneş akısını tek başına σT⁴ ile yayarak dengeleyecek kara cismin sıcaklığı; Dünya için yaklaşık 255 K."
    },
    {
      "term": "Gri atmosfer",
      "definition": "Kızılötesi soğurganlığı dalga boyundan bağımsız tek bir ε sayısıyla temsil edilen ve güneş ışığına saydam sayılan model atmosfer."
    },
    {
      "term": "Radyatif zorlama (ΔF)",
      "definition": "Bir değişikliğin, sıcaklık yanıt vermeden önce gezegenin enerji bütçesine eklediği net akı; W/m² ile ölçülür."
    },
    {
      "term": "Denge iklim duyarlılığı (ECS)",
      "definition": "CO₂'nin ikiye katlanmasından sonra iklim yeniden dengeye vardığında küresel ortalama yüzey sıcaklığının toplam değişimi."
    },
    {
      "term": "Geçici iklim yanıtı (TCR)",
      "definition": "CO₂ yılda %1 artarken ikiye katlandığı zaman çevresindeki 20 yıllık ortalamada görülen sıcaklık artışı; okyanus henüz dengeye varmamıştır."
    },
    {
      "term": "Geri besleme oranı (f)",
      "definition": "Isınmanın her turda kendi Planck yanıtının f katı kadar ek ısınma üretmesi; toplam kazanç 1/(1 − f)."
    },
    {
      "term": "Histerezis",
      "definition": "Sistemin durumunun yalnız bugünkü parametreye değil geçmişine de bağlı olması; ileri ve geri taramada sıçramaların farklı yerlerde olması."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın her sekmesi bir lisans dersinin ilk sayfasıdır. Sıfır boyutlu denge ve gevşeme, <strong>Diferansiyel Denklemler</strong> dersinin özerk denklemleri ve doğrusallaştırmasıdır; iki kutulu model 2×2 doğrusal bir sistemdir ve zaman sabitleri özdeğerlerdir; buz–albedo dengeleri ise <strong>dallanma kuramının</strong> eyer-düğüm kıvrımlarıdır. Gri katmanlar, <strong>Atmosfer Fiziği</strong> ve <strong>Işınım Aktarımı</strong> derslerinde dalga boyuna bağlı soğurma katsayısıyla yazılan Schwarzschild denklemine dönüşür; orada yayım yüksekliği her dalga boyu için ayrıdır.",
      "Tam iklim modelleri (GCM) bu yalınlıktan çok uzaktır: dönen bir küre üzerinde akışkanlar dinamiği denklemlerini atmosfer ve okyanus için ızgaralarda çözer, ızgaradan küçük bulut ve konveksiyon süreçlerini parametrelerle temsil eder ve sonuçları çok sayıda koşudan oluşan topluluklarla değerlendirir. <strong>Termodinamik</strong>, <strong>Jeofizik Akışkanlar Dinamiği</strong> ve <strong>Sayısal Yöntemler</strong> bu yolun temel taşlarıdır. Oyuncak modellerin değeri, büyük modellerin içinde neye bakılacağını öğretmeleridir."
    ],
    "topics": [
      "Işınım aktarımı",
      "Stefan–Boltzmann yasası",
      "Doğrusallaştırma ve kararlılık",
      "Özdeğerler ve zaman ölçekleri",
      "Dallanma ve histerezis",
      "Jeofizik akışkanlar dinamiği",
      "Genel dolaşım modelleri"
    ]
  },
  "quiz": [
    {
      "question": "Katman 200 W/m² soğuruyor. Bu modelde aşağıya ne kadar güç yayması gerekir?",
      "options": [
        "0 W/m²",
        "100 W/m²",
        "200 W/m²"
      ],
      "answer": 1,
      "explanation": "Katman dengede aldığını iki yöne eşit paylaştırır. 100 W/m² yukarı, 100 W/m² aşağı gider."
    },
    {
      "question": "Bir gezegen metrekare başına Güneş’ten 220 W soğuruyor ve uzaya 208 W yayıyor. Bir saniye sonra gezegenin enerjisi nasıl değişir?",
      "options": [
        "Aynı kalır.",
        "Metrekare başına 12 joule azalır.",
        "Metrekare başına 12 joule artar."
      ],
      "answer": 2,
      "explanation": "220 − 208 = 12 W/m² içeri yönlü net akıdır. Bir watt, saniyede bir joule demektir. Yüzey ve atmosfer arasındaki iç akılar bu toplamda birbirini götürür."
    },
    {
      "question": "Isınmayla birlikte kar örtüsü çekildi. Aşağıdaki gözlemlerden hangisi ilk ısınmayı güçlendiren bir sürece işaret eder?",
      "options": [
        "Yansıyan pay azaldı ve zemin daha çok güneş ışığı soğurdu.",
        "Yüzey daha çok kızılötesi ışınım yaydı ve uzaya enerji kaybı arttı.",
        "Yansıyan pay arttı ve zemin soğudu."
      ],
      "answer": 0,
      "explanation": "Daha koyu yüzey daha fazla enerji alır. Bu da kar örtüsünün daha hızlı çekilmesini sağlayabilir. İlk değişimin aynı yönde büyümesi pozitif geri beslemedir."
    }
  ],
  "next": [
    {
      "href": "kara-cisim-isimasi.html",
      "title": "Kara Cisim Işıması: Planck, Wien ve Stefan–Boltzmann",
      "why": "σT⁴ yasasının kaynağı Planck eğrisi; Gezegen sıcaklığı sekmesinde aynı enerji dengesini uzaklık ve albedoyla kur."
    },
    {
      "href": "atmosfer-ve-hava.html",
      "title": "Atmosfer ve Hava: Basınç, Bulut Tabanı, Kararlılık ve Coriolis",
      "why": "Sıcaklığın yükseklikle neden düştüğü: kuru ve nemli adyabatik oran ve kararlılık; buradaki Γ'nın fiziksel arka planı."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Doğrusal sistemlerin özdeğerleri ve doğrusal olmayan sistemlerde denge kararlılığı: iki kutu ve buz–albedo dengelerinin matematiği."
    },
    {
      "href": "okyanus-ve-gelgitler.html",
      "title": "Okyanus ve Gelgitler: Gelgit Kuvveti, Deniz Suyu ve Dalgalar",
      "why": "Tuzluluk ve sıcaklığın deniz suyu yoğunluğunu nasıl belirlediği; okyanusun neden yüzey ve derin diye katmanlaştığını orada gör."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · History of climate change science",
      "url": "https://en.wikipedia.org/wiki/History_of_climate_change_science",
      "note": "Fourier 1824, Foote 1856 (Joseph Henry'nin sunumu), Tyndall 1859, Arrhenius 1896 (5–6 °C), Callendar 1938, Manabe–Wetherald 1967, Budyko ve Sellers 1969 (İngilizce)."
    },
    {
      "title": "NOAA GML · Trends in Atmospheric Carbon Dioxide (Mauna Loa)",
      "url": "https://gml.noaa.gov/ccgg/trends/",
      "note": "Keeling'in Mart 1958'de başlattığı kayıt; aylık ortalamalar, Eylül 2026: 426,07 ppm (12 Kasım 2026'da okundu; İngilizce)."
    },
    {
      "title": "Wikipedia · Syukuro Manabe",
      "url": "https://en.wikipedia.org/wiki/Syukuro_Manabe",
      "note": "Tek sütunlu ışınım–konveksiyon modeli, stratosferin soğuması; 2021 Nobel Fizik Ödülü'nün paylaşımı (İngilizce)."
    },
    {
      "title": "Wikipedia · Radiative forcing",
      "url": "https://en.wikipedia.org/wiki/Radiative_forcing",
      "note": "ΔF = 5,35 ln(C/C₀) (Myhre vd. 1998), ikiye katlamada 3,71 W/m², 1750 için 278 ppm (İngilizce)."
    },
    {
      "title": "Wikipedia · Climate sensitivity",
      "url": "https://en.wikipedia.org/wiki/Climate_sensitivity",
      "note": "IPCC AR6 (2021): ECS için en iyi tahmin 3 °C, yüksek güvenle 2,5–4 °C aralığında; TCR tanımı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Uzaya aynı gücü yayan iki gezegenden biri nasıl daha sıcak olabilir?",
    "intro": "İki gezegen aynı miktarda güneş ışığı soğuruyor. Bir uydu ikisinden de aynı güçte kızılötesi ışınım alıyor. Yere inip termometreye bakınca farklı değerler okuyorsun. Uydunun göremediği enerji akışını bul.",
    "lens": "Önce atmosferin üst sınırını, sonra zemini izle. Her sınırda içeri giren ve dışarı çıkan okların üzerindeki sayıları ayrı ayrı topla.",
    "practice": "Işınımın izlediği yolları ayır",
    "takeaway": "Uyduya ulaşan ışınımın bir kısmı yüzeyden, bir kısmı da atmosferden gelir. Aynı dış denge farklı yüzey sıcaklıklarıyla mümkündür. Yeni bir iklim grafiğine baktığında hangi sınırın izlendiğini ve sistemin dengeye varıp varmadığını sor."
  }
};
