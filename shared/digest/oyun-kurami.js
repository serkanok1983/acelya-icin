window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["oyun-kurami"] = {
  "predict": "Atıcı sola vurduğunda seçtiğin kaleci yönü için model kaç yüzde puanlık gol şansı veriyor? Yirmi halkadan kaçı dolacak?",
  "transfer": {
    "prompt": "Kaleci iki yana da eşit olasılıkla atlıyor ve atıcının kararını göremiyor. Atıcının hangi köşeyi seçmesi daha avantajlı? Bu avantaj kaleci davranışını değiştirirse sürer mi?",
    "answer": "Sol şutun gol olasılığı (%60 + %95) ÷ 2 = %77,5. Sağ şutunki (%90 + %70) ÷ 2 = %80. Bu dağılıma karşı sağ şut avantajlı. Ama kaleci artık hep sağa atlarsa sağ şut %70’e düşer, sol şut %95’e çıkar. En iyi yanıt rakibin dağılımına bağlı."
  },
  "slug": "oyun-kurami",
  "title": "Oyun Kuramı: Denge, Minimaks ve İşbirliği",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Sola vurulan aynı penaltının iki olasılığını karşılaştır. Kalecinin yönü değişince tablodan ne okuyabileceğini ve iki köşeyi eşit seçmenin bedelini hesapla.",
  "hook": "Kaleciyle aynı köşeyi seçip gol atabilirsin. Ters köşeye vurup kaçırabilirsin. Öyleyse bir şutun iyi bir stratejiden geldiğini anlamak için skordan başka neye bakmalısın?",
  "bigIdea": "Bir hamlenin getirisi karşı tarafın seçimine de bağlıdır. Tablonun bir hücresi belirli bir eşleşmenin olasılığını verir. Bir stratejiyi değerlendirirken rakibin başka bir hamleye geçerek bu getiriyi nasıl değiştirebildiğine de bak.",
  "story": [
    "Penaltıyı kalenin karşısından izle. Sol ve sağ derken hep senin gördüğün yönleri kullanacağız. İki oyuncunun da ötekinin kararını öğrenmeden yön seçtiğini varsay. Şimdi sahneyi top hâlâ havadayken durdur. Skoru bilmiyorsun ama oyuncuların yönlerinden hangi hücreyi okuyacağını biliyorsun.",
    "Modelde atıcı solu seçtiğinde iki olasılık var. Kaleci sola giderse gol şansı %60, sağa giderse %95. Bunlar öğretim için seçilmiş sayılar. Yirmi halkanın her biri olasılık ölçeğinde beş yüzde puanını temsil ediyor. On iki halkanın dolması, sonraki yirmi penaltıdan kaçının gol olacağını kesinleştirmez.",
    "Kaleci artık atıcının hep sola vurduğunu öğrensin. Sol köşeyi tutar. Bu kez atıcı sağa geçerek gol olasılığını %60’tan %90’a çıkarabilir. Kaleci de sağa geçerse olasılık %70’e iner. Her oyuncu ötekinin alışkanlığını kullanabildiğine göre, yönleri hangi sıklıkta seçersen rakibin iki seçeneği aynı sonucu verir?",
    "John von Neumann’ın minimaks yaklaşımıyla, çıkarların tam karşıt olduğu iki kişilik bu oyunda atıcının güvenceye alabildiği olasılığı bulabilirsin. Nash dengesi daha geniş bir soruyu ele alır. Birbirine yardım edebilen iki kütüphane için de her birinin tek başına kararını değiştirmekten kazanç sağlayıp sağlamadığını sorabilirsin."
  ],
  "core": [
    {
      "heading": "Kazanç matrisi, en iyi yanıt ve denge",
      "body": "Satır atıcının, sütun kalecinin yönünü göstersin. Atıcı gol olasılığını yükseltmek, kaleci düşürmek istiyor. Bir sütunda en büyük değeri işaretlediğinde atıcının o kaleci yönüne <strong>en iyi yanıtını</strong> bulursun. Aynı satırın en küçük değeri de kalecinin yanıtıdır. İki işaret çakışsaydı o hücrede oyunculardan hiçbiri tek başına yön değiştirerek kazancını artıramazdı. Bu bir saf Nash dengesi olurdu. İki oyuncunun da kazanabildiği oyunlarda ise her biri için ayrı bir kazanç tablosu kullan. Her oyuncunun kendi tablosunda daha yüksek getiriyi aradığını unutma.",
      "formula": "u<sub>1</sub>(x*, y*) ≥ u<sub>1</sub>(x, y*) ve u<sub>2</sub>(x*, y*) ≥ u<sub>2</sub>(x*, y), her x, y için",
      "formulaNote": "Tek taraflı sapma kazandırmaz. Tanım, oyuncuların oraya nasıl vardığını ve birden çok denge varken hangisinin seçileceğini söylemez."
    },
    {
      "heading": "Karma denge: rakibi kayıtsız bırakmak",
      "body": "Yazı tura eşleştirmede hiçbir hücre denge değildir; denge karma stratejidedir. Karıştıran bir oyuncu, karıştırdığı her saf stratejiden aynı beklenen kazancı almalıdır; yoksa iyisine kayardı. Bu <strong>kayıtsızlık koşulu</strong> şaşırtıcı bir sonuç verir: satır oyuncusunun olasılığı p, <em>sütun oyuncusunun</em> kazançlarından gelir, çünkü p'nin işi sütunu kayıtsız bırakmaktır. 3×3 oyunlarda aynı fikir <strong>destek sayımına</strong> dönüşür: eşit büyüklükte her destek çifti için doğrusal denklemler çözülür, olasılıkların pozitifliği ve desteğin dışındaki stratejilerin daha iyi olmadığı sınanır. Wilson 1971'de hemen her sonlu oyunda denge sayısının tek olduğunu gösterdi: cinsiyetler savaşında iki saf ve bir karma, üçlü eşgüdümde yedi denge.",
      "formula": "q = (A<sub>22</sub> − A<sub>12</sub>) / (A<sub>11</sub> − A<sub>12</sub> − A<sub>21</sub> + A<sub>22</sub>)",
      "formulaNote": "q, sütun oyuncusunun 1. stratejiyi oynama olasılığı; formülde yalnız satır oyuncusunun kazançları A var. p için aynı formül B ile yazılır."
    },
    {
      "heading": "Sıfır toplam, minimaks ve doğrusal program",
      "body": "Sıfır toplamlı oyunda sütun oyuncusu satırın kazandığını kaybeder (B = −A). Satır oyuncusu x karışımıyla en kötü durumda min<sub>j</sub>(xᵀA)<sub>j</sub> kazanmayı güvenceye alır; bunu en büyükleyen değer maksimindir. Saf stratejilerle maksimin çoğu zaman minimakstan küçüktür (yazı turada −1 ile +1); von Neumann'ın kuramına göre karma stratejilerde ikisi eşitlenir ve bu ortak sayı oyunun <strong>değeri</strong> v'dir. Hesap bir <strong>doğrusal programdır</strong>: matrise k eklenip pozitif yapılır, Σy′ en büyüklenir, satırın karışımı ikil değişkenlerden okunur; iki oyuncunun sorunu birbirinin ikilidir. Denge karışımı x*, rakip onu bilse bile en az v kazandırır ama rakibin hatalarından da yararlanmaz. Hayali oyun bu değere iki yandan, L ≤ v ≤ U sınırlarıyla yaklaşır; Shapley oyununda ise sıklıklar dönmeye devam eder.",
      "formula": "max<sub>x</sub> min<sub>y</sub> xᵀAy = min<sub>y</sub> max<sub>x</sub> xᵀAy = v",
      "formulaNote": "Sayfa v'yi üç bağımsız yoldan hesaplar: simpleks, kayıtsızlık koşulları ve (iki satırda) alt zarfın tepesi."
    },
    {
      "heading": "Yarının gölgesi: işbirliği eşiği ve gürültü",
      "body": "Oyun her turdan sonra δ olasılıkla sürüyorsa ortalama maç 1/(1 − δ) turdur ve tur başı kazanç (1 − δ)Σδᵗuₜ olur. <strong>Tetikçi</strong> (grim), rakip bir kez bozunca sonsuza dek bozar. Ona karşı bugün bozan T alır, sonra hep P: tur başı (1 − δ)T + δP. İşbirliği R verir; bozmanın kârsız olması için (1 − δ)T + δP ≤ R, yani aşağıdaki eşik gerekir. 5, 3, 1, 0 kazançlarında δ* = 0,5. Halk teoremleri bundan genel bir olanak çıkarır: gelecek yeterince önemliyse çok sayıda sonuç denge olabilir, hangisinin oynanacağını söylemez. <strong>Gürültü</strong> ise tabloyu değiştirir: tek bir uygulama hatası iki kısas oyuncusunu misilleme zincirine sokar; δ → 1'de ortalamaları (T + R + P + S)/4'e iner. Cömert kısas ve Pavlov bu zinciri kırar. Press–Dyson gaspçısı (χ = 3) ε = 0 ve δ → 1'de (s₁ − P) = 3(s₂ − P) bağını dayatır.",
      "formula": "δ ≥ δ* = (T − R) / (T − P)",
      "formulaNote": "Kısasa kısasın dönüşümlü bozmaya karşı dayanması için ayrıca δ ≥ (T − R)/(R − S) gerekir; 5, 3, 1, 0 için 2/3."
    },
    {
      "heading": "Akılcılık yerine seçilim: yineleyici denklemi ve ESS",
      "body": "Evrimsel oyunlarda kimse hesap yapmaz; stratejiler kalıtılan davranışlardır ve kazanç üreme başarısı olarak okunur. Bir stratejinin payı, kazancı nüfus ortalamasından büyükse artar: bu <strong>yineleyici denklemidir</strong>. Şahin–güvercinde şahin oranı x iken şahinin kazancı x(V − C)/2 + (1 − x)V, güvercininki (1 − x)V/2'dir; ikisini eşitlemek x* = V/C verir (C > V iken). Bu karışık nüfus bir <strong>evrimsel kararlı stratejidir</strong>: az sayıda mutant onu istila edemez. Taş–kâğıt–makasta ise kazanma ve kaybetme eşitken nüfus merkez çevresinde sonsuza dek döner ve x₁x₂x₃ korunur. Turnuva stratejilerini nüfusa koyunca da sonuç gürültüye bağlıdır. Sayfanın varsayılanlarında (ε = 0) eşit paylarla başlayan nüfusta 300 zaman birimi sonra en büyük payı tetikçi alır (%26,3); kibar stratejiler kendi aralarında hep R aldığından aralarında seçilim yoktur ve bu sıra yalnız sömürücülerin elendiği ilk dönemden kalır. ε = 0,05'te aynı sürede cömert kısas nüfusun %97,4'üne çıkar.",
      "formula": "ẋ<sub>i</sub> = x<sub>i</sub>(f<sub>i</sub> − <span class=ov>f</span>)",
      "formulaNote": "f<sub>i</sub> = (Ax)<sub>i</sub> stratejinin kazancı, <span class=ov>f</span> nüfusun ortalaması. Sonsuz nüfus, rastgele eşleşme ve mutasyonsuz kalıtım varsayılır."
    }
  ],
  "lab": {
    "intro": "<a href='#ortak-katalog-atolyesi'>İki kütüphane de listesini yayımlar mı?</a> Kütüphanelerin kazançlarını ayrı ayrı oku ve hazırlama bedeli düşünce hangi kararın değişeceğini kaydet. Sonra <strong>Karma stratejiler ve sıfır toplam</strong> bölümündeki penaltı örneğine dön. Bu kez aynı sayı oyunculardan birinin yükseltmek, diğerinin düşürmek istediği gol olasılığını veriyor. Turnuvada tekrarın, evrimsel oyunlarda ise strateji dağılımının sonucu nasıl değiştirdiğini izle.",
    "experiments": [
      {
        "title": "Cinsiyetler savaşı: üç denge, biri ikisine de kötü",
        "predict": "İki oyuncu iki saf dengeden birinde buluşamıyorsa karışık oynamak bir çıkış yolu mu? Karma dengede her biri kaç kazanır, saf dengelerdeki 2 ve 3'ten iyi mi?",
        "do": "01. sekmede Hazır oyun menüsünden Cinsiyetler savaşı'nı seç. Karma denge, Bütün dengeler: destek sayımı, Karma dengede beklenen kazançlar ve Denge sayısı ve Wilson'ın teklik kuralı kartlarını oku. Sonra Geyik avı'nı seç.",
        "observe": "p = 0,6000 · q = 0,4000; destek sayımı 3 denge (2 saf, 1 karma), Wilson kartı '3: tek', iki yolun farkı 1,1 × 10⁻¹⁶. Karma dengede iki oyuncu da 1,200 kazanır; saf dengelerde her biri en az 2. Geyik avında p = 0,7500 ve karma kazanç 3,000, tavşan dengesiyle aynı.",
        "explain": "p, sütunu kayıtsız bırakacak biçimde seçilir: sütun Konser'den 2p, Maç'tan 3(1 − p) alır; eşitlik p = 0,6 verir. Karışım yanlış buluşmaları da beraberinde getirdiği için karma denge iki saf dengeden de kötüdür. Hangi dengenin seçileceği modelin dışında kalır."
      },
      {
        "title": "Penaltı: sömürülemeyen karışım",
        "predict": "Her iki köşeye eşit sıklıkla vurduğunu bilen kaleci hangi köşeyi seçer? Gol olasılığın kaça iner?",
        "do": "İkinci bölümde Penaltı oyununu aç. Rakip olarak Sömürücü seçiliyken satır oyuncusu için önce düzgün karışımı, ardından denge karışımını dene. Ölçülen ortalamayı güvence düzeyiyle karşılaştır.",
        "observe": "İki köşeye eşit ağırlık verince güvence düzeyi 0,7500 oluyor. Denge karışımında 0,7909’a çıkıyor. Sınırlı bir deneme dizisinin ortalaması bu değerlerden biraz sapabilir.",
        "explain": "İlk stratejide sola atlamak kalecinin işine yarar. İkincisinde iki yöne karşı beklenen gol olasılığını eşitledin. Kaleci yön değiştirerek bu olasılığı daha fazla düşüremez."
      },
      {
        "title": "Yüzde beşlik hata kısası ne kadar yıpratır?",
        "predict": "Her hamle 0,05 olasılıkla tersine dönerse iki kısasa kısas oyuncusu tur başına kaç alır: 3'e yakın mı, 2,25'e yakın mı? Turnuvanın birincisi değişir mi?",
        "do": "03. sekmede varsayılanda Turnuvanın birincisi ve Kısasa kısas kendi kopyasıyla kartlarını not et. Gürültü ε = 0,05 düğmesine bas; aynı kartları, cömert kısası, Pavlov'u ve Press–Dyson kartını oku. Sonra Kısa gölge δ = 0,3 düğmesine bas.",
        "observe": "Varsayılanda birinci Tetikçi (grim) · 2,546, kısas kendi kopyasıyla 3,000. Gürültüyle kısas 2,523 (kesin 2,516), cömert kısas 2,868, Pavlov 2,776; birinci Hep bozma · 2,346; Press–Dyson kalıntısı 1,1 ('ε > 0 bağı bozar'). Kısa gölgede Şu anki δ kartı Evet der: bozan 3,800, tetikçi 3,000; durum satırı δ = 0,30 < δ* = 0,500 yazar.",
        "explain": "Tek hata iki kısası dönüşümlü misillemeye sokar; cömert kısas g olasılıkla bağışlayarak, Pavlov iki taraf da bozduktan sonra işbirliğine dönerek zinciri kırar. Sıralama havuza, kazançlara ve gürültüye bağlıdır: sekiz strateji bir öğretim kümesidir, genel bir kazanan ilan etmez."
      },
      {
        "title": "Şahin–güvercin: bedel artınca barış mı?",
        "predict": "Dövüşün bedeli 6'dan 8'e çıkarsa nüfustaki şahin oranı ne olur? Bedel kaynağın değerinin altına inerse?",
        "do": "04. sekmede Model = Şahin–güvercin, V = 4. Dövüşün bedeli C kaydırıcısını 8'e, sonra 2'ye getir; Şahin oranı: yineleyici denklemi, ESS'de ortalama kazanç ve Dengeye yaklaşma hızı λ kartlarını oku. Ardından Model = Taş–kâğıt–makas seçip Merkeze yakın başla ve Sönümlü düğmelerini dene.",
        "observe": "C = 6'da 0,6667, C = 8'de 0,5000; ortalama kazanç 1,0000, λ 1,0000 (kuram 1,0000), sonlu nüfus 0,4982 ± 0,031. C = 2'de nüfus saf şahine gider, λ '—'. TKM'de özdeğerler 0,0000 ± 0,5774i, dönme süresi 11,3983 (doğrusal kuram 10,8828); merkeze yakın başlayınca 10,8878. Sönümlü'de özdeğerler −0,0833 ± 0,7217i olur: gerçel kısım negatiftir.",
        "explain": "Kayıtsızlık x(V − C)/2 + (1 − x)V = (1 − x)V/2'den x* = V/C. Bedel arttıkça şahin azalır ama ESS'de ortalama kazanç (V/2)(1 − V/C), herkesin güvercin olduğu V/2'den düşük kalır. TKM'de doğrusal kuram 2π/Im λ ancak merkez yakınında geçerlidir; Sönümlü'de döngü içe doğru kapanır."
      }
    ]
  },
  "wow": [
    {
      "title": "Yirmi sekiz sayfalık bir tez",
      "body": "Nash'in 1950'de Princeton'da savunduğu işbirliksiz oyunlar tezi 28 sayfaydı. Kırk dört yıl sonra, 1994'te, Nobel İktisat Ödülü'nü işbirliksiz oyunlarda denge çözümlemesi için John Harsanyi ve Reinhard Selten ile paylaştı."
    },
    {
      "title": "En parlak hücrede neden kalamıyorsun?",
      "body": "Tablodaki %95, atıcının isteyeceği en yüksek değer. Ancak atıcı solu her seferinde seçerse kaleci de sola atlayıp olasılığı %60’a indirme fırsatı bulur."
    },
    {
      "title": "Gaspçı kazanır, ama nüfusta yok olur",
      "body": "Stanford Felsefe Ansiklopedisi'nin aktardığı EXTORT-2 stratejisine karşı rakibin yapabileceği en iyi şey koşulsuz işbirliğidir: o zaman rakip ortalama 2,25, gaspçı 3,5 alır. Ama gaspçılar kendi kopyalarına karşı kötü oynar; aynı maddenin aktardığı evrimsel benzetimlerde, nüfus onu aşınca gaspçı stratejilerde geçen süre neredeyse sıfıra iner. Sayfanın 04. sekmesindeki turnuva nüfusunda da gaspçının payı sıfıra iner."
    }
  ],
  "worked": {
    "title": "Eşit sıklık mı, eşit getiri mi?",
    "prompt": "Atıcı sola p olasılıkla vursun. Hangi p değerinde kalecinin yönü beklenen gol olasılığını değiştirmez? Kaleci de aynı hesabı yaparsa ne bulur?",
    "steps": [
      "Kaleci hep sola atlarsa sol sütunu oku. Gol olasılığı 0,60p + 0,90(1 − p) = 0,90 − 0,30p olur.",
      "Kaleci hep sağa atlarsa sağ sütundan 0,95p + 0,70(1 − p) = 0,70 + 0,25p bulursun.",
      "Birinci ifade p ile azalıyor, ikincisi artıyor. Küçük olanı en yüksek düzeye çıkarmak için ikisini eşitle. 0,55p = 0,20 eşitliğinden p = 4/11 çıkar.",
      "Kontrol için 4/11’i her iki ifadede yerine koy. İkisinde de 87/110 ≈ 0,7909 bulursun.",
      "Şimdi kaleci q olasılıkla sola atlasın. İki şut yönünü eşitlemek için 0,95 − 0,35q = 0,70 + 0,20q yaz. Buradan q = 5/11 çıkar.",
      "Atıcı eşit sıklıkla vursaydı p = 1/2 olurdu. Sol sütunda 0,75, sağ sütunda 0,825 bulurdun. Kaleci daha küçük değeri seçebilirdi."
    ],
    "result": "Atıcının sola vurma olasılığı 4/11, kalecinin sola atlama olasılığı 5/11. İkisi de bağımsız seçim yapınca gol olasılığı yaklaşık %79,1 olur. Bu, her on bir vuruşta aynı sırayı izlemek anlamına gelmez."
  },
  "misconceptions": [
    {
      "myth": "Nash dengesi oyuncular için en iyi sonuçtur.",
      "truth": "Denge yalnız tek taraflı sapmanın kazandırmadığı yerdir. Tutsak ikileminde tek denge (Bozma, Bozma) 1;1 verir, oysa (İşbirliği, İşbirliği) ikisine 3 verirdi. 01. sekmede bu hücre çerçevelidir ama yıldızsızdır: Pareto etkin değildir."
    },
    {
      "myth": "İki köşe varsa en güvenli seçim yarı yarıyadır.",
      "truth": "Sonucu köşe sayısıyla birlikte her eşleşmenin getirisi belirler. Bu tabloda atıcı yarı yarıya vurduğunda sola atlayan kaleci gol olasılığını %75’e indirebilir."
    },
    {
      "myth": "Kısasa kısas kanıtlanmış en iyi stratejidir.",
      "truth": "Axelrod'un iki turnuvasını kazandı, ama 2004'te benzer düzenle yapılan bir turnuvada elli strateji arasında on dördüncü oldu. Sonuç havuza, kazançlara ve gürültüye bağlıdır: sayfanın varsayılanında birinci tetikçidir, ε = 0,05'te ise kıl payı farkla hep bozma (kesin 2,353, tetikçi 2,345)."
    },
    {
      "myth": "Denge karışımını oynayan, rakibin hatalarından da yararlanır.",
      "truth": "x* yalnız v'yi güvenceye alır. Rakip desteğin içindeki her sütunu oynarsa beklenen kazanç yine v'dir. Rakibin zaafını sömürmek için x*'tan ayrılmak gerekir; o zaman sen de sömürülebilir olursun."
    }
  ],
  "glossary": [
    {
      "term": "Normal biçim",
      "definition": "Oyunun her strateji takımına kazançları atayan matris gösterimi; oyuncular eşzamanlı seçer."
    },
    {
      "term": "En iyi yanıt",
      "definition": "Rakibin stratejisi veriyken oyuncuya en büyük beklenen kazancı getiren strateji."
    },
    {
      "term": "Nash dengesi",
      "definition": "Hiçbir oyuncunun tek başına stratejisini değiştirerek kazancını artıramadığı strateji takımı."
    },
    {
      "term": "Karma strateji",
      "definition": "Saf stratejiler üzerinde bir olasılık dağılımı; desteği, olasılığı pozitif olan stratejilerdir."
    },
    {
      "term": "Pareto etkinlik",
      "definition": "Birini zarara sokmadan ötekinin durumunu iyileştiren başka bir sonucun olmaması."
    },
    {
      "term": "Oyunun değeri (v)",
      "definition": "Sıfır toplamlı oyunda maksimin ile minimaksın karma stratejilerdeki ortak değeri."
    },
    {
      "term": "Devam olasılığı (δ)",
      "definition": "Yinelenen oyunda her turdan sonra maçın sürme olasılığı; geleceğin bugünkü ağırlığı, 'yarının gölgesi'."
    },
    {
      "term": "Evrimsel kararlı strateji",
      "definition": "Nüfusun hepsi onu oynarken az sayıda mutantın istila edemediği strateji (Maynard Smith ve Price, 1973)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisansta oyun kuramı iktisat, matematik, bilgisayar bilimi ve biyoloji bölümlerinde ayrı derslerle karşına çıkar: <strong>Oyun Kuramı</strong>, <strong>Mikroiktisat</strong>, <strong>Doğrusal Programlama</strong> ya da <strong>Yöneylem Araştırması</strong>, <strong>Matematiksel Biyoloji</strong>. Nash'in varlık kanıtı sabit nokta kuramlarına (Brouwer, Kakutani) dayanır; minimaks kuramı doğrusal programlamanın ikillik kuramıyla aynı sonuçtur. Bu sayfanın 3×3'te kullandığı destek sayımı strateji sayısıyla üstel büyür; Lemke–Howson algoritması ve iki oyunculu oyunlarda bile dengeyi bulmanın hesap karmaşıklığı algoritmik oyun kuramının konusudur.",
      "Sonraki adım oyunun zamanını ve bilgisini açmaktır: sıralı hamleli oyunlarda <em>alt oyun yetkin denge</em> (Selten), eksik bilgili oyunlarda <em>Bayes–Nash dengesi</em> (Harsanyi), kuralları istenen sonucu verecek biçimde tasarlayan <em>mekanizma tasarımı</em>. Evrimsel tarafta yineleyici denklemi bir dinamik sistemdir: Jacobian özdeğerleri, korunan nicelikler ve Lyapunov fonksiyonları burada da işe yarar. Her durumda aynı soruyu sormayı sürdür: varsayımlar nedir ve davranış deneyleri onlarla ne kadar örtüşür?"
    ],
    "topics": [
      "Sabit nokta kuramları",
      "Doğrusal programlamada ikillik",
      "Alt oyun yetkin denge",
      "Bayes–Nash dengesi",
      "Mekanizma tasarımı",
      "Yineleyici dinamikleri",
      "Algoritmik oyun kuramı"
    ]
  },
  "quiz": [
    {
      "question": "Kaleci hep sola atlarsa atıcı şutunu soldan sağa çevirerek gol olasılığını nasıl değiştirir?",
      "options": [
        "%60’tan %95’e çıkarır.",
        "%60’tan %90’a çıkarır.",
        "%60’tan %70’e çıkarır."
      ],
      "answer": 1,
      "explanation": "Kalecinin sütunu değişmiyor. Aynı sütunda üst hücreden alt hücreye geçince %90 okursun."
    },
    {
      "question": "Şahin–güvercin oyununda (C > V) dövüşün bedeli C iki katına çıkarsa evrimsel kararlı nüfustaki şahin oranı ne olur?",
      "options": [
        "İki katına çıkar",
        "Yarıya iner",
        "Değişmez",
        "Sıfıra iner"
      ],
      "answer": 1,
      "explanation": "x* = V/C olduğu için C'yi iki katına çıkarmak oranı yarıya indirir: V = 4 iken C'yi 6'dan 12'ye çıkarmak 0,667'yi 0,333'e indirir. Şahinler ancak bedel değerin altına inerse (C ≤ V) bütün nüfusu kaplar."
    },
    {
      "question": "Cinsiyetler savaşında yalnız sütun oyuncusunun kazançları değiştirilirse karma dengede hangisi değişir?",
      "options": [
        "Yalnız sütun oyuncusunun olasılığı q",
        "Yalnız satır oyuncusunun olasılığı p",
        "İkisi de",
        "Hiçbiri"
      ],
      "answer": 1,
      "explanation": "Satır oyuncusu p'yi, sütun oyuncusunu kayıtsız bırakacak biçimde seçer; bu yüzden p sütunun kazançlarından (B), q ise satırın kazançlarından (A) hesaplanır. Sütun kazançlarını değiştirmek p'yi kaydırır, q'yu bırakır."
    }
  ],
  "next": [
    {
      "href": "uluslararasi-iliskiler.html",
      "title": "Uluslararası İlişkiler: İşbirliği, Güvenlik ve Güç Modelleri",
      "why": "Yinelenen tutuklu ikilemi, gürültü ve tetikçi eşiği burada uluslararası ilişkiler modelleri içinde; yanında Richardson silahlanma modeli ve oylama gücü endeksleri."
    },
    {
      "href": "mikro-ekonomi-ve-uretim-faktorleri.html",
      "title": "Mikro Ekonomi: Piyasa Dengesi, Tüketici ve Firma",
      "why": "Stratejik etkileşimden önceki adım: bütçe kısıtı altında fayda, firma maliyeti ve piyasa dengesi; modelin sınırı olarak davranışsal bulgular."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Hardy–Weinberg, seçilim ve genetik sürüklenme: yineleyici denkleminin ve sonlu nüfus benzetiminin biyolojideki kökü."
    },
    {
      "href": "karar-ve-bilissel-yanliliklar.html",
      "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
      "why": "Rasyonel oyuncu varsayımının sınavı: insanların gerçek seçimleri beklenen faydadan nasıl ayrılır; beklenti kuramı ve rakip okullar."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Prisoner's Dilemma",
      "url": "https://plato.stanford.edu/entries/prisoner-dilemma/",
      "note": "Kazanç koşulları, Flood–Dresher deneyi, Axelrod turnuvaları ve 2004 turnuvası, gürültü, cömert kısas, Pavlov ve Press–Dyson gaspçı stratejileri (İngilizce)."
    },
    {
      "title": "Wikipedia · Nash equilibrium",
      "url": "https://en.wikipedia.org/wiki/Nash_equilibrium",
      "note": "Nash'in 1950 ve 1951 makaleleri, Cournot öncülü, von Neumann–Morgenstern 1944 ve Wilson'ın tek sayı kuralı (İngilizce)."
    },
    {
      "title": "Wikipedia · Minimax theorem",
      "url": "https://en.wikipedia.org/wiki/Minimax_theorem",
      "note": "von Neumann'ın 1928 makalesi (Mathematische Annalen 100) ve oyun kuramının başlangıcı sayılması (İngilizce)."
    },
    {
      "title": "Wikipedia · Fictitious play",
      "url": "https://en.wikipedia.org/wiki/Fictitious_play",
      "note": "Brown'un 1951 önerisi, Robinson'ın sıfır toplamlı oyunlarda yakınsama kanıtı ve Shapley'nin döngü örneği (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Kaleci sola": {
      "at": 500,
      "question": "İki oyuncu da sola yöneldiğinde hangi hücreyi okuyorsun? Henüz dolmakta olan halkalardan toplam kaçının dolmasını beklersin?",
      "description": "Sol üst hücre %60’ı gösteriyor. Atıcı ve kaleci aynı yöne giderken halkaların dolumu sürüyor."
    },
    "Kaleci sağa": {
      "at": 500,
      "question": "Kaleci sağa gittiğinde atıcının satırı neden aynı kaldı? Yeni hücrenin değerine göre kaç halka boş kalmalı?",
      "description": "Atıcı yine sola vuruyor. Üst sıranın sağındaki %95 hücresi aydınlandı. Top hâlâ havada."
    }
  }
};
