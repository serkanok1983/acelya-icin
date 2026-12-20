window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["levha-tektonigi"] = {
  "predict": "Hız seçimine göre iki sarı noktanın arası ne kadar açılır? Şeritlerin genişliği değiştiğinde renklerin sırası da değişir mi?",
  "transfer": {
    "prompt": "Bir gemi batıda 24 km, doğuda 36 km genişliğinde iki şerit buldu. Bunların aynı iki yön değişimi arasında oluştuğunu nasıl sınarsın? Eşleştirme doğruysa hangi hız karşılaştırmasını yapabilirsin?",
    "answer": "Komşu şeritlerin sırasını ve mümkünse sınırların bağımsız yaşlarını karşılaştırırım. İki kayıt aynı süreyi kapsıyorsa doğu tarafında ortalama uzaklaşma hızı batının 36/24 = 1,5 katıdır. İki hızın sayısal değerlerini bulmak için sürenin kendisini de bilmem gerekir."
  },
  "slug": "levha-tektonigi",
  "title": "Levha Tektoniği: Okyanus Tabanının Kayıt Bandı",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Deniz tabanındaki manyetik şeritlerin iki yanında aynı anı bul. Kayalar arasındaki uzaklıktan levhaların bir yılda kaç santimetre ayrıldığını hesapla.",
  "hook": "Okyanusun iki yakasından alınan kayaçlar, yılda birkaç santimetrelik hareketi nasıl ele verir? Bir araştırma gemisi okyanus ortasındaki uzun dağ sırasını aşıyor. İki yanda da manyetik ölçümlerde aynı desen var. Geminin geçtiği sırtın tam ortasında oluşmuş iki kaya parçasının peşine düş.",
  "bigIdea": "Bazalt soğurken o anki manyetik alanın yönünü kaydeder. Sırtın iki yanındaki şeritlerin sınırlarını eşleştirirsen aynı anda oluşmuş iki parça bulursun. Aralarındaki uzaklık, o zamandan beri biriken açılmayı gösterir.",
  "story": [
    "6 Ocak 1912'de meteorolog Alfred Wegener, Frankfurt'taki Senckenberg Müzesi'nde Jeoloji Derneği'nin önüne çıktı ve kıtaların yer değiştirdiğini savundu. 1915'te bu fikri <em>Die Entstehung der Kontinente und Ozeane</em> (Kıtaların ve Okyanusların Kökeni) kitabında topladı: kıyıların uyumu, iki yakadaki aynı fosiller ve kayaçlar. Ama itici bir mekanizma gösteremiyordu; kıtaların okyanus kabuğunu yararak ilerlediğini düşünüyordu ve yoğun, katı okyanus kabuğu buna izin vermezdi. Jeologlar fikri kuşkuyla karşıladı; Wegener onların gözünde bir yabancıydı. Wegener, Kasım 1930'da dördüncü Grönland seferinde 50 yaşında öldü; fikri ancak otuz yıl sonra, kanıt okyanusun dibinden gelince ana akıma girdi.",
    "O kanıtı ilk görenlerden biri bir haritacıydı. 1952'de Marie Tharp, <em>Atlantis</em> gemisinin yankı iskandili profillerini yan yana dizerken Orta Atlantik Sırtı'nın tepesinde V biçimli bir yarık vadisi fark etti: taban sanki iki yana çekiliyordu. Çalışma arkadaşı Bruce Heezen, kıtaların kaymasını destekleyen bu yorumu önce \"kız lafı\" diye geçiştirdi; ancak Howard Foster'ın deprem merkezleri haritası tam o vadinin üstüne oturunca ikna oldu. Tharp ve Heezen 1957'de Kuzey Atlantik'in ilk fizyografik haritasını yayımladı. Aynı yıllarda Harry Hess de İkinci Dünya Savaşı'nda komuta ettiği USS <em>Cape Johnson</em>'ın yankı iskandilini Pasifik geçişlerinde hep açık tutmuş, binlerce kilometrelik derinlik profili toplamıştı. 1960'ta yazdığı ve 1962'de <em>History of Ocean Basins</em> adıyla yayımlanan çalışmasında tabanın sırtta oluşup iki yana yayıldığını öne sürdü; Robert Dietz de 1961'de <em>Nature</em>'da aynı fikri \"deniz tabanının yayılması\" adıyla yazmıştı.",
    "Hipotezi sınanabilir yapan, manyetizmaydı. Eylül 1963'te Frederick Vine ve hocası Drummond Matthews <em>Nature</em>'da şunu söylediler: sırtta soğuyan lav o anki yer manyetik alanını dondurur; alan zaman zaman ters döndüğü için yayılan taban sırta paralel, iki yanda ayna simetrik şeritler taşımalıdır. Lawrence Morley aynı fikre bağımsız olarak varmıştı, ama <em>Nature</em>'a (Şubat 1963) ve <em>Journal of Geophysical Research</em>'e (Nisan 1963) yazdığı mektupların ikisi de geri çevrilmişti. Bugün fikir üçünün adıyla, Vine–Matthews–Morley hipotezi olarak anılır. J. Tuzo Wilson 1963'te Hawaii adalarını, sabit bir sıcak bölgenin üstünden geçen levhanın bıraktığı iz olarak açıkladı; 1965'te de sırt parçalarını birbirine bağlayan, kayma yönü beklenenin tersi olan <strong>dönüşüm faylarını</strong> tanımladı. Dağların altındaki köklerin hikâyesi ise daha eskidir: 1855'te George Airy ve John Henry Pratt, şakulün dağlara beklenenden az sapmasını iki farklı izostazi modeliyle açıklamıştı."
  ],
  "core": [
    {
      "heading": "Sırtın ortasında ne olur?",
      "formula": "t = |x|/u · 1 mm/yıl = 1 km/Ma",
      "formulaNote": "u yarı hızdır; tam açılma hızı 2u. 250 km uzaktaki 20 milyon yıllık taban u = 12.5 mm/yıl demektir.",
      "body": "Yerkürenin sert dış bölümü, birbirine göre hareket eden büyük parçalara ayrılır. Bu parçaların her biri bir <strong>levha</strong>dır. İki levha ayrılırken okyanus sırtı boyunca yükselen magma soğur ve yeni kabuk oluşturur. Önceki kabuk iki yana taşınır.",
      "more": "Sırt boyunca hız değişirse yaş hesabı",
      "further": [
        "Sırtta doğan taban, sabit u yarı hızıyla iki yana taşınırsa, eksenden |x| uzaklıktaki kayanın yaşı t = |x|/u'dur. Birimler burada şanslı bir rastlantıyla buluşur: 1 mm/yıl tam olarak 1 km/Ma'dır (milyon yılda bir kilometre). Bu yüzden yaşı uzaklığa karşı çizip bir doğru uydurursan eğim 1/u olur. İki kanadın toplam açılma hızı 2u'dur; Kuzey Atlantik'te bu yılda yaklaşık 25 mm, Pasifik'te 80–145 mm'dir. Sırtlar <strong>yavaş</strong> (40 mm/yılın altı) ve <strong>hızlı</strong> (90 mm/yılın üstü) diye ayrılır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bazaltta yön oku",
      "formula": "genişlik = Δt·u · ΔB(x) = (μ₀M/2π) Σ ±[θ(z₁) − θ(z₂)]",
      "formulaNote": "θ, gözlem noktasından blok kenarına bakan açıdır; normal bloklar artı, ters bloklar eksi anomali verir.",
      "body": "Bazalt yeterince soğuduğunda içindeki bazı mineraller Dünya’nın o sıradaki manyetik alanına göre mıknatıslanır. Alan zaman zaman tersine döner. Yeni kayalar o andan itibaren karşıt yönü kaydeder. Şekildeki renkler bu iki yönü ayırt etmeni sağlar.",
      "more": "Manyetik ölçü aleti derindeki şeritleri nasıl görür?",
      "further": [
        "Yer manyetik alanının yönü düzensiz aralıklarla ters döner; <strong>jeomanyetik kutup zaman ölçeği</strong> (burada GTS2020) bu dönemlerin tarihlerini verir: son 0.773 milyon yıl bugünkü gibi normal Brunhes kronudur, ondan önce çoğunlukla ters Matuyama gelir. Sırtta katılaşan bazalt, o anki alanı mıknatıslanma olarak saklar. Tabandaki her şeridin genişliği, kutup aralığının süresi çarpı yarı hızdır. Gemi ise mıknatıslı katmanın kilometrelerce üstündedir ve bir kaynağın alanı yaklaşık bu derinlik ölçeğinde yayılır: derinlikten dar şeritler profilde birbirine karışır. 32 bin yıllık Cobb Mountain olayı 25 mm/yıl hızda yalnız 0.80 km'dir ve 3 km derinlikten seçilemez. Bu yüzden hızı tek bir şeritten değil, bütün desenin ilintisinden okuruz: desen hızla gerilen bir cetvel gibidir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir renk yetmez",
      "formula": "u<sub>ters</sub> ≈ u·[1 − σ<sub>t</sub>²/var(t<sub>ölçülen</sub>)]",
      "formulaNote": "Sayfanın durum satırı bu oranı ve beklenen küçülmeyi yan yana yazar; σ_t = 0'da iki uydurma aynı hızı verir.",
      "body": "Bir şeridin karşılığını ararken iki tarafta da sırttan dışarı doğru oku. Aynı renk birçok kez tekrarlanır. Geniş bir şerit, iki dar şerit ve yeniden geniş bir şerit gibi bir diziyi eşleştirmek daha güvenilirdir. Yaşı bilinen bir yön değişimi ölçüye zaman kazandırır.",
      "more": "Ölçüm hatası hız kestirimine nasıl yansır?",
      "further": [
        "En küçük kareler (EKK) yöntemi bütün hatanın düşey eksende olduğunu varsayar. Uzaklık neredeyse kesin, yaş ise σ_t hatasıyla ölçülür. Yaşı uzaklığa karşı uydurursan hata doğru eksendedir ve eğim yansızdır. Tersini yapıp uzaklığı ölçülen yaşa karşı uydurursan, yatay eksendeki saçılma eğimi sıfıra doğru çeker: hız sistematik olarak düşük çıkar. Bu, ölçüm hatası yatay eksendeyken her regresyonda görülen <strong>seyrelme yanlılığıdır</strong> (regression dilution). Küçülme payı yaş hatasının varyansının, ölçülen yaşların toplam varyansına oranıdır; az örnekli, kısa bir yaş aralığında ve kaba yaş tayininde büyür."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir kanadı mı, ikisini mi ölçtün?",
      "formula": "d(t) = d₀ + c√t,  c = 2ρₘαT₁√(κ/π)/(ρₘ − ρ<sub>w</sub>)",
      "formulaNote": "Atlantik değerleriyle (T₁ = 1220 °C, ρₘ = 3300, ρ_w = 1000 kg/m³, α = 4·10⁻⁵ /°C) c = 397.0 m/√Ma; kaynakta ölçülen değer yaklaşık 390. Plaka modeli: d = 6400 − 3200·e^(−t/62.8) m.",
      "body": "Bir milyon yılda bir kilometre gitmek, yılda bir milimetre ilerlemek demektir. Tek bir kanatta uzaklığı yaşa bölersen o tarafın sırttan ortalama uzaklaşma hızını bulursun. İki kanadın hızlarını topladığında levhaların birbirinden hangi hızla ayrıldığını öğrenirsin.",
      "more": "Soğuyan tabanın derinliği de yaş verir mi?",
      "further": [
        "Taban sırtta sıcak doğar ve yukarıdan soğur. Isı iletiminde soğuyan katmanın kalınlığı √(κt) ile büyür (κ ≈ 8·10⁻⁷ m²/s; 20 Ma'da yaklaşık 22 km). Soğuyan kaya büzülür, yoğunlaşır ve mantonun üstünde izostatik olarak daha derine oturur. Sıcaklık profili ısı denkleminin erfc çözümüdür; sıcaklık eksiğini derinlik boyunca toplayıp α ile çarpınca çökme √t ile orantılı çıkar. Bu <strong>yarı uzay soğuma modeli</strong> genç tabanda iyi çalışır, ama yaklaşık 80 Ma'dan sonra gerçek taban beklenenden sığ kalır: levhanın tabanına alttan ısı geldiği için soğuma sonunda doyar. Parsons ve Sclater'ın <strong>plaka modeli</strong> bu doyumu üstel bir terimle yakalar. Derinlik yaşa bağlıdır, hıza değil: hızlı sırtta aynı yaş daha uzaktadır, bu yüzden profil daha geniş ve yumuşaktır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Genişlik tek başına hız vermez",
      "formula": "r = h·ρ<sub>c</sub>/(ρₘ − ρ<sub>c</sub>) · w(t) = w<sub>eq</sub>(1 − e<sup>−t/τ</sup>)",
      "formulaNote": "Bugünkü yükselme hızı kalan çökmenin τ'ya bölümüdür: dw/dt = (w_eq − w)/τ.",
      "body": "Bir kanatta geniş bir şerit görüyorsun. Aynı manyetik yön uzun süre korunmuş olabilir. O dönemde levha daha hızlı ilerlemiş de olabilir. İki açıklamayı ayırmak için şeridin iki sınırını da tarihlemeyi dene.",
      "more": "Dağ kökü ve buz yükü kabuğun yüksekliğini nasıl değiştirir?",
      "further": [
        "Yeterince derindeki bir <strong>dengelenme derinliğinde</strong> her sütunun birim alana düşen ağırlığı aynı olmalıdır; yoksa manto yavaşça akar. <strong>Airy</strong> modelinde kabuğun yoğunluğu sabittir ve yüksek bölge kalın bir kökle dengelenir: 2750 ve 3300 kg/m³ için her kilometre yükseklik 5 km kök ister. <strong>Pratt</strong> modelinde ise sütunların tabanı aynı derinliktedir, yüksek sütun daha hafiftir. Buz yükü kabuğu bastırır: tam dengede çökme H_iρ_i/ρₘ'dir. Buz kalkınca manto viskoz olduğu için yüzey hemen dönmez; en basit modelde kalan çökme üstel olarak, bir τ gevşeme süresiyle söner. Sayfadaki τ = 4000 yıl bir öğretim değeridir; gerçek geri sekme dalga boyuna bağlı birçok zaman ölçeği içerir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#iki-karot-atolyesi\">Sırttan aynı uzaklık, aynı yaş mı?</a> İki sondaj örneğinin yaşına karar ver. Ardından manyetik şeritlerle hız ölçmeyi dene. Ma bir milyon yılı, mm/yıl bir yılda alınan yolu milimetre cinsinden gösteriyor.",
    "experiments": [
      {
        "id": "deney-yas-mi-uzaklik-mi-dikey-eksende-olmali",
        "title": "Yaştaki hata hangi eksende?",
        "predict": "Yaş ölçümünde hata varsa grafikte eksenleri değiştirip eğimi ters çevirmek hızı aynı verir mi?",
        "do": "Yayılma hızı bölümünü sıfırla. Yaş tayini hatasını 1,50 Ma, en yaşlı örneği 10 Ma, örnek sayısını 60 yap. İki hız tahminini oku. Sonra hatayı sıfırla.",
        "observe": "Önce 14,42 ve 8,62 mm/yıl görüyorsun. Ölçüm hatası sıfırlanınca iki hesap da 12,50 mm/yıl veriyor.",
        "explain": "Yaşı yatay eksene koymak, yaştaki belirsizliği yok etmez. Ölçüm hatasını yalnız dikey yönde sayan bir yöntem, eksenleri değiştirince başka bir soruya yanıt verir."
      },
      {
        "id": "deney-derinlik-hiza-mi-bagli-yasa-mi",
        "title": "Aynı yaştaki taban nerede?",
        "predict": "Yayılmayı hızlandırırsan 20 milyon yıllık son örneğin sırta uzaklığı ve derinliği aynı oranda mı değişir?",
        "do": "Yayılma bölümünü sıfırla. Yavaş sırt ile Hızlı sırt seçeneklerinde kesitin uçlarını ve soğuma katsayısı c’yi karşılaştır.",
        "observe": "Tek kanattaki uzaklık 250 km’den 1400 km’ye çıkıyor. Katsayı ise yaklaşık 397’den 364’e iniyor.",
        "explain": "İki hazır ayar manto sıcaklığını da değiştiriyor. Uzaklık hıza bağlı. Aynı yaştaki derinliği karşılaştırmak için yalnızca hızı değiştirip sıcaklığı sabit tutmalısın."
      },
      {
        "id": "deney-asimetrik-sirt-ve-sirt-sicramasi",
        "title": "İki kanadı ayrı oku",
        "predict": "Kanatlar farklı hızlarda açılmışsa ikisine birden tek bir hız uydurduğunda hangi uyumsuzluğu görürsün?",
        "do": "Manyetik şeritlerde varsayılan sırtı incele. Sırtın geçmişi menüsünden Asimetrik yayılma seçeneğini aç. İki kanadın ortak ve ayrı hız sonuçlarını karşılaştır.",
        "observe": "Ortak hız yaklaşık 27,47 mm/yıl iken ilinti 0,55 dolayında. Ayrı ayrı ölçünce sol 22,50 ve sağ 27,49 mm/yıl veriyor. İki ilinti de yaklaşık 0,98.",
        "explain": "İki tarafta aynı yön değişimleri kaydedilmiş. Her kanat için cetveli ayrı ölçekleyince sınırlar daha iyi örtüşüyor. İki hızın toplamı yaklaşık 50 mm/yıl."
      },
      {
        "id": "deney-hawaii-den-levha-hizi-dagdan-kok-buzdan-geri-sekme",
        "title": "Yük kalkınca kabuk ne kadar yükselir?",
        "predict": "Aynı buz yükünü kaldırıp bekleme süresini uzatırsan yükselme miktarı ve anlık hız birlikte mi artar?",
        "do": "İzostazi bölümünde buz yükünden geri sekmeyi aç. Yük kalktıktan 2000 ve 10 000 yıl sonra yükselmeyi ve hızı karşılaştır.",
        "observe": "Varsayılan modelde 2000 yılda yaklaşık 328 metre, 10 000 yılda yaklaşık 765 metre yükselme var. Hız yılda yaklaşık 126 mm’den 17 mm’ye düşüyor.",
        "explain": "Kabuk yeni denge konumuna yaklaşırken geriye daha az yol kalıyor. Birikmiş yükselme artmaya devam ederken yılda eklenen miktar küçülüyor."
      }
    ]
  },
  "wow": [
    {
      "title": "İki kez geri çevrilen fikir",
      "body": "Lawrence Morley, manyetik şeritlerin yayılan tabanın kaydı olduğunu Vine ve Matthews'un makalesi çıkmadan önce yazdı. <em>Nature</em>'a (Şubat 1963) ve <em>Journal of Geophysical Research</em>'e (Nisan 1963) gönderdiği mektupların ikisi de geri çevrildi. Vine ve Matthews'un makalesi Eylül 1963'te <em>Nature</em>'da çıktı; bugün hipotez üçünün adını birden taşır."
    },
    {
      "title": "Sabit sanılan sıcak nokta yürüyordu",
      "body": "Wilson'ın modelinde Hawaii sıcak noktası yerinde durur ve levha üstünden geçer. Ama 2003'te John Tarduno ve arkadaşları, okyanus sondajıyla Detroit, Nintoku ve Koko deniz dağlarından alınan lavların mıknatıslanmasından bu dağların bugünkü Hawaii'den daha kuzeyde oluştuğunu gösterdi: sıcak nokta güneye kaymıştı. Sondaj örneklerinden yapılan tahminlere göre bu kayma 81–47 Ma arasında yılda yaklaşık 4 cm hızındaydı ve 47 Ma civarında büyük ölçüde yavaşladı, belki de durdu. Bu yüzden ünlü bükümü yalnızca levhanın yön değiştirmesiyle açıklamak artık yetmiyor."
    },
    {
      "title": "İskandinavya hâlâ yükseliyor",
      "body": "Son buzul çağının buz örtüsü binlerce yıl önce eridi, ama Botni Körfezi'nin kuzeyinde kara bugün GPS ile yılda yaklaşık 11 mm yükseliyor. Geri sekmenin merkezine yakın toplam yükselme birkaç yüz metreyi bulabilir ve çalışmalar yükselmenin en az on bin yıl daha süreceğini söylüyor. Eski kıyı çizgileri bugün deniz düzeyinin çok üstünde duruyor: İsveç'in Yüksek Kıyı (Höga Kusten) bölgesinde en yüksek eski kıyı izi 280 metreyi aşar."
    }
  ],
  "worked": {
    "title": "Tek desen, iki cetvel",
    "prompt": "Aynı manyetik yön değişimi 3 milyon yıl önce iki kanatta da kaydedilmiş. Bu sınır bugün batıda sırttan 45 km, doğuda 75 km uzakta. İki levha ortalama ne hızla açılmış? Sırt hep tam ortada mı kalmış?",
    "steps": [
      "Batıdaki parça 3 milyon yılda 45 km yol almış. 45 ÷ 3 = 15 km/milyon yıl, yani yılda 15 mm.",
      "Doğuda 75 ÷ 3 = 25 mm/yıl bulursun. İki işaretin arası yılda ortalama 15 + 25 = 40 mm açılmış.",
      "İki işaret arasındaki toplam 120 km’yi 3 milyon yıla bölerek sonucu denetle. Sırt tam ortada olsaydı her iki tarafta da 60 km ölçerdin."
    ],
    "result": "Açılma yılda 4 cm. Sırt bugün iki işarete eşit uzaklıkta bulunmuyor. Toplam açıklığı tek başına bilseydik iki kanadın hareketi nasıl paylaştığını göremezdik."
  },
  "misconceptions": [
    {
      "myth": "Kıtalar okyanus tabanını yararak ilerler.",
      "truth": "Bir kıta ve yanındaki okyanus tabanı aynı levhanın parçaları olabilir. Deniz tabanındaki manyetik kayıtların sırttan uzaklaşması, tabanın da hareket ettiğini gösteren kanıtlardan biridir."
    },
    {
      "myth": "Hızlı yayılan sırtın tabanı aynı yaşta daha derindir.",
      "truth": "Yayılma deneyinde manto sıcaklığını sabit tut. Yalnızca yarı yayılma hızını 12,5’ten 70 mm/yıla çıkar. Kesit genişler ama aynı yaştaki tabanın derinliği değişmez. Hızlı sırt düğmesi ise sıcaklığı da değiştirdiği için bu iki etkiyi birbirinden ayırmayı zorlaştırır."
    },
    {
      "myth": "Dağlar, kabuğun üstüne konmuş fazladan bir kütledir.",
      "truth": "Airy modelinde dağın altında, daha yoğun mantonun yerini alan bir kabuk kökü vardır. Yüzeydeki fazla kütle derindeki kütle eksikliğiyle dengelenir. Kökün kalınlığını bulmak için kabukla manto arasındaki yoğunluk farkını da bilmek gerekir."
    },
    {
      "myth": "Buz eriyince kara hemen eski yüksekliğine döner.",
      "truth": "Yük kalkınca yükselmenin bir bölümü hızla gerçekleşir. Mantonun yavaşça şekil değiştirmesiyle ilişkili bölüm ise binlerce yıla yayılabilir. İzostazi deneyinin varsayılan ayarında 10 bin yıl sonra bile denge yüksekliğine yaklaşık 68 metre kalır."
    }
  ],
  "glossary": [
    {
      "term": "Okyanus ortası sırt",
      "definition": "Levhaların birbirinden ayrıldığı ve yeni okyanus kabuğunun oluştuğu, okyanus tabanındaki uzun dağ sırası."
    },
    {
      "term": "Yarı yayılma hızı (u)",
      "definition": "Bir kanadın sırt ekseninden uzaklaşma hızı; iki kanadın toplam açılma hızı 2u'dur ve 1 mm/yıl = 1 km/Ma."
    },
    {
      "term": "Litosfer",
      "definition": "Kabuk ile üst mantonun soğuk, katı kısmından oluşan ve levhaları yapan dış katman."
    },
    {
      "term": "Kron",
      "definition": "Yer manyetik alanının uzun süre aynı kutuplanmada kaldığı aralık; Brunhes bugünkü normal krondur ve 0.773 Ma önce başladı."
    },
    {
      "term": "Manyetik anomali",
      "definition": "Ölçülen manyetik alanın beklenen alandan farkı; okyanus tabanında normal ve ters mıknatıslı şeritler artı ve eksi anomali verir."
    },
    {
      "term": "Sıcak nokta",
      "definition": "Levhaların üstünden geçtiği, uzun süre etkin kalan volkanik kaynak; geride yaşları düzenli artan bir volkan zinciri bırakır."
    },
    {
      "term": "İzostazi",
      "definition": "Kabuk sütunlarının alttaki mantoda yüzerek dengelendiği durum; dengelenme derinliğinde her sütunun basıncı aynıdır."
    },
    {
      "term": "Gevşeme süresi (τ)",
      "definition": "Üstel bir dengelenmede kalan farkın e'de birine (yaklaşık %37) inmesi için geçen süre."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın her sekmesi bir lisans dersinin kapısıdır. √t yasası <strong>Kısmi Diferansiyel Denklemler</strong>'deki ısı denkleminin yarı sonsuz ortamdaki çözümüdür: yüzeyi aniden soğutulan bir ortamda sıcaklık erfc(z/2√(κt)) biçimini alır. <strong>Jeofizik</strong> ve <strong>Jeodinamik</strong> derslerinde (Turcotte ve Schubert'in <em>Geodynamics</em> kitabı bunun klasik kaynağıdır) bu çözümden okyanus derinliği, ısı akısı ve levha kalınlığı birlikte türetilir; plaka modeli aynı denklemin alt sınırı sabit sıcaklıkta tutulan çözümüdür. Manyetik anomali hesabı <strong>potansiyel alan kuramıdır</strong>: Fourier uzayında derinlik, k dalga sayılı bileşeni e^(−kz) ile söndüren bir süzgeçtir; şeritlerin derinlikten dar olunca kaybolmasının matematiği budur.",
      "Yaş–uzaklık uydurmasındaki yanlılık, <strong>istatistik</strong> derslerindeki hata-değişkenler (errors-in-variables) modellerine açılır: iki eksende de hata varsa York ya da Deming regresyonu kullanılır. Levhaların gerçek hareketi düz bir haritada öteleme değil, kürede bir <strong>Euler kutbu</strong> çevresinde dönmedir; hız kutuptan uzaklığın sinüsüyle değişir. Buz sonrası geri sekmeyi tek bir τ yerine dalga boyuna bağlı gevşeme süreleriyle anlatmak <strong>viskoelastik reoloji</strong> gerektirir ve manto viskozitesini ölçmenin başlıca yollarından biridir. Aynı yükseltme verisi bugün iklim bilimine de girer: deniz düzeyi ölçümlerinden karanın kendi hareketini ayırmak gerekir."
    ],
    "topics": [
      "Isı denklemi ve erfc çözümü",
      "Potansiyel alanlar ve yukarı uzanım",
      "Hata-değişkenler regresyonu",
      "Euler kutupları ve küresel kinematik",
      "Manto konveksiyonu ve sıcak tüyler",
      "Viskoelastik geri sekme",
      "Esnek levha bükülmesi"
    ]
  },
  "quiz": [
    {
      "question": "İki milyon yıllık bir sınır sırttan batıda 30, doğuda 50 km uzakta. Toplam açılma hızı nedir?",
      "options": [
        "15 mm/yıl",
        "25 mm/yıl",
        "40 mm/yıl"
      ],
      "answer": 2,
      "explanation": "İki işaret arasındaki 80 km’yi 2 milyon yıla böl. Her milyon yılda 40 km, her yıl 40 mm eder."
    },
    {
      "question": "İki kayadaki manyetik yön aynı. Yaşlarının eşit olduğuna karar vermek için ne gerekir?",
      "options": [
        "Komşu kayıtlar ve sınır yaşları",
        "Sadece kayaçların rengi",
        "Yalnız bugünkü su derinliği"
      ],
      "answer": 0,
      "explanation": "Aynı kutupluluk farklı dönemlerde tekrar eder. Ardışık sınırların sırası ve yaşları bu tekrarları ayırır."
    },
    {
      "question": "Bir kanadın hızı iki katına çıkarken aynı manyetik yönün korunduğu süre yarıya iniyor. Yeni şeridin genişliği ne olur?",
      "options": [
        "İki katına çıkar",
        "Aynı kalır",
        "Yarısına iner"
      ],
      "answer": 1,
      "explanation": "Genişlik, hızla sürenin çarpımıdır. Çarpanlardan biri iki katına çıkarken öteki yarıya iniyor."
    }
  ],
  "next": [
    {
      "href": "depremler-ve-sismik-dalgalar.html",
      "title": "Depremler ve Sismik Dalgalar: P ve S, Merkez Üssü, Büyüklük ve Gutenberg–Richter",
      "why": "Levha sınırlarında biriken gerilim depremle boşalır: P ve S dalgalarıyla merkez üssünü bul, fayın boyutundan büyüklüğü, binlerce depremden istatistiği hesapla."
    },
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem, Ölçme ve Belirsizlik: Basamak, Yayılım, Hata ve Uydurma",
      "why": "Yaş–uzaklık uydurmasının arkasındaki araçlar: belirsizlik yayılımı, sistematik ve rastgele hata, grafik uydurma ve artıklar."
    },
    {
      "href": "derin-zaman-ve-radyometrik-tarihleme.html",
      "title": "Derin Zaman ve Radyometrik Tarihleme: Kayaçların ve Yaşamın Yaşı",
      "why": "Levhaların yavaş hareketine zaman veren ölçek: göreli tarihleme ilkeleri, radyometrik saatler ve Dünya tarihinin tek bir güne sığdırılmış hâli."
    },
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma: Rastlantıdan Doğan Yasa",
      "why": "Kayaların yaşı radyoaktif saatlerle ölçülür: bozunmanın rastlantıdan doğan üstel yasasını ve yarı ömürle tarihlendirmeyi gör."
    }
  ],
  "sources": [
    {
      "title": "USGS · Developing the theory",
      "url": "https://pubs.usgs.gov/gip/dynamic/developing.html",
      "note": "Deniz tabanında manyetik şeritlerin keşfi, yaş ölçümleri ve levha hareketi (İngilizce)."
    },
    {
      "title": "Frederick Vine ve Drummond Matthews · Magnetic Anomalies Over Oceanic Ridges (1963)",
      "url": "https://www.nature.com/articles/199947a0",
      "note": "Okyanus ortası sırtlarındaki manyetik şeritleri taban yayılması ve kutupluluk terslenmeleriyle ilişkilendiren özgün makale (İngilizce)."
    },
    {
      "title": "Wikipedia · Seafloor depth versus age",
      "url": "https://en.wikipedia.org/wiki/Seafloor_depth_versus_age",
      "note": "Yarı uzay ve plaka soğuma modelleri, 350√t ve 390√t uydurmaları, κ, α ve T₁ değerleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Vine–Matthews–Morley hypothesis",
      "url": "https://en.wikipedia.org/wiki/Vine%E2%80%93Matthews%E2%80%93Morley_hypothesis",
      "note": "1963 Nature makalesi, Morley'nin geri çevrilen mektupları ve simetrik anomali profilleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Hawaii hotspot",
      "url": "https://en.wikipedia.org/wiki/Hawaii_hotspot",
      "note": "Wilson'ın 1963 modeli, 47 Ma'daki büküm ve deniz dağı sondajlarından sıcak noktanın kayması (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Okyanusun iki yakasından alınan kayaçlar, yılda birkaç santimetrelik hareketi nasıl ele verir?",
    "intro": "Bir araştırma gemisi okyanus ortasındaki uzun dağ sırasını aşıyor. İki yanda da manyetik ölçümlerde aynı desen var. Geminin geçtiği sırtın tam ortasında oluşmuş iki kaya parçasının peşine düş.",
    "lens": "Sarı noktalar aynı anda yola çıkıyor. Her birinin sırttan uzaklığını ve ikisinin arasındaki açıklığı karşılaştır. Hızı yarıya indirince hangileri yarıya iniyor?",
    "practice": "Aynı açıklığı iki farklı yoldan oluştur",
    "takeaway": "Tek bir kanadın uzaklığı o kanadın hızını, karşılıklı iki kaydın arası ise toplam açılmayı verir. Eş yaşlı şeritleri bulduğunda iki kanadı ayrı ölç. Desenlerin sırası aynı kalsa bile genişlikleri farklı olabilir."
  },
  "moments": {
    "Başvuru hızı": {
      "at": 500,
      "question": "Ortadan sola ve sağa giden ölçü çizgilerini birleştir. İki sarı nokta arası, tek bir noktanın sırta uzaklığının kaç katı?",
      "description": "İki parça eşit süre boyunca eşit hızla ters yönlerde gitti. Aralarındaki açıklık, tek bir kanattaki ölçünün iki katı."
    },
    "Yarı hız": {
      "at": 500,
      "question": "Hız yarıya indi. Soldaki sarı nokta şimdi sağdakinden daha mı yakın, yoksa ikisinin sırta uzaklığı hâlâ aynı mı?",
      "description": "İki kanat da yavaşladığı için simetri korunuyor. Aynı anda başvuru hızına göre hem sarı noktaların arası hem de tek bir kanattaki uzaklık yarıya iniyor."
    }
  }
};
