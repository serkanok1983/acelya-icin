window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kara-cisim-isimasi"] = {
  "slug": "kara-cisim-isimasi",
  "predict": "Sıcaklığı iki katına çıkardığında tepenin dalga boyu ile birim yüzeyden yayılan güç aynı oranda mı değişir?",
  "transfer": {
    "prompt": "İkinci yıldızın dalga boyu başına ışıma tepesi ilkinin yarısında. İdeal iki yıldızın toplam ışıma güçleri eşitse yarıçapları arasında nasıl bir ilişki var?",
    "answer": "Tepe yarıya indiği için sıcaklık iki katına çıkar. Birim alandan 16 kat güç yayılır. Toplam eşit kalıyorsa alan 1/16, yarıçap 1/4 olmalı. Görünen parlaklıktan bu sonuca varmak için uzaklıkları da bilmek gerekir."
  },
  "title": "Kara Cisim Işıması: Kuantumun Doğduğu Eğri",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "İki yüzeyin sıcaklığını ve alanını birlikte düşün. Işımaları aynı güce ulaşınca en çok hangi dalga boylarında enerji yaydıklarını karşılaştır.",
  "hook": "Daha sıcak bir cisim daha az enerji yayabilir mi? Bir fırının içindeki ince tel, geniş metal duvardan daha sıcak ve parlak görünüyor. İkisini de ideal yayıcı kabul et. Bir saniye içinde hangisinin çevreye daha çok enerji verdiğini bulmak için başka neyi ölçmelisin?",
  "bigIdea": "İdeal bir kara cisim için dalga boyu eksenindeki tepenin yeri sıcaklığı bildirir. Birim yüzeyin gücü sıcaklığın dördüncü kuvvetiyle artar. Toplam gücü bulmak için yüzey alanını da bilmelisin.",
  "story": [
    "Bir fırının duvarında küçük bir delik düşün. Dışarıdan bu deliğe giren ışık duvarlardan defalarca yansır. Her çarpışmada birazı soğurulur. Yeniden deliği bulup çıkma olasılığı küçüktür. Bu yüzden delik, üzerine düşen ışığın neredeyse tamamını soğuran bir yüzey gibi davranır.",
    "Şimdi fırını ısıtıp aynı delikten dışarı çıkan ışığı incele. Bir prizmanın ardından yan yana çok dar ışık algılayıcıları dizdiğini hayal et. Her algılayıcı aynı genişlikte bir dalga boyu aralığını ölçüyor. En çok enerji alan algılayıcının sırası, tayfın tepesini verir. Hepsinin toplamıysa başka bir soruyu yanıtlar.",
    "Planck’ın çözmesi gereken sorun, fırın hangi sıcaklıkta olursa olsun bu dağılımı açıklamaktı. Kısa dalga boylarında işe yarayan bir yaklaşım uzun dalga boylarında ölçümlerden uzaklaşıyordu. Planck, duvarla ışık arasındaki enerji alışverişini frekansla orantılı büyüklükte paketler üzerinden ele aldı. Aynı bağıntı artık tayfın iki ucunu da açıklıyordu."
  ],
  "core": [
    {
      "heading": "Fırının deliğinden bak",
      "body": "Duvarları aynı sıcaklıkta tutulan bir oyuktaki ışık defalarca soğurulup yeniden yayılır. Küçük bir delikten dışarı çıkan ışığın dağılımı kara cisim ışımasına yaklaşır. Buradaki kara sözcüğü gelen ışığı çok iyi soğurduğunu anlatır.",
      "more": "Kara cisim neden ışık verir?",
      "further": [
        "<strong>Kara cisim neden ışık verir?</strong> Adındaki kara sözcüğü, cismin üzerine gelen ışığı soğurmasını anlatır. Isıl dengede belirli bir dalga boyunda iyi bir soğurucu aynı koşullarda iyi bir yayıcıdır. Bu modelde ideal yüzey tüm dalga boylarını soğurur. Gerçek bir yüzey için aynı sıcaklıktaki kara cismin verdiği değeri yüzeyin o dalga boyundaki yayma katsayısıyla çarparsın.",
        "ε(λ, T) = α(λ, T);  M<sub>λ</sub> = ε·M<sub>λ</sub><sup>kara cisim</sup>",
        "Isıl dengede yayma katsayısı ε ile soğurma katsayısı α aynı dalga boyu ve yön için eşittir.",
        "<strong>Kısa dalga boylarında eğriyi ne büker?</strong> Planck yasasında x = hc/(λkT) oranını izle. Dalga boyu uzadığında x küçülür. Paydadaki üstel ifadeyi x ile yaklaştırınca Rayleigh–Jeans yasası çıkar. Aynı yaklaşımı kısa dalga boylarına taşımak, orada ölçülenden çok daha büyük değerler verir. Gerçek formülde x büyüdüğünde üstel terim baskın gelir ve eğri yeniden aşağı iner. Bu farkı atölyede imleçle ölçebilirsin.",
        "B<sub>λ</sub> = (2hc²/λ⁵) · 1/(e<sup>x</sup> − 1),  x = hc/(λkT)",
        "x ≪ 1 ise e<sup>x</sup> − 1 ≈ x ve B<sub>λ</sub> ≈ 2ckT/λ⁴ (Rayleigh–Jeans); x ≫ 1 ise B<sub>λ</sub> ≈ (2hc²/λ⁵)e<sup>−x</sup> (Wien). Klasik yasanın Planck'a oranı (e<sup>x</sup> − 1)/x'tir."
      ]
    },
    {
      "heading": "Tepenin yerini oku",
      "body": "Wien yasasına göre dalga boyu başına yayın en yüksek olduğu dalga boyuyla mutlak sıcaklığın çarpımı yaklaşık sabittir. Yatay ekseni frekans olarak değiştirirsen aralıkların genişlikleri de değişir. Yeni tepeyi ayrıca bulmalısın.",
      "more": "Tepe hangi eksende?",
      "further": [
        "<strong>Tepe hangi eksende?</strong> Dalga boyuna göre çizilen eğride tepe konumu ile sıcaklığın çarpımı sabittir. 3.400 K için 2.897.772 nm·K değerini 3.400’e böl. Yaklaşık 852 nm bulursun. Sıcaklık iki katına çıktığında bu uzaklık yarıya iner. Frekans eksenine geçersen eşit aralıklar artık eşit dalga boyu aralıklarını kapsamaz. Bu nedenle frekans dağılımının tepesini bulmak için c’yi 852 nm’ye bölmek yetmez.",
        "λ<sub>max</sub>·T = b = 2.898×10⁻³ m·K;  ν<sub>max</sub> = 2.821·kT/h = (58.79 GHz/K)·T",
        "b = hc/(4.965 k). İki tepenin oranı her sıcaklıkta λ<sub>max</sub>ν<sub>max</sub>/c = 2.821/4.965 = 0.5683'tür. Logaritmik aralık başına gücün (λB<sub>λ</sub>) tepesi ise x = 3.921'de, Güneş için 636 nm'dedir."
      ]
    },
    {
      "heading": "İki ayrı alanı karıştırma",
      "body": "Bir spektrum eğrisinin altındaki alan birim yüzeyden yayılan gücü verir. Yayıcının kendi alanı ise metrekareyle ölçülür. Örneğin sıcaklık iki katına çıktığında her metrekare 16 kat güç yayar. Yüzey yarıya inerse toplam artış sekiz kat olur.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Bir kutudan on altı kutuya</strong> Aynı yüzeyden çıkan ışınımı bütün dalga boyları ve dışarı bakan bütün yönler boyunca topladığında birim alan başına M gücünü elde edersin. Oran alırsan σ sabiti sadeleşir. Sıcaklık 1,5 katına ulaştığında M tam 1,5⁴ = 5,0625 katına ulaşır. Animasyonda beş kutunun üstündeki ince şerit bu yüzden var. İki kat sıcaklıkta dört satırın tamamı dolar.",
        "M = σT⁴,  σ = 2π⁵k⁴/(15c²h³) = 5.670×10⁻⁸ W·m⁻²·K⁻⁴",
        "π çarpanı, parlaklığın yarım küre üzerinde cos θ ağırlığıyla toplanmasından gelir: ∫cos θ dΩ = π. Gerçek bir yüzey için M = εσT⁴.",
        "<strong>Yıldızdan gezegene enerji dengesi</strong> Kara cisim yasaları dokunmadan sıcaklık ölçtürür. Gözde üç tür koni hücresi olduğundan bir tayfın rengi üç sayıyla belirlenir; standart CIE 1931 gözlemcisinin renk eşleme fonksiyonları bu sayıları verir. Her sıcaklığın bir rengi vardır ve renk diyagramında bu renklerin çizdiği yola da Planck eğrisi denir: 2700 K'lik akkor lamba turuncumsu, 5772 K'lik Güneş beyaza yakın, 12 100 K'lik Rigel mavimsi beyaz. Bir ışığın rengini aynı renkte parlayan kara cismin sıcaklığıyla anmaya <strong>renk sıcaklığı</strong> denir. Aynı yasalar gezegenleri de anlatır. Dünya Güneş ışığını kesit alanı πr² ile yakalar, Bond albedosu kadarını yansıtır, kalanını bütün yüzeyinden (4πr²) kızılötesinde geri yayar. NASA'nın güncel albedosu 0.294 ile bu dengeden 255.1 K çıkar; gözlenen 288 K'lik ortalama 33 K daha sıcaktır ve aradaki fark atmosferin kızılötesini tutmasından, sera etkisinden gelir. Bu karşılaştırma ışığın bir kısmını yansıtan bulutları yerinde bırakır; gerçekten atmosfersiz bir Dünya daha koyu olurdu. Güneş ışığının yüzde 99'u 4 µm'nin altında, Dünya ışımasının yüzde 99.96'sı 4 µm'nin üstündedir: iki trafiğin şeridi ayrıdır.",
        "T<sub>eq</sub> = T★ · (1 − A)<sup>1/4</sup> · √(R★/2D)",
        "Soğurulan (1 − A)·S·πr² ile yayılan 4πr²·σT<sub>eq</sub>⁴ eşitlenir ve S = σT★⁴(R★/D)² konur. Gezegenin yarıçapı r sadeleşir; geriye albedo ile yıldızın sıcaklığı ve gökteki açısal büyüklüğü (R★/D) kalır.",
        "<strong>Güneş’in açısal çapından iki sıcaklığa</strong>",
        "Dünya yörüngesinde Güneş ışınlarına dik bir metrekareye 1.361 W düşüyor. Güneş’in açısal çapı 0,533°. Kara cisim yaklaşımıyla Güneş’in sıcaklığını ve tayf tepesini bul. Işığın %29,4’ünü yansıtan, kalan enerjiyi tüm yüzeyinden eşit yayan bir gezegenin denge sıcaklığı ve tayf tepesi ne olur? σ ≈ 5,67 × 10⁻⁸ W/(m²·K⁴) ve b ≈ 2,898 × 10⁻³ m·K.",
        "Geometri: Güneş'in yarıçapı R, uzaklığı D ise küçük açı için θ = 2R/D (radyan). θ = 0.533° × π/180° = 9.303×10⁻³ rad, yani R/D = 4.651×10⁻³: Güneş'in yarıçapı uzaklığının yaklaşık 215'te biridir.",
        "Enerji korunumu: Güneş'in yüzeyinden çıkan güç L = 4πR²·σT⁴, D yarıçaplı kürenin her yerinden geçer: L = 4πD²·S. Eşitle: σT⁴ = S·(D/R)² = 1361 W/m² ÷ (4.651×10⁻³)² = 6.291×10⁷ W/m². Güneş yüzeyinin her metrekaresi yaklaşık 63 MW yayar.",
        "T⁴ = 6.291×10⁷ W/m² ÷ 5.670×10⁻⁸ W·m⁻²·K⁻⁴ = 1.109×10¹⁵ K⁴; dördüncü kök T ≈ 5771 K. Wien: λ<sub>max</sub> = b/T = 2.898×10⁻³ m·K ÷ 5771 K ≈ 5.02×10⁻⁷ m = 502 nm. Sayfa 5772 K için M = 62.94 MW/m² ve λ<sub>max</sub> = 502.0 nm yazar.",
        "Dünya kesit alanı πr² ile S'yi yakalar, A kadarını yansıtır, kalanını bütün yüzeyinden yayar: (1 − A)·S·πr² = 4πr²·σT<sub>eq</sub>⁴. r sadeleşir: T<sub>eq</sub> = [(1 − A)S/(4σ)]<sup>1/4</sup> = [0.706 × 1361 W/m² ÷ (4 × 5.670×10⁻⁸ W·m⁻²·K⁻⁴)]<sup>1/4</sup> = (4.237×10⁹ K⁴)<sup>1/4</sup> ≈ 255.1 K. Aynı sayı T☉(1 − A)<sup>1/4</sup>√(R/2D) = 5771 K × 0.9166 × 0.04823 ile de çıkar.",
        "Dünya'nın kendi tayfı: λ<sub>max</sub> = 2.898×10⁻³ m·K ÷ 255.1 K ≈ 11.36 µm, ısıl kızılötesi. Gözlenen ortalama 288 K'dir; aradaki 32.9 K sera etkisidir. Gezegen sıcaklığı sekmesi aynısını yazar: S = 1.361 kW/m², T<sub>eq</sub> = 255.1 K, λ<sub>max</sub> = 11.36 µm, sera farkı +32.9 K.",
        "Güneş tayfının dalga boyuna göre tepesi yaklaşık 502 nm’de, Dünya’nın bu enerji bütçesine karşılık gelen tepesi 11,4 µm’dedir. Biri görünür ışık, öteki kızılötesidir. Dünya için bulunan 255 K, seçilen yansıtıcılıkla uzaya yayılan güce karşılık gelen etkin sıcaklıktır. Yüzeye konan bir termometrenin ne göstereceğini tek başına belirlemez."
      ]
    }
  ],
  "lab": {
    "intro": "Tepeyi önce dalga boyuna, sonra frekansa göre bul. Son deneyde bir gezegenin soğurduğu ve yaydığı güçleri karşılaştır.",
    "experiments": [
      {
        "title": "Üç oranı ayır",
        "predict": "Sıcaklık iki katına çıktığında tepe dalga boyu ile toplam yayım gücü nasıl değişir?",
        "do": "Dalga boyu ekseninde <strong>Hazır cisim</strong> listesinden sahnenin başlangıcını seç. <strong>Karşılaştırmaya ekle</strong> düğmesine bas. Ardından 6.800 K’yi seçip karşılaştırma tablosunu oku.",
        "observe": "Tepe yaklaşık 852 nm’den 426 nm’ye iner. Toplam güç 16 katına ulaşır. İki tepenin gerçek yüksekliklerinin oranı ise 32’dir.",
        "explain": "Her iki tepe için λT aynı olduğundan Planck bağıntısındaki üstel çarpan değişmez. Geriye 1/λ⁵ kalır. Dalga boyu yarıya inince tepe 2⁵ = 32 katına çıkar.",
        "id": "deney-sicakligi-ikiye-katla-tepe-yariya-guc-on-alti-katina"
      },
      {
        "title": "Kısa dalga boyuna git",
        "predict": "Klasik yaklaşım ile Planck eğrisi arasındaki fark spektrumun hangi ucunda büyür?",
        "do": "Sıfırla'ya bas (Güneş, Doğrusal · 0–3 µm, Rayleigh–Jeans açık). <strong>İmleç</strong> kaydırıcısını λ = 300.0 nm'ye getir, <strong>Wien yaklaşımı</strong>'nı da işaretle; kutuları ve durum satırını oku. Sonra <strong>Ölçek ve aralık</strong>'tan Doğrusal · 0–100 µm'yi seç ve imleci en sağa, λ = 100.0 µm'ye çek.",
        "observe": "300 nm'de x = 8.309, Rayleigh–Jeans ÷ Planck = 488.5, Wien ÷ Planck = 0.9998; kesikli kırmızı eğri grafiğin tepesinden çıkar ve 'Rayleigh–Jeans → ∞' etiketi belirir. 100 µm'de x = 0.02493: durum satırı 'Rayleigh–Jeans Planck'tan yalnız 1.26 % büyük' der, Wien için ise 'Planck'tan 97.5 % küçük: x ≫ 1 değil, yaklaşım geçersiz'.",
        "explain": "Klasik yasanın Planck'a oranı (e<sup>x</sup> − 1)/x'tir ve yalnız x = hc/λkT'ye bağlıdır. x ≪ 1'de foton enerjisi kT'nin yanında küçüktür; mod klasik davranır ve ortalama kT taşır. x ≫ 1'de hν kT'nin birkaç katıdır, mod neredeyse hiç uyarılmaz ve Planck eğrisi üstel düşerken klasik yasa λ⁻⁴ ile büyür. Wien yaklaşımı tam tersidir: kısa dalgada iyi, uzunda kötü. Planck'ın 1900 formülü bu iki ucu tek eğride birleştirdi.",
        "id": "deney-morotesi-felaketi-imlecin-ucunda"
      },
      {
        "title": "Eksen değişince",
        "predict": "Frekans tepesini dalga boyuna çevirirsen dalga boyu eğrisinin tepesini tam olarak bulur musun?",
        "do": "Planck eğrisi bölümünde Sıfırla'ya bas ve c/ν<sub>max</sub> kutusunu oku; sonra <strong>Yatay eksen</strong>'i Frekans ν yap. Ardından <strong>Yıldızlar ve renk</strong> bölümünde Hazır cisim'den Güneş'i, sonra Akkor lamba'yı seç; Algılanan renk, Görünür pay ve Işık verimi kutularını oku.",
        "observe": "Frekans çiziminde tepe 339.3 THz'de, görünür bandın solunda, yani kızılötesindedir: c/ν<sub>max</sub> = 883.5 nm, λ<sub>max</sub>·ν<sub>max</sub>/c = 0.5683. Mavi noktalı c/λ<sub>max</sub> çizgisi 597 THz civarındadır. Güneş #FFF1EA ile beyaza yakın boyanır; görünür pay 43.77 %, ışık verimi 92.0 lm/W. Lamba #FFAD59 ile turuncumsu sarıdır; görünür pay 7.02 %, 12.4 lm/W.",
        "explain": "B<sub>ν</sub> = B<sub>λ</sub>·λ²/c: kısa dalga boylarında eşit bir dλ aralığı daha geniş bir dν aralığına yayıldığı için frekans çiziminde tepe kırmızıya kayar. 'Tepenin rengi' hesap biçimine bağlıdır; göz ise görünür tayfın tamamını üç koni türüyle tartar. Güneş'in tayfı görünür bölgede düze yakındır, sonuç beyazdır. Lambanın tepesi 1.073 µm'dedir; gücünün yüzde 93'ü kızılötesine, yani ısıya gider.",
        "id": "deney-gunes-en-cok-hangi-renkte-isir"
      },
      {
        "title": "Gezegenin enerji dengesi",
        "predict": "Gelen ışığın büyük kısmını yansıtan bir gezegenin denge sıcaklığı nasıl değişir?",
        "do": "<strong>Gezegen sıcaklığı</strong> bölümünde açılıştaki Dünya'yı oku; sonra <strong>Hazır gezegen</strong>'den Venüs'ü ve Mars'ı seç, Ölçülen ve Kuram sütunlarını, <em>Gözlenen ortalama yüzey sıcaklığı</em> ve <em>Sera farkı</em> kutularını karşılaştır. Son olarak Dünya'ya dön ve <strong>Bond albedosu A</strong>'yı ok tuşuyla 12 adımda NASA'nın eski değeri 0.306'ya çıkar.",
        "observe": "Dünya: S = 1.361 kW/m², soğurulan 240.2 W/m², T<sub>eq</sub> = 255.1 K (−18.0 °C), tayf tepesi 11.36 µm; yüzey 288 K, sera farkı +32.9 K. Venüs: S = 2.602 kW/m² ama soğurulan yalnız 149.6 W/m², T<sub>eq</sub> = 226.6 K; yüzey 737 K, fark +510.4 K. Mars: 209.8 K'e karşı 214 K, fark +4.2 K. A = 0.306'da seçim Serbest'e döner, gözlenen sıcaklık kutusu 'yalnız hazır gezegenlerde' der ve T<sub>eq</sub> 254.0 K olur: alttaki tablonun <em>T<sub>eq</sub>, NASA</em> sütunundaki sayı.",
        "explain": "T<sub>eq</sub> ∝ (1 − A)<sup>1/4</sup>/√D. Venüs'ün bulutları gelen ışığın yüzde 77'sini geri yansıtır: (0.23/0.706)<sup>1/4</sup> × √(1/0.7233) = 0.8883 ve 255.1 K × 0.8883 = 226.6 K. Sera farkı atmosferin işidir: kalın CO₂ örtüsü Venüs'ün yüzeyini 510 K ısıtır, Mars'ın ince atmosferi yalnız birkaç kelvin (+4.2 K); NASA'nın kendi tabloları da Mars için 208 ile 214 K arasında değer verir. Albedodaki 0.01'lik artış T<sub>eq</sub>'yi yaklaşık 0.9 K düşürür; NASA tablosundaki 254.0 K ile sayfanın 255.1 K'si arasındaki 1.1 K, albedonun 0.306'dan 0.294'e güncellenmesinden gelir.",
        "id": "deney-venus-neden-dunya-dan-soguk-cikiyor"
      }
    ]
  },
  "wow": [
    {
      "title": "Otuz iki ile on altı neden farklı?",
      "body": "Sıcaklığı ikiye katladığında dalga boyu grafiği yatayda yarı genişliğe sıkışır, dikeyde 32 katına uzar. Alanın 32 × ½ = 16 katına çıkması iki değişimin birlikte sonucudur. En yüksek noktayı ölçmek tek başına bu alanı vermez."
    },
    {
      "title": "Evrendeki en kusursuz kara cisim",
      "body": "COBE uydusu 18 Kasım 1989'da fırlatıldı. Ocak 1990'da Amerikan Astronomi Derneği toplantısında John Mather, FIRAS aletinin yalnız dokuz dakikalık gözlemle ölçtüğü kozmik mikrodalga arka plan tayfını gösterdi: noktalar Planck eğrisinin tam üstündeydi ve salon ayakta alkışladı. Bütün verinin 1996'daki çözümlemesinde tipik (rms) sapma, tepe parlaklığının milyonda 50'sinden küçük çıktı. Bugünkü en iyi değer 2.72548 ± 0.00057 K'dir; sayfada bu ışımanın tepesi 1.063 mm'de, frekans tepesi 160.2 GHz'dedir. Mather, aynı uydunun ölçtüğü yüz binde birlik sıcaklık dalgalanmalarını bulan George Smoot ile 2006 Nobel Fizik Ödülü'nü paylaştı."
    },
    {
      "title": "Planck'ın iki sabiti artık birer tanım",
      "body": "Planck Aralık 1900'de formülünü Berlin ölçümlerine uydururken iki sabit buldu: h = 6.55×10⁻³⁴ J·s ve k = 1.346×10⁻²³ J/K; bugünkü değerlerden yalnız yüzde 1.1 ve 2.5 küçük. k bugün Boltzmann'ın adını taşır, ama onu bir sayı olarak ilk yazan ve değerini bulan Planck'tı; Boltzmann'ın Viyana'daki mezar taşına kazınan S = k log W bile, bu kısa biçimiyle Planck'ın yazımıdır. 20 Mayıs 2019'dan beri iki sabit de ölçülmüyor, tanımlanıyor: h = 6.62607015×10⁻³⁴ J·s ve k = 1.380649×10⁻²³ J/K tam değerlerdir; kilogram h'den, kelvin k'den tanımlanır. Sayfadaki σ ile b bu iki tam sayıdan ve ışık hızından türetilir."
    }
  ],
  "worked": {
    "title": "İki küreyi karşılaştır",
    "prompt": "İkinci kürenin yarıçapı ilkinin üçte biri, mutlak sıcaklığı iki katı. İkinci küre bir saniyede kaç kat enerji yayar?",
    "steps": [
      "Küre yüzeyi yarıçapın karesiyle orantılı. İkinci kürenin alanı ilkinin dokuzda biri.",
      "Birim alan başına çıkan güç oranı 2⁴ = 16.",
      "Bir saniyede çıkan enerjilerin oranı 16 × 1/9 = 16/9."
    ],
    "result": "Küçük küre yaklaşık 1,78 kat enerji yayar. Dalga boyu eksenindeki tepesi de ilk değerin yarısındadır."
  },
  "misconceptions": [
    {
      "myth": "Tayfın tepesi yeşile denk geliyorsa cisim yeşil görünür.",
      "truth": "Tepe yalnız bir aralığın ötekilerden daha güçlü olduğunu söyler. Göz, görünür kuşağın tamamından gelen ışığa yanıt verir. Tek bir dalga boyunun rengini bütün tayfa atayamazsın."
    },
    {
      "myth": "Kırmızı yıldızlar en sıcak, mavi yıldızlar en soğuk yıldızlardır.",
      "truth": "Tersi doğrudur: sıcaklık arttıkça tepe kısa dalga boylarına kayar. Betelgeuse yaklaşık 3600 K ile turuncu-kırmızı, Rigel yaklaşık 12 100 K ile mavimsi beyazdır. Gündelik dildeki 'sıcak renkler' ve 'soğuk renkler' bir algı geleneğidir: ampul kutusundaki 2700 K'lik 'sıcak beyaz', 6500 K'lik 'gün ışığı'ndan daha düşük renk sıcaklığındadır."
    },
    {
      "myth": "Sera etkisi, ısıyı güneşte kalan bir arabanın içindeki gibi hapseder.",
      "truth": "Araba ya da cam sera asıl olarak ısınan havanın kaçmasını engelleyerek ısınır. R. W. Wood 1909'da, camı kızılötesini geçiren kaya tuzuyla değiştirdiği kutunun da neredeyse aynı sıcaklığa çıktığını yazdı; bu kısa deneyin yorumu hâlâ tartışılır ve atmosferi sınamaz. Atmosferin sera etkisi ışınımsaldır: güneş ışığı havadan büyük ölçüde geçip yeri ısıtır, yerin kızılötesi ışımasının çoğunu ise su buharı ve CO₂ (özellikle 15 µm çevresinde) soğurur; yalnız 8–13 µm'deki 'atmosfer penceresi' görece açıktır. Uzaya ışıma yüksek ve soğuk katmanlardan yapılınca yüzey 255 K yerine 288 K'de dengeye gelir."
    },
    {
      "myth": "Tepe dalga boyu, cismin enerjisinin çoğunu yaydığı yerdir.",
      "truth": "Bir kara cismin gücünün yalnız yüzde 25'i λ<sub>max</sub>'tan kısa dalga boylarındadır; gücü ikiye bölen dalga boyu λ<sub>max</sub>'ın yaklaşık 1.42 katıdır, Güneş için 712 nm. Sayfanın durum satırına göre Güneş'in gücünün yüzde 43.77'si görünürde, yüzde 46.26'sı kızılötesinde, yüzde 9.97'si morötesindedir. Planck eğrisi simetrik değildir: kısa dalga tarafında hızla düşer, uzun dalga tarafında uzun bir kuyrukla iner ve gücün çoğu o kuyruktadır."
    }
  ],
  "glossary": [
    {
      "term": "Kara cisim",
      "definition": "Üzerine düşen ışığı her dalga boyunda tümüyle soğuran ideal cisim; ısıl dengedeki tayfını yalnız sıcaklığı belirler."
    },
    {
      "term": "Spektral parlaklık (B<sub>λ</sub>, B<sub>ν</sub>)",
      "definition": "Bir yüzeyin birim alanından, birim katı açıya, birim dalga boyu ya da birim frekans aralığında yaydığı güç; birimi W·m⁻²·sr⁻¹·m⁻¹ ya da W·m⁻²·sr⁻¹·Hz⁻¹."
    },
    {
      "term": "Yayılım (M)",
      "definition": "Bir yüzeyin bir metrekaresinden bütün dalga boylarında yarım uzaya yayılan toplam güç; kara cisim için M = σT⁴."
    },
    {
      "term": "Morötesi felaketi",
      "definition": "Klasik eş bölüşümden çıkan Rayleigh–Jeans yasasının kısa dalga boylarında sınırsız büyüyüp toplam ışımayı sonsuz vermesi; adını Ehrenfest 1911'de koydu, enerjinin kuantumlanması giderir."
    },
    {
      "term": "Yayma oranı (ε)",
      "definition": "Bir yüzeyin, aynı sıcaklıktaki kara cisme göre yaydığı güç payı, 0 ile 1 arası; Kirchhoff yasasına göre aynı dalga boyundaki soğurma oranına eşittir."
    },
    {
      "term": "Renk sıcaklığı",
      "definition": "Bir ışık kaynağının rengini, aynı renkte görünen kara cismin sıcaklığıyla anma biçimi; renk Planck eğrisinin yakınında ama tam üstünde değilse ilişkili renk sıcaklığı denir."
    },
    {
      "term": "Bond albedosu (A)",
      "definition": "Bir gezegenin üzerine düşen yıldız ışığından, bütün dalga boylarında ve bütün yönlere geri yansıttığı güç payı; Dünya için NASA'nın güncel değeri 0.294."
    },
    {
      "term": "Denge sıcaklığı (T<sub>eq</sub>)",
      "definition": "Soğurduğu yıldız ışığını kara cisim gibi bütün yüzeyinden geri yayan, atmosfersiz ve hızlı dönen bir gezegenin ortalama sıcaklığı; Dünya için yaklaşık 255 K."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisansın ikinci yılındaki <strong>Modern Fizik</strong> dersi kuantumu çoğunlukla bu eğriyle açar: kaptaki modları sayar, eş bölüşümün nerede çöktüğünü gösterir ve Planck dağılımını türetir. Asıl türetme <strong>İstatistiksel Fizik</strong>'tedir: kaptaki ışık bir <strong>foton gazı</strong>dır; fotonlar sayısı korunmayan bozonlardır, kimyasal potansiyelleri sıfırdır ve Bose–Einstein istatistiği her moda ortalama 1/(e<sup>hν/kT</sup> − 1) foton verir. Aynı hesap enerji yoğunluğunu u = (4σ/c)T⁴, basıncı u/3 ve entropiyi verir; Boltzmann'ın 1884 türetmesi orada bir alıştırmaya dönüşür. <strong>Termodinamik</strong> ve ısı transferi derslerinde gerçek yüzeyler yayma oranıyla girer: Kirchhoff yasası, gri cisim yaklaşımı ve yüzeyler arasındaki ışınım alışverişi.",
      "<strong>Astrofizik</strong>'te bir yıldızın etkin sıcaklığı L = 4πR²σT⁴ ile tanımlanır; tayftaki soğurma çizgileri ise ışığın dış katmanlardan geçerken nasıl söndüğünü anlatan <strong>ışınım aktarımı</strong> denklemiyle hesaplanır. <strong>Atmosfer Fiziği</strong> aynı denklemi Dünya'ya uygular: sera etkisinin nicel kuramı, ışınım zorlaması ve uyduların ölçtüğü giden kızılötesi tayf. Kozmolojide kozmik mikrodalga arka planın kusursuz Planck tayfı evrenin sıcak ve yoğun bir başlangıçtan geldiğini söyler; COBE'nin 1992'de duyurduğu yüz binde birlik sıcaklık dalgalanmaları, yani <strong>anizotropiler</strong>, galaksilerin tohumlarıdır. WMAP ve adını Max Planck'tan alan ESA'nın Planck uydusu bu dalgalanmaların haritasından evrenin yaşını ve bileşimini ölçtü."
    ],
    "topics": [
      "Modern Fizik: mod sayımı ve Planck dağılımı",
      "İstatistiksel Fizik: foton gazı ve Bose–Einstein istatistiği",
      "Termodinamik ve ısı transferi: Kirchhoff yasası, yayma oranı, gri cisim",
      "Astrofizik: ışınım aktarımı ve yıldız atmosferleri",
      "Atmosfer Fiziği: sera etkisi ve ışınım zorlaması",
      "Kozmoloji: kozmik mikrodalga arka plan anizotropileri",
      "Renk bilimi: CIE renk uzayları ve renk sıcaklığı"
    ]
  },
  "quiz": [
    {
      "question": "Sıcaklığı sabit kalan ideal bir kürenin yarıçapı iki katına çıktı. Toplam ışıma gücü ne olur?",
      "options": [
        "İki katına çıkar.",
        "Değişmez.",
        "Dört katına çıkar.",
        "On altı katına çıkar."
      ],
      "answer": 2,
      "explanation": "Sıcaklık aynı kaldığından her metrekarenin gücü aynı kalır. Yarıçapın iki katına çıkması dört kat yüzey verir."
    },
    {
      "question": "Güneş tayfında Rayleigh–Jeans yasası 100 µm'de Planck'tan yalnız yüzde 1.3 büyükken 300 nm'de 488 katı büyüktür. En iyi açıklama hangisidir?",
      "options": [
        "Uzun dalga boyunda foton enerjisi hc/λ, kT'nin yanında küçüktür ve modlar klasik davranır; kısa dalga boyunda hc/λ ≫ kT olduğundan modlar neredeyse hiç uyarılamaz",
        "300 nm'de Güneş'in atmosferi ışığı soğurur, Rayleigh–Jeans yasası bunu hesaba katmaz",
        "Rayleigh–Jeans yasası frekans için yazılmıştır; dalga boyuna çevrilince hata büyür",
        "Kısa dalga boylarında ışık dalga gibi, uzun dalga boylarında parçacık gibi davranır"
      ],
      "answer": 0,
      "explanation": "Oran (e<sup>x</sup> − 1)/x'tir, x = hc/λkT: 100 µm'de x = 0.025 ve oran 1.013, 300 nm'de x = 8.3 ve oran 488.5. Eş bölüşüm her moda kT verir; ama mod enerjiyi hν'lik basamaklarla alıyorsa ve hν kT'nin sekiz katıysa ilk basamağa çıkma olasılığı e⁻⁸ mertebesindedir. Parçacık yanı kısa dalga boyunda belirginleşir."
    },
    {
      "question": "Venüs Güneş'e Dünya'dan yakındır (0.723 au) ve metrekaresine neredeyse iki kat ışık düşer; yine de denge sıcaklığı (226.6 K) Dünya'nınkinden (255.1 K) düşüktür. Neden?",
      "options": [
        "Venüs çok yavaş döndüğü için",
        "Bond albedosu 0.77'dir: ışığın dörtte üçünden fazlasını geri yansıtır, soğurduğu güç Dünya'nınkinden azdır",
        "Kalın atmosferi kızılötesini tuttuğu için",
        "Venüs Dünya'dan küçük olduğu için"
      ],
      "answer": 1,
      "explanation": "T<sub>eq</sub> ∝ (1 − A)<sup>1/4</sup>/√D. Venüs metrekare başına (1 − 0.77) × 2602/4 = 149.6 W, Dünya 0.706 × 1361/4 = 240.2 W soğurur. Oran (0.23/0.706)<sup>1/4</sup> × √(1/0.7233) = 0.8883 ve 255.1 K × 0.8883 = 226.6 K. Gezegenin yarıçapı formülde sadeleşir. Kalın atmosfer yüzeyi 737 K'e ısıtır, ama bu T<sub>eq</sub>'yi değil, yüzey ile T<sub>eq</sub> arasındaki farkı belirler."
    }
  ],
  "next": [
    {
      "href": "fotoelektrik.html",
      "title": "Fotoelektrik Olay",
      "why": "Planck'ın kara cisim eğrisine uydurarak bulduğu h'yi bu kez cıva lambasının çizgileri ve durdurma gerilimiyle ölç; Einstein 1905'te enerji paketlerini ışığın kendisine taşıdı."
    },
    {
      "href": "yildiz-yasam-dongusu.html",
      "title": "Yıldız Yaşam Döngüsü (H-R Diyagramı)",
      "why": "H-R diyagramının yatay ekseni buradaki sıcaklıktır: L = 4πR²σT⁴ ile Betelgeuse'ün dev, Sirius B'nin cüce olduğunu diyagramdaki yerinden oku."
    },
    {
      "href": "lazer-ve-uyarilmis-salim.html",
      "title": "Lazer ve Uyarılmış Salım: Einstein Katsayılarından Rezonatöre",
      "why": "Planck yasasının ikinci yüzü: Einstein uyarılmış salımı eklemeden dengeyi kuramadı. Aynı terim nüfus terslenmesiyle lazeri mümkün kılar."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik",
      "why": "Boltzmann T⁴'ü, çalışma maddesi gaz yerine ışık olan bir ısı makinesiyle türetti. PV diyagramında Carnot, Otto ve Stirling çevrimlerini kur, verimlerini Carnot sınırıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 3, 6.1 Blackbody Radiation",
      "url": "https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation",
      "note": "Kara cisim, Wien ve Stefan–Boltzmann yasaları, Planck'ın kuantum varsayımı ve çözümlü örnekler (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Planck's law",
      "url": "https://en.wikipedia.org/wiki/Planck%27s_law",
      "note": "Türetmeler ve ayrıntılı tarihçe: Kirchhoff'un çağrısı, Rubens ile Kurlbaum'un ölçümleri, Rayleigh'nin Haziran 1900 formülü ve Planck'ın 'çaresizlik eylemi' (İngilizce)."
    },
    {
      "title": "Wikipedia · Stefan–Boltzmann law",
      "url": "https://en.wikipedia.org/wiki/Stefan%E2%80%93Boltzmann_law",
      "note": "Tyndall'ın platin tel ölçümleri ve Wüllner'in notu, Stefan'ın 1879 makalesi ve Güneş sıcaklığı hesabı, Boltzmann'ın 1884 türetmesi (İngilizce)."
    },
    {
      "title": "NASA NSSDCA · Earth Fact Sheet",
      "url": "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      "note": "Dünya'nın Bond albedosu 0.294, güneş ışınımı 1361 W/m² ve ortalama sıcaklık 288 K; aynı sayfadaki 254.0 K'lik kara cisim sıcaklığı eski albedo 0.306 ile hesaplanmıştır (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "6.800 K": {
      "at": 500,
      "question": "Tepe 568 nm’ye geldi. Başlangıçtaki sıcaklıkla karşılaştırınca altıncı kutunun neden yalnızca ince bir bölümü doldu?",
      "description": "5.100 K’de tepe yaklaşık 568 nm’de. Toplam güç başlangıcın 5,06 katı."
    },
    "5.100 K": {
      "at": 500,
      "question": "Başlangıç sıcaklığına göre dörtte birlik artış kutularda nasıl görünüyor? Tepe hangi yönde yer değiştirmiş?",
      "description": "4.250 K’de tepe yaklaşık 682 nm’de. İki tam kutu ve üçüncünün yaklaşık %44’ü dolu."
    }
  },
  "reading": {
    "question": "Daha sıcak bir cisim daha az enerji yayabilir mi?",
    "intro": "Bir fırının içindeki ince tel, geniş metal duvardan daha sıcak ve parlak görünüyor. İkisini de ideal yayıcı kabul et. Bir saniye içinde hangisinin çevreye daha çok enerji verdiğini bulmak için başka neyi ölçmelisin?",
    "lens": "İki eğrinin tepe yüksekliği çizimde eşitlendi. Solda tepenin yatay konumunu, sağda birim alandan yayılan gücü gösteren kutuları izle.",
    "practice": "Sıcaklıkla alanı dengele",
    "takeaway": "Önce kelvin cinsinden sıcaklıkların oranını al. Tersini kullanarak tepe dalga boylarını, dördüncü kuvvetini kullanarak birim alan güçlerini karşılaştır. Toplam güçte alanı da hesaba kat."
  }
};
