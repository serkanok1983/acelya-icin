window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ispat-yontemleri"] = {
  "slug": "ispat-yontemleri",
  "predict": "Son sütundaki taşları da yerleştirdiğinde kaç taş kullanmış, kaç kareyi açıkta bırakmış olacaksın? Taşların yönü bu kalanı değiştirir mi?",
  "transfer": {
    "prompt": "Bir toplantıda herkesin tam üç kişiyle el sıkıştığı söyleniyor. Toplantıda yedi kişi varsa bu mümkün mü? Bir el sıkışmanın kaç kişinin hesabına girdiğini düşün.",
    "answer": "Yedi kişi için 7 × 3 = 21 kayıt gerekirdi. Her el sıkışma iki kişi tarafından sayıldığı için toplam çift olmalı. 21 tek olduğundan anlatılan toplantı mümkün değil."
  },
  "title": "İspat Yöntemleri: Örnekten Kesinliğe",
  "field": "Matematik",
  "level": "Lise",
  "minutes": 45,
  "tagline": "İki köşesi eksik bir tahtayı taşlarla örtmeyi dene. Bir örneğin neyi kanıtlayabileceğini ve tüm dizilişleri nasıl eleyebileceğini keşfet.",
  "hook": "Bir kare hep açıkta kalıyor. Taşları başka türlü dizsen kapanır mı? Bir domino taşı yan yana ya da alt alta iki kareyi örtüyor. Beş sıra ve her sırada beş kare var. Son taşın sığmaması, ilk taşları yanlış koyduğun anlamına gelebilir. Hiçbir dizilişin işe yaramayacağını nasıl gösterirsin?",
  "bigIdea": "Bir taş koyunca boş kare sayısı iki azalır. <strong>Tek sayıdan iki çıkarırsan yine tek sayı kalır.</strong> 25 ile başlayınca sıfıra ulaşamazsın. Bu gerekçe, henüz denemediğin bütün yerleşimleri de kapsıyor.",
  "story": [
    "5 × 5 kareye önce on yatay taş yerleştir. Her satırda en sağdaki hücre boş kaldı. Bu beş hücreye iki dikey taş koy. Son hücreyi boş gördüğünde arkadaşın itiraz ediyor. “Taşları başka sırada yerleştirseydin belki hepsi sığardı.”",
    "Bu itirazı yalnız bir döşemeye bakarak geçiştiremezsin. Bütün taşları çıkar. Her taş tam iki hücre kapladığına göre kaç tane koyarsan koy, örttüğün hücrelerin sayısı çift olacak. Panonun 25 hücresi var. Şimdi bir hücreyi açıkta bırakma zorunluluğunu, ilk yerleştirme biçiminden bağımsız olarak gösterdin.",
    "Öte yandan 25 sayısı yalnızca bir örnek. 7 × 7 kareyi deneyince yine bir hücre artıyor. Bu kez sayıları harflerle yaz. Kenar 2k + 1 olduğunda her satırda k yatay, son sütunda k dikey taş vardır. Toplam nk + k taş tam 2(nk + k) hücre kaplar. Bir hücre de artar. Bu döşeme her pozitif tek kenar için kurulabilir.",
    "Sıra bütün tam sayılarda. Negatif bir kenar çizmek gerekmez. Bir tam sayının karesi mutlak değerinin karesine eşittir. Aynı sonucu (2k + 1)² = 2(2k² + 2k) + 1 bağıntısı da verir. Burada k negatif de olabilir. Sıfır ise zaten çifttir."
  ],
  "core": [
    {
      "heading": "Bir örnek ne zaman yeter?",
      "body": "“Her tek sayı asaldır” iddiasını 3, 5 ve 7 doğruluyor gibi görünür. 9 ise tek ve 3 × 3 olduğu için iddiayı çürütür. “Tek bir bileşik sayı var mı?” sorusunu aynı örnekle yanıtlayabilirsin.",
      "formula": "¬∀n P(n) ≡ ∃n ¬P(n)  ·  ¬∃n P(n) ≡ ∀n ¬P(n)  ·  ¬(p ⇒ q) ≡ p ∧ ¬q",
      "formulaNote": "Önce hangi nesneden söz ettiğini, sonra onun sağlaması gereken koşulu yaz.",
      "more": "“Her” ve “bazı” yer değiştirirse ne olur?",
      "advancedFormula": true,
      "further": [
        "“7 asaldır” doğru, “7 çifttir” yanlış birer önermedir. “x > 3” ifadesi ise x’in değeri belirlenmemişse açık önermedir. “Her asal tektir” cümlesini çürütmek için tek bir çift asal bulman yeter. 2 böyle bir karşı örnektir. Birden fazla niceleyici varsa sırasına dikkat et. Her doğal sayıdan büyük bir asal bulabilirsin. Ama bütün doğal sayılardan büyük tek bir asal seçemezsin."
      ]
    },
    {
      "heading": "Kareden kenara nasıl dönersin?",
      "body": "Kenar tekse her satırın sonunda bir kare artar. Satır sayısı da tek olduğundan artanları ikişer eşleyip bitiremezsin. Demek ki toplam kare sayısı çiftse kenar da çift olmalı. Buna <strong>karşıt ters</strong> yoluyla ispat denir.",
      "formula": "p ⇒ q ≡ ¬q ⇒ ¬p  ·  q ⇒ p ≡ ¬p ⇒ ¬q",
      "formulaNote": "Başlangıçta p ⇒ q var. Okun yönünü değiştirip iki tarafı da değillersen ¬q ⇒ ¬p elde edersin. İlk bölümde dört biçimin hangi satırlarda yanlışlandığını karşılaştırabilirsin.",
      "more": "İki cümlenin karşı örneği neden aynı?",
      "advancedFormula": true,
      "further": [
        "“n² çiftse n çifttir” iddiasını yanlışlayan bir tam sayı arıyorsun. Karesi çift, kendisi tek olmalı. Karşıt tersini yaz. “n tekse n² tektir.” Bu cümleyi yanlışlamak için de aynı tür sayıyı bulman gerekir. Her tek tam sayı n = 2k + 1 biçimindedir. Karesi 2(2k² + 2k) + 1 eder. Aradığın karşı örnek yoktur. Yalnızca ok yönünü değiştirerek elde ettiğin karşıt önerme ise başka bir iddiadır."
      ]
    },
    {
      "heading": "Varsayım kendi kendini çürütürse",
      "body": "25 karelik tahtayı tam örttüğünü varsay. Kullandığın taş sayısı k ise 2k = 25 olmalı. Hiçbir tam sayı bunu sağlayamaz. Bu çelişki başlangıçtaki varsayımı eler.",
      "formula": "p² = 2q² ⇒ p = 2r ⇒ q² = 2r² ⇒ 2 | q",
      "formulaNote": "İspatı tamamlayan, p ve q’nun aynı anda çift olmasıyla sadeleşmiş kesir koşulunun çatışmasıdır.",
      "more": "Aynı yöntemi √2 için kullan",
      "advancedFormula": true,
      "further": [
        "√2 bir kesir olsaydı onu sadeleşmiş p/q biçiminde yazabilirdin. Burada p ve q pozitif tam sayılar. Kare alınca p² = 2q² olur. p² çiftse p de çift olmalı. Az önceki sonucun işe yaradığı yer burası.",
        "p = 2r yazınca q² = 2r² bulursun. O hâlde q da çift. Kesri 2 ile sadeleştirebilirsin. Oysa en başta sadeleşmiş bir kesir seçtin. Çelişki, √2’nin rasyonel olduğu varsayımından geldi."
      ]
    },
    {
      "heading": "Bütün durumları kapsa",
      "body": "Kenar çiftse her satırı yatay taşlarla doldurabilirsin. Tekse bir kare mutlaka açıkta kalır. İki olasılığı da ele aldığın için artık kenarı herhangi bir pozitif tam sayı olan kare hakkında konuşabilirsin.",
      "formula": "n² ≡ 0 ya da 1 (mod 4)  ·  j | (k + 1)! + j,  2 ≤ j ≤ k + 1",
      "formulaNote": "Bir örnek kurarak varlığı, olası bütün kalanları sayarak imkânsızlığı gösterebilirsin.",
      "more": "Kalanlardan ve örnek kurmaktan iki ispat",
      "advancedFormula": true,
      "further": [
        "n çiftse n², 4’ün katıdır. n tekse n = 2k + 1 ve n² = 4(k² + k) + 1. İki karenin toplamı 4’e bölündüğünde kalan en çok 2 olur. 7’yi iki tam sayının kareleri toplamı olarak yazamazsın.",
        "Arka arkaya k tane bileşik sayı bulmak için N = (k + 1)! al. N + 2’den N + k + 1’e kadar olan sayılara bak. Her N + j sayısı j’ye bölünür ve j’den büyüktür. İstediğin uzunlukta bir dizi kurdun."
      ]
    },
    {
      "heading": "Bir başlangıç ve bir geçiş",
      "body": "Bir sıra dominonun devrilmesini istiyorsun. İlk taşı itmelisin. Üstelik her düşen taş bir sonrakine ulaşmalı. <strong>Tümevarımda</strong> başlangıcı kanıtlarsın, sonra herhangi bir adımdan bir sonrakine geçebildiğini gösterirsin.",
      "formula": "P(1) ∧ ∀k ≥ 1 [P(k) ⇒ P(k + 1)]  ⇒  ∀n ≥ 1 P(n)",
      "formulaNote": "Başlangıç değeri ile geçişin geçerli olduğu aralık birbirini tamamlamalı.",
      "more": "Bir toplamı iki yoldan kanıtla",
      "advancedFormula": true,
      "further": [
        "Bir iddia 1 için doğruysa ve doğru olduğu her k için k + 1’de de doğruysa ilk yanlış adım olamaz. Olsaydı hemen öncesi doğru olur, geçiş kuralı bu adımı da doğrulardı.",
        "Güçlü tümevarımda sıradaki adımı kurarken önceki adımların hepsinden yararlanabilirsin. Örneğin 12’yi asal çarpanlarına ayırmak için 11’in çarpanları yerine 3 ve 4’ünkileri kullanırsın.",
        "<strong>Aynı toplamı iki yoldan kanıtla</strong>",
        "1/(1 × 2) + 1/(2 × 3) + … + 1/(n(n + 1)) toplamının her pozitif n için n/(n + 1) olduğunu göster. Tümevarım ve sadeleştirme yöntemleri aynı sonuca nasıl ulaşıyor?",
        "İlk terim 1/2. Formülde n yerine 1 yazınca da 1/2 elde ettin.",
        "İlk k terimin toplamının k/(k + 1) olduğunu varsay. Sıradaki terim 1/((k + 1)(k + 2)).",
        "Ortak payda (k + 1)(k + 2). Pay k(k + 2) + 1 = (k + 1)² olur. Toplam (k + 1)/(k + 2) çıkar. Başlangıç ve geçiş birlikte tümevarımı tamamlar.",
        "Şimdi tek bir terimi parçala. 1/(i(i + 1)) = 1/i − 1/(i + 1). Örneğin 1/6 = 1/2 − 1/3.",
        "Ardışık farkları toplayınca her iç kesir bir kez artı, bir kez eksi işaretiyle çıkar. Geriye ilk ve son uçlar kalır.",
        "1 − 1/(n + 1) = n/(n + 1). Tümevarım bir sonraki toplamın neden doğru olduğunu gösterdi. Ardışık farklar ise formülün nereden geldiğini görünür kıldı."
      ]
    }
  ],
  "lab": {
    "intro": "<a href=\"#asal-siniri\">Kırk asal sayıdan sonraki değeri</a> bul. Bir karşı örneğin iddiayı nasıl çürüttüğünü gördükten sonra arama sonuç vermediğinde ne söyleyebileceğini düşün.",
    "experiments": [
      {
        "title": "Kırk başarı, bir yenilgi",
        "predict": "n² + n + 41 ifadesi ilk kırk denemede hep asal çıkarsa bir sonraki sonuç hakkında hangi varsayımı yaparsın?",
        "do": "Yöntemler bölümünde “Karşı örnekle çürütme”ye geç. n² + n + 41 için “Karşı örnek ara”ya bas. Aynı işlemi n² − n + 41 için tekrarla. İlk başarısız n değerlerini ve çıkan iki sayıyı karşılaştır.",
        "observe": "İlk ifade n = 40, ikinci ifade n = 41 için 1 681 verir. İki değer de 41 × 41 olduğundan bileşiktir.",
        "explain": "İlk ifadedeki 40² + 40 + 41 toplamını 40 × 41 + 41 biçiminde yaz. Aynı düşünceyle p bir asal ve n = p − 1 iken n² + n + p ifadesinin p² verdiğini gösterebilirsin."
      },
      {
        "title": "Yüz bin deneme yetmez",
        "predict": "991n² + 1 sayısını n = 1’den 100.000’e kadar hesapladığında hiç tam kare bulamazsan daha büyük sayılar için ne söyleyebilirsin?",
        "do": "Hazır iddialardan 991n² + 1 ile ilgili olanı seç. “Karşı örnek ara”ya bas. Notu okumadan önce aramanın sınırını yaz. Sonra verilen karşı örnekle karşılaştır.",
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
        "do": "Tümevarım bölümünde “İt”e bas. Kopuk halkayı k = 4’e getirip yeniden dene. Son olarak kopukluğu gider, tabanın işaretini kaldır ve sırayı bir kez daha başlat.",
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
    "title": "Bir sıra daha eklersen ne değişir?",
    "prompt": "Beş satır ve yedi sütundan oluşan bir tahtanın tamamını domino taşlarıyla örtebilir misin? Altına yedi karelik bir satır daha eklediğinde kararını hangi kanıtla değiştirirsin?",
    "steps": [
      "5 × 7 = 35. Her taş iki kare örttüğü için taş sayısının iki katı 35 olamaz.",
      "Altıncı satırla 42 kare elde edersin. Artık 21 taşın alanı yeter. Bu hesap taşların nasıl sığacağını henüz göstermiyor.",
      "Her sütuna üç dikey taş yerleştir. Yedi sütunun her birini aynı yolla kapat. Hiçbir taş komşu sütuna geçmiyor."
    ],
    "result": "İlk tahta için bütün dizilişleri eledin. İkincisi için bir diziliş kurdun. Şimdi dikdörtgenin iki köşesini çıkarıp alan hesabının sınırını ara."
  },
  "misconceptions": [
    {
      "myth": "Bir iddia yüzlerce, binlerce örnekte doğru çıktıysa kanıtlanmış sayılır.",
      "truth": "Örnekler yalnız çürütebilir. n² + n + 41 kırk örnekte asal çıkıp n = 40'ta bozulur; 991n² + 1 ilk 100 000 n'de tam kare olmaz, ama 29 basamaklı bir n'de olur. Bir \"her\" iddiası ancak bütün n'leri birden kapsayan genel bir akıl yürütmeyle kanıtlanır."
    },
    {
      "myth": "Bir önerme doğruysa karşıtı da (q ⇒ p) doğrudur; tersi de önermeyle aynı şeyi söyler.",
      "truth": "“4’e bölünen her sayı çifttir” doğru. Okun yönünü çevirince “Her çift sayı 4’e bölünür” elde edersin. 6 bunu çürütür. Karşıt ters için yönü değiştirirken iki koşulu da olumsuzlamalısın."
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
      "question": "Bir öğrenci “Çift sayıda kareden oluşan her tahta domino taşlarıyla örtülür” diyor. Bu iddiayı çürütmek için hangisi yeterli?",
      "options": [
        "Çift sayıda karesi kalan tek bir tahtanın kaplanamayacağını ispatlamak",
        "Bir tahtayı on kez deneyip kaplayamamak",
        "Her dikdörtgenin alanını hesaplamak",
        "Tek sayıda karesi olan bir tahta bulmak"
      ],
      "answer": 0,
      "explanation": "6 × 6 tahtanın çapraz iki köşesini kes. 34 kare kalır ama renklerin sayısı 16 ve 18’dir. Her taş iki renkten birer kare örttüğü için bu tahta bir karşı örnektir."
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
      "explanation": "İlk yedi önermeye ulaştın. Sekizinciye geçiş kopuk. Sonraki adımların geçerli olması, zinciri tek başına yeniden başlatamaz."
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
      "explanation": "k = 1 ve k = 2 için 2k² ≥ (k + 1)² adımı işlemiyor. Üstelik n = 3 için 8 < 9. İddiayı n ≥ 4 ile sınırla. Başlangıçta 16 = 16 ve artık her geçiş geçerli."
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
      "question": "On yatay taşın yanına bir dikey taş geldi. Kalan üç kareyi iki taşla tam örtebilir misin?",
      "description": "Son sütunda beş kare vardı. İlk dikey taş ikisini kapattı. Üç açık kareye yalnız bir tam taş daha sığar."
    },
    "7 × 7": {
      "at": 600,
      "question": "Üçüncü dikey taş yerine oturduğunda sağ alttaki kareye ne olacak?",
      "description": "21 yatay ve iki dikey taş 46 kareyi kapladı. Sıradaki taş son üç kareden ikisini alacak. Köşe yine tek kalacak."
    }
  },
  "reading": {
    "question": "Bir kare hep açıkta kalıyor. Taşları başka türlü dizsen kapanır mı?",
    "intro": "Bir domino taşı yan yana ya da alt alta iki kareyi örtüyor. Beş sıra ve her sırada beş kare var. Son taşın sığmaması, ilk taşları yanlış koyduğun anlamına gelebilir. Hiçbir dizilişin işe yaramayacağını nasıl gösterirsin?",
    "lens": "Önce bir satıra kaç taş sığacağını düşün. Ardından son sütunu izle. Kenarı beşten yediye çıkarınca hangi sayı değişmeden kalıyor?",
    "practice": "Tahtada çift sayıda kare kalırsa ne olur?",
    "takeaway": "Bir döşeme bulmak mümkün olduğunu gösterir. İmkânsızlığı göstermek için her hamlede korunan bir özellik ara. Önce karelerin toplamını, sonra iki rengin sayıları arasındaki farkı kullandın."
  }
};
