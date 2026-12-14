window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["populasyon-genetigi"] = {
  "predict": "Turkuaz karenin kenarı uzarken iki sarı dikdörtgenin toplam alanı nasıl değişecek? En büyük alanı hangi konumda bekliyorsun?",
  "transfer": {
    "prompt": "Bir karede Aa oranı %32, AA oranı %64. Bir arkadaşın A’nın payına %64 diyor. Hangi kopyaları saymayı unuttu? A’nın payını sen hesapla.",
    "answer": "Her AA bireyinde iki, her Aa bireyinde bir A kopyası var. Yüz bireyde 2 × 64 + 32 = 160 A kopyası ve toplam 200 kopya bulunur. A’nın payı 160/200 = 0,8 olur."
  },
  "slug": "populasyon-genetigi",
  "title": "Popülasyon Genetiği: Gen Havuzunun Matematiği",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 50,
  "tagline": "A alelinin payını %20’den %80’e taşı. Aynı genotipi veren iki sarı alanı topla ve başlangıçtaki değerin neden geri geldiğini açıkla.",
  "hook": "İki topluluktan birinde A alelinin payı %20, ötekinde %80. İkisinde de Aa genotipinin aynı sıklıkta görülmesini beklemek için hangi koşul gerekir?",
  "bigIdea": "Aynı havuzdan iki bağımsız seçim yaparken A’nın payı p, a’nın payı q = 1 − p olsun. Bir A ve bir a seçmenin iki yolu var. Her yolun olasılığı pq olduğundan <strong>heterozigotların beklenen payı</strong> 2pq olur.",
  "story": [
    "İlk seçimin sonucunu bir kâğıdın üst kenarına, ikinciyi sol kenarına yaz. İlk seçimde A, ikinci seçimde a gelirse bir sarı bölgeye düşersin. Sırayı değiştirirsen öteki sarı bölgeye geçersin. Seçimlerin kaydı farklı görünür. Bireyin taşıdığı alel çifti ise aynıdır.",
    "Şimdi kareyi köşegeninin çevresinde çevirir gibi düşün. Sarı dikdörtgenler yer değiştirir ve tam olarak üst üste oturur. Bu simetri iki eşit katkıyı birden saymamız gerektiğini gösterir. Birini atlarsan olası seçimlerin bir bölümünü hesaba katmamış olursun. Kontrol etmek için bütün alanları topla.",
    "1908’de Godfrey Hardy ve Wilhelm Weinberg’in birbirinden bağımsız olarak ortaya koyduğu ilkenin önemli bir sonucu var. Bir alelin baskın olması, o alelin sonraki kuşakta kendiliğinden yaygınlaşmasını gerektirmez. Karedeki her AA iki A, her Aa bir A taşır. Bu kopyaları saydığında hangi sıklığa geri döndüğünü hesaplayabilirsin."
  ],
  "core": [
    {
      "heading": "Bireyleri mi sayıyorsun, kopyaları mı?",
      "body": "p = 0,2 ve q = 0,8 al. Yüz bireyde beklenen sayılar 4 AA, 32 Aa ve 64 aa olur. A kopyalarını sayarken dört bireyden sekiz, otuz iki bireyden otuz iki kopya gelir. Toplam 200 kopyanın 40’ı A. Başlangıçtaki %20’ye döndün. Bu kare iki seçimin aynı frekanslarla bağımsız yapıldığını varsayar. Seçilim, göç, mutasyon veya sonlu örneklem etkisi sonraki kuşaklarda payları değiştirebilir.",
      "formula": "AA : Aa : aa = p² : 2pq : q²",
      "formulaNote": "Veriyle sınarken p sayımdan tahmin edildiği için χ² testinde serbestlik derecesi 3 − 1 − 1 = 1'dir; %5 sınırı 3,84."
    },
    {
      "heading": "Bir kuşağın örnekleme hatası kalıcı olabilir",
      "body": "Sanal havuzdan bir sonraki kuşağı kurarken tam p oranında A kopyası seçmek zorunda değilsin. Bir kez seçtiğin sayılar, sonraki seçimin olasılıklarını da değiştirir. Bu birikime genetik sürüklenme denir. Dışarıdan yeni kopya gelmediğinde ve mutasyon olmadığında kaybolan aleli yeniden çekemezsin. Beklenen çeşitlilik, küçük havuzlarda bu nedenle daha hızlı azalır.",
      "formula": "H<sub>t</sub> = H₀ (1 − 1/(2N))<sup>t</sup> ≈ H₀ e<sup>−t/(2N)</sup>",
      "formulaNote": "2N kuşakta heterozigotluk başlangıcın yaklaşık e⁻¹ ≈ 0,368 katına iner. Bu, beklenen değer için bir eşitliktir; tek tek popülasyonlar dalgalanır."
    },
    {
      "heading": "Seçilim alel sıklığını nasıl değiştirir?",
      "body": "Genotiplerin göreli uyumları w₁₁, w₁₂, w₂₂ ise seçilimden sonra A₁ payı p′ = (p²w₁₁ + pq w₁₂) / <span class=ov>w</span> olur; <span class=ov>w</span> ortalama uyumdur. Değişimin hızı p'ye bağlıdır: çekinik yararlı bir alel nadirken neredeyse hep heterozigotta saklanır ve seçilim onu görmez; baskın yararlı alel çabuk yayılır ama son adımı yavaştır. Heterozigot en uyumluysa (w₁₂ > w₁₁, w₂₂) iki alel de kararlı bir iç dengede korunur. Sonlu popülasyonda yararlı bir mutasyon da tek kopyayla başlar ve kolayca kaybolabilir: Kimura'nın difüzyon sonucuna göre büyük Ns'de sabitlenme olasılığı yalnızca yaklaşık s'dir (burada s homozigotun, s/2 heterozigotun yararıdır; heterozigot yararı s alınırsa sonuç yaklaşık 2s olur).",
      "formula": "Δp = pq [p(w₁₁ − w₁₂) + q(w₁₂ − w₂₂)] / <span class=ov>w</span> ;  p* = (w₁₂ − w₂₂) / (2w₁₂ − w₁₁ − w₂₂)",
      "formulaNote": "Δp = 0 olan yerler dengedir. Dengenin solunda Δp > 0, sağında Δp < 0 ise denge kararlıdır."
    },
    {
      "heading": "Havuzları birleştirince neyi kaybedersin?",
      "body": "Bir tür çoğunlukla gevşekçe bağlı alt popülasyonlardan (deme) oluşur. Sürüklenme demeleri birbirinden uzaklaştırır, göç yakınlaştırır. Ayrışmanın ölçüsü <strong>F<sub>ST</sub></strong>: demeler arasındaki alel sıklığı varyansının, olabilecek en büyük varyansa, <span class=ov>p</span>(1 − <span class=ov>p</span>)'ye oranı. Wright'ın ada modelinde dengede belirleyici olan, göç oranı m değil kuşak başına göçmen sayısı Nm'dir. Akrabalı yetişme ise alel sıklığını değiştirmeden genotipleri yeniden dağıtır: heterozigotlar (1 − F) oranında azalır, homozigotlar Fpq kadar artar. Nadir çekinik bir durumun sıklığı bu yüzden belirgin biçimde yükselir.",
      "formula": "F<sub>ST</sub> ≈ 1 / (1 + 4Nm) ;  aa sıklığı = q² + Fpq",
      "formulaNote": "İlki sonsuz ada modelinin yaklaşımıdır; ikincisinde F, ataların akraba olmadığı varsayılan bir başlangıca göre tanımlanır."
    },
    {
      "heading": "Grup ortalaması ve birey arasındaki mesafe",
      "body": "İnsan genetik çeşitliliğinin büyük kısmı popülasyonların içindedir; coğrafyada ise çoğunlukla <strong>klin</strong> biçiminde, yani yer değiştirdikçe yavaşça değişen alel sıklıkları olarak dağılır. Gruplar arasında çizilen sınırlar veride hazır değildir; kümelerin sayısı ve yeri örneklenen popülasyonlara bağlıdır. ABD Ulusal Akademileri'nin 2023 raporu ırkı insan genetik farklılıklarının geçersiz bir ölçüsü sayar ve araştırmalarda yerine genetik benzerlik gibi tanımlayıcılar önerir; NHGRI sözlüğü ırkı insanları gruplamak için kullanılan bir toplumsal yapı olarak tanımlar. Tek tek alel sıklığı farkları gerçektir ve bazıları tıpta önemlidir (HbS gibi), ama hiçbiri insan gruplarını sıralamaya dayanak olmaz; karmaşık özellikler çok sayıda genin ve çevrenin etkileşiminden doğar."
    }
  ],
  "lab": {
    "intro": "Önce <strong>Hardy–Weinberg</strong> bölümünde p değerini değiştir. Renkli kare beklentiyi, yanındaki sayım tek bir örneklemi verir. Sonra <strong>Sürüklenme</strong> bölümünde her yeni örneklemi bir sonraki kuşağın başlangıcı olarak kullan.",
    "experiments": [
      {
        "title": "Aynı sarı alanı iki kez bul",
        "predict": "A alelinin payı 0,2’den 0,8’e çıktığında Aa sayısı için beklediğin değer değişir mi? Bir de 0,5 için tahmin yap.",
        "do": "Birey sayısını 200’de tut. Sırayla p = 0,2, p = 0,5 ve p = 0,8 düğmelerini seç. Her seferinde beklenen üç sayıyı yaz. Aynı p için yeni bir örneklem al.",
        "observe": "Sıralama AA, Aa, aa olduğunda üç satır 8 / 64 / 128, 50 / 100 / 50 ve 128 / 64 / 8 olur. Yeni örneklemde gözlenen sayılar değişebilir. Beklentiler yerlerinde kalır.",
        "explain": "İki uçta p ile q yer değiştirir. Çarpımları aynı kalır. Ortadaki değer için 2p(1 − p) = ½ − 2(p − ½)² bağıntısını kullan. Çıkarılan kare sıfır olduğunda en büyük payı bulursun.",
        "id": "deney-ford-un-guveleri-ve-akraba-evliligi"
      },
      {
        "title": "Heterozigotluk saati",
        "predict": "50 bireylik popülasyonlarda heterozigotluğun başlangıcın yaklaşık %37'sine inmesi kaç kuşak sürer? N = 10'da bu süre kaç kat kısalır?",
        "do": "02 sekmesini varsayılan ayarlarla aç (N = 50, p₀ = 0,5, 200 popülasyon, 400 kuşak). Sonra <kbd>Küçük (N = 10)</kbd> ve <kbd>Darboğaz</kbd> düğmelerine bas.",
        "observe": "N = 50: H(100)/H₀ ölçülen 0,391, kuram 0,366; yutulanlar içinde sabitlenme payı 0,448 (%95 aralık 0,379 – 0,519), kuram p₀ = 0,500. N = 10: H(20)/H₀ 0,365 / 0,358. Darboğazda (N = 200, 5 kuşak N = 5) H(400)/H₀ 0,209 / 0,220 ve Nₑ 134,5.",
        "explain": "Kayıp her kuşak 1/(2N) oranındadır, bu yüzden e⁻¹ eşiğine 2N kuşakta varılır: 100 kuşak yerine 20. Sabitlenme payı p₀'ın aralığında kalır, çünkü ortalama p değişmez. Darboğazdaki beş kuşak heterozigotluğu (0,9)⁵ = 0,590 katına indirir ve popülasyon yeniden büyüse de bu kayıp geri gelmez."
      },
      {
        "title": "Çekinik mi baskın mı, ve orak hücre",
        "predict": "w = 1,1 yararı yalnızca homozigotta görünen (çekinik) bir alel mi, heterozigotta da görünen (baskın) bir alel mi 0,05'ten 0,99'a daha çabuk çıkar?",
        "do": "03 sekmesinde sırayla <kbd>Eklemeli</kbd>, <kbd>A₁ çekinik</kbd> ve <kbd>A₁ baskın</kbd> düğmelerine bas; durum satırındaki iki süreyi oku. Sonra <kbd>HbS (öğretim değeri)</kbd> düğmesine bas.",
        "observe": "Eklemeli: 0,05 → 0,5 için 61, 0,5 → 0,99 için 99 kuşak (toplam 160). Çekinik: 213 + 59. Baskın: 41 + 1125. HbS (uyumlar 0,2 / 1 / 0,9): iç denge p* = 0,111 kararlı; 0,01'den başlayan sıklık 45 kuşakta dengenin 0,01 yakınına varıyor.",
        "explain": "Seçilim yalnızca görünen genotipe etki eder. Çekinik alel nadirken heterozigotta saklanır, başlangıç yavaştır; baskın alelde ise sona doğru zararlı alel heterozigotlarda saklanır, son adım yavaştır. HbS'de en uyumlu genotip heterozigottur; p* = 0,1/(0,1 + 0,8) = 0,111. Bu uyumlar ölçülmüş değil, öğretim değeridir."
      },
      {
        "title": "Çizilen sınırlar, değişmeyen kişi",
        "predict": "40 köylük yapay bir klinde grup sınırlarını kaydırırsan köylerin içindeki çeşitlilik payı değişir mi? Aynı kişinin “soy yüzdeleri” değişir mi?",
        "do": "05 sekmesinde varsayılanı oku (3 grup, kişinin köyü 20). Sonra <em>Sınırları kaydır</em> kaydırıcısını +0,4'e getir; ardından <em>Grup sayısı</em>nı 5 yap.",
        "observe": "Varsayılan: köylerin içinde %89,1, aynı grubun köyleri arasında %1,5, gruplar arasında %9,4; kişi için 1. grup %4, 2. grup %85, 3. grup %12. Sınır +0,4: köy içi yine %89,1, gruplar arası %9,0, kişi %30 / %67 / %3. Beş grupta gruplar arası %10,1.",
        "explain": "Köyün içindeki pay sınırlardan bağımsızdır; değişen yalnızca bizim çizdiğimiz grupların payı ve kişinin onlara göre “yüzdesi”dir. Soy tahmini bir kimlik değil, seçilen referans panele göre bir benzerliktir. Veri yapaydır, insan verisi değildir."
      }
    ]
  },
  "wow": [
    {
      "title": "İki havuzu karıştırmanın sürprizi",
      "body": "Eşit büyüklükte iki havuz düşün. A’nın payı birinde 0,2, ötekinde 0,8 olsun. Her havuz kendi içinde eşleşirse ikisinde de Aa oranı %32 olur. Önce havuzları birleştirip sonra rastgele eşleştirirsen p = 0,5 ve beklenen Aa oranı %50 olur. Kopyaların toplam sayısı aynı kaldığı hâlde sonuç değişti."
    },
    {
      "title": "Yararlı mutasyonların çoğu kaybolur",
      "body": "Tek kopyayla başlayan, %1 yarar sağlayan (s = 0,01) bir mutasyonun sabitlenme olasılığı büyük bir popülasyonda yalnızca yaklaşık %1'dir. Sayfada N = 100 ve 2000 popülasyonla ölçülen oran 25 / 2000 = 0,0125, Kimura'nın formülü 0,0115. Yeni yararlı mutasyonların büyük çoğunluğu, sayıları azken rastlantıyla silinir."
    },
    {
      "title": "Kuşakta bir göçmen yeter",
      "body": "Ada modelinde dengedeki ayrışma yaklaşık 1/(1 + 4Nm)'dir: popülasyonun büyüklüğünden çok, kuşak başına gelen göçmen sayısı Nm belirler. Nm = 1 iken F<sub>ST</sub> ≈ 0,2 olur; sayfada N = 50 ve m = 0,02 ile (<kbd>Nm = 1</kbd> düğmesi) tohum 1'de ölçülen 0,188, yinelemenin dengesi 0,203; tek bir koşunun dalgalanması birkaç yüzde kadardır. Göç kesilince F<sub>ST</sub> 1'e yürür."
    }
  ],
  "worked": {
    "title": "Beş kısa kuşak ne kadar iz bırakır?",
    "prompt": "400 kuşağın 395’inde popülasyon 200 bireyden oluşuyor. Aradaki beş kuşakta yalnız beş birey var. Wright–Fisher modelinde 400 kuşak sonunda başlangıçtaki heterozigotluğun ne kadarı kalır? Harmonik ortalamayla etkin büyüklüğü yaklaşık olarak hesapla. Sürüklenme bölümündeki Darboğaz seçeneğiyle sonucunu denetle.",
    "steps": [
      "Her kuşak heterozigotluk 1 − 1/(2N) katına iner ve kayıplar çarpılır. 395 kuşak N = 200'dür: (1 − 1/400)<sup>395</sup> = e<sup>395·ln(0,9975)</sup> ≈ 0,372.",
      "Beş kuşak boyunca N = 5. Bu bölümde elde kalan pay 0,9⁵ ≈ 0,590. Yalnızca bu beş kuşakta, daralma başındaki çeşitliliğin yaklaşık %41’i kayboluyor.",
      "Toplam: H(400)/H₀ = 0,372 × 0,590 ≈ 0,220. Darboğaz olmasaydı (1 − 1/400)<sup>400</sup> ≈ 0,367 olurdu.",
      "Etkin büyüklük harmonik ortalamadır: Nₑ = 400 / (395/200 + 5/5) = 400 / 2,975 ≈ 134,5 birey; sayım ortalaması ise (395·200 + 5·5)/400 ≈ 197,6.",
      "Denetim: sabit Nₑ = 134,5 ile (1 − 1/269)<sup>400</sup> ≈ 0,225 bulunur; 0,220'ye yakındır ama aynı değildir, çünkü harmonik ortalama kaybı birinci mertebede doğru verir. Sayfa tohum 1 ile 0,209 ölçüyor (kuramdan −%5,1)."
    ],
    "result": "400 kuşaktan sonra başlangıçtaki heterozigotluğun yaklaşık %22’si kalır. Etkin büyüklük yaklaşık 134,5 bireydir, oysa sayımların aritmetik ortalaması yaklaşık 197,6’dır. Darboğaz sırasında kaybolan bir alel, yalnızca sonraki nüfus sayısı arttığı için geri gelmez. Kısa süren daralmanın uzun süreli iz bırakmasının nedeni budur."
  },
  "misconceptions": [
    {
      "myth": "Aa’nın payını bilirsem A’nın payını da kesin olarak bilirim.",
      "truth": "Bağımsız seçim modelinde hem p = 0,2 hem p = 0,8 için Aa payı 0,32 olur. Bu iki olasılığı ayırmak için örneğin AA payını da bilmen gerekir."
    },
    {
      "myth": "Genotipler HW oranlarındaysa popülasyon evrimleşmiyordur.",
      "truth": "Rastgele çiftleşen her kuşağın zigotları o kuşağın p'sine göre HW oranındadır; p bir kuşakta değişse de yeni zigotlar yine HW'dedir. HW testi genotiplerin alel sıklığına uyup uymadığını sınar, alel sıklığının değişip değişmediğini değil."
    },
    {
      "myth": "Seçilim her zaman en iyi aleli sabitler.",
      "truth": "Seçilim genotiplere etki eder. En uyumlu genotip heterozigotsa (orak hücre ve sıtma örneği) iki alel de kararlı bir dengede korunur. Sonlu popülasyonda yararlı bir alel de sürüklenmeyle kaybolabilir."
    },
    {
      "myth": "Bir soy testindeki yüzdeler kişinin biyolojik ırkını ölçer.",
      "truth": "Soy tahmini, kişinin genotipini seçilen referans grupların alel sıklıklarıyla karşılaştıran bir benzerlik ölçüsüdür; sayfanın 05 sekmesinde aynı kişinin yüzdeleri yalnızca sınırları kaydırınca %4 / %85 / %12'den %30 / %67 / %3'e değişir. NHGRI ırkı bir toplumsal yapı olarak tanımlar."
    }
  ],
  "glossary": [
    {
      "term": "Alel sıklığı",
      "definition": "Bir lokustaki bütün gen kopyaları içinde belirli bir alelin payı; iki alelde p + q = 1."
    },
    {
      "term": "Hardy–Weinberg dengesi",
      "definition": "Rastgele çiftleşen, seçilim, göç, mutasyon ve sürüklenme olmayan bir popülasyonda genotiplerin p², 2pq, q² oranında olması."
    },
    {
      "term": "Genetik sürüklenme",
      "definition": "Sonlu popülasyonda gametlerin rastlantısal örneklenmesiyle alel sıklığının kuşaktan kuşağa yönsüz dalgalanması."
    },
    {
      "term": "Sabitlenme",
      "definition": "Bir alelin sıklığının 1'e ulaşması; o lokusta artık tek alel kalmıştır ve yalnızca mutasyon ya da göç yeni çeşitlilik getirir."
    },
    {
      "term": "Etkin popülasyon büyüklüğü (Nₑ)",
      "definition": "Gözlenen sürüklenme hızını veren ideal Wright–Fisher popülasyonunun büyüklüğü; N değişiyorsa yaklaşık harmonik ortalamadır."
    },
    {
      "term": "Heterozigot üstünlüğü",
      "definition": "Heterozigot genotipin iki homozigottan da uyumlu olması; iki aleli kararlı bir iç dengede korur."
    },
    {
      "term": "F<sub>ST</sub>",
      "definition": "Alt popülasyonlar arasındaki alel sıklığı varyansının, <span class=ov>p</span>(1 − <span class=ov>p</span>) ile ölçülen en büyük varyansa oranı; 0 tam karışma, 1 tam ayrışmadır."
    },
    {
      "term": "Klin",
      "definition": "Bir alelin ya da özelliğin sıklığının coğrafi bir hat boyunca kesintisiz, yavaş yavaş değişmesi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede Hardy–Weinberg çoğunlukla p² + 2pq + q² = 1 denklemine indirgenir. Üniversitede bu denklem bir sıfır modeli olur: Evrimsel Biyoloji ve Popülasyon Genetiği derslerinde her varsayımı bozup sonucunu hesaplarsın; sürüklenme bir Markov zinciridir, sabitlenme olasılığı bir martingal argümanıyla bulunur, Kimura'nın formülleri ise difüzyon denkleminden gelir. Olasılık ve Stokastik Süreçler dersinde öğrendiğin emici sınırlı rastgele yürüyüş, burada bir alelin kaderidir.",
      "Aynı fikirler başka derslerde yeniden karşına çıkar: Moleküler Evrim'de nötr kuram ve moleküler saat, Koruma Biyolojisi'nde darboğazlar ve etkin büyüklük, Nicel Genetik'te çok lokuslu özellikler, Genetik Epidemiyoloji'de taşıyıcı sıklıkları ve popülasyon yapısının ilişkilendirme çalışmalarını nasıl yanıltabileceği. Birleşme (koalesan) kuramı, bu sayfadaki modelleri zamanda geriye doğru okur."
    ],
    "topics": [
      "Wright–Fisher ve Moran modelleri",
      "Difüzyon yaklaşımı ve Kimura formülleri",
      "Koalesan kuramı",
      "F istatistikleri ve popülasyon yapısı",
      "Nötr kuram ve moleküler saat",
      "Mutasyon–seçilim dengesi ve genetik yük"
    ]
  },
  "quiz": [
    {
      "question": "N = 50 bireylik popülasyonlarda beklenen heterozigotluk yaklaşık 100 kuşakta başlangıcın %37'sine iniyor. N = 500 olsaydı aynı düşüş yaklaşık kaç kuşak sürerdi?",
      "options": [
        "100 kuşak",
        "Yaklaşık 316 kuşak",
        "1000 kuşak",
        "10 000 kuşak"
      ],
      "answer": 2,
      "explanation": "Heterozigotluk her kuşak 1/(2N) oranında azalır; H ≈ H₀e<sup>−t/(2N)</sup> olduğundan e⁻¹ eşiğine t = 2N kuşakta varılır. N on katına çıkınca süre de on katına çıkar: 1000 kuşak. Sayfanın <kbd>Büyük (N = 500)</kbd> düğmesi H(1000)/H₀ için 0,373 ölçer, kuram 0,368."
    },
    {
      "question": "Rastgele eşleşen iki grupta da Aa payı %32. Birinde AA payı %4, ötekinde %64. İkinci grupta a alelinin payı kaçtır?",
      "options": [
        "%16",
        "%20",
        "%32",
        "%80"
      ],
      "answer": 1,
      "explanation": "Kalan %4 aa’dır. a kopyalarının payı 0,04 + 0,32/2 = 0,20 olur."
    },
    {
      "question": "Ada modelinde N = 50 ve m = 0,01 iken dengedeki F<sub>ST</sub> yaklaşık 0,33. Her demeyi N = 500'e büyütüp göç oranını m = 0,001'e indirirsen F<sub>ST</sub> yaklaşık ne olur?",
      "options": [
        "Yaklaşık 0,033",
        "Yaklaşık 0,33",
        "Yaklaşık 0,83",
        "Göç çok azaldığı için 1'e gider"
      ],
      "answer": 1,
      "explanation": "Dengede F<sub>ST</sub> ≈ 1/(1 + 4Nm) ve Nm iki durumda da 0,5'tir: 1/(1 + 2) ≈ 0,33. Büyük demede sürüklenme zayıflar, göç oranı da aynı oranda düşer; belirleyici olan kuşak başına göçmen sayısıdır."
    }
  ],
  "next": [
    {
      "href": "genetik-caprazlama.html",
      "title": "Genetik Çaprazlama: Mendel Oranları, Ki-Kare ve Bağlı Genler",
      "why": "Popülasyon genetiğinin üstüne kurulduğu Mendel kuralları: tek bir ailenin oranları, ki-kare testi, X'e bağlı genler ve bağlı genlerden harita."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Seçilimi niteliksel olarak işler ve tek lokuslu modelin eğrilerini biberli güvenin 2001–2007 gerçek verisiyle karşılaştırır."
    },
    {
      "href": "rastgele-yuruyus.html",
      "title": "Rastgele Yürüyüş: √N Yasası, Difüzyon ve Geri Dönüş",
      "why": "Sürüklenmenin matematiği: emici sınırlar ve kumarbazın iflası, yani bir alelin kaybolma ya da sabitlenme olasılığının aynı hesabı."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "HW uygunluk testinin istatistiksel temeli: p-değeri, I. tür hata ve güven aralıkları."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia: Hardy–Weinberg principle",
      "url": "https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle",
      "note": "Yule, Punnett ve Hardy, Weinberg 1908, 1943'te Stern; Ford 1971 kaplan güvesi sayımı ve χ² = 0,83."
    },
    {
      "title": "Wikipedia: Modern synthesis (20th century)",
      "url": "https://en.wikipedia.org/wiki/Modern_synthesis_(20th_century)",
      "note": "Fisher 1918 ve 1930, Haldane'nin 1920'lerdeki makaleleri, Wright 1932, Huxley 1942."
    },
    {
      "title": "Wikipedia: Neutral theory of molecular evolution",
      "url": "https://en.wikipedia.org/wiki/Neutral_theory_of_molecular_evolution",
      "note": "Kimura 1968, King ve Jukes 1969; kuramın seçilimle ilişkisi."
    },
    {
      "title": "Wikipedia: Anthony C. Allison",
      "url": "https://en.wikipedia.org/wiki/Anthony_C._Allison",
      "note": "Kenya 1949 gözlemi ve 1954 yayınları: orak hücre özelliği ve sıtmaya karşı direnç."
    },
    {
      "title": "NHGRI Talking Glossary: Race",
      "url": "https://www.genome.gov/genetics-glossary/Race",
      "note": "Irk bir toplumsal yapı olarak; kendi beyanına dayalı gruplar içindeki çeşitlilik gruplar arasındakinden fazla."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "0,2’den 0,8’e": {
      "at": 500,
      "question": "Sarı alanların her biri karenin dörtte biriyken ortadaki çubuk niçin iki kat uzun?",
      "description": "p = q = 0,5. AA ve aa %25’er, Aa %50. İki sarı alan eşit."
    },
    "0,2’den 0,5’e": {
      "at": 500,
      "question": "Beyaz çizgiden bu yana iki sarı dikdörtgenin uzun kenarları kısaldı. Toplam alanın yine de büyümesini hangi kenarlardaki değişim açıklıyor?",
      "description": "p = 0,35 ve q = 0,65. İki sarı alan toplam %45,5, ilk pay %32."
    }
  }
};
