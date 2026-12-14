window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hareket-ve-grafikler"] = {
  "slug": "hareket-ve-grafikler",
  "predict": "Dördüncü saniyede iki beyaz iz arasında kalan yol, ilk saniyedeki yolun kaç katı olacak?",
  "transfer": {
    "prompt": "Bir asansör 3 m/s süratle dört saniye yükselip iki saniye aynı süratle iniyor. Hızlanma ve durma sürelerini ihmal et. Toplam yol ile son yüksekliği ilk kata göre nasıl hesaplarsın?",
    "answer": "Başlangıç katını sıfır, yukarı yönü pozitif al. Hız grafiğinde eksenin üstünde 12 m, altında 6 m büyüklüğünde iki alan var. Toplam yol 12 + 6 = 18 m. Asansör ilk konumunun 12 − 6 = 6 m üzerinde."
  },
  "title": "Hareket ve Grafikler: Eğim, Alan ve Gürültü",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki vagon aynı rayı aynı sürede geçiyor. Biri hızlanırken diğeri sabit hızla gidiyor. Saniye saniye izlerini ve hız grafiklerindeki alanları karşılaştır.",
  "hook": "İki vagonun hız grafiklerinde çizgilerin altında kalan kısımları kâğıttan kestin. Eline bir üçgen ve bir dikdörtgen geçti. Her iki yolculuk da dört saniye sürmüş. Parçaları kesip yerlerini değiştirerek vagonların aynı mesafeyi gittiğini nasıl gösterirsin?",
  "bigIdea": "Konum grafiğinde ne kadar dik tırmandığını ölçersen hızı bulursun. Hız grafiğinde eksenin iki yanındaki alanlara farklı işaretler verirsen başlangıçtan ne kadar uzaklaştığını ve hangi yönde kaldığını bulursun.",
  "story": [
    "İki grafiği üst üste koy. İkinci saniyenin sonunda hızlanan vagonun hızı 4 m/s oldu. İlk iki saniye boyunca öteki vagondan daha yavaş ilerledi. Farkı kapatacak kadar hızlanacak mı? Bunu görmek için son kareye kadar beklemen gerekmiyor.",
    "Hız grafiğinde 4 m/s düzeyine yatay bir çizgi koy. Hızlanan vagonun son iki saniyede çizginin üstüne taşan üçgenini kes. Parçayı yarım tur döndürüp ilk iki saniyedeki boşluğa yerleştir. Üçgenin tamamını bir dikdörtgene dönüştürdün. Şekil değişti, alan aynı kaldı.",
    "Bu geometrik düşünce, on dördüncü yüzyılda Oxford’daki Merton Koleji’nde incelenen ortalama hız kuralını açıklar. Sabit ivmeyle ilerleyen bir cismin ortalama hızı, sürenin tam ortasındaki hızına eşittir. Nicole Oresme’nin geometrik anlatımında olduğu gibi burada da eşitliği şekillerin alanından okuyabilirsin.",
    "İvme değişirse kesilen parça boşluğu tam doldurmayabilir. Atölyedeki yumuşak kalkışta bunu sınayabilirsin. Bir de vagon geri dönerse ne olacağını düşün. Bu kez grafiğin bir bölümü zaman ekseninin altına geçer. Alanları toplarken seçtiğin işaret, yanıtladığın soruyu değiştirir."
  ],
  "core": [
    {
      "heading": "Konumdan hıza geçmek",
      "body": "İvmelenen vagon 2. saniyede 4 m, 3. saniyede 9 m konumunda. Bu iki noktayı birleştiren doğrunun eğimi (9 − 4)/(3 − 2) = 5 m/s. Bu, bir saniyelik ortalama hız. İkinci saniyenin tam sonundaki hızı arıyorsan aralığı o anın çevresinde daralt. İki noktadan geçen doğru eğrinin <strong>teğetine</strong> yaklaşır. O anda teğetin eğimi 4 m/s olur.",
      "formula": "v = dx/dt,  a = dv/dt = d²x/dt²",
      "formulaNote": "Konum grafiğinin eğimi hızı, hız grafiğinin eğimi ivmeyi verir. Vagonun konumu 4 m ile hızı 4 m/s sayısal olarak çakışsa bile bunlar farklı birimlerle ölçülür."
    },
    {
      "heading": "Geri dönüşte alanları nasıl toplarsın?",
      "body": "Atölyenin ilk deneyinde araç 7,5 saniye boyunca ileri gidip 14,25 m konumuna gelir. Sonra geri döner ve 6,25 m daha gider. Kayıt bittiğinde araç 8 m konumundadır. Hız grafiğinde zaman ekseninin altına inen alanı çıkarırsan <strong>yer değiştirmeyi</strong>, büyüklüğünü eklersen <strong>alınan yolu</strong> bulursun. İlkinde sonuç 8 m, ikincisinde 20,5 m.",
      "formula": "Δx = ∫ v dt,  s = ∫ |v| dt,  Δv = ∫ a dt",
      "formulaNote": "Yolu toplam süreye bölersen ortalama sürat 2,05 m/s olur. Yer değiştirmeyi toplam süreye bölersen ortalama hız 0,8 m/s çıkar."
    },
    {
      "heading": "Ortalama ivmeyi kullanmak ne zaman yeterli?",
      "body": "Üç saniyede ivmenin sıfırdan 2 m/s² değerine doğrusal olarak yükseldiğini düşün. Ortalama ivme 1 m/s². Hız artışını bulmak için süre ile çarpman yeterli. Ama aynı artışı baştan sona 1 m/s² ivmeyle sağlasaydın ilk saniyelerde daha hızlı yol alırdın. Durgun başlarsan sabit ivme hesabı 4,5 m verir. Gerçek yer değiştirme 3 m. Farkı, ivmenin zamana göre değişim hızı j ile hesaplayabilirsin.",
      "formula": "Δx<sub>denklem</sub> − Δx<sub>gerçek</sub> = j·T³/12",
      "formulaNote": "Bu bağıntı doğrusal değişen ivme için geçerlidir. j = (a<sub>son</sub> − a<sub>ilk</sub>)/T. Sabit ivmede j = 0 olduğundan fark da sıfırlanır."
    },
    {
      "heading": "İki konum ölçümünü nasıl seçersin?",
      "body": "Hızı aradığın andan sonra bir ölçüm daha alıp farkı süreye bölersen <strong>ileri fark</strong> kullanmış olursun. Aradığın anın eşit süre öncesinden ve sonrasından iki kayıt alıp farkı 2Δt’ye bölersen <strong>merkezî fark</strong> elde edersin. İki yandaki ivme etkileri büyük ölçüde birbirini götürür. Düzgün bir eğride, önde gelen hata terimleri sıfırdan farklıysa, zaman adımını yarıya indirdiğinde ileri fark hatası yaklaşık yarıya, merkezî fark hatası yaklaşık dörtte bire düşer. İvmenin sıçradığı bir anın iki yanından veri alırsan bu üstünlük kaybolabilir.",
      "formula": "e<sub>ileri</sub> ≈ a·Δt/2,  e<sub>merkezî</sub> ≈ j·Δt²/6",
      "formulaNote": "İleri fark [x(t + Δt) − x(t)]/Δt, merkezî fark [x(t + Δt) − x(t − Δt)]/(2Δt). Sabit ivmede konum en fazla ikinci dereceden bir fonksiyon olduğu için ideal kayıtlarda merkezî fark tam sonucu verir."
    },
    {
      "heading": "Türev gürültüyü büyütür",
      "body": "Gerçek bir sensör her konumu küçük bir rastgele hatayla ölçer (standart sapması σ). Ham hız iki örneğin farkını Δt’ye böler; bağımsız iki hatanın farkının sapması √2·σ’dır, bu yüzden hız gürültüsü √2·σ/Δt olur. İvme üç örnekten (1, −2, 1 katsayılarıyla) gelir ve Δt²'ye bölünür: √6·σ/Δt². Genel kural: Σcᵢxᵢ biçimindeki her kestirimin gürültüsü σ·√(Σcᵢ²)'dir. Δt’yi küçültmek kesme hatasını azaltır ama gürültüyü büyütür; ikisinin toplamını en küçük yapan bir <strong>en iyi örnekleme aralığı</strong> vardır. Gürültüyü azaltmak için komşu örneklerin ortalaması alınabilir, ama yalnız geçmiş örnekleri kullanan bir ortalama (w − 1)·Δt/2 kadar <strong>geride kalır</strong>.",
      "formula": "σ<sub>v</sub> = √2·σ/Δt,  σ<sub>a</sub> = √6·σ/Δt²",
      "formulaNote": "Örneklemeyi iki kat sıklaştırmak hız gürültüsünü iki, ivme gürültüsünü dört katına çıkarır."
    }
  ],
  "lab": {
    "intro": "Animasyonda vagon hep ileri gidiyordu. İlk deneyde <strong>Zaman imleci</strong> ile aracın geri döndüğü anı bul. <strong>Eğim ve alan</strong> bölümünde yol ile yer değiştirmenin ayrıldığı yeri incele. Sonra hareket dedektörüne gürültü ekle ve grafikten harekete geçerek kendi denemeni kur.",
    "experiments": [
      {
        "title": "Ölçüm aralığını yarıya indir",
        "predict": "Varsayılan harekette (yumuşak kalkış), t = 1,50 s’de Δt’yi 0,20 s’den 0,10 s’ye indirirsen ileri farkın ve merkezî farkın hatası kaç kat küçülür? İkisi de yarıya mı iner?",
        "do": "01 sekmesinde imleci 1,50 s’de bırak ve ileri fark ile merkezî fark kutularındaki hataları oku. Sonra <strong>Fark adımı Δt</strong>'yi 0,10 s yap. Ardından Δt’yi 0,20 s’ye geri al ve imleci önce 8 s’ye, sonra 3 s’ye götür.",
        "observe": "0,20 s aralıkta ileri farkın hatası yaklaşık 0,104 m/s, merkezî farkınki 0,00444 m/s. Aralığı yarıya indirdiğinde bunlar 0,0511 m/s ve 0,00111 m/s oluyor. 8. saniyede merkezî farkın hatası yuvarlama düzeyinde. 3. saniyede ise yaklaşık −0,0978 m/s.",
        "explain": "Ölçtüğün anlarda ivme farklı davranıyor. İlkinde düzgün artıyor, ikincisinde sabit, sonuncusunda ise birden değişiyor. İvme sıçradığında önceki ve sonraki konumlara aynı denklemi uygulayamayacağın için merkezî farkın beklenen üstünlüğü kayboluyor.",
        "id": "deney-t-yi-yariya-indir-birinci-ve-ikinci-mertebe"
      },
      {
        "title": "Yer değiştirme mi, yol mu?",
        "predict": "Varsayılan harekette t = 8 s’de cisim başlangıçtan 14 m ötededir. Bu ana kadar kaç metre yol almıştır? Hareketin sonunda (10 s) ortalama hız ile ortalama sürat ne kadar ayrılır?",
        "do": "01 sekmesinde <strong>Zaman imleci t</strong>'yi 8 s’ye, sonra 10 s’ye getir; yer değiştirme · yol ve ortalama hız · ortalama sürat kutularını oku. Ardından <strong>Hazır hareket</strong> menüsünden \"Sabit hız, kısa fren, geri sabit hız\"ı seç ve imleci 9 s’ye götür.",
        "observe": "t = 8 s’de \"14,000 m · 14,500 m\", dönüş anı 7,500 s. Sonda \"8,000 m · 20,500 m\" ve ortalamalar \"0,800 m/s · 2,050 m/s\". Geri dönüşlü hazırda t = 9 s’de \"0,000 m · 17,000 m\": cisim başladığı yere dönmüştür, ortalama hızı sıfırdır ama 17 metre yürümüştür (dönüş 4,500 s’de).",
        "explain": "7,50 s’den sonra v eksidir; v–t eğrisi eksenin altına iner ve işaretli alan küçülmeye başlar. Yol ise |v|'nin alanıdır ve her an büyür: 7,5–8 s arasında cisim 0,25 m geri gelmiş, yol 0,25 m artmıştır, bu yüzden 14,000 ile 14,500 arasındaki fark 0,500 m’dir."
      },
      {
        "title": "Dikdörtgenler, orta nokta ve sabit ivmenin sınırı",
        "predict": "İlk üç saniyede ivme giderek artıyor. Tek bir ortalama ivmeyle bulduğun yolu hız grafiğinden okuduğun alanla karşılaştırırsan hangisi büyük çıkar?",
        "do": "02 sekmesinde varsayılanı oku, sonra <strong>Yükseklik kuralı</strong>'nı Orta nokta yap. Aralığı t₁ = 6,5 s, t₂ = 9,5 s’ye daralt. Aralığı 0–10 s’ye geri alıp <strong>Denetlenen parça</strong>'yı 1. parça yap ve tabloya bak. Son olarak <strong>Hangi grafiğin alanı?</strong> menüsünden a–t’yi, kural olarak Sağ uç’u seç.",
        "observe": "Sol kural 10,6667 m (hata 2,67 m, gözlenen mertebe 1,05); orta nokta 7,9167 m (hata −0,0833 m, mertebe 2,00). 6,5–9,5 s aralığında (tek sabit ivmeli parça) orta nokta tam: hata \"0 · 0 m\", kiriş eğimi \"−1,0000 · −1,0000 m/s\". 1. parçada v = v₀ + aT 0,00 % sapar, ama iki Δx denklemi 4,5000 m’ye karşı 3,0000 m verir (+50,00 %), v² denklemi −33,33 %. a–t alanında sağ kural −4,0000 m/s bulur, kesini −5,0000 m/s; kuram kutusu \"kuram 1\" der, çünkü a–t aralıkta sıçrar.",
        "explain": "Sol uç kuralı her hücrede eğimin yarım adımlık payını kaçırır; orta nokta bu payı iki yandan dengeler ve doğrusal bir v(t) için tamdır. Değişken ivmede konum denklemleri jT³/12 = (2/3)·27/12 = 1,5 m sapar. a–t grafiğinde ivmenin sıçradığı hücreler basamak taşır; o hücrelerin hatası h ile orantılıdır, bu yüzden üç kural da birinci mertebeye iner. (n = 10’da hücre sınırları 3 s ve 6 s’ye denk geldiği için orta nokta burada yine tam çıkar; log–log grafiğinde n = 1, 2, 4, … için ise orta noktanın eğimi de −1,00’dir.)"
      },
      {
        "title": "Daha sık ölçmek neden daha kötü?",
        "predict": "Yaya bağlı arabada σ = 1 mm iken örneklemeyi 20 Hz’den 100 Hz’e çıkarırsan hız gürültüsü ne olur? Gürültüyü azaltmak için geriye dönük ortalama mı, yerel parabol uydurma mı daha iyidir?",
        "do": "03 sekmesinde varsayılanı oku. <strong>Örnekleme frekansı f</strong>'yi 100 Hz’e, sonra 5 Hz’e getir; durum satırındaki en iyi örnekleme önerisini not et. f’yi 20 Hz’e geri al ve <strong>Konum gürültüsü σ</strong>'yı 4 mm yap. σ = 1 mm’ye dönüp <strong>Düzeltme</strong>'yi önce \"Geriye dönük hareketli ortalama\", sonra \"Yerel parabol uydurma (Savitzky–Golay)\" yap (w = 7).",
        "observe": "Ham v gürültüsü 20 Hz’de \"0,0285 · 0,0283 m/s\", 100 Hz’de \"0,150 · 0,141 m/s · +6,22 %\" (ham a 26,1’e karşı 24,5 m/s²), 5 Hz’de \"0,00714 · 0,00707\". En iyi örnekleme ölçülen 6 Hz, kuram 6,1 Hz; σ = 4 mm’de ölçülen 3 Hz, kuram 3,9 Hz. Geriye dönük ortalama gürültüyü 0,00400 m/s’ye indirir ama gecikmesi \"150,0 ms · 150,0 ms\" ve toplam hata \"0,0285 · 0,263 m/s\": düzeltilmiş kestirim hamdan kötüdür. Savitzky–Golay’da toplam hata \"0,0285 · 0,0156 m/s\".",
        "explain": "Gürültü 1/Δt, yani f ile büyür: kuramda beş kat f, tam beş kat gürültü (ivmede yirmi beş kat). Ölçülen değer tek bir rastgele dizinden geldiği için kuramdan sapar: 100 Hz’de +6 %, Savitzky–Golay gürültüsünde (w = 7) −11 %; <strong>Yeni gürültü</strong> ile sapma da değişir. Seyrek örneklemede fark sinüsün eğriliğini kaçırır; denge en iyi f’yi verir ve σ büyüdükçe seyreğe kayar. Geriye dönük ortalama yalnız geçmişi kullandığı için (w − 1)·Δt/2 = 150 ms geç kalır; hızı çabuk değişen bir yayda bu gecikme gürültü kazancını yer. Simetrik yerel parabol gecikmesizdir ve eğriliği izler."
      }
    ]
  },
  "wow": [
    {
      "title": "İki çizginin kesişmesi buluşma anı mı?",
      "body": "İki hız grafiği 2. saniyede kesişiyor. O anda iki vagon da 4 m/s hızla gidiyor. Ama hızlanan vagon 4 m, diğeri 8 m konumunda. Buluşmak için konum grafiklerinin kesişmesi gerekir. Hareketi başa sarıp iki kaydın ilk ve son anlarında bunu kontrol et."
    },
    {
      "title": "Saati su ile ölçmek",
      "body": "Galileo’nun 1638’de anlattığı düzenekte mekanik saat yoktu: topun 12 arşınlık oluktan iniş süresi, yüksekte duran bir kaptan ince bir boruyla akan suyun bir bardakta toplanıp duyarlı bir terazide tartılmasıyla ölçülüyordu. Su ağırlıklarının oranı sürelerin oranını veriyordu. Sonuç zamanın karesi yasasıydı: aynı eğimde yolu dört katına çıkarmak için iki kat süre gerekir."
    },
    {
      "title": "Bir kimya makalesinin uzun gölgesi",
      "body": "Abraham Savitzky ile Marcel Golay’ın 1964’te <em>Analytical Chemistry</em>'de yayımladığı makale, gürültülü ölçümlere yerel polinom uydurarak hem düzeltme hem türev almanın hazır katsayı tablolarını veriyordu. Makale derginin en çok atıf alan çalışmalarından biri sayılır; tablolardaki bazı hatalar ise 1972’de aynı dergide Steinier, Termonia ve Deltour’un yazdığı bir makaleyle düzeltildi. Sayfanın üçüncü sekmesindeki \"Yerel parabol uydurma\" bu yöntemdir."
    }
  ],
  "worked": {
    "title": "Hareket dedektörü için en iyi örnekleme hızı",
    "prompt": "Yaya bağlı araba x(t) = 1 + 0,25 sin(πt) metre konumunda. Sensörün konum hataları bağımsız, sıfır ortalamalı ve standart sapmaları 1 mm. Art arda iki ölçümden hesapladığın ortalama hızı aralığın orta anına yazıyorsun. Toplam hız hatasının karelerinin ortalamasını en küçük yapan ölçüm aralığını yaklaşık olarak nasıl seçersin?",
    "steps": [
      "İki konumu çıkarınca bağımsız hataların varyansları toplanır. Farkın standart sapması √2 σ olur. Süreye bölünce hız ölçümündeki rastgele hata yaklaşık √2 σ/Δt çıkar. Örneğin σ = 0,001 m ve Δt = 0,05 s ise bu değer 0,0283 m/s.",
      "Kesme terimi: fark, aralıktaki ortalama hızı verir ve sayfa onu aralığın ortasına, tₖ + Δt/2 anına yazar (tₖ anına yazılsaydı hata a·Δt/2 ile birinci mertebeden olurdu). Sinüs için bu ortalama v<sub>orta</sub>·sin z/z’dir, z = ωΔt/2. Küçük z’de 1 − sin z/z ≈ z²/6, yani hata Aω·z²/6 = Aω³Δt²/24 genliğinde bir sinüstür; RMS değeri için √2’ye böl: K·Δt², K = Aω³/(24√2). A = 0,25 m, ω = π rad/s için Aω³ = 7,752 m/s³ ve K = 0,2284 m/s³.",
      "Toplamı en küçük yap: E² = 2σ²/Δt² + K²Δt⁴. Türevi sıfıra eşitle: −4σ²/Δt³ + 4K²Δt³ = 0, buradan Δt⁶ = σ²/K² ve Δt* = (σ/K)<sup>1/3</sup> = (0,001/0,2284)<sup>1/3</sup> ≈ 0,164 s. Örnekleme frekansı f* = 1/Δt* ≈ 6,1 Hz.",
      "Hatayı hesapla: gürültü √2 × 0,001/0,1636 ≈ 0,00865 m/s, kesme 0,2284 × 0,1636² ≈ 0,00611 m/s. En iyi noktada gürültü, kesme hatasının tam √2 katıdır. Toplam √(0,00865² + 0,00611²) ≈ 0,0106 m/s.",
      "Sayfada dene: 03 sekmesinde f = 6 Hz seç (kaydırıcı tam sayı adımlı). Kuram kutuları gürültü için 0,00849, kesme için 0,00632 m/s verir; toplam RMS hata 0,0109 m/s ölçülür. 20 Hz’de toplam 0,0285 m/s, yani neredeyse üç kat kötüdür. σ’yı 4 mm yaparsan en iyi f, 4<sup>−1/3</sup> ≈ 0,63 katına, 3,9 Hz’e iner."
    ],
    "result": "Bu salınım ve konum gürültüsü için en küçük toplam RMS hız hatası yaklaşık 0,011 m/s, örnekler arası süre yaklaşık 0,164 s’dir. Birbirine çok yakın iki konumun farkını alırsan küçük ölçüm hatasını kısa bir süreye bölersin. Örnekleri fazla uzaklaştırırsan bu kez aradaki eğriliği kaçırırsın."
  },
  "misconceptions": [
    {
      "myth": "Konum grafiği kıvrılıyorsa ray da kıvrılıyordur.",
      "truth": "Ray dümdüz. Yatay eksende zaman ilerler. Aynı sürede daha çok yol alındıkça konum grafiğinin eğimi büyür ve grafik yukarı doğru kıvrılır."
    },
    {
      "myth": "Eksi ivme her zaman yavaşlamak demektir.",
      "truth": "Yavaşlama hız ile ivmenin zıt işaretli olmasıdır. Varsayılan harekette t = 8 s’de v = −1,000 m/s, a = −2,000 m/s²: ikisi de eksi, cisim eksi yönde hızlanıyor. Aynı ivme 7,50 s’den önce cismi yavaşlatıyordu."
    },
    {
      "myth": "Ortalama hız, ilk ve son hızın ortalamasıdır.",
      "truth": "(v₁ + v₂)/2 yalnızca ivme sabitken ortalama hıza eşittir. Ortalama hız her zaman kirişin eğimidir, Δx/Δt. 02 sekmesinde 0–10 s aralığında kiriş eğimi 0,8000 m/s iken (v₁ + v₂)/2 = −2,5000 m/s: işareti bile farklı. Tek sabit ivmeli parçada (6,5–9,5 s) ikisi buluşur."
    },
    {
      "myth": "Ne kadar sık ölçersem hızı o kadar doğru bulurum.",
      "truth": "Kesme hatası azalır ama gürültü √2·σ/Δt ile büyür. Sayfanın dedektöründe 100 Hz’deki hız gürültüsü kuramda 0,141 m/s, 20 Hz’dekinin tam beş katıdır (tek bir gürültü dizisinde 0,150 m/s ölçülür); en iyi örnekleme 6 Hz civarındadır. Türev, ölçümün en küçük titremesini bile büyüten bir işlemdir."
    }
  ],
  "glossary": [
    {
      "term": "Yer değiştirme (Δx)",
      "definition": "Son konum ile ilk konumun farkı; işaretlidir ve v–t grafiğinin altındaki işaretli alana eşittir."
    },
    {
      "term": "Alınan yol (s)",
      "definition": "Hareket boyunca katedilen toplam uzunluk, ∫|v|dt; hiçbir zaman eksi olmaz ve |Δx|'ten küçük olamaz."
    },
    {
      "term": "Teğet",
      "definition": "Eğriye bir noktada dokunan ve o noktadaki eğimi taşıyan doğru; x–t grafiğinde eğimi anlık hızdır."
    },
    {
      "term": "Sarsıntı (j)",
      "definition": "İvmenin zamana göre değişim hızı, j = da/dt; birimi m/s³."
    },
    {
      "term": "Kesme hatası",
      "definition": "Türev ya da integral yerine sonlu bir adımla hesap yapmaktan doğan, adım küçüldükçe azalan sistematik hata."
    },
    {
      "term": "Hata mertebesi (p)",
      "definition": "Hatanın adımla ölçeklenme üssü; e ∝ Δt<sup>p</sup> ise adımı yarıya indirmek hatayı 2<sup>p</sup> kat küçültür."
    },
    {
      "term": "Riemann toplamı",
      "definition": "Bir aralığı n eşit hücreye bölüp her hücrede bir yükseklik (sol uç, sağ uç ya da orta nokta) seçerek alanı dikdörtgenlerle yaklaşıklama."
    },
    {
      "term": "Savitzky–Golay süzgeci",
      "definition": "Her noktanın çevresindeki örneklere en küçük kareler yöntemiyle düşük dereceli bir polinom uydurarak düzeltilmiş değeri ya da türevi veren doğrusal süzgeç."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede grafik okuma bir beceridir; üniversitede <strong>Fizik I</strong> ve <strong>Kalkülüs I</strong>'de kesin bir dile dönüşür: v = dx/dt ve x(t) = x₀ + ∫v dt, analizin temel teoreminin hareketteki adıdır. Sabit ivme denklemleri, a(t) sabitken bu integrallerin kapalı çözümüdür; ivme konuma ya da hıza bağlı olunca (yay kuvveti, hava direnci) iş <strong>Diferansiyel Denklemler</strong>'e geçer ve çözüm çoğu zaman sayfadaki RK4 gibi sayısal yöntemlerle bulunur.",
      "Bu sayfanın ikinci yarısı ise <strong>Sayısal Analiz</strong> ve <strong>Sinyal İşleme</strong> derslerinin kapısıdır. Taylor açılımıyla hata mertebesi bulmak, Richardson ekstrapolasyonu ve Simpson kuralı gibi yüksek mertebeli yöntemlerin temelidir. Gürültülü veriden türev almak ise kötü koşullu bir problemdir: σ·√(Σcᵢ²) kuralı, hareketli ortalama ile Savitzky–Golay arasındaki seçim, gecikme ile gürültü arasındaki ödünleşim ve en iyi örnekleme hızı; laboratuvar ölçümlerinden robot ve araç denetimine kadar her yerde yeniden karşına çıkar. Kalman süzgeci, bu ödünleşimi bir hareket modeliyle birlikte çözmenin standart yoludur."
    ],
    "topics": [
      "Analizin temel teoremi",
      "Taylor serisi ve kesme hatası",
      "Sayısal türev ve integral",
      "Runge–Kutta yöntemleri",
      "Sayısal süzgeçler ve gecikme",
      "Kalman süzgeci"
    ]
  },
  "quiz": [
    {
      "question": "İvmesi doğrusal değişen bir parçada merkezî farkla hız ölçüyorsun ve Δt’yi 0,2 s’den 0,05 s’ye indiriyorsun. Hata yaklaşık kaç kat küçülür?",
      "options": [
        "4 kat",
        "8 kat",
        "16 kat",
        "Değişmez"
      ],
      "answer": 2,
      "explanation": "Merkezî farkın hatası j·Δt²/6, yani Δt²'ye orantılıdır. Adım dört kat küçülünce hata 4² = 16 kat küçülür. İleri fark birinci mertebeden olduğu için aynı değişiklikte yalnızca yaklaşık 4 kat iyileşirdi."
    },
    {
      "question": "Sensörün konum gürültüsü σ dört katına çıkarsa, ham fark için gürültü ile kesme hatasını dengeleyen en iyi örnekleme frekansı ne olur?",
      "options": [
        "Dört katına çıkar",
        "Değişmez",
        "Yaklaşık 0,63 katına iner",
        "Dörtte birine iner"
      ],
      "answer": 2,
      "explanation": "Δt* = (σ/K)<sup>1/3</sup>, yani f* ∝ σ<sup>−1/3</sup>. 4<sup>−1/3</sup> ≈ 0,63: sayfada 6,1 Hz’lik kuram değeri σ = 4 mm’de 3,9 Hz’e iner. Gürültü arttıkça daha seyrek ölçmek, yani farkı daha uzun bir aralığa yaymak gerekir."
    },
    {
      "question": "Bir vagonun hızı dört saniyede 2 m/s’den 10 m/s’ye doğrusal artıyor. Grafikte aynı alanı kaplayan tek bir dikdörtgenin yüksekliği ne olur?",
      "options": [
        "2 m/s",
        "10 m/s",
        "6 m/s",
        "8 m/s"
      ],
      "answer": 2,
      "explanation": "Orta anda hız 6 m/s olur. Tabanı 4 s olan bu dikdörtgenin alanı 24 m. Yamuğun uç yüksekliklerinin ortalaması da (2 + 10)/2 = 6 m/s."
    }
  ],
  "next": [
    {
      "href": "newton-hareket-yasalari.html",
      "title": "Newton'un Hareket Yasaları: Kuvvet, Kütle ve İvme",
      "why": "Burada ivmeyi yalnızca okuduk; orada nereden geldiğini soruyorsun: bloğu itip sürtünmeyi ölçüyor, Atwood düzeneğinde F = m·a doğrusundan kütleyi geri buluyorsun."
    },
    {
      "href": "serbest-dusme.html",
      "title": "Serbest Düşme: Galileo'dan Limit Hıza",
      "why": "Sabit ivmenin en temiz örneği: stroboskop izlerindeki y(t) verisinden g'yi çıkarıyor, hava direnciyle ivmenin nasıl sönüp limit hıza vardığını ve Galileo'nun eğik düzlemini görüyorsun."
    },
    {
      "href": "turev.html",
      "title": "Türev: Kesenden Teğete (Limit Laboratuvarı)",
      "why": "Kirişin teğete dönüşmesinin matematiği; adımı fazla küçültünce bilgisayarın neden yeniden yanılmaya başladığını, sensördeki gürültü ödünleşiminin yuvarlama hatasındaki karşılığını gösterir."
    },
    {
      "href": "riemann-toplamlari.html",
      "title": "Riemann Toplamları ve Sayısal İntegral",
      "why": "Dikdörtgen, yamuk ve parabol kurallarını aynı alana uygulayıp hatanın n ile hangi hızda eridiğini log–log grafikte karşılaştırırsın."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Volume 1, 3.6 Finding Velocity and Displacement from Acceleration",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/3-6-finding-velocity-and-displacement-from-acceleration",
      "note": "a(t)'yi integralleyip v(t) ve x(t)'yi bulmak; sabit ivme denklemlerinin bu integrallerden çıkışı (İngilizce, lisans ders kitabı)."
    },
    {
      "title": "Wikipedia · Oxford Calculators",
      "url": "https://en.wikipedia.org/wiki/Oxford_Calculators",
      "note": "Merton Koleji'ndeki hesapçılar, kinematiğin dinamikten ayrılması ve Heytesbury'nin ortalama hız teoremi (İngilizce)."
    },
    {
      "title": "MacTutor · Nicole Oresme",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Oresme/",
      "note": "Oresme'nin yaşamı, <em>De configurationibus</em>'taki grafikler, Merton teoreminin ilk ispatı ve Clagett'in serbest düşme iddialarına itirazı (İngilizce)."
    },
    {
      "title": "Wikipedia · Savitzky–Golay filter",
      "url": "https://en.wikipedia.org/wiki/Savitzky%E2%80%93Golay_filter",
      "note": "Yerel polinom uydurmayla düzeltme ve türev; 1964 makalesi, katsayı tabloları ve 1972 düzeltmesi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sabit ivme": {
      "at": 500,
      "question": "Vagonun hızı 4 m/s oldu. Aynı anda sabit hızlı vagon da 4 m/s ile gidiyor. Aralarındaki mesafeyi hangi iki alandan bulabilirsin?",
      "description": "İkinci saniyenin sonunda vagon 4 m ilerledi. Sağdaki grafikte tabanı 2 s ve yüksekliği 4 m/s olan üçgenin alanı 4 m."
    },
    "Sabit hız": {
      "at": 500,
      "question": "İlk iki renkli dikdörtgene bak. Bunlardan birinin alanı ile hızlanan vagonun ilk iki saniyede oluşturduğu üçgenin alanı arasında nasıl bir ilişki var?",
      "description": "İki saniyede 8 m gidildi. İlk iki dikdörtgenin her biri 4 m. Vagonun hızı 4 m/s."
    }
  }
};
