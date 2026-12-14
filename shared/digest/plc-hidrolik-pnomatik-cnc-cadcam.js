window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["plc-hidrolik-pnomatik-cnc-cadcam"] = {
  "predict": "Işık kesildiği sırada kaç okuma yapılacak? Parça geçip gittikten hemen sonra denetleyicinin son kaydında ne yazacak?",
  "transfer": {
    "prompt": "Bir müzik kutusu bir düğmenin durumunu 0, 20, 40 ve 60. milisaniyelerde okuyor. Düğmeye önce 22 ile 37, sonra 38 ile 53. milisaniyeler arasında basılıyor. İki dokunuştan hangisi görünür?",
    "answer": "İlk dokunuş 20 ile 40 arasına sığar. İkincisi ise 40. milisaniyedeki okumaya denk gelir. İki dokunuş da 15 milisaniye sürmesine rağmen tek bir dolu okuma görürsün."
  },
  "slug": "plc-hidrolik-pnomatik-cnc-cadcam",
  "title": "Otomasyon: Beyin, Kas ve Dijital Köprü",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir parça algılayıcının önünden geçtiği hâlde kayıtta görünmeyebilir. Bantla denetleyicinin saatlerini karşılaştır, sonra hareket sıralarını ve takım yollarını incele.",
  "hook": "Bantta ilerleyen kutu ışığı 15 milisaniye kesiyor. Algılayıcı yanıyor. Kayıt çizelgesinde ise bütün kutucuklar boş. İki gözlem de doğru olabilir mi?",
  "bigIdea": "Fiziksel bir olay başlar ve biter. Denetleyici o aralıkta hiçbir okuma yapmazsa olayı kaçırabilir. Son okuduğu değeri belleğinde tuttuğu için olay bittikten sonra da onu bir süre varmış gibi gösterebilir.",
  "story": [
    "Mağaza girişindeki bir lambayı düzenli aralıklarla fotoğrafladığını düşün. Bir müşteri kapıdan geçerken lamba kısa süre yanıyor. Geçiş iki fotoğraf arasında tamamlanırsa bütün fotoğraflarda lambayı sönük görürsün. Fotoğrafların kusursuz olması bu boşluğu doldurmuyor.",
    "Bantta aynı durumu yavaşlatarak izleyebilirsin. Üstteki iz, algılayıcının her an ne gördüğünü gösteriyor. Alttaki noktalarsa yalnızca denetleyicinin okuma yaptığı anları işaretliyor. Işığın kesildiği aralığı önce üstte bul, sonra parmağını aşağı kaydır. Sarı çizginin altında bir nokta var mı?",
    "Bir de tersini düşün. Algılayıcının ışığı geri geldi ama denetleyici yeni bir okuma yapmadı. İki göstergenin yeniden eşitlenmesi için bir sonraki taramayı beklemen gerekir. Aşağıdaki basitleştirilmiş modelde girişler tarama başında okunuyor. Olayı ayrıca saklayan bir düzenek yok."
  ],
  "core": [
    {
      "heading": "Bir taramada neler olur?",
      "body": "Programlanabilir mantık denetleyicisi (PLC) bu modelde her taramanın başında girişleri kopyalar. Program, o anın kaydıyla satırları yukarıdan aşağıya işler. Sonra çıkışları günceller. Başlatma isteği tek tarama sürse bile önceki motor değeri yeni hesabın bir girdisi olabilir. Böylece bir kez başlayan hareketin durdurma koşuluna kadar sürmesini sağlayan bir bellek oluşur. Bu işleme mühürleme denir.",
      "formula": "MOTOR = (BAŞLAT ∨ MOTOR) ∧ DUR",
      "formulaNote": "∨ VEYA, ∧ VE; DUR, butona basılmadığında 1 okunan giriştir. Sağdaki MOTOR bir önceki taramanın sonucudur. Dene: (1 ∨ 0) ∧ 1 = 1; buton bırakılınca (0 ∨ 1) ∧ 1 = 1; DUR = 0 olunca (0 ∨ 1) ∧ 0 = 0 ve mühür düşer."
    },
    {
      "heading": "Zamanlayıcı ne zaman yanıt verir?",
      "body": "İki saniyeyi ölçen bir saat düşün. Saate 150 milisaniyede bir bakıyorsan 1.950 milisaniyede henüz erken, bir sonraki bakışta ise 2.100 milisaniye geçmiş olur. Ayarlanan süreye PT, taramalar arasındaki süreye T diyelim. İlk okumadan başlayarak PT/T oranını yukarı yuvarladığında beklemen gereken tam aralık sayısını bulursun. Fiziksel olay ilk okumadan biraz önce başlamış olabilir.",
      "formula": "t<sub>ölçülen</sub> = ⌈PT/T⌉·T,   PT ≤ t<sub>ölçülen</sub> &lt; PT + T",
      "formulaNote": "⌈x⌉ yukarı yuvarlamadır. PT = 2.000 ms için: T = 70 ms → 29 tarama = 2.030 ms; T = 150 ms → 14 tarama = 2.100 ms; T = 100 ms → tam 2.000 ms. Sayfa bunu 'Son biten zamanlayıcı: girişi ilk gören taramadan Q'ya (ölçülen)' kartında gösterir; süre, girişin okunduğu ilk taramadan sayılır."
    },
    {
      "heading": "Hareket sırası ve çakışan komutlar",
      "body": "Pnömatik silindirin kuvveti tek bir çarpımdır: gösterge basıncı çarpı piston alanı. Dönüşte mil kesiti alanı küçülttüğü için silindir çekerken, iterken olduğundan zayıftır. Asıl incelik kuvvette değil sıradadır. Silindiri süren çift pilotlu 5/2 valf, son gelen pilot sinyalinin konumunda kalır; iki pilotu birden basınçlıysa kıpırdayamaz. Buna <strong>sinyal çakışması</strong> denir. A+ B+ A− B− sırasında her sinyal geldiğinde karşıtı çoktan bırakılmıştır; devre doğrudan bağlanır. A+ B+ B− A− sırasında ise B'yi geri çekecek b1 sinyali geldiğinde, B'yi ileri süren a1 hâlâ basılıdır; başlangıçta da b0, A'yı geride tutan pilotu besler. <strong>Kaskat</strong> bağlantı hareketleri, aynı silindirin iki yönü aynı gruba düşmeyecek biçimde gruplar (G1 = {A+, B+}, G2 = {B−, A−}) ve bir bellek valfiyle her an yalnız bir grup hattını basınçlı tutar: grup değişince eski grubun bütün sinyalleri birlikte söner. Sayfadaki model mantık düzeyindedir; piston sabit hızla gider. Gerçekte hava sıkışır: pnömatik silindir yük değişince bir yay gibi esner, hızı da yüke bağlıdır.",
      "formula": "F<sub>ileri</sub> = p·A,   F<sub>geri</sub> = p·(A − a),   V<sub>serbest</sub> = [A + (A − a)]·s·(p + p₀)/p₀",
      "formulaNote": "A = πD²/4 piston alanı, a = πd²/4 mil kesiti; p gösterge basıncı (1 bar = 100.000 Pa), p₀ = 1,01325 bar, s bir çevrimdeki toplam strok. Varsayılan değerlerle (6 bar, D = 50 mm, d = 20 mm, 200 + 100 mm) sayfa 1.178 N, 990 N ve 7,502 L/çevrim yazar; kuvvetler sürtünmesiz üst sınırdır."
    },
    {
      "heading": "Bir yay hangi merkeze ait?",
      "body": "Bir G-kodu satırı birkaç sözcükten oluşur: G hareketin türünü (G0 hızlı konumlama, G1 doğrusal kesme, G2 saat yönünde, G3 tersine yay), X Y Z hedef noktayı, F ilerlemeyi, S devri, M makine işlevlerini (M3 iş milini aç, M30 program sonu) verir. Çoğu sözcük <strong>modaldır</strong>: bir kez yazılan F600 ya da G1, değiştirilene kadar geçerli kalır; 'Kare çevre' programında F600 yalnız ilk kenarda yazılıdır. Yay satırı daha fazla bilgi taşır: bitiş noktası, I ve J ile başlangıca göre verilen merkez ve yön. Üçü birbirini tutmak zorundadır. Kontrolcü, merkezin başlangıca ve bitişe uzaklığını karşılaştırır; sayfadaki yorumlayıcı fark 0,01 mm'yi aşarsa satır numarasıyla hata verir ve bütün programı reddeder. Tutarlı bir yayın boyu, yarıçap çarpı süpürülen açıdır; süre, her bloğun boyunun kendi ilerlemesine bölümlerinin toplamıdır. Sayfa aynı yolu bir de kontrolcü gibi ölçer: her 10 ms'de bir konum hesaplar ve ardışık konumlar arasındaki kirişleri toplar. Kiriş yaydan kısa olduğu için ölçülen boy bir parça eksik çıkar. Model ivmelenmeyi yok sayar; gerçek tezgâh köşelerde yavaşlar ve süre uzar.",
      "formula": "r₀ = |başlangıç − merkez|,   r₁ = |bitiş − merkez|,   boy = r·|Δθ|,   t = Σ boy/F",
      "formulaNote": "'İki yayla çember' programı: 6 mm dalma ve iki yarım çember, 6 + 2π·20 = 131,664 mm. 'Hatalı yay'da I15 merkezi X25 Y30'a koyar: r₀ = 15 mm, r₁ = 25 mm; iki noktadan da geçen, merkezi orada olan bir çember yoktur."
    },
    {
      "heading": "Takım iki geçiş arasında nasıl bir iz bırakır?",
      "body": "CAM yazılımı takım yolunu üretirken birkaç sayıyı birbirine bağlar. Kesme hızı V<sub>c</sub>, takım çevresinin malzemeye göre hızıdır; devir ondan çıkar: n = 1000·V<sub>c</sub>/(π·D). Her kesici ağız bir turda f<sub>z</sub> kadar ilerlerse tabla hızı v<sub>f</sub> = f<sub>z</sub>·z·n olur. Dakikada kaldırılan talaş hacmi, kesitin ilerlemeyle çarpımıdır: Q = a<sub>e</sub>·a<sub>p</sub>·v<sub>f</sub>. Takım küçüldükçe aynı kesme hızı daha yüksek devir ister; iş milinin tavanına çarpınca gerçek kesme hızı düşer. Yüzey de geometriyle hesaplanır. R yarıçaplı küresel uç, s aralıklı komşu geçişlerde iki dairenin kesiştiği yükseklikte bir sırt bırakır. Dik üçgenden h = R − √(R² − s²/4) çıkar; s, R'den çok küçükken karekök seriye açılırsa h ≈ s²/(8R) kalır. Sonuç bir ölçekleme yasasıdır: yanal adımı yarıya indirmek izi dörtte bire düşürür, geçiş sayısını ise iki katına çıkarır. Sayfadaki V<sub>c</sub> ve f<sub>z</sub> listesi öğretim değerleridir; gerçek değerler takım üreticisinin kataloğundan seçilir. Kesme kuvveti, iş mili gücü, takım sehimi ve takım ömrü bu hesapta yoktur.",
      "formula": "n = 1000·V<sub>c</sub>/(π·D),   v<sub>f</sub> = f<sub>z</sub>·z·n,   h = R − √(R² − s²/4) ≈ s²/(8R)",
      "formulaNote": "V<sub>c</sub> m/dak, D mm, n dev/dak; f<sub>z</sub> mm/diş, v<sub>f</sub> mm/dak. Varsayılan değerler (120 m/dak, D = 10 mm, z = 4, f<sub>z</sub> = 0,05 mm) 3.820 dev/dak ve 763,9 mm/dak verir; a<sub>e</sub> = 5 mm, a<sub>p</sub> = 5 mm ile Q = 19,1 cm³/dak. R = 3 mm, s = 1 mm için h = 41,96 µm, yaklaşık formül 41,67 µm."
    }
  ],
  "lab": {
    "intro": "Üstteki bant modelinde iki tarama arasına sığan bir olay kaybolabilir. Alttaki PLC deneyinde kısa dokunuşlar, düğmeleri rahat deneyebilmen için bir sonraki taramaya kadar saklanır. İki modelin farkını aklında tut. Buradaki düzenekler yalnızca benzetim içindir.",
    "experiments": [
      {
        "title": "Mühür, durdurma ve kopan kablo",
        "predict": "Başlatma isteği yalnız bir kez okunursa ikinci taramada motor göstergesi söner mi?",
        "do": "PLC bölümünü sıfırla. BAŞLAT düğmesine bir kez dokun. Tek tarama düğmesini iki kez kullan. Ardından kablo arızası menüsünde DUR girişinin kablosunu kopuk seçip yeniden tara. Arıza ayarını kaldır ve son bir tarama yap.",
        "observe": "İlk iki taramada motor göstergesi 1 kalır. İkinci taramada başlatma isteği 0 olsa da önceki motor değeri 1’dir. Üçüncü taramada DUR girişi 0 okunur ve gösterge söner. Arıza ayarını kaldırınca da sönük kalır.",
        "explain": "Bu benzetimde önceki motor değeri 1 ise DUR girişi 1 kaldığı sürece yeni bir başlatma isteği gerekmez. Motor değeri 0 olunca tekrar başlamak için yeni bir istek gerekir."
      },
      {
        "title": "Kâğıtta doğru, devrede takılan sıra",
        "predict": "İki silindir aynı yolu farklı sırada geçse çevrim süresi mutlaka aynı olur mu?",
        "do": "Pnömatik bölümünde sonraki olaya dört kez ilerle. A+ B+ B− A− sırasını önce doğrudan bağlantıyla, sonra kaskat bağlantıyla dene.",
        "observe": "İlk sırada olaylar 1, 1,5, 2,5 ve 3 saniyede tamamlanır. Yeni sırada doğrudan bağlantı çakışma yüzünden harekete başlayamaz. Kaskat bağlantı ile çevrim 3 saniyede biter.",
        "explain": "Hareketler sırayla yapılabildiğinde iki silindir toplam 0,6 metre yol alır. Saniyede 0,2 metre ile bu üç saniye sürer. Karşıt komutlar aynı anda etkinse yalnızca yol hesabı yetmez."
      },
      {
        "title": "Yay tutmazsa tezgâh durur",
        "predict": "Bir yayın merkezi ilk noktadan 15 mm, ikinci noktadan 25 mm uzaktaysa bu iki noktadan geçen daireyi çizebilir misin?",
        "do": "CNC benzetiminde hatalı yay örneğini seç. Başlangıcı, merkezi ve bitişi kâğıda işaretle. İki ucun tam ortasındaki noktayı bul. Benzetimde I15 yerine I20 ile örneği yeniden yükle.",
        "observe": "Merkez X = 25 iken iki yarıçap farklı. X = 30 olduğunda iki uç da merkeze 20 mm uzaklıkta. Yarım çember ve 6 mm düşey hareket birlikte yaklaşık 68,83 mm ediyor.",
        "explain": "Bir çemberin bütün noktaları merkezine eşit uzaklıktadır. 10 ve 50 arasındaki orta nokta 30’dur. Yarım çemberin uzunluğu π × 20 mm olur."
      },
      {
        "title": "Takımın yarıçapı: telafi ve iz yüksekliği",
        "predict": "Bir dairenin merkezi bir dikdörtgenin içinde hareket ederken izlediği yolun çevreden ne kadar kısa olacağını nasıl hesaplarsın?",
        "do": "CAM bölümünde takım yarıçapı telafisini seç. Çapı 10 mm olan dairenin 60 × 40 mm dikdörtgenin içinde ve dışında izlediği yolları karşılaştır. Ardından küresel uçta yanal adımı yarıya indir.",
        "observe": "İç yol 160 mm, dış yol yaklaşık 231,4 mm. Küresel uç yarıçapı 3 mm iken adım 1 mm’den 0,5 mm’ye inince iz yüksekliği 41,96 µm’den 10,43 µm’ye düşer.",
        "explain": "İçeride dört kenarın her biri toplam 10 mm kısalır. Dışarıda köşelerdeki dört çeyrek yay bir çember oluşturur. Küçük yanal adımlarda iz yüksekliği adımın karesiyle yaklaşık orantılıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı hız, farklı sonuç",
      "body": "20 milisaniyede bir okumaya devam edip ilk okumayı 10 milisaniye geciktir. Bu kez 50. milisaniyede de bir okuma olur. Aynı hızdaki parçanın kayda girip girmemesi değişir."
    },
    {
      "title": "Elli bin tonluk pres hâlâ çalışıyor",
      "body": "1955'te ABD Hava Kuvvetleri'nin Ağır Pres Programı kapsamında Cleveland'da kurulan Alcoa presi 50.000 ton-kuvvet, yani yaklaşık 445 meganewton uygular ve hafif alaşım kütüklerini uçakların tek parça taşıyıcı elemanlarına döver. Bütün o kuvvet tek bir çarpımdır: silindirlerdeki basınç çarpı piston alanı. Pres onarılıp yenilenerek bugün de üretimde tutuluyor; 1981'de Amerikan Makine Mühendisleri Derneği (ASME) onu tarihî mühendislik anıtı ilan etti."
    },
    {
      "title": "Işıklı kalemle çizilen ilk CAD",
      "body": "1963'te Ivan Sutherland, MIT Lincoln Laboratuvarı'ndaki TX-2 bilgisayarında Sketchpad'i çalıştırdı: ekrana ışıklı kalemle çizilen çizgiler 'paralel kalsın', 'eşit uzunlukta olsun' gibi kısıtlarla bağlanabiliyor, bir köşeyi çekince bütün şekil kurallara uyarak yeniden hesaplanıyordu. Grafik arayüzlerin ve bugünkü kısıt tabanlı, parametrik CAD'in öncüsü sayılan bu çalışma bir doktora teziydi. Sutherland 1988'de Turing Ödülü'nü aldı."
    }
  ],
  "worked": {
    "title": "Tarama süresi bir gecikmeyi ve bir trafik ışığını ne kadar uzatır?",
    "prompt": "İki saniyeye ayarlı zamanlayıcı 150 ve 70 milisaniye aralıklı taramalarda ne zaman yanıt verir? Sonra trafik ışığı benzetiminde üç zamanlayıcının 3, 3 ve 1 saniyelik sürelerine bak. Kırmızı ışığın iki yanışı arası neden tam 7 saniye sürmüyor?",
    "steps": [
      "Zamanlayıcının girişini ilk kez gördüğü anı sıfır kabul et. T aralıklarla okuma yapıyorsan k aralık sonra geçen süre kT olur. 2.000 ms’yi bulan ya da geçen en küçük k sayısını arıyorsun.",
      "150 ms için 13 aralık 1.950 ms sürer. 14. aralıkla 2.100 ms’ye gelirsin. 70 ms’de 28 aralık 1.960 ms eder. İlk uygun an 29 × 70 = 2.030 ms.",
      "Trafik ışığı örneğinde tarama süresini 100 ms yap. Ayarlanan 3, 3 ve 1 saniyenin her biri 100 ms’nin tam katıdır. Üçüncü zamanlayıcı dolduğunda ilk satır o taramada çoktan işlenmiştir.",
      "Bir sonraki tarama üç zamanlayıcıyı sıfırlar. Ondan sonraki tarama yeni çevrimi başlatır. Araya iki tarama girer. Süre 7.000 + 2 × 100 = 7.200 ms olur.",
      "250 ms aralıkla da ayarlar tam bölünür. Eklenen iki tarama 500 ms sürer. Aynı üç süreyle bu kez 7,5 saniyelik bir çevrim ölçersin."
    ],
    "result": "İki saniyelik zamanlayıcı 150 ms taramada 2.100 ms, 70 ms taramada 2.030 ms gösterir. İkisinde de ilk kez 2.000 ms’yi geçen tarama okunur. Trafik ışığında ilk çevrimle düzenli tekrarları ayır. 100 ms taramada düzenli çevrim 7,2 s, 250 ms taramada 7,5 s’dir. Gecikmenin büyüklüğü hem tarama aralığına hem programın durum geçişlerine bağlıdır."
  },
  "misconceptions": [
    {
      "myth": "Kayıtların hepsi boşsa algılayıcının önünden hiçbir şey geçmemiştir.",
      "truth": "Geçiş iki okuma arasında başlayıp bitebilir. Kayıtlar yalnızca okuma anlarında alanın boş olduğunu gösterir."
    },
    {
      "myth": "Merdiven diyagramındaki bütün basamaklar gerçek kablolar gibi aynı anda 'canlıdır'.",
      "truth": "PLC basamakları yukarıdan aşağıya sırayla çözer. Bir basamağın yazdığı biti o taramada yalnız alttakiler görür; aynı bobini iki basamakta yazarsan alttaki kazanır; bir girişin tarama ortasında değişmesi o taramada görülmez. Gerçekte bir taramadan kısa süren darbe hiç görülmeyebilir; sayfa, kısa dokunuşu kolaylık olsun diye bir tarama boyunca tutar. Sıra ve zamanlama, röle panosunda olmayan kavramlardır."
    },
    {
      "myth": "Yol–adım diyagramı kâğıtta doğruysa pnömatik devre de o sırayla çalışır.",
      "truth": "Diyagram hangi hareketin hangi sınır anahtarıyla başlayacağını söyler; o anahtarın ne zaman bırakılacağını söylemez. Çift pilotlu valf, karşı pilotu basınçlıyken konum değiştiremez. A+ B+ B− A− sırasında b0 ve a1 tam da yanlış anda basılı kalır ve doğrudan bağlı devre daha ilk adımda takılır. Çare sinyali kaynağından kesmektir: kaskat bağlantı ya da sırayı bir PLC'ye bırakmak."
    },
    {
      "myth": "Takım, çizimdeki konturun tam üstünden gider ve her köşeyi çizildiği gibi keser.",
      "truth": "Takım bir noktayla değil bir daireyle keser; merkezi konturdan bir yarıçap uzakta gitmelidir. Dışından dolandığı köşe keskin kalır, içine girdiği köşede ise takımın yarıçapı kadar bir kavis kalır: dönen bir takım kendi yarıçapından dar bir iç köşeyi açamaz. 60 × 40 mm'lik cepte 10 mm çaplı takım dört köşede toplam 21,46 mm² malzeme bırakır. Tasarımcının iç köşelere yarıçap vermesi bundandır."
    }
  ],
  "glossary": [
    {
      "term": "Tarama çevrimi",
      "definition": "PLC'nin girişleri okuma, basamakları yukarıdan aşağıya çözme ve çıkışları yazma turu; süresi çoğu uygulamada milisaniyeler düzeyindedir."
    },
    {
      "term": "NA / NK kontak",
      "definition": "Normalde açık (NA) program kontağı ilgili bit 1 iken, normalde kapalı (NK) kontak bit 0 iken iletir; NK bir buton ise basılmadığı sürece devreyi kapalı tutar."
    },
    {
      "term": "Mühürleme",
      "definition": "Bobinin kendi kontağının başlatma butonuna paralel bağlanması; buton bırakıldıktan sonra da bobini enerjili tutan geri besleme."
    },
    {
      "term": "TON zamanlayıcısı",
      "definition": "Girişi, ayarlanan PT süresi boyunca kesintisiz 1 kalırsa çıkışını 1 yapan çekmede gecikmeli zamanlayıcı; giriş 0 olunca sıfırlanır."
    },
    {
      "term": "Çift pilotlu 5/2 valf",
      "definition": "Beş kapılı, iki konumlu yön valfi; son gelen pilot sinyalinin konumunda kalır, iki pilotu birden basınçlıysa konum değiştiremez."
    },
    {
      "term": "Kaskat bağlantı",
      "definition": "Hareketleri gruplara ayırıp bir bellek valfiyle her an yalnız bir grup hattını basınçlı tutarak sinyal çakışmasını önleyen pnömatik devre düzeni."
    },
    {
      "term": "G-kodu",
      "definition": "CNC tezgâhının hareketlerini ve makine işlevlerini satır satır tarif eden dil; G hareket, M makine işlevi, F ilerleme, S devir."
    },
    {
      "term": "Takım yarıçapı telafisi",
      "definition": "Takım merkezinin, çizimdeki konturdan takım yarıçapı kadar ötelenmiş yolu izlemesi; iç köşede kavis bırakır, dış köşede yay çizer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın dört sekmesi üniversitede birer derse açılır. Merdiven diyagramı, IEC 61131-3 standardındaki PLC dillerinden yalnızca biridir; <strong>Mantık Devreleri</strong> dersinde mühürleme bir kilit devresi, makinenin adımları bir <strong>sonlu durum makinesi</strong> olarak modellenir. Pnömatik sıralama da aynı gözle okunur: kaskattaki bellek valfi, sıranın hangi grupta olduğunu tutan durum bitidir. <strong>Otomatik Kontrol</strong> dersinde bir motorun hızı ya da bir fırının sıcaklığı <strong>PID</strong> denetleyicilerle kapalı çevrimde tutulur; bunun sensör ve eyleyici tarafı <a href='mekatronik-muhendisligi.html'>Mekatronik Mühendisliği</a> sayfasındadır. <strong>Hidrolik ve Pnömatik</strong> (akışkan gücü) dersinde silindir hızı, valf karakteristiği ve basınç kayıpları hesaplanır. <a href='hidrolik-sistemler.html'>Hidrolik Sistemler</a> laboratuvarı bunun ilk adımıdır: debi hızı, yük basıncı belirler; pompanın şaft gücü yük, kısma valfi ve emniyet valfi arasında paylaşılır.",
      "Üretim tarafında G-kodunun arkasında <strong>kinematik</strong> vardır: beş eksenli bir tezgâhta takımın ucunu istenen noktaya ve yönelime götürmek için eksen konumlarının ters kinematikle çözülmesi gerekir; bu, robot kolunun problemiyle aynıdır. Kontrolör, yay ve doğru parçalarını her eksen için milisaniyelik konum hedeflerine böler (<strong>enterpolasyon</strong>) ve ivme sınırlarına uyar; sayfadaki 10 ms'lik adımlar bunun ivmesiz, en yalın hâlidir. Takım yarıçapı telafisi, geometri derslerindeki paralel (öteleme) eğrisi problemidir. CAD yüzeyleri Bézier ve NURBS eğrilerinin matematiğine dayanır: n'inci dereceden bir Bézier eğrisi, kontrol noktalarının Bernstein polinomlarıyla ağırlıklı toplamıdır. <strong>Talaşlı İmalat</strong> dersi ise bu sayfanın hesaplamadığı şeyleri inceler: kesme kuvveti, takım ömrü (Taylor bağıntısı: V·T<sup>n</sup> = C) ve tezgâh titreşiminin kararlılığı."
    ],
    "topics": [
      "IEC 61131-3 ve PLC programlama",
      "Kilit devreleri ve sonlu durum makineleri",
      "PID denetim ve kapalı çevrim",
      "Akışkan gücü: valf ve pompa karakteristikleri",
      "Robot ve tezgâh kinematiği",
      "Bézier ve NURBS yüzeyler",
      "Talaşlı imalat: kesme kuvveti ve takım ömrü"
    ]
  },
  "quiz": [
    {
      "question": "Işık 42,5 ile 57,5 ms arasında kesiliyor. Okumalar 10 ms arayla, sıfırdan başlayarak yapılıyor. 59 ms anında algılayıcı ve son kayıt hangi değerleri gösterir?",
      "options": [
        "İkisi de 0",
        "İkisi de 1",
        "Algılayıcı 0, kayıt 1",
        "Algılayıcı 1, kayıt 0"
      ],
      "answer": 2,
      "explanation": "Son okuma 50 ms’de yapıldı. O anda ışık kesikti. 59 ms’de ışık geri gelmiş olsa da kayıt ancak 60 ms’de yenilenecek."
    },
    {
      "question": "'Tek taramalık darbe' programında üstte B ∧ ¬ESKİ → DARBE, altta B → ESKİ basamağı var; DARBE bir sayacı sürüyor. İki basamağın yeri değiştirilip B butonuna bir kez basılırsa sayaç kaç olur?",
      "options": [
        "1; mantık aynı olduğu için sıra sonucu değiştirmez",
        "0; ESKİ aynı taramada önce güncellenir, DARBE hiç 1 olmaz",
        "Buton basılı kaldığı sürece her taramada 1 artar",
        "2; darbe iki tarama boyunca sürer"
      ],
      "answer": 1,
      "explanation": "Özgün sırada butona basılan taramada ESKİ henüz 0'dır: DARBE = 1 ∧ 1 = 1 olur, hemen altında ESKİ = 1 yazılır; sonraki taramada DARBE 0'a döner ve sayaç 1'de kalır. Yer değişince B → ESKİ önce çözülür; DARBE basamağı aynı taramada ESKİ = 1 okur ve 1 ∧ 0 = 0 verir. Sayfa 'C1 = 0 / 99' gösterir. Basamak sırası, programın mantığının parçasıdır."
    },
    {
      "question": "Yarıçapı 5 mm olan takım; çevresi 200 mm olan bir dikdörtgenin, çevresi 180 mm olan bir eşkenar üçgenin ve çevresi 180 mm olan bir düzgün altıgenin dışından dolanıyor. Takım merkezinin yolu, konturun çevresinden ne kadar uzundur?",
      "options": [
        "Üçünde de 2π·5 ≈ 31,4 mm",
        "Köşe sayısıyla orantılı: üç, dört ve altı köşe için farklı",
        "Üçünde de 8·5 = 40 mm",
        "Çevreyle orantılı: her birinde çevrenin aynı yüzdesi"
      ],
      "answer": 0,
      "explanation": "Dışarıdan dolanan merkez, her köşede r·φ boyunda bir yay çizer; φ o köşedeki dönme açısıdır. Kapalı, dışbükey bir konturda dönme açılarının toplamı tam bir turdur: Σφ = 2π. Fazlalık bu yüzden köşe sayısından ve çevreden bağımsızdır: 2π·5 = 31,416 mm. Sayfanın kapalı formül kartı dikdörtgende 231,416 mm, üçgende ve altıgende 211,416 mm yazar."
    }
  ],
  "next": [
    {
      "href": "hidrolik-sistemler.html",
      "title": "Hidrolik Sistemler: Debi, Yük ve Güç",
      "why": "Hareket komutunun bir pistonda nasıl kuvvete ve yer değiştirmeye dönüştüğünü incele."
    },
    {
      "href": "mantik-devresi.html",
      "title": "Mantık Devreleri Laboratuvarı",
      "why": "Basamağın VE/VEYA mantığını kapılarla kur ve sadeleştir; Ardışıl mantık sekmesindeki SR kilidi, mühürlemenin kapı düzeyindeki karşılığıdır."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama: Stok, Kalite ve Akış",
      "why": "Tek tezgâhtan bütün hatta geç: sipariş miktarını seç, kontrol grafikleriyle sürecin bozulduğunu yakala, darboğazın kuyruğu nasıl büyüttüğünü tohumlu benzetimle ölç."
    },
    {
      "href": "basinc.html",
      "title": "Basınç: Hidrostatik, Pascal İlkesi ve Hidrolik",
      "why": "F = p·A çarpımının kaynağı: Hidrolik kaldıraç sekmesinde kütleyi ve piston çaplarını seçip yükü vuruş vuruş kaldır; kuvvet kazancının yolla ödendiğini gör."
    }
  ],
  "sources": [
    {
      "title": "Ivan E. Sutherland · Sketchpad (1963)",
      "url": "https://www.cl.cam.ac.uk/techreports/UCAM-CL-TR-574.pdf",
      "note": "Özgün tez metninin yayımlanmış kopyası. Etkileşimli çizim ve geometrik kısıtların bir CAD öncüsünde nasıl kullanıldığını gösterir (İngilizce)."
    },
    {
      "title": "Wikipedia · Programmable logic controller",
      "url": "https://en.wikipedia.org/wiki/Programmable_logic_controller",
      "note": "GM Hydramatic'in 1968 şartnamesi, Modicon 084, tarama döngüsü ve IEC 61131-3 dilleri."
    },
    {
      "title": "Wikipedia · History of numerical control",
      "url": "https://en.wikipedia.org/wiki/History_of_numerical_control",
      "note": "Parsons, MIT Servomekanizma Laboratuvarı, Hydro-Tel frezesinin Eylül 1952 gösterimi ve APT dili."
    },
    {
      "title": "Wikipedia · G-code",
      "url": "https://en.wikipedia.org/wiki/G-code",
      "note": "G-kodunun RS-274 adıyla 1963'te standartlaşması ve ISO 6983; gerçek kontrolcüler arasında ayrıntıların değiştiği notuyla."
    },
    {
      "title": "Wikipedia · Sketchpad",
      "url": "https://en.wikipedia.org/wiki/Sketchpad",
      "note": "Sutherland'ın 1963 tezi, TX-2 bilgisayarı, kısıt tabanlı çizim ve 1988 Turing Ödülü."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "On aralık": {
      "at": 500,
      "question": "Parçanın ortası ışığın altındayken hangi nokta sarıya döndü? Bu kaydın değişmesi için hangi okuma anını beklemelisin?",
      "description": "50 ms’de ışık kesik. Algılayıcı ve kayıt 1 gösteriyor. Bir sonraki okuma 60 ms’de."
    },
    "Beş aralık": {
      "at": 500,
      "question": "Algılayıcı 1 gösterdiği hâlde kayıt neden 0? Bir önceki okuma ile bir sonraki okuma arasında ne kadar süre var?",
      "description": "50 ms’de parça algılayıcının altında. Son okuma 40 ms’de yapıldı. 60 ms’ye kadar yeni okuma yok."
    }
  }
};
