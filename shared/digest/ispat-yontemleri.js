window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ispat-yontemleri"] = {
  "slug": "ispat-yontemleri",
  "predict": "Her satırı yatay taşlarla doldurduktan sonra kalan sütuna kaç dikey taş sığar? Açık bir hücre kalır mı?",
  "transfer": {
    "prompt": "“Ardışık üç tam sayının toplamı her zaman üçün katıdır” diyorsun. Yüz örnek denemeden bunu ortadaki sayı yardımıyla nasıl gösterirsin?",
    "answer": "Ortadaki sayıya n de. Bir önceki sayı n’den bir eksik, bir sonraki bir fazladır. Topladığında eksikle fazla birbirini götürür ve her tam sayı için 3n kalır."
  },
  "title": "İspat Yöntemleri: Örnekten Kesinliğe",
  "field": "Matematik",
  "level": "Lise",
  "minutes": 45,
  "tagline": "Kenarında tek sayıda hücre olan bir kareyi iki hücrelik taşlarla doldurmayı dene. Karşıt tersin nasıl çalıştığını gör, örneğin nerede bittiğini ve ispatın nerede başladığını araştır.",
  "hook": "İki hücrelik taşlarla kare bir panoyu boşluk bırakmadan kapladım. Panoyu görmeden bir kenarında çift sayıda hücre olduğunu söyleyebilir misin?",
  "bigIdea": "Kenarında tek sayıda hücre bulunan her karenin alanı tek sayıdır. Böylece “n² çiftse n çifttir” önermesinin karşıt tersini kanıtladın. İki önerme tam olarak aynı durumda yanlışlanacağı için birinin ispatı öteki için de geçerlidir.",
  "story": [
    "5 × 5 kareye önce on yatay taş yerleştir. Her satırda en sağdaki hücre boş kaldı. Bu beş hücreye iki dikey taş koy. Son hücreyi boş gördüğünde arkadaşın itiraz ediyor. “Taşları başka sırada yerleştirseydin belki hepsi sığardı.”",
    "Bu itirazı yalnız bir döşemeye bakarak geçiştiremezsin. Bütün taşları çıkar. Her taş tam iki hücre kapladığına göre kaç tane koyarsan koy, örttüğün hücrelerin sayısı çift olacak. Panonun 25 hücresi var. Şimdi bir hücreyi açıkta bırakma zorunluluğunu, ilk yerleştirme biçiminden bağımsız olarak gösterdin.",
    "Öte yandan 25 sayısı yalnızca bir örnek. 7 × 7 kareyi deneyince yine bir hücre artıyor. Bu kez sayıları harflerle yaz. Kenar 2k + 1 olduğunda her satırda k yatay, son sütunda k dikey taş vardır. Toplam nk + k taş tam 2(nk + k) hücre kaplar. Bir hücre de artar. Bu döşeme her pozitif tek kenar için kurulabilir.",
    "Sıra bütün tam sayılarda. Negatif bir kenar çizmek gerekmez. Bir tam sayının karesi mutlak değerinin karesine eşittir. Aynı sonucu (2k + 1)² = 2(2k² + 2k) + 1 bağıntısı da verir. Burada k negatif de olabilir. Sıfır ise zaten çifttir."
  ],
  "core": [
    {
      "heading": "Önerme, niceleyici ve karşı örnek",
      "body": "“7 asaldır” doğru, “7 çifttir” yanlış birer önermedir. “x > 3” ifadesi ise x’in değeri belirlenmemişse açık önermedir. “Her asal tektir” cümlesini çürütmek için tek bir çift asal bulman yeter. 2 böyle bir karşı örnektir. Birden fazla niceleyici varsa sırasına dikkat et. Her doğal sayıdan büyük bir asal bulabilirsin. Ama bütün doğal sayılardan büyük tek bir asal seçemezsin.",
      "formula": "¬∀n P(n) ≡ ∃n ¬P(n)  ·  ¬∃n P(n) ≡ ∀n ¬P(n)  ·  ¬(p ⇒ q) ≡ p ∧ ¬q",
      "formulaNote": "Sayfanın 01 sekmesindeki altı değilleme sorusu bu üç kuralı sınar; 5. sekmedeki dokuzuncu hatalı ispat, niceleyicilerin yerini değiştirmenin nasıl yanlış bir sonuç ürettiğini gösterir."
    },
    {
      "heading": "Koşullu önerme, karşıtı, tersi ve karşıt tersi",
      "body": "“n² çiftse n çifttir” iddiasını yanlışlayan bir tam sayı arıyorsun. Karesi çift, kendisi tek olmalı. Karşıt tersini yaz. “n tekse n² tektir.” Bu cümleyi yanlışlamak için de aynı tür sayıyı bulman gerekir. Her tek tam sayı n = 2k + 1 biçimindedir. Karesi 2(2k² + 2k) + 1 eder. Aradığın karşı örnek yoktur. Yalnızca ok yönünü değiştirerek elde ettiğin karşıt önerme ise başka bir iddiadır.",
      "formula": "p ⇒ q ≡ ¬q ⇒ ¬p  ·  q ⇒ p ≡ ¬p ⇒ ¬q",
      "formulaNote": "Başlangıçta p ⇒ q var. Okun yönünü değiştirip iki tarafı da değillersen ¬q ⇒ ¬p elde edersin. İlk bölümde dört biçimin hangi satırlarda yanlışlandığını karşılaştırabilirsin."
    },
    {
      "heading": "Çelişki ile ispat: √2 bir kesir değildir",
      "body": "Bir q önermesini kanıtlamak için ¬q'yu varsayıp bir önermeyle değilinin birlikte doğru olduğu bir duruma varılır; böyle bir durum imkânsız olduğundan varsayım yanlıştır. Klasik örnek: √2 = p/q olsun; p ve q pozitif tam sayılar ve kesir sadeleşmiş, yani 1'den büyük ortak bölenleri yok. Kare alınca p² = 2q², demek ki p² çifttir; karşıt ters ile kanıtlanan sonuca göre p de çifttir, p = 2r. Yerine konunca 4r² = 2q², yani q² = 2r²; aynı gerekçeyle q de çifttir. O hâlde 2, hem p'yi hem q'yu böler ve bu, kesrin sadeleşmiş olmasıyla çelişir. Demek ki √2 hiçbir p/q'ya eşit değildir. Dikkat: ispat, \"her pozitif rasyonel sayı sadeleşmiş bir kesirle yazılabilir\" bilgisine dayanır ve onu açıkça söyler.",
      "formula": "p² = 2q² ⇒ p = 2r ⇒ q² = 2r² ⇒ 2 | q",
      "formulaNote": "02 sekmesindeki \"√2 için kesir ara\" tezgâhı her payda için en yakın payı dener: |p² − 2q²| en az 1'e iner, 0 olmaz. Bu ispatın öngördüğünün gözlemidir, ispatın kendisi değil."
    },
    {
      "heading": "Durumlara ayırma ve varlık ispatı",
      "body": "<strong>Durumlara ayırmada</strong> bütün olasılıkları kapsayan birkaç hâl seçilir ve iddia her hâlde ayrı kanıtlanır. n çiftse n = 2k ve n² = 4k², 4'e bölümden kalan 0; n tekse n² = 4(k² + k) + 1, kalan 1. Buradan iki satırda yeni bir sonuç çıkar: iki karenin toplamı 4'e bölündüğünde 0, 1 ya da 2 kalanını verir, hiçbir zaman 3'ü değil; öyleyse 3, 7, 11, 15 … gibi 4k + 3 biçimli sayılar iki karenin toplamı olamaz. <strong>Varlık ispatı</strong> \"öyle bir x vardır\" der. Yapıcı olanı x'i gösterir: (k + 1)! + 2, …, (k + 1)! + (k + 1) sayılarının her biri, 2 ≤ j ≤ k + 1 için j'ye bölünür ve j'den büyüktür, yani k ardışık bileşik sayı vardır. Yapıcı olmayan ispat, √2^√2 rasyonel de olsa irrasyonel de olsa irrasyonel a, b ile aᵇ'nin rasyonel olabileceğini gösterir, ama hangi hâlin geçerli olduğunu söylemez.",
      "formula": "n² ≡ 0 ya da 1 (mod 4)  ·  j | (k + 1)! + j,  2 ≤ j ≤ k + 1",
      "formulaNote": "02 sekmesinde \"Hangi hâl?\" tezgâhı n = 7 için 49 = 4 · 12 + 1 gösterir; \"Ardışık bileşikler\" k = 5'te 722'den 726'ya beş bileşik sayıyı çarpanlarıyla listeler."
    },
    {
      "heading": "Tümevarım: taban, adım ve neden geçerli olduğu",
      "body": "Her n ≥ 1 için P(n)'yi kanıtlamak için iki şey gösterilir: <strong>taban</strong> P(1) doğrudur; <strong>adım</strong>, her k ≥ 1 için P(k) doğruysa P(k + 1) de doğrudur. Örnek: 1 + 2 + … + n = n(n + 1)/2. Taban: 1 = 1 · 2/2. Adım: 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, ki bu P(k + 1)'dir. İlke neden geçerli? P'nin yanlış olduğu sayılar varsa, doğal sayıların her boş olmayan alt kümesinin bir en küçük elemanı bulunduğundan (iyi sıralama) bunların en küçüğü m olsun. P(1) doğru olduğundan m ≥ 2; m − 1 < m olduğundan P(m − 1) doğrudur ve adım P(m)'yi verir: çelişki. <strong>Güçlü tümevarımda</strong> P(k + 1) için daha küçük durumların hepsi kullanılır; 1'den büyük her sayının asalların çarpımı olduğu böyle kanıtlanır, çünkü k + 1 = a · b'deki a ve b, k'dan çok daha küçük olabilir.",
      "formula": "P(1) ∧ ∀k ≥ 1 [P(k) ⇒ P(k + 1)]  ⇒  ∀n ≥ 1 P(n)",
      "formulaNote": "İki parçadan biri eksikse hiçbir şey kanıtlanmaz: \"n² + n tektir\" iddiasının adımı doğrudur (tek + çift = tek), ama tabanı yanlıştır ve iddia hiçbir n için doğru değildir."
    }
  ],
  "lab": {
    "intro": "<strong>Yöntemler</strong> bölümünde Teorem 2’nin altında 5, 6 ve 7’yi dene. Bir örnekle genel bir gerekçe arasındaki farkı görmek için <a href=\"#asal-siniri\">kırk asalın ardından gelen değeri</a> de incele.",
    "experiments": [
      {
        "title": "Kırk başarı, bir yenilgi",
        "predict": "n² + n + 41 ifadesi ilk kırk denemede hep asal çıkarsa bir sonraki sonuç hakkında hangi varsayımı yaparsın?",
        "do": "02 · Yöntemler sekmesinde “Karşı örnek ve iddiayı sına” bölümünü aç. n² + n + 41 iddiası seçiliyken “Karşı örnek ara”ya bas. Ardından n² − n + 41 iddiasını seç. İki karşı örneğin n değerleriyle bu değerlerde elde edilen sayıları ayrı karşılaştır.",
        "observe": "İlk ifade n = 40, ikinci ifade n = 41 için 1 681 verir. İki değer de 41 × 41 olduğundan bileşiktir.",
        "explain": "İlk ifadedeki 40² + 40 + 41 toplamını 40 × 41 + 41 biçiminde yaz. Aynı düşünceyle p bir asal ve n = p − 1 iken n² + n + p ifadesinin p² verdiğini gösterebilirsin."
      },
      {
        "title": "Yüz bin deneme yetmez",
        "predict": "991n² + 1 hiç tam kare olur mu? n'yi 1'den 100 000'e kadar denediğinizde bir karşı örnek bulunmazsa iddiayı doğru sayar mıydınız?",
        "do": "Aynı kum havuzunda \"Hazır iddia\" menüsünden \"991n² + 1 hiçbir n ≥ 1 için tam kare değildir\"i seçin ve \"Karşı örnek ara\"ya basın. \"Bu iddia hakkında\" notunu sonuna kadar okuyun.",
        "observe": "\"Denenen n\" 100 000, \"Karşı örnek\" bulunmadı. Not ise iddianın yanlış olduğunu söyler: 991n² + 1'i tam kare yapan en küçük n, 29 basamaklı 12 055 735 790 331 359 447 442 538 767 sayısıdır; sayfa bu çözümü √991'in zincir kesrinden hesaplayıp eşitliği tam sayı aritmetiğiyle doğrular.",
        "explain": "Başarısız bir arama ispat değildir: sonsuz sayıda n vardır ve hiçbir sonlu tarama hepsini kapsamaz. Buradaki iddia, x² − 991n² = 1 Pell denkleminin hiç pozitif çözümü olmadığını söylemekle aynıdır; çözüm vardır ama ilki bir trilyonu çok aşan bir sayıdadır. Goldbach notu da aynı dersi tersinden verir: 4 × 10¹⁸'e kadar denenmiş bir san hâlâ teorem değildir."
      },
      {
        "title": "Karşıtı ile karşıt tersi",
        "predict": "Bir iddiada yalnızca okun yönünü ters çevirirsen hangi karşı örneği kaçırabilirsin?",
        "do": "Önerme bölümünde “n 4’e bölünüyorsa çifttir” cümlesini incele. Yöntemler bölümünde 5 × 5, 6 × 6 ve 7 × 7 kareleri sırayla kur.",
        "observe": "2 çifttir ama 4’e bölünmez. Kare örneğinde 5 ve 7 için birer hücre artıyor, 6 için bütün hücreler kapanıyor.",
        "explain": "Karşıt ters, ok yönüyle birlikte iki tarafın doğruluk koşullarını da tersine çevirir. n² çiftken n’nin tek olması, “n tekse n² tektir” cümlesini de yanlışlardı."
      },
      {
        "title": "Kopuk halka",
        "predict": "Tümevarımın tabanı kalkarsa ya da adım bir yerde kanıtlanamazsa ne kanıtlanmış olur? Kopuk halkanın ötesindeki önermeler yanlış mı olur?",
        "do": "03 · Tümevarım sekmesinde \"İt\" düğmesine basın. Sonra \"Kopuk halka\" kaydırıcısını k = 4'e getirip yeniden \"İt\"e basın. En sonda kaydırıcıyı \"yok\"a geri alın, \"Taban: P(1) kanıtlandı\" kutusunun işaretini kaldırın ve bir kez daha itin.",
        "observe": "Varsayılan durumda \"Kanıtlanan önermeler\" P(1) … P(10), \"Kanıtlanmayan\" \"yok (bu on tanede)\". k = 4'te kanıtlanan P(1) … P(4), kanıtlanmayan P(5) … P(10). Taban kapalıyken kanıtlanan \"hiçbiri\" ve durum satırı \"n² + n tektir\" iddiasını örnek verir.",
        "explain": "Tümevarım iki parça ister: taban ilk dominoyu iter, adım her dominonun bir sonrakini devirmesini sağlar. Kopuk halka, P(5) ve sonrasının yanlış olduğunu söylemez; yalnız kanıtlanmadığını söyler. Tabansız bir adım ise doğru olsa bile hiçbir şey kanıtlamaz. 05 sekmesindeki \"Bütün atlar aynı renktir\" ispatında halka k = 1'de kopar: iki atlık grupta iki alt grubun ortak atı yoktur."
      }
    ]
  },
  "wow": [
    {
      "title": "Listenin dışında bir asal",
      "body": "İlk altı asalın çarpımına bir ekle. 30 031 = 59 × 509 elde edersin. Bu sayının kendisi bileşik. Ama listedeki her asala bölündüğünde bir kalanını veriyor. Böylece sayının bir asal bölenini seçtiğinde listenin dışından bir asal bulmuş oluyorsun."
    },
    {
      "title": "29 basamaklı ilk karşı örnek",
      "body": "991n² + 1 ifadesi n = 1'den 12 055 735 790 331 359 447 442 538 766'ya kadar hiçbir n için tam kare değildir; bir sonraki n'de tam kare olur. Bilgisayarla saniyede milyarlarca deneme yapsanız da oraya ulaşamazsınız. Sayfa bu sayıyı aramayla değil, √991'in zincir kesrinden bir kuramla bulur ve sonra tam sayı aritmetiğiyle doğrular."
    },
    {
      "title": "Euler'in 641'i",
      "body": "Fermat, 2^(2ⁿ) + 1 biçimindeki sayıların hep asal olduğunu tahmin etmişti ve ilk beşi (3, 5, 17, 257, 65 537) gerçekten asaldır. Euler 1732'de altıncısını, 4 294 967 297'yi 641'e bölerek tahmini çürüttü: 641 · 6 700 417. Bugüne kadar başka asal Fermat sayısı bulunamadı; 02 sekmesindeki hazır iddia aynı karşı örneği n = 5'te yakalar."
    }
  ],
  "worked": {
    "title": "Aynı toplamı iki yoldan kanıtla",
    "prompt": "1/(1 × 2) + 1/(2 × 3) + … + 1/(n(n + 1)) toplamının her pozitif n için n/(n + 1) olduğunu göster. Tümevarım ve sadeleştirme yöntemleri aynı sonuca nasıl ulaşıyor?",
    "steps": [
      "İlk terim 1/2. Formülde n yerine 1 yazınca da 1/2 elde ettin.",
      "İlk k terimin toplamının k/(k + 1) olduğunu varsay. Sıradaki terim 1/((k + 1)(k + 2)).",
      "Ortak payda (k + 1)(k + 2). Pay k(k + 2) + 1 = (k + 1)² olur. Toplam (k + 1)/(k + 2) çıkar. Başlangıç ve geçiş birlikte tümevarımı tamamlar.",
      "Şimdi tek bir terimi parçala. 1/(i(i + 1)) = 1/i − 1/(i + 1). Örneğin 1/6 = 1/2 − 1/3.",
      "Ardışık farkları toplayınca her iç kesir bir kez artı, bir kez eksi işaretiyle çıkar. Geriye ilk ve son uçlar kalır."
    ],
    "result": "1 − 1/(n + 1) = n/(n + 1). Tümevarım bir sonraki toplamın neden doğru olduğunu gösterdi. Ardışık farklar ise formülün nereden geldiğini görünür kıldı."
  },
  "misconceptions": [
    {
      "myth": "Bir iddia yüzlerce, binlerce örnekte doğru çıktıysa kanıtlanmış sayılır.",
      "truth": "Örnekler yalnız çürütebilir. n² + n + 41 kırk örnekte asal çıkıp n = 40'ta bozulur; 991n² + 1 ilk 100 000 n'de tam kare olmaz, ama 29 basamaklı bir n'de olur. Bir \"her\" iddiası ancak bütün n'leri birden kapsayan genel bir akıl yürütmeyle kanıtlanır."
    },
    {
      "myth": "Bir önerme doğruysa karşıtı da (q ⇒ p) doğrudur; tersi de önermeyle aynı şeyi söyler.",
      "truth": "Önermeye denk olan yalnız karşıt tersidir (¬q ⇒ ¬p). \"n 4'e bölünüyorsa çifttir\" doğru, karşıtı \"n çiftse 4'e bölünür\" yanlış: 2, 6, 10 … çifttir ama 4'e bölünmez. Tersi ¬p ⇒ ¬q, karşıtla denktir ve aynı sayılarda yanlışlanır. 05 sekmesindeki \"Tersini kanıtlamak\" ispatı bu hatayı yapar."
    },
    {
      "myth": "Tümevarımda asıl iş adımdır; tabanı denetlemek bir formalitedir.",
      "truth": "Taban olmadan hiçbir domino itilmez. \"n² + n tektir\" iddiasında adım kusursuzdur, ama n = 1'de 1 + 1 = 2 çifttir ve iddia hiçbir n için doğru değildir. Ters yönde de dikkat gerekir: adım, tabanın başladığı yerden itibaren her k için geçmelidir; \"Bütün atlar aynı renktir\" ispatı k = 1'de çöker."
    },
    {
      "myth": "Öklid asalların sonsuzluğunu çelişkiyle kanıtladı; çelişki en güçlü yöntemdir.",
      "truth": "Öklid'in IX.20 önermesi doğrudandır: verilen her sonlu asal listesinin dışında bir asal bulunduğunu, listedekilerin çarpımına 1 ekleyerek gösterir. Çelişki kalıbından kurtarılabilen ispatlar çoğu zaman daha bilgilendiricidir; burada her listeye yeni bir asal üreten bir yol verir."
    }
  ],
  "glossary": [
    {
      "term": "Önerme",
      "definition": "Doğru ya da yanlış olduğu belli olan cümle; değeri bir değişkene bağlı olan \"x > 3\" gibi cümlelere açık önerme denir."
    },
    {
      "term": "Niceleyici",
      "definition": "Bir açık önermenin kaç değer için iddia edildiğini söyleyen \"her\" (∀) ya da \"en az bir\" (∃) sözcüğü."
    },
    {
      "term": "Karşı örnek",
      "definition": "\"Her n için P(n)\" iddiasını sağlamayan tek bir n; iddiayı çürütmek için yeter."
    },
    {
      "term": "Karşıt ters",
      "definition": "p ⇒ q önermesinden türetilen ¬q ⇒ ¬p; önermeyle mantıksal olarak denktir. Karşıtı q ⇒ p, tersi ¬p ⇒ ¬q'dur."
    },
    {
      "term": "Çelişki ile ispat",
      "definition": "Kanıtlanacak önermenin değilini varsayıp bir önermeyle değilinin birlikte doğru olduğu sonuca varma ve varsayımı bu yüzden reddetme yöntemi."
    },
    {
      "term": "Tümevarım",
      "definition": "P(1)'in doğru olduğunu ve her k için P(k)'den P(k + 1)'in çıktığını göstererek P(n)'yi bütün doğal sayılar için kanıtlama yöntemi."
    },
    {
      "term": "Yardımcı teorem (lemma)",
      "definition": "Asıl amacı daha büyük bir ispata basamak olmak olan kanıtlanmış önerme; \"n² çiftse n çifttir\" √2 ispatında böyle kullanılır."
    },
    {
      "term": "San (konjektür)",
      "definition": "Doğru olduğu düşünülen ama henüz kanıtlanmamış iddia; Goldbach sanı gibi. Kanıtlanınca teorem, çürütülünce yanlış önerme olur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Matematik bölümlerinin ilk yılında \"Soyut Matematik\" ya da \"Matematiğe Giriş\" adıyla okutulan ders tam olarak bu sayfanın konusudur: önermeler, niceleyiciler, kümeler ve fonksiyonlar, ardından doğrudan, karşıt ters, çelişki ve tümevarım ile ispat yazmak. Fark yazımdadır: üniversitede ispat artık bir tezgâhla izlenmez, her satırı gerekçesiyle kâğıda dökülür ve okunur.",
      "Sonraki derslerin hepsi bu araçları kullanır. Analizde limitin ε–δ tanımı iç içe geçmiş niceleyicilerle kurulur ve \"limit L değildir\" demek o niceleyicileri doğru değillemeyi gerektirir. Ayrık matematik ve çizge kuramında tümevarım her hafta karşınıza çıkar; lineer ve soyut cebirde teoremler birkaç aksiyomdan çıkarılır. Bilgisayar biliminde bir döngünün doğru çalıştığını göstermek, döngü değişmezi üzerine bir tümevarımdır; durma probleminin çözülemezliği ise çelişki ile ve köşegen yöntemiyle kanıtlanır."
    ],
    "topics": [
      "Soyut Matematik / Matematiğe Giriş",
      "Analiz: ε–δ ispatları",
      "Ayrık Matematik",
      "Çizge Kuramı",
      "Lineer ve Soyut Cebir",
      "Algoritmaların doğruluğu: döngü değişmezi",
      "Hesaplanabilirlik ve köşegen yöntemi"
    ]
  },
  "quiz": [
    {
      "question": "01 sekmesinde \"n 6'ya bölünüyorsa 3'e bölünür\" önermesini N = 100 ile sayıyorsunuz. Karşıt tersi ile tersi kaçar karşı örnek verir?",
      "options": [
        "Karşıt tersi 0, tersi 17",
        "Karşıt tersi 17, tersi 0",
        "İkisi de 0",
        "Karşıt tersi 0, tersi 33"
      ],
      "answer": 0,
      "explanation": "Önerme doğrudur (n = 6k = 3 · 2k), karşıt tersi ona denk olduğundan 0 karşı örnek verir. Tersi karşıtıyla denktir: 3'e bölünüp 6'ya bölünmeyen sayılar, yani 3, 9, 15, …, 99. 100'e kadar 33 tane 3'ün katından 16'sı 6'nın katı, geriye 17 kalır."
    },
    {
      "question": "Domino modelinde taban açık ve \"Kopuk halka\" k = 7. \"İt\"e bastıktan sonra P(9) için ne söylenebilir?",
      "options": [
        "P(9) yanlıştır",
        "P(9) kanıtlanmamıştır; doğru da olabilir, yanlış da",
        "P(9) kanıtlanmıştır, çünkü taban sağlam",
        "P(9) kanıtlanmıştır, çünkü P(8) ⇒ P(9) halkası sağlam"
      ],
      "answer": 1,
      "explanation": "Kanıtlanan P(1) … P(7)'dir. P(7) ⇒ P(8) kanıtlanmadığı için P(8)'e ulaşılamaz; P(8) ⇒ P(9)'un sağlam olması, ilk domino P(8)'e kadar düşmedikçe işe yaramaz. Kopuk halka yanlışlık değil, kanıt eksikliği demektir."
    },
    {
      "question": "Biri \"her n ≥ 1 için 2ⁿ ≥ n²\" iddiasını şöyle kanıtlıyor: taban n = 1'de 2 ≥ 1; adımda 2ᵏ⁺¹ = 2 · 2ᵏ ≥ 2k² ≥ (k + 1)². 2k² ≥ (k + 1)² eşitsizliği ise yalnız k ≥ 3 için doğrudur. Doğru değerlendirme hangisi?",
      "options": [
        "İspat doğrudur, çünkü taban da adım da kâğıtta yazılı",
        "Adım k = 1 ve k = 2'de geçmez; iddia n = 3'te gerçekten yanlıştır (8 < 9), ama taban n = 4'ten başlatılınca n ≥ 4 için kanıtlanır",
        "Adım hiçbir k için geçmez; iddia her n için yanlıştır",
        "Tabanı n = 2 yapmak hatayı düzeltir"
      ],
      "answer": 1,
      "explanation": "2k² − (k + 1)² = k² − 2k − 1, k ≥ 3 için pozitiftir, k = 1 ve 2'de negatiftir. Kopuk halkalar P(1) ⇒ P(2) ve P(2) ⇒ P(3)'tür ve n = 3'te 2³ = 8 < 9 = 3² ile iddia bozulur. n = 4'te 16 ≥ 16 tabanıyla adım k ≥ 4 için geçerlidir. 05 sekmesindeki yedinci hatalı ispat budur."
    }
  ],
  "next": [
    {
      "href": "tek-sayi-toplam3.html",
      "title": "Tek Sayılardan Kareye",
      "why": "Önşart dizisinde sıradaki sayfa: 1 + 3 + … + (2n − 1) = n² eşitliğini resimle, eşlemeyle ve tümevarımla kanıtlayarak ilk ispatlarınızı kendiniz kurarsınız."
    },
    {
      "href": "kumeler-bagintilar-ve-fonksiyonlar.html",
      "title": "Kümeler, Bağıntılar ve Fonksiyonlar: Matematiğin Ortak Dili",
      "why": "Önşart dizisinde sonraki halka: küme, bağıntı ve fonksiyon tanımları burada öğrenilen ispat yöntemleriyle kullanılır; iki kümenin eşitliğini ya da bir fonksiyonun birebirliğini kanıtlamak bu sayfanın kalıplarına dayanır."
    },
    {
      "href": "kombinatorik-ve-sayma.html",
      "title": "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan",
      "why": "Güvercin yuvası ilkesi, hangisi olduğunu söylemeden bir şeyin var olduğunu kanıtlayan yapıcı olmayan varlık ispatlarının en bilinen örneğidir."
    },
    {
      "href": "asal-rsa.html",
      "title": "Asal Sayılar ve RSA: Elekten Şifreye",
      "why": "Bu sayfadaki asal sayı iddiaları sayı kuramına bağlanır: Öklid algoritması, Euler teoremi, asallık sınamaları ve iki asaldan kurulan RSA."
    }
  ],
  "sources": [
    {
      "title": "Öklid · Elemanlar, IX.20",
      "url": "https://mathcs.clarku.edu/~djoyce/java/elements/bookIX/propIX20.html",
      "note": "Her sonlu asal listesinin dışında yeni bir asal bulunduğunu gösteren özgün ispatın İngilizce çevirisi."
    },
    {
      "title": "Mathematical induction (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Mathematical_induction",
      "note": "Tarihçe: el-Kerecî, Maurolico (1575), Pascal (1665) ve 19. yüzyıldaki biçimsel kuruluş."
    },
    {
      "title": "Hippasus (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Hippasus",
      "note": "Boğulma anlatıları, Pappus ve Iamblichus'un birbirini tutmayan aktarımları; keşfin Hippasus'a bağlanmasının kanıtsızlığı."
    },
    {
      "title": "Heegner number (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Heegner_number",
      "note": "Rabinowitsch 1913: n² + n + p'nin asallığı ile sınıf sayısı 1 arasındaki bağ; Heegner 1952, Baker ve Stark 1966. Euler 1732 ve 641 için sayfanın kaynakçasındaki Fermat number maddesine bakın."
    },
    {
      "title": "Goldbach's conjecture (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Goldbach%27s_conjecture",
      "note": "7 Haziran 1742 mektubu, Euler'in yanıtı, Pipping 1938 ve 4 × 10¹⁸'e kadar bilgisayar doğrulaması."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "5 × 5": {
      "at": 530,
      "question": "İlk dikey taş yerleştiğinde son sütunda kaç hücreyi daha kapatman gerekiyor?",
      "description": "On yatay taş ile bir dikey taş yerleşti. Son sütunda henüz bir eşleme tamamlanmamış üç hücre var."
    },
    "7 × 7": {
      "at": 600,
      "question": "Son sütunda üçüncü taş henüz yerleşirken kaç tam dikey çift var?",
      "description": "Yirmi bir yatay çifte iki dikey çift eklendi. Üçüncü dikey taş yerleşiyor, köşeye bir eş kalmıyor."
    }
  }
};
