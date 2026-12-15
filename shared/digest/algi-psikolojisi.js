window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["algi-psikolojisi"] = {
  "slug": "algi-psikolojisi",
  "title": "Algı Psikolojisi: Duyumu Ölçmek",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Kanatları değiştir, iki çizgiyi gözüne eşit gelene kadar ayarla. Kendi ölçümlerinde ilk bakışın, başlangıç noktasının ve tekrarın payını araştır.",
  "hook": "İki çizginin eşit göründüğü anı sen seçseydin cetvelde kaç birim okurdun? Önce göz kararıyla dene. Sonra kanatları kaldırıp aynı yargıyı yeniden ver.",
  "predict": "Uçlardaki kanatlar bu yöndeyken üst çizgi mi, alt çizgi mi daha uzun görünüyor? Cetvel geldiğinde ne bekliyorsun?",
  "transfer": {
    "prompt": "Sessiz bir kayıtta kuş sesi arayan dinleyiciye her doğru bildirim için ödül veriliyor. Hem doğru bildirimler hem yanlış alarmlar arttı. Kulağı daha mı duyarlı oldu?",
    "answer": "Dinleyici, emin olamadığı sesleri de kuş sesi olarak işaretlemeye başlamış olabilir. Duyarlılığın değişip değişmediğini incelemek için kuş sesi bulunan ve bulunmayan kayıtlardaki yanıt oranlarını birlikte değerlendirmek gerekir."
  },
  "bigIdea": "Cetvel fiziksel uzunluğu gösterir. “Eşit görünüyor” dediğin ayar ise algına dair bir ipucudur. İki ölçüyü karşılaştırmak için aynı koşulda birkaç kez dene. Ayarlarının ortalamasına ve birbirinden ne kadar uzaklaştığına birlikte bak.",
  "story": [
    "Elinde iki şerit var. Birini kısaltıp uzatabiliyorsun. Gözüne eşit geldikleri anda duruyorsun. Şimdi bir arkadaşın ayarı bozuyor. Aynı noktayı yeniden bulabilecek misin? Birkaç kez denediğinde iki ayrı soru ortaya çıkar. Cetvelden hep aynı yönde mi uzaklaşıyorsun? Bir denemeden ötekine kararın ne kadar oynuyor?",
    "Bu iki soruyu ayırmak psikofiziğin işidir. Dokunma duyusunu araştıran Ernst Heinrich Weber, iki temasın hangi uzaklıkta ayrı ayrı hissedildiğini de iki ağırlık arasındaki farkın ne zaman fark edildiğini de inceledi. Örneğin hafif bir çantaya eklediğin kitabı fark ederken ağır çantaya eklediğinde fark etmeyebilirsin. Pek çok koşulda fark eşiğinin başlangıçtaki büyüklüğe oranı yaklaşık sabit kalır. Gustav Theodor Fechner bu ilişkiyi duyumu ölçeklemek için kullandı.",
    "Yüzyılın sonunda yanılsamalar da ölçme masasına geldi. Ludimar Hermann 1870'te ızgara kesişimlerindeki hayalet lekeleri bildirdi; sosyolog Franz Carl Müller-Lyer 1889'da kanatlı çizgilerini yayımladı; Hermann Ebbinghaus'un çevrelenmiş daireleri İngilizce konuşulan dünyaya Titchener'in 1901 tarihli bir ders kitabıyla yayıldı. Kafe duvarının adı ise Bristol'den gelir: Richard Gregory'nin ekibinden Steve Simpson etkiyi St Michael's Hill'in eteğindeki bir kafenin duvar karolarında fark etti; desenin bir sürümünü ise Hugo Münsterberg 1894'te tarif etmişti. Etkilerin varlığı sağlamdır, açıklamaları ise bugün de tartışılır.",
    "Yirminci yüzyıl ölçmenin kendisini sorguladı. 1950'lerde radar araştırmalarından çıkan <strong>sinyal saptama kuramı</strong> (Peterson, Birdsall ve Fox; psikolojideki temelini Tanner, Swets ve Green attı) \"gördüm\" demenin yalnızca görmeye değil, karara da bağlı olduğunu gösterdi; Green ile Swets 1966'da eski eşik yöntemlerini duyarlılığı yanıt eğiliminden ayıramadıkları için eleştirdi. W. E. Hick 1952'de, R. Hyman 1953'te tepki süresini yeni doğan bilgi kuramının diliyle, bit cinsinden yazdı. S. S. Stevens 1957'de \"On the psychophysical law\" makalesinde insanlara izlenimlerini doğrudan sayıyla söyletti ve Fechner'in logaritmasına karşı bir kuvvet yasası savundu. Bu sayfanın beş sekmesi bu beş yöntemin her birini senin üzerinde dener."
  ],
  "core": [
    {
      "heading": "Eşit görünenle eşit olan",
      "body": "Üst çizginin boyunu %100 kabul et. Alt çizgiyi %106, %108 ve %110’a getirdiğinde eşit gördüysen bu üç ayarın ortalaması %108 olur. <strong>Öznel eşitlik noktanı</strong> böyle tahmin edebilirsin. Fiziksel eşitlikten sekiz yüzde puanı uzaktasın. Aynı ortalamayı %98, %108 ve %118 ile de bulursun. İkinci dizide ayarlar çok daha dağınık. Tek başına ortalama bu farkı saklar. Başlangıç uzunluğunu değiştirerek yeniden dene ve yalnızca aynı kanat ayarıyla yaptığın ölçümleri bir araya getir.",
      "formula": "sapma = <span class=ov>x</span> − gerçek,  SH = s / √n,  t = sapma / SH",
      "formulaNote": "Burada kullandığın ortalama, aynı koşulda yaptığın n ayardan hesaplanır. s bu ayarların standart sapması, SH ise ortalamanın standart hatasıdır. SH sıfırsa son oranı hesaplayamazsın."
    },
    {
      "heading": "Weber yasası ve %70,7'ye yerleşen merdiven",
      "body": "Fark edilebilir en küçük fark (<strong>FEF</strong>) Δ, standart uyaran S ile orantılı büyür; oranları k (Weber oranı) orta büyüklükteki uyaranlarda yaklaşık sabittir, eşiğe yakın çok zayıf uyaranlarda ise bozulur. \"Eşik\" de keskin bir çizgi değildir: doğru yanıt olasılığı farkla birlikte yumuşak bir S eğrisi (<strong>psikometrik fonksiyon</strong>) boyunca yükselir ve eşik bu eğrinin seçilmiş bir noktasıdır. Uyarlamalı <strong>2 aşağı 1 yukarı</strong> merdiveni bu noktayı kendiliğinden bulur: iki doğru üst üste gelince fark küçülür, tek yanlışta büyür. Merdiven, aşağı inme olasılığının (p²) yukarı çıkma olasılığına (1 − p²) eşit olduğu düzeyde dolaşır.",
      "formula": "Δ = k·S,  p² = 1 − p² ⇒ p = √½ ≈ %70,7",
      "formulaNote": "\"Hangisi uzun?\" diye soran <strong>zorunlu seçim</strong>, \"fark var mı?\" sorusundaki temkinli ya da atak olma eğilimini ölçümden çıkarır."
    },
    {
      "heading": "Fechner'in logaritması ve Stevens'ın kuvveti",
      "body": "Fechner Weber'in oranını bir birim gibi kullandı: her FEF duyumda eşit bir adımsa, dψ = α·dS/S yazılabilir; integral alınınca duyum uyaranın logaritmasıyla büyür. Aynı fikir sayarak da görülür: her adımda uyaran (1 + k) katına çıkıyorsa, S₀'dan S'ye n = ln(S/S₀)/ln(1 + k) adım vardır. Bu türetmenin dayanağı, \"her FEF öznel olarak eşittir\" varsayımıdır ve doğrudan sınanmamıştır. Stevens başka yoldan gitti: insanlara izlenimlerini sayıyla söyletti (<strong>büyüklük kestirimi</strong>) ve ortalama yanıtların ψ = k·Sᵃ kuvvet yasasına uyduğunu buldu. Kuvvet yasası log–log eksende eğimi a olan bir doğrudur, logaritma yasası ise yarı-log eksende. Üs a &lt; 1 ise duyum sıkışır (alan için 0,7), a &gt; 1 ise genişler (elektrik şoku için 3,5).",
      "formula": "Fechner: ψ = α·ln(S/S₀)  ·  Stevens: ψ = k·Sᵃ ⇔ ln ψ = ln k + a·ln S",
      "formulaNote": "İkisi de iki parametrelidir. Hangisinin \"doğru\" olduğu tartışmalıdır: üsler gözlemcilerin ortalamasından uydurulur, insanların sayıları gerçekten oran ölçeği gibi kullanıp kullanmadığı da sorgulanır."
    },
    {
      "heading": "Sinyal saptama: duyarlılık d′ ve ölçüt c",
      "body": "Her denemede gözlemcinin içinde rastgele bir <strong>iç tepki</strong> oluşur. Eşit varyanslı modelde gürültü denemelerinde bu tepki N(−d′/2, 1), sinyal denemelerinde N(+d′/2, 1) dağılımından gelir; tepki ölçüt c'yi aşarsa \"var\" denir. İsabet oranı H = Φ(d′/2 − c), yanlış alarm oranı F = Φ(−d′/2 − c) olur. Bu iki denklem tersine çevrilince ölçülen oranlardan iki ayrı sayı çıkar: <strong>d′</strong> sinyalin gürültüden ne kadar ayrıştığını, <strong>c</strong> ne kadar kanıtla \"var\" dendiğini söyler. Ölçüt kaydıkça (H, F) noktası sabit d′'nün <strong>ROC eğrisi</strong> boyunca kayar; eğrinin altındaki alan Φ(d′/√2)'dir ve rastgele bir sinyal denemesinin tepkisinin rastgele bir gürültü denemesininkinden büyük olma olasılığına eşittir.",
      "formula": "d′ = z(H) − z(F),  c = −[z(H) + z(F)] / 2,  AUC = Φ(d′/√2)",
      "formulaNote": "z = Φ⁻¹, standart normal dağılımın tersi. %0 ya da %100 oranlarda z sonsuza gitmesin diye sayfa her sayıma 0,5, her toplama 1 ekler (log-doğrusal düzeltme)."
    },
    {
      "heading": "En iyi ölçüt: önsel olasılık ve ödüller",
      "body": "Hangi ölçüt \"doğrudur\"? Gözlemcinin amacına bağlıdır. Eşit varyanslı modelde, x iç tepkisinin sinyalden gelme olabilirliğinin gürültüden gelme olabilirliğine oranı ℓ(x) = e<sup>d′·x</sup>'tir. Doğru yanıtları en çoklamak için \"var\" demek, sinyalin sonsal olasılığı yarıyı aştığında, yani ℓ(x) &gt; (1 − p)/p olduğunda doğrudur (p sinyal olasılığı). Sınırda x = c koyup logaritma alınca en iyi ölçüt çıkar. Sinyal sıksa (p = 0,75) ölçüt sola kayar: daha az kanıtla \"var\" demek akıllıcadır. Ödüller ve cezalar da işe karışırsa (bir alarmı kaçırmak yanlış alarmdan pahalıysa), oranın sağ yanı ödemelerle çarpılır. Yani ölçütü kaydırmak bir hata değil, çoğu zaman rasyonel bir karardır.",
      "formula": "c* = ln β / d′,  β = [(1 − p)/p] · [(D<sub>DR</sub> + M<sub>YA</sub>) / (D<sub>İ</sub> + M<sub>K</sub>)]",
      "formulaNote": "D: doğru ret ve isabetin değeri, M: yanlış alarmın ve kaçırmanın maliyeti. Ödüller simetrikse ikinci çarpan 1'dir ve sayfanın formülü c* = ln((1 − p)/p)/d′ kalır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#panel-il\">Yanılsamalar</a> bölümünde üst çizgi sabit. Animasyonda iki gövdeyi birlikte ölçtün. Şimdi yalnızca alttakinin boyunu sen belirleyeceksin. Ardından <a href='#mozaik-merkezi-atolyesi'>iki mozaiğin merkezlerini karşılaştır</a> ve ilk izlenimini kaydet. Beş deneyde kendi yanıtlarını benzetilmiş gözlemcinin sonuçlarıyla karşılaştırabilirsin. Aynı tohumla tekrarlandığında model aynı sonuçları verir. R tuşu seçili deneyin ayarlarını başa alır ve yanıtlarını korur.",
    "experiments": [
      {
        "title": "Müller-Lyer'i kendi gözünde ölç",
        "predict": "Alttaki çizgiyi eşit görmek için hangi yönde ayarlayacağını tahmin et. Karşılaştırma çizgisinin kanatlarını kaldırınca ne bekliyorsun?",
        "do": "Müller-Lyer çiziminde alt çizgiyi ayarla ve <strong>Eşit görünüyor</strong> düğmesine bas. En az üç kez tekrarla. Uçları <strong>Kanatsız düz çizgi</strong> yapıp bir dizi daha kaydet.",
        "observe": "İki ayarın ortalamasını deneme listesinin üstünde bul. Hangisi %100’e daha yakın? Her iki çizgiden de kanatları kaldırmak istersen kanat uzunluğunu sıfıra getir.",
        "explain": "Bu kez deneyde senin kararın değişken. Aynı ayarla yaptığın denemeler bile farklı çıkabilir. Sonuçlarını karşılaştırırken başlangıç boyunu ve her grupta kaç deneme olduğunu da dikkate al."
      },
      {
        "title": "Weber oranı ve kısa merdivenin yalanı",
        "predict": "Benzetilmiş gözlemcinin Weber oranı k = %3,00. 200 merdivenin eşik ortalaması buna ne kadar yakın çıkar? Klasik \"dönüşlerin ortalaması\" kestirimi de aynı yere mi düşer?",
        "do": "02 · Weber yasası sekmesinde ayarlar varsayılandayken (<strong>Gözlemcinin Weber oranı k</strong> 0,030, tohum 1, <strong>Merdiven uzunluğu</strong> \"Orta: 8 dönüş\") <strong>200 merdiven yürüt</strong>. Sonra merdiven uzunluğunu \"Kısa: 6 dönüş\" ve \"Uzun: 12 dönüş\" yap. Ardından kendin <strong>Başlat</strong>'a basıp S = 60 ve S = 240 birimle birer merdiven yap (üst/alt düğmeleri ya da ↑/↓ okları).",
        "observe": "8 dönüşte <strong>Benzetilmiş gözlemci: ölçülen k</strong> %2,91 (ss %0,90; ortalama 34,9 deneme), kuram %3,00, fark −%3,2; dönüş ortalaması ise %4,20 (+%40). 6 dönüşte en çok olabilirlik eşiği %2,90, dönüş ortalaması %4,43 (+%48); 12 dönüşte %2,92 ve %3,89 (+%30). Kendi merdivenlerinde <strong>Senin Weber oranın k</strong> kartı bütün S'lere başlangıçtan geçen doğruyu uydurur; grafikte noktalarının o doğruya yaslanıp yaslanmadığına bak.",
        "explain": "Merdiven %25'lik büyük bir farktan başlar ve kısa bir koşuda dönüşlerin çoğu iniş yolunda, eşiğin üstünde kalır; dönüş sayısı arttıkça bu sapma azalır. Sayfa bu yüzden eşiği bütün denemelere en çok olabilirlikle uydurulan psikometrik eğrinin %70,7 noktasından okur; kalan −%3'lük sapma da raporlanır. Tek bir merdivenin eşiği yaklaşık ±%30 oynar: S = 60 ve S = 240'taki Δ/S'lerin arasındaki fark bundan büyük değilse Weber'i çürütmüş olmazsın. Çok küçük farklarda ekranın piksel sınırına da çarparsın; durum satırı bir pikselin kaç birim olduğunu yazar."
      },
      {
        "title": "Alanları sayıyla söyle: logaritma mı, kuvvet mi?",
        "predict": "Alanı soldakinin 4 katı olan bir daireye 400 mü dersin, daha az mı? On yanıtına kuvvet yasası mı, logaritma yasası mı daha iyi uyacak?",
        "do": "03 · Fechner ve Stevens sekmesinde on daire için <strong>Sağdaki dairenin alanı, soldaki 100 ise kaç?</strong> kutusuna izlenimini yaz ve <strong>Tahmini gir</strong>. Bitince <strong>Eksenler</strong> menüsünü \"Log–log\" ile \"Yarı-log\" arasında değiştir. Benzetilmiş gözlemciye bak (üs 0,70, tohum 1), sonra <strong>Yeni benzetim</strong>'e bas. Son olarak <strong>Fechner'in sayımı</strong>'nda uyaran oranını 2 kattan 100 kata çıkar.",
        "observe": "Tohum 1'de benzetilmiş gözlemcinin uydurulan üssü 0,826 (kuram 0,70, fark +0,126); kuvvet ve logaritma yasalarının KOK hataları 22,3 / 50,2, yani \"kuvvet yasası daha iyi uyuyor\". Tohum 2'de üs 0,644 çıkar. Bu bir yanlılık değil, örnekleme saçılmasıdır: σ = 0,2'lik log gürültü ve bu on oranla eğimin standart hatası yaklaşık 0,064'tür; tohum 1 kuramdan yaklaşık iki standart hata yukarıda kalmıştır, 200 tohumun ortalaması ise 0,70'tir. Fechner sayacı k = 0,030 iken 2 kat için 23,4 FEF, 100 kat için yalnız 155,8 FEF verir. Senin üssünün kartı Stevens'ın görsel alan değeri 0,7'yi yanına koyar.",
        "explain": "a &lt; 1 sıkıştırmadır: büyük daireleri olduklarından küçük, küçükleri olduklarından büyük söylersin. Her yasa kendi ekseninde düz bir doğrudur; veri hangisinde daha düz duruyorsa o model daha iyi uyar. Ama on yanıt, iki iki-parametreli modeli kesin ayırmak için azdır. Fechner sayacı logaritmanın imzasını gösterir: her ikiye katlama aynı sayıda adım ekler (k = 0,030'da 23,4); 100 kat, 2 katın yaklaşık 6,6 katı adımdır, 50 katı değil."
      },
      {
        "title": "Beklenti görmeyi değil, kararı kaydırır",
        "predict": "Lekenin sık geldiğini (%75) bildiğinde daha mı iyi görürsün, yoksa yalnız daha sık mı \"var\" dersin? d′ mi değişir, c mi?",
        "do": "04 · Sinyal saptama sekmesinde varsayılan benzetimi oku (<strong>Duyarlılık d′</strong> 1,5, <strong>Ölçüt c</strong> 0,00, sinyal olasılığı %50, 1000 deneme). Benzetimin <strong>Sinyal olasılığı</strong>'nı %75 yap, sonra <strong>Doğruluğu en çoklayan ölçüt</strong>'e bas. Ardından kendin aynı <strong>Lekenin gücü</strong> ile önce %25, sonra %75 sinyal olasılığında birer blok yap (V ve Y tuşları da çalışır).",
        "observe": "Varsayılanda H %75,4 (377/500; kuram %77,3), F %21,0 (105/500; kuram %22,7), d′ 1,49, c 0,06, ROC altındaki alan %85,6, doğru yanıt oranı %77,2. %75'e geçince ölçüt hâlâ 0 iken doğruluk %76,3, en iyi ölçütte kuram %82,5 der. Düğme ölçütü −0,75'e çeker (c* = −0,73, kaydırıcının 0,05'lik adımına yuvarlanmış): H %93,5, F %52,4, d′ 1,45, c −0,78, doğruluk %82,0. ROC'ta nokta aynı eğri boyunca sağ üste kaydı.",
        "explain": "Yanlış alarmlar artarken doğruluk yükseldi, çünkü sinyal sıkken \"var\" demek daha az kanıt ister; bu bir ödünleşimdir, görme gücü (d′) değişmemiştir. Kendi bloklarında da d′ benzer kalıp c değişiyorsa, kararın gördüğünden değil beklentinden etkilenmiştir. Dikkat: %50 sinyal olasılıklı 32 denemelik bir blokta her orana yalnız 16 deneme düşer; H ≈ %75 iken standart hatası yaklaşık 11 puan, d′'nün standart hatası da yaklaşık 0,5'tir. Bloklar arasındaki 0,3–0,4'lük d′ farkları bu yüzden rastlantı olabilir; c'deki büyük kaymaya bak."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir gözlem, iki soru",
      "body": "Bir kez tam %100’ü bulabilirsin. Bir sonraki denemede nerede duracağını anlamak için önceki ayarlarının ne kadar değiştiğini de bilmen gerekir."
    },
    {
      "title": "Radar ekranından psikoloji laboratuvarına",
      "body": "Sinyal saptama kuramının erken çalışmalarının çoğu radar araştırmacılarınındı: gürültülü bir ekranda bir uçağın izini seçme sorunu, sesi duyma ya da bir lekeyi görme sorunuyla aynı matematiğe sahipti. OpenStax'ın psikoloji kitabı kuramın ilk kullanımlarından birinin hava trafik denetçilerinin radardaki izleri saptamasını iyileştirmek olduğunu yazar. Bugün aynı d′ ve ROC, tanı testlerinden bellek deneylerine uzanan geniş bir alanın ortak dilidir."
    },
    {
      "title": "Seçenek sayısı değil, bit",
      "body": "Hick'in 1951'de başladığı deneylerde on lamba on Morse anahtarına bağlıydı. Tepki süresi seçenek sayısıyla değil, logaritmasıyla, yani seçeneklerin taşıdığı bilgiyle (bit) doğrusal arttı. Yasanın sınırları da öğreticidir: rastgele dizilmiş bir listede aramak doğrusal zaman alır, alışılmış sözel tepkilerde ve göz hareketlerinde artış çok azdır ya da hiç yoktur."
    }
  ],
  "worked": {
    "title": "Bir işareti seçmekle “var” demeyi ayırmak",
    "prompt": "İşaret bulunan 16 denemenin 12’sinde, yalnızca gürültü bulunan 16 denemenin dördünde “var” dedin. Duyarlılığı, karar ölçütünü ve ROC eğrisinin altındaki alanı hesapla. İşaret olasılığı %75’e çıkarsa iki hata türünün bedeli eşitken doğruluğunu hangi ölçütle en çok artırabilirsin?",
    "steps": [
      "İsabet oranı 12/16, yanlış alarm oranı 4/16. Sayfadaki düzeltmeyi uygula. Her iki kesrin payına 0,5 ve paydasına 1 ekleyince H ≈ 0,735 ve F ≈ 0,265 elde edersin.",
      "z değerleri: z(0,735) ≈ +0,629 ve z(0,265) ≈ −0,629. Buradan d′ = 0,629 − (−0,629) ≈ 1,26 ve c = −(0,629 − 0,629)/2 = 0,00: ölçüt tam ortada, okur ne temkinli ne atak.",
      "ROC altındaki alan Φ(d′/√2) = Φ(0,889) ≈ 0,813: rastgele bir sinyal denemesinin iç tepkisi, rastgele bir gürültü denemesininkinden %81 olasılıkla büyüktür. (Düzeltme d′'yü biraz küçültür; ham oranlarla z(0,75) − z(0,25) = 1,35 çıkardı.)",
      "p = 0,75 için en iyi ölçüt: c* = ln((1 − 0,75)/0,75)/d′ = ln(1/3)/1,258 = −1,099/1,258 ≈ −0,87. Bu ölçütte H = Φ(d′/2 − c*) = Φ(1,50) ≈ %93,3 ve F = Φ(−d′/2 − c*) = Φ(0,24) ≈ %59,7.",
      "Doğruluk: c = 0'da 0,75·0,735 + 0,25·(1 − 0,265) = 0,735; c*'da 0,75·0,933 + 0,25·(1 − 0,597) ≈ 0,801. Sayfada sınamak için benzetimde d′ 1,3, sinyal olasılığı %75 seçip <strong>Doğruluğu en çoklayan ölçüt</strong>'e bas: ölçüt c* = ln(1/3)/1,3 ≈ −0,85'e yuvarlanır."
    ],
    "result": "Duyarlılık d′ ≈ 1,26 ve eğri altındaki alan yaklaşık %81. İşaret olasılığı %75 olduğunda karar ölçütünü 0’dan −0,87’ye çekersen bu modelde doğruluk %73,5’ten %80,1’e yükselir. Yanlış alarmlar da artar. Daha sık “var” demek, aynı duyarlılıkla farklı bir sonuç verdi."
  },
  "misconceptions": [
    {
      "myth": "Yanılsamaya kanan kişinin gözünde ya da dikkatinde bir kusur vardır.",
      "truth": "Yanılsamalar sistematiktir ve hemen herkeste görülür; bildiğin hâlde sürer. Eşzamanlı karşıtlıktaki iki kare ve Hermann ızgarasının sokakları piksel düzeyinde aynıdır (çizime dokunup gerçek değeri okuyabilirsin). Bunlar görme sisteminin bağlamı kullanma biçiminin yan ürünleridir; nedenleri hâlâ tartışılır, ama bir \"bozukluk\" belirtisi değildir."
    },
    {
      "myth": "Eşik keskin bir çizgidir: altını hiç görmezsin, üstünü hep görürsün.",
      "truth": "Doğru yanıt olasılığı farkla birlikte yumuşak bir eğri boyunca yükselir; eşik, bu eğrinin seçilmiş bir noktasıdır (merdivende %70,7). Eşiğin biraz altında da şanstan iyi yanıt verirsin, üstünde de bazen yanılırsın."
    },
    {
      "myth": "Daha sık \"var\" diyen gözlemci daha iyi görüyordur.",
      "truth": "İsabet oranı tek başına duyarlılığı söylemez; yanlış alarmlar da birlikte artıyorsa yalnızca ölçüt kaymıştır. Sinyal saptama kuramı bu yüzden iki sayı verir: d′ duyarlılığı, c karar eğilimini ölçer. Benzetimde ölçütü 0'dan −0,75'e çekmek kuramda isabeti %77,3'ten %93,3'e çıkarır, d′ ise 1,5'te kalır."
    },
    {
      "myth": "Ekranda ölçtüğüm tepki süresi saf olarak benim beynimin hızıdır.",
      "truth": "Ekran görüntüyü bir sonraki yenilemede gösterir (60 Hz'de 16,7 ms'ye kadar), dokunmatik ekran ve işletim sistemi onlarca milisaniye ekleyebilir. Bu sabit gecikmeler kesişimi (a) büyütür, eğimi (b) değiştirmez: benzetimde 60 ms gecikme kuram kesişimini 247 ms'den 307 ms'ye taşır, eğim 150 ms/bit kalır. Sonuç bir yeteneğin ya da sağlığın ölçüsü de değildir."
    }
  ],
  "glossary": [
    {
      "term": "Psikofizik",
      "definition": "Fiziksel uyaran ile onun yarattığı duyum arasındaki ilişkiyi nicel olarak ölçen bilim dalı; adını Fechner 1860'ta koydu."
    },
    {
      "term": "Öznel eşitlik noktası (ÖEN)",
      "definition": "Karşılaştırma uyaranının standarda eşit göründüğü fiziksel değer; fiziksel eşitlikten farkı yanılsamanın büyüklüğüdür."
    },
    {
      "term": "Fark edilebilir en küçük fark (FEF)",
      "definition": "İki uyaranın belirlenmiş bir olasılıkla (burada %70,7) ayırt edildiği en küçük fark; fark eşiği de denir."
    },
    {
      "term": "Weber oranı (k)",
      "definition": "Fark eşiğinin standart uyarana oranı Δ/S; Weber yasasına göre orta büyüklükteki uyaranlarda yaklaşık sabittir."
    },
    {
      "term": "Psikometrik fonksiyon",
      "definition": "Doğru ya da \"var\" yanıtı olasılığını uyaran düzeyinin fonksiyonu olarak veren, S biçimli eğri."
    },
    {
      "term": "Duyarlılık (d′)",
      "definition": "Sinyal ve gürültü iç tepki dağılımlarının ortalamaları arasındaki uzaklık, gürültünün standart sapması biriminde: d′ = z(H) − z(F)."
    },
    {
      "term": "ROC eğrisi",
      "definition": "Sabit duyarlılıkta ölçüt kaydıkça izlenen (yanlış alarm, isabet) noktalarının eğrisi; altındaki alan Φ(d′/√2)'dir."
    },
    {
      "term": "Hick–Hyman yasası",
      "definition": "Seçimli tepki süresinin, eşit olası seçeneklerin taşıdığı bilgiyle doğrusal arttığını söyleyen kural: TS = a + b·log₂ n."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Psikoloji lisansında bu sayfanın yöntemleri <strong>Deneysel Psikoloji</strong> ve <strong>Duyum ve Algı</strong> derslerinin omurgasıdır. Orada psikometrik fonksiyon bir eşik ve bir eğimle birlikte en çok olabilirlikle uydurulur (bu sayfanın Weber sekmesinin yaptığı gibi), dalgınlık hataları modele eklenir ve uyarlamalı yöntemlerin yanlılıkları benzetimle incelenir. Sinyal saptama, <strong>İstatistik</strong> dersindeki I. ve II. tür hatayla ve karar kuramıyla birleşir: isabet testin gücüne, yanlış alarm anlamlılık düzeyine karşılık gelir; en iyi ölçüt bir olabilirlik oranı testidir.",
      "<strong>Bilişsel Psikoloji</strong> ve <strong>Bilişsel Sinirbilim</strong> derslerinde tepki süresi dağılımlarının biçimi (bu sayfanın kullandığı ex-Gauss gibi) ve hız–doğruluk ödünleşimi, kanıtın zamanla biriktiği karar modelleriyle açıklanır. Eşit olmayan varyanslı sinyal saptama, güven derecelendirmeleriyle çizilen z-ROC eğrileri ve tanı testlerinin değerlendirilmesi de buradan devam eder. Fechner–Stevens tartışması ise ölçme kuramına, yani bir sayının ne zaman gerçekten bir büyüklüğü ölçtüğü sorusuna açılır."
    ],
    "topics": [
      "Psikometrik fonksiyon uydurma",
      "Uyarlamalı psikofizik yöntemler",
      "Sinyal saptama ve karar kuramı",
      "z-ROC ve eşit olmayan varyans",
      "Bilgi kuramı ve tepki süresi",
      "Hız–doğruluk ödünleşimi",
      "Ölçme kuramı ve ölçek türleri"
    ]
  },
  "quiz": [
    {
      "question": "Weber oranı k = 0,030 olan bir gözlemci için Fechner'in sayımına göre uyaranın 2 katına çıkması 23,4 FEF'tir. Uyaran 4 katına çıkarsa kaç FEF olur?",
      "options": [
        "Yaklaşık 23",
        "Yaklaşık 47",
        "Yaklaşık 94",
        "Yaklaşık 70"
      ],
      "answer": 1,
      "explanation": "n = ln(S/S₀)/ln(1 + k) logaritmiktir: 4 kat iki ardışık ikiye katlamadır ve her ikiye katlama aynı sayıda adım ekler, 2 × 23,4 ≈ 46,9. Fechner'in sayacında 4 katı seçip doğrulayabilirsin. Bu yüzden 100 kat bile yalnız 155,8 FEF'tir."
    },
    {
      "question": "Bir okur aynı leke gücünde önce %25, sonra %75 sinyal olasılıklı birer blok yapıyor. Eşit varyanslı model doğruysa ve okur beklentisini kullanıyorsa ne görmeyi beklersin?",
      "options": [
        "d′ artar, c değişmez",
        "d′ benzer kalır, c azalır (daha sık \"var\")",
        "d′ ve c birlikte artar",
        "İsabet oranı değişmez, yalnız yanlış alarm azalır"
      ],
      "answer": 1,
      "explanation": "Sinyal olasılığı duyarlılığı değil karar ölçütünü etkiler: en iyi ölçüt c* = ln((1 − p)/p)/d′, p = 0,75'te negatiftir. Okur daha az kanıtla \"var\" der; isabet ve yanlış alarm birlikte artar ve ROC noktası aynı eğri boyunca kayar."
    },
    {
      "question": "Tepki süresi ölçümüne her denemede aynı 60 ms'lik cihaz gecikmesi ekleniyor. Hick–Hyman doğrusu TS = a + b·log₂ n'de ne değişir?",
      "options": [
        "Yalnız eğim b artar",
        "Yalnız kesişim a 60 ms artar",
        "a ve b ikisi de 60 ms artar",
        "Hiçbir şey değişmez"
      ],
      "answer": 1,
      "explanation": "Sabit gecikme her n'deki süreyi aynı miktarda kaydırır; doğru yukarı ötelenir ama eğimi değişmez. Benzetimde Sabit cihaz gecikmesi'ni 60 ms yapınca ölçülen b · a 150 · 254 ms'den 150 · 314 ms'ye geçer. Bu yüzden farklı cihazlarda eğim, mutlak süreden daha güvenilir bir karşılaştırmadır."
    }
  ],
  "next": [
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "İsabet ve yanlış alarmın istatistikteki adları: güç ve I. tür hata. p-değeri ve hata türleri sekmesinde ölçüt kaydırmanın bedelini binlerce tekrarla gör."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "En iyi ölçütün neden sinyal olasılığına bağlı olduğunun kökü: önsel, olabilirlik oranı ve tanı testinde sonsal olasılık."
    },
    {
      "href": "karar-ve-bilissel-yanliliklar.html",
      "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
      "why": "Algıdan yargıya: klasik karar problemlerini kendin yanıtla, beklenen fayda ve beklenti kuramını insanların gerçek seçimleriyle karşılaştır."
    },
    {
      "href": "bellek-ve-ogrenme.html",
      "title": "Bellek ve Öğrenme: Unutma Eğrisi, Seri Konum, Çalışma Belleği, Yanlış Anılar",
      "why": "Algıdan belleğe: Ebbinghaus'un unutma eğrisi, seri konum etkisi, rakam uzamı ve yanlış anılar; deneyler yine senin üzerinde, hiçbir şey kaydedilmeden."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Psychology 2e, 5.1 Sensation versus Perception",
      "url": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
      "note": "Mutlak eşik, fark eşiği, Weber yasası ve sinyal saptama kuramına giriş (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Weber–Fechner law",
      "url": "https://en.wikipedia.org/wiki/Weber%E2%80%93Fechner_law",
      "note": "Weber'in oranı, Fechner'in 1860 tarihli Elemente der Psychophysik'i ve logaritma yasası, yasaların zayıf ve güçlü uyaranlarda bozulması (İngilizce)."
    },
    {
      "title": "Wikipedia · Detection theory",
      "url": "https://en.wikipedia.org/wiki/Detection_theory",
      "note": "Radar kökenleri, Peterson–Birdsall–Fox, Tanner–Swets–Green ve Green–Swets 1966; duyarlılık, ölçüt ve ROC (İngilizce)."
    },
    {
      "title": "Wikipedia · Hick's law",
      "url": "https://en.wikipedia.org/wiki/Hick%27s_law",
      "note": "Hick (1952) ve Hyman (1953) deneyleri, TS = b·log₂(n + 1) biçimi ve yasanın istisnaları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Ters yönlü kanatlar": {
      "at": 495,
      "question": "Sol uçlar yaklaşırken alttaki çizginin hangi noktasını son kabul ettin?",
      "description": "İki gövde kayarak hizalanıyor. Üst çizgide kanatlar dışarı uzanıyor, alttakinde içeri dönüyor. Cetvel henüz gelmedi."
    },
    "Kanatsız uçlar": {
      "at": 795,
      "question": "Sarı ölçüm çizgisi iki gövdeyi nerede kesiyor?",
      "description": "Kanatlar yok. Sarı çizgi iki gövdeyi de cetvelin 120 ile 180 işaretleri arasında aynı hizada kesiyor."
    }
  }
};
