window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bicimsel-diller-ve-otomata-teorisi"] = {
  "slug": "bicimsel-diller-ve-otomata-teorisi",
  "title": "Otomatlar: Dört Daireyle Düşünen Makine",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Lamba düğmesiyle birlerin tek mi çift mi olduğunu izle. Sıfırlar için ikinci bir lamba ekle ve iki kabul kuralının nerede ayrıldığını bul.",
  "hook": "101’i okudun. Son bir simge kararı değiştirir mi? Bir ışık düğmesi düşün. Her 1 geldiğinde düğmeye basıyorsun, 0 geldiğinde elini çekiyorsun. Başta ışık sönük. Masaya dönüp yalnız lambaya bakarak kaç kez bastığını bilemesen de hangi bilgiyi çıkarabilirsin?",
  "predict": "101’den sonra hangi simgeyi okursan Ç’de kalırsın? Son simge değişince kabul kararı nasıl değişir?",
  "transfer": {
    "prompt": "Bir kütüphane sayacı yalnız son iki işlemin sırayla ‘al, ver’ olup olmadığını bildirecek. Geçmişi saklamadan üç durum seç. ‘Al, al, ver’ sonunda sayaç ne göstermeli?",
    "answer": "Başta uygun son yok. Bir al işlemi gelince ‘son işlem al’ durumuna geç. Yeniden al gelirse orada kal. Ardından ver gelirse ‘son iki işlem al, ver’ durumuna geç. Öteki ver işlemleri başlangıca döndürür. Al, al, ver kabul edilir."
  },
  "bigIdea": "Her 1 düğmenin yerini değiştirir. Her 0 onu olduğu yerde bırakır. İki durumlu bir <strong>sonlu otomat</strong> bu yolla birlerin tek mi çift mi olduğunu saklar. Son simge okunduğunda bulunduğu durum kararı belirler.",
  "story": [
    "1928'de David Hilbert matematikçilere bir hedef gösterdi: verilen bir mantık formülünün her durumda geçerli olup olmadığına karar veren mekanik bir yöntem bulunsun. Buna <strong>Entscheidungsproblem</strong>, karar problemi dendi. 1936 baharında Cambridge'de 23 yaşındaki Alan Turing, soruyu cevaplamak için önce 'yöntem' sözcüğünü tanımlamak zorunda kaldı. O yıllarda 'computer' bir meslek adıydı: kâğıt, kalem ve kurallar listesiyle hesap yapan insan. Turing o insanı soydu: sonsuz bir kâğıt şerit, bir hücreyi okuyup yazan bir kafa ve sonlu sayıda 'akıl durumu'. 28 Mayıs 1936'da Londra Matematik Derneği'ne ulaşan makalesi iki şey kanıtladı: başka her makineyi taklit edebilen tek bir <strong>evrensel makine</strong> vardır; ve makinelerin davranışıyla ilgili öyle sorular vardır ki (bugünkü adıyla durma problemi gibi) hiçbir makine onlara her zaman doğru cevap veremez. Hilbert'in istediği yöntem yoktur. Princeton'da Alonzo Church aynı sonuca birkaç ay önce bambaşka bir yoldan, lambda hesabıyla varmıştı; iki tanımın aynı fonksiyonları yakaladığı kanıtlanınca 'mekanik hesap budur' iddiası sonradan Church–Turing tezi adını aldı.",
    "Küçük makineler büyük makineden sonra geldi. 1943'te Warren McCulloch ve Walter Pitts sinir hücrelerini açık-kapalı anahtarlar olarak modelledi; 1951'de Stephen Kleene bu ağların neyi 'fark edebildiğini' sordu ve cevabı üç işlemle yazdı: art arda ekleme, seçenek ve yıldız. <strong>Düzenli ifadeler</strong> böyle doğdu. 1959'da Michael Rabin ve Dana Scott, aynı anda birden çok yolu deneyebilen 'belirlenimsiz' otomatın belirlenimli olandan daha fazla dil tanımadığını, yalnızca daha az durumla yazıldığını gösterdi; bu çalışma 1976'da onlara Turing Ödülü getirdi. Aynı dönemde 27 yaşındaki dilbilimci Noam Chomsky, İngilizcenin gramerini matematikle yazmaya çalışıyordu. 1956 tarihli 'Three Models for the Description of Language' makalesinde üç gramer modelini karşılaştırdı ve sonlu durumlu makinelerin İngilizceye yetmediğini gösterdi; 1959'daki 'On Certain Formal Properties of Grammars' ile gramerleri kısıtlarına göre dört basamağa, Tip 0'dan Tip 3'e dizdi. Doğal dil için aradığını tam bulamadı, ama bilgisayar dilleri için tam ölçüyü vermişti: aynı yıllarda John Backus ve ardından Peter Naur, ALGOL dilinin söz dizimini bugün <em>BNF</em> dediğimiz bağlamdan bağımsız kurallarla yazdı.",
    "1968'de Ken Thompson, Kleene'in ifadelerini bir metin editöründe hızlı aramanın yolunu yayımladı: yazdığın desen anında küçük bir otomata derleniyor, metin o otomattan tek geçişte geçiriliyordu. Birkaç yıl sonra Unix'teki <code>g/re/p</code> komutu ayrı bir programa dönüştü; adı <code>grep</code>. Bugün kod editöründeki 'bul ve değiştir'den form doğrulamaya kadar pek çok metin eşleştirme, bu sayfadaki dört daireli makinenin torunlarıyla çalışır. Derleyiciler de aynı merdiveni iner: önce düzenli bir otomat kaynak kodu sözcüklere böler, sonra yığınlı bir otomat parantezleri ve blokları eşler. 1971'de Stephen Cook, merdivenin tepesinde, hesaplanabilen problemlerin içinde yeni bir soru açtı: cevabı hızla <em>doğrulanabilen</em> her problem hızla <em>çözülebilir</em> mi? P = NP sorusu 2000'den beri Clay Enstitüsü'nün bir milyon dolarlık ödülüyle açık duruyor."
  ],
  "core": [
    {
      "heading": "Dizgileri bir kuralla seç",
      "body": "0 ve 1 burada iki ayrı simge. Bunları yan yana yazarak 101, 10 veya 00 gibi <strong>dizgiler</strong> kurarsın. Bir kurala uyan dizgilerin kümesine dil denir. ‘Çift sayıda 1’ dilinde 101 ve 00 var, 10 yok. Boş dizgi ε de bu dilde.",
      "formula": "L ⊆ Σ*",
      "formulaNote": "Σ* alfabeden kurulabilen bütün sonlu dizgilerin kümesi; ε de içindedir. Dil, bunun bir alt kümesi.",
      "more": "Alfabe, boş dizgi ve dil işlemleri",
      "further": [
        "Önce sözcükleri yerine oturt. <strong>Alfabe</strong> (Σ) sonlu bir simge kümesidir; sayfadaki makinelerin çoğu için {0, 1}. <strong>Dizgi</strong> bu simgelerden kurulu sonlu bir sıradır; '0101' gibi. Boş dizgi de (ε) bir dizgidir, uzunluğu sıfır. Bir <strong>dil</strong>, dizgilerin herhangi bir kümesidir: 'çift sayıda 0 içeren dizgiler' bir dildir, 'asal uzunluklu dizgiler' de. Bir otomatın tek işi, verilen dizginin dildeki üyeliğine evet ya da hayır demektir. Kümenin tanımını yazmak kolay, onu sonlu bir makineye sığdırmak zor olan budur; bütün kuram bu zorluğun haritasıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Düğme neyi hatırlıyor?",
      "body": "Sönük ışığa Ç, yanana T diyelim. Dört kez basmakla iki kez basmak aynı durumda biter. Bir sonraki 1’in ne yapacağını bilmek için şu anki durum yeter. Her durum ve simge için tek bir geçiş varsa makine <strong>belirlenimci</strong>dir.",
      "formula": "δ: Q × Σ → Q,  w ∈ L ⇔ δ*(q₀, w) ∈ F",
      "formulaNote": "δ geçiş fonksiyonu: (durum, simge) → yeni durum; sayfadaki geçiş tablosunun kendisi. δ* bütün dizgiyi okuduktan sonraki durum, F kabul durumları kümesi.",
      "more": "Durum tablosu ve eşdeğer durumlar",
      "further": [
        "Bir DFA'nın (belirlenimci sonlu otomat) hatırladığı tek şey şu an hangi durumda olduğudur; okuduğu simgelere geri dönemez, sınırsız sayamaz. Buna rağmen sayfanın açılışındaki dört durum şaşırtıcı bir şeyi hatırlar: şimdiye kadar okunan 0'ların ve 1'lerin <em>tekliğini</em>. q0 'ikisi de çift', q1 'tek 0, çift 1', q2 'çift 0, tek 1', q3 'ikisi de tek' demektir. Bir 0 okumak yalnız 0'ların, bir 1 okumak yalnız 1'lerin tekliğini çevirir. Makine sayıyı değil, iki evet-hayır bilgisini taşır; dört durum tam da 2 × 2 olasılıktır. Dizgi bitince makine çift halkalı bir <strong>kabul durumunda</strong> ise evet, değilse hayır. Dili belirleyen yalnızca oklar ve çift halkalardır: çift halka q0'da olduğu için dil 'çift sayıda 0 ve çift sayıda 1 içeren dizgiler'dir; q0 aynı zamanda başlangıç olduğundan boş dizgi de dildedir. Geçiş tablosunda Kabul kutusunu q0'dan q2'ye taşırsan oklara dokunmadan bambaşka bir dil, 'çift 0, tek 1' tanınır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir düğme daha ekle",
      "body": "0 için ayrı bir düğme kur. Şimdi iki lamba da sönük, yalnız ilki yanık, yalnız ikincisi yanık veya ikisi de yanık olabilir. Dört durumlu makinenin dört dairesi bunlardır. İki sayımın da çift olmasını istiyorsan yalnız ilk daireyi kabul durumu seç.",
      "formula": "Düzenli ifade ≡ NFA ≡ DFA  (tanınan diller aynı)<br>δ_D(S, a) = ε-kapanış(⋃ δ(q, a)),  q ∈ S",
      "formulaNote": "S, NFA durumlarının bir alt kümesidir; içinde bir kabul durumu varsa kabul eder. Eşdeğerlik dil için geçerlidir, boyut için değil. 2m sayımı bu sayfadaki kurulum biçimine özgüdür; bazı kitaplar birleştirmede durumları kaynaştırır.",
      "more": "Aynı düzenli dili ifade, NFA ve DFA ile tanıma",
      "further": [
        "Kleene'in üç işlemi, birleştirme (ab), seçenek (a|b) ve yıldız (a*: sıfır ya da daha çok yineleme), tam olarak sonlu otomatların tanıdığı dilleri üretir; buna <strong>Kleene teoremi</strong> denir. İfadeden makineye çeviri iki adımdır ve laboratuvar ikisini de gösterir. <strong>Thompson kurulumu</strong> ifadeyi parça parça bir NFA'ya dönüştürür: bu sayfadaki biçimiyle her simge ve her |, *, +, ? işleci iki durum ekler, birleştirme hiç eklemez; m parçalı ifade 2m durumlu makine olur. <strong>Alt küme kurulumu</strong> (Rabin–Scott) sonra NFA'nın 'şu anda bulunabileceğim durumlar' kümelerinin her birini tek bir DFA durumu sayar. NFA tahmin yürütmez, izin verilen bütün yolları birlikte izler; DFA o kümenin adını taşır. Bedel boyuttadır: n durumun 2ⁿ alt kümesi vardır. Çoğu makinede bunların azına ulaşılır; ama 'sondan k. simge 1' dilinde k + 1 durumlu NFA'nın en küçük DFA'sı tam 2ᵏ durumludur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Her sayım iki duruma sığar mı?",
      "body": "Önce birkaç a, ardından tam o kadar b okumayı dene. İki a ile dört a aynı çiftlik bilgisine sahip. Ancak arkadan iki b geldiğinde yalnız ilk dizi tamamlanır. İstediğin kadar uzatabildiğin bu eşlemede tek ile çift ayrımı yetersiz kalır.",
      "formula": "L düzenli ⇒ ∃p: ∀s ∈ L, |s| ≥ p için ∃ s = xyz,<br>|xy| ≤ p,  |y| ≥ 1  ve  ∀i ≥ 0: xyⁱz ∈ L",
      "formulaNote": "Niceleyicilerin sırası işin özüdür: bir p vardır (DFA'nın durum sayısı yeter); dildeki, uzunluğu en az p olan <em>her</em> s için <em>en az bir</em> bölme bulunur ve o bölme <em>her</em> i'de dilde kalır. Düzenli olmadığını göstermek için karşıt tersi kullanılır: her p için bir s seç, bütün bölmeleri çürüt.",
      "more": "Pompalama lemmasıyla düzenlilik sınırı",
      "further": [
        "p durumlu bir makine en az p uzunlukta bir dizgi okurken, güvercin yuvası ilkesi gereği, ilk p simge içinde bir durumu iki kez ziyaret eder; aradaki parça bir döngüdür. Döngüyü istediğin kadar yinelersen (pompalarsan) ya da hiç dolaşmazsan makine farkı göremez, aynı durumda biter. Bu gözlem <strong>pompalama lemması</strong>dır ve bir dilin düzenli <em>olmadığını</em> kanıtlamanın standart yoludur. Örnek: aⁿbⁿ, yani n tane a ardından n tane b. Dilin p durumlu bir DFA'sı olsaydı s = aᵖbᵖ dizgisini kabul ederdi; döngü ilk p simgenin içinde olduğundan yalnızca a'lardan oluşur. Onu bir kez daha dolaşınca a sayısı artar, b sayısı yerinde kalır; makine yine kabul eder, ama dizgi artık dilde değildir. Çelişki: aⁿbⁿ düzenli olamaz. Dengeli parantezler de aynı nedenle düzenli değildir. Sekme 03'te p = 4 için |xy| ≤ p koşuluna uyan 10 bölmenin hepsini tek tek deneyebilirsin; hiçbiri ayakta kalmaz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Açılan parantezleri tut",
      "body": "Her açılışta bir taş koy, her kapanışta en üsttekini al. Taşın yokken kapatma gelirse hemen reddet. Sonda taş kalırsa bir açılış kapanmamış demektir. Bu <strong>yığın</strong>, iç içe kaç parantezin hâlâ açık olduğunu saklar.",
      "formula": "A ∈ Hücre(i, l) ⇔ A → BC,  B ∈ Hücre(i, k),  C ∈ Hücre(i + k, l − k)<br>Σ<sub>l=1…n</sub> (n − l + 1)(l − 1) = (n³ − n)/6",
      "formulaNote": "Hücre(i, l): i. simgeden başlayan l uzunluğundaki parçayı türeten değişkenler; k = 1 … l − 1 bölme noktasıdır. Gramer Chomsky normal biçiminde olmalıdır: yalnız A → BC ve A → a kuralları.",
      "more": "Yığınlı otomat, gramer ve ayrıştırma ağaçları",
      "further": [
        "Sayamayan makineye bir <strong>yığın</strong> ekle: her ( için bir jeton it, her ) için bir jeton çek; girdi bittiğinde yığında yalnız dip işareti Z kaldıysa kabul et. Sonlu otomatın yapamadığı iş tek kuralla biter, çünkü yığın derinliği sınırsız sayar. Yığınlı otomatların tanıdığı dilleri <strong>bağlamdan bağımsız gramerler</strong> üretir: S → aSb | ab, aⁿbⁿ'nin (n ≥ 1) tamamıdır. Bir dizginin gramere uyup uymadığını <strong>CYK algoritması</strong> küçükten büyüğe doldurulan üçgen bir tabloyla bulur: l uzunluğundaki her parça için l − 1 bölme noktası dener ve iki yarıyı türeten değişkenlerden A → BC kuralıyla yenisini çıkarır. n simgeli girdide l uzunluğunda n − l + 1 parça vardır; denemelerin toplamı (n³ − n)/6 eder, yani iş n³ ile büyür. Tablo fazlasını da verir: dizginin kaç ayrı ağaçla türediğini. Sayı 1'den büyükse gramer o dizgide <strong>belirsizdir</strong>. Yığının da sınırı vardır: aⁿbⁿcⁿ iki sayıyı birden tutmayı ister; orası merdivenin üst basamaklarıdır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk sekmede iki lambayı dört durumla izle. İkinci ve üçüncü sekmede aynı dili başka bir makineyle ya da bir ifadeyle tanımayı dene. Son sekmede parantezleri eşleştirirken yığının hangi bilgiyi tuttuğuna bak.",
    "experiments": [
      {
        "title": "Dört daire neyi hatırlıyor, kaç dizgiyi geçiriyor?",
        "predict": "01 ve 0110 dizgilerinde iki lambanın da son durumunu tahmin et. İki lambanın da yandığı q3’ü kabul durumlarına katınca hangi dizginin kararı değişir?",
        "do": "01 · DFA sekmesinde Çalıştır'a bas, dolu dairenin yolunu izle. Girdi dizgisine 01, sonra 0110 yaz; kutuyu bir kez de tamamen boşalt. Alttaki tabloda Sayım ve Matris sütunlarını karşılaştır. Sonra geçiş tablosunda q3 satırının Kabul kutusunu işaretle ve 'Ulaşılabilir durum · en küçük eşdeğer DFA' kartını oku.",
        "observe": "0101 → KABUL, yol q0 —0→ q1 —1→ q3 —0→ q2 —1→ q0. 01 → RET (q3'te biter), 0110 → KABUL, boş kutu → KABUL: ε hiç adım atmadan q0'da karar verir. Sayım l = 0…8 için 1, 0, 2, 0, 8, 0, 32, 0, 128; toplam 171, yani 511 dizginin %33,5 kadarı. Matris sütunu da 171 verir, fark 0. q3 işaretlenince Hazır makine 'Özel'e döner, sayım 341'e (%66,7) çıkar ve kart '4 · 2' der: 2 durum fazlalık.",
        "explain": "Son durum simgelerin sırasına değil, iki tekliğe bağlıdır. Tek uzunlukta iki sayı birden çift olamaz; çift l ≥ 2'de ilk l − 1 simge serbesttir; o anda iki sayıdan tam biri tektir ve son simge onu düzeltmek zorundadır: 2<sup>l−1</sup> dizgi. Matris hiç dizgi üretmeden aynı sayıyı bulur, çünkü Mˡ'nin (i, j) girdisi i'den j'ye l adımda giden dizgileri sayar. q0 ile q3 birlikte kabul edince dil 'çift uzunluklu dizgiler' olur; bunun için tek bir teklik, yani iki durum yeter. Küçültme bunu senin yerine fark eder."
      },
      {
        "title": "Bir durum ekle, DFA ikiye katlansın",
        "predict": "Sondan üçüncü simgeyi izleyen makineye bir simge daha ekleniyor. Sondan dördüncü simgeyi izlemek için hangi eski bilgiyi artık atamazsın? DFA’nın kaç ayrı sonu ayırt etmesini beklersin?",
        "do": "02 · NFA → DFA sekmesinde Kurulumu baştan al'a, sonra birkaç kez Bir alt küme işle'ye bas; tablonun satır satır dolmasını izle ve Tümünü kur ile bitir. k kaydırıcısını 4'e, sonra 8'e çek; her seferinde kartları ve alttaki Üstel patlama ölçümü tablosunu oku. Son olarak Hazır NFA menüsünden 'Uzunluk 2'nin ya da 3'ün katı · ε ile dallanma'yı seç.",
        "observe": "İlk adımda D0 = {q0} işlenir: 0 ile D0'da kalır, 1 ile D1 = {q0, q1} doğar. k = 3: NFA 4 durum, üst sınır 2⁴ = 16, ulaşılabilir alt küme 8 (kuram 2³ = 8 · fark 0), en küçük DFA 8; eşdeğerlik kartı '2.047 dizgi · 0 uyuşmazlık'. k = 4: 5'e karşı 16. k = 8: 9'a karşı 256, en küçüğü de 256; çizimin yerini bir açıklama alır. Tablonun k = 10 satırı 11'e karşı 1.024. Öbür NFA'da 6 durum, 7 alt küme (sınırın %10,9 kadarı), en küçük DFA 6.",
        "explain": "DFA geri dönüp bakamaz; sondan k. simgeyi bilmek için son k simgenin tamamını durumunda taşır. 2ᵏ farklı 'son k simge' vardır ve herhangi ikisi uygun bir devamla ayrılır; bu yüzden küçültme tek durum bile kazandırmaz. NFA ise her 1'de yeni bir yol açar, saymayı yollara bırakır. Uzunluk sayan NFA'da durumlar iki ayrı sayaçtır; alt kümeler 'iki sayacın konumu' olur ve 2 × 3 = 6 birleşimi aşamaz. Yedinci alt küme başlangıçtaki {q0, q1, q3}'tür; küçültme onu {q1, q3} ile birleştirir. Üstel patlama en kötü durumdur, kural değil."
      },
      {
        "title": "Dört daireyi tek satıra sığdır, sonra sınırı aş",
        "predict": "İki lambanın da söndüğü dizgiler için düzenli ifadeyi seç. Bu ifadeden kurulan makineyi küçülttüğünde dört dairenin altına inebilir misin? Hangi lamba bilgisini kaybederdin?",
        "do": "03 · Düzenli ifadeler sekmesinde Hazır ifade menüsünden 'çift sayıda 0 ve çift sayıda 1'i seç; kartları oku, Karşılaştırma uzunluğu L'yi 6'dan 8'e çek. Sonra Pompalama lemması panelinde önce hiçbir şeye dokunmadan sonucu oku; Kopya sayısı i'yi 0, 1 ve 3 yap. Dil menüsünden '(ab)* · düzenli'yi seç; |x| = 0, |y| = 2, i = 4 dene.",
        "observe": "İfade (00|11|(01|10)(00|11)*(01|10))* olur. NFA kartı '44 · 2 × 22 = 44', DFA kartı '13 · 4': en küçük DFA yine dört daire. L = 6'da '127 dizgi · 127 uyuşma', dilde 43 dizgi; L = 8'de '511 dizgi · 511 uyuşma', dilde 171: sekme 01'deki sayının aynısı. Pompalama: a·aa·abbbb bölmesinde i = 2 → a⁶b⁴, 'Dilde değil'; i = 0 → a²b⁴, i = 3 → a⁸b⁴; yalnız i = 1 'Dilde'. Kart '10 bölmenin 0 tanesi' der. (ab)* için '10 bölmenin 4 tanesi'; seçtiğin bölme i = 4'te 'Dilde'.",
        "explain": "İfade dizgiyi ikişer ikişer okur: 00 ve 11 teklikleri değiştirmez; 01 ya da 10 'ikisi de tek' bölgesine sokar, oradan yine 01 ya da 10 çıkarır. Tablo, ifade ve 44 durumlu NFA aynı 171 dizgide buluşur. {aⁿbⁿ}'de |xy| ≤ p koşulu y'yi a'ların içine hapseder; pompalamak yalnız a sayısını oynatır. Bir bölmeyi elemek için tek bir i yeter, o yüzden '0 tanesi' kesindir. Bir bölmenin kalması içinse her i gerekir; sayfa yalnız i = 0…4'ü dener. (ab)*'da kalan dört bölmenin hepsinde y çift uzunluktadır."
      },
      {
        "title": "Aynı dizgi, kaç ağaç?",
        "predict": "Üç tane () parçasını yan yana koy. Önce soldaki ikisini ya da sağdaki ikisini birleştirince aynı dizgi için kaç ağaç elde edersin? Grameri değiştirirsen sayı korunur mu?",
        "do": "04 · Bağlamdan bağımsız diller sekmesinde Girdi dizgisine ()()() yaz, Gösterilen ağaç kaydırıcısıyla ağaçları gez. Sonra ()()()() ve ()()()()()() dene; 'Denenen bölme noktası' kartını da oku. Hazır gramer menüsünden 'Dengeli parantez · belirsiz olmayan'ı seç ve altı çifti yeniden yaz. En altta Parantez dizgisi kutusuna sırayla (()()), ())( ve (( yaz.",
        "observe": "()()(): KABUL, ağaç sayısı '2 · 2' (kuram C(2)), bölme '35 · 35'. Dört çift: '5 · 5' ve '84 · 84'. Altı çift: '42 · 42' ve '286 · 286'. Belirsiz olmayan gramerde aynı on iki simge '1 · 1' verir; bölme yine 286'dır. CYK ile gramersiz tanıyıcı '2.046 dizgi · 0 fark' der; 64 tanesi dilde. Yığınlı otomat: (()()) KABUL, derinlik '2 · 2'; ())( RET, '3. simgede takıldı'; (( RET, 'girdi bitti, yığında 2 açık parantez kaldı'.",
        "explain": "k parçayı ikişer ikişer birleştirmenin yolları Catalan sayısıdır: C(k − 1); k = 2, 3, 4, 5, 6 için 1, 2, 5, 14, 42. Ağaç sayısı dilin değil gramerin özelliğidir: ikinci gramer her dizgiyi 'ilk parantez çifti, içi, sonrası' diye tek biçimde böler. Bölme denemeleri yalnız uzunluğa bağlıdır: (n³ − n)/6, n = 6, 8, 12 için 35, 84, 286. Yığınlı otomat ağaç kurmaz, derinliği sayar; iki ret iki ayrı kusurdur: birinde çekecek jeton yoktur, öbüründe jeton artar. Model sınırı: gramerler ε üretmez, bu otomat ise boş dizgiyi kabul eder."
      }
    ]
  },
  "wow": [
    {
      "title": "Altmış yıllık soru: tahmin etmek işe yarar mı?",
      "body": "Sonlu otomatta belirlenimsizlik güç katmaz (Rabin ve Scott); yığınlı otomatta katar: çift uzunluklu palindromları tanımak için dizginin ortasını tahmin etmek gerekir, belirlenimli bir yığın bunu yapamaz. Peki bandı girdi uzunluğuyla sınırlı makinede (LBA)? 1964'te S.-Y. Kuroda iki soru sordu. Birincisi, bağlama duyarlı dillerin tümleyenlerinin de bağlama duyarlı olup olmadığıydı; 1987'de Neil Immerman ve Róbert Szelepcsényi birbirinden bağımsız olarak 'evet' diye kanıtladı. İkincisi, belirlenimli LBA'nın belirlenimsiz olanla aynı dilleri tanıyıp tanımadığı, bugün hâlâ açık. Hiyerarşinin bir basamağında 'tahmin etmek işe yarar mı' sorusunun cevabını altmış yılı aşkın süredir kimse bilmiyor."
    },
    {
      "title": "Yirmi bir durumdan bir milyon duruma",
      "body": "'Sondan n. simgesi 1 olan dizgiler' dilini belirlenimsiz bir otomat n + 1 durumla tanır: 1'i gördüğünde 'belki de bu sondan n.dir' diye bir yol açar ve n − 1 simge daha sayar. Aynı dilin en küçük DFA'sı ise 2ⁿ durum ister; çünkü son n simgenin hepsini aklında tutmak zorundadır: son n simgesi farklı olan iki dizgi, uygun bir devamla biri dilde biri dışında kalacak biçimde ayrılabilir (Myhill–Nerode ölçütü). Sayfa bunu n = 10'a kadar kurup sayar: 11 duruma karşı 1.024. n = 20 için 21 duruma karşılık 1.048.576 durum. Rabin ve Scott'ın 1959'da gösterdiği eşdeğerlik dil için geçerlidir, boyut için değil."
    },
    {
      "title": "On bir simge, kırk iki anlam",
      "body": "Öncelik kuralı silinmiş 'E → E+E | E*E' gramerinde x+x*x iki ayrı ağaçla okunur: (x+x)*x ve x+(x*x). İşleç sayısı arttıkça ağaçlar Catalan sayılarıyla çoğalır: 1, 2, 5, 14, 42, 132… Sayfanın dördüncü sekmesinde Hazır gramer menüsünden 'Aritmetik · E → E+E | E*E (belirsiz)'i seç ve x+x*x+x*x+x yaz: beş işleç, on bir simge ve tam 42 ayrıştırma ağacı; her biri ifadeyi başka bir sırayla hesaplar. On işleçte sayı 16.796 olurdu. Programlama dillerinin gramerleri bu yüzden önceliği kurallarına gömer: 'Aritmetik · öncelikli' gramerde aynı dizginin tek ağacı vardır."
    }
  ],
  "worked": {
    "title": "İkinci lambayı da söndür",
    "prompt": "İki lamba da sönük başlıyor. 0 birinci lambayı, 1 ikinci lambayı değiştiriyor. Önce 10 oku. İkisini de yeniden söndürmek için en az kaç simge eklemen gerekir?",
    "steps": [
      "İlk 1 ikinci lambayı yakar. Ardından gelen 0 birinciyi de yakar. Şu anda iki sayım da tek.",
      "Bir simge daha seç. 0 yalnız birinciyi, 1 yalnız ikinciyi söndürebilir. Tek basış iki lambayı birden söndüremez.",
      "Önce 0 sonra 1 ekle. 1001’de iki sıfır ve iki bir var. Eklerin yerini değiştirip 1010’u da dene. Arada yanan lamba değişir, sonunda ikisi de söner."
    ],
    "result": "En az iki simge gerekir. 01 ve 10 farklı yollardan aynı son duruma götürür. İki sayımın da çift olması için her iki lamba da sönük kalmalıdır."
  },
  "misconceptions": [
    {
      "myth": "Belirlenimsiz otomat (NFA) daha güçlüdür, DFA'nın tanıyamadığı dilleri tanır.",
      "truth": "İkisi tam olarak aynı dilleri, düzenli dilleri tanır; Rabin ve Scott 1959'da her NFA'nın bir DFA'ya çevrilebildiğini gösterdi. Sekme 02 bu çeviriyi gözünün önünde yapar ve iki makineyi 2.047 dizgide karşılaştırır. Fark ekonomidedir: NFA daha az durumla yazılır, DFA ise 2ⁿ'ye kadar şişebilir. 'Belirlenimsiz' rastgele demek de değildir; 'bütün yolları birlikte izle, biri kabul ediyorsa kabul et' demektir."
    },
    {
      "myth": "Düzenli ifadelerle her metin yapısı, HTML bile ayrıştırılabilir.",
      "truth": "İç içe geçmiş etiketleri eşlemek parantez saymaktır ve pompalama lemması bunu sonlu otomata yasaklar. Programlama dillerindeki regex motorları geri başvuru (\\1) gibi eklerle biraz daha ileri gider; sayfa bu yüzden karşılaştırmayı yalnız ortak alt kümede yapar. Ağaç yapısını güvenilir biçimde yakalamak için yığınlı bir ayrıştırıcı gerekir. Derleyiciler bu yüzden iki katmanlıdır: düzenli ifade sözcükleri, gramer yapıyı tanır."
    },
    {
      "myth": "Bir dizgiyi pompalayabiliyorsam dil düzenlidir.",
      "truth": "Lemma tek yönlüdür: düzenli dil pompalanır, ama pompalanabilmek düzenliliği kanıtlamaz; lemmayı sağlayıp düzenli olmayan diller vardır. Lemmanın işe yaradığı yön ötekidir: uygun bir s için hiçbir geçerli bölme ayakta kalmıyorsa dil düzenli değildir. Sekme 03'te {aⁿbⁿ} için |x| = 3, |y| = 2, i = 0 seçersen a³b³ dilde kalır; ama |xy| = 5 > p olduğundan bu bölme sayılmaz, i = 2'de de sıra bozulur."
    },
    {
      "myth": "Bir dizginin iki ayrıştırma ağacı varsa sorun dildedir.",
      "truth": "Belirsizlik çoğu zaman gramerin kusurudur. Sekme 04'te ()()() dizgisi S → SS gramerinde 2, aynı dili üreten öbür gramerde 1 ağaçla türer; x+x*x için de öncelikli gramer tek ağaç verir. Yine de her dil kurtarılamaz: hangi gramerle yazılırsa yazılsın belirsiz kalan bağlamdan bağımsız diller vardır (özünde belirsiz diller); bu sayfadaki örnekler onlardan değildir."
    }
  ],
  "glossary": [
    {
      "term": "Alfabe, dizgi, dil",
      "definition": "Alfabe sonlu bir simge kümesi, dizgi bu simgelerin sonlu bir sırası (ε boş dizgidir), dil ise dizgilerin herhangi bir kümesidir."
    },
    {
      "term": "DFA",
      "definition": "Her durum ve simge için tam bir geçişi olan sonlu otomat; belleği yalnızca içinde bulunduğu durumdur, dizgi çift halkalı bir kabul durumunda biterse dildedir."
    },
    {
      "term": "NFA ve ε geçişi",
      "definition": "Aynı simgeyle birden çok duruma, ε okuyla simge okumadan başka duruma geçebilen otomat; yollardan biri kabul ediyorsa dizgi kabul edilir."
    },
    {
      "term": "Alt küme kurulumu",
      "definition": "NFA'nın aynı anda bulunabileceği durum kümelerini tek tek DFA durumu sayan çeviri; n durumdan en çok 2ⁿ durum çıkar."
    },
    {
      "term": "Düzenli ifade",
      "definition": "Birleştirme, seçenek (|) ve yıldız (*) işlemleriyle yazılan dil tarifi; Kleene teoremine göre sonlu otomatla eşdeğerdir."
    },
    {
      "term": "Pompalama lemması",
      "definition": "Düzenli bir dilde yeterince uzun her dizginin ilk p simgesi içinde, silinince de yinelenince de dizgiyi dilde bırakan boş olmayan bir parça vardır; bir dilin düzenli olmadığını kanıtlamanın aracıdır."
    },
    {
      "term": "Yığınlı otomat (PDA)",
      "definition": "Sonlu otomata bir yığın eklenmiş hâli; bağlamdan bağımsız dilleri, örneğin dengeli parantezleri tanır."
    },
    {
      "term": "Belirsiz gramer",
      "definition": "En az bir dizgiyi birden çok ayrıştırma ağacıyla türeten gramer; ağaç sayısını CYK tablosu sayar."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bilgisayar mühendisliğinin ikinci ya da üçüncü yılında bu sayfa bir ders olur: <strong>Biçimsel Diller ve Otomata</strong>, çoğu yerde Sipser'ın kitabıyla. Orada DFA'nın en küçük hâlini bulan Myhill–Nerode teoremini, NFA'dan DFA'ya alt küme inşasını, düzenli ve bağlamdan bağımsız diller için iki ayrı pompalama lemmasını ve gramerleri Chomsky normal biçimine çevirmeyi öğrenirsin. Derleyici dersi aynı kuramı makineye döker: <em>flex</em> gibi araçlar düzenli ifadeleri sözcük tanıyıcıya, <em>bison</em> gibi araçlar bağlamdan bağımsız grameri LR ayrıştırıcıya derler. Bu sayfadaki dört daire, her programlama dilinin ilk katmanıdır.",
      "Hiyerarşinin tepesinde ders adı değişir: <strong>Hesaplanabilirlik ve Karmaşıklık</strong>. Durma problemi, Rice teoremi ve indirgemeler bir sorunun çözülemez olduğunu kanıtlamayı öğretir; P, NP, PSPACE sınıfları ise çözülebilir olanların ne kadar pahalı olduğunu. Hiyerarşi dilbilime de geri döndü: 1985'te Stuart Shieber, İsviçre Almancasındaki çapraz bağımlılıkların bağlamdan bağımsız bir gramerle yazılamayacağını gösterdi; Chomsky'nin doğal dil için başlattığı program, 'hangi basamakta' sorusunu hâlâ tartışıyor. Hücresel otomatlar ve Kural 110 ise aynı soruyu fizik ve biyolojiye taşır: basit yerel kurallar, evrensel hesaplama gücünü ne zaman kazanır?"
    ],
    "topics": [
      "Myhill–Nerode teoremi ve DFA küçültme",
      "Alt küme inşası (NFA → DFA)",
      "Bağlamdan bağımsız gramerler ve LR ayrıştırma",
      "Durma problemi ve indirgeme",
      "P, NP ve Cook–Levin teoremi",
      "Hücresel otomatlar ve Kural 110"
    ]
  },
  "quiz": [
    {
      "question": "Yalnız çift sayıda 1 isteyen makinede boş dizgi ε için ne olur?",
      "options": [
        "Bir 0 okunur",
        "T’ye geçilir",
        "Ç’de kabul edilir",
        "Karar verilemez"
      ],
      "answer": 2,
      "explanation": "Hiç simge okunmaz. Başlangıç durumu Ç aynı zamanda kabul durumudur. Sıfır tane 1 vardır, sıfır çifttir."
    },
    {
      "question": "Hangi dizgiyi yalnız birleri sayan makine kabul ederken iki sayımın da çift olmasını isteyen makine reddeder?",
      "options": [
        "011",
        "1010",
        "111",
        "00"
      ],
      "answer": 0,
      "explanation": "011’de iki tane 1, bir tane 0 var. İlk makine için iki bir yeterli. İkinci makine sıfırların sayısını da denetler."
    },
    {
      "question": "Dört durumlu makinede 01 ile 10 aynı durumda bitti. İkisinin de sonuna 1 eklenirse ne olur?",
      "options": [
        "Yalnız 011 kabul edilir",
        "Yalnız 101 kabul edilir",
        "İkisi de kabul edilir",
        "İkisi de reddedilir"
      ],
      "answer": 3,
      "explanation": "Aynı durumdan aynı 1 okununca aynı ok izlenir. İki dizgide de bir sıfır ve iki bir var. Sıfırların sayısı hâlâ tek."
    }
  ],
  "next": [
    {
      "href": "hesaplama-teorisi.html",
      "title": "Hesaplama Teorisi: Turing Makineleri, Lambda Hesabı ve Çözülemezlik",
      "why": "Merdivenin tepesi: tablosunu düzenleyebildiğin bir Turing makinesi, adım adım çalışan bir lambda indirgeyicisi ve köşegen tablosuyla durma probleminin kanıtı."
    },
    {
      "href": "derleyici-ve-yorumlayicilar.html",
      "title": "Derleyici ve Yorumlayıcılar",
      "why": "Düzenli ifade sözcükleri, gramer yapıyı tanır: birkaç satır kodun önce tokenlara, sonra ağaca, ara koda ve makine komutlarına dönüşmesini adım adım kendin yaparsın."
    },
    {
      "href": "algoritma-karmasikligi.html",
      "title": "Algoritma Karmaşıklığı ve Ölçeklenme: Sınıflar, NP ve Yaklaşık Çözümler",
      "why": "CYK'nın n³'ü ile alt küme kurulumunun 2ⁿ'si aynı grafikte nasıl ayrışır? Big-O ve büyüme sınıflarını karşılaştıran etkileşimli grafik."
    },
    {
      "href": "turkcenin-ses-yapisi.html",
      "title": "Türkçenin Ses Yapısı: Ünlü Uyumu, Ünsüz Değişimi ve Hece",
      "why": "Kurallı bir dilin canlı örneği: Türkçenin ünlü uyumu ve ses olayları adım adım işleyen bir ek motoruyla; kural ve istisna sözlük verisiyle."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · 18.404J Theory of Computation (Sipser, 2020)",
      "url": "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/",
      "note": "Sonlu otomatlardan Turing makinelerine ve karmaşıklığa, ders videoları ve notlarıyla tam bir lisans dersi (İngilizce)."
    },
    {
      "title": "Wikipedia · Chomsky hierarchy",
      "url": "https://en.wikipedia.org/wiki/Chomsky_hierarchy",
      "note": "Dört dil sınıfı, karşılık gelen gramer kısıtları ve otomatlar; 1956 ve 1959 makalelerinin kaynakları."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Turing Machines",
      "url": "https://plato.stanford.edu/entries/turing-machine/",
      "note": "Turing'in 1936 makalesi, evrensel makine, durma problemi ve Church–Turing tezinin tarihsel ve kavramsal anlatımı."
    },
    {
      "title": "MDN · Regular expressions (JavaScript)",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions",
      "note": "Üçüncü sekmenin karşılaştırma için kullandığı motorun belgeleri: gruplar, yineleme işaretleri ve sayfanın bilerek dışarıda bıraktığı geri başvurular."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "101’i okudun. Son bir simge kararı değiştirir mi?",
    "intro": "Bir ışık düğmesi düşün. Her 1 geldiğinde düğmeye basıyorsun, 0 geldiğinde elini çekiyorsun. Başta ışık sönük. Masaya dönüp yalnız lambaya bakarak kaç kez bastığını bilemesen de hangi bilgiyi çıkarabilirsin?",
    "lens": "Çift çember Ç’yi gösteriyor. İlk üç simge boyunca altın işaretin yolunu izle. 101’den sonra bir kez 0’ı, bir kez 1’i dene. Hangi ok başladığı çembere dönüyor?",
    "practice": "Aynı dizgiyi iki kuralla oku",
    "takeaway": "Bir otomat geçmişin hangi bilgisini saklayacağını durumlarıyla gösterir. Birlerin tek mi çift mi olduğunu iki durumla izledin. Sıfırlar için de aynı bilgiyi isteyince dört olasılık doğdu. Kararı son simgeyi de okuduktan sonra verdin."
  },
  "moments": {
    "1010": {
      "at": 805,
      "question": "İşaret Ç’den çıkıp hangi çembere dönecek?",
      "description": "Okunan 101 bölümünde iki tane 1 var. Son 0 için izlenen dış ok Ç’ye döner. Birlerin sayısı aynı kalır."
    },
    "1011": {
      "at": 722,
      "question": "İşaret Ç’deyken neden henüz kabul diyemiyorsun?",
      "description": "Okunan bölüm 101. İki adet 1 görüldü. Son kutudaki 1 okununca işaret Ç’den T’ye geçecek."
    }
  }
};
