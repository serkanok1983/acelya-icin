window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["salgin-modelleri-sir"] = {
  "slug": "salgin-modelleri-sir",
  "title": "Salgın Modelleri: Üç Kutu, İki Hız, Bir Eşik",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "On iki kaydı izle. Anlık sayım ile birikimli toplamı ayır, okunamayan satırlar için alt ve üst sınır bul.",
  "hook": "Eksik bir kayıt toplamı değiştirir mi? On iki simge bir sınıf kütüğündeki on iki satırı gösteriyor. Son satırların birinde mürekkep dağılmış. Sınıfın mevcudu ile durumunu okuyabildiğin kişi sayısını ayrı ayrı yaz.",
  "predict": "Son karede R kutusunda olduğunu kesin olarak bildiğin kaç kişi var? Eksik kayıt varsa bu sayının üst sınırı kaç olur?",
  "transfer": {
    "prompt": "Bir müzede 30 biletin 17’si tam, 9’u indirimli. Kalanların türü okunmuyor. Bir görevli indirimli bilet oranı %30 diyor. Bu sayı nasıl yorumlanmalı?",
    "answer": "9/30 = %30 doğrulanmış alt sınırdır. Dört belirsiz biletin tamamı indirimli çıkarsa oran 13/30’a, yaklaşık %43,3’e ulaşır."
  },
  "bigIdea": "SIR modelindeki üç kutu aynı anda birbirini dışlar. Kapalı bir grupta birinden eksilen kişi ötekine eklenir. Okunamayan kayıt, bilgimizdeki bir eksiktir. Gruptan kimse ayrılmış olmaz.",
  "story": [
    "Bir salgını sayılarla düşünmenin tarihi, sayıların kendisinden eskidir. Daniel Bernoulli 1760'ta Paris Bilimler Akademisi'ne sunduğu ve 1766'da basılan çalışmasında, çiçek hastalığına karşı o dönemin inokülasyon uygulamasını tartışmak için bir yaşam tablosunu diferansiyel denklemlerle işledi: hastalık bütünüyle ortadan kalksaydı doğumdaki yaşam beklentisinin yaklaşık 26 yıl 7 aydan 29 yıl 9 aya çıkacağını hesapladı. Bir buçuk yüzyıl sonra, sıtma üzerine çalışmalarıyla 1902 Nobel Fizyoloji ya da Tıp Ödülü'nü alan Ronald Ross, bulaşmayı denklemlere dökmeye girişti: 1908'de Mauritius raporunda başlattığı modelleri <em>The Prevention of Malaria</em> kitabında (1910; ikinci baskı 1911) geliştirdi, 1916–1917'de Royal Society'de yayımladığı \"a priori patometri\" makalelerinde genelleştirdi. Bu çalışmaların bir kısmını matematikçi Hilda Hudson'la birlikte yaptı.",
    "Bugünkü SIR modelinin adı iki İskoç'la anılır. Anderson Gray McKendrick bir askerî hekimdi: Hint Tıp Hizmeti'nde çalıştı, 1914–1920 arasında Kasauli'deki Pasteur Enstitüsü'nü yönetti, sonra Edinburgh'daki Kraliyet Hekimler Koleji laboratuvarının başına geçti. William Ogilvy Kermack ise bir kimyacıydı; 2 Haziran 1924 akşamı laboratuvarında patlayan bir deneyin yakıcı alkalisi gözlerine sıçradı ve görme yetisini yitirdi. Laboratuvarda birlikte geliştirdikleri kuram 1927'de <em>Proceedings of the Royal Society A</em>'nın 115. cildinde (s. 700–721) \"A contribution to the mathematical theory of epidemics\" başlığıyla çıktı; aynı başlıklı beş makalelik dizinin ilkiydi. Makale aslında bulaştırıcılığın ve iyileşmenin enfeksiyon yaşıyla değişebildiği genel bir model kurar; bugünkü sabit hızlı SIR onun en basit özel durumudur. Salgının büyümesi için gereken <strong>eşik koşulu</strong> burada ilk kez açıkça görünüyordu.",
    "Deterministik denklemler ortalamayı anlatır, ama küçük sayılarda şans hüküm sürer. 1950'lerde Maurice Bartlett salgın modellerine stokastik süreç yöntemlerini taşıdı; David Kendall 1950'de basit bir doğum-ölüm sürecini olay olay yapay olarak gerçekleştirdi. Daniel Gillespie'nin 1976 ve 1977'de kimyasal tepkime ağları için yayımladığı kesin benzetim yöntemi, bu sayfanın 3. sekmesinde salgın olaylarını tek tek üretir. 2001'de Romualdo Pastor-Satorras ve Alessandro Vespignani, internetteki bilgisayar virüsü verilerinden yola çıkarak, yeniden enfekte olmaya izin veren SIS modelinde ölçeksiz ağların salgın eşiğinin ortadan kalkabildiğini gösterdi; 2002'de Mark Newman ağ üzerindeki SIR modelinin geniş bir sınıfını bağ süzülmesi problemi olarak kesin çözdü. 4. sekmedeki ağ kuramı onun formülleridir."
  ],
  "core": [
    {
      "heading": "Önce tek bir kişiyi izle",
      "body": "S, I ve R üç ayrı durumu gösterir. Bu basit modelde kişi önce duyarlı, sonra enfeksiyonu geçiriyor, ardından iyileşmiş olabilir. Aynı kişinin geçmişinde üç renk görsen de tek bir andaki toplamda ona bir yer ayırırsın.",
      "formula": "dS/dt = −βSI/N,  dI/dt = βSI/N − γI,  dR/dt = γI",
      "formulaNote": "Üç denklemin toplamı sıfırdır: S + I + R = N sabit kalır. R₀ = β/γ boyutsuzdur; β ve γ ikisi de gün başına hızdır.",
      "advancedFormula": true,
      "more": "Üç kutu, iki hız",
      "further": [
        "Nüfusu üçe böl: <strong>duyarlı</strong> S, <strong>enfekte</strong> (bulaştırıcı) I ve <strong>iyileşmiş ya da bağışık</strong> R. Bir duyarlı ile bir enfektenin karşılaşma sıklığı S·I/N ile orantılıdır; β bu karşılaşmalardan doğan bulaşma hızıdır. Her enfekte γ hızıyla iyileşir, yani ortalama 1/γ gün bulaştırıcı kalır. Varsayımlar ağırdır ve sayfa her sekmede onları yazar: herkes herkesle eşit olasılıkla karışır (<strong>homojen karışım</strong>), β ve γ sabittir, doğum, ölüm ve göç yoktur, iyileşen bir daha hastalanmaz. Bu varsayımlar altında bir enfekte, hepsi duyarlı bir nüfusta, bulaştırıcı kaldığı 1/γ gün boyunca günde β kişiye bulaştırır: toplamda R₀ = β/γ."
      ]
    },
    {
      "heading": "Tepe bir denge anıdır",
      "body": "Bir kutudan aynı anda üç işaret çıkıp üç işaret girerse içindeki sayı değişmez. Orta eğrinin tepesinde anlık giriş ve çıkış hızları eşitlenebilir. Bu sırada iki akış da sürebilir.",
      "formula": "I<sub>max</sub>/N = 1 − (1 + ln R₀)/R₀",
      "formulaNote": "R₀ = 3 için 1 − (1 + 1,0986)/3 ≈ 0,3005: nüfusun yüzde otuzu aynı anda enfektedir. Sayfa 30 050 kişi ölçer; kuram kartı tohumları da hesaba katan biçimle (1 yerine s₀ + i₀, ln R₀ yerine ln R₀s₀) aynı sayıyı verir.",
      "advancedFormula": true,
      "more": "Eşik ve zirve: R_t'nin 1'i kestiği an",
      "further": [
        "İkinci denklemi γI parantezine al: dI/dt = γI(R₀S/N − 1). Parantezdeki R₀S/N, o anki <strong>etkin üreme sayısı</strong> R<sub>t</sub>'dir. Başta S ≈ N olduğundan, R₀ > 1 ise I üstel büyür, büyüme hızı r = γ(R₀ − 1)'dir; R₀ < 1 ise baştan azalır. Bu, <strong>eşik teoremi</strong>nin özüdür. Salgın büyüdükçe S azalır, R<sub>t</sub> düşer ve tam 1'e indiği anda dI/dt = 0 olur: zirve, duyarlı oran 1/R₀'a düştüğünde gelir. Zirvenin yüksekliği de kapalı biçimde bulunur: dI/dS = −1 + N/(R₀S) integrallenince I + S − (N/R₀)·ln S niceliğinin salgın boyunca korunduğu görülür. Bunu başlangıç ile zirve arasında eşitlersen, I₀ küçükken aşağıdaki formül çıkar."
      ]
    },
    {
      "heading": "Geçenleri ve kalanları ayır",
      "body": "Otobüste şu anda beş kişi olabilir. Yolculuk boyunca binmiş olanların sayısı daha büyük olabilir. Benzer biçimde I kutusunun en büyük değeri ile o kutudan geçmiş toplam kişi sayısı ayrı soruları yanıtlar.",
      "formula": "z = 1 − e<sup>−R₀z</sup>",
      "formulaNote": "I₀ → 0 sınırı. Kökü Lambert W fonksiyonuyla da yazılabilir; sayfa ikiye bölme yöntemiyle çözer. R₀ ≤ 1 iken tek çözüm z = 0'dır.",
      "advancedFormula": true,
      "more": "Son büyüklük, eşik ve aşma",
      "further": [
        "S ile R'nin oranını böl: dS/dR = −R₀S/N. Bunu integrallersen S = S₀·e<sup>−R₀R/N</sup> bulunur. Salgın bittiğinde I = 0, R = N − S∞ olur ve hiç enfekte olmuş oran z için aşağıdaki aşkın denklem kalır; zaman bu denklemde yoktur. R₀ = 3 için z ≈ 0,9405. Modeldeki <strong>sürü bağışıklığı eşiği</strong> 1 − 1/R₀'dır: duyarlı olmayanların oranı (bağışıklar ve o an enfekte olanlar) bunu aşınca R<sub>t</sub> 1'in altına iner. Bu, varsayımları yazılmış bir modelin eşiğidir; salgının durduğu yer değil, zirvenin geldiği yerdir. O anda hâlâ çok sayıda enfekte vardır ve onların zincirleri eşiğin ötesine taşar. Bu fazlalığa <strong>aşma</strong> denir: R₀ = 3'te eşik % 66,7, son büyüklük % 94,0; aradaki 27 puan zirveden sonra gelir. Salgın başlamadan bağışıklanan bir p oranı içinse eşik, aşı etkinliği e ile p<sub>c</sub> = (1 − 1/R₀)/e olur. <strong>Hep ya da hiç</strong> modelinde aşılıların e kesri tam korunur; <strong>sızdıran</strong> modelde her aşılı 1 − e oranında duyarlı kalır. Başlangıçtaki R<sub>etkin</sub> ikisinde de R₀(1 − pe)'dir, son büyüklük ise farklıdır."
      ]
    },
    {
      "heading": "Tek bir çizginin sınırı",
      "body": "Birçok kurgusal kaydı üst üste çizdiğinde her biri farklı bir yol izleyebilir. Ortalama çizgi bütün bu yolların ortak bir özetidir. Tek bir kaydın o çizginin üstünden geçmesini beklemek gerekmez.",
      "formula": "P(sönme) = (1/R₀)<sup>I₀</sup>,  R₀ > 1",
      "formulaNote": "Üstel bulaştırıcılık süresinde her vakanın yavru sayısı geometrik dağılımlıdır. R₀ < 1 iken zincirler hep söner ve ortalama toplam büyüklük I₀/(1 − R₀)'dır.",
      "advancedFormula": true,
      "more": "Şans: neden her tohum salgın başlatmaz?",
      "further": [
        "Salgının başında enfekteler azdır ve duyarlılar tükenmemiştir; her vaka bağımsız bir <strong>dallanma süreci</strong> başlatır. Tek bir enfekteyi izle: önündeki olay ya bir bulaşmadır (hızı β) ya da iyileşme (hızı γ). Bulaşma olasılığı β/(β+γ) = R₀/(R₀+1)'dir; bulaşırsa ortada iki bağımsız zincir olur. Zincirin sönme olasılığı q, öyleyse q = 1/(R₀+1) + R₀/(R₀+1)·q² denklemini sağlar. Kökleri q = 1 ve q = 1/R₀'dır; R₀ > 1 iken anlamlı olan küçüğüdür. I₀ tohumun hepsinin sönmesi için (1/R₀)<sup>I₀</sup> gerekir. Sonuç olarak son büyüklük dağılımı <strong>iki tepeli</strong>dir: koşuların bir kısmı birkaç kişide kalır, geri kalanı deterministik son büyüklüğün çevresinde, 1/√N ile daralan bir genişlikle toplanır."
      ]
    },
    {
      "heading": "Yeni bir kutu eklersen",
      "body": "Bir modelin durumlarını daha ince ayırabilirsin. Tek bir kutuyu ikiye böldüğünde yeni iki sayının toplamı eski sayıyı vermeli. Bu denetim, aynı kişiyi iki başlıkta birden saydığını fark etmene yardım eder.",
      "formula": "r<sub>SEIR</sub> = [−(σ+γ) + √((σ−γ)² + 4σβ)]/2,  R₀<sub>ağ</sub> = T(⟨k²⟩ − ⟨k⟩)/⟨k⟩",
      "formulaNote": "β = 0,3, γ = 0,1, σ = 0,2 için r = 0,1000 /gün, SIR'de 0,2000 /gün. Ağ formülü Newman'ın (2002) bağ süzülmesi çözümünden gelir.",
      "advancedFormula": true,
      "more": "Zamanlama, bağışıklık kaybı ve temas ağı",
      "further": [
        "<strong>SEIR</strong>: enfekte olan önce ortalama 1/σ gün bulaştırmayan bir E kutusunda bekler. Her vaka yine ortalama β/γ kişiye bulaştırır, yalnız daha geç; bu yüzden büyüme hızı aşağıdaki formüle iner, zirve gecikir ve alçalır, ama son büyüklük denklemi değişmez. <strong>SIRS</strong>: bağışıklık ortalama 1/ω gün sürünce enfeksiyon kalıcı (endemik) olur ve sistem sönümlü dalgalarla S* = N/R₀ dengesine oturur; S*, ω'dan bağımsızdır, I* = N(1 − 1/R₀)·ω/(ω+γ) ise ona bağlıdır. <strong>Temas ağı</strong>: homojen karışım yerine sabit komşular olursa iki düzeltme gelir. Bir kişi bir komşusuna en çok bir kez bulaştırır (olasılık T = τ/(τ+γ)) ve bir kenardan enfekte olan kişi ortalamadan çok temaslıdır: yeni vakanın kullanabileceği komşu sayısı ⟨k⟩ değil ⟨k²⟩/⟨k⟩ − 1'dir. Aynı ortalama temasta derece dağılımı genişledikçe ağda R₀ büyür."
      ]
    }
  ],
  "lab": {
    "intro": "Kurgusal grafikleri birer sayım tablosu gibi oku. Bir sütunu başka bir sütunla toplarken önce aynı kişiyi iki kez sayıp saymadığını sor.",
    "experiments": [
      {
        "title": "Aynı anda üç sayı",
        "predict": "Çizgiler yer değiştirirken üç kutunun toplamı oynar mı?",
        "do": "İlk çizimde tek bir an seç. Üç eğrinin o andaki paylarını topla.",
        "observe": "Her anda üç payın toplamı yuvarlama dışında %100 kalır.",
        "explain": "Bir kutunun kaybı diğerinin kazancıdır. Kapalı modelde ek bir giriş yoktur.",
        "id": "deney-esigin-iki-yani"
      },
      {
        "title": "Tepe ile sonu ayır",
        "predict": "Orta eğrinin en yüksek olduğu an son sayım mıdır?",
        "do": "Aynı grafikte orta eğrinin tepesinden sonraki iki anı karşılaştır.",
        "observe": "Tepe geride kalırken son kutunun payı artmayı sürdürebilir.",
        "explain": "Orta kutudan çıkış sürerken son kutuya yeni kayıt eklenir.",
        "id": "deney-esik-nerede-salgin-nerede-durur"
      },
      {
        "title": "Yüzdelerin paydası",
        "predict": "Bir alt grubun yarısı bütün grubun yarısı kadar mı yer tutar?",
        "do": "İkinci bölümdeki oranların başlıklarını oku. Her oranın paydasını yaz.",
        "observe": "Alt grup bütünün %40’ıysa onun yarısı bütünde %20 yer tutar.",
        "explain": "Bir parçanın payını bütüne çevirmek için iki oranı çarparsın.",
        "id": "deney-ayni-esik-farkli-asi-modeli"
      },
      {
        "title": "Ortalama bir kişi midir?",
        "predict": "Tek tek sayılar tamken ortalama kesirli olabilir mi?",
        "do": "Rastgele örneklerin olduğu bölümde tek bir çizgiyle toplu özeti ayır.",
        "observe": "İki ayrı sayımda 2 ve 3 görülürse ortalama 2,5 olur.",
        "explain": "Ortalama iki kaydı özetler. Hiçbir kayıtta yarım kişi bulunmaz.",
        "id": "deney-sans-zamanlama-ve-ag-yapisi"
      }
    ]
  },
  "wow": [
    {
      "title": "Kör bir kimyacının denklemi",
      "body": "William Ogilvy Kermack, 2 Haziran 1924'te laboratuvarında patlayan bir deneyde görme yetisini yitirdi. Üç yıl sonra McKendrick'le birlikte, bugün her salgın modeli dersinin başladığı makaleyi yayımladı (Proc. R. Soc. A 115, 700–721, 1927)."
    },
    {
      "title": "Eşiği olmayan ağlar",
      "body": "Homojen karışımda ya da dar derece dağılımlı bir ağda, bulaşma belirli bir eşiğin altındaysa salgın büyümez. Pastor-Satorras ve Vespignani 2001'de, internetteki bilgisayar virüsü verilerinden yola çıkarak, SIS modelinde ölçeksiz ağların bu eşiği kaybedebildiğini gösterdi. SIR için aynı sonuç Newman'ın formülünden okunur: ⟨k²⟩ ağ büyüdükçe sınırsız artarsa, ağdaki R₀ = T(⟨k²⟩ − ⟨k⟩)/⟨k⟩ sıfırdan büyük her T için sonunda 1'i aşar."
    },
    {
      "title": "\"Sürü bağışıklığı\" bir veteriner terimiydi",
      "body": "Terimi ilk kez 1894'te ABD'li veteriner bilim insanı Daniel Elmer Salmon kullandı. Eşiği hesaplayan kuram ise 1970'lerde gelişti. Bu kuramda eşik, toplam enfekte oranının sınırı değildir: salgın boyunca enfekte olanların toplamı eşiği aşabilir, aşma dediğimiz şey tam budur."
    }
  ],
  "worked": {
    "title": "İki kaydın üzeri kapalı",
    "prompt": "Kapalı grupta 20 kişi var. Okunabilen satırlarda 9 S, 3 I ve 6 R görüyorsun. R sayısı kesin olarak bulunur mu?",
    "steps": [
      "9 + 3 + 6 = 18 satır okunuyor. Bilinmeyen 20 − 18 = 2 satır var.",
      "İki satır da başka bir kutudaysa R sayısı 6 kalır.",
      "İkisi de R ise 6 + 2 = 8 olur. Yalnız biri R ise 7 olur."
    ],
    "result": "R için 6 ile 8 arasındaki üç tam sayı da mümkün. Toplamı bilmek tek başına bu seçenekleri ayıramaz."
  },
  "misconceptions": [
    {
      "myth": "Salgın, sürü bağışıklığı eşiğine ulaşınca durur.",
      "truth": "Eşik zirvenin geldiği yerdir, salgının bittiği yer değil. Zirvede R<sub>t</sub> = 1 olur ama o anda çok sayıda enfekte vardır ve zincirleri sürer. 02 sekmesinde hiç bağışık yokken zirveye dek 66,65 %, zirveden sonra 27,39 % enfekte olur."
    },
    {
      "myth": "R₀ = 2 ise her vaka mutlaka iki kişiye bulaştırır.",
      "truth": "R₀ bir ortalamadır. Üstel bulaştırıcılık süresinde bir vakanın bulaştırdığı sayı geometrik dağılımlıdır; en olası değer sıfırdır. Bu yüzden R₀ = 2 iken tek tohumun yarı yarıya hiç salgın başlatamadığını 03 sekmesi ölçer."
    },
    {
      "myth": "Salgın, duyarlı kimse kalmayınca biter.",
      "truth": "Model salgını, bulaştıranlar azaldığı için söndürür: R₀ = 3 iken nüfusun yüzde 5,95'i hiç enfekte olmaz. Son büyüklük denklemi z = 1 − e<sup>−R₀z</sup> her R₀ için z < 1 verir."
    },
    {
      "myth": "Gizli dönem uzadıkça salgın büyür.",
      "truth": "Bu modelde gizli dönemde kimse ölmez ya da çıkmaz; her vaka yine ortalama β/γ kişiye bulaştırır. Gizli dönem büyümeyi yavaşlatır, zirveyi geciktirip alçaltır; son büyüklük değişmez (04 sekmesinde SIR ve SEIR ikisi de 94,0480 %)."
    }
  ],
  "glossary": [
    {
      "term": "SIR modeli",
      "definition": "Nüfusu duyarlı (S), enfekte (I) ve iyileşmiş ya da bağışık (R) bölmelerine ayıran, aralarındaki geçişleri hızlarla yazan model."
    },
    {
      "term": "Temel üreme sayısı R₀",
      "definition": "Tamamen duyarlı bir nüfusta bir enfektenin bulaştırıcı kaldığı süre boyunca ortalama bulaştırdığı kişi sayısı; SIR'de β/γ."
    },
    {
      "term": "Etkin üreme sayısı R_t",
      "definition": "Bir enfektenin o anki duyarlı oranla bulaştırdığı ortalama kişi sayısı, R₀·S/N; 1'i kestiği anda I zirve yapar."
    },
    {
      "term": "Son büyüklük",
      "definition": "Salgın bitene dek en az bir kez enfekte olmuş nüfus oranı; I₀ → 0 iken z = 1 − e^(−R₀z) denkleminin kökü."
    },
    {
      "term": "Sürü bağışıklığı eşiği",
      "definition": "Modelde duyarlı olmayanların oranının R_t'yi 1'e indirdiği değer, 1 − 1/R₀; salgın öncesi, etkinliği e olan bağışıklama için (1 − 1/R₀)/e."
    },
    {
      "term": "Aşma",
      "definition": "Salgın boyunca enfekte olanların toplamının sürü bağışıklığı eşiğini geçen kısmı; zirveden sonraki enfeksiyonlardan gelir."
    },
    {
      "term": "Dallanma süreci",
      "definition": "Her bireyin bağımsız ve aynı dağılımlı sayıda yavru bıraktığı rastlantı modeli; salgının başlangıcını, duyarlılar tükenmeden önce anlatır."
    },
    {
      "term": "Bağ süzülmesi",
      "definition": "Bir ağın her kenarının T olasılıkla açık sayıldığı model; ağdaki SIR salgınının son büyüklüğü, açık kenarlarla oluşan dev bileşenin boyutudur."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "SIR, <strong>Diferansiyel Denklemler</strong> dersinin en sevilen doğrusal olmayan sistemlerinden biridir: korunan nicelik, faz düzlemi, denge noktalarının Jacobian ile kararlılık analizi (SIRS'teki sönümlü sarmal, karmaşık özdeğerlerin işaretidir) ve sayısal çözüm (RK4) aynı örnekte buluşur. <strong>Matematiksel Biyoloji</strong> ve <strong>Popülasyon Biyolojisi</strong> derslerinde aynı yapı av–avcı ve rekabet modelleriyle yan yana okunur; R₀'ın genel tanımı, birden çok enfekte bölmesi olan modellerde bir \"yeni nesil matrisi\"nin en büyük özdeğeridir.",
      "Stokastik taraf <strong>Olasılık</strong> ve <strong>Stokastik Süreçler</strong> derslerine bağlanır: sürekli zamanlı Markov zincirleri, Gillespie algoritması, dallanma süreçleri ve üreteç fonksiyonları (sönme olasılığı, üreteç fonksiyonunun sabit noktasıdır). Ağ tarafı <strong>Çizge Teorisi</strong> ve <strong>Karmaşık Ağlar</strong> konularına uzanır: yapılandırma modeli, derece dağılımları, süzülme eşiği ve dev bileşen. Bu sayfanın kuram tarafı, varsayımları açıkça yazılmış bir model olarak her yerde aynı soruyu sorar: hangi sonuç modelin kendisinden, hangisi seçilen parametrelerden geliyor?"
    ],
    "topics": [
      "Doğrusal olmayan diferansiyel denklemler",
      "Faz düzlemi ve kararlılık",
      "Lambert W fonksiyonu",
      "Markov zincirleri",
      "Dallanma süreçleri",
      "Gillespie algoritması",
      "Süzülme kuramı",
      "Karmaşık ağlar"
    ]
  },
  "quiz": [
    {
      "question": "On iki kaydın 4’ü S, 2’si I ve 5’i R. Kaçı belirsiz?",
      "answer": 1,
      "options": [
        "2 kayıt",
        "1 kayıt",
        "3 kayıt",
        "Hiçbiri"
      ],
      "explanation": "Okunabilen 11 kaydı toplam 12 kayıttan çıkarırsın."
    },
    {
      "question": "Dört kesin R ve üç okunamayan kayıt var. En büyük R sayısı kaç?",
      "answer": 2,
      "options": [
        "4 kişi",
        "3 kişi",
        "7 kişi",
        "1 kişi"
      ],
      "explanation": "Üçü de R olduğunda üst sınır 4 + 3 olur."
    },
    {
      "question": "Bir kutuya iki simge giriyor ve üçü çıkıyor. Net değişim kaç?",
      "answer": 2,
      "options": [
        "+1",
        "+5",
        "−1",
        "−3"
      ],
      "explanation": "Girişten çıkışı çıkarırsın. 2 − 3 = −1 olur."
    }
  ],
  "next": [
    {
      "href": "av-avci-lotka-volterra.html",
      "title": "Av–Avcı Modeli: Lotka–Volterra Döngüleri ve Ötesi",
      "why": "SIR'in yakın akrabası: iki türün etkileşim terimiyle yazılan doğrusal olmayan bir sistem, döngüleri ve korunan niceliğiyle."
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Faz portresi, doğrusal olmayan sistemlerde Jacobian ile kararlılık ve sayısal çözüm: SIRS'in sönümlü sarmalını ve RK4 adımını oradaki araçlarla oku."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Temas ağının dili: dereceler, ağaçlar ve bağlantılılık. Ağda R₀ formülündeki ⟨k²⟩ derece dizisinden gelir."
    },
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar: Minard, Snow, Nüfus Tahminleri ve Kaynak Eleştirisi",
      "why": "Modelden önceki veri: Snow'un 1854 kolera haritasını yeniden çiz, ölümleri en yakın tulumbaya göre say ve salgın eğrisini oku."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Compartmental models in epidemiology",
      "url": "https://en.wikipedia.org/wiki/Compartmental_models_in_epidemiology",
      "note": "SIR, SEIR ve SIRS modelleri, Kermack ve McKendrick'in 1927 modeli, son büyüklük bağıntısı ve aşılama eşiği 1 − 1/R₀ (İngilizce)."
    },
    {
      "title": "Wikipedia · Gillespie algorithm",
      "url": "https://en.wikipedia.org/wiki/Gillespie_algorithm",
      "note": "Kesin stokastik benzetim yöntemi ve tarihçesi: Bartlett, Kendall ve Gillespie'nin 1976 ve 1977 makaleleri (İngilizce)."
    },
    {
      "title": "M. E. J. Newman · The spread of epidemic disease on networks (arXiv)",
      "url": "https://arxiv.org/abs/cond-mat/0205009",
      "note": "Phys. Rev. E 66, 016128 (2002): ağ üzerinde SIR modelinin bağ süzülmesi olarak kesin çözümü; 4. sekmedeki ağ kuramı."
    },
    {
      "title": "R. Pastor-Satorras, A. Vespignani · Epidemic spreading in scale-free networks (arXiv)",
      "url": "https://arxiv.org/abs/cond-mat/0010317",
      "note": "Phys. Rev. Lett. 86, 3200 (2001): ölçeksiz ağlarda salgın eşiğinin ortadan kalkması."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Eksik bir kayıt toplamı değiştirir mi?",
    "intro": "On iki simge bir sınıf kütüğündeki on iki satırı gösteriyor. Son satırların birinde mürekkep dağılmış. Sınıfın mevcudu ile durumunu okuyabildiğin kişi sayısını ayrı ayrı yaz.",
    "lens": "İkinci sıranın ilk simgesine bak. Altındaki geçmiş şeridi ile son rengi sana hangi iki ayrı bilgiyi veriyor?",
    "takeaway": "Modelde bir kişi aynı anda yalnız bir kutudadır. Kayıt eksikse toplamı korur, okuyamadığın durumu ayrı gösterir ve kesin sayı yerine mümkün olan aralığı verirsin.",
    "practice": "Bir kayıt hangi sayıları değiştirebilir?"
  },
  "moments": {
    "12 kayıt okunaklı": {
      "at": 800,
      "question": "Beş, dört ve üç sayısını hangi kutulara yazarsın?",
      "description": "Beş S, dört I ve üç R ile on iki kaydın hepsi okunuyor."
    },
    "Bir durum kaydı eksik": {
      "at": 800,
      "question": "Gri simgeyi hangi toplamın içinde tuttun?",
      "description": "Beş S, üç I ve üç R okunuyor. Bir kayıt belirsiz."
    }
  }
};
