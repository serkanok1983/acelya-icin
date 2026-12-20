window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["statik"] = {
  "moments": {
    "Sol uçtan sağ uca": {
      "at": 500,
      "question": "Sarı nokta 3 m’de. Alttaki şeridin hangi iki bölmesi arasına geldi?",
      "description": "Altıncı ve yedinci bölmenin arasına geldi. Sağ ve sol destekler altışar kilonewton taşıyor."
    },
    "Sol uçtan ortaya": {
      "at": 500,
      "question": "Yolun yarısında sağ destek neden yükün yarısını taşımıyor?",
      "description": "Sandık 1,5 m’de, yani kirişin dörtte birinde. Sarı şeritte üç bölme doldu. Sağ destek 3 kN, sol destek 9 kN taşıyor."
    }
  },
  "slug": "statik",
  "predict": "Aynı sandığı yolun yalnız yarısına kadar götürürsen sağ destek en fazla kaç kilonewton taşır?",
  "transfer": {
    "prompt": "Yük aynı yerdeyken sağ desteği soldan 3 metreye getir. Sol kuvvet artar mı?",
    "answer": "Yükün momenti değişmez. Sağ kuvvet 24/3 = 8 kN olur. Sol kuvvet 4 kN’a iner."
  },
  "title": "Statik: Denge Neyin Cevabıdır?",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Yükü kiriş boyunca kaydır. Desteği içeri çektiğinde kaldıramadığı kuvvetin yönünü ve temasın kesildiği noktayı bul.",
  "hook": "Bir rafın iki desteğinden biri ne zaman yük taşımayı bırakır? İki silginin üzerine hafif bir cetvel koy. Cetvelin sağ ucu silgiyi biraz geçsin. Bir bozuk parayı soldan sağa kaydırırken sol silginin üzerindeki baskı nasıl değişir?",
  "bigIdea": "Dengede duran bir cisim için toplam kuvvet de toplam <strong>moment</strong> de sıfırdır. Yükü desteklerden birine yaklaştırdığında o desteğin payı büyür. Yalnız alttan dayanan bir destek cismi aşağı çekemez.",
  "story": [
    "Kirişin sol ucunu menteşe gibi düşün. Tam oraya koyduğun sandığın ağırlığı kirişe bir döndürme etkisi uygulamaz. Sandığı her metre sağa taşıdığında bu etki 12 kN·m artar. Sağ uç altı metre uzakta olduğu için aynı artışı dengelemek üzere sağ tartıya her seferinde 2 kN daha yük biner. Sağdaki 8 kN okumasından geriye giderek sandığın konumunu hesaplayabilirsin.",
    "Kafes köprüde bu yükün desteklere nasıl ulaştığını görmek için bir düğüm seç. O düğümde buluşan çubukların her birini ekseni boyunca çeken veya iten bir kuvvetle değiştir. Bu sadeleştirme, yalnız uçlarından yüklenen ve uçları serbestçe dönebilen ideal çubuklarda işe yarar. Üçgenin tepesini alçalttığında aynı yükü taşıyan eğik çubuklarda ne olur? Çubuğun kuvvetinin ne kadarının düşey yönde kaldığına bak.",
    "Gilbert Strang'ın MIT'de 1999 sonbaharında kayda alınan lineer cebir derslerinden biri, aynı düşünceyi dört temel altuzayla anlatır: bazı sağ taraflar bir denklem sistemince üretilebilir, bazıları üretilemez; bazen de aynı sonucu veren birçok bilinmeyen dizisi vardır. Burada o bilinmeyenler mesnet kuvvetleridir. Üç paralel makaranın üç tepkisi olsa da bağımsız etkisi yalnız ikidir: hiçbir birleşimleri yatay kuvvet oluşturamaz."
  ],
  "core": [
    {
      "heading": "İki oku birlikte oku",
      "body": "Cetvelin ağırlığını ihmal et. Paranın aşağı itişini iki silginin yukarı yönlü kuvvetleri karşılar. Bunların toplamını biliyorsun fakat paranın nerede durduğunu söylemeden her birinin payını bulamazsın.",
      "more": "Önce cismi dış dünyadan ayır",
      "further": [
        "<strong>Önce cismi dış dünyadan ayır</strong> <strong>Serbest cisim diyagramı</strong>, seçilen cisme dışarıdan etkiyen kuvvet ve momentleri gösterir. Bir pimi kaldırınca yerine iki kuvvet bileşeni; düşey tepki veren makarayı kaldırınca bir düşey kuvvet koyarız. Düzlemde sağa ve yukarı kuvvetleri, saat yönünün tersine momenti pozitif alalım. Kirişte P kontrolü özellikle ‘aşağı +’ yazılıdır: P'nin denge denklemindeki düşey bileşeni −P'dir. Yayılı q'nun birimi kN/m, toplam kuvvetin kN, momentin kN·m'dir.",
        "ΣFₓ = 0<br>ΣFᵧ = 0<br>ΣM_A = 0",
        "Bunlar statik denge koşullarıdır; malzeme gerilmesini veya şekil değiştirmeyi tek başına vermez.",
        "<strong>Dağılmış yükü tek bir noktada nasıl toplarsın?</strong> Soldan 4 m uzaktaki 12 kN ağırlığındaki sandığın momenti 48 kN·m. Şimdi sandığı kaldırıp kirişe uçtan uca küçük ağırlıklar diz. Bir dx diliminde q(x)dx kadar yük olsun. Dilimlerin yüklerini topladığında 12 kN, her birini konumuyla çarpıp topladığında 48 kN·m bulursan iki tartı da eskisi gibi okur. Yükün <strong>etki noktası</strong> momentin toplam yüke bölünmesiyle bulunur. Toplam yük sıfırsa bu bölmeyi yapamazsın. Tartılar aynı değerleri gösterse bile kirişin içindeki kesme kuvveti ve eğilme momenti dağılımları farklı olabilir.",
        "W = ∫<sub>a</sub><sup>b</sup> q(x) dx<br>M_A = ∫<sub>a</sub><sup>b</sup> xq(x) dx<br>x_c = M_A/W  (W &gt; 0)",
        "Burada M_A aşağı yönlü yayılı yükün saat yönündeki momentinin büyüklüğüdür; işaretli denge tablosunda −M_A görünür."
      ]
    },
    {
      "heading": "Bir noktayı merkez seç",
      "body": "Sol desteğin çevresinde dönme eğilimini incele. Paranın ağırlığını desteğe yatay uzaklığıyla çarp. Sağ desteğin ters yönlü momentini bulmak için sağdaki kuvveti iki destek arasındaki uzaklıkla çarp.",
      "more": "Eksi tepki bir model sınavıdır",
      "further": [
        "<strong>Eksi tepki bir model sınavıdır</strong> İdeal iki yönlü bağ hem itebilir hem çekebilir. Buna karşılık alttan temas eden, bağlanmamış bir destek yalnız yukarı itebilir. Denge hesabı Aᵧ&lt;0 istiyorsa cebir bozulmamıştır: seçtiğin temas modeli bu çözümü üretemez. İki mesnetli hesap, ayrılmadan sonra cismin hangi hareketi yapacağını çözmez. Önce kuvvet denklemini, sonra tepkinin izin verilen yönünü denetlemek gerekir.",
        "Aᵧ + Bᵧ = W + P<br>Bᵧx_B = M_A + Px_P<br>Yalnız yukarı temas: Aᵧ ≥ 0, Bᵧ ≥ 0",
        "Sıfır denge artığı, tek yönlü temas koşulunun da sağlandığı anlamına gelmez.",
        "<strong>Çubuk kuvveti geometriyle büyür</strong> <strong>İki-kuvvet elemanı</strong>, yalnız iki ucundan kuvvet alan ve başka dış etkisi olmayan çubuktur; dengede bu iki kuvvet aynı doğru üzerinde zıttır. Simetrik üçgende C'ye aşağı doğru Q yükü uygula. Eğimli çubukların düşey bileşenleri birlikte Q'yu karşılar. Yükseklik azalınca aynı eksenel kuvvetin düşey payı küçülür; gerekli basınç büyür. Burada N&gt;0 çekme, N&lt;0 basınçtır.",
        "d = √[(b/2)² + h²], sinα = h/d<br>N_AC = N_BC = −Q/(2 sinα)<br>N_AB = Qb/(4 h)  (h &gt; 0, Fₓ = 0)",
        "Bu simetrik özel durum için Q=−Fᵧ&gt;0. Genel yatay yükte sayfa her düğümün iki bileşenini birlikte çözer."
      ]
    },
    {
      "heading": "Eksi işaretin anlamı",
      "body": "Bir silgi cetvele yalnız temas ettiği sürece yukarı kuvvet uygulayabilir. Denklem aşağı yönlü bir kuvvet istiyorsa silgi bu görevi yapamaz. Cismi yerinde tutan bir bağlantı eklenmedikçe denge modeli burada sona erer.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Tepki sayısından bağımsız etki sayısına</strong> <strong>Rank</strong>, tepki matrisindeki bağımsız sütunların sayısıdır. Üç satır toplam yatay kuvveti, düşey kuvveti ve momenti temsil eder. Denge için dış yükün karşıtı bu sütunların birleşimi olmalıdır; buna sistemin <strong>uyumlu</strong> olması deriz. Uyumlu bir sistemde r−rank kadar serbest tepki parametresi bulunur. İdeal düzlem rijit cisim için 3−rank, tutulmayan ilk-mertebe hareket sayısıdır. Bu, dayanım veya genel sonlu hareket analizi değildir.",
        "A <span class=vec>r</span> = −<span class=vec>f</span><br>Tepki ailesi: <span class=vec>r</span> = <span class=vec>r</span>₀ + λ<span class=vec>n</span>, A<span class=vec>n</span> = 0<br>Belirsiz tepki sayısı = r − rank(A)",
        "Okla gösterilen r tepki vektörü, son satırdaki düz r bilinmeyen sayısıdır; n ise sıfır uzayının bir yön vektörüdür. Sayfa rankı kayan noktayla hesaplar; gösterilen sıfırlar yuvarlama içerebilir.",
        "<strong>Trapez yük ve çıkmadaki noktasal yük</strong>",
        "Altı metrelik kirişte Trapez yük seçeneğini aç. B mesnedini 4 m’ye getir. Son iki metre dışarıda kaldı. Sağ uca aşağı doğru 4 kN ekle. Yayılı yük 1 m ile 5 m arasında 2 kN/m’den 6 kN/m’ye doğrusal artıyor. Bu yükün bileşkesi nereden geçiyor? Soldaki A mesnedine ne kadar yük kalıyor?",
        "Trapezi bir dikdörtgen ve bir üçgene ayır. Dikdörtgen 4 × 2 = 8 kN, üçgen 4 × (6 − 2)/2 = 8 kN getirir. Toplam W = 16 kN.",
        "Dikdörtgenin merkezi soldan 3 m uzakta. Üçgenin merkezi ince ucundan itibaren tabanın üçte ikisinde, yani soldan 1 + 8/3 = 11/3 m uzakta. İki alan eşit olduğu için merkezlerin ortalaması x_c = 10/3 m. A’ya göre moment 16 × 10/3 = 160/3 kN·m. İntegralle de aynı değeri bulursun.",
        "A etrafında saat yönü tersini pozitif al: Bᵧ(4 m)−160/3 kN·m−(4 kN)(6 m)=0. Bᵧ=(160/3+24)/4=58/3 kN≈19,333 kN.",
        "Düşey denge: Aᵧ+Bᵧ−16−4=0 kN. Aᵧ=20−58/3=2/3 kN≈0,667 kN; yatay dış yük olmadığından Aₓ=0.",
        "Yerine koy: 2/3+58/3−16−4=0 kN; (58/3)×4−160/3−24=0 kN·m. İki düşey tepki de pozitif, dolayısıyla yalnız yukarı temas koşuluyla çelişmez. Bu kontrol gerilme veya sehim hesabı değildir.",
        "Yayılı yükün bileşkesi 16 kN ve etkime noktası A’dan 10/3 m uzaktadır. Noktasal yükle birlikte toplam 20 kN olur. Tepkiler A’da 2/3 kN, B’de 58/3 kN’dur. Bileşkeyi yük aralığının tam ortasına koymak toplam kuvveti yine doğru verir, fakat momenti bozar. Büyüyen yayılı yükün merkezi ağır tarafa kayar."
      ]
    }
  ],
  "lab": {
    "intro": "Noktasal yükten yayılı yüke, sonra mafsallı çubuklara geç.",
    "experiments": [
      {
        "title": "Yükün merkezi",
        "predict": "Aynı toplam yükü sağa doğru artan biçimde yayarsan tepki kuvvetleri eşit kalır mı?",
        "do": "Yayılı yük bölümünde Kirişi sıfırla. W, x_c, Aᵧ ve Bᵧ'yi kaydet. Üçgen yük düğmesine bas; sonra Trapez yük düğmesine basarak etki noktasını ayrıca hesapla.",
        "observe": "Düzgün yükte W=12 kN, x_c=3 m, tepkiler 6 ve 6 kN. Üçgende W yine 12 kN; x_c=4 m ve tepkiler 4 ve 8 kN. Trapezde W=16 kN, x_c≈3,333 m; Aᵧ≈7,111 ve Bᵧ≈8,889 kN. Denge artıkları ekranda 0 görünür.",
        "explain": "Üçgenin alanı 6×4/2=12 kN'dur; sıfır yük ucundan 2/3 uzunlukta etkiler. Sağ tepki Wx_c/6 olduğundan 8 kN çıkar. Trapezin merkezini uç konumların ortalaması olarak almak yanlıştır: q büyük olan tarafa daha fazla ağırlık veririz.",
        "id": "deney-ayni-12-kn-farkli-etki-noktasi"
      },
      {
        "title": "Desteğin sınırı",
        "predict": "Yük ikinci desteği geçerse ilk desteğin yönü ne çıkar?",
        "do": "Yayılı yük bölümünde Çıkmada yük düğmesine bas. Düşey mesnet modeli menüsünde önce seçili Yalnız yukarı seçeneğinin uyarısını oku; sonra İdeal iki yönlü seçeneğine geç. Konumları değiştirme.",
        "observe": "B mesnedi 3 m'de; P=10 kN, x_P=6 m. Yayılı yük 0 ve x_c tanımsız. Denge için Aᵧ=−10 kN, Bᵧ=20 kN gerekir. Artıklar iki modelde de 0; fakat yalnız yukarı temas, −10 kN tepkisini üretemez.",
        "explain": "Bᵧ×3−10×6=0 sağ tepkiyi 20 kN yapar. Düşey toplamı sıfırlamak için A'nın 10 kN aşağı çekmesi gerekir. Menü cebirsel gereksinimi değiştirmez; bağlantının bu kuvveti sağlayıp sağlayamadığını değiştirir.",
        "id": "deney-denge-var-temas-mumkun-mu"
      },
      {
        "title": "Üçgenin yüksekliği",
        "predict": "Yassılaşan üçgenin eğik çubuklarında kuvvet neden artar?",
        "do": "Üçgen kafes bölümünde Kafesi sıfırla; Düğümü ayır menüsünü C'de bırak. h = 0,05 m düğmesine, sonra h = 0: tekillik düğmesine bas. Son olarak C düğümünde Fᵧ değerini 0 kN yap.",
        "observe": "Başta AC ve BC≈−6,009 kN, AB≈3,333 kN. h=0,05 m'de eğik çubuklar≈−200,062 kN, AB=200 kN; Aᵧ=Bᵧ=5 kN kalır. h=0'da rank 5: −10 kN yükle çözüm yoktur. Fᵧ=0 yapılınca denge ailesi vardır, benzersiz kuvvet dizisi yoktur.",
        "explain": "h&gt;0 iken sinα küçülür; düşey yükü karşılayan basınç büyür. Tam h=0'da yatay çubuklar C'deki düşey yükü dengeleyemez. Yüksüz tekil durumdaki ilk-mertebe enine hareket, sonlu hareketin mümkün olduğunu tek başına kanıtlamaz.",
        "id": "deney-ucgeni-yassilastirinca-ne-buyur"
      },
      {
        "title": "Üç tepki yeter mi?",
        "predict": "Üç desteğin tamamı yalnız düşey kuvvet uyguluyorsa yatay hareket önlenir mi?",
        "do": "Mesnet ve rank bölümünde Mesnetleri sıfırla; Üç paralel makara seç. Serbest tepki seçimi λ'yı 0 ve 5 kN dene. 1 kN yatay yük düğmesine bas. Ardından Mesnetleri sıfırla, Pim + pim seç ve λ'yı 5 kN yap.",
        "observe": "Üç makarada r=3, rank 2; hem serbest hareket hem belirsiz tepki sayısı 1. λ=0 ve λ=5 için [Aᵧ; Cᵧ; Bᵧ]=[0; 10; 0] ve [5; 0; 5] kN. Yatay 1 kN eklenince çözüm yok. Pim+pimde rank 3, serbest hareket 0; λ=5 için [Aₓ; Aᵧ; Bₓ; Bᵧ]=[−5; 5; 5; 5] kN.",
        "explain": "Paralel tepkilerin yatay bileşeni yoktur; üç sütun iki boyutlu bir uzayda kalır. Pim+pim yatay hareketi de tutar fakat dört tepkinin paylaşımı üç denge denkleminden tek çıkmaz. λ bir denge ailesi üyesi seçer; gerçek elastik paylaşımı hesaplamaz.",
        "id": "deney-uc-bilinmeyen-iki-bagimsiz-etki"
      }
    ]
  },
  "wow": [
    {
      "title": "Tartılar aynıyken eğilme momenti iki katına çıkabilir",
      "body": "Sandığı 3 m’ye götür. Her tartıda 6 kN var. Şimdi Kirişi sıfırla düğmesine bas. Her metreye 2 kN yayılınca yine aynı iki sayıyı görürsün. Kirişi ortadan hayalî bir çizgiyle kes. Sol destek bu kesitte 6 × 3 = 18 kN·m moment oluşturur. Ortadaki sandığın kesite uzaklığı sıfır. Yayılı yükteyse sol yarıdaki 6 kN, kesitten 1,5 m uzakta etkidiğinden 9 kN·m düşersin. Böylece kesitteki eğilme momenti ilk durumda 18, ikincide 9 kN·m olur."
    },
    {
      "title": "Daha fazla destek, aynı serbest yön",
      "body": "İki düşey makaradan üçüne geçmek yatay hareketi tutmaz: tepki matrisinin rankı hâlâ 2'dir. Üçüncü makara bu modelde yalnız yük paylaşımına bir bilinmeyen ekler. Tek bir düzen aynı anda hem hareket bakımından eksik bağlı hem tepki bakımından belirsiz olabilir."
    },
    {
      "title": "Sığ kafeste yirmi kat iç kuvvet",
      "body": "4 m tabanlı, yalnız 5 cm yüksekliğindeki ideal üçgende 10 kN tepe yükü, taban çubuğunda 200 kN çekme gerektirir. Dış desteklerin her biri yine yalnız 5 kN taşır. Mesnet kuvvetlerine bakıp iç çubukların zorlanmasını kestirmek bu nedenle yanıltır."
    }
  ],
  "worked": {
    "title": "Sağ desteğin payı",
    "prompt": "Ağırlıksız 6 m kirişin uçlarında iki destek var. Soldan 2 m uzakta 12 kN yük duruyor. Sağ destek ne kadar taşır?",
    "result": "Toplam 12 kN olduğundan sol destek 8 kN taşır.",
    "steps": [
      "Sol desteğe göre yükün momenti 12 × 2 = 24 kN·m.",
      "Sağ destek 6 m uzakta. Gerekli kuvvet 24/6 = 4 kN."
    ]
  },
  "misconceptions": [
    {
      "myth": "Toplam kuvveti aynı tutarsam mesnet tepkileri değişmez.",
      "truth": "Etki noktası ve moment de korunmalıdır. Sayfadaki 12 kN düzgün ve üçgen yükler sırasıyla (6; 6) ve (4; 8) kN tepki verir; kuvvet eşitliği tek başına yeterli değildir."
    },
    {
      "myth": "Üç tepki bilinmeyeni varsa üç denklem benzersiz çözüm verir.",
      "truth": "Denklemlerin bağımsızlığı geometriye bağlıdır. Üç paralel düşey tepkide rank 2'dir; yatay yük varsa uyumsuz, yoksa bir parametreli tepki ailesi elde edilir."
    },
    {
      "myth": "Denge artığı sıfırsa yapı güvenlidir.",
      "truth": "Cebirsel çözüm temasın yönüne aykırı olabilir; ayrıca malzeme dayanımı, sehim ve burkulma hiç sınanmamış olabilir. Artık, yalnız seçilen denge denklemlerine geri koyma denetimidir."
    },
    {
      "myth": "h→0'da kuvvet büyüyorsa h=0'ın çözümü sonsuz kuvvettir.",
      "truth": "Tam sıfır yükseklikte denklem sisteminin rankı değişir. Düşey tepe yüküyle çözüm yoktur; yüksüz durumda kuvvetler tek değildir. Sonsuz büyüklük bir kuvvet çözümü oluşturmaz."
    }
  ],
  "glossary": [
    {
      "term": "Yayılı yük",
      "definition": "Kiriş boyunca kuvvetin konuma göre dağılımı; bu sayfada şiddeti q(x), birimi kN/m'dir."
    },
    {
      "term": "Bileşke",
      "definition": "Dağılımla aynı toplam dış kuvveti ve momenti üreten eşdeğer kuvvet."
    },
    {
      "term": "Serbest cisim diyagramı",
      "definition": "Seçilen cismin çevresiyle etkileşimlerini dış kuvvet ve momentlerle gösteren çizim."
    },
    {
      "term": "İki-kuvvet elemanı",
      "definition": "Yalnız iki kuvvet altında dengede kalan ve bu kuvvetleri aynı doğru üzerinde zıt taşıyan ideal eleman."
    },
    {
      "term": "Statik belirlenebilirlik",
      "definition": "Aranan tepki veya iç kuvvetlerin yalnız denge denklemleriyle tek olarak bulunabilmesi."
    },
    {
      "term": "Rank",
      "definition": "Bir matrisin bağımsız sütun veya satır sayısı; iki sayı birbirine eşittir."
    },
    {
      "term": "Denge uyumluluğu",
      "definition": "Dış yükün karşıtının tepki matrisinin sütun uzayında bulunması; elastik şekil değiştirme uyumluluğundan farklıdır."
    },
    {
      "term": "İlk-mertebe mekanizma",
      "definition": "Doğrusallaştırılmış geometrik kısıtları ihlal etmeyen sıfırdan farklı sonsuz küçük hareket; sonlu hareket olanağı ayrıca incelenir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Mühendislik Mekaniği: Statik</strong> ve <strong>Kalkülüs</strong> burada aynı integrali kullanır: W=∫qdx, M=∫xqdx. Sonraki <strong>Mukavemet</strong> dersinde kirişi kesip iç kesme kuvveti ve eğilme momentini konumun fonksiyonu olarak bulursun. Bu nedenle yayılı yükü yalnız dış mesnetleri hesaplarken bileşkeyle değiştirmek uygundur; iç kuvvet hesabında kesitin hangi tarafında ne kadar yük kaldığını yeniden izlemek gerekir. Belirsiz yapılarda dengeye elastik kuvvet–uzama bağıntıları ve geometrik uyumluluk eklenir.",
      "<strong>Lineer Cebir</strong>'de Ar=−f'nin çözülebilmesi −f'nin A'nın sütun uzayında olmasına bağlıdır; A'nın sıfır uzayı aynı yükü dengeleyen tepki farklarını verir. İdeal kısıtlar için sanal iş, bunun hareket tarafını Aᵀu=0 ile bağlar: u, iki öteleme ve küçük dönmeden oluşur. h=0 kafesinde ise C'nin enine yer değiştirmesi çubuk boylarını ilk mertebede değiştirmez; sonlu değişim ikinci mertebeden başlayabilir. Rank kaybını doğrudan sonlu mekanizma veya gerçek kararsızlık kanıtı saymamak gerekir. Sayfadaki sonlu hassasiyetli rank hesabı, UI ölçekleri için bir sayısal denetimdir."
    ],
    "topics": [
      "Yayılı yük integralleri",
      "Düğüm yöntemi",
      "Rank ve sıfır uzayı",
      "Sanal iş ve kinematik kısıtlar",
      "Elastik uyumluluk",
      "Kesme ve eğilme momenti",
      "Burkulma"
    ]
  },
  "quiz": [
    {
      "question": "Soldan 3 m uzaktaki 4 kN kuvvetin moment büyüklüğü kaçtır?",
      "answer": 2,
      "options": [
        "7 kN·m",
        "1 kN·m",
        "12 kN·m",
        "3 kN·m"
      ],
      "explanation": "Dik uzaklığı kuvvetle çarp. 3 × 4 = 12 kN·m olur."
    },
    {
      "question": "4 m tabanlı, h&gt;0 ideal üçgene aşağı Q yükü uygulanıyor. h yarıya indirilirse taban çubuğundaki çekme ne olur?",
      "options": [
        "Yarıya iner",
        "İki katına çıkar",
        "Aynı kalır",
        "Her durumda dört katına çıkar"
      ],
      "answer": 1,
      "explanation": "N_AB=Qb/(4 h) olduğundan sabit Q ve b için çekme 1/h ile değişir. Bu tam ölçekleme taban çubuğuna aittir; eğik çubukların uzunluğu da değiştiğinden onlar için aynı oranı genel olarak söyleyemeyiz."
    },
    {
      "question": "Üç paralel düşey makaralı düzende r=3 ve rank 2. Ortada 10 kN düşey yük dengelenebiliyorsa hangisi doğrudur?",
      "options": [
        "Bütün yükler için benzersiz denge vardır",
        "Yatay hareket serbesttir ve bir parametreli tepki ailesi vardır",
        "Tepki sayısı 3 olduğu için rank hesabı yanlıştır",
        "Denge varsa dayanım da yeterlidir"
      ],
      "answer": 1,
      "explanation": "3−rank=1 tutulmayan ilk-mertebe rijit hareket, r−rank=1 tepki belirsizliği vardır. Düşey yük uyumludur; yatay 1 kN eklemek yükü tepki uzayının dışına çıkarır."
    }
  ],
  "next": [
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge",
      "why": "Moment kolunu ve serbest cisim diyagramını noktasal yüklerle yeniden kur."
    },
    {
      "href": "mimarlik-tarihi-ve-yapi.html",
      "title": "Mimarlık Tarihi ve Yapı: Kemer, Kubbe, İtki Çizgisi ve Oran",
      "why": "Statiğin tarihteki sınavı: harçsız taş kemerin neden ayakta durduğu, itki çizgisi ve güvenli kuram, Pantheon'dan Süleymaniye'ye kubbeler."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Tepki matrisinin bağımsız yönlerini ve çözüm uzayını daha genel bir dilde incele."
    },
    {
      "href": "mukavemet.html",
      "title": "Mukavemet: Gerilme, Sehim ve Burkulma",
      "why": "Dengeyle bulduğun iç kuvvetleri gerilmeye, kirişin eğriliğine ve kolonun kararlılık sınırına bağla."
    }
  ],
  "sources": [
    {
      "title": "Engineering Statics · 7.8 Distributed Loads",
      "url": "https://engineeringstatics.org/distributed-loads.html",
      "note": "Alan, birinci moment ve eşdeğer kuvvet; dış eşdeğerliğin iç kuvvet dağılımını korumaması."
    },
    {
      "title": "Engineering Statics · 6.3 Trusses",
      "url": "https://engineeringstatics.org/Chapter_06-trusses.html",
      "note": "Mafsallı iki-kuvvet elemanları, yalnız düğümlerde yük ve düğüm yöntemi varsayımları."
    },
    {
      "title": "Engineering Statics · 5.6 Stability and Determinacy",
      "url": "https://engineeringstatics.org/Chapter_05-stability-and-determinacy.html",
      "note": "Mesnet tepkilerinin yönü, geometrik yeterlilik ve statik belirsizlik; sayı denetiminden sonra geometriyi incelemek gerekir."
    },
    {
      "title": "MIT OCW · Gilbert Strang, Dört Temel Altuzay",
      "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-10-the-four-fundamental-subspaces/",
      "note": "Sütun ve sıfır uzayları, çözülebilirlik. Sayfa 2010 ders arşivindedir; video kayıtlarının 1999 sonbaharında yapıldığını açıkça belirtir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir rafın iki desteğinden biri ne zaman yük taşımayı bırakır?",
    "intro": "İki silginin üzerine hafif bir cetvel koy. Cetvelin sağ ucu silgiyi biraz geçsin. Bir bozuk parayı soldan sağa kaydırırken sol silginin üzerindeki baskı nasıl değişir?",
    "lens": "Sarı şeridin dolan bölmelerini sağ desteğin taşıdığı yükle karşılaştır. Yük bir bölme ilerlediğinde diğer destek ne kadar boşalıyor?",
    "practice": "İki desteğin arasını değiştir",
    "takeaway": "Tepki kuvvetlerinin toplamını ve bir destek etrafındaki momentleri ayrı ayrı denetle. Bir silginin cetveli aşağı çekmesi gerekiyorsa varsaydığın temas artık sürdürülemez."
  }
};
