window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektrik-muhendisligi"] = {
  "slug": "elektrik-muhendisligi",
  "title": "Elektrik Mühendisliği: Enerji Yolda Nasıl Kaybolmaz?",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Üç fazın anlık güçlerini tek tek oku. Fazlardan birini ayırdığında toplamın hangi anda en düşük değere indiğini keşfet.",
  "hook": "Üç dalgalı güç nasıl düz bir çizgi verir? Aynı büyüklükte üç direnç var. Her birine uygulanan gerilim aynı biçimde salınıyor. Bir fazın gücü sıfıra inerken öteki ikisi ne kadar güç verirse toplam hiç değişmez?",
  "predict": "Hangi fazın katkısı sıfır olduğunda halkada en büyük boşluğu beklersin? Üçü birden bağlı olursa boşluk kalır mı?",
  "transfer": {
    "prompt": "Aynı gücü aynı güç katsayısıyla taşıyan bir hattın gerilimi üç katına çıkarılıyor. Tel direnci sabitken 90 kW olan kayıp ne olur?",
    "answer": "Akım üçte bire düşer. Isı kaybı akımın karesiyle değişir. 90/9 = 10 kW kalır. Bu sonuç yalnız teldeki direnç kaybını kapsar."
  },
  "bigIdea": "Eşit dirençlerde anlık güç gerilimin karesiyle değişir. Aralarında 120° bulunan üç eşit sinüsün kareleri her anda aynı toplamı verir. Bu düzen, her fazın gücü dalgalanırken toplamı sabit tutar.",
  "story": [
    "1882'de Edison'ın şirketi New York'ta 110 V doğru akım satmaya başladığında santralin nereye kurulacağı tartışılmazdı: şehrin ortasına. Tel direnci yüzünden bir santral ancak bir milden (1.6 km) yakın müşterilere hizmet verebiliyordu. Çare belliydi ama doğru akımda uygulanamıyordu: gerilimi yolda yükseltip evin kapısında yeniden düşürmek. Bunu değişen manyetik akıyla çalışan transformatör yapar, o da yalnız alternatif akımla işler. Mart 1886'da William Stanley, Massachusetts'in Great Barrington kasabasında 500 V ile dağıtıp transformatörlerle 100 V'a indirdiği bir sistemle 23 iş yerini aydınlattı.",
    "Sonrası ‘akımlar savaşı’ diye anılır ve burada kayıtla efsaneyi ayırmak gerekir. Kayıtlara geçen şudur: mühendis Harold Brown, Edison'ın laboratuvarından destek alarak alternatif akımın öldürücülüğünü göstermek için 30 Temmuz 1888'de Columbia College'da bir köpeği seyirci önünde öldürdü; 6 Ağustos 1890'da William Kemmler elektrikli sandalyede idam edilen ilk insan oldu, temyiz masraflarını Westinghouse karşılamıştı. Savaş bir zaferle değil bir şirket evliliğiyle bitti: Nisan 1892'de Edison'ın şirketi Thomson-Houston ile birleşip General Electric oldu ve yeni şirket de alternatif akım üretti. 1903'te öldürülen fil Topsy'nin bu savaşın parçası olduğu sık anlatılır; oysa savaş yaklaşık on yıl önce bitmişti ve Edison'ın o gün yapılanla bir ilgisi yoktu.",
    "Asıl dönüm noktası tek bir dahinin değil, birkaç kişinin işidir. Galileo Ferraris dönen manyetik alanı 1885'te kendi başına inceledi ve çalışmasını 1888 baharında Torino Bilimler Akademisi'ne sundu. Nikola Tesla 1887 sonbaharında başvurduğu çok fazlı motor patentlerini Mayıs 1888'de aldı; aynı yılın temmuzunda George Westinghouse bunların lisansını satın aldı. Bugünkü üç telli üç fazlı düzeni olgunlaştıran ise Berlin'de AEG'de çalışan Mihail Dolivo-Dobrovolski oldu: 1891'e gelindiğinde sincap kafesli motoru da üç fazlı transformatörü de hazırdı. Sınav 1891'deki Frankfurt Elektroteknik Sergisi'ydi. Neckar kıyısındaki Lauffen'de bir su türbininin çevirdiği 300 beygirlik üreteç, 24 Ağustos akşamı 175 km uzaktaki sergiye güç yolladı. Frekans 40 Hz'di; ilk işletme gerilimi için kaynakların bir kısmı 8 kV, bir kısmı 15 kV yazar; sonraki denemelerde 25 kV'a çıkıldı. Ölçülen ortalama verim, türbinden yüke yüzde 75'ti.",
    "Geriye hesap kalmıştı. Sinüsle değişen gerilim ve akımları zaman içinde izlemek, her devre için bir diferansiyel denklem çözmek demekti. 1865'te Breslau'da doğan, 1889'da Amerika'ya göç eden Charles Proteus Steinmetz, 1893'te Chicago'daki Uluslararası Elektrik Kongresi'ne sunduğu ‘Complex Quantities and Their Use in Electrical Engineering’ başlıklı bildirisiyle bu işi cebire indirdi: her sinüsü, uzunluğu etkin değeri ve açısı fazı gösteren bir karmaşık sayıyla, yani bir <strong>fazörle</strong> temsil et; türev almak j·ω ile çarpmaya dönüşsün. Bu sayfanın çekirdeği de tam böyle çalışır: bütün okumalar birkaç karmaşık sayı işleminden çıkar, zaman ekseni yalnızca sonucu sınamak için örneklenir."
  ],
  "core": [
    {
      "heading": "Bir fazın bilançosu",
      "body": "Bir yükün her an aldığı güç o andaki gerilimle akımın çarpımıdır. İkisi birden negatifse çarpım pozitiftir. Aralarında faz farkı varsa kimi anlarda enerji kaynağa dönebilir. Net tüketimi tam dönem ortalaması verir.",
      "formula": "P = √3·V<sub>L</sub>·I·cos φ,  Q = √3·V<sub>L</sub>·I·sin φ,  S = √(P² + Q²)<br>Q<sub>C</sub> = P·(tan φ₁ − tan φ₂)<br>I₂ / I₁ = cos φ₁ / cos φ₂",
      "formulaNote": "V<sub>L</sub> hat (fazlar arası) gerilimi, I hat akımıdır; hepsi etkin değer. İkinci satır güç katsayısını cos φ₁'den cos φ₂'ye çıkaran batarya gücünü, üçüncüsü aynı aktif güçte hat akımının ne kadar küçüldüğünü verir.",
      "advancedFormula": true,
      "more": "Güç üçgeni: akımın çalışan ve gezinen payı",
      "further": [
        "Bir motorun sargısı akımı gerilimin gerisine iter; aradaki açı φ'dir. Akımın gerilimle aynı fazdaki bileşeni iş yapar: <strong>aktif güç</strong> P, birimi watt. Çeyrek periyot geride kalan bileşen ise manyetik alanı her yarım periyotta kurup geri verir; ortalaması sıfır olan bu alışverişin ölçüsü <strong>reaktif güç</strong> Q'dur, birimi var. Hattın taşımak zorunda olduğu akımı ikisi birlikte belirler: <strong>görünür güç</strong> S, birimi volt-amper. Üçü bir dik üçgen kurar ve cos φ = P/S oranına <strong>güç katsayısı</strong> denir. Sayfanın açılışında P = 12.80 kW, Q = 9.600 kvar, S = 16.00 kVA: 3-4-5 üçgeninin 3.2 katı. Yükün yanına kondansatör bağlamak (<strong>kompanzasyon</strong>) Q'nun bir kısmını yerinde karşılar; P değişmez, hipotenüs ve onunla birlikte hat akımı kısalır.",
        "<strong>Bir atölyenin güç üçgeni ve kompanzasyon bataryası</strong>",
        "400 V, 50 Hz'lik üç fazlı şebekeye yıldız bağlı dengeli bir yükün her kolu |Z| = 10 Ω, cos φ = 0.80 (endüktif). Hat akımını, P, Q ve S'yi bul. Güç katsayısını 0.95'e çıkaracak batarya gücünü, üçgen bağlı bataryanın faz başına sığasını ve yeni hat akımını hesapla. Bunlar ilk sekmenin açılış değerleridir; sonucu sayfayla karşılaştır.",
        "Faz gerilimi V<sub>f</sub> = V<sub>L</sub>/√3 = 400 V / 1.732 = 230.9 V. Yıldızda hat akımı kol akımına eşittir: I = V<sub>f</sub>/|Z| = 230.9 V / 10 Ω = 23.09 A.",
        "S = √3·V<sub>L</sub>·I = 1.732 × 400 V × 23.09 A = 16.00 kVA. cos φ = 0.80 ise sin φ = 0.60: P = 16.00 × 0.80 = 12.80 kW, Q = 16.00 × 0.60 = 9.600 kvar.",
        "Hedef cos φ₂ = 0.95 için tan φ₂ = 0.3287. Şebekeden çekilecek reaktif güç Q₂ = P·tan φ₂ = 12.80 kW × 0.3287 = 4.207 kvar. Bataryanın vermesi gereken: Q<sub>C</sub> = 9.600 − 4.207 = 5.393 kvar.",
        "Üçgen bağlı bataryada her kondansatör hat gerilimini görür ve ω·C·V<sub>L</sub>² kadar reaktif güç verir; ω = 2π × 50 Hz = 314.2 rad/s. C = Q<sub>C</sub>/(3·ω·V<sub>L</sub>²) = 5393 var / (3 × 314.2 rad/s × (400 V)²) = 35.76 µF.",
        "Yeni görünür güç S₂ = P/cos φ₂ = 12.80 kW / 0.95 = 13.47 kVA, yeni hat akımı I₂ = S₂/(√3·V<sub>L</sub>) = 19.45 A. Azalma 1 − 0.80/0.95 = 15.8 %. Hat kaybı I² ile gittiği için (0.80/0.95)² = 0.709: kayıp yaklaşık yüzde 29 azalır.",
        "Hat akımı 23,09 A, etkin güç 12,80 kW, reaktif güç 9,60 kvar ve görünür güç 16,00 kVA’dır. Bu dört sayının tutarlılığını 12,8/16 = 0,80 oranıyla denetle. Hedef güç katsayısında yükün etkin gücü aynı kalır. Hesaplanan 5,393 kvar için faz başına 35,76 µF ve 19,45 A bulunur. Kaydırıcı değeri 5,4 kvar’a yuvarladığında akım 19,44 A görünür."
      ]
    },
    {
      "heading": "Üç fazı birlikte ölç",
      "body": "Birinci faz tam tepedeyken diğer iki fazın gerilimi negatif tepe değerinin yarısındadır. Karelerini al. Dirençler eşitse göreli güçler 1, 0,25 ve 0,25 olur. Toplam tek bir fazın tepe gücünün 1,5 katıdır.",
      "formula": "p<sub>k</sub>(t) = V<sub>f</sub>·I·[cos φ + cos(2ωt − 2θ<sub>k</sub> − φ)],  θ<sub>k</sub> = 0°, 120°, 240°<br>p<sub>a</sub> + p<sub>b</sub> + p<sub>c</sub> = 3·V<sub>f</sub>·I·cos φ = √3·V<sub>L</sub>·I·cos φ<br>Dengesiz yük: tepe–tepe dalgalanma = 2·|ΣV·I|",
      "formulaNote": "V<sub>f</sub> = V<sub>L</sub>/√3 faz–nötr gerilimidir. Son satırdaki toplam, fazörlerin eşlenik alınmadan çarpımıdır; eşlenikli toplam ΣV·I* ise P + jQ'yu verir.",
      "advancedFormula": true,
      "more": "Üç faz: titreşen üç güç, dümdüz bir toplam",
      "further": [
        "Tek fazda anlık güç p = v·i sabit değildir. Etkin değerleri V ve I olan iki sinüsü çarp: p = V·I·[cos φ + cos(2ωt − φ)]. İlk terim ortalamadır; ikincisi şebeke frekansının iki katıyla, 100 Hz ile titreşir. Tek fazlı bir motorun mili bu yüzden saniyede yüz kez itilip bırakılır. Şimdi aynı yükten üç tane al ve gerilimlerini 120° arayla kaydır. Titreşen terimlerin açıları 2 × 120° = 240° arayla dizilir; 0°, 240° ve 480° (yani 120°) açılı üç eşit fazör kapalı bir üçgen çizer, toplamları sıfırdır. Geriye yalnız sabit terim kalır. Dengeli üç fazlı bir motor bu yüzden titreşimsiz döner ve üç telle yetinir. Kollar eşit değilse titreşen terimler birbirini götürmez; artan genlik |ΣV·I| olur ve toplam güç yeniden 100 Hz ile dalgalanır."
      ]
    },
    {
      "heading": "Aynı güç daha az akımla",
      "body": "Aynı gerçek gücü aynı güç katsayısıyla taşırken hat gerilimi iki katına çıkarsa akım yarıya iner. Telin direnci değişmediğinde ısıya giden güç dörtte bire iner. Yüksek iletim geriliminin önemli bir nedeni budur.",
      "formula": "P<sub>kayıp</sub> = 3·I²·R = P²·ρ·L / (A·V²·cos²φ)<br>d(ln P<sub>kayıp</sub>) / d(ln V) = −2",
      "formulaNote": "V alıcı uçtaki fazlar arası gerilimdir ve sabit tutulur. cos²φ paydadadır: düşük güç katsayısı da kaybı büyütür.",
      "advancedFormula": true,
      "more": "1/V² yasası: kaybı akım yaratır, akımı gerilim küçültür",
      "further": [
        "Teslim edilecek güç P belli olsun. Hat gerilimi V ise gereken akım I = P/(√3·V·cos φ) olur. Uzunluğu L, kesiti A, özdirenci ρ olan bir iletkenin direnci R = ρL/A'dır ve üç iletkenin her birinde I²R kadar güç ısıya döner. Akımı yerine koyunca gerilim paydaya karesiyle yerleşir. İki kat gerilim dörtte bir kayıp, bin kat gerilim milyonda bir kayıp demektir; kesiti iki katına çıkarmak ise kaybı ancak yarıya indirir ve iki kat metal ister. Logaritmik eksenlerde bu yasa eğimi −2 olan bir doğrudur; sayfa eğimi 25 noktadan ölçer. Modelin dışında kalanlar da önemlidir: hattın reaktansı ve sığası, korona, iletkenin ısıl sınırı. Gerçek uzun hatlarda taşınabilecek gücü çoğu zaman direnç değil bunlar belirler."
      ]
    },
    {
      "heading": "Küçük yükte de kayıp var",
      "body": "Bir transformatörün demir çekirdeğinde yük azken de kayıp olur. Sargı kaybı ise akımla birlikte hızla artar. Bu iki etkiyi ayrı tutarsan en yüksek verimin neden her zaman tam yükte görülmediğini açıklayabilirsin.",
      "formula": "η(x) = x·S·cos φ / (x·S·cos φ + P<sub>ç</sub> + x²·P<sub>cu</sub>)<br>dη/dx = 0  ⇒  x²·P<sub>cu</sub> = P<sub>ç</sub>  ⇒  x* = √(P<sub>ç</sub> / P<sub>cu</sub>)",
      "formulaNote": "S anma görünür gücü, P<sub>cu</sub> anma akımındaki bakır kaybıdır. Kural, çıkış geriliminin yükle değişmediği varsayımıyla tamdır.",
      "advancedFormula": true,
      "more": "Verim tepesi: değişen kayıp sabit kayba eşitlenince",
      "further": [
        "Transformatörün iki kaybı vardır. <strong>Çekirdek kaybı</strong> P<sub>ç</sub> gerilime bağlıdır, yük olsa da olmasa da ödenir. <strong>Bakır kaybı</strong> sargı direncinde doğar ve akımın karesiyle büyür: yük anma akımının x katıysa x²·P<sub>cu</sub>. Çıkış gücü x ile doğru orantılı sayılırsa kayıp/çıkış oranı (P<sub>ç</sub>/x + x·P<sub>cu</sub>) ile orantılıdır. x'e göre türevini sıfırla: −P<sub>ç</sub>/x² + P<sub>cu</sub> = 0. Verim, iki kaybın eşitlendiği yükte en yüksektir. Sayfada 250 W ve 750 W için kural 57.74 % verir, sayısal arama ise 56.54 % bulur. Fark hata değildir: türetme çıkış gerilimini sabit saydı; oysa endüktif yükte V₂ yük arttıkça düşer, çıkış gücü x'ten yavaş büyür ve tepe biraz sola kayar. Eğri tepede çok yassıdır: çekirdek hesabına göre iki yük arasındaki verim farkı 0.001 puanı bulmaz."
      ]
    },
    {
      "heading": "Ölçümü amacına göre seç",
      "body": "Bir ölçümde sargılardan çok az akım geçer. Ötekinde çekirdekteki manyetik akı küçük tutulur. Böylece aynı düzeneğin farklı kayıplarını ayrı ayrı inceleyebilir, çalışırken görülen toplam kaybı daha iyi anlayabilirsin.",
      "formula": "Boşta: R<sub>c</sub> = V₀² / P₀,  X<sub>m</sub> = V₀² / Q₀,  Q₀ = √((V₀·I₀)² − P₀²)<br>Kısa devre: Z = V<sub>k</sub> / I<sub>k</sub>,  R = P<sub>k</sub> / I<sub>k</sub>²,  X = √(Z² − R²)",
      "formulaNote": "Değerler primere indirgenmiştir. Sayfa paralel kolu primer uçlarına bağlayan yaklaşık eşdeğer devreyi kullanır; doyma ve histerezis modelde yoktur.",
      "advancedFormula": true,
      "more": "İki deneyle bir transformatörün içini okumak",
      "further": [
        "Gerçek transformatörü, ideal bir transformatörün önüne eklenmiş dört elemanla modelleriz: sargı direnci R ve kaçak akıyı temsil eden X seri kolda; çekirdek kaybını temsil eden R<sub>c</sub> ile mıknatıslanma reaktansı X<sub>m</sub> paralel kolda. Dördünü iki ölçüm ayırır. <strong>Boşta çalışma deneyinde</strong> sekonder açıktır, yük akımı yoktur; voltmetre, ampermetre ve wattmetre yalnız paralel kolu görür. <strong>Kısa devre deneyinde</strong> sekonder kısa devre edilir ve primer gerilimi anma akımı akana dek yükseltilir. Bunun için anma geriliminin yalnız 4.27 %'si yeter; çekirdek neredeyse uyur ve ölçüm seri kola aittir. ‘Neredeyse’ sözcüğü önemlidir: paralel kol o küçük gerilimde de akım çeker; 102.4 V'u kolun empedansına bölersen yaklaşık 18 mA bulursun (sayfa bu değeri ayrıca yazmaz). Klasik formüller bunu yok saydığı için R'yi 0.114 %, X'i 0.084 % küçük bulur; boşta deneyinden bilinen kol çıkarılınca fark kapanır."
      ]
    }
  ],
  "lab": {
    "intro": "Dirençli örnekten sonra faz farkı olan bir yükü incele. Toplam gücü, iletimdeki kaybı ve alıcıya ulaşan gücü ayrı tut.",
    "experiments": [
      {
        "title": "Tek faz ile toplam",
        "predict": "Bir fazda güç kısa süre eksiye inse toplam da eksiye iner mi?",
        "do": "İlk bölümü sıfırla. Anlık güç grafiğinde bir fazın en küçük değerini ve toplamı oku. İlk kolun empedans çarpanını 0,50 yapıp toplamı yeniden izle.",
        "observe": "Dengeli örnekte tek fazın gücü işaret değiştirirken toplam 12,8 kW kalır.",
        "explain": "Fazların dalgalı katkıları farklı zamanlarda geldiği için birbirini karşılar.",
        "id": "deney-uc-dalga-topla-duz-cizgi-ciksin"
      },
      {
        "title": "Aynı işi daha az akımla",
        "predict": "Güç katsayısı yükselirken aynı gerçek gücü taşıyan akım artar mı?",
        "do": "İlk bölümü sıfırla. Hedef güç katsayısını 0,95 tutup bataryayı hedefe ayarla. Önceki ve sonraki hat akımlarını karşılaştır.",
        "observe": "Güç katsayısı 0,80’den 0,95’e çıkarken hat akımı azalır.",
        "explain": "Gerilim sabitken gerçek gücün aynı kalması için akımla güç katsayısının çarpımı korunur.",
        "id": "deney-kondansatorle-akimi-kis-sonra-fazla-kacir"
      },
      {
        "title": "Kayıp ne kadar büyür?",
        "predict": "400 kV’tan 154 kV’a geçince kayıp yalnız gerilim oranı kadar mı büyür?",
        "do": "İletim bölümünü sıfırla. Fazlar arası gerilimi önce 400 kV, sonra 154 kV seç. Hat akımı ile kaybın kaç katına çıktığını hesapla.",
        "observe": "Hat kaybı yaklaşık 391 kW’tan 2,64 MW’a çıkar. Akım 2,6 katına, kayıp ise yaklaşık 6,7 katına çıkar.",
        "explain": "Daha düşük gerilimde daha fazla akım gerekir. Kayıp bu akımın karesine bağlıdır.",
        "id": "deney-gerilimi-yukselt-kaybi-karesiyle-dusur"
      },
      {
        "title": "Verimin doruğu",
        "predict": "Transformatörün en verimli olduğu nokta tam yük müdür?",
        "do": "Transformatör bölümünü sıfırla. En verimli yükü ve kuramsal değeri oku. Endüktif ve kapasitif yüklerde uç gerilimini karşılaştır.",
        "observe": "Endüktif yük örneğinde yaklaşık %57 yükte en yüksek verim görülür.",
        "explain": "Sabit ve akıma bağlı kayıpların birbirine yaklaşması verim tepesinin yerini açıklar.",
        "id": "deney-verim-tepesini-ve-kisa-devre-deneyini-sorgula"
      }
    ]
  },
  "wow": [
    {
      "title": "1891: bir nehir 175 km öteyi aydınlatıyor",
      "body": "Frankfurt Elektroteknik Sergisi 16 Mayıs – 19 Ekim 1891 arasında 1 200 000 ziyaretçi ağırladı; girişini 1000 ampul aydınlatıyor, içeride elektrikle çalışan yapay bir şelale akıyordu. Sergideki motorları ve lambaları çalıştıran enerjinin bir bölümü 175 km uzaktan, Lauffen'deki bir su türbininden geliyordu. Hat için yaklaşık 60 ton, 4 mm çapında bakır tel çekilmişti; 32 kutuplu üreteç dakikada 150 devirle dönüyor, yani 40 Hz üretiyordu. Türbinden yüke ölçülen ortalama verim yüzde 75'ti. Bugün aynı uzaklıkta yüzde 75 kabul edilemez sayılır; 1891'de ise uzak bir şelalenin bir şehri aydınlatabileceğinin ilk büyük ölçekli kanıtıydı."
    },
    {
      "title": "Bin kat gerilim, milyon kat fark",
      "body": "Sayfadaki 100 km'lik alüminyum hattın faz başına direnci 5.640 Ω'dur. 100 MW'ı 400 kV ile taşırken 151.9 A akar ve 390.6 kW ısıya döner: teslim edilen gücün 0.391 %'si. Aynı güç 0.4 kV ile istenseydi akım 151.9 kA, kayıp 390.6 GW olurdu. İki kayıp arasındaki oran tam 10⁶'dır, çünkü gerilim 10³ kat değişmiştir. Uzun mesafeye enerji taşımanın ancak transformatör yaygınlaştıktan sonra mümkün olmasının bütün sırrı bu karedir."
    },
    {
      "title": "Üç tel, iki telin işini dörtte üç metalle görür",
      "body": "Kâğıt kalemle yapılacak bir karşılaştırma: aynı gücü, aynı uzaklığa, teller arasındaki gerilim ve toplam kayıp aynı kalacak biçimde taşı. Tek fazda iki tel gerekir ve kayıp 2·P²ρL/(V²A₁) olur; üç fazda üç tel vardır ama kayıp P²ρL/(V²A₃)'tür. İki ifadenin paydasında aynı cos²φ çarpanı da vardır, oranı değiştirmez. Kayıpları eşitlersen A₃ = A₁/2 çıkar: üç ince tel toplam 1.5·A₁ kesit ister, tek fazın iki teli 2·A₁. Üç faz yüzde 25 daha az iletkenle aynı işi yapar, üstüne gücü titreşimsiz verir."
    }
  ],
  "worked": {
    "title": "Sıfır anında kalan iki faz",
    "prompt": "Her fazın tepe gücü 400 W. Birinci fazın gerilimi sıfırken diğer iki fazın göreli gerilim büyüklüğü √3/2. Üç direnç aynıysa toplam güç kaç watt?",
    "steps": [
      "İlk fazda gerilim sıfır. Güç de sıfırdır.",
      "Öteki iki fazda göreli gücü gerilimin karesinden bul. (√3/2)² = 3/4.",
      "İki faz da 400 × 3/4 = 300 W sağlar. Toplam 600 W."
    ],
    "result": "İlk faz tam tepeye geldiğinde de 400 + 100 + 100 = 600 W çıkar."
  },
  "misconceptions": [
    {
      "myth": "Reaktif güç, boşa harcanan enerjidir.",
      "truth": "Reaktif güç tüketilmez; yük ile şebeke arasında her çeyrek periyotta gidip gelir ve ortalaması sıfırdır. Zararı dolaylıdır: bu alışverişi taşıyan akım hattın direncinde gerçek ısı üretir ve transformatörün kapasitesini doldurur. Sayfada cos φ 0.80'den 0.95'e çıkınca P aynı kalır, hat akımı 23.09 A'den 19.44 A'e iner."
    },
    {
      "myth": "Güç V²/R ise gerilimi yükseltmek hattaki kaybı artırır.",
      "truth": "V²/R'deki V, direncin iki ucu arasındaki gerilimdir; hattın toprağa ya da öbür faza göre gerilimi değildir. 154 kV'luk hatta bir iletken boyunca düşen gerilim yalnız I·R = 394.6 A × 5.640 Ω ≈ 2.23 kV'tur ve 3·(2.23 kV)²/5.640 Ω yine 2.635 MW verir. Hat gerilimi yükselince akım, akımla birlikte bu düşüm küçülür."
    },
    {
      "myth": "Transformatör en verimli hâline tam yükte ulaşır.",
      "truth": "Verim, bakır kaybı çekirdek kaybına eşitlenince tepe yapar. Sayfadaki transformatörde bu 56.54 % yükte olur (97.837 %); tam yükte verim 97.47 %'ye iner, çünkü bakır kaybı 750.0 W'a çıkmıştır. Boşta ise çıkış sıfırdır ama 250.0 W çekirdek kaybı ödenmeye devam eder."
    },
    {
      "myth": "Kompanzasyon bataryası ne kadar büyükse o kadar iyidir.",
      "truth": "Batarya yükün reaktif gücünü aşarsa tesis bu kez şebekeye reaktif güç verir ve hat akımı yeniden büyür. Sayfada 9.600 kvar'lık yüke 20.0 kvar bağlanınca cos φ 0.776 ileri olur, akım 23.80 A'e çıkar: hiç batarya yokken akan 23.09 A'den fazla."
    }
  ],
  "glossary": [
    {
      "term": "Fazör",
      "definition": "Sinüsle değişen bir gerilimi ya da akımı, uzunluğu etkin değeri ve açısı fazı olan tek bir karmaşık sayıyla gösteren temsil."
    },
    {
      "term": "Hat ve faz gerilimi",
      "definition": "Hat gerilimi iki faz iletkeni arasında, faz gerilimi bir faz ile nötr arasında ölçülür; dengeli sistemde V<sub>L</sub> = √3·V<sub>f</sub>."
    },
    {
      "term": "Aktif güç (P)",
      "definition": "Anlık gücün bir periyottaki ortalaması; ısıya, ışığa ya da mekanik işe dönüşen güçtür, birimi watt."
    },
    {
      "term": "Reaktif güç (Q)",
      "definition": "Manyetik ya da elektrik alanda depolanıp her çeyrek periyotta geri verilen enerjinin alışveriş hızının ölçüsü; birimi var."
    },
    {
      "term": "Güç katsayısı (cos φ)",
      "definition": "Aktif gücün görünür güce oranı P/S; sinüs biçimli dengeli sistemde gerilim ile akım arasındaki faz açısının kosinüsüdür."
    },
    {
      "term": "Kompanzasyon",
      "definition": "Endüktif yükün reaktif gücünü yükün yanına bağlanan kondansatörlerle yerinde karşılayıp hat akımını azaltma işlemi."
    },
    {
      "term": "Gerilim regülasyonu",
      "definition": "Sekonder geriliminin boştaki değeri ile yükteki değeri arasındaki farkın yükteki gerilime oranı; kapasitif yükte negatif olabilir."
    },
    {
      "term": "Kaçak reaktans",
      "definition": "Sargılardan yalnız birini halkalayan manyetik akının eşdeğer devredeki karşılığı olan seri reaktans."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her hesap, <strong>Devre Analizi</strong> dersinin ‘sinüzoidal sürekli hâl’ bölümünün uygulamasıdır: diferansiyel denklem yerine karmaşık empedans, türev yerine j·ω çarpanı, güç için S = V·I*. Üç fazlı sistemlerin çözümünde dengeli yük tek faza indirgenir; dengesiz yük için <strong>simetrili bileşenler</strong> yöntemi öğrenilir ve sayfadaki |ΣV·I| terimi orada negatif sıralı akım bileşeni olarak yeniden karşına çıkar. <strong>Elektrik Makineleri</strong> dersi transformatörün eşdeğer devresini Faraday yasasından kurar, paralel kolu iki sargının arasına alan tam T devresini, çekirdeğin doymasını ve histerezis eğrisini ekler. Sayfanın ‘taban empedans’ı (Z<sub>b</sub> = V²/S = 115.2 Ω) ise güç mühendislerinin birim (per-unit) sisteminin ilk adımıdır.",
      "<strong>Güç Sistemleri Analizi</strong>'nde iletim hattı yalnız direnç olmaktan çıkar: birim uzunluk başına endüktans ve sığa eklenir, uzun hat için dalga denklemi çözülür. O zaman taşınabilecek gücü direnç değil reaktans ve kararlılık sınırı belirler; reaktif gücün gerilimi nasıl taşıdığı, yük akışı denklemlerinin Newton–Raphson ile çözümü ve kısa devre hesapları aynı dersin konularıdır. Buradaki 1/V² yasası ve verim tepesi iki küçük optimizasyon problemidir; <strong>Kalkülüs</strong>'teki ‘türevi sıfıra eşitle’ adımının mühendislikte nasıl kullanıldığını ve varsayım değişince (sabit V₂) sonucun nasıl kaydığını gösterir. <strong>Elektromanyetik Alan Teorisi</strong> ise kaçak akının, korona boşalmasının ve deri etkisinin nereden geldiğini açıklar."
    ],
    "topics": [
      "Fazörler ve karmaşık güç",
      "Simetrili bileşenler",
      "Birim (per-unit) sistemi",
      "Transformatörün T eşdeğer devresi",
      "İletim hattı modelleri",
      "Reaktif güç ve gerilim denetimi",
      "Yük akışı"
    ]
  },
  "quiz": [
    {
      "question": "Faz başına tepe gücü 200 W. Dengeli üç dirençte toplam kaç watt?",
      "answer": 2,
      "options": [
        "200 W",
        "400 W",
        "300 W",
        "600 W"
      ],
      "explanation": "Tek fazın tepe gücünü 1,5 ile çarparsın."
    },
    {
      "question": "Hat akımı iki katına çıkarsa aynı telde ısı kaybı kaç kat olur?",
      "answer": 2,
      "options": [
        "2 kat",
        "1 kat",
        "4 kat",
        "8 kat"
      ],
      "explanation": "Akımın karesiyle değişen kayıp 2² = 4 katına çıkar."
    },
    {
      "question": "Dirençte gerilim eksi tepedeyken anlık güç nasıldır?",
      "answer": 1,
      "options": [
        "Sıfırdır",
        "Pozitif tepededir",
        "Negatif tepededir",
        "Tanımsızdır"
      ],
      "explanation": "Akım da eksi tepede olduğu için çarpım pozitif ve en büyüktür."
    }
  ],
  "next": [
    {
      "href": "alternatif-akim.html",
      "title": "Alternatif Akım: RLC Devresi, Fazörler ve Rezonans",
      "why": "Faz açısının nereden geldiğini tek fazlı RLC devresinde gör; buradaki cos φ'nin kaynağı oradaki empedanstır."
    },
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji: Rüzgâr, Güneş Hücresi ve Hidroelektrik",
      "why": "Elektriğin kaynağına bir bakış: rüzgârda Betz sınırı, güneş hücresinin I–V eğrisi ve hidroelektrikte P = ηρgQH fizik ve mühendislik olarak."
    },
    {
      "href": "manyetik-alan.html",
      "title": "Manyetik Alan Laboratuvarı: Akımdan Alana, Alandan Akıma",
      "why": "Transformatörün çekirdeğini ve sargılarını birbirine bağlayan manyetik alanın temelini kur."
    },
    {
      "href": "elektrik-devresi-simulasyonu.html",
      "title": "DC Devre Laboratuvarı: Ohm ve Kirchhoff Yasaları",
      "why": "I²R kaybının ve gerilim düşümünün doğru akımdaki en yalın hâline dön."
    }
  ],
  "sources": [
    {
      "title": "OpenStax University Physics 2 · 15.6 Transformers",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers",
      "note": "İdeal transformatör bağıntıları, çözümlü örnekler ve enerjinin neden yüksek gerilimle iletildiğinin I²R kaybı üzerinden açıklaması."
    },
    {
      "title": "MIT OCW · 6.061 Introduction to Electric Power Systems (J. L. Kirtley Jr., 2011)",
      "url": "https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/",
      "note": "Çok fazlı sistemler, karmaşık güç, transformatör ve iletim hattı modelleri için lisans düzeyinde ders notları."
    },
    {
      "title": "Wikipedia · International Electrotechnical Exhibition (1891)",
      "url": "https://en.wikipedia.org/wiki/International_Electrotechnical_Exhibition",
      "note": "Lauffen–Frankfurt iletimi: 175 km, 40 Hz, yüzde 75 ortalama verim, tel ve ziyaretçi sayıları. Bu madde ilk işletme gerilimini 8 kV verir; Dolivo-Dobrovolski maddesi 15 kV yazar."
    },
    {
      "title": "Wikipedia · War of the currents",
      "url": "https://en.wikipedia.org/wiki/War_of_the_currents",
      "note": "Great Barrington (1886), Brown'un gösterileri (1888), Kemmler (1890) ve 1892'deki General Electric birleşmesinin tarihleri."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Üç dalgalı güç nasıl düz bir çizgi verir?",
    "intro": "Aynı büyüklükte üç direnç var. Her birine uygulanan gerilim aynı biçimde salınıyor. Bir fazın gücü sıfıra inerken öteki ikisi ne kadar güç verirse toplam hiç değişmez?",
    "lens": "Halkanın hangi renkten ne kadar içerdiğine bak. Bir dilim küçülürken açılan yeri ötekiler dolduruyor mu? Ortadaki toplamı izle.",
    "takeaway": "Bir fazın anlık gücü ile bütün yükün toplamını ayır. Dengeli üç fazda salınımlar birbirini karşılayabilir. Hat kaybını incelerken ise her telden geçen akımı hesaba kat.",
    "practice": "Üç ayrı fazı aynı anda oku"
  },
  "moments": {
    "Üç faz": {
      "at": 250,
      "question": "İlk faz bir tam birim güç verirken kalan iki dilim toplam kaç birim sağlıyor?",
      "description": "Diğer iki fazın katkısı 0,25’er birim. Halka toplam 1,5 birimle dolu."
    },
    "İki faz": {
      "at": 250,
      "question": "Üçüncü faz ekranda olsaydı kalan açıklığın ne kadarını doldururdu?",
      "description": "İlk iki faz toplam 1,25 birim veriyor. 0,25 birimlik boşluk var."
    }
  }
};
