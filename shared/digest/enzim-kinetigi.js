window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["enzim-kinetigi"] = {
  "slug": "enzim-kinetigi",
  "predict": "Aynı dört cebi daha sık parçayla buluşturduğunda boş ve dolu sürelerden hangisi değişecek? Aynı sürede kaç ürünün ayrılmasını bekliyorsun?",
  "transfer": {
    "prompt": "İki farklı çizgide de 12 birim sonunda dört ürün var. Bekleme sürelerinin eşit olduğunu söyleyebilir misin?",
    "answer": "Hayır. Bir çizgide 1 birim bekleme ve 2 birim doluluk, diğerinde 2 birim bekleme ve 1 birim doluluk olabilir. Çentikleri saymak yetmez, aralarını da incelemek gerekir."
  },
  "title": "Enzim Kinetiği: Yaşamın Hız Sınırı",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir enzimin bekleme süresini yarıya indirmek ürün sayısını ikiye katlar mı? Bir cebin zamanını bölüştür.",
  "hook": "Bir enzimin bekleme süresini yarıya indirmek ürün sayısını ikiye katlar mı? Dört ayrı çizgide birer cep var. Her cep bir süre boş kalıyor, sonra bir parçayı tutuyor ve ürün bırakıyor. Parçalar daha sık geldiğinde iki ürün arasındaki sürenin tamamı mı kısalır?",
  "bigIdea": "Kasada sıranın hiç bitmemesi, kasiyerin saniyede sınırsız müşteriye bakabileceği anlamına gelmez. Enzimlerde de boş bekleme kısalırken her bir dönüşümün aldığı süre önem kazanır. Doygunluğa yaklaştıkça yeni parçalar hızı daha az değiştirir.",
  "story": [
    "Bir tepkimenin sonunda ne kadar ürün oluştuğunu biliyorsun. Bu tek sayı, tepkimenin başta ne kadar hızlı ilerlediğini söyler mi? İki eğri aynı noktaya ulaşabilir. Biri ilk dakikalarda hızla yükselip sonra yavaşlar, öteki daha düzenli ilerler. Başlangıcı karşılaştırmak için eğrilerin ilk eğimine bakman gerekir.",
    "Maud Menten ve Leonor Michaelis, 1913’te yayımladıkları çalışmada başlangıç hızını tepkimeye giren madde miktarıyla ilişkilendirdiler. Eğrinin başında miktardaki küçük bir artış hızı belirgin biçimde artırıyordu. Daha ileride aynı artışın etkisi zayıflıyordu. Grafiğin bu iki ucunu tek bir denklemle anlatmak mümkündü.",
    "Animasyonda aynı ilişkiyi bir zaman çizgisi üzerinden okuyabilirsin. Bir ürün ayrıldıktan sonra boş geçen süreyi kısalt. İki çentik birbirine yaklaşır. Ama her çentikten önce hâlâ bir doluluk aralığı vardır. Bu çizim düzenli bir zaman örneği sunar. Gerçek moleküllerin bağlanma ve ayrılma anları değişkendir."
  ],
  "core": [
    {
      "heading": "Bir çevrimi ayır",
      "body": "Enzimin bağlandığı maddeye substrat denir. Basit modelde boş cep substratı tutar ve bir süre sonra ürünü bırakır. Gerçekte bazı bağlanmalar ürün oluşmadan da sona erebilir.",
      "formula": "d[ES]/dt = k₁[E][S] − (k₋₁ + k<sub>cat</sub>)[ES] &nbsp;;&nbsp; d[P]/dt = k<sub>cat</sub>[ES] &nbsp;;&nbsp; [E] = [E]₀ − [ES]",
      "formulaNote": "Mekanizma E + S ⇌ ES → E + P. İlk adım iki yönlüdür, ikinci adım sayfada tersinmezdir ve ürün geri bağlanmaz. Enzim tükenmez; toplam enzim [E]₀ sabittir. Tersinir bir tepkimede de enzim dengenin yerini değiştirmez, yalnızca dengeye ulaşma süresini kısaltır.",
      "more": "Bir cebin öyküsünü denklemde izle",
      "further": [
        "E serbest enzim, S bağlanabilen madde yani substrat, ES ikisinin oluşturduğu kompleks, P ise ürün. Enzim substratı bıraktığında her zaman ürün açığa çıkmaz. E ile S birbirinden değişmeden de ayrılabilir. Bu yüzden kompleksin miktarındaki değişimi hesaplarken hem geri ayrılan hem ürüne dönüşen kompleksleri çıkarmak gerekir. Ürün eğrisini yalnız ikinci yol yükseltir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Tavana yaklaş",
      "body": "Birçok cep boşsa substratın artması yeni bağlanmalara daha çok fırsat verir. Neredeyse bütün cepler doluyken aynı artışın etkisi küçülür. Hızın yaklaştığı üst sınıra bak.",
      "formula": "v = V<sub>max</sub>[S]/(K<sub>M</sub> + [S]) &nbsp;;&nbsp; V<sub>max</sub> = k<sub>cat</sub>[E]₀ &nbsp;;&nbsp; K<sub>M</sub> = (k₋₁ + k<sub>cat</sub>)/k₁",
      "formulaNote": "[S] ≪ K<sub>M</sub> iken v ≈ (k<sub>cat</sub>/K<sub>M</sub>)[E]₀[S], yani hız birinci derecedir ve verimi k<sub>cat</sub>/K<sub>M</sub> belirler; [S] ≫ K<sub>M</sub> iken v ≈ V<sub>max</sub>. Sayfanın klasik durumu: k₁ = 1 µM⁻¹s⁻¹, k₋₁ = 90 s⁻¹, k<sub>cat</sub> = 10 s⁻¹ ⇒ K<sub>M</sub> = 100 µM.",
      "more": "Doygunluğu eğrinin iki ucundan oku",
      "further": [
        "Serbest substrat derişimi Kₘ değerinin çok altındaysa paydadaki toplama yaklaşık Kₘ diyebilirsin. Bu bölgede substrat iki katına çıktığında hız da yaklaşık iki katına çıkar. Derişim Kₘ değerini çok aştığında pay ve paydadaki derişimler birbirini neredeyse götürür. Hız artık Vₘₐₓ değerine yaklaşır. İki uç arasındaki işaret noktasında [S] = Kₘ yazıp hızın neden tam yarı değerde olduğunu göster.",
        "Aynı modelin iki noktasında, substrat derişimi 2 birimken hız 3, derişim 6 birimken hız 4,5 olarak ölçülüyor. Michaelis–Menten eğrisinin hız sınırını ve yarı hıza karşılık gelen derişimi bul. Derişim 10 birime çıkarsa eğri hangi değeri verir?",
        "Bilinmeyen hız sınırına V, yarı hız derişimine K de. İki ölçümü aynı formüle yerleştir. 3 = 2V/(K + 2) ve 4,5 = 6V/(K + 6).",
        "İlk eşitlikten V = 1,5K + 3, ikinci eşitlikten V = 0,75K + 4,5 çıkar. Aynı eğrinin hız sınırını aradığın için sağ tarafları eşitle.",
        "0,75K = 1,5 olduğundan K = 2. Geri koyunca V = 6. İlk noktadaki hızın gerçekten 6’nın yarısı olduğunu kontrol et.",
        "Derişim 10 olunca 6 × 10/(2 + 10) = 5 olur. Derişim 2’den 10’a beş katına çıktığı hâlde hız 3’ten 5’e çıktı.",
        "Hız sınırı 6, yarı hız derişimi 2 birim. İki nokta kusursuz modelde eğriyi belirler. Gürültülü veride bu iki ölçüme ne kadar güvenebileceğini görmek için başka noktalara ihtiyaç duyarsın."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Anlık sayım ve akış",
      "body": "Bir anda dolu cep sayısı sabit görünebilir. Yine de bazı cepler boşalırken başkaları doluyor olabilir. Ürün çentiklerini sayarak bu hareketi tek bir fotoğrafın veremediği biçimde görürsün.",
      "formula": "ε = [E]₀/([S]₀ + K<sub>M</sub>) ≪ 1 &nbsp;;&nbsp; τ ≈ 1/(k₁([S]₀ + K<sub>M</sub>))",
      "formulaNote": "τ ön kararlı evrenin zaman ölçeğidir: klasik durumda 5.000 ms, oysa ürünün yarısı 119.4 s'de oluşur. Zaman ölçekleri bu kadar ayrık olduğu için [ES] hızla bir platoya oturur. Ürün eğrisinin tam biçimi V<sub>max</sub>t = ([S]₀ − [S]) + K<sub>M</sub> ln([S]₀/[S]) ile verilir.",
      "more": "Cep doluluğu sabitken ürün artabilir",
      "further": [
        "Bir anda kaç cebin dolu olduğunu say. Biraz sonra aynı sayıyı bulman, o arada ürün ayrılmadığı anlamına gelmez. Ayrılanların yerini yaklaşık aynı hızda yenileri almış olabilir. Buna yarı kararlı durum yaklaşımı denir. Kısa başlangıç evresinden sonra kompleks miktarı yavaş değişir. Serbest substratla başlangıçtaki toplam miktarı birbirine yakın sayabilmek için de bağlanan payın küçük olması gerekir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yarı hızı işaretle",
      "body": "Bir eğriyi karşılaştırırken önce kendi üst sınırını belirle. Sonra bu değerin yarısına hangi yatay konumda ulaştığını bul. Tepe yüksekliğiyle yarı yüksekliğe ulaşılan yer ayrı bilgilerdir.",
      "formula": "K<sub>M,gör</sub> = K<sub>M</sub>(1 + [I]/K<sub>i</sub>)/(1 + [I]/K<sub>i</sub>') &nbsp;;&nbsp; V<sub>max,gör</sub> = V<sub>max</sub>/(1 + [I]/K<sub>i</sub>') &nbsp;;&nbsp; yarışmalıda IC50 = K<sub>i</sub>(1 + [S]/K<sub>M</sub>)",
      "formulaNote": "K<sub>i</sub> E·I kompleksinin, K<sub>i</sub>' ES·I kompleksinin ayrışma sabitidir. Yarışmalı: K<sub>i</sub>' = ∞; yalnız ES'ye bağlanan: K<sub>i</sub> = ∞; saf karma: K<sub>i</sub>' = K<sub>i</sub>; karma: K<sub>i</sub>' = αK<sub>i</sub>. Genel IC50 = (K<sub>M</sub> + [S])/(K<sub>M</sub>/K<sub>i</sub> + [S]/K<sub>i</sub>'); saf karmada bu tam K<sub>i</sub>'dir ve [S]'ye hiç bağlı değildir.",
      "more": "Eğrinin yarı yüksekliği hangi yöne kaydı?",
      "further": [
        "<strong>Yarışmalı inhibitör</strong> yalnız serbest enzime (E) bağlanır ve aktif bölge için substratla yarışır: substrat çoksa yarışı o kazanır, V<sub>max</sub> değişmez, görünür K<sub>M</sub> büyür. Yalnız ES kompleksine bağlanan inhibitör (sayfada \"Yarışmasız (uncompetitive)\") K<sub>M</sub>'yi de V<sub>max</sub>'ı da aynı oranda küçültür. E'ye ve ES'ye aynı K<sub>i</sub> ile bağlanan inhibitör (sayfada \"Saf karma (noncompetitive)\") yalnız V<sub>max</sub>'ı düşürür; ikisine farklı sabitlerle bağlanan <strong>karma</strong> (<em>mixed</em>) inhibitör ikisini birden değiştirir. Türkçe kaynaklarda \"yarışmasız\" adı kimi zaman uncompetitive, kimi zaman noncompetitive tür için kullanılır; İngilizce terime ya da mekanizmaya bakmak en güvenlisidir. İlaç araştırmasında sık ölçülen <strong>IC50</strong>, hızı yarıya indiren [I]'dır ve deneydeki [S]'ye bağlıdır. Cheng–Prusoff bağıntısı IC50'den K<sub>i</sub>'yi geri hesaplar, ama tam olarak yalnız yarışmalı inhibitör için. Tıptan bir örnek: metanol zehirlenmesinde verilen fomepizol ya da etanol, alkol dehidrogenazda metanolle yarışır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Eğrinin ne söylediğini sınırla",
      "body": "Bir hız eğrisinin tepe yapması tek başına bunun nedenini söylemez. Etkin kalan enzim payı ile etkin ceplerin dönüşüm süresi farklı etkiler yaratabilir. Model bunları ayrı gösterir.",
      "formula": "v(T) ∝ e<sup>−Eₐ/RT</sup>·f<sub>N</sub>(T) ⇒ f<sub>N</sub>(T<sub>opt</sub>) = 1 − Eₐ/ΔH<sub>a</sub> &nbsp;;&nbsp; f<sub>EH</sub> = 1/(1 + 10<sup>pK<sub>a1</sub> − pH</sup> + 10<sup>pH − pK<sub>a2</sub></sup>)",
      "formulaNote": "Türetme: d ln f<sub>N</sub>/dT = −(1 − f<sub>N</sub>)ΔH<sub>a</sub>/RT² (van 't Hoff), d(−Eₐ/RT)/dT = Eₐ/RT². Toplam sıfır ⇒ 1 − f<sub>N</sub> = Eₐ/ΔH<sub>a</sub>. Yalnız ΔH<sub>a</sub> &gt; Eₐ ise iç optimum vardır. pH tepesinin yüksekliği 1/(1 + 2·10<sup>−ΔpK<sub>a</sub>/2</sup>).",
      "more": "Sıcaklık ve pH eğrilerinin tepeleri",
      "further": [
        "Sıcaklık iki şey yapar. Kimyasal adım Arrhenius bağıntısıyla hızlanır; ama protein de açılmaya (denatüre olmaya) başlar ve açık enzim çalışmaz. Sayfanın öğretim modelinde açılma iki durumlu ve tersinirdir; hız, Arrhenius çarpanı ile katlanmış kesir f<sub>N</sub>'nin çarpımıdır. ln v'nin türevini sıfıra eşitleyince şaşırtıcı derecede sade bir sonuç çıkar: optimumda enzimin Eₐ/ΔH<sub>a</sub> kadarı açıktır. pH modeli ise iki iyonlaşabilen gruba dayanır: enzim yalnız birinin protonlu, ötekinin protonsuz olduğu EH biçiminde etkindir. Etkin kesir iki pK<sub>a</sub>'nın ortasında tepe yapar. pK<sub>a</sub>'lar birbirinden uzaksa yarı yükseklik noktaları neredeyse pK<sub>a</sub>'lara denk gelir; yakınsa tepe alçalır ve yarı yükseklikten pK<sub>a</sub> okumak yanıltır. Gerçek enzimler bu modellerden karmaşıktır; sayfa yalnız optimum aralıklarını (Taq, pepsin) kaynaktan alır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce eğrinin yataylaşmaya başladığı bölgeyi bul. Sonra farklı eğrilerin üst sınırlarını ve yarı yüksekliğe ulaştıkları yerleri karşılaştır. Buradaki sayılar modelin ürettiği örneklerdir.",
    "experiments": [
      {
        "title": "Yaklaşım ve çözüm",
        "predict": "Basit yaklaşımın verdiği ilk hız her durumda sayısal çözümle örtüşür mü?",
        "do": "Michaelis–Menten bölümünde ilk duruma ait v₀ ve ε değerlerini oku. Hazır durumlardan enzimin bol olduğu örneği seç. Aynı iki değeri formülün öngörüsüyle karşılaştır.",
        "observe": "Aynı eksende iki tahminin farkını oku. Başlangıç örneğinde 0,4998 ile 0,5000 birbirine yakın. İkinci örnekte modelin sayısal çözümü 365,8, yaklaşık formül ise 500,0 µM/s veriyor.",
        "explain": "Bağlı substratı serbest sayarsan yeni bağlanmalar için kullanılabilecek miktarı fazla hesaplarsın. ε büyüdüğünde iki eğrinin başta ne kadar ayrıldığına bak.",
        "id": "deney-yaklasim-ne-zaman-coker"
      },
      {
        "title": "Grafiğin ağırlığı",
        "predict": "Eksenleri ters değerlere dönüştürünce aynı noktalar eşit ölçüde mi etkili kalır?",
        "do": "02 · Parametre kestirimi sekmesini açılış ayarında incele (gerçek K<sub>M</sub> 100 µM, Sabit gürültü, oran %3,0): dört yöntem kartını ve tabloyu oku. Sonra Gürültü türü menüsünü \"Orantılı: σ = oran × v\" yap.",
        "observe": "Aynı kurgu için farklı kestirimleri karşılaştır. Gösterilen deneyde LM 89,50 µM, Lineweaver–Burk 69,91 µM, Eadie–Hofstee 76,79 µM, Hanes–Woolf 93,18 µM verir. Tabloda K<sub>M</sub> %90 aralığı LB'de 0,636 – 2,028, LM'de 0,820 – 1,190: durum satırı LB aralığını LM'ninkinin 3,76 katı bulur; LB 2 tekrarda geçersizdir. Orantılı gürültüde LB 0,902 – 1,104, LM 0,894 – 1,101: oran 0,97 katına iner.",
        "explain": "1/v'nin hatası yaklaşık σ/v²'dir. Sabit σ'da en küçük hız en büyük çubuğu alır ve LB doğrusunu neredeyse tek başına çeker. σ = oran × v ise 1/v'nin hatası oran × (1/v) olur: ters alma göreli hatayı korur, LB'nin özel cezası kalkar. Bu gürültüde eşit ağırlıklı LM de doğru ağırlıkta değildir; en küçük medyan hatayı (%3,2) Eadie–Hofstee verir, bu tasarıma özgü bir sonuçtur.",
        "id": "deney-cift-ters-grafigin-bedeli-gurultuye-bagli"
      },
      {
        "title": "İki işareti izle",
        "predict": "Yarı hızın yeri değiştiğinde üst sınır da mutlaka değişir mi?",
        "do": "03 · İnhibisyon sekmesini açılış ayarında incele ([I] 50 µM, K<sub>i</sub> 50 µM, IC50 deneyinde [S] 100 µM). İnhibisyon türünü sırayla Yarışmalı (competitive), Yarışmasız (uncompetitive) ve Saf karma (noncompetitive) yap; kesişim, görünür K<sub>M</sub>, IC50 ve Cheng–Prusoff kartlarını yaz.",
        "observe": "İki büyüklüğün sırasını her eğri için ayrı kaydet. Görünür K<sub>M</sub> 200,16 / 50,092 / 100,12 µM; görünür V<sub>max</sub> 1,0002 / 0,50009 / 0,50009 µM/s. Kesişim (−3,80×10⁻⁷ ; 1,00), \"paralel\" ve (−0,00998 ; 0). IC50 100,01 / 100,03 / 50,000 µM. Cheng–Prusoff yarışmalıda K<sub>i</sub> = 50,00 µM'yi geri verir; saf karmada 25,00 µM bulur (fark −%50,00).",
        "explain": "Yarışmalıda doğrular dikey eksende (1/V<sub>max</sub>) buluşur; yalnız ES'ye bağlanan inhibitör eğimi değiştirmez, doğrular paralel kalır; saf karmada yatay eksende −1/K<sub>M</sub>'de kesişirler. Yarışmasızda Cheng–Prusoff'un tutması rastlantıdır: [S] = K<sub>M</sub> seçildiği için. Yarışmalı türde K<sub>i</sub> 200 µM, [S] 1000 µM yapınca IC50 formülü 2200 µM olur.",
        "id": "deney-deseni-oku-uc-inhibitor-uc-iz"
      },
      {
        "title": "Tepeyi yorumla",
        "predict": "Model eğrisinin zirvesinde bütün cepler etkin midir?",
        "do": "04 · Sıcaklık ve pH sekmesini açılış ayarında incele (Eₐ 50, ΔH<sub>a</sub> 400 kJ/mol, T<sub>m</sub> 55 °C); sonra Taq benzeri düğmesine bas. pH tarafında önce açılış ayarını (4,5 ve 8,5), sonra Yakın pK<sub>a</sub>'lar düğmesini dene.",
        "observe": "Toplam hızla etkin kalan payı karşılaştır. Optimum 50,70 °C, f<sub>N</sub> 0,8750 (%12,5 açık); Q₁₀ × 1,967. Taq benzeri: 76,97 °C, kaynaktaki 75–80 °C aralığında. pH: optimum 6,500, tepe 0,9804, asit tarafı yarı yükseklik 4,483. Yakın pK<sub>a</sub>'lar (6,0 ve 6,4): optimum 6,200, tepe 0,4421, yarı yükseklik 5,468, yani pK<sub>a1</sub>'den 0,532 dışarıda; durum satırı \"yanıltır\" der.",
        "explain": "Optimumda Arrhenius kazancı, açılmanın kaybına eşittir: 1 − f<sub>N</sub> = Eₐ/ΔH<sub>a</sub> = 50/400 = 0,125. T<sub>m</sub>'yi kaydırmak bu oranı değiştirmez, yalnız tepeyi taşır. pH'ta ΔpK<sub>a</sub> = 0,4 iken EH biçimi hiçbir pH'ta baskın olamaz; tepe alçalır ve genişler, yarı yükseklik pK<sub>a</sub>'dan uzaklaşır.",
        "id": "deney-tepe-neden-var-tepede-ne-kadari-acik"
      }
    ]
  },
  "wow": [
    {
      "title": "Tam dolu bir sıranın görünmeyen hareketi",
      "body": "Bir çizgideki çentikleri silip yalnız doluluk rengini bıraksaydın iki kısa çevrimi tek uzun çevrim sanabilirdin. Zaman çizelgesiyle ürün sayacını birlikte okuduğunda bu iki açıklamayı ayırabilirsin."
    },
    {
      "title": "Her nefeste çalışan şampiyon",
      "body": "Dokularda oluşan karbondioksitin yaklaşık yüzde 70'i kanda bikarbonat iyonu olarak taşınır: dokuda CO₂ suyla birleşip bikarbonata dönüşür, akciğerde bikarbonat yeniden CO₂'ye döner. Enzimsiz bu dönüşüm saniyeler sürer; oysa bir alyuvar akciğer kılcalından bir saniyeden kısa sürede geçer. Alyuvarlardaki <strong>karbonik anhidraz</strong> iki yönü de hızlandırarak bu sorunu çözer: en hızlı biçimi (CA II) saniyede yaklaşık bir milyon molekül dönüştürür. Her soluk verişin alyuvarlarındaki bu enzimin hızına dayanır."
    },
    {
      "title": "Mükemmel enzimin sınırı trafiktir",
      "body": "Bazı enzimler o kadar iyidir ki hızlarını kimya değil trafik belirler. Fumaraz ve triozfosfat izomeraz gibi enzimlerde k<sub>cat</sub>/K<sub>M</sub> 10⁸ M⁻¹s⁻¹ mertebesine çıkar; bu, substrat moleküllerinin suda yayılarak aktif bölgeye çarpabileceği en yüksek hıza yakındır. Sayfanın Fumaraz hazır durumu kaynaktaki K<sub>M</sub> = 5 µM ve k<sub>cat</sub> = 800 s⁻¹ ile 1.60×10⁸ M⁻¹s⁻¹ gösterir; aynı hesap pepsinde 1670 M⁻¹s⁻¹ verir, yaklaşık yüz bin kat aşağıda. Biyokimyacılar fumaraz gibi enzimlere <em>kinetik açıdan mükemmel</em> der: substrat daha hızlı gelemez."
    }
  ],
  "worked": {
    "title": "On iki birimlik pencere",
    "prompt": "Bir cep her üründen önce 1,5 birim bekliyor, sonra 1,5 birim dolu kalıyor. Bekleme 0,5 birime inerse 12 birimde ürün sayısı nasıl değişir?",
    "steps": [
      "İlk durumda çevrim 1,5 + 1,5 = 3 birim. On iki birimde dört ürün tamamlanır.",
      "İkinci durumda çevrim 0,5 + 1,5 = 2 birim. Aynı sürede altı ürün tamamlanır.",
      "Bekleme üçte bire indi. Fakat ürün sayısı 6 ÷ 4 = 1,5 katına çıktı."
    ],
    "result": "Her döngünün 1,5 birimi hâlâ dolu geçiyor. Beklemeyi tamamen kaldırsan bile bu sürede sekiz ürünle sınırlısın."
  },
  "misconceptions": [
    {
      "myth": "K<sub>M</sub> enzim ile substratın bağlanma (ayrışma) sabitidir.",
      "truth": "K<sub>M</sub> = (k₋₁ + k<sub>cat</sub>)/k₁, ayrışma sabiti ise K<sub>d</sub> = k₋₁/k₁. İkisi yalnız k<sub>cat</sub> ≪ k₋₁ iken yakın olur. Sayfanın Briggs–Haldane hazır durumunda K<sub>d</sub> 1.000 µM, K<sub>M</sub> 100.0 µM'dir; oran 100.0. Orada K<sub>M</sub> bağlanmanın değil, kararlı durumun sabitidir."
    },
    {
      "myth": "Ceplerin hepsi dolu görünüyorsa artık ürün oluşmaz.",
      "truth": "Tek kare doluluğu gösterir. Birim zamanda kaç ürünün ayrıldığını görmek için iki an arasında kalan çentikleri saymalısın."
    },
    {
      "myth": "Lineweaver–Burk grafiği her zaman yanlış sonuç verir; doğrusallaştırmak hep kötüdür.",
      "truth": "Bozulmanın büyüklüğü gürültünün yapısına bağlıdır. Sabit hatalı ölçümde LB'nin K<sub>M</sub> aralığı LM'ninkinin 3.76 katıdır; hata ölçülen değerle orantılıysa ters alma göreli hatayı korur ve oran 0.97'ye iner. Hangi gürültüyle ölçtüğünü bilmek, yöntem seçmekten önce gelir. LB yine de inhibitör türünü göz ile ayırmak için değerli bir resimdir."
    },
    {
      "myth": "IC50 inhibitörün K<sub>i</sub>'sidir; iki laboratuvarın IC50'leri doğrudan karşılaştırılabilir.",
      "truth": "IC50 deney koşuluna bağlıdır. Yarışmalı inhibitörde IC50 = K<sub>i</sub>(1 + [S]/K<sub>M</sub>): sayfada K<sub>i</sub> 200 µM ve [S] 1000 µM iken IC50 formülü 2200 µM'dir. Cheng–Prusoff düzeltmesi yalnız yarışmalı inhibitör için tamdır; saf karma inhibitöre uygulanınca K<sub>i</sub>/(1 + [S]/K<sub>M</sub>) verir, sayfanın [S] = K<sub>M</sub> deneyinde K<sub>i</sub>'nin yarısı."
    }
  ],
  "glossary": [
    {
      "term": "Enzim",
      "definition": "Canlılarda tepkimeleri hızlandıran ve tepkimeden değişmeden çıkan biyolojik katalizör; çoğu proteindir, bazıları RNA'dır (ribozim)."
    },
    {
      "term": "Aktif bölge",
      "definition": "Enzim yüzeyinde substratın bağlandığı ve tepkimenin gerçekleştiği küçük cep."
    },
    {
      "term": "Michaelis sabiti (K<sub>M</sub>)",
      "definition": "Başlangıç hızının V<sub>max</sub>'ın tam yarısı olduğu substrat derişimi; mekanizmada (k₋₁ + k<sub>cat</sub>)/k₁."
    },
    {
      "term": "Maksimum hız (V<sub>max</sub>)",
      "definition": "Bütün enzim molekülleri substratla dolu olduğunda yaklaşılan en yüksek başlangıç hızı; k<sub>cat</sub>[E]₀'a eşittir."
    },
    {
      "term": "Devir sayısı (k<sub>cat</sub>)",
      "definition": "Doygunlukta tek bir enzim molekülünün saniyede ürüne çevirdiği substrat sayısı; birimi s⁻¹."
    },
    {
      "term": "Yarı kararlı durum yaklaşımı (QSSA)",
      "definition": "Kısa bir ön evreden sonra [ES]'nin değişim hızını sıfır sayan yaklaşım; enzim substrattan çok azken (ε ≪ 1) geçerlidir."
    },
    {
      "term": "Yarışmalı inhibitör",
      "definition": "Yalnız serbest enzime bağlanıp aktif bölge için substratla yarışan molekül; görünür K<sub>M</sub>'yi artırır, V<sub>max</sub>'ı değiştirmez."
    },
    {
      "term": "IC50",
      "definition": "Belirli bir deney koşulunda enzim hızını yarıya indiren inhibitör derişimi; K<sub>i</sub>'den farklı olarak [S]'ye bağlı olabilir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede enzim bir kilit-anahtar resmidir; üniversitede bir <strong>diferansiyel denklem sistemi</strong>. Biyokimya derslerinde Michaelis–Menten denklemi kararlı durum yaklaşımıyla türetilir; Fizikokimya ve Kimyasal Kinetik dersleri aynı tekniği zincir tepkimelerine uygular. Diferansiyel Denklemler dersinde bu yaklaşım, küçük bir ε parametresiyle hızlı ve yavaş zaman ölçeklerinin ayrıldığı <em>tekil pertürbasyon</em> problemlerinin klasik örneğidir; Sayısal Analiz'de ise k₋₁ büyüdükçe adımı küçülmeye zorlayan <em>katı</em> sistemlerin. Laboratuvarın ikinci sekmesi İstatistik derslerindeki bir dersi gösterir: en küçük kareler, hatanın dağılımı doğru ağırlıklandırıldığında anlamlıdır. Ardından iki substratlı enzimler, allosterik enzimlerin S biçimli eğrileri (Hill denklemi) ve geçiş durumu kuramı gelir.",
      "Bu matematik laboratuvarın dışında da her yerdedir. Birçok ilaç bir enzimi inhibe ederek çalışır; ilaç geliştirmede bir molekülün gücü K<sub>i</sub> ya da IC<sub>50</sub> ile ölçülür ve ikisini karıştırmamak için Cheng–Prusoff türü düzeltmeler kullanılır. Farmakolojide aynı doygunluk eğrisi vücudun maddeleri nasıl temizlediğini açıklar: karaciğerde alkolü yıkan enzim, sarhoşluk yaratan kan derişimlerinde zaten doymuştur; bu yüzden vücut alkolü kabaca sabit bir hızla temizler ve içilen miktar arttıkça temizlenme süresi kabaca orantılı uzar. Biyoteknolojide de, PCR'da kullanılan ısıya dayanıklı polimerazlardan glukoz ölçen şeker çubuklarına kadar, K<sub>M</sub>, k<sub>cat</sub> ve sıcaklık optimumu enzim seçiminin temel ölçütleridir."
    ],
    "topics": [
      "Kararlı durum ve tekil pertürbasyon",
      "Katı diferansiyel denklemler",
      "Doğrusal olmayan regresyon ve ağırlıklandırma",
      "İlaç tasarımı: K<sub>i</sub>, IC50, Cheng–Prusoff",
      "Allosteri ve Hill denklemi",
      "Protein katlanması termodinamiği",
      "Geçiş durumu kuramı"
    ]
  },
  "quiz": [
    {
      "question": "Bekleme 1, doluluk 2 birim. On iki birimde kaç çevrim tamamlanır?",
      "options": [
        "4 çevrim",
        "6 çevrim",
        "8 çevrim",
        "12 çevrim"
      ],
      "answer": 0,
      "explanation": "Toplam süreyi tek çevrimin üç birimine böl."
    },
    {
      "question": "Bir cep hiç beklemiyor ve her dönüşüm 2 birim sürüyor. Altı birimde en fazla kaç ürün verir?",
      "options": [
        "2 ürün",
        "3 ürün",
        "6 ürün",
        "12 ürün"
      ],
      "answer": 1,
      "explanation": "Bir cep aynı anda tek parçayla meşgul olur."
    },
    {
      "question": "Bir satırda tamamlanan ürünleri hangi işaret verir?",
      "options": [
        "Ürün çentikleri",
        "Çizginin rengi",
        "Yalnız ilk boşluk",
        "Satırın konumu"
      ],
      "answer": 0,
      "explanation": "Dolu görünen son çevrim henüz bitmemiş olabilir."
    }
  ],
  "next": [
    {
      "href": "kimyasal-kinetik.html",
      "title": "Kimyasal Kinetik Laboratuvarı",
      "why": "Hız yasaları ve tepkime derecesi, başlangıç hızları yöntemi, Arrhenius sekmesi ve ara ürünlü mekanizmalarda kararlı durum yaklaşımının hatası: buradaki enzim modelinin genel kimya temeli."
    },
    {
      "href": "asit-baz-titrasyonu.html",
      "title": "Asit-Baz Titrasyonu Laboratuvarı",
      "why": "pH modelindeki pK<sub>a</sub>'ları titrasyon eğrisinde gör: zayıf asidin tampon bölgesi, yarı eşdeğerlikte pH = pK<sub>a</sub> ve çok protonlu asitlerin üst üste binen basamakları."
    },
    {
      "href": "fotosentez-solunum.html",
      "title": "Fotosentez ve Solunum Laboratuvarı: Enerji, Işık, Proton",
      "why": "Enzimleri iş başında izle: solunum zinciri komplekslerinin pompaladığı protonların ATP sentazdan ya da ayırıcıdan geri akışını say."
    },
    {
      "href": "homeostaz-ve-geri-besleme.html",
      "title": "Homeostaz ve Geri Besleme: Döngü, Glukoz–İnsülin, Isı ve İki Durumluluk",
      "why": "Tepkime hızlarından düzenlemeye: tepkimeler bir döngüye bağlanınca negatif geri besleme dengeyi korur, pozitif geri besleme iki durumlu bir anahtar kurar."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Biology 2e, 6.5 Enzymes",
      "url": "https://openstax.org/books/biology-2e/pages/6-5-enzymes",
      "note": "Aktif bölge, uyarılmış uyum, yarışmalı (competitive) ve noncompetitive inhibisyon (sayfada saf karma; allosterik bağlanma olarak anlatılır), sıcaklık ve pH etkisi (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Michaelis–Menten kinetics",
      "url": "https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics",
      "note": "Henri'nin öncülüğü, Briggs–Haldane türetmesi, pepsin ve fumaraz için K<sub>M</sub>, k<sub>cat</sub> tablosu ve doğrusallaştırma yöntemlerinin eleştirisi."
    },
    {
      "title": "Vikipedi · Enzim kinetiği",
      "url": "https://tr.wikipedia.org/wiki/Enzim_kineti%C4%9Fi",
      "note": "Michaelis–Menten modeli, Lineweaver–Burk, Eadie–Hofstee ve Hanes–Woolf grafikleri, inhibisyon türleri; uncompetitive türe sayfadaki gibi \"yarışmasız\" der (Türkçe)."
    },
    {
      "title": "Wikipedia · Maud Menten",
      "url": "https://en.wikipedia.org/wiki/Maud_Menten",
      "note": "Menten'in eğitimi, Berlin yılları, Pittsburgh'daki kariyeri ve histokimyaya katkıları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Az": {
      "at": 500,
      "question": "İlk üç sırada ikişer ürün var. Dördüncü sıranın ikinci ürününü henüz bırakmadığını hangi işaretten anlıyorsun?",
      "description": "6,5 birimde üst üç sırada ikişer, son sırada bir ürün oluştu. Toplam 7 çentik var."
    },
    "Bol": {
      "at": 500,
      "question": "Çentikler birbirine yaklaştı. Bunun nedenini kalın turkuaz parçaların ve ince çizgilerin uzunluğunu karşılaştırarak nasıl açıklarsın?",
      "description": "6,5 birimde üst üç sırada üçer, son sırada iki ürün var. Toplam 11 ürün sayılıyor. Kalın bölümler hâlâ 1,5 birim."
    }
  },
  "reading": {
    "question": "Bir enzimin bekleme süresini yarıya indirmek ürün sayısını ikiye katlar mı?",
    "intro": "Dört ayrı çizgide birer cep var. Her cep bir süre boş kalıyor, sonra bir parçayı tutuyor ve ürün bırakıyor. Parçalar daha sık geldiğinde iki ürün arasındaki sürenin tamamı mı kısalır?",
    "lens": "Bir satır seç. Beyaz çentikler arasındaki ince ve kalın parçaları ayrı ölç. İkinci koşulda hangisi aynı uzunlukta kalıyor?",
    "practice": "Bir cebin zamanını bölüştür",
    "takeaway": "Ürünün ortaya çıkması hem bekleme hem de bağlı kalma süresi gerektirir. Bekleme ortadan kalksa bile bir cep aynı anda iki ürünü tamamlayamaz. Hız sınırını bu zaman paylaşımından okuyabilirsin."
  }
};
