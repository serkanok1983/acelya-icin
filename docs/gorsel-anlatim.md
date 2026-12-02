# 500 derste görsel anlatım

Her ders için önce okurun gözle izleyebileceği bir değişim seçildi. Bir sahnede bu, bir kapı kapanınca yolcuların peronda birikmesi olabilir. Bir başkasında, iki nüshada aynı yerde duran iki farklı fiilin anlatıcının tanıklığını değiştirmesidir.

| Uygulama turu | Ders | Çizimde izlenen değişime örnek |
| --- | ---: | --- |
| Yeni ölçüm, istatistik, çevre ve kent dersleri | 80 | Eşit ortalamalı otobüs varışları zaman çizgisinde açılır. Aynı yağışta çatı sarnıçlarının biri taşarken ötekinin boş hacmi görünür. |
| Yeni beşerî bilimler, ekonomi, karar, dijital gösterim ve ayrık matematik dersleri | 79 | Bir silinme metindeki kanıtı değiştirir. Bir karar eşiği değişince aynı oylar farklı bir sonuç verir. Aynı bitler sekizli ve altılı gruplara ayrılır. |
| Mevcut matematik, doğa bilimleri, beden ve mühendislik dersleri | 191 | Lorenz yörüngesinin seçilen düzlemi yukarı doğru kestiği anlar ayrı bir yüzeyde birikir. Bir elipste ipin iki parçası değişirken toplam uzunluk korunur. |
| Mevcut dil, sanat, düşünce, toplum, bilgisayar bilimi ve oyun dersleri | 150 | Bir ezginin tuşlarıyla değişen vurgular aynı zaman üzerinde okunur. Tetris’te dört hücrelik parça dönüp yuvaya girer. |

## Ders içinde kullanım

**Görsel anlatım** bağlantısı doğrudan çizime gider. Okur oynatmayı durdurabilir, zaman cetvelini geri sarabilir ve üç adımdan birini seçebilir. 500 derste toplam 1.500 anlatım adımı bulunur. 500 dersin her birinde koşul değiştirilebilir. Okur örneğin çivileri birbirine yaklaştırdığında kalem aynı anda yeni elipsin üstündeki yerine geçer. Her derste okur bir koşul seçip **Tahminimi kaydet** düğmesiyle beklentisini saklayabilir. Animasyon son kareye ulaştığında tahmini ve o koşulun sonucu yan yana açılır. Son kareye zaman cetveli veya son adım düğmesiyle de ulaşılır. Her koşulun tahmini ayrı tutulur. **Defterimde aç** bağlantısı ilk tahmini, varsa düzenlemeyi ve görülmüş sonucu gösterir. **Sonuçları karşılaştır** iki koşulun sonuçlarını birlikte açar. **Hız** menüsü 0,5×, 0,75×, 1×, 1,25×, 1,5× ve 2× sunar. Seçim zaman cetvelinin konumunu korur ve tarayıcı izin verdiğinde sonraki derste de kullanılır. **Büyüt** düğmesi küçük ekranlarda çizimin içinde yatay gezinmeyi sağlar. İlk kare, okur oynatmayı başlatana veya bir adım seçene kadar bekler. Adımların Türkçe açıklaması, ekran okuyucuyla da erişilebilen metindir.

Sayfa kendi çizim paketini yükler. Önceden ziyaret edilen bir dersin çizimi ve denetimleri, sayfa dosyaları tarayıcıda saklandığında çevrimdışı da çalışır. [Sarnıç](../cati-sarnici-ve-tasma.html#gorsel-anlatim) · [Elips](../konik-kesitler.html#gorsel-anlatim) · [Nüsha farkları](../nusha-farklari-ve-elestirel-aygit.html#gorsel-anlatim) · [Base64](../base64-bloklari.html#gorsel-anlatim)

## Koşul karşılaştırmaları

Tek örnek gösteren 355 sahnede önce okurun sonuca yalnızca yazıdan ulaşabildiği örnekleri ele aldık. Koşulu değiştirince çizim aynı zaman konumunda yeniden hesaplanır. Fark bazen büyüklükte, bazen bir belgenin okunabilen kısmında, bazen de hareket boyunca korunan bir özellikte görülür.

| Alan | Yeni karşılaştırma | Okurun izlediği fark |
| --- | ---: | --- |
| Ölçüm, çevre, bilişim ve oyun | 101 | Histogramda sınıf sınırı kayarken gözlemler aynı kalır. |
| Dil, sanat, düşünce ve toplum | 97 | Aynı soru ikinci bir kanıtla sınanır. Bilinç kuramları dersindeki deneyde uyaranı bir maske veya boş ekran izler. |
| Doğa bilimleri ve mühendislik | 119 | Eşit hacim farklı biçimde bölündüğünde açığa çıkan yüzey değişir. |
| Matematik ve ekonomi | 38 | Aynı hız grafiği cetvelinde ivmeyi yarıya indirmek iki saniyede alınan yolu dört metreden iki metreye düşürür. |

## Denetim

- `npm run build:visual` her katalog kaydını bir çizim paketi ve kendi sayfasıyla eşleştirir. `node scripts/build-visual-scenes.mjs --check` eksik, yinelenmiş veya bağlanmamış bir ders varsa bildirir.
- `npm run test:visual` derslerin gerçek adreslerinde çizimin farklı zamanlarda değiştiğini, bölüm geçişlerini ve önceki kareye dönüşü telefon ile masaüstünde sınar. Aynı süreyi 0,5×, 1× ve 2× hızlarda oynatarak ilerlemeyi ölçer. Örnek derslerde ayrıca klavye kullanımı, büyütme, hız tercihinin saklanması ve hareketi azaltma tercihi kontrol edilir.
- `node scripts/check-pwa.mjs` bir dersi ilk ziyaretten sonra ağ bağlantısını keserek yeniden açar ve çizimin son adımına geçer.
- `npm run test:genisleme` son eklenen 159 dersin katalog kartlarını ve tahmin, gözlem, klavye ve sonuç akışlarını iki ekran genişliğinde sınar.
