window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["asit-baz-titrasyonu"] = {
  slug: "asit-baz-titrasyonu",
  title: "Asit-Baz Titrasyonu: Damla Damla Mol Saymak",
  field: "Kimya",
  level: "Lise–Lisans",
  minutes: 40,
  tagline:
    "Büretten damla damla baz ekle, eğriyi kendin kaydet, eşdeğerliği türevin tepesinden ölç. Her noktadaki pH tek bir denklemin tam çözümü; ders kitabı formülleri yanında durur ve nerede yanıldıkları görünür.",
  hook: "Bir asit çözeltisine aynı bazdan eşit hacimde damlalar ekliyorsun. İlk damlalarda pH pek değişmiyor. Sonra yalnızca birkaç damlada göstergenin rengi değişiyor. Bu keskin dönüşü önceden nasıl fark edebilirsin?",
  predict: "Onuncu damladan sonra kapta kaç baz eşdeğeri kalmasını bekliyorsun?",
  transfer: {
    prompt: "İki kapta aynı miktarda tek protonlu kuvvetli asit var. Birine saf su ekleniyor. Aynı derişimdeki bazla eşdeğerliğe ulaşmak için hangi kaba daha çok baz gerekir?",
    answer: "İki kaba da eşit hacimde baz gerekir. Su eklediğin kapta asit derişimi düşer ama nötrleşecek asidin mol sayısı aynı kalır. Eğriler farklı pH değerlerinden başlayıp aynı baz hacminde eşdeğerliğe ulaşabilir."
  },
  bigIdea:
    "Her damlanın nötrleyebileceği asit miktarını bir birim say. Eklenen bazın tam olarak başlangıçtaki asidi nötrleyebildiği ana <strong>eşdeğerlik noktası</strong> denir. O noktaya ulaşmak için gereken hacmi miktar hesabı verir. Oradaki pH ise asidin ve bazın türüne de bağlıdır.",
  story: [
    "Titrasyon sözcüğü kimyadan önce kuyumculuktan gelir. 16. yüzyıl Fransızcasında <em>tiltre</em> (bugünkü <em>titre</em>), bir sikkedeki ya da takıdaki altın veya gümüşün oranını, yani ayarını anlatırdı. 1791'de François Descroizilles, dereceli bir silindire benzeyen ilk büreti yaptı. Joseph Louis Gay-Lussac yan kollu, daha kullanışlı bir sürüm geliştirdi ve 1824 tarihli bir makalesinde 'büret' ile 'pipet' sözcüklerini ilk kez kullandı; 1828'de de <em>titrer</em> fiilini 'bir örnekteki madde derişimini belirlemek' anlamında kullanan ilk kişi oldu. Karl Friedrich Mohr büreti bugünkü sade biçimine yaklaştırdı ve 1855'te konunun ilk ders kitabını yazdı. Fikir o günden beri değişmedi: derişimi bilinen bir çözeltiyi, bilinmeyenle tam tepkimeye girene kadar damla damla ekle; harcanan hacim aradığın mol sayısını söyler.",
    "Peki asit nedir? 1884'te Uppsala'da genç Svante Arrhenius, tuzların suda çözününce, elektrik akımı olmasa bile, yüklü parçacıklara, yani iyonlara ayrıldığını savunan bir doktora tezi sundu. Hocaları etkilenmedi: tez düşük bir derece olan dördüncü sınıfla değerlendirildi, savunmadan sonra üçüncü sınıfa yükseltildi. Arrhenius tezi Avrupa'daki fizikokimyacılara gönderdi; Wilhelm Ostwald ve Jacobus van 't Hoff çok daha heyecanlandı. Bu fikirden doğan tanım bugün hâlâ ilk öğrenilen asit-baz tanımıdır: asit suda <strong>H⁺</strong>, baz <strong>OH⁻</strong> iyonu verir; nötrleşme bu ikisinin buluşup su olmasıdır. İyon fikri 1903'te ona Nobel Kimya Ödülü'nü getirdi; İsveç'in ilk Nobel ödülüydü.",
    "1909'da Kopenhag'da, bira üreticisi Carlsberg'in araştırma laboratuvarında çalışan Danimarkalı kimyager Søren Peter Lauritz Sørensen, enzimler ve proteinler üzerinde çalışıyordu ve hidrojen iyonu derişiminin bu moleküller için ne kadar önemli olduğunu görmüştü. Ama derişimler 0.00001 gibi hantal sayılardı. Çözümü bir üs oldu: derişimi 10'un kuvveti olarak yaz, üssün işaretini çevir. Aynı yayında asitliği ölçmenin iki yolunu da anlattı: elektrotla ve rengi bilinen indikatörlerle karşılaştırarak. Gösterim 1924'te bugünkü <strong>pH</strong> tanımına kavuştu. Burada ince ama derin bir ayrım saklı: titrasyon asidin <em>miktarını</em>, pH ise <em>şiddetini</em> ölçer. Sayfadaki 0.100 M HCl ile 0.100 M asetik asit aynı miktarda baz tüketir, ama başlangıç pH'ları 1.00 ve 2.88'dir.",
    "Arrhenius'un tanımı bir yerde tökezler: amonyak (NH₃) formülünde OH⁻ taşımadığı hâlde baz gibi davranır. 1923'te Danimarka'da Johannes Nicolaus Brønsted ve İngiltere'de Thomas Martin Lowry, birbirinden bağımsız olarak daha geniş bir tanım önerdi: asit proton (H⁺) veren, baz proton alan türdür. Bu gözle her asit-baz tepkimesi bir proton alışverişidir ve her asidin bir <strong>eşlenik bazı</strong> vardır. Asetik asit protonunu verince asetat iyonuna dönüşür; asetat da sudan proton kapabilir. Sayfadaki asetik asit titrasyonunda eşdeğerlik pH'ının 7 değil 8.72 çıkmasının nedeni de budur.",
  ],
  core: [
    {
      heading: "Titrasyon bir mol sayımıdır",
      body: "Bürette derişimi bilinen NaOH var; her damla bir miktar OH⁻ taşır ve erlendeki asidin protonlarıyla birleşip su olur. <strong>Eşdeğerlik noktası</strong>, eklenen OH⁻ molünün asidin verebileceği proton molüne eşit olduğu hacimdir. Sayfanın açılışında erlende 0.100 M × 25 mL = 2.50 mmol HCl var; 0.100 M bazdan 25.00 mL gerekir. Asidin zayıf ya da kuvvetli olması bu hacmi değiştirmez; protonların sayısı değiştirir: fosforik asidin her protonu için aynı hacim bir kez daha harcanır, eşdeğerlikler 25, 50 ve 75 mL'ye düşer. Bilinmeyen numune sekmesinde aynı denklemi tersinden kullanırsın: ölçtüğün hacimden derişimi bulursun.",
      formula: "V<sub>eş</sub> = k · C<sub>a</sub>V<sub>a</sub> / C<sub>b</sub> &nbsp;·&nbsp; C<sub>a</sub> = C<sub>b</sub>V<sub>eş</sub> / V<sub>a</sub>",
      formulaNote:
        "k, sayılan protonun sırası (tek protonlu asitte 1). Pratik ipucu: mL × mol/L = mmol, hacimleri litreye çevirmeye gerek kalmaz.",
    },
    {
      heading: "Sıçrama neden var, neden derişimle kısalır?",
      body: "Eşdeğerlikten önce pH'ı kalan asit belirler ve pH onun logaritmasıdır. Kalan asit her damlada aynı miktar azalır, ama sıfıra yaklaşan bir sayının logaritması dibe çakılır. 0.100 M HCl'de eşdeğerliğin 0.10 mL öncesinde 0.010 mmol H⁺ kalır, 50 mL'de 2.0 × 10⁻⁴ M, pH 3.70; 0.10 mL sonrasında aynı miktar fazla OH⁻ vardır, pH 10.30. İki taraf da derişimle orantılıdır: asit ve bazı on kat seyreltince her biri pH 7'ye bir birim yaklaşır, sıçrama iki birim kısalır (1 M'de 8.60, 0.001 M'de 2.60). 10⁻⁴ M'de suyun kendi 10⁻⁷ M'lik iyonları araya girer ve sıçrama 0.77'ye iner: indikatör artık keskin bir renk değişimi göstermez.",
      formula:
        "pH(V<sub>eş</sub> − δ) ≈ −log(C<sub>b</sub>δ / V<sub>top</sub>) &nbsp;·&nbsp; pH(V<sub>eş</sub> + δ) ≈ 14 + log(C<sub>b</sub>δ / V<sub>top</sub>)",
      formulaNote:
        "Kuvvetli asit ve kuvvetli baz, δ eşdeğerlikten uzaklık; iki ifade pH 7 çevresinde simetriktir. Suyun iyonlarına yaklaştıkça yaklaşım bozulur.",
    },
    {
      heading: "Zayıf asit: tampon, yarı yol ve eşlenik baz",
      body: "Asetik asit zayıftır: 0.100 M çözeltide pH 1 değil 2.88'den başlar. Baz eklendikçe erlende hem CH₃COOH hem asetat birikir; bu karışım bir <strong>tampon</strong>dur, eğim küçülür ve pH yavaş değişir. Yarı yolda iki tür eşit miktardadır ve Henderson–Hasselbalch (HH) pH = pKₐ der; sayfa 4.75 ölçer, tablodaki pKₐ 4.745'tir: fark binde birin altındadır. Eşdeğerlikte asit tükenmiştir ama geride eşlenik baz kalır: asetat sudan proton koparıp OH⁻ üretir ve pH 8.72 olur. Asit ne kadar zayıfsa eşlenik bazı o kadar güçlüdür: HCN'de eşdeğerlik pH'ı 11.00'dir ve sıçrama neredeyse kaybolur.",
      formula: "pH = pK<sub>a</sub> + log([A⁻] / [HA]) &nbsp;·&nbsp; K<sub>a</sub> · K<sub>b</sub> = K<sub>w</sub>",
      formulaNote:
        "Asetik asit için K<sub>a</sub> = 1.8 × 10⁻⁵ (OpenStax Ek H), pKₐ = 4.74; asetatın K<sub>b</sub>'si 5.6 × 10⁻¹⁰.",
    },
    {
      heading: "Tek denklem: yük denkliği",
      body: "Ders kitabı eğriyi dört bölgeye ayırır ve her birine ayrı bir kısayol verir. Analitik kimya ise tek bir koşul yazar: çözelti elektrikçe nötrdür, artı yüklerin toplamı eksi yüklerinkine eşittir. Zayıf bir HA için [A⁻] payı α₁ = Kₐ/([H⁺] + Kₐ) ile yazılır; Na⁺ ve toplam asit derişimi seyrelmeyle bilinir. Geriye tek bilinmeyen kalır: [H⁺]. Denklemin sol yanı [H⁺] ile artar, sağ yanı azalır; bu yüzden tek bir kökü vardır ve sayfa onu log[H⁺] üzerinde 80 adımlık ikiye bölmeyle bulur. Çok protonlu asitte Σ j·αⱼ terimi gelir, yapı değişmez. Bu çözüm OpenStax Tablo 14.2'deki pH değerlerini iki ondalıkta yeniden üretir; ayrılan iki satırdan biri yuvarlama sınırıdır (HCl, 22 mL: 2.195), öteki tablonun başlangıçta √(KₐC) kısayolunu kullanmasıdır (asetik, 0 mL: 2.87'ye karşı 2.88).",
      formula:
        "[H⁺] + [Na⁺] = [OH⁻] + C<sub>HA</sub> · K<sub>a</sub> / ([H⁺] + K<sub>a</sub>)",
      formulaNote:
        "[OH⁻] = K<sub>w</sub>/[H⁺], K<sub>w</sub> = 1.0 × 10⁻¹⁴ (25 °C). Aktiflik derişime eşit alınır. 0.1 M civarında gerçek pH metre, kalan H⁺'nın belirlediği bölgede yaklaşık 0.1 birim yüksek, tampon ve fazla baz bölgesinde yaklaşık 0.1 birim düşük okur.",
    },
    {
      heading: "Kısayollar nerede bozulur?",
      body: "Her ders kitabı formülü, yük denkliğinden bir terimi atmanın sonucudur. √(KₐC), asidin çok az iyonlaştığını (x ≪ C) varsayar; 0.001 M HF ise yüzde 54 iyonlaşır, bu yüzden formül 3.10 der, tam çözüm 3.27'dir. HH, [A⁻]'yı yalnız eklenen bazdan yazar, yani [H⁺] ≪ [Na⁺] varsayar; seyreltik HF'de asidin kendi verdiği F⁻ eklenen Na⁺ ile yarışır ve yarı yol pH'ı 3.19 değil 3.73 çıkar. K<sub>b</sub> formülü suyun OH⁻'sini atar; aynı HF'nin eşdeğerliğinde F⁻'nin ürettiği OH⁻ yalnız 0.9 × 10⁻⁷ M'dir, suyunkiyle aynı mertebede. Formül bu yüzden bazik bir çözeltiye 6.95 gibi imkânsız bir pH verir; tam çözüm 7.13'tür ve durum satırı nedenini yazar. Kural basit: atılan terim, tutulan terimin yanında küçük mü? Değilse formül değil, denklem.",
      formula: "x ≪ C ⇒ [H⁺] ≈ √(K<sub>a</sub>C) &nbsp;·&nbsp; [H⁺] ≪ [Na⁺] ⇒ HH",
      formulaNote:
        "Asit görece kuvvetli (Kₐ büyük) ve çözelti seyreltik oldukça ikisi birden bozulur. Sekme 02'deki HH tablosu hatayı her f için yazar.",
    },
  ],
  lab: {
    intro:
      "Sayfa dört sekmedir. <strong>01 · Kuvvetli asit – kuvvetli baz</strong> ve <strong>02 · Zayıf asit – kuvvetli baz</strong> sekmelerinde logaritmik derişim kaydırıcıları (C<sub>a</sub>, C<sub>b</sub>: 10⁻⁴ ile 1 M), erlendeki asit hacmi V<sub>a</sub>, İndikatör, Damla hacmi ve Akış hızı var. <strong>Büreti aç</strong>, <strong>Bir damla</strong> ve <strong>Sonuna kadar ekle</strong> eğriyi damla damla kaydeder (<kbd>Boşluk</kbd> büreti açar, <kbd>R</kbd> sekmeyi sıfırlar); eşdeğerlik kaydedilen noktalardan dpH/dV'nin tepesiyle ölçülür ve stokiyometriyle karşılaştırılır. Sekme 02'de asit menüsü yedi zayıf asit sunar (K<sub>a</sub>: OpenStax Ek H), bir Henderson–Hasselbalch tablosu tam çözümle yarışır ve indikatör uç noktası kartı rengin döndüğü hacmi eşdeğerlikle karşılaştırır. <strong>03 · Çok protonlu asitler ve indikatör</strong> sekmesinde büret yok: eğri hesaplanır, Eklenen NaOH hacmi kaydırıcısıyla gezilir ve yedi indikatörün hatası tabloya yazılır. <strong>04 · Bilinmeyen numune</strong> senin sınavın: sayfa burada eşdeğerliği ölçmez; Okuma imleci ile tepeyi ve yarısındaki pH'ı kendin bulur, Cevabı denetle'ye basarsın. Numune 1'in sıçraması 30 mL dolayındadır; öteki numaralar sana kalsın.",
    experiments: [
      {
        title: "Sıçrama derişimle kısalır",
        predict:
          "Sekme 01'de asit ve bazı birlikte yüz kat seyreltirsen eşdeğerlik hacmi değişir mi? Eşdeğerliğin 0.10 mL öncesi ile sonrası arasındaki sıçrama kaç birim kısalır? Fenolftalein hâlâ doğru hacimde pembeleşir mi?",
        do: "Açılış ayarıyla (0.100 M, 25 mL) Sonuna kadar ekle'ye bas ve kartları yaz. Sonra 0.001 M hazırına bas ve yine Sonuna kadar ekle. İstersen Derişim karşılaştırması kutusunu işaretle ve dört eğriyi üst üste gör.",
        observe:
          "İkisinde de stokiyometri 25.00 mL, ölçülen tepe 25.000 mL. Sıçrama kartı 0.1 M'de '3.70 → 10.30 (ΔpH 6.60)', 0.001 M'de '5.70 → 8.30 (ΔpH 2.60)'. Başlangıç pH'ı 1.00'den 3.00'e çıkar, 30.00 mL'deki pH 11.96'dan 9.96'ya iner. Fenolftaleinin uç noktası 25.00 mL (+0.02 %) iken 25.50 mL (+2.02 %) olur.",
        explain:
          "Eşdeğerliğin iki yanındaki fazla H⁺ ve OH⁻ derişimle orantılıdır; on kat seyreltme iki yanı da pH 7'ye birer birim yaklaştırır. Seyreltik çözeltide pH 9'a ([OH⁻] = 10⁻⁵ M) ulaşmak için 50 mL'de 0.5 µmol fazla OH⁻ gerekir; 0.001 M bazdan bu yarım mililitredir. İndikatör hatası damla ölçeğini aşar. Damla hacmini 1.00 mL yaparsan ölçülen tepe 24.996 mL'ye kayar ve durum satırı damlanın büyük olduğunu söyler.",
      },
      {
        title: "Yarı yolda pH = pKₐ ve ne zaman değil",
        predict:
          "0.100 M asetik asitte yarı yolda (12.50 mL) pH kaç olur? Seyreltik HF'de (pKₐ 3.19) aynı kural tutar mı? Tutmuyorsa hata hangi yönde olur?",
        do: "Sekme 02'yi varsayılanla aç ve Sonuna kadar ekle'ye bas; Henderson–Hasselbalch tablosunu oku, istersen HH eğrisini göster. Sonra Seyreltik HF (0.001 M) hazırına bas, başlangıçtaki durum satırını oku ve yine Sonuna kadar ekle.",
        observe:
          "Asetikte ölçülen V<sub>eş</sub>'in yarısında pH 4.75, pKₐ kartı '4.745 (ölçülen − tablo 0.000)'; f 0.10'da tam 3.80, HH 3.79. HF'de başlangıç 3.27, √(KₐC) formülü 3.10; durum satırı K<sub>b</sub> formülünün eşdeğerlikte 6.95 verdiğini de şimdiden yazar. Yarı yolda pH 3.73, pKₐ kartı '3.194 (ölçülen − tablo +0.541)'; f 0.10'da tam 3.35, HH 2.24 (hata −1.11). Durum satırı en büyük HH hatasını 1.11 olarak yazar.",
        explain:
          "HH, [A⁻]'yı eklenen bazdan, [HA]'yı kalan asitten yazar ve asidin kendi verdiği H⁺'yı yok sayar. Asetikte yarı yolda [H⁺] = 1.8 × 10⁻⁵ M, [Na⁺] ise 0.033 M: ihmal binde birin altında. 0.001 M HF'de [H⁺] = 1.8 × 10⁻⁴ M, [Na⁺] = 3.3 × 10⁻⁴ M: ihmal edilen terim tutulanın yarısı kadar. Tampon bölgesinin asidik ucunda HH bu yüzden pH'ı düşük tahmin eder: asidin kendi iyonlaşmasıyla doğan fazla A⁻'yı görmez.",
      },
      {
        title: "Eşdeğerlik 7'de değil; HCN'de sıçrama da yok",
        predict:
          "HCN'nin Kₐ'sı asetik asidinkinden yaklaşık 37 000 kat küçüktür. Eşdeğerlikte pH kaç olur? Sıçrama görünür mü? Fenolftalein ne zaman pembeleşmeye başlar?",
        do: "Önce <a href='#esdegerlik-atolyesi'>iki asit için hacim ve pH tahminlerini kaydet</a>. Asetik asit eğrisini eşdeğerliğe kadar çiz ve kartlarını oku. Ardından sekme 02'de HCN (0.1 M) hazırına bas, büreti aç ve İndikatör rengi kartını izle. En sonda Sonuna kadar ekle.",
        observe:
          "Asetikte eşdeğerlik pH'ı 8.72, K<sub>b</sub> formülü de 8.72 (fark 0.00). HCN'de 11.00 ve formül 11.00. Fenolftalein daha 1.2 mL'de pembeleşmeye başlar; İndikatör uç noktası kartı '8.22 mL (−67.10 %)' yazar: rengin yarı yolu eşdeğerlikten 16.78 mL önce gelir. Ölçülen V<sub>eş</sub> 24.948 mL (−0.052) ve durum satırı eğimin tepesinin eşdeğerlikten 0.05 mL önce geldiğini yazar.",
        explain:
          "Eşlenik baz CN⁻ için K<sub>b</sub> = K<sub>w</sub>/K<sub>a</sub> = 2.0 × 10⁻⁵; 0.0500 M CN⁻ sudan OH⁻ koparır ve pH 11'e çıkar. ±0.10 mL arasında pH yalnız 10.96'dan 11.04'e değişir: CN⁻'nin ürettiği 10⁻³ M OH⁻, fazla 0.10 mL bazın getirdiği 2 × 10⁻⁴ M'yi gölgede bırakır. Fenolftaleinin aralığı tampon bölgesine (pKₐ 9.31) düşer; renk 20 mL boyunca yavaşça koyulaşır. Bu yüzden çok zayıf asitler doğrudan titre edilmez.",
      },
      {
        title: "Fosforik asit: üç proton, iki basamak",
        predict:
          "25 mL 0.100 M H₃PO₄ üç proton taşır. 0.100 M NaOH ile kaç sıçrama görürsün? Hangi indikatör hangi protonu sayar?",
        do: "Sekme 03'ü varsayılanla aç. 1. eşdeğerliğe git ve 2. eşdeğerliğe git düğmelerine bas, Baskın tür kartını ve α grafiğini izle. İndikatör menüsünde yedi indikatörü tek tek seç ve tablodaki yargıyı oku.",
        observe:
          "25.00 mL'de ölçülen 25.000, pH 4.70 (amfoter formül 4.67), sıçrama 1.66; baskın tür H₂PO₄⁻ (%99). 50.00 mL'de 49.999, pH 9.67 (formül 9.79), sıçrama 2.17. 75.00 mL'de 'sıçrama yok' (ΔpH 0.05). Bromkrezol yeşili 24.97 mL'de (−0.14 %) uygun, fenolftalein 49.62 mL'de (−0.76 %) kabul edilebilir, bromtimol mavisi 32.03 mL'de hiçbir noktaya denk gelmez.",
        explain:
          "Ardışık K'lar 10⁴ kattan fazla ayrık olduğu için ilk iki proton ayrı ayrı sayılır. Üçüncüde PO₄³⁻ o kadar güçlü bir bazdır ki (K<sub>b</sub> ≈ 0.024) 0.025 M'lik çözeltide yüzde 60'ı sudan protonunu geri alır: üçüncü proton hiç tam kopmaz, basamak oluşmaz. Fenolftalein ikinci protonu sayar; asidin derişimini doğru bulmak için 49.62 mL'yi ikiye bölmen gerekir.",
      },
    ],
  },
  wow: [
    {
      title: "İki dakikalık iş değil, dört damlalık iş",
      body: "0.100 M HCl titrasyonunda 24.90 mL'den 25.10 mL'ye geçerken [H⁺], 2.0 × 10⁻⁴ M'den 5.0 × 10⁻¹¹ M'ye iner: dört milyon kat. Gerçek bir büret damlası 0.05 mL civarında olduğu için bu fark aşağı yukarı dört damladır. Ortadaki iki damla, 24.95'ten 25.05 mL'ye, pH'ı 4.00'ten 10.00'a taşır: fenolftaleinin bütün renk aralığı bu iki damlanın içindedir. Sayfanın Sıçrama kartı bunu her ayarda hesaplar: açılışta '3.70 → 10.30 (ΔpH 6.60)'.",
    },
    {
      title: "pH metreyi limon suyu icat ettirdi",
      body: "Narenciye kooperatifi Sunkist, satılamayan limonlardan pektin ve sitrik asit üretiyor, ürüne koruyucu olarak kükürt dioksit katıyordu. Kükürt dioksit indikatör renklerini de hidrojen elektrotunu da bozuyordu; cam elektrot etkilenmiyordu ama sinyali çok zayıftı ve kolay kırılıyordu. Şirketin kimyageri Glen Joseph, Caltech'te kimya hocası olan Arnold Beckman'a danıştı. Beckman ölçümü hassaslaştırmaya uğraşmak yerine sinyali bir elektron tüpüyle yükseltti ve 1934'te bu 'asitlik ölçer' için patent başvurusu yaptı. Cihaz ilk ticari olarak başarılı elektronik pH ölçeri oldu; bugün titrasyon eğrileri çoğunlukla aynı ilkeyle, cam elektrot ve yükselteçle çizilir.",
    },
    {
      title: "Sørensen 'p'yi hiç açıklamadı",
      body: "Sørensen 1909'da Almanca şöyle yazdı: 'p sayısı için <em>Wasserstoffionenexponent</em> (hidrojen iyonu üssü) adını ve p<sub>H</sub> gösterimini öneriyorum.' Yani p onun için önce bir sayının, üssün adıydı; harfi neden seçtiğini söylemedi. Almanca <em>Potenz</em>, Fransızca <em>puissance</em> ve Danca <em>potens</em> (hepsi 'kuvvet', yani üs) en sık önerilen açıklamalardır. Bazı kitaplarda geçen Latince <em>pondus hydrogenii</em> ise Sørensen'in yazılarında yer almaz; sonradan yapılmış bir yorumdur.",
    },
  ],
  worked: {
    title: "Seyreltik HF'de yarı yol: formül 3.19, denklem 3.73",
    prompt:
      "25.00 mL 0.00100 M HF (K<sub>a</sub> = 6.4 × 10⁻⁴, pK<sub>a</sub> = 3.19), 0.00100 M NaOH ile titre ediliyor. 12.50 mL baz eklendiğinde, yani tam yarı yolda, pH kaçtır? Henderson–Hasselbalch'ın cevabıyla karşılaştır ve farkın nereden geldiğini göster. (25 °C, aktiflik ≈ derişim.)",
    steps: [
      "Seyrelmeyi hesapla. Toplam hacim 37.50 mL. Toplam HF (HF + F⁻): 0.02500 mmol / 37.50 mL = 6.67 × 10⁻⁴ M. Na⁺: 0.01250 mmol / 37.50 mL = 3.33 × 10⁻⁴ M. HH'ye göre [F⁻] = [HF] olduğundan pH = pK<sub>a</sub> = 3.19.",
      "Yük denkliğini yaz: [H⁺] + [Na⁺] = [F⁻] + [OH⁻]. pH 3–4 civarında [OH⁻] ≈ 10⁻¹¹ M, atılabilir. [F⁻] = C·K<sub>a</sub>/([H⁺] + K<sub>a</sub>) yazılınca tek bilinmeyen h = [H⁺] kalır.",
      "Paydaları temizle: h² + ([Na⁺] + K<sub>a</sub>)h − K<sub>a</sub>(C − [Na⁺]) = 0, yani h² + 9.73 × 10⁻⁴ h − 2.13 × 10⁻⁷ = 0. Pozitif kök h = 1.84 × 10⁻⁴ M, pH = 3.73.",
      "Denetle: [F⁻] = 5.18 × 10⁻⁴ M, [HF] = 1.49 × 10⁻⁴ M; oran 3.47, log 3.47 = 0.54 ve 3.19 + 0.54 = 3.73. HH denklemi gerçek derişimlerle doğrudur; yanlış olan [F⁻] = [Na⁺] varsayımıdır. Asidin kendisi, eklenen bazın yarısından fazla, 1.84 × 10⁻⁴ M F⁻ üretmiştir.",
      "Karşılaştır: 0.100 M asetik asitte aynı noktada h = 1.8 × 10⁻⁵ M, [Na⁺] = 0.033 M; ihmal binde birin altındadır ve HH ile tam çözüm aynı pH'ı verir. Kısayolun ölçütü: h ≪ [Na⁺].",
    ],
    result:
      "Bu seyreltik HF çözeltisinde yarı eşdeğerlik hacmi 12,50 mL’dir. Yük ve kütle dengesi pH’ı 3,73 verir. Doğrudan pKₐ değerini kullanmak 3,19 sonucunu doğurur. Yarı hacim, başlangıçtaki asidin yarısına karşılık gelen miktarda baz eklediğini söyler. Çözeltide kalan iki türün derişimlerinin tam eşit olduğunu tek başına göstermez.",
  },
  misconceptions: [
    {
      myth: "Eşdeğerlik noktasında pH her zaman 7'dir.",
      truth:
        "Yalnızca kuvvetli asit ile kuvvetli baz için, 25 °C'de öyledir. Eşdeğerlikte erlende eşlenik baz kalır: sayfada 0.1 M asetik asitte 8.72, HCN'de 11.00 okunur. 'Nötrleşme' sözcüğü tepkimeyi anlatır, sonucun nötr olduğunu değil.",
    },
    {
      myth: "Yarı eşdeğerlikte pH her zaman pKₐ'ya eşittir.",
      truth:
        "Bu, Henderson–Hasselbalch'ın bir sonucudur ve HH asidin kendi iyonlaşmasını yok sayar. 0.1 M asetikte tutar (4.75 ile 4.745), 0.001 M HF'de tutmaz: 3.73 ile 3.19. Kuvvetli asitte ise yarı yol pH'ı bir pKₐ değil, yalnızca kalan H⁺ derişimidir; bilinmeyen numune sekmesi bunu sana hatırlatır.",
    },
    {
      myth: "İndikatör rengini değiştirdiği an eşdeğerlik noktasıdır.",
      truth:
        "Renk değişimi <strong>uç nokta</strong>dır, yani gözlem; eşdeğerlik mol hesabıdır. İkisi ancak indikatörün aralığı sıçramanın içine düşerse çakışır. HCN titrasyonunda fenolftalein 8.2 mL dolayında yarı pembedir, eşdeğerlik 25.00 mL'dedir; fosforik asitte bromtimol mavisi 32.03 mL'de, hiçbir eşdeğerliğin yakınında olmayan bir yerde döner.",
    },
    {
      myth: "Zayıf asidi nötrleştirmek için daha az baz gerekir.",
      truth:
        "Güç ile miktar ayrı şeylerdir. Aynı derişimde 25 mL HCl de asetik asit de tam 25.00 mL 0.100 M NaOH ister; sekme 01 ve 02'de stokiyometri kartı aynı sayıyı gösterir. Zayıf asit protonlarını hemen vermez, ama baz geldikçe dengesi kayar ve sonunda hepsini verir.",
    },
  ],
  glossary: [
    {
      term: "Titrant",
      definition:
        "Büretten damla damla eklenen, derişimi bilinen çözelti; derişimi aranan çözeltiye (analit) katılır.",
    },
    {
      term: "Eşdeğerlik noktası",
      definition:
        "Eklenen titrantın analitle tam stokiyometrik oranda tepkimeye girdiği hacim; mol hesabıyla bulunur, eğride en dik noktanın çevresindedir.",
    },
    {
      term: "Uç nokta",
      definition:
        "Deneyde gözlenen bitiş: indikatörün renk değiştirdiği ya da eğrinin en dik olduğu hacim; iyi bir titrasyonda eşdeğerlikten bir damladan az uzaktadır.",
    },
    {
      term: "İndikatör",
      definition:
        "Asit ve baz biçimleri farklı renkte olan, kabaca pKₐ ± 1 aralığında renk değiştiren zayıf bir asit ya da baz.",
    },
    {
      term: "Tampon çözelti",
      definition:
        "Zayıf bir asit ile eşlenik bazının karışımı; az miktarda eklenen asit ya da baza karşı pH'ını büyük ölçüde korur.",
    },
    {
      term: "pK<sub>a</sub>",
      definition:
        "Asitlik sabitinin eksi logaritması, pKₐ = −log Kₐ; değer küçüldükçe asit kuvvetlenir. Asetik asit için 4.74.",
    },
    {
      term: "Yük denkliği",
      definition:
        "Çözeltide artı yüklerin toplam derişiminin eksi yüklerinkine eşit olması; denge sabitleriyle birlikte [H⁺] için tek bir denklem verir.",
    },
    {
      term: "Amfoter tür",
      definition:
        "Hem proton verebilen hem alabilen tür; H₂PO₄⁻ gibi. Ara eşdeğerlikte pH yaklaşık iki komşu pKₐ'nın ortalamasıdır.",
    },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisede titrasyon eğrisi parça parça hesaplanır: başlangıç, tampon bölgesi, eşdeğerlik, fazla baz; her bölgeye ayrı bir kısayol. Analitik kimya dersinde bu parçalar tek bir sistemde birleşir: <strong>yük dengesi</strong> ve <strong>kütle dengesi</strong>, Kₐ ve K<sub>w</sub> ile birlikte yazılır ve [H⁺] için tek bir denklem çıkar. Bu sayfa da tam bunu yapar ve kısayolları yalnız karşılaştırma için gösterir. Bir sonraki adım <em>aktiflik</em>tir: pH aslında H⁺'nın derişiminden değil aktifliğinden tanımlanır; 0.1 M iyonik çözeltide tek yüklü bir iyonun aktiflik katsayısı Debye–Hückel tahminiyle kabaca 0.8'dir, log 0.8 ≈ −0.1. Kuvvetli asit bölgesinde [H⁺] stokiyometriyle sabit olduğu için pH metre buradakinden yaklaşık 0.1 yüksek okur; tamponda ise oran [A⁻]'nın aktifliğiyle kurulur ve görünür pKₐ yaklaşık 0.1 küçük çıkar. Sıcaklık da girer: K<sub>w</sub> ve Kₐ değişir, 25 °C dışında nötr pH 7.00 değildir.",
      "Aynı matematik biyokimyada ve tıpta her gün kullanılır. Kanın pH'ı dar bir aralıkta tutulur; karbonik asit–bikarbonat tamponu akciğerlerin CO₂ atışı ve böbreklerle birlikte çalışır. Proteinlerin yükü pH ile değişir; amino asitlerin titrasyon eğrisinden izoelektrik nokta çıkar. Endüstride titrasyon bugün çoğunlukla otomatik titratörlerle yapılır: cam elektrot eğriyi çizer, yazılım uç noktayı birinci türevin tepesi ya da ikinci türevin sıfırı olarak bulur, yani sekme 01'deki iki ölçüm kartının yaptığını. Gerçek elektrot ise ±0.01–0.02 pH birimi gürültüyle okur; türev gürültüyü büyüttüğü için oradaki tepe buradakinden çok daha yayvandır.",
    ],
    topics: [
      "Yük ve kütle dengesi",
      "Çok protonlu asitler ve dağılım (α) diyagramları",
      "Aktiflik, iyonik şiddet ve Debye–Hückel",
      "Potansiyometrik titrasyon ve türev analizi",
      "Kan tamponu ve asit-baz fizyolojisi",
      "Amino asitler ve izoelektrik nokta",
      "Sayısal kök bulma: ikiye bölme ve Newton yöntemi",
    ],
  },
  quiz: [
    {
      question:
        "0.100 M HCl, 0.100 M NaOH ile titre edilirken eşdeğerlikten 0.10 mL önce pH 3.70'tir. Asit ve bazın ikisi de 0.0100 M olsaydı (V<sub>a</sub> yine 25 mL), aynı noktada pH kaç olurdu?",
      options: ["3.70", "4.70", "5.70", "7.00"],
      answer: 1,
      explanation:
        "Eşdeğerlikten 0.10 mL önce kalan H⁺ miktarı C<sub>b</sub> × 0.10 mL'dir ve toplam hacim aynıdır; derişim on kat düşünce [H⁺] de on kat düşer, pH bir birim artar: 4.70. Fazla baz tarafında da pH 10.30'dan 9.30'a iner, sıçrama iki birim kısalır. Sekme 01'de Derişim karşılaştırması bunu tek bakışta gösterir.",
    },
    {
      question:
        "Aşağıdaki titrasyonların hangisinde (hepsinde C<sub>a</sub> = C<sub>b</sub>) yarı yoldaki pH, Henderson–Hasselbalch'ın verdiği pKₐ'dan en çok sapar?",
      options: [
        "0.1 M asetik asit (Kₐ 1.8 × 10⁻⁵)",
        "0.1 M HCN (Kₐ 4.9 × 10⁻¹⁰)",
        "0.001 M HF (Kₐ 6.4 × 10⁻⁴)",
        "0.1 M HClO (Kₐ 2.9 × 10⁻⁸)",
      ],
      answer: 2,
      explanation:
        "HH, asidin kendi verdiği [H⁺]'yı eklenen bazın [Na⁺]'sı yanında ihmal eder. Bu ihmal Kₐ büyüdükçe ve çözelti seyreldikçe bozulur; en büyük Kₐ ile en küçük derişim aynı seçenekte: 0.001 M HF'de yarı yol pH'ı 3.73, pKₐ 3.19. Öteki üçünde sapma 0.01 pH biriminin altındadır.",
    },
    {
      question:
        "25.00 mL fosforik asit 0.100 M NaOH ile titre ediliyor ve fenolftalein 49.62 mL'de renk değiştiriyor. Bir öğrenci asidi tek protonlu sanarsa derişimini kaç bulur?",
      options: ["0.0500 M", "0.100 M", "0.198 M", "0.298 M"],
      answer: 2,
      explanation:
        "0.100 × 49.62 / 25.00 = 0.198 M. Oysa fenolftalein ikinci eşdeğerliği gösterir: o hacimde her H₃PO₄ iki proton vermiştir, doğru derişim 0.198 / 2 ≈ 0.099 M, yani 0.100 M'lik asit (fark indikatörün −0.76 %'lik hatasıdır). Üçüncü proton sıçrama vermediği için hiçbir indikatör onu saymaz.",
    },
  ],
  next: [
    {
      href: "ph-indikator.html",
      title: "pH ve İndikatörler: Logaritmik Ölçek, Su Dengesi ve Renk",
      why: "Buradaki erlen rengi temsilî bir karışımdır. Orada İndikatörler ve renk sekmesinde rengin soğurma tayfından nasıl doğduğunu ve spektrofotometrik pK ölçümünü gör; aynı sayfada çok seyreltik HCl'de suyun pH'a katkısı da hesaplanır.",
    },
    {
      href: "kimyasal-denge-ve-gibbs-enerjisi.html",
      title: "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      why: "Kₐ, K<sub>b</sub> ve K<sub>w</sub> birer denge sabitidir. Q ile K'nın karşılaştırılmasını oradaki Q, K ve Le Chatelier sekmesinde, ΔG° = −RT ln K bağını ΔG°, ΔG ve K sekmesinde dene.",
    },
    {
      href: "elektrokimya.html",
      title: "Elektrokimya Laboratuvarı: Hücre, Nernst, Faraday",
      why: "pH metre bir voltmetredir. Nernst ve derişim hücresi sekmesinde derişim on kat değişince gerilimin 59.16 mV kaydığını gör: cam elektrodun bir pH birimi başına okuduğu gerilim budur.",
    },
    {
      href: "denklem-denklestirme.html",
      title: "Kimyasal Denklem Denkleştirme: Atom Sayımı, Matris Yöntemi ve Stokiyometri",
      why: "H₃PO₄ + 2NaOH'taki '2' olmadan çok protonlu asidin hesabı çöker. Nötrleşme dahil hazır tepkimelerde katsayıları bul; Stokiyometri sekmesinde mol oranının kütleye nasıl çevrildiğini gör.",
    },
  ],
  sources: [
    {
      title: "OpenStax · Chemistry 2e, 14.7 Acid-Base Titrations",
      url: "https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations",
      note: "Titrasyon eğrileri, Tablo 14.2 (sayfanın tam çözümünün karşılaştırıldığı pH değerleri) ve Şekil 14.19'daki indikatör aralıkları. Şekil metil oranj için metil kırmızısının 4.2–6.3 aralığını verir; sayfa onun yerine 3.1–4.4 kullanır.",
    },
    {
      title: "OpenStax · Chemistry 2e, Appendix H: Ionization Constants of Weak Acids",
      url: "https://openstax.org/books/chemistry-2e/pages/h-ionization-constants-of-weak-acids",
      note: "Sayfadaki bütün Kₐ değerlerinin (asetik, formik, HF, HNO₂, HClO, HCN, H₃BO₃, fosforik, karbonik, oksalik) kaynağı; 25 °C, iki anlamlı basamak.",
    },
    {
      title: "Wikipedia · Titration",
      url: "https://en.wikipedia.org/wiki/Titration",
      note: "İngilizce; sözcüğün kökeni, Descroizilles'in 1791 büreti, Gay-Lussac'ın 1824 'büret' ve 'pipet' sözcükleri, 1828 'titrer' fiili ve Mohr'un 1855 ders kitabı.",
    },
    {
      title: "Wikipedia · pH",
      url: "https://en.wikipedia.org/wiki/PH",
      note: "İngilizce; Sørensen'in 1909 gösterimi ve 1924 düzeltmesi, 'p' harfinin tartışmalı anlamı, Beckman'ın 1934 elektronik pH ölçeri.",
    },
  ],
  revision: "Aralık 2026",
};
