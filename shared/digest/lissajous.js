window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["lissajous"] = {
  "moments": {
    "2 ve 3": {
      "at": 500,
      "question": "Kalem ilk noktaya döndü. Mavi kolun ucu şimdi hangi yöne gidiyor?",
      "description": "Sarı kol bir tur, mavi kol bir buçuk tur attı. Mavi uç sol taraftan aşağıya geçiyor. İlk anda sağ taraftan yukarı gidiyordu. Kalem aynı noktadan ters düşey hızla geçiyor."
    },
    "3 ve 4": {
      "at": 500,
      "question": "Bu kez iki tam turu hangi kol bitirdi?",
      "description": "Mavi kol iki tur attı. Sarı kol bir buçuk turda ilk yönünün tersine bakıyor. Kalem yatayda artık merkezin solunda."
    }
  },
  "predict": "Sürenin yarısında kollardan biri tam karşıya bakacak. Sarı kol mu, mavi kol mu? Tur sayılarını kullanarak karar verebilir misin?",
  "transfer": {
    "prompt": "Frekansları 4 ve 6 Hz yaparsan aynı desen kaç saniyede tamamlanır? Fazları değiştirme.",
    "answer": "Her kolun hızı iki katına çıkar. Yarım saniyede 2 ve 3 tam turu bitirirler. Desenin biçimi korunur, ortak süre yarıya iner."
  },
  "slug": "lissajous",
  "title": "Lissajous: Oran, Faz ve Dolgu",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Kalemi iki salınımla yönet. Ortadan ikinci geçişte kalemin yönünü izle, deseni gerçekten başa döndüren anı bul.",
  "hook": "Kalem başlangıç noktasından geçtiğinde desen tamamlanmış mıdır? Bir arkadaşın kalemi sağa sola, sen yukarı aşağı hareket ettiriyorsun. İkiniz de ortadan başlıyorsunuz. Kalem ortada yeniden buluştuğunda aynı çizgiyi mi izleyecek, yoksa yeni bir yay mı çizecek?",
  "bigIdea": "Bir <strong>Lissajous eğrisi</strong> çizerken bir salınım yatay, diğeri düşey konumu verir. Her ikisinin de tam tur attığı ilk ortak anı bulmak için tur sayılarını birlikte izle.",
  "story": [
    "Tek bir sarkaçla kum üzerine iz bırak. Bir uçtan ötekine gidip gelen ince bir çizgi görürsün. Şimdi kâğıdı da bu çizgiye dik yönde ileri geri oynat. İki hareketin hiçbiri tek başına ilmek çizmezken birlikte nasıl bir desen oluştururlar? 1815’te James Dean’in tarif ettiği çift askılı sarkacın izlerini Nathaniel Bowditch inceledi. Bugün aynı soruyu iki dönen kolun ucunu izleyerek sorabilirsin.",
    "Jules Antoine Lissajous 1857’de ışığı mekanik bağdan kurtardı. İki diyapazonun her birine küçük bir ayna taktı; lamba demeti önce bir aynadan, sonra ötekinden sekip perdeye düşüyordu. Çatallar dik titreşince perde, bugün <strong>Lissajous eğrisi</strong> denen izi tutuyordu: art arda gelen noktaları birleştiren, gözün kısa süreli belleğiydi. Aynı yıl Londra'daki Royal Institution'da deneyi kendi elleriyle yaptı. Çatallardan biri biraz tiz ya da pes kalınca elips dönüyor, kulağın duyduğu vurunun periyodu eğrinin bir turuna eşit çıkıyordu. Toplantının teşekkür önergesini Faraday verdi. Yöntemin gücü, frekansı tek tek saymadan oranını görmekti. Tam bir oktav duran bir şekil bırakır; küçük bir kaçış şekli ağır ağır döndürür.",
    "Eğri laboratuvardan çıkınca iki hayata ayrıldı. <strong>Harmonograf</strong>, iki sarkacın bir kalemi, isteğe bağlı üçüncü sarkacın da kâğıdı taşıyan döner masayı sürdüğü çizim makinesidir. Ortaya çıkışı 19. yüzyıl ortasına konur; tek bir mucidi güvenle söylemek zordur. Victoria salonlarında oran basit bir kesre yakın ama tam eşit değilse desen yavaşça döner, eşitse yalnız küçülürdü. Yüzyıl sonra aynı iz, fosforun kısa bir an parlak kaldığı katot ışını ekranında frekans karşılaştırmanın standart yolu oldu. Avustralya yayıncısı ABC'nin 1965 logosu, grafikçi Bill Kennard'ın osiloskoptaki 1:3 eğrisinden çıkardığı bir Lissajous eğrisidir; kurum buna 25 sterlin ödemiştir. Alfred Hitchcock'un Vertigo filminde (1958) jeneriği Saul Bass tasarladı; spiralleri John Whitney, Lissajous eğrilerine dayandırarak üretti. Düzeneği bir kaynakta sarkaca, bir başkasında pantografa ya da artakalan bir nişangâha bağlanır."
  ],
  "core": [
    {
      "heading": "İki saati eşleştir",
      "body": "Saniyede iki tur atan bir kol yarım saniyede, üç tur atan öteki kol üçte bir saniyede başa döner. İlk kez bir saniyede birlikte başa gelirler. Bu süreye <strong>ortak periyot</strong> denir.",
      "formula": "x = A·sin(at + δ),   y = B·sin(bt)",
      "formulaNote": "T = 2π·p/a = 2π·q/b. a ve b tamsayıysa T = 2π/obeb(a, b).",
      "further": [
        "Sarı kolun ucunu üst kenara, mavi kolun ucunu sol kenara izdüşür. Bu iki işaretten çizdiğin dikmelerin kesişimi kalemin konumudur. Genişliği A, yüksekliği B genliği belirler. Yatay salınımın başlangıç açısı δ, iki kolun açısal hızları a ve b’dir. Hızları saniyede radyan cinsinden yazıyoruz.<br><br>Her kol tam tur attığında ilk yönüne döner. a/b oranını en sade hâliyle p/q yaz. İlk ortak dönüşte yatay kol p tur, düşey kol q tur atar. İki kolun sürelerini eşitleyince T = 2πp/a = 2πq/b elde edersin. Örneğin 2 ve 3 rad/s için süre 2π saniyedir. Yarı sürede kalem başlangıç noktasına dönse bile kolların yönlerini kontrol et."
      ],
      "more": "Kalem geçti, peki çizim başa döndü mü?",
      "advancedFormula": true
    },
    {
      "heading": "Çerçeveye değen kalem",
      "body": "Kalem yatay salınımın uçlarında sağ ya da sol sınıra değer. Bir tam turda iki uç görürsün. Kalem aynı yayı geri izliyorsa bazı değmeler üst üste gelir. Sayarken bu olasılığı hesaba kat.",
      "formula": "dikey : yatay = 2p : 2q",
      "formulaNote": "Geri dönen fazda sayılar p ve q'ya iner; köşe uçları yarım sayılır. Oran yine a:b'dir.",
      "further": [
        "Genel fazda x, bir periyotta p kez +A'ya ve p kez −A'ya değer; teğet o anda dikeydir. Yatay kenarlar 2q ayrı noktada değilir. Dikey değme sayısının yatay değme sayısına oranı bu yüzden a:b'dir. <strong>Geri dönen fazda</strong> x ile y aynı anda uçtadır: eğri köşeden geçer, geldiği yolun üstünden geri döner ve iki köşe arasında açık bir yay kalır. Köşe olmayan her değme iki kez ziyaret edilir; köşedeki uç, birleşen iki kenarın her biri için yarım sayılır. Toplamlar p ve q'ya iner. p ile q ikisi de tekse bu fazlar δ = k·180°/q, biri çiftse δ = (2k+1)·90°/q değerleridir. 3:2'de q çifttir: 45°, 135°, 225° ve 315° geri döner. Varsayılan 90° genel fazdadır; tablo 6 ve 4 değme, kuram da «2p = 6» ve «2q = 4» yazar. 45°'de ölçülen «3 (2 değme + 2 uç × ½)» ve «2 (1 değme + 2 uç × ½)» olur. A = B = 1 br iken 2:1 ve 90°, x = 1 − 2y² parabolüdür; 1:1 ve 0° bir doğrudur.",
        "<strong>3:2'yi eğriden yaya taşımak</strong>",
        "Eğriyi a = 3 rad/s, b = 2 rad/s ve A = B = 1 ile çiz. Fazı 90°’den 45°’ye getirince periyot, kenara değme ve kesişme sayıları nasıl değişir? Aynı oranı m = 1 kg, kₓ = 9 N/m, kᵧ = 4 N/m ile kur. h = 0,01 s için hız-Verlet yönteminin neden 1,500031 oranını verdiğini ve 200 saniyedeki faz kaymasını hesapla.",
        "p:q = 3:2. T = 2π·p/a = 2π s = 6.283185 s. obeb(3, 2) = 1 olduğu için T = 2π/obeb(a, b) aynı sayıyı verir. Sayfa her iki sütunu da 6.283185 s yazar; fark −8.9×10⁻¹⁶ s'dir.",
        "q = 2 çift olduğundan geri dönen fazlar 45°'nin tek katlarıdır. 90° genel fazdadır: dikey değme 2p = 6, yatay 2q = 4, kesişme 2·3·2 − 3 − 2 = 7. Tablo bu üçünü kuramla birebir yazar.",
        "δ = 45° geri döner. Uçlar yarım sayılır: dikey «3 (2 değme + 2 uç × ½)», yatay «2 (1 değme + 2 uç × ½)». Açık yayda kesişme (3 − 1)(2 − 1)/2 = 1. Periyot yine 6.283185 s'dir.",
        "ωₓ = √(kₓ/m) = 3 rad/s, ω_y = √(4/1) = 2 rad/s. Oran 3/2'dir ve kütleye bakmaz. Tam yörünge T = 2π s'de kapanır; 64×64 ızgarada 616 hücre, yani %15.04 boyanır ve artmaz.",
        "Verlet açısı ωₛ h = 2 arcsin(ωh/2) verir. Küçük adımda ωₛ/ω ≈ 1 + (ωh)²/24. Oranın göreli hatası (0.03)²/24 − (0.02)²/24 = 3.75×10⁻⁵ − 1.67×10⁻⁵ = 2.08×10⁻⁵. Ölçülen oran 1.5·(1 + 2.08×10⁻⁵) = 1.500031.",
        "Yaklaşık kayma 3 rad/s · 2.08×10⁻⁵ · 200 s = 0.01248 rad'dır. Durum satırı tam hesabı 0.0125 rad yazar. Hücre kenarı 2/64 = 0.03125 m olduğundan yol yaklaşık 0.40 hücre kayar. Kaplama 16.46 %'ye çıkar (+1.42 puan). RK4'te kayma 3.2×10⁻⁶ rad olur ve kaplama 15.04 %'te kalır.",
        "Periyot her iki fazda 2π ≈ 6,283 saniyedir. 90° fazda 6 dikey ve 4 yatay değme ile 7 kesişme görülür. 45° fazda aynı sayaçlar 3, 2 ve 1 olur. Sayısal yay modelinde h = 0,01 s ile 200 saniye sonunda faz 0,0125 radyan kayar. Izgarada boyanan payın %15,04’ten %16,46’ya çıkması bu küçük kaymanın zamanla birikmesini görünür kılar."
      ],
      "more": "Kenarlar oranı sayar",
      "advancedFormula": true
    },
    {
      "heading": "Kesişimin iki zamanı",
      "body": "Kesişen bir yol üzerinde aynı noktaya farklı anlarda varılır. Kalemin hangi dalı izleyeceğini anlamak için konumun yanına o andaki yatay ve düşey hızların işaretlerini de yaz.",
      "formula": "2pq − p − q",
      "formulaNote": "Geri dönen fazda (p − 1)(q − 1)/2. pq > 450 ise sayfa kesişmeleri saymaz, kuramı yazar.",
      "further": [
        "Genel bir fazda eğri kendini 2pq − p − q noktada keser. 3:2 ve 90° için bu 7'dir, 5:4 ve 30° için 31, 2:1 ve 0° için tek nokta (sekiz figürü, kesişme orijindedir). Geri dönen fazda açık yay üzerindeki sayı (p − 1)(q − 1)/2'dir: 3:2 ve 45° için 1, parabol için 0. İki formül aynı eğrinin iki hâlidir; tablo, fazın türüne göre birini kuram sütununa yazar ve ölçülen çokgen kesişimleriyle karşılaştırır. pq 450'yi aşınca kesişmeler tek tek sayılmaz. Ölçülen hücre «ölçülmedi (çok sayıda)» der, kuram formülü göstermeye devam eder. a = 9.95 rad/s ve b = 10 rad/s, 199:200 oranıdır. Periyot 125.663706 s'de kapanır. Kuram «2pq − p − q = 79 201» yazar; ölçülen hücre «ölçülmedi (çok sayıda)» der."
      ],
      "more": "Kendini kesme",
      "advancedFormula": true
    },
    {
      "heading": "Fazı değiştir",
      "body": "İki eş salınım aynı anda ortadan yukarı ve sağa başlarsa bir köşegen çizer. Biri çeyrek tur önden giderse, genlikler eşit olduğunda çember oluşur. Bu başlangıç farkına <strong>faz farkı</strong> denir.",
      "formula": "sin δ = x₀/A,   alan = πAB·sin δ",
      "formulaNote": "İşaret dönüş yönünden gelir. 90° yakınında kesişimden çok, cos δ ve dönüş yönü okunur.",
      "further": [
        "a = b iken eğri bir elipstir; a ≠ b iken son üç satır «yalnız a = b iken» der. t = 0'da y = 0 ve x₀ = A sin δ olduğundan eksen kesişimi sin δ'yı verir: |sin δ| = |x₀|/A. Bu, δ ile 180° − δ'yı ayırmaz. Sağ kenara değme yüksekliği y = B cos δ'dır; cos δ pozitifse büyük eksen I. ve III. bölgededir. Dönüş yönü işareti koyar. Saat yönünün tersine giden nokta, x'in y'den önde olduğunu söyler: δ, 0° ile 180° arasındadır. Saat yönü, δ'nın 180° ile 360° arasında, yani negatif fazda olduğunu söyler. İşaretli alan πAB sin δ'dır. Tablo bu alanı N = 2048 kenarlı çokgenle ölçer; çokgen, sin(h)/h çarpanı kadar küçüktür (h = 2π/N), göreli fark −1.57×10⁻⁶'dır. 1:1 ve 45°'de sin δ = 0.707107, ölçülen δ = 45.0000°, alan 2.221438 br², kuram 2.221441 br². 1:1, A = B ve 90° bir çemberdir: alan 3.141588 br², kuram π = 3.141593 br². arcsin 90° yakınında düzleşir. Kesişimi %1 hatalı okumak δ'yı 45°'de ±0.81°, 90°'de ±4.05° kaydırır. Kart bu sayıları yazar; 90°'de durum satırı aynı uyarıyı ±4.1° diye yuvarlar."
      ],
      "more": "Elipsten faz okumak",
      "advancedFormula": true
    },
    {
      "heading": "Küçük farkı bekle",
      "body": "Bir saniyede yalnızca yarım tur fazla atan bir salınım iki saniyede tam bir tur öne geçer. Kısa bir bakışta duran bir desen gördüğünde biraz daha bekle. İki frekans tam eşit olmayabilir.",
      "formula": "ωₓ/ω_y = √(kₓ/k_y)",
      "formulaNote": "Hız-Verlet: ωₛ = (2/h)·arcsin(ωh/2). Oran kütleden bağımsızdır; adım iki ekseni farklı kaydırır.",
      "further": [
        "İki boyutlu salınıcıda yaylar raydaki kızaklara bağlıdır; kuvvetler tam ayrışır. Newton'un ikinci yasası her eksende m·x'' = −kₓx, yani x'' + ωₓ²x = 0 verir ve ωₓ = √(kₓ/m) kütleden bağımsız bir orana gider: ωₓ/ω_y = √(kₓ/k_y). Başlangıç x = 1 m, y = 0, vₓ = 0, v_y = ω_y·1 m ise çözüm x = cos(ωₓt), y = sin(ω_y t) olur. Bu, δ = 90° olan bir Lissajous eğrisidir. kₓ = 9 N/m, k_y = 4 N/m ve m = 1 kg, 3:2 yapar; yörünge 2π s'de kapanır. kₓ = 8 N/m, k_y = 4 N/m ise yay sabitleri kesirlidir, frekans oranı √2'dir ve yörünge kapanmaz. Hız-Verlet adımı xₙ₊₁ − 2xₙ + xₙ₋₁ = −ω²h²xₙ bağıntısını korur. Bunun çözümü ωₛ = (2/h)·arcsin(ωh/2) frekansıyla döner. Küçük adımda ωₛ/ω ≈ 1 + (ωh)²/24 olduğundan iki eksen aynı oranda kaymaz. h = 0.01 s ve 3:2 için göreli oran hatası (0.03)²/24 − (0.02)²/24 = 2.08×10⁻⁵ çıkar; tablo oranı 1.500031 yazar. En büyük |ΔE|/E₀ değeri 1.558×10⁻⁴ içinde salınır. RK4'ün oran hatası −5.41×10⁻⁹'dur; kaplama 15.04 %'te kalır, enerji ise her adım (1 − (ωh)⁶/72 + …) ile çarpıldığı için tekdüze azalır. Harmonograf genliğe bağlı sarkaç frekansını modele koymaz. Verlet ωh ≥ 2'de kararsızdır; sayfa ωh > 0.5 olunca satırı amber yapar."
      ],
      "more": "Ayrışan yaylar, kayan adım",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İki salınımı aynı anda ortadan başlatmıştın. Şimdi frekans oranını sabit tutup yalnızca başlangıç fazını değiştir. Hangi noktalarda izler üst üste biniyor? Sonraki denemede frekansları birbirine biraz yaklaştır.",
    "experiments": [
      {
        "title": "Aynı yayı geri izlemek",
        "predict": "Fazı değiştirince ortak süre ile görünen kesişme sayısı birlikte mi değişir?",
        "do": "Eğri sekmesi 3:2 · δ = 90° ile açılır. Periyot, iki değme satırı ve kendini kesme satırını oku. Sonra 3:2 · δ = 45° (geri dönen) düğmesine bas; aynı dört satırı yeniden oku.",
        "observe": "İki durumda da süre yaklaşık 6,28 saniye. 90°’de yedi kesişme var. 45°’de kalem aynı yayı geri izliyor.",
        "explain": "90° genel fazdır; q = 2 çift olduğu için geri dönen fazlar 45°'nin tek katlarıdır. 45°'de eğri köşeden girip kendi izinden döner. Her iç değme iki kez sayılır, iki köşe ucu yarımşar yazılır, 6 ve 4 bu yüzden 3 ve 2 olur. Açık yay tek noktada kesişir. a ≠ b olduğu için sin δ satırları «yalnız a = b iken» der.",
        "id": "deney-3-2-duz-ve-geri-donen"
      },
      {
        "title": "Desen ne kadar sürede döner?",
        "predict": "İki sesin frekansı arasında yarım hertz fark varsa tam tur fark ne zaman birikir?",
        "do": "Osiloskop sekmesinde 440 / 440.5 Hz seçili, Yavaş çekim 1× kalsın. Ölçülen hücre «ölçülüyor» yazısından çıkınca tabloyu oku. Sesi açma. Sonra 440 / 441 Hz düğmesine, ardından 440 / 440 Hz (durur) düğmesine bas. Eşit frekansta benzetim zamanı 1 s'yi geçince satırı yeniden oku.",
        "observe": "440 ve 440,5 Hz için desen iki saniyede bir tekrarlanıyor. Frekans farkı büyüdüğünde bu süre kısalıyor.",
        "explain": "1:1 için şeklin turu, frekans farkının tersidir: 0.5 Hz iki saniye, 1 Hz bir saniye verir. Eğim −3.1416 rad/s, −π'nin dört ondalıkla yazılmış halidir. f₂, bilinen f₁'e bu eğim eklenerek bulunur; operatör ayarlı diyapazona bakıyormuş gibi. Eşit frekansta eğim gürültüsünden ayrılmaz ve sayfa şeklin durduğunu yazar. Ses kapalıyken de vuru periyodu kartta 2.0000 s olarak durur.",
        "id": "deney-440-ile-440-5-hertz"
      },
      {
        "title": "Basit bir orana ne kadar yakın?",
        "predict": "İki sarkacın oranını 3/2’ye yuvarlamak uzun bir çizimde izleri çakıştırır mı?",
        "do": "Harmonograf ve iki boyutlu salınıcı sekmesinde Model, harmonograf kalsın. Tohum 1857 değilse kutuya 1857 yazıp Bu tohumla çiz. Oran kartını ve durum satırını oku. Sonra İki sarkaç · 2:1 düğmesine bas, Çizim süresi 160 s kalsın, Kalem hızını Hemen bitir yap.",
        "observe": "1857 seçiminde oran 1,48897. Küçük fark birikiyor. Göreli fazın bir tam tur kayması yaklaşık 116 saniye sürüyor.",
        "explain": "Üç sarkaçta her koordinat iki sönümlü terimin toplamıdır; tepeler tek bir üstele oturmaz, sayfa da ölçmez. 1.48897, 1.5'ten %0.74 küçüktür: |2·f₁ − 3·f₂| = 0.054 rad/s, tur 2π/0.054 ≈ 116 s. İki sarkaçta ardışık tepe oranı e^(−d·2π/f) olur. x için e^(−0.01·π) = 0.96907. Yarılanma ln 2/0.01 = 69.3 s'dir; kart en yakın saniyeye, 69 s'ye yuvarlar.",
        "id": "deney-tohum-1857-sonra-iki-sarkac"
      },
      {
        "title": "Hesapla çizilen iz",
        "predict": "Enerjiyi iyi koruyan bir yöntem, uzun vadede kalemin yerini de doğru bulur mu?",
        "do": "Model menüsünden İki boyutlu yay salınıcısı: kₓ, k_y, m seçeneğini seç. 3:2 · kₓ = 9, k_y = 4 N/m düğmesine bas. Sayısal tümleyici Hız-Verlet, Zaman adımı h = 0.01 s ve Ölçüm süresi 200 s kalsın. Sona atla ile t = 200.00 s olunca kaplama, oran ve enerji satırlarını oku. Sayısal tümleyiciyi Runge–Kutta 4 (RK4) yapıp yine sona atla. Tümleyiciyi Hız-Verlet'e al, √2 · kₓ = 8, k_y = 4 N/m düğmesine bas; Ölçüm süresini önce 50 s, sonra 200 s yapıp her birinde sona atla.",
        "observe": "200 saniye sonunda kuramsal kaplama %15,04, sayısal iz %16,46. Küçük frekans farkı ziyaret edilen hücreleri değiştiriyor.",
        "explain": "Tam 3:2, durum satırındaki 6.283 s'de kapanır ve 616 hücrede durur. 3·2.08×10⁻⁵·200 = 0.01248 rad. Durum satırı tam kaymayı 0.0125 rad ve yaklaşık 0.40 hücre diye yazar. RK4'ün faz kayması 3.2×10⁻⁶ rad, yaklaşık 0.00 hücredir; enerjisi 1.456×10⁻⁷, sürüklenmesi −7.3×10⁻¹⁰ /s. Referans kartı tek ondalık kullanır: 50 s'de √2 için 68.5 %, tablo ise 68.46 %. Tam yörünge 250 s'den itibaren 4 096 hücrenin hepsini gezer. Ölçüm süresinde 250 s yoktur; 400 s'de iki sütun da 100.00 % olur.",
        "id": "deney-15-04-te-duran-16-46-ya-kayan"
      }
    ]
  },
  "wow": [
    {
      "title": "Yarım hertzlik farkı gözle ölç",
      "body": "İki sesin frekansları 440 Hz ve 440,5 Hz olsun. Hızlı salınım bir saniyede ötekinden yarım tur fazla atar. İkinci saniyenin sonunda aradaki fark bir tam turdur. Osiloskopta kayan şeklin ilk hâline dönmesi için geçen iki saniye, kulakla ayırmakta zorlanabileceğin farkı ölçmene yeter."
    },
    {
      "title": "616 hücrede duran oran",
      "body": "kₓ = 9 N/m ve k_y = 4 N/m, [−1, 1]² m karesinin 4 096 hücresinden 616'sını boyar: %15.04. Yörünge 2π s'de kapanır ve yeni hücre eklemez. kₓ = 8 N/m olunca yay sabitleri hâlâ kesirlidir, frekans oranı ise √2'dir. Tam yörünge 50 s'de %68.46'sını, 200 s'de %99.71'ini boyar ve 250 s'den itibaren ızgaranın tamamını gezer."
    },
    {
      "title": "Enerjisi bozulan, resmi bozmayan adım",
      "body": "h = 0.01 s iken RK4, 3:2 kaplamasını 200 s boyunca 15.04 %'te tutar. Enerjisi ise tekdüze azalır; sürüklenme −7.3×10⁻¹⁰ /s'dir. Hız-Verlet'te en büyük bağıl enerji hatası 1.558×10⁻⁴ içinde salınır ve büyümez. Aynı adım frekans oranını 1.500031'e kaydırdığı için kaplama 16.46 %'ye çıkar. Resim ile enerji ayrı satırlarda durur."
    }
  ],
  "worked": {
    "title": "Ortadaki iki iz",
    "prompt": "Yatayda 2 Hz, düşeyde 3 Hz ile ortadan sağa ve yukarı başladın. Yarım saniyede kalem nereye gider?",
    "result": "Kalem aynı noktada ama düşey hızı ters. İlk hareket birinci saniyenin sonunda tekrarlanır.",
    "steps": [
      "Yatay kol 2 × 0,5 = 1 tur tamamlar. Kalem yine ortadan sağa gider.",
      "Düşey kol 3 × 0,5 = 1,5 tur atar. Ortadan bu kez aşağı geçer."
    ]
  },
  "misconceptions": [
    {
      "myth": "Frekans a kutusu hertz cinsindendir.",
      "truth": "Eğri ve harmonograf sekmelerinde a, b ve fᵢ rad/s'dir. Etiket «Frekans a» kalsa da çıktı «3 rad/s» yazar. Hertz, osiloskop sekmesindeki f₁ ve f₂'dedir. 3 rad/s, saniyede 3/(2π) ≈ 0.48 tur demektir."
    },
    {
      "myth": "Kesişme sayısı her zaman (p − 1)(q − 1)/2'dir.",
      "truth": "Bu, geri dönen fazdaki açık yayın sayısıdır. Genel fazda sayı 2pq − p − q'dur. 3:2 için ikisi 1 ve 7'dir; 45° ile 90° düğmeleri tabloda ikisini de gösterir. pq 450'yi aşınca sayfa kesişmeleri saymaz."
    },
    {
      "myth": "Üçüncü sarkaç eklenince sönüm aynı tablodan okunur.",
      "truth": "Üç sarkaçta x ve y, iki sönümlü terimin toplamıdır. Ölçülen sütun «üç sarkaçta yok» yazar. d ve f'yi tepelerden okumak için Sarkaç sayısı 2 olmalı ya da İki sarkaç · 2:1 düğmesine basılmalıdır."
    },
    {
      "myth": "Pencerede kapanmayan her eğri irrasyoneldir.",
      "truth": "√2 hazır deneyi gerçekten irrasyoneldir; kuram «∞ (a/b irrasyonel)» yazar. Kutuya 1.414214 yazmak ise 707107:500000 kesridir. Kuram sütunu 3141592.653590 s yazar, durum satırı aynı süreyi 3.14×10⁶ s diye kısaltır. Ölçülen «pencerede dönmedi» kalır; pencere 251.3 s'dir."
    }
  ],
  "glossary": [
    {
      "term": "Lissajous eğrisi",
      "definition": "İki dik harmonik salınımın düzlemde çizdiği eğri; şeklini frekans oranı ve faz belirler."
    },
    {
      "term": "Açısal frekans",
      "definition": "Salınımın rad/s cinsinden hızı; eğri sekmesinde a ve b, harmonografta fᵢ bu birimdedir."
    },
    {
      "term": "En sade oran p : q",
      "definition": "a/b kesrinin sadeleştirilmiş hâli; periyot, değme ve kesişme sayıları p ve q ile yazılır."
    },
    {
      "term": "Geri dönen faz",
      "definition": "x ile y'nin aynı anda uç değerde olduğu faz; eğri köşeden girip kendi izinden döner, değmeler p ve q'ya iner."
    },
    {
      "term": "Kendini kesme",
      "definition": "Eğrinin iki farklı anda aynı noktadan geçtiği yer; genel fazda 2pq − p − q tanedir."
    },
    {
      "term": "Fosfor kalıcılığı",
      "definition": "Osiloskop izinin parlaklığının e^(−t/τ) ile sönmesi; τ milisaniyedir ve varsayılan değer 60 ms'dir."
    },
    {
      "term": "Harmonograf",
      "definition": "İki ya da üç sönümlü sarkaçla Lissajous eğrisi çizen düzenek; üçüncü sarkaç döner masayı sürer."
    },
    {
      "term": "Hız-Verlet",
      "definition": "Sabit adımla ilerleyen bir sayısal yöntem; burada enerji hatası sınırlı kalır, frekans ωₛ = (2/h)·arcsin(ωh/2) olur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede eğri bir resimdir. Lisansın ilk yılında aynı resim üç derste birden açılır. Fizik I'de iki boyutta harmonik salınıcı, x'' + ω²x = 0, birbirine dik iki çözümün Lissajous eğrisi olduğunu gösterir. Diferansiyel Denklemler dersi periyodun neden 2π·p/a olduğunu, oranın irrasyonel olması hâlinde yörüngenin dikdörtgende yoğun olduğunu konuşur. Sayısal Analiz ise bu sayfanın yay sekmesindeki soruyu sorar: hız-Verlet enerjiyi neden sınırlı tutar da frekansı kaydırır, RK4 neden tersini yapar?",
      "Sinyaller ve Sistemler'de osiloskop yöntemi bir ölçme tarifine dönüşür. Bilinen f₁'e karşı okunan faz eğimi, bilinmeyen f₂'yi ve vuru periyodu 1/|f₁ − f₂|'yi verir. Titreşim dersi, buradaki raylı yayların neden ayrıştığını ve gerçek bir sarkacın frekansının genliğe neden bağlı olduğunu ekler; sayfadaki harmonograf o genlik bağımlılığını modele koymaz. İki sarkaç birbirine bağlanırsa ayrışma bozulur. O düzenek çift sarkaç sayfasındadır: aynı salınım dili, kapanan eğrinin bittiği yerde kaosa döner."
    ],
    "topics": [
      "Parametrik eğriler",
      "Diferansiyel denklemler",
      "İki boyutlu salınıcı",
      "Vuru ve faz kayması",
      "Sayısal tümleme",
      "Yoğun yörüngeler"
    ]
  },
  "quiz": [
    {
      "question": "Frekanslar 6 ve 9 Hz. En kısa ortak süre nedir?",
      "answer": 1,
      "options": [
        "1/6 saniye",
        "1/3 saniye",
        "1/9 saniye",
        "1 saniye"
      ],
      "explanation": "Bu sürede kollar 2 ve 3 tur atar. 6 ve 9’un en büyük ortak böleni 3’tür."
    },
    {
      "question": "İki eş genlikli ve eş frekanslı salınım çeyrek tur arayla başlıyor. Hangi iz oluşur?",
      "answer": 1,
      "options": [
        "Köşegen",
        "Çember",
        "Sekiz biçimi",
        "Kare"
      ],
      "explanation": "Biri uçtayken diğeri ortadadır. Eş genlikli sinüs ve kosinüsün kareleri toplamı sabittir."
    },
    {
      "question": "10 ve 10,25 Hz arasında bir tur fark ne zaman birikir?",
      "answer": 1,
      "options": [
        "2 saniye",
        "4 saniye",
        "1 saniye",
        "10 saniye"
      ],
      "explanation": "Her saniyede bir çeyrek tur fark birikir. Dört çeyrek tam tur eder."
    }
  ],
  "next": [
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "Buradaki iki yayın her biri, tek boyutta aynı denklemi çözer: x'' + (k/m)x = 0."
    },
    {
      "href": "dalga-superpozisyonu.html",
      "title": "Dalga Süperpozisyonu: Girişim, Vuru ve Dalga Paketleri",
      "why": "Osiloskoptaki iki saniyelik turun işitsel kuzeni vurudur; periyot yine 1/|f₁ − f₂|'dir."
    },
    {
      "href": "konik-kesitler.html",
      "title": "Konik Kesitler",
      "why": "1:1 bir elips, A = B ve 90° bir çember, 2:1 ve 90° ise x = 1 − 2y² parabolüdür."
    },
    {
      "href": "cift-sarkac.html",
      "title": "Çift Sarkaç",
      "why": "Sarkaçlar birbirine bağlanınca ayrışma biter; kapanan eğrinin yerini kaotik hareket alır."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Lissajous curve",
      "url": "https://en.wikipedia.org/wiki/Lissajous_curve",
      "note": "Bowditch'in 1815 kaydı, Lissajous'un 1857 optik yöntemi ve parametrik denklem. Fazın hangi kanala konduğu kaynağa göre değişir; bu sayfa fazı x'e koyar. ABC logosu maddede 1:3 diye geçer. Vertigo jeneriği John Whitney'ye bağlanır; düzeneğin sarkaç mı nişangâh mı olduğu burada yazmaz (İngilizce)."
    },
    {
      "title": "MathWorld · Lissajous Curve",
      "url": "https://mathworld.wolfram.com/LissajousCurve.html",
      "note": "x = A sin(at + δ), y = B sin(bt) ve elips, parabol gibi kapalı haller. Kesişme sayısında kaynaklar ayrılır; bu sayfanın sayımı tablodaki kuram sütunudur (İngilizce)."
    },
    {
      "title": "Wikipedia · Harmonograph",
      "url": "https://en.wikipedia.org/wiki/Harmonograph",
      "note": "İki ve üç sarkaçlı çizim makinesi. Tek bir mucide bağlanamadığı için temkinli bir giriş. İki noktadan asılı sarkacı 1815'te James Dean'in anlattığı, Bowditch'in aynı yıl çözümlediği de burada geçer (İngilizce)."
    },
    {
      "title": "Wikipedia · Oscilloscope",
      "url": "https://en.wikipedia.org/wiki/Oscilloscope",
      "note": "İki kanallı Lissajous karşılaştırması: bilinen bir frekansa karşı oran ve faz okumak (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kalem başlangıç noktasından geçtiğinde desen tamamlanmış mıdır?",
    "intro": "Bir arkadaşın kalemi sağa sola, sen yukarı aşağı hareket ettiriyorsun. İkiniz de ortadan başlıyorsunuz. Kalem ortada yeniden buluştuğunda aynı çizgiyi mi izleyecek, yoksa yeni bir yay mı çizecek?",
    "lens": "Sürenin yarısında iki kolun yönünü başlangıçtaki yönleriyle karşılaştır. Hangi kol tam tur sayısına ulaştı?",
    "practice": "Aynı noktadan iki kez geç",
    "takeaway": "Kalemin yerini iki ayrı salınım belirler. İkisi de başlangıçtaki konumlarına ve hareket yönlerine döndüğünde ilk hareket tekrarlanır. Kalemin daha önce aynı noktaya uğraması tek başına yeterli bir ipucu vermez."
  }
};
