window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ph-indikator"] = {
  "predict": "pH 5’ten 9’a çıkacak. Çemberin iki eşit parçaya ayrıldığı anda pH’ın kaç olacağını düşünüyorsun?",
  "transfer": {
    "prompt": "Bir göletin pH’ı 7,1’den 8,1’e çıkmış. Bromtimol mavisiyle yaptığın 498 nm ölçümü dünle aynı. İki kayıt birbiriyle çelişiyor mu? Başka hangi ölçümle karar verirsin?",
    "answer": "Bu modelde 498 nm’de iki biçim eşit ölçüde ışık soğurur. Boya miktarı ve ışık yolu aynıysa iki farklı pH aynı okumayı verebilir. 616 nm’de tekrar ölçerim. pH yükselince baz biçimi arttığından bu ışığın daha küçük bir payının geçmesini beklerim."
  },
  "slug": "ph-indikator",
  "title": "pH ve İndikatörler: Su Dengesi, Logaritma ve Renk",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki göstergenin renk geçişlerini karşılaştır. Aynı çözeltinin değişimini bir ışık demetinin neden kaçırdığını ölç.",
  "hook": "Göstergenin iki biçimi eşit miktardaysa çözelti nötr müdür? Aynı çözeltiden iki tüpe örnek aldın. Birine eklediğin gösterge renk geçişinin tam ortasında. Öteki hâlâ ilk rengine yakın. Aynı pH’ta bu farkı ne açıklayabilir?",
  "bigIdea": "<strong>Nötr bir çözeltide</strong> hidronyum (H₃O⁺) ve hidroksit (OH⁻) derişimleri eşittir. Bir göstergenin iki biçimi ise pH o göstergenin pKa değerine geldiğinde eşitlenir. Çember yalnızca göstergenin iki biçimini sayıyor.",
  "story": [
    "İlk tüpteki boyayı biraz daha derişik düşün. Aynı pH’ta bile renk daha koyu görünebilir. Bu yüzden bir indikatörle ölçüm yaparken karşılaştırma çözeltilerine aynı miktarda boya ekler, ışığa aynı uzunlukta bir yol verirsin. Böylece değişen sinyali boyanın iki biçimi arasındaki dengeye bağlayabilirsin.",
    "Asitliği renkle okumak, pH sözcüğünden yüzyıllarca eskidir. Turnusolün İngilizce adı <em>litmus</em>, Eski İskandinavcada 'boya yosunu' anlamına gelen <em>litmosi</em>'den gelir; sözcüğün bilinen tek Orta Çağ kaydı, 1316 tarihli bir Norveç yasasının kürk gümrüğü bölümüdür. Kaynaklar Katalan hekim Arnaldus de Villa Nova'nın 1300 dolaylarında likenlerden çıkarılan bu boyayla asitleri ve bazları incelediğini, onu asitlik testi olarak kullanan bilinen ilk kişi olduğunu yazar. Turnusol tek bir molekül değildir: 10–15 boyanın karışımıdır, üretimi uzun süre sır gibi saklanmıştır; bilinen bir tarifte likenler soda ve amonyak çözeltisinde dört hafta kadar bekletilir ve renk kırmızıdan mora, sonra maviye döner. Sayfanın turnusol için tayf hesaplamamasının nedeni de budur: bu karışımın yayımlanmış tek bir soğurma tayfı yoktur, şeridi kaynaktaki renk aralığından çizilir.",
    "Rengin neden değiştiğini anlamak için önce suyun içinde ne olduğunu bilmek gerekiyordu. 1870'lerin ikinci yarısında Würzburg'da Friedrich Kohlrausch, elektrotlarda elektroliz ürünleri birikmesin diye alternatif akım kullanarak tuz ve asit çözeltilerinin iletkenliğini büyük bir hassasiyetle ölçtü ve zayıf elektrolitlerde tuhaf bir şey gördü: çözelti seyreldikçe molar iletkenlik artıyordu, yani moleküllerin giderek daha büyük bir kesri iyonlarına ayrılıyordu. İyon kuramının kurucuları Arrhenius, Ostwald ve van 't Hoff, Kohlrausch'tan gelen yöntem ve aletlerle yetişti. Arrhenius'un 1884'te ortaya attığı iyonlaşma kuramında (hikâyesi Asit-Baz Titrasyonu defterinde) asit suda H⁺ veren maddeydi ve su da kendi kendine iyonlaşıyordu: en saf suyun bile az da olsa akım iletmesinin nedeni buydu. Ostwald, seyreltmeyle büyüyen ayrışmayı kütle etkisi yasasıyla birleştirip <strong>seyreltme yasası</strong> diye bilinen formüle döktü. Sayfadaki 'Ostwald yasası' kartı odur ve sayfa onun nerede yanıldığını da gösterir: yasa suyun kendi iyonlarını hesaba katmaz. Sørensen 1909'da bu küçücük derişimleri pH ile yazmayı önerdi; ölçeğin ortasındaki 7 de suyun dengesinden gelir: 25 °C'de K<sub>w</sub> ≈ 10⁻¹⁴ olduğu için saf suda iki iyonun her biri yaklaşık 10⁻⁷ mol/L'dir. Ama K<sub>w</sub> sıcaklıkla değişir; sayfanın ilk sekmesi tam bunu gösterir.",
    "İndikatörün sırrı ise molekülün içindedir. Proton kaybı yalnızca yükü değil, molekülün elektronlarının yayıldığı bağ sistemini de değiştirir; bu yüzden iki biçim farklı dalga boylarını soğurur. Fenolftalein bunun en temiz örneğidir: Adolf von Baeyer'in 1871'de sentezlediği bu molekül, nötr ve asidik çözeltide renksiz bir halka (lakton) biçimindedir; iki proton kaybedince halka açılır ve pembe In²⁻ biçimi doğar. Kuvvetli bazda bir OH⁻ daha bağlanır, elektron sistemi bölünür ve renk yavaşça kaybolur. Mutfakta da aynı kimya çalışır: kırmızı lahananın antosiyaninleri asitte kırmızı, bazda mavidir; lahana suyu sirkede kırmızıya, karbonat çözeltisinde maviye döner. Bugün bu renk değişimi bir ölçüm aracıdır: spektrofotometre her dalga boyunda soğurbanlığı ölçer ve pK<sub>In</sub>, sayfanın son panelindeki gibi bir eğri uydurmayla bulunur."
  ],
  "core": [
    {
      "heading": "pH bir birim artarsa",
      "body": "Seyreltik bir çözeltide pH 6’dan 7’ye çıkınca hidronyum derişimi yaklaşık onda birine iner. pH 8’e çıkınca başlangıçtaki değerin yüzde birine düşer. Bu ölçek on katlık değişimleri birer adımla anlatır.",
      "formula": "pH = −log[H₃O⁺] &nbsp;·&nbsp; [H₃O⁺] = 10<sup>−pH</sup> mol/L",
      "formulaNote": "Logaritmanın içine birimsiz sayı girer: derişim 1 mol/L'ye bölünmüş alınır. Kesin tanımda derişimin yerini etkinlik alır ('Tam pH' kartına bak).",
      "more": "Logaritma, etkinlik ve ölçeğin uçları",
      "further": [
        "Mide özsuyunda (pH 1.4) H₃O⁺ derişimi kandakinin (pH 7.4) yaklaşık bir milyon katıdır; iki sayı arasında yalnızca altı birim var. pH bu yüzden bir <strong>logaritmik ölçek</strong>tir: [H₃O⁺]'yi 10'un kuvveti olarak yazar ve üssün işaretini çevirir. Bir birim on kat, üç birim bin kat demektir; 0.30 birim bile iki kat eder, çünkü log 2 = 0.301. Suda serbest bir proton dolaşmaz, bir su molekülüne bağlanır; [H⁺] ile [H₃O⁺] aynı şeyin iki yazılışıdır. Sayfadaki şeridin üstünde [H₃O⁺], altında [OH⁻] on katlık basamaklarla yazılıdır. 0 ile 14 bir duvar değildir: derişik kuvvetli asitte pH sıfırın altına inebilir, derişik kuvvetli bazda 14'ün üstüne çıkabilir; kaydırıcı bu yüzden −1'den 15'e uzanır ve uçları 'derişik' diye işaretler."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Suyun iki iyonu",
      "body": "İki su molekülü bir proton alışverişi yaptığında bir H₃O⁺ ve bir OH⁻ oluşur. Saf suyu ısıttığında ikisinin de derişimi artabilir. İkisi eşit kaldığı sürece su nötrdür.",
      "formula": "K<sub>w</sub> = [H₃O⁺][OH⁻] &nbsp;·&nbsp; pH<sub>nötr</sub> = ½·pK<sub>w</sub>(T) &nbsp;·&nbsp; d ln K<sub>w</sub>/dT = ΔH°/(RT²)",
      "formulaNote": "Sonuncusu van 't Hoff denklemidir. Sıcaklığı 20 ve 30 °C yap: K<sub>w</sub> kartının notu pK<sub>w</sub> = 14.165 ve 13.833 yazar. ln(K<sub>30</sub>/K<sub>20</sub>) = 2.303 × 0.332 = 0.764, ΔH° = 8.314 J mol⁻¹ K⁻¹ × 0.764 / (1/293.15 K − 1/303.15 K) ≈ 56 kJ/mol. Kaynaklardaki 55.8 kJ/mol'e yakındır: kuvvetli asit ile kuvvetli bazın nötrleşme ısısının ters işaretlisi.",
      "more": "Sıcaklıkla değişen nötr pH’ı hesapla",
      "further": [
        "En saf su bile yalnız moleküllerden oluşmaz: iki su molekülü arada bir proton alışverişi yapar, 2H₂O ⇌ H₃O⁺ + OH⁻. 25 °C'de bu dengenin sabiti K<sub>w</sub> = 1.01·10⁻¹⁴'tür (pK<sub>w</sub> = 13.995); saf suda iki iyon eşit derişimdedir, her biri 1.0·10⁻⁷ mol/L. Yaklaşık 550 milyon su molekülüne bir H₃O⁺ düşer. Denge durgun değildir: tek bir molekül kabaca on saatte bir iyonlaşır, H₃O⁺ ile OH⁻'nin yeniden birleşmesi ise bilinen en hızlı tepkimelerden biridir (hız sabiti 1.3·10¹¹ L mol⁻¹ s⁻¹). Tepkime ısı alır, bu yüzden ısıtınca denge sağa kayar: K<sub>w</sub> 0 °C'de 1.13·10⁻¹⁵, 37 °C'de 2.39·10⁻¹⁴, 100 °C'de 5.60·10⁻¹³'tür; 0'dan 100 °C'ye yaklaşık 500 kat büyür. <strong>Nötr</strong>, [H₃O⁺] = [OH⁻] demektir ve bu pH = pK<sub>w</sub>/2'de olur: 0 °C'de 7.47, 25 °C'de 7.00, 37 °C'de 6.81, 100 °C'de 6.13. Kaynayan saf su asidik değildir; yalnızca iki iyondan da daha çok içerir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Çok seyreltik asitte suyun payı",
      "body": "Bir litreye 10⁻⁸ mol HCl eklediğinde yalnızca asidi sayarsan pH 8 çıkar. Bu sonuç seni uyarmalı. Saf suyun kendi sağladığı iyonlar bu kadar az asidin getirdiklerinden daha çoktur.",
      "formula": "[H₃O⁺] = K<sub>w</sub>/[H₃O⁺] + c·K<sub>a</sub>/([H₃O⁺] + K<sub>a</sub>)",
      "formulaNote": "Sol yan tek artı yük, sağ yan OH⁻ ile A⁻. h büyüdükçe sol yan artar, sağ yan azalır; kök tektir ve sayfa onu log h üzerinde ikiye bölmeyle 10⁻¹¹ pH'a kadar bulur.",
      "more": "Yük ve kütle denkliklerini HCl üzerinde çöz",
      "further": [
        "Bir çözeltinin pH'ını kesin bulmak için üç tür denklem yeter: denge sabitleri (K<sub>a</sub>, K<sub>w</sub>), <strong>kütle denkliği</strong> (asidin bütün biçimlerinin toplamı c'dir) ve <strong>yük denkliği</strong> (artı yüklerin toplam derişimi eksi yüklerinkine eşittir). Tek protonlu zayıf asit HA için bunlar birleşince tek bilinmeyenli bir denklem kalır. Ders kitabının kısa yolu, [H₃O⁺] = √(K<sub>a</sub>·c), bu denklemden iki terim atar: suyun OH⁻'sini ve ayrışan kısmı (c − x ≈ c). Biri bozulunca kısa yol çöker. Sayfada asetik asit 0.1 M'de tam çözüm 2.881, kısa yol 2.878 verir; 10⁻⁵ M'de 5.148'e karşı 4.878: moleküllerin yüzde 71'i ayrışmıştır ve 'az ayrışma' varsayımı çökmüştür. Kısa yol ancak c ≳ 2 mM'de 0.02 birim içinde kalır. Son bir sınır daha var: hesap derişimle yapılır, ölçülen pH ise <strong>etkinliğe</strong> bağlıdır, a = γ·c. 0.1 M HCl'de iyonlar birbirini perdeler; Davies denklemi γ ≈ 0.78 verir ve pH 1.000 yerine yaklaşık 1.11 olur. Sayfa bu durumda 'Model sınırında' uyarısı yazar.",
        "<strong>Suyun payını ayıran sayısal örnek</strong>",
        "25 °C'de 1.0·10⁻⁸ mol/L HCl çözeltisinin pH'ını tam olarak hesapla (sayfanın 25 °C değeri: pK<sub>w</sub> = 13.9945, K<sub>w</sub> = 1.013·10⁻¹⁴). H₃O⁺'nın ne kadarı sudan gelir? −log c neden yanılır?",
        "Türleri ve denklemleri yaz. HCl tamamen ayrışır: [Cl⁻] = c = 1.0·10⁻⁸ mol/L. Su da iyonlaşır: [H₃O⁺][OH⁻] = K<sub>w</sub>. Yük denkliği: [H₃O⁺] = [Cl⁻] + [OH⁻].",
        "Tek bilinmeyene indir: h = [H₃O⁺] dersen h = c + K<sub>w</sub>/h, yani h² − c·h − K<sub>w</sub> = 0. Fiziksel (artı) kök: h = (c + √(c² + 4K<sub>w</sub>))/2.",
        "Sayıları yerleştir: c² = 1.0·10⁻¹⁶ ve 4K<sub>w</sub> = 4.05·10⁻¹⁴ (mol/L)²; toplam 4.06·10⁻¹⁴ (mol/L)², karekökü 2.015·10⁻⁷ mol/L. h = (0.100·10⁻⁷ + 2.015·10⁻⁷)/2 = 1.058·10⁻⁷ mol/L, pH = −log(1.058·10⁻⁷) = 6.976.",
        "Payları ayır: [OH⁻] = K<sub>w</sub>/h = 9.58·10⁻⁸ mol/L. Suyun iyonlaşması her OH⁻ için bir H₃O⁺ üretir, bu yüzden sudan gelen pay [OH⁻]/h = 0.905'tir: H₃O⁺'nın yüzde 90.5'i suyun kendisinden gelir, asit yalnız yüzde 9.5 katar.",
        "Yaklaşımı sına ve sayfada dene: −log c = 8.000, fark +1.024 pH. −log c ancak c, √K<sub>w</sub> ≈ 10⁻⁷ mol/L'nin çok üstündeyse geçerlidir; Asit ve baz çözeltileri sekmesinde HCl seçilince tablo bu aralığı c ≥ 10<sup>−6.34</sup> (≈ 4.6·10⁻⁷ mol/L) diye yazar. pH ölçeği ve su sekmesinde Sıfırla'dan sonra HCl derişimi zaten 1e-8'dir: Ölçülen pH 6.976, Saf yaklaşım 8.000, Fark +1.024, sudan gelen pay 90.5 %. 37 °C düğmesine basınca pH 6.796 olur: nötr nokta (6.81) kayınca çözelti de kayar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki biçimin oranı",
      "body": "Gösterge bir proton verebilir ve onu geri alabilir. pH ile pKa eşitken iki biçimden eşit miktarda vardır. pH bir birim yükselirse protonunu vermiş olan baz biçimi, asit biçiminin on katına çıkar.",
      "formula": "α<sub>j</sub> = [H₃O⁺]<sup>n−j</sup>·K<sub>1</sub>⋯K<sub>j</sub> / Σ<sub>k=0…n</sub> [H₃O⁺]<sup>n−k</sup>·K<sub>1</sub>⋯K<sub>k</sub>",
      "formulaNote": "α<sub>j</sub>, j proton vermiş biçimin kesri; kesirlerin toplamı 1'dir. Tek protonlu asitte α(A⁻) = K<sub>a</sub>/([H₃O⁺] + K<sub>a</sub>).",
      "more": "Birden çok proton veren türlerin payları",
      "further": [
        "Bir asidin her biçiminin payı (α) yalnız pH'a ve pK<sub>a</sub>'lara bağlıdır, toplam derişime bağlı değildir. Tek protonlu asitte pH = pK<sub>a</sub>'da iki biçim eşittir; pH bir birim uzaklaştıkça oran on kat değişir. Çok protonlu asitte fikir zincirlenir: fosforik asidin dört biçimi (H₃PO₄, H₂PO₄⁻, HPO₄²⁻, PO₄³⁻) pK<sub>a</sub> = 2.16, 7.21 ve 12.32'de sırayla devir teslim yapar. Kan pH'ında, 7.40'ta, fosfatın yüzde 39.2'si H₂PO₄⁻, yüzde 60.8'i HPO₄²⁻'dir; öteki iki biçimin payı milyonda birkaçtır. Logaritmik derişim (Sillén) diyagramında aynı bilgi, pK<sub>a</sub>'lardan uzakta eğimi tam sayı (0, ±1, ±2, …) olan doğrulara dönüşür. Kesirler bir sürprizi de açıklar: Ostwald yasası suyu yok saydığı için seyreltince her zayıf asidin tamamen ayrışacağını söyler; oysa sonsuz seyreltmede pH suyun belirlediği ≈ 7'ye gider ve ayrışma K<sub>a</sub>/(K<sub>a</sub> + 10⁻⁷) civarında donar. HCN (pK<sub>a</sub> 9.21) için bu sınır yüzde 0.61'dir: ne kadar seyreltirsen seyrelt, HCN moleküllerinin yüzde 99'dan fazlası ayrışmadan kalır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Gözünle ve algılayıcıyla bak",
      "body": "Beyaz ışık birçok dalga boyu içerir. Göstergenin iki biçimi bunların farklı bölümlerini soğurur. Tek bir dalga boyunu ölçerken iki biçimin de aynı ölçüde soğurduğu ışığı seçersen değişimi kaçırırsın.",
      "formula": "A(λ) = ℓ·(ε<sub>HIn</sub>(λ)·[HIn] + ε<sub>In</sub>(λ)·[In⁻]) &nbsp;·&nbsp; pH = pK<sub>In</sub> + log([In⁻]/[HIn])",
      "formulaNote": "ℓ ışık yolu (cm), ε molar soğurma katsayısı (L mol⁻¹ cm⁻¹). A = 1, ışığın onda birinin geçmesi demektir.",
      "more": "Beer–Lambert yasası ve eş soğurma noktası",
      "further": [
        "İndikatör, asit biçimi (HIn) ile baz biçimi (In⁻) farklı ışık soğuran bir zayıf asittir; oran [In⁻]/[HIn] = 10<sup>pH − pK<sub>In</sub></sup> olduğu için renk pH'ı izler. Azınlık biçim yüzde 10'un altına düşünce göz onu fark etmez diye kabul edilirse, geçiş In⁻ yüzde 10'dan 90'a giderken olur: pK<sub>In</sub> ± log 9 = pK<sub>In</sub> ± 0.954. Ders kitabının 'pK ± 1' kuralı oranı 1:10'dan 10:1'e alır. Gerçek göz aralığı boyaya göre değişir: bromtimol mavisinde kaynak 6.0–7.6 verir, model 6.15–8.05. Bir dalga boyundaki soğurbanlık iki biçimin katkılarının toplamıdır (<strong>Beer–Lambert</strong>). İki biçimin molar soğurma katsayısının eşit olduğu dalga boyunda toplam soğurbanlık pH'tan bağımsızdır: bu <strong>eş soğurma noktası</strong>dır; bütün tayf ailesi oradan geçer ve bu, yalnız iki biçimin birbirine dönüştüğünün işaretidir. Rengi ise tek bir tepe değil, geçen ışığın bütün tayfı ve gözün üç koni duyarlılığı belirler: sayfa D65 gün ışığını 360–830 nm boyunca 10<sup>−A(λ)</sup> ile çarpar, CIE 1931 renk eşleme fonksiyonlarıyla tartar ve sRGB'ye çevirir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk sekmede suyun nötr noktasını bul. Ardından suyun kendi iyonları hesaba katılmazsa pH kestiriminin nasıl değiştiğine bak. Son sekmede ışık ölçümünü kullanarak bir göstergenin pKa değerini çıkarabilirsin.",
    "experiments": [
      {
        "id": "deney-ph-7-00-ne-zaman-notrdur",
        "title": "Nötr noktayı bul",
        "predict": "pH 7’de kalırken sıcaklığı yükselttiğinde hangi iyonun derişimi daha büyük olur?",
        "do": "pH ölçeği ve su sekmesini sıfırla. pH 7’deyken 0, 37 ve 100 °C ayarlarını dene. Son olarak <strong>pH’ı nötre getir</strong> düğmesine bas.",
        "observe": "Nötr nokta sırasıyla 7,47, 6,81 ve 6,13. pH 7’de 100 °C için OH⁻ derişimi H₃O⁺ derişiminin yaklaşık 56 katı. Nötre dönünce pH 6,13 olur.",
        "explain": "Nötrlüğün tanımı [H₃O⁺] = [OH⁻]'dir, pH 7 değil. Suyun iyonlaşması ısı aldığı için K<sub>w</sub> sıcaklıkla büyür ve pK<sub>w</sub>/2 aşağı kayar. 100 °C'deki saf su her iki iyondan 25 °C'dekinin yaklaşık 7.4 katı içerir ama yine nötrdür. Kart her zaman [H₃O⁺]/[OH⁻] = 10<sup>pK<sub>w</sub> − 2pH</sup> yazar; pH 7.00'de bu 10<sup>pK<sub>w</sub> − 14</sup>'tür, 37 °C'de 10<sup>13.621 − 14</sup> = 0.418. Durum satırı büyüğü küçüğe böler: 1/0.418 = 2.39, yani OH⁻ 2.39 kat fazladır."
      },
      {
        "id": "deney-kisa-yol-nerede-yanilir",
        "title": "Kestirimin sınırı",
        "predict": "Asetik asidi seyrelttikçe moleküllerin daha büyük bir payı ayrışırsa az ayrışma varsayımına ne olur?",
        "do": "Asit ve baz çözeltileri sekmesini sıfırla. Asetik asit için 0,1 M ile 10⁻⁵ M değerlerini karşılaştır. Ardından HCN seçip derişime 1e-9 yaz ve Enter’a bas.",
        "observe": "Asetik asidin ayrışan payı %1,32’den %71,14’e çıkar. İkinci durumda pH 5,148 iken kestirim 4,878 verir. HCN çözeltisinde pH 6,997, ayrışan pay %0,61 olur.",
        "explain": "Kısa yol iki varsayıma dayanır: ayrışan kısım c'nin yanında küçüktür ve su ihmal edilebilir. 10⁻⁵ M'de K<sub>a</sub> = 1.75·10⁻⁵ derişimden büyüktür; asidin çoğu ayrışır, birinci varsayım çöker ve kısa yol [H₃O⁺]'yi 10<sup>0.27</sup> ≈ 1.9 kat büyük bulur. İkinci derece çözüm bu varsayımı bırakır, bu yüzden doğru kalır; su ancak c ≈ 5·10⁻⁷ M'nin altında devreye girer. HCN'de ise ikinci varsayım çöker: pH'ı artık su belirler (≈ 7) ve ayrışma K<sub>a</sub>/(K<sub>a</sub> + 10⁻⁷), yani yüzde 0.6 civarında donar. Ostwald yasası suyu görmediği için seyreltmeyle ayrışmanın yüzde 100'e gideceğini sanır."
      },
      {
        "id": "deney-bromtimol-mavisi-renk-tayf-ve-es-sogurma-noktasi",
        "title": "İki ışığı tayfta bul",
        "predict": "pH 6, 7,1 ve 8 için çizilen eğrilerin kesiştiği yerde soğurbanlık değişir mi?",
        "do": "İndikatörler ve renk sekmesini sıfırla. Bromtimol mavisinde 616 nm ile başla. pH kutusuna sırayla 6, 7.1 ve 8 yazıp Enter’a bas. Eş soğurma noktasını seç ve tekrarla.",
        "observe": "616 nm’de soğurbanlık sırasıyla 0,059, 0,400 ve 0,711. Baz biçiminin payı %7,4’ten %88,8’e çıkar. 498 nm’de üç ölçüm de 0,089 verir.",
        "explain": "616 nm’de baz biçimi daha fazla ışık soğurur. Modelde iki biçimin soğurma katsayıları 498 nm’de eşit olacak biçimde ayarlandı. Toplam boya derişimi sabitken bu noktadaki ölçüm değişmez. Beyaz ışık altında ise tüm tayf etkilidir. Model her biçimi tek bir soğurma bandıyla temsil ettiğinden gerçek geçişin ortasındaki yeşil ton ekranda turkuaza kayabilir."
      },
      {
        "id": "deney-pk-sub-in-sub-i-olcmek-dokuz-tampon-bir-sigmoit",
        "title": "Dokuz ölçümden pKa’ya",
        "predict": "Soğurbanlık ölçümlerinin gürültüsü artarsa pKa tahmininin belirsizliği nasıl değişir?",
        "do": "Son sekmeyi sıfırla ve varsayılan ölçümü yaz. Gürültüsüz ölçümü ve σ = 0,020 ayarını dene. Sıfırlayıp metil oranj seç.",
        "observe": "Bromtimol mavisi için başlangıçta 7,094 ± 0,013 ölçülür. Gürültüsüz ölçümde 7,100 bulunur. Gürültü dört katına çıkınca standart hata 0,052’ye çıkar. Metil oranjda başlangıç gürültüsüyle 3,398 ± 0,119 bulunur.",
        "explain": "Uydurulan eğri A(pH) = (A<sub>asit</sub> + A<sub>baz</sub>·r)/(1 + r), r = 10<sup>pH − pK</sup>; dönüm noktası pK<sub>In</sub>'dir. Standart hata gürültüyle doğru, ölçülen değişimin büyüklüğüyle ters orantılıdır. Bromtimol mavisinde 616 nm'de A yaklaşık 0'dan 0.80'e çıkar (durum satırı A<sub>asit</sub> ve A<sub>baz</sub>'ı yazar); metil oranjın 464 nm'deki tepesinde asit biçimi de güçlü soğurduğu için A yalnız 0.41'den 0.50'ye çıkar, sinyal dokuz kat küçüktür. Deneyci bu yüzden okuma dalga boyunu iki biçimin en çok ayrıştığı yere koyar. Simülasyonda yalnız soğurbanlık gürültüsü var; gerçek ölçüme pH metre hatası, kaçak ışık ve sıcaklık kayması da eklenir."
      }
    ]
  },
  "wow": [
    {
      "title": "Okyanusta 0.1 birim, yüzde 26",
      "body": "IPCC'nin 2013 tarihli Beşinci Değerlendirme Raporu'na göre okyanus yüzeyinin pH'ı sanayi döneminin başından bu yana 0.1 birim düştü. Küçük görünen bu sayı logaritmik ölçekte H₃O⁺ derişiminin yüzde 26 artması demektir: 10<sup>0.1</sup> = 1.26. Deniz suyu hâlâ baziktir (pH 8 civarı); 'asitlenme' sözcüğü varılan yeri değil, gidilen yönü anlatır."
    },
    {
      "title": "Suyun direncinin bir tavanı var",
      "body": "Laboratuvarların ultra saf su cihazları en iyi durumda 18.2 MΩ·cm gösterir (25 °C'ye göre); bu sıcaklıkta bundan daha dirençli su olamaz. Bütün yabancı iyonlar atılsa bile suyun kendi H₃O⁺ ve OH⁻ iyonları, her biri 1.0·10⁻⁷ mol/L = 1.0·10⁻¹⁰ mol/cm³, akımı taşır. İki iyonun molar iletkenliklerinin toplamı yaklaşık 548 S·cm²/mol'dür (H₃O⁺ 350, OH⁻ 198); bu derişimle çarpınca 5.5·10⁻⁸ S/cm = 0.055 µS/cm çıkar, tersi 18.2 MΩ·cm. Kesin değer 18.18'dir ve ölçüm şaşırtıcı derecede hassastır: suya milyarda 0.1 oranında sofra tuzu karışması direnci 18.11 MΩ·cm'ye düşürür."
    },
    {
      "title": "Fenolftaleinin ikinci kariyeri",
      "body": "Adolf von Baeyer fenolftaleini 1871'de 'yeni bir boya sınıfı' üzerine yazdığı makalede tanıttı. Anlatılana göre 1900'de Macar hükümeti yerli beyaz şarapları işaretlemek için içlerine fenolftalein kattırmak istedi; tadı değiştirmiyordu ve bazla renk verdiği için ilkesel olarak iyi bir işaretti, ama içenler ishal oldu. New York'ta yaşayan Macar asıllı eczacı Max Kiss haberi duydu ve 1906'da Ex-Lax adlı müshili piyasaya sürdü. Fenolftalein yaklaşık bir yüzyıl müshil olarak kullanıldı; kemirgen çalışmalarındaki kanser bulguları üzerine ABD'de FDA 1997'de yasaklanmasını önerdi ve ürünler başka etken maddelere geçti."
    }
  ],
  "worked": {
    "title": "Bir birim yükselince yüzde kaç mavi olur?",
    "prompt": "Bromtimol mavisinin bu modelde pKa değeri 7,1. pH 6,1 iken ve pH 8,1 iken göstergenin ne kadarı baz biçiminde bulunur? İki biçimin eşitlendiği noktada 25 °C’de çözeltinin nötr olup olmadığını da belirle.",
    "steps": [
      "İki biçimi ayır. Bromtimol mavisinde proton taşıyan biçimi HIn⁻, bir proton vermiş biçimi In²⁻ diye yazıyoruz. Aradığımız pay, In²⁻ miktarının iki biçimin toplamına oranı.",
      "Önce baz biçiminin asit biçimine oranını bul. İdeal çözeltide bu oran 10<sup>pH − pKa</sup> olur. pH 6,1’de fark −1, dolayısıyla oran 0,1. Her on asit biçimine bir baz biçimi düşer.",
      "Toplam on bir pay var. Baz biçiminin payı 1 / 11 ≈ %9,1. pH 7,1’e geldiğinde fark sıfır, oran 1 olur. İki eşit paydan biri baz biçimidir, yani %50.",
      "pH 8,1’de fark +1. Oran 10 olduğu için bu kez her bir asit biçimine on baz biçimi düşer. Toplamın 10 / 11’i, yaklaşık %90,9’u baz biçiminde.",
      "25 °C’de nötr nokta yaklaşık pH 7,0. İki gösterge biçiminin eşitlendiği pH 7,1 bu değerin biraz üzerinde. Çözeltide OH⁻ derişimi H₃O⁺ derişiminden büyük."
    ],
    "result": "Baz biçiminin payı sırasıyla %9,1, %50 ve %90,9. Ortadaki örnek hafif bazik. Yüzdeler moleküllerin payını verir. Göze ulaşan ışığın rengi için iki biçimin hangi dalga boylarını soğurduğunu da bilmelisin."
  },
  "misconceptions": [
    {
      "myth": "pH 7 her zaman nötrdür.",
      "truth": "Nötr, [H₃O⁺] = [OH⁻] demektir ve bu pH = pK<sub>w</sub>/2'de olur: 25 °C'de 7.00, 37 °C'de 6.81, 100 °C'de 6.13. Vücut sıcaklığında pH 7.00 hafif baziktir; kanın 7.40'ında [OH⁻], [H₃O⁺]'nın yaklaşık 15 katıdır. Sayfada Sıcaklık T'yi 37 °C yapıp pH kutusuna 7.4 yaz: durum satırı 15.1 kat der."
    },
    {
      "myth": "Bir asidi yeterince seyreltirsen çözelti bazik olur.",
      "truth": "−log c formülü 10⁻⁸ M HCl için 8.00 verir, ama yük denkliği 6.976 der. Asit eklenmiş su nötrün altında kalır; seyrelttikçe nötre yaklaşır, onu geçemez. Seyreltik sınırda pH'ı suyun kendi iyonlaşması belirler: 10⁻⁸ M'de H₃O⁺'nın yüzde 90.5'i sudan gelir."
    },
    {
      "myth": "İndikatör rengini tam pK<sub>In</sub>'de değiştirir.",
      "truth": "pK<sub>In</sub>'de iki biçim yalnızca eşittir; renk değişimi bir aralığa yayılır. Azınlık biçim yüzde 10'un altında fark edilmez diye kabul edilirse aralık pK<sub>In</sub> ± 0.954'tür (kaba kural ± 1). Gözün gördüğü aralık boyanın renklerine ve derişimine de bağlıdır: fenolftaleinin tek renkli pembesi az miktarda bile göze çarptığı için görünür başlangıcı (8.2) indikatör derişimiyle kayar."
    },
    {
      "myth": "Kuvvetli asit, derişik asit demektir.",
      "truth": "Güç ayrışmanın ne kadar tam olduğunu, derişim litrede kaç mol bulunduğunu söyler. 10⁻⁵ M HCl kuvvetli ama seyreltiktir (pH 5.000); 0.1 M asetik asit zayıf ama ondan on bin kat derişiktir ve pH'ı 2.881'dir. Sayfadaki α kartı farkı gösterir: 0.1 M asetik asidin yalnız yüzde 1.32'si ayrışmıştır."
    }
  ],
  "glossary": [
    {
      "term": "pH",
      "definition": "H₃O⁺ etkinliğinin on tabanlı logaritmasının eksi işaretlisi; seyreltik çözeltide −log[H₃O⁺] ile aynıdır ve bir birim on kat derişim farkıdır."
    },
    {
      "term": "Suyun iyonlaşma çarpımı (K<sub>w</sub>)",
      "definition": "[H₃O⁺][OH⁻] çarpımı; 25 °C'de 1.01·10⁻¹⁴, 100 °C'de 5.60·10⁻¹³."
    },
    {
      "term": "Nötr çözelti",
      "definition": "[H₃O⁺] = [OH⁻] olan çözelti; pH'ı pK<sub>w</sub>/2'dir ve yalnız 25 °C civarında 7'dir."
    },
    {
      "term": "Yük denkliği",
      "definition": "Çözeltideki artı yüklerin toplam derişiminin eksi yüklerinkine eşit olması; tam pH hesabının temel denklemi."
    },
    {
      "term": "Ayrışma derecesi (α)",
      "definition": "Zayıf asit moleküllerinin iyonlarına ayrılmış kesri; seyreltmeyle büyür, ama sınırını suyun pH'ı koyar."
    },
    {
      "term": "Beer–Lambert yasası",
      "definition": "Soğurbanlığın molar soğurma katsayısı, ışık yolu ve derişimin çarpımı olması, A = ε·ℓ·c; A = 1 ışığın onda birinin geçtiğini söyler."
    },
    {
      "term": "Eş soğurma noktası",
      "definition": "İki biçimin molar soğurma katsayısının eşit olduğu, toplam soğurbanlığın pH'tan bağımsız kaldığı dalga boyu."
    },
    {
      "term": "Etkinlik",
      "definition": "Bir iyonun dengede 'etkin' derişimi, a = γ·c; iyonlar birbirini perdeledikçe γ 1'in altına düşer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede pH bir formüldür, üniversitede bir denklem sistemi. <strong>Genel Kimya</strong>'da K<sub>a</sub>, K<sub>w</sub> ve ikinci derece denklem gelir; <strong>Analitik Kimya</strong>'da kütle ve yük denkliği her problemin iskeleti olur ve tür kesirleri ile Sillén diyagramları çok protonlu asitlerde, metal komplekslerinde ve çözünürlükte aynı mantıkla kullanılır. Derişik çözeltide derişim yerine etkinlik gerekir: <strong>Fizikokimya</strong>'da Debye–Hückel kuramı, her iyonu saran zıt yük bulutundan log γ = −A·z²·√I sınır yasasını türetir (25 °C'de A ≈ 0.509); sayfanın kullandığı Davies denklemi onun yarı deneysel bir uzantısıdır. Aynı dersin termodinamik kısmı K<sub>w</sub>'nin sıcaklıkla neden büyüdüğünü van 't Hoff denklemiyle açıklar.",
      "pH'ı gerçekte ölçen alet bir voltmetredir: cam elektrodun ince zarı, iki yanındaki H₃O⁺ etkinliklerinin oranına bağlı bir gerilim üretir; Kohlrausch'un Würzburg'daki doktora öğrencisi Walther Nernst'in adını taşıyan denkleme göre bu gerilim 25 °C'de pH birimi başına yaklaşık 59.2 mV değişir. Spektrofotometri ise sayfanın son panelini gerçeğe çevirir: deniz suyunun pH'ı, timol mavisi gibi boyaların iki dalga boyundaki soğurbanlık oranından ölçülür. <strong>Biyokimya</strong>'da aynı kesir hesabı amino asitlerin yükünü, enzimlerin çalıştığı pH'ı ve kandaki fosfat ile bikarbonat tamponlarını anlatır. Tampon kapasitesi ve titrasyon eğrileri Asit-Baz Titrasyonu sayfasında."
    ],
    "topics": [
      "Kütle ve yük denkliği",
      "Etkinlik katsayıları ve Debye–Hückel",
      "Cam elektrot ve Nernst denklemi",
      "Tampon kapasitesi",
      "Spektrofotometri ve çok dalga boylu analiz",
      "Van 't Hoff denklemi",
      "CIE renk uzayı ve kolorimetri"
    ]
  },
  "quiz": [
    {
      "question": "25 °C’de pKa değeri 8 olan iki biçimli bir gösterge pH 7’de bulunuyor. İdeal modelde hangi yorum doğru?",
      "options": [
        "Baz biçimi %50 çünkü pH nötre yakın.",
        "Baz biçimi yaklaşık %9 çünkü pH, pKa’dan bir birim düşük.",
        "Baz biçimi yaklaşık %91 çünkü pKa daha büyük.",
        "Baz biçimi hiç yok çünkü pH 8’e ulaşılmadı."
      ],
      "answer": 1,
      "explanation": "Baz biçiminin asit biçimine oranı 10⁻¹. Her on asit biçimi için bir baz biçimi var. Toplam on bir payın biri yaklaşık %9 eder. Nötr noktayı ayrı bir denge belirler."
    },
    {
      "question": "Fosforik asidin pK<sub>a2</sub>'si 7.21'dir. pH'ı 7.40'ta sabit tutulan kanda hangisi doğrudur?",
      "options": [
        "H₂PO₄⁻ baskındır, çünkü pH 7'ye yakındır",
        "HPO₄²⁻ baskındır; [HPO₄²⁻]/[H₂PO₄⁻] ≈ 1.55",
        "İki biçim tam eşittir",
        "PO₄³⁻ baskındır, çünkü kan baziktir"
      ],
      "answer": 1,
      "explanation": "pH, pK<sub>a2</sub>'nin 0.19 birim üstünde olduğu için oran 10<sup>0.19</sup> ≈ 1.55'tir: fosfatın yüzde 60.8'i HPO₄²⁻, yüzde 39.2'si H₂PO₄⁻. PO₄³⁻'ün baskın olması için pH'ın pK<sub>a3</sub> = 12.32'yi geçmesi gerekir; kanda payı milyonda birkaçtır. Sayfada Kan pH'ı 7.40'ta fosfat düğmesi bu kesirleri gösterir."
    },
    {
      "question": "Bromtimol mavisinin farklı pH'larda çizilen soğurma tayflarının hepsi 498 nm'de aynı noktadan geçer. Bu nokta neyi gösterir?",
      "options": [
        "İndikatörün pK<sub>In</sub>'ini",
        "İki biçimin molar soğurma katsayılarının eşit olduğu dalga boyunu; orada soğurbanlık pH'tan bağımsızdır",
        "Gözün en duyarlı olduğu dalga boyunu",
        "Çözeltinin yeşile döndüğü dalga boyunu"
      ],
      "answer": 1,
      "explanation": "Eş soğurma noktasında ε(HIn⁻) = ε(In²⁻) olduğu için bir molekülün biçim değiştirmesi soğurbanlığı etkilemez; sayfada A orada her pH'ta 0.089'dur. Bütün eğrilerin tek noktadan geçmesi, yalnız iki biçimin birbirine dönüştüğünün işaretidir. pK<sub>In</sub> ise bir dalga boyu değil, iki biçimin eşit olduğu pH'tır."
    }
  ],
  "next": [
    {
      "href": "asit-baz-titrasyonu.html",
      "title": "Asit-Baz Titrasyonu Laboratuvarı",
      "why": "Tamponlar, titrasyon eğrileri ve eşdeğerlik noktasına göre indikatör seçimi; Sørensen'in pH'ı nasıl icat ettiği ve 'p'nin bilmecesi de orada."
    },
    {
      "href": "spektroskopi-beer-lambert.html",
      "title": "Spektroskopi ve Beer–Lambert Yasası: Absorbans, Kalibrasyon, UV–Vis ve IR",
      "why": "İndikatör renginin sayıya dönüşmesi: absorbans, kalibrasyon doğrusu ve bromtimol mavisinin izosbestik noktası ölçülür."
    },
    {
      "href": "kimyasal-denge-ve-gibbs-enerjisi.html",
      "title": "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      "why": "K<sub>a</sub> ve K<sub>w</sub> birer denge sabitidir; tepkime bölümü Q'yu K ile karşılaştırarak yönü bulmayı ve K'nın Gibbs enerjisiyle bağını orada keşfet."
    },
    {
      "href": "kimyasal-kinetik.html",
      "title": "Kimyasal Kinetik Laboratuvarı",
      "why": "Fenolftaleinin kuvvetli bazda dakikalar süren solması derslerde klasik bir hız deneyidir; hız sabitini, yarı ömrü ve sıcaklığın etkisini orada keşfet."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 14.7 Acid-Base Titrations",
      "url": "https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations",
      "note": "Göstergenin iki biçiminin oranı ile pH arasındaki bağı ve görünür renk geçişinin neden bir aralığı kapsadığını açıklar."
    },
    {
      "title": "OpenStax · Chemistry 2e, 14.2 pH and pOH",
      "url": "https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh",
      "note": "pH ve pOH, nötrlüğün [H₃O⁺] = [OH⁻] diye tanımı, 80 °C'de nötr pH'ın 6.31 olduğu örnek ve gündelik maddelerin pH'ı; sayfadaki şeridin maddeleri bölümün Şekil 14.2'sinden (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Self-ionization of water",
      "url": "https://en.wikipedia.org/wiki/Self-ionization_of_water",
      "note": "Suyun kendi kendine iyonlaşması, saf suyun 25 °C'de 0.055 µS/cm iletkenliği, Bandura ve Lvov (2006) verisiyle pK<sub>w</sub>(T) tablosu, iyonlaşma ve yeniden birleşme hızları (İngilizce)."
    },
    {
      "title": "Wikipedia · pH indicator",
      "url": "https://en.wikipedia.org/wiki/PH_indicator",
      "note": "İndikatör dengesi, 'pK ± 1' kuralının varsayımı, geçiş aralıkları tablosu ve spektrofotometrik pH ölçümü (İngilizce)."
    },
    {
      "title": "Wikipedia · Phenolphthalein",
      "url": "https://en.wikipedia.org/wiki/Phenolphthalein",
      "note": "Fenolftaleinin dört biçimi, pK değerleri 9.05, 9.50 ve 12, kuvvetli bazda solma, Baeyer'in 1871 sentezi ve müshil tarihi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Göstergenin iki biçimi eşit miktardaysa çözelti nötr müdür?",
    "intro": "Aynı çözeltiden iki tüpe örnek aldın. Birine eklediğin gösterge renk geçişinin tam ortasında. Öteki hâlâ ilk rengine yakın. Aynı pH’ta bu farkı ne açıklayabilir?",
    "lens": "Sarı halkalar proton taşıyan biçimi, mavi kareler proton vermiş biçimi simgeliyor. Şekiller yaklaşık payları gösteriyor. Çemberin yarısı mavi olduğunda pH kaç? Öteki göstergeyle tekrar bak.",
    "practice": "Renk değişimini ışıkla ölç",
    "takeaway": "Gösterge biçimlerinin eşitliği pH’ın göstergenin pKa değerine ulaştığını söyler. Suyun nötr olduğu noktayı ise aynı sıcaklıktaki hidronyum ve hidroksit derişimlerini karşılaştırarak bulursun. Gözlediğin rengi yorumlarken hangi göstergeyi ve hangi ışığı kullandığını belirt."
  },
  "moments": {
    "pKa = 7": {
      "at": 500,
      "question": "Çemberin mavi yayı yarıya ulaştı. Hangi iki biçimin derişimleri eşitlendi?",
      "description": "pH 7’de göstergenin proton taşıyan ve proton vermiş biçimleri eşit payda. Suyun iyonları bu çemberde gösterilmiyor."
    },
    "pKa = 8": {
      "at": 750,
      "question": "Eşit payları bu kez hangi pH’ta yakaladın? Bu durak suyun nötr olduğunu gösterir mi?",
      "description": "pH 8’de iki biçimin payı %50 oldu. 25 °C’de aynı çözelti baziktir. Göstergenin orta noktası suyun nötr noktasından farklı olabilir."
    }
  }
};
