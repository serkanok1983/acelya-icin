window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["tibbi-goruntuleme-fizigi"] = {
  "predict": "Yüzeyi proba yarı yarıya yaklaştırırsan aynı ortamda yankı kaydının ikinci işareti ne zaman belirir? Gidişle dönüş için kaç mikrosaniye ayırdın?",
  "transfer": {
    "prompt": "Bir tankta ses, aynı yüzeye gidip dönmek için önce 40, sıvı değiştikten sonra 44 µs harcıyor. Cihaz iki kaydı da 1540 m/s ile hesaplarsa ekranda nasıl bir fark görürsün? Duvarın hareket ettiğini söylemek için başka hangi ölçüme ihtiyaç var?",
    "answer": "İlk derinlik 1,54 × 40 / 2 = 30,8 mm. İkinci derinlik 1,54 × 44 / 2 = 33,88 mm. Ekranda 3,08 mm uzaklaşma var. Yeni sıvıda sesin hızını, aralığını bildiğim iki işaretle bağımsız olarak ölçerim. Hız 1400 m/s çıkarsa ikinci kayıtta 1,4 × 44 / 2 = 30,8 mm bulurum. Bu durumda gecikmeyi hız değişimi açıklayabilir."
  },
  "slug": "tibbi-goruntuleme-fizigi",
  "title": "Tıbbi Görüntüleme Fiziği: Bedenin İçini Görmenin Beş Yolu",
  "field": "İnsan Bedeni",
  "level": "Lise–Lisans",
  "minutes": 50,
  "tagline": "Yankının dönüşünü zamanla. Ses hızını değiştirince sabit bir duvar ekranda kayıyor mu? Röntgen, BT, MR ve PET görüntülerinin hangi ölçümlere dayandığını keşfet.",
  "moments": {
    "Uzak yüzey": {
      "at": 500,
      "question": "Darbe 30,8 mm ilerledi. Saat 20 µs’yi gösterirken darbenin hangi noktada olması ikinci işaretin henüz kayda girmediğini açıklıyor?",
      "description": "20 µs geçti. Sarı iz 30,8 mm uzaktaki yüzeye ulaştı, turkuaz iz dönüşe başlıyor. Kayıtta yalnız gönderim var."
    },
    "Yarı uzaklık": {
      "at": 500,
      "question": "Kayıtta ikinci işaret neden tam 20 µs’de oluştu? 30,8 mm’lik yolu üstteki iki iz arasında nasıl paylaştırırsın?",
      "description": "20 µs geçti. Gidiş ve dönüş izlerinin her biri 15,4 mm. Probun aldığı yankı kayıtta ikinci işareti oluşturdu."
    }
  },
  "hook": "Bir kabın arka duvarı kıpırdamıyor. Yine de sesin geçtiği ortamı değiştirdiğinde ultrason görüntüsündeki duvar yerinden oynuyor. Değişen ölçüyü bulmak için yankı saatine bak.",
  "bigIdea": "Prob kısa bir ses darbesi gönderir ve yankıyı dinler. Dik gidip gelen sesin hızı sabitse hızı süreyle çarparak toplam yolu bulursun. Ses aynı yolu iki kez geçtiği için bu uzunluğun yarısı yüzeyin derinliğidir.",
  "story": [
    "Kapalı bir kutunun içinde nerede durduğunu bilmediğin bir bölme var. Bir ucuna hem ses gönderen hem ses alan bir dönüştürücü, yani prob koydun. Saatin üzerindeki ilk işaret sesin çıkışını, ikinci işaret yankının dönüşünü gösteriyor. İki işaret arasını ölçerek bölmenin yerini bulmaya çalışıyorsun.",
    "İlk denemede kutunun içini bildiğin bir sıvıyla doldurdun. Bir mikrosaniyede sesin kaç milimetre ilerlediğini biliyorsun. İkinci denemede sıvıyı değiştirdin. Yankı bu kez biraz gecikti. Eski hızla hesap yaparsan duvarı olduğundan uzakta gösterirsin. Sıvının değiştiğini bilmeseydin bu gecikmeyi duvarın uzaklaşması sanabilirdin.",
    "Şimdi probu kutu boyunca gezdir. Her konumda yankıları geldikleri sıraya göre diz ve güçlü yankıları parlak birer noktayla göster. Tek tek zaman kayıtlarını yan yana koyduğunda bir kesit belirir. Kayıtlardaki bir hız hatası, kesitteki bir çizginin yerini bu yüzden değiştirebilir."
  ],
  "core": [
    {
      "heading": "Yankının zamanı ve gücü",
      "body": "Geç dönen bir yankı, aynı hızda daha uzun bir yol demektir. Güçlü dönen bir yankıysa enerjinin daha büyük bölümünün proba ulaştığını söyler. Bir kesitte noktanın derinliği ile parlaklığı farklı ölçümlere dayanır.",
      "formula": "R = ((Z₂ − Z₁)/(Z₂ + Z₁))² · d = c·t/2 · f<sub>D</sub> = 2f₀v·cos θ / c",
      "formulaNote": "R, yansıyan şiddetin gelen şiddete oranı. Z = ρc, ρ yoğunluk, c ses hızı. Son eşitlikteki Doppler kayması hareketin ışın doğrultusundaki bileşenini ölçer.",
      "more": "İki yakın sınır ne zaman ayırt edilir?",
      "further": [
        "Yoğunlukla ses hızının çarpımına <strong>akustik empedans</strong> denir. Dalga sınıra dik geldiğinde iki ortamın empedansları birbirine yakınsa gelen enerjinin küçük bir bölümü yansır. Geri dönen sinyalin gücü, yol boyunca ne kadar zayıfladığına da bağlıdır.",
        "Ses darbesi uzunsa birbirine yakın iki yüzeyden gelen yankılar üst üste binebilir. Dalga boyu λ olan n çevrimlik bir darbede, ışın doğrultusunda ayırt edilebilen uzaklık yaklaşık nλ/2’dir. Aynı ortamda frekans arttıkça dalga boyu kısalır ama sinyal daha fazla zayıflayabilir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Röntgende üst üste düşen gölgeler",
      "body": "Bir ışın boyunca önce ince bir levha, sonra kalın bir levha var. Arkadaki dedektör kaç foton geçtiğini sayıyor. Levhaları ters sırayla dizersen bu basit modelde sayı değişmez. Tek bir gölge, yolda karşılaşılan yapıların sırasını göstermez.",
      "formula": "I = I₀·e<sup>−μx</sup> · HVL = ln 2 / μ · λ<sub>en küçük</sub> = hc/(eU)",
      "formulaNote": "Tek enerjili, dar ışın: saçılan fotonlar sayılmaz. 60 keV'de yumuşak doku için HVL = 3,193 cm; 80 kV'de λ<sub>en küçük</sub> = 15,50 pm.",
      "more": "Bir levha daha ekleyince kaç foton kalır?",
      "further": [
        "Aynı enerjideki fotonlardan oluşan dar bir demette, eşit kalınlıktaki aynı malzeme her adımda gelen fotonların ortalama aynı oranını geçirir. İlk levha 100 fotonun 50’sini geçiriyorsa ikinciden ortalama 25 foton beklersin. Şiddeti yarıya indiren kalınlığa yarı değer kalınlığı (HVL) denir.",
        "Bir X-ışını tüpünden pek çok enerjide foton çıkar. Düşük enerjili olanların önemli bir bölümü ilk katmanlarda soğurulur. Kalanların ortalama enerjisi yükseldiği için sonraki yarılanma daha fazla malzeme gerektirebilir. Deneyde bu etkiye ışın sertleşmesi diyoruz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "BT gölgeleri nasıl ayırır?",
      "body": "Yan yana duran iki kaleme uçlarından bakınca biri ötekini örtebilir. Yana geçince iki kalem de görünür. <strong>Bilgisayarlı tomografi</strong> (BT), farklı açılardan ölçülen zayıflamaları bir araya getirir. Amaç, hangi bölgenin ne kadar zayıflamaya yol açtığını bulmaktır.",
      "formula": "HU = 1000·(μ − μ<sub>su</sub>)/(μ<sub>su</sub> − μ<sub>hava</sub>)",
      "formulaNote": "60 keV'de μ = 0,2171 cm⁻¹ için 54,5 HU (yumuşak doku). Tam örnekleme için açı sayısı kabaca (π/2)·dedektör sayısı: 128 dedektörde 202.",
      "more": "Az açı ile az foton aynı izi mi bırakır?",
      "further": [
        "Paralel ışın modelinde her açıdan ölçülen zayıflamaları alt alta dizdiğinde bir sinogram elde edersin. Ölçümleri geldikleri yönlere yayarak kesiti yeniden kurabilirsin. Bu işlem tek başına bulanık bir görüntü verir. Rampa süzgeci, geri izdüşümdeki bu bulanıklığı gidermeye yardım eder.",
        "Az açı kullanırsan tek tek izdüşümlerin yönleri çizgiler hâlinde belirginleşir. Aynı açılarda daha az foton sayarsan rastgele dalgalanmalar daha görünür olur. Hounsfield ölçeğinde (HU) su 0, hava yaklaşık −1000 değerini alır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "MR ve PET konumu nasıl kodlar?",
      "body": "Manyetik rezonans (MR), manyetik alanı konumla değiştirerek farklı yerlerden gelen sinyalleri ayırt eder. Pozitron emisyon tomografisinde (PET) ise neredeyse aynı anda iki foton algılayan dedektörleri birleştirirsin. Birçok böyle çizgi, izleyicinin dağılımını bulmana yardım eder.",
      "formula": "S ≈ PD·(1 − e<sup>−TR/T1</sup>)·e<sup>−TE/T2</sup> · FOV = 1/((γ/2π)·G·Δt) · P<sub>çift</sub> = e<sup>−μL</sup>",
      "formulaNote": "Spin yankısının tam biçimi 1 − 2e<sup>−(TR − TE/2)/T1</sup> + e<sup>−TR/T1</sup>, TE ≪ TR iken basit formüle iner. 511 keV'de su için μ = 0,0960 cm⁻¹: 30 cm'lik çapta e<sup>−2,88</sup> = %5,6.",
      "more": "MR’da zamanlama, PET’te foton çifti neden önemli?",
      "further": [
        "Manyetik alan içindeki protonların ortak mıknatıslanması Larmor frekansıyla döner. Bu frekans alanla değişir. Radyo frekansı darbesinden sonra boyuna bileşenin toparlanmasını T1, enine bileşenin sönmesini T2 ile anlatırız. Darbelerin arasını (TR) ve yankıyı ölçme zamanını (TE) değiştirerek aynı yapıları farklı parlaklıklarda görebilirsin.",
        "PET’te izleyiciden çıkan pozitron bir elektronla karşılaşır. Durgun kabul edilen bir çiftin yok oluşunda yaklaşık zıt yönlere iki 511 keV foton çıkar. Tek bir çift, olayın çizgi üzerindeki yerini kesin olarak vermez. İki fotonun da etkileşmeden çıkma olasılığı, tekdüze ortamda aldıkları toplam yola bağlıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Doz hangi soruya yanıt verir?",
      "body": "Röntgen, BT ve PET’te iyonlaştırıcı ışınım kullanılır. MR ve ultrasonda görüntü başka fiziksel süreçlerle oluşur. <strong>Etkin doz</strong>, farklı ışınlamaları ortak bir ölçekte karşılaştırmaya yardım eder. Tek bir kişinin sağlık sonucunu bu sayıdan çıkaramazsın.",
      "formula": "doğal ışınım eşdeğeri = doz / (yıllık doğal doz) × 365 gün",
      "formulaNote": "2,4 mSv/yıl ölçütüyle 6,1–8 mSv yaklaşık 2,5–3,3 yıla denk gelir. Bu bir karşılaştırma ölçüsüdür, güvenlik eşiği değildir.",
      "more": "İki doz tablosundaki sayılar neden farklı çıkabilir?",
      "further": [
        "Soğurulan doz, birim kütle başına bırakılan enerjidir. Birimi gray (Gy), yani kilogram başına joule’dür. Etkin dozda ışınım türü ve organların duyarlılığı için ağırlıklar kullanılır. Sonuç sievert (Sv) cinsindendir.",
        "Çekim tekniği ve kapsamı değiştikçe sayılar da değişir. Örnek tablolarda göğüs filmi için 0,02 ile 0,1 mSv, göğüs BT’si için 6,1 ile 8 mSv arasında değerler görebilirsin. Doğal ışınımın yıllık ortalaması da seçilen bölgeye ve kaynağa göre değişir. Bu değerler kişiye özel bir inceleme önerisi vermez."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href='#yanki-saati'>deney kabında</a> gerçek ve hesaplanan uzaklıkları karşılaştır. Sonra <a href='#tab-t3'>Ultrason</a> bölümünde sesi farklı katmanlardan geçir. Diğer yöntemlerde de her seferinde tek bir ayarı değiştirip görüntüdeki izini ara.",
    "experiments": [
      {
        "id": "deney-yag-cihazi-kandirir-a-modunda-derinlik-hatasi",
        "title": "Sınırın görünen yeri",
        "predict": "Gerçekte 4 cm uzaklıktaki sınırı, cihaz sesin gerçekte olduğundan hızlı gittiğini varsayarsa daha yakında mı, daha uzakta mı gösterir?",
        "do": "<a href='#tab-t3'>Ultrason</a> bölümündeki A-modunda önce Karın, ardından Kalın yağ dizisini seç. İlk sınırın gerçek ve görünen derinliklerini yaz.",
        "observe": "İlk sınır birinci dizide 1,50 cm yerine 1,62 cm, ikincide 4,00 cm yerine 4,31 cm’de görünüyor. Derinlik farkı büyüdü.",
        "explain": "Yağ katmanı için kullanılan ses hızı 1430 m/s. Cihaz aynı süreyi 1540 m/s ile çarptığı için derinliği 1540/1430 ≈ 1,077 katına çıkarıyor. Aynı orandaki hata daha uzun yolda daha çok milimetreye karşılık gelir."
      },
      {
        "id": "deney-kemik-neden-beyaz-enerji-artinca-ne-olur",
        "title": "Foton enerjisi ve gölgenin gücü",
        "predict": "Tek enerjili fotonları 40 keV’den 100 keV’ye çıkarırsan omurga hattındaki kemik gölgesi çevresinden daha kolay mı ayrılır?",
        "do": "<a href='#tab-t1'>X-ışını</a> bölümünde göğüs filmi için 40, 60 ve 100 keV seç. Kemik kontrastını ve akciğer hattındaki foton oranını karşılaştır. 60 keV’ye dön. Piksel başına gelen foton sayısını 2.000’den 200’e indir.",
        "observe": "Kemik kontrastı sırasıyla %99,1, %84,4 ve %57,2. Akciğer hattındaki foton oranı 25,17’den 11,68’e, ardından 7,63’e düşüyor. 60 keV’de foton sayısını onda birine indirince düğümün kontrast-gürültü oranı 4,38’den 1,39’a iniyor.",
        "explain": "Bu örnekte enerji arttıkça kemikle çevresindeki dokunun zayıflatma katsayıları birbirine yaklaşıyor. Foton sayısını azaltınca ise sayımdaki göreli dalgalanma büyüyor. Bir sınırı ayırt edebilmen hem kontrasta hem gürültüye bağlı."
      },
      {
        "id": "deney-az-aci-cok-cizgi-bt-yi-bozmak",
        "title": "BT çizgilerinin kaynağı",
        "predict": "Doksan farklı yönden ölçüm alan bir düzeneği sekiz yöne indirirsen kesitteki dairelerin çevresinde ne görmeyi beklersin?",
        "do": "<a href='#tab-t2'>Tomografi</a> bölümünde önce başlangıç görünümünü incele. Sonra 8 açı, Süzgeçsiz ve Az foton seçeneklerini dene. Her seçimden önce bölümü sıfırla. Son olarak Hounsfield kutusuna 0,2171 yaz.",
        "observe": "Sekiz açıda çizgiler beliriyor. Su dolu bölge için 2 HU yerine 52 HU okunuyor. Süzgeci kaldırınca görüntü bulanıklaşıyor. Az fotonda gürültü 28 HU’dan 585 HU’ya çıkıyor. Kutudaki değer 54,5 HU’ya karşılık geliyor.",
        "explain": "Sekiz yönde izdüşüm çizgileri birbirini yeterince tamamlayamaz. Süzgeci kaldırdığında geri izdüşümün bulanıklığı kalır. Foton sayısı azaldığında ise komşu noktaların sayımları arasında daha büyük göreli dalgalanmalar görürsün."
      },
      {
        "id": "deney-ayni-beyin-uc-goruntu-t1-t2-ve-pd",
        "title": "Aynı kesiti üç farklı zamanda oku",
        "predict": "Aynı yapay beyin kesitinde beyin omurilik sıvısı (BOS) hangi zamanlama ile daha parlak görünür?",
        "do": "<a href='#tab-t4'>MR</a> bölümünde T1, T2 ve PD ağırlıklı ayarları sırayla dene. Görüntüyü tablodaki kuramsal sinyal ve Bloch hesabıyla karşılaştır.",
        "observe": "T1 ağırlıklı görüntüde BOS karanlık. Kuramsal sinyali 0,1078. T2 ağırlıklı ayarda sinyali 0,5746 ve kesitte parlak. PD ağırlıklı ayarda dokular arasındaki farkların bir bölümü küçülüyor.",
        "explain": "BOS’un boyuna mıknatıslanması yavaş toparlandığından kısa tekrar aralığında sinyali zayıf kalır. Uzun yankı süresinde ise enine mıknatıslanması yavaş söndüğü için çevresindeki yapılara göre parlak görünür. Değişen şey sinyali ölçtüğün zamandır."
      }
    ]
  },
  "wow": [
    {
      "title": "İki fotonun enerjisi arasında 227 milyar kat fark",
      "body": "1,5 T alanlı MR örneğinde radyo frekansı yaklaşık 63,87 MHz. Tek bir radyo fotonunun enerjisi 2,64 × 10⁻⁷ eV. Bunu 60 keV’lik bir X-ışını fotonuyla karşılaştır. Enerji oranı yaklaşık 227 milyar."
    },
    {
      "title": "Bir el, bir yüzük, iki gölge",
      "body": "Röntgen’in eşi Anna Bertha’nın elini görüntülediği ünlü deneyde kemiklerin yanında yüzük de ayırt edilir. Tek bir görüntüde bile farklı maddelerin ışını ne kadar farklı zayıflatabildiğini görebilirsin."
    },
    {
      "title": "PET modelinde on çiftten yalnızca biri",
      "body": "Başlangıç ayarında 20.000 yok oluş olayından 1.864 foton çifti kaydediliyor. Sinyal için iki fotonun da ulaşması gerekiyor. Çap boyunca toplam 30 cm yol alan iki fotonun modelde etkileşmeden çıkma olasılığı yaklaşık %5,6. Daha kısa yolları da hesaba kattığında genel ortalama değişiyor."
    }
  ],
  "reasoning": [
    {
      "title": "Bir tepe mi, iki tepe mi?",
      "example": "Bir kayıt çizgisinde ilk yankı 40 µs, ikinci yankı 44 µs sonra geliyor. Ortamda ses hızı sabit ve 1,54 mm/µs. Dalgalar sınırlara dik ulaşıyor.",
      "prompt": "Sınırlar arasındaki uzaklığı bul. Her yankı 6 µs sürüyorsa grafikte iki ayrı tepe seçemeyişin tek bir sınır bulunduğunu kanıtlar mı?",
      "model": "Yankılar arasında 4 µs var. Fazladan gidilen ve dönülen yolun yarısı 1,54 × 4/2 = 3,08 mm. Her yankı aradaki gecikmeden uzun sürdüğü için kayıtlar örtüşebilir. Tek bir tepe iki yakın yansıtıcıdan da kaynaklanabilir."
    }
  ],
  "worked": {
    "title": "Kırk mikrosaniyede gidip gelmek",
    "prompt": "Bir yüzeye dik gönderilen sesin yankısı 40 µs sonra alınıyor. Ses hızı yol boyunca 1540 m/s. Yüzey kaç milimetre uzakta? 20 µs’de kayıtta neden henüz yankı yok?",
    "steps": [
      "Bir mikrosaniye (µs) saniyenin milyonda biri. Ses 1540 m/s hızla bir mikrosaniyede 1,54 mm ilerler.",
      "Kırk mikrosaniyede katettiği yol 1,54 × 40 = 61,6 mm. Bu sayıya dönüş yolu da dâhil.",
      "Gidiş ve dönüş aynı uzunlukta. Probdan yüzeye uzaklık 61,6 / 2 = 30,8 mm."
    ],
    "result": "Yirminci mikrosaniyede ses yüzeye henüz ulaştı. Ölçümün tamamlanması için bir 20 µs daha gerekiyor. Yüzey 15,4 mm uzakta olsaydı ilk 20 µs içinde ses gidip dönebilirdi."
  },
  "misconceptions": [
    {
      "myth": "Ultrason görüntüsünü dokular arasındaki ses hızı farkı çizer.",
      "truth": "Yankıyı akustik empedans farkı (Z = ρc) belirler: yoğunluk ve hız birlikte. 07. sekmedeki kartta karaciğerden suya geçişte ses hızı %6,1 değişir ama yansıyan şiddet yalnız %0,322'dir. Cihaz ses hızını yalnız zamanı derinliğe çevirmek için kullanır ve her yerde 1540 m/s varsayar."
    },
    {
      "myth": "Yüksek frekanslı ultrason daha güçlüdür, daha derine iner.",
      "truth": "Dokudaki zayıflama (dB) frekansla yaklaşık doğru orantılı artar. 03. sekmenin B-modu bölümünde 60 dB'lik alma aralığıyla görülebilen derinlik 2 MHz'de 30,0 cm, 15 MHz'de yalnız 4,0 cm'dir. Yüksek frekans daha ince ayrıntı (dalga boyu 0,770 yerine 0,103 mm) verir ama sığ kalır."
    },
    {
      "myth": "İki yarı değer kalınlığı ışını tamamen durdurur.",
      "truth": "Her HVL kendisine ulaşanın yarısını durdurur. İki HVL sonra %25, dört HVL sonra (1/2)⁴ = %6,25 kalır. 01. sekmede 5,0 cm yumuşak doku 1,57 HVL'dir ve fotonların %33,78'i (kuram) geçer; zayıflama üsteldir, sıfıra hiçbir sonlu kalınlıkta inilmez."
    },
    {
      "myth": "Doppler'de ışın damara dik tutulursa kayma en büyük olur.",
      "truth": "Kaymayı hızın ışın doğrultusundaki bileşeni v·cos θ üretir. 03. sekmede \"θ = 90°\" hazırında kayma 0 Hz'dir ve hız ölçülemez; ölçüm için açı küçültülür. Öte yandan küçük açı ve yüksek hız örtüşmeye yol açabilir: \"Örtüşme\" hazırında 6494 Hz'lik kayma −1506 Hz'de, ters yönde görünür."
    }
  ],
  "glossary": [
    {
      "term": "Doğrusal zayıflama katsayısı (μ)",
      "definition": "Bir fotonun maddede birim yol başına etkileşme olasılığı (cm⁻¹); kütle zayıflama katsayısı μ/ρ ile yoğunluğun çarpımıdır."
    },
    {
      "term": "Yarı değer kalınlığı (HVL)",
      "definition": "Bir ışının şiddetini yarıya indiren madde kalınlığı; tek enerjili ışında ln 2/μ."
    },
    {
      "term": "Sinogram",
      "definition": "BT'de izdüşümlerin açıya ve dedektör konumuna göre dizilmiş hâli; her nokta bir sinüs eğrisi çizer."
    },
    {
      "term": "Hounsfield birimi (HU)",
      "definition": "BT'de μ'nün suya göre ölçeklenmiş değeri: su 0, hava −1000 HU."
    },
    {
      "term": "Akustik empedans (Z)",
      "definition": "Yoğunluk ile ses hızının çarpımı ρc; birimi rayl (kg·m⁻²·s⁻¹), dokular için MRayl mertebesinde."
    },
    {
      "term": "Larmor frekansı",
      "definition": "Manyetik alandaki spin mıknatıslanmasının alan çevresinde dönme frekansı; proton için 42,577 MHz/T × B."
    },
    {
      "term": "T1 ve T2",
      "definition": "MR'da boyuna mıknatıslanmanın geri kazanılma (T1) ve enine mıknatıslanmanın sönme (T2) zaman sabitleri."
    },
    {
      "term": "Etkin doz",
      "definition": "Organ duyarlılığı ve ışın türüyle ağırlıklandırılmış, bütün beden için tek sayıya çevrilmiş doz (sievert, Sv); bireysel risk değil, karşılaştırma büyüklüğüdür."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her yöntem lisansta tam bir dersin konusudur. BT'nin matematiği <strong>Radon dönüşümü</strong> ve <strong>Fourier dilim teoremidir</strong>: bir izdüşümün Fourier dönüşümü, kesitin iki boyutlu Fourier dönüşümünün bir doğru boyunca dilimidir; rampa süzgecinin |ω| çarpanı kutupsal koordinattaki Jakobyenden gelir. MR, Bloch denklemleri ve k-uzayıyla aynı Fourier dilini konuşur. Ultrason dalga denklemine ve sinyal işlemeye (örnekleme kuramı, Nyquist sınırı, örtüşme) dayanır; PET ise olasılık ve istatistiksel geri kurma (en çok olabilirlik, yinelemeli yöntemler) ister.",
      "Tıp fakültesinde konu Biyofizik ve Radyoloji derslerinde, mühendislikte Biyomedikal Görüntüleme, Tıbbi Fizik ve Radyasyondan Korunma derslerinde yeniden karşına çıkar; Modern Fizik ve Nükleer Fizik dersleri fotoelektrik olay, Compton saçılması ve pozitron yok olmasının ayrıntısını verir. Hatırlatma: bu sayfa görüntülemenin fiziğini öğretir, tanı ya da tetkik önerisi değildir. Sağlıkla ilgili kararlar için bir sağlık profesyoneline başvurun; acil durumda 112."
    ],
    "topics": [
      "Radon dönüşümü ve Fourier dilim teoremi",
      "Süzgeçli geri izdüşüm ve yinelemeli geri kurma",
      "Fotoelektrik olay ve Compton saçılması",
      "Dalga denklemi ve akustik empedans",
      "Örnekleme kuramı ve örtüşme",
      "Bloch denklemleri ve k-uzayı",
      "Poisson istatistiği ve kontrast-gürültü oranı",
      "Etkin doz, LNT modeli ve ALARA"
    ]
  },
  "quiz": [
    {
      "question": "Hızı 1,54 mm/µs olan sesin yankısı 20 µs sonra geliyor. Yüzey ne kadar uzakta?",
      "options": [
        "30,8 mm",
        "7,7 mm",
        "15,4 mm"
      ],
      "answer": 2,
      "explanation": "Yirmi mikrosaniyenin yarısı gidişe ayrılır. 1,54 × 10 = 15,4 mm. Toplam yol bunun iki katıdır."
    },
    {
      "question": "Tek bir röntgen görüntüsünde üst üste düşen iki parçayı konumlarına göre ayırmaya hangi değişiklik yardım eder?",
      "options": [
        "Aynı yönden daha fazla foton saymak",
        "Farklı yönlerden izdüşüm almak",
        "Aynı görüntüyü büyütmek"
      ],
      "answer": 1,
      "explanation": "Başka yönlerden bakınca parçaların izdüşümleri ayrılabilir. Aynı doğrultuda daha çok foton saymak tek başına derinlik sırasını vermez."
    },
    {
      "question": "Bir PET düzeneğinde aynı olaydan gelen iki foton karşılıklı dedektörlere ulaştı. Bu tek kayıttan ne çıkarabilirsin?",
      "options": [
        "Olayın yakınında gerçekleştiği doğruyu",
        "Olayın tam orta noktada gerçekleştiğini",
        "Yankının gidiş dönüş süresini"
      ],
      "answer": 0,
      "explanation": "İki dedektörü birleştiren çizgi olası yerleri sınırlar. Yalnızca bu iki dedektörün konumundan olayın çizgi üzerindeki tam yerini bulamazsın."
    }
  ],
  "next": [
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma: Rastlantıdan Doğan Yasa",
      "why": "05. sekmedeki izleyicilerin yarı ömür eğrisinin rastlantısal bozunmalardan nasıl doğduğu; Hekim yolunda bu basamağın sonraki durağı."
    },
    {
      "href": "nukleer-fizik.html",
      "title": "Çekirdek Bağlanma Enerjisi: Kütle Açığı, Fisyon ve Füzyon",
      "why": "Kütle–enerji eşdeğerliği ve bağlanma enerjisi: PET'teki 511 keV'lik fotonların kaynağı olan E = mc² ilişkisinin çekirdek fiziğindeki karşılığı."
    },
    {
      "href": "doppler-etkisi.html",
      "title": "Doppler Etkisi: Dalga Cepheleri ve Ses Patlaması",
      "why": "Hareketli kaynak ve gözlemcide frekans kaymasının genel kuramı; ultrasondaki 2f₀v·cos θ/c formülünün arkasındaki dalga cepheleri."
    },
    {
      "href": "fourier-ses.html",
      "title": "Fourier: Sesten Örneklere",
      "why": "Sinyali frekanslarına ayırma ve örnekleme: MR'da frekans kodlamanın, Doppler'de örtüşmenin ve BT'deki rampa süzgecinin ortak dili."
    }
  ],
  "sources": [
    {
      "title": "Ultrasonda konum ve görüntü hataları",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8429541/",
      "note": "Cihazın ses hızını 1540 m/s kabul etmesi, gidiş dönüş süresinden derinlik hesabı ve hız farklılıklarının ekrandaki etkisi."
    },
    {
      "title": "Godfrey Hounsfield (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Godfrey_Hounsfield",
      "note": "EMI'deki çalışma, 1 Ekim 1971'de Atkinson Morley Hastanesi'ndeki ilk hasta taraması ve Allan Cormack ile paylaşılan 1979 Nobel Fizyoloji veya Tıp Ödülü."
    },
    {
      "title": "NCBI Bookshelf · Doppler Ultrasonography",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK580539/",
      "note": "Yankı süresinden uzaklık çıkarma, modelde kullanılan ses hızı ve Doppler kayması."
    },
    {
      "title": "Paul Lauterbur (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Paul_Lauterbur",
      "note": "1973 tarihli Nature makalesi (gradyanla görüntü oluşturma) ve Peter Mansfield ile paylaşılan 2003 Nobel Fizyoloji veya Tıp Ödülü."
    },
    {
      "title": "Radiation Dose in X-Ray and CT Exams (RadiologyInfo.org, ACR/RSNA)",
      "url": "https://www.radiologyinfo.org/en/info/safety-xray",
      "note": "Erişkin için tipik etkin dozlar (göğüs filmi 0,1, göğüs BT'si 6,1, karın-pelvis BT'si 7,7, PET/BT 22,7 mSv) ve ABD'de yılda yaklaşık 3 mSv doğal ışınım; son gözden geçirme 15 Nisan 2025."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Ultrason cihazı bir yüzeyin ne kadar uzakta olduğunu nasıl bilir?",
    "intro": "Karşındaki duvara kısa bir ses gönderdiğini düşün. Yankı sana döndüğünde saati durduruyorsun. Elinde bir süre var. Bu süreyi uzaklığa çevirebilmek için sesin izlediği yolu ve o yolda ne kadar hızlı ilerlediğini bilmen gerekiyor.",
    "lens": "Saat 20 mikrosaniyeyi gösterdiğinde ses nerede? İki yüzeyde de gidiş izini, ardından dönüş izini takip et. Probun kaydına ikinci işaret ne zaman geliyor?",
    "practice": "Aynı duvarın yerini üç farklı hızda ölç",
    "takeaway": "Bir görüntüyü okurken önce cihazın ne ölçtüğünü, sonra ölçüyü konuma nasıl çevirdiğini sor. Ultrasonda saat gidiş ve dönüşü birlikte tutar. Kullanılan ses hızı gerçeğinden farklıysa süre doğru ölçülse bile yüzey ekranda yanlış derinlikte görünür."
  }
};
