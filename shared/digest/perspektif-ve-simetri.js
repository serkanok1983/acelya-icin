window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["perspektif-ve-simetri"] = {
  "predict": "Kamera ileri giderken iki traversin görüntüleri ne kadar genişleyecek? Ufukta rayların yöneldiği noktayı işaretlesen o nokta yer değiştirir mi?",
  "transfer": {
    "prompt": "Bir koridor fotoğrafında birbirine eş iki pencere levhası 90 ve 60 piksel genişliğinde görünüyor. Levhaların ikisi de görüntü düzlemine paralel. Uzak levhanın derinliği yakındakinin kaç katı? Uzak levha hafifçe dönükse aynı kararı verebilir misin?",
    "answer": "Derinlik oranı görünen enlerin ters oranıdır. Uzak levha 90 / 60 = 1,5 kat derinde. Levha dönükse iki ucun derinlikleri de farklılaşır. Görünen daralmayı yalnızca uzaklaşmaya bağlayamam. Bir açı ölçüsüne ya da o levhanın da tam karşıdan görüldüğü ikinci bir görüntüye bakarım."
  },
  "slug": "perspektif-ve-simetri",
  "title": "Perspektif ve Simetri: Ressamın Geometrisi",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Aynı çiniyi avlunun iki ucunda ölç. Göz hizasından ve tepeden bakınca hangi uzunluklar, hangi simetriler korunuyor?",
  "hook": "İstasyonda iki rayın arasına aynı boyda yüzlerce travers döşendi. Çiziminde hepsine eşit yer verirsen yol bir merdivene benziyor. Peki dördüncü traversi nereye çizeceğine üçüncüden bakarak karar verebilir misin?",
  "bigIdea": "Bir yüzeyin <strong>planında</strong> eşit adımları cetvelle tekrarlayabilirsin. <strong>Perspektif çizimde</strong> aynı adımın görüntüsü derinliğe bağlıdır. Bu yüzden bir döşemedeki tekrarları incelerken önce karonun gerçek biçimini, sonra resmin hangi açıdan çizildiğini düşün.",
  "story": [
    "Bir peronun kare taşlarından birinin üstüne tebeşirle küçük bir ok çiz. Yanındaki taşa geçip oku aynı yere kopyala. Zemini tam tepeden görsen iki oku eşleştirmek için bir karo yana kayman yeterdi. Şimdi peronun başına dön, uzaklaşan oklara göz hizandan bak. Fotoğrafta bir karo kaç santimetre?",
    "Sorunun tek bir cevabı yok. Yakında bir karo kadar ilerlemekle uzakta bir karo kadar ilerlemek, fotoğrafta iki ayrı uzunluk verir. Yine de kaybolmayan bir ipucu var. Rayların ve aynı doğrultudaki karo kenarlarının izlerini uzatırsan hepsi ufukta aynı noktaya yönelir. Bu noktayı kullanarak yeni sıraları çizmeye başlayabilirsin.",
    "Yerdeki örüntüyü anlamak için bir adım geri git. Taşların tepeden planını çiz ve her oka çeyrek dönüş uygula. Taşlar yeniden üst üste gelebilir ama okların ucu başka yöne bakar. Simetriyi sınarken hangi ayrıntıların aynı kalmasını istediğini belirtmelisin. Desene renk eklendiğinde bu kararın nasıl değiştiğini atölyede deneyebilirsin.",
    "Bir desenin simetrilerini sayarken yöntemini de yaz. Örneğin aynı yıldız, bir karoda mavi, yanındakinde kiremit rengi olsun. Biçimleri eşlemek isteyen kişi bir karo kayar. Rengi de korumak isteyen iki karo kayar. Elhamra’daki desenlere ilişkin farklı sayımları incelerken başka sorular da sorabilirsin. Yıpranmış bir köşeyi nasıl tamamladın? Kesişen şeritlerden hangisinin üstte olduğunu hesaba kattın mı?"
  ],
  "core": [
    {
      "heading": "İki ucu camda işaretle",
      "body": "Pencereye yaklaş ve dışarıdaki bir tabelanın iki ucunu tek gözle bakarak camda işaretlediğini düşün. Gözünden uçlara giden iki doğru camda bir aralık bırakır. O aralık, tabelanın bu bakış yerinden görünen enidir.",
      "more": "Görünen en neden yarıya iniyor?",
      "further": "Tabelayı cama paralel tut. Gözünden cama ve tabelaya uzanan iki benzer üçgen çiz. Camın gözüne uzaklığı d, tabelanın eni W ve bakış doğrultusundaki derinliği Z ise camdaki en d × W / Z olur. Tabelanın derinliği iki katına çıkınca işaretlerin arasındaki uzaklık yarıya iner.",
      "advancedFormula": true,
      "formula": "x = d·X / Z, &nbsp; y = d·Y / Z",
      "formulaNote": "Resim düzlemindeki x ve y konumlarını, gözden cama indirilen dikin ayağından ölç. Burası asıl noktadır."
    },
    {
      "heading": "Raylar yaklaşır, traversler neden yaklaşmaz?",
      "body": "Bakışın tam rayların doğrultusunda olsun. İki rayı kâğıt üzerinde uzatırsan ufukta aynı <strong>kaçış noktasına</strong> yönelirler. Traversler ise cama paralel. Her birinin eni derinlikle değişse de çizimde birbirlerine paralel kalırlar.",
      "more": "Bir yönü izlerken başlangıç noktasına ne olur?",
      "further": "Bir rayı, başlangıcı (X₀, Y₀, Z₀) ve doğrultusu (a, b, c) olan bir doğru gibi düşün. Ray boyunca ilerledikçe resimdeki yatay konum d·(X₀ + ta)/(Z₀ + tc) olur. c sıfırdan farklıysa t büyüdükçe bu değer d·a/c değerine yaklaşır. Başlangıç noktası artık sonucu etkilemez. Paralel raylar aynı kaçış noktasına yönelir. Resim düzlemine paralel traverslerin ise sonlu bir kaçış noktası yoktur.",
      "advancedFormula": true,
      "formula": "K = (d·a / c, d·b / c), &nbsp; c ≠ 0",
      "formulaNote": "Zemine paralel doğrultuların sonlu kaçış noktaları ufuk çizgisi üzerindedir. Yalnızca ileri gitmek, bakışın yönünü değiştirmediğin sürece bu noktaları kaydırmaz."
    },
    {
      "heading": "İkinci sırayı nereye çizersin?",
      "body": "Öndeki iki karo kenarını çiz ve derinliğe giden doğruları ufukta birleştir. Arka sırayı göz kararıyla yerleştirirsen çizgiler fazla sıkışabilir. Bakışın yatay, ön kenar cama paralelse karelerin köşegenleri de sana ikinci bir kılavuz verir.",
      "more": "Karo sıralarının yüksekliği nasıl azalır?",
      "further": "Gözün karo cinsinden h yüksekte ve ilk sıranın d kadar gerisinde olsun. Enine çizgilerin ufka uzaklıkları hd/(d + k) biçiminde azalır. Bir bandın yüksekliği iki ardışık uzaklığın farkıdır. Örneğin d = 4 için ikinci bandın ilkine oranı 4/6, üçüncünün ikinciye oranı 5/7 olur. İki oranı da tek bir küçültme katsayısıyla tutturamazsın.",
      "advancedFormula": true,
      "formula": "y<sub>k</sub> = −h·d / (d + k), &nbsp; Δ<sub>k+1</sub> / Δ<sub>k</sub> = (d + k) / (d + k + 2)",
      "formulaNote": "Ön kenar resim düzlemindeyken ilk bant k = 0 ile başlar. Ön kenar cama paralelse karelerin köşegenleri ufukta asıl noktadan d uzaktaki uzaklık noktalarına yönelir."
    },
    {
      "heading": "Yıldızın rengi korunuyor mu?",
      "body": "Bir yıldız desenini saydam kâğıda kopyala. Kâğıdı sağa kaydırınca yıldızların bütün uçları örtüşüyor mu? Yana kaydırma bir <strong>öteleme</strong>. Desenin simetrisi sayılması için seçtiğin her ayrıntıyı eşleştirmeli. Renkleri de işin içine katınca gereken adım uzayabilir.",
      "more": "Tek yıldızın simetrisi bütün döşemeye yayılır mı?",
      "further": "Tek bir yıldızın beş kolu olabilir. İki bağımsız yönde yinelenen düzlem deseninde ise dönme simetrisi, öteleme kafesini kendisiyle eşlemeli. Bu kafesin temel vektörleriyle yazılan dönme matrisinin izi tam sayı olur. 2cos(360°/n) ancak n = 1, 2, 3, 4 veya 6 için tam sayı çıkar. Beş kollu bir yıldızı tek başına döndürmekle bütün deseni döndürmek bu yüzden farklı sorular."
    },
    {
      "heading": "Bir fotoğraftan bakış yerini bulabilir misin?",
      "body": "Bir dolabın dik kesişen yatay kenarlarını iki yana uzat. Her doğrultuda bir kaçış noktası bulursan bunların asıl noktaya uzaklıklarından fotoğrafın hangi mesafeden bakılmak üzere kurulduğunu hesaplayabilirsin. Önce kameranın eğimini bilmen gerekir.",
      "more": "İki kaçış noktasından uzaklık hesabı",
      "further": [
        "Kutunun birbirine dik iki yatay kenarını uzat. Bakış yatayken ve iki kaçış noktası da sonluyken, asıl noktaya göre işaretli yatay konumları x₁ = d·cot φ ve x₂ = −d·tan φ olur. Kutunun dönüş açısı φ değişse de çarpımda tanjantla kotanjant birbirini götürür. Kamerayı yukarı veya aşağı θ kadar eğip yana yatırmazsan iki yatay bileşene de 1/cos θ çarpanı gelir.",
        "Örneğin yatay bakışta sağdaki kaçış noktası +45 cm, soldaki −20 cm konumunda olsun. K1·K2 = −900 cm² olduğundan d = 30 cm. Kutunun yatay dönüşü yaklaşık 33,7° olur. Aynı ölçüleri 20° yukarı bakan bir kamerada alsaydın d = 30 × cos 20° ≈ 28,2 cm bulurdun."
      ],
      "advancedFormula": true,
      "formula": "x₁ · x₂ = −d² / cos²θ",
      "formulaNote": "θ sıfırken x₁·x₂ = −d² olur. Bir kenar resim düzlemine paralelse iki sonlu koordinatla ölçüm yapamazsın."
    }
  ],
  "lab": {
    "intro": "Avlunun kenarlarını bir kutunun kenarları gibi uzat. Ardından <a href=\"#bakis-noktasi-atolyesi\">çemberin hangi noktadan düzgün görüneceğini tahmin et</a>. Aynı çizime başka bir yerden bakınca nelerin değiştiğini kaydet.",
    "experiments": [
      {
        "title": "Kutunun iki kaçış noktası",
        "predict": "Kutuyu 30° konumundan 1° konumuna getirirken bir kaçış noktası uzaklaşıyor. Diğerinin konumu bunu nasıl dengeler?",
        "do": "Kaçış noktaları bölümünde <strong>İki noktalı</strong> seçeneğini aç. <strong>Kutunun yatay dönüşü</strong> değerini önce 1°, sonra 0° yap. <strong>K1 · K2 çarpımı</strong> kartını izle. Ardından <strong>Üç noktalı</strong> seçeneğini dene.",
        "observe": "1° konumunda sağdaki kaçış noktası yaklaşık 57,29 d, soldaki yaklaşık 0,017 d uzakta. İşaretli koordinatların çarpımı −d². 0°’de çarpım kartı boş. 20° eğimli örnekte çarpım yaklaşık −1,1325 d².",
        "explain": "0° konumunda bir kenar resim düzlemine paraleldir. Sonlu iki ölçü alamazsın. 20° eğimdeyse yatay konumların ikisi de 1/cos 20° katsayısıyla büyür.",
        "id": "deney-kutuyu-cevir-carpim-kipirdamasin"
      },
      {
        "title": "Her sırayı aynı oranda daraltmayı dene",
        "predict": "Bir karo sırasını öncekinin dörtte üçü kadar yüksek çizersen bu oran en arka sırada da tutar mı?",
        "do": "Döşeme ve uzaklık noktasında “Hepsi”ni seç. “Göz kararı” değerini önce 0,75, sonra 0,78 yap. Öndeki ve arkadaki iki bant arasındaki oranları oku. Ters problemde seçtiğin noktayı 9,0’dan 5,0’a getir.",
        "observe": "İlk iki bant için oran 0,750, son iki bant için 0,857. İlk ayarlarda sabit 0,78 oranıyla bile 8. çizgide 0,022 karo fark kalıyor. Ters problemde 5,0’da köşegen köşelerden geçiyor.",
        "explain": "Bantlar arkaya gittikçe daralıyor. Ama bir öncekine göre kaybettikleri pay azalıyor. Köşegeni izlediğinde her çizgiye ayrı ayrı göz kararıyla yer seçmen gerekmiyor.",
        "id": "deney-goz-karari-ile-uzaklik-noktasi"
      },
      {
        "title": "Duvarda oval, bir bakış yerinde çember",
        "predict": "Bir çemberi çok eğik bir açıdan görebilmek için ressam duvarda nasıl bir şekil çizer?",
        "do": "Anamorfozda tasarım açısını 20°, görünen genişliği 12° yap. Tam karşıdan bak, sonra “Doğru noktadan bak”ı seç. Genişliği 4°, 30° ve 40° yapmayı dene.",
        "observe": "Duvara gereken uzama yaklaşık 3,06 kat. Doğru yerden baktığında görüntü yeniden çember. 4° genişlik için uzama yaklaşık 2,94 kat, 30° için 4,33 kat. 40°’de hesap duruyor.",
        "explain": "40°’nin yarısı 20° eder. Uzak kenara giden ışın duvara paralel kaldığından duvarda işaretlenecek bir nokta bulamazsın. Dar şekillerde 1 / sin 20° ≈ 2,92 yaklaşımı işe yarıyor. Genişlik arttıkça iki ucun uzaklık farkı önem kazanıyor.",
        "id": "deney-anamorfik-resmi-dogru-yerden-gormek"
      },
      {
        "title": "Yaprağın açısı ve üçgenin rengi",
        "predict": "Bir yaprağı 5° çevirmek bütün desenin aynalarını ortadan kaldırabilir mi? Peki iki renkli bir döşemede renkleri saymamak neyi değiştirir?",
        "do": "Şerit ve duvar kâğıdında p4 grubunu, “Yaprak” motifini seç. İki konumu da 0,30 yap. Motifi 315°’den 320°’ye çevir. Ardından İslam geometrik desenlerinde “Renkleri hesaba kat” seçimini değiştir.",
        "observe": "315°’de dört ayna doğrultusu bulunan p4m, 320°’de p4 çıkıyor. Üçgen döşemesinde renklerle p3m1, renksiz p6m bulunuyor.",
        "explain": "İlk açıda yaprağın ekseni karenin köşegenine denk geliyor. Biraz çevirince bu eşleşme bozuluyor. Üçgenleri 60° döndürdüğünde ise biçimler örtüşse bile renkler yer değiştirebilir.",
        "id": "deney-motif-simetrisi-grubu-buyutur-renk-kucultur"
      }
    ]
  },
  "wow": [
    {
      "title": "Tablonun önünde birkaç adım",
      "body": "Holbein’ın <em>Elçiler</em> tablosunda iki kişinin ayakları önünde uzayan gri biçime bak. Önden tanımak zordur. Yüzeye çok eğik bir açıdan bakınca bir kafatası seçilir. Duvardaki uzatılmış çemberi incelerken buna benzer bir bakış aradın."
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
    "title": "Dört sıranın en arkasındaki karo",
    "prompt": "Ön sıradaki bir karonun sana bakan kenarı çizimde 48 birim. Bu kenar gözünden dört karo ileride. Ön kenardan başlayarak arka arkaya dört sıra karo döşenmiş. En arkadaki sınırda bir karonun eni 24 birim mi, 12 birim mi olur?",
    "steps": [
      "Öndeki kenarın derinliğini 4 al. Aynı doğrultuda dört sıra ilerle. Son kenarın derinliği 4 + 4 = 8 karo.",
      "Bütün karolar eşit. Gerçek genişlik ve camın göze uzaklığı sabit. Bu yüzden yeni eni bulmak için eski eni eski derinlikle çarpıp yeni derinliğe böl.",
      "Arka kenar 48 × 4 / 8 = 24 birim. Arada, derinlik 6 iken genişlik 48 × 4 / 6 = 32 birimdi.",
      "İlk iki sırada 48’den 32’ye, kalan iki sırada 32’den 24’e indik. Aynı sayıda sıra geçtik ama önce 16, sonra 8 birim kaybettik."
    ],
    "result": "Son kenar 24 birim. Şimdi çizimi plana çevirdiğinde en öndeki ve en arkadaki ölçüleri yeniden oku. Bir yıldızı yanındakine taşıyan ötelemenin ne zaman tek bir cetvel aralığıyla gösterilebildiğine bak."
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
      "truth": "İki yönde periyodik desenin dönme matrisinde iz tam sayı olmalıdır. Beşli dönmede 2cos 72° yaklaşık 0,618 eder. Bu bir tam sayı olmadığı için beşli dönme bir rozette mümkün olsa da bu tür bir kafesin tamamını koruyamaz."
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
      "Bir dolabın dik kenarlarıyla bulduğun <strong>K1·K2</strong> çarpımını daha ileri götür. Bakış yatay ve göz uzaklığı 30 cm olsun. Kutunun dönüşünü 33,7° bulduysan kutuyla hizalı karelerin köşegenleri için bu açıya 45° ekler ve çıkarırsın. Kaçış noktalarını 30 × cot(33,7° ± 45°) ile hesaplarsan biri asıl noktanın yaklaşık 6 cm sağında, öteki 150 cm solundadır. Nokta kâğıt dışında da kalsa çizgiye yön verir. Projektif geometri, bu tür eşleşmeleri kamera kalibrasyonuna ve bilgisayarla görmeye taşır.",
      "Simetri tarafı <strong>Soyut Cebir</strong> (grup, alt grup, eşlenik sınıflar) ve <strong>Kristalografi</strong> derslerine bağlanır. Rozetlerin C<sub>n</sub> ve D<sub>n</sub> grupları ilk sonlu gruplardır; 7 şerit ve 17 duvar kâğıdı grubu, üç boyutta kristallerin 230 uzay grubunun iki boyutlu provasıdır. Orbifold maliyetinin 2 etmesi, <strong>Topoloji</strong> dersindeki Euler karakteristiği ve Gauss–Bonnet teoreminin bir gölgesidir. Beşli simetrinin kafese sığmayışı ise yarı kristallerin ve aperiyodik döşemelerin kapısını açar.",
      "Sonsuza uzanan bir düzlem desenindeki simetrileri Conway gösteriminde okuyabilirsin. Bir n sayısı yıldızdan önceyse (n − 1)/n, sonraysa (n − 1)/(2n) katkı verir. Yıldızın katkısı 1. Örneğin p4g grubunun işareti 4*2 için toplam 3/4 + 1 + 1/4 = 2 olur. *443 işaretini dene. 1 + 3/8 + 3/8 + 2/6 değeri 2’yi aştığı için bu işaret hiçbir duvar kâğıdı grubuna uymaz."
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
      "question": "Bir şeritte aynı yıldız mavi, sarı, mavi, sarı diye eşit aralıklarla sürüyor. Renkler de korunacaksa şeridi kendiyle eşleştiren en kısa sağa öteleme nedir?",
      "options": [
        "Yarım yıldız aralığı",
        "Bir yıldız aralığı",
        "İki yıldız aralığı",
        "Üç yıldız aralığı"
      ],
      "answer": 2,
      "explanation": "Bir aralık ötede mavinin üzerine sarı gelir. İki aralıkta hem yıldız hem rengi örtüşür."
    },
    {
      "question": "Duvardaki uzun oval, işaretli bakış yerinden tam bir çember gibi görünüyor. Bu nasıl mümkün olur?",
      "options": [
        "Duvar gözle birlikte dönmüştür.",
        "Ressam çizimi o noktadan gelen ışınlara göre biçimlendirmiştir.",
        "Bakış yeri değişince her oval çember olur.",
        "Duvar gözden uzaklaşmıştır."
      ],
      "answer": 1,
      "explanation": "Anamorfozda her işaretin duvardaki yerini, seçilen bakış noktasından görülecek görüntü belirler. Yana geçtiğinde aynı işaretleri farklı açılar altında görürsün."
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
      "question": "Ön sıradaki iki traversin arasıyla ufka yakın iki traversin arasını karşılaştır. Hangi boşluk daha geniş görünüyor?",
      "description": "Kamera ilerlerken yakındaki traversler ekranın altına doğru genişliyor. Uzakta kalan aralıklar daha dar."
    },
    "Kılavuzları göster": {
      "at": 500,
      "question": "Yakın traversin görüntüsü uzaktakinin yaklaşık kaç katı? Hangisinin resimdeki boyu daha hızlı artıyor?",
      "description": "İki işaretli traversin genişlikleri 160 ve yaklaşık 107 birim. İlki ikincinin bir buçuk katı. Kamera ilerledikçe yakındaki traversin iki ucu daha hızlı açılıyor."
    }
  },
  "reading": {
    "question": "Avludaki eş çiniler resimde de eş mi?",
    "intro": "Bir tren yoluna tam karşıdan bak. Rayları birbirine bağlayan enine parçalara travers denir. Bu eş parçaların neden farklı göründüğünü çözünce aynı yöntemi avlunun çinilerine uygulayabilirsin.",
    "lens": "Önce bir traversi seçip uçlarının nasıl açıldığını izle. Kılavuzları açınca iki genişliği karşılaştır. Sen ilerlerken rayların yöneldiği nokta da kayıyor mu?",
    "practice": "Avluyu iki açıdan incele",
    "takeaway": "Ölçüyü nereden aldığını söyle. Aynı desenin planında eş olan adımlar, derinliğe gidildikçe resimde kısalır. Bir simetri önerdiğinde hem biçimi hem de korumak istediğin renkleri tek tek sına."
  }
};
