window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sarkac"] = {
  moments: {
    "L/4": {
      at: 500,
      question: "Turkuaz çizgi alt uçtayken sarı çizgide niçin bir halka var?",
      description: "Soldaki uzun sarkaç karşı uca vardı. Sağdaki kısa sarkaç karşı ucu geçip başlangıcına döndü. Aynı sürede biri yarım, öteki tam salınım yaptı.",
    },
    "L": {
      at: 500,
      question: "Her iki çizgi de sıfırı geçtiği hâlde sayaçlar neden hâlâ sıfırda?",
      description: "Bilyeler sol uçta. Düşeyden yalnız bir yönde geçtiler. Bir tam salınım için geri dönüp sağ uca ulaşmaları gerekiyor.",
    },
  },
  slug: "sarkac",
  title: "Sarkaç: Zamanı Ölçen Salınım",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 25,
  tagline:
    "Sarkaç düşeyden iki kez geçince bir salınım tamamlanır mı? İki bilyenin izlerini oku, ip uzunluğunu değiştir ve dönüş süresini ölç.",
  hook:
    "Bir salıncağın altından her geçişte zil çalıyor. İlk iki ses arasında bir saniye var. Salıncağın bir gidip gelmesi de bir saniye mi sürüyor? Saati ne zaman başlatıp ne zaman durduracağına karar ver.",
  predict: "İki bilyeyi de sağ uçtan bıraktın. Sol bilye ilk kez başladığı yere döndüğünde sağdaki kaç tam salınım yapmış olur?",
  transfer: {
    prompt: "Sarkaçlı bir saat, küçük salınımlarda doğru zamanı gösteriyor. Aynı yerde sarkacın boyunu yüzde 21 uzatıp saati ayarlamadan çalıştırırsan gerçek 66 dakika sonunda kadranda kaç dakika ilerler?",
    answer: "Periyot uzunluğun kareköküyle orantılıdır. Boy 1,21 katına çıktığında her salınım 1,1 kat uzun sürer. Aynı sayıda salınımı saymak daha fazla zaman alacağından 66 gerçek dakikada saat yalnızca 60 dakika ilerler."
  },
  bigIdea:
    "Bir hareketin tekrarlanması için konumun yanında yönün de başlangıçtakiyle aynı olması gerekir. Küçük açılı salınımlarda periyot ip uzunluğunun kareköküyle orantılıdır. Serbestçe salınan ideal bir sarkaçta kütle bu süreyi değiştirmez.",
  story: [
    "Vincenzo Viviani’nin anlattığına göre genç Galileo, Pisa Katedrali’nde sallanan bir kandili nabzıyla zamanlamış. Öyküyü bir an için kendi deneyin gibi düşün. Kandil her dönüşte biraz daha kısa bir yay çiziyor. Bu yayı daha kısa sürede mi geçecektir? Yol kısalırken kandilin hızı da azalır. Galileo’nun 1602 tarihli bir mektubunda anlattığı deneylerin ilginç yanı burada. Küçük açılarda salınımın süresi, genlik değişse de hemen hemen aynı kalır. Saat yapımında işe yarayan bu özelliğe <strong>eşzamanlılık</strong> denir.",
    "1656'da Christiaan Huygens bu fikri bir makineye dönüştürdü. İlk sarkaçlı saatler, günde çeyrek saat kadar şaşan eski saatlerin hatasını günde on beş saniye civarına indirdi. Huygens daha ileri gitti: 1673'te yayımladığı <em>Horologium Oscillatorium</em>'da büyük açılarda eşzamanlılığın bozulduğunu kanıtladı ve topun bir <em>sikloit</em> eğrisi üzerinde salındığı, her genlikte tam eşzamanlı bir sarkaç tasarladı. Bir ip ve bir ağırlık, bilimin ilk hassas ölçüm aletlerinden birine dönüşmüştü.",
    "Sarkaç yalnızca saat değildir; aynı zamanda bir <strong>yerçekimi ölçeridir</strong>. Periyot g'ye bağlı olduğu için, aynı sarkaç dünyanın farklı yerlerinde farklı hızda tıklar. 1672'de Fransız Guyanası'ndaki Cayenne'de gözlem yapan Jean Richer, Paris'te ayarlı sarkaçlı saatinin günde iki dakikadan fazla geri kaldığını gördü. Bu fark, yerçekiminin enlemle değiştiğinin gözlemsel ipuçlarından biriydi. Sarkaç ile yaydaki küçük titreşimlerin denklemleri benzer biçimdedir. Birinde geri döndüren etkiyi yerçekimi, diğerinde yayın esnekliği sağlar.",
  ],
  core: [
    {
      heading: "Geri çağıran kuvvet",
      body:
        "Topu dengeden uzaklaştırdığında yerçekimi onu doğrudan aşağı çeker, ama ip gerilimi hareketi bir çember yayına hapseder. İşe yarayan kısım, yerçekiminin yay boyunca bileşenidir: <em>mg·sin θ</em>. Top yana çekilip bırakıldığında bu bileşen onu denge noktasına doğru hızlandırır. Top denge noktasında da hareketlidir ve o noktayı geçer.",
      formula: "F<sub>teğet</sub> = −mg·sin θ",
      formulaNote: "Eksi işareti kuvvetin daima açıyı küçültme yönünde olduğunu söyler.",
    },
    {
      heading: "Bir tepe ile bir sonraki tepe arasındaki süre",
      body:
        "Açı izindeki iki komşu tepenin arası bir periyottur. Bu süreyi hesaplamak için ip doğrultusuna dik kuvveti yaz. Newton’un ikinci yasasından mLθ″ = −mg sin θ elde edersin. Ağır bilye daha büyük bir kuvvetle çekilir ama aynı oranda daha zor ivmelenir. Bu yüzden kütle sadeleşir. Açıyı radyanla ölçtüğünde, küçük açılarda sin θ ≈ θ alabilirsin. Böylece θ″ = −(g/L)θ olur. Bilyeyi durgun hâlde bırakırsan çözüm θ(t) = θ₀ cos(√(g/L)t) biçimindedir. Kosinüsün içi 2π kadar ilerleyince bir sonraki tepeye varırsın.",
      formula: "T = 2π√(L/g)",
      formulaNote: "Aynı küçük açı ve yerçekiminde uzunluğu dört katına çıkarmak periyodu ikiye katlar. Kütleyi değiştirmek periyodu korur, fakat topun mekanik enerjisi değişir.",
    },
    {
      heading: "Enerjinin iki yüzü",
      body:
        "En yüksek noktada top bir an durur: bütün enerji potansiyeldir. En alt noktada hız en büyüktür: bütün enerji kinetiktir. Arada enerji sürekli biçim değiştirir ama toplamı sabit kalır. Sayfadaki enerji çubukları tam bu değiş tokuşu gösterir. Sönümü açtığında toplam çubuğun yavaşça eridiğini görürsün; enerji yok olmaz, havaya ısı olarak dağılır.",
      formula: "E = ½m(Lω)² + mgL(1 − cos θ)",
      formulaNote: "ω açısal hız; Lω topun çizgisel hızı. Potansiyel enerji en alt noktada sıfır alınmıştır.",
    },
    {
      heading: "Büyük açılarda formül nerede yanılır?",
      body:
        "sin θ ≈ θ yaklaşımı açı büyüdükçe kötüleşir; gerçek sarkaç formülün dediğinden daha <strong>yavaş</strong> salınır. 20°'de fark yüzde bir bile değildir, 45°'de yüzde dört, 90°'de yüzde on sekize çıkar. Tam çözüm elips integrali denen özel bir fonksiyon gerektirir; ama ilk düzeltme terimi işin özünü anlatır.",
      formula: "T ≈ T<sub>0</sub>·(1 + θ<sub>0</sub>²/16 + …)",
      formulaNote: "θ₀ radyan cinsinden başlangıç açısı. 45° için 1 + 0.039 ≈ 1.04, yani yüzde dört daha uzun periyot.",
    },
  ],
  lab: {
    intro:
      "Animasyonda küçük açı yaklaşımıyla iki izi yan yana karşılaştırdın. Şimdi aynı uzunlukları <strong>0,50 m</strong> ve <strong>2,00 m</strong> olarak sırayla dene. Buradaki model sinüsü olduğu gibi kullanıyor. Önce 15° ile ölç. Sonra serbest deneyde başlangıç açısını 45° yapıp ölçümü tekrarla. <strong>Ölçülen periyot</strong> için bilyenin düşeyden aynı yönde iki geçişi arasındaki süreye bakıyoruz. İlk ölçüm yaklaşık iki salınım sonra görünür. <strong>Fark</strong> kutusundan ölçümün <strong>Formül T₀</strong> değerini yüzde kaç aştığını oku.",
    experiments: [
      {
        title: "Kütle gerçekten önemsiz mi?",
        predict: "Kütleyi 0,5 kg yerine 5 kg seçersen ölçülen periyot artar mı, azalır mı, aynı mı kalır?",
        do: "İp boyunu 1 m, açıyı 20°, kütleyi 0,5 kg seç. Birkaç salınım bekleyip periyodu kaydet. Kütleyi 5 kg yap, sıfırla ve yeniden ölç.",
        observe: "Her iki ölçümde de 2,021 s bulursun. Küçük açı formülü 2,006 s verir. Yaklaşık %0,77 farkın nedeni başlangıç açısı. Toplam enerji ise ağır bilyede on katına çıkar.",
        explain: "Yerçekimi kuvveti kütleyle orantılı, ivmeye direnç de kütleyle orantılı; ikisi sadeleşir. Serbest düşmede neden aynı anda düştüklerini hatırla.",
      },
      {
        title: "İpi dört kat uzatırsan ne olur?",
        predict: "İpi 0,50 m’den 2,00 m’ye uzattığında bir tam salınımın süresi kaç katına çıkar?",
        do: "<a href='#sarkac-atolyesi'>Sarkaç atölyesinde tahminini kaydet</a>. İki sarkacı da Dünya’da, 15° başlangıç açısı ve sönümsüz hareketle ölç. İkinci süreyi birinciye bölüp tahmininle karşılaştır.",
        observe: "15° açıyla kısa ipte 1,425 s, uzun ipte 2,849 s ölçersin. İki sürenin oranı yaklaşık 2. İki katı hesaplarken son basamakta görülen fark, ekrandaki sayıların yuvarlanmasından gelir.",
        explain: "Periyot L'nin kendisiyle değil kareköküyle büyür. √4 = 2 olduğu için dört kat uzunluk iki kat süre demektir.",
      },
      {
        title: "Ay'da sarkaçlı saat",
        predict: "Aynı sarkacı Ay'a götürürsen (g = 1.62 m/s²) periyot kaç katına çıkar? Tahminini √(9.81/1.62) ile karşılaştır.",
        do: "L = 1.00 m, θ₀ = 20° ile Dünya'da ölç. Yerçekimi menüsünden Ay'ı seç ve sıfırla; sonra aynısını Jüpiter'le yap.",
        observe: "Dünya'da 2.021 s, Ay'da 4.974 s, Jüpiter'de 1.272 s; Fark üçünde de +0.77 %. Ay'da salınım ağır çekimde gibi görünür; hız vektörü de kısalır.",
        explain: "g paydada ve karekök içinde: yerçekimi 9.81/1.62 ≈ 6.06 kat azalınca periyot √6.06 ≈ 2.46 kat uzar. Ölçümlerin oranı da 2.46'dır, çünkü 20°'lik genliğin düzeltme çarpanı her gezegende aynıdır. Sarkaçlı saat Ay'da günde saatlerce geri kalırdı.",
      },
      {
        title: "Küçük açı nerede biter?",
        predict: "θ₀ = 10°, 45° ve 90° için <strong>Fark</strong> kutusunda hangi yüzdeleri bekliyorsun? Formül yukarı mı, aşağı mı yanılır?",
        do: "Sönüm kapalıyken sırayla 10°, 45° ve 90° başlangıç açılarını dene; her seferinde birkaç salınım bekleyip farkı oku.",
        observe: "+0.19 %, +4.00 % ve +18.03 %. Gerçek periyot hep formülden uzundur; 90°'de kesikli çizgiler kırmızı eğrinin yukarı yönlü geçişlerine artık oturmaz, her salınımda yaklaşık 0.36 s kayar.",
        explain: "sin θ, θ'dan küçüktür; geri çağıran kuvvet formülün varsaydığından zayıftır, top daha tembel döner. Düzeltme terimi θ₀²/16 bunu nicel olarak verir: 10°'de % 0.19, 45°'de % 3.9. 90°'de ise yalnız % 15.4 verir; kalan farkı serinin sonraki terimleri kapatır.",
      },
    ],
  },
  wow: [
    {
      title: "Bir metreyi bir saniyeden türetebilir misin?",
      body:
        "1790’da Fransa’da tartışılan uzunluk ölçülerinden biri, yarım salınımı bir saniye süren sarkacın boyuydu. Formüle T = 2 s yaz. Yerçekimi ivmesini 9,81 m/s² alınca L = g/π² ≈ 0,994 m elde edersin. Bir metreden yalnızca 6 mm kısa. Peki aynı tarifi başka bir enlemde uygularsan ne olur? Yerçekimi ivmesindeki küçük fark cetveline de yansır.",
    },
    {
      title: "Dünya'nın döndüğünü gösteren ip",
      body:
        "1851'de Léon Foucault, Paris Panthéon'unun kubbesine 67 metrelik bir tele 28 kilogramlık bir top astı. Salınım düzlemi saatte 11 derece dönüyordu. Düzlemi döndüren sarkaç değil, altındaki yer kürenin dönüşüydü: kutupta bir tam tur bir gün sürerdi, Paris'in enleminde yaklaşık 32 saat sürüyordu. İnsanlık ilk kez Dünya'nın dönüşünü gökyüzüne bakmadan, bir odanın içinde gördü.",
    },
    {
      title: "Günde iki buçuk dakika, basık bir gezegen",
      body:
        "Richer'nin Cayenne'de geri kalan saati, ekvatora yakın yerlerde yerçekiminin biraz daha zayıf olduğunu söylüyordu. Bir yerde salınımı ölçmek yerel yerçekimini verir. Gezegenin biçimine ilişkin çıkarım yapmak için farklı enlemlerdeki ölçümleri ve Dünya’nın dönüşünü birlikte değerlendirmek gerekir.",
    },
  ],
  worked: {
    title: "Bir saniye hangi iki anın arası?",
    prompt:
      "İpi 1 m olan bir sarkacı Dünya’da 20° açıdan bırak. Önce g = 9,81 m/s² ile küçük açı periyodunu hesapla, ardından ölçümle karşılaştır. Son olarak bir saniyede tam bir salınım yapacak sarkacın küçük açı modelindeki boyunu bul.",
    steps: [
      "Formülde L/g = 1/9,81 ≈ 0,1019 s². Karekök aldığında birimin saniyeye dönüştüğünü kontrol et.",
      "√0,1019 ≈ 0,3193. Bunu 2π ile çarpınca T ≈ 2,006 s çıkar. Düşeyden art arda iki geçişin arası yaklaşık 1,003 s. İlk geçiş sağa, ikincisi sola olduğu için bu yalnız yarım salınım.",
      "Büyük açı düzeltmesini ekle: θ₀ = 20° = 0.349 rad için θ₀²/16 = 0.0076, yani T ≈ 2.006 s × 1.0076 ≈ 2.021 s. Sayfa 2.021 s ölçer, Fark kutusu +0.77 % gösterir; serinin sonraki terimi (11θ₀⁴/3072) yalnızca 0.0001 s ekler.",
      "Bu kez tam salınımı bir saniyeye indir. T = 1 s koyduğunda L = gT²/(4π²) ≈ 9,81/39,48 m ≈ 0,248 m. Yarım salınımı bir saniye süren sarkaçla boylarını karşılaştır.",
      "Sayfada dene: kaydırıcı 0.05 m'lik adımlarla ilerlediği için L = 0.25 m ve θ₀ = 5° seç. Formül T₀ kutusu 1.003 s, ölçülen periyot 1.004 s gösterir (Fark +0.05 %); 20°'de ise 1.011 s'ye çıkar.",
    ],
    result:
      "Bir metrelik sarkacın küçük açı periyodu 2,006 s’dir. Aynı sarkaç 20°’den bırakıldığında turu yaklaşık 2,021 s sürer. Süreyi denge noktasından başlatıyorsan topun oradan aynı yönde yeniden geçmesini bekle. Ters yöndeki ilk geçiş yalnızca yarım turdur. Aynı küçük açıda uzunluğu 25 cm’ye indirmek tam turun süresini yarıya indirir.",
  },
  misconceptions: [
    {
      myth: "Ağır top daha hızlı salınır.",
      truth:
        "Periyot formülünde kütle yoktur. Daha büyük kütle daha büyük kuvvet görür ama o kadar da zor ivmelenir. Sayfada kütleyi on katına çıkar ve birkaç salınım bekle; ölçülen periyot yine aynı değeri gösterir.",
    },
    {
      myth: "T = 2π√(L/g) her açıda tam doğrudur.",
      truth:
        "Bu bir küçük açı yaklaşımıdır. 20°'ye kadar hata yüzde birin altında kalır; 90°'de periyot formülün dediğinden yüzde on sekiz uzundur. Formülün sınırlarını bilmek onu bilmek kadar önemlidir.",
    },
    {
      myth: "En alt noktada top anlık olarak durur.",
      truth:
        "Tam tersi: en alt noktada hız en büyüktür, sıfır olan teğet ivmedir. Top uç noktalarda durur; teğet ivme de orada en büyüktür. Hız vektörünün uzunluğunu izleyerek bunu doğrula.",
    },
    {
      myth: "İp her an aynı kuvvetle gerilir.",
      truth:
        "Gerilim açıyla değişir; en alt noktada hem ağırlığı taşır hem de topu çember üzerinde tutmak için ek kuvvet uygular. 45°'den bırakılan bir sarkaçta alt noktadaki gerilim ağırlığın yaklaşık 1.6 katıdır.",
    },
  ],
  glossary: [
    { term: "Periyot (T)", definition: "Bir tam gidiş-dönüşün süresi; saniye ile ölçülür." },
    { term: "Frekans (f)", definition: "Saniyedeki salınım sayısı, f = 1/T; birimi hertz." },
    { term: "Genlik", definition: "Denge noktasından en büyük uzaklaşma; sarkaçta başlangıç açısı θ₀." },
    { term: "Basit harmonik hareket", definition: "Geri çağıran kuvvetin yer değiştirmeyle orantılı olduğu hareket; konum zamanla sinüs gibi değişir." },
    { term: "Küçük açı yaklaşımı", definition: "Radyan cinsinden küçük θ için sin θ ≈ θ alınması; sarkacı harmonik salınıcıya dönüştüren adım." },
    { term: "Sönüm", definition: "Hava direnci ve sürtünmenin salınım enerjisini zamanla ısıya çevirmesi; sönüm hızla orantılıysa (sayfadaki model) genlik üstel biçimde azalır." },
    { term: "Eşzamanlılık (izokronizm)", definition: "Periyodun genlikten bağımsız olması; sarkacı saat yapan, basit sarkaçta yalnız küçük açılarda yaklaşık, sikloit sarkaçta tam geçerli özellik." },
    { term: "Açısal hız (ω)", definition: "Açının değişim hızı, rad/s. Topun çizgisel hızı v = Lω." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede sarkaç bir formüldür; üniversitede (önce <strong>Fizik I</strong>'de, sonra <strong>Diferansiyel Denklemler</strong> dersinde) bir <strong>diferansiyel denklem</strong>: θ'' + (g/L)·sin θ = 0. Bu denklemin temel fonksiyonlarla yazılan bir çözümü yoktur; büyük açılarda periyot elips integralleriyle, bilgisayarda ise tam bu sayfanın yaptığı gibi 1/240 saniyelik adımlarla, dördüncü mertebe Runge–Kutta (RK4) yöntemiyle sayısal olarak bulunur. Sönüm ve dışarıdan itme eklendiğinde <em>rezonans</em> ortaya çıkar: salıncağı doğru anda itmekle bir radyonun tek bir istasyonu seçmesi aynı matematiktir.",
      "İkinci sarkacı birincinin ucuna astığında ise bambaşka bir dünyaya girersin: çift sarkaç, büyük açılarda başlangıç koşullarına aşırı duyarlı <strong>kaotik</strong> bir sistemdir. Aynı denklemler kuantum mekaniğinde harmonik salınıcı olarak, elektronikte LC devresi olarak, moleküllerde bağ titreşimi olarak karşına çıkar. Bu bir rastlantı değildir: kararlı bir dengenin yakınında potansiyel enerji hemen her zaman bir parabole benzer, bu yüzden küçük salınımlar harmoniktir.",
    ],
    topics: ["Diferansiyel denklemler", "Faz uzayı", "Sönümlü ve sürülen salınıcı", "Rezonans", "Kaos ve çift sarkaç", "Lagrange mekaniği"],
  },
  quiz: [
    {
      question: "Bir sarkacın periyodunu iki katına çıkarmak için ne yapmalısın?",
      options: ["Kütleyi iki katına çıkarmak", "Uzunluğu iki katına çıkarmak", "Uzunluğu dört katına çıkarmak", "Başlangıç açısını iki katına çıkarmak"],
      answer: 2,
      explanation: "T, L'nin kareköküyle orantılıdır; iki kat periyot için dört kat uzunluk gerekir. Kütle denklemde yoktur, küçük açılarda genlik de etkisizdir.",
    },
    {
      question: "Sarkaç en alt noktadan geçerken hangisi doğrudur?",
      options: ["Hız sıfır, ivme en büyük", "Hız en büyük, teğet ivme sıfır", "Hem hız hem ivme sıfır", "Potansiyel enerji en büyük"],
      answer: 1,
      explanation: "Alt noktada geri çağıran kuvvet sıfırdır (sin 0 = 0), bu yüzden teğet ivme sıfırdır; ama top en hızlı oradadır ve enerji tümüyle kinetiktir.",
    },
    {
      question: "Aynı sarkaç Ay'a götürülürse (g altı kat küçük) periyodu yaklaşık kaç kat olur?",
      options: ["Altı kat", "Yaklaşık 2.45 kat", "Değişmez", "Altıda bir"],
      answer: 1,
      explanation: "g paydada ve karekök içindedir: √6 ≈ 2.45. Sayfada Yerçekimi g menüsünden Ay'ı seçip ölç: oran 2.46 çıkar, çünkü 9.81/1.62 tam 6 değil, 6.06'dır.",
    },
  ],
  next: [
    { href: "cift-sarkac.html", title: "Çift Sarkaç", why: "Bir sarkaç daha ekle; düzenli salınımın nasıl kaosa dönüştüğünü gör." },
    { href: "yay-kutle.html", title: "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans", why: "Aynı sinüs dalgası, bu kez bir yayda: Hooke yasası ve basit harmonik hareketin öteki yüzü." },
    { href: "serbest-dusme.html", title: "Serbest Düşme: Galileo'dan Limit Hıza", why: "Kütlenin periyotta neden görünmediğinin kökü: her cisim aynı ivmeyle düşer." },
    { href: "dairesel-hareket.html", title: "Dairesel Hareket — Merkezcil Kuvvet", why: "Topu çember üzerinde tutan ip gerilimi ve merkezcil kuvvet." },
  ],
  sources: [
    { title: "OpenStax · University Physics Vol. 1, 15.4 Pendulums", url: "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums", note: "Basit ve fiziksel sarkaç, küçük açı yaklaşımı ve örnek problemler (İngilizce, açık ders kitabı)." },
    { title: "PhET · Sarkaç Laboratuvarı", url: "https://phet.colorado.edu/tr/simulations/pendulum-lab", note: "Uzunluk, kütle ve yerçekimini değiştirebildiğin bir başka simülasyon; ölçümlerini karşılaştır." },
    { title: "HyperPhysics · Large Amplitude Pendulum", url: "http://hyperphysics.phy-astr.gsu.edu/hbase/pendl.html", note: "Büyük açıda periyodun elips integrali ve serisi; açıyı girip küçük açı formülüyle karşılaştıran bir hesaplayıcı (İngilizce)." },
    { title: "Wikipedia · Pendulum", url: "https://en.wikipedia.org/wiki/Pendulum", note: "Tarihçe bölümü: Viviani'nin anlattığı kandil, Galileo'nun 1602 mektubu, Huygens'in 1656 saati ve 1673 kitabı, Richer'in Cayenne ölçümü, Foucault 1851 ve saniye sarkacı (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
