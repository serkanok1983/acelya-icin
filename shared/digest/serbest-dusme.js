window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["serbest-dusme"] = {
  "slug": "serbest-dusme",
  "title": "Serbest Düşme: Tüy, Çekiç ve Hava",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir bilyeyi serbest bırak. Her yarım saniyede aldığı yolu karelerle göster. İvme yarıya indiğinde aynı kareyi aynı sürede doldurabilir misin?",
  "hook": "Bir kutudan başla. Her adımda bir sütun ve bir sıra ekleyerek kareyi büyüt. Düşen bir bilyenin eşit sürelerde aldığı yolları bu kareye yerleştirdiğinde her yeni rengin tam bir köşeyi doldurması tesadüf mü?",
  "predict": "Dördüncü yarım saniyede bilyenin aldığı yol, ilk yarım saniyedeki yolun kaç katı olacak?",
  "transfer": {
    "prompt": "Havasız ortamda durgun bırakılan bir bilye ilk yarım saniyede 1,2 m düşüyor. Aynı ivmeyle devam ederse 2 s ile 2,5 s arasında kaç metre daha düşer?",
    "answer": "Dördüncü aralığın sonunda 4² = 16 kutu doldu. Beşinci aralık bitince 5² = 25 kutu dolar. Aradaki 9 kutu, 9 × 1,2 = 10,8 m yol demek. İlk dört aralığın yolunu yeniden ekleme."
  },
  "bigIdea": "Durgun bırakılan bir cisim sabit ivmeyle düşerken toplam yol geçen sürenin karesiyle artar. Eşit sürelerde art arda alınan yolları bulmak için iki karenin farkına bak.",
  "story": [
    "Bilyeyi elinden bıraktığın an bir lamba yanıp sönüyor. Ardından her yarım saniyede bir ışık çakıyor. Tek bir fotoğrafta beş ayrı bilye görüntüsü var. Görüntüleri sayınca dört zaman aralığını ayırt edebiliyorsun. Peki izlerin arasındaki boşluklar neden giderek büyüyor?",
    "İlk boşluğu bir kâğıt şeritle ölç. Sonra şeridi ikinci boşluğa yerleştir. Aynı şeritten üç tane gerekiyor. Üçüncü boşluğu doldurmak için beş tane gerekince elinde ilginç bir kayıt var. Tek bir bilyenin düşüşünden ilk üç tek sayıyı okudun.",
    "Galileo’nun eğik düzlem deneyinde yokuş boyunca hareket daha yavaştı. Bu sayede süreleri karşılaştırmak kolaylaşıyordu. Bir bilyeyi doğrudan düşürmek ile yuvarlamak farklı hareketlerdir. Ama her ikisi de durgun başlar ve sabit ivmeyle ilerlerse ilk aralığa göre ölçülen yol oranları aynı çıkar.",
    "Şimdi hava direncini ekle. Bilye hızlandıkça yukarı yönlü direnç büyür. Bu kez ivme sabit kalmaz. Direnç ağırlığa yaklaştığında ardışık görüntülerin arasındaki uzaklıklar da neredeyse eşitlenir. Fotoğraftan hangi kuvvetin devreye girdiğini nasıl sınayabilirsin?"
  ],
  "core": [
    {
      "heading": "Kütle neden sadeleşir?",
      "body": "Aynı yerde 10 kg’lık bir cisme etkiyen yerçekimi kuvveti, 1 kg’lık cisme etkiyenin on katıdır. Aynı ivmeyi vermek için gereken kuvvet de on katına çıkar. Hava direnci yoksa Newton’un ikinci yasasındaki ma = mg eşitliğinin iki yanını kütleye böl. İki cisim için de aşağı yönlü ivmenin büyüklüğü g çıkar. Atölyede Ay’daki tüy ile çekici aynı yükseklikten bırakarak bunu sınayabilirsin.",
      "formula": "a = F/m = m·g/m = g",
      "formulaNote": "Burada ivmenin büyüklüğünü hesapladık. Atölyede yukarı yönü pozitif seçtiğimiz için havanın olmadığı deneyde düşey ivme −g olur."
    },
    {
      "heading": "Her yeni köşede neden tek sayıda kutu var?",
      "body": "Her Δt süresinin sonunda konumu kaydet. İlk aralıkta bilye ℓ = gΔt²/2 kadar düşer. Dördüncü kayıtta toplam yol 4²ℓ, üçüncüde 3²ℓ. Aradaki fark (16 − 9)ℓ = 7ℓ. Çizimdeki yeni sütunda dört, alttaki yeni sırada da dört kutu var. Ortak köşeyi iki defa sayarsan sekiz bulursun. Birini çıkarınca yedi kalır.",
      "formula": "sₙ = n²ℓ &nbsp; &nbsp; sₙ − sₙ₋₁ = (2n − 1)ℓ",
      "formulaNote": "Burada s aşağı doğru ölçülen toplam düşüş mesafesi. Ardışık iki aralığın yolları arasındaki fark sabit ve 2ℓ = gΔt². İlk hız sıfırdan farklıysa işaretli yer değiştirmelerde bu fark korunur, tek sayı oranı değişir."
    },
    {
      "heading": "Direnç ağırlığa yaklaşınca",
      "body": "Karesel direnç modelinde sürat iki katına çıktığında hava direnci dört katına çıkar. Aşağı düşen bir cismin ağırlığı sabitken yukarı doğru direnç büyüdükçe net kuvvet küçülür. İki kuvvetin eşit olduğu sürate <strong>limit hız</strong> denir. Durgun bıraktığın pinpon topu zamanla bu değere yaklaşır. Yüksekliği artırdığında düşüş süresi uzasa da çarpma süratinin değişimi gittikçe azalır. A cismin kesit alanı, ρ havanın yoğunluğu, C<sub>d</sub> sürükleme katsayısıdır.",
      "formula": "F = ½·ρ·C<sub>d</sub>·A·v²<br>v<sub>t</sub> = √(2·m·g/(ρ·C<sub>d</sub>·A))<br>v(t) = v<sub>t</sub>·tanh(t/τ),  τ = v<sub>t</sub>/g",
      "formulaNote": "Burada aşağı yönü pozitif seçtik ve kaldırma kuvvetini ihmal ettik. τ, hızı belirleyen zaman ölçeğidir. Bir τ sürede cisim limit hızının yaklaşık %76’sına ulaşır."
    },
    {
      "heading": "Boyut, Reynolds sayısı ve Stokes yasası",
      "body": "Aynı malzemeden bir küreyi büyüt: kütle r³ ile, kesit r² ile artar; karesel dirençte limit hız √r ile büyür. Küçük şeyler yavaş düşer. Biyolog J. B. S. Haldane 1926’da yazdığı <em>On Being the Right Size</em> (Doğru Boyda Olmak Üzerine) denemesinde bunu bir maden kuyusuyla anlatır: yaklaşık 900 metrelik kuyuya düşen fare, zemin yeterince yumuşaksa hafif bir sarsıntı geçirip yürüyüp gider; sıçan ölür, insanın kemikleri kırılır, at ise yere çarpıp dağılır. Hangi direnç yasasının geçerli olduğuna <strong>Reynolds sayısı</strong> karar verir: Re, akışta eylemsizlik etkilerinin viskoz (iç sürtünme) etkilere oranını ölçer. Küre için C<sub>d</sub>'yi sabit saymak kabaca 10³ &lt; Re &lt; 2×10⁵ arasında iyi bir yaklaşıktır. Re &lt; 1 iken direnç hızın kendisiyle orantılıdır (<strong>Stokes yasası</strong>) ve limit hız r² ile küçülür; sis bu yüzden havada asılı duruyormuş gibi görünür.",
      "formula": "Re = ρ<sub>hava</sub>·v·2r/μ<br>Karesel: v<sub>t</sub> = √(8·r·ρ<sub>cisim</sub>·g/(3·ρ<sub>hava</sub>·C<sub>d</sub>)) ∝ √r<br>Stokes: F = 6π·μ·r·v,  v<sub>t</sub> = 2·r²·ρ<sub>cisim</sub>·g/(9·μ) ∝ r²",
      "formulaNote": "Sayfadaki sis damlası (r = 0,01 mm) saniyede 0,01218 m, yani 12 mm kadar çöker; Re = 0,0167. Pinpon topunda Re = 23400’dür; çelik kürenin limit hızında 231000 olur ve üst sınırı aşar, sayfa da bunu söyler. Sınırlar kesin çizgiler değil, öğretim sınırlarıdır."
    },
    {
      "heading": "Yuvarlanan bilye: yavaşlatmanın bedeli",
      "body": "Eğik düzlem düşmeyi yavaşlatır: sürtünmesiz kayan bir cismin ivmesi g·sin θ’dır. Ama bilye kaymaz, yuvarlanır; rampa onu sürtünme kuvveti f ile döndürmek zorundadır. Rampa boyunca Newton’un ikinci yasası m·a = m·g·sin θ − f, dönme için I·α = f·r verir; kaymadan yuvarlanmada a = α·r olduğundan f iki denklem arasında yok edilir. <strong>Eylemsizlik momenti</strong> I, kütlenin dönme ekseninden ne kadar uzağa dağıldığını ölçer; içi dolu kürede (2/5)·m·r²'dir. Sonuç a = (5/7)·g·sin θ çıkar: potansiyel enerjinin 2/7’si dönmeye gider, kütle de yarıçap da sadeleşir. İvme yine sabit olduğundan yol yine t² ile büyür ve tek sayılar kuralı bozulmaz; değişen yalnızca ivmenin büyüklüğüdür. Gereken sürtünme μ·m·g·cos θ’yı aşarsa bilye kaymaya başlar; sınır açıyı tan θ<sub>c</sub> = μ·(1 + m·r²/I) verir.",
      "formula": "a = g·sin θ/(1 + I/(m·r²))<br>İçi dolu küre: a = (5/7)·g·sin θ",
      "formulaNote": "θ = 10° için a = (5/7) × 9,80665 × sin 10° = 1,2164 m/s². Dönmeyi unutup g = a/sin θ diyen biri 7,005 m/s² bulur. μ = 0,30 için θ<sub>c</sub> = 46,4°'dir. Sayfa statik ve kinetik sürtünme katsayılarını eşit sayar."
    }
  ],
  "lab": {
    "intro": "Çizimdeki sayıları kolay izlemek için ivmeyi 10 ve 5 m/s² seçtik. Bu iki değeri Dünya ve Ay ile karıştırma. Atölyede önce Dünya’yı, sonra Ay’ı seç. <strong>Aralık yolu</strong> ve <strong>Oran</strong> sütunlarını karşılaştır. Sonraki deneyde hava direnciyle birlikte bu düzenin nasıl değiştiğini gör. Atölye göstergelerinde ondalık ayıracı olarak nokta kullanılıyor.",
    "experiments": [
      {
        "title": "Dünya ve Ay’da aynı kareyi kurabilir misin?",
        "predict": "İlk dört aralığın her biri 0,25 saniye sürsün. Ay’da daha kısa yolları ilk aralığın yoluna böldüğünde hangi sayıları bulmayı bekliyorsun?",
        "do": "<strong>Boşlukta düşüş</strong> bölümünde Dünya’yı, 20 m yüksekliği ve 0,25 s aralığı seç. <strong>Bırak</strong> düğmesine basıp ilk dört tam aralığı oku. Sonra Ay’ı seç ve <strong>Sona atla</strong>. Son denemede Dünya’ya dönüp ilk hızı yukarı doğru 10 m/s yap.",
        "observe": "Dünya’da ilk üç yol yaklaşık 0,306 m, 0,919 m ve 1,532 m. Ay’da 0,051 m, 0,152 m ve 0,253 m. Yuvarlamadan önceki ölçüleri ilk aralığa böldüğünde her iki yerde de 1, 3, 5 ve 7 oranlarını görürsün. Yukarı attığında oran sütunu boş kalıyor.",
        "explain": "Her aralığın yolunda ortak bir gΔt²/2 çarpanı var. İlk aralığın yoluna böldüğünde bu çarpan sadeleşiyor. Yukarı fırlatılan bilyede her aralığın işaretli yer değiştirmesine başlangıç hızından gelen bir terim katılır. Bu yüzden aynı oranları beklemeyiz.",
        "id": "deney-tek-sayilar-dunya-da-ve-ay-da"
      },
      {
        "title": "g'yi ölç: gürültü ve belirsizlik",
        "predict": "İzlerin zamanını 5 ms’lik rastgele bir hatayla okusaydın, parabol uyumundan çıkan g gerçek değerden yüzde kaç sapardı? Beş kat sık iz almak belirsizliği beş kat mı küçültür? “±” aralığı gerçek değeri her seferinde içine alır mı?",
        "do": "Birinci sekmede <strong>Sıfırla</strong> ve <strong>Sona atla</strong>; <em>y(t) uyumundan g</em> kartını oku. <em>Zaman okuma gürültüsü σ</em>'yı 5 ms yap, <em>Gürültü tohumu</em>'nu 1’den 5’e birer birer artır ve her seferinde kartı yaz. Sonra <em>Stroboskop aralığı Δt</em>'yi 0,05 s seç, <strong>Sona atla</strong>'ya bas (σ 5 ms’de kalır) ve tohumu 1, 2, 3 yap.",
        "observe": "Gürültüsüz: 9,807 ± 0,000 m/s² (9 iz; bırakma noktası da bir izdir, yani 8 aralık). σ = 5 ms, tohum 1’den 5’e: 9,639 ± 0,157 (fark −1,71 %, 1,1 σ), 9,874 ± 0,158, 9,841 ± 0,134, 9,948 ± 0,142 ve 9,818 ± 0,069 m/s². Δt = 0,05 s ile 41 iz: tohum 1’de 9,864 ± 0,054, tohum 2’de 9,934 ± 0,054 (fark +1,30 %, 2,4 σ), tohum 3’te 9,835 ± 0,071 m/s².",
        "explain": "Zamanı δ kadar yanlış okumak konumu v·δ kadar kaydırır: düşüşün sonunda v ≈ 20 m/s olduğundan 5 ms, 10 cm eder. ± değeri <strong>jackknife</strong> ile kestirilir: izler birer birer dışarıda bırakılıp uyum yinelenir; az izle kendisi de oynar (dokuz izde 0,069–0,158). İz sayısı 4,6 katına çıkınca ± kabaca yarıya iner, çünkü bağımsız okumalarda hata 1/√N ile küçülür. ± bir garanti de değildir: 41 izle tohumu 1’den 50’ye gezdirirsen gerçek g 38 tohumda ±1 σ, 47 tohumda ±2 σ içinde kalır. Tohum 2 dışarıda kalan üç tohumdan biridir (ötekiler 36 ve 39); 2,4 σ seyrektir ama model hatası değildir; ölçüm yinelenir."
      },
      {
        "title": "Havada kütle sahneye çıkar",
        "predict": "Yarıçapları eşit bir pinpon topu ve bir çelik küreyi aynı yükseklikten havada serbest bırak. Hangisinin sürati yere ulaşmadan önce neredeyse sabitlenir?",
        "do": "<strong>02 · Hava direnci</strong> sekmesinde ayarlara dokunmadan <strong>Bırak</strong>'a bas: A pinpon topu, B “A ile aynı boyut ve C_d, çelik yoğunluğu”. Tabloyu satır satır oku. Sonra <em>B cismi</em> menüsünden “A ile aynı küre, havasız ortamda”yı seçip <strong>Sona atla</strong>'ya bas. Son olarak <strong>Sis damlası</strong> düğmesine ve <strong>Sona atla</strong>'ya bas; <em>Grafik aralığı</em>'nı “Yalnız hızlanma evresi” yap.",
        "observe": "Limit hız: A 8,557 m/s, B 84,45 m/s. A, 0,95·v_t’ye 1,598 s’de ve 8,690 m düşünce ulaşır; B için “ulaşılmadı” yazar. Yere varış 4,111 s ve 2,491 s: “B yere 1,620 s önce değdi”. Çarpma hızları 8,555 ve 23,77 m/s; dirençte harcanan enerji A’da 695,8 mJ (m·g·h’nin 87,6 %'i), B’de 3,107 J (4,0 %). Havasız B: 2,474 s ve 24,26 m/s. Sis damlası: v_t = 0,01218 m/s, Re = 0,0167; 1 m’yi 82,11 s’de iner (havasız 451,6 ms), limit hıza milisaniyeler içinde oturur.",
        "explain": "Fren ½·ρ·C<sub>d</sub>·A·v² yalnızca boyuta, biçime ve hıza bakar: aynı hızda iki küreyi aynı kuvvetle iter. Ağırlık ise kütleyle büyür. Çelik küre 97,4 kat ağırdır, limit hızı √97,4 ≈ 9,87 kat büyüktür ve 30 metre ona yaklaşmasına yetmez; düşüşü neredeyse havasızdır. Havayı kaldırınca kütle sadeleşir ve pinpon topu da 2,474 s’de iner. Sis damlasında Re çok küçüktür; direnç hızla doğru orantılıdır (Stokes) ve damla enerjisinin neredeyse tamamını havaya bırakır."
      },
      {
        "title": "Tüy, çekiç ve 5/7",
        "predict": "Ay’da 1,32 kg’lık çekiç mi önce değer, 1 g’lık tüy mü? Aynı ikili Dünya’da havada 1,6 m’den bırakılırsa aralarında ne kadar süre açılır? Rampadan yuvarlanan bilyenin ivmesinden g·sin θ mı çıkar?",
        "do": "<strong>03 · Tüy, çekiç ve eğik düzlem</strong> sekmesinde (a) bölümünde <strong>Bırak</strong>'a bas; <em>Nerede bırakılıyor?</em> menüsünü sırayla “Dünya, vakum odası” ve “Dünya, deniz düzeyinde hava” yapıp yinele. (b) bölümünde ayarlara dokunmadan (içi dolu küre, θ = 10,0°, μ = 0,30, L = 2,0 m) <strong>Bırak</strong>'a bas. <em>Cisim</em> menüsünden “Sürtünmesiz kayan blok”u dene; sonra içi dolu küreye dönüp θ’yı 50,0° yap.",
        "observe": "Ay: çekiç 1,4055 s, tüy 1,4055 s, fark 0,00 ms. Vakum odası: ikisi de 0,5712 s. Hava: çekiç 0,5715 s, tüy 1,0206 s, fark 449,09 ms; çarpma hızları 5,594 / 1,789 m/s. Rampa: a = 1,2164 m/s², a/(g·sin θ) = 0,7143 (kuram 5/7), a/sin θ = 7,005 m/s², enerji payları 71,4 / 28,6 / 0,0 %, aralık oranı 1,00 : 3,00 : 5,00 : 7,00 : 9,00. Blok: 1,7029 m/s², oran 1,0000, 9,807 m/s². 50,0°: a = 5,6213 m/s², oran 0,7483 “(kayıyor)”, paylar 74,8 / 21,2 / 4,0 %.",
        "explain": "Havasız yerde kütle sadeleşir; Ay ile vakum odası arasındaki tek fark g’dir. Havada hafif ve geniş tüy 1,79 m/s’lik limit hızına hemen oturur, çekiç ise havayı neredeyse hiç duymaz. Rampada sürtünme bilyeyi döndürür ve potansiyel enerjinin 2/7’sini dönmeye ayırır: ivme g·sin θ’nın 5/7’sidir, ama sabit olduğu için tek sayılar bozulmaz. 46,4°'lik sınır açının üstünde sürtünme yetmez; bilye kayar, enerjinin bir kısmı ısıya gider ve 5/7 artık geçerli değildir."
      }
    ]
  },
  "wow": [
    {
      "title": "Daha yüksekten bırakılan top neden pek hızlanmıyor?",
      "body": "Atölyede pinpon topunun düşüş yüksekliğini artır. Limit hıza yaklaştığında direnç neredeyse ağırlığı dengeler. Her ek metre için çekim potansiyel enerjisi azalmayı sürdürür. Ancak bu azalmanın giderek daha küçük bir bölümü topun kinetik enerjisine eklenir."
    },
    {
      "title": "Ses hızını aşan bir insan",
      "body": "14 Ekim 2012’de Felix Baumgartner yaklaşık 39 km yükseklikteki bir balon kapsülünden atladı. Paraşütü sırtında kapalı dururken, yalnızca serbest düşüşle saatte 1357,6 km’ye (Mach 1,25) ulaştı ve ses hızını hiçbir motor ya da araç olmadan aşan ilk insan oldu. Sır havanın inceliğidir: aynı hızda direnç havanın yoğunluğu ρ ile orantılıdır, bu yüzden limit hız 1/√ρ ile büyür. Yere yakın havada bir paraşütçü 55 m/s civarında sabitlenir. Baumgartner yoğun katmanlara girdikçe fren arttı ve yavaşladı; paraşütünü ancak dört dakikayı aşkın serbest düşüşten sonra açtı."
    },
    {
      "title": "Katrilyonda bir hassasiyetle aynı",
      "body": "Fransız uzay ajansı CNES’in MICROSCOPE uydusu 2016–2018 arasında yörüngede platin ve titanyum alaşımından test kütlelerini birlikte 'düşürdü'; çünkü yörünge de kesintisiz bir serbest düşmedir. 2022’de yayımlanan son sonuçlar, iki malzemenin ivmelerinin yaklaşık 10<sup>−15</sup> düzeyinde, yani katrilyonda bir hassasiyetle aynı olduğunu gösterdi. Galileo’nun rampası, Newton’un sarkaçları ve Scott’ın tüyü aynı sorunun giderek keskinleşen cevaplarıydı."
    }
  ],
  "worked": {
    "title": "Otuz metreden bir pinpon topu",
    "prompt": "Yarıçapı 20 mm ve ortalama yoğunluğu 80,6 kg/m³ olan bir pinpon topunu 30 m’den bırak. Hava yoğunluğunu 1,225 kg/m³, sürükleme katsayısını 0,47 ve g değerini 9,80665 m/s² al. Karesel direnç modelinde top limit hızına ne kadar yaklaşır? Kaybettiği potansiyel enerjinin ne kadarı havaya aktarılır?",
    "steps": [
      "Kütle ve direnç katsayısı: m = (4/3)·π·r³·ρ = (4/3)·π·(0,020 m)³·(80,6 kg/m³) = 2,701×10⁻³ kg. Kesit A = π·r² = 1,2566×10⁻³ m². Dirençte F = k·v² yazarsak k = ½·ρ·C<sub>d</sub>·A = ½·(1,225)·(0,47)·(1,2566×10⁻³) = 3,618×10⁻⁴ kg/m.",
      "Limit hız, k·v<sub>t</sub>² = m·g koşulundan: v<sub>t</sub> = √(m·g/k) = √(2,701×10⁻³ × 9,80665 / 3,618×10⁻⁴) = 8,557 m/s. Zaman sabiti τ = v<sub>t</sub>/g = 0,8725 s, uzunluk ölçeği v<sub>t</sub>²/g = 7,466 m. Bırakma yüksekliği bu ölçeğin dört katı olduğundan top düşüşün çoğunu limit hızda geçirecek.",
      "Hareket denklemi dv/dt = g·(1 − v²/v<sub>t</sub>²). Değişkenlerine ayırıp integral alınca v = v<sub>t</sub>·tanh(t/τ), bir kez daha integral alınca düşülen yol s = (v<sub>t</sub>²/g)·ln cosh(t/τ) bulunur. s = h koyup t’yi çek: T = τ·arcosh(e<sup>g·h/v<sub>t</sub>²</sup>).",
      "Sayılar: g·h/v<sub>t</sub>² = 30 m / 7,466 m = 4,018 ve e<sup>4,018</sup> = 55,60. arcosh(55,60) = 4,711, dolayısıyla T = 0,8725 s × 4,711 = 4,111 s. Havasız düşüş √(2h/g) = 2,474 s sürerdi.",
      "Çarpma hızı: v = v<sub>t</sub>·√(1 − e<sup>−2·g·h/v<sub>t</sub>²</sup>) = 8,557 × √(1 − 3,2×10⁻⁴) = 8,555 m/s; limit hızın yalnızca 0,02 % altında. Enerji: m·g·h = 0,7946 J, yerdeki kinetik enerji ½·m·v² = 0,0988 J. Aradaki 0,6958 J havaya gitmiştir."
    ],
    "result": "Top 4,111 saniyede yaklaşık 8,555 m/s sürate ulaşıyor. Limit hızı 8,557 m/s. Başlangıçtaki 0,7946 J potansiyel enerjinin yaklaşık 0,6958 J kadarı havaya aktarıldı. Yani enerjinin yaklaşık %88’i topun hareketinde görünmüyor."
  },
  "misconceptions": [
    {
      "myth": "Havasız ortamda bile ağır cisim hafif olandan önce yere varır.",
      "truth": "Ağır cisim daha çok çekilir ama o kadar da zor ivmelenir; ivme ikisi için de g’dir. Sayfanın üçüncü sekmesinde kütleleri 1320 kat farklı çekiç ile tüy Ay’da da, Dünya’daki vakum odasında da aynı anda değer: 1,4055 s ve 0,5712 s. İkinci sekmede havayı kaldırınca pinpon topu da 30 metreyi çelik küre gibi 2,474 s’de iner."
    },
    {
      "myth": "Limit hıza yaklaşınca ağırlık kaybolur.",
      "truth": "Hızın neredeyse sabit kalması net kuvvetin küçüldüğünü gösterir. Aşağı yönlü ağırlık sürer. Yukarı yönlü direnç artık ona yakın büyüklüktedir."
    },
    {
      "myth": "Havada ağır olan her zaman önce düşer.",
      "truth": "Belirleyici olan kütlenin kendisi değil, ağırlığın frene oranıdır: v<sub>t</sub>² = 2·m·g/(ρ·C<sub>d</sub>·A). İkinci sekmede A’yı <strong>Yağmur damlası</strong>, B’yi “Tüy benzeri cisim” yap: 14,14 mg’lık damla 30 metreyi 4,218 s’de iner, ondan 71 kat ağır olan 1,005 g’lık geniş cisim 10,47 s’de. Küçük ve yoğun olan, iri ve hafif olanı geçer."
    },
    {
      "myth": "Eğik düzlemde yuvarlanan bilye g·sin θ ivmesiyle iner.",
      "truth": "O ivme sürtünmesiz kayan bir cisme aittir. Yuvarlanan içi dolu küre potansiyel enerjisinin 2/7’sini dönmeye harcar ve (5/7)·g·sin θ ile hızlanır; içi boş ince kürede çarpan 3/5’tir. Sayfada 10°'lik rampada a/sin θ = 7,005 m/s² çıkar, 9,807 değil. Yolun zamanın karesiyle büyümesi ise bundan etkilenmez."
    }
  ],
  "glossary": [
    {
      "term": "Serbest düşme",
      "definition": "Bir cismin yalnızca yerçekiminin etkisiyle yaptığı hareket; hava direnci devreye girince düşüş artık tam anlamıyla serbest değildir."
    },
    {
      "term": "Yerçekimi ivmesi (g)",
      "definition": "Serbest düşen cismin hızının saniyede artış miktarı; Dünya yüzeyinde enleme ve yüksekliğe göre yaklaşık 9.78–9.83 m/s², standart değeri 9.80665 m/s²."
    },
    {
      "term": "Stroboskop izi",
      "definition": "Hareketli cismin eşit zaman aralıklarıyla kaydedilen konumu; ardışık izler arasındaki uzaklık o aralıkta alınan yoldur."
    },
    {
      "term": "Sürüklenme katsayısı (C<sub>d</sub>)",
      "definition": "Cismin biçiminin havayı ne kadar zor yardığını gösteren birimsiz sayı; F = ½·ρ·C<sub>d</sub>·A·v² içinde yer alır ve Reynolds sayısıyla değişir."
    },
    {
      "term": "Limit hız (v<sub>t</sub>)",
      "definition": "Hava direncinin ağırlığa eşitlendiği, ivmenin sıfıra indiği sabit düşüş hızı; karesel dirençte √(2·m·g/(ρ·C<sub>d</sub>·A))."
    },
    {
      "term": "Reynolds sayısı (Re)",
      "definition": "Akışta eylemsizlik etkilerinin viskoz etkilere oranını veren birimsiz sayı; küre için ρ·v·2r/μ."
    },
    {
      "term": "Eylemsizlik momenti (I)",
      "definition": "Bir cismin dönme hızındaki değişime direncinin ölçüsü; kütlenin dönme ekseninden uzaklığına bağlıdır, içi dolu kürede (2/5)·m·r²."
    },
    {
      "term": "Eşdeğerlik ilkesi",
      "definition": "Çekim kütlesi ile eylemsizlik kütlesinin eşit olması; her cismin aynı yerde aynı ivmeyle düşmesinin temeli."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede serbest düşme iki formüldür; üniversitede bir <strong>diferansiyel denklem</strong>: m·dv/dt = m·g − k·v², burada k = ½·ρ·C<sub>d</sub>·A. Değişkenlerine ayrılarak çözülür ve hız v(t) = v<sub>t</sub>·tanh(g·t/v<sub>t</sub>) çıkar: t = v<sub>t</sub>/g anında hız limitin 76 %'sına, iki katı sürede 96 %'sına ulaşır. Stokes bölgesinde denklem doğrusaldır ve hız limite üstel olarak yaklaşır. Hangisinin geçerli olduğunu Akışkanlar Mekaniği dersinde <em>Reynolds sayısı</em> söyler; gerçek C<sub>d</sub> de Re ile değişir ve sayfanın sabit C<sub>d</sub> modeli bu eğriyi içermez, yalnızca sınır aşılınca uyarır. Fizik I’in ikinci yarısındaki dönme dinamiği ise rampadaki 5/7’nin kaynağıdır: tork, eylemsizlik momenti ve kaymadan yuvarlanma.",
      "Sayfanın kendisi de bir köprüdür: hareket denklemini dördüncü mertebe Runge–Kutta yöntemiyle, 1/240 s’lik (hava direncinde en çok τ/40) sabit adımlarla çözen küçük bir <strong>sayısal integratördür</strong> ve yere değme anını adımın içinde ara değerle bulur. Havasız düşüşte mekanik enerji sapması 10⁻¹⁴ düzeyinde kalır. İzlerden g çıkarmak Fizik Laboratuvarı ve İstatistik derslerinin konusudur: en küçük kareler, belirsizlik ve bir aralığın gerçek değeri hangi sıklıkla kapsadığı. Kuramsal tarafta eşdeğerlik ilkesi Einstein’ın, sonradan 'hayatının en mutlu düşüncesi' dediği 1907 fikrine götürür: serbest düşen bir insan kendi ağırlığını hissetmez. Bu fikir genel göreliliğe dönüştü. Uluslararası Uzay İstasyonu’ndaki astronotlar yerçekimsiz değildir; orada çekim yüzeydekinin yaklaşık 90 %'ıdır. Sürekli serbest düşmede oldukları için süzülürler."
    ],
    "topics": [
      "Diferansiyel denklemler",
      "Sayısal yöntemler (Runge–Kutta)",
      "Akışkanlar mekaniği ve Reynolds sayısı",
      "Dönme dinamiği ve eylemsizlik momenti",
      "En küçük kareler ve belirsizlik",
      "Boyut analizi ve ölçekleme",
      "Eşdeğerlik ilkesi ve genel görelilik"
    ]
  },
  "quiz": [
    {
      "question": "Durgun bırakılan bir cisim ilk saniyede 5 m düşüyor. Sabit ivmeyle düşmeye devam ederse yalnızca üçüncü saniyede kaç metre gider?",
      "options": [
        "15 m",
        "25 m",
        "45 m",
        "20 m"
      ],
      "answer": 1,
      "explanation": "Üçüncü saniyenin sonunda toplam 9 × 5 = 45 m, ikincinin sonunda toplam 4 × 5 = 20 m düşer. Aradaki 25 m, üçüncü saniyenin payıdır."
    },
    {
      "question": "İkinci sekmede B cismi olarak “A ile aynı boyut ve C_d, 10 kat kütle” seçiliyor. Karesel dirençte B’nin limit hızı A’nınkinin kaç katıdır?",
      "options": [
        "Aynı",
        "Yaklaşık 3,16 katı",
        "10 katı",
        "100 katı"
      ],
      "answer": 1,
      "explanation": "Fren aynı, ağırlık on kat: v<sub>t</sub> = √(2·m·g/(ρ·C<sub>d</sub>·A)) kütlenin kareköküyle büyür, √10 ≈ 3,16. Pinpon topu için 8,557 m/s yerine 27,06 m/s. Stokes yasasında direnç v ile orantılı olduğundan limit hız tam 10 katına çıkardı; havasız ortamda ise limit hız diye bir şey yoktur."
    },
    {
      "question": "Bir öğrenci içi dolu bilyeyi 10°'lik rampadan yuvarlayıp a = 1,2164 m/s² ölçüyor ve g = a/sin θ ile 7,005 m/s² buluyor. Deneyi 20°'de yinelerse aynı hesap ne verir?",
      "options": [
        "Yaklaşık 9,81 m/s²; dik rampada hata kaybolur",
        "Yine 7,005 m/s²",
        "Yaklaşık 14 m/s²",
        "Yaklaşık 3,5 m/s²"
      ],
      "answer": 1,
      "explanation": "Kaymadan yuvarlanan içi dolu kürede a = (5/7)·g·sin θ olduğundan a/sin θ her açıda (5/7)·g = 7,005 m/s²'dir; 20°'de a = 2,3958 m/s² ölçülür. Hata rastgele değil sistematiktir: açıyı değiştirmek ya da ölçümü yinelemek onu gidermez, modele dönmeyi eklemek giderir."
    }
  ],
  "next": [
    {
      "href": "bilim-tarihinden-deneyler.html",
      "title": "Bilim Tarihinden Deneyler: Eratosthenes, Galileo, Kepler, Cavendish, Rømer",
      "why": "Galileo gerçekte ne ölçtü? Eğik düzlemde su saatiyle zamanlama, Pisa efsanesinin kaynağı ve tarihî deneylerin bugün nasıl yeniden kurulduğu."
    },
    {
      "href": "atislar.html",
      "title": "Eğik Atış: Hava Direnci ve En İyi Açı",
      "why": "Aynı düşüşe yatay hız ekle. Sayfa uçuştan ölçtüğü menzil, süre ve çarpma hızını boşluk formülleriyle karşılaştırır; açı taraması havada en iyi açının 45°'nin altına indiğini gösterir."
    },
    {
      "href": "newton-hareket-yasalari.html",
      "title": "Newton'un Hareket Yasaları: Kuvvet, Kütle ve İvme",
      "why": "Kütlenin sadeleşmesinin ardındaki F = m·a: sürtünmeli blok, asılı kütleyle çekilen araba ve yayla ayrılan iki araba. Orada da ölçülen değer kuramın yanında durur."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği: Akış, Kayıp ve Pompa",
      "why": "Reynolds sayısı orada boru akışının rejimini belirler; tanktan çıkan suyun hızı da tanıdık √(2gh)'dir. Venturi, ince boru ve pompa deneyleriyle akışkanın öbür yüzünü gör."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 3.5 Free Fall",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall",
      "note": "Serbest düşme denklemleri ve çözümlü örnekler (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 6.4 Drag Force and Terminal Speed",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed",
      "note": "Sürüklenme kuvveti, ½ρC<sub>d</sub>Av² ve limit hız; paraşütçü örnekleri."
    },
    {
      "title": "NASA NSSDCA · The Apollo 15 Hammer-Feather Drop",
      "url": "https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html",
      "note": "David Scott'ın Ay'daki gösterisi: 1.32 kg'lık çekiç, şahin tüyü, yaklaşık 1.6 m; tüyün rapordaki 0.03 kg'lık kütlesi için düzeltme notu."
    },
    {
      "title": "Wikipedia · Galileo's Leaning Tower of Pisa experiment",
      "url": "https://en.wikipedia.org/wiki/Galileo%27s_Leaning_Tower_of_Pisa_experiment",
      "note": "Pisa hikâyesinin kaynağı Viviani, Stevin'in 1586 Delft deneyi ve Philoponos: efsane ile kanıtın ayrımı."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Başvuru ivmesi": {
      "at": 750,
      "question": "Üçüncü rengin sonunda kaç kutu doldu? Bilye 20 metreye ulaşana kadar boş kalan kutuların hangi sırayı ve sütunu dolduracağını nasıl buldun?",
      "description": "Bilye 1,5 saniyede 11,25 m düştü. İlk üç renk sırasıyla 1, 3 ve 5 kutu doldurdu. Dördüncü kareye tamamlamak için 7 kutu kaldı."
    },
    "Yarı ivme": {
      "at": 750,
      "question": "Aynı dokuz kutuyu bu kez daha kısa bir yol dolduruyor. Bir kutunun gösterdiği uzunluğu hangi iki ölçümle doğrulayabilirsin?",
      "description": "Bilye 1,5 saniyede 5,625 m düştü. Dokuz kutunun her biri 0,625 m gösteriyor. Dördüncü renk için yedi kutu boş."
    }
  }
};
