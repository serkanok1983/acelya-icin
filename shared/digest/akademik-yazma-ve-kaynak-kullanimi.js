window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["akademik-yazma-ve-kaynak-kullanimi"] = {
  slug: "akademik-yazma-ve-kaynak-kullanimi",
  title: "Akademik Yazma: İddia, Kanıt, Alıntı ve Atıf",
  field: "Dil ve Edebiyat",
  level: "Lise",
  minutes: 35,
  tagline:
    "Akademik metin, izi sürülebilir bir yanıttır. Paragrafları sırala, kaynakları tart, açımlamanı kaynakla sözcük sözcük karşılaştır, aynı kaydı APA, Chicago ve İSNAD biçiminde yaz.",
  hook:
    "Ömer Seyfettin'in “Diyet” öyküsünden 35 sözcüklük bir paragraf al, beş sözcüğünü eş anlamlısıyla değiştir, sonuna da kaynağı ekle. Kendi cümlen oldu mu? Sayfa saymaya başlayınca cevap çıkar: üç sözcüklük dizilerin %58'i hâlâ kaynaktakiyle aynı, en uzun ortak dizi 11 sözcük. Sözcükleri değiştirmek, cümleyi değiştirmek değildir.",
  predict: "Tırnak içinde kalan sözler ustanın yalnız çalıştığını da söylemene yetecek mi?",
  transfer: {
    prompt: "Bir yazıda “Yeni park açılınca mahalle canlandı” diyorsun. Elindeki tek kayıt, açılış günü parka giren 420 kişi. Hangi iddiayı savunabilirsin?",
    answer: "Sayaç o günkü giriş sayısını destekler. Mahalledeki bir değişimden söz etmek için açılıştan önceki ve sonraki benzer günlerde yaya trafiğini karşılaştırman gerekir. Üstelik bir kişi parka birkaç kez girmiş olabilir."
  },
  bigIdea:
    "Akademik yazının üç sözü vardır: ne savunduğunu söylersin (<strong>tez</strong>), neden inandığını gösterirsin (<strong>gerekçe ve kanıt</strong>), okurun denetleyebilmesi için her ödünç bilginin ve her ödünç cümlenin izini bırakırsın (<strong>atıf</strong> ve <strong>tırnak</strong>); biçim kuralları bu sözlerin araçlarıdır.",
  story: [
    "Başkasının sözünü kendininmiş gibi sunmanın adı, Roma'dan gelen bir benzetmedir. Latince <em>plagiarius</em> “adam kaçıran” demekti; birinci yüzyılda şair Martialis, bir başka şairin dizelerini “kaçırdığından” yakınırken sözcüğü ilk kez yazınsal hırsızlık için kullandı. İngilizceye <em>plagiary</em> biçimiyle 1601'de oyun yazarı Ben Jonson soktu; <em>plagiarism</em> sözcüğü 1620 dolaylarında girdi. Türkçedeki <strong>intihal</strong> de aynı suçlamayı taşır: eser ya da sözü kendine mal etmek.",
    "Bugün kullandığımız atıf biçimlerinin bazıları yayınevlerinin kendi çalışanları için hazırladığı kılavuzlardan gelişti. Chicago Üniversitesi Yayınevi 1906'da kendi dizgicileri için bir kurallar derlemesi yayımladı: <em>Manual of Style</em>. Bu kitap büyüdü, yüzyıl boyunca baskıdan baskıya geçti ve 2024'te 18. baskısına ulaştı. Amerikan Psikoloji Derneği'nin (APA) bir kurulu 1929'da <em>Psychological Bulletin</em>'de yedi sayfalık bir yazar kılavuzu yayımladı; ilk <em>Publication Manual</em> 1952'de aynı derginin eki olarak çıktı. Bugün kullanılan 7. baskı Ekim 2019'da yayımlandı.",
    "Atıflar bir süre sonra kendi başına bir veri oldu. Eugene Garfield 15 Temmuz 1955'te <em>Science</em> dergisindeki makalesinde, bir çalışmayı ona atıf yapan sonraki çalışmalarla bağlayan bir dizin önerdi; bu fikir 1964'te Science Citation Index olarak yayımlandı. Böylece atıf, okura “git, bak” demenin yanı sıra bilim insanlarının birbirini nasıl izlediğini gösteren bir ağa dönüştü.",
    "Türkiye'de geliştirilen <strong>İSNAD</strong> atıf sisteminin hikâyesi kısa ve belgeli: Sivas Cumhuriyet Üniversitesi'nde bir ilahiyat atıf dizini projesi kapsamında 24 Ekim 2017'de çalışmaya başlandı, 1. edisyon 12 Mart 2018'de, 2. edisyon Aralık 2019'da yayımlandı. Sistemin kendi sitesine göre Haziran 2026 itibarıyla 186 hakemli dergi ve 64 üniversite enstitüsü İSNAD kullanıyor. Hem dipnotlu hem metin içi biçimi vardır; sayfanın atıf biçimlendiricisindeki İSNAD kalıpları bu kılavuzun resmî örnekleriyle birebir sınanmıştır.",
  ],
  core: [
    {
      heading: "Tez: itiraz edilebilir bir yanıt",
      body:
        "Bir deneme, ödev ya da makale, uzunluğu ne olursa olsun aynı iskelete dayanır: bir <strong>soru</strong>, ona verilen tek cümlelik yanıt olan <strong>tez</strong>, her biri kendi paragrafını hak eden <strong>gerekçeler</strong> ve onları destekleyen <strong>kanıt</strong>, makul bir okurun en güçlü itirazı (<strong>karşı görüş</strong>), itirazın tezi neden devirmediğini gösteren <strong>yanıt</strong> ve tezi sınırlarıyla yeniden söyleyen <strong>sonuç</strong>. İyi bir tez belirli, sınırlı ve tartışılabilir olmalıdır. “Türkiye'de pek çok lise var” bir olgudur, tartışılacak bir şey bırakmaz; “Bu yazıda kaynak göstermeyi anlatacağım” bir duyurudur; “Teknoloji hayatımızı etkiler” o kadar geniştir ki çürütülemez. Tezini sınamak için şu soruyu sor: Hangi örnek veya kanıt, makul bir okurun bu iddiaya itiraz etmesini sağlayabilir?",
    },
    {
      heading: "Kaynak türü bir ilişkidir",
      body:
        "<strong>Birincil kaynak</strong> incelediğin şeyin kendisidir: bir öykünün metni, bir deneyin ilk raporu, bir dönemin gazetesi. <strong>İkincil kaynak</strong> birincil malzemeyi yorumlar ya da çözümler; <strong>üçüncül kaynak</strong> (ansiklopedi, ders kitabı, sözlük) başka çalışmaları derler. Bu sınıflar belgenin değil, belge ile senin sorun arasındaki ilişkinin adıdır: ansiklopedilerin tarihini araştırıyorsan bir ansiklopedi birincil kaynağındır. Bir kaynağı tartarken beş soru sorulur: yazar kim, tarih ne, nerede ve hangi denetimden geçerek yayımlandı, kanıtı ne, yazarın sonuçta bir çıkarı var mı? Bu bir puan cetveli değildir. Zayıf bir ölçüt kaynağı çöpe atmaz, nasıl kullanılacağını değiştirir: bir haber ipucu olur, bir ön baskı çekinceyle aktarılır.",
    },
    {
      heading: "Alıntı, açımlama, özet: üç ayrı söz",
      body:
        "<strong>Doğrudan alıntı</strong> sözcükleri aynen, tırnak içinde, kaynak ve sayfa numarasıyla verir; sözcüklerin kendisi önemliyse kullanılır. <strong>Açımlama</strong> (parafraz) kaynağın anlamını aşağı yukarı aynı uzunlukta ama senin dilinle ve senin cümle yapınla aktarır. <strong>Özet</strong> ana fikri çok daha kısa söyler. Üçünde de kaynak gösterilir; fark, neyin ödünç alındığıdır. Kaynak gösterimi “bilgi buradan” der, tırnak “sözcükler de buradan” der: ikisi ayrı sözlerdir ve biri ötekinin yerini tutmaz. Uzun alıntı tırnaksız, girintili ayrı bir paragraf olur: APA 7'de kırk ve daha fazla sözcük, İSNAD 2'de üç satırı (kırk sözcüğü) aşan alıntılar. Açımlamanın en güvenli yolu basittir: kaynağı oku, kapat, anladığını yaz, sonra karşılaştır.",
    },
    {
      heading: "Örtüşmeyi saymak: n-gram oranları",
      body:
        "Sayfa iki metni sözcük dizilerine böler. Metnin <strong>üçlü dizileri</strong> (art arda gelen üç sözcük) içinde kaynakta da geçenlerin oranı, cümle yapısının ne kadar korunduğunu ölçer; ikili diziler ve tek tek içerik sözcükleri (durak sözcükler ve sayılar hariç) daha gevşek ölçülerdir. n sözcüklük bir metinde n − 2 üçlü vardır ve her sözcük en çok üç üçlüye girer; bu yüzden tek bir eş anlamlı değiştirme en çok üç üçlüyü bozar. 35 sözcükte beş değiştirme, 33 üçlünün en az 18'ini sağlam bırakır. Sayfanın öğretim eşikleri: üçlülerin %15'i ya da dört sözcüklük ortak dizi “yamalı”, %90'ı ya da metnin dörtte üçünü kaplayan sekiz sözcüklük dizi “kopya”. Uzun ortak dizi olmasa da içerik sözcüklerinin %60'ı ve ikililerin %25'i birlikte kaynaktansa ölçüt yine yamalı yazımdan şüphelenir ve bu kez nedenini ayrıca söyler: sözcükler ve ikili kalıplar kümelenmiştir. Ölçüt kabadır: anlamı, kaynağın doğru anlaşılıp anlaşılmadığını, başka metinlerle benzerliği bilemez; bir intihal dedektörü değildir. Eklemeli Türkçede “dükkânında” ile “dükkânını” ayrı sözcük sayılır; “ilk beş harf” seçeneği bunu kabaca giderir.",
      formula: "üçlü oranı = ortak üçlü sayısı ÷ (n − 2)",
      formulaNote: "n: senin metnindeki (tırnak dışı) sözcük sayısı. Tırnak içi parçalar ölçüden çıkarılır ve kaynakta birebir dizi olarak aranır.",
    },
    {
      heading: "Atıf sistemleri: iki aile, üç biçim",
      body:
        "<strong>Yazar–tarih</strong> sistemlerinde (APA 7, Chicago yazar–tarih, İSNAD metin içi) metinde ayraç içinde soyadı ve yıl, sonda alfabetik bir kaynakça bulunur. <strong>Dipnotlu</strong> sistemlerde (Chicago notlar ve kaynakça, İSNAD dipnotlu) üst simge numaraları sayfa altındaki notlara gider; tarih, edebiyat, hukuk ve ilahiyatta yaygındır. Aynı kayıt üç sistemde küçük ama sistemli farklarla yazılır: iki yazar APA'da “&amp;”, Chicago'da “and”, İSNAD'da uzun çizgiyle (“–”) bağlanır; üç ve daha fazla yazarda metin içinde APA ve Chicago “et al.”, İSNAD “vd.” der (Chicago bunu notlarda da 2024'teki 18. baskıdan beri böyle yapar; kaynakçada altı yazara kadar hepsini yazar); APA sayfanın önüne “p.” koyar, Chicago ve İSNAD koymaz; İSNAD cilt ve sayıyı “12/3” diye yazar. İSNAD kalıpları kılavuzun resmî örnekleriyle birebir sınandı. APA ve Chicago kılavuzlarının örnek sayfaları ücretli ya da korumalı olduğu için bu iki sistemin kalıpları Purdue OWL ve iki üniversite kütüphanesi rehberiyle karşılaştırıldı; sayfa bunu ve sınırlarını açıkça yazar. Biçimlendirici bir yardımcıdır, yetke değildir: hangi sistemi kullanacağını dergi, bölüm ya da öğretmen belirler.",
      formula: "(Aksoy &amp; Yalın, 2019, p. 220) · (Aksoy and Yalın 2019, 220) · (Aksoy – Yalın, 2019, 220)",
      formulaNote: "Aynı uydurma makale için APA, Chicago yazar–tarih ve İSNAD metin içi atıf; sayfanın 05 sekmesindeki varsayılan kayıt.",
    },
  ],
  lab: {
    intro:
      "<a href='#mansetten-bulguya-atolyesi'>Bu manşet araştırma özetine girer mi?</a> Bir haberi iki caddenin kaza kayıtlarıyla karşılaştır. Kendi bulgu cümleni yazıp kaydettikten sonra örnek cümleyle yan yana oku. <strong>01 · Metnin yapısı</strong> karışık paragrafları ↑ ve ↓ düğmeleriyle sıralatır ve tez cümlelerini sınar. <strong>02 · Kanıt ve kaynak</strong> kaynak türlerini sorar ve uydurma bir iddia için dört uydurma kaynağı beş ölçütle tartmanı ister. <strong>03 · Alıntı ve açımlama</strong> metnini kamu malı bir kaynakla (Ömer Seyfettin, Ahmet Haşim) sözcük dizileri düzeyinde karşılaştırır. <strong>04 · İntihal ve sık hatalar</strong> senaryolar ve yanlış örnekler gösterir, <strong>05 · Atıf biçimlendirici</strong> bir kaydı APA, Chicago ve İSNAD biçimine çevirir, <strong>06 · Alıştırma</strong> dört düzeyde tohumlu sorular üretir. Her sekmenin kendi sıfırlama düğmesi var. Atölyedeki özet cümlen bu tarayıcıda saklanır.",
    experiments: [
      {
        title: "Beş eş anlamlı, bir yamalı paragraf",
        predict: "Kaynak paragrafın beş sözcüğünü eş anlamlısıyla değiştirip sonuna atıf eklersen, üç sözcüklük dizilerin yüzde kaçı kaynakla ortak kalır? Ölçüt bunu açımlama sayar mı?",
        do: "03 sekmesinde Kaynak metin olarak <strong>Ömer Seyfettin, “Diyet”</strong> seçiliyken <strong>Yamalı yazım örneği</strong>'ne bas. Sonra sırayla <strong>İyi açımlama örneği</strong> ve <strong>Tırnaksız kopya</strong>'yı yükleyip Örtüşme kutularını karşılaştır.",
        observe: "Yamalı: İçerik sözcükleri <strong>%80</strong>, İkili diziler %68, Üçlü diziler <strong>%58</strong>, En uzun ortak dizi <strong>11 sözcük</strong>; karar “Yamalı yazım (patchwriting) şüphesi”, ortak üçlüler iki metinde kırmızı. İyi açımlama: %17, %3, %0, 2 sözcük, “açımlamaya benziyor”. Tırnaksız kopya: üçü de %100, 35 sözcük, “tırnaksız aynen aktarım”.",
        explain: "Her değiştirilen sözcük en çok üç üçlüyü bozar; cümlenin iskeleti yerinde durdukça ortak diziler de durur. İyi açımlama ise cümleyi baştan kurduğu için ortak üçlü bırakmaz. Atıf eklemek yamalı yazımı düzeltmez: kaynak gösterilmiş ama sözcük dizileri hâlâ ödünçtür.",
      },
      {
        title: "Tek doğru sıra yok, kurallar var",
        predict: "Yedi paragraflık deneme için kaç sıra kabul edilir? Karşı görüşü ve yanıtını iki gerekçenin arasına taşırsan deneme bozulur mu?",
        do: "01 sekmesinde Görev “Kısa deneme: paragrafları sırala” iken önce açılıştaki karışık sırayla <strong>Sırayı denetle</strong>'ye bas. Sonra <strong>Bir doğru sıra göster</strong>, ardından Karşı görüş ve Karşı görüşe yanıt paragraflarını ↑ ile İkinci gerekçenin üstüne taşı. Son olarak İkinci gerekçeyi bu ikisinin arasına sok.",
        observe: "Geçerli sıra sayısı <strong>3</strong>. Açılış sırası “5 / 8” kural bozar. Doğru sıra “0 / 8” ve “Tamam” verir. Karşı görüş ve yanıt gerekçelerin arasındayken de “0 / 8”. Yanıtı itirazdan ayırınca “1 / 8”: “Yanıt, itirazın hemen ardından gelmeli…”",
        explain: "Sayfa ezberlenmiş bir sırayı değil, metnin kendi göndermelerinden çıkan kuralları denetler: “İkinci gerekçe” birincinin önce geldiğini, “Bu itiraz” itirazın hemen önde durduğunu varsayar. Yedi parçanın 7! = 5040 dizilişinden yalnız üçü bütün kuralları sağlar.",
      },
      {
        title: "Kaynağı tart, cetvel değil soru listesi",
        predict: "Uydurma iddia: Örnek ilçede ayrı bisiklet yolundan sonra kazalar azaldı. Belediye başkanına dayanan bir gazete haberi beş ölçütün kaçında güçlüdür?",
        do: "02 sekmesinde Kaynak menüsünden <strong>Kaynak 3: Bisiklet yolu kazaları yarıya indirdi</strong>'yi seç, beş ölçütün hepsini “güçlü” işaretle ve <strong>Değerlendirmemi karşılaştır</strong>'a bas.",
        observe: "İşaretlediğin ölçüt <strong>5 / 5</strong>, gerekçeli değerlendirmeyle uyuşan yalnız <strong>1 / 5</strong> (tarih). Tabloya göre yazar ve yayın yeri belirsiz, kanıt ve çıkar zayıf; genel yorum “İkincil bir aktarım…”, sayının asıl kaynağını bulmanı ister.",
        explain: "Güncel olmak güvenilir olmak değildir. Muhabir aktarıcıdır, sayının hangi kayda dayandığı yazmaz ve projeyi yapan yönetimin başarı göstermekte çıkarı vardır. Bu, haberin yanlış olduğu anlamına gelmez: haber bir ipucudur, kanıt kaza kayıtlarında aranır.",
      },
      {
        title: "Aynı makale, beş biçim",
        predict: "Bir makaleye üçüncü bir yazar eklenince ayraç içi atıf APA'da ve İSNAD'da nasıl değişir? Sayfa aralığının çizgisi hepsinde aynı mı?",
        do: "05 sekmesinde varsayılan <strong>Makale, iki yazar, DOI</strong> kaydının çıktılarını oku. Sonra Hazır kayıt menüsünden <strong>Makale, üç yazar</strong>'ı seç (atıf yapılan sayfa 50-51). Son olarak iki yazarlı kayda dönüp APA ve Chicago kısaltmalarını <strong>Türkçe uyarlama</strong>'ya çevir.",
        observe: "İki yazar: APA (Aksoy &amp; Yalın, 2019, p. 220), Chicago yazar–tarih (Aksoy and Yalın 2019, 220), İSNAD (Aksoy – Yalın, 2019, 220). Üç yazar: APA (Kaya et al., 2023, pp. 50–51), İSNAD (Kaya vd., 2023, 50-51). Türkçe uyarlamada APA (Aksoy &amp; Yalın, 2019, s. 220) olur.",
        explain: "APA ve Chicago sayfa aralığında uzun kısa çizgi (–), İSNAD kısa çizgi (-) kullanır; İSNAD sayfa için “s.” yazmaz. Türkçe uyarlama resmî bir kural değil, dergilerde sık görülen bir yayın pratiğidir; hedef derginin yazım kuralları her zaman önce gelir.",
      },
    ],
  },
  wow: [
    {
      title: "5040 diziliş, üç geçerli deneme",
      body:
        "Yedi paragraf 7! = 5040 farklı sırada dizilebilir. Sayfa hepsini tek tek deneyerek metindeki sekiz kuralı (soru başta, sonuç sonda, “İkinci gerekçe” birinciden sonra, yanıt itirazın hemen ardında…) sağlayan yalnız üç sıra bulur. Paragraf görevlerinde bu sayı 1'e iner. İyi bir metnin sırası keyfî değildir ama tek de değildir; göndermeler sırayı belirler.",
    },
    {
      title: "Bir sözcük, üç dizi",
      body:
        "Her sözcük en çok üç üçlü diziye girer, bu yüzden tek bir eş anlamlı en çok üç diziyi bozar. Diyet'in 35 sözcüklük paragrafında beş değiştirme, 33 üçlünün en az 18'ini sağlam bırakmak zorundadır. Sayfanın yamalı örneğinde değiştirilen sözcüklerden üçü birbirine çok yakın durur (“kafese kapatılmış eğitilmiş bir aslanı”), bu yüzden bozdukları üçlüler çakışır: yalnız 12 üçlü bozulur, 33'ün 21'i ortak kalır. Atıf eklenince sözcük sayısı arttığı için oran %58'e iner, ama karar değişmez.",
    },
    {
      title: "Atıf, bilimin haritası oldu",
      body:
        "Eugene Garfield 1955'te <em>Science</em>'ta, bir makaleyi ona atıf yapan sonraki makalelere bağlayan bir dizin önerdi; Science Citation Index 1964'te yayımlandı. Okura “git, bak” demek için konan bir işaret, böylece bilim insanlarının birbirini nasıl izlediğini gösteren bir ağa dönüştü. Her doğru atıf, bu haritaya küçük ama gerçek bir çizgi ekler.",
    },
  ],
  worked: {
    title: "Bir açımlamanın örtüşmesini elle hesaplamak",
    prompt:
      "Kaynak: Diyet'in ilk paragrafı (“Dar kapısından başka aydınlık girecek hiçbir yeri olmayan dükkânında, tek başına, gece gündüz…”). Öğrenci şunu yazıyor: “Koca Ali dar kapılı dükkânında gece gündüz tek başına çalışırdı.” Üçlü örtüşme sıfırsa bu iyi bir açımlama mıdır? İçerik, ikili ve üçlü oranlarını, en uzun ortak diziyi ve sayfanın kararını bul.",
    steps: [
      "Sözcüklere böl: koca, ali, dar, kapılı, dükkanında, gece, gündüz, tek, başına, çalışırdı. Sayfa küçük harfe çevirir ve şapkayı düşürür, bu yüzden “dükkânında” kaynaktakiyle eşleşir. n = 10 sözcük; durak sözcük yok, hepsi içerik sözcüğü.",
      "İçerik sözcükleri: kaynakta geçenler koca, ali, dar, dükkanında, gece, gündüz, tek, başına; “kapılı” ve “çalışırdı” geçmez (kaynakta “kapısından”, “çalışan” var). 8 / 10 = <strong>%80</strong>.",
      "İkili diziler: n − 1 = 9 ikilinin üçü kaynakta da var: “koca ali”, “gece gündüz”, “tek başına”. 3 / 9 = <strong>%33</strong>. Üçlü diziler: n − 2 = 8 üçlünün hiçbiri kaynakta yok (kaynakta “gece gündüz kıvılcımlar”, “tek başına gece” geçer): <strong>%0</strong>. En uzun ortak dizi <strong>2 sözcük</strong>.",
      "Kararı kur: metin beş sözcükten uzun; üçlü %15'in, en uzun dizi 4'ün altında, yani ilk “yamalı” kuralı tutmaz. Tırnak yok. Ama içerik ≥ %60 ve ikili ≥ %25 olduğu için ikinci kural tutar ve karar yine “Yamalı yazım (patchwriting) şüphesi” olur; sayfa bu kez “uzun ortak dizi yüzünden değil” diyerek nedenini ayrıca açıklar: kaynağın sözcükleri ve ikili kalıpları kümelenmiş. Metinde ne yazar adı ne “(… yıl” bulunduğu için “açımlama da atıf ister” uyarısı da eklenir.",
      "Sağla: 03 sekmesinde Diyet seçiliyken cümleyi metin kutusuna yaz: %80, %33, %0, 2 sözcük. “İlk beş harf” seçeneğine geçince “çalışırdı” ile “çalışan” aynı köke düşer, içerik %90 olur. Düzeltme: kaynağı kapatıp kendi cümleni kur, sonuna (Ömer Seyfettin, 1918) ekle.",
    ],
    result:
      "Öğrencinin sekiz üçlü dizisinden hiçbiri kaynakta yok. Buna karşılık on içerik sözcüğünden sekizi ve dokuz ikiliden üçü ortak. Araç bu kümelenmeyi işaretler. Okur ayrıca cümlenin Koca Ali hakkında kaynaktan ne aldığını ve bu bilginin nereden geldiğini gösterip göstermediğini incelemeli.",
  },
  misconceptions: [
    {
      myth: "Kaynağı kaynakçaya yazdıysam metin içinde ayrıca göstermem gerekmez.",
      truth:
        "Kaynakça, okura kaynakların listesini verir; hangi cümlenin hangi kaynaktan geldiğini söylemez. Bu yüzden her ödünç bilgi metin içinde (ayraç ya da dipnotla) gösterilir ve metin içindeki her atıfın kaynakçada karşılığı bulunur. Sayfanın 04 sekmesindeki sık hatalar listesi bu iki uyuşmazlığı ayrı ayrı gösterir.",
    },
    {
      myth: "Birkaç sözcüğü eş anlamlısıyla değiştirirsem kendi cümlem olur.",
      truth:
        "Cümle yapısı korunduğu sürece ödünç kalır. Diyet'in paragrafında beş sözcüğü değiştiren yamalı örnekte üçlü dizilerin %58'i ve 11 sözcüklük bir dizi hâlâ kaynakla aynıdır. Açımlama sözcük değiştirmek değil, anlamı kavrayıp yeniden kurmaktır; sayfanın iyi açımlama örneği aynı içeriği %0 üçlüyle söyler.",
    },
    {
      myth: "Tırnak koyup kaynağı verdiysem, tırnağın içini biraz kendime göre düzeltebilirim.",
      truth:
        "Tırnak, sözcüklerin değiştirilmeden aktarıldığı sözüdür. 03 sekmesine Ona göre “Koca Ali çok güçlü bir adamdı” (Ömer Seyfettin, 1918). yazınca sayfa tırnak içini “kaynakta yok” bulur ve “Tırnak içindeki metin kaynakta aynen geçmiyor” der. Ya birebir aktar (atladığın yeri … ile göster), ya tırnağı kaldırıp açımla.",
    },
    {
      myth: "Benzerlik oranı düşükse intihal yoktur.",
      truth:
        "Örtüşme ölçüleri yalnız yüzeydeki sözcük dizilerini sayar. Bir fikri, yöntemi ya da veriyi sahibini anmadan kendi sözcüklerinle anlatmak (fikir hırsızlığı) sıfır örtüşme verir ama yine intihaldir. Sayfanın kendisi uyarır: ölçüt kabadır, intihal dedektörü değildir; gerçek benzerlik yazılımları da yalnız rapor üretir, kararı insan verir.",
    },
  ],
  glossary: [
    { term: "Tez", definition: "Metnin sorusuna verilen, tek cümlede söylenebilen, belirli, sınırlı ve itiraz edilebilir yanıt." },
    { term: "Birincil kaynak", definition: "Araştırma sorusu açısından incelenen şeyin kendisi olan belge: bir öykünün metni, bir deneyin ilk raporu, dönemin gazetesi." },
    { term: "Açımlama (parafraz)", definition: "Kaynağın anlamını aşağı yukarı aynı uzunlukta, kendi sözcüklerin ve kendi cümle yapınla aktarmak; kaynak yine gösterilir." },
    { term: "Yamalı yazım", definition: "Kaynağın cümle yapısını koruyup sözcükleri eş anlamlılarıyla değiştirmek ya da birkaç kaynaktan parçaları dikmek; bir intihal türü." },
    { term: "İntihal", definition: "Başkasının fikir, veri, eser ya da sözlerini gerekli atıfı yapmadan kısmen ya da tamamen kendininmiş gibi sunmak." },
    { term: "Atıf", definition: "Bir bilginin ya da sözün hangi kaynaktan alındığını metin içinde (ayraç ya da dipnotla) gösteren işaret." },
    { term: "Kaynakça", definition: "Metinde atıf yapılan eserlerin, sistemin kurallarına göre biçimlendirilmiş, genellikle alfabetik tam listesi." },
    { term: "N-gram (ikili, üçlü dizi)", definition: "Bir metinde art arda gelen n sözcükten oluşan dizi; n sözcüklük bir metinde n − 2 üçlü dizi vardır." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Bu sayfadaki araçlar üniversitenin ilk yılında hemen karşına çıkar. Pek çok bölümde okutulan <strong>Akademik Türkçe</strong>, <strong>Türk Dili</strong> ya da <strong>Akademik Yazma</strong> dersleri tez cümlesi, paragraf kurgusu, alıntı ve açımlamayı yeniden ister; <strong>Araştırma Yöntemleri</strong> dersleri literatür taraması, kaynak türleri ve kanıtın tartılmasıyla devam eder. Bitirme projesi, yüksek lisans tezi ve dergi makalesi aynı iskeleti kullanır: soru, tez, gerekçe, kanıt, karşı görüş, sonuç.",
      "Alanına göre farklı bir sistemle çalışacaksın: psikoloji ve eğitimde çoğu zaman APA, tarih ve sanatta Chicago, ilahiyat ve sosyal bilimlerde İSNAD, mühendislikte numaralı sistemler. Kaynakları elle biçimlendirmek yerine Zotero gibi kaynak yöneticileri kullanmayı öğrenmek iyi bir yatırımdır, ama çıktıyı her zaman eserin kendisiyle karşılaştırmak gerekir. Atıfların kendisi de bir araştırma konusudur: bibliyometri atıf ağlarını inceler, yayın etiği kurulları intihal ve kendi kendini intihal iddialarını değerlendirir.",
    ],
    topics: ["Akademik Türkçe", "Araştırma Yöntemleri", "Literatür taraması", "Yayın etiği", "Kaynak yöneticileri", "Bibliyometri", "Hakem değerlendirmesi"],
  },
  quiz: [
    {
      question: "35 sözcüklük bir kaynak paragrafı aynen alıp birbirine bitişik olmayan ve başta ya da sonda durmayan beş sözcüğünü eş anlamlısıyla değiştirdin. Üçlü dizilerin en az ne kadarı kaynakla ortak kalır?",
      options: ["Yaklaşık %15", "Yaklaşık %55", "Yaklaşık %85", "Hiçbiri: değiştirme bütün dizileri bozar"],
      answer: 1,
      explanation: "35 sözcükte 33 üçlü vardır. Ortadaki her sözcük tam üç üçlüye girer, bu yüzden beş ayrık değiştirme en çok 15 üçlüyü bozar; en az 18 / 33 ≈ %55 ortak kalır. Değiştirmeler yan yana gelirse daha azı bozulur: sayfanın yamalı örneğinde 33 üçlüden 21'i ortaktır.",
    },
    {
      question: "01 sekmesindeki denemede “Yanıt, itirazın hemen ardından gelmeli” kuralını kaldırsaydık geçerli sıra sayısı (şu an 3) ne olurdu?",
      options: ["Azalabilirdi", "En az 3 olurdu; artabilir ama azalamaz", "Kesinlikle 1 olurdu", "Önceden kestirilemez"],
      answer: 1,
      explanation: "Bir kuralı kaldırmak hiçbir sırayı geçersiz kılamaz: eski üç sıranın hepsi kalan kuralları da sağlar. Önceden yalnız bu kural yüzünden reddedilen sıralar ise artık kabul edilebilir. Kısıt eklemek çözüm kümesini daraltır, kısıt kaldırmak genişletir.",
    },
    {
      question: "Bir öğrenci “1940'larda Türkiye'de ansiklopediler bilimi nasıl anlatıyordu?” sorusunu araştırıyor ve 1940'larda basılmış bir ansiklopedi cildini inceliyor. Bu soru için cilt hangi tür kaynaktır?",
      options: ["Üçüncül, çünkü ansiklopediler her zaman üçüncüldür", "İkincil, çünkü başka eserleri yorumlar", "Birincil, çünkü incelenen şeyin kendisidir", "Kaynak sayılmaz"],
      answer: 2,
      explanation: "Kaynak türü belgenin değil, belge ile sorunun ilişkisinin adıdır. Soru ansiklopedilerin kendisini incelediği için o dönemin ansiklopedisi birincil kaynaktır. Aynı cilt, örneğin bir elementin özelliklerini öğrenmek için açılsaydı üçüncül kaynak olurdu.",
    },
  ],
  next: [
    { href: "mantik-ve-argumantasyon.html", title: "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar", why: "Tez ile gerekçe arasındaki bağın mantığı: doğruluk tablosu ve karşı modelle geçerliliği sına, doğal çıkarımla kanıt yaz, on üç örnekte safsataları teşhis et." },
    { href: "epistemoloji.html", title: "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım", why: "Bir kaynağa güvenmenin felsefi temeli: bilgi ve gerekçe nedir, Gettier örneklerinde gerekçeli doğru inanç neden yetmez, şüphecilik argümanı nasıl kurulur." },
    { href: "bilim-felsefesi.html", title: "Bilim Felsefesi: Sınır Çizme, Duhem–Quine, Kuhn, Lakatos, Gerçekçilik", why: "Bilimsel bir iddianın nasıl sınandığı ve kuramların nasıl seçildiği: hakemli makalenin, kanıtın ve itirazın bilimdeki yerini daha geniş bir çerçeveye taşır." },
    { href: "anlati-yapisi-ve-edebiyat-cozumlemesi.html", title: "Anlatı Yapısı: Aristoteles, Propp ve Genette ile Metin Çözümleme", why: "Bir edebî metni yakından okumak: alıntıladığın öyküyü Aristoteles, Propp ve Genette'in araçlarıyla çözümleyip yorumunu metne dayandırmayı öğrenirsin." },
  ],
  sources: [
    { title: "İSNAD Atıf Sistemi · Tarihçe ve Gelişim", url: "https://www.isnadsistemi.org/hakkinda/tarihce-ve-gelisim/", note: "Çalışmanın 24 Ekim 2017'de başlaması, 1. edisyon (12 Mart 2018), 2. edisyon (Aralık 2019) ve Haziran 2026 kullanım sayıları." },
    { title: "Wikipedia · The Chicago Manual of Style", url: "https://en.wikipedia.org/wiki/The_Chicago_Manual_of_Style", note: "1906'daki ilk baskı (Manual of Style) ve 2024'teki 18. baskı (İngilizce)." },
    { title: "Wikipedia · APA style", url: "https://en.wikipedia.org/wiki/APA_style", note: "1929'da Psychological Bulletin'de yayımlanan yedi sayfalık kılavuz, 1952'deki ilk Publication Manual ve Ekim 2019'daki 7. baskı (İngilizce)." },
    { title: "Wikipedia · Science Citation Index Expanded", url: "https://en.wikipedia.org/wiki/Science_Citation_Index_Expanded", note: "Eugene Garfield'in 15 Temmuz 1955 tarihli Science makalesi ve dizinin 1964'te Science Citation Index adıyla yayımlanması (İngilizce)." },
    { title: "Wikipedia · Plagiarism", url: "https://en.wikipedia.org/wiki/Plagiarism", note: "Latince plagiarius sözcüğü, Martialis'in yakınması, Ben Jonson'ın 1601'de sözcüğü İngilizceye sokması (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
