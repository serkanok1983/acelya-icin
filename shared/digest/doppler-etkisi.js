window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["doppler-etkisi"] = {
  "slug": "doppler-etkisi",
  "title": "Doppler Etkisi: Sirenden Yıldızlara",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Hareket eden bir kaynağın bıraktığı dalgaları izle. Kaynak hızını tersine çevirince halkaların aralığı hangi yanda daralıyor?",
  "hook": "Siren sana doğru gelirken sesin hızı mı değişir, iki tepe arasındaki uzaklık mı? Her yarım saniyede bir işaret veren kaynak sağa doğru hareket ediyor. İlk işaret yoluna devam ederken kaynak biraz daha yakından yenisini yayıyor. İki işaret kulağına hangi aralıkla varır?",
  "predict": "Kaynak sağa giderken hangi tarafta daha sık tepe duyulur? Tek tek tepelerin yayılma hızı değişir mi?",
  "transfer": {
    "prompt": "Aynı kaynağın solundaki sabit gözlemci için tepeler hangi aralıkla gelir?",
    "answer": "Kaynak soldaki gözlemciden uzaklaşır. Tepeler arasındaki mesafe 5 + 1 = 6 m. Bir tepenin bu yolu alması 6/10 = 0,6 saniye sürer."
  },
  "bigIdea": "Kaynağın ilerlemesi, ardışık dalgaların farklı merkezlerden yayılmasına yol açar. Durgun havada öndeki tepeler sıklaşır ve sabit dinleyicinin duyduğu <strong>frekans</strong> artar.",
  "story": [
    "Bir yıldızın ışığındaki değişimle bir trenin sesindeki değişim arasında nasıl bir bağ olabilir? Christian Doppler 1842’de Prag’da sunduğu çalışmada, bir kaynağın hareketinin gözlemciye ulaşan dalgaların sıklığını değiştirebileceğini öne sürdü. Çift yıldızların renklerini bu yolla açıklamak istedi. Bir yıldız çok geniş bir aralıkta ışık yaydığı için görünür rengindeki küçük kaymayı ayırt etmek güçtü. Ses içinse değişimi izlemek daha kolaydı. Nota tutabilen bir müzisyen, trenin yaklaşırken ve uzaklaşırken çıkardığı iki sesi karşılaştırabilirdi.",
    "1845’te Buys Ballot, Utrecht ile Maarssen arasındaki demiryolunda bir deney düzenledi. Bazı müzisyenler açık bir vagonda, bazıları hattın kenarındaydı. Vagondaki müzisyen aynı notayı çalarken yol kenarındakiler duydukları perdeyi kaydetti. Tren yaklaşırken ses tiz, uzaklaşırken pes duyuldu. Farkı kendin hesapla. Saatte 70 kilometre, saniyede yaklaşık 19,4 metre eder. Sesin hızını 343 m/s alırsan doğrudan dinleyiciye yaklaşan bir kaynak için frekans oranı 343/(343 − 19,4) ≈ 1,06 olur. Bu, eşit aralıklı düzende yaklaşık bir yarım ses demektir. Deneyi düzenleyen kişi, Doppler’in açıklamasına kuşkuyla yaklaşan bir fizikçiydi.",
    "Işık için doğru soruyu 1848'de Fransız fizikçi Hippolyte Fizeau sordu: hareket rengi değil, Güneş ve yıldız tayflarındaki karanlık Fraunhofer çizgilerinin yerini kaydırmalıydı. Konuşmasının tam metni ancak 1870'te yayımlandı; 1860'ta genç Ernst Mach da aynı sonuca ulaştı. Doppler 1853'te Venedik'te öldüğünde ilkesi hâlâ tartışılıyordu. Çizgi kaymaları ilk kez 1870'lerin başında, Güneş'in dönüşünde güvenilir biçimde ölçüldü; 1888'den sonra Potsdam'da Hermann Vogel ve Julius Scheiner yıldızların bize yaklaşma ve uzaklaşma hızlarını fotoğraf plakalarından düzenli olarak ölçmeye başladı. Doppler'in öngörüsü gerçekleşmişti. Bir yüzyıl sonra aynı yöntem, başka güneşlerin çevresindeki gezegenleri bulacaktı.",
    "Ses hızını aşan cisimlerin sırrını fotoğraf çözdü. Ernst Mach'ın önerisiyle Peter Salcher, 1886'da Fiume'deki (bugünkü Rijeka) deniz akademisinde uçan mermileri bir elektrik kıvılcımının çok kısa ışığıyla fotoğrafladı. Mach ile Salcher'in 1887'deki makalesi, merminin burnundan geriye açılan koni biçimli bir şok dalgasını gösteriyordu. Koninin yarı açısını merminin hızının ses hızına oranı belirler; bugün bu orana <strong>Mach sayısı</strong> diyoruz. Yarım yüzyıl sonra 'ses duvarı' gerçek bir engel gibi görünüyordu: ses hızına yaklaşan uçaklarda sürükleme birden artıyor, kumandalar ağırlaşıyordu; ses altı akış için kurulmuş kuram da, tıpkı Doppler formülünün paydası gibi, M = 1'de sonsuz kuvvet öngörüyordu. 14 Ekim 1947'de Chuck Yeager, bir B-29'dan havada bırakılan roket motorlu Bell X-1 ile Mach 1.06'ya ulaştı; kayıtlara göre pilotlu bir uçak ilk kez yatay uçuşta ses hızını aştı."
  ],
  "core": [
    {
      "heading": "Önce kaynağı durdur",
      "body": "Sesin hızı ile iki tepenin yayılması arasında geçen süreyi çarp. Durgun bir kaynağın iki tepesi arasındaki mesafeyi bulursun. Bir tam dalganın kapladığı bu uzaklığa dalga boyu denir.",
      "more": "Bir tepe yola çıktıktan sonra merkezi nerede kalır?",
      "further": [
        "<strong>Bir tepe yola çıktıktan sonra merkezi nerede kalır?</strong> Kaynak iki tepe arasında çeyrek saniye bekliyor. O sırada ilk tepe havada bir yol alıyor. Bu uzaklığa bir birim de. Kaynak ses hızının yarısıyla sağa gidiyorsa ikinci tepeyi yarım birim ileriden yollar. Böylece önde tepelerin arası yarım birim, arkada bir buçuk birim olur. Her iki yönde sesin yayılma hızı aynı. Öndeki mikrofon bir sonraki tepeyi ne kadar bekler? Arkadaki mikrofonun bekleyişi kaç kat uzun sürer? <strong>Dalga boyu</strong>, aynı anda baktığında art arda iki tepe arasında ölçtüğün uzaklıktır. Kayıtta doğrudan ölçebildiğin ise bu tepelerin mikrofona varışları arasındaki süredir.",
        "λ<sub>ön</sub> = (c − v<sub>s</sub>)/f₀<br>λ<sub>arka</sub> = (c + v<sub>s</sub>)/f₀",
        "Kaynak ses hızından yavaş ve iki mikrofonun arasındayken bu bağıntıları kullan. c ortamdaki ses hızı, vₛ kaynağın ortama göre sürati, f₀ kaynağın frekansı.",
        "<strong>Genel formül ve işaret kuralı</strong> Duyulan frekans, kulağa saniyede giren tepe sayısıdır. Kaynağa vₒ hızıyla koşan gözlemci, aralarında λ olan tepelerle c + vₒ hızıyla karşılaşır: f = (c + vₒ)/λ. λ'yı birinci karttan koyunca genel formül çıkar. İşaret kuralı tek cümledir: <strong>yaklaşma frekansı artırır</strong>. Paydaki hız gözlemcinin, paydadaki kaynağındır ve ikisi de ortama göre ölçülür. Hareket bir açıyla olursa yalnızca görüş doğrultusundaki bileşen sayılır; durgun gözlemci için f = f₀/(1 − M cos θ). Buradaki θ, sesin <em>yayıldığı</em> andaki açıdır: siren tam karşından geçerken duyduğun ses, o hâlâ yaklaşırken yayılmıştır ve f₀'dan tizdir; tam f₀'ı d/c sonra duyarsın. Sayfadaki C satırı bu ifadeyi kullanır: θ yaklaşık 90° iken C neredeyse tam f₀ ölçer.",
        "f = f₀ · (c + v<sub>o</sub>) / (c − v<sub>s</sub>)",
        "Hızlar ortama göre ve birbirine doğru pozitif alınır; uzaklaşmada işaretler döner. vₛ → c iken payda sıfıra gider ve formül ses duvarında bozulur."
      ]
    },
    {
      "heading": "Öndeki aralığı ölç",
      "body": "Kaynak bir sonraki tepeyi yayana dek ilk dalga bir dalga boyu ilerler. Kaynak da aynı yöne giderse yeni tepe ilkine daha yakın başlar. Kaynağın aldığı yolu durgun hâldeki dalga boyundan çıkar.",
      "more": "Ortam ayrıcalıklı bir çerçevedir",
      "further": [
        "<strong>Ortam ayrıcalıklı bir çerçevedir</strong> Aynı yaklaşma hızı u ile iki deney düşün. Kaynak gelir, sen durursun: f = f₀·c/(c − u). Sen koşarsın, kaynak durur: f = f₀·(c + u)/c. u = 0.5c için sonuçlar 2.000 f₀ ve 1.500 f₀'dır ve sayfa ikisini de ölçer. Bu, Galileo göreliliğinin bozulduğu anlamına gelmez: ses havaya göre c hızıyla yayılır ve hava gerçek bir maddedir; havaya göre kimin hareket ettiğini yüzüne çarpan rüzgârdan anlarsın. Aynı mantıkla, kaynak da dinleyici de yere göre dururken esen düzgün bir rüzgâr dalga boyunu değiştirir ama frekansı değiştirmez. Küçük hızlarda iki formül birinci mertebede aynıdır; fark ikinci mertebeden gelir.",
        "c/(c − u) − (c + u)/c = u² / [c(c − u)] ≈ (u/c)²",
        "u = 0.5c'de fark 0.5 f₀. Otoyol hızında (u = 30 m/s) yalnızca yüzde 0.8 kadardır; iki durumu kulakla ayırmak bu yüzden zordur.",
        "<strong>Ses duvarı, Mach konisi ve şok dalgası</strong> vₛ = c olduğunda kaynak tepeleriyle yan yana gider; öndeki tepeler üst üste binip düz bir duvar olur. vₛ > c olduğunda kaynak tepelerini geride bırakır: bir tepe yayıldıktan t süre sonra yarıçapı ct'dir ama kaynak vₛt ilerlemiştir. Bütün çemberlere teğet yüzey, tepe noktası kaynakta olan bir konidir. Tepeler bu yüzeyde aynı anda üst üste geldiği için basınç orada birden sıçrar: <strong>şok dalgası</strong>. Koninin dışındaki gözlemci hiçbir şey duymaz; koni üzerinden geçince sesi bir patlama olarak alır. Yoldan d uzaklıktaki biri için şok, kaynak en yakın noktadan geçtikten d√(M² − 1)/vₛ sonra gelir: d = 20 m ve M = 2 için 50 ms. Çember resmi doğrusal akustiktir ve modelin sınırı burada başlar: gerçek bir şokta sıkışmış bölgelerde ses daha hızlı ilerler, arkadaki sıkışmalar öndekilere yetişir ve cephe kendiliğinden dikleşir.",
        "sin μ = c/v<sub>s</sub> = 1/M",
        "M = 1'de μ = 90° (düz duvar), M = 2'de 30°, M = 4'te yaklaşık 14.5°: kaynak hızlandıkça koni daralır, ama açı hızla ters orantılı değildir."
      ]
    },
    {
      "heading": "Dinleyici yürürse",
      "body": "Durgun bir kaynağa doğru yürüdüğünde havadaki halkaların aralıklarını değiştirmezsin. Buna karşılık aynı sürede daha çok tepeyle karşılaşırsın. Ses için kaynak hareketiyle dinleyici hareketini havaya göre ayrı düşünmek gerekir.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Işıkta ortam yok: yalnızca bağıl hız</strong> Işık boşlukta yayılır ve her gözlemci onun hızını aynı değerde ölçer (bu kartta c ışık hızıdır); ışık için 'durgun ortam' diye bir çerçeve yoktur. Bu yüzden ışıkta 'kaynak mı hareket ediyor, gözlemci mi' sorusunun fiziksel bir anlamı olamaz; sonuç yalnızca bağıl hıza, β = v/c'ye bağlı olmalıdır. İki klasik formül bunu sağlamaz, zaman genişlemesi sağlar. Hareketli kaynağın saati γ kat yavaş işlediği için kaynak formülü √(1 − β²) çarpanıyla aşağı iner; hareketli gözlemcinin saati yavaş olduğu için gözlemci formülü γ ile çarpılıp yukarı çıkar. İkisi aynı sonuçta, iki klasik sonucun tam geometrik ortalamasında buluşur. Ayrıca gözlemciye göre tam yandan yayılan ışıkta bile frekans 1/γ çarpanıyla düşer; seste böyle bir enine kayma yoktur.",
        "f = f₀ · √((1 + β)/(1 − β))",
        "β = 0.5 için √3 ≈ 1.732 f₀: sayfadaki 1.500 ve 2.000 değerlerinin geometrik ortalaması. Küçük β'da f ≈ f₀(1 + β), sesle aynı.",
        "<strong>Yankıda neden iki kez Doppler kayması var?</strong>",
        "Bir ultrason modelinde 5 MHz’lik ses, proba doğru 0,50 m/s süratle akan kandan yansıyor. Akışın prob doğrultusuyla yaptığı açı 60°, sesin hızı 1.540 m/s. Yankı hangi frekansta döner? Aynı kaydı 55° ve 65° varsayarak çözersen hız tahminlerin nasıl değişir?",
        "Akışın prob doğrultusundaki payını ayır. v<sub>r</sub> = v·cos θ = 0,50 × 0,50 = 0,25 m/s. Akışın öteki bileşeni demete dik olduğu için bu hesapta frekansı değiştirmez.",
        "Önce hücreyi dinleyici olarak düşün. Yaklaşan hücre f′ = f₀(c + v<sub>r</sub>)/c frekansını algılar. Şimdi hücreyi yankının kaynağı olarak düşün. Proba ulaşan frekans f″ = f′·c/(c − v<sub>r</sub>) olur.",
        "İki bağıntıyı birleştirip ilk frekansı çıkar. Δf = 2f₀v<sub>r</sub>/(c − v<sub>r</sub>) ≈ 1.623,64 Hz. Paydada 1.539,75 yerine 1.540 kullandığında sonuç yalnızca 0,26 Hz değişir.",
        "Kaynak ve yankı frekansları işitme aralığının çok üstünde. İkisinin farkıysa yaklaşık 1,62 kHz. Duyabildiğin bir tona dönüştürülebilen nicelik bu farktır.",
        "Aynı 0,25 m/s değerini bu kez varsaydığın açının kosinüsüne böl. 55° seçersen yaklaşık 0,44 m/s, 65° seçersen 0,59 m/s bulursun. Ölçtüğün yankı aynı kaldı. Hız tahminindeki değişimi yalnızca açıya ilişkin varsayımın yarattı.",
        "Hesaplanan yankı 5,0016 MHz dolayındadır. 5,00 MHz’lik kaynaktan farkı, yaklaşık 1,62 kHz’dir. Ölçüm, hızın ses demeti doğrultusundaki bileşenini verir. Demet akışa dik olursa akış sürerken bile bu modelde frekans kayması sıfıra iner."
      ]
    }
  ],
  "lab": {
    "intro": "Kaynağı ve dinleyiciyi ayrı ayrı hareket ettir. Ardından yanından geçen bir sireni izle.",
    "experiments": [
      {
        "title": "İki yönde aralık",
        "predict": "Ön ve arka dalga boylarının ortalaması durgun kaynağın dalga boyuna eşit mi?",
        "do": "Kaynak frekansını 4 Hz, ortamı 20 °C hava seç. <strong>M = 0.2</strong> düğmesine basıp A ve B’nin ölçümlerini bekle. Sonra ortamı 20 °C tatlı suyla değiştir. Mach sayısı sabit kalırken kaynak hızının nasıl değiştiğini kontrol et.",
        "observe": "Havada tepelerin arası önde 68,6 m, arkada 102,9 m. Frekanslar A’da 5 Hz, B’de yaklaşık 3,33 Hz. Suda aralıklar 296 ve 444 metreye çıktı. İki mikrofon da önceki frekanslarını ölçtü.",
        "explain": "Durgun kaynağa göre öndeki dalga boyu 0,8 katına inince frekans 1/0,8 = 1,25 katına çıkıyor. Arkadaki dalga boyu 1,2 katına çıkınca frekans 1/1,2 katına düşüyor. Artış %25, azalma yaklaşık %16,7. Kaynağın süratiyle sesin hızı aynı oranda değiştiğinde bu kesirler korunur.",
        "id": "deney-onde-sikisma-arkada-seyrelme"
      },
      {
        "title": "Hareket eden kim?",
        "predict": "Aynı hızla yaklaşan kaynak ve dinleyici örneklerinde duyulan frekanslar eşit olur mu?",
        "do": "Önce <strong>Kaynak 0.5c</strong>, sonra <strong>Gözlemci 0.5c</strong> düğmesine bas; her seferinde f, A ve λ önde satırlarını ve tablonun altındaki notu oku. Sonra <strong>M = 0.2</strong>'ye basıp <strong>Gözlemci hızı vₒ</strong> kaydırıcısını 102.9 m/s (0.30c) yap: yaklaşma hızı yine 171.5 m/s olur.",
        "observe": "Kaynak 0.5c: f, A 8.000 Hz (2.000 f₀), λ önde 42.9 m. Gözlemci 0.5c: A ve B 6.000 Hz (1.500 f₀) ölçer, dalga boyu her yönde 85.8 m'de, yani λ₀'da kalır. Karışık ayarda A 6.500 Hz (1.625 f₀) ölçer; not üç değeri yan yana yazar: yalnız kaynak 2.000 f₀, yalnız gözlemci 1.500 f₀, bu ayarda 1.625 f₀.",
        "explain": "Ses havaya göre c hızıyla gider; hava ayrıcalıklı bir çerçevedir. Kaynağın hareketi havadaki tepeleri sıkıştırır: λ = (c − vₛ)/f₀. Gözlemcinin hareketi tepelere dokunmaz, yalnızca onlarla c + vₒ hızıyla karşılaşmasını sağlar. Karışık ayar iki etkinin çarpımıdır: (1 + 0.3)/(1 − 0.2) = 1.625.",
        "id": "deney-kim-kosuyor-kaynak-mi-gozlemci-mi"
      },
      {
        "title": "Tepelerin birleşmesi",
        "predict": "Kaynak dalga hızına eriştiğinde öndeki tepelerin aralığı ne olur?",
        "do": "<strong>M = 1</strong>'e, ardından <strong>M = 2</strong>'ye bas. Sonra <strong>Oynatma hızı</strong> menüsünden 0.25× (ağır çekim) seç, M = 2'ye yeniden bas ve pembe C'yi izle (C'yi yerinden oynatmadıysan).",
        "observe": "M = 1: λ önde 0.0 m (tepeler üst üste), f, A 'sessiz', f, B 2.000 Hz (0.500 f₀), μ 90.0° (düz duvar). M = 2: 'önde dalga yok', λ arkada 257.3 m (3.000 λ₀), f, B 1.333 Hz (0.333 f₀), μ ölçülen ve kuram 30.0°. C satırı 'koni henüz gelmedi' der; koni C'ye t ≈ 1.3 s'de ulaşır ve not 'C şu anda koninin içinde: sesi duyuyor' olur.",
        "explain": "M ≥ 1'de kaynak kendi tepelerine yetişir; c − vₛ ≤ 0 olduğundan önde dalga kalmaz. t sürede tepe ct, kaynak vₛt yol aldığı için bütün çemberlere teğet doğru sin μ = ct/(vₛt) = 1/M açısını yapar. Tepelerin üst üste bindiği bu yüzey şok cephesidir. Koni C'ye, kaynak C'nin yatay konumunu h√(M² − 1) kadar geçtiğinde varır; h, C'nin eksene uzaklığıdır.",
        "id": "deney-ses-duvari-ve-mach-konisi"
      },
      {
        "title": "Yoldan uzaklaş",
        "predict": "Yola daha uzaktan bakınca sirenin perde değişimi daha ani mi olur?",
        "do": "<strong>Kaynak 0.5c</strong>'ye bas, <em>Geçen siren</em> grafiğini incele ve <strong>Geçiş sesi</strong> ile dinle. Sonra <strong>Geçiş uzaklığı d</strong>'yi 100 m yapıp eğriyi karşılaştır. En son d'yi 20 m'ye geri al (hazır deney düğmeleri d'yi değiştirmez), <strong>M = 2</strong>'ye bas ve geçiş sesini yeniden çal.",
        "observe": "d = 20 m'de not 1.999 f₀ → 0.667 f₀ (880 Hz → 294 Hz) der: eğri uzun süre 2 f₀'a yakın durur, 0 s çizgisinde tam 1'den geçer ve inişin büyük kısmı yaklaşık 0.3 s'de biter. d = 100 m'de uçlar 1.983 f₀ ve 0.677 f₀ olur, aynı iniş yaklaşık 1.3 s'ye yayılır. M = 2'de grafiğin başı boştur; not, şokun en yakın geçişten 50 ms sonra geldiğini yazar (d = 100 m'de 252 ms). Ardından iki dal duyulur: geç dal 0.333 f₀'a iner, erken dal ters sırada çalarak 1.000 f₀'a yaklaşır.",
        "explain": "Perdeyi uzaklık değil, hızın sana doğru bileşeni vₛcos θ belirler; uzaktayken θ ≈ 0 ve f ≈ f₀/(1 − M). En yakın noktada yayılan ses θ = 90° ile tam f₀ olarak, d/c = 58 ms sonra gelir. Geometrideki tek uzunluk d olduğundan geçişin süresi d/vₛ ile ölçeklenir: d'yi 5 katına çıkarmak eğriyi zamanda tam 5 kat yayar. Ses üstünde önce yayılan sesler sonra varır; erken dal bu yüzden ters sırada duyulur.",
        "id": "deney-gecen-sirenin-perdesi"
      }
    ]
  },
  "wow": [
    {
      "title": "İki kayıttan sirenin ritmini geri al",
      "body": "İki kayıt dosyasında 8 ve 8/3 Hz ölçtün. Bu sayıları doğrudan ortalarsan 16/3 Hz bulursun. Önce süreleri hesapla. İki tepe arasındaki 1/8 ve 3/8 saniyenin ortalaması 1/4 saniye. Tersini alınca kaynağın 4 Hz’lik ritmi geri gelir. Kaynak iki sabit mikrofonun arasındayken ön tarafta kısalan süre arka tarafta aynı miktarda uzar. Bu hesap frekansların harmonik ortalamasıdır."
    },
    {
      "title": "Sputnik'in frekansından yörünge",
      "body": "Sputnik 1, 4 Ekim 1957'de yörüngeye çıktı. Birkaç gün içinde Johns Hopkins Uygulamalı Fizik Laboratuvarı'ndan William Guier ve George Weiffenbach uydunun radyo sinyalini kaydetmeye başladı ve frekansın tek bir geçiş boyunca nasıl kaydığından uydunun yörüngesini çıkarabildiklerini gösterdi. Mart 1958'de laboratuvarın araştırma merkezini yöneten Frank McClure soruyu tersine çevirdi: uydunun yeri biliniyorsa aynı eğri alıcının yerini verir. Böylece doğan Transit 1964'te ABD Donanması'nın hizmetine girdi ve fiilen kullanılan ilk uydu seyrüsefer sistemi oldu. Eğri, sayfadaki <em>Geçen siren</em> grafiğinin akrabasıdır: frekansın f₀'dan geçtiği an en yakın noktayı, inişin dikliği geçiş uzaklığını söyler."
    },
    {
      "title": "Bir yıldızın dört günlük yalpası",
      "body": "Jüpiter, Güneş'i ortak kütle merkezi çevresinde saniyede yaklaşık 12 metreyle dolandırır; Dünya'nın payı yalnızca 0.09 m/s'dir. 12 m/s ışık hızının 4×10⁻⁸'i kadardır: 500 nm'lik bir tayf çizgisi 0.00002 nm, bir hidrojen atomunun çapının beş binde biri kadar kayar. Michel Mayor'un ekibinin 1994 baharında bitirdiği tayfçeker 10–15 m/s'yi yakalayabiliyordu. Mayor ve Didier Queloz, 50 ışık yılı ötedeki 51 Pegasi'nin dört günde bir salındığını gördü ve 6 Ekim 1995'te Güneş benzeri bir yıldızın çevresindeki ilk gezegeni duyurdu: yıldızına sekiz milyon kilometreden, Merkür'ün Güneş'e uzaklığının yedide birinden yakın dolanan bir gaz devi. 2019 Nobel Fizik Ödülü'nün yarısı onlara verildi."
    }
  ],
  "worked": {
    "title": "Küçük bir dalga modeli",
    "prompt": "Dalgalar saniyede 10 m, kaynak sağa saniyede 2 m ilerliyor. Saniyede iki tepe gönderiliyor. Ön tarafta dalga boyu kaç metre?",
    "result": "Öndeki uzaklık 5 − 1 = 4 m. Sağdaki sabit gözlemci bir saniyede 10/4 = 2,5 tepe algılar.",
    "steps": [
      "Tepeler arasında 0,5 saniye geçer. Önceki tepe 5 m yol alır.",
      "Kaynak da bu sürede 1 m ilerler."
    ]
  },
  "misconceptions": [
    {
      "myth": "Araba yaklaştıkça sesi gürleşir, bu yüzden perdesi de yükselir.",
      "truth": "Gürlük (genlik) ile perde (frekans) dalganın ayrı özellikleridir. Gürlük uzaklıkla değişir; perdeyi ise kaynağın sana doğru hız bileşeni belirler. Uzaktan sabit hızla gelen bir araç gittikçe gürleşir, ama perdesi neredeyse sabit ve yüksek kalır. Sayfanın <em>Geçen siren</em> grafiğinde eğri, geçişten önce f₀/(1 − M) kesikli çizgisine neredeyse yapışık, düze yakın bir çizgidir."
    },
    {
      "myth": "Araç yaklaşırken perde sürekli yükselir, yanından geçince birden düşer.",
      "truth": "Yol kenarındaki biri için perde baştan sona hep azalır: önce çok yavaş, en yakın noktanın çevresinde hızla, sonra yine yavaş. En yakın noktada yayılan ses tam f₀ ile duyulur. İnişin ne kadar ani olduğunu yola uzaklık belirler: <strong>Geçiş uzaklığı d</strong>'yi 5 m yaptığında grafik neredeyse bir basamağa döner, 100 m'de yayvan bir S olur."
    },
    {
      "myth": "Ses patlaması, uçak ses duvarını aştığı anda bir kez olur.",
      "truth": "Uçak ses üstünde kaldıkça Mach konisini arkasında sürükler; koni yerde ilerleyen bir şerit gibi yol boyunca herkesin üzerinden geçer ve her gözlemci patlamayı koni kendisine ulaştığında duyar, çoğu zaman uçak çoktan geçmişken. Gerçek uçaklarda burun ve kuyruk iki ayrı şok üretir; bu yüzden art arda iki patlama duyulabilir. Sayfada M = 2'de C, koni gelene kadar 'sessiz' kalır."
    },
    {
      "myth": "Hızlı giden bir kaynağın sesi de daha hızlı yayılır, tıpkı koşarken fırlatılan bir top gibi.",
      "truth": "Ses bir cisim değil, ortamdaki bir bozulmadır; hızı yalnızca ortamın özelliklerine (havada sıcaklığa) bağlıdır. Sayfadaki her tepe çemberi, kaynak ne kadar hızlı giderse gitsin aynı c hızıyla büyür; değişen tek şey çemberlerin merkezlerinin yeridir. Kaynağın hızı dalga boyunu değiştirir, sesin hızını değil."
    }
  ],
  "glossary": [
    {
      "term": "Doppler kayması",
      "definition": "Kaynağın ya da gözlemcinin hareketi yüzünden gözlenen frekansın yayılan frekanstan farkı; seste ortama göre hızlar, ışıkta yalnızca bağıl hız belirler."
    },
    {
      "term": "Dalga tepesi",
      "definition": "Dalganın aynı evredeki noktalarının oluşturduğu yüzey; sayfada, yayıldığı noktada merkezli ve c hızıyla büyüyen bir çember."
    },
    {
      "term": "Radyal hız",
      "definition": "Hızın kaynakla gözlemciyi birleştiren doğru boyunca bileşeni; klasik Doppler kaymasını yalnızca bu bileşen üretir."
    },
    {
      "term": "Ayrıcalıklı çerçeve (ortam)",
      "definition": "Sesin her yönde aynı c hızıyla yayıldığı çerçeve, yani havanın durgun olduğu çerçeve; ses için kaynak ve gözlemci hareketini birbirinden ayırır."
    },
    {
      "term": "Mach sayısı (M)",
      "definition": "Bir cismin hızının bulunduğu ortamdaki ses hızına oranı, M = v/c; birimsizdir."
    },
    {
      "term": "Mach konisi",
      "definition": "Ses üstü bir kaynağın bütün tepelerini içine alan, tepe noktası kaynakta olan koni; yarı açısı sin μ = 1/M ile verilir."
    },
    {
      "term": "Şok dalgası",
      "definition": "Basıncın, yoğunluğun ve sıcaklığın çok ince bir bölgede birden sıçradığı dalga cephesi; yerden geçerken ses patlaması olarak duyulur."
    },
    {
      "term": "Kırmızıya kayma (z)",
      "definition": "Işığın dalga boyunun uzaması, z = (λ − λ₀)/λ₀; uzaklaşan kaynaklarda ve genişleyen evrende görülür."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede Doppler bir formüldür; üniversitede bir zaman dönüşümüdür. Kaynağın tₑ anında yaydığı tepe gözlemciye τ = tₑ + R(tₑ)/c anında varır ve duyulan frekans, yayım ve varış saatlerinin akış oranıdır: f = f₀·dtₑ/dτ = f₀/(1 − M cos θ). Sayfadaki C satırı tam bunu hesaplar. Gözlemci de hareket ediyorsa aynı türev f = f₀(c − <strong>n</strong>·<strong>v</strong><sub>o</sub>)/(c − <strong>n</strong>·<strong>v</strong><sub>s</sub>) verir; <strong>n</strong>, yayım noktasından varış noktasına giden birim vektördür ve tek doğru üzerinde bu ifade tam olarak f₀(c + vₒ)/(c − vₛ) olur. <strong>Fizik I</strong> ve <strong>Dalgalar ve Titreşimler</strong> derslerinde aynı sonuç, dalganın evresinin (ωt − kx) gözlemcinin yolu boyunca değişim hızı olarak da türetilir. <strong>Akustik</strong> ve sıkıştırılabilir akış derslerinde rüzgâr (hareket eden ortam), sıcaklıkla değişen ses hızının sesi bükmesi ve gerçek uçakların burnundan ve kuyruğundan çıkan iki şoklu 'N dalgası' eklenir. Orada Mach sayısı denklemin türünü belirler: doğrusallaştırılmış akış denklemi (1 − M²)φ<sub>xx</sub> + φ<sub>yy</sub> = 0, M < 1'de eliptik, M > 1'de hiperboliktir. Ses altında bozulma her yöne yayılır, ses üstünde Mach konisinin içine hapsolur.",
      "Işıkta ortam yoktur: <strong>Modern Fizik</strong> dersinde Doppler etkisi Lorentz dönüşümünden çıkar ve zaman genişlemesinden gelen ikinci mertebeden bir kayma içerir. 1938'deki Ives–Stilwell deneyi, ileri ve geri yönde yayılan tayf çizgilerinin ortalamasındaki bu küçük kaymayı ölçerek zaman genişlemesini ilk kez doğrudan ve nicel olarak doğruladı. <strong>Astrofizik</strong>te radyal hız çift yıldızları tartar, gökadaların dönüşünü ve ötegezegenleri ortaya çıkarır. Kozmolojik kırmızıya kayma ise ayrı ele alınır: ışık yoldayken evrenin genişlemesi dalga boyunu da uzatır ve 1 + z, o andan bu yana evrenin ölçeğinin kaç kat büyüdüğünü verir. Mühendislikte aynı ilke hava radarında yağmurun ve fırtına içindeki rüzgârın hızını, Doppler ultrasonda kan akışını ölçer. Atomlara karşıdan gelen lazer ışığının Doppler kaymasından yararlanan soğutma, atomları kelvinin binde birinin altına indirir; atomları lazerle soğutma ve tuzaklama yöntemleri 1997 Nobel Fizik Ödülü'nü getirdi."
    ],
    "topics": [
      "Fizik I: Dalgalar ve ses",
      "Dalgalar ve Titreşimler",
      "Akustik",
      "Sıkıştırılabilir akış ve şok dalgaları",
      "Modern Fizik: göreli Doppler",
      "Astrofizik: radyal hız ve ötegezegenler",
      "Kozmolojik kırmızıya kayma",
      "Doppler radarı ve ultrason"
    ]
  },
  "quiz": [
    {
      "question": "Kaynak yaklaşırken dalga boyu yarıya iniyor. Ortam ve dinleyici durgunsa duyulan frekans nasıl değişir?",
      "answer": 2,
      "options": [
        "Yarıya iner.",
        "Aynı kalır.",
        "İki katına çıkar.",
        "Dört katına çıkar."
      ],
      "explanation": "Yayılma hızı sabittir. Frekans hızın dalga boyuna bölümüdür."
    },
    {
      "question": "Mach 2 ile uçan bir jetin Mach konisinin yarı açısı 30°'dir. Jet Mach 4'e hızlanırsa yarı açı yaklaşık kaç derece olur?",
      "options": [
        "7.5°",
        "15°",
        "60°",
        "14.5°"
      ],
      "answer": 3,
      "explanation": "sin μ = 1/M. M iki katına çıkınca açı değil, sinüsü yarıya iner: sin μ = 0.25, μ = arcsin 0.25 ≈ 14.5°. 15° cevabı açıyı hızla ters orantılı sanmaktan gelir; bu yalnızca küçük açılarda (sin μ ≈ μ) yaklaşık doğrudur. Koni hızlandıkça daralır, ama doğrusal olarak değil."
    },
    {
      "question": "Işıkta kaynak ile gözlemci birbirine β = v/c = 0.5 ile yaklaşıyor. Gözlenen frekans oranı f/f₀ kaçtır?",
      "options": [
        "1.732",
        "1.500 (gözlemci hareketi gibi)",
        "2.000 (kaynak hareketi gibi)",
        "Kimin hareket ettiğine bağlıdır"
      ],
      "answer": 0,
      "explanation": "Işığın ortamı yoktur, yalnızca bağıl hız önemlidir: f/f₀ = √((1 + β)/(1 − β)) = √3 ≈ 1.732. Bu, sesteki iki klasik sonucun (1.5 ve 2) geometrik ortalamasıdır; zaman genişlemesi kaynak formülünü aşağı, gözlemci formülünü yukarı çekerek ikisini aynı değerde buluşturur."
    }
  ],
  "next": [
    {
      "href": "gorelilik-uzayzaman.html",
      "title": "Görelilik ve Uzay-Zaman",
      "why": "Ortamı olmayan dalga: Işık saati senaryosundaki 'Doppler k' satırı, uzaklaşan saatin tıklarını sayarak √((1 + β)/(1 − β))'yı ölçer: β = 0.600 iken 2.000."
    },
    {
      "href": "kara-cisim-isimasi.html",
      "title": "Kara Cisim Işıması",
      "why": "Doppler yıldız renklerini harekete bağlamıştı; asıl neden sıcaklıktır. Sıcaklık T kaydırıcısıyla tepe dalga boyunun Wien yasasına göre nasıl kaydığını gör."
    },
    {
      "href": "dalga-superpozisyonu.html",
      "title": "Dalga Süperpozisyonu: Girişim, Vuru ve Dalga Paketleri",
      "why": "Çözümlü örnekteki 1.6 kHz'lik 'vuş vuş' sesi bir vurudur: cihaz giden 5 MHz'i dönen yankıyla karıştırıp farkı duyurur. Vurunun neden |f₁ − f₂| olduğunu süperpozisyonla öğren."
    },
    {
      "href": "kepler-yasalari.html",
      "title": "Kepler Yasaları — Gezegen Yörüngeleri",
      "why": "Radyal hız yalnızca yıldızın yalpasını ölçer; periyottan yörünge yarıçapını Kepler'in üçüncü yasası verir, yalpa hızı da gezegenin en az kütlesini. T²/a³ oranının Güneş çevresinde sabit kaldığını gör."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 17.7 The Doppler Effect",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect",
      "note": "Hareketli kaynak ve gözlemci için türetmeler, işaret tablosu ve tren düdüğü örneği (İngilizce, açık ders kitabı). Tren deneyini Doppler'e yazar; deney Buys Ballot'undur."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 17.8 Shock Waves",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/17-8-shock-waves",
      "note": "Mach sayısı, sin θ = 1/M türetmesi, burun ve kuyruktan çıkan iki ses patlaması ve ışığın 'Mach konisi' Çerenkov ışıması (İngilizce)."
    },
    {
      "title": "Feynman Lectures, Cilt I, Bölüm 34 · Relativistic Effects in Radiation",
      "url": "https://www.feynmanlectures.caltech.edu/I_34.html",
      "note": "34–6. kısım: göreli Doppler'in kaynak ve gözlemci formüllerinin zaman genişlemesiyle nasıl aynı sonuca vardığı."
    },
    {
      "title": "NobelPrize.org · 2019 Nobel Fizik Ödülü, popüler bilgi",
      "url": "https://www.nobelprize.org/prizes/physics/2019/popular-information/",
      "note": "Radyal hız yöntemi, Güneş'in Jüpiter yüzünden 12 m/s, Dünya yüzünden 0.09 m/s yalpası ve 51 Pegasi b'nin keşfi."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sağa doğru": {
      "at": 500,
      "question": "Süre 0,75 saniye. Sağdaki çizgi sayısı soldakinin kaç katı? Bu oranı çizgiler arasındaki boşluklardan nasıl denetlersin?",
      "description": "Solda iki, sağda altı çizgi var. Soldaki boşluk sağdakinin üç katı."
    },
    "Durgun": {
      "at": 500,
      "question": "Çizgileri üst üste getirsen kaç eşleşme olur? Sonraki eşleşme hangi saniyede gerçekleşir?",
      "description": "İki kayıtta da üç çizgi aynı zamanlara denk geliyor. Her iki tarafta son çizgi 0,75 saniyede."
    }
  },
  "reading": {
    "question": "Siren sana doğru gelirken sesin hızı mı değişir, iki tepe arasındaki uzaklık mı?",
    "intro": "Her yarım saniyede bir işaret veren kaynak sağa doğru hareket ediyor. İlk işaret yoluna devam ederken kaynak biraz daha yakından yenisini yayıyor. İki işaret kulağına hangi aralıkla varır?",
    "lens": "Soldaki ve sağdaki kayıt çizgilerini say. Kaynak durduğunda aynı süre boyunca iki tarafta kaç tepe algılanıyor?",
    "practice": "Halkaların merkezini bul",
    "takeaway": "Yeni halka kaynağın o anki konumunda doğar. Daha önce yayılan halka merkezini korur. İki merkez arasındaki kayma, ön tarafta aralığı daraltırken arkada genişletir."
  }
};
