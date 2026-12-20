window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektrik-devresi-simulasyonu"] = {
  "slug": "elektrik-devresi-simulasyonu",
  "title": "Doğru Akım Devreleri: Akım Tükenmez, Enerji Paylaşılır",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Bir düğümde akımı iki kola ayır. Bir kolun direnci artarken öteki koldaki akımın hangi koşulda sabit kaldığını keşfet.",
  "hook": "Bir bağlantı noktasına giren yük nereye gider? İki lambanın önünde tel çatallanıyor, sonra yeniden birleşiyor. Bir saniye boyunca her telden geçen yükleri sayabilseydin hangi iki sayının toplamını üçüncü telde bulurdun?",
  "predict": "Bir tur boyunca üst kapıdan sekiz paket geçerse alttan kaç paket geçmesini beklersin?",
  "transfer": {
    "prompt": "İki paralel kolun akımları 3 A ve 2 A. Birisi kaynaktan iki saniyede 5 coulomb geçtiğini söylüyor. Hangi adımı atladı?",
    "answer": "5 A saniye başına geçen yüktür. İki saniye boyunca akım aynıysa toplam 10 coulomb geçer. Kollara giden 6 ve 4 coulomb da bu toplamı verir."
  },
  "bigIdea": "Akım, bir kesitten birim zamanda geçen yüktür. Bir lamba elektrik enerjisini ışığa ve ısıya dönüştürür. Kararlı durumda lambadan çıkan yük miktarı girene eşittir.",
  "story": [
    "1820'lerin ortasında Köln'deki Cizvit lisesinde matematik ve fizik öğreten Georg Simon Ohm'un sorusu basitti: bir telin uzunluğu, içinden geçen akımı nasıl değiştirir? Önce Volta pilleriyle denedi, ama pillerin gerilimi ve iç direnci ölçüm sürerken değişiyordu. Bu yüzden kaynak olarak bir <strong>termoçift</strong> kullandı: eklemleri farklı sıcaklıkta tutulan iki farklı metalin ürettiği, çok daha kararlı bir gerilim. Akımı bir galvanometreyle, yani akımın saptırdığı mıknatıslı bir iğneyle ölçtü ve devreye farklı uzunlukta, kalınlıkta ve malzemeden deney telleri bağladı. Veriler tek bir bağıntıya oturdu: <em>x = a/(b + ℓ)</em>; x iğnenin okuması, ℓ deney telinin uzunluğu. Bugünkü dille <em>I = ε/(r + R)</em>: kaynağın EMK'sı bölü kendi iç direnciyle dış devrenin direncinin toplamı. Sayfadaki <strong>Formül ε/(R<sub>eş</sub> + r)</strong> kutusu, Ohm'un 1827'de Berlin'de yayımladığı <em>Die galvanische Kette, mathematisch bearbeitet</em> (Galvanik Devrenin Matematiksel İncelemesi) kitabındaki bağıntının bugünkü yazılışıdır.",
    "Kitap soğuk karşılandı. Sık aktarılan bir anlatıya göre eleştirmenler onu 'çıplak hayallerden örülmüş bir ağ' diye küçümsedi, bir bakan da böyle sapkın fikirleri savunan birinin bilim öğretmeye layık olmadığını söyledi; bu alıntıların kaynakları zayıftır ve düşmanlığın boyutu tarihçiler arasında tartışmalıdır. Belgelenen kısım şu: Ohm okulundaki görevinden ayrıldı, 1833'te Nürnberg Politeknik Okulu'na geçti; yasası 1840'larda genel kabul gördü ve Londra Kraliyet Cemiyeti 1841'de ona Copley Madalyası'nı verdi. Aynı orantıyı 1781'de Henry Cavendish de bulmuştu: tuzlu su dolu cam tüplerden geçen akımı, devreyi kendi bedeniyle tamamlayıp hissettiği çarpmanın şiddetiyle ölçerek. Cavendish sonuçlarını yayımlamadı; notları ancak 1879'da James Clerk Maxwell'in derlemesiyle gün yüzüne çıktı. Ohm'un bağıntısı tek halkalı bir devreyi anlatıyordu. Kollara ayrılan bir ağı bütünüyle çözen iki kuralı 1845'te, 21 yaşına bastığı yıl, Königsberg Üniversitesi'nin matematik-fizik seminerinde bir ödev üzerinde çalışan öğrenci <strong>Gustav Robert Kirchhoff</strong> yazdı: biri düğümlerde akımın, öbürü kapalı yollarda gerilimin hesabını tutuyordu. Seminer ödevi sonra doktora tezi oldu.",
    "Ölçüm de güç de aynı yıllarda soru oldu. Samuel Hunter Christie 1833'te farklı kalınlıktaki tellerin dirençlerini karşılaştırmak için dört kollu, 'elmas' biçimli bir düzenek yayımlamıştı; yöntem on yıl boyunca pek ilgi görmedi. 1843'te telgrafın öncülerinden Charles Wheatstone, Kraliyet Cemiyeti'ndeki Bakerian konferansında düzeneği direnç ölçmek için geliştirdi ve Christie'nin buluşu olarak sundu; köprü yine de onun adıyla anıldı. St. Petersburg'da ise Moritz von Jacobi (Kirchhoff'un seminerini yönetenlerden matematikçi C. G. J. Jacobi'nin ağabeyi) elektrik motorları üzerinde çalışıyordu: 1839'da yaptığı pille çalışan tekne, Neva Nehri'nde 14 yolcuyu akıntıya karşı saatte yaklaşık 5 km hızla taşıdı. Jacobi 1840 dolaylarında bir kaynağın en büyük gücü, yükün direnci kaynağın iç direncine eşitken verdiğini yayımladı. Aktarılana göre James Joule bundan, pille çalışan bir motorun veriminin yüzde 50'yi aşamayacağı sonucunu çıkardı. 1880'de Edison'ın ekibinde (kaynaklar Edison'ı ya da yardımcısı Francis Upton'ı anar) yanılgı düzeltildi: hedef en büyük güç değil verimse, kaynağın iç direnci yükünkinden çok küçük olmalıdır. Bu fikirle yaklaşık yüzde 90 verime ulaştılar.",
    "Kirchhoff denklemlerini elle çözmek birkaç ilmekte kolaydır, binlerce transistörlü bir yongada imkânsız. 1973'te Berkeley'de Laurence Nagel ve danışmanı Donald Pederson <strong>SPICE</strong> adlı devre benzetim programını tanıttı. İlk sürüm düz düğüm analizi kullanıyordu; bu yöntem bobinleri ve uçlarından hiçbiri toprağa bağlı olmayan 'yüzen' gerilim kaynaklarını temsil etmekte zorlanır. Ho, Ruehli ve Brennan'ın 1975'te yayımladığı <strong>değiştirilmiş düğüm analizi</strong> (MNA), gerilim kaynaklarının akımlarını da bilinmeyenlere ekleyerek bu sorunu çözdü ve aynı yıl çıkan SPICE2 yöntemi benimsedi. Kaynak koduyla birlikte kamu malı olarak dağıtılan program dünya standardı oldu; İngilizcede 'bir devreyi SPICE'lamak' bugün de benzetimini yapmak demektir. Bu sayfanın çözücüsü aynı fikrin minyatürüdür: her tel ve kapalı anahtar 0 voltluk bir kaynak olarak girer, böylece akımları da çözülür; varsayılan karma devre 12 bilinmeyenli bir sistemdir."
  ],
  "core": [
    {
      "heading": "Ölçüm süresini sabitle",
      "body": "Bir saniyede üç coulomb yük geçiyorsa akım üç amperdir. Aynı kesitten iki saniyede altı coulomb geçmesi de aynı akımı gösterir. İki sayacın okumalarını karşılaştırırken sürelerine bak.",
      "formula": "I = n·q·v<sub>d</sub>·A<br>J = σE, &nbsp;σ = nq²τ/m &nbsp;⇒&nbsp; V = I·R, &nbsp;R = ρL/A",
      "formulaNote": "n serbest elektron yoğunluğu (bakırda yaklaşık 8.5×10²⁸ m⁻³), A kesit alanı, m elektron kütlesi, σ iletkenlik, ρ = 1/σ özdirenç (bakırda 1.7×10⁻⁸ Ω·m). Ohm yasası bir doğa yasası değil, metallerde geniş bir aralıkta geçerli bir malzeme davranışıdır; diyotta bozulur, ısınan lamba telinde de direnç sıcaklıkla değiştiği için I–V eğrisi doğru olmaz.",
      "advancedFormula": true,
      "more": "Akım, gerilim ve Ohm yasası: telin içinden bakış",
      "further": [
        "<strong>Akım</strong> (I), bir kesitten saniyede geçen yüktür: 1 A, saniyede 1 coulomb, yani yaklaşık 6.2×10¹⁸ elektron. <strong>Gerilim</strong> (potansiyel fark, V), birim yük başına enerji farkıdır: 1 V, her coulomb için 1 joule. Bakırda serbest elektronlar saniyede yaklaşık 1.6×10⁶ m hızla gelişigüzel koşturur; tel boyunca bir elektrik alan kurulunca bu kalabalığa küçücük bir ortak kayma eklenir: <strong>sürüklenme hızı</strong>. Paul Drude'un 1900'de kurduğu modelde alan, her elektronu iki çarpışma arasındaki ortalama τ süresi boyunca ivmelendirir; çarpışmalar kazanılan ortak hızı her seferinde dağıttığı için ortalama kayma alanla orantılı kalır: v<sub>d</sub> = qEτ/m. Akım yoğunluğu J = nqv<sub>d</sub> buradan J = σE biçimini alır: mikroskobik Ohm yasası; telin tamamı için V = I·R. Bakırda τ ≈ 2.5×10⁻¹⁴ s'dir, elektron iki çarpışma arasında yaklaşık 40 nm yol alır. Bugün saçılmanın kafes titreşimlerinden ve kusurlardan geldiğini biliyoruz. Kayma saniyede milimetrenin kesirleri kadardır; lambanın düğmeye basar basmaz yanması, alanın tel boyunca ışık hızının büyük bir kesriyle kurulmasındandır."
      ]
    },
    {
      "heading": "İki ayrı güzergâh",
      "body": "Birbirine paralel iki kol aynı iki noktayı birleştirir. Bu yüzden iki kolun gerilimi eşittir. Gerilimi her kolun kendi direncine böldüğünde o koldan geçen akımı bulursun.",
      "formula": "R<sub>eş</sub> = R₁ + R₂ + R₃ &nbsp;(seri)<br>1/R<sub>eş</sub> = 1/R₁ + 1/R₂ + 1/R₃ &nbsp;(paralel)",
      "formulaNote": "İki paralel direnç için kısa yol R₁R₂/(R₁ + R₂): çarpım bölü toplam. Seri iki dirençli bir gerilim bölücüde R₂'nin payı R₂/(R₁ + R₂)'dir.",
      "advancedFormula": true,
      "more": "Seri ve paralel: eşdeğer direnç",
      "further": [
        "Seri bağlı dirençlerden aynı akım geçer ve gerilimler toplanır; bu yüzden dirençler de toplanır, her direnç gerilimden kendi direnci oranında pay alır (<strong>gerilim bölücü</strong>). Paralel kollar aynı iki düğüme bağlıdır: gerilim ortaktır, akımlar toplanır, dolayısıyla dirençlerin tersi olan <strong>iletkenlikler</strong> (G = 1/R) toplanır. Paralel eşdeğer her zaman en küçük koldan da küçüktür: üç tane 24 Ω'luk lamba paralelde 8 Ω eder. Sayfanın varsayılan karma devresinde R₂ ∥ R₃ = 30·20/50 = 12 Ω, R<sub>eş</sub> = 20 + 12 = 32 Ω'dur; 0.5 Ω'luk iç direnç de eklenince sayfa I = 12 V / 32.5 Ω = 369.2 mA ölçer. Seri-paralel indirgemenin bittiği yer Wheatstone köprüsüdür: galvanometre iki kolu ne seri ne paralel biçimde birbirine bağlar. Orada Δ–Y dönüşümü ya da Kirchhoff denklemleri gerekir."
      ]
    },
    {
      "heading": "Düğümde say, döngüde izle",
      "body": "Bir düğümde giren ve çıkan yükleri karşılaştır. Ardından kapalı bir yol boyunca birim yükün kazandığı ve verdiği enerjiyi izle. İlk hesap akımları, ikinci hesap gerilim değişimlerini birbirine bağlar.",
      "formula": "Σ<sub>düğüm</sub> I = 0 &nbsp;&nbsp;·&nbsp;&nbsp; Σ<sub>ilmek</sub> ΔV = 0",
      "formulaNote": "Sayfadaki Kirchhoff denetimi tablosu her düğüm ve ilmek için bu toplamı gösterir; 10⁻¹⁵ mertebesindeki artıklar kayan nokta yuvarlamasıdır.",
      "advancedFormula": true,
      "more": "Kirchhoff yasaları: yük ve enerji korunur",
      "further": [
        "<strong>Akım yasası (KAY)</strong>: bir düğüme giren akımların toplamı çıkanlarınkine eşittir. Kararlı durumda tellerde yük birikmez; KAY, yük korunumunun devre dilidir. <strong>Gerilim yasası (KGY)</strong>: kapalı bir ilmek boyunca bütün gerilim artışları ve düşüşlerinin toplamı sıfırdır. Durağan elektrik alan korunumludur; ilmeği dolaşıp başladığı yere dönen bir yük için pilin kazandırdığı enerji, dirençlerde ısıya dönen enerjiye eşittir. n düğümlü, b kollu bağlı bir devrede n − 1 bağımsız akım denklemi ve b − n + 1 bağımsız ilmek vardır; toplam b denklem, b kol akımını belirler. Sayfanın köprü devresinde dört düğümün dördü de tabloda yazılıdır ama biri ötekilerden çıkar; üç KGY satırı da altı kollu, dört düğümlü ağın tam 6 − 4 + 1 = 3 bağımsız ilmeğidir. Yasalar toplu eleman varsayımına dayanır: devre, sinyalin dalga boyundan çok küçük olmalı ve değişen manyetik akı elemanların içinde kalmalıdır."
      ]
    },
    {
      "heading": "Gerilim neden düşebilir?",
      "body": "İdeal bir kaynak uç gerilimini sabit tutar. Gerçek bir pilde iç direnç nedeniyle akım arttıkça pil içinde daha çok gerilim düşer. Yeni bir kol açmak mevcut lambayı da etkileyebilir.",
      "formula": "V = ε − I·r<br>εI = I²r + VI, &nbsp;η = R/(R + r)",
      "formulaNote": "ε ve r pilin, R dış devrenin özelliğidir. Gerçek bir pilde r sabit değildir; pil boşaldıkça, soğudukça ve yaşlandıkça büyür.",
      "advancedFormula": true,
      "more": "EMK, uç gerilimi ve iç direnç",
      "further": [
        "Bir pilin <strong>elektromotor kuvveti</strong> (EMK, ε), kimyasal tepkimenin birim yüke kazandırdığı enerjidir; adına rağmen bir kuvvet değil, voltla ölçülen bir enerji/yük oranıdır. Akım çekildiğinde yükler pilin içindeki elektrolitten ve elektrotlardan da geçer; bu yolun direnci <strong>iç direnç</strong> r'dir. Uçlarda ölçtüğün gerilim bu yüzden ε'dan I·r kadar düşüktür. Açık devrede (I = 0) uç gerilimi tam ε'dur; uçlar kısa devre edilirse akım ε/r'ye çıkar ve bütün güç pilin içinde ısınır. Kaynağın verdiği güç εI, iç dirençteki I²r ile dış devreye giden VI arasında paylaşılır; dış devrenin payı, yani verim, R/(R + r)'dir. Sayfadaki grafik bunu geometriye çevirir: amber kaynak doğrusu V = ε − I·r ile turkuaz yük doğrusu V = R<sub>eş</sub>·I'nın kesiştiği nokta devrenin çalışma noktasıdır."
      ]
    },
    {
      "heading": "En çok güç hangi yükte?",
      "body": "Yük direnci çok büyükse az akım geçer. Çok küçükse yükün uçlarında az gerilim kalır. İkisinin çarpımı olan güç, iç direnci bulunan basit bir kaynakta bu iki ucun arasında en büyük değerini alır.",
      "formula": "G·v = i<br>P<sub>L</sub> = V<sub>th</sub>²R<sub>L</sub>/(R<sub>L</sub> + R<sub>th</sub>)²<br>dP<sub>L</sub>/dR<sub>L</sub> = V<sub>th</sub>²(R<sub>th</sub> − R<sub>L</sub>)/(R<sub>L</sub> + R<sub>th</sub>)³ = 0 ⇒ R<sub>L</sub> = R<sub>th</sub>, &nbsp;P<sub>max</sub> = V<sub>th</sub>²/(4R<sub>th</sub>)",
      "formulaNote": "G'nin köşegeninde bir düğüme bağlı iletkenliklerin toplamı, köşegen dışında komşu iletkenliklerin eksisi durur. Türev, R<sub>L</sub> R<sub>th</sub>'den küçükken artı, büyükken eksidir; uç nokta bu yüzden bir tepedir. Sayfada Thevenin kaynağı pilin kendisidir: 12 V ve 0.5 Ω için en büyük güç 12²/(4 × 0.5) = 72 W.",
      "advancedFormula": true,
      "more": "Düğüm analizi, Thevenin ve en büyük güç",
      "further": [
        "Bir düğümü toprak (0 V) seçip öteki düğüm potansiyellerini bilinmeyen alırsan, her düğümde KAY ile Ohm yasası birleşir ve devre bir doğrusal sisteme dönüşür: <strong>G·v = i</strong>. G simetrik bir iletkenlik matrisidir; her düğüm bir yoldan toprağa bağlıysa tersinirdir ve çözüm tektir. Gerilim kaynaklarının akımlarını da bilinmeyenlere ekleyen biçime <strong>değiştirilmiş düğüm analizi</strong> (MNA) denir; sayfa her ayarda böyle bir sistemi Gauss yok etmesiyle çözer. Doğrusallığın armağanı <strong>Thevenin teoremidir</strong>: dirençler ve kaynaklardan oluşan her ağ, iki ucundan bakınca tek bir V<sub>th</sub> kaynağı ile ona seri bir R<sub>th</sub>'ye eşdeğerdir. Yük gücünün R<sub>L</sub>'ye göre türevi R<sub>L</sub> = R<sub>th</sub>'de sıfırdır: en büyük güç bu eşleşmede aktarılır; kaynak gerçekten ε ile r'den oluşuyorsa, sayfadaki gibi, o anda verim tam yüzde 50'dir. Wheatstone köprüsünde galvanometrenin gördüğü V<sub>th</sub>, R₁/R₂ = R₃/R₄ iken sıfırdır; galvanometrenin direnci ne olursa olsun I<sub>g</sub> = V<sub>th</sub>/(R<sub>th</sub> + R<sub>g</sub>) = 0.",
        "<strong>Dengesi bozulmuş köprü: Thevenin ve düğüm analizi</strong>",
        "Sayfadaki Wheatstone köprüsünde ε = 12 V ve iç direnç r = 0 olsun; R₁ = 100 Ω, R₂ = 200 Ω, R₃ = 150 Ω, galvanometrenin direnci R<sub>g</sub> = 100 Ω. Denge için R₄ = R₂R₃/R₁ = 300 Ω gerekirken yerine 270 Ω'luk bir direnç takılmış. Galvanometreden geçen akımı Thevenin eşdeğeriyle bul, sonucu düğüm analiziyle (G·v = i) doğrula ve sayfayla karşılaştır.",
        "<strong>Thevenin gerilimi.</strong> Galvanometreyi söküp B ile D arasındaki açık devre gerilimini bul. A = 12 V, C = 0 V olduğundan iki kol birer gerilim bölücüdür: V<sub>B</sub> = 12 V × 200/300 = 8.000 V, V<sub>D</sub> = 12 V × 270/420 = 7.714 V. Fark V<sub>th</sub> = V<sub>B</sub> − V<sub>D</sub> = 2/7 V ≈ 0.2857 V; B daha yüksek potansiyeldedir.",
        "<strong>Thevenin direnci.</strong> İdeal kaynağı kısa devre say: A ile C aynı düğüm olur. B'den bakınca R₁ ile R₂, D'den bakınca R₃ ile R₄ paraleldir ve bu iki çift B–D arasında seri durur: R<sub>th</sub> = 100·200/300 Ω + 150·270/420 Ω = 66.67 Ω + 96.43 Ω = 163.1 Ω.",
        "<strong>Galvanometreyi geri tak.</strong> Thevenin devresi tek bir ilmektir: I<sub>g</sub> = V<sub>th</sub>/(R<sub>th</sub> + R<sub>g</sub>) = 0.2857 V / 263.1 Ω ≈ 1.086×10⁻³ A = 1.086 mA, B'den D'ye. Galvanometrenin uçlarındaki gerilim I<sub>g</sub>R<sub>g</sub> ≈ 0.109 V'tur, köprüye uygulanan 12 V'un yüzde birinden az.",
        "<strong>Düğüm analiziyle doğrula.</strong> Bilinmeyenler V<sub>B</sub> ve V<sub>D</sub>; B ve D'de KAY yaz: (V<sub>B</sub> − 12)/100 + V<sub>B</sub>/200 + (V<sub>B</sub> − V<sub>D</sub>)/100 = 0 ve (V<sub>D</sub> − 12)/150 + V<sub>D</sub>/270 + (V<sub>D</sub> − V<sub>B</sub>)/100 = 0. Matris biçimi: G = [0.02500 −0.01000; −0.01000 0.02037] S, i = [0.1200; 0.0800] A, det G = 4.093×10⁻⁴ S². Cramer kuralı V<sub>B</sub> = 7.928 V, V<sub>D</sub> = 7.819 V verir; I<sub>g</sub> = 0.1086 V / 100 Ω = 1.086 mA.",
        "<strong>Sayfada dene.</strong> Hazır deney menüsünden “Köprü dengesi: 100, 200, 150, 300 Ω” seçeneğini seç, İç direnç r kaydırıcısını 0.00 Ω'a, R₄ kaydırıcısını bir adım sola, 270 Ω'a çek. Ölçülen I<sub>g</sub> ve Thevenin kutuları 1.086 mA, formül notu V<sub>th</sub> = 286 mV ve R<sub>th</sub> = 163 Ω, düğüm notu B = 7.93 V ve D = 7.82 V gösterir.",
        "Köprünün iki orta düğümü aynı potansiyelde olsaydı ölçü aletinden akım geçmezdi. Dirençteki %10’luk sapma, açık devrede yaklaşık 0,29 V fark oluşturur. Ölçü aleti bağlanınca akım B’den D’ye yaklaşık 1,09 mA’dır. Pilin 0,50 Ω iç direnci hesaba katıldığında bu değer yaklaşık 1,083 mA olur."
      ]
    }
  ],
  "lab": {
    "intro": "<a href=\"#ikinci-lamba-atolyesi\">İkinci lamba yanınca parlaklığı tahmin et.</a> Ardından ideal kaynakla iç direnci olan pili karşılaştır.",
    "experiments": [
      {
        "title": "Gerilimi kim paylaşır?",
        "predict": "Üç özdeş lamba 12 V’u hangi bağlantıda eşit paylaşır?",
        "do": "Hazır deneylerden üç özdeş lambanın seri bağlandığı örneği aç. Her birinin gerilimini oku. Paralel bağlantıda aynı ölçümü tekrarla.",
        "observe": "Seri bağlı üç lambanın her birinde 4 V, paralelde her birinde 12 V görülür.",
        "explain": "Seride aynı akım eşit dirençlerde eşit gerilim düşürür. Paralelde her kol kaynağın iki ucuna bağlıdır.",
        "id": "deney-uc-lamba-seri-mi-paralel-mi"
      },
      {
        "title": "Uç gerilimi sabit mi?",
        "predict": "İç direnci olan pil daha fazla akım verdiğinde uç gerilimi yükselir mi?",
        "do": "Hafif yük örneğinde uç gerilimini ve akımı kaydet. Ağır yükü seçip güç dengesi çiziminde pilin kendi kaybını bul.",
        "observe": "Hafif yükte yaklaşık 11,99 V okunur. Akım artınca uç gerilimi azalır.",
        "explain": "İç dirençteki gerilim düşümü akımla orantılıdır.",
        "id": "deney-pil-zorlaninca-ic-direnc-ve-uc-gerilimi"
      },
      {
        "title": "Aynı güç aynı verim mi?",
        "predict": "Yüke aynı gücü veren iki devre pilde aynı gücü mü harcar?",
        "do": "En büyük güç örneğinde yük direncini önce 1 Ω, sonra yaklaşık 0,25 Ω yap. Her ikisinde de yük gücünü ve verimi oku.",
        "observe": "Yükte 64 W sağlayan iki ayarın kaynak akımları farklıdır.",
        "explain": "Pil içindeki kayıp akımın karesiyle arttığı için yüksek akımlı çözüm daha az verimlidir.",
        "id": "deney-ayni-64-w-iki-farkli-verim"
      },
      {
        "title": "Köprüde sessiz kol",
        "predict": "İki ucu da 7,98 V gösteren bir dirençten akım geçer mi?",
        "do": "Köprü dengesi örneğinde B ve D noktalarının potansiyellerini karşılaştır. Ardından dördüncü direnci bir adım değiştirip orta koldaki akımı oku.",
        "observe": "Köprü dengesinde iki uç arasındaki fark sıfırdır. Orta koldan akım geçmez.",
        "explain": "Akımı belirleyen iki noktanın birbirine göre gerilimidir.",
        "id": "deney-sifiri-olcmek-wheatstone-dengesi"
      }
    ]
  },
  "wow": [
    {
      "title": "Saatte iki metre bile değil",
      "body": "10 A taşıyan 1.5 mm²'lik bir bakır telde, serbest elektron yoğunluğu n ≈ 8.5×10²⁸ m⁻³ alınırsa sürüklenme hızı v<sub>d</sub> = I/(nqA) = 10 A / (8.5×10²⁸ m⁻³ × 1.6×10⁻¹⁹ C × 1.5×10⁻⁶ m²) ≈ 4.9×10⁻⁴ m/s çıkar: saatte yaklaşık 1.8 metre. Bir metrelik kabloyu baştan sona geçmek yarım saatten uzun sürer. Oysa aynı elektronlar gelişigüzel hareketlerinde saniyede yaklaşık 1.6 milyon metre koşturur, sürüklenmenin üç milyar katından hızlı. Bir elektronun tek bir milimetre kayması iki saniye sürer; o iki saniyede, ışık hızının yarısıyla bile ilerleyen bir sinyal Dünya'nın çevresini yedi kezden fazla dolaşır."
    },
    {
      "title": "Bir ohm, iki doğa sabitinden",
      "body": "1980'de Klaus von Klitzing, çok soğutulmuş ve güçlü bir manyetik alana konmuş iki boyutlu bir elektron tabakasında Hall direncinin basamak basamak değiştiğini buldu. Basamaklar, ölçülen parçanın biçiminden ve malzemesinin ayrıntılarından bağımsız olarak R<sub>K</sub>/i değerlerine oturuyordu (i = 1, 2, 3…); R<sub>K</sub> = h/e² yalnızca Planck sabitinden ve elektronun yükünden oluşur. Keşif ona 1985 Nobel Fizik Ödülü'nü getirdi ve 1990'dan beri dünyanın direnç standartları bu etkiyle ayarlanıyor. 20 Mayıs 2019'da SI'da h ve e kesin değerlerle sabitlenince R<sub>K</sub> de kesinleşti: 25 812.807 45… Ω. Sayfadaki her direnç kaydırıcısının birimi artık bu iki sabite bağlıdır: 1 Ω, h/e²'nin tam 25 812.807 45…'te biridir."
    },
    {
      "title": "Kirchhoff'un ağaçları",
      "body": "1847'de Kirchhoff devre denklemlerinin genel çözümünü bugün <strong>kapsayan ağaç</strong> dediğimiz kol kümeleri üzerinden yazdı: bütün düğümlere dokunan ama hiç kapalı yol kurmayan kollar. 'Ağaç' adını on yıl sonra Arthur Cayley koydu. Makaleden çizge kuramının matris-ağaç teoremi çıktı: Laplace matrisinden aynı sıradaki satırı ve sütunu silip determinantını alırsan kapsayan ağaç sayısı çıkar. Düğüm analizindeki G matrisi tam da devrenin ağırlıklı Laplace matrisidir: toprak satırı ve sütunu silinince kalan determinant, bütün kapsayan ağaçlardaki iletkenlik çarpımlarının toplamıdır. Pil koluyla dört düğümün her çiftini bağlayan Wheatstone köprüsünün, Cayley formülüne göre 4⁴⁻² = 16 kapsayan ağacı vardır."
    }
  ],
  "worked": {
    "title": "İkinci lamba yanınca",
    "prompt": "12 V ideal kaynağa bağlı 6 Ω direnç var. Anahtarla 12 Ω ikinci direnci paralel bağladığında ilk akım ve toplam akım ne olur?",
    "steps": [
      "İlk koldan 12/6 = 2 A geçer.",
      "Yeni kolun uçlarında da 12 V vardır. İkinci akım 12/12 = 1 A.",
      "Düğümde iki akımı topla. Kaynak 2 + 1 = 3 A verir."
    ],
    "result": "İlk kolun gerilimi ve direnci korunur. İkinci kol için gereken ek akımı kaynak sağlar."
  },
  "misconceptions": [
    {
      "myth": "Akım ilk lambada harcanır; sonraki lambalara daha az kalır.",
      "truth": "Seri bağlı lambaların hepsinden aynı akım geçer: “Özdeş lambalar seri” deneyinde üçünden de 167 mA akar ve her KAY satırı 166.7 − 166.7 mA verir. Akım kollara ayrılınca da kaybolmaz: varsayılan karma devrede A düğümünün satırı 369.2 − 147.7 − 221.5 mA'dir, toplam sıfır. Harcanan akım değil enerjidir: seride her lambada yüklerin potansiyeli 4.00 V düşer (düğümler 12.0, 8.00 ve 4.00 V) ve lambalar bu enerjiyi ışığa ve ısıya çevirir."
    },
    {
      "myth": "Yükü en iyi beslemek için kaynağın iç direnci yükün direncine eşit olmalıdır.",
      "truth": "En büyük güç teoremi tersine okunmaz: iç direnç r verildiğinde en iyi yükü seçer (R<sub>L</sub> = r), ama yük verildiğinde en iyi iç direnç sıfırdır. Maksimum güç aktarımı devresinde R<sub>L</sub> etiketi 1.00 Ω iken İç direnç r'yi 1.00 Ω'dan 0.50 Ω'a, sonra 0.00 Ω'a indir: Ölçülen yük gücü 36.00 W'tan 64.00 W'a ve 144.0 W'a çıkar, En büyük P<sub>max</sub> kutusu da 'sınırsız (r = 0)' yazar. Kaynağı sen tasarlıyorsan iç direnci olabildiğince küçültürsün; Edison'ın ekibinin 1880'de yaptığı da buydu."
    },
    {
      "myth": "Düğmeye basınca elektronlar pilden lambaya ışık hızıyla koşar.",
      "truth": "Elektronların ortalama sürüklenme hızı saniyede milimetrenin kesirleri kadardır. Hızla ilerleyen şey alandır: tel boyunca yüzey yükleri yeniden dağılır ve her yerdeki elektronlar neredeyse aynı anda kaymaya başlar; lambayı yakan elektronlar zaten lambanın telindedir. Kirchhoff 1857'de dirençsiz bir telde bu sinyalin ışık hızıyla ilerleyeceğini hesaplamıştı; gerçek kablolarda hız, yalıtkana bağlı olarak bunun bir kesridir. Sayfada Elektronların sürüklenme yönünü göster kutusunu işaretlersen noktalar akıma ters yönde akar; hızları gerçek hız değil, akımla orantılı bir görsel ölçektir."
    },
    {
      "myth": "Paralel kollar birbirinden bağımsızdır; yeni bir lamba eklemek ötekileri etkilemez.",
      "truth": "Yalnızca iç direnci sıfır olan ideal bir kaynakta doğru. “Özdeş lambalar paralel” deneyinde İç direnç r'yi 0.50 Ω yap, sonra Direnç sayısı menüsünde önce 1'i, ardından 3'ü seç: toplam akım 489.8 mA'den 1.412 A'e çıkar, uç gerilimi 11.76 V'tan 11.29 V'a iner, ilk lambanın gücü 5.76 W'tan 5.31 W'a düşer ve parlaklığı yüzde 96'dan yüzde 89'a iner. Evde güçlü bir cihaz devreye girince ışıkların bir an titremesinin nedeni de budur: hattın ve kaynağın direnci sıfır değildir."
    }
  ],
  "glossary": [
    {
      "term": "Elektrik akımı (I)",
      "definition": "Bir kesitten birim zamanda geçen net yük, I = dQ/dt; birimi amperdir (1 A = 1 C/s)."
    },
    {
      "term": "Potansiyel fark (gerilim, V)",
      "definition": "İki nokta arasında birim yükün enerjisindeki fark; birimi volttur (1 V = 1 J/C)."
    },
    {
      "term": "Direnç (R) ve özdirenç (ρ)",
      "definition": "Direnç R = V/I bir elemanın akıma karşı koyuşudur (ohm); özdirenç malzemenin özelliğidir ve R = ρL/A ile telin boyutlarına bağlanır."
    },
    {
      "term": "EMK (ε) ve iç direnç (r)",
      "definition": "EMK kaynağın birim yüke kazandırdığı enerjidir (açık devredeki uç gerilimi, volt cinsinden; bir kuvvet değil), iç direnç ise kaynağın kendi direncidir ve akım çekildikçe uç gerilimini V = ε − I·r'ye düşürür."
    },
    {
      "term": "Sürüklenme hızı",
      "definition": "Serbest yüklerin gelişigüzel hareketinin üstüne binen ortalama hız; bakır tellerde tipik olarak 10⁻⁴ m/s mertebesindedir."
    },
    {
      "term": "Düğüm ve ilmek",
      "definition": "Düğüm iki ya da daha çok elemanın birleştiği bağlantı noktası, ilmek ise devrede başladığı yere dönen kapalı yoldur; KAY düğümlerde, KGY ilmeklerde yazılır."
    },
    {
      "term": "Thevenin eşdeğeri",
      "definition": "Doğrusal bir ağın iki ucundan bakınca yerine konabilen tek bir V<sub>th</sub> kaynağı ile ona seri tek bir R<sub>th</sub> direnci."
    },
    {
      "term": "Wheatstone köprüsü",
      "definition": "Dört direncin elmas biçiminde bağlanıp köşegenine galvanometre konduğu düzenek; R₁/R₂ = R₃/R₄ iken galvanometreden akım geçmez ve bilinmeyen bir direnç üç bilinenden bulunur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede devre bir formüller listesidir; üniversitede bir doğrusal cebir problemidir. <strong>Fizik II</strong> dersinde Kirchhoff yasaları elektromanyetizmanın durağan hâlinden çıkarılır: KGY, ∮E·dl = 0'ın; KAY, kararlı akımda yük korunumunun (∇·J = 0) devre biçimidir. <strong>Devre Analizi</strong> dersinde düğüm ve ilmek yöntemleri sistematik hâle gelir; Thevenin ve Norton eşdeğerleri ile <strong>süperpozisyon</strong>, yani her kaynağın etkisini ayrı ayrı hesaplayıp toplamak, doğrusallığın doğrudan sonuçlarıdır. <strong>Sayısal Yöntemler</strong> ya da Lineer Cebir dersinde G·v = i'yi çözen Gauss yok etmesi, LU ayrışımı ve seyrek matris teknikleri öğrenilir. Büyük bir yonga benzetiminde G'nin neredeyse bütün elemanları sıfırdır; işlem yükü bilinmeyen sayısının küpüyle büyüyen yoğun Gauss yok etmesi orada işe yaramaz, bu seyrekliği kullanan yöntemler gerekir.",
      "Sayfanın bilerek dışarıda bıraktığı şey zamandır. Devreye bir kondansatör ya da bobin eklenince Kirchhoff denklemleri diferansiyel denkleme dönüşür: RC devresinde gerilim τ = RC zaman sabitiyle üstel olarak yükselir ve SPICE'ın geçici durum analizi bu denklemleri küçük zaman adımlarıyla çözer. Alternatif akımda direnç yerini karmaşık <strong>empedansa</strong> bırakır, en büyük güç koşulu Z<sub>L</sub> = Z<sub>th</sub>* olur. <strong>Elektronik</strong> dersinde diyot ve transistör gibi doğrusal olmayan elemanlar gelir; SPICE bunları her yinelemede doğrusallaştırıp Newton–Raphson yöntemiyle yine G·v = i biçimine indirger. Ölçek büyüdükçe Kirchhoff'un kendisi de sınırına varır: devrenin boyu sinyalin dalga boyuna yaklaşınca teller iletim hattına dönüşür ve toplu eleman modeli bozulur; bunu <strong>Elektromanyetik Teori</strong> dersinde Maxwell denklemlerinden görürsün."
    ],
    "topics": [
      "Fizik II: akım, direnç ve DC devreler",
      "Devre Analizi: düğüm ve ilmek yöntemleri",
      "Thevenin, Norton ve süperpozisyon",
      "Sayısal Yöntemler: doğrusal sistemler ve LU ayrışımı",
      "SPICE ile devre benzetimi",
      "RC ve RL geçici durumları",
      "Elektronik: doğrusal olmayan elemanlar",
      "Elektromanyetik Teori: iletim hatları"
    ]
  },
  "quiz": [
    {
      "question": "6 V uç geriliminde 3 Ω dirençten ne kadar akım geçer?",
      "answer": 1,
      "options": [
        "3 A",
        "2 A",
        "9 A",
        "18 A"
      ],
      "explanation": "Gerilimi dirence böl. 6/3 = 2 amper elde edilir."
    },
    {
      "question": "Bir düğüme 7 A giriyor. İki çıkıştan biri 4 A. Öteki kaç?",
      "answer": 3,
      "options": [
        "7 A",
        "11 A",
        "4 A",
        "3 A"
      ],
      "explanation": "Yük birikmediğinde 4 + 3 = 7 amper olmalıdır."
    },
    {
      "question": "İdeal kaynakta yeni bir paralel kol eklenince eski kolun gerilimi ne olur?",
      "answer": 1,
      "options": [
        "Sıfırlanır",
        "Korunur",
        "Yarıya iner",
        "İkiye katlanır"
      ],
      "explanation": "Eski kol aynı kaynağın iki ucuna bağlı kalır."
    }
  ],
  "next": [
    {
      "href": "elektronik-devre.html",
      "title": "RC Devresi",
      "why": "Bu sayfanın dışarıda bıraktığı zaman: kondansatörlü devrede akım anında değil, τ = RC zaman sabitiyle üstel olarak değişir. Direnç ve Kapasitans kaydırıcılarıyla τ'yu değiştir."
    },
    {
      "href": "alternatif-akim.html",
      "title": "Alternatif Akım: RLC ve Rezonans",
      "why": "Kaynak yön değiştirince direncin yerini empedans alır; Kirchhoff yasaları fazörlerle aynen sürer ve seri RLC'de f = f₀ olunca empedans R'ye iner."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Her devre çözümü bir G·v = i sistemidir. Çözümlü örnekteki G matrisini Gauss eleme ve rank sekmesine gir; iki pivot da sıfırdan farklıysa rank tamdır ve çözüm tektir: det G ≠ 0'ı satır işlemlerinde görürsün."
    },
    {
      "href": "elektrostatik.html",
      "title": "Elektrostatik",
      "why": "Gerilim farkının alan diline geç: kaynak yüklerin potansiyelini topla, alanı potansiyelin değişiminden hesapla; potansiyelin sıfır olduğu yerde alanın neden sıfır olmak zorunda olmadığını gör."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 2, 10.3 Kirchhoff's Rules",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules",
      "note": "Düğüm ve ilmek kuralları, çok ilmekli devreler için çözümlü örnekler (İngilizce, açık ders kitabı). Sürüklenme hızı ve iletim modeli için aynı kitabın 9.2 Model of Conduction in Metals bölümüne bak."
    },
    {
      "title": "MIT OpenCourseWare · 6.002 Circuits and Electronics (Bahar 2007)",
      "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/",
      "note": "Anant Agarwal'ın giriş düzeyi devre dersi: toplu eleman soyutlaması, düğüm analizi, Thevenin ve Norton; video dersler ve problem setleri (İngilizce)."
    },
    {
      "title": "PhET · Devre Kurulum Aracı: DC",
      "url": "https://phet.colorado.edu/tr/simulations/circuit-construction-kit-dc",
      "note": "Pil, ampul ve dirençlerle kendi devreni kurup ampermetre ve voltmetreyle ölçebildiğin serbest bir simülasyon; bu sayfanın sabit devrelerini tamamlar."
    },
    {
      "title": "Wikipedia · Ohm's law",
      "url": "https://en.wikipedia.org/wiki/Ohm%27s_law",
      "note": "Tarihçe: Ohm'un termoçiftli deneyi ve x = a/(b + ℓ) bağıntısı, Cavendish'in 1781 deneyleri, kitabın karşılanışı, Drude modeli ve yasanın geçerlilik sınırları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir bağlantı noktasına giren yük nereye gider?",
    "intro": "İki lambanın önünde tel çatallanıyor, sonra yeniden birleşiyor. Bir saniye boyunca her telden geçen yükleri sayabilseydin hangi iki sayının toplamını üçüncü telde bulurdun?",
    "lens": "Altın çizgiler birer sayım kapısı. Eşit sürede her birini kaç noktanın geçtiğini izle. Kolların uzunlukları aynıyken sayıları değiştiren ne?",
    "takeaway": "Düğümde yük birikmiyorsa gelen akım çıkan akımların toplamıdır. Kolların paylarını bulmak için uçlarındaki gerilimi ve her birinin direncini bilmen gerekir.",
    "practice": "İki koldan geçen yükü say"
  },
  "moments": {
    "2R": {
      "at": 500,
      "question": "Üstte dört paket saydığında altta kaç paket geçti?",
      "description": "Alt kapı iki paket sayıyor. Toplam altı paket var."
    },
    "R": {
      "at": 500,
      "question": "İki sayaçtaki eşitliği hangi iki devre özelliği açıklıyor?",
      "description": "Gerilimler ve dirençler eşit. İki kapıda da dört paket var."
    }
  }
};
