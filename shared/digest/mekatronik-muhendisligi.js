window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mekatronik-muhendisligi"] = {
  "predict": "Mil 54° dönünce 12 çizgili ve 24 çizgili disklerde kaç çizgi geçmiş olur? Bir sonraki sayım için iki diskte de kaç derece daha dönmek gerekir?",
  "transfer": {
    "prompt": "Bir etiket yazıcısında silindir tur başına 96 mm ilerliyor. Sayaç bir turda 48 kez artıyor. Sayaç 7’deyken kâğıdın 15 mm ilerlediğini kesin olarak söyleyebilir misin? Sınırları yaz ve 15 mm ile 14 mm’yi ayıracak bir değişiklik öner.",
    "answer": "Bir sayım 96 ÷ 48 = 2 mm. İlerleme 14 mm’ye ulaştığında sayaç 7 olur, 16 mm’de 8’e geçer. 15 mm mümkün ama kesin değil. Tur başına 96 sayım alırsam her milimetrede bir sayı değişir. Bu gerekçede başlangıç çizgisini bildiğimi, kâğıdın kaymadığını ve ileri gittiğini varsayıyorum."
  },
  "slug": "mekatronik-muhendisligi",
  "title": "Mekatronik: Kendi Hatasını Düzelten Makineler",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "İbrenin döndüğünü görüyorsun ama sayaç aynı sayıda kalıyor. İki açıyı ayıran çizgiyi bul. Ardından motorun hatayı nasıl düzelttiğini izle.",
  "hook": "Mil döndüğü hâlde sayaç neden aynı sayıyı gösteriyor? Bir çizici, kâğıdı silindirle ilerletiyor. Silindirin miline çizgili bir disk takılmış. Her çizgi sarı algılayıcının önünden geçince sayaç bir artıyor. Kâğıt biraz ilerliyor, sayaç kıpırdamıyor. Motoru durdurmak için bu sayaca ne kadar güvenebilirsin?",
  "bigIdea": "Çizici, istediğin ilerlemeyle ölçtüğü ilerlemeyi karşılaştırıp motorunu yeniden ayarlar. Buna <strong>geri besleme</strong> denir. İki çizgi arasında milin nerede olduğunu yalnızca sayaçtan öğrenemezsin. Ekranda farkın sıfıra düşmesi, kâğıdın tam istediğin noktada durduğunu garanti etmez.",
  "story": [
    "1788'de James Watt, ortağı Matthew Boulton'ın önerisiyle buhar makinesine dönen iki ağır top ekledi. Makine hızlandıkça toplar merkezkaç etkisiyle açılıp yükseliyor, bir kol düzeneği buhar vanasını kısıyordu; makine yavaşlayınca toplar iniyor, vana açılıyordu. Fikrin kendisi yeni değildi; 17. yüzyılda yel değirmenlerinde değirmen taşlarının aralığını ayarlamak için benzer bir düzenek kullanılmıştı. Ama Watt'ın <strong>merkezkaç regülatörü</strong> buhar makineleriyle birlikte bütün sanayiye yayıldı ve kendi hızını kendisi tutan makinenin simgesi oldu. İçinde bugünkü her mekatronik sistemin üç parçası vardı: ölçen (toplar), karar veren (kol oranı) ve uygulayan (vana). İki de kusuru vardı: yük artınca makine hedef hızın biraz altında kalıyordu ve makineler hızlandıkça bazı regülatörler vanayı açıp kapayarak durmadan salınmaya başladı.",
    "Bu salınımın ilk sistematik kararlılık analizini, elektromanyetizmanın denklemlerini yazan James Clerk Maxwell yaptı. 1868'de yayımlanan <em>On Governors</em> (Regülatörler Üzerine) makalesinde regülatörün hareketini diferansiyel denklemlerle yazdı ve sistemin sakinleşip sakinleşmeyeceğinin bu denklemlerin köklerine bağlı olduğunu gösterdi. Basit durumlar için koşulları buldu, genel problemi ise matematikçilere bıraktı. Edward Routh 1877'de Adams Ödülü'nü kazanan denemesinde, Adolf Hurwitz ise 1895'te ondan bağımsız olarak bu soruyu çözdü: bir sistemin kararlı olup olmadığını denklemi çözmeden söyleyen ölçütler buldular. Kontrol kuramı, bir buhar makinesinin titremesinden doğdu.",
    "1922'de Rus asıllı Amerikalı mühendis Nicolas Minorsky, ABD Donanması için otomatik dümen üzerinde çalışırken deneyimli dümencileri izledi. İyi bir dümenci yalnızca geminin rotadan ne kadar saptığına bakmıyordu; sapmanın ne zamandır sürdüğünü ve ne hızla büyüdüğünü de hesaba katıyordu. Minorsky bu üç sezgiyi tek bir denkleme döktü: bugün <strong>PID</strong> dediğimiz denetleyici. Yalnızca sapmaya orantılı dümen, sürekli esen sert bir rüzgârda gemiyi rotanın biraz dışında bırakıyordu; geçmişi biriktiren integral terimi bu kalıcı sapmayı siliyor, değişim hızına bakan türev terimi salınımı sönümlüyordu. Aynı üç terim sonra basınçlı havayla çalışan fabrika kontrolcülerine, oradan elektroniğe ve bugün sayısız PLC ve mikrodenetleyici yazılımına taşındı.",
    "1961'de New Jersey'deki bir General Motors fabrikasında Unimate işe başladı: George Devol'un 1954'te patent başvurusu yaptığı, Devol ve Joseph Engelberger'in kurduğu Unimation şirketinin ürettiği, yaklaşık 1.8 ton ağırlığında, hidrolik kollu ve programını dönen bir bellek tamburunda saklayan ilk endüstriyel robot. Kalıptan çıkan sıcak döküm parçalarını insan eli değmeden taşıyordu. Mekanik, elektronik ve kontrol artık tek bir makinede iç içeydi ama bu birleşimin bir adı yoktu. 1969'da, şirketin kendi anlatımına göre, Japon Yaskawa Electric şirketinde mühendis Tetsuro Mori, <em>mechanics</em> ile <em>electronics</em> kelimelerini birleştirerek <strong>mechatronics</strong> kelimesini önerdi. (Kelime 1951'de Amerikan Servomechanisms şirketinin bir dergi reklamında da geçmişti; onu bir disiplinin adı yapan Yaskawa'dır.) 1980'lerde mikroişlemciler makinelerin içine girince elektroniğin yanına yazılım da eklendi. Sayfadaki dört sekme bu birleşimi parça parça kurar: önce motorun kendi fiziği, sonra mili sayıya çeviren sensörler, ardından ikisini kapalı döngüde buluşturan servo, en sonda adım motoru ve dişli seçimi."
  ],
  "core": [
    {
      "heading": "Bir sayıma kaç derece düşer?",
      "body": "Açıyı elektrik sinyaline çeviren düzeneğe <strong>enkoder</strong> denir. Burada her çizgide bir sinyal alıyoruz. 360°’yi 12’ye bölersen iki çizgi arası 30° çıkar. Sayaç 1 dediğinde 30°’ye ulaştın, 60°’ye henüz gelmedin. Bu adım, ölçümün <strong>çözünürlüğünü</strong> belirler.",
      "formula": "Δn = 60/(C·T<sub>w</sub>)<br>n<sub>kesişme</sub> = 60·√(f<sub>saat</sub>/(C·N·T<sub>w</sub>))<br>e<sub>RMS</sub> = Δ/√12,  f<sub>görünen</sub> = |f − k·f<sub>s</sub>|",
      "formulaNote": "n dev/dk, T<sub>w</sub> s, f<sub>saat</sub> Hz; k, f/f<sub>s</sub>'ye en yakın tam sayıdır. Varsayılan enkoderde (N = 100, ×4, 10 ms, 1 MHz) Δn = 15.00 dev/dk ve kesişme 3000 dev/dk; varsayılan 8 bitlik, 5 V'luk ADC'de Δ = 19.53 mV.",
      "more": "İki kanaldan yönü ve hızı bul",
      "further": [
        "Artımlı enkoder diskteki N yarığı iki kanaldan (A ve B) okur. İki kanal çeyrek yarık kaymış olduğu için hangisinin önde gittiği yönü söyler; bütün kenarlar sayılınca turda C = 4N sayım çıkar. Hızı sayımdan iki yolla kestirirsin. <strong>M yöntemi</strong> sabit bir T<sub>w</sub> penceresinde kenar sayar; bir sayım fazla ya da eksik okumak Δn kadar hız hatasıdır ve bu hata hızdan bağımsızdır, yani yavaş milde göreli olarak büyür. <strong>T yöntemi</strong> iki A kenarı arasındaki saat darbelerini sayar; yavaş milde aralık uzun, darbe çok, hata küçüktür. İki yöntemin en kötü hatası belli bir hızda eşitlenir. Analog sensörde ise ADC gerilimi Δ = V<sub>ref</sub>/2<sup>N</sup> genişliğinde basamaklara böler; hata [−Δ/2, Δ/2]'ye düzgün yayılırsa RMS'i Δ/√12'dir. Örnekleme de bir bedel ister: f<sub>s</sub>/2'nin üstündeki bir frekans, örneklerde başka bir frekansla birebir aynı görünür. Buna <strong>örtüşme</strong> denir ve örneklemeden sonra hiçbir yazılım onu geri alamaz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İbreyi hareket ettir",
      "body": "Kâğıt istediğin kadar ilerlemediyse silindiri biraz daha döndürmen gerekir. Doğru akım motorunda sargıdan geçen akım milde <strong>tork</strong>, yani döndürme etkisi oluşturur. Mil hızlandıkça motorun ürettiği karşı gerilim artar. Besleme aynı kalırsa bu etki akımı sınırlar.",
      "formula": "L·dI/dt = V − R·I − K·ω<br>J·dω/dt = K·I − b·ω − T<sub>L</sub><br>ω = (K·V − R·T<sub>L</sub>)/(K² + R·b)",
      "formulaNote": "Varsayılanlarla (24 V, 2 Ω, 0.05 N·m/A, 200 g·cm², 10 µN·m·s/rad) boşta hız 4547.3 dev/dk, duruş torku 0.600 N·m, en büyük güç 71.43 W · 0.300 N·m, en yüksek verim yaklaşık 83.6 %, 0.05 N·m civarında (kapalı biçim 83.64 % · 0.049 N·m; dinamometrenin 25 noktalı ölçümü 83.63 % · 0.051 N·m). Bunlar öğretim değerleridir; fırça düşümü, demir kaybı ve kuru sürtünme yoktur.",
      "more": "Akımla mil hızını birlikte hesapla",
      "further": [
        "Fırçalı bir DC motorda elektrik ve mekanik aynı sabitle birbirine bağlıdır. Sargıdaki akım tork üretir (K·I); dönen mil de sargıda hızıyla orantılı bir <strong>zıt EMK</strong> (K·ω) doğurur. SI birimlerinde tork sabiti ile zıt EMK sabiti aynı sayıdır, sayfa ikisine de K der. Gerilim uygulandığı anda akım önce <strong>elektriksel zaman sabiti</strong> τ<sub>e</sub> = L/R ile yükselir, mil hızlandıkça zıt EMK onu geri çeker; hız ise çok daha yavaş olan <strong>mekanik zaman sabiti</strong> τ<sub>m</sub> = J·R/(K² + R·b) ile oturur. Sayfanın varsayılan motorunda τ<sub>e</sub> = 0.5 ms, τ<sub>m</sub> = 15.873 ms ve oran 31.7'dir; bu yüzden akım, kararlı değerine inmeden önce yaklaşık 1.8 ms'de 11.03 A'lik bir tepe yapar: zıt EMK büyümeye başladığında akım duruş değerinin (12 A) ancak %92'sine varmıştır. Kararlı durumda tork–hız ilişkisi bir doğrudur: boşta hız K·V/(K² + R·b), duruş torku K·V/R. Mekanik güç T·ω bu doğru üzerinde tam ortada, T<sub>s</sub>/2'de en büyüktür; verim ise çok daha hafif bir yükte zirve yapar. En güçlü nokta en verimli nokta değildir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Motora giden darbeleri ayarla",
      "body": "Sürücü, beslemeyi kısa aralıklarla açıp kapatır. Beslemenin devrede kaldığı sürenin çevrim süresine oranına <strong>görev oranı</strong> denir. Anahtar sürenin yarısında iletimdeyse görev oranı %50’dir. Milin hızı ise akımın geri kalan sürede hangi yolu izlediğine de bağlıdır.",
      "formula": "ω<sub>ort</sub> = (K·D·V − R·T<sub>L</sub>)/(K² + R·b)<br>ΔI ≈ D·(1 − D)·V/(L·f)",
      "formulaNote": "İkinci formül, τ<sub>e</sub> periyottan çok uzunken tepeden tepeye akım dalgalanmasıdır: varsayılan 5 kHz'te 1.200 A, üstel kapalı çözüm 1.196 A. Frekansı artırmak dalgalanmayı küçültür, ortalama hızı değiştirmez.",
      "more": "Darbe genişlik modülasyonu ve akım dalgalanması",
      "further": [
        "Bir sürücü motora 'yarım gerilim' vermek için gerilimi kısmaz; anahtarı periyodun D kesri kadar iletimde tutar. Sargının endüktansı akımı yumuşatır ve motor çoğu zaman ortalama gerilim D·V ile beslenmiş gibi davranır. Bu <strong>ortalama model</strong>, akım hiç kesilmediği sürece kesin sonuç verir: model doğrusaldır, bir periyot üzerinden tümlenince türevler sıfırlanır ve ortalama hız tam olarak D·V'nin hızıdır. Senkron sürücüde kapalı dönemde uçlar kısa devre edilir, akım gerekirse eksiye iner ve bu koşul her zaman sağlanır. Diyotlu sürücüde ise akım sıfıra inince durur. Kabaca, ortalama akım dalgalanmanın yarısından küçükse periyodun bir kısmında akım yoktur (<strong>kesintili iletim</strong>), o aralıkta uçlarda zıt EMK görünür, ortalama uç gerilimi D·V'yi aşar ve motor beklenenden hızlı döner."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir düzeltmenin etkisini ölç",
      "body": "Hedef açı 90°, ölçüm 75° ise hata 15°’dir. <strong>Servo</strong> bu farkı kullanarak motoru sürer. PID denetleyici anlık hatayı, geçmişte biriken hatayı ve hatanın değişim hızını hesaba katar. Ölçümler seyrekleşirse motor bir sonraki düzeltmeye kadar hedefi aşabilir.",
      "formula": "J·R·θ″ + (K² + R·b + K·K<sub>d</sub>)·θ′ = K·K<sub>p</sub>·(r − θ)<br>ω<sub>n</sub> = √(K·K<sub>p</sub>/(J·R)),  ζ = (K² + R·b + K·K<sub>d</sub>)/(2·√(J·R·K·K<sub>p</sub>))",
      "formulaNote": "J rotor ile yükün toplamıdır. Bu kapalı biçimler örnekleme, nicemleme ve doymayı içermez; sayfa ayrık yanıtı onların yanında ölçer. Çözümlü örnek bu denklemi adım adım kurar.",
      "more": "Bir servo için aşımı ve izleme hatasını hesapla",
      "further": [
        "Servo sekmesindeki denetleyici her T<sub>s</sub>'de enkoderi okur ve u = K<sub>p</sub>·e + K<sub>i</sub>·Σe·T<sub>s</sub> + K<sub>d</sub>·(ω<sub>ref</sub> − ω<sub>ölç</sub>) gerilimini bir sonraki örneğe kadar sabit tutar. Endüktansı ihmal edip (L = 0) motor denklemine K<sub>i</sub> = 0 olan bu yasayı koyunca, kütle–yay–sönümleyiciyle aynı biçimde ikinci derece bir denklem çıkar. K<sub>p</sub> yay gibi davranır, K<sub>d</sub> zıt EMK ile sürtünmenin yanına ek bir sönüm koyar. Buradan sönüm oranı ζ, doğal frekans ω<sub>n</sub> ve aşım gelir. Gerçek denetleyici ise sürekli bakmaz: örnekler arasında kördür ve hızı geriye dönük bir farktan hesaplar. T<sub>s</sub> büyüdükçe aynı kazançlarla aşım artar, sonunda ayrık döngü kararsızlaşır; bu sınır, ayrık kutupların |z| = 1 çemberini geçtiği T<sub>s</sub>'dir. Doğrusal kuramın görmediği iki şey daha vardır: gerilim ±V<sub>max</sub>'ta doyar ve doyma süresince integral boşuna büyüyebilir (<strong>integral şişmesi</strong>); bilinen bir hareket profilinde ise gereken gerilimi önceden veren <strong>ileri besleme</strong>, geri beslemeye yalnız modelin karşılayamadığını bırakır.",
        "Servo sekmesinin varsayılan düzeni: R = 2 Ω, K = 0.05 N·m/A, b = 10 µN·m·s/rad, rotor 200 g·cm² ile yük 300 g·cm², K<sub>p</sub> = 8 V/rad, K<sub>d</sub> = 0.12 V·s/rad, K<sub>i</sub> = 0. Endüktansı ve örneklemeyi ihmal ederek (a) 90°'lik basamaktaki aşımı ve tepe zamanını, (b) mil ω<sub>max</sub> = 60 rad/s sabit hızla giderken konum hatasını, (c) hız ileri beslemesi açıkken 600 rad/s²'lik ivme evresindeki hatayı bul. Sonuçları sayfanın ölçtüğüyle karşılaştır.",
        "Modeli kur. L = 0'da akım I = (u − K·θ′)/R olur; J·θ″ = K·I − b·θ′ denklemine koyup R ile çarpınca J·R·θ″ = K·u − (K² + R·b)·θ′. Basamakta ω<sub>ref</sub> = 0 olduğu için u = K<sub>p</sub>·(r − θ) − K<sub>d</sub>·θ′; yerine koy: J·R·θ″ + (K² + R·b + K·K<sub>d</sub>)·θ′ = K·K<sub>p</sub>·(r − θ). Bu, kütle–yay–sönümleyici denklemidir.",
        "Sayıları yerleştir. J = 500 g·cm² = 5.0·10⁻⁵ kg·m², J·R = 1.0·10⁻⁴; K·K<sub>p</sub> = 0.40; K² + R·b + K·K<sub>d</sub> = 0.0025 + 0.00002 + 0.006 = 0.00852 (birimleri J·R·s⁻¹ ile aynı). ω<sub>n</sub> = √(0.40/1.0·10⁻⁴) = √4000 ≈ 63.25 rad/s. ζ = 0.00852/(2·√(1.0·10⁻⁴·0.40)) = 0.00852/0.01265 ≈ 0.674.",
        "Aşım e^(−πζ/√(1 − ζ²)) = e^(−π·0.674/0.739) ≈ e^(−2.863) ≈ 0.0571, yani 5.71 %; tepe zamanı π/(ω<sub>n</sub>·√(1 − ζ²)) = π/(63.25·0.739) ≈ 67.2 ms. Sayfa ayrık döngüde 5.63 % ve 64.3 ms, endüktansı da içeren sürekli eşinde 5.79 % ve 66.1 ms ölçer: el hesabı bir yüzde puanının onda biri kadar yakındır.",
        "Yamuk profilde türev terimi ω<sub>ref</sub> − ω'ya uygulandığı için sabit hızda sıfırdır. θ″ = 0 ve θ′ = ω<sub>max</sub> koyunca (K² + R·b)·ω<sub>max</sub> = K·K<sub>p</sub>·e kalır: e = 0.00252·60/0.40 = 0.378 rad ≈ 21.7°. Mil hedefin hep bu kadar gerisinden koşar, çünkü zıt EMK'yı karşılayacak gerilimi yalnız hata üretebilir. Sayfa 'Yamuk profil' hazırında 21.6° ölçer.",
        "Hız ileri beslemesi u'ya (K + R·b/K)·ω<sub>ref</sub> ekler; K ile çarpılınca tam (K² + R·b)·ω<sub>ref</sub> olur ve sabit hız hatası sıfırlanır (sayfa 0.0447° ölçer). İvme evresinde ise eylemsizlik için gereken tork karşılanmaz: J·R·α = K·K<sub>p</sub>·e, e = 1.0·10⁻⁴·600/0.40 = 0.15 rad ≈ 8.59°. Sayfa 8.46° ölçer. İvme ileri beslemesi (J·R/K)·α<sub>ref</sub> bu terimi de önceden verir; 'Hız + ivme ileri beslemesi' hazırında hareket boyunca en büyük hata 0.328°'ye iner.",
        "Basamak yanıtında yaklaşık %5,71 aşım ve 67,2 ms’de ilk tepe görülür. Sabit hız evresinde konum hatası yaklaşık 21,7°’dir. Hız ileri beslemesi sabit hızdaki farkı azaltır, ancak ivmelenirken eylemsizlik için gereken tork henüz karşılanmaz. Modelin o evre için verdiği hata yaklaşık 8,59°’dir. İki değeri grafiğin aynı zaman aralığından okumamaya dikkat et."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Dişliyle hareketi silindire taşı",
      "body": "Motor beş tur attığında silindir bir tur atıyorsa milde ölçtüğün 30° silindirde 6° eder. Bu ideal aktarım torku da beş katına çıkarır. Oranı daha da büyütürsen motor aynı kâğıt boyu için daha çok tur atar. Hareketi en kısa sürede tamamlayan oranı deneyde ara.",
      "formula": "n* = √(J<sub>L</sub>/J<sub>m</sub>)<br>t = √(2·θ<sub>L</sub>·(J<sub>L</sub> + n²·J<sub>m</sub>)/(n·T<sub>m</sub>))",
      "formulaNote": "İkinci formül, sabit torkla durgun hâlden θ<sub>L</sub> açısına varma süresidir (yük sona kadar ivmelenir, frenleme yoktur). Varsayılanlarla (J<sub>m</sub> = 200, J<sub>L</sub> = 20 000 g·cm², 0.30 N·m, 1 rad) n* = 10 ve en kısa süre 51.64 ms.",
      "more": "Yükün eylemsizliğini motora yansıt",
      "further": [
        "Motor yükü n oranlı kayıpsız bir dişliyle döndürüyorsa motor mili yükün n katı hızla döner ve motor torku yüke n kat büyüyerek ulaşır. Yükün eylemsizliği ise motor milinden J<sub>L</sub>/n² kadar görünür: <strong>yansıyan eylemsizlik</strong>. Sabit tork veren bir motorla yükü en çabuk hızlandıran oranı arıyorsan iki etki çekişir. Küçük oranda tork yüke az çarpılarak ulaşır; büyük oranda motor kendi rotorunu n² kat fazla hızlandırmak zorunda kalır. Yük ivmesi α<sub>L</sub> = n·T<sub>m</sub>/(J<sub>L</sub> + n²·J<sub>m</sub>) ifadesinin türevi sıfırlanınca en iyi oran çıkar: yansıyan eylemsizlik rotorunkine eşit olmalıdır. Bu sonuç bir varsayıma dayanır: motor torku hızdan bağımsızdır. Gerçek bir DC motorun torku hızla doğrusal düşer. Hız tavanı kısa harekette bile hissedilir: sayfadaki DC motorla 1 rad'lık harekette en iyi oran 10 değil yaklaşık 7'dir. Uzun bir harekette zamanın çoğu tavan hızda geçer; yük tarafındaki tavan ω<sub>nl</sub>/n olduğundan oran daha da küçülür (20 rad'da 3.4)."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Motorun yanıtını izle, ardından hız ölçümünde iki çizgi arasındaki süreyi kullan. Ölçümün servo üzerindeki etkisini ve dişli oranının hareketi nasıl değiştirdiğini ayrı ayrı sına. Sayılar, bu benzetimdeki motor ve yük için geçerlidir.",
    "experiments": [
      {
        "id": "deney-diyotlu-pwm-motoru-neden-hizlandirir",
        "title": "Görev oranı %50 ise hız da yarıya iner mi?",
        "predict": "24 V beslemede görev oranı %50. Anahtar iletimden çıktığında akım sıfıra inerse motorun sürekli 12 V gerilimdeki hızına ulaşmasını bekler misin?",
        "do": "DC motor bölümünü sıfırla. “Diyotlu PWM, 1 kHz” ayarında akımın sıfırda kaldığı bölgeyi bul. “Kapalı dönemde” menüsünden senkron sürüşü seç. Diyotlu ayara dönüp yük torkunu 0,15 N·m yap.",
        "observe": "Boşta diyotlu sürüşte akım, sürenin yaklaşık %49’unda sıfır. Hız 4.397 dev/dk. Senkron sürüşte 2.274 dev/dk’ya iniyor. Diyotlu motor yüklendiğinde akım sürekli hâle geliyor ve hız yaklaşık 1.137 dev/dk oluyor.",
        "explain": "Diyotlu düzende akım sıfıra indiğinde motorun kendi gerilimi uçlarda belirir. O sürede uç gerilimini sıfır almak ortalamayı düşük gösterir. Bu modelde sürekli iletime geçince görev oranıyla bulunan ortalama yeniden geçerli olur."
      },
      {
        "id": "deney-yavas-milde-sayim-hizli-milde-saat",
        "title": "Hız için çizgileri mi, süreyi mi saymalı?",
        "predict": "Mil dakikada 23 tur atıyor. Her turda 400 sayım varsa 10 milisaniyelik pencerede her seferinde aynı sayıyı görebilir misin?",
        "do": "Sensörler ve sinyal bölümünde “Yavaş mil”i seç. M yöntemiyle çizgileri, T yöntemiyle geçen süreyi ölçen kartları karşılaştır. Hızlı mil ayarını aç ve 5.000’den 4.990 dev/dk’ya in. Ardından “Örtüşme” örneğini aç.",
        "observe": "Yavaş milde pencere başına beklenen sayım 1,53. Sayacın en büyük hız hatası 8 dev/dk. 5.000 dev/dk’da T yöntemi sıfır hata gösterirken 4.990 dev/dk’da en büyük bağıl hata yaklaşık %0,63 oluyor. Örtüşme örneğinde 950 Hz, 50 Hz gibi görünüyor.",
        "explain": "Tek pencerede kesirli çizgi sayamazsın. Yavaş milde iki sinyal arasında çok sayıda saat darbesi bulunduğu için süre yöntemi ince ayrım yapar. 5.000 dev/dk’da bir döneme tam 120 saat darbesi denk gelmesi özel bir durum. Örtüşme ise farklı sinyallerin aynı örnekleri verebilmesidir."
      },
      {
        "id": "deney-ornekleme-suresi-bir-kazanctir",
        "title": "Düzeltmeyi geciktir",
        "predict": "Denetleyici her milisaniyede bir bakacağına 12 milisaniyede bir bakarsa hedefi ne kadar aşar? Kazançları değiştirmeden dene.",
        "do": "Servo konumlamayı sıfırla. Aşımı ve yerleşme süresini not et. “Yavaş örnekleme” ve “Kararlılık sınırını ölç” düğmelerini sırayla kullan. Sonra doyma örneğinde integral korumasını aç.",
        "observe": "Örnekleme yavaşlayınca aşım yaklaşık %5,6’dan %25’e, yerleşme süresi 91 ms’den 185 ms’ye çıktı. Modelin kararlılık sınırı yaklaşık 17,5 ms. Doyma örneğinde koruma açılınca aşım yaklaşık %60’tan %30’a düştü.",
        "explain": "Düzeltmeler arasındaki sürede sistem eski komutla ilerler. Ayrıca motor sürücüsü istenen gerilimi veremediğinde bile denetleyici hatayı biriktirebilir. Koruma bu birikimi sınırlar."
      },
      {
        "id": "deney-en-iyi-disli-orani-hareketin-uzunluguna-bagli-mi",
        "title": "Aynı dişli iki hareketi de hızlandırır mı?",
        "predict": "Kısa bir harekette en iyi sonucu veren dişli oranı, hızlandıkça torku azalan motorla uzun bir yol için de en iyi seçim mi?",
        "do": "Adım motoru ve dişli seçimi bölümünde dişli ayarlarını sıfırla. Sabit torkta en kısa süreyi veren oranı bul. “Uzun hareket, DC motor”u seç. Bu kez önerilen oranla 10 oranındaki süreleri karşılaştır.",
        "observe": "Sabit torkta en iyi oran 10. Uzun harekette doğru akım motoruyla en iyi oran yaklaşık 3,43 ve süre 270 ms. Oranı 10 yaptığında aynı yol yaklaşık 452 ms sürüyor.",
        "explain": "Oran büyüdükçe motorun gördüğü yük eylemsizliği azalır. Ama aynı yol için motorun daha hızlı dönmesi gerekir. Uzun harekette motorun hız sınırı etkili olunca iki model farklı oranlar önerir."
      }
    ]
  },
  "wow": [
    {
      "title": "Dümencinin üç sezgisi bir savaş gemisinde",
      "body": "Minorsky'nin denetleyicisi USS New Mexico zırhlısında denendi. Yalnızca orantılı ve integral terimlerle gemi rotadan yaklaşık ±2° sapıyordu; türev terimi eklenince sapma ±1/6°'ye indi, kayıtlara göre çoğu dümencinin tutturabildiğinden daha iyi. Donanma sistemi yine de benimsemedi; gerekçe teknik değil, personelin direnciydi."
    },
    {
      "title": "Adı 'Sır' olan düzenek",
      "body": "Maxwell'in makalesiyle aynı yıllarda, 1868 civarında Robert Whitehead torpidosunu sabit derinlikte tutmaya uğraşıyordu. Yalnızca basınç sensörüyle çalışan düzenek dalıp çıkarak salınıyordu. Whitehead basınç ölçerin yanına, torpidonun burnunun ne kadar aşağı ya da yukarı baktığını ölçen bir sarkaç ekledi. Burnun eğimi derinliğin değişim hızını ele verir; sarkaç bugünkü türev teriminin işini görüyordu. Salınım söndü. Sarkaçla basınç ölçeri birleştiren düzenek uzun süre sır gibi saklandı ve adı da buradan geldi: 'The Secret' (Sır)."
    },
    {
      "title": "Bir zamanlar tescilli marka olan kelime",
      "body": "Yaskawa, 'mechatronics' kelimesini 1971'de Japonya'da 46-32714 numarasıyla tescilli marka olarak kaydettirdi; yani bir süre bu kelime bir şirkete aitti. Şirket daha sonra kelimenin kullanım hakkını herkese bıraktı ve kelime pek çok dile girdi. Bugün Türkiye'de de birçok üniversitede 'Mekatronik Mühendisliği' adını taşıyan bölümler var; bir mühendislik dalının adı, bir şirketin marka defterinden çıkıp ders kataloglarına girmiş oldu."
    }
  ],
  "worked": {
    "title": "Sayaçtan kâğıdın yerine dön",
    "prompt": "Silindir bir turda 120 mm kâğıt ilerletiyor. Kâğıt kaymıyor, silindir yalnız ileri dönüyor. Sıfır çizgisinde sayacı sıfırladın. 24 çizgili diskte sayaç 3 gösteriyor. Kâğıt kaç milimetre ilerlemiş olabilir?",
    "steps": [
      "Bir sayımın karşılığını bul. 120 mm ÷ 24 = 5 mm. Her yeni çizgi beş milimetrelik bir ilerlemeye karşılık gelir.",
      "Üçüncü çizgide 3 × 5 = 15 mm ilerlenmiş olur. Dördüncü çizginin karşılığı 4 × 5 = 20 mm’dir.",
      "15 mm’de sayaç 3’e geçer. 19 mm’de hâlâ 3’tür. Tam 20 mm’de ise 4’e çıkar."
    ],
    "result": "İlerleme en az 15 mm, 20 mm’den az. Yalnız bu sayımla 16 mm ile 19 mm’yi ayırt edemezsin. Bir sonraki denemede milin kendisinde de böyle bir aralık bul."
  },
  "misconceptions": [
    {
      "myth": "PWM ile sürülen motor her zaman ortalama gerilimin hızında döner.",
      "truth": "Anahtar iletimden çıkınca akım sıfıra düşüyorsa ortalama uç gerilimi yalnızca besleme ile görev oranından bulunamayabilir. Bu dersteki diyotlu sürücüde akımın sıfırda kaldığı süreyi incele. Motorun kendi gerilimi o aralıkta da uçlarda görülür."
    },
    {
      "myth": "Adım motoru adım saydığı için konumunu her zaman bilir; mikroadım konumu da o kadar inceltir.",
      "truth": "Konumu bilen motor değil, darbeleri sayan sürücüdür. Sayfadaki 'Yük fazla' hazırında 0.25 N·m'lik yük, 600 adım/s'deki çekme torkunu (0.202 N·m) aştığı için rotor 1 saniyelik koşuda 872 tam adım kaçırır; yük etkin bir tork olduğu için sonunda mili geri bile döndürür. Sürücü bunların hiçbirini bilmez. Mikroadım da çözünürlüğü artırır ama doğruluğu artırmaz: 1/16'da bir mikroadımı kaydırmak için yalnız 0.039 N·m yeter ve 0.050 N·m'lik yük rotoru durgunken 1.3 mikroadım kaydırır. Konumu gerçekten bilmek için döngüyü bir enkoderle kapatmak gerekir."
    },
    {
      "myth": "Orantı kazancını artırmak servoyu her zaman daha iyi yapar.",
      "truth": "K<sub>p</sub> artınca ω<sub>n</sub> √K<sub>p</sub> ile büyür ama ζ 1/√K<sub>p</sub> ile küçülür. Sayfada K<sub>p</sub>'yi 8'den 16 V/rad'e çıkarmak aşımı 5.63 %'ten 20.43 %'e taşır ve ayrık döngünün kararlılık sınırını 17.50 ms'den 11.10 ms'ye çeker. Hızlı yanıt, daha hızlı örnekleme ve daha fazla sönüm ister."
    },
    {
      "myth": "En iyi dişli oranı her zaman yansıyan eylemsizliğin rotorunkine eşit olduğu orandır.",
      "truth": "n* = √(J<sub>L</sub>/J<sub>m</sub>) torku hızdan bağımsız bir motorda en büyük ivmeyi verir. Hız tavanı olan bir DC motorla uzun bir harekette en iyi oran küçülür: sayfada 20 rad'lık harekette tarama n = 3.433 bulur, n* = 10'da hareket 269.80 ms yerine 451.75 ms sürer."
    }
  ],
  "glossary": [
    {
      "term": "Zıt EMK",
      "definition": "Dönen motor milinin sargıda ürettiği, hızla orantılı (K·ω) ve uygulanan gerilime karşı koyan gerilim."
    },
    {
      "term": "Mekanik zaman sabiti (τm)",
      "definition": "Endüktans ihmal edildiğinde motor hızının son değerinin %63.2'sine çıkma süresi, J·R/(K² + R·b)."
    },
    {
      "term": "Görev oranı (D)",
      "definition": "PWM periyodunda anahtarın iletimde kaldığı sürenin periyoda oranı."
    },
    {
      "term": "Kesintili iletim",
      "definition": "Diyotlu bir sürücüde akımın periyodun bir kısmında sıfıra inip orada kaldığı çalışma; ortalama model bu durumda geçersizdir."
    },
    {
      "term": "Dörtlü (×4) kod çözme",
      "definition": "Çeyrek yarık kaymış A ve B kanallarının bütün kenarlarını sayarak turda 4N sayım ve dönüş yönü elde etme."
    },
    {
      "term": "Örtüşme",
      "definition": "f<sub>s</sub>/2'nin üstündeki bir frekansın örneklerde |f − k·f<sub>s</sub>| frekanslı bir sinyalle ayırt edilemez görünmesi."
    },
    {
      "term": "İntegral şişmesi",
      "definition": "Çıkış doymadayken PID'nin integral teriminin boşuna birikmesi ve hedef geçildikten sonra boşalırken aşımı büyütmesi."
    },
    {
      "term": "Yansıyan eylemsizlik",
      "definition": "n oranlı bir dişlinin ardındaki J<sub>L</sub> yükünün motor milinden görünen eylemsizliği, J<sub>L</sub>/n²."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede geri besleme bir sezgidir: hatayı ölç, ters yönde it. <strong>Sistem Dinamiği</strong> ve <strong>Kontrol Sistemleri</strong> derslerinde bu sezgi bir dile dönüşür. Motoru, yükü ve dişliyi buradaki gibi diferansiyel denklemlerle yazarsın; <strong>Laplace dönüşümü</strong> onları cebire çevirir ve DC motor V'den ω'ya bir transfer fonksiyonu olur. Maxwell'in 1868'de baktığı kökler burada 'kutuplar' adını alır; iki zaman sabiti birbirinden uzakken kutuplar yaklaşık −1/τ<sub>e</sub> ve −1/τ<sub>m</sub>'dir, birbirine yaklaşınca karmaşık bir çift olurlar ('Büyük endüktans' hazırında hız bu yüzden aşıp salınır). Kök yer eğrisi, Bode ve Nyquist diyagramları, servo sekmesindeki 'kazanç büyüyünce aşım artar' olgusunu frekans dilinde ölçer. <strong>Sayısal Kontrol</strong> dersinde aynı iş Z-dönüşümüyle yapılır; sayfadaki |z| ve 17.5 ms'lik sınır bu analizin doğrudan ürünüdür.",
      "Sensör tarafında <strong>Sinyaller ve Sistemler</strong> örnekleme kuramını kurar: örtüşmenin neden geri alınamadığı, nicemleme gürültüsünün neden Δ/√12 olduğu, süzgecin örneklemeden önce neden gerektiği. <strong>Güç Elektroniği</strong> PWM sürücüyü, H köprüsünü, senkron doğrultmayı ve kesintili iletimi ayrıntılandırır; <strong>Elektrik Makineleri</strong> fırçalı motordan adım motoruna, oradan fırçasız ve asenkron motorlara uzanır. Bütün bunlar sonunda <strong>Gömülü Sistemler</strong> dersinde bir mikrodenetleyicinin zamanlayıcısına, ADC'sine ve kesme rutinine sığmak zorundadır; enkoder sayıcısı ve PID döngüsü genellikle tam orada, sabit bir T<sub>s</sub> ile döner. Mekatronik, makine, elektrik ve bilgisayar mühendisliğinin buluştuğu yerdir; bu üç alandan birini seçsen bile bu döngüyle karşılaşırsın."
    ],
    "topics": [
      "Sistem dinamiği ve elektromekanik modelleme",
      "Laplace ve Z-dönüşümü",
      "Kararlılık: kutuplar, Routh–Hurwitz, Nyquist",
      "PID ayarı, ileri besleme ve durum uzayı kontrolü",
      "Örnekleme kuramı ve nicemleme",
      "Güç elektroniği: PWM ve H köprüsü",
      "Elektrik makineleri ve sürücüler",
      "Gömülü ve gerçek zamanlı sistemler"
    ]
  },
  "quiz": [
    {
      "question": "Bir diskte tur başına 36 sayım var. Sayaç sıfırdan başlayarak yalnız ileri giden mil için 5 gösteriyor. Hangi iki açı da bu okumayı verir?",
      "options": [
        "49° ve 50°",
        "51° ve 59°",
        "50° ve 60°",
        "60° ve 69°"
      ],
      "answer": 1,
      "explanation": "Bir adım 10°. Beşinci sayaç aralığı 50°’den 60°’ye uzanır. Tam 60°’de altıncı sayım başlar."
    },
    {
      "question": "Varsayılan enkoderde (C = 400 sayım/tur, N = 100, T<sub>w</sub> = 10 ms) M ve T yöntemlerinin kesişme hızı 1 MHz'lik saatle 3000 dev/dk. Zamanlayıcı saatini 10 MHz'e çıkarırsan kesişme hızı yaklaşık kaç olur?",
      "options": [
        "300 dev/dk",
        "949 dev/dk",
        "9487 dev/dk",
        "30 000 dev/dk"
      ],
      "answer": 2,
      "explanation": "n<sub>kesişme</sub> = 60·√(f<sub>saat</sub>/(C·N·T<sub>w</sub>)) olduğu için saat 10 kat artınca kesişme √10 ≈ 3.16 kat yükselir: 3000·3.16 ≈ 9487 dev/dk. Hızlı saat T yöntemini daha yüksek hızlara kadar üstün tutar. 949 dev/dk ise saati 100 kHz'e düşürmenin sonucudur."
    },
    {
      "question": "Servo 90°’ye gitmek istiyor. Mil 92°’de, enkoder 90° gösteriyor. Yalnızca hedef eksi ölçüm kullanan bir denetleyici hangi hatayı hesaplar?",
      "options": [
        "Artı iki derece",
        "Sıfır derece",
        "Eksi iki derece",
        "Artı doksan derece"
      ],
      "answer": 1,
      "explanation": "Denetleyici kendisine ulaşan 90° değerini hedeften çıkarır. Gerçek açıyla arasındaki farkı bu okumadan çıkaramaz."
    }
  ],
  "next": [
    {
      "href": "otonom-araclar-ve-iha.html",
      "title": "Otonom Araçlar ve İHA Laboratuvarı",
      "why": "Buradaki servo döngüsünün araç ölçeğindeki eşi: rüzgârlı irtifa tutmada PID, GPS ile ivmeölçeri birleştiren Kalman süzgeci, yol izleme ve algılama menzilinden güvenlik payı."
    },
    {
      "href": "plc-hidrolik-pnomatik-cnc-cadcam.html",
      "title": "PLC, Hidrolik, Pnömatik, CNC ve CAD/CAM Sistemleri",
      "why": "Motorları ve silindirleri sıraya koyan otomasyon katmanı: tarama çevrimli merdiven mantığı, pnömatik silindir sıralaması, G-kodu yorumlama ve takım yolu hesabı."
    },
    {
      "href": "elektronik-muhendisligi.html",
      "title": "Elektronik Mühendisliği: Analog Devre Laboratuvarı",
      "why": "Sensör ile ADC arasındaki analog katman: diyot ve doğrultucu, transistörlü yükselteç, işlemsel yükselteç ve RC alçak geçiren süzgeç; örtüşmeyi örneklemeden önce durduran süzgeç türü."
    },
    {
      "href": "kontrol-kurami.html",
      "title": "Kontrol Kuramı: Transfer Fonksiyonu, Kök Yeri, Bode ve PID",
      "why": "Ayrık PID'in arkasındaki kuram: transfer fonksiyonu, kök yeri, Bode ve kararlılık payları, Ziegler–Nichols ayarı ve integral doyması."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · PID controller",
      "url": "https://en.wikipedia.org/wiki/PID_controller",
      "note": "Watt regülatörü, Maxwell, Whitehead torpidosu, Minorsky ve USS New Mexico denemeleri; PID terimleri, integral şişmesi, ileri besleme ve dijital uygulama (İngilizce)."
    },
    {
      "title": "Wikipedia · Mechatronics",
      "url": "https://en.wikipedia.org/wiki/Mechatronics",
      "note": "Kelimenin Yaskawa'daki kökeni, marka tescili, Servomechanisms, Inc.'in 1951 reklamı ve disiplinin alt alanları (İngilizce)."
    },
    {
      "title": "MIT OpenCourseWare · 2.004 Dynamics and Control II",
      "url": "https://ocw.mit.edu/courses/2-004-dynamics-and-control-ii-spring-2008/",
      "note": "Elektrik ve mekanik sistemlerin toplu parametreli modelleri, basamak ve rampa yanıtı, frekans yanıtı ve geri beslemeyle kompanzasyon; ders notları ve laboratuvarlar (İngilizce)."
    },
    {
      "title": "Wikipedia · Aliasing",
      "url": "https://en.wikipedia.org/wiki/Aliasing",
      "note": "Örneklenmiş sinyalde frekansların katlanması, Nyquist sınırı ve örneklemeden önce alçak geçiren süzgeç gereği (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Mil döndüğü hâlde sayaç neden aynı sayıyı gösteriyor?",
    "intro": "Bir çizici, kâğıdı silindirle ilerletiyor. Silindirin miline çizgili bir disk takılmış. Her çizgi sarı algılayıcının önünden geçince sayaç bir artıyor. Kâğıt biraz ilerliyor, sayaç kıpırdamıyor. Motoru durdurmak için bu sayaca ne kadar güvenebilirsin?",
    "lens": "Gerçek açı ilerlerken sayımın sabit kaldığı bir an bul. Diski 24 çizgiyle yeniden döndür. Aynı açıda hangi aralık küçüldü?",
    "practice": "Milin hareketini ölç ve denetle",
    "takeaway": "Aynı sayım bir açı aralığını temsil eder. Çizgileri sıklaştırınca bu aralık daralır. Denetleyici, hedeften ne kadar saptığını bu ölçümden çıkarır. Çizici yanlış yerde durursa hem ölçümün inceliğini hem de düzeltmenin ne zaman geldiğini araştır."
  },
  "moments": {
    "12 çizgi": {
      "at": 150,
      "question": "Mil 54° döndü. Sayaç neden 1’de kaldı ve ikinci çizgiye ne kadar var?",
      "description": "Her adım 30°. İlk çizgi geçti. Gerçek açı 54° olduğundan 60°’deki ikinci çizgiye 6° kaldı."
    },
    "24 çizgi": {
      "at": 150,
      "question": "Mil aynı açıdayken üçüncü çizgiyi geçti. Dördüncüye ulaşmak için kaç derece daha dönmeli?",
      "description": "Her adım 15°. Üçüncü çizgi 45°’de geçti. 54°’den 60°’ye yine 6° var. Daha fazla çizgi saymak bir sonraki çizgiyi her konumda yaklaştırmaz."
    }
  }
};
