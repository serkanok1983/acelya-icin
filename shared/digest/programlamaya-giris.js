window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["programlamaya-giris"] = {
  "slug": "programlamaya-giris",
  "title": "Programlamaya Giriş",
  "field": "Bilgisayar Bilimi",
  "level": "Lise hazırlık",
  "minutes": 60,
  "tagline": "Bir kart oyununda her turdan sonra puanı hesapla. Basit bir program yaz, atamayı değiştir ve iki programın aynı puanı gösterdiği yanıltıcı turu bul.",
  "hook": "Son kartında −3 yazarken puanın nasıl 4 olabilir? Oyuna sıfır puanla başladın. Önce 2, sonra 5 puan kazandın. Her turda aynı satırı çalıştıran bir programın önceki puanı nasıl hatırladığını izleyelim.",
  "predict": "Son kartta 3 yerine −3 yazarsa son tur hangi puanla başlar, hangi puanla biter?",
  "transfer": {
    "prompt": "Bir oyunda kırmızı takımın 7, mavinin 3 puanı var. Puanları değiştirmek için önce kırmızıya mavinin puanını, sonra maviye kırmızının puanını atıyorsun. Skor ne olur?",
    "answer": "İlk atama kırmızının puanını 3 yapar. İkinci adımda kırmızının artık 3 olan değerini okuduğun için iki takım da 3 puanda kalır. Yer değiştirmek için ilk adımda kırmızının eski puanını ayrı bir değişkende saklayabilirsin."
  },
  "bigIdea": "Puanı bir kâğıda yazdığını düşün. Her turda oradaki sayıyı okuyup karttaki sayıyla topluyor, kâğıda sonucu yazıyorsun. Bilgisayarda o anki puanı <code>puan</code> adıyla saklayabilirsin. Program bir sonraki turda aynı adı kullanarak yeni sayıya ulaşır.",
  "story": [
    "Programlama, onu çalıştıracak makineden önce doğdu. 1842–43'te Ada Lovelace, Luigi Menabrea'nın Charles Babbage'ın Analitik Makinesi üzerine yazdığı makaleyi İngilizceye çevirdi ve çeviriye A'dan G'ye, makalenin kendisinden üç kat uzun yedi not ekledi; metin 1843 Eylülünde yayımlandı. <strong>G notu</strong>, makinenin Bernoulli sayılarını nasıl hesaplayacağını adım adım anlatır ve sık sık yayımlanmış ilk bilgisayar programı diye anılır. Makine hiç inşa edilmediği için program hiç çalışmadı. Tarihçiler bu unvanı tartışır: Babbage'ın kendi defterlerinde daha önce yazılmış programlar vardır ve notlardaki programların ne kadarının Lovelace'a ait olduğu konusunda görüşler ayrılır. Lovelace'ın tartışmasız bir öngörüsü ise makinenin “sayılardan başka şeyler” üzerinde de işleyebileceği, örneğin müzik besteleyebileceği fikriydi.",
    "İlk elektronik bilgisayarlar sayı kodlarıyla programlanıyordu ve bu çok yorucuydu. Kariyerine 1944'te Harvard Mark I'in programcı kadrosunda başlayan Grace Hopper, 1952'de A-0 adlı sistemi çalışır hâle getirdi; kendisi buna <strong>derleyici</strong> diyordu, ama bugünkü ölçülerle bir derleyicinin parçası olan bağlayıcıya (linker) daha yakındı. Hopper'ın asıl tutkusu, programların İngilizce sözcüklerle yazılması ve makine koduna bilgisayarın kendisince çevrilmesiydi; “bilgisayarlar İngilizce anlamaz” itirazı yüzünden fikri üç yıl kabul görmedi. Bu fikir FLOW-MATIC'e, oradan da COBOL'a uzandı. Aynı yıllarda IBM'de John Backus'un ekibi FORTRAN'ı (adı “formül çevirisi” anlamına gelir) geliştirdi; ilk derleyicisi 1957'de teslim edildi ve bilim insanları programlarını formüllere yakın bir yazımla yazabilir oldu.",
    "Sonra programlama uzmanların elinden çıkmaya başladı. 1964'te Dartmouth College'da John Kemeny ve Thomas Kurtz, fen dışındaki bölümlerin öğrencileri de bilgisayar kullanabilsin diye BASIC'i tasarladı; adı “yeni başlayanlar için çok amaçlı simgesel komut kodu” anlamına gelen İngilizce sözcüklerin baş harfleridir. 1967'de Wally Feurzeig, Seymour Papert ve Cynthia Solomon, çocukların sözcüklerle ve cümlelerle oynayarak deneyebileceği Logo dilini tasarladılar; çizgi çizen “kaplumbağa” kısa süre sonra, önce ekranda, 1969'da da yerde gezen bir robot olarak geldi. Bu sayfadaki öğretim dili de aynı geleneğin küçük bir torunudur: anahtar sözcükleri Türkçedir, hata iletileri ne yanlış gittiğini açıklamaya çalışır.",
    "Hata ayıklamanın da meşhur bir hikâyesi var. 1947'de Hopper'ın ekibi Mark II bilgisayarının bir rölesine sıkışmış bir güve buldu ve kayıt defterine “bulunan ilk gerçek böcek (bug) vakası” diye not düştü. Hopper bu terimi icat etmedi: mühendisler arızalara onlarca yıldır böyle diyordu. Ama hikâye, programcılığın büyük bölümünün yazmak değil, yazdığın şeyin neden beklediğin gibi çalışmadığını bulmak olduğunu iyi anlatır. Bu sayfanın “Adım adım izle” düğmesi tam bu iş için var."
  ],
  "core": [
    {
      "heading": "Puanı bir adla sakla",
      "body": "<code>puan = 0</code> satırı <strong>puan</strong> adındaki değişkene ilk değerini verir. Bir kartta 2 yazıyorsa <code>kart = 2</code> dersin. İki değer de sayı. Onları topladığında puanın ne kadar arttığını izleyebilirsin.",
      "formula": "yaz(tür(42), tür(\"42\"), tür(yanlış))  →  sayı metin mantıksal",
      "formulaNote": "Ders 1'in ilk örneğinin son satırı. Aynı görünen 42 ile \"42\" farklı türdendir; bu fark sayfadaki pek çok hatanın kaynağıdır.",
      "more": "Bir rakam hangi durumda metin olur?",
      "further": [
        "Bu dilde 7 bir sayı, <code>\"7\"</code> ise bir metindir. <code>7 + 1</code> sekiz eder. <code>\"7\" + \"1\"</code> iki metni birleştirip “71” üretir. Girdi kutusundan <code>oku()</code> ile aldığın metni hesapta kullanmak için önce <code>sayı()</code> ile sayıya çevir.",
        "<code>yaz()</code> bir değeri ekrana gönderir. Kodda ondalık ayırıcı noktadır. Virgül ise değerleri ayırır. <code>yaz(3,5)</code> iki sayı yazdırır. <code>tür()</code> bir değerin sayı mı, metin mi, mantıksal bir değer mi olduğunu söyler."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sağdan oku, sola yaz",
      "body": "<code>puan = puan + kart</code> satırının önce sağını oku. Şimdiki puana kartı ekle. Sonucu soldaki <code>puan</code> adına kaydet. Bu işleme <strong>atama</strong> denir. Kartın değeri olduğu gibi kalır.",
      "formula": "x = 5 → x = x + 1 → x = x * 2   (x: 5, 6, 12)",
      "formulaNote": "Ders 2'nin ilk örneği. Her satır bir öncekinin bıraktığı değerle çalışır; sıra değişirse sonuç değişir.",
      "more": "Eski puanı bir sonraki turda da görmek istersen",
      "further": [
        "Puanı değiştirmeden önce <code>eski = puan</code> yaz. Bu satır o andaki sayıyı başka bir adla da tutar. Sonraki satırda puanı artırdığında <code>eski</code> hâlâ önceki sayıyı verir. İki sayıyı takas ederken de ilk sayıyı böyle saklayabilirsin.",
        "<code>=</code> ile değeri değiştirirsin. <code>==</code> ile iki değerin eşit olup olmadığını sorarsın. Örneğin <code>puan == 7</code> karşılaştırmasının sonucu doğru ya da yanlıştır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hangi hesabı önce yaparsın?",
      "body": "Ödül turunda yalnız kartın değerini iki katına çıkar. Çarpma işareti kodda <code>*</code> olarak yazılır. <code>puan + kart * 2</code> önce kartı ikiyle çarpar, sonra puana ekler. <code>(puan + kart) * 2</code> yazarsan eski puan da ikiye katlanır.",
      "formula": "2 + 3 * 4 - (8 - 2) / 3 → 2 + 12 - (8 - 2) / 3 → 14 - (8 - 2) / 3 → 14 - 6 / 3 → 14 - 2 → 12",
      "formulaNote": "Ders 3'teki “Bir ifadeyi adım adım indir” kutusunun varsayılan ifadesi: 5 işlem adımı. Kendi ifadeni yazıp her ara adımı görebilirsin.",
      "more": "İfadeyi küçük işlemlere ayır",
      "further": [
        "<strong>İfade</strong>, tek bir değere indirgenen bir yazımdır. Bilgisayar ifadeyi her adımda tek bir işlem yaparak indirir; hangi işlemin önce yapılacağını öncelik sırası belirler: parantez, sonra çarpma ve bölmeler, sonra toplama ve çıkarma, sonra karşılaştırmalar, en son <code>değil</code>, <code>ve</code>, <code>veya</code>. Aynı düzeydekiler soldan sağa yapılır, bu yüzden <code>10 - 4 - 3</code> üçtür, dokuz değil. Bölmenin üç biçimi var: <code>7 / 2</code> → 3.5, taban bölme <code>7 // 2</code> → 3 ve kalan <code>7 % 2</code> → 1. Kalan, bir sayının çift olup olmadığını söyler: <code>n % 2 == 0</code>."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir listeyi tur tur işle",
      "body": "<code>[2, 5, -3]</code> kartların sıralı listesidir. <code>her kart için</code> diye başlayan bir <strong>döngü</strong>, listedeki her sayı için aynı satırı çalıştırır. Başlangıç puanını döngüden önce bir kez yazarsan her tur bir öncekinin bıraktığı puanla başlar.",
      "formula": "turun başında: toplam = 1 + 2 + … + (i − 1) = (i − 1)·i / 2",
      "formulaNote": "i = 1'de toplam 0, cümle doğru. Bir tur i'yi ekler ve i bir artar, cümle yine doğru. aralık(1, 6) bitince i'nin son değeri 5 eklenmiştir: toplam 15.",
      "more": "Döngünün sınırı ve her turda kalan toplam",
      "further": [
        "<code>puan = 0<br>her kart için [2, 5, -3]<br>  puan = puan + kart<br>  yaz(puan)<br>son</code>",
        "<code>son</code> döngünün bittiği yeri gösterir. <code>yaz(puan)</code> döngünün içindeyken her turda bir kez çalışır. Bu satırı sona, <code>son</code> satırının altına taşırsan tek bir çıktı alırsın.",
        "Bir listedeki konumlar 0’dan başlar. <code>kartlar[0]</code> ilk kartı verir. Üç kartın konumlarını <code>aralık(0, 3)</code> ile üretirsen 0, 1, 2 gelir. Üst sınır bu dizinin dışında kalır.",
        "Biriken puanın her turda doğru olduğunu nasıl gösterirsin? “Puan şimdiye kadar açılan kartların toplamıdır” cümlesi başlangıçta doğru. Yeni kartı eklemek bu cümleyi bir sonraki tur için de doğru tutar. Böyle bir özelliğe döngü değişmezi denir. Aşağıdaki formül 1’den başlayarak sırayla tam sayıları topladığın özel durum içindir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir koşula göre karar ver",
      "body": "<code>puan &gt; 0</code> sorusunun yanıtı doğru ya da yanlıştır. <code>eğer</code> bu koşula göre hangi satırı çalıştıracağını seçer. <code>iken</code> ise her turdan önce koşula yeniden bakar. Yanıt yanlış olduğunda döngüden çıkar.",
      "formula": "yaz(kare(7)) → 49 · yaz(kareler_toplamı(3, 4)) → 25",
      "formulaNote": "Ders 7'nin ilk örneği. kareler_toplamı, kare'yi iki kez çağırır; izlerken yığın “genel → kareler_toplamı(3, 4) → kare(3)” olur.",
      "more": "Bir fonksiyon yaz ve Öklid’in yöntemini tur tur izle",
      "further": [
        "<code>iken puan != 0</code> ifadesi “puan sıfırdan farklı olduğu sürece” demektir. Üçer puan kaybediyorsan 1’den −2’ye geçerken sıfıra hiç uğramazsın. <code>iken puan &gt; 0</code> bu durumda döngüyü sonlandırır.",
        "Bir hesaba ad vermek için fonksiyon tanımlayabilirsin. Örneğin <code>fonksiyon kare(x)</code> ile başlayıp <code>döndür x * x</code> ve <code>son</code> satırlarını yaz. <code>kare(7)</code> çağrısında x yerel olarak 7 değerini alır. Sonuç 49’dur. Bu sonucu başka bir hesapta kullanabilirsin.",
        "Bir sonraki örnekte <code>%</code> bölmeden kalanı, <code>//</code> bölümün aşağı yuvarlanmış değerini verir. <code>7 % 2</code> işlemi 1, <code>7 // 2</code> işlemi 3 verir.",
        "<strong>Öklid'in yöntemini programa dökmek</strong> İki pozitif tam sayının en büyük ortak bölenini (EBOB) bulan bir fonksiyon yaz ve <code>ebob(252, 105)</code> çağrısını elle izle. Öklid'in yöntemi: büyük sayıyı küçüğe böl, kalanla devam et; kalan 0 olunca son bölen EBOB'dur. Program kaç adımda biter, ve <code>ebob(105, 252)</code> neden bir tur daha sürer?",
        "Programı sayfadaki herhangi bir program kutusuna yaz (girinti bu dilde zorunlu değildir):<br><code>fonksiyon ebob(a, b)<br>iken b != 0<br>kalan = a % b<br>a = b<br>b = kalan<br>son<br>döndür a<br>son<br>yaz(ebob(252, 105))</code>",
        "Döngünün her turu üç atama yapar. Elle tablo kur: başta a = 252, b = 105. 1. tur: kalan = 252 % 105 = 42, sonra a = 105, b = 42. 2. tur: kalan = 105 % 42 = 21, a = 42, b = 21. 3. tur: kalan = 42 % 21 = 0, a = 21, b = 0. Şimdi <code>b != 0</code> yanlış, döngü biter ve <code>döndür a</code> 21 verir.",
        "Neden doğru? Döngü değişmezi: “ebob(a, b) her turun başında aynıdır.” Çünkü a % b = a − b·(a // b): a ile b'yi bölen her sayı a % b'yi de böler, tersine b ile a % b'yi bölen her sayı a = b·(a // b) + a % b'yi de böler. Yani (a, b) ile (b, a % b) çiftinin ortak bölenleri tamamen aynıdır. b her turda kesin küçülür ve negatif olamaz, bu yüzden döngü biter; b = 0 iken ebob(a, 0) = a.",
        "Adımları say. Sayfa her çalışan satırı ve her döngü denetimini bir adım sayar, fonksiyon tanımını saymaz: yaz satırı 1, üç turun her biri 1 denetim + 3 atama = 12, döngüden çıkaran son denetim 1 ve döndür 1. Toplam 1 + 12 + 1 + 1 = 15. <strong>Çalıştır</strong>'a basınca sayfa “Program 15 adımda bitti.” der; <strong>Adım adım izle</strong> ile tablonun yukarıdaki üç turu aynen gösterdiğini, değişkenlerin “yerel · ebob” diye işaretlendiğini görürsün.",
        "Sıra ters verilirse, <code>ebob(105, 252)</code> için ilk tur 105 % 252 = 105 hesaplar ve yalnız iki sayının yerini değiştirir: a = 252, b = 105. Sonra aynı üç tur gelir. Fazladan bir tur 4 adım daha demektir: program 19 adımda biter ve yine 21 yazar.",
        "Kalanlar sırayla 42, 21 ve 0 olur. Son sıfırdan önceki değer 21, hem 252’yi hem 105’i böler. Girdilerin yerlerini değiştirirsen ilk kalan 105 olur ve özgün başlangıç çiftine bir tur sonra dönersin. Bu yüzden sonuç değişmez, yürütülen adım sayısı artar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Kavramlar sekmesinde bir örneği aç. <strong>Adım adım izle</strong> ile durduğunda, değişkenler tablosu işaretli satır çalışmadan önceki değerleri gösterir. Bir sonraki değeri söyle, sonra <strong>İleri</strong> ile denetle. Alıştırmalar bölümünde kendi programını gizli testlerle sınayabilirsin.",
    "experiments": [
      {
        "title": "Satırları yer değiştir",
        "predict": "x önce 5 oluyor. Bir artırıp ikiyle çarparsan kaç bulursun? Önce ikiyle çarpsaydın ne değişirdi?",
        "do": "Kavramlar bölümünde “Değişken ve atama” dersinin ilk örneğini adım adım izle. Düzenlemeye dönüp ikinci ve üçüncü satırları yer değiştir.",
        "observe": "İlk sırada x, 5’ten 6’ya, sonra 12’ye geçti. İkinci sırada 5’ten 10’a, sonra 11’e geçti.",
        "explain": "İlk program eklediğin biri de ikiyle çarptı. İkincisinde onu çarpmadan sonra ekledin.",
        "id": "deney-x-x-1-neden-celiski-degil"
      },
      {
        "title": "4 ve 5 ne zaman 45 eder?",
        "predict": "Girdi kutusunda iki satıra 4 ve 5 yazdın. Okuduğun iki değeri birleştirince hangi durumda 45, hangi durumda 9 görürsün?",
        "do": "“Girdi ve çıktı” dersinin ikinci örneğini çalıştır. Ardından 2 ve 3 girip Değişkenler tablosunda a’nın türünü incele.",
        "observe": "İlk çalıştırmada metin, 45 ve 9 gördün. İkinci çalıştırmada metin, 23 ve 5 okudun.",
        "explain": "<code>oku()</code> her satırı metin olarak alır. İki metni toplama işaretiyle yan yana yazarsın. Sayısal toplam için her birini <code>sayı()</code> ile dönüştür.",
        "id": "deney-4-ile-5-i-toplayinca-45-cikmasi"
      },
      {
        "title": "Son sayı döngüye girdi mi?",
        "predict": "1’den 5’e kadar sayıları toplamak istiyorsun. <code>aralık(1, 5)</code> ile son eklediğin sayı ve toplam kaç olur?",
        "do": "“Sık yapılan hatalar” bölümündeki ilk programı girdi 5 ile çalıştır. Düzeltilmiş hâli yükle. İki programın son turlarını karşılaştır.",
        "observe": "İlkinde son eklenen sayı 4 ve toplam 10. İkincisinde bir tur daha var. Bu turda 5 eklenince toplam 15 oluyor.",
        "explain": "Üst sınırı 6 yapınca 5 döngüye girer. Alıştırmalarda aynı hatayı <code>aralık(1, n)</code> ile denersen n = 0 testi yine geçer. Başka girdileri de sınamanın bir nedeni bu.",
        "id": "deney-aralik-nerede-biter-bir-eksik-hatasi"
      },
      {
        "title": "Sıfırı atlayan döngü",
        "predict": "Her turda 10’dan başlayarak üçer üçer geriye sayıyorsun. Yalnız tam sıfırda duran program hangi iki sayı arasında sıfırı atlayacak?",
        "do": "“Hata ayıklama” dersinde “Bitmeyen döngü” örneğini izle. Önce <code>n != 0</code> yerine <code>n &gt; 0</code> yaz. Sonra eski koşula dönüp başlangıç sayısını 12 yap.",
        "observe": "İlk sayı dizisi 10, 7, 4, 1, −2 diye devam ediyor. Yorumlayıcı 100.000 adımda duruyor. Yeni koşul −2’de, son deneme 0’da bitiyor.",
        "explain": "1’den 3 çıkarınca −2 bulursun. Sıfırı geçmiş olsan da −2 sıfırdan farklı. 12’den geriye sayarken ise 3’ten sonra tam 0 gelir.",
        "id": "deney-bitmeyen-donguyu-yakalamak"
      }
    ]
  },
  "wow": [
    {
      "title": "Ondalık sayılar da yuvarlanır",
      "body": "Sayfada <code>yaz(0.1 + 0.2)</code> çalıştırırsan 0.30000000000000004 çıkar. Bu yorumlayıcının hatası değil: sayılar bilgisayarda ikili tabanda tutulur ve 0,1 ikili tabanda tam yazılamaz, tıpkı 1/3'ün onluk tabanda tam yazılamaması gibi. Python ve JavaScript de aynı sonucu verir. Bu yüzden ondalıklı sayıları <code>==</code> ile karşılaştırmak tehlikelidir."
    },
    {
      "title": "Hiç çalışmamış ilk program",
      "body": "Ada Lovelace'ın 1843'te yayımlanan G notundaki Bernoulli sayıları yöntemi, sık sık yayımlanmış ilk bilgisayar programı diye anılır, ama hiç çalıştırılmadı: Babbage'ın Analitik Makinesi hiç tamamlanmadı. Bir programın doğruluğunu makinesi olmadan, yalnız adımları kafada izleyerek düşünmek, bu sayfanın “tahmin et, sonra izle” alışkanlığının ta kendisidir."
    },
    {
      "title": "Çit direkleri iki bin yıllık bir hata",
      "body": "Bir eksik hatasının adı İngilizcede “çit direği hatası” diye de geçer: 10 bölmeli düz bir çit için 10 değil 11 direk gerekir. Bu hesap karışıklığının erken bir anlatımı, Romalı mimar Vitruvius'un <em>Mimarlık Üzerine</em> kitabında bulunur. Sayfanın Hatalar sekmesindeki ilk program da tam bu hatayı yapar."
    }
  ],
  "worked": {
    "title": "Puan ne zaman kayboldu?",
    "prompt": "Sırayla 4, −1 ve 3 kartlarını açtın. Program sıfırdan başlıyor ve her turda <code>puan = kart</code> yazıyor. İlk kez hangi turda yanlış puan göreceksin? Satırı nasıl düzeltirsin?",
    "steps": [
      "İlk kartta program 4 yazar. Doğru puan da 0 + 4 = 4. İlk turda hatayı yakalayamadın.",
      "İkinci kart −1. Program sağda yalnız kartı okuduğu için 4’ün yerine −1 yazar. Oysa ikinci turdan beklediğin puan 4 + (−1) = 3.",
      "Satırı <code>puan = puan + kart</code> yapıp oyunu baştan çalıştır. İlk iki turdan sonra 3 puanın var. Son karttan gelen 3’ü de ekleyince 6 elde edersin."
    ],
    "result": "Hata ikinci turda belli oldu. İlk turdaki 4 puanı kullanmadan doğru toplamı bulamazsın. Düzeltmeden önceki program son olarak 3, düzeltilmiş program 6 yazdı."
  },
  "misconceptions": [
    {
      "myth": "Her satır bir denklemse puan = puan + 1 yazamam.",
      "truth": "Bu dilde tek eşittir işareti atama yapar. Önce eski puanın bir fazlası hesaplanır, sonra puan güncellenir. İki değerin eşit olup olmadığını <code>==</code> ile sorarsın."
    },
    {
      "myth": "Program birkaç örnekte doğru sonuç verdiyse doğrudur.",
      "truth": "Biriken puanı gösteren programla yalnız son kartı gösteren program ilk turda aynı sayıyı verdi. Onları ayırmak için önceki puanın sıfırdan farklı olduğu bir tur seç. Boş listeyi ve tek kartı da dene."
    },
    {
      "myth": "Bir fonksiyonun sonucu <code>yaz</code> ile ekrana basmaktır.",
      "truth": "<code>yaz</code> değeri ekrana basar ama çağırana geri vermez. Hatalar sekmesindeki son programda <code>kare(4)</code> 16'yı ekrana yazar, kendisi ise <code>yok</code> değerini verir ve <code>kare(4) + 1</code> hesaplanamaz. Sonucu başka bir hesapta kullanılacak fonksiyon <code>döndür</code> ile bitmelidir; düzeltilmiş hâl 17 yazar."
    },
    {
      "myth": "Listenin ilk elemanı 1. konumdadır.",
      "truth": "Bu dilde, Python'da ve JavaScript'te konumlar 0'dan başlar: <code>[70, 85, 90]</code> listesinin konumları 0, 1, 2'dir. Bu yüzden konumla dolaşan döngünün koşulu <code>i &lt; uzunluk(notlar)</code> olmalıdır; <code>&lt;=</code> yazınca sayfa üç notu yazdıktan sonra “Konum 3 listenin dışında” der."
    }
  ],
  "glossary": [
    {
      "term": "Değişken",
      "definition": "Bir değere verilen ad; atama ile değeri değiştirilebilir."
    },
    {
      "term": "Atama",
      "definition": "Sağdaki ifadeyi hesaplayıp sonucu soldaki ada koyan <code>=</code> işlemi."
    },
    {
      "term": "Tür",
      "definition": "Bir değerin cinsi (sayı, metin, mantıksal, liste); o değerle hangi işlemlerin yapılabileceğini belirler."
    },
    {
      "term": "İfade",
      "definition": "Tek bir değere indirgenebilen yazım; örneğin <code>2 + 3 * 4</code> ya da <code>x &gt; 0 ve x &lt; 10</code>."
    },
    {
      "term": "Döngü değişmezi",
      "definition": "Bir döngünün her turunun başında doğru kalan ve döngü bitince istenen sonucu veren cümle."
    },
    {
      "term": "Yerel değişken",
      "definition": "Bir fonksiyonun içinde atanan, yalnız o çağrı sürerken var olan değişken."
    },
    {
      "term": "Çağrı yığını",
      "definition": "O anda süren fonksiyon çağrılarının, en son çağrılan en üstte olacak biçimde tutulan listesi."
    },
    {
      "term": "Yorumlayıcı",
      "definition": "Bir programı önceden makine koduna çevirmeden, okuyup adım adım yürüten program; bu sayfa kendi küçük yorumlayıcısını kullanır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Mühendislik ve fen fakültelerinin ilk yılında “Bilgisayar Programlama” ya da “Programlamaya Giriş” adlı bir ders vardır ve konusu tam olarak bu sayfadır: değişken, koşul, döngü, fonksiyon, liste, sonra bunlarla küçük problemler çözmek. Fark dildedir. Derste Python, C ya da Java gibi gerçek bir dil kullanılır; bu sayfanın dördüncü sekmesindeki eşleme tablosu ve her programın altındaki “Python ve JavaScript karşılığı” kutusu bu geçiş için yazıldı. Bir dilde düşünmeyi öğrenen biri ikinci dili çok daha hızlı öğrenir, çünkü değişen çoğunlukla yazım biçimidir.",
      "Bu araçlar daha sonra her derste geri gelir: sayısal yöntemlerde bir denklemi döngüyle yaklaşık çözmek, veri analizinde bir ölçüm listesini işlemek, benzetim derslerinde bir sistemi adım adım ilerletmek. Bilgisayar bilimi tarafında sıradaki adımlar, aynı işi yapan yöntemlerin attığı adımları saymak (algoritmalar), veriyi doğru biçimde tutmak (veri yapıları) ve bu sayfadaki yorumlayıcının yaptığı işin kendisidir (derleyiciler ve yorumlayıcılar). Döngü değişmezi ise ayrık matematik derslerindeki tümevarımla ispatın programdaki karşılığıdır."
    ],
    "topics": [
      "Bilgisayar Programlama",
      "Algoritmalar",
      "Veri Yapıları",
      "Sayısal Yöntemler",
      "Derleyiciler",
      "Ayrık Matematik"
    ]
  },
  "quiz": [
    {
      "question": "<code>puan = 6</code> ile başla. Sonra sırayla <code>eski = puan</code>, <code>puan = puan - 2</code> ve <code>yaz(puan, eski)</code> satırlarını çalıştır. Çıktı ne olur?",
      "options": [
        "4 4",
        "4 6",
        "6 4",
        "6 6"
      ],
      "answer": 1,
      "explanation": "İkinci satır 6’yı eski adıyla sakladı. Üçüncü satır yalnız puanı değiştirdi. İki adın değerleri artık 4 ve 6."
    },
    {
      "question": "Sıfırdan başlayıp her kartı puana ekleyen program [5, −5, 2] listesini işliyor. Yalnız son kartı gösteren programdan hangi turlarda farklı puan gösterir?",
      "options": [
        "İlk turda",
        "Yalnız ikinci turda",
        "İkinci ve üçüncü turlarda",
        "Hiçbir turda"
      ],
      "answer": 1,
      "explanation": "Toplayan program 5, 0, 2 yazar. Yalnız kartı gösteren program 5, −5, 2 yazar. İkinci turda sonuçlar farklı. Üçüncü turda eski toplam 0 olduğu için fark görünmez."
    },
    {
      "question": "Her turda <code>puan = puan - 3</code> çalışıyor. <code>iken puan != 0</code> döngüsü hangi başlangıç puanıyla kendiliğinden biter?",
      "options": [
        "10 puan",
        "11 puan",
        "12 puan",
        "13 puan"
      ],
      "answer": 2,
      "explanation": "12, 9, 6, 3, 0 sırasıyla ilerlersin. Öteki başlangıçlarda 0’ı atlayıp eksiye geçersin. Programın puan sıfırın altına düşünce de durmasını istersen koşulu <code>puan &gt; 0</code> yapabilirsin."
    }
  ],
  "next": [
    {
      "href": "algoritmalar.html",
      "title": "Algoritmalar: Adımları Say",
      "why": "Bir arama yönteminin hangi adımları atlayabildiğini say."
    },
    {
      "href": "veri-yapilari.html",
      "title": "Veri Yapıları Laboratuvarı",
      "why": "Bir listeyi büyütmenin, bir öğeyi silmenin ve bir öğe aramanın bedellerini karşılaştır."
    },
    {
      "href": "derleyici-ve-yorumlayicilar.html",
      "title": "Derleyici ve Yorumlayıcılar",
      "why": "Yazdığın satırın nasıl bir işlem ağacına, sonra da komutlara dönüştüğünü gör."
    },
    {
      "href": "mantik-kapilari.html",
      "title": "Mantık Kapıları Laboratuvarı",
      "why": "Programındaki “ve” ile “veya” koşullarını kapılarda dene."
    }
  ],
  "sources": [
    {
      "title": "Ada Lovelace · Analytical Engine, Not G (1843)",
      "url": "https://www.yorku.ca/pclassic/Lovelace/lovelace.htm",
      "note": "Özgün notların bir dökümü. Not G’de Bernoulli sayılarının hesabı için işlemlerin sırası ve makinenin ara değerleri nasıl saklayacağı tablolandırılır (İngilizce)."
    },
    {
      "title": "Ada Lovelace",
      "url": "https://en.wikipedia.org/wiki/Ada_Lovelace",
      "note": "1843 çevirisi, A–G notları, G notundaki Bernoulli sayıları yöntemi ve “ilk program” unvanı üzerine tarihçilerin görüşleri."
    },
    {
      "title": "Grace Hopper",
      "url": "https://en.wikipedia.org/wiki/Grace_Hopper",
      "note": "1944'te Mark I kadrosu, 1952'deki A-0 ve bağlayıcı benzeri yapısı, İngilizceye yakın programlama fikri, FLOW-MATIC ve COBOL; 1947 güve kaydı ve “bug” teriminin daha eski olduğu."
    },
    {
      "title": "History of programming languages",
      "url": "https://en.wikipedia.org/wiki/History_of_programming_languages",
      "note": "FORTRAN (Backus'un IBM'deki ekibi, ilk derleyici 1957), BASIC (1964) ve eğitim dili Logo (1967) dahil dillerin zaman çizelgesi."
    },
    {
      "title": "Off-by-one error",
      "url": "https://en.wikipedia.org/wiki/Off-by-one_error",
      "note": "Bir eksik ve çit direği hataları; erken bir anlatımın Vitruvius'un <em>De Architectura</em>'sında (III. kitap) bulunduğu."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Son kartında −3 yazarken puanın nasıl 4 olabilir?",
    "intro": "Oyuna sıfır puanla başladın. Önce 2, sonra 5 puan kazandın. Her turda aynı satırı çalıştıran bir programın önceki puanı nasıl hatırladığını izleyelim.",
    "lens": "“Önce” ve “Sonra” kutularını karşılaştır. İkinci turun sonunda gördüğün sayıyı üçüncü turun başında bul.",
    "practice": "İki puan göstergesini karşılaştır",
    "takeaway": "Son kartı açtığında 7 puanın vardı. Program 7’ye −3 ekleyip yeni puanı 4 olarak kaydetti. Bir atamanın sonucunu açıklamak için önce sağdaki hesabın hangi eski değerleri okuduğunu, sonra hangi adın yeni bir değer aldığını söyle."
  },
  "moments": {
    "3": {
      "at": 740,
      "question": "Son kartta 3 yazdığı hâlde neden yedi nokta yanıyor? Soru işaretinin yerine hangi sayı gelecek?",
      "description": "Üçüncü tur başladı. “Önce” kutusundaki 7, ikinci turun son puanı. Yedi nokta hâlâ yanıyor. Ortada 7 + 3 yazıyor. Program henüz sonucu “Sonra” kutusuna aktarmadı."
    },
    "−3": {
      "at": 740,
      "question": "Son kartı değiştirince hangi sayı aynı kaldı? Birazdan kaç nokta sönecek?",
      "description": "Üçüncü turun başında yine yedi nokta yanıyor. Bu kez ortada 7 + (−3) yazıyor. Kart değişti, ama “Önce” kutusunda ikinci turdan kalan 7 duruyor."
    }
  },
  "reasoning": [
    {
      "title": "Son puan yeterli bir kanıt mı?",
      "example": "Bir arkadaşın [2, −2, −3] kartlarıyla iki programı da oynadı. İkisinde de son puan −3 olduğu için aynı işi yaptıklarını düşünüyor.",
      "prompt": "Tek bir ara puanı göstererek arkadaşının yorumunu nasıl sınarsın?",
      "model": "İkinci turu gösteririm. A ilk turdaki 2’ye −2 ekledi ve 0 buldu. B son kartı okuyup −2 yazdı. Üçüncü turda 0 ile başlayan A’nın da −3 yazması ikinci turdaki farkı gizledi."
    }
  ]
};
