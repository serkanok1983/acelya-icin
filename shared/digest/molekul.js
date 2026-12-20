window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["molekul"] = {
  "predict": "Salınımı daraltırsan kuvvetin yön değiştirdiği uzaklık mı değişir, çekirdeklerin birbirine en çok yaklaşabildiği uzaklık mı?",
  "transfer": {
    "prompt": "Başka bir çiftin periyodu 8 femtosaniyeden 12 femtosaniyeye çıkıyor. Bağ sertliği sabitse ve iki kütle aynı oranda arttıysa her biri kaç katına çıkmıştır?",
    "answer": "Periyot oranı 12/8 = 1,5. Bu oran kütle çarpanının karekökü olduğundan kütleleri 1,5 × 1,5 = 2,25 katına çıkarmak gerekir. Bu hesabı dengeye yakın küçük titreşimler için yaptık."
  },
  "slug": "molekul",
  "title": "Moleküller: Atomları Bir Arada Tutan Ne?",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir bağın denge noktasını ve iki dönüş noktasını bul. Ardından atomların kütlesini değiştirip aynı sürede kaç titreşim sayabildiğini ölç.",
  "hook": "İki atom arasındaki kuvvet sıfır olduğunda atomlar durur mu? Birbirine bağlı iki atomu biraz uzaklaştırıp serbest bıraktığını düşün. Çekirdekler yaklaşırken aralarındaki çekim giderek zayıflıyor. Tam çekim bittiğinde ne oluyor? Bir an için yalnızca aralarındaki uzaklığı izle.",
  "bigIdea": "Titreşen bir bağda <strong>denge uzaklığı</strong>, potansiyel enerjinin en düşük olduğu yerdir. Çekirdekler buradan geçerken aralarındaki kuvvet sıfırdır. Birbirlerine göre hızları ise en büyük değerindedir.",
  "story": [
    "Bir molekül çiziminde iki H harfini tek bir çizgi birleştirir. Peki iki çekirdek arasındaki uzaklığı biraz değiştirmek neye mal olur? Bunu öğrenmek için her uzaklıkta elektronların kuantum durumunu ve çekirdekler arasındaki itmenin katkısını hesaba katarız. Elde edilen enerji eğrisinin en alçak noktası, sistem için en elverişli uzaklığı gösterir.",
    "Linus Pauling, bağların doğasını ve karmaşık maddelerin yapılarını açıklayan çalışmalarıyla 1954 Nobel Kimya Ödülü'nü aldı. Bu çalışmaların cazibesi, bir kimyasal formülü üç boyutlu ve ölçülebilir bir yapıya bağlamasındaydı. H₂O yazısı atomları sayar; bağ açısı ve elektron dağılımı ise suyun neden kalıcı bir dipol taşıdığını açıklamaya yardım eder. Formül, hikâyenin başlangıcıdır.",
    "Titreşim, enerji eğrisinin biçimi hakkında ipucu verir. Kütleleri aynı olan iki sistemden, denge yakınında eğrisi daha dik kıvrılanın küçük titreşimleri daha hızlıdır. Bu kez eğriyi koru, atomları ağırlaştır. Laboratuvarda H₂ ile D₂ modellerini karşılaştırarak bir titreşimin süresini ölçebilirsin. Bu klasik modelde enerjiyi sürekli değiştiriyoruz. Gerçek molekülde ise titreşim enerjisi ancak belirli değerler alır."
  ],
  "core": [
    {
      "heading": "Bağın enerji eğrisini oku",
      "body": "Grafikte sağa doğru gittikçe çekirdekler birbirinden uzaklaşır. Çukurun sağ yanında eğri yükselir ve kuvvet çekirdekleri birbirine yaklaştırır. Sol yanında çekirdekler fazlasıyla yakındır. Aralığı biraz açmak potansiyel enerjiyi düşürür.",
      "more": "Dengeyi geçmek, geri dönmek",
      "further": [
        "<strong>Dengeyi geçmek, geri dönmek</strong> Birbirinden çok uzaktaki iki atomun potansiyel enerjisini sıfır seç. Bağın kurulduğu en elverişli uzaklıkta enerji sıfırın altına iner. Çukurun sağında uzaklık arttıkça enerji artar, kuvvet çekirdekleri birbirine doğru iter. Solunda ise uzaklık arttıkça enerji azalır, kuvvet çekirdekleri birbirinden uzaklaştırır. <strong>Denge noktasında</strong> eğim sıfırdır. Salınım sırasında tam burada hız en yüksek değerine ulaşır. <strong>Dönüş noktasında</strong> ise çekirdekler arasındaki uzaklığın değişimi bir an için durur. Potansiyel enerji o anda toplam mekanik enerjiye eşittir.",
        "F(r) = −dU/dr; U′(rₑ) = 0, U″(rₑ) > 0",
        "r iki çekirdek arasındaki uzaklıktır. Pozitif kuvvet r’yi artırır. Denge noktasında eğriliğin pozitif olması, küçük sapmalarda kuvvetin dengeye doğru yöneldiğini gösterir.",
        "<strong>Kuyunun dibindeki yay</strong> Denge yakınında Taylor açılımında doğrusal terim kaybolur: U(r) ≈ U(rₑ) + ½k(r − rₑ)². Böylece iki atomun göreli hareketi, bir yaya bağlı indirgenmiş kütlenin hareketine benzer. İndirgenmiş kütle, iki atomun da hareket ettiğini hesaba katar: eş atomlarda μ = m/2. Aynı elektronik potansiyelde daha ağır izotopun periyodu büyür; bağın daha zayıf olduğunu söylemek için tek başına bu gözlem yetmez.",
        "k = U″(rₑ); μ = m₁m₂/(m₁ + m₂); T₀ = 2π√(μ/k)",
        "k N/m, μ kg ise T₀ saniye çıkar. Yaklaşım yalnız kuyunun dibine yakın küçük titreşimler içindir."
      ]
    },
    {
      "heading": "Dengeyi nasıl geçerler?",
      "body": "Çekirdekler yaklaşırken potansiyel enerji azalır, hareket enerjisi artar. Dengeyi geçtiklerinde itme başlar. Hâlâ yaklaşırlar ama artık yavaşlarlar. En yakın noktada aralarındaki uzaklık bir an için değişmez. Sonra yeniden uzaklaşırlar.",
      "more": "Morse kuyusu: yay neden sonsuza uzanamaz?",
      "further": [
        "<strong>Morse kuyusu: yay neden sonsuza uzanamaz?</strong> Harmonik yayda uzaklık büyüdükçe enerji sınırsız artar; o modelde bağı koparmak için sonsuz enerji gerekir. Morse potansiyeli ise uzaklarda sıfıra yaklaşır, tabanı −Dₑ'dedir. Sayfada Dₑ = 4,75 eV, rₑ = 0,7414 Å ve a = 1,942 Å⁻¹ seçilmiştir. Bunlar yaklaşık H₂ parametreleridir. Kuyu tabanından ölçülen enerji oranına q = (E + Dₑ)/Dₑ dersek, klasik bağlı harekette 0 < q < 1 ve T(E) = T₀/√(1 − q) olur. Enerji büyüdükçe yörünge kuyunun yassı sağ tarafına uzanır ve periyot artar.",
        "U(r) = Dₑ[1 − e<sup>−a(r−rₑ)</sup>]² − Dₑ; k = 2Dₑa²",
        "Dₑ kuyu derinliği, a ters uzunluktur. q → 1⁻ iken klasik periyot sınırsız büyür; bu, gerçek molekülün kuantum düzeylerini hesaplayan bir formül değildir."
      ]
    },
    {
      "heading": "Kütleyi değiştir, süreyi ölç",
      "body": "Dengeye yakın küçük titreşimlerde bağı bir yay gibi düşünebilirsin. Aynı miktarda gerdiğin iki bağ aynı sertlikteyse aynı kuvveti uygular. Ağır çekirdekler daha az ivmelenir. Her iki kütleyi de aynı oranda artırırsan titreşim süresi bu oranın kareköküyle çarpılır.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Kutuplu bağların toplamı sıfır olabilir</strong> Bir bağdaki yük ayrımı molekülün tamamında mutlaka net dipol bırakmaz. İki eş vektör ters yönlerdeyse birbirini götürür; açı yapıyorsa genellikle götürmez. CO₂'nin doğrusal simetrisi ile suyun açısal yapısını karşılaştır. Dipol atölyesi bu geometriyi iki ayarlanabilir okla gösterir. Gerçek molekülün dipolü bütün yük dağılımından gelir; atölyedeki 1 D'lik oklar suyun ölçülmüş bağ momentleri değildir. Kimyasal kutupluluk okları + uçtan − uca çizilir; fiziksel dipol momenti vektörünün yönü tersidir, büyüklük hesabı aynıdır.",
        "μ<sub>net</sub>² = μ₁² + μ₂² + 2μ₁μ₂ cos θ",
        "θ iki ok arasındaki açı. Eş büyüklükte iki ok için μnet = 2μ₁ cos(θ/2); θ = 180°'de sonuç sıfırdır.",
        "<strong>Çubuk modelinin göstermediği elektronlar</strong> Tek, çift ve üçlü çizgiler Lewis gösteriminde ortak elektron çiftlerini sayar. Ama çizgi sayısı her olguyu açıklamaz. O₂'nin temel durumunda iki eşleşmemiş elektron bulunur; moleküler orbital kuramı bu elektronları ve paramanyetizmayı açıklar. Moleküler orbital yaklaşımında bağ yapan ve bağ karşıtı orbitallerin dolulukları birlikte önemlidir. Benzer bağları karşılaştırırken artan bağ mertebesi çoğunlukla daha kısa, daha güçlü bağla ilişkilidir; farklı atom çiftlerini yalnız çizgi sayısıyla sıralamak güvenilir değildir.",
        "Bağ mertebesi = ½(N<sub>bağ yapan</sub> − N<sub>bağ karşıtı</sub>)",
        "N ilgili orbitallerdeki elektron sayısıdır. Orbital doluluğu burada hesaplanmaz; galerideki çizgiler yalnız Lewis bağ gösterimidir.",
        "<strong>Bağ eğriliğinden moleküler saate</strong>",
        "H₂ modelinde kuyunun derinliği Dₑ = 4,75 eV, Morse parametresi a = 1,942 Å⁻¹ ve her atomun kütlesi 1,007825 u. Önce küçük titreşim periyodunu bul. Ardından enerjiyi kuyu tabanından başlayarak kuyu derinliğinin %25’i kadar yükselt. Klasik Morse periyodu nasıl değişir? Birim dönüşümünde 1 eV = 1,602176634 × 10⁻¹⁹ J ve 1 u ≈ 1,66053907 × 10⁻²⁷ kg al.",
        "Önce SI birimlerine geç: Dₑ ≈ 7,61034 × 10⁻¹⁹ J, a = 1,942 × 10¹⁰ m⁻¹. Aynı atomlar için μ = m/2 ≈ 8,36766 × 10⁻²⁸ kg.",
        "Dengede eğriliği hesapla: k = 2Dₑa² ≈ 574,027 N/m. J/m² = N/m olduğu için birim yay sabitiyle tutarlıdır.",
        "T₀ = 2π√(μ/k) ≈ 7,58605 × 10⁻¹⁵ s = 7,58605 fs. Tek bir atomun kütlesini μ yerine kullanmak süreyi yanlışlıkla √2 kat büyütürdü.",
        "q = 0,25 için T = T₀/√(1 − q) = 7,58605/√0,75 ≈ 8,75962 fs. Toplam enerji ayrılmış atomlara göre E = Dₑ(q − 1) = −3,5625 eV'dir.",
        "Küçük titreşim periyodu 7,586 fs iken seçilen daha geniş hareketin periyodu 8,760 fs olur. Kuyunun çekme tarafı, atomlar uzaklaştıkça parabol kadar dik yükselmez. Parçacık bu tarafta daha uzun zaman geçirdiği için periyot yaklaşık %15,5 uzar. Eğrinin yalnız en alt kısmını kullandığında bu fark küçülür."
      ]
    }
  ],
  "lab": {
    "intro": "Önce çekirdeklerin aralığını elle değiştirip kuvvetin yönünü bul. Sonra titreşim süresini etkileyen iki koşulu ayrı ayrı dene. Son deneyde tek bir bağdan iki bağın birlikte oluşturduğu etkiye geçeceksin.",
    "experiments": [
      {
        "title": "Çukurun iki yanı",
        "predict": "Çekirdekleri denge uzaklığının biraz altına ve biraz üstüne getirirsen kuvvet hangi durumda aralığı açmaya çalışır?",
        "do": "“Bağ kuyusu ve titreşim” bölümünde “Bağ deneyini sıfırla” düğmesine bas. “Uzaklığı elle incele” sürgüsünde önce 0,5000 Å değerini seç. Ardından “Dengeye getir” düğmesine bas. Son olarak 1,0000 Å değerini dene. Her adımda eğime bakarak kuvvetin işaretini tahmin et.",
        "observe": "0,5000 Å'de U = −3,051 eV ve F = +28,251 nN; dengede r = 0,7414 Å, U = −4,750 eV, F = 0,000 nN; 1,0000 Å'de U = −4,010 eV ve F = −7,063 nN. Her iki yanda enerji minimumdan daha yüksek, kuvvet ise minimuma yöneliktir.",
        "explain": "Üç ölçümde de enerji negatif. Kuvvet ise sırayla pozitif, sıfır ve negatif. Değişen, enerji eğrisinin eğimidir. Bu adımda uzaklığı elle sabitledin. Çekirdeklerin dengeden geçerken nasıl hareket ettiğini görmek için titreşimi başlat.",
        "id": "deney-minimumun-iki-yaninda-kuvvet"
      },
      {
        "title": "Salınımı genişlet",
        "predict": "Aynı bağda enerjiyi artırdığında ölçülen periyot küçük titreşim hesabına ne kadar yakın kalır?",
        "do": "Bağ deneyini sıfırla. %1 enerji düğmesine bas, Sayısal yörüngeden ölçülen T değerini bekle. Ardından %75 enerji düğmesine basıp tekrar ölç. Küçük titreşim T₀, Morse kuramı T(E) ve ölçülen T kutularını karşılaştır.",
        "observe": "H₂ için küçük titreşim T₀ iki koşulda da 7,586 fs'dir. %1 enerjide kuram ve ölçüm yaklaşık 7,624 fs, %75'te 15,172 fs verir. Sonuncusu T₀'ın tam iki katıdır. Toplam enerji ekranda sırasıyla −4,702 eV ve −1,188 eV görünür; iki yörünge de bağlıdır.",
        "explain": "%75, atomların ayrıldığı sıfırdan değil kuyu tabanından ölçülür: q = 0,75. Bu yüzden T/T₀ = 1/√0,25 = 2. Ölçümün harmonik değerden ayrılması sayısal hata değildir; modelin anaharmonikliğidir. Sayısal hatayı, ölçümü aynı enerjideki Morse kuramıyla karşılaştıran ayrı kutuda görürsün.",
        "id": "deney-enerji-artinca-periyot-ayni-kaliyor-mu"
      },
      {
        "title": "Hidrojenin ağır izotopunu dene",
        "predict": "Bağın enerji eğrisini ve toplam enerjiyi koruyup H₂ yerine D₂ seçersen dönüş uzaklıkları ve periyot nasıl değişir?",
        "do": "Bağ deneyini sıfırla; enerji varsayılan %25'te kalsın. Titreşimi başlat ve H₂'nin periyodunu ölç. İzotop menüsünden D₂'yi seç; yörünge yeniden başlar. Yeni ölçümü bekle.",
        "observe": "H₂ için kuram ve ölçüm 8,760 fs; D₂ için 12,383 fs olur. Oran yaklaşık 1,414'tür. İki koşulda da enerji −3,563 eV ve dönüş uzaklıkları yaklaşık 0,533 Å ile 1,098 Å'dir. Grafik üzerindeki potansiyel kuyu değişmez.",
        "explain": "Bu model izotop değişiminde elektronik potansiyeli sabit tutar. Periyot indirgenmiş kütlenin kareköküyle değişir: √(2,014102/1,007825) ≈ 1,41367. Döteryum atomunun kütlesi hidrojeninkinin tam iki katı olmadığından oran da tam √2 değildir. Gerçekte kuantum titreşim düzeyleri de izotopla değişir.",
        "id": "deney-ayni-kuyu-daha-agir-atomlar"
      },
      {
        "title": "Bağları birlikte düşün",
        "predict": "İki bağın da kutuplu olduğu bir molekülde bağ oklarının toplamını sıfıra indirmek için hangi iki koşul gerekir?",
        "do": "Galeride H₂O ile CO₂'yi karşılaştır. Dipol atölyesine geç, Dipolleri sıfırla: θ = 104,5°, μ₁ = μ₂ = 1 D. Sonra Eş ve karşıt; ardından Karşıt ama farklı düğmelerine bas.",
        "observe": "İlk durumda net büyüklük 1,224 D, skaler toplam 2,000 D'dir. Eş ve karşıt durumda net 0,000 D olur. Karşıt ama farklı, 180°'de 1 D ile 0,5 D'yi toplar: net 0,500 D kalır. Galerideki suyun yaklaşık 1,85 D değeri deneysel bir veridir; bu iki oklu örneğin sonucu değildir.",
        "explain": "Vektörlerin büyüklüğü kadar yönü de hesaba katılır. Eş ve zıt oklar iptal olur; farklı büyüklüklerde fark kalır. Açısal geometri ise eş okların bile toplamını sıfırlamaz. Bağ kutupluluğundan molekül kutupluluğuna geçerken simetriyi atlayamazsın.",
        "id": "deney-iki-kutuplu-bagdan-sifir-toplam"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir titreşim ekranda kaç saniye sürer?",
      "body": "Laboratuvardaki H₂ modelinde küçük bir titreşim yaklaşık 7,586 femtosaniye sürer. Bir femtosaniye, saniyenin katrilyonda biridir. Laboratuvar saati her ekran saniyesinde 5 femtosaniye ilerlediğine göre bir salınımı yaklaşık 1,52 saniyede izlersin. Başlangıçtaki animasyonda ise iki salınımın karşılaştırılabilmesi için birer çevrim aynı süreye sığdırıldı."
    },
    {
      "title": "Sıfır hareket enerjisi bile son söz değil",
      "body": "Klasik model atomları kuyunun dibinde durdurabilir. Kuantum harmonik yaklaşımında en düşük titreşim enerjisi kuyu tabanından ½hν yukarıdadır. Bu sayfanın ν değeriyle yaklaşık 0,273 eV çıkar. Böylece kuyu tabanından koparma enerjisi Dₑ ile temel titreşim düzeyinden koparma enerjisi D₀'ın niçin farklı olduğunu sezebilirsin; 0,273 eV burada harmonik bir kestirimdir."
    },
    {
      "title": "İki elektron çizgileri aşar",
      "body": "O₂'yi galeride iki çizgiyle görürsün. Oysa temel durumunda iki elektron eşleşmemiştir ve oksijen paramanyetiktir. Aynı moleküle ait bağ çizimi ve manyetik davranış, iki ayrı açıklama düzeyi ister: Lewis yapısı yararlıdır ama bütün elektronik yapının resmi değildir."
    }
  ],
  "worked": {
    "title": "Aynı sürede kaç dönüş var?",
    "prompt": "İlk çift bir titreşimi 8 femtosaniyede tamamlıyor. İkinci çiftin iki atomu da ilk çifttekilerin dört katı kütlede. Bağların sertliği aynı. Küçük salınımlarda 32 femtosaniyede kaç tam titreşim sayarsın?",
    "steps": [
      "İkinci çiftin titreşim süresini bulmak için kütle oranının karekökünü al. √4 = 2.",
      "Bir titreşim ilk çiftte 8, ikinci çiftte 2 × 8 = 16 femtosaniye sürer.",
      "Aynı süreyi iki periyoda ayrı ayrı böl. 32/8 = 4 ve 32/16 = 2."
    ],
    "result": "Hafif çift dört, ağır çift iki tam titreşim yapar. İkisi de en uzak konumdan başladıysa bu sürede en yakın konuma sırasıyla dört ve iki kez gelirler."
  },
  "misconceptions": [
    {
      "myth": "Bağı kırınca bağda depolanmış enerji açığa çıkar.",
      "truth": "Kararlı, bağlı durumdaki bir molekülü ayrılmış atomlara dönüştürmek enerji gerektirir; tersine bağ oluştuğunda bu enerji farkı çevreye aktarılır. Bir tepkimenin toplam enerji bilançosu, kırılan ve oluşan bütün bağlarla birlikte diğer etkileri de içerir."
    },
    {
      "myth": "Enerji negatifse kuvvet mutlaka çekicidir.",
      "truth": "Enerji sıfırı seçime bağlıdır; kuvvet eğime bağlıdır. Bu modelde r = 0,5000 Å'de enerji negatifken kuvvet iticidir. Dengedeyse enerji en düşük ama kuvvet sıfırdır."
    },
    {
      "myth": "Kutuplu bağ içeren her molekül kutupludur.",
      "truth": "Bağ yönleri ve simetri belirleyicidir. CO₂'nin kutuplu C=O bağları simetrik doğrusal yapıda kalıcı net dipol bırakmaz; suyun açısal geometrisinde böyle bir iptal yoktur."
    },
    {
      "myth": "Ekrandaki titreşim gerçek molekülün yörüngesidir.",
      "truth": "Ekran klasik bir etkin potansiyel modelinin yavaşlatılmış çözümünü gösterir. Gerçek kuantum titreşim durumları sürekli seçilebilir klasik yörüngeler değildir; sıfır nokta enerjisi de bu hareket hesabında yoktur."
    }
  ],
  "glossary": [
    {
      "term": "Denge bağ uzunluğu",
      "definition": "Seçilen elektronik durumun etkin potansiyel enerjisinin minimum olduğu çekirdekler arası uzaklık."
    },
    {
      "term": "Kuyu derinliği Dₑ",
      "definition": "Ayrılmış atomların enerji düzeyiyle potansiyel minimumu arasındaki fark."
    },
    {
      "term": "İndirgenmiş kütle",
      "definition": "İki cismin göreli hareketini tek kütleyle yazdıran μ = m₁m₂/(m₁ + m₂) niceliği."
    },
    {
      "term": "Anaharmoniklik",
      "definition": "Potansiyelin denge çevresindeki tam bir parabol biçiminden sapması."
    },
    {
      "term": "Dipol momenti",
      "definition": "Pozitif ve negatif yüklerin uzaysal ayrımını büyüklük ve yönüyle anlatan vektörel nicelik."
    },
    {
      "term": "İzotop",
      "definition": "Proton sayısı aynı, nötron sayısı farklı olan atom türü."
    },
    {
      "term": "Sıfır nokta enerjisi",
      "definition": "Bir kuantum sisteminin temel durumunda, seçilen klasik minimumun üzerinde kalan enerji."
    },
    {
      "term": "Paramanyetizma",
      "definition": "O₂ gibi moleküllerde eşleşmemiş elektronların katkısıyla, dış manyetik alanın daha güçlü olduğu bölgeye çekilme eğilimi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Genel Kimya'da Lewis yapıları ve VSEPR ile başlayan yol, Kuantum Kimyası'nda elektronik dalga fonksiyonlarına ve moleküler orbitallere varır. Born–Oppenheimer yaklaşımı, ağır çekirdeklerin hareketiyle elektronların durumunu yaklaşık olarak ayırır; burada kullanılan U(r) böyle bir etkin enerji eğrisi fikridir. Bir eğriyi bilmek, bütün elektronik hesabı yapmış olmak değildir.",
      "Fizik I ve Diferansiyel Denklemler'de μr'' = −dU/dr hareketini, Fizikokimya ve Spektroskopi'de ise izinli titreşim düzeylerini incelersin. Taylor açılımı küçük titreşimde yay modelini verir; yüksek enerjide anaharmoniklik belirginleşir. Sonraki adım, sürekli klasik enerjiyle kuantum düzeyleri arasındaki farkın bir molekülün tayfında nasıl göründüğünü araştırmaktır."
    ],
    "topics": [
      "Genel Kimya: bağ ve molekül geometrisi",
      "Fizik I: küçük salınımlar",
      "Fizikokimya: titreşim spektroskopisi",
      "Kuantum Kimyası: moleküler orbitaller"
    ]
  },
  "quiz": [
    {
      "question": "Bir bağ titreşiminde çekirdekler en uzak konuma geldi. O anda hangi ifade doğrudur?",
      "options": [
        "Kuvvet ve hız birlikte sıfır.",
        "Birbirlerine göre hızları sıfır, kuvvet içe doğru.",
        "Hız en büyük, kuvvet sıfır.",
        "Hız sıfır, kuvvet dışa doğru."
      ],
      "answer": 1,
      "explanation": "Dönüş noktasında uzaklık bir an değişmez. Bağ denge uzaklığından daha uzun olduğu için çekim sürer."
    },
    {
      "question": "İki eş 1 D'lik bağ dipolünün vektörel toplamı ne zaman sıfır olur?",
      "options": [
        "Her açı için",
        "90° açı yapınca",
        "Aynı yöndeyken",
        "Aralarındaki açı 180° olduğunda"
      ],
      "answer": 3,
      "explanation": "Eş ve karşıt vektörler birbirini götürür. Aynı yöndeyken 2 D; 90°'de √2 D olur. Eşit olmayan karşıt vektörlerde ise büyüklük farkı kalır."
    },
    {
      "question": "H₂ modelinde %75 enerjide ölçülen T = 15,172 fs, küçük titreşim T₀ = 7,586 fs. Bu fark tek başına neyi gösterir?",
      "options": [
        "Sayısal çözüm kesinlikle hatalıdır",
        "Atomlar mutlaka ayrılmıştır",
        "Harmonik yaklaşım bu enerjide yeterli değildir",
        "H₂'nin atom kütlesi değişmiştir"
      ],
      "answer": 2,
      "explanation": "Klasik Morse kuramı da T/T₀ = 1/√(1 − 0,75) = 2 verir. Bu fark anaharmonikliktir. Sayısal hatayı ölçmek için sayısal periyodu aynı enerjideki Morse sonucu ile karşılaştırmalısın."
    }
  ],
  "next": [
    {
      "href": "molekul-sekli.html",
      "title": "Molekül Şekli (VSEPR)",
      "why": "Su açısal, metan dörtyüzlü: bağlar ve ortaklanmamış çiftlerin geometriyle ilişkisini derinleştir."
    },
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "T = 2π√(m/k) bağıntısını makroskopik bir sistemde dene; indirgenmiş kütlenin rolünü karşılaştır."
    },
    {
      "href": "atom-orbitalleri.html",
      "title": "Atom Orbitalleri: Hidrojen Benzeri Atomun Kesin Çözümü",
      "why": "Elektronu küçük bir top olarak düşünmenin sınırlarını gör; moleküler orbital kuramının ön koşullarına yaklaş."
    },
    {
      "href": "taylor-serisi.html",
      "title": "Taylor serisi: eğrinin dibindeki parabol",
      "why": "Morse potansiyelinin küçük bir bölgede neden harmonik göründüğünü yaklaşım matematiğiyle incele."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e",
      "url": "https://openstax.org/details/books/chemistry-2e",
      "note": "7.2 kovalent bağ, 7.5 bağ enerjisi, 7.6 yapı ve kutupluluk, 8.4 moleküler orbital kuramı: enerji, geometri ve O₂'nin eşleşmemiş elektronları için."
    },
    {
      "title": "NIST Chemistry WebBook · Hidrojen",
      "url": "https://webbook.nist.gov/cgi/cbook.cgi?ID=C1333740&Mask=FFFF",
      "note": "H₂'nin spektroskopik sabitleri ve denge uzaklığı; sayfanın yuvarlatılmış model parametreleri tam veri uyumu olarak sunulmaz."
    },
    {
      "title": "MIT OpenCourseWare · Morse potansiyeli sorusu",
      "url": "https://ocw.mit.edu/courses/res-8-009-introduction-to-oscillations-and-waves-summer-2017/mitres_8_009su17_final_ind.pdf",
      "note": "Potansiyel minimumu, eğrilik ve küçük titreşim frekansı arasındaki bağı kuran açık ders problemi."
    },
    {
      "title": "Nobel Prize · Modern kimyanın gelişimi",
      "url": "https://www.nobelprize.org/prizes/themes/the-nobel-prize-in-chemistry-the-development-of-modern-chemistry/",
      "note": "Pauling'in kimyasal bağ araştırmaları ve 1954 Nobel Kimya Ödülü için tarihsel dayanak."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki atom arasındaki kuvvet sıfır olduğunda atomlar durur mu?",
    "intro": "Birbirine bağlı iki atomu biraz uzaklaştırıp serbest bıraktığını düşün. Çekirdekler yaklaşırken aralarındaki çekim giderek zayıflıyor. Tam çekim bittiğinde ne oluyor? Bir an için yalnızca aralarındaki uzaklığı izle.",
    "lens": "Sarı nokta çukurun dibinden geçerken üstteki oklara bak. Sonra noktanın kesikli çizginin sol ucuna vardığı anı bul. Bu iki anda hangi büyüklük sıfır oluyor?",
    "practice": "İki bağın ritmini karşılaştır",
    "takeaway": "Dengeyi kuvvetin yön değiştirdiği yerde, dönüşü uzaklığın artmaktan azalmaya ya da azalmaktan artmaya geçtiği yerde ara. Salınımın ne kadar sürdüğünü bulmak için aynı uzaklığa aynı yönde yeniden gelmeyi bekle."
  },
  "moments": {
    "Geniş salınım": {
      "at": 300,
      "question": "Sarı nokta çukurun dibindeyken oklar kayboldu. Çekirdekler şimdi uzaklaşmaya mı başlar, biraz daha yaklaşır mı?",
      "description": "Çizgi yatay ve kuvvet sıfır. Çekirdekler yaklaşırken hız kazandıkları için dengeyi geçerler. Görüntü burada kısa süre bekliyor ama çekirdeklerin birbirine göre hızı en büyük değerinde."
    },
    "Dar salınım": {
      "at": 500,
      "question": "Sarı nokta kesikli çizginin sol ucuna geldi. Çekirdekler arasındaki uzaklık ile okların yönü sana ne söylüyor?",
      "description": "Çekirdekler en yakın konumda. Birbirlerine göre hızları bir an için sıfır. Dışa bakan oklar itmenin sürdüğünü ve aralığın yeniden açılacağını gösteriyor."
    }
  }
};
