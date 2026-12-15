# Bir kuralı adım adım uygularken ne değişir, ne korunur?

15 Aralık 2026 · On üçüncü tur · Başlangıç sürümü `e7fa900`

[Önceki turda seçtiğimiz 24 ders](ders-incelemesi-12.md) bir işlemin ortasında durup karar vermeyi öğretiyor. Hangi adımdan sonra sonucun kesinleştiğini tahmin et. Sonra iki koşulu dene ve gözlemlerini karşılaştır. Kararını değiştiren ilk ayrıntıyı bulabiliyor musun?

## Üç kısa deneme

1. [Bir pikselin hesabını yap](https://serkanok1983.github.io/acelya-icin/mandelbrot-fraktali.html#gorsel-anlatim). **0,5** seçeneğiyle başla. %74’te dört işlem bitti ve sayı hâlâ 2’nin altında. Beşinci işlem için tahminini yaz. Atölyede dördüncü adıma dön. Bu kez **−1** seç. Sadece iki adımın, sonraki bir milyon adım hakkında sana ne söylediğini düşün.
2. [Kapıdan geçenleri say](https://serkanok1983.github.io/acelya-icin/lorenz-cekici2.html#gorsel-anlatim). Aynı yörüngenin iki kaydını %5’te durdur. Üç oktan hangileri sağdaki düzlemde iz bıraktı? Atölyede aynı 20 zaman birimini iki yönde say. Sayıların bir farkla bitmesinin nedenini ilk ve son yükseklikle açıkla.
3. [İki rota için ayrı fiş çıkar](https://serkanok1983.github.io/acelya-icin/yol-bulma-algoritmalari.html#gorsel-anlatim). Beşinci adımda kısa yolun fişinde 25, öteki fişte 5 birim yazıyor. Hedefe varınca kaç adım attığını ve kaç birim ödediğini ayrı ayrı karşılaştır. Haritayı değiştirmeden seçimini hangi ölçüte göre değiştirirdin?

## Ders ders değişiklikler

Yüzdeler iki koşulun ekrandaki sırasını izler. Gözlemini yazarken **Ara kareye bak** düğmesi seni ilgili ana götürür. Aynı işlemi farklı hızlarda tamamlayan iki sahnede bu yüzdeler farklı olabilir.

### Sokaklar ve kolyeler

| Ders | Okur ne yapar? | Hangi ayrıntı izlenir? | İki gözlem anı |
| --- | --- | --- | --- |
| [Bir Şehirde Üç Ayrı Uzaklık](https://serkanok1983.github.io/acelya-icin/sehir-uzaklik-metrikleri.html#gorsel-anlatim) | Aynı haritada iki yol uzunluğunu ve hamle sayısını ayrı okur. | Kurye köşeyi döner, kuş düz uçar. Üç çaprazdan sonra taş ya hedefe varır ya da iki sokak daha gider. | %90 · %86,7 |
| [Dönen İki Renkli Kolyeleri Saymak](https://serkanok1983.github.io/acelya-icin/donen-kolyelerde-sayma.html#gorsel-anlatim) | Bir dönüşte sabit kalan diziliş sayısıyla farklı kolye sayısını ayırır. | İşaretli boncuk yer değiştirir. Sağdaki 16 boyamadan çeyrek turda ikisi, yarım turda dördü aydınlık kalır. | %65 · %65 |

### Bölüşüm ve kararlar

| Ders | Okur ne yapar? | Hangi ayrıntı izlenir? | İki gözlem anı |
| --- | --- | --- | --- |
| [Lorenz Eğrisi ve Gini Katsayısı](https://serkanok1983.github.io/acelya-icin/lorenz-egrisi-ve-gini.html#gorsel-anlatim) | Ortalama sabitken alt yarıya düşen payı ve Gini katsayısını hesaplar. | Her pul ulaştığında üç iç nokta yükselir, son nokta yerinde kalır. | %78 · %90 |
| [Toplam Büyümede Alt Grupların Katkısı](https://serkanok1983.github.io/acelya-icin/buyumeye-katki.html#gorsel-anlatim) | Eklenen ve eksilen parçaları eşleyerek toplamın yön değiştirdiği kaybı bulur. | Altı artı iki ya da sekiz eksiyle eşleşir. Geriye dört artı veya iki eksi kalır. | %85 · %91 |
| [Ortak Maliyeti Shapley Değeriyle Paylaşmak](https://serkanok1983.github.io/acelya-icin/shapley-ile-maliyet-paylasimi.html#gorsel-anlatim) | İki giriş sırasındaki ek maliyetlerin ortalamasını ortak faturayla karşılaştırır. | Kitaplar renge göre hizalanır. İki ayracın ortası A’nın payını gösterir. | %81,5 · %82,5 |
| [Proje Ağında Kritik Yol ve Bolluk](https://serkanok1983.github.io/acelya-icin/kritik-yol-ve-bolluk.html#gorsel-anlatim) | Serginin açılışını hangi ekibin belirlediğini ve diğerinin gecikme payını hesaplar. | İki ekip aynı takvimde ilerler. Taralı bekleme günleri panolardan ışıklara geçer. | %70 · %75 |
| [Sipariş Sıklığı ile Stok Maliyetini Dengelemek](https://serkanok1983.github.io/acelya-icin/ekonomik-siparis-miktari.html#gorsel-anlatim) | Sipariş sayısını azaltınca raf giderindeki artışın tasarrufu ne zaman geçtiğini bulur. | Dosyalar raftan eksildikçe stok çizgisi iner. Her teslimatta nokta yeniden yükselir. | %45 · %45 |
| [Ağırlıklı Oylamada Banzhaf Gücü](https://serkanok1983.github.io/acelya-icin/banzhaf-oy-gucu.html#gorsel-anlatim) | Oy ağırlıklarını koruyup kabul eşiğini değiştirir ve kritik katılımları yeniden sayar. | On iki kutuda oylar önce ve sonra görünür. Kararı değiştiren kutular sarıya döner. | %35 · %35 |

### Bitler ve renkler

| Ders | Okur ne yapar? | Hangi ayrıntı izlenir? | İki gözlem anı |
| --- | --- | --- | --- |
| [Base64 Blokları ve Dolgu](https://serkanok1983.github.io/acelya-icin/base64-bloklari.html#gorsel-anlatim) | Bir grubu tamamlayan sıfırlarla boş çıktı yerlerindeki eşittir işaretlerini ayırır. | M’nin iki biti a’nın dört bitine ya da dört ek sıfıra bağlanır. | %64,5 · %64,7 |
| [Griyi Işıkta ve sRGB Kodunda Karıştırmak](https://serkanok1983.github.io/acelya-icin/dogrusal-isik-karisimi.html#gorsel-anlatim) | Eşit alanlı siyah ve beyaz kareleri iki yöntemle tek piksele indirir. | Aynı paydan çıkan iki işaret, aktarım eğrisi ve doğru boyunca farklı gri kodlarına ulaşır. | %50 · %50 |

### Yineleme, hareket ve simetri

| Ders | Okur ne yapar? | Hangi ayrıntı izlenir? | İki gözlem anı |
| --- | --- | --- | --- |
| [Mandelbrot: Bir Piksel Ne Kadarını Söyler?](https://serkanok1983.github.io/acelya-icin/mandelbrot-fraktali.html#gorsel-anlatim) | Bir çevrimi kanıtlayan tekrarla sınırlı süre beklemeyi ayırır. | Sarı halka kuralı sabit tutarken sağda yalnız tamamlanan işlemlerin sonuçları işaretlenir. | %42 · %74 |
| [Julia: Aynı Kural, Ayrı Kaderler](https://serkanok1983.github.io/acelya-icin/julia-fraktali.html#gorsel-anlatim) | Aynı kural altında başlangıç sayısını değiştirir, dolu kümeyi sınırından ayırır. | Genişletilmiş düzlemde 1,8 tam konumunda işaretlenir. İlk kaçış ve fazladan hesap ayrı görünür. | %51 · %51 |
| [Barnsley: Rastgele Seçimden Bir Yaprak](https://serkanok1983.github.io/acelya-icin/barnsley-egreltiotu.html#gorsel-anlatim) | Aynı rastgele sayılara iki ayrı olasılık dağılımı uygular. | İlk yüz kayıtta iki yan dala düşen toplam 15’ten 25’e çıkar. Mercek sol dalı büyütür. | %33,4 · %33,4 |
| [Lorenz Çekicisi: Üç Denklemin Garip Kelebeği](https://serkanok1983.github.io/acelya-icin/lorenz-cekici.html#gorsel-anlatim) | Hareketi karşı taraftan tarif eder. Hangi işaretlerin birlikte değiştiğini denklemlerde sınar. | İki başlangıç aynı anda hem yandan hem tepeden izlenir. Kesikli çizgi ortak yüksekliği ve dönüş merkezini gösterir. | %50 · %50 |
| [Lorenz: Görüntüden Ölçüme](https://serkanok1983.github.io/acelya-icin/lorenz-cekici2.html#gorsel-anlatim) | Gölge ile yönlü kesiti ayırır. xy çarpımını 72 ile karşılaştırıp geçiş yönünü bulur. | Yörünge üzerindeki geçiş, kesitteki halkaya bağlanır. Zaman sırasındaki oklar 30 çıkış ile 29 inişin hesabını verir. | %5 · %5 |
| [Harita ve Akış: Kuraldan Yörüngeye](https://serkanok1983.github.io/acelya-icin/mandelbrot+lorenz.html#gorsel-anlatim) | Ayrık bir işlemle belirli aralıklarla gözlenen sürekli hareketi ayırır. | Dizinin kutuları yalnız tam adımlarda dolar. Akışın üzerindeki işaretler birer zaman birimi arayla bırakılır. | %42,5 · %42,5 |
| [Lissajous: Oran, Faz ve Dolgu](https://serkanok1983.github.io/acelya-icin/lissajous.html#gorsel-anlatim) | Başlangıç konumuna dönmekle hareketin baştan tekrarlanmasını ayırır. | Yatay ve düşey gölgeler kalemi birlikte taşır. Yarı sürede tam tura ulaşan kol iki deneme arasında değişir. | %50 · %50 |

### Algoritmalar ve şifreler

| Ders | Okur ne yapar? | Hangi ayrıntı izlenir? | İki gözlem anı |
| --- | --- | --- | --- |
| [Sıralama: Sonucun Sakladığı Bilgi](https://serkanok1983.github.io/acelya-icin/siralama-algoritmalari.html#gorsel-anlatim) | Aynı puan dizisinin iki farklı başvuru sırasını saklayabildiğini gösterir. | C komşularının üzerinden geçer ya da eşitliği görünce B’nin arkasında kalır. | %65 · %41 |
| [Yol Bulma: En Kısa Neyin Kısası?](https://serkanok1983.github.io/acelya-icin/yol-bulma-algoritmalari.html#gorsel-anlatim) | Aynı ızgarada adım sayısı ile giriş ücretlerinin toplamını ayrı ayrı hesaplar. | İlk beş adımın fişi bir yolda 25, diğerinde 5 birim tutar. | %50 · %42 |
| [Algoritma Karmaşıklığı: Büyüme, NP ve Yaklaşık Çözümler](https://serkanok1983.github.io/acelya-icin/algoritma-karmasikligi.html#gorsel-anlatim) | Olası bütün adayları saymakla bir alt kümeyi doğrulamanın iş yükünü ayırır. | Turkuaz 1011 yolu beşinci kararda iki olasılığa ayrılırken bütün uçlar da iki katına çıkar. | %90 · %87,5 |
| [Sezar: Harflerin Saklayamadığı İz](https://serkanok1983.github.io/acelya-icin/sezar-sifre.html#gorsel-anlatim) | Y’den iki farklı uzaklıktaki harfleri bulur ve ters yönde başlangıca döner. | İç halka dönerken Y’den geçen harfler adım adım sağda birikir. | %67 · %80 |
| [Enigma: Her Harften Önce Değişen Yol](https://serkanok1983.github.io/acelya-icin/enigma-makinesi.html#gorsel-anlatim) | Art arda iki A’nın izlerini karşılaştırır ve ilk ayrıldıkları bağlantıyı bulur. | Sağ rotor bir adım ilerler. Altın iz yansıtıcıya gider, turkuaz iz lambaya döner. | %58 · %58 |

### Sayma ve ispat

| Ders | Okur ne yapar? | Hangi ayrıntı izlenir? | İki gözlem anı |
| --- | --- | --- | --- |
| [Tek Sayılardan Kareye: Say, Eşle, Kanıtla](https://serkanok1983.github.io/acelya-icin/tek-sayi-toplam3.html#gorsel-anlatim) | Köşeyi diğer kola yazıp toplamın neden değişmediğini açıklar. | Sarı sütun ile alt sıra sırayla yerleşir. İşaretli köşe tek başına en son gelir. | %65 · %90 |
| [İspat Yöntemleri: Örnekten Kesinliğe](https://serkanok1983.github.io/acelya-icin/ispat-yontemleri.html#gorsel-anlatim) | Bir örnekte artan hücreden bütün tek kenarlar için geçerli bir kanıt kurar. | Her satırda bir boşluk kalır. Son sütunda ikili taşlar dizildikçe sayaç bir hücreye iner. | %53 · %60 |

## Kontrollerin kapsamı

- 24 derste 48 gözlem anı için ayrı birer soru ve açıklama hazırlandı. Defterdeki kayıtların tanınabilmesi için koşul adları, sırası ve deney başlıkları korundu.
- Yedi matematik dersinde sahnedeki örnekler atölyede tek dokunuşla yeniden kurulabilir. `npm run test:fractals` bu sahnelerde yazan değerleri sınar. Eğreltiotunda aynı tohumdan üretilen seçimleri, Lorenz’de aynı başlangıçtan hesaplanan konumları ve yönlü geçiş sayılarını atölye hesabıyla karşılaştırır.
- Altı bölüşüm ve karar dersinin 65 ayarı ile hazır karşılaştırmaları telefon ve masaüstü genişliklerinde denendi. Yol bulmada adım sayısı ile maliyet, sıralamada eşit puanlı kayıtların sırası, Enigma’da art arda basılan iki tuşun farklı izleri kontrol edildi.
- Her koşuldan 121 kare alındı. 500 dersin 121.000 karesinde taramanın ölçebildiği yazılarda taşma veya çakışma bulunmadı. Bu turdaki 24 dersin her birinde iki son görüntü farklı. Önceki derslerden Edebiyat Eleştirisi, Alman İdealizmi ve Felsefenin Doğası aynı görüntüye iki ayrı yoldan ulaşıyor.
- Chromium’da 500, WebKit’te bu turun 24 dersi telefon ve masaüstü genişliğinde sınandı. Bunlar teknik kontroller. Okurların hangi açıklamada zorlandığını öğrenmek için okur gözlemi gerekir.

## On dördüncü tur önerisi

[Son 17 derste neler değişti?](ders-incelemesi-14.md)

[İlk incelemedeki 500 dersin](ders-incelemesi.md) 483’ü artık ders bazında düzenlendi. Aynı derste iki kez çalışıldığında dersi bir kez saydık. Kalan 17 derste şu soruyu izleyebiliriz. **Son görüntüye bakarak önce ne olduğunu anlayabilir miyiz?**

Aşağıdaki sorular kalan derslerin mevcut tahmin sorularıdır.

### Oyun ve hareket

| Ders | Tahmin sorusu |
| --- | --- |
| [Breakout: Yansıyan Top, Kırılan Duvar](https://serkanok1983.github.io/acelya-icin/breakout.html#gorsel-anlatim) | Bu yüzeye çarpan topun yatay ve düşey hareketlerinden hangisi yön değiştirir? |
| [2048: İkinin Kuvvetleriyle Muhasebe](https://serkanok1983.github.io/acelya-icin/oyun-2048.html#gorsel-anlatim) | Sola kaydırmadan sonra hangi taşlar yan yana kalır, kaç puan kazanırsın? |
| [Tetris: Dört Karenin Matematiği](https://serkanok1983.github.io/acelya-icin/tetris.html#gorsel-anlatim) | Parça döndükten sonra alt sırada kaç hücre boş kalır? |
| [Hanoi Kuleleri: Kendini Çağıran Bulmaca](https://serkanok1983.github.io/acelya-icin/hanoi-kuleleri.html#gorsel-anlatim) | En büyük disk kaçıncı hamlede hareket eder, o sırada diğer diskler nerededir? |
| [Uzay Koşucusu: Tek Tuşla Yerçekimi](https://serkanok1983.github.io/acelya-icin/uzay-kosucusu.html#gorsel-anlatim) | Koşucu tepeye ulaşıncaya kadar noktaların yatay ve düşey aralıkları nasıl değişir? |

### Yaşam bilimleri

| Ders | Tahmin sorusu |
| --- | --- |
| [Epidemiyoloji ve Klinik Araştırma: Sayarak Bilmek](https://serkanok1983.github.io/acelya-icin/epidemiyoloji-ve-klinik-arastirma.html#gorsel-anlatim) | Gruplar kurulduğunda A ve B’de kaçar üçgen ve daire sayarsın? |
| [Farmakokinetik: Bir İlacın Vücuttaki Yolculuğu](https://serkanok1983.github.io/acelya-icin/farmakokinetik.html#gorsel-anlatim) | Üç yarı ömür sonunda kaç birim kalır, başlangıcın hangi kesridir? |
| [DNA Replikasyonu: Kendi Kalıbını Taşıyan Molekül](https://serkanok1983.github.io/acelya-icin/dna-replikasyon.html#gorsel-anlatim) | Açılma bittiğinde yeni çiftlerin kaçında başlangıçtaki renkli izi görürsün? |
| [Hücre Biyolojisi: Zar, Organeller ve Boyutun Sınırı](https://serkanok1983.github.io/acelya-icin/hucre-biyolojisi.html#gorsel-anlatim) | Parçalar tamamen ayrılınca dışarı açılan yeni yüzler toplam alana kaç birimkare ekler? |
| [Mitoz ve Mayoz: Kopyalamak ve Karıştırmak](https://serkanok1983.github.io/acelya-icin/mitoz-mayoz.html#gorsel-anlatim) | Bölünmenin bu aşaması bittiğinde her kutupta kaç farklı renk kalır? |

### Bilgi, düşünce ve toplum

| Ders | Tahmin sorusu |
| --- | --- |
| [Analitik Felsefe: Dil, Mantık ve Kanıt](https://serkanok1983.github.io/acelya-icin/analitik-felsefe.html#gorsel-anlatim) | İkinci anahtarı denediğinde kapıyı yalnız paslı anahtarın açtığını söyleyebilecek misin? |
| [Empiristler: Locke, Berkeley ve Hume](https://serkanok1983.github.io/acelya-icin/empirist-felsefe.html#gorsel-anlatim) | Çekmecenin ön kenarı son çekişte eski izlerin neresine kadar gelecek? |
| [Platon: Formlar, Bilgi ve Adalet](https://serkanok1983.github.io/acelya-icin/platon-felsefesi.html#gorsel-anlatim) | Rehber hedefe varmak için kestirmeyi mi yoksa üst sokağı mı kullanacak? |
| [Bilim Tarihinden Beş Deney: Ölçüm, Belge ve Efsane](https://serkanok1983.github.io/acelya-icin/bilim-tarihinden-deneyler.html#gorsel-anlatim) | Küreler yaklaşırken yukarıdan baktığında çubuğun sol ucu hangi yöne kayacak? |
| [Frankfurt Okulu ve Habermas](https://serkanok1983.github.io/acelya-icin/frankfurt-okulu-ve-habermas.html#gorsel-anlatim) | Duyurunun ulaştığı çevreleri düşününce her sırada kaç dolu koltuk bekliyorsun? |
| [İbn Haldun ve Tarih Felsefesi](https://serkanok1983.github.io/acelya-icin/ibn-haldun-ve-tarih-felsefesi.html#gorsel-anlatim) | Dört geminin giriş kaydına karşılık defterde kaç tahsilat izi bulacaksın? |
| [Toplum Sözleşmesi ve Siyaset Felsefesi](https://serkanok1983.github.io/acelya-icin/toplum-sozlesmesi-ve-siyaset-felsefesi.html#gorsel-anlatim) | Dağıtım kararına itiraz edildiğinde belge ilk kararı veren masaya mı dönecek? |
