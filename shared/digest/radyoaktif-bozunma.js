window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["radyoaktif-bozunma"] = {
  "slug": "radyoaktif-bozunma",
  "title": "Radyoaktif Bozunma: Zar Atan Çekirdeklerin Saati",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir yarı ömür geçtiğinde 64 çekirdeğin tam 32’si mi kalır? İki ayrı örneği say, rastlantının eğri üzerinde bıraktığı izi gör.",
  "hook": "Yarı ömür dolduğunda saati kim duyuyor? Aynı türden 64 çekirdeğin her birini bir ışıkla temsil edelim. Bir çekirdek başka bir çekirdeğe dönüştüğünde ışığı sönsün. Saatin sonunda kaç ışık açık kalacağını söyleyebilir misin?",
  "predict": "112 çekirdekle başlarsan iki yarı ömür sonunda yaklaşık kaç tanesinin kalmasını beklersin?",
  "transfer": {
    "prompt": "İki örnekte ilk yarı ömür sonunda 38 ve 27 çekirdek kaldı. Bir sonraki aralığın sonunda 13,5 çekirdek beklemek ne anlama gelir?",
    "answer": "İlk grupta ortalama 19, ikincide 13,5 çekirdek beklerim. İkinci gruptaki 27 çekirdekle deneyi çok kez başlatırsam tam sayılı sayımların ortalaması 13,5’e yaklaşır."
  },
  "bigIdea": "Bir yarı ömür boyunca her çekirdeğin bozunmadan kalma olasılığı yarıdır. Çok sayıda özdeş denemenin ortalamasını bu olasılık belirler. Tek tek sayımlar ortalamanın çevresinde dalgalanır.",
  "story": [
    "Bir kâğıda yan yana iki sütun çiz. İlkine her saniyenin sonunda saydığın parlak noktaları, ikincisine aynı sayımı bin kez tekrarladığında çıkan ortalamayı yaz. İlk sütundaki sayılar hep tam sayı. İkinci sütunda ise virgülden sonra rakam görmen olağan. Yarım çekirdek saymadan da böyle bir sonuç elde edebilirsin.",
    "Örneğin bir yarı ömür sonunda üç ayrı sayımda 53, 55 ve 60 çekirdek kalmış olsun. Ortalamaları tam 56 eder. Oysa tek bir sayımda bile 56 görmedin. Bir fizik yasası tek tek olayların zamanını söylemeden bu ortalamayı nasıl bu kadar iyi tarif edebilir?",
    "Her küçük zaman aralığının başında kaç çekirdeğin henüz dönüşmediğine bak. Her birinin dönüşme olasılığı aynı kaldığı sürece, beklenen kayıp o anda kalan sayıyla orantılıdır. Çekirdek sayısı yarıya indiğinde aynı uzunluktaki kısa aralıkta beklenen kayıp da yarıya iner. Sarı eğriyi yavaş yavaş yatıklaştıran bu ilişkidir."
  ],
  "core": [
    {
      "heading": "Tek bir ışık için soru",
      "body": "Henüz sönmemiş herhangi bir ışığı seç. Klasik üstel bozunma modelinde önündeki bir yarı ömür boyunca açık kalma olasılığı yine yarıdır. Önceki iki aralığı atlatmış olması bu hesabı değiştirmez.",
      "more": "Beklemiş olmak sırayı yaklaştırır mı?",
      "further": [
        "<strong>Beklemiş olmak sırayı yaklaştırır mı?</strong> Sabit bozunma hızına sahip tek tür düşün. Bir çekirdek ilk yarı ömrü atlattıysa ikinci yarı ömrü de atlatma olasılığı yine ½ olur. İki aralığın başından sonuna kadar kalması ise iki koşulu birden gerektirir. Bu yüzden en baştan bakıldığında olasılık ½ × ½ = ¼ olur.",
        "P(T > t) = e<sup>−λt</sup>  ·  P(T > t + s | T > t) = e<sup>−λs</sup>",
        "T bozunma anı, λ bozunma sabitidir. Koşullu olasılıkta ilk t süresinin sağ tarafta kaybolduğuna dikkat et.",
        "<strong>Basamaklardan düzgün eğriye</strong> Sarı çizgiyi çizerken N ile ortalamayı gösteriyoruz. Çok kısa bir Δt aralığında beklenen kayıp yaklaşık λNΔt olur. Kaybı zaman aralığına bölersen eğimi elde edersin. Buradan üstel azalma çıkar. İki tarafın doğal logaritmasını alırsan doğrunun eğimi −λ olur. Tek denemedeki son nokta sıfıra inerse logaritması tanımsızdır, o noktayı bu grafikte göremezsin.",
        "dN/dt = −λN  ⇒  N(t) = N₀·e<sup>−λt</sup>  ⇔  ln N = ln N₀ − λt",
        "λ'nın birimi zamanın tersidir (s⁻¹, min⁻¹, yıl⁻¹). Logaritmik eksende eğri doğru olur; eğimden λ, ondan da yarı ömür okunur."
      ]
    },
    {
      "heading": "Kalanın yarısını al",
      "body": "64 ışıkla başlarsan ilk aralığın sonunda ortalama 32, ikinci aralığın sonunda 16 ışık beklersin. İkinci aralıkta yine yarısı sönüyor ama sönenlerin beklenen sayısı ilk aralığa göre azaldı. Bu yüzden eğri giderek yatıklaşır.",
      "more": "Üç ayrı zaman sorusu",
      "further": [
        "<strong>Üç ayrı zaman sorusu</strong> Başlangıç sayısı 112 iken beklentinin 56’ya inmesi bir yarı ömür sürer. Tek bir çekirdeğin bozunmasına kadar geçen sürenin ortalaması ise 1/λ, yani yaklaşık 1,44 yarı ömürdür. Birim zamanda kaç dönüşüm beklendiğini merak ediyorsan kalan sayıyı λ ile çarp. Buna aktivite denir. λ’yı saniyenin tersi cinsinden yazarsan sonucu bekerel olarak bulursun.",
        "T½ = ln 2/λ ≈ 0.693/λ  ·  τ = 1/λ  ·  A = λN = A₀e<sup>−λt</sup>",
        "Eski aktivite birimi curie, yaklaşık bir gram radyumun aktivitesidir: 1 Ci = 3.7×10¹⁰ Bq."
      ]
    },
    {
      "heading": "İki farklı tahmin",
      "body": "Deneye başlamadan iki aralık sonrası için bir sayı verdin. İlk aralığın sonunda durup kaç ışık kaldığını sayarsan yeni bir bilgin olur. Sıradaki aralık için yaptığın tahmini artık bu sayıya dayandırabilirsin.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Dört fazla çekirdek şaşırtıcı mı?</strong> Aynı sürede her çekirdek bağımsız olarak q olasılıkla kalıyorsa toplam sayı binom dağılımına uyar. İlk yarı ömürde q = ½ al. 112 çekirdekte standart sapma √28 ≈ 5,29 olur. Örnek sayımdaki 60 değeri beklenen 56’dan yalnızca 4 fazla. Bu fark tek bir standart sapmadan küçük. Örnek büyüdükçe sayı cinsinden dalgalanma artabilir, fakat ortalamaya oranı küçülür.",
        "σ = √(N₀q(1 − q)),  q = e<sup>−λt</sup>  ·  t = T½ iken σ/<span class=ov>N</span> = 1/√N₀",
        "Poisson sınırında (q ≪ 1) σ ≈ √<span class=ov>N</span>. Ortalaması m olan bir sayımın göreli gürültüsü kabaca 1/√m'dir.",
        "<strong>Bir tür azalırken öteki nasıl artar?</strong> Ana çekirdek A, kendisi de radyoaktif olan bir B kızına dönüşüyorsa B'nin sayısı iki akışın farkıyla değişir: A'dan gelenler eksi bozunanlar. Mo-99 bozunmalarının yalnızca f = %87.6'sı Tc-99m'ye gider, kalanı doğrudan Tc-99'a iner. Bu doğrusal sistemi 1910'da Bateman çözdü. Yeni sağılmış bir jeneratörde B önce birikir, sonra tepe yapar; türevi sıfıra eşitlersen t<sub>max</sub> = ln(λ<sub>B</sub>/λ<sub>A</sub>)/(λ<sub>B</sub> − λ<sub>A</sub>) çıkar ve o anda λ<sub>B</sub>N<sub>B</sub> = f·λ<sub>A</sub>N<sub>A</sub> olur. Ana daha uzun yaşıyorsa birkaç B yarı ömrü sonra e<sup>−λ<sub>B</sub>t</sup> terimi söner ve B annesinin yarı ömrüyle azalır: <strong>geçici denge</strong>, A<sub>B</sub>/A<sub>A</sub> → fλ<sub>B</sub>/(λ<sub>B</sub> − λ<sub>A</sub>). Mo-99/Tc-99m için bu oran 1.100'dür (f = 1), gerçek dallanmayla 0.964. Ana çok daha uzun yaşıyorsa (U-238 ile zincirin aşağısındaki Ra-226 gibi) oran f'ye iner: <strong>seküler denge</strong>. Ana kızdan kısa yaşıyorsa denge kurulmaz; kız sonunda kendi yarı ömrüyle söner.",
        "dN<sub>B</sub>/dt = fλ<sub>A</sub>N<sub>A</sub> − λ<sub>B</sub>N<sub>B</sub>  ⇒  N<sub>B</sub>(t) = fN₀·λ<sub>A</sub>/(λ<sub>B</sub> − λ<sub>A</sub>)·(e<sup>−λ<sub>A</sub>t</sup> − e<sup>−λ<sub>B</sub>t</sup>)",
        "Başlangıçta B hiç yok sayılmıştır (yeni sağılmış jeneratör). İki yarı ömür eşitse çözüm f·N₀·λt·e^(−λt) olur ve tepe t = 1/λ anındadır.",
        "<strong>Bozunma zincirinde ikinci türün en yüksek sayısı</strong>",
        "Bir bilgisayar modelinde başlangıçta 2.500 A çekirdeği var, B yok. A’nın yarı ömrü 65,924 saat, B’ninki 6,0072 saat. Önce her A’nın B’ye dönüştüğünü düşün. B’nin beklenen sayısı ne zaman en yüksek değerine ulaşır? O sırada iki türün aktivitelerini karşılaştır. Uzun vadede B’nin aktivitesinin A’nınkine oranı nedir? Dönüşümlerin yalnız %87,6’sı B’ye giderse sonuç nasıl değişir?",
        "Bozunma sabitleri: λ<sub>A</sub> = ln 2 / 65.924 h = 0.010514 h⁻¹ ve λ<sub>B</sub> = ln 2 / 6.0072 h = 0.11539 h⁻¹. Tc-99m'nin dengesi dN<sub>B</sub>/dt = λ<sub>A</sub>N<sub>A</sub> − λ<sub>B</sub>N<sub>B</sub>; N<sub>B</sub>(0) = 0 koşuluyla çözüm Bateman formülüdür: N<sub>B</sub>(t) = N₀·λ<sub>A</sub>/(λ<sub>B</sub> − λ<sub>A</sub>)·(e<sup>−λ<sub>A</sub>t</sup> − e<sup>−λ<sub>B</sub>t</sup>).",
        "Tepe için türevi sıfıra eşitle: λ<sub>B</sub>e<sup>−λ<sub>B</sub>t</sup> = λ<sub>A</sub>e<sup>−λ<sub>A</sub>t</sup>, yani e<sup>(λ<sub>B</sub> − λ<sub>A</sub>)t</sup> = λ<sub>B</sub>/λ<sub>A</sub>. Buradan t<sub>max</sub> = ln(λ<sub>B</sub>/λ<sub>A</sub>)/(λ<sub>B</sub> − λ<sub>A</sub>) = ln 10.974 / 0.10487 h⁻¹ = 2.3955 / 0.10487 h⁻¹ ≈ 22.84 h. Sayfanın Tc-99m tepesi t<sub>max</sub> kartı da 22.84 h yazar.",
        "Tepedeki sayı: tepe koşulu e<sup>−λ<sub>A</sub>t</sup> = (λ<sub>B</sub>/λ<sub>A</sub>)·e<sup>−λ<sub>B</sub>t</sup> çözüme konunca şık bir sadeleşme çıkar: N<sub>B</sub>(t<sub>max</sub>) = N₀e<sup>−λ<sub>B</sub>t<sub>max</sub></sup> = 2500 × e<sup>−2.6357</sup> = 2500 × 0.07167 ≈ 179.2 çekirdek. Bu, sayfanın Bateman değeridir; Tohum 1938 ile ölçülen 182.",
        "Aktiviteler: tepede dN<sub>B</sub>/dt = 0 olduğu için λ<sub>B</sub>N<sub>B</sub> = λ<sub>A</sub>N<sub>A</sub>. Sayılarla N<sub>A</sub> = 2500 × e<sup>−0.24017</sup> ≈ 1966; A<sub>A</sub> = 0.010514 h⁻¹ × 1966 ≈ 20.7 h⁻¹ ve A<sub>B</sub> = 0.11539 h⁻¹ × 179.2 ≈ 20.7 h⁻¹. İki aktivite tam bu anda eşittir; bundan sonra Tc-99m'ninki Mo-99'unkini geçer.",
        "Uzun sürede e<sup>−λ<sub>B</sub>t</sup> söner: N<sub>B</sub>/N<sub>A</sub> → λ<sub>A</sub>/(λ<sub>B</sub> − λ<sub>A</sub>), yani A<sub>B</sub>/A<sub>A</sub> → λ<sub>B</sub>/(λ<sub>B</sub> − λ<sub>A</sub>) = 0.11539/0.10487 ≈ 1.100. Gerçek dallanmada N<sub>B</sub> her an f katına iner; t<sub>max</sub> değişmez, oran 0.876 × 1.100 ≈ 0.964 olur. Oranın %99'una t = ln 100/(λ<sub>B</sub> − λ<sub>A</sub>) ≈ 43.9 h'te varılır.",
        "Modelde yavru çekirdek sayısı önce artar, sonra azalır. Eğrinin tepesinde eğim sıfırdır. Bu anda üretim ve bozunma hızları eşittir, iki çekirdek türünün sayılarının eşit olması gerekmez. Simülasyondaki tek koşunun tam sayılı çıktısı ile sürekli kuramsal eğriyi bu ayrımı koruyarak oku."
      ]
    }
  ],
  "lab": {
    "intro": "Her denemede kuramsal eğriyi tek bir sayımla karşılaştır. Son deneyde yeni çekirdeklerin de oluştuğu bir zinciri izle.",
    "experiments": [
      {
        "title": "Kalanlardan yola çık",
        "predict": "Bir yarı ömür daha geçince başlangıçtaki mi, son sayımdaki mi çekirdeklerin yarısını beklersin?",
        "do": "Tek çekirdek türü için F-18, 1.000 çekirdek ve 1938 tohumunu kullan. Sıfırla düğmesine bas. <strong>+1 T½</strong> ile üç kez ilerle. Her defasında kalan sayıyı kaydet.",
        "observe": "Bu örnekte 494, 263 ve 139 çekirdek kalıyor. Kuramsal ortalamalar 500, 250 ve 125. Farkın işareti ikinci adımda değişiyor.",
        "explain": "Tek koşuda önceki sayım bir sonraki sayının başlangıcıdır. İlk adımda gerçekten 494 kaldığını öğrendiğinde bir adım sonrası için yeni beklentin 247 olur. Bu, başlangıçtan hesaplanan 250 ile aynı bilgiyi kullanmıyor.",
        "id": "deney-her-yari-omurde-yarisi-ama-tam-yarisi-degil"
      },
      {
        "title": "Eğrinin eğimini oku",
        "predict": "Düşey eksene kalan sayının doğal logaritmasını koyunca beklenen eğri nasıl görünür?",
        "do": "Tohum 1938, N₀ = 1000, F-18 iken <strong>Logaritmik eksen: ln N – t</strong> kutusunu işaretle, Sıfırla'ya, ardından bir kez +1 T½ düğmesine bas. λ ve T½ = ln2/λ (uydurma) kartlarını oku, imleci N(t) grafiğinde ilk kesikli dikey çizgiye getir. Sonra +1 T½ düğmesine yedi kez daha basıp koşuyu bitir. En son İzotop menüsünden C-14'ü seç ve +1 T½ düğmesine bir kez bas.",
        "observe": "Ölçülen amber merdiven bir doğru boyunca iner; pembe kesikli uydurma doğrusu turkuaz kuram doğrusunun hemen yanından geçer, bant geç zamanlarda genişler. 1 T½'de λ = 6.25×10⁻³ /min (−1.0 %), T½ = 110.90 min (+1.0 %); imleç kutusu 'ln N = 6.203 · kuram 6.215' yazar. Koşu sonunda uydurma 111.50 min (+1.6 %). C-14'te Zaman t kartı 5700 yıl gösterir, N yine 494; uydurma 5759 yıl (+1.0 %), N ≤ N₀/2 anı 5672 yıl (−0.5 %).",
        "explain": "ln N = ln N₀ − λt olduğu için eğim doğrudan −λ'yı verir. Sayfanın uydurması koşu sonunda tohumdan tohuma yaklaşık %4 oynar (N₀ = 1000); birkaç yüzdelik fark bu yüzden beklenen bir şeydir. Model zamanı T½ biriminde saydığı için aynı tohum ve N₀ her izotopta aynı koşuyu üretir: yasa evrenseldir, yalnızca saatin birimi değişir.",
        "id": "deney-ln-n-dogrusundan-yari-omur-ve-izotoplarin-ortak-saati"
      },
      {
        "title": "Örneği büyüt",
        "predict": "Başlangıç sayısı yüz katına çıktığında oransal dalgalanma nasıl değişir?",
        "do": "Hız en solda kalsın (izotop fark etmez). Tohum'a 1 yazıp Enter'a bas, sonra N₀'ı 100'e getir (liste silinir, tohum 1 baştan başlar) ve +1 T½ düğmesine bas. Ardından Tohum'a sırayla 2, 3, 4, 5, 6 yaz; her birinde Enter ve +1 T½. Koşular arası N(T½) kartını oku. Sonra N₀'ı 2500'e çek (tohum 6 baştan başlar), +1 T½ düğmesine bas ve 1'den 5'e kadar tohumları aynı yolla ekle.",
        "observe": "N₀ = 100'de N(T½) = 54, 55, 45, 49, 46, 51; kart s = 4.1 (8.2 %), kuram σ = 5.0 (10.0 %). N₀ = 2500'de 1232, 1249, 1284, 1258, 1213, 1267; s = 25.3 (2.0 %), kuram σ = 25.0 (2.0 %). Beklenen dalgalanma kartı da ±5.0 (10.0 %) ve ±25.0 (2.0 %) yazar.",
        "explain": "T½'de σ = √N₀/2: N₀ 25 kat büyüyünce σ 5 kat büyür (5 → 25) ama göreli σ = 1/√N₀ 5 kat küçülür (%10 → %2). Altı tohumdan hesaplanan s'nin kendisi de yaklaşık ±%30 belirsizdir; 4.1 ile 5.0 arasındaki fark bu yüzden olağandır. Yeni tohum ve +1 T½ ile koşu ekledikçe s kurama yaklaşır.",
        "id": "deney-az-cekirdek-titrer-cok-cekirdek-cizgiye-yapisir"
      },
      {
        "title": "Oluşanları ve bozunanları say",
        "predict": "Bir bozunma zincirinde ortadaki türün sayısı hangi iki hız eşitlenirken en yüksek değerine ulaşır?",
        "do": "Tohum'a 1938 yazıp Enter'a bas. Mod menüsünden Bozunma zinciri A → B → C'yi seç (Zincir: Mo-99 → Tc-99m → Tc-99), N₀'ı 2500 yap ve koşunun bitmesini bekle (varsayılan hızda yaklaşık 15 saniye). Tc-99m tepesi t<sub>max</sub> ve Denge oranı A<sub>B</sub>/A<sub>A</sub> kartlarını oku. Sonra <strong>Gerçek dallanma</strong> kutusunu işaretle; koşu baştan başlar, yine sonuna kadar bekle.",
        "observe": "Tepe kartı 22.84 h, alt satırı 'ölçülen 182 · Bateman 179.2'. Aktivite grafiğinde kesikli Bateman eğrileri t max çizgisinde kesişir; sonra Tc-99m eğrisi Mo-99'unkinin üstünde kalır. Log ekseni açıksa mor ln N(Tc-99m) çizgisi yaklaşık 44 saatten sonra amber Mo-99 doğrusuna paralel iner. Koşu 201.92 h'te biter: denge oranı 1.099 ± 0.011, kuram 1.100. Dallanmayla tepe yine 22.84 h'te ama 153 çekirdekte (Bateman 157.0); oran 0.980 ± 0.014, kuram 0.964.",
        "explain": "Tc-99m (6 saat) annesinden (66 saat) çok hızlı bozunur; birikim, kaybın kazanca yetiştiği t<sub>max</sub>'ta durur. f = 1 iken o anda iki aktivite eşittir; dallanmayla A<sub>B</sub> = 0.876·A<sub>A</sub> olur. Birkaç Tc-99m yarı ömrü sonra Tc-99m annesinin yarı ömrüyle azalır, aktiviteler sabit oranda kilitlenir: geçici denge. Oranın 1'i aşması, önceden birikmiş Tc-99m stoğunun da azalarak bozunmaya katkı vermesindendir; gerçek dallanmada bozunmaların %12.4'ü Tc-99m'yi atladığından oran 1'in altına iner.",
        "id": "deney-hastanedeki-inek-mo-99-tc-99m-jeneratoru"
      }
    ]
  },
  "wow": [
    {
      "title": "525'e 525",
      "body": "1910'da Rutherford ve Geiger, polonyum kaplı küçük bir diskin karşısındaki çinko sülfür ekranda α pırıltılarını beş gün boyunca gözle saydı; gözlerini dinlendire dinlendire, her pırıltıda elle bir devre kapatıp onu kayıt şeridine işlediler. Sonuç: 2608 tane 7.5 saniyelik aralıkta 10 097 parçacık, aralık başına ortalama 3.87. Bateman'ın formülü (bugün Poisson dağılımı diyoruz) tam üç parçacıklı aralık sayısı için 525 öngördü; sayılan da 525'ti. Yazarlar uyumu 'mükemmel' bulur, en büyük sapmayı da yazar (dört parçacıklı aralıklar yaklaşık %5 fazla); olasılığı 600'de birden küçük 11 parçacıklı aralıklarda bile tutan eşleşmeye ise dürüstçe 'kuşkusuz rastlantı' derler."
    },
    {
      "title": "İki doğru tahmin, iki farklı sayı",
      "body": "Başlangıçtan bakınca iki yarı ömür sonrası için beklentin 28. İlk yarı ömürde 60 kaldığını öğrendiğinde ikinci aralık için beklentini 30’a güncellersin. Yeni bilgi geldiğinde tahminini değiştirebilirsin. Gerçekleşen 25 sayısı ise üçüncü bir değerdir."
    },
    {
      "title": "Evrenin yaşının milyar katı",
      "body": "Bizmut-209 uzun süre kararlı sanıldı. 2003'te Orsay'daki bir ekip onun α bozunmasını yakaladı; 2012'de Gran Sasso'da doğrulanan yarı ömür 2.01×10¹⁹ yıl, evrenin yaşının (13.8 milyar yıl) milyar katından fazla. Böyle bir yarı ömür beklenerek değil, sayılarak ölçülür: A = λN. Bir kilogram bizmutta yaklaşık 2.9×10²⁴ çekirdek vardır ve bunlardan saatte yalnızca 11 kadarı bozunur. Çekirdek sayısı yeterince büyükse en tembel zar bile okunabilir."
    }
  ],
  "worked": {
    "title": "Ara sayım tahmini değiştiriyor",
    "prompt": "112 çekirdekle başladın. Bir yarı ömür sonra saydığında 60 tane kaldı. Bir yarı ömür daha geçince kaç tane beklersin?",
    "steps": [
      "İlk sayımı görmeden önce iki yarı ömür için 112 ÷ 4 = 28 bekliyordun.",
      "Ara sayımda 56 yerine 60 çekirdek gördün.",
      "Bu 60 çekirdeğin her birinin bir sonraki aralığı atlatma olasılığı 1/2."
    ],
    "result": "Yeni beklentin 30 çekirdek. Ekranda 25 görmen mümkün. Tek bir örneğin sonucu, sayımdan önce hesapladığın ortalamadan sapabilir."
  },
  "misconceptions": [
    {
      "myth": "Bir yarı ömrü tamamlayan çekirdek artık daha çabuk bozunur.",
      "truth": "Sabit λ modelinde ilk yarı ömrü tamamladığını bildiğin bir çekirdeğin ikinciyi de tamamlaması için olasılık yine ½’dir. ¼ sayısı iki aralığı da en baştan hesaba kattığında ortaya çıkar."
    },
    {
      "myth": "Yarı ömür yarısının gittiği süreyse, iki yarı ömürde hepsi biter.",
      "truth": "Her yarı ömür kalanın yarısını götürür: iki T½ sonra dörtte bir, üç T½ sonra sekizde bir kalır. Azalma doğrusal değil üsteldir. Sonlu bir numunede son çekirdek de rastlantısal bir anda gider: N₀ = 100 ve Tohum 1938 ile son çekirdek 703.08 dakikada (6.4 T½) bozunur; aynı tohum ve N₀ = 1000 ile 8 T½ sonunda hâlâ 7 çekirdek vardır."
    },
    {
      "myth": "Isıtırsan ya da bileşiğe sokarsan bozunma hızlanır; tıpkı kimyasal tepkimeler gibi.",
      "truth": "Bozunmayı çekirdeğin içindeki keV–MeV düzeyindeki enerjiler yönetir; sıcaklık ve kimyasal bağlar ise eV düzeyindedir. Marie Curie'nin 1898'de gördüğü gibi uranyum bileşiklerinin etkinliği yalnızca içerdikleri uranyum miktarına bağlıdır; ışınımın kimyadan değil atomun derinlerinden (bugün biliyoruz: çekirdekten) geldiğinin ilk ipuçlarından biri budur. İstisnalar atom elektronlarının işe karıştığı durumlardır ve çoğu çok küçüktür. Çarpıcı olanı çıplak renyum-187'dir: nötr atomda yaklaşık 42 milyar yıl olan yarı ömür, bütün elektronları sökülünce 32.9 yıla iner (GSI Darmstadt, 1996)."
    },
    {
      "myth": "Kız çekirdeğin aktivitesi annesininkini geçemez; sonuçta bütün kızlar anneden gelir.",
      "truth": "Geçici dengede geçebilir. Ba-140'ın (12.75 gün) bütün bozunmaları La-140'a (1.68 gün) gider; denge kurulunca La-140 aktivitesi Ba-140'ınkini yaklaşık %15 aşar. Fazlalık, daha önce birikmiş ve azalmakta olan kız stoğundan gelir. Sayfada f = 1 ile Tc-99m de Mo-99'u geçer: oran λ<sub>B</sub>/(λ<sub>B</sub> − λ<sub>A</sub>) = 1.100, ölçülen 1.099 ± 0.011 (Tohum 1938, N₀ = 2500). Gerçek jeneratörde ise bozunmaların %12.4'ü Tc-99m'yi atlar ve oran 0.964'e iner; Gerçek dallanma kutusuyla sayfa 0.980 ± 0.014 ölçer."
    }
  ],
  "glossary": [
    {
      "term": "Bozunma sabiti (λ)",
      "definition": "Bozunmamış bir çekirdeğin birim zamanda bozunma olasılığı; birimi s⁻¹. Çekirdeğin yaşına bağlı değildir."
    },
    {
      "term": "Yarı ömür (T½)",
      "definition": "Bir çekirdeğin bozunma olasılığının 1/2'ye ulaştığı süre; çok sayıda çekirdekte sayının yarıya indiği süre. T½ = ln 2/λ."
    },
    {
      "term": "Ortalama ömür (τ)",
      "definition": "Çekirdeklerin bozunmadan önce ortalama yaşadığı süre; τ = 1/λ ≈ 1.443·T½. τ sonunda e⁻¹ ≈ %36.8 kalır."
    },
    {
      "term": "Aktivite (A)",
      "definition": "Birim zamandaki bozunma sayısı, A = λN. SI birimi becquerel (1 Bq = saniyede bir bozunma); eski birim curie, 1 Ci = 3.7×10¹⁰ Bq."
    },
    {
      "term": "Binom dağılımı",
      "definition": "Her biri aynı p olasılıklı N bağımsız denemenin kaçının gerçekleştiğinin dağılımı; t anında kalan çekirdek sayısı Binom(N₀, e<sup>−λt</sup>) dağılımlıdır."
    },
    {
      "term": "Poisson dağılımı",
      "definition": "Bağımsız ve seyrek olayların belli bir aralıktaki sayısının dağılımı; ortalaması m ise standart sapması √m'dir."
    },
    {
      "term": "Geçici ve seküler denge",
      "definition": "Daha uzun ömürlü bir ananın kızı, birkaç kız yarı ömrü sonra annesinin yarı ömrüyle azalır ve aktivite oranı sabitlenir (geçici denge); ana çok daha uzun yaşıyorsa aktiviteler eşitlenir (seküler denge)."
    },
    {
      "term": "Metastabil durum (izomer)",
      "definition": "Çekirdeğin uzun süre kalabildiği uyarılmış hâli; Tc-99m'deki 'm' bunu belirtir. Tc-99m yaklaşık 6 saatlik yarı ömürle, çoğunlukla 140.5 keV'lik gama yayarak Tc-99'a iner."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lise fiziğinde bozunma bir formüldür; üniversitede birkaç dersin kesiştiği bir sorudur. <strong>Modern Fizik</strong> ve <strong>Nükleer Fizik</strong>'te λ'nın neden sabit olduğunu sorarsın: kuantum mekaniğinde bir geçişin birim zamandaki olasılığını Fermi'nin altın kuralı verir; α bozunmasında ise Gamow'un tünelleme hesabı, enerji duvarını aşma olasılığının α enerjisine üstel olarak bağlı olduğunu gösterir. Sonuç çarpıcıdır: yaklaşık 4 MeV'lik α salan toryum-232'nin yarı ömrü 14 milyar yıl, yaklaşık 8.8 MeV'lik α salan polonyum-212'ninki ise yaklaşık 0.3 mikrosaniyedir: enerji yalnızca 2.2 katına çıkınca yarı ömür yaklaşık 10²⁴ kat kısalır (Geiger–Nuttall kuralı). Aynı derslerde β bozunmasını zayıf etkileşimle, Tc-99m gibi metastabil durumları çekirdeğin kabuk yapısıyla tanırsın. Kuantum kuramı üstel yasanın bile bir yaklaşım olduğunu, çok kısa ve çok uzun zamanlarda küçük sapmalar beklendiğini de söyler.",
      "<strong>Olasılık ve İstatistik</strong>'te bu sayfanın her kartı bir konu başlığıdır: hafızasız tek sürekli dağılım olan üstel dağılım, sayımların Poisson süreci, binom dağılımının normal ve Poisson yaklaşımları, χ² uyum testi ve kestiriciler. Örneğin λ'yı ln N doğrusundan değil de en çok olabilirlik yöntemiyle (bozunma sayısı bölü toplam çekirdek-zaman) kestirmek, tohumdan tohuma yayılımı yaklaşık 1.3/√N₀'dan 1/√N₀'a indirir. <strong>Diferansiyel Denklemler</strong>'de Bateman zinciri dN/dt = M·N biçiminde, katsayı matrisi üçgen olan doğrusal bir sistemdir; özdeğerleri −λ'lardır ve çözüm matris üsteliyle ya da Bateman'ın kullandığı Laplace dönüşümüyle yazılır. <strong>Nükleer Tıp</strong>'ta aynı matematik jeneratör lojistiğine, doz hesabına ve etkin yarı ömre (1/T<sub>etkin</sub> = 1/T<sub>fiziksel</sub> + 1/T<sub>biyolojik</sub>) dönüşür; jeolojide U–Pb tarihlemesine ve seküler dengeye. Hepsinin altında aynı fikir yatar: çok sayıda bağımsız rastlantı, öngörülebilir bir ortalama ve √N kadar gürültü üretir."
    ],
    "topics": [
      "Modern Fizik: α tünellemesi ve Gamow faktörü",
      "Nükleer Fizik: bozunma türleri ve zincirler",
      "Olasılık ve İstatistik: üstel dağılım, Poisson süreci",
      "En çok olabilirlik ve χ² uyum testi",
      "Diferansiyel Denklemler: doğrusal sistemler, matris üsteli",
      "Nükleer Tıp: jeneratörler ve etkin yarı ömür",
      "Radyometrik tarihleme ve kalibrasyon"
    ]
  },
  "quiz": [
    {
      "question": "Üç yarı ömür sonunda başlangıçtaki çekirdeklerin ortalama hangi payı kalır?",
      "options": [
        "Üçte biri",
        "Altıda biri",
        "Sekizde biri",
        "Dörtte biri"
      ],
      "answer": 2,
      "explanation": "Üç aralıkta da kalan payı ikiye böleriz. Yarım, dörtte bir ve sekizde bir elde ederiz."
    },
    {
      "question": "Sayfada N₀'ı 100'den 2500'e çıkarıyorsun. t = T½ anında kalan çekirdek sayısının göreli dalgalanması (σ/<span class=ov>N</span>) nasıl değişir?",
      "options": [
        "25 kat küçülür",
        "5 kat küçülür: %10'dan %2'ye",
        "Değişmez, çünkü bozunma olasılığı aynıdır",
        "5 kat büyür, çünkü σ büyür"
      ],
      "answer": 1,
      "explanation": "T½'de kalan sayı binom dağılımlıdır ve σ = √N₀/2; göreli değer σ/(N₀/2) = 1/√N₀. √25 = 5 olduğu için mutlak σ 5'ten 25'e büyür ama göreli σ %10'dan %2'ye iner. Beklenen dalgalanma σ (binom) kartı ±5.0 (10.0 %) ve ±25.0 (2.0 %) gösterir."
    },
    {
      "question": "Tarih öncesi bir ocaktan alınan odun kömüründe gram karbon başına ¹⁴C aktivitesi, modern referans değerin (1950'deki canlı karbon) %12.5'i. Atmosferdeki ¹⁴C oranı hep aynı kalmış olsun. T½ = 5700 yıl ile örnek kaç yıllıktır ve laboratuvar 'geleneksel radyokarbon yaşı' olarak ne yazar?",
      "options": [
        "11 400 yıl; geleneksel yaş 11 136 BP",
        "17 100 yıl; geleneksel yaş da 17 100 BP",
        "45 600 yıl; geleneksel yaş 44 544 BP",
        "17 100 yıl; geleneksel yaş 16 704 BP"
      ],
      "answer": 3,
      "explanation": "%12.5 = 1/8 = (1/2)³, yani üç yarı ömür: 3 × 5700 = 17 100 yıl. Geleneksel yaş uzlaşma gereği Libby yarı ömrüyle hesaplanır: 3 × 5568 = 16 704 BP (−8033 · ln 0.125 ile aynı sonuç; BP, 1950'den geriye sayar). Aradaki 396 yıllık (yaklaşık %2.3) fark ve atmosferdeki gerçek ¹⁴C değişimleri kalibrasyon eğrisiyle düzeltilir."
    }
  ],
  "next": [
    {
      "href": "nukleer-fizik.html",
      "title": "Nükleer Fizik",
      "why": "Çekirdekler neden bozunur? Bağlanma enerjisi eğrisinde ağır bir çekirdek α saldığında neden enerji açığa çıktığını gör."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "N₀ büyükken N(T½)'nin binom dağılımı çan eğrisine döner; ±1σ bandında ölçümlerin neden yaklaşık üçte ikisinin kaldığını örnek çekerek gör."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "dy/dt = ky ailesi ve doğrusal sistemlerin özdeğerlerle sınıflandırılması: Bateman zinciri, özdeğerleri −λ olan bir doğrusal sistemdir."
    },
    {
      "href": "derin-zaman-ve-radyometrik-tarihleme.html",
      "title": "Derin Zaman ve Radyometrik Tarihleme: Kayaçların ve Yaşamın Yaşı",
      "why": "Bozunma saati iş başında: izokron yöntemi başlangıç miktarını bilmeden yaş verir; jeolojik zaman ölçeği ve kitlesel yok oluşlar böyle tarihlenir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 3, 10.3 Radioactive Decay",
      "url": "https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay",
      "note": "Bozunma yasasının türetilişi, aktivite, ln A – t doğrusu ve karbon tarihlemesi, çözümlü örneklerle (İngilizce, açık ders kitabı; C-14 için eski 5730 yıl değerini kullanır)."
    },
    {
      "title": "HyperPhysics · Radioactive Half-Life",
      "url": "http://hyperphysics.phy-astr.gsu.edu/hbase/Nuclear/halfli2.html",
      "note": "Yarı ömür, bozunma sabiti ve ortalama ömür arasındaki bağ; birden çok yolla (dallanarak) bozunma için kısa formüller."
    },
    {
      "title": "Wikipedia · Bateman equation",
      "url": "https://en.wikipedia.org/wiki/Bateman_equation",
      "note": "Zincir denklemleri, Bateman'ın 1910 genel çözümü ve yarı ömürler birbirine yakınken neden sayısal yöntemlere başvurulduğu (İngilizce)."
    },
    {
      "title": "NobelPrize.org · Willard F. Libby, Kimya 1960",
      "url": "https://www.nobelprize.org/prizes/chemistry/1960/libby/facts/",
      "note": "Radyokarbon tarihlemesine verilen ödülün gerekçesi ve yöntemin kısa özeti (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "İki yarı ömür": {
      "at": 500,
      "question": "Beklenen sayıyla parlak noktaların farkı kaç? Şimdi elindeki sayımı kullanırsan bir yarı ömür sonrası için tahminin ne olur?",
      "description": "Bir yarı ömür geçti. Sarı eğri 56’da, tek sayım 60’ta. 52 çekirdek dönüştü."
    },
    "Bir yarı ömür": {
      "at": 500,
      "question": "Sürenin yarısında 80 nokta parlak. Aynı duvar saati süresinde öteki koşuldan daha fazla noktanın kalmasını hangi eksen açıklıyor?",
      "description": "Yarım yarı ömür geçti. Tek sayım 80, kuramsal ortalama yaklaşık 79,2."
    }
  },
  "reading": {
    "question": "Yarı ömür dolduğunda saati kim duyuyor?",
    "intro": "Aynı türden 64 çekirdeğin her birini bir ışıkla temsil edelim. Bir çekirdek başka bir çekirdeğe dönüştüğünde ışığı sönsün. Saatin sonunda kaç ışık açık kalacağını söyleyebilir misin?",
    "lens": "Parlak noktaları sayan göstergeyle sarı eğriyi karşılaştır. İki denemede zaman ekseninin sonundaki sayıya da bak.",
    "practice": "İki örneği aynı anda durdur",
    "takeaway": "Geçen süreyi yarı ömür cinsinden oku. Her adımda elde kalan sayının yarısını bekle. Aynı deneyi tekrarladığında ortalamanın çevresinde ne kadar saçılma gördüğünü de belirt."
  }
};
