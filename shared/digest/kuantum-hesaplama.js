window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kuantum-hesaplama"] = {
  "predict": "Seçtiğin devrede son Hadamard kapısından sonra hangi çıkışın iki oku birbirini götürecek? Ölçümde hangi biti okuyacaksın?",
  "transfer": {
    "prompt": "İki H kapısının arasına bir Z koyunca ölçüm sonucu değişti. Aynı yere art arda iki Z koyarsan ne olur? Başlangıç yine |0⟩.",
    "answer": "İlk Z, |1⟩ kolunun genliğini −1/√2 yapar. İkinci Z aynı işareti yeniden çevirir. Böylece iki kol yine +1/√2 olur. Son H’den sonra |0⟩ çıkışında +½ + ½ = 1, |1⟩ çıkışında +½ − ½ = 0 bulursun. Ölçüm kesin olarak 0 verir."
  },
  moments: {
    "Doğrudan geç": {
      "at": 780,
      "question": "İki satır da sağa doğru yarım adımla başlıyor. Hangi satırın ikinci oku seni başlangıca geri getirdi? Bunun ölçümdeki karşılığı nedir?",
      "description": "Üst satırda iki ok da sağa gidiyor. Alt satırda ikinci ok sola, başlangıç noktasına dönüyor."
    },
    "Z kapısı": {
      "at": 780,
      "question": "Z kapısı alt kolun işaretini çevirdi. |1⟩ çıkışındaki ikinci okun sağa bakmasını hangi iki işaret değişimiyle açıklarsın?",
      "description": "Üst satırda ikinci ok sola dönüyor. Alt satırdaki sağa bakan iki yarım ok birbirini tamamlıyor."
    }
  },
  slug: "kuantum-hesaplama",
  title: "Kuantum Hesaplama: Kübit, Dolanıklık ve Girişim",
  field: "Bilgisayar Bilimi",
  level: "Lisans",
  minutes: 40,
  tagline:
    "İki yarım ok bir çıkışta birleşiyor, ötekinde birbirini götürüyor. Araya Z kapısını koy. Tek bir işaret, ölçüm sonucunu nasıl değiştirir?",
  hook:
    "Bir kübiti iki ayrı devrede hazırla. Tam ortada ölçersen iki devre de yarı yarıya 0 ve 1 veriyor. Oysa ortada ölçmeden sonuna kadar gittiğinde bir devre hep 0, öteki hep 1 veriyor. Ortadaki sayım hangi bilgiyi kaçırdı?",
  bigIdea:
    "Aynı sonuca giden yolları ayırt edecek bir ölçüm yapmadığında, katkıların <strong>genliklerini</strong> toplarsın. Olasılığı bulmak için bu toplamın mutlak değerinin karesini alırsın. İşlemlerin sırası önemli. Eksi işareti, iki katkının birbirini götürmesini sağlayabilir.",
  story: [
    "Önce iki oku kâğıda çiz. Birincisi yarım birim sağa gitsin. İkinciyi birincinin ucundan başlat. Sağa çizersen başlangıçtan bir birim uzaklaşırsın. Sola çizersen başladığın yere dönersin. Bu devrede genlikler gerçek sayılar olduğu için sağ ve sol yeterli. Daha genel bir devrede okların düzlemde başka yönlere de bakması gerekir.",
    "İlk Hadamard kapısı, kısaca H, |0⟩ durumunu iki eşit genliğe ayırır. İkinci H’den sonra |0⟩ çıkışına gelen katkılar +½ ve +½ olur. Her yarım, iki kapıdan gelen 1/√2 çarpanlarının ürünüdür. |1⟩ çıkışına gelen ikinci katkı ise −½ olur. İki satırın oklarını birer kez çizerek hangi sonucu hiç göremeyeceğini bul.",
    "Şimdi iki H arasına Z kapısını koy. Z, |1⟩ kolunu −1 ile çarpar. Bu değişiklik tek başına iki kolun ölçüm olasılıklarını değiştirmez. Son H, |1⟩ kolundan |1⟩ çıkışına giderken bir eksi daha getirir. İki eksinin çarpımı artı olduğundan bu çıkışta artık iki ok da sağa bakar. Hangi satırın söndüğünü karşılaştır.",
    "Peki ilk kapıdan sonra gerçekten ölçersen? Standart tabanda ya |0⟩ ya |1⟩ kalır. İkinci H bu iki olasılığın her birinden eşit sıklıkta 0 ve 1 üretir. Sonucun yazılı olduğu kâğıdı okumadan atsan bile girişimi geri getiremezsin. Bu farkı ara ölçüm atölyesinde, aynı devreyi pek çok kez hazırlayarak sınayabilirsin.",
  ],
  core: [
    {
      heading: "Kübit ve Bloch küresi",
      body:
        "Bir kübitin <strong>saf durumunu</strong> α|0⟩ + β|1⟩ biçiminde yaz. α ve β genliklerdir. Karmaşık olabilirler ve |α|² + |β|² = 1 koşulunu sağlarlar. İkisini aynı evreyle çarpmak ölçüm olasılıklarını değiştirmez. Geriye iki açı kalır. Bloch küresinde θ kuzeyden ne kadar uzaklaştığını, φ eksen çevresindeki yönü gösterir. Kuzey kutbu |0⟩, güney kutbu |1⟩ durumudur. Ekvator boyunca standart tabandaki olasılıklar eşittir. Animasyondaki iki ara durum |+⟩ ve |−⟩, ekvatorun karşılıklı iki ucunda durur. Aralarındaki farkı görmek için X tabanında ölç.",
      formula: "|ψ⟩ = cos(θ/2)|0⟩ + e<sup>iφ</sup> sin(θ/2)|1⟩",
      formulaNote: "Yarım açıya dikkat: θ = 180° kürenin öbür ucu, yani |1⟩ demektir. Bloch vektörü r = (sin θ cos φ; sin θ sin φ; cos θ).",
    },
    {
      heading: "Ölçüm, Born kuralı ve taban seçimi",
      body:
        "Bir sonucun olasılığını <strong>Born kuralı</strong> verir. Önce durumun, ölçmek istediğin yöndeki bileşenini bul. Sonra bu bileşenin mutlak değerinin karesini al. Standart Z tabanında |0⟩ olasılığı |α|²’dir. |+⟩ ve |−⟩ için bu değer ½ çıkar. X tabanında ise |+⟩ sonucunun olasılığı bu iki durumda sırasıyla 1 ve 0 olur. Bir H uygulayıp Z tabanında ölçmek de aynı olasılıkları verir. Devrenin son kapısı bu yüzden baştaki sayımın gizlediği işareti görünür kılar.",
      formula: "p₊ = |⟨e₊|ψ⟩|² = (1 + r·n)/2",
      formulaNote: "n ölçüm ekseni, r Bloch vektörü. N atışta sayımın standart sapması √(Np₊(1 − p₊)); p₊ 0 ya da 1 ise sonuç kesindir.",
    },
    {
      heading: "Tensör çarpımı, CNOT ve dolanıklık",
      body:
        "İki kübit birlikte dört taban durumundan oluşan bir uzayda yaşar: |00⟩, |01⟩, |10⟩, |11⟩. Genel durum, <strong>tensör çarpımı</strong> uzayında dört genlikle yazılır; n kübitte bu 2ⁿ genlik eder. Bazı durumlar iki ayrı kübitin çarpımıdır, örneğin |+⟩⊗|+⟩. Bazıları değildir: H ve ardından <strong>CNOT</strong> (kontrol 1 ise hedefi çeviren kapı) |00⟩'ı Bell durumu (|00⟩ + |11⟩)/√2'ye götürür. Bu durumu hiçbir a, b, c, d için (a|0⟩ + b|1⟩)⊗(c|0⟩ + d|1⟩) biçiminde yazamazsın; buna <strong>dolanıklık</strong> denir. Dolanıklığı ölçmenin bir yolu, kübitlerden birini tek başına ele almaktır: Bell durumunda q0'ın indirgenmiş yoğunluk matrisi I/2 olur, saflığı Tr ρ² = 0,5 ve entropisi tam 1 bittir. Çarpım durumunda ise saflık 1, entropi 0'dır.",
      formula: "S(ρ<sub>A</sub>) = −Σ λ<sub>i</sub> log₂ λ<sub>i</sub>",
      formulaNote: "λ<sub>i</sub>, alt sistemin yoğunluk matrisinin özdeğerleri. Saf iki kübitlik bir durumda S = 0 çarpım durumu, S = 1 bit en dolanık durumdur.",
    },
    {
      heading: "CHSH: klasik sınır 2, kuantum sınırı 2√2",
      body:
        "Alice iki ayardan birini (a ya da a′), Bob da iki ayardan birini (b ya da b′) seçip ±1 sonuç ölçsün. Sonuçlar önceden belirlenmiş ortak bir \"talimattan\" geliyorsa (yerel gizli değişkenler), dört bağıntının S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′) birleşimi hiçbir zaman 2'yi aşamaz: her talimat için ifade ya +2 ya −2 olur, ortalaması da bu aralıkta kalır. Bell durumu Φ⁺ için kuantum mekaniği, x–z düzlemindeki ölçüm yönleri arasında E(a,b) = cos(a − b) verir. a = 0°, a′ = 90°, b = 45°, b′ = −45° seçilince dört terim ±0,707 olur ve S = 2√2 ≈ 2,83'e ulaşır. Boris Tsirelson kuantum mekaniğinin bunun ötesine geçemeyeceğini gösterdi. Önemli bir ayrıntı: Alice'in kendi sonuçları her durumda yarı yarıya rastgeledir; bağıntı ancak iki taraf verilerini karşılaştırınca görünür, bu yüzden dolanıklıkla haber gönderilemez.",
      formula: "|S| ≤ 2 (yerel)  ·  |S| ≤ 2√2 (kuantum)",
      formulaNote: "Φ⁺ için E(a,b) = cos(a − b); tekli durum Ψ⁻ için E(a,b) = −cos(a − b) ve S = −2√2.",
    },
    {
      heading: "Girişimle hesap: Deutsch–Jozsa ve Grover",
      body:
        "Deutsch–Jozsa probleminde fonksiyonun bütün girdilere aynı yanıtı verdiğini veya tam yarısına 1 verdiğini önceden bilirsin. Devre her girdiye (−1)<sup>f(x)</sup> işaretini verir. Son H kapılarından sonra |0…0⟩ genliği bu işaretlerin ortalamasıdır. Aynı işaretler ±1 verir. Eşit sayıda artı ve eksi ise birbirini götürür. Grover aramasında başka bir hedef var. İşaretli öğelerin genliğini yineleme yoluyla büyütüyorsun. N adaydan M tanesi işaretliyse sin θ = √(M/N) al. İşaretli ve işaretsiz durumları temsil eden iki eksenin düzleminde her adım 2θ döndürür. İlk başarı tepesine yaklaşırken durmak için toplam açıyı 90°’ye en yakın yapan adımı seç.",
      formula: "P(k) = sin²((2k + 1)θ),  k<sub>en iyi</sub> = ⌊π/(4θ)⌋",
      formulaNote: "N = 32 ve M = 1 için θ yaklaşık 10,18°. Dört adımın sonunda başarı olasılığı 0,999182. Beşinci adımda 0,859637’ye iner. Burada maliyeti, işaretli öğeyi tanıyan fonksiyona yapılan sorgularla ölçüyoruz.",
    },
  ],
  lab: {
    intro:
      "Kübit ve Bloch küresi bölümünde önce <strong>H → H</strong>, sonra <strong>H → Z → H</strong> düğmesine dokun. Kürenin kutbu ile 0 ve 1 olasılıklarını karşılaştır. Ardından <a href='#ara-olcum-atolyesi'>araya bir ölçüm koy</a>. Her iki deneyde de başlangıç |0⟩ olsun. Kuramsal olasılık, devreyi çok kez hazırladığında beklenen payı verir. Ölçüm sayısı sonlu olduğunda gözlediğin payın bundan ne kadar saptığını da görebilirsin.",
    experiments: [
      {
        title: "Evre görünmez mi?",
        predict: "H kapısından sonra T eklediğinde ekvatordaki ok döner. Bu dönüşü hangi ölçümde fark edersin, Z’de mi X’te mi?",
        do: "Kübit bölümünde H sonra T düğmesini seç. Önce Z tabanındaki kuramsal olasılığı oku. Ardından ölçüm tabanını X yap ve aynı değere tekrar bak.",
        observe: "Z tabanında 0 olasılığı 0,5 kalıyor. X tabanında |+⟩ olasılığı yaklaşık 0,8536. İlk tohumla bin denemede sırasıyla 505 ve 858 isabet görülüyor.",
        explain: "T kapısıyla bağıl evre 45° artar. Ok ekvator üzerinde kaldığından z bileşeni değişmez. X yönünde ise x = cos 45° olur. Böylece (1 + x) / 2 ≈ 0,8536 elde edersin. T’yi kaldırırsan X tabanındaki |+⟩ olasılığı yeniden 1 olur.",
      },
      {
        title: "Bell bağıntıları klasik sınırı aşar",
        predict: "Kübitler ortak bir talimatla davransaydı |S| en çok 2 olurdu. Dolanık Bell durumu, dolanık olmayan bir çarpım durumu ve ölçülmüş bir Bell durumu ne verir?",
        do: "İkinci sekme Bell Φ⁺ devresi (H, CNOT) ve en iyi açılarla (0°, 90°, 45°, −45°) açılır. S'yi oku; sonra sırayla \"Tekli Ψ⁻: X, H, CNOT, Z\", \"Çarpım durumu: H, H\" ve \"Bell, sonra q0 ölçülür\" hazırlarını dene.",
        observe: "Φ⁺: ölçülen S = +2,896 ± 0,044, kesin +2,8284, 2'nin 20,5 σ üstünde; saflık 0,5000, entropi 1,0000 bit. Ψ⁻: −2,852 ± 0,044 (kesin −2,8284). Çarpım durumu: entropi 0,0000 bit, kesin S = +1,4142, ölçülen +1,382 ± 0,055. Ara ölçümden sonra: kesin yine +1,4142, ölçülen +1,422 ± 0,055; ikisi de 2'nin on σ'dan fazla altında.",
        explain: "Φ⁺ için E = cos(a − b); seçilen açılarda dört terim ±0,707 toplanır ve S = 2√2, yani Tsirelson sınırı olur. Tekli durumda işaretler tersine döner. q0'ı ölçmek dolanıklığı bozar: geriye |00⟩ ya da |11⟩ kalır, E = cos a·cos b olur ve S bu açılarda √2'ye iner. Çarpım durumları hiçbir açıda 2'yi aşamaz.",
      },
      {
        title: "Tek sorgu ile dokuz sorgu",
        predict: "n = 4 bitlik girdide (16 olası x) klasik deterministik bir algoritma f'nin sabit mi dengeli mi olduğuna en kötü durumda kaç sorguda kesin karar verir?",
        do: "Üçüncü sekmede \"Klasik en kötü durum, n = 4\" hazırını seç; aşama grafiğini incele. Sonra \"Sabit f, n = 4\"e geç.",
        observe: "f(0…15) = 0000 0000 1111 1111; klasik sıralı arama 9 sorgu → dengeli, kuram 9. Kuantum: tek sorgudan sonra P(|0…0⟩) = 0,000000, atışlar 0 / 1000 → dengeli. Sayfa n = 4 için 12 872 fonksiyonun hepsini tarar: kuantum hata sayısı 0. Sabit f'de P = 1,000000, 1000 / 1000 → sabit.",
        explain: "Klasik algoritma ilk sekiz girdide hep 0 görür; dokuzuncu bakmadan f sabit de olabilir, dengeli de: 2ⁿ⁻¹ + 1 = 9. Kuantumda kahin her genliğe (−1)<sup>f(x)</sup> koyar, son Hadamard'lar |0…0⟩ genliğini 2⁻ⁿ Σ(−1)<sup>f(x)</sup> yapar: dengeli f'de toplam sıfırdır, yani yıkıcı girişim.",
      },
      {
        title: "Grover: ne zaman durmalı?",
        predict: "N = 32 öğede tek işaretli öğe var. Yineleme sayısı arttıkça başarı olasılığı hep artar mı?",
        do: "Dördüncü sekmenin varsayılanında (k = 4) başarıyı oku, \"Bir yineleme\" ile k = 5'e geç. Sonra \"Aşırı dönme: 2k<sub>en iyi</sub> + 1\" hazırını, ardından \"N = 256\" ve \"N = 256, gürültü 0,02\" hazırlarını dene.",
        observe: "k = 4: P = 0,999182 (formül de 0,999182); klasik ortalama 16,32 ± 0,15 sorgu. k = 5: 0,859637. k = 9: 0,054175, atışlar 51/1000. N = 256: θ = 3,58°, k<sub>en iyi</sub> = 12, P = 0,999947, klasik 127,22 ± 1,18. Gürültüyle atışlar 0,8020 ± 0,0130, beklenen 0,7855.",
        explain: "Her yineleme durumu 2θ döndürür; (2k + 1)θ 90°'yi geçince durum hedeften uzaklaşır. N sekiz kat büyüyünce en iyi k yalnız üç kat büyüdü (4'ten 12'ye; √8 ≈ 2,8), klasik beklenti ise yaklaşık sekiz kat (16,5'ten 128,5'e): karesel hızlanma. Gürültü her adımda tutarlılığı (1 − p) çarpanıyla eritir: 0,98<sup>12</sup> = 0,7847.",
      },
    ],
  },
  wow: [
    {
      title: "Elli kübit, on sekiz petabayt",
      body:
        "Bir kübit eklediğinde her eski dizinin sonuna 0 veya 1 gelebilir. Dolayısıyla genel bir saf durumu tüm genliklerini listeleyerek temsil edersen liste her adımda iki katına çıkar. Karmaşık sayı başına 16 bayt ayırdığında 30 kübit yaklaşık 17 gigabayt, 50 kübit 18 petabayt bellek ister. Özel yapısı olan bazı durumlar çok daha kısa yazılabilir.",
    },
    {
      title: "16 girdi, 12 872 fonksiyon",
      body:
        "Dört bitlik girdide 2 sabit fonksiyon ve 16 girdiden tam 8'ine 1 veren C(16, 8) = 12 870 dengeli fonksiyon vardır. Deutsch–Jozsa sekmesi bunların hepsini tek tek çalıştırır: kuantum algoritması 12 872 fonksiyonun hiçbirinde yanılmaz ve her biri için kahini yalnız bir kez çağırır. Klasik sıralı algoritmanın en kötü durumu ise 9 sorgudur.",
    },
    {
      title: "Bir adım fazla atarsan",
      body:
        "32 kutudan birinde bilye saklı olsun. Grover aramasında dört adım sonunda işaretli kutuyu bulma olasılığı yaklaşık %99,9. Dokuzuncu adımda bu oran %5,4’e iner. Dönmeyi sürdürdüğünde hedefin yanından geçip uzaklaşırsın. Rastgele bir kutu seçmenin başarı olasılığıysa %3,125.",
    },
  ],
  worked: {
    title: "256 öğede Grover araması",
    prompt:
      "256 adaydan biri işaretli. Bir arkadaşın 12 Grover adımında durmak, öteki bir adım daha atmak istiyor. Hangisi ilk başarı tepesine daha yakın? Her adımda %2 olasılıkla durumun tümüyle rastgele hâle geldiği modeli de dene.",
    steps: [
      "İşaretli eksendeki başlangıç bileşeni √(1/256) = 1/16. Bu yüzden θ = arcsin(1/16) ≈ 3,58°. Başlangıçta işaretsiz eksenden θ kadar uzaktasın. Her sorguyla yapılan tam yineleme 2θ daha ekler.",
      "İlk tepenin yerini bulmak için (2k + 1)θ = π/2 denklemini çöz. Açıyı radyan cinsinden kullanınca k = π/(4θ) − ½ ≈ 12,06 çıkar. İlk tepeye en yakın tam sayı 12.",
      "İki komşuyu da dene. 11, 12 ve 13 adım için sin²((2k + 1)θ) değerleri sırasıyla 0,982583, 0,999947 ve 0,986186. On üçüncü adımda açı 90°’yi aşar.",
      "Klasik aramada adayları tekrar etmeden sırayla denersen işaretli öğe 1. sıradan 256. sıraya kadar her yerde eşit olasılıkla bulunabilir. İlk isabete kadar ortalama (1 + 256) / 2 = 128,5 sorgu yaparsın.",
      "On iki adımda hiç bozulma olmama olasılığı 0,98¹² ≈ 0,7847. Bu durumda başarı olasılığı 0,999947. Kalan denemelerde rastgele seçimin 1/256 olasılığını kullan. Ağırlıklı ortalama yaklaşık 0,7855.",
      "Grover bölümünde 256 adaylık örneği gürültülü ve gürültüsüz çalıştır. Kuramsal oranı bin denemede ölçülen oranla karşılaştır. Tohumu değiştirince hangisi yerinde kalıyor?",
    ],
    result:
      "256 aday ve tek işaretli öğe için 12 yineleme, ideal modelde yaklaşık 0,999947 başarı olasılığı verir. Klasik sıralı aramada ortalama 128,5 sorgu gerekir. Her yinelemeye sayfanın %2 gürültü modelini ekleyince başarı olasılığı 0,7855’e düşer. Bin ölçümde beklenen yaklaşık 786 isabet ile tek bir benzetimin saydığı isabetler arasında rastgele fark oluşabilir.",
  },
  misconceptions: [
    {
      myth: "Kübit aynı anda hem 0 hem 1 olduğu için kuantum bilgisayar bütün cevapları paralel hesaplayıp okur.",
      truth:
        "Ölçüm, 2ⁿ genliğin içinden yalnız tek bir sonuç verir; genlikleri doğrudan okuyamazsın. Hızlanma, yanlış cevapların genliklerini girişimle söndüren dikkatli tasarımdan gelir. Deutsch–Jozsa'da dengeli f için |0…0⟩ olasılığının tam sıfır olması bunun en temiz örneğidir.",
    },
    {
      myth: "Dolanıklık sayesinde ışıktan hızlı mesaj gönderilebilir.",
      truth:
        "Bell durumunda q0 tek başına tamamen rastgeledir: indirgenmiş yoğunluk matrisi I/2, Bob ne yaparsa yapsın Alice'in sayımları yarı yarıyadır. CHSH bağıntısı ancak iki taraf sonuçlarını sıradan bir kanaldan karşılaştırınca görünür.",
    },
    {
      myth: "Kuantum bilgisayarlar bütün şifreleri kırar.",
      truth:
        "Shor'un algoritması, büyük ve hata düzeltmeli bir makine kurulursa RSA'yı ve eliptik eğri gibi açık anahtarlı sistemleri tehdit eder; bu yüzden kuantuma dayanıklı (post-kuantum) şifreler geliştiriliyor. Simetrik şifrelere karşı Grover yalnız karesel hızlanma sağlar; anahtarı uzatmak bunu dengeler.",
    },
    {
      myth: "Grover'ı ne kadar uzun çalıştırırsan sonuç o kadar iyi olur.",
      truth:
        "Başarı sin²((2k + 1)θ) ile salınır. N = 32'de k = 4'te 0,999182 olan başarı, k = 5'te 0,859637'ye, k = 9'da 0,054175'e düşer. Doğru k'yı bilmek için işaretli öğe sayısını (M) yaklaşık bilmek gerekir.",
    },
  ],
  glossary: [
    { term: "Kübit", definition: "İki durumlu bir kuantum sistemi; durumu α|0⟩ + β|1⟩ biçiminde, |α|² + |β|² = 1 koşuluyla iki karmaşık genlikle yazılır." },
    { term: "Bloch küresi", definition: "Tek kübitin saf durumlarını birim küre üzerindeki noktalara eşleyen gösterim; kapılar bu kürenin dönmeleridir." },
    { term: "Born kuralı", definition: "Bir ölçüm sonucunun olasılığının, durumun o sonuca karşılık gelen taban durumuna izdüşen genliğinin mutlak karesi olduğunu söyleyen kural." },
    { term: "Tensör çarpımı", definition: "Alt sistemlerin uzaylarını birleştiren işlem; n kübitin uzayı 2ⁿ boyutludur." },
    { term: "CNOT", definition: "Kontrol kübiti 1 iken hedef kübiti çeviren iki kübitlik kapı; Hadamard ile birlikte dolanıklık üretir." },
    { term: "Dolanıklık", definition: "Saf bir ortak durumu, parçaların ayrı saf durumlarının tensör çarpımı biçiminde yazamama özelliği. Karışık durumda çarpım durumlarının olasılıklı karışımı da yetmez." },
    { term: "Kahin (oracle)", definition: "Algoritmanın içini görmeden yalnız sorgulayabildiği kara kutu fonksiyon; karmaşıklık burada sorgu sayısıyla ölçülür." },
    { term: "Dekoherans", definition: "Kübitin çevresiyle etkileşerek bağıl evre bilgisini, dolayısıyla girişim yeteneğini kaybetmesi." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Bu sayfanın matematiği tümüyle <strong>Lineer Cebir</strong>'dir: durumlar karmaşık vektörler, kapılar üniter matrisler, ölçüm izdüşüm operatörleri, iki kübit tensör çarpımı. Fizik bölümlerinde <strong>Kuantum Mekaniği I</strong> spin-½ ve Stern–Gerlach deneyiyle aynı Bloch küresine varır; bilgisayar ve elektrik mühendisliği bölümlerinde seçmeli <strong>Kuantum Bilgi ve Hesaplama</strong> dersleri genellikle Nielsen ve Chuang'ın kitabını izler. Sonraki adımlar kuantum Fourier dönüşümü ve evre kestirimi, onların üzerine kurulan Shor algoritması, yoğunluk matrisleri ve kuantum kanallar, karmaşıklık kuramında BQP sınıfıdır.",
      "Sayfadaki gürültü modeli bilerek basit tutuldu: gerçek donanımda hatalar kapıya, kübite ve zamana bağlıdır, ölçüm de kusurludur. <strong>Kuantum hata düzeltme</strong> bir mantıksal kübiti çok sayıda fiziksel kübite yayarak hataları bilgiyi bozmadan bulur ve düzeltir; ölçeklenebilir bir kuantum bilgisayarın asıl mühendislik problemi budur. Buradaki CHSH benzetimi de ideal algılayıcılar varsayar; gerçek Bell testlerinde algılama verimi ve ölçüm ayarlarının uzayca ayrılması ayrıca sağlanmalıdır.",
    ],
    topics: ["Üniter matrisler ve tensör çarpımı", "Yoğunluk matrisleri", "Kuantum Fourier dönüşümü", "Shor algoritması", "Kuantum hata düzeltme", "BQP ve sorgu karmaşıklığı", "Bell testleri"],
  },
  quiz: [
    {
      question: "Grover aramasında liste uzunluğu N, 4 katına çıkarılıyor (M = 1). En iyi yineleme sayısı yaklaşık kaç katına çıkar?",
      options: ["Değişmez", "2 katına", "4 katına", "16 katına"],
      answer: 1,
      explanation: "k<sub>en iyi</sub> ≈ (π/4)√N; √4 = 2. Klasik arama ise N ile, yani 4 kat büyür. Sayfada N = 64'ten 256'ya çıkınca k<sub>en iyi</sub> 6'dan 12'ye çıkar. Hızlanma üstel değil, kareseldir.",
    },
    {
      question: "n = 10 bitlik girdide (1024 olası x), klasik deterministik bir algoritma f'nin sabit mi dengeli mi olduğuna en kötü durumda kaç sorguda kesin karar verir?",
      options: ["10", "512", "513", "1024"],
      answer: 2,
      explanation: "İlk 512 girdi hep aynı değeri verebilir; bu durumda f hâlâ sabit de dengeli de olabilir. Bir girdi daha bakmak kararı kesinleştirir: 2ⁿ⁻¹ + 1 = 513. Deutsch–Jozsa'ya tek sorgu yeter. Rastgele soran klasik bir algoritma ise birkaç sorguyla yetinip küçük bir hata olasılığını kabul eder; hatayı tamamen sıfırlamak yine 513 sorgu ister.",
    },
    {
      question: "Bell durumunda q0, CHSH ölçümünden önce Z tabanında ölçülürse ve açılar aynı kalırsa (0°, 90°, 45°, −45°) |S| ne olur?",
      options: ["2√2 olarak kalır", "√2'ye iner", "Tam 2 olur", "0 olur"],
      answer: 1,
      explanation: "Ölçüm dolanıklığı bozar; geriye yarı yarıya |00⟩ ya da |11⟩ kalır. Bu karışımda E(a,b) = cos a·cos b'dir: a′ = 90° olan iki terim sıfırlanır, kalan ikisi 0,707 eder ve S = √2 ≈ 1,4142. Sayfada \"Bell, sonra q0 ölçülür\" hazırı tam bunu gösterir.",
    },
  ],
  next: [
    { href: "kuantum-mekanigi.html", title: "Kuantum Çift Yarık: Tek Tek Parçacıklarla Girişim", why: "Genliklerin toplanıp olasılığın kareden geldiği yer: Deutsch–Jozsa ve Grover'ın dayandığı girişim, burada tek tek parçacıklarla ekrana düşüyor." },
    { href: "lineer-cebir-ve-ozdegerler.html", title: "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum", why: "Kapıların matris, ölçümün izdüşüm, dolanıklık entropisinin özdeğer olduğu dilin kendisi: matrisler, alt uzaylar ve spektrum." },
    { href: "algoritma-karmasikligi.html", title: "Algoritma Karmaşıklığı ve Ölçeklenme: Sınıflar, NP ve Yaklaşık Çözümler", why: "√N ile N ve 2ⁿ ile n arasındaki farkı büyüme sınıfları, P ve NP üzerinden ölç; karesel hızlanmanın nereye düştüğünü gör." },
    { href: "asal-rsa.html", title: "Asal Sayılar ve RSA: Elekten Şifreye", why: "Shor algoritmasının hedef aldığı şifre: iki asalı çarpmanın kolay, çarpımı ayırmanın zor olduğu asimetri." },
  ],
  sources: [
    { title: "Cleve, Ekert, Macchiavello ve Mosca · Quantum Algorithms Revisited (1998)", url: "https://arxiv.org/abs/quant-ph/9708016", note: "Makalenin Deutsch–Jozsa algoritması bölümü, sabit ve dengeli fonksiyonları tek sorguyla ayıran kuantum devresini türetir (İngilizce)." },
    { title: "Wikipedia · Quantum computing", url: "https://en.wikipedia.org/wiki/Quantum_computing", note: "Kübit, girişim ve dekoherans; tarihçe: Benioff 1980, Manin ve Feynman, Deutsch 1985, Shor 1994, Grover 1996, 1998'de iki kübitlik ilk gösterim (İngilizce)." },
    { title: "Wikipedia · Deutsch–Jozsa algorithm", url: "https://en.wikipedia.org/wiki/Deutsch%E2%80%93Jozsa_algorithm", note: "Deutsch 1985, Deutsch–Jozsa 1992, Cleve ve arkadaşlarının 1998 iyileştirmesi; klasik en kötü durum 2ⁿ⁻¹ + 1 ve rastgele algoritmanın hata sınırı (İngilizce)." },
    { title: "Wikipedia · CHSH inequality", url: "https://en.wikipedia.org/wiki/CHSH_inequality", note: "Clauser, Horne, Shimony ve Holt 1969; klasik sınır 2 ve Tsirelson sınırı 2√2 (İngilizce)." },
    { title: "Wikipedia · Bell test", url: "https://en.wikipedia.org/wiki/Bell_test", note: "Freedman ve Clauser 1972, Aspect'in 1982 Orsay deneyleri, 2015'teki açık kapısız testler ve 2022 Nobel Fizik Ödülü (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
