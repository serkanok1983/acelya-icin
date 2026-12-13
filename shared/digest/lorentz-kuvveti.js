window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["lorentz-kuvveti"] = {
  "predict": "Sağa doğru yola çıkan parçacığın izi ilk anda hangi yöne kıvrılır?",
  "transfer": {
    "prompt": "Kütleleri ve süratleri aynı, yükleri eşit büyüklükte ve zıt işaretli iki parçacık düzgün bir manyetik alana aynı yönde dik giriyor. İzlerinden hangisi daha sıkı kıvrılır?",
    "answer": "İzlerin yarıçapları eşittir, çünkü yarıçapı belirleyen bağıntıda yükün mutlak değeri yer alır. Yükün işareti kuvvetin yönünü ters çevirir. Bu yüzden izler giriş doğrultusunun iki yanına doğru kıvrılır."
  },
  slug: "lorentz-kuvveti",
  title: "Lorentz Kuvveti: Hıza Aldırmayan Saat",
  field: "Fizik",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Manyetik alan yüklü bir parçacığın süratini değiştiremez, yalnızca yolunu büker. Bu tek kural siklotronu, kütle spektrometresini, kutup ışıklarını ve füzyon plazmasını aynı denklemde buluşturur.",
  hook:
    "Bir proton 0,1 teslalık düzgün bir manyetik alana dik olarak saniyede bin kilometre hızla giriyor. Yarıçapı yaklaşık 10,4 santimetre olan bir çemberi 656 nanosaniyede tamamlıyor. Sürati iki katına çıkardığında çemberin yarıçapı da iki katına çıkıyor. Peki bir tur ne kadar sürer?",
  bigIdea:
    "Manyetik kuvvet <em>F = q·v×B</em> hıza dik olduğundan parçacığın sürati değişmez. Düzgün manyetik alana dik giren yüklü parçacık, başka bir kuvvet yoksa çember çizer. Klasik modelde tur süresi <em>T = 2πm/(|q|B)</em> olur. Alan boyunca da hareket varsa iz bir sarmala dönüşür.",
  story: [
    "Hareket eden bir yükün hangi kuvveti hissettiğini bulmak sanıldığından zor çıktı. 1881'de 24 yaşındaki J. J. Thomson, Maxwell'in denklemlerinden yola çıkarak manyetik alanda ilerleyen yüklü bir cisme etkiyen kuvveti türetti; vektörel biçimi doğru bulduğu hâlde birkaç hesap hatası ve yerdeğiştirme akımını eksik ele alması yüzünden sonucu yarıya indirdi: F = (q/2)·v×B. Hatayı 1885 ve 1889'da, kendi kendini yetiştirmiş İngiliz fizikçi Oliver Heaviside düzeltti. Hollandalı Hendrik Antoon Lorentz ise 1892–1895 arasında yayımladığı kuramda maddenin içinde küçük yüklü parçacıklar bulunduğunu varsaydı ve her birine etkiyen elektrik ve manyetik kuvveti tek bir yasada birleştirdi: <strong>F = q(E + v×B)</strong>. Varsayım cesurdu, çünkü o yıllarda böyle bir parçacığı henüz kimse görmemişti. Lorentz, manyetik alanda tayf çizgilerinin yarılmasını bu kuramla açıkladığı için 1902 Nobel Fizik Ödülü'nü, yarılmayı gözleyen Pieter Zeeman ile paylaştı.",
    "Parçacığı 1897'de, yarım çarpanı yazan adamın ta kendisi buldu. Thomson, katot ışınlarının elektrik alandaki sapmasını manyetik alandaki sapmasıyla karşılaştırarak kütle/yük oranlarını ölçtü: oran, hidrojen iyonununkinden bin kattan daha küçüktü ve ışın hangi katottan, hangi gazdan çıkarsa çıksın aynıydı. Atomdan küçük ilk parçacık, <strong>elektron</strong>, Lorentz kuvvetinin terazisinde tartılmıştı; Thomson 1906 Nobel Fizik Ödülü'nü aldı. 1912'de asistanı Francis Aston ile neon iyonlarını elektrik ve manyetik alandan geçirdiklerinde fotoğraf plakasında bir değil iki iz belirdi: kütle 20 ve 22'ye karşılık gelen. Kararlı bir elementin izotoplarına dair ilk kanıt buydu; ikinci izin gerçekten başka bir neon olduğunu Aston'un 1919'da kurduğu kütle spektrografı kesinleştirdi. Aston 1922 Nobel Kimya Ödülü'nü aldı ve geliştirdiği aletlerle zamanla 212 doğal izotop tanımladı. Sayfadaki spektrometre ise Arthur Dempster'in 1918'de Chicago'da kurduğu, iyonlara yarım çember çizdiren düzeneğin idealleştirilmiş hâlidir. Dempster 1935'te doğal uranyumun yalnızca binde 7'sini oluşturan uranyum-235'i kendi tasarladığı bir spektrometreyle buldu.",
    "1929'da bir akşam, Berkeley'deki Kaliforniya Üniversitesi'nin kütüphanesinde dergilere göz gezdiren Ernest Lawrence, Rolf Widerøe adlı Norveçli bir mühendisin pozitif iyonları art arda küçük gerilimlerle hızlandırma fikrini anlatan Almanca makalesine rastladı. Nobel konuşmasında anlattığına göre Almancayı rahat okuyamadığı için yalnızca şekillere ve fotoğraflara baktı ve fikri hemen kavradı. Düz bir hızlandırıcı metrelerce uzun olacaktı; Lawrence iyonları bir manyetik alanla çembere sokup aynı iki elektrottan defalarca geçirmeyi düşündü. Küçük bir hesap işin sırrını verdi: düzgün alanda iyonların açısal hızı enerjilerinden bağımsızdır. Hızlanan iyon daha büyük bir çember çizer ama turunu aynı sürede bitirir; böylece sabit frekanslı tek bir radyo vericisi onu her yarım turda tam zamanında iter. Öğrencisi M. Stanley Livingston'ın 11 santimetrelik makinesi 2 Ocak 1931'de çalıştı ve D biçimli elektrota 1 000 volttan az gerilim uygulayarak 80 000 voltluk protonlar üretti. Ardından gelen <strong>siklotronlar</strong> 1930'ların en güçlü hızlandırıcıları oldu ve Lawrence 1939 Nobel Fizik Ödülü'nü aldı. Aynı konuşmada bir haksızlığı da düzeltti: çoklu hızlandırma ilkesini ilk kez 1924'te İsveçli Gustaf Ising yayımlamıştı ve Lawrence onu bu yöntemlerin “babası” diye andı.",
    "Aynı kural gökyüzünde de iş başında. Güneş rüzgârının enerjisiyle hızlanan elektronlar Dünya'nın alan çizgilerine sarılarak kutup bölgelerine iner ve atmosferdeki oksijen ve azotu parlatır: kutup ışıkları. Alan kutuplara doğru güçlendiği için birçok parçacık oraya varamadan bir aynadan yansır gibi geri döner ve iki yarıküre arasında gidip gelir. Bu tuzaklanmış parçacık kuşaklarını ilk uydular buldu (Sovyet Sputnik 2, Amerikan Explorer 1 ve 3). Explorer 1'in Geiger sayacı 1958'de, 2 000 kilometrenin üstünde garip biçimde hiç sayım göstermiyordu; Explorer 3'ün kaydı, sayacın bozulmadığını, parçacık seli altında doyduğunu gösterdi. Kuşaklar bugün, sonucu 1958'de duyuran James Van Allen'ın adıyla anılıyor. Füzyon araştırmacıları yüz milyon derece mertebesindeki plazmayı duvarlardan uzak tutmak için aynı denklemle uğraşır ve parçacık yollarını çoğu zaman J. P. Boris'in 1970'te yayımladığı yöntemle hesaplar; sayfadaki laboratuvar da bu yöntemi kullanıyor.",
  ],
  core: [
    {
      heading: "Hıza dik kuvvet: itmeden yön değiştirmek",
      body:
        "Durgun bir yüke manyetik alan hiçbir şey yapmaz; kuvvet ancak yük hareket ederken doğar ve hem hıza hem alana diktir. Yönünü <strong>sağ el kuralı</strong> verir: parmaklarını hız yönünde tutup alana doğru kıvırırsan başparmağın v×B'yi, yani pozitif bir yüke etkiyen kuvveti gösterir; elektronda kuvvet tam ters yöndedir. Kuvvet hıza hep dik olduğu için yol boyunca hiç <strong>iş</strong> yapmaz: parçacığın süratini ne artırır ne azaltır, yalnızca yolunu büker. Hız alana paralelse kuvvet sıfırdır, dikse en büyüktür. Sayfada Serbest senaryoda Hız |v| ve Kinetik enerji satırlarının Fark sütunu bu yüzden hep 0.00 % gösterir.",
      formula: "F<sub>B</sub> = q·v × B,   |F<sub>B</sub>| = |q|·v·B·sin θ",
      formulaNote: "θ hız ile alan arasındaki açı. Kuvvet her an hıza dik olduğundan gücü P = F·v sıfırdır; kinetik enerji değişmez.",
    },
    {
      heading: "Çember: yarıçap hızla büyür, tur süresi yerinde durur",
      body:
        "Büyüklüğü sabit ve hep hıza dik bir kuvvet parçacığı düzgün çembersel harekete sokar: manyetik kuvvet merkezcil kuvvet görevini üstlenir, |q|vB = mv²/r. Buradan çıkan yarıçapa plazma fiziğinde <strong>Larmor yarıçapı</strong> denir. Tur süresi çevrenin hıza bölümüdür ve hız sadeleşir: iki kat hızlı parçacık iki kat büyük çember çizer ama turunu aynı sürede bitirir. Geriye yalnızca yüke, kütleye ve alana bağlı bir <strong>siklotron frekansı</strong> kalır; bir teslalık alanda proton saniyede 15.25 milyon, elektron 27.99 milyar tur atar. Dönme yönünü yükün işareti seçer: alan ekrandan dışarı bakarken pozitif yük saat yönünde, negatif yük tersine döner. Sayfada 1.00×10⁶ m/s hızla 100 mT'lık alana giren proton 10.44 cm, elektron 56.86 µm yarıçaplı çember çizer; oranları, kütle oranı olan 1836'dır.",
      formula: "r = mv/(|q|B),   T = 2πr/v = 2πm/(|q|B),   f<sub>c</sub> = |q|B/(2πm)",
      formulaNote: "Hız yalnızca yarıçapta görünür. Alanı iki katına çıkarmak hem yarıçapı hem tur süresini yarıya indirir.",
    },
    {
      heading: "Sarmal: alan çizgisi boyunca serbest yolculuk",
      body:
        "Hız alana tam dik değilse onu iki parçaya ayır. Alana dik bileşen v<sub>⊥</sub> az önceki çemberi çizer; alana paralel bileşen v<sub>‖</sub> hiçbir kuvvet görmez ve değişmeden kalır. İkisi birlikte bir <strong>sarmal</strong> verir: parçacık alan çizgisine yay gibi dolanarak ilerler, bir turda aldığı yola sarmalın <strong>adımı</strong> denir. Sayfada B ile açı α'yı 60°'ye indir: yarıçap 9.04 cm'ye düşer, periyot yine 656.0 ns'dir, adım 32.80 cm olur; yandan görünüm penceresi sarmalı gösterir. Alan düzgün değilse ilginç bir şey olur: parçacık alanın güçlendiği bölgeye ilerlerken v<sub>‖</sub> azalır, sıfırlanabilir ve parçacık geri döner. Bu <strong>manyetik ayna</strong>, Van Allen kuşaklarındaki parçacıkları kutuplar arasında hapseder; sayfadaki alan düzgün olduğu için ayna burada görünmez.",
      formula: "v<sub>⊥</sub> = v·sin α,   v<sub>‖</sub> = v·cos α,   p = v<sub>‖</sub>·T = 2πm·v·cos α/(|q|B)",
      formulaNote: "α hız ile alan arasındaki açı. α = 90°'de sarmal düz bir çembere, α = 0°'de alan boyunca düz bir çizgiye döner.",
    },
    {
      heading: "Çapraz alanlar: hız seçici ve E×B sürüklenmesi",
      body:
        "Manyetik alana dik bir elektrik alanı eklenince manyetik kuvvetin bir rakibi olur. E×B yönünde v = E/B hızıyla giden parçacıkta elektrik kuvveti qE ile manyetik kuvvet qvB eşit ve zıttır; parçacık sapmadan geçer. Koşulda ne yük ne kütle vardır: <strong>hız seçici</strong> her parçacık için aynı hızı süzer. Daha derin bakış şudur: E×B/B² hızıyla giden bir gözlemciye göre elektrik alanı kaybolur ve parçacık yalnızca çember çizer. Laboratuvardan bakınca bu, çemberin kendisinin yana kaymasıdır: <strong>E×B sürüklenmesi</strong>. Pozitif ve negatif yükler zıt yönlerde döner ama aynı yöne, aynı hızla kayar. Durgun başlayan parçacığın yolu sivri uçlu bir <em>sikloit</em>tir; kayan çerçevedeki dönme hızı E/B'den büyükse yol ilmek atar, küçükse dalgalanır.",
      formula: "v<sub>d</sub> = E × B / B²,   |v<sub>d</sub>| = E/B,   r′ = m·|v₀ − v<sub>d</sub>|/(|q|B)",
      formulaNote: "Sürüklenme hızında yük ve kütle yoktur; onlar yalnızca dönmenin yarıçapını ve yönünü belirler.",
    },
    {
      heading: "Hareket denklemi ve modelin sınırları",
      body:
        "Lisans düzeyinde yasa bir diferansiyel denklemdir. B = Bẑ ve E = Eŷ için bileşenler dvₓ/dt = ω·v<sub>y</sub> ve dv<sub>y</sub>/dt = ω·(E/B − vₓ) olur; burada ω = qB/m. u = vₓ − E/B yazınca iki denklem bir harmonik salınıcıya döner, karmaşık w = u + i·v<sub>y</sub> ile de tek satıra iner. Hız vektörünün ucu (E/B, 0) noktası çevresinde ω açısal hızıyla bir çember çizer: sayfanın grafiğinde vₓ(t)'nin kesikli E/B çizgisi çevresinde salınması budur. Model başlıca üç yerde bozulur. Hız ışığa yaklaşınca mv yerine göreli momentum p = γmv gelir; r = p/(|q|B) korunur ama tur frekansı γ kat düşer, bu yüzden sayfa 0.1c'nin üstünde uyarır. İvmelenen yük ışınım yayıp enerji kaybeder; aynı alanda ve hızda elektronun ışınım gücü protonunkinin yaklaşık 3.4 milyon katıdır. Alan düzgün değilse dönme merkezi de yavaşça sürüklenir.",
      formula: "m·dv/dt = q(E + v × B)   ⇒   dw/dt = −iω·w,   w(t) = w₀·e<sup>−iωt</sup>",
      formulaNote: "ω = qB/m işaretlidir: B ekrandan dışarıyken pozitif yükte w saat yönünde döner. Göreli durumda yasa dp/dt = q(E + v × B) biçiminde aynen kalır.",
    },
  ],
  lab: {
    intro:
      "Laboratuvar, ekrana dik düzgün bir manyetik alanda (⊙ dışarı, ⊗ içeri) ve gerektiğinde ekran düzleminde +y yönündeki bir elektrik alanında yüklü parçacıkların yolunu adım adım hesaplar. <strong>Senaryo</strong> menüsünde dört düzenek var: Serbest (yalnız B), Hız seçici (E ⟂ B), E×B sürüklenmesi ve Kütle spektrometresi (izotoplar). <strong>Parçacık</strong> menüsü elektron, pozitron, proton ve alfa parçacığı sunar; <strong>Yük q</strong> ve <strong>Kütle m</strong> kaydırıcılarıyla kendi parçacığını da kurabilirsin. <strong>Hız v</strong>, <strong>Manyetik alan |B|</strong> ve <strong>B yönü</strong> her senaryoda vardır; <strong>B ile açı α</strong> yalnız Serbest'te, <strong>Fırlatma yönü φ</strong> Serbest ve E×B'de, <strong>Elektrik alanı E (+y)</strong> Hız seçici ve E×B'de, <strong>İzotop takımı</strong> menüsü yalnız spektrometrede görünür. Her değişiklik deneyi baştan başlatır ve görünümü yeni yörüngeye göre yeniden ölçekler: çemberin ekrandaki boyu hep benzer kalır, gerçek boyu tablodan ve sol alttaki ölçek çubuğundan okunur. Serbest ve E×B'de tuvale tıklayarak parçacığı başka bir noktadan da başlatabilirsin. Tablo, yörüngeden ölçülen değeri formülün verdiğiyle yan yana yazar; periyot yaklaşık bir buçuk turdan sonra “ölçülüyor…” yazısının yerini alır. Fark sütunundaki ±0.01 % bir arıza değil, yöntemin bilinen imzasıdır: sayfa turda 200 adım atan <strong>Boris itici</strong>yi kullanır ve bu yöntem her adımda hızı ωΔt yerine biraz daha az, 2·arctan(ωΔt/2) kadar döndürür. Bu yüzden tur süresi yüz binde 8, adımların çizdiği çokgenin yarıçapı yüz binde 12 büyük çıkar; hızın büyüklüğü ise hiç değişmez.",
    experiments: [
      {
        title: "Hız iki katına: çember mi büyür, saat mi hızlanır?",
        predict:
          "Serbest senaryoda bir proton 1.00×10⁶ m/s hızla 100 mT'lık alanda 10.44 cm yarıçaplı bir çember çiziyor. Hızı iki katına çıkarırsan yarıçap, periyot ve kinetik enerji kaç katına çıkar? Hızı değil de alanı iki katına çıkarırsan ne değişir?",
        do: "Senaryo: Serbest (yalnız B), Parçacık: Proton, Manyetik alan |B|: 100 mT. Yarıçap r ve Periyot T satırlarını oku. Hız v'yi 2.00×10⁶ m/s'ye, sonra 5.00×10⁵ m/s'ye getir; her seferinde periyot satırı dolana kadar bekle. Son olarak hızı 1.00×10⁶ m/s'ye döndür ve |B|'yi 200 mT yap.",
        observe:
          "Yarıçap 10.44 → 20.88 → 5.220 cm olur; periyot üç hızda da 656.0 ns'dir (kuram 655.9 ns). Kinetik enerji 5.220 → 20.88 → 1.305 keV: hızın karesiyle. Ekrandaki çember hep aynı boyda görünür, çünkü görünüm yarıçapa uyar; büyümeyi Yarıçap satırı ve ölçek çubuğu gösterir. Zaman ölçeği 1 s = 200 ns'de kaldığı için her çember ekranda yaklaşık 3.3 saniyede kapanır. 200 mT'da yarıçap 5.220 cm'ye, periyot 328.0 ns'ye iner: aynı ölçekte çember artık 1.6 saniyede, iki kat hızlı döner.",
        explain:
          "r = mv/(|q|B) hızla doğru orantılıdır; T = 2πm/(|q|B) ise hız içermez: iki kat hızlı parçacık iki kat uzun yolu aynı sürede alır. Lawrence'ın siklotronu bu yüzden sabit frekansla çalışır. Fark sütunundaki +0.01 %, Boris adımlarının tur süresini yüz binde 8 uzatmasıdır; 655.9 ile 656.0 arasındaki görünür fark bunun yuvarlamayla büyümüş hâlidir.",
      },
      {
        title: "Hız seçici: yalnızca tek bir hız dümdüz geçer",
        predict:
          "E = 100 kV/m ve |B| = 100 mT iken hangi hızdaki proton sapmadan geçer? Daha hızlı bir proton yukarı mı, aşağı mı sapar? Aynı hızda gönderilen bir elektron ne yapar?",
        do: "Senaryo: Hız seçici (E ⟂ B). Önerilen değerlerle (Proton, Hız v 1.00×10⁶ m/s) tabloyu oku. Hız v'yi 1.20×10⁶, sonra 8.00×10⁵ m/s yap. Ardından Parçacık menüsünden Elektron seçip hızı önce 1.00×10⁶, sonra 1.20×10⁶ m/s'ye getir.",
        observe:
          "1.00×10⁶ m/s'de iz dümdüzdür: En büyük sapma y 0 m, Dönme yönü “dönmüyor”, mor qE ve pembe qv×B okları eşit ve zıt. 1.20×10⁶ m/s'de proton −4.176 cm (aşağı), 8.00×10⁵ m/s'de 4.176 cm (yukarı) sapar; Ortalama yatay hız ikisinde de 1.000×10⁶ m/s'dir. Elektron 1.00×10⁶ m/s'de düz geçer, 1.20×10⁶ m/s'de 22.75 µm yukarı sapar.",
        explain:
          "Denge koşulu qE = qvB'de yük de kütle de sadeleşir: v = E/B. Dengeden sapan parçacık E/B hızıyla kayan bir çember çizer ve en büyük sapma bu çemberin çapıdır: y = −2m(v − E/B)/(qB). Yükün işareti değişince iki kuvvet birlikte döner; denge bozulmaz ama sapma yönü tersine çevrilir. Thomson 1897'de katot ışınlarının hızını tam bu dengeyle ölçmüştü.",
      },
      {
        title: "E×B: herkes aynı yöne, aynı hızla kayar",
        predict:
          "E×B sürüklenmesi senaryosunda parçacık durgun başlıyor. Proton, elektron ve alfa parçacığı hangi yöne, hangi hızla kayar? 1836 kat hafif olan elektron daha mı hızlı gider, yoksa ters yöne mi?",
        do: "Senaryo: E×B sürüklenmesi (Proton, v = 0, E = 100 kV/m, |B| = 100 mT). Tabloyu oku; sonra Parçacık menüsünden önce Elektron, ardından Alfa parçacığı seçeneğini seç. En sonda Proton'a dön, Hız v'yi 3.00×10⁶ m/s yap ve yolun biçimine bak.",
        observe:
          "Üçünde de Sürüklenme hızı vₓ 1.000×10⁶ m/s, yön +x (sağa). Dönme yarıçapı r′ proton için 10.44 cm, elektron için 56.86 µm, alfa için 20.74 cm; elektron saat yönünün tersine, ötekiler saat yönünde döner. Yol sivri uçlu bir sikloittir ve grafikte vₓ(t), kesikli E/B çizgisi çevresinde 0 ile 2E/B arasında salınır. 3.00×10⁶ m/s'de r′ 20.88 cm olur ve yol ilmek atar; sürüklenme yine 1.000×10⁶ m/s.",
        explain:
          "E/B hızıyla giden çerçevede elektrik alanı yoktur; orada her parçacık yalnızca döner. Yük ve kütle dönmenin yarıçapını ve yönünü belirler, kaymanın hızını değil. Bu yüzden çapraz alanlar bir plazmadaki elektronları ve iyonları birlikte taşır. Yolun ilmek mi, sivri uç mu, dalga mı olacağını |v₀ − v<sub>d</sub>| ile E/B'nin karşılaştırması seçer: durgun başlangıçta ikisi eşittir.",
      },
      {
        title: "Neonun iki yüzü: kütle spektrometresi",
        predict:
          "Ne-20⁺ ve Ne-22⁺ iyonları aynı hız ve yükle yarıktan giriyor. Kütleleri yüzde 10 farklıysa dedektördeki izleri yüzde kaç farklı yere düşer? Alanı iki katına çıkarınca iki iz arasındaki mesafe ne olur?",
        do: "Senaryo: Kütle spektrometresi (izotoplar), İzotop takımı: Neon (Hız v 1.00×10⁵ m/s, |B| 100 mT). İki iyon da dedektöre inince iz konumlarını ve ayrımı oku. Sonra |B|'yi 200 mT yap. En sonda alanı 100 mT'ya döndür ve İzotop takımı menüsünden Uranyum'u seç.",
        observe:
          "Ne-20⁺ 41.45 cm'ye (kuram 41.44 cm), Ne-22⁺ 45.59 cm'ye (kuram 45.58 cm) düşer; ayrım 4.143 cm (kuram 4.144 cm). 200 mT'da izler 20.72 ve 22.79 cm'ye, ayrım 2.072 cm'ye iner. Uranyumda U-235⁺ 4.873 m'ye, U-238⁺ 4.935 m'ye düşer: yaklaşık 4.9 metre çaplı yarım çemberlerin sonunda aralarında yalnızca 6.232 cm kalır.",
        explain:
          "Aynı hız ve yükte r = mv/(|q|B) kütleyle orantılıdır; yüzde 10 ağır iyon yüzde 10 uzağa düşer. Ayrımdaki −0.01 %, bütün iyonların tek bir zaman adımını paylaşmasından gelir: ağır iyon turda daha çok adım atar ve hatası biraz küçülür. Uranyum izotoplarının kütleleri yalnızca yüzde 1.3 farklıdır; kalutronlarda ayırma işinin neden bu kadar zahmetli olduğunu bu küçük fark açıklar.",
      },
    ],
  },
  wow: [
    {
      title: "Antimadde, bir izin büküldüğü yönde saklıydı",
      body:
        "2 Ağustos 1932'de Caltech'te Carl Anderson, güçlü bir mıknatısın içindeki bulut odasında kozmik ışın izlerini fotoğraflıyordu. Odayı ikiye bölen 6 mm'lik kurşun levha bir yön işaretiydi: levhayı geçen parçacık enerji yitirip daha sıkı kıvrılır. Bir iz, bükülme yönüne göre pozitif yüklüydü; ama eğrilik yalnızca momentumu verir ve bu momentumdaki bir proton levhadan sonra çok daha kısa bir iz bırakırdı. Parçacık elektron kadar hafifti: elektronun pozitif ikizi <strong>pozitron</strong>, ilk antimadde parçacığı. Benzer izler daha önce de görülmüş ama açıklanamamıştı; Anderson 1936 Nobel Fizik Ödülü'nü aldı. Sayfada Elektron ile Pozitron'u sırayla seç: aynı 56.86 µm'lik çember, ters dönüş.",
    },
    {
      title: "Hazineden ödünç alınan 13 bin ton gümüş",
      body:
        "Lawrence, siklotronunu iyonları 180 derece büken bir kütle spektrometresine çevirdi: <strong>kalutron</strong>. Manhattan Projesi'nde Oak Ridge'deki Y-12 tesisinde, Hiroşima'ya atılan bombanın uranyum-235'i büyük ölçüde bu makinelerde zenginleştirildi. Mıknatıs sargıları için gereken bakır savaş yıllarında kıttı; ABD Hazinesi'nden yaklaşık 13 300 ton gümüş ödünç alındı, şeritler hâline getirilip bobinlere sarıldı. Savaştan sonra sargılar söküldü, eritildi ve Hazine'ye geri verildi; kaybolan gümüş yüzde 0.036'dan azdı. Son 61 ton 1970'te iade edildi. Sayfanın uranyum takımında iki izotopun yalnızca 6.2 cm arayla düştüğünü görmek, bu zahmetin nedenini anlatır.",
    },
    {
      title: "27 kilometrelik halka, tanıdık bir formülden",
      body:
        "CERN'deki Büyük Hadron Çarpıştırıcısı'nda, tasarım enerjisi 7 TeV olan protonları halkada tutan da Lorentz kuvvetidir; göreli hızlarda yalnızca mv'nin yerini momentum alır: r = p/(|q|B). 1232 süperiletken dipol mıknatıs 1.9 K'de 8.33 T üretir; hesap 2.8 km eder, makinenin bükülme yarıçapı da gerçekten 2804 m'dir. Halka 26.7 km iken yarıçap neden 4.2 km değil? Bükme yalnızca mıknatısların içinde olur: 14.3 metrelik 1232 dipol uç uca 17.6 km eder, tam 2804 m yarıçaplı bir çemberin çevresi. Protonlar 450 GeV ile girerken alan yalnızca 0.54 T'dır ve enerjiyle birlikte artırılır. Siklotronda alan sabit, yarıçap büyür; senkrotronda yarıçap sabit, alan büyür.",
    },
  ],
  worked: {
    title: "Thomson'ın terazisi: elektronun yük/kütle oranı",
    prompt:
      "Bir elektron demeti, birbirine dik E = 2.00×10⁴ V/m ve B = 1.00 mT alanlarından sapmadan geçiyor. Elektrik alanı kapatılınca demet r = 11.37 cm yarıçaplı bir çembere bükülüyor. Elektronların hızını ve e/m oranını bul, sonucu protonunkiyle karşılaştır ve göreli olmayan modelin yeterli olup olmadığını denetle.",
    steps: [
      "Denge koşulunu yaz: eE = evB, yani v = E/B = (2.00×10⁴ V/m)/(1.00×10⁻³ T) = 2.00×10⁷ m/s. Birim denetimi: 1 T = 1 V·s/m² olduğundan (V/m)/(V·s/m²) = m/s.",
      "Yalnız B varken manyetik kuvvet merkezcil kuvveti sağlar: evB = mv²/r. Buradan e/m = v/(rB) = (2.00×10⁷ m/s)/(0.1137 m × 1.00×10⁻³ T) ≈ 1.759×10¹¹ C/kg; 1 T = 1 kg/(C·s) olduğundan 1/(T·s) = C/kg. İki adım birleşince e/m = E/(rB²) olur: iki alan ve bir eğrilik, parçacığı tartmaya yeter.",
      "Protonla karşılaştır: (e/m)<sub>p</sub> = (1.602×10⁻¹⁹ C)/(1.673×10⁻²⁷ kg) ≈ 9.58×10⁷ C/kg. Oran 1.759×10¹¹ / 9.58×10⁷ ≈ 1836: aynı yükü taşıyan elektron protondan 1836 kat hafiftir. Thomson 1897'de bu oranın binden büyük olduğunu bulmuştu.",
      "Göreliliği denetle: v/c = 2.00×10⁷ / 3.00×10⁸ ≈ 0.067, γ = 1/√(1 − 0.067²) ≈ 1.002. Düzeltme binde 2'dir; model yeterlidir. Kinetik enerji ½mv² = ½ × 9.11×10⁻³¹ kg × (2.00×10⁷ m/s)² ≈ 1.82×10⁻¹⁶ J ≈ 1.14 keV, yani demet yaklaşık 1.1 kV'luk bir gerilimle hızlandırılmıştır.",
      "Sayfada dene: Senaryo Hız seçici, Parçacık Elektron, Hız v 2.00×10⁷ m/s, |B| 1.00 mT, E 20.0 kV/m seç; durum satırı “sapmadan geçer” der. Sonra Senaryo'yu Serbest (yalnız B) yap: değerler korunur ve tablo Yarıçap r 11.37 cm, Kinetik enerji 1.137 keV gösterir.",
    ],
    result:
      "Dengelenmiş alanlardan geçen demetin sürati 2,00 × 10⁷ m/s, eğrisinden çıkarılan yük/kütle oranının büyüklüğü yaklaşık 1,76 × 10¹¹ C/kg’dır. Eğrilik yönü yükün işaretini de gösterir. Yalnız bu ölçümlerle elektronun yükünü ve kütlesini ayrı ayrı belirleyemezsin.",
  },
  misconceptions: [
    {
      myth: "Siklotronda parçacıkları mıknatıs hızlandırır.",
      truth:
        "Manyetik kuvvet hıza dik olduğu için iş yapmaz. Enerjiyi, iki D biçimli elektrot arasındaki aralıkta yön değiştiren elektrik alanı verir; mıknatısın işi parçacığı çembere sokup her yarım turda aralığa geri getirmektir. Sayfada Serbest senaryoda hangi hızı ve alanı seçersen seç, Kinetik enerji satırı tur boyunca hiç değişmez ve Fark sütunu 0.00 % gösterir.",
    },
    {
      myth: "Manyetik kuvvet, elektrik kuvveti gibi alan çizgileri boyunca etkir.",
      truth:
        "Elektrik kuvveti qE alanla aynı doğrultudadır; manyetik kuvvet ise hem alana hem hıza diktir. Alan çizgisi boyunca giden parçacık hiç manyetik kuvvet hissetmez; kutup ışıklarını yakan elektronların alan çizgilerini ray gibi izleyebilmesi bundandır. Sayfanın Serbest senaryosunda alan ekrana diktir, turuncu F oku ise ekran düzleminde kalır ve her an turkuaz hız okuna diktir.",
    },
    {
      myth: "Sağ el kuralı, yük ne olursa olsun kuvvetin yönünü doğrudan gösterir.",
      truth:
        "Kural yalnızca v×B'nin yönünü verir; kuvvet q·v×B olduğundan negatif yükte tam tersidir. Bu yüzden aynı alanda proton ile elektron zıt yönlerde döner. Sayfada Parçacık menüsünden Proton ile Elektron'u karşılaştır: Dönme yönü kartı “saat yönünde ↻” ve “saat yönünün tersine ↺” yazar. B yönü menüsünden alanı ⊗ yapmak da dönüşü çevirir.",
    },
    {
      myth: "Çapraz E ve B alanlarında pozitif ve negatif yükler zıt yönlere sürüklenir.",
      truth:
        "Sürüklenme hızı E×B/B²'de ne yük ne kütle vardır: sayfada proton, elektron ve alfa parçacığı aynı yöne, aynı 1.000×10⁶ m/s ile kayar; yalnızca dönme yönleri ve yarıçapları farklıdır. Yüke göre ayrışma ancak qE dışında bir kuvvet (yerçekimi, alanın eğriliği ya da şiddetindeki değişim) ya da çarpışmalar işe karıştığında görülür: F kuvvetinin yol açtığı sürüklenme F×B/(qB²) olur ve işareti q'ya bağlıdır.",
    },
  ],
  glossary: [
    { term: "Lorentz kuvveti", definition: "Yüklü bir parçacığa elektrik ve manyetik alanların birlikte uyguladığı kuvvet, F = q(E + v×B)." },
    { term: "Siklotron frekansı", definition: "Düzgün manyetik alanda yüklü parçacığın saniyedeki tur sayısı, f = |q|B/(2πm); göreli olmayan hızlarda hızdan bağımsızdır." },
    { term: "Larmor yarıçapı", definition: "Parçacığın alana dik düzlemde çizdiği çemberin yarıçapı, r = m·v<sub>⊥</sub>/(|q|B); dönme yarıçapı da denir." },
    { term: "Manyetik ayna", definition: "Alanın güçlendiği bölgeye doğru ilerleyen sarmal parçacığın alan boyunca hızını yitirip geri yansıdığı düzen." },
    { term: "Hız seçici (Wien filtresi)", definition: "Birbirine dik E ve B alanlarından yalnızca v = E/B hızındaki yüklü parçacıkları sapmadan geçiren düzenek." },
    { term: "E×B sürüklenmesi", definition: "Çapraz E ve B alanlarında dönme merkezinin E×B/B² hızıyla kayması; yükten ve kütleden bağımsızdır." },
    { term: "Kütle spektrometresi", definition: "İyonları kütle/yük (m/q) oranına göre ayırıp sayan ölçüm aleti; manyetik türünde ayrımı iyonların alanda çizdiği yarıçap yapar." },
    { term: "Boris itici", definition: "Yüklü parçacığın yolunu küçük zaman adımlarıyla hesaplayan, manyetik alanda hızın büyüklüğünü tam koruyan sayısal yöntem (1970)." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede F = qvB·sin θ ve r = mv/(qB) ezberlenecek iki ayrı formüldür. <strong>Fizik II</strong> derslerinde ilki F = q·v×B vektör çarpımının büyüklüğü, ikincisi bu kuvvetle yazılmış Newton'un ikinci yasası olarak çıkar; Hall etkisi, kütle spektrometresi ve siklotron da aynı bölümün uygulamalarıdır. <strong>Elektromanyetik Teori</strong>de kuvvet potansiyellerle yazılır: E = −∇φ − ∂A/∂t ve B = ∇×A. Lagrange mekaniğinde yüklü parçacığın kanonik momentumu mv + qA olur; kuantum mekaniğinde aynı A, alanın sıfır olduğu bölgede bile elektronun fazını kaydırır (Aharonov–Bohm etkisi). <strong>Modern Fizik</strong> ve özel görelilik ise E ile B'nin ayrı varlıklar olmadığını gösterir: bir çerçevedeki manyetik kuvvet öbür çerçevede elektrik kuvvetidir. Einstein 1905'teki görelilik makalesine, bir mıknatısla bir iletkenin göreli hareketindeki bu ikilikle başlar. E×B sürüklenmesi bunun en temiz örneğidir: E, cB'den küçükse elektrik alanını yok eden bir çerçeve vardır; E ≥ cB ise yoktur ve sayfa bu durumda modelin geçersiz olduğunu söyler.",
      "<strong>Plazma Fiziği</strong> sayfadaki tek parçacığı sayısız parçacığa çoğaltır. Kılavuz merkez yaklaşımında hızlı dönme ayıklanır ve geriye merkezlerin yavaş sürüklenmeleri kalır: E×B'nin yanında alanın şiddet değişiminden ve eğriliğinden doğanlar. Bunlar yüke bağlıdır; salt halkasal bir alanda iyonları ve elektronları zıt yönlere ayırır, ortaya çıkan elektrik alanı da E×B ile bütün plazmayı dışarı iter. Tokamakların alan çizgilerini burarak sarmal hâle getirmesinin nedeni budur. Manyetik aynada dönen parçacığın μ = mv<sub>⊥</sub>²/(2B) <em>adyabatik değişmezi</em> korunur. Bu hareketleri bilgisayarda izlemek için 1970'ten beri kullanılan <strong>Boris itici</strong> sayfanın da yöntemidir: manyetik alanda enerjiyi korur ve faz uzayı hacmini bozmaz. <strong>Hızlandırıcı Fiziği</strong> (senkrotron, LHC), <strong>Katı Hal Fiziği</strong> (Hall etkisi, Landau seviyeleri) ve <strong>Uzay Fiziği</strong> (manyetosfer, kozmik ışınlar) aynı kuvvetin üzerine kurulur.",
    ],
    topics: [
      "Vektör çarpımı ve sağ el kuralı",
      "Kılavuz merkez ve sürüklenmeler",
      "Manyetik ayna ve adyabatik değişmez",
      "Hall etkisi",
      "Siklotron ve senkrotron",
      "Görelilikte E ve B dönüşümü",
      "Boris itici ve parçacık benzetimi",
      "Landau seviyeleri ve kuantum Hall etkisi",
    ],
  },
  quiz: [
    {
      question:
        "Bir proton ile bir elektron aynı kinetik enerjiyle aynı düzgün alana dik giriyor. Hangisi daha büyük çember çizer ve kabaca kaç kat?",
      options: [
        "Elektron; 1836 kat hafif olduğu için 1836 kat büyük",
        "Proton; yaklaşık 43 kat büyük",
        "Proton; tam 1836 kat büyük",
        "İkisi eşit; enerjileri aynı",
      ],
      answer: 1,
      explanation:
        "Yarıçap momentuma bağlıdır: r = mv/(|q|B) = p/(|q|B). Kinetik enerji K = ½mv² = p²/(2m) olduğundan p = √(2mK); aynı enerjide momentum, dolayısıyla yarıçap, kütlenin kareköküyle büyür: √1836 ≈ 43. Sayfadaki 1836 katlık oran (10.44 cm'ye 56.86 µm) aynı hız içindir; “aynı enerji” ile “aynı hız” ayrı sorulardır. Tur süresi ise hiçbirine bağlı değildir: T = 2πm/(|q|B), yani proton her durumda 1836 kat yavaş döner.",
    },
    {
      question:
        "Serbest senaryoda B ile açı α'yı 90°'den 10°'ye doğru küçültürsen, yani hızı alan doğrultusuna yaklaştırırsan sarmal nasıl değişir?",
      options: [
        "Yarıçap büyür, adım küçülür",
        "Periyot kısalır, parçacık daha sık döner",
        "Yarıçap küçülür, adım büyür; α = 0°'de parçacık alan boyunca düz gider",
        "Kuvvet büyür ve parçacık yavaşlayarak durur",
      ],
      answer: 2,
      explanation:
        "Yarıçap v·sin α ile, adım v·cos α ile orantılıdır; periyot α'ya bağlı değildir. Sayfada α = 60°'de yarıçap 9.04 cm ve adım 32.80 cm, α = 10°'de yarıçap 1.813 cm ve adım 64.60 cm okunur, periyot ikisinde de 656.0 ns'dir. Sınırda (α = 0°) manyetik kuvvet sıfırdır ve parçacık alan çizgisi boyunca düzgün hareket eder.",
    },
    {
      question:
        "Kütle spektrometresinde Ne-20⁺ iyonları 41.4 cm'ye düşüyor. Hız ve alan aynı kalırken Yük q kaydırıcısını +2'ye çıkarırsan Ne-20 iyonları nereye düşer?",
      options: ["Yaklaşık 20.7 cm'ye", "Yine yaklaşık 41.4 cm'ye", "Yaklaşık 82.9 cm'ye", "Yaklaşık 10.4 cm'ye"],
      answer: 0,
      explanation:
        "Yarıçap r = mv/(|q|B) yükle ters orantılıdır: yük iki katına çıkınca iz konumu yarıya iner (sayfada 20.72 cm). Spektrometre aslında kütleyi değil m/q oranını ölçer; iki kez iyonlaşmış Ne-20, kütlesi 10 olan tek yüklü bir iyonla aynı yere düşer. Gerçek spektrumları okurken bu tür çakışmaları ayıklamak gerekir.",
    },
  ],
  next: [
    {
      href: "dairesel-hareket.html",
      title: "Dairesel Hareket — Merkezcil Kuvvet",
      why: "|q|vB = mv²/r eşitliğinin sağ yanı: süratini değiştirmeden çemberde dönen her cismi tutan merkezcil kuvvet. Burada o görevi manyetik kuvvet üstleniyordu.",
    },
    {
      href: "manyetik-alan.html",
      title: "Manyetik Alan Laboratuvarı: Akımdan Alana, Alandan Akıma",
      why: "Sayfadaki düzgün B'yi kim üretir? Akım ve sarım kaydırıcılarıyla bir bobinin alanını, B = μ₀nI bağıntısını ve amper-sarımı keşfet.",
    },
    {
      href: "maxwell-denklemleri-ve-alanlar.html",
      title: "Maxwell Denklemleri ve Alanlar: Akı, Dolaşım ve Işık",
      why: "Lorentz kuvveti alanların yüklere ne yaptığını söyler; Maxwell denklemleri yüklerin ve akımların alanları nasıl ürettiğini. İkisi birlikte klasik elektromanyetizmanın tamamıdır.",
    },
    {
      href: "gorelilik-uzayzaman.html",
      title: "Özel Görelilik: Uzay-Zaman",
      why: "Sayfa 0.1c'nin üstünde neden uyarıyor? Minkowski diyagramında β'yı değiştir ve γ çarpanının nasıl büyüdüğünü gör; aynı Lorentz dönüşümü E ile B'yi de birbirine karıştırır.",
    },
  ],
  sources: [
    {
      title: "OpenStax · University Physics Vol. 2, 11.3 Motion of a Charged Particle in a Magnetic Field",
      url: "https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field",
      note: "Çembersel ve sarmal hareket, adım, manyetik şişe, Van Allen kuşakları ve kutup ışıkları; çözümlü örneklerle (İngilizce, açık ders kitabı).",
    },
    {
      title: "Feynman Lectures on Physics, Cilt II, Bölüm 29: The Motion of Charges in Electric and Magnetic Fields",
      url: "https://www.feynmanlectures.caltech.edu/II_29.html",
      note: "Momentum analizi, hızlandırıcıların yönlendirme alanları ve çapraz E ve B alanlarında sikloit hareket (29-8); lisans düzeyi (İngilizce).",
    },
    {
      title: "NobelPrize.org · Ernest Lawrence, Nobel konferansı: The Evolution of the Cyclotron (1951)",
      url: "https://www.nobelprize.org/prizes/physics/1939/lawrence/lecture/",
      note: "Widerøe makalesi, enerjiden bağımsız açısal hız ve Livingston'ın ilk siklotronu, Lawrence'ın kendi anlatımıyla (İngilizce, PDF).",
    },
    {
      title: "Wikipedia · Lorentz force",
      url: "https://en.wikipedia.org/wiki/Lorentz_force",
      note: "Yasanın tarihi: Thomson'ın 1881'deki yarım çarpanı, Heaviside'ın düzeltmesi ve Lorentz'in 1895'teki tam türetmesi; potansiyellerle ve görelilikte yazılışı (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
