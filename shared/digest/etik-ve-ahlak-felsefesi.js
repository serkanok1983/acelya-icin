window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["etik-ve-ahlak-felsefesi"] = {
  slug: "etik-ve-ahlak-felsefesi",
  predict: "Kaybeden otuz kişinin toplam kaybı kazanan elli kişinin kazancını aşacak mı?",
  transfer: {
    prompt: "Bir arkadaşın için ayırdığın son konser biletini, onu çok daha fazla isteyen birine vermen isteniyor. Hangi iki ahlaki soru seni farklı kararlara götürebilir?",
    answer: "Biletin kime daha çok mutluluk vereceğini sorarsan sonuçları karşılaştırırsın. Verdiğin sözü hangi gerekçeyle bozabileceğini sorarsan sözün doğurduğu yükümlülüğü tartarsın. İlk sorunun yanıtı seni ikinci kişiye, diğeri ise arkadaşına yöneltebilir."
  },
  title: "Etik ve Ahlak Felsefesi: Ödev, Sonuç ve Erdem",
  field: "Felsefe ve Mantık",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Belediye planı, kapıdaki katil ve tramvay makası aynı sayfada: toplam fayda, evrensellik sınavı ve altın orta yan yana; hangi kuramın kazandığını ilan etmiyor, sen kaydırıcı ve vakalarla görüyorsun.",
  hook:
    "Belediye bir meydanı yeniden düzenleyecek. Elli kişi bu karardan yarar görürken otuz kişi zarar görecek. Zarar görenlerden biri söz alıp “Bize ne olacağını da tarttınız mı?” diye soruyor. Onun kaybını ne ölçüde hesaba katarsın?",
  bigIdea: "Bir eylemi değerlendirirken sonucuna, verdiğin söze ya da nasıl biri olmak istediğine bakabilirsin. <strong>Sonuç, ödev ve erdem</strong> aynı olayda farklı ayrıntılara dikkatini çeker. Sayılar kimin ne kazandığını anlatır. Hangi ölçüte neden öncelik vereceğini sen gerekçelendirirsin.",
  story: [
    "Antik Yunan’da etik önce “nasıl iyi yaşanır?” sorusuydu. Aristoteles’in <em>Nikomakhos’a Etik</em>’inde erdem (aretê) alışkanlıkla kazanılan bir ortadır; cesaret korkaklık ile pervasızlık arasında, cömertlik cimrilik ile savurganlık arasında kalır. Eudaimonia — çoğu çeviride mutluluk ya da iyi yaşam — erdemli faaliyette gerçekleşir; kurallar listesi değil, karakter eğitimi ön plandadır. Bu çizgi Hristiyan ahlak felsefesi ve Orta Çağ skolastiğiyle birleşince, ödev ve ilahi buyruk vurgusu güçlendi; ama erdem dili Aristoteles’ten modern karakter etiğine kadar sürekli yeniden okundu.",
    "Aydınlanma ve modern dönemde hesap değişti. İngiliz utilitarizminin standart hikâyesinde Jeremy Bentham (1789) ve John Stuart Mill (1863) eylemin ahlaki değerini etkilenenlerin refahıyla ölçer; Mill bazı hazları ve özgürlüğü kaba toplamın üstüne çıkarır. Kant’ın <em>Ahlak Metafiziğinin Temellendirilmesi</em> (1785) ise ters yöne gider: eylemin değeri niyet ve evrensellenebilir azimle ölçülür; insanı yalnız araç olarak kullanma yasağı ödev etiğinin özeti sayılır. İki okul birbirini doğrudan hedef aldı; günümüzde sonuççuluk (consequentialism), ödev etiği (deontology) ve erdem etiği yan yana ders kitaplarında durur, ama hangisinin üstün olduğu felsefi olarak hâlâ tartışmalıdır.",
    "Yirminci yüzyılda ahlak felsefesi hem kuram hem örnek olayla genişledi. Philippa Foot 1967’de tramvay ikilemini gündeme taşıdı; Judith Jarvis Thomson döngü ve köprü çeşitlemeleriyle makas ile kişisel müdahaleyi ayırdı. Rawls adalet kuramını (1971) sonuççu bir tümevarıma değil, hakların önceliğine dayandırdı. Günümüzde kural-utilitarizm, erdem sonuççuluğu, care etiği ve metaetikte nedençilik tartışmaları aynı çatı altında yaşar. Bu sayfa laboratuvar değil: refah birimleri ve evrensellik tablosu öğretim amaçlıdır; gerçek politika, hukuk ve adalet ayrı mücadele alanlarıdır.",
  ],
  core: [
    {
      heading: "Sonuççuluk: toplamı karşılaştır",
      body:
        "Sonuççu kuramlarda doğru eylem, sonuçları — çoğu zaman etkilenenlerin refah toplamını veya beklentisini — diğer seçeneklerden iyi yapan eylemdir. Klasik utilitarizm toplamı en büyütür; eşitlikçi ve öncelikçi sonuççu kuramlar aynı etiketi paylaşsa da dağılıma farklı ağırlık verir. Sayfadaki tahta her seçenek (A–D) için iki grupta kişi sayısı ile kişi başı refah değişimini (−10…+10 öğretim birimi) çarpar; toplam fayda Σ(count×delta) ile sıralanır. Varsayılan senaryoda A = −240, B = 130, C = 60, D = −350; kazanan B’dir. Kişiler arası refahın karşılaştırılabilir olduğu varsayımı sonuççuluğun en tartışılan öncülüdür; sayfa bunu açıkça yazar.",
      formula: "Toplam fayda = Σ (kişi sayısı × refah Δ)",
      formulaNote: "Her seçenekte iki grup vardır; sayfa LessonModel.rankUtilities ile en yüksek toplamı ve eşitlikte birden çok kazananı işaretler.",
    },
    {
      heading: "Ödev etiği: azim ve evrensellik",
      body:
        "Kantçı öğretim özetinde eylem, evrensellenebilir bir azim (maxim) içermeli ve başkalarını yalnız araç olarak kullanmamalıdır. Sayfa üç azim sunar: söz tutma, hayat kurtarmak için yalan, işe yarayan sahte vaat; üç vakada (randevu, kapıdaki katil, acil kredi) seçimlerin ödev çatışması çıkarabilir. Evrensellik sınaması öğretim tablosuyla çalışır: azim herkes tarafından benimsense kendi amacını imkansız kılıyor mu (undermine)? “Söz tutma” azmi için varsayılan üç vakadan yalnız birinde kendini zayıflatmaz; tutarlılık puanı % 33 (1/3). Sayfa tam Kant yorumunu (mükemmel/mükemmel olmayan ödevler) basitleştirir ve çatışmada hangi ödevin ağır bastığını söylemez.",
    },
    {
      heading: "Erdem etiği: orta ve alışkanlık",
      body:
        "Aristotelesçi öğretim modelinde erdem eksenlerin ortasıdır: cesaret, dürüstlük, cömertlik kaydırıcıları 0…100 arasında; 50 öğretim ortası, |v−50|/50 sapma çizilir. Bu bir kişilik testi değildir; kayıt yok, sayfa yenilenince sıfırlanır. Güncel erdem etiği karakteri güç, pratik bilgelik ve topluluk bağları üzerinden de tartışır; sayfa yalnızca klasik altın orta geometrisini görünür kılar. Üç eksen de 50’deyken durum satırı üç ortayı da işaret eder; sapma aşırılık veya eksiklik tarafına düşer.",
    },
    {
      heading: "Vagon ikilemi: sonuç ile ödev gerilimi",
      body:
        "Makas ve köprü senaryolarında sonuç aynıdır (bir ölür, beş kurtulur) ama çoğu insan yanıtları ayırır. Kantçı okumada köprüde itmek kurbanı araç yapar; makasta ölüm çoğu yorumda yan etki sayılır. Sayfadaki atölye workshopLean ile dört öğretim etiketi üretir: sonuccu (her ikisinde müdahale), odev_agirlikli (ikisinde de müdahale yok), sonuc_agirlikli (makas evet, köprü hayır), celiskili (tersi). Bu etiketler yanıtı kanıtlamaz; gerekçe metni ve literatürdeki çifte etki, kişisel güç ve mesafe tartışmaları ayrıca okunur. Ayrıntılı tramvay çeşitlemeleri komşu sayfada kalır.",
    },
  ],
  lab: {
    intro:
      "Dört bölüm aynı sayfada kuramları karşılaştırmalı uygular: <a href='#sonucculuk'>Sonuççu hesap tahtası</a>, <a href='#odev'>Ödev etiği</a>, <a href='#erdem'>Erdem ve altın orta</a> ve <a href='#vagon-ikilemi-atolyesi'>vagon ikilemi atölyesi</a>. Hiçbir bölüm hangi görüşün doğru olduğunu ilan etmez. Refah birimleri ve evrensellik tablosu öğretim değeridir; atölye yanıtlarını yalnızca senin oturumunda işler.",
    experiments: [
      {
        title: "Varsayılan salgın planında kim önde?",
        predict: "Başlangıç kaydırıcılarıyla A–D toplam faydaları sıralandığında hangi seçenek birinci çıkar? D, az sayıda kişiye +10 verdiği için kazanır mı?",
        do: "#sonucculuk bölümünde sayfayı aç; kaydırıcılara dokunmadan çubukları ve “Varsayılan senaryo kazananı” kutusunu oku. İstersen Başlangıç değerleri ile sıfırla.",
        observe: "Toplamlar A = −240, B = 130, C = 60, D = −350 görünür; en yüksek B’dir ve çubuk/tuvalde vurgulanır. D’nin küçük gruptaki +10, 200 kişilik −2 grubu −400 yapar; net −350.",
        explain: "Sonuççu okuma burada net toplamı karşılaştırır; dağılımın adaleti veya haklar bu tabloda yoktur. B’nin kazanması, varsayılan sayıların “yaşlılara öncelik” senaryosunu modellemesinden gelir; kaydırıcıları değiştirince kazanan da değişebilir. Bu, utilitarizmin doğru olduğunu göstermez; yalnızca öncülün (karşılaştırılabilir refah toplamı) hesaba nasıl yansıdığını gösterir.",
      },
      {
        title: "Söz azmi ne kadar tutarlı?",
        predict: "Azim “Verdiğim sözü her zaman yerine getiririm” iken üç vakanın kaçında evrensellik sınavı azmi kendi amacını zayıflatmaz?",
        do: "#odev bölümünde <kbd>Azimini seç</kbd> listesinde söz tutma azmini bırak; vakaları işaretlemeden önce “Evrensellik: geçen / işaretlenen” ve Tutarlılık puanı kutularını oku. Sonra her vakada bir eylem düğmesine bas.",
        observe: "Evrensellik kutusu 1 / 3; Tutarlılık puanı % 33. Yalnız “Randevuya geç kalacaksın” satırında azim kendini zayıflatmaz; kapıdaki katil ve acil kredi satırlarında “Kendi amacını zayıflatır” görünür.",
        explain: "Herkes her sözü mutlaka tutsaydı vaat kültürü sürebilir; ama herkes katil sorusunda yalan söyleyemez ya da herkes sahte vaat verse vaatler işlevsizleşirdi — öğretim tablosu bunu gösterir. Ödev çatışması çıktığında sayfa tek çözüm ilan etmez; hangi ödevin ağır bastığı felsefi olarak açık kalır.",
      },
      {
        title: "Üç eksende tam orta",
        predict: "Cesaret, dürüstlük ve cömertlik kaydırıcıları 50’deyken tuvaldeki noktalar ortada mı? Ortaya döndür düğmesi ne yapar?",
        do: "#erdem bölümünde kaydırıcılara dokunma veya Ortaya döndür (50) düğmesine bas; vdStatus satırını ve tuvali izle.",
        observe: "Üç çıktı da 50; durum satırı üç eksenin de öğretim ortasına yakın olduğunu söyler. Kaydırıcıları 20 veya 80 yapınca noktalar eksiklik veya aşırılık tarafına kayar; mesafe |v−50|/50 ile renklenir.",
        explain: "Aristotelesçi model erdemi tek skorla ölçmez; her eksende ayrı orta vardır. Sayfa karakter profili üretmez; yalnızca “şu anki kaydırıcı konumu”nu gösterir. Gerçek erdem eğitimi alışkanlık, örnek ve topluluk pratiği ister — bunlar simülasyonda yoktur.",
      },
      {
        title: "Makas evet, köprü hayır",
        predict: "Makasta kolu çekip köprüde itmeyen biri hangi öğretim etiketiyle eşleşir? Her iki durumda da evet diyen?",
        do: "<a href='#vagon-ikilemi-atolyesi'>Vagon ikilemi atölyesinde</a> Makas: Evet, Köprü: Hayır seç; gerekçe yazıp yanıtı kaydet. Karşılaştırma kartlarındaki örüntü ve öğretim etiketi satırlarını oku. Ardından her iki yanıtı da Evet yapıp etiketin sonuccu’ya kaydığını kontrol et.",
        observe: "İlk örüntüde özet makas müdahalesi ile köprüde kişisel güç kullanmamayı anlatır; öğretim etiketi sonuc_agirlikli (karma okuma). Her iki evet’te sonuccu etiketi ve sonuçları sayan özet görünür; sayfa yine de seni bir görüşe kilitlemez.",
        explain: "Literatürde bu ayrım çifte etki, kişisel güç ve yakınlık tartışmalarıyla açıklanır; hiçbiri tek başına kuram seçimini kanıtlamaz. Atölye yalnızca yanıt örüntünü etiketler; gerekçe metni en önemli parçadır. Tramvayın döngü ve Foot çeşitlemeleri komşu düşünce deneyleri sayfasında durur.",
      },
    ],
  },
  wow: [
    {
      title: "Mill utilitarizmi kendi babasından ayırdı",
      body:
        "John Stuart Mill utilitarizmi Jeremy Bentham’ın “hesap makinesi” imgelerinden ayırmak için bazı hazları ve özgürlüğü daha yüksek dereceli saydı. Sonuççu etiket altında bugün hâlâ “ham toplam” ile “soyutlanmış” utilitarizm tartışılır; sayfa ham toplamı gösterir, soyutlamayı yapmaz.",
    },
    {
      title: "Tramvaydan önce makas anketi",
      body:
        "Tramvay ikileminin ünlü Foot (1967) ve Thomson (1976) metinlerinden önce, Frank Chapman Sharp 1905’te Wisconsin’de öğrencilere makasçı sorusu sordurmuştu. Düşünce deneyi olarak doğması, anket olarak doğmasından yüz yıl kadar sonra geldi; ikisi de insan yargısını ölçer, ikisi de doğru yanıtı tek başına vermez.",
    },
    {
      title: "Kant ile sonuççular aynı cümleyi paylaşmaz",
      body:
        "“En fazla mutluluğu en fazla sayıda kişi için” (utilitarizm) ile “insanlığı her zaman amaç olarak gör, asla yalnız araç olarak değil” (Kant) aynı karar tablosunda çoğu zaman çatışır. Hibrit kuramlar — kural-utilitarizm, erdem sonuççuluğu — bu çatışmayı yumuşatmaya çalışır; hangisinin başarılı olduğu öğretmenler arasında hâlâ ayrılır.",
    },
  ],
  worked: {
    title: "Seçenek B’nin toplam faydası elle",
    prompt:
      "Varsayılan #sonucculuk ayarlarında Seçenek B (yaşlılara öncelik): Grup 1’de 50 kişi, refah +5; Grup 2’de 30 kişi, refah −4. Toplam faydayı hesapla ve diğer seçeneklerle kıyasla; kazananı söyle.",
    steps: [
      "Grup 1 katkısı: 50 × (+5) = 250 öğretim birimi.",
      "Grup 2 katkısı: 30 × (−4) = −120.",
      "B toplamı: 250 − 120 = 130; sayfa bunu B çubuğunda ve grafikte gösterir.",
      "Aynı formülle A: 80×(−3) + 0 = −240; C: 20×8 + 100×(−1) = 60; D: 5×10 + 200×(−2) = −350.",
      "En yüksek 130 olduğundan varsayılan kazanan B’dir; eşitlik olsaydı sayfa birden çok harfi işaretlerdi.",
    ],
    result:
      "B seçeneğinde 50 kişinin beşer birimlik kazancı 250, diğer 30 kişinin dörder birimlik kaybı 120 eder. Aradaki 130 birim, C’nin 60 biriminden yüksektir. B’nin toplamda birinci çıkması, bu kararda kaybeden 30 kişinin kaybını ortadan kaldırmaz.",
  },
  misconceptions: [
    {
      myth: "En yüksek toplam faydayı veren plan ahlaken doğrudur.",
      truth:
        "Sonuççuluk böyle öğretilebilir, ama sayfa bunu kanıtlamaz. Refah birimlerinin karşılaştırılabilirliği, kişi sayısının ağırlığı ve azınlık hakları sonuççuluğun içinde ve dışında tartışılır. Tablo yalnızca verdiğin sayılarla toplamı hesaplar.",
    },
    {
      myth: "Kant’a göre asla yalan söylenmez; kapıdaki katil sorusu çözümsüzdür.",
      truth:
        "Kant metinlerinde mutlak yalan yasağı okunur; fakat çağdaş Kant yorumcuları çatışan ödevler, mükemmel olmayan ödevler ve istisna tartışmaları sunar. Sayfanın evrensellik tablosu öğretim amaçlı basitleştirilmiştir ve çatışmada çözüm ilan etmez.",
    },
    {
      myth: "Erdem kaydırıcıları 50’ye yakınsa ‘iyi insan’sın.",
      truth:
        "Tuval öğretim geometrisidir; gerçek erdem alışkanlık, pratik bilgelik ve topluluk bağları ister. Sayfa açıkça kişilik testi olmadığını yazar; veri kaydedilmez.",
    },
  ],
  glossary: [
    { term: "Sonuççuluk", definition: "Eylemin ahlaki değerinin sonuçlarına, çoğu zaman etkilenenlerin refahına göre belirlendiği kuramlar ailesi." },
    { term: "Utilitarizm", definition: "Klasik sonuççu görüş; doğru eylem refah toplamını veya beklentisini en büyütür (dağılım tartışmaları ayrıdır)." },
    { term: "Ödev etiği", definition: "Eylemin değerini kurallara, niyete ve evrensellenebilir ilkelere bağlayan yaklaşım; Kant çizgisinin özeti." },
    { term: "Azim (maxim)", definition: "Öznenin eylemini yönettiğini söylediği öznel ilke; Kant’ta evrensellik sınamasının konusu." },
    { term: "Erdem etiği", definition: "Ahlakı karakter, alışkanlık ve erdemlerin gelişimi üzerinden düşünen yaklaşım; Aristoteles’ten günümüze." },
    { term: "Altın orta", definition: "Her erdemde iki aşırı uç arasında öğretilen orta; sayfada 50 işaretidir." },
    { term: "Kişiyi araç olarak kullanma", definition: "Başkasını yalnız kendi amacına hizmet eden bir araç saymak; ödev etiğinde yasaklanan örüntü." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Üniversitede <strong>Ahlak Felsefesi</strong> ve <strong>Uygulamalı Etik</strong> dersleri genelde sonuççu, ödev ve erdem ailelerini ayrı ünitelerde okutur; tramvay ve kapıdaki katil vakaları kural-utilitarizm ile Kant’ı yan yana dizer. <strong>Siyaset felsefesi</strong> ve <strong>adalet kuramı</strong> refah toplamından çok haklar, eşitlik ve kurumsal adalete odaklanır; sayfadaki belediye senaryosu buraya kapı açar ama Rawls, Nozick ve care etiği metinlerini okumadan tamamlanmaz.",
      "Atölyedeki vagon ikilemi <strong>Metaetik</strong> ve <strong>Deneysel felsefe</strong> ile de konuşur: yargıların kökeni, sezgi–argüman gerilimi ve kültürler arası anket farkları. Komşu sayfalardaki düşünce deneyleri ve mantık laboratuvarı, burada duyduğun iddiaların biçimsel iskeletini ve karşı örneklerini test etmene yardım eder; hiçbiri hangi etik kuramın kazanacağını önceden belirlemez.",
    ],
    topics: ["Normatif etik", "Metaetik", "Uygulamalı etik", "Adalet kuramı", "Karakter etiği", "Deneysel felsefe", "Tramvay ve çifte etki"],
  },
  quiz: [
    {
      question: "Varsayılan #sonucculuk ayarlarında hangi seçenek en yüksek toplam faydaya sahiptir?",
      options: ["A (−240)", "B (130)", "C (60)", "D (−350)"],
      answer: 1,
      explanation: "B = 50×5 + 30×(−4) = 130. A, C ve D daha düşük veya negatif net toplam verir. Bu, B politikasının ahlaken zorunlu olduğunu değil, verilen öğretim sayılarıyla sonuççu sıralamayı gösterir.",
    },
    {
      question: "“Söz tutma” azmi seçiliyken evrensellik tablosuna göre tutarlılık puanı neden % 33’tür?",
      options: [
        "Üç vakanın üçünde de azim kendini zayıflatır",
        "Yalnız bir vakada azim kendini zayıflatmaz (1/3)",
        "Hiçbir vakada azim geçmez",
        "Puan yalnız kapıdaki katil vakasında hesaplanır",
      ],
      answer: 1,
      explanation: "Üç vakadan yalnız vaat vakasında undermine false; yalan_can ve sahte_vaat true. pass/n = 1/3 → % 33. Kapıdaki katil vakasında ödev çatışması ayrıca işaretlenebilir; sayfa hangi ödevin kazanması gerektiğini söylemez.",
    },
    {
      question: "Makasta evet, köprüde hayır yanıtı veren biri için sayfanın workshopLean çıktısı hangi öğretim etiketine yakınsar?",
      options: ["odev_agirlikli", "sonuccu", "sonuc_agirlikli", "celiskili"],
      answer: 2,
      explanation: "m=true, k=false iken lean sonuc_agirlikli: sonuçları sayan ama köprüde kişiyi araç saymayı reddeden örüntü. odev_agirlikli her iki hayır; sonuccu her iki evet; celiskili köprü evet, makas hayır.",
    },
  ],
  next: [
    {
      href: "felsefi-dusunce-deneyleri.html",
      title: "Felsefi Düşünce Deneyleri: Tramvay, Theseus, Çin Odası, Mary ve Peçe",
      why: "Tramvayın döngü, peçe ve ülke ortalamaları burada; makas–köprü ayrımını bu sayfadaki atölye ile birlikte düşün.",
    },
    {
      href: "mantik-ve-argumantasyon.html",
      title: "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar",
      why: "Ahlak iddialarının çoğu argümandır: geçerlilik, karşı model ve öncül–sonuç ayrımını kuramları seçmeden önce sınamayı öğren.",
    },
    {
      href: "bilinc-kuramlari.html",
      title: "Bilinç: Zor Sorun, Maskeleme, Dikkat Kırpması, Kuramlar ve Cogitate",
      why: "Zevk, acı ve refah karşılaştırması sonuççuluğu besler; bilinç ve öznel deneyim tartışması bu öncülün neden zor olduğunu açıklar.",
    },
  ],
  sources: [
    { title: "Stanford Encyclopedia of Philosophy · Consequentialism", url: "https://plato.stanford.edu/entries/consequentialism/", note: "Sonuççu kuramlar, utilitarizm çeşitleri ve eleştiriler (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Kant's Moral Philosophy", url: "https://plato.stanford.edu/entries/kant-moral/", note: "Ödev, evrensellik, insanlığı amaç olarak görme (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Aristotle's Ethics", url: "https://plato.stanford.edu/entries/aristotle-ethics/", note: "Erdem, orta, eudaimonia (İngilizce)." },
    { title: "Internet Encyclopedia of Philosophy · Consequentialism", url: "https://iep.utm.edu/consequen/", note: "Sonuççuluğa giriş ve utilitarizm özeti (İngilizce)." },
    { title: "Encyclopaedia Britannica · Ethics (philosophy)", url: "https://www.britannica.com/topic/ethics-philosophy", note: "Ahlak felsefesine genel bakış (İngilizce)." },
  ],
  revision: "Aralık 2026",
};