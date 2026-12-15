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
  reading: {
    question: "Bir tam salınımı ölçmek için kaç zil duymalısın?",
    intro: "Bir salıncağın tam ortadan her geçişinde zil çalıyor. İlk iki zil arasında bir saniye var. O sırada salıncak hangi yöne gidiyor? Okun ucunu izle.",
    lens: "Bu kez iki bilyeyi de sağ uçtan bırakıyoruz. Soldaki ilk kez sağ uca dönene kadar sağdakinin oraya kaç kez döndüğünü say.",
    takeaway: "Bir tam salınımı ölçmek için aynı noktadan aynı yönde art arda iki geçişi eşleştir. Aynı yerde, küçük açılarda ipin boyunu dört katına çıkarırsan salınım süresi iki katına çıkar."
  },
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
    "Bir salıncağı kendi hâline bıraktığında her seferinde biraz daha kısa bir yay çizer. Peki gidip gelmesi de giderek kısalır mı? Yol kısalırken hızı da azalır. Küçük açılarda bu iki etki birbirini neredeyse dengeler. Salıncağın ne kadar açıldığına <strong>genlik</strong>, bir tam gidiş dönüşün süresine <strong>periyot</strong> denir.",
    "Vincenzo Viviani’nin anlattığına göre genç Galileo, Pisa Katedrali’nde sallanan bir kandilin salınımlarını nabzıyla ölçmüş. Sen de bir geçişi saymak yerine on tam salınımın süresini ölçüp ona bölebilirsin. Böylece saati biraz geç durdurmanın tek bir salınım için hesapladığın süreye etkisi azalır.",
    "Bir saat için asıl önemli olan, genlik değişse de her salınımın aynı süreyi almasıdır. Buna <strong>eşzamanlılık</strong> denir. Christiaan Huygens 1656’da sarkaçlı saati tasarladı. Peki saatin sarkacını daha geniş bir açıdan bıraktığında bu düzen ne ölçüde korunur?",
  ],
  core: [
    {
      heading: "Bilye ortada neden durmaz?",
      body:
        "Bilyeyi sağa çekip bırak. Ağırlığı hep aşağı doğru etki eder. Gergin ip bilyeyi bir çember yayı üzerinde tutar. Ağırlığın bu yaya teğet bileşeni bilyeyi ortaya doğru hızlandırır. Tam ortada bu bileşen sıfırdır ama bilye o ana kadar hız kazanmıştır. Karşı tarafa tırmanırken yavaşlar.",
      formula: "F<sub>teğet</sub> = −mg·sin θ",
      formulaNote: "m bilyenin kütlesi, g yerçekimi ivmesi, θ ipin düşeyle yaptığı açıdır. Sağı pozitif seçersen sağdaki bilyeyi sola çeken kuvvetin işareti eksi olur.",
    },
    {
      heading: "İki tepe arasında ne kadar zaman var?",
      body:
        "Açı grafiğindeki her tepe, bilyenin sağ uçta yön değiştirdiği bir anı gösterir. Bir tepeden bir sonraki tepeye kadar geçen süre bir periyottur. İpin boyunu (L) dört katına çıkarırsan süre iki katına çıkar. Çünkü küçük açılarda süre, uzunluğun kareköküyle orantılıdır.",
      further: "Bilyenin yay boyunca ivmesi Lθ″ olur. Burada θ″ açının zamana göre ikinci türevi, yani açısal ivmedir. Newton’un ikinci yasasına göre mLθ″ = −mg sin θ. Kütle iki tarafta sadeleşir. Açıyı radyanla ölçüp küçük açılarda sin θ ≈ θ yazarsan θ″ ≈ −(g/L)θ bulursun. Bu modelde bilyeyi θ₀ açısında durgun hâlde bıraktığında θ(t) = θ₀ cos(√(g/L) t) olur. Kosinüsün içi 2π kadar ilerleyince aynı tepeye dönersin. Dolayısıyla √(g/L) T₀ = 2π.",
      formula: "T₀ = 2π√(L/g)",
      formulaNote: "T₀ küçük açı modelinin verdiği süredir. L’yi metre, g’yi m/s² cinsinden yazarsan süreyi saniye cinsinden bulursun. Ağır bilye daha büyük bir kuvvetle çekilir ama onu hızlandırmak da aynı oranda güçtür. Bu yüzden kütle formülde yer almaz.",
    },
    {
      heading: "Enerjinin iki yüzü",
      body:
        "En alt noktayı sıfır yüksekliği seç. Bilye uçta bir an durduğunda mekanik enerjisinin tamamı potansiyel enerjidir. Ortadan geçerken tamamı kinetik enerjiye dönüşür. Sönüm kapalıyken bir çubuk kısaldıkça öteki aynı miktarda uzar. Sönümü açarsan toplam mekanik enerji azalır. Enerjinin bir kısmı sürtünmeyle çevreye aktarılır.",
      formula: "E = ½m(Lω)² + mgL(1 − cos θ)",
      formulaNote: "ω açının değişim hızıdır. Lω bilyenin yay boyunca hızını verir. İlk terim kinetik, ikinci terim potansiyel enerjidir.",
    },
    {
      heading: "Büyük açılarda formül nerede yanılır?",
      body:
        "Bilyeyi daha yüksekten bıraktığında salınımın süresi uzar. Küçük açı formülünün verdiği süreye göre fark 20°’de yüzde birin altında kalır. 45°’de yüzde dörde, 90°’de yüzde on sekize çıkar. Aşağıdaki düzeltme, başlangıç açısı iki katına çıktığında küçük farkların neden yaklaşık dört katına çıktığını gösterir.",
      formula: "T ≈ T<sub>0</sub>·(1 + θ<sub>0</sub>²/16 + …)",
      formulaNote: "θ₀ başlangıç açısının radyan cinsinden değeridir. 45° için θ₀ ≈ 0,785 ve θ₀²/16 ≈ 0,039 olur. Bu ilk düzeltmeye göre periyot yaklaşık %3,9 uzar.",
    },
  ],
  lab: {
    intro:
      "İki sarkacın izlerini küçük açı modelinde karşılaştırdın. Şimdi <strong>0,50 m</strong> ve <strong>2,00 m</strong> uzunlukları 15°’de sırayla dene. Bu deneyde model, açının sinüsünü doğrudan kullanıyor. Saat, bilyenin ortadan aynı yönde art arda iki geçişi arasındaki süreyi ölçüyor. Sonra serbest deneyde açıyı 45° yap. <strong>Ölçülen periyot</strong> ile <strong>Formül T₀</strong> arasındaki yüzde fark nasıl değişti?",
    experiments: [
      {
        title: "Kütle gerçekten önemsiz mi?",
        predict: "Kütleyi 0,5 kg yerine 5 kg seçersen ölçülen periyot artar mı, azalır mı, aynı mı kalır?",
        do: "İp boyunu 1 m, açıyı 20°, kütleyi 0,5 kg seç. Birkaç salınım bekleyip periyodu kaydet. Kütleyi 5 kg yap, sıfırla ve yeniden ölç.",
        observe: "Her iki ölçümde de 2,021 s bulursun. Küçük açı formülü 2,006 s verir. Yaklaşık %0,77 farkın nedeni başlangıç açısı. Toplam enerji ise ağır bilyede on katına çıkar.",
        explain: "Ağırlık da bilyenin ivmelenmeye gösterdiği direnç de on katına çıkar. Aynı açıda iki bilyenin ivmesi eşit kalır.",
      },
      {
        title: "İpi dört kat uzatırsan ne olur?",
        predict: "İpi 0,50 m’den 2,00 m’ye uzattığında bir tam salınımın süresi kaç katına çıkar?",
        do: "<a href='#sarkac-atolyesi'>Sarkaç atölyesinde tahminini kaydet</a>. İki sarkacı da Dünya’da, 15° başlangıç açısı ve sönümsüz hareketle ölç. İkinci süreyi birinciye bölüp tahmininle karşılaştır.",
        observe: "15° açıyla kısa ipte 1,425 s, uzun ipte 2,849 s ölçersin. İki sürenin oranı yaklaşık 2. İki katı hesaplarken son basamakta görülen fark, ekrandaki sayıların yuvarlanmasından gelir.",
        explain: "İki ipin uzunluklarının oranı 4. Sürelerin oranıysa bunun karekökü, yani 2.",
      },
      {
        title: "Ay’da sarkaçlı saat",
        predict: "Aynı sarkacı Ay’a götürürsen (g = 1,62 m/s²) periyot kaç katına çıkar?",
        do: "L = 1,00 m ve θ₀ = 20° seç. Önce Dünya’da ölç. Yerçekimi menüsünden sırayla Ay’ı ve Jüpiter’i seçip ölçümü tekrarla.",
        observe: "Dünya’da 2,021 s, Ay’da 4,974 s, Jüpiter’de 1,272 s ölçersin. Her üçünde de ölçülen periyot küçük açı formülünün verdiği süreden yaklaşık %0,77 daha uzun.",
        explain: "Ay’daki süreyi Dünya’dakine bölersen 4,974/2,021 ≈ 2,46 bulursun. Formülde g paydada ve karekök içinde olduğu için beklenen oran √(9,81/1,62) ≈ 2,46. İki yerde de başlangıç açısı aynı olduğundan açı düzeltmesi oranda sadeleşir.",
      },
      {
        title: "Küçük açı nerede biter?",
        predict: "θ₀ = 10°, 45° ve 90° için <strong>Fark</strong> kutusunda hangi yüzdeleri bekliyorsun? Formül yukarı mı, aşağı mı yanılır?",
        do: "Dünya’da ipi 1 m seç, sönümü kapat. Sırayla 10°, 45° ve 90° başlangıç açılarını dene. Her seferinde birkaç salınım bekleyip farkı oku.",
        observe: "Ölçtüğün süreler formülün verdiği değeri sırasıyla %0,19, %4,00 ve %18,03 aşar. 90°’de her salınım için yaklaşık 0,36 saniye daha beklersin.",
        explain: "Açı büyüdükçe bilyeyi ortaya çeken kuvvet küçük açı modelinin öngördüğünden daha zayıf kalır. θ₀²/16 düzeltmesi 10°’de %0,19, 45°’de %3,9, 90°’de %15,4 verir. Büyük açılarda tek düzeltme terimi yetersiz kalır.",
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
      title: "Dünya’nın döndüğünü gösteren ip",
      body:
        "1851’de Léon Foucault, Paris’teki Panthéon’un kubbesinden 67 metrelik bir telle 28 kilogramlık bir top sarkıttı. Yerde bir işaret koyduğunu düşün. Bir saat sonra salınım doğrultusuyla işaretin arasında yaklaşık 11° fark görürdün. Dünya döndükçe salınım düzlemi de zemine göre yön değiştirir. Bir tam dönüşün süresi Paris’te yaklaşık 32 saattir.",
    },
    {
      title: "Günde iki buçuk dakika, basık bir gezegen",
      body:
        "Jean Richer, Paris’te ayarladığı sarkaçlı saatin Ekvator’a yakın Cayenne’de her gün iki dakikadan fazla geri kaldığını gördü. Hangi büyüklük değişmiş olabilir? Aynı sıcaklıkta ve aynı uzunlukta salınım süresinin uzaması, yerel yerçekimi ivmesinin daha küçük olduğuna işaret eder. Dünya’nın biçimi hakkında çıkarım yapmak için farklı enlemlerdeki ölçümleri ve Dünya’nın dönüşünü birlikte değerlendirmek gerekir.",
    },
  ],
  worked: {
    title: "Bir saniye hangi iki anın arası?",
    prompt:
      "İpi 1 m olan bir sarkacı Dünya’da 20° açıdan bırak. Önce g = 9,81 m/s² ile küçük açı periyodunu hesapla, ardından ölçümle karşılaştır. Son olarak bir saniyede tam bir salınım yapacak sarkacın küçük açı modelindeki boyunu bul.",
    steps: [
      "Formülde L/g = 1/9,81 ≈ 0,1019 s². Karekök aldığında birimin saniyeye dönüştüğünü kontrol et.",
      "√0,1019 ≈ 0,319. Bunu 2π ile çarpınca T₀ ≈ 2,006 s çıkar. Bilyeyi sağ uçtan bırakırsan önce sola, sonra sağa geçer. Aradaki 1,003 s yalnızca yarım salınımdır.",
      "20° yaklaşık 0,349 radyandır. İlk düzeltme θ₀²/16 ≈ 0,0076 verir. Süreyi düzelttiğinde 2,006 s × 1,0076 ≈ 2,021 s bulursun. Deneyde de 2,021 s ölçülür. Ekrandaki %0,77 fark, süreler yuvarlanmadan önce hesaplanır.",
      "Bu kez tam salınımı bir saniyeye indir. T = 1 s koyduğunda L = gT²/(4π²) ≈ 9,81/39,48 m ≈ 0,248 m. Yarım salınımı bir saniye süren sarkaçla boylarını karşılaştır.",
      "Kaydırıcı 0,05 m’lik adımlarla ilerliyor. Bulduğun değere en yakın uzunluğu (0,25 m) ve 5° başlangıç açısını seç. Formül 1,003 s, ölçüm 1,004 s verir. Açıyı 20° yapınca ölçülen süre 1,011 s’ye çıkar.",
    ],
    result:
      "Bir metrelik sarkacın küçük açı periyodu 2,006 s’dir. Aynı sarkaç 20°’den bırakıldığında turu yaklaşık 2,021 s sürer. Süreyi denge noktasından başlatıyorsan topun oradan aynı yönde yeniden geçmesini bekle. Ters yöndeki ilk geçiş yalnızca yarım turdur. Aynı küçük açıda uzunluğu 25 cm’ye indirmek tam turun süresini yarıya indirir.",
  },
  misconceptions: [
    {
      myth: "Ağır top daha hızlı salınır.",
      truth:
        "Kütleyi on katına çıkardığında ağırlık da aynı oranda büyür. Bilyenin ivmesi değişmez. Sönümü kapatıp kütleyi değiştirerek periyodu ve toplam enerjiyi karşılaştır. Hangisi on katına çıktı?",
    },
    {
      myth: "T = 2π√(L/g) her açıda tam doğrudur.",
      truth:
        "Bu formül küçük açı yaklaşımıdır. 20°’ye kadar fark yüzde birin altında kalır. 90°’de ise salınım, formülün verdiği süreden yaklaşık yüzde on sekiz daha uzun sürer.",
    },
    {
      myth: "En alt noktada top anlık olarak durur.",
      truth:
        "Bilye en alt noktada en hızlıdır. O anda teğet ivme sıfırdır ama yönü değiştiği için merkeze doğru ivmesi vardır. Bilye yalnızca iki uçta bir an durur.",
    },
    {
      myth: "İp her an aynı kuvvetle gerilir.",
      truth:
        "En alt noktada ip, ağırlığı dengelemenin yanı sıra bilyenin yörüngesini eğmek için de kuvvet uygular. 45°’den bırakılan bir sarkaçta bu noktadaki gerilim ağırlığın yaklaşık 1,6 katıdır.",
    },
  ],
  glossary: [
    { term: "Periyot (T)", definition: "Bir tam salınımın süresi. Birimi saniyedir." },
    { term: "Frekans (f)", definition: "Saniyedeki tam salınım sayısı. Birimi hertzdir ve f = 1/T bağıntısıyla hesaplanır." },
    { term: "Genlik", definition: "Denge noktasından en büyük sapma. Başlangıçta duran bir sarkaçta genlik, bırakma açısının büyüklüğüdür." },
    { term: "Basit harmonik hareket", definition: "Geri çağıran kuvvetin denge noktasından uzaklıkla doğru orantılı olduğu salınım." },
    { term: "Küçük açı yaklaşımı", definition: "Radyan cinsinden küçük bir θ açısı için sin θ yerine yaklaşık olarak θ yazmak." },
    { term: "Sönüm", definition: "Sürtünme gibi etkilerin salınımın mekanik enerjisini zamanla azaltması." },
    { term: "Eşzamanlılık (izokronizm)", definition: "Genlik değiştiğinde periyodun aynı kalması. Basit sarkaç küçük açılarda yaklaşık olarak bu özelliği gösterir." },
    { term: "Açısal hız (ω)", definition: "Açının zamana göre değişim hızı. Birimi rad/s’dir. Bilyenin yay boyunca hızı v = Lω olur." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Küçük açı yaklaşımını kaldırırsan sönümsüz hareketin denklemi θ″ + (g/L) sin θ = 0 olur. Periyodu hesaplamanın bir yolu <strong>eliptik integral</strong> kullanmaktır. Buradaki deney başka bir yol izliyor. Her 1/240 saniyede bir açının ve açısal hızın nasıl değiştiğini dördüncü mertebe Runge–Kutta yöntemiyle hesaplıyor. Sonra denge noktasından aynı yöndeki geçişlerin zamanlarını karşılaştırıyor.",
      "Yan yana iki sarkacın hareketlerini ayrı ayrı hesaplayabilirsin. İkinci sarkacı birincinin ucuna astığında ise her birinin hareketi diğerini etkiler. Bu <strong>çift sarkaç</strong> büyük açılarda kaotik davranabilir. Neredeyse aynı yerden bıraktığın iki çift sarkacın izleri bir süre çakışır, sonra bütünüyle ayrılabilir.",
    ],
    topics: ["Diferansiyel denklemler", "Faz uzayı", "Sönümlü ve sürülen salınıcı", "Rezonans", "Kaos ve çift sarkaç", "Lagrange mekaniği"],
  },
  quiz: [
    {
      question: "Yerçekimi ve küçük başlangıç açısı sabitken periyodu iki katına çıkarmak için ne yapmalısın?",
      options: ["Kütleyi iki katına çıkarmak", "Uzunluğu iki katına çıkarmak", "Uzunluğu dört katına çıkarmak", "Başlangıç açısını iki katına çıkarmak"],
      answer: 2,
      explanation: "Periyot uzunluğun kareköküyle orantılıdır. √4 = 2 olduğundan ipin boyunu dört katına çıkarmalısın.",
    },
    {
      question: "Sarkaç en alt noktadan geçerken hangisi doğrudur?",
      options: ["Hız sıfır, ivme en büyük", "Hız en büyük, teğet ivme sıfır", "Hem hız hem ivme sıfır", "Potansiyel enerji en büyük"],
      answer: 1,
      explanation: "Ortadan geçerken bilyenin hızı en büyüktür. Ağırlığın teğet bileşeni sıfır olduğu için bu anda teğet ivme de sıfırdır.",
    },
    {
      question: "Dünya’daki yerçekimi ivmesini Ay’dakinin altı katı al. Aynı sarkacın Ay’daki periyodu Dünya’dakinin kaç katıdır?",
      options: ["Altı kat", "Yaklaşık 2,45 kat", "Değişmez", "Altıda bir"],
      answer: 1,
      explanation: "Periyot g’nin kareköküyle ters orantılıdır. Beklenen oran √6 ≈ 2,45 olur. Deneydeki değerleri kullanırsan √(9,81/1,62) ≈ 2,46 bulursun.",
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
