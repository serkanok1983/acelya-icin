window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["rastgele-yuruyus"] = {
  slug: "rastgele-yuruyus",
  title: "Rastgele Yürüyüş: Sarhoşun Yolu, Şansın Yasası",
  field: "Matematik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Her adımı yazı turayla seçilen bir yürüyüşçü N adımda yalnızca √N mertebesinde uzaklaşır. Mürekkebin yavaş yayılması, kumarbazın iflası ve uzayda kaybolan kuş aynı hesaptan çıkar.",
  hook:
    "Gözü bağlı biri her saniye yazı tura atıp bir adım atsın: yazıysa sağa, turaysa sola. Bir saat sonra, 3600 adımın ardından başladığı yerden ne kadar uzaktadır? 3600 adım değil, 60 adım mertebesinde. Daha tuhafı şu: kafeste, çizgide ya da düzlemde, yürüyüşçü başlangıca er geç döner; üç boyutta ise yaklaşık %66 olasılıkla hiç dönmez.",
  predict: "Son adımın ardından kaç farklı yol başlangıç sütununda biter?",
  transfer: {
    prompt: "Bir animasyonda her parçacık saniyede bir kez rastgele yön seçip sabit uzunlukta adım atıyor. Dört kat uzun süre izlersen başlangıçtan uzaklıkların karelerinin ortalamasının karekökü kaç katına çıkar?",
    answer: "Yönler bağımsız ve her yöne gitme olasılığı eşitse uzaklıkların karelerinin ortalaması adım sayısıyla orantılıdır. Dört kat adım bu ortalamayı dört katına çıkarır. Karekökünü aldığında bulduğun tipik uzaklık ise yalnızca iki katına çıkar."
  },
  bigIdea:
    "Bağımsız adımlar birbirini kısmen götürür: n adımlık bir rastgele yürüyüşte uzaklığın karesinin ortalaması tam <em>nℓ²</em>'dir, yani yürüyüşçü n ile değil <strong>√n ile</strong> uzaklaşır; difüzyonun uzak mesafelerde yavaşlaması, kumarbazın iflas süresi ve yürüyüşçünün başlangıca dönüp dönmemesi bu karekökten doğar.",
  story: [
    "'Rastgele yürüyüş' adı, Karl Pearson'ın 27 Temmuz 1905'te <em>Nature</em>'a yazdığı okur mektubuyla doğdu. Pearson okurlardan yardım istedi: bir adam O noktasından başlayıp l yarda düz yürüyor, sonra herhangi bir açıyla dönüp yine l yarda yürüyor ve bunu n kez yineliyor; başlangıçtan r ile r + δr arasında bir uzaklıkta bulunma olasılığı nedir? 3 Ağustos'ta Lord Rayleigh cevap verdi: bu, aynı frekansta ama gelişigüzel fazlı n titreşimin toplamı problemiydi ve onu 1880'de ses için çözmüştü; adım uzunluğu birimken ve n büyükken olasılık (2/n)·e<sup>−r²/n</sup>·r dr idi. Pearson 10 Ağustos'ta teşekkür ederken, bir biyometri probleminin ilk adımını ses üzerine bir makalede bulmayı insanın beklemediğini yazdı ve dersi şöyle özetledi: açık arazide hâlâ ayakta durabilen bir sarhoşu bulmak için en olası yer, başladığı noktanın yakınıdır. Cümle doğrudur ama bir inceliği vardır. Birim alan başına olasılık gerçekten başlangıçta en büyüktür; en olası <em>uzaklık</em> ise √(n/2)·l'dir, çünkü merkezden uzaklaştıkça aynı genişlikteki halkaların alanı büyür. Sayfadaki uzaklık histogramının Rayleigh eğrisi de sıfırda değil, n = 100'de √50 ≈ 7.07'de tepe yapar.",
    "Pearson bilmiyordu, ama aynı matematik beş yıl önce Paris Borsası'nda doğmuştu. Louis Bachelier 29 Mart 1900'de Paris Üniversitesi'nde savunduğu <em>Spekülasyon Kuramı</em> tezinde borsa fiyatlarını, her an eşit olasılıkla yukarı ya da aşağı oynayan bir büyüklük olarak modelledi ve opsiyonları bu modelle fiyatladı. Fiyat belirsizliğinin zamanın karekökü ile büyüdüğünü gösterdi; olasılığın, Fourier'nin ısı denklemine uyarak ısı gibi 'yayıldığını' fark etti. Bugün Brown hareketi dediğimiz sürecin ilk matematik modeli buydu. Tezi yöneten Henri Poincaré yaklaşımın bir bölümünü 'çok özgün' buldu; ama tez 'très honorable' değil 'honorable' notunu aldı ve Bachelier kalıcı profesörlüğe ancak 1927'de Besançon'da kavuştu. 1926'da Dijon'daki adaylığı, Paul Lévy'nin Bachelier'nin bir makalesini yanlış okumasıyla engellendi; Lévy hatasını sonradan anlayıp özür diledi. Kuramcılar tezi Andrey Kolmogorov'un 1931'deki atfıyla modern olasılığın içine aldılar; iktisatçılar ise ancak 1950'lerde, istatistikçi Leonard Savage çalışmayı Paul Samuelson'un dikkatine sunduğunda keşfetti.",
    "Fizikte aynı karekök, birbirinden bağımsız çalışan iki kişi tarafından yeniden bulundu. Albert Einstein 1905'te sudaki asılı taneciklerin yer değiştirmesinin karesinin ortalamasının zamanla doğrusal büyüdüğünü gösterdi: ⟨x²⟩ = 2Dt. D'nin formülünde Avogadro sayısı vardı; yani tanecikleri mikroskopla izlemek, molekülleri saymanın bir yoluydu. Marian Smoluchowski 1906'da aynı ölçeklemeye, çarpışmaların etkisini doğrudan hesaplayan kinetik bir yoldan vardı. Bu formülün tartışmayı nasıl kapattığı İdeal Gaz sayfasının hikâyesidir. Ses titreşimleri, borsa fiyatları ve mikroskop altındaki tanecikler: üç ayrı soru, aynı karekök.",
    "George Pólya'nın sorusu bir mahcubiyetten doğdu. Zürih'te ders verdiği yıllarda kaldığı otelin yakınındaki ormanda, yanında kâğıt kalemle dolaşarak çalışmayı severdi. 1970'te kendi anlattığına göre bir gün, otelde birlikte yemek yediği öğrencilerden biri ziyaretine gelen nişanlısıyla aynı ormana çıktı ve Pólya onlara aynı sabah defalarca rastladı: 'Kaç kez hatırlamıyorum, ama kesinlikle haddinden fazla; utandım, sanki onları gözetliyormuşum gibi görünüyordu.' Bu bir rastlantı olabilir miydi? İki yürüyüşçünün karşılaşması, aralarındaki farkın sıfıra dönmesidir; Pólya soruyu böylece tek bir yürüyüşçünün başlangıca dönmesine indirdi. 1921'de <em>Mathematische Annalen</em>'de 'sokak ağında rastgele yürüyüş' üzerine yayımladığı makalenin sonucu şaşırtıcıydı: çizgide ya da düzlemde yürüyen kafes yürüyüşçüsü başlangıca olasılık 1 ile döner, üç boyutta ise hiç dönmeme olasılığı sıfırdan büyüktür. Sayısal değer G. N. Watson'ın 1939'da hesapladığı üç katlı integrallerden gelir: dönme olasılığı 0.3405. Sonucun en çok alıntılanan özeti Shizuo Kakutani'ye atfedilir: sarhoş bir insan evinin yolunu bulur, sarhoş bir kuş sonsuza dek kaybolabilir.",
  ],
  core: [
    {
      heading: "Yürüyüş bir toplamdır: sürüklenme ve yayılma",
      body:
        "Tek boyutlu yürüyüşte her adım X<sub>i</sub>, p olasılıkla +1, 1 − p olasılıkla −1'dir ve adımlar birbirinden habersizdir. N adım sonraki konum bir toplamdır: S<sub>N</sub> = X<sub>1</sub> + … + X<sub>N</sub>. Tek adımın ortalaması p − (1 − p) = 2p − 1, varyansı E[X²] − (2p − 1)² = 1 − (2p − 1)² = 4p(1 − p)'dir. Ortalamalar her zaman toplanır; varyanslar ise adımlar bağımsız olduğu için toplanır. Böylece ortalama N ile, standart sapma yalnızca √N ile büyür. p = 0.6'da sürüklenme adım başına 0.2'dir; n* = 4p(1 − p)/(2p − 1)² = 24 adımdan sonra sürüklenme yayılmayı geçer. N adımın K tanesi sağa ise konum 2K − N'dir ve K binom dağılır; N büyüdükçe bu dağılım çan eğrisine yaklaşır. Bu, merkezi limit teoreminin en eski örneğidir (Normal Dağılım sayfası).",
      formula: "E[S<sub>N</sub>] = N(2p − 1)  ·  Var(S<sub>N</sub>) = 4Np(1 − p)",
      formulaNote:
        "Standart sapma 2√(Np(1 − p)); p = 1/2'de tam √N. N'yi dört katına çıkarmak sürüklenmeyi dört, yayılmayı iki katına çıkarır.",
    },
    {
      heading: "Düzlemde: neden tam n, neden 0.886√n?",
      body:
        "Düzlemde n adımın her biri ℓ uzunlukta bir vektördür: <span class=vec>s</span><sub>1</sub>, …, <span class=vec>s</span><sub>n</sub>. Uzaklığın karesi, toplam vektörün kendisiyle iç çarpımıdır: n tane |<span class=vec>s</span><sub>i</sub>|² = ℓ² terimi ve n(n − 1) tane <span class=vec>s</span><sub>i</sub>·<span class=vec>s</span><sub>j</sub> çapraz terimi. Adımlar bağımsız ve ortalamaları sıfır olduğundan her çapraz terimin ortalaması sıfırdır; geriye ⟨r²⟩ = nℓ² kalır, her n'de ve kafeste de rastgele yönde de tam olarak. √n bu yüzden <strong>kök ortalama kare</strong> (RMS) uzaklıktır, ortalama uzaklık değil. Büyük n'de x ve y, varyansı nℓ²/2 olan bağımsız normal değişkenlere yaklaşır ve r'nin dağılımı Rayleigh'in 1880'de bulduğu biçimi alır. Bu dağılımın ortalaması √(πn)/2·ℓ ≈ 0.886·√n·ℓ, en olası değeri √(n/2)·ℓ ≈ 0.707·√n·ℓ'dir. Sıralama hep aynıdır: en olası < ortalama < RMS, çünkü kare alınınca uzaktaki yürüyüşçüler ortalamayı daha çok çeker. n = 100'de kesin ortalama uzaklık kafeste 8.866, rastgele yönde 8.868; Rayleigh sınırı 8.862, √n ise 10.",
      formula: "⟨r²⟩ = nℓ²  ·  f(r) = (2r/(nℓ²))·e<sup>−r²/(nℓ²)</sup>  ·  ⟨r⟩ ≈ (√(πn)/2)·ℓ",
      formulaNote:
        "f(r)·dr, büyük n'de r ile r + dr arasında bulunma olasılığıdır. ⟨r⟩ ≤ √⟨r²⟩ her dağılımda doğrudur; eşitlik ancak herkes aynı uzaklıktaysa olur.",
    },
    {
      heading: "Difüzyon: ⟨r²⟩ = 2dDt ve uzak mesafenin bedeli",
      body:
        "Adımlara fiziksel birim ver: her τ sürede ℓ uzunlukta bir adım. t = nτ anında ⟨r²⟩ = nℓ² = (ℓ²/τ)·t, yani uzaklığın karesi zamanla doğrusal büyür. d boyutta bu ⟨r²⟩ = 2dDt diye yazılır; <strong>difüzyon katsayısı</strong> D = ℓ²/(2dτ), birimi m²/s. Sayfanın düzleminde (d = 2) D = ℓ²/(4τ): ℓ = 1 µm, τ = 1 ms ile 2.5 × 10⁻¹⁰ m²/s. Tek tek yürüyüşçüler yerine yoğunluklarına bakınca aynı yasa bir kısmi diferansiyel denkleme dönüşür: ∂c/∂t = D∇²c, yani <strong>difüzyon</strong> (ısı) <strong>denklemi</strong>. Bir noktadan bırakılan damlanın çözümü, her eksende standart sapması √(2Dt) olan bir çan eğrisidir. Bedeli kareköktür: yayılma süresi uzaklığın karesiyle büyür. Suda küçük bir molekül için D ≈ 10⁻⁹ m²/s alırsan üç boyutta t = r²/(6D) ile 10 µm'lik bir hücreyi yaklaşık 0.02 saniyede geçer; 1 mm için yaklaşık 3 dakika, 1 m için yaklaşık 5 yıl gerekir. Büyük canlıların oksijeni bir dolaşım sistemiyle taşıması bu yüzdendir; difüzyon ancak kılcal damardan hücreye kalan son kısa yolda iş görür.",
      formula: "⟨r²⟩ = 2d·D·t  ·  D = ℓ²/(2dτ)  ·  ∂c/∂t = D∇²c",
      formulaNote:
        "d boyut sayısıdır: tek boyutta ⟨x²⟩ = 2Dt, düzlemde 4Dt, uzayda 6Dt. Uzaklığı 10 katına çıkarmak süreyi 100 katına çıkarır.",
    },
    {
      heading: "Kumarbazın iflası: kenarları olan bir yürüyüş",
      body:
        "Kumarbaz k lirayla başlar; her turda p olasılıkla 1 lira kazanır, q = 1 − p olasılıkla 1 lira kaybeder. 0'a inerse iflas eder, L'ye çıkarsa masadan kalkar. Bu, 0 ve L'de <strong>soğurucu engelleri</strong> olan tek boyutlu bir yürüyüştür. İflas olasılığı P<sub>k</sub>'yi bulmak için ilk tura bak: kumarbaz ya k + 1'e ya k − 1'e geçer ve oyun oradan yeni başlıyormuş gibi sürer. Böylece P<sub>k</sub> = p·P<sub>k+1</sub> + q·P<sub>k−1</sub> fark denklemi ve P<sub>0</sub> = 1, P<sub>L</sub> = 0 sınır koşulları çıkar: bir <strong>sınır değer problemi</strong>. p = 1/2'de P<sub>k</sub> iki komşusunun ortalamasıdır, yani k'nin doğrusal bir fonksiyonudur: 1 − k/L. p ≠ 1/2'de P<sub>k</sub> = λ<sup>k</sup> denemesi pλ² − λ + q = 0 verir; kökleri 1 ve r = q/p'dir. Ortalama süre aynı yöntemle, E<sub>k</sub> = 1 + p·E<sub>k+1</sub> + q·E<sub>k−1</sub> denkleminden bulunur; adil oyunda k(L − k), yani engeller arası uzaklığın karesiyle büyür: yine karekök yasası. Kasaya karşı oynayana iki kötü haber var: adil oyunda bile rakip sınırsız zenginse (L → ∞) iflas kesindir, ve tur başına küçük bir kasa avantajı iflas olasılığını belirgin biçimde büyütür.",
      formula: "P<sub>k</sub> = 1 − k/L  (p = ½)  ·  P<sub>k</sub> = (r<sup>k</sup> − r<sup>L</sup>)/(1 − r<sup>L</sup>), r = q/p  (p ≠ ½)",
      formulaNote:
        "P<sub>k</sub> iflas olasılığıdır. Ortalama süre adil oyunda k(L − k), p ≠ ½'de k/(q − p) − (L/(q − p))·(1 − r<sup>k</sup>)/(1 − r<sup>L</sup>); sayfanın kartları bu formülleri kullanır.",
    },
    {
      heading: "Pólya'nın teoremi: boyut neden her şeyi değiştirir?",
      body:
        "2m adımdan sonra yürüyüşçü yaklaşık √m yarıçaplı bir bölgeye yayılmıştır. d boyutta bu bölgede m<sup>d/2</sup> mertebesinde kafes noktası vardır; bu yüzden tam başlangıçta bulunma olasılığı u<sub>2m</sub> = P(S<sub>2m</sub> = 0) kabaca m<sup>−d/2</sup> ile azalır: büyük m'de tek boyutta 1/√(πm), düzlemde 1/(πm). Başlangıca beklenen dönüş sayısı bu olasılıkların toplamıdır. Tek boyutta Σ m<sup>−1/2</sup>, düzlemde harmonik seri Σ 1/m ıraksar; üç boyutta Σ m<sup>−3/2</sup> yakınsar. Ziyaret sayısını dönüş olasılığına yürüyüşün belleksizliği bağlar: her dönüşte yürüyüş sıfırdan başlar. Dönüş olasılığı F ise başlangıçta beklenen bulunma sayısı (ilk an dahil) u = 1 + F + F² + … = 1/(1 − F) olur. u sonsuzsa F = 1 ve yürüyüş <strong>yineleyen</strong>dir; u sonluysa F = 1 − 1/u < 1 ve yürüyüş <strong>geçici</strong>dir. Üç boyutlu kafeste Watson'ın değeri u = 1.516386 ile F = 0.3405 bulunur; dört boyutta F yalnızca 0.1932'dir. Düzlem kafesinde dönüş kesindir ama logaritma kadar yavaştır: N = 1000'de dönmeyenler hâlâ %32.2'dir. Yaklaşık formül π/(ln N + γ + ln 8) bunu %32.8 diye verir. Sık görülen kaba formül 1 − π/ln N, dönüş olasılığını N = 1000'de %54.5 diye verir; gerçek değer %67.8'dir.",
      formula: "F = 1 − 1/u  ·  u = Σ<sub>m≥0</sub> P(S<sub>2m</sub> = 0)  ·  P(S<sub>2m</sub> = 0) ∝ m<sup>−d/2</sup>",
      formulaNote:
        "1B ve 2B'de u = ∞, F = 1; 3B'de u = 1.516386, F ≈ 0.3405 (Watson 1939). Beklenen dönüş sayısı u − 1'dir: 3B'de 0.5164. γ ≈ 0.5772 Euler sabiti.",
    },
  ],
  lab: {
    intro:
      "Laboratuvarın üç sekmesi var ve her birinin kendi <strong>Tohum</strong> kutusu rastgele sayı üretecini başlatır; varsayılanlar hikâyedeki yılları anar: 1905 (Pearson ve Einstein), 1900 (Bachelier), 1921 (Pólya). <strong>Düzlemde</strong>: <strong>Adım modeli</strong> (kafes ya da rastgele yön), <strong>Parçacık sayısı</strong>, <strong>Adım sayısı N</strong>, üç hazır düğme, <strong>Adım hızı</strong> ve <strong>Yeniden başlat</strong>; <strong>Difüzyon</strong> panelinde <strong>Görünüm</strong> (parçacıklar ya da mürekkep damlası), <strong>Adım uzunluğu ℓ</strong> ve <strong>Adım süresi τ</strong>. <strong>Tek boyut</strong>: <strong>Sağa adım olasılığı p</strong> (kutuya 18/37 gibi kesir de yazılır), <strong>Yürüyüşçü sayısı M</strong>, <strong>Adım sayısı N</strong>, <strong>Soğurucu engeller: 0 ve L</strong> kutusu, <strong>Üst engel L</strong>, <strong>Başlangıç konumu k</strong> ve dört hazır düğme. <strong>Geri dönüş (Pólya)</strong>: <strong>Adım sayısı N</strong> ve <strong>Boyut başına yürüyüşçü M</strong> menüleri. Ölçüm kartları ölçüleni kesin kuramla karşılaştırır ve farkı standart hata (SE) cinsinden yazar; durum satırı farklar 2 SE içindeyse 'uyumlu', 3 SE içindeyse 'sınırda', daha büyükse 'uyumsuz' der. Sonuçlar yalnız tohuma ve ayarlara bağlıdır: hız, duraklatma ve <strong>Hemen tamamla</strong> sayıları değiştirmez. Aşağıdaki sayılar varsayılan tohumlarla çıkar; sekmenin <strong>Sıfırla</strong> düğmesi onları geri getirir, <strong>Yeni tohum</strong> ise tekrarlanamayan rastgele bir tohum seçer.",
    experiments: [
      {
        title: "Bulut ne kadar uzağa gider: √n mi, 0.886√n mi?",
        predict:
          "Varsayılan ayarda 1000 parçacık kafeste 100 adım atar ve kuram ⟨r²⟩ = 100 der. Kök ortalama kare uzaklık da ortalama uzaklık da 10 mu çıkar? Log–log eğim kaç olmalı? 10 000 adımda ortalama uzaklığın √n'ye oranı ne olur?",
        do: "Düzlemde sekmesinde <strong>Sıfırla</strong>'ya, sonra <strong>Hemen tamamla</strong>'ya bas; kartları ve durum satırını oku. Ardından <strong>N = 10 000</strong> düğmesine basıp yine <strong>Hemen tamamla</strong>'ya bas. Son olarak <strong>N = 100, rastgele yön</strong> düğmesini dene.",
        observe:
          "N = 100: ⟨r²⟩ = 97.2 (kuram 100, −0.89 SE), √⟨r²⟩ = 9.86, ortalama uzaklık 8.70; kesin kuram 8.87 (−1.13 SE) ve ⟨r⟩/√n = 0.870. Log–log eğim 0.999 ± 0.009; durum satırı 'Ölçüm kuramla uyumlu' der. N = 10 000'de ⟨r²⟩ = 9770, ortalama uzaklık 87.8 (kesin 88.6), ⟨r⟩/√n = 0.878, eğim 0.996 ± 0.003. Rastgele yönde N = 100: ⟨r²⟩ = 101.8, √⟨r²⟩ = 10.09, ortalama uzaklık 8.97 (kesin 8.87).",
        explain:
          "√n kök ortalama kare uzaklıktır; ortalama uzaklık onun yaklaşık √π/2 ≈ 0.886 katıdır. Ölçümler kuramdan şans payı kadar sapar: 1000 parçacıkta ⟨r²⟩'nin standart hatası √((n² − n)/M) ≈ 3.1'dir. Eğimin standart hatası, aynı parçacıkların bütün n'lerdeki ölçümleri birbirine bağlı olduğu için parçacıklar 20 gruba bölünüp her grup sırayla dışarıda bırakılarak (çakı bıçağı yöntemi) bulunur. Adım modeli ⟨r²⟩'yi değiştirmez; kesin ortalama uzaklık bile n = 100'de iki modelde on binde üçten az farklıdır.",
      },
      {
        title: "Mürekkep damlası: on kat uzağa yüz kat süre",
        predict:
          "ℓ = 1 µm ve τ = 1 ms ile düzlemde D = ℓ²/(4τ) kaç µm²/s olur? Kök ortalama kare yayılma 1 mm'ye ne zaman, 1 cm'ye ne zaman ulaşır? Adım uzunluğunu yarıya indirirsen 1 mm'lik süre kaç katına çıkar?",
        do: "Düzlemde sekmesinde <strong>Sıfırla</strong>'ya bas; Difüzyon panelinde <strong>Görünüm</strong>'ü <strong>Mürekkep damlası (yoğunluk)</strong> yap ve <strong>Hemen tamamla</strong>'ya bas. <strong>Difüzyon katsayısı D</strong> ve <strong>Kök ortalama kare yayılma 1 mm olana dek</strong> kartlarını oku. Sonra <strong>Adım uzunluğu ℓ</strong> kutusuna 0.5 yaz.",
        observe:
          "Kuram D = 250 µm²/s = 2.50×10⁻¹⁰ m²/s; t = 100 ms'de ölçülen D = 243 µm²/s. <strong>Kök ortalama kare yayılma 1 mm olana dek</strong> kartı 16.7 dk yazar; alt satırı 1 cm için 27.8 saat ve kuramsal √(4Dt) = 10.0 µm der. Ölçülen kök ortalama kare uzaklık 9.86 µm'dir. ℓ = 0.50 µm'de kuram D = 62.5 µm²/s'ye iner (ölçülen 60.7); 1 mm 66.7 dk'ya, 1 cm 4.63 güne çıkar. Mürekkep görünümünde ölçek sabittir: damla ilk adımlarda hızla, sonra giderek yavaşlayarak genişler.",
        explain:
          "Ölçülen D = ⟨r²⟩ℓ²/(4t) = 97.2 × (1 µm)²/(4 × 0.1 s) = 243 µm²/s; kuramdan %3'lük farkı, birinci deneydeki ⟨r²⟩ sapmasının aynısıdır. Süre t = r²/(4D)'dir: uzaklığı 10 katına çıkarınca süre 100 katına çıkar; ℓ yarıya inince D dörtte bire iner ve süre 4 kat uzar. ℓ ve τ yürüyüşü değiştirmez, yalnızca onu birimlerle okur; bu yüzden bu kaydırıcılar koşuyu baştan başlatmaz.",
      },
      {
        title: "Sürüklenme ve yayılma: iki standart hatalık bir uyarı",
        predict:
          "Kuram p = 0.5'te 100 adım sonra ortalama 0 ve varyans 4Np(1 − p) = 100, p = 0.6'da ortalama N(2p − 1) = 20 ve varyans 96 der. 100 adımda sürüklenme mi büyüktür, yayılma (σ) mı? Aynı tohumla iki koşu da 'uyumlu' çıkar mı?",
        do: "Tek boyut sekmesinde <strong>Sıfırla</strong>'ya (p = 0.5, 1000 yürüyüşçü, N = 100, tohum 1900) ve <strong>Hemen tamamla</strong>'ya bas. Sonra <strong>Sürüklenme: p = 0.6</strong> düğmesine basıp yine <strong>Hemen tamamla</strong>'ya bas. Son olarak <strong>Tohum</strong> kutusuna 1906 yazıp yine <strong>Hemen tamamla</strong>'ya bas.",
        observe:
          "p = 0.5: ortalama −0.53 (−1.68 SE), varyans 94.2 (kuram 100.0, −1.30 SE); durum satırı 'uyumlu' der. p = 0.6: ortalama 19.39 (kuram 20.00, −1.96 SE), varyans 87.3 (kuram 96.0, −2.05 SE) ve durum satırı 'sınırda' der. Sürüklenme ve yayılma kartı +20.0 · σ = 9.80 yazar. Tohum 1906 ile p = 0.6 koşusu ortalama 19.94 (−0.18 SE), varyans 100.4 (+1.03 SE) verir: 'uyumlu'.",
        explain:
          "Uyarı bir hata değil, dürüst bir dalgalanmadır. Sayfa aynı tohumla her p için aynı rastgele sayıları kullanır (sayı p'den küçükse adım sağa); p = 0.6 koşusu, p = 0.5 koşusunun biraz dar çıkan yayılımını miras alır. Tek bir z'nin ±2'yi aşması kabaca yirmi koşudan birinde, durum satırının baktığı iki z'den birinin aşması on koşudan birinde beklenir. 100 adımda sürüklenme (20), σ'nın (9.8) iki katıdır; sürüklenme n ile, σ √n ile büyüdüğü için ikisi 24. adımda eşitlenir.",
      },
      {
        title: "Döner mi, dönmez mi? Pólya'nın üç boyutu",
        predict:
          "1000 adımda başlangıca en az bir kez dönen yürüyüşçülerin oranı 1, 2 ve 3 boyutta kaçtır? Yürüyüşü on kat uzatmak 2B'de dönenleri %90'a taşır mı? Bir yürüyüşçü başlangıca ortalama kaç kez döner?",
        do: "Geri dönüş (Pólya) sekmesinde <strong>Sıfırla</strong>'ya (N = 1000, M = 2000, tohum 1921) ve <strong>Hemen tamamla</strong>'ya bas; üç kartı, <strong>Yürüyüşçü başına ortalamalar</strong> tablosunu ve durum satırını oku. Sonra <strong>Adım sayısı N</strong> menüsünden 10 000'i seçip yine <strong>Hemen tamamla</strong>'ya bas.",
        observe:
          "N = 1000: 1957/2000 = 97.85 % (kuram 97.48 %), 1377/2000 = 68.85 % (67.82 %), 658/2000 = 32.90 % (33.15 %); kuramdan en büyük sapma 1.06 SE, uyumlu. 2B kartının alt satırı yaklaşık formülün 67.2 %, kaba 1 − π/ln N'nin 54.5 % verdiğini yazar. Tabloda yürüyüşçü başına dönüş sayısı 24.151, 2.099 ve 0.502 (kuram 24.250, 2.045, 0.496); farklı nokta sayısı 50.1, 363.5 ve 678.9. N = 10 000'de oranlar 99.25 %, 74.85 % ve 34.10 % (kuram 99.20 %, 73.87 %, 33.77 %).",
        explain:
          "Tek boyutta dönmeyenler 1/√N gibi, düzlemde yalnızca 1/ln N gibi azalır; üç boyutta oran 0.3405'te durur. On kat uzun yürüyüş 2B'de dönenleri yalnızca 6 puan artırır; durum satırına göre %90 için yaklaşık 3×10¹² adım gerekir. 3B'de ortalama dönüş sayısı 0.516'ya yakınsar: toplam sonlu olduğu için bazı yürüyüşçüler hiç dönmez. 3B yürüyüşçü 1000 adımda yaklaşık 679 farklı noktaya uğrar; adımlarının yaklaşık üçte ikisi yeni bir yere çıkar.",
      },
    ],
  },
  wow: [
    {
      title: "Kesin döner, ama ortalama dönüş süresi sonsuz",
      body:
        "Tek boyutlu yürüyüşçülerin yarısı başlangıca ilk iki adımda döner: biri sağa, biri sola. Pólya'ya göre geri kalanlar da er geç döner; ama 1000 adımda dönmemiş olanlar hâlâ %2.5'tir ve bu pay yalnızca 1/√N gibi azalır. O kadar yavaş azalır ki dönüş kesin olduğu hâlde ortalama dönüş süresi sonsuzdur. Düzlemde durum daha çarpıcıdır: dönenlerin oranı 1000 adımda %67.8, 10 000 adımda %73.9'dur; %90'a varmak için yaklaşık 3×10¹² adım gerekir, saniyede bir adımla yaklaşık 100 bin yıl.",
    },
    {
      title: "1656: Pascal'ın üç zarı ve 1157'ye 1",
      body:
        "Kumarbazın iflası olasılık kuramının en eski problemlerindendir: ilk izi Blaise Pascal'ın 1656'da Pierre de Fermat'ya yazdığı bir mektuptadır. Christiaan Huygens 1657'deki <em>Şans Oyunlarında Akıl Yürütme Üzerine</em> kitabında soruyu şöyle sordu: iki oyuncu üç zar atar; 11 gelirse birinci, 14 gelirse ikinci oyuncu ötekinden bir puan alır; ikisi de 12 puanla başlar ve puanı sıfıra inen kaybeder. Üç zarla 11, 27 farklı biçimde, 14 ise 15 biçimde gelir. Oyunu yalnızca bu iki sonuç ilerlettiği için iflas formülü kazanma şanslarının oranını (27/15)<sup>12</sup> = (9/5)<sup>12</sup> ≈ 1157 olarak verir: her atışta 9'a 5 üstün olan oyuncu, 12 puanlık mücadelede 1157'ye 1 favoridir.",
    },
    {
      title: "Adil oyunda bile biri hep önde",
      body:
        "İki kişi bir yıl boyunca saniyede bir yazı tura atsın ve her atışta bir lira el değiştirsin. Sezgi liderliğin sık sık el değiştirmesini, her oyuncunun yılın yarısı kadar önde olmasını bekler. Oysa <strong>arksinüs yasasına</strong> göre önde geçen sürenin payı en çok uçlarda yoğunlaşır. Kai Lai Chung ile William Feller'in 1949'daki bir makalesinde verdiği örneğe göre yirmi oyundan birinde şanslı taraf 364 gün 10 saatten fazla önde kalır. Liderlik ancak yürüyüş sıfırdan geçince el değiştirir ve N atışta sıfıra dönüşlerin sayısı yalnızca √N mertebesindedir.",
    },
  ],
  worked: {
    title: "Rulette iflas: kasanın küçük avantajı",
    prompt:
      "Avrupa ruletinde 37 cep vardır, 18'i kırmızı. Kırmızıya 1 lira yatıran oyuncu p = 18/37 olasılıkla 1 lira kazanır, aksi hâlde kaybeder. 10 lirayla oturup parası 20 liraya çıkınca kalkacak bir oyuncunun iflas olasılığını ve oyunun ortalama süresini bul. Sonucu adil bir oyunla (p = 1/2) ve sayfanın Rulet hazır ayarıyla karşılaştır.",
    steps: [
      "Modeli kur: servet k, 0 ve L = 20'de soğurucu engelleri olan bir yürüyüştür. İlk turdan sonra oyun k + 1'den ya da k − 1'den yeni başlıyormuş gibi sürer: P<sub>k</sub> = p·P<sub>k+1</sub> + q·P<sub>k−1</sub>, P<sub>0</sub> = 1, P<sub>20</sub> = 0; q = 19/37.",
      "Adil oyunda (p = q = ½) P<sub>k</sub> komşularının ortalamasıdır, dolayısıyla doğrusaldır: P<sub>k</sub> = 1 − k/L. k = 10'da iflas 0.500, ortalama süre k(L − k) = 100 tur. Sayfada <strong>İflas: L = 10, k = 3</strong> düğmesiyle dene: kuram 1 − 3/10 = 0.700 ve 21 tur; tohum 1900 ile 1000 yürüyüşçüden 719'u iflas eder (+1.31 SE), ortalama süre 20.29 tur (−1.15 SE).",
      "p ≠ ½: P<sub>k</sub> = λ<sup>k</sup> denemesi pλ² − λ + q = 0 denklemini verir; kökler 1 ve r = q/p = 19/18 ≈ 1.0556. Genel çözüm A + B·r<sup>k</sup>'dir; iki sınır koşulu A ile B'yi belirler ve P<sub>k</sub> = (r<sup>k</sup> − r<sup>L</sup>)/(1 − r<sup>L</sup>) çıkar.",
      "Sayıları koy: r<sup>10</sup> = (19/18)<sup>10</sup> ≈ 1.7172 ve r<sup>20</sup> ≈ 2.9486; P<sub>10</sub> = (1.7172 − 2.9486)/(1 − 2.9486) ≈ 0.632. Ortalama süre E<sub>k</sub> = k/(q − p) − (L/(q − p))·(1 − P<sub>k</sub>) formülünden, q − p = 1/37 ile: E<sub>10</sub> = 370 − 740 × 0.368 ≈ 97.7 tur.",
      "Sayfada dene: Tek boyut sekmesinde <strong>Rulet: p = 18/37</strong> düğmesine (k = 10, L = 20) ve <strong>Hemen tamamla</strong>'ya bas. Tohum 1900 ile kartlar 652/1000 = 0.652 (kuram 0.632, +1.31 SE) ve ortalama süre 94.9 tur (kuram 97.7, −1.18 SE) yazar; durum satırı adil oyunda iflasın 0.500, sürenin 100 tur olacağını ekler.",
    ],
    result:
      "k = 10 ve hedef 20 iken iflas olasılığı adil yürüyüşte %50, bu modelde yaklaşık %63,2’dir. Beklenen oyun süresi ise 100 turdan yaklaşık 97,7 tura iner. Ortalama sürenin neredeyse değişmemesi sonucun aynı sıklıkta geldiğini göstermez. Tohum 1900 ile 1.000 denemenin 652’sinin iflasla bitmesi, kuramsal olasılık ile deney sıklığını karşılaştırmaya yarar.",
  },
  misconceptions: [
    {
      myth: "Rastgele yürüyüşçü attığı adım sayısıyla orantılı uzaklaşır: 100 adımda yaklaşık 100 adım öteye gider.",
      truth:
        "Adımlar birbirini kısmen götürür; uzaklığın karesinin ortalaması n'dir, uzaklığın kendisi √n mertebesinde kalır. 100 adımda yaklaşık 10, 10 000 adımda yaklaşık 100 adım ötededir. Sayfada N = 10 000 düğmesiyle dene: 1000 parçacığın kök ortalama kare uzaklığı 98.8 çıkar.",
    },
    {
      myth: "√n, yürüyüşçülerin ortalama uzaklığıdır.",
      truth:
        "√n kök ortalama kare (RMS) uzaklıktır: önce karelerin ortalaması, sonra karekök. Ortalama uzaklık ondan küçüktür, büyük n'de √(πn)/2 ≈ 0.886·√n. Varsayılan ayarda ortalama uzaklık 8.70 ölçülür, kesin kuram 8.87'dir; ölçümü √n = 10 ile karşılaştırmak, iyi bir deneyi yanlış kuram yüzünden 'uyumsuz' ilan etmek olurdu.",
    },
    {
      myth: "Adil bir oyunda uzun vadede başa baş kalırsın.",
      truth:
        "Adil oyunda beklenen kazanç sıfırdır, ama tek bir oyuncunun serveti √n ile savrulur ve 0'a değince oyun biter. Rakibin parası seninkinin üç katıysa (k = 25, L = 100) iflas olasılığın 1 − k/L = 0.75'tir. Sınırsız zengin bir kasaya karşı adil oyunda iflas zaten kesindir, çünkü tek boyutlu yürüyüş her noktaya er geç uğrar; beklenen süre ise sonsuzdur. Kasanın küçük avantajı bu süreyi sonlu kılar.",
    },
    {
      myth: "Yürüyüşçü uzun süre sağa gittiyse artık sola dönmesi 'gerekir'; şans kendini dengeler.",
      truth:
        "Adımlar bağımsızdır: yürüyüş oraya nasıl geldiğini hatırlamaz (<strong>Markov özelliği</strong>). p = 1/2'de gelecekteki ortalama konum, geçmiş ne olursa olsun bugünkü konumdur. 'Denge' eski sapmaların silinmesiyle değil, yeni adımların onları oran olarak küçültmesiyle gelir: sapma √n ile büyür ama n'ye oranı 1/√n ile söner. Bachelier'nin fiyat modelinde de yolun geçmişi yönünü haber vermez.",
    },
  ],
  glossary: [
    { term: "Rastgele yürüyüş", definition: "Her adımı öncekilerden bağımsız olarak rastgele seçilen adımların toplamıyla oluşan yol; n adım sonraki konum S<sub>n</sub> = X<sub>1</sub> + … + X<sub>n</sub>." },
    { term: "Kök ortalama kare (RMS) uzaklık", definition: "Uzaklığın karesinin ortalamasının karekökü, √⟨r²⟩; rastgele yürüyüşte tam √n·ℓ'dir ve ortalama uzaklıktan büyüktür." },
    { term: "Rayleigh dağılımı", definition: "Bağımsız ve eşit varyanslı iki normal bileşeni olan bir vektörün boyunun dağılımı; düzlem yürüyüşünde büyük n'de f(r) = (2r/n)·e<sup>−r²/n</sup>." },
    { term: "Difüzyon katsayısı (D)", definition: "Yayılmanın hızını ölçen sabit, ⟨r²⟩ = 2dDt; birimi m²/s, sabit adımlı modelde D = ℓ²/(2dτ)." },
    { term: "Soğurucu engel", definition: "Değen yürüyüşçünün orada kalıp yürüyüşünü bitirdiği sınır; kumarbazın iflasında 0 ve L." },
    { term: "Kasa avantajı", definition: "Bir bahiste oyuncunun tur başına beklenen kaybının yatırılan miktara oranı; Avrupa ruletinde renk bahsi için 1/37 ≈ %2.7." },
    { term: "Yineleyen ve geçici yürüyüş", definition: "Başlangıca olasılık 1 ile dönen yürüyüş yineleyen (recurrent), hiç dönmeme olasılığı sıfırdan büyük olan yürüyüş geçicidir (transient)." },
    { term: "Markov özelliği", definition: "Geleceğin geçmişe değil yalnızca bugünkü duruma bağlı olması; rastgele yürüyüşte bir sonraki adım, yürüyüşçünün oraya nasıl geldiğini bilmez." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede rastgele yürüyüş bir yazı tura oyunudur; üniversitede bir kuramın kapısı. <strong>Olasılık Kuramı</strong> dersinde onu bağımsız rastgele değişkenlerin toplamı olarak ele alır, büyük sayılar yasası ve merkezi limit teoremiyle limitini bulursun; kumarbazın iflasındaki 'ilk adıma bak' yöntemi, koşullu beklenen değerin en verimli uygulamalarındandır. <strong>Stokastik Süreçler</strong>'de yürüyüş bir <strong>Markov zinciridir</strong>: yineleme ve geçicilik, <strong>ilk geçiş süreleri</strong> ve durağan dağılımlar orada genel bir dille işlenir. Pólya teoreminin zarif bir kanıtı yürüyüşü bir elektrik devresine çevirir: her kafes kenarına 1 ohm'luk bir direnç koy; başlangıçtan sonsuza giden toplam direnç düzlemde sonsuz, uzayda sonludur ve yürüyüşün dönüp dönmeyeceğini tam bu belirler. Bu kanıtın anahtarı, devre kuramındaki Rayleigh'in kısayol yöntemidir: aynı Rayleigh. Adım boyu √n ölçeklemesiyle küçültülen yürüyüş, <strong>Brown hareketine</strong>, matematikçilerin <strong>Wiener süreci</strong> dediği sürekli nesneye yakınsar (Donsker teoremi).",
      "<strong>İstatistiksel Fizik</strong> ve kısmi diferansiyel denklemler derslerinde aynı nesne <strong>difüzyon (ısı) denklemi</strong> olarak karşına çıkar: Einstein ilişkisi D'yi sıcaklığa ve sürtünmeye bağlar, Fokker–Planck denklemi sürüklenmeli yürüyüşü anlatır. Kendini kesmeyen yürüyüşler polimer zincirlerinin modelidir: ideal bir zincirin boyu √N ile büyürken, kendi üstünden geçemeyen bir zincirinki üç boyutta yaklaşık N<sup>0.588</sup> ile büyür; Paul Flory'nin bu üs için bulduğu 3/5 yaklaşımı, 1974 Nobel Kimya Ödülü'ne konu olan polimer kuramının bir parçasıdır. <strong>Finans Matematiği</strong>'nde Bachelier'nin yürüyüşü <strong>Itô hesabıyla</strong> stokastik diferansiyel denklemlere dönüşür; fiyatın logaritmasının yürüdüğü biçimi (geometrik Brown hareketi), 1973'teki Black–Scholes opsiyon fiyatlama formülünün temelidir.",
    ],
    topics: [
      "Markov zincirleri",
      "Brown hareketi ve Wiener süreci",
      "Difüzyon (ısı) denklemi",
      "Itô hesabı ve stokastik diferansiyel denklemler",
      "İlk geçiş süreleri",
      "Yürüyüşler ve elektrik devreleri",
      "Kendini kesmeyen yürüyüşler ve polimerler",
    ],
  },
  quiz: [
    {
      question:
        "Sayfanın varsayılan difüzyon ayarında (D = 250 µm²/s) bir mürekkep damlasının kök ortalama kare yayılması 1 mm'ye 16.7 dakikada ulaşıyor. 1 cm'ye yaklaşık ne zaman ulaşır?",
      options: ["167 dakikada (10 kat)", "Yaklaşık 53 dakikada (√10 kat)", "27.8 saatte (100 kat)", "116 günde (10 000 kat)"],
      answer: 2,
      explanation:
        "Difüzyonda uzaklığın karesi zamanla doğrusal büyür: t = r²/(4D). Uzaklık 10 katına çıkınca süre 10² = 100 katına çıkar: 16.7 dk × 100 = 1670 dk ≈ 27.8 saat. Sayfanın kartı alt satırda tam bu değeri yazar. Uzun mesafede difüzyon bu kadar yavaş olduğu için büyük canlılar da odalar da taşıma işini akışa bırakır.",
    },
    {
      question:
        "Adil bir yazı tura oyununda (p = 1/2) 30 liran, rakibinin 70 lirası var; her atışta 1 lira el değiştiriyor ve biri iflas edene dek oynuyorsunuz. Senin iflas etme olasılığın kaçtır?",
      options: ["0.3", "0.5", "0.7", "1.0"],
      answer: 2,
      explanation:
        "Toplam para L = 100, senin başlangıcın k = 30: P(iflas) = 1 − k/L = 0.7. Kısa yol: oyun adil olduğu için servetinin beklenen değeri hep 30 kalır; oyun sonunda servet ya 100 ya 0'dır, öyleyse 100·P(kazanma) = 30 ve P(kazanma) = 0.3. Sayfada İflas düğmesi aynı oranı L = 10, k = 3 ile sınar: kuram 0.700.",
    },
    {
      question:
        "Pólya'nın teoremine göre kafes üzerindeki basit rastgele yürüyüş hangi boyutlarda başlangıca olasılık 1 ile döner ve nedeni nedir?",
      options: [
        "Yalnız 1 boyutta; düzlemde yollar çok fazla dallandığı için",
        "1 ve 2 boyutta; çünkü başlangıca beklenen dönüş sayısı bu boyutlarda sonsuzdur",
        "Bütün boyutlarda; yeterince beklenirse her yürüyüşçü döner",
        "Hiçbir boyutta; olasılık her zaman 1'den küçüktür",
      ],
      answer: 1,
      explanation:
        "2m adımda başlangıçta bulunma olasılığı kabaca m<sup>−d/2</sup> ile azalır. Bu olasılıkların toplamı, yani beklenen dönüş sayısı, 1B'de (Σ m<sup>−1/2</sup>) ve 2B'de (Σ 1/m) ıraksar, 3B'de (Σ m<sup>−3/2</sup>) yakınsar. Her dönüşte yürüyüş sıfırdan başladığı için dönüş sayısı ancak dönüş olasılığı 1 ise sonsuz olabilir. 3B'de sınır 0.3405'tir. Sayfada N = 10 000'de 3B kartının ölçüleni 34.10 %, kuramı 33.77 %'dir; oran sınıra yaklaşır, onu aşan ölçüm şans payıdır.",
    },
  ],
  next: [
    { href: "normal-dagilim.html", title: "Normal Dağılım", why: "Galton tahtasındaki her top tek boyutlu bir rastgele yürüyüştür. Konum dağılımının neden çan eğrisine yaklaştığını merkezi limit teoremiyle, standart hatanın √n bedelini de güven aralıklarıyla gör." },
    { href: "ideal-gaz.html", title: "İdeal Gaz", why: "Gerçek bir rastgele yürüyüşçü: çarpışa çarpışa zikzak çizen bir gaz molekülü. Ortalama serbest yolu ve hız dağılımını sert disk simülasyonunda ölç." },
    { href: "dogal-secilim.html", title: "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı", why: "Seçilim baskısı sıfırken bir özelliğin oranı soğurucu engelleri olan bir yürüyüş gibi savrulur ve sonunda 0'da ya da 1'de takılır: genetik sürüklenme. Küçük popülasyonda bunu izle." },
    { href: "pi-yaklasimi.html", title: "π Yaklaşımı", why: "Rastgele noktalarla π'yi ölçen Monte Carlo yönteminde hata 1/√N ile küçülür: √N yasasının öbür yüzü. Bu yavaş hızı Arşimet'in çokgenleri ve sonsuz serilerle aynı grafikte yarıştır." },
  ],
  sources: [
    { title: "Feynman Lectures · Cilt I, Bölüm 6: Probability", url: "https://www.feynmanlectures.caltech.edu/I_06.html", note: "6-3 'The random walk' kısmı: N adımda kök ortalama kare uzaklığın √N olduğunu çapraz terimlerin ortalamada sıfırlanmasıyla gösterir (İngilizce)." },
    { title: "Wikipedia · Random walk", url: "https://en.wikipedia.org/wiki/Random_walk", note: "Kafes yürüyüşleri, Pearson'ın 1905 mektubu, Pólya'nın yineleme teoremi, Kakutani'ye atfedilen söz, Rayleigh dağılımı ve uygulamalar (İngilizce)." },
    { title: "Wikipedia · Gambler's ruin", url: "https://en.wikipedia.org/wiki/Gambler%27s_ruin", note: "İflas olasılığının fark denklemiyle çözümü, Pascal'ın 1656 mektubu ve Huygens'in 1657 kitabındaki üç zarlı problem (İngilizce)." },
    { title: "MathWorld · Pólya's Random Walk Constants", url: "https://mathworld.wolfram.com/PolyasRandomWalkConstants.html", note: "Pólya'nın 1921 teoremi, 3B dönme olasılığı 0.340537 ve Watson'ın 1939 integrali; 4 ile 8 boyut arası değerler (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
