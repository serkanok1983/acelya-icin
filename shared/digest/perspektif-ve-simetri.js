window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["perspektif-ve-simetri"] = {
  "predict": "İleri giderken işaretli iki traversin görüntüdeki boyu, aralarındaki açıklık ve rayların yöneldiği nokta nasıl değişir?",
  "transfer": {
    "prompt": "Aynı doğrultuda ve eş boyda iki peron tabelasının biri fotoğrafta 90, öteki 60 piksel genişliğinde. İkisi de görüntü düzlemine paralelse derinlikleri hakkında ne söyleyebilirsin?",
    "answer": "Genişlik derinlikle ters orantılı. 60 piksel görünen tabelanın derinliği diğerinin 90/60 = 1,5 katı. Tabelalardan biri dönükse görünen genişliği yönü de etkiler. Bu durumda oranı tek başına kullanamazsın."
  },
  "slug": "perspektif-ve-simetri",
  "title": "Perspektif ve Simetri: Ressamın Geometrisi",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir tren yolunda eşit aralıkların resimde nasıl daraldığını ölç. Kaçış noktalarıyla bakış yerini bul, döşemede hangi simetrilerin korunduğunu araştır.",
  "hook": "İstasyonda iki rayın arasına aynı boyda yüzlerce travers döşendi. Çiziminde hepsine eşit yer verirsen yol bir merdivene benziyor. Peki dördüncü traversi nereye çizeceğine üçüncüden bakarak karar verebilir misin?",
  "bigIdea": "Perspektifte eş uzunluklar farklı derinliklerde farklı görünür. Desenin simetrilerini ararken önce neyi ölçtüğüne karar ver. Zemindeki eş karoları bir adım kaydırabilirsin. Eğik fotoğraflarında aynı kaydırma her sırada işe yaramaz.",
  "story": [
    "Bir peronun kare taşlarından birinin üstüne tebeşirle küçük bir ok çiz. Yanındaki taşa geçip oku aynı yere kopyala. Zemini tam tepeden görsen iki oku eşleştirmek için bir karo yana kayman yeterdi. Şimdi peronun başına dön, uzaklaşan oklara göz hizandan bak. Fotoğrafta bir karo kaç santimetre?",
    "Sorunun tek bir cevabı yok. Yakında bir karo kadar ilerlemekle uzakta bir karo kadar ilerlemek, fotoğrafta iki ayrı uzunluk verir. Yine de kaybolmayan bir ipucu var. Rayların ve aynı doğrultudaki karo kenarlarının izlerini uzatırsan hepsi ufukta aynı noktaya yönelir. Bu noktayı kullanarak yeni sıraları çizmeye başlayabilirsin.",
    "Yerdeki örüntüyü anlamak için bir adım geri git. Taşların tepeden planını çiz ve her oka çeyrek dönüş uygula. Taşlar yeniden üst üste gelebilir ama okların ucu başka yöne bakar. Simetriyi sınarken hangi ayrıntıların aynı kalmasını istediğini belirtmelisin. Desene renk eklendiğinde bu kararın nasıl değiştiğini atölyede deneyebilirsin.",
    "İslam geometrik desenlerinin nasıl çizildiği ise hâlâ tartışılır, çünkü ustaların yöntemine dair yazılı belge çok azdır. Ernest Hanbury Hankin, asıl olarak 1925 tarihli <em>The Drawing of Geometric Patterns in Saracenic Art</em>'ta, desenlerin \"birbirine değen çokgenlerden\" oluşan yardımcı çizgilerle kurulduğunu öne sürdü. Fizikçiler Peter J. Lu ve Paul J. Steinhardt 2007'de <em>Science</em>'ta başka bir yol önerdi: kenarları eşit beş <strong>girih karosu</strong>; İsfahan'daki Derb-i İmam türbesinin (1453) deseninin Penrose döşemesine çok yakın bir yarı periyodik düzen taşıdığını savundular. Aylar sonra Emil Makovicky'nin, desenin aslında periyodik olduğunu savunan teknik yorumu ve yazarların yanıtı yayımlandı. Carol Bier'e (2011) göre Lu ve Steinhardt, Makovicky'nin 1992'de Meraga'daki Gümbed-i Kabud için yaptığı yarı periyodiklik çözümlemesine ve Jay Bonner'ın 2003'teki \"alt ızgara\" çalışmasına atıf yapmış ama önceliklerini teslim etmemişti. Ustaların bu düzenin matematiksel anlamını bilip bilmediği açık bir sorudur. Benzer bir tartışma Elhamra için sürer. Edith Müller 1944'teki tezinde 12 grup belgeledi; José María Montesinos 1987'de fotoğraflarla 17'sinin de bulunduğunu savundu; Branko Grünbaum ise 2006'da 13 sayıp asıl sorunun ölçüt olduğunu vurguladı: renkler sayılacak mı, tek bir karo ya da yıpranmış bir parça örnek sayılır mı? Sayfa bir hüküm vermez; ölçütün sonucu nasıl değiştirdiğini gösterir."
  ],
  "core": [
    {
      "heading": "Bir traversi resme taşı",
      "body": "Gözünü başlangıç noktası kabul et. Önüne d uzaklıkta saydam bir cam koyduğunu düşün. Traversin iki ucundan gözüne gelen doğrular camı nerede kesiyorsa o noktaları işaretle. İki işaretin arasındaki çizgi traversin resmidir. Benzer üçgenlerden, gerçek eni W olan ve resim düzlemine paralel duran bir traversin resimdeki enini d·W/Z bulursun. Burada Z, bakış doğrultusundaki derinliktir.",
      "formula": "x = d·X / Z, &nbsp; y = d·Y / Z",
      "formulaNote": "Görüntü koordinatlarını camın tam karşındaki noktasından ölç. Derinlik iki katına çıktığında iki ucun yatay koordinatları da yarıya iner."
    },
    {
      "heading": "Rayların izi ve ufuk",
      "body": "Bir rayı, başlangıcı (X₀, Y₀, Z₀) ve doğrultusu (a, b, c) olan bir doğru gibi düşün. Ray boyunca ilerledikçe resimdeki yatay konum d·(X₀ + ta)/(Z₀ + tc) olur. c sıfırdan farklıysa t büyüdükçe bu değer d·a/c değerine yaklaşır. Başlangıç noktası artık sonucu etkilemez. Paralel raylar aynı kaçış noktasına yönelir. Resim düzlemine paralel traverslerin ise sonlu bir kaçış noktası yoktur.",
      "formula": "K = (d·a / c, d·b / c), &nbsp; c ≠ 0",
      "formulaNote": "Zemine paralel doğrultuların sonlu kaçış noktaları ufuk çizgisi üzerindedir. Yalnızca ileri gitmek, bakışın yönünü değiştirmediğin sürece bu noktaları kaydırmaz."
    },
    {
      "heading": "Bir kutunun iki kenarından bakış uzaklığına",
      "body": "Kutunun birbirine dik iki yatay kenarını uzat. Bakış yatayken ve iki kaçış noktası da sonluyken, asıl noktaya göre işaretli yatay konumları x₁ = d·cot φ ve x₂ = −d·tan φ olur. Kutunun dönüş açısı φ değişse de çarpımda tanjantla kotanjant birbirini götürür. Kamerayı yukarı veya aşağı θ kadar eğip yana yatırmazsan iki yatay bileşene de 1/cos θ çarpanı gelir.",
      "formula": "x₁ · x₂ = −d² / cos²θ",
      "formulaNote": "θ sıfırken x₁·x₂ = −d² olur. Bir kenar resim düzlemine paralelse iki sonlu koordinatla ölçüm yapamazsın."
    },
    {
      "heading": "Taş aralıklarını neden sabit oranla küçültemezsin?",
      "body": "Gözün karo cinsinden h yüksekte ve ilk sıranın d kadar gerisinde olsun. Enine çizgilerin ufka uzaklıkları hd/(d + k) biçiminde azalır. Bir bandın yüksekliği iki ardışık uzaklığın farkıdır. Örneğin d = 4 için ikinci bandın ilkine oranı 4/6, üçüncünün ikinciye oranı 5/7 olur. İki oranı da tek bir küçültme katsayısıyla tutturamazsın.",
      "formula": "y<sub>k</sub> = −h·d / (d + k), &nbsp; Δ<sub>k+1</sub> / Δ<sub>k</sub> = (d + k) / (d + k + 2)",
      "formulaNote": "Ön kenar resim düzlemindeyken ilk bant k = 0 ile başlar. Karelerin 45° eğimli köşegenleri ufukta asıl noktadan d uzaktaki uzaklık noktalarına yönelir."
    },
    {
      "heading": "Deseni hangi dönüşler yerinde bırakır?",
      "body": "İki bağımsız yönde yinelenen düzlem deseninde bir dönme simetrisi, öteleme kafesini kendisiyle eşler. Bu kafesin temel vektörlerini kullanırsan dönme matrisi tam sayılı olur. İzi olan 2cos(360°/n) tam sayı çıkmalıdır. Olası dönme dereceleri 1, 2, 3, 4 ve 6 ile sınırlıdır. Tek bir yıldızın beş kolu olabilir. Bu, sonsuz desenin tamamının da beş katlı dönme simetrisi taşıdığı anlamına gelmez. Dönmeler, ötelemeler, yansımalar ve kaymalı yansımalar birlikte 17 duvar kâğıdı grubu verir. Conway gösteriminde p4g grubunun işareti 4*2 olur. Maliyetleri 3/4 + 1 + 1/4 = 2 eder.",
      "formula": "Yıldızdan önceki n için (n − 1)/n, sonraki n için (n − 1)/(2n). Yıldız ve çarpı için 1, o için 2.",
      "formulaNote": "Geçerli bir düzlem duvar kâğıdı grubunda maliyetlerin toplamı 2 olur. Bu koşul, simetri türlerini sınıflandırmanın bir yoludur."
    }
  ],
  "lab": {
    "intro": "<a href='#bakis-noktasi-atolyesi'>Çemberi hangi noktadan görürsün?</a> Duvara çizilen biçimle ressamın hedefini karşılaştır. Bakış yerini tahmin ettikten sonra önce kutunun kenarlarını, ardından döşemenin köşegenlerini izle. Son iki deneyde bir motifin biçimini ve rengini değiştirerek hangi simetrilerin korunduğunu araştır.",
    "experiments": [
      {
        "title": "Kutuyu çevir, çarpım kıpırdamasın",
        "predict": "Kutuyu 30° konumundan 1° konumuna getirirken bir kaçış noktası uzaklaşıyor. Diğerinin konumu bunu nasıl dengeler?",
        "do": "Kaçış noktaları bölümünde <strong>İki noktalı</strong> seçeneğini aç. <strong>Kutunun yatay dönüşü</strong> değerini önce 1°, sonra 0° yap. <strong>K1 · K2 çarpımı</strong> kartını izle. Ardından <strong>Üç noktalı</strong> seçeneğini dene.",
        "observe": "1° konumunda K1 yaklaşık 57,29 d uzakta, K2 ise asıl noktanın yaklaşık 0,017 d solunda. Çarpım −d². 0° konumunda çarpım kartı boş kalır. 20° eğimli örnekte çarpım yaklaşık −1,1325 d² olur.",
        "explain": "0° konumunda bir kenar resim düzlemine paraleldir. Sonlu iki ölçü alamazsın. 20° eğimdeyse yatay konumların ikisi de 1/cos 20° katsayısıyla büyür."
      },
      {
        "title": "Göz kararı ile uzaklık noktası",
        "predict": "Her karo bandını öncekinin sabit r katı çizen bir ressam doğru r'yi seçerse döşemeyi kusursuz kurabilir mi?",
        "do": "02 · Döşeme ve uzaklık noktası sekmesinde <strong>Hepsi</strong>'ye bas, sonra <strong>Göz kararı: her bant öncekinin r katı</strong> kaydırıcısını 0,50'den 0,95'e gezdir ve <strong>Göz kararı kuralının hatası</strong> kartını oku. Sonra aşağıdaki ters problemde <strong>Ufukta seçtiğin nokta</strong> kaydırıcısını 9,0'dan 5,0'a getir; <strong>Yeni resim</strong>'e basıp yeniden ara.",
        "observe": "r = 0,67'de hata 0,312 karo (8. çizgide, h'ye göre 15,6 %). Kaydırıcıdaki en iyi değer r = 0,78'dir ve orada bile 0,022 karo kalır; hiçbir r sıfır vermez. <strong>Ardışık bant oranı</strong> kartı en öndeki iki bant için Δ₁/Δ₀ = 0,750, en arkadaki iki bant için Δ₇/Δ₆ = 0,857 gösterir (Δ₀ en öndeki bant, formüldeki gibi). <strong>Uzaklık noktası</strong> kartı K'den 6,00 karo sağda, göz uzaklığı d ile aynı. Ters problemde 9,0'da köşegen köşeleri en çok 2,182 karo ıskalar, 5,0'da \"Tam isabet\" yazar; yeni resmin yanıtı 3,0 karodur.",
        "explain": "Bant oranı (d + k)/(d + k + 2) sabit değil, derinlikle 1'e yaklaşır; sabit bir r ancak bir yerde doğru olabilir. Köşegen ise kendiliğinden doğrudur: 45°'lik doğrultunun kaçış noktası d·1/1 = d'de durur, bu yüzden köşegeni karo köşelerinden geçiren nokta ressamın göz uzaklığını verir."
      },
      {
        "title": "Anamorfik resmi doğru yerden görmek",
        "predict": "Duvara 20°'lik sıyırma bakış için çizilmiş bir çember tam karşıdan kaç kat uzamış görünür? 1 / sin 20° = 2,924 mü?",
        "do": "03 · Anamorfoz sekmesini varsayılanda aç (tasarım açısı 20°, senin bakış açın 90°, görünen genişlik 12°). Kartları oku, sonra <strong>Doğru noktadan bak</strong>'a bas. Ardından <strong>Şeklin görünen genişliği</strong>'ni 4°'ye, sonra 30°'ye, en son 40°'ye getir.",
        "observe": "Duvardaki uzama 3,056 kat; kural 2,924, fark 4,5 %. Tam karşıdan görülen en-boy da 3,056 × asıl, biçim sapması 47,5 %. <strong>Doğru noktadan bak</strong> ile gördüğün en-boy 1,000 × asıl ve sapma 0,0 % olur. 4°'lik şekilde uzama 2,937'ye, yani kurala iner; 30°'lik şekilde 4,328'e fırlar. 40°'de uzama kartı boşalır (—) ve durum satırı şeklin bu açı için çizilemeyeceğini söyler.",
        "explain": "1 / sin θ kuralı uzaktan bakışın afin yaklaşımıdır: şeklin her yeri gözden aynı uzaklıkta sayılır. Şekil genişledikçe göze yakın ucu ile uzak ucu farklı açılardan görülür; uzak uç yüzeye 20° − 15° = 5° gibi çok sığ bir açıyla vurulur ve duvarda hızla uzar. Tam hesap ise ışın ile duvarın kesişimidir; doğru noktadan bakan göz, ışınları aynı yoldan geri izler. 40°'lik şeklin yarısı 20°'dir: uzak kenara giden ışın duvarla 20° − 20° = 0° açı yapar, duvara paralel gider ve hiçbir yerde duvara değmez."
      },
      {
        "title": "Motif simetrisi grubu büyütür, renk küçültür",
        "predict": "p4 grubuyla, kendi aynası olan bir yaprağı çoğaltırsan desen her zaman p4 mü kalır? Bir üçgen döşemesini iki renge boyamak grubu nasıl değiştirir?",
        "do": "04 · Şerit ve duvar kâğıdı sekmesinde varsayılanı oku. Sonra <strong>Grup</strong> menüsünden p4, <strong>Motif</strong>'ten Yaprak seç; <strong>Motifin yeri</strong> yatay ve dikeyi 0,30, <strong>Motifin dönüşü</strong>'nü 315° yap, sonra 320°'ye çevir. Son olarak 05 · İslam geometrik desenleri sekmesindeki <strong>Renkleri hesaba kat</strong> kutusunu aç kapa.",
        "observe": "Varsayılan p4g · 4*2 (hücrede 8 motif); bulunan grup da p4g, aynalar 2 doğrultuda, ayna dışı kayan yansıma 4 doğrultuda, orbifold maliyeti 2,000. Yaprak 315°'de bulunan grup p4m · *442'ye çıkar, aynalar 4 doğrultuda görünür; 320°'de yine p4 olur. Renkli üçgen döşemesi p3m1 (*333), renksiz p6m (*632) çıkar.",
        "explain": "315°'de yaprağın kendi ekseni kare kafesin bir köşegenine oturur ve p4'ün dört döndürmesi bu aynayı dört doğrultuya taşır: desen seçtiğinden daha simetrik olur. Renk ise tersine çalışır: yukarı bakan üçgeni aşağı bakana taşıyan 6 katlı döndürmeler ve kenar aynaları rengi bozar. Elhamra sayımlarındaki ayrılığın bir kaynağı tam budur."
      }
    ]
  },
  "wow": [
    {
      "title": "Merdivenden bakılan kafatası",
      "body": "Hans Holbein'ın (Genç) 1533 tarihli <em>Elçiler</em>'i meşe üzerine yağlıboyadır, yaklaşık 207 × 209,5 cm'dir ve 1890'da satın alındığından beri Londra'daki National Gallery'dedir. İki adamın ayaklarının önünde çapraz uzanan gri leke, resme sağ üstten ya da sol alttan, yüzeye çok yakın bir açıyla bakınca kafatasına dönüşür. Resmin bir merdiven boşluğuna asılmak için tasarlandığı sık anlatılır; ama Dinteville'in Polisy'deki şatosunda resim için uygun bir bakış yeri belirlenememiştir."
    },
    {
      "title": "Kaçış noktası kâğıda sığmayabilir",
      "body": "Kutunun bir yüzünü sana doğru çevirirken bir kenar ailesinin kaçış noktası çok uzağa gider. Nokta sayfanın dışına çıktığında bile cetvelle uzattığın kenarların yönü onun hangi tarafta kaldığını söyler."
    },
    {
      "title": "Herkesin sekizgen sandığı ongen kule",
      "body": "Meraga'daki Gümbed-i Kabud, beşli simetrili tuğla süslemesi yüzünden yarı kristal tartışmasının merkezindeydi. Carol Bier 2011'de, tartışmaya katılanların hepsinin yapıyı sekizgen saydığını, oysa kulenin planının ongen olduğunu gösterdi; bu, 1937'de alanda çizilen planlarda zaten görülüyordu. Süslemedeki beşli ve onlu düzen, binanın on kenarlı planında da vardı."
    }
  ],
  "worked": {
    "title": "Bir dolabın kenarlarıyla resme bakış yerini bul",
    "prompt": "Bir dolabın birbirine dik iki yatay kenarını uzattın. Ufukta asıl noktanın 45 cm sağında ve 20 cm solunda iki kaçış noktası buldun. Bakış yatay. Resme nereden bakmalı, dolapla hizalı kare karoların köşegenlerini nereye uzatmalısın?",
    "steps": [
      "Asıl noktayı sıfır al. Sağa +45 cm, sola −20 cm yaz. Çarpım −900 cm² olduğuna göre d = √900 cm = 30 cm. Gözünü asıl noktanın tam karşısına, resimden 30 cm uzağa yerleştir.",
      "Dolabın açısını bulmak için tan φ = 20/30 eşitliğini kullan. Yaklaşık 33,7° elde edersin. Öteki kenarla kontrol et. 30 cm × cot φ = 45 cm.",
      "Karelerin köşegenleri kenarlarla 45° yapar. İki açı için 30·cot(φ + 45°) = 6 cm ve 30·cot(φ − 45°) = −150 cm bulursun. İkinci noktanın resmin dışında kalması mümkündür.",
      "Aynı yatay ölçüleri 20° yukarı bakan bir kamerada alsaydın d = 30·cos 20° ≈ 28,2 cm çıkardı. Demek ki eğim bilgisi de gerekli.",
      "Kutunun yatay dönüşünü 34° yap. Ölçülen 1,483 d ve −0,675 d değerlerini 30 cm ile çarp. Yaklaşık 44,5 cm ve −20,2 cm bulman, açıyı tam dereceye yuvarlamanla uyumlu."
    ],
    "result": "Dik kenarların kaçış noktaları asıl noktanın iki yanında 45 cm ve 20 cm uzaklıktadır. Yatay bakış varsayımında göz uzaklığı bu ikisinin geometrik ortalaması olan 30 cm’dir. Yaklaşık 33,7° dönüşle karoların köşegenleri 6 cm sağda ve 150 cm solda birleşir. Bu hesabı başka bir resme taşımadan önce kenarların dikliğini ve asıl noktanın yerini bilmek gerekir."
  },
  "misconceptions": [
    {
      "myth": "Uzaktaki karolar her sırada aynı oranda küçülür.",
      "truth": "Bant oranı (d + k)/(d + k + 2), derinlikle 1'e yaklaşır: yakın bantlar hızla, uzaktakiler yavaş küçülür. Sayfada en iyi sabit oran (r ≈ 0,78) bile 0,022 karo, r = 0,67 ise 0,312 karo sapar. Doğru yapı köşegeni uzaklık noktasına çizmektir."
    },
    {
      "myth": "Rayların görüntüleri birleşiyorsa rayların aralığı gitgide azalır.",
      "truth": "Aynı genişliği farklı derinliklerde görüyorsun. Gerçek aralık sabitken resimdeki aralık derinlikle ters orantılı küçülür."
    },
    {
      "myth": "Beş katlı simetrili, düzenli yinelenen bir duvar kâğıdı yapılabilir.",
      "truth": "Bir döndürmenin kafes tabanındaki matrisinin izi tam sayı olmalı; 2cos 72° = 0,618 değildir. Beşli simetri bir rozette, yerel bir bölgede ya da Penrose döşemesi gibi yinelenmeyen düzenlerde vardır; iki yönde yinelenen bir desende yoktur."
    },
    {
      "myth": "Elhamra'da 17 grubun hepsinin bulunduğu kanıtlanmış bir olgudur.",
      "truth": "Sonuç sayım ölçütüne bağlıdır: renkler sayılıyor mu, örgülerde hangi şeridin üstte olduğu hesaba katılıyor mu, yıpranmış parçalar dahil mi? Aynı üçgen döşemesi renkle p3m1, renksiz p6m'dir. Kaynaklar farklı sayılar verir; bu soru bir ölçüm kadar bir tanım sorusudur."
    }
  ],
  "glossary": [
    {
      "term": "Merkezî izdüşüm",
      "definition": "Her noktayı, göze giden ışının resim düzlemini deldiği noktaya taşıyan dönüşüm; perspektif resmin geometrisi."
    },
    {
      "term": "Kaçış noktası",
      "definition": "Aynı doğrultudaki paralel doğruların resimde buluştuğu nokta; o doğrultunun sonsuzdaki noktasının görüntüsü."
    },
    {
      "term": "Uzaklık noktası",
      "definition": "Kareli zeminde 45°'lik köşegenlerin kaçış noktası; asıl noktaya uzaklığı gözün resme uzaklığına eşittir."
    },
    {
      "term": "Anamorfoz",
      "definition": "Ancak belirli bir noktadan ya da bir aynayla bakınca doğru görünen, bilerek bozulmuş izdüşüm."
    },
    {
      "term": "İzometri",
      "definition": "Uzaklıkları koruyan dönüşüm; düzlemde öteleme, döndürme, yansıma ya da kayan yansımadır."
    },
    {
      "term": "Kayan yansıma",
      "definition": "Bir eksene göre yansıyıp aynı eksen boyunca kaymak; ayak izi dizisindeki sol ve sağ ayak gibi."
    },
    {
      "term": "Duvar kâğıdı grubu",
      "definition": "İki bağımsız yönde yinelenen bir desenin bütün simetrilerinin oluşturduğu grup; tam 17 tane vardır."
    },
    {
      "term": "Orbifold işareti",
      "definition": "Thurston ve Conway'in, döndürme merkezlerini rakamla, aynayı * ile, aynasız kayan yansımayı × ile yazan simetri gösterimi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Perspektifin üniversitedeki adı <strong>projektif geometri</strong>dir ve en çok <strong>Lineer Cebir</strong> ile <strong>Bilgisayarla Görme</strong> derslerinde karşına çıkar. Bir noktayı (X, Y, Z, 1) homojen koordinatlarıyla yazınca kamera tek bir 3 × 4 matrise dönüşür ve x = d·X/Z bölmesi en sona kalan tek doğrusal olmayan adımdır. Kaçış noktası, son koordinatı 0 olan bir \"noktanın\" görüntüsüdür; K1·K2 = −d² bağıntısı, bir fotoğraftaki dik doğrultulardan makinenin odak uzaklığını bulan kalibrasyon yönteminin en basit hâlidir. Çapraz oran, Desargues teoremi ve konikler projektif geometri dersinin ilk haftalarıdır; bilgisayar grafiğinde aynı matrisler her karede milyonlarca kez çalışır.",
      "Simetri tarafı <strong>Soyut Cebir</strong> (grup, alt grup, eşlenik sınıflar) ve <strong>Kristalografi</strong> derslerine bağlanır. Rozetlerin C<sub>n</sub> ve D<sub>n</sub> grupları ilk sonlu gruplardır; 7 şerit ve 17 duvar kâğıdı grubu, üç boyutta kristallerin 230 uzay grubunun iki boyutlu provasıdır. Orbifold maliyetinin 2 etmesi, <strong>Topoloji</strong> dersindeki Euler karakteristiği ve Gauss–Bonnet teoreminin bir gölgesidir. Beşli simetrinin kafese sığmayışı ise yarı kristallerin ve aperiyodik döşemelerin kapısını açar."
    ],
    "topics": [
      "Projektif geometri",
      "Homojen koordinatlar",
      "Kamera kalibrasyonu",
      "Grup teorisi",
      "Kristalografik kısıtlama",
      "Orbifoldlar ve Euler karakteristiği",
      "Aperiyodik döşemeler"
    ]
  },
  "quiz": [
    {
      "question": "Görüntü düzlemine paralel eş traverslerden biri 320, diğeri 160 birim genişliğinde görünüyor. Kısa görünenin derinliği ne kadardır?",
      "options": [
        "Yarısı",
        "İki katı",
        "Dört katı",
        "Aynı"
      ],
      "answer": 1,
      "explanation": "Aynı genişlik yarı boyda görünüyorsa d·W/Z bağıntısında payda iki katına çıkmıştır."
    },
    {
      "question": "Orbifold maliyetlerine göre hangi işaret hiçbir duvar kâğıdı grubuna karşılık gelmez?",
      "options": [
        "4*2",
        "*632",
        "3*3",
        "*443"
      ],
      "answer": 3,
      "explanation": "*443: yıldız 1, yıldızdan sonraki iki 4 için 3/8 + 3/8, 3 için 2/6; toplam 2,083 > 2. Ötekiler tam 2 eder: 4*2 = 3/4 + 1 + 1/4; *632 = 1 + 5/12 + 4/12 + 3/12; 3*3 = 2/3 + 1 + 1/3."
    },
    {
      "question": "Yüzeye 30° açıyla bakan bir göz için tasarlanmış anamorfik bir şekil, duvara yaklaşık kaç kat uzatılarak çizilir ve şekil genişledikçe bu sayı nasıl değişir?",
      "options": [
        "1,5 kat; genişlikten bağımsız",
        "2 kat; şekil genişledikçe büyür",
        "0,5 kat; şekil genişledikçe küçülür",
        "3 kat; genişlikten bağımsız"
      ],
      "answer": 1,
      "explanation": "Uzaktan bakış kuralı 1 / sin 30° = 2 verir; sayfa 12°'lik şekil için 2,034 kat ölçer. Kural şeklin her yerini gözden aynı uzaklıkta sayar; şekil genişleyince uzak ucu duvara daha sığ bir açıyla düşer ve uzama kuralı aşar."
    }
  ],
  "next": [
    {
      "href": "grup-teorisi.html",
      "title": "Grup Teorisi: Simetrinin Cebiri",
      "why": "Düzgün çokgenin döndürme ve yansımalarını birleştir, Cayley tablosunu ve alt grup kafesini kur: rozet gruplarının cebiri."
    },
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Döndürme, ayna ve gerilmeyi matrislerle yaz, determinantı alan çarpanı olarak ölç; izometrilerin ve anamorfozun afin dilinin lineer cebiri."
    },
    {
      "href": "penrose-dosemesi.html",
      "title": "Penrose Döşemesi Laboratuvarı",
      "why": "Kafese sığmayan beşli simetrinin döşemesi: Robinson üçgenlerini altın oranla böl ve aperiyodikliğin nereden geldiğini gör."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı: Kemer, Kubbe, İtki Çizgisi ve Oran",
      "why": "Çizimden yapıya: kemerin itki çizgisi, kubbenin halka kuvvetleri, Vitruvius'un modülleri ve altın oran iddialarına eleştirel bir bakış."
    }
  ],
  "sources": [
    {
      "title": "Gentili, Simonutti, Struppa · The Mathematics of Painting (arXiv:2210.13295)",
      "url": "https://arxiv.org/abs/2210.13295",
      "note": "Rönesans resminden projektif geometriye: Alberti'nin penceresi, costruzione legittima, uzaklık noktasının göz uzaklığına eşitliği; örnek resimler ve hesaplar (İngilizce)."
    },
    {
      "title": "Wikipedia · Perspective (graphical)",
      "url": "https://en.wikipedia.org/wiki/Perspective_(graphical)",
      "note": "Brunelleschi'nin deneyleri ve kaynakların çekinceleri, Alberti, Piero della Francesca, Dürer ve kaçış noktası türleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Wallpaper group",
      "url": "https://en.wikipedia.org/wiki/Wallpaper_group",
      "note": "17 grubun kristalografik ve orbifold adları, kristalografik kısıtlama, Fedorov (1891) ve Pólya (1924); her grup için örnek desenler (İngilizce)."
    },
    {
      "title": "Wikipedia · Islamic geometric patterns",
      "url": "https://en.wikipedia.org/wiki/Islamic_geometric_patterns",
      "note": "Desenlerin tarihi, Hankin'in değen çokgenleri, girih karoları ve Lu–Steinhardt önerisi, Elhamra sayımları üzerine not (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 500,
      "question": "Ortaya yakın bir traversle önündeki traversi izle. İleri giderken resimdeki açıklıklarına ne oldu?",
      "description": "Kamera ilerlerken yakındaki traversler ekranın altına doğru genişliyor. Uzakta kalan aralıklar daha dar."
    },
    "Kılavuzları göster": {
      "at": 500,
      "question": "İki işaretli traversin boyları hangi oranı veriyor ve ufuktaki artı nereye denk geliyor?",
      "description": "Yakın travers 160, uzaktaki yaklaşık 107 birim genişliğinde. İki rayın uzantısı ufuktaki artıya yöneliyor."
    }
  }
};
