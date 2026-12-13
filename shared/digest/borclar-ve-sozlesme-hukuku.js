window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["borclar-ve-sozlesme-hukuku"] = {
  slug: "borclar-ve-sozlesme-hukuku",
  title: "Borçlar ve Sözleşme Hukuku: Öneri, Kabul, Sorumluluk",
  field: "Toplum ve Ekonomi",
  level: "Lise–Lisans",
  minutes: 45,
  tagline:
    "Mektupla giden bir öneri, yolda kalan bir kabul, kaçan bir köpek: sözleşmenin ne zaman kurulduğunu ve kimin zararı gidereceğini Türk Borçlar Kanunu'nun maddeleriyle adım adım çöz.",
  hook:
    "A, önerisini salı günü mektupla gönderiyor, ertesi gün pişman olup geri alma mektubu yazıyor. B ise öneriyi alır almaz kabul ediyor. Ortada bir sözleşme var mı? Cevap kimin ne istediğine değil, hangi mektubun hangi saatte kime ulaştığına bağlı.",
  predict: "İkinci zarf için dosyaya hangi zaman kaydı eklenebilecek?",
  transfer: {
    prompt: "Bir öyküde terzi, kumaşı cuma günü teslim etmeyi öneriyor. Alıcı “Perşembe gelirse kabul ederim” diye karşılık veriyor. Diyalogda hangi nokta hâlâ açık?",
    answer: "Terzi cuma gününü önerirken alıcı kabulünü başka bir güne bağlıyor. Teslim tarihi bu alışverişin belirleyici koşuluysa tarafların aynı koşulda buluştuğunu henüz söyleyemeyiz. Terzinin yeni tarihe vereceği yanıt bu yüzden önemlidir."
  },
  bigIdea:
    "Sözleşme iki iradenin <strong>zamanında</strong> buluşmasıdır; kanun açıklamaların gönderildiği ve ulaştığı anları ayrı ayrı sayar, kurulan sözleşmenin geçerliliğini ayrıca sınar ve sözleşme dışında verilen zararı da sırayla aranan unsurlara bağlar.",
  story: [
    "Borcu “hukuki bir bağ” olarak tanımlayan cümle Roma'dan gelir. Doğu Roma imparatoru Justinianus'un hukukçularına hazırlattığı ders kitabı <em>Institutiones</em> 533'te yayımlandı ve aynı yıl kanun gücü kazandı; büyük ölçüde ikinci yüzyıl hukukçusu Gaius'un ders kitabını izler. Üçüncü kitabın 13. bölümü borcu, devletin hukukuna göre bir şeyi yerine getirmeye zorunlu kılan bağ diye tanımlar ve borçları kaynağına göre dörde ayırır: sözleşmeden, sözleşme benzeri hâllerden, haksız fiilden ve haksız fiil benzeri hâllerden doğanlar.",
    "Bu sınıflama Avrupa'nın medeni kanunlarına, oradan Türkiye'ye geçti. İsviçre Borçlar Kanunu ilk kez 1881'de kabul edilip 1883'te yürürlüğe girdi; bugünkü biçimi 1911'de kabul edildi ve 1 Ocak 1912'de yürürlüğe girdi. 22 Nisan 1926 tarihli ve 818 sayılı Borçlar Kanunu bu İsviçre kanunundan çevrildi ve 544 maddeydi. Yerini 11 Ocak 2011'de kabul edilen, 4 Şubat 2011'de Resmî Gazete'de yayımlanan ve 1 Temmuz 2012'de yürürlüğe giren 6098 sayılı Türk Borçlar Kanunu aldı (m. 647, 648). Yeni kanun eski “icap” yerine “öneri” der; öğreti ve mahkeme kararları iki terimi birlikte kullanmayı sürdürür.",
    "Aynı sorular başka hukuk geleneklerinde başka cevaplar buldu. İngiliz hukukunda bir dükkânın rafındaki fiyatlı mal öneri değil, öneriye davettir: İngiltere’nin Court of Appeal’ı bunu 1953'te <em>Pharmaceutical Society v Boots</em> kararında söyledi, 1960'ta karara bağlanan <em>Fisher v Bell</em> davasında da vitrinde fiyatıyla sergilenen bir sustalı bıçağın kanun anlamında “satışa önerilmiş” sayılmadığına hükmedildi. TBK m. 8/2 ise fiyatıyla sergilenen malı, aksi açıkça anlaşılmadıkça öneri sayar. İki gelenek de kendi içinde tutarlıdır; sayfanın karşılaştırma kutusu yalnız farkları gösterir.",
    "Yirminci yüzyılın ikinci yarısında iktisatçılar ve hukukçular sözleşmeye başka bir soruyla baktı: kurallar insanlara hangi teşvikleri verir? Robert Birmingham 1970'te <em>Rutgers Law Review</em>'da, borçlu sözleşmeyi bozarak kazanç sağlayabiliyorsa bozmanın teşvik edilmesi gerektiğini yazdı; Charles Goetz ile Robert Scott 1977'de <em>Columbia Law Review</em>'da fikre “etkin ihlal” adını verdi, fikir en çok Richard Posner’la anıldı. Charles Fried <em>Contract as Promise</em>'ta karşı çıktı: sözleşmeyle bağlı olmanın sebebi bir söz verilmiş olmasıdır. Sayfanın beşinci sekmesi bu tartışmayı sayılarla, ama bir hüküm vermeden, yeniden kurar."
  ],
  core: [
    {
      heading: "Borç ilişkisi: kim, ne, nereden?",
      body:
        "<strong>Borç ilişkisi</strong> iki kişi arasındaki hukuki bağdır: <strong>alacaklı</strong> bir davranışı isteyebilir, <strong>borçlu</strong> onu yerine getirmekle yükümlüdür. İstenen davranışa <strong>edim</strong> denir; bir şey vermek, bir şey yapmak ya da bir şey yapmamak olabilir. TBK genel hükümlerinin ilk bölümü borcun üç kaynağını sayar: sözleşme (m. 1–48), haksız fiil (m. 49–76) ve sebepsiz zenginleşme (m. 77–82). Hukukçu bir olaya hep aynı üç soruyla başlar: kim kimden ne isteyebilir, istenen bir verme mi yapma mı yapmama mı, ve bu istek uyuşan iradelerden mi, bir zarardan mı, haklı sebebi olmayan bir malvarlığı geçişinden mi doğdu? Sayfanın ilk sekmesindeki altı kurgusal olay bu üç soruyu ayrı ayrı puanlar.",
      formula: "borç ilişkisi = alacaklı + borçlu + edim; kaynak: sözleşme · haksız fiil · sebepsiz zenginleşme",
      formulaNote: "6098 sayılı TBK, Birinci Kısım, Birinci Bölüm; 13 Kasım 2026'da mevzuat.gov.tr'deki metin. Kanunlar değişir: bir maddeye dayanmadan önce güncel metni denetle."
    },
    {
      heading: "Öneri (icap), kabul ve saatin önemi",
      body:
        "TBK m. 1/1'e göre “Sözleşme, tarafların iradelerini karşılıklı ve birbirine uygun olarak açıklamalarıyla kurulur.” İlk açıklama <strong>öneri (icap)</strong>, ona uyan cevap <strong>kabul</strong>dür. Öneren belli bir süre boyunca önerisiyle bağlıdır: süre koyduysa o süre bitene dek (m. 3), hazır olan birine süresiz önerdiyse yalnız hemen verilen kabul için (m. 4; telefon da hazır olanlar arasında sayılır), hazır olmayana süresiz önerdiyse zamanında gönderilmiş bir yanıtın ulaşması beklenebilecek ana dek (m. 5/1). <strong>Geri alma</strong> ancak öneriden önce ya da aynı anda ulaşırsa, ya da karşı taraf onu öneriden önce öğrenirse işe yarar (m. 10). Hazır olmayanlar arasında kurulan sözleşme, kabulün gönderildiği andan başlayarak hüküm doğurur (m. 11/1).",
      formula: "bağlılık sonu = önerinin ulaşması + uygun düşünme süresi + yanıtın yolda geçireceği süre",
      formulaNote: "TBK m. 5/1'in sayfadaki modeli. Kanun saat vermez: “uygun süre” bir varsayımdır (sayfada kaydırıcı, varsayılan 24 saat) ve yanıtın yol süresi önerinin iletim süresine eşit alınır. Gerçek bir olayda süreyi hâkim değerlendirir."
    },
    {
      heading: "Kurulmak başka, geçerli olmak başka",
      body:
        "İrade açıklamaları uyuştuğunda sözleşme kurulur; ama geçerliliği ayrıca sınanır. Kural şekil serbestisidir: “Sözleşmelerin geçerliliği, kanunda aksi öngörülmedikçe, hiçbir şekle bağlı değildir.” (m. 12/1). Kanun şekil aradığında bu kural olarak <strong>geçerlilik şekli</strong>dir ve ona uyulmadan kurulan sözleşme hüküm doğurmaz (m. 12/2): taşınmaz satışı resmî şekil (m. 237/1), bağışlama sözü yazılı şekil (m. 288/1), kefalet yazılı şekil ve kefilin el yazısıyla azami miktar ve tarih ister (m. 583/1). Emredici hükümlere, ahlaka, kamu düzenine, kişilik haklarına aykırı ya da konusu imkânsız sözleşmeler kesin hükümsüzdür (m. 27). Yanılma, aldatma, korkutma ve aşırı yararlanmada ise sözleşme kendiliğinden düşmez; zarar gören bir yıl içinde bağlı olmadığını bildirmezse sözleşmeyi onamış sayılır (m. 39; aşırı yararlanmada m. 28/2).",
      formula: "uyuşan irade → kuruldu; + kanunun aradığı şekil → geçerli",
      formulaNote: "Sayfada “E-postayla daire satışı” olayı “Kuruldu ama geçersiz (şekil)” sonucunu verir; Uyulan şekil “Resmî şekil” yapılınca aynı yazışma “Sözleşme kuruldu” olur."
    },
    {
      heading: "Haksız fiil: unsurları sırayla sına",
      body:
        "TBK m. 49/1: “Kusurlu ve hukuka aykırı bir fiille başkasına zarar veren, bu zararı gidermekle yükümlüdür.” Maddeden dört unsur çıkar ve sayfa hukuka aykırılığı fiilden ayırarak beş adımda sınar: fiil, hukuka aykırılık, zarar, <strong>uygun illiyet bağı</strong> ve kusur. Biri eksikse genel kurala göre sorumluluk doğmaz, kalanlara bakmaya gerek kalmaz. Zararı ve kusuru zarar gören ispat eder (m. 50/1). Rıza, üstün yarar ve haklı savunma gibi hukuka uygunluk sebepleri hukuka aykırılığı kaldırır (m. 63). Kanun bazı durumlarda kusur aramaz: ayırt etme gücü olmayanın hakkaniyet sorumluluğu (m. 65), adam çalıştıranın (m. 66), hayvan bulunduranın (m. 67) ve yapı malikinin sorumluluğu (m. 69), tehlike sorumluluğu (m. 71). Bunların bir kısmında sorumlu, gerekli özeni gösterdiğini ispat ederek kurtulur; tehlike sorumluluğunda bu yol yoktur.",
      formula: "sorumluluk (m. 49/1) ⇔ fiil ∧ hukuka aykırılık ∧ zarar ∧ uygun illiyet ∧ kusur",
      formulaNote: "Kusursuz sorumluluk hâlleri yalnız kusur koşulunu kaldırır; hukuka aykırılık yoksa onlar da sorumluluk doğurmaz."
    },
    {
      heading: "Hukuk ve iktisat: bağlanma aracı ve etkin ihlal",
      body:
        "Peşin ödemeli bir alışverişi sıralı bir oyun olarak düşün: A parayı aldıktan sonra malı gönderip göndermeyeceğine karar verir. Geriye doğru tümevarımla, göndermemenin A'ya beklenen bedeli gönderme maliyetinden küçükse A göndermez; bunu öngören B ödemez ve iki tarafa da yarayacak alışveriş olmaz. Mahkemenin uygulaması sözü inandırıcı kılar: sözleşme bir <strong>bağlanma aracıdır</strong>. <strong>Etkin ihlal</strong> savunucuları, beklenti tazminatı alıcıyı ifa olmuş gibi bir duruma getirirse satıcının ancak mal başkası için daha değerliyse bozacağını söyler. Eleştirenler söz vermenin ahlakını, dava giderlerini ve alıcının öznel değerinin ölçülemeyişini öne sürer. Türk hukukunda alacaklı, temerrütte de ifayı her zaman isteyebilir (m. 125). Hiçbir sözleşme her olasılığı öngöremez: <strong>eksik sözleşmeler</strong> kuramı (Grossman–Hart 1986, Hart–Moore 1990) bu boşlukta ilişkiye özgü yatırımın neden az yapıldığını (“hold-up”) ve karar verme hakkının kime bırakılacağını inceler. Kanunun tamamlayıcı kuralları da boşluğu doldurur; sayfa onları bir tür “varsayılan sözleşme” diye okumayı önerir ve bunun iyi bir varsayılan olup olmadığını tartışmaya açık bırakır.",
      formula: "A gönderir ⇔ q · T ≥ c;   S bozar ⇔ b − v<sub>A</sub> − dava gideri > 0",
      formulaNote: "q: mahkemenin tutarı fiilen sağlama olasılığı, T: hükmedilen tutar, c: gönderme maliyeti; b: C'nin teklifi, v<sub>A</sub>: eşyanın alıcı A için değeri. Sayılar öğretim değeridir; hangi düzenin daha iyi olduğu tartışmalıdır."
    }
  ],
  lab: {
    intro:
      "Sayfa altı sekmeden oluşur ve her sekmede <strong>Bu bölümü sıfırla</strong> düğmesi vardır. <strong>01 · Borç ilişkisi</strong> altı olayda alacaklıyı, edimi ve kaynağı sorar. <strong>02 · Sözleşmenin kurulması</strong> bir zaman çizelgesidir: <strong>Hazır kurgusal olay</strong> menüsünde on iki olay vardır, <strong>Açıklama ekle</strong> formuyla kendi olayını kurarsın, <strong>Sözleşmenin türü</strong>, <strong>Uyulan şekil</strong> ve <strong>Uygun düşünme süresi</strong> kaydırıcısı sonucu değiştirir; <strong>Sonuç</strong>, <strong>Kuruluş anı</strong>, <strong>Hükümlerini doğurduğu an</strong> ve <strong>Kural adım adım</strong> listesi her adımı maddesiyle gösterir. <strong>03 · Geçerlilik ve ifa</strong> kesin hükümsüzlük, ifa yeri ve temerrüt sorularını, <strong>04 · Haksız fiil</strong> on olaylık unsur sınayıcıyı, <strong>05 · Hukuk ve iktisat</strong> güven oyununu ve etkin ihlal tablosunu, <strong>06 · Alıştırma</strong> tohumlu olayları içerir. Bütün olaylar kurgusaldır. Bu sayfa hukuki danışmanlık değildir; somut bir durum için bir avukata ya da baro adli yardım bürosuna başvurun.",
    experiments: [
      {
        title: "Geri alma ne zaman işe yarar?",
        predict:
          "A önerisini 2 günlük mektupla gönderdi, sonra vazgeçip geri aldı; B öneriyi alınca kabul etti. Geri alma her durumda sözleşmeyi önler mi, yoksa geri almanın ne zaman ulaştığı önemli mi?",
        do:
          "<strong>02 · Sözleşmenin kurulması</strong> sekmesinde <strong>Hazır kurgusal olay</strong> menüsünden önce “Öneriden önce ulaşan geri alma”yı, sonra “Geç ulaşan geri alma”yı seç. Her seferinde <strong>Sonuç</strong> kutusunu, zaman çizelgesindeki okları ve <strong>Kural adım adım</strong> listesini oku.",
        observe:
          "İlk olayda telefonla yapılan geri alma 1. gün 12.00'de ulaşır, mektuptaki öneri 3. gün 09.00'da; öneri oku kesik çizgiyle çizilir ve sonuç “Sözleşme kurulmadı” olur. İkinci olayda geri alma 4. gün 12.00'de, öneriden sonra ulaşır; sonuç “Sözleşme kuruldu”, kuruluş anı 5. gün 14.00, hüküm anı 3. gün 14.00, taraflar A → B.",
        explain:
          "TBK m. 10'a göre geri alma ancak öneriden önce ya da aynı anda ulaşırsa (ya da karşı taraf onu önce öğrenirse) öneriyi yapılmamış sayar. Ulaşmış bir öneri tek yanlı geri alınamaz; öneren m. 5/1'deki süre boyunca bağlı kalır. Bu yüzden hızlı bir kanal, yavaş giden bir öneriyi yetişip durdurabilir. İkinci olayda kabul 2 günlük mektupla gönderildiği için hüküm, kabulün gönderildiği andan başlar (m. 11/1)."
      },
      {
        title: "“Uygun süre” kaydırıcısı sonucu değiştirir mi?",
        predict:
          "“Geç ulaşan geri alma” olayında B'nin kabulü 5. gün 14.00'te ulaşıyor. Hâkim B'ye düşünmek için 24 saat yerine hiç süre tanımasaydı ne olurdu? Sonucu çevirmek için en az kaç saat gerekir?",
        do:
          "Aynı olayda <strong>Uygun düşünme süresi</strong> kaydırıcısını 24 saatten “anında”ya indir, sonra 6 saate çıkar. <strong>Kural adım adım</strong> listesinin ilk satırındaki bağlılık anını izle.",
        observe:
          "Varsayılan 24 saatte öneren 6. gün 09.00'a kadar bağlıdır ve sözleşme kurulur. Süre “anında” olunca bağlılık 5. gün 09.00'da biter, kabul “geç” sayılır ve sonuç “Sözleşme kurulmadı” olur. 6 saatte bağlılık 5. gün 15.00'e uzar ve sonuç yeniden “Sözleşme kuruldu, 5. gün 14.00” olur.",
        explain:
          "Bağlılık sonu = önerinin ulaşması (3. gün 09.00) + düşünme süresi + yanıtın yol süresi (2 gün). Düşünme süresi 0 iken bu 5. gün 09.00'dır; kabul 5. gün 14.00'te ulaşır. Kabul zamanında da gönderilmemiştir: 3. gün 14.00 + 2 gün = 5. gün 14.00, yine 09.00'dan sonra; bu yüzden m. 5/3 de kurtarmaz. Kanun saat vermediği için sonuç, hâkimin “uygun süre” değerlendirmesine duyarlıdır; sayfa bunu bir varsayım olarak açıkça sorar."
      },
      {
        title: "Kaçan köpek, depremde yıkılan duvar",
        predict:
          "Bahçe kapısı açık kalınca A'nın köpeği sokağa çıkıyor ve bisikletli B'yi düşürüyor; A'nın kusuru ispatlanamıyor. Başka bir olayda olağanüstü bir deprem A'nın sağlam ve bakımlı duvarını B'nin aracına deviriyor. A hangisinde sorumludur?",
        do:
          "<strong>04 · Haksız fiil</strong> sekmesinde <strong>Olay</strong> menüsünden “Kaçan köpek ve bisikletli”yi seç ve her soruya <strong>Var</strong> ya da <strong>Yok</strong> diye yanıt ver. Sonra “Depremde yıkılan bakımlı duvar”ı aynı biçimde çöz ve <strong>Doğru adım</strong> sayacını izle.",
        observe:
          "Köpek olayında fiil, hukuka aykırılık, zarar ve uygun illiyet bağı “var”, kusur “yok” çıkar; sonuç kutusu genel kurala göre kusurun eksik olduğunu, ama hayvan bulunduranın gerekli özeni ispat etmedikçe sorumlu olduğunu söyler (m. 67). Deprem olayında sınayıcı ilk soruda durur: zarara bağlanabilecek bir insan davranışı yoktur.",
        explain:
          "Sınayıcı ilk eksik unsurda durur; hukukçunun sırası da budur. Kusur eksikliği m. 49/1'e göre sorumluluğu engeller, ama kanun bazı hâllerde kusur aramaz: hayvanın bakımını üstlenen, özen kanıtı getirmedikçe zararı giderir. Depremde ise kusursuz sorumluluğa da yer yoktur, çünkü yapı malikinin sorumluluğu (m. 69) yapım bozukluğu ya da bakım eksikliği arar. Gerçek olayda sonuç ayrıntılara ve delillere bağlıdır."
      },
      {
        title: "Mahkeme olmasa alışveriş olur mu?",
        predict:
          "B için malın değeri 150 TL, fiyat 100 TL, A'nın malı gönderme maliyeti 60 TL. Alışveriş ikisine de 90 TL kazandırabilir. Mahkeme yoksa ne olur? Mahkemenin kararı uygulama olasılığı düştükçe sonuç nerede değişir?",
        do:
          "<strong>05 · Hukuk ve iktisat</strong> sekmesinde önce <strong>Mahkeme yok</strong>, sonra <strong>Beklenti tazminatı uygulanıyor</strong> düğmesine bas. Ardından <strong>Mahkemenin bunu fiilen sağlama olasılığı</strong> kaydırıcısını %100'den %40'a, sonra %30'a indir.",
        observe:
          "Mahkeme yokken “Parayı alırsa malı göndermez”, “Ödemez (alışveriş yok)”, kazançlar 0 / 0 TL, toplam 0 / 90 TL. Beklenti tazminatıyla (tutar 150 TL) “Öder”, kazançlar 40 / 50 TL, toplam 90 / 90 TL. Olasılık %40'ta beklenen bedel 60 TL'dir ve alışveriş sürer; %30'da 45 TL'ye düşer, A göndermemeyi seçer ve alışveriş yine olmaz.",
        explain:
          "Oyun sondan başa çözülür. A, göndermemenin beklenen bedeli q · T gönderme maliyeti c'den küçük değilse gönderir: 150 × 0,40 = 60 ≥ 60. B bunu öngördüğü için yalnız o zaman öder. Mahkemenin kararı ancak uygulanabildiği ölçüde sözü inandırıcı kılar. Sayfanın karşı görüş kutusu, sözlerin itibar ve tekrar eden ilişkilerle de ayakta durduğunu ve ahde vefayı yalnız verimlilikle açıklamanın tartışmalı olduğunu hatırlatır."
      }
    ]
  },
  wow: [
    {
      title: "Sözleşme, kurulduğu andan geriye işler",
      body:
        "“Zamanında gönderilen, geç ulaşan kabul” olayında B'nin mektubu 3 gün yolda kalır ve 5. gün 16.00'da ulaşır; A hemen itiraz etmediği için sözleşme kurulur (m. 5/3). Ama hükümlerini kabulün gönderildiği andan, 2. gün 16.00'dan başlayarak doğurur (m. 11/1): A'nın haberi olmadan üç gün önce başlamış bir sözleşme."
    },
    {
      title: "Aynı vitrin, iki hukuk",
      body:
        "Türk hukukunda fiyatıyla sergilenen mal, aksi açıkça anlaşılmadıkça öneridir (TBK m. 8/2); müşterinin “alıyorum” demesi sözleşmeyi kurar. İngiliz hukukunda ise rafta fiyatlı mal öneriye davettir; Court of Appeal bunu 1953'te <em>Boots</em> kararında açıkça söyledi. 1960'ta <em>Fisher v Bell</em> davasında vitrinde sergilenen sustalı bıçak bu yüzden kanun anlamında “satışa önerilmiş” sayılmadı."
    },
    {
      title: "544 maddeden 649 maddeye",
      body:
        "İsviçre'den çevrilen 1926 tarihli 818 sayılı Borçlar Kanunu 544 maddeydi; onun yerini alan 6098 sayılı Türk Borçlar Kanunu 649 maddeye çıktı. Kanunun son maddelerinden biri eskisini kaldırır (m. 647), bir sonraki yürürlük tarihini 1 Temmuz 2012 olarak koyar (m. 648)."
    }
  ],
  worked: {
    title: "Kurgusal olay: yolda kalan kabul ve uygun süre",
    prompt:
      "A bir satış önerisini 2. gün 10.00’da yolluyor. Mektup 3. gün 10.00’da B’ye ulaşıyor. B, kabulünü 4. gün 08.00’da gönderiyor. Bir günlük olağan yolculuk yerine mektup üç günde ulaşıyor. A gecikme bildirimi yapmıyor. Modelde düşünme süresi 24 saatse üç anı çizelgeye koy: kabulün gönderilmesi, olağan koşullarda varması ve gerçekten varması. Sözleşmenin kuruluşu ile hüküm anı bunlardan hangisine bağlı? Hangi düşünme süresinin altında sonuç değişir?",
    steps: [
      "Öneri 2. gün 10.00 + 1 gün = 3. gün 10.00'da ulaşır. Süre konmamış, taraflar hazır değil: m. 5/1 uygulanır. Bağlılık sonu = 3. gün 10.00 + 24 saat düşünme + 1 gün yol = 5. gün 10.00.",
      "Kabul 4. gün 08.00 + 3 gün = 7. gün 08.00'da ulaşır, bağlılık sonundan sonra. Ama zamanında gönderilmiş midir? Önerinin iletim süresiyle yolda olsaydı 5. gün 08.00'da ulaşacaktı; bu, 5. gün 10.00'dan önce. Kabul zamanında gönderilmiş ve geç ulaşmıştır.",
      "m. 5/3: zamanında gönderilip geç ulaşan kabulle bağlı olmak istemeyen öneren bunu hemen bildirmek zorundadır. A bildirmediği için sözleşme 7. gün 08.00'da kurulmuş sayılır. Hazır olmayanlar arasında kurulduğu için hükümlerini kabulün gönderildiği andan, 4. gün 08.00'dan doğurur (m. 11/1). Taşınır satışı şekle bağlı değildir (m. 12/1).",
      "Eşik: kabulün zamanında sayılması için 5. gün 08.00 ≤ 3. gün 10.00 + d + 1 gün, yani 4. gün 08.00 ≤ 3. gün 10.00 + d olmalı; buradan d ≥ 22 saat. Kaydırıcı 6 saatlik adımlarla ilerlediği için 18 saatte sonuç “Sözleşme kurulmadı”, 24 saatte “Sözleşme kuruldu” olur."
    ],
    result:
      "Sözleşme <strong>7. gün 08.00</strong>'da kurulur ve <strong>4. gün 08.00</strong>'dan hüküm doğurur; düşünme süresi 22 saatin altına inerse kurulmaz. Sayfada denemek için <strong>Hazır kurgusal olay</strong> menüsünde “Kendi olayım”ı seç (ya da <strong>Çizelgeyi boşalt</strong>'a bas): çizelge boş açılır. Sonra iki açıklama ekle: A, Öneri, 2. gün, 10.00, “Mektup (1 gün)”; B, Kabul, 4. gün, 08.00, “Geciken mektup (3 gün)”. <strong>Sonuç</strong> “Sözleşme kuruldu”, kuruluş anı 7. gün 08.00, hüküm anı 4. gün 08.00 olur; <strong>Uygun düşünme süresi</strong>ni 18 saate indirince “Sözleşme kurulmadı”ya döner. Gerçek bir olayda süreyi hâkim değerlendirir."
  },
  misconceptions: [
    {
      myth: "Yazılı ve imzalı olmayan sözleşme geçersizdir.",
      truth:
        "Kural şekil serbestisidir (TBK m. 12/1): sözlü ya da yazışmayla kurulan bir taşınır satışı geçerlidir. Şekil ancak kanun aradığında geçerlilik koşuludur; taşınmaz satışında resmî şekil (m. 237/1), kefalette ve bağışlama sözünde yazılı şekil (m. 583/1, 288/1) gibi."
    },
    {
      myth: "Vitrindeki fiyat yalnız bir davettir; satıcı istemezse satmaz.",
      truth:
        "Bu, İngiliz hukukundaki sonuçtur. TBK m. 8/2'ye göre fiyatını göstererek mal sergilenmesi, aksi açıkça ve kolaylıkla anlaşılmadıkça öneri sayılır. Fiyatsız bir “satılık, görüşelim” ilanı ise öneriye davettir; ona verilen “kabul”, kabul edenin önerisi olur."
    },
    {
      myth: "Susan kabul etmiş sayılır.",
      truth:
        "Kural olarak susma kabul değildir. TBK m. 6 yalnız öneren açık bir kabulü beklemek zorunda değilse, örneğin süregelen bir ilişkide, uygun sürede reddedilmeyen öneriyle sözleşmenin kurulmuş sayılacağını söyler. Ismarlanmamış bir şeyin gönderilmesi ise öneri bile sayılmaz (m. 7)."
    },
    {
      myth: "Önerimi kabul gelene kadar istediğim an geri alabilirim.",
      truth:
        "Geri alma, öneriden önce ya da aynı anda ulaşırsa ya da karşı taraf onu önce öğrenirse işe yarar (m. 10). Ulaşmış bir öneri, öneren için m. 3–5'teki süre boyunca bağlayıcıdır. Önerinin kabulden önce kural olarak geri alınabilmesi İngiliz hukukunun çözümüdür."
    }
  ],
  glossary: [
    { term: "Öneri (icap)", definition: "Kabul edilince sözleşmeyi kuracak kadar belirli ve bağlanma niyeti taşıyan ilk irade açıklaması; 6098 sayılı kanun “öneri”, eski kanun ve öğreti “icap” der." },
    { term: "Öneriye (icaba) davet", definition: "Esaslı noktalardan biri ya da bağlanma niyeti eksik olduğu için karşı tarafı yalnız öneri yapmaya çağıran açıklama." },
    { term: "Hazır olmayanlar", definition: "Açıklamaların yolda zaman geçirdiği, mektup ya da benzeri araçla iletişim kuran taraflar; telefonla doğrudan iletişim hazır olanlar arasında sayılır (m. 4)." },
    { term: "Geçerlilik şekli", definition: "Kanunun bir sözleşme için aradığı ve uyulmadığında sözleşmenin hüküm doğurmadığı biçim (TBK m. 12/2)." },
    { term: "Edim", definition: "Borçlunun yerine getirmekle yükümlü olduğu davranış: bir şey vermek, yapmak ya da yapmamak." },
    { term: "Temerrüt", definition: "Muaccel bir borcun borçlusunun alacaklının ihtarıyla, ya da birlikte belirlenen ifa gününün geçmesiyle düştüğü gecikme durumu (TBK m. 117)." },
    { term: "Uygun illiyet bağı", definition: "Bir fiilin, olayların olağan akışına göre gerçekleşen türden bir zararı doğurmaya elverişli olması." },
    { term: "Etkin ihlal", definition: "Hukuk ve iktisat yaklaşımında, tazminat ödendikten sonra bile toplam kazancı artıran sözleşme bozma; tartışmalı bir kavramdır." }
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Hukuk fakültelerinde bu sayfanın konuları ikinci yılın “Borçlar Hukuku Genel Hükümler” dersinin omurgasıdır: sözleşmenin kurulması, geçerliliği, irade bozuklukları, haksız fiil ve sebepsiz zenginleşme, ifa ve ifa engelleri. Ardından “Özel Borç İlişkileri” dersi satış, kira, eser, vekâlet ve kefalet gibi tipleri tek tek işler; ayıp hükümleri, tazminat hesabı ve ispat orada ve usul derslerinde ayrıntılanır. Roma Hukuku dersindeki obligatio kavramı ve Medeni Hukuk dersindeki ehliyet kuralları bu sayfanın sessiz önşartlarıdır.",
      "İktisat ve işletme bölümlerinde aynı sorular “Hukukun İktisadi Analizi” ve sözleşme kuramı derslerinde başka bir dille sorulur: güven, bilgi eksikliği, ilişkiye özgü yatırım ve yeniden pazarlık. Oyun kuramındaki geriye doğru tümevarım, bir sözleşme kuralının teşvik etkisini çözümlemenin temel aracıdır. Her iki yolda da yöntem aynıdır: kuralı metinden doğru oku, olayı adım adım uygula ve vardığın sonucu gerekçesiyle yaz."
    ],
    topics: ["Borçlar Hukuku Genel Hükümler", "Özel Borç İlişkileri", "Roma Hukuku", "Medeni Hukuk", "Ticaret Hukuku", "Tüketici Hukuku", "Hukukun İktisadi Analizi", "Sözleşme Kuramı"]
  },
  quiz: [
    {
      question:
        "A süresiz önerisini 2 günlük mektupla gönderiyor ve öneri 3. gün 09.00'da ulaşıyor. Sayfanın varsayımıyla uygun düşünme süresi 24 saat. A önerisiyle hangi ana kadar bağlıdır?",
      options: [
        "3. gün 09.00; öneri ulaşınca hemen kabul edilmeliydi.",
        "4. gün 09.00; yalnız düşünme süresi eklenir.",
        "6. gün 09.00; ulaşma anına düşünme süresi ve yanıtın 2 günlük yol süresi eklenir.",
        "Süresiz öneri kabul gelene dek her zaman bağlar."
      ],
      answer: 2,
      explanation:
        "Hazır olmayanlar arasında süresiz öneri, zamanında gönderilmiş bir yanıtın ulaşması beklenebilecek ana kadar bağlar (m. 5/1): 3. gün 09.00 + 24 saat + 2 gün = 6. gün 09.00. “Geç ulaşan geri alma” olayının ilk adımı da bu anı gösterir. “Hemen” kuralı yalnız hazır olanlar içindir (m. 4)."
    },
    {
      question:
        "Bakımsız bir balkondan düşen sıva B'nin aracını göçertiyor; A'nın balkonun durumunu bildiği ispatlanamıyor. Unsur sınayıcıya göre sonuç nedir?",
      options: [
        "A sorumlu değildir, çünkü kusur ispatlanamadı ve m. 49/1 kusur ister.",
        "A, yapı maliki olarak bakım eksikliğinden doğan zarardan kusur aranmaksızın sorumludur (m. 69).",
        "Kimse sorumlu değildir, çünkü sıvanın düşmesi bir doğa olayıdır.",
        "A yalnız ceza hukukuna göre sorumludur."
      ],
      answer: 1,
      explanation:
        "Genel kurala göre kusur eksik olabilir; ama yapı maliki, yapımdaki bozukluk ya da bakımdaki eksiklikten doğan zarardan kusur aranmaksızın sorumludur (m. 69). Depremde yıkılan bakımlı duvardan farkı budur: orada ne bir fiil ne de bakım eksikliği vardır."
    },
    {
      question:
        "Güven oyununda gönderme maliyeti 60 TL, mahkemenin hükmedeceği tutar 150 TL. Olasılık kaydırıcısı %5'lik adımlarla ilerliyor. Alışverişin gerçekleştiği en düşük olasılık hangisidir?",
      options: ["%35", "%40", "%60", "%100"],
      answer: 1,
      explanation:
        "A, q · T ≥ c ise gönderir: q · 150 ≥ 60, yani q ≥ 0,40. %40'ta beklenen bedel tam 60 TL'dir ve eşitlikte A gönderir; %35’te 150 × 0,35 = 52,5 TL’dir ve A göndermemeyi seçer. B bunu öngördüğü için yalnız A'nın sözü inandırıcıyken öder."
    }
  ],
  next: [
    { href: "roma-hukuku.html", title: "Roma Hukuku", why: "Borcun “hukuki bağ” olarak tanımı (obligatio), Roma'nın sözleşme tipleri ve ahde vefa ilkesi: bu sayfadaki kavramların kökü." },
    { href: "oyun-kurami.html", title: "Oyun Kuramı: Nash Dengesi, Minimaks ve İşbirliğinin Evrimi", why: "Nash dengesi, yinelenen oyunlarda işbirliği ve kısasa kısas: sözlerin mahkeme olmadan da nasıl ayakta kalabildiğini sayılarla gösterir." },
    { href: "mikro-ekonomi-ve-uretim-faktorleri.html", title: "Mikro Ekonomi: Piyasa Dengesi, Tüketici ve Firma", why: "Piyasa dengesi, fiyat ve tüketici ile firma davranışı: etkin ihlal ve güven oyunundaki “toplam kazanç” düşüncesinin iktisadi zemini." },
    { href: "mantik-ve-argumantasyon.html", title: "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar", why: "Kuralı olaya uygulamanın biçimsel yapısı: geçerli çıkarım, kanıtı tartmak ve unsur sınamasındaki “biri eksikse sonuç doğmaz” mantığı." }
  ],
  sources: [
    { title: "6098 sayılı Türk Borçlar Kanunu (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6098&MevzuatTur=1&MevzuatTertip=5", note: "Kabul 11/1/2011, RG 4/2/2011, sayı 27836. Madde metinleri 13 Kasım 2026'da okundu (m. 1, 3–6, 8, 10–12, 49, 50, 63, 67, 117, 125, 237, 288, 583, 647, 648). Kanunlar değişir: güncel metni denetle." },
    { title: "Türk Borçlar Kanunu (Vikipedi)", url: "https://tr.wikipedia.org/wiki/T%C3%BCrk_Bor%C3%A7lar_Kanunu", note: "818 sayılı kanunun İsviçre Borçlar Kanunu'ndan çevrilmesi; 544 ve 649 madde; 6098'in kabulü ve yürürlüğü." },
    { title: "Law of obligations (Wikipedia)", url: "https://en.wikipedia.org/wiki/Law_of_obligations", note: "Justinianus, Institutiones III.13: borcun tanımı ve dörtlü kaynak ayrımı. Institutiones'in 533 tarihi ve Gaius'a dayanışı için ayrıca: Institutes of Justinian; İsviçre kanununun tarihleri için: Swiss Code of Obligations." },
    { title: "Invitation to treat (Wikipedia)", url: "https://en.wikipedia.org/wiki/Invitation_to_treat", note: "Pharmaceutical Society v Boots (1953) ve Fisher v Bell (1961): İngiliz hukukunda sergilenen mal öneriye davettir." },
    { title: "Efficient breach (Wikipedia)", url: "https://en.wikipedia.org/wiki/Efficient_breach", note: "Birmingham (1970, Rutgers Law Review), Goetz ve Scott (1977, Columbia Law Review), Posner, Fried'in eleştirisi, dava giderleri itirazı. Eksik sözleşmeler için: Incomplete contracts (Grossman–Hart 1986, Hart–Moore 1990, 2016 Nobel)." }
  ],
  revision: "Aralık 2026"
};
