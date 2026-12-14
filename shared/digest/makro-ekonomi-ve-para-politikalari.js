window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["makro-ekonomi-ve-para-politikalari"] = {
  "predict": "Banknotu her teslim alan bir sonraki hizmeti onunla öderse yıl sonunda makbuzların toplamı kaç birim olur? Dolaşımda kaç banknot kalır?",
  "transfer": {
    "prompt": "Bir adada aynı banknotla 200 birimlik iki yeni hizmet satın alındı ve 200 birimlik eski borç kapatıldı. Başka üretim ya da ödeme yok. Banknotun el değiştirme sayısı ve gelir dolaşım hızı kaçtır?",
    "answer": "Banknot üç defa el değiştirdi. O yıl üretilmiş iki nihai hizmetin değeri ise 400 birim. Eski borcun anapara ödemesini bu toplama katmazsın. Ortalama para stoku 200 birim olduğundan gelir dolaşım hızı yılda 400 ÷ 200 = 2 devir çıkar."
  },
  "slug": "makro-ekonomi-ve-para-politikalari",
  "title": "Makroekonomi: Çarpan, Para, Faiz ve Büyüme Modelleri",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Dört makbuzun hepsi aynı banknotla ödenebilir mi? Para stokunu yıllık harcamadan ayır, fiyatlarla üretimin farklı koşullarda nasıl değiştiğini hesapla.",
  "hook": "Yılın son günü elindeki 200 birimlik banknotun seri numarasını geçen yılki fotoğrafında görüyorsun. Arada dört ayrı hizmet satın alınmış. Aynı banknotun geri dönmesi, bu yıl hiç harcama yapılmadığı anlamına mı gelir?",
  "bigIdea": "Para stokunu bir anda, harcamayı bir dönem boyunca ölçersin. Aynı para yıl içinde defalarca ödeme yapabilir. Yıllık harcamanın hangi kısmının fiyatlardan, hangi kısmının üretimden geldiğini öğrenmek için miktarları ayrıca izle.",
  "story": [
    "Ada bisikletinin frenlerini Bora’ya tamir ettirip 200 birim ödüyor. Bora aynı banknotla Cem’den piyano dersi alıyor. Cem, Deniz’in verdiği yüzme dersine katılıyor. Deniz de Ada’ya saçını kestiriyor. Yıl sonunda banknot yine Ada’da. Dört kişi de kendi ihtiyacı için o yıl üretilen bir hizmet satın aldı. Dört makbuzun toplamı 800 birim.",
    "Şimdi yılın bir gününü seç ve herkesin cebini say. Toplam 200 birim bulursun. Bu bir <strong>stok</strong> ölçüsü. Makbuzları topladığında ise yıl boyunca yapılan harcamayı, yani bir <strong>akımı</strong> ölçersin. İkisini birbirine bölersen yılda dört devir bulursun. Ödemeler altı ayda bir yapılsaydı aynı stok yılda iki ödeme karşılayacaktı.",
    "Her el değiştirmeyi ulusal gelire yazabilir misin? Bora banknotu eski bir borcunu kapatmak için Cem’e verseydi o anda yeni bir ders üretilmiş olmazdı. Bu yüzden gelir dolaşım hızını hesaplarken ilgili dönemin yurt içi nihai üretimini cari fiyatlarla ölçeriz. Banknotun elden ele kaç kez geçtiği ancak bu küçük örneğin koşullarında aynı sonucu verir.",
    "Büyük Buhran sırasında iktisatçıları uğraştıran sorulardan biri, bir kişinin harcamayı kısmakla başkasının gelirini ne kadar azalttığıydı. Keynes’in toplam talep açıklamasına buradan yaklaşabilirsin. Ada tamiri ertelerse Bora piyano dersinden vazgeçecek mi? Yanıtı, Bora’nın gelirinin ne kadarını harcadığına ve gelir kaybını hangi yollarla karşıladığına bağlı. Harcama çarpanı deneyinde zincirin bu halkasını değiştireceksin."
  ],
  "core": [
    {
      "heading": "Harcama çarpanı: sızdıran bir zincirin toplamı",
      "body": "Devlet 100 birim harcar; bu, birilerinin geliridir. Model şunu varsayar: her gelir lirasının t kadarı vergiye, vergiden kalanın (1 − c) kadarı tasarrufa, gelirin m kadarı da ithal mala gider. Yurt içinde bir sonraki kişiye geçen pay <strong>tur oranı</strong> q = c(1 − t) − m'dir. Gelirler 100, 100q, 100q², … diye küçülür; bu bir geometrik seridir ve toplamı 100/(1 − q) eder. Sayfanın açılış değerlerinde q = 0,5400, çarpan 2,1739'dur; ders kitaplarının 1/(1 − c) = 5'i yalnızca vergisiz ve ithalatsız sınırdır. Güzel bir denetim: zincir bittiğinde üç <strong>sızıntının</strong> toplamı tam enjeksiyona eşittir (43,4783 vergi + 34,7826 tasarruf + 21,7391 ithalat = 100). Model fiyatı ve faizi sabit, kapasiteyi atıl sayar. Kamu harcamasının özel harcamayı ne ölçüde <strong>dışladığı</strong> ise bu modelin içinden çıkmaz; sayfa onu serbest bir d parametresi yapar, çünkü Keynesyen, monetarist ve yeni klasik okumalar tam bu sayıda ayrışır.",
      "formula": "ΔY = (1 − d)·ΔG / (1 − q),  q = c(1 − t) − m<br>N turun toplamı: ΔY₁·(1 − q<sup>N</sup>)/(1 − q)",
      "formulaNote": "Sınırın %95'ine varmak için q<sup>N</sup> ≤ 0,05, yani N = ⌈ln 0,05 / ln q⌉ tur gerekir: q = 0,54 için 5, q = 0,80 için 14 tur. Çarpan büyüdükçe zincir de uzar."
    },
    {
      "heading": "Banknotun dolaşımı ile mevduat artışı nasıl ayrılır?",
      "body": "Ada’nın banknotuyla dört ödeme yapılınca para miktarı değişmedi. Mevduat modelinde ise sisteme eklenen para tabanı ΔB’nin nakit ve rezerv olarak nasıl dağıldığını izlersin. Her birim ek mevduat için halk cu kadar nakit, banka rr kadar zorunlu ve e kadar ek rezerv tutarsa bir birim mevduat artışı cu + rr + e kadar taban gerektirir. Para miktarındaki değişimi bulmak için mevduat artışına halkın elindeki nakit artışını da ekle. cu = 0,20 ve rr = 0,10 iken e sıfırsa 100 birim taban artışına 400 birim para artışı karşılık gelir. Ek rezerv oranını 0,30 yaparsan bu sonuç 200’e iner.",
      "formula": "ΔM = ΔB × (1 + cu) / (cu + rr + e)",
      "formulaNote": "Burada oranları sabit tuttuk. Bankaların hangi taleplere kredi açacağını ve rezervleri ne zaman edineceğini bu bilanço hesabı tek başına belirlemez."
    },
    {
      "heading": "Oranlar toplanmaz, çarpılır: ikiye katlanma ve reel faiz",
      "body": "Yıllık π enflasyonla fiyat düzeyi T yılda (1 + π)<sup>T</sup> katına çıkar; ikiye katlanma süresi logaritmayla bulunur. <strong>70 kuralı</strong> bu formülün kısaltmasıdır: ln 2 ≈ 0,693 ve küçük π için ln(1 + π) ≈ π. Bir sonraki terimi de alırsan ln(1 + π) ≈ π − π²/2 olur ve süre yaklaşık 69,3/π + 0,35 yıl çıkar (π yüzde olarak). Demek ki 70 kuralı %2 dolayında, 72 kuralı %8 dolayında neredeyse kusursuzdur; ikisi de yüksek enflasyonda süreyi kısa gösterir. %100 enflasyonda fiyatlar tam bir yılda ikiye katlanır, 70 kuralı 0,7 yıl der. Aynı çarpma mantığı faizde de geçerlidir. Bir yıl sonra paran (1 + i) katına, sepetin fiyatı (1 + π) katına çıkar; alabildiğin sepet sayısı bu ikisinin oranıdır. Irving Fisher'ın adıyla anılan bağıntı budur. 'Faiz eksi enflasyon' kısa yolu paydayı 1 sayar ve tam r·π kadar şaşar: %15 faiz ile %10 enflasyonda 0,4545 puan, %50 faiz ile %60 enflasyonda 3,75 puan.",
      "formula": "T₂ = ln 2 / ln(1 + π)<br>1 + r = (1 + i)/(1 + π) ⇒ r = (i − π)/(1 + π)",
      "formulaNote": "Formüllerde π ve i ondalık oranlardır (%10 için 0,10). (i − π) − r = r·π: kısa yolun hatası, reel faiz ile enflasyonun çarpımıdır. Model oranları yıllar boyunca sabit, faizi yılda bir kez bileşik sayar."
    },
    {
      "heading": "Taylor ilkesi: tek bir işaret, iki ayrı dünya",
      "body": "John Taylor 1993'te bir faiz kuralını tek satırda yazdı; özgün sayılarıyla (a = b = 0,5, r* = π* = 2) enflasyon hedefteyken faiz %4'tür. Kuralı okumanın yolu reel faize bakmaktır: enflasyon 1 puan artınca nominal faiz 1 + a puan artar, reel faiz a puan değişir. Sayfa bunu yalın bir dinamik modele bağlar. Reel faiz dengenin üstündeyse talep bir dönem sonra düşer (IS, eğim σ); talep düşükse enflasyon geriler (Phillips, eğim κ); beklenen enflasyon son gözlenen enflasyondur. Sapmalar için bu, 2 × 2'lik doğrusal bir fark denklemidir ve kaderini <strong>özdeğerleri</strong> belirler. Karakteristik polinomu λ = 1'de hesaplarsan tam κσa çıkar: a = 0 iken bir özdeğer tam 1'dir, şok hiç sönmez; a &gt; 0 iken sapma küçülür (açılışta özdeğerler 0,8431 ve −0,5931); a &lt; 0 iken büyür. Buna <strong>Taylor ilkesi</strong> denir. Aynı model çok büyük a'da salınımı da büyütür; bu, dönem uzunluğunun ve gecikmelerin sonucudur, genel bir yasa değil. Taylor denklemi betimleyici bir örnek olarak sunmuştu; r* ile çıktı açığı da gözlenemez, kestirilir.",
      "formula": "i = r* + π + a(π − π*) + b·y<br>λ² − (1 − κσa − σb)·λ − σb = 0",
      "formulaNote": "Bu modelde kararlılık koşulu (σb &lt; 1 iken): 0 &lt; a &lt; 2(1 − σb)/(κσ); açılıştaki σ = 1, κ = 0,5, b = 0,5 için 0 &lt; a &lt; 2. Yeni Keynesyen modeller benzer üç denklemi ileriye dönük beklentilerle kurar ve farklı dinamikler verir."
    },
    {
      "heading": "Solow modeli: birikim nerede durur?",
      "body": "Robert Solow ve Trevor Swan 1956'da birbirinden bağımsız olarak aynı modeli kurdu. Soru şuydu: bir ekonomi yalnızca makine biriktirerek sonsuza dek büyüyebilir mi? Modelde etkin işçi başına sermaye k, hasıla y = k<sup>α</sup>'dır. Tasarruf s·k<sup>α</sup> kadar yatırım getirir; yıpranma, nüfus artışı ve teknoloji ise k'yi (n + g + δ)·k hızıyla aşındırır. α &lt; 1 olduğu için yatırım eğrisi bükülür ve doğruyu tek bir noktada keser: <strong>durağan durum</strong> k*. Denklemin güzel bir sırrı var: z = k<sup>1−α</sup> = k/y dönüşümü onu doğrusal yapar, dz/dt = (1 − α)·[s − (n + g + δ)·z]. Sermaye–hasıla oranındaki açık bu yüzden her uzaklıkta aynı hızla, açılış değerlerinde 12,932 yılda yarılanır; k'nin kendisinde bu yalnızca durağan durumun yakınında doğrudur. Tasarruf oranını artırmak hasıla düzeyini kalıcı olarak yükseltir, uzun dönem büyüme oranını değiştirmez: o oran g'dir ve modele dışarıdan verilir. Durağan tüketimi en büyük yapan tasarruf oranı ise s = α'dır (<strong>altın kural</strong>). İçsel büyüme kuramları (Romer, Lucas) g'yi modelin içinde açıklamaya çalışır.",
      "formula": "dk/dt = s·k<sup>α</sup> − (n + g + δ)·k<br>k* = [s/(n + g + δ)]<sup>1/(1−α)</sup>,  t<sub>½</sub> = ln 2 / [(1 − α)(n + g + δ)]",
      "formulaNote": "Açılışta α = 0,33, s = 0,20, n + g + δ = 0,08 / yıl: k* = 2,5<sup>1/0,67</sup> = 3,9259 ve t<sub>½</sub> = 0,6931/0,0536 = 12,932 yıl. Altın kural: c* = (1 − s)·[s/(n + g + δ)]<sup>α/(1−α)</sup>; ln c*'nin s'ye göre türevini sıfırlarsan s = α çıkar. Para, işsizlik, dış ticaret ve kurumlar modelde yoktur."
    }
  ],
  "lab": {
    "intro": "Önce <strong>Enflasyon, faiz, Taylor kuralı</strong> bölümündeki MV = PY hesabını aç. M ortalama para stoku, V yıllık gelir dolaşım hızı, P fiyat düzeyi ve Y reel üretim. Başlangıç değerleriyle animasyondaki dört makbuzun toplamını bul. Sonra bir değişkeni oynatıp uyumu hangi değişkenin sağlayacağını seç. Harcama çarpanında bir ödemeden ne kadar yeni harcama doğduğuna, Solow modelinde ise bugünkü tasarrufun gelecek üretime katkısına bak. Bütün tutarlar öğretim amacıyla seçildi.",
    "experiments": [
      {
        "title": "Çarpan 5 mi, 2,17 mi, yoksa 1 mi?",
        "predict": "Ek gelirinin %80’ini harcayan bir tüketicinin bu harcamasından ne kadarı yurt içinde yeni gelir olur? Vergi ve ithalatı ekleyince çarpan nasıl değişir?",
        "do": "Çarpan süreçlerinde ilk üç turun gelirlerini oku. Ardından <strong>Kapalı, vergisiz ekonomi</strong> düğmesini kullan. İki durumda da 100 birimlik ilk harcamadan sonra zincirin ne hızla küçüldüğüne bak.",
        "observe": "Başlangıçta 100’ü 54, ardından 29,16 izler. Uzun dönemde toplam yaklaşık 217,39 birime yaklaşır. Vergi ve ithalatı kaldırınca ikinci tur 80, üçüncü tur 64, toplamın sınırı 500 olur.",
        "explain": "Vergi oranı %20 iken harcanabilir gelir 80’e, tüketim 64’e iner. İlk gelirin %10’u kadar ithalatı çıkarınca yurt içi gelir 54 olur. Sonraki her adım bir öncekinin 0,54 katıdır. Zincirin çarpanı 1 ÷ (1 − 0,54) ≈ 2,17 çıkar."
      },
      {
        "title": "70 kuralı ve 'faiz eksi enflasyon' nerede şaşar?",
        "predict": "Fiyatlar %2 enflasyonda kaç yılda ikiye katlanır; %60'ta? 70 kuralının hatası hangi yöne doğru büyür? %50 faiz ve %60 enflasyonda reel getiri gerçekten −%10 mudur?",
        "do": "02 sekmesinin A bölümünde <strong>π = %2, i = %3</strong> düğmesine bas ve ikiye katlanma kartlarını oku. <strong>Sekmeyi sıfırla</strong> ile π = %10,0 ve i = %15,0 durumuna dön. Sonra <strong>π = %60, i = %50</strong> düğmesine bas. Son olarak <strong>Yıllık enflasyon π</strong> kaydırıcısını %100,0'e çek ve 'Kısa yol kuralları ne kadar yanılıyor?' grafiğindeki noktaları izle.",
        "observe": "%2'de kesin süre 35,0028 yıl; 70 kuralı 35,0000 yıl · −%0,01, 72 kuralı 36,0000 yıl · +%2,85. %10'da 7,2725 yıl; 70 kuralı −%3,75, 72 kuralı −%1,00 şaşar; reel getiri +%4,5455, kısa yol +%5,0000 · +0,4545 puan. %60 ve %50'de süre 1,4748 yıl, 70 kuralı 1,1667 yıl · −%20,89; reel getiri −%6,2500, kısa yol −%10,0000 · −3,7500 puan. %100'de süre 1,0000 yıl, 70 kuralı 0,7000 yıl · −%30,00.",
        "explain": "70 kuralı ln(1 + π) yerine π yazar; π büyüdükçe bu yaklaşıklık bozulur ve kural süreyi hep kısa gösterir. Reel getiride paydayı unutmanın bedeli tam r·π'dir: −0,0625 × 0,60 = −0,0375, yani 3,75 puan. Nominal bakiye büyürken alım gücü eriyebilir. Açılış değerlerinde yastık altındaki 1.000 liranın 20 yıl sonraki alım gücü 148,64 liradır. Model oranları yıllarca sabit sayar; gerçekte ikisi de değişir, burada sınanan yalnızca bileşik büyümenin aritmetiğidir."
      },
      {
        "title": "Taylor ilkesi: a'nın işaretini çevir",
        "predict": "Enflasyon hedefin 2 puan üstüne sıçrıyor. Kural faizi enflasyonla tam bire bir artırırsa (a = 0) şok söner mi? Faiz enflasyondan az artarsa (a = −0,25) ne olur? Tepkiyi sertleştirdikçe iniş hep hızlanır mı?",
        "do": "02 sekmesinin C bölümünde açılış değerlerini (a = 0,50) ve tablonun ilk satırlarını oku. <strong>a = 0: sınır</strong>, sonra <strong>a = −0,25</strong> düğmelerine bas. Ardından <strong>Enflasyon açığı katsayısı a</strong> kaydırıcısını sırayla 1,00, 1,50 ve 2,00'a getir; her seferinde özdeğer kartlarını ve grafiği izle.",
        "observe": "a = 0,50: özdeğerler 0,8431 ve −0,5931; ölçülen ve kuramsal en büyük |λ| 0,843070, yarılanma 4,06 dönem, 40. dönemde enflasyon %2,0020. a = 0: 1,0000 ve −0,5000; reel faiz %2,00 · 0,00 puan, enflasyon %4,0000'da kalır. a = −0,25: 1,0856 ve −0,4606; ikiye katlanma 8,44 dönem, 40. dönemde %56,7612. a = 1,00: 0,7071 ve −0,7071; yarılanma 2,00 dönem, enflasyon iki dönemde bir basamakla iner (%4, %3, %3, %2,5, %2,5 …). a = 1,50: 0,5931 ve −0,8431; yine 4,06 dönem, ama salınarak. a = 2,00: 0,5000 ve −1,0000; sapma sönmeden işaret değiştirir.",
        "explain": "Reel faiz enflasyonla aynı yönde hareket etmezse (a ≤ 0) modelde enflasyonu geri çekecek bir şey kalmaz. a = 1,00'da iki özdeğerin modülü eşitlenir ve iniş en hızlıdır; daha sert tepki, bir dönem gecikmeyle çalışan bu modelde hedefi aşar ve salınım yaratır. 'Ölçülen' kart katsayıları kullanmaz, benzetilen enflasyonun ilk dört değerinden çözer; kuramla aynı sayıyı vermesi bu yüzden anlamlıdır. Sonuç uyarlanabilir beklenti varsayımına bağlıdır; ileriye dönük beklentili modeller farklı davranır, a = 2 sınırı da genel bir yasa değildir."
      },
      {
        "title": "Tasarrufu ikiye katla: düzey mi değişir, büyüme mi?",
        "predict": "Tasarruf oranı 0,20'den 0,40'a çıkarsa işçi başına hasıla ikiye katlanır mı? Büyüme oranı kalıcı olarak yükselir mi? Tüketim şok anında artar mı, azalır mı?",
        "do": "03 sekmesinde önce açılış kartlarını oku (k₀/k* = 0,25): durağan k*, iki yarı ömür kartı ve kuramsal yarı ömür. Sonra <strong>s'yi ikiye katla</strong> düğmesine bas; durum satırını ve tablonun 20., 30. ve 150. yıl satırlarını oku. Son olarak <strong>Altın kural: s = α = 0,33</strong> düğmesine bas ve c* değerlerini karşılaştır.",
        "observe": "Açılışta ölçülen ve kapalı form k* 3,925910; k/y açığının yarı ömrü 12,932 yıl · %0,00, k açığınınki 15,042 yıl · +%16,32. Şoktan sonra k* 11,046859, y* = 2,2094; büyüme şoktan hemen önce %2,00, hemen sonra %4,64, ufkun sonunda yine %2,00. Hasıla düzeyi 2 katına değil, kuramda 1,4069 katına çıkar (150 yılda ölçülen 1,4066). Tüketim 20. yılda 1,2563'ten 0,9422'ye düşer, 150. yılda 1,3253'e varır. Altın kuralda c* = 1,3465'tir; s = 0,40'ta 1,3256.",
        "explain": "Yatırım eğrisi yukarı kayınca k yeni durağan düzeye tırmanır; tırmanış sürerken büyüme g'nin üstündedir, bitince g'ye döner. y* ∝ s<sup>α/(1−α)</sup> olduğundan iki kat tasarruf 2<sup>0,33/0,67</sup> = 1,4069 kat hasıla demektir. Daha çok tasarruf bugün daha az tüketimdir; s, α'yı aşınca durağan tüketim de azalmaya başlar. İki yarı ömrün farkı kavram kartındaki dönüşümden gelir: k/y doğrusal bir denkleme uyar, k uymaz. Model g'yi açıklamaz, verili sayar; içsel büyüme kuramları tam bunu modelin içine almaya çalışır."
      }
    ]
  },
  "wow": [
    {
      "title": "Tarihin en büyük sayılı banknotu",
      "body": "Macaristan 1946'da üzerinde 100 milyon b.-pengő yazan bir banknot çıkardı; 'b.' bir trilyonu (10<sup>12</sup>) simgeliyordu, yani kâğıt 10<sup>20</sup> pengő ediyordu. Temmuz 1946'da fiyatlar kabaca her 15 saatte bir ikiye katlandı; bu, kayıtlı tarihin en hızlı enflasyonudur. Ağustos 1946'da yeni para birimi forint, 4 × 10<sup>29</sup> pengő karşılığında dolaşıma girdi. Almanya'da 1923'ün sonunda bir ABD doları 4,2 trilyon mark ediyordu; orada fiyatların ikiye katlanması günler sürmüştü. Cagan'ın eşiği aylık yüzde 50'dir; Macaristan o eşiği saatlerle aşıyordu."
    },
    {
      "title": "Ekonomiyi suyla hesaplayan makine",
      "body": "Phillips eğrisine adını veren A. W. Phillips iktisada mühendislikten geldi. 1949'da, henüz London School of Economics'te öğrenciyken, ekonomiyi borular, depolar ve renkli suyla canlandıran yaklaşık iki metre boyunda bir makine yaptı: MONIAC. Bir depodaki su ulusal geliri temsil ediyor; vergi, tasarruf ve ithalat vanalardan sızıyor, kamu harcaması ve yatırım geri pompalanıyordu. 01 sekmesindeki tablonun Vergi, Tasarruf ve İthalat sütunlarının elle tutulur hâlidir. Bir düzine kadar üretildi; birkaçı bugün müzelerde ve üniversitelerde duruyor, biri de İstanbul Üniversitesi İktisat Fakültesi'nde."
    },
    {
      "title": "Para eve döner, hizmetler geride kalır",
      "body": "Yalnız Ada’nın yıl başı ve yıl sonu cüzdanını karşılaştırırsan değişim sıfır. Dört makbuzu açınca tamir, iki ders ve bir saç kesimi görürsün. Aynı iki tarih arasında ölçtüğün büyüklük değişince öykü de değişir."
    }
  ],
  "worked": {
    "title": "200 birim 220 olursa fiyatlar ne olur?",
    "prompt": "Başlangıçta M = 200, V = 4, P = 1 ve Y = 800 olsun. Para stokunu %10 artır. Fiyatların tek başına, üretimin tek başına ve ikisinin birlikte uyum sağladığı durumları karşılaştır. Harcama hiç artmayabilir mi?",
    "steps": [
      "Para stoku 220 birime çıkar. Hız 4’te kalırsa yıllık harcama 220 × 4 = 880 olur.",
      "Üretimi 800’de tutarsan P = 880 ÷ 800 = 1,10 çıkar. Yalnız fiyatlar %10 artmıştır.",
      "Fiyat düzeyini 1’de tutarsan Y = 880 ÷ 1 = 880 bulursun. Bu kez artışın tamamı üretimdedir.",
      "Fiyat ve üretim aynı oranda artsın. İki çarpanın çarpımı 1,10 olmalı. Bu yüzden her biri √1,10 ≈ 1,0488 katına çıkar. İkisini de %5 artırsaydın sonuç 1,05² = 1,1025 olurdu.",
      "Son olarak P ile Y’yi başlangıç değerlerinde tut. V = 800 ÷ 220 ≈ 3,636 olur. Para stoku artarken hız yaklaşık %9,09 düşünce toplam harcama değişmez."
    ],
    "result": "MV = PY her durumda sağlandı. Bu eşitlik, fiyatların hangi yönde değişeceğini tek başına söylemiyor. Önce hangi büyüklükleri sabit tuttuğunu belirt."
  },
  "misconceptions": [
    {
      "myth": "800 birim harcanabilmesi için en az 800 birim para gerekir.",
      "truth": "Tek bir 200’lük banknot dört ayrı ödemede kullanılabilir. Bir ödeme yapıldığında el değiştiren para, bir sonraki alıcının harcamasına kaynak olabilir."
    },
    {
      "myth": "Reel faiz, faiz eksi enflasyondur.",
      "truth": "Yalnızca küçük oranlarda, yaklaşık olarak. Doğrusu bölmedir: 1 + r = (1 + i)/(1 + π). %3 faiz ve %2 enflasyonda fark 0,0196 puandır; kimse fark etmez. %50 faiz ve %60 enflasyonda çıkarma −%10 der, doğrusu −%6,25'tir; hata tam r·π kadardır. Bir de zaman sorunu var: karar verirken önemli olan geçmiş değil beklenen enflasyondur ve o doğrudan gözlenemez."
    },
    {
      "myth": "Bir ülke daha çok tasarruf ederse kalıcı olarak daha hızlı büyür.",
      "truth": "Solow modelinde hayır: tasarruf oranı hasılanın <em>düzeyini</em> yükseltir, uzun dönem büyüme <em>oranını</em> değiştirmez. s 0,20'den 0,40'a çıkınca büyüme %2,00'den %4,64'e sıçrar, sonra yeniden %2,00'ye iner; geriye yaklaşık 1,41 kat yüksek bir hasıla düzeyi kalır. Kalıcı büyüme farkını bu modelde yalnızca teknoloji artışı g yaratır ve model onu açıklamaz. Bu bir model sonucudur; içsel büyüme kuramları tasarrufun büyüme oranını da etkileyebildiği modeller kurar."
    },
    {
      "myth": "Enflasyon düştü, demek ki fiyatlar düştü.",
      "truth": "Enflasyon fiyatların düzeyi değil, artış <em>hızıdır</em>. %60'tan %30'a inen enflasyon, fiyatların hâlâ yılda %30 arttığı anlamına gelir; buna <strong>dezenflasyon</strong> denir. Fiyat düzeyinin gerçekten gerilemesi <strong>deflasyondur</strong>. Taylor bölümündeki benzetim farkı gösterir: açılıştaki kuralla enflasyon %4,0000'dan %2 hedefine doğru iner, ama hiçbir dönemde sıfırın altına düşmez; fiyat düzeyi artmayı sürdürür ve şok sırasında yükselen fiyatlar geri gelmez."
    }
  ],
  "glossary": [
    {
      "term": "Reel ve nominal",
      "definition": "Nominal, günün fiyatlarıyla ölçülen değerdir; reel, fiyat artışından arındırılmış değer: reel = nominal / fiyat endeksi."
    },
    {
      "term": "Sızıntı",
      "definition": "Gelirin bir sonraki harcama turuna geçmeyen kısmı: vergi, tasarruf ve ithalat; zincir bittiğinde toplamları ilk enjeksiyona eşittir."
    },
    {
      "term": "Harcama çarpanı",
      "definition": "Özerk harcamadaki bir birimlik artışın modelde toplam geliri kaç birim artırdığı: 1/(1 − q), q = c(1 − t) − m; vergisiz kapalı ekonomide 1/(1 − c)."
    },
    {
      "term": "Mevduat (para) çarpanı",
      "definition": "Para arzının parasal tabana oranı; ders kitabı zincirinde (1 + cu)/(rr + e + cu), nakit ve fazla rezerv yokken 1/rr."
    },
    {
      "term": "Reel faiz",
      "definition": "Nominal faizin enflasyondan arındırılmış hâli: 1 + r = (1 + i)/(1 + π); küçük oranlarda r ≈ i − π."
    },
    {
      "term": "Dolaşım hızı (V)",
      "definition": "Bir liranın bir yılda ortalama kaç kez el değiştirdiği; MV = PY özdeşliğinden V = PY/M olarak hesaplanır."
    },
    {
      "term": "Taylor ilkesi",
      "definition": "Enflasyon bir puan arttığında nominal faizin bir puandan fazla artması, böylece reel faizin de yükselmesi koşulu; sayfadaki kuralda a > 0."
    },
    {
      "term": "Durağan durum",
      "definition": "Solow modelinde yatırımın yıpranmayı, nüfus ve teknoloji artışını tam karşıladığı, etkin işçi başına sermayenin sabit kaldığı düzey (k*)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede makroekonomi birkaç gösterge ve okul adıdır; üniversitede bir <strong>denklem sistemi</strong> olur ve bu sayfadaki üç sekme o sistemin ilk parçalarıdır. Makroekonomiye Giriş dersinde çarpan modeli iki denkleme genişler: mal piyasası dengesi (IS) ile para piyasası ya da faiz kuralı (LM) birlikte çözülür. Sayfada elle seçtiğin dışlama oranı d orada modelin içinden çıkar: para talebinin ve yatırımın faize duyarlılığına bağlı bir sayı olur. Toplam talep–toplam arz çerçevesi fiyatı da içeri alır. Phillips eğrisi beklentilerle yazılır: π = π<sup>e</sup> − β·(u − u<sub>n</sub>); Taylor bölümündeki 'beklenen enflasyon son gözlenen enflasyondur' varsayımı bunun en yalın hâlidir. Büyüme tarafında Solow denklemi, Diferansiyel Denklemler dersinin ilk konularına oturur: denge noktası, kararlılık, doğrusallaştırma ve Bernoulli dönüşümü.",
      "Sonraki yıllarda Makroekonomi Teorisi ile Para Teorisi ve Politikası derslerinde modeller ileriye dönük olur: hanelerin ve firmaların beklentilerini bugünkü kararlarına bağlayan <strong>DSGE</strong> modelleri fark denklemleri ve dinamik en iyileme ister; kararlılık yine özdeğerlerle okunur, ama koşullar buradakinden farklıdır. Robert Lucas'ın 1976'daki eleştirisi bu dönüşümün nedenidir: insanlar politikayı öğrenip davranışını değiştirdiği için geçmiş veriden çıkarılan ilişkiler politika değişince bozulabilir. İktisadi Büyüme dersi Solow'un sabit tasarruf oranını hanelerin seçimine bırakır (Ramsey modeli) ve teknolojiyi modelin içinde üretir (içsel büyüme). Ekonometri bütün bunları veriyle sınar; faiz kararının etkisini ayırmak zordur, çünkü merkez bankası zaten ekonominin gidişine bakarak karar verir. Bu alan o yüzden kesin reçetelerden çok, varsayımını açıkça söyleyen modellerle ilerler."
    ],
    "topics": [
      "IS–LM ve AD–AS modelleri",
      "Beklentili Phillips eğrisi ve doğal oran",
      "Yeni Keynesyen üç denklemli model",
      "Fark denklemleri ve kararlılık",
      "Ramsey ve içsel büyüme modelleri",
      "Dinamik stokastik genel denge (DSGE)",
      "Zaman serisi ekonometrisi"
    ]
  },
  "quiz": [
    {
      "question": "Bir yılda üretilen nihai hizmetlerin değeri 900 birim, ortalama para stoku 300 birim. Gelir dolaşım hızı nedir?",
      "options": [
        "Yılda 3 devir",
        "Yılda 600 devir",
        "Yılda 1/3 devir"
      ],
      "answer": 0,
      "explanation": "Nominal üretimi ortalama para stokuna böl. 900 ÷ 300 = 3 çıkar. Tek tek banknotların her birinin üç kez kullanılması gerekmez."
    },
    {
      "question": "Bir faiz kuralı, enflasyon 4 puan arttığında politika faizini 3 puan artırıyor (çıktı açığı aynı). Sayfadaki üç denklemli öğretim modelinde bunun anlamı nedir?",
      "options": [
        "Faiz arttığı için enflasyon sapması söner",
        "a = −0,25'tir: reel faiz 1 puan düşer ve sapma büyür",
        "a = 0,75'tir: reel faiz 3 puan yükselir",
        "a = 0'dır: sapma olduğu yerde kalır"
      ],
      "answer": 1,
      "explanation": "Nominal faizin enflasyona tepkisi 1 + a'dır: 4(1 + a) = 3 ise a = −0,25. Reel faiz i − π olduğu için 3 − 4 = −1 puan değişir: faiz artmış, ama reel olarak düşmüştür. Modelde en büyük özdeğer 1,0856 olur ve sapma 8,44 dönemde ikiye katlanır. Sayılar uyarlanabilir beklentili bu öğretim modeline aittir; bakılması gerekenin nominal değil reel faiz olduğu fikri ise daha geneldir."
    },
    {
      "question": "Solow modelinde α = 1/3 olsun. Tasarruf oranı dört katına çıkarsa (örneğin 0,10'dan 0,40'a) uzun dönemde ne olur?",
      "options": [
        "Etkin işçi başına hasıla düzeyi 2 katına çıkar, uzun dönem büyüme oranı değişmez",
        "Hasıla 4 katına çıkar, büyüme oranı da kalıcı olarak artar",
        "Hasıla düzeyi değişmez, büyüme oranı 4 katına çıkar",
        "Hasıla 8 katına çıkar"
      ],
      "answer": 0,
      "explanation": "y* = [s/(n + g + δ)]<sup>α/(1−α)</sup> ve α = 1/3 için üs 1/2'dir: 4<sup>1/2</sup> = 2. Sermaye k* ise 4<sup>3/2</sup> = 8 katına çıkar; azalan getiri yüzünden sekiz kat sermaye yalnızca iki kat hasıla verir. Geçiş bittiğinde büyüme yeniden g'dir. Üstelik s = 0,40, altın kural s = α'nın üstündedir: durağan tüketim en büyük değerinin altında kalır."
    }
  ],
  "next": [
    {
      "href": "mikro-ekonomi-ve-uretim-faktorleri.html",
      "title": "Mikro Ekonomi: Piyasa Dengesi, Tüketici ve Firma",
      "why": "Büyük sayıların altındaki küçük kararlar: arz ve talep doğrularını kaydırıp vergi kamasını ölç, bütçe doğrusunda en iyi sepeti ara, üretim fonksiyonundan maliyet eğrilerini türet."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Solow'daki durağan durum ve yarı ömür; denge, kararlılık ve sayısal çözüm fikirlerinin bir uygulamasıdır. Aynı kavramları genel hâliyle, faz düzleminde çalış."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Taylor bölümündeki 0,8431 ve −0,5931 birer özdeğerdir; özvektör ile özdeğerin ne olduğunu matrisler üzerinde, etkileşimli olarak gör."
    },
    {
      "href": "uluslararasi-iliskiler.html",
      "title": "Uluslararası İlişkiler: İşbirliği, Güvenlik ve Güç Modelleri",
      "why": "Aynı yöntem, başka bir alan: yinelenen tutuklu ikilemi, Richardson silahlanma modeli ve oylama gücü endeksleri. Silahlanma modelinde kararlılığı yine faz düzleminden okursun."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Principles of Macroeconomics 3e",
      "url": "https://openstax.org/details/books/principles-macroeconomics-3e",
      "note": "Harcama çarpanı, para ve bankacılık, enflasyon, Keynesyen ve neoklasik bakışlar; açık ders kitabı (İngilizce)."
    },
    {
      "title": "Dünya Bankası · Tüketici enflasyonu (yıllık %), Türkiye",
      "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=TR",
      "note": "IMF Uluslararası Finansal İstatistikler kaynaklı yıllık ortalama seri; hikâyedeki 1978–2004 sayıları 11 Kasım 2026'da buradan okundu."
    },
    {
      "title": "TCMB · Bir hafta vadeli repo faiz oranları",
      "url": "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Temel+Faaliyetler/Para+Politikasi/Merkez+Bankasi+Faiz+Oranlari/1+Hafta+Repo",
      "note": "Politika faizinin tarih sıralı tablosu; hikâyedeki 2023–2024 oranları 11 Kasım 2026'da buradan okundu."
    },
    {
      "title": "Wikipedia · Hyperinflation",
      "url": "https://en.wikipedia.org/wiki/Hyperinflation",
      "note": "Cagan'ın aylık yüzde 50 ölçütü, Almanya 1923 ve Macaristan 1946 (İngilizce)."
    },
    {
      "title": "Wikipedia · Solow–Swan model",
      "url": "https://en.wikipedia.org/wiki/Solow%E2%80%93Swan_model",
      "note": "Modelin 1956'da Solow ve Swan tarafından bağımsız kurulması, durağan durum ve altın kural tasarruf oranı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Dört devir": {
      "at": 500,
      "question": "Altıncı ayda makbuzlar 400 birim gösterirken dolaşımdaki para nasıl 200 birimde kalıyor?",
      "description": "İki makbuz yazıldı. A’dan B’ye geçen aynı 200 birim ikinci ödemeyle C’ye ulaştı."
    },
    "İki devir": {
      "at": 500,
      "question": "Altıncı ay biterken banknot kime ulaştı ve kaç ödeme tamamlandı?",
      "description": "Banknot A’dan B’ye geçti. Yalnızca ilk ödeme tamamlandı. Makbuz toplamı ve para stoku bu anda 200 birim."
    }
  }
};
