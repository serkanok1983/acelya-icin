window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["otegezegenler-ve-yasanabilir-bolge"] = {
  "predict": "Seçtiğin gezegen bütünüyle yıldızın önüne geçtiğinde yıldızın parlaklığı yüzde kaça inecek? Eğrinin dip kısmı nasıl görünecek?",
  "transfer": {
    "prompt": "Bir yıldızın parlaklığı geçiş sırasında %97,75’e düşüyor. Opak gezegenin tamamı diskin önündeyse ve yıldız her yerde eşit parlaklıktaysa yarıçap oranı kaçtır?",
    "answer": "Önce kaybı bul. %100 − %97,75 = %2,25. Bunu 0,0225 olarak yazıp karekökünü aldığında 0,15 elde edersin. Yarıçap oranı %15’tir. Gezegen yıldızın kenarını sıyırsaydı aynı kaybı daha büyük bir diskle de görebilirdin."
  },
  slug: "otegezegenler-ve-yasanabilir-bolge",
  title: "Ötegezegenler: Geçiş, Hız ve Yaşanabilir Bölge",
  field: "Yer ve Uzay",
  level: "Lise–Lisans",
  minutes: 32,
  tagline: "Bir gezegen yıldızının önünden geçerken ne kadar ışık keser? Gezegenin yarıçapını iki katına çıkarıp parlaklık eğrisini karşılaştır.",
  moments: {
    "0,1": {
      "at": 500,
      "question": "Yarıçap oranı onda birken ışık neden onda bir yerine yüzde bir azalıyor? Hangi alanları karşılaştırdın?",
      "description": "Merkezden geçen küçük gezegen yıldızın ışığının %1’ini kesiyor."
    },
    "0,2": {
      "at": 500,
      "question": "Parlaklığın %96’ya indiğini gördün. Örtülen alanın oranından yarıçap oranına nasıl dönersin?",
      "description": "Gezegen yıldızın merkezinde. Ölçülen parlaklık başlangıcın %96’sı."
    }
  },
  hook:
    "Yıldızın parlaklığı düzenli aralıklarla %1 azalıyor. Önünden geçen karanlık gezegenin yarıçapını iki katına çıkarsan ışık kaybı da iki katına mı çıkar? Önce gezegen yıldızın kenarındayken, sonra tam ortasındayken gölgede kalan alanı düşün.",
  bigIdea:
    "Geçişte ölçülen büyüklük <strong>ışık kaybı</strong>. Yıldız diski eşit parlaklıktaysa kayıp, örtülen alanın payına eşittir. Buradan yarıçap oranına ulaşabilirsin. Radyal hız yönteminde ise yıldızın tayf çizgilerindeki kayma ölçülür. Bu ölçüm gezegenin kütlesi hakkında bilgi verir.",
  story: [
    "On dokuzuncu yüzyılın sonunda astronomlar Güneş çevresindeki gezegenlerin yörünge mekaniğini neredeyse tamamlamış, ancak yıldızların etrafında dönen başka dünyalar olup olmadığını yalnızca spekülasyonla tartışıyordu. İlk somut arayışlardan biri, yıldızın radyal hızındaki periyodik değişimi ölçmekti: gezegen yıldızı hafifçe çektiğinden ortak kütle merkezi etrafında yıldız da küçük bir yörünge yapar ve bu hareket Doppler kayması olarak spektrum çizgilerine yansır. 1950'lerde Otto Struve, bir gezegen diskini yıldızın önünden geçerken ışık akısının azalacağını öngördü; fakat o dönemdeki detektörler Dünya büyüklüğündeki geçişleri görmek için yeterince hassas değildi. Radyal hız yöntemi de önce yıldızın kendi granülasyonu ve aktivitesinin ürettiği gürültüyle savaşmak zorundaydı.",
        "1995’te Michel Mayor ve Didier Queloz, 51 Pegasi yıldızının tayf çizgilerinin birkaç günlük aralıklarla ileri geri kaydığını ölçtü. Bu hareket, yıldızla yakınındaki büyük bir gezegenin ortak kütle merkezleri çevresinde dolanmasıyla açıklanabiliyordu. Yıldızın bize doğru ve bizden uzağa hareketini izleyen bu ölçüme <strong>radyal hız</strong> denir. Şimdi başka bir yıldızı izlediğini düşün. Gezegen, bakış doğrultuna göre yıldız diskinin önünden geçiyorsa tayfın yanında parlaklık kaydını da kullanabilirsin. O kayıtta arayacağın iz, tekrar tekrar beliren sığ bir çukurdur.",
    "Geçiş yönteminin pratik zaferi yirmi birinci yüzyılın uzay görevleriyle geldi. NASA'nın Kepler gözlemevi 2009–2018 arasında tek bir görüş alanında yüz binlerce yıldızın fotometrisini izleyerek binden fazla onaylı ötegezegeni ve binlerce adayı katalogladı; Dünya büyüklüğünde geçiş derinlikleri onlarca <strong>ppm</strong> (milyonda bir) mertebesinde ölçüldü. Kepler'in ardından görevi sürdüren TESS (Transiting Exoplanet Survey Satellite) tüm gökyüzünü tarayarak yıldıza yakın dünyalar için geçiş olasılığını artırırken, ESA'nın Cheops uydusu bilinen sistemlerde geçiş derinliklerini yüksek kesinlikle yeniden ölçerek gezegen yarıçaplarını iyileştirir. Geçiş gözlemi yalnızca yörünge düzlemi göz hattına yeterince yakınsa çalışır; ama başarılı bir geçiş hem gezegen yarıçapını hem de (radyal hızla birleştirildiğinde) ortalama yoğunluğu verir.",
    "Bir gezegenin 'yaşanabilir' sayılıp sayılmaması ise ısı dengesiyle başlar. 1950'lerde habitable zone (yaşanabilir bölge) kavramı, yıldız çevresinde yüzeyde sıvı suyun uzun süre kalabileceği yörünge aralığı olarak tartışıldı; güncel öğretim modellerinde Kopparapu ve işbirlikçilerinin hesapları Güneş benzeri yıldızlar için iç ve dış sınırları yaklaşık 0,95–1,37 AU civarına yerleştirir (atmosfer, sera gazı ve jeoloji bu basit ısı aralığının ötesinde ek koşullar getirir). Denge sıcaklığı T<sub>eq</sub>, yıldızın yansımayı hesaba katan parlaklığı L, gezegenin Bond albedosu A ve yörünge mesafesi a ile belirlenir; Güneş'ten 1 AU'da Dünya benzeri albedo ile 255 K civarı beklenir. Ötegezegen araştırmaları artık yalnızca 'var mı' sorusunun ötesinde, hangi yörüngede hangi sıcaklık profilinin çıktığını sayılarla tartışıyor."
  ],
  core: [
    {
      heading: "Geçiş derinliği ve yarıçap oranı",
      body:
        "Geçişten önce 100 birim ışık alıyorsun. Gezegen diskinin yalnız bir bölümü yıldızın önündeyken kayıp yavaş yavaş büyür. Gezegen tümüyle içeri girdiğinde πR<sub>p</sub>² kadar alan kapanır. Bu alanı yıldızın πR<sub>★</sub>² alanına böl. İki π sadeleşince geriye yarıçap oranının karesi kalır. Oran 0,2 ise kayıp 0,04 ve kalan ışık 96 birimdir. Gezegen hareketini sürdürse de örtülen alan değişmediği için grafikte <strong>düz bir dip</strong> görürsün. Gerçek bir yıldızın kenarı merkezinden daha sönük olabilir. O zaman taban eğilebilir.",
      formula: "δ = (R<sub>p</sub> / R<sub>★</sub>)²",
      formulaNote:
        "Geçiş derinliği (ppm) = δ × 10⁶. R<sub>☉</sub> = 6,957×10⁸ m, R<sub>⊕</sub> = 6,371×10⁶ m; Jüpiter ölçeği R<sub>p</sub> ≈ 11,21 R<sub>⊕</sub> kullanılır."
    },
    {
      heading: "Radyal hız genliği ve minimum kütle",
      body:
        "İki cisimli sistemde yıldız ve gezegen ortak kütle merkezi etrafında dairesel yörünge yapar. Yıldızın bize doğru hız bileşeni yörünge periyodu P boyunca sinüzoidal salınır; dairesel yörüngede genlik K, gezegen kütlesi M<sub>p</sub>, yıldız kütlesi M<sub>★</sub>, periyot ve yörünge düzlemine göre eğim i ile bağlanır. Küçük M<sub>p</sub> ≪ M<sub>★</sub> yaklaşımında Kepler üçüncü yasası yarı büyük eksen a ile P'yi ilişkilendirir. Önemli bir sınırlılık: radyal hız yalnızca M<sub>p</sub> sin i ölçer; yörünge düzlemi göz hattına dikse (i ≈ 0°) salınım görünmez. Geçiş gözlemi sin i için alt sınır verir.",
      formula: "K ∝ (M<sub>p</sub> sin i) / (M<sub>★</sub> + M<sub>p</sub>)<sup>2/3</sup> · P<sup>−1/3</sup>",
      formulaNote:
        "Tam ifade G = 6,67430×10⁻¹¹ m³ kg⁻¹ s⁻² ile birlikte kullanılır. Sayfada M<sub>★</sub> = 1 M<sub>☉</sub>, M<sub>p</sub> = 1 M<sub>⊕</sub>, P = 365 gün, i = 90° varsayılanında K ≈ 0,089 m/s okunur."
    },
    {
      heading: "Denge sıcaklığı T<sub>eq</sub>",
      body:
        "Gezegen yıldızı uzaktan ısıtır; yansıtılan güç albedo A ile, emilen güç Stefan–Boltzmann yasası σT<sub>eq</sub>⁴ ile dengelenir. Küresel geometride yıldızın görünen diski 4πa² uzaklığında ve gezegen tam gün yüzüne L(1−A)/4 yayar; denge için T<sub>eq</sub> = [L(1−A)/(16πσa²)]<sup>1/4</sup> elde edilir. L ve a birimleri SI'ye çevrildiğinde T<sub>eq</sub> kelvin cinsinden çıkar; mesafe a artıkça T<sub>eq</sub> ∝ a<sup>−1/2</sup> düşer, parlaklık L artıkça T<sub>eq</sub> ∝ L<sup>1/4</sup> yükselir. Sayfadaki sera faktörü ε yalnızca öğretim amaçlı T<sub>eff</sub> = T<sub>eq</sub>(1+ε) basitleştirmesidir.",
      formula: "T<sub>eq</sub> = [L(1 − A) / (16πσa²)]<sup>1/4</sup>",
      formulaNote:
        "L<sub>☉</sub> = 3,828×10²⁶ W, AU = 1,495978707×10¹¹ m, σ = 5,670374419×10⁻⁸ W m⁻² K⁻⁴. A = 0,3, a = 1 AU, L = 1 L<sub>☉</sub> için T<sub>eq</sub> ≈ 254,6 K (−18,6 °C)."
    },
    {
      heading: "Yaşanabilir kuşak (öğretim bandı)",
      body:
        "Yaşanabilir kuşak, sıvı suyun gezegen yüzeyinde uzun süre kalabileceği yörünge aralığının kabataslak sınırlarıdır; gerçek habitabilite atmosfer basıncı, sera etkisi, manyetik alan ve jeolojik aktiviteye de bağlıdır. Sayfa Güneş benzeri yıldız (L = 1 L<sub>☉</sub>) için Kopparapu tarzı öğretim bandını a<sub>iç</sub> = 0,95 AU ve a<sub>dış</sub> = 1,37 AU olarak işaretler; yıldız parlaklığı değişince kuşak √L ile ölçeklenir. L = 2 L<sub>☉</sub> için iç sınır ≈ 0,95√2 AU'ya kayar. Bu bant T<sub>eq</sub> eğrisi üzerinde bir aralık seçmekten ibarettir; 'Dünya kopyası' garantisi vermez.",
      formula: "a<sub>HZ</sub> ∝ √L  (öğretim: 0,95–1,37 AU @ L = 1 L<sub>☉</sub>)",
      formulaNote:
        "a = 1 AU, L = 1, A = 0,3 varsayılanında tablo 'YKa: Evet (öğretim bandı)' okur; S/S<sub>⊕</sub> = 1 ve T<sub>eq</sub> ≈ 254,6 K."
    }
  ],
  lab: {
    intro:
      "<a href='#gecis-derinligi-atolyesi'>Güneş benzeri yıldızda Dünya ve Jüpiter geçiş derinlikleri</a> atölyesinde iki tahminini kaydet, ardından karşılaştırma düğmeleriyle laboratuvara geç. Sayfa üç etkileşimli bölümden oluşur: <strong>Geçiş derinliği ve yarıçap</strong> bölümünde Yıldız yarıçapı R<sub>★</sub> ve Gezegen yarıçapı R<sub>p</sub> sürgüleriyle δ, ppm ve ışık eğrisindeki çukuru okursun; <strong>Radyal hız genliği</strong> bölümünde kütle, periyot ve yörünge eğimi i ile K ve M<sub>p</sub> sin i ölçersin; <strong>Denge sıcaklığı ve yaşanabilir kuşak</strong> bölümünde parlaklık L, Bond albedosu A, yörünge mesafesi a ve sera faktörü ε ile T<sub>eq</sub> ve öğretim yaşanabilir bandını izlersin.",
    experiments: [
      {
        title: "Dünya ölçeğinde geçiş: onlarca ppm",
        predict: "Dünya’nın yarıçapı Güneş’inkinin yaklaşık yüzde biri. Dünya önünden geçerken kayıp yüz binde bir mi, on binde bir mi, yüzde bir mi olur?",
        do: "Geçiş derinliği ve yarıçap bölümünde Başlangıç değerleri düğmesine bas; Yıldız yarıçapını 1 R<sub>☉</sub>, Gezegen yarıçapını 1 R<sub>⊕</sub> bırak ve Veri tablosunu aç.",
        observe: "Okumalarda geçiş derinliği % 0,0084, Derinlik (ppm) 83,9 ppm ve R<sub>p</sub>/R<sub>★</sub> 0,00916 görünür. Tabloda Dünya ölçeği satırı aynı ppm sırasını, Jüpiter ölçeği satırı ise yaklaşık %1 / ~10 000 ppm bandını gösterir.",
        explain: "0,00916 × 0,00916 ≈ 0,0000839. Yüzle çarparsan %0,00839, bir milyonla çarparsan 83,9 ppm bulursun. Bu kadar küçük bir azalmayı görmek için parlaklık ölçeğini ne kadar büyütmek gerekir?"
      },
      {
        title: "Jüpiter ölçeğine geçince derinlik sıçrar",
        predict: "Aynı yıldızda gezegen yarıçapını Jüpiter ölçeğine (≈11,2 R<sub>⊕</sub>) çektiğinde ppm derinliği Dünya değerinin yaklaşık kaç katına çıkar?",
        do: "Gezegen yarıçapı R<sub>p</sub> sürgüsünü 11,21 R<sub>⊕</sub> civarına (Jüpiter ölçeği) getir veya atölyedeki 'Jüpiter ölçeğini laboratuvarda aç' düğmesine bas.",
        observe: "Derinlik yaklaşık % 1,05, ppm okuması 10,5 × 10³ ppm (≈10 000 ppm sırası) ve R<sub>p</sub>/R<sub>★</sub> ≈ 0,102 görünür. Dünya satırındaki 83,9 ppm ile karşılaştırıldığında artış yüzlerce katlıdır.",
        explain: "Derinlik yarıçapın karesiyle ölçeklendiğinden yarıçap oranı on kat büyüdüğünde δ yaklaşık yüz kat artar; Jüpiter diski Güneş önünde gözle görülür yüzde 1 mertebesinde bir çukur açar."
      },
      {
        title: "Dünya kütlesi, bir yıllık yörünge: K ≈ 9 cm/s",
        predict: "M<sub>★</sub> = 1 M<sub>☉</sub>, M<sub>p</sub> = 1 M<sub>⊕</sub>, P = 365 gün ve i = 90° ayarında radyal hız genliği santimetre/saniye mi, metre/saniye mi mertebesindedir?",
        do: "Radyal hız genliği bölümünde Başlangıç değerlerine dön; periyot 365 gün, eğim 90° iken kartları ve radyal hız eğrisini oku. Ardından Yörünge eğimi i sürgüsünü 45° ve 0° değerlerine getir.",
        observe: "i = 90° iken K = 0,089 m/s (yaklaşım satırı da 0,089 m/s), M<sub>p</sub> sin i = 1,00 M<sub>⊕</sub> ve yarı büyük eksen a ≈ 1,00 AU okunur. i = 45° yapıldığında K ≈ 0,063 m/s'ye düşer; i = 0° iken salınım pratikte sıfıra iner.",
        explain: "K, M<sub>p</sub> sin i ile doğru orantılıdır ve uzun periyot küçültür; bir Güneş yılındaki Dünya benzeri gezegenin yıldız üzerindeki itkisi bu yüzden on santimetre/saniye mertebesinde kalır. Düşük i açılarında yörünge düzlemi göz hattına dikleştiğinden bileşen sin i ile kaybolur."
      },
      {
        title: "1 AU'da denge sıcaklığı ve yaşanabilir kuşak",
        predict: "L = 1 L<sub>☉</sub>, A = 0,3, a = 1 AU ve sera faktörü ε = 0 iken T<sub>eq</sub> kaç kelvin ve gezegen öğretim yaşanabilir kuşağında mı?",
        do: "Denge sıcaklığı bölümünde varsayılan sürgüleri koru; ardından Bond albedosu A'yı 0,8'e çekip tekrar T<sub>eq</sub> oku. Sonra mesafeyi a = 2 AU yap.",
        observe: "Varsayılanda T<sub>eq</sub> = 254,6 K (−18,6 °C), S/S<sub>⊕</sub> = 1 ve Yaşanabilir kuşak 'Evet (öğretim bandı)' görünür. A = 0,8 iken T<sub>eq</sub> ≈ 186,1 K'ye iner; a = 2 AU'da (A = 0,3) T<sub>eq</sub> ≈ 180,0 K olur ve kuşak dışına çıkma olasılığı artar.",
        explain: "T<sub>eq</sub> ∝ (1−A)<sup>1/4</sup> ve ∝ a<sup>−1/2</sup> ölçeklenir; daha yansıtıcı veya daha uzak yörüngeler soğutur. Kopparapu tarzı 0,95–1,37 AU bandı L = 1 için 1 AU'yu kapsar, fakat gerçek yaşam koşulları atmosferi bu basit ısı tablosunun ötesinde belirler."
      }
    ]
  },
  wow: [
    {
      title: "Nobel ödülüyle taçlanan 51 Pegasi b",
      body:
        "1995'te 51 Pegasi etrafında bulunan 'sıcak Jüpiter', Güneş-benzeri bir yıldızın dört günlük yörüngede Jüpiter kütlesine yakın bir gezegen barındırdığını gösteren ilk güvenilir ötegezegen kanıtlarından biriydi. Michel Mayor ve Didier Queloz bu keşifle 2019 Nobel Fizik Ödülü'nü paylaştı; ödül özeti ötegezegenlerin evrendeki yeri ile kozmolojik arka planı aynı çatı altında anlatır."
    },
    {
      title: "Kepler'in ppm avı",
      body:
        "NASA Kepler görevi tek bir görüş alanında çok sayıda yıldızın fotometrisini izleyerek Dünya büyüklüğünde geçişleri onlarca ppm hassasiyetle ayırt etti. Bu sayfadaki Dünya modeli R<sub>★</sub> = 1 R<sub>☉</sub>, R<sub>p</sub> = 1 R<sub>⊕</sub> için aynı sırayı verir: δ ≈ % 0,0084, yani 83,9 ppm."
    },
    {
      title: "Yaşanabilir kuşak bir ısı aralığıdır, adres değil",
      body:
        "Güneş benzeri yıldız için öğretim bandı 0,95–1,37 AU olarak çizilir; 1 AU ve A = 0,3 ile T<sub>eq</sub> ≈ 254,6 K çıkar ve tablo 'Evet (öğretim bandı)' der. Venüs ve Mars aynı Güneş'e bağlı olsalar da atmosferleri bu basit dengeyi bozar; ötegezegenlerde de aynı uyarı geçerlidir."
    }
  ],
  worked: {
    title: "Dünya geçişi, radyal hız ve 1 AU denge sıcaklığı",
    prompt:
      "Güneş benzeri yıldız (R<sub>★</sub> = R<sub>☉</sub> = 6,957×10⁸ m) önünden R<sub>p</sub> = R<sub>⊕</sub> = 6,371×10⁶ m yarıçaplı, M<sub>p</sub> = 1 M<sub>⊕</sub> = 5,97237×10²⁴ kg kütleli bir gezegen merkezi geçiş yapıyor. a) Geçiş derinliği δ ve ppm değerini hesapla. b) M<sub>★</sub> = 1 M<sub>☉</sub>, P = 365,25 gün, i = 90°, G = 6,67430×10⁻¹¹ m³ kg⁻¹ s⁻² ile radyal hız genliği K'yi bul. c) L = 1 L<sub>☉</sub> = 3,828×10²⁶ W, A = 0,3, a = 1 AU = 1,495978707×10¹¹ m, σ = 5,670374419×10⁻⁸ W m⁻² K⁻⁴ için T<sub>eq</sub> hesapla.",
    steps: [
      "Yarıçap oranı: R<sub>p</sub>/R<sub>★</sub> = (6,371×10⁶ m) / (6,957×10⁸ m) ≈ 9,158×10<sup>−3</sup>. Geçiş derinliği δ = (9,158×10<sup>−3</sup>)² ≈ 8,386×10<sup>−5</sup> = % 0,008386; ppm = δ × 10⁶ ≈ 83,9 ppm (sayfada % 0,0084 ve 83,9 ppm).",
      "Periyot P = 365,25 gün = 3,15576×10⁷ s. Kepler faktörü (2πG/P)<sup>1/3</sup> ile M<sub>p</sub> sin i = 1 M<sub>⊕</sub>, M<sub>★</sub> = 1 M<sub>☉</sub> için K ≈ 0,089 m/s (yaklaşık 8,9 cm/s). Yarı büyük eksen üçüncü yasadan a ≈ 1,00 AU çıkar.",
      "Denge gücü: emilen güç 4πR<sub>p</sub>²σT<sub>eq</sub>⁴, gelen güç L(1−A)/4 (tam gün yüzü). T<sub>eq</sub> = [L(1−A)/(16πσa²)]<sup>1/4</sup> = [3,828×10²⁶ × 0,7 / (16π × 5,670×10⁻⁸ × (1,496×10¹¹)²)]<sup>1/4</sup> ≈ 254,6 K.",
      "Sıcaklığı Celsius'a çevir: 254,6 K − 273,15 ≈ −18,6 °C. Kopparapu öğretim bandında a = 1 AU (L = 1) içeride kalır; S/S<sub>⊕</sub> = L/a² = 1."
    ],
    result:
      "Bu geçişte yıldızın parlaklığı yaklaşık milyonda 84 azalır. Yıldızın radyal hızındaki değişimin genliği yaklaşık 0,089 m/s’dir. İki ölçüm farklı özelliklere duyarlıdır. İlki yarıçap oranını, ikincisi yörünge bilgisiyle birlikte kütleyi sınırlar. 255 K’lik denge sıcaklığından gezegenin atmosferini veya yaşama ev sahipliği yapıp yapmadığını çıkaramazsın."
  },
  misconceptions: [
    {
      myth: "Geçiş derinliği gezegen yarıçapıyla doğru orantılıdır.",
      truth:
        "Kapanan disk alanı yarıçapın karesiyle büyüdüğünden δ = (R<sub>p</sub>/R<sub>★</sub>)² ile ölçeklenir. Yarıçapı iki katına çıkarmak derinliği dört katına çıkarır; Jüpiter ölçeğine geçiş Dünya'dan yüzlerce kat daha derin bir çukur üretir."
    },
    {
      myth: "Radyal hız ölçümü gezegenin gerçek kütlesini doğrudan verir.",
      truth:
        "Salınım genliği yalnızca M<sub>p</sub> sin i bileşenini ölçer; yörünge düzleminin gökyüzü düzlemine eğimi bilinmezse kütle alt sınırı kalır. Geçiş gözlemi sin i için alt sınır sağlar; iki yöntem birleşince ortalama yoğunluk çıkarılabilir."
    },
    {
      myth: "Yaşanabilir kuşakta olan her gezegen mutlaka yaşam barındırır.",
      truth:
        "Kuşak yalnızca yörünge ısı dengesinin sıvı suya elverişli olabileceği aralığı kabaca çizer. Atmosfer basıncı, sera gazı, manyetik alan, jeolojik aktivite ve geçmiş bombardıman aynı T<sub>eq</sub> için bile çok farklı sonuçlar üretebilir; Venüs ve Mars bunun Güneş sistemindeki uyarısıdır."
    }
  ],
  glossary: [
    {
      term: "Ötegezegen (exoplanet)",
      definition: "Güneş Sistemi dışında, başka bir yıldızın etrafında yörünge yapan gök cismi."
    },
    {
      term: "Geçiş derinliği (δ)",
      definition: "Gezegen yıldız diskini kapattığında göreli parlaklık kaybı; δ = (R<sub>p</sub>/R<sub>★</sub>)², çoğu zaman ppm ile ifade edilir."
    },
    {
      term: "Radyal hız genliği (K)",
      definition: "Yıldızın gözlemciye göre hızının yörünge periyodu boyunca salınımının tepe değeri; birimi genelde m/s."
    },
    {
      term: "M<sub>p</sub> sin i",
      definition: "Radyal hız yönteminin ölçebildiği minimum kütle; gerçek kütle yörünge eğimi i bilinmeden tam olarak çıkarılamaz."
    },
    {
      term: "Denge sıcaklığı (T<sub>eq</sub>)",
      definition: "Gezegenin absorbe ettiği yıldız ışınımı ile yaydığı termal ışınımın dengelendiği kabuk sıcaklığı; albedo ve mesafeye bağlıdır."
    },
    {
      term: "Bond albedosu (A)",
      definition: "Gezegenin aldığı toplam güneş ışınımının yansıyan kısmının oranı; arttıkça T<sub>eq</sub> düşer."
    },
    {
      term: "Yaşanabilir kuşak (habitable zone)",
      definition: "Yıldız çevresinde yüzeyde sıvı suyun uzun süre kalabileceği yörünge aralığının kabataslak sınırları; sayfada L = 1 için 0,95–1,37 AU öğretim bandı."
    }
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Lisans <strong>Astrofizik</strong> ve <strong>Gezegen Bilimi</strong> derslerinde radyal hız genliği Kepler yasaları ve ikili kütle merkezi hareketinden türetilir: yıldızın hızı v<sub>★</sub> = (M<sub>p</sub>/M<sub>★</sub>)v<sub>p</sub> ve dairesel yörüngede K = (2πG/P)<sup>1/3</sup> (M<sub>p</sub> sin i)/(M<sub>★</sub>+M<sub>p</sub>)<sup>2/3</sup> tam ifadesi sayfadaki yaklaşımın genelleşmesidir. Geçiş fotometrisinde ise limb darkening ve kısmi geçişler Mandel–Agol veya gökada yıldız parlaklığı profiliyle modellenir; Kepler analiz yazılımları bu çukurları Bayesian ters çözümle yarıçap, periyot ve impact parametresine dönüştürür.",
      "Denge sıcaklığı atmosfer modellerinin başlangıç sınır koşuludur. Lisans düzeyinde <strong>Gezegen Atmosferleri</strong> dersinde radyatif aktarım denklemi (iki akımlı yaklaşım) T<sub>eq</sub>'nin ötesinde basınç–sıcaklık profili çıkarır; yaşanabilir kuşak hesapları Kopparapu (2013) gibi çalışmalarda bulut geri beslemesi ve farklı spektral tipler için iç/dış sınırlar yeniden kalibre edilir. Ötegezegen spektrumlarından atmosfer bileşimi (H<sub>2</sub>O, CO<sub>2</sub>, CH<sub>4</sub>) çıkarmak <strong>Geçiş spektroskopisi</strong> ve <strong>Doppler spektroskopisi</strong> tekniklerinin birleşimidir."
    ],
    topics: [
      "İkili sistemde kütle merkezi ve radyal hız eğrisi",
      "Kepler yasaları ve yarı büyük eksen",
      "Mandel–Agol geçiş modeli",
      "Kopparapu yaşanabilir kuşak sınırları",
      "Geçiş ve emisyon spektroskopisi",
      "Bayesian ötegezegen öznitelik çıkarımı"
    ]
  },
  quiz: [
    {
      question: "Aynı yıldızda gezegen yarıçapı Dünya'dan Jüpiter ölçeğine (yarıçap oranı yaklaşık 11 kat) çıkarıldığında geçiş derinliği δ yaklaşık nasıl değişir?",
      options: [
        "Yaklaşık 11 kat artar",
        "Yaklaşık 121 kat artar",
        "Değişmez; derinlik yalnızca yörünge eğimine bağlıdır",
        "Yaklaşık √11 kat artar"
      ],
      answer: 1,
      explanation: "δ = (R<sub>p</sub>/R<sub>★</sub>)² olduğundan yarıçap oranı 11 kat büyüdüğünde derinlik 11² ≈ 121 kat artar; sayfada Dünya ~84 ppm iken Jüpiter ~10 000 ppm sırasına çıkar."
    },
    {
      question: "Radyal hız gözleminde M<sub>★</sub> = 1 M<sub>☉</sub>, M<sub>p</sub> = 1 M<sub>⊕</sub>, P = 365 gün sabitken yörünge eğimi i = 90°'den i = 30°'ye düşürülürse K nasıl değişir?",
      options: [
        "Aynı kalır; K yalnızca kütleye bağlıdır",
        "Yarıya iner",
        "sin 30° = 0,5 ile çarpılır ve yaklaşık yarıya iner",
        "Üçte bire iner çünkü periyot kısalır"
      ],
      answer: 2,
      explanation: "K ∝ sin i olduğundan i = 30° iken salınım genliği i = 90° değerinin sin 30° / sin 90° = 0,5 katı olur. K ≈ 0,089 m/s iken beklenen değer ≈ 0,045 m/s civarıdır."
    },
    {
      question: "L = 1 L<sub>☉</sub> ve A = 0,3 sabitken yörünge mesafesi a = 1 AU'dan a = 4 AU'ya çıkarılırsa T<sub>eq</sub> yaklaşık nasıl ölçeklenir?",
      options: [
        "4 kat azalır (T ∝ 1/a)",
        "2 kat azalır (T ∝ 1/√a)",
        "16 kat azalır (T ∝ 1/a²)",
        "Değişmez; T<sub>eq</sub> yalnızca albedoya bağlıdır"
      ],
      answer: 1,
      explanation: "T<sub>eq</sub> ∝ a<sup>−1/2</sup> bağıntısından mesafe 4 kat artınca sıcaklık √4 = 2 kat düşer. 254,6 K'den yaklaşık 180 K civarına inmek, a = 2 AU deneyindeki okumayla uyumludur."
    }
  ],
  reasoning: [
    {
      title: "Aynı çukur, farklı gezegen",
      example:
        "Biri diğerinin iki katı yarıçapta iki yıldız gözleniyor. İkisinde de geçiş derinliği 82 ppm. Her iki geçiş de tam ve ışık dağılımı düzgün kabul ediliyor.",
      prompt:
        "Bu iki gezegenin yarıçapları da eşit midir? Bir yıldızda radyal hız değişimi ölçememiş olmak bu karşılaştırmayı nasıl etkiler?",
      model:
        "Yarıçap oranı √(82/1.000.000) ≈ 0,00906. Bu oran iki yıldızda aynı. Büyük yıldızın önünden geçen gezegenin yarıçapı da iki kat büyük olmalı. Radyal hızda değişim saptanmaması, kütleye ilişkin bilgiyi sınırlar. Geçişin gerçekten gezegenden kaynaklandığını sınamak için komşu yıldızların ışığını ve farklı renklerdeki ölçümleri de incelemek gerekir."
    }
  ],
  next: [
    {
      href: "kepler-yasalari.html",
      title: "Kepler Yasaları — Gezegen Yörüngeleri",
      why: "Radyal hız bölümündeki yarı büyük eksen a ve periyot P bağıntısını keşif yasalarıyla birleştirin."
    },
    {
      href: "gunes-sistemi.html",
      title: "Güneş Sistemi Laboratuvarı",
      why: "Gezegen yarıçapı ve kütlesi ölçeklerini, yaşanabilir bölgeyi ve Güneş diski ölçeğini yerel örnekle karşılaştırın."
    },
    {
      href: "kara-cisim-isimasi.html",
      title: "Kara Cisim Işıması: Planck, Wien ve Stefan–Boltzmann",
      why: "T<sub>eq</sub> denklemindeki σT⁴ dengeyi ve yıldız parlaklığından gezegen sıcaklığı çıkarmayı Planck ışımasıyla derinleştirin."
    }
  ],
  sources: [
    {
      title: "NASA Science · Ötegezegen Kaynakları",
      url: "https://science.nasa.gov/exoplanets/resources/",
      note: "Geçiş ve radyal hız yöntemlerine giriş, görev özetleri (İngilizce)."
    },
    {
      title: "NASA · Kepler Uzay Gözlemevi",
      url: "https://www.nasa.gov/mission_pages/kepler/main/index.html",
      note: "Transit fotometrisiyle binlerce ötegezegen adayı ve onaylı keşif (İngilizce)."
    },
    {
      title: "ESA · Cheops ötegezegen görevi",
      url: "https://www.esa.int/Science_Exploration/Space_Science/Cheops",
      note: "Bilinen geçişli sistemlerde yüksek kesinlikli radyus ölçümleri (İngilizce)."
    },
    {
      title: "Nobel Ödülü 2019 · Ötegezegen keşfi",
      url: "https://www.nobelprize.org/prizes/physics/2019/popular-information/",
      note: "Mayor, Queloz ve Peebles; 51 Pegasi b keşfinin bağlamı (İngilizce)."
    }
  ],
  revision: "Aralık 2026"
};