window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ses-sentezleyici"] = {
  slug: "ses-sentezleyici",
  title: "Ses Sentezi: Bir Notanın Yaşamı",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline: "Aynı notanın başlangıcını sert ya da yumuşak yap. Sesin yüksekliğini ve perdesini dalga üzerinden nasıl ayırırsın?",
  moments: {
    "Keskin": {
      "at": 80,
      "question": "Tepeye erken varan zarfın perdeyi de değiştirip değiştirmediğini hangi aralıktan anlarsın?",
      "description": "80 milisaniyede keskin zarf tepe düzeyine ulaştı."
    },
    "Yumuşak": {
      "at": 80,
      "question": "Zarf henüz dörtte birde. Bu notanın ötekiyle aynı perdede olduğunu nasıl sınarsın?",
      "description": "80 milisaniyede yumuşak zarf tepe düzeyinin dörtte birinde."
    }
  },
  hook: "Piyanoda bir tuşa dokunduğunu, sonra aynı notayı yaylı bir çalgıda duyduğunu düşün. İkisinin perdesi aynıyken başlangıçlarını nasıl ayırt edersin? Bir modelde yalnızca sesin en yüksek genliğe ulaşma süresini değiştirelim.",
  predict: "İlk 80 milisaniyede zarf tepeye ulaşır mı? Yükselme süresini değiştirdiğinde taşıyıcının sıfırdan geçtiği anlar da kayar mı?",
  transfer: {
    prompt: "Yükselme süresini 320 ms yapıp tuşu 160 ms sonra bırak. Bırakma evresi 300 ms sürüyorsa hangi kazançtan başlar ve ses ne zaman biter?",
    answer: "160/320 = 0,5 olduğundan kazanç tepenin yarısına ulaşmıştır. Zarf o noktadan doğrusal olarak sıfıra iner. Ses tuşa ilk dokunduğun andan 160 + 300 = 460 ms sonra biter."
  },
  bigIdea: "Sesin hızlı salınımını bir <strong>genlik zarfı</strong> ile çarp. Zarf aynı notanın birden ya da yavaşça belirginleşmesini sağlar. Yükselme süresini dört katına çıkardığında başlangıçtaki eğim dörtte bire iner. Taşıyıcı ise aynı sürede yine aynı sayıda çevrim tamamlar.",
  story: [
    "Bob Moog, 1964–1970 arasında R. A. Moog şirketinde erken modüler sentezleyiciler geliştirdi. Bu sistemlerin düşüncesi sesi işlevlere ayırmaktı: bir bölüm dalga üretir, bir bölüm süzer, bir bölüm kazancı yönetir. Moogseum'un <em>Patching Sound</em> sergisi bu yaklaşımı osilatör, yükselteç, iki zarf üreteci, alçak geçiren filtre ve karıştırıcıyla deneyletir. Serginin arkasında 1968'de üretilmiş gerçek bir Moog sistemi bulunur.",
    "Bu sayfa tarihsel Moog devresinin elektriksel kopyası değildir. Tarayıcıda aynı ayrımı kurar: sinyal üreteci, dijital filtre ve zamanla değişen kazanç. Kazanç eğrisinde 0,1 saniyede tepeye ulaşmak ile 0,5 saniyede ulaşmak farklı başlangıçlar verir. Fakat ikinci durumda sesi 0,2 saniyede bırakırsan tepeye hiç varamazsın; sönme 1'den değil 0,4'ten başlar.",
    "Bir grafikle bir ses işleminin aynı şeyi yapıp yapmadığı ayrıca sınanabilir. İlk deney birim sabit sinyali gerçek kazanç düğümünden geçirerek programlanan zarfı ölçer. İkinci deney sinüsü dijital filtreden geçirip çıkışın ve girişin RMS oranını bulur. Böylece 'kulağıma farklı geldi' gözleminin yanına hangi niceliğin ne kadar değiştiğini koyabilirsin; fiziksel hoparlör veya odanın ölçümünü yaptığını varsaymadan.",
  ],
  core: [
    {
      heading: "Bir nota numarası, bir frekans oranı",
      body: "Sayfa oktavı on iki eşit frekans oranına bölen akordu kullanır. Bir oktavda frekans iki katına çıktığı için her yarım sesin çarpanı r, r¹² = 2 koşulunu sağlar. MIDI 69 için La4 = 440 Hz seçilince bütün frekanslar belirlenir. Eşit olan hertz farkları değildir: aynı yarım ses aralığının hertz cinsinden genişliği tizde daha büyüktür.",
      formula: "r = 2<sup>1/12</sup>; f(m) = 440 × 2<sup>(m−69)/12</sup> Hz",
      formulaNote: "m boyutsuz nota numarasıdır. Bu bir akort konvansiyonudur; tek mümkün akort sistemi veya her müziğin zorunlu standardı değildir. Sayfanın aralığı m = 60…72'dir.",
    },
    {
      heading: "Zarfın üç süresi, bir düzeyi",
      body: "Grafiği soldan sağa oku. A, sıfırdan tepeye çıkmak için geçen süre. D, tepeden sürdürülen düzeye inme süresi. S, tuş basılı tutuldukça kalınan düzey. R ise bırakma anından sessizliğe kadar geçen süre. <strong>ADSR</strong> adında yan yana duran bu dört harften yalnız S bir oran belirtir. Animasyonda D her iki koşulda da 160 ms sürer, S = 0,6 ve bırakma anı 700 ms’dir. A uzadığında tepe sağa kayar ve aynı bırakma anına kadar düz bölgede daha az zaman kalır. Atölyede tuşu daha erken bırakarak zarfın tepeye hiç varmadığı ayrı bir deney de yapabilirsin.",
      formula: "g(t) = t/A (0 ≤ t < A); g(t) = 1 − (1−S)(t−A)/D (A ≤ t < A+D); sonra g(t) = S",
      formulaNote: "A, D, R ve t saniye; S ile g boyutsuzdur. Sayfadaki bırakma zamanı notanın başından ölçülür. S için bir saniye değeri girmek anlamlı değildir.",
    },
    {
      heading: "Bırakma, bulunduğun düzeyden başlar",
      body: "Kapı t<sub>g</sub> anında kapanınca önce o andaki g(t<sub>g</sub>) hesaplanır. Zarf bu değerden R saniyede sıfıra iner. Dolayısıyla kapı yükselme sırasında kapanırsa tepe 1'e çıkılmaz; azalma sırasında kapanırsa da S'ye ulaşılması beklenmez. Geçişte kazanç süreklidir; eğimin değişmesi mümkündür.",
      formula: "e(t) = g(t) (t < t<sub>g</sub>); e(t) = g(t<sub>g</sub>)·max[0, 1 − (t−t<sub>g</sub>)/R] (t ≥ t<sub>g</sub>)",
      formulaNote: "Zarf t<sub>g</sub> + R anında sıfır olur. Hemen durdur düğmesi bu sönme modelini beklemeden kaynağı keser; programlı bırakma ile aynı işlem değildir.",
    },
    {
      heading: "Kesim frekansı bir duvar değildir",
      body: "Alçak geçiren filtre düşük frekansları daha az, yüksekleri daha çok zayıflatır. Buradaki ikinci dereceden dijital filtrenin doğrusal Q değeri 1/√2'dir. Kesimde genlik oranı 1/√2, kareli oran 1/2 olur. 'Yarım' sözcüğünün hangi niceliğe ait olduğu önemlidir: genlik yarıya inmez. Bu özel Q seçimi için frekans cevabı aşağıdaki biçimde de hesaplanabilir.",
      formula: "q = tan(πf/fₛ) / tan(πf<sub>c</sub>/fₛ); |H(f)| = 1/√(1+q⁴)",
      formulaNote: "0 ≤ f < fₛ/2 ve 0 < f<sub>c</sub> < fₛ/2; f<sub>c</sub> kesim, fₛ örnekleme hızı, hepsi Hz. f = f<sub>c</sub> için q = 1 ve 20log₁₀|H| ≈ −3,0103 dB. Dijital tanjant oranını her frekansta f/f<sub>c</sub> ile değiştirmek doğru değildir.",
    },
    {
      heading: "Kazanç, ölçüm ve algı üç ayrı şeydir",
      body: "Durağan sinüste filtrenin genlik oranı, çıkış RMS'sinin giriş RMS'sine oranıyla ölçülebilir. Sayfa bir saniyelik sinüsün son yarım saniyesini kullanarak başlangıç geçişinin ölçüme etkisini azaltır. Zarf deneyinde ise birim sabit kaynak kullanılır; böylece ölçülen çıkış doğrudan kazanç eğrisidir. Sonuçlar gerçek ses motorundan gelir, fakat hoparlör, mikrofon, oda ve işitme duyusu bu çevrimdışı ölçümün parçası değildir.",
      formula: "G = RMS<sub>çıkış</sub>/RMS<sub>giriş</sub>; G<sub>dB</sub> = 20log₁₀G",
      formulaNote: "G boyutsuz bir genlik oranıdır. Aynı yük koşullarında güç oranı G² olabilir; burada watt ölçülmez. Dijital kazancı ikiye katlamak +6,0206 dB verir, fakat algılanan gürlüğün mutlaka iki kat olduğu anlamına gelmez.",
    },
  ],
  lab: {
    intro: "Üç sekme bağımsızdır; her deney ilgili Sıfırla düğmesiyle başlar. Çevrimdışı ölçüm hoparlöre bağlı değildir. Dinlet açık kullanıcı isteğiyle başlar; ayar veya sekme değişimi sesi durdurur. Nota düğmeleri basılı tutulan piyano tuşlarını modellemez: belirlenmiş süreli bir notayı başlatır. Escape sesi hemen keser. Aşağıdaki fiziksel birimler saniye ve hertz; zarf, filtre oranı ve çıkış kazancı boyutsuzdur.",
    experiments: [
      {
        title: "Çizilen zarf gerçekten uygulanıyor mu?",
        predict: "Varsayılan zarfta A = 0,1 s, D = 0,2 s ve S = 0,5. Tuş 0,8 s tutulursa kazanç ne kadar süre 0,5 düzeyinde kalır? Bırakma sonrası R = 0,5 s daha geçince saat kaçı gösterir?",
        do: "01 · Zarfı biçimlendir sekmesinde Zarfı sıfırla. Kırılma tablosunu oku ve Zarfı çevrimdışı ölç düğmesine bas. İstersen 440 Hz ile dinlet; Hemen durdur ile programlı bitişi karşılaştır.",
        observe: "Noktalar (saniye; kazanç) olarak (0; 0), (0,1; 1), (0,3; 0,5), (0,8; 0,5), (1,3; 0) olur. Bırakıldığı andaki düzey 0,5; sıfıra ulaşma zamanı 1,3 s'dir. Çevrimdışı ölçümden sonra tabloya ölçülen kazançlar ve mutlak farklar eklenir. Uyumlu tarayıcıda küçük sayısal farklar beklenir; bütün ortamlarda tam sıfır veya aynı son basamak beklenmez.",
        explain: "Tepeye 0,1 saniyede ulaşırsın. Azalma da 0,2 saniye sürer. 0,3 ile 0,8 saniye arasında, yani yarım saniye boyunca kazanç 0,5 kalır. Bırakma evresini ekleyince toplam 1,3 saniye geçer. Çevrimdışı deneyde birim değerin kazanç düğümünden çıkışını ölçtüğün için zarfı doğrudan okuyabilirsin.",
      },
      {
        title: "Tepeye varmadan bırak",
        predict: "Yükselme 0,5 s sürerken kapı 0,2 s'de kapanırsa sönme 1'den mi, 0,5'ten mi, başka bir düzeyden mi başlar?",
        do: "Zarfı sıfırla, ardından Yükselirken bırak düğmesine bas. Noktaları ve kartları oku; Zarfı çevrimdışı ölç ile karşılaştır. Sonra tekrar Zarfı sıfırla ve yalnız Tuşun bırakılma zamanı değerini 0,2 s yap; bu ikinci düzeni de ölç.",
        observe: "Hazır ayarda A = 0,5 s ve bırakma 0,2 s: düzey 0,4; noktalar (0; 0), (0,2; 0,4), (0,7; 0). İkinci düzende A = 0,1 s, D = 0,2 s kalır; bırakma azalma aşamasına denk gelir ve düzey 0,75 olur. Bitiş yine 0,7 s'dir; tablo bu kez önce (0,1; 1) noktasını da içerir.",
        explain: "İlkinde 0,2/0,5 = 0,4. İkincisinde 1 − (1−0,5)(0,2−0,1)/0,2 = 0,75. Aynı bırakma ve sönme süreleri, farklı başlangıç düzeylerinden inen iki eğri üretir. Hazır ayar D, S ve R'yi koruduğu için deney başındaki sıfırlama önemlidir.",
      },
      {
        title: "Filtrenin kesiminde ne yarılanır?",
        predict: "Kesim 1.000 Hz iken 1.000 Hz sinüsün genliği 0,5'e mi düşer? Frekansı 2.000 Hz yapınca sinüs tamamen silinir mi?",
        do: "02 · Frekansları süz sekmesinde Filtreyi sıfırla ve Filtreyi çevrimdışı ölç düğmesine bas. Bu ölçüm hesap hızını 48.000 Hz'e getirir. İncelenen sinüs f değerini önce 2.000, sonra 5.000 Hz yapıp her birinde yeniden ölç; kesimi 1.000 Hz'de tut. Kuramı, Web Audio cevabını ve çıkış/giriş RMS oranını karşılaştır.",
        observe: "48 kHz'de 1.000 Hz için kuram 0,707107 / −3,0103 dB'dir. 2.000 Hz'de 0,240577 / −12,3749 dB; 5.000 Hz'de 0,037256 / −28,5761 dB okunur. Gerçek RMS oranı ve Web Audio cevabı bu değerlere yakın gelir; fark kartları tarayıcı hesap farkını gösterir. Filtre üst frekansları keskin biçimde sıfırlamaz.",
        explain: "Kesimde genliğin karesi yaklaşık 0,5'tir. Tablo bir sinüsün durağan cevabını verir; Dinletilecek dalga Testere olsa bile çevrimdışı ölçüm sinüs kullanır. Gerçek dinletme cihazın örnekleme hızını kullanabilir; karşılaştırmada Hesap örnekleme hızı kartını göz ardı etme.",
      },
      {
        title: "Oktav, hertz farkı değildir",
        predict: "MIDI numarasını 60'tan 72'ye çıkarınca frekansa 12 Hz mi eklenir? Aynı MIDI değerinde Sinüs yerine Kare seçmek nota frekansını değiştirir mi?",
        do: "03 · Notayı değiştir sekmesinde Notaları sıfırla. MIDI nota numarası sürgüsüyle 60, 61, 69 ve 72 değerlerini sırayla seç; frekansları ve alttaki nota tablosunu oku. 69'a dön, Sinüs ile Notayı dinlet; ardından Kare seçip yeniden dinlet. Sonunda Hemen durdur'a bas.",
        observe: "60 → 261,625565 Hz; 61 → 277,182631 Hz; 69 → 440 Hz; 72 → 523,251131 Hz. Do5 frekansı Do4'ün iki katıdır. Sinüs/Kare değişiminde frekans 440 Hz kalır; gerçek çıkış izi değişir ve RMS okumaları aynı olmak zorunda değildir. Nota 0,8 s'de bırakılır, 0,25 s sonra zarf sıfıra ulaşır; toplam 1,05 s.",
        explain: "Bir yarım ses çarpanı 2<sup>1/12</sup> ≈ 1,059463'tür; eşit hertz farkı yoktur. Dalga biçimi harmonik yapıyı, zarf kazancın zamanını değiştirir. Canlı RMS son 2.048 örneğe aittir ve zarf boyunca değişir; tek bir sabit değer beklenmez. Tarayıcının kare dalgası bant sınırlıdır.",
      },
    ],
  },
  wow: [
    { title: "On iki çarpma, tam iki kat", body: "Bir yarım ses yaklaşık %5,9463 frekans artışıdır. Bu artışı on iki kez toplamaz, oranı on iki kez çarparsın: (2<sup>1/12</sup>)¹² = 2. Do4–Do♯4 farkı yaklaşık 15,5571 Hz; La4–La♯4 farkı yaklaşık 26,1638 Hz'dir. Müzikal aralık eşitken hertz farkları eşit değildir." },
    { title: "−3 dB, yarım genlik değildir", body: "Bu filtrenin kesiminde oran 0,707106… ve dB değeri −3,0103'tür. Genlik tam yarıya inseydi 20log₁₀(0,5) ≈ −6,0206 dB olurdu. Kareli niceliğin yarıya inmesiyle genliğin yarıya inmesini ayırmak, ses ve elektronik ölçümlerinde aynı hatayı önler." },
    { title: "Bir saniyede 48.000 örnek, yarısı ölçümde", body: "Çevrimdışı filtre deneyi 48 kHz'de bir saniye üretir, son 24.000 giriş ve 24.000 çıkış örneğinin RMS'lerini oranlar. İlk yarım saniyeyi dışarıda tutmak başlangıç geçişinin etkisini azaltır. Bu, sonlu bir sayısal ölçümdür; sonsuz zamanlı durağan durumla özdeş olduğu iddia edilmez." },
  ],
  reasoning: [
    {
      "title": "Zarf tepedeyken dalga nerede?",
      "example": "İki zarftan biri 80 ms’de, öteki 320 ms’de doğrusal olarak yükseliyor. Taşıyıcılar başlangıçtan beri aynı hızla salınıyor.",
      "prompt": "80 ms’de iki kazancı hesapla. İlk zarfta kazancın 1 olması, dalganın o anda tam 1 değerini aldığını gösterir mi?",
      "model": "İlk kazanç 80/80 = 1, ikincisi 80/320 = 0,25. O anki dalga değeri taşıyıcının değeriyle bu kazancın çarpımıdır. Taşıyıcı sıfırdan geçiyorsa kazanç 1 olsa bile sonuç sıfırdır."
    }
  ],
  worked: {
    title: "Zarfın ortalama karesini hesapla",
    prompt: "Varsayılan A = 0,1 s, D = 0,2 s, S = 0,5, t<sub>g</sub> = 0,8 s, R = 0,5 s zarfının 1,3 saniyelik yaşamı boyunca ∫e(t)²dt ve RMS değerini bul. Bu hesap zarf içindir; 440 Hz taşıyıcının veya hoparlörün enerjisi değildir. Sayfa integral kartı göstermez; kırılma tablosundan yapılan bir ek hesaptır.",
    steps: [
      "Doğrusal bir parçada düzey p'den q'ya, τ saniyede gitsin: e(u) = p + (q−p)u/τ. Karesini 0…τ arasında integre edince ∫e²du = τ(p² + pq + q²)/3 çıkar. Kazanç boyutsuz olduğundan integralin birimi saniyedir.",
      "Yükselme 0 → 1, τ = 0,1 s: katkı 0,1/3 = 1/30 s. Azalma 1 → 0,5, τ = 0,2 s: katkı 0,2(1 + 0,5 + 0,25)/3 = 7/60 s.",
      "Sürdürme 0,3…0,8 s arasında 0,5 s sürer. Katkısı 0,5 s × (0,5)² = 1/8 s. Sönme 0,5 → 0, τ = 0,5 s: katkı 0,5 × 0,25/3 = 1/24 s.",
      "Topla: 1/30 + 7/60 + 1/8 + 1/24 = 19/60 s ≈ 0,316667 s. Toplam süre 13/10 s olduğundan ortalama kare (19/60)/(13/10) = 19/78 ≈ 0,243590 olur.",
      "Karekök al: RMS<sub>zarf</sub> = √(19/78) ≈ 0,493548. Zarfı sıfırla ile noktaları kontrol et. Çevrimdışı zarf ölçümü birim sabit kaynak kullandığından bu eğriyi üretir; sayfadaki hata kartı ise bütün zarf örneklerinin formüle en büyük mutlak farkını ölçer, bu integralin hatasını değil.",
    ],
    result: "Zarfın karesinin zaman integrali 19/60 s’dir. Bunu sesin toplam süresine bölüp karekök alırsan yaklaşık 0,494 bulursun. Son değer boyutsuzdur. Ekrandaki kazanç eğrisi aynı kaldığı hâlde hoparlörün ses ayarı değiştirilebildiği için bu sayı tek başına odadaki ses basıncını vermez.",
  },
  misconceptions: [
    { myth: "Sustain, sesin kaç saniye tutulacağını belirler.", truth: "S, kazanç düzeyidir. Süreyi Tuşun bırakılma zamanı belirler; kapı erken kapanırsa zarf S'ye hiç ulaşmayabilir. Varsayılanda S = 0,5, sürdürme aşamasının süresi ise 0,8 − 0,3 = 0,5 saniyedir; sayıların eşitliği yalnız bu ayara özgüdür." },
    { myth: "Filtre kesimin üstündeki bütün frekansları siler.", truth: "Buradaki gerçek ikinci dereceden dijital filtre kademeli zayıflatır. 1.000 Hz kesimde 2.000 Hz'in genlik oranı yaklaşık 0,240577'dir, sıfır değil. Bu özel Q'da kesim oranı 1/√2; farklı Q değerlerine aynı sayıyı otomatik uygulayamazsın." },
    { myth: "Aynı nota ve aynı çıkış kazancı, aynı gürlük demektir.", truth: "Dalga biçimleri farklı RMS ve harmonik dağılımlarına sahip olabilir. Zarfın hangi anında ölçtüğün de önemlidir. Kulak, hoparlör ve ortam frekanslara eşit tepki vermez; dijital kazanç algısal eşitlik veya ses basıncı kalibrasyonu değildir." },
    { myth: "Bir kare dalga seçince tarayıcı sonsuz yüksek harmonik üretir.", truth: "İdeal süreksiz kare dalganın Fourier serisi sonsuzdur. Tarayıcı osilatörü örnekleme sınırlarına uygun, bant sınırlı dalga üretir. Bu sayfa sonsuz bant genişliği olan bir fiziksel aygıtı modellemez." },
  ],
  glossary: [
    { term: "Osilatör", definition: "Belirlenmiş frekansta periyodik sinyal üreten bileşen. Burada tarayıcının sinüs, kare, testere ve üçgen kaynaklarıdır." },
    { term: "Zarf", definition: "Bir sinyalin kazancının zaman içindeki biçimi. Burada e(t), 0…1 aralığında parçalı doğrusal bir fonksiyondur." },
    { term: "ADSR", definition: "Yükselme, azalma, sürdürme ve sönme evreleri. A, D, R süre; S düzeydir. Erken bırakma evrelerden bazılarını kesebilir." },
    { term: "Kapı (gate)", definition: "Notanın tutulma durumunu temsil eden denetim. Kapanma zamanı burada bir sürgüyle önceden programlanır." },
    { term: "Kesim frekansı", definition: "Filtrenin geçişini tanımlayan frekans f_c. Bu sayfanın Q = 1/√2 seçiminde genlik oranının 1/√2 olduğu yerdir." },
    { term: "Biquad", definition: "Payı ve paydası ikinci dereceden olan dijital filtre. Önceki giriş ve çıkış örneklerini kullanır." },
    { term: "RMS", definition: "Örneklerin karelerinin ortalamasının karekökü. Aynı tür sinyallerin etkin genliklerini karşılaştırır; tek başına gürlük ölçüsü değildir." },
    { term: "Eşit tamperaman", definition: "Oktavı on iki eşit frekans oranına bölen akort. Bu sayfada La4 = 440 Hz referans alınır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü: sürekliden ayrığa",
    body: [
      "Zarf, parçalı fonksiyonlar ve integral için somut bir örnektir. Bırakma anında e(t) süreklidir; türev aynı olmak zorunda değildir. Bir notanın sinyali y(t) = V e(t)sin(2πft) biçimindeyse, kareli sinyal V²e(t)²sin²(2πft) içerir. Zarfın değişimi taşıyıcıya göre yavaşsa sin²'nin çevrim ortalamasını 1/2 alarak yaklaşık bir etkin değer hesabı yapabilirsin. Bu bir yaklaşım adımıdır; zarf RMS'sini doğrudan canlı çıkış RMS'si saymak değildir. Sayfadaki çıkış penceresi ayrıca bütün notayı değil son 2.048 örneği kapsar.",
      "Dijital filtrede diferansiyel denklemin yerini bir <strong>fark denklemi</strong> alır: a₀yₙ + a₁yₙ₋₁ + a₂yₙ₋₂ = b₀xₙ + b₁xₙ₋₁ + b₂xₙ₋₂. Karmaşık üstel bir giriş yerleştirince H(z) = (b₀ + b₁z⁻¹ + b₂z⁻²)/(a₀ + a₁z⁻¹ + a₂z⁻²) elde edilir; z = e<sup>2πif/fₛ</sup> birim çemberindeki büyüklük frekans kazancıdır. Buradaki katsayılar Web Audio standardındaki alçak geçiren filtreye aittir. Q'nun kodda −3,0103 dB yazılması tesadüf değildir: bu API, lowpass için doğrusal 1/√2 değerini 20log₁₀ dönüşümüyle alır; diğer filtre türlerine aynı birim kuralı genellenmez.",
    ],
    topics: ["Parçalı fonksiyon ve süreklilik", "İntegralle RMS", "Üstel ve logaritmik ölçek", "Fark denklemleri", "Z dönüşümü", "Dijital filtreler ve örnekleme"],
  },
  quiz: [
    { question: "A = 0,5 s, kapı kapanışı 0,2 s, R = 0,5 s: sönme hangi düzeyden başlar ve ne zaman biter?", options: ["1 düzeyinden; 1,0 s'de", "0,4 düzeyinden; 0,7 s'de", "0,5 düzeyinden; 0,5 s'de", "0 düzeyinden; 0,2 s'de"], answer: 1, explanation: "Kapı yükselmede kapanır: g = 0,2/0,5 = 0,4. R, kapanıştan sonra eklenir: 0,2 + 0,5 = 0,7 s. Tepeye ulaşmayı bekleyen ayrı bir aşama yoktur." },
    { question: "Bu filtrenin kesim frekansında |H| = 1/√2 ise doğru ifade hangisidir?", options: ["Genlik yarıya iner", "Genlik sıfır olur", "Genliğin karesi yarıya iner; oran yaklaşık −3,0103 dB'dir", "Her frekans aynı oranda zayıflar"], answer: 2, explanation: "(1/√2)² = 1/2; 20log₁₀(1/√2) ≈ −3,0103 dB. Bu sayfadaki sabit Q seçimi içindir; basınç veya güç ölçümü yaptığımız anlamına gelmez." },
    { question: "MIDI 60'tan 72'ye çıkmak, eşit tamperamanda frekansı nasıl değiştirir?", options: ["12 Hz ekler", "12 katına çıkarır", "İki katına çıkarır", "Frekans değişmez, yalnız kazanç artar"], answer: 2, explanation: "On iki yarım ses bir oktavdır: 2^(12/12) = 2. Sayfada 261,625565 Hz'den 523,251131 Hz'e çıkış bu oranı verir; gösterimdeki son basamaklar yuvarlanır." },
  ],
  next: [
    { href: "fourier-ses.html", title: "Fourier: Ses ve Örnekleme", why: "Tınıdaki bileşenleri ayrı ayrı kur; sonlu kayıtta frekans kutularını ve pencere etkisini incele." },
    { href: "duran-dalgalar.html", title: "Duran Dalgalar", why: "Elektronik osilatör yerine tel ve hava sütununda hangi frekansların seçildiğini gör." },
    { href: "integral.html", title: "İntegral: Birikim, Temel Teorem ve Uygulamalar", why: "Zarfın ortalama karesini alan ve birikim hesabıyla yeniden türet." },
    { href: "muzik-kurami-ve-akort.html", title: "Müzik Kuramı ve Akort: Harmonikler, Komalar ve Makam Perdeleri", why: "Sesten müziğe: harmonik dizi, aralıklar ve uyuşum, Pisagor ile eşit akort arasındaki koma ve makam müziğinin 53 komalık perde sistemi." },
  ],
  sources: [
    { title: "W3C · Web Audio API", url: "https://www.w3.org/TR/2021/REC-webaudio-20210617/", note: "§1.6 doğrusal AudioParam rampaları; §1.13.5 dijital filtre katsayıları ve fark denklemi; OfflineAudioContext ve osilatör modeli. Birincil teknik standart." },
    { title: "MDN · BiquadFilterNode.Q", url: "https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode/Q", note: "lowpass/highpass için Q'nun dB cinsinden yorumlanması; filtre türlerine göre değişen API anlamı." },
    { title: "UNSW Physics · Note names, MIDI numbers and frequencies", url: "https://newt.phys.unsw.edu.au/jw/notes.html", note: "Oktav, on iki eşit yarım ses, La4 = 440 Hz ve MIDI frekans bağıntısı; üniversite akustik kaynağı." },
    { title: "Bob Moog Foundation · Patching Sound", url: "https://moogfoundation.org/moogseum-explores-modular-synthesis-with-new-patching-sound-exhibit/", note: "Moogseum'un kendi sergisi: modüller, 1964–1970 erken sistemleri ve 1968 tarihli özgün aygıt. Tarih bölümünün müze kaydı." },
  ],
  revision: "Aralık 2026",
};
