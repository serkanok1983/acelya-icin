window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["veri-yapilari"] = {
  "predict": "A ile C arasına B’yi ekleyince dizide kaç kayıt kayar? Bağlı listede A’nın oku hangi düğüme döner?",
  "transfer": {
    "prompt": "Bir galeride 12 fotoğraf sırayla gösteriliyor. Son fotoğrafın hemen önüne yeni bir fotoğraf koyacaksın. Dizide bir boş yuva, tek yönlü listede ilk ve son fotoğrafın adresleri var. Kaç kayıt kayar, kaç bağlantı izlersin?",
    "answer": "Dizide yalnız son kaydı sağa kaydırırsın. Listede sondan geriye gidemezsin. İlk düğümden on birinciye ulaşmak için 10 bağlantı izler, sonra yeni düğümü sonuncuya ve on birinciyi yeni düğüme bağlarsın."
  },
  "slug": "veri-yapilari",
  "title": "Veri Yapıları: Doğru Rafı Seçmek",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Çalma listene bir şarkı ekle. Dizide kaç kaydı kaydırdığını, bağlı listede kaç bağlantıyı izleyip değiştirdiğini karşılaştır.",
  "hook": "İki şarkının arasına bir şarkı daha eklemek için kaç kaydı taşırsın? Çalma sıran A, C, D. Şimdi A’dan sonra B’yi duymak istiyorsun. C ile D’yi yerinden oynatmadan bunu yapmanın bir yolu var.",
  "bigIdea": "Bir <strong>dizide</strong> sırayı yan yana duran yuvalar belirler. Araya kayıt eklemek için yer açarsın. <strong>Bağlı listede</strong> her kayıt, sıradaki kaydın adresini de tutar. Bu ikisine birlikte düğüm denir. Çalma sırasını değiştirmek için düğümlerdeki adresleri değiştirebilirsin.",
  "story": [
    "1945'te John von Neumann, EDVAC raporunda bilgisayar belleğini numaralı hücrelerden oluşan tek bir sıra olarak tarif etti. <strong>Dizi</strong> bu fikrin doğrudan çocuğudur: yan yana hücreler, bir başlangıç adresi ve bir çarpma işlemiyle istediğin elemana tek adımda ulaşırsın. Ama daha o yıllarda bu sıranın yetmediği görüldü. Alan Turing, 1945 sonunda yazıp 1946'da sunduğu ACE raporunda, bir alt programa dalarken dönüş adresini 'gömmek' (bury) ve işi bitince 'çıkarmak' (unbury) gerektiğini yazdı; bugün buna <strong>yığın</strong> diyoruz. 1957'de Münih'te Friedrich Bauer ve Klaus Samelson aynı fikri formül çözümlemek için kullandı ve 'Keller' (mahzen) ilkesi adıyla patent başvurusu yaptı; Avustralya'da Charles Hamblin aynı yıl bağımsız olarak aynı yapıya ulaştı.",
    "Bağlı liste bir yapay zekâ programının ihtiyacından doğdu. 1955–56'da RAND Corporation'dan Allen Newell ile Cliff Shaw ve Carnegie Teknoloji Enstitüsü'nden Herbert Simon, mantık teoremlerini ispatlayan Logic Theorist'i yazarken ispatların ne kadar uzayacağını önceden bilmiyorlardı; bu yüzden her parçanın bir sonrakinin adresini taşıdığı, istenildiği yerden büyüyebilen zincirler kurdular ve bunun için IPL dilini tasarladılar. Hash tablosunun ilk kaydı daha da eskidir: IBM'den Hans Peter Luhn, Ocak 1953 tarihli bir iç yazışmada anahtarları yuvalara dağıtıp çakışanları zincirlemeyi önerdi. 1962'de Moskova'da Georgy Adelson-Velsky ve Evgenii Landis, ekleme sırasında kendini dengeleyen ilk ağacı (AVL) yayımladı; 1964'te J. W. J. Williams, Communications of the ACM'de 'Algorithm 232: Heapsort' ile heap'i tanıttı; aynı yıl Robert Floyd, bir diziyi aşağıdan yukarı heap'e çeviren ve beşinci sekmede adıyla anılan kurulum yöntemini yayımladı.",
    "1968'de Donald Knuth, The Art of Computer Programming'in birinci cildinin iki bölümünden birini, kitabın kabaca yarısını bu yapılara ayırdı; 1976'da Niklaus Wirth ders kitabına 'Algoritmalar + Veri Yapıları = Programlar' adını verdi. Konu bugün de merkezdedir: Python'daki her sözlük (dict) bir hash tablosu, Linux çekirdeğinin işlem zamanlayıcısı bekleyen işleri bir kırmızı-siyah ağaçta tutar, tarayıcının geri tuşu bir yığındır. Linus Torvalds 2006'da bir e-postada 'kötü programcılar kodu, iyi programcılar veri yapılarını ve aralarındaki ilişkileri dert eder' diye yazmıştı. Bu sayfadaki beş laboratuvar tam da o dertle ilgilidir: aynı veriyi farklı raflara koyup her işlemin bedelini tek tek saymak ve sayacın gösterdiğini kuramın söylediğiyle yan yana görmek."
  ],
  "core": [
    {
      "heading": "Önce yer aç",
      "body": "A, C, D dizisinde B’yi A’nın arkasına koyacaksan önce D’yi boş yuvaya taşı. Sonra C’yi sağa kaydır. C’den başlasaydın henüz taşımadığın D’nin üzerine yazardın.",
      "formula": "adres(i) = taban + i × eleman_boyu<br>Dizi, i. konuma ekleme: n − i kaydırma<br>Tek yönlü liste: i − 1 işaretçi izleme + 2 işaretçi yazma",
      "formulaNote": "n, işlemden önceki eleman sayısı. İç konumlarda tek yönlü listeyi baştan tarıyoruz. İlk ve son düğümün adresini saklayan bu uygulamada başa ya da sona eklemek için bağlantı izlemek gerekmez.",
      "more": "Dizi dolunca kaç kayıt kopyalarsın?",
      "further": [
        "Dizinin gücü bitişik bellekten gelir. 5 numaralı hücreyi istediğinde bilgisayar hücreleri tek tek saymaz; başlangıç adresine beş kere eleman boyunu ekler ve doğrudan oraya gider. Erişim bu yüzden n ne olursa olsun tek adımdır. Bedeli sıkışıklıktır: n elemanlı dizide i. konuma yer açmak için i ve sonrasındaki <strong>n − i</strong> eleman birer hücre kayar; başa eklemek bütün diziyi oynatır. Bağlı listede ise her <strong>düğüm</strong> değerin yanında bir sonraki düğümün adresini, yani bir <strong>işaretçi</strong> taşır. Araya eklemek yalnızca iki işaretçi yazmaktır, kimse kaydırılmaz; ama adres hesaplanamadığı için o konuma baştan yürümek gerekir: tek yönlü listede i − 1 adım. İkisi aynı işin iki ayrı faturasıdır; birinci sekmenin alt bölümü ikisini aynı işlemde yan yana sayar.",
        "<strong>Bin ekleme: ikiye katlamak mı, sekizer sekizer büyümek mi?</strong> Boş bir dinamik diziye art arda n = 1000 eleman ekleniyor. Dizi dolduğunda yeni bir blok ayrılıyor ve eski elemanların hepsi oraya kopyalanıyor. (a) Kapasite 1'den başlayıp her seferinde ikiye katlanırsa, (b) 8'den başlayıp her seferinde 8 hücre artarsa toplam kaç ek kopya yapılır ve ekleme başına kaç kopya düşer? (c) n = 2000 olunca ne değişir? Sonuçları birinci sekmedeki 'Ekleme sayısı n', 'Büyüme kuralı' ve 'Sabit artış k' denetimleriyle karşılaştır.",
        "İkiye katlama: dizi 1, 2, 4, …, 512 kapasitelerinde dolar ve her seferinde o anki bütün elemanlar kopyalanır. Bu 10 yeniden boyutlandırmadır; toplam = 1 + 2 + 4 + … + 512 = 2¹⁰ − 1 = 1023 kopya. Son kapasite 1024'tür, 24 hücre (% 2,3) boş bekler.",
        "Ekleme başına 1023 kopya ÷ 1000 ekleme = 1,023 kopya. Genel hâli: toplam = 2<sup>⌈log₂ n⌉</sup> − 1 ve 2<sup>⌈log₂ n⌉</sup> < 2n olduğundan toplam hep 2n'den küçüktür. En kötü an büyümenin hemen sonrasıdır: n = 1025'te toplam 2047 kopya, ekleme başına 1,997; sınır 2 aşılmaz.",
        "Sabit artış, k = 8: kapasiteler 8, 16, 24, … diye gider. 1000 ekleme için j = ⌈1000 ÷ 8⌉ − 1 = 124 kez büyünür ve sırasıyla 8, 16, …, 992 eleman kopyalanır. Toplam = 8 × (1 + 2 + … + 124) = 8 × 124 × 125 ÷ 2 = 62 000 kopya; ekleme başına 62 kopya (sayfada 62,000). Hiç boş hücre kalmaz, ama iş 60 katına çıkmıştır.",
        "n = 2000: katlamada toplam 2¹¹ − 1 = 2047 kopya, ekleme başına 1,024; değişmedi sayılır. Sabit artışta j = 249, toplam = 8 × 249 × 250 ÷ 2 = 249 000 kopya, ekleme başına 124,500. Eleman sayısı iki katına çıkınca toplam yaklaşık dört katına (249 000 ÷ 62 000 ≈ 4,02), ekleme başına kopya iki katına çıkmıştır: birincisi bir geometrik seri, ikincisi bir aritmetik seridir.",
        "Ölçeği büyüt: bir milyon eklemede katlama 2 000 000'dan az kopya yapar. Sabit artışta j = 124 999 olur ve toplam 8 × 124 999 × 125 000 ÷ 2 ≈ 6,25 × 10¹⁰ kopyaya varır. Sayfanın kaydırıcısı 4096'da biter; bu son adım formülün uzatılmasıdır, bir ölçüm değildir.",
        "1.000 eklemede kapasiteyi ikiye katlayan dizi 1.023, sekizer büyüyen dizi 62.000 eski eleman kopyalar. Son eklenen öğelerin ilk kez yazılması iki sayaca da dahil değildir. Ekleme başına ortalama sırasıyla 1,023 ve 62 kopyadır. Seyrek ama büyük kopyalamaların tek bir işlemi pahalı kılabilmesi, uzun dizideki ortalama maliyetin sabit kalmasıyla uyumludur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Okların yönüne bak",
      "body": "Tek yönlü bir listede A → C → D yolunu izleyebilirsin. D’nin adresini bilmek, C’ye geri dönmeye yetmez. D’den önce bir şarkı eklemek için C’nin adresine ihtiyacın var.",
      "formula": "son = (baş + adet) mod kapasite",
      "formulaNote": "Dolu tamponda da boş tamponda da baş ile son aynı hücreyi gösterir; ikisini ayırt etmek için adet ayrıca tutulur. Dört uç işlemi de O(1)'dir, hiçbir eleman taşınmaz.",
      "more": "Geri alma ve yazdırma sırasını nasıl tutarsın?",
      "further": [
        "Yığın (stack) ve kuyruk (queue) bellek düzeni değil, <strong>soyut veri tipi</strong>dir: neyin nerede durduğunu değil, hangi işlemlerin yapılabileceğini söylerler. Yığında yalnızca tepeye koyar, tepeden alırsın: son giren ilk çıkar. Kuyrukta arkaya koyar, önden alırsın: ilk giren ilk çıkar. Deque iki ucu da açar. Kuyruğu düz bir diziyle kurarsan önden her çıkarışta kalan herkesi bir hücre öne çekmen gerekir. <strong>Halka tampon</strong> bunu bir indis hilesiyle çözer: elemanlar yerinde durur, yalnızca «baş» ve «son» indisleri ilerler ve dizinin ucuna gelince başa dolanır. İkinci sekmede aynı dizinin üç sözleşmeyle nasıl davrandığını, altında da yığının iki klasik işini görürsün: parantez denetimi ve sonek (postfix) hesabı."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sıradaki kaydı nasıl seçersin?",
      "body": "Geri al komutunda en son değişikliği çıkarırsın. Buna <strong>yığın</strong> denir. Yazıcıda en eski işi öne alırsan <strong>kuyruk</strong> kullanırsın. Adını bildiğin bir şarkıyı ararken ise bir tabloyla adından yuvasını hesaplayabilirsin.",
      "formula": "Zincirleme: bulunmayan α · bulunan 1 + (n − 1) ÷ 2m<br>Doğrusal yoklama (m → ∞): bulunan ½(1 + 1 ÷ (1 − α)) · bulunmayan ½(1 + 1 ÷ (1 − α)²)",
      "formulaNote": "Zincirlemede anahtar karşılaştırması, doğrusal yoklamada bakılan yuva sayılır. α = 0,750'de bulunmayan aramanın tam değeri m büyüdükçe 8,500 limitine yaklaşır: m = 64 için 6,134; m = 128 için 6,981; m = 512 için 8,003.",
      "more": "İki ad aynı yuvaya düşerse ne yaparsın?",
      "further": [
        "Hash tablosu aramayı adres hesabına çevirir: bir <strong>hash fonksiyonu</strong> anahtarı m yuvadan birinin numarasına dönüştürür. Aynı yuvaya düşen anahtarlar <strong>çakışır</strong>. <strong>Zincirleme</strong> çakışanları o yuvaya bağlı bir listeye dizer; <strong>doğrusal yoklama</strong> ise sağdaki ilk boş yuvaya yerleştirir. Her şeyi <strong>yük faktörü</strong> α = n ÷ m yönetir. Her anahtar yuvalara eşit olasılıkla ve bağımsız düşüyorsa bir zincirin beklenen uzunluğu α'dır; tabloda olmayan bir anahtar o zincirin tamamını tarar, yani ortalama α karşılaştırma yapar. Bulunan anahtar için hesabı kendin kurabilirsin: i. sırada eklenen anahtarın zincirinde ondan önce ortalama (i − 1) ÷ m anahtar vardır; bunu i = 1…n için ortalarsan 1 + (n − 1) ÷ 2m çıkar. Doğrusal yoklamada dolu yuvalar bitişik <strong>kümeler</strong> oluşturur ve her yeni çakışma kümeyi uzatır; tabloda olmayan bir anahtarı aramanın maliyeti α ile değil, kabaca 1 ÷ (1 − α)² ile büyür. Ders kitaplarındaki doğrusal yoklama formülleri m → ∞ limitidir. Sayfa, Donald Knuth'un çözümlemesindeki sonlu m değerini kuram sütununa, limiti de yanına yazar: m = 64, α = 0,750'de bulunmayan arama için limit 8,500 derken tam değer 6,134'tür."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Ararken bir dalı ele",
      "body": "Şarkıları adına göre bir arama ağacında tutabilirsin. Önce gelenler solda, sonra gelenler sağda dursun. Aradığın ad C’den önceyse C’nin sağındaki dalı incelemene gerek kalmaz.",
      "formula": "N(h) = N(h − 1) + N(h − 2) + 1, N(0) = 1, N(1) = 2<br>h<sub>AVL</sub> ≤ 1,44 log₂(n + 2) − 1,33<br>Rastgele sırayla kurulan BST, ortalama arama: 2(1 + 1 ÷ n)H<sub>n</sub> − 3",
      "formulaNote": "H<sub>n</sub> = 1 + 1/2 + … + 1/n. 15 anahtarda 12 ≤ 15 < 20 olduğundan AVL yüksekliği 4'ü aşamaz; 31 anahtarda sınır 5'tir. Rastgele sıra beklenen değeri n = 15 için 4,079 karşılaştırmadır ve büyük n'de yaklaşık 1,39 log₂ n gibi büyür.",
      "more": "Dalları dengelemek aramayı nasıl kısaltır?",
      "further": [
        "İkili arama ağacında (BST) her düğümün solunda kendinden küçükler, sağında büyükler durur. Arama her düğümde bir karşılaştırma yapıp bir alt ağacı tümden eler; sözlüğü ortadan açmanın aynısı. Maliyeti düğüm sayısı değil <strong>yükseklik</strong> belirler: sayfanın kullandığı tanımla kökten en uzak yaprağa giden yoldaki kenar sayısı. Yüksekliği h olan ağaç en çok 2<sup>h+1</sup> − 1 düğüm alır; n düğüm için bu, yüksekliğin ⌊log₂ n⌋'den küçük olamayacağını söyler. Sekiz milyar anahtarı olabilecek en sığ ağaca dizersen yükseklik 32 kenar olur; bir arama en çok 33 karşılaştırma yapar. Ama BST biçimini ekleme sırasından alır: sıralı girdi onu tek kollu bir zincire çevirir, h = n − 1. <strong>AVL ağacı</strong> her düğümde iki alt ağacın yükseklik farkını en çok 1 tutar; fark 2 olunca tek ya da çift <strong>dönüş</strong>le toparlanır. Güvencesi bir sayma sorusundan çıkar: yüksekliği h olan en seyrek AVL ağacı, kökün altında h − 1 ve h − 2 yükseklikli en seyrek iki ağaç taşır. Bu Fibonacci benzeri yineleme 1, 2, 4, 7, 12, 20, 33… diye büyür; düğüm sayısı üstel arttığına göre yükseklik logaritmik kalmak zorundadır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "En kısa şarkıyı öne al",
      "body": "Sırada hep en kısa şarkı çalsın istiyorsan her düğümün süresini çocuklarının süresinden kısa ya da onlara eşit tut. Bu kuralı izleyen ikili yığında en kısa süreyi kökte bulursun.",
      "formula": "çocuklar: 2i + 1, 2i + 2 · ebeveyn: ⌊(i − 1) ÷ 2⌋<br>Floyd: karşılaştırma ≤ 2(n − s) &lt; 2n<br>n ardışık ekleme, en kötü durum: ⌊log₂ 1⌋ + ⌊log₂ 2⌋ + … + ⌊log₂ n⌋",
      "formulaNote": "s, n'nin ikilik yazımındaki 1'lerin sayısıdır. n = 1000 = 1111101000₂ için s = 6, sınır 2 × 994 = 1988; ardışık eklemenin en kötü durumu 7987 karşılaştırmadır.",
      "more": "İkili yığını bir dizide kur",
      "further": [
        "İkili yığın (heap) arama ağacının daha gevşek bir akrabasıdır: en küçük öğenin kökte olduğu türde bir ebeveynin değeri, çocuklarının değerini aşamaz. Kardeşler arasında sıra yoktur, ama en küçük eleman hep köktedir. Ağaç soldan sağa boşluksuz dolduğu için işaretçi gerekmez; düz bir dizide durur ve çocukların yeri hesapla bulunur. Eklenen eleman dizinin sonuna konur ve ebeveyninden küçük olduğu sürece yukarı çıkar: düzey başına 1, toplamda en çok ⌊log₂ n⌋ karşılaştırma. En küçüğü çıkarınca son eleman köke taşınır ve küçük çocuğuyla yer değiştirerek iner: düzey başına en çok 2 karşılaştırma. Bir diziyi toptan heap'e çevirmenin yolu ise Floyd yöntemidir: son ebeveynden köke doğru her düğümü aşağı indir. Düğümlerin yarısı yapraktır ve hiç inmez, dörtte biri en çok bir düzey, sekizde biri en çok iki düzey iner. İnilen düzeylerin toplamı n ÷ 4 + 2n ÷ 8 + 3n ÷ 16 + … serisiyle sınırlıdır ve bu seri n'ye yakınsar; düzey başına 2 karşılaştırmayla kurulum 2n'nin altında kalır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce hangi işin sayıldığını belirle. Bir kaydı taşımak, bir oku izlemek ve bir adres yazmak ayrı işlemler. Aşağıdaki deneylerde sayacın neden değiştiğini her seferinde tek bir ayarı değiştirerek açıkla.",
    "experiments": [
      {
        "title": "Son düğümü sil",
        "predict": "Son şarkının adresi elindeyse onu silmek için önceki şarkıyı arar mısın? Tek yönlü ve çift yönlü listeler için tahminini karşılaştır.",
        "do": "İlk sekmeyi sıfırla. Araya ekleme ve silme bölümünde Son eleman’ı seçip sil. Listeyi çift yönlü yap ve aynı işlemi başlangıçtaki on kayıtla tekrarla.",
        "observe": "Dizide iki kez de kaydırma yok. Tek yönlü listede 8 bağlantı izledin. Çift yönlü listede sayaç 0 gösteriyor.",
        "explain": "Yeni son düğüm dokuzuncu şarkı. Tek yönlü listede bu düğüme ilk şarkıdan sekiz ok izleyerek ulaşırsın. Çift yönlü listede son düğüm öncekinin adresini saklar. Sayaç yalnız arama sırasında izlenen okları sayıyor.",
        "id": "deney-ayni-islem-iki-fatura-dizi-kaydirir-liste-yurur"
      },
      {
        "title": "Kuyruğun başına dön",
        "predict": "Sekiz yuvalı bir kuyruğa altı kayıt ekle, dördünü çıkar, sonra beş kayıt daha ekle. Son üç kayıt hangi yuvalara sığar?",
        "do": "İkinci sekmede Sarma gösterisi’ni seç. Baş ve son indisleriyle taşınan kayıt sayısını oku. Sonra iki kez arkaya eklemeyi dene.",
        "observe": "9, 10 ve 11 numaralı kayıtlar 0, 1 ve 2 numaralı yuvalara yazıldı. Hiçbir kayıt kaymadı. 12 de sığdı, 13 sığmadı.",
        "explain": "Baş dört yuva ilerleyince ilk dört yuva boşaldı. Sona gelince yazma sırası yeniden sıfırdan başladı. Bu halka düzeninde bir öğe çıkarıldığında başı ilerletmek yeterli.",
        "id": "deney-sekiz-hucrede-on-bir-ekleme-kuyruk-basa-dolanir"
      },
      {
        "title": "Dolu bir tabloda boş yuva ara",
        "predict": "64 yuvada 48 anahtar varken tabloda olmayan bir anahtarı arıyorsun. On anahtar daha eklersen doğrusal yoklamada kaç yuvaya bakman gerekir?",
        "do": "Hash tablosu sekmesini sıfırla. Doğrusal yoklamada bulunmayan anahtarın ortalamasını oku. Anahtar sayısını 58’e çıkar, sonra 48’e döndür ve tabloyu ikiye katla.",
        "observe": "Denemelerin ortalaması 6,271 yuvadan 16,871’e çıktı. 48 anahtarı 128 yuvaya dağıtınca 1,763’e indi.",
        "explain": "Doğrusal yoklamada boş yuvaya gelince aramayı bitiriyorsun. Yan yana çok sayıda dolu yuva varsa boş yere ulaşmak uzun sürüyor.",
        "id": "deney-tablo-dolarken-zincir-uzar-kume-patlar"
      },
      {
        "title": "Sıralı anahtarları ekle",
        "predict": "On beş anahtarı küçükten büyüğe eklemek iki ağacın yüksekliğini nasıl değiştirir?",
        "do": "Arama ağaçları sekmesini sıfırla. Ekleme sırasını küçükten büyüğe çevir. Sonra başlangıç anahtarı sayısını 31’e çıkar. İki ağacın da en uzun dalındaki kenarları say.",
        "observe": "Sıralı 15 anahtarla sıradan arama ağacının yüksekliği 14, AVL ağacınınki 3. 31 anahtarda yükseklikler 30 ve 4.",
        "explain": "Yeni anahtar öncekilerin hepsinden büyük. Sıradan ağaçta her ekleme sağdaki dalı bir kenar uzatıyor. AVL ağacı dalları döndürerek dengeyi koruyor.",
        "id": "deney-girdi-sirasi-agaci-zincire-cevirir-heap-i-yorar"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir hatanın adını taşıyan site",
      "body": "Her fonksiyon çağrısı dönüş adresini çağrı yığınına koyar. Bir fonksiyon kendini durmadan çağırırsa yığın için ayrılan bellek dolar ve program 'stack overflow' (yığın taşması) hatasıyla çöker. 2008'de Jeff Atwood ve Joel Spolsky'nin programcılar için kurduğu soru-cevap sitesi adını bu hatadan aldı: Stack Overflow. Bir veri yapısının en ünlü kazası, böylece yazılım dünyasının en çok başvurulan adreslerinden birinin tabelası oldu."
    },
    {
      "title": "Kredi kartındaki son rakam Luhn'un imzasıdır",
      "body": "Hash tablosunu Ocak 1953'te bir IBM iç yazışmasında tarif eden Hans Peter Luhn, 1954'te bir de sağlama formülü için patent başvurusu yaptı. Luhn algoritması kart numarasının rakamlarını sağdan başlayarak birer atlayıp ikiyle çarpar (sonuç iki basamaklıysa rakamlarını toplar) ve hepsini toplar; toplam 10'a tam bölünmelidir. Bugün banka kartlarının numarası, yanlış yazılmış tek bir rakamı daha bankaya sorulmadan yakalayan bu küçük hesabın denetim rakamıyla biter."
    },
    {
      "title": "Çekirdeğin içindeki kırmızı-siyah ağaç",
      "body": "Linux çekirdeğinin 2007'de (sürüm 2.6.23) gelen Tamamen Adil Zamanlayıcısı (CFS), çalışmayı bekleyen her işlemi şimdiye kadar aldığı (önceliğine göre ağırlıklandırılmış) işlemci süresine göre bir kırmızı-siyah ağaca yerleştirir. Sıradaki işlem her zaman ağacın en solundaki düğümdür; ekleme ve çıkarma binlerce işlemde bile log n adımda biter. 2023'te CFS'in yerini alan EEVDF zamanlayıcısı da işleri aynı tür ağaçta tutar; Android telefonlar Linux çekirdeği kullandığından, uygulamalar arasında geçerken cebinde bu ağaç çalışır."
    }
  ],
  "worked": {
    "title": "D’nin ardına B’yi ekle",
    "prompt": "Sıra A, C, D, E olsun. B’yi D ile E arasına ekle. Dizinin sonunda bir boş yuva var. Tek yönlü listede yalnız A’nın adresi elinde. Hangi işleri yaparsın?",
    "steps": [
      "Diziyi sondan oku. E’yi boş yuvaya kaydır ve eski yerine B’yi yaz. Yalnız E’yi taşıdın.",
      "Listede A’dan C’ye, oradan D’ye git. Önceki düğümü bulmak için iki bağlantı izledin.",
      "D’nin oku şu an E’yi gösteriyor. Bu adresi önce B’ye kopyala. Artık B’den E’ye gidebilirsin.",
      "D’nin okunu B’ye çevir. Baştan okuyarak denetle. A → C → D → B → E."
    ],
    "result": "Dizide bir kayıt kaydırdın. Listede iki bağlantı izledin ve iki bağlantı yazdın. D’nin adresini baştan bilseydin ilk iki oku izlemene gerek kalmazdı."
  },
  "misconceptions": [
    {
      "myth": "Bağlı listede ekleme her zaman O(1)'dir.",
      "truth": "Sabit olan işaretçi yazımıdır, konuma varmak değil. Sayfada on elemanlı tek yönlü listenin ortasına (i = 5) eklerken liste 2 işaretçi yazar ama önce 4 işaretçi izler; yol i ile büyür. Ekleme ancak düğüm zaten elindeyse ya da uçlardaysan O(1)'dir. Tek yönlü listede son elemanı silmek ise kuyruk işaretçisine rağmen n − 2 adım ister."
    },
    {
      "myth": "Hash tablosunda arama her zaman tek adımdır.",
      "truth": "O(1) bir ortalamadır ve iki şey ister: anahtarları düzgün dağıtan bir fonksiyon ve makul bir yük faktörü. Sayfada «Kötü: rakamların toplamı mod m» seçildiğinde doğrusal yoklamada olmayan bir anahtar ortalama 34,452 yuvaya bakar; iyi fonksiyonla aynı tabloda kuram 6,134'tür. İyi fonksiyonda bile α 0,750'den 0,906'ya çıkınca bu sayı 6,134'ten 16,566'ya fırlar."
    },
    {
      "myth": "Bir heap'i elemanları tek tek ekleyerek kurmak her zaman n log n sürer.",
      "truth": "n log n en kötü durumdur ve azalan girdide yaşanır: bin elemanda 7987 karşılaştırma. Rastgele girdide yeni eleman çoğu zaman birkaç düzeyden fazla çıkmaz; sayfa aynı bin eleman için 2309 karşılaştırma sayar ve n = 2000'de eleman başına sayı neredeyse aynı kalır (2,313). Girdi ne olursa olsun doğrusal kalan yöntem Floyd'unkidir."
    },
    {
      "myth": "İkili arama ağacında arama hep log n sürer.",
      "truth": "Yalnızca ağaç dengeliyse. Sayfada 15 anahtarı «Küçükten büyüğe (sıralı)» eklediğinde BST'nin yüksekliği 14 olur ve ortalama arama 8,000 karşılaştırmaya çıkar: bu bir bağlı listedir. Aynı girdide AVL yüksekliği 3'te tutar. Güvence ağacın adından değil, dengeleme kuralından gelir."
    }
  ],
  "glossary": [
    {
      "term": "Soyut veri tipi",
      "definition": "Verinin nasıl saklandığını değil, hangi işlemlerin yapılabileceğini tanımlayan sözleşme; yığın, kuyruk ve deque böyle tanımlanır."
    },
    {
      "term": "Büyük-O, O(n)",
      "definition": "Bir işlemin maliyetinin eleman sayısı n büyüdükçe en fazla nasıl büyüdüğünü söyleyen gösterim; O(1) sabit kalır, O(log n) çok yavaş, O(n) doğrusal büyür."
    },
    {
      "term": "Amortize maliyet",
      "definition": "Nadir ve pahalı bir işlemin (örneğin dizinin büyütülmesi) bedelini uzun bir işlem dizisine yayınca işlem başına düşen maliyet."
    },
    {
      "term": "Halka tampon",
      "definition": "Baş ve son indisleri dizinin ucundan başa dolanan sabit kapasiteli dizi; iki uçtan ekleme ve çıkarmayı eleman taşımadan yapar."
    },
    {
      "term": "Yük faktörü (α)",
      "definition": "Hash tablosundaki anahtar sayısının yuva sayısına oranı, α = n ÷ m; zincirlemede bir zincirin beklenen uzunluğudur."
    },
    {
      "term": "Doğrusal yoklama",
      "definition": "Çakışan anahtarı sağdaki ilk boş yuvaya yerleştiren açık adresleme yöntemi; bitişik dolu yuvalar küme oluşturur ve n < m ister."
    },
    {
      "term": "Yükseklik",
      "definition": "Ağaçta kökten en uzak yaprağa giden yoldaki kenar sayısı (tek düğümde 0); bir aramanın en çok yükseklik + 1 karşılaştırma yapacağını söyler."
    },
    {
      "term": "Tam ikili ağaç",
      "definition": "Son düzeyi dışında her düzeyi dolu, son düzeyi soldan sağa doldurulmuş ağaç; heap'in dizide boşluksuz saklanmasını sağlar."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede 'ekleme O(n)' demek yeter; lisansta, genellikle <strong>Veri Yapıları</strong> ve <strong>Algoritma Analizi</strong> derslerinde, bu cümlenin üç ayrı anlamı olduğunu öğrenirsin: en kötü durum, ortalama durum ve <strong>amortize</strong> durum. Dinamik dizi dolunca iki katına çıkarılır; o tek işlem O(n)'dir, ama n ekleme boyunca yapılan kopyalamaların toplamı 1 + 2 + 4 + … < 2n kalır ve işlem başına O(1) düşer. Hash tablosunda 'ortalama' sözcüğü bir olasılık varsayımı taşır; evrensel hash aileleri bu varsayımı kötü niyetli girdiye karşı bile güvenceye alır. Bir de bu sayfanın saymadığı şey vardır: bellek hiyerarşisi. Dizi önbellek satırlarını sırayla doldurur, bağlı liste her düğümde belleğe ayrı bir yolculuk yapar; bu yüzden küçük ve orta boyutlarda 'O(n) kaydırma' ölçümlerde sık sık 'O(1) işaretçi takibi'ni geçer. Doğrusal yoklamanın gerçek tablolarda hâlâ kullanılmasının bir nedeni de budur: yokladığı yuvalar bellekte yan yanadır.",
      "İleri derslerde ağaçlar diskle buluşur: veritabanı indeksleri, her düğümü bir disk bloğu kadar geniş olan <strong>B-ağaçları</strong>dır ve milyarlarca kaydı üç dört okumayla bulur. Fibonacci heap bazı işlemleri amortize O(1)'e indirir, kalıcı (persistent) veri yapıları eski sürümleri silmeden yeni sürüm üretir ve fonksiyonel dillerin temelidir. Çizgeler için komşuluk listesi ile matris seçimi, algoritmanın O(V+E) mi O(V²) mi olacağını belirler. Sonunda her veri yapısı aynı sorunun bir cevabıdır: hangi işlemleri ucuz tutmak istiyorsun ve bunun için neyden vazgeçmeye razısın?"
    ],
    "topics": [
      "Amortize analiz",
      "Bellek hiyerarşisi ve önbellek yerelliği",
      "AVL, kırmızı-siyah ve B-ağaçları",
      "Evrensel hashing ve açık adresleme",
      "Fibonacci heap",
      "Kalıcı veri yapıları",
      "Çizge gösterimleri"
    ]
  },
  "quiz": [
    {
      "question": "Dizide A, C, D, E, F ve bir boş yuva var. B’yi C’nin arkasına eklemek için ilk hangi kaydı kaydırmalısın?",
      "options": [
        "D’yi",
        "F’yi",
        "C’yi"
      ],
      "answer": 1,
      "explanation": "F’yi boş yuvaya taşıyınca E’nin gideceği yer açılır. E’nin ardından D’yi taşırsın."
    },
    {
      "question": "Tek yönlü listede C’nin adresi elinde. C’den sonra D geliyor. B’yi araya eklerken D’nin adresini saklamadan önce C’yi B’ye bağlarsan neyi kaybedebilirsin?",
      "options": [
        "D ve devamına giden yolu",
        "İlk düğüme ait adresi",
        "B’nin adresini"
      ],
      "answer": 0,
      "explanation": "C’nin eski oku D’ye giden tek yol olabilir. B’nin okunu önce D’ye bağlarsan zinciri korursun."
    },
    {
      "question": "Yazıcı işleri geliş sırasıyla basacak. Üçüncü iş geldiğinde ilk iş hâlâ bekliyorsa sıradaki işi nasıl seçersin?",
      "options": [
        "Yığının tepesinden en yeni işi alırım",
        "Dosya adını arama ağacında ararım",
        "Kuyruğun önünden en eski işi alırım"
      ],
      "answer": 2,
      "explanation": "Kuyruğa arkadan eklenir ve önden çıkarılır. Böylece ilk gelen iş önce basılır."
    }
  ],
  "next": [
    {
      "href": "algoritmalar.html",
      "title": "Algoritmalar: Adımları Say",
      "why": "Kuyruk BFS'i, yığın DFS'i yönetir; çizgeler sekmesinde BFS, DFS ve Dijkstra'yı çalıştır, sıralama ve aramada karşılaştırmaları kuramla yan yana say."
    },
    {
      "href": "veritabanlari.html",
      "title": "Veritabanları: İlişkisel Model, Sorgular ve İndeksler",
      "why": "Diskteki indeksler ikili ağaç değil, düğüm başına çok anahtar tutan B+ağacıdır; ikinci sekmede kendin kur ve aramanın kaç düğüm okuduğunu say."
    },
    {
      "href": "algoritma-karmasikligi.html",
      "title": "Algoritma Karmaşıklığı ve Ölçeklenme: Sınıflar, NP ve Yaklaşık Çözümler",
      "why": "O, Ω ve Θ'nın farkı: Büyüme sınıfları sekmesinde tanık sabitleriyle bir maliyetin sınıfını sına, sınıfları aynı grafikte yarıştırıp daha hızlı bir makinenin neden çok daha büyük n kazandırmadığını gör."
    },
    {
      "href": "isaretciler-ve-bellek-yonetimi.html",
      "title": "İşaretçiler ve Bellek Yönetimi",
      "why": "Bağlı listedeki 'sonraki' adresinin ve çağrı yığınının bellekte gerçekten neye karşılık geldiğini keşfet."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · 6.006 Introduction to Algorithms (2020)",
      "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
      "note": "Diziler, bağlı listeler, hash tabloları, ikili arama ağaçları ve heap'ler için ders videoları ve notlar (İngilizce, açık ders)."
    },
    {
      "title": "Python belgeleri · Veri Yapıları (tutorial 5)",
      "url": "https://docs.python.org/3/tutorial/datastructures.html",
      "note": "Liste, yığın ve kuyruk olarak liste kullanımı, sözlükler (hash tablosu) ve kümeler; her kavramı birkaç satır kodla deneyebilirsin."
    },
    {
      "title": "Python belgeleri · heapq modülü",
      "url": "https://docs.python.org/3/library/heapq.html",
      "note": "Sayfadaki min-heap'in aynısı: dizi gösterimi, 2i+1 / 2i+2 kuralı ve heapsort örneği."
    },
    {
      "title": "Wikipedia · Hash table",
      "url": "https://en.wikipedia.org/wiki/Hash_table",
      "note": "Luhn'un 1953 yazışması, yük faktörü, zincirleme ve açık adresleme; tarihçe ve karmaşıklık tablosu (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki şarkının arasına bir şarkı daha eklemek için kaç kaydı taşırsın?",
    "intro": "Çalma sıran A, C, D. Şimdi A’dan sonra B’yi duymak istiyorsun. C ile D’yi yerinden oynatmadan bunu yapmanın bir yolu var.",
    "lens": "Üstteki kutuların yerini, alttaki okların ucunu izle. B’yi önce araya, sonra en sona ekle. Hangi harflerin yeri değişti?",
    "practice": "Bir çalma listesini iki biçimde düzenle",
    "takeaway": "A’dan sonra B’yi çalmak için dizide C ve D’yi birer yuva kaydırdın. Bağlı listede B’yi önce C’ye bağlayıp A’nın okunu B’ye çevirdin. İş yükünü karşılaştırırken ekleme yerini nasıl bulduğunu da hesaba kat."
  },
  "moments": {
    "A ile C arasına": {
      "at": 720,
      "question": "A’nın oku hâlâ C’yi gösterirken B’nin oku nereye ulaştı? Bu sırayı izlemek neyi koruyor?",
      "description": "Dizide C ile D sağa kaydı. Listede A ve B şu anda C’yi gösteriyor. A’nın okunu B’ye çevirince C’ye B üzerinden ulaşabileceksin."
    },
    "D’den sonra": {
      "at": 900,
      "question": "B sona gelince dizide kim yer değiştirdi? Listede hangi eski düğümün oku B’ye gidiyor?",
      "description": "B, dizinin boş yuvasına yazıldı. A, C ve D yerinde duruyor. Altta D’den çıkan yeni ok B’ye ulaştı. B’nin ardılı yok."
    }
  }
};
