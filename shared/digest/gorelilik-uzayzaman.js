window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gorelilik-uzayzaman"] = {
  slug: "gorelilik-uzayzaman",
  predict: "Seçtiğin gözlemciye göre ışık ilk aynaya döndüğünde yatayda ne kadar ilerler?",
  transfer: {
    prompt: "Bir uzay gemisinde aynı yerde gerçekleşen iki olay arasında geminin saati üç dakika ölçüyor. Gemiyi ışık hızının yüzde 80’iyle giderken gören istasyonun saatlerine göre aradan ne kadar süre geçer?",
    answer: "Gemideki tek saat iki olayı da kendi yanında kaydettiği için üç dakika öz zamandır. Bu bağıl hızda zaman genişlemesi çarpanı 5/3’tür. İstasyondaki eşzamanlanmış saatler beş dakikalık bir aralık ölçer."
  },
  title: "Özel Görelilik: Uzay-Zamanın Geometrisi",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 40,
  tagline:
    "Işık hızı herkes için aynıysa saatler, cetveller ve “şimdi” gözlemciye göre değişir. Bir Minkowski diyagramında ışık saatini, eşzamanlılığı, ikizleri ve hiç değişmeyen uzay-zaman aralığını kendin ölç.",
  hook:
    "Dört ışık yılı uzaktaki bir yıldıza ışık hızının yüzde 80'iyle gidip dönen bir yolcu, eve vardığında ikizinden dört yaş gençtir: Dünya'da 10 yıl geçmiştir, onun saatinde yalnızca 6. Üstelik yolculuğun her ayağında ikisi de, kendi çerçevesine göre, ötekinin saatinin yavaş işlediğini ölçer. İkisi de haklıysa bu dört yıl nereden geldi?",
  bigIdea:
    "Işık hızı her gözlemci için aynı olduğundan süreler ve uzunluklar gözlemciye göre değişir; herkesin üzerinde anlaştığı ölçü iki olay arasındaki <strong>uzay-zaman aralığıdır</strong>, <em>s² = (cΔt)² − Δx²</em>, ve bir saatin okuduğu süre, kendi dünya çizgisinin bu geometrideki uzunluğudur.",
  story: [
    "Bern'deki İsviçre Patent Ofisi'nde “üçüncü sınıf teknik uzman” olarak çalışan 26 yaşındaki Albert Einstein, 1905 yazında <em>Annalen der Physik</em> dergisine “Zur Elektrodynamik bewegter Körper” (Hareketli Cisimlerin Elektrodinamiği Üzerine) başlıklı makalesini gönderdi. Dergi makaleyi 30 Haziran'da aldı, 26 Eylül'de yayımladı. Metin ışıkla değil, bir asimetriyle açılır: bir mıknatısı iletkenin yanında hareket ettirmek de iletkeni mıknatısın yanında hareket ettirmek de aynı akımı doğurur, ama dönemin kuramı bu iki durumu bambaşka anlatıyordu. Einstein iki ilke koydu: fizik yasaları bütün eylemsiz çerçevelerde aynıdır; ışık boşlukta, kaynağın hareketinden bağımsız olarak hep aynı c hızıyla yayılır. Zamanın, uzunluğun ve “aynı an” kavramının gözlemciye bağlı olduğunu bu iki cümleden türetti. Makale tek bir yayına kaynak göstermez; adı geçen bilim insanları yalnızca beştir: Newton, Maxwell, Hertz, Doppler ve Lorentz. Son satırlarda ise dostu ve iş arkadaşı Michele Besso'ya teşekkür edilir.",
    "Denklemlerin bir kısmı aslında hazırdı. 1887'de Albert Michelson ile Edward Morley, Dünya'nın ışığı taşıdığı düşünülen “esir”e göre hareketini ölçmeye çalışmış, beklenen etkiyi bulamamıştı. George FitzGerald (1889) ve Hendrik Lorentz (1892) bu sonucu, hareket eden cisimlerin hareket yönünde kısaldığını varsayarak açıkladı; Lorentz 1904'te bugün adını taşıyan dönüşümü yazdı, Henri Poincaré 1905'te ona bu adı verdi ve dönüşümlerin bir grup oluşturduğunu gösterdi. Ama ikisi de esirden vazgeçmedi. Hareketli çerçevenin “yerel zamanı” Lorentz için bir hesap aracıydı; Poincaré 1900'de bunun, ışık sinyalleriyle ayarlanmış hareketli saatlerin gösterdiği zaman olduğunu fark etti, ama “gerçek” zamanı yine esirinki saydı. Einstein'ın adımı bu ayrıcalıklı zamanı atmaktı: her eylemsiz çerçevenin kendi saatleriyle ölçtüğü zaman eşit derecede gerçektir ve uzak iki saatin eşzamanlı olup olmadığına ışık sinyalleriyle karar verilir. Sık anlatılan “Einstein göreliliği Michelson–Morley deneyini açıklamak için buldu” hikâyesi ise belgelerle pek örtüşmez: makale deneyi adıyla anmaz, yalnızca Dünya'nın “ışık ortamına” göre hareketini bulma girişimlerinin başarısız kaldığını söyler; Einstein'ın yıllar sonra bu konuda anlattıkları da birbirini tam tutmaz.",
    "Üç yıl sonra Einstein'ın Zürih Politeknik'teki eski matematik hocası Hermann Minkowski, 21 Eylül 1908'de Köln'de, Alman Doğa Bilimcileri ve Hekimleri Derneği'nin 80. toplantısında “Raum und Zeit” (Uzay ve Zaman) adlı konuşmasını yaptı. Açılışı bugün de alıntılanır: “Bundan böyle tek başına uzay ve tek başına zaman birer gölgeye dönüşüp silinmeye mahkûmdur; yalnızca ikisinin bir tür birliği bağımsız bir gerçeklik olarak kalacaktır.” Minkowski olayları noktalar, cisimlerin geçmişini <strong>dünya çizgileri</strong> olarak çizdi (terim de onundur) ve hareketli çerçevenin zaman birimini c²t² − x² = 1 hiperbolüyle işaretledi; sayfadaki kalibrasyon hiperbolleri bu çizimden gelir. Einstein bu dört boyutlu dili önce “gereksiz bilgiçlik” (<em>überflüssige Gelehrsamkeit</em>) diye karşıladı. Birkaç yıl sonra kütle çekimini uzay-zamanın eğriliği olarak anlatan genel göreliliği tam da bu dilin üzerine kurdu ve 1916'da, Minkowski'nin fikirleri olmasa kuramın “kundakta kalabileceğini” yazdı. Minkowski bunların hiçbirini göremedi: Ocak 1909'da, 44 yaşında, apandisit nedeniyle öldü.",
    "Kuramın en ünlü öngörüsü bir hikâyeyle yayıldı: 1911'de Paul Langevin, ışık hızının yüzde 99.995'iyle (γ = 100) giden bir mermideki yolcunun kendi saatine göre bir yıl gidip bir yıl döndüğünü, eve vardığında ise Dünya'da iki yüzyıl geçtiğini anlattı; bugün “ikizler paradoksu” denen tartışma bu hikâyeyle alevlendi. 1938'de Ives ile Stilwell, hızlı hidrojen iyonlarının yaydığı ışığın frekansında zaman genişlemesinin izini buldu; en çarpıcı kanıtlar ise kozmik ışınlardan geldi. Rossi ile Hall 1941'de, Colorado'da farklı yüksekliklerde sayılan müonlardan hızlı olanların daha uzun yaşadığını gösterdi. Frisch ile Smith'in 1963'te yayımladığı deneyde New Hampshire'daki Washington Dağı'nın 1917 m yükseklikteki zirvesinde saatte yaklaşık 563, deniz düzeyindeki Cambridge'de yaklaşık 410 müon sayıldı; zaman genişlemesi olmasaydı aşağıya saatte yalnızca 27 kadarı ulaşırdı. Ekim 1971'de Joseph Hafele ile Richard Keating dört sezyum atom saatini tarifeli uçaklarla önce doğuya, sonra batıya dünyanın çevresinde dolaştırdı. ABD Deniz Gözlemevi'nin saatlerine göre doğuya giden saatler 59 ± 10 ns geri kaldı, batıya gidenler 273 ± 7 ns ileri geçti; kuramın öngörüsü −40 ± 23 ve +275 ± 21 ns'ydi. Yön farkı Dünya'nın dönüşünden gelir: Dünya'yla dönmeyen bir çerçevede doğuya uçan uçak yerdeki saatten hızlı, batıya uçan yavaş gider. Kütle çekiminin de payı vardır: yüksekteki saat biraz hızlı işler.",
  ],
  core: [
    {
      heading: "İki ilke, bir sabit",
      body:
        "Galileo'dan beri bilinir: düzgün giden bir geminin penceresiz kamarasında, geminin durup durmadığını hiçbir mekanik deneyle anlayamazsın. Einstein bu <strong>görelilik ilkesini</strong> elektrik, manyetizma ve ışık dahil bütün fiziğe genişletti. İkinci ilke Maxwell denklemlerinden gelir: denklemler ışığın hızını boşluğun iki sabitinden hesaplar ve kaynağın hızından hiç söz etmez. İkisini birlikte kabul edince sağduyunun bir parçası gitmek zorundadır: sana 0.6c ile yaklaşan bir gemiden gönderilen ışık da sana 1.6c ile değil, c ile ulaşır. Hız, yolun süreye oranıdır; bu oran herkes için aynı kalıyorsa süre ve uzunluk gözlemciye göre değişmelidir. Sayfada birimler c = 1 olacak biçimde seçildi: uzunluk ışık yılı, zaman yıl. Bu yüzden ışık diyagramda daima 45° eğimli doğrular üzerinde gider.",
      formula: "c = 1/√(μ₀ε₀) = 299 792 458 m/s",
      formulaNote: "1983'ten beri metre bu sayıyla tanımlanır: c artık ölçülen değil, tam değeri tanımla belirlenmiş bir sabittir.",
    },
    {
      heading: "Işık saati: zaman genişlemesinin Pisagor'u",
      body:
        "En sade saat, iki ayna arasında gidip gelen bir ışık atımıdır; sayfadaki aynalar 0.5 ı.y. aralıklıdır ve bir gidiş-dönüş T₀ = 1 yıl sürer. Saat v hızıyla giderken duran gözlemci, ışığın aynalar arasında çapraz bir yol izlediğini görür. Işığın hızı yine c olduğu için daha uzun yol daha uzun süre demektir. Yarım tıkta ışığın aldığı eğik yol cT/2, saatin kaydığı yol vT/2, aynalar arası h ise dik kenardır: (cT/2)² = h² + (vT/2)² bağıntısı doğrudan T = γT₀ verir. Bu türetme harekete dik uzunlukların değişmediğini varsayar; bunu simetri güvenceye alır, çünkü yan yana geçen iki eş çubuktan hangisinin kısaldığı sorusu bir çelişki doğururdu. Sayfa γ'yı benzetime yazmaz: hareketli fotonun dikey hızını √(1 − β²)c alır ve periyot kendiliğinden γT₀ çıkar.",
      formula: "Δt = γ·Δτ,   γ = 1/√(1 − v²/c²)",
      formulaNote: "Δτ hareketli saatin kendi okuduğu süredir (özzaman). 0.6c'de γ = 1.25: hareketli saatin 4 tıkı, duran saatin 5 tıkına denk gelir.",
    },
    {
      heading: "Eşzamanlılık göreli: eğilen eksenler",
      body:
        "Einstein'ın tren deneyinde iki şimşek, S'de aynı anda ve duran gözlemciden eşit uzaklıkta çakar; ışıkları ona birlikte ulaşır. Trenin ortasındaki S′ gözlemcisi de kendi çerçevesinde iki çakma noktasına eşit uzaklıktadır, ama gittiği yöndeki şimşeğin ışığını önce görür. Işık onun için de c ile gittiğine göre tek tutarlı sonuç şudur: S′'ye göre öndeki şimşek önce çakmıştır. Diyagramda bu, S′'nün “aynı an” doğrularının yatay değil, eğimi β olan ct = βx + sabit doğruları olması demektir; ct′ ekseni de x = βct doğrusudur. İki eksen ışık konisine doğru makas gibi kapanır. <strong>Uzunluk kısalması</strong> buradan doğar: bir çubuğun boyunu ölçmek iki ucunu aynı anda işaretlemektir ve iki çerçeve “aynı an” konusunda anlaşmaz. Sayfanın Uzunluk kısalması senaryosunda 4 ı.y.'lik çubuk 0.6c'de S'de 3.20 ı.y. ölçülür; S'nin aynı anda yaptığı iki işaretten öndeki, çubuğun kendi çerçevesinde 2.40 yıl önce yapılmıştır.",
      formula: "cΔt′ = −γβ·Δx  (Δt = 0 iken),   L = L₀/γ",
      formulaNote: "S'de eşzamanlı ve Δx uzaklıktaki iki olay S′'de eşzamanlı değildir; 0.6c'de ve Δx = 6 ı.y.'de aradaki fark 4.5 yıldır.",
    },
    {
      heading: "Lorentz dönüşümü ve değişmez aralık",
      body:
        "İki ilkeyle uyumlu doğrusal koordinat dönüşümü Lorentz dönüşümüdür. Koordinatları karıştırır ama bir niceliği korur: iki olay arasındaki <strong>aralık</strong>, s² = (cΔt)² − Δx². Kanıtı tek satırdır: dönüşümü yerine koyunca (cΔt′)² − Δx′² = γ²(1 − β²)[(cΔt)² − Δx²] çıkar ve γ²(1 − β²) = 1'dir. s²'nin işareti olayların ilişkisini söyler. s² &gt; 0 ise çift <strong>zamansıdır</strong>: iki olayın aynı yerde olduğu bir çerçeve vardır, √s²/c orada geçen özzamandır ve sıra hiçbir çerçevede dönmez. s² &lt; 0 ise çift <strong>uzaysıdır</strong>: eşzamanlı oldukları bir çerçeve vardır ve hangisinin önce olduğu çerçeveye bağlıdır; bu yüzden aralarında hiçbir sinyal, hiçbir neden-sonuç bağı olamaz. s² = 0 ise <strong>ışıksıdır</strong>: onları bir ışık sinyali bağlar. Diyagramdaki mor hiperboller s²'nin sabit olduğu eğrilerdir, bu geometrinin “çemberleri”; S′'nün birim işaretleri tam onların eksenleri kestiği yerdedir.",
      formula: "ct′ = γ(ct − βx),   x′ = γ(x − βct)",
      formulaNote: "β = tanh φ yazılırsa γ = cosh φ ve γβ = sinh φ olur: dönüşüm, açısı hızlılık φ olan bir hiperbolik dönmedir; cosh²φ − sinh²φ = 1 olduğu için aralığı korur.",
    },
    {
      heading: "Özzaman ve ikizler: en uzun yol düz olandır",
      body:
        "Bir saatin okuduğu süre, dünya çizgisi boyunca biriken aralıktır: her küçük adımda dτ = dt·√(1 − v²/c²). Tıpkı iki şehir arasındaki yolun uzunluğu gibi bu toplam da izlenen yola bağlıdır, ama bir farkla: Minkowski geometrisinde iki olay arasındaki en <em>uzun</em> özzaman düz, yani eylemsiz dünya çizgisindedir; kırık her yol daha kısadır. İkizler paradoksunun çözümü budur. Dünya'daki ikiz düz çizgide kalır, yolcunun çizgisi yıldızda kırılır. Simetri bozuktur, çünkü çerçeve değiştiren yalnızca yolcudur. Hesap onun gözünden de tutar: her ayakta Dünya saatinin 1/γ hızla işlediğini ölçer, ama dönüş anında “Dünya'da şimdi” dediği an, eşzamanlılık doğrusu değiştiği için 2βD/c kadar ileri sıçrar. İvmenin kendisi asıl neden değildir: yolcunun yerine yıldızda karşılaşıp saat okumasını birbirine aktaran iki ayrı gezgin konsa da sonuç aynı çıkar. Genel göreliliğe gerek yoktur.",
      formula: "τ = ∫ √(1 − v²/c²) dt  ≤  t",
      formulaNote: "Eşitlik yalnızca o çerçevede hep durgun kalan saatte geçerlidir. 0.8c ile 4 ı.y. uzaktaki yıldıza gidip dönüşte t = 10 yıl, τ = 6 yıl, sıçrama 2βD/c = 6.4 yıl.",
    },
  ],
  lab: {
    intro:
      "Sayfa 1+1 boyutlu bir Minkowski diyagramıdır: dikey eksen ct, yatay eksen x, ikisi de ışık yılı (ı.y.) cinsinden; c = 1 seçildiği için ışık 45° doğrular üzerinde gider. Diyagramın altındaki <strong>şerit</strong> aynı anı gerçek uzayda, S'nin gözünden gösterir: aynalar ve fotonlar, tren ve şimşekler, çubuk ya da gemi. <strong>Senaryo</strong> menüsü beş deney sunar: Işık saati, Eşzamanlılık, Uzunluk kısalması, İkizler paradoksu ve Serbest. <strong>S′ çerçevesinin hızı β = v/c</strong> kaydırıcısı −0.95 ile 0.95 arasında çalışır; <strong>β değerini yaz</strong> kutusu ve 0.6 c, 0.8 c, 0.866 c düğmeleri de hızı ayarlar, |β| ≥ 1 girişi ise reddedilir. <strong>Çubuğun özuzunluğu L₀</strong> kaydırıcısı hep açıktır; <strong>Şimşekler arası uzaklık Δx</strong> yalnızca Eşzamanlılık'ta, <strong>Yıldızın uzaklığı D</strong> yalnızca İkizler'de görünür. <strong>S zamanı t</strong> kaydırıcısı zamanı ileri geri sarar ve sürüklenince oynatmayı durdurur; <strong>Oynat</strong> ve <strong>Başa sar</strong> yeniden başlatır. Altta yedi okuma (β, hız v, γ, hızlılık φ, saat hızı 1/γ, L₀/γ ve Doppler k), benzetimin ölçtüğünü Lorentz dönüşümünün öngördüğüyle karşılaştıran <strong>Ölçüm ve teori</strong> tablosu ve <strong>Olaylar ve aralık</strong> tablosu vardır. İki olay seçince (tablodaki Seç kutularıyla ya da diyagramda olaya tıklayarak) tablonun altındaki kutu aralığı, türünü ve iki çerçevedeki sırayı yazar. <strong>Lorentz ve Doppler çarpanları</strong> grafiği γ, k ve 1/k'yi β'ya karşı çizer.",
    experiments: [
      {
        title: "Beş tıka karşı dört tık",
        predict:
          "Işık saati 0.6c ile gidiyor. Duran saat beşinci kez tıkladığında hareketli saat kaç kez tıklamıştır? Çapraz yoldaki ışığı düşün: periyot ne kadar uzar? Duran saatin aldığı tık sinyallerinin aralığı da aynı mı olur?",
        do: "Senaryo menüsünde Işık saati'ni seç ve <strong>0.6 c · γ = 1.25</strong> düğmesine bas. S zamanı t kaydırıcısını 5.00 yıla getir; sürüklemek oynatmayı durdurur, son ayarı ok tuşlarıyla yapabilirsin. Ölçüm ve teori tablosunu, olay tablosundaki D5 ve H4 satırlarını oku.",
        observe:
          "Duran saat 5.00 yıl, hareketli saat 4.00 yıl okur; tık sayısı 5 / 4, periyot oranı 1.250. H4 olayı S'de (ct, x) = (5.00, 3.00), S′'de (4.00, 0.00): hareketli saatin dördüncü tıkı, S'ye göre duran saatin beşinci tıkıyla aynı anda olur. D5'in S′ koordinatları ise (6.25, −3.75): S′'ye göre duran saatin beşinci tıkı 6.25 yılda gelir. Doppler k satırı 2.000 yazar: tıkların ışığı duran saate 2 yılda bir varır. Koşu sonunda (t = 8.00) tablo 8 / 6 tık ve 6.40 yıl gösterir.",
        explain:
          "Yarım tıkta ışık hareketli saatte 0.625 ı.y.'lik eğik bir yol alır: dikeyde 0.5, yatayda 0.375 ı.y., yani bir 3-4-5 üçgeni. Tık 1.25 yıla uzar ve 5 yıla 4 tık sığar. D5 satırı yavaşlamanın karşılıklı olduğunu gösterir: S′'nün saatleriyle duran saat 6.25 yılda 5 kez tıklar, yani S′'ye göre yavaş işleyen saat odur (6.25 / 5 = 1.25). Çelişki yoktur, çünkü iki çerçeve “aynı an” konusunda anlaşmaz. Doppler çarpanı buna, uzaklaşan saatin ışığının her tıkta biraz daha uzun yol almasını ekler: k = γ(1 + β) = 1.25 × 1.6 = 2. Zaman genişlemesi, bu gecikme hesaptan çıkarıldıktan sonra kalan kısımdır.",
      },
      {
        title: "Aynı an, kime göre?",
        predict:
          "İki şimşek S'de aynı anda ve 6 ı.y. arayla çakıyor. Trenin ortasındaki S′ gözlemcisi 0.6c ile B'ye doğru gidiyor. Onun çerçevesinde hangi şimşek önce çakar ve aradaki süre kaç yıldır? β'nın işaretini çevirirsen ne değişir?",
        do: "Senaryo menüsünden Eşzamanlılık'ı seç; β = 0.600 ve Şimşekler arası uzaklık Δx (S) = 6.00 ı.y. olsun. Ölçüm ve teori tablosunu oku, oynatmanın sonuna kadar şeridi izle. Sonra β değerini yaz kutusuna −0.6 yazıp Enter'a bas ve tabloyu yeniden oku.",
        observe:
          "S'de Δt = 0.00 yıl, ama S′'de Δt′ = −4.50 yıl: B, A'dan 4.5 yıl önce çakar. B'nin ışığı S′ gözlemcisine onun saatiyle 1.50 yılda, A'nınki 6.00 yılda ulaşır. Şerit, S gözlemcisinin iki ışığı t = 3.00 yılda birlikte gördüğünü, S′ gözlemcisinin ise B'yi t = 1.88, A'yı t = 7.50 yılda gördüğünü yazar. Bunlar S saatleridir ve S′ saatinin okuduğu 1.50 ile 6.00 yılın tam 1.25 katıdır. β = −0.6'da işaret döner: Δt′ = +4.50 yıl, bu kez A önce çakar.",
        explain:
          "S′'nün eşzamanlılık doğruları eğimi β olan ct = βx + sabit doğrularıdır; ct = 0 doğrusu onun için “aynı an” değildir. Lorentz dönüşümü Δt′ = −γβΔx/c = −1.25 × 0.6 × 6 = −4.5 yıl verir. S′ gözlemcisi kendi çerçevesinde iki çakma noktasına eşit uzaklıktadır (3.75 ı.y.); bu yüzden ışıkların 4.5 yıl arayla gelmesini yoldaki gecikmeye bağlayamaz: çakmaların kendisi 4.5 yıl arayla olmuştur.",
      },
      {
        title: "İkizler: 10 yıla karşı 6 yıl",
        predict:
          "Yolcu 4 ı.y. uzaktaki bir yıldıza 0.8c ile gidip aynı hızla dönüyor. Varışta Dünya'da kaç yıl, yolcunun saatinde kaç yıl geçmiş olur? Dönüş anında yolcunun “Dünya'da şimdi” dediği an kaç yıl ileri sıçrar?",
        do: "Senaryo menüsünden İkizler paradoksu'nu seç ve <strong>0.8 c · γ = 5/3</strong> düğmesine bas; Yıldızın uzaklığı D 4.00 ı.y. kalsın. Koşunun bitmesini bekle (en çok 10 saniye). Olay tablosunda D, E₁ ve E₂ satırlarına bak; istersen diyagramda D olayını sürükleyerek başka yolculuklar dene.",
        observe:
          "Şerit “Vardı: Dünya'da 10.00 yıl, yolcu için 6.00 yıl geçti” yazar; tablo da 10.00 ve 6.00 yıl gösterir. Dönüş olayı D'nin S′ koordinatları (3.00, 0.00): yolcunun saati dönüşte 3.00 yıldadır. Dönüşte Dünya saatinin sıçraması 6.40 yıl; E₁ = 1.80 ve E₂ = 8.20 yıl. Diyagramda kırmızı bölüm “sıçrama 6.40 yıl” etiketini taşır.",
        explain:
          "Her ayakta yolcu 3 yıl yaşar ve kendi çerçevesinde Dünya saatinin 1/γ = 0.6 hızla işlediğini ölçer: 3 × 0.6 = 1.8 yıl. İki ayak 3.6 yıl eder; eksik 6.4 yıl, dönüşte eşzamanlılık doğrusunun değişmesinden gelir: 2βD/c = 2 × 0.8 × 4 = 6.4 yıl. Toplam 1.8 + 6.4 + 1.8 = 10 yıl. Simetri bozuktur, çünkü çerçeve değiştiren yalnızca yolcudur.",
      },
      {
        title: "Aralık değişmez, sıra değişebilir",
        predict:
          "Serbest kipteki A (ct = 1, x = 1) ile B (ct = 2, x = 4) arasında S'de cΔt = 1, Δx = 3 ı.y. var. β'yı 0'dan 0.95'e çıkarırken cΔt′, Δx′ ve s² nasıl değişir? Hangi β'da iki olay eşzamanlı olur? A ile C (ct = 4, x = 2) için cevabın aynı mı?",
        do: "Senaryo menüsünden Serbest'i seç; A ve B seçili gelir. β değerini yaz kutusuna sırayla 0, 0.2, 0.6 ve 0.95 yazıp her seferinde aralık kutusunu oku; ya da kaydırıcıyı yavaşça sürükle. Sonra olay tablosunda B'nin Seç kutusunu kaldır, C'ninkini işaretle ve aynı β'ları dene.",
        observe:
          "s² her β'da −8.00 ı.y.² kalır: uzaysı. cΔt′ ise sırayla 1.00, 0.41, −1.00 ve −5.92 ı.y. olur; sıra β = 0.333 ile 0.334 arasında döner ve tablo sayısal kökü β* = 0.3333 bulur. β = 0.6'da kutu “S'de A önce, S′'de B önce” der. A → C zamansıdır: s² = 8.00, özzaman 2.83 yıl; iki olay β = 0.333'te aynı yerdedir ve S′'de hep A önce gelir.",
        explain:
          "Lorentz dönüşümü koordinatları karıştırır ama (cΔt)² − Δx²'yi korur, tıpkı dönmenin x² + y²'yi koruması gibi. Uzaysı çiftin sırası β* = cΔt/Δx = 1/3'ten sonra döner; bu yüzden aralarında hiçbir sinyal ya da neden-sonuç bağı olamaz. Zamansı çiftin sırası |β| &lt; 1 için hiç dönmez. B'yi yeniden işaretlersen en eski seçim düşer ve ışıksı C → B kalır: s² her çerçevede 0.00'dır.",
      },
    ],
  },
  wow: [
    {
      title: "GPS uydusunun saati bilerek yanlış kurulur",
      body:
        "GPS uyduları yaklaşık 20 200 km yükseklikte, saniyede 3.9 km hızla dolanır. Bu hız, özel göreliliğe göre uydudaki atom saatini yerdekine göre günde yaklaşık 7.2 µs geri bırakır; daha zayıf kütle çekimi ise genel göreliliğe göre günde yaklaşık 45.8 µs ileri iter. Net fark günde yaklaşık 38.6 µs'dir. Alıcı uyduya olan uzaklığı sinyalin yolda geçirdiği süreden hesaplar ve ışık 38.6 µs'de yaklaşık 11.6 km yol alır: düzeltilmeyen bir uydu saati, o uyduya ölçülen uzaklığı her gün bu kadar kaydırırdı. Bu yüzden uydu saatleri fırlatılmadan önce 10.23 MHz yerine 10.22999999543 MHz'e ayarlanır: yerden bakınca tam 10.23 MHz işlesinler diye.",
    },
    {
      title: "Çemberde dönen müonlar 29 kat uzun yaşadı",
      body:
        "CERN'deki 14 m çaplı müon depolama halkasında ışık hızının yüzde 99.94'üyle dönen müonların ortalama ömrü, 1977'de yayımlanan ölçümde 64.4 µs çıktı; durgun bir müon ortalama 2.2 µs yaşar. Lorentz çarpanı γ = 29.33 ile çarpılınca öngörü de 64.4 µs olur ve ölçüm ona binde bir düzeyinde uydu. Üstelik bu müonlar çember üzerinde durmadan yön değiştiriyordu: kendi çerçevelerinde hissettikleri ivme, yerçekimi ivmesinin yaklaşık 10¹⁸ katıydı. Saatleri yine yalnızca hızlarına göre yavaşladı; ivme zaman genişlemesine hiçbir şey eklemedi. Her turda aynı noktaya dönen bu müonlar, ikizler paradoksunun laboratuvarda gerçekten yaşanmış bir sürümüdür.",
    },
    {
      title: "Görelilik bir koşucunun hızında da ölçülür",
      body:
        "2010'da ABD Ulusal Standartlar ve Teknoloji Enstitüsü'nde (NIST) iki alüminyum iyon saati 75 metrelik bir optik fiberle karşılaştırıldı. Saatlerden birinin iyonu saniyede birkaç metre hızla ileri geri salındırılınca o saat öngörüldüğü kadar yavaşladı: göreli hız 10 m/s'nin, yani saatte 36 km'nin altındaydı ve saat hızındaki kesirli fark 10⁻¹⁶ mertebesindeydi. Aynı ekip saatlerden birini 33 cm yükseltince onun hızlandığını da ölçtü; bu genel göreliliğin etkisidir ve 79 yıllık bir ömre yayılınca yaklaşık 90 milyarda bir saniye eder. Merdivende iki basamak yukarıda duran biri, aşağıdakinden biraz daha hızlı yaşlanır.",
    },
  ],
  worked: {
    title: "Washington Dağı'ndan inen müonlar",
    prompt:
      "Bir dağın zirvesinde, deniz düzeyinden 1900 m yukarıda, saatte 563 müon sayılıyor. Hepsi 0.995c ile dik iniyor. Durgun bir müonun ortalama ömrü τ₀ = 2.2 µs; hayatta kalan kesir N/N₀ = e<sup>−Δτ/τ₀</sup>, burada Δτ müonun kendi saatinde geçen süre. Deniz düzeyinde saatte kaç müon beklenir: (a) zaman genişlemesi olmasaydı, (b) özel göreliliğe göre? Sonucu müonun çerçevesinden de doğrula. (Frisch–Smith deneyinden esinlenen, hızı sabit sayan sadeleştirilmiş bir problem.)",
    steps: [
      "Lorentz çarpanı: 1 − β² = 1 − 0.995² = 0.009975, γ = 1/√0.009975 ≈ 10.0. Müonun saati Dünya'daki saatlere göre on kat yavaş işler.",
      "Dünya çerçevesinde iniş süresi: Δt = h/v = 1900 m / (0.995 × 3.00 × 10⁸ m/s) ≈ 6.37 × 10⁻⁶ s = 6.37 µs. Zaman genişlemesi olmasaydı müon da bu kadar yaşlanırdı: 6.37 / 2.2 ≈ 2.9 ortalama ömür, kalan kesir e<sup>−2.9</sup> ≈ 0.055. Deniz düzeyine saatte yalnızca 563 × 0.055 ≈ 31 müon ulaşırdı.",
      "Görelilikte müonun saati özzamanı okur: Δτ = Δt/γ ≈ 6.37 µs / 10.0 ≈ 0.64 µs, yani yalnızca 0.29 ortalama ömür. Kalan kesir e<sup>−0.29</sup> ≈ 0.75; deniz düzeyinde saatte yaklaşık 563 × 0.75 ≈ 420 müon beklenir.",
      "Müonun çerçevesinden: orada müon durur, dağ ona doğru 0.995c ile koşar ve yüksekliği L = L₀/γ ≈ 1900 m / 10.0 ≈ 190 m'ye kısalır. Bu yolun süresi 190 m / (0.995 × 3.00 × 10⁸ m/s) ≈ 0.64 µs: aynı sonuç. Bir gözlemci zaman genişlemesi, öteki uzunluk kısalması görür; ikisi de aynı sayıyı bulur.",
      "Değişmez aralıkla üçüncü kez: zirveden geçiş ile deniz düzeyine varış olaylarının arasında Dünya çerçevesinde cΔt = h/β ≈ 1909.5 m ve Δx = 1900 m vardır. s² = (1909.5 m)² − (1900 m)² ≈ (190.7 m)², dolayısıyla müonun özzamanı Δτ = s/c ≈ 190.7 m / (3.00 × 10⁸ m/s) ≈ 0.64 µs.",
    ],
    result:
      "Zirvedeki 563 müon/saat sayımıyla kurulan model deniz düzeyinde klasik süre hesabıyla yaklaşık 31, zaman genişlemesiyle yaklaşık 420 müon/saat öngörür. Ölçülen yaklaşık 410 müon/saat ikinci hesaba yakındır. Modelin hızın değişmediğini varsayması ve sayımların belirsizliği, 420 ile 410 arasındaki farkı yorumlarken önem taşır.",
  },
  misconceptions: [
    {
      myth: "Hareketli saatler yalnızca yavaş görünür; ışığın bize ulaşması zaman aldığı için öyle sanırız.",
      truth:
        "Işığın yolda geçirdiği süre ayrı bir etkidir ve hesaptan çıkarılabilir. Sayfada 0.6c ile uzaklaşan saatin tıkları duran saate 2 yılda bir ulaşır (Doppler k = 2.000); her tıkta artan yol payı düşülünce geriye 1.25 yıllık periyot kalır: γ = 1.25. Yaklaşan bir saatin tıkları ise daha sık gelir (grafikte 1/k = 0.50), ama gecikme düzeltilince o da yavaş çıkar. Dünya'yı dolaşıp dönen atom saatlerinin yerdekilerden farklı zaman göstermesi ve müonların deniz düzeyine ulaşması bir görüntü değil; saatler yan yana getirilerek ya da parçacıklar sayılarak ölçülen sonuçlardır.",
    },
    {
      myth: "İkizler paradoksunu çözmek için genel görelilik ya da ivme gerekir.",
      truth:
        "Özel görelilik yeter: ikizler uzay-zamanda farklı uzunlukta yollar izler ve iki olay arasındaki en uzun özzaman düz dünya çizgisindedir. Sayfada dönüş anlıktır, ivmeli bir evre yoktur; sonuç yine 10 yıla karşı 6 yıldır ve 1.8 + 6.4 + 1.8 = 10 yıllık hesap yalnızca eylemsiz çerçevelerle yapılır. İvme yalnızca hangi ikizin çerçeve değiştirdiğini belli eder. Einstein 1918'de sonucu yolcunun ivmeli çerçevesinden de buldu: dönüşteki ivmeyi bir kütle çekim alanı gibi ele aldı, o alanda “yüksekte” kalan Dünya saati ileri atıldı. Bu anlatım doğrudur ama zorunlu değildir.",
    },
    {
      myth: "Uzunluk kısalması bir göz yanılmasıdır; cisim gerçekte kısalmaz.",
      truth:
        "Kısalma, iki ucun aynı anda işaretlenmesiyle yapılan bir ölçümün sonucudur: çerçeveye bağlıdır ama gerçektir. Çözümlü örnekteki müonun çerçevesinde dağın yüksekliği gerçekten yaklaşık 190 m'dir; müon yere bu yüzden yetişir. Görmek ise başka bir iştir: bir kamera, cismin farklı noktalarından farklı anlarda yola çıkmış ışığı aynı anda yakalar. Bu yüzden hızla geçen bir cisim fotoğrafta kısalmış değil, dönmüş gibi görünebilir (Terrell–Penrose dönmesi). Ölçmek ile görmek ayrı şeylerdir.",
    },
    {
      myth: "Işık hızını aşamayışımız yalnızca bir enerji sorunudur; yeterince güçlü bir roket bir gün aşar.",
      truth:
        "Sınır, nedenselliğin koruyucusudur. Işıktan hızlı bir sinyal uzaysı ayrılmış iki olayı bağlardı; bu olayların sırası ise bazı çerçevelerde tersine döner, yani bazı gözlemciler için sonuç nedenden önce gelirdi. Kütleli bir cismin enerjisi E = γmc² olduğundan hız c'ye yaklaştıkça gereken enerji sınırsız büyür. Sayfanın |β| ≥ 1 girişini reddetmesi de bundandır: γ = 1/√(1 − β²) orada tanımsızdır.",
    },
  ],
  glossary: [
    { term: "Olay", definition: "Belirli bir yerde ve belirli bir anda olan şey; diyagramda (ct, x) koordinatlı tek bir nokta." },
    { term: "Eylemsiz çerçeve", definition: "İçinde serbest cisimlerin düzgün doğrusal hareket ettiği, ivmesiz referans çerçevesi; fizik yasaları bütün eylemsiz çerçevelerde aynıdır." },
    { term: "Dünya çizgisi", definition: "Bir cismin uzay-zamandaki geçmişi, yani her anındaki olayların oluşturduğu eğri; durgun cisminki dikey, ışığınki 45° eğimlidir." },
    { term: "Özzaman (τ)", definition: "Bir saatin kendi dünya çizgisi boyunca ölçtüğü süre; bütün gözlemciler aynı değeri hesaplar." },
    { term: "Lorentz çarpanı (γ)", definition: "γ = 1/√(1 − v²/c²); 0.6c'de 1.25, 0.8c'de 5/3 ≈ 1.667 olur ve v, c'ye yaklaştıkça sınırsız büyür." },
    { term: "Uzay-zaman aralığı (s²)", definition: "İki olay için s² = (cΔt)² − Δx²; bütün eylemsiz çerçevelerde aynıdır ve işareti çiftin zamansı, ışıksı ya da uzaysı olduğunu söyler." },
    { term: "Işık konisi", definition: "Bir olaydan çıkan ve ona gelen ışık doğrularının sınırladığı bölge; yalnızca koninin içindeki ya da üzerindeki olaylar onunla neden-sonuç bağı kurabilir." },
    { term: "Hızlılık (φ)", definition: "φ = artanh(v/c); aynı doğrultudaki hızlar toplanmaz ama hızlılıklar toplanır. Doppler çarpanı da k = e<sup>φ</sup> olarak yazılır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede özel görelilik birkaç formüldür; üniversitede, çoğunlukla <strong>Modern Fizik</strong> dersinde, bu formüller tek bir geometrinin sonuçları olarak yeniden kurulur. Olaylar dört bileşenli <strong>dörtlü vektörlerdir</strong>, x<sup>μ</sup> = (ct, x, y, z); Lorentz dönüşümü bir matristir ve aralık Minkowski iç çarpımıdır: s² = η<sub>μν</sub>Δx<sup>μ</sup>Δx<sup>ν</sup>, η = diag(1, −1, −1, −1). Momentum ve enerji de tek bir dörtlü vektörde birleşir: p<sup>μ</sup> = (E/c, <strong>p</strong>) ve onun değişmez “boyu” E² − (pc)² = (mc²)². Durgun bir cisimde p = 0 iken bu bağıntı E = mc² olur; çekirdek tepkimelerinin enerjisi buradan hesaplanır. Hızların birleşmesi u ⊕ v = (u + v)/(1 + uv/c²) kuralına uyar: 0.6c ile giden bir gemiden ileri doğru 0.6c ile fırlatılan sonda Dünya'ya göre 1.2c ile değil, 1.2/1.36 ≈ 0.882c ile gider. Sayfanın okumaları zarif bir kısayolu ele verir: 0.6c'de hızlılık φ = 0.693 = ln 2 ve Doppler k = 2.000; 0.8c'de φ = 1.099 = ln 3 ve k = 3.000. Yani k = e<sup>φ</sup>: art arda iki hızlanmada hızlılıklar toplanır, Doppler çarpanları çarpılır.",
      "<strong>Elektromanyetik Teori</strong> dersinde görelilik doğduğu yere döner: Maxwell denklemleri Galileo dönüşümü altında biçim değiştirir, Lorentz dönüşümü altında değiştirmez. Bir çerçevede saf manyetik olan kuvvet başka bir çerçevede kısmen elektrik kuvvetidir; elektrik ve manyetik alan tek bir nesnenin, elektromanyetik alan tensörünün bileşenleridir. Einstein'ın 1905'te mıknatıs ve iletken örneğiyle başlamasının nedeni budur. <strong>Klasik Mekanik</strong> dersinde aynı yapı Lagrange diliyle kurulur: serbest bir parçacığın eylemi özzamanla orantılıdır, bu yüzden parçacık iki olay arasında özzamanı en büyük yapan yolu izler; ikizler sonucunun bir başka yüzü. <strong>Genel Görelilik</strong> son adımı atar: uzay-zaman düz değildir, kütle ve enerji onu eğer; serbest düşen cisimler bu eğri geometrinin en düz çizgilerini, jeodezikleri izler. GPS uydusunun saatini günde 45.8 µs ileri iten bu eğriliktir; 7.2 µs geri bırakan ise bu sayfanın konusu.",
    ],
    topics: [
      "Modern Fizik",
      "Klasik Mekanik",
      "Elektromanyetik Teori",
      "Genel Görelilik",
      "Dörtlü vektörler ve Minkowski metriği",
      "Dörtlü momentum ve E = mc²",
      "Maxwell denklemlerinin Lorentz değişmezliği",
      "Hız toplama ve hızlılık",
    ],
  },
  quiz: [
    {
      question: "Üç kademeli bir roketin ilk kademesi Dünya'ya göre 0.6c ile gidiyor; her yeni kademe bir öncekinden ileri doğru, ona göre 0.6c ile ayrılıyor. Son kademe Dünya'ya göre hangi hızla gider?",
      options: ["1.8c", "Tam olarak c", "Yaklaşık 0.88c", "Yaklaşık 0.97c"],
      answer: 3,
      explanation:
        "Hızlar toplanmaz, hızlılıklar toplanır. 0.6c'nin hızlılığı ln 2'dir; üç kademede 3 ln 2 = ln 8 olur. Doppler çarpanları da çarpılır: k = 2 × 2 × 2 = 8 ve k² = (1 + β)/(1 − β) bağıntısından β = (k² − 1)/(k² + 1) = 63/65 ≈ 0.969. Adım adım da aynı çıkar: iki kademe (0.6 + 0.6)/(1 + 0.36) ≈ 0.882c, üçüncüsü (0.882 + 0.6)/(1 + 0.882 × 0.6) ≈ 0.969c. 0.88c yalnızca iki kademenin sonucudur. Kaç kademe eklenirse eklensin k sonlu kalır, hız c'ye ulaşmaz.",
    },
    {
      question: "İkizler senaryosunda hız yine 0.8c ama yıldız 4 yerine 8 ı.y. uzakta olsaydı, dönüşte Dünya saatinin sıçraması kaç yıl olurdu?",
      options: ["6.4 yıl", "12.8 yıl", "3.2 yıl", "Sıçrama olmazdı; yalnızca yolculuk uzardı"],
      answer: 1,
      explanation:
        "Sıçrama 2βD/c'dir ve uzaklıkla doğrusal büyür: 2 × 0.8 × 8 = 12.8 yıl. Yolculuk da iki katına çıkar: Dünya'da 20, yolcu için 12 yıl. Yolcunun hesabı yine tutar: her ayakta 6 yıl yaşar ve Dünya saatinin 0.6 hızla işlediğini ölçer (2 × 3.6 = 7.2 yıl); 7.2 + 12.8 = 20 yıl. Yıldızın uzaklığı D kaydırıcısını 8.00 ı.y.'ye getirip doğrulayabilirsin.",
    },
    {
      question: "A olayı (ct = 0, x = 0), B olayı ise (ct = 2 ı.y., x = 5 ı.y.) noktasında. Hangisi doğrudur?",
      options: [
        "A, B'nin nedeni olabilir, çünkü her çerçevede B daha sonra olur",
        "Aralık zamansıdır: iki olayın aynı yerde olduğu bir çerçeve vardır",
        "Aralık uzaysıdır: bazı çerçevelerde B, A'dan önce olur ve aralarında neden-sonuç bağı olamaz",
        "Aralık ışıksıdır: iki olayı bir ışık sinyali bağlar",
      ],
      answer: 2,
      explanation:
        "s² = (cΔt)² − Δx² = 4 − 25 = −21 ı.y.², sıfırdan küçük: uzaysı. A'dan çıkan en hızlı sinyal olan ışık 2 yılda yalnızca 2 ı.y. yol alır; 5 ı.y. ötedeki B'ye yetişemez. Sıranın döndüğü hız β* = cΔt/Δx = 0.4'tür: +x yönünde 0.4c'den hızlı giden gözlemciler için B önce olur. Serbest kipte ct ve x kutularıyla (0, 0) ile (2, 5) olaylarını ekle (sayfa onlara D ve E adını verir), sonra β değerini yaz kutusuna 0.39 ve 0.41 yazıp aralık kutusundaki sırayı oku.",
    },
  ],
  next: [
    {
      href: "doppler-etkisi.html",
      title: "Doppler Etkisi",
      why: "Sesin Doppler kayması kaynağın mı gözlemcinin mi havaya göre hareket ettiğine bağlıdır; ışığınki yalnızca göreli hıza: k = √((1 + β)/(1 − β)). Orada Kaynak hızı ve Gözlemci hızı kaydırıcılarıyla seste bu farkı dalga cephelerinde gör.",
    },
    {
      href: "maxwell-denklemleri-ve-alanlar.html",
      title: "Maxwell Denklemleri ve Alanlar: Akı, Dolaşım ve Işık",
      why: "İkinci ilkenin kaynağı: denklemler ışık hızını c = 1/√(μ₀ε₀) olarak verir. Bu denklemleri her eylemsiz çerçevede aynı biçimde tutan dönüşüm Lorentz dönüşümüdür.",
    },
    {
      href: "lorentz-kuvveti.html",
      title: "Lorentz Kuvveti",
      why: "Bir çerçevede manyetik olan kuvvet başka bir çerçevede elektriktir. Yüklü parçacığın yörünge yarıçapını r = mv/(|q|B) ile ölç; hızlandırıcılarda mv yerine göreli momentum γmv geçer.",
    },
    {
      href: "radyoaktif-bozunma.html",
      title: "Radyoaktif Bozunma",
      why: "Müon hesabındaki e<sup>−t/τ</sup> yasasının kökeni: her çekirdek ötekinden bağımsız ve aynı olasılıkla bozunur. Yarı ömür ile ortalama ömür arasındaki T½ = τ·ln 2 bağını orada gör.",
    },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 3, 5.5 The Lorentz Transformation",
      url: "https://openstax.org/books/university-physics-volume-3/pages/5-5-the-lorentz-transformation",
      note: "Galileo dönüşümünden Lorentz dönüşümüne türetme, uzay-zaman aralığı, dünya çizgisi, ışık konisi ve ikizlerin uzay-zaman diyagramı; bölümün öteki kısımları zaman genişlemesi, uzunluk kısalması ve ışıkta Doppler etkisini işler (İngilizce, açık ders kitabı).",
    },
    {
      title: "The Feynman Lectures on Physics · Cilt I, Bölüm 17: Space-Time",
      url: "https://www.feynmanlectures.caltech.edu/I_17.html",
      note: "Feynman aralığı sıradan uzaklığa benzeterek anlatır; bir olayın çevresini geçmiş, gelecek ve hiçbir sinyalin bağlayamadığı uzaysı bölge olarak ayırır ve dört ışık yılı ötedeki Alfa Centauri'de “şimdi” ne olduğunu kimsenin bilemeyeceğini tartışır (İngilizce, ücretsiz çevrimiçi).",
    },
    {
      title: "HyperPhysics · Muon Experiment",
      url: "http://hyperphysics.phy-astr.gsu.edu/hbase/Relativ/muon.html",
      note: "Müon deneyini Dünya'nın ve müonun çerçevesinden ayrı ayrı çözer; yüksekliği ve hızı değiştirip milyon müondan kaçının yere ulaştığını hesaplayabilirsin. Hesabı ortalama ömürle değil yarı ömürle yapar (T½ = τ·ln 2) (İngilizce).",
    },
    {
      title: "Wikipedia · Experimental testing of time dilation",
      url: "https://en.wikipedia.org/wiki/Experimental_testing_of_time_dilation",
      note: "Rossi–Hall ve Frisch–Smith müon ölçümleri, CERN depolama halkası (1977) ve ivmenin zaman genişlemesini etkilemediğini gösteren deneyler, kaynakçasıyla (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
