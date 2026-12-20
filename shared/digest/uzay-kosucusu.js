window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["uzay-kosucusu"] = {
  "moments": {
    "Tam hız": {
      "at": 520,
      "question": "Son beş adımı gösteren çubukların sonuncusu neden bir nokta?",
      "description": "18. adımda yükseklik önceki gibi 114,75 piksel. Düşey fark sıfır. Yatay yol ise 170 pikselden 180’e çıktı."
    },
    "Yarım hız": {
      "at": 520,
      "question": "Aracın yatay yolu 90 piksel oldu. Yükseklik de yarıya indi mi?",
      "description": "18. adımda yine 114,75 piksel okuyorsun. Son adımın düşey farkı sıfır. Aynı sürede yatayda yalnız 5 piksel ilerledin."
    }
  },
  "predict": "Yatay hızını seç. Sıçrayış kaçıncı adımda en yüksek noktaya ulaşır? Aynı yüksekliği bir sonraki adımda da ölçebilir misin?",
  "transfer": {
    "prompt": "Tepede bir fotoğraf çektiğinde aynı yükseklikte ikinci bir an bulabilir misin?",
    "answer": "Bu modelde bulamazsın. En büyük yükseklik 64 pikseldir ve yalnız dördüncü adımda görülür."
  },
  "slug": "uzay-kosucusu",
  "title": "Uzay Koşucusu: Tek Tuşla Yerçekimi",
  "field": "Oyun",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir fotoğraftan koşucunun yükseldiğini anlayabilir misin? İkinci adımda dur. Halkaya ulaşana kadar zamanı ilerlet. Yatay hızı yarıya indirip yeniden izle.",
  "hook": "Bir fotoğraftan koşucunun yükseldiğini anlayabilir misin? Koşucu yerden kırk sekiz piksel yukarıda. Fotoğrafı sıçrarken mi çektin, inerken mi? Ardışık iki görüntü, tek karede bulamadığın hangi bilgiyi verir?",
  "bigIdea": "Yükseklik tek başına hareketin yönünü vermez. Bir önceki anla karşılaştırınca yükselişi inişten ayırırsın. Yatay hız ise aynı sürede alınan yolu belirler.",
  "story": [
    "Bir sıçrayışın fotoğraflarını aynı aralıklarla çektiğini düşün. En yüksek iki fotoğrafın arasına bir cetvel koy. Düşeyde aralık yok, yatayda ise var. Bu ayrıntıyı tek bir uzun pozlamada yakalamak zor olurdu. İlk kuşak yan kaydırmalı oyunlardan Moon Patrol’da da dağlar ile önlerindeki yol farklı hızlarda geçer. Bir aracın hareketini okumak için hangi noktayı sabit tuttuğunu sormak gerekir.",
    "Türün bugünkü kalıbı çok sonra geldi. Eylül 2009'da Adam Saltsman, deneysel oyunlar üreten bir topluluk projesi için <strong>Canabalt</strong>'ı yaptı: çatıdan çatıya koşan bir adam, giderek artan hız, tek bir tuş. Oyuncu yalnızca ne zaman zıplayacağına karar verir; hız, yön ve engeller oyunundur. Tarayıcıda doğan oyun haftalar içinde telefona taşındı ve 'tek tuşlu sonsuz koşu' dokunmatik ekrana tam oturdu: Temple Run (2011), Jetpack Joyride (2011) ve Subway Surfers (2012) milyonlarca kişiye aynı şeyi yaptırdı, parmağını doğru anda oynatmayı.",
    "2014'te tek tuşlu oyun iki kez daha gündeme oturdu. Vietnamlı geliştirici Dong Nguyen'in bir yıl önce sessizce çıkardığı <strong>Flappy Bird</strong>, her dokunuşta kuşa yukarı hız veren, yerçekimine bırakıp boru aralıklarından geçiren acımasız bir oyundu. Ocak 2014 sonunda App Store'un en çok indirilen ücretsiz oyunuydu; geliştiricisi günde 50 bin dolar kazandırdığını söyledi ve 10 Şubat 2014'te, bağımlılık yarattığı için vicdan azabı duyduğunu belirterek oyunu mağazalardan kaldırdı. Aynı yılın eylül ayında Google'dan Sebastien Gabriel, Alan Bettes ve Edward Jung, Chrome'un 'internet yok' sayfasına küçük bir dinozor yerleştirdi; boşluk tuşuna basınca kaktüslerin üstünden atlamaya başlıyordu.",
    "Bu sayfadaki oyun o soydan gelir: bir gemi, bir tuş, saniyede 60 kez dönen bir döngü. Her adımda gemiye yerçekimi eklenir, engeller sola kayar, kutuların kesişip kesişmediğine bakılır ve ekran yeniden çizilir. Döngünün fizik kısmı iki satırdır; aşağıdaki sayıların hepsi o iki satırdan ve birkaç rastgele zardan çıkar."
  ],
  "core": [
    {
      "heading": "Zamanı tepenin iki yanına katla",
      "body": "Sekiz adımlık bir sıçramanın yüksekliğini 4t(8 − t) piksel alalım. İkinci adımda çarpanlar 2 ve 6, altıncı adımda 6 ve 2 olur. Yükseklik aynıdır. Yatay konumsa her adımda aynı miktarda arttığı için geri dönmez.",
      "more": "Bağıntıyı ayrıntılı incele",
      "further": [
        "<strong>Dünya kayar, gemi yerinde durur</strong>",
        "Gemi hiç ilerlemez; x koordinatı 120 pikselde sabittir. İlerleme hissini engellerin, yıldızların ve zemin çizgilerinin her adımda <strong>oyun hızı</strong> kadar sola kayması verir. Fizikçi buna referans çerçevesi seçimi der: zemine bağlı gözlemciye göre gemi sağa koşar, gemiye bağlı gözlemciye göre zemin sola kayar ve iki anlatım aynı fiziği verir. Kod ikincisini seçmiştir, çünkü gemiyi ekranda tutmanın en ucuz yolu budur. Hız mesafeyle doğrusal büyür: oyun 5 piksel/adımla başlar, her 60 metrede 1 piksel/adım artar ve 600 metrede 15'e ulaşıp orada kilitlenir. Saniyede 60 adım olduğundan 5 piksel/adım 300 piksel/saniye, 15 piksel/adım 900 piksel/saniye demektir: 900 piksel genişliğindeki sahne her saniye baştan sona bir kez akar.",
        "v = 5 + m/60 (piksel/adım), en çok 15"
      ]
    },
    {
      "heading": "Tepeyi paylaşan iki adım",
      "body": "Kalkışta düşey hız yukarı doğru 13,5 piksel/adım. İlk adımda önce 0,75 çıkar, sonra kalan 12,75 piksel kadar yüksel. Sonraki adımda 12 piksel daha kazanırsın. 17. adımda artış yalnız 0,75. Bir sonraki adımda sıfıra düşer. Bu yüzden 17 ve 18. adımlarda yükseklik aynı, 114,75 pikseldir. 19. adımda 0,75 piksel alçalırsın.<br><br>Artışları toplarsan h(n) = 13,5n − 0,375n(n + 1) = 0,375n(35 − n) bulursun. Öyleyse 8 ve 27. adımlarda yüksekliğin neden aynı olduğunu hesap yapmadan da görebilirsin. Animasyondaki çizgi bu ayrı ölçümleri birleştirir. Sürekli hareket denklemini doğrudan kullansaydık 121,5 piksel yüksekliğe ve 36 adımlık bir süreye ulaşırdık.",
      "formula": "v<sub>n+1</sub> = v<sub>n</sub> + g,  y<sub>n+1</sub> = y<sub>n</sub> + v<sub>n+1</sub>  ⇒  h<sub>tepe</sub> = v₀²/2g − v₀/2",
      "formulaNote": "Formülde ekranın aşağı yönü artı, ilk düşey hız −13,5 ve g = 0,75. Tepe yüksekliği hesabında v₀ başlangıç hızının büyüklüğüdür. Önce hızı, sonra konumu güncellemek yarı örtük Euler yöntemidir."
    },
    {
      "heading": "Yolun kısalması sürenin kısalmasını gerektirir mi?",
      "body": "Animasyon süresince yatay hızı sabit tutuyoruz. Her adımda zemin 10 piksel geçerse 35 adım sonunda 350 piksel geride kalır. Aynı süre boyunca 5 piksel geçerse yol yarıya iner. Düşey hesabın içinde bu iki sayıdan hiçbiri yok. Yere dönüş anı ve ulaşılan yükseklik korunur.<br><br>Asıl oyunda zemin zamanla hızlanıyor. Burada bir engelin yakınından geçerken hızı yaklaşık sabit alıyoruz. Geniş bir engel yavaş geçerse aracın altında daha uzun kalır. Bu yüzden yavaş oyun her zaman daha geniş bir sıçrama fırsatı sunmaz. Çözümlü örnekte ilk ve son uygun adımları sayarak bu farkı ölç.",
      "formula": "Δx = v·35 adım;   zamanlama payı ≈ 21 − (w + 34)/v adım",
      "formulaNote": "w asteroidin genişliği (en çok 58), 34 geminin çarpışma kutusunun genişliği; 21, uçları da sayılan 20 güvenli adımdan gelir. Parabol: h(x) = (v₀/v)·x − (g/2v²)·x²."
    },
    {
      "heading": "Çarpışma: kutular ve çemberler",
      "body": "Gemi 46×38 piksel çizilir ama çarpışma için içine 34×30'luk daha küçük bir kutu konur; kanat ucunun sürtmesi hasar sayılmaz. Asteroit, kristal ve lazer için kod iki dikdörtgenin kesişip kesişmediğine bakar: biri ötekinin tamamen solunda, sağında, üstünde ya da altında değilse çarpışmışlardır. Buna <strong>eksenlere hizalı sınır kutusu</strong> testi denir ve dört karşılaştırmadan ibarettir. Yıldızlar ve güçlendirmeler için merkezler arası uzaklık ölçülür: 23 + 8 = 31 pikselden yakınsa yıldız alınır, 23 + 14 = 37 pikselden yakınsa güçlendirme. Geometri bazı sonuçları baştan belirler. Yerdeki geminin merkezi en alçak yıldızın 71 piksel altındadır: zıplamadan tek yıldız toplayamazsın. Kristal kapının alt parçasının tepesi zeminden en az 151 piksel yukarıdadır; boşluğa girmek 147 pikselden fazla yükselmeyi, yani en az iki zıplamayı gerektirir.",
      "formula": "Kutu: A.x < B.x+B.w ∧ A.x+A.w > B.x ∧ A.y < B.y+B.h ∧ A.y+A.h > B.y",
      "formulaNote": "Çember: √(dx² + dy²) < r₁ + r₂. Dört koşuldan biri bile yanlışsa kutular kesişmez."
    },
    {
      "heading": "Zar ve zorluk eğrisi",
      "body": "Engeller bir sayaçla doğar: sayaç başta 75 adımda bir dolar ve yüzde 80 olasılıkla bir engel üretilir. Aralık mesafeyle kısalır, 376 metrede 28 adıma iner ve orada kalır. Tür de zarla seçilir: yüzde 35 asteroit, yüzde 25 kristal kapı, yüzde 20 kuyruklu yıldız, yüzde 20 üçlü lazer. Yıldızlar ortalama saniyede 0.8'e yakın sıklıkla, güçlendirmeler her 5 saniyede bir yazı turayla gelir. Hız ile aralığın çarpımı ilginçtir: (75 − m/8)·(5 + m/60) pikseldir ve bütün oyun boyunca 315 ile 422 arasında kalır. Demek ki zorlaşan şey engellerin ekrandaki sıklığı değil, aynı boşluğu geçmek için sana kalan süredir: 1.25 saniyeden 0.47 saniyeye. Çarpımın türevi 0.625 − m/240'tır; boşluk 150 metrede en geniş hâline ulaşır, sonra daralır; 376 metreden sonra aralık sabitlenince yeniden açılır.",
      "formula": "aralık = max(28, 75 − m/8) adım",
      "formulaNote": "m metre cinsinden mesafe. 28 adım 0.47 saniyedir; tipik bir görsel tepki süresinin kabaca iki katı.",
      "more": "Ek çözüm ve oyun alıştırması",
      "further": [
        "<strong>En büyük asteroit için zamanlama payı</strong>",
        "58 piksel genişliğinde ve 80 piksel yüksekliğindeki bir asteroidi aşmak istiyorsun. Aracın çarpışma kutusu 34 piksel genişliğinde, alt kenarı gövdeden 4 piksel içeride. Yukarı doğru 13,5 piksel/adım hızla sıçrıyorsun. Her adımda hızın 0,75 azalıyor. Zemin adım başına 10 piksel geçerken kaç farklı anda sıçrayabilirsin? Hızı 5 ve 15 alarak tekrarla.",
        "Gereken yükseklik: kutunun altı asteroidin tepesinin üstünde olmalı. Kutu 4 piksel içeride olduğundan 80 − 4 = 76 piksel yükselmek yeter.",
        "Sürekli modelle 76 pikselin üstünde geçen süre: h(t) = v₀t − ½gt² = 76 denkleminin iki kökü arası Δt = 2√(v₀² − 2g·76)/g = 2√(182.25 − 114)/0.75 ≈ 22.0 adım.",
        "Kodun adım adım hesabıyla: h<sub>n</sub> = 13.5n − 0.375n(n + 1). n = 7'de 73.5 (yetmez), n = 8'de 81; simetriyle n = 27'de yine 81. Güvenli adımlar 8'den 27'ye: 20 adım. Sürekli modelin 22'sinden iki adım kısa.",
        "Örtüşme süresi: asteroit ile kutunun yatayda üst üste bindiği yol 58 + 34 = 92 pikseldir; hız 10'da 9.2, yani adımların denk gelişine göre 9 ya da 10 adım sürer.",
        "Pay: 10 adımlık örtüşmeyi 20 güvenli adımın içine 20 − 10 + 1 = 11 farklı biçimde yerleştirebilirsin. Basış aralığı 11–12 ayrı başlangıç adımıdır. Bu da saniyede 60 adımda yaklaşık 0,2 saniyelik bir fırsat demektir.",
        "Hız 5 iken örtüşme 18 ya da 19 adım sürer. Başlamak için 2 ya da 3 uygun adım kalır. Hız 15 iken 6 ya da 7 adımlık örtüşme için 14 ya da 15 başlangıç seçebilirsin.",
        "Modelde hız 10 piksel/adımken tuşa basmak için yaklaşık 12 adım, yani 0,2 saniyelik bir aralık vardır. Hız 5’te yaklaşık 2–3, hız 15’te 14–15 adım kalır. Engel aynı genişlikte olduğundan dünya yavaşladıkça gemiyle yatay örtüşmesi daha uzun sürer. Dikey hareketin yeterince yüksekte kaldığı süre ise değişmez.",
        "<strong>Üç zıplama, bir tavan ve kristal kapı</strong>",
        "Bir sıçrayışta iki yüksekliğin art arda eşit çıktığı anı nasıl bulursun? Aracın boyunun üç katı kadar yükselmek, mor kapıdan geçmek için yeter mi?",
        "Sürgüyle tek sıçrayışın en yüksek iki kaydını bul. Oyunda bir kez zıpla. Sonra havadayken iki kez daha zıplamayı dene. Yere inmeden dördüncü kez basarsan aracı izle.",
        "Tek sıçrayışın en yüksek iki kaydı 114,75 piksel. Araç 38 piksel boyunda. Tek sıçrayışla yaklaşık üç araç boyuna çıkarsın. Mor kapının alt kenarını geçmeye bu kadarı yetmez. Havada iki ek sıçrayıştan sonra yeni bir hak için yere dönmen gerekir.",
        "Her geçerli basış düşey hızı baştaki değerine getirir. Tam tepede bir kez daha basarsan yeni sıçrayış o yükseklikten başlar. İlk sıçrayışın başında yeniden basarsan öncekinin sağlayacağı yükselişin büyük bölümünden vazgeçmiş olursun."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#sicrama-ani\">Aynı yükseklikte iki an bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Aynı yükseklikte iki an bul",
        "id": "deney-uc-ziplama-bir-tavan-ve-kristal-kapi",
        "predict": "Aynı yüksekliğe ikinci kez gelen koşucu ne kadar yol almış olur?",
        "do": "İkinci adımda dur. Halkaya ulaşana kadar zamanı ilerlet. Yatay hızı yarıya indirip yeniden izle.",
        "observe": "Noktayla halkanın aynı yükseklikte kaldığını, yalnız aralarındaki yatay uzaklığın kısaldığını görebilirsin.",
        "explain": "Bu kısa modelde sıçrama sekiz adım sürer. Dolu nokta seçtiğin anı, halka aynı yükseklikteki diğer anı gösterir."
      },
      {
        "title": "Mesafe sayacı aslında bir kronometre",
        "predict": "Oyun hızlandıkça 📏 mesafe daha hızlı artar mı? Hiç yıldız toplamazsan skorla mesafe arasında nasıl bir ilişki olur?",
        "do": "Kronometreyi oyunu başlattığın anda çalıştır. 10. ve 20. saniyede mesafeyi oku. Sonra yıldızlara ve ⚡ rozetine dokunmadan bir süre koş, skorla mesafeyi karşılaştır; ölürsen de olur, bitiş ekranı ikisini birden yazar.",
        "observe": "10 saniyede 60 m, 20 saniyede 120 m: ekran gittikçe hızlı aksa da sayaç saniyede hep 6 m yazar. Yıldız ve ⚡ alınmadıysa skor her an mesafenin 10 katıdır: 30 saniyede 180 m ve 1800 puan.",
        "explain": "Kod her adımda mesafeyi ve skoru 1 artırır, ekrana mesafenin onda birini yazar. Saniyede 60 adım olduğundan buradaki 'metre' 1/6 saniyelik bir zaman birimidir. Dünyanın gerçekten kaydığı piksel yolu ise hızın toplamıdır: 600 m yazdığında (100. saniye) yaklaşık 60 bin piksel, yani 67 ekran genişliği akmıştır. Sayaç hızın değil, zamanın integralini tutar.",
        "id": "deney-mesafe-sayaci-aslinda-bir-kronometre"
      },
      {
        "title": "Yerde kalmak ne zaman en iyi savunmadır?",
        "predict": "Aşağı yukarı sekerek gelen mavi kuyruklu yıldız yerde duran gemiye çarpabilir mi? Üç kırmızı lazerden hangisi yerdeki gemiyi vurabilir ve o zaman tek zıplama kurtarır mı?",
        "do": "Kuyruklu yıldız göründüğünde zıplama, geçmesini bekle. Üçlü lazer geldiğinde üçüncü lazerin alt ucuna bak: zemin çizgisine değmiyorsa yerde kal. Değiyorsa bir kez tek zıplamayı, başka bir kapıda tepe noktalarında basılmış iki–üç zıplamayla üçünün de üstünden aşmayı dene.",
        "observe": "Kuyruklu yıldız yerdeki gemiye hiç değmez. İlk lazer hiçbir zaman, ikincisi binde üç gibi bir olasılıkla zemine yaklaşır; üçüncüsü kabaca her beş kapıdan birinde yere kadar iner. O durumda tek zıplama kurtarmaz; üç lazerin de üstünden geçmek gerekir.",
        "explain": "Kuyruklu yıldızın kutusunun altı en fazla 387.5 piksele iner; yerdeki geminin kutusu 412'de başlar. Lazerlerin üstü 206–326, boyu 70–120 pikseldir; üçüncüsünün alt ucunun 412'yi geçme olasılığı hesapla yüzde 19'dur. Lazerler 50 piksel arayla, geminin kutusu 34 piksel: araya girip yükselecek yer yoktur. Hepsinin üstünden aşmak en az 203 piksel yükselmek demektir; oyunun başındaki düşük hızlarda üç zıplamanın üçü de gerekir.",
        "id": "deney-yerde-kalmak-ne-zaman-en-iyi-savunmadir"
      },
      {
        "title": "Kombo, mıknatıs ve ⚡ Hız",
        "predict": "🔥 x2 kaçıncı yıldızda yanar? Mıknatıs geride kalan bir yıldızı geri çekebilir mi? ⚡ Hız rozeti yanarken mesafe sayacı mı hızlanır, skor mu?",
        "do": "Art arda yıldız toplayıp 🔥 göstergesini izle; sonra iki saniye hiç yıldız alma. 🧲 aldığında bir yıldızın altından bilerek geç. ⚡ aldığında 5 saniye boyunca zemin çizgilerinin akışına, mesafeye ve skora ayrı ayrı bak.",
        "observe": "🔥 x2, aralarında 1.5 saniyeden az boşluk bırakılan 5. yıldızda yanar, x3 10. yıldızda; en çok x8. İki saniyelik boşlukta çarpan 1'e döner. Mıknatıs 200 piksel içindeki yıldızı çeker, ama 60 m'den sonra arkada kalmış yıldızı geri getiremez. ⚡ Hız'da dünya gözle görülür biçimde hızlanır ve skor iki kat hızlı artar; mesafe yine saniyede 6 m yazar.",
        "explain": "Çarpan 1 + ⌊sayaç/5⌋'tir (en çok 8); sayaç 90 adım (1.5 s) yıldız gelmezse sıfırlanır ve her yıldız 10 × çarpan puan verir. Mıknatıs yıldızı adımda 6 piksel çeker, dünya ise oyun hızı kadar kayar: hız 6'yı geçince geride kalan yıldız net olarak uzaklaşır. ⚡ Hız 300 adım boyunca oyun hızına 3 piksel/adım ekler ve adım başına 2 puan yazdırır: aynı sürede daha çok engel, karşılığında 300 fazladan puan.",
        "id": "deney-kombo-miknatis-ve-hiz"
      }
    ]
  },
  "wow": [
    {
      "title": "İki fotoğrafın numaralarını topla",
      "body": "8 ve 27. karelerde araç aynı yükseklikte. 17 ile 18’de de öyle. Sayılar her defasında 35 ediyor. Yükseklik formülünde n yerine 35 − n yazınca yalnız çarpanların yeri değişiyor. Bu simetriyi sınamak için sürgüde 6 ve 29’u bul."
    },
    {
      "title": "İnternet yokken oynanan oyun",
      "body": "Chrome'un çevrimdışı sayfasındaki dinozor Eylül 2014'te eklendi. Chrome'un arayüz ekibinden üç tasarımcı projeye, T. Rex grubunun solisti Marc Bolan'a gönderme olarak 'Project Bolan' kod adını verdi; karakterin adı 'Yalnız T-Rex'ti. Yapımcıları 2018'de oyunun ayda yaklaşık 270 milyon kez oynandığını söyledi. Bağlantı kopunca ortaya çıkan bir oyun, tarayıcının ağ olmadan da bir şeyler çalıştırabildiğinin en sevimli kanıtı oldu."
    },
    {
      "title": "Yerçekimi Dünya'nınkiyse gemi 17 santimetre",
      "body": "Oyunun yerçekimi 0.75 piksel/adım², saniyede 60 adımla 2700 piksel/s² eder. Bunu 9.81 m/s²'ye eşitlersen bir piksel 3.63 mm olur: 46 piksellik gemi 16.7 cm'lik bir oyuncaktır, zıplaması 41.7 cm yükselir ve yatay hızı 1.09 m/s'den (yürüyüş) 3.27 m/s'ye (hafif koşu) çıkar. Ölçeği ters kur, gemiyi 10 metre say: o zaman yerçekimi 587 m/s², Dünya'nınkinin 60 katıdır. Oyunlardaki zıplamalar bu yüzden hem 'ağır' hem çevik hissettirir; tasarımcılar g'yi fiziğe göre değil, parmağın ritmine göre seçer."
    }
  ],
  "worked": {
    "title": "Dört adım arayla",
    "prompt": "Her adımda 12 piksel ilerleyen koşucunun iki kez 48 piksel yüksekte olduğu konumlar kaç piksel aralıklıdır?",
    "steps": [
      "İkinci adımda yükseklik 4 × 2 × 6 = 48 pikseldir.",
      "Altıncı adımda da 4 × 6 × 2 = 48 piksel olur.",
      "Yatay konumlar 2 × 12 = 24 ve 6 × 12 = 72 pikseldir."
    ],
    "result": "İki konum arası 72 − 24 = 48 pikseldir. Hız yarıya inerse aynı iki anın arası 24 piksele düşer."
  },
  "misconceptions": [
    {
      "myth": "Tepe noktasında gemi bir an durur, demek ki orada yerçekimi de sıfırdır.",
      "truth": "Sıfır olan hızdır, ivme değil. Kodda v ← v + 0.75 satırı tepe noktası dahil her adımda çalışır; hız −0.75'ten 0'a, sonra +0.75'e geçer. Yerçekimi bir an bile kesilseydi gemi tepe noktasında asılı kalırdı. Havaya atılan gerçek bir topta da böyledir: tepe noktasında ivme hâlâ g'dir."
    },
    {
      "myth": "Oyun hızlanınca gemi daha hızlı düşer.",
      "truth": "Düşüş hep aynıdır: 35 adım, 114.75 piksel. Hızlanan dünyadır; aynı 35 adımda geminin altından 175 yerine 525 piksel geçer ve kemer yayvan görünür. Yatay ve düşey hareket birbirinden bağımsızdır; yatay atılan topla bırakılan topun aynı anda yere varması bunun sınıftaki gösterimidir."
    },
    {
      "myth": "📏 mesafe, geminin kat ettiği yolu ölçer.",
      "truth": "Sayaç zamanı ölçer: her adım 1 birim, ekranda 10 birim 1 'metre' eder; hız ne olursa olsun saniyede 6 m. Dünyanın kaydığı gerçek piksel yolu hızla birlikte büyür; 600 m yazdığında yaklaşık 60 bin piksel akmıştır. Yol, hızın zamana göre toplamıdır; sayaç ise yalnızca adımları sayar."
    },
    {
      "myth": "Oyun hızlandıkça her engel zorlaşır.",
      "truth": "Tepki için kalan süre kısalır, doğru: engel aralığı 1.25 saniyeden 0.47 saniyeye iner. Ama tek zıplamayla asteroit aşmanın zamanlama payı tersine genişler, çünkü asteroit altından daha çabuk geçer: en büyüğü için hız 5'te 3 adım, hız 15'te 15 adım. Zorluk tek bir sayı değildir; hangi hatanın cezalandırıldığı hızla birlikte değişir."
    }
  ],
  "glossary": [
    {
      "term": "Sabit zaman adımı",
      "definition": "Fiziğin hep aynı süreyle ilerletilmesi; burada 1/60 saniye, ekran tazelemesi gecikirse biriktirici eksik adımları sonradan tamamlar."
    },
    {
      "term": "Yarı örtük Euler",
      "definition": "Önce hızı, sonra o yeni hızla konumu güncelleyen sayısal adım; hatası zaman adımıyla orantılıdır, zıplamada 6.75 piksellik eksik yükseklik olarak görünür."
    },
    {
      "term": "Atış hareketi",
      "definition": "Yatayda sabit hız, düşeyde sabit ivmeyle yapılan hareket; yolu bir paraboldür ve iki bileşen birbirinden bağımsızdır."
    },
    {
      "term": "Paralaks",
      "definition": "Yakın cisimlerin uzak cisimlerden daha hızlı kayıyor görünmesi; üç yıldız katmanı 0.3, 0.65 ve 1.0 hız oranıyla derinlik yaratır."
    },
    {
      "term": "Eksenlere hizalı sınır kutusu",
      "definition": "Kenarları eksenlere paralel dikdörtgen; iki kutunun kesişip kesişmediği dört karşılaştırmayla anlaşılır."
    },
    {
      "term": "Çarpışma kutusu",
      "definition": "Çizilen şekilden küçük tutulan görünmez kutu; gemide 46×38 yerine 34×30, böylece kanat ucunun sürtmesi affedilir."
    },
    {
      "term": "Yenilmezlik süresi",
      "definition": "Hasardan sonra 90 adım (1.5 s), kalkan kırılınca 60 adım (1 s) boyunca çarpışmaların sayılmaması; gemi bu sırada yanıp söner."
    },
    {
      "term": "Kombo çarpanı",
      "definition": "Art arda alınan yıldız sayısının beşe bölümüyle büyüyen puan katsayısı; 1.5 saniyelik boşlukta sıfırlanır, en çok 8."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Fizik I'in kinematik bölümü bu sayfadaki iki satırın sürekli hâlidir: sabit ivmede v = v₀ − gt, y = v₀t − ½gt² ve iki boyutta bileşenlerin bağımsızlığı. Kodun yaptığı ise aynı diferansiyel denklemi, dy/dt = v ve dv/dt = −g'yi, küçük adımlarla çözmektir; Sayısal Analiz dersinde bunun adı <strong>sayısal integrasyon</strong>dur. Sürekli formülün 121.5 pikseli ile kodun 114.75 pikseli arasındaki fark, ayrıklaştırma hatasının elle hesaplanabilen bir örneğidir: v₀·Δt/2, yani adımın birinci kuvvetiyle orantılı. Euler, yarı örtük Euler, Verlet ve Runge–Kutta yöntemleri bu hatayı küçültmenin yollarıdır; gezegen yörüngesi de molekül benzetimi de aynı seçimi yapar. Çarpışma tarafında 'tünelleme' sorusu bekler: bir adımda 15–18 piksel kayan dünya, 8 piksel genişliğindeki lazeri atlayabilir mi? Geminin kutusu 34 piksel olduğu için burada hayır; hızlı mermilerde ise yol boyunca süpürülmüş hacimlerle test gerekir.",
      "İkinci köprü olasılık ve yapay zekâya gider. Engel türleri ve aralıkları rastgele değişkenlerdir; üçüncü lazerin yere inme olasılığını (yüzde 19) iki düzgün dağılımın toplamı üzerinden bir alan hesabıyla bulursun, Olasılık dersinin ilk ödevlerinden biri gibi. Tasarım tarafında, 28 adımlık en kısa doğma aralığı 0.47 saniyedir; basit bir görsel uyarana tepki süresi ise saniyenin kabaca beşte biri ile dörtte biri arasındadır. Bir bilgisayara bu oyunu öğretmek istersen durumu birkaç sayıyla özetlersin: geminin yüksekliği, dikey hızı, kalan zıplama hakkı ve bir sonraki engelin uzaklığı ile boyu. <strong>Pekiştirmeli öğrenme</strong> derslerinde Flappy Bird ve dinozor oyunu tam bu yüzden sevilen alıştırmalardır: durum küçük, ödül yalın, fizik iki satır."
    ],
    "topics": [
      "Fizik I: iki boyutta kinematik ve atış hareketi",
      "Referans çerçeveleri ve Galileo göreliliği",
      "Sayısal Analiz: Euler, Verlet, Runge–Kutta",
      "Oyun döngüsü ve sabit zaman adımı",
      "Çarpışma tespiti ve tünelleme",
      "Olasılık: düzgün dağılım ve beklenen değer",
      "Pekiştirmeli öğrenme"
    ]
  },
  "quiz": [
    {
      "question": "Koşucu altıncı adımda 48, yedinci adımda 28 piksel yüksekte. Hangi yönde ilerliyor?",
      "options": [
        "Yükseliyor.",
        "Alçalıyor.",
        "Yüksekliği değişmiyor."
      ],
      "answer": 1,
      "explanation": "Yükseklik 20 piksel azalmıştır. Yatay yol artarken de yükseklik azalabilir."
    },
    {
      "question": "Yerçekimi iki katına (1.5 piksel/adım²) çıkarılsa ve zıplama hızı aynı kalsa, sürekli modele göre tepe yüksekliği ve havada kalış süresi nasıl değişir?",
      "options": [
        "İkisi de yarıya iner",
        "Yükseklik dörtte bire, süre yarıya iner",
        "Yükseklik yarıya iner, süre değişmez",
        "Yükseklik değişmez, süre yarıya iner"
      ],
      "answer": 0,
      "explanation": "h = v₀²/2g ve t = 2v₀/g; ikisi de g ile ters orantılıdır, yani ikisi de yarıya iner: 60.75 piksel ve 18 adım. Yüksekliğin dörtte bire inmesi, g sabitken v₀'ın yarıya indirilmesinin sonucudur; çünkü h, v₀'ın karesiyle büyür."
    },
    {
      "question": "Oyun hızı 5'ten 15 piksel/adıma çıktığında tek bir zıplamada ne değişir?",
      "options": [
        "Gemi daha yükseğe çıkar",
        "Havada kalış süresi kısalır",
        "Havadayken geminin altından geçen yol üç katına çıkar",
        "Hiçbir şey değişmez"
      ],
      "answer": 2,
      "explanation": "Düşey hareket yalnızca v₀ ve g'ye bağlıdır: 35 adım, 114.75 piksel. O 35 adımda dünya 175 yerine 525 piksel kayar; kemer yayvanlaşır ama alçalmaz."
    }
  ],
  "next": [
    {
      "href": "atislar.html",
      "title": "Eğik Atış: Hava Direnci ve En İyi Açı",
      "why": "Geminin çizdiği parabol burada açı, hız ve hava direnciyle karşına çıkar; menzilin neden 45°'de en büyük olduğunu ve havanın bunu nasıl bozduğunu görürsün."
    },
    {
      "href": "serbest-dusme.html",
      "title": "Serbest Düşme: Galileo'dan Limit Hıza",
      "why": "Zıplamanın iniş yarısı gerçek birimlerle: havasız ortamda sabit ivme, havada hızın karesiyle büyüyen fren ve limit hız."
    },
    {
      "href": "gezegen-savunmasi.html",
      "title": "Gezegen Savunması",
      "why": "Yerçekimi sabit olmayınca atış hareketi ne olur? Mermiler GM/r² çekiminde düşer, elips çizer ya da kaçar; yörüngeyi kendin ölçersin."
    },
    {
      "href": "asteroids.html",
      "title": "Asteroids",
      "why": "Aynı oyun döngüsü, bu kez yerçekimsiz: itiş, eylemsizlik ve kenarları birbirine yapışık bir uzay."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Canabalt",
      "url": "https://en.wikipedia.org/wiki/Canabalt",
      "note": "Adam Saltsman'ın 2009 tarihli tek tuşlu sonsuz koşu oyunu ve türe etkisi (İngilizce)."
    },
    {
      "title": "Wikipedia · Dinosaur Game",
      "url": "https://en.wikipedia.org/wiki/Dinosaur_Game",
      "note": "Chrome'un çevrimdışı dinozoru: Eylül 2014, tasarımcıları, Project Bolan ve oynanma sayıları (İngilizce)."
    },
    {
      "title": "Wikipedia · Moon Patrol",
      "url": "https://en.wikipedia.org/wiki/Moon_Patrol",
      "note": "1982 tarihli Irem oyunu; üç katmanlı paralaks kaydırma ve durmadan ilerleyen araçla kraterlerden atlama (İngilizce)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 4.3 Projectile Motion",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion",
      "note": "Atış hareketi, bileşenlerin bağımsızlığı ve uçuş süresi formülleri (İngilizce, açık ders kitabı)."
    },
    {
      "title": "MDN · Anatomy of a video game",
      "url": "https://developer.mozilla.org/en-US/docs/Games/Anatomy",
      "note": "Oyun döngüsü, requestAnimationFrame ve sabit zaman adımı; bu sayfadaki döngünün genel açıklaması (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir fotoğraftan koşucunun yükseldiğini anlayabilir misin?",
    "intro": "Koşucu yerden kırk sekiz piksel yukarıda. Fotoğrafı sıçrarken mi çektin, inerken mi? Ardışık iki görüntü, tek karede bulamadığın hangi bilgiyi verir?",
    "lens": "Tepeye yaklaşırken son iki yükseklik arasındaki farka bak. Yatay hız yarıya düştüğünde bu farkın nasıl değiştiğini izle.",
    "practice": "İniş ve çıkıştaki eş yükseklikleri bul",
    "takeaway": "Yükseklik tek başına hareketin yönünü vermez. Bir önceki anla karşılaştırınca yükselişi inişten ayırırsın. Yatay hız ise aynı sürede alınan yolu belirler."
  }
};
