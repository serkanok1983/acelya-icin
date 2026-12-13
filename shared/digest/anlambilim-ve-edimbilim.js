window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["anlambilim-ve-edimbilim"] = {
  slug: "anlambilim-ve-edimbilim",
  title: "Anlambilim ve Edimbilim: Söylenen, Kastedilen, Varsayılan",
  field: "Dil ve Edebiyat",
  level: "Lise–Lisans",
  minutes: 35,
  tagline:
    "“Bazı öğrenciler geçti” hepsinin geçmediğini söyler mi, yoksa yalnız ima mı eder? Anlamın katmanlarını sezgiyle değil, iptal ve olumsuzlama sınamalarıyla, küçük dünyalarda durum sayarak ayırmayı öğren.",
  hook:
    "Arkadaşın “Bazı öğrenciler sınavı geçti” dediğinde hepsinin geçmediğini anlarsın. Ama hemen ardından “hatta hepsi geçti” diye eklese, yalan söylemiş olmaz; yalnız seni şaşırtmış olur. Oysa “ama hiçbiri geçmedi” dese, kendi sözünü çiğner. Aynı cümleden çıkan iki bilgiden biri silinebiliyor, öteki silinemiyor. Neden?",
  predict: "Çizelgedeki mühürlere bakınca tek bir hemşirenin bütün hastaları ziyaret ettiğini söyleyebilecek misin?",
  transfer: {
    prompt: "“Kutulardan birkaçını açtım” diyen biri, “Hatta hepsini açtım” diye ekliyor. İlk cümlede sezdiğin hangi anlamı geri alıyor?",
    answer: "İlk cümle, bazı kutuların kapalı kaldığını düşündürebilir. Devamı bu sezdirimi geri alır. Hepsini açmış biri birkaçını da açmış olduğundan iki cümle mantıksal olarak birbiriyle bağdaşır."
  },
  bigIdea:
    "Bir söz birden çok katmanda bilgi taşır: doğruluk koşullarından gelen <strong>gerektirme</strong> iptal edilemez, bağlamdan çıkarılan <strong>sezdirim</strong> iptal edilebilir, <strong>önvarsayım</strong> ise olumsuzlamadan sağ çıkar; bu katmanları birbirinden ayıran, konuşucu yargılarına uygulanan sınamalardır.",
  story: [
    "1892'de Alman matematikçi ve mantıkçı Gottlob Frege, bugün “Anlam ve Gönderge” diye çevrilen <em>Über Sinn und Bedeutung</em> yazısını yayımladı. Bilmecesi basitti: “a = a” incelemeden bilinir, “a = b” ise araştırma gerektirebilir; ikisi de doğruysa fark nereden gelir? “Sabah yıldızı” ile “akşam yıldızı” aynı gezegeni, Venüs'ü gösterir, ama onu farklı yollardan sunar. Frege bir ifadenin <strong>göndergesini</strong> (gösterdiği şey) onun <strong>anlamından</strong> (göndergenin sunuluş biçimi) ayırdı; bir cümlenin göndergesini doğruluk değeri, anlamını ise bir “düşünce” saydı. İnanç bildiren cümlelerde aynı göndergeli iki ad birbirinin yerine konunca doğruluk değerinin değişebilmesini de buna bağladı: orada ifadeler olağan anlamlarını gösterir.",
    "1905'te Bertrand Russell, <em>Mind</em> dergisinde çıkan “On Denoting” yazısında bir başka bilmeceyi ele aldı: “Fransa'nın şimdiki kralı” hiçbir şeyi göstermiyorsa, “Fransa'nın şimdiki kralı keldir” cümlesi ne söyler? Russell'a göre cümle gizli bir varlık iddiası içerir ve kral olmadığı için yanlıştır; “kel değildir” biçimi ise olumsuzluğun neyi kapsadığına göre doğru da yanlış da okunabilir. Kırk beş yıl sonra, 1950'de, P. F. Strawson aynı dergide “On Referring” ile karşı çıktı: göndergesi olmayan bir sözün doğruluk değeri yoktur. Bu görüşün kökü Frege'ye uzanır ve bugün önvarsayım dediğimiz kavramın başlangıcı sayılır. İki yaklaşım hâlâ yarışır; hangisinin doğal dili daha iyi betimlediği tartışmalıdır.",
    "Yüzyılın ortasında soru, cümlenin ne dediğinden konuşucunun ne yaptığına kaydı. Oxford'lu J. L. Austin (1911–1960) derslerini 1955'te Harvard'daki William James derslerinde sundu; <em>How to Do Things with Words</em> ölümünden iki yıl sonra, 1962'de yayımlandı. Austin'e göre “Seni eşim olarak kabul ediyorum” gibi bir söz, uygun koşullarda bir olayı betimlemez, onu gerçekleştirir. Aynı kürsüye 1967'de H. P. Grice (1913–1988) çıktı; “Logic and Conversation” konuşması 1975'te basıldı. Grice, söylenen ile kastedilen arasındaki boşluğun rastgele olmadığını, işbirliğine dayalı bir konuşmanın ilkelerinden hesaplanabileceğini öne sürdü.",
    "Grice'tan sonra alan yarışan okullara ayrıldı. Yeni Grice'çılar ilkeleri azalttı: Laurence Horn 1984'te sezdirimleri Q ve R adlı iki ilkeye dayandırdı; Stephen Levinson gibileri kimi sezdirimleri büyük ölçüde bağlamdan bağımsız, varsayılan çıkarımlar saydı. Ölçek sezdirimlerinin dayandığı sıralı dizilere bugün <strong>Horn ölçekleri</strong> denir. Dan Sperber ile Deirdre Wilson'ın <em>Relevance</em> kitabı (1986; gözden geçirilmiş baskı 1995) ise Grice'ın ilkelerinin yerine ilgi kavramına dayanan tek bir açıklama koydu. Bu sırada sözcük anlamına bambaşka bir yerden bakan bir çizgi de vardı: 1970'lerde Eleanor Rosch'un deneyleri, kategorilerin kesin sınırlarla değil, en iyi örnekleri çevresinde örgütlenebileceğini gösterdi. Biçimsel ve bilişsel anlambilim bugün de farklı soruları öne çıkarır ve hangisinin “asıl” kuram olduğu açık bir sorudur.",
  ],
  core: [
    {
      heading: "Sözcükler arası ilişkiler ve onları ayıran sınamalar",
      body:
        "Bir sözcüğün anlamı kısmen öteki sözcüklerle ilişkisinde görünür. Lale bir tür çiçektir (<strong>altanlamlılık</strong>), tekerlek bisikletin bir parçasıdır (<strong>parça–bütün</strong>). Karşıtlık tek tür değildir: sıcak ile soğuk arasında ılık vardır (<strong>derecelendirilebilir</strong>), tek ile çift arasında hiçbir şey yoktur (<strong>tamamlayıcı</strong>), öğretmen ile öğrenci aynı ilişkiyi iki uçtan anlatır (<strong>karşılıklı</strong>). Bu ayrımlar sezgiyle değil sınamayla yapılır: “A bir tür B'dir” doğru mu, “ne A ne B” denebilir mi, “A değil” demek “B” demek mi? Aynı biçimli iki sözcükte ise ölçüt anlamların bağlı olup olmadığıdır: şişenin ağzı yüzdeki ağızla ilişkili görünür (<strong>çokanlamlılık</strong>), içilen çay ile akan çay ayrı kökenlerden gelir (<strong>eşseslilik</strong>). İlişkililik bir konuşucu yargısıdır ve kimi çiftlerde tartışmalıdır.",
      formula: "altanlamlılık: lale(x) → çiçek(x) · tamamlayıcı: ¬ölü(x) ↔ diri(x)",
      formulaNote: "Altanlamlılık tek yönlü bir koşul, tamamlayıcı karşıtlık iki yönlü bir eşdeğerliktir; derecelendirilebilir çiftte yalnız ¬(sıcak ∧ soğuk) geçerlidir.",
    },
    {
      heading: "Bileşenler mi, örnekçeler mi? Kategorinin iç yapısı",
      body:
        "Klasik görüş bir kavramı gerekli ve yeterli koşullarla tanımlar. <strong>Bileşen çözümlemesi</strong> bunu sözcüklere uyguladı: “oğlan” = [+İNSAN, +ERKEK, −YETİŞKİN]. Yöntem düzenli alanlarda işe yarar, ama sınırına çabuk varır: “insan” ile “kardeş” bu üç özellikle ayırt edilemez, çünkü kardeşliği ayıran şey ilişkisel bir özelliktir. Wittgenstein <em>Felsefi Soruşturmalar</em>'da (1953) “oyun” kavramının bütün üyelerinde ortak tek bir özellik bulunmadığını, üyelerin örtüşen benzerliklerle bağlandığını öne sürdü. Rosch'un 1970'lerdeki deneyleri bunu ölçülebilir kıldı: insanlar bazı üyeleri kategorinin daha iyi örneği sayar. <strong>Örnekçe kuramına</strong> göre üyelik dereceli, kategori en iyi örneği ya da özellik demeti etrafında örgütlüdür. Eleştirmenler, tipiklik yargılarının kavramların kendisinin dereceli olduğunu tek başına kanıtlamadığını söyler; iki görüş farklı verileri açıklamakta güçlüdür.",
      formula: "ρ = 1 − 6Σd<sub>i</sub>² / (n(n² − 1))",
      formulaNote: "Spearman sıra ilişkisi (bağsız sıralar için kapalı biçim): okurun tipiklik puanlarının sırası ile özellik ortaklığının sırası ne kadar örtüşüyor. Sayfa bağlı sıralarda ortalama sıra kullanır.",
    },
    {
      heading: "Doğruluk koşulları, gerektirme ve birleşimsellik",
      body:
        "Biçimsel anlambilimin ana fikri şudur: bir cümlenin anlamını bilmek, hangi durumlarda doğru olacağını bilmektir. Bu bakışla iki cümle arasındaki ilişki, durumlar taranarak bulunur. A, B'yi <strong>gerektirir</strong>: A'nın doğru, B'nin yanlış olduğu hiçbir durum yoksa. A ile B <strong>bağdaşmaz</strong>: birlikte doğru oldukları durum yoksa. Bağdaşmazlar da ikiye ayrılır: <strong>çelişik</strong> cümlelerden her durumda tam biri doğrudur (“Kedi öldü” / “Kedi hâlâ diri”), <strong>karşıt</strong> cümleler ikisi birden yanlış olabilir (kapı yeşilse “baştan sona kırmızı” da “baştan sona mavi” de yanlıştır). Bu hesabın arkasında <strong>birleşimsellik</strong> durur: bütünün anlamı, parçaların anlamlarının ve birleşme biçiminin işlevidir. İlke Frege'nin adıyla anılır, ama Frege onu bu biçimde açıkça dile getirmemiştir; deyimler, alay ve bağlamın katkısı ilkenin tartışılan sınırlarıdır.",
      formula: "A ⊨ B ⇔ A ∧ ¬B hiçbir durumda doğru değil",
      formulaNote: "Bağdaşmazlık: A ∧ B hiçbir durumda doğru değil. Çelişiklik bunun üstüne ¬A ∧ ¬B'nin de olanaksız olmasını ister.",
    },
    {
      heading: "Kapsam: anlamın işlem sırası",
      body:
        "“Bir hemşire her hastayı ziyaret etti” iki şey söyleyebilir. <strong>Yüzey okuma</strong>da tek bir hemşire bütün hastaları ziyaret etmiştir; <strong>ters okuma</strong>da her hastayı en az bir hemşire ziyaret etmiştir, belki her birini başka biri. Fark, iki niceleyiciden hangisinin ötekinin <strong>kapsamında</strong> olduğundadır. Yüzey okuma ters okumayı gerektirir, tersi değil: iki okumayı ayıran dünyalar, her hastaya bir başkasının gittiği dünyalardır. Olumsuzluk da niceleyiciyle aynı oyunu oynar: “Bütün öğrenciler sınava girmedi” hem “hiçbiri girmedi” (∀¬) hem “hepsi girmiş değil” (¬∀) diye okunabilir. Kapsamın nasıl açıklanacağı tartışmalıdır: yapısal yaklaşım onu sözdizimsel konuma, üretici dilbilim mantıksal biçimde niceleyicilerin yer değiştirmesine, tip değiştirme yaklaşımları yorum sırasına bağlar.",
      formula: "yüzey: ∃h ∀p ziyaret(h, p) · ters: ∀p ∃h ziyaret(h, p)",
      formulaNote: "∃∀ ⊨ ∀∃ geçerlidir, ∀∃ ⊨ ∃∀ geçerli değildir. Niceleyicilerin sırası değişince doğruluk koşulları değişir.",
    },
    {
      heading: "Sezdirim, önvarsayım ve yarışan açıklamalar",
      body:
        "Grice'ın <strong>işbirliği ilkesine</strong> göre konuşucu katkısını konuşmanın amacına uygun yapar; buna dört ilke bağlanır: Nicelik (gerektiği kadar bilgi), Nitelik (doğru ve kanıtlı), İlgi, Tarz (açık ve düzenli). “Bazı öğrenciler geçti” diyen biri, “hepsi” diyebilecekken demediği için “hepsi değil” <strong>sezdirir</strong>; bu bir ölçek sezdirimidir ve “hatta hepsi” ile iptal edilir. <strong>Önvarsayım</strong> ise başka bir davranış gösterir: “Deniz sigarayı bırakmadı” da Deniz'in eskiden içtiğini varsayar; olumsuzlama, soru, koşul ve “belki” altında sağ kalır. Karttunen (1973) önvarsayımı geçiren işleçlere delik, durdurana tıkaç, kısmen süzene süzgeç dedi. Sezdirimin nasıl hesaplandığı ise açık bir tartışmadır: yeni Grice'çılar kimi sezdirimleri bağlamdan bağımsız varsayılanlar sayar, ilgi kuramı her yorumu ilgi kavramından türetir ve açık içeriğin bile bağlamla zenginleştiğini söyler (açımlama). Eleştirmenler de ilginin ölçülemediğini ileri sürer.",
      formula: "⟨bazı, çoğu, hepsi⟩: “hepsi” ⊨ “bazı” · “bazı” +> ¬“çoğu”",
      formulaNote: "⊨ gerektirme (iptal edilemez), +> sezdirim (iptal edilebilir). Ölçekte güçlü terim zayıfı gerektirir; zayıf terimi seçmek, bir üsttekinin olumsuzunu sezdirir.",
    },
  ],
  lab: {
    intro:
      "<a href='#kapi-acik-atolyesi'>“Kapı açık” bir rica mı?</a> Bir ses kaydından önce söylenen bu sözü nasıl anladığını ve hangi ipucuna dayandığını yaz. Aynı sahnenin iki olası devamını açıp ilk yorumunu karşılaştır. " +
      "Sayfa bir yargı ve sınama tezgâhıdır; tuval yok. Her etkileşimde önce sen yargını verirsin, sonra sayfa onu ya bir hesapla (durumları tek tek sayarak, küçük bir dünyada cümleyi değerlendirerek) ya da açıklamalı bir sınıflamayla karşılaştırır. Beş sekme var: <strong>01 · Sözcük anlamı</strong> (anlam ilişkileri, bileşen çözümlemesi, kuşlarla örnekçe), <strong>02 · Anlam, gönderge, gerektirme</strong> (Frege ve on bir cümle çifti), <strong>03 · Niceleyiciler ve kapsam</strong> (hemşire ve hasta tablosu, altı kişilik sınıf), <strong>04 · Grice, sezdirim, önvarsayım</strong> (konuşmalar, iptal satırları, ölçekler, tetikleyiciler, Türkiye'nin kralı) ve <strong>05 · Söz edimleri ve gösterim</strong> (dokuz söz, uygunluk koşulları, masada unutulmuş not). Her sekmenin altında <strong>Bu sekmeyi sıfırla</strong> düğmesi vardır; R tuşu etkin sekmeyi sıfırlar. Sözcük çiftlerinin sınama yanıtları, kuş özellikleri ve söz sınıfları sayfanın öğretim atamalarıdır; tartışmalı olanlar yerinde belirtilir.",
    experiments: [
      {
        title: "Serçe devekuşundan daha mı kuş?",
        predict: "Altı kuşa tipiklik puanı verirsen, puanlarının sırası tablodaki özellik ortaklığıyla ne kadar örtüşür? Bütün kuşlara aynı puanı verirsen sayfa ne der?",
        do: "01 · Sözcük anlamı sekmesinde örnekçe bölümüne in. Önce kaydırıcılara dokunmadan okumaya bak; sonra serçe 7, güvercin 6, kartal 5, tavuk 3, penguen 2, devekuşu 1 yap. Ardından <strong>Özellik sırasına göre puanla</strong> düğmesine bas ve yarasa satırını oku.",
        observe: "Başlangıçta Spearman kutusu “— (puanlar eşit)” gösterir: sıra ilişkisi tanımsızdır. Senin sıranla ρ = 0,97 çıkar ve durum satırı puanların özellik ortaklığıyla güçlü biçimde aynı sırada olduğunu söyler. Düğme puanları 7, 6, 6, 5, 4, 4 yapar ve ρ = 1,00 olur. Yarasanın toplamı 3'tür, devekuşununkine eşit, ama yarasa kuş değildir.",
        explain: "Örnekçe kuramı, tipikliğin özellik ortaklığıyla birlikte değişmesini öngörür ve senin yargın bunu doğrular gibi görünür. Ama tabloyu sayfa kurdu; başka bir özellik listesi başka bir sıra verirdi. Yarasa ise öbür yüzü gösterir: benzerlik puanı üyeliği belirlemiyor. Klasik tanım (tüylü, yumurtlar, gagalı) yarasayı dışarıda bırakıp bütün kuşları içeri alır. Üyelik ile tipiklik ayrı şeyler olabilir; iki kuramın asıl tartışması da budur.",
      },
      {
        title: "Ayşe'nin gökyüzü: yerine koyma ne zaman bozulur?",
        predict: "“Akşam Yıldızı” ile “Sabah Yıldızı” aynı gezegeni gösteriyor. Biri ötekinin yerine konunca cümlenin doğruluk değeri değişebilir mi? Olağan bir cümlede ve Ayşe'nin inancını bildiren bir cümlede aynı mı olur?",
        do: "02 · Anlam, gönderge, gerektirme sekmesinde <strong>Olağan bağlam</strong> hazırına, sonra <strong>İnanç bağlamı</strong> hazırına bas. İnanç kalıbındayken <strong>Yerine konan ifade</strong> menüsünden Venüs'ü seç. Son olarak <strong>Bilgi verici özdeşlik</strong> hazırını dene.",
        observe: "Olağan bağlamda doğruluk “Doğru → Doğru”, yerine koyma “Evet”. İnanç bağlamında iki ifadenin göndergesi yine “ikisi de Venüs”, ama doğruluk “Doğru → Yanlış”, yerine koyma “Hayır”, bağlam türü “Dolaylı (inanç ya da bilgi)”. Akşam Yıldızı yerine Venüs konunca inanç bağlamında bile doğruluk korunur. Özdeşlik hazırında iki cümle de doğrudur, ama biri “a = a”, öteki bilgi verici.",
        explain: "Olağan bağlamda cümlenin değeri yalnız ifadenin göndergesine bağlıdır. İnanç bağlamında ise Ayşe'nin bildiği sunuluş biçimleri önemlidir: o, akşam görünen cismin Venüs olduğunu biliyor, sabah görüneninkini bilmiyor. Frege'nin yanıtı, böyle bağlamlarda ifadelerin olağan anlamlarını gösterdiğidir. Venüs ile yerine koyma tutar, çünkü Ayşe bu iki sunuluşu zaten birleştirmiştir: bozulma ifadeye değil, inanan kişinin bilgisine bağlıdır.",
      },
      {
        title: "İptal et, sonra olumsuzla",
        predict: "“Bazı öğrenciler sınavı geçti”den “hepsi geçmedi” ve “en az biri geçti” çıkıyor. Hangisini çelişkiye düşmeden iptal edebilirsin? “Deniz sigarayı bıraktı” olumsuzlanınca “Deniz eskiden içerdi” bilgisi kaybolur mu?",
        do: "04 · Grice, sezdirim, önvarsayım sekmesinin iptal sınamasında 1., 2. ve 6. satırlara yargını ver. Sonra önvarsayım bölümünde <strong>Durum değişikliği fiili</strong> seçiliyken <strong>Olumsuzla</strong>'ya bas ve tahminini ver; ardından <strong>Süzgeç</strong>'i ve <strong>Olgusal olmayan fiil (karşılaştırma)</strong> tetikleyicisini dene.",
        observe: "1. satırda (“…; hatta hepsi geçti”) çelişki yoktur: sezdirim. 2. satırda (“…, ama hiçbiri geçmedi”) çelişki vardır: gerektirme. 6. satır (“…, ama hiç sigara içmedi ki”) da çelişkilidir: önvarsayım. “Deniz sigarayı bırakmadı.” cümlesinde önvarsayım adayı Korunur, gerektirme adayı Korunmaz. Süzgeçte (“Deniz eskiden sigara içtiyse, artık bıraktı.”) önvarsayım da Korunmaz; “sanmak” hiçbir işlemde önvarsayım doğurmaz.",
        explain: "İptal sınaması sezdirimi ötekilerden ayırır, ama önvarsayımı gerektirmeden ayıramaz: ikisi de asıl cümlede iptale direnir. Bunu olumsuzlama ailesi sınaması yapar: sıradan gerektirme olumsuzluk, soru ya da koşul altında kaybolur, önvarsayım yansır. Süzgeç Karttunen'in gözlemidir: koşulun ilk bileşeni önvarsayımı zaten söylediği için bütün cümleye geçmez. Önvarsayımı hangi kuramın en iyi açıkladığı ise açık bir sorudur.",
      },
      {
        title: "Bir ricayı iki türlü bozmak",
        predict: "Bir rica dört koşula dayanıyor. İçtenlik koşulunu bozmak ile temel koşulu bozmak aynı sonucu mu verir? Edim yine de gerçekleşir mi?",
        do: "05 · Söz edimleri ve gösterim sekmesinde <strong>Senaryo</strong> menüsünden “Rica (Searle 1969: dört koşul)”u seç. Yalnız içtenlik kutusunun işaretini kaldır ve sonucu oku; <strong>Bütün koşulları sağla</strong>'ya basıp bu kez yalnız temel koşulu kaldır. Sonra Nikâh senaryosunda yetki kutusunu kaldır.",
        observe: "İçtenlik bozulunca “Edim gerçekleşti mi?” kutusu “Evet, ama kusurlu”, aksaklık türü “Kötüye kullanma” olur. Temel koşul bozulunca “Hayır” ve “Boşa çıkma” görünür; yetkisi olmayan birinin nikâh sözü de “Hayır” ve “Boşa çıkma” verir. İstersen ikinci hazırlık koşulunu da tek başına boz: yanıt yine “Evet, ama kusurlu”dur, aksaklık türü bu kez “Kusurlu edim (hazırlık koşulu)”.",
        explain: "Austin'e göre boşa çıkmada edim hiç gerçekleşmez: yetkisiz biri evlendiremez, örnek cümle olarak söylenen “Pencereyi açar mısın?” hiçbir şey rica etmez. Kötüye kullanmada edim gerçekleşir ama kusurludur: içtenliksiz rica yine ricadır. Searle hazırlık koşulu bozulan edimi de yapılmış ama kusurlu sayar; içerik ya da temel koşul bozulunca edim hiç yoktur. Birden çok koşul bozulunca sayfa en ağır aksaklığı gösterir.",
      },
    ],
  },
  wow: [
    {
      title: "Lamba 31., telefon 60.",
      body:
        "Eleanor Rosch 1975'te 200 Amerikalı üniversite öğrencisinden eşyaları “mobilya”nın ne kadar iyi bir örneği olduklarına göre 1'den 7'ye puanlamasını istedi. Sandalye ve kanepe en başa yerleşti, lamba 31., telefon 60. sırada kaldı. Hepsi sözlükte aynı kategoriye girebilir; ama zihinde bazıları ötekilerden daha “mobilya”dır.",
    },
    {
      title: "Frege'nin ilkesi mi?",
      body:
        "Bütünün anlamının parçaların anlamlarından ve birleşme biçiminden çıktığını söyleyen birleşimsellik ilkesine çoğu kez “Frege ilkesi” denir. Oysa Frege onu bu biçimde açıkça dile getirmedi; savunduğu, sözcüğün anlamının ancak cümle içinde sorulabileceğini söyleyen bağlam ilkesiydi. İlkeyi açıkça formüle eden ilk kişi genellikle Rudolf Carnap (1947) sayılır; George Boole'un onu çok daha önce örtük olarak varsaydığı da öne sürülür. Anlambilimin belki en temel varsayımının adı, sahibi tartışmalı bir atıftır.",
    },
    {
      title: "Aynı dergide kırk beş yıllık bir tartışma",
      body:
        "Russell'ın “On Denoting” yazısı Ekim 1905'te <em>Mind</em> dergisinde çıktı ve “Fransa'nın şimdiki kralı keldir” cümlesini yanlış saydı. Strawson'ın yanıtı “On Referring” 1950'de yine <em>Mind</em>'da yayımlandı: böyle bir sözün doğruluk değeri yoktur. Var olmayan bir kralın saçı, yarım yüzyıl boyunca dil felsefesinin en çok tartışılan konularından biri oldu.",
    },
  ],
  worked: {
    title: "4096 dünyada iki okuma",
    prompt:
      "Üç hemşire ve dört hasta var; her hemşire her hastayı ziyaret etmiş ya da etmemiş olabilir. “Bir hemşire her hastayı ziyaret etti” cümlesinin yüzey okuması (∃∀) ve ters okuması (∀∃) kaç dünyada doğrudur? Yalnız birinin doğru olduğu kaç dünya vardır? Sonuçları 03 · Niceleyiciler ve kapsam sekmesindeki sayımla karşılaştır.",
    steps: [
      "Dünyaları say: 3 × 4 = 12 olası ziyaret çifti var ve her biri gerçekleşmiş ya da gerçekleşmemiştir. Dünya sayısı 2¹² = 4096.",
      "Yüzey okuma için tümleyeni say: hiçbir hemşire dört hastanın hepsini ziyaret etmemiş olsun. Bir hemşirenin ziyaret kümesi 2⁴ = 16 seçenekten “hepsi” dışındaki 15'i olabilir; üç hemşire bağımsız seçtiği için 15³ = 3375 dünya. Yüzey okuma 4096 − 3375 = 721 dünyada doğrudur.",
      "Ters okuma için her hastayı en az bir hemşire ziyaret etmeli. Bir hastayı ziyaret edenlerin kümesi 2³ = 8 seçenekten boş olmayan 7'sidir; dört hasta için 7⁴ = 2401 dünya.",
      "Bir hemşire hepsini ziyaret ettiyse her hasta ziyaret edilmiştir: yüzey okumanın doğru olduğu her dünyada ters okuma da doğrudur. Bu yüzden yalnız ters okumanın doğru olduğu dünya sayısı 2401 − 721 = 1680, yalnız yüzey okumanın doğru olduğu dünya sayısı 0.",
      "Sayfada dene: sekmedeki sayım satırı “4096 dünyanın 721 tanesinde yüzey okuma, 2401 tanesinde ters okuma doğru” der ve 1680 ile 0'ı verir. <strong>Her hastaya bir başkası</strong> hazırı bu 1680 dünyadan biridir: yüzey okuma “Yanlış”, ters okuma “Doğru”.",
    ],
    result:
      "Bir hemşirenin dört hastayı da gördüğü 721 düzenin tamamında her hasta ziyaret edilmiş olur. Buna karşılık her hastaya bir ziyaret düşen 2.401 düzenin 1.680’inde bütün hastaları gören tek bir hemşire yoktur. Her hastanın kendi ziyaretçisi olabilir.",
  },
  misconceptions: [
    {
      myth: "“Bazı öğrenciler geldi” cümlesi, hepsinin gelmediğini söyler.",
      truth:
        "Söylemez, sezdirir. “Bazı öğrenciler geldi; hatta hepsi geldi” çelişki değildir, yalnız şaşırtıcıdır. Mantıkta ve doğruluk koşullarında “bazı” en az bir demektir ve “hepsi” ile bağdaşır; “hepsi değil” anlamı, konuşucunun daha güçlü terimi seçmemesinden çıkarılan iptal edilebilir bir ölçek sezdirimidir.",
    },
    {
      myth: "Aynı şeyi gösteren iki ifade her cümlede birbirinin yerine konabilir.",
      truth:
        "Olağan cümlelerde evet, inanç ve bilgi bildiren cümlelerde her zaman değil. Ayşe Akşam Yıldızı'nın Güneş'e Dünya'dan yakın olduğuna inanıyor, Sabah Yıldızı'nın öyle olduğuna inanmıyor; ikisi de Venüs olduğu hâlde. Gündelik eşanlamlılarda bile (yanıt ile cevap) üslup ve kalıp sözler tam değiştirilebilirliği zorlar.",
    },
    {
      myth: "Önvarsayım, gerektirmenin başka bir adıdır.",
      truth:
        "Asıl cümlede ikisi de çıkar, ama olumsuzlayınca ayrılırlar. “Deniz sigarayı bıraktı” hem “Deniz şu an içmiyor” sonucunu hem “Deniz eskiden içerdi” bilgisini taşır; “Deniz sigarayı bırakmadı” ilkini kaybeder, ikincisini korur. Önvarsayım soru, koşul ve “belki” altında da sağ kalır.",
    },
    {
      myth: "Bağlam yalnız edimbilimin işidir; anlambilim cümleye bağlamsız bakar.",
      truth:
        "“Yarın burada buluşalım” cümlesinin doğruluk koşulları bile kimin, nerede ve ne zaman söylediğine bağlıdır. Pazartesi kütüphanede yazılıp Çarşamba kafede okunan bir notta “yarın” Salı'dır, okuyana Perşembe gibi gelir. Gösterim sözcükleri bağlamı cümle anlamının içine taşır; iki alanın sınırı da tam bu yüzden tartışılır.",
    },
  ],
  glossary: [
    { term: "Altanlamlılık", definition: "Bir sözcüğün anlamının ötekinin anlamını kapsaması; lale çiçeğin altanlamlısıdır, çünkü her lale bir çiçektir." },
    { term: "Gönderge", definition: "Bir ifadenin dünyada gösterdiği şey; Frege'ye göre bir cümlenin göndergesi doğruluk değeridir." },
    { term: "Anlam (Frege'de)", definition: "Göndergenin sunuluş biçimi; “Sabah Yıldızı” ile “Akşam Yıldızı” aynı göndergeyi farklı anlamlarla sunar." },
    { term: "Gerektirme", definition: "A doğru olduğu her durumda B'nin de doğru olması; iptal edilemeyen, doğruluk koşullarından gelen ilişki." },
    { term: "Kapsam", definition: "Olumsuzluk, niceleyici ya da kip gibi bir anlamsal işlecin uygulandığı birim; işleçlerin sırası anlamı değiştirebilir." },
    { term: "Sezdirim", definition: "Konuşucunun söylediğinin ötesinde, konuşma ilkelerinden hareketle ilettiği ve iptal edilebilen anlam." },
    { term: "Önvarsayım", definition: "Bir sözün zaten bilinen sayıp varsaydığı bilgi; olumsuzlama, soru ve koşul altında da korunması ile tanınır." },
    { term: "Edimsöz", definition: "Bir şey söyleyerek gerçekleştirilen edim: rica, söz verme, uyarı, kutlama gibi; Searle bunları beş sınıfa ayırdı." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Dilbilim bölümlerinde <strong>Anlambilim</strong> ve <strong>Edimbilim</strong> ayrı dersler olarak okutulur; felsefe bölümlerinde aynı sorular <strong>Dil Felsefesi</strong> ve <strong>Mantık</strong> derslerinde karşına çıkar. Biçimsel anlambilim derslerinde bu sayfanın el yordamıyla yaptığı iş bir hesaba dönüşür: sözcüklere tipler ve lambda ifadeleri atanır, cümle anlamı parçalardan adım adım birleştirilir, “her”, “bazı”, “çoğu” gibi belirleyiciler iki küme arasındaki ilişkiler olarak tanımlanır. Bu dilde “her” A − B'nin boş olması, “çoğu” ise |A ∩ B| > |A − B| koşuludur; sayfanın altı kişilik sınıfı bu tanımların küçük bir modelidir.",
      "Edimbilim derslerinde ise Grice'ın ilkelerinden başlayıp yeni Grice'çı ölçek kuramına, ilgi kuramının açımlama kavramına ve önvarsayım yansıtmasının kuramlarına ilerlenir. Alan giderek deneysel de olmuştur: ölçek sezdiriminin ne zaman ve nasıl hesaplandığı deneylerle incelenir. Noveck'in 2001 tarihli makalesinin başlığı bulguyu özetler: “When children are more logical than adults”; çocuklar “bazı”yı kimi zaman yetişkinlerden daha mantıksal yorumlar. Bu sayfadaki her etkileşim, gerçek bir araştırma sorusunun küçük bir modelidir: verisi senin yargındır ve kuramın işi o yargıyı öngörmektir.",
    ],
    topics: ["Biçimsel anlambilim ve lambda hesabı", "Genelleştirilmiş niceleyiciler", "Kiplik ve olası dünyalar", "Yeni Grice'çı edimbilim", "İlgi kuramı", "Önvarsayım yansıtması", "Söz edimleri kuramı", "Deneysel edimbilim"],
  },
  quiz: [
    {
      question: "“Ali çay ya da kahve içti; hatta ikisini de içti.” cümlesi çelişkili gelmiyor. Bu, “ikisini birden içmedi” bilgisi hakkında ne gösterir?",
      options: [
        "Bir gerektirmedir; ikinci yarım cümle onu sessizce yanlışlar",
        "Bir ölçek sezdirimidir; iptal edilebildiği için çelişki doğmaz",
        "Bir önvarsayımdır; olumsuzlama altında da korunur",
        "Cümlenin doğruluk koşullarının parçasıdır, ama Türkçede “ya da” her zaman dışlayıcıdır",
      ],
      answer: 1,
      explanation: "Gerektirmeyi iptal etmeye çalışmak çelişki doğururdu. Mantığın “ya da”sı kapsayıcıdır; konuşucu “ve” diyebilecekken demediği için “ikisi birden değil” sezdirilir (⟨ya da, ve⟩ ölçeği). Sezdirim iptal edilebilir: sayfanın ölçek bölümü tam bu iptal cümlesini verir.",
    },
    {
      question: "“Ece sınavı kazandığını bilmiyor.” Bu olumsuz cümleden hâlâ hangisi çıkar?",
      options: [
        "Ece sınavı kazandığına inanıyor",
        "Ece sınavı kaybetti",
        "Ece sınavı kazandı",
        "Hiçbiri; olumsuzlama bütün bilgiyi siler",
      ],
      answer: 2,
      explanation: "“Bilmek” olgusal bir fiildir ve tümleç cümlesini önvarsayar; önvarsayım olumsuzlamadan sağ çıkar. “Ece kazandığına inanıyor” ise asıl cümlenin sıradan gerektirmesidir ve olumsuzlamada kaybolur. “Sanmak” ile kurulan cümle ise hiçbir biçimde “Ece kazandı” bilgisini taşımaz.",
    },
    {
      question: "İki hemşire ve iki hasta olan bir dünyada (4 olası ziyaret, 16 dünya), “Bir hemşire her hastayı ziyaret etti” cümlesinin yalnız ters okumasının doğru olduğu kaç dünya vardır?",
      options: ["0 dünya", "2 dünya", "7 dünya", "9 dünya"],
      answer: 1,
      explanation: "Yüzey okuma: hiçbir hemşirenin iki hastayı birden ziyaret etmediği dünyalar 3² = 9, yani yüzey 16 − 9 = 7 dünyada doğru. Ters okuma: her hastayı en az biri ziyaret etmeli, (2² − 1)² = 9. Yüzey tersini gerektirdiği için yalnız ters doğru olanlar 9 − 7 = 2: her hemşirenin başka bir hastaya gittiği iki dünya.",
    },
  ],
  next: [
    { href: "mantik-ve-argumantasyon.html", title: "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar", why: "Gerektirmenin mantıktaki karşılığı: doğruluk tabloları, karşı modelle geçersizliği gösterme ve “Her öğrenci bir kitap okudu” cümlesinin iki okunuşu." },
    { href: "sozdizimi-ve-dilbilgisi.html", title: "Söz Dizimi ve Dil Bilgisi: Biçimbirim, Öbek, Ağaç ve Sözcük Dizimi", why: "Anlamın üzerine kurulduğu yapı: biçimbirimler, öbek ağaçları ve aynı sözcük dizisinin iki ağaçla iki anlam taşıdığı yapısal belirsizlik." },
    { href: "felsefi-dusunce-deneyleri.html", title: "Felsefi Düşünce Deneyleri: Tramvay, Theseus, Çin Odası, Mary ve Peçe", why: "Çin odası sorusu: simgeleri kurallarla doğru işlemek, onların anlamını bilmek için yeter mi? Sözdizim ile anlam arasındaki sınırın felsefi sınaması." },
    { href: "etimoloji-ve-dil-aileleri.html", title: "Etimoloji ve Dil Aileleri: Ses Denklikleri, Soy Ağaçları, Alıntılar", why: "İki “çay”ın ayrı kökenlerinden dil ailelerine: soydaş sözcüğü alıntıdan ve rastlantı benzerliğinden ayıran karşılaştırmalı yöntem, Türkçenin alıntı katmanları ve halk etimolojisi." },
  ],
  sources: [
    { title: "Stanford Encyclopedia of Philosophy · Gottlob Frege", url: "https://plato.stanford.edu/entries/frege/", note: "Anlam ve gönderge ayrımı, “a = a” ile “a = b” bilmecesi, cümlenin göndergesi olarak doğruluk değeri ve inanç bağlamlarında dolaylı gönderge (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Presupposition", url: "https://plato.stanford.edu/entries/presupposition/", note: "Frege'den Strawson'a önvarsayım, tetikleyiciler, yansıtma sorunu, Karttunen'in tıkaç, delik ve süzgeçleri ve Lewis'in uyarlama kavramı (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Speech Acts", url: "https://plato.stanford.edu/entries/speech-acts/", note: "Austin'in boşa çıkma ile kötüye kullanma ayrımı, içerik, hazırlık ve içtenlik koşulları, Searle'ün 1975 sınıflaması (İngilizce)." },
    { title: "Wikipedia · Principle of compositionality", url: "https://en.wikipedia.org/wiki/Principle_of_compositionality", note: "Birleşimsellik ilkesi, Frege'nin bağlam ilkesi ve ilkenin ilk açık formülasyonu olarak Carnap (1947) (İngilizce)." },
    { title: "Wikipedia · Prototype theory", url: "https://en.wikipedia.org/wiki/Prototype_theory", note: "Rosch'un 1975 mobilya çalışması, Wittgenstein'ın aile benzerliği ve örnekçe kuramına yöneltilen eleştiriler (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
