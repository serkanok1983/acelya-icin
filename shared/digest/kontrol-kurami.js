window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kontrol-kurami"] = {
  "predict": "Sol ibre en yüksekte hangi değeri gösterecek? Hangi ibre 98 ile 102 arasına girip orada daha önce kalacak?",
  "transfer": {
    "prompt": "Hedef 50, kabul aralığı %2. İbre 3. saniyede 50, 4. saniyede 52, 5. saniyede 50,5 gösteriyor. Bu üç ölçümden yerleşme anını tam olarak çıkarabilir misin?",
    "answer": "Kabul aralığı 49 ile 51 arasındadır. İbre 4. saniyede aralığın dışına çıktığına göre 3. saniyede yerleşmemişti. Beşinci saniyede aralıkta olması da daha sonra dışarı çıkmayacağını kanıtlamaz."
  },
  "slug": "kontrol-kurami",
  "title": "Kontrol Kuramı: Kutuplar, Paylar ve PID",
  "field": "Mühendislik",
  "level": "Lisans",
  "minutes": 35,
  "tagline": "Bir ibre hedefe hemen varıyor, öteki yavaşça yaklaşıyor. İki ibrenin bıraktığı izlerden hangisinin önce durulduğunu bul.",
  "hook": "İki ibreye de 100’ü göstermelerini söyledin. Birincisi 100’den geçtiğinde ikincisi hâlâ geride. Birinciyi daha başarılı saymak için birkaç saniye erken davranmış olabilir misin?",
  "bigIdea": "Bir sistemin hedefi ilk kez yakaladığı an ile hedefe yakın kalmaya başladığı an farklı olabilir. Hız, aşım ve yerleşme süresini ayrı ölçtüğünde geri beslemenin neyi iyileştirdiğini görebilirsin.",
  "story": [
    "Bir müzik kaydını dinlemeye hazırlanıyorsun. Pikap tablası hızlanıp istediğin dönüş hızını buluyor. Tam o anda ibreye bakan biri her şeyin yolunda olduğunu söylüyor. Bir saniye sonra bakan ise ibrenin hedefin ötesine geçtiğini görüyor. İkisi de doğru bir gözlem yapmış olabilir.",
    "Tek bir fotoğraf yerine ibrenin ucuna bir kalem, altına da kayan bir kâğıt yerleştir. Kâğıtta biriken çizgi sana hem ilk geçişi hem de hareketin ne zaman durulduğunu gösterecek. Kadranın altındaki iki izi bu gözle oku.",
    "Şimdi hedefin çevresine dar bir şerit çiz. 100’ün iki yanına ikişer birim ayır. Kaydın sonundan başa doğru yürürsen çizginin şeridin dışında olduğu son anı bulabilirsin. Sahnede aynı hedefi ve doğal frekansı koruyup sol ibrenin sönüm oranını değiştiriyoruz."
  ],
  "core": [
    {
      "heading": "Hareketi belirleyen kutuplar",
      "body": "Sistem başlangıçta durgun olsun. Hedefi bir anda değiştirdiğinde aldığın cevaba basamak yanıtı denir. Doğrusal ve zamanla değişmeyen bir sistemde çıkışın Laplace dönüşümünü girişinkine bölerek transfer fonksiyonunu elde edersin. Sadeleştirilmiş paydanın kökleri kutuplardır. Kutupların gerçek kısmı hareketin ne kadar hızlı söndüğünü, sanal kısmı salınımın hızını belirler. Sahnede kazanç bir, doğal frekans saniyede bir radyandır.",
      "formula": "G(s) = Kω<sub>n</sub>²/(s² + 2ζω<sub>n</sub>s + ω<sub>n</sub>²),  s = −ζω<sub>n</sub> ± jω<sub>n</sub>√(1 − ζ²)",
      "formulaNote": "ζ sönüm oranı, ω<sub>n</sub> doğal frekans (rad/s); ζ < 1'de kutuplar karmaşık eşleniktir ve yanıt ω<sub>d</sub> = ω<sub>n</sub>√(1 − ζ²) ile salınır."
    },
    {
      "heading": "İlk tepe ve yerleşme süresi",
      "body": "Bir ibrenin son değerinin %10’undan %90’ına gelmesi yükselme süresidir. İlk tepeye kadar geçen süreyi ayrıca ölç. Tepenin son değeri yüzde kaç geçtiğine aşım deriz. Yerleşme için ibrenin %2’lik banda son kez girişine bak. Sıfırı olmayan, az sönümlü bu ikinci dereceden modelde aşım yalnız sönüm oranına bağlıdır. Yanıtı çevreleyen zarfın banda giriş zamanı, gerçek yerleşme süresine bir üst sınır verir.",
      "formula": "%OS = 100·e<sup>−πζ/√(1−ζ²)</sup> · t<sub>zarf</sub> = −ln(0,02·√(1 − ζ²))/(ζω<sub>n</sub>)",
      "formulaNote": "ζ = 0,5 iken aşım %16,30 olur. Doğal frekans 2 rad/s ise zarf 4,056 saniyede banda girer. Sık kullanılan 4/(ζω<sub>n</sub>) yaklaşımı 4 saniye verir. Sağ yarı düzlem sıfırı eklediğinde yanıt önce ters yöne gider."
    },
    {
      "heading": "Kazanç değişince kutupların yolu",
      "body": "Birim negatif geri beslemeli çevrimde kapalı çevrim kutupları 1 + K·G(s) = 0'ın kökleridir. K sıfırdan sonsuza giderken bu kökler açık çevrim kutuplarından çıkıp ya sıfırlara ya da asimptotlar boyunca sonsuza gider; çizilen yol <strong>kök yeridir</strong>. Birkaç kural yolu hesap yapmadan çizdirir: n − m dal sonsuza gider, asimptotlar tek bir merkezde buluşur ve eşit açılarla ayrılır; iki dalın gerçel eksenden ayrıldığı nokta dK/ds = 0 koşulundan çıkar. Kutupların sanal ekseni kestiği kazanç ise kök bulmadan Routh tablosundan okunur: ilk sütundaki işaret değişimi sayısı sağ yarı düzlemdeki kök sayısına eşittir, bir satırın sıfırlandığı K <strong>sınır kazancı</strong> K<sub>u</sub>'dur. Örneğin s³ + 3s² + 2s + K için s¹ satırı (6 − K)/3'tür: K<sub>u</sub> = 6, s² satırından 3s² + 6 = 0, yani ω = √2 rad/s.",
      "formula": "σ = (Σp − Σz)/(n − m),  açılar = (2k + 1)·180°/(n − m)",
      "formulaNote": "p kutuplar, z sıfırlar, n ve m sayıları. 1/[s(s + 1)(s + 2)] için merkez −1, açılar 60°, 180°, 300°."
    },
    {
      "heading": "Gecikme kararlılık payını nasıl etkiler?",
      "body": "Çevrimi s = jω boyunca incelemek kararlılığa başka bir kapıdan girer. Açık çevrim L(jω)'nın büyüklüğü 1 olduğu frekans <strong>kazanç kesişimi</strong> ω<sub>c</sub>'dir; orada faz −180°'den ne kadar yukarıdaysa o kadar <strong>faz payı</strong> vardır. Faz −180° olduğunda büyüklük 1'in ne kadar altındaysa o kadar <strong>kazanç payı</strong> vardır. Paylar açık çevrimi kararlı, tek kesişimli sistemlerde güvenilirdir; genel cevap <strong>Nyquist ölçütüdür</strong>: L(jω) eğrisinin −1 noktasını saat yönünde sarma sayısı N, açık çevrimdeki sağ yarı düzlem kutbu sayısı P ise kapalı çevrimde Z = N + P kararsız kutup vardır. Ölü zaman e<sup>−sT</sup> büyüklüğü değiştirmez, yalnız fazı ωT kadar düşürür; bu yüzden ω<sub>c</sub>'de faz payını sıfıra indiren gecikme doğrudan hesaplanır.",
      "formula": "Z = N + P,  T* = PM₀/ω<sub>c</sub>",
      "formulaNote": "PM₀ gecikmesiz faz payı (radyan). 1/[s(s + 1)(s + 2)], K = 1 için PM₀ = 53,411°, ω<sub>c</sub> = 0,44575 rad/s, T* = 2,0913 s."
    },
    {
      "heading": "Hata, birikim ve değişim hızı",
      "body": "Oransal terim hatayı şimdi düzeltir, ama tek başına kalıcı bir hata bırakır: düzeltme yapmak için hata gerekir. G(0) = 1 olan tesiste K<sub>p</sub> = 3 ile hata r/(1 + 3) = 0,25'te durur. İntegral terim geçmiş hataları biriktirir ve hata sıfır olmadan durulmaz; kalıcı hatayı yok eden odur. Türev terim eğilime bakar ve sönüm ekler; sayfada olduğu gibi hataya değil ölçülen çıkışa uygulanırsa hedef basamağında ani bir 'tekme' vermez. Gerçek eyleyicinin sınırı vardır: u doymada kaldıkça integral boşuna büyür ve hedef aşıldıktan sonra uzun süre geri itmeye devam eder. Buna <strong>integral şişmesi</strong> (windup) denir; doymadayken integrali durduran <strong>kenetleme</strong> bunun ilacıdır. Ziegler–Nichols tablosu yalnız K<sub>u</sub> ve T<sub>u</sub>'dan bir başlangıç ayarı verir; çeyrek sönüm hedeflediği için çoğu tesiste büyük aşma yapar.",
      "formula": "u = K<sub>p</sub>e + K<sub>i</sub>∫e dt − K<sub>d</sub>·dy/dt,  e<sub>∞</sub> = (r − G(0)d)/(1 + K<sub>p</sub>G(0))",
      "formulaNote": "İkinci formül yalnız P denetimi (K<sub>i</sub> = 0) içindir; d tesis girişine eklenen yük bozucusu. Ziegler–Nichols: K<sub>p</sub> = 0,6K<sub>u</sub>, T<sub>i</sub> = T<sub>u</sub>/2, T<sub>d</sub> = T<sub>u</sub>/8."
    }
  ],
  "lab": {
    "intro": "<a href='#pikap-hizi-atolyesi'>Fırça plağa değdiğinde hangi ayar 45 devri korur?</a> P ve PI ayarlarının hız kayıtlarını karşılaştır. Ardından sönüm oranını sabit tutup hız ölçeğini değiştir. Kazancı ve gecikmeyi ayrı ayrı artırınca ibreyi izle.",
    "experiments": [
      {
        "title": "Aşmayı yalnız açı belirler",
        "predict": "Doğal frekansı iki katına çıkarırsan ilk tepe yükselir mi, yoksa yalnızca zamanı mı değişir?",
        "do": "Transfer fonksiyonu bölümünde sönüm oranını 0,2 seç. Doğal frekansı önce 2, sonra 4 rad/s yap. Aşım, tepe zamanı ve yerleşmeyi karşılaştır.",
        "observe": "Aşım iki durumda da %52,66. İlk tepe 1,603 saniyeden yaklaşık 0,802 saniyeye, yerleşme 9,801 saniyeden 4,900 saniyeye iner.",
        "explain": "Sönüm oranı değişmediği için eğrinin biçimi korunur. Zaman ekseni yarıya sıkışır. Sağ yarı düzlem sıfırı örneğinde yeni bir terim eklenir ve bu basit karşılaştırmanın koşulları değişir."
      },
      {
        "title": "Sanal ekseni hangi kazanç geçer?",
        "predict": "Kazanç sınırına çok yaklaştığında hâlâ sönen bir yanıt görebilir misin?",
        "do": "Kök yeri bölümünde kazancı sınıra getir. K değerini ve kutupların gerçek kısmını oku. Sonra K = 10 yapıp sağdaki kutupları say.",
        "observe": "Kuramsal sınır 6. Sürgü yaklaşık 5,998’de kaldığı için iki kutup sanal eksenin hemen solunda. K = 10 olduğunda ikisi de sağda.",
        "explain": "Gerçek kısım çok küçük ve negatifse sönüm çok yavaştır. Kısa bir zaman penceresinde sabit genlikli görünen salınımı sınıra tam ulaşmış sayma."
      },
      {
        "title": "Gecikme faz payını yer, Nyquist sayar",
        "predict": "İki saniyelik bir gecikmeye biraz daha süre eklediğinde kararlılık değişebilir mi?",
        "do": "Bode bölümünde başlangıç modeliyle kritik gecikme ayarını seç. Önce T = 2,05 sonra T = 2,20 saniye için faz payını ve kararsız kutup sayısını oku.",
        "observe": "Kritik süre yaklaşık 2,0913 saniye. İlk ayarda faz payı 1,055°, ikincide −2,776°. İkinci ayarda iki kutup sağ yarı düzlemde.",
        "explain": "Saf gecikme genliği korurken fazı azaltır. Bu örnekte faz payının sıfıra indiği gecikmede iki kutup sanal ekseni geçip sağ yarı düzleme girer."
      },
      {
        "title": "Ziegler–Nichols ve şişen integral",
        "predict": "Hedef değişince daha az taşan ayar, dış etki sonrasında da en hızlı toparlanan olur mu?",
        "do": "PID bölümünde elle ayarı Ziegler–Nichols ayarıyla karşılaştır. Ardından doyma örneğinde integral kenetlemeyi açıp kapat.",
        "observe": "Aşım elle ayarda %2,43, diğerinde %52,20. Dış etki sonrasında toparlanma süreleri sırasıyla 10,16 ve 3,60 saniye. Doyma örneğinde kenetleme aşımı %55,69’dan %8,09’a indiriyor.",
        "explain": "Hedefi izleme ve bozucu etkiyi giderme farklı ölçütlerdir. Kumanda sınırdayken aynı yönde biriken integral, daha sonra gereksiz bir tepkiye yol açabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Hiç değmeden yerleşmek",
      "body": "Kritik sönümlü ibrenin ideal yanıtı 100’e aşağıdan yaklaşır. Sonlu sürede 100’e tam değmese de 98’i geçtiği andan itibaren kabul bandındadır."
    },
    {
      "title": "Bir gazete sayfasındaki devre",
      "body": "Harold Black'in anlattığına göre negatif geri besleme fikri 1927'de New Jersey'den New York'a giden vapurda aklına geldi; devreyi ve denklemleri elindeki New York Times sayfasına çizdi. Buluş daha sonra 'Wave Translation System' adlı ABD patenti oldu."
    },
    {
      "title": "Birinci ile ikinci",
      "body": "1854 Cambridge matematik sınavında Routh birinci, Maxwell ikinci oldu; Smith Ödülü ilk kez ikisine birlikte verildi. Maxwell 1868'de regülatörlerin kararlılık sorusunu sordu, Routh 1877'de Adams Ödülü'nü getiren incelemesinde genel cevabını verdi. Routh ayrıca efsanevi bir hocaydı: MacTutor'a göre 1862'den başlayarak yirmi iki yıl boyunca her yıl sınavın birincisi onun öğrencisiydi."
    }
  ],
  "worked": {
    "title": "Sınır kazancı, faz payı ve kritik gecikme",
    "prompt": "Birim negatif geri beslemeli bir sistemde açık çevrim fonksiyonu L(s) = K/[s(s + 1)(s + 2)]. Hangi pozitif kazançlarda kapalı çevrim kararlıdır? K = 1 için kazanç payını, faz payını ve kritik gecikmeyi hesapla.",
    "steps": [
      "Karakteristik polinom s³ + 3s² + 2s + K olur. Routh tablosunun ilk sütununda 1, 3, (6 − K)/3 ve K bulunur. Hepsinin pozitif olması için 0 &lt; K &lt; 6 gerekir.",
      "Sınırda K = 6 yaz. Polinom (s + 3)(s² + 2) olur. İki kök ±j√2 olduğundan sönmeyen salınımın açısal frekansı √2 rad/s. K = 1 iken sınıra ulaşmak için altı kat kazanç gerekir. Desibel cinsinden 20 log₁₀ 6 ≈ 15,56 dB.",
      "K = 1 için genliğin 1 olduğu frekansı bul. ω²(ω² + 1)(ω² + 4) = 1 denkleminin pozitif kökü yaklaşık 0,44575 rad/s.",
      "Faz payı 90° − arctan(0,44575) − arctan(0,222875) ≈ 53,41°. Radyana çevirince 0,9322 bulursun. Fazı bu kadar azaltan gecikme T = 0,9322 / 0,44575 ≈ 2,09 saniyedir.",
      "Bode bölümünde kritik gecikmenin hemen altını ve üstünü dene. Faz payının işaretini, ardından sağ yarı düzlemdeki kutup sayısını kontrol et."
    ],
    "result": "Sınır kazancı 6, sınırdaki açısal frekans √2 ≈ 1,414 rad/s’dir. K = 1 için kazanç payı 6 kat, faz payı 53,41° ve kritik gecikme yaklaşık 2,09 saniyedir. Gecikme kazancın genliğini değiştirmeden fazı geriye kaydırabilir. Bu yüzden yalnız kazanç payını okumak burada salınım eşiğini belirlemeye yetmez."
  },
  "misconceptions": [
    {
      "myth": "Hedefe ilk dokunan ibre önce yerleşir.",
      "truth": "Sönüm oranı 0,26 iken sol ibre önce 100’e ulaşıyor ama 142,9’a kadar gidiyor. Sağ ibre banda daha önce yerleşiyor."
    },
    {
      "myth": "Hızlı sistem daha çok aşar.",
      "truth": "İkinci mertebede aşma yalnız ζ'ya bağlıdır. ω<sub>n</sub>'yi iki katına çıkarmak tepe ve yerleşme sürelerini yarıya indirir, aşma aynı kalır: kutuplar aynı ışın üzerinde orijinden uzaklaşır."
    },
    {
      "myth": "Kazanç payı 1'in altındaysa (negatif dB) çevrim kesinlikle kararsızdır.",
      "truth": "Bu yorum açık çevrimi kararlı sistemler içindir. (s + 1)/[s(s − 1)(s + 4)] tesisinde K = 10'da GM = 0,600 (−4,44 dB) ama Nyquist sayımı N = −1, P = 1, Z = 0 verir: çevrim kararlıdır ve bu tesis ancak K > 6'da kararlı olur."
    },
    {
      "myth": "Sağ yarı düzlemdeki sıfır sistemi kararsız yapar.",
      "truth": "Kararlılığı kutuplar belirler; sıfırlar yalnız yanıtın biçimini değiştirir. Sağ yarı düzlem sıfırı kararlı bir sistemde ters yanıt verir: sayfadaki örnekte çıkış önce son değerinin %75,22'si kadar aşağı iner, sonra hedefe döner. Böyle bir sistem, ilk tepkiye bakıp sert düzelten bir denetleyiciyi yanıltır."
    }
  ],
  "glossary": [
    {
      "term": "Transfer fonksiyonu G(s)",
      "definition": "Başlangıçta durgun doğrusal bir sistemde çıkışın Laplace dönüşümünün girişinkine oranı."
    },
    {
      "term": "Kutup",
      "definition": "Transfer fonksiyonunun paydasının kökü; yanıta e<sup>pt</sup> biçiminde bir terim katar ve kararlılığı belirler."
    },
    {
      "term": "Sönüm oranı ζ",
      "definition": "İkinci mertebe sistemde salınımın ne kadar çabuk söndüğünü gösteren boyutsuz sayı; kutupların negatif gerçel eksenle yaptığı açının kosinüsü."
    },
    {
      "term": "Sınır kazancı K<sub>u</sub>",
      "definition": "Kapalı çevrim kutuplarının sanal ekseni kestiği, çevrimin sönmeyen salınım yaptığı kazanç."
    },
    {
      "term": "Faz payı",
      "definition": "Kazanç kesişim frekansında açık çevrim fazının −180°'den uzaklığı; çevrimin ne kadar ek gecikmeye dayanacağını söyler."
    },
    {
      "term": "Kazanç payı",
      "definition": "Faz −180° olduğu frekansta kazancın kaç kat artırılabileceği; çoğunlukla dB ile verilir."
    },
    {
      "term": "Nyquist ölçütü",
      "definition": "Açık çevrim frekans yanıtının −1 noktasını sarma sayısından kapalı çevrimin kararsız kutup sayısını veren kural, Z = N + P."
    },
    {
      "term": "İntegral şişmesi (windup)",
      "definition": "Eyleyici doymadayken integral terimin büyümeyi sürdürmesi ve hedef aşıldıktan sonra uzun süre ters düzeltmeyi geciktirmesi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın konusu elektrik, makine, uzay, kimya ve mekatronik mühendisliği bölümlerinde lisansın ikinci yarısında okutulan <strong>Otomatik Kontrol</strong> (Denetim Sistemleri) dersinin ta kendisidir. Öncesinde <strong>Diferansiyel Denklemler</strong> ve <strong>Sinyaller ve Sistemler</strong> derslerinde Laplace dönüşümü, kısmi kesirler ve frekans yanıtı öğrenilir; kontrol dersi bunları tasarıma çevirir: kök yeriyle kazanç seçmek, Bode çiziminde öncül-artçıl kompanzatör kurmak, Nyquist ile kararlılığı kanıtlamak. Sayfanın her sekmesi bu dersin bir ödev türüne karşılık gelir.",
      "Sonraki adım <strong>durum uzayıdır</strong>: sistem tek bir kesir yerine ẋ = Ax + Bu biçiminde yazılır, kutuplar A matrisinin özdeğerleri olur ve çok girişli, çok çıkışlı sistemler aynı dille ele alınır. Oradan denetlenebilirlik ve gözlenebilirlik, kutup yerleştirme, Kalman süzgeci ve LQR gibi en iyi denetim yöntemleri; bilgisayarla denetimde z dönüşümü ve örnekleme; belirsiz modellere karşı dayanıklı (robust) kontrol ve öngörülü denetim (MPC) gelir. Hepsinin altında bu sayfadaki soru yatar: kutuplar nerede ve onları ne kadar itebiliriz?"
    ],
    "topics": [
      "Laplace dönüşümü",
      "Kök yeri tasarımı",
      "Öncül-artçıl kompanzatör",
      "Durum uzayı ve özdeğerler",
      "Sayısal kontrol ve z dönüşümü",
      "LQR ve Kalman süzgeci",
      "Dayanıklı kontrol"
    ]
  },
  "quiz": [
    {
      "question": "Hedefi 100 olan bir gösterge ilk tepesinde 104,6’ya çıkıyor. Bu tepede aşım kaçtır?",
      "options": [
        "%2",
        "%4,6",
        "%46",
        "%104,6"
      ],
      "answer": 1,
      "explanation": "Hedefin üzerindeki miktarı hedefe böl. (104,6 − 100) / 100 = 0,046. Bu da %4,6 eder."
    },
    {
      "question": "Bir çevrimin faz payı 53,4°, kazanç kesişimi ω<sub>c</sub> = 0,446 rad/s. Çevrime 1 s ölü zaman eklenirse faz payı yaklaşık kaç olur?",
      "options": [
        "Değişmez, çünkü gecikme büyüklüğü değiştirmez",
        "Yaklaşık 52,4°",
        "Yaklaşık 28°",
        "Sıfırın altına iner"
      ],
      "answer": 2,
      "explanation": "Gecikme ω<sub>c</sub>'yi değiştirmez ama orada fazı ω<sub>c</sub>T = 0,446 rad ≈ 25,5° düşürür: 53,4° − 25,5° ≈ 28°. Faz payını sıfıra indiren gecikme 0,932 rad / 0,446 rad/s ≈ 2,09 s'dir; Bode sekmesinde 1/[s(s + 1)(s + 2)], K = 1 ile dene."
    },
    {
      "question": "1/(s + 1)³ tesisini yalnız P ile denetliyorsun; K<sub>p</sub> = 3'te kalıcı hata 0,25. Hatayı 0,05'e indirmenin yolu nedir?",
      "options": [
        "K<sub>p</sub>'yi 19'a çıkarmak yeter",
        "K<sub>p</sub>'yi 6'ya çıkarmak yeter",
        "Bu tesiste P ile olmaz; gereken K<sub>p</sub> = 19 sınır kazancı 8'in üstünde, integral terim eklenmeli",
        "Türev terimi eklemek kalıcı hatayı sıfırlar"
      ],
      "answer": 2,
      "explanation": "e<sub>∞</sub> = 1/(1 + K<sub>p</sub>) = 0,05 için K<sub>p</sub> = 19 gerekir. Ama (s + 1)³'ün fazı ω = √3'te −180°'dir ve orada |G| = 1/8: K<sub>p</sub> > 8'de çevrim kararsızdır. Kalıcı hatayı kararlılığı bozmadan sıfırlayan integral terimdir; türev terim s = 0'da sıfır olduğundan kalıcı hataya dokunmaz."
    }
  ],
  "next": [
    {
      "href": "homeostaz-ve-geri-besleme.html",
      "title": "Homeostaz ve Geri Besleme: Döngü, Glukoz–İnsülin, Isı ve İki Durumluluk",
      "why": "Bir geri besleme döngüsünün canlılarda iç dengeyi korurken gecikme ve aşım sorunlarıyla nasıl karşılaştığına bak."
    },
    {
      "href": "mekatronik-muhendisligi.html",
      "title": "Mekatronik Mühendisliği Laboratuvarı",
      "why": "Buradaki DC motor modelinin kaynağı: motorun kendi fiziği, enkoderle ölçüm ve örneklenmiş, ayrık bir PID ile servo konumlama."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Transfer fonksiyonunun arkasındaki denklemler: doğrusal sistemlerde özdeğerler ve faz portresi, ikinci mertebe sönüm ve rezonans."
    },
    {
      "href": "karmasik-sayilar.html",
      "title": "Karmaşık Sayılar: Düzlemde Döndürme ve Büyütme",
      "why": "s düzlemini ve L(jω)'yı okumak için gereken geometri: karmaşık çarpmada açılar toplanır, uzunluklar çarpılır; Bode'nin fazı ve büyüklüğü tam budur."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · 16.06 Principles of Automatic Control",
      "url": "https://ocw.mit.edu/courses/16-06-principles-of-automatic-control-fall-2012/",
      "note": "Lisans otomatik kontrol dersi: geri besleme, zaman ve frekans uzayında başarım ölçüleri, kök yeri, Nyquist ölçütü ve durum uzayı (İngilizce)."
    },
    {
      "title": "Wikipedia · Proportional–integral–derivative controller",
      "url": "https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller",
      "note": "PID'nin tarihçesi: merkezkaç regülatörü, Maxwell 1868, Sperry 1911, Minorsky 1922 ve USS New Mexico denemeleri; ayar yöntemleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Ziegler–Nichols method",
      "url": "https://en.wikipedia.org/wiki/Ziegler%E2%80%93Nichols_method",
      "note": "Ziegler ve Nichols'ın 1942 tablosu, çeyrek sönüm hedefi ve yöntemin sert ayar ile aşma eğilimi (İngilizce)."
    },
    {
      "title": "MacTutor · Edward John Routh",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Routh/",
      "note": "Routh'un Maxwell ile 1854 sınavı, Adams Ödülü'nü kazanan kararlılık incelemesi ve hocalığı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "0,26": {
      "at": 375,
      "question": "Soldaki ibre hedefi daha önce geçti. Altıncı saniyede hangi ibre 98 ile 102 arasında? Çizgilerdeki hangi ayrıntı bunu açıklıyor?",
      "description": "Altı saniyede sol ibre 84,1 ve sağ ibre 98,3 gösteriyor. Sol ibrenin ilk tepesi 142,9."
    },
    "0,70": {
      "at": 375,
      "question": "İbreler altıncı saniyede birbirine yaklaştı. İkisinin de bantta olmasına rağmen hangisinin önceden hedefi aştığını nasıl anlarsın?",
      "description": "Altı saniyede sol ibre yaklaşık 102, sağ ibre 98,3 gösteriyor. Sol ibrenin ilk tepesi 104,6."
    }
  }
};
