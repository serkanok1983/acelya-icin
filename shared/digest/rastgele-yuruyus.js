window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["rastgele-yuruyus"] = {
  "slug": "rastgele-yuruyus",
  "title": "Rastgele Yürüyüş: Sarhoşun Yolu, Şansın Yasası",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki adımda eve dönmek mümkün. Üçüncü adımda neden imkânsız? Yolları say ve yürüyüşçülerin oluşturduğu bulutun ne hızla genişlediğini ölç.",
  "hook": "İki adımda eve döndün. İki adım daha atınca yine kapıdasın. Dördüncü adımda eve dönenler arasında mısın? Peki ya ilk kez dönenler arasında?",
  "predict": "Son sıraya ulaştığında kaç yol tam sıfırda bitecek? Bunların kaçı daha önce de sıfıra uğramış olacak?",
  "transfer": {
    "prompt": "Bir oyun taşını dört bağımsız adım hareket ettiriyorsun. Her adımda sağ ve sol eş olasılıklı. En az bir kez başlangıca dönme olasılığı nedir?",
    "answer": "İkinci adımda dönenlerin sekiz farklı dört adımlık devamı var. Bunlara ilk kez dördüncü adımda dönen iki yolu ekle. Toplam 10/16. Dördüncü adımda sıfırda biten 6/16 yol farklı bir soruyu yanıtlar."
  },
  "bigIdea": "Adımlar bağımsız ve iki yön eş olasılıklıysa sağa ve sola gidişler ortalamada birbirini götürür. Uzaklığın karesinde ise her adımın bir katkısı kalır. Adım sayısı dört katına çıkınca bu ortalamanın karekökü iki katına çıkar.",
  "story": [
    "Evin önünden sağa ya da sola bir adım at. Sokağın iki ucu da açık. Her durakta yönünü yeni bir para atışıyla seçiyorsun. Yerdeki izlerin sana nereden geçtiğini söylüyor. Yalnızca son ayak izini görseydik önceki durakların hangilerini kesin olarak bilebilirdik?",
    "Dört adımın sonunda evdeysen ikisini sağa, ikisini sola atmış olmalısın. Sağ adımların yerlerini seçmenin altı yolu var. Bunların dördünde önce gidip geri gelirsin, sonra bir kez daha aynısını yaparsın. Öteki iki yolda ilk iki adımı aynı yöne atarsın.",
    "Şimdi evin önüne bin kişi bırak. Hepsi aynı kurala uysun. Bir süre sonra ortalama konum hâlâ giriş kapısına yakın olabilir ama kapının önünde hiç kimse kalmayabilir. Tek bir ortalamadan grubun ne kadar geniş bir alana yayıldığını çıkarabilir misin?"
  ],
  "core": [
    {
      "heading": "Bir adımın ortalamaya katkısı",
      "body": "Bir adımı sağa atarsan +1, sola atarsan −1 yaz. Sağ yönün olasılığı p ise ortalama adım 2p − 1 olur. N bağımsız adımın ortalamaları toplanır. Eş olasılıklı iki yönde beklenen konum sıfır, konumun varyansı N olur. Bütün yürüyüşçülerin aynı noktada toplanmadığını ikinci sayıdan anlarsın.",
      "formula": "E[S<sub>N</sub>] = N(2p − 1)  ·  Var(S<sub>N</sub>) = 4Np(1 − p)",
      "formulaNote": "Standart sapma 2√(Np(1 − p)); p = 1/2'de tam √N. N'yi dört katına çıkarmak sürüklenmeyi dört, yayılmayı iki katına çıkarır."
    },
    {
      "heading": "İki ayrı uzaklık ortalaması",
      "body": "İki kişinin uzaklıkları 0 ve 2 olsun. Ortalama uzaklık 1. Önce karelerini alıp ortalamayı bulursan 2, ardından kök alırsan yaklaşık 1,41 çıkar. Uzağa giden kişi ikinci hesapta daha ağır basar. Düzlemde sabit uzunlukta, bağımsız ve yön ayrımı gözetmeyen n adımda karelerin ortalamasının beklenen değeri tam nℓ² olur. Çok sayıda adımda yarıçapın dağılımına Rayleigh eğrisiyle yaklaşırız.",
      "formula": "⟨r²⟩ = nℓ²  ·  f(r) = (2r/(nℓ²))·e<sup>−r²/(nℓ²)</sup>  ·  ⟨r⟩ ≈ (√(πn)/2)·ℓ",
      "formulaNote": "f(r)·dr, büyük n'de r ile r + dr arasında bulunma olasılığıdır. ⟨r⟩ ≤ √⟨r²⟩ her dağılımda doğrudur; eşitlik ancak herkes aynı uzaklıktaysa olur."
    },
    {
      "heading": "Mürekkep ne kadar sürede yayılır?",
      "body": "Adımlara fiziksel birim ver: her τ sürede ℓ uzunlukta bir adım. t = nτ anında ⟨r²⟩ = nℓ² = (ℓ²/τ)·t, yani uzaklığın karesi zamanla doğrusal büyür. d boyutta bu ⟨r²⟩ = 2dDt diye yazılır; <strong>difüzyon katsayısı</strong> D = ℓ²/(2dτ), birimi m²/s. Sayfanın düzleminde (d = 2) D = ℓ²/(4τ): ℓ = 1 µm, τ = 1 ms ile 2.5 × 10⁻¹⁰ m²/s. Tek tek yürüyüşçüler yerine yoğunluklarına bakınca aynı yasa bir kısmi diferansiyel denkleme dönüşür: ∂c/∂t = D∇²c, yani <strong>difüzyon</strong> (ısı) <strong>denklemi</strong>. Bir noktadan bırakılan damlanın çözümü, her eksende standart sapması √(2Dt) olan bir çan eğrisidir. Bedeli kareköktür: yayılma süresi uzaklığın karesiyle büyür. Suda küçük bir molekül için D ≈ 10⁻⁹ m²/s alırsan üç boyutta t = r²/(6D) ile 10 µm'lik bir hücreyi yaklaşık 0.02 saniyede geçer; 1 mm için yaklaşık 3 dakika, 1 m için yaklaşık 5 yıl gerekir. Büyük canlıların oksijeni bir dolaşım sistemiyle taşıması bu yüzdendir; difüzyon ancak kılcal damardan hücreye kalan son kısa yolda iş görür.",
      "formula": "⟨r²⟩ = 2d·D·t  ·  D = ℓ²/(2dτ)  ·  ∂c/∂t = D∇²c",
      "formulaNote": "d boyut sayısıdır: tek boyutta ⟨x²⟩ = 2Dt, düzlemde 4Dt, uzayda 6Dt. Uzaklığı 10 katına çıkarmak süreyi 100 katına çıkarır."
    },
    {
      "heading": "İki sınır arasındaki yürüyüş",
      "body": "Kumarbaz k lirayla başlar; her turda p olasılıkla 1 lira kazanır, q = 1 − p olasılıkla 1 lira kaybeder. 0'a inerse iflas eder, L'ye çıkarsa masadan kalkar. Bu, 0 ve L'de <strong>soğurucu engelleri</strong> olan tek boyutlu bir yürüyüştür. İflas olasılığı P<sub>k</sub>'yi bulmak için ilk tura bak: kumarbaz ya k + 1'e ya k − 1'e geçer ve oyun oradan yeni başlıyormuş gibi sürer. Böylece P<sub>k</sub> = p·P<sub>k+1</sub> + q·P<sub>k−1</sub> fark denklemi ve P<sub>0</sub> = 1, P<sub>L</sub> = 0 sınır koşulları çıkar: bir <strong>sınır değer problemi</strong>. p = 1/2'de P<sub>k</sub> iki komşusunun ortalamasıdır, yani k'nin doğrusal bir fonksiyonudur: 1 − k/L. p ≠ 1/2'de P<sub>k</sub> = λ<sup>k</sup> denemesi pλ² − λ + q = 0 verir; kökleri 1 ve r = q/p'dir. Ortalama süre aynı yöntemle, E<sub>k</sub> = 1 + p·E<sub>k+1</sub> + q·E<sub>k−1</sub> denkleminden bulunur; adil oyunda k(L − k), yani engeller arası uzaklığın karesiyle büyür: yine karekök yasası. Kasaya karşı oynayana iki kötü haber var: adil oyunda bile rakip sınırsız zenginse (L → ∞) iflas kesindir, ve tur başına küçük bir kasa avantajı iflas olasılığını belirgin biçimde büyütür.",
      "formula": "P<sub>k</sub> = 1 − k/L  (p = ½)  ·  P<sub>k</sub> = (r<sup>k</sup> − r<sup>L</sup>)/(1 − r<sup>L</sup>), r = q/p  (p ≠ ½)",
      "formulaNote": "P<sub>k</sub> iflas olasılığıdır. Ortalama süre adil oyunda k(L − k), p ≠ ½'de k/(q − p) − (L/(q − p))·(1 − r<sup>k</sup>)/(1 − r<sup>L</sup>); sayfanın kartları bu formülleri kullanır."
    },
    {
      "heading": "Boyut değişince eve dönüş",
      "body": "2m adımdan sonra yürüyüşçü yaklaşık √m yarıçaplı bir bölgeye yayılmıştır. d boyutta bu bölgede m<sup>d/2</sup> mertebesinde kafes noktası vardır; bu yüzden tam başlangıçta bulunma olasılığı u<sub>2m</sub> = P(S<sub>2m</sub> = 0) kabaca m<sup>−d/2</sup> ile azalır: büyük m'de tek boyutta 1/√(πm), düzlemde 1/(πm). Başlangıca beklenen dönüş sayısı bu olasılıkların toplamıdır. Tek boyutta Σ m<sup>−1/2</sup>, düzlemde harmonik seri Σ 1/m ıraksar; üç boyutta Σ m<sup>−3/2</sup> yakınsar. Ziyaret sayısını dönüş olasılığına yürüyüşün belleksizliği bağlar: her dönüşte yürüyüş sıfırdan başlar. Dönüş olasılığı F ise başlangıçta beklenen bulunma sayısı (ilk an dahil) u = 1 + F + F² + … = 1/(1 − F) olur. u sonsuzsa F = 1 ve yürüyüş <strong>yineleyen</strong>dir; u sonluysa F = 1 − 1/u < 1 ve yürüyüş <strong>geçici</strong>dir. Üç boyutlu kafeste Watson'ın değeri u = 1.516386 ile F = 0.3405 bulunur; dört boyutta F yalnızca 0.1932'dir. Düzlem kafesinde dönüş kesindir ama logaritma kadar yavaştır: N = 1000'de dönmeyenler hâlâ %32.2'dir. Yaklaşık formül π/(ln N + γ + ln 8) bunu %32.8 diye verir. Sık görülen kaba formül 1 − π/ln N, dönüş olasılığını N = 1000'de %54.5 diye verir; gerçek değer %67.8'dir.",
      "formula": "F = 1 − 1/u  ·  u = Σ<sub>m≥0</sub> P(S<sub>2m</sub> = 0)  ·  P(S<sub>2m</sub> = 0) ∝ m<sup>−d/2</sup>",
      "formulaNote": "1B ve 2B'de u = ∞, F = 1; 3B'de u = 1.516386, F ≈ 0.3405 (Watson 1939). Beklenen dönüş sayısı u − 1'dir: 3B'de 0.5164. γ ≈ 0.5772 Euler sabiti."
    }
  ],
  "lab": {
    "intro": "Her bölümde önce <strong>Sıfırla</strong>, ardından <strong>Hemen tamamla</strong> düğmesine bas. Tohum aynı kalırsa aynı yürüyüşleri yeniden izlersin. Tohumu değiştirdiğinde kuramsal değerin çevresindeki saçılmaya bak. Buradaki sayılar başlangıç tohumlarıyla elde edildi.",
    "experiments": [
      {
        "title": "Bulut ne kadar uzağa gider: √n mi, 0.886√n mi?",
        "predict": "Düzlemde yüz adım atınca ortalama uzaklık da karelerin ortalamasının karekökü de 10 mu olur?",
        "do": "Düzlemde bölümünde bin parçacıkla yüz adımı tamamla. İki uzaklık kartını oku. Sonra N = 10.000 ayarını çalıştır.",
        "observe": "Yüz adımda ortalama uzaklık 8,70, karelerin ortalamasının karekökü 9,86. Kuramsal değerler sırasıyla yaklaşık 8,87 ve 10.",
        "explain": "Uzaklıkları önce kareye yükseltince büyük değerler daha çok ağırlık kazanır. Çok adımda ilk değer yaklaşık 0,886√N, ikincisi √N ölçeğindedir."
      },
      {
        "title": "Mürekkep damlası: on kat uzağa yüz kat süre",
        "predict": "Adım uzunluğunu yarıya indirirsen bir milimetrelik yayılma için ne kadar beklersin?",
        "do": "Düzlemde bölümünde mürekkep damlası görünümüne geç. Difüzyon katsayısını ve 1 mm için gereken süreyi oku. Adım uzunluğunu 0,5 µm yap.",
        "observe": "Kuramsal katsayı 250 µm²/s değerinden 62,5 µm²/s değerine iner. Gereken süre yaklaşık 16,7 dakikadan 66,7 dakikaya çıkar.",
        "explain": "Adım süresi sabit. Her adımın ortalama kare uzaklığa katkısı dörtte bire iner. Aynı yayılma için dört kat adım gerekir. Adımı sabit tutup hedef uzaklığı on katına çıkarırsan bu kez süre yüz katına çıkar."
      },
      {
        "title": "Sürüklenme ve yayılma: iki standart hatalık bir uyarı",
        "predict": "Sağa gitme olasılığı %60 olunca yüz adımda ortalama konum 60 mı olur?",
        "do": "Tek boyut bölümünde önce başlangıç ayarlarını kullan. Sonra sürüklenme örneğinde p = 0,6 ile yüz adımı tamamla. Tohum olarak 1900 ve 1906 değerlerini dene.",
        "observe": "1900 tohumuyla ortalama konum ilk örnekte −0,53, ikincide 19,39. Kuramsal konumlar 0 ve 20.",
        "explain": "Beklenen 60 sağ adıma karşı 40 sol adım var. Net yer değiştirme 20. Tohum değişince deney sonucu değişebilir, kuramsal ortalama aynı kalır."
      },
      {
        "title": "Döner mi, dönmez mi? Pólya'nın üç boyutu",
        "predict": "Bin adım sonunda hiç dönmeyen bir yürüyüşçü için bir daha dönemez diyebilir misin?",
        "do": "Geri dönüş bölümünde 2.000 yürüyüşçü ile önce 1.000, sonra 10.000 adımı tamamla. Her boyutta başlangıca en az bir kez uğrayanları karşılaştır.",
        "observe": "Bin adımda bir boyutta 1.957, iki boyutta 1.377, üç boyutta 658 kişi geri döndü. Bunlar son konumu sıfır olanların sayısını vermez.",
        "explain": "İlk dönüşün zamanına bakıyorsun. Daha uzun süre izlersen geç dönenleri de görebilirsin. Hiçbir sonlu gözlem, kalanların sonsuza kadar dönmeyeceğini kanıtlamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Ortalama evde, sokak boş",
      "body": "Tek sayıda birim adım atan hiç kimse sıfırda duramaz. Yine de her yol ile sağ ve solun yer değiştirdiği yol eş olasılıklıysa beklenen konum sıfırdır."
    },
    {
      "title": "1656: Pascal'ın üç zarı ve 1157'ye 1",
      "body": "Kumarbazın iflası olasılık kuramının en eski problemlerindendir: ilk izi Blaise Pascal'ın 1656'da Pierre de Fermat'ya yazdığı bir mektuptadır. Christiaan Huygens 1657'deki <em>Şans Oyunlarında Akıl Yürütme Üzerine</em> kitabında soruyu şöyle sordu: iki oyuncu üç zar atar; 11 gelirse birinci, 14 gelirse ikinci oyuncu ötekinden bir puan alır; ikisi de 12 puanla başlar ve puanı sıfıra inen kaybeder. Üç zarla 11, 27 farklı biçimde, 14 ise 15 biçimde gelir. Oyunu yalnızca bu iki sonuç ilerlettiği için iflas formülü kazanma şanslarının oranını (27/15)<sup>12</sup> = (9/5)<sup>12</sup> ≈ 1157 olarak verir: her atışta 9'a 5 üstün olan oyuncu, 12 puanlık mücadelede 1157'ye 1 favoridir."
    },
    {
      "title": "Adil oyunda bile biri hep önde",
      "body": "İki kişi bir yıl boyunca saniyede bir yazı tura atsın ve her atışta bir lira el değiştirsin. Sezgi liderliğin sık sık el değiştirmesini, her oyuncunun yılın yarısı kadar önde olmasını bekler. Oysa <strong>arksinüs yasasına</strong> göre önde geçen sürenin payı en çok uçlarda yoğunlaşır. Kai Lai Chung ile William Feller'in 1949'daki bir makalesinde verdiği örneğe göre yirmi oyundan birinde şanslı taraf 364 gün 10 saatten fazla önde kalır. Liderlik ancak yürüyüş sıfırdan geçince el değiştirir ve N atışta sıfıra dönüşlerin sayısı yalnızca √N mertebesindedir."
    }
  ],
  "worked": {
    "title": "Bir birimlik fark oyunun sonunu nasıl değiştirir?",
    "prompt": "Avrupa ruletinde 37 cep vardır, 18'i kırmızı. Kırmızıya 1 lira yatıran oyuncu p = 18/37 olasılıkla 1 lira kazanır, aksi hâlde kaybeder. 10 lirayla oturup parası 20 liraya çıkınca kalkacak bir oyuncunun iflas olasılığını ve oyunun ortalama süresini bul. Sonucu adil bir oyunla (p = 1/2) ve sayfanın Rulet hazır ayarıyla karşılaştır.",
    "steps": [
      "Serveti bir sayı doğrusuna yerleştir. Sıfırda oyun kaybedilir, 20’de hedefe varılır. k konumundan başlayan oyuncunun kaybetme olasılığı Pₖ olsun. İlk adım için Pₖ = pPₖ₊₁ + qPₖ₋₁. Sınırlar P₀ = 1 ve P₂₀ = 0.",
      "Adil oyunda her noktadaki olasılık iki komşunun ortalamasıdır. Çözüm iki sınırı birleştiren doğrudur. Pₖ = 1 − k/20. Ortadan başlayınca kaybetme olasılığı 1/2, ortalama süre 10 × (20 − 10) = 100 tur.",
      "p = 18/37 ve q = 19/37 için Pₖ = λᵏ biçiminde bir çözüm dene. pλ² − λ + q = 0 denkleminin kökleri 1 ve r = q/p = 19/18. Çözüm A + Brᵏ biçimindedir. Sınır değerleri yerine yazınca Pₖ = (rᵏ − r²⁰)/(1 − r²⁰) bulunur.",
      "k = 10 için P₁₀ ≈ 0,632. Ortalama tur sayısı [10 − 20 × (1 − P₁₀)] / (q − p) ≈ 97,7. Ara sonuçları yuvarlamadan hesapla.",
      "Tek boyut bölümündeki rulet ayarını 1900 tohumu ile tamamla. 1.000 yürüyüşün 652’si sıfıra varıyor. Ortalama süre 94,9 tur. Tohumu değiştirip iki ölçümün nasıl dalgalandığını gör."
    ],
    "result": "k = 10 ve hedef 20 iken iflas olasılığı adil yürüyüşte %50, bu modelde yaklaşık %63,2’dir. Beklenen oyun süresi ise 100 turdan yaklaşık 97,7 tura iner. Ortalama sürenin neredeyse değişmemesi sonucun aynı sıklıkta geldiğini göstermez. Tohum 1900 ile 1.000 denemenin 652’sinin iflasla bitmesi, kuramsal olasılık ile deney sıklığını karşılaştırmaya yarar."
  },
  "misconceptions": [
    {
      "myth": "Dördüncü adımda eve ulaşanların hepsi ilk kez eve dönmüştür.",
      "truth": "Sağ, sol, sağ, sol yolunda ikinci adımda da evdeydin. Son noktayı görmek ilk geri dönüş zamanını belirlemeye yetmez."
    },
    {
      "myth": "√n, yürüyüşçülerin ortalama uzaklığıdır.",
      "truth": "√n kök ortalama kare (RMS) uzaklıktır: önce karelerin ortalaması, sonra karekök. Ortalama uzaklık ondan küçüktür, büyük n'de √(πn)/2 ≈ 0.886·√n. Varsayılan ayarda ortalama uzaklık 8.70 ölçülür, kesin kuram 8.87'dir; ölçümü √n = 10 ile karşılaştırmak, iyi bir deneyi yanlış kuram yüzünden 'uyumsuz' ilan etmek olurdu."
    },
    {
      "myth": "Adil bir oyunda uzun vadede başa baş kalırsın.",
      "truth": "Adil oyunda beklenen kazanç sıfırdır, ama tek bir oyuncunun serveti √n ile savrulur ve 0'a değince oyun biter. Rakibin parası seninkinin üç katıysa (k = 25, L = 100) iflas olasılığın 1 − k/L = 0.75'tir. Sınırsız zengin bir kasaya karşı adil oyunda iflas zaten kesindir, çünkü tek boyutlu yürüyüş her noktaya er geç uğrar; beklenen süre ise sonsuzdur. Kasanın küçük avantajı bu süreyi sonlu kılar."
    },
    {
      "myth": "Yürüyüşçü uzun süre sağa gittiyse artık sola dönmesi 'gerekir'; şans kendini dengeler.",
      "truth": "Adımlar bağımsızdır: yürüyüş oraya nasıl geldiğini hatırlamaz (<strong>Markov özelliği</strong>). p = 1/2'de gelecekteki ortalama konum, geçmiş ne olursa olsun bugünkü konumdur. 'Denge' eski sapmaların silinmesiyle değil, yeni adımların onları oran olarak küçültmesiyle gelir: sapma √n ile büyür ama n'ye oranı 1/√n ile söner. Bachelier'nin fiyat modelinde de yolun geçmişi yönünü haber vermez."
    }
  ],
  "glossary": [
    {
      "term": "Rastgele yürüyüş",
      "definition": "Her adımı öncekilerden bağımsız olarak rastgele seçilen adımların toplamıyla oluşan yol; n adım sonraki konum S<sub>n</sub> = X<sub>1</sub> + … + X<sub>n</sub>."
    },
    {
      "term": "Kök ortalama kare (RMS) uzaklık",
      "definition": "Uzaklığın karesinin ortalamasının karekökü, √⟨r²⟩; rastgele yürüyüşte tam √n·ℓ'dir ve ortalama uzaklıktan büyüktür."
    },
    {
      "term": "Rayleigh dağılımı",
      "definition": "Bağımsız ve eşit varyanslı iki normal bileşeni olan bir vektörün boyunun dağılımı; düzlem yürüyüşünde büyük n'de f(r) = (2r/n)·e<sup>−r²/n</sup>."
    },
    {
      "term": "Difüzyon katsayısı (D)",
      "definition": "Yayılmanın hızını ölçen sabit, ⟨r²⟩ = 2dDt; birimi m²/s, sabit adımlı modelde D = ℓ²/(2dτ)."
    },
    {
      "term": "Soğurucu engel",
      "definition": "Değen yürüyüşçünün orada kalıp yürüyüşünü bitirdiği sınır; kumarbazın iflasında 0 ve L."
    },
    {
      "term": "Kasa avantajı",
      "definition": "Bir bahiste oyuncunun tur başına beklenen kaybının yatırılan miktara oranı; Avrupa ruletinde renk bahsi için 1/37 ≈ %2.7."
    },
    {
      "term": "Yineleyen ve geçici yürüyüş",
      "definition": "Başlangıca olasılık 1 ile dönen yürüyüş yineleyen (recurrent), hiç dönmeme olasılığı sıfırdan büyük olan yürüyüş geçicidir (transient)."
    },
    {
      "term": "Markov özelliği",
      "definition": "Geleceğin geçmişe değil yalnızca bugünkü duruma bağlı olması; rastgele yürüyüşte bir sonraki adım, yürüyüşçünün oraya nasıl geldiğini bilmez."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede rastgele yürüyüş bir yazı tura oyunudur; üniversitede bir kuramın kapısı. <strong>Olasılık Kuramı</strong> dersinde onu bağımsız rastgele değişkenlerin toplamı olarak ele alır, büyük sayılar yasası ve merkezi limit teoremiyle limitini bulursun; kumarbazın iflasındaki 'ilk adıma bak' yöntemi, koşullu beklenen değerin en verimli uygulamalarındandır. <strong>Stokastik Süreçler</strong>'de yürüyüş bir <strong>Markov zinciridir</strong>: yineleme ve geçicilik, <strong>ilk geçiş süreleri</strong> ve durağan dağılımlar orada genel bir dille işlenir. Pólya teoreminin zarif bir kanıtı yürüyüşü bir elektrik devresine çevirir: her kafes kenarına 1 ohm'luk bir direnç koy; başlangıçtan sonsuza giden toplam direnç düzlemde sonsuz, uzayda sonludur ve yürüyüşün dönüp dönmeyeceğini tam bu belirler. Bu kanıtın anahtarı, devre kuramındaki Rayleigh'in kısayol yöntemidir: aynı Rayleigh. Adım boyu √n ölçeklemesiyle küçültülen yürüyüş, <strong>Brown hareketine</strong>, matematikçilerin <strong>Wiener süreci</strong> dediği sürekli nesneye yakınsar (Donsker teoremi).",
      "<strong>İstatistiksel Fizik</strong> ve kısmi diferansiyel denklemler derslerinde aynı nesne <strong>difüzyon (ısı) denklemi</strong> olarak karşına çıkar: Einstein ilişkisi D'yi sıcaklığa ve sürtünmeye bağlar, Fokker–Planck denklemi sürüklenmeli yürüyüşü anlatır. Kendini kesmeyen yürüyüşler polimer zincirlerinin modelidir: ideal bir zincirin boyu √N ile büyürken, kendi üstünden geçemeyen bir zincirinki üç boyutta yaklaşık N<sup>0.588</sup> ile büyür; Paul Flory'nin bu üs için bulduğu 3/5 yaklaşımı, 1974 Nobel Kimya Ödülü'ne konu olan polimer kuramının bir parçasıdır. <strong>Finans Matematiği</strong>'nde Bachelier'nin yürüyüşü <strong>Itô hesabıyla</strong> stokastik diferansiyel denklemlere dönüşür; fiyatın logaritmasının yürüdüğü biçimi (geometrik Brown hareketi), 1973'teki Black–Scholes opsiyon fiyatlama formülünün temelidir."
    ],
    "topics": [
      "Markov zincirleri",
      "Brown hareketi ve Wiener süreci",
      "Difüzyon (ısı) denklemi",
      "Itô hesabı ve stokastik diferansiyel denklemler",
      "İlk geçiş süreleri",
      "Yürüyüşler ve elektrik devreleri",
      "Kendini kesmeyen yürüyüşler ve polimerler"
    ]
  },
  "quiz": [
    {
      "question": "İki adımda başlangıca geri geldin. Sağ ve sol eş olasılıklı. Sonraki iki adımın sonunda yine başlangıçta olma olasılığın kaç?",
      "options": [
        "1/8",
        "3/8",
        "1/2",
        "3/4"
      ],
      "answer": 2,
      "explanation": "Sonraki iki bağımsız adımın dört sırası var. Sağ ve solun birer kez geldiği iki sıra seni yeniden başlangıca getirir."
    },
    {
      "question": "Adil bir yazı tura oyununda (p = 1/2) 30 liran, rakibinin 70 lirası var; her atışta 1 lira el değiştiriyor ve biri iflas edene dek oynuyorsunuz. Senin iflas etme olasılığın kaçtır?",
      "options": [
        "0.3",
        "0.5",
        "0.7",
        "1.0"
      ],
      "answer": 2,
      "explanation": "Toplam para L = 100, senin başlangıcın k = 30: P(iflas) = 1 − k/L = 0.7. Kısa yol: oyun adil olduğu için servetinin beklenen değeri hep 30 kalır; oyun sonunda servet ya 100 ya 0'dır, öyleyse 100·P(kazanma) = 30 ve P(kazanma) = 0.3. Sayfada İflas düğmesi aynı oranı L = 10, k = 3 ile sınar: kuram 0.700."
    },
    {
      "question": "Pólya'nın teoremine göre kafes üzerindeki basit rastgele yürüyüş hangi boyutlarda başlangıca olasılık 1 ile döner ve nedeni nedir?",
      "options": [
        "Yalnız 1 boyutta; düzlemde yollar çok fazla dallandığı için",
        "1 ve 2 boyutta; çünkü başlangıca beklenen dönüş sayısı bu boyutlarda sonsuzdur",
        "Bütün boyutlarda; yeterince beklenirse her yürüyüşçü döner",
        "Hiçbir boyutta; olasılık her zaman 1'den küçüktür"
      ],
      "answer": 1,
      "explanation": "2m adımda başlangıçta bulunma olasılığı kabaca m<sup>−d/2</sup> ile azalır. Bu olasılıkların toplamı, yani beklenen dönüş sayısı, 1B'de (Σ m<sup>−1/2</sup>) ve 2B'de (Σ 1/m) ıraksar, 3B'de (Σ m<sup>−3/2</sup>) yakınsar. Her dönüşte yürüyüş sıfırdan başladığı için dönüş sayısı ancak dönüş olasılığı 1 ise sonsuz olabilir. 3B'de sınır 0.3405'tir. Sayfada N = 10 000'de 3B kartının ölçüleni 34.10 %, kuramı 33.77 %'dir; oran sınıra yaklaşır, onu aşan ölçüm şans payıdır."
    }
  ],
  "next": [
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Adım sayısını büyüt. Konumların tek tek olasılıklarını normal eğriye nasıl yaklaştırabileceğini incele."
    },
    {
      "href": "ideal-gaz.html",
      "title": "İdeal Gaz",
      "why": "Gerçek bir rastgele yürüyüşçü: çarpışa çarpışa zikzak çizen bir gaz molekülü. Ortalama serbest yolu ve hız dağılımını sert disk simülasyonunda ölç."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Seçilim baskısı sıfırken bir özelliğin oranı soğurucu engelleri olan bir yürüyüş gibi savrulur ve sonunda 0'da ya da 1'de takılır: genetik sürüklenme. Küçük popülasyonda bunu izle."
    },
    {
      "href": "pi-yaklasimi.html",
      "title": "π Yaklaşımı",
      "why": "Rastgele noktalarla π'yi ölçen Monte Carlo yönteminde hata 1/√N ile küçülür: √N yasasının öbür yüzü. Bu yavaş hızı Arşimet'in çokgenleri ve sonsuz serilerle aynı grafikte yarıştır."
    }
  ],
  "sources": [
    {
      "title": "Feynman Lectures · Cilt I, Bölüm 6: Probability",
      "url": "https://www.feynmanlectures.caltech.edu/I_06.html",
      "note": "6-3 'The random walk' kısmı: N adımda kök ortalama kare uzaklığın √N olduğunu çapraz terimlerin ortalamada sıfırlanmasıyla gösterir (İngilizce)."
    },
    {
      "title": "Wikipedia · Random walk",
      "url": "https://en.wikipedia.org/wiki/Random_walk",
      "note": "Kafes yürüyüşleri, Pearson'ın 1905 mektubu, Pólya'nın yineleme teoremi, Kakutani'ye atfedilen söz, Rayleigh dağılımı ve uygulamalar (İngilizce)."
    },
    {
      "title": "Wikipedia · Gambler's ruin",
      "url": "https://en.wikipedia.org/wiki/Gambler%27s_ruin",
      "note": "İflas olasılığının fark denklemiyle çözümü, Pascal'ın 1656 mektubu ve Huygens'in 1657 kitabındaki üç zarlı problem (İngilizce)."
    },
    {
      "title": "MathWorld · Pólya's Random Walk Constants",
      "url": "https://mathworld.wolfram.com/PolyasRandomWalkConstants.html",
      "note": "Pólya'nın 1921 teoremi, 3B dönme olasılığı 0.340537 ve Watson'ın 1939 integrali; 4 ile 8 boyut arası değerler (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Dört adım": {
      "at": 680,
      "question": "İkinci adımda sıfırda birleşen iki yol hangi komşulara ayrılıyor? Bu iki yoldan kaç farklı dört adımlık dönüş çıkarabilirsin?",
      "description": "İkinci sıradaki iki yol sıfırda birleşti. Üçüncü adıma geçerken her yol bir sağa ve bir sola ayrılıyor."
    },
    "Üç adım": {
      "at": 680,
      "question": "İkinci sırada sıfırın üzerinde 2 yazıyor. Sonraki sırada bu iki yolun uzantılarından herhangi biri orada kalabilir mi?",
      "description": "İki adım tamamlandı. Ortadaki iki yol ayrılmaya başlıyor. Üçüncü sıradaki tüm olası konumlar tek sayılı."
    }
  }
};
