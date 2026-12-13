window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["turkcenin-ses-yapisi"] = {
  "predict": "Ağaçlık gövdesinin son sesi ve ayrılma ekinin ilk sesi nasıl duyulacak?",
  "transfer": {
    "prompt": "“Parkta” ve “gölde” sözcüklerinde aynı bulunma eki var. “Köşk” sözcüğüne de bu eki getirirsen ilk örnekten hangi sesi, ikinci örnekten hangi sesi alırsın?",
    "answer": "Köşk sözcüğünün sonundaki sert k ünsüzü, ekin başında t kullanılmasını gerektirir. Son ünlü ö ince olduğu için ekin ünlüsü e olur. Böylece “köşkte” biçimini elde edersin."
  },
  slug: "turkcenin-ses-yapisi",
  title: "Türkçenin Ses Yapısı: Kural, Ek ve İstisna",
  field: "Dil ve Edebiyat",
  level: "Lise–Lisans",
  minutes: 30,
  tagline:
    "Kitapta ama kalemde, kitabı ama atı: her Türkçe konuşan bu seçimleri düşünmeden yapar. Sekiz ünlü, birkaç ses kuralı ve bir sözlük bunun nasıl işlediğini adım adım gösteriyor.",
  hook:
    "Hiç duraksamadan “kitapta” dersin, “kalemde” dersin; “kitabı” dersin ama “atı” dersin, “tadı” dersin. Bu kuralları kimse sana tek tek öğretmedi. Peki aklındaki o görünmez kural kitabı neler yazıyor ve “saatler” gibi sözcüklerde neden sessizce bozuluyor?",
  bigIdea:
    "“Evde” derken kullandığın ek “ağaçta” sözcüğünde neden farklı duyulur? Türkçede pek çok ekin ünlüsü önceki ünlüye, başındaki ünsüz de kendisinden önceki sese göre değişir. Bu değişken sesleri <strong>arkifonem</strong> denen ortak bir gösterimle yazabilirsin.",
  story: [
    "1 Kasım 1928'de kabul edilen 1353 sayılı kanunla Türkçe, Latin harflerine dayanan 29 harfli bir alfabeye geçti; bu harflerin sekizi ünlüdür. Bir ay sonra, 1 Aralık 1928'den başlayarak gazeteler, tabelalar ve ilanlar yeni harflerle yazılmak zorundaydı. Bugün okulda öğrenilen ünlü uyumu tabloları tam bu sekiz harfle kurulur: a, ı, o, u bir yanda, e, i, ö, ü öbür yanda; ı ile i ayrı harflerdir ve bu ayrım uyumun kalbidir.",
    "Dört yıl sonra, 12 Temmuz 1932'de Atatürk'ün girişimiyle Türk Dili Tetkik Cemiyeti kuruldu. Kurumun adı 1934'te ve 1936'da değişti; 1936'dan beri Türk Dil Kurumu (TDK) adını taşıyor. Sayfadaki kuralların okul dil bilgisindeki tanımları TDK'nin yazım kurallarından, sözcüklerin gerçek biçimleri ise TDK Güncel Türkçe Sözlük'ün madde başlarından gelir: sözlük “kitap, -bı” yazdığında aslında “ek gelince bu sözcük kitabı olur” der. Sayfa bu küçük ekleri 188 ad ve 48 fiil için tek tek okuyup kuralla karşılaştırıyor.",
    "Kurallar da tarih ister. Dil tarihçisi Zeynep Korkmaz, Türk Dili dergisinin Şubat 2021 sayısındaki yazısında Eski Türkçede küçük ünlü uyumunun bulunmadığını ve birçok sözcüğün sonradan uyuma girdiğini hatırlatır: altun bugün altın, erük bugün erik. Uyuma girmeyen -yor ekinin sırrı da tarihtedir: Eski Türkçedeki yorı- yardımcı fiili zamanla bir eke dönüşmüş, o'sunu da yanında getirmiştir. Yani bugün “istisna” dediğimiz şeylerin çoğu, dilin geçmişinden kalan izlerdir.",
    "Aynı olgunun iki çözümlemesi de vardır ve sayfa ikisini yan yana koyar. Okul dil bilgisi kitap → kitabı der: sondaki p, ünlüden önce b olur (<strong>ünsüz yumuşaması</strong>). Birçok dil bilimci tersini önerir: temel biçim /kitab/'dır, b sözcük sonunda tonsuzlaşıp p olur (<strong>sonda tonsuzlaşma</strong>). İki çözümleme de aynı yüzey biçimlerini üretir ve ikisi de at → atı ile tat → tadı farkını sesten çıkaramaz; bu bilgiyi sözlüğe yazmak zorundadır.",
  ],
  core: [
    {
      heading: "Sekiz ünlü, üç ikili özellik",
      body:
        "Türkçe ünlüleri üç soruyla tanımlanır: dil geride mi önde mi (<strong>kalın–ince</strong>), dudaklar yuvarlak mı (<strong>düz–yuvarlak</strong>), ağız açık mı (<strong>geniş–dar</strong>). Üç evet-hayır sorusu 2 × 2 × 2 = 8 olasılık verir ve yazı dilinin sekiz ünlü harfi bu sekiz köşenin her birine birer tane düşer; sayfadaki küp tam bu yüzden küptür. Bir kenar boyunca yürümek tek bir özelliği değiştirir: a'dan e'ye yalnız kalınlık, a'dan ı'ya yalnız darlık değişir. Zeynep Korkmaz ise Türkiye Türkçesinde dokuzuncu bir ünlü sayar: kapalı e (ė: ėl, yėr, yėmek). Konuşmada canlıdır ama ayrı bir harfi yoktur; alıntılardaki uzun ünlüler de (kâtip, fâni) hesaba katılabilir. Yazı sekiz harfle yetinir.",
      formula: "a = [+kalın, −yuvarlak, −dar] · ü = [−kalın, +yuvarlak, +dar]",
      formulaNote: "Her ünlü üç ikili özelliğin bir bileşimidir; uyum kuralları harflere değil bu özelliklere bakar.",
    },
    {
      heading: "Ünlü uyumu: özellik soldan sağa yayılır",
      body:
        "<strong>Büyük ünlü uyumu</strong> kalınlığın, <strong>küçük ünlü uyumu</strong> yuvarlaklığın sözcük boyunca korunmasıdır. TDK'nin tanımıyla küçük uyum ardışık ünlü çiftlerine bakar: düzden sonra düz; yuvarlaktan sonra ya dar-yuvarlak (u, ü) ya geniş-düz (a, e) gelir. Eklerde bu, özelliklerin son ünlüden kopyalanması demektir. İki seçenekli A eki (a/e) yalnız kalınlığı alır; dört seçenekli I eki (ı/i/u/ü) kalınlığı ve yuvarlaklığı birlikte alır. Dil biliminde buna özellik yayılması denir: ekin ünlüsünde boş bırakılan özellikleri soldaki ünlü doldurur. Uyumlar yerli sözcüklerin eğilimidir; TDK anne, elma, kardeş gibi yerli sözcükleri de istisna sayar.",
      formula: "A = [kalın ← son ünlü, −yuvarlak, −dar] · I = [kalın, yuvarlak ← son ünlü, +dar]",
      formulaNote: "Ok, değerin son ünlüden kopyalandığını gösterir. Darlık kopyalanmaz: ö'den de ü'den de sonra A → e, I → ü gelir.",
    },
    {
      heading: "Ekler kalıptır: -lAr, -DA, -(y)I",
      body:
        "Dil bilgisi kitaplarındaki büyük harfler <strong>arkifonem</strong>dir, yani ortama göre seçilen değişken ses: A = a/e, I = ı/i/u/ü, D = d/t, C = c/ç. -DA bu yüzden dört biçimlidir (evde, odada, sepette, ağaçta), -DIr sekiz (kapıdır, gündür, karpuzdur, kitaptır…). D ve C'yi seçen kural <strong>ünsüz benzeşmesidir</strong>: tonsuz (sert) ç, f, h, k, p, s, ş, t'den sonra ekin ilk ünsüzü de sertleşir. Ayraç içindeki ses yalnız gerektiğinde gelir: ünlüyle biten gövdeye y, n, s <strong>kaynaştırma ünsüzleri</strong> eklenir (araba-y-ı, araba-s-ı), ünsüzle bitene gelmez. 3. kişi iyelikten sonra hâl eki n ile bağlanır: kitab-ı-n-da (zamir n'si). Bazı ekler ise uyuma girmez: TDK'ye göre -gil, -ken, -leyin, -mtırak ve -yor (baklagiller, çalışırken, yürüyor); -DAş bazı sözcüklerde (dindaş, meslektaş); aitlik eki -ki büyük uyuma hiç girmez (yarınki, duvardaki), küçük uyuma da yalnız birkaç sözde uyar (bugünkü, dünkü, öbürkü).",
      formula: "-DIr: {d, t} × {ı, i, u, ü} = 8 biçim",
      formulaNote: "Hangi biçimin geleceğini iki bağımsız kural seçer: ünsüzü benzeşme, ünlüyü uyum.",
    },
    {
      heading: "Gövde de değişir: yumuşama, düşme, daralma, ikizleşme",
      body:
        "Ünlüyle başlayan bir ek gelince gövdenin sonu da hareketlenir. <strong>Ünsüz yumuşaması</strong>: çok heceli adlarda p, ç, t, k → b, c, d, ğ (kitabı, ağacı, çocuğu; n'den sonra k → g: rengi). <strong>Ünlü düşmesi</strong>: son hecedeki dar ünlü düşer (burun → burnu, omuz → omzu); Korkmaz bunu vurgusuz orta hece ünlüsüne bağlar. <strong>Ünlü daralması</strong>: -(I)yor önünde geniş a/e daralır (başla- → başlıyor), de- ve ye- y'li ekten önce di-, yi- olur (diyecek, yiyecek); Korkmaz y'nin daraltıcı etkisini gösterir. <strong>İkizleşme</strong>: Arapçadan gelen bazı sözcüklerde kaynak dildeki çift ünsüz ek gelince geri döner (hak → hakkı, tıp → tıbbı). Bunların hiçbiri sözcüğün sesine bakılarak tam kestirilemez: at → atı, tat → tadı; okul çözümlemesi “yumuşama”, birçok dil bilimci “sonda tonsuzlaşma” der; iki yaklaşım da hangi sözcüğün değiştiğini sözlüğe yazar.",
      formula: "kayıt + -(y)I → kayt- → kayd- → kaydı",
      formulaNote: "Kural sırası önemlidir: önce ünlü düşer, sonra yumuşama yeni sondaki t'ye uygulanır. Sayfadaki motor da bu sırayla çalışır.",
    },
    {
      heading: "Hece: her hece tek ünsüzle başlar",
      body:
        "Türkçe hece tek doruklu, yani tek ünlülüdür. Korkmaz altı hece türü sayar: o, ay, bu, söz, üst, kalk-; kalıp olarak V, VC, CV, CVC, VCC, CVCC. Hece bölmenin kuralı tek cümlede toplanır: ilk heceden sonra her hece tek bir ünsüzle başlar. İki ünlü arasında tek ünsüz varsa sonraki heceye geçer (a-ra-ba), iki ünsüz varsa ayrılır (ör-tü, yır-tık), üç ünsüz varsa son ikisi ayrılır (bu-nalt-mak, kont-rol). Ünsüz kümesiyle başlayan hece Türkçe kalıplarda yoktur; tren gibi alıntılarda (CCVC) konuşmada çoğu kez araya ünlü girer. Korkmaz alıntıların bu kalıba nasıl sokulduğunu gösterir: akl → akıl, kayd → kayıt, station → istasyon. Ek gelince araya giren ünlü yeniden düşer: aklı, kaydı.",
      formula: "(C) V (C) (C)",
      formulaNote: "Ayraçlar isteğe bağlı ünsüzleri gösterir; ünlü her hecede zorunludur ve hece başına en çok bir ünsüz gelir.",
    },
  ],
  lab: {
    intro:
      "<a href='#ikinci-hece-atolyesi'>Belirtme eki gelince hangi sözcük iki hecede kalır?</a> Burun ve oyun sözcüklerini hecele, sonra biçimlerini ek motorunda karşılaştır. Sayfada dört sekme var. <strong>01 · Ünlüler ve hece</strong>'de sekiz ünlü bir küpün köşelerindedir; ünlü düğmeleri, <strong>Kalınlık çevir</strong>, <strong>Yuvarlaklık çevir</strong>, <strong>Darlık çevir</strong> düğmeleri ve <strong>Küme vurgula</strong> menüsüyle gezinilir; altta <strong>Sözcük çözümleyici</strong> yazdığın sözcüğün ünlü çiftlerini, hecelerini ve hece kalıplarını gösterir. <strong>02 · Ek motoru</strong>'nda bir kök seçip ek eklersin; motor sonucu renkli parçalarla, <strong>Heceler</strong>, <strong>Ek sayısı</strong>, <strong>Çalışan ses kuralları</strong>, <strong>Kök bilgisi</strong> okumalarıyla ve <strong>Adım adım gerekçe</strong> listesiyle verir. <strong>Kuralları tek tek kapat</strong> kutularıyla bir kuralı kapatıp onun ne iş yaptığını görebilirsin. <strong>03 · Kural ve istisna</strong> okul kuralını TDK sözlüğündeki gerçek biçimlerle karşılaştırır; <strong>04 · Sına</strong> 20 soruluk bir tahmin oyunudur ve yanlış seçenekleri tek bir kural kapatılınca çıkan biçimlerdir. Deneylerin düzeni hep aynı: biçimi tahmin et, motorda dene, hangi kuralın çalıştığını oku, açıkla.",
    experiments: [
      {
        title: "Ekin ünlüsü neye bakar?",
        predict: "ö'den sonra -lAr'ın A'sı ve -(I)m'in I'sı ne olur? ö'yü ü'ye çevirirsen (yalnız darlık değişir) ek ünlüleri değişir mi?",
        do: "01'de ünlü düğmelerinden <strong>ö</strong>'yü seç ve <strong>Bundan sonra A ekinin ünlüsü</strong> ile <strong>Bundan sonra I ekinin ünlüsü</strong> okumalarına bak. Sonra <strong>Darlık çevir</strong>'e, ardından <strong>Kalınlık çevir</strong>'e bas. Son olarak Sözcük çözümleyici'de <em>kavun</em> ve <em>geliyor</em> hazırlarını dene.",
        observe: "ö için Özellikleri “ince, yuvarlak, geniş”, A → e, I → ü. Darlık çevrilince seçili ünlü ü olur (“ince, yuvarlak, dar”) ama A → e, I → ü aynen kalır. Kalınlık çevrilince u'ya geçilir: A → a, I → u. Çözümleyicide kavun'un a → u çifti büyük uyuma uyar, küçük uyuma uymaz; geliyor'da i → o çifti büyük uyuma uymaz ve durum satırı ilk heceden sonra o bulunduğunu, bunun -yor ekinden ya da alıntıdan geldiğini söyler.",
        explain: "Ek ünlüsü önceki ünlünün darlığını hiç kopyalamaz: A yalnız kalınlığı, I kalınlığı ve yuvarlaklığı alır. Bu yüzden ö ile ü aynı ekleri seçer. Kavun TDK'nin küçük uyum istisnalarındandır; -yor'un o'su ise uyuma girmeyen eklerin en bilinenidir.",
      },
      {
        title: "Saat neden saatler?",
        predict: "saat'in son ünlüsü a, yani kalın. Çokluk eki -lAr hangi biçimde gelmeli?",
        do: "02'de <strong>saatler</strong> hazırına bas; Adım adım gerekçe'yi ve Kök bilgisi'ni oku. Sonra <strong>Sözlük istisnaları (TDK)</strong> kutusunu kapat. Ardından kutuyu yeniden aç ve 03'te süzgeç menüsünden <strong>İnce ek alan alıntılar</strong>'ı seç.",
        observe: "Motor <em>saatler</em> verir; adımlarda “ince ek alan alıntı” görünür, Kök bilgisi “TDK: saat, -ti” der. Sözlük kapatılınca biçim <em>saatlar</em> olur ve durum satırı bunun standart Türkçe olmadığını yazar. 03'teki süzgeç 35 sözcük gösterir (saat, kalp, alkol, rol, gol, dikkat, hakikat, santral…) ve durum satırı sözlüksüz kuralın bunların hiçbirinde tutmadığını yazar: %0.",
        explain: "Bu Arapça ve Fransızca kökenli sözcüklerin son ünsüzü ince söylenir (ince l, ince t gibi), ek de ona uyar. TDK yazım kuralları saate, alkolü, hakikati örneklerini verir. Kural yazıya bakar; söyleyiş yazıda görünmediği için bu bilgiyi yalnız sözlük taşıyabilir.",
      },
      {
        title: "başla- + -(I)yor: a nereye gitti?",
        predict: "Gövde ünlüyle bittiğine göre ekin ilk ünlüsü düşer: “başlayor” mu beklersin?",
        do: "02'de <strong>başlıyor</strong> hazırına bas, sonra <strong>Ünlü daralması</strong> kutusunu kapat. Kutuyu açıp kökü <em>oyna</em> yap (Sözcük türü: Fiil, Şimdiki zaman). Son olarak <strong>diyecek</strong> hazırını dene.",
        observe: "Kurallar açıkken <em>başlıyor</em>, Çalışan ses kuralları “ünlü daralması”. Kutu kapalıyken <em>başlayor</em>. oyna- için <em>oynuyor</em>: a düşünce son ünlü o kalır, I → u olur. diyecek'te iki adım görülür: de- → diy- daralması ve y kaynaştırması.",
        explain: "-(I)yor'un dar ünlüsü gövdenin geniş ünlüsünün yerini alır; yeni ünlü ise kalan son ünlüye uyar. Korkmaz bu daralmayı y'nin daraltıcı etkisine bağlar: başlıyor, bekliyor, yiyecek. Olumsuzlukta da aynısı olur: gel-me-yor değil gelmiyor.",
      },
      {
        title: "Okul kuralı sözlükte ne kadar tutuyor?",
        predict: "“Çok heceli adlarda sondaki p, ç, t, k yumuşar, tek heceliler yumuşamaz.” Sence bu kural dört harfte de aynı ölçüde tutar mı?",
        do: "03'teki dört karta ve harf tablosuna bak. Süzgeç menüsünden önce <strong>Tek heceli, p/ç/t/k ile biten</strong>'i, sonra <strong>Yalnız kuralın tutmadıkları</strong>'nı seç.",
        observe: "Çok heceli p/ç/t/k/g: 51 / 79 · %64,6. Tek heceli “yumuşamaz”: 21 / 46 · %45,7. Harf tablosunda çok hecelilerde p %93,3, ç %100, k %75, g %100, ama t yalnız 9 / 31 (%29): millet, devlet, sanat, hayat, bulut, bilet yumuşamaz; kanat, yoğurt, umut, kâğıt yumuşar. Tek hecelilerde uç → ucu, kap → kabı, tat → tadı, kurt → kurdu yumuşar; at, ot, süt, saç, top yumuşamaz. Tek heceli süzgeci 46 satır gösterir; “Yalnız kuralın tutmadıkları” 187 addan 108'ini listeler.",
        explain: "Kural bir eğilimdir ve harfler arasında eşit dağılmaz. Ama dikkat: liste rastgele değil, istisnaları göstermek için seçildi; sayfa da bunu açıkça yazar. Yüzdeler Türkçenin geneli için bir tahmin değildir, yalnız bu sözcüklerde kuralın sözlükle ne kadar örtüştüğünü söyler.",
      },
    ],
  },
  wow: [
    {
      title: "-yor bir zamanlar fiildi",
      body:
        "Korkmaz'a göre şimdiki zaman eki -yor Eski Türkçedeki yorı- yardımcı fiilinden, ek-fiil -DIr ise tur- fiilinden gelir; ikisi de zamanla eke dönüşmüştür. -yor'un o'sunun uyuma hiç girmemesi (geliyor, yürüyor) bu yüzden şaşırtıcı değil: o ünlü bir eke değil, bir zamanlar bağımsız bir sözcüğe aitti.",
    },
    {
      title: "Eski Türkçede küçük uyum yoktu",
      body:
        "Bugün kuralın parçası saydığımız düz–yuvarlak uyumu Eski Türkçede bulunmuyordu. Korkmaz'ın örnekleri: altun > altın, erük > erik, azuk > azık, içkü > içki. Alıntılar da aynı yoldan geçti: Farsça çarşu > çarşı, Arapça sanduk > sandık. Uyum bir yasa olarak doğmadı; sözcükler yüzyıllar içinde ona doğru aşındı.",
    },
    {
      title: "akıl'ın ı'sı ödünçtür",
      body:
        "Korkmaz'a göre Türkçe heceler tek dorukludur; Arapça akl, kayd, emr gibi sonu iki ünsüzle biten “çift doruklu” sözler Türkçede araya ünlü alarak akıl, kayıt, emir oldu. Başta ünsüz kümesi olan alıntılar da aynı yoldan geçti: Fransızca station > istasyon. Ek gelince bu ünlü geri çekilir: aklı, kaydı. TDK sözlüğü bunu “akıl, -klı” ve “kayıt, -ydı” diye yazar; sayfadaki motorda kayıt'ın önce ünlüsü düşer, sonra yeni sondaki t yumuşar.",
    },
  ],
  worked: {
    title: "Bir sözcüğü adım adım türetmek: ağaçlığından",
    prompt:
      "ağaç köküne sırasıyla -lIk yapım eki, 3. tekil iyelik -(s)I ve ayrılma hâli -DAn ekle. Her arkifonemin hangi kuralla seçildiğini göster, sonucu hecele ve hece kalıplarını yaz. Sonra 03'teki tabloda çok heceli -t'lileri dışarıda bırakınca kuralın tutma oranının nasıl değiştiğini hesapla.",
    steps: [
      "-lIk: I'yı seçen son ünlüdür; ağaç'ın son ünlüsü a, yani kalın ve düz, öyleyse I → ı: ağaçlık. l tonlu bir ünsüz olduğu için benzeşme yok (karşılaştır: ağaç + -DA → ağaçta, çünkü ç serttir).",
      "-(s)I: gövde artık ünsüzle (k) bittiği için kaynaştırma s gelmez; ek ünlüyle başladığı için -lık'ın k'si ğ'ye yumuşar (motor bunu “ekin kendi özelliği” diye yazar: -lIk ekinin k'si her zaman yumuşar); I → ı: ağaçlığı.",
      "-DAn: 3. kişi iyelikten sonra hâl eki zamir n'siyle bağlanır, -DAn → -nDAn. n tonludur, D → d; son ünlü ı kalın, A → a: ağaçlığından. Sayfada Kök “ağaç”, Yapım eki -lIk, İyelik eki 3. tekil, Hâl eki Ayrılma seçince aynı biçim çıkar; Ek sayısı 3, Heceler a-ğaç-lı-ğın-dan.",
      "Hece kalıpları: a (V), ğaç (CVC), lı (CV), ğın (CVC), dan (CVC); hepsi Türkçenin altı kalıbından. Ünsüz yumuşaması kutusunu kapatırsan motor <em>ağaçlıkından</em> üretir: bu kural tam olarak k → ğ değişimini yapıyordu.",
      "Oran hesabı: 03'te çok heceli p/ç/t/k/g kartı 51 / 79 · %64,6 gösterir; t satırı 9 / 31. t'lileri çıkarınca (51 − 9) / (79 − 31) = 42 / 48 = 0,875, yani %87,5. Bu sayıyı sayfa göstermez, tablodan biz hesapladık; aynı uyarıyla: liste istisnaları göstermek için seçildi.",
    ],
    result:
      "Son biçim “ağaçlığından”dır. “Ağaçlık” ile “ağaçlığı”nı yan yana okuyunca değişen ünsüzün kökteki ç değil, -lık ekinin sonundaki k olduğu görülür. Tabloda çok heceli t sonluları çıkarınca yumuşayanların oranı 42/48’e (%87,5) yükselir. Bu oran, seçilmiş sözcük listesine aittir.",
  },
  misconceptions: [
    {
      myth: "Ünlü uyumuna uymayan her sözcük yabancıdır.",
      truth:
        "TDK, büyük ünlü uyumuna aykırı yerli sözcükler sayar: anne, elma, kardeş, şişman, hangi, inanmak. Küçük uyumda da kavun, yağmur, çamur gibi yerli istisnalar vardır. Uyum yerli sözcüklerin güçlü bir eğilimidir, bir köken testi değildir.",
    },
    {
      myth: "Tek heceli sözcükler yumuşamaz; çok heceliler hep yumuşar.",
      truth:
        "Sayfadaki listede tek hecelilerin “yumuşamaz” kuralı yalnız 21 / 46 sözcükte tutar: uç → ucu, kap → kabı, tat → tadı, kurt → kurdu. Çok heceli -t'lilerin çoğu ise yumuşamaz: milleti, devleti, hayatı. Hangi sözcüğün yumuşadığını sözlük belirler.",
    },
    {
      myth: "Yumuşamanın doğru bir tek açıklaması vardır.",
      truth:
        "Okul dil bilgisi p'nin b'ye döndüğünü söyler; birçok dil bilimci temel biçimi /kitab/ sayıp sonda tonsuzlaşmadan söz eder. İki çözümleme aynı biçimleri üretir ve ikisi de at/tat farkını sözlüğe yazar. Hangisinin seçileceği betimlemenin amacına bağlıdır; sayfa okul anlatımını izler.",
    },
    {
      myth: "-yor'un o'su da uyumun sonucudur.",
      truth:
        "-(I)yor'un yalnız ilk ünlüsü uyar (geliyor, gülüyor, kalıyor, buluyor); o hiç değişmez. TDK -yor'u uyuma girmeyen ekler arasında sayar; Korkmaz o'nun Eski Türkçe yorı- fiilinden geldiğini gösterir. Ondan sonraki ekler ise yine o'ya uyar: geliyor-um.",
    },
  ],
  glossary: [
    { term: "Arkifonem", definition: "Bir ekte ortama göre değişen ses birimi; büyük harfle yazılır: A = a/e, I = ı/i/u/ü, D = d/t, C = c/ç." },
    { term: "Büyük ünlü uyumu", definition: "Sözcükte kalın ünlülerden sonra kalın, ince ünlülerden sonra ince ünlü gelmesi; dil biliminde damak uyumu (backness harmony)." },
    { term: "Küçük ünlü uyumu", definition: "Düz ünlüden sonra düz, yuvarlak ünlüden sonra dar-yuvarlak ya da geniş-düz ünlü gelmesi; dil biliminde dudak uyumu (rounding harmony)." },
    { term: "Ünsüz benzeşmesi", definition: "Tonsuz ünsüzden sonra ekin ilk ünsüzünün de tonsuzlaşması: ağaç-ta, kitap-çı (voicing assimilation)." },
    { term: "Ünsüz yumuşaması", definition: "Sondaki p, ç, t, k'nin ünlüyle başlayan ekten önce b, c, d, ğ/g olması; dil bilimindeki karşı çözümlemesi sonda tonsuzlaşmadır (final devoicing)." },
    { term: "Kaynaştırma ünsüzü", definition: "İki ünlünün yan yana gelmesini önlemek için araya giren y, n, s: araba-y-ı, araba-s-ı (buffer consonant)." },
    { term: "Ünlü düşmesi", definition: "Ünlüyle başlayan ek gelince gövdenin son hecesindeki dar ünlünün düşmesi: burun → burnu (syncope)." },
    { term: "Ünlü daralması", definition: "Geniş a/e'nin y'li ya da -(I)yor ekinden önce dar ünlüye dönmesi: başlıyor, diyecek (vowel raising)." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Dil bilimi ya da Türk dili ve edebiyatı bölümlerinde bu konu iki derse bölünür: <strong>Ses Bilgisi</strong> (fonetik ve fonoloji) sesleri özelliklerine ayırır, kuralları özellik değişimleri olarak yazar; <strong>Biçim Bilgisi</strong> (morfoloji) eklerin sırasını ve biçimlerini inceler. Lisans düzeyinde aynı olgu farklı kuramlarla yazılır: kural sıralı türetme (bu sayfadaki motor gibi), özelliklerin ayrı bir katmanda yayıldığı özerk bölümsel (autosegmental) gösterim ya da kısıtlar arasındaki önceliğe dayanan yaklaşımlar. Sonda tonsuzlaşma ile yumuşama tartışması burada bir alıştırma değil, temel biçimin ne olduğu sorusunun ders kitabı örneğidir.",
      "<strong>Türk Dili Tarihi</strong> dersleri ise kuralların nereden geldiğini sorar: Eski Türkçeden bugüne uyumun yayılması, -yor gibi eklerin fiillerden doğması, alıntıların hece kalıbına uydurulması. Bilgisayar tarafında Türkçe biçim bilgisi, ekleri sırayla ekleyen ve her adımda sesi seçen sonlu durumlu makinelerle modellenir; yazım denetleyicileri ve kök bulucular bu yolla çalışır. Sayfadaki motorun sözlüksüz kuralla sözlük arasındaki gerilimi, her gerçek dil işleme sisteminin de gerilimidir.",
    ],
    topics: ["Fonoloji ve ayırıcı özellikler", "Morfoloji ve ek sıralaması", "Sonda tonsuzlaşma ve temel biçim", "Kural sırası ve türetme", "Türk dili tarihi", "Sonlu durumlu biçim çözümleme"],
  },
  quiz: [
    {
      question: "Uydurma bir ad düşün: <em>börkül</em>. Çokluk ve bulunma eki eklenince ne olur?",
      options: ["börküllerde", "börküllarda", "börküllerda", "börküllürde"],
      answer: 0,
      explanation: "Sözcük uydurma olsa da kurallar çalışır: son ünlü ü ince olduğu için A → e (iki ek de: -ler, -de); A yuvarlaklığı kopyalamaz, bu yüzden “-lür” olmaz. l tonlu olduğu için D → d. Sayfanın ek motoruna börkül yazarsan aynı biçimi verir ve kökün sözlükte olmadığını, biçimin kural tahmini olduğunu söyler.",
    },
    {
      question: "oyna- + -(I)yor neden “oynuyor” olur da “oynıyor” olmaz?",
      options: [
        "-yor'un o'su önceki ünlüyü yuvarlaklaştırır",
        "Gövdenin a'sı düşünce son ünlü o kalır; I, kalın ve yuvarlak o'ya uyup u olur",
        "-(I)yor önünde a her zaman u olur",
        "oynamak bir istisnadır ve sözlükten gelir",
      ],
      answer: 1,
      explanation: "Daralma kuralı gövdenin sonundaki geniş a'yı atar ve yerine ekin dar ünlüsü gelir; bu dar ünlü artık oyn- gövdesindeki son ünlüye, o'ya bakar: kalın ve yuvarlak, öyleyse u. başla- → başlıyor'da kalan son ünlü a olduğu için ı gelir. Motor iki örnekte de aynı iki adımı yazar.",
    },
    {
      question: "03'te çok heceli -t'liler için “9 / 31 · %29” yazıyor. Bundan hangi sonuç çıkar?",
      options: [
        "Türkçede çok heceli -t'li adların yaklaşık %29'u yumuşar",
        "Bu listede okul kuralı -t'li çok hecelilerin 9'unda TDK biçimini verdi; liste istisnaları göstermek için seçildiğinden oran Türkçenin geneli için tahmin değildir",
        "Kural yanlıştır, okullarda öğretilmemelidir",
        "t harfi hiçbir zaman yumuşamaz",
      ],
      answer: 1,
      explanation: "Bir oranı yorumlamadan önce örneklemin nasıl seçildiğine bakmak gerekir. Bu liste rastgele değildir; sayfa da bunu açıkça söyler. Doğru okuma şudur: kural bu sözcüklerde t'de p, ç, k'ye göre çok daha sık şaşıyor (kanat → kanadı ama millet → milleti). Tabloyu kökene göre okuyunca bir desen de çıkar: listedeki 18 Arapça kökenli -t'li addan yalnız ikisi (murat, kayıt) değişir, Farsça kökenli altı addan beşi (kâğıt, kilit, ümit…) yumuşar. Bu bir kanıt değil, sözlükle sınanacak bir varsayımdır.",
    },
  ],
  next: [
    { href: "zipf-yasasi-ve-dil-istatistigi.html", title: "Zipf Yasası ve Dil İstatistiği: Sıklık, Sıra, Heaps ve Maymun Metni", why: "Sesten sözcüğe: kamu malı Türkçe ve İngilizce metinlerde sözcük sıklıklarını say, Zipf ve Heaps yasalarını ölç ve rastgele yazan bir maymunla karşılaştır." },
    { href: "sozdizimi-ve-dilbilgisi.html", title: "Söz Dizimi ve Dil Bilgisi: Biçimbirim, Öbek, Ağaç ve Sözcük Dizimi", why: "Seslerden yapıya: sözcükleri biçimbirimlere ayırır, eklerin sırasını sınar, öbek ağaçları kurarsın; ünlü uyumunun ürettiği ek biçimleri orada yeniden karşına çıkar." },
    { href: "etimoloji-ve-dil-aileleri.html", title: "Etimoloji ve Dil Aileleri: Ses Denklikleri, Soy Ağaçları, Alıntılar", why: "Ses kurallarının tarihine bak: düzenli ses denklikleriyle dil akrabalığını sına, alıntı sözcüklerin Türkçeye nasıl uyduğunu gör." },
    { href: "aruz-ve-hece-olcusu.html", title: "Aruz ve Hece Ölçüsü: Türk Şiirinde Vezin ve Taktî", why: "Hece yapısını şiire taşı: açık ve kapalı heceyi tart, bir dizeyi aruz kalıbına yerleştir, hece ölçüsünde durağı bul." },
  ],
  sources: [
    { title: "TDK · Büyük Ünlü Uyumu", url: "https://www.tdk.gov.tr/icerik/yazim-kurallari/buyuk-unlu-uyumu/", note: "Kuralın TDK tanımı, uyuma aykırı yerli sözcükler (anne, elma, kardeş), uyuma girmeyen ekler (-gil, -ken, -leyin, -mtırak, -yor) ve ince ek alan alıntılar (saate, alkolü, hakikati)." },
    { title: "Zeynep Korkmaz · Türkiye Türkçesinin Ses Bilgisi Üzerine Notlar-2", url: "https://www.tdk.gov.tr/wp-content/uploads/2021/02/Zeynep-Korkmaz-_-TR-T%C3%9CRK%C3%87ES%C4%B0N%C4%B0N-SES-B%C4%B0LG%C4%B0S%C4%B0-%C3%9CZER%C4%B0NE-NOTLAR-2-13.pdf", note: "Türk Dili, Şubat 2021: ünlülerin sınıflaması ve kapalı e, ünlü daralması (başlıyor, yiyecek), ünlü düşmesi (burnu, omzu), Eski Türkçeden bugüne ses değişimleri, -yor ve -DIr'in kökeni, hece türleri." },
    { title: "Wikipedia · Turkish phonology", url: "https://en.wikipedia.org/wiki/Turkish_phonology", note: "Sekiz ünlünün üç özellikle tablosu, sözcük sonunda tonlu ünsüz bulunmaması, ince ek alan alıntılar (saate, role) ve uyuma girmeyen -iyor, -ken, -ki (İngilizce)." },
    { title: "Wikipedia · Turkish alphabet", url: "https://en.wikipedia.org/wiki/Turkish_alphabet", note: "1 Kasım 1928 tarihli 1353 sayılı kanun, 29 harf ve sekiz ünlü harfi, ı ile i'nin ayrı harfler olması (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
