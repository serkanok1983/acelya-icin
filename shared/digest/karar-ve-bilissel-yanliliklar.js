window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karar-ve-bilissel-yanliliklar"] = {
  "slug": "karar-ve-bilissel-yanliliklar",
  "predict": "Hangi çarkı seçerdin? Seçtiğin çarkın ortalaması da daha yüksek mi, yoksa senin için başka bir özellik mi önemli?",
  "transfer": {
    "prompt": "İki atölyeden biri “Her beş katılımcıdan dördü bitiriyor”, diğeri “Her beş katılımcıdan biri yarıda bırakıyor” diyor. Hangisini seçmeye daha yakınsın?",
    "answer": "Bitirmekle yarıda bırakmak tek olası iki sonuçsa oranlar eşittir. İlk ifade başarıya, ikincisi kayba dikkat çeker. Karar vermeden önce iki bilgiyi de aynı biçimde yazmayı dene."
  },
  "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir çark 3.000 puanı garanti ediyor, öteki 4.000 puan verebiliyor. Kazanma şansları dörtte bire inince fikrini hangi ayrıntı değiştirir?",
  "hook": "Tek bir çevirme hakkın var. Garanti 3.000 puanı mı alırsın, yoksa %80 olasılıkla 4.000 puan mı istersin? Şimdi ilk çarkın da boş dilimleri olduğunu düşün. Kararında ne kadar payı vardı o garantinin?",
  "bigIdea": "Bir çarkın beklenen puanını hesaplayabilirsin. Bu, tek oyunda ne alacağını ya da neyi tercih edeceğini söylemez. Kesin bir sonucun ortadan kalkması, olasılıkları aynı oranda düşürdüğümüzde bile seçimimizi etkileyebilir.",
  "story": [
    "Sınıfta iki kişi farklı çarkları seçiyor. Biri “Boş dönmek istemiyorum” diyor. Öteki yirmi eşit dilimi sayıyor. On altısında 4.000, dördünde sıfır var. Yirmi dilime eşit ağırlık verince ortalama 3.200 puan ediyor. Fakat tek bir çevirmede tam 3.200 puan almak mümkün mü? Çarkta böyle bir dilim yok.",
    "Şimdi bir torbaya dört taş koy. Yalnız biri mavi. Mavi taşı çekersen önceden seçtiğin çarkı çevireceksin, yoksa sıfır puan alacaksın. İki çark için de aynı kural geçerli. Eski %80 olasılık %20’ye, kesin kazanç %25’e indi. Çarkların ödülleri değişmedi. Bu ek aşamayı öğrenince ilk seçimini korur musun?",
    "Daniel Kahneman ve Amos Tversky 1979’da yayımladıkları çalışmada buna benzer iki seçim sundu. 95 katılımcının %80’i ilk soruda kesin 3.000’i seçti. İkinci soruda %65’i daha büyük ödüle, %20 olasılıkla 4.000’e yöneldi. Bunlar gruptaki iki ayrı oran. İki soruda birden kimin ne seçtiğini görmek için kişilerin yanıtlarını eşleştirmek gerekir. Yazarlar, katılımcıların yarıdan fazlasının bu iki soruda beklenen fayda modelinin öngördüğü sıralamayı tersine çevirdiğini de bildiriyor.",
    "Program tartışmasız kalmadı. 1990'larda Gerd Gigerenzer ve arkadaşları Simon'un çizgisini sürdürerek, sezgisel yolların çoğu zaman hata değil, belirli çevrelerde iyi işleyen <em>hızlı ve tutumlu</em> kurallar olduğunu savundu; bilgi doğal sıklıklarla verilince Bayesçi yanıtların arttığını gösterdiler (Gigerenzer ve Hoffrage, 1995). 2010'larda ise bütün alan yeni bir sınavdan geçti: 2015'te Açık Bilim İşbirliği, anlamlı sonuç bildiren 97 psikoloji çalışmasının yalnız %36'sını tekrarlayabildi ve tekrarlardaki etkiler ortalama yarıya indi. Bazı karar etkileri bu sınavdan sağlam çıktı, bazı ünlü bulgular çıkamadı."
  ],
  "core": [
    {
      "heading": "Beklenen değer, beklenen fayda",
      "body": "Bir kumarın <strong>beklenen değeri</strong>, sonuçların olasılıklarla ağırlıklı toplamıdır. St. Petersburg oyununda k. atışta ilk tura gelme olasılığı 2⁻ᵏ, ödeme 2ᵏ'dir; her terim 1 eder ve toplam sonsuza gider. Bernoulli parayı değil <strong>faydayı</strong> topladı: u(x) = ln x gibi içbükey bir fonksiyonla her ek liranın katkısı küçülür ve oyunun fiyatı sonlu olur. İçbükeylik riskten kaçınmanın ta kendisidir: %50 olasılıkla 1000 kazandıran bir kumarın <strong>kesinlik eşdeğeri</strong>, yani aynı faydayı veren kesin tutar, beklenen değer olan 500'ün altında kalır. Aradaki farka <strong>risk primi</strong> denir.",
      "formula": "EU = Σ p<sub>i</sub>·u(w + x<sub>i</sub>), u(x) = ln x",
      "formulaNote": "w başlangıç serveti. 1000 servetli, logaritmik faydalı biri için %50'lik 1000 kumarının kesinlik eşdeğeri √(1000·2000) − 1000 ≈ 414,21'dir."
    },
    {
      "heading": "Aynı taş çekilişini iki seçeneğe ekle",
      "body": "Beklenen fayda kuramındaki bağımsızlık varsayımına göre, iki seçeneğe de aynı olasılıkla aynı sonucu eklemek aralarındaki sıralamayı korur. Mavi taşı çekemezsen ikisinde de sıfır alıyorsun. Sıfırın faydasını başlangıç noktası seçince taş çekme aşaması her iki beklenen faydayı da dörtte bire indirir. İlkinde bir seçeneği kesin biçimde ötekine üstün tutup ikincide tam tersini yaparsan sabit bir fayda fonksiyonuyla kurulan bu model iki tercihi birlikte açıklayamaz. Kararsız kalıp iki kez farklı düğmelere basmak ise tek başına böyle bir tercihi göstermez.",
      "formula": "u(3000) &gt; 0,8·u(4000) ⇔ 0,25·u(3000) &gt; 0,2·u(4000)",
      "formulaNote": "İki taraftaki sayıları aynı pozitif çarpanla çarpmak büyüklük sırasını korur. Burada u(0) = 0, sıfır puanlık sonucu fayda ölçeğinin başlangıcı seçtiğimizi anlatır."
    },
    {
      "heading": "Yansıma ve çerçeveleme: başvuru noktası",
      "body": "Aynı problemleri kayıplarla sorunca tercih tersine döner: çoğunluk kesin 3000 kaybı yerine %80 olasılıkla 4000 kaybetmeyi seçer (%92). Bu <strong>yansıma etkisi</strong>dir: kazançta riskten kaçınan insan, kayıpta riski arar. Beklenti kuramına göre insanlar sonuçları toplam servet olarak değil, bir <strong>başvuru noktası</strong>na göre kazanç ya da kayıp olarak değerlendirir. Bu yüzden aynı sonucun anlatımı seçimi değiştirebilir. Asya hastalığı probleminde 600 kişilik bir salgında “200 kişi kurtulur” diyen gruptaki 152 öğrencinin %72'si kesin programı, “400 kişi ölür” diyen gruptaki 155 öğrencinin %78'i kumarı seçti (Tversky ve Kahneman, 1981). İki anlatım aynı durumu tarif eder; değişen yalnız <strong>çerçeve</strong>dir."
    },
    {
      "heading": "Beklenti kuramı: değer fonksiyonu ve olasılık ağırlığı",
      "body": "Birikimli beklenti kuramı (1992) üç bileşenle çalışır. <strong>Değer fonksiyonu</strong> v kazançta içbükey (xᵅ), kayıpta dışbükey ve daha diktir: λ katsayısı kayıpların aynı büyüklükteki kazançlardan kaç kat ağır bastığını söyler (<strong>kayıptan kaçınma</strong>). <strong>Olasılık ağırlığı</strong> w(p), küçük olasılıkları olduğundan büyük, orta ve büyük olasılıkları küçük tartar; kesinliğe geçişteki sıçrama buradan gelir. Tversky ve Kahneman'ın 1992'de bildirdiği ortanca tahminlerle (α = β = 0,88, λ = 2,25, γ = 0,61) w⁺(0,01) = 0,0553, w⁺(0,99) = 0,9116'dır: %1'lik bir şans yaklaşık %5,5 gibi tartılır. 1979 sürümü ağırlıkları tek tek olasılıklara uyguluyordu ve bu, daha iyi bir seçeneğin reddedilmesine (birinci derece baskınlığın çiğnenmesine) yol açabiliyordu; 1992 sürümü ağırlığı, sonuçları büyükten küçüğe sıralayıp <em>birikimli</em> olasılıklara uygulayarak bu sorunu giderdi.",
      "formula": "w(p) = p<sup>γ</sup> / (p<sup>γ</sup> + (1 − p)<sup>γ</sup>)<sup>1/γ</sup>, v(x) = x<sup>α</sup> ya da −λ(−x)<sup>β</sup>",
      "formulaNote": "Kazançlar için γ = 0,61, kayıplar için δ = 0,69. Bunlar yazarların kendi katılımcılarının kesinlik eşdeğerlerinden çıkardığı ortanca değerlerdir ve kişiden kişiye büyük farklılık gösterir. Model bir çoğunluk seçimini öngörür, oranları değil."
    },
    {
      "heading": "Yargıda sezgisel yollar ve sorunun biçimi",
      "body": "Seçimlerin yanında olasılık <em>yargıları</em> da sapar. Linda probleminde British Columbia Üniversitesi'ndeki 142 öğrencinin %85'i “banka veznedarı ve feminist” seçeneğini “banka veznedarı”ndan daha olası buldu; oysa P(V ve F) ≤ P(V) her zaman doğrudur (<strong>bağlaç yanılgısı</strong>). Mamografi probleminde testin isabeti, hastalığın seyrekliği hesaba katılmadan okunur (<strong>taban oranı yanılgısı</strong>): %1 yaygınlık, %80 isabet ve %9,6 yanlış alarmla pozitif sonucun hastalık anlamına gelme olasılığı yalnız 8/103 ≈ %7,8'dir. Tversky ve Kahneman bunları <strong>temsil edicilik</strong> ve <strong>çapalama</strong> gibi sezgisel yollara bağladı. Gigerenzer'in okulu ise aynı bilgi “1000 kadından 10'u” gibi doğal sıklıklarla verilince doğru yanıtların belirgin biçimde arttığını, yani yanılgının kısmen sorunun biçiminden doğduğunu savunur.",
      "formula": "P(H | +) = P(+ | H)·P(H) / [P(+ | H)·P(H) + P(+ | S)·P(S)]",
      "formulaNote": "0,8·0,01 / (0,8·0,01 + 0,096·0,99) ≈ 0,0776. Sıklıkla: 1000 kadından 10'u hasta (8'i pozitif), 990'ı sağlam (95'i pozitif); pozitif 103 kişiden 8'i hasta."
    }
  ],
  "lab": {
    "intro": "Önce <strong>Seçimlerin</strong> bölümündeki iki soruyu kendi gerekçenle yanıtla. Sonra grup oranlarını ve modelin karşılaştırmasını oku. Bu bölümdeki seçeneklerin sayfa yenilenince silinir. Animasyonda defterine kaydettiğin tahmin ve gözlemler ayrı tutulur. <strong>Beklenti kuramı</strong> bölümünde aynı seçimlere farklı ağırlıklar vererek hesabı yeniden yapabilirsin.",
    "experiments": [
      {
        "title": "Garanti ortadan kalkınca",
        "predict": "İki seçenekte de ödül ihtimali dörtte bire inerse aynı ödülü mü tercih edersin?",
        "do": "Seçimlerin bölümünde Kesinlik etkisi başlığındaki 3. ve 4. problemleri yanıtla. İlk seçimini hangi gerekçeyle yaptığını hatırla.",
        "observe": "İlk soruda 3.000’i garanti eden seçenek ikinci soruda yalnız dörtte bir olasılıkla ödül veriyor. Ekrandaki yüzdeler araştırmaya katılanların seçimlerini gösteriyor.",
        "explain": "Bir ödüle duyduğun yakınlıkla, kesin sonuca verdiğin önemi ayrı ayrı düşün. Tercihin yön değiştirdiyse iki soruda da önceliğin aynı mıydı?",
        "id": "deney-kesinlik-etkisini-kendinde-yakala"
      },
      {
        "title": "Aynı bilgi, iki biçim: mamografi",
        "predict": "Pozitif mamografisi olan kırk yaşındaki bir kadının gerçekten kanser olma olasılığı sence %70 civarında mı, %10'un altında mı?",
        "do": "02 · Yargıların sekmesinde mamografi problemini yanıtla. Sana yüzde biçimi düştüyse “Senin tahminin (%)” kutusuna bir yüzde yaz; doğal sıklık biçimi düştüyse “Kaç kadın gerçekten hasta?” ve “Kaç kadının sonucu pozitif?” kutularına iki sayı yaz ve “Yanıtla”ya bas. Sonra “Öteki biçimi dene” ile aynı problemi öbür biçimde çöz.",
        "observe": "Doğru yanıt 8 / 103 ≈ %7,77'dir (yüzde biçimiyle Bayes kuralı %7,76 verir; fark %9,6'nın yuvarlanmasından gelir). Sayfa ayrıca Eddy'nin (1982) bildirdiği hekim tahminlerini (%70–80) ve Gigerenzer ile Hoffrage'ın Bayesçi yanıt oranlarını aktarır: yüzde biçiminde %16, sıklık biçiminde %46.",
        "explain": "Sıklık biçiminde hesap kendiliğinden yapılır: 1000 kadından 10'u hasta, 8'i pozitif; 990 sağlamdan 95'i pozitif; pozitiflerin 8'i hasta. Yüzde biçimi aynı hesabı çarpma ve normalleştirme olarak gizler. Bu sonucun yorumu tartışmalıdır: bir okul yanılgının sorunun biçiminden doğduğunu, öbürü sıklığın yanılgıyı azalttığını ama yok etmediğini savunur."
      },
      {
        "title": "Sonsuz beklenen değer, yirmi liralık fiyat",
        "predict": "Beklenen değeri sonsuz olan St. Petersburg oyununa milyoner, logaritmik faydayla en çok ne öder? Bin liralık servetle ne öder? Ortalama kazanç oyun sayısı arttıkça düzgünce büyür mü?",
        "do": "03 · Beklenen fayda sekmesinde varsayılanlarla başla (10 000 oyun, kasa sınırsız, tohum 1, ρ = 1, servet 1 000 000). Sonra “Oyuncunun serveti w” menüsünde 1000 ve 2'yi dene; “Risk yansız: ρ = 0”a bas. Son olarak oyun sayısını 100 000 yap ve kasayı 1 000 000 ile sınırla.",
        "observe": "Fiyat kutusu 20,87; servet 1000'de 10,95, servet 2'de 3,35 (oyuncu borçlanarak oynar). ρ = 0'da fiyat ∞ olur. Ölçülen ortalama 10 000 oyunda 46,10 ± 19,71, 100 000 oyunda 20,86'dır; en büyük tek kazanç ikisinde de 131 072'dir. Kasa 1 000 000 iken beklenen değer 20,907'ye iner; ρ = 0'daki risk yansız oyuncunun fiyatı da sonsuzdan 20,91'e düşer.",
        "explain": "Ortalamayı birkaç seyrek ama dev ödeme sürükler; bu yüzden standart hata büyüktür ve ortalama ancak log₂ n kadar yavaş büyür. Bernoulli'nin çözümü fayda eğrisinin bükümüdür; kasa sınırı ise fayda olmadan da paradoksun bir bölümünü açıklar. Wikipedia'nın aktardığı değerler 20,88; 10,95; 3,35'tir. Aynı formülü bağımsız olarak çözmek 20,874 verir; ilk sayıdaki 0,01'lik fark bir yuvarlama farkıdır."
      },
      {
        "title": "Hangi bileşen hangi etkiyi üretir?",
        "predict": "Beklenti kuramından olasılık ağırlığını çıkarırsan kesinlik etkisi mi, çerçeveleme mi kaybolur? Model, on yayımlanmış çoğunluk seçiminden kaçını yeniden üretir?",
        "do": "04 · Beklenti kuramı sekmesinde sırayla “Tversky–Kahneman 1992”, “Ağırlıksız: γ = δ = 1”, “Yalnız ağırlık: α = β = λ = 1” ve “Beklenen değer: hepsi 1” düğmelerine bas; her seferinde ilk okuma kutusunu, tabloyu ve karma kumar eşiğini oku.",
        "observe": "TK92 ile 9 / 10: yalnız Problem 7 uymaz (model %45'lik 6000'i seçer, V farkı 18,0). Ağırlıksız 6 / 10: dört çiftin her birinde bir problem kaçar, ama Asya hastalığının iki anlatımı yine doğru çıkar. Yalnız ağırlık 8 / 10 (Problem 7 ve kazanç çerçevesi kaçar). Beklenen değer 3 / 10. Karma kumar eşiği sırayla 274,1; 251,3; 107,9 ve 100,0 olur.",
        "explain": "Ağırlık kapalıyken model, u = v olan bir beklenen fayda modelidir ve seyreltilmiş çiftlerin sırasını değiştiremez: kesinlik etkisi olasılık ağırlığından gelir. Çerçeveleme ise başvuru noktası ile değer fonksiyonunun kazançta içbükey, kayıpta dışbükey olmasından doğar. Karma kumar eşiğini çoğunlukla kayıptan kaçınma (λ) belirler; parametreleri serbestçe oynatarak her kalıbı üretebilen bir model, asıl sınavı yeni durumları öngörürken verir."
      }
    ]
  },
  "wow": [
    {
      "title": "Ortalama, dilimlerden hiçbirinde yazmıyor",
      "body": "Birinci çarkın ortalama puanı 3.200. Yalnız bir kez çevirirsen tam bu puanı alma olasılığın sıfır. Beklenen değer, tek bir turda en sık çıkmasını beklediğin sonuçtan farklı olabilir."
    },
    {
      "title": "Çarpımı yanlış sıradan okumak",
      "body": "1974'teki bir deneyde katılımcılar 1 × 2 × … × 8 çarpımını beş saniyede tahmin etti. Artan sırayı görenlerin ortanca tahmini 512, azalan sırayı görenlerinki 2250 idi; doğru yanıt 40 320'dir. İlk birkaç adımın sonucu bir çapa gibi işler ve iki grup da gerçeğin çok altında kalır. Sayfada sana iki sıradan biri rastgele gösterilir; ama tek bir kişinin tahmini çapalamayı kanıtlamaz, etki iki grubun farkıdır."
    },
    {
      "title": "Yüzlerce çalışma, sıfıra yakın bir etki",
      "body": "Ben tükenmesi, iradenin tükenen bir kaynak gibi çalıştığı fikri, 1998'deki deneylerden sonra çok sayıda çalışmaya yol açtı; 2010'daki bir meta-analiz 198 bağımsız sınamayı birleştirip orta büyüklükte bir etki (d ≈ 0,6) buldu. Önceden kaydedilmiş iki büyük tekrar ise etkiyi bulamadı: 2016'da yaklaşık iki düzine laboratuvar ve 2141 katılımcı, 2021'de 36 laboratuvar ve 3531 katılımcı (d = 0,06). Meta-analizler yayın yanlılığına açıktır: yalnız anlamlı sonuçlar yayımlanırsa birleşik etki şişebilir."
    }
  ],
  "worked": {
    "title": "Tercihin yönünü hangi ağırlık değiştiriyor?",
    "prompt": "Önce 3.000 puanın garantili olduğu, sonra iki olasılığın da dörtte bire indiği çarkları düşün. Birikimli beklenti kuramının α = 0,88 ve γ = 0,61 değerleriyle hesapladığın puanlar hangi seçeneği öne çıkarır?",
    "steps": [
      "Sıfır puanın faydasını sıfır al. Sabit faydayla 3.000’i ilk soruda üstün tutuyorsan u(3000) &gt; 0,8 × u(4000) olur. İki tarafı dörtte bire indirdiğinde 0,25 × u(3000) &gt; 0,2 × u(4000) elde edersin. Şimdi olasılıkları farklı ağırlıklarla değerlendiren ikinci modele geç.",
      "Değerleri bul: v(4000) = 4000<sup>0,88</sup> ≈ 1478,5 ve v(3000) = 3000<sup>0,88</sup> ≈ 1147,8. Kesin seçeneğin ağırlığı w(1) = 1'dir, yani V(B) = 1147,8.",
      "Ağırlıkları hesapla: w(p) = p<sup>0,61</sup> / (p<sup>0,61</sup> + (1 − p)<sup>0,61</sup>)<sup>1/0,61</sup> ile w(0,8) ≈ 0,607, w(0,2) ≈ 0,261, w(0,25) ≈ 0,291. Böylece V(A) ≈ 0,607 · 1478,5 ≈ 898,1; Problem 3'te B kazanır.",
      "Problem 4: V(C) ≈ 0,261 · 1478,5 ≈ 385,5 ve V(D) ≈ 0,291 · 1147,8 ≈ 333,7; bu kez C kazanır. Kaymanın nedeni ağırlıkların oranıdır: w(0,8)/w(1) ≈ 0,61 iken w(0,2)/w(0,25) ≈ 0,90. Kesinlikten %80'e inmek ağırlığın üçte birinden fazlasını götürür, %25'ten %20'ye inmek yalnız onda birini.",
      "Sayfada doğrula: 04 · Beklenti kuramı sekmesinde varsayılan değerlerle tablonun Problem 3 satırı 898,1 · 1147,8 ve “B · uyuyor”, Problem 4 satırı 385,5 · 333,7 ve “C · uyuyor” gösterir. “Ağırlıksız: γ = δ = 1” ile Problem 3 A'ya döner ve uymaz."
    ],
    "result": "Bu parametrelerle model ilkinde kesin 3.000’i, ikincide %20 olasılıkla 4.000’i öne çıkarıyor. Olasılıklar dörtte bire inse de karar ağırlıkları aynı oranda azalmıyor. Bu hesap tek bir kişinin hangi seçeneği işaretleyeceğini kesinleştirmez."
  },
  "misconceptions": [
    {
      "myth": "Bilişsel yanlılıklar dikkatsiz ya da cahil insanların hatalarıdır.",
      "truth": "Sapmalar sistemlidir: rastgele dağılmaz, büyük gruplarda aynı yöne iter ve kuralı bilen kişilerde de sürebilir; zekâ ya da dikkat eksikliğiyle açıklanamaz. Öte yandan bir yanıtın “hata” sayılması, seçilen normatif ölçüte ve sorunun nasıl anlaşıldığına bağlıdır; bu da tartışmanın bir parçasıdır."
    },
    {
      "myth": "Kesin olanı seçmek her zaman riskten kaçınmaktır, bu yüzden beklenen faydayla uyumludur.",
      "truth": "Kesin seçeneği tek başına tercih etmek beklenen faydayla bağdaşabilir. Aynı ödüllerle ikinci bir seçim eklediğinde modelin iki tercihi birden açıklayıp açıklayamadığını sınayabilirsin."
    },
    {
      "myth": "Beklenti kuramı her kalıbı açıklar; parametreleri uygun seçmek yeter.",
      "truth": "Serbestçe ayarlanan bir model çoğu kalıbı üretebilir, bu yüzden başarının ölçüsü önceden tahmin edilmiş parametrelerle öngörüdür. TK92 parametreleri başka deneylerden tahmin edildi ve sayfadaki on problemin dokuzunu yeniden üretir; Problem 7'de çoğunluğun tersini seçer. Pişmanlık kuramı gibi rakip modeller de vardır."
    },
    {
      "myth": "Tekrarlanamayan bir bulgu sahte ya da uydurmadır.",
      "truth": "Tekrarlanamamak, etkinin çok küçük olabileceğini ya da yalnız belirli koşullarda ortaya çıktığını gösterir; özgün çalışmanın hileli olduğunu kanıtlamaz. Tersine, tekrarlanan bir etkinin (ör. çerçeveleme) yorumu da tartışmalı kalabilir: akıl dışılık mı, yoksa anlatımdan makul bir çıkarım mı?"
    }
  ],
  "glossary": [
    {
      "term": "Beklenen fayda",
      "definition": "Sonuçların faydalarının olasılıklarla ağırlıklı toplamı; von Neumann–Morgenstern aksiyomlarına uyan tercihler bu değeri en büyük yapan seçimle temsil edilir."
    },
    {
      "term": "Bağımsızlık aksiyomu",
      "definition": "İki seçeneği aynı üçüncü seçenekle aynı oranda karıştırmanın aralarındaki tercihi değiştirmemesi gerektiğini söyleyen ilke."
    },
    {
      "term": "Kesinlik eşdeğeri",
      "definition": "Bir kumarla aynı faydayı veren kesin tutar; beklenen değerle arasındaki fark risk primidir."
    },
    {
      "term": "Kesinlik etkisi",
      "definition": "Kesin bir sonucun, aynı oranda azaltılmış iki olasılık arasındaki farka göre orantısız ağır basması."
    },
    {
      "term": "Kayıptan kaçınma",
      "definition": "Kayıpların aynı büyüklükteki kazançlardan daha ağır tartılması; beklenti kuramında λ katsayısıyla ölçülür."
    },
    {
      "term": "Çerçeveleme etkisi",
      "definition": "Aynı sonuçların kazanç ya da kayıp olarak anlatılmasına göre tercihin değişmesi."
    },
    {
      "term": "Taban oranı yanılgısı",
      "definition": "Bir kanıtı değerlendirirken olayın genel sıklığını (taban oranını) yok sayma ya da hafife alma eğilimi."
    },
    {
      "term": "Sınırlı akılcılık",
      "definition": "Karar vericinin bilgisinin, zamanının ve hesap gücünün sınırlı olduğunu kabul eden ve akılcılığı bu sınırlar içinde tanımlayan yaklaşım."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın konuları üniversitede birkaç bölüme dağılır. <strong>Mikroiktisat</strong> derslerinde beklenen fayda, risk kaçınması ve kesinlik eşdeğeri; ileri düzeyde Arrow–Pratt risk ölçüleri ve <strong>davranışsal iktisat</strong> dersleri vardır. <strong>Bilişsel psikoloji</strong> ve <strong>karar verme psikolojisi</strong> derslerinde sezgisel yollar, çerçeveleme ve yargı; <strong>Olasılık ve İstatistik</strong> derslerinde Bayes kuralı, taban oranı ve sınama gücü işlenir. Felsefede karar kuramı, akılcılığın ne olduğu sorusuyla birlikte okunur.",
      "Bir sonraki adım çoğu zaman yöntemdir. Bir bulgunun ne kadar güvenilir olduğunu anlamak için etki büyüklüğü, istatistiksel güç, önceden kayıt ve meta-analiz kavramları gerekir; tekrar krizi bu kavramları psikolojinin merkezine taşıdı. Modelleme tarafında rank-dependent fayda, pişmanlık kuramı ve çok parametreli modellerin veriyle karşılaştırılması (model seçimi, örneklem dışı öngörü) seni bekler."
    ],
    "topics": [
      "Beklenen fayda ve risk kaçınması",
      "Davranışsal iktisat",
      "Karar verme psikolojisi",
      "Bayes kuralı",
      "Sınırlı akılcılık",
      "Etki büyüklüğü ve güç",
      "Önceden kayıt ve meta-analiz"
    ]
  },
  "quiz": [
    {
      "question": "Problem 1'de kesin 2400'ü seçen biri, Problem 2'de hangisini seçerse beklenen fayda kuramıyla tutarlı kalır? (Problem 2: C = %33'le 2500, D = %34'le 2400)",
      "options": [
        "C, çünkü olasılıklar küçükken risk almak akılcıdır",
        "D, çünkü iki problem de 0,34·u(2400) ile 0,33·u(2500) karşılaştırmasına iner",
        "Hangisini seçerse seçsin tutarlıdır",
        "Fayda fonksiyonuna bağlı olarak C ya da D"
      ],
      "answer": 1,
      "explanation": "Problem 2, Problem 1'den iki seçeneğe ortak olan %66'lık 2400'ü çıkararak elde edilir. u(0) = 0 alınınca ikisi de aynı eşitsizliğe iner; bu yüzden fayda fonksiyonu ne olursa olsun kesin 2400'ü seçen D'yi seçmelidir. Çoğunluğun (%82 ve %83) seçtiği B ve C bağımsızlık aksiyomunu çiğner."
    },
    {
      "question": "Logaritmik faydalı bir oyuncunun servetini 1 000 000'dan 1000'e indirirsen St. Petersburg oyununa vereceği en yüksek fiyat ne olur?",
      "options": [
        "Değişmez, çünkü beklenen değer sonsuzdur",
        "Artar, çünkü yoksul kişi kazanmaya daha muhtaçtır",
        "Azalır (20,87'den 10,95'e), çünkü aynı tutar küçük servete göre daha büyük bir risktir",
        "Sıfıra iner"
      ],
      "answer": 2,
      "explanation": "ln eğrisinde aynı tutarın göreli ağırlığı küçük servette büyüktür: ödenen fiyatın riski daha çok acıtır. Sayfada servet menüsünden denenebilir: 20,87, 10,95 ve servet 2'de 3,35. Risk yansız (ρ = 0) bir oyuncu ise servetten bağımsız olarak sonsuz fiyat öder."
    },
    {
      "question": "Mamografi probleminde hastalığın yaygınlığı %1'den %10'a çıksaydı (isabet %80 ve yanlış alarm %9,6 aynı kalırken) pozitif sonucun hastalık anlamına gelme olasılığı yaklaşık ne olurdu?",
      "options": [
        "Yaklaşık %8, değişmez",
        "Yaklaşık %48",
        "Yaklaşık %80",
        "Tam %10"
      ],
      "answer": 1,
      "explanation": "1000 kadından 100'ü hasta (80'i pozitif), 900'ü sağlam (yaklaşık 86'sı pozitif): 80 / 166 ≈ %48. Testin kendisi değişmediği hâlde taban oranı on katına çıkınca sonucun anlamı altı kattan fazla değişir; isabeti taban oranından ayrı okumak bu yüzden yanıltır."
    }
  ],
  "next": [
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Mamografi probleminin hesabı burada açılır: tanı testinde taban oranı, koşullu olasılık ve önselden sonsala ardışık güncelleme."
    },
    {
      "href": "oyun-kurami.html",
      "title": "Oyun Kuramı: Nash Dengesi, Minimaks ve İşbirliğinin Evrimi",
      "why": "Tek kişilik kararlardan stratejik kararlara: senin en iyi seçimin rakibinin seçimine bağlı olunca akılcılık ne demektir?"
    },
    {
      "href": "algi-psikolojisi.html",
      "title": "Algı Psikolojisi: Yanılsamalar, Eşikler, Sinyal Saptama ve Tepki Süresi",
      "why": "Yine denek sensin: yanılsamalar, Weber oranı ve sinyal saptamada ölçüt; yargıdaki yanlılığın algıdaki karşılıkları."
    },
    {
      "href": "felsefi-dusunce-deneyleri.html",
      "title": "Felsefi Düşünce Deneyleri: Tramvay, Theseus, Çin Odası, Mary ve Peçe",
      "why": "Sezgiler kanıt mı? Tramvay, Çin odası ve cehalet peçesinde kendi yanıtlarını ver, yayımlanmış verilerle ve itirazlarla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Decision Theory",
      "url": "https://plato.stanford.edu/entries/decision-theory/",
      "note": "Von Neumann–Morgenstern (1944) temsil teoremi ve dört aksiyom, bağımsızlık ve Allais paradoksunun normatif tartışması (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Bounded Rationality",
      "url": "https://plato.stanford.edu/entries/bounded-rationality/",
      "note": "Simon'un sınırlı akılcılığı, sezgisel yollar ve yanlılıklar programı, hızlı ve tutumlu sezgisel yollar ve iki okulun karşılıklı eleştirileri (İngilizce)."
    },
    {
      "title": "Wikipedia · Prospect theory",
      "url": "https://en.wikipedia.org/wiki/Prospect_theory",
      "note": "1979 kuramı, birikimli beklenti kuramına (1992) geçiş ve birinci derece baskınlık sorunu (İngilizce)."
    },
    {
      "title": "Wikipedia · Replication crisis",
      "url": "https://en.wikipedia.org/wiki/Replication_crisis",
      "note": "2015 Tekrarlanabilirlik Projesi (97 çalışmanın %36'sı, etkiler ortalama yarıya iner) ve çok laboratuvarlı tekrar projeleri (İngilizce)."
    },
    {
      "title": "Daniel Kahneman ve Amos Tversky · Prospect Theory",
      "url": "https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Behavioral_Decision_Theory/Kahneman_Tversky_1979_Prospect_theory.pdf",
      "note": "1979 tarihli makalede 3. ve 4. problemleri ve bunları izleyen bağımsızlık tartışmasını incele."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "İlk olasılıklar": {
      "at": 685,
      "question": "Sağ sırada tek bir boş dilim olsaydı kesinlik korunur muydu?",
      "description": "Sağda yirmi dilimin yirmisi de dolu. Solda dört boş dilim var."
    },
    "Dörtte bir olasılık": {
      "at": 685,
      "question": "Hangi çarkta bir fazla ödüllü dilim var? Bu çarkta ödül ne kadar azalıyor?",
      "description": "Sağda beş dilim 3.000, solda dört dilim 4.000 puan veriyor. İki sırada da boş yerler var."
    }
  }
};
