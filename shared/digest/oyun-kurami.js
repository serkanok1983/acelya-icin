window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["oyun-kurami"] = {
  "predict": "Atıcı sola vurduğunda kalecinin seçtiğin yöne atlamasıyla yirmi halkadan kaçı dolar? Bu sayı tek vuruşun sonucunu söyler mi?",
  "transfer": {
    "prompt": "Kaleci iki yana da eşit olasılıkla atlıyor ve atıcının kararını göremiyor. Atıcının hangi köşeyi seçmesi daha avantajlı? Bu avantaj kaleci davranışını değiştirirse sürer mi?",
    "answer": "Sol şutun gol olasılığı (%60 + %95) ÷ 2 = %77,5. Sağ şutunki (%90 + %70) ÷ 2 = %80. Bu dağılıma karşı sağ şut avantajlı. Ama kaleci artık hep sağa atlarsa sağ şut %70’e düşer, sol şut %95’e çıkar. En iyi yanıt rakibin dağılımına bağlı."
  },
  "slug": "oyun-kurami",
  "title": "Oyun Kuramı: Denge, Minimaks ve İşbirliği",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Kaleci topun gideceği köşeyi tutsa bile gol olabilir mi? Yön kartlarını karıştır. Kalecinin iki yana da aynı şansı verdiği karışımı bul.",
  "hook": "Kaleci köşeyi doğru bildi. Yine de gol olabilir mi? Penaltıyı atıcının arkasından izliyorsun. Top sola gidiyor. Bu şutu iki kez izle. İkinci seferde yalnız kalecinin yönünü değiştir.",
  "bigIdea": "Bu oyunda atıcı gol olasılığını yükseltmeye, kaleci düşürmeye çalışır. Atıcının en iyi seçimi kalecinin ne yapacağına bağlıdır. Kaleci de tam aynı nedenle atıcının alışkanlıklarını izler.",
  "story": [
    "Penaltıyı kalenin karşısından izle. Sol ve sağ derken hep senin gördüğün yönleri kullanacağız. İki oyuncunun da ötekinin kararını öğrenmeden yön seçtiğini varsay. Şimdi sahneyi top hâlâ havadayken durdur. Skoru bilmiyorsun ama oyuncuların yönlerinden hangi hücreyi okuyacağını biliyorsun.",
    "Modelde atıcı solu seçtiğinde iki olasılık var. Kaleci sola giderse gol şansı %60, sağa giderse %95. Bunlar öğretim için seçilmiş sayılar. Yirmi halkanın her biri olasılık ölçeğinde beş yüzde puanını temsil ediyor. On iki halkanın dolması, sonraki yirmi penaltıdan kaçının gol olacağını kesinleştirmez.",
    "Kaleci artık atıcının hep sola vurduğunu öğrensin. Sol köşeyi tutar. Bu kez atıcı sağa geçerek gol olasılığını %60’tan %90’a çıkarabilir. Kaleci de sağa geçerse olasılık %70’e iner. Her oyuncu ötekinin alışkanlığını kullanabildiğine göre, yönleri hangi sıklıkta seçersen rakibin iki seçeneği aynı sonucu verir?",
    "John von Neumann’ın minimaks yaklaşımıyla, çıkarların tam karşıt olduğu iki kişilik bu oyunda atıcının güvenceye alabildiği olasılığı bulabilirsin. Nash dengesi daha geniş bir soruyu ele alır. Birbirine yardım edebilen iki kütüphane için de her birinin tek başına kararını değiştirmekten kazanç sağlayıp sağlamadığını sorabilirsin."
  ],
  "core": [
    {
      "heading": "Bir hücre iki kararı buluşturur",
      "body": "Tabloda üst satır sol şutu, sol sütun kalecinin sola atladığını gösterir. Kesişimdeki %60 bu iki karar verildiğinde gol olma olasılığıdır. Yirmi halkadan on ikisini boyamak bu oranı görselleştirir. Elimizde yirmi maçın kaydı yok.",
      "formula": "u<sub>1</sub>(x*, y*) ≥ u<sub>1</sub>(x, y*) ve u<sub>2</sub>(x*, y*) ≥ u<sub>2</sub>(x*, y), her x, y için",
      "formulaNote": "Tek taraflı sapma kazandırmaz. Tanım, oyuncuların oraya nasıl vardığını ve birden çok denge varken hangisinin seçileceğini söylemez.",
      "more": "En iyi yanıttan Nash dengesine",
      "further": [
        "Satır atıcının, sütun kalecinin yönünü göstersin. Atıcı gol olasılığını yükseltmek, kaleci düşürmek istiyor. Bir sütunda en büyük değeri işaretlediğinde atıcının o kaleci yönüne <strong>en iyi yanıtını</strong> bulursun. Aynı satırın en küçük değeri de kalecinin yanıtıdır. İki işaret çakışsaydı o hücrede oyunculardan hiçbiri tek başına yön değiştirerek kazancını artıramazdı. Bu bir saf Nash dengesi olurdu. İki oyuncunun da kazanabildiği oyunlarda ise her biri için ayrı bir kazanç tablosu kullan. Her oyuncunun kendi tablosunda daha yüksek getiriyi aradığını unutma."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Rakibin neyi bildiğini sor",
      "body": "Kaleci her defasında sola atlıyorsa atıcı sağa vurarak gol olasılığını %60’tan %90’a çıkarır. Kaleci bu değişikliği öğrenirse sağa geçebilir. Atıcı bu kez solu ister. Her iki oyuncu da kararını ötekinin o anki hamlesini görmeden versin. Atıcı yönünü gizlemek için her seferinde yeniden kart çekebilir. Buna <strong>karma strateji</strong> denir.",
      "formula": "q = (A<sub>22</sub> − A<sub>12</sub>) / (A<sub>11</sub> − A<sub>12</sub> − A<sub>21</sub> + A<sub>22</sub>)",
      "formulaNote": "q, sütun oyuncusunun 1. stratejiyi oynama olasılığı; formülde yalnız satır oyuncusunun kazançları A var. p için aynı formül B ile yazılır.",
      "more": "Kart sayısından denge olasılıklarına geç",
      "further": [
        "Yazı tura eşleştirmede hiçbir hücre denge değildir; denge karma stratejidedir. Karıştıran bir oyuncu, karıştırdığı her saf stratejiden aynı beklenen kazancı almalıdır; yoksa iyisine kayardı. Bu <strong>kayıtsızlık koşulu</strong> şaşırtıcı bir sonuç verir: satır oyuncusunun olasılığı p, <em>sütun oyuncusunun</em> kazançlarından gelir, çünkü p'nin işi sütunu kayıtsız bırakmaktır. 3×3 oyunlarda aynı fikir <strong>destek sayımına</strong> dönüşür: eşit büyüklükte her destek çifti için doğrusal denklemler çözülür, olasılıkların pozitifliği ve desteğin dışındaki stratejilerin daha iyi olmadığı sınanır. Wilson’ın tek sayı kuralına göre hemen her sonlu oyunda Nash dengelerinin sayısı sonlu ve tek sayıdır. Bu oyunların birden fazla dengesi olabilir. Örneğin buluşma oyununda iki saf ve bir karma denge, üçlü eşgüdüm örneğinde yedi denge var.",
        "<strong>Eşit sıklık mı, eşit getiri mi?</strong> Atıcı sola p olasılıkla vursun. Hangi p değerinde kalecinin yönü beklenen gol olasılığını değiştirmez? Kaleci de aynı hesabı yaparsa ne bulur?",
        "Kaleci hep sola atlarsa sol sütunu oku. Gol olasılığı 0,60p + 0,90(1 − p) = 0,90 − 0,30p olur.",
        "Kaleci hep sağa atlarsa sağ sütundan 0,95p + 0,70(1 − p) = 0,70 + 0,25p bulursun.",
        "Birinci ifade p ile azalıyor, ikincisi artıyor. Küçük olanı en yüksek düzeye çıkarmak için ikisini eşitle. 0,55p = 0,20 eşitliğinden p = 4/11 çıkar.",
        "Kontrol için 4/11’i her iki ifadede yerine koy. İkisinde de 87/110 ≈ 0,7909 bulursun.",
        "Şimdi kaleci q olasılıkla sola atlasın. İki şut yönünü eşitlemek için 0,95 − 0,35q = 0,70 + 0,20q yaz. Buradan q = 5/11 çıkar.",
        "Atıcı eşit sıklıkla vursaydı p = 1/2 olurdu. Sol sütunda 0,75, sağ sütunda 0,825 bulurdun. Kaleci daha küçük değeri seçebilirdi.",
        "Atıcının sola vurma olasılığı 4/11, kalecinin sola atlama olasılığı 5/11. İkisi de bağımsız seçim yapınca gol olasılığı yaklaşık %79,1 olur. Bu, her on bir vuruşta aynı sırayı izlemek anlamına gelmez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Karışımın açık verdiği yönü bul",
      "body": "Atıcı hangi oranlarda kart çektiğini açıkladığında kaleci iki yöne ait ortalama gol olasılıklarını hesaplayabilir. Kaleci küçük olanı seçer. Atıcı da bu küçük değeri olabildiğince büyütmek ister. Böylece her oyuncunun hesabı ötekinin seçimini içerir.",
      "formula": "max<sub>x</sub> min<sub>y</sub> xᵀAy = min<sub>y</sub> max<sub>x</sub> xᵀAy = v",
      "formulaNote": "Sayfa v'yi üç bağımsız yoldan hesaplar: simpleks, kayıtsızlık koşulları ve (iki satırda) alt zarfın tepesi.",
      "more": "Güvence düzeyi ve minimaks hesabı",
      "further": [
        "Sıfır toplamlı oyunda sütun oyuncusu satırın kazandığını kaybeder (B = −A). Satır oyuncusu x karışımıyla en kötü durumda min<sub>j</sub>(xᵀA)<sub>j</sub> kazanmayı güvenceye alır; bunu en büyükleyen değer maksimindir. Saf stratejilerle maksimin çoğu zaman minimakstan küçüktür (yazı turada −1 ile +1); von Neumann'ın kuramına göre karma stratejilerde ikisi eşitlenir ve bu ortak sayı oyunun <strong>değeri</strong> v'dir. Hesap bir <strong>doğrusal programdır</strong>: matrise k eklenip pozitif yapılır, Σy′ en büyüklenir, satırın karışımı ikil değişkenlerden okunur; iki oyuncunun sorunu birbirinin ikilidir. Denge karışımı x*, rakip onu bilse bile en az v kazandırır ama rakibin hatalarından da yararlanmaz. Hayali oyun bu değere iki yandan, L ≤ v ≤ U sınırlarıyla yaklaşır; Shapley oyununda ise sıklıklar dönmeye devam eder."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yarın da karşılaşacak mıyız?",
      "body": "İki kütüphane birbirine kitap listesi gönderebilir. Göndermek zaman alır. Bugün listeyi kendine saklayıp diğerinden yararlanan kütüphaneye yarın kim yardım eder? Gelecekteki işbirliğinin değeri bugünkü kazancı aşarsa bir sonraki buluşma kararını değiştirir.",
      "formula": "δ ≥ δ* = (T − R) / (T − P)",
      "formulaNote": "Kısasa kısasın dönüşümlü bozmaya karşı dayanması için ayrıca δ ≥ (T − R)/(R − S) gerekir; 5, 3, 1, 0 için 2/3.",
      "more": "Tekrarlanan oyunlarda hata ve karşılık",
      "further": [
        "Oyun her turdan sonra δ olasılıkla sürüyorsa ortalama maç 1/(1 − δ) turdur ve tur başı kazanç (1 − δ)Σδᵗuₜ olur. <strong>Tetikçi</strong> (grim), rakip bir kez bozunca sonsuza dek bozar. Ona karşı bugün bozan T alır, sonra hep P: tur başı (1 − δ)T + δP. İşbirliği R verir; bozmanın kârsız olması için (1 − δ)T + δP ≤ R, yani aşağıdaki eşik gerekir. 5, 3, 1, 0 kazançlarında δ* = 0,5. Halk teoremleri bundan genel bir olanak çıkarır: gelecek yeterince önemliyse çok sayıda sonuç denge olabilir, hangisinin oynanacağını söylemez. <strong>Gürültü</strong> ise tabloyu değiştirir: tek bir uygulama hatası iki kısas oyuncusunu misilleme zincirine sokar; δ → 1'de ortalamaları (T + R + P + S)/4'e iner. Cömert kısas ve Pavlov bu zinciri kırar. Press–Dyson gaspçısı (χ = 3) ε = 0 ve δ → 1'de (s₁ − P) = 3(s₂ − P) bağını dayatır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir davranış nasıl yayılır?",
      "body": "Bir grupta her karşılaşmada geri çekilenlerle kaynağı almak için mücadele edenler olsun. Mücadele edenler çoğaldıkça birbirleriyle daha sık karşılaşır ve daha sık bedel öder. Hangi davranışın yayılacağını anlamak için getiriyi grubun o anki bileşimiyle birlikte hesapla.",
      "formula": "ẋ<sub>i</sub> = x<sub>i</sub>(f<sub>i</sub> − <span class=ov>f</span>)",
      "formulaNote": "f<sub>i</sub> = (Ax)<sub>i</sub> stratejinin kazancı, <span class=ov>f</span> nüfusun ortalaması. Sonsuz nüfus, rastgele eşleşme ve mutasyonsuz kalıtım varsayılır.",
      "more": "Şahin ve güvercinlerin denge payı",
      "further": [
        "Evrimsel oyunlarda kimse hesap yapmaz; stratejiler kalıtılan davranışlardır ve kazanç üreme başarısı olarak okunur. Bir stratejinin payı, kazancı nüfus ortalamasından büyükse artar: bu <strong>yineleyici denklemidir</strong>. Şahin–güvercinde şahin oranı x iken şahinin kazancı x(V − C)/2 + (1 − x)V, güvercininki (1 − x)V/2'dir; ikisini eşitlemek x* = V/C verir (C > V iken). Bu karışık nüfus bir <strong>evrimsel kararlı stratejidir</strong>: az sayıda mutant onu istila edemez. Taş–kâğıt–makasta ise kazanma ve kaybetme eşitken nüfus merkez çevresinde sonsuza dek döner ve x₁x₂x₃ korunur. Turnuva stratejilerini nüfusa koyunca da sonuç gürültüye bağlıdır. Sayfanın varsayılanlarında (ε = 0) eşit paylarla başlayan nüfusta 300 zaman birimi sonra en büyük payı tetikçi alır (%26,3); kibar stratejiler kendi aralarında hep R aldığından aralarında seçilim yoktur ve bu sıra yalnız sömürücülerin elendiği ilk dönemden kalır. ε = 0,05'te aynı sürede cömert kısas nüfusun %97,4'üne çıkar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Penaltıda yön değiştirmenin getirisini ölçtün. Şimdi bir buluşma yeri seç, vuruşlarını karıştır, yanlış anlaşılan bir hamleyi ve rekabetin bedelini incele. <a href='#ortak-katalog-atolyesi'>İki kütüphane de kitap listesini yayımlar mı?</a> Ortak katalogda aynı soruyu iki farklı maliyetle yanıtla.",
    "experiments": [
      {
        "title": "Aynı yerde buluşmak",
        "predict": "İki kişi de rastgele seçim yaparak bir karma denge kuruyor. Bu durumda ikisinin de kazancı birlikte konsere gitmekten daha mı yüksek?",
        "do": "Nash dengesi deneyinde “Cinsiyetler savaşı”nı seç. İki saf dengeyi bul. Karma dengedeki beklenen kazançlarla karşılaştır. Sonra “Geyik avı” oyunundaki dengeleri say.",
        "observe": "p = 0,6000 · q = 0,4000; destek sayımı 3 denge (2 saf, 1 karma), Wilson kartı '3: tek', iki yolun farkı 1,1 × 10⁻¹⁶. Karma dengede iki oyuncu da 1,200 kazanır; saf dengelerde her biri en az 2. Geyik avında p = 0,7500 ve karma kazanç 3,000, tavşan dengesiyle aynı.",
        "explain": "p, sütunu kayıtsız bırakacak biçimde seçilir: sütun Konser'den 2p, Maç'tan 3(1 − p) alır; eşitlik p = 0,6 verir. Karışım yanlış buluşmaları da beraberinde getirdiği için karma denge iki saf dengeden de kötüdür. Hangi dengenin seçileceği modelin dışında kalır.",
        "id": "deney-cinsiyetler-savasi-uc-denge-biri-ikisine-de-kotu"
      },
      {
        "title": "Penaltıda iki ayrı karışım",
        "predict": "Atıcı köşeleri eşit olasılıkla seçerse kaleci hangi yana yönelir? On bir kartla bulduğun karışımı kullanmak atıcıya ne kazandırır?",
        "do": "Karma stratejiler bölümünde “Penaltı”yı aç. Sömürücü rakibe karşı önce düzgün karışımı, sonra denge karışımını dene. Güvence düzeyini ve maç ortalamasını ayrı oku.",
        "observe": "İki köşeye eşit ağırlık verince güvence düzeyi 0,7500 oluyor. Denge karışımında 0,7909’a çıkıyor. Sınırlı bir deneme dizisinin ortalaması bu değerlerden biraz sapabilir.",
        "explain": "İlk stratejide sola atlamak kalecinin işine yarar. İkincisinde iki yöne karşı beklenen gol olasılığını eşitledin. Kaleci yön değiştirerek bu olasılığı daha fazla düşüremez.",
        "id": "deney-penalti-somurulemeyen-karisim"
      },
      {
        "title": "Tek hata kaç tur sürer?",
        "predict": "İki oyuncu da ötekinin son hamlesini kopyalıyor. Yanlışlıkla yapılan tek bir hamle bir sonraki turda unutulur mu?",
        "do": "Tutsak ikilemi turnuvasında önce kısasa kısasın kendi kopyasıyla kazancını oku. Gürültüyü 0,05 yap ve cömert kısasla karşılaştır. Son olarak “Kısa gölge”yi dene.",
        "observe": "Varsayılanda birinci Tetikçi (grim) · 2,546, kısas kendi kopyasıyla 3,000. Gürültüyle kısas 2,523 (kesin 2,516), cömert kısas 2,868, Pavlov 2,776; birinci Hep bozma · 2,346; Press–Dyson kalıntısı 1,1 ('ε > 0 bağı bozar'). Kısa gölgede Şu anki δ kartı Evet der: bozan 3,800, tetikçi 3,000; durum satırı δ = 0,30 < δ* = 0,500 yazar.",
        "explain": "Tek hata iki kısası dönüşümlü misillemeye sokar; cömert kısas g olasılıkla bağışlayarak, Pavlov iki taraf da bozduktan sonra işbirliğine dönerek zinciri kırar. Sıralama havuza, kazançlara ve gürültüye bağlıdır: sekiz strateji bir öğretim kümesidir, genel bir kazanan ilan etmez.",
        "id": "deney-yuzde-beslik-hata-kisasi-ne-kadar-yipratir"
      },
      {
        "title": "Mücadelenin bedeli",
        "predict": "Bir kaynağın değeri 4 iken dövüşmenin bedeli 6’dan 8’e çıkarsa hangi davranış yaygınlaşır? Bedel 2 olursa ne değişir?",
        "do": "Evrimsel oyunlarda “Şahin–güvercin”i aç. Değeri 4’te tut. Bedeli 6, 8 ve 2 yaparak şahin payını ve ortalama kazancı kaydet.",
        "observe": "C = 6'da 0,6667, C = 8'de 0,5000; ortalama kazanç 1,0000, λ 1,0000 (kuram 1,0000), sonlu nüfus 0,4982 ± 0,031. C = 2'de nüfus saf şahine gider, λ '—'. TKM'de özdeğerler 0,0000 ± 0,5774i, dönme süresi 11,3983 (doğrusal kuram 10,8828); merkeze yakın başlayınca 10,8878. Sönümlü'de özdeğerler −0,0833 ± 0,7217i olur: gerçel kısım negatiftir.",
        "explain": "Kayıtsızlık x(V − C)/2 + (1 − x)V = (1 − x)V/2'den x* = V/C. Bedel arttıkça şahin azalır ama ESS'de ortalama kazanç (V/2)(1 − V/C), herkesin güvercin olduğu V/2'den düşük kalır. TKM'de doğrusal kuram 2π/Im λ ancak merkez yakınında geçerlidir; Sönümlü'de döngü içe doğru kapanır.",
        "id": "deney-sahin-guvercin-bedel-artinca-baris-mi"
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
    "title": "İki kartla yön seçmek",
    "prompt": "Atıcının torbasında bir sol ve bir sağ kartı var. Her çekilişten sonra kartı geri koyuyor. İçeriği bilen kaleci hangi yöne atlarsa daha az gol bekler?",
    "steps": [
      "Kaleci sola atlarsa aynı sütundaki iki hücreyi oku. Sol şutta gol olasılığı %60, sağ şutta %90.",
      "İki kart aynı şansa sahip. Sola atlayan kalecinin gol yeme olasılığı (%60 + %90) ÷ 2 = %75.",
      "Kaleci sağa atlarsa öteki sütunu kullan. Bu kez (%95 + %70) ÷ 2 = %82,5 bulursun.",
      "İki olasılık arasındaki fark 7,5 yüzde puanı. Kaleci küçük olanı seçerek bu farktan yararlanır."
    ],
    "result": "Kaleci solu seçer. İki kart eşit olasılıkla çekilse de kalecinin iki yönü eşit değerde değil. Sol kartların payını azaltırsan iki ortalama birbirine yaklaşır mı?"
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
      "question": "Atıcının torbasında 4 sol ve 7 sağ kart var. Kart her defasında geri konuyor. Kaleci hangi bilgiyi kullanarak daha az gol yiyebilir?",
      "options": [
        "Solda daha az kart olduğunu bilmesi yeterli.",
        "İki yandan biri daha sık seçildiği için hep sağa atlamalı.",
        "Sadece bu dağılımı bilmesi bir köşeyi daha iyi yapmaz."
      ],
      "answer": 2,
      "explanation": "Kalecinin solu için 4 × 60 + 7 × 90, sağı için 4 × 95 + 7 × 70 bulursun. İki toplam da 870. İkisini de 11’e bölünce aynı gol olasılığını elde edersin."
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
      "at": 560,
      "question": "Hem atıcı hem kaleci solu seçti. Neden hâlâ gol olasılığı var? Sonunda kaç halka boş kalacak?",
      "description": "Üst satır ile sol sütun %60’ta kesişti. Bu tablodaki her dolu halka beş yüzde puanını gösteriyor. Daha dolacak halkalar var."
    },
    "Kaleci sağa": {
      "at": 560,
      "question": "Kaleci sağa atlarken neden hâlâ üst satırı okuyorsun? Son karede kaç boş halka kalacak?",
      "description": "Atıcı yönünü korudu. Sağ sütun üst satırla %95’te kesişiyor. Top hâlâ ilerliyor. Bu vuruşun sonucu henüz belli olmadı."
    }
  },
  "reading": {
    "question": "Kaleci köşeyi doğru bildi. Yine de gol olabilir mi?",
    "intro": "Penaltıyı atıcının arkasından izliyorsun. Top sola gidiyor. Bu şutu iki kez izle. İkinci seferde yalnız kalecinin yönünü değiştir.",
    "lens": "Sol şutun satırında kal. Kaleci yer değiştirince ışık hangi sütuna geçiyor? Her dolu halka beş yüzde puanını gösteriyor.",
    "practice": "Rakibin iki seçeneğini eşitle",
    "takeaway": "Doğru köşeye atlayan kaleci de gol yiyebilir. Bir hamlenin değerini rakibin verebileceği yanıtlarla ölçtün. Şimdi bir denge önerdiğinde iki oyuncuyu da sırayla sınayabilirsin. Diğeri seçimini korursa tek başına fikrini değiştiren biri kazancını artırabilir mi?"
  }
};
