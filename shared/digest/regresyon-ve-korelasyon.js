window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["regresyon-ve-korelasyon"] = {
  "slug": "regresyon-ve-korelasyon",
  "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir ölçümün hatası büyürken toplam hata küçülebilir mi? Bir doğruyu döndür, artık karelerinin alanlarını izle ve tek bir noktanın eğimi nasıl değiştirdiğini gör.",
  "hook": "Sarı halkalı ölçüm noktasını gözünden ayırma. Birazdan sarı doğru bu noktadan uzaklaşacak. Tam o sırada bütün ölçümler için daha iyi bir doğru bulmuş olman mümkün mü?",
  "predict": "Doğru son konumuna gelince en sağdaki karenin alanı ve altı karenin toplam alanı başlangıca göre nasıl değişmiş olacak?",
  "transfer": {
    "prompt": "Bir ölçümde artık 3’ten 4’e, başka birinde 5’ten 4’e değişti. Öteki artıklar sabit kaldı. İki kare toplamı hangi yönde değişti?",
    "answer": "İlk alan 9’dan 16’ya çıkarak 7 arttı. İkincisi 25’ten 16’ya inerek 9 azaldı. Artık büyüklüklerinin toplamı aynı kaldı ama karelerin toplamı 34’ten 32’ye indi."
  },
  "bigIdea": "Bir doğrunun verdiği tahmini ölçümden çıkar. Bu farka artık denir. En küçük kareler yöntemi altı artığın her birini ayrı ayrı küçültmeye çalışmaz. Artıkların karelerini toplar ve bu toplamın en küçük olduğu doğruyu seçer.",
  "story": [
    "Bir fidanın boyunu altı gün boyunca ölçtüğünü düşün. Yatay eksene günü, düşey eksene boyu koy. Her gün için bir işaretin var. Büyüme hızını tek sayıyla anlatmak istersen ilk ve son noktayı birleştirebilirsin. Peki aradaki dört ölçüm ne işe yaradı?",
    "Bir günün ölçümünü kapatıp o güne karşılık gelen çizgi yüksekliğini oku. Noktayı açınca gördüğün düşey fark o günün artığıdır. Bir gün fazla, ertesi gün eksik tahmin ettiysen iki farklı hata birbirini silebilir. İki uzunluğu birer karenin kenarı yaptığında ise ikisinin de alanı toplama katılır.",
    "Sahnede bunun için altı örnek ölçüm kullanıyoruz. Bir noktayı aşağı çektiğimizde o noktanın günü, yani x değeri aynı kalıyor. Doğruyu yönlendirme potansiyeli de aynı. Peki gerçek etkisi? Bunun için o noktayı silip bütün tahminlerin ne kadar kaydığına bakman gerekir."
  ],
  "core": [
    {
      "heading": "Doğru neden ortalamalardan geçiyor?",
      "body": "Tahminin a + bx ise i numaralı ölçümün artığı eᵢ = yᵢ − a − bxᵢ olur. Bu artıkların kareleri toplamına SSE diyelim. Eğimi sabit tutup doğruyu aşağı yukarı kaydır. En küçük toplamı bulduğunda artıkların toplamı sıfır olur. Bu nedenle doğru x ve y ortalamalarının kesişiminden geçer. Şimdi bu noktayı sabit tutup eğimi değiştir. Toplamın b’ye göre türevini de sıfıra eşitleyince ikinci koşul Σxᵢeᵢ = 0 çıkar. İki koşulu birlikte çözünce eğimi ve kesişimi bulursun.",
      "formula": "[n Σx; Σx Σx²]·[a; b] = [Σy; Σxy]<br>b = Sxy/Sxx,  a = <span class=ov>y</span> − b·<span class=ov>x</span>",
      "formulaNote": "Sxx = Σ(xᵢ − <span class=ov>x</span>)², Sxy = Σ(xᵢ − <span class=ov>x</span>)(yᵢ − <span class=ov>y</span>). Bütün x'ler aynıysa Sxx = 0 olur ve eğim tanımsızdır."
    },
    {
      "heading": "Yatay çizgiden ne kadar ilerledik?",
      "body": "Yatay çizgiyi y ortalamasına yerleştir. Başlangıçtaki karelerin toplamı SST olsun. Son ölçüm 3,6 iken toplam 7,13’ten 1,01’e iniyor. İlk toplamın yaklaşık %86’sını gidermiş olduk. Bu paya R² denir. Sabit terimli basit doğrusal regresyonda, iki değişkenin de değişkenliği varsa, Pearson korelasyonunun karesine eşittir. Eğimin işaretini görmek için r değerine dönmek gerekir.",
      "formula": "R² = 1 − SSE/SST = r²,  r = Sxy/√(Sxx·Syy)",
      "formulaNote": "Sayfanın varsayılan verisinde R² = 0,3934 ve r = +0,6272; |r² − R²| yalnız kayan nokta yuvarlamasıdır (5,6 × 10⁻¹⁷)."
    },
    {
      "heading": "Eğim ne kadar belirsiz?",
      "body": "Aynı x değerlerinde yeni ölçümler yapsan eğim biraz değişirdi. Bu değişimin ölçeğini standart hatayla tahmin ederiz. Doğrusal modelde bağımsız, ortalaması sıfır, sabit varyanslı normal hatalar varsay. İki katsayıyı veriden bulduğun için s² = SSE/(n − 2) kullanırsın. Eğimin standart hatası s/√Sxx olur. Gerçek eğim β ise (b − β)/SE(b) oranı n − 2 serbestlik dereceli t dağılımına uyar. Gürültü sağa doğru büyürse bu standart hata yanıltıcı olabilir.",
      "formula": "SE(b) = s/√Sxx,  b ± t<sub>1−α/2; n−2</sub>·SE(b)",
      "formulaNote": "Breusch–Pagan (Koenker biçimi): artıkların karesini (e²) x'e karşı uydur, LM = n·R² yaklaşık χ²₁ dağılır."
    },
    {
      "heading": "Uzak bir gözlem ne zaman etkili?",
      "body": "Bir noktanın kaldıracı, x değerinin ötekilerden ne kadar ayrıldığına bağlıdır. Aynı noktayı düşeyde taşıdığında kaldıracı değişmez ama doğru üzerindeki etkisi değişebilir. Noktayı silip modeli yeniden kur. Cook uzaklığı, tahminlerin bu işlemle ne kadar değiştiğini ölçer. Hem kaldıracı hem standartlaştırılmış artığı hesaba katar. Burada p, sabit terimle birlikte parametre sayısıdır. p = 2 olur. Karşılaştırma için Theil–Sen yöntemi farklı x değerlerine sahip nokta çiftlerinin eğimlerinin ortancasını kullanır.",
      "formula": "hᵢᵢ = 1/n + (xᵢ − <span class=ov>x</span>)²/Sxx<br>Dᵢ = rᵢ²·hᵢᵢ / (p(1 − hᵢᵢ)),  rᵢ = eᵢ/(s√(1 − hᵢᵢ))",
      "formulaNote": "Cook uzaklığını gözlemi tek tek dışarıda bırakarak da hesaplayabilirsin. Sonlu bir örnekte 4/n gibi eşikler incelemeye nereden başlayacağını önerir. Bir gözlemi silmek için tek başına yeterli gerekçe oluşturmaz."
    },
    {
      "heading": "Birlikte değişmenin olası nedenleri",
      "body": "Sıcak günlerde hem soğuk içecek satışı hem de plaja gelenlerin sayısı artabilir. İçecek satışı ile ziyaretçi sayısının korelasyonu, birinin diğerini artırdığını tek başına göstermez. Sıcaklığın her iki değişkenle doğrusal ilişkisini ayrı ayrı çıkarıp kalan artıkların korelasyonuna bakabilirsin. Bu kısmi korelasyondur. Başka ortak nedenler kalabileceğini de hesaba kat.",
      "formula": "r<sub>XY·Z</sub> = (r<sub>XY</sub> − r<sub>XZ</sub>·r<sub>YZ</sub>) / √((1 − r<sub>XZ</sub>²)(1 − r<sub>YZ</sub>²))",
      "formulaNote": "Ölçülmemiş bir ortak neden hiçbir formülle denetlenemez; hangi değişkene göre denetleneceğine veri değil, varsayılan nedensel yapı karar verir."
    }
  ],
  "lab": {
    "intro": "<a href='#tek-nokta-atolyesi'>Bir noktayı silince eğim kalır mı?</a> İki nokta bulutuna bak. Halkalı nokta çıkarıldığında hangisinde hâlâ bir eğim hesaplayabileceğini tahmin et. Ardından kendi doğrunu çiz ve artık karelerinin alanlarını topla.",
    "experiments": [
      {
        "title": "Kendi doğrunu en iyiye yaklaştır",
        "predict": "Eğimi azaltıp kesişimi yükseltirsen toplam hata alanı ne kadar değişir?",
        "do": "İlk bölümde kendi doğrunun karelerini göster. Önce a′ = 2 ve b′ = 0,5 kullan. Sonra a′ = 3,70 ve b′ = 0,35 seç.",
        "observe": "Toplam alan 16,332’den 8,818’e iner. İkinci değer en iyi doğrunun toplamından yaklaşık 0,003 daha yüksektir.",
        "explain": "Göz kararıyla birbirine çok benzeyen doğruları karelerin toplamıyla karşılaştırabilirsin. Bir artığın iki katına çıkması o karenin alanını dört katına çıkarır."
      },
      {
        "title": "Huni ve yanıltıcı '95 %'",
        "predict": "Sağa doğru genişleyen bir bulutta aynı %95 güven aralığı yöntemi gerçek eğimi ne sıklıkta yakalar?",
        "do": "İkinci bölümde sabit gürültüyle 1.000 veri kümesini sına. Sonra gürültünün x ile büyüdüğü düzene geçip tekrarla.",
        "observe": "Başlangıç tohumunda sabit gürültüyle aralıkların %94,2’si, genişleyen bulutta %90,9’u gerçek eğimi kapsar.",
        "explain": "İkinci durumda eğimler arasındaki standart sapma 0,0847. Sabit varyans kabulü belirsizliği bu deneyde olduğundan küçük gösterir. Sonuca başka bir tohumla da bak."
      },
      {
        "title": "Üç ek nokta: hangisi doğruyu devirir?",
        "predict": "Yatayda uzakta duran bir noktayı düşeyde taşırsan kaldıracı mı değişir, Cook uzaklığı mı?",
        "do": "Üçüncü bölümde önce doğru üzerindeki uzak noktayı, sonra ortada fakat doğruya uzak noktayı, en son hem merkezden hem doğrudan uzak noktayı seç.",
        "observe": "Kaldıraç sırasıyla 0,744, 0,079 ve 0,744. Cook uzaklığı 0,002, 0,437 ve 14,261. İlk ve son örnekte eğim 0,5202’den 0,0390’a iner.",
        "explain": "İlk ve son örnekte noktanın x değeri aynı. Doğrudan uzaklaştığında noktayı silerek bulduğun tahminlerle onu kullanarak bulduğun tahminler arasındaki fark artar."
      },
      {
        "title": "Gizli ortak neden ve müdahale",
        "predict": "X ile Y arasında doğrudan bir etki kurmadan pozitif korelasyon üretebilir misin?",
        "do": "Dördüncü bölümde gizli ortak neden Z örneğini seç. γ = 0 iken korelasyonla kısmi korelasyonu karşılaştır. Ardından müdahaleyi aç.",
        "observe": "Korelasyon 0,485 iken Z hesaba katıldığında kısmi korelasyon −0,022. Müdahale sonrasında korelasyon 0,024.",
        "explain": "Bu modelde Z iki değişkeni de etkiliyor. X’i Z’den bağımsız seçince ortak nedenden kaynaklanan ilişki çözülüyor. Sonlu örnekte kalan küçük fark beklenebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Uç noktayı tam tutturan doğru",
      "body": "On nokta aynı x değerinde, bir nokta başka bir x değerindeyse en küçük kareler doğrusu yalnız duran noktadan geçer. Oradaki ölçümün doğru olduğunu bu kusursuz uyumdan anlayamazsın."
    },
    {
      "title": "Verinin üçte birine yakını bozulabilir",
      "body": "Theil–Sen doğrusu, veri noktalarının yaklaşık 29,3 %'ü keyfî biçimde bozulana kadar sınırsız kaçmaz. En küçük kareler doğrusunda ise tek bir nokta yeter: onu yeterince uzağa taşırsan eğim istediğin değere gider. Sayfadaki 03. sekmede tek nokta EKK eğimini 0,518'den 0,039'a indirirken Theil–Sen 0,491'den yalnız 0,467'ye iner."
    },
    {
      "title": "Regresyon bir kalıtım gözleminden doğdu",
      "body": "Galton'un kokulu bezelyelerinde iri ana tohumların yavruları da ortalamadan iriydi, ama sapma ana tohumdakinin yalnız üçte biri kadardı. Galton buna 'geri dönüş' dedi ve sözcük sonradan 'regresyon' oldu. Bugün aynı sözcük, ortalamaya dönüşle hiç ilgisi olmayan her doğru uydurmanın adı."
    }
  ],
  "worked": {
    "title": "On bir noktanın eğimi kaç ölçüme dayanıyor?",
    "prompt": "Anscombe’un ilk kümesinde x değerleri 4’ten 14’e kadar ardışık tam sayılar. Yükseklik ortalaması 7,5009, Sxy = 55,01 ve SSE = 13,763. Eğim ve %95 güven aralığını bul. Dördüncü kümede en sağdaki noktayı kapatınca ne olur?",
    "steps": [
      "Ortadaki x değeri 9. İki tarafta da birden beşe kadar eşit uzaklıklar var. Sxx = 2 × (1² + 2² + 3² + 4² + 5²) = 110.",
      "Eğim b = 55,01 / 110 ≈ 0,5001. Doğru ortalamaların kesişiminden geçeceği için a = 7,5009 − 9b ≈ 3,0001.",
      "İki katsayı bulduğun için 11 − 2 = 9 serbestlik derecesi kalır. s = √(13,763 / 9) ≈ 1,237. Eğimin standart hatası s / √110 ≈ 0,1179.",
      "Kritik t değeri 2,2622. Eğime yaklaşık 2,2622 × 0,1179 ekleyip çıkar. Anscombe dörtlüsünde ilk kümenin sonuçlarıyla karşılaştır.",
      "Dördüncü kümede on ölçüm x = 8’de, kalan tek ölçüm x = 19’da. Uç noktanın kaldıracı 1/11 + 100/110 = 1. Bu noktayı kaldırdığında kalan on ölçümün tümü aynı x değerinde. Artık Sxx = 0 olduğundan benzersiz bir eğim hesaplayamazsın."
    ],
    "result": "İlk kümede eğim yaklaşık 0,5001. Model varsayımları altında %95 güven aralığı 0,2334 ile 0,7668 arasında. Dördüncü kümede benzer bir aralık bulursun ama sağdaki tek ölçümde hata olup olmadığını aynı konumda başka ölçümlerle denetleyemezsin."
  },
  "misconceptions": [
    {
      "myth": "En iyi doğru her ölçüme mümkün olduğunca yakındır.",
      "truth": "Son gözlem 0,6 iken sağdaki kare büyüyor. Ötekilerdeki toplam azalma daha büyük olduğu için bütün alan küçülüyor."
    },
    {
      "myth": "Korelasyon sıfırsa iki değişken arasında ilişki yoktur.",
      "truth": "r yalnız doğrusal eğilimi ölçer. 04. sekmede 'Tekdüze değil: y = x²' seçeneğinde y tamamen x'e bağlıdır, yine de r = −0,0621 ve Spearman −0,0565 çıkar. Tekdüze ama eğri ilişkide (y = eˣ) Spearman +0,9916 iken Pearson +0,8457'de kalır."
    },
    {
      "myth": "En büyük artıklı nokta, doğruyu en çok etkileyen noktadır.",
      "truth": "Etki artık ile kaldıracın birleşimidir. 03. sekmede ortadaki aykırı noktanın dış standart artığı +11,54 ama Cook uzaklığı 0,437; uzak noktanınki −9,02 ama Cook uzaklığı 14,261. Uzak bir nokta doğruyu kendine çektiği için artığı küçük bile görünebilir."
    },
    {
      "myth": "Aralık kısıtlaması korelasyonu değiştirmez; ilişki aynı kaldıkça r de aynıdır.",
      "truth": "Bütün nüfusta ρ = 0,6 olan bir ilişkide yalnız x'i en büyük olan 30 % tutulursa r kuramsal olarak 0,36'ya iner; sayfa 2000 noktalık örnekte +0,596'dan +0,400'e düştüğünü ölçer. Eğim değişmez, ama x'in yayılımı küçüldüğü için gürültünün payı büyür."
    }
  ],
  "glossary": [
    {
      "term": "Artık (eᵢ)",
      "definition": "Gözlenen değer ile doğrunun tahmini arasındaki dikey fark, eᵢ = yᵢ − ŷᵢ."
    },
    {
      "term": "Normal denklemler",
      "definition": "SSE'nin a ve b'ye göre türevlerini sıfırlayan iki doğrusal denklem; en küçük kareler doğrusunu kesin olarak verir."
    },
    {
      "term": "Belirleme katsayısı (R²)",
      "definition": "y'deki toplam değişimin doğrunun açıkladığı payı, 1 − SSE/SST. Tek açıklayıcılı modelde r²'ye eşittir."
    },
    {
      "term": "Değişen varyans",
      "definition": "Hata yayılımının x ile değişmesi (huni biçimli artıklar); eğimi bozmaz ama standart hata formülünü yanıltır."
    },
    {
      "term": "Kaldıraç (hᵢᵢ)",
      "definition": "Bir noktanın x ekseninde ne kadar yalnız olduğunun ölçüsü; 1/n ile 1 arasında, toplamı parametre sayısına eşit."
    },
    {
      "term": "Cook uzaklığı",
      "definition": "Bir nokta silindiğinde bütün uydurulmuş değerlerin toplam kayması, p·s² ile ölçeklenmiş."
    },
    {
      "term": "Spearman sıra korelasyonu",
      "definition": "Ölçümler yerine sıraların Pearson korelasyonu; tekdüze her ilişkiyi yakalar, tek aykırı noktaya daha az duyarlıdır."
    },
    {
      "term": "Kısmi korelasyon",
      "definition": "Üçüncü bir değişkenin doğrusal etkisi her ikisinden çıkarıldıktan sonra kalan X–Y korelasyonu."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisansta <strong>Olasılık ve İstatistik</strong> dersinde bu sayfanın tek açıklayıcılı modeli, ardından <strong>Regresyon Çözümlemesi</strong> ya da <strong>Ekonometri</strong> dersinde matris biçimi gelir: y = Xβ + ε, normal denklemler XᵀXβ = Xᵀy ve şapka matrisi H = X(XᵀX)⁻¹Xᵀ. <strong>Lineer Cebir</strong> bunun geometrisini verir: ŷ, y'nin X'in sütun uzayına dik izdüşümüdür ve artık o uzaya diktir. Sayısal olarak XᵀX'i açıkça kurmak yerine QR ya da SVD ayrışımı kullanılır, çünkü XᵀX koşul sayısının karesini taşır.",
      "Varsayımlar bozulduğunda araç kutusu genişler: değişen varyansa dayanıklı (White) standart hatalar, ağırlıklı en küçük kareler, Huber gibi sağlam kestiriciler, çok değişkende ridge ve lasso. Korelasyonla nedensellik arasındaki boşluğu ise <strong>nedensel çıkarım</strong> kapatmaya çalışır: rastgele atamalı deneyler, yönlü nedensel graflar ve hangi değişkene göre denetlenmesi ya da denetlenmemesi gerektiğini söyleyen kurallar."
    ],
    "topics": [
      "Çoklu regresyon ve şapka matrisi",
      "QR ve SVD ile en küçük kareler",
      "Genelleştirilmiş doğrusal modeller",
      "Sağlam regresyon",
      "Ridge ve lasso",
      "Nedensel çıkarım"
    ]
  },
  "quiz": [
    {
      "question": "Son gözlemi 3,6’dan 0,6’ya indirip x değerini sabit tuttuğunda hangi büyüklük aynı kalır?",
      "options": [
        "Eğim",
        "Son artığın karesi",
        "Son noktanın kaldıracı",
        "Ortalama yükseklik"
      ],
      "answer": 2,
      "explanation": "Kaldıraç tüm x değerlerinden hesaplanır. Son y değişse de x listesi aynı kalır. Noktanın doğru üzerindeki gerçek etkisi ise değişebilir."
    },
    {
      "question": "Aynı gürültü ve aynı x aralığıyla nokta sayısını 30'dan 120'ye çıkarırsan eğimin standart hatası yaklaşık ne olur?",
      "options": [
        "Dörtte birine iner",
        "Yarısına iner",
        "Değişmez",
        "İki katına çıkar"
      ],
      "answer": 1,
      "explanation": "SE(b) = s/√Sxx ve Sxx nokta sayısıyla orantılı büyür; s aynı kalır. Dört kat nokta √4 = 2 kat küçük SE verir. 02. sekmede n'yi değiştirip '1000 veri kümesiyle sına' ile b'nin SD'sinin 0,0659'dan 0,0333'e indiğini görebilirsin."
    },
    {
      "question": "Gizli ortak neden deneyinde γ = 0 iken r(X, Y) +0,485 ölçülüyor. Z'ye göre denetlenen kısmi korelasyon ve 'Müdahale' sonrası r için en iyi tahmin hangisi?",
      "options": [
        "İkisi de yaklaşık +0,49 kalır",
        "Kısmi korelasyon sıfıra yakın, müdahale sonrası r de sıfıra yakın",
        "Kısmi korelasyon sıfıra yakın ama müdahale sonrası r +0,49 kalır",
        "İkisi de −0,49 olur"
      ],
      "answer": 1,
      "explanation": "X ile Y arasındaki bağın tamamı Z'den geliyor. Z'nin izi çıkarılınca kısmi korelasyon −0,022'ye, X kurayla atanınca r +0,024'e iner; ikisi de örnekleme gürültüsü düzeyindedir."
    }
  ],
  "next": [
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Eğimin tek bir örnekten ötekine nasıl değiştiğini güven aralığıyla ilişkilendir."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "En küçük kareler sekmesinde normal denklemlerin geometrisi: sütun uzayına izdüşüm, QR ve SVD ile çözüm."
    },
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem, Ölçme ve Belirsizlik: Basamak, Yayılım, Hata ve Uydurma",
      "why": "Ölçüm belirsizliğiyle ağırlıklı grafik uydurma ve artıkların modeli sorgulaması."
    },
    {
      "href": "psikometri-ve-olcme.html",
      "title": "Psikometri: Güvenirlik, Geçerlik, Faktör Analizi, Madde Tepki Kuramı, Normlar",
      "why": "Korelasyonun ölçme kuramındaki yeri: güvenirlik, düşüklük düzeltmesi, faktör analizi ve görünmeyen bir özelliği ölçmenin sınırları."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Least squares",
      "url": "https://en.wikipedia.org/wiki/Least_squares",
      "note": "Yöntemin tarihi: Piazzi ve Ceres (1801), Gauss'un tahmini, Legendre 1805, Gauss 1809 ve öncelik tartışması (İngilizce)."
    },
    {
      "title": "Wikipedia · Francis Galton",
      "url": "https://en.wikipedia.org/wiki/Francis_Galton",
      "note": "Bezelye deneyleri (1875–1877), 'reversion', 1886 regresyon makalesi, r harfi ve korelasyonun yeniden keşfi (İngilizce)."
    },
    {
      "title": "Francis J. Anscombe · Graphs in Statistical Analysis (1973)",
      "url": "https://www.sjsu.edu/faculty/gerstman/StatPrimer/anscombe1973.pdf",
      "note": "Dört özgün veri kümesi, özet istatistikleri ve uydurulan doğru birbirine çok yakın olsa da grafiklerin farklı örüntüler gösterdiğini açıklar (İngilizce)."
    },
    {
      "title": "Wikipedia · Theil–Sen estimator",
      "url": "https://en.wikipedia.org/wiki/Theil%E2%80%93Sen_estimator",
      "note": "Theil 1950 ve Sen 1968, çift eğimlerinin ortancası ve 29,3 %'lük kırılma noktası (İngilizce)."
    },
    {
      "title": "Wikipedia · Simpson's paradox",
      "url": "https://en.wikipedia.org/wiki/Simpson%27s_paradox",
      "note": "Pearson 1899, Yule 1903, Simpson 1951 ve adı koyan Blyth 1972; grupların birleşince tersine dönen ilişkisi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Gözlenen değer 3,6": {
      "at": 500,
      "question": "Son kare 0,23’e kadar küçüldü. Sarı doğru noktayı geçtikten sonra toplamı azaltmaya devam ederken bu karenin alanı nasıl değişebilir?",
      "description": "Eğim yaklaşık 0,296. Son kare 0,23 ve bütün karelerin toplamı yaklaşık 2,54. Doğru halkalı noktanın altında."
    },
    "Gözlenen değer 0,6": {
      "at": 500,
      "question": "Son kare büyüdüğü hâlde toplam 7,33’ten 6,98’e indi. Bu artışı hangi karelerin küçülmesi karşıladı?",
      "description": "Eğim yaklaşık 0,081. Son kare 2,21’e ulaştı. İlk iki kare ve sondan bir önceki kare başlangıçtakinden küçük."
    }
  }
};
