window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yazilim-muhendisligi"] = {
  "predict": "Sarı kutudaki değişiklik hangi ekranlara doğrudan, hangilerine başka bir parça üzerinden ulaşır? Giriş ekranını da sınaman gerekir mi?",
  "transfer": {
    "prompt": "Kütüphanede ödünç alma süresi 14 gün. İlk gecikme bildirimi 15. günde gitmeli. Gönderim hizmeti çalışıyor. Hangi üç günde ne beklediğini ve bir kitabın iki kez bildirilmediğini nasıl denetleyeceğini yaz.",
    "answer": "13. ve 14. günlerde bu kitap için bildirim beklemem. 15. günde bir tane beklerim. Aynı günlük işi yeniden çalıştırıp kitap ve ödünç kaydı için toplam sayının yine bir kaldığını kontrol ederim. Hizmetin açık olması bu üç koşulu sınamaz."
  },
  "slug": "yazilim-muhendisligi",
  "title": "Yazılım Mühendisliği: Kodun Ötesindeki Zanaat",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "M053 bileti kasada satılıyor ama kapıda okunmuyor. Değişikliği iki koldan izle, sonra gece yarısındaki hatayı ortaya çıkaran testi kur.",
  "hook": "Fiş doğru basıldıysa müzenin kapısı neden açılmadı? Bu sabah müze biletlerinin başına bir M eklendi. İlk ziyaretçinin elinde M053 yazılı bir fiş var. Kasiyerin ekranında satış başarılı görünüyor. Kapıdaki görevli aynı numarayı bulamıyor. İlk hangi iki kaydı yan yana koyarsın?",
  "bigIdea": "Fişteki numara doğru kalırken kayıt son üç karakteri saklamış olabilir. Okuyucu M053 ararken listede 053 bulur. Parçaları ayrı ayrı çalıştırmakla, aynı bileti satıştan girişe kadar izlemek farklı soruları yanıtlar.",
  "story": [
    "Terim bir kışkırtma olarak doğdu. 1968 Ekim'inde NATO Bilim Komitesi, Almanya'nın Garmisch kasabasında elli kadar uzmanı topladı. Toplantının başlığına o günlerde pek bilinmeyen 'yazılım mühendisliği' sözü konmuştu; başlık Friedrich L. Bauer'e bağlanır ve toplantının raporu adın bile bile kışkırtıcı seçildiğini yazar: köprü yapan mühendisler gibi hesaplı, ölçülü ve sorumlu çalışmayı yazılımda henüz kimse beceremiyordu. O toplantıdan bugüne kalan bir deyim de var: <strong>yazılım krizi</strong>. Projeler bütçesini aşıyor, gecikiyor, teslim edildiğinde de beklenen işi görmüyordu. Söz büsbütün yeni değildi: ACM başkanı Anthony Oettinger 1966'da üyelere yazdığı bir mektupta kullanmıştı; aynı yıllarda MIT'de Apollo uçuş yazılımı üzerinde çalışan, sonra o ekibin başına geçen Margaret Hamilton da işine 'yazılım mühendisliği' diyordu, yapılan iş donanım mühendisliği kadar ciddiye alınsın diye.",
    "Krizin en ünlü anatomisini Fred Brooks yazdı. IBM'in OS/360 işletim sistemi projesini yönetmiş, geciken projeye adam ekledikçe daha da geciktiğini görmüştü. 1975'te yayımladığı <em>The Mythical Man-Month</em> (Efsanevi Adam-Ay) bu gözlemi bir yasaya çevirdi: 'Geç kalmış bir yazılım projesine insan eklemek onu daha da geciktirir.' Nedeni basit aritmetikti: n kişilik bir ekipte n(n−1)/2 iletişim yolu vardır; beş kişide 10, yirmi kişide 190. Yeni gelenlerin eğitimi ve çoğalan konuşmalar, eklenen iş gücünü yer. 1970'te Winston Royce'un yayımladığı bir makale, gereksinimden işletime uzanan yedi sıralı aşamayı çizmişti. Makalede 'şelale' sözcüğü geçmez; ad sonradan takıldı. Daha ironik olan, Royce'un bu düz akış için aynı makalede 'risklidir ve başarısızlığa davet çıkarır' demesi, aşamalar arasında geri dönüşler ve işin iki kez yapılmasını (önce bir deneme sürümü) önermesidir. Yıllarca yalnızca ilk şema hatırlandı, uyarı unutuldu.",
    "Biletteki harf neden bir yazılım sorusu olsun? Kayıt ekibi yıllar önce numarayı üç basamakla saklamış olsun. Tasarım ekibi bilete müzeyi belirten bir harf ekleyince kasa doğru metni basar, okuyucu da kâğıttaki dört karakteri doğru okur. Sorun iki ekibin numara derken farklı şeyler anlamasında. Ortak bir örnek seçip hangi karakterlerin korunacağını yazmak bu anlaşmayı sınanabilir kılar.",
    "Böyle bir hatayı düzelttiğinde örneği de sakla. Yeni sürüm eski biletleri hâlâ tanıyor mu? M053 ile N053 birbirine karışıyor mu? Bir sonraki değişiklikte bu soruları yeniden sorabilmek, bugün verdiğin kararı gelecekteki ekibe aktarır. Buna gerileme testi denir."
  ],
  "core": [
    {
      "heading": "Önce değişikliğin sınırını bul",
      "body": "Dünkü sürümde bir biletin 053 olarak basıldığını ve okunduğunu biliyorsun. Bugün hangi satırlar değişti? Sürüm denetimi, iki kaydın ayrıldığı noktayı ve sonradan eklenenleri bulmanı sağlar. İki ekip aynı kuralı farklı dosyalarda değiştirdiyse dosyalar sorunsuz birleşebilir. Yine de birlikte çalıştıklarını denemelisin.",
      "formula": "önde = |ata(HEAD) − ata(öteki)|<br>geride = |ata(öteki) − ata(HEAD)|<br>satır: bizimki = taban ise onlarınki; onlarınki = taban ise bizimki; ikisi de ayrı ayrı değiştiyse çakışma",
      "formulaNote": "ata(x), x'ten ebeveyn oklarını izleyerek ulaşılan commit'lerin kümesidir (x dahil). Oklar hep geçmişe baktığı için döngü oluşamaz: geçmiş yönlü ve çevrimsiz bir graftır. Sayfa önde ve gerideyi iki ayrı yoldan sayar ve ikisinin tuttuğunu gösterir.",
      "more": "Sürüm geçmişini dallar üzerinden oku",
      "further": [
        "Git'te her <strong>commit</strong>, dosyaların o anki tam fotoğrafı artı 'ebeveyn' commit'inin kimliğidir. Kimlik, içeriğin SHA-1 özetinden türeyen 40 karakterlik bir onaltılık sayıdır (yeni depolarda SHA-256 da seçilebilir); tek bir harf değişse kimlik değişir. Her commit ebeveyninin kimliğini de içerdiğinden eski bir commit'i değiştirmek ondan sonraki bütün kimlikleri değiştirir; geçmişle fark edilmeden oynanamaz. Bir <strong>dal</strong> yalnızca bir commit'i gösteren hareketli bir etikettir. Birleştirirken üç durum vardır. HEAD öteki ucun atasıysa etiketi kaydırmak yeter (<strong>ileri sarma</strong>). Dallar ayrışmışsa ortak ataların en yenisi, yani <strong>birleştirme tabanı</strong> bulunur ve dosyanın üç hâli karşılaştırılır; sonuç iki ebeveynli bir commit'tir. İki yan aynı satırı farklı değiştirdiyse hangi niyetin geçerli olduğunu yalnız insan söyleyebilir: çakışma. Sayfadaki model bu kuralı dört satırlık bir dosyada satır satır uygular ve kimlikleri 32 bitlik bir özetten üretir; gerçek Git komşu satırlara da bakan bir fark algoritması kullanır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir işlem için beklenen sonucu yaz",
      "body": "Yeni kuralı yazıya dök. M053 basıldığında kayıtta da M053 tutulmalı ve okuyucu o kaydı bulmalı. Bir parçanın çıktısı diğerinin girdisidir. Bu ikisinin anlaşmasına <strong>arayüz sözleşmesi</strong> denir. Satış işlevinin çalıştığını görmek ayrı, numaranın bütün yol boyunca korunduğunu doğrulamak ayrıdır.",
      "formula": "Kapsama = denenen öğe sayısı / toplam öğe sayısı<br>Mutasyon skoru = yakalanan değişiklik sayısı / denenen değişiklik sayısı",
      "formulaNote": "Atölyedeki üçgen işlevinde 37 küçük değişiklik deneniyor. Beklenen sonucu kontrol etmeyi bıraktığında aynı satırlar çalışmaya devam eder. Değişikliği ayırt eden bir karşılaştırma kalmaz.",
      "more": "Dal kapsamı ve küçük kod değişiklikleriyle testleri sınama",
      "further": [
        "M053 için yalnızca fişin basıldığını doğruladın. Numarayı üç karaktere indiren bir değişiklik bu testten geçebilir. Bu kez kayda yazılan numaranın M053 olduğunu da doğrula. İki test aynı satırları çalıştırsa bile ikinci testin yakalayabileceği bir fark var. <strong>Kapsama</strong> hangi satırların ya da koşul sonuçlarının denendiğini ölçer. <strong>Mutasyon testinde</strong> programın her seferinde küçük bir noktası değiştirilir. Testlerden biri bu değişikliği fark ederse o sürüm yakalanmış sayılır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sınırdaki tek dakikayı dene",
      "body": "Bir satışın hangi güne ait olduğunu belirleyen kuralı düşün. “Gece yarısından sonra” ile “gece yarısından itibaren” günün neredeyse tamamında aynı sonucu verir. Tam 00.00’da ayrılırlar. <strong>Sınır değeri</strong> testinde sınırın kendisini ve hemen iki yanını bu yüzden birlikte seçersin."
    },
    {
      "heading": "Düzeltmeye ne kadar süre ayırmalı?",
      "body": "Kapıdaki deneme için hem okuyucu hem örnek kayıt hazır olmalı. İki çalışma aynı anda başlarsa erken biten ekip diğerini bekler. Teslim gününü belirlerken aynı anda yürüyen süreleri üst üste ekleme. Bitişi belirleyen en uzun bağımlı görev zincirini, yani <strong>kritik yolu</strong> ara.",
      "formula": "μ = (a + 4m + b)/6,  σ = (b − a)/6<br>μ<sub>proje</sub> = Σμ<sub>i</sub>,  σ<sub>proje</sub> = √(Σσ<sub>i</sub>²)<br>P(T ≤ hedef) ≈ Φ((hedef − μ<sub>proje</sub>)/σ<sub>proje</sub>)",
      "formulaNote": "a, m, b gün cinsinden; Φ standart normal dağılımın birikimli işlevi. Bağımsızlık gerçek projelerde çoğu kez bozulur: aynı yanlış anlama birkaç görevi birden uzatır, o zaman gerçek σ bu formülün verdiğinden büyüktür.",
      "more": "Üç süre tahminiyle altı görevlik planı kur",
      "further": [
        "'Bu iş kaç gün sürer?' sorusuna tek sayıyla cevap veren kişi çoğu zaman en olası süreyi söyler. Oysa işler erken bitmekten çok geç biter: iyimser süre a ile en olası süre m birbirine yakın, kötümser süre b uzaktadır. <strong>Üç noktalı tahmin</strong> bu çarpıklığı hesaba katar: m'ye dört, uçlara birer ağırlık verir. Görevler art arda yapılıyor ve süreleri birbirinden bağımsızsa ortalamalar da varyanslar da toplanır; standart sapmalar değil. Bu yüzden benzer büyüklükte görevlerde toplamın belirsizliği görev sayısının kareköküyle büyür; uzun bir zincirde tek tek sapmalar birbirini kısmen götürür. Sayfadaki altı görevde en olası sürelerin toplamı 31 gün, ortalama ise 35,33 gündür; 31 günde bitirme olasılığı Monte Carlo ölçümünde yalnızca %16,3 çıkar. Formülün iki varsayımı var: σ = (b − a)/6 bir yaklaşımdır (beta-PERT dağılımının gerçek varyansı (μ − a)(b − μ)/7'dir) ve toplamın normal dağıldığı kabulü altı görevle kabadır. Sayfa ikisinin de bedelini ölçülen değerin yanına yazar.",
        "Altı iş sırayla yapılıyor. İyimser, en olası ve kötümser süreler gün cinsinden şöyle verilmiş. Gereksinim (2, 4, 8), tasarım (3, 5, 10), kodlama (6, 10, 22), birim testi (3, 6, 14), bütünleştirme (2, 4, 12), yayın (1, 2, 5). Süreleri bağımsız kabul et. Beklenen toplamı ve standart sapmayı bul. 31 gün ya da 38 gün sözü vermek hangi olasılığı göze almak demek?",
        "Her görev için μ = (a + 4m + b)/6. Gereksinim: (2 + 16 + 8)/6 = 4,33 gün. Ötekiler aynı yolla 5,5; 11,33; 6,83; 5 ve 2,33 gün. Toplam: μ = 212/6 = 35,33 gün. En olası sürelerin toplamı ise 4 + 5 + 10 + 6 + 4 + 2 = 31 gündür: ortalama, kötümser uçlar uzakta olduğu için 4,33 gün daha uzundur.",
        "Her görev için σ = (b − a)/6: sırasıyla 1; 1,17; 2,67; 1,83; 1,67 ve 0,67 gün. Bağımsız sürelerde varyanslar toplanır: σ² = (36 + 49 + 256 + 121 + 100 + 16)/36 = 578/36 = 16,06 gün². Buradan σ = 4,01 gün. Sapmaları doğrudan toplasaydın 9 gün bulur, belirsizliği iki katından fazla abartırdın.",
        "Toplamı normal dağılımlı say. Hedef 38 gün için z = (38 − 35,33)/4,01 ≈ 0,666 ve Φ(0,666) ≈ 0,747: projenin 38 günde bitme olasılığı yaklaşık %74,7'dir. Dört projeden biri bu tarihi kaçırır.",
        "Aynı hesabı 31 gün için yap: z = (31 − 35,33)/4,01 = −1,08 ve Φ(−1,08) ≈ 0,14. Herkesin 'en olası' dediği sürelerin toplamı, yedi projeden ancak birinde tutar. %80 güven için μ + 0,84σ = 35,33 + 3,37 ≈ 38,7 gün söz vermek gerekir.",
        "Sayfada sına: varsayılan ayarda kartlar PERT 35,33 ve 4,01; 'PERT + normal yaklaşım %74,7' yazar. 20.000 koşuluk Monte Carlo ölçümü %73,9, 31 gün için %16,3, %80 güvenli süre için 38,9 gün verir; ölçülen σ 4,27 gündür. Farkın kaynağı benzetim değil, σ = (b − a)/6 kuralının ve normal eğrinin yaklaşık oluşudur.",
        "Bağımsız görevler için beklenen toplam süre 35,33 gün, standart sapma 4,01 gündür. Yaklaşık modele göre 38 günde bitme olasılığı %75, 31 günde bitme olasılığı %14’tür. Benzetimde yaklaşık %73,9 ve %16,3 gözlenir. En olası görev sürelerini toplamak, projenin o tarihte bitme olasılığını vermez.",
        "Tek başına yazdığın bir programda bütün bilgi kafandadır. İkinci kişi gelince bir iletişim yolu açılır; üçüncüde üç, onuncuda kırk beş. Madalyonun öteki yüzünü Melvin Conway 1968'de yayımladı: bir kurumun tasarladığı sistem, o kurumun iletişim yapısının kopyası olur. Bu gözlem bugün 'Conway yasası' diye anılır. Sayfa, Brooks'un gözlemini sınanabilir bir <strong>öğretim modeline</strong> çevirir: n kişilik ekibe bugün k kişi eklenir; herkes zamanının c kadarını her bir iş arkadaşıyla eşgüdüme harcar; yeni gelen r gün boyunca doğrusal hızlanır ve bu sürede eski ekipten e kişilik emek alır. Hızın zamana göre integrali kalan işe eşitlendiğinde bitiş günü çıkar. Kalan iş azsa proje, yeni gelenler daha alışırken biter: eğitim yükü ödenmiş, karşılığı alınamamıştır. Bu bir ölçüm değil, bir düşünme aracıdır: katsayılar uydurmadır, iş kusursuz bölünebilir sayılır; Brooks da kendi yasasını aşırı bir basitleştirme diye niteler.",
        "yol = n(n − 1)/2;  N = n + k;  verim = 1 − c·(N − 1)<br>t &lt; r: hız = verim·[(n − e·k) + k·t/r];  t ≥ r: hız = verim·N<br>∫<sub>0</sub><sup>T</sup> hız dt = R",
        "R kalan iş (kişi-gün), T bitiş (gün). Alışma içinde biten iş için integral ikinci derece bir denklem verir: verim·[(n − e·k)T + kT²/(2r)] = R. Varsayılan katsayılarla (n = 5, k = 3, r = 15 gün, e = 0,5, c = %2) başa baş noktası R ≈ 78 kişi-gündür."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Düzeltme nerede bekliyor?",
      "body": "Bir ekip kodu bir saatte değiştirse bile kapıdaki deneme ertesi haftaya kalabilir. Başladığın iş sayısıyla gerçekten tamamladığın iş sayısını ayır. Uzun dönemde girişle çıkış dengeliyse aynı hızla iş bitiren iki ekipten daha çok işi açık tutan ekipte ortalama bekleyiş daha uzun sürer.",
      "formula": "L = λ · W<br>sütun hızı = μ / [1 + s·(k − 1)]<br>hız ≥ λ için: k ≤ 1 + (μ/λ − 1)/s",
      "formulaNote": "λ iş/gün, W gün, L iş. Son satır kaba bir eşiktir (bloke olmayı saymaz): varsayılan ayarda Geliştirme için 1 + (1,2/0,7 − 1)/0,1 ≈ 8,1. Benzetim bunu doğrular: sınır 8'de pano zar zor kararlıdır, sınır 9'da kuyruk durmadan büyür ve durum satırı nedenini yazar. Sınırsız ve kayıpsız durumda kuram kapalı biçimlidir: W = Σ 1/(μ<sub>i</sub> − λ).",
      "more": "İş sayısı, çıkış hızı ve çevrim süresi",
      "further": [
        "Bir panoya günde ortalama λ iş giriyor, her iş içeride ortalama W gün kalıyorsa içeride ortalama L = λW iş bulunur. <strong>Little yasası</strong> bir sayım özdeşliğidir: işlerin içeride geçirdiği günleri bir kez iş iş, bir kez gün gün toplarsın. Bu yüzden geliş ya da işlem sürelerinin dağılımı hakkında hiçbir şey varsaymaz; yalnız uzun dönem ortalamalarının var olmasını ister. Çıktı hızı sabitken eldeki işi (<strong>WIP</strong>) yarıya indirmek teslim süresini yarıya indirir. WIP sınırı buna bir ek yapar: sayfanın modelinde bir sütun aynı anda k iş yürütürse işler arası gidip gelme yüzünden hızı μ/[1 + s·(k − 1)] olur. Bu <strong>geçiş kaybı</strong> s bir öğretim varsayımıdır. Sınır yoksa ve hız λ'nın altına düşerse biriken iş hızı daha da düşürür; modelin kararlı durumu kalmaz. Bu modelde s = 0 ise sınırın teslim süresine faydası yoktur; bekleyiş yalnızca panodan Hazır kuyruğuna taşınır. Sınır fazla sıkıysa da bitmiş iş devredilemez, sütunlar birbirini bloke eder."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Bir değişikliği geçmişte bul, ardından kasada ve kapıda dene. Son iki deneyde düzeltmenin hangi ekibi beklediğini ve aynı anda kaç işi açık tutmanın yararlı olduğunu araştır.",
    "experiments": [
      {
        "title": "İleri sarma, üç yollu birleştirme, rebase",
        "predict": "İki ekip aynı başlangıçtan ayrılıp farklı satırlara birer kayıt ekledi. Birleşmeden sonra iki ekibin eski kayıtları hangi yöntemde aynı kimlikle kalır?",
        "do": "01 · Sürüm denetimi sekmesinde <strong>Hazır: ileri sarma</strong>'ya, sonra <strong>Öteki dalı birleştir (merge)</strong>'e bas. <strong>Depoyu sıfırla</strong> ve yeniden birleştir. Son olarak <strong>Hazır: rebase</strong>'e, ardından <strong>Öteki dalın ucuna taşı (rebase)</strong>'e bas. Her adımda 'Ölçülen: boyalı grafik yürüyüşü' ile 'Erişilebilen / toplam commit' kartlarını oku.",
        "observe": "İleri sarmada önce 0 önde · 2 geride; birleştirince main etiketi 34d0b8b'den 30267f4'e kayar, sayaç 4 / 4 kalır. Varsayılan depoda 1 önde · 1 geride, taban 34d0b8b; birleştirince içi boş halkalı 5e4d7a3 doğar, sayaç 5 / 5, okuma 2 önde · 0 geride olur. Rebase hazırında 2 önde · 1 geride; taşıyınca 3730df1 → 157e153, 30267f4 → 9ebd18f, sayaç 5 / 7 · 2 erişilemez.",
        "explain": "İleri sarmada yapılacak tek iş etiketi kaydırmaktır. Ayrışmış dallarda tablo satır satır karar verir: 2. satırı yalnız özellik, 3. satırı yalnız main değiştirmiştir, ikisi de korunur. Birleştirmeden sonra main iki commit öndedir: kendi commit'i ve yeni birleştirme commit'i. Rebase dosyada aynı sonucu verir ama kimlik ebeveyne de bağlı olduğundan iki commit yeniden yazılır; eskileri grafikte soluk, sahipsiz kalır. <strong>Hazır: çakışma</strong> ile dördüncü durumu da gör: 2. satırın üç sütunu da farklıdır, Sonuç '?' yazar."
      },
      {
        "title": "Yüzde yüz kapsama, yüzde sıfır güvence",
        "predict": "Aynı beş girdiyi kullanıp bu kez yalnız programın çalıştığını denetle. Kaç satırdan geçtiğin ve kaç hatayı yakaladığın birlikte değişmek zorunda mı?",
        "do": "Test ve kapsama bölümünde <strong>Testleri sıfırla</strong> ile başla. Beş testin sonuçlarını oku. <strong>Aynı beş test · sonucu denetleme</strong> düğmesine bas. Ardından sınır değerlerini ekle. T6, T7 ve T11’i de seçip her adımda mutasyon skorunu ve koşul kapsamasını karşılaştır.",
        "observe": "İlk beş test 37 değişikliğin 29’unu yakalar. Sonucu denetlemezsen bu sayı sıfıra düşer. İki durumda da sekiz dal sonucunun sekizi görülür. Sınır değerleriyle 32, son üç testle 37 değişiklik yakalanır. Son durumda 22 koşul sonucunun 20’si denenmiştir.",
        "explain": "Örneğin üç eşit kenarlı bir üçgeni yalnızca geçerli bir üçgen olarak denetlersen türün yanlış yazıldığını göremezsin. Diğer yandan 37 değişikliğin tamamını yakalamak, yazılabilecek her hatayı yakalayacağını garanti etmez. Sayı, seçtiğin hata örneklerine bağlıdır."
      },
      {
        "title": "Aynı üç kişi bir projeyi geciktirir, ötekini kurtarır",
        "predict": "Ekibe üç kişi katılıyor. Alışma süresini hesaba kattığında hangi büyüklükteki işte teslim tarihinin gecikmesini beklersin?",
        "do": "03 · Tahmin ve ekip dinamiği sekmesinin alt yarısında <strong>Hazır: son düzlükte ekle</strong>'ye bas, 'Kimse eklenmezse bitiş' ile 'Seçili eklemeyle bitiş' kartlarını oku. Sonra <strong>Hazır: erken ekle</strong>. Ardından Kalan iş kaydırıcısını önce 70, sonra 80 kişi-güne getir.",
        "observe": "İletişim yolu kartı hep 5 kişi: 10 → 8 kişi: 28 der. 60 kişi-günde 13,04 gün 14,18 güne uzar ('Eklemek geciktiriyor: 3 kişiyle bitiş 1,14 gün uzuyor'), en erken bitiren ekleme k = 0'dır ve grafikteki on noktanın hepsi kesikli çizginin üstündedir. 300 kişi-günde 65,22 gün 49,23 güne iner. 70'te hâlâ zarar var (15,22 → 15,8 gün), 80'de kâr başlar (17,39 → 17,25 gün).",
        "explain": "Eklemenin bedeli peşindir: verim %92'den %86'ya düşer ve alışma boyunca eski ekipten işe 3,5 kişilik emek kalır. Kazancı ise sonradan gelir. 60 kişi-günlük iş, yeni gelenler daha alışırken biter. İki bitiş süresini eşitlersen R/4,6 = 15 + (R − 64,5)/6,88, buradan R ≈ 78 kişi-gün çıkar; kaydırıcıdaki 70 ile 80 bu eşiğin iki yanıdır. Sayıların hepsi senin seçtiğin katsayılara bağlıdır: bu bir öğretim modelidir, ölçülmüş bir yasa değil. Gerçek projelerde iş çoğu zaman böyle kusursuz bölünmez."
      },
      {
        "title": "WIP sınırı ne zaman işe yarar?",
        "predict": "İşler arasında geçiş zaman almıyorsa aynı anda açık tutulan iş sayısını azaltmak, tamamlanan iş sayısını her zaman artırır mı?",
        "do": "04 · Akış sekmesinde <strong>Hazır: sınırsız, kayıpsız</strong>'a bas. Geçiş kaybı %0'da kalsın; üç WIP sınırını 3'e indir. <strong>Panoyu sıfırla</strong> (sınır 3, kayıp %10). Üç sınırı önce 6'ya, sonra 9'a çıkar. Son olarak <strong>Hazır: sınırsız, kayıplı</strong>'ya bas. Her adımda 'Ortalama teslim süresi W' ve 'Little yasası' kartlarını oku.",
        "observe": "Sınırsız, kayıpsız: W 4,49 gün; kuram kartı W = 4,5 gün · L = 3,15 der. Kayıpsız, sınır 3: 4,51 gün; yalnız yer değişir (Hazır kuyruğu 0,21 + pano 2,92). Varsayılan: 6,4 gün, L 4,46 iş, Little kartı 4,46 ile 4,46. Sınır 6: 11,24 gün. Sınır 9: durum satırı 'Kararsız' der ve nedenini yazar: Geliştirme sınırına dayandığında hızı 0,667 iş/gün, λ = 0,7'nin altında; pencerede 27.000 iş gelir, 26.040 iş biter. Sınırsız, kayıplı: çıktı hızı 0,01 iş/gün, L ve W yerine 'kararlı değer yok', Little 'uygulanamaz'.",
        "explain": "Dört kararlı ayarın dördünde de çıktı hızı × W ile L iki ondalığa kadar tutar: Little yasası dağılım sormaz. Sınırın faydası yalnız geçiş kaybından gelir: kayıp yokken 4,49 ile 4,51 gün arasında fark yoktur. Kayıp varken sınır 6 sütunları daha çok işe böler, süre uzar; sınır 9'da Geliştirme'nin hızı 1,2/1,8 ≈ 0,667 iş/güne iner (karttaki kaba eşik: k ≤ 8,1). Sınır kalkınca biriken iş hızı düşürür, düşen hız işi biriktirir: kararlı durum kalmaz. Kapasite geliş hızına yaklaştıkça sayılar tohumla oynar (ilk on tohumda sınır 1'de 10,5 ile 14,8, sınır 8'de 32 ile 77 gün); orada tek koşuya güvenme."
      }
    ]
  },
  "wow": [
    {
      "title": "Kırk beş dakikada 440 milyon dolar",
      "body": "Temmuz 2012'nin son günlerinde Knight Capital, emir yönlendirme yazılımının yeni sürümünü sekiz sunucusuna sırayla yükledi; biri atlandı. O sunucuda, ABD borsa denetçisi SEC'in raporuna göre 2003'ten beri kullanılmayan eski bir emir işlevi duruyordu; yeni sürümün başka anlamda kullandığı bayrak onu uyandırdı. 1 Ağustos'ta piyasa açılır açılmaz sunucu durmadan emir gönderdi; kırk beş dakikada 154 hissede yaklaşık dört milyon işlem gerçekleşti. Şirket zararını 440 milyon dolar olarak açıkladı (SEC'in rakamı 460 milyonu aşar) ve ancak günler içinde bulunan 400 milyon dolarlık yatırımla ayakta kaldı. Yeni kod doğruydu; ölü kodu silmeyen ve dağıtımı elle yapan süreç değildi."
    },
    {
      "title": "Ay'a inerken alarm çalan bilgisayar",
      "body": "20 Temmuz 1969'da Apollo 11'in iniş aracı Ay yüzeyine yaklaşırken bilgisayar '1202' ve '1201' alarmları verdi: randevu radarının elektroniği, o an gereği olmadığı hâlde bilgisayara durmadan sinyal yağdırıyor, işlemci zamanının onda birinden fazlasını çalıyordu. MIT'de yazılan uçuş yazılımı işleri önceliğe göre sıralıyordu (bu tasarım Hal Laning'indi); iş kuyruğu taşınca bilgisayar kendini yeniden başlattı, düşük öncelikli işleri bıraktı ve iniş hesaplarını kaldığı yerden sürdürdü. Armstrong ve Aldrin indi. Uçuş yazılımı ekibinin başındaki Margaret Hamilton 2016'da Başkanlık Özgürlük Madalyası aldı."
    },
    {
      "title": "İki ayrı bilet, tek kayıt",
      "body": "M053 ve N053 kodlarını yalnız son üç karakterleriyle saklarsan iki satışın kaydında da 053 yazarsın. İki satışı ayrı ayrı denediğinde her biri başarılı görünebilir. İkisini arka arkaya yapıp birini iptal et. Öteki biletle kapının hâlâ açıldığını sınamak, tek işlemle görünmeyen bir hatayı ortaya çıkarabilir."
    }
  ],
  "worked": {
    "title": "İki başarılı testin kaçırdığı satış",
    "prompt": "Rapor 1 Mayıs’a tam 00.00’da geçmeli. Yazılım günü yalnız saat 00.00’ı geçince değiştiriyor. 23.59 ve 00.01 testleri geçti. Üçüncü testin ne olur?",
    "steps": [
      "23.59’da iki kural da 30 Nisan’ı seçer. Bu satış için rapor doğru görünür.",
      "00.01’de iki kural da 1 Mayıs’ı seçer. İkinci başarılı test de kuralları birbirinden ayırmadı.",
      "Tam 00.00’ı dene. Yeni gün başlamıştır ama saat henüz 00.00’ı geçmemiştir. Fişteki tarihle raporun tarihini ayrı ayrı oku."
    ],
    "result": "Rapor bu satışı 30 Nisan’a yazıyor. “Saat 00.00’a eşit veya daha geç” kuralına dönüp üç testi de yeniden çalıştır. Böylece dünkü son satışı da koruduğunu sınarsın."
  },
  "misconceptions": [
    {
      "myth": "Bir hatayı sonradan düzeltmek her projede 100 kat pahalıdır.",
      "truth": "Yön doğru, sayı değil. Bu eğilimi sayıya döken Barry Boehm'dur: 1981 tarihli <em>Software Engineering Economics</em> kitabında derlediği proje verilerine dayanarak, 2001'de Victor Basili ile birlikte, teslimden sonra bulunan bir hatayı düzeltmenin büyük projelerde gereksinim aşamasındakinin çoğu kez 100 katına, küçük ve kritik olmayan projelerde ise 5 katı dolayına mal olduğunu yazdı. Oran bir doğa sabiti değil, projenin büyüklüğüne ve değişikliğin ne kadar kolay geri alınabildiğine bağlı bir gözlemdir."
    },
    {
      "myth": "Proje gecikiyorsa daha çok programcı almak işi hızlandırır.",
      "truth": "Brooks yasası tersini söyler: yeni gelenler eğitilmeli, iletişim yolları n(n − 1)/2 ile büyür; beş kişiye üç kişi eklemek on yolu yirmi sekize çıkarır. Sayfadaki öğretim modelinde aynı üç kişi 60 kişi-günlük işi 1,14 gün geciktirir, 300 kişi-günlük işi 15,99 gün kısaltır: belirleyici olan, işin alışma süresinden uzun sürüp sürmeyeceğidir. Brooks'un cümlesi de zaten geç kalmış projeler içindir ve bir ölçüm değil, bir uyarıdır."
    },
    {
      "myth": "Bütün testler geçiyor ve kapsama %100; demek ki kod sağlam.",
      "truth": "Test yalnızca denediğin girdileri sınar; kapsama da yalnızca kodun çalıştığını sayar. Sayfada beş test %100 dal kapsamasıyla 37 mutantın sekizini kaçırır, iddiaları kapatınca aynı kapsamayla hiçbirini yakalamaz. Therac-25'in yarış koşulu ancak operatör belirli tuşları belirli bir hızla bastığında ortaya çıkıyordu; sıradan testler bunu hiç görmedi. Geçen testler güven verir, kanıt değil."
    },
    {
      "myth": "Git'te dal açmak dosyaların kopyasını çıkarır.",
      "truth": "Bir dal, tek bir commit'in kimliğini tutan 41 baytlık bir dosyadır; açmak milisaniyeler sürer. Commit'ler ise içeriğin özetiyle adlandırıldığı için aynı dosya yüz dalda da bir kez saklanır. Sayfada <strong>Yeni dal aç ve geç</strong>'e bastığında sayaç değişmez; durum satırı 'Yeni commit oluşmadı' der ve grafiğe yalnızca bir etiket eklenir."
    }
  ],
  "glossary": [
    {
      "term": "Commit",
      "definition": "Git'te dosyaların bir anlık görüntüsü, ebeveyn bağlantısı ve açıklama; 40 karakterlik SHA-1 özetiyle adlandırılır."
    },
    {
      "term": "Birleştirme tabanı (merge base)",
      "definition": "İki dal ucunun ortak atalarından, başka bir ortak atanın atası olmayanı; üç yollu birleştirme iki ucu bu commit'le karşılaştırır."
    },
    {
      "term": "Rebase",
      "definition": "Bir dalın kendine özgü commit'lerini başka bir ucun üstüne sırayla yeniden yazmak; değişiklik aynı kalır, kimlikler değişir."
    },
    {
      "term": "Dal kapsaması",
      "definition": "Testler çalışırken her karar noktasının (if) doğru ve yanlış çıkışlarından kaçının en az bir kez görüldüğünü veren oran; karşılaştırmaları tek tek sayan koşul kapsamasından ayrıdır."
    },
    {
      "term": "Mutasyon skoru",
      "definition": "Koda tek tek eklenen küçük hatalardan (mutantlardan) testlerin yakaladıklarının bütün mutantlara oranı."
    },
    {
      "term": "Üç noktalı tahmin",
      "definition": "Bir görevin süresini iyimser, en olası ve kötümser üç değerle verip ortalamayı (a + 4m + b)/6 ile hesaplayan yöntem."
    },
    {
      "term": "WIP (yürütülen iş)",
      "definition": "Başlanmış ama bitmemiş işlerin sayısı; kanban panosunda sütun başına bir üst sınırla kısıtlanır."
    },
    {
      "term": "Teslim süresi ve çevrim süresi",
      "definition": "Teslim süresi işin gelişinden bitişine, çevrim süresi panoya çekilişinden bitişine kadar geçen zamandır; fark, kuyrukta bekleyiştir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede programlama tek kişilik bir iştir: yaz, çalıştır, gör. Üniversitede yazılım mühendisliği dersi ilk kez başkasının kodunu okumayı, bir <strong>belirtim</strong> (spec) yazmayı ve ona karşı test üretmeyi öğretir. Önkoşul, sonkoşul ve değişmez (invariant) kavramları, bir fonksiyonun 'sözleşmesi' olarak biçimselleşir. Barbara Liskov ve Jeannette Wing'in 1994'teki makalesi bu sözleşmelerin kalıtımda nasıl korunacağını biçimsel bir tanıma bağlar: alt tür önkoşulu sıkılaştıramaz, sonkoşulu gevşetemez. Sayfadaki dört sekme de aynı derslerde karşına çıkar: commit grafiği Ayrık Matematik'in yönlü çevrimsiz grafları ve kısmi sıralamasıdır; kapsama ölçütleri ve mutasyon analizi Yazılım Testi dersinin omurgasıdır.",
      "Tahmin ve akış sekmeleri Olasılık ve İstatistik'e açılır: bağımsız rastgele değişkenlerin toplamında varyansların toplanması, merkezi limit teoremi ve Monte Carlo yöntemi orada ispatıyla görülür. Kanban panosu bir kuyruk ağıdır; Yöneylem Araştırması ve Kuyruk Teorisi dersleri Little yasasını, M/M/1 kuyruğunu ve bloke olan ağları Markov zincirleriyle çözer. Daha ileride <strong>biçimsel yöntemler</strong>, Therac-25 ya da Ariane gibi hataları test ile değil matematiksel ispatla dışlamayı amaçlar; sürücüsüz metro hatlarının ve uçak kontrol sistemlerinin bazı yazılımları bu yolla doğrulanır. Yazılım ekonomisi ve süreç yönetimi, Brooks'un gözlemlerini ölçülebilir modellere çevirmeye çalışır. Ve her yolda aynı soru yürür: değişen bir dünyada, çalışan bir şeyi bozmadan nasıl değiştirirsin?"
    ],
    "topics": [
      "Belirtim ve sözleşmeyle tasarım",
      "Yazılım testi: kapsama ölçütleri ve mutasyon analizi",
      "Sürüm kontrol teorisi (graflar, üç yollu birleştirme)",
      "Olasılık: bağımsız toplamlar ve Monte Carlo",
      "Kuyruk teorisi ve Markov zincirleri",
      "Biçimsel doğrulama ve model denetimi",
      "Yazılım ölçümü ve proje ekonomisi"
    ]
  },
  "quiz": [
    {
      "question": "Kapıda M053 arandığı hâlde kayıt yalnızca 053 saklıyor. Hangi test bu farkı doğrudan gösterir?",
      "options": [
        "Yazıcıdan bir fiş çıktığını saymak",
        "Gün sonundaki toplam satış tutarını denetlemek",
        "Aynı biletin basılan numarasını kayıtla karşılaştırıp girişte okutmak",
        "Sürüm geçmişindeki kayıt sayısını bulmak"
      ],
      "answer": 2,
      "explanation": "Sorun numaranın saklanma biçiminde. Aynı biletin her duraktaki değerini izlersen ilk değiştiği yeri de bulabilirsin."
    },
    {
      "question": "Bir mutant, üçgen eşitsizliği denetimindeki a + b <= c koşulunu a + b < c yapıyor. Aşağıdaki testlerden hangisi bu mutantı yakalar?",
      "options": [
        "(1, 1, 5) → üçgen değil",
        "(1, 2, 3) → üçgen değil",
        "(3, 4, 5) → çeşitkenar",
        "(2, 2, 3) → ikizkenar"
      ],
      "answer": 1,
      "explanation": "İki koşul yalnız a + b = c olduğunda farklı sonuç verir. (1, 2, 3) için 1 + 2 = 3: özgün kod 'üçgen değil' der, mutant bu satırı geçip 'çeşitkenar' döndürür ve test kalır. (1, 1, 5) için 2 < 5 iki sürümde de doğrudur; öteki iki girdide a + b, c'den büyüktür. Sınır hatasını ancak tam sınırda duran girdi yakalar."
    },
    {
      "question": "Bir ekip günde ortalama 0,7 iş bitiriyor ve sistemde ortalama 4,2 iş var. Çıktı hızı değişmeden eldeki iş 8,4'e çıkarsa ortalama teslim süresi ne olur?",
      "options": [
        "6 günde kalır; hız aynı",
        "6 günden 12 güne çıkar",
        "6 günden 8,4 güne çıkar",
        "Sürelerin dağılımı bilinmeden söylenemez"
      ],
      "answer": 1,
      "explanation": "Little yasası: W = L/λ. Önce 4,2/0,7 = 6 gün, sonra 8,4/0,7 = 12 gün. Hız aynı kalırken eldeki iş iki katına çıkarsa her iş içeride iki kat uzun kalır. Yasa bir sayım özdeşliği olduğundan dağılım bilgisi gerekmez; gereken tek şey kararlı uzun dönem ortalamalarıdır."
    }
  ],
  "next": [
    {
      "href": "tasarim-desenleri.html",
      "title": "Tasarım Desenleri: Say, Karşılaştır, Bedelini Gör",
      "why": "Dokuz desen sayfanın içinde gerçekten çalışır: gözlemcileri bağlar, algoritmayı çalışırken değiştirir, sınıfları sayar ve her desenin bedelini görürsün."
    },
    {
      "href": "yoneylem-arastirmasi.html",
      "title": "Yöneylem Araştırması: Doğrusal Programlama, Simpleks ve Kritik Yol",
      "why": "Buradaki tek zincirin ötesi: dallanan bir proje ağında kritik yolu bulur ve zamanında bitme olasılığını sınarsın."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama: Stok, Kalite ve Akış",
      "why": "İşler neden kuyrukta bekler? Aynı soru fabrikada: tohumlu bir benzetimle ölçer, ölçtüğünü kuyruk formülünün yanına koyarsın."
    },
    {
      "href": "siber-guvenlik.html",
      "title": "Siber Güvenlik Laboratuvarı: Şifre, Özet ve Anahtar",
      "why": "Commit kimliklerini üreten özet işlevlerinin temeli: tek bitlik bir değişikliğin özetin yarısını nasıl çevirdiğini kendin ölçersin."
    }
  ],
  "sources": [
    {
      "title": "Frederick P. Brooks · No Silver Bullet (1987)",
      "url": "https://bowringj.people.charleston.edu/classes/csci%20362/docs/No%20Silver%20Bullet%20Essence%20and%20Accidents%20of%20Software%20Engineering.htm",
      "note": "Brooks’un, yazılımın tasarımından doğan karmaşıklıkla araçların yarattığı ek güçlükleri ayırdığı özgün makale (İngilizce)."
    },
    {
      "title": "Wikipedia · Software engineering",
      "url": "https://en.wikipedia.org/wiki/Software_engineering",
      "note": "Terimin 1965-1966'daki ilk kullanımları, 7-11 Ekim 1968 Garmisch konferansı ve yazılım krizi (İngilizce)."
    },
    {
      "title": "Wikipedia · The Mythical Man-Month",
      "url": "https://en.wikipedia.org/wiki/The_Mythical_Man-Month",
      "note": "Brooks yasasının özgün cümlesi, OS/360 deneyimi ve n(n − 1)/2 iletişim yolu hesabı (İngilizce)."
    },
    {
      "title": "Vikipedi · Git (yazılım)",
      "url": "https://tr.wikipedia.org/wiki/Git_(yazılım)",
      "note": "Git'in 2005'te BitKeeper'ın yerine doğuşu ve dağıtık sürüm kontrolünün tasarım hedefleri (Türkçe)."
    },
    {
      "title": "Wikipedia · Little's law",
      "url": "https://en.wikipedia.org/wiki/Little%27s_law",
      "note": "L = λW bağıntısı, dağılımdan bağımsız oluşu ve sonlu gözlem penceresi çekincesi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Ortak bilet biçimi": {
      "at": 500,
      "question": "İlk iki paket hangi modüllere ulaştı? Hangi ekranlara henüz varmadılar?",
      "description": "Kayıt ve Okuma numarayı doğrudan alıyor. Gün sonu, Kasa ve Giriş ekranlarına giden yolların her birinde bir ara modül var."
    },
    "Kayıt modülü": {
      "at": 680,
      "question": "Kayıttan çıkan iki paket hangi ekranlara yaklaşıyor? Üçüncü ekran bu bilgiyi alabilecek mi?",
      "description": "Paketler gün sonu raporuna ve kasaya gidiyor. Bu çizimde kayıt modülünden okuma modülüne bir bağlantı yok. Giriş ekranına ulaşmak için oku ters yönde izlemen gerekirdi."
    }
  },
  "reading": {
    "question": "Fiş doğru basıldıysa müzenin kapısı neden açılmadı?",
    "intro": "Bu sabah müze biletlerinin başına bir M eklendi. İlk ziyaretçinin elinde M053 yazılı bir fiş var. Kasiyerin ekranında satış başarılı görünüyor. Kapıdaki görevli aynı numarayı bulamıyor. İlk hangi iki kaydı yan yana koyarsın?",
    "lens": "Sarı kutudan yola çık. İlk durakta hangi iki parça aynı bilet numarasını alıyor? Bu kez yalnız kayda saat ekle. Kapıya giden yolun rengine bak.",
    "practice": "Gece yarısındaki satışı sına",
    "takeaway": "Bir testin geçmesi, yalnız denediğin koşulda denetlediğin sonucun tuttuğunu gösterir. M053’ü kapıda okutmak bir veri yolunu, 00.00 satışını gün sonu raporunda aramak başka bir yolu sınar. Değişikliğin ulaştığı her yerde hangi sonucu beklediğini önceden yaz."
  }
};
