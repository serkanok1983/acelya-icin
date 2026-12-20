window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["entropi-ve-istatistiksel-fizik"] = {
  "slug": "entropi-ve-istatistiksel-fizik",
  "predict": "Dört tanecikten üçünü izlemeye devam edip birini çıkarırsan en kalabalık sütun ortada tek başına kalır mı?",
  "transfer": {
    "prompt": "Dört pulun üçünün altın gelmesi mi yoksa birinin altın gelmesi mi daha olası?",
    "answer": "Bir altın yüzü dört yoldan seçersin. Üç altın için tek mavi yüzü dört yoldan seçersin. İki olasılık da 4/16."
  },
  "title": "Entropi: Sayarak Anlaşılan Yasa",
  "field": "Fizik",
  "level": "Lisans",
  "minutes": 45,
  "tagline": "Dört pulun on altı düzenini tek tek say. Her biri aynı şansa sahipken bazı sonuçların daha sık çıkmasını açıkla.",
  "hook": "Tek bir düzeni tahmin etmekle kaç pulun altın renkte olacağını tahmin etmek aynı şey mi? Dört pulun bir yüzü mavi, öteki altın renkli. Hepsini birlikte attın. Yanındaki arkadaşın iki altın yüz gördüğünü söylüyor. Bu bilgi hangi pulların altın yüzünü gösterdiğini belirliyor mu?",
  "bigIdea": "Ayrıntılarıyla belirli bir yerleşime <strong>mikrodurum</strong> denir. Yalnız sağdaki tanecik sayısını bilirsen birden çok yerleşim bu bilgiye uyabilir. Eş olasılıklı yerleşimlerde daha çok yoldan oluşan sonuç daha sık görülür.",
  "story": [
    "Ludwig Boltzmann 1870'lerde, gazın moleküllerden oluştuğunu varsayarak termodinamiğin ikinci yasasını mekanikten türetmeye çalıştı. Ünlü H-teoremi entropinin hep arttığını söylüyordu. 1876'da Viyana Üniversitesi'nden meslektaşı ve dostu Josef Loschmidt keskin bir itiraz getirdi: Newton yasaları zamanda tersinirdir; bütün hızları ters çevirirsen gaz geldiği yoldan geri döner ve entropi azalır. Öyleyse yalnız mekanikten tek yönlü bir yasa nasıl çıkabilirdi? Boltzmann'ın 1877 tarihli makalesi yanıtın özünü taşıyordu: entropiyi bir <strong>olasılıkla</strong>, bir makro durumu gerçekleştiren mikro durumların sayısıyla ilişkilendirdi. Geri dönüş yasak değildir, yalnızca inanılmaz derecede olasılık dışıdır.",
    "Bugün Viyana Merkez Mezarlığı'ndaki mezar taşında <em>S = k·log W</em> yazar; ama formülün bu biçimi Boltzmann'ın değildir. k sabitini ilk kez Max Planck, 1900–1901'de kara cisim ışımasını türetirken yazdı; 1920'deki Nobel konuşmasında da bu sabite Boltzmann sabiti dendiğini ama Boltzmann'ın onu hiç tanıtmadığını söyledi. Boltzmann'ın atomlara dayanan fiziği kendi zamanında çok tartışıldı; Ernst Mach ve Wilhelm Ostwald atomların varlığına inanmıyordu. Boltzmann 5 Eylül 1906'da Trieste yakınlarındaki Duino'da öldü. Ertesi yıl Paul ve Tatiana Ehrenfest, H-teoremine yöneltilen iki ünlü itirazı tartışmak için iki kavanoz ve numaralı toplardan oluşan basit bir model önerdi; aynı yıl Einstein, katıları özdeş kuantum osilatörlerinin toplamı olarak düşünen modelini yayımladı. Bu sayfanın iki deneyi bu iki modelin üzerine kuruludur.",
    "1920'de Wilhelm Lenz, mıknatıslanmayı anlamak için öğrencisi Ernst Ising'e bir örgü üzerinde yalnız yukarı ya da aşağı bakabilen spinlerden oluşan bir model verdi. Ising tek boyutta çözdü ve hiçbir faz geçişi bulamadı (1924 tezi, 1925 makalesi). Rudolf Peierls 1936'da iki boyutta geçişin var olduğunu kanıtladı; Lars Onsager ise 1944'te kare örgünün dış alansız durumunu tam olarak çözdü. Onsager kendiliğinden mıknatıslanma formülünü 1940'ların sonunda kanıtsız duyurdu; ilk yayımlanan kanıt C. N. Yang'ındır (1952). Kritik sıcaklık kT<sub>c</sub>/J = 2/ln(1 + √2) ≈ 2,269 sayısı, istatistiksel fiziğin elinde tam olarak hesaplanmış nadir faz geçişlerinden birinin imzasıdır.",
    "Kesin çözümün olmadığı yerde rastgele örnekleme devreye girdi. 1953'te Nicholas Metropolis, Arianna ve Marshall Rosenbluth, Augusta ve Edward Teller, \"Equation of State Calculations by Fast Computing Machines\" başlıklı makalelerinde, Los Alamos'ta kurulan MANIAC I bilgisayarında iki boyutlu sert disklerin hâl denklemini hesaplarken bugün Metropolis algoritması denen kabul kuralını kullandı. Sayfanın Ising sekmesi tam bu kuralla çalışır. Ehrenfest kavanozlarını ise Mark Kac 1947'de ayrıntılı çözdü ve dönüş itirazını sayıyla yanıtladı: bir duruma ortalama dönüş süresi, o durumun denge olasılığının tersidir. Geri dönüş garantidir, ama makroskobik bir sistem için beklenen süre evrenin yaşını kat kat aşar."
  ],
  "core": [
    {
      "heading": "Harfleri unutma",
      "body": "A sağda, B soldayken taneciklerin yerini değiştir. Sağdaki tanecik sayısı değişmedi. Ama iki taneciği ayırt ediyorsan farklı bir yerleşim elde ettin. Büyük ölçekte tek sonuç gördüğün yerde iki ayrı olasılık var.",
      "more": "Mikro durum, makro durum ve S = k ln W",
      "further": [
        "<strong>Mikro durum, makro durum ve S = k ln W</strong> Bir <strong>makro durum</strong> birkaç kaba sayıyla tanımlanır: kaç para tura geldi, sol yarıda kaç parçacık var. Bir <strong>mikro durum</strong> ise her parçacığın tek tek durumunu belirtir. N paradan n'inin yazı geldiği makro durumu W = C(N, n) farklı mikro durum gerçekleştirir. Dört parada 0, 1, 2, 3 ve 4 yazı için sayılar 1, 4, 6, 4, 1'dir; 2–2 bölüşümü en olasıdır, çünkü en çok yolla gerçekleşir. Logaritmanın nedeni toplanabilirliktir: bağımsız iki sistemin mikro durum sayıları çarpılır, W = W<sub>A</sub>·W<sub>B</sub>; entropileri ise toplanmalıdır, S = S<sub>A</sub> + S<sub>B</sub>. Bunu yalnız logaritma yapar.",
        "S = k ln W, &nbsp; W = C(N, n) = N! / [n! (N − n)!]",
        "k = 1,380649 × 10⁻²³ J/K, 2019'dan beri SI'da tam değerdir ve yalnızca birimi çevirir; sayfa entropiyi k biriminde (S/k = ln W) yazar.",
        "<strong>Büyük N'de makro durum kesinleşir</strong> Faktöriyeller hızla devleşir; Stirling yaklaşımı ln N! ≈ N ln N − N ile ln W ≈ N·H(p) olur, burada p = n/N ve H ikili entropi fonksiyonudur. Bir sonraki düzeltme terimi −½ ln(2πNp(1 − p))'dir; mutlak büyüklüğü ln N gibi büyür, ama ln W'nin kendisi N gibi büyüdüğü için göreli payı ln N/N gibi sıfıra gider. Aynı nedenle dağılımın göreli genişliği 1/√N gibi daralır: yüz parada yazı oranının 0,45 ile 0,55 arasında kalma olasılığı yaklaşık % 73'tür, iki bin parada % 99,9993'tür. İki Einstein katısı enerji paylaşırken de σ/⟨q<sub>A</sub>⟩ ∝ N<sup>−1/2</sup> olur; sayfanın log–log taramasındaki eğim −0,4973'tür. 10²³ parçacıkta en olası makro durumun dışındaki her şey ölçülemeyecek kadar nadirdir.",
        "ln W ≈ N·H(p), &nbsp; H(p) = −p ln p − (1 − p) ln(1 − p)",
        "p = ½ için H = ln 2: N parçacığın her biri iki yarıdan birini seçebiliyorsa toplam 2ᴺ durum vardır."
      ]
    },
    {
      "heading": "Sayılar neden toplanır?",
      "body": "Bağımsız iki kutuda üç ve dört olası düzen varsa birlikte on iki düzen kurabilirsin. Logaritma bu çarpımı bir toplama çevirir. Eş olasılıklı W mikrodurum için Boltzmann entropisi bu nedenle S = k ln W biçiminde yazılır.",
      "more": "Sıcaklık bir sayım türevidir",
      "further": [
        "<strong>Sıcaklık bir sayım türevidir</strong> Einstein katısında her osilatörün enerjisi ε'un tam katıdır; N osilatöre q kuanta Ω(N, q) = C(q + N − 1, q) yolla dağıtılır. A ve B katıları enerji alışverişi yaparken toplam mikro durum sayısı Ω<sub>A</sub>(q<sub>A</sub>)·Ω<sub>B</sub>(q − q<sub>A</sub>) en büyük bölüşümde tepe yapar. Tepe koşulu ∂ ln Ω<sub>A</sub>/∂U<sub>A</sub> = ∂ ln Ω<sub>B</sub>/∂U<sub>B</sub>'dir ve bu ortak türev 1/kT'dir. Sıcaklıklar farklıysa enerji, toplam entropiyi artıran yönde akar: düşük ∂S/∂U'lu (sıcak) taraftan yüksek ∂S/∂U'lu (soğuk) tarafa. Sayfadaki Soğuk A: q_A = 0 hazırında bu bölüşümün olasılığı en olasının 4,04 × 10⁻³⁴ katıdır; kT<sub>B</sub>/ε = 0,9158 iken kT<sub>A</sub> tanımsızdır ve enerji B'den A'ya akar. q<sub>A</sub>'yı 60'a sürünce oran 1 olur ve sıcaklıklar 0,5611 ile 0,5626'dır: tek kuantalık ayrıklık sınırında eşit.",
        "1/T = ∂S/∂U, &nbsp; kT/ε ≈ 1/ln(1 + N/q)",
        "İkinci ifade Stirling yaklaşımıyla Einstein katısı içindir. Sayfa kesin değeri merkezî farkla verir: kT/ε = 2/[ln Ω(q + 1) − ln Ω(q − 1)].",
        "<strong>Boltzmann çarpanı ve dönüş süreleri</strong> Tek bir osilatörü, kalan büyük katıyı bir ısı deposu sayarak düşün. Osilatör n kuanta alırsa depoya q − n kalır; olasılık depodaki mikro durum sayısıyla orantılıdır: P(n) ∝ Ω<sub>R</sub>(q − n) = exp[S<sub>R</sub>(U − nε)/k] ≈ exp(S<sub>R</sub>/k)·e<sup>−nε/kT</sup>. Boltzmann çarpanı böyle doğar. Einstein katısında P(n) = (1 − x)xⁿ, x = (q/N)/(1 + q/N) olur. İkinci yasanın istatistiksel okunuşu da aynı sayımdan gelir: serbest genleşmede sol yarıda toplanmış makro durum 2ᴺ mikro durumdan yalnız biridir. Ehrenfest kavanozlarında Kac'ın sonucu ortalama dönüş süresini 2ᴺ/C(N, n) adım olarak verir. Bu, \"hiç dönmez\" demek değil, \"dönmesi için gereken süre N ile üstel büyür\" demektir.",
        "P(n) ∝ e<sup>−nε/kT</sup>, &nbsp; ⟨τ<sub>n</sub>⟩ = 2ᴺ / C(N, n)",
        "Büyük sistemlerde entropinin artması, başlangıcın düşük entropili olmasına dayanır; o başlangıcın nereden geldiği bu hesabın dışında kalan ayrı bir sorudur."
      ]
    },
    {
      "heading": "Dengeye yakın kalmak",
      "body": "Dört taneciğin aynı tarafta buluştuğunu görebilirsin. Binlerce bağımsız tanecik için aynı tarafta toplanan düzenlerin tüm düzenlere oranı çok küçülür. Dengeden küçük sapmalar ise hâlâ mümkündür.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Ising modeli: sayılamayanı örneklemek</strong> Kare örgüde her spin s = ±1'dir ve enerji E = −J Σ s<sub>i</sub>s<sub>j</sub> en yakın komşular üzerinden toplanır. Düşük sıcaklıkta enerji kazanır ve spinler hizalanır; yüksek sıcaklıkta entropi kazanır ve düzen dağılır. 64 × 64 örgünün 2⁴⁰⁹⁶ durumu tek tek sayılamaz; Metropolis algoritması bunun yerine durumları Boltzmann ağırlığıyla örnekler: enerjiyi düşüren çevirme hep kabul edilir, ΔE kadar artıran çevirme e<sup>−ΔE/kT</sup> olasılıkla. Onsager'in çözümü sonsuz örgü içindir; sonlu L × L örgüde keskin bir geçiş yoktur. Duygunluk χ'nin tepesi T<sub>c</sub>'nin biraz üstüne kayar ve L büyüdükçe yaklaşır. T<sub>c</sub> yakınında ardışık ölçümler yüzlerce tarama boyunca ilişkili kalır: buna <strong>kritik yavaşlama</strong> denir.",
        "kT<sub>c</sub>/J = 2/ln(1 + √2) ≈ 2,269, &nbsp; m = (1 − sinh⁻⁴(2J/kT))<sup>1/8</sup>",
        "Mıknatıslanma formülü T < T<sub>c</sub> içindir (Yang 1952); 1/8 üssü, T<sub>c</sub>'ye yaklaşırken m'nin nasıl sıfıra indiğini söyleyen kritik üstür.",
        "<strong>Bir mol gazın serbest genleşmesi</strong>",
        "Yalıtılmış bir kaptaki 1 mol ideal gazın önünden bölme kaldırılıyor ve gaz iki katı hacme yayılıyor. Entropi değişimini J/K olarak bul. Mikro durum sayısı kaç katına çıkar? Sonra 100 parçacıkla sayfada kesin sayımı Stirling sonucuyla karşılaştır.",
        "Her molekülün iki yarıdan birinde olabileceğini düşün: hacim iki katına çıkınca her molekülün konum seçenekleri iki katına çıkar, yani W<sub>son</sub>/W<sub>ilk</sub> = 2ᴺ. Öyleyse ΔS = k ln 2ᴺ = Nk ln 2.",
        "1 mol için Nk = N<sub>A</sub>k = R = 8,314 J/(mol·K): ΔS = 8,314 × 0,6931 ≈ 5,76 J/K. Bu, termodinamiğin ΔS = nR ln(V<sub>2</sub>/V<sub>1</sub>) sonucuyla aynıdır; gaz iş yapmadığı ve ısı almadığı halde entropi artmıştır.",
        "Mikro durum oranı: 2ᴺ = 10<sup>N·log 2</sup> ve N·log 2 = 6,022 × 10²³ × 0,30103 ≈ 1,81 × 10²³. Oran, 1'in arkasına 1,81 × 10²³ sıfır yazılan bir sayıdır; tersi, gazın kendiliğinden sol yarıya toplanma olasılığıdır.",
        "Sayfada dene: 04 sekmesinde N = 100 ile Saniyede 20 τ seç ve birkaç yüz τ bekle. ΔS/k = ln C(N, n<sub>sol</sub>) kartının zaman ortalaması 66,3 civarına oturur; yanında binom kuramı 66,286 ve N ln 2 = 69,315 yazar. Fark yaklaşık ½ ln(πN/2) + ½ ≈ 3,0'dır: ilk terim, en olası makro durumun bile 2ᴺ mikro durumun yalnız bir kısmını taşımasından; son ½ ise n<sub>sol</sub>'un yarı çevresinde dalgalanmasından gelir.",
        "Aynı düzeltme 1 mol için ½ ln(πN/2) + ½ ≈ 28'dir; N ln 2 ≈ 4,17 × 10²³ yanında göreli payı 7 × 10⁻²³ mertebesindedir. Makroskobik sistemde Stirling sonucu fiilen kesindir.",
        "Bir mol ideal gaz hacmin iki katına yayılınca entropisi 5,76 J/K artar. Her parçacığın erişebildiği hacmin ikiye katlanması, parçacıkların tümü için olası düzenlerin sayısını 2 üzeri Avogadro sayısı kadar katlar. Yalıtılmış kaptaki bu artışı açıklamak için dışarıdan ısı girişi gerekmez."
      ]
    }
  ],
  "lab": {
    "intro": "Pul sayısını büyütüp aynı sayma fikrini enerji dağılımına taşı.",
    "experiments": [
      {
        "title": "Sütunların payı",
        "predict": "Pul sayısı arttıkça dengenin çevresindeki göreli genişlik nasıl değişir?",
        "do": "01 bölümünde N = 4 hazırını seç ve Yazı (yukarı spin) sayısı n kaydırıcısını 0'dan 4'e sür. n = 2'de dört kartı oku; ardından N = 2000 hazırına geç ve aynı kartlara bak.",
        "observe": "W sırayla 1, 4, 6, 4, 1 olur. n = 2'de ln W = 1,7918, Stirling N·H = 2,7726 (+54,74 %), düzeltmeli 1,8537. N = 2000'de ln W = 1382,2680, N·H = 1386,2944; n/N ∈ [0,45; 0,55] kartı 99,9993 % gösterir (yüz parada bu kart 72,87 %'dir).",
        "explain": "Stirling'in iki terimli biçimi küçük N'de kaba bir tahmindir; ½ ln düzeltmesi farkın neredeyse tamamını kapatır. Mutlak fark ln N gibi büyürken ln W N gibi büyür; göreli hata binde üçe iner. Dağılım daraldıkça makro durum fiilen kesinleşir.",
        "id": "deney-dort-paradan-iki-bin-paraya"
      },
      {
        "title": "Enerjiyi paylaştır",
        "predict": "Eşit enerjiyle başlayan salınıcılar alışverişten sonra yine eşit enerjide mi kalır?",
        "do": "02 bölümünde Model = Einstein katısı, Osilatör başına kuanta q/N = 3, Tohum 1 seç ve Baştan başlat. Isınma bitip ölçüm başlayınca log grafikteki çubukları ve kartları izle. Sonra Model'i 2-B gaz'a çevir.",
        "observe": "Başlangıçta tek osilatör entropisi 0'dır; ısınmadan sonra log P(n) düz bir doğruya oturur. kT/ε ≈ 3,48 (kuram 3,476), P(0) ≈ 0,25 (kuram 0,250), kT − U/N ≈ +0,48. Gazda halka Gauss bulutuna döner; anlık ⟨v⁴⟩/⟨v²⟩² oranı 1'den kalkar ve 2 çevresinde ±0,1 oynar; kT ≈ 0,50 (kuram 0,5), ⟨v⟩ ≈ 0,887 (kuram 0,8862); E/N 0,500000'da sabit kalır.",
        "explain": "Enerji korunur ama mikro durumların ezici çoğunluğu, birkaç osilatörün çok, çoğunun az kuanta taşıdığı üstel dağılıma aittir. kT'nin U/N'den yaklaşık ε/2 büyük olması kuantum etkisidir. Gaz modelinde konum yoktur; Maxwell–Boltzmann biçimi yalnızca çarpışmaların enerji paylaştırmasından doğar.",
        "id": "deney-esit-paylasim-boltzmann-egrisine-dagilir"
      },
      {
        "title": "Komşuların etkisi",
        "predict": "Sıcaklığı artırırsan birlikte yönelen komşuların düzeni nasıl değişir?",
        "do": "03 bölümünde Düzenli: T = 1,80 hazırını seç ve on saniye kadar (birkaç yüz tarama) bekle. Sonra Karşılaştırılan örgüler = 16 × 16 ve 32 × 32, Ölçüm uzunluğu = Kısa, Tohum 1 ile Taramayı başlat; Grafik menüsünde Duygunluk χ ve Binder oranı U₄'e bak. Ayrıca 8 × 8 ve 16 × 16'yı dene.",
        "observe": "T = 1,80'de ⟨|m|⟩ ≈ 0,956 (Onsager 0,957), ⟨e⟩ ≈ −1,858 (kesin −1,859); kabul oranı yalnız % 4 kadardır. Tarama (tohum 1): χ tepesi 2,308 (+1,7 %), Binder kesişimi 2,238 (−1,4 %); 8 ve 16 ile 2,416 ve 2,178. Onsager kartı 2,2692 gösterir.",
        "explain": "Sonlu örgüde ilinti uzunluğu L ile sınırlıdır; bu yüzden χ tepesi T<sub>c</sub>'nin üstüne kayar ve L büyüdükçe yaklaşır. Binder oranı boydan daha az etkilenir, ama küçük örgülerde onun da düzeltme terimleri vardır. Tohumu değiştirince iki tahminin yüzde bir-iki oynadığını göreceksin.",
        "id": "deney-faz-gecisini-sonlu-orgude-yakalamak"
      },
      {
        "title": "Hepsi solda",
        "predict": "Dört taneciğin aynı anda solda bulunması ne sıklıkta beklenir?",
        "do": "04 bölümünde N = 4 hazırını ve Saniyede 20 τ'yu seç, on beş saniye kadar (300 τ) bekle; sonra Hızları ters çevir'e bas. Ardından Deney = Ehrenfest kavanozları, N = 16 hazırı (saniyede 20 milyon adım) ve son olarak N = 100.",
        "observe": "Hepsi solda payı 2⁻⁴ = 0,0625'e yaklaşır (300 τ'da 0,06 civarı). Ters çevirdiğin an t<sub>r</sub> ise durum satırı, t = 2t<sub>r</sub>'de bütün parçacıkların yeniden sol yarıda olduğunu yazar. N = 16'da birkaç saniyede bin kadar dönüş birikir ve ortalama, Kac'ın 2¹⁶ = 65 536 adımına yüzde birkaç içinde oturur. N = 100'de dönüş kartı \"henüz yok\" der; beklenen süre 1,27 × 10³⁰ adım, bu hızla 6,34 × 10²² s.",
        "explain": "Dinamik tersinirdir; ters çevirme bunu kanıtlar. Geri dönüşü görmeyişimizin nedeni sayımdır: dönüş süresi 2ᴺ gibi büyür. Gerçek, etkileşen bir gazda hızları kusursuz ters çevirmek her parçacığı tam bilmeyi gerektirir; küçük hatalar çarpışmalarla büyür.",
        "id": "deney-geri-donus-dort-parcacik-ve-on-alti-top"
      }
    ]
  },
  "wow": [
    {
      "title": "Mezar taşındaki formül Planck'ın yazımıyla",
      "body": "Boltzmann'ın Viyana'daki mezar taşında S = k·log W yazar. Ama k'yi ilk yazan Max Planck'tır (1900–1901); Planck 1920 Nobel konuşmasında bu sabite Boltzmann sabiti dendiğini ama Boltzmann'ın onu hiç tanıtmadığını söyledi. Bugün k = 1,380649 × 10⁻²³ J/K, SI'da kelvini tanımlayan tam bir sayıdır."
    },
    {
      "title": "Yüz top, yüz binlerce evren yaşı",
      "body": "Ehrenfest kavanozunda 100 topun hepsinin yeniden aynı kavanoza dönmesi için Kac'ın beklenen süresi 2¹⁰⁰ ≈ 1,27 × 10³⁰ adımdır. Sayfanın saniyede 20 milyon adımlık hızıyla bu, 6,3 × 10²² saniye, yani evrenin yaşının (4,35 × 10¹⁷ s) yaklaşık 146 000 katı eder. Oysa 10 top için ortalama 1024 adım yeter ve sayfa bunu bir saniyede ölçer."
    },
    {
      "title": "Bir boyutta yok, iki boyutta tam çözüm",
      "body": "Ising 1925'te tek boyutlu zincirde hiçbir faz geçişi bulamadı. İki boyutta geçiş vardır ve Onsager 1944'te kare örgüyü tam çözdü: kT<sub>c</sub>/J = 2/ln(1 + √2) = 2,2692. Kritik noktada spin başına enerji tam −√2·J'dir. Üç boyutlu Ising modelinin bugün bilinen kesin bir çözümü yoktur; değerleri sayısal yöntemlerle bulunur."
    }
  ],
  "worked": {
    "title": "İki altın yüz",
    "prompt": "A, B, C, D pulları bağımsız ve iki yüzleri eş olasılıklı. Tam iki altın yüzün olasılığı kaç?",
    "result": "Altı düzen uygundur. Olasılık 6/16 = 3/8. Yalnız AB çiftini tutturmanın olasılığı ise 1/16.",
    "steps": [
      "Her pul için iki seçenek var. Toplam 2⁴ = 16 düzen.",
      "Altın olan çiftleri say. AB, AC, AD, BC, BD ve CD."
    ]
  },
  "misconceptions": [
    {
      "myth": "Entropi, gözle görülen dağınıklığın ölçüsüdür.",
      "truth": "Entropi, verilen kısıtlarla uyumlu mikro durumların sayısıdır; görsel düzen her zaman doğru bir ipucu değildir. Ising sekmesinde düzenli düşük sıcaklık fazı, kendiliğinden ve toplam entropiyi artırarak oluşur: dışarı verilen ısı çevrenin entropisini, örgünün kaybettiğinden daha çok artırır. Gerçek ölçüt düzen değil, sayımdır."
    },
    {
      "myth": "İkinci yasa entropinin azalmasını mutlak olarak yasaklar.",
      "truth": "Yasa istatistikseldir. 04 sekmesinde dört parçacıklık gaz zamanın yaklaşık % 6'sını hepsi sol yarıda geçirir; bu gözle görülür bir entropi azalmasıdır. Büyük N'de bu tür dalgalanmalar 2⁻ᴺ gibi kaybolur, bu yüzden makroskobik dünyada yasa kesinmiş gibi çalışır."
    },
    {
      "myth": "Sıcaklık, parçacık başına ortalama enerjidir.",
      "truth": "Sıcaklık 1/T = ∂S/∂U ile tanımlanır; ortalama enerjiyle ilişkisi sisteme bağlıdır. 02 sekmesinde q/N = 1 için kT/ε = 1,443, U/N = 1'dir; kuantum osilatörlerde kT ile U/N farklıdır. Klasik ideal gazda ise ortalama enerji kT ile orantılı çıkar."
    },
    {
      "myth": "Entropi istatistiği zamanın okunu tek başına açıklar.",
      "truth": "Sayım, düşük entropili bir başlangıçtan neden entropinin arttığını açıklar; başlangıcın neden düşük entropili olduğunu açıklamaz. Sayfa bu farkı açıkça yazar. Fizikçilerin çoğu düşük entropili başlangıcı evrenin erken hâline bağlar; bu soru laboratuvarın dışında kalır."
    }
  ],
  "glossary": [
    {
      "term": "Mikro durum",
      "definition": "Sistemin her bileşeninin durumunun tek tek belirtildiği tam betimleme; örneğin hangi paranın yazı geldiği."
    },
    {
      "term": "Makro durum",
      "definition": "Birkaç kaba nicelikle tanımlanan durum (yazı sayısı, enerji, mıknatıslanma); çok sayıda mikro durumla gerçekleşir."
    },
    {
      "term": "Çokluk (W ya da Ω)",
      "definition": "Bir makro durumu gerçekleştiren mikro durumların sayısı; entropi bunun logaritmasıdır, S = k ln W."
    },
    {
      "term": "Stirling yaklaşımı",
      "definition": "Büyük N için ln N! ≈ N ln N − N; bir sonraki terim ½ ln(2πN)'dir."
    },
    {
      "term": "Boltzmann dağılımı",
      "definition": "Bir ısı deposuyla dengedeki küçük sistemin E enerjili durumda bulunma olasılığının e<sup>−E/kT</sup> ile orantılı olması."
    },
    {
      "term": "Einstein katısı",
      "definition": "Aynı frekanslı, bağımsız kuantum osilatörlerinden oluşan katı modeli (1907); her osilatörün enerjisi ε'un tam katıdır."
    },
    {
      "term": "Kritik sıcaklık (T<sub>c</sub>)",
      "definition": "Kendiliğinden mıknatıslanmanın ortaya çıktığı sıcaklık; 2-B kare Ising örgüsünde kT<sub>c</sub>/J = 2/ln(1 + √2) ≈ 2,269."
    },
    {
      "term": "Kritik yavaşlama",
      "definition": "T<sub>c</sub> yakınında yerel güncellemeli dinamiğin çok yavaşlaması; ardışık Monte Carlo ölçümleri uzun süre ilişkili kalır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede entropi, termodinamik derslerinde ısının sıcaklığa bölümü olarak (ΔS = Q/T) girer. Üniversitede <strong>İstatistiksel Mekanik</strong> dersinde bu sayfanın yaptığı sayım bir yönteme dönüşür: mikrokanonik topluluk (sabit enerji, W sayımı), kanonik topluluk (ısı deposu, Boltzmann çarpanı) ve onların merkezindeki bölüşüm fonksiyonu Z = Σ e<sup>−E/kT</sup>. Serbest enerji F = −kT ln Z'den basınç, ısı sığası ve mıknatıslanma türevlerle çıkar. Einstein katısının ısı sığası ve Debye düzeltmesi <strong>Katıhal Fiziği</strong>'nin ilk konularındandır; Shannon entropisi aynı formülü bilgi kuramına taşır.",
      "Ising modeli <strong>faz geçişleri ve kritik olaylar</strong> kuramının laboratuvarıdır. Onsager formülündeki 1/8 üssü bir kritik üstür; kritik üslerin neden farklı sistemlerde aynı çıktığını <em>renormalizasyon grubu</em> açıklar. Metropolis algoritması ise <strong>Hesaplamalı Fizik</strong> ve olasılık derslerindeki Markov zinciri Monte Carlo yöntemlerinin atasıdır; bugün istatistikte, kimyada ve makine öğrenmesinde aynı fikirle çalışılır. Sonlu boy ölçeklemesi, Binder kesişimi ve kritik yavaşlamayı aşan küme algoritmaları bu yolun sonraki duraklarıdır."
    ],
    "topics": [
      "Kanonik topluluk ve bölüşüm fonksiyonu",
      "Serbest enerji",
      "Einstein ve Debye modelleri",
      "Faz geçişleri ve kritik üsler",
      "Renormalizasyon grubu",
      "Markov zinciri Monte Carlo",
      "Sonlu boy ölçeklemesi",
      "Dalgalanma kuramları"
    ]
  },
  "quiz": [
    {
      "question": "Üç bağımsız ve adil pulda tam bir altın yüz olasılığı nedir?",
      "answer": 2,
      "options": [
        "1/8",
        "1/2",
        "3/8",
        "2/3"
      ],
      "explanation": "Sekiz eş olasılıklı düzende tek altın pul için üç seçim var."
    },
    {
      "question": "Ehrenfest kavanozunda N = 10 topun hepsinin A'ya dönmesi ortalama 1024 adım sürer. N = 20 için beklenen süre yaklaşık kaçtır?",
      "options": [
        "2048 adım",
        "Yaklaşık 4100 adım",
        "Yaklaşık 1 milyon adım",
        "Sonsuz, çünkü hiç dönmez"
      ],
      "answer": 2,
      "explanation": "Kac'ın sonucuna göre dönüş süresi denge olasılığının tersidir: 2ᴺ/C(N, N) = 2ᴺ. 2²⁰ = 1 048 576. Top sayısını iki katına çıkarmak süreyi iki katına değil, karesine çıkarır; makroskobik geri dönüşü görmeyişimizin nedeni bu üstel büyümedir."
    },
    {
      "question": "Ising taramasında χ tepesi 8/16 örgülerle 2,416, 16/32 ile 2,308, 32/64 ile 2,305 çıkıyor. 128 × 128'lik bir örgü için en makul beklenti hangisi?",
      "options": [
        "2,2'nin altında",
        "2,269'un biraz üstünde, öncekilerden daha yakın",
        "2,5 civarında",
        "Tepe kaybolur, χ her yerde sabit olur"
      ],
      "answer": 1,
      "explanation": "Sonlu örgüde χ tepesi, ilinti uzunluğu örgü boyuna ulaştığı sıcaklıkta oluşur; bu sıcaklık T<sub>c</sub>'nin üstündedir ve L büyüdükçe Onsager'in 2,269'una yaklaşır. Sonsuz örgüde χ, T<sub>c</sub>'de ıraksar. 32/64 ile 16/32'nin neredeyse aynı çıkması kısa ölçümün istatistik oynamasıdır; eğilimi uzun ölçüm ve başka tohumlar netleştirir."
    }
  ],
  "next": [
    {
      "href": "termodinamik.html",
      "title": "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      "why": "Aynı entropiyi makroskobik dille gör: izotermal, adyabatik süreçler, TS diyagramı ve Carnot ile Otto çevrimlerinde iş ve ısı."
    },
    {
      "href": "ideal-gaz.html",
      "title": "İdeal Gaz: Moleküllerden Basınca (Kinetik Teori)",
      "why": "Buradaki konumsuz çarpışma modelinin gerçek karşılığı: sert disklerin moleküler dinamiği, basınç ve Maxwell–Boltzmann hız dağılımı."
    },
    {
      "href": "bilgi-kurami-ve-sikistirma.html",
      "title": "Bilgi Kuramı ve Sıkıştırma: Entropi, Huffman, LZ ve Kanal Kapasitesi",
      "why": "Aynı logaritma bilgide: Shannon entropisi bir kaynağın sürprizini ölçer; Huffman ve LZ sıkıştırması ile kanal kapasitesi bu sınıra dayanır."
    },
    {
      "href": "kimyasal-denge-ve-gibbs-enerjisi.html",
      "title": "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      "why": "Entropinin enerjiyle birlikte bir tepkimenin yönünü ve denge sabitini nasıl belirlediğini ΔG = ΔH − TΔS ile izle."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 2, 4.7 Entropy on a Microscopic Scale",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/4-7-entropy-on-a-microscopic-scale",
      "note": "Örnek 4.8: serbest genleşmede ΔS = nR ln(V₂/V₁) (İngilizce, açık ders kitabı; mikro durum sayımı yerine \"düzensizlik\" dilini kullanır)."
    },
    {
      "title": "Wikipedia · Boltzmann constant",
      "url": "https://en.wikipedia.org/wiki/Boltzmann_constant",
      "note": "k'yi ilk Planck'ın yazdığı (1900–1901), S = k ln W biçimi ve mezar taşı, 1920 Nobel konuşmasındaki sözleri ve 2019 SI tanımı (İngilizce)."
    },
    {
      "title": "Wikipedia · Ising model",
      "url": "https://en.wikipedia.org/wiki/Ising_model",
      "note": "Lenz ve Ising, Peierls 1936, Onsager 1944 çözümü ve Yang'ın mıknatıslanma kanıtı (İngilizce)."
    },
    {
      "title": "Wikipedia · Ehrenfest model",
      "url": "https://en.wikipedia.org/wiki/Ehrenfest_model",
      "note": "1907 kavanoz modeli, H-teoremine itirazlar, Kac ve ortalama dönüş süresi 2ᴺ (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Tek bir düzeni tahmin etmekle kaç pulun altın renkte olacağını tahmin etmek aynı şey mi?",
    "intro": "Dört pulun bir yüzü mavi, öteki altın renkli. Hepsini birlikte attın. Yanındaki arkadaşın iki altın yüz gördüğünü söylüyor. Bu bilgi hangi pulların altın yüzünü gösterdiğini belirliyor mu?",
    "lens": "Sağ bölmeye geçen taneciğin harfini izle. Farklı harfler aynı sütuna birer işaret ekleyebiliyor mu?",
    "practice": "On altı düzeni tara",
    "takeaway": "Her ayrıntılı düzen eşit olasılıklı olsa bile bunları grupladığında eşit büyüklükte gruplar oluşmaz. Entropiyi anlamak için tek bir görüntüden çok aynı ölçümü veren düzenleri say."
  },
  "moments": {
    "Dört": {
      "at": 300,
      "question": "Beşinci yerleşimde sağ bölmede hangi iki harfi görüyorsun?",
      "description": "B ve C sağda. Daha önce A ile B de aynı iki tanecik sütununa bir işaret eklemişti."
    },
    "Üç": {
      "at": 470,
      "question": "Dördüncü yerleşimde sağda kalan tek harf hangisi?",
      "description": "B sağda. İkinci yerleşimde sağda yalnız A vardı. İki farklı düzen aynı sayımı veriyor."
    }
  }
};
