window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["alternatif-akim"] = {
  "slug": "alternatif-akim",
  "title": "Alternatif Akım: Fazörler, Rezonans ve Güç",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir gerilim tepesine işaret koy. Direnç, bobin ve kondansatör için akımın tepesini bulup aradaki süreyi ölç.",
  "hook": "Gerilim tepedeyken akım nasıl sıfır olabilir? Ekrana aynı anda iki iz düşüyor. Gerilimin tepesine dik bir çizgi çizdin. Akım çizgisi de o anda tepeye geliyorsa bir direnç, sıfırdan geçiyorsa bir bobin ya da kondansatör düşünülebilir. İkisini nasıl ayırırsın?",
  "predict": "Gerilimin ilk tepesinde akım tepeye mi, sıfıra mı ulaşacak? İki tepe arasında kaç milisaniye var?",
  "transfer": {
    "prompt": "Bir ölçümde akım gerilimin 2,5 ms gerisinde. Frekans 100 Hz. Bu kayıt 50 Hz’de 5 ms geride kalan akımla aynı faz farkını gösterebilir mi?",
    "answer": "100 Hz’de dönem 10 ms, gecikme 2,5/10 = 1/4 dönem. 50 Hz’de de 5/20 = 1/4 dönem. İki kayıt 90° gecikmeyi farklı sürelerle gösterir."
  },
  "bigIdea": "Aynı sıklıkta yinelenen iki büyüklüğün tepeleri farklı zamanlarda görülebilir. Faz farkı bu kaymanın bir dönemin ne kadarını kapladığını açıyla anlatır. Güç hesabında iki büyüklüğü aynı anda okumak gerekir.",
  "moments": {
    "İdeal bobin": {
      "at": 250,
      "question": "Sarı nokta tepedeyken turkuaz nokta sıfırdan hangi yönde geçiyor? Bu anda akım mı, değişim hızı mı en büyük?",
      "description": "5 ms’de gerilim kendi tepe değerinde, akım aşağıdan yukarıya doğru sıfırdan geçiyor. Turkuaz izin bu noktadaki eğimi en büyük pozitif değerinde."
    },
    "Direnç": {
      "at": 250,
      "question": "Beyaz çizginin iki eğriyi kestiği yerleri karşılaştır. Tepeler arasındaki süreyi ve faz farkını nasıl okursun?",
      "description": "İki iz de 5 ms çizgisinde kendi tepe değerine ulaşıyor. Aralarındaki süre 0 ms, faz farkı 0°."
    }
  },
  "story": [
    "Eylül 1882'de Thomas Edison'un New York'taki Pearl Street santrali 110 voltluk doğru akımla ilk müşterilerinin 400 lambasını yakmaya başladı. Sistem iyi çalışıyordu ama uzağa gidemiyordu: bu kadar düşük gerilimle bir santral ancak bir buçuk kilometre kadar ötedeki evlere yetişebiliyordu. Aynı gücü düşük gerilimle taşımak büyük akım demektir ve tellerde ısıya giden güç akımın karesiyle büyür (<em>I²R</em>): gerilimi on katına çıkarırsan aynı güç için akım onda bire, aynı teldeki kayıp yüzde bire iner. Çare gerilimi yolda yükseltip evde düşürmekti; bunu yapan alet, <strong>transformatör</strong>, yalnızca değişen akımla çalışır. 1885'te Budapeşte'deki ulusal sergide Ganz fabrikasının üç mühendisi, Zipernowsky, Bláthy ve Déri, kapalı demir çekirdekli transformatörlerini tanıttı. Edison'un şirketi bu transformatörün patent opsiyonunu bile almıştı; 1886'da mühendis Frank Sprague'in şirket için yazdığı gizli bir rapor alternatif akıma geçmeyi önerdi, ama Edison karşı çıktı. Mart 1886'da William Stanley, George Westinghouse'un desteğiyle Massachusetts'in Great Barrington kasabasında sokaktaki 500 voltu dükkânlarda 100 volta indiren bir gösteri şebekesi kurdu. Temmuz 1888'de Westinghouse, Nikola Tesla'nın çok fazlı indüksiyon motoru patentlerinin lisansını aldı: artık ışığın yanında motor da alternatif akımla dönebilecekti.",
    "Ardından tarihe 'akımlar savaşı' diye geçen kavga başladı. Temmuz 1888'de mühendis Harold Brown, alternatif akımın daha ölümcül olduğunu göstermek için Columbia Koleji'nde seyirci önünde köpekleri elektrikle öldürdü; Edison'un West Orange laboratuvarı ona yer, alet ve bir asistan, Arthur Kennelly'yi verdi. 6 Ağustos 1890'da New York eyaletinde dünyanın ilk elektrikli sandalye infazı yapıldı. Akımı, rakip şirketlerin el altından edindiği Westinghouse jeneratörleri sağladı; mahkûmun temyiz masraflarını ise infazı durdurmak isteyen Westinghouse ödemişti. Sık anlatılan bir hikâyeye göre Edison 1903'te Topsy adlı bir fili de aynı amaçla öldürtmüştür. Kayıtlar bunu desteklemez: fili Coney Island'daki Luna Park'ın sahipleri öldürttü, Edison oraya hiç gitmedi ve olay savaşın bitişinden on yıl sonra yaşandı; Edison'un film şirketinden bir ekip yalnızca çekim yaptı. Savaşı bir birleşme ve sahadaki sonuçlar bitirdi. 1892'de Edison'un adını taşıyan şirket rakibi Thomson-Houston ile birleşip General Electric oldu ve alternatif akım satmaya başladı; Westinghouse 1893 Chicago Dünya Fuarı'nın elektriğini alternatif akımla sağladı. Niagara Şelalesi'ndeki santral Westinghouse'un 25 hertzlik jeneratörleriyle 25 Ağustos 1895'te devreye girdi; gerilimi 20 000 volta yükseltilen enerji Buffalo'ya kadar taşındı. 1908'de Edison'un, Stanley'nin oğluna 'Babana yanıldığımı söyle' dediği aktarılır.",
    "Bir mühendise bir saniyelik akım kaydını verdiğini düşün. Yalnızca iki sayı seçse, kararlı bir sinüs dalgasını aynı frekansta yeniden çizebilir mi? Bir sayı dalganın tepe değerini, öteki başlangıç açısını anlatırsa evet. 1893’te Arthur Kennelly ve Charles Proteus Steinmetz’in ayrı çalışmalarla geliştirdikleri hesap yönteminde bu iki özellik tek bir karmaşık sayı içinde yer buldu. Steinmetz’in Chicago’daki Uluslararası Elektrik Kongresi’nde sunduğu yaklaşım, devredeki akım ve gerilimleri aynı hızla dönen oklarla düşünmeye imkân veriyordu. Bugün bu oklara <strong>fazör</strong> diyoruz. Akımın simgesi i olduğu için elektrik mühendisleri sanal birimi j ile yazar. Laboratuvarda <strong>Kuram (fazör)</strong> sütunundaki sonuçlarla sayısal benzetimin ölçtüğü son çevrimi karşılaştırabilirsin."
  ],
  "core": [
    {
      "heading": "Bir dalganın etkisini ölç",
      "body": "Sinüs biçimli gerilimin bir dönemlik ortalaması sıfır olsa da bağlandığı direnç ısınır. <strong>Etkin gerilim</strong>, aynı dirençte aynı ortalama gücü verecek sabit gerilimin değeridir.",
      "formula": "V<sub>rms</sub> = √⟨v²⟩ = V<sub>0</sub>/√2,  P = V<sub>rms</sub>²/R (yalnız direnç)",
      "formulaNote": "⟨ ⟩ bir periyot boyunca ortalamadır. 230 V × √2 ≈ 325 V: prizdeki gerilimin tepe değeri.",
      "advancedFormula": true,
      "more": "Etkin değer: prizdeki 230 voltun tepesi 325 volttur",
      "further": [
        "Prizdeki gerilim saniyede 50 tam çevrimle +325 V ile −325 V arasında gidip gelir; bir periyotluk ortalaması sıfırdır, yani ısıtma hakkında hiçbir şey söylemez. Isıtmayı belirleyen ortalama <em>güçtür</em>: dirençte anlık güç v²/R'dir ve sin²'nin bir periyot boyunca ortalaması ½'dir, çünkü sin² ωt = (1 − cos 2ωt)/2. Demek ki tepe değeri V₀ olan bir sinüs, aynı dirençte V₀/√2 değerindeki doğru gerilimle aynı ısıyı üretir. Bu sayıya <strong>etkin değer</strong> (rms, kareler ortalamasının karekökü) denir; prizdeki 230 V bir etkin değerdir. Aynı özdeşlik bir şey daha söyler: dirence giden güç 2f frekansıyla nabız atar, 50 Hz'lik prizde saniyede 100 kez sıfıra iner. Sayfada Genlik V₀ = 10.0 V bir tepe değeridir, kaynağın etkin gerilimi 7.071 V'tur ve tablodaki bütün akım ve gerilimler etkindir. Devre menüsünden Yalnız R'yi seçersen 10 Ω'luk direnç her frekansta 7.071² / 10 = 5.000 W harcar."
      ]
    },
    {
      "heading": "İki farklı sıfır geçişi",
      "body": "İdeal bobin üzerindeki gerilim akımın değişim hızıyla orantılıdır. Sinüs biçimli akım sıfırı yukarı doğru geçerken en hızlı artar. Sıfırı aşağı doğru geçerken gerilim bu kez negatif tepeye iner.",
      "formula": "X<sub>L</sub> = ωL,  X<sub>C</sub> = 1/(ωC),  ω = 2πf",
      "formulaNote": "Atölye 400 Hz’de açılır. Bu kez bobinin tepkinliği 25,13 Ω ve kondansatörünki 39,79 Ω. Frekansı artırınca ilki büyürken ikincisi küçülür. Eşitlendikleri frekansı bulabilir misin?",
      "advancedFormula": true,
      "more": "Akım sıfırken bobinde nasıl gerilim olur?",
      "further": [
        "Turkuaz eğriyi, yukarı doğru en hızlı geçtiği yerde durdur. Akım orada sıfır, eğimi ise en büyük değerinde. İdeal bobinin gerilimi bu eğimle orantılıdır. <em>v<sub>L</sub> = L·di/dt</em> bağıntısındaki türev, akımın o anda ne kadar hızlı değiştiğini verir. Akım tepeye vardığında eğim sıfır olur. Bu iki anı ayıran çeyrek tur 50 Hz’de 5 ms sürer. Kondansatördeyse gerilim birikmiş yüke bağlıdır. Akım yük ekledikçe gerilim artar, akım yön değiştirdiğinde azalmaya başlar. Bu yüzden aynı sinüzoidal akımı taşıyan bobinle kondansatörün gerilimleri yarım tur arayla tepeye çıkar. İki elemanın gerilim genliğini akım genliğine böldüğünde, ohm cinsinden birer <strong>tepkinlik</strong> elde edersin. Bunlar eşit olduğunda iki gerilimin her andaki toplamı sıfır olur."
      ]
    },
    {
      "heading": "Aynı saati kullanan oklar",
      "body": "İki dalgayı aynı hızla dönen iki okun gölgesi gibi düşün. Biri ötekinden çeyrek tur gerideyse aralarında 90° vardır. Bu okları toplarken önce doğrultularını hesaba katarsın.",
      "formula": "Z = R + j(ωL − 1/(ωC)),  |Z| = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²),  tan φ = (X<sub>L</sub> − X<sub>C</sub>)/R",
      "formulaNote": "Varsayılan ayarda |Z| = 17.74 Ω ve φ = −55.69°: kondansatör baskın, akım ileride. Sayfanın işaret kuralı φ = atan2(X<sub>L</sub> − X<sub>C</sub>, R): eksi φ kapasitif (akım önde), artı φ indüktif (akım geride) devre demektir.",
      "advancedFormula": true,
      "more": "Fazörler: türevi çarpmaya çeviren hile",
      "further": [
        "Doğrusal bir devrede, kararlı durumda, her akım ve gerilim kaynakla aynı frekansta salınır; bir sinüsü tanımlamak için genliği ve fazı yeter. Bu yüzden her sinüsü ω hızıyla dönen bir ok, yani karmaşık bir sayı olarak yazarız: v(t) = Im(<span class=hat>V</span>·e<sup>jωt</sup>). e<sup>jωt</sup>'nin türevini almak onu jω ile çarpmaktır ve j ile çarpmak 90° döndürmektir. Böylece bobin için <span class=hat>V</span><sub>L</sub> = jωL·Î, kondansatör için <span class=hat>V</span><sub>C</sub> = −j·Î/(ωC) olur ve diferansiyel denklem cebire döner: <span class=hat>V</span> = Î·Z. |Z| gerilim genliğinin akım genliğine oranını, Z'nin açısı φ ise gerilimin akımdan ne kadar önde olduğunu verir. Sayfadaki fazör diyagramı bu toplamı çizer: V<sub>R</sub> akımla aynı yönde, V<sub>L</sub> 90° önde, V<sub>C</sub> 90° geride; V<sub>R</sub>'nin ucundan V'nin ucuna giden kesikli çizgi V<sub>L</sub> + V<sub>C</sub> toplamıdır, yani üç ok uç uca eklenince kaynak fazörü V çıkar. Açı ortalama gücü de belirler: P = V<sub>rms</sub>I<sub>rms</sub>·cos φ. <strong>Güç çarpanı</strong> cos φ = R/|Z| varsayılan ayarda 0.5636'dır: kaynak 2.818 VA'lik görünür güç taşır ama yalnızca 1.588 W'ı dirençte ısıya döner.",
        "<strong>100 hertzde bir seri RLC devresi</strong>",
        "100 Hz frekanslı kaynağın gerilim genliği 10 V. Seri devrede direnç 10 Ω, indüktans 100 mH ve sığa 10 µF. İlk tepeye gerilim mi akım mı ulaşır? Tepkinlikleri ve empedansı kullanarak faz açısını, etkin akımı, kondansatör gerilimini ve ortalama gücü bul. Ardından rezonans frekansını, kalite çarpanını ve zaman sabitini hesapla.",
        "Açısal frekans ve tepkinlikler: ω = 2π × 100 Hz = 628.3 rad/s. X<sub>L</sub> = ωL = 628.3 rad/s × 0.100 H = 62.83 Ω; X<sub>C</sub> = 1/(ωC) = 1/(628.3 rad/s × 10.0×10⁻⁶ F) = 159.2 Ω. Birim denetimi: H = V·s/A olduğundan (1/s)·H = V/A = Ω; F = A·s/V olduğundan 1/((1/s)·F) = Ω.",
        "Empedans ve faz: X = X<sub>L</sub> − X<sub>C</sub> = −96.32 Ω. |Z| = √(10.0² + 96.32²) Ω = 96.84 Ω; φ = arctan(X/R) = arctan(−9.632) = −84.07°. φ negatif: kondansatör baskın, akım gerilimden 84° ileride. Frekans rezonansın altındadır (5. adım).",
        "Akım ve gerilimler (etkin): V<sub>rms</sub> = 10.0 V/√2 = 7.071 V, I<sub>rms</sub> = V<sub>rms</sub>/|Z| = 7.071 V / 96.84 Ω = 73.02 mA. V<sub>R</sub> = I·R = 0.730 V, V<sub>L</sub> = I·X<sub>L</sub> = 4.588 V, V<sub>C</sub> = I·X<sub>C</sub> = 11.62 V. Kondansatörün gerilimi kaynağınkinin 1.64 katı, ama fazör toplamı tutar: √(0.730² + (4.588 − 11.62)²) V ≈ 7.07 V.",
        "Güç: P = I<sub>rms</sub>²·R = (0.07302 A)² × 10.0 Ω = 53.32 mW. Denetim: S = V<sub>rms</sub>I<sub>rms</sub> = 516.3 mVA, cos φ = R/|Z| = 0.1033 ve P = S·cos φ = 53.3 mW. Kaynağın taşıdığı görünür gücün yalnızca onda biri ısıya döner; gerisi her periyotta kondansatöre ve bobine girip geri çıkar.",
        "Rezonans ve sayfada deneme: f₀ = 1/(2π√(0.100 H × 10.0×10⁻⁶ F)) = 1/(2π × 1.00×10⁻³ s) = 159.2 Hz; Q = √(L/C)/R = 100 Ω / 10.0 Ω = 10.0, Δf = f₀/Q = 15.92 Hz, τ = 2L/R = 20.0 ms. Sayfada Devre RLC, R = 10 Ω, L = 100 mH, C = 10 µF, Frekans f okuması tam 100.0 Hz ve Gösterim hızı 16× seç: kararlı durumda tablo yukarıdaki değerleri gösterir (V<sub>R</sub> satırı 730.2 mV). Rezonansa git'e basınca f = 159.2 Hz, I<sub>rms</sub> = 707.1 mA, V<sub>C</sub> = 70.71 V ve büyütme 10.0× olur.",
        "Akım gerilimin 84,07° önünde. Bir çevrim 10 ms sürdüğünden akımın tepesi geriliminkinden yaklaşık 2,34 ms önce geldi. Etkin akım 73,02 mA, kondansatörün etkin gerilimi 11,62 V. Rezonans frekansı olan 159,2 Hz’e yaklaştıkça iki tepe arasındaki süre sıfıra iner."
      ]
    },
    {
      "heading": "Seri devrede rezonans",
      "body": "Aynı akımı taşıyan bobin ve kondansatör gerilimleri birbirine zıt fazdadır. Büyüklükleri eşitlendiğinde toplamları sıfıra iner. Kaynağın gerilimi bu durumda direnç üzerindeki gerilime eşittir.",
      "formula": "f<sub>0</sub> = 1/(2π√(LC)),  Q = √(L/C)/R,  Δf = f<sub>0</sub>/Q = R/(2πL)",
      "formulaNote": "Rezonansta bobinin ve kondansatörün etkin gerilimleri eşittir ve kaynağınkinin Q katıdır. Varsayılan bileşenlerde f₀ = 503.3 Hz, Q = 3.16, Δf = 159.2 Hz (430.0–589.1 Hz).",
      "advancedFormula": true,
      "more": "Rezonans, Q ve gerilim büyütmesi",
      "further": [
        "X<sub>L</sub> frekansla büyür, X<sub>C</sub> küçülür; ikisinin eşitlendiği tek bir frekans vardır, ω₀ = 1/√(LC). Orada sanal kısım sıfırlanır, Z = R'ye iner, akım en büyük olur ve kaynakla aynı fazda salınır. Ama bobin ile kondansatör boş durmaz: aynı akım ikisinden de geçer ve her birinin uçlarında Q·V<sub>rms</sub> gerilimi oluşur. <strong>Kalite çarpanı</strong> Q = √(L/C)/R sayfanın varsayılan bileşenlerinde 3.16'dır; rezonansta 7.071 V'luk kaynak bu yüzden kondansatörün uçlarında 22.36 V oluşturur. Enerji yoktan gelmez. Bobinle kondansatör arasında gidip gelen enerji, dirençte bir periyotta harcanan enerjinin Q/2π katıdır ve bu birikim periyotlar boyunca yavaş yavaş kurulur; kararlı durumda kaynak yalnızca dirençteki kaybı karşılar. Q aynı zamanda tepenin darlığıdır: ortalama gücün yarıya indiği iki frekans arasındaki bant Δf = f₀/Q'dur. Radyoda bir istasyonu seçmek dar bir bant istemektir."
      ]
    },
    {
      "heading": "İlk birkaç dönemi ayır",
      "body": "Anahtar kapandığında akımın ilk değerini devrenin geçmişi de belirler. Direnç enerji harcadıkça bu geçici katkı söner. Kalıcı faz farkını okumak için art arda gelen dönemlerin birbirine benzediği anı bekle.",
      "formula": "L·q″ + R·q′ + q/C = V<sub>0</sub> sin ωt,  q<sub>h</sub> ∝ e<sup>−t/τ</sup>cos(ω<sub>d</sub>t + θ),  τ = 2L/R",
      "formulaNote": "Çınlamanın açısal frekansı √(ω₀² − (R/2L)²)'dir. Sayfa ölçümü t ≥ 9τ olunca kararlı sayar: geçici terim başlangıcının e⁻⁹ ≈ 1.2·10⁻⁴'üne inmiştir.",
      "advancedFormula": true,
      "more": "Geçici rejim: denklemin homojen çözümü",
      "further": [
        "Sayfa yalnızca formülü çizmez, devreyi de çözer: Kirchhoff'un ilmek kuralından gelen ikinci mertebe denklemi RK4 yöntemiyle durgun hâlden (q = 0, i = 0) adım adım ilerletir. Doğrusal bir denklemin çözümü iki parçadır: kaynağın dayattığı kararlı durum (fazörlerin bulduğu çözüm) ve kaynak yokmuş gibi çözülen <strong>homojen</strong> kısım. Homojen kısım e<sup>st</sup> biçimindedir; Ls² + Rs + 1/C = 0 denkleminin kökleri s = −R/(2L) ± jω<sub>d</sub>'dir. Bu terim devrenin kendi frekansında çınlar ve τ = 2L/R zaman sabitiyle söner; yalnızca başlangıç koşullarını sağlamak için oradadır. Varsayılan ayarda τ = 2.00 ms, çınlama 497.0 Hz'dir; 400 Hz'lik sürücüyle birlikte grafikte vuru gibi görünür. Q < ½ olunca (R > 2√(L/C)) kökler gerçel olur ve devre salınmadan oturur. Denklem, sürülen sönümlü yay–kütleninkiyle aynıdır: L kütlenin, R sönüm katsayısının, 1/C yay sabitinin, q konumun yerini alır. Bir bağ daha: Δf·τ = (R/2πL)·(2L/R) = 1/π. Keskin bir rezonans, yavaş bir oturma demektir."
      ]
    }
  ],
  "lab": {
    "intro": "İzlerin yerini okuduktan sonra aynı devrenin dönen oklarına bak. Toplam gerilimi tek tek uzunluklarla karşılaştır.",
    "experiments": [
      {
        "title": "Oklar nasıl toplanır?",
        "predict": "Üç gerilim büyüklüğünün toplamı kaynak değerini aşabilir mi?",
        "do": "400 Hz ayarında kararlı durumu bekle. Bobin ve kondansatör gerilimlerini hem tabloda hem fazör diyagramında bul.",
        "observe": "400 Hz’de bobinde yaklaşık 10 V, kondansatörde 15,86 V okunur. İkisi zıt yöndedir.",
        "explain": "Gerilimleri farklı fazlarda tepe yaptıkları için tepe değerlerini doğrudan toplamak hatalıdır.",
        "id": "deney-kaynaktan-buyuk-gerilim"
      },
      {
        "title": "Rezonansın yukarısında",
        "predict": "Frekans büyüyünce hangi elemanın etkisi ağır basar?",
        "do": "Rezonanstan başla. Frekansı 1 kHz yapıp kararlı durumu bekle. Akımın tepesini gerilimin tepesiyle karşılaştır.",
        "observe": "1 kHz’de bobin yaklaşık 62,83 Ω, kondansatör 15,92 Ω reaktans gösterir. Akım geridedir.",
        "explain": "Frekansla bobin reaktansı artar, kondansatör reaktansı azalır.",
        "id": "deney-rezonansin-obur-yakasi"
      },
      {
        "title": "Dar tepe",
        "predict": "Rezonans eğrisi daralınca yerleşme daha mı hızlı olur?",
        "do": "Rezonansa git. Direnci 1 Ω yap. Bant genişliği ve zaman sabitini oku. Ardından 100 Ω seçip aynı iki değeri karşılaştır.",
        "observe": "1 Ω ayarında bant yaklaşık 15,92 Hz genişliğinde. Geçici etkinin zaman sabiti 20 ms olur.",
        "explain": "Küçük direnç çevrim başına az enerji tüketir. Geçici katkı daha uzun sürer.",
        "id": "deney-dar-bant-uzun-cinlama"
      },
      {
        "title": "Güç ölçümü",
        "predict": "Etkin akım ile gerilimin çarpımı her zaman tüketilen güç mü?",
        "do": "Direnci 10 Ω yapıp RC devresini seç. Frekansı 10 Hz’e indir. Görünür güç ile ortalama gücü birimlerine dikkat ederek karşılaştır.",
        "observe": "10 Hz örneğinde görünür güç 31,42 mVA iken ortalama güç yaklaşık 0,20 mW olur.",
        "explain": "Faz kayması çeyrek döneme yaklaşınca iki dalganın çarpımının ortalaması küçülür.",
        "id": "deney-watt-mi-voltamper-mi"
      }
    ]
  },
  "wow": [
    {
      "title": "Fırın saatleri altı dakika geri kaldı",
      "body": "Türkiye'nin şebekesi Eylül 2010'dan beri kıta Avrupası'nın senkron şebekesine bağlı: Portekiz'den Türkiye'ye santrallerin jeneratörleri aynı 50 Hz ritmine kilitlidir. Bazı fırın saatleri, radyolu saatler ve ısıtma zamanlayıcıları zamanı bu ritimden sayar. 2018'in Ocak ortasından itibaren Kosova–Sırbistan anlaşmazlığı yüzünden şebekede enerji açığı birikti; Mart başında açık 113 GWh'e ulaşmış, ortalama frekans 49.996 Hz'e inmiş ve bu saatler altı dakikaya yakın geri kalmıştı. Hesap tutuyor: yüz binde sekizlik fark, 50 günde 346 saniye eder. Geri dönüş de yavaştır: Avrupa'da hedef frekans en çok 0.01 Hz kaydırılır ve bu hızla altı dakikayı geri almak üç hafta sürer."
    },
    {
      "title": "Bir ülke, iki frekans",
      "body": "Japonya'da Tokyo ve doğusu 50 Hz, Nagoya ve batısı 60 Hz kullanır. Bölünme 1895'te Tokyo için Alman AEG'den, 1896'da Osaka için Amerikan General Electric'ten alınan jeneratörlerle başladı ve 130 yıldır kapanmadı. Farklı frekanstaki iki alternatif akım şebekesi doğrudan birleştirilemez; iki yarıyı bugün yalnızca frekans dönüştürücü istasyonlar bağlar. Elektrik önce doğru akıma çevrilir, sonra öteki frekansta yeniden alternatif akıma."
    },
    {
      "title": "Radyo düğmesi nasıl istasyon seçer?",
      "body": "Eski bir alıcının ayar düğmesi, bir kondansatörün hareketli plakalarını sabit plakaların arasına sokar. Plakaların örtüşen alanı genişledikçe sığa artar. Rezonans frekansı 1/√C ile orantılı olduğuna göre sığayı dokuz katına çıkarmak, frekansı üçte birine indirir. Yakın iki istasyonu ayırmak için bir de dar bir bant gerekir. Örneğin 1 MHz çevresinde 9 kHz genişlik için Q ≈ 1.000/9 ≈ 111 gerekir."
    }
  ],
  "worked": {
    "title": "Bir çeyrek dönemin süresi",
    "prompt": "50 Hz gerilimle çalışan ideal bobinde ilk gerilim tepesi 5 ms’de. Kalıcı durumda sonraki akım tepesi ne zaman?",
    "steps": [
      "Saniyede 50 dönem varsa her dönem 1/50 saniye, yani 20 ms sürer.",
      "Akım gerilimden çeyrek dönem geridedir. 20/4 = 5 ms.",
      "5 ms’de görülen gerilim tepesine 5 ms ekle."
    ],
    "result": "Akım 10 ms’de tepeye ulaşır. O sırada gerilim sıfırdan aşağı geçer."
  },
  "misconceptions": [
    {
      "myth": "Seri devrede elemanların etkin gerilimleri toplanınca kaynağın gerilimi bulunur.",
      "truth": "Anlık değerler her an toplanır (Kirchhoff), etkin değerler toplanmaz; çünkü gerilimler tepeye farklı anlarda ulaşır. Çözümlü örnekteki devrede 0.730 + 4.588 + 11.62 = 16.94 V eder, kaynak ise 7.071 V. Doğru toplama fazörlerledir: V<sub>L</sub> ile V<sub>C</sub> zıt yönlü, V<sub>R</sub> onlara dik; √(0.730² + (4.588 − 11.62)²) ≈ 7.07 V."
    },
    {
      "myth": "Kondansatör alternatif akımı geçirmez.",
      "truth": "Kondansatör doğru akımı keser. Alternatif akımda plakalar her yarım periyotta bir yönde dolup boşalır ve devrede akım dolaşır; plakaların arasından yük geçmez, devreyi Maxwell'in yer değiştirme akımı tamamlar. Tepkinlik 1/(ωC) frekansla düşer: sayfada RC devresinde 10 Hz'de 1.592 kΩ (4.443 mA), 100 kHz'de 159.2 mΩ (707.0 mA)."
    },
    {
      "myth": "Q ne kadar yüksekse devre o kadar iyidir.",
      "truth": "Q bir kalite notu değil, seçicilik ölçüsüdür. Yüksek Q dar bant ve büyük gerilim büyütmesi demektir; ama aynı zamanda yavaş oturma (Δf·τ = 1/π) ve elemanlara binen yüksek gerilim. Sayfada R = 1 Ω'da 7.071 V'luk kaynakla kondansatörün uçlarında 223.6 V oluşur ve sayfa kararlı durumu ancak 9τ = 180 ms'den sonra ilan eder. Geniş bantlı bir yükselteç ya da ölçü aleti düşük Q ister."
    },
    {
      "myth": "Güç çarpanı düşük bir cihaz az güç çektiği için hatlara da az yük bindirir.",
      "truth": "Aynı ortalama gücü çeken iki cihazdan güç çarpanı düşük olanı daha büyük akım çeker, çünkü I = P/(V·cos φ); kablolar bu akımın tamamını taşır ve I²R ile ısınır. Sayfada RC devresinde 10 Hz'de kaynak 31.42 mVA taşırken yalnızca 197.4 µW iş görür. Bu yüzden fabrikalar endüktif motorların yanına kondansatör bataryaları koyar: tepkin akımı yerinde dengeleyip cos φ'yi 1'e yaklaştırır, hattan çekilen akımı azaltırlar. Türkiye'de de sanayi aboneleri, çektikleri tepkin enerji belli bir oranı aşarsa ayrıca ücret öder."
    }
  ],
  "glossary": [
    {
      "term": "Etkin değer (rms)",
      "definition": "Aynı dirençte aynı ortalama gücü veren doğru akım ya da gerilim değeri; sinüste tepe değerinin 1/√2 katıdır, bu yüzden 230 V'luk prizin tepe gerilimi yaklaşık 325 V'tur."
    },
    {
      "term": "Tepkinlik (reaktans)",
      "definition": "Bobin ya da kondansatörün alternatif akıma ohm cinsinden karşı koyuşu, X<sub>L</sub> = ωL ve X<sub>C</sub> = 1/(ωC); direncin aksine enerjiyi harcamaz, depolayıp geri verir."
    },
    {
      "term": "Empedans (Z)",
      "definition": "Direnç ile tepkinliğin karmaşık toplamı, Z = R + jX; büyüklüğü gerilim ve akım genliklerinin oranını, açısı gerilimin akımdan ne kadar önde olduğunu verir."
    },
    {
      "term": "Fazör",
      "definition": "Sinüs biçimli bir büyüklüğün genliğini ve fazını taşıyan karmaşık sayı; ωt açısıyla dönen bir ok olarak çizilir ve düşey izdüşümü anlık değerdir."
    },
    {
      "term": "Rezonans frekansı (f₀)",
      "definition": "Seri RLC'de X<sub>L</sub> = X<sub>C</sub> olduğu frekans, f₀ = 1/(2π√(LC)); empedans R'ye iner, akım en büyük olur ve gerilimle aynı fazda salınır."
    },
    {
      "term": "Kalite çarpanı (Q)",
      "definition": "Rezonansın keskinliği, Q = √(L/C)/R = f₀/Δf; rezonansta kondansatör geriliminin kaynak gerilimine oranına da eşittir."
    },
    {
      "term": "Güç çarpanı (cos φ)",
      "definition": "Ortalama gücün görünür güce oranı, P/S; seri devrede R/|Z|'ye eşittir ve 1'den küçüldükçe akımın daha büyük bir kısmı enerjiyi yalnızca götürüp geri getirir."
    },
    {
      "term": "Geçici rejim",
      "definition": "Devre çalıştırıldığında ya da bir ayar değiştiğinde kararlı duruma eklenen, devrenin kendi kökleriyle belirlenen ve e<sup>−t/τ</sup> gibi sönen terim; söndükten sonra yalnızca kararlı durum kalır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede alternatif akım bir formül listesidir; üniversitede bir yöntem. <strong>Fizik II</strong> (Elektrik ve Manyetizma) dersinde seri RLC, Kirchhoff'un ilmek kuralından çıkan L·q″ + R·q′ + q/C = V₀ sin ωt denklemiyle kurulur ve sürülen sönümlü salınıcının elektrikteki ikizi olarak çözülür. <strong>Devre Analizi</strong> derslerinde fazör yöntemi bütün ağlara genellenir: düğüm ve çevre denklemleri karmaşık empedanslarla yazılır, Thévenin eşdeğeri ve karmaşık güç tanımlanır, üç fazlı şebeke hesaplanır. Ardından <strong>Laplace dönüşümü</strong> gelir: jω yerine s = σ + jω yazınca kararlı durum ile geçici rejim tek bir transfer fonksiyonundan okunur. Kondansatör gerilimi için H(s) = 1/(LCs² + RCs + 1); kutupları s = −R/(2L) ± jω<sub>d</sub>, sayfadaki τ = 2L/R ile 497.0 Hz'lik çınlamanın ta kendisidir. Akımın yanıtı 1/Z(s) aynı paydayı taşır; s = jω konunca sayfadaki rezonans eğrisi çıkar.",
      "<strong>Sinyaller ve Sistemler</strong> dersinde aynı devre bir filtredir: çıkışı direnç üzerinden alırsan bant geçiren, kondansatör üzerinden alırsan alçak geçiren olur; sayfanın RL ve RC modlarında gördüğün f<sub>c</sub>, birinci dereceden filtrelerin köşe frekansıdır. Fourier analizi her periyodik sinyali sinüslere ayırdığı için, doğrusal bir devrenin periyodik bir girdiye kararlı durum yanıtı, her bileşen için ayrı yapılmış fazör hesaplarının toplamıdır. <strong>Elektromanyetik Teori</strong> ise modelin sınırını çizer: sayfa devreyi toplu elemanlarla kurar, bu da devrenin dalga boyundan çok küçük olmasını ister. 50 Hz'de dalga boyu 6 000 km, 100 kHz'de 3 km, 1 GHz'de 30 cm'dir; bir cep telefonunun devre kartındaki iletken artık basit bir tel değil, birim uzunluk başına L ve C taşıyan bir <strong>iletim hattıdır</strong> ve Heaviside'ın telgrafçı denklemleriyle çözülür."
    ],
    "topics": [
      "Fizik II: Elektrik ve Manyetizma",
      "Devre Analizi",
      "Sinyaller ve Sistemler",
      "Elektromanyetik Teori",
      "Laplace dönüşümü ve transfer fonksiyonu",
      "Analog filtreler",
      "İletim hatları",
      "Üç fazlı güç sistemleri"
    ]
  },
  "quiz": [
    {
      "question": "50 Hz’de yarım dönem ne kadar?",
      "answer": 2,
      "options": [
        "5 ms",
        "20 ms",
        "10 ms",
        "50 ms"
      ],
      "explanation": "Bir dönem 20 ms olduğundan yarısı 10 ms sürer."
    },
    {
      "question": "İdeal bobinde akım pozitif tepedeyken gerilim ne olur?",
      "answer": 1,
      "options": [
        "En büyük",
        "Sıfır",
        "En küçük",
        "Etkin değerde"
      ],
      "explanation": "Tepe noktasında akımın değişim hızı sıfırdır."
    },
    {
      "question": "Saf dirençte iki tepenin arası kaç derecedir?",
      "answer": 3,
      "options": [
        "45°",
        "90°",
        "180°",
        "0°"
      ],
      "explanation": "Dirençte gerilim akımla orantılı olduğu için tepeler çakışır."
    }
  ],
  "next": [
    {
      "href": "karmasik-sayilar.html",
      "title": "Karmaşık Sayılar",
      "why": "Fazör hesabının cebiri: iki sayıyı çarpınca büyüklükler çarpılır, açılar toplanır. j ile çarpmak 90° döndürmektir; bobinin gerilimini akımın önüne geçiren de bu dönmedir."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Geçici rejimin kendisi: İkinci mertebe ve rezonans sekmesinde c kaydırıcısını artır, homojen kısmın salınmadan söndüğü eşiği bul (ζ = 1, yani c = 2√(mk); varsayılan m = 1, k = 4 için c = 4). RLC'de bunun karşılığı R = 2√(L/C), yani Q = ½."
    },
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "Aynı ikinci mertebe denklemin mekanik ikizi: kütle bobinin, yay sabiti 1/C'nin yerini alır. Kütle m ve Yay sabiti k ile ölçtüğün T = 2π√(m/k), buradaki 1/f₀ = 2π√(LC)'nin karşılığıdır."
    },
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Hikâyenin bugünü: üç fazlı güç ve kompanzasyon, iletim kaybının gerilimle 1/V² ölçeklenmesi ve transformatörün eşdeğer devresi. I²R kaybına karşı gerilimi yükseltme fikrini orada sayılarla sına."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 2, 15.5 Resonance in an AC Circuit",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit",
      "note": "Rezonans frekansı, Q ve yarı güç bant genişliği; sürülen RLC devresinin sürülen sönümlü salınıcının elektrikteki karşılığı olduğu ve radyo ayarı, çözümlü örneklerle (İngilizce, açık ders kitabı)."
    },
    {
      "title": "The Feynman Lectures on Physics · Vol. I, Ch. 23: Resonance",
      "url": "https://www.feynmanlectures.caltech.edu/I_23.html",
      "note": "Karmaşık sayılarla sürülen sönümlü salınıcı, elektrik rezonansı, Q = ω₀L/R ve mühendislerin neden i yerine j yazdığı (İngilizce, çevrimiçi ücretsiz)."
    },
    {
      "title": "HyperPhysics · RLC Series Circuit",
      "url": "http://hyperphysics.phy-astr.gsu.edu/hbase/electric/rlcser.html",
      "note": "Seri RLC empedansı ve faz açısı için etkileşimli hesaplayıcı; sayfadaki bileşen değerlerini girip kuram sütununu denetle (İngilizce)."
    },
    {
      "title": "Wikipedia · War of the currents",
      "url": "https://en.wikipedia.org/wiki/War_of_the_currents",
      "note": "Edison, Westinghouse, Tesla ve Brown; Great Barrington, elektrikli sandalye, 1892 birleşmesi, Chicago fuarı ve Niagara, kaynaklarıyla (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Gerilim tepedeyken akım nasıl sıfır olabilir?",
    "intro": "Ekrana aynı anda iki iz düşüyor. Gerilimin tepesine dik bir çizgi çizdin. Akım çizgisi de o anda tepeye geliyorsa bir direnç, sıfırdan geçiyorsa bir bobin ya da kondansatör düşünülebilir. İkisini nasıl ayırırsın?",
    "lens": "İlk sarı tepede dur. Turkuaz izin değerini oku, sonra yukarı mı aşağı mı gittiğine bak. Gecikmeyi bir dönemin kesriyle ifade et.",
    "takeaway": "Bir sinüs dalgasının değeri kadar değişim hızı da bilgi taşır. İdeal bobinde gerilim en büyükken akımın artış hızı en büyüktür. Akım kendi tepesine çeyrek dönem sonra varır.",
    "practice": "Faz farkını zamana çevir"
  }
};
