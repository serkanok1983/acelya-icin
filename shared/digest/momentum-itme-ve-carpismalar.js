window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["momentum-itme-ve-carpismalar"] = {
  "predict": "Temastan sonra iki vagonun hızları soldakinin ilk hızına göre nasıl değişir?",
  "transfer": {
    "prompt": "Durgun iki vagonun arasındaki sıkışmış yay açılınca 2 kg vagon sağa 3 m/s ile gitti. 3 kg vagon ne yapar? Enerji nereden geldi?",
    "answer": "Toplam momentum sıfır kalmalı. Büyük vagon sola 2 m/s ile gider. Bu kez 15 J hareket enerjisini yay sağlamıştır."
  },
  "slug": "momentum-itme-ve-carpismalar",
  "title": "Momentum ve İtme: Kuvvetin Zamandaki İzi",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki vagon çarpışıp durduğunda hareket enerjileri nereye gider? İki vagonu çarpışma noktasında tut.",
  "hook": "İki vagon çarpışıp durduğunda hareket enerjileri nereye gider? İki oyuncak vagon düz ray üzerinde birbirine doğru gidiyor. Burunlarındaki cırt cırtlar değdiğinde birbirlerine tutunuyorlar. İkisini de durdurmak için daha ağır vagonu hangi hızla göndermelisin?",
  "bigIdea": "Bir vagonun hareketini anlatan iki sayı farklı soruları yanıtlar. Momentum, hızın yönünü de taşır ve iki vagonun birlikte hangi yöne gideceğini söyler. Kinetik enerji, hareketin başka biçimlere dönüşebilecek payını ölçer.",
  "story": [
    "René Descartes 1644'te yayımlanan <em>Principia Philosophiae</em>'de evrendeki toplam <strong>hareket miktarının</strong> (<em>quantitas motus</em>) sabit kaldığını ileri sürdü ve bu miktarı cismin büyüklüğü ile süratinin çarpımı olarak tanımladı. Bugünkü momentumla aynı şey değildi: Descartes'ta kütle ağırlıktan ve hacimden ayrı bir kavram değildi, korunan da yönlü hız değil sürat sayılıyordu. Bu tanımla, bir duvardan aynı süratle seken top hiçbir şey kaybetmemiş olurdu; oysa momentumu tam tersine dönmüştür. Descartes'ın bu temele dayanan çarpışma kurallarının çoğu deneyle bağdaşmıyordu.",
    "Christiaan Huygens bu kuralların büyük ölçüde yanlış olduğunu erkenden gördü ve 1652–1656 arasında <em>De motu corporum ex percussione</em> adlı el yazmasında doğru çarpışma yasalarını kurdu; metin ancak ölümünden sonra, 1703'te basıldı. 1661'de sonuçlarını Londra'da William Brouncker ve Christopher Wren'e bizzat anlattı. 1668'de Royal Society çarpışma problemini ortaya koyduğunda John Wallis, Wren ve Huygens birbirine benzeyen doğru çözümler gönderdi: Wren ile Huygens kuramlarını tam esnek cisimlerle sınırladı, Wallis esnek olmayan cisimleri de ele aldı. Huygens sonuçlarını 1669'da <em>Journal des sçavans</em>'ta yayımladı. Sert cisimlerde her cismin büyüklüğü ile süratinin karesinin çarpımlarının toplamının değişmediğini, ters yöndeki hareket çıkarıldığında aynı yöndeki hareket miktarının da değişmediğini bulmuştu. Anahtar adımı, problemin düzgün hareket eden bir gözlemciye göre de aynı kaldığını görmesiydi; iki cismin ortak ağırlık merkezinin çarpışmadan önce ve sonra düz bir çizgide düzgün ilerlediğini de biliyordu. Bu, sayfadaki kütle merkezi çerçevesinin ta kendisidir.",
    "Isaac Newton 1687 tarihli <em>Principia</em>'nın ikinci tanımında hareket miktarını hız ile madde miktarının birlikte doğurduğu nicelik olarak tanımladı. Ağırlıktan ve hacimden ayrı bir madde miktarına, yani kütleye dayanan bu tanım bugünkü momentumdur. Newton aynı kitapta çarpışma kurallarını Wren, Wallis ve Huygens'e bağladı; Wren'in bunları Royal Society önünde sarkaçlarla sınadığını, Edme Mariotte'nin konuya bütün bir inceleme ayırdığını andı. Ayrılma hızının yaklaşma hızına oranını sabit sayan çarpışma bağıntısı bugün de çoğu zaman <strong>Newton'un esneklik (restitüsyon) yasası</strong> diye anılır. Gottfried Leibniz ise 1676–1689 yıllarında korunan asıl niceliğin Σmv² olduğunu savundu ve ona <em>vis viva</em>, 'canlı kuvvet' dedi; 1686'da <em>Acta Eruditorum</em>'daki kısa bir yazısında Descartes'ın hareket miktarına karşı çıktı. Willem 's Gravesande yumuşak kile düşürdüğü bilyelerin açtığı çukurun derinliğinin hızla değil hızın karesiyle orantılı olduğunu gördü; Émilie du Châtelet bu sonuca dayanarak vis viva'yı savundu ve 1740 tarihli <em>Institutions de physique</em> ile yaydı. Tartışmanın bugünkü cevabı ikisinin de haklı olduğudur: momentum yalıtılmış sistemde her zaman korunur, kinetik enerji ise yalnız esnek çarpışmada.",
    "Roket denklemi de birden fazla kez keşfedildi. İngiliz matematikçi William Moore onu 1810'da bir dergi makalesinde türetti ve 1813'te <em>A Treatise on the Motion of Rockets</em> kitabında yeniden yayımladı. Dokuz yaşında geçirdiği kızıl yüzünden işitmesini büyük ölçüde yitiren, kendi kendini yetiştiren ve 1892'den sonra Kaluga'da matematik öğretmenliği yapan Konstantin Tsiolkovsky denklemi bağımsız olarak buldu; yazdığı sayfaya 10 Mayıs 1897 tarihini düştü ve Mayıs 1903'te 'Uzayın tepki aygıtlarıyla keşfi' makalesinde yayımladı. Tsiolkovsky'nin asıl katkısı türetmeden çok soruydu: Bu denklemle bir roket uzay yolculuğunun gerektirdiği hızlara ulaşabilir mi? Robert Goddard 1912'de, Hermann Oberth 1920 dolaylarında aynı denkleme yeniden vardı."
  ],
  "core": [
    {
      "heading": "Pozitif yönü seç",
      "body": "Sağa artı dersen sola giden vagonun momentumu eksi olur. Ray boyunca dışarıdan kayda değer bir itme gelmiyorsa toplam momentum korunur. Yön işaretini her vagona aynı kuralla ver.",
      "formula": "J = ∫ F dt = Δp = m(v<sub>son</sub> − v<sub>0</sub>)",
      "formulaNote": "1 N·s = 1 kg·m/s. İtme kuvvetin zamandaki izidir; kuvvetin yoldaki izi ise iştir (∫F dx = ΔK).",
      "more": "Momentum bir vektördür, kuvvet onun değişim hızıdır",
      "further": [
        "<strong>Momentum</strong> p = m·v, hızla aynı yönü gösteren bir vektördür. Bir boyutta yönü işaret taşır: +x yönünde 3 m/s ile giden 2 kg'lık araba +6, aynı süratle geri giden −6 kg·m/s momentuma sahiptir. Newton'un ikinci yasasının genel biçimi F<sub>net</sub> = dp/dt'dir; kütle sabitse F = m·a'ya döner. İki yanı zamanla integre edince <strong>itme–momentum teoremi</strong> çıkar: kuvvet–zaman eğrisinin altındaki alan, momentum değişimine eşittir. Sayfanın ilk sekmesi bu iki niceliği birbirinden bağımsız hesaplar: alanı kuvvet örneklerinden yamuk kuralıyla, Δp'yi hareketin kendisinden."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İtme neyi ölçer?",
      "body": "Temas kuvveti kısa sürede yükselip iner. Kuvvetin zamana göre grafiğinde işaretli alan, momentumdaki değişimdir. Aynı değişim daha uzun sürede daha küçük ortalama kuvvetle gerçekleşebilir.",
      "formula": "F<sub>ort</sub> = m·v<sub>0</sub>/Δt,   yay: Δt = π√(m/k),   F<sub>tepe</sub> = v<sub>0</sub>√(km)",
      "formulaNote": "Yayı dört kat sertleştirmek temas süresini yarıya indirir, tepe kuvveti iki katına çıkarır; itme yine −2m·v₀ kalır.",
      "more": "Aynı alan, farklı yükseklik",
      "further": [
        "Bir cismi durdurmak için gereken itme bellidir: −m·v₀. Bu alanı kısa ve sivri bir eğriyle de verebilirsin, uzun ve alçak bir eğriyle de. <strong>Ortalama kuvvet</strong> |J|/Δt olduğundan süreyi on iki kat uzatmak ortalama kuvveti de, şekil aynı kaldıkça tepe kuvveti de on iki kat azaltır. Yarım sinüs atımında tepe kuvvet ortalamanın π/2 katıdır. Doğrusal bir yayla temasta ise süre hızdan bağımsızdır: araba bir yay–kütle salınımının tam yarısını yapar ve geri döner, bu yüzden itme −m·v₀ değil −2m·v₀'dır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Birlikte gitmek",
      "body": "Kenetlenen vagonların ortak hızı toplam momentumun toplam kütleye bölümüdür. Esnek çarpışmada ise vagonlar ayrılır ve toplam kinetik enerji korunur. Aradaki farkı hız oklarından ve enerji şeridinden oku.",
      "formula": "v<sub>1</sub> = V − e(m<sub>2</sub>/M)(u<sub>1</sub> − u<sub>2</sub>),  v<sub>2</sub> = V + e(m<sub>1</sub>/M)(u<sub>1</sub> − u<sub>2</sub>)<br>ΔK = (1 − e²)·½μ(u<sub>1</sub> − u<sub>2</sub>)²",
      "formulaNote": "Sayfada bu kayıp ayrıca temas kuvveti–sıkışma döngüsünün alanı olarak ölçülür. Tampon yüklenirken k, boşalırken k/e² sertliğindedir; boşalma dalı kalıcı ezik δ<sub>0</sub> = δ<sub>max</sub>(1 − e²)'de sıfıra iner. Geri verilen enerji ½(k/e²)(e²δ<sub>max</sub>)² = e²·½kδ<sub>max</sub>² olduğundan bağıl hız her çarpma hızında tam e katına iner.",
      "more": "Esneklik katsayısı ve kütle merkezi çerçevesi",
      "further": [
        "İki arabanın son hızları için momentum korunumu tek denklem verir; ikinci denklem çarpışmanın türünden gelir. <strong>Esneklik katsayısı</strong> e, ayrılma hızının yaklaşma hızına oranıdır: e = 1 tam esnek, e = 0 yapışmalı çarpışma. Her şey <strong>kütle merkezi çerçevesinde</strong> sadeleşir. Bu çerçevede V = P/M hızıyla birlikte koşarsın; iki araba zıt ve eşit büyüklükte momentumlarla gelir, aynı oranla, e kadar küçülmüş olarak geri döner. Kaybolabilecek tek kinetik enerji bu çerçevedeki ½μ·v<sub>bağıl</sub>²'dir; μ = m₁m₂/M <strong>indirgenmiş kütledir</strong>. V·M'lik momentum ve ona bağlı ½MV² enerjisi hiçbir iç kuvvetle harcanamaz.",
        "Sürtünmesiz bir rayda 2,0 kg'lık araba +3,0 m/s ile, 1,0 kg'lık araba −1,0 m/s ile birbirine doğru gidiyor. Esneklik katsayısı e = 0,50, tamponların yüklenme sertliği k = 5000 N/m. Son hızları, kaybolan kinetik enerjiyi, temas süresini ve en büyük sıkışmayı bul. (Sayfadaki 02 sekmesinin varsayılan 'Kafa kafaya' deneyidir.)",
        "Kütle merkezi hızı: P = 2,0·3,0 + 1,0·(−1,0) = +5,0 kg·m/s, M = 3,0 kg, V = P/M = +1,667 m/s. İndirgenmiş kütle μ = 2,0·1,0/3,0 = 0,667 kg, yaklaşma hızı u₁ − u₂ = 4,0 m/s.",
        "Son hızlar: v₁ = V − e(m₂/M)(u₁ − u₂) = 1,667 − 0,5·(1/3)·4,0 = +1,000 m/s; v₂ = V + e(m₁/M)(u₁ − u₂) = 1,667 + 0,5·(2/3)·4,0 = +3,000 m/s. Denetim: 2·1 + 1·3 = 5 kg·m/s; ayrılma hızı 2,0 m/s, yaklaşma hızının yarısı.",
        "Enerji: önce ½·2·9 + ½·1·1 = 9,5 J, sonra ½·2·1 + ½·1·9 = 5,5 J. Kayıp 4,0 J. Formülle: kütle merkezi çerçevesindeki enerji ½μ(u₁ − u₂)² = ½·0,667·16 = 5,333 J; bunun (1 − e²) = 0,75'i kaybolur: 4,000 J. ½MV² = 4,167 J'lük kısım hiç dokunulmadan kalır.",
        "Temas: sıkışma evresi bir çeyrek salınımdır, (π/2)√(μ/k) = 1,5708·√(0,667/5000) = 18,14 ms. Boşalma, sertlik k/e² = 4k olduğu için bunun e katı sürer: 9,07 ms. Toplam (π/2)√(μ/k)(1 + e) = 27,21 ms. En büyük sıkışma δ_max = (u₁ − u₂)√(μ/k) = 4,0·0,01155 = 46,2 mm; kalıcı ezik δ_max(1 − e²) = 34,6 mm.",
        "Çarpışmadan sonra arabalar aynı yönde 1 ve 3 m/s ile gider. Toplam momentum yine 2 × 1 + 1 × 3 = 5 kg·m/s’dir. Hareket enerjisi ise 9,5 J’den 5,5 J’ye iner. Kuvvet–sıkışma grafiğinde kapalı eğrinin alanı olan 4 J, bu iki enerji arasındaki farkı verir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yandan çarpışma",
      "body": "Bir masadaki disklerin momentumunu iki doğrultuda ayrı topla. Merkezleri birleştiren çizgi boyunca itme alan disklerin o çizgiye dik hızları değişmez.",
      "formula": "θ<sub>2</sub> = −arcsin(b/D),   m<sub>1</sub> = m<sub>2</sub>, e = 1 ⇒ θ<sub>1</sub> − θ<sub>2</sub> = 90°",
      "formulaNote": "b = 0 kafa kafaya çarpışmadır (gelen disk durur, açı tanımsız); b ≥ D ise diskler hiç değmez.",
      "more": "Düzlemde: itme merkezler doğrultusunda, eşit kütlede 90°",
      "further": [
        "Sürtünmesiz iki disk değdiğinde kuvvet yalnız merkezleri birleştiren doğru boyuncadır. Duran disk bu yüzden hep o doğrultuda fırlar; <strong>çarpma parametresi</strong> b (gelen diskin merkezinin duran diskin merkezinden yanal uzaklığı) ve iki yarıçapın toplamı D ile açısı bellidir. Kütleler eşit ve çarpışma esnekse momentum u = v₁ + v₂ vektör denklemini, enerji u² = v₁² + v₂² denklemini verir. Birincinin karesini alınca u² = v₁² + v₂² + 2v₁·v₂ çıkar; ikisi birlikte ancak v₁·v₂ = 0 ise tutar: diskler dik açıyla ayrılır. Kütleler farklıysa ya da e &lt; 1 ise bu sonuç bozulur. Her durumda kütle merkezi çarpışmanın içinden geçerken bile doğru bir çizgide sabit hızla ilerler."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yakıtı da say",
      "body": "Roketin geriye attığı gaz bir yönde momentum kazanır. Dış kuvvetleri ihmal ettiğinde roketin momentum değişimi bununla aynı büyüklükte ve ters yöndedir.",
      "formula": "Δv = u·ln(m<sub>0</sub>/m<sub>f</sub>) − g·t<sub>y</sub>",
      "formulaNote": "u egzozun rokete göre hızı, t<sub>y</sub> yanma süresi. Hızı iki katına çıkarmak için kütle oranının karesini almak gerekir.",
      "more": "Roket denklemi: logaritma neden acımasız?",
      "further": [
        "Roket hiçbir şeye dayanmaz: roket ile fırlattığı gaz bir sistemdir. Kütlesi m olan roket dm kadar gazı kendine göre u hızıyla geriye atınca kendi hızı m·dv = u·dm kadar artar (dm burada atılan kütle). Her paketin aynı kazancı daha hafif bir rokete verdiğini toplayınca integral bir logaritmaya döner. Düzgün kütleçekimi altında dikey yanmada her saniye g kadar hız kaybedilir, yani yakıtı yavaş yakmak pahalıdır. <strong>Kademelemenin</strong> kazancı başka yerden gelir: boşalan tank atılınca sonraki kademe o ölü kütleyi artık hızlandırmaz, iki kademenin kütle oranlarının çarpımı tek kademenin oranından büyük olur."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İtme deneyinde süreyi değiştirirken momentum değişimini izle. Ardından vagonlarla disklerde yalnız tek bir cismi ve bütün sistemi ayrı ayrı değerlendir. Son deneyde geriye çıkan gazı da sisteme kat.",
    "experiments": [
      {
        "title": "Aynı duruş, farklı kuvvet",
        "predict": "Durma süresini uzatırsan itme de azalır mı?",
        "do": "01 sekmesinde Hazır deney menüsünden 'Öğretim değeri: baş sert yüzeye, 5 kg, 13,9 m/s, 5 ms' seçeneğini seç ve Çarpıştır'a bas. Sonra 'baş hava yastığına, … 60 ms' seçeneğine geç ve yeniden Çarpıştır. İsteğe bağlı: 'kilitli diz' ve 'bükülen diz' hazırlarını aynı sırayla dene.",
        "observe": "Tepe kuvvetle grafiğin alanını ayrı oku. İki denemede de J = −69,500 N·s ve Δp aynı. Sert yüzeyde tepe kuvvet 21834,07 N (yaklaşık 445 g); hava yastığında 1819,51 N, tepe ivme 37,1 g, ortalama kuvvet 1158,33 N. Önceki deneme kartı '5,0 ms · 21834,1 N · −69,500 N·s' der, grafikteki kesikli sivri eğri yeni alçak eğrinin altında aynı alanı kaplar. Durum satırı: süre 12,00 katına çıktı, tepe kuvvet 0,083 katına indi. Dizde: kilitli 48380,53 N, bükülen 3225,37 N.",
        "explain": "Alan m·v₀ = 5 × 13,9 = 69,5 N·s ile sabittir; eğri on iki kat genişleyince yüksekliği on iki kat azalır: 21834 / 12 ≈ 1819,5. Yarım sinüste tepe, ortalamanın π/2 katıdır: 1158,33 × 1,5708 ≈ 1819,5 N. Hava yastığı darbeyi küçültmez, zamana yayar.",
        "id": "deney-hava-yastigi-neyi-degistirir"
      },
      {
        "title": "Küçük araba hızlanır",
        "predict": "Esnek çarpışmada küçük araba ağır arabanın ilk süratini aşabilir mi?",
        "do": "02 sekmesinde Hazır deney menüsünden 'Ağır araba hafife çarpar (10 kg → 0,1 kg)' seç ve Çarpıştır. Ardından 'Kütle merkezi çerçevesinde göster' kutusunu işaretleyip yeniden çarpıştır. Karşılaştırmak için 'Eşit kütle, esnek' ve 'Hafif araba ağıra çarpar' hazırlarını dene. Son olarak varsayılan 'Kafa kafaya' hazırına dön.",
        "observe": "İki son hızı aynı referansa göre oku. v₂ = +1,980 m/s, v₁ = +0,980 m/s; temas 13,98 ms, δ_max 4,4 mm. Kütle merkezi hızı V = +0,990 m/s; bu çerçevede hafif araba −0,990 ile gelip +0,990 ile döner. Eşit kütlede hızlar takas edilir (0,000 ve +1,500); hafif araba ağıra çarpınca −0,980 ile geri seker. 'Kafa kafaya' (e = 0,50) hazırında kayıp 4,000 · 4,000 J, F–δ döngüsünün alanı da 4,000 J.",
        "explain": "Kütle merkezi çerçevesinde esnek çarpışma yalnız hızların yönünü çevirir. Ağır araba neredeyse kütle merkezinin kendisidir; hafif araba ona göre −V ile gelip +V ile döner, yere göre 2V ≈ 2u₁ olur. Tam değer 2·10/10,1 = 1,980 m/s. Esnek olmayan durumda kaybolan enerji, tamponun yüklenme ve boşalma dalları arasındaki döngünün alanıdır: (1 − 0,25)·½·(2/3)·4² = 4,000 J.",
        "id": "deney-agir-araba-hafife-carpinca"
      },
      {
        "title": "Disklerin izleri",
        "predict": "Aynı kütleli disklerden biri duruyorsa esnek çarpışmadan sonra yolları hangi açıyla ayrılır?",
        "do": "03 sekmesinde Deney menüsü 'İki disk' iken varsayılan 'Eşit kütle, esnek, b = 0,10 m' hazırıyla Başlat'a bas. Sonra 'Sıyırma: b = 0,19 m', 'Esnek olmayan: e = 0,5' ve 'Ağır disk hafife: 5 kg → 1 kg' hazırlarını sırayla dene. En sonda Deney menüsünü 'Çok diskli kutu' yapıp Başlat'a bas.",
        "observe": "Çıkış yönlerinin farkına bak. Varsayılanda θ₁ 60,00°, θ₂ −30,00°, ayrılma 90,00° · 90,00°; hızlar 0,500 ve 0,866 m/s; kütle merkezi (+0,5000, 0,0000) m/s, doğrudan sapması 0,0000 mm. Sıyırmada θ₂ −71,81° ama ayrılma yine 90°. e = 0,5’te ayrılma 66,59°, kayıp 0,1406 J; 5 kg'lık diskte 40,89°. Kutuda 5 saniyedeki 87 çarpışmadan sonra toplam momentum (+0,6320, +2,7799) kg·m/s olarak kalır.",
        "explain": "Eşit kütle ve esnek çarpışmada momentum üçgeni ile enerji eşitliği birlikte Pisagor bağıntısıdır, bu yüzden b ne olursa olsun açı 90°'dir; b yalnız açının iki disk arasında nasıl paylaşılacağını seçer (θ₂ = −arcsin(b/D)). Enerji kaybolunca ya da gelen disk ağırlaşınca ayrılma açısı küçülür. Kutuda tek tek momentumlar sürekli değişir, toplam değişmez; kenarlar periyodik olduğu için dış kuvvet yoktur.",
        "id": "deney-bilardonun-dik-acisi"
      },
      {
        "title": "Roket ve gaz",
        "predict": "Çekim yokken sayısal sonuç ideal hız değişimine nasıl yaklaşır?",
        "do": "04 sekmesinde varsayılan değerlerle (egzoz hızı 3000 m/s, kütle oranı 5,0, yakma hızı 100 kg/s, kütleçekimi 'Yok') Ateşle. Sonra kütleçekimini 'Dünya yüzeyi: 9,81 m/s²' yap ve yeniden ateşle; ardından yakma hızını 1000 kg/s'ye çıkar. Son olarak Deney menüsünden 'Kademeleme: aynı yakıt, iki kademe' seç ve ateşle.",
        "observe": "Yakıt paketlerinin sayısıyla tahmin farkını karşılaştır. g = 0’da Δv 4828,3 m/s, Tsiolkovsky de 4828,3; yanma süresi 80,0 s. N = 100 paketlik defter 4780,7 m/s (−%0,99). g = 9,81’de Δv 4043,5 m/s, kayıp 784,8 · 784,8 m/s, itki/ağırlık 3,06. Yakma hızı 1000 kg/s olunca yanma 8 s sürer, kayıp yaklaşık 78,5 m/s'ye iner. Kademelemede tek kademe 5793,1, iki kademe 7157,0 m/s: kazanç +1363,9 m/s.",
        "explain": "g = 0’da Δv yalnız u ile kütle oranına bağlıdır: 3000·ln 5 = 4828,3 m/s; yakma hızı yalnız süreyi değiştirir. Kütleçekimi her saniye g kadar hız alır: 9,81 × 80 = 784,8 m/s. Paket defteri her paketi o anki tam kütleyle hesapladığı için integralin altında kalır; paket sayısı arttıkça farkı kapanır. Kademede boşalan yapıyı atmak kütle oranını 6,897’den 2,787 × 3,898 = 10,866'ya çıkarır.",
        "id": "deney-kutlecekimi-kaybi-ve-kademeleme"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir öğretmenin tarihli sayfası",
      "body": "Tsiolkovsky dokuz yaşında geçirdiği kızılla işitmesini büyük ölçüde yitirdi, bu yüzden okula alınmadı ve kendi kendini yetiştirdi. Taşra okullarında matematik öğretirken roket denklemini yazdığı sayfaya 10 Mayıs 1897 tarihini düştü; denklem altı yıl sonra, Mayıs 1903'te yayımlandı. Aynı denklemi William Moore 1810'da zaten türetmişti; ama roketlerin uzay yolculuğunun gerektirdiği hızlara ulaşıp ulaşamayacağını bu denklemle soran ilk kişi olarak Tsiolkovsky anılır."
    },
    {
      "title": "Üst üste iki top, dokuz kat yükseklik",
      "body": "Bir basketbol topunun üstüne bir tenis topu koyup birlikte bırak. Basket topu yerden v ile sekerken hâlâ v ile düşen tenis topuna çarpar. Basket topuna göre tenis topu 2v ile gelir ve çok ağır bir cisimden esnekçe sekerek 2v ile döner (sayfadaki 10 kg → 0,1 kg deneyinin kütle merkezi çerçevesi); yere göre hızı 2v + v = 3v olur. Yükseklik hızın karesiyle büyüdüğünden ideal sınırda bırakıldığı yüksekliğin dokuz katına çıkar; gerçek toplar enerji kaybettiği için bunun epey altında kalır."
    },
    {
      "title": "Hızı iki katına çıkarmanın bedeli",
      "body": "3000 m/s egzoz hızıyla kütle oranı 5 olan bir roket 4828 m/s kazanır. İki katını, 9657 m/s'yi istersen kütle oranı 10 değil 25 olmalıdır: kalkış kütlesinin yüzde 96'sı yakıt. Sayfadaki kaydırıcı 20'de durur ve 8987 m/s verir. Gerçek roketlerin kademeli olmasının nedeni bu logaritma ile boşalan tankların ölü kütlesidir."
    }
  ],
  "worked": {
    "title": "Hafif ama hızlı",
    "prompt": "2 kg vagon sağa 3 m/s, 3 kg vagon sola 2 m/s ile geliyor. Kenetlenince ortak hızları ve kinetik enerjileri ne olur?",
    "steps": [
      "Sağı artı seç. Momentumlar 2 × 3 = 6 ve 3 × (−2) = −6 kg·m/s.",
      "Toplam momentum sıfır. Beş kilograma bölsen de sonuç sıfır. İki vagon durur.",
      "Başlangıçtaki kinetik enerjiler 2 × 3² ÷ 2 = 9 J ve 3 × 2² ÷ 2 = 6 J."
    ],
    "result": "Toplam 15 J hareket enerjisi başka biçimlere dönüştü. Çarpışmadan önce de sonra da toplam momentum sıfırdı."
  },
  "misconceptions": [
    {
      "myth": "Hava yastığı darbenin itmesini azaltır.",
      "truth": "İtme, başı durdurmak için gereken momentum değişimine eşittir ve değişmez: iki durumda da −69,500 N·s. Hava yastığı aynı alanı on iki kat uzun süreye yayar, bu yüzden tepe kuvvet on iki kat küçülür."
    },
    {
      "myth": "Esnek olmayan çarpışmada momentumun bir kısmı kaybolur.",
      "truth": "Yalıtılmış sistemde momentum her çarpışmada korunur; yapışan arabalarda da toplam +5,000 kg·m/s kalır. Kaybolan kinetik enerjidir ve o da yok olmaz, ısıya, sese ve kalıcı ezilmeye gider."
    },
    {
      "myth": "Roket arkasındaki havayı ya da yeri iterek ilerler.",
      "truth": "Roket ile egzoz gazı bir sistemdir; gaz geriye momentum alırken roket ileri aynı momentumu alır. Bu yüzden roket boşlukta da çalışır. Sayfanın roketinde hiçbir ayarda hava yoktur; 'Yok: derin uzay' ayarında kütleçekimi de yoktur ve Tsiolkovsky denklemi tam geçerlidir."
    },
    {
      "myth": "Eşit kütleli toplar çarpışınca her zaman dik açıyla ayrılır.",
      "truth": "90° kuralı yalnız eşit kütle ve tam esnek çarpışmada geçerlidir. Sayfada e = 0,5 yapınca ayrılma açısı 66,59°'ye iner; kafa kafaya çarpışmada ise gelen disk durur ve açı tanımsız kalır. Gerçek bilardo toplarında yuvarlanma ve dönme de işe karışır."
    }
  ],
  "glossary": [
    {
      "term": "Momentum (p)",
      "definition": "Kütle ile hızın çarpımı olan, hızla aynı yönlü vektör; birimi kg·m/s."
    },
    {
      "term": "İtme (J)",
      "definition": "Kuvvetin zamana göre integrali, yani kuvvet–zaman eğrisinin altındaki alan; cismin momentum değişimine eşittir."
    },
    {
      "term": "Esneklik katsayısı (e)",
      "definition": "Çarpışmada ayrılma hızının yaklaşma hızına oranı; 1 tam esnek, 0 yapışmalı çarpışmadır."
    },
    {
      "term": "İndirgenmiş kütle (μ)",
      "definition": "İki cisimli problemde m₁m₂/(m₁ + m₂); bağıl hareketi tek bir cismin hareketi gibi yazmayı sağlar."
    },
    {
      "term": "Kütle merkezi çerçevesi",
      "definition": "Sistemin kütle merkeziyle birlikte hareket eden ve toplam momentumun sıfır olduğu gözlem çerçevesi."
    },
    {
      "term": "Çarpma parametresi (b)",
      "definition": "Gelen cismin hareket doğrusunun hedefin merkezinden yanal uzaklığı; b = 0 kafa kafaya çarpışmadır."
    },
    {
      "term": "Histerezis döngüsü",
      "definition": "Yükleme ve boşalma dallarının farklı olduğu kuvvet–sıkışma eğrisi; çevrelediği alan bir çevrimde kaybolan enerjidir."
    },
    {
      "term": "Kütle oranı",
      "definition": "Roketin kalkış kütlesinin yakıt bittikten sonraki kütlesine oranı, m₀/m_f."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Fizik I</strong>'de momentum, parçacık sistemlerinin dili olur: toplam dış kuvvet kütle merkezinin ivmesini belirler, iç kuvvetler yalnız göreli hareketi değiştirir. <strong>Klasik Mekanik</strong> dersinde iki cisim problemi indirgenmiş kütleyle tek cisme indirgenir; Kepler yörüngeleri ve saçılma kuramı aynı adımdan doğar. Lagrange mekaniğinde momentumun korunması, Noether teoremiyle uzayın öteleme simetrisinin sonucu olarak görünür: sistemi bütünüyle kaydırdığında fizik değişmiyorsa toplam momentum sabittir. Sayfanın periyodik kutusu bu yüzden momentumu korur; duvarlı bir kutu öteleme simetrisini bozar.",
      "Çarpışmanın kendisi daha zengin bir konudur. Sabit e sayfadaki gibi bir modeldir; gerçek malzemelerde e çarpma hızına ve sıcaklığa bağlıdır, temas kuvveti Hertz kuramında sıkışmanın 3/2'nci kuvvetiyle büyür. <strong>Parçacık fiziği</strong> ve <strong>Modern Fizik</strong>'te çarpışma deneylerinin analizi kütle merkezi çerçevesinde yapılır, momentum ve enerji görelilikte tek bir dört-vektörde birleşir. <strong>Uçuş Mekaniği</strong> ve yörünge mekaniğinde roket denklemi her görevin 'Δv bütçesini' belirler; kütleçekimi kaybı, hava direnci ve kademe optimizasyonu ise mühendislik derslerine kalır."
    ],
    "topics": [
      "Parçacık sistemleri ve kütle merkezi",
      "İki cisim problemi ve indirgenmiş kütle",
      "Saçılma kuramı",
      "Noether teoremi",
      "Hertz temas kuramı",
      "Göreli momentum ve dört-vektörler",
      "Roket dinamiği ve Δv bütçesi"
    ]
  },
  "quiz": [
    {
      "question": "İki vagon eşit kütleli. Sağdaki duruyor. Soldaki 4 m/s ile gelip ona tutunuyor. Ortak sürat kaç m/s?",
      "options": [
        "0 m/s",
        "2 m/s",
        "4 m/s",
        "8 m/s"
      ],
      "answer": 1,
      "explanation": "Toplam kütle iki katına çıkarken ilk vagonun momentumu iki vagon arasında paylaşılır."
    },
    {
      "question": "Bir vagonun momentumu +6’dan −2 kg·m/s’ye düştü. İtme kaç N·s?",
      "options": [
        "−4 N·s",
        "4 N·s",
        "−8 N·s",
        "8 N·s"
      ],
      "answer": 2,
      "explanation": "Son değerden ilkini çıkar. −2 − 6 = −8."
    },
    {
      "question": "Vagonlar tutununca toplam kinetik enerji hangi durumda sıfıra iner?",
      "options": [
        "İki kütle eşitse",
        "İlk süratler eşitse",
        "İlk toplam momentum sıfırsa",
        "Bir vagon duruyorsa"
      ],
      "answer": 2,
      "explanation": "Ortak hız ancak ilk momentumlar birbirini götürdüğünde sıfır olur."
    }
  ],
  "next": [
    {
      "href": "newton-hareket-yasalari.html",
      "title": "Newton'un Hareket Yasaları: Kuvvet, Kütle ve İvme",
      "why": "Üçüncü yasa sekmesinde yayla ayrılan arabalarda etki ile tepkiyi anbean karşılaştır: çarpışmada momentumu koruyan eşit ve zıt kuvvetler."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç Laboratuvarı",
      "why": "Kuvvetin zamandaki alanı itmeyse yoldaki alanı iştir: kuvvet–yol grafiğinin altındaki alanı ölç ve kinetik enerji değişimiyle karşılaştır."
    },
    {
      "href": "ideal-gaz.html",
      "title": "İdeal Gaz: Moleküllerden Basınca (Kinetik Teori)",
      "why": "Basınç, duvara saniyede çarpan moleküllerin bıraktığı momentumdur: sert disklerin duvara çarpışmalarından basıncı ölç ve ideal gaz yasasıyla karşılaştır."
    },
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "Yay temasının π√(m/k) süresi, yay–kütle salınımının tam yarım periyodudur; salınımın tamamını ve sönümü burada incele."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 9.2 Impulse and Collisions",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions",
      "note": "İtmenin kuvvetin zaman integrali olarak tanımı, itme–momentum teoremi, ortalama kuvvet ve çarpışma süresini uzatmanın etkisi (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 9.7 Rocket Propulsion",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/9-7-rocket-propulsion",
      "note": "Rokete göre egzoz hızı, Δv = u·ln(m₀/m) türetmesi ve düzgün kütleçekiminde −g·Δt terimi (İngilizce)."
    },
    {
      "title": "Wikipedia · Momentum",
      "url": "https://en.wikipedia.org/wiki/Momentum",
      "note": "Tarihçe: Descartes'ın 1644 hareket miktarı ve farkları, Huygens'in çarpışma yasaları (1652–1656, 1668, 1669), Newton'un 1687 tanımı, Leibniz'in itirazı (İngilizce)."
    },
    {
      "title": "Wikipedia · Tsiolkovsky rocket equation",
      "url": "https://en.wikipedia.org/wiki/Tsiolkovsky_rocket_equation",
      "note": "Denklemin türetilişi ve tarihçesi: Moore (1810, 1813), Tsiolkovsky (1903), Goddard ve Oberth (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki vagon çarpışıp durduğunda hareket enerjileri nereye gider?",
    "intro": "İki oyuncak vagon düz ray üzerinde birbirine doğru gidiyor. Burunlarındaki cırt cırtlar değdiğinde birbirlerine tutunuyorlar. İkisini de durdurmak için daha ağır vagonu hangi hızla göndermelisin?",
    "lens": "Önce sağdaki vagon duruyor. Temastan sonra iki şeridin renklerine ve toplam uzunluklarına bak. Vagonlar tutunursa hangi şerit kısalıyor?",
    "practice": "İki vagonu çarpışma noktasında tut",
    "takeaway": "Momentumları karşıt yönlerde oldukları için birbirini götürebilir. Hareket enerjileri ise toplanır. Kenetlenirken azalan hareket enerjisini biçim değişiminde, iç enerjide ve çevreye yayılan seste ara."
  },
  "moments": {
    "Esnek çarpışma": {
      "at": 760,
      "question": "Hareket eden vagon değişince iki şeridin toplam uzunlukları değişti mi?",
      "description": "İlk vagon duruyor. İkincisi onun hem momentumunu hem de kinetik enerjisini devralmış."
    },
    "Birbirine tutunma": {
      "at": 760,
      "question": "İki eşit hız oku neden enerjinin tamamını korumaya yetmedi?",
      "description": "İki vagon da ilk hızın yarısıyla gidiyor. Her birinin enerjisi ilk kinetik enerjinin dörtte biri."
    }
  }
};
