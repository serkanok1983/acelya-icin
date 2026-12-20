window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["tek-sayi-toplam5"] = {
  "slug": "tek-sayi-toplam5",
  "predict": "Küçülme oranını yarımdan dörtte bire indirdiğinde üçüncü satırın toplam katkısı kaçta birine iner?",
  "transfer": {
    "prompt": "Karelerin alanını yarıya indirmek yerine kenarını yarıya indirirsen ikinci sıranın alanı ne olur?",
    "answer": "Bir kenar yarıya indiğinde alan dörtte bire iner. İkinci sıradaki üç hücrenin toplamı 3/4 birimkare olur. Bu kez r = 1/4 kullanmalısın."
  },
  "title": "Tek Sayılar: Sonsuza Kalan Pay",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Tek sayılar büyürken hücre alanını küçült. İlk satırların sonsuz toplamın yüzde kaçını kapladığını ve ne kadarının geriye kaldığını incele.",
  "hook": "Her sıraya iki hücre eklerken toplam alan nasıl sınırlı kalır? Bir mozaikte ilk sırada bir, ikincide üç, üçüncüde beş parça var. Her yeni sırada parçaların alanını yarıya indiriyorsun. Sıra uzarken kapladığı alanın da artması gerekir mi?",
  "bigIdea": "Bir sıranın katkısını bulmak için <strong>parça sayısıyla tek parçanın alanını çarp</strong>. Parçaların alanı yeterince hızlı küçülüyorsa sonsuz sayıda sıra sonlu bir alan verir.",
  "story": [
    "İlk sekiz tek sayı 64 eder; kare katmanlarında bunun nedenini görebilirsin. Şimdi ikinci sayıyı yarıya, üçüncüyü dörtte bire, dördüncüyü sekizde bire indir. Artık birim hücreleri saymıyorsun: her tek sayıya farklı bir ağırlık veriyorsun. Sekiz terim 64 yerine 5,8515625 eder. Yeni toplamın davranışını eski kare formülüyle açıklayamazsın.",
    "Leonhard Euler, 1735 tarihli ve 1740’ta yayımlanan <em>De summis serierum reciprocarum</em> çalışmasının başında daha önce yaklaşık değerlerle yetinmek zorunda kaldığını anlatır. Sonra 1 + 1/4 + 1/9 + … toplamını tam olarak π²/6 ile ilişkilendirir. Buradaki geometrik ağırlıklı tek sayı serisi başka bir örnektir; onun r = 1/2 toplamı 6’dır. İkisinde de yaklaşık sayı ile toplamın matematiksel ifadesini ayırmak gerekir: bir hesap doğru bir tahmin verebilir, ama eşitliğin gerekçesi ayrıca kurulmalıdır.",
    "Bir hesap makinesi sonsuz sayıda toplama yapmaz. Yaptığı sonlu hesabın geride ne bıraktığını başka bir yoldan bilmen gerekir. Geometrik seri bu konuda elverişlidir: bütün kuyruk için bir formül kurulabilir. Böylece 'grafik düzleşti' izleniminin yerine, kalan toplamın bütüne oranını koyarsın. Aynı toleransın yavaş küçülen ağırlıklarda daha fazla terim istemesi de ölçülebilir olur.",
    "Ağırlıklar olasılığa da dönüştürülebilir. Her bağımsız denemede aynı başarı olasılığı varsa, ilk başarının sıra numarası geometrik dağılımı izler. Bu kez bir tek sayı değerini ne kadar sık göreceğini sorarsın. Sonuçların bir bölümünü tutmak, onların tam ortalamaya katkısını hesaplamak ve yalnız tutulanlar arasındaki ortalamayı bulmak üç ayrı işlemdir. Laboratuvar bu ayrımı sayılarla görünür kılar."
  ],
  "core": [
    {
      "heading": "Hücreden satıra geç",
      "body": "İlk karenin alanı bir olsun. Her adımda alanı r ile çarptığında sırayla 1, r, r² büyüklüğünde parçalar elde edersin. Üçüncü sırada beş parça olduğuna göre o sıranın alanı 5r² olur.",
      "more": "Terim ile toplamı ayır",
      "further": [
        "<strong>Terim ile toplamı ayır</strong> <strong>Terim</strong>, aₖ = (2k − 1)rᵏ⁻¹ değeridir; <strong>kısmi toplam</strong> A<sub>N</sub> ilk N terimin toplamıdır. r = 1'de ağırlıklar kalkar ve A<sub>N</sub> = N² olur. 0 &lt; r &lt; 1'de r'nin kuvvetleri küçülür, fakat 2k − 1 büyür: tek tek terimler baştan itibaren azalmak zorunda değildir. Pozitif terimler toplandığı için kısmi toplamlar yine artar.",
        "A<sub>N</sub>(r) = Σ<sub>k=1…N</sub> (2k − 1)r<sup>k−1</sup>; A₀ = 0",
        "N bir terim sayısı, r boyutsuz ağırlık oranıdır. İlk terim sabit 1'dir: r = 0 için N ≥ 1 toplamı 1, N = 0 toplamı 0'dır. Bu polinom konvansiyonu genel bir 0⁰ tartışmasına ihtiyaç duymaz.",
        "<strong>Sonsuz toplamı bir türevle üret</strong> <strong>Geometrik seri</strong>, |r| &lt; 1 içinde 1 + r + r² + … = 1/(1 − r) verir. Bu aralıkta terim terim türev alabiliriz: 1 + 2r + 3r² + … = 1/(1 − r)². İkinci eşitliği ikiyle çarpıp ilkini çıkarınca katsayılar 1, 3, 5,… olur. Elde edilen G, sonlu A<sub>N</sub> polinomlarından farklı olarak yakınsama koşuluna bağlıdır.",
        "G(r) = 2/(1 − r)² − 1/(1 − r) = (1 + r)/(1 − r)²",
        "Sayfa r ≥ 0 kullanır; sonsuz toplam 0 ≤ r &lt; 1'de geçerlidir. r = 1'de ve r > 1'de terimler sıfıra yaklaşmaz. Rasyonel ifadeye r > 1 yazmak, ıraksak seriye bir toplam vermez."
      ]
    },
    {
      "heading": "İki toplamı kaydır",
      "body": "G = 1 + 3r + 5r² + … toplamını r ile çarpıp bir basamak sağa kaydır. G’den rG’yi çıkarınca 1 + 2r + 2r² + … kalır. 0 ≤ r &lt; 1 için geometrik toplamı kullanarak G = (1 + r)/(1 − r)² bulursun.",
      "more": "Kuyruğu çıkarmadan hesapla",
      "further": [
        "<strong>Kuyruğu çıkarmadan hesapla</strong> <strong>Kalan</strong> R<sub>N</sub>, N'den sonraki bütün terimlerin toplamıdır. Kuyrukta k = N + j yazıldığında her terim rᴺ çarpanı taşır; kalan tek sayı katsayısı 2N + (2j − 1) olur. Geometrik seri ile G'yi kullanarak pozitif bir ifade elde ederiz. Bu, birbirine çok yakın iki sayıyı G − A<sub>N</sub> biçiminde çıkarırken anlamlı basamak kaybetmekten kaçınır.",
        "R<sub>N</sub> = r<sup>N</sup>[G(r) + 2N/(1 − r)]; R<sub>N</sub>/G = r<sup>N</sup>[1 + 2N(1 − r)/(1 + r)]",
        "0 ≤ r &lt; 1 içindir; N = 0'da R₀ = G. Bu seri kesiminin kalanıdır. Çift duyarlıklı aritmetiğin bütün yuvarlama hatalarını kapsayan sertifikalı bir hata sınırı değildir.",
        "<strong>İlk yeterli N, komşusuyla sınanır</strong> <strong>Bağıl kalan</strong> R<sub>N</sub>/G, hesap dışında bıraktığın paydır. Hedef ε = 10<sup>−q</sup> seçildiğinde R<sub>N</sub>/G ≤ ε olan en küçük N aranır. 0 &lt; r &lt; 1 için R<sub>N+1</sub> = R<sub>N</sub> − aₙ₊₁ &lt; R<sub>N</sub>: bir önceki N yetmiyor ve yeni N yetiyorsa ilk uygun değer bulunmuştur. Arama sınırında hedefe ulaşılamaması, bu yakınsak serinin ıraksadığını göstermez.",
        "R<sub>N−1</sub>/G > ε ve R<sub>N</sub>/G ≤ ε ⇒ ilk uygun terim sayısı N",
        "ε = 0,01, yüzde 1 demektir. ε = 10⁻⁶ ise yüzde 0,0001'dir. r = 0'da N = 1 sonrası kalan tam sıfırdır; pozitif r için matematiksel kuyruk sonlu N'de hâlâ pozitiftir."
      ]
    },
    {
      "heading": "Kalanı ölç",
      "body": "Dört satırda durursan beşinci ve daha sonraki bütün satırlar hesap dışında kalır. Bu kuyruğun alanını bulmak için ilk dört satırın alanını G’den çıkar. İki farklı r değerini karşılaştıracaksan kalanı G’ye böl.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Ağırlıklar olasılık olunca</strong> K ilk başarının sıra numarası olsun. Bağımsız denemelerde başarı olasılığı 1 − r ise P(K = k) = (1 − r)rᵏ⁻¹; bu olasılıkların toplamı 1'dir. Y = 2K − 1 tek sayı değerini tanımlayalım. Tam ortalama E[Y] = (1 − r)G olur. İlk N olaya ait katkı C<sub>N</sub> ise yalnız o olayların ağırlıklı değerlerini toplar. Onların kendi aralarındaki <strong>koşullu ortalama</strong> için bu katkıyı tutulan olasılığa bölmek gerekir.",
        "E[Y] = (1 + r)/(1 − r); C<sub>N</sub> = (1 − r)A<sub>N</sub>; E[Y | K ≤ N] = C<sub>N</sub>/(1 − rᴺ)",
        "N ≥ 1 için koşullu olayın olasılığı pozitiftir; N = 0'da koşullu ortalama tanımsızdır. K ve Y boyutsuzdur. Sayfa rastgele örnek üretmez; bu dağılımın kuramsal değerlerini hesaplar.",
        "<strong>Beş olaydan tam ortalamaya</strong>",
        "Bağımsız denemelerde başarı olasılığı 1/2 olsun; K ilk başarının sıra numarası, Y = 2K − 1 olsun. Y'nin tam ortalamasını, ilk beş olayın katkısını ve koşullu ortalamasını bul. Tam ortalamaya katkının bağıl eksiğini %1'in altına indirmek için gereken ilk N'yi belirle. Bütün nicelikler boyutsuzdur.",
        "Devam olasılığı r = 1/2. P(K = k) = 2⁻ᵏ ve E[Y] = (1 + r)/(1 − r) = 3. İlk beş olayın olasılığı 1 − (1/2)⁵ = 31/32 = 0,96875.",
        "Katkıyı değer × olasılık olarak topla: C₅ = 1/2 + 3/4 + 5/8 + 7/16 + 9/32 = 83/32 = 2,59375. Bu, tam ortalamanın bir parçasıdır; henüz koşullu ortalama değildir.",
        "Tutulanlar arasında yeniden normalize et: E[Y | K ≤ 5] = (83/32)/(31/32) = 83/31 ≈ 2,677419. Olasılık sekmesinin N = 5, r = 0,50 varsayılanıyla bu iki sayıyı karşılaştır.",
        "Dışarıdaki katkı 3 − 83/32 = 13/32 = 0,40625. Tam ortalamaya oranı (13/32)/3 = 13/96 ≈ 0,1354167, yani %13,54167. Bu oran dışarıdaki olasılık 1/32 = %3,125 ile aynı değildir.",
        "C<sub>N</sub>/E[Y] = A<sub>N</sub>/G olduğundan katkının bağıl eksiği R<sub>N</sub>/G'dir. Kaç terim yeter? sekmesini sıfırla; r = 0,50, q = 2 ve sınır 2000 seç. N = 9'da oran 0,013671875 > 0,01; N = 10'da 0,007486979 &lt; 0,01. İlk uygun N = 10'dur. Olasılık sekmesinde N = 10 yapınca katkı 2,977539, tam ortalama yine 3 olur.",
        "İlk beş sonucun tam ortalamaya katkısı 2,59375’tir. Yalnız bu beş sonuçtan birinin gerçekleştiğini biliyorsan kalan olasılıkları yeniden ölçeklersin ve koşullu ortalama yaklaşık 2,67742 olur. Bütün olası sonuçlarla ortalama 3’tür. Kesilen kuyruğun tam ortalamadaki payını %1’in altına ilk on sonucu alarak indirebilirsin."
      ]
    }
  ],
  "lab": {
    "intro": "Önce ağırlığın etkisini sınayıp sonra istediğin doğruluğa kaç terimde ulaştığını bul.",
    "experiments": [
      {
        "title": "Ağırlık kalkınca",
        "predict": "Küçülme olmazsa sekiz satırdaki toplam alan hangi kare sayıya eşit olur?",
        "do": "01 · Sonlu ve sonsuz bölümünü sıfırla. A<sub>N</sub>, G, kalan ve Horner kartlarını oku. Ağırlıksız: r = 1 düğmesine bas. Sonra kaydırıcıyla r = 1,10 seç. Son olarak sıfırla ve Boş toplam: N = 0 düğmesine bas.",
        "observe": "İlk ayarda kartlar A₈ ≈ 5,851563, G = 6, R₈ ≈ 0,148438 gösterir; bağıl kalan yaklaşık %2,473958. İleri toplama ve Horner aynı değeri verir. r = 1'de A₈ = 64; r = 1,10'da A₈ ≈ 102,82056. Bu iki ayarda G sonlu değildir. Sıfırlayıp N = 0 yaptığında A₀ = 0, kalan 6 ve bağıl kalan %100 olur.",
        "explain": "Sonlu bir polinom r ≥ 1'de de hesaplanabilir. Sonsuz toplamın var olması ayrı bir sorudur. N = 0 boş toplamdır; r = 0 ile karıştırma. İki sayısal yöntemin aynı sonucu yazması bütün gerçek sayılar için tamlık veya sıfır hata kanıtı değildir.",
        "id": "deney-agirligi-kaldirinca-ne-degisir"
      },
      {
        "title": "İlk yeterli terim",
        "predict": "Yüzde birlik kalan hedefini 29 terimde yakalayabilir misin?",
        "do": "02 · Kaç terim yeter? bölümünü sıfırla: r = 0,80, q = 2, En çok aranacak N = 2000. Eşik çevresindeki tabloyu oku. Ardından arama menüsünü 20'ye, sonra 100'e getir.",
        "observe": "İlk uygun N = 30. N = 29 için oran yaklaşık 0,01152, N = 30 için 0,009491: biri %1'den büyük, diğeri küçük. Sınır 20 iken 'Sınır içinde yok' görünür; 100 seçildiğinde aynı ilk değer 30 bulunur.",
        "explain": "Kalan pozitif ve azalandır; komşu iki eşitsizlik en küçüklüğü doğrular. Grafik log₁₀(R<sub>N</sub>/G) gösterir: düşey −2 düzeyi %1'e karşılık gelir. Arama sınırı bir hesap tercihi, yakınsama ise serinin özelliğidir.",
        "id": "deney-otuzuncu-terim-neden-gerekli"
      },
      {
        "title": "Yavaş küçülme",
        "predict": "Oran 0,95 olduğunda milyonda bir hedefi için yüz terim yeter mi?",
        "do": "Kaç terim yeter? bölümünü sıfırla. Yavaş yakınsama: r = 0,95 düğmesine bas; hedef q kaydırıcısını 6, arama sınırını 100 yap. Sonra yalnız arama sınırını 2000'e çıkar.",
        "observe": "N = 100'de bağıl kalan yaklaşık 0,036282, yani %3,62822; hedef 10⁻⁶'ya ulaşılmaz. Sınır 2000 olunca ilk uygun N = 326 bulunur. N = 325'te oran yaklaşık 1,01701 × 10⁻⁶, N = 326'da 9,68967 × 10⁻⁷'dir.",
        "explain": "Hedef q = 6, yüzde 10⁻⁶ değil, oran olarak 10⁻⁶'dır. Geriye bırakılan toplam hâlâ pozitiftir; küçüklüğü bir toleransla kabul edilir. Bu tolerans, seri kesimini denetler; tüm makine yuvarlamalarını aynı değerin altında tuttuğumuzu söylemez.",
        "id": "deney-ayni-hedef-icin-yuz-terim-yetmeyebilir"
      },
      {
        "title": "Olayın payı",
        "predict": "Hiçbir sonucu tutmazsan tutulan sonuçların ortalamasına sıfır diyebilir misin?",
        "do": "03 · Olasılığa dönüştür bölümünü sıfırla: N = 5, r = 0,50. Tutulan olasılık, sonlu katkı, koşullu ortalama ve tam ortalamayı karşılaştır. Hiç olay tutma düğmesine bas. Ardından sıfırla ve Devam olasılığı r değerini 0 yap.",
        "observe": "Varsayılanda tutulan olasılık 0,96875; katkı 2,59375; koşullu ortalama yaklaşık 2,677419; tam ortalama 3'tür. Dışarıdaki olasılık 0,03125, ortalamaya katkısı 0,40625 olur. N = 0'da katkı 0, koşullu ortalama tanımsızdır. r = 0 ve N = 5 için K = 1 kesinleşir; üç ortalama/katkı değeri de 1 olur.",
        "explain": "Koşullu ortalama katkının tutulan olasılığa bölünmesidir. Olasılığı sıfır olan boş olay için bu bölme yapılamaz. r = 0'da ise ilk deneme kesin başarıdır; boş olayla karıştırılmamalıdır.",
        "id": "deney-katki-mi-tutulanlarin-ortalamasi-mi"
      }
    ]
  },
  "wow": [
    {
      "title": "Ağırlık azalır, terim önce büyür",
      "body": "r = 0,80 için ilk terimler 1; 2,4; 3,2; 3,584; 3,6864; 3,60448'dir. En büyük terim beşincidir. Çünkü aₖ₊₁/aₖ = r(2k + 1)/(2k − 1): ağırlıktaki azalmayı başlangıçta tek sayı katsayısının büyümesi geçer. Sonlu ve sonsuz sekmesinde N = 8, r = 0,80 seçip alt grafiği ve tabloyu karşılaştır."
    },
    {
      "title": "Bire uzaklığı yarıya indirmek",
      "body": "G(0,90) = 190, G(0,95) = 780. r'nin 1'e uzaklığı yarıya indiğinde toplam yaklaşık dört katına çıkar; tam oran 78/19 ≈ 4,10526'dır. r = 1 − δ yazınca G = (2 − δ)/δ² görülür. Bu büyüme, sonlu N'de toplamın otomatik olarak G'ye yakın olduğu anlamına gelmez."
    },
    {
      "title": "Küçük bir kuyruk, büyük değerler taşıyabilir",
      "body": "r = 0,50 ve N = 5 için dışarıdaki olayların olasılığı yalnız 1/32'dir. Fakat bu olaylar arasındaki Y = 2K − 1 ortalaması 13 olur: kuyruk katkısı (13/32), kuyruk olasılığına (1/32) bölünür. Bu ek hesap, neden %3,125 olasılık taşıyan kuyruğun tam ortalamanın yaklaşık %13,5417'sini taşıdığını açıklar. Sayfa kuyruk olasılığını ve katkısını ayrı kartlarda verir."
    }
  ],
  "worked": {
    "title": "Üç satır ne kadar yer kaplar?",
    "prompt": "Hücre alanı her satırda yarıya iniyor. İlk üç satır, bütün mozaiğin yarısından fazlasını kaplar mı?",
    "result": "Mozaiğin %62,5’i tamamlanmıştır. Geriye 2,25 birimkare, yani toplamın %37,5’i kalır.",
    "steps": [
      "İlk üç satırın alanı 1 + 3/2 + 5/4 = 3,75 eder.",
      "Sonsuz toplam (1 + 0,5)/(1 − 0,5)² = 6. İlk üç satırın payı 3,75/6 = 0,625."
    ]
  },
  "misconceptions": [
    {
      "myth": "r &lt; 1 ise her terim bir öncekinden küçüktür.",
      "truth": "Küçülen rᵏ⁻¹ ağırlığı ile büyüyen 2k − 1 katsayısı birlikte değerlendirilir. r = 0,80'de ilk beş terim artar; altıncıdan itibaren azalır. Yakınsama, baştan sona azalan terim gerektirmez."
    },
    {
      "myth": "G formülü sonlu bir sayı veriyorsa seri de o sayıya yakınsar.",
      "truth": "Formülün türetildiği yakınsama aralığı gerekir. r > 1 için (1 + r)/(1 − r)² sayısal olarak yazılabilir, fakat serinin terimleri sıfıra gitmediği için toplamı değildir. r = 1'de yalnız sonlu A<sub>N</sub> = N² formülü geçerlidir."
    },
    {
      "myth": "N = 0'da koşullu ortalama 0'dır.",
      "truth": "Tutulan katkı 0'dır ama tutulan olayın olasılığı da 0'dır. Katkıyı olasılığa bölerek koşullu ortalama hesaplanamaz. Sayfa bu kartta tanımsız yazar."
    },
    {
      "myth": "Kalan hedefi, bilgisayar sonucunun bütün hatalarını sınırlar.",
      "truth": "R<sub>N</sub>/G seri kesiminin bağıl payıdır. Yuvarlama, aşırı küçük sayıların sıfıra yuvarlanması ve sonlu toplamın hesap yöntemi ayrı konulardır. İleri toplama ile Horner farkı da tek başına kesin hata üst sınırı değildir."
    }
  ],
  "glossary": [
    {
      "term": "Kısmi toplam",
      "definition": "Bir serinin ilk N terimini toplayan sonlu değer A<sub>N</sub>."
    },
    {
      "term": "Yakınsama",
      "definition": "N büyürken kısmi toplamların belirli bir sonlu sayıya yaklaşması."
    },
    {
      "term": "Üreteç fonksiyon",
      "definition": "Bir sayı dizisini kuvvet serisinin katsayıları olarak bir arada taşıyan fonksiyon; burada 1, 3, 5,… katsayıları G'dedir."
    },
    {
      "term": "Kalan",
      "definition": "Yakınsak seride hesaplanan ilk N terimin dışındaki kuyruğun toplamı R<sub>N</sub>."
    },
    {
      "term": "Bağıl kalan",
      "definition": "Kesilen kuyruğun toplamın tamamına oranı R<sub>N</sub>/G."
    },
    {
      "term": "Geometrik dağılım",
      "definition": "Sabit başarı olasılıklı bağımsız denemelerde ilk başarının sıra numarasının dağılımı; burada K = 1, 2,… ."
    },
    {
      "term": "Koşullu ortalama",
      "definition": "Belirli bir olayın gerçekleştiği bilindiğinde, o olayın olasılığıyla yeniden normalize edilen ortalama."
    },
    {
      "term": "Horner hesabı",
      "definition": "Bir polinomu iç içe çarpma ve toplama biçiminde değerlendirme; aynı sonlu toplam için ayrı bir hesap yolu."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Kalkülüs II</strong> ve <strong>Ayrık Matematik</strong> derslerinde katsayılarla işlem yapmayı fonksiyonlarla işlem yapmaya dönüştürürsün. H(r) = 1/(1 − r) = Σⱼ≥₀rʲ için 2rH′(r) + H(r) = Σⱼ≥₀(2j + 1)rʲ = G(r). Burada türev, kuvvetin indisini katsayıya taşır. Analitik eşitlik |r| &lt; 1'de geçerlidir; sınır noktalarında ayrıca yakınsama araştırılır. Sonlu polinom A<sub>N</sub> için aynı işlemler yakınsama sorunu olmadan yapılabilir.",
      "<strong>Olasılık</strong> dersinde P(s) = E[sᴷ] = (1 − r)s/(1 − rs) olasılık üreteç fonksiyonudur; seri eşitliği |rs| &lt; 1 içinde geçerlidir. Sabit 0 ≤ r &lt; 1 için P′(1) = E[K] = 1/(1 − r); ikinci türev E[K(K − 1)] verir. E[K²] = P″(1) + P′(1) olduğundan Var(K) = P″(1) + P′(1) − P′(1)². Bu işlemle Var(K) = r/(1 − r)² ve Y = 2K − 1 için Var(Y) = 4r/(1 − r)² çıkar. r = 1/2'de Var(Y) = 8'dir. Varyans sayfanın bir kartı değildir; aynı üreteç fikrini ortalamadan yayılıma taşıyan ek hesaptır. Değerler boyutsuz olduğundan bu varyans da boyutsuzdur."
    ],
    "topics": [
      "Kuvvet serileri",
      "Terim terim türev",
      "Üreteç fonksiyonlar",
      "Seri kesimi ve yuvarlama",
      "Geometrik dağılım",
      "Koşullu beklenen değer",
      "Varyans"
    ]
  },
  "quiz": [
    {
      "question": "Tek bir parçanın alanı her adımda dörtte bire iniyor. İlk parça bir birimkare ise üçüncü satırın alanı nedir?",
      "answer": 0,
      "options": [
        "5/16",
        "5/4",
        "3/16",
        "1/16"
      ],
      "explanation": "Üçüncü sıradaki beş parçanın her biri iki kez küçülmüş ve 1/16 birimkare olmuştur."
    },
    {
      "question": "r = 0,95 için arama N = 100'de durdu ve ε hedefine ulaşamadı. Bundan ne çıkar?",
      "options": [
        "Seri ıraksaktır",
        "ε hedefi hiçbir N için sağlanamaz",
        "Seçilen arama sınırı yetmedi; daha büyük N denenebilir",
        "Olasılıklar artık normalize edilemez"
      ],
      "answer": 2,
      "explanation": "r &lt; 1 olduğu için seri yakınsar ve kalan sıfıra yaklaşır. Arama sınırı matematiksel sonsuzluğu tüketmez. Örneğin ε = 10⁻⁶ için ilk uygun değer 326'dır."
    },
    {
      "question": "r = 1/2, N = 5 için tutulan olasılık 31/32 ve katkı 83/32. Koşullu ortalama nedir?",
      "options": [
        "83/32",
        "83/31",
        "31/83",
        "3 (tam ortalama)"
      ],
      "answer": 1,
      "explanation": "Koşullu ortalama, katkının tutulan olasılığa bölümüdür: (83/32)/(31/32) = 83/31. 3, bütün olayların ortalamasıdır; 83/32 ise yalnız ilk beş olayın katkısıdır."
    }
  ],
  "next": [
    {
      "href": "tek-sayi-toplam3.html",
      "title": "Tek Sayılardan Kareye",
      "why": "r = 1'deki N² toplamını gerçek hücrelerle kur ve kare halkasının birebir eşlemesini incele."
    },
    {
      "href": "tek-sayi-toplam4.html",
      "title": "Farklar ve Toplamlar",
      "why": "Tek sayı toplamını ardışık farklar ve ayrık birikim açısından yeniden kur."
    },
    {
      "href": "fibo+pascal.html",
      "title": "Fibonacci ve Pascal",
      "why": "Başka bir ağırlıklı sayımda üreteç fonksiyonu, normalizasyon ve ortalama ilişkisini karşılaştır."
    },
    {
      "href": "taylor-serisi.html",
      "title": "Taylor Serisi",
      "why": "Bir fonksiyonun sonlu polinom yaklaşımında terim sayısı ile yaklaşımın başarısını birlikte incele."
    }
  ],
  "sources": [
    {
      "title": "Leonhard Euler · On the Sums of Series of Reciprocals (E41)",
      "url": "https://arxiv.org/abs/math/0506415",
      "note": "1735 tarihli, 1740’ta yayımlanan özgün çalışmanın Jordan Bell çevirisi. İlk sayfanın §1–2 bölümleri yaklaşık hesap ile π²/6 ifadesini karşılaştırır; dipnot yayın tarihini verir. arXiv kaydı modern çeviriye aittir."
    },
    {
      "title": "OpenStax Calculus Volume 2 · §5.2 Infinite Series",
      "url": "https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series",
      "note": "Kısmi toplamların limitiyle sonsuz toplam tanımı ve geometrik serinin yakınsama koşulu."
    },
    {
      "title": "OpenStax Calculus Volume 2 · §6.2 Properties of Power Series",
      "url": "https://openstax.org/books/calculus-volume-2/pages/6-2-properties-of-power-series",
      "note": "Yakınsama aralığının içinde terim terim türev ve bilinen serilerden yeni katsayılar üretme."
    },
    {
      "title": "OpenStax Statistics · §4.4 Geometric Distribution",
      "url": "https://openstax.org/books/statistics/pages/4-4-geometric-distribution-optional",
      "note": "İlk başarıya kadar bağımsız denemeler; 1'den başlayan geometrik değişkenin ortalaması ve varyansı. Laboratuvardaki r, kaynaktaki başarısızlık olasılığı q'dur."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Her sıraya iki hücre eklerken toplam alan nasıl sınırlı kalır?",
    "intro": "Bir mozaikte ilk sırada bir, ikincide üç, üçüncüde beş parça var. Her yeni sırada parçaların alanını yarıya indiriyorsun. Sıra uzarken kapladığı alanın da artması gerekir mi?",
    "lens": "Bir satır tamamlanınca sağdaki kısmi toplamı oku. Bir sonraki satırdaki karelerin sayısını ve her karenin alanını ayrı ayrı izle.",
    "practice": "Geriye kalan payı ölç",
    "takeaway": "Hesabı bir satırda kestiğinde son eklediğin terimle dışarıda kalan bütün terimlerin toplamını ayır. Ne kadar yaklaştığını anlamak için kalan alanı bütün alana böl."
  },
  "moments": {
    "r = 1/2": {
      "at": 655,
      "question": "Kısmi toplam neden dördüncü sıradaki kareleri henüz içermiyor?",
      "description": "Üç satır tamamlandı ve 1 + 1,5 + 1,25 = 3,75 birimkare sayıldı. Dördüncü sıra ancak bittiğinde toplama katılacak."
    },
    "r = 1/4": {
      "at": 655,
      "question": "Üçüncü sıradaki beş parçanın birlikte alanı kaçtır?",
      "description": "İki kez dörtte bire inen birim alan 1/16 olur. Beş parça 5/16 ekler. İlk üç satırın alanı 2,0625’tir."
    }
  }
};
