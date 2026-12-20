window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hareket-ve-grafikler"] = {
  "slug": "hareket-ve-grafikler",
  "predict": "Dördüncü saniyede iki beyaz iz arasında kalan yol, ilk saniyedeki yolun kaç katı olacak?",
  "transfer": {
    "prompt": "İlk hızı 3 m/s yap ve aynı ivmeyi koru. Dönüşe kadar alınan yol 3 metreye mi çıkar?",
    "answer": "Üç saniye sonra hız sıfırlanır. Üçgenin hem tabanı hem yüksekliği büyüdü. Alan 3 × 3 / 2 = 4,5 m. Başlangıca geri gelmek için bir üç saniye daha gerekir."
  },
  "title": "Hareket ve Grafikler: Eğim, Alan ve Gürültü",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Vagonu önce sağa, sonra sola doğru izle. Hızın sıfır olduğu anla yer değiştirmenin sıfır olduğu anı farklı göstergelerden bul.",
  "hook": "Bir vagon başlangıç çizgisine döndüğünde hızı da sıfır olur mu? Vagon sağa gidiyor, yavaşlıyor ve sola dönüyor. Yanındaki arkadaşın “Vagon sıfırda” diyor. Vagonun tam nerede olduğunu mu, o anda durduğunu mu kastettiğini nasıl anlarsın?",
  "bigIdea": "Konum grafiğinin <strong>eğimi</strong> hızı verir. Hız grafiğinde zaman ekseninin üstünde ve altında kalan alanları işaretleriyle topladığında yer değiştirmeyi bulursun.",
  "story": [
    "İki grafiği üst üste koy. İkinci saniyenin sonunda hızlanan vagonun hızı 4 m/s oldu. İlk iki saniye boyunca öteki vagondan daha yavaş ilerledi. Farkı kapatacak kadar hızlanacak mı? Bunu görmek için son kareye kadar beklemen gerekmiyor.",
    "Hız grafiğinde 4 m/s düzeyine yatay bir çizgi koy. Hızlanan vagonun son iki saniyede çizginin üstüne taşan üçgenini kes. Parçayı yarım tur döndürüp ilk iki saniyedeki boşluğa yerleştir. Üçgenin tamamını bir dikdörtgene dönüştürdün. Şekil değişti, alan aynı kaldı.",
    "Bu geometrik düşünce, on dördüncü yüzyılda Oxford’daki Merton Koleji’nde incelenen ortalama hız kuralını açıklar. Sabit ivmeyle ilerleyen bir cismin ortalama hızı, sürenin tam ortasındaki hızına eşittir. Nicole Oresme’nin geometrik anlatımında olduğu gibi burada da eşitliği şekillerin alanından okuyabilirsin.",
    "İvme değişirse kesilen parça boşluğu tam doldurmayabilir. Atölyedeki yumuşak kalkışta bunu sınayabilirsin. Bir de vagon geri dönerse ne olacağını düşün. Bu kez grafiğin bir bölümü zaman ekseninin altına geçer. Alanları toplarken seçtiğin işaret, yanıtladığın soruyu değiştirir."
  ],
  "core": [
    {
      "heading": "Ray üzerinde bir başlangıç belirle",
      "body": "Sağ yönü pozitif seç. Vagon beşinci metreden ikinci metreye gelirse konumu hâlâ pozitiftir. Buna karşılık değişim 2 − 5 = −3 m olur. Yer değiştirmenin işareti hareketin net yönünü gösterir.",
      "formula": "v = dx/dt,  a = dv/dt = d²x/dt²",
      "formulaNote": "Konum grafiğinin eğimi hızı, hız grafiğinin eğimi ivmeyi verir. Vagonun konumu 4 m ile hızı 4 m/s sayısal olarak çakışsa bile bunlar farklı birimlerle ölçülür.",
      "further": [
        "İvmelenen vagon 2. saniyede 4 m, 3. saniyede 9 m konumunda. Bu iki noktayı birleştiren doğrunun eğimi (9 − 4)/(3 − 2) = 5 m/s. Bu, bir saniyelik ortalama hız. İkinci saniyenin tam sonundaki hızı arıyorsan aralığı o anın çevresinde daralt. İki noktadan geçen doğru eğrinin <strong>teğetine</strong> yaklaşır. O anda teğetin eğimi 4 m/s olur."
      ],
      "more": "Konumdan hıza geçmek",
      "advancedFormula": true
    },
    {
      "heading": "Yolu parçalara ayır",
      "body": "Yön değiştiğinde bir yol parçası biter, diğeri başlar. Parçaların uzunluklarını toplarsan toplam yolu bulursun. Sola alınan yolu eksi işaretiyle eklersen net yer değiştirmeyi bulursun.",
      "formula": "Δx = ∫ v dt,  s = ∫ |v| dt,  Δv = ∫ a dt",
      "formulaNote": "Yolu toplam süreye bölersen ortalama sürat 2,05 m/s olur. Yer değiştirmeyi toplam süreye bölersen ortalama hız 0,8 m/s çıkar.",
      "further": [
        "Atölyenin ilk deneyinde araç 7,5 saniye boyunca ileri gidip 14,25 m konumuna gelir. Sonra geri döner ve 6,25 m daha gider. Kayıt bittiğinde araç 8 m konumundadır. Hız grafiğinde zaman ekseninin altına inen alanı çıkarırsan <strong>yer değiştirmeyi</strong>, büyüklüğünü eklersen <strong>alınan yolu</strong> bulursun. İlkinde sonuç 8 m, ikincisinde 20,5 m."
      ],
      "more": "Geri dönüşte alanları nasıl toplarsın?",
      "advancedFormula": true
    },
    {
      "heading": "Hızın eğimini oku",
      "body": "Hız her saniye 1 m/s azalıyorsa ivme −1 m/s² olur. Vagon sağa giderken yavaşlar. Sola döndükten sonra aynı ivmeyle sürati artar. Negatif ivme tek başına yavaşlama anlamına gelmez.",
      "formula": "Δx<sub>denklem</sub> − Δx<sub>gerçek</sub> = j·T³/12",
      "formulaNote": "Bu bağıntı doğrusal değişen ivme için geçerlidir. j = (a<sub>son</sub> − a<sub>ilk</sub>)/T. Sabit ivmede j = 0 olduğundan fark da sıfırlanır.",
      "further": [
        "Üç saniyede ivmenin sıfırdan 2 m/s² değerine doğrusal olarak yükseldiğini düşün. Ortalama ivme 1 m/s². Hız artışını bulmak için süre ile çarpman yeterli. Ama aynı artışı baştan sona 1 m/s² ivmeyle sağlasaydın ilk saniyelerde daha hızlı yol alırdın. Durgun başlarsan sabit ivme hesabı 4,5 m verir. Gerçek yer değiştirme 3 m. Farkı, ivmenin zamana göre değişim hızı j ile hesaplayabilirsin."
      ],
      "more": "Ortalama ivmeyi kullanmak ne zaman yeterli?",
      "advancedFormula": true
    },
    {
      "heading": "İki zamandan bir hız bul",
      "body": "Bir andaki hızı tahmin etmek için o anın biraz öncesiyle biraz sonrasını ölç. Konumların farkını geçen toplam süreye böl. Sabit ivmede bu simetrik seçim tam ortadaki hızı verir.",
      "formula": "e<sub>ileri</sub> ≈ a·Δt/2,  e<sub>merkezî</sub> ≈ j·Δt²/6",
      "formulaNote": "İleri fark [x(t + Δt) − x(t)]/Δt, merkezî fark [x(t + Δt) − x(t − Δt)]/(2Δt). Sabit ivmede konum en fazla ikinci dereceden bir fonksiyon olduğu için ideal kayıtlarda merkezî fark tam sonucu verir.",
      "further": [
        "Hızı aradığın andan sonra bir ölçüm daha alıp farkı süreye bölersen <strong>ileri fark</strong> kullanmış olursun. Aradığın anın eşit süre öncesinden ve sonrasından iki kayıt alıp farkı 2Δt’ye bölersen <strong>merkezî fark</strong> elde edersin. İki yandaki ivme etkileri büyük ölçüde birbirini götürür. Düzgün bir eğride, önde gelen hata terimleri sıfırdan farklıysa, zaman adımını yarıya indirdiğinde ileri fark hatası yaklaşık yarıya, merkezî fark hatası yaklaşık dörtte bire düşer. İvmenin sıçradığı bir anın iki yanından veri alırsan bu üstünlük kaybolabilir."
      ],
      "more": "İki konum ölçümünü nasıl seçersin?",
      "advancedFormula": true
    },
    {
      "heading": "Ölçüm hatasını hesaba kat",
      "body": "Konumda birkaç milimetrelik bir ölçüm farkı olabilir. İki okumanın farkını çok kısa bir süreye böldüğünde bu küçük fark büyük bir hız hatasına dönüşebilir. Ölçüm aralığını seçerken bunu da hesaba kat.",
      "formula": "σ<sub>v</sub> = √2·σ/Δt,  σ<sub>a</sub> = √6·σ/Δt²",
      "formulaNote": "Örneklemeyi iki kat sıklaştırmak hız gürültüsünü iki, ivme gürültüsünü dört katına çıkarır.",
      "further": [
        "Gerçek bir sensör her konumu küçük bir rastgele hatayla ölçer (standart sapması σ). Ham hız iki örneğin farkını Δt’ye böler; bağımsız iki hatanın farkının sapması √2·σ’dır, bu yüzden hız gürültüsü √2·σ/Δt olur. İvme üç örnekten (1, −2, 1 katsayılarıyla) gelir ve Δt²'ye bölünür: √6·σ/Δt². Genel kural: Σcᵢxᵢ biçimindeki her kestirimin gürültüsü σ·√(Σcᵢ²)'dir. Δt’yi küçültmek kesme hatasını azaltır ama gürültüyü büyütür; ikisinin toplamını en küçük yapan bir <strong>en iyi örnekleme aralığı</strong> vardır. Gürültüyü azaltmak için komşu örneklerin ortalaması alınabilir, ama yalnız geçmiş örnekleri kullanan bir ortalama (w − 1)·Δt/2 kadar <strong>geride kalır</strong>.",
        "<strong>Hareket dedektörü için en iyi örnekleme hızı</strong>",
        "Yaya bağlı araba x(t) = 1 + 0,25 sin(πt) metre konumunda. Sensörün konum hataları bağımsız, sıfır ortalamalı ve standart sapmaları 1 mm. Art arda iki ölçümden hesapladığın ortalama hızı aralığın orta anına yazıyorsun. Toplam hız hatasının karelerinin ortalamasını en küçük yapan ölçüm aralığını yaklaşık olarak nasıl seçersin?",
        "İki konumu çıkarınca bağımsız hataların varyansları toplanır. Farkın standart sapması √2 σ olur. Süreye bölünce hız ölçümündeki rastgele hata yaklaşık √2 σ/Δt çıkar. Örneğin σ = 0,001 m ve Δt = 0,05 s ise bu değer 0,0283 m/s.",
        "Kesme terimi: fark, aralıktaki ortalama hızı verir ve sayfa onu aralığın ortasına, tₖ + Δt/2 anına yazar (tₖ anına yazılsaydı hata a·Δt/2 ile birinci mertebeden olurdu). Sinüs için bu ortalama v<sub>orta</sub>·sin z/z’dir, z = ωΔt/2. Küçük z’de 1 − sin z/z ≈ z²/6, yani hata Aω·z²/6 = Aω³Δt²/24 genliğinde bir sinüstür; RMS değeri için √2’ye böl: K·Δt², K = Aω³/(24√2). A = 0,25 m, ω = π rad/s için Aω³ = 7,752 m/s³ ve K = 0,2284 m/s³.",
        "Toplamı en küçük yap: E² = 2σ²/Δt² + K²Δt⁴. Türevi sıfıra eşitle: −4σ²/Δt³ + 4K²Δt³ = 0, buradan Δt⁶ = σ²/K² ve Δt* = (σ/K)<sup>1/3</sup> = (0,001/0,2284)<sup>1/3</sup> ≈ 0,164 s. Örnekleme frekansı f* = 1/Δt* ≈ 6,1 Hz.",
        "Hatayı hesapla: gürültü √2 × 0,001/0,1636 ≈ 0,00865 m/s, kesme 0,2284 × 0,1636² ≈ 0,00611 m/s. En iyi noktada gürültü, kesme hatasının tam √2 katıdır. Toplam √(0,00865² + 0,00611²) ≈ 0,0106 m/s.",
        "Sayfada dene: 03 sekmesinde f = 6 Hz seç (kaydırıcı tam sayı adımlı). Kuram kutuları gürültü için 0,00849, kesme için 0,00632 m/s verir; toplam RMS hata 0,0109 m/s ölçülür. 20 Hz’de toplam 0,0285 m/s, yani neredeyse üç kat kötüdür. σ’yı 4 mm yaparsan en iyi f, 4<sup>−1/3</sup> ≈ 0,63 katına, 3,9 Hz’e iner.",
        "Bu salınım ve konum gürültüsü için en küçük toplam RMS hız hatası yaklaşık 0,011 m/s, örnekler arası süre yaklaşık 0,164 s’dir. Birbirine çok yakın iki konumun farkını alırsan küçük ölçüm hatasını kısa bir süreye bölersin. Örnekleri fazla uzaklaştırırsan bu kez aradaki eğriliği kaçırırsın."
      ],
      "more": "Türev gürültüyü büyütür",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk örnekte hız her saniye aynı miktarda azaldı. Şimdi hızın parça parça değiştiği bir yola geç. <strong>Zaman imleci</strong> ile dönüş anını bul, ardından hız hesabına ölçüm gürültüsü ekle.",
    "experiments": [
      {
        "title": "İki ölçümün yeri",
        "predict": "Zaman aralığını yarıya indirince iki hız kestiriminin hatası da yarıya mı iner?",
        "do": "01 sekmesinde imleci 1,50 s’de bırak ve ileri fark ile merkezî fark kutularındaki hataları oku. Sonra <strong>Fark adımı Δt</strong>'yi 0,10 s yap. Ardından Δt’yi 0,20 s’ye geri al ve imleci önce 8 s’ye, sonra 3 s’ye götür.",
        "observe": "İleri fark hatası yaklaşık 0,104’ten 0,0511 m/s’ye indi. Merkezî fark hatası 0,00444’ten 0,00111 m/s’ye düşerek dörtte bire yaklaştı.",
        "explain": "Ölçtüğün anlarda ivme farklı davranıyor. İlkinde düzgün artıyor, ikincisinde sabit, sonuncusunda ise birden değişiyor. İvme sıçradığında önceki ve sonraki konumlara aynı denklemi uygulayamayacağın için merkezî farkın beklenen üstünlüğü kayboluyor.",
        "id": "deney-t-yi-yariya-indir-birinci-ve-ikinci-mertebe"
      },
      {
        "title": "Yol ve yer değiştirme",
        "predict": "Başlangıç çizgisine dönen bir aracın yol sayacı da sıfıra iner mi?",
        "do": "01 sekmesinde <strong>Zaman imleci t</strong>'yi 8 s’ye, sonra 10 s’ye getir; yer değiştirme · yol ve ortalama hız · ortalama sürat kutularını oku. Ardından <strong>Hazır hareket</strong> menüsünden \"Sabit hız, kısa fren, geri sabit hız\"ı seç ve imleci 9 s’ye götür.",
        "observe": "Geri dönüşlü örnekte 9. saniyede yer değiştirme sıfır, yol ise 17 m. İlk örneğin sonunda aynı göstergeler 8 ve 20,5 m.",
        "explain": "7,50 s’den sonra v eksidir; v–t eğrisi eksenin altına iner ve işaretli alan küçülmeye başlar. Yol ise |v|'nin alanıdır ve her an büyür: 7,5–8 s arasında cisim 0,25 m geri gelmiş, yol 0,25 m artmıştır, bu yüzden 14,000 ile 14,500 arasındaki fark 0,500 m’dir.",
        "id": "deney-yer-degistirme-mi-yol-mu"
      },
      {
        "title": "Orta noktada ölç",
        "predict": "Hız doğrusal değiştiğinde orta nokta hızıyla tam yer değiştirmeyi bulabilir misin?",
        "do": "02 sekmesinde varsayılanı oku, sonra <strong>Yükseklik kuralı</strong>'nı Orta nokta yap. Aralığı t₁ = 6,5 s, t₂ = 9,5 s’ye daralt. Aralığı 0–10 s’ye geri alıp <strong>Denetlenen parça</strong>'yı 1. parça yap ve tabloya bak. Son olarak <strong>Hangi grafiğin alanı?</strong> menüsünden a–t’yi, kural olarak Sağ uç’u seç.",
        "observe": "Tüm aralıkta orta nokta hesabı 7,9167 m veriyor. Sabit ivmeli 6,5 ile 9,5 saniye arasında ise hata sıfır.",
        "explain": "Sol uç kuralı her hücrede eğimin yarım adımlık payını kaçırır; orta nokta bu payı iki yandan dengeler ve doğrusal bir v(t) için tamdır. Değişken ivmede konum denklemleri jT³/12 = (2/3)·27/12 = 1,5 m sapar. a–t grafiğinde ivmenin sıçradığı hücreler basamak taşır; o hücrelerin hatası h ile orantılıdır, bu yüzden üç kural da birinci mertebeye iner. (n = 10’da hücre sınırları 3 s ve 6 s’ye denk geldiği için orta nokta burada yine tam çıkar; log–log grafiğinde n = 1, 2, 4, … için ise orta noktanın eğimi de −1,00’dir.)",
        "id": "deney-dikdortgenler-orta-nokta-ve-sabit-ivmenin-siniri"
      },
      {
        "title": "Saniyedeki okuma sayısı",
        "predict": "Saniyede beş kat fazla konum ölçümü daha temiz bir hız grafiği verir mi?",
        "do": "03 sekmesinde varsayılanı oku. <strong>Örnekleme frekansı f</strong>'yi 100 Hz’e, sonra 5 Hz’e getir; durum satırındaki en iyi örnekleme önerisini not et. f’yi 20 Hz’e geri al ve <strong>Konum gürültüsü σ</strong>'yı 4 mm yap. σ = 1 mm’ye dönüp <strong>Düzeltme</strong>'yi önce \"Geriye dönük hareketli ortalama\", sonra \"Yerel parabol uydurma (Savitzky–Golay)\" yap (w = 7).",
        "observe": "20 Hz’de ham hızdaki gürültü yaklaşık 0,0285 m/s. 100 Hz’de 0,15 m/s’ye çıkıyor. Bu ayarlar için en iyi sonuç yaklaşık 6 Hz’de.",
        "explain": "Gürültü 1/Δt, yani f ile büyür: kuramda beş kat f, tam beş kat gürültü (ivmede yirmi beş kat). Ölçülen değer tek bir rastgele dizinden geldiği için kuramdan sapar: 100 Hz’de +6 %, Savitzky–Golay gürültüsünde (w = 7) −11 %; <strong>Yeni gürültü</strong> ile sapma da değişir. Seyrek örneklemede fark sinüsün eğriliğini kaçırır; denge en iyi f’yi verir ve σ büyüdükçe seyreğe kayar. Geriye dönük ortalama yalnız geçmişi kullandığı için (w − 1)·Δt/2 = 150 ms geç kalır; hızı çabuk değişen bir yayda bu gecikme gürültü kazancını yer. Simetrik yerel parabol gecikmesizdir ve eğriliği izler.",
        "id": "deney-daha-sik-olcmek-neden-daha-kotu"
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
    "title": "İki ayrı sıfır",
    "prompt": "Başlangıç hızı +2 m/s. Hız her saniye 1 m/s azalıyor. Vagon kaçıncı saniyede durur, ne zaman başlangıca gelir?",
    "result": "Vagon 2. saniyede durup yön değiştirir. 4. saniyede başlangıcı sola doğru geçer. Toplam yol 4 m olur.",
    "steps": [
      "İki saniyede hız 0 olur. Pozitif üçgenin alanı 2 × 2 / 2 = 2 m.",
      "Sonraki iki saniyede hız −2 m/s’ye iner. Bu kez üçgenin işaretli alanı −2 m."
    ]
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
      "question": "Hızı −2 m/s olan bir vagon üç saniye sonra ne kadar yer değiştirir? Hız sabit.",
      "answer": 2,
      "options": [
        "+6 m",
        "−2 m",
        "−6 m",
        "+1 m"
      ],
      "explanation": "Sabit hız zamanla çarpılır ve hızın işareti korunur."
    },
    {
      "question": "Sürat artarken ivme negatif olabilir mi?",
      "answer": 2,
      "options": [
        "Hayır, hız daima pozitiftir.",
        "Yalnız dururken olur.",
        "Evet, araç sola hızlanıyorsa.",
        "Yalnız sabit hızda olur."
      ],
      "explanation": "Sol yön negatif seçildiğinde negatif hızın büyüklüğü artabilir."
    },
    {
      "question": "Hız grafiğindeki işaretli alanlar +5 m ve −3 m. Toplam yol kaçtır?",
      "answer": 2,
      "options": [
        "2 m",
        "−2 m",
        "8 m",
        "5 m"
      ],
      "explanation": "Yol için iki parçanın büyüklüklerini toplarız. Yer değiştirme 2 m olur."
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
  },
  "reading": {
    "question": "Bir vagon başlangıç çizgisine döndüğünde hızı da sıfır olur mu?",
    "intro": "Vagon sağa gidiyor, yavaşlıyor ve sola dönüyor. Yanındaki arkadaşın “Vagon sıfırda” diyor. Vagonun tam nerede olduğunu mu, o anda durduğunu mu kastettiğini nasıl anlarsın?",
    "lens": "Birer saniye arayla bırakılan beyaz izleri say. Sabit hız ve sabit ivmede aynı zaman aralığına düşen yolları hız grafiğinden de okuyabilir misin?",
    "practice": "Geri dönen vagonu izle",
    "takeaway": "Dönüş anında hız sıfır olur. Başlangıç çizgisine geri geldiğinde ise yer değiştirme sıfırdır. Hız grafiğindeki karşıt işaretli alanları karşılaştırarak iki anı birbirinden ayırabilirsin."
  }
};
