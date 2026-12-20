window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["fourier-ses"] = {
  "slug": "fourier-ses",
  "predict": "Temel okun ilk tepesinde toplam onun üstünde mi, altında mı kalacak? Hangi okun yönüne baktın?",
  "transfer": {
    "prompt": "Aynı iki frekansla iki kayıt hazırladın. Frekansların genlikleri eşit kaldığı hâlde tepeler farklı görünüyor. Nasıl sınarsın?",
    "answer": "Kayıtların başlangıcını aynı bileşene göre hizalar, öteki bileşenin tepesinin ne kadar kaydığını ölçerim. Göreli faz değişirse iki katkının aynı andaki toplamı değişir."
  },
  "title": "Fourier: Bir Sesin İçindeki Sayılar",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Üçüncü harmoniğin fazını ve genliğini seçip çeyrek dönemdeki değişimi ölçüyor.",
  "moments": {
    "1 + 3 + 5": {
      "at": 250,
      "question": "Bu anda hangi ok toplamı aşağı çekiyor? Üçüncü ve beşinci harmoniklerin katkısını kendi sözlerinle anlatır mısın?",
      "description": "Çeyrek turda okların düşey katkıları 1, −1/3 ve 1/5."
    },
    "Yalnız temel ses": {
      "at": 250,
      "question": "Ok sabit hızla dönerken çizilen eğri tepede neden yataylaşıyor?",
      "description": "Çeyrek turda tek ok en yukarıda. Düşey katkısı 1."
    }
  },
  "hook": "Bir ses eklemek tepeyi küçültebilir mi? Aynı anda üç tel titreşiyor. Birinci tel tam yukarıdayken üçüncü harmonik aşağı bakıyor. Tek bir çizgi bu zıt hareketleri nasıl taşır?",
  "bigIdea": "Fourier çözümlemesi, karmaşık bir sesin içinde farklı frekanslardaki titreşimlerin paylarını bulur. Ters yönde çalışıp bileşenleri topladığında, hangi anda birbirlerini güçlendireceklerini başlangıç fazları belirler.",
  "story": [
    "Joseph Fourier'in başlangıç sorusu ses değildi: bir cisimde sıcaklık nasıl yayılır? Isı üzerine çalışmasını 1807'de Paris'teki bilim kurumuna sundu; <em>Théorie analytique de la chaleur</em> 1822'de yayımlandı. Sıcaklık dağılımlarını trigonometrik bileşenlerle ele alan yaklaşımı, Lagrange ve Laplace gibi matematikçilerin itirazlarıyla karşılaştı. Bir yöntemin etkileyici sonuç vermesi ile hangi koşullarda geçerli olduğunun açıklanması aynı iş değildi.",
    "Burada o büyük fikrin küçük ve tamamen hesaplanabilir bir parçası var: beş sinüsü topluyorsun. 200 Hz bileşenin yanına 400 Hz bileşen eklenince dalga değişiyor. İkinci bileşeni zaman içinde kaydırdığında dalganın tepeleri yeniden düzenleniyor; fakat tam bir referans periyot boyunca ortalama karesi değişmiyor. Şekil, genlik ve ortalama kare birbirinden ayrılmaya başlıyor.",
    "Bilgisayarın elindeki veri ise sürekli bir çizgi değil, sonlu bir sayı dizisi. 8.000 örnek/s hızında alınan 128 sayı yalnız 16 ms'lik bir analiz penceresi oluşturur. Bu dizinin DFT'sindeki kutular 62,5 Hz aralıklıdır. 1.025 Hz bu kutulardan hiçbirine denk gelmez. Ekrandaki 1.000 Hz, bu deneyde en büyük kutunun yeridir; kaynağın frekansını değiştiren bir işlem değildir."
  ],
  "core": [
    {
      "heading": "Bir saniye yerine tek bir an",
      "body": "Bir ipi iki kişi dalgalandırıyor. Biri ipin belli bir noktasını üç santimetre yukarı, öteki iki santimetre aşağı taşıyacak iki küçük dalga gönderdi. O noktada aynı anda buluşurlarsa ip yalnız bir santimetre yükselir. Ses dalgalarında da işaretli katkıları aynı an için toplarsın.",
      "formula": "x(t) = [Σ<sub>k=1…5</sub> aₖ sin(2πkf₀t + φₖ)] / A; A = Σaₖ",
      "formulaNote": "t saniye, f₀ hertz, φ radyan; x ve a boyutsuzdur. A = 0 için sayfa x = 0 tanımlar. 1/f₀ bir referans periyottur; yalnız ikinci harmonik varsa en küçük periyot 1/(2f₀) olur.",
      "more": "Harmonik, genlik ve faz",
      "further": [
        "Birinci ok bir tur atarken üçüncü üç, beşinci beş tur atar. Bunlara <strong>harmonik</strong> deriz. Her biri temel frekansın tam sayı katında salınır. Animasyonda ok boyları 1, 1/3 ve 1/5. Uç uca eklenen okların düşey bileşenleri kendi işaretleriyle toplanır. Atölyede ise katsayıları sen seçersin. Orada sonuç ayrıca katsayıların toplamına bölünür. Böylece normalleştirilmiş dalga −1 ile 1 arasında kalır. Şekilleri karşılaştırırken ölçek farkını aklında tut. İkinci harmoniğin fazını değiştirerek bileşenlerin aynı anda hangi yönlere baktığını da değiştirebilirsin."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Dalga biçimi değişirken RMS sabit kalabilir",
      "body": "RMS, karelerin ortalamasının kareköküdür. Farklı tam sayı harmoniklerinin çarpımları bir referans periyotta ortalama sıfır verir: buna <strong>ortogonallik</strong> denir. Her sinüsün karesinin ortalaması 1/2 olduğundan kareli toplamda çapraz terimler kaybolur. Bu yüzden burada fazlar RMS'yi değiştirmez. A = 1,5 ve katsayılar 1; 0,5 olduğunda sonuç √(5/18) ≈ 0,527046'dır.",
      "formula": "x<sub>RMS</sub>² = (1/T₀)∫₀<sup>T₀</sup> x(t)² dt = Σaₖ² / (2A²)",
      "formulaNote": "T₀ = 1/f₀; A > 0 içindir. Rastgele uzunluktaki kısa kayıtta aynı faz bağımsızlığı gerekmez. Boyutsuz ortalama kare doğrudan joule veya watt değildir; fiziksel güce çevirmek için ayrıca bir model gerekir."
    },
    {
      "heading": "Örnekler kaynak frekansını tek başına belirlemez",
      "body": "Örnekleme zamanları tₙ = n/fₛ ise, frekansa fₛ'nin bir tam katını eklemek her örneğin fazını 2π'nin tam katı kadar değiştirir. Böylece farklı sürekli sinyaller aynı örnekleri üretebilir. İdeal bant sınırlı bir sinyalin yeniden kurulmasında en yüksek bileşen fₛ/2'nin altında olmalıdır; sonlu kaydı çizmek, bu sonsuz örnek dizisine ilişkin teoremi tek başına gerçekleştirmez.",
      "formula": "sin[2π(f + mfₛ)n/fₛ + φ] = sin(2πfn/fₛ + φ), m ∈ ℤ",
      "formulaNote": "fₛ, saniyedeki örnek sayısıdır; örnek sayısı N ile aynı nicelik değildir. fₛ/2 Nyquist frekansıdır. Tam bu sınırda sıfır fazlı sinüsün örnekleri sıfır olabilir: eşitlik güvenli bir genel yeniden kurma koşulu değildir."
    },
    {
      "heading": "DFT, sonlu bir dizinin koordinatlarıdır",
      "body": "DFT her frekans kutusu için ağırlıklı örnekleri dönen karmaşık sayılarla toplar. DC ile Nyquist arasında tam bir iç kutuya denk gelen birim sinüs, dikdörtgen pencereyle o pozitif kutuda genlik 1 verir. Sayfanın tek taraflı gösteriminde eşlenik negatif frekans payı iç kutulara katılır; DC ve Nyquist kutuları ikiyle çarpılmaz. İdeal sekme bu toplamı doğrudan hesaplar; FFT ise aynı dönüşümü daha az işlemle hesaplayan algoritma ailesidir.",
      "formula": "Xₖ = Σ<sub>n=0…N−1</sub> wₙxₙe<sup>−2πikn/N</sup>; fₖ = kfₛ/N; Δf = fₛ/N = 1/T",
      "formulaNote": "T = N/fₛ saniyedir; ilk ve son örnek arasındaki süre (N−1)/fₛ'dir. İç kutu genliği 2|Xₖ|/Σwₙ olarak gösterilir. Δf kutu aralığıdır; her yöntemin zorunlu frekans hatası veya iki tonu ayırmanın tek ölçütü değildir."
    },
    {
      "heading": "Pencere ölçümün bir parçasıdır",
      "body": "Dikdörtgen pencere bütün örneklere eşit ağırlık verir. Periyodik Hann, uçlardaki ağırlıkları küçültür. Kutu dışındaki bir sinüsün uzaktaki yan lobları azalırken ana tepe genişler. Σwₙ ile normalizasyon, pencerenin genlik ölçeğini düzeltir; kutu dışındaki her sinüsün en yüksek çubuğunu tam 1 yapmaz. Canlı sekme ise tarayıcının Blackman penceresini kullanan ayrı bir analizördür.",
      "formula": "wₙ = ½ − ½cos(2πn/N); n = 0,…,N−1",
      "formulaNote": "Bu periyodik Hann tanımıdır. İdeal sekmedeki genlik ile canlı analizördeki dB farklı ölçeklerdir. Canlı dB, pencere sonrası dijital Fourier büyüklüğüne dayanır; kalibre edilmiş ses basınç düzeyi dB SPL değildir."
    }
  ],
  "lab": {
    "intro": "Karışımda fazı, örneklemede kayıt hızını tek tek değiştir. Ses yalnız sen başlatınca açılır. Esc tuşuyla durdurabilirsin.",
    "experiments": [
      {
        "title": "Görüntü ve etkin değer",
        "predict": "İkinci harmoniğin fazını çevirince etkin değer de değişir mi?",
        "do": "Karışımı sıfırla. İkinci harmoniğin fazını 90° ve 180° yapıp dalga çizgisiyle RMS değerini karşılaştır.",
        "observe": "Başlangıçta Σa = 1,5 ve referans periyot 5 ms; ölçülen/kuramsal RMS 0,527046 / 0,527046. İki fazda da bu değer kalır. a₂ = 0 olunca RMS 0,707107'ye çıkar; bütün katsayılar 0 olduğunda RMS ve dalga 0 olur. Bu son durumda Karışımı dinlet sessizlik bildirir.",
        "explain": "Bir tam dönemde farklı harmoniklerin çarpımının ortalaması sıfırdır. Bu yüzden faz değişse bile karelerin ortalaması aynı kalır. İkinci bileşeni kapatınca payda 1,5’ten 1’e iner. İlk sinüsün genliği de 2/3’ten 1’e çıktığı için RMS artar.",
        "id": "deney-fazi-degistir-ortalama-kareyi-izle"
      },
      {
        "title": "Kaynak ve kayıt",
        "predict": "Aynı 3.000 Hz sesi iki hızda kaydedince tepe nerede çıkar?",
        "do": "<a href=\"#fourier-atolyesi\">İki kayıt için tahminini kaydet.</a> Hızlı ve yavaş kayıtların tepe frekansını karşılaştır.",
        "observe": "128 örnekle hızlı kayıt 16 ms sürer. En büyük kutu 3.000 Hz’dedir. Yavaş kayıt 32 ms sürer ve en büyük kutu 1.000 Hz’e kayar. Kaynağı 2.000 Hz’e ve ardından sıfıra ayarladığında örnekler sayısal hassasiyet içinde sıfır olur, belirgin tepe kalmaz.",
        "explain": "3.000/4.000 örnekleri, 1.000/4.000 sıfır fazlı sinüsünün negatifidir: aynı genlik spektrumu, ters işaret. 2.000/4.000 durumunda sin(πn) = 0 olur. Bu sonuç 'yüksek ses yok' değil, seçilen fazdaki örneklerin bilgi taşımadığı anlamına gelir. Bu sekme fiziksel ses üretmez.",
        "id": "deney-ayni-sesin-iki-kaydinda-tepe-nerede"
      },
      {
        "title": "İki kutu arasındaki ses",
        "predict": "Pencere değişince en yüksek kutunun genliği sabit mi kalır?",
        "do": "1.025 Hz hazır örneğini aç. Dikdörtgen ve Hann pencerelerini karşılaştır. Sonra örnek sayısını 256 yap.",
        "observe": "N = 128'de iki pencerenin tepe kutusu da 1.000 Hz'dir. Genlik Dikdörtgen'de yaklaşık 0,758335, Hann'da 0,900977 olur. N = 256'da süre 32 ms, kutu aralığı 31,25 Hz; tepe 1.031,25 Hz'e taşınır. Bu kez genlikler sırasıyla 0,933996 ve 0,974468'dir.",
        "explain": "Hann kutuların yerini değiştirmez; sinyalin ağırlıklarını değiştirir. Daha uzun kayıt kutu aralığını daraltır. Buradaki tepe hâlâ kaynağın tam frekansı değildir; hatta en yüksek çubuğun genliği tek başına sinüsün genliğini vermez. Her sonucu pencere ve N bilgisiyle kaydet.",
        "id": "deney-pencere-mi-daha-uzun-kayit-mi"
      },
      {
        "title": "Kutu aralığının bedeli",
        "predict": "Aynı örnekleme hızında dört kat fazla örnek toplamak ne kadar sürer?",
        "do": "Canlı analizde osilatörü seç. FFT boyunu 2048 ve 8192 yap. Süreyi ve kutu aralığını karşılaştır.",
        "observe": "Aynı örnekleme hızında 8192'nin kutu aralığı 2048'in dörtte biri, analiz süresi dört katıdır. Örneğin fₛ = 44.100 Hz okunuyorsa aralık 21,533 Hz'den 5,383 Hz'e; süre 46,44 ms'den 185,76 ms'ye gider. 2048 için 440 Hz'e en yakın kutu 430,664 Hz'dir; 48.000 Hz ortamında ise 445,313 Hz olur. Kendi tepe ve dB okumanı kaydet; bunlar bütün cihazlarda sabit sonuçlar değildir.",
        "explain": "Canlı analizör gerçek ses zincirinden veri alır ve Blackman penceresi kullanır. Dijital dB, ideal sekmenin genlik 1 ölçeğiyle doğrudan karşılaştırılmaz. Mikrofon seçersen ortam, mikrofon ve tarayıcı işlemesi de sonuca katılır; bu düzenek dB SPL ölçeri değildir. Daha uzun pencere aynı zamanda daha uzun bir zaman aralığını tek spektrumda birleştirir.",
        "id": "deney-canli-analizor-ayni-olcegi-kullaniyor-mu"
      }
    ]
  },
  "wow": [
    {
      "title": "Kayıt uzar, tepe önce küçülür",
      "body": "Bu sayfanın 1.025 Hz / 8.000 Hz Dikdörtgen deneyinde N = 64'ün tepe genliği yaklaşık 0,923948; N = 128'inki 0,758335; N = 256'nınki 0,933996'dır. Daha uzun kayıt, en yüksek kutunun genliğini her adımda 1'e yaklaştırmaz. Frekansın yeni kutu dizisine nerede düştüğü de önemlidir."
    },
    {
      "title": "Aynı ses için 65 sayı, 129 sayı",
      "body": "İdeal sekmede N = 128 için 0'dan Nyquist'e kadar 65 genlik kutusu, N = 256 için 129 kutu bulunur. Gerçek değerli örneklerde negatif frekans katsayıları pozitiflerin eşleniğidir. Yalnız genlikleri tutmak ise fazları kaybeder; bu grafik tek başına özgün dalgayı yeniden kurmaya yetmez."
    },
    {
      "title": "200 yazarken 400 Hz'lik tek dalga",
      "body": "f₀ = 200 Hz'de yalnız a₂ = 1 bırak. Referans periyot kartı 5 ms kalır; oluşan tek sinüs 400 Hz'dir ve 2,5 ms'de tekrar eder. Genel olarak etkin harmonik indislerinin en büyük ortak böleni d ise, bu sonlu ve sıfır olmayan toplamın en küçük periyodu 1/(df₀)'dır."
    }
  ],
  "reasoning": [
    {
      "title": "Çeyrek turda hangi ok eksiltiyor?",
      "example": "Üç ok sağa bakarak başlıyor. Temel ok bir çeyrek tur döndüğünde üçüncü ok üç, beşinci ok beş çeyrek tur dönmüş oluyor.",
      "prompt": "Üçüncü ve beşinci okun düşey bileşenlerine hangi işaretleri verirsin? Toplamı temel sesin yüksekliğiyle karşılaştır.",
      "model": "Üç çeyrek tur aşağı, beş çeyrek tur yukarı demek. Dolayısıyla 1 − 1/3 + 1/5 = 13/15 ≈ 0,87. Tek okun yüksekliği aynı anda 1 olurdu. Bu tek ölçüm bütün eğrinin en yüksek noktasını belirlemez."
    }
  ],
  "worked": {
    "title": "Bir çeyrek dönemde üç ok",
    "prompt": "Temel sesin genliği 1. Üçüncü ve beşinci harmoniklerin genlikleri 1/3 ve 1/5. Hepsi sağa dönük başlarsa temel ses ilk tepeye vardığında toplam nedir?",
    "steps": [
      "Temel ok çeyrek turda yukarı, üç kat hızlı ok üç çeyrek turda aşağı bakar.",
      "Beş kat hızlı ok bir tam turu geride bırakıp yukarı gelir. Toplam 1 − 1/3 + 1/5 = 13/15."
    ],
    "result": "Bu anda yükseklik yaklaşık 0,87. Dalganın en yüksek noktasını bulmak için öteki anlara da bakmalısın."
  },
  "misconceptions": [
    {
      "myth": "Herhangi bir periyodik sinyal, sonlu sayıda sinüsün toplamıdır.",
      "truth": "Sayfadaki beşli toplam özel bir modeldir. Genel Fourier serileri sonsuz olabilir; yakınsamanın türü ve koşulları önemlidir. Uygun parçalı düzgün bir sinyalin sıçrama noktasında seri, iki tek taraflı sınırın ortalamasına yakınsar; keyfî bir noktaya atanmış değeri mutlaka vermez."
    },
    {
      "myth": "En yüksek çubuğun yeri tam kaynak frekansıdır.",
      "truth": "Bu sayfa en büyük DFT kutusunu seçer. 1.025 Hz örneğinde 1.000 veya 1.031,25 Hz okuyabilirsin. Çok bileşenli seste en yüksek bileşen, en düşük harmonik veya algılanan perde olmak zorunda da değildir."
    },
    {
      "myth": "Hann hem sızıntıyı yok eder hem de her ayrıntıyı daha iyi ayırır.",
      "truth": "Uzak yan loblar azalırken ana lob genişler. Pencere seçimi bir ödünleşimdir; kutu dışı genlik hatasını ve katlanmayı bütünüyle gidermez. Katlanmayı önlemek örnekleme öncesindeki bant ve hız seçimiyle ilgilidir."
    },
    {
      "myth": "Canlı −30 dB, odadaki sesin −30 dB SPL olduğunu söyler.",
      "truth": "Buradaki sayı dijital analizörün pencere uygulanmış Fourier büyüklüğüdür. Ses basıncına çevirmek için mikrofon ve zincirin fiziksel kalibrasyonu gerekir. Hoparlörün ses düzeyi, uzaklık ve ortam akustiği bu sayıda otomatik olarak hesaba katılmış değildir."
    }
  ],
  "glossary": [
    {
      "term": "Harmonik",
      "definition": "Bir referans frekansın pozitif tam sayı katındaki bileşen; k. harmonik kf₀ frekansındadır."
    },
    {
      "term": "Faz",
      "definition": "Sinüsoidin çevrim içindeki açısal konumu; radyan veya dereceyle belirtilir. Genlikle aynı şey değildir."
    },
    {
      "term": "RMS",
      "definition": "Karelerin ortalamasının karekökü. Burada normalize sinyalin boyutsuz etkin değeridir."
    },
    {
      "term": "Örnekleme hızı",
      "definition": "Bir saniyede alınan örnek sayısı fₛ. Örnekler arası zaman 1/fₛ saniyedir."
    },
    {
      "term": "Katlanma (aliasing)",
      "definition": "Farklı sürekli frekansların örnekleme sonrasında ayırt edilemeyen diziler üretmesi; seçilen temel bantta daha düşük frekans olarak görünme."
    },
    {
      "term": "DFT ve FFT",
      "definition": "DFT sonlu dizinin ayrık Fourier dönüşümüdür. FFT, bu dönüşümü verimli hesaplayan algoritmaların adıdır; farklı bir fiziksel dönüşüm değildir."
    },
    {
      "term": "Spektral sızıntı",
      "definition": "Sonlu pencere nedeniyle bir bileşenin etkisinin birden çok frekans kutusuna yayılması."
    },
    {
      "term": "Pencere",
      "definition": "Analiz öncesinde her örnekle çarpılan ağırlık dizisi. Dikdörtgen, Hann ve Blackman farklı tepe genişliği ve yan lob özellikleri verir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü: bir bazda ölçmek",
    "body": [
      "Lineer cebirde bir vektörün eksenler boyunca bileşenlerini bulursun. DFT'de vektör N örnektir; eksenlerin yerini karmaşık üstel diziler alır. k ≠ ℓ mod N için Σₙe<sup>2πi(k−ℓ)n/N</sup> = 0, geometrik toplam formülünden gelir. Bu ortogonallik ters dönüşümü ve <strong>Parseval eşitliğini</strong> verir: normalize edilmemiş DFT için Σₙ|xₙ|² = (1/N)Σₖ|Xₖ|². Sağdaki toplam bütün N karmaşık kutu üzerindedir; sayfanın tek taraflı normalize genliklerini doğrudan aynı formüle yerleştiremezsin. Pencere varsa eşitlik özgün xₙ yerine wₙxₙ için uygulanır.",
      "Analizde sonsuz Fourier serisi ile sonlu DFT'yi ayırırsın; sinyaller dersinde pencere ve örnekleme bu bağı kurar. İlk sekmenin RMS hesabı, farklı harmoniklerin iç çarpımının sıfır olmasının sürekli karşılığıdır. İdeal ölçüm sekmesinde görünen sızıntı yeni fiziksel salınıcılar yaratmaz: sonlu gözlem penceresinin etkisidir. Daha ileri çalışmalarda sıfır ekleyerek daha sık frekans noktaları hesaplayabilir, tepe kestirimi yapabilir veya iki yakın tonu inceleyebilirsin. Sıfır eklemek ölçülen zaman aralığını uzatmaz; bu sayfada N artırmak ise gerçekten daha uzun bir örnek dizisi üretir."
    ],
    "topics": [
      "İç çarpım ve ortogonal baz",
      "Karmaşık sayılar",
      "Fourier serisi",
      "Parseval eşitliği",
      "Örnekleme teoremi",
      "Pencere ve frekans kestirimi"
    ]
  },
  "quiz": [
    {
      "question": "Aynı fₛ ile N = 128'den N = 256'ya geçersen hangisi doğrudur?",
      "options": [
        "Kutu aralığı iki kat, süre yarım olur",
        "Kutu aralığı yarım, analiz süresi iki kat olur",
        "Nyquist frekansı iki kat olur",
        "Kutu dışı her sinüsün genliği tam 1 olur"
      ],
      "answer": 1,
      "explanation": "Δf = fₛ/N ve T = N/fₛ. Nyquist fₛ/2 değişmez; genlik sonucu pencereye ve frekansın kutulara göre yerine bağlı kalır."
    },
    {
      "question": "fₛ = 4.000 Hz ile sıfır fazlı 2.000 Hz sinüs örneklenince neden belirgin tepe çıkmaz?",
      "options": [
        "DFT yalnız 1.000 Hz'i tanır",
        "Örnekler sin(πn) = 0 olur",
        "Gerçek sinüsün frekansı sıfıra düşer",
        "Hann penceresi bütün sesleri siler"
      ],
      "answer": 1,
      "explanation": "Bu özel fazda tüm örnekler sıfırdır. Örnekleme sınırındaki belirsizliktir; sürekli sinüsün yokluğu anlamına gelmez. İdeal örneklerden bir DFT bu kayıp bilgiyi geri getiremez."
    },
    {
      "question": "a₁ = 1, a₂ = 0,5, diğerleri 0 iken yalnız ikinci harmoniğin fazını değiştirmek neyi korur?",
      "options": [
        "Dalganın her andaki değerini",
        "Dalganın bütün tepelerinin zamanını",
        "Bir referans periyottaki RMS değerini",
        "Her kısa kayıt parçasının ortalamasını"
      ],
      "answer": 2,
      "explanation": "Farklı harmonikler tam referans periyotta ortogonaldir. RMS √(5/18) ≈ 0,527046 kalır; şekil ve anlık değerler değişebilir. Rastgele kısa bir aralık için aynı sonuç zorunlu değildir."
    }
  ],
  "next": [
    {
      "href": "ses-sentezleyici.html",
      "title": "Ses Sentezi: Zarf ve Tını",
      "why": "Sabit spektrumdan zamanla değişen genliğe geç; sesin başlangıç ve bitişini zarfla kur."
    },
    {
      "href": "duran-dalgalar.html",
      "title": "Duran Dalgalar",
      "why": "Tam sayı harmoniklerinin tel ve hava sütununun sınır koşullarından nasıl doğduğunu incele."
    },
    {
      "href": "muzik-kurami-ve-akort.html",
      "title": "Müzik Kuramı ve Akort: Harmonikler, Komalar ve Makam Perdeleri",
      "why": "Tınıyı oluşturan harmoniklerin müzikteki karşılığı: aralıklar, uyuşum kuramları ve bir akort sisteminin komayı nereye sakladığı."
    },
    {
      "href": "sinyal-isleme-ve-modulasyon.html",
      "title": "Sinyal İşleme ve Modülasyon: Örnekleme, FFT, AM–FM ve Süzgeçler",
      "why": "Sesi örneklere çevirmenin kuralları: Nyquist sınırı ve örtüşme, FFT ve pencereleme, AM ve FM modülasyonu, sayısal süzgeçler ölçülerek."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · Sampling and the Discrete Fourier Transform",
      "url": "https://ocw.mit.edu/courses/2-161-signal-processing-continuous-and-discrete-fall-2008/80ec6fb9bd027f30adcdc16577e8ab16_samplingdft.pdf",
      "note": "Derek Rowell'in ders notu; örnekleme ve katlanma, DFT/FFT ayrımı, kayıt süresi ve pencereleme. PDF §1, §4 ve §5; İngilizce."
    },
    {
      "title": "W3C · Web Audio API, AnalyserNode",
      "url": "https://www.w3.org/TR/2021/REC-webaudio-20210617/#fft-windowing-and-smoothing-over-time",
      "note": "Canlı analizörün Blackman penceresi, Fourier normalizasyonu ve 20 log₁₀ dönüşümünü tanımlayan teknik standart; §1.8.6."
    },
    {
      "title": "University of St Andrews · Joseph Fourier",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/",
      "note": "O'Connor ve Robertson'un üniversite tarihçesi: 1807 ısı çalışması, yönteme itirazlar ve 1822 kitabı. Kişisel anekdotlar yerine burada doğrulanan çalışma tarihleri kullanıldı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir ses eklemek tepeyi küçültebilir mi?",
    "intro": "Aynı anda üç tel titreşiyor. Birinci tel tam yukarıdayken üçüncü harmonik aşağı bakıyor. Tek bir çizgi bu zıt hareketleri nasıl taşır?",
    "lens": "Çeyrek turda her okun ucundan yatay bir çizgi çektiğini düşün. Üst üste eklediğin düşey payların son noktası dalganın neresinde?",
    "takeaway": "Bir andaki yükseklik için işaretli katkıları topla. Bir dönemlik ortalama gücü yorumlarken bütün eğriyi kullan. Tek bir tepe bu iki soruya birden yanıt vermez.",
    "practice": "Tepeyi kendi elinle değiştir"
  }
};
