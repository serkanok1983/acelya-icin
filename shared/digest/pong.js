window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pong"] = {
  "predict": "Atış eğimini değiştirince sağ duvara ulaşma zamanı ve çarpma yüksekliği nasıl değişir?",
  "transfer": {
    "prompt": "Yatay hız ikiye katlanırsa karşı kenara ulaşma süresi ne olur?",
    "answer": "Yol sabit. Sekiz birimi saniyede sekiz birim hızla bir saniyede alırım. Düşey sekmeler bu süreyi değiştirmez."
  },
  "slug": "pong",
  "title": "Pong: Bir Topun Geometrisi",
  "field": "Oyun",
  "level": "Lise hazırlık",
  "minutes": 25,
  "tagline": "Raketi nereye götüreceğini top yola çıktığında kestirebilir misin? Yatay hızı 4’te tut. Düşey hızı 1’den 2’ye çıkarıp son iki çizginin eğimine bak.",
  "hook": "Raketi nereye götüreceğini top yola çıktığında kestirebilir misin? Topun önünde sekiz birimlik bir masa var. Bir saniyede dört birim sağa gidiyorsa iki saniyen var. Bu sırada topun üst kenara çarpması seni daha erken harekete zorlar mı?",
  "bigIdea": "Düz bir kenardan ideal yansımada yalnız kenara dik hız bileşeni yön değiştirir. Sekmeleri açarak düz bir yol üzerinde süre ve varış konumunu bulabilirsin.",
  "story": [
    "Ekranda top sektiren ilk oyunlardan biri sayısal bir bilgisayarda bile çalışmıyordu. 1958'de Brookhaven Ulusal Laboratuvarı'nda fizikçi William Higinbotham, yıllık ziyaretçi gününde insanlar sıkılmasın diye mermi yörüngesi hesaplayan bir analog bilgisayarı osiloskopa bağladı ve <strong>Tennis for Two</strong>'yu yaptı: yandan görünen bir tenis kortu, yerçekimiyle düşen bir nokta, ağa takılan toplar; her oyuncunun elinde bir vuruş düğmesi ve açıyı ayarlayan bir topuz. Yüzlerce ziyaretçi sıraya girdi. 1959'daki ikinci gösteriden sonra cihaz söküldü, parçaları başka deneylere gitti; Higinbotham patent bile almadı. Yıllar sonra, oyunla değil nükleer silahlanmaya karşı çalışmalarıyla hatırlanmak istediğini söyleyecekti.",
    "Asıl zincir 1960'ların sonunda Ralph Baer'le başladı. Televizyona bağlanan bir oyun kutusu fikrini, çalıştığı savunma elektroniği şirketi Sanders Associates'te küçük bir ekiple geliştirdi; prototipine 'Brown Box' deniyordu ve içinde bir masa tenisi oyunu vardı. Bu kutu 1972'de <strong>Magnavox Odyssey</strong> adıyla satışa çıktı: tarihin ilk ev konsolu. Mayıs 1972'de Burlingame'deki bir tanıtımda Nolan Bushnell o tenis oyununu oynadı; bir ay kadar sonra Ted Dabney ile Atari'yi kurdu ve işe aldığı genç mühendis Allan Alcorn'a bir 'alıştırma' verdi: bir top, iki raket. Bushnell bunun General Electric için sipariş olduğunu söylemişti; değildi. Alcorn alıştırmayı ciddiye aldı ve oyunu oyun yapan üç şeyi ekledi: raketi sekiz bölüme ayırıp her bölümün topu farklı açıyla göndermesini sağladı, topu oyunda kaldıkça hızlandırdı ve bir vuruş sesi koydu. Mikroişlemci yoktu, yazılım yoktu; her şey onlarca mantık çipiyle, elle kurulmuş devreydi.",
    "Prototip Ağustos 1972'de Sunnyvale'deki Andy Capp's Tavern'e kondu. Birkaç gün sonra barın sahibi makinenin bozulduğunu bildirdi; Alcorn gidip baktığında bozuk para kutusunun dolup taştığını gördü. Hikâyenin bu kısmı Alcorn ve Bushnell'in anlatımıdır; ama rakamlar anlatıdan ibaret değil: Atari Pong'u Kasım 1972'de duyurdu, 1974 sonuna kadar 8000'den fazla kabin sattı ve dünyanın her yerinde kopyaları çıktı. Baer'in patentlerinin lisansını elinde tutan Magnavox dava açtı; anlaşmazlık 1976'da Atari'nin lisans alıp ödeme yapmasıyla kapandı. 1975'te Sears kataloğundan satılan ev tipi Pong ise bir konsolu Noel hediyesine çevirdi. Bugün hangi oyunu açarsan aç, çekirdeğinde Alcorn'un çiplerle kurduğu işin yazılım hâli döner: konumu güncelle, çarpışmayı denetle, çiz; saniyede altmış kez."
  ],
  "core": [
    {
      "heading": "Katlanan yükseklik",
      "body": "Üst kenarı dört birimde olan masayı yukarı doğru aynada çoğalt. Beş birim yüksekliğe ulaşan düz yol ilk masaya geri katlanınca üçüncü birime iner. İki yansıma sonra yükseklikleri saymaya yeniden sıfırdan başlarsın.",
      "more": "Bağıntıyı ayrıntılı incele",
      "further": [
        "<strong>Hız bir oktur: iki bileşen</strong>",
        "Sayfadaki <strong>Hız</strong> göstergesi tek bir sayı verir, oyun başında 4.00. Bu sayı topun her adımda kaç piksel ilerlediğidir; ama top çapraz gidiyorsa bu uzunluk ikiye bölünür. Topun yönü yatayla θ açısı yapıyorsa, yatay ilerleme v·cos θ, dikey ilerleme v·sin θ olur. Kod da tam bunu yapar: ballDX = v·cos θ, ballDY = v·sin θ. İki bileşenin kareleri toplamının karekökü yine v'dir; yani top ne kadar dik giderse gitsin, 'hızı' değişmez, sadece yatay ilerlemesi azalır. Dik vuruşların karşıya daha geç varmasının sebebi budur.",
        "v<sub>x</sub> = v·cos θ,  v<sub>y</sub> = v·sin θ,  v² = v<sub>x</sub>² + v<sub>y</sub>²"
      ]
    },
    {
      "heading": "Duvar: yansıma yasası",
      "body": "Top üst ya da alt kenara değdiğinde kod tek bir şey yapar: dikey bileşenin işaretini çevirir, yatay bileşene dokunmaz. Bu, aynanın ışığa yaptığıdır: geliş açısı gidiş açısına eşittir ve hızın büyüklüğü korunur. Geometrik sonucu şaşırtıcıdır: topun çizdiği zikzak yalnızca açıya bağlıdır, hıza değil. 60°'lik bir top ister 4 ister 10 hızla gitsin, karşı rakete varana kadar aynı sayıda duvara çarpar; hız sadece bunu kaç saniyede yaptığını belirler.",
      "formula": "(v<sub>x</sub>, v<sub>y</sub>) → (v<sub>x</sub>, −v<sub>y</sub>)",
      "formulaNote": "Mükemmel esnek çarpışma: enerji ve hız büyüklüğü kayıpsız korunur."
    },
    {
      "heading": "Raket: yansıma değil, kural",
      "body": "Gerçek bir düz duvar gibi davransaydı raket yalnızca yatay bileşeni çevirirdi ve top geldiği açıyla dönerdi. Pong öyle yapmaz; Alcorn'un 1972'deki fikrini kullanır. Kod, topun raket merkezine olan uzaklığını raketin yarı boyuna (40 piksel) böler, −1 ile +1 arasına sıkıştırır ve bu sayıyı 60° ile çarpar. Tam ortadan vuruş 0°: top dümdüz gider. Raketin en ucundan vuruş 60°: dik bir çapraz. Topun geliş açısı denklemde hiç yoktur; yeni yön tamamen senin elinde. Hız büyüklüğü de korunur, yalnızca iki bileşene yeniden dağıtılır. Oyunun 'strateji' dediği şey bu tek satırdır.",
      "formula": "θ = (y<sub>top</sub> − y<sub>merkez</sub>) / 40 × 60°",
      "formulaNote": "Kodda açı radyandır: relativeHit × π/3. 20 piksel uzaklık 30°, 40 piksel 60° verir."
    },
    {
      "heading": "Saniyede 60 adım: zaman nasıl akar",
      "body": "Oyunda sürekli hareket yoktur; vardır gibi görünür. Her adımda konum, hız kadar artırılır: x ← x + v<sub>x</sub>, y ← y + v<sub>y</sub>. Sayfa bu adımı ekranın tazeleme hızından bağımsız olarak saniyede tam 60 kez atar; bir 'zaman biriktirici' geciken kareleri sonradan telafi eder. Bu yöntem matematikte <strong>Euler adımı</strong>dır ve en büyük tuzağı tünellemedir: top bir adımda engelin kalınlığından fazla ilerlerse çarpışma hiç fark edilmez. Burada raketin yakalama penceresi 18 piksel, en yüksek hız ise 10 piksel/adım; pencere adımdan büyük olduğu için top raketi hiçbir zaman 'delip geçmez'. Hızın 10'da kilitlenmesi işte bu yüzden keyfi bir sayı değil, bir güvenlik payıdır.",
      "formula": "x<sub>n+1</sub> = x<sub>n</sub> + v<sub>x</sub>·Δt,  Δt = 1/60 s",
      "formulaNote": "Kodda Δt birim sayılır; hızlar zaten piksel/adım olarak tutulur."
    },
    {
      "heading": "Rakibin beyni: üç satırlık kontrolcü",
      "body": "Sağdaki raket düşünmez, kovalar. Her adımda raket merkezi topun 20 piksel üstündeyse aşağı, 20 piksel altındaysa yukarı kayar; aradaysa durur. Adım boyu senin raketinin yüzde 70'idir: sen 8 piksel, o 5.6 piksel. Bu üç satırın iki sonucu var. Birincisi, yavaş toplarda bilgisayar topu en çok 20 piksel sapmayla karşılar, yani vuruşları 30°'yi pek aşmaz; raketi kenara dayandığında 48°'ye çıkabilir. Dik vuruşu ancak top ondan hızlı kaçıp raketin ucuna çarptığında yapar; o da zaten kaçırmak üzereyken (Hız 6.86 ve üstünde, senin uç vuruşlarına karşı). İkincisi, topun dikey hızı 5.6'yı aştığında rakip adım adım geride kalır: 60°'lik vuruşta bu, v > 6.47 demektir. Ama geride kalmak kaçırmak değildir; duvar sekmesi topu geri döndürüp raketin kucağına bırakabilir. Kodun aynısıyla yapılan benzetimde 6.86'da tek top bile geçmez; ilk kaçışlar 7.40'ta başlar ve 10.00'da bile uç vuruşların ancak üçte ikisi geçer.",
      "formula": "|y<sub>raket</sub> − y<sub>top</sub>| > 20 ⇒ 5.6 piksel/adım yaklaş",
      "formulaNote": "20 piksellik aralığa 'ölü bölge' denir; raketin titremesini önler ama vuruş açısını da sınırlar.",
      "more": "Ek çözüm ve oyun alıştırması",
      "further": [
        "<strong>Uç vuruşun yolculuğu</strong>",
        "Hız 4.00 iken topu raketin en ucuyla karşıladın. Topun bileşenlerini bul; karşı rakete kaç saniyede ulaşır, yolda kaç kez duvara çarpar? Ortadan vuruşla karşılaştır.",
        "Açıyı bul: uç vuruşta relativeHit = 1, θ = 1 × 60° = 60°.",
        "Bileşenlere ayır: v<sub>x</sub> = 4.00 × cos 60° = 2.00 piksel/adım, v<sub>y</sub> = 4.00 × sin 60° ≈ 3.46 piksel/adım. Kontrol: 2.00² + 3.46² ≈ 16 = 4².",
        "Yatay yolu hesapla: senin raketinin yakalama çizgisi x = 18, rakibinki x = 782; aradaki mesafe 764 piksel. 764 / 2.00 = 382 adım; 60 adım bir saniye olduğundan 382 / 60 ≈ 6.4 saniye.",
        "Dikey yolu hesapla: 382 adım × 3.46 ≈ 1323 piksel. Top 8 ile 392 arasında, yani 384 piksellik bir şeritte gidip gelir; 1323 / 384 ≈ 3.4, yani vuruşun yüksekliğine ve yönüne göre üç ya da dört duvar sekmesi.",
        "Ortadan vuruşla karşılaştır: θ = 0°, v<sub>x</sub> = 4.00; 764 / 4.00 = 191 adım ≈ 3.2 saniye, sıfır sekme.",
        "Uçtan vuruşta topun yatay hız bileşeni 4 × cos 60° = 2 piksel/adımdır. Ortadan vuruşta yatay bileşen 4 olur. Karşı kenara yatay uzaklık aynı kaldığından süre yaklaşık 3,2 saniyeden 6,4 saniyeye çıkar. Üst ve alt duvardaki sekmeler dikey bileşenin işaretini değiştirir, yatay ilerlemeyi durdurmaz.",
        "<strong>Ortadan mı, uçtan mı?</strong>",
        "Topu raketin tam ortasıyla karşılarsan nasıl bir çizgi çizer? En ucuyla karşılarsan karşıya varana kadar kaç kez duvara çarpar: bir mi, üç mü, on mu?",
        "Hız 4.00'da raketi topun hizasına getir ve topun raketin ortasına denk gelmesini sağla. Sonraki vuruşta raketi öyle ayarla ki top raketin en üst ya da en alt birkaç pikseline çarpsın.",
        "Ortadan vuruş dümdüz yatay bir çizgi: top hiç duvara değmeden yaklaşık 3.2 saniyede karşıya ulaşır. Uç vuruş dik bir zikzak: 60°'ye yakın bir çizgi, karşıya varana kadar üç ya da dört duvar sekmesi ve 6 saniyeyi aşan bir yolculuk (tam uçta 6.4 saniye; uçtan 4 piksel içeride 5.4).",
        "Ortada θ = 0°, cos 0 = 1: hızın tamamı yataydır. Uçta θ = 60°, cos 60° = 0.5: yatay ilerleme yarıya iner, karşıya varmak iki kat uzun sürer; dikey bileşen 3.46 piksel/adım olduğundan top yolda 1300 piksel kadar aşağı yukarı gider, 384 piksellik alanda bu üç dört sekme eder."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#raket-hatti\">Yansıyan yolun ucunu yakala</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Yansıyan yolun ucunu yakala",
        "id": "deney-ortadan-mi-uctan-mi",
        "predict": "Aynı anda aynı noktaya ulaşan iki topun yolda kaç kez sektiğini yalnız varıştan anlayabilir misin?",
        "do": "Yatay hızı 4’te tut. Düşey hızı 1’den 2’ye çıkarıp son iki çizginin eğimine bak.",
        "observe": "İki iz de aynı yerde biter. İkinci topun üst kenarda fazladan bir dönüşü vardır.",
        "explain": "Modelde top nokta kabul edildi. Raketin topa vereceği yeni açı bu hesabın dışında."
      },
      {
        "title": "Space ve üstel büyüme",
        "predict": "Her basış hızı yüzde 8 artırıyorsa 4.00'dan 10.00'a kaç basışta çıkılır? Hız artınca topun yönü değişir mi?",
        "do": "Space'e her seferinde bir kez basıp Hız göstergesini not et. Topun çizdiği çizginin eğimine de bak.",
        "observe": "Dizi şöyle gider: 4.32, 4.67, 5.04, 5.44, 5.88, 6.35, 6.86, 7.40, 8.00, 8.64, 9.33 ve 12. basışta 10.00; sonra gösterge kıpırdamaz. Top hızlanır ama çizgisinin eğimi aynı kalır.",
        "explain": "Hız her basışta 1.08 ile çarpılır: v<sub>n</sub> = 4 × 1.08<sup>n</sup>. 10'a ulaşmak için 1.08<sup>n</sup> ≥ 2.5 gerekir; n ≈ 11.9, yani 12 basış. Yön değişmez çünkü kod iki bileşeni de aynı oranla çarpar; oran değişmeyince açı da değişmez. 10.00 üst sınırdır, kod daha ötesine izin vermez.",
        "id": "deney-space-ve-ustel-buyume"
      },
      {
        "title": "Bilgisayarın vuruş açısı",
        "predict": "Bilgisayar da senin gibi 60°'lik dik vuruş yapabilir mi? Ona dümdüz yatay bir top gönderirsen nasıl geri gelir?",
        "do": "Hız 4.00'da birkaç ralli oyna; bilgisayarın geri gönderdiği topların eğimini kendi uç vuruşlarınla karşılaştır. Sonra ortadan vurup yatay top gönder ve dönüşü izle.",
        "observe": "Bilgisayarın vuruşları hep daha yatıktır; onda dokuzu 35°'nin altında kalır. Yalnızca raketi en üstte ya da en altta sıkıştığında daha dik, en çok 48° civarında döner. Yatay gönderdiğin top neredeyse yatay geri gelir.",
        "explain": "Rakip, merkezi topa 20 pikselden yakınken durur; 20/40 = 0.5, 0.5 × 60° = 30°. Top o son adımda birkaç piksel daha kayabildiği için açı 30°'yi biraz aşabilir. Kenarda raket 0 ile 320 arasına sıkıştırılır, merkezi 40'tan yukarı çıkamaz; top 8'e kadar inebildiğinden sapma 32 piksel, açı 0.8 × 60° = 48° olur. 60° için topun raketin tam ucuna gelmesi gerekir; yavaş topta ölü bölge buna izin vermez. Hız 6.86'ya çıkınca uç vuruşların karşısında raket geride kalmaya başlar ve top ara sıra onun ucuna da çarpar; o zaman rakibin dönüşü de 60°'ye kadar dikleşir.",
        "id": "deney-bilgisayarin-vurus-acisi"
      },
      {
        "title": "Bilgisayarı yenmenin eşiği",
        "predict": "Rakip raket adımda 5.6 piksel kayabiliyor. 60°'lik vuruşun dikey hızı v·sin 60° olduğuna göre hangi Hız değerinden sonra rakip geride kalmaya başlar? Geride kalmak kaçırmak için yeterli mi?",
        "do": "Space'e 7 kez basıp Hız'ı 6.86'ya getir; on kadar uç vuruş (raketin son üç dört pikseli) dene ve kaçının geçtiğini say. Sonra 8. basışla 7.40'a, 9. basışla 8.00'e çık ve her hızda sayımı tekrarla. Son olarak 10.00'da hem uçtan hem ortadan vur.",
        "observe": "6.86'da rakip her şeyi yakalar; raket topun peşinden koşar ama hep yetişir. 7.40'ta ilk kaçışlar başlar: tam uca gelen vuruşların yarıya yakını geçer, uçtan dört piksel içeridekilerin ise onda biri bile geçmez. 8.00'de uç vuruşların yarıdan biraz fazlası, 10.00'da yaklaşık üçte ikisi geçer. Geçip geçmeyeceğini çoğu kez topun son duvar sekmesi belirler: sekme rakibe yakınsa top geri dönüp onun kucağına düşer, uzaktaysa raket geride kalır. Ortadan ve raketin yarı noktasından (30°) vuruşları ise rakip hiçbir hızda kaçırmaz.",
        "explain": "v·sin 60° > 5.6 koşulu v > 6.47 verir; ama bu gerekli, yeterli değil. Hız 10.00'da dikey hız 10 × sin 60° ≈ 8.66: açık adımda en çok 3 piksel büyür, 7.40'ta 0.8. Raketin yarı boyu 40 piksel olduğundan topun sekmesiz on küsur adım kaçması gerekir; duvar sekmesi ise açığı sıfırlar. Eşik bu yüzden 6.47'den 6.9 dolayına kayar; Space basamaklarında bu 7.40 demektir. Ortadan vuruşta dikey hız sıfırdır, yarı noktadan vuruşta 10.00'da bile 10 × sin 30° = 5; ikisi de 5.6'nın altında kaldığından rakip bunları asla kaçırmaz. Strateji: önce hızı yükselt, sonra uçla vur; hiçbir vuruş garanti değil.",
        "id": "deney-bilgisayari-yenmenin-esigi"
      }
    ]
  },
  "wow": [
    {
      "title": "Osiloskopta tenis, 1958",
      "body": "Brookhaven Ulusal Laboratuvarı'nın ziyaretçi gününde William Higinbotham, nükleer araştırma cihazlarını sıkıcı bulacak konukları eğlendirmek için bir osiloskopa iki kumanda bağladı. Tennis for Two'da top yerçekimiyle düşüyor, ağa takılıyor, kort yandan görünüyordu. Cihaz iki ziyaretçi gününden sonra söküldü; Higinbotham patent almadı ve o zaman kimse bunun bir sektörün başlangıcı olduğunu anlamadı."
    },
    {
      "title": "Mikroişlemcisiz oyun",
      "body": "Alcorn'un 1972'deki Pong'unda ne işlemci ne yazılım vardı. Topun konumu, raketlerin hareketi, skor ve ses onlarca mantık çipinin elle çizilmiş devresiyle üretiliyordu; oyun bir programdan çok bir makineydi. Kabindeki talimat da buna yakışır kadar kısaydı; üç satırın sonuncusu şuydu: 'Yüksek skor için topu kaçırmayın.'"
    },
    {
      "title": "Hatadan doğan özellik",
      "body": "Orijinal Pong'da raketler ekranın en üstüne ulaşamıyordu; sebebi devredeki küçük bir kusurdu. Alcorn bunu düzeltmek yerine bıraktı: iyi iki oyuncu aksi hâlde rallileri sonsuza kadar sürdürebilirdi, oysa bir salon makinesinin bozuk para almak için oyunları bitirmesi gerekiyordu. Bu sayfadaki raket ise kenara kadar gider ve ralli sırasında top kendiliğinden hızlanmaz: Hız 4.00'da rakip hiçbir topu kaçırmadığına göre ralliyi bitirecek tek şey senin hatan ya da Space tuşudur."
    }
  ],
  "worked": {
    "title": "Aynı köşeye iki yol",
    "prompt": "Bir birim yükseklikten çıkan top iki saniye boyunca saniyede bir ya da iki birim yükselirse nereye gelir?",
    "steps": [
      "İlk yolda yükseklik 1 + 2 × 1 = 3 olur.",
      "İkinci yol düz açılsa 1 + 2 × 2 = 5 olurdu.",
      "Dördüncü birimden taşan bir birimi geri katla."
    ],
    "result": "İki top da yerden üç birimde varır. Biri yükselirken diğeri alçalıyor."
  },
  "misconceptions": [
    {
      "myth": "Top raketten de aynadaki gibi, geldiği açıyla yansır.",
      "truth": "Duvarda evet, rakette hayır. Raket, topun geliş açısına hiç bakmaz; yeni açıyı yalnızca çarpma noktasının raket merkezine uzaklığı belirler. 60°'yle gelen bir topu ortayla karşılarsan dümdüz 0°'yle döner. Bu, fizik değil tasarım kararıdır ve oyunu oyun yapan şeydir."
    },
    {
      "myth": "Hız artınca top daha çok duvara çarpar.",
      "truth": "Çarpma sayısı yalnızca açıya bağlıdır. Space'e basınca iki bileşen aynı oranla çarpılır, çizginin eğimi değişmez; top aynı zikzağı daha kısa sürede çizer. Sayfada hız 4.00'dan 10.00'a çıkarken aynı noktadan atılan 60°'lik topun sekme sayısı aynı kalır, süresi 6.4 saniyeden 2.5 saniyeye iner."
    },
    {
      "myth": "Bilgisayar topun nereye gideceğini önceden biliyor, o yüzden kaçırmıyor.",
      "truth": "Hiçbir şey hesaplamıyor; sadece topun o anki yüksekliğini senin raketinin yüzde 70 hızıyla kovalıyor. Yavaş toplarda bu yeterlidir, bu yüzden yenilmez görünür. Topun dikey hızı raketin 5.6 piksel/adım sınırını aşınca kovalamak yetmez; Hız 7.40'tan başlayarak uç vuruşların yaklaşık yarısı, 10.00'da üçte ikisi geçer."
    },
    {
      "myth": "Hız göstergesindeki 4.00 topun saniyedeki hızıdır.",
      "truth": "Piksel/adım cinsindendir; oyun saniyede 60 adım attığından 4.00, oyun alanı ölçeğinde 240 piksel/saniye demektir. Ekranda alan küçültülmüşse görünen hız da küçülür ama oyunun içindeki sayılar ve süreler değişmez: karşıya varış 3.2 saniye kalır."
    }
  ],
  "glossary": [
    {
      "term": "Hız vektörü",
      "definition": "Hem büyüklüğü hem yönü olan hız; yatay ve dikey bileşenlere ayrılır."
    },
    {
      "term": "Bileşen",
      "definition": "Bir vektörün tek eksendeki payı: v<sub>x</sub> = v·cos θ, v<sub>y</sub> = v·sin θ."
    },
    {
      "term": "Yansıma yasası",
      "definition": "Düz bir yüzeye çarpan şeyin geliş açısıyla gidiş açısının eşit olması; yüzeye dik bileşenin işareti değişir."
    },
    {
      "term": "Zaman adımı",
      "definition": "Simülasyonun hareketi hesapladığı sabit süre; burada 1/60 saniye, hızlar piksel/adım olarak tutulur."
    },
    {
      "term": "Euler adımı",
      "definition": "Yeni konumu eski konuma hız çarpı zaman adımı ekleyerek bulma; en basit sayısal integrasyon yöntemi."
    },
    {
      "term": "Çarpışma tespiti",
      "definition": "İki nesnenin birbirine değip değmediğini koordinat karşılaştırmasıyla anlama; burada topun x'i 18'in altına inince ve y'si raket aralığındaysa."
    },
    {
      "term": "Ölü bölge",
      "definition": "Kontrolcünün tepki vermediği küçük hata aralığı; rakip raket topa 20 pikselden yakınken kıpırdamaz."
    },
    {
      "term": "Geometrik dizi",
      "definition": "Her terimin bir öncekinin sabit katı olduğu dizi; Space ile hız 4, 4.32, 4.67 … diye 1.08 kat büyür."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki döngü, bir oyun motorunun ve bir fizik simülasyonunun küçültülmüş hâlidir. Üniversitede 'konum artı hız çarpı zaman' adımı <strong>sayısal integrasyon</strong> adıyla karşına çıkar; Euler yönteminin hatası, enerjiyi koruyan daha iyi şemalar (Verlet, Runge–Kutta) ve bir adımda engelden geçip giden cisimler için <em>sürekli çarpışma tespiti</em> bu dersin konularıdır. Rakip raketin üç satırı ise kontrol teorisinin en küçük örneğidir: hatayı ölç, hata büyükse düzelt, küçükse dur. Ölü bölgeli bir açma-kapama kontrolcüsü; termostat da aynı mantıkla çalışır, bir dronun irtifa tutması ise bunun oransal-türevsel-integral (PID) gibi daha ince sürümlerini kullanır.",
      "Pong'un ikinci üniversite hayatı yapay zekâdadır. 2013'te DeepMind'ın araştırmacıları, yalnızca ekran piksellerini gören ve skoru ödül olarak alan bir derin sinir ağını yedi Atari oyununda eğitti; Pong, ağın kurallar hiç anlatılmadan deneyimli bir insan oyuncuyu geçtiği üç oyundan biriydi. Bu çalışma <strong>derin pekiştirmeli öğrenme</strong> alanının önünü açtı. Aynı yöntemin arkasında ise lisede tanıştığın araçlar vardır: vektörler, olasılık, türev. Bir topun açısını hesaplamakla bir ajana topu vurmayı öğretmek arasındaki yol, sanıldığından kısadır."
    ],
    "topics": [
      "Sayısal integrasyon (Euler, Verlet, Runge–Kutta)",
      "Çarpışma tespiti ve oyun fiziği",
      "Kontrol teorisi ve PID",
      "Pekiştirmeli öğrenme",
      "Doğrusal cebir ve 2B dönüşümler",
      "Ayrık zamanlı dinamik sistemler"
    ]
  },
  "quiz": [
    {
      "question": "Üst kenara çarptığında hangi bileşen yön değiştirir?",
      "options": [
        "Yatay hız",
        "Düşey hız",
        "İki hız birden"
      ],
      "answer": 1,
      "explanation": "Üst kenara dik doğrultu düşeydir. Yatay bileşen ideal yansımada sabit kalır."
    },
    {
      "question": "Space'e basınca top hızlanır ama çizdiği zikzak değişmez. Neden?",
      "options": [
        "Yalnızca yatay bileşen artar, dikey bileşen sabit kalır",
        "İki bileşen de aynı oranla çarpılır; oranları, yani açı, değişmez",
        "Hız üst sınıra ulaşmıştır, kod daha fazla değişiklik yapmaz",
        "Zikzak aslında değişir ama göz fark edemez"
      ],
      "answer": 1,
      "explanation": "Kod ballDX ve ballDY'yi aynı 1.08 ile çarpar. Bileşenlerin oranı v<sub>y</sub>/v<sub>x</sub> = tan θ olduğundan oran sabitse açı da sabittir; top aynı çizgiyi daha kısa sürede çizer. Yatay bileşen tek başına artsaydı çizgi yatıklaşırdı."
    },
    {
      "question": "Top üst duvara çarptığında hangisi doğrudur?",
      "options": [
        "Yatay bileşen işaret değiştirir",
        "Hız büyüklüğü azalır",
        "Yalnızca dikey bileşenin işareti değişir",
        "Açı raketteki gibi yeniden hesaplanır"
      ],
      "answer": 2,
      "explanation": "Kod ballDY'nin işaretini çevirir, ballDX'e dokunmaz. Bu yansıma yasasıdır: geliş ve gidiş açıları eşit, hız büyüklüğü aynı. Açıyı yeniden hesaplayan yalnızca rakettir."
    }
  ],
  "next": [
    {
      "href": "breakout.html",
      "title": "Tuğla Kırmaca (Breakout)",
      "why": "Aynı top, aynı raket kuralı; bu kez üstte kırılacak tuğlalar var. Yansıma geometrisini bir adım ileri taşı."
    },
    {
      "href": "optik-yansima-kirilma.html",
      "title": "Işığın Yansıması ve Kırılması: Snell, Fresnel ve Tam İç Yansıma",
      "why": "Duvardaki sekmenin fizik dersi karşılığı: geliş açısı eşittir yansıma açısı, bu kez ışıkla; üstüne kırılma ve tam iç yansıma."
    },
    {
      "href": "vektorler.html",
      "title": "Vektörler: Bileşenler, Çarpımlar ve Bağıl Hareket",
      "why": "İki oku ucundan sürükleyerek ya da büyüklük ve açısını yazarak kur, uç uca ekle; v·cos θ ve v·sin θ’nın geldiği yer."
    },
    {
      "href": "birim-cember.html",
      "title": "Birim Çember: Sinüs, Kosinüs ve Dönmeler",
      "why": "Raket açısını hıza çeviren sinüs ve kosinüsü çember üzerinde gör."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Pong",
      "url": "https://en.wikipedia.org/wiki/Pong",
      "note": "Alcorn'un tasarım kararları, Andy Capp's Tavern anlatısı ve Magnavox davası (İngilizce)."
    },
    {
      "title": "Wikipedia · Tennis for Two",
      "url": "https://en.wikipedia.org/wiki/Tennis_for_Two",
      "note": "Higinbotham'ın 1958 osiloskop oyunu ve Brookhaven ziyaretçi günleri."
    },
    {
      "title": "MDN · 2D Breakout game using pure JavaScript",
      "url": "https://developer.mozilla.org/en-US/docs/Games/Tutorials/2D_Breakout_game_pure_JavaScript",
      "note": "Bu sayfadakine çok benzeyen bir top-raket oyununu sıfırdan yazdıran adım adım öğretici."
    },
    {
      "title": "arXiv · Playing Atari with Deep Reinforcement Learning (2013)",
      "url": "https://arxiv.org/abs/1312.5602",
      "note": "Pong dahil yedi Atari oyununu piksellerden öğrenen DeepMind makalesi; köprü bölümündeki çalışma."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Raketi nereye götüreceğini top yola çıktığında kestirebilir misin?",
    "intro": "Topun önünde sekiz birimlik bir masa var. Bir saniyede dört birim sağa gidiyorsa iki saniyen var. Bu sırada topun üst kenara çarpması seni daha erken harekete zorlar mı?",
    "lens": "Altın duvarı geçtiği varsayılan topu izle. Gerçek topla hayalî topun duvara uzaklıkları nasıl değişiyor?",
    "practice": "Raketin yüksekliğini öngör",
    "takeaway": "Düz bir kenardan ideal yansımada yalnız kenara dik hız bileşeni yön değiştirir. Sekmeleri açarak düz bir yol üzerinde süre ve varış konumunu bulabilirsin."
  },
  "moments": {
    "Daha dik atış": {
      "at": 550,
      "question": "Daha dik atışta duvara hangi yükseklikte ulaştın?",
      "description": "Top altın çizgiye yaklaşırken yukarı doğru daha fazla yol aldı. Duvarın ötesindeki uzantı gerçek yolu aynalıyor."
    },
    "Daha yatık atış": {
      "at": 550,
      "question": "Yatık atışta top duvara daha geç mi değdi?",
      "description": "İki atışın yatay hızı aynı. Aynı anda çizgiye ulaşıyorlar ve yatık olan daha aşağıda kalıyor."
    }
  }
};
