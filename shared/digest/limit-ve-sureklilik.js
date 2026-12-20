window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["limit-ve-sureklilik"] = {
  "predict": "İki yandan ikinci saniyeye yaklaşırken topun yüksekliği hangi sayıya yaklaşır? Seçtiğin sarı nokta oraya denk gelecek mi?",
  "transfer": {
    "prompt": "Bir robotun konumu saniye cinsinden t anında soldan ve sağdan 6 metreye yaklaşıyor. Tam o anda ekranda 9 metre yazıyor. Kuralı o anda değiştirirsen neyi düzeltebilirsin? Ölçümden neyi kesin olarak çıkaramazsın?",
    "answer": "İki yandaki limit 6 metredir. Tam o andaki kayıt 6 metre yapılırsa matematiksel model süreklidir. Ölçüm hatası olup olmadığını belirlemek için ayrıca robotun hareketini ya da ölçüm cihazını denetlemek gerekir."
  },
  "slug": "limit-ve-sureklilik",
  "title": "Limit ve Süreklilik: İstediğin Kadar Yaklaşmak",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Bir grafikte tek bir noktayı taşı. İki yandan yaklaşan değerleri izleyerek deliği kapatmakla sıçramayı gidermek arasındaki farkı keşfet.",
  "hook": "Tek bir kareyi değiştirirsen hareket kesintisiz görünür mü? Bir filmin ikinci saniyesinde top birden aşağıda görünüyor. Hemen önceki ve sonraki görüntülerdeyse çok daha yukarıda. O tek kareyi nereye taşırsan topun yolu birleşir? Bunun için önce o karenin iki yanına bak.",
  "bigIdea": "Topun yüksekliğini her an için veren bir kural hayal et. Tek bir kareyi kapattığında bile iki yandan gelen hareketin <strong>hangi yüksekliğe yaklaştığını</strong> sorabilirsin. İki yan aynı sayıya yaklaşıyorsa o sayı limittir. Tam o andaki yükseklik de limite eşitse hareket orada süreklidir.",
  "story": [
    "Elealı Zenon'un (doğumu yaklaşık MÖ 490 olarak tahmin edilir) kitabı kayıptır; paradokslarını Aristoteles ve yorumcularından öğreniyoruz. En ünlüsünde koşucu, hedefe varmadan önce yolun yarısını, sonra kalanın yarısını, sonra onun yarısını koşmak zorundadır: sonsuz tane parça, ama hiçbirinin “ilk” ya da “son” olmadığı bir dizi. Akhilleus ile kaplumbağa da aynı yapıdadır. Stanford Felsefe Ansiklopedisi'nin aktardığı yaygın görüşe göre bu bilmecelere tam bir matematiksel cevap ancak 19. yüzyılda, Cauchy'ninki gibi sıkı bir sonsuz toplam kuramıyla verilebildi; uzay ve zamanın gerçekten böyle bir süreklilik olup olmadığı ise ayrı bir sorudur.",
    "17. yüzyılın sonunda Newton ve Leibniz türevi ve integrali kurdular, ama temelde belirsiz bir kavram duruyordu: “sonsuz küçük” artım. 1734'te filozof George Berkeley <em>The Analyst</em> adlı kitabında tam bu noktaya saldırdı: bir hesapta önce sıfır olmayan bir artım varsayılıp onunla bölünüyor, sonra aynı artım sıfır sayılıyordu. Berkeley bu kaybolan niceliklere “ölmüş niceliklerin hayaletleri” diye sordu. Hesaplar doğru sonuç veriyordu; neden doğru olduklarını kimse kesin söyleyemiyordu.",
    "Cevap bir asırda geldi. Bernard Bolzano 1817'de yayımladığı makalede ara değer teoremini kanıtladı ve bugün Cauchy dizisi denen kavramı tanımladı; ancak eserlerinin çoğu el yazması kaldı ve ölümünden sonra tanındı. Augustin-Louis Cauchy 1821'de <em>Cours d'analyse</em>'de limiti ve sürekliliği değişken nicelikler üzerinden anlattı. Karl Weierstrass 1861 dolaylarında ε–δ tanımını bugün kullandığımıza yakın biçimiyle verdi. “Sonsuz küçük” yerine artık yalnız sonlu sayılar ve bir oyun vardı: sen ε'u ver, ben δ'yı bulayım. Bu sayfa o oyunu oynatır."
  ],
  "core": [
    {
      "heading": "Önce iki yanı oku",
      "body": "Zamanı x, yüksekliği f(x) ile gösterelim. İkinci saniyenin çevresinde f(x) = x + 1 olsun. 1,9 ve 2,1 saniyelerinde yükseklikler 2,9 ve 3,1 olur. Zaman farklarını ona bölersen bu kez 2,99 ve 3,01 bulursun. İki yan da 3’e yaklaşıyor.",
      "more": "Bu birkaç ölçüm neden yetmez?",
      "further": [
        "Bir tablo yalnız seçtiğin anları gösterir. Aradaki tüm anlar için x + 1 kuralından yararlan. Çıktının 3’e uzaklığı |x + 1 − 3| = |x − 2| olur. Zamanı ne kadar yaklaştırırsan yüksekliği de o kadar yaklaştırırsın.",
        "Gerçek bir kameradan alınan birkaç kareyle her anı bilemezsin. Burada limit hakkında karar vermemizi sağlayan şey, aradaki değerleri de belirleyen matematiksel model."
      ],
      "formula": "lim<sub>x→2</sub> f(x) = 3",
      "formulaNote": "x, 2’ye yaklaşırken f(x) de 3’e yaklaşır. x = 2 anını bu hesapta kullanmadık.",
      "advancedFormula": true
    },
    {
      "heading": "Delik mi, sıçrama mı?",
      "body": "Tam ikinci saniyedeki kayıt kayıpsa grafikte bir delik görürsün. 3 yazarsan yolu birleştirirsin. Peki soldan 3’e, sağdan 4’e yaklaşılıyorsa? Hangi sayıyı yazarsan yaz, en az bir tarafla uyumsuz kalır.",
      "more": "Üç süreklilik koşulunu denetle",
      "further": [
        "Bir iç noktada önce f(a) tanımlı mı diye sor. Sonra soldan ve sağdan limitlerin aynı sonlu sayıya eşit olup olmadığını denetle. Son olarak bu sayıyı f(a) ile karşılaştır.",
        "İki yanın yaklaşımını eşitlemek için merkezdeki noktayı taşımak yetmez. Örneğin 1/x, sıfıra soldan yaklaşırken sınırsız küçülür, sağdan yaklaşırken sınırsız büyür. Bu durumda x = 0 bir düşey asimptottur."
      ],
      "formula": "lim<sub>x→a</sub> f(x) = f(a)",
      "formulaNote": "Eşitliğin iki yanı da var olmalı. Tanım aralığının uçlarında yalnız aralığın içinden yaklaşırız.",
      "advancedFormula": true
    },
    {
      "heading": "Ne kadar yaklaşmak yeter?",
      "body": "Yüksekliğin 3’e uzaklığı 0,1’den az olsun. x + 1 kuralında zamanın 2’ye uzaklığını 0,1’den küçük tutman yeter. Yükseklik iki kat hızlı değişseydi aynı hassasiyet için zaman aralığını yarıya indirmen gerekirdi.",
      "more": "İstenen hassasiyeti ε ve δ ile yaz",
      "further": [
        "Çıktıya tanıdığın hata payını ε (epsilon), girdide kullanacağın uzaklık sınırını δ (delta) ile göster. İddian şu olsun. Hangi pozitif ε verilirse verilsin, uygun bir δ bulabilirim. Noktanın kendisi dışında bu aralıktaki bütün girdiler istenen çıktı koşulunu sağlar.",
        "Örneğin x² ifadesi x = 2 yakınında 4’e yaklaşır. |x² − 4| = |x − 2| · |x + 2|. Önce |x − 2| &lt; 1 isteyerek 1 &lt; x &lt; 3 ve dolayısıyla |x + 2| &lt; 5 elde edersin. Şimdi δ = min(1, ε/5) seç. Girdideki sapma δ’dan küçükse çıktıdaki sapma ε’dan küçüktür.",
        "ε = 0,1 için bu seçim δ = 0,02 verir. En geniş simetrik aralık için √3,9 ve √4,1 sınırlarını 2 ile karşılaştır. Daha yakın sınır sağdadır. Dolayısıyla en büyük geçerli δ, √4,1 − 2 ≈ 0,02485 olur. Tek bir geçerli seçim bulmak ispat için yeterlidir."
      ],
      "formula": "0 &lt; |x − a| &lt; δ ⇒ |f(x) − L| &lt; ε",
      "formulaNote": "L, a noktasındaki limit adayıdır. δ seçiminde ε’yi kullanabilirsin.",
      "advancedFormula": true
    },
    {
      "heading": "Sonsuz sayıda adımda yaklaşmak",
      "body": "1, 1/2, 1/3 diye giden dizide sıfıra olan uzaklığın 0,01’den küçük olmasını istiyorsun. Yüzüncü terim tam sınırda. Ama 101. terimden itibaren bütün terimler sınırın içinde kalır.",
      "more": "Dizi için gerekli başlangıç numarasını bul",
      "further": [
        "Bir dizi L’ye yakınsıyorsa her pozitif ε için öyle bir N bulabilirsin ki n ≥ N olan tüm terimler L’ye ε’dan yakın olur. 1/n için N, 1/ε’dan büyük ilk tam sayı olabilir.",
        "Başka bir örnekte (1 + 1/n)ⁿ dizisi e’ye yaklaşır. Büyük n değerlerinde fark yaklaşık e/(2n) olur. Bu yüzden hata payını on kat küçültünce gereken terim numarası da yaklaşık on katına çıkar."
      ],
      "formula": "n ≥ N ⇒ |aₙ − L| &lt; ε",
      "formulaNote": "Bir terimin hedefe yaklaşması yetmez. Sonraki tüm terimlerin aynı koşulu sağlaması gerekir.",
      "advancedFormula": true
    },
    {
      "heading": "İşaret değişiyorsa sıfır nerede?",
      "body": "Bir yolun başında deniz seviyesinin altındasın, sonunda üstündesin. Yüksekliğin yol boyunca sürekli değişiyorsa bir yerde sıfırdan geçmiş olmalısın. Bir sıçrama varsa bu çıkarıma güvenemezsin.",
      "more": "Ara değer teoremi ile bir kökü bul",
      "further": [
        "[a, b] aralığında sürekli bir fonksiyon iki uçta aldığı değerlerin arasındaki her değeri alır. Uçlarda zıt işaret varsa içeride en az bir kök bulunur. Bu bilgi tek başına kök sayısını vermez.",
        "İkiye bölme yönteminde orta nokta kökse dur. Değilse uçları zıt işaretli yarıyı al. Her adımda hata için verdiğin üst sınır yarıya iner. Gerçek hata bir adımda büyüyebilir. Örneğin kök 0,49 ise [0, 1] aralığının ortası olan 0,5 köke bir sonraki orta nokta 0,25’ten daha yakındır."
      ],
      "formula": "|c<sub>n</sub> − kök| ≤ (b − a)/2<sup>n</sup>",
      "formulaNote": "c₁ ilk orta noktadır. Sınır, tutulan aralıkta kalan bir kök için geçerlidir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Bir kareyi değiştirerek iki yanın limitini değiştiremedin. Şimdi bir iddiayı sınamak için iki yolun var. Ya bütün yakın değerleri kapsayan bir sınır göster ya da o sınırın dışında kalan bir değer bul.",
    "experiments": [
      {
        "id": "deney-u-on-kat-kucult-n-kac-kat-buyur",
        "title": "Hata payını onda birine indir",
        "predict": "(1 + 1/n)ⁿ dizisi e’ye yaklaşıyor. İzin verilen hatayı onda birine indirirsen kaçıncı terimden sonra istediğin yakınlığı koruyabilirsin?",
        "do": "Diziler deneyinde (1 + 1/n)ⁿ kuralını seç. Hata payını sırayla 0,1, 0,01 ve 0,001 yap. En küçük N ile güvenceli N değerlerini karşılaştır.",
        "observe": "En küçük N değerleri 13, 135 ve 1359. Eşitsizliğin verdiği sayılar 14, 136 ve 1360. İlk durumda 12. terim bandın dışındayken 13. terim içeri girer ve sonraki terimler içeride kalır.",
        "explain": "Büyük n değerlerinde fark yaklaşık e/(2n) olur. Hata onda bire inince gereken n yaklaşık on katına çıkar. e/(2n) burada aynı zamanda bir üst sınırdır. Yeterli bir N, mümkün olan en küçük N’den büyük olabilir."
      },
      {
        "id": "deney-sin-x-x-icin-ve-hic-si-olmayan-bir-fonksiyon",
        "title": "Daralan aralık sıçramayı kurtarır mı?",
        "predict": "Sıfırın solunda −1, sağında 1 değerini alan fonksiyon için aralığı daraltırsan bütün çıktıları 0’a bir birimden daha yakın tutabilir misin?",
        "do": "Fonksiyon limiti deneyinde önce sin(x)/x ve a = 0 seç. Hata payını 0,1 yap. Sonra sıçramayı seçip kendi δ değerini en aza indir. Hangi girdi iddiayı bozuyor?",
        "observe": "Sinüs örneğinde yaklaşık 0,7746 yarı genişlikli bir aralık yeterli. Sıçramada yarı genişlik 0,001 bile olsa x = 0,0005 için çıktı 1 ve 0’a uzaklığı yine 1.",
        "explain": "Her pozitif δ için x = δ/2 sağ yarıda kalır. Öteki tarafta −δ/2 seçersen çıktı −1 olur. Çıktılar arasındaki fark hep 2. Aralığın her iki yanını da tek bir sayıya istediğin kadar yaklaştıramazsın."
      },
      {
        "id": "deney-tablo-ne-zaman-yalan-soylemeye-baslar",
        "title": "Hesap makinesi neden sıfır gösteriyor?",
        "predict": "x sıfıra yaklaşırken (1 − cos x)/x² ifadesi 1/2’ye yaklaşır. Giderek küçülen girdilerle tabloda da hep daha iyi sonuç görür müsün?",
        "do": "0/0 ve sıkıştırma deneyinde (1 − cos x)/x² ifadesini seç. Tabloda x = 10⁻³ ve 10⁻⁸ satırlarındaki iki hesabı karşılaştır. Açı radyan cinsinden.",
        "observe": "İlk satırda her iki hesap da yaklaşık 0,5 verir. Çok küçük x için doğrudan hesap sıfır gösterebilir. Yeniden yazılan ifadede sonuç 0,5’e yaklaşır.",
        "explain": "1 − cos x çok küçük olduğunda bilgisayar cos x değerini 1’e yuvarlayabilir. 1 − cos x = 2 sin²(x/2) özdeşliği bu çıkarmayı önler. İfade ½ · [sin(x/2)/(x/2)]² olur. Köşeli parantezin limiti 1’dir."
      },
      {
        "id": "deney-ikiye-bolme-sureklilik-olunca-kok-olmayinca-kutup",
        "title": "Daralan aralıkta gerçekten kök var mı?",
        "predict": "[1, 2] aralığında x³ − x − 2 için on birinci adımda hata sınırı ne olur? Uçlarda işaret değiştiren 1/x için de aynı güvenceyi verebilir misin?",
        "do": "Süreklilik ve ara değer deneyinde x³ − x − 2 için bir adım, ardından on adım ilerle. Baştan başlatıp [−1, 2] aralığında 1/x seç. Durana kadar çalıştır.",
        "observe": "İlk modelde on birinci adımın hata sınırı 1/2048 ≈ 0,000488. İkincide aralık sıfır çevresinde daralıyor ama fonksiyonun mutlak değeri giderek büyüyor.",
        "explain": "İlk fonksiyon sürekli ve aralığın uçlarında zıt işaretli. İkinci fonksiyon sıfırda tanımsız. 1/x için bir köke değil, tanımsızlık noktasına yaklaştın. Herhangi bir x için 1/x = 0 olamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "“Ölmüş niceliklerin hayaletleri”",
      "body": "George Berkeley 1734'te <em>The Analyst</em>'te Newton'un akışlar hesabını eleştirdi: bir artım önce sıfır değilmiş gibi bölen yapılıyor, sonra sıfırmış gibi atılıyordu. Kaybolan bu artımlar için “ölmüş niceliklerin hayaletleri” demeyelim mi diye sordu. Eleştiriye kesin cevap ancak 19. yüzyılda, ε–δ tanımıyla verilebildi."
    },
    {
      "title": "Cauchy'den önce Cauchy dizisi",
      "body": "Bolzano 1817'deki makalesinde ara değer teoremini kanıtladı ve bugün Cauchy dizisi dediğimiz kavramı tanımladı; Cauchy aynı kavramı dört yıl sonra kullandı ve büyük olasılıkla Bolzano'yu okumamıştı. Bolzano'nun çalışmalarının çoğu el yazması kaldı ve ancak ölümünden (1848) sonra tanındı."
    },
    {
      "title": "e'nin üstüne çıkan dizi",
      "body": "(1 + 1/n)ⁿ dizisi artar ve e'yi hiç geçmez. Ama 64 bitlik kayan noktayla doğrudan hesaplanınca n = 10⁹ ile 10¹² arasında e'nin üstüne çıkar, n = 10¹⁶'da 1 + 1/n tam 1'e yuvarlandığı için sonuç 1 olur. Sayfanın 01 sekmesindeki tablo bunu satır satır gösterir: sayısal bir tablo limiti kanıtlamaz."
    }
  ],
  "worked": {
    "title": "Sağdaki görüntü bir birim yukarıda",
    "prompt": "Tam ikinci saniyede yükseklik kayıp. Öncesinde f(x) = x + 1, sonrasında f(x) = x + 2. Kayıp değeri 3,5 seçersen hareket sürekli olur mu?",
    "steps": [
      "İkinci saniyeden 0,1 saniye önce yükseklik 1,9 + 1 = 2,9. Sağda aynı uzaklıkta ise 2,1 + 2 = 4,1. Aralarındaki fark 1,2.",
      "Zaman farkını 0,01’e indir. Artık 2,99 ve 4,01 görürsün. Aradaki açıklık 1,02’ye indi. Acaba sıfıra kadar iner mi?",
      "İkinci saniyenin iki yanına eşit uzaklıktaki anları 2 − h ve 2 + h diye yaz. Burada h pozitif. Yükseklikler 3 − h ve 4 + h. Fark 1 + 2h olduğundan 1’e yaklaşır."
    ],
    "result": "İki yükseklik arasındaki açıklık sıfıra inmez. Sol limit 3, sağ limit 4. Ne 3,5 ne de başka bir değer sürekliliği sağlayabilir."
  },
  "misconceptions": [
    {
      "myth": "Yerine koyunca 0/0 çıktıysa limit 0'dır (ya da “tanımsızdır”).",
      "truth": "0/0 bir sonuç değil, “daha çalış” uyarısıdır: pay ve payda birlikte 0'a gidiyor, hangisinin hızlı gittiği belli değil. Aynı 0/0 biçimi (x² − 1)/(x − 1)'de 2, sin(x)/x'te 1, (1 − cos x)/x²'de 1/2, x²/x'te 0 verir. f(1) tanımsız olabilir, ama limit vardır."
    },
    {
      "myth": "Limit, fonksiyonun o noktadaki değeridir.",
      "truth": "Limit, x'in a'ya eşit olmadığı noktalara bakar. f(x) = x + 1 (x ≠ 1) ve f(1) = 5 ise limit 2'dir, f(1) = 5 yalnız o noktadaki değerdir. İkisi eşit olsaydı f sürekli olurdu. 05 sekmesinde f(1) noktasını 3'te bıraktığında sınıf “kaldırılabilir süreksizlik”, 1,5'e çektiğinde “sürekli” olur."
    },
    {
      "myth": "Hesap makinesinde değerler bir sayıya yaklaşıyorsa limit o sayıdır.",
      "truth": "Tablo yalnız sezgi verir. Kayan nokta (1 − cos x)/x²'yi x = 10⁻⁸'de 0 yapar, oysa limit 1/2'dir. Tersine, sin(1/x)'i x = 1/π, 1/(2π), … noktalarında hesaplayan 0 görür ama limit yoktur: x = 1/(π/2 + 2πn) yolunda değer 1'dir. Limit her yol için aynı olmalıdır."
    },
    {
      "myth": "Terimler L'ye her adımda biraz daha yaklaşıyorsa limit L'dir.",
      "truth": "“Yaklaşmak” yetmez, istendiği kadar yaklaşmak gerekir. 1/n terimleri −1'e her adımda biraz daha yaklaşır, ama aradaki uzaklık hiç 1'in altına inmez; ε = 1/2 için hiçbir N yoktur. Limit 0'dır."
    }
  ],
  "glossary": [
    {
      "term": "Hata payı (ε)",
      "definition": "Limite ne kadar yakın olunması istendiğini söyleyen, keyfi küçük seçilebilen pozitif sayı."
    },
    {
      "term": "Yakınsak dizi",
      "definition": "Her ε > 0 için, belirli bir N'den sonraki bütün terimleri bir L'ye ε'dan yakın olan dizi."
    },
    {
      "term": "ε–δ tanımı",
      "definition": "lim<sub>x→a</sub> f(x) = L ifadesinin anlamı: her ε > 0 için 0 < |x − a| < δ olan her x'te |f(x) − L| < ε sağlayan bir δ > 0 vardır."
    },
    {
      "term": "Tek taraflı limit",
      "definition": "x'in a'ya yalnız soldan (x < a) ya da yalnız sağdan (x > a) yaklaşırken f(x)'in gittiği değer."
    },
    {
      "term": "Düşey asimptot",
      "definition": "Fonksiyonun en az bir yandan sınırsız büyüdüğü ya da küçüldüğü x = a doğrusu."
    },
    {
      "term": "Belirsiz biçim",
      "definition": "Yerine koymanın 0/0, ∞/∞ ya da ∞ − ∞ verdiği, limitin değeri hakkında tek başına hiçbir şey söylemeyen durum."
    },
    {
      "term": "Süreklilik",
      "definition": "f(a)'nın tanımlı olması, x → a limitinin var olması ve ikisinin eşit olması."
    },
    {
      "term": "Ara değer teoremi",
      "definition": "[a, b]'de sürekli bir fonksiyonun f(a) ile f(b) arasındaki her değeri aralığın en az bir noktasında alması."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfa Analiz I (Calculus I) dersinin ilk haftalarıdır. Orada limit kuralları (toplam, çarpım, bölüm) ε–δ ile kanıtlanır, sin(x)/x → 1 ve sıkıştırma teoremi türev kurallarının temeli olur, türev de tam bu sayfadaki kesen eğiminin limitidir: ((1 + h)² − 1)/h = 2 + h → 2. Sıradaki adım bu yüzden türevdir.",
      "Reel Analiz derslerinde aynı tanımlar baştan, reel sayıların tamlık aksiyomu üzerine kurulur: monoton ve sınırlı dizilerin yakınsaması ((1 + 1/n)ⁿ gibi), Cauchy dizileri, düzgün süreklilik, iç içe aralıklar. Ara değer teoremi Sayısal Analiz'de kök bulmanın, Diferansiyel Denklemler'de çözümlerin varlığının dayanağıdır; kayan noktanın burada gösterdiği tuzaklar ise sayısal hesabın her yerinde karşına çıkar."
    ],
    "topics": [
      "Analiz I (Calculus I)",
      "Limit kurallarının ε–δ ispatı",
      "Monoton yakınsaklık ve tamlık",
      "Cauchy dizileri",
      "Düzgün süreklilik",
      "Ara değer ve uç değer teoremleri",
      "Sayısal kök bulma",
      "Kayan nokta aritmetiği"
    ]
  },
  "quiz": [
    {
      "question": "Soldan ve sağdan limit 5 iken tam o noktadaki değer 8. Yalnızca bu değeri 5 yaparsan ne değişir?",
      "options": [
        "Limit 8 olur.",
        "Limit kaybolur.",
        "Limit aynı kalır ve süreklilik sağlanır.",
        "İki yandaki limitler değişir."
      ],
      "answer": 2,
      "explanation": "Merkezden farklı her x için değerler korunduğundan limit hâlâ 5. Noktadaki değer de limite eşit olduğunda süreklilik sağlanır."
    },
    {
      "question": "f(x) = 3x + 4 için f(−1) = 1. Çıktı 1’e 0,03’ten daha yakın kalsın. Girdinin −1’e uzaklığı hangi sayıdan küçük olmalı? En geniş geçerli aralığı ara.",
      "options": [
        "0,03",
        "0,09",
        "0,01",
        "Böyle bir sayı yok."
      ],
      "answer": 2,
      "explanation": "|f(x) − 1| = 3|x + 1|. Bu yüzden 3|x + 1| &lt; 0,03 koşulu |x + 1| &lt; 0,01 ile aynıdır."
    },
    {
      "question": "İkiye bölme yönteminde başlangıç aralığının uzunluğu 1. Hata üst sınırı 1/2ⁿ ilk kez ne zaman milyonda birin altına iner?",
      "options": [
        "6. adımda",
        "20. adımda",
        "50. adımda",
        "Bir milyonuncu adımda"
      ],
      "answer": 1,
      "explanation": "2¹⁹ = 524 288 ve 2²⁰ = 1 048 576. İlk kez yirminci adımda payda bir milyonu aşar. Gerçek hata daha önce de küçük olabilir."
    }
  ],
  "next": [
    {
      "href": "turev.html",
      "title": "Türev: Kesenden Teğete (Limit Laboratuvarı)",
      "why": "Bu sayfanın sonundaki kesen eğimi limiti orada türevin kendisi olur; türev kuralları ve h çok küçülünce bilgisayarın neden yanıldığı orada anlatılır."
    },
    {
      "href": "riemann-toplamlari.html",
      "title": "Riemann Toplamları ve Sayısal İntegral",
      "why": "Alanı dar dikdörtgenlerle yaklaşık hesapla. Dikdörtgenleri çoğalttıkça hata payının nasıl değiştiğini karşılaştır."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz: Kök Bulma, Kayan Nokta, Sayısal Türev ve İntegral",
      "why": "Bir kökü önce ikiye bölerek, sonra Newton yöntemiyle ara. Aynı doğruluk için kaç adım gerekiyor?"
    }
  ],
  "sources": [
    {
      "title": "(ε, δ)-definition of limit",
      "url": "https://en.wikipedia.org/wiki/(%CE%B5,_%CE%B4)-definition_of_limit",
      "note": "Tanımın tarihi: Bolzano 1817, Cauchy'nin 1821 tarihli Cours d'analyse'i ve Weierstrass'ın 1861 dolaylarında verdiği bugünkü biçim."
    },
    {
      "title": "Zeno's Paradoxes (Stanford Encyclopedia of Philosophy)",
      "url": "https://plato.stanford.edu/entries/paradox-zeno/",
      "note": "Zenon'un tahmini doğum tarihi, ikiye bölme ve Akhilleus paradoksları ile sonsuz toplam kuramının bunlara verdiği cevap."
    },
    {
      "title": "Bernard Bolzano (MacTutor History of Mathematics)",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Bolzano/",
      "note": "1817 tarihli makale, ara değer teoreminin ispatı, Cauchy dizisi kavramı ve eserlerinin geç tanınması."
    },
    {
      "title": "The Analyst",
      "url": "https://en.wikipedia.org/wiki/The_Analyst",
      "note": "Berkeley'nin 1734'te sonsuz küçükler ve Newton'un akışlar hesabına yönelttiği eleştiri."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Tek bir kareyi değiştirirsen hareket kesintisiz görünür mü?",
    "intro": "Bir filmin ikinci saniyesinde top birden aşağıda görünüyor. Hemen önceki ve sonraki görüntülerdeyse çok daha yukarıda. O tek kareyi nereye taşırsan topun yolu birleşir? Bunun için önce o karenin iki yanına bak.",
    "lens": "Yatay eksende zamanı, düşey eksende yüksekliği izle. Mavi ve turkuaz işaretler iki yandan yaklaşıyor. Sarı nokta, tam ikinci saniyede seçtiğin yüksekliği gösteriyor.",
    "practice": "Bir kareyi düzeltmek ne zaman yeter?",
    "takeaway": "Önce iki yandaki hareketin hangi yüksekliğe yaklaştığına bak. Aynı yüksekliğe yaklaşıyorsa o andaki değeri oraya taşıyarak yolu birleştirebilirsin. İki yan ayrı yüksekliklere gidiyorsa tek kareyi değiştirerek sıçramayı gideremezsin."
  },
  "moments": {
    "f(2) = 1": {
      "at": 500,
      "question": "İşaretlerden biri 2,5, öteki 3,5 yüksekliğinde. İkisi de sarı noktanın hangi yanında?",
      "description": "İki işaret de 1’in üstünde. Birbirlerine yaklaşırken aralarında 3 görülüyor. Tam ikinci saniyedeki sarı nokta ise 1’de kalıyor."
    },
    "f(2) = 3": {
      "at": 500,
      "question": "İşaretler 3’e eşit olmadan da sarı noktaya yaklaşabilir mi?",
      "description": "Solda 2,5 ve sağda 3,5 görüyorsun. İkisi de 3’e yarım birim uzaklıkta. Zaman farklarını yarıya indirirsen bu uzaklıklar da yarıya iner."
    }
  }
};
