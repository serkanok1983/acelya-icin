window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["cebirin-temelleri"] = {
  "slug": "cebirin-temelleri",
  "title": "Cebirin Temelleri: Bilinmeyene Ad Vermek",
  "field": "Matematik",
  "level": "Lise",
  "minutes": 40,
  "tagline": "Bir terazide keseleri açmadan tart. İki kefeden birer kese kaldırınca neden denge korunur? Aynı fikri denklemlere ve bir alan bilmecesine taşı.",
  "hook": "Bir kefede iki kapalı kese ve üç pul, ötekinde bir kese ve birkaç pul var. Terazi dengede. Keselerin eşit ağırlıkta olduğunu biliyorsun. Bir kesenin kaç pul ettiğini öğrenmek için ilk hangisine uzanırsın?",
  "predict": "İki kefeden de birer kese alırsan geriye ne kalır? Tek bir keseyi dengelemek için kaç pul gerekecek?",
  "transfer": {
    "prompt": "Bir arkadaşın x² = 5x denkleminde iki tarafı x’e bölüp yalnız x = 5 sonucunu buluyor. Hangi çözüm kayboldu?",
    "answer": "Sıfıra bölme tanımsız olduğundan x’e bölmek, baştan x’in sıfır olamayacağını varsayar. Oysa x = 0 ilk eşitliği sağlar. Denklemi x(x − 5) = 0 biçiminde yazarsan iki çözümü de görürsün."
  },
  "bigIdea": "Keselerin içini görmeden de birer kese alabilirsin. İki yükten aynı miktarı çıkarıp sonra geri koyabildiğin için ilk dengeyi sağlayan değer, yeni dengeyi de sağlar. Denklemi sadeleştirirken aradığımız güvence budur.",
  "story": [
    "Kesenin ağırlığına x adını ver. Bir kefedeki iki kese üç pulla birlikte 2x + 3 eder. Burada x’in değerini henüz bilmiyorsun. Yine de o kefeden bir kese alırsan x + 3 kalacağını söyleyebilirsin. Cebrin önemli bir gücü, sayıyı öğrenmeden onunla ne yapılabileceğini görebilmektir.",
    "Simgelerden önce de insanlar bilinmeyenlerle akıl yürütüyordu. Eski Babil’den bir tablette alanı 60 olan bir dikdörtgen sorulur. Boyu eninden 7 fazla. Kâtip farkın yarısını alır, karesini alana ekler ve bulduğu sayının karekökünden farkın yarısını çıkarır. Aşağıdaki çözümde bu adımların her birini dikdörtgenin bir parçasıyla eşleştireceksin. İskenderiyeli Diophantos ise <em>Arithmetica</em> adlı eserinde bilinmeyen sayı ve kuvvetleri için kısaltmalar kullandı. Bugünkü x yazısına gelene kadar aynı soruların dili defalarca değişti.",
    "Bağdat'taki Bilgelik Evi'nde Halife Me'mûn'un himayesinde çalışan Muhammed bin Musa el-Harezmî (yaklaşık 780–850), <em>Hisab el-cebr ve'l-mukabele</em> adlı kitabını tamamen sözcüklerle yazdı. <strong>El-cebr</strong> \"tamamlama\", yani eksi terimi karşı tarafa ekleyerek gidermek; <strong>el-mukabele</strong> \"dengeleme\", yani iki taraftaki aynı türden terimleri sadeleştirmektir. Denklemleri altı ölçünlü türe ayırır; \"kareler ve kökler sayılara eşit\" türünün örneği x² + 10x = 39'dur. Çözüm bir resimdir: kenarı x olan karenin dört yanına 10/4 genişliğinde şeritler eklenir, köşelere alanı 25/4 olan dört küçük kare konunca alanı 64, kenarı 8 olan büyük kare çıkar; kenar x + 5 olduğundan x = 3. \"Cebir\" (ve \"algebra\") sözcüğü bu kitabın adından gelir.",
    "Harflerle hesap çok sonra geldi. François Viète 1591'de Tours'da yayımlanan <em>In artem analyticam isagoge</em>'de bilinmeyenler için ünlüleri, bilinen nicelikler için ünsüzleri kullandı. Descartes'ın 1637'de <em>Yöntem Üzerine Konuşma</em>'nın eki olarak çıkan <em>La Géométrie</em>'si bugünkü alışkanlığı yerleştirdi: alfabenin sonundaki x, y, z bilinmeyenler, başındaki a, b, c sabitler. Üs gösterimini de kullanan Descartes kareleri yine de çoğu zaman aa diye yazıyordu. Bu sayfadaki her satır, bu dört bin yıllık yolun sonunda gelen birkaç simgeyle yazılıyor."
  ],
  "core": [
    {
      "heading": "Her x için mi, yalnız bir x için mi?",
      "body": "Elinde 3x + 2 − x + 5 ifadesi var. Üç keseden birini alıp kalan pulları toplarsan 2x + 7 elde edersin. Her iki ifade de x = 2 için 11, x = 5 için 17 eder. Eşitliğin başka her değerde de geçerli olduğunu tek tek deneyerek gösteremezsin. Buna karşılık benzer terimleri toplamak, aynı sonuca bütün değerler için ulaşmanı sağlar. Her iki ifadenin tanımlı olduğu bütün değerlerde doğru kalan böyle bir eşitliğe <strong>özdeşlik</strong> denir. Dikdörtgenin alanını hem bütün olarak hem dört parçayı toplayarak yazmak da bir özdeşlik verir.",
      "formula": "(x + p)(x + q) = x² + (p + q)x + pq",
      "formulaNote": "Çarpanlara ayırma bu eşitliği tersinden okur: x² + 5x + 6'da çarpımı 6, toplamı 5 olan 2 ve 3 aranır, sonuç (x + 2)(x + 3). Katsayı a ≥ 2 ise çarpımı a·c olan çift aranır ve orta terim bölünüp gruplanır."
    },
    {
      "heading": "Denklemi geri sar",
      "body": "2x + 3 = x + 8 eşitliğinde önce iki taraftan x çıkar. x + 3 = 8 elde ettin. İki taraftan 3 daha çıkarınca x = 5 kalır. Şimdi 5 = 5 eşitliğinden geriye git. İki yana önce üçer pul, sonra beşer pul ağırlığında birer kese eklediğinde 13 = 13 olur. Atılan her adımı geri alabilmemiz, yolda çözüm kaybetmediğimizi ve yeni bir çözüm eklemediğimizi gösterir. İki tarafı sıfırla çarpmayı dene. 0 = 0 eşitliğinden hangi denklemin çözümünü aradığını bulabilir misin?",
      "formula": "ax + b = cx + d  ⇒  x = (d − b)/(a − c),  a ≠ c",
      "formulaNote": "İki tarafta da aynı sayıda kese varsa a = c olur. Bütün keseleri kaldır. Pul sayıları eşitse her x, farklıysa hiçbir x denge sağlayamaz."
    },
    {
      "heading": "Eşitsizlik ve mutlak değer: sıra ve uzaklık",
      "body": "<strong>Eşitsizliğin</strong> çözümü genellikle bir ışın ya da aralıktır. Toplama sayı doğrusunu kaydırır, sırayı bozmaz; pozitif sayıyla çarpmak doğruyu gerer ya da büzer; negatif sayıyla çarpmak doğruyu 0 etrafında aynalar ve sıra tersine döner. İspat tek satırdır: u < v demek v − u > 0 demektir; k ile çarpınca fark k(v − u) olur ve işareti k'nin işaretidir. <strong>Mutlak değer</strong> ise uzaklıktır: |x − m|, x ile m arasındaki uzaklık. |x − 2| < 3, 2'ye uzaklığı 3'ten az olan sayılardır: −1 < x < 5. \"Büyüktür\" iki ayrı ışın verir ve \"veya\" ile yazılır.",
      "formula": "|x − m| < r  ⇔  m − r < x < m + r   (r > 0)",
      "formulaNote": "r < 0 iken |x − m| < r hiç sağlanmaz (uzaklık negatif olamaz), |x − m| > r ise her x için sağlanır; sayfa bu iki sınır durumunu ayrıca yazar."
    },
    {
      "heading": "İki doğru, bir kesişim: sistemler ve determinant",
      "body": "ax + by = c'nin çözümleri düzlemde bir doğrudur; iki denklemi birlikte sağlayan (x, y), iki doğrunun kesişimidir. <strong>Yok etme</strong> yönteminde denklemlerden biri bir sayıyla çarpılıp ötekinden çıkarılır; adım geri alınabilir olduğu için çözüm kümesi değişmez. <strong>Yerine koyma</strong> aynı işi başka sırayla yapar. Her iki yol da tek bir sayıya takılır: <strong>determinant</strong> a₁b₂ − a₂b₁. Sıfırdan farklıysa doğrular tek noktada kesişir ve çözüm aşağıdaki kesirlerle tam olarak yazılır (Cramer kuralı). Sıfırsa eğimler aynıdır: yok etme x'i de götürür, geriye 0 = 0 (çakışık, sonsuz çözüm) ya da 0 = 14 gibi bir çelişki (paralel, çözüm yok) kalır.",
      "formula": "x = (c₁b₂ − c₂b₁)/(a₁b₂ − a₂b₁),  y = (a₁c₂ − a₂c₁)/(a₁b₂ − a₂b₁)",
      "formulaNote": "Sayfanın varsayılanı x + y = 5, 2x − y = 1: determinant −3, x = (−5 − 1)/(−3) = 2, y = (1 − 10)/(−3) = 3. Lineer cebirde bu sayı 2×2 matrisin determinantıdır ve düzlemdeki alan ölçeğini verir."
    },
    {
      "heading": "Tam kareye tamamlama ve kök formülü",
      "body": "x² + bx'e (b/2)² eklenirse bir tam kare çıkar: x² + bx + (b/2)² = (x + b/2)². Harezmî'nin resmi bunun ta kendisidir. Aynı adım genel ax² + bx + c = 0 için yapılınca (önce a'ya böl, sabiti karşıya at, (b/2a)² ekle, karekök al) <strong>kök formülü</strong> doğar. Karekökün içindeki <strong>diskriminant</strong> Δ = b² − 4ac kök sayısını söyler: Δ > 0 iki reel kök, Δ = 0 tek (çift) kök, Δ < 0 reel kök yok. Grafikte bunlar parabolün x eksenini iki noktada kesmesi, eksene teğet olması ve hiç değmemesidir. Kökleri formülsüz de bulmak mümkündür: sayfa işaret değişimi arayıp ikiye bölerek ölçer ve iki yolun farkını yazar.",
      "formula": "x = (−b ± √(b² − 4ac)) / (2a)",
      "formulaNote": "Kökler toplamı −b/a, çarpımı c/a'dır (Viète bağıntıları): x² + 10x − 39 = 0'ın kökleri −13 ve 3, toplamları −10, çarpımları −39."
    }
  ],
  "lab": {
    "intro": "<strong>Denklem ve terazi</strong> bölümünde <strong>2x + 3 = x + 8</strong> ve <strong>2x + 3 = x + 6</strong> düğmeleri iki sahneyi kurar. Turkuaz kutu bir keseyi temsil ediyor. Burada x’i sen seçiyorsun. İlk anda bir kefeyi ağır görürsen <strong>x için dene</strong> kaydırıcısıyla dengeyi bul. Ardından tek kefede işlem yapmanın sonucu nasıl etkilediğini araştır.",
    "experiments": [
      {
        "title": "Kare almak toplamaya dağılmaz",
        "predict": "(5 + 3)² ile 5² + 3² aynı sayı mı? Farkları ne kadar olmalı?",
        "do": "“01 · İfade ve özdeşlik” sekmesindeki “Özdeşlikler: resimle ispat” bölümünde (a + b)² özdeşliğini seç. a = 5 ve b = 3 için iki ab dikdörtgeninin alanlarını bul. a = 2 ve b = 1 ile yinele. Sonra a² − b² özdeşliğinde a = 7, b = 3 yap. “Parçayı taşı”yı %100’e getirip şeklin ve alanın nasıl değiştiğini karşılaştır.",
        "observe": "a = 5, b = 3: sol taraf 64, sağ taraf \"25 + 30 + 9 = 64\", sık yapılan yanlış 34 ve altında \"eksik 2ab = 30\". Resimde büyük karenin içinde iki tane ab dikdörtgeni görünür. a = 2, b = 1 iken 9 ve 5, eksik 2ab = 4. a² − b² resminde sol \"49 − 9 = 40\", sağ \"10·4 = 40\"; L biçimli parça kesilip yan çevrilince kenarları a + b = 10 ve a − b = 4 olan dikdörtgen olur.",
        "explain": "(a + b)² = (a + b)(a + b) dağılmayla dört çarpım verir: a², ab, ba, b². a² + b² ortadaki iki dikdörtgeni unutur, fark her zaman 2ab'dir. Sayılarla denemek yalnız örnektir; resim a ve b ne olursa olsun geçerli bir akıl yürütmedir, çünkü bir alanı parçalara bölmek ya da parçaları kesip taşımak alanı değiştirmez."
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
        "predict": "−2x + 3 < 9'un çözümü x < −3 mü, x > −3 mü? x = −3 kümede mi?",
        "do": "03 sekmesini aç (varsayılan −2x + 3 < 9). \"Test noktası x\"i 0, −5 ve −3 yap. Sonra işareti ≤ seç. Aşağıdaki \"u ve v'yi k ile çarp\" bölümünde u = 2, v = 5 iken \"Çarpan k\"yı −1, 2,5 ve 0 yap.",
        "observe": "Çözüm \"x > −3\", aralık \"(−3, ∞)\" ve \"negatif sayıya bölündü, yön değişti\". x = 0: \"−2·0 + 3 = 3 < 9 doğru\"; x = −5: \"13 < 9 yanlış\"; x = −3: \"9 < 9 yanlış\", kümede değil. ≤ seçilince çözüm \"x ≥ −3\", aralık [−3, ∞) ve x = −3 artık kümede. k = −1: \"−2 > −5\", yön değişti; k = 2,5: \"5 < 12,5\", yön aynı kaldı; k = 0: \"0 = 0\", eşitsizlik eşitliğe döner.",
        "explain": "u < v ise v − u pozitiftir; k ile çarpınca fark k(v − u) olur ve işaretini k belirler. Negatif k sayı doğrusunu 0 etrafında aynalar, aynada sol ile sağ yer değiştirir. Sınırdaki noktanın dahil olup olmaması ise yalnız işaretin < mı ≤ mı olduğuna bağlıdır: sayı doğrusunda boş daire ile dolu daire. k = 0 bilgiyi yok eder, bu yüzden eşitsizlik 0 ile çarpılmaz."
      },
      {
        "title": "İki doğru: tek çözüm, çözüm yok, sonsuz çözüm",
        "predict": "Determinant sıfır olunca iki doğru ne yapar? Yöntemi değiştirmek sonucu değiştirir mi?",
        "do": "04 sekmesini aç (varsayılan x + y = 5, 2x − y = 1). Sırayla \"Kesirli çözüm\", \"Paralel\" ve \"Çakışık\" düğmelerine bas, her birinde adımları oku. Sonra \"Tek çözüm\"e dön ve \"Çözüm yöntemi\"ni \"Yerine koyma\" yap.",
        "observe": "Varsayılan: determinant \"1·(−1) − 2·1 = −3\", çözüm (2, 3), denetim \"(1) 5 = 5, (2) 1 = 1\". Kesirli çözüm (2x + 3y = 7, x − 4y = 2): determinant −11, çözüm (34/11, 3/11), yaklaşık (3,091; 0,273). Paralel (x + 2y = 4, 2x + 4y = −6): determinant 0, yok etme \"0 = 14\" ile biter, çözüm yok. Çakışık (x − y = 2, 3x − 3y = 6): determinant 0, \"0 = 0\", sonsuz çözüm. Yerine koymada y = −x + 5 yazılır ve yine (2, 3) bulunur.",
        "explain": "Determinant a₁b₂ − a₂b₁ sıfırsa iki doğrunun eğimi aynıdır; o zaman denklemlerden birini katlayıp çıkarmak y ile birlikte x'i de götürür. Kalan sabitlerin farkı sıfır değilse doğrular hiç buluşmaz, sıfırsa iki denklem aynı doğruyu anlatır. Kesirli çözüm, ızgarada kesişimin tam sayı noktasına düşmediğini gösterir; tam değeri Cramer kesirleri verir."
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
    "title": "Bir şeritten iki kenar",
    "prompt": "Bir dikdörtgenin alanı 60 cm², boyu eninden 7 cm fazla. Şeridi iki parçaya ayırarak eni nasıl bulursun? Problemden denkleme bölümünde Alan problemi seçeneğiyle yanıtını sına.",
    "steps": [
      "Eni x cm seç. Boy x + 7 cm olur. Dikdörtgenin alanını x² + 7x = 60 biçiminde yaz.",
      "7x alanlı şeridi ikiye ayır. Yarısını x kenarlı karenin üstüne, yarısını sağına koy. Eksik köşeyi doldurmak için 3,5² = 12,25 ekle. Yeni karenin alanı 72,25 cm² olur.",
      "Yeni karede (x + 3,5)² = 72,25. Sayılarla çalışırken x + 3,5 hem 8,5 hem −8,5 olabilir. Buradan x = 5 ve x = −12 çıkar.",
      "Kök formülü de aynı iki sonucu verir. x² + 7x − 60 = 0 için ayırt edici 7² + 240 = 289, kökler (−7 ± 17)/2.",
      "Dikdörtgende uzunluk pozitif olmalı. Eni 5 cm seçince boy 12 cm olur. Alanı 60 cm² ve boy farkı 7 cm. İki koşulu da sağladın."
    ],
    "result": "Denklemin iki kökü 5 ve −12’dir. Uzunluk pozitif olduğu için en 5 cm, boy 12 cm seçilir. Her iki koşulu da denetleyebilirsin. 12 − 5 = 7 cm boy farkını, 12 × 5 = 60 cm² ise alanı verir. Yalnız alanı kontrol etmek, örneğin 6 × 10 dikdörtgenini de yanlışlıkla kabul ederdi."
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
      "definition": "İki ifadenin eşit olduğunu söyleyen ve yalnız bazı değerlerde (çözümlerde) doğru olan önerme."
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
        "36 eklenir; kökler 2 ve −8",
        "9 eklenir; kökler 2 ve −8",
        "9 eklenir; kökler 4 ve −4",
        "3 eklenir; kök yalnız 2"
      ],
      "answer": 1,
      "explanation": "x² + 6x'i tam kare yapan (6/2)² = 9'dur: x² + 6x + 9 = (x + 3)². İki tarafa 9 eklenince (x + 3)² = 25, x + 3 = ±5, x = 2 ya da x = −8. Viète ile denetim: toplam −6 = −b/a, çarpım −16 = c/a."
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
      "explanation": "Determinant 1·4 − 2·2 = 0, yani doğruların eğimi aynı. İkinci denklem birincinin 2 katı olursa iki doğru çakışır: 2x + 4y = 8. Başka her k'de doğrular paraleldir ve yok etme 0 = (sıfır olmayan sayı) çelişkisiyle biter; sayfadaki \"Paralel\" hazırı k = −6 durumudur."
    },
    {
      "question": "Bir öğrenci x² = 5x denkleminin iki tarafını x'e bölüp x = 5 buluyor. Ne oldu?",
      "options": [
        "Doğru çözdü; tek kök 5'tir",
        "x = 0 kökünü kaybetti, çünkü x'e bölmek x ≠ 0 varsayımını gizlice ekler",
        "x = −5 kökünü kaybetti, çünkü karekök alırken ± unutuldu",
        "Denklem ikinci dereceden olduğu için kök formülü dışında bir yol kullanılamaz"
      ],
      "answer": 1,
      "explanation": "Bir sayıya bölmek ancak o sayı sıfır değilse geri alınabilir bir adımdır. Doğrusu bir tarafa toplayıp ortak çarpana ayırmak: x² − 5x = 0, x(x − 5) = 0; çarpım sıfırsa çarpanlardan biri sıfırdır, x = 0 ya da x = 5. x = 0 yerine konunca 0 = 0 verir."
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
      "question": "Birer kese kalktı. Sağdaki sekiz puldan hangilerini soldaki üç pulla eşlersin?",
      "description": "Sol kefede bir kese ile üç pul, sağda sekiz pul duruyor. Üstte x + 3 = 8 yazıyor."
    },
    "6 pul": {
      "at": 520,
      "question": "Soldaki üç pul bütün sağ kefenin ne kadarına karşılık geliyor?",
      "description": "Birer kese kaldırıldı. Solda bir kese ve üç pul, sağda altı pul var. Üç pul, altının yarısı."
    }
  }
};
