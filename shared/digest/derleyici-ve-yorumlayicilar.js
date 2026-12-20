window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["derleyici-ve-yorumlayicilar"] = {
  "slug": "derleyici-ve-yorumlayicilar",
  "title": "Derleyici ve Yorumlayıcılar",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "2 + 3 × 4 ifadesini bir ağaca dönüştür. Tek bir parantez çiftinin işlem sırasını, yığındaki sayıları ve programın çıktısını nasıl değiştirdiğini bul.",
  "hook": "Bilgisayar 2 + 3 × 4 ifadesinde neden önce çarpma yapar? Soldan sağa okuduğunda ilk gördüğün işlem toplama. Ama 2’ye ekleyeceğin sayıyı bulmak için 3 ile 4’ün çarpımını bilmen gerekir. Bilgisayar bu ilişkiyi bir ağaçta gösterebilir.",
  "predict": "2 ile 3’ü paranteze alırsan alt dalda ilk hangi sonuç çıkar? Ağacın en üstünde hangi işlem kalır?",
  "transfer": {
    "prompt": "İki programdan biri 12 − 5 − 2 işlemini soldan, diğeri sağdan grupluyor. İki ağacın kökünde de çıkarma işareti var. Sonuçlar nasıl farklı olabilir? Köklerin iki yanına gelen değerleri yaz.",
    "answer": "İlk ağaçta 12 − 5 = 7 alt dalından köke 7 gelir. 7 − 2 = 5 bulursun. Öteki ağaçta sağ daldan 5 − 2 = 3 gelir. Bu kez kök 12 − 3 = 9 verir. Standart yazımda ikinci ağacı kurmak için 12 − (5 − 2) yazarsın."
  },
  "bigIdea": "Bir <strong>derleyici</strong> yazdığın kaynak metni başka bir gösterime, örneğin makinenin yürüteceği komutlara çevirir. Bir <strong>yorumlayıcı</strong> ise ağacı ya da komutları izleyerek hesabı yapar. İki yolun da aynı gruplamaya uyması gerekir.",
  "story": [
    "1950'lerin başında programlamak, işlemcinin her komutunu sayı olarak elle yazmak demekti. Grace Hopper 1952'de UNIVAC için <strong>A-0</strong> adını verdiği sistemi yaptı: hazır alt programları bir araya toplayıp (İngilizce <em>compile</em>, 'derlemek') çalışır bir program üreten bir yazılım. Bugünkü anlamda derleyiciden çok bir yükleyici-bağlayıcıydı ama adı kaldı. Asıl kırılma 1954–1957 arasında IBM'de yaşandı: John Backus'ın ekibi, matematik formüllerine benzeyen bir dili, <strong>FORTRAN</strong>'ı, IBM 704 için makine koduna çeviren derleyiciyi Nisan 1957'de teslim etti. Daha dar kapsamlı öncüleri vardı (Manchester'da Alick Glennie'nin 1952 tarihli Autocode'u gibi), ama genellikle ilk eksiksiz ve ilk iyileştirme yapan derleyici sayılan odur. Dönemin programcıları alaycıydı; makinenin ürettiği kodun elle yazılmış koddan yavaş olacağına kesin gözüyle bakılıyordu. Backus ekibinin asıl emeği bu yüzden çeviriye değil, <em>iyileştirmeye</em> gitti: Backus'ın kendi anlatımına göre derleyici, programın hangi bölümünün ne sıklıkta çalışacağını kestirmek için akışın rastgele sayılarla bir benzetimini bile yapıyor, az sayıdaki indis yazmacını buna göre paylaştırıyordu. Çıkan kod, deneyimli programcıların elle yazdığıyla yarışıyordu; FORTRAN'ın tutmasının nedeni buydu.",
    "Yorumlayıcının doğuşu daha garip bir hikâyedir. John McCarthy 1958'de MIT'de LISP dilini tasarlamaya başladı; dili anlatan makalesini yazarken, bir LISP programını girdi olarak alıp çalıştıran <code>eval</code> adlı bir işlevi kâğıt üzerinde, kuramsal bir egzersiz olarak yazdı. McCarthy'nin anlatımına göre ekibindeki programcı Steve Russell bunu IBM 704'ün makine diline çevirmeyi önerdiğinde ona 'kuramla uygulamayı karıştırıyorsun' demişti; Russell yine de yaptı ve ortaya ilk LISP yorumlayıcısı çıktı. Kodu çalıştırmak için önce makine koduna çevirmek gerekmiyordu; programı okuyup anında uygulayan bir program yetiyordu. Bu gelenek 'yaz, hemen dene' fikrinin taşıyıcısı oldu: 1975'te Bill Gates, Paul Allen ve Monte Davidoff'un Altair için 4 kilobaytlık belleğe sığdırdığı BASIC yorumlayıcısı, 1991'de Guido van Rossum'un Python'ı. (Bir ayrıntı: BASIC'in 1964'te Dartmouth'ta Kemeny ve Kurtz'un elinden çıkan ilk sürümü yorumlayıcı değil, hızlı bir derleyiciydi; dil ile onu çalıştırma yöntemi baştan beri ayrı şeylerdi.)",
    "İki dünya 1990'larda birleşti. Java (1995) kaynak kodu önce platformdan bağımsız bir <strong>bytecode</strong>'a derliyor, sonra bu ara kodu bir sanal makinede çalıştırıyordu; 1999'da gelen HotSpot motoru sık çalışan bölümleri çalışma anında makine koduna derledi. Bu yönteme <strong>JIT</strong> (tam zamanında derleme) denir; fikir daha eskidir, bugünkü biçimini ise 1980'lerin Smalltalk ve Self araştırmalarında almıştır. 2008'de Google'ın Chrome'la birlikte çıkardığı V8 motoru aynı fikri JavaScript'e uyguladı ve tarayıcı, yavaş bir betik yorumlayıcısından ciddi bir çalışma ortamına dönüştü. Tesadüf değil: Self üzerinde çalışmış olan Danimarkalı mühendis Lars Bak hem HotSpot'un hem V8'in baş mimarlarındandı. Bu arada derleyici altyapısının kendisi de ortak bir mala dönüştü: Richard Stallman'ın 1987'de yayımladığı GCC ile Chris Lattner'ın 2000'de Illinois Üniversitesi'nde, Vikram Adve'nin yanında başlattığı LLVM, bugün C'den Rust'a, Swift'ten Fortran'a onlarca dilin arkasındaki ortak motorlardır. Sayfadaki küçük derleme hattı bu motorların iç yapısının oyuncak ölçekli bir kopyasıdır: aşamalar aynı, sıra aynı; yalnızca dil küçük, hedef de gerçek bir işlemci değil, sayfanın kendi öğretim makinesi."
  ],
  "core": [
    {
      "heading": "Önce simgeleri tanı",
      "body": "Bu dersteki Mini dilinde çarpmayı yıldızla yazarsın. <code>print 2 + 3 * 4;</code> satırı hesabın sonucunu yazdırır. Sözcük çözümleyici bu satırı yedi parçaya ayırır. Her parçaya <strong>token</strong> denir. Artı ile yıldız ayrı birer parçadır.",
      "formula": "SAYI = rakam { rakam },   AD = harf { harf | rakam },   token = (tür, metin, satır:sütun)",
      "formulaNote": "Sayfanın sözcük kuralları. Harf, herhangi bir Unicode harfi ya da alt çizgidir; <code>sayı</code> geçerli bir addır. Sayının metni ile değeri ayrı tutulur: metin 007, değer 7.",
      "more": "İki işaret hangi durumda tek parça sayılır?",
      "further": [
        "Lexer kaynak metni soldan sağa tek geçişte okur ve karakterleri sözcük benzeri parçalara, <strong>token</strong>lara ayırır. Sayfanın küçük dilinde beş tür vardır: sayı, ad, anahtar sözcük, işleç, ayraç. Boşluklar, satır sonları ve <code>#</code> ile başlayan yorumlar bu aşamada atılır; sonraki hiçbir aşama onları görmez. Belirsizliği iki kural çözer. İlki <strong>en uzun eşleşme</strong>dir (maximal munch): lexer her konumda alabileceği en uzun parçayı alır. Bu yüzden <code>&lt;=</code> tek işleçtir, <code>ifade</code> de tek bir addır; <code>if</code> ile <code>ade</code> değil. C'de <code>i+++j</code> yazımının <code>i ++ + j</code> diye bölünmesi aynı kuralın sonucudur. İkincisi anahtar sözcük önceliğidir: tam olarak <code>print</code> yazan parça ad değil anahtar sözcüktür, <code>Print</code> ise sıradan bir addır. Hatalar da aynı mantıkla sınıflanır: rakamla başlayıp harf ya da noktayla süren öbek (<code>10e5</code>, <code>1.2.3</code>) bütün hâlinde tek bir hatalı sayıdır; sessizce <code>10</code> ve <code>e5</code> diye ikiye bölünmez. Her token türü bir <strong>düzenli ifadeyle</strong> tanımlanabildiği için lexer aslında bir sonlu otomattır: saymaz, hatırlamaz, yalnızca hangi durumda olduğunu bilir. <code>) ( ; ;</code> onun için kusursuz dört tokendır; yanlışlığını bulmak bir sonraki aşamanın işidir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İşlemleri dallara bağla",
      "body": "<strong>Ayrıştırıcı</strong> parçaları dilin kurallarına göre gruplar. Önce 3 ve 4’ü çarpmanın altına yerleştir. Sonra bu dalı ve 2’yi artının altına bağla. En üstteki işlem, yani kök, hesaplanan son değeri verir.",
      "formula": "toplam = çarpım { (\"+\" | \"-\") çarpım },   çarpım = tekli { (\"*\" | \"/\" | \"%\") tekli },   tekli = \"-\" tekli | birincil,   birincil = SAYI | AD | \"(\" ifade \")\"",
      "formulaNote": "Kural yazımının kökü BNF'tir (Backus–Naur biçimi): John Backus 1959'da ALGOL'ü tanımlamak için önerdi, Peter Naur ALGOL 60 raporunda kullanıp yaygınlaştırdı. 'Sıfır ya da daha çok kez' diyen süslü parantez, sonradan eklenen genişletilmiş biçimden (EBNF) gelir. Ders kitapları aynı dili çoğu zaman <code>toplam → toplam + çarpım | çarpım</code> diye sol özyinelemeli yazar; özyinelemeli iniş bu kuralı olduğu gibi uygularsa kendini sonsuza dek çağırır, tekrarlı biçim o yüzden bir döngüye çevrilmiş hâlidir.",
      "more": "Aynı simgelerden iki ağaç çıkabilir mi?",
      "further": [
        "Token dizisi düzdür; anlam ise iç içedir. <strong>Ayrıştırıcı</strong> (parser) tokenları dilin <strong>gramerine</strong> göre bir ağaca dizer. İlk akla gelen gramer işe yaramaz: <em>ifade → ifade + ifade | ifade * ifade | sayı</em> kuralıyla <code>2 + 3 * 4</code> iki ayrı ağaca açılır; birinde sonuç 14, ötekinde 20'dir. Böyle gramere <strong>belirsiz</strong> denir. Çare grameri katlara ayırmaktır: 'toplam' çarpımlardan, 'çarpım' tekli ifadelerden kurulur; en altta bir sayı, bir ad ya da parantez içinde yeniden başlayan bir ifade durur. Artık tek bir ağaç mümkündür ve çarpma kendiliğinden alt kata iner. Öncelik makineye ayrıca öğretilmiş bir kural değil, gramerin biçiminin sonucudur. Birleşme yönü de oradan gelir: tekrar soldan sağa biriktiği için <code>a - b - c</code>, (a − b) − c diye okunur. Sayfanın ayrıştırıcısı her kural için bir işlev yazar (<strong>özyinelemeli iniş</strong>), ikili işleçleri de tek bir döngüde bağlama güçlerini karşılaştırarak toplar. Bunu sınamanın yolu kuralı bozmaktır: 02 sekmesindeki 'Ayrıştırma kuralı' menüsü aynı tokenları önceliksiz ya da sağa birleşen bir kuralla yeniden ağaca dizer ve çıktının değiştiğini gösterir. Parantez, noktalı virgül ve atamanın <code>=</code> işareti ağaca girmez; işlerini ağacın biçimi görür."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sayıları yığında tut",
      "body": "<strong>Yığın</strong> üst üste konan kartlar gibi çalışır. <code>PUSH</code> tepeye sayı koyar. <code>ADD</code> ve <code>MUL</code> üstteki iki sayıyı alıp toplamı ya da çarpımı geri koyar. <code>PRINT</code> en üsttekini alıp yazdırır. <code>HALT</code> programı bitirir.",
      "formula": "bytecode komutu = yaprak + işleç + atama + print + if + else'li if + 2 · while + 1",
      "formulaNote": "Her yaprak bir PUSH ya da LOAD, her işleç bir komut, her atama bir STORE üretir; if bir JZ, else bir JMP, while bir JZ ile bir JMP ekler; sondaki 1, HALT'tır. Varsayılan örnekte 7 + 4 + 1 + 2 + 0 + 0 + 0 + 1 = 15. Bu komut kümesi ve onaltılık kodlaması sayfanın öğretim makinesine özgüdür; gerçek bir sanal makinenin biçimi değildir.",
      "more": "Komutları say ve Öklid’in algoritmasını derle",
      "further": [
        "Gramere uyan her program anlamlı değildir. <strong>Anlam denetimi</strong> ağacı gezer ve söz dizimiyle anlatılamayan kuralları sınar. Sayfanın dilinde tek kural vardır: bir değişken, okunduğu noktaya varan <em>her yoldan</em> önce değer almış olmalıdır (kesin atama). Denetim koşulların değerine bakmaz; <code>if (1) { x = 1; } print x;</code> bu yüzden reddedilir. Gerçek dillerde aynı aşama türleri ve kapsamları da bir <strong>sembol tablosunda</strong> izler. Denetimden geçen ağaç iki ara biçime çevrilir. <strong>Üç adresli kodda</strong> her satırda en çok bir işleç ve üç ad bulunur; ara sonuçlar geçici adlarda durur: <code>t1 = 3 * 4</code>, <code>x = 2 + t1</code>. LLVM'in ara dili bu ailedendir; iyileştirmeler böyle bir katta yapılır, çünkü aynı dönüşüm bir kez yazılır, her dil ve her işlemci için geçerli olur. <strong>Yığın makinesi kodunda</strong> ara değerler yığında tutulur. Ağaç 'önce çocuklar, sonra düğümün kendisi' sırasıyla düzleştirilir; her yaprak yığına bir değer koyar, her işleç tepedeki iki değeri alıp sonucu geri koyar. Java bytecode'u, .NET'in CIL'i ve CPython'un bytecode'u böyle yığın tabanlı ara biçimlerdir, üç adresli kod değil. Düzleştirme o kadar mekaniktir ki komut sayısı ağaca bakarak önceden söylenebilir.",
        "<strong>Öklid algoritmasını elle derle ve say</strong> <strong>EBOB (Öklid algoritması)</strong> örneği şudur: <code>a = 1071; b = 462; while (b != 0) { t = a % b; a = b; b = t; } print a;</code>. Sayfayı açmadan bul: (a) ağaç kaç düğümdür, (b) ham bytecode kaç komut ve sayfanın öğretim makinesinin kodlamasıyla kaç bayt tutar, (c) program biterken makine kaç komut yürütmüş olur, (d) yığın en çok kaç göz derinleşir? Sonra örneği yükleyip her sayıyı denetle.",
        "<strong>Token ve düğüm.</strong> Programda 33 token var: 3 sayı, 11 ad, 2 anahtar sözcük (while, print), 7 işleç (beş <code>=</code>, bir <code>!=</code>, bir <code>%</code>) ve 10 ayraç. Düğüm sayısı ağaç kurulmadan sayılabilir: 1 (program) + 3 sayı + 11 ad + atama dışındaki 2 işleç + 2 (while, print) + 1 açılan süslü parantez = 20 düğüm. Sayfada 02 sekmesi '20 · 20' yazar.",
        "<strong>Bytecode.</strong> Ağacı sondan sıralı gez. Hazırlık 4 komut: PUSH 1071, STORE a, PUSH 462, STORE b. Koşul 4 komut (adres 4–7): LOAD b, PUSH 0, NE, JZ 17. Gövde 8 komut (adres 8–15): LOAD a, LOAD b, MOD, STORE t; LOAD b, STORE a; LOAD t, STORE b. Adres 16'da JMP 4; çıkışta LOAD a, PRINT, HALT. Toplam 4 + 4 + 8 + 1 + 3 = 20 komut. Kuramla sağlama: 9 yaprak (3 sayı, ifadelerde okunan 6 ad) + 2 işleç + 5 atama + 1 print + 2 · 1 while + 1 HALT = 20.",
        "<strong>Bayt.</strong> Öğretim makinesinde her komut 1 bayt işlem koduyla başlar; PUSH 4, LOAD ve STORE 1, JMP ve JZ 2 bayt işlenen taşır. 3 PUSH × 5 = 15, 6 LOAD × 2 = 12, 5 STORE × 2 = 10, işlenensiz 4 komut (NE, MOD, PRINT, HALT) = 4, iki atlama × 3 = 6; toplam 47 bayt. Sabitler küçük uçlu yazılır: 1071 = 0x0000042F olduğundan ilk komutun baytları <code>01 2F 04 00 00</code>; JZ 17 ise <code>11 11 00</code>'dır (işlem kodu 0x11, hedef 17 = 0x11).",
        "<strong>Yürütülen komut.</strong> Döngü k kez dönerse koşul k + 1 kez sınanır: 4 + 4(k + 1) + 9k + 3 = 13k + 11. Öklid adımları 1071 mod 462 = 147, 462 mod 147 = 21, 147 mod 21 = 0; yani k = 3 ve toplam 13 · 3 + 11 = 50 komut, çıktı 21. 04 sekmesi '50 · 50 komut' yazar; notundaki döküm 23 yaprak + 7 işleç + 11 atama + 1 print + 4 sınama + 3 atlama + 1 bitiş = 50.",
        "<strong>Yığın.</strong> Her ifade en çok iki işlenenlidir ve sağ çocuk yapraktır: ikili düğüm için gereken yer en çok(sol, 1 + sağ) = en çok(1, 2) = 2 gözdür. Atama ve print tepeyi geri aldığı için deyimler arasında yığın boşalır; ölçülen ve üst sınır '2 · 2' çıkar.",
        "Derleyici burada 20 ağaç düğümünden 20 komutluk, 47 baytlık bir program üretir. Aynı komuta döngüde yeniden gelindiği için yürütme sayacı 50’yi gösterir. Yığın en çok iki göz kullanır. Girdiyi 89 ve 55 yapınca program yine 47 bayttır, yürütülen komut sayısı ise 128’e çıkar. Dosyanın boyutunu ve çalışmanın uzunluğunu iki ayrı sayaçta izle."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hesabı derlerken yapmak",
      "body": "Bu örnekte bütün sayılar baştan belli. Derleyici <strong>sabit katlama</strong> yaparsa 3 ile 4’ü kendisi çarpar, 2’yi de ekler. Makineye doğrudan 14’ü yükleme komutu kalır. İlk alıştırmada ara değerleri görebilmen için bu iyileştirme kapalı.",
      "formula": "60 * 60 * 24  ⟶  86400     x * 1 + 0  ⟶  x     if (0) { A } else { B }  ⟶  B",
      "formulaNote": "Üç dönüşüm ağaç üzerinde yapılır; üç adresli kod ve bytecode iyileştirilmiş ağaçtan yeniden üretilir. Katlama makinenin 32 bit sarmalı aritmetiğini aynen kullanır, yoksa derleme anındaki sonuç çalışma anındakinden farklı çıkabilirdi.",
      "more": "Hangi hesabı önceden yapmak hatayı gizler?",
      "further": [
        "Optimizasyonun tek yasası <em>sanki</em> kuralıdır: program, hiç dokunulmamış gibi davrandığı sürece derleyici her şeyi değiştirebilir. En basit örnek <strong>sabit katlama</strong>: <code>gun = 60 * 60 * 24</code> satırındaki iki çarpmayı derleyici kendisi yapar ve 86400 yazar. Python'da da görebilirsin: <code>dis</code> modülünün <code>y = 2 + 3 * 4</code> için döktüğü bytecode'da ne toplama ne çarpma vardır; CPython işlemi derlerken yapmış, geriye yalnızca 14 sabitini yükleyen tek bir komut bırakmıştır (komutun adı sürüme göre değişir; 3.11'de <code>LOAD_CONST</code>). Sayfanın iyileştiricisi iki dönüşüm daha yapar: <strong>cebirsel sadeleştirme</strong> (x * 1 ve x + 0 yerine x) ve <strong>ölü kod eleme</strong> (koşulu sabit olan if'in çalışmayacak dalı, <code>while (0)</code> döngüsü). Üçü birbirini besler: <code>2 &gt; 3</code> koşulunu 0'a çeviren katlamadır, o dalı atan elemedir. Yasanın sınırları daha öğreticidir. <code>1 / 0</code> katlanmaz, çünkü hata derleme anına taşınamaz: program o satıra hiç varmayabilir. İçinde sıfıra bölebilecek bir işlem bulunan x için x * 0 da 0 yapılmaz; yapılsaydı o hata sessizce kaybolurdu. Kayan noktalı sayılarda (a + b) + c ile a + (b + c) aynı sonucu vermeyebilir; gerçek derleyiciler bu yüzden özel izin almadan toplamaların sırasını değiştiremez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki yolu sınamak",
      "body": "Yorumlayıcı ağacı doğrudan gezebilir. Diğer yolda derleyici ağacı komutlara çevirir, sanal makine komutları yürütür. İki yolun çıktısını ve varsa hatanın yerini karşılaştır. Aynı sonuç için kaç komut gerektiğini de sayabilirsin.",
      "formula": "W<sub>ham</sub>(N) = N · s<sub>0</sub>,   W<sub>iyi</sub>(N) = v + N · s<sub>1</sub>   ⟹   kârlı ilk N = ⌊v / (s<sub>0</sub> − s<sub>1</sub>)⌋ + 1",
      "formulaNote": "v: iyileştiricinin gezdiği düğüm sayısı; s₀ ve s₁: ham ve iyileştirilmiş kodun bir çalıştırmada yürüttüğü komut sayısı. Varsayılan örnekte ⌊15 / (15 − 7)⌋ + 1 = 2; N = 100 için sayfa 'ham 1.500 · iyileştirilmiş 715' yazar (15 + 100 · 7 = 715).",
      "more": "İyileştirme kaçıncı çalıştırmada kazanç sağlar?",
      "further": [
        "Çevirinin bedeli bir kez ödenir; kazanç her çalıştırmada alınır. Bir programı N kez çalıştıracaksan iki yolun toplam işi iki doğrudur: çevirisiz yol sıfırdan başlar ama dik çıkar, çevirili yol yukarıdan başlar ama yatık ilerler; sınırı kesişim noktası verir. Sayfa bu hesabı kendi ölçüleriyle yapar: iyileştiricinin gezdiği her düğümü ve makinenin yürüttüğü her komutu 1 iş birimi sayar. Varsayılan örnekte iyileştirici 15 düğüm gezer, ham kod 15, iyileştirilmiş kod 7 komut yürütür; iyileştirme ikinci çalıştırmada kendini öder. Faktöriyel döngüsünde katlanacak sabit yoktur: bedel ödenir, hiç geri dönmez. Bu bir sayım modelidir, süre ölçümü değil; gerçek işlemcide komutların bedeli eşit değildir, ama dengenin biçimi aynıdır. Önceden derleyen bir derleyici bu kararı baştan, her şey için verir; yorumlayıcı hiç vermez. <strong>JIT</strong> arasını bulur: kodu yorumlarken sayar, bir döngü eşiği aşınca yalnızca o parçayı çalışma anında makine koduna çevirir. Sayfadaki 'Komut başına yürütülme sayısı' grafiği bu sayaçları çizer. JIT ayrıca çalışırken gördüğüne güvenir: <code>x</code> bu döngüde hep tam sayıysa o varsayımla hızlı kod üretir, varsayım bozulursa yorumlayıcıya döner. V8 ve HotSpot'un hızı bu kumardan gelir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#iki-fis-atolyesi\">İki mutfak fişini karşılaştır.</a> Hangi çarpmanın makineye kalacağını tahmin et. Daha sonra Kaynak program kutusundaki tek bir satırı değiştirip aynı metnin simgelerini, ağacını, komutlarını ve çıktısını dört sekmede karşılaştır.",
    "experiments": [
      {
        "title": "Araya bir boşluk girerse",
        "predict": "<code>&lt;=</code> tek bir karşılaştırma işareti. Araya boşluk koyarsan ilk itiraz sözcük çözümleyiciden mi, ayrıştırıcıdan mı gelir?",
        "do": "Kaynak program kutusuna <code>sayı = 007;</code> ve altına <code>print sayı &lt;= 7;</code> yaz. Sözcük çözümleme sekmesinde işareti bul. Şimdi &lt; ile = arasına bir boşluk koy.",
        "observe": "Önce dokuz parça var. 007’nin değeri 7 ve sonuç 1. Boşluk ekleyince on parça var. Sözcük hatası sayısı 0 kalıyor. Ayrıştırıcı ikinci satırdaki eşittir işaretinde duruyor.",
        "explain": "İki işaret de tek başına tanınır. Ancak küçük işaretinden sonra sayı, ad ya da parantezle başlayan bir ifade beklenir. Eşittir işareti burada yeni bir ifade başlatamaz.",
        "id": "deney-lexer-neyi-tek-parca-sayar"
      },
      {
        "title": "Aynı işaretler, farklı dallar",
        "predict": "a = 10, b = 4, c = 3 olsun. <code>a - b - c</code> için ilk çıkarma hangi iki sayı arasında yapılırsa sonuç 9 çıkar?",
        "do": "“Birleşme” programını yükle. Ayrıştırma sekmesinde standart kuralı ve sağa birleşen kuralı seç. Her seferinde ağacın alt dalını ve karşılaştırma tablosunu oku.",
        "observe": "Standart kuralla ilk çıktı 3. Sağa birleşen kuralla ilk çıktı 9. Parantezli ikinci satır ikisinde de 9. Düğüm sayısı 19 kalıyor.",
        "explain": "Soldan başlayınca 10 − 4 = 6 ve 6 − 3 = 3. Sağdan başlayınca 4 − 3 = 1 ve 10 − 1 = 9. İkinci satırda parantez zaten sağdaki ikisini gruplamış.",
        "id": "deney-ayni-tokenlar-uc-ayri-agac"
      },
      {
        "title": "Bir dalı silmeden önce",
        "predict": "<code>if</code> koşulu <code>2 &gt; 3</code> ise bu derleyicinin çalışmayacak dalı silebilmesi için önce hangi hesabı yapması gerekir?",
        "do": "“İyileştirilecek program” örneğini yükle. Kod üretimi sekmesinde üç seçeneği de kapat. Sırayla ölü kod elemeyi, sabit katlamayı ve cebirsel sadeleştirmeyi aç. Komut sayılarını kaydet.",
        "observe": "Sırasıyla 31, 26, 15 ve 11 komut görürsün. İlk azalmayı <code>while (0)</code> sağlar. <code>if</code> dalı ancak sabit katlamayı açınca kaybolur. Çıktı hep 86407.",
        "explain": "Sabit katlama 2 &gt; 3 karşılaştırmasını hesaplayıp koşulun yerine 0 koyar. Eleme adımı bu kez dalın hiç çalışmayacağını görür.",
        "id": "deney-uc-iyilestirme-tek-tek-ve-birlikte"
      },
      {
        "title": "Yedi komut hep yedi adım mı?",
        "predict": "Faktöriyel programının kodunda 20 komut var. Başlangıcı 5’ten 6’ya alınca kodun uzunluğu ve yürütülen komut sayısı nasıl değişir?",
        "do": "“Faktöriyel döngüsü” programını aç. Yürütme sekmesinde koşulun kaç kez sınandığına bak. Kaynak programın ilk satırındaki 5’i 6 yap. Aynı komutların sayaçlarını karşılaştır.",
        "observe": "İki sürümde de 20 komut var. Makine ilkinde 63, ikincisinde 76 komut yürüttü. Koşulun denetlenme sayısı beşten altıya çıktı.",
        "explain": "Aynı komuta döngüde yeniden gelirsin. Fazladan bir tur koşul için dört, gövde için sekiz, geri atlama için bir komut ekledi. Toplam artış 13.",
        "id": "deney-dort-yurutucu-ve-sayaclar"
      }
    ]
  },
  "wow": [
    {
      "title": "Rastgele programlarla derleyici avı",
      "body": "Sayfadaki 'Dördü de aynı sonucu verdi' kartının fikri gerçek derleyicileri de sınar: aynı programı birkaç derleyiciye ver, çıktılar ayrışıyorsa en az biri hatalıdır. Utah Üniversitesi'nden Yang, Chen, Eide ve Regehr bunun için rastgele C programı üreten Csmith'i yazdı; 2011'de yayımladıkları çalışmaya göre araç, aralarında GCC ve LLVM'in de bulunduğu derleyicilerde o güne dek bilinmeyen 325'ten fazla hata buldu. İstisna dikkat çekiciydi: Xavier Leroy'nın doğruluğu ispat yardımcısı Coq ile kanıtlanmış derleyicisi CompCert'in kanıtlanmış bölümlerinde yanlış kod üreten hata çıkmadı; bulunanlar ispatın kapsamadığı kısımlardaydı."
    },
    {
      "title": "Kaynak kodu temiz, derleyici hain",
      "body": "Unix'in yaratıcılarından Ken Thompson, 1983 Turing Ödülü konuşmasında ürkütücü bir numara anlattı: C derleyicisine iki ek yapılır. Biri 'login' programını derlerken içine gizli bir parola yerleştirir; öteki, derleyici kendi kaynak kodunu derlerken bu iki eki yeniden üretir. Ekler derleyicinin kaynak kodundan silinse bile derlenmiş derleyici hileyi kuşaktan kuşağa taşır. 1984'te yayımlanan 'Reflections on Trusting Trust' metninin dersi bugün de geçerli: kendin yazmadığın bir derleyiciye güveniyorsan, kaynak kodu okumak yetmez."
    },
    {
      "title": "Hiç görmedikleri makine için 4 kilobayt",
      "body": "1975'in başında Bill Gates, Paul Allen ve Monte Davidoff, hiç görmedikleri Altair 8800 için bir BASIC yorumlayıcısı yazdı. Allen, Harvard'ın PDP-10'unda Intel 8080 işlemcisini taklit eden bir benzetim programı yazdı; yorumlayıcı o sanal makinede geliştirildi ve 4 kilobaytlık belleğe sığdırıldı. Anlatılana göre Allen, Albuquerque'ye uçarken yükleyici programı yazmayı unuttuğunu fark edip onu uçakta yazdı; kâğıt şeritteki yorumlayıcı gerçek makinede ilk denemede çalıştı. Microsoft'un ilk ürünü bir yorumlayıcıydı."
    }
  ],
  "worked": {
    "title": "Çarpma sırasında 2 nereye gitti?",
    "prompt": "Makine <code>print 2 + 3 * 4;</code> satırını iyileştirme yapmadan çalıştırıyor. Çarpma bittiğinde yığında hangi sayılar kalır ve hangisi yazdırılır?",
    "steps": [
      "Ağacın solunda 2 var. PUSH 2 ile bu sayıyı yığına koy. Toplamanın sağ tarafını hesaplayana kadar 2 burada bekleyecek.",
      "Çarpma dalına geç. PUSH 3 ve PUSH 4 komutlarıyla yığında aşağıdan yukarıya 2, 3, 4 sıralanır.",
      "MUL tepedeki 4 ile onun altındaki 3’ü alır. İkisinin yerine çarpımları olan 12’yi koyar. Yığında altta 2, üstte 12 kalır.",
      "ADD bu iki sayıyı alıp 14 koyar. PRINT tepedeki 14’ü alıp yazdırır. HALT ile program biter."
    ],
    "result": "Çarpma sırasında 2 en altta bekledi. Sonraki işlem bu 2 ile 12’yi topladı. Ekranda 14 göründüğünde yığın artık boş."
  },
  "misconceptions": [
    {
      "myth": "Python yorumlanan bir dildir, C derlenen bir dildir; bu dilin kendi özelliğidir.",
      "truth": "Derlenme ya da yorumlanma dilin değil, o dili çalıştıran programın özelliğidir. CPython kaynak kodu bytecode'a derler ve bu bytecode'u yorumlar; PyPy aynı Python kodunu JIT ile makine koduna çevirir; C için de yorumlayıcılar yazılmıştır. JavaScript 1995'te saf yorumlayıcıyla başladı; 2008'den beri yaygın motorların hepsi sık çalışan kodu JIT ile derler. Dil bir sözleşmedir, derleyici ve yorumlayıcı o sözleşmeyi uygulamanın iki yoludur."
    },
    {
      "myth": "Parantezler ve noktalı virgüller ağaçta birer düğümdür.",
      "truth": "Ağaç yalnızca anlam taşıyan parçaları tutar: deyimler, işleçler, sayılar, adlar. Parantezin tek görevi ayrıştırıcıya hangi dalın hangisinin altına gireceğini söylemektir; iş bitince ağaçta iz bırakmaz. (a + b) * c ve a + b * c farklı ağaçlardır ama ikisinde de parantez düğümü yoktur; sayfadaki 'Parantez' örneğinde iki ifade de aynı sayıda düğümle çizilir. 'Soyut' söz dizimi ağacındaki 'soyut' tam bu silmeyi anlatır."
    },
    {
      "myth": "Derleyici hata vermediyse program doğrudur.",
      "truth": "Hazır programlarda “Çalışma hatası” örneğini aç. Bu derleyici değişkenin değerini önceki satırdan taşımadığı için sıfıra bölmeyi önceden yakalamıyor. Program önce 1 yazıyor. Makine bölme komutuna ulaştığında hata bildiriyor."
    },
    {
      "myth": "Derleme her zaman yorumlamadan hızlıdır, o yüzden her şeyi derlemek gerekir.",
      "truth": "İyileştirme de iş gerektirir. Bu dersteki sayaç her düğüm ziyareti ve her komut için bir birim sayar. Aynı programı çok kez çalıştırdığında komut tasarrufunun toplamı başlangıçtaki işi aşabilir. Tasarruf yoksa böyle bir eşik de yoktur."
    }
  ],
  "glossary": [
    {
      "term": "Token",
      "definition": "Lexer'ın ürettiği en küçük anlamlı birim; bir tür ve bir metinden oluşur, örneğin (sayı, 42) ya da (işleç, <=)."
    },
    {
      "term": "Lexer (sözcük çözümleyici)",
      "definition": "Kaynak kodun karakterlerini soldan sağa okuyup tokenlara ayıran, boşluk ve yorumları atan ilk aşama."
    },
    {
      "term": "Parser (ayrıştırıcı)",
      "definition": "Token dizisini dilin gramerine göre bir ağaca dönüştüren aşama; gramere uymayan diziye söz dizimi hatası verir."
    },
    {
      "term": "AST (soyut söz dizimi ağacı)",
      "definition": "Programın yapısını tutan ağaç; deyimler ve işleçler iç düğüm, sayılar ve adlar yapraktır, parantez ve noktalama atılmıştır."
    },
    {
      "term": "Gramer (BNF)",
      "definition": "Dilin hangi token dizilerinin geçerli olduğunu kurallarla tanımlayan biçimsel yazım; işleç önceliği bu kuralların katmanlarından doğar."
    },
    {
      "term": "Üç adresli kod",
      "definition": "Her satırında en çok bir işleç ve üç ad bulunan, ara sonuçları geçici adlarda tutan ara kod biçimi."
    },
    {
      "term": "Bytecode ve yığın makinesi",
      "definition": "Gerçek bir işlemciye değil sanal bir makineye yazılmış ara kod; yığın makinesinde her işlem işlenenlerini yığının tepesinden alır, sonucu oraya bırakır."
    },
    {
      "term": "JIT (tam zamanında derleme)",
      "definition": "Program çalışırken sık kullanılan bölümleri sayaçlarla saptayıp o anda makine koduna çeviren yöntem; yorumlayıcı ile derleyicinin karışımı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede derleyici bir kara kutudur: kodu verirsin, program çıkar. Üniversitede o kutunun her aşaması bir kuram alanına açılır. Lexer'ın token kuralları <strong>düzenli diller</strong> ve sonlu otomatlardır; parser'ın grameri <strong>bağlamdan bağımsız dillerdir</strong>. İkisinin ayrı aşama olmasının nedeni kuramsaldır: iç içe parantezleri eşlemek sınırsız sayma ister, sonlu otomat sayamaz, bir yığın gerekir. Bu merdiveni 1956'da Noam Chomsky dilbilim için kurdu, derleyici yazarları ise ona göre araç üretti. Derste iki ayrıştırma ailesi görürsün: <strong>LL</strong> yukarıdan aşağı iner ve en soldan türetmeyi kurar (sayfadaki özyinelemeli iniş böyledir; sol özyinelemeli kuralı kaldıramaz), <strong>LR</strong> aşağıdan yukarı çıkar, tokenları yığına atıp kuralın sağ tarafı tamamlanınca indirger ve sol özyinelemeyle sorunu yoktur. Donald Knuth'un 1965'te tanımladığı LR ayrıştırma, yacc ve bison gibi araçların kullandığı LALR çeşidinin temelidir. Tür denetimi lambda hesabı ve tür kuramına, iyileştirme ise çizge algoritmalarına çıkar: hangi değişkenin hangi yazmaca gireceği, 'aynı anda canlı değişkenler komşu olsun' kuralıyla çizilen bir çizgenin boyanması problemidir. Alanın klasik ders kitabı, kapağındaki ejderha yüzünden 'Ejderha Kitabı' diye anılan, Aho ve Ullman'ın 1977'de yazdığı, 1986'da Sethi ile genişlettiği kitaptır.",
      "Asıl derin fikir şudur: program bir veridir ve onu işleyen de bir programdır. Bu yüzden derleyiciyi kendi dilinde yazabilir, hatta önce basit bir sürümüyle derleyip sonra onunla kendisini derleyebilirsin; buna <strong>kendi kendini yetiştirme</strong> (bootstrapping) denir. Rust derleyicisinin ilk sürümü OCaml'da, Go'nunki C'de yazılmıştı; bugün ikisi de kendi dilinde yazılıdır ve bir önceki sürümüyle derlenir. 1971'de Yoshihiko Futamura daha şaşırtıcı bir şey gösterdi: bir yorumlayıcıyı belirli bir programa göre 'özelleştirirsen' elinde o programın derlenmiş hâli kalır; yorumlayıcıdan derleyiciye giden kuramsal bir köprü vardır (Futamura izdüşümleri). Thompson'ın derleyici içindeki tuzağı da aynı özyinelemeden beslenir. Derleyici Tasarımı dersi bu yüzden Biçimsel Diller ve Otomatlar, Veri Yapıları, Algoritmalar ve Bilgisayar Mimarisi derslerinin buluştuğu yerdir."
    ],
    "topics": [
      "Biçimsel diller ve otomatlar",
      "LL ve LR ayrıştırma",
      "Tür sistemleri",
      "SSA ve veri akışı analizi",
      "Yazmaç ataması ve çizge boyama",
      "JIT ve çalışma anı sistemleri",
      "LLVM altyapısı"
    ]
  },
  "quiz": [
    {
      "question": "<code>print 8 + 2 * 3;</code> satırında önce hangi iki sayı birleşir? Ekranda ne görürsün?",
      "options": [
        "8 ve 2 birleşir, 30 çıkar.",
        "2 ve 3 birleşir, 14 çıkar.",
        "8 ve 2 birleşir, 14 çıkar.",
        "2 ve 3 birleşir, 30 çıkar."
      ],
      "answer": 1,
      "explanation": "Çarpma dalında 2 × 3 = 6 bulursun. Kök, 8 ile 6’yı toplar. 30 almak için 8 ile 2’yi paranteze alman gerekir."
    },
    {
      "question": "Boş yığında sırasıyla PUSH 6, PUSH 2, PUSH 3 ve MUL komutlarını çalıştırdın. Alttan üste hangi sayılar kaldı?",
      "options": [
        "12 ve 3",
        "6 ve 6",
        "Yalnız 36",
        "6, 2 ve 3"
      ],
      "answer": 1,
      "explanation": "MUL tepedeki 3 ile onun altındaki 2’yi aldı. İkisinin çarpımı olan 6’yı koydu. En alttaki 6 yerinde kaldı."
    },
    {
      "question": "Ham sürümde PUSH 7, PUSH 3 ve ADD gördün. İyileştirilmiş sürüm aynı noktada yalnız PUSH 10 kullanıyor. Toplama nerede yapıldı?",
      "options": [
        "PRINT komutunda",
        "Sözcükleri ayırırken",
        "Derleme sırasında sabit katlarken",
        "Yalnız program ilk kez çalıştığında"
      ],
      "answer": 2,
      "explanation": "Her iki sayı da kaynakta belli olduğu için derleyici toplamı hesaplayıp 10’u yükleyen komutu üretebildi. Program çalışırken artık bu ADD komutuna gerek kalmadı."
    }
  ],
  "next": [
    {
      "href": "bicimsel-diller-ve-otomata-teorisi.html",
      "title": "Biçimsel Diller ve Otomata Teorisi",
      "why": "Lexer'ın arkasındaki sonlu otomatı DFA ve düzenli ifade sekmelerinde kendin kur; bağlamdan bağımsız diller sekmesinde parantez eşlemek için neden bir yığın gerektiğini gör."
    },
    {
      "href": "makine-dili-assembly-c.html",
      "title": "Makine Dili → Assembly → C",
      "why": "Bu sayfanın durduğu yerden devam eder: küçük bir öğretim işlemcisine assembly yaz, sonra aynı işlevin C, x86-64 assembly ve makine kodu hâllerini satır satır eşleştir."
    },
    {
      "href": "hesaplama-teorisi.html",
      "title": "Hesaplama Teorisi: Turing Makineleri, Lambda Hesabı ve Çözülemezlik",
      "why": "'Bitmeyen döngü' örneğinde sayfanın neden yalnızca adım sınırından söz edebildiğinin kuramı: Turing makinesi, lambda hesabı ve durma probleminin çözülemezliği."
    },
    {
      "href": "veri-yapilari.html",
      "title": "Veri Yapıları Laboratuvarı",
      "why": "Derleyicinin elindeki araçlar: yığın makinesinin yığını, sembol tablosunun hash tablosu ve ağaçlar; her işlemin bedelini sayaçlarla ölç."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Compiler",
      "url": "https://en.wikipedia.org/wiki/Compiler",
      "note": "Derleyicinin tarihi (Hopper, FORTRAN), aşamaları ve türleri; kaynakçası geniş (İngilizce)."
    },
    {
      "title": "Python belgeleri · dis — bytecode çözümleyici",
      "url": "https://docs.python.org/3/library/dis.html",
      "note": "Sabit katlamayı kendi bilgisayarında doğrulamak için: CPython'un ürettiği yığın tabanlı bytecode'u döker."
    },
    {
      "title": "MIT OpenCourseWare · 6.035 Computer Language Engineering",
      "url": "https://ocw.mit.edu/courses/6-035-computer-language-engineering-spring-2010/",
      "note": "Üniversite düzeyinde derleyici dersi: lexer'dan kod üretimine ders notları ve ödevler (İngilizce)."
    },
    {
      "title": "Vikipedi · Derleyici",
      "url": "https://tr.wikipedia.org/wiki/Derleyici",
      "note": "Türkçe terimler ve genel bakış; sayfadaki İngilizce terimlerin karşılıkları için."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bilgisayar 2 + 3 × 4 ifadesinde neden önce çarpma yapar?",
    "intro": "Soldan sağa okuduğunda ilk gördüğün işlem toplama. Ama 2’ye ekleyeceğin sayıyı bulmak için 3 ile 4’ün çarpımını bilmen gerekir. Bilgisayar bu ilişkiyi bir ağaçta gösterebilir.",
    "lens": "En üstteki işleme kök diyoruz. Önce alt daldan köke gelen sayıyı izle. Parantez eklediğinde kökte hangi işlem kaldı?",
    "practice": "Aynı hesabı komut komut çalıştır",
    "takeaway": "Artı işareti önce yazılmıştı. Yine de 2’ye eklenecek 12’yi hesaplamak için çarpma dalını önce bitirdin. Bir programı açıklarken hangi değerin hangi işleme gerektiğini göster. Bazen aynı çıktıya iki ayrı işlem sırasıyla ulaşabilirsin."
  },
  "moments": {
    "2 + 3 × 4": {
      "at": 790,
      "question": "Alt dalda 12 göründüğünde kökte hangi işaret bekliyor? 12’yi hangi sayı ile birleştirecek?",
      "description": "3 ile 4’ün üstündeki çarpma düğümüne 12 yazıldı. Kök hâlâ artı. Sol yaprakta 2, sağ daldan gelen değer olarak 12 görünüyor."
    },
    "(2 + 3) × 4": {
      "at": 790,
      "question": "Parantez ekleyince yalnız hangi iki sayı birleşti? Kökün beklediği işlemi ve iki girdisini nerede görüyorsun?",
      "description": "Sol dalda 2 ve 3’ün üzerinde 5 var. Kök çarpma işaretini gösteriyor. Solundan 5, sağından 4 alacak."
    }
  },
  "reasoning": [
    {
      "title": "Aynı çıktı hangi farkı saklıyor?",
      "example": "Bir program 2 + 3 × 1 hesabını yapıyor, öteki (2 + 3) × 1 hesabını. İkisinin de çıktısı 5. İkisini de iyileştirme kapalıyken çalıştırıyorsun.",
      "prompt": "Üçüncü komuttan hemen sonra makineyi durdurursan hangi gözlem parantezli programı ayırt eder?",
      "model": "Parantezli program ilk iki sayıyı hemen toplar. Üçüncü komut ADD olduğu için yığında yalnız 5 kalır. Ötekinde üçüncü komut PUSH 1’dir. Yığında alttan üste 2, 3 ve 1 vardır. Çıktıdaki eşitlik ara adımların aynı olduğunu göstermez."
    }
  ]
};
