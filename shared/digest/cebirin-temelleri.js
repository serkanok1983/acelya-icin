window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cebirin-temelleri"] = {
  "slug": "cebirin-temelleri",
  "title": "Cebirin Temelleri: Bilinmeyene Ad Vermek",
  "field": "Matematik",
  "level": "Lise",
  "minutes": 40,
  "tagline": "Bir terazide keseleri açmadan tart. İki kefeden birer kese kaldırınca neden denge korunur? Aynı fikri denklemlere ve bir alan bilmecesine taşı.",
  "hook": "İçini görmediğin bir keseyi nasıl tartarsın? Terazinin sol kefesinde iki kese ve üç pul var. Sağ kefeye bir kese koyup denge kurulana kadar pul ekliyorsun. Bütün keseler eşit ağırlıkta. Bir kesenin kaç pul ettiğini bulmak için teraziden önce hangi yükleri kaldırırdın?",
  "predict": "Sağ kefedeki pul sayısını seç. İki çizgili keseyi kaldırınca hangi yükler kalır? Terazinin başta dengede olması için bir kese kaç pul etmeli?",
  "transfer": {
    "prompt": "Bir yarışta ilk ve ikinci gün eşit sayıda puan kazananlar da var. İlk günün puanından ikinci günün puanını çıkar. Farka x de. x² = 7x koşulunu sağlayan herkes finale kalıyor. İki yanı x’e bölen hakem kimi dışarıda bırakır? Kararını iki örnekle denetle.",
    "answer": "x(x − 7) = 0 için fark 0 ya da 7’dir. 9 ve 9 puan alan yarışmacı 0 = 0 eşitliğini, 12 ve 5 puan alan yarışmacı 49 = 49 eşitliğini sağlar. Hakem x’e bölünce iki gün eşit puan kazananları eler. Sıfır olasılığını ayrıca incelemesi gerekir."
  },
  "bigIdea": "Her keseye aynı adı, <strong>x</strong>’i ver. İki kefeden birer kese kaldırmak iki taraftan da x çıkarmaktır. Aynı keseleri geri koyabilirsin. Bu yüzden ilk dengeyi sağlayan her değer son dengeyi de sağlar. Tersi de geçerlidir.",
  "story": [
    "Kesenin ağırlığına x adını ver. Bir kefedeki iki kese üç pulla birlikte 2x + 3 eder. Burada x’in değerini henüz bilmiyorsun. Yine de o kefeden bir kese alırsan x + 3 kalacağını söyleyebilirsin. Cebrin önemli bir gücü, sayıyı öğrenmeden onunla ne yapılabileceğini görebilmektir.",
    "Alanı 60 birimkare olan bir dikdörtgen düşün. Boyu eninden 7 fazla. Babil matematiğinde karşılaşılan bir yöntem, bu farkın yarısını alıp karesini alana eklemektir. Birazdan bu işlemi kareye dönüştürdüğün parçaların arasında görebilirsin. Çözüm yolunu bulmak için harf kullanmak zorunda değilsin. Harfler aynı yolu başka sayılarla anlatmayı kolaylaştırır.",
    "Hârizmî, cebir kitabında bugün x² + 10x = 39 diye yazacağımız bir soruyu sözcüklerle anlatır. Çözümünü bir kâğıda çizebilirsin. Kenarı x olan bir kareye genişliği 2,5 olan dört şerit ekle. Dört boş köşe kaldı. Her birinin alanı 6,25. Eksikleri tamamlayınca alan 39 + 25 = 64, yeni kenar 8 olur. Büyük karenin kenarı x + 5 olduğuna göre küçük karenin kenarı 3 birimdir.",
    "Şeritlerin yerini değiştir. Dört dar şerit yerine eni 5 birim olan iki uzun şeridi, biri karenin üstüne öteki sağına gelecek biçimde koy. Artık yalnızca bir boş köşe var. Alanı yine 25. Aynı denklem için iki farklı çizim yaparak hangi sayının neden eklendiğini gördün. Sıra 7 birimlik şeritte. Onu iki eş parçaya ayırınca eksik köşenin alanı ne olur?"
  ],
  "core": [
    {
      "heading": "Bir bilinmeyene ad ver",
      "body": "2x, iki eş kesenin ağırlığıdır. Sağda sekiz pul varsa dengeyi 2x + 3 = x + 8 diye okursun. İki yandan x çıkarınca x + 3 = 8 kalır. Üçer pul kaldırınca x = 5. Şimdi geri git. Başta her kefede 13 pul ağırlık vardı.",
      "more": "Her değer mi, tek değer mi?",
      "further": [
        "x = 5, bu denklemin çözümüdür. 2x + 3 = 2x + 3 eşitliği ise her x için doğrudur. Tanımlı olduğu her değerde doğru kalan eşitliğe özdeşlik denir. 2x + 3 = 2x + 8 hiçbir x için doğru olamaz.",
        "Bir dikdörtgende en x + 2, boy x + 3 olsun. Köşeden x’e x bir kare ayır. Kalan iki şeritle küçük köşe parçasının alanları 2x, 3x ve 6 olur. Hepsini toplayınca (x + 2)(x + 3) = x² + 5x + 6 özdeşliğini elde edersin. Ters yönde okumak çarpanlara ayırmaktır."
      ],
      "formula": "ax + b = cx + d  ⇒  (a − c)x = d − b",
      "formulaNote": "a ve c farklıysa a − c’ye böl. Eşitse b ile d’yi karşılaştır.",
      "advancedFormula": true
    },
    {
      "heading": "Her işlemin dönüşü var mı?",
      "body": "İki yana aynı sayıyı eklemek geri alınabilir. Ama iki tarafı sıfırla çarparsan her denklem 0 = 0 olur. Başlangıçta hangi değerin işe yaradığını artık göremezsin. Bir ifadeye bölerken de önce o ifadeyi sıfır yapan sayıları dene.",
      "more": "Kare almak neyi gizler?",
      "further": [
        "x = 3 eşitliğinin iki tarafını kareye yükseltince x² = 9 elde edersin. Şimdi −3 de uygun görünüyor. Oysa x = −3 ilk denklemi sağlamaz. Kare almak bir sayıyla ters işaretlisini aynı sonuca götürür.",
        "Çarpımın sıfır olması için en az bir çarpan sıfır olmalıdır. Bu yüzden (x − 2)(x + 5) = 0 için x = 2 ya da x = −5. İki tarafı ilk çarpana bölmek seni yalnızca −5’e götürür. 2’yi ayrıca incele."
      ]
    },
    {
      "heading": "Eşitsizliğin yönü neden döner?",
      "body": "2 solda, 5 sağda. Her ikisini −1 ile çarpınca −2, −5’in sağına geçer. Sayı doğrusunu sıfıra göre yansıttın. Bu yüzden negatif bir sayıyla çarpar ya da negatif bir sayıya bölersen eşitsizliğin yönü değişir.",
      "more": "Merkeze uzaklık bir aralığı nasıl belirler?",
      "further": [
        "Mutlak değer uzaklığı ölçer. |x − 2| &lt; 3, x’in 2’ye uzaklığının 3 birimden kısa olduğunu söyler. Üç birim sola yürüyüp −1’i, sağa yürüyüp 5’i bulursun. İki uç da dışarıda kalır. Çözüm −1 &lt; x &lt; 5.",
        "Uzaklık 3’ten büyük olsaydı x &lt; −1 veya x &gt; 5 olurdu. Uzaklık negatif olamayacağından |x − 2| &lt; −3 hiçbir değerde sağlanmaz."
      ]
    },
    {
      "heading": "İki koşulu aynı anda sağla",
      "body": "İki sayı düşün. Toplamları 5 olsun ve ilkinin iki katı ikinciden 1 fazla olsun. x + y = 5 ve 2x − y = 1 denklemlerini topla. y silinir. 3x = 6’dan x = 2, ilk denklemden y = 3. Grafikte bu çift iki doğrunun kesiştiği noktadır.",
      "more": "Doğrular hiç buluşmazsa",
      "further": [
        "İlk denklemi ikiyle çarparsan 2x + 2y = 10 elde edersin. Bu ikisini birlikte vermek yeni bilgi sağlamaz. İki denklem aynı doğruyu anlatır. Sağ taraf 11 olsaydı toplam hem 10 hem 11 olmalıydı. İki doğru paralel olur, hiçbir çift iki koşulu birden sağlayamazdı.",
        "a₁x + b₁y = c₁ ve a₂x + b₂y = c₂ birer doğru belirtiyorsa determinant sıfırken bu iki olasılıktan biri gerçekleşir. Sıfırdan farklıysa tek kesişim vardır. Yok etme yönteminde bu sayı, değişkenlerden birini ortadan kaldırdıktan sonra kalanın katsayısı olarak belirir."
      ],
      "formula": "D = a₁b₂ − a₂b₁",
      "formulaNote": "D ≠ 0 ise x = (c₁b₂ − c₂b₁)/D ve y = (a₁c₂ − a₂c₁)/D.",
      "advancedFormula": true
    },
    {
      "heading": "Çarpan görünmüyorsa kareyi tamamla",
      "body": "x² + 6x ifadesini bir kare ve iki şerit olarak çiz. Karenin eni x, her şeridin eni 3 ve boyu x. Şeritleri komşu iki kenara koyunca köşede 3 × 3’lük bir boşluk kalır. İki yana 9 eklemek sol tarafı (x + 3)² yapar.",
      "more": "Eni bilinmeyen dikdörtgeni bir kareye dönüştür",
      "further": [
        "Bir dikdörtgenin alanı 60 cm², boyu eninden 7 cm fazla. Şeridi iki parçaya ayırarak eni nasıl bulursun? Problemden denkleme bölümünde Alan problemi seçeneğiyle yanıtını sına.",
        "Eni x cm seç. Boy x + 7 cm olur. Dikdörtgenin alanını x² + 7x = 60 biçiminde yaz.",
        "7x alanlı şeridi ikiye ayır. Yarısını x kenarlı karenin üstüne, yarısını sağına koy. Eksik köşeyi doldurmak için 3,5² = 12,25 ekle. Yeni karenin alanı 72,25 cm² olur.",
        "Yeni karede (x + 3,5)² = 72,25. Sayılarla çalışırken x + 3,5 hem 8,5 hem −8,5 olabilir. Buradan x = 5 ve x = −12 çıkar.",
        "Kök formülü de aynı iki sonucu verir. x² + 7x − 60 = 0 için ayırt edici 7² + 240 = 289, kökler (−7 ± 17)/2.",
        "Dikdörtgende uzunluk pozitif olmalı. Eni 5 cm seçince boy 12 cm olur. Alanı 60 cm² ve boy farkı 7 cm. İki koşulu da sağladın.",
        "Genel bir ax² + bx + c = 0 denkleminde a sıfırdan farklıdır. Önce a’ya böl, sabiti karşıya al, iki yana (b/2a)² ekle. Oluşan tam kareyi çözdüğünde kök formülüne ulaşırsın."
      ],
      "formula": "x = (−b ± √(b² − 4ac)) / (2a)",
      "formulaNote": "Karekök içindeki b² − 4ac sayısı diskriminanttır. Pozitifse iki farklı gerçek kök, sıfırsa çift katlı bir kök vardır. Negatifse gerçek kök yoktur. Grafikte kökler parabolün yatay eksene değdiği ya da ekseni kestiği noktalardaki x değerleridir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<strong>Denklem ve terazi</strong> bölümünde <strong>2x + 3 = x + 8</strong> ve <strong>2x + 3 = x + 6</strong> düğmeleri iki sahneyi kurar. Turkuaz kutu bir keseyi temsil ediyor. Burada x’i sen seçiyorsun. İlk anda bir kefeyi ağır görürsen <strong>x için dene</strong> kaydırıcısıyla dengeyi bul. Ardından tek kefede işlem yapmanın sonucu nasıl etkilediğini araştır.",
    "experiments": [
      {
        "title": "Kare almak toplamaya dağılmaz",
        "predict": "(5 + 3)² ile 5² + 3² aynı sayı mı? Farkları ne kadar olmalı?",
        "do": "İfade ve özdeşlik bölümünde (a + b)² seç. a = 5 ve b = 3 için iki ab dikdörtgeninin alanlarını bul. a = 2 ve b = 1 ile yinele. Sonra a² − b² için a = 7 ve b = 3 yap. Parçayı taşı sürgüsünü sonuna getir.",
        "observe": "İlk karede alan 64. Yalnız iki küçük kareyi sayarsan 25 + 9 = 34 bulursun. İki dikdörtgenin toplam alanı 30’dur. İkinci örnekte 9 ile 5 arasındaki fark 4. Kareler farkında 49 − 9 = 40 iken kesip dizdiğinde 10 × 4 = 40 olur.",
        "explain": "(a + b)(a + b) ifadesini dağıtınca a², ab, ba ve b² gelir. Ortadaki iki terim eksik dikdörtgenlerdir. Aynı alanı iki farklı yoldan hesaplarken hangi parçaları saydığını işaretlersen neden 2ab gerektiğini görürsün."
      },
      {
        "title": "Dengeyi boz, hatayı geri al",
        "predict": "İki kefeden aynı miktarda yük alırken bulduğun x değişir mi? Yalnız sola bir pul eklersen ne olur?",
        "do": "Denklem ve terazi bölümünde ilk sahneyi kur. x’i 5 yap. İki taraftan önce x, ardından 3 çıkar. Geri al düğmesine bir kez bas. Yalnız sol kefeye uygula kutusunu işaretle ve +1’i seç.",
        "observe": "Önce 13 = 13, sonra 8 = 8 ve 5 = 5 vardı. Son çıkarma adımını geri aldığında x + 3 = 8 eşitliğine dönersin. Tek pul ekleyince x + 4 = 8 olur. Artık x = 5 sol kefeyi ağırlaştırır.",
        "explain": "Son denklemi x = 4 dengeliyor. Oysa ilk denklemde 4’ü yerine yazınca 11 ve 12 elde edersin. Başlangıç eşitliğine dönerek yaptığın bu kontrol, çözüm sırasında başka bir probleme geçip geçmediğini gösterir.",
        "id": "deney-terazi-iki-kefeye-ayni-islem-tek-kefeye-bozuk-denge"
      },
      {
        "title": "Negatife bölünce yön neden döner?",
        "predict": "−2x + 3 &lt; 9 eşitsizliğinde sıfır mı, −5 mi doğru tarafta kalır? Sınırdaki −3 çözüm müdür?",
        "do": "Eşitsizlik bölümünde −2x + 3 &lt; 9 için test noktasını 0, −5 ve −3 yap. İşareti ≤ olarak değiştir. Sonra u = 2 ve v = 5 iken her iki değeri sırasıyla −1, 2,5 ve 0 ile çarp.",
        "observe": "Sıfır için 3 &lt; 9 doğru. −5 için 13 &lt; 9 yanlış. −3 yazdığında iki yan eşit, bu yüzden yalnızca ≤ seçersek bu değer çözüm olur. Her iki sayıyı −1 ile çarptığında −2 &gt; −5, 2,5 ile çarptığında 5 &lt; 12,5, sıfırla çarptığında 0 = 0 elde edersin.",
        "explain": "İki sayı arasındaki farkın işareti sıralarını belirler. Negatifle çarpınca farkın işareti değişir. Sıfırla çarparsan daha önce hangi sayının büyük olduğunu bilemezsin. Sınırın dâhil olup olmadığını ise &lt; ve ≤ arasındaki seçim belirler."
      },
      {
        "title": "İki doğru: tek çözüm, çözüm yok, sonsuz çözüm",
        "predict": "Determinant sıfır olunca iki doğru ne yapar? Yöntemi değiştirmek sonucu değiştirir mi?",
        "do": "İki doğruyla başla. x + y = 5 ile 2x − y = 1 için kesişimi bul. Sırayla Kesirli çözüm, Paralel ve Çakışık düğmelerini dene. Tek çözüme dönüp yerine koyma yöntemini seç.",
        "observe": "İlk doğrular (2, 3) noktasında kesişiyor. Kesirli örnekte kesişim (34/11, 3/11). Paralel doğrularda bir denklemden diğerinin katını çıkardığında 0 = 14 geliyor. Çakışık doğrularda 0 = 0 kalıyor. Yerine koyma da ilk örnek için (2, 3) veriyor.",
        "explain": "Determinant sıfırsa iki doğrunun yönü aynıdır. Yok etme sırasında her iki değişken de kaybolur. Geriye doğru bir eşitlik kalırsa denklemler aynı doğruyu anlatır. Çelişki kalırsa doğrular birbirinden ayrıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Kayıp köşe tam 12,25 birimkare",
      "body": "Bir kenarı x, öteki kenarı x + 7 olan dikdörtgenden x kenarlı bir kare ayır. Artan şeridi 3,5 birim genişliğinde iki parçaya böl. Parçaları karenin iki komşu kenarına dayadığında köşede 3,5 × 3,5 boyutlarında bir boşluk kalır. Denkleme eklenen 12,25’i artık parmağınla gösterebilirsin."
    },
    {
      "title": "Descartes x² yerine xx yazıyordu",
      "body": "Bilinmeyenlere x, y, z, sabitlere a, b, c demeyi 1637 tarihli <em>La Géométrie</em> yerleştirdi. Kitap üs gösterimini de kullanır, ama kareler için eski alışkanlığı sürdürür ve aa gibi tekrarlanan harfler yazar."
    },
    {
      "title": "Bilmecenin cevabı 84",
      "body": "Diophantos'un yaşamını evrelere bölen ünlü bilmece (MS 500 civarında Metrodoros'un derlediği Yunan Antolojisi'nde) çözülünce 84 çıkar: oğlu 42 yaşında ölmüş, kendisi dört yıl sonra. Bu tek bilinmeyenli bir denklemdir; ama tarihçiler ayrıntıların tamamen uydurma olabileceğini hatırlatır."
    }
  ],
  "worked": {
    "title": "Bir kenarı silinen kare",
    "prompt": "Bir karenin alanı ile çevresini santimetrekare ve santimetre cinsinden yaz. Sayısal değerler eşitse karenin kenarı kaç santimetredir? İki yanı kenar uzunluğuna bölersen neyi gözden kaçırırsın?",
    "steps": [
      "Kenarın santimetre cinsinden değerine x de. Alan x² santimetrekare, çevre 4x santimetredir. Sayısal değerler eşitse x² = 4x olur.",
      "İki yandan 4x çıkar. x² − 4x = 0, yani x(x − 4) = 0. En az bir çarpan sıfır olmalı.",
      "İlk çarpan sıfırsa x = 0, ikincisi sıfırsa x = 4. İkisi de ilk denklemde çalışır. Oysa başta x’e bölmek, x = 0 olasılığını daha sınamadan silerdi.",
      "Gerçek bir karenin kenarı pozitif olmalı. Geometri koşulu sıfırı eler. 4 cm için alan 16 cm² ve çevre 16 cm’dir."
    ],
    "result": "Denklemin iki çözümü var. Geometrik sorunun yanıtı ise yalnızca 4 cm. Sıfırı hangi gerekçeyle elediğini söyleyebilmek, doğru sayıyı bulmak kadar önemli."
  },
  "misconceptions": [
    {
      "myth": "(a + b)² = a² + b²; kare her terime ayrı ayrı uygulanır.",
      "truth": "Kare almak toplamaya dağılmaz: (a + b)² = a² + 2ab + b². Kenarı a + b olan karenin içinde a² ve b²'nin yanında iki tane ab dikdörtgeni vardır; a = 3, b = 4 için 49 ile 25 arasındaki fark 2ab = 24'tür."
    },
    {
      "myth": "Terim karşıya geçince işareti değişir; bu ezberlenecek bir kuraldır.",
      "truth": "Karşıya geçirmek iki tarafa aynı sayıyı eklemektir. 3x − 3 = 2x + 4'te soldaki −3'ü gidermek için iki tarafa 3 eklenir ve sağda +3 belirir: x = 7. İşareti unutup x = 1 bulan, başlangıç denkleminde yerine koyunca 0 ile 6'yı karşılaştırır ve hatayı görür."
    },
    {
      "myth": "Eşitsizlikte de denklemdeki her adım aynen geçerlidir.",
      "truth": "Toplama ve çıkarma geçerlidir, ama negatif bir sayıyla çarpma ya da bölme yönü çevirir: −3x < 12 ise x > −4. x = 0 bunu sınar: asıl eşitsizliği sağlar ama yanlış cevap olan x < −4'ün kümesinde değildir."
    },
    {
      "myth": "Denklemin her çözümü problemin cevabıdır.",
      "truth": "Denklem problemin yalnız bir modelidir. Alan probleminde −12 de denklemi sağlar, ama bir dikdörtgenin eni olamaz. Sonucu metne geri koyup anlamlı mı diye bakmak, çözümün parçasıdır."
    }
  ],
  "glossary": [
    {
      "term": "Değişken",
      "definition": "Henüz bilinmeyen ya da değişebilen bir sayının yerini tutan harf (x, y)."
    },
    {
      "term": "Özdeşlik",
      "definition": "Değişkenin her değerinde doğru olan eşitlik; (a + b)² = a² + 2ab + b² gibi."
    },
    {
      "term": "Denklem",
      "definition": "İki ifadenin eşitliğini belirten matematik cümlesi. Eşitliği sağlayan değerlere çözüm denir. Çözüm kümesi boş da olabilir."
    },
    {
      "term": "Eşitsizlik",
      "definition": "İki ifade arasında <, ≤, > ya da ≥ ilişkisi kuran önerme; çözümü çoğu zaman bir aralıktır."
    },
    {
      "term": "Çarpanlara ayırma",
      "definition": "Bir toplamı çarpım olarak yazmak; dağılma özelliğinin tersinden uygulanması."
    },
    {
      "term": "Determinant",
      "definition": "a₁x + b₁y = c₁, a₂x + b₂y = c₂ sisteminde a₁b₂ − a₂b₁ sayısı; sıfırdan farklıysa tek çözüm vardır."
    },
    {
      "term": "Diskriminant",
      "definition": "ax² + bx + c = 0 için Δ = b² − 4ac; işareti reel kök sayısını belirler."
    },
    {
      "term": "Tam kareye tamamlama",
      "definition": "x² + bx'e (b/2)² ekleyip ifadeyi (x + b/2)² biçiminde bir kareye çevirme yöntemi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her araç üniversitede büyüyerek geri gelir. İki bilinmeyenli sistem, lineer cebirde n bilinmeyenli Ax = b olur; yok etme yöntemi Gauss yok etmesine, a₁b₂ − a₂b₁ ise bir matrisin determinantına dönüşür ve \"determinant sıfır ⇔ tek çözüm yok\" ilkesi aynen sürer. Eşitsizlikler ve mutlak değer, analiz derslerinde limitin ε–δ tanımının dilidir: |x − a| < δ iken |f(x) − L| < ε cümlesi, bu sayfadaki \"uzaklık\" okumasının ta kendisidir.",
      "İkinci derece denklemin iki kökü, Δ < 0 iken karmaşık sayılarda yeniden ortaya çıkar (sayfada x² + 2x + 5 için −1 ± 2·i). Kökleri formül kullanmadan ikiye bölerek bulmak sayısal analizin ilk yöntemlerinden biridir. Üçüncü ve dördüncü derece için de kök formülleri vardır, ama beşinci ve daha yüksek dereceden genel denklemin köklerini katsayılardan dört işlem ve kök almayla veren bir formül yoktur (Abel–Ruffini teoremi); bu sonuç, soyut cebirde polinomların ve simetrilerin incelenmesine götürür. Fizik ve mühendislik derslerinde ise hemen her problem, bu sayfadaki beş adımla başlar: bilinmeyene ad ver, metni denkleme çevir, çöz, denetle, anlamlı mı diye bak."
    ],
    "topics": [
      "Lineer cebir: Gauss yok etmesi ve determinant",
      "Analizde ε–δ ve mutlak değer eşitsizlikleri",
      "Karmaşık sayılar ve polinom kökleri",
      "Sayısal analiz: ikiye bölme yöntemi",
      "Soyut cebir: polinomlar ve çözülebilirlik"
    ]
  },
  "quiz": [
    {
      "question": "x² + 6x = 16 denklemini tam kareye tamamlayarak çözmek için iki tarafa hangi sayı eklenir ve kökler nedir?",
      "options": [
        "36 eklenir, kökler 2 ve −8",
        "9 eklenir, kökler 2 ve −8",
        "9 eklenir, kökler 4 ve −4",
        "3 eklenir, tek kök 2"
      ],
      "answer": 1,
      "explanation": "Boş köşe 3 × 3’lük bir karedir. İki yana 9 ekleyince (x + 3)² = 25. Buradan x + 3 = 5 ya da x + 3 = −5. İki değer de ilk eşitliği sağlar."
    },
    {
      "question": "x + 2y = 4 ve 2x + 4y = k sisteminin sonsuz çözümü olması için k kaç olmalıdır?",
      "options": [
        "k = 4",
        "k = −6",
        "k = 8",
        "Determinant sıfır olduğu için hiçbir k'de çözüm yoktur"
      ],
      "answer": 2,
      "explanation": "İlk denklemin iki katı 2x + 4y = 8’dir. Aynı doğruyu anlatması için ikinci denklemin de sağ tarafı 8 olmalı. Farklı bir sayı seçersen doğrular paralel kalır. Determinantın sıfır olması tek başına bu iki durumu ayırt etmez."
    },
    {
      "question": "x − 2 = 3 denkleminde iki tarafın karesini aldın. Yeni denklemin hangi çözümü ilk eşitliği sağlamaz?",
      "options": [
        "x = 5",
        "x = −1",
        "x = 2",
        "İki eşitliğin çözümleri aynı"
      ],
      "answer": 1,
      "explanation": "(x − 2)² = 9 için x − 2 hem 3 hem de −3 olabilir. İkinci durumda x = −1 olur. İlk denklemde yerine yazdığında sol taraf −3, sağ taraf 3 çıkar."
    }
  ],
  "next": [
    {
      "href": "us-ve-logaritma.html",
      "title": "Üstel Fonksiyon ve Logaritma: Büyüme, Yarılanma ve Logaritmik Ölçek",
      "why": "Önşart dizisinin sonraki basamağı: bilinmeyen üste çıkınca (2ˣ = 8) burada öğrendiğiniz \"iki tarafa aynı geri alınabilir işlem\" ilkesinin yeni aracı logaritmadır; orada üs kuralları, üstel büyüme ve logaritmik ölçek çalışılır."
    },
    {
      "href": "fonksiyon-grafigi.html",
      "title": "Fonksiyon Grafikleri: Dönüşüm, Aile ve Ters",
      "why": "Burada çizdiğiniz doğru ve parabol birer fonksiyon grafiğidir; orada grafiği kaydırıp yansıtır, sıfırları ve tepeleri dönüşüm kuralıyla tahmin edip ölçer, ters fonksiyonu sınarsınız."
    },
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "İki bilinmeyenli sistemin katsayıları bir matristir; orada determinant ad − bc, birim karenin görüntüsünün işaretli alanı olarak ölçülür ve sıfır olunca neden tek çözüm kalmadığı görünür."
    },
    {
      "href": "karmasik-sayilar.html",
      "title": "Karmaşık Sayılar: Düzlemde Döndürme ve Büyütme",
      "why": "Δ < 0 iken reel kökü olmayan denklemler karmaşık sayılarda iki kök bulur; orada sayıları düzlemde döndürme ve büyütme olarak görür, kök almayı ve birim kökleri incelersiniz."
    }
  ],
  "sources": [
    {
      "title": "MacTutor: Al-Khwarizmi",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/",
      "note": "Yaşam aralığı, Bilgelik Evi, el-cebr ve el-mukabele, altı ölçünlü tür, x² + 10x = 39'un dört şerit ve dört köşe kareli geometrik çözümü, \"algebra\" sözcüğünün kökeni; Diophantos ile karşılaştırma."
    },
    {
      "title": "MacTutor: Babylonian mathematics",
      "url": "https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_mathematics/",
      "note": "Altmışlık taban; alanı 1,0 ve boyu eninden 7 fazla dikdörtgen problemi ve kâtibin adımları (3;30, 12;15, 1,12;15, 8;30, 5; MacTutor bu toplamı “1; 12, 15” diye yazar); simgesel gösterimin yokluğu."
    },
    {
      "title": "MacTutor: François Viète",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Viete/",
      "note": "1591 tarihli <em>In artem analyticam isagoge</em>; bilinmeyenler için ünlüler, bilinenler için ünsüzler."
    },
    {
      "title": "Wikipedia: La Géométrie",
      "url": "https://en.wikipedia.org/wiki/La_G%C3%A9om%C3%A9trie",
      "note": "1637, <em>Yöntem Üzerine Konuşma</em>'nın eki; x, y, z bilinmeyen, a, b, c sabit; üs gösterimi ve kareler için aa yazımı."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "8 pul": {
      "at": 520,
      "question": "Birer kese kalktıktan sonra eşitlikteki x’in katsayısı neden 1 oldu?",
      "description": "Sol kefede artık tek kese ile üç pul, sağda ise sekiz pul var. İki taraftan da bir kese çıkardın."
    },
    "6 pul": {
      "at": 655,
      "question": "Sıradaki iki pul çiftini de kaldırınca kesenin karşısında ne kalacak?",
      "description": "Birer kese ve birer pul kaldırıldı. Sol kefede bir kese ile iki pul, sağ kefede beş pul var."
    }
  },
  "reading": {
    "question": "İçini görmediğin bir keseyi nasıl tartarsın?",
    "intro": "Terazinin sol kefesinde iki kese ve üç pul var. Sağ kefeye bir kese koyup denge kurulana kadar pul ekliyorsun. Bütün keseler eşit ağırlıkta. Bir kesenin kaç pul ettiğini bulmak için teraziden önce hangi yükleri kaldırırdın?",
    "lens": "Çizgili keseleri izle. İkisi birden kalkınca üstteki eşitlik nasıl değişiyor? Her pul çifti ayrılırken geriye kalanları say.",
    "practice": "Denklemin başına dönüp çözümleri denetle",
    "takeaway": "Kefelerden birer kese alırken yaptığın işlemi tersine çevirebilirsin. Denklemi dönüştürürken de aynı soruyu sor. Her çözüm için başa dönebiliyor musun? Kaybolan ya da sonradan beliren bir değer varsa işlemin koşulunu incele."
  }
};
