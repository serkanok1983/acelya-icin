window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sozdizimi-ve-dilbilgisi"] = {
  slug: "sozdizimi-ve-dilbilgisi",
  predict: "Okuyabileceklerimiz sözcüğü bu biçimiyle bir grubun içinden seçim bildirir mi?",
  transfer: {
    prompt: "“Yaşlı kadın ve adam banka oturdu” cümlesinde adamın da yaşlı olduğu kesin mi? Küçük bir parantezle iki okuma gösterebilir misin?",
    answer: "“(Yaşlı kadın) ve adam” okumasında sıfat yalnız kadına bağlanır. “Yaşlı (kadın ve adam)” okumasında ise iki kişiyi de niteler. İkisinin de yaşını vurgulamak istersen “Yaşlı kadın ve yaşlı adam” diyebilirsin."
  },
  title: "Söz Dizimi ve Dil Bilgisi: Sözcüğün ve Cümlenin Mimarisi",
  field: "Dil ve Edebiyat",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "Tek bir Türkçe sözcük on bir parçadan oluşabilir, bir cümle iki ayrı ağaca oturabilir. Biçimbirimleri böl, öbekleri sına, dünya dillerinin sözcük dizimini 1376 dillik veriyle karşılaştır.",
  hook:
    "“Avrupalılaştıramadıklarımızdanmışsınız” bir sözcük mü, bir cümle mi? İçinde on bir parça var ve hiçbiri rastgele sıralanmamış: aynı ekleri başka bir düzenle dizersen Türkçe olmaktan çıkar. Hiç kural ezberlemediğin hâlde bunu nereden biliyorsun?",
  bigIdea:
    "Dil düz bir sözcük dizisi değil, iç içe geçmiş bir yapıdır: biçimbirimler sözcükte, sözcükler öbeklerde belli bir düzenle birleşir; dil bilgisi bu örtük düzeni betimlemeye çalışır ve onu nasıl çizeceğimiz konusunda birden çok kuram yarışır.",
  story: [
    "Sözcükler arasındaki bağımlılık fikri, kayda geçmiş en eski dilbilgileri kadar eskidir; Sanskritçenin dilbilgini Pāṇini'nin çalışması bunun erken bir örneği sayılır. Cümleyi iç içe öbeklere bölen bakış ise Antik Çağ'ın terim mantığından gelen bir ikiliğe dayanır: cümle bir özne ile bir yüklemdir. Bu ikinci bakışa itiraz eden en güçlü ses Fransız dilbilimci <strong>Lucien Tesnière</strong> oldu. Ona göre cümlenin merkezi eylemdir; özne de nesne gibi eyleme bağlanan bir ögedir. Başyapıtı <em>Éléments de syntaxe structurale</em>, 1954'teki ölümünden beş yıl sonra, 1959'da yayımlandı ve modern <strong>bağımlılık dil bilgisinin</strong> başlangıcı kabul edilir.",
    "İki yıl önce, 1957'de, Noam Chomsky <em>Syntactic Structures</em> kitabında dilbilimcilerin hâlâ tartıştığı bir cümle verdi: “Colorless green ideas sleep furiously” (Renksiz yeşil fikirler öfkeyle uyur). Cümle anlamsızdır ve büyük olasılıkla daha önce hiç söylenmemişti; aynı sözcüklerin ters dizilişi de öyle. Yine de İngilizce konuşan herkes birincisini kuruluşça düzgün, ikincisini bozuk bulur. Chomsky'nin çıkardığı sonuç şuydu: dilbilgisellik ne anlamla ne de istatistiksel olasılıkla aynı şeydir. Tartışma bitmedi: 2000'de Fernando Pereira gazete metinleriyle eğittiği basit bir istatistik modelde ters dizilişin yaklaşık 200 bin kat daha olasılıksız çıktığını gösterdi.",
    "Joseph Greenberg 1963'te başka bir yoldan gitti: çoğunlukla 30 dillik bir örneğe bakarak 45 <strong>evrensel</strong> önerdi. Kimi mutlak (“her zaman”), çoğu istatistikseldi (“rastlantıdan çok daha büyük bir sıklıkla”). Bugün bu eğilimler çok daha büyük verilerle sınanabiliyor: Matthew Dryer ile Martin Haspelmath'ın editörlüğünü yaptığı <strong>WALS</strong> (Dünya Dil Yapıları Atlası) çevrimiçi sürümü, özne, nesne ve yüklemin sırasını 1376 dil için tek tek kaydeder. Bu kadar çok dili karşılaştırmak ortak bir yazım da gerektirir: Bernard Comrie, Martin Haspelmath ve Balthasar Bickel'in <strong>Leipzig Açıklama Kuralları</strong> (Şubat 2008'de gözden geçirilmiş sürüm), dergilerdeki biçimbirim biçimbirim açıklama satırının on kuralını ve standart kısaltmalarını belirler.",
  ],
  core: [
    {
      heading: "Biçimbirim, değişke ve açıklama satırı",
      body:
        "<strong>Biçimbirim</strong>, anlam ya da dilbilgisel işlev taşıyan en küçük parçadır. “Evlerimizde” dört biçimbirimdir: ev (kök), -ler (çoğul), -imiz (1. çoğul kişi iyeliği), -de (bulunma). Aynı biçimbirim ses ortamına göre başka biçimlerde görünür: “odalarımızda”da çoğul -lar, durum -da olur. Bu biçimler bir biçimbirimin <strong>değişkeleridir</strong>; dilbilimciler aileyi büyük harfli soyut biçimle yazar: -lAr, -DA. Leipzig kurallarında biçimbirim sınırı iki satırda da aynı sayıda kısa çizgiyle gösterilir, dilbilgisel anlamlar büyük harfli kısaltmalarla yazılır; bir parça birkaç anlam taşıyorsa anlamlar noktayla ayrılır (FUT.PTCP), görünür biçimi olmayan anlam köşeli ayraca girer (PST[3SG]). Açıklama satırı bir çözümleme iddiası değil, okurun yapıyı görmesine yarayan bir araçtır.",
      formula: "ev-ler-imiz-de · ev-PL-1PL.POSS-LOC",
      formulaNote: "Üstte biçimbirimler, altta açıklamaları; iki satırda çizgi sayısı aynıdır. Kişi ile sayı arasına nokta konmaz: 1PL.",
    },
    {
      heading: "Yapım, çekim ve eklerin sırası",
      body:
        "<strong>Yapım eki</strong> yeni bir sözcük kurar (göz → gözlük), <strong>çekim eki</strong> aynı sözcüğün cümledeki biçimini verir (gözlük → gözlükler, gözlüğü). Greenberg'in 28. evrenseline göre ikisi kökün aynı yanındaysa yapım her zaman kök ile çekimin arasındadır. Türkçe betimlemeler ad çekimini genellikle çoğul, iyelik, durum, kişi sırasıyla verir; eylemde çatı ekleri olumsuzluk ve zaman eklerinden önce gelir. “Genellikle” sözü önemlidir: “teyzemler” (teyzem ve ailesi) sözcüğünde iyelik çoğuldan önce gelir. Ayrım da her zaman keskin değildir: -ki, olumsuzluk eki -mA ya da -(y)Abil gibi eklerin yapım mı çekim mi sayılacağı tartışmalıdır; sayfa bunları “sınırda” diye işaretler.",
      formula: "kök – yapım – çekim",
      formulaNote: "Çocuk-luğ-umuz-u: çocuk (kök), -lIk (yapım, adlaştırma), -(I)mIz ve -(y)I (çekim). Ters dizilişte bir çekim eki yapım ekinin önüne geçerdi.",
    },
    {
      heading: "Öbek, baş ve öbek testleri",
      body:
        "Cümlede bazı sözcükler tek bir birim gibi davranır: “yaşlı adam” bir birimdir, “adam dün” değildir. Bu birimlere <strong>öbek</strong> ya da <strong>bileşen</strong> denir; öbeğin türünü <strong>başı</strong> belirler: başı ad olan ad öbeği, başı eylem olan eylem öbeği, başı ilgeç olan ilgeç öbeği. Bir dizinin öbek olup olmadığını yerine koyma, soru–yanıt, taşıma, bağlama ve eksiltme testleri sınar. Testler ipucudur, kanıt değil: sık sık çelişirler, bir testten geçmek öbekliği kanıtlamaz, kalmak da dışlamaz. Çoğu İngilizce için geliştirildi; Türkçede ögeler tek tek yer değiştirebildiği için taşıma testi özellikle gevşektir ve iki ayrı öbeği de birlikte taşıyabilir.",
      formula: "[AÖ S:eski Bel:bir A*:kitap]",
      formulaNote: "Köşeli ayraç bir öbeği, yıldız başı gösterir. Türkçede baş sondadır: niteleyiciler başın önünde birikir.",
    },
    {
      heading: "İki çerçeve: öbek yapısı ve bağımlılık",
      body:
        "<strong>Öbek yapısı</strong> çözümlemesi sözcükleri iç içe öbeklere toplar; her sözcük de bir bileşendir, bu yüzden düğüm sayısı sözcük sayısından fazladır. <strong>Bağımlılık</strong> çözümlemesi her sözcüğe tek düğüm verir ve sözcükleri baştan bağımlıya giden oklarla bağlar; kökte çekimli eylem durur. Orada bileşen, bir sözcüğün bütün bağımlılarıyla birlikte oluşturduğu tam alt ağaçtır. Sayfanın ilk cümlesinde (8 sözcük) öbek yapısı 14 bileşen sayar, bağımlılık 8; “eski bir kitap verdi” gibi eylem öbekleri yalnız birincisinde bileşendir. Hangisinin daha doğru olduğu testlerle karara bağlanmaya çalışılır, ama testler tutarsız olduğu için tartışma sürer. İki çerçeve aynı olguyu da farklı yorumlar: <strong>yapısal belirsizlikte</strong> sözcükler aynı kalırken farklı gruplama farklı anlam verir (“yaşlı adamın kedisi”: yaşlı olan adam mı, kedi mi?).",
      formula: "öbek yapısı: n + çok sözcüklü öbek · bağımlılık: n",
      formulaNote: "n sözcük sayısı; tek sözcüklü öbek (yalnız “torununa” gibi) zaten sözcük olarak sayılır. Yaşlı adam cümlesinde 8 + 6 = 14 ile 8; çiçek cümlesinde 6 + 5 = 11 ile 6.",
    },
    {
      heading: "Sözcük dizimi: evrensel mi, eğilim mi?",
      body:
        "WALS 81A'ya göre 1376 dilin 564'ü SOV, 488'i SVO, 189'unun ise baskın bir dizimi yok; nesnenin özneden önce geldiği üç dizim (VOS, OVS, OSV) toplam yalnız 40 dil. Greenberg'in 1. evrenseli (bildirme cümlesinde özne neredeyse her zaman nesneden önce) baskın dizimi olan 1187 dilin %96,6'sına uyar. Yine de bu sayılar dil sayısıdır: yakın akraba diller ayrı ayrı sayılır, bu yüzden bir oran tek başına aileden bağımsız bir yasa göstermez. Evrenseller bu yüzden en güvenli biçimde <strong>güçlü eğilimler</strong> olarak okunur. Türkçe bu eğilimlerin ders kitabı örneğidir: SOV, son ilgeçli, tamlayan, sıfat ve ilgi tümceciği addan önce; kısaca baş sonda. Ama dizim görece serbesttir ve işlev taşır: cümle başı konudur, yüklemin hemen önü <strong>odaktır</strong>, yüklemden sonrası arka plan bilgisidir.",
      formula: "1147 / (1147 + 40) = %96,6",
      formulaNote: "Baskın dizimi olan 1187 dilde özne nesneden önce gelen diller (SOV, SVO, VSO) ile aykırı 40 dil.",
    },
  ],
  lab: {
    intro:
      "Sayfa beş sekmeli bir çözümleme tezgâhıdır. <strong>Biçimbirimler</strong> sekmesinde bir sözcük seçip harf aralarındaki çizgilere dokunarak sınır koyar, <strong>Denetle</strong> ya da <strong>Çözümü göster</strong> ile Leipzig satırını açarsın; aynı sekmede ekleri sıraya dizer ve dört dili tipolojik türlere ayırırsın. <strong>Öbekler ve ağaçlar</strong>da iki sözcüğe dokunarak bir dizi seçer, beş öbek testinin sonucunu ve iki çerçevenin hükmünü okursun. <strong>Yapısal belirsizlik</strong> okumaları ağaçlara eşletir, <strong>Sözcük dizimi</strong> WALS sayılarını, evrenselleri, baş bulmayı ve odağı gösterir. <strong>Alan nasıl bilir?</strong> sekmesinde sekiz cümleyi 1–7 arası puanlarsın; puanlar hiçbir yere gönderilmez. Her sekmede <strong>Bu sekmeyi sıfırla</strong> düğmesi var.",
    experiments: [
      {
        title: "On altı harf, altı biçimbirim",
        predict: "“evlerimizdekiler” sözcüğünde kaç sınır var? Yalnız ev-ler-imiz sınırlarını koyarsan sayfa ne der?",
        do: "Biçimbirimler sekmesinde varsayılan “evlerimizdekiler” seçiliyken ev|ler, evler|imiz ve evlerimiz|de aralarına sınır koy (2., 5. ve 9. harften sonra), Denetle'ye bas. Sonra evlerimizde|ki ve evlerimizdeki|ler sınırlarını da ekleyip yeniden denetle. Ardından Eklerin sırası bölümünde ev setinde Altı sıranın hepsini göster'e bas.",
        observe: "İlk denetimde “3 / 5 · 2 · 0”: üç sınır doğru, iki eksik, fazla yok; eksik sınırlar sarı görünür. İki sınırı ekleyince “Tam isabet” ve Leipzig satırı “ev-PL-1PL.POSS-LOC-REL-PL” açılır. Altı sıranın yalnız biri (evlerimizde) Türkçe bir sözcüktür; “evimizdeler” var ama başka bir sözcüktür (-ler orada 3. çoğul kişi), kalan dördü yıldızlıdır.",
        explain: "Eklerin sırası anlamdan önce gelen bir kuraldır: iyelik durumdan önce, çoğul iyelikten önce gelir. -ki bulunma ekinden sonra sözcüğü yeniden ad gibi davranan bir tabana çevirir ve çoğul ikinci kez gelebilir. -ki yapım sayılırsa bir çekim ekinden sonra geldiği için Greenberg 28 zorlanır; sayfa bu yüzden onu “sınırda” işaretler.",
      },
      {
        title: "Test geçmek öbek olmak mı?",
        predict: "“yaşlı adam”, “dün torununa” ve “torununa eski” dizilerinden hangileri testlerden geçer? Geçen her dizi bir öbek midir?",
        do: "Öbekler ve ağaçlar sekmesinde “Yaşlı adam dün torununa eski bir kitap verdi.” cümlesinde önce “yaşlı”, sonra “adam” sözcüğüne dokun; sonuçları oku. Seçimi kaldır, aynısını “dün”–“torununa” ve “torununa”–“eski” için yap. Son olarak “eski”–“verdi” dizisini seç.",
        observe: "“yaşlı adam” 4 / 4 uygulanabilir testten geçer; öbek yapısında AÖ, bağımlılıkta “tam alt ağaç (baş: adam)”. “dün torununa” yerine koyma ve soru–yanıtta kalır ama taşıma ile bağlamada geçer; sayfa bunlara “aşırı geniş” der ve iki çerçeve de onu bileşen saymaz. “torununa eski” bir öbeği böler ve hiçbir testten geçmez. “eski bir kitap verdi” eksiltmeden geçer (“…, kızına da.”), öbek yapısında EÖ'dür ama bağımlılıkta tam alt ağaç değildir.",
        explain: "Türkçede ögeler tek tek yer değiştirebildiği için iki komşu öbek birlikte de taşınabilir; test bu yüzden öbek olmayan diziyi de geçirir. Eylem öbeği konusundaki ayrılık ise iki çerçevenin gerçek farkıdır: bağımlılıkta eylemin bazı bağımlılarıyla oluşturduğu parça bir düğüm değildir. Sayfadaki sayaç bu cümlede 14 ile 8 bileşen gösterir.",
      },
      {
        title: "Bir dizi, üç ağaç",
        predict: "“eski komşumuzun evinin kapısı” kaç farklı şey anlatabilir? “eski” hangi adlara bağlanabilir?",
        do: "Yapısal belirsizlik sekmesinde bu örneği seç. Her okumayı (eski yani önceki komşu, eski ev, eski kapı) okuyup altındaki düğmelerle bir ağaca eşle; köşeli ayraç yazımını durum satırında karşılaştır.",
        observe: "Üç okuma üç ayrı ağaçla birebir eşleşir; “Artık komşumuz olmayan birinin evinin kapısı” okuması “[[[eski komşumuzun] evinin] kapısı]” ağacına gider. Doğru eşlemelerde sayaç bu örnek için 3 / 3'e çıkar; dört örneğin toplamı 9 okumadır.",
        explain: "Sözcüklerin hiçbiri belirsiz değildir; belirsizlik sıfatın hangi öbeğe bağlandığından doğar. Sözcük sırası aynı kalırken anlam farkını açıklayan tek şey gruplamadır: söz diziminin yalnız sıra olmadığının en doğrudan kanıtı budur. Türkçede baş sonda olduğu için niteleyiciler önde birikir ve bu tür belirsizliğin başlıca kaynağı olur.",
      },
      {
        title: "Payda değişince evrensel",
        predict: "Baskın dizimi olmayan 189 dili çıkarırsan “özne başta” oranı artar mı, azalır mı? Türkçede soru sözcüğü nereye gelir?",
        do: "Sözcük dizimi sekmesinde Baskın dizimi olmayan dilleri de göster kutusunu kapatıp aç. Evrenseli veriyle sına menüsünden sırayla Greenberg 1, Greenberg 4 ve Greenberg 3'ü seç. Ardından odak bölümünde hazır dizilişlere bas ve ögeleri oklarla kaydır.",
        observe: "Kutu açıkken SOV “564 dil · %41,0”, özne başta “1052 dil · %76,5”; kapatınca payda 1187 olur ve oran %88,6'ya çıkar. Greenberg 1: 1147 / 1187 · %96,6, 40 aykırı. Greenberg 4: 472 / 486 · %97,1, 14 aykırı. Greenberg 3 sınanmaz: açılan tablolarda çapraz sayım yok. “Ali bugün eve arabayla gidiyor.” cümlesinde odak “arabayla”, soru “Ali bugün eve neyle gidiyor?”; “Ali eve gidiyor, arabayla bugün” dizilişinde odak “eve” olur, kalan ikisi arka plana düşer.",
        explain: "Oranlar paydaya bağlıdır: aynı 1052 dil, neyi saydığına göre %76,5 ya da %88,6 eder. Evrenseller istatistikseldir ve diller birbirinden bağımsız örnekler değildir; aykırılar az ama vardır. Odak modelinde soru sözcüğü yanıtın geleceği yere, yüklemin hemen önüne oturur. Sayfa yalnız sırayı modeller; konuşmada odak vurguyla da kurulur.",
      },
    ],
  },
  wow: [
    {
      title: "On bir parçalı bir sözcük",
      body:
        "“Avrupalılaştıramadıklarımızdanmışsınız” (kabaca: “Anlaşılan siz, Avrupalı yapamadıklarımızdansınız”) sayfada Avrupa-lı-laş-tır-ama-dık-lar-ımız-dan-mış-sınız diye on bir biçimbirime ayrılır. Wikipedia'daki İngilizce çevirisi on bir sözcük tutar; Türkçede bu anlamların hepsi tek sözcükte, İngilizcedekine kabaca ters bir sırayla dizilir. Sondaki -mış duyulan ya da çıkarılan bilgiyi, yani “anlaşılan”ı anlatır.",
    },
    {
      title: "Nesneyle başlamak neredeyse yok",
      body:
        "WALS 81A'daki 1376 dilin yalnız 40'ında (%2,9) baskın dizim nesneyle özneden önce başlar: VOS 25, OVS 11, OSV 4. Buna karşılık SOV ve SVO birlikte 1052 dil eder. Türkçenin SOV dizimi, WALS'ta en çok dilin paylaştığı sıradır.",
    },
    {
      title: "200 bin kat olasılıksız",
      body:
        "Chomsky “renksiz yeşil fikirler” cümlesiyle olasılığın dilbilgiselliği açıklayamayacağını savundu. 2000'de Fernando Pereira, gazete metinleriyle eğitilmiş basit bir Markov modelinde aynı sözcüklerin ters dizilişinin yaklaşık 200 bin kat daha olasılıksız çıktığını gösterdi. Tartışma kapanmadı; yalnızca daha nicel hâle geldi.",
    },
  ],
  worked: {
    title: "Bir sözcüğü çözümlemek: okuyabileceklerimizden",
    prompt:
      "“okuyabileceklerimizden” sözcüğünü biçimbirimlerine ayır, Leipzig kurallarıyla açıkla ve Greenberg 28 ile sına. Sonra şunu sor: körlemesine sınır koyan biri kaç farklı bölme arasından seçim yapardı?",
    steps: [
      "Kökü bul: oku- (eylem). Kalanı soyut biçimlerle oku: -(y)Abil (yeterlik), -(y)AcAk (gelecek ortacı), -lAr (çoğul), -(I)mIz (1. çoğul kişi iyeliği), -DAn (ayrılma). Bölme: oku-yabil-ecek-ler-imiz-den, yani 5 sınır, 6 parça.",
      "Açıklama satırını yaz: oku-ABIL-FUT.PTCP-PL-1PL.POSS-ABL. -ecek tek parçada iki anlam taşıdığı için anlamlar noktayla ayrılır (kural 4); 1PL'de kişi ile sayı arasına nokta konmaz (kural 5). ABIL Leipzig listesinde yoktur; kural 3 listenin genişletilmesine izin verir.",
      "Greenberg 28'i sına: türler sırasıyla kök, sınırda, sınırda, çekim, çekim, çekim. Bütün çekim ekleri sonda toplanmış; yapım sayılabilecek her ek kök ile çekimin arasındadır, yani evrensel karşılanır.",
      "Sözcükte 22 harf vardır. Aralarındaki 21 yere tek tek sınır koymayı ya da koymamayı seçersek 2²¹ = 2.097.152 farklı bölme çıkar. Alıştırma bunlar arasından, kullandığı dilbilgisel çözümlemedeki beş sınırı arar.",
      "Sayfada dene: Biçimbirimler sekmesinde “okuyabileceklerimizden”i seç ve Çözümü göster'e bas. Sayaç “5 / 5 · 0 · 0” ve Leipzig satırı “oku-ABIL-FUT.PTCP-PL-1PL.POSS-ABL” gösterir.",
    ],
    result:
      "Dersin çözümlemesinde sözcük altı parçaya ayrılır: oku-yabil-ecek-ler-imiz-den. Son üç parça çoğulu, birinci çoğul kişi iyeliğini ve ayrılma hâlini gösterir. 21 harf aralığı 2.097.152 olası sınır dizisi verir. Bunları elemek için yalnız harflere bakmak yetmez, her parçanın görevini ve eklerin sırasını açıklamak gerekir.",
  },
  misconceptions: [
    {
      myth: "Dil bilgisi, doğru yazmanın ve konuşmanın kurallarıdır.",
      truth:
        "Dilbilimde dil bilgisi buyurgan değil betimleyicidir: konuşurların zaten bildiği örtük düzeni anlatır. “*Evlerdemiz” kimseye öğretilmeden yanlış gelir; dil bilgisinin işi bu bilginin neden ve nasıl işlediğini açıklamaktır.",
    },
    {
      myth: "Anlamsız bir cümle dil bilgisi dışıdır.",
      truth:
        "“Renksiz yeşil fikirler öfkeyle uyur” anlamsızdır ama kuruluşu düzgündür; “Ben dün kitap okudun” ise anlaşılır ama kişi uyumu bozuktur. Alan nasıl bilir? sekmesinde “Renksiz yeşil fikirler” cümlesini puanlayınca sayfa, düşük puan verdiysen anlamı da yargılamış olabileceğini hatırlatır. Kabul edilebilirlik (dereceli yargı) ile dilbilgisellik (kuramsal kavram) aynı şey değildir.",
    },
    {
      myth: "Türkçede sözcük sırası serbesttir, yani önemsizdir.",
      truth:
        "Nesne belirtiliyse altı özne–nesne–yüklem dizilişinin hepsi geçerlidir, çünkü işlevi durum ekleri taşır (belirtisiz nesne ise yüklemin hemen önünde kalır). Ama sıra bilgi yapısını taşır: “Ali bugün eve arabayla gidiyor” ile “Ali arabayla bugün eve gidiyor” farklı soruları yanıtlar; ilki “neyle?”, ikincisi “nereye?”.",
    },
    {
      myth: "Bir dizi öbek testlerinden geçiyorsa kesinlikle öbektir.",
      truth:
        "Testler ipucudur. Sayfadaki “dün torununa” dizisi taşıma ve bağlama testlerinden geçer ama tek bir öbek değildir; tek başına “adam” ise yerine koyma, soru ve taşıma testlerinin hiçbirinden geçmez ama öbek yapısı onu bir bileşen sayar.",
    },
  ],
  glossary: [
    { term: "Biçimbirim", definition: "Anlam ya da dilbilgisel işlev taşıyan, daha küçük anlamlı parçalara bölünemeyen birim; ev, -ler, -de gibi." },
    { term: "Değişke (alomorf)", definition: "Aynı biçimbirimin ses ortamına göre aldığı farklı biçimlerden biri; -lAr biçimbiriminin -ler ve -lar değişkeleri gibi." },
    { term: "Yapım ve çekim", definition: "Yapım eki yeni bir sözcük kurar (göz → gözlük); çekim eki aynı sözcüğün cümledeki dilbilgisel biçimini verir (gözlükler)." },
    { term: "Eklemeli dil", definition: "Sözcükleri sınırı açık, her biri çoğunlukla tek anlam taşıyan eklerin art arda gelmesiyle kuran dil; Türkçe ve Fince gibi." },
    { term: "Öbek (bileşen)", definition: "Cümlede tek bir birim gibi davranan, başının türüne göre adlandırılan sözcük grubu; “yaşlı adam” bir ad öbeğidir." },
    { term: "Baş", definition: "Öbeğin türünü ve dağılımını belirleyen sözcük; “sabaha kadar” ilgeç öbeğinin başı “kadar”dır." },
    { term: "Bağımlılık dil bilgisi", definition: "Her sözcüğü tek düğüm sayan ve sözcükleri baştan bağımlıya giden ilişkilerle bağlayan söz dizimi çerçevesi; köke çekimli eylemi koyar." },
    { term: "Yapısal belirsizlik", definition: "Aynı sözcük dizisinin farklı biçimlerde gruplanabilmesinden doğan, sözcük anlamlarından bağımsız çok anlamlılık." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Dilbilim bölümlerinde bu sayfanın iki katı ayrı derslere ayrılır: <strong>Biçimbilim</strong> ve <strong>Söz dizimi</strong>. Biçimbilimde çözümleme yalnız sınır koymak değildir; sıfır biçimbirimler, kaynaşmış ekler ve yapım ile çekimi ayırmanın ölçütleri tartışılır. Söz diziminde öbek testleri, baş kavramı ve ağaçlar bir kuram içinde kullanılır; öğrenci aynı veriyi birden çok çerçevede çizmeyi öğrenir. <strong>Dil Tipolojisi</strong> derslerinde WALS gibi veritabanlarıyla çalışılır ve dillerin bağımsız örnek olmadığı sorunu (aile ve bölge etkisi) örnekleme yöntemleriyle ele alınır.",
      "Kuramsal tablo tek bir doğru üzerine kurulu değildir. Stanford Felsefe Ansiklopedisi'nin dilbilim felsefesi maddesi üç eğilim ayırır: gözlenen kullanımı ve derlemleri esas alan dışsalcılar; dili genel bilişsel ve toplumsal yetilerden doğmuş sayan işlevci ve kullanım temelli <strong>ortaya çıkışçılar</strong>; konuşur sezgilerinden doğuştan bir dil yetisinin evrensel ilkelerine ulaşmaya çalışan <strong>üretici</strong> özcüler. Madde, çoğu araştırmacının üçünden de bir şey aldığını not eder. Joan Bresnan ve arkadaşlarının derlem çalışmaları, sezgiyle “dil bilgisi dışı” sayılan bazı yapıların kullanımda geçtiğini ve tercih edilmeyen yapılar olarak modellenebildiğini gösterdi. Biçimsel tarafta öbek yapısı kuralları bağlamdan bağımsız dilbilgilerine, bağımlılık ağaçları da bilgisayarlı dilbilimdeki ayrıştırıcılara ve ağaç bankalarına bağlanır.",
    ],
    topics: ["Biçimbilim", "Söz dizimi kuramları", "Bağımlılık ayrıştırma", "Dil tipolojisi ve WALS", "Bilgi yapısı: konu ve odak", "Derlem dilbilimi", "Deneysel söz dizimi", "Bağlamdan bağımsız dilbilgileri"],
  },
  quiz: [
    {
      question: "WALS 95A'da nesnesi yüklemden önce gelen 486 dilin 472'si son ilgeçlidir. Bu sonuç Greenberg'in 4. evrenseli için en iyi nasıl okunur?",
      options: [
        "Evrensel kanıtlanmıştır; 14 aykırı dil yanlış kodlanmış olmalı",
        "Güçlü bir istatistiksel eğilimdir; ama akraba diller ayrı sayıldığı için %97,1 bağımsız gözlem oranı değildir",
        "Evrensel çürütülmüştür, çünkü aykırı diller vardır",
        "Sonuç rastlantıdır, çünkü ilgeçlerle sözcük dizimi arasında bağ olamaz",
      ],
      answer: 1,
      explanation: "Greenberg 4 kendisi istatistikseldir (“rastlantıdan çok daha büyük bir sıklıkla”), bu yüzden 14 aykırı dil onu çürütmez. Ama WALS dil sayar: aynı aileden pek çok dil ortak atadan aldığı dizimi taşır, bu yüzden oran aileden bağımsız bir yasa gibi okunmamalıdır.",
    },
    {
      question: "“Dün torununa” dizisi taşıma ve bağlama testlerinden geçiyor, yerine koyma ve soru–yanıt testlerinde kalıyor. Bundan ne çıkar?",
      options: [
        "Dizi bir öbektir, çünkü testlerin yarısından geçti",
        "Taşıma ve bağlama bu dizide aşırı geniştir: iki ayrı öbek birlikte de taşınıp bağlanabilir",
        "Yerine koyma testi Türkçede hiç çalışmaz",
        "Bağımlılık dil bilgisi bu diziyi bileşen sayar",
      ],
      answer: 1,
      explanation: "Türkçede ögeler tek tek yer değiştirebildiği için iki komşu öbek birlikte de taşınabilir; bağlama da öbek olmayan dizileri geçirebilir. Testlerden geçmek öbekliği kanıtlamaz. İki çerçeve de bu diziyi bileşen saymaz; tek bir adıl ya da tek bir soru sözcüğü onu karşılayamaz.",
    },
    {
      question: "Hangi ek dizilişi Greenberg'in 28. evrenselini çiğner?",
      options: [
        "kök – yapım – çekim",
        "kök – yapım – yapım – çekim",
        "kök – çekim – yapım",
        "kök – çekim – çekim",
      ],
      answer: 2,
      explanation: "Evrensel, yapım ve çekim kökün aynı yanındaysa yapımın kök ile çekimin arasında olduğunu söyler. Çekimden sonra gelen bir yapım eki bunu bozar. Türkçenin -ki eki tam bu yüzden ilginçtir: bulunma ekinden sonra gelir; yapım sayılırsa evrensel zorlanır, sayfa onu “sınırda” işaretler.",
    },
  ],
  next: [
    { href: "turkcenin-ses-yapisi.html", title: "Türkçenin Ses Yapısı: Ünlü Uyumu, Ünsüz Değişimi ve Hece", why: "Burada -lAr ve -DA diye soyut yazılan eklerin -ler/-lar, -de/-te değişkelerini hangi kuralların seçtiğini ek motoruyla dene." },
    { href: "bicimsel-diller-ve-otomata-teorisi.html", title: "Biçimsel Diller ve Otomata Teorisi", why: "Öbek yapısı kurallarının matematik karşılığı: bağlamdan bağımsız dilbilgileri, Chomsky hiyerarşisi ve bir dizinin bütün ayrıştırma ağaçlarını bulan CYK algoritması." },
    { href: "anlambilim-ve-edimbilim.html", title: "Anlambilim ve Edimbilim: Anlam İlişkileri, Frege, Kapsam, Grice, Söz Edimleri", why: "Bu sayfanın bıraktığı yerden: yapı kurulduktan sonra anlam nasıl hesaplanır; niceleyicilerin kapsam belirsizliği ve Grice'ın sezdirimleri." },
    { href: "etimoloji-ve-dil-aileleri.html", title: "Etimoloji ve Dil Aileleri: Ses Denklikleri, Soy Ağaçları, Alıntılar", why: "WALS sayılarındaki aile etkisinin arka planı: dillerin soy ağaçları, ses denklikleri ve Türkçenin alıntı katmanları." },
  ],
  sources: [
    { title: "WALS Online · 81A Order of Subject, Object and Verb (M. S. Dryer)", url: "https://wals.info/feature/81A", note: "1376 dilin baskın özne–nesne–yüklem dizimi: SOV 564, SVO 488, VSO 95, VOS 25, OVS 11, OSV 4, baskın dizim yok 189; 13 Kasım 2026'da okundu (İngilizce)." },
    { title: "The Leipzig Glossing Rules (Comrie, Haspelmath, Bickel)", url: "https://www.eva.mpg.de/lingua/resources/glossing-rules.php", note: "Biçimbirim biçimbirim açıklama satırının on kuralı ve standart kısaltma listesi; Şubat 2008'de gözden geçirilmiş sürüm (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Philosophy of Linguistics", url: "https://plato.stanford.edu/entries/linguistics/", note: "Dışsalcı, ortaya çıkışçı ve özcü (üretici) eğilimler, dilbilgisellik yargıları ve Bresnan'ın derlem çalışmaları (İngilizce)." },
    { title: "Wikipedia · Greenberg's linguistic universals", url: "https://en.wikipedia.org/wiki/Greenberg%27s_linguistic_universals", note: "Greenberg'in 1963 makalesindeki 45 evrenselin listesi; 1, 4 ve 28. evrenseller (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
