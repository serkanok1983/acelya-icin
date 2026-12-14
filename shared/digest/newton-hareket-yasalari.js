window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["newton-hareket-yasalari"] = {
  "predict": "Dört saniye sonra ağır kızak, hafif kızağın aldığı yolun ne kadarını almış olacak?",
  "transfer": {
    "prompt": "Başlangıçta duran iki patenci birbirini itiyor. Birinin kütlesi 40 kg, diğerininki 60 kg. Buzun yatay sürtünmesini ihmal et. Hafif patenci sağa 3 m/s hızla kayıyorsa diğeri nasıl hareket eder?",
    "answer": "İki patenci birbirine aynı süre boyunca eşit büyüklükte, ters yönlü kuvvetler uygular. İlk patenci sağa doğru 40 × 3 = 120 kg·m/s momentum kazandı. Öteki sola doğru aynı büyüklükte momentum kazandığı için 120/60 = 2 m/s hızla sola gider."
  },
  "slug": "newton-hareket-yasalari",
  "title": "Newton Yasaları: Kuvvet, Kütle ve İvme",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki kızağı aynı kuvvetle dört saniye çek. Kütleleri, hızları ve aldıkları yollar farklı. Peki iki kızağın da aynı miktarda kazandığı ne?",
  "hook": "Aynı boyda iki kızaktan birine bir blok, ötekine iki blok koydun. İkisini de aynı kuvvetle çekiyorsun. Birkaç saniye sonra fotoğraflarını çekip üzerlerine hızlarını yazıyorsun. Hangi iki sayıyı çarparsan iki fotoğrafta da aynı sonucu bulursun?",
  "bigIdea": "Bir cismin momentumundaki değişimi net kuvvet ve bu kuvvetin ne kadar süre etkidiği belirler. Aynı momentum değişimi, kütlesi küçük olan cismin hızını daha çok değiştirir.",
  "story": [
    "Bir kızağın ne kadar kolay kaydığını anlamak için önce elini çek. Cilalı buzda uzun süre ilerler, pürüzlü bir yüzeydeyse kısa sürede durur. Sürtünmeyi gittikçe azaltabilseydik kızak ne kadar süreyle kayardı?",
    "Galileo’nun eğik düzlemlerle kurduğu düşünce deneyini bir kızakla canlandır. Bir yokuştan inen kızak karşıdaki yokuşta, kayıp yoksa, başladığı yüksekliğe kadar çıkar. Karşı yokuşu her seferinde biraz daha yatık yap. Aynı yüksekliğe varabilmek için daha uzun yol alması gerekir. Yüzey tamamen yatay olursa ne olur?",
    "Newton’un birinci yasası bu son durumu açıklar. Yatayda sürtünme yoksa ve düşey kuvvetler birbirini dengeliyorsa kızak hızını korur. Şimdi iki kızağı yan yana koy ve yeniden çekmeye başla. İlk soru hareketin nasıl sürdüğüydü. Sıradaki soru hızın hangi oranda değişeceği.",
    "İki kızakla yaptığın deneyi başka türlü okuyabilirsin. Her saniye bir fotoğraf çekip hızları yaz. Sonra her hızı kendi kütlesiyle çarp. Newton’un <em>Principia</em>’da hareket miktarı olarak ele aldığı bu nicelik, iki kızağın farklı hareketlerinde ortak bir düzeni görünür kılar."
  ],
  "core": [
    {
      "heading": "İpi çekmeyi bırakırsan ne olur?",
      "body": "Sürtünmesiz pistte çekmeyi bıraktığın anda hız korunur. O ana kadar hızlanan kızağın sonraki izleri eşit aralıklarla dizilir. <strong>Eylemsizlik</strong>, net kuvvet sıfırsa cismin hızının yönünü ve büyüklüğünü korumasıdır. Bu ifade, kendisi ivmelenmeyen ve dönmeyen bir gözlem çerçevesi için geçerlidir.",
      "formula": "ΣF = 0 ⇔ v = sabit",
      "formulaNote": "Net kuvvet sıfırken başlangıç hızı sıfırsa cisim durur. Başlangıç hızı sıfırdan farklıysa düzgün doğrusal hareket eder."
    },
    {
      "heading": "Eşit çekiş, farklı ivme",
      "body": "Üst kızağa 2 N kuvvet uyguladığında 1 kg kütlenin ivmesi 2 m/s² olur. Alttaki 2 kg kütle ise aynı kuvvetle 1 m/s² ivme kazanır. Durgun başlayan kızaklar sabit ivmeyle ilerlediği için her birinin aldığı yol at²/2. Aynı t için ivmeyi yarıya indirirsen yolu da yarıya indirirsin. Şimdi <strong>momentum</strong> hesabını yap. Sabit kütlede Δp = mΔv = maΔt. Bu çarpım sabit net kuvvetin süreyle çarpımına, yani <strong>itmeye</strong> eşittir.",
      "formula": "ΣF = dp/dt = ma<br>Δp = F<sub>net</sub> Δt &nbsp; (sabit kuvvet)",
      "formulaNote": "1 N·s = 1 kg·m/s. Kuvvet değişiyorsa toplam itmeyi bulmak için kuvvetin zamana göre grafiğindeki işaretli alanı kullan."
    },
    {
      "heading": "İki kuvveti iki ayrı cisimde ara",
      "body": "Pistteki iki sarı ok birbirine eşit olsa da etki ve tepki çifti oluşturmaz. İkisi de sağa bakıyor. Gerçek çifti bulmak için tek kızağa ve onu çeken ipe odaklan. İp kızağı sağa çekerken kızak da ipi aynı büyüklükte bir kuvvetle sola çeker. İkinci kuvvet ipe etki ettiği için kızağın hareket denklemini yazarken yalnızca birincisini kullanırsın.",
      "formula": "F<sub>A→B</sub> = −F<sub>B→A</sub>",
      "formulaNote": "Yatay doğrultuda dış kuvvetlerin toplamı sıfırsa iki cismin toplam yatay momentumu sabit kalır. Kütleleri farklıysa aynı büyüklükte kuvvetler farklı ivmeler oluşturabilir."
    },
    {
      "heading": "Sürtünmenin üst sınırı",
      "body": "2 kg’lık tahta bloğu 6 N kuvvetle itiyorsun. Blok hâlâ yerinde. Yatayda itmenle sürtünme dışında kuvvet yoksa bu anda sürtünme 6 N olmalı. <strong>Statik sürtünme</strong> kaymayı önleyecek değeri alır. μ<sub>s</sub>N bu değerin üst sınırı. Sınırı aştığında blok kaymaya başlar. Bu atölyede kayma sırasındaki <strong>kinetik sürtünme</strong> için μ<sub>k</sub>N modelini kullanıyoruz.",
      "formula": "f<sub>s</sub> ≤ μ<sub>s</sub>·N   ·   f<sub>k</sub> = μ<sub>k</sub>·N   ·   tan θ<sub>c</sub> = μ<sub>s</sub>",
      "formulaNote": "N yüzeyin dik tepki kuvveti. Yatay zeminde yalnız yatay çekiş varsa N = mg. Blok tam kaymaya başlarken statik sürtünme üst sınırına ulaşır."
    },
    {
      "heading": "Atwood düzeneğinde iki gerilme",
      "body": "Birden çok cisim varsa yöntem hep aynıdır: her cismi ayrı çiz, yalnız ona etkiyen kuvvetleri yaz, her biri için ΣF = m·a kur, sonra cisimleri bağlayan koşulu ekle. George Atwood 1784’te sabit ivmeli hareketin yasalarını sınamak için bir makaradan sarkan iki kütle kullandı; kütleler birbirine yakınsa ivme g’nin küçük bir kesri olur. Sayfanın yarı-Atwood düzeneğinde ip esnemediği için arabanın ve asılı kütlenin ivmesi aynıdır. Araba için M·a = T₁ − μ·M·g, asılı kütle için m·a = m·g − T₂ yazılır. Makara dolu bir diskse dönebilmesi için iki yandaki gerilim farklı olmalıdır: (T₂ − T₁)·R = I·a/R ve I = ½·m<sub>p</sub>·R² olduğundan T₂ − T₁ = (m<sub>p</sub>/2)·a. Üç denklemi toplayınca gerilimler götürür ve ivme kalır. Asılı kütle hızlanarak iniyorsa T₂ = m·(g − a), m·g’den küçüktür. Model ipi kütlesiz ve esnemez, makara yatağını sürtünmesiz sayar; m ≤ μ·M ise sistem hiç kıpırdamaz.",
      "formula": "a = (m − μ·M)·g / (M + m + m<sub>p</sub>/2)",
      "formulaNote": "Makaranın yarıçapı sonuca girmez: dolu disk, ipin gözünde m<sub>p</sub>/2 kadar ek kütledir. μ = 0 ve m<sub>p</sub> = 0 için a = m·g/(M + m) kalır."
    }
  ],
  "lab": {
    "intro": "Kızaklarda sürtünmeyi hesaba katmadık. Şimdi bir bloğun kaymaya başlaması için gereken kuvveti bul. İkinci deneyde arabayı asılı bir kütleyle çekip ivmeyi ölç. Son deneyde iki arabayı bir yayla ayır ve her birine etkiyen kuvveti ayrı ayrı izle.",
    "experiments": [
      {
        "title": "Sürtünme şu anda kaç newton?",
        "predict": "Tahta üstündeki 2 kg bloğu 6 N kuvvetle itiyorsun. Sürtünme katsayısı 0,50 ise sürtünme kuvveti 6 N mu, 9,81 N mu?",
        "do": "Uygulanan kuvveti önce 9,8 N’a, sonra 10 N’a getir. <strong>Bloğu sıfırla</strong> ve <strong>Kuvveti yavaşça artır</strong> düğmesine bas. Bloğun kaydığı ilk değeri bul. Kütleyi 4 kg yapıp yeniden dene.",
        "observe": "Blok yerindeyken 6 N ve 9,8 N kuvvetlere aynı büyüklükte sürtünme karşılık veriyor. 10 N uygulandığında blok kayıyor ve sürtünme yaklaşık 5,89 N’a iniyor. Küçük adımlarla yaptığın denemede ilk kaymayı 2 kg ile 9,9 N’da, 4 kg ile 19,7 N’da görüyorsun.",
        "explain": "İlk sınır 0,50 × 2 × 9,81 = 9,81 N. Kuvveti 0,1 N aralıklarla artırdığın için eşik iki denemenin arasında kalıyor. Kütle iki katına çıktığında zeminin tepki kuvveti de sürtünmenin üst sınırı da iki katına çıkar."
      },
      {
        "title": "Kuvveti kesince bloğu ne durdurur?",
        "predict": "Blok 4,00 m/s ile kayarken itmeyi bırakırsan hemen durur mu, durmazsa kaç metre gider? Kütleyi iki katına çıkarırsan bu yol uzar mı, kısalır mı? Aynı deneyi sürtünmesiz hava rayında yaparsan ne olur?",
        "do": "İlk sekmede <em>Bloğu sıfırla</em>; <em>Kuvveti kendiliğinden kes</em> menüsünde <em>Hız 4,00 m/s olunca</em> seç ve F’yi 10,0 N yap. Blok yaklaşık 2 saniyede 4,00 m/s’ye ulaşır, kuvvet o anda kendiliğinden kesilir. Blok durunca <em>Durma yolu</em> ve <em>İş toplamı</em> kartlarını oku. <em>Kütle m</em> değerini 4,0 kg yap, F’yi 20,0 N’a çıkar ve yeniden izle. Son olarak <em>Yüzey çifti</em> menüsünden <em>Hava rayı (ideal)</em> seç ve F’yi 5,0 N yap.",
        "observe": "Tahtada kuvvet kesilince net kuvvet “−5,89 N”, kuram ivmesi “−2,943 m/s²” olur; hız–zaman çizgisi düzgün eğimle iner. Durma yolu kartı “2,718 m · 2,718 m · fark 0,00 %” yazar, iş toplamı “38,89 J + (−38,89 J) = 0,00 J” olur. 4,0 kg’lık blokta sürtünme iki katına çıkar, ama durma yolu yine “2,718 m”dir. Hava rayında blok “1,250 m/s²” ile hızlanır; kuvvet 4,00 m/s’de kesilince net kuvvet “0,00 N” olur, hız 4,00 m/s’de kalır ve kart “tanımsız · μ_k = 0, blok durmaz” der.",
        "explain": "Kuvvet kesildikten sonra sürtünme bloğu yavaşlatır. İvmenin büyüklüğünü bulmak için μ<sub>k</sub>mg kuvvetini kütleye böl. Geriye μ<sub>k</sub>g kalır. Durma yolu v₀²/(2μ<sub>k</sub>g) olduğundan başlangıç sürati aynıysa iki bloğun durma yolu da eşit çıkar. İdeal hava rayında hız sabit kalır."
      },
      {
        "title": "İp arabayı m·g ile mi çeker?",
        "predict": "İkinci sekmede 0,050 kg’lık asılı kütle 0,50 kg’lık arabayı çekiyor. İpteki gerilim m·g = 0,4905 N mudur? a–F doğrusunun eğiminin tersi hangi kütleyi verir; makara 0,100 kg olursa ne değişir?",
        "do": "<em>Bırak</em> düğmesine bas ve kartları oku; ardından <em>Veri serisi al</em>. Sonra <em>Makara kütlesi m_p (dolu disk)</em> değerini 0,100 kg yapıp ikisini yinele. Makarayı sıfıra döndür, <em>Ray sürtünme katsayısı μ</em> = 0,020 ile seriyi yeniden al. Son olarak μ = 0 iken <em>Zamanlama gürültüsü</em> menüsünde 2 ms seç ve <em>Gürültü tohumu</em> 1, 2, 3 için seriyi karşılaştır.",
        "observe": "Kapı süresi “1,3394 s”, ölçülen ivme “0,8918 m/s²”, gerilim “ölçülen 0,4459 N · kuram 0,4459 N”; yaygın yanlış kartı “0,4905 N · gerçek T bundan 0,0446 N küçük” der. Seride eğimden kütle “0,5500 kg”, fark “0,00 %”. Makara 0,100 kg iken ivme “0,8175 m/s²” (basit kurama göre “−8,33 %”), gerilimler 0,4496 N ve 0,4088 N, eğimden kütle “0,6000 kg”, fark “+9,09 %”. μ = 0,020 ile “0,5392 kg” ve kesim “−0,1962 m/s²”. Gürültüde tohum 1, 2, 3: 0,5481, 0,5513 ve 0,5517 kg.",
        "explain": "Gerilim m·g olsaydı asılı kütleye net kuvvet sıfır olur, kütle ivmelenemezdi; T = m·(g − a). Eğimin tersi ivmelenen her şeyi tartar: dolu disk makara m<sub>p</sub>/2 = 0,050 kg ekler ve 0,050/0,550 = %9,09’luk sistematik fark doğar. Ray sürtünmesi doğruyu aşağı kaydırır, eğimi de (1 + μ) katına çıkarır. Gürültü ise rastgeledir: tohumdan tohuma yön değiştirir, tek seri belirsizliği göstermez."
      },
      {
        "title": "Eşit kuvvet, eşit olmayan sonuç",
        "predict": "Yay iki arabayı birbirinden uzaklaştırırken 0,5 kg’lık araba ile 1 kg’lık arabaya hangi büyüklükte kuvvetler etki eder? Hızlar nasıl değişir?",
        "do": "(a) deneyinde <em>Yayı bırak</em>; kuvvet kartlarını ve iki grafiği izle. Sonra <em>Deney</em> menüsünden <em>(b) Birbirine dayalı iki blok</em> seç ve <em>İtmeye başla</em>. <em>Kuvvet nereden uygulanıyor?</em> menüsünü <em>Sağdan</em> yapıp yinele. Yeniden <em>Soldan</em> seç, <em>Sürtünme katsayısı μ</em> değerini 0,20 yap ve bir kez daha it.",
        "observe": "Yay kuvvetleri her an eşit ve zıttır (başta “−4,000 N” ve “+4,000 N”), ivme oranı “2,0000 · 2,0000”. Ayrılma hızları “−0,6532 · +0,3266 m/s”, süre “128,25 ms”, toplam momentum “0,0000 kg·m/s”; durum satırındaki itmeler −0,3266 ve +0,3266 N·s. (b)'de temas kuvveti “9,000 N”, ivme “3,0000 m/s²”; sağdan itince C “3,000 N”. μ = 0,20 ile ivme “1,0380 m/s²”ye iner, C yine 9,000 N’dur.",
        "explain": "Yay iki arabayı aynı kuvvetle iter; a = F/m olduğundan hafif araba iki kat ivmelenir, iki kat hızla ayrılır ve 0,1600 J’lük yay enerjisinin üçte ikisini alır. Eşit ve zıt itmeler toplam momentumu sıfırda tutar. Dayalı bloklarda temas kuvveti yalnız öndeki bloğu ivmelendirmeye yeter: C = F·m<sub>ö</sub>/(m₁ + m₂). Öndeki blok 3 kg ise 9 N, 1 kg ise 3 N. Sürtünme her bloğa kütlesiyle orantılı etkidiği için ivmeyi düşürür ama paylaşımı değiştirmez."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı itme, farklı iş",
      "body": "Dört saniye boyunca 2 N uygula. Her iki kızak da 8 N·s itme alır. Üst kızakta kuvvet 16 m boyunca uygulandığı için iş 32 J olur. Alt kızakta yol 8 m, iş 16 J. Aynı kuvvet için süreleri karşılaştırmakla yolları karşılaştırmak iki farklı soruyu yanıtlar."
    },
    {
      "title": "49 yıl sonra gelen özür",
      "body": "13 Ocak 1920’de The New York Times bir başyazıda roket öncüsü Robert Goddard’la alay etti: boşlukta itecek hava yoktu, roket orada çalışamazdı. Üçüncü yasa tersini söylüyordu; roket egzozu iter, egzoz da roketi iter. Gazete, Apollo 11 Ay’a doğru yola çıktıktan bir gün sonra, 17 Temmuz 1969’da bir düzeltme yayımladı: roketin boşlukta da çalıştığı artık kesinleşmişti, gazete hatası için üzgündü. Goddard 1945’te ölmüştü."
    },
    {
      "title": "Motoru susmuş, yolu bitmemiş sonda",
      "body": "Voyager 1 Eylül 1977’de fırlatıldı. Hızını, fırlatma günü ateşlenip ayrılan roket kademelerinden ve Jüpiter (1979) ile Satürn (1980) yakın geçişlerindeki <strong>kütleçekim yardımından</strong> aldı: gezegenin yanından geçerken onun çekimiyle hızlandı. Satürn’den sonra onu hızlandıran bir motor çalışmadı; küçük iticiler esas olarak antenini Dünya’ya dönük tutuyor. Yine de onlarca yıldır Güneş’e göre saniyede yaklaşık 17 km hızla, insan yapımı en uzak nesne olarak yol alıyor. Onu yavaşlatan neredeyse tek etki, uzaklaştıkça zayıflayan Güneş çekimi. Birinci yasa Güneş Sistemi ölçeğinde de iş başında."
    }
  ],
  "worked": {
    "title": "Makara dönerken ip gerilmeleri neden farklı?",
    "prompt": "Sürtünmesiz raydaki 0,50 kg kütleli arabayı 0,050 kg asılı kütle çekiyor. Kütlesiz ip, 0,100 kg kütleli dolu disk biçiminde bir makaradan kaymadan geçiyor. Sistemi durgun bırak. Araba 0,80 m ötedeki ışık kapısına ne zaman varır? Makarayı kütlesiz saysaydın hangi değeri yanlış hesaplardın? g = 9,81 m/s² al.",
    "steps": [
      "Her cisme kendi denklemi. Araba (yatay): M·a = T₁. Asılı kütle (aşağı artı): m·a = m·g − T₂. Makara: net tork (T₂ − T₁)·R, açısal ivme a/R ve I = ½·m<sub>p</sub>·R² olduğundan (T₂ − T₁)·R = ½·m<sub>p</sub>·R²·(a/R), yani T₂ − T₁ = (m<sub>p</sub>/2)·a. Yarıçap sadeleşti.",
      "Üç denklemi topla. Gerilmeler birbirini götürür ve m·g = (M + m + m<sub>p</sub>/2)·a kalır. Asılı kütlenin ağırlığı 0,4905 N. Makaranın dönmesini hesaba katınca etkin kütle 0,50 + 0,050 + 0,050 = 0,600 kg. İvme 0,4905/0,600 = 0,8175 m/s².",
      "Gerilimler: T₂ = m·(g − a) = 0,050 kg × (9,81 − 0,8175) m/s² = 0,4496 N; T₁ = M·a = 0,50 kg × 0,8175 m/s² = 0,4088 N. Fark 0,0409 N = (m<sub>p</sub>/2)·a: makarayı döndüren tam budur. İkisi de m·g = 0,4905 N’dan küçüktür.",
      "Kapı süresi: durgun hâlden d = ½·a·t², t = √(2d/a) = √(1,60 m / 0,8175 m/s²) = 1,3990 s; o andaki hız v = a·t = 1,1437 m/s. Enerji denetimi: m·g·d = 0,3924 J ve ½·(0,600 kg)·v² = 0,3924 J; makaranın dönme enerjisi etkin kütlenin içindedir.",
      "Makarayı yok sayan a = m·g/(M + m) = 0,4905 N / 0,550 kg = 0,8918 m/s² bekler; gerçek ivme bundan %8,33 küçüktür. Tersine, ölçülen a–F doğrusunun eğiminden kütle hesaplayan biri 0,550 kg yerine 0,600 kg bulur: 0,050/0,550 = %9,09 fazla."
    ],
    "result": "Araba yaklaşık 1,399 saniyede kapıya ulaşır. Makaranın dönmesini hesaba katmazsan ivmeyi 0,8175 yerine 0,8918 m/s² bulur, varışı yaklaşık 0,06 saniye erken tahmin edersin. Yuvarlamadan önceki gerilme farkı 0,040875 N. Bu farkın yarıçapla çarpımı makarayı hızlandıran torku verir."
  },
  "misconceptions": [
    {
      "myth": "Bir cismin hareket etmeye devam etmesi için ona sürekli kuvvet uygulanmalıdır.",
      "truth": "Kuvvet hareketi sürdürmek için değil, değiştirmek için gerekir. Bisiklette pedalı bırakınca yavaşlarsın, çünkü sürtünme ve hava direnci seni frenler. İlk sekmede hava rayındaki blok kuvvet kesildikten sonra aynı hızla gitmeyi sürdürür; tahtadaki bloğu durduran da kinetik sürtünmedir."
    },
    {
      "myth": "Statik sürtünme kuvveti her zaman μ_s·N’ye eşittir.",
      "truth": "μ<sub>s</sub>·N yalnız üst sınırdır. Duran bir cisimde statik sürtünme, öteki kuvvetleri dengelemek için gereken kadardır: 2 kg’lık tahta blokta 6 N’luk itmeye 6,00 N, 9,8 N’luk itmeye 9,80 N. Hiç itmezsen sürtünme de sıfırdır; sürtünme kendiliğinden itmez, yalnız karşı koyar."
    },
    {
      "myth": "Bir ipe asılı kütle, ipi her zaman kendi ağırlığı kadar gerer: T = m·g.",
      "truth": "Bu yalnız kütle duruyorsa ya da sabit hızla gidiyorsa doğrudur. Kütle aşağı doğru ivmeleniyorsa üzerindeki net kuvvet sıfır olamaz: T = m·(g − a). İkinci sekmenin varsayılan düzeneğinde m·g = 0,4905 N iken gerilim 0,4459 N’dur. Serbest düşmede (a = g) ip tümüyle gevşer."
    },
    {
      "myth": "Etki ve tepki kuvvetleri eşitse kızak nasıl hareket edebilir?",
      "truth": "İpin kızağı çektiği kuvvet ile kızağın ipi çektiği kuvvet ayrı cisimlere etki eder. Yalnız kızağı incelerken ipin üzerinde oluşan kuvveti toplama katma."
    }
  ],
  "glossary": [
    {
      "term": "Eylemsizlik",
      "definition": "Bir cismin, net kuvvet etki etmedikçe hız vektörünü (büyüklüğünü ve yönünü) koruması."
    },
    {
      "term": "Net kuvvet (ΣF)",
      "definition": "Bir cisme etki eden bütün kuvvetlerin vektörel toplamı; ivmeyi tek başına bu belirler."
    },
    {
      "term": "Newton (N)",
      "definition": "Kuvvet birimi, 1 N = 1 kg·m/s²; yaklaşık 102 gramlık bir kütlenin Dünya'daki ağırlığıdır."
    },
    {
      "term": "Serbest cisim diyagramı",
      "definition": "Tek bir cismi çevresinden ayırıp yalnız ona etkiyen kuvvetleri oklarla gösteren çizim."
    },
    {
      "term": "Normal kuvvet (N)",
      "definition": "Bir yüzeyin, üzerindeki cisme yüzeye dik doğrultuda uyguladığı temas kuvveti; yatay zeminde m·g, θ açılı eğimde m·g·cos θ."
    },
    {
      "term": "Statik sürtünme",
      "definition": "Birbirine göre kaymayan iki yüzey arasındaki sürtünme; kaymayı önlemek için gereken kadardır ve en çok μ_s·N olabilir."
    },
    {
      "term": "Kinetik sürtünme",
      "definition": "Birbirine göre kayan iki yüzey arasındaki sürtünme; Coulomb modelinde büyüklüğü μ_k·N, yönü kaymaya zıttır."
    },
    {
      "term": "İtme (impuls)",
      "definition": "Kuvvet ile etki süresinin çarpımı, F·Δt; bir cismin momentum (p = m·v) değişimine eşittir, birimi N·s = kg·m/s."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede F = m·a bir formüldür; üniversitede bir <strong>diferansiyel denklemdir</strong>: m·d²x/dt² = F(x, v, t). Kuvveti, başlangıç konumunu ve hızı bilirsen hareketin geleceği belirlenir. Bu denklem çoğu zaman kâğıt üzerinde çözülemez; bilgisayar onu, bu sayfanın yaptığı gibi küçük zaman adımlarıyla ilerleterek çözer. Adım seçimi, durma ya da ayrılma gibi olayların anını adımın içinde yakalamak ve hata birikimi, <em>hesaplamalı fizik</em> ile oyun motorlarının ortak dertleridir. Fizik I’in dönme konularında makara artık 'ek kütle' değil, eylemsizlik momenti olan bir <strong>katı cisimdir</strong>; ipin esnememesi gibi koşullar <strong>kısıt</strong> adını alır. Analitik Mekanik dersinde aynı fizik <strong>Lagrange</strong> ve <strong>Hamilton</strong> biçimleriyle yeniden yazılır: kuvvetler yerine enerjiler konuşur, gerilim gibi kısıt kuvvetleri denklemlerden kendiliğinden düşer ve korunum yasaları simetrilerden türetilir. Noether teoremine göre momentum korunumu, fizik yasalarının uzayın her yerinde aynı olmasının sonucudur.",
      "Newton yasalarının bir de sınırı vardır. Yasalar yalnızca <strong>eylemsiz referans çerçevelerinde</strong> bu sade hâlleriyle geçerlidir. Dönen bir atlıkarıncada 'hayalî' kuvvetler eklemek gerekir. Işık hızına yaklaşan cisimlerde özel görelilik, atom ölçeğinde kuantum mekaniği devreye girer. Yine de bu kuramlar momentum korunumunu korur ve düşük hızlarda Newton’a geri döner. Köprü, uzay aracı ve çarpışma testi hesaplarında hâlâ Newton kullanılır. Sürtünme ise kendi başına bir araştırma alanıdır: Coulomb modelinin iki katsayısı, yüzeylerin mikroskobik temasını özetleyen deneysel sayılardır ve bu alana <em>triboloji</em> denir."
    ],
    "topics": [
      "Diferansiyel denklemler",
      "Sayısal integrasyon",
      "Katı cisim dönmesi ve eylemsizlik momenti",
      "Kısıtlı sistemler",
      "Lagrange ve Hamilton mekaniği",
      "Noether teoremi",
      "Eylemsiz olmayan çerçeveler"
    ]
  },
  "quiz": [
    {
      "question": "İki kızak da durgun başlıyor. Her birine dört saniye boyunca 2 N yatay net kuvvet uyguluyorsun. Kütleleri 1 ve 2 kg ise hangi büyüklükler aynıdır?",
      "options": [
        "Hız ve ivme",
        "Alınan yol ve yapılan iş",
        "İtme ve son momentum",
        "Kinetik enerji ve sürat"
      ],
      "answer": 2,
      "explanation": "İki kızağa da 2 × 4 = 8 N·s itme verildi. Başlangıçta ikisinin de momentumu sıfırdı. Bu yüzden son momentumları eşit. Hızları ise 8 m/s ve 4 m/s."
    },
    {
      "question": "Sürtünmesiz, makarası kütlesiz bir yarı-Atwood’da araba kütlesi M sabit tutulup asılı kütle m sınırsızca büyütülüyor. İpteki gerilim hangi değere yaklaşır?",
      "options": [
        "m·g; asılı kütle ne kadar ağırsa ip o kadar gerilir",
        "M·g",
        "Sıfır; sistem serbest düşer",
        "(M + m)·g"
      ],
      "answer": 1,
      "explanation": "a = m·g/(M + m) ve T = M·a = M·m·g/(M + m). m büyüdükçe a → g olur, yani asılı kütle neredeyse serbest düşer; ip ise arabayı g ile ivmelendirmeye yetecek kadar gerilir: T → M·g. Sayfanın uç değerleriyle dene: M = 0,20 kg, m = 0,300 kg için a = 5,8860 m/s² ve T = 1,1772 N; bu, m·g = 2,9430 N’dan çok küçük, M·g = 1,962 N’a doğru yoldadır."
    },
    {
      "question": "Yan yana duran 1 kg ve 3 kg’lık iki blok sürtünmesiz zeminde soldan 12 N ile itiliyor; aralarındaki temas kuvveti 9 N. Zemin iki blok için de μ = 0,20 olacak biçimde sürtünmeli yapılırsa ne değişir?",
      "options": [
        "Temas kuvveti de ivme de aynı oranda küçülür",
        "Temas kuvveti büyür, çünkü öndeki bloğu itmek zorlaşır",
        "Hiçbir şey değişmez; sürtünme iç kuvvettir",
        "İvme 3,0000’dan 1,0380 m/s²'ye iner, temas kuvveti 9 N kalır"
      ],
      "answer": 3,
      "explanation": "Sistem için a = F/(m₁ + m₂) − μ·g = 3 − 0,20 × 9,81 = 1,0380 m/s². Öndeki 3 kg’lık blok için C − μ·m·g = m·a, yani C = 3 kg × (1,0380 + 1,962) m/s² = 9,000 N. Sürtünme her bloğa kütlesiyle orantılı etkidiğinden F’nin paylaşımı bozulmaz: C = F·m_ö/(m₁ + m₂). Üçüncü sekmenin (b) deneyinde dene; 12 N, toplam 7,85 N’luk sürtünme tavanını aştığı için bloklar kayar."
    }
  ],
  "next": [
    {
      "href": "momentum-itme-ve-carpismalar.html",
      "title": "Momentum, İtme ve Çarpışmalar: Kuvvetin Zamandaki İzi",
      "why": "Yay deneyindeki eşit ve zıt itmelerin devamı: 1-B çarpışmalar sekmesinde <strong>Esneklik katsayısı e</strong>'yi 1, 0,5 ve 0 yap; toplam momentum hep aynı kalırken kinetik enerjinin ne kadarının kaybolduğunu izle."
    },
    {
      "href": "serbest-dusme.html",
      "title": "Serbest Düşme: Galileo'dan Limit Hıza",
      "why": "İkinci yasa hıza bağlı bir kuvvetle: <em>Hava direnci</em> sekmesinde ağırlık ile direnç dengelenince ivmenin sıfıra indiğini ve hızın bir limit değere yaklaştığını ölç."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç Laboratuvarı",
      "why": "İlk sekmedeki iş toplamı kartının arkasındaki ilke: İş ve kuvvet–yol sekmesinde kuvvetin açısını ve <em>sürtünme katsayısını</em> değiştir, ΔK = W<sub>F</sub> + W<sub>s</sub> eşitliğinin benzetilen hızla nasıl tuttuğunu gör."
    },
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      "why": "Makarayı döndüren gerilim farkının adı torktur. <em>Merdiven</em> sekmesinde statik sürtünmenin tavanı bu kez bir merdivenin kayıp kaymayacağını belirliyor."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 5.5 Newton's Third Law",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law",
      "note": "Etki–tepki çiftleri, sistem seçimi ve çözümlü örnekler (İngilizce, açık ders kitabı); 5. bölümün tamamı üç yasayı işler."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 6.2 Friction",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      "note": "Statik ve kinetik sürtünme, f_s ≤ μ_s·N bağıntısı ve sayfadaki yüzey çiftlerinin yaklaşık katsayılarını veren Tablo 6.1 (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Newton's Principia",
      "url": "https://plato.stanford.edu/entries/newton-principia/",
      "note": "Halley'nin 1684'teki sorusu, yasaların özgün ifadesi, F = m·a biçiminin Hermann ve Euler'le gelişi (İngilizce, ileri düzey)."
    },
    {
      "title": "Wikipedia · Atwood machine",
      "url": "https://en.wikipedia.org/wiki/Atwood_machine",
      "note": "George Atwood'un 1784'te sabit ivmeli hareket yasalarını sınamak için tasarladığı düzenek ve ideal (kütlesiz makaralı) durumda ivmenin türetilişi (İngilizce)."
    },
    {
      "title": "Vikipedi · Newton'un hareket yasaları",
      "url": "https://tr.wikipedia.org/wiki/Newton%27un_hareket_yasalar%C4%B1",
      "note": "Üç yasanın Türkçe özeti ve tarihçe."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "F": {
      "at": 500,
      "question": "İki saniye sonunda hızlar farklı. Hızları kızakların üzerindeki toplam kütlelerle çarptığında hangi ortak sonucu buluyorsun?",
      "description": "Üstte 1 kg kütle 4 m/s hızla, altta 2 kg kütle 2 m/s hızla gidiyor. Her iki kızağa da 4 N·s itme verildi."
    },
    "F/2": {
      "at": 500,
      "question": "Birer saniyelik ilk iki izi karşılaştır. Kuvveti yarıya indirince 1 kg’lık kızağın hareketi ilk denemedeki hangi kızağın hareketine benzedi?",
      "description": "İki saniye sonunda hafif kızak 2 m, ağır kızak 1 m ilerledi. Hızları sırasıyla 2 m/s ve 1 m/s. İki itme de 2 N·s."
    }
  }
};
