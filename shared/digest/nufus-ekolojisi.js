window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["nufus-ekolojisi"] = {
  "predict": "İlk üç zaman aralığının hangisinde en çok yeni birey eklenecek? Kapasiteyi değiştirirsen yanıt aynı kalır mı?",
  "transfer": {
    "prompt": "Kapasitesi 80 olan bir alanda 20 birey saydın. Aynı temel büyüme oranıyla aynı anlık artışı veren başka bir sayı bul.",
    "answer": "60 birey seç. İlkinde 20 × 60/80, ikincisinde 60 × 20/80 çarpanı var. İkisi de 15. Birey başına katkılar ise farklı."
  },
  "slug": "nufus-ekolojisi",
  "title": "Nüfus Ekolojisi: Büyüme, Kaos ve Yaş Yapısı",
  "field": "Biyoloji",
  "level": "Lisans",
  "minutes": 40,
  "tagline": "Kıyıdaki dolu ve boş halkaları eşleştir. Aynı hızda büyüyen iki farklı nüfus bul, sonra taşıma kapasitesini değiştir.",
  "hook": "Aynı kıyı ne zaman en hızlı dolar? Bir kıyı şeridine beş birey yerleşti. Başlangıçta boş yer çok, çoğalacak birey az. Sonunda ise tam tersi oluyor. Bu iki etki en çok yeni bireyi ne zaman bir araya getirir?",
  "bigIdea": "Bir bireyin ortalama katkısı kalabalıklaştıkça azalabilir. Buna karşılık toplam artış bir süre daha hızlanabilir. Azalan katkıyı giderek daha çok birey yapar.",
  "story": [
    "Thomas Malthus 1798'de, adını koymadan yayımladığı <em>Nüfus İlkesi Üzerine Bir Deneme</em>'de, sınırlanmayan bir nüfusun geometrik dizi gibi, yani üstel olarak büyüdüğünü savundu. Belçikalı matematikçi Pierre François Verhulst bu denemeyi okuduktan sonra, istatistikçi Adolphe Quetelet'nin yönlendirmesiyle üstel modele bir fren ekledi: 1838'de kısa bir not, 1844'te okunup 1845'te basılan ikinci makalesinde de eğriye <em>logistique</em> adını verdi. Bu adı neden seçtiğini hiç açıklamadı. Eğri uzun süre unutuldu; 1910'ların başında A. G. McKendrick onu et suyunda üreyen bakteriler için, 1920'de Johns Hopkins Üniversitesi'nden Raymond Pearl ile Lowell Reed yeniden buldu.",
    "Alfred Lotka 1925'te <em>Elements of Physical Biology</em> kitabında, Vito Volterra 1926'da aynı av–avcı denklemlerini ondan bağımsız olarak yayımladı ve Lotka'nın daha önceki çalışmasını andı. Volterra'yı harekete geçiren, deniz biyoloğu Umberto D'Ancona'nın gözlemiydi: Birinci Dünya Savaşı yıllarında Adriyatik'te balıkçılık azalmışken, yakalanan balıkların içinde yırtıcı balıkların payı artmıştı. Türler arası rekabeti laboratuvara taşıyan ise Rus biyolog Georgy Gause oldu. 1934 tarihli <em>The Struggle for Existence</em> kitabında anlattığı deneylerde, aynı besini paylaşan iki terliksi hayvandan <em>Paramecium aurelia</em> öbürünü, <em>P. caudatum</em>'u sonunda yok etti. Bu sonuç bugün <strong>rekabetçi dışlama ilkesi</strong> olarak bilinir; Joseph Grinnell benzer bir fikri 1904'te arazi gözlemlerinden yazmıştı.",
    "Sonraki otuz yıl modelin iki yeni yüzünü ortaya çıkardı. P. H. Leslie 1945'te <em>Biometrika</em>'da yaş gruplarına ayrılmış bir nüfusu tek bir matrisle ileri taşımayı gösterdi. W. E. Ricker 1954'te Kanada Balıkçılık Araştırma Kurulu dergisinde, balıkçılıkta stok ile yavru katılımı arasındaki ilişki için kendi kuşak modelini yayımladı. 1950'lerde lojistik büyümeye dayanan artık üretim modelleri balıkçılıkta <strong>en büyük sürdürülebilir verim</strong> fikrini yaygınlaştırdı; P. A. Larkin ise 1977'de bu kavrama bir \"kitabe\" yazacak kadar eleştirdi. Kuramsal fizik doktorasını Sydney'de yapan Robert May 1976'da <em>Nature</em>'da yayımladığı \"Simple mathematical models with very complicated dynamics\" makalesiyle, en basit kuşak modelinin bile kaotik olabileceğini ekolojistlere gösterdi."
  ],
  "core": [
    {
      "heading": "Kişi başına ve toplam",
      "body": "On bireyin her biri ortalama 0,4 katkı verirse toplam artış hızı 4 olur. Yirmi bireyin katkısı 0,3’e düşerse toplam 6 olur. Toplam büyümeyi okumadan önce oranı kaç bireyle çarptığını bul.",
      "formula": "dN/dt = rN(1 − N/K),  N(t) = K / (1 + (K/N₀ − 1)e<sup>−rt</sup>)",
      "formulaNote": "N ≪ K iken parantez ≈ 1 ve model üstele döner; N = K kararlı, N = 0 kararsız dengedir.",
      "advancedFormula": true,
      "more": "Üstelden lojistiğe: katlanma, büküm ve rK/4",
      "further": [
        "Kaynak sınırsızsa her birey birim zamanda ortalama net r kadar yeni birey katar ve nüfus her ln 2 / r sürede ikiye katlanır; r = 0,5 /gün için 1,386 gün. Sabit olan sayı değil orandır: 10'dan 20'ye çıkmak, 1000'den 2000'e çıkmak kadar sürer. Verhulst'ün fikri kişi başı hızın nüfusla doğrusal düşmesidir: N, <strong>taşıma kapasitesi</strong> K'ye yaklaştıkça 1 − N/K sıfıra iner. Toplam hız rN(1 − N/K) bir paraboldür; tepesi N = K/2'dedir ve değeri rK/4'tür. Eğrinin içbükeyliği tam bu anda değişir: <strong>büküm noktası</strong>. Kapalı çözümden büküm anı t* = ln(K/N₀ − 1)/r çıkar; r = 0,5 /gün, K = 1000, N₀ = 10 için 9,190 gün ve en büyük hız 125 birey/gün. N₀ zaten K/2'nin üstündeyse büküm yoktur, eğri baştan yavaşlar."
      ]
    },
    {
      "heading": "Sürekli mi, kuşak kuşak mı?",
      "body": "Kıyıda boş yer oranı azaldıkça büyümeyi anında yavaşlatan bir model düşünebilirsin. Bir başka modelde bugünkü sayı bütün gelecek kuşağı belirler. İkinci durumda nüfus bir adımda kapasiteyi aşabilir.",
      "formula": "Ricker: x′ = x e<sup>r(1 − x)</sup>   ·   lojistik harita: x′ = r x(1 − x)",
      "formulaNote": "x = N/K. Sürekli lojistik model hiçbir r'de salınmaz; salınımı yaratan, düzeltmenin bir kuşak geç gelmesidir.",
      "advancedFormula": true,
      "more": "Kuşaklar arası gecikme: Ricker modeli ve lojistik harita",
      "further": [
        "Birçok türde üreme mevsimlidir; nüfus sürekli değil kuşaktan kuşağa değişir: x<sub>t+1</sub> = f(x<sub>t</sub>). Dengenin kararlılığını eğim belirler: |f′(x*)| < 1 ise sapma her kuşakta bu oranla küçülür. Ricker modelinde f′(x*) = 1 − r'dir; r > 2'de eğim −1'in altına iner, nüfus dengenin bir üstüne bir altına sıçrayarak <strong>2-döngüye</strong> geçer. r büyüdükçe döngüler 4, 8, 16 diye <strong>periyot ikilenmesiyle</strong> katlanır ve sonunda kaos başlar. Lojistik haritada ikilenmeler r = 3 ve r = 1 + √6 ≈ 3,449'da olur, kaos ≈ 3,570'te başlar. Bu basamakları <strong>örümcek ağı diyagramı</strong> doğrudan gösterir: eğriden köşegene, köşegenden eğriye yatay ve dikey çizgiler."
      ]
    },
    {
      "heading": "Birbirine yakın iki başlangıç",
      "body": "Bir sayımda bir bireyi atlamak önemsiz görünebilir. Ardışık kuşaklar boyunca iki ayrı hesabı izle. Aradaki fark büyüyorsa başlangıç ölçüsündeki küçük belirsizlik uzun dönemde tahmini güçleştirir.",
      "formula": "λ = lim (1/n) Σ ln |f′(x<sub>t</sub>)|",
      "formulaNote": "λ = 0 çatallanma noktalarında görülür; orada sapmalar üstel değil, cebirsel olarak yavaş söner.",
      "advancedFormula": true,
      "more": "Lyapunov üsteli: kaosun ölçüsü",
      "further": [
        "İki yörünge δ kadar farkla başlarsa fark kabaca e<sup>λt</sup> ile değişir. <strong>Lyapunov üsteli</strong> λ, yörünge boyunca ln|f′(x)|'in ortalamasıdır. Kararlı dengede λ = ln|f′(x*)| < 0'dır ve fark söner; λ > 0 ise fark üstel büyür: kural tamamen belirlenimci olsa da uzun vadeli öngörü imkânsızlaşır. Farkın 0,1'e ulaşması yaklaşık ln(0,1/δ)/λ kuşak sürer; δ'yı bin kat küçültmek bu süreye yalnız ln 1000/λ ekler. Lojistik haritada r = 4'te λ tam ln 2'dir: her kuşakta ölçüm hatası ortalama iki katına çıkar."
      ]
    },
    {
      "heading": "Aynı sayıda, farklı yaşta",
      "body": "İki kıyıda da yüz birey saydığını düşün. Birinde çoğu henüz üreme yaşına gelmemişse sonraki sayımlar ayrılabilir. Yaş gruplarını ayrı izlemek tek bir toplamın gizlediği bu farkı açığa çıkarır.",
      "formula": "1 = Σ Fᵢ lᵢ λ<sup>−i</sup>,  lᵢ = P₁P₂⋯Pᵢ₋₁",
      "formulaNote": "Matrisin karakteristik denklemi bu denklemle aynıdır; sağ taraf λ'da azalan olduğu için pozitif kök tektir.",
      "advancedFormula": true,
      "more": "Yaş yapısı: Leslie matrisi ve Euler–Lotka",
      "further": [
        "Nüfusu yaş sınıflarına ayırırsan bir adım bir matris çarpımıdır: ilk satırda doğurganlıklar Fᵢ, alt köşegende bir sonraki sınıfa geçme olasılıkları Pᵢ. Uzun vadede nüfus <strong>baskın özdeğer</strong> λ₁ ile büyür ve yaş payları <strong>kararlı yaş dağılımına</strong> (sağ özvektör) oturur. λ₁, Euler–Lotka denkleminin tek pozitif köküdür; lᵢ doğumdan i. sınıfa dek hayatta kalma olasılığıdır. R₀ = Σ Fᵢlᵢ ile λ₁ hep aynı yandadır: R₀ > 1 ⇔ λ₁ > 1. Yakınsamanın hızını <strong>sönüm oranı</strong> ρ = λ₁/|λ₂| verir; sapma her adımda kabaca 1/ρ çarpanıyla küçülür. Sol özvektör de <strong>üreme değerini</strong> verir: bir sınıftaki bireyin gelecekteki nüfusa beklenen katkısı. Doğurganlık yalnız tek bir yaş sınıfındaysa (ve bu ilk sınıf değilse) matris <em>ilkel</em> değildir: |λ₂| = λ₁ olur ve dağılım hiç oturmadan döngü yapar."
      ]
    },
    {
      "heading": "Sabit bir kota koyarsan",
      "body": "Her gün aynı sayıda birey uzaklaştırıldığında nüfusun o günkü artış hızına bak. Artış kotanın altında kaldığında toplam küçülür. Azalan nüfusun toparlanıp toparlanamayacağını yeni artış hızı belirler.",
      "formula": "dN₁/dt = r₁N₁(1 − (N₁ + α₁₂N₂)/K₁)   ·   dN/dt = rN(1 − N/K) − H",
      "formulaNote": "Hasat dengeleri N± = (K/2)(1 ± √(1 − 4H/(rK))); büyük kök kararlı, küçük kök kararsız eşiktir. Bunlar idealleştirilmiş modellerdir.",
      "advancedFormula": true,
      "more": "Rekabet, Allee eşiği ve hasat",
      "further": [
        "İki türün lojistik denklemine ötekinin baskısını αᵢⱼ katsayısıyla eklersen dört sonuç çıkar. Her tür kendini ötekinden çok sınırlıyorsa (K₁ > α₁₂K₂ ve K₂ > α₂₁K₁) birlikte yaşarlar; yalnız biri sağlanırsa o tür kazanır; ikisi de sağlanmazsa iç denge bir eyerdir ve kazananı başlangıç belirler. <strong>Allee etkisinde</strong> seyrek nüfusta eş bulmak ya da birlikte savunmak zorlaşır; büyüme bir A eşiğinin altında negatife döner ve N = A kararsız bir dengedir. Hasatta ise sabit kota H, büyüme parabolünü aşağı kaydırır: H > rK/4 olunca hiçbir denge kalmaz ve nüfus, ne kadar büyük başlarsa başlasın, sonlu sürede çöker.",
        "<strong>Kota, iki denge ve çöküş süresi</strong>",
        "Lojistik büyüyen bir stokta r = 0,5 /gün ve K = 1000 birey olsun; günde sabit H birey alınıyor. (a) En büyük sürdürülebilir verimi ve hangi nüfusta elde edildiğini bul. (b) H = 100 birey/gün için dengeleri ve kararlılıklarını bul. (c) H = 138 birey/gün (verimin yaklaşık %10 üstü) iken N₀ = K'den başlayan nüfus kaç günde sıfıra iner?",
        "(a) Büyüme g(N) = rN(1 − N/K) bir paraboldür; g′(N) = r(1 − 2N/K) = 0 ⇒ N = K/2 = 500 birey. En büyük değer g(K/2) = rK/4 = 0,5 × 1000 / 4 = 125 birey/gün.",
        "(b) Denge için rN(1 − N/K) = H, yani N² − KN + HK/r = 0. Kök: N± = (K/2)(1 ± √(1 − 4H/(rK))) = 500(1 ± √0,2) = 500(1 ± 0,4472): N₊ = 723,61, N₋ = 276,39 birey. N₊'nın üstünde büyüme kotadan küçüktür, altında büyüktür: N₊ kararlıdır. N₋ ise tersine kararsızdır; nüfus bir kez onun altına düşerse kota onu sıfıra götürür.",
        "(c) Kareyi tamamla: dN/dt = −(r/K)[(N − K/2)² + c²], c² = HK/r − K²/4 = 276 000 − 250 000 = 26 000, c ≈ 161,2 birey. H > rK/4 olduğundan c² > 0 ve dN/dt her N'de negatiftir: denge yoktur.",
        "Değişkenlere ayırıp N₀ = 1000'den 0'a integral al: t = (K/(rc))[arctan((N₀ − K/2)/c) + arctan(K/(2c))]. Burada K/(rc) = 1000/80,62 = 12,40 gün ve iki arctan da arctan(500/161,2) = arctan(3,101) = 1,2588 rad. t = 12,40 gün × 2,5177 ≈ 31,23 gün.",
        "Sayfada dene: 04 sekmesinde Hasat'ı seç; varsayılanda N₊ \"723,61 (kararlı)\", N₋ \"276,39 (kararsız eşik)\" görünür. \"Kotayı %10 aş\" düğmesi H = 138 koyar ve çöküş süresini \"31,23 gün · 31,23\" olarak, ölçülen ve kuram yan yana verir.",
        "Günlük kota 100 olduğunda yaklaşık 276 ve 724 bireyde doğal artış kotaya eşittir. Bu iki eşitlik aynı kararlılığı göstermez. Alt eşiğin biraz altında başlayan nüfus azalır, üst dengenin biraz altında başlayan nüfus ise ona doğru büyür. 125 birey/gün, yalnızca bu sabit parametreli modelin en yüksek üretimidir."
      ]
    }
  ],
  "lab": {
    "intro": "<a href=\"#iki-populasyon\">İki topluluğu karşılaştır.</a> Sayıları, kişi başına artışı ve toplam artışı ayrı sütunlara yaz.",
    "experiments": [
      {
        "title": "Büküm anı",
        "predict": "Artış en hızlıyken nüfus kapasitenin ne kadarına ulaşır?",
        "do": "Lojistik eğride büküm noktasının zamanını ve nüfusunu oku.",
        "observe": "Kapasite 1.000 iken en dik noktada yaklaşık 500 birey ve günde 125 bireylik artış görülür.",
        "explain": "Dolu ve boş payların çarpımı iki pay eşitken en büyüktür.",
        "id": "deney-lojistik-egri-basta-gercekten-ustel-mi"
      },
      {
        "title": "İki kuşak sonra",
        "predict": "Bir sayı her iki kuşakta bir geri geliyorsa nüfus sabit midir?",
        "do": "Ayrık modelde iki döngülü hazır örneği seç. Dört ardışık değeri oku.",
        "observe": "Ricker modelinde 2,3 ayarıyla yaklaşık 0,408 ve 1,592 arasında gidip gelir.",
        "explain": "İki adım sonraki değer tekrarlanır. Tek adım sonraki değer farklıdır.",
        "id": "deney-kararli-dengeden-kaosa-dort-basamak"
      },
      {
        "title": "Yaş piramidi",
        "predict": "Toplam uzun dönemde büyümüyorsa yaş dağılımı sabit mi kalır?",
        "do": "Yaş yapısı bölümünde yalnız son sınıfın katkı verdiği hazır örneği izle.",
        "observe": "Son sınıf örneğinde yaş piramidi üç adımda bir aynı şekle döner.",
        "explain": "Yeni bireyler tek bir sınıftan gelir. Kalabalık kuşak sınıflar boyunca ilerler.",
        "id": "deney-yas-dagilimi-neden-bazen-hic-oturmaz"
      },
      {
        "title": "Kota sınırı",
        "predict": "Günlük kota en büyük doğal artıştan büyükse denge kurulabilir mi?",
        "do": "Hasat bölümünde önce 100, sonra 138 kotasını seç. Denge çizgilerini karşılaştır.",
        "observe": "125 birey/günlük en yüksek artış 138’lik kotayı karşılayamaz. Nüfus azalır.",
        "explain": "Her nüfus düzeyinde kazanç kayıptan küçük kalır.",
        "id": "deney-kotayi-en-buyuk-surdurulebilir-verimin-10-ustune-koymak"
      }
    ]
  },
  "wow": [
    {
      "title": "Önde başlayan kaybetti",
      "body": "Gause'un deneylerinde <em>Paramecium caudatum</em> başta öndeydi; ama <em>P. aurelia</em> toparlandı ve aynı besin için rekabette onu yok etti. Gause besin ve su koşullarını değiştirdiğinde ise <em>P. caudatum</em> hayatta kaldı: kimin dışlanacağını türler kadar çevre de belirler."
    },
    {
      "title": "Kalabalıkta hayatta kalan japon balıkları",
      "body": "W. C. Allee ile Bowen 1932'de, koloidal gümüş içeren suda japon balıklarının tankta birey sayısı arttıkça daha iyi hayatta kaldığını yazdı. Seyrekliğin kendisi bir tehlike olabilir: Allee etkisinin özü budur."
    },
    {
      "title": "Planktonun paradoksu",
      "body": "G. Evelyn Hutchinson 1961'de bir bilmece sordu: açık denizdeki plankton türlerinin hemen hepsi güneş ışığı ve birkaç çözünmüş mineral için yarışır. Rekabetçi dışlamaya göre yalnızca birkaçı kalmalıydı; oysa küçük bir su hacminde bile çok sayıda tür bir arada yaşar."
    }
  ],
  "worked": {
    "title": "Kıyının iki ayrı günü",
    "prompt": "Kapasite 50, birey başına temel artış hızı günde 0,4. Sayım 10 iken ve 40 iken anlık artış hızı nedir?",
    "steps": [
      "10 birey varken alanın 40/50’si boş. Artış hızı 10 × 0,4 × 0,8 = 3,2.",
      "40 birey varken alanın 10/50’si boş. Artış hızı 40 × 0,4 × 0,2 = 3,2.",
      "Orta noktada 25 × 0,4 × 0,5 = 5 birey/gün elde edersin."
    ],
    "result": "Yarı doluluğun iki yanındaki eşit uzaklıklarda aynı hız görülür. Bir günlük gerçek artış için gün içindeki değişimi de hesaba katarsın."
  },
  "misconceptions": [
    {
      "myth": "Taşıma kapasitesi, nüfusun büyümeye devam edip sonunda çarptığı bir duvardır.",
      "truth": "Lojistik modelde fren baştan beri çalışır: kişi başı hız r(1 − N/K) her bireyle biraz düşer. En hızlı toplam büyüme K/2'dedir; sonrasında nüfus yavaşlayarak K'ye yaklaşır ve ona sonlu sürede ulaşmaz."
    },
    {
      "myth": "Bir nüfus düzensiz dalgalanıyorsa bunun nedeni dışarıdan gelen rastlantılardır.",
      "truth": "Ricker modeli tamamen belirlenimcidir, içinde hiç gürültü yoktur; yine de r = 3'te yörünge hiçbir periyoda oturmaz ve λ > 0'dır. Düzensizlik dış etkenlerden de gelebilir, ama yalnız ona bakarak gürültü olduğu sonucuna varamazsın."
    },
    {
      "myth": "Bir nüfusun büyüme hızı, en kalabalık yaş grubunun doğurganlığıyla belirlenir.",
      "truth": "Uzun dönem büyüme hızı bütün matrisin baskın özdeğeridir; geçici yaş dağılımı yalnız başlangıçtaki dalgalanmayı belirler. Sayfada başlangıcı \"Hepsi 1. sınıfta\" ya da \"Hepsi son sınıfta\" seçsen de N(T)/N(T − 1) aynı λ₁'e yakınsar."
    },
    {
      "myth": "En büyük sürdürülebilir verimde avlanmak güvenlidir, çünkü tanım gereği sürdürülebilirdir.",
      "truth": "Sabit kotada rK/4 dengesi yarı kararlıdır: nüfusu biraz aşağı iten herhangi bir sapma onu çöküşe götürür. Kota bu değeri biraz aşınca hiç denge kalmaz. Üstelik gerçekte r ve K kesin bilinmez; MSY kavramı tam bu nedenlerle eleştirilmiştir."
    }
  ],
  "glossary": [
    {
      "term": "İç büyüme hızı (r)",
      "definition": "Kaynaklar sınırsızken birey başına birim zamandaki net artış; birimi 1/zamandır."
    },
    {
      "term": "Taşıma kapasitesi (K)",
      "definition": "Lojistik modelde kişi başı büyümenin sıfıra indiği, kararlı denge nüfusu."
    },
    {
      "term": "Büküm noktası",
      "definition": "Lojistik eğrinin içbükeyliğinin değiştiği an; N = K/2'dir ve büyüme hızı orada en büyük değeri rK/4'e ulaşır."
    },
    {
      "term": "Periyot ikilenmesi",
      "definition": "Bir parametre artarken kararlı bir k-döngünün kararsızlaşıp yerini kararlı bir 2k-döngüye bırakması."
    },
    {
      "term": "Lyapunov üsteli (λ)",
      "definition": "Yakın yörüngeler arasındaki farkın ortalama üstel büyüme hızı; pozitifse sistem kaotiktir."
    },
    {
      "term": "Leslie matrisi",
      "definition": "İlk satırında yaşa özgü doğurganlıklar, alt köşegeninde hayatta kalma olasılıkları bulunan ve yaş yapılı nüfusu bir adım ileri taşıyan matris."
    },
    {
      "term": "Kararlı yaş dağılımı",
      "definition": "Baskın özdeğerin özvektörü; uzun vadede yaş paylarının oturduğu ve sonra değişmediği dağılım."
    },
    {
      "term": "Rekabetçi dışlama",
      "definition": "Aynı sınırlı kaynağı aynı biçimde kullanan iki türün sabit bir çevrede uzun süre bir arada yaşayamayacağı ilkesi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede nüfus bir grafik ve bir \"J ile S eğrisi\" karşılaştırmasıdır; üniversitede <strong>Ekoloji</strong> ve <strong>Matematiksel Biyoloji</strong> derslerinde bir dinamik sistemdir. Lojistik denklem <strong>Diferansiyel Denklemler</strong> dersinin ilk ayrılabilir örneklerinden biridir; dengelerin kararlılığını doğrusallaştırma, iki türlü rekabeti faz düzlemi, sıfır çizgileri ve Jacobi matrisinin özdeğerleriyle incelersin. Sayfa bütün bunları RK4 ile sayısal olarak çözer ve kapalı formüllerle karşılaştırır: <strong>Sayısal Analiz</strong>'deki hata mertebesi kavramını da burada görürsün (Δt yarıya inince hata yaklaşık on altıda birine iner; sayfada varsayılan Δt = 0,5 günde oran 14,6'dır ve adım küçüldükçe 16'ya yaklaşır).",
      "Ayrık modeller seni <strong>Dinamik Sistemler ve Kaos</strong> dersine götürür: çatallanma kuramı, periyot ikilenmesindeki ardışık aralıkların oranının yaklaştığı Feigenbaum sabiti δ ≈ 4,669 ve Lyapunov üstelleri. Leslie matrisi ise <strong>Lineer Cebir</strong>'in özdeğer ve özvektörlerinin en somut uygulamalarından biridir; Perron–Frobenius kuramı, baskın özdeğerin neden pozitif ve tek olduğunu, ilkel olmayan matrislerde neden yakınsamanın bozulduğunu açıklar. Bir sonraki adım rastlantıdır: demografik gürültü, sönme olasılıkları ve stokastik süreçler."
    ],
    "topics": [
      "Ayrılabilir diferansiyel denklemler",
      "Faz düzlemi ve doğrusallaştırma",
      "Çatallanma ve kaos",
      "Perron–Frobenius kuramı",
      "Doğrusal olmayan en küçük kareler",
      "Stokastik nüfus modelleri"
    ]
  },
  "quiz": [
    {
      "question": "Kapasitesi 120 olan lojistik modelin en hızlı büyüdüğü sayı kaç?",
      "answer": 2,
      "options": [
        "30 birey",
        "90 birey",
        "60 birey",
        "120 birey"
      ],
      "explanation": "Kapasitenin yarısında dolu ve boş paylar eşittir."
    },
    {
      "question": "Kapasite dolduğunda lojistik artış hızı nedir?",
      "answer": 1,
      "options": [
        "Temel hız",
        "Sıfır",
        "Kapasitenin yarısı",
        "Her zaman eksi"
      ],
      "explanation": "Boş pay sıfır olunca çarpım da sıfır olur."
    },
    {
      "question": "Aynı temel hız ve 100 kapasite için hangi ikisi eşit hızda büyür?",
      "answer": 1,
      "options": [
        "20 ve 60",
        "20 ve 80",
        "30 ve 80",
        "50 ve 90"
      ],
      "explanation": "20 × 80 ile 80 × 20 aynı çarpımdır."
    }
  ],
  "next": [
    {
      "href": "av-avci-lotka-volterra.html",
      "title": "Av–Avcı Modeli: Lotka–Volterra Döngüleri ve Ötesi",
      "why": "Av ile avcının sonsuz döngüsü ve bu sayfadaki rekabet denklemlerinin yedi başlangıçlı faz portresi, ayrıçla birlikte \"Rekabet\" sekmesinde."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Leslie matrisinin baskın özdeğeri ve özvektörü neden büyüme hızı ve yaş dağılımıdır: özdeğer kuramının kendisi, n×n matrislerle."
    },
    {
      "href": "salgin-modelleri-sir.html",
      "title": "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar",
      "why": "Aynı R₀ fikri bu kez bulaşmada: eşik, salgın tepesi ve deterministik modelin yanında stokastik sönme."
    },
    {
      "href": "demografi-ve-nufus.html",
      "title": "Demografi: Doğurganlık, Yaşam Tablosu, Nüfus Piramidi ve Projeksiyon",
      "why": "Hayvan nüfuslarından insan nüfuslarına: gerçek BM verisiyle doğurganlık hızı, yaşam tablosu, nüfus piramidi ve Leslie matrisinin akrabası kuşak–bileşen projeksiyonu."
    }
  ],
  "sources": [
    {
      "title": "Patrick H. Leslie · On the Use of Matrices in Certain Population Mathematics (1945)",
      "url": "https://www.math.utah.edu/~keener/classes/math5110/papers/leslie.pdf",
      "note": "Yaş sınıflarına göre doğurganlık ve hayatta kalma oranlarının nüfus projeksiyonunda bir matrisle kullanıldığı özgün çalışma (İngilizce)."
    },
    {
      "title": "Wikipedia · Logistic function",
      "url": "https://en.wikipedia.org/wiki/Logistic_function",
      "note": "Verhulst'ün 1838–1847 makaleleri, Quetelet ve \"logistique\" adı; McKendrick 1911 ile Pearl ve Reed 1920 yeniden keşifleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Logistic map",
      "url": "https://en.wikipedia.org/wiki/Logistic_map",
      "note": "May'in 1976 makalesi, r = 3 ve 1 + √6'daki ikilenmeler, ≈ 3,56995'te kaosun başlaması, r = 4'te λ = ln 2 ve Feigenbaum sabiti (İngilizce)."
    },
    {
      "title": "Wikipedia · Leslie matrix",
      "url": "https://en.wikipedia.org/wiki/Leslie_matrix",
      "note": "Leslie 1945 (Biometrika 33, 183–212), baskın özdeğer, kararlı yaş dağılımı ve Euler–Lotka bağlantısı (İngilizce)."
    },
    {
      "title": "Wikipedia · Competitive exclusion principle",
      "url": "https://en.wikipedia.org/wiki/Competitive_exclusion_principle",
      "note": "Gause'un 1934 Paramecium deneyleri, Grinnell 1904 ve Hutchinson'ın 1961 plankton paradoksu (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı kıyı ne zaman en hızlı dolar?",
    "intro": "Bir kıyı şeridine beş birey yerleşti. Başlangıçta boş yer çok, çoğalacak birey az. Sonunda ise tam tersi oluyor. Bu iki etki en çok yeni bireyi ne zaman bir araya getirir?",
    "lens": "Her sütunu bir öncekiyle karşılaştır. En uzun sütun boyunca üstteki halkaların kaç tanesi doluydu? Kaç yer boş kaldı?",
    "takeaway": "Nüfusun artış hızını bulurken hem çoğalabilecek bireyleri hem de kalan kaynak payını hesaba kat. Lojistik modelde bu çarpım kapasitenin yarısında en büyük değerini alır.",
    "practice": "Aynı artış hızını veren iki nüfus bul"
  },
  "moments": {
    "50 yer": {
      "at": 500,
      "question": "Üçüncü aralıkta eklenenleri hangi iki sayıdan bulursun?",
      "description": "İkinci aralığın sonunda 23, üçüncünün sonunda 35 birey var. Fark 12."
    },
    "25 yer": {
      "at": 500,
      "question": "Üçüncü sütun ikinciyi aşıyor mu?",
      "description": "İkinci aralık 10’dan 16’ya, üçüncüsü 16’dan 21’e gidiyor."
    }
  }
};
