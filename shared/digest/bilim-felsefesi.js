window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilim-felsefesi"] = {
  "slug": "bilim-felsefesi",
  "title": "Bilim Felsefesi: Sınır, Sınama, Devrim ve Gerçeklik",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "İki model ilk üç geçitte aynı hızı öngörüyor. Tek ölçümle aralarındaki farkı bul ve beklenmeyen bir sonuçta hangi varsayımları sorgulayacağını seç.",
  "hook": "Bir araç ilk üç geçitten saatte 10, 20 ve 30 km hızla geçiyor. Bundan sonra hızlanmayı sürdürecek mi, aynı hızda mı gidecek? İki araştırmacının elinde aynı üç kayıt var. Yeni bir ölçüm hakkını nerede kullanırsın?",
  "predict": "Ölçüm hatası en fazla 2 km/sa. Seçtiğin geçitte hangi hızları görürsen iki modelden yalnızca biri ölçümle uyuşacak?",
  "transfer": {
    "prompt": "İki model bir sonraki gün bir filizin boyunu 12 ve 15 cm öngörüyor. Ölçümün 13 cm, en büyük hata 2 cm. Bir modeli eleyebilir misin? Hata sınırı 1 cm olsaydı ne değişirdi?",
    "answer": "İlk durumda 11 ile 15 cm arasındaki bütün değerler mümkün. İki öngörü de bu aralıkta. Hata sınırı 1 cm olunca aralık 12 ile 14 cm’ye daralır. Ölçümün koşullarına güveniyorsan 15 cm öngörüsünü dışlayabilirsin."
  },
  "bigIdea": "Bir sınamanın gücünü anlamak için <strong>hangi sonucun hangi açıklamayı zor durumda bırakacağını</strong> önceden yaz. Öngörü ile ölçüm uyuşmazsa kuramı, başlangıç koşullarını ve ölçüm aracını birlikte gözden geçir.",
  "story": [
    "Bir arkadaşın, ısıtılan her metalin genleşeceğini öne sürdü. Yan yana yüz metal parçası koyup her birini denediniz. Hepsi genleşti. Peki yüz birinci parçayı görmeden aynı sonucu garanti edebilir misin? 1920’lerde Viyana’da bir araya gelen düşünürlerin tartıştığı güçlüklerden biri buydu. Bir önermenin anlamını onu kesin olarak doğrulama yoluna bağlayan katı ölçüt, bilimdeki genel yasaları da zora sokar. Viyana Çevresi’nin üyelerinden Rudolf Carnap zamanla daha esnek bir soru üzerinde durdu. Hangi gözlemler bir önermeye verdiğimiz desteği artırır?",
    "Karl Popper aynı örneği ters yönden okumanı isterdi. Önceden belirlediğin koşullarda genleşmeyen tek bir metal parçası bulsan ne yapardın? Bir iddianın hangi olası gözlemlerle çatışacağını gösterebiliyorsan onu sınama imkânın vardır. Popper bu özelliğe <strong>yanlışlanabilirlik</strong> der. Burada iki soru ayrılır. Bir önerme anlam taşıyor mu? Onu deneysel olarak sınamak mümkün mü? Popper’a göre deneysel sınamanın dışında kalan bir fikir yine de anlamlı olabilir.",
    "Şimdi bir metalin genleşmediğini gördüğünü düşün. Termometrenin düzgün çalıştığını ve parçanın yeterince ısındığını nasıl denetledin? Pierre Duhem, fiziksel bir öngörüyü sınadığında birden fazla varsayımı birlikte sınadığını vurgular. W. V. O. Quine bu bağı daha geniş bir inançlar ağı içinde düşünür. Gökbilimdeki iki olay farkı aydınlatır. Uranüs’ün yörüngesindeki sapma, henüz hesaba katılmamış bir gezegenin aranmasına ve Neptün’ün bulunmasına yol açtı. Merkür’ün yörüngesinde benzer bir arayış sonuç vermedi. Kalan sapmayı Einstein’ın genel görelilik kuramı açıkladı.",
    "Bu örnekleri yalnızca sonuca bakarak okumak kolay. Kendini yeni gezegen henüz bulunmadan önceki araştırmacının yerine koy. Bir sapma gördüğünde ne kadar süreyle aynı yaklaşımı sürdürürdün? Thomas Kuhn’un <strong>paradigma</strong> kavramı, bir topluluğun hangi problemleri çözmeye değer bulduğunu incelemene yardım eder. Imre Lakatos ise art arda yapılan değişikliklerin yeni ve başarılı öngörüler üretip üretmediğine bakmayı önerir. Aynı olayı değerlendirirken seçtiğin zaman aralığı gerekçeni değiştirebilir."
  ],
  "core": [
    {
      "heading": "Öngörü tutarsa, öngörü tutmazsa",
      "body": "İki hız modelini ikinci geçitte denedin. İkisi de 20 km/sa öngördü ve gösterge bu değeri verdi. Yalnız bu başarıya bakarak hangi modelin doğru olduğunu söyleyemezsin. Beşinci geçitte modellerden biri 50, öteki 30 bekliyor. Hızı 48 ile 52 arasında bulursan ikinci öngörüyle bir çelişki doğar. Bu akıl yürütmeye <strong>modus tollens</strong> denir. Kritik nokta şu. Ölçümün güvenilirliği, aracın aynı koşullarda hareket ettiği ve geçitlerin doğru işaretlendiği de hesabın içinde. Bunlardan biri bozulduysa çatışmanın kaynağını yeniden araştırırsın.",
      "formula": "(T ⇒ O) ∧ ¬O ⊢ ¬T  ·  (T ⇒ O) ∧ O ⊬ T",
      "formulaNote": "T sınanan varsayımların bütününü, O beklenen gözlemi göstersin. O gerçekleşmezse T’nin tümü birden doğru olamaz. O gerçekleşirse aynı sonucu veren başka bir açıklama da bulunabilir."
    },
    {
      "heading": "Bilime sınır çizmenin ölçütleri",
      "body": "Sayfa beş ölçütü aynı on bir iddiaya uygular: katı doğrulama, mantıksal yanlışlanabilirlik, Popper'ın yöntemsel ölçütü (sınanabilir mi ve çürütme kabul ediliyor mu?), Kuhn'un 1974'teki bulmaca çözme ölçütü (başarısız öngörüler bir gelenekte bulmacaya dönüşüyor mu?) ve Lakatos ile Thagard'ın ilerleme ölçütü. Hiçbiri öbürlerini kapsamaz. Marx'ın tarih kuramını mantıksal yanlışlanabilirlik bilimsel sayar (öngörüleri çürüyebilirdi), Popper'ın yöntemsel ölçütü saymaz (Popper'a göre çürütmeler ad hoc eklerle karşılandı). Laudan'ın 1983 itirazı tam buradan çıkar: bilim sayılan etkinlikler epistemik bakımdan türdeş değildir, bu yüzden gerekli ve yeterli koşul vermek olanaksızdır; bilimsel statü ona göre \"tür değil derece meselesidir\" ve \"sahte bilim\" sözcüğü yalnızca olumsuz, kışkırtıcı bir iş görür. Pigliucci ve Boudry'nin derlediği 2013 kitabındaki yanıt ise Wittgenstein'cı bir <strong>aile benzerliği</strong>dir: tek bir öz yok, ama birbirine bağlı özellik kümeleri var.",
      "formula": "uyum(ölçüt) = aynı yere düşen yargı / açık yargı sayısı",
      "formulaNote": "Sayfanın okuru ölçütlerle karşılaştırma yolu: \"kararsızım\" yanıtları ile \"tartışmalı\" ve \"uygulanmaz\" hücreler sayılmaz."
    },
    {
      "heading": "Duhem ve Quine hangi varsayımı sorgulatır?",
      "body": "Uranüs'ün yerini öngören tek başına Newton yasaları (H) değildir; onlara \"Uranüs'ü yalnız bilinen gezegenler çekiyor\" (Y₁), \"hesaplar doğru\" (Y₂) eklenir. Gözlem (G) ise sapma olduğunu söyler. Mantık yalnızca dördünün birden doğru olamayacağını söyler, hangisinin yanlış olduğunu söylemez. Sayfanın doğruluk tablosu bunu sayar: k öncülü bırakırsan, tuttuklarını doğru alan ve dördünü birden doğru yapmayan satır sayısı 2<sup>k</sup> − 1'dir. Tek bir öncülü bırakmak bir satır verir, yani o öncülün yanlışlığını gerektirir; ama hangisini bırakacağına mantık değil, Duhem'in deyişiyle bilim insanının \"sağduyusu\" (bon sens) karar verir. Laudan (1990) buna karşı çıkar: bir yanıtın mantıkça olanaklı olması, onun ussal olarak savunulabilir olduğu anlamına gelmez.",
      "formula": "(H ∧ Y₁ ∧ Y₂ ⇒ ¬S) ∧ S ⊢ ¬H ∨ ¬Y₁ ∨ ¬Y₂",
      "formulaNote": "S sapmayı gösterir. Bir çelişki ortaya çıktığında en az bir varsayımı gözden geçirmen gerekir. Hangisini değiştireceğini belirlemek için yeni kanıta ihtiyaç duyabilirsin."
    },
    {
      "heading": "Kuhn: olağan bilim, anomali, bunalım, devrim",
      "body": "Kuhn'a göre bir alanın çoğu zamanı <strong>olağan bilim</strong>dir: paylaşılan bir paradigmanın içinde, çözülebileceğine güvenilen bulmacalar çözülür. 1969 sonsözünde \"paradigma\"yı ikiye ayırdı: geniş anlamda ortak bağlılıklardan oluşan bir <em>disiplin matrisi</em>, dar anlamda örnek alınan sorun çözümleri. Çözülemeyen <strong>anomaliler</strong> birikince güven sarsılır, bunalım başlar; bir rakip yerleşirse devrim olur. Rakip paradigmalar <strong>ölçüşemez</strong> olabilir: yöntemleri, gözlemleri ve sözlükleri tam örtüşmez. Priestley'nin \"flojistonu alınmış hava\" gördüğü yerde Lavoisier oksijen görüyordu. Ölçüşemezlik karşılaştırılamazlık değildir; Kuhn 1977'de kuram seçiminde paylaşılan beş değeri sıraladı: doğruluk, tutarlılık, kapsam, yalınlık, verimlilik. Değerler seçimi yönlendirir ama belirlemez, çünkü aynı değerleri paylaşan iki kişi onları farklı tartabilir.",
      "formula": "Toplam = Σ wᵢ · sᵢ  (i = doğruluk, tutarlılık, kapsam, yalınlık, verimlilik)",
      "formulaNote": "Sayfanın modeli. Puanlar öğretim varsayımıdır; Kuhn böyle sayılar vermedi, savı tam da seçimin bir formüle indirgenemeyeceğiydi."
    },
    {
      "heading": "Lakatos, Feyerabend ve gerçekçilik tartışması",
      "body": "Lakatos'un değerlendirme birimi tek kuram değil, bir <strong>araştırma programı</strong>dır: yöntemsel bir kararla çürütülemez sayılan bir <em>sert çekirdek</em> ve çürütmeleri soğuran bir <em>koruyucu kuşak</em>. Kuşaktaki bir değişiklik yeni bir olgu öngörüyorsa program kuramsal olarak, öngörülerin bir kısmı doğrulanırsa deneysel olarak ilerler; yalnızca bilineni karşılayan değişiklik yozlaşmadır. Newton programında Lakatos'un örneği Halley'dir: Halley 1705'te kuyruklu yıldızın 1758 dolayında döneceğini yazdı ve yıldız 1758'in son günlerinde göründü (Lakatos \"yetmiş iki yıl sonra\" der). Ama Lakatos yozlaşan programların toparlanabileceğini kabul ettiği için ne zaman bırakmak gerektiğini söylemez; Feyerabend'in itirazı buradan doğar. Aynı \"başarı\" kavramı gerçekçilik tartışmasının da merkezindedir: Putnam'a göre başarı yaklaşık doğruluğun izidir; Laudan'a göre tarih başarılı ama göndermeyen kuramlarla doludur. Worrall'ın yapısal gerçekçiliği (1989) Fresnel'den Maxwell'e geçen şeyin içerik değil yapı olduğunu söyler; van Fraassen'in kurucu görgücülüğü (1980) bilimin amacını yalnızca <strong>görgül yeterlilik</strong> sayar.",
      "formula": "P(doğru | başarılı) = b·p<sub>D</sub> / (b·p<sub>D</sub> + (1 − b)·p<sub>Y</sub>)",
      "formulaNote": "Mucize argümanının olasılıkçı okuması: b taban oranı, p<sub>D</sub> ve p<sub>Y</sub> doğru ve yanlış bir kuramın başarılı olma olasılıkları. İtiraz, b'yi bilmediğimizdir."
    }
  ],
  "lab": {
    "intro": "Sınır çizme bölümünde önce tek bir karşı örneğin ne yapabileceğini düşün. Duhem–Quine bölümünde Uranüs ile Merkür’ü karşılaştır. Bir sapma gördüğünde hangi öncülü koruduğunu yaz. Sonra Kuhn ve Lakatos’un bilim tarihine baktıkları ölçeği karşılaştır. Gerçekçilik bölümünde başarılı bir açıklamaya ne ölçüde güveneceğini sayılarla sına.",
    "experiments": [
      {
        "title": "Metal ve demir gezegen: iki ölçüt ters yöne",
        "predict": "“Bütün metaller ısıtılınca genleşir” sözünü tek bir örnekle çürütebilir misin? “Evrenin bir yerinde tamamen demirden bir gezegen vardır” savı için tek bir örnek ne işe yarar?",
        "do": "01 · Sınır çizme sekmesinde varsayılan iddia metal açıkken <strong>Bilimsel</strong>'e bas. Sonra 2. iddiaya (demir gezegen) geç ve <strong>Bilimsel değil</strong>'e bas. Her adımda Yanlışlanabilirlikle uyumun ve Doğrulanabilirlikle uyumun kutularına, tablodaki kırmızı hücrelere bak. Ardından 9. iddiayı, Marx'ın tarih kuramını aç.",
        "observe": "Metalden sonra Yanlışlanabilirlikle uyum <strong>1 / 1</strong>, Doğrulanabilirlikle <strong>0 / 1</strong>; tabloda bir kırmızı hücre. Demirden sonra <strong>2 / 2</strong> ve <strong>0 / 2</strong>; Yargılarına en uygun ölçüt kutusu \"Yanlışlama, Popper · %100\" yazar. Marx'ta durum satırı \"Bilimsel sayanlar: Yanlışlama. Saymayanlar: Doğrulama, Popper, İlerleme.\" der.",
        "explain": "Evrensel sav, koşullara uyan tek bir karşı örnekle çatışır. Bir demir gezegen bulmak varlık savını destekler. Evrenin yalnızca bir bölümünü tarayıp eli boş dönersen geri kalanı hakkında karar veremezsin. Tablodaki ölçütler bu iki mantıksal farkı ayrı ayrı öne çıkarıyor."
      },
      {
        "title": "Aynı hamle, iki farklı tarih",
        "predict": "Uranüs vakasında tek bir öncülü, Y₁'i (\"Uranüs'ü yalnız bilinen gezegenler çekiyor\") bırakırsan tablo kaç uygun satır verir? Merkür vakasında aynı öncülü bırakmak tarihte işe yaradı mı?",
        "do": "02 · Duhem–Quine sekmesinde dört kutu işaretliyken Tuttukların birlikte tutarlı mı? kutusunu oku. Sonra yalnız Y₁ kutusunun işaretini kaldır. Tarihsel vaka menüsünden Merkür'ü seç, yine Y₁'i bırak; sonra Y₁'i geri işaretleyip H'yi bırak. En sonda H ile birlikte Y₂'yi de bırak.",
        "observe": "Dördü birden tutulunca \"Hayır: çelişki\" ve 0 / 16. Uranüs'te Y₁ bırakılınca \"Evet\", 1 / 16, Hangi öncül yanlış olabilir? kutusunda yalnız Y₁; Tarihte ne oldu? alanı 23 Eylül 1846'yı ve Neptün'ü anlatır. Merkür'de Y₁ \"Tarihte sonunda izlenen yol bu değildi\" der ve Vulkan'ı anlatır; H bırakılınca \"Bu, tarihte sonunda izlenen yol\" ve 1915. H ile Y₂ birlikte bırakılınca 3 / 16 ve \"Hangi öncülün suçlu olduğu sorusunu yanıtlamadan bırakmış oldun\".",
        "explain": "Mantık iki vakada da aynıdır: herhangi bir öncülü bırakmak tutarlılığı geri getirir ve k öncül bırakınca 2<sup>k</sup> − 1 satır kalır. Hangi öncülün suçlu olduğunu seçen mantık değil, yeni kanıttır: Uranüs'te öngörülen gezegen gökyüzünde çıktı, Merkür'de çıkmadı ve fazlayı başka bir kuram sayısal olarak karşıladı. Durum alanının dediği gibi, aynı veriyle başka bir öncülü bırakmak da tam olarak aynı ölçüde tutarlıdır."
      },
      {
        "title": "Aynı değerler, farklı seçim",
        "predict": "Varsayılan puanlarla (Ptolemaios 3, 4, 3, 2, 2; Kopernik 3, 2, 3, 4, 4) bütün ağırlıklar 1 iken kim kazanır? Tutarlılık ağırlığını kaç yapmak eşitlik getirir?",
        "do": "03 · Kuhn ve devrimler sekmesinde, Kuram seçimi bölümünde Ağırlıklı toplam kutusunu oku. Tutarlılık ağırlığını 2 yap; sonra 4 yapıp Verimlilik ağırlığını 0'a indir. Paylar satırını da oku. Bitince yukarıdaki zaman çizelgesinde Olay kaydırıcısını 3'e (1572) ve 9'a (1687) getir.",
        "observe": "Varsayılan: <strong>14 / 16</strong>, seçilen Kopernik. Tutarlılık 2: <strong>18 / 18</strong>, Eşitlik. Tutarlılık 4, verimlilik 0: <strong>24 / 18</strong>, Ptolemaios. Paylar satırı, toplamı 10 olan 1001 tam sayı ağırlık bileşiminin %66,4'ünde Kopernik'in, %24,5'inde Ptolemaios'un kazandığını, %9,1'inin eşitlik olduğunu söyler. Çizelgede 1572'de evre \"Bunalım: paradigmalar yarışıyor\", 1687'de \"Yeni olağan bilim\".",
        "explain": "Fark yalnız tutarlılık (Ptolemaios +2) ile yalınlık ve verimlilikte (Kopernik +2, +2) doğar: Kopernik'in üstünlüğü 2(w<sub>yalınlık</sub> + w<sub>verimlilik</sub> − w<sub>tutarlılık</sub>). Kuhn'un savının küçük bir modeli budur: değerler paylaşılır ama tartılmaları paylaşılmaz. Puanlar sayfanın öğretim varsayımıdır, çizelgedeki roller de sayfanın Kuhn'cu okumasıdır; 1543'te rakibin anomaliden önce gelmesi, şemanın her devrimde aynı sırayla işlemeyebileceğini gösterir."
      },
      {
        "title": "Pencere hükmü değiştirir",
        "predict": "Öğretim örneği programının adımları N, A, A, R, A, N. Değerlendirme penceresi 3 iken son adımda program ilerleyen mi? Son adımı silersen ne olur? Pencereyi 6'ya çıkarmak hükmü değiştirir mi?",
        "do": "04 · Lakatos ve programlar sekmesinde önce varsayılan Newton programında pencereyi 1'e indir. Sonra Hazır program menüsünden \"Öğretim örneği: yozlaşıp toparlanan program\"ı seç, pencereyi 3 yap; Son adımı sil'e bas; pencereyi 6'ya çıkar.",
        "observe": "Newton programı pencere 3'te İlerleyen (3 adım, doğrulanmış / doğrulanmamış 2 / 1); pencere 1'de Yozlaşan, çünkü son adım Vulkan'dır. Öğretim örneğinde pencere 3: İlerleyen, \"Durum 4, 6. adımlarda değişiyor\". Son adım silinince Yozlaşan; pencere 6 yapılınca yine İlerleyen.",
        "explain": "Sayfanın kuralı bir sadeleştirmedir: son w adımda en az bir doğrulanmış yeni öngörü varsa program ilerleyen sayılır. Lakatos'un tanımı ise her sorun kaymasına ayrı ayrı uygulanır ve bir pencere uzunluğu vermez. Hükmün pencereyle dönmesi, Feyerabend'in parmak bastığı boşluğun ta kendisidir: yozlaşan bir program toparlanabiliyorsa, onu bırakmanın ne zaman ussal olduğunu söyleyen bir kural yoktur."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir saat içinde bulunan gezegen",
      "body": "Le Verrier 31 Ağustos 1846'da varsayılan gezegenin kütlesini ve yörüngesini bildirdi, sonuçlarını Berlin'e postayla yolladı. Galle mektubu 23 Eylül sabahı aldı; öğrenci Heinrich d'Arrest yeni basılmış bir yıldız haritasıyla karşılaştırmayı önerdi ve aynı gece \"O yıldız haritada yok!\" diye bağırdı. Neptün, öngörülen konumdan bir dereceden az uzaktaydı. John Couch Adams da 1843 yazından beri benzer hesaplar yapıyordu; kimin ne kadar pay aldığı bugün bile tartışılır."
    },
    {
      "title": "Sekiz yay dakikasını önemser miydin?",
      "body": "Kepler’in dairelere dayalı Mars hesabı ile Tycho Brahe’nin gözlemleri arasındaki fark sekiz yay dakikasıydı. Bir dereceyi 60’a bölersen bu farkın ne kadar küçük olduğunu görürsün. Yine de Brahe’nin gözlemlerinde beklenen hatayı aşıyordu. Kepler’in elips yörüngeye giden yolunda bu küçük sapma önemli bir ipucu oldu. Hız ölçerde yaptığın gibi farkı cihazın duyarlılığıyla karşılaştır."
    },
    {
      "title": "Bir yüzyıl aranan kayma",
      "body": "Tycho, Dünya Güneş'in çevresinde dönüyorsa yıldızların ıraklık göstermesi gerektiğini, göstermiyorsa yıldızların Satürn'ün uzaklığının yüzlerce katı ötede olması gerektiğini söyledi ve bunu Kopernik'e karşı kullandı. James Bradley 1729'da ıraklığı ararken onun yerine ışığın sapınçlığını buldu. Iraklık ancak 1837–1839'da ölçüldü: Struve Vega için, Bessel 61 Cygni için, Henderson Alfa Centauri için. Eski itiraz, yeni paradigmanın içinde çözülen bir bulmacaya dönüşmüştü."
    }
  ],
  "worked": {
    "title": "Mucize argümanı ve taban oranı",
    "prompt": "10.000 aday kuramdan yalnız 100’ü yaklaşık doğru olsun. Yaklaşık doğru olanların %95’i, diğerlerinin %5’i ölçümlerle uyuşuyor. Başarılı bir kuramı seçtiğinde yaklaşık doğru çıkma olasılığı ne kadar? Başlangıçtaki %1 payını %10 ve %50 yaparak karşılaştır.",
    "steps": [
      "Önce sayarak bul. 100 kuramdan 95’i, kalan 9.900 kuramdan 495’i başarılı. Başarılı 590 adayın 95’i yaklaşık doğru. Genel hesapta b başlangıç payını gösterir. Aradığın oran b × 0,95 ÷ [b × 0,95 + (1 − b) × 0,05].",
      "b = 0,50: pay 0,50 · 0,95 = 0,475; payda 0,475 + 0,50 · 0,05 = 0,500. Sonuç 0,475 / 0,500 = 0,950. Başarılı kuramlar içinde yanlış olanların payı %5,0.",
      "b = 0,10: pay 0,095; payda 0,095 + 0,90 · 0,05 = 0,140. Sonuç 0,095 / 0,140 ≈ 0,679; yanlış olanların payı %32,1. Kaydırıcıyı 0,10'a getir: sayfa 0,679 ve %32,1 gösterir.",
      "b = 0,01 (Taban oranı 0,01 düğmesi): pay 0,0095; payda 0,0095 + 0,99 · 0,05 = 0,059. Sonuç ≈ 0,161; başarılı kuramların %83,9'u yanlıştır. Olabilirlik oranı hiç değişmedi.",
      "Gerçekçilik tartışması bölümünde başlangıç payını %50’ye getir. Yanlış kuramların başarı olasılığını %50’ye çıkar. Yaklaşık doğru kuramların başarı olasılığı eskisinin aynı. Yine de başarılı bir adayın yaklaşık doğru olma olasılığı %65,5’e iner. Rakiplerin başarısı kanıtın ayırt ediciliğini etkiliyor."
    ],
    "result": "Başarı, yaklaşık doğru bir kuram altında 19 kat daha olasıdır. Yine de başarılı bir adayın yaklaşık doğru olma olasılığı başlangıç payı %50 iken %95, %10 iken yaklaşık %68, %1 iken yaklaşık %16 olur. Bu üç sonuç birlikte okunduğunda, gözlenen başarının yanı sıra adayları hangi havuzdan seçtiğimizin de çıkarımı belirlediği görülür."
  },
  "misconceptions": [
    {
      "myth": "Popper'a göre yanlışlanamayan bir iddia anlamsızdır.",
      "truth": "Bu Viyana Çevresi'nin anlam ölçütüne yakındır, Popper'ınkine değil. Popper'ın ölçütü bir sınır çizme ölçütüdür: yanlışlanamaz bir metafizik ilke anlamlı olabilir, yalnızca bilimsel değildir. Viyana Çevresi'nin hedefi de sahte bilim değil metafizikti; iki proje farklı sınırlar çiziyordu."
    },
    {
      "myth": "Aynı ölçümü yeterince yinelersem iki modeli mutlaka ayırırım.",
      "truth": "İki model ikinci geçitte tam olarak aynı öngörüde bulunuyor. Cihazın hatasını azaltsan bile bu geçitte iki model arasında bir fark yaratamazsın. Başka bir geçit seçmeyi dene."
    },
    {
      "myth": "Kuhn'a göre bilim usdışıdır; paradigma seçimi bir zevk ya da güç meselesidir.",
      "truth": "Kuhn'un \"bilim insanları kurala uymaz\" savı birçok felsefeciye bilimin usdışı olduğunu söylemekle eşdeğer göründü; Dudley Shapere 1964'teki eleştirisinde görüşlerinin göreci sonuçlarını vurguladı. Kuhn bu okumayı kabul etmedi. 1977'de beş paylaşılan değeri sıraladı: seçim bir algoritmaya bağlanamaz ama gerekçesiz de değildir. Kuhn bilimin ilerlediğini de kabul etti; yalnızca bu ilerlemeyi gerçeğe yaklaşma olarak değil, artan bulmaca çözme gücü olarak anlattı."
    },
    {
      "myth": "\"Her şey gider\", Feyerabend'in her yöntemin eşit derecede iyi olduğu tezidir.",
      "truth": "Feyerabend <em>Against Method</em>'da (1975) bunu, ilerlemeyi engellemeyecek evrensel bir yöntem kuralı istenirse geriye kalacak tek, işe yaramaz \"kural\" olarak sundu. Savı, bütün yöntem kurallarının geçerliliğinin sınırlı olduğu ve işe yarayan yöntemi araştırmanın kendisinin belirlediğiydi. Bu savın kendisi de hâlâ tartışılır."
    }
  ],
  "glossary": [
    {
      "term": "Sınır çizme sorunu",
      "definition": "Bilimi bilim olmayandan (sahte bilim ya da metafizik) ayıracak bir ölçüt bulunup bulunamayacağı sorusu."
    },
    {
      "term": "Yanlışlanabilirlik",
      "definition": "Bir kuramın, onunla çelişen olanaklı bir gözlemin tanımlanabilmesi özelliği; Popper'ın bilimsellik ölçütü."
    },
    {
      "term": "Yardımcı varsayım",
      "definition": "Bir kuramdan sınanabilir bir öngörü çıkarmak için ona eklenen, aletler, başlangıç koşulları ya da öbür cisimler hakkındaki öncül."
    },
    {
      "term": "Eksik belirlenim",
      "definition": "Eldeki kanıtın, birbiriyle bağdaşmayan birden çok kuram arasında tek başına seçim yapmaya yetmemesi."
    },
    {
      "term": "Paradigma",
      "definition": "Kuhn'da bir bilim topluluğunun ortak bağlılıkları (disiplin matrisi) ya da örnek aldığı sorun çözümleri."
    },
    {
      "term": "Ölçüşemezlik",
      "definition": "Ardışık paradigmaların yöntem, gözlem ya da anlam bakımından ortak bir ölçüyle tam karşılaştırılamaması; hiç karşılaştırılamamak demek değildir."
    },
    {
      "term": "Araştırma programı",
      "definition": "Lakatos'ta ortak bir sert çekirdeği ve onu çürütmelere karşı koruyan değişebilir bir yardımcı varsayım kuşağını paylaşan kuramlar dizisi."
    },
    {
      "term": "Görgül yeterlilik",
      "definition": "Bir kuramın gözlenebilir şeyler ve olaylar hakkında söylediklerinin doğru olması; van Fraassen'e göre bilimin amacı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Felsefe bölümlerinde bu sayfa <strong>Bilim Felsefesi</strong> dersinin omurgasıdır ve okuma listesi neredeyse kendiliğinden çıkar: Popper'ın <em>The Logic of Scientific Discovery</em>'si, Quine'ın \"Two Dogmas of Empiricism\"i, Kuhn'un <em>Structure</em>'ı ile 1969 sonsözü, Lakatos'un 1970 yazısı, Feyerabend'in <em>Against Method</em>'u, van Fraassen'in <em>The Scientific Image</em>'i. Duhem–Quine sekmesindeki doğruluk tablosu <strong>Mantık</strong> dersinin, mucize argümanının taban oranı hesabı ise <strong>Olasılık ve İstatistik</strong> dersinin konusudur; Bayesçi onay kuramı bu iki dili birleştirir. Kuhn'un iki devrimi, <strong>Bilim Tarihi</strong> derslerinde Kopernik Devrimi ve Kimya Devrimi olarak ayrıntısıyla okunur.",
      "Fen ve mühendislik öğrencisi için soru doğrudan laboratuvara iner. Hipotez testinde bir modeli reddettiğinde, yalnızca modeli değil, ölçüm düzeneği, dağılım varsayımı ve örnekleme hakkındaki varsayımları da birlikte sınamış olursun; bu Duhem'in dersinin bugünkü yüzüdür. Aynı veriye birden çok eğrinin uyması, makine öğrenmesindeki aşırı uyum ve model seçimi sorununa, yalınlığın neden ödüllendirildiği sorusu ise bilgi ölçütlerine bağlanır. Gerçekçilik tartışması fizik derslerinde de bekler: kuantum mekaniğinin dalga fonksiyonu \"gerçek bir şey\" mi, yoksa ölçüm sonuçlarını öngörmenin bir aracı mı?"
    ],
    "topics": [
      "Sınır çizme ve sahte bilim",
      "Duhem–Quine tezi ve eksik belirlenim",
      "Bilimsel devrimler ve ölçüşemezlik",
      "Araştırma programları yöntembilimi",
      "Bilimsel gerçekçilik ve kurucu görgücülük",
      "Bayesçi onay kuramı"
    ]
  },
  "quiz": [
    {
      "question": "Beşinci geçitte modeller 30 ve 50 km/sa öngörüyor. Bu kez gösterge 40 km/sa okuyor ve hata en fazla 10 km/sa. Ne söyleyebilirsin?",
      "options": [
        "İkisi de kesinlikle yanlış.",
        "Hızı artan model doğru.",
        "İki değer de olası aralığın sınırlarında."
      ],
      "answer": 2,
      "explanation": "Olası hızlar 30 ile 50 km/sa arasında, uçlar da dâhil. İkisini de dışlayamazsın. Modellerin ayrışması kadar ölçümün hassasiyeti de önem taşıyor."
    },
    {
      "question": "Eğri uydurma örneğinde Kuram A y = 2x + 1, Kuram B ise A'ya c·x(x − 1)(x − 2)(x − 3) ekler. c = −0,25 iken B, x = 4 için ne öngörür?",
      "options": [
        "9,00",
        "3,00",
        "15,00",
        "Dört ölçüm bunu belirler, iki kuram aynı şeyi söyler"
      ],
      "answer": 1,
      "explanation": "Ek terim x = 0, 1, 2, 3'te sıfırdır, bu yüzden iki kuram dört ölçüme de tam uyar. x = 4'te çarpım 4·3·2·1 = 24 olur; B = 9 + 24 · (−0,25) = 3,00. Kaydırıcıyı −0,25'e getirince x = 4 için öngörü kutusu \"9,00 / 3,00\" gösterir. Veri seçimi yapmaz; seçimi yeni bir ölçüm ya da yalınlık gibi veri dışı bir ölçüt yapar."
    },
    {
      "question": "Mucize argümanının olasılıkçı okumasında P(başarılı | doğru) ile P(başarılı | yanlış) aynı kalırken aday kuramlar içinde doğru olanların payı (taban oranı) düşerse ne olur?",
      "options": [
        "Başarılı bir kuramın doğru olma olasılığı değişmez; olabilirlik oranı aynıdır.",
        "Başarılı bir kuramın doğru olma olasılığı düşer; başarılı kuramların daha büyük bir kısmı yanlış olur.",
        "Olasılık artar, çünkü başarı daha nadir ve değerli hale gelir.",
        "Hesap tanımsız olur, çünkü taban oranı olasılık değildir."
      ],
      "answer": 1,
      "explanation": "Sonsal olasılık hem olabilirliklere hem taban oranına bağlıdır. 0,95 ve 0,05 sabitken taban oranı 0,50'den 0,01'e inince sonuç 0,950'den 0,161'e düşer. Taban oranı itirazı tam budur: bu oranı bilmeden başarıdan doğruluğa güvenle geçilemez. Gerçekçilerin bir kısmı argümanın böyle okunmaması gerektiğini savunur."
    }
  ],
  "next": [
    {
      "href": "epistemoloji.html",
      "title": "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım",
      "why": "Bu sayfanın bilerek atladığı temel: Hume'un tümevarım sorunu, yeşmavi, kuzgun paradoksu ve Bayesçi doğrulama; Lakatos'un \"yeni olgu\" sorusunun akrabası olan eski kanıt sorunu da orada."
    },
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem, Ölçme ve Belirsizlik: Basamak, Yayılım, Hata ve Uydurma",
      "why": "Duhem'in yardımcı varsayımlarının laboratuvardaki hali: ölçüm belirsizliği, hata yayılımı ve gerçek veriye eğri uydurma."
    },
    {
      "href": "bilim-tarihinden-deneyler.html",
      "title": "Bilim Tarihinden Deneyler: Eratosthenes, Galileo, Kepler, Cavendish, Rømer",
      "why": "Kuhn'un çizelgelerindeki Kepler ve Galileo'nun yanında Eratosthenes, Cavendish ve Rømer'in ölçümlerini kendin yeniden yap."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Yanlışlamanın istatistikteki karşılığı: bir sıfır hipotezini ne zaman reddettiğimiz, hata türleri ve bir testin gücü."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Science and Pseudo-Science",
      "url": "https://plato.stanford.edu/entries/pseudo-science/",
      "note": "Viyana Çevresi, Popper'ın örnekleri ve onlara itirazlar, Kuhn'un bulmaca ölçütü, Laudan ve çok ölçütlü yaklaşımlar (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Underdetermination of Scientific Theory",
      "url": "https://plato.stanford.edu/entries/scientific-underdetermination/",
      "note": "Duhem'in bütüncülüğü, Quine'ın 1951 yazısı, karşıtlı eksik belirlenim ve van Fraassen'in mutlak hız örneği (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Thomas Kuhn",
      "url": "https://plato.stanford.edu/entries/thomas-kuhn/",
      "note": "Olağan bilim, disiplin matrisi ve örnekler, üç tür ölçüşemezlik, 1977'deki beş değer (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Scientific Realism",
      "url": "https://plato.stanford.edu/entries/scientific-realism/",
      "note": "Putnam'ın mucize argümanı, Laudan'ın kötümser tümevarımı, yapısal gerçekçilik, varlık gerçekçiliği ve kurucu görgücülük (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Ayrılan iz üzerinde": {
      "at": 580,
      "question": "Beşinci geçitte beyaz halka hangi çizgiye ulaştı? Öteki çizgiyle arasında kaç km/sa fark var?",
      "description": "Halka turkuaz çizgide 50’ye geldi. Sarı kesikli çizgi 30’da, aradaki fark 20 km/sa."
    },
    "Ortak iz üzerinde": {
      "at": 580,
      "question": "İkinci geçitte halkadan kaç çizgi geçiyor? Aynı işaret beşinci geçitte neyi ayırırdı?",
      "description": "Gösterge 20 ± 2 km/sa okuyor. İkinci geçitte sarı ve turkuaz çizgiler 20’de çakışıyor."
    }
  }
};
