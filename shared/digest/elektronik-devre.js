window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektronik-devre"] = {
  "slug": "elektronik-devre",
  "title": "Geçici Rejim: Kondansatör Neden Bir Anda Dolmaz?",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Aynı kaynağa bağlı iki kondansatörün gerilimini karşılaştır. Direnç iki katına çıkınca aynı doluluk için kaç saniye gerektiğini ölç.",
  "moments": {
    "R": {
      "at": 500,
      "question": "İki zaman sabiti geçince hangi gerilim farkı kaldı? Eğrinin yataylaşmasını bu farkla nasıl açıklarsın?",
      "description": "İki saniyede gerilim 8,65 V. Kaynakla arasında 1,35 V kalıyor."
    },
    "2R": {
      "at": 500,
      "question": "Aynı iki saniye neden bu kez yalnız bir zaman sabiti ediyor? Kalan fark sana ne söylüyor?",
      "description": "İki saniye bu kez tek zaman sabiti. Gerilim 6,32 V, kalan fark 3,68 V."
    }
  },
  "hook": "Kondansatörün son voltu niçin daha uzun sürer? Boş bir kondansatörü direnç üzerinden 10 voltluk kaynağa bağlıyorsun. İlk saniyede 6 voltu geçiyor. İkinci saniyede bir 6 volt daha eklense ne olurdu?",
  "predict": "Dört saniyenin sonunda 9 V sınırını geçebilir misin? Seçtiğin direncin bir zaman sabiti kaç saniye?",
  "transfer": {
    "prompt": "Bir devrenin direnci iki katına çıkarılıp kapasitesi yarıya indiriliyor. Aynı kaynak ve boş başlangıçla gerilim eğrisi ve ilk akım nasıl değişir?",
    "answer": "RC çarpımı aynı kaldığı için gerilim eğrisi korunur. İlk akım kaynak geriliminin dirence bölümüdür. Direnç ikiye katlanınca akım yarıya düşer."
  },
  "bigIdea": "Kondansatörün gerilimi arttıkça direnç üzerinde daha az gerilim kalır. Akım zayıflar, levhalarda yük birikmesi yavaşlar. Bu değişimin zaman ölçeğini direnç ve kapasite birlikte belirler.",
  "story": [
    "1745 sonbaharında Pomeranya'daki Cammin katedralinin dekanı Ewald Georg von Kleist, içinde alkol bulunan ve mantarına bir çivi saplanmış küçük bir ilaç şişesini sürtünmeli bir elektrik makinesinden doldurmaya çalıştı. Kayıtlara göre 11 Ekim'de şişe elindeyken çiviye dokundu ve sert bir çarpılma yaşadı. Birkaç ay sonra Leiden'de Pieter van Musschenbroek ile Andreas Cunaeus su dolu bir camla aynı şeyi buldu; Musschenbroek deneyi 20 Ocak 1746 tarihli bir mektupla Paris Akademisi'ndeki muhabiri Réaumur'a bildirdi. Raporu okuyup deneyi doğrulayan Abbé Nollet aygıta 'Leyden şişesi' adını verdi ve aynı yıl Kral XV. Louis'nin önünde şişeyi zincir oluşturan 180 kraliyet muhafızının üzerinden boşalttı. Ardından yaklaşık iki yüz keşişi, aralarına demir teller gererek 1.6 kilometre çevreli bir halka hâlinde dizdi: anlatılana göre hepsi aşağı yukarı aynı anda sıçradı, yani elektrik halkayı göz açıp kapayıncaya kadar dolaşıyordu. Bu cam şişe ilk <strong>kondansatördü</strong>: yükü biriktirip saklıyor, sonra tek bir kıvılcımla boşaltıyordu. O kıvılcımın içinde ne olduğu, akımın tek yönde mi aktığı, ne kadar sürdüğü seksen yıl boyunca kimsenin ölçemediği bir soru olarak kaldı.",
    "İlk ipucu dolaylı geldi. 1826'da Fransız Félix Savary bir Leyden şişesini, demir bir iğnenin çevresine sarılmış bir telden boşalttı. İğne kimi zaman bir yönde, kimi zaman ters yönde mıknatıslanıyordu. Savary bundan boşalmanın tek bir darbe değil, yön değiştirerek sönen bir salınım olduğunu çıkardı: iğne her ters akımda yeniden mıknatıslanıyor, akım zayıflayınca son hangi yöndeyse öyle kalıyordu. Amerikalı Joseph Henry 1842'de deneyi yineledi ve görünüşe göre Savary'den habersiz aynı sonuca vardı. Matematiği 1853'te William Thomson, sonraki adıyla Lord Kelvin, <em>On Transient Electric Currents</em> (Geçici elektrik akımları üzerine) adlı makalesinde yazdı: şişenin sığası ile boşalma yolunun indüktansı ve direnci, bugün seri RLC dediğimiz ikinci mertebe denklemi kurar. Thomson kritik bir oran buldu: bugünkü gösterimle direnç 2√(L/C)'den küçükse boşalma ileri geri salınarak, büyükse yön değiştirmeden söner. Salınımın frekansını da türetti. Sayfanın RLC sekmesindeki R<sub>kritik</sub> kartı bu sınırdır.",
    "Salınımı gözle görmek için zamanı yaymak gerekiyordu. Genç Alman fizikçi Berend Wilhelm Feddersen, Leyden şişesi kıvılcımının görüntüsünü hızla dönen bir aynadan fotoğraf plakasına düşürdü: ayna döndükçe kıvılcımın art arda gelen anları plakada yan yana dizildi ve tek bir kıvılcım, sıralı parlak çizgilere ayrıldı. 1859'da boşalmanın gerçekten salındığını gösterdi ve fotoğraflarını Thomson'a gönderdi; Thomson onları büyük bir sevinçle Glasgow Felsefe Derneği'nde anlattı. 1862'deki makalesinde Feddersen salınımın süresini de ölçtü: 16 şişelik bataryada 2.22 µs, 4 şişelikte 1.10 µs. Dört kat sığa, iki kat süre: Thomson'ın formülündeki √C tam olarak buydu. 1887'de Heinrich Hertz aynı tür kıvılcımlı LC devreleriyle elektromanyetik dalgaları üretip yakaladı ve 1890'ların ilk telsiz vericileri de kıvılcımlı LC devreleri oldu. Bugün aynı geçici rejim her yerde: fotoğraf makinesinin flaşı kondansatörünü birkaç saniyede doldurur, saniyenin küçük bir kesrinde boşaltır; bir düğmenin metal kontakları kapanırken bir süre sıçrar ve küçük bir RC süzgeci bu titreşimi yutar; hızlı sayısal sinyallerin dolaştığı her hat, keskin kenarlarda küçük bir RLC devresi gibi çınlayabilir."
  ],
  "core": [
    {
      "heading": "Başlangıçta bütün fark dirençte",
      "body": "Kondansatör boşken gerilimi sıfırdır. Anahtarı kapattığın ilk anda kaynak geriliminin tamamı direnç üzerindedir. Levhalarda yük birikmeye başlayınca dirençteki pay azalır.",
      "formula": "i<sub>C</sub> = C·dV<sub>C</sub>/dt ⇒ V<sub>C</sub>(0⁺) = V<sub>C</sub>(0⁻)<br>v<sub>L</sub> = L·di<sub>L</sub>/dt ⇒ i<sub>L</sub>(0⁺) = i<sub>L</sub>(0⁻)",
      "formulaNote": "0⁻ anahtardan hemen önceki, 0⁺ hemen sonraki andır. Sürekli kalan bu iki büyüklüğe devrenin <strong>durum değişkenleri</strong> denir: devrenin geleceğini, kaynaklarla birlikte, yalnızca onların başlangıç değerleri belirler.",
      "advancedFormula": true,
      "more": "Sıçrayamayan iki büyüklük",
      "further": [
        "Kondansatörün akımı, geriliminin değişim hızıyla orantılıdır: i = C·dV<sub>C</sub>/dt. Gerilim sıfır sürede değişseydi akım sonsuz olurdu; üstelik kondansatörün enerjisi ½CV<sub>C</sub>² sıfır sürede değişir, yani sonsuz güç gerekirdi. Bu yüzden anahtar çevrildiği an V<sub>C</sub> bir an önceki değeriyle başlar. Sıçrayan şey akımdır: boş bir kondansatör ilk anda kısa devre gibi davranır, pilin bütün gerilimi direncin üstüne düşer ve akım hemen E/R'ye çıkar. Sayfa varsayılan ayarda I(0⁺) = 1.000 mA ölçer. Bobinde roller değişir: v<sub>L</sub> = L·di/dt olduğu için sıçrayamayan akımdır ve bobin ilk anda açık devre gibi davranır. Bobinden akım geçen bir devreyi aniden kesersen bobin, akımı sürdürmek için gereken gerilimi kendisi üretir; röle kontaklarındaki kıvılcım ve benzinli motorların ateşleme bobini bundandır. Uzun süre geçince roller tersine döner: dolu kondansatör açık devre, akımı oturmuş bobin düz bir tel gibidir."
      ]
    },
    {
      "heading": "Zamanı kendi birimiyle ölç",
      "body": "Direnç ile kapasitenin çarpımına <strong>zaman sabiti</strong> denir. Bir zaman sabiti sonra ilk gerilim farkının yaklaşık %37’si kalır. Bir o kadar daha beklersen bu kez kalanın %37’si kalır.",
      "formula": "V<sub>C</sub>(t) = V<sub>son</sub> + (V₀ − V<sub>son</sub>)·e<sup>−t/τ</sup>, &nbsp;τ = RC<br>i(t) = (E/R)·(1 − e<sup>−t/τ</sup>), &nbsp;τ = L/R",
      "formulaNote": "Yarılanma süresi t<sub>½</sub> = τ ln 2 ≈ 0.693τ, %1'e yerleşme τ ln 100 ≈ 4.61τ. Aynı yasa radyoaktif bozunmada ve birinci mertebe kimyasal tepkimelerde de karşına çıkar: değişim hızı, kalan miktarla orantılıdır.",
      "advancedFormula": true,
      "more": "Her saniye aynı miktarda yük eklenir mi?",
      "further": [
        "Kaynak gerilimi E, dirençle kondansatör arasında paylaşılır. O anda dirence düşen gerilim E − V<sub>C</sub> kadardır. Bu fark küçüldükçe dirençten daha az akım geçer ve levhalara eklenen yük azalır. Kirchhoff’un gerilim kuralında I = C·dV<sub>C</sub>/dt yazarsan RC·dV<sub>C</sub>/dt = E − V<sub>C</sub> elde edersin. Yani <strong>kalan fark</strong> dolum hızını belirler. Örneğin başlangıçta 10 V olan fark ilk zaman sabitinin sonunda 3,68 V, ikincinin sonunda 1,35 V olur. İkinci aralıkta gerilim yalnızca 2,33 V artmıştır. Birimi de denetle. Ω·F = (V/A)·(A·s/V) = s olduğundan RC gerçekten bir süredir. Kalan farkın doğal logaritması zamana göre çizildiğinde eğim −1/τ olur. Bobinli RL devresinde aynı hesabı akım için yaparsın. Bu kez L·di/dt = E − Ri ve τ = L/R olur."
      ]
    },
    {
      "heading": "Kaynağın verdiği enerji",
      "body": "Gerilim sabit bir kaynaktan boş bir kondansatöre direnç üzerinden yük taşınırken direncin de ısındığını hesaba kat. Yeterince uzun sürede kaynağın verdiği enerjinin yarısı elektrik alanında depolanır.",
      "formula": "W<sub>E</sub> = CE², &nbsp;U<sub>C</sub> = ½CE²<br>W<sub>R</sub> = ∫₀<sup>∞</sup> (E/R)² e<sup>−2t/τ</sup> R dt = (E²/R)·(τ/2) = ½CE²",
      "formulaNote": "V₀'dan E'ye tamamlanan bir şarjda ısıya giden pay (E − V₀)/(2E)'dir; boştan başlayınca tam %50. Deşarjda ise depolanan enerjinin tamamı dirençte ısınır.",
      "advancedFormula": true,
      "more": "Enerji paradoksu: yarısı hep ısıya",
      "further": [
        "Boş kondansatör E'ye dolarken pilden Q = CE yük geçer ve pil her coulomb için E kadar iş yapar: W<sub>E</sub> = CE². Kondansatörde kalan ise U = ½CE²'dir. Eksik yarıyı direnç ısıya çevirir ve bu pay R'ye bağlı değildir. Akım E/R'den başlayıp e<sup>−t/τ</sup> ile söner, ısı gücü I²R ise iki kat hızla, e<sup>−2t/τ</sup> ile; integral alınınca R sadeleşir. Küçük direnç büyük ama kısa, büyük direnç küçük ama uzun bir akım demektir ve sonuç aynı kalır. Direnci sıfıra yaklaştırmak da kurtarmaz: o zaman ideal model bozulur, tellerin endüktansı devreyi bir LC salınıcısına çevirir ve devre sonunda E'de durulacaksa aynı yarı ışınım ve kıvılcım olarak gider. Kayıp, kaynak ile kondansatör arasındaki gerilim farkından doğar. Bu yüzden kaynağın gerilimini N eşit basamakta yükseltirsen her basamak ½C(E/N)² kaybeder ve toplam kayıp N kat küçülür; yarı yarıya dolu bir kondansatörü tamamlarken de kayıp yarıdan azdır."
      ]
    },
    {
      "heading": "Anahtarı erken çevirirsen",
      "body": "Gerilim yükselirken kaynağı tekrar sıfıra getir. Kondansatör son değerine ulaşmadan boşalmaya başlar. Bunu hızla tekrarlarsan keskin köşeli bir girişten daha yumuşak bir çıkış elde edebilirsin.",
      "formula": "|H(f)| = 1/√(1 + (f/f<sub>c</sub>)²), &nbsp;f<sub>c</sub> = 1/(2πRC)<br>t<sub>r</sub>(%10→%90) = τ ln 9 ≈ 2.2τ = 0.35/f<sub>c</sub>",
      "formulaNote": "τ = 100 µs için f<sub>c</sub> = 1.592 kHz ve t<sub>r</sub> = 219.7 µs. Çarpım t<sub>r</sub>·f<sub>c</sub> = ln 9/(2π) ≈ 0.35 R'den de C'den de bağımsızdır: hızlı kenar, geniş bant ister.",
      "advancedFormula": true,
      "more": "Aynı devre, üç iş: süzgeç, integral alıcı, türev alıcı",
      "further": [
        "Girişe bir sinüs verirsen kondansatör gerilimi V<sub>C</sub> yavaş değişimleri geçirir, hızlıları bastırır: bir <strong>alçak geçiren süzgeç</strong>. Direncin gerilimi V<sub>R</sub> = V<sub>giriş</sub> − V<sub>C</sub> tersini yapar: yüksek geçiren. İkisinin ayrıldığı yer <strong>kesim frekansı</strong> f<sub>c</sub> = 1/(2πRC)'dir; orada genlik 1/√2'ye (−3 dB) iner, çok üstünde her on kat frekansta on kat (−20 dB) düşer. Kare dalga aynı davranışı zaman ekseninde gösterir. Yarım periyot τ'dan çok uzunsa kondansatör her basamakta dolup boşalır ve V<sub>R</sub> kenarlarda sivri dikenler verir: V<sub>R</sub> ≈ τ·dV<sub>giriş</sub>/dt, devre bir <strong>türev alıcıdır</strong>. Yarım periyot τ'dan çok kısaysa kondansatöre dolmaya vakit kalmaz; V<sub>C</sub> ortalaması çevresinde küçük bir üçgen çizer, çünkü eğimi (V<sub>giriş</sub> − V<sub>C</sub>)/τ neredeyse sabittir: <strong>integral alıcı</strong>. Frekans dilinde aynı şey: kare dalga f, 3f, 5f… frekanslarındaki sinüslerin toplamıdır, genlikleri 1/n ile azalır. f<sub>c</sub>'nin çok üstünde süzgeç her harmoniği ayrıca 1/n oranında zayıflatır ve 90° geciktirir; genlikleri 1/n² ile azalan dizi bir üçgen dalgadır."
      ]
    },
    {
      "heading": "Bobin eklenince",
      "body": "Bobinin manyetik alanında da enerji depolanır. Bobin ile kondansatör arasında enerji gidip gelebilir. Dirençte enerji kaybı küçükse gerilim son değerini aşar ve birkaç kez geri döner.",
      "formula": "s = −ζω₀ ± ω₀√(ζ² − 1), &nbsp;ω₀ = 1/√(LC), &nbsp;ζ = (R/2)√(C/L)<br>M<sub>p</sub> = e<sup>−πζ/√(1−ζ²)</sup>, &nbsp;δ = 2πζ/√(1 − ζ²), &nbsp;ζ = δ/√(4π² + δ²)",
      "formulaNote": "Sınır ζ = 1, yani R<sub>kritik</sub> = 2√(L/C). Az sönümde kutbun negatif gerçel eksenle yaptığı açı θ için cos θ = ζ. 10 mH ile 1 µF'ta ω₀ = 10 000 rad/s ve R<sub>kritik</sub> = 200 Ω; R = 20 Ω'da ζ = 0.1 ve aşma %72.92.",
      "advancedFormula": true,
      "more": "İkinci mertebe: ω₀, ζ ve kutuplar",
      "further": [
        "Seriye bir bobin ekleyince denklem ikinci mertebeye çıkar: L·di/dt + Ri + q/C = E. Bobin akımı, kondansatör gerilimi sürdürmek ister; enerji ikisi arasında gidip gelir ve direnç her gidişte bir kısmını ısıya çevirir. Homojen denklemin e<sup>st</sup> biçimli çözümlerinde s, Ls² + Rs + 1/C = 0 karakteristik denkleminin bir köküdür ve iki sayı her şeyi söyler: <strong>doğal frekans</strong> ω₀ = 1/√(LC) ve <strong>sönüm oranı</strong> ζ = (R/2)√(C/L). ζ < 1 ise kökler karmaşıktır, ω₀ yarıçaplı çemberin üstünde durur ve V<sub>C</sub>, E çevresinde ω<sub>d</sub> = ω₀√(1 − ζ²) ile salınarak yerleşir; ilk tepenin aşması yalnızca ζ'ya bağlıdır. ζ = 1'de iki kök −ω₀'da birleşir (kritik sönüm), ζ > 1'de gerçel eksende ayrılır ve yavaş olanı yerleşmeyi belirler. Ardışık iki tepenin aşmalarının oranının logaritması, <strong>logaritmik azalma</strong> δ, ζ'yı izden geri okutur. Denklem sönümlü yay–kütleninkinin aynısıdır, m·ẍ + b·ẋ + kx = F: L kütlenin, R sönüm katsayısının, 1/C yay sabitinin, q konumun yerini alır.",
        "<strong>Az sönümlü RLC: aşma, periyot ve yerleşme</strong>",
        "E = 10 V'luk bir pil t = 0'da seri bağlı R = 20 Ω, L = 10 mH ve C = 1.0 µF'a bağlanıyor; kondansatör boş, akım sıfır. ω₀'ı, ζ'yı, sönümlü periyodu, kondansatör geriliminin ilk tepesini ve zamanını, logaritmik azalmayı ve %2 yerleşme süresinin zarf kestirimini bul; sonuçları sayfayla karşılaştır.",
        "<strong>Doğal frekans.</strong> ω₀ = 1/√(LC) = 1/√(0.010 H × 1.0×10⁻⁶ F) = 1/√(1.0×10⁻⁸ s²) = 1.0×10⁴ rad/s, f₀ = ω₀/(2π) = 1.592 kHz. Birim denetimi: H·F = (V·s/A)·(A·s/V) = s².",
        "<strong>Sönüm.</strong> R<sub>kritik</sub> = 2√(L/C) = 2√(1.0×10⁴ Ω²) = 200 Ω, ζ = R/R<sub>kritik</sub> = 20/200 = 0.10 < 1: az sönümlü. Sönüm hızı α = R/(2L) = 20 Ω / 0.020 H = 1000 s⁻¹ = ζω₀ (Ω/H = 1/s); ω<sub>d</sub> = ω₀√(1 − ζ²) = 10⁴ × 0.99499 = 9950 rad/s.",
        "<strong>Periyot ve ilk tepe.</strong> T<sub>d</sub> = 2π/ω<sub>d</sub> = 631.5 µs; ilk tepe yarım periyotta, t<sub>p</sub> = π/ω<sub>d</sub> = 315.7 µs. Aşma M<sub>p</sub> = e<sup>−πζ/√(1−ζ²)</sup> = e<sup>−0.3157</sup> = 0.7292, yani V<sub>C</sub> en çok E(1 + M<sub>p</sub>) = 17.29 V'a çıkar. 10 V'luk pil, kondansatörün uçlarında 17 V'tan fazla gerilim doğurur; kondansatörün anma gerilimi buna göre seçilmelidir.",
        "<strong>Logaritmik azalma.</strong> Zarf bir periyotta e<sup>−αT<sub>d</sub></sup> kadar küçülür: δ = αT<sub>d</sub> = 1000 s⁻¹ × 631.5 µs = 0.6315 = 2πζ/√(1 − ζ²). İkinci tepe x₂ = x₁e<sup>−δ</sup> = 7.292 V × 0.5318 = 3.878 V aşar. Ters yönde ζ = δ/√(4π² + δ²) = 0.6315/√(39.48 + 0.40) = 0.6315/6.315 = 0.1000: izden ölçülen δ, ζ'yı geri verir.",
        "<strong>Yerleşme ve sayfa.</strong> Zarf yaklaşık e<sup>−αt</sup> olduğundan %2'ye ln 50/α ≈ 3.9 ms'de iner; yaygın kestirim 4/(ζω₀) = 4.000 ms'dir. Tam çözümde V<sub>C</sub> bandı son kez 3.838 ms'de terk eder, çünkü salınım zarfa her an değmez. RLC sekmesinin açılış ayarı (Az sönümlü: ζ = 0.1) tam bu devredir: tablo aşmayı 72.92 %, t<sub>p</sub>'yi 315.7 µs, T<sub>d</sub>'yi 631.5 µs, δ'yı 0.6315, ζ'yı 0.1000 ve %2 yerleşmeyi 3.838 ms ölçer; Zarf kestirimi kartı 4.000 ms yazar.",
        "10 V’luk basamakta kondansatör ilk tepesine 315,7 µs’de, 17,29 V’ta ulaşır. Fazladan 7,29 V, son değere göre %72,9 aşmadır. Bu tepeye ulaşıldığı an ile gerilimin kalıcı olarak %2’lik banda girdiği 3,838 ms’yi grafikte ayrı işaretle. İki süre devrenin farklı özelliklerini ölçer."
      ]
    }
  ],
  "lab": {
    "intro": "Önce bir ve iki zaman sabitindeki açıklığı ölç. Sonra aynı uç değerlerin farklı hızlarla elde edilebildiğini enerji hesabında denetle.",
    "experiments": [
      {
        "title": "İki imleç arasındaki fark",
        "predict": "İkinci saniyede ilk saniye kadar gerilim eklenir mi?",
        "do": "RC şarj ve deşarj bölümünü sıfırla. Taramanın sonunda iki imleci 1 ve 2 saniyeye getir. Gerilimleri yaz. Sonra ikinci imleci 4 saniyeye sürükle.",
        "observe": "Gerilim 6,32 V’tan 8,65 V’a çıkar. Eklenen yaklaşık 2,33 V’tur.",
        "explain": "İkinci aralığın başında direnç üzerindeki gerilim artık yalnız 3,68 V.",
        "id": "deney-bir-da-ne-kadar-dolar"
      },
      {
        "title": "Isınma payı",
        "predict": "Daha büyük direnç toplam ısı payını değiştirir mi?",
        "do": "Üç direnç ayarını sırayla dene. Her taramanın sonunda kaynağın verdiği enerjiyle ısıya giden payı karşılaştır.",
        "observe": "Üç ayarda da kaynağın verdiği 10 mJ enerjinin 5 mJ kadarı ısıya dönüşür.",
        "explain": "Büyük direnç akımı azaltırken süreci uzatır. Tam dolumda iki etki bu hesapta dengelenir.",
        "id": "deney-yarisi-nereye-gitti"
      },
      {
        "title": "Yarım döneme ne sığar?",
        "predict": "Yarım dönemde beş zaman sabiti geçerse gerilim tam 10 V olur mu?",
        "do": "Kare dalga ve filtre bölümünde 1 kHz ayarını aç. Kararlı durumda en yüksek ve en düşük gerilimleri oku.",
        "observe": "Üst değer yaklaşık 9,933 V, alt değer yaklaşık 0,067 V çıkar.",
        "explain": "Giriş tekrar değiştiğinde küçük bir gerilim farkı hâlâ kalmıştır.",
        "id": "deney-kare-dalga-turev-alicidan-integral-aliciya"
      },
      {
        "title": "Eşiği aşan iz",
        "predict": "Az sönümlü devrede kondansatör gerilimi kaynak geriliminden büyük olabilir mi?",
        "do": "RLC basamak yanıtında önce az sönümlü, ardından kritik ve aşırı sönümlü örnekleri aç. Aşma ve yerleşme sürelerini karşılaştır.",
        "observe": "10 V girişe karşılık yaklaşık 17,29 V tepe görülür.",
        "explain": "Bobinde depolanan enerji akımın sürmesini ve gerilimin geçici olarak hedefi aşmasını sağlar.",
        "id": "deney-hangi-direnc-en-hizli-yerlestirir"
      }
    ]
  },
  "wow": [
    {
      "title": "Fibrilasyonu durduran sönümlü salınım",
      "body": "1959'da kardiyolog Bernard Lown, mühendis Barouh Berkovits ile birlikte, bir kondansatör grubunu yaklaşık 1000 volta doldurup 100–200 joulelük enerjiyi bir bobin üzerinden kürek elektrotlarla kalbe veren bir yöntemi araştırmaya başladı. Dolu kondansatör, bobin ve göğsün direnci bir seri RLC kurar; boşalma yaklaşık 5 milisaniye süren, güçlü sönümlü bir sinüs darbesidir. Şok, duran bir kalbi çalıştırmaz: titreşen kas hücrelerinin çoğunu birden uyararak fibrilasyonu keser ve doğal ritme yer açar. Lown–Berkovits dalgası uzun yıllar standart kaldı; bugünkü cihazların iki fazlı kesik üstel dalgasında kondansatör göğüs üzerinden RC gibi boşalır, akımın yönü şokun yaklaşık yarısında çevrilir."
    },
    {
      "title": "Bir milyar çipin içindeki ln 3",
      "body": "Hans Camenzind'in 1971'de Signetics için tasarladığı, 1972'de piyasaya çıkan 555 zamanlayıcı, bir kondansatörü bir direnç üzerinden doldurup gerilimi iki eşikle karşılaştıran bir devredir: kaynağın üçte biri ve üçte ikisi. Tek darbe kipinde boş kondansatör kaynağın üçte ikisine ulaşınca darbe biter; 1 − e<sup>−t/τ</sup> = 2/3 denkleminden t = RC·ln 3 ≈ 1.1RC çıkar. Salınım kipinde kondansatör üçte bir ile üçte iki arasında gidip gelir: dolma ve boşalma evrelerinin her biri kendi zaman sabitinin ln 2 katı sürer, ln 3 ise yalnız 0 V'tan başlayan ilk dolumda görünür. Bazı tahminlere göre her yıl bir milyardan fazla 555 üretiliyor."
    },
    {
      "title": "Osiloskobun kendi hız sınırı",
      "body": "RC devresinin bir basamağa yanıtı %10'dan %90'a τ ln 9 sürede çıkar; kesim frekansıyla çarpımı ln 9/(2π) ≈ 0.35'tir ve R ile C'den bağımsızdır. Ölçü aletleri de bu yasaya uyar: yanıtı tek kutuplu bir RC'ye benzeyen osiloskobun yükselme süresi yaklaşık 0.35 bölü bant genişliğidir. 100 MHz'lik bir osiloskobun kendi yükselmesi 3.5 ns'dir; ona 1 ns'lik bir kenar verirsen ekranda 1 ns değil, 3.6–3.7 ns görürsün. Mühendislerin kaba kuralı iki süreyi kareleri toplamının karekökü olarak birleştirir: √(3.5² + 1²) ≈ 3.6 ns. Hızlı bir kenarı ölçmek için aletin kendi yükselmesi ondan birkaç kat kısa olmalıdır. Sayfadaki 'Basamak yükselmesi τ ln 9 = 0.35/f<sub>c</sub>' kartı bu kuralın kendisidir."
    }
  ],
  "reasoning": [
    {
      "title": "Aynı saat, iki farklı sonuç",
      "example": "Bir arkadaşın dört saniyenin dört zaman sabiti ettiğini ve iki devrenin de %98 dolduğunu söylüyor. İki kondansatörün de sığası 100 µF.",
      "prompt": "Bu hesabın hangi adımında direnç seçimine dönmek gerekir? Dört saniye sonunda iki gerilimi ayrı ayrı bul.",
      "model": "10 kΩ ile τ = 1 s, 20 kΩ ile τ = 2 s. Aynı dört saniye sırasıyla dört ve iki zaman sabiti eder. Gerilimler 10(1 − e⁻⁴) ≈ 9,82 V ve 10(1 − e⁻²) ≈ 8,65 V çıkar. Yalnızca ilk devre 9 V’u aşar."
    }
  ],
  "worked": {
    "title": "İkinci saniyeyi hesapla",
    "prompt": "Zaman sabiti bir saniye. 10 V kaynağa bağlanan boş kondansatör iki saniyede yaklaşık kaç volta çıkar?",
    "steps": [
      "İlk tam saniyede başlangıçtaki 10 V farkın yaklaşık 3,68 V’u kalır.",
      "İkinci saniyede 3,68 × 0,368 ≈ 1,35 V fark kalır.",
      "Kaynak değerinden çıkar. 10 − 1,35 = 8,65 V."
    ],
    "result": "İlk saniyede 6,32 V, ikincide yaklaşık 2,33 V kazanıldı. Yüzdeyi her seferinde kalan farka uyguladık."
  },
  "misconceptions": [
    {
      "myth": "Kondansatör bir zaman sabitinde, yani t = RC anında tam dolar.",
      "truth": "Bir τ'da yolun yalnızca %63.2'si tamamlanır: sayfanın varsayılan ayarında t = 1.000 s'de V<sub>C</sub> = 6.321 V'tur, 10 V değil. Kalan fark her τ'da e'ye bölünür ve matematikte hiç sıfırlanmaz; pratikte 5τ'da (%99.33) 'dolu' sayılır. τ yarılanma süresi de değildir: t<sub>½</sub> = τ ln 2 = 693.1 ms."
    },
    {
      "myth": "Küçük bir dirençle doldurmak daha az enerji kaybettirir; ne de olsa direnç küçük.",
      "truth": "Boş bir kondansatör sabit gerilimli bir kaynaktan dolarken dirençte ısıya dönen enerji her zaman ½CE²'dir, kaynağın verdiğinin tam yarısı. Sayfada 1 kΩ, 10 kΩ ve 100 kΩ hazır deneylerinin üçü de W<sub>R</sub> = 5.000 mJ ve %50.00 verir. Direnç yalnızca kaybın ne kadar sürede gerçekleştiğini belirler. Kaybı azaltmak için direnci değil, kaynak ile kondansatör arasındaki gerilim farkını küçültmek gerekir; örneğin kaynağın gerilimini kademe kademe yükselterek."
    },
    {
      "myth": "Anahtar kapanınca akım da kondansatörün gerilimi gibi sıfırdan yavaş yavaş başlar.",
      "truth": "Sıçrayamayan kondansatörün gerilimidir, akımı değil. Boş kondansatörün iki levhası ilk anda aynı potansiyeldedir; pilin bütün gerilimi direncin üstüne düşer ve akım anında en büyük değeri E/R'ye çıkar, sonra e<sup>−t/τ</sup> ile söner. Sayfada I(0⁺) satırı varsayılan ayarda 1.000 mA ölçer ve osiloskoptaki turkuaz akım bandı t = 0'da dik bir duvarla başlar. Bobinde tersi olur: akım sıfırdan başlar, gerilim sıçrar."
    },
    {
      "myth": "Direnç arttıkça devre her zaman daha yavaş yerleşir.",
      "truth": "Birinci mertebe RC devresinde doğru (τ = RC), ikinci mertebe RLC'de değil. Sayfada L = 10 mH ve C = 1 µF ile %2 yerleşme süresi R = 20 Ω'da 3.838 ms, 160 Ω'da 375.6 µs, 200 Ω'da (kritik) 583.4 µs, 1 kΩ'da 3.883 ms'dir. Kritiğin altında direnç salınımı söndürüp yerleşmeyi hızlandırır, üstünde yavaşlatır; aşması bandın içinde kalan hafif az sönümlü devre kritik sönümden bile önce yerleşir."
    }
  ],
  "glossary": [
    {
      "term": "Geçici rejim",
      "definition": "Bir anahtarlamadan ya da ani bir değişiklikten sonra devrenin eski dengesinden yenisine geçerken gösterdiği, kendi kökleriyle belirlenen ve zamanla sönen davranış."
    },
    {
      "term": "Zaman sabiti (τ)",
      "definition": "Birinci mertebe bir devrede kalan farkın e ≈ 2.718'e bölündüğü süre; RC devresinde τ = RC, RL devresinde τ = L/R."
    },
    {
      "term": "Kesim frekansı (f<sub>c</sub>)",
      "definition": "Birinci mertebe bir süzgecin geçirdiği genliğin 1/√2'ye (−3 dB) indiği frekans; RC devresinde f<sub>c</sub> = 1/(2πRC)."
    },
    {
      "term": "Yükselme süresi (t<sub>r</sub>)",
      "definition": "Bir basamağa yanıtın toplam değişiminin %10'undan %90'ına çıkma süresi; ideal RC basamağında τ ln 9 ≈ 2.2τ."
    },
    {
      "term": "Sönüm oranı (ζ)",
      "definition": "Direncin kritik dirence oranı, ζ = R/R<sub>kritik</sub> = (R/2)√(C/L); ζ < 1 salınımlı, ζ = 1 kritik, ζ > 1 aşırı sönümlü yanıt verir."
    },
    {
      "term": "Aşma (M<sub>p</sub>)",
      "definition": "Basamak yanıtının ilk tepesinin son değeri aştığı oran; seri RLC'nin kondansatör geriliminde M<sub>p</sub> = e<sup>−πζ/√(1−ζ²)</sup>."
    },
    {
      "term": "Logaritmik azalma (δ)",
      "definition": "Ardışık iki tepenin aşmaları oranının doğal logaritması, δ = ln(x₁/x₂) = 2πζ/√(1 − ζ²); ölçülen izden ζ'yı bulmaya yarar."
    },
    {
      "term": "Kutup",
      "definition": "Devrenin karakteristik denkleminin bir kökü s; gerçel kısmı yanıtın sönme hızını, sanal kısmı salınımın açısal frekansını verir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede RC devresi bir formüldür; üniversitede ilk çözdüğün diferansiyel denklemlerden biri. <strong>Devre Analizi</strong> derslerinde birinci ve ikinci mertebe devreler sistematik biçimde çözülür: başlangıç koşulları 0⁻'dan 0⁺'ya taşınır, yanıt doğal ve zorlanmış kısımlara ayrılır. Ardından <strong>Laplace dönüşümü</strong> gelir: türev s ile çarpmaya, başlangıç koşulu küçük bir kaynağa dönüşür ve seri RLC'nin kondansatör gerilimi için H(s) = 1/(LCs² + RCs + 1) transfer fonksiyonu yazılır. Paydanın kökleri sayfanın s düzleminde çizdiği kutuplardır; s = jω konunca Bode grafiği çıkar, E·H(s)/s'nin ters dönüşümü de osiloskoptaki basamak yanıtını verir. <strong>Sinyaller ve Sistemler</strong> dersinde aynı devre doğrusal ve zamanla değişmeyen bir sistemdir: dürtü yanıtı h(t) = (1/τ)e<sup>−t/τ</sup> ile evrişim, kare dalganın Fourier serisi ve süzgeç tasarımı orada buluşur. <strong>Elektronik</strong> dersinde işlemsel yükselteçle kurulan integral ve türev alıcılarla, 555 gibi zamanlayıcılarla ve sayısal hatlardaki çınlamayla karşılaşırsın.",
      "<strong>Kontrol Sistemleri</strong> dersi ikinci mertebe sistemi neredeyse bir dil gibi kullanır: aşma, tepe zamanı ve yerleşme süresi tasarım şartnamesidir; sayfadaki gölgeli kutup yolu, R değişirken çizilen bir <strong>kök yer eğrisidir</strong>; bir PID denetleyicisi de kapalı döngünün kutuplarını istenen ζ ve ω₀'a taşımanın aracıdır. Sayfanın arkasındaki yöntem sonraki adımı gösterir: devre <strong>durum uzayında</strong> ẋ = Ax biçiminde yazılır, çözümü x(t) = e<sup>At</sup>x(0) matris üstelidir; benzetim her adımda x ← e<sup>Ah</sup>x uyguladığı için lineer devrede kesin sonuç verir. Aynı denklem mekanikte arabanın süspansiyonunu, sismometreyi ve analog ölçü aletlerinin ibresini anlatır; ibre titremeden ve çabucak yerine otursun diye kritiğe yakın sönümlenir."
    ],
    "topics": [
      "Devre Analizi: birinci ve ikinci mertebe devreler",
      "Laplace dönüşümü ve transfer fonksiyonu",
      "Sinyaller ve Sistemler: evrişim ve Fourier serisi",
      "Elektronik: işlemsel yükselteçle integral ve türev alıcı",
      "Kontrol Sistemleri: ikinci mertebe yanıt ve PID",
      "Kök yer eğrisi",
      "Durum uzayı ve matris üsteli",
      "Mekanikte sönümlü salınıcı"
    ]
  },
  "quiz": [
    {
      "question": "Bir zaman sabiti sonunda başlangıç farkının ne kadarı kalır?",
      "answer": 1,
      "options": [
        "Yaklaşık %63",
        "Yaklaşık %37",
        "Tamamı",
        "Yarısı"
      ],
      "explanation": "Üstel azalma çarpanı 1/e, yaklaşık 0,368’dir."
    },
    {
      "question": "Sabit kapasitede direnci ikiye katlarsan aynı gerilime ulaşma süresi ne olur?",
      "answer": 2,
      "options": [
        "Yarıya iner",
        "Korunur",
        "İki katına çıkar",
        "Dört katına çıkar"
      ],
      "explanation": "RC çarpımı ikiye katlanınca aynı orana ulaşmak iki kat sürer."
    },
    {
      "question": "10 V kaynak ve 8 V kondansatör için seri direnç üzerindeki gerilim nedir?",
      "answer": 0,
      "options": [
        "2 V",
        "8 V",
        "10 V",
        "18 V"
      ],
      "explanation": "Gerilimlerin toplamı kaynak gerilimini verir. 10 − 8 = 2 V."
    }
  ],
  "next": [
    {
      "href": "alternatif-akim.html",
      "title": "Alternatif Akım: RLC ve Rezonans",
      "why": "Burada devreyi bir basamakla dürttün, orada sinüsle sürersin: geçici terim sönünce kalan kararlı durumu fazörler çözer. Buradaki ζ, oradaki rezonans eğrisinde Q = 1/(2ζ) olarak geri döner."
    },
    {
      "href": "elektrik-devresi-simulasyonu.html",
      "title": "Doğru Akım Devreleri",
      "why": "Geçici rejimin bittiği yer: t → ∞'da kondansatör açık devre, bobin düz tel olur ve geriye Ohm ile Kirchhoff kalır. İç direnç r kaydırıcısı, buradaki τ'ya eklenen pil direncinin ta kendisidir."
    },
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "RLC’nin mekanik ikizi: kütle bobinin, yay sabiti 1/C’nin, sönüm de direncin yerini alır. Periyodu T = 2π√(m/k) ile ölç, sonra sönümün üç rejimini ve rezonans eğrisini aynı denklemin öteki yüzü olarak gör."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Sönümün denklemdeki yüzü: İkinci mertebe ve rezonans sekmesinde m = 1 iken k'yı 2'ye çek, c kaydırıcısını 2√k ≈ 2.83'ün iki yanında gezdir; Rejim satırı az sönümlüden aşırı sönümlüye geçer. Bu eşik, buradaki R<sub>kritik</sub> = 2√(L/C)'dir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 2, 10.5 RC Circuits",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits",
      "note": "Şarj ve deşarjın Kirchhoff'tan türetilmesi, τ = RC, flaş ve 555 zamanlayıcı gibi uygulamalar, çözümlü örneklerle (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · University Physics Vol. 2, 14.6 RLC Series Circuits",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits",
      "note": "Seri RLC'nin ikinci mertebe denklemi, az, kritik ve aşırı sönüm ve sönümlü yay–kütle benzetmesi (İngilizce)."
    },
    {
      "title": "Wikipedia · LC circuit (History)",
      "url": "https://en.wikipedia.org/wiki/LC_circuit",
      "note": "Savary'nin 1826'daki mıknatıslanmış iğneleri, Henry'nin 1842 deneyi, Thomson'ın 1853 hesabı, Feddersen'in dönen aynası ve Hertz, kaynaklarıyla (İngilizce)."
    },
    {
      "title": "Wikipedia · 555 timer IC",
      "url": "https://en.wikipedia.org/wiki/555_timer_IC",
      "note": "Camenzind'in 1971 tasarımı, üçte bir ve üçte iki eşikleri, tek darbe süresi t = ln 3·RC ve salınım kipinde ln 2 formülleri (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kondansatörün son voltu niçin daha uzun sürer?",
    "intro": "Boş bir kondansatörü direnç üzerinden 10 voltluk kaynağa bağlıyorsun. İlk saniyede 6 voltu geçiyor. İkinci saniyede bir 6 volt daha eklense ne olurdu?",
    "lens": "Kaynağın yatay çizgisi ile gerilim eğrisi arasındaki açıklığa bak. Eşit süreler sonunda ne kadarının kaldığını iki direnç için karşılaştır.",
    "takeaway": "Her zaman sabitinde geriye aynı oranda fark kalır. Bu yüzden eşit sürelerde eklenen gerilim gittikçe küçülür.",
    "practice": "Son birkaç voltu izle"
  }
};
