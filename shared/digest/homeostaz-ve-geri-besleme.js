window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["homeostaz-ve-geri-besleme"] = {
  "slug": "homeostaz-ve-geri-besleme",
  "predict": "Isı girişi kesildikten sonra en büyük sapmanın yarısından fazlası mı, daha azı mı kalacak? Okların boyunu hangi anda karşılaştırırsın?",
  "transfer": {
    "prompt": "Bir akvaryumun soğutucusu her birim sapma için 5 birim ek ısı uzaklaştırıyor. Doğal kayıp sapmaya eşit. Lamba açıkken 2 birim fark kalıyorsa lamba kapanınca ne değişir?",
    "answer": "Lamba 2 × (1 + 5) = 12 birimlik sürekli yük oluşturuyordu. Kapanınca bu yük kalkar. Başta soğutma sürer, sonra farkla birlikte azalır. Gecikmesiz modelde sıcaklık hedefe yaklaşır."
  },
  "title": "Homeostaz ve Geri Besleme: Dengeyi Tutan Döngüler",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Sıcaklığın hedefe ne kadar yaklaştığını ölç. Isı kaynağı açıkken kalan farktan düzeltme gücünü bul.",
  "hook": "Hedefe yaklaşan bir değer niçin hedefte durmaz? Bir odadaki ısıtıcıyı kapattın. Biraz sonra termometre eski değerine yaklaştı. Peki ısıtıcı açık kalsaydı aynı düzeltme sistemi sıcaklığı tam olarak eski değerine getirebilir miydi?",
  "bigIdea": "Homeostaz, değişen koşullarda iç ortamın belirli sınırlar içinde kalmasıdır. Negatif geri beslemede ölçülen sapma, kendisini azaltacak bir tepki doğurur. Sapma küçüldükçe oransal tepki de zayıflar.",
  "story": [
    "Fransız fizyolog Claude Bernard (1813–1878), 19. yüzyılın ortasında bir gözlemi ilkeye dönüştürdü: canlının bir <strong>iç ortamı</strong> (<em>milieu intérieur</em>) vardır ve beden, dış koşullar değişirken bu iç ortamı görece sabit tutar. Wikipedia'nın homeostaz maddesi düşüncenin ilk tarifini 1849'a tarihler; Bernard onu sonraki otuz yıl boyunca derslerinde ve kitaplarında geliştirdi ve <em>milieu intérieur</em> adı ondan kalmadır.",
    "Yetmiş yıl kadar sonra Amerikalı fizyolog Walter Bradford Cannon bu kararlılığa bir ad verdi: 1926'da <strong>homeostaz</strong> sözcüğünü önerdi ve fikri 1932'de yayımlanan <em>The Wisdom of the Body</em> kitabıyla geniş kitleye taşıdı. Cannon için homeostaz durgunluk değildi; sürekli çalışan, birbirine bağlı düzeltme süreçlerinin vardığı dinamik bir dengeydi.",
    "Mühendislik aynı soruya başka bir kapıdan girmişti. James Watt 1788'de buhar makinesinin hızını dönen ağırlıklı bir regülatörle denetlemeye başladı; makineler hızlandıkça bu düzenek aşırı düzeltmeye, buhar vanasını açıp kapayarak salınmaya eğilim gösterdi. James Clerk Maxwell 1868'de <em>On Governors</em> adlı makalesinde bu davranışı denklemlerle inceledi; makale geri beslemeli denetim kuramının klasiklerinden sayılır. 1948'de Norbert Wiener <em>Cybernetics</em> kitabında makineyi ve canlıyı aynı dille, geri besleme ve iletişim diliyle anlattı; homeostaz da bu ortak dilin örneklerinden biri oldu.",
    "Biyolojideki döngüleri ölçmek için de model gerekti. 1979'da Richard Bergman ve Claudio Cobelli (makalenin öteki yazarları Y. Z. Ider ve C. R. Bowden ile) sık örneklemeli damar içi glukoz yükleme testinin verisinden iki sayı çıkaran bir <strong>en küçük model</strong> (<em>minimal model</em>) kurdu: insülinden bağımsız temizlenmeyi anlatan <strong>glukoz etkinliği</strong> ve insülinin bu temizlenmeyi ne kadar hızlandırdığını anlatan <strong>insülin duyarlılığı</strong>. Bu sayfanın ikinci sekmesi o modelin sadeleştirilmiş bir öğretim uyarlamasıdır."
  ],
  "core": [
    {
      "heading": "Ölçüm tepkiye nasıl dönüşür?",
      "body": "Sıcak bir odaya girdiğini düşün. Derideki ve vücudun içindeki algılayıcılar sıcaklıkla ilgili bilgi taşır. Beyindeki hipotalamus bu bilgiyi kullanır. Terin buharlaşması ısı kaybını artırır. Yeni sıcaklık yeniden ölçülünce <strong>geri besleme döngüsü</strong> tamamlanır.",
      "formula": "τ z′ = −z + u + d,  u = −K·z(t − θ)",
      "formulaNote": "z ayar noktasından sapma, d dışarıdan gelen bozucu, K denetleyicinin kazancı, θ algılama gecikmesi, τ sürecin kendi zaman sabiti.",
      "advancedFormula": true,
      "more": "Döngünün dört parçası",
      "further": [
        "Her homeostatik döngüde aynı roller vardır. <strong>Ayar noktası</strong>, değerin çevresinde dalgalandığı hedeftir; <strong>algılayıcı</strong> (reseptör) değeri izler; <strong>denetim merkezi</strong> ölçüleni hedefle karşılaştırır; <strong>etkileyici</strong> sapmayı geri çeviren değişikliği yapar. Vücut ısısında algılayıcı sıcaklık duyarlı sinir uçları, denetim merkezi hipotalamus, etkileyiciler ter bezleri, deri damarları ve iskelet kaslarıdır. Döngü <em>negatif</em> ise etkileyici sapmanın tersine çalışır; <em>pozitif</em> ise sapmayı destekler. Sayfanın ilk sekmesindeki blok çizimi bu dört kutuyu soyut bir değişkenle gösterir.",
        "<strong>Isıtmasız bir vücut ne kadar ve ne hızda soğur?</strong>",
        "Sayfanın ısı modelinde m = 70 kg, c = 3470 J/(kg·K), ısı üretimi M = 80 W, deri yüzeyi A = 1,8 m², yüzey ısı aktarım katsayısı h = 9 W/(m²·K), etkileyiciler kapalıyken doku iletkenliği 40 W/K'dir. Ortam 22 °C'dir ve vücut 37 °C'den başlar. Edilgin dengeyi, Newton soğuma süresini ve 12. saatteki sıcaklığı bul.",
        "Isı iki seri dirençten geçer: doku (1/40 K/W) ve yüzey (1/(hA) = 1/16,2 K/W). Toplam iletkenlik G = 1/(0,02500 + 0,06173) = 11,53 W/K.",
        "Dengede üretilen ısı yitirilene eşittir: M = G(T − T<sub>a</sub>), yani T = 22 + 80/11,53 = 28,94 °C. Sayfanın Edilgin denge kartı da 28,94 °C gösterir.",
        "Isı sığası C = m c = 70 × 3470 = 242 900 J/K. Denklem C T′ = M − G(T − T<sub>a</sub>) üstel bir yaklaşımdır ve zaman sabiti τ = C/G = 242 900/11,53 ≈ 21 066 s = 5,852 sa olur.",
        "Başlangıç farkı 37 − 28,94 = 8,06 °C'dir. 12 saatte bu fark e<sup>−12/5,852</sup> ≈ 0,129 katına iner: 8,06 × 0,129 ≈ 1,04 °C. Sıcaklık ≈ 29,98 °C.",
        "Sayfada dene: Etkileyiciler kapalı düğmesine bas. Newton soğuma süresi 5,852 sa, 12. saatteki değer 29,98 °C olur. Üç etkileyici yeniden açılınca denge 36,66 °C'ye çıkar.",
        "Bu edilgin ısı modelinde uzun süreli denge 28,94 °C, 12. saatteki sıcaklık ise yaklaşık 29,98 °C’dir. Eğri hâlâ dengeye yaklaşmaktadır. Diğer büyüklükleri sabit tutup kütleyi artırdığında aynı sıcaklık değişimi için daha fazla enerji gerekir. Dengenin yeri korunur, ona varış yavaşlar. Etkin düzenleme yapan bir bedende ek ısı akışları bulunur."
      ]
    },
    {
      "heading": "Kalıcı farkın bir işi var",
      "body": "Düzeneğin her birim sapma için dört birim ek düzeltme ürettiğini varsay. Buna <strong>kazanç</strong> diyoruz. Sistemin kendiliğinden verdiği bir birimlik tepkiyle birlikte toplam beş birim eder. Sürekli beş birimlik yükü dengelemek için bir birim fark kalması gerekir.",
      "formula": "z<sub>ss</sub> = d/(1 + K),  t<sub>%2</sub> = τ ln 50/(1 + K)",
      "formulaNote": "İkinci formül sapmanın kalıcı değerin ±%2'si içine girdiği an; yalnız θ = 0 için geçerli kapalı biçimdir.",
      "advancedFormula": true,
      "more": "Oransal düzeltme hatayı böler, sıfırlamaz",
      "further": [
        "Denetleyici yalnız o anki sapmayla orantılı tepki veriyorsa (oransal, P denetimi), bir düzeltme üretmek için sapmanın sürmesi gerekir. Kalıcı durumda z′ = 0 koyunca 0 = −z − Kz + d, yani z = d/(1 + K) çıkar: kazanç 4 ise bozucunun beşte biri kalır, 9 ise onda biri. Gecikme yokken denklem τ z′ = −(1 + K) z + d olur; çözüm üstel yaklaşımdır ve kapalı döngü (1 + K) kat hızlanır. Bozucuyu tümüyle silmek, hatayı zaman içinde biriktiren bir integral terimi ister; bu sayfadaki modelde böyle bir terim yoktur."
      ]
    },
    {
      "heading": "Dünkü ölçüme göre davranırsan",
      "body": "Duşta suyun ısınmasını beklemeden musluğu bir kez daha sıcak tarafa çevirdin. İlk ayarın etkisi sonra gelince hedefi aşarsın. Geçmişteki büyük sapmaya verilen güçlü bir yanıt, bugün gerekenden fazla olabilir.",
      "formula": "ω<sub>c</sub>θ + arctan(ω<sub>c</sub>τ) = π,  K<sub>c</sub> = √(1 + ω<sub>c</sub>²τ²)",
      "formulaNote": "Pozitif döngüde büyüme hızı s, τs + 1 = K e<sup>−θs</sup> denkleminin pozitif köküdür; ikiye katlanma süresi ln 2/s.",
      "advancedFormula": true,
      "more": "Gecikme salınım doğurur; pozitif döngü kaçar",
      "further": [
        "Algılayıcı bir θ süre geç haber veriyorsa denetleyici geçmişe göre düzeltir. Kazanç küçükken bu yalnız yanıtı biraz değiştirir; büyüdükçe düzeltme fazla gelir, sapma öteki yana geçer ve döngü salınmaya başlar. Eşik, açık döngünün sinüs bir girdiye verdiği yanıtın tam yarım tur (π) geciktiği frekansta yanıtın büyüklüğünün 1 olduğu kazançtır. Varsayılan değerlerde (θ = 0,5 s, τ = 10 s) K<sub>c</sub> ≈ 32 çıkar; gecikmeyi iki katına çıkarmak eşiği yaklaşık yarıya indirir. Pozitif geri beslemede işaret döner: K > 1 olunca sapma kendini besler ve üstel büyür."
      ]
    },
    {
      "heading": "Aynı düzeye dönen iki eğri",
      "body": "İki ölçüm aynı düzeyde başlayıp bitse bile arada geçen sürede biri hedeften daha uzun süre uzak kalabilir. Glukoz modelinde eğriyle başlangıç düzeyi arasındaki alanı oku. Hem farkın büyüklüğü hem de sürdüğü zaman bu alana katkı verir.",
      "formula": "G′ = −(S<sub>G</sub> + X)G + S<sub>G</sub>G<sub>b</sub>,  X′ = −p₂X + p₂S<sub>I</sub>(I − I<sub>b</sub>)",
      "formulaNote": "Doğrusal kuramda alan = girdi/(S<sub>G</sub> + G<sub>b</sub>S<sub>I</sub>γ/n); X·G çarpımı büyük dozda modeli doğrusallıktan uzaklaştırır.",
      "advancedFormula": true,
      "more": "Glukoz ve insülin: Bergman'ın en küçük modeli",
      "further": [
        "Model glukozu (G), uzak bölmedeki insülin etkisini (X) ve plazma insülinini (I) izler. Glukoz kendiliğinden S<sub>G</sub> hızıyla tabana döner; X bu temizlenmeyi hızlandırır. X ise insülinin tabanın üstündeki kısmını bir gecikmeyle izler; uzun dönemdeki etkinlik S<sub>I</sub> ile ölçülür. Bergman'ın özgün insülin denklemi bir eşik ve zamanla çarpılan bir terim içerir; sayfa onun yerine doğrusal, sıfırın altına inmeyen bir salgı yazar ve bunu açıkça söyler. Taban çevresinde doğrusallaştırınca glukoz sapmasının toplam alanı, girdinin etkin temizlenme hızına bölümüdür. Bunlar öğretim değerleridir; hiçbir sayı tanı ölçütü ya da öneri değildir."
      ]
    },
    {
      "heading": "Dönüş yolu başka olabilir",
      "body": "Bir anahtarın açılma ve kapanma eşiklerini ayrı ayrı ölç. Aralarında bir aralık varsa aynı girdiyle iki farklı durum görebilirsin. Hangisinin görüleceğini anlamak için girişin daha önce nerede olduğunu bilmen gerekir.",
      "formula": "x′ = a + b·xⁿ/(1 + xⁿ) − x",
      "formulaNote": "Katlanmada hem x′ = 0 hem ∂x′/∂x = 0 olur; n = 1 iken S biçimi kaybolur ve tek denge kalır.",
      "advancedFormula": true,
      "more": "Pozitif geri besleme ve iki durumlu anahtar",
      "further": [
        "Bir değişken kendi üretimini artırıyorsa (öz-aktivasyon) üretim eğrisi S biçimli olur ve düz yıkım doğrusunu üç yerde kesebilir: iki kararlı durum ve aralarında kararsız bir ayırıcı. Bu iki eğri <strong>sıfır eğimli eğrilerdir</strong> (nullcline): kesiştikleri yerde x′ = 0'dır. Dış girdi a yavaşça artırılınca alt durum bir <strong>katlanma noktasında</strong> kaybolur ve sistem sıçrar; geri azaltınca başka, daha düşük bir a'da geri döner. Bu farka <strong>histerezis</strong> denir, sistemin geçmişini hatırlamasıdır. Alttaki katlanma a < 0'a kayarsa anahtar girdi sıfıra inse bile açık kalır: geri dönüşsüz olur. OpenStax doğumdaki oksitosin döngüsünü ve pıhtılaşmayı pozitif geri beslemenin örnekleri olarak verir; sayfadaki model onlara yalnız kavramsal olarak benzer."
      ]
    }
  ],
  "lab": {
    "intro": "Döngüde önce kalıcı farkı, sonra hedefe varırken izlenen yolu oku. Aynı dengeye giden iki süreç farklı hızlarda ilerleyebilir.",
    "experiments": [
      {
        "title": "Toplam tepkiyi ikiye katlarsan",
        "predict": "Yük 5 iken kazanç 4’ten 9’a çıkarsa kalıcı fark ve yerleşme süresi nasıl değişir?",
        "do": "İlk bölümde gecikmesiz durumu seç. Kazancı önce 4, sonra 9 yap. Sapmayı ve yerleşme süresini oku.",
        "observe": "Gecikmesiz durumda fark 1’den 0,5’e, yerleşme süresi 7,82 saniyeden 3,91 saniyeye iner.",
        "explain": "Toplam tepkiyi veren 1 + K, 5’ten 10’a çıkıyor. Gecikme eklediğinde bu basit süre bağıntısı geçerliliğini yitirir.",
        "id": "deney-kazanc-hatayi-boler-gecikme-kazanci-sinirlar"
      },
      {
        "title": "Tabana ilk dönüş yeterli mi?",
        "predict": "Eğri başlangıç çizgisine döndüğünde hemen yataylaşır mı?",
        "do": "Glukoz modelinin hazır eğrisinde başlangıç düzeyini işaretle. İlk kesişimden sonraki parçayı izle.",
        "observe": "Varsayılan eğri ilk dönüşten sonra da alçalıyor. 108. dakika civarında 83,1 değerine iniyor.",
        "explain": "Bir an için aynı değerden geçmekle o değerde kalmak farklıdır. Kararı vermek için eğimin de sıfıra yaklaşıp yaklaşmadığına bak.",
        "id": "deney-insulin-yolu-donusu-kisaltir-ama-dogrusal-degildir"
      },
      {
        "title": "Isı kaybının üç yolu",
        "predict": "Modelde titremeye diğer tepkiler de eklenince son sıcaklık hedefe ulaşır mı?",
        "do": "Isı dengesi bölümünün başlangıç tablosunda edilgin durumu, yalnız titremeyi ve üç etkinin birlikte çalışmasını karşılaştır.",
        "observe": "Tabloda yalnız titremeyle 36,45 °C, üç tepkiyle 36,66 °C okunuyor. Hedef 37 °C.",
        "explain": "Üretim ve kayıp birbirini dengelediğinde sıcaklık sabit kalır. Tepkilere hâlâ ihtiyaç duyulduğundan küçük bir fark sürer.",
        "id": "deney-uc-etkileyici-kalan-kucuk-bir-hata"
      },
      {
        "title": "Anahtarın iki eşiği",
        "predict": "Bir anahtar hangi değerde açılıyorsa aynı değerde mi kapanır?",
        "do": "Son bölümde yukarı ve aşağı tarama sonuçlarını oku. Girdi 0,3 iken iki eğriyi karşılaştır.",
        "observe": "İlk taramada yaklaşık 0,446’da açılıyor, geri dönerken 0,166’da kapanıyor.",
        "explain": "İki eşik arasında durum önceki yola bağlıdır. Bu bellek etkisine histerezis denir.",
        "id": "deney-histerezis-anahtarin-bellegi"
      }
    ]
  },
  "wow": [
    {
      "title": "Termostat yukarı alınınca ateş",
      "body": "OpenStax Biology'ye göre akyuvarlar bakterileri yok ederken kana pirojenler salınır; bunlar hipotalamusa ulaşır ve vücudun termostatını daha yüksek bir sıcaklığa ayarlar; ateş böyle oluşur. Ateşte döngü bozulmuş değildir, hedefi değişmiştir. Sayfadaki Ateş kavramı senaryosunda ayar noktası 1. saatte 38,5 °C'ye çıkınca titreme 350 W sınırına dayanır; iniş başlayınca da terleme açılır."
    },
    {
      "title": "Gecikme iki katına çıkınca eşik yarıya iner",
      "body": "Süreç zaman sabiti 10 s iken 0,5 s'lik algılama gecikmesi salınım eşiğini K<sub>c</sub> ≈ 32'ye koyar; gecikme 1 s olunca eşik 16,35'e düşer. τ ≫ θ olduğunda arctan(ω<sub>c</sub>τ) ≈ π/2, yani ω<sub>c</sub> ≈ π/(2θ) ve K<sub>c</sub> ≈ πτ/(2θ) olur: varsayılanda 31,4, tam değer 32,06. Eşik gecikmeyle ters orantılıdır. Uzun bir duyusal ya da hormonal gecikme, güçlü bir düzeltmeyi kendi başına salınıma çevirebilir."
    },
    {
      "title": "Gecikme yerleşmeyi kısaltabilir",
      "body": "Sezgi tersini söyler, ama sayfanın varsayılanında (K = 4, θ = 0,5 s, τ = 10 s) sapma ±%2 bandına 6,06 s'de girer; gecikmesiz kuram τ ln 50/(1 + K) ise 7,82 s verir. Neden: karakteristik denklem τs + 1 + K e<sup>−θs</sup> = 0'ın baskın kökü θ = 0'da −0,500 1/s iken θ = 0,5 s'de −0,655 1/s'ye kayar; gecikmeli terim e<sup>−θs</sup> bu kökte 1'den büyüktür, düzeltmeyi etkin olarak güçlendirir. θ = 1 s'de baskın kök karmaşık bir çifte dönüşür (−0,98 ± 0,60i 1/s): yerleşme 3,35 s'ye iner ama %0,6'lık bir aşım belirir. Gecikme bu yüzden önce hızlandırır, sonra salındırır."
    }
  ],
  "worked": {
    "title": "Bir birimlik fark neyi karşılar?",
    "prompt": "Sürekli yük 12 birim. Düzenek sapmanın üç katı kadar ek düzeltme sağlıyor. Kendiliğinden düzeltme sapmaya eşit. Dengede fark kaç birim kalır?",
    "steps": [
      "Farka bir ad ver. Bir birim fark, kendi başına bir birim tepki doğurur.",
      "Düzenek üç birim daha ekler. Bir birim farkın toplam karşılığı 1 + 3 = 4 birimdir.",
      "Yükü 4’e böl. Fark 3 birimse kendiliğinden tepki 3, ek tepki 9 olur."
    ],
    "result": "3 + 9 = 12 olduğu için düzey artık değişmez. Fark 3 birimde kalır."
  },
  "misconceptions": [
    {
      "myth": "Negatif geri besleme sapmayı tamamen ortadan kaldırır.",
      "truth": "Yalnız sapmayla orantılı tepki veren bir döngü hatayı (1 + K) kat küçültür ama sıfırlamaz; düzeltme üretmek için biraz sapma kalmalıdır. Sayfada K = 4'te bozucunun 0,2000'si kalır; 22 °C'de üç etkileyici birlikte çalışırken bile iç sıcaklık 37 yerine 36,66 °C'dir."
    },
    {
      "myth": "Kazanç ne kadar büyükse denetim o kadar iyidir.",
      "truth": "Gecikme yokken bu doğrudur, ama gerçek döngülerde algılama ve iletim zaman alır. 0,5 s gecikmede K = 30 hâlâ kararlıdır ama 97,4 % aşımla salınır; K = 36'da sapma büyür. Kazancın tavanını gecikme belirler."
    },
    {
      "myth": "Ateş, vücudun sıcaklık denetimini kaybetmesidir.",
      "truth": "OpenStax'a göre pirojenler hipotalamustaki ayar noktasını yükseltir; döngü yeni hedefi savunur. Bu yüzden ateş yükselirken titreme, düşerken terleme görülür. Sayfadaki ateş senaryosu bu kavramı gösterir; klinik bir anlatım değildir."
    },
    {
      "myth": "Pozitif geri besleme her zaman zararlı ya da bozuk bir durumdur.",
      "truth": "Pozitif geri besleme bir süreci kararlılıkla sonuna götürür: OpenStax doğum ve pıhtılaşmayı örnek verir, ikisi de bir son olayla kapanır. İki durumlu anahtarda aynı ilke, hücrelere bir karar verme ve onu hatırlama yolu sağlar."
    }
  ],
  "glossary": [
    {
      "term": "Homeostaz",
      "definition": "Canlının iç ortamını, dış koşullar değişirken düzeltme döngüleriyle görece sabit tutması; terimi 1926'da Walter Cannon önerdi."
    },
    {
      "term": "Ayar noktası",
      "definition": "Düzenlenen değerin çevresinde dalgalandığı hedef değer; ateşte olduğu gibi yeniden ayarlanabilir."
    },
    {
      "term": "Etkileyici",
      "definition": "Denetim merkezinin komutuyla sapmayı geri çeviren bileşen; ör. ter bezi, deri damarı, iskelet kası."
    },
    {
      "term": "Kalıcı hata",
      "definition": "Oransal denetimde bozucu sürdükçe kalan sapma; bozucunun 1/(1 + K) katıdır."
    },
    {
      "term": "Salınım eşiği K_c",
      "definition": "Gecikmeli döngünün kararlılığını yitirdiği kazanç; üstünde sapma büyüyerek salınır."
    },
    {
      "term": "İnsülin duyarlılığı S_I",
      "definition": "Bergman modelinde plazma insülinindeki bir μU/ml'lik kalıcı artışın glukoz temizlenme hızını ne kadar artırdığı (dk⁻¹ per μU/ml)."
    },
    {
      "term": "Glukoz etkinliği S_G",
      "definition": "Bergman modelinde glukozun insülinden bağımsız olarak tabana dönme hızı, dk⁻¹."
    },
    {
      "term": "Histerezis",
      "definition": "Bir sistemin açılma ve kapanma eşiklerinin farklı olması; çıktı, girdinin geçmişine bağlıdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede homeostaz bir şemadır: algılayıcı, merkez, etkileyici. Üniversitede <strong>Fizyoloji</strong> derslerinde bu şema ölçülen döngülere, <strong>Diferansiyel Denklemler</strong> ve <strong>Denetim Sistemleri</strong> derslerinde ise transfer fonksiyonlarına dönüşür. Kalıcı hata formülü d/(1 + K), son değer kuramının en basit uygulamasıdır; salınım eşiği, Nyquist ölçütünün gecikmeli bir süreçteki karşılığıdır. Hatayı sıfırlamak için integral, salınımı bastırmak için türev terimi eklenince mühendisliğin PID denetleyicisine varılır.",
      "<strong>Sistem Biyolojisi</strong> ve <strong>Matematiksel Biyoloji</strong> dersleri aynı aracı hücrenin içine taşır: öz-aktivasyonun iki durumluluğu, katlanma çatallanması, sıfır eğimli eğrilerle faz çizgisi çözümlemesi, iki genin birbirini baskıladığı anahtar ve gecikmeli negatif döngülerin kurduğu biyolojik saatler. Bergman tipi en küçük modeller ise <strong>Farmakokinetik</strong> ve bölmeli modellemede parametre kestiriminin klasik örneğidir: bir test eğrisinden birkaç anlamlı sayı çıkarmak."
    ],
    "topics": [
      "Denetim sistemleri ve PID",
      "Nyquist kararlılık ölçütü",
      "Gecikmeli diferansiyel denklemler",
      "Bölmeli modeller",
      "Çatallanma kuramı",
      "Sistem biyolojisi"
    ]
  },
  "quiz": [
    {
      "question": "Oransal modelde sürekli yük 8, kazanç 3. Kalıcı fark kaç birimdir?",
      "answer": 1,
      "options": [
        "3 birim",
        "2 birim",
        "8 birim",
        "Sıfır"
      ],
      "explanation": "Toplam tepki katsayısı 1 + 3 = 4 olduğundan 8/4 = 2 kalır."
    },
    {
      "question": "Sapma küçülürken oransal ek tepki nasıl değişir?",
      "answer": 2,
      "options": [
        "Büyür",
        "Sabit kalır",
        "Küçülür",
        "Önce ikiye katlanır"
      ],
      "explanation": "Kazanç sabitse sapmanın yarıya inmesi ek tepkiyi de yarıya indirir."
    },
    {
      "question": "Girdi 0,5’te anahtarı açıyor, 0,2’de kapatıyor. Şu anda 0,3. Hangi bilgi eksik?",
      "answer": 1,
      "options": [
        "Girdinin birimi",
        "Önceki durum",
        "Ekranın ölçeği",
        "Eşiklerin toplamı"
      ],
      "explanation": "0,3 iki eşik arasındadır. Anahtar önceki durumunu koruyabilir."
    }
  ],
  "next": [
    {
      "href": "gen-ifadesi-ve-molekuler-biyoloji.html",
      "title": "Gen İfadesi ve Moleküler Bilgi Akışı Laboratuvarı",
      "why": "Gen ağları sekmesinde birbirini baskılayan iki genle kurulan anahtarı ve üç genin saatini ölç; buradaki tek değişkenli anahtarın iki boyutlu eşi."
    },
    {
      "href": "mekatronik-muhendisligi.html",
      "title": "Mekatronik Mühendisliği Laboratuvarı",
      "why": "Aynı geri besleme ilkesi bir motorda: enkoder ve örneklemeyle çalışan ayrık PID konum denetimi ve onun kararlılık sınırı."
    },
    {
      "href": "sinir-hucresi-ve-aksiyon-potansiyeli.html",
      "title": "Sinir Hücresi ve Aksiyon Potansiyeli: Nernst, Hodgkin–Huxley, Eşik ve İletim",
      "why": "Dinlenim gerilimini, eşiği ve refrakter dönemi Hodgkin–Huxley denklemleriyle ölç: bir eşiği aşınca kendi kendini sürdüren bir olayın başka bir örneği."
    },
    {
      "href": "kontrol-kurami.html",
      "title": "Kontrol Kuramı: Transfer Fonksiyonu, Kök Yeri, Bode ve PID",
      "why": "Geri beslemenin mühendislik dili: basamak yanıtı, kök yeri, Bode ve Nyquist ile kararlılık payı, gecikmenin payı nasıl yediği ve PID ayarı."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Anatomy and Physiology 2e, 1.5 Homeostasis",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis",
      "note": "Ayar noktası, algılayıcı, denetim merkezi ve etkileyici tanımları; ısı ve glukoz döngüleri; doğum ve pıhtılaşmada pozitif geri besleme (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · Biology 2e, 33.3 Homeostasis",
      "url": "https://openstax.org/books/biology-2e/pages/33-3-homeostasis",
      "note": "Hipotalamusun sıcaklık ayar noktası, pirojenlerin termostatı yükseltmesi ve pozitif geri beslemenin tanımı (İngilizce)."
    },
    {
      "title": "Wikipedia · Homeostasis",
      "url": "https://en.wikipedia.org/wiki/Homeostasis",
      "note": "Claude Bernard'ın iç ortamın düzenlenmesini 1849'da tarif etmesi ve Walter Cannon'un 1926'da terimi önermesi; ayar noktasının enfeksiyonda yeniden ayarlanması (İngilizce)."
    },
    {
      "title": "R. N. Bergman · Origins and History of the Minimal Model of Glucose Regulation (Frontiers in Endocrinology, 2021)",
      "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7917251/",
      "note": "Modelin kurucusunun anlatımı: Bergman, Ider, Bowden ve Cobelli'nin 1979 makalesi, sık örneklemeli damar içi glukoz testi, S<sub>I</sub> = p₃/p₂ ve glukoz etkinliğinin tanımı (İngilizce, açık erişim)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Hedefe yaklaşan bir değer niçin hedefte durmaz?",
    "intro": "Bir odadaki ısıtıcıyı kapattın. Biraz sonra termometre eski değerine yaklaştı. Peki ısıtıcı açık kalsaydı aynı düzeltme sistemi sıcaklığı tam olarak eski değerine getirebilir miydi?",
    "lens": "Sarı çizgiyi sabit tut. Isı girişi kesildiğinde mercan renkli sütunla arasındaki boşluğa ve mavi okların boyuna bak.",
    "takeaway": "Bir dengeyi açıklarken dış etkinin sürüp sürmediğini sor. Sürekli bir yükü yalnız sapmayla orantılı bir tepkiyle karşılamak için bir miktar sapma kalır.",
    "practice": "Geçici etkiyi kalıcı yükle karşılaştır"
  },
  "moments": {
    "Güçlü düzeltme": {
      "at": 500,
      "question": "En büyük farkın yarısı kaldı mı? Mavi oklar niçin kısaldı?",
      "description": "Tepe değerinin yaklaşık %45’i kaldı. Sapmayla birlikte düzeltme azalıyor."
    },
    "Zayıf düzeltme": {
      "at": 500,
      "question": "Sarı çizgiye kalan mesafe en büyük farkın yarısından fazla mı?",
      "description": "Farkın yaklaşık %77’si duruyor. Aynı sürede daha az yol alındı."
    }
  }
};
