window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pisagor"] = {
  "predict": "Büyük karenin kenarı yedi birim. Dört üçgeni çıkardığında kaç birimkare boşluk kalır? Aynı sayıyı iki küçük kareyle nasıl bulursun?",
  "transfer": {
    "prompt": "Bir bahçede iki patika aynı noktadan çıkıp 6 ve 8 metre sonra bitiyor. Uçları arasındaki düz uzaklık 11 metre ise patikaların başlangıçta yaptığı açı dar mı, dik mi, geniş mi?",
    "answer": "Patikalar düz ve zemin yataysa dik açı için uçların uzaklığı 10 metre olurdu. İki uzunluğu sabit tutup uçları birbirinden uzaklaştırdığında aradaki açı büyür. 11 metrelik uzaklık, açının 90°’yi aştığını gösterir."
  },
  "slug": "pisagor",
  "title": "Pisagor: Kare, Üçlü ve Küre",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Dört eş üçgeni bir karenin içinde kaydır. Ortadaki tek kare iki ayrı kareye ayrıldığında aynı alanı neden iki farklı toplamla yazabildiğini gör.",
  "hook": "Bir arkadaşın masaya dört eş dik üçgen yerleştirip ortada eğik bir kare bıraktı. Sen aynı üçgenleri kaydırarak iki ayrı kare boşluk açtın. Cetvel kullanmadan, kimin daha çok boş yer bıraktığını söyleyebilir misin?",
  "bigIdea": "Çerçeve sabit. Dört eş üçgenin kapladığı toplam alan da sabit. Bir düzende boşluğu hipotenüs üzerine kurulan kare, ötekinde dik kenarlar üzerine kurulan iki kare doldurur. Böylece üç uzunluk arasında bir alan bağıntısı bulursun.",
  "story": [
    "Elinde bir kil tablet var. Bir satırda, bugünkü yazımla 119 ve 169 sayılarını okuyorsun. Bunlar bir dikdörtgenin kısa kenarıyla köşegeniyse uzun kenarı kaçtır? Önce iki kare arasındaki alan farkını bul. 169² − 119² = (169 − 119)(169 + 119) = 50 · 288 = 14.400. Aradığın kenar 120. MÖ 1800 dolaylarına tarihlenen <em>Plimpton 322</em> tabletinde 119 ve 169’a karşılık gelen değerler korunmuş. 120’yi ise bu iki sayıdan hareketle sen tamamladın. Bu hesap, tableti yazan kişinin hangi yöntemi izlediğini tek başına göstermez. Tabletin ne amaçla hazırlandığı hâlâ tartışılıyor.",
    "Çin matematik geleneğinde <em>Zhoubi Suanjing</em> adlı metin aynı ilişkiyi 3, 4 ve 5 uzunluklarıyla ele alır. Metnin bugünkü biçimi genellikle Han dönemine tarihlenir. Üçgenleri yeniden düzenleyen ünlü çizim ise üçüncü yüzyılda Zhao Shuang’ın yazdığı yorumla birlikte anılır. Bir sayı örneğinden genel bir kanıta geçmek için çizimin hangi özelliğinin seçtiğin sayılara bağlı olmadığını sormalısın.",
    "Yazılı kanıtın duru hâli Öklid'in <em>Elementler</em>'idir, MÖ 300 dolayları. I.47 üç kenarın üzerine birer kare kurar ve dik kenarın karesini hipotenüs karesinin bir dikdörtgenine taşır. Hemen ardından I.48 yönü çevirir: kareler eşitse açı diktir. Üç kareli şekle sonradan gelinin sandalyesi denmiştir; bu ad Öklid'in metninde geçmez. Pisagor'un kendi elinden ise tek satır kalmamıştır. Teoremi ona bağlayan tanıklıklar yüzyıllar sonradır; neyi kendisinin bulduğu, neyi okulunun işlediği bugün ayırt edilemez. Okulun √2 ile imtihanı ayrı bir kapıdır. Karenin köşegeni kenara oranlanamaz: √2 = p/q en sade kesir olsaydı, pay da payda da çift çıkardı, yani tek sayı çifte eşit düşerdi. Aristoteles, ortak ölçü varsayılırsa tek sayının çifte eşit düşeceğini, köşegen için bilinen bir örnek diye anar. Hippasos'un denizde boğulduğu anlatılır; geç kaynaklar bunu kimi düzgün on iki yüzlüye, kimi köşegene bağlar ve birbirleriyle uyuşmaz. Anlatının kendisi efsanedir.",
    "Kanıt birikmeye devam etti, tam sayılar ise direndi. 1876'da, ABD Temsilciler Meclisi üyesi James A. Garfield, bir yamuk ile üç üçgenden kurulu kısa bir kanıt yayımladı; 1881'de başkan oldu. Elisha Scott Loomis'in 1940'taki ikinci basımı bu kanıtlardan 370 tanesini sayar. Pierre de Fermat ise 1637 dolaylarında, Diophantos'un bir nüshasının kenarına, n > 2 iken aⁿ + bⁿ = cⁿ eşitliğinin pozitif tam sayılarda çözümü olmadığını yazdı ve kanıtın kenara sığmadığını ekledi. Notu oğlu 1670'te bastı. n = 2, sayfadaki üçlülerin dünyasıdır. Aynı cümle 1993'te Andrew Wiles tarafından duyuruldu; kanıttaki açık Richard Taylor ile kapatıldı, ispat 1995'te yayımlandı. Düzlemin dışında kural bir kez daha değişir. Albert Girard, küresel üçgenin alanının açı fazlalığıyla ölçüldüğünü 1626'daki trigonometri kitabında verdi; 1629'daki cebir kitabı aynı ölçüyü küresel çokgenlere genişletir. Thomas Harriot'un daha erken, yayımlanmamış bir hesabı da anılır. Yer yuvarlaktır; uzun bir dik üçgenin hipotenüsü, haritadaki √(a² + b²)'den kısa kalır."
  ],
  "core": [
    {
      "heading": "Ortadaki boşluğun kare olduğunu nereden biliyoruz?",
      "body": "Dik açının karşısındaki kenara <strong>hipotenüs</strong> denir. Uzunluğu c olsun. Dört eş dik üçgeni dış karenin köşelerine yerleştirdiğinde içteki boşluğun her kenarı bir hipotenüs olur. Dört kenarın eşit olması tek başına yetmez. Bir iç köşeye yaklaş. Bu köşeyle birlikte bir doğru açı oluşturan iki dar açı, bir dik üçgenin iki dar açısıdır. Toplamları 90° olduğundan boşluğa kalan açı 180° − 90° = 90° olur. Böylece ortadaki şeklin kare olduğunu kanıtladın. Şimdi üçgenleri ikişer ikişer birleştir. Her çift a × b boyutlarında bir dikdörtgen yapar. Karşı köşelerde kalan karelerin kenarları a ve b’dir. İki yerleşimde de dış karenin alanından aynı 2ab alanını çıkarıyorsun. Dolayısıyla c² = a² + b². Öklid’in I.48 önermesi ters yönde işler. Bir üçgende bu eşitlik sağlanıyorsa c’nin karşısındaki açı diktir.",
      "formula": "(a + b)² = c² + 2ab = a² + b² + 2ab",
      "formulaNote": "a = 3 ve b = 4 için 49 − 24 = 25. a = 2 ve b = 5 için 49 − 20 = 29. Kanıtlar bölümünde köşe koordinatlarından da alan ölçebilirsin. Kullanılan bağıntı S = ½|Σ(xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)| biçimindedir."
    },
    {
      "heading": "Öklid'in kayması neden alanı korur?",
      "body": "Sayfadaki Öklid I.47, kitabın üçgen eşliğini hareketli gösterir. C'den inen yükseklik, c² karesini BHLD ve AHLE dikdörtgenlerine böler. a² karesi önce BB′ kenarına paralel kayar. Taban ve yükseklik değişmediği için paralelkenarın alanı, taban çarpı yükseklik, yerinde kalır. Koordinatta bu <strong>kayma</strong> (x, y) → (x + ky, y) diye yazılır; alan çarpanı olan Jacobi determinantı 1'dir. Sonra paralelkenar B çevresinde 90° döner. Dönmenin determinantı da 1'dir, alan yine korunur. BB′ kenarı BC'ye, BA kenarı BD'ye gelir. Altyazı bu dönüşü Öklid'in FBC ≅ ABD eşliğine, kenar–açı–kenara bağlar; tuvalde F harfi yoktur, A′ ve B′ yalnız altyazıdadır. İkinci kayma parçayı BHLD dikdörtgenine oturtur: a² = c·p. b² aynı yolu A çevresinde yürür ve b² = c·q olur. İki dikdörtgen c² karesini doldurur. 3–4–5'te a² parçası adım boyunca 9.0000 br² kalır; p = HB = 1.80000 br ve c·p = 9.0000 br²'dir.",
      "formula": "a² = c·p,   b² = c·q,   p + q = c",
      "formulaNote": "p, B'ye bitişik parçadır. 3–4–5'te q = 3.20000 br ve c·q = 16.0000 br²."
    },
    {
      "heading": "Benzerlik ve geometrik ortalama",
      "body": "Aynı yükseklik üç üçgeni benzer kılar: CBH, ACH ve ABC'nin açıları α, β ve 90°'dir. CBH, kendi hipotenüsünün orta noktası çevresinde 180° döner ve a² karesine oturur; ACH, b² karesine. Dönme alanı yerinde bırakır. Benzer üçgenlerde alan, hipotenüsün karesiyle orantılıdır. Üçü de kendi karesinin aynı kesrini kaplar: ab/(2c²). 3–4–5'te kesir 0.24000'dir ve çizelge üç satırı da böyle yazar. İki küçük üçgen büyüğü tam doldurduğu için k·a² + k·b² = k·c², yani a² + b² = c². Oranlar bir de <strong>geometrik ortalama</strong> söyler. a/c = p/a olduğundan a = √(c·p): her dik kenar, hipotenüs ile kendisine bitişik parçanın geometrik ortasıdır. 3–4–5'te √(5 × 1.8) = 3. 5–12–13'te p = 25/13 = 1.92308 br, q = 144/13 = 11.0769 br; c·p = 25 ve c·q = 144 olur, üçgenin alanı da 30.0000 br²'dir.",
      "formula": "a = √(c·p),   b = √(c·q)",
      "formulaNote": "p + q = c olduğundan a² + b² = c(p + q) = c². Kesir ab/(2c²), 3–4–5'te 12/50 = 0.24000'dir."
    },
    {
      "heading": "Kosinüs teoremi: dar, dik, geniş",
      "body": "γ dik olmaktan çıkınca kareler durur, toplam bozulur. Köşeler C = (0, 0), B = (a, 0), A = (b cos γ, b sin γ)'dır. A'dan CB doğrusuna inen yüksekliğin boyu h = b sin γ, ayağın yeri b cos γ'dır. ABD dik üçgeninde Pisagor açılınca c² = (a − b cos γ)² + (b sin γ)² = a² + b² − 2ab cos γ kalır. Bu <strong>kosinüs teoremi</strong>dir. cos γ pozitifse, yani γ dar ise, c², a² + b²'den küçüktür; γ genişse büyüktür. Eşitlik yalnız cos γ = 0 iken, yani γ = 90° iken döner: karşıt teorem bu özel hâldir. a = 3, b = 4 ve γ = 60° iken 2ab cos γ = 12, c² = 13 ve c = √13 = 3.60555 br. γ = 120° iken c² = 37 ve c = √37 = 6.08276 br; D noktası C'nin ötesine, −2 br'ye düşer. İnce bir ayrım vardır. γ'nın dar olması, üçgenin dar açılı olması demek değildir. a = 1, b = 5, γ = 60° iken γ dardır, c = √21 = 4.58258 br olur, fakat B = 109.11°'dir ve durum satırı üçgeni geniş açılı diye ayrıca işaretler.",
      "formula": "c² = a² + b² − 2ab cos γ",
      "formulaNote": "γ = 60°, a = 3, b = 4 iken düzeltme 12 br²'dir: 25 − 12 = 13. γ = 120°'de 25 + 12 = 37."
    },
    {
      "heading": "İlkel üçlüler ve kürenin kosinüsü",
      "body": "a² + b² = c² eşitliğinin pozitif tam sayı çözümüne <strong>Pisagor üçlüsü</strong> denir. İlkel olanında üçünün ortak böleni 1'dir. Öklid formülü hepsini üretir: m > n, ebob(m, n) = 1 ve pariteler zıtken a = m² − n², b = 2mn, c = m² + n². m = 2, n = 1, (3, 4, 5) verir; m = 12, n = 5, (119, 120, 169). İkisi de tekse her şey çift çıkar: m = 3, n = 1, (8, 6, 10) = 2·(4, 3, 5) olur. Hipotenüsü en çok N olan ilkel üçlülerin sayısı P(N), N/(2π)'ye yaklaşır. m² + n² ≤ N ve m > n bölgesinin alanı πN/8'dir. İki tam sayının aralarında asal olma oranı 6/π² = 1/ζ(2)'dir; asal çiftlerin 2/3'ü zıt paritelidir, çünkü tek–tek olanlar üçte bir kalır. Çarpım N/(2π) eder. Sayfa bunu “Lehmer 1900” diye etiketler (D. N.); ana terim 1900'dendir, kalanın N'ye oranı sıfıra gider. O(√N log N) sınırı Lambek ve Moser'in 1955 kanıtıdır. N = 1000'de sayfa 158 sayar, kuram 159.15'tir. Kürede kenarlar büyük çember yaylarıdır. Dik açıda cos(c/R) = cos(a/R)·cos(b/R). cos x = 1 − x²/2 + x⁴/24 açılımı düz teoreme bir düzeltme ekler: c² ≈ a² + b² − a²b²/(3R²); sonraki terim −a²b²(a² + b²)/(45R⁴)'tür. <strong>Girard teoremi</strong> açılarla alanı bağlar: E = A + B + C − π = alan/R². Sayfa E'yi köşe teğetlerinden, alanı Simpson integraliyle ölçer.",
      "formula": "P(N) ~ N/(2π),   cos(c/R) = cos(a/R)·cos(b/R)",
      "formulaNote": "1000 km'lik eşit kenarda ilk düzeltme c'yi 1411.30710 km'ye indirir; ölçülen değer 1411.29754 km'dir."
    }
  ],
  "lab": {
    "intro": "Önce dik kenarların toplamını sabit tutup oranlarını değiştir. Ardından bu kenarları sabit tutup aralarındaki açıyı değiştir. Hangi adımda alan eşitliği bozuluyor?",
    "experiments": [
      {
        "title": "Aynı çerçevede 25 ve 29 birimkare",
        "predict": "Dik kenarların toplamı iki durumda da 7 birimken dört üçgenin toplam alanı niçin değişiyor? Hangi düzende hipotenüs daha uzun?",
        "do": "Kanıtlar bölümünde önce 3–4–5, ardından a = 2, b = 5 düğmesini dene. Her seçimde dört üçgenle yeniden düzenlemeyi oynat. Fark sütununa bak. İlk seçime dönüp Öklid I.47 ile benzer üçgen yollarını karşılaştır. Sonra 5–12–13 ve a = b = 1 örneklerini dene.",
        "observe": "İlkinde dört üçgenin alanı 24, boşluk 25 birimkare. İkincisinde bu alanlar 20 ve 29. Fark sütunu iki örnekte de sıfır. İlk örnekte Öklid’in dikdörtgeni c·p = 5 · 1,8 = 9 birimkare. Benzerlikte p = 1,8 ve q = 3,2. Diğer iki örnekte hipotenüs 13 ve √2 birim.",
        "explain": "Dış alan (a + b)² sabitken üçgenlerin alanı 2ab, yani çarpımın iki katı. Çarpım küçüldüğü için hipotenüse ait kare büyüdü. Hangi üçgeni sabit tuttuğun sonucu etkilemez. Benzer üçgenlerde de her parça karşılık gelen karenin aynı oranını kaplar. İlk örnekte bu oran 6/25 = 0,24. İki küçük parçanın alanını toplayıp ortak oranı sadeleştirdiğinde aynı eşitliği bulursun.",
        "id": "deney-49-dan-24-cikinca-25-kalir"
      },
      {
        "title": "60° ile 120° arasında 12 br²",
        "predict": "a = 3, b = 4 iken γ = 60° için c = √13 = 3.60555 br, γ = 120° için c = √37 = 6.08276 br beklersin. c², 25'ten 12 br² küçük, sonra 12 br² büyük mü olur? γ dar diye üçgen de dar mıdır?",
        "do": "γ = 60° düğmesine bas; hipotenüs, c² ve “γ açısı ve üçgenin türü” kartlarını oku. Sonra γ = 120° düğmesine bas. Ardından dik kenar a kutusuna 1, dik kenar b kutusuna 5 yaz ve γ = 60° düğmesine yeniden bas: düğme kenarları bırakır, açıyı 60.0° yapar. Durum satırına ve kapanan Kanıt yolu menüsüne bak. Grafikte eğrinin a² + b² doğrusunu nerede kestiğini gör.",
        "observe": "γ = 60.0°: c = 3.60555 br, c² = 13.0000 br², c² − (a² + b²) = −12.0000 br². A = 46.10°, B = 73.90°, üçgen dar açılı, h = 3.46410 br. γ = 120.0°: c = 6.08276 br, c² = 37.0000, fark +12.0000 br²; A = 25.28°, B = 34.72°. Ayak C'nin ötesindedir: b cos γ = −2 ve sahne |b·cos γ| yazar. a = 1, b = 5, γ = 60°: c = 4.58258 br, γ dar, fakat B = 109.11° ve durum satırı üçgeni geniş açılı diye uyarır.",
        "explain": "c² = 9 + 16 − 2·3·4·cos γ. cos 60° = 1/2 olduğundan düzeltme tam 12 br²'dir: 25 − 12 = 13. cos 120° = −1/2, 25 + 12 = 37. Karşıt teorem yalnız eşitlikte konuşur. γ'nın kendisi ile üçgenin en büyük açısı iki ayrı sınavdır: 1 ve 5 birim, 60°'de B, 90°'yi geçer. Kanıt animasyonu tam 90.0° ister; γ = 90° düğmesi onu geri açar. Grafikteki eğri yatay doğruyu yalnız orada keser."
      },
      {
        "title": "158 üçlü ve bir Babil satırı",
        "predict": "N = 1000 için P(N), 1000/(2π) ≈ 159.15'e yakın olmalı. Kaba tarama Öklid listesinden fazla ya da eksik bir üçlü bulur mu? m = 12, n = 5 hangi üçlüyü verir?",
        "do": "Pisagor üçlüleri sekmesinde N = 1000 düğmesine bas. P(N), N/(2π), fark, bütün üçlüler ve kaba sayım kartlarını oku; “taranıyor…” bir an görünür, bitsin. Sonra “Plimpton 322: m = 12, n = 5” düğmesine bas ve seçili üçlünün alt satırındaki kareleri topla. N = 100 düğmesine bas. N = 50 için düğme yoktur: hipotenüs sınırı kutusuna 50 yaz. N = 10 000 düğmesinde kaba sayımın neden kapandığını da gör.",
        "observe": "N = 1000: P(N) = 158, kuram 159.15, oran 0.9927, fark −1.15, bütün üçlüler 881. Kaba sayım “881 üçlü · 158 ilkel” der; eksik 0, fazla 0, tekrar 0. m = 12, n = 5: (119, 120, 169) ve 14 161 + 14 400 = 28 561. N = 100: P = 16, kuram 15.92, oran 1.0053, fark +0.08, bütün üçlüler 52. N = 50: P = 7, kuram 7.96, oran 0.8796; durum satırı formülün asimptotik olduğunu söyler.",
        "explain": "πN/8 × 6/π² × 2/3 = N/(2π). Karttaki “Lehmer 1900”, bu ana terimin tarihidir; O(√N log N) yazısı Lambek ve Moser'in 1955 sınırıdır. N = 1000'de sapma −1.15'tir ve √N = 31.6'nın yanında küçüktür. N = 10 000'de sayım 1593, kuram 1591.55, oran 1.0009, bütün üçlüler 12 471 olur. Kaba tarama N > 3000'de yapılmaz: deneme yaklaşık 0.39·N²'dir. Sayfa N'yi 10 000'de keser. Aynı sayım 10⁷'de 1 591 579 ilkel üçlü verir; N/(2π) ≈ 1 591 549, oran 1.00002. Bu uç kaydırıcıda yoktur. Tabloda a < b diye sıralanmaz: (15, 8, 17) satırı m = 4, n = 1'dir."
      },
      {
        "title": "Bin kilometre, 2.9160 kilometre kısa",
        "predict": "R = 6371.0 km ve 1000 km × 1000 km iken düz hipotenüs 1000√2 = 1414.21356 km'dir. Küre daha kısa ölçer; açılar toplamı 180°'nin biraz üstünde, alan 500 000 km²'nin biraz üstünde olmalı. Kenarlar 10 km olunca fazlalık hâlâ kilometre mertebesinde midir?",
        "do": "Eğri yüzeyde sekmesinde Sıfırla'ya bas: Dünya ve 1000 km × 1000 km. c, düz √(a² + b²), açılar toplamı ve alan kartlarını oku. Çizelgede tek terimli ve iki terimli yaklaşım satırlarının Fark sütununa bak. Sonra 10 km × 10 km düğmesine bas ve durum satırını oku. “Oktant: πR/2 × πR/2” düğmesine, ardından 3000 km × 4000 km düğmesine bas. Boyut sayısı n'yi 3 ve 10 yapıp alttaki köşegen satırını karşılaştır.",
        "observe": "1000 km'de c = 1411.29754 km, düz değer 1414.21356 km, fazlalık 2.9160 km (0.206%). Toplam 180.708692°, fazlalık etiketi 0.7087° = 0.012369 rad, alan 502 054 km². Tek terim 1411.30710 km, fark −0.009557 km. İki terimde fark +2.4×10⁻⁷ km. 10 km'de düz formül 2.9×10⁻⁶ km fazla verir; durum satırı kalanın, ölçüm duyarlığının (≈ 1.1×10⁻¹¹ km) altında olduğunu söyler. Oktantta toplam 270.000000°, c = 10007.5434 km, alan 63 758 059 km². Durum satırı küçük üçgen açılımının göreli hatasını 8.5% diye yazar ve kırmızıya dönmez. n = 3 köşegeni 1.732050808, n = 10 köşegeni 3.162277660; ikisinde de fark 0.",
        "explain": "cos(c/R) = cos²(1000/6371). Düz formül eğriliği yok sayar. c²'nin içinden 1000⁴/(3·6371²) = 8212 km² çıkınca c, 1411.30710 km'ye iner; ölçülen değer 9.56 m daha kısadır ve sonraki terim o metreyi kapatır. Durum satırındaki 0.009518 km, bu sonraki terimin öngörüsüdür; çizelgedeki −0.009557 km ise tek terimin gerçek kalanıdır. Göreli hata (kenar/R)² ile küçülür. 3000 km × 4000 km düğmesinde satır kırmızıya döner ve düz formülün 2.49% fazla verdiğini söyler; kart 124.6717 km ve göreli 2.493% yazar. Köşegen ise düz uzaydadır: Pisagor'u n − 1 kez uygulamak √n verir."
      }
    ]
  },
  "wow": [
    {
      "title": "Kilden bir 119, 120, 169",
      "body": "Plimpton 322, Eski Babil döneminden bir kil tablettir; yaygın tarihleme MÖ 1800 dolaylarıdır ve bugün Columbia Üniversitesi'ndedir. Korunan satır 119 ile 169'u yazar; 120 bu ikisinden tamamlanır, 119² + 120² = 28 561 = 169². Sayfada m = 12 ve n = 5 aynı üçlüyü üretir, 14 161 + 14 400 = 28 561. Tabletin ders notu mu, üçgen listesi mi olduğu ise açık bir tartışmadır; sayfa bu tartışmayı çözmez, sayıyı üretir."
    },
    {
      "title": "Bir milletvekilinin yamuğu",
      "body": "1876'da James A. Garfield, henüz ABD Temsilciler Meclisi üyesiyken bir kanıt yayımladı. Beş yıl sonra, 1881'de, başkan oldu. Şekil bir yamuktur: paralel kenarlar a ve b, yükseklik a + b. Alan (a + b)²/2'dir. İçeride iki dik üçgen birer ab/2, hipotenüslerin dik birleştiği üçüncü üçgen c²/2 eder. (a + b)²/2 = ab + c²/2 açılınca a² + b² = c² kalır. Sayfadaki dört üçgenli boşlukla aynı cins bir alan özdeşliğidir; sayfa Garfield'ın yamuğunu çizmez."
    },
    {
      "title": "Dik üçgenin bütün kenarları eşit olabilir mi?",
      "body": "Bir kürede ekvatorun çeyreğini çiz. İki ucundan Kuzey Kutbu’na en kısa yoldan git. Üç kenar da bir büyük çemberin dörtte biri, yani πR/2 uzunluğunda. Üç açı da 90°. Toplamın 180°’yi aşan kısmı π/2 radyan olduğundan alan πR²/2 çıkar. Gerçekten de bu üçgen kürenin sekizde birini kaplar. R = 6.371 km için her kenar yaklaşık 10.008 km. Aynı dik kenarları düzlemde kullansaydın üçüncü kenar yaklaşık 14.153 km olurdu."
    }
  ],
  "worked": {
    "title": "Bin kilometrelik iki yol küre üzerinde buluşursa",
    "prompt": "Yarıçapı 6.371 km olan bir kürede aynı noktadan iki yolcu hareket ediyor. Biri ekvator boyunca doğuya, öteki meridyen boyunca kuzeye 1.000 km gidiyor. Küre üzerindeki en kısa yoldan birbirlerine ne kadar uzaktalar? Düzlem hesabını, küresel sonucu ve yaklaşık düzeltmeyi karşılaştır. Üçgenin açılarını ve alanını bul.",
    "steps": [
      "Her yol, merkezde α = 1.000/6.371 ≈ 0,156961 radyanlık açı görür. Bu yaklaşık 8,993° eder. Başlangıçta iki yol dik kesişir. Küresel kosinüs kuralındaki cos 90° çarpanı sıfır olduğu için cos(c/R) = cos²α kalır.",
      "Önce iki kenar yayı arasındaki üçüncü yayın merkez açısını bul. Sonra bu açıyı yarıçapla çarp. c = R · arccos(cos²α) ≈ 1.411,29754 km çıkar. Küçük açılarda aynı hesabı sin²(c/(2R)) = 2 sin²(α/2) − 2 sin⁴(α/2) ile daha duyarlı yapabilirsin.",
      "Düzlemde 1.000√2 ≈ 1.414,21356 km bulurdun. Fark yaklaşık 2,916 km. İlk düzeltmeyi uygula. c² ≈ 2.000.000 − 1.000⁴/(3 · 6.371²) ≈ 1.991.787,724 km². Buradan c ≈ 1.411,30710 km çıkar. Kalan fark yaklaşık 9,56 metre.",
      "Bir terim daha ekle. c² hesabına −a²b²(a² + b²)/(45R⁴) katınca c ≈ 1.411,29754 km bulursun. a = b olduğunda sekizinci dereceden terim sıfırlanır. Bu örnekte ikinci düzeltmenin neden bu kadar iyi sonuç verdiğini buradan görebilirsin.",
      "İki eş açı için tan A = 1/cos α. Her biri yaklaşık 45,354346° olduğundan toplam 180,708692° çıkar. Açı fazlalığı E ≈ 0,708692° ≈ 0,012369 radyan. Aynı değeri E = 2 arctan(tan²(α/2)) ile bulabilirsin. Yuvarlamadan E ile R²’yi çarp. Alan yaklaşık 502.054 km². Düzlemdeki 500.000 km²’den biraz büyük."
    ],
    "result": "Küresel modelde hipotenüs yaklaşık 1.411,29754 km’dir. Düzlem hesabı aynı iki 1.000 km’lik kenar için yaklaşık 1.414,21356 km verir. Yaklaşık 2,916 km’lik ayrım, kenarların küre yüzeyindeki yaylar olarak ölçülmesinden gelir. Kenar uzunlukları yarıçapa göre küçüldükçe düzlem yaklaşımı iyileşir."
  },
  "misconceptions": [
    {
      "myth": "Teoremi Pisagor kanıtladı; tabletler ve Çin metinleri ondan sonradır.",
      "truth": "Pisagor'un kendi yazısı günümüze kalmamıştır; adı, yüzyıllar sonraki tanıklıklarla bir okula bağlanır. Plimpton 322 Eski Babil dönemindendir, yaygın tarihleme MÖ 1800 dolaylarıdır. Yazılı kanıtın duru hâli Öklid I.47 ve karşıtı I.48'dir. Sayfa kanıtı kaydırarak gösterir, bir imza aramaz."
    },
    {
      "myth": "3–4–5, teoremin kendisidir.",
      "truth": "3–4–5 bir örnektir: 9 + 16 = 25 ve üçgenin alanı 6 br²'dir. Teorem her dik üçgeni kapsar. a = b = 1 düğmesinde c = 1.41421 br olur; √2 iki tam sayının oranı değildir. 5–12–13'te c = 13.0000 br ve benzer üçgenler çizelgesinde S(ABC) = 30.0000 br² yazar. O da yalnızca bir başka örnektir."
    },
    {
      "myth": "a² + b² = c² her üçgende geçerlidir.",
      "truth": "Eşitlik, karşıt teoremle birlikte, kenarlar arasındaki açının tam 90° olduğunu söyler. a = 3, b = 4, γ = 60° iken c² = 13, a² + b² = 25'tir. Genel bağıntı c² = a² + b² − 2ab cos γ'dır. γ'nın dar olması da yetmez: a = 1, b = 5, γ = 60° iken kart B = 109.11° yazar ve üçgen geniş açılıdır."
    },
    {
      "myth": "Harita düz olduğu için uzaklık √(a² + b²) ile bulunur.",
      "truth": "Kısa yolda fark ölçülemez küçüklüktedir. 10 km × 10 km'de düz formül 2.9×10⁻⁶ km, yaklaşık 2.9 mm fazla verir ve sayfa bu kalanı ölçüm duyarlığının altında sayar. 1000 km × 1000 km'de fark 2.9160 km'dir. Sayfa R = 6371.0 km'lik kusursuz bir küre kullanır; gerçek Dünya yaklaşık 1/298 basıklığında bir elipsoittir ve sayfa onu modele katmaz."
    }
  ],
  "glossary": [
    {
      "term": "Hipotenüs",
      "definition": "Dik açının karşısındaki kenar; sayfada A ile B'nin koordinatları arasındaki uzaklık c."
    },
    {
      "term": "Karşıt teorem",
      "definition": "c² = a² + b² ise bu kenarların arasındaki açının 90° olduğunu söyleyen önerme; Öklid'in I.48'i."
    },
    {
      "term": "İlkel üçlü",
      "definition": "a, b, c'nin 1'den büyük ortak böleni olmayan pozitif tam sayı çözümü; her üçlü bir ilkel üçlünün k katıdır."
    },
    {
      "term": "Kayma",
      "definition": "Tabanı ve yüksekliği sabit tuttuğu için paralelkenarın alanını değiştirmeyen dönüşüm; Jacobi determinantı 1'dir."
    },
    {
      "term": "Geometrik ortalama",
      "definition": "İki pozitif sayının çarpımının karekökü; dik kenar, hipotenüs ile bitişik parçanın geometrik ortasıdır."
    },
    {
      "term": "Küresel fazlalık",
      "definition": "Küresel üçgende açıların toplamının π radyandan farkı; Girard'a göre alan bölü R²'ye eşittir."
    },
    {
      "term": "Büyük çember",
      "definition": "Kürenin merkezinden geçen bir düzlemin küreyle arakesiti; iki nokta arasındaki en kısa yol onun yayıdır."
    },
    {
      "term": "Jeodezik",
      "definition": "Bir yüzeyin üstünde iki noktayı birleştiren, yerel olarak en kısa eğri; kürede büyük çember yayına denk gelir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Geometri</strong> dersinde eşitlik, alanı koruyan dönüşümlerin ve benzerliğin sonucudur. <strong>Analiz</strong> dersinde cos x = 1 − x²/2 + x⁴/24 − … açılımı, küçük küresel üçgene uygulanan bir seri olur; c² ≈ a² + b² − a²b²/(3R²) onun ilk düzeltmesidir. <strong>Sayılar Teorisi</strong> aynı eşitliğin tam sayı çözümlerini sorar. Öklid'in (m, n) formülü ilkel üçlülerin hepsini verir. P(N) ~ N/(2π) bir yoğunluk hesabıdır; paydadaki π², iki tam sayının aralarında asal olma olasılığı 6/π² = 1/ζ(2)'den gelir. Fermat'nın n > 2 için çözümsüzlük iddiası bu kapının ardındadır. Wiles'ın 1995 ispatı, çözümü eliptik eğrilerin rasyonel noktalarına bağlar. O dünya bu sayfanın konusu değildir; işaret levhası olarak durur.",
      "<strong>Diferansiyel Geometri</strong> bir adım daha gider. Girard'ın E = alan/R² eşitliği, kürenin Gauss eğriliğinin 1/R² olmasının özel hâlidir. Gauss–Bonnet teoremi aynı fikri herhangi bir yüzeydeki üçgene taşır: açı fazlalığı, eğriliğin üçgen üzerinde integralidir. <strong>Jeodezi</strong> bu hesabı Dünya'ya uygular. Sayfadaki küre, basıklığı yaklaşık 1/298 olan elipsoidin bilinçli bir sadeleştirmesidir; 2.9160 km küresel bir farktır, elipsoit düzeltmesi ayrıca gelir. İç çarpımda |v|² = v·v, Pisagor'un koordinatlara dökülmüş hâlidir; vektörler sayfası boyu böyle ölçer ve dik oklarda kosinüs terimi düşer. Eğri uzay-zaman bir işaret levhasıdır. Özel görelilik sayfasındaki ışık saati bir dik üçgendir; ayrıntı oradadır. Genel görelilikte o üçgenin kurulduğu yüzey artık düz değildir."
    ],
    "topics": [
      "İç çarpım ve normlu uzaylar",
      "Fermat'nın son teoremi",
      "Eliptik eğriler ve rasyonel noktalar",
      "Gauss eğriliği",
      "Gauss–Bonnet teoremi",
      "Jeodezik ve elipsoit"
    ]
  },
  "quiz": [
    {
      "question": "Dünya'da 1000 km × 1000 km dik üçgende düz formül 2.916 km fazla verir. Kenarlar 10 km olunca fazlalık yaklaşık kaç olur? Göreli hata (kenar/R)² ile ölçeklenir.",
      "options": [
        "Yaklaşık 2.9 km, çünkü formül değişmez",
        "Yaklaşık 29 m, çünkü kenar 100 kat kısaldı",
        "Yaklaşık 2.9 mm, çünkü fazlalık kenarın küpüyle küçülür",
        "Tam sıfır, çünkü 10 km'de yer düz sayılır"
      ],
      "answer": 2,
      "explanation": "c² içindeki düzeltme a²b²/(3R²) mertebesindedir; c ≈ a√2 iken uzunluktaki pay, türevle, bu terimin 2c'ye bölümüdür ve a³/R² gibi küçülür. Kenar 100 kat kısalınca fazlalık yaklaşık 100³ = 1 000 000 kat küçülür: 2.916 km / 10⁶ ≈ 2.9×10⁻⁶ km = 2.9 mm. 10 km × 10 km düğmesi bu sayıyı yazar. Kalan sıfır değildir; ölçüm duyarlığının altındadır."
    },
    {
      "question": "a = 3 br, b = 4 br ve γ = 60° iken c² kaçtır?",
      "options": [
        "25 br², çünkü 3–4–5 duruyor",
        "13 br²",
        "7 br²",
        "37 br²"
      ],
      "answer": 1,
      "explanation": "c² = 9 + 16 − 2·3·4·cos 60° = 25 − 12 = 13. cos 60° = 1/2 olduğu için düzeltme tam 12 br²'dir. Sayfa c = 3.60555 br ve c² = 13.0000 br² yazar. 37, aynı kenarlarla γ = 120°'nin karesidir: 25 + 12."
    },
    {
      "question": "m = 4, n = 1 için Öklid formülü hangi üçlüyü verir?",
      "options": [
        "(15, 8, 17) ve üçlü ilkeldir",
        "(8, 15, 17) ve üçlü ilkel değildir",
        "(15, 8, 17) ve üçlü ilkel değildir",
        "(3, 4, 5) ve üçlü ilkeldir"
      ],
      "answer": 0,
      "explanation": "a = m² − n² = 16 − 1 = 15, b = 2mn = 8, c = 16 + 1 = 17. m ile n zıt paritelidir ve ebobları 1'dir, bu yüzden üçlü ilkeldir. Tabloda satır (15, 8, 17) diye durur: tek kenar önce yazılır, a < b diye sıralanmaz. Nokta grafiği aynı üçlüyü (15, 8) ve (8, 15) olarak iki kez basar."
    }
  ],
  "next": [
    {
      "href": "vektorler.html",
      "title": "Vektörler: Bileşenler, Çarpımlar ve Bağıl Hareket",
      "why": "Bir okun boyu √(x² + y²)'dir; aradaki açı kosinüs teoremiyle dolar. Dik oklarda cos 90° = 0 olduğu için çapraz terim düşer."
    },
    {
      "href": "birim-cember.html",
      "title": "Birim Çember",
      "why": "cos γ ve sin γ, yarıçapı 1 olan çemberdeki noktanın iki koordinatıdır. Buradaki cos 60° = 1/2 ve cos 120° = −1/2 orada okunur."
    },
    {
      "href": "konik-kesitler.html",
      "title": "Konik Kesitler",
      "why": "Üçlüler grafiğindeki isteğe bağlı eğriler, odağı başlangıçta olan parabollerdir. Konik sayfası parabolü, elipsi ve hiperbolü tek bir dışmerkezlikle kurar."
    },
    {
      "href": "gorelilik-uzayzaman.html",
      "title": "Özel Görelilik",
      "why": "Işık saati bir dik üçgendir; ayrıntı o sayfadadır. Buradaki küresel üçgen ise düz uzay bitince açılar toplamının neden 180°'de kalmadığını gösterir."
    }
  ],
  "sources": [
    {
      "title": "Vikipedi · Pisagor teoremi",
      "url": "https://tr.wikipedia.org/wiki/Pisagor_teoremi",
      "note": "Teorem, karşıtı ve Öklid I'deki yeri; Türkçe genel çerçeve."
    },
    {
      "title": "Wikipedia · Plimpton 322",
      "url": "https://en.wikipedia.org/wiki/Plimpton_322",
      "note": "Eski Babil tableti: korunan satırda kısa kenar ve köşegen yazılıdır, uzun kenar onlardan tamamlanır; tabletin amacı tartışmalıdır (İngilizce)."
    },
    {
      "title": "Wikipedia · Pythagorean triple",
      "url": "https://en.wikipedia.org/wiki/Pythagorean_triple",
      "note": "Öklid'in (m, n) formülü ve ilkel üçlünün koşulları. Hipotenüs sayımının ana terimi N/(2π), Lehmer 1900'dür (İngilizce)."
    },
    {
      "title": "MathWorld · Spherical Trigonometry",
      "url": "https://mathworld.wolfram.com/SphericalTrigonometry.html",
      "note": "Küresel kosinüs kuralı, dik üçgen bağıntıları ve açı fazlalığı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "3 ve 4": {
      "at": 520,
      "question": "Sol üstte birleşen iki üçgen hangi dikdörtgeni yaptı? Alanını nasıl bulursun?",
      "description": "İki hipotenüs üst üste geldi. Kenarları 3 ve 4 birim olan dikdörtgen 12 birimkare kaplıyor."
    },
    "2 ve 5": {
      "at": 520,
      "question": "Sol üstteki dikdörtgenin eşi de tamamlandığında toplam kaç birimkare kaplarlar?",
      "description": "İlk iki üçgen 2 × 5 boyutlarında tek bir dikdörtgen oldu. Bir eşi daha 10 birimkare kaplar."
    }
  }
};
