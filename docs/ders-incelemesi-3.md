# 42 derste hareket ve anlatım incelemesi

13 Aralık 2026 · Başlangıç sürümü `40c049f` · 13 alan

[İkinci turun](ders-incelemesi-2.md) sonunda bir veya iki koşulunda hareketin çok sınırlı kaldığı 42 dersi seçtik. Her derste giriş sorusunu ve çizimi birlikte ele aldık. 35 ders ilk kez, 7 ders yeniden düzenlendi. Üç turda toplam 251 farklı ders üzerinde çalıştık. Yıldızlı dersler önceki turlarda da yer aldı.

## Nerede durdurmalı?

- [Arkeoloji ve Tarihleme](https://serkanok1983.github.io/acelya-icin/arkeoloji-ve-tarihleme.html#gorsel-anlatim) dersinde kömürün iki koşulda da aynı derinlikte kaldığını görebilirsin. Katmanın üst sınırını parmağınla izle. Çizgi kesildiğinde hangi varsayım değişiyor?
- [Simpson Paradoksu](https://serkanok1983.github.io/acelya-icin/simpson-paradoksu-ve-grup-bilesimi.html#gorsel-anlatim) dersinde A’nın başarı oranı B’ninkiyle eşitlendiğinde dur. İkisinin de toplamı %70 iken aynı sayıda zor iş mi almışlar?
- [Mizansen](https://serkanok1983.github.io/acelya-icin/sinemada-mizansen.html#gorsel-anlatim) dersinde oda ve oyuncu yerinde kalıyor. Işığın yönü değiştiğinde en çok neyi merak ediyorsun?

## Ölçümün sınırları

Her koşulu 121 eşit aralıklı karede örnekledik. Çizim 160 × 80 piksele küçültüldüğünde üçten az pikselin belirgin biçimde değiştiği geçişleri saydık. Tabloda her koşul için 120 geçişten kaçının bu tanıma uyduğu görülüyor. Sayılar art arda gelmek zorunda olmayan geçişleri gösterir. Koşullardan birinde 80 veya daha fazla böyle geçiş bulunan ders sayısı 42’den sıfıra indi.

500 dersin 121.000 karesinde yatay metin kutuları için sınır aşımı veya üç pikseli aşan bir çakışma saptanmadı. Bu tarama, bir şeklin yazıyı örtmesini veya açıklamanın ne kadar iyi anlaşıldığını ölçmez. İki koşul aynı sonuca farklı yollardan ulaşabilir. Bu turdaki 42 dersin iki koşulu farklı karelerde bitti. Diğer derslerin sekizinde son görüntü aynıydı.

Denetimi tekrarlamak için proje kökünde aşağıdaki komutu çalıştırabilirsin. Önceki sürümü karşılaştırırken ayrı bir çıktı klasörü kullan.

    node scripts/audit-lesson-frames.mjs --dense --strict .shots/ucuncu-tarama

## Telefon ve masaüstü

Ders yüklenirken çizim alanı önce geçici bir konuma, ardından giriş sorusunun altına yerleşiyor. WebKit bazı sayfalarda bu sırada boyut değişikliği uyarısı veriyordu. Oynatıcı artık sayfa yüklendikten sonra tuvalin boyutlarını izliyor. Yön değişimi testinde telefon yataya çevrilip tekrar dik konuma getiriliyor. İki yönde de çizimin çözünürlüğü, görünürlüğü ve duraklatılan anın korunması kontrol ediliyor.

Görsel testler varsayılan olarak Chromium kullanır. WebKit kuruluysa aynı testi bu tarayıcıyla da çalıştırabilirsin. İlk seçilen ders ayrıca yön değiştirme, oynatma hızı ve kayıtları yeniden açma testlerinden geçer.

    node scripts/check-visual-scenes.mjs --webkit --slug arkeoloji-ve-tarihleme --slug sinemada-mizansen

## Dersler

Çiftlerde ilk sayı birinci koşula, ikinci sayı ikinci koşula aittir. Düşük sayı hareketin daha sık gözlenebildiğini gösterir.

### Bilgisayar Bilimi

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Mantık Kapıları: Karardan Hesaba](https://serkanok1983.github.io/acelya-icin/mantik-kapilari.html#gorsel-anlatim) | Bir eklerken toplam bitinin ve elde bitinin nasıl ayrı ayrı hesaplandığını açıkladım. | Altın sinyal eldeyi sola taşır. Değişen bitler turkuaz, korunanlar mavi bir iz boyunca sonuca iner. | 51 / 94 | 10 / 26 |
| [Bilgisayar Mimarisi: Bir Saat Çevriminin İçi](https://serkanok1983.github.io/acelya-icin/bilgisayar-sistemleri-ve-mimarisi.html#gorsel-anlatim) | Bir komutun geçiş süresini peş peşe gelen sonuçların zaman aralığından ayırdım. | Üç komut, istasyonlar arasında ilerlerken her aşamanın süresini işaretliyor. Boş çevrimin açtığı boşluk da hat boyunca ilerliyor. | 114 / 113 | 8 / 10 |
| [Genlik Nicemlemesi ve Hata](https://serkanok1983.github.io/acelya-icin/genlik-nicemleme.html#gorsel-anlatim) | Yuvarlama hatasının yönüyle büyüklüğünü dört ölçümde ayırdım. | Her ölçümden karşısındaki hata cetveline bir iz uzanıyor. Kayıt ve ölçümün farkı ortak sıfır çizgisinin iki yanında okunuyor. | 48 / 108 | 7 / 15 |
| [Tekrar Dizilerini Koşu Uzunluğuyla Kodlamak](https://serkanok1983.github.io/acelya-icin/kosu-uzunlugu-kodlamasi.html#gorsel-anlatim) | İlk kayıttan başlayarak bir sayaç eklemenin maliyetini ve altı kayıtta iki yöntemin eşitlendiğini açıkladım. | Her boncuk ya yeni bir kutuya ya son kutudaki sayaca gidiyor. Alttaki şerit dosya boyutunu ham kaydın uzunluğuyla karşılaştırıyor. | 108 / 108 | 0 / 0 |

### Oyun

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Yaşam Oyunu: İki Kuraldan Bir Evren](https://serkanok1983.github.io/acelya-icin/yasam-oyunu.html#gorsel-anlatim) | Sekiz komşuyu sayarken ortadaki hücrenin neden dışarıda kaldığını iki örüntüyle anlattım. | Sarı çerçevenin büyütülmüş görüntüsünde canlı komşular numaralanıyor. Soldaki tahtada doğum ve ölümler aynı anda gerçekleşiyor. | 113 / 113 | 11 / 30 |
| [Işık Söndürme: 1 + 1 = 0 Cebiri](https://serkanok1983.github.io/acelya-icin/isik-sondurme.html#gorsel-anlatim) ✶ | İki düğmenin ortak etkisini her iki hamleden de çıkarmanın nedenini açıkladım. | Tahtada iki ayrı renk basışın etki alanını gösteriyor. Sağda iki kez çevrilen lambaların işaretleri üst üste gelip sönüyor. | 96 / 97 | 28 / 35 |

### Fizik

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Entropi: Sayarak Anlaşılan Yasa](https://serkanok1983.github.io/acelya-icin/entropi-ve-istatistiksel-fizik.html#gorsel-anlatim) | Bölüşüm ile tek tek yerleşimler arasındaki farkı dört harf üzerinden kurdum. | Her adımda yalnız bir tanecik bölme değiştiriyor. Yerleşimi gösteren boncuk sağdaki tanecik sayısına karşılık gelen yığına gidiyor. | 105 / 113 | 3 / 6 |

### Mühendislik

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Maden Mühendisliği: Kayadan Metale Giden Yol](https://serkanok1983.github.io/acelya-icin/maden-muhendisligi.html#gorsel-anlatim) ✶ | Mineral içeren hücrelerin oranıyla mineral kütlesi arasındaki ayrımı vurguladım. | Her hücrenin bir kopyası kesitten alttaki örnek sırasına iniyor. İki hat aynı ölçekte okunabiliyor. | 106 / 106 | 1 / 1 |
| [Süreç Sinyali ve Ürün Şartnamesi](https://serkanok1983.github.io/acelya-icin/kalite-kontrol-ve-istatistiksel-surec-kontrolu.html#gorsel-anlatim) | Şartname sınırının bir parçayı değerlendirmek için kullanıldığını, dizideki işaretin ise ek inceleme gerektirdiğini belirttim. | Ölçüm başlığı her parçaya ulaştığında onun çap sapması aynı düşey doğrultuda grafiğe işleniyor. İki dizinin son beş noktası karşılaştırılabiliyor. | 111 / 111 | 0 / 0 |

### Matematik

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Veri ve Örnekleme: Betimsel İstatistik](https://serkanok1983.github.io/acelya-icin/veri-ve-ornekleme.html#gorsel-anlatim) | Kıyıdan ölçüm almayı tek durakta yolcu seçimiyle ilişkilendirdim. | Ölçüm çemberi gölü tararken sıcaklıklar haritada kalıyor. Alttaki cetvelde örnek ortalamasının göl ortalamasına uzaklığı okunuyor. | 111 / 111 | 0 / 0 |
| [Pascal Üçgeni: Saymak, Tartmak, Desen Bulmak](https://serkanok1983.github.io/acelya-icin/pascal-ucgeni.html#gorsel-anlatim) | Hedefe girilen tarafla son adımın yönünü ayırdım. İki olasılık için de toplamı açıkladım. | Sarı nokta her rotayı baştan sona izliyor. Son adıma göre iki ayrı yerde biriken boncuklar, aynı çizgiyi paylaşan yolları ayırt ettiriyor. | 90 / 115 | 0 / 0 |
| [Riemann Toplamları: Hatanın Hızı ve Monte Carlo](https://serkanok1983.github.io/acelya-icin/riemann-toplamlari.html#gorsel-anlatim) | x² eğrisinden çeyrek çembere geçerken eğimin yönünün hatanın işaretini nasıl değiştirdiğini sordum. | Dilimler üçten yirmi dörde çıkıyor. Hareket eden uçların bıraktığı boşluk veya taşma, farkın işaretiyle birlikte izleniyor. | 98 / 98 | 0 / 0 |
| [Sayısal Analiz: Yaklaşık Hesabın Kesin Bilimi](https://serkanok1983.github.io/acelya-icin/sayisal-analiz.html#gorsel-anlatim) | Yuvarlama hatasıyla yaklaşık yöntemin hatasını ayırdım. Yedi kesimin ardından orta noktanın ne kadar yanılabileceğini açıkladım. | Her adımda elenen yarı çekiliyor. Alt cetvelde son aralık büyütüldüğü için küçük kesimler de izlenebiliyor. | 113 / 113 | 4 / 4 |
| [Kafes Noktalarından Alan: Pick Teoremi](https://serkanok1983.github.io/acelya-icin/pick-teoremi.html#gorsel-anlatim) | Dikdörtgende dört köşenin neden toplam bir birim fazlaya yol açtığını çeyrek karelerle açıkladım. | İç noktalarda dört, kenarlarda iki, köşelerde bir çeyrek renkleniyor. Altın iz sınırı bir kez dolaşıyor. | 89 / 87 | 16 / 8 |
| [Altı Noktada Tek Renkli Üçgenler](https://serkanok1983.github.io/acelya-icin/ramsey-ucgenleri.html#gorsel-anlatim) | İki rengin beş bağı nasıl paylaştığından başlayarak altı arkadaş örneğinde iki olasılığı gerekçelendirdim. | A’nın bağları tek tek beliriyor. Üç komşu arasındaki bağlar sağdaki çizelgeye taşınıyor. Son bağ seçilen üçgeni tamamlıyor. | 106 / 107 | 7 / 9 |
| [Penrose: Periyotsuz Bir Düzen](https://serkanok1983.github.io/acelya-icin/penrose-dosemesi.html#gorsel-anlatim) | Bir dilimdeki sayılardan çarkın tamamına geçtim. Üçgen sayılarının oranını desenin öteleme simetrisinden ayırdım. | İnce ve geniş üçgenlerin kesim doğruları gerçek kenarlardan adım adım çiziliyor. Her kuşakta iki türün sayısı, payları ve oranı birlikte görülüyor. | 111 / 111 | 12 / 14 |
| [Simpson Paradoksu ve Grup Bileşimi](https://serkanok1983.github.io/acelya-icin/simpson-paradoksu-ve-grup-bilesimi.html#gorsel-anlatim) ✶ | İş türüne göre başarı ile ekibin toplam başarısını ayırdım. İki oranın nerede eşitlendiğini sordum. | Her ekibin iş dağılımı ve beklenen başarı sayısı alt alta ilerliyor. A’nın toplamı, B’nin sabit çizgisine yaklaşıyor veya onu geçiyor. | 61 / 100 | 24 / 35 |
| [Sonlu Evren Düzeltmesi](https://serkanok1983.github.io/acelya-icin/sonlu-evren-duzeltmesi.html#gorsel-anlatim) | Tam sayımla yüz çekilişi ayırmak için dosyanın geri konabildiği ikinci yöntemi aynı örneğe ekledim. | Çekmeceler tek tek açılıyor. İki standart hata eğrisi aynı örnek büyüklüğünde birlikte okunuyor. | 21 / 96 | 0 / 22 |
| [Yanıtlamama ve Grup Ağırlıkları](https://serkanok1983.github.io/acelya-icin/yanitlamama-ve-grup-agirliklari.html#gorsel-anlatim) | Metin ve sahneyi aynı sabah ve akşam kurslarına bağladım. Eşit grup ağırlığının hangi sorunu açık bıraktığını belirttim. | Yanıt sayısı azalırken ham ortalama cetvelde yer değiştiriyor. Son bölümde eşit grup ağırlığının etkisi ayrı bir izle okunuyor. | 90 / 105 | 10 / 15 |
| [Permütasyonla Tam Etiket Sınaması](https://serkanok1983.github.io/acelya-icin/permutasyonla-tam-etiket-sinamasi.html#gorsel-anlatim) | A ve B ortalamalarının hangi sırayla çıkarıldığını belirttim. İki yönlü sınamada hem eksi hem artı uçtaki dağıtımı saydım. | Her kart sırası kendi farkını ortak cetvele taşıyor. Altı dağıtımın ikisi eşik çizgilerine ulaşıyor. | 115 / 115 | 15 / 0 |
| [Birini Dışarıda Bırakarak Jackknife](https://serkanok1983.github.io/acelya-icin/birini-disarida-birakma-jackknife.html#gorsel-anlatim) | Tartımları her seferinde tam gruba geri ekledim. Büyük etkinin tek başına ölçüm hatası anlamına gelmediğini vurguladım. | Masadan ayrılan ağırlık cetvelde bir iz bırakıyor. Dört ortalama aynı ölçek üzerinde, grubun ortalamasıyla karşılaştırılıyor. | 97 / 97 | 19 / 14 |
| [Eksik Yanıtta Kısmi Tanımlama](https://serkanok1983.github.io/acelya-icin/eksik-yanitta-kismi-tanimlama.html#gorsel-anlatim) | Eksik yanıtları bir davette kaç kişiye yer ayıracağımız sorusuna bağladım. Olası sayılarla olasılıkları ayırdım. | Önce kesin yanıtlar sayılıyor. Her kapalı zarf için cetvele bir olasılık daha eklenirken sabit alt sınır görünür kalıyor. | 100 / 110 | 11 / 37 |

### Biyoloji

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Besin Ağı: Bir Lokmanın Yolculuğu](https://serkanok1983.github.io/acelya-icin/besin-agi.html#gorsel-anlatim) | Bir besin yolundaki aktarım paylarının neden çarpıldığını anlattım. Kalan enerjinin başka yollara gidebileceğini açıkladım. | Aktarılan enerji sıradaki canlıya ulaşınca değeri beliriyor. Şerit her geçişte güncel miktarı beş ya da on eşit dilime ayırıyor. | 70 / 86 | 0 / 0 |

### Dil ve Edebiyat

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Anlatı Yapısı: Bir Öyküyü Parçalarına Ayırmak](https://serkanok1983.github.io/acelya-icin/anlati-yapisi-ve-edebiyat-cozumlemesi.html#gorsel-anlatim) | Telemakhos ve Kalypso parçalarının ayrı olayları aynı zamanda anlattığını açıkladım. Ardışık geriye sıçramaları ters sıralı çiftlerden ayırdım. | Her parçadan olay zamanına bir nokta ilerliyor. Geri dönüş çizgileri kırmızı kalıyor, aynı zamana giden çizgiler ise altın renginde birleşiyor. | 109 / 109 | 0 / 0 |
| [Edebiyatta İmge ve Söz Sanatları](https://serkanok1983.github.io/acelya-icin/edebiyatta-imge-ve-soz-sanatlari.html#gorsel-anlatim) | İki benzetmeyi aynı fenerin ıslak ve kurumuş camı üzerinden okudum. | Mercek fenerden ayrılıp büyüyor. Kuruyan tuzdaki çatlaklar dallanırken öteki koşulda her damlanın içinde bir ışık yansıması beliriyor. | 120 / 81 | 63 / 9 |

### Felsefe ve Mantık

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Etik ve Ahlak Felsefesi: Ödev, Sonuç ve Erdem](https://serkanok1983.github.io/acelya-icin/etik-ve-ahlak-felsefesi.html#gorsel-anlatim) ✶ | Sayısal kazancı belediye kararından zarar görenlerin itirazıyla birlikte tartışmaya açtım. | Pullar sırayla kefelere düşüyor. Kaybın arttığı koşulda son iki pul terazinin eğimini tersine çeviriyor. | 82 / 67 | 20 / 20 |
| [Mantık ve Argümantasyon: Biçim, Kanıt ve Paradoks](https://serkanok1983.github.io/acelya-icin/mantik-ve-argumantasyon.html#gorsel-anlatim) | Telefon örneğindeki akıl yürütmeyi iki koşulun sınandığı çalar saat örneğine bağladım. | İlk iki ok öncülleri çiziyor. Sönük ışıkta çıkarım geriye ilerliyor, yanan ışıkta iki olasılık ayrı kollarda kalıyor. | 0 / 109 | 14 / 75 |
| [Pragmatizm: Peirce, James ve Dewey](https://serkanok1983.github.io/acelya-icin/pragmatizm.html#gorsel-anlatim) | Bahçıvanların aynı sözcükle ifade ettiği iki ayrı başarı ölçütünü düzey farkına ve toplam suya bağladım. | Dört musluk aynı süre boyunca farklı debilerle akıyor. Suyun seviyesi yükselirken çentiklerden payları, sonda aynı çizgiden yükseklik farkını okuyabiliyorsun. | 86 / 50 | 22 / 8 |

### Sanat ve Müzik

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [İki renkli baskıda hizalama](https://serkanok1983.github.io/acelya-icin/iki-renkli-baskida-hizalama.html#gorsel-anlatim) | Kalıbın nasıl kaydığını sınamak için üçgenin dışındaki iki kayıt işaretini karşılaştırdım. | Kırmızı kalıp ayrılırken iki yandaki cetveller kaymayı aynı ölçekte gösteriyor. Üçgenin tepesindeki işaret de yedi birim ilerliyor. | 80 / 80 | 42 / 39 |
| [Kesik konturu gözle tamamlamak](https://serkanok1983.github.io/acelya-icin/kesik-kontur-ve-tamamlama.html#gorsel-anlatim) | Mürekkebin kesildiği yerle gözün tamamladığı bölümü karşılaştırdım. Açıklığın kişiye göre farklı algılanabileceğini vurguladım. | Başlangıçtaki iki ucu küçük bir çizimde korudum. Büyük çerçevede uçlar ayrılırken kılavuz cetveli on iki birimden altmışa ilerliyor. | 98 / 98 | 77 / 33 |

### Sinema

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Belgesel ve Deneysel Sinema](https://serkanok1983.github.io/acelya-icin/belgesel-ve-deneysel-sinema.html#gorsel-anlatim) | Bir editörün yıllık yolcu sayısına ilişkin iddiasını tek karenin neyi gösterebileceğiyle sınadım. | Sayım çizgisi on yolcuyu işaretliyor. Fotoğraf sabit kalırken dar kadraj her iki yandan üç kişiyi dışarıda bırakıyor. | 120 / 75 | 56 / 11 |
| [Sinema Akımları](https://serkanok1983.github.io/acelya-icin/sinema-akimlari.html#gorsel-anlatim) | Hız duygusuyla yolcunun gerçekten ilerleyip ilerlemediğini ayrı sorulara dönüştürdüm. | Uzun planda vagonlar kuyruğun arkasından geçiyor. Diğer kurguda dönen teker ve inen kaşeden sonra yolcunun ayağı aynı çizgide kalıyor. | 120 / 63 | 0 / 0 |
| [Sinemada Mizansen](https://serkanok1983.github.io/acelya-icin/sinemada-mizansen.html#gorsel-anlatim) | Aynı odada iki ışık düzenini karşılaştırıp sahne hakkında hangi sorunun öne çıktığını sordum. | Işık ortadan başlayıp oyuncunun yüzüne ya da kapının eşiğine yönelirken daralıyor. Aydınlık alan değişiyor, yerleşim korunuyor. | 120 / 120 | 22 / 23 |

### Tarih ve Toplum

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Arkeoloji ve Tarihleme: Geçmişin Sırası ve Yaşı](https://serkanok1983.github.io/acelya-icin/arkeoloji-ve-tarihleme.html#gorsel-anlatim) | Sikkenin basım yılından yangının tarihine geçerken hangi varsayımın gerektiğini sordum. | Katmanlar alttan üste birikiyor. Yakın planda aynı yerdeki kömürün tabakaya ya da daha geç açılan çukura nasıl girdiği izleniyor. | 119 / 70 | 10 / 9 |
| [Tarihsel Veri ve Haritalar: Sayılarla Tarih Okumak](https://serkanok1983.github.io/acelya-icin/tarihsel-veri-ve-haritalar.html#gorsel-anlatim) | Minard’ın haritasından Snow’un su hatlarına geçerken kayıttan okunan bilgiyle haritadan çıkarılan varsayımı ayırdım. | Çizgiler evlerden borulara tek tek ulaşıyor. Çatıdaki kayıtla çelişen eşleşmeler çarpıyla işaretleniyor. | 96 / 90 | 7 / 7 |

### Toplum ve Ekonomi

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Modern Siyaset Kuramı](https://serkanok1983.github.io/acelya-icin/modern-siyaset-kurami.html#gorsel-anlatim) | İki mahalle için üç plan kurdum. Toplamla en küçük payın hangi adalet sorusuna karşılık geldiğini ayırdım. | Renkli bölümler seçilen ölçüte göre uç uca ekleniyor veya küçük paya iniyor. Kazanan plan hesap tamamlandığında işaretleniyor. | 95 / 95 | 30 / 12 |
| [20. Yüzyıl Sosyal Kuramı](https://serkanok1983.github.io/acelya-icin/yirminci-yuzyil-sosyal-kurami.html#gorsel-anlatim) | Toplantı tutanağıyla ses kaydının neyi gösterebildiğini karşılaştırdım. | Dört halkanın her çeyreği bir dakika. Konuşmalar alttaki ortak zaman çizgisinde birbirini izliyor. | 106 / 106 | 0 / 0 |
| [Hane Büyüklüğü ve Eşdeğer Gelir](https://serkanok1983.github.io/acelya-icin/esdeger-hane-geliri.html#gorsel-anlatim) ✶ | Gelirin değişmediği bir evde ortak giderlerin iki ayrı gelir hesabını nasıl etkilediğini açıkladım. | Yeni üyeler sofraya otururken kişi sayısı ve tüketim birimi için iki ayrı şerit uzuyor. Aynı gelir iki paydaya bölünüyor. | 99 / 86 | 14 / 16 |
| [İşgücüne Katılım, İstihdam ve İşsizlik](https://serkanok1983.github.io/acelya-icin/isgucune-katilim.html#gorsel-anlatim) | İşsizlik ve istihdam oranlarının neden farklı paydaları olduğunu yüz kişilik kasaba üzerinden anlattım. | Gri gruptaki on kişi tek tek ilgili gruba geçiyor. İki grubu birleştiren çizgi ve çalışan sayısıyla birlikte işsizlik hesabı izleniyor. | 110 / 110 | 11 / 11 |

### Zihin ve Davranış

| Ders | Anlatım | Sahne | Önce | Sonra |
| --- | --- | --- | ---: | ---: |
| [Bilişsel Psikoloji ve Bilişsel Terapi](https://serkanok1983.github.io/acelya-icin/bilissel-psikoloji-ve-terapi.html#gorsel-anlatim) | Okurun önce mürekkebi adlandırmasına zaman tanıdım. Tek denemeyle yanıt süresi hakkında ne söylenebileceğini sınırladım. | Renkli sözcük ayrışıyor. Bir yanda okunabilen yazı, öte yanda mürekkep örneği kalıyor. İki yanıt en son açılıyor. | 120 / 120 | 28 / 28 |
| [Psikiyatride Tanı: Bir Adın Tarihi ve İstatistiği](https://serkanok1983.github.io/acelya-icin/psikiyatri-tarihi-ve-tani-sistemleri.html#gorsel-anlatim) ✶ | Aynı sonuca varma ile doğru sonuca varmayı ayırdım. Basit uyum oranının sınırını belirttim. | Her fişe iki yönden bağımsız kod geliyor. Fişin altında uyuşma veya ayrışma görünürken toplam da güncelleniyor. | 111 / 111 | 7 / 7 |
| [Psikoloji Ekolleri Dizini](https://serkanok1983.github.io/acelya-icin/psikoloji-ekolleri-dizini.html#gorsel-anlatim) ✶ | Söz alma sayısını farklı konuşma çiftlerinin sayısından ayırdım. Üçgenin hangi bilgiyi vermediğini sordum. | Baloncuklar sırayla alıcıya gidiyor. Aynı ikili tekrar konuştuğunda kayıtlı bağlantı sayısı değişmiyor. | 83 / 114 | 0 / 0 |

## Dördüncü tur için seçilen dersler

Aşağıdaki 18 dersin her birinde yapılan değişiklikleri [dördüncü tur incelemesinde](ders-incelemesi-4.md) bulabilirsin.

[Başlangıç değerlendirmesinde](ders-incelemesi.md) 8 puan alan 112 ve 9 puan alan 137 ders henüz bireysel düzenleme almadı. İlk gruptaki 18 derste animasyon, 27 derste anlatım, 67 derste dil en düşük puanı almıştı. Bir sonraki turda görsel anlatım puanı düşük olan 18 derse öncelik verebiliriz.

Aşağıdaki sorular bir sonraki turun taslak inceleme ölçütleridir. Bu 18 ders, yukarıdaki 42 dersin ve bu turdaki çalışma sayısının dışında kalıyor.

| Ders | Okurun yanıtlayabilmesi gereken soru |
| --- | --- |
| [Moleküller: Atomları Bir Arada Tutan Ne?](https://serkanok1983.github.io/acelya-icin/molekul.html#gorsel-anlatim) | İki çekirdek yaklaşırken kuvvetin yön değiştirdiği anı enerji eğrisinin en alt noktasıyla eşleştirebilir miyim? |
| [Doğal Seçilim: Kimin Torunları Çoğalır?](https://serkanok1983.github.io/acelya-icin/dogal-secilim.html#gorsel-anlatim) | Yavru sayıları görünmeden önce iki biçimden hangisinin payının artacağını tahmin edebilir miyim? |
| [Yazmada Kısaltma Nasıl Açılır?](https://serkanok1983.github.io/acelya-icin/kisaltmalarin-acilimi.html#gorsel-anlatim) | Birimi açık yazan satırı başka bir kısaltmayla karıştırmadan izleyebilir miyim? |
| [Dilekçede İmzalar ve Temsil](https://serkanok1983.github.io/acelya-icin/dilekce-ve-imza-listesi.html#gorsel-anlatim) | Aynı haneden gelen iki imzanın toplam imza sayısına ve temsil edilen hane sayısına katkısını ayırabilir miyim? |
| [Tarihsel Adreste Değişen Sokak Adları](https://serkanok1983.github.io/acelya-icin/tarihi-adres-ve-sokak-adi.html#gorsel-anlatim) | Bir yolun adının değişmesiyle başka bir yolun açılmasını iki haritayı üst üste getirerek ayırabilir miyim? |
| [Edebiyat Eleştirisi II · Okur ve Toplum](https://serkanok1983.github.io/acelya-icin/edebiyat-elestirisi-okur-ve-toplum.html#gorsel-anlatim) | İki koşulda son görüntü aynıyken tası bırakan elin yönünü hangi kareden çıkarabilirim? |
| [Helenistik Felsefe: Stoa, Epikür ve Şüphecilik](https://serkanok1983.github.io/acelya-icin/helenistik-felsefe.html#gorsel-anlatim) | Yelkenin ve çift halkanın hangi iddiayı desteklediğini, gemi henüz limana gelmeden ayırt edebilir miyim? |
| [Motifi sondan başa duymak](https://serkanok1983.github.io/acelya-icin/motifte-geriye-okuma.html#gorsel-anlatim) | Sadece ilk ve son sese bakmadan, iki orta notanın ters sıradaki yerini gösterebilir miyim? |
| [Bellek ve Öğrenme: Unutmayı Ölçmek](https://serkanok1983.github.io/acelya-icin/bellek-ve-ogrenme.html#gorsel-anlatim) | Kısa ve uzun bekleyişleri karşılaştırıp bir ipucunun ne zaman devreye girdiğini görebilir miyim? |
| [Üs ve Logaritma: Çarparak Büyümenin Dili](https://serkanok1983.github.io/acelya-icin/us-ve-logaritma.html#gorsel-anlatim) | Son katlamada bile yaprak sayısıyla katman sayısını ayrı ayrı izleyebilir miyim? |
| [Gray Kodunda Komşu Sayaç Durumları](https://serkanok1983.github.io/acelya-icin/gray-kodu.html#gorsel-anlatim) | 7’den 8’e geçtikten sonra değişen basamakları iki sayaçta da tek tek sayabilir miyim? |
| [Pazar Payları ve Yoğunlaşma Endeksi](https://serkanok1983.github.io/acelya-icin/piyasa-yogunlasmasi.html#gorsel-anlatim) | Küçük paydan çıkan kısmı büyük paya kadar takip edip iki karenin alan değişimini karşılaştırabilir miyim? |
| [Karmaşık Sayılar: Çarpmak Döndürmektir](https://serkanok1983.github.io/acelya-icin/karmasik-sayilar.html#gorsel-anlatim) | Dördüncü çarpımda oklar çakıştığında, önceki dönüşlerin yönünü izlerden okuyabilir miyim? |
| [Huffman Ağacında Sıklık ve Kod Uzunluğu](https://serkanok1983.github.io/acelya-icin/huffman-onek-agaci.html#gorsel-anlatim) | Küçük ekranda iki dalın hangi sırayla birleştiğini ve hangi harfin kodunun uzadığını görebilir miyim? |
| [Dört Bitte İkinin Tümleyeni](https://serkanok1983.github.io/acelya-icin/ikinin-tumleyeni.html#gorsel-anlatim) | Dört bit sabitken en soldaki basamağın ağırlığı değiştiğinde sonucun nasıl değiştiğini izleyebilir miyim? |
| [Eşleştirilmiş Farklarda Kayıt Kimliği](https://serkanok1983.github.io/acelya-icin/eslestirilmis-farklar-ve-kimlik.html#gorsel-anlatim) | Satırlar yer değiştirdiğinde aynı kişiye ait iki ölçümü kaybetmeden takip edebilir miyim? |
| [İbre ile Cetvel Arasında Paralaks](https://serkanok1983.github.io/acelya-icin/ibre-ve-cetvelde-paralaks.html#gorsel-anlatim) | İki bakış çizgisinin aynı ibreyi cetvelin hangi iki noktasına yansıttığını son karede görebilir miyim? |
| [Terazide Kefeleri Değiştirmek](https://serkanok1983.github.io/acelya-icin/terazi-kollarini-degistirme.html#gorsel-anlatim) | Kefeler arasında taşınan nesnenin izini sürerek farklı kol uzunluklarının etkisini ayırabilir miyim? |
