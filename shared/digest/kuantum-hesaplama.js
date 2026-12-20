window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kuantum-hesaplama"] = {
  "predict": "Seçtiğin devrede oklar hangi çıkışta birbirini götürecek? İki H arasında ölçüm yapmazsan son ölçümde 1 görme olasılığın kaç?",
  "transfer": {
    "prompt": "Bir kutuda iki H arasına gizlice Z tabanında ölçüm eklenmiş. Diğerinde ölçüm yok. İki kutuda da 90° ayarında yaklaşık yarı yarıya sonuç aldın. Daha ayırt edici bir deneme tasarla. Tek ölçüm sana yeter mi?",
    "answer": "Açıyı 0° yaparım. Ölçümsüz ideal kutu hep 0, arada ölçen kutu 0 veya 1 verir. Bir kez 1 görmek ideal modelde ölçümsüz seçeneği eler. Tek 0 ise her iki kutuda da çıkabilir. Çok sayıda denemede sonuçların dağılımını karşılaştırırım."
  },
  "moments": {
    "Doğrudan geç": {
      "at": 780,
      "question": "İkinci okun ucunun başladığın noktaya döndüğü satır hangisi? Bu satırın toplam genliği kaç?",
      "description": "1 satırında ilk ok yarım birim sağa, ikinci ok yarım birim sola gidiyor. Toplam genlik sıfır. 0 satırında iki yarım adım aynı yönde."
    },
    "Z kapısı": {
      "at": 780,
      "question": "Z kapısı araya girince 1 satırındaki iki ok neden aynı yöne baktı?",
      "description": "Z alt kolun işaretini çevirdi. İkinci H, alt koldan 1 çıkışına gelen katkının işaretini bir daha çevirdi. İki yarım adım da sağa gidiyor."
    }
  },
  "slug": "kuantum-hesaplama",
  "title": "Kuantum Hesaplama: Kübit, Dolanıklık ve Girişim",
  "field": "Bilgisayar Bilimi",
  "level": "Lisans",
  "minutes": 40,
  "tagline": "İki Hadamard kapısı arasındaki açıyı değiştir. Genlik okları birbirini ne zaman götürüyor? Araya ölçüm koyunca sonucun neden değiştiğini gör.",
  "hook": "Aynı kapıyı iki kez uygulayınca belirsizlik nasıl kaybolur? Her denemeye 0 durumunda başlıyorsun. Bir Hadamard kapısından sonra ölçersen 0 ve 1 eşit olasılıklı. Peki ölçmeyi erteleyip aynı kapıyı bir kez daha uygularsan hangi sonucu alırsın?",
  "bigIdea": "Genlikleri yönlü oklar olarak düşün. İki yarım ok aynı yöne baktığında toplam uzunluk bir olur. Ters yöndeyse sıfır. Ölçüm olasılığını bulurken önce okları toplar, sonra toplamın uzunluğunun karesini alırsın.",
  "story": [
    "Önce iki oku kâğıda çiz. Birincisi yarım birim sağa gitsin. İkinciyi birincinin ucundan başlat. Sağa çizersen başlangıçtan bir birim uzaklaşırsın. Sola çizersen başladığın yere dönersin. Bu devrede genlikler gerçek sayılar olduğu için sağ ve sol yeterli. Daha genel bir devrede okların düzlemde başka yönlere de bakması gerekir.",
    "İlk Hadamard kapısı, kısaca H, |0⟩ durumunu iki eşit genliğe ayırır. İkinci H’den sonra |0⟩ çıkışına gelen katkılar +½ ve +½ olur. Her yarım, iki kapıdan gelen 1/√2 çarpanlarının ürünüdür. |1⟩ çıkışına gelen ikinci katkı ise −½ olur. İki satırın oklarını birer kez çizerek hangi sonucu hiç göremeyeceğini bul.",
    "Şimdi iki H arasına Z kapısını koy. Z, |1⟩ kolunu −1 ile çarpar. Bu değişiklik tek başına iki kolun ölçüm olasılıklarını değiştirmez. Son H, |1⟩ kolundan |1⟩ çıkışına giderken bir eksi daha getirir. İki eksinin çarpımı artı olduğundan bu çıkışta artık iki ok da sağa bakar. Hangi satırın söndüğünü karşılaştır.",
    "Peki ilk kapıdan sonra gerçekten ölçersen? Standart tabanda ya |0⟩ ya |1⟩ kalır. İkinci H bu iki olasılığın her birinden eşit sıklıkta 0 ve 1 üretir. Sonucun yazılı olduğu kâğıdı okumadan atsan bile girişimi geri getiremezsin. Bu farkı ara ölçüm atölyesinde, aynı devreyi pek çok kez hazırlayarak sınayabilirsin."
  ],
  "core": [
    {
      "heading": "İlk kapıdan sonra neyi biliyorsun?",
      "body": "Başlangıçtaki kübiti |0⟩ ile gösterelim. H harfi Hadamard kapısını gösteriyor. İlk H’den sonra |0⟩ ve |1⟩ için birer <strong>genlik</strong> var. İkisinin de değeri 1/√2. Şimdi bu iki seçenekten hangisini gördüğünü ölçersen her biri için (1/√2)² = ½ bulursun. Henüz ölçmediysen iki genliğin birbirine göre yönü de önemli.",
      "formula": "|ψ⟩ = cos(θ/2)|0⟩ + e<sup>iφ</sup> sin(θ/2)|1⟩",
      "formulaNote": "Yarım açıya dikkat: θ = 180° kürenin öbür ucu, yani |1⟩ demektir. Bloch vektörü r = (sin θ cos φ; sin θ sin φ; cos θ).",
      "more": "Kübitin durumunu bir küre üzerinde göster",
      "further": [
        "Bir kübitin <strong>saf durumunu</strong> α|0⟩ + β|1⟩ biçiminde yaz. α ve β genliklerdir. Karmaşık olabilirler ve |α|² + |β|² = 1 koşulunu sağlarlar. İkisini aynı evreyle çarpmak ölçüm olasılıklarını değiştirmez. Geriye iki açı kalır. Bloch küresinde θ kuzeyden ne kadar uzaklaştığını, φ eksen çevresindeki yönü gösterir. Kuzey kutbu |0⟩, güney kutbu |1⟩ durumudur. Ekvator boyunca standart tabandaki olasılıklar eşittir. Animasyondaki iki ara durum |+⟩ ve |−⟩, ekvatorun karşılıklı iki ucunda durur. Aralarındaki farkı görmek için X tabanında ölç."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İkinci kapıda iki yolu birleştir",
      "body": "İkinci H, 0 çıkışına iki koldan da +½ getirir. Toplam 1. Aynı kapı 1 çıkışına üstten +½, alttan −½ getirir. Toplam 0. Bir sonuç güçlenirken diğeri söner. Buna <strong>girişim</strong> denir. Eksi işareti okun yönünü anlatır. Olasılıklar ise sıfır ile bir arasındadır.",
      "more": "Araya başka bir açı koyarsan",
      "further": [
        "Alt kolu φ kadar döndür. Toplam genlikler (1 + e<sup>iφ</sup>)/2 ve (1 − e<sup>iφ</sup>)/2 olur. Uzunlukların kareleri cos²(φ/2) ile sin²(φ/2) eder. Toplamları her açıda birdir."
      ]
    },
    {
      "heading": "Arada ölçmenin bedeli",
      "body": "İlk H’den sonra 0 ile 1’i ayırt eden bir ölçüm yap. Buna <strong>Z tabanında ölçüm</strong> diyoruz. Sonuç 0 da olsa 1 de olsa, o durumdan sonra uygulanan H iki sonuca eşit olasılık verir. İlk ölçümün sonucuna bakmasan bile artık iki dalı birbirini götüren oklar gibi toplayamazsın. Z kapısı ise bir ölçüm yapmadan alt kolun işaretini değiştirir.",
      "formula": "p₊ = |⟨e₊|ψ⟩|² = (1 + r·n)/2",
      "formulaNote": "n ölçüm ekseni, r Bloch vektörü. N atışta sayımın standart sapması √(Np₊(1 − p₊)); p₊ 0 ya da 1 ise sonuç kesindir.",
      "more": "Ölçüm yönünü değiştir ve Born kuralını incele",
      "further": [
        "Bir sonucun olasılığını <strong>Born kuralı</strong> verir. Önce durumun, ölçmek istediğin yöndeki bileşenini bul. Sonra bu bileşenin mutlak değerinin karesini al. Standart Z tabanında |0⟩ olasılığı |α|²’dir. |+⟩ ve |−⟩ için bu değer ½ çıkar. X tabanında ise |+⟩ sonucunun olasılığı bu iki durumda sırasıyla 1 ve 0 olur. Bir H uygulayıp Z tabanında ölçmek de aynı olasılıkları verir. Devrenin son kapısı bu yüzden baştaki sayımın gizlediği işareti görünür kılar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki kübiti birlikte oku",
      "body": "İlk kübite H uygula. Sonra ilk kübit 1 ise öbürünü çeviren CNOT kapısını kullan. |00⟩ ile başladıysan, ikisini de Z tabanında ölçtüğünde 00 veya 11 görürsün. Tek başına ilk bitin sonucunu bilemezsin ama iki bitin aynı olacağını bilirsin. Bu uyum tek başına dolanıklığı kanıtlar mı? Farklı yönlerdeki ölçümleri de karşılaştır.",
      "formula": "S(ρ<sub>A</sub>) = −Σ λ<sub>i</sub> log₂ λ<sub>i</sub>",
      "formulaNote": "λ<sub>i</sub>, alt sistemin yoğunluk matrisinin özdeğerleri. Saf iki kübitlik bir durumda S = 0 çarpım durumu, S = 1 bit en dolanık durumdur.",
      "more": "Ortak durumdan Bell bağıntılarına",
      "further": [
        "İki kübit birlikte dört taban durumundan oluşan bir uzayda yaşar: |00⟩, |01⟩, |10⟩, |11⟩. Genel durum, <strong>tensör çarpımı</strong> uzayında dört genlikle yazılır; n kübitte bu 2ⁿ genlik eder. Bazı durumlar iki ayrı kübitin çarpımıdır, örneğin |+⟩⊗|+⟩. Bazıları değildir: H ve ardından <strong>CNOT</strong> (kontrol 1 ise hedefi çeviren kapı) |00⟩'ı Bell durumu (|00⟩ + |11⟩)/√2'ye götürür. Bu durumu hiçbir a, b, c, d için (a|0⟩ + b|1⟩)⊗(c|0⟩ + d|1⟩) biçiminde yazamazsın; buna <strong>dolanıklık</strong> denir. Dolanıklığı ölçmenin bir yolu, kübitlerden birini tek başına ele almaktır: Bell durumunda q0'ın indirgenmiş yoğunluk matrisi I/2 olur, saflığı Tr ρ² = 0,5 ve entropisi tam 1 bittir. Çarpım durumunda ise saflık 1, entropi 0'dır.",
        "Alice iki ayardan birini (a ya da a′), Bob da iki ayardan birini (b ya da b′) seçip ±1 sonuç ölçsün. Sonuçlar önceden belirlenmiş ortak bir \"talimattan\" geliyorsa (yerel gizli değişkenler), dört bağıntının S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′) birleşimi hiçbir zaman 2'yi aşamaz: her talimat için ifade ya +2 ya −2 olur, ortalaması da bu aralıkta kalır. Bell durumu Φ⁺ için kuantum mekaniği, x–z düzlemindeki ölçüm yönleri arasında E(a,b) = cos(a − b) verir. a = 0°, a′ = 90°, b = 45°, b′ = −45° seçilince dört terim ±0,707 olur ve S = 2√2 ≈ 2,83'e ulaşır. Boris Tsirelson kuantum mekaniğinin bunun ötesine geçemeyeceğini gösterdi. Önemli bir ayrıntı: Alice'in kendi sonuçları her durumda yarı yarıya rastgeledir; bağıntı ancak iki taraf verilerini karşılaştırınca görünür, bu yüzden dolanıklıkla haber gönderilemez.",
        "|S| ≤ 2 (yerel)  ·  |S| ≤ 2√2 (kuantum)",
        "Φ⁺ için E(a,b) = cos(a − b); tekli durum Ψ⁻ için E(a,b) = −cos(a − b) ve S = −2√2."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Girişimi bir hesapta kullan",
      "body": "Bazı işlemler sonucu doğrudan bir bite yazmak yerine seçili yolların işaretini değiştirir. Sonraki kapılar bu farkı ölçülebilir bir olasılık farkına dönüştürür. Son iki deneyde önce bir örüntüyü ayır, ardından hedef sonucun olasılığının ne zaman yükselip ne zaman yeniden düştüğünü izle.",
      "formula": "P(k) = sin²((2k + 1)θ),  k<sub>en iyi</sub> = ⌊π/(4θ)⌋",
      "formulaNote": "N = 32 ve M = 1 için θ yaklaşık 10,18°. Dört adımın sonunda başarı olasılığı 0,999182. Beşinci adımda 0,859637’ye iner. Burada maliyeti, işaretli öğeyi tanıyan fonksiyona yapılan sorgularla ölçüyoruz.",
      "more": "İki algoritmayı sorgu sayılarıyla karşılaştır",
      "further": [
        "Deutsch–Jozsa probleminde fonksiyonun bütün girdilere aynı yanıtı verdiğini veya tam yarısına 1 verdiğini önceden bilirsin. Devre her girdiye (−1)<sup>f(x)</sup> işaretini verir. Son H kapılarından sonra |0…0⟩ genliği bu işaretlerin ortalamasıdır. Aynı işaretler ±1 verir. Eşit sayıda artı ve eksi ise birbirini götürür. Grover aramasında başka bir hedef var. İşaretli öğelerin genliğini yineleme yoluyla büyütüyorsun. N adaydan M tanesi işaretliyse sin θ = √(M/N) al. İşaretli ve işaretsiz durumları temsil eden iki eksenin düzleminde her adım 2θ döndürür. İlk başarı tepesine yaklaşırken durmak için toplam açıyı 90°’ye en yakın yapan adımı seç.",
        "256 adaydan biri işaretli. Bir arkadaşın 12 Grover adımında durmak, öteki bir adım daha atmak istiyor. Hangisi ilk başarı tepesine daha yakın? Her adımda %2 olasılıkla durumun tümüyle rastgele hâle geldiği modeli de dene.",
        "İşaretli eksendeki başlangıç bileşeni √(1/256) = 1/16. Bu yüzden θ = arcsin(1/16) ≈ 3,58°. Başlangıçta işaretsiz eksenden θ kadar uzaktasın. Her sorguyla yapılan tam yineleme 2θ daha ekler.",
        "İlk tepenin yerini bulmak için (2k + 1)θ = π/2 denklemini çöz. Açıyı radyan cinsinden kullanınca k = π/(4θ) − ½ ≈ 12,06 çıkar. İlk tepeye en yakın tam sayı 12.",
        "İki komşuyu da dene. 11, 12 ve 13 adım için sin²((2k + 1)θ) değerleri sırasıyla 0,982583, 0,999947 ve 0,986186. On üçüncü adımda açı 90°’yi aşar.",
        "Klasik aramada adayları tekrar etmeden sırayla denersen işaretli öğe 1. sıradan 256. sıraya kadar her yerde eşit olasılıkla bulunabilir. İlk isabete kadar ortalama (1 + 256) / 2 = 128,5 sorgu yaparsın.",
        "On iki adımda hiç bozulma olmama olasılığı 0,98¹² ≈ 0,7847. Bu durumda başarı olasılığı 0,999947. Kalan denemelerde rastgele seçimin 1/256 olasılığını kullan. Ağırlıklı ortalama yaklaşık 0,7855.",
        "Grover bölümünde 256 adaylık örneği gürültülü ve gürültüsüz çalıştır. Kuramsal oranı bin denemede ölçülen oranla karşılaştır. Tohumu değiştirince hangisi yerinde kalıyor?",
        "256 aday ve tek işaretli öğe için 12 yineleme, ideal modelde yaklaşık 0,999947 başarı olasılığı verir. Klasik sıralı aramada ortalama 128,5 sorgu gerekir. Her yinelemeye sayfanın %2 gürültü modelini ekleyince başarı olasılığı 0,7855’e düşer. Bin ölçümde beklenen yaklaşık 786 isabet ile tek bir benzetimin saydığı isabetler arasında rastgele fark oluşabilir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href='#ara-olcum-atolyesi'>iki devre için tahminini kaydet</a>. Ardından aynı hazırlığı iki farklı yönde ölç. Benzetimde sonlu sayıda denemenin oranıyla kuramsal olasılığı ayrı ayrı oku.",
    "experiments": [
      {
        "title": "Evre görünmez mi?",
        "predict": "H’den sonra alt kolu 45° döndürürsen bu değişimi Z tabanındaki sonuçlarda mı, X tabanındaki sonuçlarda mı fark edersin?",
        "do": "Kübit bölümünde H sonra T düğmesini seç. Önce Z tabanındaki kuramsal olasılığı oku. Ardından ölçüm tabanını X yap ve aynı değere tekrar bak.",
        "observe": "Z tabanında 0 olasılığı 0,5 kalıyor. X tabanında |+⟩ olasılığı yaklaşık 0,8536. İlk tohumla bin denemede sırasıyla 505 ve 858 isabet görülüyor.",
        "explain": "T kapısıyla bağıl evre 45° artar. Ok ekvator üzerinde kaldığından z bileşeni değişmez. X yönünde ise x = cos 45° olur. Böylece (1 + x) / 2 ≈ 0,8536 elde edersin. T’yi kaldırırsan X tabanındaki |+⟩ olasılığı yeniden 1 olur."
      },
      {
        "title": "Bell bağıntıları klasik sınırı aşar",
        "predict": "İki kübit arasındaki bağıntıyı aynı yönlerde ve farklı yönlerde ölçüyorsun. Araya bir ölçüm koyarsan CHSH değerinin büyüklüğü nasıl değişir?",
        "do": "İkinci sekme Bell Φ⁺ devresi (H, CNOT) ve en iyi açılarla (0°, 90°, 45°, −45°) açılır. S'yi oku; sonra sırayla \"Tekli Ψ⁻: X, H, CNOT, Z\", \"Çarpım durumu: H, H\" ve \"Bell, sonra q0 ölçülür\" hazırlarını dene.",
        "observe": "Φ⁺: ölçülen S = +2,896 ± 0,044, kesin +2,8284, 2'nin 20,5 σ üstünde; saflık 0,5000, entropi 1,0000 bit. Ψ⁻: −2,852 ± 0,044 (kesin −2,8284). Çarpım durumu: entropi 0,0000 bit, kesin S = +1,4142, ölçülen +1,382 ± 0,055. Ara ölçümden sonra: kesin yine +1,4142, ölçülen +1,422 ± 0,055; ikisi de 2'nin on σ'dan fazla altında.",
        "explain": "Φ⁺ için E = cos(a − b); seçilen açılarda dört terim ±0,707 toplanır ve S = 2√2, yani Tsirelson sınırı olur. Tekli durumda işaretler tersine döner. q0'ı ölçmek dolanıklığı bozar: geriye |00⟩ ya da |11⟩ kalır, E = cos a·cos b olur ve S bu açılarda √2'ye iner. Çarpım durumları hiçbir açıda 2'yi aşamaz."
      },
      {
        "title": "Tek sorgu ile dokuz sorgu",
        "predict": "16 girişli bir işlevde ilk sekiz yanıt aynıysa sabit olduğuna karar verebilir misin? Dokuzuncu yanıt neyi kesinleştirir?",
        "do": "Üçüncü sekmede \"Klasik en kötü durum, n = 4\" hazırını seç; aşama grafiğini incele. Sonra \"Sabit f, n = 4\"e geç.",
        "observe": "f(0…15) = 0000 0000 1111 1111; klasik sıralı arama 9 sorgu → dengeli, kuram 9. Kuantum: tek sorgudan sonra P(|0…0⟩) = 0,000000, atışlar 0 / 1000 → dengeli. Sayfa n = 4 için 12 872 fonksiyonun hepsini tarar: kuantum hata sayısı 0. Sabit f'de P = 1,000000, 1000 / 1000 → sabit.",
        "explain": "Klasik algoritma ilk sekiz girdide hep 0 görür; dokuzuncu bakmadan f sabit de olabilir, dengeli de: 2ⁿ⁻¹ + 1 = 9. Kuantumda kahin her genliğe (−1)<sup>f(x)</sup> koyar, son Hadamard'lar |0…0⟩ genliğini 2⁻ⁿ Σ(−1)<sup>f(x)</sup> yapar: dengeli f'de toplam sıfırdır, yani yıkıcı girişim."
      },
      {
        "title": "Grover: ne zaman durmalı?",
        "predict": "Hedefi görme olasılığı neredeyse bire ulaştıktan sonra bir yineleme daha yaparsan başarı artmaya devam eder mi?",
        "do": "Dördüncü sekmenin varsayılanında (k = 4) başarıyı oku, \"Bir yineleme\" ile k = 5'e geç. Sonra \"Aşırı dönme: 2k<sub>en iyi</sub> + 1\" hazırını, ardından \"N = 256\" ve \"N = 256, gürültü 0,02\" hazırlarını dene.",
        "observe": "k = 4: P = 0,999182 (formül de 0,999182); klasik ortalama 16,32 ± 0,15 sorgu. k = 5: 0,859637. k = 9: 0,054175, atışlar 51/1000. N = 256: θ = 3,58°, k<sub>en iyi</sub> = 12, P = 0,999947, klasik 127,22 ± 1,18. Gürültüyle atışlar 0,8020 ± 0,0130, beklenen 0,7855.",
        "explain": "Her yineleme durumu 2θ döndürür; (2k + 1)θ 90°'yi geçince durum hedeften uzaklaşır. N sekiz kat büyüyünce en iyi k yalnız üç kat büyüdü (4'ten 12'ye; √8 ≈ 2,8), klasik beklenti ise yaklaşık sekiz kat (16,5'ten 128,5'e): karesel hızlanma. Gürültü her adımda tutarlılığı (1 − p) çarpanıyla eritir: 0,98<sup>12</sup> = 0,7847."
      }
    ]
  },
  "wow": [
    {
      "title": "Elli kübit, on sekiz petabayt",
      "body": "Bir kübit eklediğinde her eski dizinin sonuna 0 veya 1 gelebilir. Dolayısıyla genel bir saf durumu tüm genliklerini listeleyerek temsil edersen liste her adımda iki katına çıkar. Karmaşık sayı başına 16 bayt ayırdığında 30 kübit yaklaşık 17 gigabayt, 50 kübit 18 petabayt bellek ister. Özel yapısı olan bazı durumlar çok daha kısa yazılabilir."
    },
    {
      "title": "16 girdi, 12 872 fonksiyon",
      "body": "Dört bitlik girdide 2 sabit fonksiyon ve 16 girdiden tam 8'ine 1 veren C(16, 8) = 12 870 dengeli fonksiyon vardır. Deutsch–Jozsa sekmesi bunların hepsini tek tek çalıştırır: kuantum algoritması 12 872 fonksiyonun hiçbirinde yanılmaz ve her biri için kahini yalnız bir kez çağırır. Klasik sıralı algoritmanın en kötü durumu ise 9 sorgudur."
    },
    {
      "title": "Bir adım fazla atarsan",
      "body": "32 kutudan birinde bilye saklı olsun. Grover aramasında dört adım sonunda işaretli kutuyu bulma olasılığı yaklaşık %99,9. Dokuzuncu adımda bu oran %5,4’e iner. Dönmeyi sürdürdüğünde hedefin yanından geçip uzaklaşırsın. Rastgele bir kutu seçmenin başarı olasılığıysa %3,125."
    }
  ],
  "worked": {
    "title": "Yarım dönüş yerine çeyrek dönüş",
    "prompt": "İki H arasına alt kolu 90° döndüren bir kapı ekle. İkinci H’den sonra 0 satırındaki yarım oklardan biri sağa, diğeri yukarı bakıyor. 0 olasılığını nasıl bulursun?",
    "steps": [
      "Okları uç uca ekle. Başlangıçtan son uca çizdiğin doğru, iki kısa kenarı ½ olan dik üçgenin en uzun kenarıdır.",
      "Pisagor bağıntısıyla bu uzunluğun karesini bul. (½)² + (½)² = ¼ + ¼ = ½. Doğrudan ölçüm olasılığını elde ettin.",
      "1 satırında ikinci ok aşağıya döner. Üçgenin kenar uzunlukları değişmez. Orada da ½ bulursun."
    ],
    "result": "İki sonucun olasılığı da %50. Bu tek ayarda ara ölçümlü düzenekle aynı yüzdeleri gördün. İki düzeneği ayırmak için açıyı 0° veya 180° yapıp tekrar karşılaştır."
  },
  "misconceptions": [
    {
      "myth": "Kübit aynı anda hem 0 hem 1 olduğu için kuantum bilgisayar bütün cevapları paralel hesaplayıp okur.",
      "truth": "Ölçüm, 2ⁿ genliğin içinden yalnız tek bir sonuç verir; genlikleri doğrudan okuyamazsın. Hızlanma, yanlış cevapların genliklerini girişimle söndüren dikkatli tasarımdan gelir. Deutsch–Jozsa'da dengeli f için |0…0⟩ olasılığının tam sıfır olması bunun en temiz örneğidir."
    },
    {
      "myth": "Dolanıklık sayesinde ışıktan hızlı mesaj gönderilebilir.",
      "truth": "Bell durumunda q0 tek başına tamamen rastgeledir: indirgenmiş yoğunluk matrisi I/2, Bob ne yaparsa yapsın Alice'in sayımları yarı yarıyadır. CHSH bağıntısı ancak iki taraf sonuçlarını sıradan bir kanaldan karşılaştırınca görünür."
    },
    {
      "myth": "Kuantum bilgisayarlar bütün şifreleri kırar.",
      "truth": "Shor'un algoritması, büyük ve hata düzeltmeli bir makine kurulursa RSA'yı ve eliptik eğri gibi açık anahtarlı sistemleri tehdit eder; bu yüzden kuantuma dayanıklı (post-kuantum) şifreler geliştiriliyor. Simetrik şifrelere karşı Grover yalnız karesel hızlanma sağlar; anahtarı uzatmak bunu dengeler."
    },
    {
      "myth": "Grover'ı ne kadar uzun çalıştırırsan sonuç o kadar iyi olur.",
      "truth": "Başarı sin²((2k + 1)θ) ile salınır. N = 32'de k = 4'te 0,999182 olan başarı, k = 5'te 0,859637'ye, k = 9'da 0,054175'e düşer. Doğru k'yı bilmek için işaretli öğe sayısını (M) yaklaşık bilmek gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Kübit",
      "definition": "İki durumlu bir kuantum sistemi; durumu α|0⟩ + β|1⟩ biçiminde, |α|² + |β|² = 1 koşuluyla iki karmaşık genlikle yazılır."
    },
    {
      "term": "Bloch küresi",
      "definition": "Tek kübitin saf durumlarını birim küre üzerindeki noktalara eşleyen gösterim; kapılar bu kürenin dönmeleridir."
    },
    {
      "term": "Born kuralı",
      "definition": "Bir ölçüm sonucunun olasılığının, durumun o sonuca karşılık gelen taban durumuna izdüşen genliğinin mutlak karesi olduğunu söyleyen kural."
    },
    {
      "term": "Tensör çarpımı",
      "definition": "Alt sistemlerin uzaylarını birleştiren işlem; n kübitin uzayı 2ⁿ boyutludur."
    },
    {
      "term": "CNOT",
      "definition": "Kontrol kübiti 1 iken hedef kübiti çeviren iki kübitlik kapı; Hadamard ile birlikte dolanıklık üretir."
    },
    {
      "term": "Dolanıklık",
      "definition": "Saf bir ortak durumu, parçaların ayrı saf durumlarının tensör çarpımı biçiminde yazamama özelliği. Karışık durumda çarpım durumlarının olasılıklı karışımı da yetmez."
    },
    {
      "term": "Kahin (oracle)",
      "definition": "Algoritmanın içini görmeden yalnız sorgulayabildiği kara kutu fonksiyon; karmaşıklık burada sorgu sayısıyla ölçülür."
    },
    {
      "term": "Dekoherans",
      "definition": "Kübitin çevresiyle etkileşerek bağıl evre bilgisini, dolayısıyla girişim yeteneğini kaybetmesi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın matematiği tümüyle <strong>Lineer Cebir</strong>'dir: durumlar karmaşık vektörler, kapılar üniter matrisler, ölçüm izdüşüm operatörleri, iki kübit tensör çarpımı. Fizik bölümlerinde <strong>Kuantum Mekaniği I</strong> spin-½ ve Stern–Gerlach deneyiyle aynı Bloch küresine varır; bilgisayar ve elektrik mühendisliği bölümlerinde seçmeli <strong>Kuantum Bilgi ve Hesaplama</strong> dersleri genellikle Nielsen ve Chuang'ın kitabını izler. Sonraki adımlar kuantum Fourier dönüşümü ve evre kestirimi, onların üzerine kurulan Shor algoritması, yoğunluk matrisleri ve kuantum kanallar, karmaşıklık kuramında BQP sınıfıdır.",
      "Sayfadaki gürültü modeli bilerek basit tutuldu: gerçek donanımda hatalar kapıya, kübite ve zamana bağlıdır, ölçüm de kusurludur. <strong>Kuantum hata düzeltme</strong> bir mantıksal kübiti çok sayıda fiziksel kübite yayarak hataları bilgiyi bozmadan bulur ve düzeltir; ölçeklenebilir bir kuantum bilgisayarın asıl mühendislik problemi budur. Buradaki CHSH benzetimi de ideal algılayıcılar varsayar; gerçek Bell testlerinde algılama verimi ve ölçüm ayarlarının uzayca ayrılması ayrıca sağlanmalıdır."
    ],
    "topics": [
      "Üniter matrisler ve tensör çarpımı",
      "Yoğunluk matrisleri",
      "Kuantum Fourier dönüşümü",
      "Shor algoritması",
      "Kuantum hata düzeltme",
      "BQP ve sorgu karmaşıklığı",
      "Bell testleri"
    ]
  },
  "quiz": [
    {
      "question": "İki H arasındaki evre açısı 180°. Ara ölçüm yok ve kübit 0 durumundan başlıyor. Son ölçümde 1 hangi olasılıkla çıkar?",
      "options": [
        "%50",
        "%100",
        "%25",
        "%0"
      ],
      "answer": 1,
      "explanation": "Alt kolun işareti iki kez döner. 1 çıkışında iki katkı da +½ olur. Toplam uzunluk 1 olduğu için olasılık da 1’dir."
    },
    {
      "question": "n = 10 bitlik girdide (1024 olası x), klasik deterministik bir algoritma f'nin sabit mi dengeli mi olduğuna en kötü durumda kaç sorguda kesin karar verir?",
      "options": [
        "10",
        "512",
        "513",
        "1024"
      ],
      "answer": 2,
      "explanation": "İlk 512 girdi hep aynı değeri verebilir; bu durumda f hâlâ sabit de dengeli de olabilir. Bir girdi daha bakmak kararı kesinleştirir: 2ⁿ⁻¹ + 1 = 513. Deutsch–Jozsa'ya tek sorgu yeter. Rastgele soran klasik bir algoritma ise birkaç sorguyla yetinip küçük bir hata olasılığını kabul eder; hatayı tamamen sıfırlamak yine 513 sorgu ister."
    },
    {
      "question": "Bell durumunda q0, CHSH ölçümünden önce Z tabanında ölçülürse ve açılar aynı kalırsa (0°, 90°, 45°, −45°) |S| ne olur?",
      "options": [
        "2√2 olarak kalır",
        "√2'ye iner",
        "Tam 2 olur",
        "0 olur"
      ],
      "answer": 1,
      "explanation": "Ölçüm dolanıklığı bozar; geriye yarı yarıya |00⟩ ya da |11⟩ kalır. Bu karışımda E(a,b) = cos a·cos b'dir: a′ = 90° olan iki terim sıfırlanır, kalan ikisi 0,707 eder ve S = √2 ≈ 1,4142. Sayfada \"Bell, sonra q0 ölçülür\" hazırı tam bunu gösterir."
    }
  ],
  "next": [
    {
      "href": "kuantum-mekanigi.html",
      "title": "Kuantum Çift Yarık: Tek Tek Parçacıklarla Girişim",
      "why": "Genliklerin toplanıp olasılığın kareden geldiği yer: Deutsch–Jozsa ve Grover'ın dayandığı girişim, burada tek tek parçacıklarla ekrana düşüyor."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Kapıların matris, ölçümün izdüşüm, dolanıklık entropisinin özdeğer olduğu dilin kendisi: matrisler, alt uzaylar ve spektrum."
    },
    {
      "href": "algoritma-karmasikligi.html",
      "title": "Algoritma Karmaşıklığı ve Ölçeklenme: Sınıflar, NP ve Yaklaşık Çözümler",
      "why": "√N ile N ve 2ⁿ ile n arasındaki farkı büyüme sınıfları, P ve NP üzerinden ölç; karesel hızlanmanın nereye düştüğünü gör."
    },
    {
      "href": "asal-rsa.html",
      "title": "Asal Sayılar ve RSA: Elekten Şifreye",
      "why": "Shor algoritmasının hedef aldığı şifre: iki asalı çarpmanın kolay, çarpımı ayırmanın zor olduğu asimetri."
    }
  ],
  "sources": [
    {
      "title": "Cleve, Ekert, Macchiavello ve Mosca · Quantum Algorithms Revisited (1998)",
      "url": "https://arxiv.org/abs/quant-ph/9708016",
      "note": "Makalenin Deutsch–Jozsa algoritması bölümü, sabit ve dengeli fonksiyonları tek sorguyla ayıran kuantum devresini türetir (İngilizce)."
    },
    {
      "title": "Wikipedia · Quantum computing",
      "url": "https://en.wikipedia.org/wiki/Quantum_computing",
      "note": "Kübit, girişim ve dekoherans; tarihçe: Benioff 1980, Manin ve Feynman, Deutsch 1985, Shor 1994, Grover 1996, 1998'de iki kübitlik ilk gösterim (İngilizce)."
    },
    {
      "title": "Wikipedia · Deutsch–Jozsa algorithm",
      "url": "https://en.wikipedia.org/wiki/Deutsch%E2%80%93Jozsa_algorithm",
      "note": "Deutsch 1985, Deutsch–Jozsa 1992, Cleve ve arkadaşlarının 1998 iyileştirmesi; klasik en kötü durum 2ⁿ⁻¹ + 1 ve rastgele algoritmanın hata sınırı (İngilizce)."
    },
    {
      "title": "Wikipedia · CHSH inequality",
      "url": "https://en.wikipedia.org/wiki/CHSH_inequality",
      "note": "Clauser, Horne, Shimony ve Holt 1969; klasik sınır 2 ve Tsirelson sınırı 2√2 (İngilizce)."
    },
    {
      "title": "Wikipedia · Bell test",
      "url": "https://en.wikipedia.org/wiki/Bell_test",
      "note": "Freedman ve Clauser 1972, Aspect'in 1982 Orsay deneyleri, 2015'teki açık kapısız testler ve 2022 Nobel Fizik Ödülü (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı kapıyı iki kez uygulayınca belirsizlik nasıl kaybolur?",
    "intro": "Her denemeye 0 durumunda başlıyorsun. Bir Hadamard kapısından sonra ölçersen 0 ve 1 eşit olasılıklı. Peki ölçmeyi erteleyip aynı kapıyı bir kez daha uygularsan hangi sonucu alırsın?",
    "lens": "İlk H’den sonra alt kolun işaretine bak. Her çıkışta iki oku uç uca ekle. Birbirine ters bakan okların başlangıç noktasıyla son ucu arasındaki uzaklık kaç?",
    "practice": "Girişimi açıyı değiştirerek izle",
    "takeaway": "Ölçümden önce aynı sonuca giden genlikleri toplayıp toplamın uzunluğunu kareye yükselttin. Arada Z tabanında ölçersen iki olasılık dalı ayrı kalır. Bir anda aynı yüzdeyi gösteren iki düzenek, açıyı değiştirince farklı davranabilir."
  }
};
