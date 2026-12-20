window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kimyasal-denge-ve-gibbs-enerjisi"] = {
  "predict": "İleri geçenlerin hepsi biçim değiştirdiğinde, geri geçenler henüz çizgiye ulaşmamışsa kaç B sayarsın? Son sayımın da aynı çıkmasını bekler misin?",
  "transfer": {
    "prompt": "Başka bir ideal A ⇌ B tepkimesinde 6 mmol A ile 3 mmol B dengede. Sıcaklığı sabit tutup 3 mmol A daha ekliyorsun. Karışımı yeniden kapattığında net yönü ve son B miktarını nasıl bulursun?",
    "answer": "İlk dengeden K = 3/6 = 0,5. Eklemeden hemen sonra Q = 3/9 ≈ 0,33. Q küçük kaldığı için B oluşur. Toplam 12 mmolü iki pay A ve bir pay B olarak bölerim. Sonunda 8 mmol A ve 4 mmol B var. Eklenen 3 mmol A’nın net 1 mmolü B’ye dönüştü."
  },
  "slug": "kimyasal-denge-ve-gibbs-enerjisi",
  "title": "Kimyasal Denge: Q, K ve Gibbs Enerjisi",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Beyaz halkalı taneciklerin geçişlerini say. Sonra başlangıç karışımını değiştirip dengeye hangi yönden yaklaşıldığını Gibbs enerjisinin işaretiyle karşılaştır.",
  "hook": "Dört A ve sekiz B saydın. Bir süre sonra sayılar aynı. Arada hiç tepkime olmadı mı? Kapalı bir kapta A, B’ye dönüşebiliyor. B de A’ya dönebiliyor. Birkaç taneciği işaretle. Aynı tanecikleri ikinci sayımda nerede bulmayı beklersin?",
  "bigIdea": "Halkaların yer değiştirmesi, iki sayımın arasında dönüşüm olduğunu gösterir. <strong>Dinamik dengede</strong> ileri ve geri tepkimeler ortalamada aynı hızda sürer. Karışımdaki A ve B miktarlarının eşit olması gerekmez. İki fotoğraf tek başına dengeyi kanıtlamaz.",
  "story": [
    "Bir karışımı gözle izlediğinde renk değişimi bir noktada durabilir. Bir kimyacı için bu gözlem iki yeni soru açar. Karışımın içinde dönüşüm sürüyor mu? Aynı sıcaklıkta farklı bir bileşimle başlarsak yine aynı orana mı yaklaşırız? Kimyasal denge fikri, tam da başlangıç miktarlarını hesaba katma gereğinden doğdu.<br><br>Napolyon'un Mısır seferine katılan kimyager Claude Louis Berthollet, Mısır'daki Natron Vadisi'nin tuz göllerinin kıyılarında sodyum karbonat birikintileri buldu. Laboratuvarda sodyum karbonat ile kalsiyum klorür kireçtaşı ve sofra tuzu verir; göl kıyısında ise bol tuzlu su ile kireçtaşı, bu tepkimeyi tersine yürütüp sodyum karbonat üretiyordu. 1803'te yayımladığı <em>Essai de statique chimique</em>'te vardığı sonuç, bugün sıradan görünen ama o gün cesur olan bir fikirdi: tepkimenin son hâli, birbirine zıt iki sürecin dengesidir. Hangi yöne gidileceğini yalnız maddelerin \"çekimi\" değil, ne kadar bulundukları da belirliyordu.",
    "Bu fikri nicel hâle getirenler, Christiania'da (bugünkü Oslo) birlikte çalışan Cato Guldberg ve Peter Waage oldu. 1864'te Danca yayımladıkları üç makale ve 1867'deki Fransızca metinleri neredeyse hiç fark edilmedi. Jacobus van 't Hoff 1877'de onların çalışmasından habersiz benzer sonuçlara ulaştı. Guldberg ve Waage 1879'da daha ayrıntılı bir Almanca açıklama yayımladı, van 't Hoff da sonradan önceliklerini kabul etti. Bugün <strong>kütle etkisi yasası</strong> dediğimiz şey budur: dengede ürün ve giren derişimlerinin uygun üslerle kurulan oranı, sıcaklık sabitken sabittir.",
    "Aynı yıllarda Yale'de Josiah Willard Gibbs, 1875–1878 arasında iki bölüm hâlinde yayımlanan <em>On the Equilibrium of Heterogeneous Substances</em> ile dengenin termodinamik temelini kurdu: sabit sıcaklık ve basınçta sistem, bugün onun adını taşıyan enerjinin en küçük olduğu yerde durur. Makaleyi 1892'de Wilhelm Ostwald Almancaya, 1899'da Henry Le Chatelier Fransızcaya çevirdi. Van 't Hoff 1884'te <em>Études de dynamique chimique</em>'te sıcaklığın dengeyi hangi yöne kaydırdığını açıkladı; Le Chatelier aynı yıl bu düşünceyi basınca ve bileşime genişleten, bugün kendi adıyla bilinen ilkeyi ortaya attı. Karl Ferdinand Braun 1887'de aynı sonuca bağımsız olarak vardığı için ilkeye Braun–Le Chatelier ilkesi de denir. Van 't Hoff 1901'de kimyasal dinamik yasaları ile çözeltilerdeki osmotik basınç üzerine çalışmaları için Nobel Kimya Ödülü'nü aldı.",
    "Kuramın en büyük sınavı amonyak oldu. Fritz Haber 1909'da asistanı Robert Le Rossignol ile laboratuvarda, saatte yaklaşık 125 mL damla damla amonyak üretti. BASF süreci satın aldı, Carl Bosch 1910'da ölçek büyütmeyi başardı ve ilk sanayi tesisi 1913'te Oppau'da açıldı. Haber 1918'de, Bosch 1931'de Nobel aldı. Sürecin özü bu sayfanın 03. sekmesinde görünen bir uzlaşmadır: düşük sıcaklık dengeyi amonyağa kaydırır ama tepkimeyi yavaşlatır. Bugün reaktörden her geçişte gazın yalnız yaklaşık yüzde 15'i dönüşür; tepkimeye girmeyen gaz geri döndürülerek toplam dönüşüm yaklaşık yüzde 97'ye çıkarılır."
  ],
  "core": [
    {
      "heading": "Önce iki oranı ayır",
      "body": "İdeal A ⇌ B karışımında B miktarını A miktarına böl. Bulduğun <strong>Q</strong> o anki oran. Dengede bu oran, tepkimenin o sıcaklıktaki <strong>denge sabiti K</strong> olur. Örneğin Q = 8 ÷ 4 = 2. Bunun denge olup olmadığını söylemek için K’yi de bilmelisin.",
      "more": "Gaz tepkimelerinde Q nasıl yazılır?",
      "further": [
        "Kapalı bir kapta N₂ ile H₂ amonyağa dönüşürken amonyak da geri ayrışır. Başta ileri hız büyüktür; ürün biriktikçe geri hız artar, ileri hız düşer. İkisi eşitlendiğinde mol sayıları artık değişmez, ama moleküller dönüşmeyi sürdürür. Bu andaki bileşimi <strong>tepkime bölümü</strong> Q ölçer: her türün kısmi basıncını (gazlarda p/p°) stokiyometri katsayısı kadar üsle çarparsın; ürünlerin üssü artı, girenlerinki eksidir. Dengede Q, sıcaklığa bağlı tek bir sayıya, K'ye eşittir. Dengede ürünle girenin eşit olması gerekmez; eşit olan hızlardır."
      ],
      "formula": "Q = Π (pᵢ/p°)<sup>νᵢ</sup> &nbsp;·&nbsp; Q &lt; K → ileri, &nbsp;Q &gt; K → geri",
      "formulaNote": "νᵢ girenlerde eksi, ürünlerde artı; p° = 1 bar. Saf katı ve sıvılar Q'ya girmez, bu yüzden Ksp = [M]ᵐ[A]ᵃ yazılır.",
      "advancedFormula": true
    },
    {
      "heading": "Oranı hangi yönde düzeltirsin?",
      "body": "Q, K’den küçükse B’nin payı artarak dengeye yaklaşır. Q daha büyükse A’nın payı artar. Q = K iken iki yönün hızları eşitlenir. Bu karşılaştırma süreyi söylemez.",
      "more": "Gibbs enerjisiyle aynı kararı ver",
      "further": [
        "Sabit sıcaklık ve basınçta bir tepkimenin kendiliğinden yönünü Gibbs enerjisi değişimi verir. <strong>ΔG°</strong>, bütün türler standart hâldeyken (1 bar) bir tepkime molunun Gibbs enerjisi değişimidir; gerçek karışımın bileşimi RT ln Q terimiyle eklenir. Dengede ΔG = 0 ve Q = K olduğundan ΔG° = −RT ln K çıkar. İki denklem birleşince ΔG = RT ln(Q/K) olur: yön kararı Q/K'nin 1'den küçük ya da büyük olmasıdır. Ölçek akılda tutulacak kadar sadedir: 25 °C'de RT ln 10 ≈ 5.71 kJ/mol, yani ΔG°'deki her 5.71 kJ/mol, K'yi on kat değiştirir.",
        "Tepkimenin molar Gibbs enerjisi değişimine burada ΔG diyoruz. 25 °C’de RT yaklaşık 2,479 kJ/mol. Q/K = 1/2 ise ln(1/2) ≈ −0,693. Çarpım −1,72 kJ/mol çıkar. Q/K = 2 olduğunda işaret tersine döner."
      ],
      "formula": "ΔG = ΔG° + RT ln Q &nbsp;·&nbsp; ΔG° = −RT ln K",
      "formulaNote": "ΔG° bir referans farktır, tepkimenin hızı hakkında hiçbir şey söylemez; o soru kimyasal kinetiğindir.",
      "advancedFormula": true
    },
    {
      "heading": "Enerji eğrisinin dibi",
      "body": "Sıcaklık ve basınç sabitken karışımın Gibbs enerjisi G azalan yönde ilerler. Eğimin işareti yönü gösterir. İleri yönü sağa çizersen negatif eğim ileriyi, pozitif eğim geriyi gösterir. Dipte eğim sıfırdır.",
      "more": "ΔG° pozitifken nasıl ürün oluşur?",
      "further": [
        "Stokiyometrik bir karışımın Gibbs enerjisini tepkime ilerlemesi ξ'ye göre çiz. İki parçası vardır: saf türlerin enerjilerinden gelen bir <em>doğru</em> (P = p° iken eğimi ΔG°) ve karışmadan gelen <em>RT Σ nᵢ ln xᵢ</em> terimi. Karışma terimi her zaman negatiftir ve ξ = 0'da eğimi eksi sonsuzdur: saf girenlerin içine ilk ürün molekülleri girdiği anda entropi çok hızlı artar. Bu yüzden ΔG° ne kadar pozitif olursa olsun G ilk başta azalır ve en alçak nokta hiçbir zaman tam uçta değildir. Eğrinin herhangi bir yerdeki eğimi tam olarak o bileşimdeki ΔG'dir; dip, eğimin sıfır olduğu yerdir."
      ],
      "formula": "G(ξ) = Σ nᵢ[μᵢ° + RT ln(xᵢP/p°)] &nbsp;·&nbsp; dG/dξ = Σ νᵢμᵢ = ΔG",
      "formulaNote": "ξ = 0 saf girenler, ξ = 1 saf ürünler. Büyük pozitif ΔG° dibi sıfıra çok yaklaştırır ama sıfıra oturtmaz.",
      "advancedFormula": true
    },
    {
      "heading": "Yeni bir denge, aynı K",
      "body": "Kabı sıkıştırdığında tüm kısmi basınçlar artar. Tepkimenin iki tarafında gaz katsayılarının toplamı farklıysa Q değişebilir. Sıcaklık aynıysa K korunur. Yeni bileşimi bulmak için Q’yu yeniden K’ye eşitle.",
      "more": "Basınç değişince amonyak ve azot dioksit",
      "further": [
        "Sabit basınçta amonyak dengesi için mol kesirleriyle yaz: Q = x(NH₃)² / [x(N₂)·x(H₂)³] · (P/p°)⁻². Mol kesirlerini n'lerle açınca ln Q = 2 ln n(NH₃) − ln n(N₂) − 3 ln n(H₂) + 2 ln n<sub>top</sub> + sabit. Şimdi biraz N₂ ekle ve türev al: ∂ln Q/∂n(N₂) = −1/n(N₂) + 2/n<sub>top</sub>. İlk terim beklenen etkidir: N₂ arttıkça Q düşer, tepkime ileri gider. İkinci terim gizli etkidir: toplam mol arttığı için öbür türlerin mol kesirleri, yani kısmi basınçları düşer. x(N₂) &gt; 1/2 olduğunda ikinci terim kazanır, Q <em>artar</em> ve denge geri kayar. Kural yanlış değildir; yalnız kesin ölçüt olan Q ile K'nin yerini tutmaz.",
        "<strong>N₂O₄ ne kadar ayrışır?</strong> · Kapalı, pistonlu bir kapta 1.00 mol saf N₂O₄ 25 °C'de ve 1 bar toplam basınçta dengeye geliyor: N₂O₄(g) ⇌ 2NO₂(g). NIST-JANAF verisiyle ΔG° = 4.73 kJ/mol'dür. K'yi, ayrışma kesrini ve NO₂'nin mol kesrini bul; basınç 10 bar'a çıkınca ne olacağını hesapla.<br><br>K'yi ΔG°'den bul: RT = 8.314 J/(mol·K) × 298.15 K = 2479 J/mol. ln K = −4729 / 2479 = −1.908, K = e<sup>−1.908</sup> ≈ 0.148.<br><br>Bileşimi α ile yaz: n(N₂O₄) = 1 − α, n(NO₂) = 2α, n<sub>top</sub> = 1 + α. Kısmi basınçlar pᵢ = xᵢP olduğundan K = (2α/(1+α))² P / [((1−α)/(1+α)) p°] = 4α²P / [(1 − α²) p°].<br><br>P = 1 bar için çöz: α² = K/(4 + K) = 0.1484/4.1484 = 0.03578, α = 0.189. x(NO₂) = 2α/(1 + α) = 0.378/1.189 = 0.318.<br><br>P = 10 bar: α² = K/(40 + K) = 0.1484/40.148 = 0.003697, α = 0.0608. Basınç on kat arttı, ayrışma üç kattan fazla azaldı: sistem daha az gaz molü olan N₂O₄ tarafına kaydı, ama K hiç değişmedi.<br><br>Sayfada dene: 02. sekmede <strong>N₂O₄, 25 °C</strong> düğmesi ξ = 0.189165 ve x(NO₂) = 0.318 gösterir; <strong>Toplam basınç P</strong> kaydırıcısını 10 bar yapınca dip 0.0608'e kayar. Ek G verisiyle (K = 0.3123) aynı hesap α = 0.269 verirdi."
      ],
      "formula": "∂ln Q/∂n(N₂) = (2x(N₂) − 1) / n(N₂)",
      "formulaNote": "Sabit basınçta, N₂ + 3H₂ ⇌ 2NH₃ için. Sabit hacimde n<sub>top</sub> terimi yoktur ve kural her zaman doğru çıkar.",
      "advancedFormula": true
    },
    {
      "heading": "Sıcaklık değişirse ne olur?",
      "body": "Isı açığa çıkaran bir tepkimede sıcaklık artınca K küçülür. Eski K’yi kullanarak yeni yönü bulamazsın. Önce yeni sıcaklıktaki K’yi bul, sonra o andaki Q ile karşılaştır.",
      "more": "Isı kapasitesi ve van ’t Hoff yaklaşımı",
      "further": [
        "Sıcaklık değişince denge sabiti K genellikle değişir. Sabit hacimde gazların kısmi basınçları değiştiği için Q da değişebilir. Gibbs–Helmholtz bağıntısından <strong>van 't Hoff denklemi</strong> çıkar: ln K'nin 1/T'ye göre eğimi −ΔH°/R'dir. Ekzotermik tepkimede K ısınınca küçülür. ΔH° sabit sayılırsa denklem kolayca integrallenir. Ama ΔH° sabit değildir: tepkimenin ısı kapasitesi farkı ΔrCp° sıfırdan farklıysa dΔH°/dT = ΔrCp° olur (Kirchhoff bağıntısı). Amonyakta ΔH° 25 °C'de −91.80, 400 °C'de −104.62 kJ/mol'dür ve sabit-ΔH° yolu 400 °C'de K'yi 3.3 kat büyük verir. Sayfa tam hesabı NIST-JANAF ısı kapasitesi denklemleriyle (Shomate katsayıları) yapar. Bir uyarı daha: iki saygın tablo aynı tür için birkaç kJ/mol farklı değer verebilir, K da bu farka üstel olarak duyarlıdır."
      ],
      "formula": "d ln K / d(1/T) = −ΔH°(T)/R &nbsp;·&nbsp; ln(K₂/K₁) ≈ −(ΔH°/R)(1/T₂ − 1/T₁)",
      "formulaNote": "İkinci biçim yalnız ΔH° sabitken geçerlidir; T₁ ile T₂ birbirine yaklaştıkça hatası küçülür.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#denge-karisimi'>On iki birimlik karışımda</a> Q ile K’yi karşılaştırdın. Gazlarda aynı kararı kısmi basınçlarla ver. 01’deki hızlar öğretim amaçlıdır. Gerçek amonyak üretiminin hızını bu modelden çıkaramazsın.",
    "experiments": [
      {
        "title": "Kural nerede tutar, nerede yanılır?",
        "predict": "Amonyak dengesinde kabı sıkıştırmakla hacmi sabit tutup argon eklemek basıncı artırır. İkisi Q’yu da aynı biçimde mi değiştirir?",
        "do": "01’i sıfırla. Sırasıyla Sıkıştır, +2 mol Ar ve +50 °C seçeneklerini dene. Her birinde önce Q/K oranını, sonra ölçülen kaymayı oku. Ardından sabit basınçta N₂ fazlası örneğini aç.",
        "observe": "Sıkıştırmada Q/K = 0,25 ve kayma +0,1101 mol. Argonda oran 1, kayma sıfır. Isıtmada oran 3,177 ve kayma −0,09844 mol. Azot fazlası örneğinde oran 1,200 ve kayma −0,006049 mol.",
        "explain": "Sabit hacimde argon, tepkimeye giren gazların kısmi basınçlarını değiştirmez. Sıkıştırma ise hepsini artırır. Son örnekte azot eklerken basıncı sabit tutmak diğer gazları seyreltir. Yönü bulmak için bütün kısmi basınçları hesaba kat."
      },
      {
        "title": "ΔG° pozitifken ürün",
        "predict": "400 °C’de amonyak oluşumu için standart ΔG° pozitif. Hiç amonyak içermeyen bir karışımda yine de ürün oluşabilir mi?",
        "do": "02’de NH₃, 400 °C seçeneğini aç. K’den çözülen ilerlemeyle G eğrisinin en alçak noktasını karşılaştır. İmleci 0,5’e getirip eğimi oku. Ardından N₂O₄, 25 °C örneğine geç.",
        "observe": "Amonyakta hesaplanan ilerleme 0,00859439, grafikteki dip 0,00859440. Amonyak mol kesri 0,00432. İmleç 0,5’teyken eğim ve ΔG yaklaşık 57,638 kJ/mol. N₂O₄ örneğinde dip 0,189165’te.",
        "explain": "Ürün çok azken Q da çok küçük. RT ln Q terimi başlangıçta pozitif ΔG° değerini aşacak kadar negatif olabilir. Enerjinin en düşük olduğu noktada az da olsa ürün vardır."
      },
      {
        "title": "Sabit ΔH° ne kadar uzağa taşınır?",
        "predict": "Amonyağın 400 °C’deki K değerini kestirmek için 25 °C’den mi, 350 °C’den mi başlarsan daha az yanılırsın?",
        "do": "03’te tam hesapla sabit ΔH° yaklaşımını karşılaştır. Ardından T₁ = T − 50 °C ayarını seç. Son olarak Amonyak, 450 °C düğmesiyle iki basınçtaki dönüşüme bak.",
        "observe": "İlk sonuçlar 1,797 × 10⁻⁴ ve 5,960 × 10⁻⁴. Göreli fark yaklaşık %232. Başlangıç 350 °C olunca fark %0,89’a indi. 450 °C’de dönüşüm 1 barda %0,45, 100 barda %27,63.",
        "explain": "Tepkimenin standart entalpisi 25 °C’den 400 °C’ye kadar −91,80’den −104,62 kJ/mol’e değişir. Daha dar aralıkta sabit saymak daha küçük hata verir. Son karşılaştırmada ise sıcaklığı sabit tutup basıncın bileşime etkisini gördün."
      },
      {
        "title": "Küçük Ksp, büyük çözünürlük",
        "predict": "Ag₂CrO₄’ün çözünürlük çarpımı AgCl’ninkinden küçük. Saf suda litre başına daha az mol çözünmesini bekler misin?",
        "do": "04’te AgCl’nin molar çözünürlüğünü kaydet. Ag₂CrO₄ ile AgCl düğmesine bas. AgCl’ye dönüp 0,010 mol/L ortak anyon ekle. Karıştırma bölümünde varsayılan durumla sınırdaki örneği karşılaştır.",
        "observe": "Saf suda AgCl için 1,265 × 10⁻⁵, Ag₂CrO₄ için 1,310 × 10⁻⁴ mol/L çıktı. Ortak iyonlu modelde AgCl değeri 1,600 × 10⁻⁸ mol/L. İlk karışımda 0,04874 mmol çökelti oluştu, sınır örneğinde oluşmadı.",
        "explain": "AgCl için Ksp = s², Ag₂CrO₄ için Ksp = (2s)²s = 4s³. Üsler farklı olduğundan sabitleri doğrudan sıralamak yanıltır. Karıştırmada iyon çarpımı Ksp’yi aşınca çökelme beklenir. Model etkinlik katsayılarını 1 sayar ve kompleksleşmeyi içermez."
      }
    ]
  },
  "wow": [
    {
      "title": "Saatte 125 mL'den yılda 230 milyon tona",
      "body": "Haber ile Le Rossignol'ün 1909'daki masaüstü düzeneği saatte yaklaşık 125 mL amonyak damlatıyordu. 2018'de dünyada yaklaşık 230 milyon ton amonyak üretildi; süreç dünya enerjisinin yaklaşık yüzde 1–2'sini kullanıyor."
    },
    {
      "title": "Vücudundaki azotun neredeyse yarısı",
      "body": "Yapay gübre yapılmasaydı bugünkü nüfusu beslemek mümkün olmazdı. Vaclav Smil'in çalışmalarına dayanan bir kestirime göre insan dokularındaki azotun neredeyse yarısı Haber–Bosch sürecinden gelir. Kesin bir ölçüm değil, küresel azot bütçesinden yapılmış bir hesaptır."
    },
    {
      "title": "İki tablo, iki kat fark",
      "body": "N₂O₄ ⇌ 2NO₂ için 25 °C'de OpenStax Ek G verisi ΔG° = ΔH° − TΔS° yoluyla 2.885 kJ/mol ve K = 0.3123, NIST-JANAF verisi 4.729 kJ/mol ve K = 0.1484 verir. Yalnız 1.84 kJ/mol'lük fark K'yi 2.10 katına çıkarır: K üstel bir büyüklüktür ve tablo seçimi bile sonucu değiştirir. 02. sekmede tepkimeyi N₂O₄ seçip tablonun son satırına bak."
    }
  ],
  "worked": {
    "title": "Altı A ve altı B ile başla",
    "prompt": "25 °C’de ideal bir A ⇌ B karışımı için K = 2. Başlangıçta 6 mmol A ve 6 mmol B var. Dengeye kadar net kaç mmol dönüşür? Gibbs enerjisi aynı yönü gösterir mi?",
    "steps": [
      "Başlangıçta Q = B/A = 6 ÷ 6 = 1. Oran 2’nin altında. Her A’dan bir B oluştuğunda pay büyür, payda küçülür. Net yön A’dan B’ye.",
      "Bir A kaybolurken bir B oluşur. Toplam miktar 6 + 6 = 12 mmol kalır. K = 2 olduğuna göre dengede her bir pay A için iki pay B gerekir.",
      "Üç eşit payın her biri 12 ÷ 3 = 4 mmol. Dengedeki A miktarı 4 mmol, B miktarı 8 mmol. Başlangıca göre 8 − 6 = 2 mmol net B oluştu. Oranı denetle. 8 ÷ 4 = 2.",
      "Başlangıçta Q/K = 1/2. Doğal logaritma 1’in altında negatiftir. ΔG = RT ln(Q/K) ≈ 2,479 × (−0,693) = −1,72 kJ/mol. Bu işaret ileri yönü doğrular. Dengede ln(1) = 0 olur."
    ],
    "result": "Dengeye kadar net 2 mmol A, B’ye dönüşür. Son oran 8/4 = 2, son eğim sıfır. Bu iki sayı tek tek kaç ileri ve kaç geri dönüşüm gerçekleştiğini söylemez."
  },
  "misconceptions": [
    {
      "myth": "Le Chatelier ilkesi bir doğa yasasıdır, her zaman doğru yönü verir.",
      "truth": "O, çoğu durumda doğru çıkan bir kestirmedir. Sabit basınçta amonyak karışımına, N₂'nin mol kesri 1/2'den büyükken N₂ eklemek dengeyi girenlere kaydırır. Kesin ölçüt bozmadan hemen sonraki Q'yu K ile karşılaştırmaktır; 01. sekmedeki N₂ fazlası örneği bunu gösterir."
    },
    {
      "myth": "ΔG° pozitifse tepkime hiç olmaz.",
      "truth": "ΔG° pozitifse K &lt; 1'dir, yani dengede girenler baskındır; ama ürün sıfır değildir. 400 °C'de amonyak için ΔG° = +48.27 kJ/mol iken stokiyometrik karışımda x(NH₃) = 0.00432 olur. Karışma terimi G'nin dibini uçtan içeri çeker."
    },
    {
      "myth": "Ksp'si küçük olan tuz her zaman daha az çözünür.",
      "truth": "Yalnız aynı formül tipindeki tuzlar için. Ag₂CrO₄'te Ksp = 4s³, AgCl'de Ksp = s²; daha küçük Ksp'ye karşın Ag₂CrO₄ saf suda on kat daha çözünür (1.310×10⁻⁴'e karşı 1.265×10⁻⁵ mol/L)."
    },
    {
      "myth": "Kaba soy gaz eklemek her zaman dengeyi kaydırır, çünkü basınç artar.",
      "truth": "Sabit hacimde Ar eklemek toplam basıncı artırır ama hiçbir kısmi basıncı değiştirmez; Q aynı kalır ve kayma olmaz. Sabit basınçta ise Ar karışımı seyreltir ve Δn ≠ 0 ise denge çok mollü tarafa kayar; H₂ + I₂ ⇌ 2HI gibi Δn = 0 tepkimelerde yine kayma olmaz."
    }
  ],
  "glossary": [
    {
      "term": "Tepkime bölümü (Q)",
      "definition": "Herhangi bir anda ürün ve giren etkinliklerinin stokiyometri katsayılarıyla üslenmiş oranı; dengede K'ye eşittir."
    },
    {
      "term": "Denge sabiti (K)",
      "definition": "Belirli bir sıcaklıkta dengedeki Q değeri; K = e<sup>−ΔG°/RT</sup> ile standart Gibbs enerjisine bağlıdır."
    },
    {
      "term": "Tepkime ilerlemesi (ξ)",
      "definition": "Tepkimenin kaç \"tepkime molu\" ilerlediğini ölçen değişken: nᵢ = nᵢ,₀ + νᵢξ."
    },
    {
      "term": "Standart Gibbs enerjisi değişimi (ΔG°)",
      "definition": "Bütün türler standart hâldeyken (gazlarda 1 bar) bir tepkime molunun Gibbs enerjisi değişimi."
    },
    {
      "term": "Kimyasal potansiyel (μ)",
      "definition": "Bir türün mol başına Gibbs enerjisi; ideal gazda μ = μ° + RT ln(p/p°)."
    },
    {
      "term": "Le Chatelier ilkesi",
      "definition": "Dengedeki bir sistemin bozmanın etkisini azaltacak yönde tepki vereceğini söyleyen, çoğu durumda doğru çıkan nitel kural."
    },
    {
      "term": "Çözünürlük çarpımı (Ksp)",
      "definition": "Az çözünen bir tuzun doymuş çözeltisindeki iyon derişimlerinin, formüldeki katsayılarla üslenmiş çarpımı."
    },
    {
      "term": "Etkinlik",
      "definition": "Bir türün denge ifadesine giren \"etkin\" derişimi; seyreltik çözeltide derişime, iyon şiddeti büyüdükçe ondan küçük bir değere karşılık gelir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede denge bir ezber listesidir: giren ekle, ürün çoğalır; ısıt, endotermik yön kazanır. Üniversitede, <strong>Genel Kimya</strong>'dan sonra <strong>Fizikokimya</strong> ve <strong>Kimyasal Termodinamik</strong> derslerinde bu liste tek bir koşula iner: sabit T ve P'de Σνᵢμᵢ = 0. Kimyasal potansiyel, karışımın Gibbs enerjisinin mol sayısına göre kısmi türevidir ve bu sayfanın 02. sekmesi tam olarak bu türevi sayısal olarak alır. K(T) için van 't Hoff ve Kirchhoff bağıntıları, ısı kapasitesi tabloları ve Gibbs–Helmholtz denklemi aynı derslerin ilk haftalarındadır.",
      "Sayfanın açıkça söylediği sınırlar, sonraki derslerin konusudur. Yüksek basınçta gazlar ideal değildir; basınç yerine <em>fügasite</em> kullanılır ve amonyak reaktörleri böyle hesaplanır. İyonik çözeltilerde derişim yerine etkinlik gelir; Debye–Hückel kuramı, iyon şiddeti arttıkça etkinlik katsayısının neden 1'in altına düştüğünü açıklar. <strong>İstatistiksel Termodinamik</strong> ise K'yi moleküllerin bölüşüm fonksiyonlarından hesaplar: tablolardaki ΔG° değerlerinin kaynağı, sonunda moleküllerin enerji düzeyleridir. Kinetik tarafta da sayfanın öğretici hız yasası yerini yüzey kataliziyle ölçülen gerçek mekanizmalara bırakır."
    ],
    "topics": [
      "Kimyasal potansiyel",
      "Gibbs–Helmholtz denklemi",
      "Kirchhoff bağıntısı",
      "Fügasite ve gerçek gazlar",
      "Etkinlik ve Debye–Hückel kuramı",
      "Bölüşüm fonksiyonları",
      "Heterojen kataliz"
    ]
  },
  "quiz": [
    {
      "question": "A ⇌ B dengesinde B miktarı A’nın üç katı. Bir dakikada ortalama 30 mmol A, B’ye dönüşüyor. Geri yönde dakikada kaç mmol dönüşür?",
      "options": [
        "10",
        "30",
        "60",
        "90"
      ],
      "answer": 1,
      "explanation": "Dengedeki iki hız eşittir. Miktar oranı 3 olsa da ileri tüketilen A kadar A geri oluşur."
    },
    {
      "question": "İdeal A ⇌ B karışımında 4 mmol A, 6 mmol B var. K = 2 ise ilk net değişim ne olur?",
      "options": [
        "A miktarı artar",
        "Miktarlar sabit kalır",
        "B miktarı artar",
        "K önce 1,5’e iner"
      ],
      "answer": 2,
      "explanation": "Q = 6/4 = 1,5. B zaten daha çok ama oran K’nin altında. Net B oluşumu oranı yükseltir."
    },
    {
      "question": "Sabit sıcaklık ve basınçta Q/K = 4. İleri tepkime için ΔG’nin işareti ve net yön nedir?",
      "options": [
        "Pozitif, geri",
        "Negatif, ileri",
        "Sıfır, dengede",
        "Pozitif, ileri"
      ],
      "answer": 0,
      "explanation": "ln 4 pozitif. ΔG = RT ln 4 da pozitif olduğu için karışımın Gibbs enerjisini azaltan yön geri yöndür."
    }
  ],
  "next": [
    {
      "href": "kimyasal-kinetik.html",
      "title": "Kimyasal Kinetik Laboratuvarı",
      "why": "Dengenin \"nereye\" sorusunun yanında \"ne kadar hızlı\" sorusu: hız yasaları, Arrhenius ve katalizörün K'yi değiştirmeden dengeye varışı nasıl hızlandırdığı."
    },
    {
      "href": "termokimya-ve-hess-yasasi.html",
      "title": "Termokimya ve Hess Yasası: Kalorimetre, Döngüler ve Bağlar",
      "why": "ΔG = ΔH − TΔS'nin ilk terimi: tepkime entalpileri kalorimetreyle ölçülür, Hess yasasıyla birleştirilir ve sıcaklıkla Kirchhoff yasasına göre değişir."
    },
    {
      "href": "elektrokimya.html",
      "title": "Elektrokimya Laboratuvarı: Hücre, Nernst, Faraday",
      "why": "ΔG = −nFE ile Gibbs enerjisi voltaja dönüşür; Nernst denklemi, ΔG = ΔG° + RT ln Q'nun elektrokimyasal biçimidir."
    },
    {
      "href": "entropi-ve-istatistiksel-fizik.html",
      "title": "Entropi ve İstatistiksel Fizik: Mikro Durumlar, Boltzmann ve Ising",
      "why": "Gibbs eğrisini dibe çeken karışma entropisinin mikro durumlarla sayılan kökeni."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 13.3 Shifting Equilibria: Le Châtelier's Principle",
      "url": "https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle",
      "note": "Bozmalar, Haber–Bosch sürecinin 400–500 °C çalışma aralığı ve katalizörün K'yi değiştirmemesi; Ek G ve Ek J sayfadaki veri tablolarıdır (İngilizce, açık ders kitabı)."
    },
    {
      "title": "NIST Chemistry WebBook",
      "url": "https://webbook.nist.gov/chemistry/",
      "note": "N₂, H₂, NH₃, NO₂, N₂O₄, HI ve I₂(g) için Shomate ısı kapasitesi katsayıları (Chase 1998, NIST-JANAF); sayfanın tam K(T) hesabının kaynağı."
    },
    {
      "title": "Wikipedia · Law of mass action",
      "url": "https://en.wikipedia.org/wiki/Law_of_mass_action",
      "note": "Tarihçe: Berthollet'nin Mısır'daki natron gözlemi, Guldberg ve Waage'ın 1864, 1867 ve 1879 yayınları, van 't Hoff'un 1877'deki bağımsız sonucu (İngilizce)."
    },
    {
      "title": "Wikipedia · Haber process",
      "url": "https://en.wikipedia.org/wiki/Haber_process",
      "note": "Haber ile Le Rossignol'ün 1909 düzeneği, Bosch, Oppau 1913, geçiş başına dönüşüm, üretim miktarı ve Smil'in azot tahmini (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Dört A ve sekiz B saydın. Bir süre sonra sayılar aynı. Arada hiç tepkime olmadı mı?",
    "intro": "Kapalı bir kapta A, B’ye dönüşebiliyor. B de A’ya dönebiliyor. Birkaç taneciği işaretle. Aynı tanecikleri ikinci sayımda nerede bulmayı beklersin?",
    "lens": "Daireler A, kareler B. Beyaz halkaları izle. Ortadaki çizgiyi geçen taneciğin biçimi değişiyor. B’nin sayısını önce geçişlerin arasında, sonra en sonda oku.",
    "practice": "Karışımın gideceği yönü bul",
    "takeaway": "Sayım aynı kalsa da işaretli tanecikler biçim değiştirdi. Dengede ileri ve geri hızlar eşit, miktarlar farklı olabilir. Denge dışındaki yönü bulmak için o anki karışımın Q değerini aynı sıcaklıktaki K ile karşılaştır."
  },
  "moments": {
    "Birer geçiş": {
      "at": 500,
      "question": "Bir yöndeki dönüşüm tamamlandı. Şu an fazladan gördüğün B’yi hangi halka açıklıyor?",
      "description": "Üst halkadaki A çizgiyi geçti. Alt halkadaki B henüz geçmedi. Geçici olarak üç A ve dokuz B var. B’nin net kazancı bir."
    },
    "İkişer geçiş": {
      "at": 500,
      "question": "Şu anda yalnız iki A kaldı. Bu karedeki B sayısının kalıcı olup olmadığını nasıl anlarsın?",
      "description": "Üstteki iki halka çizginin sağında. Alttakiler geri dönüşü henüz tamamlamadı. İki A ve on B var. Son karede B’den A’ya geçenleri de say."
    }
  },
  "reasoning": [
    {
      "title": "Tek bir kare yeter mi?",
      "example": "Bir gözlemci kısa bir aralıkta 17 ileri, 15 geri dönüşüm sayıyor. Sonraki aralıkta 14 ileri ve 16 geri dönüşüm görüyor.",
      "prompt": "İlk aralığın sonunda B’nin arttığını gören gözlemci karışımın dengeden uzaklaştığını söylüyor. İki aralığı birlikte okuduğunda ne söyleyebilirsin?",
      "model": "İlk aralıkta B iki artmış, ikincide iki azalmış. Toplamda 31 ileri ve 31 geri dönüşüm var. Net değişim sıfır. Bu bulgu dengeyle uyumlu ama daha uzun süreli sayımlar ve karışımın Q değeri olmadan kesin karar veremem."
    }
  ]
};
