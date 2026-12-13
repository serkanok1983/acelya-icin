window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["felsefenin-dogasi"] = {
  slug: "felsefenin-dogasi",
  predict: "Son karede yalnız taşları görürsen suyun nereden geldiğini anlayabilecek misin?",
  transfer: {
    prompt: "“Bütün kareler üçgendir. Bu karo karedir. Öyleyse bu karo üçgendir.” İlk cümle yanlışsa çıkarımın biçimi de bozuk mudur?",
    answer: "Öncülleri bir an için doğru kabul ettiğinde sonuç zorunlu olarak çıkar. Dolayısıyla çıkarım geçerlidir. İlk öncül yanlış olduğu için argüman sağlamlık koşulunu karşılamaz."
  },
  title: "Felsefenin Doğası: Soru, Argüman ve Bilme Türleri",
  field: "Felsefe ve Mantık",
  level: "Lise–Lisans",
  minutes: 32,
  tagline:
    "Felsefe yalnızca büyük sorular sormaz: hangi sorunun ölçüm, hangisinin kavram işi olduğunu ayırır, öncül ile sonucu kurar ve Kant'ın öğretim ızgarasında bilgi türlerini yerleştirir.",
  hook:
    "Fakülte toplantısında üç araştırma sorusu öneriliyor: alaşımın çekme dayanımı, şehirdeki ortalama pM2,5, bir eylemin niyetle doğruluğu. Birincisi laboratuvara, ikincisi istatistik bürosuna gider; üçüncüsü ölçüden önce ölçütü tartışır. Felsefenin yöntemi çoğu kez bu üçüncü türde başlar.",
  bigIdea: "Bir iddiayı felsefi açıdan incelerken önce kavramlarını açıklığa kavuşturur, sonra dayandığı öncülleri ararsın. Sonuç bu öncüllerden çıkıyor mu? Öncüllerin kendisi doğru mu? Bu iki soru, <strong>geçerlilik</strong> ile <strong>sağlamlık</strong> arasındaki farkı gösterir.",
  story: [
    "Batı felsefesinde “felsefe” sözcüğü çoğu kaynakta Yunanca <em>philosophia</em>’ya, “bilgeliğe sevgi”ye dayanır; Encyclopaedia Britannica felsefeyi sistemli düşünme ve temel sorulara yönelik sorgulama olarak tanımlar. Sokrates'in kayıtlı bir öğreti kitabı yoktur; Plato'nun diyaloglarında yöntem görünür: tanımsal sorular (“adalet nedir?”), karşı örnekler ve öncül–sonuç zincirleri. Bu sayfa o geleneğin tek bir konuya (etik, zihin, bilgi) dalmadan önceki iskeletini kurar.",
    "Argümanın biçimsel incelemesi Aristoteles'in kıyas kuramına kadar uzanır; Orta Çağ ve erken modern dönemde geçerlilik ile doğruluk ayrımı netleşir. Kant, <em>Eleştirel Felsefe</em>'nin girişinde bilgiyi “deneyimden önce” ve “deneyimden sonra”, önermeleri de “analitik” ve “sentetik” diye öğretim ızgarasına yerleştirir. Stanford Encyclopedia of Philosophy'nin Kant maddesi bu dörtlüyü bugün hâlâ felsefe derslerinin standart çerçevesi sayar; aynı madde sentetik a priori örneği olarak geometriyi tartışmaya açar.",
    "W. V. O. Quine 1951'de “Two Dogmas of Empiricism” ile analitik–sentetik ayrımını ve ona bağlı “doğruluk yalnızca anlama mı dayanır?” fikrini sorguladı. Tartışma kapanmadı: Kripke sonrası “a posteriori zorunlu” örnekler (su = H<sub>2</sub>O gibi) ızgaranın hücrelerini yeniden çizer. Sayfadaki bilme laboratuvarı Kant'ın öğretim anahtarını kullanır; son sözü söylemez.",
  ],
  core: [
    {
      heading: "Dört soru türü, dört kanıt ölçütü",
      body:
        "<strong>Ampirik</strong> soruların yanıtı gözlem, ölçüm veya deneyle belirlenir (“deniz seviyesinde saf suyun kaynama sıcaklığı kaç derecedir?”). <strong>Kavramsal</strong> sorular bir niceliğe indirgenmeden anlam, ilke veya ölçüt ister (“bilgi ile yalnızca doğru inanç arasındaki fark nedir?”). <strong>Sözel / tanımsal</strong> sorularda yanıt çoğu kez sözcük anlamından veya mantıksal çıkarımdan gelir (“bekar kelimesinin eşanlamlısı”, “tüm bekarlar evli değildir çelişki içerir mi?”). <strong>Yanlış kurulmuş</strong> soruda ölçüt, bağlam veya tutarlılık eksiktir (“bu cümle doğru mu?” kendi kendine göndermeden). Türü ayırmak, hangi kanıtın uygun olduğunu gösterir; sınırda kalan örnekler (dilbilimsel olgular gibi) literatürde farklı etiketlenebilir.",
      formula: "soru → {ampirik | kavramsal | sözel | yanlış kurulmuş}",
      formulaNote: "Sayfadaki on soruluk deste öğretim anahtarıdır; amaç tartışmayı kapatmak değil, türleri ayırt etmeyi alıştırmaktır.",
    },
    {
      heading: "Geçerlilik ve sağlamlık",
      body:
        "<strong>Geçerlilik</strong> yalnız çıkarım biçimine bakar: öncüller doğruyken sonuç yanlış olamaz mı? <strong>Sağlamlık</strong> geçerlilik artı gerçekten doğru öncüller ister. Geçerli ama yanlış öncüllü argümanlar mümkündür; geçerli ama sonucu şansa bağlı “sahte kanıt” da mümkündür. Sayfada öncüller metinde doğru <em>varsayılır</em>; gerçek dünyada öncül doğrulaması ayrı iştir. Barbara ökümmesi geçerli ve bu varsayımla sağlamdır; yağmur örneği <strong>sonucu doğrulama</strong> hatasıyla geçersizdir — öncüller doğru tutulurken sonuç yanlış olabilir (sokak yıkama ile ıslak sokak).",
      formula: "sağlam ⇔ geçerli ∧ öncüller doğru",
      formulaNote: "Doğal dildeki “eğer… ise…” ile mantıktaki materyal koşul bire bir değildir; biçimsel analiz Mantık ve Argümantasyon sayfasındadır.",
    },
    {
      heading: "Kant'ın 2×2 öğretim ızgarası",
      body:
        "Dikey eksen bilginin <strong>kaynağı</strong>: <strong>a priori</strong> deneyimden bağımsız (2 + 2 = 4, bekarlık tanımı), <strong>a posteriori</strong> gözlem veya ölçüm gerektirir (kar yağdığı raporu, elmanın rengi). Yatay eksen <strong>içerik</strong>: <strong>analitik</strong> önermede çelişki tanımı reddetmeyi gerektirir; <strong>sentetik</strong> önermede dünya farklı olabilirdi. Kant'a göre bazı sentetik önermeler (örneğin klasik öğretimde geometri) a priori de olabilir; bu hücre tarihte en çok tartışılanlardan biridir. Quine analitik–sentetik ayrımının savunulabilirliğini reddetti; Kripke sonrası “a posteriori zorunlu” örnekler anahtarı zayıflatır.",
      formula: "kaynak × içerik → dört hücre (aa, as, pa, ps)",
      formulaNote: "Hücre kodları sayfada apriori-analitik, apriori-sentetik, aposteriori-analitik, aposteriori-sentetik olarak yazılır.",
    },
    {
      heading: "Felsefe, bilim, etik ve düşünce deneyi",
      body:
        "Bilim çoğu kez ölçülebilir ampirik sorulara odaklanır; felsefe aynı alanın önündeki kavramsal ölçütleri açığa çıkarır — rakip değil, farklı soru türleri. Etik derinleşmesi niyet, sonuç ve evrensellik gibi kavramları kuramsal düzeyde işler; düşünce deneyleri belirli senaryolarla sezgiyi sınar. Bu sayfa onların yerine geçmez: yönteme giriş yapar; tramvay, Theseus, Mary için Felsefi Düşünce Deneyleri sayfasına, Gettier ve şüphe için Epistemoloji sayfasına bakılır.",
    },
  ],
  lab: {
    intro:
      "Dört bölüm tek oturumda ilerler; yanıtlar yalnız bellekte tutulur, yenileyince sıfırlanır. <a href='#felsefi-soru-atolyesi'>Felsefi soru atölyesinde</a> üç araştırma sorusundan hangisinin doğrudan kavramsal olduğunu seçip gerekçeni kaydedersin. <strong>Soru türleri</strong> tahtasında on kartı dört kutuya yerleştirirsin; skor <strong>doğru / yanıtlanan</strong> biçiminde güncellenir (başlangıç <strong>0 / 0</strong>). <strong>Argüman anatomisi</strong> Barbara ve yağmur örneğinde öncül ile sonucu işaretletir, geçerlilik ve sağlamlık hükümlerini verir; karşı model kutusu isteğe bağlıdır. <strong>Bilme ızgarası</strong> sekiz önermeyi 2×2 hücrelere yerleştirir; Quine uyarısı ızgaranın tartışmayı sonuçlandırmadığını hatırlatır.",
    experiments: [
      {
        title: "On soruluk desteyi türüne göre ayır",
        predict: "İlk soru kaynama sıcaklığı soruyorsa hangi kutuya gider? “Bilgi ile yalnızca doğru inanç” sorusu ampirik mi? Desteyi doğru sınıflandırırsan skor nasıl birikir?",
        do: "#soru-turleri bölümünde varsayılanı oku: <strong>1 / 10</strong>, skor <strong>0 / 0</strong>, durum “Bir kutu seç.” İlk soruda <strong>Ampirik (ölçüm veya gözlem)</strong>'e bas. İkinci soruda <strong>Kavramsal / felsefi</strong>. Üçüncüde <strong>Yalnızca sözel / tanımsal</strong>. Dördüncüde bilinçli yanlış seç (örneğin ampirik), sonra beşinci soruda doğru kutu.",
        observe: "Doğru seçimde durum “Doğru sınıf: Ampirik.” (veya beklenen etiket) yazar; hemen altındaki gerekçe kutusu açılır — kaynama için “Yanıt ölçüm ve koşullara bağlıdır…”. Skor sırayla <strong>1 / 1</strong>, <strong>2 / 2</strong>… olur; yanlışta kırmızı çizgi ve “Bu örnekte beklenen: …” görünür, skor doğru sayısı artmaz (örneğin <strong>0 / 1</strong>). On soru bitince “Deste bitti.” eklenir.",
        explain: "Puan yalnız verilen yanıtları sayar; atlanan soru skora girmez. Ampirik ile kavramsal karışımı, felsefenin “kanıt türü” sorunudur: yanlış tür, doğru ölçüm bile olsa yanlış yönteme götürür.",
      },
      {
        title: "Barbara sağlam; yağmurda karşı model",
        predict: "Üç cümlede kaç öncül, kaç sonuç olmalı? Barbara geçerli mi? Yağmur örneğinde öncüller doğruyken sonuç yanlış yapılabilir mi?",
        do: "#arguman'da varsayılan <strong>Barbara ökümmesi (Sokrates)</strong>. Her kartı <strong>Öncül</strong> veya <strong>Sonuç</strong> diye işaretle. Yapı <strong>3 / 3</strong> olunca <strong>Geçerli</strong>, sonra <strong>Sağlam</strong> de. <strong>Karşı modeli göster</strong> kutusunu işaretle. Menüden <strong>Sonucu doğrulama (yağmur örneği)</strong>'ni seç, yapıyı kur, <strong>Geçersiz</strong> de.",
        observe: "Barbara'da öğretim özeti <strong>Geçerli</strong>; yapı tamamlanınca “Yapı doğru.” ve üçü uyumlu olunca “Yapı, geçerlilik ve sağlamlık öğretimle uyumlu.” Karşı model metni: “Bu ökümmenin geçerliliği biçimseldir…”. Yağmurda geçerliliği <strong>Geçerli</strong> seçersen “Geçerlilik: öğretim geçersiz diyor.” çıkar; kutu: “Öncüller doğru tutulabilir: sokaklar sondaj suyu veya sokak yıkama ile ıslanmış…”",
        explain: "Geçerlilik karşı modelle test edilir: yağmur örneğinde öncüller doğru, sonuç yanlış senaryo vardır; Barbara'da biçimsel geçerlilik karşı model aramaz. Sağlamlık için hem biçim hem (varsayılan) öncül doğruluğu gerekir.",
      },
      {
        title: "Sekiz önermeyi Kant ızgarasına yerleştir",
        predict: "“2 + 2 = 4” hangi hücreye? “Her üçgenin iç açıları toplamı iki dik açıya eşittir” sentetik a priori mi? Yanlış hücrede durum satırı ne yazar?",
        do: "#bilme bölümünde varsayılan <strong>1 / 8</strong>, skor <strong>0 / 0</strong>. Birinci önermede <strong>A priori · analitik</strong>'e bas. Beşinci önermede (üçgen iç açıları) <strong>A priori · sentetik</strong> seç. Altıncıda bilinçli yanlış hücre seç; <strong>Anahtarı göster (bu önerme)</strong> ile doğru hücreyi oku.",
        observe: "Doğru yerleşimde “Doğru hücre.” ve not kutusunda örneğin “Deneyimden bağımsız; çelişki tanım…”. Yanlışta “Öğretim anahtarı: A priori · analitik.” (beklenen hücreye göre) ve ilgili not. Skor <strong>1 / 1</strong>, <strong>2 / 2</strong>… biçiminde artar. Üçgen örneğinde not: “Kant'a göre sentetik a priori örneği; geometri tartışması sürer.” Anahtar gösterme: “Anahtar: apriori-sentetik. …”",
        explain: "Izgara öğretim düzeyindedir: analitik/sentetik ayrımı Quine ve sonrası literatürde hâlâ tartışılır; sayfa bunu lesson-limit paragrafında açıkça yazar.",
      },
      {
        title: "Atölyede hangi soru felsefi?",
        predict: "A, B ve C'den hangisi doğrudan ölçüm veya veri toplama sorusuna gider? Öğretim anahtarı hangi harf?",
        do: "<a href='#felsefi-soru-atolyesi'>Felsefi soru atölyesinde</a> listeden <strong>B · Bir eylem ne zaman yalnızca sonucu iyi diye doğru sayılır; niyetin rolü nedir?</strong>'yi seç. Gerekçe alanına niyet–sonuç ayrımını yaz ve <strong>Seçimimi kaydet ve karşılaştır</strong>'e bas. İstersen <strong>A</strong> veya <strong>C</strong> ile tekrarla.",
        observe: "B doğruyken karşılaştırma satırı: “B sorusu niyet, sonuç ve doğruluk ölçütünü kavramsal düzlemde açıyor; A ve C nicel ölçüm veya veri kaydı ister.” Yanlış seçimde: “Öğretim anahtarı B: kavramsal felsefe sorusu. A ve C doğrudan ölçüm veya istatistikle yanıtlanır.” Açıklama kartları A için deney, C için saha ölçümünü, B için ahlak kuramlarını hatırlatır.",
        explain: "Atölye soru türleri tahtasının “kavramsal” satırını fakülte diliyle pekiştirir; etik derinleşmesi Etik ve Ahlak Felsefesi sayfasında kalır, burada yalnız tür ayrımı yapılır.",
      },
    ],
  },
  wow: [
    {
      title: "İlk elden felsefe: diyalog, metin yok",
      body:
        "Sokrates'in kendi yazdığı bir felsefe metni yoktur; yöntemi büyük ölçüde Plato ve Ksenophon'un diyaloglarından bilinir. Internet Encyclopedia of Philosophy'nin giriş yazıları felsefeyi geniş bir soru yelpazesinde sistematik sorgulama olarak tanımlar; “Sokrates metodu” ifadesi de çoğu kaynakta bu diyaloglardaki tanımlayıcı sorgulamaya dayanır.",
    },
    {
      title: "Quine'in 1951 müdahalesi",
      body:
        "W. V. O. Quine, <em>The Philosophical Review</em>'da yayımlanan “Two Dogmas of Empiricism” ile analitik ve sentetik önermeler arasındaki keskin çizgiyi ve ona bağlı doğruluk-yalnızca-anlam fikrini hedef aldı. Stanford Encyclopedia of Philosophy bu yazıyı 20. yüzyıl analitik felsefesinin dönüm noktalarından biri sayar; analitik–sentetik ayrımının savunulabilirliği ise hâlâ açık bir tartışmadır.",
    },
    {
      title: "Barbara adı, biçim adı",
      body:
        "“Barbara” geleneksel mantıkta AAA-1 figürlü kıyasın ezber adıdır; “Tüm insanlar ölümlüdür, Sokrates bir insandır, öyleyse Sokrates ölümlüdür” örneği yüzyıllardır geçerlilik öğretiminde kullanılır. Sayfadaki metin doğal dilde aynı iskeleti kurar; biçimsel kanıt Mantık ve Argümantasyon sayfasındadır.",
    },
  ],
  worked: {
    title: "Yağmur argümanında karşı modeli elle kur",
    prompt:
      "Öncüller: (P1) Yağmur yağarsa sokaklar ıslanır. (P2) Sokaklar ıslaktır. Sonuç: (C) Yağmur yağmıştır. Öncüllerin doğru, sonucun yanlış olabileceği bir durum tarif et; çıkarımın geçerli olup olmadığını ve sağlamlığı varsayılan öncüllerle birlikte değerlendir.",
    steps: [
      "Yapı: P1 ve P2 öncül, C sonuç. Sayfada üç kartı öyle işaretleyince yapı özeti 3 / 3 olur.",
      "Karşı model: Sokaklar yağmursuz bir günde sokak yıkama veya yer altı sızıntısıyla ıslanmış olsun. P1 doğru (yağmur olsaydı ıslanırdı), P2 doğru (ıslaklar), C yanlış (yağmur yağmamıştır).",
      "Geçerlilik: Böyle bir durum mümkünse öncüller doğruyken sonuç yanlış olabilir; biçim geçersizdir (sonucu doğrulama). Sayfada Geçersiz seçilince öğretimle uyumlu mesaj gelir.",
      "Sağlamlık: Geçersiz çıkarım sağlam olamaz; ayrıca sonuç öncülü metinde “doğruluk tartışmalı değil, biçim öğretilir” diye işaretlenmiştir — gerçek sağlamlık tartışması için geçerli biçim gerekir.",
      "Sayfada doğrula: yağmur örneğini seç, yapıyı kur, Geçersiz de, karşı model kutusunu aç; metin sayfadaki counter ile aynı senaryoyu verir.",
    ],
    result:
      "Sokakları sabah belediye arazözü ıslatmış olabilir. Bu durumda yağmur yağdığında sokakların ıslanacağı ve sokakların şu an ıslak olduğu birlikte doğru kalır, “yağmur yağdı” sonucu ise yanlıştır. Tek bir böyle örnek geçerliliği çürütür. Geçersiz bir çıkarım sağlam olamaz.",
  },
  misconceptions: [
    {
      myth: "Felsefe yalnızca görüş beyan etmektir; ölçülemez olduğu için kanıtlanamaz.",
      truth:
        "Felsefe çoğu kez ampirik ölçüme değil kavramsal kanıt türlerine dayanır: tanım, karşı örnek, tutarlılık, öncül reddi. Soru türleri tahtası bunu somutlaştırır: aynı toplantıda çekme dayanımı sorusu laboratuvara, niyet sorusu kavramsal tartışmaya gider.",
    },
    {
      myth: "Geçerli bir argümanın sonucu doğrudur.",
      truth:
        "Geçerlilik yalnız biçimi bağlar. Geçerli ama yanlış öncüllü argümanların sonucu yanlış olabilir; geçersiz ama tesadüfen doğru sonuçlu argümanlar da vardır. Sağlamlık geçerlilik artı gerçek öncüller ister — sayfa Barbara ile sağlam, yağmur ile geçersiz örneği yan yana koyar.",
    },
    {
      myth: "Analitik ve sentetik ayrımı Kant'tan sonra kesinleşmiştir.",
      truth:
        "Quine ayrımı sorguladı; Kripke sonrası zorunluluk–apriori ilişkisi yeniden yazıldı. Sayfadaki ızgara öğretim anahtarıdır ve lesson-limit Quine ile Kripke uyarısını açıkça yazar — tartışma kapatılmaz.",
    },
  ],
  glossary: [
    { term: "Ampirik soru", definition: "Yanıtı gözlem, ölçüm veya deneyle belirlenen soru; tek doğru değer protokole bağlıdır." },
    { term: "Kavramsal (felsefi) soru", definition: "Ölçülebilir niceliğe indirgenmeden anlam, ilke veya ölçüt soran soru." },
    { term: "Geçerlilik", definition: "Öncüller doğruyken sonucun yanlış olamayacağı çıkarım biçimi; doğruluktan bağımsızdır." },
    { term: "Sağlamlık", definition: "Hem geçerli hem de öncülleri gerçekten doğru olan argüman; sonuç da doğru olur." },
    { term: "Sonucu doğrulama", definition: "Sonucun doğru olduğunu varsayıp öncüle geri gitmeye çalışan geçersiz kalıp; yağmur örneği bunun öğretim örneğidir." },
    { term: "A priori", definition: "Deneyimden bağımsız bilinebilir olması gereken önerme veya yargı; çelişki tanımı reddetmeyi gerektirebilir." },
    { term: "Analitik önerme", definition: "Çelişki, tanım veya anlam kurallarının reddini gerektiren önerme; öğretim düzeyinde sentetikten ayrılır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Felsefe bölümlerinde bu sayfa genelde <strong>Felsefeye Giriş</strong> veya <strong>Mantığa Giriş</strong> dersinin ilk haftalarına denk gelir: soru türleri, argüman çözümleme, Kant'ın bilgi sınıflandırması. <strong>Epistemoloji</strong> dersi a posteriori bilgi, gerekçe ve şüphecilikle ızgaranın epistemolojik yönünü derinleştirir; <strong>Metaetik</strong> ve <strong>Ahlak Felsefesi</strong> atölyedeki niyet–sonuç sorusunun kuramsal zeminini işler. <strong>Mantık</strong> dersinde Barbara biçimsel kıyas ve doğal çıkarıma taşınır.",
      "Analitik felsefe programlarında Quine–Carnap tartışması ve analitiklik meselesi <strong>Bilim Felsefesi</strong> ve <strong>Dil Felsefesi</strong> derslerine taşınır. Türkçe fakültelerde “felsefenin doğası” çoğu kez yöntem ve disiplin sınırlarını konuşur; bu sayfa o sınırı etik veya düşünce deneyi içeriklerinden ayırarak laboratuvar mantığıyla verir.",
    ],
    topics: ["Felsefeye giriş", "Argüman analizi", "Kant ve bilgi türleri", "Quine ve analitiklik", "Mantığa geçiş", "Soru türleri ve bilim"],
  },
  quiz: [
    {
      question: "“Ne kadar uzun cevap vermeliyim?” sorusu sayfada hangi kutuya gider?",
      options: [
        "Ampirik",
        "Kavramsal / felsefi",
        "Yalnızca sözel / tanımsal",
        "Yanlış kurulmuş",
      ],
      answer: 3,
      explanation:
        "Süre, bağlam ve amaç belirtilmeden soru yanıtlanamaz; ölçüt eksiktir. Geri bildirim: “Süre, bağlam ve amaç belirtilmeden soru yanıtlanamaz.”",
    },
    {
      question: "Barbara örneğinde varsayılan öncüller doğru kabul edildiğinde öğretim özeti ne der?",
      options: [
        "Geçersiz",
        "Geçerli ama sağlam değil",
        "Geçerli",
        "Yapı tamamlanmadan karar verilemez",
      ],
      answer: 2,
      explanation:
        "Barbara örneğinde öğretim özeti “Geçerli” yazar; üç kart doğru yapılandırılıp Geçerli ve Sağlam seçilirse durum satırı “Yapı, geçerlilik ve sağlamlık öğretimle uyumlu.” der. Karşı model kutusu geçerliliğin biçimsel olduğunu ve bu örnekte karşı model aranmadığını yazar.",
    },
    {
      question: "“Parlayan cisimler hafiftir” önermesi sayfanın öğretim anahtarında hangi hücrededir?",
      options: [
        "A priori · analitik",
        "A priori · sentetik",
        "A posteriori · sentetik",
        "A posteriori · analitik",
      ],
      answer: 2,
      explanation:
        "Tarihsel ampirik genelleme olarak içerik dünyaya bağlıdır; g8 hücresi aposteriori-sentetik. Not: “Tarihsel olarak ampirik genelleme; içerik dünyaya bağlı.”",
    },
  ],
  next: [
    { href: "epistemoloji.html", title: "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım", why: "Bilme ızgarasının epistemolojik yüzü: bilgi tanımı, gerekçe zinciri, şüphe ve tümevarım; a posteriori bilginin sınırları." },
    { href: "mantik-ve-argumantasyon.html", title: "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar", why: "Doğal dildeki Barbara ve sonucu doğrulamayı doğruluk tabloları, karşı modeller ve doğal çıkarımla derinleştir." },
    { href: "felsefi-dusunce-deneyleri.html", title: "Felsefi Düşünce Deneyleri: Tramvay, Theseus, Çin Odası, Mary ve Peçe", why: "Kavramsal soruların senaryolarla sıkıştırılmış biçimi: sezgi, kimlik ve zihin tartışmalarına giriş." },
    { href: "bilinc-kuramlari.html", title: "Bilinç: Zor Sorun, Maskeleme, Dikkat Kırpması, Kuramlar ve Cogitate", why: "Zihin ve bilinç kavramları; bilme türlerinden sonra zihnin doğasına giden komşu yol." },
  ],
  sources: [
    { title: "Stanford Encyclopedia of Philosophy · Analysis", url: "https://plato.stanford.edu/entries/analysis/", note: "Felsefi çözümlemenin farklı geleneklerde nasıl kullanıldığını örnekleriyle anlatır (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Epistemology", url: "https://plato.stanford.edu/entries/epistemology/", note: "Bilgi, gerekçe, a priori / a posteriori ve bilgi kaynakları tartışması (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Immanuel Kant", url: "https://plato.stanford.edu/entries/kant/", note: "Analitik–sentetik ve a priori–a posteriori öğretim ayrımı; sentetik a priori tartışması (İngilizce)." },
    { title: "Internet Encyclopedia of Philosophy · Metaphilosophy", url: "https://iep.utm.edu/con-meta/", note: "Felsefenin amacı ve yöntemi üzerine analitik, pragmatist ve kıta felsefesi geleneklerinin yanıtlarını karşılaştırır (İngilizce)." },
    { title: "Encyclopaedia Britannica · Philosophy", url: "https://www.britannica.com/topic/philosophy", note: "Felsefenin tanımı, tarihsel gelişim ve disiplin sınırları (İngilizce)." },
  ],
  revision: "Aralık 2026",
};