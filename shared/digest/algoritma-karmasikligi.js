window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["algoritma-karmasikligi"] = {
  "slug": "algoritma-karmasikligi",
  "title": "Algoritma Karmaşıklığı: Büyüme, NP ve Yaklaşık Çözümler",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir sandviçin içini seçerken kaç karar verirsin? Her tarifi menüye yazınca iş yükünün nasıl büyüdüğünü hesapla. Bir malzemeyi zorunlu tutup tahminini sına.",
  "hook": "Büfeye bir malzeme daha gelince sandviç menüsü neden iki katına çıkıyor? Peynir ve domatesle dört seçeneğin var. Ekmeği sade bırakabilir, tek bir malzeme koyabilir ya da ikisini de kullanabilirsin. Şimdi her sandviçin bir de zeytinlisini düşün.",
  "predict": "Son malzemeyi seçmeden önce kaç tarifin var? Bu malzemeyi de seçime açınca kaç tarifin olacak?",
  "transfer": {
    "prompt": "Bir kulüp gezisine yedi kişi kayıt yaptırdı. Herkes geziye gelmekte serbest. Sonra iki kişi kesin geleceğini söylüyor. Gelebilecek farklı grupların sayısı nasıl değişir? İlk sayımda kimsenin gelmediği durumu da say.",
    "answer": "Başta yedi ayrı karar vardı, 2⁷ = 128 grup mümkündü. İki kişinin yeri kesinleşince yalnız beş kişi için karar verirsin. Bu da 2⁵ = 32 grup eder. İki kararı sabitlemek sayıyı iki kez yarıya indirdi."
  },
  "bigIdea": "Bir siparişi okurken her malzemeye bir kez bakarsın. Menüyü yazarken her farklı tarif için bir satır açarsın. Algoritma karmaşıklığı, girdi büyüdükçe bu işlerin her biri için kaç adım gerekeceğini anlatır.",
  "story": [
    "Dört eşyayı masaya koy. Her birini çantana alabilir ya da bırakabilirsin. Geriye dönüp aynı kararı yeniden vermemek için eşyaları soldan sağa say ve seçtiklerini 1, bıraktıklarını 0 ile işaretle. 1011 yazdıysan ikinci eşyayı masada bıraktın. Bir arkadaşın beşinci bir eşya getiriyor. İlk dört kararın hiçbirini değiştirmeden hem 10110 hem de 10111 yazabilirsin. Bütün eski listelere aynı işlemi uygularsan 16 olasılıktan 32’ye çıkarsın.",
    "Soruyu matematiksel olarak sorulabilir kılan dil 1965'te kuruldu. Juris Hartmanis ve Richard Stearns, <em>On the Computational Complexity of Algorithms</em> makalesinde çok şeritli Turing makinesi üzerinde zaman karmaşıklığını tanımladı ve zaman hiyerarşi teoremini kanıtladı: bir makineye belirgin biçimde daha çok zaman verirsen, gerçekten daha çok problem çözebilir. İkisi bu çalışmayla 1993 Turing Ödülü'nü paylaştı. Aynı yıl Alan Cobham ve Jack Edmonds (<em>Paths, Trees, and Flowers</em>) ayrı makalelerde ‘iyi’ algoritmayı, adım sayısı girdi boyutunun bir polinomuyla sınırlı olan algoritma diye önerdi. Bu sınıf bugün <strong>P</strong> adını taşır. Polinomun ‘pratik’ demek olduğu bir teorem değil, bir uzlaşmadır: n¹⁰⁰ adım süren bir algoritma da P'dedir.",
    "Kırılma noktası 1971'de geldi. Stephen Cook, yeni kurulan ACM Hesaplama Kuramı Sempozyumu'nun (STOC) üçüncüsünde sunduğu <em>The complexity of theorem proving procedures</em> makalesinde, NP'deki her problemin doyurulabilirlik problemine (SAT) polinom zamanda indirgenebildiğini gösterdi. Sovyetler Birliği'nde Leonid Levin aynı fikre bağımsız olarak ulaşmış, sonuçlarını konuşmalarında anlatmıştı; <em>Evrensel arama problemleri</em> makalesi 1973'te yayımlandı ve altı ‘evrensel’ arama problemi içeriyordu. Arada, 1972'de Richard Karp <em>Reducibility among combinatorial problems</em> makalesinde SAT'tan başlayan indirgemelerle 21 problemin NP-tam olduğunu gösterdi: klik, köşe örtüsü, Hamilton devresi, kromatik sayı, sırt çantası, en fazla 3 literallı tümcelerle doyurulabilirlik ve ötekiler. Karp'ın kullandığı çoka-bir polinom indirgeme bugün onun adıyla, ‘Karp indirgemesi’ diye anılır. Cook 1982'de, Karp 1985'te Turing Ödülü aldı; iki ödülün gerekçesinde de NP-tamlık kuramı yer alır.",
    "24 Mayıs 2000'de Clay Matematik Enstitüsü, Paris'teki Collège de France'ta yedi Milenyum Problemi'ni duyurdu ve her biri için 1 milyon dolar ayırdı. Bugüne dek yalnız biri, Poincaré Sanısı çözüldü; P ve NP listede hâlâ ‘çözülmemiş’ olarak durur. William Gasarch'ın araştırmacılar arasında yaptığı anketlerde P ≠ NP diyenlerin payı 2001'de yüzde 61, 2011'de yüzde 83, 2018'de yüzde 88'di. Ama bir inanç ne kadar yaygın olursa olsun kanıt değildir: P = NP de, P ≠ NP de bugün kanıtlanmış değildir."
  ],
  "core": [
    {
      "heading": "İşlem olarak neyi sayıyorsun?",
      "body": "Malzeme sayısını <strong>n</strong> harfiyle gösterelim. Bir siparişte dört kutu varsa dört, beş kutu varsa beş işaret okursun. Bu <strong>doğrusal</strong> bir artış. Malzeme sayısı ikiye katlanırsa okuduğun işaret sayısı da ikiye katlanır.",
      "formula": "n² = 30·n·log₂ n ⇔ n = 30·log₂ n ⇒ n* ≈ 236,59",
      "formulaNote": "Sabiti 30 yerine 300 yapsan kök n ≈ 3 536'ya, yaklaşık on beş kat sağa kayar; ama n² sonunda yine kaybeder.",
      "more": "Küçük bir listede daha az işlem yapan yöntem hep önde kalır mı?",
      "further": [
        "Bir yöntem n², öteki 30n log₂ n işlem yapsın. n = 8 için ilki 64, ikincisi 720 işlem yapar. n = 1024 olduğunda ilk yöntem 1.048.576, ikincisi 307.200 işlem yapar. Küçük örnekte kazanan değişebilir. Büyüme sınıfı, büyük girdilerde hangi terimin ağır basacağını anlatır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Menüye kaç satır yazarsın?",
      "body": "İlk serbest seçim sade ekmeğin yanına bir tarif ekler. İkincisi bu iki tarifin her birine bir eş ekler. Her kararda satır sayısı ikiyle çarpılır. Bu <strong>üstel</strong> artışı n karar için 2ⁿ diye yazarız.",
      "formula": "c₁·g(n) ≤ T(n) ≤ c₂·g(n), her n ≥ n₀ için ⇒ T ∈ Θ(g)",
      "formulaNote": "c₁, c₂ &gt; 0 sabittir ve n'ye bağlı olamaz; n₀ ise ‘yeterince büyük’ ifadesinin kesin hâlidir.",
      "more": "Büyüme hızını alt ve üst sınırlarla göster",
      "further": [
        "Bir büyüme karşılaştırmasında T(n) saydığın işlem, g(n) kıyas için seçtiğin işlev olsun. Yeterince büyük n değerlerinde T(n) hep g(n) işlevinin sabit bir katının altında kalıyorsa O üst sınırını elde edersin. Ω aynı fikri aşağıdan uygular. İki sınır da geçerliyse büyüme sınıfını Θ ile yazarsın. Örneğin menüde satır başına üç baskı adımı ve başta beş hazırlık adımı olsun. 3 × 2ⁿ + 5 sayısı her n ≥ 0 için 3 × 2ⁿ ile 8 × 2ⁿ arasındadır. İki sabit çarpan büyümenin üstel olduğunu görmene yeter.",
        "Satırın içindeki her işareti tek tek basmak istersen işlem birimini değiştirmiş olursun. n kutulu 2ⁿ satırda n × 2ⁿ işaret basman gerekir.",
        "<strong>Tanığı elle bul: 3n² + 20n + 500 ∈ Θ(n²)</strong>",
        "Bir yöntemin maliyeti 3n² + 20n + 500. Bu sayı hangi pozitif tam sayıdan itibaren hep 3n² ile 4n² arasında kalır? Üst katsayıyı 3’e yaklaştırdığında gereken başlangıç nasıl değişir?",
        "Alt sınır: 20n + 500 &gt; 0 olduğundan her n ≥ 1 için T(n) ≥ 3n² (adım). Demek ki c₁ = 3 ile n₀ = 1 yeter.",
        "Üst sınır: 3n² + 20n + 500 ≤ 4n² ⇔ n² − 20n − 500 ≥ 0. Kökler n = 10 ± √600; √600 ≈ 24,49, yani pozitif kök ≈ 34,49. Eşitsizlik n ≥ 34,49 için sağlanır, en küçük tam sayı n₀ = 35.",
        "Sınırda dene: n = 34 için T = 3·1 156 + 680 + 500 = 4 648 adım, 4n² = 4 624; sınır bozulur. n = 35 için T = 3 675 + 700 + 500 = 4 875 ≤ 4n² = 4 900; sağlanır.",
        "Ölçekle: c₂ = 3 + ε için koşul ε·n² ≥ 20n + 500 olur ve n₀ yaklaşık 20/ε'dur. ε = 0,1 için 223, ε = 0,01 için 2 025, ε = 0,0001 için 200 025 çıkar. c₂ = 3'te ise 3n² + 20n + 500 ≤ 3n² hiçbir n için doğru değildir: oran T/n² yukarıdan 3'e yaklaşır ama hep 3'ün üstündedir.",
        "Sayfada dene: 01 · Büyüme sınıfları sekmesindeki tanık bölümünde T(n) ve g(n) varsayılan çifttir. Alt sabit c₁ = 3, üst sabit c₂ = 4 iken üst n₀ 35, alt n₀ 1, oran n = 10⁶'da 3,00002, limit ‘alt 3 · üst 3’, karar Θ. Üst sabiti 3 yapınca üst n₀ ‘Yok’ olur; 3,01 yazınca 2 025."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Siparişi kontrol etmek",
      "body": "Bir öğrenci tam 30 liralık ek malzeme istedi. Bir tarif önerirse seçtiği malzemelerin fiyatlarını toplar ve 30 ile karşılaştırırsın. Bir öneri gelmezse sırayla tarifleri deneyebilirsin. Tutarı bulduğun anda durabilirsin.",
      "formula": "doğrulama: n + 1 adım &nbsp;·&nbsp; kaba kuvvet: en çok 2ⁿ aday",
      "formulaNote": "NP, ‘polinom olmayan’ demek değildir; ‘deterministik olmayan polinom zaman’ın kısaltmasıdır.",
      "more": "Bir çözüm önerisini kontrol etmek P ve NP ile nasıl ilişkili?",
      "further": [
        "<strong>P</strong>, girdi uzunluğunun bir polinomu kadar adımda karar verilebilen problemlerdir. <strong>NP</strong> ise ‘evet’ cevabı için kısa bir <strong>sertifikanın</strong> (önerilen alt küme, önerilen atama) polinom zamanda doğrulanabildiği problemlerdir. Alt küme toplamında sertifikayı doğrulamak n bit okuyup bir karşılaştırma yapmaktır, n + 1 adım; kaba kuvvet ise en kötü durumda 2ⁿ alt kümeyi dener. Her P problemi NP'dedir (sertifikaya bakmadan çöz, sonra kabul et), yani P ⊆ NP. Tersinin doğru olup olmadığı bilinmiyor. Dikkat: kaba kuvvetin 2ⁿ ile büyüdüğünü ölçmek, daha akıllı bir yöntemin olmadığını göstermez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hangi kararlar birbirine bağlı?",
      "body": "“Domates alırsan peynir de almalısın” kuralı gelsin. Domatesi tek başına içeren tarif elenir. Artık kutuları birbirinden bağımsız dolduramazsın. Önce neyin geçerli sayılacağını yaz, sonra saymaya başla.",
      "formula": "φ doyurulabilir ⇔ α(G) = m &nbsp;·&nbsp; |E| ≤ 3m + 9m(m − 1)/2",
      "formulaNote": "Yön önemlidir: bilinen zor problemi (3-SAT) yeni probleme indirgemek, yeni problemin en az o kadar zor olduğunu gösterir.",
      "more": "Birbiriyle çelişen seçimleri bir çizgeye aktar",
      "further": [
        "m tümceli bir 3-CNF formülü φ verilsin. Her tümce için üç düğümlü bir üçgen kur; düğümler tümcenin literalleridir. Ayrıca her xᵢ düğümünü her ¬xᵢ düğümüne bağla. Bu çizgede m büyüklüğünde bir <strong>bağımsız küme</strong> (aralarında kenar olmayan düğümler) ancak ve ancak φ doyurulabilirse vardır. İleri yön: doyuran atamada her tümceden bir doğru literal seç; aynı üçgenden iki düğüm alınmaz, xᵢ ile ¬xᵢ ikisi birden doğru olamaz. Geri yön: m büyüklüğündeki bir küme her üçgenden tam bir düğüm alır ve çelişen çift içermez; seçilen literalleri doğru yapmak formülü doyurur. Çizge polinom boyutludur; bağımsız küme NP'de olduğu için de <strong>NP-tamdır</strong>."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hesabın sınırını söyle",
      "body": "Bir taramada ilk satırın tutması mümkün. Hiçbir tarif tutmazsa bütün satırlara bakarsın. Bu son sayı, kullandığın tarama için <strong>en kötü durumu</strong> verir. Bir başka yöntem için aynı sınırı ayrıca göstermek gerekir.",
      "formula": "|M| ≤ OPT ≤ 2|M| ⇒ 2|M| / OPT ≤ 2",
      "formulaNote": "Bu yöntem Fanica Gavril ve Mihalis Yannakakis'e atfedilir; sabit bir oran olarak 2'den iyisi bilinmiyor.",
      "more": "Yaklaşık bir çözüm ne kadar sapabilir?",
      "further": [
        "Köşe örtüsü, her kenarın en az bir ucunu içeren düğüm kümesidir; en küçüğünü bulmak NP-zordur. Kenarları sırayla tara, iki ucu da boş olanı eşleşmeye al: elde ettiğin maksimal eşleşme M'nin kenarları ortak uç paylaşmaz. Her örtü her M kenarından en az bir uç içermek zorunda olduğundan |M| ≤ OPT. M maksimal olduğu için de M'nin 2|M| ucu bir örtüdür: hiçbir kenar iki ucu da dışarıda kalarak eşleşmeden kaçamaz. Sonuç her çizgede geçerli bir garantidir: 2|M| ≤ 2·OPT. Gezgin satıcıdaki en yakın komşu ya da 2-opt gibi <strong>sezgiseller</strong> ise çoğu örnekte iyi sonuç verse de böyle bir garanti taşımaz."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Büfede saydığın tariflerle <strong>P ve NP</strong> bölümünde denenen adayları karşılaştır. Her seferinde listenin sonuna ulaştın mı? Ardından <a href=\"#iki-algoritma\">iki yöntemin işlem sayılarını</a> küçük ve büyük listelerde karşılaştır. İndirgeme ve yaklaşık çözüm deneylerinde yeni bir koşulun geçerli sonuçları nasıl değiştirdiğine bak.",
    "experiments": [
      {
        "title": "Sabit mi, sınıf mı?",
        "predict": "Her tarif bir işlem sürüyorsa büfedeki bütün tarifleri bir saniyede tarayabilmek için kaç malzemeyle sınırlı kalırsın? Bilgisayarın hızını bin katına çıkarmak aynı sürede kaç ek malzemeye izin verir?",
        "do": "Büyüme sınıfları bölümünde bütçe tablosunun 2ⁿ satırını bul. Makine hızını saniyede bir milyar işlemden bir trilyon işleme çıkar. Her iki hızda da bir saniye ve bir yıl için en büyük n değerlerini oku.",
        "observe": "Bir saniyede ilk makine en çok 29, ikinci makine 39 malzemenin bütün tariflerini tarayabiliyor. Süreyi bir yıla çıkarınca bu sınırlar 54 ve 64 oluyor.",
        "explain": "Bir malzeme daha eklemek taramayı iki katına çıkarıyor. Dokuz malzeme 512 kat, on malzeme 1.024 kat iş demek. İlk makine 29 malzemeyi taramak için bir saniyenin yalnızca bir kısmını kullanıyor. Bu küçük pay sayesinde 2³⁹ işlem, saniyede bir trilyon işlem yapan makinenin bir saniyelik bütçesine sığıyor."
      },
      {
        "title": "Bulmak ile doğrulamak",
        "predict": "Dört malzemeden beşe geçtiğinde bütün tarifleri denemen gerekirse kaç adaya bakarsın? Tek bir önerinin tutarını denetlemek kaç adım ister?",
        "do": "P ve NP bölümünde Alt küme toplamı seçiliyken 4 bit ve 5 bit düğmelerini sırayla dene. En kötü durum sayısını, denenen adayları ve doğrulama adımlarını bul.",
        "observe": "En kötü durumda önce 16, sonra 32 aday var. Çözüm bulunduğunda bu atölyenin doğrulayıcısı dört öğe için beş, beş öğe için altı adım sayıyor.",
        "explain": "Doğrulayıcı her konuma bir kez bakar ve sonuçla hedefi karşılaştırır. Taramanın bütün adayları gezmesi gerekebilir. Bu karşılaştırma yalnızca bu iki yöntemin nasıl çalıştığını gösterir."
      },
      {
        "title": "Çözümsüz bir formülün çizgesi",
        "predict": "Üçgenler birer koşulu temsil ediyor. Her üçgenden bir nokta seçmek istiyorsun. Seçtiklerin arasında çelişki varsa hepsini birden tutabilir misin?",
        "do": "03 · İndirgeme sekmesinde önce varsayılanı oku (n = 4, m = 5, tohum 7). Sonra ‘Çözümsüz’, ardından ‘Tek çözümlü’ düğmesine bas; ‘Gösterilen küme’ menüsünü ‘Kaba kuvvetin bulduğu en büyük küme’ye alarak çizimdeki kümeyi karşılaştır.",
        "observe": "Varsayılan: 15 düğüm · 23 kenar, formül doyurulabilir (6 / 16 atama), α = 5 = m, ‘Atama → küme’ ‘Bağımsız, boyut 5’, ‘Küme → atama’ ‘Formülü doyurur’. Çözümsüz: 24 düğüm · 72 kenar (üçgen kenarı 24, çelişki kenarı 48), ‘Hayır’ (16 / 16), α = 7 &lt; k = 8. Tek çözümlü: 21 düğüm · 57 kenar, α = 7 = m. 200 formüllük toplu sınama her durumda 200 / 200.",
        "explain": "8 tümcenin her değişkende 4'ü xᵢ, 4'ü ¬xᵢ içerir: değişken başına 4 × 4 = 16, üç değişkende 48 çelişki kenarı. Tek çözümlüde 7 tümce 4'e 3 bölünür: 3 × 12 = 36. Doyurulamayan formülde hangi literalleri seçersen seç bir üçgen boş kalır; α'nın m'ye ulaşamaması, formülün doyurulamamasının çizgedeki yüzüdür."
      },
      {
        "title": "Garanti ile şans",
        "predict": "Sekiz şehirde her duraktan en yakın komşuya gitmeyi seçtin. İki bağlantıyı yeniden düzenlemek rotayı kısaltırsa en kısa turu bulduğuna karar verebilir misin?",
        "do": "04 · Yaklaşık çözümler sekmesinde varsayılanı oku (n = 8, tohum 6). Sezgisel yöntemi ‘En yakın komşu + 2-opt’ yap. Aşağıdaki köşe örtüsü bölümünde varsayılanı (n = 10, p = 0,3, tohum 1) oku, sonra ‘Seyrek: p = 0,1’ düğmesine bas.",
        "observe": "En kısa tur (Held–Karp) 2,8594 birim, en yakın komşu 3,5379 birim, oran 1,2373 (23,73 %); 2-opt ile oran 1,0415 (6 hamle). Held–Karp 1 351 geçiş sayar, kuramla aynı; tek tek denenecek tur sayısı (n − 1)!/2 = 2 520. 200 örnekte en yakın komşu ort. 1,081 · en çok 1,365, 2-opt ort. 1,005 · en çok 1,086 ve en kısa turu 167 / 200 örnekte bulur. Köşe örtüsünde |M| = 4, 2|M| = 8, OPT = 4: oran tam 2. 200 çizgede en büyük oran 2, ortalama 1,587; seyrek çizgelerde ortalama 1,902.",
        "explain": "Köşe örtüsündeki 2, ölçülen bir şey değil kanıtlanmış bir sınırdır: oran ona değer ama onu hiç aşamaz. En yakın komşu ve 2-opt'un iyi görünmesi ise düzgün dağılmış küçük örneklerin ölçümüdür; sayfanın da belirttiği gibi en yakın komşunun oranı üçgen eşitsizliğine uyan örneklerde bile log n ile büyüyebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Bin kat hızın karşılığı",
      "body": "Her yeni bit iş yükünü ikiye katlıyorsa dokuz bit 512 kat, on bit 1.024 kat yük getirir. Tam bin kat hızla, bütçesini zaten bütünüyle kullanan bir aramaya en fazla dokuz tam bit daha ekleyebilirsin."
    },
    {
      "title": "Gödel'in mektubu",
      "body": "Cook'un makalesinden on beş yıl önce, 1956'da Kurt Gödel John von Neumann'a yazdığı mektupta, kanıt aramanın kanıt uzunluğuyla doğrusal ya da karesel zamanda yapılıp yapılamayacağını sordu. Cevap evet olsaydı, matematikçinin işinin büyük kısmı makineye devredilebilirdi."
    },
    {
      "title": "Yedi problemden biri, bir milyon dolar",
      "body": "Clay Matematik Enstitüsü'nün 24 Mayıs 2000'de Paris'te duyurduğu yedi Milenyum Problemi'nin her biri için 1 milyon dolar ayrıldı. Bugüne dek yalnız Poincaré Sanısı çözüldü. P ve NP, araştırmacıların yüzde 88'inin (Gasarch, 2018) P ≠ NP diye düşünmesine rağmen hâlâ açık."
    }
  ],
  "worked": {
    "title": "Dört malzeme, iki ayrı iş",
    "prompt": "Tezgâhta sırayla peynir, domates, zeytin ve marul var. Bir öğrenci 1011 yazdı. Siparişi okumak için kaç işarete bakarsın? Olası her siparişi bir kez yazan menü kaç satır olur?",
    "steps": [
      "Kutuları soldan sağa oku. Öğrenci peynir, zeytin ve marul istiyor. Domatesi istemediğini öğrenmek için 0 yazan kutuya da baktın.",
      "Bir siparişte dört işaret okudun. Sırada menünün tamamı var. Boş ekmeği tek bir başlangıç tarifi say.",
      "Peynirle iki, domatesle dört, zeytinle sekiz tarifin olur. Her adımda eski tarifleri korur, her biri için yeni malzemeyi içeren bir tarif daha eklersin.",
      "Marulu eklemeden önce 101 satırını bul. Marulsuz hâli 1010, marullu hâli 1011. Sekiz satırın her birinden böyle iki tarif çıkar."
    ],
    "result": "Tek siparişte dört işaret okudun. Menüde 8 × 2 = 16 satır var. Sade ekmek de 0000 satırıyla bu sayıya dâhil."
  },
  "misconceptions": [
    {
      "myth": "Menüde 32 tarif varsa her tarama 32 adım sürer.",
      "truth": "Bütün tarifleri tek tek denersen 32 adaya bakarsın. İlk eşleşmede duruyorsan daha az aday deneyebilirsin. Üstelik her adayı sınamak da birden fazla işlem gerektirebilir."
    },
    {
      "myth": "Beş kutulu her menüde 32 farklı seçim vardır.",
      "truth": "Kutuların beşinde de serbestçe 0 ya da 1 seçebilmelisin. Bir malzeme zorunluysa o kutu hep 1 kalır. Dört serbest seçimle 16 tarif elde edersin."
    },
    {
      "myth": "Alt küme toplamının n·(T + 1) hücrelik tablosu polinomdur; demek ki problem P'dedir.",
      "truth": "Tablo T ile büyür; T ise yaklaşık log₂ T bitle yazılır. Girdi uzunluğuna göre bu üsteldir: algoritma <strong>sözde polinomdur</strong>. Sayfanın varsayılan örneğinde T yaklaşık 19 bit, tablo 5 242 064 hücre; kaba kuvvetin denediği 30 260 adaydan çok daha fazla."
    },
    {
      "myth": "Bir sezgisel yöntem denediğim örneklerde hep iyi çıktıysa garantilidir.",
      "truth": "Ölçüm garanti değildir. Sayfada 2-opt 200 örneğin 167'sinde en kısa turu bulur ama 33'ünde bulamaz; en yakın komşunun oranı ise uygun seçilmiş örneklerde log n ile büyüyebilir. Köşe örtüsündeki 2 katı ise her çizge için kanıtlanmış bir sınırdır."
    }
  ],
  "glossary": [
    {
      "term": "Asimptotik gösterim",
      "definition": "O (üst), Ω (alt) ve Θ (sıkı) sınırlarla bir maliyetin büyük n'deki büyüme biçimini, sabit çarpanları atarak anlatan dil."
    },
    {
      "term": "Tanık (c, n₀)",
      "definition": "Bir O ya da Ω iddiasını doğrulayan sabit ve eşik: her n ≥ n₀ için eşitsizliği sağlatan bir çift."
    },
    {
      "term": "P sınıfı",
      "definition": "Girdi uzunluğunun bir polinomu kadar adımda deterministik olarak karar verilebilen problemlerin sınıfı."
    },
    {
      "term": "NP ve sertifika",
      "definition": "‘Evet’ cevabı için polinom uzunlukta bir kanıtın (sertifikanın) polinom zamanda doğrulanabildiği problemlerin sınıfı."
    },
    {
      "term": "Polinom zamanlı indirgeme",
      "definition": "A'nın her örneğini, cevabı aynı kalacak biçimde B'nin bir örneğine polinom zamanda çeviren dönüşüm; B'nin en az A kadar zor olduğunu gösterir."
    },
    {
      "term": "NP-tam",
      "definition": "NP'de olan ve NP'deki her problemin kendisine polinom zamanda indirgenebildiği problem; SAT ilk örnektir (Cook 1971, Levin 1973)."
    },
    {
      "term": "Sözde polinom",
      "definition": "Çalışma süresi girdideki sayıların değeriyle polinom, ama bu sayıları yazan bit sayısıyla üstel olan algoritma."
    },
    {
      "term": "Yaklaşıklık oranı",
      "definition": "Bir algoritmanın bulduğu çözümün en iyi çözüme oranı için kanıtlanmış üst sınır; sezgisel yöntemlerde böyle bir sınır yoktur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede ‘O(n²)’ kabaca ‘n² kadar sürer’ demektir; üniversitede, önce <strong>Ayrık Matematik</strong>'te sonra <strong>Algoritma Analizi ve Tasarımı</strong> dersinde, c ve n₀ tanıklarıyla kanıtlanan bir önermeye dönüşür. Özyinelemeli algoritmalarda adım sayısı bir yineleme bağıntısıyla yazılır ve ana teorem gibi araçlarla çözülür; amorti analiz, uzun bir işlem dizisinin toplam maliyetini işlemlere paylaştırır. Dinamik programlama (bu sayfadaki Held–Karp ve alt küme toplamı tablosu) zamanı bellekle takas etmenin en temiz örneğidir.",
      "<strong>Hesaplama Kuramı</strong> dersinde (örneğin MIT'nin Michael Sipser'le verdiği 18.404J) P ve NP Turing makinesi üzerinde kesin olarak tanımlanır ve Cook–Levin teoremi kanıtlanır: deterministik olmayan bir makinenin bütün hesabı bir mantık formülüne kodlanır. Sonra sınıfların haritası genişler: co-NP, PSPACE, rastgele algoritmalar. Yaklaşık algoritmalar dersinde ise hangi oranın mümkün olduğu sorulur: köşe örtüsünde Dinur ve Safra (2005), P ≠ NP ise 1,3606'dan iyi bir oranın olmadığını gösterdi (bu alt sınır sonraki çalışmalarla biraz daha yükseltildi); Khot ve Regev'e (2008) göre Benzersiz Oyunlar Sanısı doğruysa her ε &gt; 0 için 2 − ε oranı da ulaşılmazdır, yani 2'den iyi hiçbir sabit oran yoktur. Bu sanı da kanıtlanmış değildir. Yöneylem araştırması ve kombinatoryal eniyileme de NP-zor problemleri pratikte çözmenin yollarını arar."
    ],
    "topics": [
      "Yineleme bağıntıları ve ana teorem",
      "Amorti analiz",
      "Dinamik programlama",
      "Cook–Levin teoremi",
      "co-NP ve PSPACE",
      "Yaklaşık algoritmalar",
      "Parametreli karmaşıklık"
    ]
  },
  "quiz": [
    {
      "question": "Bir pizzacı altı malzemeden birini her pizzada kullanıyor. Ötekiler isteğe bağlı. Her tarife bir satır ayırırsa, altı malzemelik bir siparişi okumak için kaç kutuya bakar ve menüye kaç satır yazar?",
      "options": [
        "5 kutu ve 6 satır",
        "6 kutu ve 64 satır",
        "6 kutu ve 32 satır",
        "6 kutu ve 12 satır"
      ],
      "answer": 2,
      "explanation": "Sipariş formunun altı kutusu var. Bunlardan biri her zaman dolu. Kalan beş kutu bağımsız seçilebildiği için menüde 2⁵ = 32 satır olur."
    },
    {
      "question": "On isteğe bağlı malzemenin fiyatlarıyla tam 40 lirayı bulmak istiyorsun. Tarama ikinci tarifte 40 lirayı bulup durdu. Bu gözlemden ne çıkarabilirsin?",
      "options": [
        "Bu sipariş için iki tarif denenmiş.",
        "Menüde yalnız iki tarif var.",
        "Her tutar iki denemede bulunur.",
        "En kötü durumda on deneme yeter."
      ],
      "answer": 0,
      "explanation": "Deneme sayısı bu kez ikide kaldı. Bu tarama, aranan tutarı veren hiçbir tarif yoksa 2¹⁰ = 1.024 adayın hepsine bakar."
    },
    {
      "question": "Menüdeki her tarif için bir satır basıyorsun. Dört serbest seçimden beşe geçince hem satır sayısı hem sayfadaki toplam 0 ve 1 sayısı iki katına çıkar mı?",
      "options": [
        "İkisi de iki katına çıkar.",
        "Satır sayısı iki, işaret sayısı iki buçuk katına çıkar.",
        "Yalnız işaret sayısı iki katına çıkar.",
        "Satır sayısı sabit kalır."
      ],
      "answer": 1,
      "explanation": "Önce 16 satırda 4’er işaret, toplam 64 işaret vardı. Şimdi 32 satırda 5’er işaret, toplam 160 işaret var. Hem satır sayısı hem satır uzunluğu değişti."
    }
  ],
  "next": [
    {
      "href": "algoritmalar.html",
      "title": "Algoritmalar: Adımları Say",
      "why": "Sıralama, arama ve çizge yöntemlerinde karşılaştırma ve yoklamaları tek tek say; büyüme sınıfını log–log eğiminden oku ve dinamik programlamayı adım adım izle."
    },
    {
      "href": "hesaplama-teorisi.html",
      "title": "Hesaplama Teorisi: Turing Makineleri, Lambda Hesabı ve Çözülemezlik",
      "why": "P ve NP'nin üzerine kurulduğu Turing makinesini kendin programla; sonra ‘ne kadar sürer?’ değil ‘hiç çözülebilir mi?’ sorusuna, durma problemine geç."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Boyama sekmesi kromatik sayıyı, Karp'ın listesindeki NP-tam problemlerden birini, 12 düğüme kadar geri izlemeyle hesaplar ve sınırlarla karşılaştırır."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · P versus NP problem",
      "url": "https://en.wikipedia.org/wiki/P_versus_NP_problem",
      "note": "Problemin tanımı, Gödel'in 1956 mektubu, Cook ve Levin, Clay ödülü ve Gasarch anketleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Cook–Levin theorem",
      "url": "https://en.wikipedia.org/wiki/Cook%E2%80%93Levin_theorem",
      "note": "SAT'ın NP-tamlığı; Cook'un 1971 STOC makalesi, Levin'in 1973 makalesi ve kanıtın taslağı (İngilizce)."
    },
    {
      "title": "Wikipedia · Karp's 21 NP-complete problems",
      "url": "https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems",
      "note": "Karp'ın 1972 makalesindeki 21 problem ve SAT'tan başlayan indirgemeler (İngilizce)."
    },
    {
      "title": "MIT OpenCourseWare · 18.404J Theory of Computation",
      "url": "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/",
      "note": "Michael Sipser'in hesaplanabilirlik ve karmaşıklık kuramı dersi: zaman ölçüleri, tamlık, hiyerarşi teoremleri (İngilizce, video ve notlar)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "5 bit": {
      "at": 480,
      "question": "Son kutuyu açmadan önce kaç tarif var? 1011 ile başlayan iki tarif nasıl ayrılacak?",
      "description": "İlk dört kutu 1011 yazıyor. On altı eski tarifin her birinde beşinci kutu için karar bekleniyor."
    },
    "4 bit": {
      "at": 480,
      "question": "Üç kutuda kaç tarif oluştu? 101 ile başlayan satırın sonuna hangi iki işareti ekleyebilirsin?",
      "description": "İlk üç kutuda 101 yazıyor. Sekiz tarifin her biri için dördüncü kutu henüz boş."
    }
  },
  "reading": {
    "question": "Büfeye bir malzeme daha gelince sandviç menüsü neden iki katına çıkıyor?",
    "intro": "Peynir ve domatesle dört seçeneğin var. Ekmeği sade bırakabilir, tek bir malzeme koyabilir ya da ikisini de kullanabilirsin. Şimdi her sandviçin bir de zeytinlisini düşün.",
    "lens": "Her malzemeye bir kutu ayır. Kutuya “yok” için 0, “var” için 1 yaz. Son kutu açılırken bir satırın nasıl iki satıra ayrıldığını izle.",
    "practice": "Menüdeki bir seçimi zorunlu tut",
    "takeaway": "Büfeye yeni bir malzeme geldiğinde her eski tarifin iki sürümü olur. Bu ancak malzemeyi eklemekte serbestsen geçerli. Bir programın iş yükünü hesaplarken önce hangi kararların serbest olduğunu, sonra programın bütün tarifleri mi yoksa yalnız bir siparişi mi incelediğini sor."
  }
};
