window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["makro-ekonomi-ve-para-politikalari"] = {
  "predict": "Dört devirli yılda ilk ödeme üçüncü ayda yapılıyor. Altıncı ay bittiğinde makbuzların toplamı ile banknotun değeri arasında kaç birim fark olacak?",
  "transfer": {
    "prompt": "Bir kasabada bu yıl üretilen 12 ekmek tanesi 10 birimden tüketicilere satıldı. Komşular arasında 80 birimlik ikinci el bir bisiklet de el değiştirdi. Başka işlem ve üretim yok. Ortalama para stoku 40 birimse gelir dolaşım hızı kaçtır?",
    "answer": "Kasaba bu yıl 12 × 10 = 120 birimlik ekmek üretti. Daha önce üretilmiş bisikleti iki komşunun doğrudan birbirine satması bu toplama girmez. Hız yılda 120 ÷ 40 = 3 devir."
  },
  "slug": "makro-ekonomi-ve-para-politikalari",
  "title": "Makroekonomi: Çarpan, Para, Faiz ve Büyüme Modelleri",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir banknotun izini dört makbuz boyunca sür. Son makbuzdaki hizmeti eski bir borç ödemesiyle değiştir. Gelir dolaşım hızını yeniden hesapla.",
  "hook": "Yılın başında da sonunda da Ada’nın cebinde 200 var. Dört kişi toplam 800’ü nasıl harcadı? Ada bisikletinin frenlerini yaptırıyor. Tamirci Bora aynı parayla piyano dersi alıyor. Adadaki tek banknotu bir kez say. Sonra yıl boyunca onunla ödenen hizmetleri say.",
  "bigIdea": "Para stoku bir anda elde olan miktardır. Bir yıldaki üretim ise bir akıştır. <strong>Gelir dolaşım hızı</strong> için o yıl üretilen nihai mal ve hizmetlerin parasal değerini yılın ortalama para stokuna böl.",
  "story": [
    "Ada bisikletinin frenlerini Bora’ya tamir ettirip 200 birim ödüyor. Bora aynı banknotla Cem’den piyano dersi alıyor. Cem, Deniz’in verdiği yüzme dersine katılıyor. Deniz de Ada’ya saçını kestiriyor. Yıl sonunda banknot yine Ada’da. Dört kişi de kendi ihtiyacı için o yıl üretilen bir hizmet satın aldı. Dört makbuzun toplamı 800 birim.",
    "Şimdi yılın bir gününü seç ve herkesin cebini say. Toplam 200 birim bulursun. Bu bir <strong>stok</strong> ölçüsü. Makbuzları topladığında ise yıl boyunca yapılan harcamayı, yani bir <strong>akımı</strong> ölçersin. İkisini birbirine bölersen yılda dört devir bulursun. Ödemeler altı ayda bir yapılsaydı aynı stok yılda iki ödeme karşılayacaktı.",
    "Her el değiştirmeyi ulusal gelire yazabilir misin? Bora banknotu eski bir borcunu kapatmak için Cem’e verseydi o anda yeni bir ders üretilmiş olmazdı. Bu yüzden gelir dolaşım hızını hesaplarken ilgili dönemin yurt içi nihai üretimini cari fiyatlarla ölçeriz. Banknotun elden ele kaç kez geçtiği ancak bu küçük örneğin koşullarında aynı sonucu verir.",
    "Büyük Buhran sırasında iktisatçıları uğraştıran sorulardan biri, bir kişinin harcamayı kısmakla başkasının gelirini ne kadar azalttığıydı. Keynes’in toplam talep açıklamasına buradan yaklaşabilirsin. Ada tamiri ertelerse Bora piyano dersinden vazgeçecek mi? Yanıtı, Bora’nın gelirinin ne kadarını harcadığına ve gelir kaybını hangi yollarla karşıladığına bağlı. Harcama çarpanı deneyinde zincirin bu halkasını değiştireceksin."
  ],
  "core": [
    {
      "heading": "İki ayrı sayım yap",
      "body": "Ada, Bora, Cem ve Deniz birer hizmet satın alıyor. Her biri 200 ödüyor. Dört ödemenin toplamı 800, yıl boyu eldeki para 200. Hız yılda 800 ÷ 200 = 4 devir. Eski bir borcun anaparasını geri vermek ise bu yılın üretimine bir hizmet eklemez.",
      "formula": "ΔM = ΔB × (1 + cu) / (cu + rr + e)",
      "formulaNote": "Burada oranları sabit tuttuk. Bankaların hangi taleplere kredi açacağını ve rezervleri ne zaman edineceğini bu bilanço hesabı tek başına belirlemez.",
      "more": "Para stoku hangi koşullarda değişir?",
      "further": [
        "Ada’nın banknotuyla dört ödeme yapılınca para miktarı değişmedi. Mevduat modelinde ise sisteme eklenen para tabanı ΔB’nin nakit ve rezerv olarak nasıl dağıldığını izlersin. Her birim ek mevduat için halk cu kadar nakit, banka rr kadar zorunlu ve e kadar ek rezerv tutarsa bir birim mevduat artışı cu + rr + e kadar taban gerektirir. Para miktarındaki değişimi bulmak için mevduat artışına halkın elindeki nakit artışını da ekle. cu = 0,20 ve rr = 0,10 iken e sıfırsa 100 birim taban artışına 400 birim para artışı karşılık gelir. Ek rezerv oranını 0,30 yaparsan bu sonuç 200’e iner."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bora ne kadarını harcadı?",
      "body": "Bora aldığı 200’ün yalnız yarısını piyano dersine verse Cem’in geliri 100 olur. Cem de bunun yarısını harcarsa sıradaki gelir 50. Bu basit <strong>harcama çarpanı</strong> modelinde fiyatlar sabit ve ek taleple üretilebilecek hizmet var.",
      "formula": "ΔY = (1 − d)·ΔG / (1 − q),  q = c(1 − t) − m<br>N turun toplamı: ΔY₁·(1 − q<sup>N</sup>)/(1 − q)",
      "formulaNote": "Sınırın %95'ine varmak için q<sup>N</sup> ≤ 0,05, yani N = ⌈ln 0,05 / ln q⌉ tur gerekir: q = 0,54 için 5, q = 0,80 için 14 tur. Çarpan büyüdükçe zincir de uzar.",
      "more": "Vergi ve ithalat sonraki turu nasıl etkiler?",
      "further": [
        "Devlet 100 birim harcar; bu, birilerinin geliridir. Model şunu varsayar: her gelir lirasının t kadarı vergiye, vergiden kalanın (1 − c) kadarı tasarrufa, gelirin m kadarı da ithal mala gider. Yurt içinde bir sonraki kişiye geçen pay <strong>tur oranı</strong> q = c(1 − t) − m'dir. Gelirler 100, 100q, 100q², … diye küçülür; bu bir geometrik seridir ve toplamı 100/(1 − q) eder. Sayfanın açılış değerlerinde q = 0,5400, çarpan 2,1739'dur; ders kitaplarının 1/(1 − c) = 5'i yalnızca vergisiz ve ithalatsız sınırdır. Güzel bir denetim: zincir bittiğinde üç <strong>sızıntının</strong> toplamı tam enjeksiyona eşittir (43,4783 vergi + 34,7826 tasarruf + 21,7391 ithalat = 100). Model fiyatı ve faizi sabit, kapasiteyi atıl sayar. Kamu harcamasının özel harcamayı ne ölçüde <strong>dışladığı</strong> ise bu modelin içinden çıkmaz; sayfa onu serbest bir d parametresi yapar, çünkü Keynesyen, monetarist ve yeni klasik okumalar tam bu sayıda ayrışır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Daha çok para mı, daha çok ders mi?",
      "body": "İki ders 400 tutuyor. Gelecek yıl aynı iki ders 440 tutarsa harcama %10 artar, ders sayısı aynı kalır. Parasal değere <strong>nominal</strong> deriz. Fiyatların etkisini ayırarak üretim miktarındaki değişimi <strong>reel</strong> olarak ölçeriz.",
      "formula": "T₂ = ln 2 / ln(1 + π)<br>1 + r = (1 + i)/(1 + π) ⇒ r = (i − π)/(1 + π)",
      "formulaNote": "Formüllerde π ve i ondalık oranlardır (%10 için 0,10). (i − π) − r = r·π: kısa yolun hatası, reel faiz ile enflasyonun çarpımıdır. Model oranları yıllar boyunca sabit, faizi yılda bir kez bileşik sayar.",
      "more": "Faizden enflasyonu çıkarmak ne zaman yanıltır?",
      "further": [
        "Yıllık π enflasyonla fiyat düzeyi T yılda (1 + π)<sup>T</sup> katına çıkar; ikiye katlanma süresi logaritmayla bulunur. <strong>70 kuralı</strong> bu formülün kısaltmasıdır: ln 2 ≈ 0,693 ve küçük π için ln(1 + π) ≈ π. Bir sonraki terimi de alırsan ln(1 + π) ≈ π − π²/2 olur ve süre yaklaşık 69,3/π + 0,35 yıl çıkar (π yüzde olarak). Demek ki 70 kuralı %2 dolayında, 72 kuralı %8 dolayında neredeyse kusursuzdur; ikisi de yüksek enflasyonda süreyi kısa gösterir. %100 enflasyonda fiyatlar tam bir yılda ikiye katlanır, 70 kuralı 0,7 yıl der. Aynı çarpma mantığı faizde de geçerlidir. Bir yıl sonra paran (1 + i) katına, sepetin fiyatı (1 + π) katına çıkar; alabildiğin sepet sayısı bu ikisinin oranıdır. Irving Fisher'ın adıyla anılan bağıntı budur. 'Faiz eksi enflasyon' kısa yolu paydayı 1 sayar ve tam r·π kadar şaşar: %15 faiz ile %10 enflasyonda 0,4545 puan, %50 faiz ile %60 enflasyonda 3,75 puan.",
        "M ortalama para stoku, V gelir dolaşım hızı, P fiyat düzeyi ve Y reel üretim. V = PY/M tanımından MV = PY çıkar.",
        "<strong>200 birim 220 olursa fiyatlar ne olur?</strong>",
        "Başlangıçta M = 200, V = 4, P = 1 ve Y = 800 olsun. Para stokunu %10 artır. Fiyatların tek başına, üretimin tek başına ve ikisinin birlikte uyum sağladığı durumları karşılaştır. Harcama hiç artmayabilir mi?",
        "Para stoku 220 birime çıkar. Hız 4’te kalırsa yıllık harcama 220 × 4 = 880 olur.",
        "Üretimi 800’de tutarsan P = 880 ÷ 800 = 1,10 çıkar. Yalnız fiyatlar %10 artmıştır.",
        "Fiyat düzeyini 1’de tutarsan Y = 880 ÷ 1 = 880 bulursun. Bu kez artışın tamamı üretimdedir.",
        "Fiyat ve üretim aynı oranda artsın. İki çarpanın çarpımı 1,10 olmalı. Bu yüzden her biri √1,10 ≈ 1,0488 katına çıkar. İkisini de %5 artırsaydın sonuç 1,05² = 1,1025 olurdu.",
        "Son olarak P ile Y’yi başlangıç değerlerinde tut. V = 800 ÷ 220 ≈ 3,636 olur. Para stoku artarken hız yaklaşık %9,09 düşünce toplam harcama değişmez.",
        "MV = PY her durumda sağlandı. Bu eşitlik, fiyatların hangi yönde değişeceğini tek başına söylemiyor. Önce hangi büyüklükleri sabit tuttuğunu belirt."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Faiz artınca satın alma gücü",
      "body": "Bir yıl sonra 200 yerine 220 alıyorsun. O zamana kadar bir ders 240 olmuşsa paran artsa da bir ders alamazsın. Para politikası modellerinde de faiz değişimini yorumlamak için enflasyonun nasıl değiştiğine bakılır.",
      "formula": "i = r* + π + a(π − π*) + b·y<br>λ² − (1 − κσa − σb)·λ − σb = 0",
      "formulaNote": "Bu modelde kararlılık koşulu (σb &lt; 1 iken): 0 &lt; a &lt; 2(1 − σb)/(κσ); açılıştaki σ = 1, κ = 0,5, b = 0,5 için 0 &lt; a &lt; 2. Yeni Keynesyen modeller benzer üç denklemi ileriye dönük beklentilerle kurar ve farklı dinamikler verir.",
      "more": "Taylor kuralıyla bir fiyat şokunu izle",
      "further": [
        "John Taylor 1993'te bir faiz kuralını tek satırda yazdı; özgün sayılarıyla (a = b = 0,5, r* = π* = 2) enflasyon hedefteyken faiz %4'tür. Kuralı okumanın yolu reel faize bakmaktır: enflasyon 1 puan artınca nominal faiz 1 + a puan artar, reel faiz a puan değişir. Sayfa bunu yalın bir dinamik modele bağlar. Reel faiz dengenin üstündeyse talep bir dönem sonra düşer (IS, eğim σ); talep düşükse enflasyon geriler (Phillips, eğim κ); beklenen enflasyon son gözlenen enflasyondur. Sapmalar için bu, 2 × 2'lik doğrusal bir fark denklemidir ve kaderini <strong>özdeğerleri</strong> belirler. Karakteristik polinomu λ = 1'de hesaplarsan tam κσa çıkar: a = 0 iken bir özdeğer tam 1'dir, şok hiç sönmez; a &gt; 0 iken sapma küçülür (açılışta özdeğerler 0,8431 ve −0,5931); a &lt; 0 iken büyür. Buna <strong>Taylor ilkesi</strong> denir. Aynı model çok büyük a'da salınımı da büyütür; bu, dönem uzunluğunun ve gecikmelerin sonucudur, genel bir yasa değil. Taylor denklemi betimleyici bir örnek olarak sunmuştu; r* ile çıktı açığı da gözlenemez, kestirilir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Daha çok ders nasıl verilir?",
      "body": "İkinci piyano alınırsa iki öğretmen aynı saatte ders verebilir. Eski piyano bozulur ve yenisi onun yerine geçerse ders kapasitesi artmaz. Solow büyüme modelinde yatırımın bir kısmı yıpranan araçları yeniler.",
      "formula": "dk/dt = s·k<sup>α</sup> − (n + g + δ)·k<br>k* = [s/(n + g + δ)]<sup>1/(1−α)</sup>,  t<sub>½</sub> = ln 2 / [(1 − α)(n + g + δ)]",
      "formulaNote": "Açılışta α = 0,33, s = 0,20, n + g + δ = 0,08 / yıl: k* = 2,5<sup>1/0,67</sup> = 3,9259 ve t<sub>½</sub> = 0,6931/0,0536 = 12,932 yıl. Altın kural: c* = (1 − s)·[s/(n + g + δ)]<sup>α/(1−α)</sup>; ln c*'nin s'ye göre türevini sıfırlarsan s = α çıkar. Para, işsizlik, dış ticaret ve kurumlar modelde yoktur.",
      "more": "Yatırım, yıpranma ve durağan durum",
      "further": [
        "Robert Solow ve Trevor Swan 1956'da birbirinden bağımsız olarak aynı modeli kurdu. Soru şuydu: bir ekonomi yalnızca makine biriktirerek sonsuza dek büyüyebilir mi? Modelde etkin işçi başına sermaye k, hasıla y = k<sup>α</sup>'dır. Tasarruf s·k<sup>α</sup> kadar yatırım getirir; yıpranma, nüfus artışı ve teknoloji ise k'yi (n + g + δ)·k hızıyla aşındırır. α &lt; 1 olduğu için yatırım eğrisi bükülür ve doğruyu tek bir noktada keser: <strong>durağan durum</strong> k*. Denklemin güzel bir sırrı var: z = k<sup>1−α</sup> = k/y dönüşümü onu doğrusal yapar, dz/dt = (1 − α)·[s − (n + g + δ)·z]. Sermaye–hasıla oranındaki açık bu yüzden her uzaklıkta aynı hızla, açılış değerlerinde 12,932 yılda yarılanır; k'nin kendisinde bu yalnızca durağan durumun yakınında doğrudur. Tasarruf oranını artırmak hasıla düzeyini kalıcı olarak yükseltir, uzun dönem büyüme oranını değiştirmez: o oran g'dir ve modele dışarıdan verilir. Durağan tüketimi en büyük yapan tasarruf oranı ise s = α'dır (<strong>altın kural</strong>). İçsel büyüme kuramları (Romer, Lucas) g'yi modelin içinde açıklamaya çalışır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "02 · Enflasyon, faiz, Taylor kuralı sekmesinde B bölümünü bul. Başlangıçta para stoku 200 ve hız 4. Para miktarını %10 artır. Önce yalnız fiyatların, sonra yalnız üretimin değişmesine izin ver. İki hesapta da toplamı 880 yapan çarpanları bul. Diğer deneylerde her seferinde ilgili sekmeyi sıfırla.",
    "experiments": [
      {
        "title": "Bora’nın harcamadığı pay",
        "predict": "İlk tur geliri 100 birim. Vergi ve ithalat paylarını sıfırlarsan ikinci turda bunun tamamı geri gelir mi?",
        "do": "Çarpan süreçlerinde ilk üç turun gelirlerini oku. Ardından <strong>Kapalı, vergisiz ekonomi</strong> düğmesini kullan. İki durumda da 100 birimlik ilk harcamadan sonra zincirin ne hızla küçüldüğüne bak.",
        "observe": "Başlangıçta 100’ü 54, ardından 29,16 izler. Uzun dönemde toplam yaklaşık 217,39 birime yaklaşır. Vergi ve ithalatı kaldırınca ikinci tur 80, üçüncü tur 64, toplamın sınırı 500 olur.",
        "explain": "Vergi oranı %20 iken harcanabilir gelir 80’e, tüketim 64’e iner. İlk gelirin %10’u kadar ithalatı çıkarınca yurt içi gelir 54 olur. Sonraki her adım bir öncekinin 0,54 katıdır. Zincirin çarpanı 1 ÷ (1 − 0,54) ≈ 2,17 çıkar.",
        "id": "deney-carpan-5-mi-2-17-mi-yoksa-1-mi"
      },
      {
        "title": "Bir ders ne zaman iki katına çıkar?",
        "predict": "Yıllık %100 enflasyonda fiyat tam bir yılda ikiye katlanır. 70’i yüzde olarak yazılan orana bölünce aynı süreyi bulur musun?",
        "do": "02 sekmesinde A bölümünün %2 ve %60 enflasyon ayarlarını dene. İki deneme arasında sekmeyi sıfırlayıp %10 için de kesin süreyi ve 70 kuralının hatasını oku. Enflasyonu %100’e yükselt ve grafikte bir yılı bul.",
        "observe": "%2'de kesin süre 35,0028 yıl; 70 kuralı 35,0000 yıl · −%0,01, 72 kuralı 36,0000 yıl · +%2,85. %10'da 7,2725 yıl; 70 kuralı −%3,75, 72 kuralı −%1,00 şaşar; reel getiri +%4,5455, kısa yol +%5,0000 · +0,4545 puan. %60 ve %50'de süre 1,4748 yıl, 70 kuralı 1,1667 yıl · −%20,89; reel getiri −%6,2500, kısa yol −%10,0000 · −3,7500 puan. %100'de süre 1,0000 yıl, 70 kuralı 0,7000 yıl · −%30,00.",
        "explain": "70 kuralı ln(1 + π) yerine π yazar; π büyüdükçe bu yaklaşıklık bozulur ve kural süreyi hep kısa gösterir. Reel getiride paydayı unutmanın bedeli tam r·π'dir: −0,0625 × 0,60 = −0,0375, yani 3,75 puan. Nominal bakiye büyürken alım gücü eriyebilir. Açılış değerlerinde yastık altındaki 1.000 liranın 20 yıl sonraki alım gücü 148,64 liradır. Model oranları yıllarca sabit sayar; gerçekte ikisi de değişir, burada sınanan yalnızca bileşik büyümenin aritmetiğidir.",
        "id": "deney-70-kurali-ve-faiz-eksi-enflasyon-nerede-sasar"
      },
      {
        "title": "Şoktan sonra faiz",
        "predict": "Enflasyon iki puan arttığında faiz de yalnız iki puan artarsa bu modelde enflasyon hedefine geri döner mi?",
        "do": "02 sekmesinin C bölümünde açılış değerlerini (a = 0,50) ve tablonun ilk satırlarını oku. <strong>a = 0: sınır</strong>, sonra <strong>a = −0,25</strong> düğmelerine bas. Ardından <strong>Enflasyon açığı katsayısı a</strong> kaydırıcısını sırayla 1,00, 1,50 ve 2,00'a getir; her seferinde özdeğer kartlarını ve grafiği izle.",
        "observe": "a = 0,50: özdeğerler 0,8431 ve −0,5931; ölçülen ve kuramsal en büyük |λ| 0,843070, yarılanma 4,06 dönem, 40. dönemde enflasyon %2,0020. a = 0: 1,0000 ve −0,5000; reel faiz %2,00 · 0,00 puan, enflasyon %4,0000'da kalır. a = −0,25: 1,0856 ve −0,4606; ikiye katlanma 8,44 dönem, 40. dönemde %56,7612. a = 1,00: 0,7071 ve −0,7071; yarılanma 2,00 dönem, enflasyon iki dönemde bir basamakla iner (%4, %3, %3, %2,5, %2,5 …). a = 1,50: 0,5931 ve −0,8431; yine 4,06 dönem, ama salınarak. a = 2,00: 0,5000 ve −1,0000; sapma sönmeden işaret değiştirir.",
        "explain": "Reel faiz enflasyonla aynı yönde hareket etmezse (a ≤ 0) modelde enflasyonu geri çekecek bir şey kalmaz. a = 1,00'da iki özdeğerin modülü eşitlenir ve iniş en hızlıdır; daha sert tepki, bir dönem gecikmeyle çalışan bu modelde hedefi aşar ve salınım yaratır. 'Ölçülen' kart katsayıları kullanmaz, benzetilen enflasyonun ilk dört değerinden çözer; kuramla aynı sayıyı vermesi bu yüzden anlamlıdır. Sonuç uyarlanabilir beklenti varsayımına bağlıdır; ileriye dönük beklentili modeller farklı davranır, a = 2 sınırı da genel bir yasa değildir.",
        "id": "deney-taylor-ilkesi-a-nin-isaretini-cevir"
      },
      {
        "title": "İkinci piyano ve büyüme",
        "predict": "Bugün gelirin daha büyük bir payını yatırıma ayırırsan bugünkü tüketim ve gelecekteki üretim aynı yönde mi değişir?",
        "do": "03 sekmesinde önce açılış kartlarını oku (k₀/k* = 0,25): durağan k*, iki yarı ömür kartı ve kuramsal yarı ömür. Sonra <strong>s'yi ikiye katla</strong> düğmesine bas; durum satırını ve tablonun 20., 30. ve 150. yıl satırlarını oku. Son olarak <strong>Altın kural: s = α = 0,33</strong> düğmesine bas ve c* değerlerini karşılaştır.",
        "observe": "Açılışta ölçülen ve kapalı form k* 3,925910; k/y açığının yarı ömrü 12,932 yıl · %0,00, k açığınınki 15,042 yıl · +%16,32. Şoktan sonra k* 11,046859, y* = 2,2094; büyüme şoktan hemen önce %2,00, hemen sonra %4,64, ufkun sonunda yine %2,00. Hasıla düzeyi 2 katına değil, kuramda 1,4069 katına çıkar (150 yılda ölçülen 1,4066). Tüketim 20. yılda 1,2563'ten 0,9422'ye düşer, 150. yılda 1,3253'e varır. Altın kuralda c* = 1,3465'tir; s = 0,40'ta 1,3256.",
        "explain": "Yatırım eğrisi yukarı kayınca k yeni durağan düzeye tırmanır; tırmanış sürerken büyüme g'nin üstündedir, bitince g'ye döner. y* ∝ s<sup>α/(1−α)</sup> olduğundan iki kat tasarruf 2<sup>0,33/0,67</sup> = 1,4069 kat hasıla demektir. Daha çok tasarruf bugün daha az tüketimdir; s, α'yı aşınca durağan tüketim de azalmaya başlar. İki yarı ömrün farkı kavram kartındaki dönüşümden gelir: k/y doğrusal bir denkleme uyar, k uymaz. Model g'yi açıklamaz, verili sayar; içsel büyüme kuramları tam bunu modelin içine almaya çalışır.",
        "id": "deney-tasarrufu-ikiye-katla-duzey-mi-degisir-buyume-mi"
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
    "title": "Aynı banknot, iki takvim",
    "prompt": "Adada para stoku bütün yıl 200 birim. Her nihai hizmet 200 tutuyor ve hemen ödeniyor. Üç ayda bir hizmet alınan yılla altı ayda bir hizmet alınan yılı karşılaştır.",
    "steps": [
      "İlk yılda üçüncü, altıncı, dokuzuncu ve on ikinci ayların sonunda birer ödeme var. Üretimin parasal değeri 4 × 200 = 800 birim.",
      "İkinci yılda yalnız altıncı ve on ikinci aylarda ödeme var. İki hizmet 2 × 200 = 400 birim tutuyor.",
      "İki toplamı da aynı ortalama para stokuna böl. İlk yılda 800 ÷ 200 = 4, ikinci yılda 400 ÷ 200 = 2 devir bulursun."
    ],
    "result": "İkinci yıl paranın miktarı ve hizmet başına fiyat değişmedi. Yıllık harcama yarıya indi çünkü bu yıl iki hizmet daha az üretildi."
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
      "question": "İki banknotun her biri 200 değerinde. Biri hiç kullanılmadı. Yıllık nihai üretim 800 birimse gelir dolaşım hızı kaçtır?",
      "answer": 2,
      "options": [
        "4 devir",
        "8 devir",
        "2 devir"
      ],
      "explanation": "Bekleyen banknot da yıl boyu stokta. 800 ÷ 400 = 2."
    },
    {
      "question": "Dört dersin her biri 200 yerine 250 tuttu. Dersler aynı uzunlukta ve nitelikte. Reel üretim ne kadar değişti?",
      "answer": 0,
      "options": [
        "Değişmedi",
        "%25 arttı",
        "%20 azaldı"
      ],
      "explanation": "Dört ders yine dört ders. 800’den 1.000’e çıkan nominal değer oldu."
    },
    {
      "question": "Bir tamirci kazandığı 160 birimin yarısını harcıyor. Ödemeyi alan da yarısını harcıyor. Bu ikinci harcama ne kadar?",
      "answer": 1,
      "options": [
        "80 birim",
        "40 birim",
        "120 birim"
      ],
      "explanation": "Önce 160 ÷ 2 = 80, sonra 80 ÷ 2 = 40 birim. İki harcamanın toplamı ise 120."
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
      "question": "Cem’in 200’ü var. İki makbuzun toplamı neden 400?",
      "description": "Üçüncü ayda fren tamiri, altıncı ayda piyano dersi ödendi. Ada’dan Bora’ya geçen aynı banknot şimdi Cem’de."
    },
    "İki devir": {
      "at": 500,
      "question": "Altıncı ayın sonunda banknot nerede? Hangi hizmetin makbuzu henüz kesilmedi?",
      "description": "Bora fren tamiri için Ada’dan 200 aldı. Piyano dersinin ödemesi yıl sonunda yapılacak."
    }
  },
  "reading": {
    "question": "Yılın başında da sonunda da Ada’nın cebinde 200 var. Dört kişi toplam 800’ü nasıl harcadı?",
    "intro": "Ada bisikletinin frenlerini yaptırıyor. Tamirci Bora aynı parayla piyano dersi alıyor. Adadaki tek banknotu bir kez say. Sonra yıl boyunca onunla ödenen hizmetleri say.",
    "lens": "Altıncı ay biterken banknot kimin elinde? Makbuzlardaki toplamı oku, ardından iki devirli yılda aynı aya dön.",
    "practice": "Son ödemeyi yeniden sınıflandır",
    "takeaway": "Ada’nın cebindeki banknotu yılın son gününde bir kez sayarsın. Yılın üretimini hesaplarken dört ayrı hizmeti de sayarsın. Son ödeme eski bir borcun anaparasıysa para yine Ada’ya döner ama o yılın üretimine yalnız üç hizmet girer."
  }
};
