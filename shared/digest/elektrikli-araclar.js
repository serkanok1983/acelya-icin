window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektrikli-araclar"] = {
  "slug": "elektrikli-araclar",
  "title": "Elektrikli Araçlar: Pilden Tekerleğe Enerji",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Hız yarıya indiğinde azalan hareket enerjisini izle. Bataryanın boş yerini değiştir, aynı frenlemenin iki sürüşte neden farklı sonuç verdiğini bul.",
  "hook": "Hız yarıya indiğinde enerjinin ne kadarı bataryaya döner? 80 km/sa hızla giden bir otomobil yavaşlıyor. Gösterge 40 km/sa değerini gösterdiğinde iki kişi de ekrana bakıyor. Biri “Enerjinin yarısı kaldı” diyor. Öteki “Geri kazanım %70 ise bataryaya 70 birim dönmüştür” diye düşünüyor. İkisinin de hesabını sınayalım.",
  "predict": "İki saniye sonunda 80 km/sa hızla başlayan araç 40 km/sa hıza iner. Bu ana kadar 100 birimin ne kadarı bataryaya aktarılmış olabilir?",
  "transfer": {
    "prompt": "72 km/sa hızla giden aynı otomobil bu kez tam duruyor. Bataryada 60 Wh boş yer var. Geri kazanım oranını %70’ten %90’a çıkarmak bu duruşta ne kazandırır? Sonucu gerçekten değiştirecek bir koşul öner.",
    "answer": "Tam duruşta 100 Wh açığa çıkar. İlk ayarda 70 Wh, ikincide 90 Wh geri kazanılabilirdi. Ama ikisinde de yalnız 60 Wh sığar. Başlangıçta 80 Wh boşluk bırakırsam ilk ayarda 70, ikinci ayarda 80 Wh depolanır. Modelde aktarma gücünü ayrıca sınırlamadım."
  },
  "bigIdea": "Hız yarıya inince hareket enerjisinin dörtte biri kalır. İlk 100 birimin 75’i artık aracın hareketinde değil. Frenleme sırasında elektrik motoru bir <strong>üreteç</strong> gibi çalışır. Tekerlekler motoru döndürür ve azalan hareket enerjisinin bir bölümü bataryaya geri döner.",
  "story": [
    "Bir otomobili dört saniye boyunca izliyorsun. Hız göstergesindeki sayıyı her saniye yaz. Sırayla 80, 60, 40, 20 ve 0 görüyorsun. Her aralıkta aynı hız kaybı var. Enerji için de aynı aralıklarla eşit miktarlar yazabilir misin?",
    "Başlangıçtaki hareket enerjisini 100 birim say. İki saniye sonra araç ilk hızının yarısına düştü. Hız oranını kendisiyle çarpınca 1/4 bulursun. 25 birim hâlâ hareketi sürdürüyor. Geri kazanım için ilk iki saniyede 75, son iki saniyede ise 25 birim açığa çıkıyor.",
    "Otomobilin elektrik motoru frenleme sırasında jeneratör gibi çalışabilir. Sahnede bataryaya dönen oranı sabit tuttuk. Ayrıntılı deneyde ise tekerlekten bataryaya kadar her basamağı ayrı izleyebilirsin. Örneğin motorun alabileceğinden fazla fren gücü gerektiğinde aradaki farkın nereye gittiğini kontrol et."
  ],
  "core": [
    {
      "heading": "Hızdan enerjiye geç",
      "body": "Aynı otomobil için hız oranını kendisiyle çarparsan hareket enerjilerinin oranını bulursun. 40 ÷ 80 = 1/2. Kalan pay 1/2 × 1/2 = 1/4. Bu yüzden 80’den 40’a inerken, 40’tan duruşa kadar olan bölümün üç katı kadar enerji açığa çıkar.",
      "formula": "E = ½mv²",
      "formulaNote": "Kütleyi kilogram, hızı metre bölü saniye alırsan enerjiyi joule cinsinden bulursun. 1 Wh = 3.600 J."
    },
    {
      "heading": "Bataryanın payını ayır",
      "body": "Elektrik enerjisini tekerleklerin hareketine çevirirken de geri alırken de kayıp olur. Örneğin eksilen 75 birimin %70’i depolanırsa bataryaya 52,5 birim gider. Geri kalan 22,5 birim sürtünme ve elektriksel kayıplar yoluyla çevreye dağılır.",
      "formula": "v<sub>taban</sub> = (P/T)·r/G<br>F = η·G·T/r  (v ≤ v<sub>taban</sub>),  F = η·P/v  (v &gt; v<sub>taban</sub>)<br>En yüksek hız: A·v³ + B·v = η·P",
      "formulaNote": "T en yüksek tork, P en yüksek güç, G toplam dişli oranı, r tekerlek yarıçapı, A = ½ρ·C_dA, B hızdan bağımsız yol direnci. Motorun devir sınırı daha düşük bir hızda dolarsa en yüksek hızı o belirler.",
      "more": "Motorun devir ve güç sınırları",
      "further": [
        "Düşük hızda motorun sağlayabileceği en büyük tork, tekerlekteki çekiş kuvvetini sınırlar. Taban hızının üstünde en yüksek güç sabit kaldığı için hız büyüdükçe kuvvet azalır. Daha kısa dişli kalkışta kuvveti artırır ama motorun devir sınırına daha düşük araç hızında ulaşabilirsin. Frenlemede de motorun ve bataryanın alabileceği güç sınırlıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Boş yer ile dolma hızını ayır",
      "body": "Bataryada 40 Wh yer kaldıysa ona 52,5 Wh ekleyemezsin. Yeterince yer olsa bile motorun ve bataryanın aktarabileceği <strong>güç</strong>, yani saniye başına enerji sınırlıdır. Aynı enerjiyi yarı sürede aktarmak iki kat ortalama güç ister.",
      "formula": "Sabit akım: t = Q·Δs / I<br>Sabit gerilim: I = (s·4,20 V − V<sub>oc</sub>(SoC)) / R<br>Bitiş: I = 0,05 C",
      "formulaNote": "Q paket kapasitesi (Ah), Δs doluluk farkı (0–1 arası), I akım (A); t saat çıkar. Yavaş şarjda I·R küçük kaldığından tavana çok geç varılır: 11 kW ile sabit gerilim evresi ancak yüzde 99,4'te başlar.",
      "more": "Şarjın son kısmında akım neden azalır?",
      "further": [
        "Doluluk arttıkça hücrenin açık devre gerilimi yükselir. Modelin ilk bölümünde akım sabit tutulabiliyorsa doluluk eşit sürelerde eşit miktarda artar. İzin verilen gerilime ulaşıldığında gerilim sabit tutulur ve akım düşer. Son yüzde puanları biriktirmek daha uzun sürer. Şarj istasyonunun güç ve akım sınırları da geçiş anını etkiler."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hangi kablo ısındı?",
      "body": "Hücreleri art arda bağlayınca gerilimleri toplanır. Aynı güç için gerilim iki katına çıktığında kablodaki akım yarıya iner. Direnci değişmeyen kablo bu kez dörtte bir kadar ısınma gücü harcar. Hücre başına akımı bulmak içinse bu akımın kaç paralel kola bölündüğünü bilmelisin.",
      "formula": "V = s·V<sub>hücre</sub>,  Q = p·Q<sub>hücre</sub>,  R = s·r/p<br>P = (V<sub>oc</sub> − I·R)·I  →  I = [V<sub>oc</sub> − √(V<sub>oc</sub>² − 4R·P)] / 2R<br>Isı = I²R,  C-oranı = I/Q",
      "formulaNote": "V_oc paketin açık devre gerilimi, s seri hücre sayısı, p paralel kol sayısı. Kökün içi eksiye düşerse paket o gücü veremez; en büyük güç V_oc²/4R'dir (varsayılanda 567 kW) ve o noktada enerjinin yarısı ısıya gider.",
      "more": "Akımı ve bataryanın iç direncini hesapla",
      "further": [
        "Aynı hücreleri iki paralel kol yerine tek ve iki kat uzun bir seri kol olarak modelle. Paket gerilimi iki katına, aynı güç için toplam akım yarıya gelir. Dış kabloda ısınma gücü akımın karesiyle değişir. Her hücreden geçen akım ise eskisiyle aynıdır. Kablonun ve hücrelerin kayıplarını bu yüzden ayrı ölçeriz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Fren yokken tüketim neden sürer?",
      "body": "Sabit hızda hava ve lastiklerin direncini yenmek için enerji harcarsın. Çok hızlı gidersen hava direnci büyür. Çok yavaş gidersen bir kilometrelik yol uzar mı? Mesafe aynı kalır ama ısıtıcı daha uzun süre çalışır. İki etki birlikte menzilin en uzun olduğu hızı belirler.",
      "formula": "c(v) = (A·v² + B)/η + P<sub>y</sub>/v<br>dc/dv = 2A·v/η − P<sub>y</sub>/v² = 0<br>v* = ∛(η·P<sub>y</sub> / (ρ·C<sub>d</sub>A)),  P<sub>y</sub>/v* = 2·A·v*²/η",
      "formulaNote": "c(v) newton cinsindendir (J/m); 3,6'ya bölününce Wh/km olur. İkinci türev 2A/η + 2P_y/v³ her zaman pozitiftir, yani bulunan nokta gerçekten en küçük tüketimdir. P_y = 0 ise dip kalmaz: tüketim hız düştükçe azalır.",
      "more": "Yol dirençleri ve ısıtmalı araçta menzil hesabı",
      "further": [
        "Sabit güçle çalışan bir ısıtıcı düşün. Bir kilometreyi iki kat uzun sürede gidersen ısıtıcı o kilometrede iki kat enerji tüketir. Daha hızlı gittiğinde bu pay azalır ama havanın direnci artar. Düz yolda ve sabit verim altında metre başına enerji c(v), bu etkileri aynı hesapta birleştirir. Burada A hava direnci katsayısını, B sabit yuvarlanma kuvvetini gösterir. Yardımcı güç pozitifken türevi sıfırlayarak en düşük tüketimi bulursun.",
        "Düz yolda sabit hızla giderken hareket enerjin değişmez. Yine de hava ve lastikler yüzünden her metrede enerji harcarsın. Karşı rüzgâr yokken hız iki katına çıkarsa hava direnci yaklaşık dört katına çıkar. Yokuş yukarı giderken ağırlığın yol doğrultusundaki bileşeni de eklenir. Çekiş sırasında tekerleklere gereken gücü aktarma verimine bölüp yardımcı aygıtların gücünü ekleyince bataryadan çekilen gücü bulursun.",
        "F = ½ρ·C<sub>d</sub>A·v² + C<sub>rr</sub>·m·g·cos θ + m·g·sin θ<br>P<sub>batarya</sub> = F·v/η + P<sub>y</sub><br>Tüketim = P<sub>batarya</sub>/v,  menzil = E/tüketim",
        "ρ = 1,225 kg/m³ havanın yoğunluğu, C_d·A sürükleme alanı, θ yol eğiminin açısı (tan θ = eğim/100), P_y yardımcı güç, E kullanılabilir batarya enerjisi. Hava direncini yenen güç F·v olduğundan v³ ile büyür.",
        "<strong>Kışın en uzun menzil hızı kaça çıkar?</strong>",
        "Düz yoldaki 1.800 kg aracın bataryası 60 kWh enerji sağlıyor. Sürükleme alanı 0,60 m², yuvarlanma katsayısı 0,010, verim %90. Yardımcı güç 500 W’tan 3.000 W’a çıkarsa kilometre başına tüketimin en düşük olduğu hız ve menzil nasıl değişir?",
        "Hava yoğunluğu 1,225 kg/m³ iken A = 0,5 × 1,225 × 0,60 = 0,3675 kg/m. Yuvarlanma kuvveti B = 0,010 × 1.800 × 9,80665 ≈ 176,5 N.",
        "Metre başına enerji c(v) = (Av² + B)/η + P<sub>y</sub>/v olur. Türevini sıfıra eşitle. 2Av/η = P<sub>y</sub>/v² olduğundan v³ = ηP<sub>y</sub>/(2A). İkinci türev pozitif olduğu için bu noktada tüketim en küçüktür.",
        "500 W için v³ = 0,90 × 500 / 0,735 ≈ 612,2. Hız 8,491 m/s, yani yaklaşık 30,57 km/sa. Metre başına tüketim 284,5 J. 3,6’ya bölünce yaklaşık 79,0 Wh/km bulursun.",
        "3.000 W için aynı işlem 15,43 m/s ve 487,8 J/m verir. Tüketim 135,5 Wh/km. Her iki durumda da 60.000 Wh değerini kilometre başına tüketimin yuvarlanmamış değerine böl.",
        "Yeni güç ilkinin altı katı. En uygun hız da ∛6 ≈ 1,817 katı olmalı. İlk bölümde iki menzil tepesini bulup hız oranını kontrol et.",
        "Modelde en uzun menzil ılıman havada 30,57 km/sa hızla 759 km, ısıtma açıkken 55,55 km/sa hızla 443 km’dir. Kilometre başına tüketimler sırasıyla 79,0 ve 135,5 Wh olur. Daha düşük hızda hava direnci azalır, fakat aynı kilometreyi almak daha uzun sürdüğü için ısıtıcıya daha çok enerji gider. Hesapta kış koşullarını temsil eden değişken ısıtıcının çektiği güçtür."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Kısa duruştan bir yolculuğa geç. Şehir ve otoyolda kaç kez yavaşladığını düşün. Isıtıcının ne kadar süre çalıştığını da hesaba kat. Son iki deneyde kablo kaybı ve motorun güç sınırı için ölçüm yap.",
    "experiments": [
      {
        "title": "Isıtıcı menzili nasıl değiştirir?",
        "predict": "Isıtıcıyı açtığında en uzun menzili sağlayan hız artabilir mi? Aynı anda toplam menzil hangi yönde değişir?",
        "do": "Direnç ve menzil bölümünde sürüşü sıfırla. 50, 90 ve 130 km/sa için tüketimi oku. Ardından kış ayarıyla en uzun menzil hızına bak.",
        "observe": "İlk üç tüketim sırasıyla 86,4, 130,9 ve 206,2 Wh/km. Isıtma açılınca en uzun menzil hızı 30,57’den 55,55 km/sa değerine yükseliyor. Menzil ise 759 km’den 443 km’ye iniyor.",
        "explain": "Yavaş bir yolculukta ısıtıcı daha uzun süre çalışır. Bunun bedeli artınca en düşük tüketim daha yüksek bir hıza kayar. Bunlar sabit hızlı modelin sonuçlarıdır.",
        "id": "deney-en-uzun-menzil-hangi-hizda-kis-onu-nereye-tasir"
      },
      {
        "title": "Şehir içi ile otoyolu karşılaştır",
        "predict": "Geri kazanım oranını sıfırdan %70’e getir. Hangi sürüşte kilometre başına daha fazla enerji tasarrufu beklersin?",
        "do": "Sürüşü sıfırla. Sürüş çevrimi bölümünde rejeneratif fren payını sırasıyla %0, %70 ve %100 seç. Şehir ve otoyol tüketimlerini oku. %70’e dönüp kış ayarını dene.",
        "observe": "Şehir tüketimi 190,4’ten 137,5’e, sonra 114,9 Wh/km’ye iner. Otoyolda değerler 195,8, 188,7 ve 185,6 Wh/km. Kış ayarında şehir 228,2, otoyol 210,3 Wh/km olur.",
        "explain": "Şehirde daha sık durduğun için geri alınabilecek fren enerjisi daha yüksek. Kışın ise düşük ortalama hız yüzünden ısıtıcı kilometre başına daha uzun süre çalışır.",
        "id": "deney-sehir-mi-pahali-otoyol-mu-cevap-mevsime-bagli"
      },
      {
        "title": "Paket aynı, bağlantı farklı",
        "predict": "Aynı gücü iki kat gerilimle alırsan kablodaki akım ve her bir hücreden geçen akım nasıl değişir?",
        "do": "Batarya ve şarj bölümünü sıfırla. 96s2p ve 192s1p düzenlerindeki akımı ve ısınma güçlerini karşılaştır. İlk düzene dönüp %80’in önce ve sonrasındaki süreleri oku.",
        "observe": "Akım 290,08 A’dan 145,04 A’ya iner. Kablo kaybı 1,68 kW’tan 0,42 kW’a düşer, hücre kaybı 4,85 kW kalır. İlk düzende %10’dan %80’e 21 dakika, oradan şarj sonuna 14,63 dakika gerekir.",
        "explain": "Kablo akımı yarıya inince I²R dörtte bire düşer. Hücre başına akım değişmez. Son bölümün daha az yüzde puanı doldurduğunu düşünerek her iki süreyi kazanılan puan sayısına böl.",
        "id": "deney-son-yuzde-20-neden-uzun-surer-800-volt-neyi-degistirir"
      },
      {
        "title": "Aynı hızdan iki farklı duruş",
        "predict": "Tekerleklere daha büyük tork ileten bir dişli seçersen hızlanma süresi nasıl değişir? Aynı hızdan daha kısa sürede dururken ne kadar enerji geri alabilirsin?",
        "do": "Motor ve rejenerasyon bölümünü sıfırla. Önce uzun ve kısa dişli ayarında hızlanma süresine bak. Yeniden sıfırla. Yumuşak ve sert duruşta bataryaya dönen enerjiyi karşılaştır.",
        "observe": "Hızlanma uzun dişlide 11,88, kısa dişlide 9,18 saniye sürüyor. Duruşta başlangıç enerjisi 192,9 Wh. Yumuşak duruşta 135,0 Wh, sert duruşta 104,2 Wh geri geliyor.",
        "explain": "Aynı enerjiyi daha kısa sürede almak daha çok güç ister. Modelde motorun ya da bataryanın sınırı devreye girdiğinde fren işinin daha büyük bir bölümünü diskler üstlenir. Açılış sahnesinde sabit tuttuğumuz oran burada değişebilir.",
        "id": "deney-disli-neyi-degistirir-fren-enerjisinin-ne-kadari-geri-gelir"
      }
    ]
  },
  "wow": [
    {
      "title": "İki saniyede üç kat enerji",
      "body": "80’den 40’a inerken kaybedilen hareket enerjisi, 40’tan sıfıra inerken kaybedilenin üç katıdır. İki aşamada da geçen süre ve hız değişimi aynıdır."
    },
    {
      "title": "Ay'daki ilk otomobil de elektrikliydi",
      "body": "1971–1972'de Apollo 15, 16 ve 17 astronotları Ay'da elektrikli bir araç sürdü. Lunar Roving Vehicle'ın dört tekerleğinin her birinde yaklaşık 190 wattlık bir doğru akım motoru vardı; enerjisini şarj edilemeyen gümüş-çinko akülerden alıyordu. Apollo 17'de araç 35 kilometreden fazla yol yaptı ve saatte 18 kilometreyle Ay hız rekorunu kırdı. Benzinli bir motor Ay'da zaten çalışamazdı: yakacak oksijen yok."
    },
    {
      "title": "97 yaşında Nobel ve iki katot birden",
      "body": "John Goodenough 2019'da Nobel Kimya Ödülü'nü aldığında 97 yaşındaydı; o güne kadarki en yaşlı Nobel sahibiydi. Aynı insan 1980'de Oxford'da lityum kobalt oksit katodu bulmuş, 1997'de Teksas'ta kobaltsız alternatifi, lityum demir fosfatı önermişti. Bugün yoldaki elektrikli araçların iki büyük batarya ailesinden LFP doğrudan onun grubundan çıktı; NMC ise aynı katmanlı oksit fikrinin kobaltı nikel ve manganezle seyreltilmiş torunudur."
    }
  ],
  "worked": {
    "title": "Bir duruşta kaç vat saat geri gelir?",
    "prompt": "1.800 kg kütleli bir araç 72 km/sa hızla gidiyor. Hız 36 km/sa değerine indiğinde eksilen enerjinin %70’i geri kazanılabiliyor. Bataryada yeterince yer varsa ne kadar enerji depolanır?",
    "steps": [
      "72 km/sa değerini 3,6’ya böl. İlk hız 20 m/s. Başlangıçtaki hareket enerjisi ½ × 1.800 × 20² = 360.000 J. Bunu 3.600’e bölersen 100 Wh bulursun.",
      "Son hız ilk hızın yarısı. Enerjinin 1/4’ü kaldı. 100 − 25 = 75 Wh azaldı.",
      "75 Wh’nin %70’ini al. 75 × 0,70 = 52,5 Wh bataryaya dönüyor. Geri alınamayan pay 75 − 52,5 = 22,5 Wh."
    ],
    "result": "25 + 52,5 + 22,5 = 100 Wh. İlk enerjinin tamamını üç yerde izledik. Bir sonraki denemede bataryada yalnız 40 Wh boş yer bırakıp hangi iki sayının değiştiğine bak."
  },
  "misconceptions": [
    {
      "myth": "Geri kazanım %70 ise hız yarıya indiğinde 70 birim bataryaya dönmüştür.",
      "truth": "O ana kadar eksilen enerji 75 birimdir. %70 oranı bu miktara uygulanır ve 52,5 birim bulunur."
    },
    {
      "myth": "800 volt mimaride bütün I²R kayıpları dörtte bire iner.",
      "truth": "Dörtte bire inen, direnci sabit kalan parçaların ısısıdır: kablo, bağlantı, bara. Aynı hücreleri iki kat seri, yarı paralel dizdiğinde paketin iç direnci dört katına çıkar ve akımın yarıya inmesini tam götürür; hücrelerin ısısı aynı kalır. Sayfa iki oranı da ölçer: kabloda 0,2500, hücrelerde 1,0000."
    },
    {
      "myth": "Batarya 75 kW, şarj cihazı 11 kWh.",
      "truth": "Tersi. kWh enerjinin, kW gücün birimidir: kWh bir deponun büyüklüğü, kW musluktan akan suyun hızıdır. Süre ikisinin oranıdır, ama yalnız güç sabit kaldıkça: sayfadaki 64,85 kWh'lik paket 150 kW'lık cihazda yüzde 10'dan 80'e 21,00 dakikada gelir, kalan yüzde 20 için 14,63 dakika daha ister."
    },
    {
      "myth": "Rejeneratif fren, harcanan enerjiyi geri verir; dur-kalk bedavaya gelir.",
      "truth": "Motor yalnız daha önce harcanmış kinetik enerjinin bir kısmını geri alır. 1800 kg'lık aracı 100 km/sa hızdan durdururken 192,9 Wh'in 138,9 Wh'i (yüzde 72,0) bataryaya döner; gerisini hava ve yuvarlanma direnci, güç sınırını aşınca devreye giren diskler ve dönüşüm kaybı alır. Hızlanırken bataryadan çıkan 231,6 Wh'tir; bir kalkış ve duruşun net bedeli 92,7 Wh olur."
    }
  ],
  "glossary": [
    {
      "term": "SoC (doluluk oranı)",
      "definition": "Bataryada kalan yükün tam kapasiteye oranı; yüzde ile yazılır."
    },
    {
      "term": "Tüketim (Wh/km)",
      "definition": "Bataryadan çekilen gücün hıza bölümü; bir kilometre için harcanan enerji."
    },
    {
      "term": "Sürükleme alanı (C_d·A)",
      "definition": "Sürükleme katsayısı ile ön alanın çarpımı; hava direnci kuvvetini belirleyen, metrekare birimli tek sayı."
    },
    {
      "term": "Yardımcı güç",
      "definition": "Aracı itmeye değil ısıtma, soğutma ve elektroniğe giden, hızdan bağımsız batarya gücü."
    },
    {
      "term": "C-oranı",
      "definition": "Akımın kapasiteye oranı; 1 C bataryayı bir saatte, 2 C yarım saatte dolduran ya da boşaltan akımdır."
    },
    {
      "term": "İç direnç",
      "definition": "Hücrenin içinden akım geçerken gerilimi düşüren ve I²R kadar ısı üreten direnç; pakette s·r/p olur."
    },
    {
      "term": "Sabit akım–sabit gerilim (CC–CV)",
      "definition": "Hücre gerilim tavanına varana dek akımın, vardıktan sonra gerilimin sabit tutulduğu şarj kuralı."
    },
    {
      "term": "Taban hız",
      "definition": "Motorun sabit tork bölgesinden sabit güç bölgesine geçtiği hız; P/T açısal hızına karşılık gelir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu laboratuvarın her sekmesi üniversitede bir derse açılır. En uzun menzil hızı <strong>Kalkülüs</strong>'ün ilk eniyileme problemlerinden biridir; sürükleme kuvveti <strong>Fizik I</strong>'de, daha derini <strong>Akışkanlar Mekaniği</strong>'nde işlenir. Hücre gerilimi <strong>elektrokimyada</strong> Nernst denklemiyle hesaplanır; iyonların grafit katmanlarına girişi katı hâl fiziği ve difüzyon denklemleridir. Sayfanın tek dirençli paket modeli, <strong>Devre Analizi</strong>'ndeki Thévenin eşdeğeridir; gerçek hücre modellerine zamana yayılan gerilim tepkisi için direnç–kondansatör kolları eklenir. İnverter <strong>güç elektroniğinin</strong> alanıdır: transistörler saniyede on binlerce kez açılıp kapanarak (darbe genişlik modülasyonu) doğru akımdan sinüs çizer. Motoru yöneten alan yönelimli kontrol, üç fazlı akımı iki eksene indirgeyen Clarke ve Park dönüşümlerine dayanır: lisede öğrendiğin vektör bileşenleri ve döndürme matrisleri burada tork olur.",
      "Batarya yönetim sisteminin doluluk kestirimi başlı başına bir kontrol kuramı problemidir: gerilim ölçümü gürültülü, akım integrali zamanla kayar; ikisini birleştiren <strong>Kalman filtresi</strong> aynı zamanda uzay araçlarının ve telefonların konum bulmasında kullanılır. Sayfanın yok saydıkları da birer derstir: hücrenin ısınması ve soğutulması ısı transferi, kapasitenin çevrimle azalması malzeme bilimi, lastiğin yola tutunması taşıt dinamiği. Daha geniş ölçekte elektrikli araç bir sistem mühendisliği sorusudur: kaç kilometre menzil için kaç kilo batarya, kaç kilovat şarj için hangi şebeke, hangi madenler, hangi geri dönüşüm. Tek bir aracı anlamak, enerji sisteminin tamamına bakmayı öğretir."
    ],
    "topics": [
      "Tek değişkenli eniyileme (Kalkülüs)",
      "Elektrokimya ve Nernst denklemi",
      "Thévenin eşdeğeri ve hücre devre modelleri",
      "Güç elektroniği ve PWM",
      "Alan yönelimli motor kontrolü (Clarke–Park dönüşümleri)",
      "Kalman filtresi ve durum kestirimi",
      "Isı transferi ve termal yönetim"
    ]
  },
  "quiz": [
    {
      "question": "Araç 100 Wh hareket enerjisiyle yola çıkıyor. Hızı yarıya düşünce açığa çıkan enerjinin %40’ı geri kazanılıyor. Yeterli boşluk varsa bataryaya kaç Wh döner?",
      "options": [
        "20 Wh",
        "40 Wh",
        "30 Wh",
        "75 Wh"
      ],
      "answer": 2,
      "explanation": "75 Wh azaldı ve bunun %40’ı 30 Wh. Kalan 25 Wh hâlâ hareket enerjisi."
    },
    {
      "question": "Aynı 60 Wh enerjiyi 6 saniye yerine 3 saniyede aktarmak istersen ortalama güç nasıl değişir?",
      "options": [
        "Sabit kalır",
        "Yarıya iner",
        "İki katına çıkar",
        "Dört katına çıkar"
      ],
      "answer": 2,
      "explanation": "Güç, enerji bölü süredir. Süre yarıya inince güç iki katına çıkar."
    },
    {
      "question": "Isıtıcı sabit 2 kW güç çekiyor. Aynı rotayı 30 dakika yerine 45 dakikada tamamlarsan yalnızca ısıtıcı ne kadar ek enerji tüketir?",
      "options": [
        "0,5 kWh",
        "0,25 kWh",
        "1 kWh",
        "1,5 kWh"
      ],
      "answer": 0,
      "explanation": "Ek süre 15 dakika, yani çeyrek saat. 2 kW × 0,25 saat = 0,5 kWh."
    }
  ],
  "next": [
    {
      "href": "elektrokimya.html",
      "title": "Elektrokimya Laboratuvarı: Hücre, Nernst, Faraday",
      "why": "Geri kazanılan enerjiyi bataryanın nasıl depoladığını, hücre gerilimi ile yük arasındaki ilişkiyi incele."
    },
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği: Güç, İletim ve Dönüşüm",
      "why": "800 volt dersinin şebekedeki karşılığı: iletim gerilimini yükseltince hat kaybının nasıl düştüğünü ölç, üç fazlı gücü ve transformatörü incele."
    },
    {
      "href": "otomotiv-muhendisligi.html",
      "title": "Otomotiv Mühendisliği: Motor, Aktarma ve Araç Dinamiği",
      "why": "Aynı çekiş kuvveti–direnç kesişimini bu kez vitesli, içten yanmalı bir aktarmayla kur; krank-biyel mekanizmasını, durma mesafesini ve viraj sınırlarını sına."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      "why": "Benzinli motorun yakıttaki enerjinin çoğunu neden tekerleğe ulaştıramadığını Otto ve Carnot çevrimlerinin veriminde gör."
    }
  ],
  "sources": [
    {
      "title": "Nobel Prize · Chemistry 2019 (Goodenough, Whittingham, Yoshino)",
      "url": "https://www.nobelprize.org/prizes/chemistry/2019/summary/",
      "note": "Lityum-iyon pilin icat öyküsü ve üç bilim insanının katkıları, resmî özet (İngilizce)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 6.4 Drag Force and Terminal Speed",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed",
      "note": "Laboratuvarın kullandığı sürükleme kuvveti F = ½CρAv² ve sürükleme katsayısı; açık ders kitabı (İngilizce)."
    },
    {
      "title": "Wikipedia · Energy density",
      "url": "https://en.wikipedia.org/wiki/Energy_density",
      "note": "Benzin (tabloda yaklaşık 46 MJ/kg; defterdeki 43–44 MJ/kg alt ısıl değer için yaygın kullanılan aralıktır) ile pillerin özgül enerjilerini aynı tabloda karşılaştırır (İngilizce)."
    },
    {
      "title": "Wikipedia · Lithium-ion battery",
      "url": "https://en.wikipedia.org/wiki/Lithium-ion_battery",
      "note": "Hücre kimyası, icadın kronolojisi (Whittingham, Goodenough, Yoshino, Sony 1991), özgül enerji aralığı ve sabit akım–sabit gerilim şarjı; kaynaklı ayrıntılı madde (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "%70": {
      "at": 500,
      "question": "Bataryadaki artış neden 70 yerine 52,5 birim? Bu anda otomobilde kalan enerjiyi hangi göstergeden okuyabiliyorsun?",
      "description": "İki saniye geçti. Hız 40 km/sa. Hareket enerjisi 25 birim, bataryaya dönen 52,5 birim, kayıp 22,5 birim."
    },
    "%40": {
      "at": 500,
      "question": "Kayıp şeridi batarya şeridinden kaç birim daha uzun? İki şeridin toplamının 75 olmasını nasıl açıklarsın?",
      "description": "İki saniye geçti. Hız 40 km/sa. Hareket enerjisi 25 birim, bataryaya dönen 30 birim, kayıp 45 birim."
    }
  },
  "reading": {
    "question": "Hız yarıya indiğinde enerjinin ne kadarı bataryaya döner?",
    "intro": "80 km/sa hızla giden bir otomobil yavaşlıyor. Gösterge 40 km/sa değerini gösterdiğinde iki kişi de ekrana bakıyor. Biri “Enerjinin yarısı kaldı” diyor. Öteki “Geri kazanım %70 ise bataryaya 70 birim dönmüştür” diye düşünüyor. İkisinin de hesabını sınayalım.",
    "lens": "İkinci saniyede sarı şeridi oku. Eksilen kısmı turkuaz ve kırmızı şeritlere paylaştır. Geri kazanımı değiştirince aynı anda hangi değer yerinde kalıyor?",
    "practice": "Frenlemeden sonra üç payı karşılaştır",
    "takeaway": "Önce aracın hareket enerjisinin ne kadar azaldığını bul. Geri kazanım oranını bu azalmaya uygula. Sonra bataryanın ne kadar enerjiye yer açabildiğini ve bu enerjiyi ne kadar hızlı alabildiğini kontrol et."
  }
};
