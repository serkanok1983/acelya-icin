window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["konik-kesitler"] = {
  "predict": "Kalem en sağa ulaştığında iki çiviye olan uzaklıklarının farkı kaç milimetre olacak?",
  "transfer": {
    "prompt": "Bir bahçıvan iki kazığa bağladığı ipi gergin tutup kalemi gezdirerek çiçeklik çiziyor. İpin uzunluğunu koruyup kazıkları birbirine yaklaştırırsa biçim nasıl değişir?",
    "answer": "Kalemin iki kazığa uzaklıkları toplamı sabit kaldığından büyük eksenin uzunluğu korunur. Odaklar yaklaşırken küçük eksen uzar, elips yuvarlaklaşır. Kazıklar çakıştığında çizgi bir çember olur."
  },
  slug: "konik-kesitler",
  title: "Konik Kesitler: Bir Koni, Bir Düzlem, Üç Eğri",
  field: "Matematik",
  level: "Lise–Lisans",
  minutes: 30,
  tagline:
    "Bir koniyi düzlemle kes: eğime göre çember, elips, parabol ya da hiperbol çıkar. Tek bir sayı, dışmerkezlik, dördünü birleştirir; gezegen yörüngelerinden çanak antenlere uzanan bir geometri.",
  hook:
    "Akşam, dik duran silindir bir abajurun duvara düşürdüğü ışığa bak: ampulden abajurun iki ağzına uzanan ışık birer konidir, duvar onları keser ve aydınlığın sınırında sırt sırta iki hiperbol kolu belirir. Abajuru duvara yatırdıkça aynı ışık konisi önce bir parabol, sonra uzun bir elips, en sonunda bir çember çizer. Bir koni ile bir düzlem, gezegen yörüngelerini ve çanak antenin biçimini nasıl aynı anda anlatabilir?",
  bigIdea:
    "Çember, elips, parabol ve hiperbol tek bir ailedir: hepsi bir koninin düzlemle kesitidir ve biçimlerini tek bir sayı, odağa uzaklığın doğrultmana uzaklığa oranı olan <strong>dışmerkezlik</strong> belirler; koninin yarı açısı α, düzlemin eksenle açısı β ise <em>e = PF/PD = cos β / cos α</em>.",
  story: [
    "Hikâyenin efsane yüzü bir salgınla başlar. Antik yazarların aktardığı bir anlatıya göre Delos halkı salgından kurtulmanın yolunu Delfi'deki Apollon kâhinine sordu ve küp biçimli sunağı iki katına çıkarmaları gerektiği cevabını aldı. Kenarı iki katına çıkarmak işe yaramaz, hacim sekiz kat olur; kenar ∛2 ≈ 1.26 katına çıkmalıdır ve yalnız pergel ile cetvelle bunun yolu yoktur (bunu ancak 1837'de Pierre Wantzel kanıtladı). Kayıtlara dayanan yüzü daha sadedir: konik kesitin ilk tanımının, MÖ 320 dolaylarında ölen <strong>Menaechmus</strong>'un bu 'Delos problemi' için bulduğu çözümün parçası olduğu düşünülür. O dönemin tanımında koni, bir dik üçgen dik kenarlarından biri çevresinde döndürülerek kurulur ve bir doğurana dik bir düzlemle kesilirdi: tepe açısı dar olan koniden elips, dik olandan parabol, geniş olandan hiperbolün tek bir kolu çıkardı. Ona atfedilen çözümlerden biri bir parabolle bir hiperbolü kesiştirir: bugünkü yazımla x² = ay ile xy = 2a²'nin kesişim noktasının x'i tam aranan kenardır, çünkü ikisinden birlikte x³ = 2a³ çıkar. Menaechmus'un kendi yazıları, eğrilere verdiği adlar bile kayıptır; bildiklerimiz sonraki yazarların aktarımlarından gelir.",
    "Bugünkü adları, MÖ 190 dolaylarında ölen Pergeli <strong>Apollonius</strong> kullandı; Perge, bugün Antalya'nın Aksu ilçesindeki antik kenttir. Sekiz kitaplık <em>Konikler</em> bilinenleri toplayıp çok ileri taşıdı ve bugünkü tanımın yolunu açtı: sabit bir çift koniyi hangi açıyla keserse kessin, her düzlem bir konik verir. Üç ayrı koniye artık gerek yoktu; eğriyi yalnızca düzlemin eğimi seçiyordu, Menaechmus'un yolunun veremediği çember de böylece aileye katıldı ve çift koni hiperbolün ikinci kolunu gösterdi. Adları Apollonius, Pisagorcuların alanlar üzerine eski çalışmalarından ödünç aldı. Parabolde ordinatın karesi, kenarları sabit bir uzunluk ile tepeden uzaklık olan dikdörtgene tam eşittir (<em>parabolē</em>, yan yana koyma); elipste ondan eksik kalır (<em>elleipsis</em>, eksiklik), hiperbolde onu aşar (<em>hyperbolē</em>, aşma). Edebiyattaki 'abartma' anlamıyla hiperbol de aynı Yunanca sözcükten gelir. Kitapların ilk dördü Yunanca, sonraki üçü yalnızca 9. yüzyılda Sabit bin Kurra'nın yaptığı Arapça çeviriyle bize ulaştı; sekizincisi kayıptır. Arapça çeviriler yeni işlere de yol açtı: Ömer Hayyam 11. yüzyılda üçüncü dereceden denklemleri konikleri kesiştirerek geometrik yoldan çözdü.",
    "Odak fikri daha yavaş olgunlaştı. Apollonius elipsin ve hiperbolün odaklarıyla ilgili özellikleri biliyordu, ama parabolün odağı onun bilinen eserlerinde yoktur; odağın önemini vurgulayan ve doğrultmanı parabol dahil ayrıntılandıran kişi, MS 4. yüzyılda İskenderiyeli <strong>Pappus</strong>'tur. Ad ise çok sonra geldi: Johannes Kepler 1604'te bu noktalara <em>focus</em> dedi. Sözcük Latincede 'ocak' demektir; yakıcı aynaların güneş ışığını toplayıp ateş yaktığı nokta için yerinde bir ad. Kepler, bugün 'süreklilik ilkesi' denen ve limit kavramının habercisi sayılan bir düşünceyle eğrileri kesintisiz bir aile olarak da gördü: elipsin bir odağı sonsuza uzaklaştıkça eğri parabole, oradan hiperbole geçer. Beş yıl sonra Mars'ın, Güneş bir odakta duran bir elips çizdiğini yayımladı. Ardından cebir sahneye girdi: Descartes ve Fermat'nın koordinat geometrisinden sonra John Wallis 1655'te konikleri ikinci dereceden denklemlerin eğrileri olarak tanımladı; konu üzerine ilk ders kitabı sayılan eseri yazan ve 'doğrultman' (directrix) terimini icat eden ise Hollandalı devlet adamı Jan de Witt oldu.",
    "Kepler'in elipslerinin nedenini Newton buldu: 1687'de ters kare çekim altında hareket eden bir cismin yolunun bir konik olduğunu gösterdi. Hikâyenin en güzel düğümü Edmond Halley'dedir. Newton'un yasalarıyla kuyruklu yıldız yörüngeleri hesaplayan Halley, 1710'da Apollonius'un <em>Konikler</em>'inin tamamını Latinceye çevirip yayımladı: ilk dört kitabı Yunancasıyla yan yana, sonraki üçünü Arapçadan; kayıp sekizinci kitabı da Pappus'un özetinden yeniden kurmayı denedi. Koniyle odak arasındaki bağın en kısa kanıtı ise 1822'de geldi: Germinal Pierre Dandelin koninin içine hem koniye hem kesen düzleme değen iki küre yerleştirdi ve kürelerin düzleme değdiği noktaların tam da odaklar olduğunu gösterdi. Kanıt bir defter sayfasına sığar; sayfanın ilk sekmesindeki pembe noktalar o değme noktalarıdır. Bir küp sorusu için kesilen koni, gezegenlerin, kuyruklu yıldızların, çanak antenlerin ve teleskop aynalarının ortak geometrisine dönüşmüştü.",
  ],
  core: [
    {
      heading: "Bir koni, bir düzlem, üç eğri",
      body:
        "Çift koniyi, tepeden geçen ve eksenle α açısı yapan doğruların, yani <strong>doğuranların</strong> oluşturduğu bir yüzey olarak düşün. Kesen düzlem eksenle β açısı yapsın. β > α ise düzlem üst yarı koninin bütün doğuranlarını keser ve kapalı bir eğri çıkar: elips (β = 90°'de çember). β = α olunca düzlem tam bir doğurana paralel olur; o doğuran düzleme hiç değmediği için eğri bir yönde sonsuza açılır: parabol. β < α ise düzlem iki yarı koniyi de keser ve iki kollu bir hiperbol doğar. Düzlem tepeden geçerse (d = 0) kesit bir noktaya, tek bir doğruya ya da kesişen iki doğruya çöker; bunlar ailenin <strong>dejenere</strong> üyeleridir.",
      formula: "β = 90° çember · α < β < 90° elips · β = α parabol · β < α hiperbol",
      formulaNote: "α koninin yarı açısı, β kesen düzlemin eksenle açısı. Karşılaştırılan şey düzlemin eğimi ile doğuranın eğimidir.",
    },
    {
      heading: "Dandelin küreleri: toplam neden sabit?",
      body:
        "Koninin içine, hem koniye hem kesen düzleme değen iki küre sığar: biri düzlemin üstünde, biri altında. Küreler koniye birer çember boyunca, düzleme ise F₁ ve F₂ noktalarında değer. Kesitin bir P noktasını al. Bir noktadan bir küreye çizilen bütün teğet parçaları eşit uzunluktadır: P'den F₁'e giden parça da, P'den geçen doğuran boyunca aynı kürenin değme çemberine uzanan PK₁ parçası da bu küreye teğettir, yani PF₁ = PK₁. Öbür küre aynı yoldan PF₂ = PK₂ verir. Böylece PF₁ + PF₂, doğuranın iki değme çemberi arasındaki K₁K₂ parçasına eşit olur. Çemberler eksene dik, birbirine paralel düzlemlerde durduğu için bu parça her doğuranda aynıdır: toplam sabittir ve elipsin 2a'sıdır. Hiperbolde küreler ayrı yarı konilerdedir ve sabit kalan fark olur: |PF₁ − PF₂| = 2a.",
      formula: "PF₁ + PF₂ = PK₁ + PK₂ = K₁K₂ = 2a",
      formulaNote: "K₁ ve K₂, P'den geçen doğuranın değme çemberlerini kestiği noktalar. Sayfada α = 30°, β = 60°, d = 0.80 br iken 2a = 1.385641 br.",
    },
    {
      heading: "Odak, doğrultman ve tek sayı: e",
      body:
        "Değme çemberinin düzlemi kesen düzlemi bir doğruda keser: <strong>doğrultman</strong>. P bu çember düzleminden h kadar yukarıdaysa, doğuran eksenle α açısı yaptığı için PF = h / cos α olur; kesen düzlem çember düzlemiyle 90° − β açısı yaptığından P'nin doğrultmana uzaklığı PD = h / cos β'dır. Oran h'yi götürür: PF/PD = cos β / cos α, kesitin her noktasında aynı sayı. Bu oran dışmerkezliktir ve dört eğriyi tek tanımda toplar: e < 1 elips, e = 1 parabol, e > 1 hiperbol. Çemberde (β = 90°) iki düzlem paraleldir, doğrultman sonsuza kaçar ve oran 0'a iner. Tepeye uzaklık d formülde yoktur; d'yi değiştirmek kesiti büyütür ama biçimini değiştirmez. Odaktan eksene dik çıkan yarı kiriş ise yalnız d'ye ve α'ya bağlıdır: ℓ = d·tan α. Tepe noktasını orijine koyunca Apollonius'un adlandırdığı ilişki ortaya çıkar.",
      formula: "y² = 2ℓx − (1 − e²)·x²",
      formulaNote: "e < 1'de y², 2ℓx'ten eksik kalır (elips), e = 1'de ona eşittir (parabol), e > 1'de onu aşar (hiperbol). ℓ yarı latus rectum.",
    },
    {
      heading: "Kutupsal denklem: yörüngelerin dili",
      body:
        "Odağı orijine, doğrultmanı x = k doğrusuna koy. P, odaktan r uzaklıkta ve θ açısında ise PD = k − r cos θ olur; PF = e·PD koşulu r = e(k − r cos θ) verir ve düzenlenince tek satırlık bir denklem çıkar. Fizikte aynı denklem hareket yasasından doğar: ters kare çekimde u = 1/r değişkeniyle Newton'un ikinci yasası d²u/dθ² + u = GM/h² doğrusal denklemine iner (h = r²·dθ/dt, birim kütle başına açısal momentum). Çözümü u = (GM/h²)(1 + e cos θ), yani tam bu koniktir: ℓ = h²/GM, Güneş odakta, θ = 0 günberidir. Günberi q = ℓ/(1 + e), günöte Q = ℓ/(1 − e) uzaklığındadır: Dünya'da (e = 0.0167) ikisi yalnızca yüzde 3.4 farklıdır, Halley'de (e = 0.967) oran altmışa yakındır. Eğrinin türünü enerji seçer: birim kütle başına ε = v²/2 − GM/r eksiyse elips, sıfırsa parabol, artıysa hiperbol; e'nin değerine açısal momentum da girer, e² = 1 + 2εh²/(GM)². Model iki küresel cisim ve Newton çekimi varsayar: öbür gezegenlerin çekimi yörüngeyi yavaşça döndürür, genel görelilik de Merkür'ün günberisini yüzyılda fazladan 43 yay saniyesi kaydırır.",
      formula: "r = ℓ / (1 + e cos θ), ℓ = e·k = h²/GM",
      formulaNote: "Elips ve hiperbolde ℓ = a·|1 − e²|. e > 1 iken 1 + e cos θ < 0 olan yönlerde r eksi çıkar: nokta öbür koldadır; 1 + e cos θ = 0 asimptot doğrultusudur.",
    },
    {
      heading: "Yansıma ve eşit yollar",
      body:
        "Elipsin bir P noktasındaki teğetini düşün. Teğetin P dışındaki her noktası elipsin dışındadır, bu yüzden iki odağa uzaklıklarının toplamı 2a'dan büyüktür. Demek ki F₁'den teğete dokunup F₂'ye giden en kısa yol P'den geçer; İskenderiyeli Heron, düz aynadan yansıyan ışığın en kısa yolu izlediğini ve bunun eşit açılar demek olduğunu göstermişti. Sonuç: F₁'den çıkan her ışın aynadan yansıyıp F₂'den geçer ve hepsi aynı 2a yolunu alır. Parabolde ikinci odak sonsuzdadır: eksene paralel gelen ışınlar odakta toplanır ve PF = PD olduğu için eksene dik bir giriş doğrusundan odağa bütün yollar eşittir. Hiperbolde F₁'e doğru giden ışınlar dış bükey koldan yansıyıp F₂'ye yönelir. Elips ayna, Fermat ilkesinin bugünkü biçimini de gösterir: ilke 'en kısa' değil 'durağan' yol der. P'deki teğet doğru en kısa yolu, elipsin kendisi eşit yolları, P'de elipse içten değen daha kavisli bir ayna ise en uzun yolu verir; yansıma yasası üçünde de aynıdır, çünkü yalnızca P'deki teğet önemlidir. Eşit yol, dalga cephesinin odağa tek parça, aynı evrede varması demektir; kaynak odaktan çıkınca eşitlik bozulur.",
      formula: "y² = 4px · PF = PD ⇒ yol = sabit",
      formulaNote: "Tepe orijinde, p tepe–odak uzaklığı. Sayfada p = 1.20 br iken giriş doğrusundan odağa her ışının yolu 8.200 br.",
    },
  ],
  lab: {
    intro:
      "Laboratuvarın üç sekmesi var; adresin sonuna <code>#kes</code>, <code>#odak</code> ya da <code>#yansima</code> ekleyerek doğrudan açabilirsin. <strong>Koniyi kes</strong> sekmesinde <strong>Koninin yarı açısı α</strong>, <strong>Düzlemin eksenle açısı β</strong> ve <strong>Tepenin düzleme uzaklığı d</strong> kaydırıcıları (yanlarındaki kutulara değer de yazılabilir), beş hazır kesit düğmesi ve <strong>Düzlemi tepeden geçir · d = 0</strong> düğmesi var; sahneyi sürükleyerek koniyi döndürürsün. Sayfa kesiti 720 doğuranla nokta nokta hesaplar, bu noktalara genel konik denklemini (Ax² + Bxy + Cy² + Dx + Ey + F = 0) en küçük kareler yöntemiyle oturtur ve e, a, b, ℓ ile odakları yalnızca bu katsayılardan çıkarır. Tablonun <strong>Kuram</strong> sütunu kapalı formülleri, <strong>Fark</strong> sütunu ikisinin farkını gösterir. <strong>Odak ve doğrultman</strong> sekmesinde <strong>Dışmerkezlik e</strong>, <strong>e değişirken sabit kalan</strong> menüsü, k (ya da ℓ) ve P'nin kutup açısı θ ile oynarsın; grafikte Dünya ve Halley'in yörüngeleri aynı ölçekte çizilir. <strong>Yansıma özellikleri</strong> sekmesinde <strong>Ayna</strong> menüsünden elips, parabol ya da hiperbol seçer, ışınları izler, kaynağı odaktan kaydırırsın. br, sayfanın soyut uzunluk birimidir.",
    experiments: [
      {
        title: "Düzlemi yatır: dışmerkezlik nasıl büyür?",
        predict:
          "α = 30°'lik bir koniyi eksenle β = 45° açı yapan bir düzlemle kesiyorsun. Kesit hangi eğridir, e kaç çıkar? e = cos β / cos α ile hesapla; β = 25° için de tahmin et.",
        do: "<strong>Sıfırla</strong>'ya bas (α = 30°, d = 0.80 br). Sırayla <strong>Çember · β = 90°</strong>, <strong>Elips · β = 60°</strong>, <strong>Parabol · β = 30°</strong>, <strong>Hiperbol · β = 15°</strong> ve <strong>Hiperbol · β = 0°</strong> düğmelerine bas; aralara β kutusuna 75, 45, 35 ve 25 yazarak ara değerleri ekle. Her seferinde tablonun e, a ve ℓ satırlarını oku.",
        observe:
          "Ölçülen e: β = 90°'de 0.0000, 75°'te 0.2989, 60°'ta 0.5774, 45°'te 0.8165, 35°'te 0.9459, 30°'da 1.0000, 25°'te 1.0465, 15°'te 1.1154, 0°'da 1.1547. e satırının Fark sütunu çoğu kesitte 10⁻¹⁵ düzeyindedir, yani yalnızca yuvarlamadır; çembere yaklaştıkça büyür ve tam β = 90°'de 10⁻⁸ dolayına çıkar. Büyük yarı eksen 0.6928 br'den (60°) 1.3856 br'ye (45°), oradan 4.3855 br'ye (35°) fırlar; ℓ satırı ise her kesitte 0.4619 br'de kalır.",
        explain:
          "β küçüldükçe cos β büyür; β = α'da oran tam 1 olur, β < α'da 1'i aşar. a = d sin α cos α / (sin²β − sin²α)'nın paydası β → α iken sıfıra gider: elips parabole yaklaşırken boyu sonsuza uzar. ℓ = d·tan α'da β yoktur: d aynı kaldıkça bütün kesitlerin odaktaki yarı kirişi aynıdır. Tam çemberde gerçek e sıfırdır; uydurma önce e²'yi bulur ve karekök sıfır yakınında hatayı büyütür: e²'deki 10⁻¹⁶'lık yuvarlama 10⁻⁸'lik bir e olur. β = 45°'te ikinci Dandelin küresinin merkezi çizilen koninin dışına çıkar (z = 3.86 br), 35°'te z = 10.87 br'ye kaçar; durum satırı bunu yazar ve küreyi çizmez.",
      },
      {
        title: "Düzlemi tepeye kaydır: biçim mi değişir, boyut mu?",
        predict:
          "Elips · β = 60° kesitinde d'yi 0.80 br'den 0.40 br'ye indirirsen elips daha mı basıklaşır, daha mı yuvarlaklaşır, yoksa yalnızca küçülür mü? Düzlem tepeden geçince ne kalır?",
        do: "<strong>Elips · β = 60°</strong>'ye bas; d kutusuna önce 0.4, sonra 1.5 yaz ve a, b, ℓ, e satırlarını karşılaştır. Ardından <strong>Düzlemi tepeden geçir · d = 0</strong>'a bas. Aynısını <strong>Hiperbol · β = 15°</strong> ile yap: önce d = 0.80 br'de asimptot kartını oku, sonra düzlemi tepeden geçir.",
        observe:
          "d = 0.40, 0.80 ve 1.50 br için a = 0.3464, 0.6928 ve 1.2990 br; b = 0.2828, 0.5657 ve 1.0607 br; ℓ = 0.2309, 0.4619 ve 0.8660 br; e üçünde de 0.5774. d = 0'da kart 'nokta (dejenere)' yazar, ölçülen e 'tanımsız: kesit tek nokta' olur. Hiperbolün asimptotları arasındaki açı 52.58°'dir; düzlem tepeden geçince kesit 'kesişen iki doğru (dejenere)' olur ve doğrular arası açı yine 52.58°'dir.",
        explain:
          "Tepeyi merkez alan bir büyütme koniyi kendine, düzlemi kendine paralel başka bir düzleme götürür. Bu yüzden d'yi değiştirmek kesiti yalnızca ölçekler: uzunluklar d ile orantılıdır, oranlar ve e değişmez. d → 0'da elips biçimini koruyarak noktaya büzülür; hiperbol ise asimptotlarına paralel iki doğruya, yani düzlemde yatan iki doğurana çöker.",
      },
      {
        title: "Tek kural, üç tanım",
        predict:
          "Varsayılan elipste e = 0.6 ve k = 1.5 br. r = ℓ/(1 + e cos θ) ile θ = 60° için r'yi hesapla. P'yi θ = −153°'ye taşırsan PF/PD ve PF₁ + PF₂ değişir mi?",
        do: "<strong>Odak ve doğrultman</strong> sekmesinde <strong>Sıfırla</strong>'ya bas ve tablonun ilk üç satırını oku; sonra P'yi sahnede sürükle ya da θ kaydırıcısını −153°'ye getir. Ardından <strong>e = 1.5</strong> düğmesine bas. Son olarak <strong>Dünya · e = 0.0167</strong> ve <strong>Halley · e = 0.967</strong> düğmeleriyle iki biçimi sahnede karşılaştır ve alttaki yörünge tablosunu oku.",
        observe:
          "θ = 60°'de 'P'nin uzaklıkları' kartı PF = 0.692308 br · PD = 1.153846 br, tablo PF/PD = 0.600000 yazar; elle ℓ = 0.9 br, r = 0.9/(1 + 0.6 × 0.5) = 0.692 br. θ = −153°'de PF = 1.933837 br, PD = 3.223061 br olur ama oran yine 0.600000, PF₁ + PF₂ yine 2.812500 br = 2a. e = 1.5'te hiperbol: ℓ = 2.2500 br, a = 1.8000 br, |PF₁ − PF₂| = 3.600000 br, asimptotlar ±131.81°. Dünya düğmesinde a = 1.5004 br, b = 1.5002 br, c = 0.0251 br; Halley'de a = 18.5643 br ve elipsin çoğu sahneden taşar. Yörünge tablosu: Dünya q = 0.9833 AU, Q = 1.0167 AU; Halley q = 0.5860 AU, Q = 35.08 AU.",
        explain:
          "Kutupsal denklem PF = e·PD'nin kendisidir: r = e(k − r cos θ) düzenlenince r = ek/(1 + e cos θ) çıkar. Elipsin iki doğrultmanı arasındaki uzaklık 2a/e olduğu için PF₁ + PF₂ = e·PD₁ + e·PD₂ = e·(2a/e) = 2a. Asimptot, 1 + e cos θ = 0'dan gelir: cos θ = −1/1.5. Dünya'da odağın merkezden kayması c, basıklık a − b'den yaklaşık 120 kat büyüktür; çizim bu yüzden çembere benzer. Yörünge tablosunun son sütunu (Q − q)/(Q + q) oranıyla katalogdaki e'yi (0.01671 ve 0.96714) çizilen eğriden geri bulur.",
      },
      {
        title: "Odak özelliği yalnız odağa aittir",
        predict:
          "Elips aynada F₁'den çıkan 13 ışın F₂'de buluşur ve hepsi 2a = 6 br yol alır. Kaynağı F₁'den merkeze doğru 0.5 br kaydırırsan en kısa yol hangi ışının olur ve kaç br'dir? Yansıyanlar F₂'yi ne kadar ıskalar?",
        do: "<strong>Yansıma özellikleri</strong> sekmesinde <strong>Sıfırla</strong>'ya bas (elips, a = 3 br, e = 0.60, 13 ışın) ve kaçırma ile yol satırlarını oku. Sonra <strong>Kaynağı F₁'den merkeze doğru kaydır δ</strong> kaydırıcısını 0.50 br'ye getir. Ardından <strong>Ayna</strong> menüsünden <strong>Parabol: çanak anten ve far</strong>'ı seç ve <strong>Demetin eksenle açısı τ</strong>'yu 5°'ye çıkar; son olarak <strong>Hiperbol: Cassegrain teleskobu</strong>'nu seç.",
        observe:
          "Kaynak odaktayken en büyük kaçırma 10⁻¹⁵ br düzeyinde, her ışının yolu 6.000000 br'dir. δ = 0.50 br'de durum satırının çerçevesi kırmızıya döner ve en büyük kaçırmayı 1.082 br yazar; yol satırı en çok sapan ışın için 5.500000 br gösterir. Grafikteki yol eğrisi kenardaki ışınlarda +0.46 br'den ortadaki ışında −0.50 br'ye iner: eksen boyunca sağa giden ışın 4.3 br gidip 1.2 br geri döner. Parabolde τ = 0°'de her yol 8.200000 br'dir, τ = 5°'de en büyük kaçırma 0.284 br olur. Hiperbolde F₁'e yönelen ışınlar F₂'den geçer; yol hep 7.750000 br = R₀ + 2a (R₀ = 5 br, a = 1.375 br).",
        explain:
          "Odak özelliği PF₁ + PF₂ = 2a'nın sonucudur: F₁'den çıkıp aynaya dokunan her yol F₂'ye aynı uzunlukta varır ve her P'de yansıma yasası tam bu yolu seçer. Kaynak odaktan çıkınca eşitlik bozulur: yollar farklılaşır, ışınlar tek noktada buluşmaz ve bir yakıcı eğri (kostik) boyunca yoğunlaşır. Parabolün eğik demette bulanıklaşması, teleskoplardaki eksen dışı görüntü kusurunun (koma) basit bir örneğidir. θ<sub>y</sub> ile θ<sub>g</sub> arasındaki 10⁻⁹–10⁻⁸°'lik fark, açıların yansıtmada kullanılan normalden bağımsız olarak, çizilen eğriden sonlu farkla ölçülmesinden gelir.",
      },
    ],
  },
  wow: [
    {
      title: "Böbrek taşını kıran elips",
      body:
        "Şok dalgasıyla böbrek taşı kırma (ESWL) Almanya'da doğdu: uçak üreticisi Dornier'in geliştirdiği cihaz Şubat 1980'de Münih'te ilk hastayı tedavi etti ve kalbinde yarım bir elipsoit yansıtıcı vardı. Suyla dolu yansıtıcının bir odağında elektrotlar arasında kıvılcım çakar; doğan şok dalgası yansıtıcıdan sekip öbür odakta toplanır. Hasta, böbrek taşı tam o ikinci odağa gelecek biçimde röntgenle konumlanır. Dalga dokudan geçerken geniş bir alana yayılmıştır, yalnızca taşın üstünde yoğunlaşır. Sayfanın elips aynası, aynı geometrinin iki boyutlu hâlidir.",
    },
    {
      title: "Hiperbolle yön bulmak",
      body:
        "İkinci Dünya Savaşı sırasında ABD'de geliştirilen LORAN seyir sisteminde birbirine eşlenmiş iki kıyı istasyonu radyo darbeleri yayar; gemi darbelerin varış zamanları arasındaki farkı ölçer. Zaman farkı sabitse iki istasyona uzaklıkların farkı da sabittir: gemi, odakları istasyonlar olan bir hiperbolün üzerindedir. İkinci bir istasyon çifti ikinci bir hiperbol verir; iki hiperbol çoğu zaman iki noktada kesişir ve hangisinin doğru olduğunu kaba bir konum tahmini seçer. Radyo dalgası bir mikrosaniyede yaklaşık 300 metre yol aldığı için bir mikrosaniyelik zamanlama hatası 300 metrelik bir yol farkı hatası demektir.",
    },
    {
      title: "Parabol sanılan elips: Halley'in tahmini",
      body:
        "Newton kuyruklu yıldız yollarını parabol olarak hesaplamıştı; günberi yakınında çok basık bir elips, parabolden neredeyse ayırt edilemez. Edmond Halley 1705'te 24 kuyruklu yıldızın yörüngesini Newton'un yasalarıyla hesapladı ve 1531, 1607 ile 1682'dekilerin neredeyse aynı yolu izlediğini fark etti: aynı cisim kapalı bir elips üzerinde yaklaşık 76 yılda bir dönüyordu. Dönüşü 1758'e öngördü, ama 1742'de öldü. Kuyruklu yıldız 25 Aralık 1758 gecesi görüldü ve günberiden 13 Mart 1759'da geçti; Jüpiter ile Satürn'ün çekimi onu 618 gün geciktirmişti ve Clairaut, Lalande ve Lepaute bunu önceden, bir aylık hatayla hesaplamıştı. Gezegen olmayan bir cismin Güneş'i dolandığı ilk kez böyle kanıtlandı.",
    },
  ],
  worked: {
    title: "Halley'in yörüngesi kutupsal denklemle",
    prompt:
      "Halley Kuyruklu Yıldızı için a = 17.834 AU ve e = 0.96714. Günberi ve günöte uzaklıklarını, yarı latus rectum ℓ'yi ve küçük yarı ekseni bul. Sonra r = ℓ/(1 + e cos θ) ile kuyruklu yıldızın Güneş'e uzaklığının, günberiden kaç derece ötede 1 AU'ya (Dünya'nın uzaklığına) indiğini hesapla.",
    steps: [
      "Uç uzaklıklar: q = a(1 − e) = 17.834 AU × 0.03286 ≈ 0.586 AU; Q = a(1 + e) = 17.834 AU × 1.96714 ≈ 35.08 AU. Günberi Venüs'ün yörüngesinin (0.72 AU) içinde, günöte Neptün'ünkünün (30.1 AU) ötesindedir.",
      "Yarı latus rectum: ℓ = a(1 − e²) = 17.834 AU × (1 − 0.93536) = 17.834 AU × 0.06464 ≈ 1.153 AU. Denetim: ℓ = q(1 + e) = 0.586 AU × 1.967 ≈ 1.153 AU.",
      "Küçük yarı eksen: b = a√(1 − e²) = 17.834 AU × √0.06464 = 17.834 AU × 0.2542 ≈ 4.53 AU. Elips, eninden yaklaşık 3.9 kat uzundur.",
      "r = 1 AU koy: 1 + e cos θ = ℓ/r = 1.1528, buradan cos θ = 0.1528/0.96714 ≈ 0.158 ve θ ≈ 80.9°. Kuyruklu yıldız, günberinin iki yanında 80.9°'lik açılar boyunca Güneş'e 1 AU'dan yakındır. Bu, 360°'nin yarısına yakın bir açıdır, ama karşılık gelen yay yalnızca 2.2 AU uzunluğundadır: yaklaşık 77 AU'luk yörünge çevresinin yüzde üçü. Eşit alanlar yasası (Kepler denklemiyle) bu yayın yalnızca yaklaşık 78 günde geçildiğini verir: 75 yıllık turun binde üçü.",
      "Sayfada dene: <strong>Odak ve doğrultman</strong> sekmesinin yörünge tablosu, çizilen eğrinin 3600 noktasından Halley için q = 0.5860 AU, Q = 35.08 AU ve (Q − q)/(Q + q) = 0.96714 bulur. Sağdaki büyütülmüş panelde Halley'in günberi yayı Dünya'nın yörüngesinin içine girer; sayfa iki yörüngeyi aynı düzlemde çizer, gerçekte Halley'in yörünge düzlemi ekliptiğe yaklaşık 162° eğiktir, yani kuyruklu yıldız gezegenlere ters yönde dolanır.",
    ],
    result:
      "Modelde Halley’in Güneş’e uzaklığı yaklaşık 0,586 ile 35,08 astronomik birim arasında değişir. Yarı odak kirişi 1,153, küçük yarı eksen 4,53 astronomik birimdir. Günberi doğrultusundan yaklaşık +80,9° ve −80,9° sapınca uzaklık 1 astronomik birim olur. Aynı Güneş uzaklığına ulaşmak, Dünya’yla aynı anda aynı noktada bulunmayı gerektirmez.",
  },
  misconceptions: [
    {
      myth: "Atılan bir topun yolu tam bir paraboldür.",
      truth:
        "Parabol, yerçekiminin her yerde aynı büyüklükte ve yönde olduğu, havasız bir modelin cevabıdır. Gerçekte yerçekimi Dünya'nın merkezine yönelir; dönmeyen bir Dünya'da havasız atış, bir odağı Dünya'nın merkezinde olan, dışmerkezliği 1'e çok yakın bir elipsin küçük bir yayıdır. 25 m/s'lik vuruşta bu elips parabolden milimetrenin altında ayrılır; Dünya'nın dönüşü (Coriolis etkisi) düşme yerini bundan çok daha fazla, santimetre düzeyinde kaydırır. Asıl bozucu havadır: Eğik Atış sayfasında 45° ile 25 m/s'lik vuruşta futbol topu havasız 63.7 m, havalı 42.8 m gider ve yolu hiçbir koniğe benzemez.",
    },
    {
      myth: "Elipste odak merkeze yakın bir yerdedir; Dünya'nın yörüngesi de belirgin biçimde basıktır.",
      truth:
        "Odaklar büyük eksen üzerinde, merkezden c = ae uzaklıktadır ve küçük e'de iki etki çok farklı büyür: odağın kayması e ile, basıklık (a − b)/a ise yaklaşık e²/2 ile orantılıdır. Dünya'da (e = 0.0167) Güneş merkezden 0.0167 AU, yaklaşık 2.5 milyon km kayıktır; yörünge ise yalnızca 0.00014 AU basıktır, yani kayma basıklıktan yaklaşık 120 kat büyüktür. Sayfanın yörünge panelinde Dünya'nın yörüngesi Güneş merkezli kesikli çemberden zor ayırt edilir; Dünya düğmesinde de kartlar a = 1.5004 br, b = 1.5002 br ama c = 0.0251 br yazar.",
    },
    {
      myth: "Hiperbol, sırt sırta konmuş iki paraboldür.",
      truth:
        "Tepe yakınında gerçekten benzerler: tepe orijindeyken y² = 2ℓx − (1 − e²)x²'de x küçükken son terim önemsizdir ve kol, aynı ℓ'li parabole yapışır. Uzakta x² terimi baskın çıkar: hiperbolün kolları iki doğruya, asimptotlarına yaklaşır; parabolün asimptotu yoktur, kolları gitgide eksene paralel döner ama hiçbir doğruya yaklaşmaz. Bütün paraboller birbirine benzer (y = cx², y = x²'nin 1/c kat büyütülmüşüdür), hiperbollerin biçimi ise e ile değişir. Sayfada e = 1 iken k'yi değiştir: eğri yalnızca büyür; e = 1.5 ve e = 2 ise farklı asimptot doğrultuları verir: ±131.81° ve ±120.00°.",
    },
    {
      myth: "Koni aşağı doğru genişlediği için eğik kesit yumurta biçimlidir: tepeden uzak ucu daha geniştir.",
      truth:
        "Kesit tam bir elipstir ve iki eksenine göre de simetriktir. Dandelin kanıtı bunu gösterir: PF₁ + PF₂ her noktada aynı olduğu için eğri, F₁F₂'nin orta dikmesine göre kendi aynasıdır. Asimetri başka yerde saklıdır: koninin ekseni kesiti merkezinden geçmez, tepeye yakın uca doğru kaymış bir noktadan deler. Sayfanın gerçek biçim grafiği bu noktayı çarpıyla (eksen) gösterir: varsayılan kesitte (α = 30°, β = 60°, d = 0.80 br) M merkezinden 0.23 br uzaktadır, M'nin iki yanında ise iki odak ve iki yarı eşit durur.",
    },
  ],
  glossary: [
    { term: "Doğuran", definition: "Koninin tepesinden geçen ve yüzeyini oluşturan doğrulardan her biri; eksenle koninin yarı açısı α kadar açı yapar." },
    { term: "Dışmerkezlik (e)", definition: "Konik üzerindeki her noktada odağa uzaklığın doğrultmana uzaklığa sabit oranı, e = PF/PD (eksantriklik); e = 0 çember, e < 1 elips, e = 1 parabol, e > 1 hiperbol verir." },
    { term: "Odak", definition: "Koniği tanımlayan özel nokta, koni kesitinde Dandelin küresinin kesen düzleme değdiği yer; adı Latincede 'ocak' demek olan focus'tan gelir." },
    { term: "Doğrultman", definition: "Odakla birlikte koniği tanımlayan doğru; Dandelin küresinin değme çemberini taşıyan düzlemin kesen düzlemle kesişimi." },
    { term: "Yarı latus rectum (ℓ)", definition: "Odaktan geçen ve eksene dik kirişin yarısı; ℓ = b²/a = e·k, parabolde 2p, koni kesitinde d·tan α." },
    { term: "Dandelin küresi", definition: "Koninin içine yerleşip koniye bir çember boyunca, kesen düzleme tek noktada değen küre; bu değme noktası kesitin odağıdır." },
    { term: "Asimptot", definition: "Hiperbol kollarının uzakta sınırsızca yaklaştığı doğru; iki asimptot arasındaki açı 2·arctan(b/a)'dır." },
    { term: "Dejenere konik", definition: "Düzlem koninin tepesinden geçince çıkan nokta, tek doğru ya da kesişen iki doğru; ailenin sınır durumları." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Üniversitede konikler önce <strong>Analitik Geometri</strong> ve Kalkülüs'ün kutupsal koordinatlar bölümünde karşına çıkar: her konik ikinci dereceden bir denklemdir, Ax² + Bxy + Cy² + Dx + Ey + F = 0. Türünü ayırıcı söyler: B² − 4AC < 0 elips (ya da çember), = 0 parabol, > 0 hiperbol. Bxy terimi eğrinin eksenlere göre döndüğünü anlatır; eksenleri uygun açıyla döndürmek onu yok eder. <strong>Lineer Cebir</strong>'de aynı soru bir <em>kuadratik form</em> olur: ikinci dereceden kısım, S = [A B/2; B/2 C] simetrik matrisiyle xᵀSx biçiminde yazılır. S'nin özvektörleri koniğin ana eksenleri, özdeğerlerinin işaretleri türüdür: aynı işaret elips, zıt işaret hiperbol, biri sıfırsa parabol. Sayfanın ölçümü de bir özdeğer problemidir: kesitten alınan en çok 720 noktaya en iyi oturan altı katsayıyı, 6×6 bir matrisin en küçük özdeğerine ait özvektör olarak bulur.",
      "<strong>Klasik Mekanik</strong>'te konikler Kepler probleminin çözümüdür: ters kare kuvvet altında yörünge r = ℓ/(1 + e cos θ) olur, ℓ açısal momentumdan, e enerji ile açısal momentumdan hesaplanır; korunan Laplace–Runge–Lenz vektörü günberiye işaret eder ve büyüklüğü e ile orantılıdır. <strong>Optik</strong>'te konik aynalar, Fermat ilkesi ve görüntü kusurları (küresel sapınç, eksen dışı koma) işlenir; Cassegrain düzenindeki teleskoplar parabolik bir ana ayna ile hiperbolik bir ikincil aynayı birlikte kullanır, Hubble Uzay Teleskobu'nun Ritchey–Chrétien düzeninde ise iki ayna da hiperboliktir. Daha ileride <em>projektif geometri</em> dejenere olmayan bütün konikleri tek bir eğrinin farklı görünüşleri sayar: koninin her kesiti, taban çemberinin tepeden yapılan bir izdüşümüdür. Tür, eğrinin sonsuzdaki doğruyla ilişkisine indirgenir: elips onu hiç kesmez, parabol ona değer, hiperbol onu asimptot doğrultularında iki noktada keser. Üç boyutta elipsoit, paraboloit ve hiperboloit gibi <em>kuadrik yüzeyler</em> çıkar; bilgisayar grafiğinde ikinci dereceden Bézier eğrileri parabol yaylarıdır, rasyonel biçimleri çember yayı dahil her konik yayını tam olarak çizer.",
    ],
    topics: [
      "Eksen döndürme ve ayırıcı",
      "Kuadratik formlar ve özdeğerler",
      "Kutupsal koordinatlar",
      "Kepler problemi ve Binet denklemi",
      "Fermat ilkesi ve konik aynalar",
      "Projektif geometri",
      "Kuadrik yüzeyler",
      "Bézier eğrileri ve konik spline'lar",
    ],
  },
  quiz: [
    {
      question:
        "Menaechmus koniyi bir doğurana dik bir düzlemle keserdi. Tepe açısı dik olan bir koniden (yarı açı α = 45°) bu yolla hangi eğri çıkar?",
      options: ["Çember", "Elips", "Parabol", "Hiperbol"],
      answer: 2,
      explanation:
        "Doğurana dik düzlem eksenle β = 90° − α açısı yapar. α = 45° için β = 45° = α: düzlem karşı yandaki doğurana paraleldir ve e = cos 45° / cos 45° = 1, yani parabol. Genel olarak e = sin α / cos α = tan α: dar açılı koni (α < 45°) elips, geniş açılı koni hiperbol verir. Sayfada α = 60°, β = 30° yaparsan e = 1.7321 çıkar.",
    },
    {
      question:
        "Bir elips kesitinde α ile β'yı sabit tutup düzlemi koninin tepesine yaklaştırıyorsun (d küçülüyor). Dışmerkezliğe ne olur?",
      options: [
        "Büyür; elips d → 0'da parabole dönüşür",
        "Küçülür; elips çembere yaklaşır",
        "Değişmez; elips biçimini koruyarak küçülür, d = 0'da noktaya büzülür",
        "Önce büyür, sonra küçülür",
      ],
      answer: 2,
      explanation:
        "e = cos β / cos α'da d yoktur. Tepe merkezli bir büyütme koniyi kendine, düzlemi de paralel bir düzleme götürdüğü için d'yi değiştirmek kesiti yalnızca ölçekler: a, b ve ℓ = d·tan α, d ile orantılıdır. Sayfada d = 0.40, 0.80 ve 1.50 br'de e hep 0.5774'tür; d = 0'da kesit tek nokta olur ve sayfa e'yi 'tanımsız' yazar.",
    },
    {
      question:
        "Çapı 60 cm, derinliği 6 cm olan parabolik bir çanak antenin alıcısı, çanağın tepe noktasından ne kadar uzağa konmalıdır?",
      options: ["6 cm", "37.5 cm", "75 cm", "150 cm"],
      answer: 1,
      explanation:
        "Tepe orijinde, eksen x yönündeyken parabol y² = 4px'tir. Kenar noktası (6 cm, 30 cm): 900 = 4p × 6, p = 37.5 cm. 75 cm yarı latus rectum ℓ = 2p'dir; 150 cm, 4'ü unutmaktan ya da yarıçap yerine çapı kullanmaktan çıkar; 6 cm odağı çanağın ağzında sanmaktır. Denetim: ağız düzleminden odağa yol, tepeye çarpan ışın için 6 + 37.5 = 43.5 cm, kenara çarpan için √(31.5² + 30²) = 43.5 cm.",
    },
  ],
  next: [
    { href: "kepler-yasalari.html", title: "Kepler Yasaları — Gezegen Yörüngeleri", why: "Buradaki elipsler durağandır; orada gezegen yörüngede koşar: eşit zamanda eşit alan, günberide hızlanma ve T² = a³." },
    { href: "optik-yansima-kirilma.html", title: "Optik: Yansıma ve Kırılma", why: "Işığın düz bir yüzeyde yansıması ve kırılması: Snell yasası, Fresnel denklemleri, tam iç yansıma ve Fermat'ın en kısa zaman ilkesini sınayan bir çizim." },
    { href: "atislar.html", title: "Eğik Atış", why: "Düzgün yerçekiminde havasız atış bir parabol çizer; hava direncini açınca yolun artık hiçbir koniğe benzemediğini gör." },
    { href: "matris-donusumleri.html", title: "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek", why: "Küçük bir evi 2×2 matrisle döndür, ger, yansıt; determinant ve özdeğerler, koniğin eksenlerini veren kuadratik form matrisinin dilidir." },
  ],
  sources: [
    { title: "OpenStax · Calculus Volume 2, 7.5 Conic Sections", url: "https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections", note: "Parabol, elips ve hiperbolün denklemleri, dışmerkezlik ve doğrultman, kutupsal denklem ve ikinci derece denklemin ayırıcısı; çözümlü örnekler (İngilizce, açık ders kitabı)." },
    { title: "Wikipedia · Conic section", url: "https://en.wikipedia.org/wiki/Conic_section", note: "Tanımlar, sınıflandırma ve tarihçe: Menaechmus, Apollonius, Pappus, Ömer Hayyam, Kepler, Wallis ve de Witt (İngilizce)." },
    { title: "Wikipedia · Dandelin spheres", url: "https://en.wikipedia.org/wiki/Dandelin_spheres", note: "İki kürenin kesitin odaklarına değdiğini ve PF₁ + PF₂'nin neden sabit olduğunu gösteren kanıt, çizimleriyle; 1822 tarihi (İngilizce)." },
    { title: "Wikipedia · Halley's Comet", url: "https://en.wikipedia.org/wiki/Halley%27s_Comet", note: "Halley'in 1705 tahmini, 25 Aralık 1758 gözlemi, Jüpiter ve Satürn'ün 618 günlük gecikmesi, yörünge öğeleri ve ters yönlü yörünge (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
