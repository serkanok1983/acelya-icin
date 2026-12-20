window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["vektorler"] = {
  "predict": "Akıntıyı seç. Karşı kıyıya vardığında kaç saniye geçmiş olacak? İskelenin hangi yanında, kaç metre uzağında olacaksın?",
  "transfer": {
    "prompt": "Bir bavulu yere paralel 5 metre sürüklüyorsun. Sapı yukarı doğru eğik tutarken kuvvetin ileri bileşeni 12, yukarı bileşeni 9 newton. Bavula bu kuvvetle ne kadar iş yaparsın?",
    "answer": "Yer değiştirme yalnız yatay olduğundan yukarı yönlü bileşenin skaler çarpıma katkısı sıfırdır. İleri bileşeni yol boyunca sabit tutarsan yaptığın iş 12 × 5 = 60 joule olur."
  },
  "slug": "vektorler",
  "title": "Vektörler: Yönü Olan Sayıların Aritmetiği",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Salı tam karşıya sürerken kıyıdan bakınca neden çapraz gittiğini izle. Dümeni çevir, varış yerini ve geçiş süresini karşılaştır.",
  "hook": "Salın burnu iskeleyi gösteriyor. Neden başka bir yerde kıyıya çıkıyorsun? Bir arkadaşın çıkış noktasında suya bir yaprak bırakıyor. Sen de o anda 100 metre ilerideki iskeleye doğru yola çıkıyorsun. Suya göre her saniye 5 metre ilerlerken akıntı ikinizi de kıyı boyunca 3 metre taşıyor.",
  "bigIdea": "Yaprağa göre dümdüz ilerliyorsun. Kıyıya göre aynı anda hem ileri hem yana gidiyorsun. <strong>Hız vektörü</strong> ne kadar hızlı ve hangi yönde gittiğini birlikte anlatır. Suya göre hızınla suyun kıyıya göre hızını topladığında arkadaşının gördüğü hareketi bulursun.",
  "story": [
    "Bir salın izini çizmek için iki hareketi aynı anda izliyorsun. Aynı fikrin eski bir anlatımı, Aristoteles’in okuluyla ilişkilendirilen <em>Mekanik Problemler</em> adlı metinde karşımıza çıkar. Bir noktayı aynı anda iki yönde hareket ettirirsen ortaya bir paralelkenarın köşegeni çıkar. Bunu bir kâğıtla dene. Kalemi sayfada yukarı doğru sabit hızla sürerken bir arkadaşın kâğıdı masada sağa doğru sabit hızla çeksin. Çizdiğin mürekkep izi kâğıda göre dümdüz yukarı uzanır. Masanın üstünden çekilen bir kayıtta ise kalemin ucu çapraz ilerler. Şimdi kâğıdın yerine suyu, kalemin yerine salı koy. 1687’de Newton da <em>Principia</em>’da iki kuvvetin birlikte etkisini anlatırken paralelkenarın köşegeninden yararlanmıştı.",
    "Yine de 19. yüzyılın ortasına kadar bugünkü anlamıyla 'vektör' diye bir sözcük yoktu. İrlandalı matematikçi William Rowan Hamilton, karmaşık sayılarla düzlemdeki noktaları çarpabildiği gibi uzaydaki noktaları da çarpmak istiyordu. Sonradan oğluna yazdığı mektuba göre, 1843 Ekim'inin ilk günlerinde çocukları her sabah kahvaltıda 'Babacığım, üçlüleri çarpabiliyor musun?' diye sorar, o da üzgün bir baş sallayışla 'Hayır, onları yalnızca toplayıp çıkarabiliyorum' derdi. 16 Ekim 1843'te eşiyle Dublin'de Kraliyet Kanalı boyunca yürürken cevap aklına geldi: üçlüler değil, dörtlüler. Temel kuralı, <em>i² = j² = k² = ijk = −1</em>, Brougham (bugünkü Broom) Köprüsü'nün bir taşına kazıdı. Kazıdan iz kalmadı ama köprüde bugün bir plaket var. Hamilton bu dörtlülere <strong>kuaterniyon</strong> dedi; üç parçalı kısmına Latincede 'taşıyıcı' anlamına gelen <em>vector</em>, tek sayılık kısmına <em>scalar</em> adını verdi.",
    "Kuaterniyonlar güçlüydü ama hantaldı. 1880'lerde iki kişi birbirinden bağımsız olarak aynı ameliyatı yaptı: Yale'de Josiah Willard Gibbs ve 16 yaşında okulu bırakmak zorunda kalıp telgrafçı olarak çalışmış, kendi kendini yetiştirmiş İngiliz Oliver Heaviside. İkisi de kuaterniyonun vektör kısmını kesip ayırdı ve iki ayrı çarpım tanımladı: bugün nokta (·) ve çarpı (×) dediğimiz çarpımlar. Gibbs <em>Elements of Vector Analysis</em>'in ilk yarısını 1881'de öğrencileri için bastırdı; Heaviside 1884'te Maxwell'in yirmi denklemlik elektromanyetizmasını bugün ders kitaplarında gördüğümüz dört vektör denklemine indirdi. Kuaterniyon taraftarlarıyla sert bir tartışma koptu; Heaviside, kendi ihtiyacı olan vektör hesabı için kuaterniyonun 'yalnızca gereksiz değil, küçümsenemeyecek boyutta bir kötülük' olduğunu yazdı. 1901'de Edwin Bidwell Wilson'ın Gibbs'in derslerinden derlediği <em>Vector Analysis</em>, vektör hesabını kuaterniyonlara dayanmadan, kendi başına ayakta duran bir sistem olarak kurdu; bugün kullandığımız gösterim büyük ölçüde bu çizgiden gelir."
  ],
  "core": [
    {
      "heading": "Bir oku iki sayıyla anlat",
      "body": "Sağı ve karşı kıyı yönünü pozitif seç. Sağa 3, karşıya 5 metre ilerlersen yer değiştirmen (3, 5) metredir. İkinci sayı tek başına toplam uzaklığı vermez. Okun uzunluğu Pisagor bağıntısıyla √34 metre çıkar.",
      "formula": "A = A<sub>x</sub> <span class=hat>i</span> + A<sub>y</sub> <span class=hat>j</span>,  A<sub>x</sub> = |A| cos θ,  A<sub>y</sub> = |A| sin θ<br>A<sub>x′</sub> = A<sub>x</sub> cos φ + A<sub>y</sub> sin φ,  A<sub>y′</sub> = −A<sub>x</sub> sin φ + A<sub>y</sub> cos φ",
      "formulaNote": "İkinci satırın karelerini topla: çapraz terimler birbirini götürür, cos²φ + sin²φ = 1 kalır. A<sub>x′</sub>² + A<sub>y′</sub>² = A<sub>x</sub>² + A<sub>y</sub>², yani büyüklük eksenlerden bağımsızdır.",
      "more": "Eksenleri döndürünce uzunluk neden değişmez?",
      "advancedFormula": true,
      "further": [
        "Kütle, sıcaklık, süre tek bir sayı ve birimle tam söylenir; bunlara <strong>skaler</strong> denir. 'Beş kilometre yürüdüm' dersen nereye vardığını bilemem; yön eksik. <strong>Vektör</strong>, büyüklüğü ve yönü birlikte taşıyan niceliktir ve ok olarak çizilir. Oku sayıya çevirmek için birbirine dik iki <strong>birim vektör</strong> seçersin, <span class=hat>i</span> ve <span class=hat>j</span>; okun bunlar boyunca payları <strong>bileşenleridir</strong>. Ama eksen seçimi senindir. Eksenleri φ kadar döndürürsen ok yerinde durur, onu tarif eden iki sayı değişir. Sayfada bileşke R = (4.00, 3.00) iken <strong>Eksenleri döndür φ</strong> 30° yapıldığında bileşenler (4.96, 0.60), 90° yapıldığında (3.00, −4.00) olur; büyüklük hep 5.00 kalır. Fizik yasaları bu yüzden vektörlerle yazılır: bir vektör eşitliği, hangi eksenleri seçersen seç doğrudur."
      ]
    },
    {
      "heading": "İki hareketi aynı anda izle",
      "body": "Bir saniyede su seni (3, 0) metre taşır. Aynı anda sen de suya göre (0, 5) metre ilerlersin. Okları uç uca getir. Başlangıçtan son uca çizdiğin ok (3, 5) olur. Çizimi iki adımda yaptın ama ikisi için de aynı bir saniye geçti.",
      "formula": "A + B = (A<sub>x</sub> + B<sub>x</sub>, A<sub>y</sub> + B<sub>y</sub>)<br>|A + B|² = |A|² + |B|² + 2|A||B| cos γ<br>||A| − |B|| ≤ |A + B| ≤ |A| + |B|",
      "formulaNote": "γ, kuyrukları aynı noktaya konmuş iki ok arasındaki açıdır. cos γ, −1 ile 1 arasında kaldığı için üçüncü satır ikinciden hemen çıkar.",
      "more": "Açı değişince toplamın boyu ne olur?",
      "advancedFormula": true,
      "further": [
        "İki vektörü toplamak için ikincisinin kuyruğunu birincinin ucuna taşı; başlangıçtan son uca çizilen ok <strong>bileşkedir</strong>. Önce B sonra A yürüsen de aynı köşeye varırsın: iki yol bir paralelkenar kurar, bileşke onun köşegenidir. Sayılarla iş daha da kolaydır, x'ler kendi aralarında, y'ler kendi aralarında toplanır. Çıkarma ayrı bir işlem değildir: A − B, A'ya (−1)·B eklemektir. Bileşkenin boyunu aradaki γ açısı belirler; boyları 4 ve 3 olan iki ok aynı yönde 7, dik durumda 5, zıt yönde 1 verir. Hangi açıyı seçersen seç bileşke bu iki uç değerin dışına çıkamaz; buna <strong>üçgen eşitsizliği</strong> denir ve sayfa bunu her an 1.00 ≤ 5.00 ≤ 7.00 biçiminde yazar."
      ]
    },
    {
      "heading": "İleri yöndeki payı bul",
      "body": "Tekneyi kıyıda bir iple çektiğini düşün. Kuvvetin ne kadarının gidiş yönünde olduğunu bulmak için o yöndeki izdüşümünü alırsın. Bu payı gidilen mesafeyle çarptığında <strong>skaler çarpımı</strong>, burada yapılan işi bulursun.",
      "formula": "A·B = A<sub>x</sub>B<sub>x</sub> + A<sub>y</sub>B<sub>y</sub> + A<sub>z</sub>B<sub>z</sub> = |A||B| cos θ",
      "formulaNote": "A'nın B üzerindeki izdüşümü A·B/|B| kadardır; açılış değerlerinde sayfa bunu 3.05 diye yazar. A·B = 0 ise ve iki ok da sıfır değilse oklar diktir.",
      "more": "İki okun dikliğini tek sayıyla denetle",
      "advancedFormula": true,
      "further": [
        "İki vektörden tek bir sayı üreten çarpımı bileşenlerle tanımla: A·B = A<sub>x</sub>B<sub>x</sub> + A<sub>y</sub>B<sub>y</sub> + A<sub>z</sub>B<sub>z</sub>. Bu tanımla A·A = |A|² olur. Şimdi A, B ve A − B oklarının kurduğu üçgene iki yoldan bak. Cebir der ki |A − B|² = (A − B)·(A − B) = |A|² + |B|² − 2 A·B. Kosinüs teoremi der ki |A − B|² = |A|² + |B|² − 2|A||B| cos θ. İkisi aynı uzunluğu anlattığına göre A·B = |A||B| cos θ. <strong>Skaler çarpım</strong> böylece bir okun öbürü yönündeki payını ölçer: oklar dikse sıfırdır, zıt yönlere bakıyorlarsa negatiftir. Sayfanın açılışında A = (4, 1, 0) ve B = (2, 3, 0) için 4·2 + 1·3 = 11.00; aynı sayı, ölçülen θ = 42.27° ile |A||B| cos θ'dan da çıkar. Fizikte iş tam olarak budur: W = F·d."
      ]
    },
    {
      "heading": "Döndürmeye hangi bileşen yarar?",
      "body": "Bir anahtarı sapı boyunca itersen cıvatayı döndüremezsin. Aynı noktadan sapa dik uygularsan kuvvetin döndürücü etkisi en büyük olur. <strong>Vektörel çarpım</strong> bu etkinin büyüklüğünü ve dönme ekseninin yönünü verir.",
      "formula": "A × B = (A<sub>y</sub>B<sub>z</sub> − A<sub>z</sub>B<sub>y</sub>) <span class=hat>i</span> + (A<sub>z</sub>B<sub>x</sub> − A<sub>x</sub>B<sub>z</sub>) <span class=hat>j</span> + (A<sub>x</sub>B<sub>y</sub> − A<sub>y</sub>B<sub>x</sub>) <span class=hat>k</span><br>|A × B|² + (A·B)² = |A|²|B|²",
      "formulaNote": "İlk satır, satırları (<span class=hat>i</span>, <span class=hat>j</span>, <span class=hat>k</span>), (A<sub>x</sub>, A<sub>y</sub>, A<sub>z</sub>) ve (B<sub>x</sub>, B<sub>y</sub>, B<sub>z</sub>) olan 3×3 determinantın açılımıdır. İki satırın yeri değişince determinant işaret değiştirir; ters değişme kuralı buradan gelir.",
      "more": "İki okun oluşturduğu alanı ve yönünü bul",
      "advancedFormula": true,
      "further": [
        "İkinci çarpımın sonucu bir vektördür. <strong>Vektörel çarpım</strong> A × B'nin büyüklüğü |A||B| sin θ, yani iki okun gerdiği paralelkenarın alanıdır; yönü bu paralelkenara diktir ve sağ el kuralıyla seçilir: dört parmağın A'dan B'ye kıvrılırken başparmağın A × B'yi gösterir. Sıra değişince parmaklar ters yöne kıvrılır: B × A = −(A × B). Bir okun kendisiyle çarpımı sıfırdır, çünkü gerilen alan yoktur. Açılış değerlerinde A × B = (0.00, 0.00, 10.00): alan 10.00, yön ekrandan sana doğru. İki çarpım birbirini tamamlar: 11² + 10² = 221 = 17 × 13 = |A|²|B|², çünkü cos²θ + sin²θ = 1. Üçüncü bir C eklenince A·(B × C) üç okun gerdiği paralelyüzün işaretli hacmini verir; sayfadaki C = (1, 1, 3) ile 30.00. Fizikteki karşılığı torktur: τ = r × F."
      ]
    },
    {
      "heading": "Hızı kime göre ölçüyorsun?",
      "body": "Suya göre hızınla suyun kıyıya göre hızını toplarsan kıyıya göre hızını bulursun. Akıntı kıyıya paralel olduğunda seni doğrudan karşıya yaklaştırmaz. Dümeni çevirirsen karşıya giden payı sen değiştirmiş olursun.",
      "formula": "v<sub>yer</sub> = v<sub>araç/ortam</sub> + u<sub>ortam</sub><br>t = w / (v cos θ),  sürüklenme = (u − v sin θ)·t",
      "formulaNote": "Nehir genişliği w, akıntı hızı u ve aracın suya göre hızı v. Bu modelde kıyılar paralel, akıntı her yerde aynı, aracın yönü sabit. Akıntı sola dönerse kıyıya bağlı eksen takımında yatay bileşenin işareti değişir.",
      "more": "Akıntı daha hızlıysa en iyi rotayı hesapla",
      "advancedFormula": true,
      "further": [
        "Bir yaprakla birlikte sürüklenen gözlemci, salı saniyede 5 metre karşıya giderken görür. Kıyıdan bakan biri aynı saniyede suyun salı 3 metre sağa taşıdığını da ölçer. O hâlde <strong>kıyıya göre hız</strong> (3, 5) ve büyüklüğü √34 ≈ 5,83 m/s. Yüz metrelik nehri geçme süresini bulurken hangi sayıya böleceksin? Karşıya olan mesafeyi yalnız ikinci bileşen kapatır. Salın burnunu tam karşıdan akıntıya karşı θ kadar çevirirsen bu bileşen v cos θ olur. Yana doğru hız ise u − v sin θ değerine düşer. İlk hedefin erken varmaksa θ = 0 seç. İskeleyi tam tutturmak istiyorsan v sin θ = u olmalı. Bunun için v &gt; u gerekir. Hızlar eşitken bütün gücü akıntıyı dengelemeye ayırırsan karşıya ilerleyemezsin.",
        "<strong>Akıntı tekneden hızlıysa iskeleye ne kadar yaklaşabilirsin?</strong>",
        "Bu kez su 5 m/s, tekne suya göre 3 m/s hızla gidiyor. Genişlik yine 100 m. Dümeni tam karşıdan akıntının tersine doğru θ kadar çevir. Sabit bir yönle karşıya geçerken sürüklenmeyi en aza indir.",
        "Akıntı yönünü x, karşı kıyı yönünü y seç. Akıntı hızı u, tekne hızı v, genişlik w olsun. Yere göre hızın bileşenleri u − v sin θ ve v cos θ. Karşıya geçmek için cos θ pozitif olmalı.",
        "Geçiş süresi t = w/(v cos θ). Yanal sürüklenme x(θ) = (w/v)(u − v sin θ)/cos θ. Sürenin en küçük olduğu θ = 0° için t ≈ 33,33 s ve x ≈ 166,67 m.",
        "Açıyı radyan cinsinden alıp türevini bul. x′(θ) = (w/v)(u sin θ − v)/cos²θ. Türev sin θ = 3/5 noktasında eksiden artıya geçer. Bu yüzden en az sürüklenme yaklaşık 36,87° açıda gerçekleşir.",
        "Bu açıda cos θ = 0,8. Geçiş süresi 100/2,4 ≈ 41,67 s, sürüklenme 3,2 × 100/2,4 ≈ 133,33 m olur.",
        "Geometrik bir denetim de yapabilirsin. Yere göre hızın bileşenleri 3,2 ve 2,4. Suya göre hızın bileşenleri −1,8 ve 2,4. Skaler çarpımları −5,76 + 5,76 = 0 olduğu için bu iki hız birbirine dik.",
        "En kısa süre ile en az sürüklenme yine farklı rotalarda gerçekleşti. Üstelik bu kez akıntı daha hızlı olduğu için hiçbir sabit yön tekneyi tam iskeleye götüremiyor."
      ]
    }
  ],
  "lab": {
    "intro": "Önce çizdiğin okun eksenler değiştiğinde nasıl tarif edildiğini incele. Ardından farklı çarpımları karşılaştır. Bağıl hız deneyinde teknenin rotasına geri dön.",
    "experiments": [
      {
        "title": "3 ile 4 ne zaman 7, 5, 1 eder?",
        "predict": "Boyları 4 ve 3 olan iki okun bileşkesi en çok ve en az kaç olabilir? B'yi ters çevirip A − B'yi kurarsan |R| değişir mi? Eksenleri 30° döndürmek bileşkenin boyunu etkiler mi?",
        "do": "Toplama ve bileşenler bölümünü sıfırla. B’yi seçip bileşenlerini (3, 0) yap. Önce zıt okları, sonra başlangıçtaki dik okları karşılaştır. Eksenleri 30°, 37° ve 90° döndür. Kapalı üçgeni de dene.",
        "observe": "Açılışta |R| iki sütunda da 5.00, yön 36.87°, farklar 0.000; ilk iki ok arasındaki açı 90.00°, üçgen eşitsizliği kartı 1.00 ≤ 5.00 ≤ 7.00. B = (3, 0) iken |R| = 7.00 ve açı 0.00°; “Zıt oklar”da |R| = 1.00 ve açı 180.00°. Ters çevirince R = (4.00, −3.00), |R| yine 5.00, yön 323.13°. Döndürülmüş eksenlerde bileşenler sırasıyla (4.96, 0.60), (5.00, −0.01) ve (3.00, −4.00) olur; yanındaki kart hep 5.00 · fark 0.000 yazar. “Kapalı üçgen”de |R| = 0.00, yön “tanımsız”.",
        "explain": "Bileşke aradaki açıya bağlıdır: |R|² = 16 + 9 + 24 cos γ, yani γ = 0°, 90° ve 180° için 7, 5 ve 1. Dik oklarda cos γ = 0 olduğundan B'yi ters çevirmek boyu değiştirmez, yalnız yönü x ekseninin öbür yanına atar. Eksen döndürmede 4 cos 30° + 3 sin 30° = 4.96 ve −4 sin 30° + 3 cos 30° = 0.60; y′ bileşeni tan φ = 3/4, yani φ = 36.87° iken sıfırlanır, kaydırıcı 1° adımlı olduğu için 37°'de −0.01 kalır. Üç ok uç uca kapalı bir üçgen çizdiğinde bileşke sıfır vektörüdür ve yönü yoktur."
      },
      {
        "title": "İki çarpım, iki uç durum",
        "predict": "A = (4, 1, 0) ve B = (2, 3, 0) için A·B ve |A × B| kaç eder? Oklar dikleştiğinde bu iki sayıdan hangisi sıfırlanır, hangisi en büyük değerini alır? B × A, A × B'den nasıl ayrılır?",
        "do": "Çarpımlar bölümünü sıfırla. Önce dik, sonra paralel okları seç. Uzay görünümünde çarpım sırasını değiştir. Hangi değer işaret değiştirdi?",
        "observe": "Açılışta A·B iki sütunda da 11.00, |A×B| = alan 10.00; hacim satırı, altında yazan C = (1.00, 1.00, 3.00) ile 30.00; farklar 0.000. Açı 42.27° · cos θ = 0.740, A × B = (0.00, 0.00, 10.00), yön “+z: ekrandan sana doğru”. “Dik”te A·B = 0.00, alan 13.00; “Paralel”de A·B = 10.00, alan 0.00 ve yön “tanımsız (A × B = 0)”. “Uzayda” A·B = 3.00, A × B = (−5.00, −4.00, 7.00), |A×B| = 9.49, θ = 72.45°, hacim 12.00 verir; kutuyu işaretleyince B × A = (5.00, 4.00, −7.00) çizilir.",
        "explain": "Bileşenlerden: 4·2 + 1·3 = 11 ve 4·3 − 1·2 = 10. İki sayı birbirine bağlıdır: 11² + 10² = 221 = |A|²|B|² = 17 × 13. Dik oklarda cos θ = 0 skaler çarpımı siler, sin θ = 1 alanı en büyük değerine, |A||B| = 13'e çıkarır; paralel oklarda roller değişir. Sıra değişince her bileşen işaret değiştirir, büyüklük aynı kalır. Açılıştaki hacim, taban alanı 10 ile C'nin tabana dik yüksekliği C<sub>z</sub> = 3'ün çarpımıdır. Geometriden sütunu bu sonuçlara bileşen formüllerini kullanmadan, köşegenlerden ölçülen açı ve çokgen alanıyla varır."
      },
      {
        "title": "İş ve tork: aynı açının iki ayrı rolü",
        "predict": "Eğik düzlemde 50 N'luk çekme kuvvetini yüzeye paralel tutmak yerine 20° yukarı kaldırırsan yaptığı iş artar mı, azalır mı? Anahtara kuvveti 90° yerine 30° ile uygularsan tork kaça iner?",
        "do": "Çarpımlar bölümünde eğik düzlemdeki bloğu seç. Uygulamayı sıfırla. Kuvvetin yüzeyle açısını önce 0°, sonra 60° yap. Anahtar örneğine geç. Bu kez 90°, 30°, 0° ve −90° açılarını karşılaştır.",
        "observe": "β = 20° iken W<sub>F</sub> iki sütunda da 187.94 J, W<sub>g</sub> = −98.10 J, ölçülen ΔK = 89.84 J ve W<sub>net</sub> = 89.84 J; durum satırına göre blok 1.33 s sonra 5.99 m/s hızla yolun sonundadır. β = 0°'de W<sub>F</sub> = 200.00 J, ΔK = 101.90 J. β = 60°'de W<sub>F</sub> = 100.00 J'e düşer, ama sayfa bloğun yüzeyden kalktığını söyler ve ΔK yerine “—” yazar. Torkta φ = 90° için 20.00 N·m; 30° için 10.00 N·m ve moment kolu 0.125 m; 0° için 0.00, “cıvata dönmez”; −90° için −20.00 N·m.",
        "explain": "İş bir skaler çarpımdır: W<sub>F</sub> = F d cos β = 50 N × 4 m × cos 20° = 187.94 J. Yerçekimi yola geniş açıyla baktığı için negatif iş yapar: −m g d sin α = −98.10 J; yola dik olan normal kuvvetin işi sıfırdır. Toplam iş, sayfanın hareketi adım adım izleyerek ölçtüğü ΔK'ye eşittir. β = 60°'de kuvvetin yüzeye dik bileşeni 43.30 N, ağırlığınki 42.48 N'dur: blok havalanır, model geçersizleşir. Tork ise vektörel çarpımdır: τ = r F sin φ = 0.25 m × 80 N × sin 30° = 10.00 N·m. Kosinüs işte paralel bileşeni, sinüs torkta dik bileşeni seçer."
      },
      {
        "title": "İskeleyi tutturmak kaç saniye sürer?",
        "predict": "Akıntı 3 m/s, teknenin suya göre hızı 5 m/s. Nehir 100 m genişliğinde. Tam karşıdaki iskeleye varmak için teknenin hızının ne kadarını akıntıya karşı kullanmalısın?",
        "do": "Nehir deneyini sıfırla. <strong>Sonuca atla</strong> ile süreyi ve sürüklenmeyi oku. <strong>En az sürüklenme rotası</strong> seçip sonucu tekrar aç. Şimdi akıntıyı 5 m/s, tekne hızını 3 m/s yapıp iki rotayı karşılaştır. Son olarak deneyi sıfırla ve akıntının kıyıda sıfır, ortada 1,5u olduğu dağılımı dene.",
        "observe": "Tam karşıya bakarken tekne 20 saniyede kıyıya çıkar ve 60 m sürüklenir. Yaklaşık 36,87° dönünce 25 saniyede iskeleye yanaşır. Hızları değiş tokuş ettiğinde en iyi rotada bile yaklaşık 133,33 m sürüklenirsin. Akıntıyı kıyılarda yavaşlatıp ortada hızlandırınca ilk rotadaki süre ve sürüklenme değişmez ama iz eğrilir.",
        "explain": "Tekne 5 m/s hızının 3 m/s’lik bileşeniyle akıntıyı dengelerse geriye karşıya doğru √(5² − 3²) = 4 m/s kalır. Böylece 100/4 = 25 saniye bulursun. Akıntı tekneden hızlıysa bu denge kurulamaz. Değişken akıntıda tekne eşit genişlikteki şeritlerde eşit süre kaldığı için toplam sürüklenmeyi akıntının ortalaması belirler.",
        "id": "deney-karsiya-gecmek-en-hizli-mi-en-dogru-mu"
      }
    ]
  },
  "wow": [
    {
      "title": "Yaprağı yeniden bul",
      "body": "Sal 20 saniyede karşıya ulaştığında geriye doğru bak. Başlangıçta bıraktığın yaprak da senin kadar, tam 60 metre sağa sürüklendi. Su her yerde aynı hızla aktığı sürece yaprakla arandaki doğrultu kıyıya dik kalır. Kıyıdan görülen çapraz yolu bu yüzden salın üstünde hissedemezsin."
    },
    {
      "title": "Yatay atılan ile bırakılan aynı anda düşer",
      "body": "Galileo, 1638'de yayımlanan <em>İki Yeni Bilim</em>'de atılan bir cismin hareketini iki bağımsız parçaya ayırdı: yatayda sabit hız, düşeyde düzgün hızlanan düşüş. Sonuç sezgiye aykırıdır: 1.25 m yüksekliğindeki bir masadan 3 m/s hızla yuvarlanan bilye ile aynı anda masa kenarından bırakılan bilye, hava direnci ihmal edilirse yere aynı anda, yaklaşık 0.50 saniyede çarpar. İlki 1.5 m ileriye düşer, ama düşey bileşen yatay hızdan habersizdir."
    },
    {
      "title": "Kuaterniyonların rövanşı",
      "body": "Vektör tartışmasını kaybeden kuaterniyonlar, üç boyutlu dönmede geri döndü. Bir cismin yönelimini üç açıyla, iç içe dönen üç halka (gimbal) gibi saklamak, bazı konumlarda bir dönme serbestliğinin kaybolduğu <strong>gimbal kilidine</strong> yol açabilir. Apollo 11'in yön ölçüm biriminde bu risk vardı; Ay modülü indikten sonra Michael Collins 'Bana Noel için dördüncü bir gimbal göndermeye ne dersiniz?' diye şaka yaptı. Kuaterniyonlar bu tuzağa düşmez ve iki yönelim arasında pürüzsüz geçiş sağlar. 1996 yapımı <em>Tomb Raider</em>, akıcı 3B dönme için kuaterniyon kullanan ilk kitlesel bilgisayar oyunu olarak sıkça anılır."
    }
  ],
  "worked": {
    "title": "İskeleyi tutturmanın bedeli",
    "prompt": "Akıntı sağa doğru 3 m/s. Teknenin suya göre hızı 5 m/s. 100 metre genişlikteki nehri tam karşıdaki iskeleye varacak şekilde geçmek kaç saniye sürer?",
    "steps": [
      "Doğrudan karşıya yönelirsen 100/5 = 20 saniyede geçersin. O sürede su seni 3 × 20 = 60 metre sağa taşır.",
      "İskeleye varmak için suya göre sola 3 m/s hızla ilerlemelisin. Böylece kıyıya göre yanal hızın −3 + 3 = 0 olur.",
      "Teknenin hızının büyüklüğü hâlâ 5 m/s. Karşıya giden bileşeni Pisagor ile bul. 5² − 3² = 16 olduğundan bu bileşen 4 m/s.",
      "Geçiş 100/4 = 25 saniye sürer. O sürede akıntı seni 75 metre sağa taşırken sen suya göre 75 metre sola ilerlersin."
    ],
    "result": "İskeleyi tutturmak beş saniye daha uzun sürdü. Hızın aynı kaldı, karşıya ayırdığın pay küçüldü."
  },
  "misconceptions": [
    {
      "myth": "3 N ile 4 N'luk iki kuvvetin bileşkesi 7 N'dur.",
      "truth": "7 N yalnızca iki kuvvet aynı yöndeyse doğrudur. Zıt yöndeyseler 1 N, dik iseler 5 N olur; ara açılarda sonuç 1 ile 7 N arasında herhangi bir değer alabilir. Sayfanın üçgen eşitsizliği kartı bu iki sınırı her an gösterir: 1.00 ≤ |R| ≤ 7.00. Büyüklükler ancak aynı yönlü vektörlerde doğrudan toplanır."
    },
    {
      "myth": "Bileşkenin yönü her zaman θ = arctan(R<sub>y</sub>/R<sub>x</sub>) ile bulunur.",
      "truth": "arctan yalnızca −90° ile 90° arasında değer döndürür; (2, 2) ile (−2, −2) için aynı 45°'yi verir. İkincisinin gerçek yönü 225°'dir. Bileşenlerin işaretine bakıp okun hangi çeyrekte olduğunu belirlemek ya da iki işareti birlikte kullanan atan2 fonksiyonunu kullanmak gerekir. Sayfada Vektör sayısını 1 yapıp A'yı (−2, −2)'ye getir: yön 225.00° yazar."
    },
    {
      "myth": "Bileşenler bir vektörün değişmez kimliğidir.",
      "truth": "Bileşenler eksen seçimine bağlıdır; boy ve iki vektör arasındaki açı bağlı değildir. Açılış değerlerinde Eksenleri döndür φ kaydırıcısını 90° yap: R'nin bileşenleri (4.00, 3.00)'ten (3.00, −4.00)'e değişir, büyüklük 5.00 kalır. Skaler çarpım da böyle bir değişmezdir; iki ok birlikte döndürülünce A·B kıpırdamaz."
    },
    {
      "myth": "Karşı kıyıya en kısa yoldan gitmek, en çabuk geçmektir.",
      "truth": "Sayfanın açılış değerlerinde tam karşıya çıkan rota 100 m'lik en kısa yoldur ama 25.00 s sürer; burnu tam karşıya tutan tekne 116.62 m yol alır ve 20.00 s'de geçer. Burnu akıntıya karşı çevirmek, hızın bir kısmını akıntıyı karşılamaya harcar ve karşıya doğru bileşeni v cos θ'ya düşürür."
    }
  ],
  "glossary": [
    {
      "term": "Skaler",
      "definition": "Yalnızca büyüklüğü olan, tek bir sayı ve birimle tam söylenen nicelik; kütle, sıcaklık ve süre gibi."
    },
    {
      "term": "Vektör",
      "definition": "Büyüklüğü ve yönü birlikte olan, uç uca eklenerek toplanan nicelik; yer değiştirme, hız ve kuvvet gibi."
    },
    {
      "term": "Bileşen",
      "definition": "Vektörün seçilen bir eksen boyunca payı, örneğin A<sub>x</sub> = |A| cos θ; değeri eksen seçimine bağlıdır."
    },
    {
      "term": "Bileşke",
      "definition": "Birden çok vektörün toplamı; hepsinin yerine tek başına aynı etkiyi yapan vektör."
    },
    {
      "term": "Birim vektör",
      "definition": "Boyu tam 1 olan, yalnızca yön bildiren vektör; sıfırdan farklı her A için A/|A| ile bulunur."
    },
    {
      "term": "Skaler çarpım (A·B)",
      "definition": "İki vektörden |A||B| cos θ sayısını üreten çarpım; dik vektörler için sıfırdır."
    },
    {
      "term": "Vektörel çarpım (A × B)",
      "definition": "İki vektöre de dik, büyüklüğü gerdikleri paralelkenarın alanına eşit, yönü sağ el kuralıyla belirlenen vektör."
    },
    {
      "term": "Bağıl hız",
      "definition": "Bir cismin seçilen bir gözlemciye ya da ortama göre hızı; yere göre hız, ortama göre hız ile ortamın hızının vektör toplamıdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki üç araç, <strong>Fizik I</strong> dersinin neredeyse her haftasında yeniden karşına çıkar: kuvvetler bileşenlerine ayrılır, iş bir skaler çarpımdır, tork ve açısal momentum birer vektörel çarpımdır, bağıl hız ise eylemsiz gözlemciler arasındaki Galileo dönüşümünün ilk örneğidir. <strong>Lineer Cebir</strong> dersinde tanım tersine döner: toplanabilen ve bir sayıyla çarpılabilen, bu işlemler belirli kurallara uyan her şey bir vektördür. Polinomlar, ses sinyalleri, üç sayıyla yazılan renkler, bir fotoğrafın milyonlarca pikseli birer <strong>vektör uzayının</strong> elemanıdır; skaler çarpım da uzunluk ve açı kavramlarını bu uzaylara taşıyan <strong>iç çarpıma</strong> genelleşir. Eksenleri döndürünce bileşenleri değiştiren iki satırlık kural bir dönme matrisidir, paralelyüzün hacmini veren üçlü çarpım ise 3×3 determinantın ta kendisidir.",
      "Bir adım ötede, <strong>çok değişkenli kalkülüste</strong> uzayın her noktasına bir ok iliştirilir: rüzgâr haritaları, elektrik ve manyetik alanlar birer <strong>vektör alanıdır</strong>. Heaviside'ın vektör diliyle yazdığı Maxwell denklemleri, bu alanların nasıl değiştiğini dört satırda anlatır; gradyan da en dik yükseliş yönünü gösteren bir vektördür. Yapay zekâda sözcükler ve görüntüler yüzlerce boyutlu vektörlerle temsil edilir; iki sözcüğün anlamca ne kadar yakın olduğu, sayfadaki cos θ okumasının yüksek boyutlu karşılığıyla, yani iki vektörün skaler çarpımının boylarının çarpımına oranıyla ölçülür."
    ],
    "topics": [
      "Vektör uzayları ve tabanlar",
      "İç çarpım uzayları",
      "Determinant ve yönlü hacim",
      "Dönme matrisleri",
      "Galileo dönüşümü ve eylemsiz çerçeveler",
      "Vektör alanları ve gradyan",
      "Kuaterniyonlar ve 3B dönme"
    ]
  },
  "quiz": [
    {
      "question": "Büyüklükleri 5 N, 3 N ve 1 N olan üç kuvvet, yönleri dilediğin gibi seçilerek dengeye getirilebilir mi?",
      "options": [
        "Evet; uygun açılarla bileşke her zaman sıfırlanabilir",
        "Hayır; bileşke en az 1 N olur",
        "Hayır; bileşke en az 3 N olur",
        "Evet; ama yalnızca üçü aynı doğru üzerindeyse"
      ],
      "answer": 1,
      "explanation": "Dengede üç ok uç uca kapalı bir üçgen çizmelidir; bunun için en uzun kenar öbür ikisinin toplamını aşmamalıdır. Burada 5 &gt; 3 + 1 olduğundan üçgen kapanmaz: iki kısa ok, uzun okun tam karşısına dizilse bile 5 − 4 = 1 N artar. Sayfada A = (5, 0), B = (−3, 0), C = (−1, 0) kurarsan üçgen eşitsizliği kartı 1.00 ≤ 1.00 ≤ 9.00 yazar; alt sınır sıfır olmadıkça denge olanaksızdır."
    },
    {
      "question": "Açılış değerlerinde A·B = 11.00, |A × B| = 10.00 ve θ = 42.27°. A'nın boyunu 2, B'nin boyunu 3 katına çıkarırsan (yönler aynı kalsın) bu üç okuma ne olur?",
      "options": [
        "A·B = 16, |A × B| = 15, θ = 42.27°",
        "A·B = 66, |A × B| = 10, θ = 42.27°",
        "A·B = 66, |A × B| = 60, θ = 42.27°",
        "A·B = 66, |A × B| = 60, θ = 84.54°"
      ],
      "answer": 2,
      "explanation": "İki çarpım da her çarpana göre doğrusaldır: (2A)·(3B) = 6 A·B = 66 ve |(2A) × (3B)| = 6 |A × B| = 60. Açı ise boylardan bağımsızdır; tan θ = |A × B|/(A·B) = 60/66 = 10/11 oranı değişmez, θ = 42.27° kalır. Boyları eklemek yerine çarpmak gerektiğini alan sezgisi de söyler: kenarları 2 ve 3 kat uzayan paralelkenarın alanı 6 katına çıkar."
    },
    {
      "question": "Nehir 100 m genişliğinde, tekne suya göre 5 m/s hızla ve burnu tam karşıya dönük (θ = 0) gidiyor. Akıntı 2 m/s'den 4 m/s'ye çıkarsa geçiş süresi ve sürüklenme nasıl değişir?",
      "options": [
        "Süre 20 s kalır, sürüklenme 40 m'den 80 m'ye çıkar",
        "Süre iki katına çıkar, sürüklenme aynı kalır",
        "Süre de sürüklenme de iki katına çıkar",
        "Süre kısalır, çünkü teknenin yere göre hızı artar"
      ],
      "answer": 0,
      "explanation": "Akıntı kıyıya paralel olduğu için karşıya hızın 5 m/s kalır. Geçiş yine 20 saniye sürer. Kıyı boyunca sürüklenmen 2 × 20 = 40 metreden 4 × 20 = 80 metreye çıkar."
    }
  ],
  "next": [
    {
      "href": "newton-hareket-yasalari.html",
      "title": "Newton'un Hareket Yasaları: Kuvvet, Kütle ve İvme",
      "why": "ΣF = ma bir vektör denklemidir. Üç sekmede bir bloğu sürtünmeye karşı iter, bir arabayı asılı kütleyle çeker, iki arabayı yayla ayırırsın; her birinde ölçülen ivme kuramın yanında durur."
    },
    {
      "href": "atislar.html",
      "title": "Eğik Atış: Hava Direnci ve En İyi Açı",
      "why": "Bağımsız bileşenler iş başında: ilk hız yatay ve düşey paylara ayrılır. Oradaki açı taraması, buradaki dümen açısı taramasının kardeşidir; boşlukta yerden atışta en iyi açı 45°, havada daha azdır."
    },
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      "why": "Anahtardaki r × F'yi kaldıraca, iki destekli kirişe ve duvara dayalı merdivene taşı. İşaret kuralı aynıdır: saat yönünün tersine dönme pozitif."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç Laboratuvarı",
      "why": "Buradaki eğik düzleme sürtünmeyi ekle: Kaykay pistinde yerçekiminin işinin ne kadarının kinetik enerjiye, ne kadarının ısıya gittiğini çubuklarda izle; İş ve kuvvet–yol sekmesinde yalnız F cos θ bileşeninin iş yaptığını ölç."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 2.2 Coordinate Systems and Components of a Vector",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/2-2-coordinate-systems-and-components-of-a-vector",
      "note": "Bileşenler, birim vektörler, büyüklük ve yön açısı; çözümlü örneklerle (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 2.4 Products of Vectors",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/2-4-products-of-vectors",
      "note": "Skaler ve vektörel çarpımın tanımları, bileşen formülleri; iş ve tork örnekleri (İngilizce)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 4.5 Relative Motion in One and Two Dimensions",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/4-5-relative-motion-in-one-and-two-dimensions",
      "note": "İki boyutta bağıl hız ve hızların vektör toplamı; rüzgârda uçan uçak örneği (İngilizce)."
    },
    {
      "title": "Wikipedia · Euclidean vector",
      "url": "https://en.wikipedia.org/wiki/Euclidean_vector",
      "note": "Tarihçe bölümü: Bellavitis, Hamilton, Grassmann, Gibbs ve Wilson; sözcüğün kökeni (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sağa": {
      "at": 500,
      "question": "Yaprağın hizasından karşıya bak. Sal kıyıya 50 metre yaklaşırken iskele doğrultusundan ne kadar uzaklaştı?",
      "description": "On saniyede akıntı hem yaprağı hem salı 30 metre sağa taşıdı. Aralarındaki dikey kesikli çizgi 50 metrelik farkı gösteriyor."
    },
    "Sola": {
      "at": 500,
      "question": "Yanal konum −30 metre. Bu işaret salın başladığı kıyıya geri döndüğünü mü anlatıyor?",
      "description": "Sal ile yaprak birlikte 30 metre sola sürüklendi. Sağdaki rotanın soluk iziyle karşılaştır. Sal iki rotada da karşıya doğru 50 metre ilerledi."
    }
  },
  "reading": {
    "question": "Salın burnu iskeleyi gösteriyor. Neden başka bir yerde kıyıya çıkıyorsun?",
    "intro": "Bir arkadaşın çıkış noktasında suya bir yaprak bırakıyor. Sen de o anda 100 metre ilerideki iskeleye doğru yola çıkıyorsun. Suya göre her saniye 5 metre ilerlerken akıntı ikinizi de kıyı boyunca 3 metre taşıyor.",
    "lens": "Yaprakla salın arasındaki kesikli çizgiyi izle. On saniye sonra yaprağa göre neredesin? Aynı anda kıyıdaki arkadaşın seni hangi noktada görüyor?",
    "practice": "Karşı iskeleyi tutturacak yönü bul",
    "takeaway": "Vektörleri toplarken aynı zaman aralığında, aynı eksenler boyunca ne kadar ilerlediğine bak. Karşı kıyıya ulaşma süresini dik bileşen, varış noktasını ise bu sürede biriken yanal hareket belirledi."
  }
};
