window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kimyasal-kinetik"] = {
  "predict": "A’dan B’ye geçerken daha alçak olan tepe, B’den A’ya dönerken de daha az enerji gerektirir mi? Nereden ölçmeye başlayacaksın?",
  "transfer": {
    "prompt": "Bir ekip aynı sıcaklıkta iki kapta aynı tepkimeyi başlatıp 3 dakika sonra B paylarını %28 ve %42 ölçüyor. “İkinci kapta denge verimi daha yüksek” diyorlar. Bu iddiayı sınamak için hangi iki kaydı daha istersin?",
    "answer": "Önce iki kaptaki başlangıç bileşimiyle diğer koşulların aynı olduğunu doğrularım. Sonra her iki kaptan da yeterince uzun bir zaman dizisi isterim. İkinci kap aynı son düzeye daha erken yaklaşmış olabilir. Yalnız katalizör değişiyorsa denge payı aynıdır. Tek bir erken ölçüm hız farkının nedenini de göstermez."
  },
  "slug": "kimyasal-kinetik",
  "title": "Kimyasal Kinetik: Tepkimelerin Saati",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Enerji engelini iki yönde ölç. Sonra aynı tepkimeyi iki kapta başlatıp erken alınan bir örneğin denge hakkında ne söyleyebildiğini sınayabilirsin.",
  "moments": {
    "İleri": {
      "at": 500,
      "question": "Mavi tepenin düzeyi 100. Sağdaki cetvel neden 80 gösteriyor? Yeşil yol için hangi sayıları birbirinden çıkarırsın?",
      "description": "A’nın düzeyi 20 kJ/mol. Mavi işaret 100’e, yeşil işaret 60’a çıktı. Başlangıca göre yükselişleri 80 ve 40 kJ/mol."
    },
    "Geri": {
      "at": 500,
      "question": "Tepelerin yerleri değişmedi. Bu kez iki cetveldeki değerler neden 20’şer arttı?",
      "description": "B’nin düzeyi 0 kJ/mol. Sarı çizgi sıfırdan geçiyor. Mavi yolda 100, yeşil yolda 60 kJ/mol yükseldin."
    }
  },
  "hook": "İlk ölçümde daha çok ürün veren kap, dengede de önde mi kalır? Aynı sıcaklıktaki iki kapta yalnız A var. A, B’ye dönüşebiliyor ve B de A’ya dönebiliyor. Bir kaba katalizör ekledin. Önce iki yolun enerji çizimine, sonra iki kabın saatine bak.",
  "bigIdea": "Dördüncü dakikada aldığın örnek o ana kadar ne kadar B biriktiğini gösterir. Daha sonra B’nin bir kısmı tekrar A’ya dönüşür. İki yöndeki dönüşüm aynı hızla sürdüğünde B’nin payı artık değişmez. Bu noktaya <strong>ne kadar sürede</strong> yaklaşıldığını kimyasal kinetik inceler.",
  "story": [
    "Şekerli bir çözeltiden her dakika numune alırsan tepkimeyi gözlerken kabın içeriğini de değiştirirsin. Peki ya çözeltinin içinden geçen ışık, kalan şekeri haber verseydi? Bu yöntemle elde edilen bir çizginin iki farklı yerini okuyabilirsin. Son düzeyi dönüşümün ne kadar ilerlediğini, ilk bölümün eğimi ise nasıl başladığını anlatır.<br><br>1850'de Alman bilim insanı Ludwig Wilhelmy, asitli suda çözünmüş sakkarozun (sofra şekeri) glikoz ve fruktoza ayrışmasını izledi. Elinde bir <strong>polarimetre</strong> vardı: sakkaroz çözeltisi polarize ışığın düzlemini sağa çevirir, ürün karışımı sola. Çevrilme açısını okuyarak şekerin ne kadarının kaldığını, tepkimeyi hiç durdurmadan dakika dakika ölçebiliyordu. Bulduğu kural sadeydi: dönüşüm hızı, o anda kalan şeker miktarıyla orantılıydı. Wilhelmy bunu bir diferansiyel denklem olarak yazdı, çözdü ve verileriyle karşılaştırdı. Bu, bir tepkime hızının ilk nicel ölçümü sayılır; ama çağdaşları pek ilgilenmedi ve önemi ancak 1884'te Wilhelm Ostwald dikkat çekince anlaşıldı.",
    "1864'te Christiania'da (bugünkü Oslo) iki meslektaş, Peter Waage ve sonradan kayınbiraderi olacak Cato Guldberg, <strong>kütlelerin etkisi yasasını</strong> ortaya koydu: bir tepkimenin itici gücü, tepkimeye girenlerin 'etkin kütlelerinin', yani derişimlerinin çarpımıyla orantılıdır. Bugün hız yasası dediğimiz <em>hız = k[A][B]</em> biçiminin ve denge sabitinin kökü bu fikirdir. 1884'te Hollandalı Jacobus van 't Hoff, <em>Études de dynamique chimique</em> (Kimyasal Dinamik Üzerine Çalışmalar) adlı kitabında tepkime derecesini grafikle bulmanın yeni bir yolunu gösterdi ve hız sabitinin sıcaklıkla nasıl değişebileceğine dair bir bağıntı önerdi. 1901'de verilen ilk Nobel Kimya Ödülü, kimyasal dinamik ve ozmotik basınç yasaları için ona gitti.",
    "1889'da İsveçli Svante Arrhenius, Wilhelmy'nin şekerine geri döndü. Sıcaklık birkaç derece artınca tepkime, moleküllerin biraz hızlanmasıyla açıklanamayacak kadar çok hızlanıyordu. Arrhenius'un açıklaması: yalnızca fazladan enerji taşıyan küçük bir 'etkin' molekül azınlığı tepkimeye girer ve bu azınlığın oranı sıcaklıkla üstel biçimde büyür. Bugün onun adıyla anılan denklem buradan doğdu. İlginç bir ayrıntı: Arrhenius 1903'te Nobel aldığında ödül bu denklem için değil, tuzların, asitlerin ve bazların suda iyonlarına ayrıştığını söyleyen elektrolitik ayrışma kuramı içindi.",
    "Bir tepkime iki farklı hızla aynı dengeye ulaşabilir. Örneğin A ve B birbirine dönüşürken B miktarını zaman boyunca izlediğini düşün. Katalizör eklediğin denemede eğri daha erken yataylaşabilir. Son değerler aynıysa hız farkını gözden kaçırmamak için kaydın başına dön. Aynı miktarda B’nin oluşması için iki denemede ne kadar bekledin?"
  ],
  "core": [
    {
      "heading": "Tepeden başlangıcı çıkar",
      "body": "A’dan çıkınca 100’e ulaşmak için 80, B’den çıkınca 100 gerekiyor. Bu fark <strong>etkinleşme enerjisi</strong>. Katalizörün açtığı yolda iki yönde de engel 40 kJ/mol azalıyor. Uçların düzeyleri aynı kalıyor.",
      "more": "Engel değişince hız sabitleri ne olur?",
      "further": [
        "Animasyonda A’nın enerjisi 20, B’ninki 0 kJ/mol. Bir yol 100, diğeri 60 kJ/mol düzeyine çıkıyor. İleri yönde engelleri bulmak için tepelerden 20 çıkar. Geri yönde ise başlangıç sıfır olduğu için tepe düzeylerini doğrudan okuyabilirsin. İki yönde de katalizörün sağladığı fark 40 kJ/mol. Gerçekte bu yeni yol birden çok basamak içerebilir. Laboratuvarda daha küçük bir farkı, 15 kJ/mol’ü deniyoruz. Her iki yönde ön çarpanların değişmediği basit bir model kullanıyoruz."
      ],
      "formula": "k<sub>kat</sub>/k = e<sup>ΔEₐ/RT</sup>   ·   K = k<sub>ileri</sub>/k<sub>geri</sub> (katalizörle değişmez)",
      "formulaNote": "Modelde ΔEₐ engeldeki azalmadır. 25 °C’de RT ≈ 2,479 kJ/mol. Engel 15 kJ/mol azalırsa hız sabiti yaklaşık 424,5 katına çıkar. Aynı çarpan ileri ve geri hız sabitlerinin oranında sadeleşir.",
      "advancedFormula": true
    },
    {
      "heading": "Hız için iki okuma gerekir",
      "body": "Bir litredeki B miktarı iki saniyede 0,10 molden 0,16 mole çıkarsa iki saniyede 0,06 mol B birikir. Ortalama birikme hızı 0,06 ÷ 2 = 0,03 mol/(L·s). Tek bir ölçümle bu hızı bulamazsın.",
      "more": "Derişimden teğet eğimine ve hız yasasına",
      "further": [
        "<strong>Tepkime hızı</strong>, derişim–zaman eğrisinin eğimidir; birimi mol/(L·s). İki an arasındaki fark ortalama hızı, teğetin eğimi anlık hızı verir. aA + bB → cC gibi katsayılı tepkimelerde her maddenin değişimi kendi katsayısına bölünür; bu sayfa ise tek maddeli modelde kitapların bir kısmı gibi −d[A]/dt = k[A]ⁿ tanımını kullanır. <strong>Hız yasasındaki</strong> m ve n üslerine <strong>tepkime derecesi</strong> denir ve denklemden okunmaz, ölçülür: H₂ + Br₂ → 2HBr'nin başlangıç hızında [Br₂]'nin üssü 1 değil 1/2 çıkar, çünkü tepkime arka planda birkaç basamakta yürür. 02 sekmesinin yöntemi en doğrudan olanıdır: bir derişimi sabit tutup öbürünü değiştirir, başlangıç hızlarının oranının logaritmasını derişim oranının logaritmasına bölersin."
      ],
      "formula": "hız = k·[A]<sup>m</sup>[B]<sup>n</sup>   ·   m = ln(hız₂/hız₁) / ln([A]₂/[A]₁)",
      "formulaNote": "İkinci formül yalnız [B] sabitken geçerlidir. k'nın birimi toplam dereceye göre değişir: 0. derecede mol/(L·s), 1.'de s⁻¹, 2.'de L/(mol·s), 3.'de L²/(mol²·s).",
      "advancedFormula": true
    },
    {
      "heading": "Her seferinde neyin yarısı?",
      "body": "Denge payı %80 iken B’nin payı %40’a çıktıysa geriye 40 yüzde puan kalır. Bu farkı bir kez daha yarıya indirince B’nin payı %60 olur. İlk alıştırmada hep kalan farkı yarıya indireceksin.",
      "more": "Tersinir model ve üç integral hız yasası",
      "further": [
        "Hız yasası bir diferansiyel denklemdir; integral alınca derişimin zamana bağlı biçimi çıkar. Birinci derecede d[A]/[A] = −k dt, integral alınca ln[A] = ln[A]₀ − kt olur: madde her eşit sürede aynı <em>oranda</em> azalır. Bu yüzden her üç dereceden biri, uygun eksenlerde düz bir doğru verir ve eğimi k'dır. <strong>Yarılanma süresi</strong> t½ de dereceye göre farklı davranır: yalnız birinci derecede başlangıç derişiminden bağımsızdır, çünkü hız ve yarılanacak miktar aynı oranda büyür. Sıfırıncı derecede ikinci yarılanma birincinin yarısı, ikinci derecede iki katı sürer; bu, derecenin eğriye bakarak okunabilen parmak izidir.",
        "İki yönü de birinci dereceden A ⇌ B modelinde toplam derişim sabittir. Dengeye kalan fark e<sup>−(k<sub>ileri</sub> + k<sub>geri</sub>)t</sup> ile azalır. İki hız sabitini aynı sayıyla çarpınca oranları korunur, toplamları artar. Solda farkın yarılanma süresi 4 dakika, B payı da yüzde olarak 80(1 − 2<sup>−t/4</sup>). Bu örnekte t’yi dakika cinsinden yaz."
      ],
      "formula": "0.: [A] = [A]₀ − kt,   t½ = [A]₀/(2k)<br>1.: ln[A] = ln[A]₀ − kt,   t½ = ln 2/k<br>2.: 1/[A] = 1/[A]₀ + kt,   t½ = 1/(k[A]₀)",
      "formulaNote": "Sayfa aynı denklemi RK4 ile de çözer; kapalı biçimden sapma varsayılanda [A]₀'ın 2×10⁻¹⁵'i kadardır. Dereceyi R²'ye değil, her doğrusallaştırmanın ağırlıklı uyumunu [A] ölçeğine geri çevirip artıkları karşılaştırarak tanır: logaritma gürültüyü 1/[A], ters alma 1/[A]² oranında büyüttüğü için yüksek gürültüde en yüksek R² yanıltıcıdır.",
      "advancedFormula": true
    },
    {
      "heading": "Sıcaklığı değiştirince",
      "body": "Daha sıcak bir örnekte engeli aşabilecek enerjideki çarpışmaların payı genellikle artar. Aynı sıcaklık artışının iki tepkimeyi ne kadar hızlandıracağı, engellerin büyüklüğüne de bağlıdır.",
      "more": "Arrhenius doğrusundan enerji bul",
      "further": [
        "Moleküllerin enerjileri eşit değildir; sıcaklık yalnızca dağılımı belirler. Üç boyutlu ideal gazda bir molekülün öteleme enerjisi Maxwell–Boltzmann dağılımına uyar ve Eₐ'nın üstündeki pay F, x = Eₐ/RT için kapalı biçimde yazılabilir. Kitaplarda sık görülen e<sup>−x</sup> bu payın kendisi değil: iki serbestlik dereceli (iki boyutlu) bir dağılımda Eₐ'yı aşan payın tam değeridir; çarpışma kuramında da, merkezleri birleştiren doğru boyunca Eₐ'dan fazla bağıl enerji taşıyan <em>çarpışmaların</em> payı tam olarak e<sup>−x</sup> çıkar. 25 °C'de Eₐ = 50 kJ/mol için F = 9.028×10⁻⁹ iken e<sup>−x</sup> = 1.739×10⁻⁹: 5.19 kat küçük. Yine de sıcaklıkla değişimleri neredeyse aynıdır, çünkü ikisinde de baskın olan e<sup>−x</sup> çarpanıdır. Arrhenius'un k = A·e<sup>−Eₐ/RT</sup> biçimi bu yüzden işe yarar; A'nın sıcaklığa zayıf bağımlılığı da önündeki √x gibi çarpanlardan gelir.",
        "<strong>İki ölçüm arasındaki değeri kestirmek</strong> · Bir tepkime için kitap tablosunda 575 K’de k₁ = 1,22 × 10⁻⁶, 700 K’de k₂ = 1,16 × 10⁻³ L/(mol·s). Arrhenius bağıntısıyla etkinleşme enerjisini bul ve 645 K’deki değeri kestir. Tablodaki 8,59 × 10⁻⁵ L/(mol·s) değerine ne kadar yaklaştın?<br><br>İki sıcaklık için hız sabitlerini birbirine böl. Ön çarpanın sabit olduğu varsayımıyla ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂) olur. Soldaki değer yaklaşık 6,857.<br><br>Sıcaklıkların terslerini çıkar. 1/575 − 1/700 ≈ 0,00031056 K⁻¹. Buna göre Eₐ/R ≈ 22 080 K. R = 8,314 J/(mol·K) ile çarpıp 1000’e bölünce yaklaşık 184 kJ/mol çıkar.<br><br>Bu kez 700 yerine 645 K kullan. ln(k/k₁) ≈ 22 080 × (1/575 − 1/645) ≈ 4,17. Üstelini alıp k₁ ile çarpınca yaklaşık 7,9 × 10⁻⁵ L/(mol·s) bulursun.<br><br>Ölçümle tahmin arasındaki farkı ölçüme böl. Tahmin yaklaşık %8 düşük. Şimdi 03 bölümünde beş ölçümün hepsini kullanan doğruya bak."
      ],
      "formula": "k = A·e<sup>−Eₐ/RT</sup>   ⇔   ln k = ln A − (Eₐ/R)·(1/T)<br>F = erfc(√x) + 2√(x/π)·e<sup>−x</sup>,   x = Eₐ/RT",
      "formulaNote": "T kelvin cinsinden, R = 8.314 J/(mol·K). ln k'yı 1/T'ye karşı çizersen eğim −Eₐ/R olur. Formüldeki ön çarpan A ile tepkimedeki madde A aynı şey değildir.",
      "advancedFormula": true
    },
    {
      "heading": "Bir ürün nerede gecikir?",
      "body": "A önce ara ürün I’ya, ardından I da P’ye dönüşsün. Ara ürünün tüketimi oluşumundan yavaşsa I birikir. Son deneyde ikinci adımı yavaşlat ve ara ürün eğrisinin tepesini izle.",
      "more": "Ara ürünün en çok biriktiği an",
      "further": [
        "Çoğu tepkime tek adımda olmaz. A → I → P zincirinde <strong>ara ürün</strong> I önce birikir, sonra tükenir; tepe anı ve tepe değeri k₁ ile k₂'den tam olarak hesaplanır. Kimyacıların sık kullandığı <strong>kararlı durum yaklaşımı</strong>, d[I]/dt ≈ 0 kabul edip [I] ≈ k₁[A]/k₂ yazar. Bu, I oluşur oluşmaz tükeniyorsa (k₂ ≫ k₁) iyidir ve o zaman yavaş birinci basamak <strong>hız belirleyen basamak</strong> olur. Yaklaşımın [P]'deki hatası şaşırtıcı derecede sade bir şeydir: tam çözümde [P] = [A]₀ − [A] − [I], yaklaşımda [P] = [A]₀ − [A] olduğundan aradaki fark her an tam olarak [I]'dır; en büyük hata da [I]'nın tepe değerine eşittir. Sayfa bunu ölçer: k₂ = 10·k₁'de %7.74, k₂ = k₁/10'da %77.43."
      ],
      "formula": "[I] = [A]₀·k₁/(k₂ − k₁)·(e<sup>−k₁t</sup> − e<sup>−k₂t</sup>)<br>t<sub>tepe</sub> = ln(k₁/k₂)/(k₁ − k₂)",
      "formulaNote": "k₁ = k₂ özel durumunda [I] = [A]₀k₁t·e<sup>−k₁t</sup>; tepe t = 1/k₁ anında 1/e ≈ 0.3679 değerindedir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#iki-tepkime-saati'>İki kapta yaptığın ölçüme</a> dönüp aynı B payına ulaşma sürelerini karşılaştır. Şimdi her deneyde hangi büyüklüğü sabit tutacağını önce yaz.",
    "experiments": [
      {
        "title": "Derece, yarılanmayı nasıl değiştirir?",
        "predict": "A’nın başlangıç derişimini iki katına çıkarırsan hangi derecede yarısının tükenmesi aynı süreyi alır?",
        "do": "01’de ayarları sıfırla. Dereceyi sırayla 0, 1 ve 2 seç. Her seçimde tablonun 1 ve 2 mol/L satırlarını oku. Ardından Bütadien dimerleşmesi örneğini seç.",
        "observe": "Sıfırıncı derecede 5 saniye 10’a çıkıyor. Birincide iki süre de 6,931 saniye. İkincide 10 saniye 5’e iniyor. Bütadiende ilk yarılanma yaklaşık 86,81 dakika.",
        "explain": "Birinci derecede iki kat maddeyle başladığında ilk hız da iki katına çıkar. Her adımda kalan miktarın aynı kesrini tüketirsin. İkinci derecede ise ilk hız dört katına çıktığı için ilk yarılanma kısalır."
      },
      {
        "title": "Gizli yasayı başlangıç hızlarıyla bul",
        "predict": "Yalnız A’yı iki katına çıkardığında başlangıç hızı dört katına çıkarsa hız yasasında A’nın üssü kaçtır? B’nin üssü için hangi deneyi eklersin?",
        "do": "02’yi sıfırla. A ve B derişimlerini mol/L cinsinden sırasıyla 0,10 ve 0,10 ile başlat. İkinci deneyde yalnız A’yı, üçüncüde yalnız B’yi 0,20’ye çıkar. Her ölçümden sonra bir önceki hıza böl. Tahminlerini girip denetle.",
        "observe": "Ardışık hızlar yaklaşık 0,000926, 0,00373 ve 0,00736 mol/(L·s). İlk oran 4,03, ikinci oran 1,97. Üs tahminleri 2,01 ve 0,98.",
        "explain": "Yalnız A’yı değiştirince hız yaklaşık 2², yalnız B’yi değiştirince 2¹ katına çıktı. Hız yasası k[A]²[B]. Son deneyden k ≈ 0,920 L²/(mol²·s) bulursun. Ölçüm gürültüsü yüzünden üç deneyle yapılan uyum 0,906 verir."
      },
      {
        "title": "On derece kuralı ne zaman doğru?",
        "predict": "Sıcaklığı 10 °C artırmanın hız sabitine etkisi 0 °C’de mi, 200 °C’de mi daha büyük olur?",
        "do": "03’ü sıfırla. Eₐ = 50 kJ/mol iken T için 0, 25, 100 ve 200 °C’yi sırayla dene. Her adımda k(T + 10)/k(T) oranını oku. 25 °C’de molekül paylarının oranına da bak.",
        "observe": "Hız sabiti sırasıyla 2,176, 1,924, 1,523 ve 1,301 katına çıktı. 25 °C’de eşik üstündeki molekül payı ise 1,894 katına çıktı.",
        "explain": "Aynı 10 derecelik artış düşük sıcaklıkta 1/T’yi daha çok değiştirir. Arrhenius denkleminde bu fark üste girer. Eşiği aşan moleküllerin payı da sıcaklıkla artar ama tek başına hız sabitini vermez."
      },
      {
        "title": "Hız belirleyen basamak ve katalizör",
        "predict": "İkinci basamak yavaşlarsa I’nın tepe değeri ne olur? Ayrı bir deneyde katalizörü kaldırırsan son B/A oranı da değişir mi?",
        "do": "04’ü sıfırla. Önce I’nın tepesini oku, sonra k₂ = k₁/10 ayarını dene. Tersinir tepkime çiziminde engeldeki azalmayı 15 kJ/mol’den sıfıra çek. Eğrilerin hem başını hem sonunu karşılaştır.",
        "observe": "Ara ürünün tepe derişimi 0,0774’ten 0,7743 mol/L’ye çıktı. Katalizli örnekte iki süre 2,245 saniye ve 5,289 milisaniyeydi. Engel farkını kaldırınca eğriler çakıştı. Denge oranı yaklaşık 2,24 kaldı.",
        "explain": "Yavaş tüketilen I birikti. Tersinir deneyde iki hız sabiti de yaklaşık 424,5 katına çıkmıştı. Katalizör etkisini kaldırınca ikisi de aynı oranda küçüldüğünden oranları korunur."
      }
    ]
  },
  "wow": [
    {
      "title": "Elmas sonsuza kadar değil; sadece acelesi yok",
      "body": "Oda sıcaklığında ve normal basınçta karbonun kararlı biçimi grafittir; elmasın standart oluşum Gibbs enerjisi grafitinkinden yaklaşık 2.9 kJ/mol yüksektir. Yani termodinamik açıdan her elmas grafite dönüşmek 'ister'. Ama dönüşüm için kristaldeki güçlü bağların yeniden düzenlenmesi gerekir ve bu engel o kadar yüksektir ki dönüşüm insan ömrü ölçeğinde gözlenmez. Elmasın kalıcılığı termodinamiğin değil kinetiğin hediyesidir."
    },
    {
      "title": "78 milyon yıl yerine 18 milisaniye",
      "body": "Orotidin 5′-fosfat dekarboksilaz adlı enzim, DNA ve RNA yapı taşlarının üretimindeki bir adımı hızlandırır. Anna Radzicka ile Richard Wolfenden 1995'te enzimsiz tepkimeyi kapalı tüplerde yüksek sıcaklıklarda ölçtü ve sıcaklık bağımlılığından oda sıcaklığına geri hesapladı (bu sayfadaki ln k – 1/T mantığıyla): yarı ömür yaklaşık 78 milyon yıl. Enzimle aynı adımın yarı ömrü yaklaşık 18 milisaniye; hızlanma yaklaşık 10<sup>17</sup> kat. 04 sekmesindeki e<sup>ΔEₐ/RT</sup> bağıntısıyla bu, 25 °C'de tepeyi yaklaşık 97 kJ/mol alçaltmaya denktir; sayfanın kaydırıcısı en çok 30 kJ/mol'e, yani × 1.802×10⁵'e kadar gider."
    },
    {
      "title": "Termometre yerine cırcır böceği",
      "body": "1897'de fizikçi Amos Dolbear 'Termometre olarak cırcır böceği' başlıklı kısa bir makale yayımladı. Kuralı Fahrenheit cinsindendi: dakikadaki ötüş sayısı N ise sıcaklık T ≈ 50 + (N − 40)/4 °F. Dakikada 120 ötüş, 70 °F yani yaklaşık 21 °C demek. (Margarette W. Brooks benzer bir ilişkiyi 1881'de yayımlamış, ama yazısı fark edilmemişti.) Vücut sıcaklığı ortama uyan bir hayvanın kaslarını ve sinirlerini süren kimyasal tepkimeler sıcaklıkla hızlandığı için ötüş temposu da hızlanır; yaz gecesi pencereden gelen ses aslında bir kinetik ölçümüdür."
    }
  ],
  "reasoning": [
    {
      "title": "İki deneme, tek son değer",
      "example": "Aynı başlangıç koşullarındaki iki eğri de 2,24 düzeyine yaklaşıyor. Dengeye kalan farkın aynı oranda azalması ilkinde 2,245 s, ikincisinde 5,289 ms sürüyor.",
      "prompt": "Süreler arasındaki oran neye işaret ediyor? Yalnız son değerleri görseydin hangi bilgiyi kaçırırdın?",
      "model": "İlk süre 2245 ms. İki sürenin oranı 2245/5,289 ≈ 424,5. İkinci eğri aynı düzeye çok daha hızlı yaklaşıyor. Yalnız son değerlerden ne hız farkını ne de bu farka hangi mekanizmanın yol açtığını belirleyebilirsin."
    }
  ],
  "worked": {
    "title": "Dördüncü dakikada iki ayrı sonuç",
    "prompt": "Başlangıçta B yok. Dengede iki kapta da B’nin payı %80. Dengeye kalan fark solda 4, sağda 2 dakikada yarıya iniyor. Dördüncü dakikada ve sekizinci dakikada ne ölçersin?",
    "steps": [
      "Başta 80 − 0 = 80 yüzde puan eksik. İlk dört dakikada solda bir yarılanma geçer. Eksik 80 ÷ 2 = 40 puana iner. B’nin payı %40 olur.",
      "Sağda aynı sürede iki yarılanma geçer. 80 puan önce 40’a, sonra 20’ye iner. B’nin payı 80 − 20 = %60 olur.",
      "Sekizinci dakikada solda bir yarılanma daha geçer. Eksik 20 puandır. Soldaki kap %60’a şimdi ulaştı.",
      "Sağda iki yarılanma daha geçti. Eksik 20’den 10’a, sonra 5’e indi. B’nin payı 80 − 5 = %75. İki kap arasındaki fark 20 puandan 15 puana düştü."
    ],
    "result": "Sağ kap %60’a 4 dakikada, sol kap 8 dakikada ulaşıyor. Aynı paya ulaşmak için gereken süre yarıya indi. İki kap da %80’e yaklaşıyor."
  },
  "misconceptions": [
    {
      "myth": "Katalizör dengeyi ürünler yönüne kaydırır, daha çok ürün verir.",
      "truth": "Sıcaklık ve başlangıç koşulları korununca katalizör denge sabitini değiştirmez. İki yönde de dönüşümü hızlandırabilir. 04’teki modelde her iki hız sabiti 424,5 katına çıkar. Son B/A oranı yaklaşık 2,24 kalır."
    },
    {
      "myth": "Sıcaklık 10 °C artınca tepkime hızı her zaman iki katına çıkar.",
      "truth": "Oran e<sup>(Eₐ/R)(1/T − 1/(T+10))</sup>'dir; aktivasyon enerjisine ve sıcaklığa bağlıdır. Eₐ = 50 kJ/mol için sayfa 0 °C'de × 2.176, 25 °C'de × 1.924, 200 °C'de yalnız × 1.301 verir. Kural, oda sıcaklığında Eₐ'sı yaklaşık 53 kJ/mol olan tepkimeler için kaba bir hesaptır."
    },
    {
      "myth": "Sıcak ortamda moleküller daha sık çarpıştığı için tepkime hızlanır.",
      "truth": "Çarpışma sıklığı moleküllerin ortalama hızıyla, yani kabaca √T ile artar: 25'ten 35 °C'ye yalnızca yaklaşık %1.7. Oysa Eₐ = 50 kJ/mol ile k neredeyse iki katına çıkar. Asıl etki, Eₐ'yı aşacak enerjiye sahip moleküllerin payının büyümesidir; 03 sekmesinde bu pay 25 °C'den 35 °C'ye × 1.894 büyür. Arrhenius'u 1889'da 'etkin moleküller' fikrine götüren de tam bu uyumsuzluktu."
    },
    {
      "myth": "Bol enerji açığa çıkaran (kendiliğinden) bir tepkime hızlı da olur.",
      "truth": "Kendiliğindenlik nereye gidileceğini, kinetik ne kadar sürede gidileceğini söyler; ikisi ayrı sorulardır. Şekerin yanması ve elmasın grafite dönüşmesi termodinamik açıdan elverişlidir ama oda sıcaklığında fark edilmeyecek kadar yavaştır. Tepkimeyi bekleten şey aktivasyon enerjisi tepesidir."
    }
  ],
  "glossary": [
    {
      "term": "Tepkime hızı",
      "definition": "Bir maddenin derişiminin birim zamandaki değişimi, katsayısına bölünmüş hâli; birimi mol/(L·s)."
    },
    {
      "term": "Hız sabiti (k)",
      "definition": "Hız yasasındaki orantı katsayısı; derişime bağlı değildir ama sıcaklık ve katalizörle değişir, birimi toplam dereceye bağlıdır."
    },
    {
      "term": "Tepkime derecesi",
      "definition": "Hız yasasında bir maddenin derişimine ait üs; denklemden değil deneyden belirlenir."
    },
    {
      "term": "Yarılanma süresi (t½)",
      "definition": "Bir maddenin derişiminin yarıya inmesi için geçen süre; yalnız birinci derecede (ln 2/k) başlangıç derişiminden bağımsızdır."
    },
    {
      "term": "Aktivasyon enerjisi (Eₐ)",
      "definition": "Tepkimeye girenlerin ürüne dönüşmek için aşması gereken enerji engeli; birimi kJ/mol."
    },
    {
      "term": "Ön çarpan (A)",
      "definition": "Arrhenius denklemindeki, ln k – 1/T doğrusunun kesişiminden okunan çarpan; birimi k'nınkiyle aynıdır."
    },
    {
      "term": "Kararlı durum yaklaşımı",
      "definition": "Kısa ömürlü bir ara ürünün derişim değişim hızını sıfır sayıp derişimini öbür maddeler cinsinden yazma yöntemi."
    },
    {
      "term": "Katalizör",
      "definition": "Tepkimeye daha düşük aktivasyon enerjili bir yol açan ve sonunda net olarak tükenmeyen madde."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede hız yasası bir formüldür; <strong>Fizikokimya</strong> derslerinde bir <strong>diferansiyel denklem sistemidir</strong>. Birden çok basamaklı mekanizmalarda denklemler birbirine bağlanır; kapalı çözüm çoğu zaman yoktur, bu yüzden bu sayfanın kullandığı RK4 gibi sayısal yöntemler ve kararlı durum yaklaşımı, ön denge, hız belirleyen basamak gibi sadeleştirmeler kullanılır. Ölçülen hız yasasından görünmeyen mekanizmayı geriye doğru çıkarmak, kinetiğin asıl dedektiflik işidir. Enzimlerde aynı mantık Michaelis–Menten modeline, ilaçlarda farmakokinetiğe, <strong>Kimyasal Reaksiyon Mühendisliği</strong>'nde hız yasasının akış reaktörüne yerleştirilmesine dönüşür.",
      "Arrhenius denklemi bugün çoğunlukla deneysel bir bağıntı olarak görülür; 'A neden bu değerde, tepenin zirvesinde ne var?' sorusunu 1935'te Henry Eyring ve başkalarının geliştirdiği <strong>geçiş hâli kuramı</strong> yanıtlar. Orada zirvedeki kararsız yapı, <strong>İstatistiksel Termodinamik</strong> ve Maxwell–Boltzmann dağılımı devreye girer; ön çarpan bir etkinleşme entropisi taşır, bu sayfanın kataliz modelinde eşit alınan ön çarpanların gerçekte neden farklı olduğu da buradan anlaşılır. Atmosfer kimyası, yanma, yarı iletken üretimi ve pillerin ömür tahmini hep aynı soruyu sorar: bu dönüşüm ne kadar sürer?"
    ],
    "topics": [
      "İntegral hız yasaları",
      "Başlangıç hızları ve doğrusal regresyon",
      "Tepkime mekanizmaları",
      "Kararlı durum ve ön denge yaklaşımı",
      "Geçiş hâli kuramı",
      "Maxwell–Boltzmann dağılımı",
      "Enzim kinetiği",
      "Reaktör tasarımı"
    ]
  },
  "quiz": [
    {
      "question": "Bir çizimde A 30, B 10 ve tepe 70 kJ/mol düzeyinde. B’den A’ya doğru engel kaç kJ/mol?",
      "options": [
        "20",
        "40",
        "60",
        "70"
      ],
      "answer": 2,
      "explanation": "Başlangıç B olduğundan 70 − 10 = 60 kJ/mol. 40 kJ/mol ileri yöndeki engeldir."
    },
    {
      "question": "B’nin denge payı %90. Şu an %50 B var. Dengeye kalan fark yarıya inince ne ölçersin?",
      "options": [
        "%25",
        "%70",
        "%75",
        "%90"
      ],
      "answer": 1,
      "explanation": "Eksik 40 yüzde puan. Yarısı 20 puan olduğunda pay %90 − 20 puan = %70 olur."
    },
    {
      "question": "Bir katalizör iki yöndeki hız sabitlerini üç katına çıkarıyor. Aynı başlangıç ve sıcaklıkta hangi gözlemi beklersin?",
      "options": [
        "Aynı dengeye daha erken yaklaşılır",
        "Denge oranı üç katına çıkar",
        "Geri tepkime durur",
        "Son B payı üçte bire iner"
      ],
      "answer": 0,
      "explanation": "Denge oranını belirleyen bölümde üçler sadeleşir. Hız sabitlerinin toplamı büyüdüğü için aradaki fark daha çabuk kapanır."
    }
  ],
  "next": [
    {
      "href": "enzim-kinetigi.html",
      "title": "Enzim Kinetiği Laboratuvarı",
      "why": "Biyolojinin katalizörleri: substrat derişimi arttıkça hızın Vmax'a doyduğu Michaelis–Menten eğrisi ve inhibitör modunun Km ile Vmax'ı nasıl değiştirdiği."
    },
    {
      "href": "kimyasal-denge-ve-gibbs-enerjisi.html",
      "title": "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      "why": "Kinetik 'ne kadar hızlı' diye sorar; oradaki laboratuvar Q'yu K ile karşılaştırıp 'hangi yöne, nereye kadar' sorusunu yanıtlar ve K'yı Gibbs enerjisine bağlar: 04 sekmesindeki K = e<sup>−ΔH/RT</sup> sadeleştirmesinin eksiği ΔS'dir."
    },
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma: Rastlantıdan Doğan Yasa",
      "why": "Birinci derece yasa çekirdeklerde; bozunma zinciri modunda Mo-99 → Tc-99m → Tc-99, 04 sekmesindeki A → I → P ile aynı denklemleri izler."
    },
    {
      "href": "kimya-muhendisligi.html",
      "title": "Kimya Mühendisliği: Reaktör, Damıtma ve Isı Değiştirici",
      "why": "Reaktörler sekmesi bu sayfada ölçtüğün k·Cⁿ hız yasasını karıştırmalı tank ve borusal reaktörün tasarım denklemlerine yerleştirir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 12.4 Integrated Rate Laws",
      "url": "https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws",
      "note": "Sıfırıncı, birinci ve ikinci derece için integral yasalar ve yarılanma; 01 sekmesinin dört hazır tepkimesi (NH₃, siklobütan, H₂O₂, bütadien) bu bölümün örneklerinden."
    },
    {
      "title": "OpenStax · Chemistry 2e, 12.5 Collision Theory",
      "url": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
      "note": "Çarpışma kuramı, Arrhenius denklemi ve 03 sekmesindeki 2HI → H₂ + I₂ tablosu (555–781 K, Eₐ ≈ 180 kJ/mol)."
    },
    {
      "title": "PhET · Reaksiyonlar ve Oranlar",
      "url": "https://phet.colorado.edu/tr/simulations/reactions-and-rates",
      "note": "Molekülleri tek tek çarpıştırabildiğin, enerji tepesini görebildiğin bir simülasyon; bu sayfanın sayısal laboratuvarına parçacık resmini ekler."
    },
    {
      "title": "Vikipedi · Arrhenius eşitliği",
      "url": "https://tr.wikipedia.org/wiki/Arrhenius_e%C5%9Fitli%C4%9Fi",
      "note": "Denklemin iki biçimine (R ve Boltzmann sabitiyle) ve kökenine Türkçe kısa giriş."
    },
    {
      "title": "OpenStax · 17.7 Catalysis",
      "url": "https://openstax.org/books/chemistry-atoms-first/pages/17-7-catalysis",
      "note": "Katalizli ve katalizsiz yolların enerji profillerini karşılaştırmak için."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İlk ölçümde daha çok ürün veren kap, dengede de önde mi kalır?",
    "intro": "Aynı sıcaklıktaki iki kapta yalnız A var. A, B’ye dönüşebiliyor ve B de A’ya dönebiliyor. Bir kaba katalizör ekledin. Önce iki yolun enerji çizimine, sonra iki kabın saatine bak.",
    "lens": "Sarı çizgiyi başladığın uca yerleştir. Mavi ve yeşil tepelere kadar ne kadar çıkıyorsun? Yönü ters çevirip yeniden ölç. Yatay eksen zamanı göstermiyor.",
    "practice": "İlk ölçümü dengeyle karşılaştır",
    "takeaway": "Katalizörlü kapta daha erken ürün gördün. Ama katalizör iki yöndeki geçişi de kolaylaştırdı. Aynı sıcaklıkta denge değişmedi. Biri sana ürün yüzdesini gösterdiğinde ölçümün ne zaman yapıldığını sor."
  }
};
