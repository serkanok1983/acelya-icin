window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["konik-kesitler"] = {
  "predict": "Seçtiğin çivi düzeninde kalem en sağa geldiğinde uzun ve kısa kolun farkı kaç milimetre olur? İpin tamamı 360 mm olduğuna göre her bir kol ne kadar uzundur?",
  "transfer": {
    "prompt": "Bir bahçıvan yatay bir çizgideki iki kazığa bağladığı 30 m’lik iple elips çiziyor. Kazıkların arasını 18 m’den 24 m’ye çıkarırsa çiçekliğin eni ve tam yüksekliği nasıl değişir? Hangi uzunluğu sabit tuttuğunu da açıkla.",
    "answer": "Büyük eksen her iki çizimde de 30 m. Tepede ipin her kolu 15 m. Kazıklar merkezden önce 9 m, sonra 12 m uzakta. Yarı yükseklik √(15² − 9²) = 12 m’den √(15² − 12²) = 9 m’ye iner. Çiçekliğin tam yüksekliği 24 m’den 18 m’ye düşer."
  },
  "slug": "konik-kesitler",
  "title": "Konik Kesitler: Bir Koni, Bir Düzlem, Üç Eğri",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Bir ip ve iki çiviyle elips çiz. Çivileri uzaklaştırıp son biçimi bul. Bir düzlemin koniyi hangi açıda kestiğine göre parabol ve hiperbolün nasıl ortaya çıktığını gör.",
  "hook": "İpi kısaltmadan daha basık bir elips çizebilir misin? Bir ipin iki ucunu iki çiviye bağladın. Kalemi ipe dayayıp ipi gergin tutarak çevir. Kalem bir çividen uzaklaşırken ötekine yaklaşır. Şimdi çivileri birbirinden uzaklaştır. Çizginin eni mi değişir, yüksekliği mi?",
  "bigIdea": "Elips üzerindeki her noktanın iki <strong>odağa</strong> uzaklıkları toplamı aynıdır. İp bu toplamı sabit tutar. Aynı eğriyi bir koninin yüzeyini düzlemle keserek de elde edebilirsin.",
  "story": [
    "Bir bahçe planında, kenarları eğri bir çiçekliğin iki ucunu işaretlediğini düşün. Başka biri aynı iki uçtan geçen, çok daha basık bir çiçeklik çizebilir. İpin boyunu söylemek de tek başına yeterli olmaz. Aynı şekli bir arkadaşının yeniden kurabilmesi için ona çivileri nereye çakacağını da anlatman gerekir.",
    "Peki elindeki şey bir çizimse odakları bulabilir misin? Elipsin uzun ekseninin yarısını pergele al. Kısa eksenin bir ucunu merkez seçip uzun eksen üzerinde iki kesişim işaretle. Bu işaretler odaklardır. Çünkü tepede iki kol eşittir ve her birinin boyu, uzun eksenin tam yarısıdır.",
    "Şimdi bir karton koniyi eğik bir maket bıçağıyla kestiğini hayal et. Kesilen yüzü tam karşıdan görsen yine iki odak bulabilirsin. İki çivinin yerini koninin içine koyduğun iki kürenin kesme düzlemine değdiği noktalar alır. Elindeki ip görünmez ama uzunlukların toplamını koruyan geometrik ilişki sürer."
  ],
  "core": [
    {
      "heading": "Elipsin eni neden değişmiyor?",
      "body": "İp 20 cm, çivilerin arası 12 cm olsun. Merkez, iki çivinin tam ortası. Kalem sağ uçtayken merkeze uzaklığına a diyelim. İpin kollarından biri a + 6, öteki a − 6 cm olur. Toplayınca 6’lar birbirini götürür. Böylece 2a = 20 ve a = 10 cm bulursun.",
      "more": "Peki yüksekliği hangi üçgen belirler?",
      "further": [
        "En üstte iki kol eşit uzunluktadır. Merkezle tepe arasındaki uzaklığa b, merkezin tek bir çiviye uzaklığına c diyelim. Bu iki doğru parçası birbirine dik, eğik ip parçasının uzunluğu a. Pisagor’u uygularsan b² = a² − c² çıkar.",
        "İp uzunluğu çiviler arasındaki uzaklığı aşmalıdır. Eşitlikte b sıfır olur. Çiviler daha uzaksa karekökün içi negatiftir. Hiçbir kalem konumu bu koşulu sağlayamaz."
      ],
      "formula": "a² = b² + c²",
      "formulaNote": "Yatay duran elipsin eni 2a, yüksekliği 2b, odaklar arasındaki uzaklık 2c olur.",
      "advancedFormula": false
    },
    {
      "heading": "Kesme düzlemini ne kadar yatırdın?",
      "body": "Tepeleri birleşik iki koni hayal et. Düzlemi önce eksene dik tut. Bir çember çıkar. Düzlemi yatırdığında kesit kapalı kaldığı sürece bir elips görürsün. Tepeden geçen ve koninin yüzeyini oluşturan düz çizgilerin her birine <strong>doğuran</strong> denir.",
      "more": "Kapalı eğriden iki açık kola",
      "further": [
        "Doğuranın eksenle açısı α, düzlemin eksenle açısı β olsun. Düzlem tepe noktasından geçmesin. β açısını 90°’den azaltırken β = α olduğunda düzlem koninin bir doğuranına paralel olur. Kesit bir paraboldür ve tek yönde açılır.",
        "β açısını daha da küçültürsen düzlem iki koniyi de keser. Hiperbolün iki kolu böyle oluşur. Düzlemi tepe noktasından geçirirsen kesit artık iki kesişen doğrudur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İpi koninin içinde nasıl bulursun?",
      "body": "Elips kesitinin iki yanına, hem koninin içine hem kesen düzleme değen birer küre yerleştir. Bunlara <strong>Dandelin küreleri</strong> denir. Kürelerin düzleme değdiği iki nokta, ip deneyindeki çivilerin yerini tutar.",
      "more": "Uzaklık toplamını teğetlerle kanıtla",
      "further": [
        "Kesit üzerinde P noktasını seç. P’den geçen doğuranın iki küreye değdiği yerlere K₁ ve K₂, kürelerin kesen düzleme değdiği noktalara F₁ ve F₂ diyelim.",
        "Aynı dış noktadan bir küreye uzanan teğet parçalarının uzunlukları eşittir. Bu nedenle PF₁ = PK₁ ve PF₂ = PK₂. P noktası K₁ ile K₂ arasındadır. Topladığında K₁K₂ uzunluğunu bulursun. İki temas çemberinin arasındaki bu mesafe her doğuranda aynıdır."
      ],
      "formula": "PF₁ + PF₂ = PK₁ + PK₂ = K₁K₂",
      "formulaNote": "Kalem P’nin yerini değiştirsen de ipin iki kolu aynı toplamı verir.",
      "advancedFormula": true
    },
    {
      "heading": "Bir odak ve bir doğru yeter mi?",
      "body": "Eğri üzerindeki bir noktadan odağa ve sabit bir doğruya olan uzaklıkları ölç. Doğruya en kısa yoldan, dik git. Bu doğruya <strong>doğrultman</strong> denir. Odağa uzaklığı doğrultmana uzaklığa böldüğünde her noktada aynı sayıyı bulursan bu sayı dışmerkezliktir.",
      "more": "Üç eğriyi tek oranla ayır",
      "further": [
        "Dışmerkezliğe e diyelim. Pozitif e değeri 1’den küçükse elips, 1’e eşitse parabol, 1’den büyükse hiperbol elde edersin. Elipste e = c/a. Çiviler çakıştığında e = 0 olur. Çemberi bu sınırdan elde edersin. Bu durumda sonlu bir doğrultman yoktur.",
        "Parabolde odağı (p, 0), doğrultmanı x = −p seç. Noktanın odağa uzaklığının karesi (x − p)² + y², doğrultmana uzaklığının karesi (x + p)² olur. Eşitleyip sadeleştirirsen y² = 4px kalır."
      ],
      "formula": "e = PF / PD = cos β / cos α",
      "formulaNote": "P eğri üzerindeki nokta, F odak, D doğrultmana inilen dikin ayağıdır. Açıları koninin eksenine göre ölç.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#ipin-siniri\">İp deneyinde</a> eni değişmeden kalan bir elipsin nasıl basıklaştığını gördün. Aşağıdaki kesitlerde de biçim ile boyutu ayrı ayrı izle.",
    "experiments": [
      {
        "title": "Bir doğurana paralel kesim",
        "predict": "Koninin yarı açısı 30° iken eksenle yaptığı açıyı 60°’den 15°’ye indirdiğin düzlem hangi anda kapalı kesit vermeyi bırakır?",
        "do": "Koniyi kes bölümünde sırasıyla çember, elips, parabol ve 15°’lik hiperbol düğmelerini seç. Düzlemle eksen arasındaki β açısını ve dışmerkezlik satırını izle.",
        "observe": "β sırasıyla 90°, 60°, 30° ve 15° olur. Dışmerkezlik sıfırdan yaklaşık 0,577’ye, ardından 1’e ve yaklaşık 1,115’e çıkar.",
        "explain": "Eksenle yapılan açı 30° olduğunda kesit parabole dönüşür. Daha küçük açılarda düzlem artık karşı koniyi de kestiği için ikinci kol belirir.",
        "id": "deney-duzlemi-yatir-dismerkezlik-nasil-buyur"
      },
      {
        "title": "Küçülmek mi, yuvarlaklaşmak mı?",
        "predict": "Düzlemi eğmeden koninin tepesine doğru kaydırırsan elipsin boyutları ve dışmerkezliği nasıl değişir?",
        "do": "60°’lik elipsi seç. Tepenin düzleme uzaklığını önce 0,8 sonra 0,4 birim yap. Son olarak düzlemi tepeden geçir.",
        "observe": "Büyük yarı eksen yaklaşık 0,693’ten 0,346 birime indi. Dışmerkezlik her ikisinde de yaklaşık 0,577. Düzlem tepeden geçtiğinde kesit tek noktaya düştü.",
        "explain": "Aynı açılarla elde edilen iki kesit birbirine benzerdir. Bütün uzunluklar aynı oranda küçülür. Tek noktaya indiğinde uzunlukları bölerek dışmerkezlik hesaplayamazsın.",
        "id": "deney-duzlemi-tepeye-kaydir-bicim-mi-degisir-boyut-mu"
      },
      {
        "title": "Oranı sabit tutan uzaklıklar",
        "predict": "Eğri üzerindeki nokta odaktan uzaklaşırken doğrultmana yaklaşır mı? Uzaklıkların oranı değişebilir mi?",
        "do": "Odak ve doğrultman bölümünü sıfırla. Açıyı 60°’den −153°’ye taşı. İki uzaklığı ve oranlarını karşılaştır. Sonra e = 1 ve e = 1,5 örneklerini dene.",
        "observe": "Elipste odağa uzaklık yaklaşık 0,692’den 1,934’e, doğrultmana uzaklık 1,154’ten 3,223’e çıktı. Oran 0,6 kaldı. Parabolde iki uzunluk eşit, hiperbol örneğinde ilki ikincinin 1,5 katı.",
        "explain": "Uzaklıkların oranını noktanın konumu belirlemez. Aynı konik üzerinde ikisi de değişirken oran korunur. Hiperbolde bir başka değişmez de iki odağa olan uzaklıkların mutlak farkıdır.",
        "id": "deney-tek-kural-uc-tanim"
      },
      {
        "title": "Işık kaynağını yerinden oynat",
        "predict": "Bir elipsin odağından çıkan ışınlar aynı yolu mu alır? Kaynağı merkeze yaklaştırırsan ikinci odakta yine buluşurlar mı?",
        "do": "Yansıma özelliklerinde elipsi sıfırla. Işın yollarını karşılaştır. Kaynağın odaktan uzaklığını 0,5 birime getir. Hedefi en fazla kaçıran ışını incele.",
        "observe": "Kaynak ilk odaktayken ışık ikinci odağa toplam 6 birim yol alarak ulaştı. Kaynak kayınca yansıyan ışınlar ikinci odakta buluşmadı.",
        "explain": "Elipsin teğeti odaklara giden doğrularla eşit açılar yapar. Bu yüzden ilk odaktan çıkan ışın yansıyınca ikinci odağa gider. İp kuralı da toplam yolu verir. Kaynağı kaydırınca bu iki gerekçe ortadan kalkar.",
        "id": "deney-odak-ozelligi-yalniz-odaga-aittir"
      }
    ]
  },
  "wow": [
    {
      "title": "Düz bir ip nasıl iki ölçü birden verir?",
      "body": "Kalemi elipsin sağ ucuna getir. Kolların toplamı elipsin enini, farkı çivilerin arasını verir. Kollar 16 ve 4 cm ise en 20 cm, çiviler arası 12 cm olur. Kalem sağ uçtan ayrılınca toplam korunur ama fark küçülür."
    },
    {
      "title": "Çanak antenin alıcısı nereye gelir?",
      "body": "Bir parabolün tepe noktasıyla odağı arasındaki uzaklığa p de. Çanağın ağzı 60 cm, derinliği 6 cm ise y = 30 ve x = 6 alırsın. y² = 4px denkleminden p = 900 / 24 = 37,5 cm çıkar. Eksene paralel gelen ışınlar burada toplanır."
    },
    {
      "title": "Hiperbolün kolları neden birbirine değmez?",
      "body": "İki sabit noktaya uzaklıkların farkı, bir kolda pozitif, diğerinde aynı büyüklükte negatiftir. Bir koldan diğerine kesintisiz geçseydin bir yerde fark sıfır olurdu. Oysa hiperbolde mutlak fark hep aynı pozitif sayıdır."
    }
  ],
  "worked": {
    "title": "Bir rafın üstüne sığan kemer",
    "prompt": "20 cm’lik ipin uçlarını aralarında 12 cm olan iki çiviye bağladın. Çiviler yatay bir çizgi üzerinde. Bu elipsin üst yarısını bir kemer gibi çizeceksin. Çivilerin 7 cm yukarısındaki rafa çarpar mısın?",
    "steps": [
      "En yüksek nokta iki çiviye eşit uzaklıkta. İpin her bir kolu 20 / 2 = 10 cm.",
      "Merkezden bir çiviye kadar 12 / 2 = 6 cm git. Tepeden merkeze inen dikmeyle birlikte bir dik üçgen oluşur.",
      "Yüksekliğin karesi 10² − 6² = 64 cm². Karekök aldığında 8 cm bulursun."
    ],
    "result": "Kemer rafı 1 cm aşar. İpi değiştirmeden yüksekliği azaltmak için çivileri birbirinden uzaklaştırabilirsin. Aşağıda kemeri sığdıran ilk aralığı bul."
  },
  "misconceptions": [
    {
      "myth": "İp uzamadığı sürece elipsin yüksekliği değişemez.",
      "truth": "İpin uzunluğu büyük ekseni belirler. İki çivi birbirinden uzaklaştıkça tepedeki eşit kollar daha yatık durur. Yükseklik azalır."
    },
    {
      "myth": "Bir elipsin iki ucundan biri diğerinden daha geniştir.",
      "truth": "Bir noktayı elipsin merkezine göre yansıtırsan iki odağa olan uzaklıkları yer değiştirir. Aynı toplam elde edildiği için yeni nokta da elips üzerindedir."
    },
    {
      "myth": "Hiperbolün her bir kolu bir paraboldür.",
      "truth": "Bir kolu yakından izlersen parabolü andırabilir. Hiperbolün kolları uzaklaştıkça birer doğruya yaklaşır. Parabolün böyle bir doğrusu yoktur."
    }
  ],
  "glossary": [
    {
      "term": "Doğuran",
      "definition": "Koninin tepesinden geçen ve yüzeyini oluşturan doğrulardan her biri; eksenle koninin yarı açısı α kadar açı yapar."
    },
    {
      "term": "Dışmerkezlik (e)",
      "definition": "Konik üzerindeki her noktada odağa uzaklığın doğrultmana uzaklığa sabit oranı, e = PF/PD (eksantriklik); e = 0 çember, e < 1 elips, e = 1 parabol, e > 1 hiperbol verir."
    },
    {
      "term": "Odak",
      "definition": "Koniği tanımlayan özel nokta, koni kesitinde Dandelin küresinin kesen düzleme değdiği yer; adı Latincede 'ocak' demek olan focus'tan gelir."
    },
    {
      "term": "Doğrultman",
      "definition": "Odakla birlikte koniği tanımlayan doğru; Dandelin küresinin değme çemberini taşıyan düzlemin kesen düzlemle kesişimi."
    },
    {
      "term": "Yarı latus rectum (ℓ)",
      "definition": "Odaktan geçen ve eksene dik kirişin yarısı; ℓ = b²/a = e·k, parabolde 2p, koni kesitinde d·tan α."
    },
    {
      "term": "Dandelin küresi",
      "definition": "Koninin içine yerleşip koniye bir çember boyunca, kesen düzleme tek noktada değen küre; bu değme noktası kesitin odağıdır."
    },
    {
      "term": "Asimptot",
      "definition": "Hiperbol kollarının uzakta sınırsızca yaklaştığı doğru; iki asimptot arasındaki açı 2·arctan(b/a)'dır."
    },
    {
      "term": "Dejenere konik",
      "definition": "Düzlem koninin tepesinden geçince çıkan nokta, tek doğru ya da kesişen iki doğru; ailenin sınır durumları."
    }
  ],
  "bridge": {
    "body": [
      "Odağı başlangıç alıp doğrultman yönünden θ açısını ölç. Doğrultmanın odağa uzaklığı k, noktanın odağa uzaklığı r olsun. Odağın bulunduğu tarafta doğrultmana uzaklık k − r cos θ olur. r = e(k − r cos θ) denklemini çözersen r = ℓ/(1 + e cos θ) sonucuna ulaşırsın. Burada ℓ = ek.",
      "İki cisimli bir yörünge modelinde Halley Kuyruklu Yıldızı için a = 17,834 astronomik birim ve e = 0,96714 al. Büyük eksenin iki ucunda Güneş’e uzaklıklar a(1 − e) ≈ 0,586 ve a(1 + e) ≈ 35,08 astronomik birimdir. Küçük yarı eksen b = a√(1 − e²) ≈ 4,53 astronomik birim. Bu iki uzaklıktan dışmerkezliği geri bulmak için farkı toplama böl.",
      "Burada ℓ = a(1 − e²) ≈ 1,153 astronomik birimdir. Kutupsal denklemde r = 1 alırsan cos θ ≈ 0,158 ve θ ≈ 80,9° elde edersin. Dünya ile Güneş’e aynı uzaklıkta olmak, uzayda aynı noktada olmak anlamına gelmez."
    ],
    "topics": [
      "Kutupsal koordinatlar",
      "Yörünge mekaniği",
      "Konik aynalar"
    ]
  },
  "quiz": [
    {
      "question": "İpin boyu 26 cm, çivilerin arası 10 cm. Kalem merkezden en çok kaç santimetre yukarı çıkabilir?",
      "options": [
        "12 cm",
        "13 cm",
        "16 cm"
      ],
      "answer": 0,
      "explanation": "En üstte kol 13 cm, merkezin bir çiviye uzaklığı 5 cm. Yükseklik √(13² − 5²) = 12 cm."
    },
    {
      "question": "Tepeden geçmeyen bir düzlemin eksenle açısı 35°. Koninin yarı açısı da 35°. Kesit hangisidir?",
      "options": [
        "Elips",
        "Hiperbol",
        "Parabol"
      ],
      "answer": 2,
      "explanation": "Açılar eşit olduğundan düzlem bir doğurana paraleldir. Kesit tek yönde açılan paraboldür."
    },
    {
      "question": "Bir eğrinin her noktasının odağa uzaklığı, doğrultmana uzaklığının iki katı. Hangi eğriyi inceliyorsun?",
      "options": [
        "Parabol",
        "Hiperbol",
        "Çember"
      ],
      "answer": 1,
      "explanation": "Uzaklıkların oranı e = 2 olur. Bu sayı 1’den büyük olduğu için eğri hiperboldür."
    }
  ],
  "next": [
    {
      "href": "kepler-yasalari.html",
      "title": "Kepler Yasaları — Gezegen Yörüngeleri",
      "why": "Buradaki elipsler durağandır; orada gezegen yörüngede koşar: eşit zamanda eşit alan, günberide hızlanma ve T² = a³."
    },
    {
      "href": "optik-yansima-kirilma.html",
      "title": "Optik: Yansıma ve Kırılma",
      "why": "Işığın düz bir yüzeyde yansıması ve kırılması: Snell yasası, Fresnel denklemleri, tam iç yansıma ve Fermat'ın en kısa zaman ilkesini sınayan bir çizim."
    },
    {
      "href": "atislar.html",
      "title": "Eğik Atış",
      "why": "Düzgün yerçekiminde havasız atış bir parabol çizer; hava direncini açınca yolun artık hiçbir koniğe benzemediğini gör."
    },
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Küçük bir evi 2×2 matrisle döndür, ger, yansıt; determinant ve özdeğerler, koniğin eksenlerini veren kuadratik form matrisinin dilidir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Calculus Volume 2, 7.5 Conic Sections",
      "url": "https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections",
      "note": "Parabol, elips ve hiperbolün denklemleri, dışmerkezlik ve doğrultman, kutupsal denklem ve ikinci derece denklemin ayırıcısı; çözümlü örnekler (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Conic section",
      "url": "https://en.wikipedia.org/wiki/Conic_section",
      "note": "Tanımlar, sınıflandırma ve tarihçe: Menaechmus, Apollonius, Pappus, Ömer Hayyam, Kepler, Wallis ve de Witt (İngilizce)."
    },
    {
      "title": "Wikipedia · Dandelin spheres",
      "url": "https://en.wikipedia.org/wiki/Dandelin_spheres",
      "note": "İki kürenin kesitin odaklarına değdiğini ve PF₁ + PF₂'nin neden sabit olduğunu gösteren kanıt, çizimleriyle; 1822 tarihi (İngilizce)."
    },
    {
      "title": "Wikipedia · Halley's Comet",
      "url": "https://en.wikipedia.org/wiki/Halley%27s_Comet",
      "note": "Halley'in 1705 tahmini, 25 Aralık 1758 gözlemi, Jüpiter ve Satürn'ün 618 günlük gecikmesi, yörünge öğeleri ve ters yönlü yörünge (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "125 mm": {
      "at": 600,
      "question": "Kalem soldaki çiviyi ne kadar geçti? Sağ kola ulaşmak için bu uzunluğa ne eklemelisin?",
      "description": "Sol kol 55 mm. Sağ çivi 250 mm daha uzakta. İpin sağ kolu 305 mm olduğundan iki kolun toplamı 360 mm."
    },
    "52 mm": {
      "at": 400,
      "question": "Kalem şimdi çivilerin altında. İki kolun da uzunluğunu çivilerin aralığını bilmeden bulabilir misin?",
      "description": "Kalem iki çiviye eşit uzaklıkta. 360 mm’lik ip, her biri 180 mm uzunluğunda iki kola ayrılıyor."
    }
  },
  "reading": {
    "question": "İpi kısaltmadan daha basık bir elips çizebilir misin?",
    "intro": "Bir ipin iki ucunu iki çiviye bağladın. Kalemi ipe dayayıp ipi gergin tutarak çevir. Kalem bir çividen uzaklaşırken ötekine yaklaşır. Şimdi çivileri birbirinden uzaklaştır. Çizginin eni mi değişir, yüksekliği mi?",
    "lens": "Önce ipi iki eş parçaya bölen konuma bak. Sonra kalem en sağa gittiğinde sarı ve turkuaz parçaların farkını çiviler arasındaki uzaklıkla karşılaştır.",
    "practice": "İpin çizebildiği son şekli bul",
    "takeaway": "Çiviler uzaklaştıkça ip aynı uzunlukta kalır, elips basıklaşır. İpin boyu çiviler arasındaki uzaklığa eşit olduğunda geriye bir doğru parçası kalır. Bir şekli tanımlayan kuralın hangi koşullarda çalıştığını da belirt."
  }
};
