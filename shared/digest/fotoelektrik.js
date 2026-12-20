window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["fotoelektrik"] = {
  "slug": "fotoelektrik",
  "predict": "Bir paket eşikten aşağıda kalırsa başka elektronlara gelen iki paket o farkı kapatabilir mi?",
  "transfer": {
    "prompt": "Aynı frekanstaki ışık ilk yüzeyde 0,8 V, ikinci yüzeyde 0,3 V durdurma gerilimi veriyor. Hangi yüzeyden çıkmak daha pahalı ve ne kadar?",
    "answer": "İki fotonun enerjisi eşit. İkinci yüzeyden çıkan en hızlı elektron 0,5 eV daha az kinetik enerji taşıyor. O hâlde ikinci yüzeyin iş fonksiyonu 0,5 eV daha yüksek."
  },
  "title": "Fotoelektrik Olay: Akım ve Durdurma Gerilimi",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Foton enerjisini ve karşı gerilimi ayrı ayrı ayarla. Elektronun yüzeyden çıkıp çıkmadığını, çıktıysa neden karşıya varamadığını izle.",
  "hook": "Akım yoksa metalden hiç elektron çıkmamış mıdır? Bir fotoselde ışık metal bir levhaya düşüyor. Elektronlar ikinci levhaya varırsa akım ölçüyorsun. Gösterge sıfırda. Işığın rengini mi değiştirirsin, iki levha arasındaki gerilimi mi?",
  "bigIdea": "Tek fotonlu modelde bir foton enerjisini bir elektrona verir. Elektronun yüzeyden çıkması için gereken en küçük enerjiye <strong>iş fonksiyonu</strong> denir. Kalan enerji, elektronun en çok ne kadar hızlanabileceğini belirler.",
  "story": [
    "Ampermetre bir saniyede toplanan yükü ölçüyor. İbre iki katına çıkarsa her elektron iki kat hızlı mı geliyor? Aynı sürede iki kat fazla elektron toplanması da aynı sonucu verir. Bu iki açıklamayı ayırmak için tüpün içindeki elektrik alanını tersine çevirebilirsin.",
    "Anot elektronları geri itecek kadar eksi olduğunda önce yavaş elektronlar elenir. Gerilimin büyüklüğünü artırınca hızlılar da geri döner. Akımın sıfıra düştüğü sınır, en hızlı elektronun bile ne kadar enerjiye sahip olabileceğini söyler. Artık aynı ışık için iki ayrı ölçümün var.",
    "Einstein’ın 1905’te önerdiği bağıntı, bu sınırın ışığın frekansıyla nasıl değişeceğini öngörüyordu. Millikan farklı renkler için durdurma gerilimini ölçtü. Yüzeyin temiz tutulması önemliydi. Kirlenmiş bir yüzey, elektronun ayrılması için gereken işi değiştirebilir. Bu yüzden aynı metali kullanmak kadar aynı yüzeyi korumak da deneyin bir parçasıydı."
  ],
  "core": [
    {
      "heading": "Renk ile parlaklığı ayır",
      "body": "Aynı renkte daha parlak bir demette saniyede daha çok foton gelebilir. Renk aynı kaldığından her foton aynı enerjiyi taşır. Işığın frekansını artırdığında ise bir tek fotonun enerjisi de artar.",
      "more": "Işığı biraz daha açık bıraksak?",
      "further": [
        "<strong>Işığı biraz daha açık bıraksak?</strong> Bir elektronun, tek bir atomun kapladığı alana düşen ışığın enerjisini yavaş yavaş topladığını düşün. Yarıçapı 0,1 nm alırsan bu alan yaklaşık 3,14 × 10⁻²⁰ m² olur. Metrekareye 1 mW düştüğünde elektrona saniyede ancak 3,14 × 10⁻²³ joule düşerdi. 2,36 eV biriktirmek için üç saatten fazla beklemek gerekirdi. Oysa eşik aşıldığında zayıf ışıkta bile böyle bir bekleme görülmez.",
        "t ≈ φ / (I·πr²) ≈ 1.2×10⁴ s",
        "Bu süre varsayımsal bir birikim hesabıdır. I ışığın şiddeti, r alanı belirleyen yarıçaptır.",
        "<strong>Cetveldeki beyaz çizgi</strong> Bir fotonun enerjisi E = hf = hc/λ. Dalga boyunu nanometre ile yazdığında 1.240’ı bu sayıya bölerek enerjiyi yaklaşık eV cinsinden bulabilirsin. 400 nm’de 3,10 eV elde edersin. Sodyum için çizimde kullandığımız 2,36 eV’u çıkarınca en çok 0,74 eV kalır. 620 nm’de ise foton yalnız 2,00 eV taşır. Bu durumda negatif hareket enerjili bir elektron çıkmasını bekler miydin?",
        "K<sub>max</sub> = hf − φ  ·  f<sub>0</sub> = φ/h  ·  λ<sub>0</sub> = hc/φ",
        "Eşik altında bu yolla elektron çıkmaz. Kₘₐₓ ifadesi ancak hf ≥ φ olduğunda kullanılır."
      ]
    },
    {
      "heading": "Çıkışta ne kalır?",
      "body": "Fotonun enerjisi yüzeyin iş fonksiyonunu aştığında en hızlı elektron aradaki farkı kinetik enerji olarak alabilir. Daha derinden gelen elektronlar yüzeye ulaşana kadar enerji kaybedebilir. Ölçülen hızlar bu yüzden farklıdır.",
      "more": "Elektronu durdurup enerjisini ölç",
      "further": [
        "<strong>Elektronu durdurup enerjisini ölç</strong> Elektronun yükünün büyüklüğünü e ile gösterelim. Elektron ters yöndeki bir potansiyel farkını aşarken her volt başına 1 eV hareket enerjisi harcar. İdeal tüpte 0,74 eV’luk en hızlı elektronları durdurmak için anodu katoda göre −0,74 V’a getirmek gerekir. Durdurma gerilimini yazarken bu değerin büyüklüğünü alırız.",
        "eV<sub>0</sub> = K<sub>max</sub> = ½ m<sub>e</sub> v<sub>max</sub><sup>2</sup>",
        "Uygulanan gerilim eksi olabilir. Durdurma gerilimi V₀ pozitif büyüklük olarak verilir."
      ]
    },
    {
      "heading": "Elektronu elektrik alanıyla tart",
      "body": "Elektronun hareketine karşı koyan alanı güçlendir. En hızlı elektron da toplayıcıya ulaşamaz olduğunda durdurma gerilimini bulursun. Bir elektronun bir voltluk karşı gerilimde kaybettiği enerji bir elektronvolttur.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Bir metalden ötekine ne değişir?</strong> Aynı yüzeyde iki frekans seç. İkinci ölçümden ilkini çıkarınca φ terimi kaybolur. Geriye ΔV₀ = (h/e)Δf kalır. Yatay eksene frekansı, düşey eksene durdurma gerilimini koyarsan noktaların eğiminden h’yi hesaplayabilirsin. Başka bir metalin iş fonksiyonu değiştiğinde doğrunun frekans eksenini kestiği nokta da yer değiştirir. Eğim aynı kalır.",
        "V<sub>0</sub> = (h/e)·f − φ/e",
        "h/e = 4.136×10⁻¹⁵ V·s. Sayfanın Millikan grafiği bu doğruyu her metal için ayrı uydurur; 'Ortak eğim' satırı bütün metallere tek bir eğim dayatır.",
        "<strong>İdeal tüpten gerçek yüzeye</strong> Gerçek bir fototüp sayfadaki kadar temiz değildir. Birincisi, <strong>iş fonksiyonu yüzeye bağlıdır</strong>: gümüşün çok kristalli yüzeyinde 4.26 eV, (111) kristal yüzünde 4.74 eV ölçülür; oksit ve kirlilik değeri onda birkaç eV kaydırır. Tablolar bu yüzden anlaşamaz: sodyum için bu sayfa (CRC, çok kristalli yüzey) 2.36, OpenStax 2.46, İngilizce Vikipedi 2.75 eV yazar. İkincisi, oda sıcaklığında (kT ≈ 0.026 eV) Fermi düzeyinin biraz üstünde de elektron bulunur; gerçek akım V₀'da keskin bir köşeyle değil, yumuşak bir kuyrukla söner. Üçüncüsü ve en şaşırtıcısı <strong>temas potansiyelidir</strong>. Voltmetre iki elektrotun Fermi düzeyleri arasındaki farkı okur; elektronun aşması gereken engel ise anodun önündeki vakum düzeyidir. Enerjileri katodun Fermi düzeyinden say: elektron hf kadar yükselir; geciktirici gerilim anodun Fermi düzeyini e|V| yukarı taşır, vakum düzeyi de ondan φ<sub>anot</sub> kadar yukarıdadır. Engeli aşma koşulu hf ≥ e|V| + φ<sub>anot</sub>'tur: katodun φ'si denklemden düşer, eğim yine h/e'dir ama kesişim anodun iş fonksiyonunu verir.",
        "eV<sub>0, ölçülen</sub> = hf − φ<sub>anot</sub>",
        "Geciktirici modda ölçülen V₀ toplayıcı elektrodun iş fonksiyonuna bağlıdır; eşiği ise katot belirler, f₀ = φ(katot)/h. Sayfa temas potansiyelini ihmal eder, bu yüzden kesişimden katodun φ'sini okursun.",
        "<strong>İki ölçümle Planck sabitini bul</strong>",
        "Sodyumlu bir fototüpte 404,7 nm için 0,705 V, 253,7 nm için 2,525 V ölçtün. Bu iki noktadan h’yi, kopma işini ve eşik dalga boyunu hesapla. İkinci ölçümde en hızlı elektronun sürati ne olur? c = 2,9979 × 10⁸ m/s, e = 1,6022 × 10⁻¹⁹ C ve elektron kütlesi 9,109 × 10⁻³¹ kg.",
        "Her dalga boyunu metreye çevirip f = c/λ bağıntısını kullan. Frekanslar 7,408 × 10¹⁴ ve 11,817 × 10¹⁴ Hz. İkinci değerden ilkini çıkarınca Δf ≈ 4,409 × 10¹⁴ Hz bulursun.",
        "Einstein denklemi V₀ = (h/e)f − φ/e doğrusaldır; iki noktadan eğim ΔV₀/Δf = (2.525 − 0.705) V / (4.409×10¹⁴ Hz) = 4.128×10⁻¹⁵ V·s. Planck sabiti h = e × eğim = (1.6022×10⁻¹⁹ C)(4.128×10⁻¹⁵ V·s) = 6.614×10⁻³⁴ J·s; C·V = J olduğundan birim J·s çıkar. Kesin değer 6.626×10⁻³⁴ J·s'den yaklaşık yüzde 0.2 düşük.",
        "Bu fark hata mı? Her V₀ ± 0.005 V'luk bir aralığa yuvarlanmıştır; aralıkta düzgün dağılan bir hatanın standart sapması 0.005 V/√3 ≈ 0.0029 V'tur. İki bağımsız hatanın farkı √2 kat büyür: eğimin standart hatası √2 × 0.0029 V / 4.409×10¹⁴ Hz ≈ 9.3×10⁻¹⁸ V·s, yani yüzde 0.22. Sonuç h = (6.614 ± 0.015)×10⁻³⁴ J·s; kesin değer bu aralığın içinde kalır, fark ölçümün kendi belirsizliği kadardır.",
        "İş fonksiyonu: eV₀ = hf − φ ⇒ φ/e = (h/e)f₁ − V₀₁ = (4.128×10⁻¹⁵ V·s)(7.408×10¹⁴ Hz) − 0.705 V = 3.058 V − 0.705 V = 2.353 V, yani φ = 2.353 eV. Eşik: f₀ = (φ/e)/(h/e) = 2.353 V / 4.128×10⁻¹⁵ V·s = 5.700×10¹⁴ Hz ve λ₀ = c/f₀ ≈ 526 nm, yeşil ışık.",
        "En hızlı elektron: ½m<sub>e</sub>v² = eV₀ ⇒ v = √(2eV₀/m<sub>e</sub>) = √(2 × 1.6022×10⁻¹⁹ C × 2.525 V / 9.109×10⁻³¹ kg) ≈ 9.42×10⁵ m/s. Bu, ışık hızının binde 3'ü kadardır; göreli düzeltme gerekmez.",
        "İki çizginin durdurma geriliminden h ≈ 6,614 × 10⁻³⁴ J·s, iş fonksiyonu yaklaşık 2,35 eV ve eşik dalga boyu yaklaşık 526 nm bulunur. İki noktadan geçen doğru iki ölçümü de tam karşılar. Doğrusallığı veriye karşı sınamak için başka bir frekansta bağımsız bir gerilim ölçümü gerekir."
      ]
    }
  ],
  "lab": {
    "intro": "Önce ışığın şiddetini değiştir. Ardından farklı renkler ve metallerle aynı durdurma ölçümünü tekrarla.",
    "experiments": [
      {
        "title": "Işık sayısı ve eşik",
        "predict": "Eşik altındaki kırmızı ışığın şiddetini artırırsan artı gerilim altındaki akım değişir mi?",
        "do": "Katot olarak sodyumu seç. Gerilimi +5 V yap. Hazır dalga boylarından önce 620 nm’yi %100 şiddette, sonra 400 nm’yi %1 şiddette dene. Her ikisinde enerji çubuğunun ucunu incele.",
        "observe": "Kırmızı ışıkta akım sıfır. Mor ışıkta daha az foton gönderdiğin hâlde akım oluşuyor. Bir foton için çubuk sırasıyla 2,00 ve 3,10 eV’a uzanıyor.",
        "explain": "Fotonları farklı elektronlar soğurduğunda enerjileri tek bir elektronda birikmez. 2,36 eV sınırını mor foton tek başına geçebilir.",
        "id": "deney-esigin-altinda-parlaklik-artarsa-ne-olur"
      },
      {
        "title": "En hızlı elektronu bul",
        "predict": "Aynı dalga boyunda şiddeti iki katına çıkarırsan doyma akımı ile durdurma geriliminin hangisi değişir?",
        "do": "Sayfayı yenile: açılış ayarı sodyum, λ = 400.0 nm. Işık şiddeti'ni 25 % yap. Gerilim 0.00 V'ta ve +5.00 V'ta Akım I'yı oku, sonra <strong>Otomatik tarama</strong>'ya bas ve V₀ ölçülen'i yaz. Şiddeti 100 % yap; gerilimi önce 0.00, sonra +5.00 V'a getirip akımı oku ve taramayı tekrarla.",
        "observe": "25 % şiddette 3.76 nA (0 V) ve 4.42 nA (+5 V), 100 % şiddette 15.0 ve 17.7 nA: tam dört kat. İki taramada da durum satırı 'akım V = −0.74 V'ta sıfırlandı, V₀ = 0.735 ± 0.005 V' der; V₀ kuram 0.740 V, Fark −0.62 %. I–V grafiğinde iki eğri farklı yükseklikte ama aynı noktada sıfıra iner. Dikkat: tarama V'yi −0.74 V'ta bıraktığı için şiddeti artırdığın an akım yine 0 nA görünür.",
        "explain": "Sayfadaki şiddet ışık gücüdür; aynı dalga boyunda saniyede gelen foton sayısıyla orantılıdır. Her foton en çok bir elektron koparır, bu yüzden akım şiddetle orantılıdır. En hızlı elektronun enerjisi ise tek fotonun getirdiği hf − φ = 3.100 − 2.36 = 0.740 eV'tur. Fark kutusundaki −0.62 % fizikten değil gerilim adımından gelir: V 0.01 V'luk adımlarla değiştiği için gerçek değer 0.73 ile 0.74 V arasında bir yerdedir ve sayfa ortayı, 0.735 V'u yazar.",
        "id": "deney-siddet-akimi-buyutur-durdurma-gerilimini-degil"
      },
      {
        "title": "Doğrunun eğimini ölç",
        "predict": "Frekansı eşit adımlarla artırdığında durdurma geriliminin artışları birbirine yakın mı?",
        "do": "<strong>Temizle</strong>'ye bas. Sodyumda Hazır dalga boyu listesinden Hg 435.8 nm'yi seçip <strong>Ölçümü kaydet</strong>'e bas (tarama kendiliğinden yapılır), aynısını 404.7 nm için yap; Ölçülen h, Fark (h) ve belirsizliği not et. Sonra 365.0, 312.6 ve 253.7 nm'yi de kaydedip aynı kutuları yeniden oku.",
        "observe": "V₀ sırasıyla 0.485, 0.705, 1.035, 1.605 ve 2.525 V çıkar. İki yakın çizgiyle h = 6.668×10⁻³⁴ J·s, Fark +0.63 %, belirsizlik ± 1.86 %, kesişimden φ = 2.378 eV. Beş çizgiyle h = 6.618×10⁻³⁴ J·s, Fark −0.12 %, belirsizlik ± 0.18 %: on kat daha iyi. Kesişimden φ = 2.356 eV (tablo ≈ 2.36 eV), Eşik f₀ = 5.704×10¹⁴ Hz (kuram 5.706).",
        "explain": "Einstein denklemi V₀ = (h/e)f − φ/e eğimi h/e olan bir doğrudur: eğimi e ile çarparsan h'yi, kesişimi −e ile çarparsan φ'yi bulursun. Her V₀ ± 0.005 V'luk bir aralığa yuvarlanmıştır ve eğimin hatası bu yuvarlamanın frekans yayılımına oranıdır. 435.8 ile 404.7 nm arasında yalnız 0.53×10¹⁴ Hz vardır; 253.7 nm'ye uzanınca yayılım 4.9×10¹⁴ Hz'e çıkar ve aynı yuvarlama eğimi çok daha az oynatır.",
        "id": "deney-bes-cizgi-bir-dogru-planck-sabitini-olc"
      },
      {
        "title": "Yüzeyleri karşılaştır",
        "predict": "Aynı ışık çizgilerini iki farklı metalde ölçersen doğruların eğimleri mi, yatay ekseni kestikleri yerler mi değişir?",
        "do": "Sodyumun beş noktası dururken <strong>Katot metali</strong>'ni Sezyum yap ve 579.1, 546.1, 435.8, 404.7, 365.0 nm'de Ölçümü kaydet'e bas. Sonra Çinko'yu seç; önce 365.0, sonra 312.6 ve 253.7 nm'yi kaydetmeyi dene. Millikan grafiğine ve altındaki listeye bak.",
        "observe": "Sezyumda sarı çizgi bile V₀ = 0.195 V verir; doğru h = 6.595×10⁻³⁴ J·s (−0.48 %), φ = 1.935 eV, f₀ = 4.702×10¹⁴ Hz. Çinkoda 365.0 nm morötesi olduğu hâlde 'Hiçbir gerilimde akım yok' yazar; 312.6 ve 253.7 nm 0.335 ve 1.255 V verir: h = 6.620×10⁻³⁴ J·s (−0.09 %), φ = 3.628 eV. Üç doğru paraleldir; liste 'Ortak eğim (3 metal, 12 nokta, paralel doğrular) · h = 6.612×10⁻³⁴ J·s (−0.21 %)' der.",
        "explain": "Eğim h/e evrenseldir; metalin kimliği yalnız kesişimde, yani φ'de saklıdır. Einstein 1905'te tam bunu öngörmüştü. Sayfadaki çinkonun eşiği 341.6 nm'dir; 365.0 nm'lik foton 3.397 eV getirir, 3.63 eV'luk bedeli ödeyemez. Sezyumun eğimi en çok sapar: beş çizgisi yalnız 3.0×10¹⁴ Hz'lik bir aralığa yayılır (sodyumda 4.9×10¹⁴ Hz) ve yuvarlama hataları doğruyu yatıracak biçimde dizilir. Düşük frekanslarda V₀ yukarı yuvarlanır (579.1 nm'de kuram 0.191 V, ölçülen 0.195 V), en yüksek frekansta aşağı (365.0 nm'de 1.447 yerine 1.445 V).",
        "id": "deney-metali-degistir-egim-ayni-esik-farkli"
      }
    ]
  },
  "wow": [
    {
      "title": "Sıfır akımın iki açıklaması",
      "body": "620 nm ışıkta elektron yüzeyden ayrılamıyor. 400 nm ışıkta ise yeterince büyük ters gerilim uygularsan çıkan elektronlar geri dönüyor. İki durumda da ampermetre sıfır gösterebilir. Gerilimi sıfıra getirdiğinde hangi durumda akım geri gelir?"
    },
    {
      "title": "Millikan'ın h'si, e'sinin gölgesinde",
      "body": "Millikan 1916'da h = 6.57×10⁻³⁴ J·s buldu: bugünkü kesin değerden yüzde 0.85 küçük, kendi verdiği yüzde 0.5'lik kesinliğin dışında. Kusurun çoğu eğimde değildi. Ölçtüğü şey h/e'ydi ve h'yi bulmak için eğimi kendi yağ damlası deneyinden gelen e ile çarptı. O e değeri (Nobel konuşmasında 4.774×10⁻¹⁰ esu, yani 1.592×10⁻¹⁹ C), büyük olasılıkla havanın viskozitesi için kullandığı hatalı değer yüzünden bugünkünden yüzde 0.6 küçüktü. Aynı eğimi bugünkü e ile çarparsan 6.61×10⁻³⁴ J·s çıkar ve fark yüzde 0.24'e iner. Nobel'e uzanan iki ölçüm birbirine zincirliydi."
    },
    {
      "title": "Anında değil: 21 attosaniye",
      "body": "Fotoelektrik olay uzun süre anlık sayıldı; atom ölçeğinde elektron hareketini zamanlayan deneyler sıfır anını ona göre koyuyordu. 2010'da Ferenc Krausz'un da yazarları arasında olduğu bir ekip neon atomlarını 100 eV'luk tek bir aşırı morötesi ışık atımıyla aydınlattı: 2p orbitalinden kopan elektronlar, 2s'den kopanlardan 21 ± 5 attosaniye (21×10⁻¹⁸ s) sonra çıkıyordu. Işık bu sürede 6 nanometre yol alır. Attosaniyelik ışık atımları üreten yöntemler 2023 Nobel Fizik Ödülü'nü Pierre Agostini, Ferenc Krausz ve Anne L'Huillier'e kazandırdı."
    }
  ],
  "worked": {
    "title": "Gösterge neden sustu?",
    "prompt": "Bir yüzeyin iş fonksiyonu 2,3 eV. Foton başına 3,1 eV geliyor. Karşı gerilim 0,5 V iken en hızlı elektron toplayıcıya ulaşabilir mi?",
    "steps": [
      "Yüzeyden çıkışta en çok 3,1 − 2,3 = 0,8 eV kalır.",
      "Karşı gerilim her elektrondan 0,5 eV alır.",
      "En hızlı elektronun geriye 0,3 eV enerjisi kaldı. Bu elektron toplayıcıya ulaşır."
    ],
    "result": "Akımı kesmek için gerilimin büyüklüğünü 0,8 V’a çıkarmak gerekir. Daha yavaş elektronlar bu değerden önce geri döner."
  },
  "misconceptions": [
    {
      "myth": "Ampermetre sıfır gösteriyorsa yüzeyden elektron çıkmamıştır.",
      "truth": "Ters gerilim, yüzeyden ayrılan elektronların anoda ulaşmasını engelleyebilir. Bu yüzden akımın sıfır olması tek başına yüzeyde neler olduğunu söylemez."
    },
    {
      "myth": "Kopan her elektron hf − φ kinetik enerjisiyle çıkar.",
      "truth": "hf − φ yalnız en hızlı elektronun, Fermi düzeyinden yola çıkıp hiç enerji kaybetmeden yüzeyi aşanın enerjisidir. Daha derin düzeylerden gelen ya da yolda çarpışıp enerji yitiren elektronlar daha yavaş çıkar. I–V eğrisi bunu gösterir: herkes K<sub>max</sub> ile çıksaydı akım −V₀'a kadar sabit kalıp birden sıfırlanırdı. Sayfada sodyum ve 400 nm ile akım 0 V'taki 7.51 nA'dan −0.37 V'ta, yani V₀'ın yarısında, 3.75 nA'ya iner."
    },
    {
      "myth": "Gerilim yoksa akım da olmaz; elektronları pil iter.",
      "truth": "Elektronlar metalden kinetik enerjiyle fırlar; anoda varmak için itilmeleri gerekmez. Sayfanın açılış ayarında V = 0.00 V iken ampermetre 7.51 nA gösterir. Pil yalnız toplamayı kolaylaştırır (doyum) ya da elektronları frenler (durdurma)."
    },
    {
      "myth": "Fotoelektrik olay, ışığın parçacık olduğunun kesin kanıtıdır.",
      "truth": "Einstein'ın denklemi kusursuz çalışır, ama tek başına fotonu kanıtlamaz: elektronları kuantumlu, ışığı klasik dalga alan yarı klasik bir hesap da eşiği, gecikmesiz salınımı ve doğrusal V₀–f ilişkisini verir (Lamb ve Scully, 1968). Fizikçileri tarihte ikna eden Compton saçılması oldu; hiçbir klasik ışık kuramının açıklayamadığı kanıt ise 1970'lerin foton korelasyon deneylerinden geldi. 1977'de Kimble, Dagenais ve Mandel, atomların saçtığı ışıkta fotonların aynı anda ikişer gelmekten kaçındığını gösterdi."
    }
  ],
  "glossary": [
    {
      "term": "Fotoelektrik olay",
      "definition": "Işığın bir maddeden, çoğunlukla temiz bir metal yüzeyden elektron koparması; elektron vakuma çıkıyorsa dış fotoemisyon denir."
    },
    {
      "term": "Foton",
      "definition": "Frekansı f olan ışığın bölünmez enerji paketi; E = hf taşır ve fotoelektrik olayda enerjisinin tamamını tek bir elektrona verir."
    },
    {
      "term": "İş fonksiyonu (φ)",
      "definition": "Bir elektronu metalin Fermi düzeyinden yüzeyin hemen dışına çıkarmak için gereken en küçük enerji; yalnız metale değil, yüzeyin temizliğine ve kristal yüzüne de bağlıdır."
    },
    {
      "term": "Eşik frekansı (f₀)",
      "definition": "Fotoemisyonun başladığı en küçük frekans, f<sub>0</sub> = φ/h; eşik dalga boyu λ<sub>0</sub> = hc/φ'den uzun dalgalar tek fotonla elektron koparamaz."
    },
    {
      "term": "Durdurma gerilimi (V₀)",
      "definition": "En hızlı fotoelektronu da anoda varamadan durduran geciktirici gerilim; eV<sub>0</sub> = K<sub>max</sub> olduğundan volt cinsinden değeri en büyük kinetik enerjiyi eV olarak verir."
    },
    {
      "term": "Elektronvolt (eV)",
      "definition": "Bir elektronun 1 voltluk potansiyel farkını geçerken kazandığı enerji; 1 eV = 1.602176634×10⁻¹⁹ J."
    },
    {
      "term": "Doyum akımı",
      "definition": "Hızlandırıcı gerilimde kopan bütün elektronlar toplandığında ulaşılan en büyük fotoakım; ışık şiddetiyle orantılıdır, gerilimle artmaz."
    },
    {
      "term": "Temas potansiyeli farkı",
      "definition": "İş fonksiyonları farklı iki metal elektriksel olarak bağlandığında aralarındaki boşlukta oluşan iç gerilim, (φ<sub>anot</sub> − φ<sub>katot</sub>)/e; ölçülen V₀–f doğrusunu kaydırır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisansın ikinci yılındaki <strong>Modern Fizik</strong> dersinde kuantum kısmı genellikle kara cisim ışıması ve fotoelektrik olayla başlar; Compton saçılması, Bohr atomu ve de Broglie dalgaları onları izler. Cıva lambası ve fototüple h/e ölçmek, modern fizik laboratuvarlarının klasik deneylerinden biridir. <strong>Kuantum Mekaniği</strong>'nde soğurma bir geçiş olasılığı olarak hesaplanır: zamana bağlı pertürbasyon kuramı ve Fermi'nin altın kuralı eşiğin ve 'bir foton, bir elektron' kuralının nereden geldiğini gösterir; şaşırtıcı biçimde aynı hesap, ışığı klasik dalga alsan bile eşiği verir. <strong>Katıhal Fiziği</strong>'nde iş fonksiyonu Fermi düzeyi, bant yapısı ve yüzeydeki elektrik çift tabakasıyla anlatılır; sezyum atomundan elektron koparmak 3.89 eV isterken sezyum metalinin 1.95 eV ile yetinmesinin nedeni de orada açıklanır.",
      "Fotoelektrik olayın en güçlü torunu <strong>fotoemisyon spektroskopisidir</strong>. Bilinen enerjide X-ışını ya da morötesi fotonlar gönderip kopan elektronların enerjisini ölçersen Einstein'ın denklemi tersine çalışır ve elektronun bağlanma enerjisini verir: E<sub>k</sub> = hν − φ − E<sub>B</sub>. Kai Siegbahn yüksek çözünürlüklü elektron spektroskopisine katkısıyla 1981 Nobel Fizik Ödülü'nü paylaştı; bugün XPS bir yüzeyin hangi elementlerden yapıldığını söyler, açı çözümlü ARPES ise bir kristalin bant yapısını doğrudan ölçer. Aynı fikir <strong>fotoçoğaltıcı tüplerde</strong>, gece görüş cihazlarında ve iç fotoelektrik olay olarak fotodiyotlarda ve güneş hücrelerinde yaşar. Yarıiletkende eşik iş fonksiyonu değil bant aralığıdır: silisyumda 1.12 eV, yani yaklaşık 1100 nm."
    ],
    "topics": [
      "Modern Fizik: Compton saçılması ve de Broglie dalgaları",
      "Kuantum Mekaniği: zamana bağlı pertürbasyon ve Fermi'nin altın kuralı",
      "Katıhal Fiziği: Fermi düzeyi, bant yapısı ve iş fonksiyonu",
      "Fotoemisyon spektroskopisi: XPS, UPS, ARPES",
      "Fotodedektörler, fotoçoğaltıcılar ve güneş hücreleri",
      "Deney verisinde en küçük kareler ve hata analizi",
      "Attosaniye fiziği"
    ]
  },
  "quiz": [
    {
      "question": "Bir yüzeyin iş fonksiyonu 2 eV. Gelen foton 3,2 eV taşıyor. Akımı kesecek karşı gerilimin büyüklüğü kaç volttur?",
      "options": [
        "2 V",
        "3,2 V",
        "1,2 V",
        "5,2 V"
      ],
      "answer": 2,
      "explanation": "En büyük kinetik enerji 3,2 − 2 = 1,2 eV olur. Bu enerjiyi geri alan karşı gerilim 1,2 V’tur."
    },
    {
      "question": "620 nm ışık sodyuma foton başına yaklaşık 2,00 eV aktarıyor. Kopma işi 2,36 eV. Saniyedeki foton sayısı üç katına çıkarsa bu modelde ne görürsün?",
      "options": [
        "Enerji 6 eV’a çıkar.",
        "Elektron çıkışı yine olmaz.",
        "Her elektron 0,36 eV ile çıkar."
      ],
      "answer": 1,
      "explanation": "Foton başına enerji değişmedi. Eksik 0,36 eV’u ayrı elektronlara ulaşan diğer fotonlardan tamamlayamazsın."
    },
    {
      "question": "Gerçek bir fototüpte anot ile katot farklı metallerden yapılmış ve aralarında temas potansiyeli farkı var. Ölçülen V₀–f doğrusunda ne değişir?",
      "options": [
        "Eğim değişir, kesişim aynı kalır",
        "Kesişim kayar, eğim h/e olarak kalır",
        "Hem eğim hem kesişim değişir",
        "Hiçbir şey değişmez; temas potansiyeli yalnız akımın büyüklüğünü etkiler"
      ],
      "answer": 1,
      "explanation": "Temas potansiyeli her frekansta aynı sabit gerilimi ekler; doğruyu yukarı ya da aşağı öteler ama eğmez. Bu yüzden Planck sabiti güvenle ölçülür, iş fonksiyonu ise yanıltıcı olur: geciktirici modda kesişim anodun iş fonksiyonunu verir, eV₀ = hf − φ(anot). Sayfa bu etkiyi ihmal ettiği için kesişimden katodun φ'sini okursun."
    }
  ],
  "next": [
    {
      "href": "kara-cisim-isimasi.html",
      "title": "Kara Cisim Işıması",
      "why": "h'nin doğduğu yer: Planck 1900'de sıcak cisimlerin tayfını açıklamak için enerjiyi paketlere böldü; Einstein aynı paketi ışığın kendisine taşıdı."
    },
    {
      "href": "kuantum-mekanigi.html",
      "title": "Kuantum Çift Yarık",
      "why": "Ekrana tek tek düşen elektronlar nokta nokta birikip girişim saçakları çizer: tane ile dalganın aynı deneyde buluştuğu yer."
    },
    {
      "href": "periyodik-tablo.html",
      "title": "Periyodik Tablo Laboratuvarı",
      "why": "Tabloyu 1. iyonlaşma enerjisine göre renklendir: sezyum atomu 3.89 eV ister, sezyum metali 1.95 eV ile yetinir. Atomdan katıya geçince ne değiştiğini karşılaştır."
    },
    {
      "href": "atom-orbitalleri.html",
      "title": "Atom Orbitalleri: Hidrojen Benzeri Atomun Kesin Çözümü",
      "why": "Fotoemisyon spektroskopisinin ölçtüğü bağlanma enerjileri kabaca bu orbitallerin enerjileridir; neon deneyindeki 2s ve 2p de onlardandır. s, p ve d bulutlarını üç boyutta incele."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 3, 6.2 Photoelectric Effect",
      "url": "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
      "note": "Klasik fiziğin üç açmazı, Einstein denklemi, eşik frekansı ve çözümlü örnekler (İngilizce, açık ders kitabı). Tablosundaki iş fonksiyonları, ör. Na 2.46 eV, bu sayfadakilerden biraz farklıdır."
    },
    {
      "title": "NobelPrize.org · 1921 Nobel Fizik Ödülü, tören konuşması",
      "url": "https://www.nobelprize.org/prizes/physics/1921/ceremony-speech/",
      "note": "Svante Arrhenius'un 10 Aralık 1922 konuşması: Hertz'ten Lenard'a fotoelektrik olayın öyküsü, Millikan'ın sınaması ve Einstein'ın törende neden olmadığı. Ödül gerekçesi aynı bölümün 'Facts' sayfasında (İngilizce)."
    },
    {
      "title": "NobelPrize.org · Robert A. Millikan, Nobel konuşması (1924)",
      "url": "https://www.nobelprize.org/prizes/physics/1923/millikan/lecture/",
      "note": "'The Electron and the Light-Quant from the Experimental Point of View': e ve h ölçümleri Millikan'ın kendi anlatımıyla (İngilizce, PDF)."
    },
    {
      "title": "Wikipedia · Work function",
      "url": "https://en.wikipedia.org/wiki/Work_function",
      "note": "İş fonksiyonunun yüzeye ve kristal yüzüne bağlılığı, element tablosu ve geciktirici modda neden toplayıcı elektrodun φ'sinin ölçüldüğü (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Eşik üstü": {
      "at": 620,
      "question": "İki elektron yüzeyden ayrıldı. Sayaç ikiye çıktığı hâlde cetvelin eşiği geçen parçası neden uzamadı?",
      "description": "İki mor foton ulaştı. İkinci elektron hâlâ hareket ediyor. Her elektron için kalan enerji en çok 0,74 eV."
    },
    "Eşik altı": {
      "at": 620,
      "question": "İki fotonun toplam enerjisi kopma işini aşıyor. Hangi ayrıntı bu toplamı tek elektron için kullanamayacağını gösteriyor?",
      "description": "İki kırmızı foton iki ayrı noktaya ulaştı. Her birinin enerjisi eşiğin 0,36 eV altında ve elektron sayacı sıfırda."
    }
  },
  "reading": {
    "question": "Akım yoksa metalden hiç elektron çıkmamış mıdır?",
    "intro": "Bir fotoselde ışık metal bir levhaya düşüyor. Elektronlar ikinci levhaya varırsa akım ölçüyorsun. Gösterge sıfırda. Işığın rengini mi değiştirirsin, iki levha arasındaki gerilimi mi?",
    "lens": "Her paketin karşısındaki enerji işaretini beyaz eşikle karşılaştır. Yüzeyden çıkan noktaların sayısını ve her birine kalan enerjiyi ayrı oku.",
    "practice": "Çıkış ile varışı ayır",
    "takeaway": "Önce fotonun yüzeyden elektron çıkarıp çıkaramayacağını belirle. Sonra en hızlı elektronun karşı alanı aşacak enerjisi olup olmadığını sor. Akımın kesilmesi bu iki aşamadan birinde açıklanabilir."
  }
};
