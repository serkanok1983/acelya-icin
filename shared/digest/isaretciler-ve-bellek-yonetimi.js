window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isaretciler-ve-bellek-yonetimi"] = {
  "slug": "isaretciler-ve-bellek-yonetimi",
  "predict": "İşaretçi başlangıçtan iki öğe ilerleyince iki dizide de 30 okuyacak. Peki okun gösterdiği adresler kaç bayt farklı olacak?",
  "transfer": {
    "prompt": "İlk adresi 200 olan bir dizide beş ölçüm var. Her biri dört bayt tutuyor. Bir arkadaşın son ölçümü 220’de arıyor. Ona son ölçümün adresini ve 220’nin döngüdeki işlevini nasıl anlatırsın?",
    "answer": "İndisler 0’dan 4’e uzanır. Son ölçüm 200 + 4 × 4 = 216 adresinde başlar ve 219’da biter. 220 sınırdır. İşaretçi oraya ulaştığında döngü okumayı bırakır. Beş değer için altıncı bir okuma yapılmaz."
  },
  "title": "İşaretçiler ve Bellek: Adresi Elinde Tutmak",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Aynı ölçümleri iki farklı boyda sakla. Bir işaretçiyle üçüncü değeri bul, son öğeyle dizinin bittiği sınırı ayır ve belleğin ne zaman bırakılabileceğini araştır.",
  "hook": "108 adresinde hangi ölçüm var? Bir sensör sırayla 10, 20 ve 30 değerlerini kaydetti. İlk ölçüm 100 adresinde başlıyor. Her ölçüme iki bayt ayıran cihazla dört bayt ayıran cihaz aynı adreslerde aynı ölçümü mü saklar?",
  "bigIdea": "Bir <strong>işaretçi</strong> bir nesnenin adresini tutabilir. C’de işaretçiye bir eklediğinde aynı dizide bir öğe ilerlersin. İki baytlık ölçümde başlangıç adresleri 100 ve 102, dört baytlık ölçümde ise 100 ve 104 olur. Adımın kaç bayt süreceği öğenin türüne bağlıdır.",
  "story": [
    "1945'te John von Neumann, EDVAC raporunda belleği numaralı hücrelerden oluşan tek bir sıra olarak tarif etti: her hücrenin bir numarası, yani bir <strong>adresi</strong> vardı. Makine dilinde adreslerle oynamak ilk günden beri mümkündü; ama bir değişkenin içine başka bir değişkenin adresini koymak, yüksek düzeyli dillere sonradan girdi. Kiev'de Kateryna Yuşçenko 1955'te tasarladığı Adres programlama dilinde dolaylı adreslemeyi kullanmıştı; bu çalışma Sovyetler Birliği dışında uzun süre bilinmedi. Buluş çoğunlukla, 1964'te IBM'de PL/I diline 'pointer' adını verdiği değişken türünü ekleyen Harold Lawson'a atfedilir; liste ve ağaç gibi birbirine bağlı yapılar artık dilin içinde kurulabiliyordu. IEEE, Lawson'a 2000 yılında bu katkısı için Computer Pioneer ödülünü verdi. Aynı yıllarda Tony Hoare, ALGOL W dilinde 'hiçbir yeri göstermeyen' özel değeri, <strong>null</strong>'ı tanıttı (1965). Kırk dört yıl sonra, 2009'da bir konferansta bunu 'milyar dolarlık hatam' diye andı.",
    "İşaretçiyi gündelik araca çeviren dil C oldu. Ken Thompson'ın 1969'daki B dilinden yola çıkan Dennis Ritchie, 1972 dolaylarında Bell Laboratuvarları'nda C'yi tasarladı; 1973'te Unix çekirdeğinin büyük bölümü C ile yeniden yazıldı. C'nin tavrı açıktı: makineye yakın kal, programcıya adreslerle aritmetik yapma hakkı ver, çalışma anında onun arkasından denetleme yapma. Bu özgürlüğün iki yüzü vardı. Bir yüzünde, fonksiyon çağrılarının bir <strong>yığın</strong> üzerinde kendiliğinden yer bulması (Edsger Dijkstra 1960'ta özyinelemeli çağrıların yığınla nasıl yürütüleceğini ALGOL 60 için yazmıştı); öbür yüzünde, programcının <code>malloc</code> ile aldığı her bellek parçasını <code>free</code> ile kendisinin geri vermesi gerekliliği. Kernighan ve Ritchie'nin 1978 tarihli kitabı, böyle bir ayırıcının nasıl yazılacağını sekizinci bölümde bizzat gösterir: boş parçaların bağlı listesi, her parçanın başında bir boyut etiketi.",
    "Cevaplar da sırayla geldi: John McCarthy'nin 1950'lerin sonunda Lisp için tasarladığı çöp toplayıcı, Bjarne Stroustrup'un C++'ta kaynağı nesnenin ömrüne bağlayan RAII fikri, 2011'de C++11 ile standarda giren <code>unique_ptr</code> ve <code>shared_ptr</code>, 2015'te 1.0 sürümüne ulaşan ve sahipliği derleme anında denetleyen Rust. Aralık 2022'de yayımlanan Linux 6.1 çekirdeği, otuz yılı aşan tarihinde ilk kez C ve assembly'nin yanına ikinci bir dili, Rust'ı kabul etti."
  ],
  "core": [
    {
      "heading": "Adresi ve ölçümü ayrı oku",
      "body": "Okun ucunu 100’e koy. Bu sayı ilk ölçümün başladığı yeri gösteriyor. O yerdeki değer ise 10. İlk öğeyi gösteren işaretçiye <code>p</code> dersek <code>*p</code> yazarak 10’u okuruz. Başlangıç adresini değiştirmeden ölçümün değerini güncelleyebiliriz.",
      "formula": "p = &amp;x  ⇒  *p ≡ x",
      "formulaNote": "& adres alır, * adrese gider. Sayfada pp = 0x1030, *pp = 0x1010, **pp = 10. '*p = değer yaz' düğmesi de aynı yoldan gider: p'nin gösterdiği adresteki baytları değiştirir.",
      "more": "İki sayı: değer ve adres",
      "further": [
        "Her değişken bellekte bir yerde durur; o yerin numarası adresidir. Birinci sekmedeki 'Değişkenler' tablosuna bak: <code>int a[4]</code> 0x1010 adresinde başlar ve içinde 10, 20, 30, 40 durur. Adres ile değer birbirinden bağımsız iki sayıdır. <code>&amp;x</code> bir değişkenin adresini verir; <code>*p</code> ise bir adresi alıp 'oraya git, içindekini getir' der. Buna <strong>çözümleme</strong> (dereference) denir. İşaretçi de bellekte yer kaplayan sıradan bir değişkendir: sayfada <code>q</code> 0x1030'da durur ve sekiz baytında 0x1010 yazar; <code>pp</code> ise 0x1038'de durur ve q'nun adresini tutar. <code>**pp</code> iki kez yol alıp 10'a varır. '(*pp)++ : q'yu bir int ilerlet' düğmesine basınca değişen pp değil, 0x1030'daki sekiz bayttır: q 0x1014 olur, **pp 20'ye döner. Bağlı listeler ve ağaçlar bu zincirle kurulur. Model, yaygın 64 bitlik sistemlerin boyutlarını kullanır: int 4, işaretçi 8 bayt. C standardı bu sayıları sabitlemez; kendi sisteminde <code>sizeof</code> ile sorarsın."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Üçüncü öğeye iki adımda var",
      "body": "İlk ölçümün dizideki numarası, yani <strong>indisi</strong> 0. İkincinin indisi 1, üçüncünün 2. Üçüncü ölçümü okumak için <code>a[2]</code> ya da p başı gösteriyorsa <code>*(p + 2)</code> yazabilirsin. İkisinde de ilk iki ölçümü geçersin.",
      "formula": "p + k  →  adres(p) + k · sizeof(T)   ·   p − r = adres farkı ÷ sizeof(T)",
      "formulaNote": "T = int, taban a (0x1010), k = 3, j = 1: p = 0x101C, r = 0x1014. Sayfa 'Ölçülen p − r' için 8 bayt ÷ 4 = 2 eleman, kuram için 3 − (1) = 2 eleman yazar: fark bayt değil eleman sayar.",
      "more": "İşaretçi aritmetiği: adım boyu türden gelir",
      "further": [
        "Bir işaretçiye 1 eklemek, gösterdiği türün boyu kadar ilerletir. Sayfa bunu ölçtürür: 'Ölçülen adres' p'yi k kez tek tek ilerleterek bulunur, yanındaki kutu taban + k × sizeof(T) çarpımını yazar, 'Fark' 0 bayt kalır. Taban a ve k = 1 iken int işaretçisi 0x1014'e, char işaretçisi 0x1011'e, double işaretçisi 0x1018'e gider. Dizilerin bütün sırrı budur: <code>a[k]</code>, tanım gereği <code>*(a + k)</code> demektir; toplama değişmeli olduğundan <code>k[a]</code> da aynı adrese varır. Bir öğenin adresini bulmak için ondan önceki bütün öğeleri okuman gerekmez. Kuralın sınırı bellidir: işaretçiyi dizinin son elemanının <em>bir ötesine</em> kadar ilerletebilirsin, ama o adresi çözümlemek ya da daha öteye geçmek tanımsız davranıştır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Dizinin nerede bittiğini işaretle",
      "body": "Dört ölçümün varsa sonuncusu <code>a[3]</code> olur. <code>p + 4</code> ise son öğenin hemen ötesini gösterir. Bir döngü bu işaretçiye geldiğinde durabilir. Burada okuyabileceğin beşinci bir ölçüm yok. İşlevin yerel dizisi ömrünü tamamladığında ilk ölçüm de artık okunamaz.",
      "formula": "4 ölçüm × 4 bayt = 16 bayt",
      "formulaNote": "Bu hesap yalnızca dizideki ölçümleri kapsar. İşlevin yığın çerçevesi başka veriler de taşıyabilir.",
      "more": "Yığın: otomatik, hızlı ve geçici",
      "further": [
        "Bir işlev çağrıldığında yığına bir <strong>çerçeve</strong> (stack frame) konur: yerel değişkenler, saklanan yazmaçlar ve işin bitince nereye dönüleceğini söyleyen <strong>dönüş adresi</strong>. İşlev dönünce çerçeve tek hamlede bırakılır; <code>free</code> yok, unutma yok. Yaygın işlemcilerde yığın yüksek adresten düşük adrese doğru büyür. Bu, yaygın bir uygulama biçimidir. İşlevde tanımlanmış otomatik bir dizinin ömrü bittiğinde onun adresini saklamak ömrünü uzatmaz. Sonuçları çağıran işlevin sağladığı bir diziye yazabilir ya da ömrünü ayrıca yöneteceğin bir alan ayırabilirsin."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yeni ölçümlere yer aç",
      "body": "Sensörün kaç değer göndereceğini baştan bilmiyorsan program çalışırken yeni bir alan ayırabilirsin. C’de <code>malloc</code> başarılı olduğunda bitişik bir alan sağlar. Başarısız olduğunda NULL döndürür. Ayrı yerlerdeki küçük boşlukların toplamı yetse bile tek parça bulamayabilirsin.",
      "formula": "blok = yuvarla(n + 8, A)   ·   dış parçalanma = 1 − en büyük boş ÷ toplam boş",
      "formulaNote": "A hizalama, 8 başlık baytıdır. Boş alan tek parçaysa oran %0,0 olur; hiç boş alan yoksa sayfa 'tanımsız: boş alan yok' yazar. Bu ölçüt ve sayılar küçük modele aittir; gerçek ayırıcılar boyut sınıfları kullanır.",
      "more": "Öbek: ayırıcının defteri",
      "further": [
        "Boyutunu önceden bilmediğin ya da işlevden uzun yaşaması gereken veri <strong>öbekten</strong> (heap) alınır: <code>malloc(n)</code> en az n kullanılabilir baytın adresini verir (yer yoksa NULL), <code>free(p)</code> onu geri alır. Ayırıcı her parçanın yanında kendi kaydını da tutar. İkinci sekmedeki model bunu sayar: her blok 8 baytlık başlık ile yük alanından oluşur ve boyu hizalamanın katına yuvarlanır. 8 baytlık hizalamada malloc(100) 112 baytlık blok tüketir; istenmeyen 4 bayt <strong>iç parçalanmadır</strong>. Gerçek ayırıcılar da benzer bir pay öder: 64 bitlik Linux'taki glibc'de 16 baytlık bir istek, boyut etiketi ve hizalama yüzünden 32 baytlık bir parça tüketir. <strong>Dış parçalanma</strong> ise boş alanın bölünmüşlüğüdür: toplam boş bayt yeter, ama hiçbir boş blok tek başına yetmez. Ayırıcı dolu blokları kaydıramaz, çünkü adresleri programın elindedir; elinden gelen, serbest kalan komşuları birleştirmektir. Hangi boş bloğun seçileceği de bir politikadır ve sezgi burada yanıltır: sayfanın varsayılan iş yükünde (tohum 5, 200 işlem) 'ilk uyan' 106 isteğin 9'unu, 'en iyi uyan' 13'ünü geri çevirir. Hizalamayı 16 bayt yapınca sıra döner: 11'e karşı 10. Sıralama iş yüküne ve ayara bağlıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Son okumayı kimin yapacağını belirle",
      "body": "Aynı ölçümlere hem grafik hem tablo üzerinden eriştiğini düşün. Tablo kapanınca grafik hâlâ o ölçümleri okuyacaksa belleği geri vermek için erken. Programın hangi bölümünün <code>free</code> çağıracağını seç. Son kullanımın ardından ayrılan yeri yalnızca bir kez geri ver.",
      "formula": "sayımın sızdırdığı = erişilemeyen döngüler + onlardan ulaşılan nesneler",
      "formulaNote": "Varsayılan çizgede 'kök → D' kalkınca D ⇄ E döngüsü ve E'nin gösterdiği F sızar: sayfa benzetimden de kuramdan da '3 (D, E, F)' bulur, fark 0. İşaretle-süpür aynı üçünü geri verir: 6 − 3 = 3.",
      "more": "Ömür hataları ve sahiplik",
      "further": [
        "Öbekte üç şey ters gidebilir; üçü de üçüncü sekmede satır satır izlenir. Adresi kaybedersen <code>free</code> çağıracak bir şeyin kalmaz: <strong>sızıntı</strong>. <code>free</code>'den sonra adresi kullanırsan başkasına verilmiş olabilecek belleğe dokunursun: <strong>sarkan işaretçi</strong>. Aynı adresi iki kez geri verirsen ayırıcının listesini bozarsın. Sızıntı israftır; öteki ikisi C'de <strong>tanımsız davranıştır</strong> ve modelin gösterdiği sonuç (42 yerine 7) olasılıklardan yalnızca biridir. Hepsinin kökü tek sorudur: bu belleğin <strong>sahibi</strong> kim? C++'ta <code>unique_ptr</code> tek sahiplidir; <code>shared_ptr</code> bir sayaç tutar, sayaç sıfıra inince belleği bırakır. Fikir eskidir; George Collins 1960'ta liste işleyen programlar için önermişti. Sayımın zaafı döngüdür: birbirini gösteren nesnelerin sayacı sıfıra inmez; <code>weak_ptr</code> sayılmayan bir başvuruyla döngüyü kırar. Java ve JavaScript'teki <strong>izleyen çöp toplayıcı</strong> köklerden yürür ve ulaşamadığı her nesneyi, döngüler dahil, geri verir. CPython ikisini birleştirir: sayar, döngüler için ayrıca bir toplayıcı çalıştırır. Dördüncü sekme iki kuralı aynı çizgede karşılaştırır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk deneyde öğe sayısını bayt sayısına çevir. Ardından aynı alanın nasıl ayrıldığını ve ne zaman bırakılabildiğini incele. Üçüncü deneyde metnin sonunu işaretleyen sıfıra da yer ayır. Son deneyde çizgedeki oklardan hangilerinin belleği kullanımda tuttuğunu bul.",
    "experiments": [
      {
        "title": "Adım, türün boyu kadardır",
        "predict": "Aynı int dizisinde bir işaretçi a[3]’ü, diğeri a[1]’i gösteriyor. Aralarındaki uzaklığı bayt cinsinden ve öğe cinsinden nasıl yazarsın?",
        "do": "İşaretçi aritmetiği sekmesini sıfırla. Taban a, tür int iken k değerini 3, ikinci işaretçinin indisini 1 yap. Ölçülen adresle p − r sonucunu yan yana oku.",
        "observe": "İlk adres 0x1010. İşaretçiler 0x101C ve 0x1014 adreslerini gösterir. Bayt farkı 8, p − r değeri 2 öğe. İlk işaretçinin gösterdiği değer 40.",
        "explain": "İki işaretçi aynı dizide bulunduğunda farkları kaç öğe aralıklı olduklarını verir. Her int bu modelde dört bayt olduğundan iki öğe sekiz bayt eder."
      },
      {
        "title": "Bellek var ama bitişik değil",
        "predict": "Boş alan toplam 536 bayt ama en büyük boş parça 120 bayt. Tek seferde 200 bayt isteyince ne olur? İki boşluğun arasındaki p2 bırakılırsa kararın değişir mi?",
        "do": "'02 · Yığın ve öbek ayırıcı' sekmesinde 'Sekmeyi sıfırla', sonra 'Hazır dizi: delikli düzen'. 'Sayım' kutularını oku. 'İstek boyu n' kaydırıcısını 200 B yap, 'malloc(n)' düğmesine bas ve durum satırını oku. 'Serbest bırakılacak blok' menüsünden p2'yi seçip 'free(p)' düğmesine, ardından yeniden 'malloc(n)' düğmesine bas. Son olarak 'Serbest bırakınca komşu boş blokları birleştir' kutusunun işaretini kaldır.",
        "observe": "Delikli düzen: başlıklar 9 × 8 = 72 B, kullanılan 416 B, boş 536 B, toplam 1024 B, korunum 0 B, en büyük boş 120 B, dış parçalanma %77,6, iç parçalanma 16 B. malloc(200) NULL döner: bitişik 208 bayt gerekir; boş blokların başlıklarıyla toplamı 576 bayt, en büyüğü 128 bayttır. Başarısız malloc 1 / 9. free(p2) iki komşuyla birleşir, en büyük boş 328 B olur; ikinci malloc(200) 0x2008 adresini alır (1 / 10). Birleştirme kapanınca aynı dizi baştan yürür: 2 / 10.",
        "explain": "Her malloc(100), yuvarla(100 + 8, 8) = 112 baytlık blok tüketir; sekiz blok 896 bayt eder, sona 128 baytlık tek boş blok kalır. Dört delik 112'şer bayttır ve aralarında dolu bloklar durur: 576 bayt boştur, ama 208 baytlık bitişik yer yoktur. p2 gidince p1, p2 ve p3'ün yeri tek blokta birleşir: 3 × 112 = 336 bayt. Birleştirme kapalıyken aynı üç blok yan yana ama ayrı durur ve ikinci istek de geri çevrilir. Sayılar bu küçük modele aittir; gerçek ayırıcılar boyut sınıfları kullanır, işletim sisteminden yeni bellek de isteyebilir."
      },
      {
        "title": "Sekiz baytlık diziye dokuzuncu harf",
        "predict": "Sekiz baytlık bir alana her biri tek bayt tutan dokuz harf geliyor. Sonlandırıcı sıfıra da yer bırakan sürüm kaç harfi saklayabilir?",
        "do": "Bellek hataları sekmesinde Yığın tamponu taşması örneğini seç ve önce Düzeltilmiş sürümü göster kutusunu işaretle. Girdi uzunluğunu 6, 7 ve 9 yap. Her defasında Sonuna kadar düğmesine basıp sekiz kutudaki son sıfırı bul.",
        "observe": "Altı harfte yedinci kutuda, yedi harfte sekizinci kutuda sıfır var. Dokuz harf girsen de düzeltilmiş sürüm ilk yedi harfi ve sonlandırıcıyı saklar. Dizi dışına yazılan bayt sayısı sıfırdır.",
        "explain": "Modelde her harf bir bayt yer kaplıyor. Bir baytı bitişe ayırınca yedi bayt kalıyor. Daha uzun bir metnin tamamı gerekiyorsa kesildiğini fark edip yeterli alan ayırmak gerekir."
      },
      {
        "title": "Döngü, sayacı sıfıra indirmez",
        "predict": "Birbirini gösteren D ve E’den başka hiçbir yerden bu ikiliye ulaşılmıyor. E ayrıca F’yi gösteriyor. Kökten başlayarak okları izlemekle gelen okları saymak aynı sonucu verir mi?",
        "do": "'04 · Otomatik bellek yönetimi' sekmesinde 'Sekmeyi sıfırla'. 'Kök başvuruları' altındaki 'kök → D ×' düğmesine bas; 'Ölçülen ve kuram' kutularını ve 'Nesne nesne karar' tablosunu oku. Sonra 'Kaynak' menüsünden E'yi, 'Hedef' menüsünden D'yi seç, 'Zayıf başvuru olarak ekle' kutusunu işaretle ve 'Başvuru ekle' düğmesine bas. E → D zaten var olduğundan sayfa yeni bir başvuru eklemez, var olanı zayıfa çevirir.",
        "observe": "Kök kalkınca: erişilebilen '3 (A, B, C)', işaretle-süpürün geri verdiği '3 (D, E, F)', kuram '6 − 3 = 3', sayımın geri verdiği '0 (yok)', sayımın sızdırdığı '3 (D, E, F)', kuram '3 (D, E, F)'; iki fark da 0. Tabloda D, E ve F'nin son sayacı 1'dir. E ⇢ D zayıf olunca durum satırı başvurunun 'güçlüden zayıfa çevrildi'ğini yazar: sızan '0 (yok)', sayımın geri verdiği '3 (D, E, F)', sayaç azaltma 2.",
        "explain": "D'nin sayacını E, E'nin sayacını D tutar; F döngünün gösterdiği nesnedir ve E yaşadıkça onun sayacı da 1 kalır. Sayım yalnızca yerel bilgiye bakar; programdan kopmuş bir döngüyü ve ondan ulaşılanları bırakamaz. Kuram kutusu tam bunu sayar. İşaretle-süpürün ölçütü erişilebilirliktir: köklerden yürür, varamadığı her şeyi geri verir. Zayıf başvuru sayılmaz: D'nin sayacı 0'a iner, D bırakılırken E'nin, E bırakılırken F'nin sayacı azalır. Model yalnızca karar kuralını gösterir; duraklama süreleri ve kuşaklı toplama kapsam dışıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Milyar dolarlık hata",
      "body": "Tony Hoare 1965'te ALGOL W'ye null referansı eklerken gerekçesi basitti: gerçeklemesi çok kolaydı. 2009'da Londra'daki bir konferansta bunu 'milyar dolarlık hatam' diye niteledi; kırk yıl boyunca null yüzünden çöken programların, güvenlik açıklarının ve kaybedilen zamanın bedelini kabaca bu kadar tahmin ediyordu. Birinci sekmedeki 'NULL' hazırı p'ye aynı değeri koyar."
    },
    {
      "title": "Bir işaretçi farkı hangi birimdedir?",
      "body": "Bu modelin int dizisinde son öğe ile ilk öğenin adresleri arasında 12 bayt var. İki işaretçiyi C’de birbirinden çıkarınca 3 bulursun. Aradaki üç öğelik yolun her adımı dört bayt tutuyor."
    },
    {
      "title": "Boşlukları birleştirince başlık da kazanırsın",
      "body": "Modelde her bloğun sekiz baytlık bir başlığı var. Komşu üç boş blok birleştiğinde üç başlık yerine bir tane kalır. Aradaki 16 bayt yeniden veri saklamak için kullanılabilir."
    }
  ],
  "worked": {
    "title": "104 iki farklı ölçümü nasıl gösterir?",
    "prompt": "Dört ölçüm 10, 20, 30, 40 sırasıyla kaydedildi. İlk adres 100. 104’te başlayan ölçümü önce iki baytlık, sonra dört baytlık bir dizide bul.",
    "steps": [
      "Başlangıcı çıkar. 104 − 100 = 4 olduğuna göre ilk bayttan dört bayt uzaktasın.",
      "Öğeler ikişer bayt tutuyorsa 4 ÷ 2 = 2 öğe geçtin. İndis 2, yani üçüncü ölçüm olan 30’u okuyorsun.",
      "Öğeler dörder bayt tutuyorsa 4 ÷ 4 = 1 öğe geçtin. İndis 1, yani ikinci ölçüm olan 20’yi okuyorsun."
    ],
    "result": "Aynı başlangıçtan dört bayt uzaklaşmak iki dizide farklı ölçümlere götürdü. Ters yönde hesaplamak için istediğin indisi bir öğenin boyuyla çarpıp başlangıca ekle."
  },
  "misconceptions": [
    {
      "myth": "p++ adresi 1 artırır.",
      "truth": "Gösterilen türün boyu kadar artırır. Birinci sekmede taban a ve k = 1 iken int işaretçisi 0x1010'dan 0x1014'e, double işaretçisi 0x1018'e gider; yalnızca char işaretçisi 0x1011'e varır. 'Ölçülen adres' ile 'Kuram: taban + k × sizeof(T)' kutuları her seçimde aynı sayıyı gösterir. Dizi erişimini mümkün kılan kural budur."
    },
    {
      "myth": "Aynı diziyi iki işaretçi gösteriyorsa birini bırakınca öbürü kullanılabilir.",
      "truth": "İşaretçiler aynı ayrılmış alana erişir. Alanı free ile geri verdiğinde iki işaretçi üzerinden de okuma hakkın biter. Birine NULL atamak öteki değişkeni güncellemez."
    },
    {
      "myth": "Toplam boş bellek isteğimden büyükse malloc başarır.",
      "truth": "malloc bitişik yer ister. İkinci sekmedeki delikli düzende boş blokların toplamı 576 bayttır, ama en büyüğü 128 bayt olduğu için malloc(200) NULL döner. Ayırıcı kullanılan blokları kaydırıp delikleri birleştiremez: C'de o blokların adresleri programın değişkenlerinde durur. malloc'un dönüş değerini denetlemek bu yüzden süs değildir."
    },
    {
      "myth": "Sekiz baytlık bir dizi sekiz harflik C metni için yeterlidir.",
      "truth": "C metni için sonda bir sıfır baytı gerekir. Sekiz tek baytlık harf için en az dokuz bayt ayırmalısın. Bazı karakterler kullanılan kodlamaya göre birden çok bayt tutar."
    }
  ],
  "glossary": [
    {
      "term": "İşaretçi (pointer)",
      "definition": "Başka bir nesnenin bellek adresini tutan değişken; sayfada q, 0x1030'da durur ve içinde 0x1010 yazar."
    },
    {
      "term": "Çözümleme (dereference, *)",
      "definition": "İşaretçideki adrese gidip oradaki nesneye ulaşma; *p okumada değeri getirir, yazmada o adresteki baytları değiştirir."
    },
    {
      "term": "Yığın çerçevesi (stack frame)",
      "definition": "Bir işlev çağrısının yığındaki alanı: yerel değişkenler, saklanan yazmaçlar ve dönüş adresi; işlev dönünce bırakılır."
    },
    {
      "term": "Öbek (heap)",
      "definition": "malloc/new ile elle ayrılıp free/delete ile elle geri verilen, ömrü işlev çağrılarından bağımsız bellek bölgesi."
    },
    {
      "term": "Parçalanma (fragmentation)",
      "definition": "Belleğin kullanılamayan payı: iç parçalanma bir bloğun içinde istenenden fazla ayrılan bayt, dış parçalanma boş alanın bitişik olmayan küçük parçalara bölünmesidir."
    },
    {
      "term": "Sarkan işaretçi (dangling pointer)",
      "definition": "Geri verilmiş ya da ömrü bitmiş bir nesneyi göstermeye devam eden işaretçi; kullanılması tanımsız davranıştır."
    },
    {
      "term": "Tanımsız davranış (undefined behavior)",
      "definition": "C standardının hiçbir sonuç güvencesi vermediği işlem; program çökebilir, yanlış değer üretebilir ya da tesadüfen doğru çalışabilir."
    },
    {
      "term": "Bayt sırası (endianness)",
      "definition": "Çok baytlı bir sayının baytlarının bellekteki dizilişi; little-endian modelde 20 = 0x00000014, artan adreslerde 14 00 00 00 olarak durur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sayfadaki 0x1000 gibi adresler öğretim değeridir; gerçek bir sistemde bir programın gördüğü adresler <strong>sanal</strong> adreslerdir. Bilgisayar Organizasyonu ve İşletim Sistemleri derslerinde, her sürecin kendi adres alanında yaşadığını ve işlemcideki bellek yönetim biriminin (MMU) bu adresleri sayfa tabloları üzerinden fiziksel RAM'e çevirdiğini öğrenirsin; fikir 1960'ların başında Manchester'daki Atlas bilgisayarında hayata geçti. Birinci sekmedeki adres alanı şemasında görülen Text, Data ve BSS bölgeleri, programın diskteki yürütülebilir dosyasının (Linux'ta ELF) bölümlerinden gelir; yığını ve öbeği ise çalışma anında çekirdek ve ayırıcı kurar. Sistem programlama dersi bir işlev çağrısının yığına ve yazmaçlara hangi sırayla ne koyduğunu, yani <em>çağrı kuralını</em> satır satır gösterir. Çözümlü örnekteki bayt hesabı da aynı dersin konusudur: veri gösterimi, hizalama ve bayt sırası, yapıların bellekte nasıl yerleştiğini ve iki makinenin birbirinin verisini nasıl okuyacağını belirler.",
      "İkinci büyük başlık <strong>bellek güvenliği</strong>dir. Çöp toplama algoritmaları (işaretle-süpür, kopyalayan ve kuşaklı toplayıcılar, başvuru sayımı) Lisp'teki ilk fikrin torunlarıdır ve Java'dan JavaScript'e her yerde çalışır; dördüncü sekme bunların yalnızca karar kuralını gösterir. Rust aynı soruya derleyiciyle cevap verir: her değerin tek bir sahibi vardır, ödünç alma kuralları derleme anında denetlenir ve güvenli Rust kodunda sarkan başvuru derlenmez. Valgrind ve AddressSanitizer gibi araçlar ise C programını çalışırken izleyip üçüncü sekmedeki hataların çoğunu, hatanın yapıldığı satırı göstererek yakalar; bedeli programın belirgin biçimde yavaşlamasıdır. Pek çok sistem programlama dersinin klasik ödevi de ikinci sekmenin gerçeğidir: kendi malloc ve free'ni yazmak, yani başlıkları, boş listeyi, bölmeyi ve birleştirmeyi kendi elinle kurmak."
    ],
    "topics": [
      "Sanal bellek, sayfalama ve MMU",
      "Çağrı kuralları ve ABI",
      "Hizalama, önbellek ve veri yerelliği",
      "Çöp toplama algoritmaları",
      "Rust: sahiplik ve ödünç alma",
      "Bellek hata ayıklama: Valgrind, AddressSanitizer",
      "Kendi malloc'unu yazmak"
    ]
  },
  "quiz": [
    {
      "question": "Başlangıç adresi 300 olan dizide her öğe dört bayt. Dördüncü öğe nerede başlar?",
      "options": [
        "304 adresinde",
        "312 adresinde",
        "316 adresinde"
      ],
      "answer": 1,
      "explanation": "Dördüncü öğe için üç öğeyi geçersin. 300 + 3 × 4 = 312. Adres 316 ise dördüncü öğeden sonraki sınırdır."
    },
    {
      "question": "Üç öğeli bir dizide p ilk öğeyi gösteriyor. Hangi ifade sınır olarak kullanılabilir ama üzerinden değer okunamaz?",
      "options": [
        "p + 1",
        "p + 2",
        "p + 3"
      ],
      "answer": 2,
      "explanation": "p, p + 1 ve p + 2 öğelerin başlangıçlarını gösterir. p + 3, son öğenin hemen ötesindedir. Döngü buraya geldiğinde durmalıdır."
    },
    {
      "question": "Başlıklar ve hizalama payı çıkarıldıktan sonra ayrı ayrı 40 ve 60 kullanılabilir bayt var. Alanı büyütemeyen bir ayırıcı tek seferde 80 bayt verebilir mi?",
      "options": [
        "Hayır, tek parça yetmiyor.",
        "Evet, toplam 100 bayt.",
        "Evet, iki parçadan 40’ar bayt alır."
      ],
      "answer": 0,
      "explanation": "İstenen 80 bayt bitişik olmalı. En büyük boşluk 60 bayt olduğundan iki ayrı boşluğu toplamak yeterli olmaz."
    }
  ],
  "next": [
    {
      "href": "veri-yapilari.html",
      "title": "Veri Yapıları Laboratuvarı",
      "why": "Bağlı listede her düğümün 'sonraki' alanı bu sayfadaki işaretçidir. Araya eklemede dizinin kaydırdığı elemanları ve listenin izlediği işaretçileri say; büyüyen dizinin kopyalarını kuramla karşılaştır."
    },
    {
      "href": "makine-dili-assembly-c.html",
      "title": "Makine Dili → Assembly → C",
      "why": "Küçük bir işlemcide özyineli faktöriyeli adım adım çalıştır: 'Yığın ve çağrı' sekmesi her CALL'un yığına yazdığı dönüş adresini gösterir, ölçülen yığın derinliğini kuramın öngördüğüyle karşılaştırır."
    },
    {
      "href": "isletim-sistemleri-ve-linux.html",
      "title": "İşletim Sistemleri ve Linux Laboratuvarı",
      "why": "Bir programın gördüğü adresler gerçekte sanal adreslerdir. 'Sanal bellek' sekmesinde bir adresi sayfa numarası ile ofsete böl, sayfa hatalarını say; FIFO, LRU ve OPT'yi karşılaştır."
    },
    {
      "href": "bilgisayar-sistemleri-ve-mimarisi.html",
      "title": "Bilgisayar Mimarisi Laboratuvarı",
      "why": "Baytların ardındaki gösterimi aç: ikiye tümleyen ve IEEE 754 bitleri. 'Önbellek' sekmesinde aynı diziyi satır satır ve sütun sütun gezmenin ıska oranını ölç."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Pointer (computer programming)",
      "url": "https://en.wikipedia.org/wiki/Pointer_(computer_programming)",
      "note": "Lawson'ın 1964 PL/I işaretçisi ve 2000 ödülü, işaretçi aritmetiği, null ve farklı dillerdeki karşılıklar (İngilizce)."
    },
    {
      "title": "Wikipedia · Memory safety",
      "url": "https://en.wikipedia.org/wiki/Memory_safety",
      "note": "Bellek güvenliği hatalarının sınıflandırması, Microsoft ve Chromium'un yüzde 70 bulguları, Valgrind ve AddressSanitizer gibi araçlar (İngilizce)."
    },
    {
      "title": "MIT OpenCourseWare · 6.087 Practical Programming in C (IAP 2010)",
      "url": "https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/",
      "note": "İşaretçiler ve dinamik bellek ayırmayı ders notları, ödevler ve laboratuvarlarla işleyen kısa bir C dersi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "108 adresinde hangi ölçüm var?",
    "intro": "Bir sensör sırayla 10, 20 ve 30 değerlerini kaydetti. İlk ölçüm 100 adresinde başlıyor. Her ölçüme iki bayt ayıran cihazla dört bayt ayıran cihaz aynı adreslerde aynı ölçümü mü saklar?",
    "lens": "Okun altında bir baytın adresi, ayracın altında bütün öğenin değeri var. İki boyu da dene. Her seferinde 104 adresine gelince hangi değeri görüyorsun?",
    "practice": "Bir adresi iki dizide karşılaştır",
    "takeaway": "Önce işaretçinin hangi diziye ait olduğunu belirle. Kaç öğe ilerlediğini ve her öğenin kaç bayt tuttuğunu say. Bulduğun yerde okuma yapabilmek için seçtiğin öğe dizinin içinde olmalı ve o dizinin ömrü sürmeli."
  },
  "moments": {
    "2 bayt": {
      "at": 820,
      "question": "Ok 104’e geldi. 30’u okumadan önce hangi dört baytı geçtin?",
      "description": "100 ve 101 ilk öğeye, 102 ve 103 ikinci öğeye ayrıldı. 104, üçüncü öğe olan a[2]’nin ilk baytı."
    },
    "4 bayt": {
      "at": 490,
      "question": "Bu kez de 104’ü görüyorsun. Kaç ölçümü geride bıraktın ve şimdi hangi değeri okuyorsun?",
      "description": "100 ile 103 arasındaki dört bayt ilk ölçümün tamamını tutuyor. 104’te ikinci ölçüm başlıyor. a[1] değerini 20 olarak okuyorsun."
    }
  }
};
