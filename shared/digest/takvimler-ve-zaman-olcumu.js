window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["takvimler-ve-zaman-olcumu"] = {
  "slug": "takvimler-ve-zaman-olcumu",
  "predict": "Üst ve orta cetvelde aynı gün numarasını gördüğünde Jülyen cetvelinde hangi sayı çerçeveye gelecek? Aradaki fark kaç gün olacak?",
  "transfer": {
    "prompt": "Biri Jülyen 14 Aralık 1925, diğeri Gregoryen 26 Aralık 1925 tarihli iki mektup buldun. Önce hangisi yazılmış? Aralarında kaç gün var?",
    "answer": "Jülyen 14 Aralık’a o dönemin on üç günlük farkını ekle. Gregoryen 27 Aralık’a ulaşırsın. Demek ki üzerinde 26 yazan mektup, üzerinde 14 yazandan bir gün önce yazılmış."
  },
  "title": "Takvimler: Gün, Ay ve Yılın Pazarlığı",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "4 Ekim’de uyuyup 15 Ekim’de uyanabilir misin? Bir takvim değişikliğini gece gece izle. Farklı tarihler yazan iki belgenin aynı güne ait olup olmadığını sınamayı öğren.",
  "hook": "4 Ekim’de yatıp 15 Ekim’de uyanırsan kaç gece uyumuş olursun? 1582’de İspanya’da bir günlüğün iki ardışık sayfasında bu tarihleri görebilirdin. Arada sayfa koparılmış mı? Bunu anlamak için önce aynı günü iki takvimde bulalım.",
  "bigIdea": "Günleri saymakla onlara ad vermek iki ayrı iş. Jülyen ve Gregoryen takvimlerinde aynı sabahın farklı tarihleri var. Bir şehir takvim değiştirirken günlerin adları birden ileri atlayabilir. Yine de perşembenin ardından cuma gelir.",
  "story": [
    "698 sayılı Kanun’un son satırlarına göz gezdir. Aynı satırda 26 Kânunuevvel 1341 ile 9 Cemaziyelahir 1344 yazıyor. İlk tarih Rumî, ikincisi Hicrî. İki yılın sayıları arasında üç fark var diye olayları üç yıl arayla sıralarsan aynı belgenin kabul gününü ikiye bölmüş olursun.",
    "Kânunuevvel aralık ayının eski adı. Belgenin düzenlendiği dönemde Rumî takvimde gün ve ay Gregoryen takvimle uyumlu. O hâlde gün numarasını koruyup 1341’e 584 ekle. 26 Aralık 1925’e varırsın. Jülyen takvimdeyse aynı günü bulmak için bu tarihte on üç gün geri sayarsın. Bu kez yıl aynı kalır, gün numarası değişir.",
    "On üç sayısı nereden geliyor? Jülyen takvim dörde tam bölünen her yılı artık yıl sayar. Gregoryen takvimde yüzyıl başları için ek bir koşul var. Örneğin 1900’de yalnız Jülyen takvim şubata bir gün eklerken 2000’de ikisi de ekledi. Böylece iki takvimin arasındaki fark 1900’ün martında bir gün büyüdü, 2000’in martında aynı kaldı.",
    "Şimdi belgedeki Hicrî kayda dön. Dersin aritmetik tablosu aynı gün için 10 Cemaziyelahir verir. Bir gün fark görünce önce tarihin nasıl saptandığını sor. Belgenin kendi ifadesiyle sabit kurallı bir hesabı ayrı ayrı kaydet. O ayın başlangıcının nasıl belirlendiğini öğrenmek için dönemin gözlem ya da ilan kayıtlarına bakabilirsin."
  ],
  "core": [
    {
      "heading": "Bir güne iki ad ver",
      "body": "Takvimden bağımsız bir sayaç düşün. Her öğle vakti sayı bir artıyor. İki tarihin aynı güne karşılık gelip gelmediğini bulmak için önce ikisini de bu sayaca çevir. Aynı sayıyı bulursan aradan hiç gün geçmemiştir.",
      "formula": "JGN = d + ⌊(153M + 2)/5⌋ + 365Y + ⌊Y/4⌋ − ⌊Y/100⌋ + ⌊Y/400⌋ − 32 045",
      "formulaNote": "Gregoryen için; a = ⌊(14 − m)/12⌋, Y = y + 4800 − a, M = m + 12a − 3. Jülyen için yüzyıl terimleri düşer ve sabit −32 083 olur. Haftanın günü (JGN + 1) mod 7, 0 = Pazar.",
      "further": [
        "Jülyen gün numarası (JGN) belirli bir günün öğle anını tek bir tam sayıyla gösterir. Jülyen takvimdeki gün ve ay adlarından bağımsızdır. Bir belgenin tarihini önce bu sayıya çevir, sonra başka takvimde karşılığını bul. Aynı sayıya dönebiliyorsan iki yazım aynı günü gösterir. Formülü okumak için martı sıfırıncı ay say. Böylece değişken uzunluktaki şubat yılın sonuna geçer. ⌊ ⌋ işareti içindeki değeri aşağı yuvarlar. Yıl terimleri tamamlanmış yılları ve artık günleri, ay terimi ise marttan o ayın başına kadar geçen günleri sayar.",
        "<strong>Bir kabul günü ve ertesi gün</strong> 26 Kânunuevvel 1341 tarihini önce Gregoryen takvime, sonra Jülyen gün numarasına çevir. Ertesi gün her bir takvimde hangi tarihi okuyacağını denetle.",
        "Bu belgenin döneminde Kânunuevvel aralığa karşılık gelir. 1341 + 584 = 1925. Gregoryen tarih 26 Aralık 1925 olur.",
        "Gün numarası formülünde ay 12 olduğu için a = 0, Y = 1925 + 4800 = 6725 ve M = 12 − 3 = 9 bulursun.",
        "Martın başından aralığın başına kadar 275 gün vardır. Formüldeki terimleri topla. 26 + 275 + 2 454 625 + 1681 − 67 + 16 − 32 045 = 2 424 511.",
        "Jülyen takvimde 26 Aralık 1925 için aynı hesabı yüzyıl terimleri olmadan ve −32 083 sabitiyle yap. Sonuç 2 424 524 çıkar. Aynı sayaca dönmek için on üç gün geri git. 13 Aralık 1925’i bulursun.",
        "Tarih çeviricide bir gün ilerle. Gün numarası 2 424 512 olur. Rumî 27 Kânunuevvel 1341, Gregoryen 27 Aralık 1925 ve Jülyen 14 Aralık 1925 aynı güne gelir.",
        "Kabul günü cumartesi, ertesi gün pazar. Üç takvimde de bir gün ilerledin. 27 ile 14 arasındaki on üç günlük farkı, iki olay arasındaki bir günlük süreyle karıştırma."
      ],
      "more": "Bir belgenin Jülyen gün numarasını hesapla",
      "advancedFormula": true
    },
    {
      "heading": "Artık güne neden gerek var?",
      "body": "Mevsimler yaklaşık 365 gün 6 saatte bir aynı noktaya gelir. Her yıl yalnız 365 gün sayarsan geriye kalan saatler birikir. Dört yılda fazladan bir gün eklemek bu farkın büyük bölümünü kapatır.",
      "formula": "yıldız günü = 86 400 s × Y / (Y + 1),  Y = 365,24217",
      "formulaNote": "Y yıldaki ortalama güneş günü sayısıdır. Güneş günü ile yıldız günü arasındaki fark 3 dk 55,9095 s'dir.",
      "further": [
        "Gün Dünya'nın dönüşünden, ay Ay'ın evrelerinden, yıl mevsimlerden gelir ve bunlar birbirinden bağımsız hareketlerdir. <strong>Ortalama tropik yıl</strong> (ortalama Güneş'in ılım noktasına göre bir dolanımı) J2000 için 365,2421897 gün, <strong>ortalama sinodik ay</strong> (yeni aydan yeni aya) 29,530588861 gündür. Takvimin \"günü\" Güneş'e göre ölçülür; Dünya'nın ılım noktasına (pratikte yıldızlara) göre bir dönüşü, <strong>yıldız günü</strong>, bundan kısadır. Neden? Dünya bir yılda Güneş'in çevresini bir kez dolandığı için yıldızlara göre bir yılda güneş günü sayısından bir fazla döner. Sayfanın ilk sekmesindeki sağlama bu tek satırlık akıl yürütmeyi ölçümle karşılaştırır: hesap 86 164,0905 s, kaynaktaki değer 86 164,0905 s, fark 0,0000 s."
      ],
      "more": "Güneş’e göre bir gün ile yıldızlara göre bir günü karşılaştır",
      "advancedFormula": true
    },
    {
      "heading": "Yüzyıl dönümünde şubatı denetle",
      "body": "1900’de Jülyen takvimde 29 Şubat var. Gregoryen takvimde şubat 28 gün sürüyor. İki takvim arasındaki fark böylece bir gün büyüyor. 2000’de ikisi de 29 Şubat’ı saydığı için fark aynı kalıyor.",
      "formula": "ortalama yıl = 365 + 1/a − 1/b + 1/c   (Gregoryen: 365 + 1/4 − 1/100 + 1/400 = 365,2425 gün)",
      "formulaNote": "Yıllık hata saniye olarak (ortalama yıl − hedef yıl) × 86 400; bir günlük kayma için 1 / |ortalama yıl − hedef yıl| yıl gerekir.",
      "further": [
        "Güneş takvimi yalnız yılın gün kesrine, 0,2421897'ye yaklaşmak zorundadır. \"a'ya bölünen yıl artık, b'ye bölünen değil, c'ye bölünen yine artık\" kuralının ortalama yılı 365 + 1/a − 1/b + 1/c'dir. Jülyen kural 1/4 = 0,25 alır ve yılda yaklaşık 11 dakika fazla sayar. Gregoryen kural 97/400 = 0,2425 alır: ortalama tropik yıldan yılda yaklaşık 27 saniye uzundur. İlginç olan, 97/400'ün gün kesrinin zincir kesir yaklaşımlarından biri olmamasıdır (onlar 1/4, 7/29, 8/33, 31/128, 845/3489 …); Lilius'un kesri yüzyıllara bölünebildiği, yani uygulanması kolay olduğu için seçildi. Hangi kuralın \"en iyi\" olduğu neye göre ölçtüğüne de bağlıdır: Mart ılımından Mart ılımına geçen süre ortalama tropik yıldan biraz farklıdır ve Gregoryen kural ona daha yakındır."
      ],
      "more": "400 yılda neden 97 artık gün var?",
      "advancedFormula": true
    },
    {
      "heading": "Ayları gökte izle",
      "body": "İki yeni ay arasında ortalama 29,53 gün var. On iki ay yaklaşık 354 gün sürer. Yalnız Ay’ı izleyen bir takvimde aynı tarih bu yüzden mevsimlere göre her yıl yaklaşık on bir gün erkene gelir.",
      "formula": "30 Hicrî yıl = 30 × 354 + 11 = 10 631 gün;  ortalama ay = 10 631 / 360 = 29,530556 gün",
      "formulaNote": "Sinodik ay 29,530589 gün; tablo ayı ondan biraz kısa olduğu için tablo gökten yaklaşık 2500 Hicrî yılda bir gün kayar.",
      "further": [
        "Hicrî takvim yalnız Ay'ı izler: on iki ay, 354 ya da 355 gün. Güneş yılından yaklaşık 11 gün kısa olduğu için aylar mevsimler arasında gezinir ve yaklaşık 33 yılda turu tamamlar. Ay başı geleneksel olarak hilalin görülmesiyle belirlenir; uygulama ülkeden ülkeye, kurumdan kuruma değişir. Tarihçilerin dönüşümde kullandığı <strong>tablo takvim</strong> ise aritmetiktir: tek sayılı aylar 30, çift sayılı aylar 29 gün, 30 yıllık döngüde 11 artık yıl. Hangi yılların artık olduğu geleneğe göre değişir (en yaygın dizide 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29; bazı kaynaklarda 16 yerine 15; Tayyibî İsmailî gelenekte 8, 19, 27 kayar). Tablo gözleme dayalı tarihlerden bir iki gün ayrılabilir; sayfa yalnız bu yayımlanmış kuralı hesaplar ve hangi yöntemin dinen geçerli olduğuna karar vermez."
      ],
      "more": "Hilal gözlemiyle tablo hesabı hangi günlerde ayrılır?",
      "advancedFormula": true
    },
    {
      "heading": "Ay ile yılı birlikte izle",
      "body": "19 yılda 12’şer ay sayarsan toplam 228 ay bulursun. Aynı sürede Ay yaklaşık 235 evre döngüsünü tamamlar. Aradaki yedi ayı bazı yıllara birer birer eklemek, ayları mevsimlere yakın tutar.",
      "formula": "235 × 29,530588861 − 19 × 365,2421897 ≈ +0,0868 gün ≈ +2,08 saat",
      "formulaNote": "Döngü başına hata 2 saati biraz geçer; bir günlük kayma 19 × 24 / 2,08 ≈ 219 yıl sürer.",
      "further": [
        "Ay ile yılı birlikte izleyen bir <strong>ay-güneş takvimi</strong> Y yılda tam M ay sayıp döngüyü yineler; o hâlde M/Y, tropik yılın sinodik aya oranı olan 12,368266…'ya yakın olmalıdır. Bir gerçek sayıya en iyi kesirli yaklaşımları <strong>zincir kesir</strong> açılımı verir: tam kısmı ayır, kalanı ters çevir, tekrarla. Açılım [12; 2, 1, 2, 1, 1, 17, …] olur ve yaklaşımlar 12/1, 25/2, 37/3, 99/8, 136/11, 235/19, 4131/334 diye dizilir. 235/19, Meton'un MÖ 432'de Atina takvimine soktuğu döngüdür: 19 yılın 7'si on üç aylıktır. Sonraki terimin 17 gibi büyük bir sayı olması 235/19'un olağanüstü iyi bir yaklaşım olduğunu söyler; daha iyisi için 334 yıllık bir döngü gerekir. Babilliler 19 yıllık döngüyü MÖ 6. yüzyılın sonlarından beri kullanıyordu; bugün İbrani takviminin ve Paskalya hesabının iskeletidir."
      ],
      "more": "Metonik döngüde kalan iki saati hesapla",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#liman-kayitlari-atolyesi'>Hangi limanda yükleme önce yapıldı?</a> Önce iki defterin tarihlerini göründükleri sırayla yaz. Sonra <strong>Tarih çevirici</strong> ile her ikisinin gün numarasını bulup sıralamanı kontrol et. <strong>Jülyen ve Gregoryen</strong> bölümünde farkı değiştiren yılları ara. Son olarak kendi artık yıl kuralını kur ve dört bininci yıla kadar mevsimlerden ne kadar uzaklaşacağını incele.",
    "experiments": [
      {
        "title": "Kaç yılda kaç ay?",
        "predict": "Sekiz yılda 99 ay, on dokuz yılda 235 ay sayan iki takvimden hangisi mevsimlerden daha yavaş uzaklaşır?",
        "do": "Kendi döngün bölümünde önce 8 yıl ve 99 ayı, sonra 19 yıl ve 235 ayı dene. Her seferinde bir günlük kayma için gereken süreyi karşılaştır. Son olarak 334 yıl ve 4.131 ayı dene.",
        "observe": "8/99: artık ay sayısı 3, ortalama takvim yılı 365,4410 gün, döngü başına +38,18 saat, bir günlük kayma 5 yıl. 19/235: 7 artık ay, 365,2468 gün, +2,08 saat, 219 yıl. 334/4131: −0,69 saat, 11 607 yıl.",
        "explain": "Döngü başına hata kesrin oranı ne kadar iyi yakaladığını, döngünün uzunluğu da hatanın ne kadar sık biriktiğini söyler: kayma süresi Y × 24 / |hata (saat)|. Metonik döngü, döngüyü yalnız iki buçuk kat uzatıp hatayı on sekiz kat küçültür; zincir kesir açılımındaki büyük 17 terimi bu yüzdendir. 334 yıllık döngü daha iyidir ama bir takvimin bu kadar uzun bir kuralı ezberlemesi pratik değildir."
      },
      {
        "title": "Lilius'un kesri ne kadar iyi?",
        "predict": "Bir yılda biriken fazla süreyi hangi kural daha iyi dengeler? Hedefin mart ılımı olursa cevabın değişir mi?",
        "do": "Kural bölümünde Jülyen, Gregoryen ve 4 ve 128 seçeneklerini sırayla dene. Yılda biriken hatayı kaydet. Hedef yılı mart ılımına göre seç ve son iki kuralı yeniden karşılaştır.",
        "observe": "Jülyen: 365,2500000 gün, +674,8 s, 128 yıl. Gregoryen: 365,2425000 gün, +26,8 s, 3223 yıl, 4000 yılında kayma +0,62 gün. 4 ve 128: 365,2421875 gün, −0,2 s, 454 545 yıl. Hedef Mart ılımı yılı olunca Gregoryen'in hatası +10,9 s'ye iner, kayma 7937 yıl olur; 4 ve 128 kuralının hatası ise −16,1 s'ye büyür, kayma 5362 yıla iner.",
        "explain": "31/128 gün kesrinin zincir kesir yaklaşımıdır, 97/400 değildir; ortalama tropik yıla gerçekten de daha yakındır. Ama Mart ılımı yılını hedef alınca sıra tersine döner ve Gregoryen kural önde çıkar. Gregoryen kuralın bir üstünlüğü de uygulamadadır: istisnalar yüzyıl yıllarına düşer. Hedefi değiştirmek de bir ders verir: \"hata\" tek bir sayı değildir, takvimin hangi gök olayına bağlanmak istediğine göre ölçülür. Bu sayılar sayfanın aritmetiğidir, gerçek bir öngörü değildir; Dünya'nın dönüşü de yavaşça değişir."
      },
      {
        "title": "On üç gün her zaman on üç müydü?",
        "predict": "1700, 2000 ve 2100 yıllarında şubat bittikten sonra iki takvim arasındaki fark hangilerinde büyür?",
        "do": "Jülyen ve Gregoryen bölümünde önce 1582’yi, sonra 1700’ü seç. 2000 ve 2100 için iki takvimin artık yıl göstergelerini karşılaştır. Her yılın 1 Mart farkını yaz.",
        "observe": "1582’de on gün olan fark 1700’de on bire çıktı. 2000’de on üç günde kaldı. 2100’ün martında on dört güne çıkacak.",
        "explain": "Yüzyıl yıllarından yalnızca 400’e tam bölünebilenler Gregoryen takvimde artık yıldır. Jülyen takvim her üç örnekte de bir gün ekler. Bu yüzden 2000’de iki sayaç birlikte ilerledi."
      },
      {
        "title": "Ramazan neden her yıl erkene gelir?",
        "predict": "Tabloya göre Ramazan’ın başlangıcı her yıl yaklaşık kaç gün erkene gelir? Bir kayıttaki tarih bu hesapla bire bir örtüşmek zorunda mı?",
        "do": "Hicrî yıl kutusunda 1448’den 1452’ye ilerle. Ramazan’ın başlangıç tarihlerini yaz. Ardından “Kural ile belge” bölümünde artık yıl dizisini değiştirip sonucu belgeyle karşılaştır.",
        "observe": "Ramazan tabloya göre 8 Şubat 2027, 28 Ocak 2028, 16 Ocak 2029, 6 Ocak 2030 ve 26 Aralık 2030'da başlar. 1450 \"10. yıl / 30\" ve 355 gün (artık). 1452'de durum satırı ayın bu yıl yılbaşını geçip Aralık'a sıçradığını söyler. Durum satırı: Gregoryen yıldan 10,88 gün kısa, bir mevsim turu 33,6 Hicrî yıl. Kanunun Hicrî tarihi için tablo üç dizide de 10 Cemaziyelahir 1344 der.",
        "explain": "Tablo yılı ortalama 354,3667 gün, Gregoryen yıl 365,2425 gün: aradaki 10,88 gün her yıl birikir, 365,2425 / 10,88 ≈ 33,6 yılda tam bir tur olur. Kanundaki bir günlük fark bir hata değildir: dönemin gerçek ay başları gözleme bağlıydı (kanunun 3. maddesi bunu rasathaneye verir) ve Hicrî gün bir önceki akşam başlar. Tablo yalnız ortalamayı izler; belgeyi okuyan tarihçi hangisinin kullanıldığını sorar."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir kez yaşanmış 30 Şubat",
      "body": "İsveç 1700'den başlayarak artık günleri atlayıp Gregoryen takvime yavaş yavaş geçmeyi planladı, ama plan iyi yürütülemedi. Kral XII. Karl vazgeçince ülke Jülyen takvime dönmek için 1712'de takvime fazladan bir gün ekledi: tarihte bir kez yaşanmış 30 Şubat. İsveç Gregoryen takvime ancak 1753'te, 17 Şubat Çarşamba'yı 1 Mart Perşembe izleyerek geçti."
    },
    {
      "title": "Belgede iki farklı yıl, tek bir gün",
      "body": "698 sayılı Kanun’un sonunda 1341 ve 1344 yıllarını aynı satırda görebilirsin. Birinde güneş yılını izleyen Rumî takvim, ötekinde ay evrelerine dayanan Hicrî takvim kullanılmış."
    },
    {
      "title": "Paskalya tarihleri 5 700 000 yılda bir yinelenir",
      "body": "Batı Paskalyası 22 Mart ile 25 Nisan arasında bir Pazar'a düşer ve Gregoryen kurallar altında tarihlerin aynı sırayla tekrarlanması yaklaşık 5 700 000 yıl sürer. Adım adım hesaplayan \"anonim algoritma\"yı 1876'da <em>Nature</em> dergisine bir New York okuru göndermişti. 2026'da iki hesap bir hafta ayrılır: Batı Paskalyası 5 Nisan, Ortodoks Paskalyası Jülyen 30 Mart, yani Gregoryen 12 Nisan."
    }
  ],
  "worked": {
    "title": "Eksik sayfaları ara",
    "prompt": "İspanya’da bir günlükte önce 4 Ekim 1582 Perşembe, hemen altında 15 Ekim Cuma yazıyor. İlk kayıt Jülyen, ikincisi Gregoryen takvimle tutulmuş. İki kayıt arasında kaç gün var?",
    "steps": [
      "Önce perşembe gününü iki takvimde de bul. O yıl Jülyen 4 Ekim’in Gregoryen karşılığı 14 Ekim. İkisi de perşembe.",
      "Şimdi iki tarihi de Gregoryen takvimde oku. 14 Ekim’den 15 Ekim’e bir gün var.",
      "Günlüğe dön. Eski takvimdeki 4’ten yeni takvimdeki 15’e geçilirken 5 ile 14 arasındaki on tarih kullanılmamış. Haftanın günü ise bir adım ilerlemiş."
    ],
    "result": "Yalnız bir gece geçti. Tarihlerin arasındaki sıçramayı açıklamak için günlükten bir sayfa koparıldığını varsaymaya gerek yok."
  },
  "misconceptions": [
    {
      "myth": "Bir belgede Jülyen tarih gördüğümde daima on üç gün eklerim.",
      "truth": "On üç gün 1925 için doğru. Örneğin 1800’ün martından itibaren fark on iki gündü. Önce belge tarihinin hangi aralığa düştüğünü kontrol et."
    },
    {
      "myth": "MÖ 44 ile MS 14 arasında 44 + 14 = 58 yıl vardır.",
      "truth": "MÖ 1'i doğrudan MS 1 izler; sıfır yılı yoktur. Gökbilimcilerin 1740'tan beri kullandığı astronomik numarada MÖ 44 = −43 olduğu için aralık 14 − (−43) = 57 yıldır. Tarihçinin işi sekmesindeki Sıfır yılı yok kutusu iki sonucu yan yana gösterir: 57 yıl ve saf toplamanın 58'i."
    },
    {
      "myth": "Eski Usul tarihi Yeni Usul'e çevirmek yalnız birkaç gün eklemektir.",
      "truth": "İngiltere'de 1155–1752 arasında yasal yıl 25 Mart'ta başlıyordu; bu yüzden yalnız gün değil yıl da değişebilir. George Washington'un doğumu \"11 Şubat 1731/32\" diye yazılır: 1 Ocak yılbaşıyla 1732, Gregoryen takvimle 22 Şubat 1732. Bir belgeyi çevirirken takvimi, yılbaşını ve günün ne zaman başladığını ayrı ayrı sormak gerekir."
    },
    {
      "myth": "Tablo Hicrî takvim belgeyle bir gün uyuşmuyorsa ya tablo ya belge yanlıştır.",
      "truth": "İkisi farklı şeyleri yazar: belge gözleme ya da resmî ilana dayanan gerçek ay başını, tablo ise ortalama bir aritmetik kuralı. Bir iki günlük fark beklenen bir durumdur ve Hicrî gün önceki akşam başladığı için gün sınırı da kayabilir. Uygulama ülkeden ülkeye değişir; tarihçi hangi yöntemin kullanıldığını sorar, hangisinin doğru olduğuna değil."
    }
  ],
  "glossary": [
    {
      "term": "Tropik yıl",
      "definition": "Güneş'in ılım noktasına göre bir dolanımı; mevsimlerin yılı, ortalaması J2000 için 365,2421897 gün."
    },
    {
      "term": "Sinodik ay",
      "definition": "Yeni aydan yeni aya geçen süre; ortalaması 29,530588861 gün, tek tek aylar yaklaşık 29,27 ile 29,83 gün arasında değişir."
    },
    {
      "term": "Yıldız günü",
      "definition": "Dünya'nın ılım noktasına göre bir dönüşü, 23 sa 56 dk 4,0905 s; güneş gününden yaklaşık 4 dakika kısa."
    },
    {
      "term": "Metonik döngü",
      "definition": "19 tropik yılın neredeyse tam 235 sinodik aya eşit olmasından doğan ay-güneş takvimi döngüsü; 19 yılın 7'si on üç aylıktır."
    },
    {
      "term": "Proleptik takvim",
      "definition": "Bir takvimin kullanılmadığı dönemlere de kurallarıyla geriye doğru uzatılması; örneğin 1582 öncesine yazılan Gregoryen tarihler."
    },
    {
      "term": "Jülyen gün numarası (JGN)",
      "definition": "Jülyen takvimle 1 Ocak MÖ 4713'te öğlen başlayan günden beri sayılan günlerin numarası; takvimler arası çevirinin ortak dili."
    },
    {
      "term": "Eski Usul / Yeni Usul (O.S. / N.S.)",
      "definition": "Bir takvim değişikliğinden önceki ve sonraki tarihleme biçimi; İngilizce kaynaklarda Jülyen gün ve eski yılbaşı ile Gregoryen gün ve 1 Ocak yılbaşı."
    },
    {
      "term": "Astronomik yıl numarası",
      "definition": "Sıfır yılını içeren sayım: 0 = MÖ 1, −1 = MÖ 2; yıllar arası farkı doğrudan çıkarmayla verir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Takvim, sayılar kuramının gündelik hayattaki en eski uygulamalarından biridir. <strong>Sayılar Teorisi</strong> dersinde zincir kesirlerin en iyi rasyonel yaklaşım olduğu (bir yaklaşımdan daha küçük paydalı hiçbir kesir gerçek sayıya daha yakın olamaz) ispatlanır; Metonik döngü ile 31/128 bunun örnekleridir. Jülyen gün formülleri taban bölme ve modüler aritmetikle kurulur; <strong>Algoritmalar</strong> ve <strong>Ayrık Matematik</strong> derslerinde aynı fikir, tarihleri bir sayıya çevirip geri getiren bijeksiyonlar ve bunların sınanması olarak karşına çıkar. Bu sayfanın test dosyası çekirdeği milyonlarca günü tek tek yürüyen bağımsız bir sayaçla karşılaştırır: bir algoritmayı kapalı formülle değil, kaba kuvvetle doğrulamak yazılım mühendisliğinin temel alışkanlığıdır.",
      "Gökbilim tarafında <strong>Küresel Astronomi</strong> ve <strong>Gök Mekaniği</strong> dersleri tropik yılın neden sabit olmadığını (presesyon, yörünge tedirginlikleri), efemeris zamanı ile Dünya'nın dönüşüne bağlı zaman arasındaki farkı (ΔT) ve artık saniyeyi anlatır; bu sayfa bu etkileri bilerek dışarıda bırakır. Tarih tarafında <strong>Tarih Metodolojisi</strong>, <strong>Kronoloji</strong> ve belgelerin biçimini inceleyen <strong>Osmanlı Diplomatikası</strong> gibi dersler, bir belgedeki Hicrî, Rumî ya da Miladi tarihi okuma, çevirme ve sağlamasını yapma becerisini öğretir: Tarihçinin işi sekmesindeki beş soruluk denetim listesi bu işin özüdür."
    ],
    "topics": [
      "Zincir kesirler ve Diophantos yaklaşımı",
      "Modüler aritmetik",
      "Presesyon ve tropik yıl",
      "ΔT ve artık saniye",
      "Kronoloji ve belge tarihleme",
      "Osmanlı diplomatikası"
    ]
  },
  "quiz": [
    {
      "question": "Jülyen 13 Aralık 1925 kaydıyla Gregoryen 27 Aralık 1925 kaydı arasında kaç gün geçmiştir?",
      "options": [
        "On dört gün",
        "On üç gün",
        "Bir gün"
      ],
      "answer": 2,
      "explanation": "İlk tarih Gregoryen 26 Aralık’a karşılık gelir. İkinci kayıt bir gün sonrasına aittir."
    },
    {
      "question": "Gregoryen ile Jülyen takvim arasındaki fark 1900'de 12'den 13'e çıktı. 2000 yılında neden 14'e çıkmadı?",
      "options": [
        "2000 Jülyen takvimde artık değildir",
        "2000 iki takvimde de artık yıldır, bu yüzden iki takvim aynı günü ekledi",
        "Fark 1923'ten sonra dondurulmuştur",
        "Gregoryen takvim 2000'de bir gün atlamıştır"
      ],
      "answer": 1,
      "explanation": "Fark yalnız Jülyen'de artık olup Gregoryen'de olmayan yıllarda büyür. 2000 dörde bölünür ve 400'e de bölündüğü için Gregoryen'de de artıktır; iki takvim 29 Şubat'ı birlikte ekler. Sıradaki büyüme 2100'dedir: Jülyen ve Gregoryen sekmesinde 2100 hazırına basınca +14 görürsün."
    },
    {
      "question": "Bir olay MÖ 44 yılının bir gününde, öteki MS 14 yılının aynı gününde oldu. Aralarında kaç yıl vardır?",
      "options": [
        "30 yıl",
        "57 yıl",
        "58 yıl",
        "59 yıl"
      ],
      "answer": 1,
      "explanation": "MÖ 1'den MS 1'e geçerken sıfır yılı yoktur. Astronomik numarayla MÖ 44 = −43, MS 14 = 14; fark 14 − (−43) = 57 yıl. Saf toplamanın verdiği 58, olmayan sıfır yılını da saymış olur."
    }
  ],
  "next": [
    {
      "href": "ay-evreleri.html",
      "title": "Ay Evreleri, Tutulmalar ve Mevsimler",
      "why": "Takvimlerin dayandığı iki saati gökte izle: sinodik ile yıldızıl ayın farkı, tutulmalar ve mevsimleri eksen eğikliğinin yarattığı."
    },
    {
      "href": "karsilastirmali-dinler-tarihi.html",
      "title": "Karşılaştırmalı Dinler Tarihi: Tanımlar, Gelenekler, Kutsal Metinler, Sayılar",
      "why": "Takvimlerin dinî bayramlarla bağı: güneş, ay ve ay-güneş takvimli bayramlar, ay yılının mevsimler içinde kayması ve din biliminin yöntemi."
    },
    {
      "href": "arkeoloji-ve-tarihleme.html",
      "title": "Arkeoloji ve Tarihleme: Stratigrafi, Radyokarbon, Ağaç Halkaları, Seriasyon",
      "why": "Yazılı takvimin ulaşamadığı geçmiş: stratigrafiyle sıra, radyokarbon ve IntCal20 kalibrasyonuyla yaş, ağaç halkalarıyla yıl yıl kronoloji."
    },
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar: Minard, Snow, Nüfus Tahminleri ve Kaynak Eleştirisi",
      "why": "Belgedeki tarihi okuduktan sonra belgenin kendisini tart: Minard'ın 1812 haritası, Snow'un kolera verisi ve kaynak eleştirisi."
    }
  ],
  "sources": [
    {
      "title": "TDV İslâm Ansiklopedisi · Takvim",
      "url": "https://islamansiklopedisi.org.tr/takvim",
      "note": "Osmanlı malî yılı: 1677 fermanı, 1 Mart yılbaşı ve Hicrî yılla bir tutulan yıl sayısından doğan sıvış yılları (1255, 1288, 1321)."
    },
    {
      "title": "Wikipedia · Gregorian calendar",
      "url": "https://en.wikipedia.org/wiki/Gregorian_calendar",
      "note": "Trento Konsili, Lilius'un önerisi, Clavius'un rolü, 24 Şubat 1582 tarihli Inter gravissimas ve 4 → 15 Ekim 1582 geçişi (İngilizce)."
    },
    {
      "title": "Wikipedia · Adoption of the Gregorian calendar",
      "url": "https://en.wikipedia.org/wiki/Adoption_of_the_Gregorian_calendar",
      "note": "Ülke ülke geçiş tarihleri ve haftanın günleri: Fransa, Britanya, İsveç'in 30 Şubat'ı, Rusya, Yunanistan ve Osmanlı/Türkiye (İngilizce)."
    },
    {
      "title": "Wikipedia · Julian day",
      "url": "https://en.wikipedia.org/wiki/Julian_day",
      "note": "Scaliger'in 1583'teki 7980 yıllık dönemi, adının kökeni, JGN 0'ın Jülyen ve Gregoryen karşılıkları ve dönüşüm formülleri (İngilizce)."
    },
    {
      "title": "TBMM · 698 sayılı Takvimde tarih mebdeinin tebdili hakkında kanun",
      "url": "https://www5.tbmm.gov.tr/tutanaklar/KANUNLAR_KARARLAR/kanuntbmmc004/kanuntbmmc004/kanuntbmmc00400698.pdf",
      "note": "Kanunun taranmış metni: beş madde, altındaki Rumî ve Hicrî tarih, Resmî Ceride 2 Ocak 1926, sayı 260."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Belgenin tarihi": {
      "at": 900,
      "question": "Üst iki cetvel 26’yı gösterirken alt cetvelde hangi gün var? Üç kayıt arasında kaç gün geçti?",
      "description": "Rumî ve Gregoryen satırlarında 26, Jülyen satırında 13 çerçevenin içinde. Tarihlerin üçü de aynı güne karşılık geliyor."
    },
    "Ertesi gün": {
      "at": 900,
      "question": "Ertesi güne geçince cetvellerde hangi sayılar çerçeveye geldi? Birer gün eklemek aradaki farkı nasıl etkiledi?",
      "description": "İlk iki satırda 27, üçüncüde 14 yazıyor. Her satırın günü bir arttı. Gregoryen ve Jülyen tarihlerinin gün numaraları arasında yine on üç fark var."
    }
  },
  "reading": {
    "question": "4 Ekim’de yatıp 15 Ekim’de uyanırsan kaç gece uyumuş olursun?",
    "intro": "1582’de İspanya’da bir günlüğün iki ardışık sayfasında bu tarihleri görebilirdin. Arada sayfa koparılmış mı? Bunu anlamak için önce aynı günü iki takvimde bulalım.",
    "lens": "Çerçeveye gelen üç tarihi bir sütun gibi oku. Ertesi güne geçtiğinde değişen sayılarla değişmeyen farkı ayrı ayrı izle.",
    "practice": "Takvimi değiştiren bir şehirde geceyi geçir",
    "takeaway": "Bir belgedeki tarihi okurken önce yeri ve o sırada kullanılan takvimi bul. İki kaydı ortak bir gün sayacına taşı. Aradan geçen süreyi bu sayaçta ölçebilir, haftanın günleriyle hesabını sınayabilirsin."
  }
};
