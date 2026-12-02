# 500 derste görsel anlatım

Her ders için önce okurun gözle izleyebileceği bir değişim seçildi. Bir sahnede bu, bir kapı kapanınca yolcuların peronda birikmesi olabilir. Bir başkasında, iki nüshada aynı yerde duran iki farklı fiilin anlatıcının tanıklığını değiştirmesidir.

| Uygulama turu | Ders | Çizimde izlenen değişime örnek |
| --- | ---: | --- |
| Yeni ölçüm, istatistik, çevre ve kent dersleri | 80 | Eşit ortalamalı otobüs varışları zaman çizgisinde açılır. Aynı yağışta çatı sarnıçlarının biri taşarken ötekinin boş hacmi görünür. |
| Yeni beşerî bilimler, ekonomi, karar, dijital gösterim ve ayrık matematik dersleri | 79 | Bir silinme metindeki kanıtı değiştirir. Bir karar eşiği değişince aynı oylar farklı bir sonuç verir. Aynı bitler sekizli ve altılı gruplara ayrılır. |
| Mevcut matematik, doğa bilimleri, beden ve mühendislik dersleri | 191 | Lorenz yörüngesinin seçilen düzlemi yukarı doğru kestiği anlar ayrı bir yüzeyde birikir. Bir elipste ipin iki parçası değişirken toplam uzunluk korunur. |
| Mevcut dil, sanat, düşünce, toplum, bilgisayar bilimi ve oyun dersleri | 150 | Bir ezginin tuşlarıyla değişen vurgular aynı zaman üzerinde okunur. Tetris’te dört hücrelik parça dönüp yuvaya girer. |

## Ders içinde kullanım

**Görsel anlatım** bağlantısı doğrudan çizime gider. Okur oynatmayı durdurabilir, zaman cetvelini geri sarabilir ve üç adımdan birini seçebilir. 500 derste toplam 1.500 anlatım adımı bulunur. 145 derste koşul değiştirilebilir. Okur örneğin çivileri birbirine yaklaştırdığında kalem aynı anda yeni elipsin üstündeki yerine geçer. **Büyüt** düğmesi küçük ekranlarda çizimin içinde yatay gezinmeyi sağlar. Sisteminde hareketi azaltmayı seçen okur çizimi kendisi başlatır. Adımların Türkçe açıklaması, ekran okuyucuyla da erişilebilen metindir.

Sayfa kendi çizim paketini yükler. Önceden ziyaret edilen bir dersin çizimi ve denetimleri, sayfa dosyaları tarayıcıda saklandığında çevrimdışı da çalışır. [Sarnıç](../cati-sarnici-ve-tasma.html#gorsel-anlatim) · [Elips](../konik-kesitler.html#gorsel-anlatim) · [Nüsha farkları](../nusha-farklari-ve-elestirel-aygit.html#gorsel-anlatim) · [Base64](../base64-bloklari.html#gorsel-anlatim)

## Denetim

- `npm run build:visual` her katalog kaydını bir çizim paketi ve kendi sayfasıyla eşleştirir. `node scripts/build-visual-scenes.mjs --check` eksik, yinelenmiş veya bağlanmamış bir ders varsa bildirir.
- `npm run test:visual` derslerin gerçek adreslerinde çizimin farklı zamanlarda değiştiğini, bölüm geçişlerini ve önceki kareye dönüşü telefon ile masaüstünde sınar. Örnek derslerde ayrıca klavye kullanımı, büyütme ve hareketi azaltma tercihi kontrol edilir.
- `node scripts/check-pwa.mjs` bir dersi ilk ziyaretten sonra ağ bağlantısını keserek yeniden açar ve çizimin son adımına geçer.
- `npm run test:genisleme` son eklenen 159 dersin katalog kartlarını ve tahmin, gözlem, klavye ve sonuç akışlarını iki ekran genişliğinde sınar.
