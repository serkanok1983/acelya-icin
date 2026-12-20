window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["muzik-kurami-ve-akort"] = {
  "predict": "Seçtiğin beşliyle on iki adım attığında kaç sent fark kalacak? İki sesi birlikte çaldığında nasıl bir ses bekliyorsun?",
  "transfer": {
    "prompt": "Bir çalgıda 220 Hz’den 330 Hz’e çıkınca duyduğun aralığı 440 Hz’den başlatmak istiyorsun. Yine 110 Hz eklemek aynı aralığı verir mi?",
    "answer": "İlk iki frekansın oranı 330/220 = 3/2’dir. Aynı aralığı korumak için 440’ı bu oranla çarpar ve 660 Hz’e çıkarsın. Yalnızca 110 Hz eklediğinde elde ettiğin 550 Hz başlangıcın 5/4 katıdır."
  },
  "slug": "muzik-kurami-ve-akort",
  "title": "Müzik Kuramı ve Akort: Oranlar, Komalar, Perdeler",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Do’dan on iki beşli çık. İlk sesle son ses arasındaki küçük farkı gör ve tek bir beşliyi daraltmakla düzeltmeyi on iki beşliye bölmek arasındaki farkı dene.",
  "hook": "Do’dan yola çıkıp yine do’ya vardığında iki ses neden dalgalanıyor? Piyanoda do notasından sol notasına çık. Aynı aralıkla bir kez daha yükseldiğinde re notasına varırsın. On iki adım sonra yine do tuşundasın. Her adımı tam 3/2 oranında kursaydın bu dönüş nasıl duyulurdu?",
  "bigIdea": "Bir telin saniyede kaç kez titreştiğine frekans diyoruz. Frekansı iki katına çıkarınca bir oktav, bir buçuk katına çıkarınca saf bir beşli yükselirsin. Hangi yoldan dönersen dön aynı do’ya ulaşmak istiyorsan iki hesabın da aynı frekansı vermesi gerekir.",
  "story": [
    "İki tel düşün. Biri saniyede 264, öteki 396 kez titreşiyor. İlki iki titreşim yaptığında ikincisi üçüncüyü tamamlıyor. Bu kısa buluşmayı 396/264 = 3/2 diye yazıyoruz. Aynı malzemeden, aynı gerginlikte iki ideal telde bu oranı elde etmek için ikinci telin uzunluğunu ilkinin üçte ikisine indirmen yeterli. Pisagorcu gelenekte aralıkları küçük tam sayılarla anlatmanın güzel bir örneği bu.",
    "Gioseffo Zarlino 1558'de <em>Le istitutioni harmoniche</em>'de saf akortu 1'den 6'ya kadar sayıların oranlarıyla (<em>senario</em>) anlattı, üç sesliyi armoninin temeli saydı; 1571'de de çeyrek koma ortalama sese karşılık gelen bir “yeni akort” matematiksel olarak tarif etti. Marin Mersenne'in 1636 tarihli <em>Harmonie universelle</em>'i gergin telin frekansını uzunluğa, gerilime ve kütleye bağlayan yasaları açıkça yazdı; frekansın gerilimle değil, onun kareköküyle arttığını da orada açıkladı. Eşit akortun kesin sayısal tarifini ise Çin'de Zhu Zaiyu 1584'te yayımladı; Simon Stevin'in bağımsız ve biraz daha az kesin hesabı 1600'lerin başında yazıldı ama ancak 1884'te basıldı. Eşit akort Batı müziğinde ancak 20. yüzyılda baskın hâle geldi.",
    "Uyumun nedenine dair en etkili açıklamalardan biri Hermann von Helmholtz'un 1863'te yayımlanan ses duyumları kitabındadır: Helmholtz uyumsuzluğu iki sesin harmonikleri arasındaki vurulara bağladı. Kitabı 1875'te İngilizceye çeviren Alexander J. Ellis, bugün aralık ölçmekte kullandığımız <strong>sent</strong> birimini 1880'de tanımladı ve 1885'te farklı ulusların dizilerini karşılaştırmak için yaygınlaştırdı. Reinier Plomp ve Willem Levelt 1965'te iki saf sinüsün ne kadar pürüzlü duyulduğunu ölçüp bunu kulağın <em>kritik bant</em> genişliğine bağladılar; William Sethares 1990'larda bu eğriyi bütün harmonik çiftleri üzerinde toplayarak tını ile dizi arasındaki ilişkiyi gösterdi. Kültürün payı da tartışmanın parçasıdır: örneğin Lahdelma ve Eerola (2020), aşinalığın ve müzik eğitiminin uyumlu ya da uyumsuz akorların hoşluğunu etkilediğini, algılanan gerilimi ise etkilemediğini bildirdi.",
    "Aynı soruyu başka bir çalgı için soralım. Oktavı daha çok basamağa ayırırsan bir beşliyi ne kadar yakından tutturabilirsin? 53 basamakta 31 adım, saf beşliye bir sentin onda birinden daha yakın. Türk makam müziğinin Arel–Ezgi–Uzdilek kuramında geçen aralıkları bu küçük birimle yaklaşık olarak sayabilirsin. Bir tam ses için dokuz koma dersin. Bu hesap, bir icracının her makamda ve her ezgi yönünde bir perdeyi tek bir frekansta tutacağını söylemez. Atölyedeki Segâh perdesini hem kuramsal oranla hem de komalarla yerleştirerek iki tarif arasındaki küçük farkı ölç."
  ],
  "core": [
    {
      "heading": "Aynı aralığı başka bir sesten başlat",
      "body": "200 Hz’den 300 Hz’e çık. Şimdi 400 Hz’den başla. Aynı beşliyi elde etmek için bu kez 600 Hz’e çıkman gerekir. Her iki durumda da üst sesi alt sese böldüğünde 1,5 bulursun.",
      "formula": "c = 1200 · log<sub>2</sub>(f<sub>2</sub> / f<sub>1</sub>)",
      "formulaNote": "3/2 oranı yaklaşık 701,955 sent eder. Hesapta tam değeri koru. Önce 702’ye yuvarlar ve sonra 12 ile çarparsan son farkı 24 sent bulursun.",
      "further": [
        "Frekansı 100’den 200 Hz’e çıkarmakla 400’den 800 Hz’e çıkarmak birer oktavlık yolculuk. İlkinde 100, ikincisinde 400 Hz ekledin ama ikisinde de frekansı ikiye katladın. Bir oktavı 1.200 sent sayarsak yarım ses, on iki eşit aralıklı düzende 100 sent eder. Logaritma sayesinde art arda gelen oranları çarpmak yerine sent değerlerini toplayabiliriz."
      ],
      "more": "Frekans oranını sent cinsinden yaz",
      "advancedFormula": true
    },
    {
      "heading": "İki ayrı telde tek bir titreşim bul",
      "body": "Bir tel aynı anda birkaç hızda titreşebilir. Temel frekansın tam katlarına harmonik denir. 200 Hz’in üçüncü harmoniğiyle 300 Hz’in ikinci harmoniği tam 600 Hz’de buluşur.",
      "formula": "f<sub>n</sub> = n · f<sub>1</sub> ; oktav içi oran = n / 2<sup>k</sup> (1 ≤ n/2<sup>k</sup> < 2)",
      "formulaNote": "Gerçek çalgılar idealden sapar: piyano telinin sertliği üst bileşenleri tam katların biraz üstüne iter; çanlar ve davullar büyük ölçüde harmonik olmayan bileşenler üretir.",
      "further": [
        "İki ucu bağlı bir tel ya da bir hava sütunu yalnızca boyuna sığan dalgalarla titreşir; ideal durumda frekansları temelin tam katlarıdır. Kulak bu <strong>harmonikleri</strong> tek bir perde olarak duyar; perdeyi temel belirler, harmoniklerin göreli genlikleri ise <strong>tınıyı</strong>. Merdivenin ilk basamakları müziğin temel aralıklarıdır: 2. harmonik bir oktav, 3. harmonik onun üstünde bir beşli (3:2), 4. ile 5. arası büyük üçlü (5:4). Bir harmoniği oktav içine indirmek için 2'nin uygun kuvvetine bölersin: 7. harmonik 7/4 olur."
      ],
      "more": "Telden çıkan harmonikler tınıyı nasıl biçimlendirir?",
      "advancedFormula": true
    },
    {
      "heading": "On iki adımda biriken farkı gör",
      "body": "Bir oktavı 1.200 sentlik bir cetvele yerleştir. Eşit düzende bir beşli 700 sent, saf bir beşli yaklaşık 701,96 sent. Küçücük fark on iki kez eklenince yaklaşık 23,46 sente ulaşır. Buna Pisagor koması denir.",
      "formula": "Σ (beşli<sub>i</sub> − 701,955) = 7 · 1200 − 12 · 701,955 = −23,46 sent",
      "formulaNote": "İki frekansın farkı yaklaşık 3,6 Hz. Normal oynatma hızında bir saniyeye yaklaşık 3,6 kabarma sığar. Eşit düzende her beşliye aynı düzeltmeyi yapınca iki frekans birleşir.",
      "further": [
        "On iki saf beşlinin toplamı yaklaşık 8.423,46 sent. Yedi oktav ise 8.400 sent. Arada kalan 23,46 sente Pisagor koması denir. Çizimde ilk frekans 264 Hz. Yedi oktavı geri aldığında son frekans yaklaşık 267,60 Hz oluyor. İki sinüs dalgası sırayla birbirini güçlendirip zayıflatıyor. Bu dalgalanmaya vuru denir."
      ],
      "more": "Yakın frekanslar nasıl bir vuru oluşturur?",
      "advancedFormula": true
    },
    {
      "heading": "Dalgaları üst üste getir",
      "body": "264 ve 267,6 Hz’lik iki dalga bazen birbirini güçlendirir, bazen söndürür. Bir saniyedeki kabarmaları say. Sayı, iki frekans arasındaki 3,6 Hz’lik farka karşılık gelir. Bu dalgalanmaya vuru denir.",
      "formula": "d = min(a<sub>1</sub>, a<sub>2</sub>) · 5 · (e<sup>−3,51·s·Δf</sup> − e<sup>−5,75·s·Δf</sup>) ; s = 0,24 / (0,0207 · f<sub>alt</sub> + 18,96)",
      "formulaNote": "Her harmonik çifti için pürüz; D bütün çiftlerin toplamıdır. s ölçeği kritik bandın frekansla değişmesini taklit eder: pes seslerde aynı aralık daha pürüzlüdür.",
      "further": [
        "Neden bazı oranlar uyumlu duyulur? <strong>Basit oranlar</strong> görüşü bir gözlemdir ama nedeni söylemez. <strong>Vuru ve pürüz</strong> görüşü (Helmholtz; Plomp–Levelt; Sethares) iki sesin birbirine yakın harmoniklerinin kritik bant içinde sürtünüp pürüz ürettiğini, basit oranlarda ise harmoniklerin çakışıp sustuğunu söyler. <strong>Kaynaşma ve alışkanlık</strong> görüşleri (Stumpf'un tonal kaynaşması, kültürel öğrenme) dinleyiciyi öne çıkarır. Sayfadaki model yalnız pürüz açıklamasını hesaplar: bir kuramın modelidir, doğa yasası değil; bağlam, ses düzeyi ve kültür içinde yoktur."
      ],
      "more": "Harmonikler, pürüzlülük ve alışkanlık",
      "advancedFormula": true
    },
    {
      "heading": "Bir oktava kaç basamak koymalı?",
      "body": "On iki eşit basamaklı bir klavyede yedi adım atarsan 700 sente varırsın. Daha çok basamak seçersen saf beşliye daha yakın bir tuş bulabilir misin? Aynı seçimin başka aralıklara ne yaptığını da kontrol et.",
      "formula": "log<sub>2</sub>(3/2) = [0; 1, 1, 2, 2, 3, 1, 5, 2, 23, …] → 7/12, 24/41, 31/53, 179/306",
      "formulaNote": "53 eşit basamakta bir adım yaklaşık 22,64 senttir. Bu birime Holder koması denir. Pisagor koması ise iki farklı aralığın farkını ölçer. İkisi yakın ama aralarında yaklaşık 0,82 sent var.",
      "further": [
        "Oktavı N eşit parçaya bölüp bunların k tanesini al. Saf beşliye yaklaşmak için k/N oranının log₂(3/2) değerine yaklaşmasını istiyoruz. Tam eşitlik mümkün olsaydı 2<sup>k + N</sup> ile 3<sup>N</sup> eşit olurdu. Pozitif tam sayılarda ilki çift, ikincisi tek. İyi yaklaşımları sürekli kesirlerle arayabilirsin. Örneğin 7/12 ile 31/53 arasında bir başka yaklaşım daha var. Aşağıdaki dizide onu bul.",
        "<strong>Rast’tan Segâh’a iki adım</strong> Arel–Ezgi–Uzdilek kuramında Rast’tan önce bir tanini (9/8), sonra bir büyük mücennep (65536/59049) yüksel. Segâh perdesi nerede kalır? Rast 196 Hz ise sonucu hem hertz hem de sent cinsinden bul.",
        "İki oranı çarpıp sadeleştir. (9/8) × (65536/59049) = 8192/6561. Bu sayıyı sonraki adımda yuvarlamadan kullan.",
        "1200 × log₂(8192/6561) yaklaşık 384,36 sent eder. 17 Holder koması 17 × 1200/53 ≈ 384,91 sent. İki tarif arasında yaklaşık 0,55 sent var.",
        "Saf büyük üçlü 5/4 oranıyla 386,31 sent eder. Segâh bu değerden yaklaşık 1,95 sent, on iki eşit düzende 400 sent olan büyük üçlüden 15,64 sent daha pes.",
        "196’yı önce 8192/6561 ile, ardından 2<sup>4/12</sup> ile çarp. Sonuçları Makam perdeleri sekmesindeki iki konumla karşılaştır.",
        "İki aralığın frekans oranlarını çarpmak 8192/6561 verir. Aynı birikim sent cinsinden 384,36’dır. Rast 196 Hz alındığında Segâh yaklaşık 244,72 Hz, eşit aralıklı sistemdeki Si yaklaşık 246,94 Hz olur. Yaklaşık 2,2 Hz fark bu başlangıç frekansına aittir, 15,64 sentlik aralık farkı ise aktarımda korunur."
      ],
      "more": "Eşit bölmeleri ve Rast dizisindeki Segâh perdesini karşılaştır",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#besliyi-tasima-atolyesi'>Beşliyi Do’dan Re’ye taşı</a>. Önce perde değişince sent değerine ne olacağını tahmin et. Sonra iki klavyeyi karşılaştır. Çizimin sonundaki 264 Hz sesini örnek olarak seçtik. Atölyedeki klavye ise la notasını 440 Hz alıyor. Sayıları ses açmadan da karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "7. harmonik ne kadar falsolu?",
        "predict": "La notasını bir oktav yukarı taşırsan yedinci harmoniğin en yakın tuşla arasındaki sent farkı değişir mi?",
        "do": "Harmonik dizi bölümünde temel notayı La2, vurgulanan harmoniği 7 seç. La3’te farkı yeniden oku. Harmonik sayısını 16’ya çıkar. Sonra Do4’ü deneyip frekansla sent değerini ayrı ayrı karşılaştır.",
        "observe": "Kart \"7. harmonik: 770,00 Hz\" ve \"oktav içi 7:4 = 968,83 sent · en yakın Sol5, −31,17 sent\" gösterir. 16 harmonikte <strong>Eşit akorttan en çok sapan</strong> \"11. harmonik: −48,68 sent\" olur. Do4'te 7. harmonik 1831,38 Hz'dir, en yakın nota Si♭6, ama sapma yine −31,17 senttir.",
        "explain": "Sapma yalnız 7/4 oranına bağlıdır: 1200 · log₂(7/4) = 968,83 sent, eşit akortun küçük yedilisi 1000 sent. Temeli değiştirmek bütün oranları korur. 11:8 ise iki eşit akort notasının neredeyse tam ortasına düşer: eşit akort harmonik dizinin bazı yerlerde iyi, bazı yerlerde kaba bir yaklaşımıdır."
      },
      {
        "title": "Beşliyi özel yapan harmonikler mi?",
        "predict": "İki sinüs dalgasını karşılaştırırken 3/2 oranında bir çukur görmeyi bekler misin? Harmonik eklemek sonucu nasıl etkiler?",
        "do": "Aralık ve uyuşum bölümünde harmonik sayısını önce bire indir, ardından altıya çıkar. En küçük değerlerin yerini izle. Alt notayı Do3 yapıp deneyi tekrarla.",
        "observe": "1 harmonikte kart \"iç en küçük yok\" der; durum satırı eğrinin 142 sent dolayında en pürüzlü olduğunu söyler. 6 harmonikte \"7 iç en küçük\": 315,6 (6:5) · 386,3 (5:4) · 498,0 (4:3) · 702,0 (3:2) · 884,4 (5:3) · 967,4 (7:4) · 1200,0 (2:1). Do3'te sinüs tepesi 246 sente kayar; 700 sentte D, 0,694'ten 2,018'e çıkar ve 7:4 çukuru kaybolur.",
        "explain": "Modelde basit oranlar ancak harmonikler çakıştığında ayrıcalıklıdır: 3:2'de alt notanın 3. harmoniği üstün 2.'siyle örtüşür, pürüz kaynağı ortadan kalkar. Kritik bant pes seslerde göreli olarak daha geniştir; aynı aralık daha pürüzlüdür. Bu, kuramlardan birinin sonucudur; kültür ve bağlam modelde yoktur."
      },
      {
        "title": "Koma nereye gider?",
        "predict": "Tek bir beşliyi daraltırsan o aralıkta kaç sent kaybedersin? Eşit düzene geçtiğinde toplam kayıp ne olur?",
        "do": "Akort sistemlerinde tam beşliyi seç. Pisagor akordundan 12 eşit akorda, ardından çeyrek koma düzenine geç. En kötü kökle toplam sapmayı ayrı ayrı izle.",
        "observe": "Pisagor: <strong>En iyi kök</strong> \"11 kök: 0,00 sent\", en kötü Sol♯ −23,46 sent (aralık 678,49 sent, Sol♯–Mi♭). 12 eşit: \"bütün kökler eşit\", her kökte −1,96 sent. Çeyrek koma: en kötü Sol♯ +35,68 sent (737,64 sent). Toplam üçünde de −23,46 sent. Büyük üçlüde toplam her sistemde +164,24 sent; 12 eşitte Do üstündeki üçlü 10,38 vuru/s, beşli ise 0,89 vuru/s verir.",
        "explain": "On iki beşli kapalı bir akortta hep tam yedi oktav eder, bu yüzden toplam sapma 8400 − 12 · 701,955 = −23,46 senttir. Akort sistemleri bu sabit açığı dağıtır: Pisagor tek beşliye, eşit akort on ikisine eşit olarak. Çeyrek koma üçlüleri kurtarmak için beşlileri daraltır, bedelini kurt beşli öder."
      },
      {
        "title": "Segâh perdesini iki cetvelde bul",
        "predict": "17 eşit koma ile kuramdaki Segâh oranı aynı noktaya mı düşer?",
        "do": "Neden 12? sekmesinde önce 12, sonra 53 bölmeyi seç. Makam perdeleri bölümünde AEU ayarını açıp Segâh perdesini 12 eşit düzenle karşılaştır.",
        "observe": "53 basamaklı cetvelde bir beşli 31 adım. Segâh için AEU oranı yaklaşık 384,36 sent, 17 eşit adım yaklaşık 384,91 sent, eşit düzende büyük üçlü 400 sent.",
        "explain": "İlk ikisi arasındaki 0,55 sent, bir kuramsal aralığı küçük eşit birimlerle ifade ederken oluşur. Bir icranın bu değerden ne kadar sapacağını bulmak için o icrayı ayrıca ölçmek gerekir.",
        "id": "deney-12-53-ve-segahin-yeri"
      }
    ]
  },
  "wow": [
    {
      "title": "Çekiç efsanesi fizik sınavından geçemez",
      "body": "Pisagor'un demircideki çekiçlerden oranları bulduğu hikâyenin bilinen en eski yazılı biçimi Nikomakhos'a, yani Pisagor'dan beş yüzyıl kadar sonrasına aittir. Bir çekicin perdesi ağırlığıyla anlatıldığı gibi değişmez; tel deneyi de tutmaz, çünkü telin frekansı gerilimin kendisiyle değil karekökü ile artar. Oranlar doğru, hikâye uydurmadır."
    },
    {
      "title": "Kırk bir basamak da bir aday",
      "body": "41 eşit adımın 24’ünü alırsan yaklaşık 702,44 sent bulursun. Saf beşliye uzaklık yarım sentten az. 53 basamakta 31 adım alırsan hata 0,07 sente kadar düşer. Daha çok tuş eklemek her seferinde bu kadar iyi sonuç vermez."
    },
    {
      "title": "Eşit akortun ilk kesin hesabı Çin'den",
      "body": "Zhu Zaiyu 1584'te yayımladığı eserinde yarım tonu 2'nin 12. dereceden kökü, yaklaşık 1,059463 oranıyla tanımladı. Simon Stevin'in Avrupa'daki benzer hesabı biraz daha az kesindi ve yazılışından neredeyse üç yüzyıl sonra, 1884'te basıldı. Eşit akortun Batı'da baskın olması ise 20. yüzyılı buldu."
    }
  ],
  "worked": {
    "title": "Yedi oktavın ucunda",
    "prompt": "264 Hz’den başla. On iki saf beşli çıktıktan sonra yedi oktav aşağı in. İlk sesle tekrar buluşabilecek misin?",
    "steps": [
      "Bir saf beşli için 264’ü 1,5 ile çarp. İlk durak 396 Hz. On iki adım için aynı çarpanı on iki defa kullan.",
      "Bir oktav aşağı inmek frekansı yarılar. Yedi oktav inmek için 2’nin yedinci kuvvetine, yani 128’e böl.",
      "Bütün hesabı tek satırda yap. 264 × (3/2)¹² / 128 ≈ 267,60 Hz. Başlangıçtan 3,60 Hz yukarıdasın.",
      "Şimdi eşit düzene geç. On iki kez 700 sent tam 8.400 sent, yani yedi oktav eder. Yedi oktav aşağı inince yeniden 264 Hz’i bulursun."
    ],
    "result": "Saf beşlilerle kurduğun son ses biraz daha tiz kalır. İki sesi birlikte çalarsan saniyede yaklaşık 3,6 kabarma duyarsın. Eşit düzende iki ses aynı frekansta buluşur."
  },
  "misconceptions": [
    {
      "myth": "Eşit akort doğru akorttur; ötekiler hatalı ya da ilkel sistemlerdir.",
      "truth": "Her kapalı 12 sesli akort aynı Pisagor komasını taşır; sistemler yalnızca onu farklı yerlere koyar. Eşit akort her tonu eşit kılmanın bedelini 13,69 sent geniş üçlülerle öder, çeyrek koma ortalama ses saf üçlüler için kurt beşliyi göze alır. Hangisinin seçileceği repertuvara ve çalgıya bağlı bir tercihtir."
    },
    {
      "myth": "Basit oranların neden uyumlu duyulduğu kesin olarak bilinir.",
      "truth": "Pürüz ve vuru açıklaması güçlüdür ve ölçülebilir, ama tek açıklama değildir. Saf sinüslerde pürüz modeli 3:2'yi ayrıcalıklı kılmaz; tonal kaynaşma, aşinalık ve kültürel öğrenme de rol oynar. Ortaçağ kuramcıları üçlüleri yalnız kusurlu uyuşum sayıyordu. Hangi etkenin ne kadar ağır bastığı hâlâ araştırılıyor."
    },
    {
      "myth": "Türk müziğindeki ara perdeler çeyrek seslerdir.",
      "truth": "AEU kuramındaki değiştirme işaretleri perdeyi 1, 4, 5 ya da 8 koma oynatır (bir koma yaklaşık 22,6 sent); 50 sentlik bir çeyrek ses bu sistemde yoktur. Rast'ın segahı 12 eşit Si'den yaklaşık 15,6 sent pestir; bu çeyrek sesin üçte birinden azdır."
    },
    {
      "myth": "Bir notanın üst harmonikleri ayrı notalar gibi duyulur, perdeyi değiştirir.",
      "truth": "Harmonikler birlikte tek bir perde olarak kaynaşır; periyot temelin periyodu kalır. Harmonikleri değiştirmek dalga biçimini ve tınıyı değiştirir, perdeyi değil. Sayfanın dalga biçimi tuvalinde tınıyı değiştirince biçim değişir ama iki periyodun uzunluğu aynı kalır."
    }
  ],
  "glossary": [
    {
      "term": "Harmonik",
      "definition": "Temel frekansın tam katı olan bileşen; n. harmoniğin frekansı n · f₁'dir."
    },
    {
      "term": "Tını",
      "definition": "Aynı perde ve aynı ses düzeyindeki iki sesi ayıran nitelik; büyük ölçüde harmoniklerin göreli güçleriyle belirlenir."
    },
    {
      "term": "Sent",
      "definition": "Oktavın 1200'de biri olan logaritmik aralık birimi; c = 1200 · log₂(oran)."
    },
    {
      "term": "Pisagor koması",
      "definition": "On iki saf beşli ile yedi oktav arasındaki fark: 531441:524288, yaklaşık 23,46 sent."
    },
    {
      "term": "Sintonik koma",
      "definition": "Dört saf beşliden kurulan üçlü (81:64) ile saf büyük üçlü (5:4) arasındaki fark: 81:80, yaklaşık 21,51 sent."
    },
    {
      "term": "Ortalama ses akordu",
      "definition": "Beşlileri sintonik komanın bir kesri kadar daraltan düzenli akort; çeyrek koma türünde dört beşli tam 5:4 verir."
    },
    {
      "term": "Kurt beşli",
      "definition": "Bir akortta komanın biriktiği, saf beşliden çok sapan ve kulağa uluyormuş gibi gelen beşli."
    },
    {
      "term": "Holder koması",
      "definition": "Oktavın 53'te biri, 1200/53 ≈ 22,642 sent; Türk makam müziği kuramında aralıkların sayıldığı birim."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın üç ayağı üç ayrı lisans alanına açılır. Harmonik dizi ve tını <strong>Fizik II</strong>'deki duran dalgalarla başlar, <strong>Sinyaller ve Sistemler</strong> ile <strong>Müzik Akustiği</strong> derslerinde Fourier çözümlemesine ve harmonik olmayan bileşenlere uzanır. Uyuşum modelleri <strong>psikoakustik</strong> ve bilişsel bilimin konusudur: kritik bant, maskeleme, pürüz ve bunların dinleyici deneyleriyle nasıl ölçüldüğü. Burada fizik ile kültür arasındaki sınırın deneyle nasıl çizildiğini görürsün.",
      "Akort sorunu ise <strong>sayı kuramının</strong> bir uygulamasıdır: sürekli kesirler, Diophantos yaklaşımı ve 2 ile 3'ün kuvvetlerinin oluşturduğu kafes. Komaları bu kafeste \"sıfıra eşitlenen\" vektörler olarak görmek, akort sistemlerini cebirsel yapılarla sınıflandırmanın yoludur. Konservatuvarlardaki <strong>Türk Müziği Nazariyatı</strong> ve <strong>etnomüzikoloji</strong> dersleri ise kuramsal perde sistemleriyle kayıtlardan ölçülen perdeleri karşılaştırmayı, yani veri ile iddiayı yan yana koymayı öğretir."
    ],
    "topics": [
      "Fourier çözümlemesi",
      "Psikoakustik ve kritik bant",
      "Sürekli kesirler",
      "Diophantos yaklaşımı",
      "Akort kafesleri ve komalar",
      "Makam kuramı ve icra ölçümleri"
    ]
  },
  "quiz": [
    {
      "question": "Bir akortçu on bir beşliyi altıda bir koma ortalama sesteki gibi 698,371 sent yapsa ve on ikinci beşliyi çemberi kapatmaya bıraksa, on iki beşlinin saf beşliden sapmalarının toplamı ne olur?",
      "options": [
        "0 sent",
        "−23,46 sent",
        "−3,58 sent",
        "Akorta göre değişir, önceden bilinemez"
      ],
      "answer": 1,
      "explanation": "On iki beşli kapalı bir akortta her zaman tam yedi oktav eder, bu yüzden toplam 8400 − 12 · 701,955 = −23,46 senttir. On bir beşli −3,58'er sent dar, kurt beşli 717,92 sentle +15,97 sent geniştir: 11 · (−3,58) + 15,97 ≈ −23,46."
    },
    {
      "question": "Oktavı 24 eşit adıma bölersen en iyi beşlinin hatası ne olur?",
      "options": [
        "Yaklaşık −0,98 sent, 12'nin yarısı",
        "−1,96 sent, 12 ile aynı",
        "Sıfır, çünkü 24 çift sayıdır",
        "Yaklaşık −3,92 sent"
      ],
      "answer": 1,
      "explanation": "24 adım 12 adımın her yarım tonunu ikiye böler; beşliye en yakın nokta yine 700 senttir (14 adım). Daha ince ızgara, 700 sentten daha iyi bir nokta içermediği sürece beşliyi iyileştirmez. Sayfada N = 24 seçince durum satırı daha küçük bir bölmenin (12) aynı beşliyi verdiğini söyler."
    },
    {
      "question": "Pürüz modelinde iki saf sinüs (yalnız temel) için eğri neden 3:2'de çukur yapmaz?",
      "options": [
        "Çünkü saf sinüslerde 3:2 aslında uyumsuzdur",
        "Çünkü çakışabilecek üst harmonik yoktur; pürüz yalnız iki tonun uzaklığına bağlıdır",
        "Çünkü model yalnız 12 eşit akortu hesaplar",
        "Çünkü kritik bant saf sinüslerde sıfırdır"
      ],
      "answer": 1,
      "explanation": "Modelde basit oranlar, alt notanın p. harmoniği üstün q. harmoniğiyle çakışıp pürüzü ortadan kaldırdığı için ayrıcalıklıdır. Tek bileşenli seslerde böyle bir çakışma yoktur; eğri kritik bant içinde bir tepe yapar ve sonra düzgünce iner."
    }
  ],
  "next": [
    {
      "href": "duran-dalgalar.html",
      "title": "Duran Dalgalar: Tel, Hava Sütunu ve Harmonikler",
      "why": "Harmonik merdivenin kaynağı: bir telin ve bir borunun neden yalnızca temelin tam katlarında titreştiğini kendin kur."
    },
    {
      "href": "dalga-superpozisyonu.html",
      "title": "Dalga Süperpozisyonu: Girişim, Vuru ve Dalga Paketleri",
      "why": "Pürüz açıklamasının temelindeki vuru: iki yakın frekansı topla, frekans farkıyla vuru hızını ölç."
    },
    {
      "href": "fourier-ses.html",
      "title": "Fourier: Sesten Örneklere",
      "why": "Bir sesi zaman ve frekans ekseninde oku; tayfta harmonikleri görmenin ve ölçmenin sınırlarını dene."
    },
    {
      "href": "ses-sentezleyici.html",
      "title": "Ses Sentezleyici: Zarf ve Tını",
      "why": "Tınının zamanla değişen yanı: kazanç zarfı ve filtreyle bir notayı kur, Web Audio hesabını kuramla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "William Sethares · Local Consonance and the Relationship Between Timbre and Scale (1993)",
      "url": "https://minds.wisconsin.edu/bitstream/1793/9496/1/file_1.pdf",
      "note": "Bir tınının kısmi sesleri değiştiğinde hangi aralıkların daha uyumlu duyulabileceğini modelleyen özgün çalışma (İngilizce)."
    },
    {
      "title": "Wikipedia · Consonance and dissonance",
      "url": "https://en.wikipedia.org/wiki/Consonance_and_dissonance",
      "note": "Uyuşum kuramları: harmonikler arası vuru, kritik bant, Stumpf'un kaynaşması, Sethares ve kültürel aşinalık üzerine çalışmalar (İngilizce)."
    },
    {
      "title": "Wikipedia · Equal temperament",
      "url": "https://en.wikipedia.org/wiki/Equal_temperament",
      "note": "Zhu Zaiyu (1584), Stevin, 12 eşit akortun hataları ve Batı'da baskınlaşması (İngilizce)."
    },
    {
      "title": "Wikipedia · 53 equal temperament",
      "url": "https://en.wikipedia.org/wiki/53_equal_temperament",
      "note": "Jing Fang, Mercator, Holder ve Newton; 53 bölmede beşli ve üçlü hataları; Holder koması (İngilizce)."
    },
    {
      "title": "Ozan Yarman · Türk makam müziğinde perde gösterimleri",
      "url": "https://www.ozanyarman.com/files/Abjad-JIMS-071119.pdf",
      "note": "Oktavı 53 eşit aralığa bölen cetvelle kuramsal perde oranlarını karşılaştırmak için özellikle 17. sayfaya bakabilirsin."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Saf · 3/2": {
      "at": 500,
      "question": "Sekizinci beşlide cetveldeki fark ilk adımdakinin kaç katı?",
      "description": "Sekiz saf beşlinin ardından altın işaret 15,64 sentte. Tek adımın farkı yaklaşık 1,96 sent."
    },
    "Eşit düzen · 700 sent": {
      "at": 500,
      "question": "Sekiz adımda yıldız büyürken farkın işareti nerede kaldı?",
      "description": "Sekiz çizgi halkadaki notaları bağlıyor. Sağdaki işaret sıfır sentte duruyor."
    }
  },
  "reading": {
    "question": "Do’dan yola çıkıp yine do’ya vardığında iki ses neden dalgalanıyor?",
    "intro": "Piyanoda do notasından sol notasına çık. Aynı aralıkla bir kez daha yükseldiğinde re notasına varırsın. On iki adım sonra yine do tuşundasın. Her adımı tam 3/2 oranında kursaydın bu dönüş nasıl duyulurdu?",
    "lens": "Her çizgi bir beşli. Sağdaki işaretin nerede durduğuna bak. Son dört saniyede çizginin kabarıp sönmesini ses açmadan da izleyebilirsin.",
    "practice": "On iki beşliyi sen akort et",
    "takeaway": "İki sesin frekanslarını birbirine bölerek aralığı bulursun. On iki saf beşli yedi oktavı yaklaşık 23,46 sent aşar. Düzeltmeyi tek bir aralıkta toplamakla bütün aralıklara bölmek aynı toplamı verir. Çaldığın beşlilerin genişliği ise seçimine bağlıdır."
  }
};
