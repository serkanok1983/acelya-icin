window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["termokimya-ve-hess-yasasi"] = {
  "moments": {
    "Başlangıcın 30 kJ/mol üstü": {
      "at": 500,
      "question": "Sağdaki kutulardan kaçı sıfırın üstünde, kaçı altında? İkinci ok kaç bölmeyi kapsayacak?",
      "description": "Önce altı bölme inip sıfıra dönersin. Sonra on bölme daha inersin. On altı bölme aşağı, −80 kJ/mol demektir."
    },
    "Başlangıcın 15 kJ/mol altı": {
      "at": 500,
      "question": "İlk mavi ok sarı okun kaç bölmesini zaten indi? Sağda kaç kutu sayıyorsun?",
      "description": "On bölmenin üçünü indin. Kalan yedi kutuyu aşağı yönde sayarsan ikinci adım için −35 kJ/mol bulursun."
    }
  },
  "predict": "Doğrudan değişim −50 kJ/mol. Seçtiğin ara düzeyden ürüne giderken kaç bölme ilerlersin? İkinci değişimin işareti ve değeri ne olur?",
  "transfer": {
    "prompt": "Bir kristali A hâlinden B’ye dönüştürmek için bir mol başına 12 kJ gerekiyor. Aynı koşullarda A’dan C’ye geçişte bir mol başına 5 kJ açığa çıkıyor. İki molü B’den C’ye geçirirken kaç kJ alır veya verirsin? Hangi kaydı ters çevirdin?",
    "answer": "B’den A’ya giderken ilk kaydı ters çevirdim ve mol başına −12 kJ buldum. A’dan C’ye geçişte −5 kJ daha ekledim. Toplam −17 kJ/mol. İki mol için değişim −34 kJ, yani sistem 34 kJ verir."
  },
  "slug": "termokimya-ve-hess-yasasi",
  "title": "Termokimya ve Hess Yasası: Isıyı Ölçmek, Döngüyü Kapatmak",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Eksik bir entalpi kaydını iki okun yönünden çıkar. Ardından suyun hâlini değiştir ve iki raporun hangi koşulda uyuştuğunu bul.",
  "hook": "Bir adımda 30 kJ aldın. Toplamda 50 kJ vermek için ikinci adımda ne olmalı? Bir mol ürünün oluşumunu iki ekip incelemiş. Biri başlangıçtan sona tek ölçüm yapmış. Öteki ekip bir ara durum kullanmış ama defterindeki ikinci değer silinmiş. Değerin hem işaretini hem büyüklüğünü bul.",
  "bigIdea": "Bir sistemin <strong>entalpisi</strong> bulunduğu hâle bağlıdır. Son değerden ilk değeri çıkarınca değişimi, yani ΔH’yi bulursun. Hess yasasına göre aynı iki hâli bağlayan yolların toplam ΔH değerleri eşittir. Ara basamakları teker teker eklesen de yalnız başlangıçla son arasındaki fark kalır.",
  "story": [
    "Bir buz parçası erirken ısı alır. Erime boyunca buzla sıvı denge hâlindeyken termometrede bir artış görmeyebilirsin. Joseph Black’in gizli ısı fikri, sıcaklık değişmeden de enerji aktarılabildiğini açıklıyordu. Lavoisier ile Laplace 1782–83 kışında bu özelliği ölçüme çevirdi. Bir sürecin verdiği ısıyı eriyen buzun kütlesinden çıkardılar.",
    "1840’ta Germain Hess, aynı maddelerden aynı ürünleri elde ederken tepkimeyi basamaklara ayırmanın toplam ısıyı değiştirmediğini gösterdi. Sabit basınçta bu sonucu entalpiyle anlatabiliriz. Mavi yoldan gidip sarı yoldan geri döndüğünü düşün. Başladığın hâle döndüğün için entalpi değişimleri birbirini götürmeli. Peki deney masasında iki yol farklı sonuç verirse? Önce ürünlerden birinde suyu sıvı, öbüründe buhar olarak yazıp yazmadığına bak. Sonra sıcaklıkları denetle. Gustav Kirchhoff 1858’de tepkime entalpisinin sıcaklığa göre değişim hızını, ürünlerle girenlerin ısı sığaları arasındaki farka bağladı. Aynı formülleri görmek, çevrimi kapattığını göstermeye yetmez.",
    "Bir kristali gaz iyonlarına ayırmanın entalpisini bulmak istediğini düşün. Bu geçişi doğrudan ölçmek çok güç. Born–Haber döngüsünde önce kristali elementlerine geri götürdüğünü düşünür, sonra atomlaşma ve iyonlaşma adımlarıyla aynı gaz iyonlarına ulaşırsın. Bu yol gerçek bir üretim tarifi gerektirmez. Yeter ki denklemlerin toplamında doğru maddeler, doğru hâllerde kalsın.",
    "Atölyede NaCl için bu toplamı iki farklı hesapla karşılaştırabilirsin. Born–Landé modeli elektriksel çekimle kısa mesafeli itmeyi kullanır. Kapustinskii yaklaşımı iyon yükleri ve yarıçaplarından yola çıkar. Üç değerin tam örtüşmemesi, hesabın hangi kabullere duyarlı olduğunu araştırman için bir fırsat."
  ],
  "core": [
    {
      "heading": "Okun yönünü işarete çevir",
      "body": "Yukarı çıkmak pozitif, aşağı inmek negatif değişimdir. Basınç sabitse ve tek iş hacim değişiminden geliyorsa ΔH sistemin aldığı ısıya eşittir. Kap ısınırken ona ısı veren tepkimenin ΔH değeri negatiftir.",
      "more": "Sıfır düzeyi ve oluşum entalpileri",
      "further": [
        "Bütün düzeyleri 100 kJ/mol yukarı taşı. Başlangıç 100, ara durum 130 ve ürün 50 olur. İkinci basamak yine 50 − 130 = −80 kJ/mol.",
        "Standart oluşum entalpilerinde her elementin referans hâline sıfır verilir. Bir tepkimenin standart entalpisini bulmak için ürünlerin oluşum entalpilerini katsayılarıyla çarpıp topla. Girenler için bulduğun toplamı çıkar."
      ],
      "formula": "ΔH = H<sub>son</sub> − H<sub>ilk</sub>",
      "formulaNote": "Aynı basınçta ΔH = ΔU + PΔV olur. U iç enerji, P basınç, V hacimdir.",
      "advancedFormula": false
    },
    {
      "heading": "Ara durumu iki kez sayma",
      "body": "A’dan B’ye, ardından B’den C’ye git. B ilk adımın sonunda eklenir ve ikinci adımın başında çıkarılır. Bir oku ters çevirirsen ΔH işaret değiştirir. Denklemi ikiyle çarparsan ona ait toplam enerji değişimi de iki katına çıkar.",
      "more": "Katsayılar ve ölçüm hatası",
      "further": [
        "Her türü bir satır, her tepkimeyi bir sütun olarak yazınca bir stokiyometri matrisi A elde edersin. Hedef tepkime b ise A·c = b eşitliğinin çözümü kullanılacak c katsayılarını verir. Atölye en küçük kareler yöntemiyle çözümü arar. Sıfırdan anlamlı ölçüde farklı bir artık kalırsa verilen basamaklar hedefi kurmaya yetmez.",
        "Bir basamakta δ kadar hata varsa hedefe cᵢδ kadarı geçer. Metan oluşumunu hesaplarken metan yanmasını ters çevirdiğinden +10 kJ hata sonuca −10 kJ olarak yansır."
      ],
      "formula": "ΔH<sub>AC</sub> = ΔH<sub>AB</sub> + ΔH<sub>BC</sub>",
      "formulaNote": "Geri dönüşü de eklersen kapalı bir çevrim elde edersin. Toplam değişim sıfırdır.",
      "advancedFormula": false
    },
    {
      "heading": "Sıvı mı, buhar mı?",
      "body": "Aynı formül aynı son hâli garanti etmez. 25 °C’de bir mol su buharı için standart oluşum entalpisi yaklaşık −241,82 kJ/mol. Sıvı su için −285,83 kJ/mol. Sıvıya kadar giden hesapta yoğuşmayı da sayarsın.",
      "more": "Sıcaklık değiştiğinde Kirchhoff hesabı",
      "further": [
        "Girenleri yeni sıcaklıktan 298,15 K’ye getir. Tepkimeyi bu sıcaklıkta hesapla ve ürünleri yeni sıcaklığa taşı. Isıtma ve soğutmanın net etkisi ürünlerle girenlerin ısı sığaları farkına bağlıdır.",
        "Atölye NIST’in Shomate polinomlarını hem doğrudan hem Simpson kuralıyla tümleştiriyor. Metanın gaz fazında yanmasında ısı sığası farkı 298 K’de pozitif, 1000 K’de negatif. Başlangıç değerini sabit almak yaklaşık 5 kJ/mol hata verir."
      ],
      "formula": "ΔH(T) = ΔH(298 K) + ∫<sub>298</sub><sup>T</sup> ΔC<sub>p</sub>(T′) dT′",
      "formulaNote": "Her terimin aynı miktarda maddeye ait olduğunu denetle.",
      "advancedFormula": true
    },
    {
      "heading": "Termometre kimin sıcaklığını gösteriyor?",
      "body": "Kalorimetre, tepkimeyle çevresi arasındaki ısı alışverişini ölçmeye yarar. Kap ve içindekiler ne kadar ısı alırsa tepkime o kadar verir. Bir kısmı odaya kaçarsa yalnız en yüksek sıcaklığa bakarak verilen ısıyı küçük bulabilirsin.",
      "more": "Isı kaybı, kalibrasyon ve metanol hesabı",
      "further": [
        "Modelde sıcaklığın oda sıcaklığından farkı θ, ısı sığası C, ısı kaybı katsayısı k olsun. dθ/dt = P(t)/C − kθ denkleminde P(t) ısı aktarım gücüdür. Geç ölçümleri karışma anına geri uzatmak ısı kaybını yaklaşık olarak düzeltir. Isı salımı τ zaman sabitiyle üstel olarak azalıyorsa ve kτ küçükse geri uzatma, sıcaklık artışını 1/(1 − kτ) çarpanı kadar büyük gösterir. Kalibrasyon ve deney benzer sapmalar taşıyorsa bu etkiler büyük ölçüde birbirini götürür.",
        "Sabit hacimli bomba kalorimetresinde yalnız hacim işi olasılığını ele alırsan ölçülen tepkime ısısı ΔU’dur. Sıvı ve katı hacimlerinin etkisini küçük, gazları ideal kabul ederek ΔH’ye geçebilirsin.",
        "Bomba kalorimetresi 1,000 g benzoik asitle kalibre ediliyor (ΔcH° = −3226,86 kJ/mol, M = 122,123 g/mol, Δn<sub>gaz</sub> = −0,5). Kalibrasyonda geri uzatılmış ΔT = 2,552 K. Ardından 1,000 g sıvı metanol (M = 32,042 g/mol) yakılıyor, geri uzatılmış ΔT = 2,187 K. Metanolün ΔcU'sunu ve ΔcH°'sini 298,15 K'de bul.",
        "Önce benzoik asit için mol başına iç enerji değişimini hesapla. ΔU = ΔH − Δn·RT ≈ −3226,86 + 1,239 = −3225,62 kJ/mol. Bir gramda 1,000 ÷ 122,123 ≈ 0,0081885 mol var. Açığa çıkan ısı yaklaşık 26,413 kJ.",
        "Kalorimetre sabiti C = Q/ΔT ≈ 26 413 J / 2,552 K ≈ 10 350 J/K olur. Model yuvarlanmamış ΔT ile 10 348,1 J/K verir. Bu değer, 2000 g su ve 2000 J/K ısı sığasına sahip kap için beklediğin 10 368 J/K değerine çok yakın.",
        "Metanol için n = 1,000 ÷ 32,042 ≈ 0,03121 mol. Kalorimetrenin aldığı ısı yaklaşık 10 348,1 J/K × 2,187 K ≈ 22,63 kJ. Tepkimenin mol başına iç enerji değişimi ΔU ≈ −22,63 ÷ 0,03121 ≈ −725 kJ/mol. Model ara değerleri yuvarlamadan −725,20 kJ/mol bulur.",
        "Bir mol sıvı metanol için denklemi yaz. CH₃OH(s) + 3/2 O₂(g) → CO₂(g) + 2H₂O(s). Yalnız gazları sayınca solda 1,5 mol, sağda 1 mol var. Fark −0,5 mol. Bu yüzden ΔH = ΔU + Δn<sub>gaz</sub>RT hesabındaki düzeltme eksi işaretli. Mol başına −725,20 − 1,239 ≈ −726,44 kJ elde edersin.",
        "Şimdi doğrudan tablodan hesapla. Ek G’de sıvı metanolün oluşum entalpisi −239,2 kJ/mol. Buradan Δ<sub>c</sub>H° = −393,51 + 2(−285,83) − (−239,2) = −725,97 kJ/mol çıkar. Hesabın bu değerin 0,47 kJ/mol altında. Gaz düzeltmesini atlarsan −725,20 bulur, bu kez 0,77 kJ/mol üstünde kalırsın.",
        "Sabit hacimli kalorimetrede ölçülen iç enerji değişimi mol başına yaklaşık −725,2 kJ’dür. Gaz miktarındaki değişimi dikkate alınca entalpi değişimi yaklaşık −726,4 kJ/mol olur. İşaretler, tepkimenin enerji verdiğini gösterir. Kalorimetrenin sıcaklığı yükselirken tepkime için enerji değişiminin negatif olması bu enerji alışverişiyle uyumludur."
      ],
      "formula": "ΔH = ΔU + Δn<sub>gaz</sub>·RT",
      "formulaNote": "Gaz mol sayısındaki değişimi bulurken ürünlerden girenleri çıkar. Katı ve sıvıları bu sayıya katma.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#ders-atolye'>Dört termokimya deneyine dön</a>. Her seferinde başlangıcı, son hâli ve birimi yaz. Ardından ölçümün, kullandığın verinin veya sıcaklığın değişmesiyle sonucu karşılaştır.",
    "experiments": [
      {
        "title": "Kaybolan ısı",
        "predict": "Kap odaya hiç ısı vermese yalnız sıvıyı hesaba katmak doğru değeri verir mi?",
        "do": "Kalorimetrede nötrleşme için ilk hesapla düzeltilmiş hesabı karşılaştır. Kusursuz yalıtımı seç. Sıfırla ve yavaş tepkimeyi dene.",
        "observe": "İlk hesap −48,82 kJ/mol, düzeltilmiş değer −55,85 kJ/mol. Yalıtımda ilk hesap −52,31 kJ/mol. Yavaş tepkimede düzeltilmiş değer −60,29 kJ/mol oluyor.",
        "explain": "Yalıtımda bile kabın 30 J/K ısı sığası var. Isı salımı yavaşlayınca geri uzatmadaki fazlalık %9,89 olurken kalibrasyonda %1,52 kalır. İki etki tam örtüşmez.",
        "id": "deney-termometre-neden-yanilir"
      },
      {
        "title": "Ters giden ölçüm hatası",
        "predict": "Metan oluşumunu hesaplarken metan yanmasına +10 kJ hata eklersen hedef hangi yönde değişir?",
        "do": "Hess döngülerinde metan oluşumunu seç. Üçüncü tepkimeye +10 kJ hata ekle. Sonra Born–Haber hesabında Born üssünü 7’den 9’a taşı.",
        "observe": "Metan oluşumu −74,60’tan −84,60 kJ/mol değerine kayar. Örgü entalpisi döngüden 787,2 kJ/mol çıkar. Born–Landé tahmini 738,0’dan 765,3 kJ/mol değerine yükselir.",
        "explain": "Yanmanın katsayısı −1 olduğundan hata işaret değiştirir. Born üssü ise 1 − 1/n çarpanını değiştirir. Döngüdeki tablolara müdahale etmez.",
        "id": "deney-hatali-bir-veri-sonuca-nasil-tasinir"
      },
      {
        "title": "Bağları sayınca eksik kalan pay",
        "predict": "Su buharını sıvı suyla değiştirince ortalama gaz bağı tahmini de değişir mi?",
        "do": "Bağ enerjilerinde metan yanmasını seç. Suyun hâlini önce gaz, sonra sıvı yap. Son olarak metanol sentezini seç.",
        "observe": "Bağ tahmini −682 kJ/mol kalır. Oluşum hesabı −802,55’ten −890,57 kJ/mol değerine iner. Metanolde tahmin −107, oluşum hesabı −90,48 kJ/mol.",
        "explain": "Gaz bağlarına dayanan hesapta yoğuşma yer almaz. Ayrıca CO₂’nin iki C=O bağı tablodaki ortalamadan güçlüdür. Gaz değerleri arasındaki farkın büyük kısmı buradan gelir.",
        "id": "deney-bag-enerjileri-nerede-yanilir"
      },
      {
        "title": "Sıcaklığı değiştir",
        "predict": "Isı sığasını 298 K’deki değerinde tutmak metanın alev sıcaklığını büyük mü, küçük mü gösterir?",
        "do": "Sıcaklık ve yanma bölümünde 1000 K için Simpson aralıklarını 2’den 4’e çıkar. Metan ve hava ile iki alev hesabını karşılaştır.",
        "observe": "Simpson hatası 219’dan 20,4 J/mol değerine iner. Isı sığası değişirken alev 2323,6 K, sabitken yaklaşık 2775 K çıkar.",
        "explain": "Ürünleri ısıtırken ısı sığaları artar. Sabit değerle aynı enerji daha büyük bir sıcaklık artışı verir. Model yüksek sıcaklıktaki ayrışmayı hesaba katmadığı için iki sonuç da yaklaşık değerlerdir.",
        "id": "deney-sicaklik-h-yi-ve-alevi-nasil-degistirir"
      }
    ]
  },
  "wow": [
    {
      "title": "Soğuyan bir fincanda hangi yönde ısı akar?",
      "body": "Kalorimetredeki ikinci fincanı seç. Modelde 8,0 g amonyum nitrat 100 mL suda çözününce sıcaklık yaklaşık 5,9 K düşüyor. Çözünme çevresinden ısı alıyor. Ölçülen pozitif entalpi değişimi de bunu gösteriyor. Thomsen ve Berthelot, kendiliğinden gerçekleşen her kimyasal değişimin ısı vereceğini düşünmüştü. Bu fincan o düşünceyi sınamana imkân veriyor. Sabit sıcaklık ve basınçta sürecin yönünü bulmak için entropiyi de içeren Gibbs serbest enerjisine bakmak gerekir."
    },
    {
      "title": "Hiç ölçülmemiş bir sayı, iki ders kitabı değeri",
      "body": "NaCl'nin örgü entalpisi hiçbir kalorimetrede doğrudan ölçülemez. OpenStax Chemistry 2e'nin 7.5 bölümü, kaynak belirtmeden 769 kJ der. Oysa aynı kitabın Ek G'sindeki üç oluşum entalpisi (Na(g), Cl(g), NaCl), Wikipedia'daki sodyum iyonlaşma enerjisi (495,8 kJ/mol) ve klor elektron ilgisiyle (348,575 kJ/mol) kurulan Born–Haber döngüsü 787,2 kJ/mol verir; Wikipedia'nın deneysel değeri de 787'dir. 0 K ile 298 K verilerini karıştırmanın getirdiği düzeltme yalnız birkaç kJ/mol'dür, 18 kJ'lik farkı açıklamaz. 769'un nereden geldiğini kitap söylemez; sayfa da bir neden uydurmaz, kartta “metin kaynağını belirtmez” yazar."
    },
    {
      "title": "Hidrojenin kilogramı ağır, litresi hafif",
      "body": "Hidrojen kilogram başına 141,8 MJ ile metandan 2,55 kat, etanolden 4,78 kat fazla enerji taşır. Ama −253 °C'ye (20 K) soğutulup sıvılaştırıldığında bile yoğunluğu yalnız 70,85 kg/m³'tür: litresi 10,05 MJ, etanolün 23,42 MJ'sinin 0,429 katıdır. Bir otomobil deposu ya da bir roket tankı için hangi ölçünün önemli olduğu, hidrojenin neden hem en umut verici hem en zor yakıt olduğunu açıklar."
    }
  ],
  "worked": {
    "title": "Metan yanarken su buhar olarak kalırsa",
    "prompt": "Bir mol metanın yanmasında iki mol sıvı su oluşursa ΔH = −890,57 kJ. Sıvı yerine iki mol su buharı oluştuğunda değer ne olur? Aynı sıcaklıkta bir mol suyun yoğuşması için ΔH = −44,01 kJ.",
    "steps": [
      "Elindeki kaydı yaz. Bir mol CH₄ ile iki mol O₂’den bir mol CO₂ ve iki mol sıvı su oluşuyor. Değişim −890,57 kJ.",
      "İstenen son hâl buhar. Sıvı sudan buhara geçmek için yoğuşmayı ters çevir. İşaret değişir ve bir mol için +44,01 kJ elde edersin.",
      "İki mol sıvı suyu buhara çevirmek için iki katını al. 2 × 44,01 = 88,02 kJ.",
      "İki kaydı topla. İlk kayıtta oluşan iki mol sıvı su, ikincisinde tüketilir. Net ürünler CO₂ ve iki mol su buharı olur. ΔH = −890,57 + 88,02 = −802,55 kJ."
    ],
    "result": "Bir mol metan için su buharıyla biten yol 88,02 kJ daha az ısı verir. Ters yönde iki mol suyu yoğuşturursan −802,55 − 88,02 = −890,57 kJ bulursun."
  },
  "misconceptions": [
    {
      "myth": "Bağ kırmak enerji açığa çıkarır.",
      "truth": "Bağ kırmak her zaman enerji ister; enerji, yeni bağlar kurulurken açığa çıkar. Metan yanmasında 2656 kJ harcanarak bağlar kırılır, 3338 kJ geri alınarak yenileri kurulur; tepkimenin ekzotermik olmasının nedeni oluşan bağların daha güçlü olmasıdır. 03 · Bağ enerjileri sekmesindeki basamak çizelgesi bunu bir tepe ve daha derin bir vadi olarak gösterir."
    },
    {
      "myth": "Termometrenin gösterdiği en yüksek değer gerçek sıcaklık değişimidir.",
      "truth": "En yüksek okuma geldiğinde ısının bir kısmı odaya kaçmıştır; ısı salımı da anlık değildir. Varsayılan nötrleşmede en uç okuma +5,834 K, geri uzatılmış değer +6,323 K'dir. Doğru yöntem soğuma kuyruğunu t = 0'a geri uzatmak ve kalorimetreyi bilinen bir ısıyla kalibre etmektir."
    },
    {
      "myth": "Kendiliğinden olan her tepkime ısı verir.",
      "truth": "Thomsen–Berthelot ilkesi tam bunu söylüyordu ve yanlış çıktı. Amonyum nitratın suda çözünmesi ısı alır (+28,04 kJ/mol) ama kendiliğinden yürür. Yönü ΔH değil, ΔG = ΔH − TΔS belirler; düzensizliği artan süreçler ısı alarak da ilerleyebilir."
    },
    {
      "myth": "Sayfadaki Hess yolu ile oluşum yolunun aynı çıkması Hess yasasını kanıtlar.",
      "truth": "İki yol aynı Ek G tablosundan hesaplandığı için aynı çıkmak zorundadır; farkları yalnız 0,01 kJ'e yuvarlamadan gelir. Bu bir tutarlılık sınamasıdır. Yasanın deneysel sınaması, basamakların ayrı ayrı ölçülüp toplamın doğrudan ölçümle karşılaştırılmasıdır. Sayfanın kalorimetresi de okumalarını aynı tablodan ürettiği için bunu yapamaz; Hess'in kendisi 1840'ta bunu gerçek ölçümlerle yaptı."
    }
  ],
  "glossary": [
    {
      "term": "Entalpi (H)",
      "definition": "H = U + PV. Sabit basınç ve yalnız hacim işi koşullarında sisteme aktarılan ısı ΔH’ye eşittir."
    },
    {
      "term": "Hâl fonksiyonu",
      "definition": "Değeri yalnız sistemin o anki hâline bağlı olan, oraya hangi yoldan gelindiğine bağlı olmayan nicelik; iç enerji, entalpi, entropi."
    },
    {
      "term": "Standart oluşum entalpisi",
      "definition": "Bir mol maddenin elementlerinin referans hâllerinden standart hâlinde oluşmasına ait entalpi değişimi. Referans hâlindeki elementler için sıfır alınır."
    },
    {
      "term": "Kalorimetre sabiti",
      "definition": "Kalorimetrenin (su, kap, termometre, bomba) toplam ısı sığası C, J/K; bilinen bir ısıyla kalibre edilerek ölçülür."
    },
    {
      "term": "Geri uzatma",
      "definition": "Karıştırmadan sonraki soğuma okumalarına üstel bir eğri uydurup karıştırma anına uzatarak ısı kaybını düzelten yöntem."
    },
    {
      "term": "Örgü entalpisi",
      "definition": "Bir mol iyonik katıyı birbirinden sonsuz uzaklıkta gaz iyonlarına ayırmak için gereken entalpi; doğrudan ölçülemez, Born–Haber döngüsüyle kurulur."
    },
    {
      "term": "Ortalama bağ entalpisi",
      "definition": "Gaz hâlindeki moleküllerde belirli bir bağı koparmanın birçok molekül üzerinden ortalaması alınmış bedeli; C–H için 415 kJ/mol."
    },
    {
      "term": "Adyabatik alev sıcaklığı",
      "definition": "Yanmanın ısısı dışarı kaçmadan yalnız ürünleri ısıttığında ulaşılan sıcaklık; ayrışma hesaba katılmazsa bir üst sınırdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede termokimya bir tablo ve bir toplamadır; üniversitede, <strong>Genel Kimya</strong>'dan sonra <strong>Fizikokimya</strong> (kimyasal termodinamik) dersinde, hâl fonksiyonlarının tam diferansiyel olduğunu görürsün: dH = T dS + V dP. Hess yasası bu tam diferansiyelin bir döngü üzerindeki integralinin sıfır olmasıdır; Kirchhoff yasası ise (∂H/∂T)<sub>P</sub> = C<sub>p</sub> tanımının tepkimeye uygulanmasıdır. Aynı derste ΔH'nin yanına ΔS ve ΔG gelir; kendiliğindenliği ΔG belirler, sıcaklığa bağlılığı van 't Hoff denklemiyle denge sabitine taşınır. Oluşum entalpilerini bir matrisle birleştirmek, kimya mühendisliğinin <strong>enerji denkliği</strong> hesaplarının da temelidir.",
      "Sayfanın sınırları bir sonraki adımı gösterir. Gerçek bir kalorimetre birden fazla ısıl kütledir ve karışma anlık değildir; hassas ölçümler daha ayrıntılı modellerle düzeltilir. Gerçek bir alevde CO₂ ve H₂O kısmen ayrışır; alev sıcaklığı bu yüzden kimyasal dengeyle birlikte hesaplanır ve sayfadaki değerden düşüktür. Bağ entalpileri ve örgü enerjileri ise kuantum kimyası hesaplarıyla, ortalama değerlere başvurmadan tek tek bulunabilir. İstatistik termodinamik, Shomate polinomlarının taklit ettiği C<sub>p</sub>(T) eğrilerini moleküllerin titreşim ve dönme düzeylerinden türetir."
    ],
    "topics": [
      "Kimyasal termodinamik",
      "Tam diferansiyeller ve hâl fonksiyonları",
      "Gibbs enerjisi ve denge",
      "Kirchhoff ve van 't Hoff denklemleri",
      "Yanma ve kimyasal denge",
      "Enerji denkliği",
      "İstatistik termodinamik"
    ]
  },
  "quiz": [
    {
      "question": "Başlangıçtan ürüne değişim −40 kJ. İlk adım +15 kJ ise ikinci adım kaç kJ?",
      "options": [
        "−25",
        "−55",
        "+55"
      ],
      "answer": 1,
      "explanation": "İlk adımda çıktığın 15 birimi geri inip 40 daha inersin. +15 − 55 = −40."
    },
    {
      "question": "İki mol suyun yoğuşması −88,02 kJ. Bir mol suyun aynı sıcaklıkta buharlaşması için ne yazarsın?",
      "options": [
        "+44,01 kJ",
        "−44,01 kJ",
        "+176,04 kJ"
      ],
      "answer": 0,
      "explanation": "Yönü çevirince işaret değişir. İki molü bire indirince değer yarıya düşer."
    },
    {
      "question": "Aynı maddelerden yola çıkan iki ekip farklı ΔH buldu. Önce hangi kaydı karşılaştırırsın?",
      "options": [
        "Basamak sayısını",
        "Ölçümlerin sırasını",
        "Miktarları, sıcaklığı, basıncı ve fiziksel hâlleri"
      ],
      "answer": 2,
      "explanation": "Yalnız aynı başlangıç ve son hâllerde eşit toplam beklersin. Su birinde buhar, ötekinde sıvıysa yoğuşma adımı eksik olabilir."
    }
  ],
  "next": [
    {
      "href": "termodinamik.html",
      "title": "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      "why": "Birinci yasanın ve PΔV işinin kökü: bir gazı PV diyagramında yönet, ısı ile işi çevrim boyunca say."
    },
    {
      "href": "kimyasal-denge-ve-gibbs-enerjisi.html",
      "title": "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      "why": "ΔH'nin tek başına yetmediği yer: ΔG° ile K arasındaki bağ ve ΔH'nin van 't Hoff denklemiyle dengeyi sıcaklıkla nasıl kaydırdığı."
    },
    {
      "href": "denklem-denklestirme.html",
      "title": "Kimyasal Denklem Denkleştirme: Atom Sayımı, Matris Yöntemi ve Stokiyometri",
      "why": "Hess sekmesindeki stokiyometri matrisinin ilk kullanımı: atomları denkleştiren katsayılar A·v = 0 sisteminin çözümüdür."
    },
    {
      "href": "kimya-muhendisligi.html",
      "title": "Kimya Mühendisliği: Reaktör, Damıtma ve Isı Değiştirici",
      "why": "Tepkime ısısının sanayideki karşılığı: reaktörleri karşılaştır ve bir ısı değiştiricide ısının akımlar arasında nasıl taşındığını izle."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 5.3 Enthalpy",
      "url": "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy",
      "note": "Entalpinin hâl fonksiyonu olması, ΔH = ΔU + PΔV = q<sub>p</sub>, Hess yasası ve standart oluşum entalpileri (İngilizce, açık ders kitabı; Ek G tablosu aynı kitapta)."
    },
    {
      "title": "OpenStax · Chemistry 2e, 7.5 Strengths of Ionic and Covalent Bonds",
      "url": "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds",
      "note": "Ortalama bağ entalpileri tablosu, Örnek 7.9 (−107 ve −90,5 kJ), örgü entalpisi ve CsF için Born–Haber döngüsü (İngilizce)."
    },
    {
      "title": "Wikipedia · Calorimeter",
      "url": "https://en.wikipedia.org/wiki/Calorimeter",
      "note": "Black'in 1761'deki gizli ısı fikri, Lavoisier ve Laplace'ın 1782–83 buz kalorimetresi, kahve fincanı ve benzoik asitle kalibre edilen bomba kalorimetresi (İngilizce)."
    },
    {
      "title": "NIST Chemistry WebBook",
      "url": "https://webbook.nist.gov/chemistry/",
      "note": "Sayfanın Kirchhoff ve alev hesaplarında kullandığı Shomate ısı sığası katsayıları ve oluşum entalpileri (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir adımda 30 kJ aldın. Toplamda 50 kJ vermek için ikinci adımda ne olmalı?",
    "intro": "Bir mol ürünün oluşumunu iki ekip incelemiş. Biri başlangıçtan sona tek ölçüm yapmış. Öteki ekip bir ara durum kullanmış ama defterindeki ikinci değer silinmiş. Değerin hem işaretini hem büyüklüğünü bul.",
    "lens": "Entalpi düzeylerini yükseklik gibi oku. Sarı okun bittiği çizgiyi bul. İlk mavi okun ucuyla bu çizgi arasındaki kutuları say. Her biri 5 kJ/mol.",
    "practice": "Suyun hâlini değiştirerek iki raporu karşılaştır",
    "takeaway": "İlk adımda alınan 30 kJ’ü geri verdikten sonra 50 kJ daha vermen gerekti. Silinen değer bir mol için −80 kJ. Bu hesabı yapabilmek için iki yolun başlangıcı ve sonu aynı olmalı. Su bir raporda buhar, diğerinde sıvıysa önce hâl değişimini hesaba kat."
  }
};
