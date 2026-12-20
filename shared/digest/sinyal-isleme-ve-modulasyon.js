window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sinyal-isleme-ve-modulasyon"] = {
  "slug": "sinyal-isleme-ve-modulasyon",
  "predict": "İki saniyede, başlangıç ve son dâhil kaç ölçümde iki iz çakışır? Sıklığı ikiye katlayınca eski eşleşmelerin hangileri korunur?",
  "transfer": {
    "prompt": "Bir tekerlek her saniye üç tur ileri dönüyor. Saniyede dört kare çeken kamera hangi daha yavaş hareketi aynı görüntülerle kaydeder?",
    "answer": "Her karede üç çeyrek tur ileri gitmek bir çeyrek tur geri gitmekle aynı yönelimi verir. Dört kare aralığında toplam bir tur geri gidiyormuş gibi görünür."
  },
  "title": "Sinyal İşleme ve Modülasyon: Örnekleme, FFT, AM–FM ve Süzgeçler",
  "field": "Mühendislik",
  "level": "Lisans",
  "minutes": 45,
  "tagline": "İki farklı dalgayı aynı anlarda örnekle. Hangi yeni ölçümün aralarındaki farkı en iyi göstereceğini bul.",
  "hook": "Aynı beş noktadan iki farklı dalga geçer mi? Kayıt cihazı saniyede dört kez ölçüyor. İlk saniyenin başını ve sonunu da sayarsan 0, 1, 0, −1, 0 dizisini görüyorsun. Bir kalem arada bir, öteki üç tam tur atmış olabilir mi?",
  "bigIdea": "Örnekleme, sürekli bir değişimin seçili anlardaki değerlerini saklar. Ölçüm aralığı büyükse hızlı bir salınım daha yavaş bir salınımla aynı kayıtları bırakabilir. Bu olaya frekans katlanması denir.",
  "story": [
    "Hikâye ısıyla başlar. Joseph Fourier, katı cisimlerde ısının yayılması üzerine çalışmasını 21 Aralık 1807'de Paris Enstitüsü'ne sundu ve 1822'de <em>Théorie analytique de la chaleur</em> (Isının Analitik Kuramı) adlı kitabını yayımladı. Fikri cesurdu: karmaşık görünen bir eğri, sinüs ve kosinüslerin toplamı olarak yazılabilir. Ondan bile önce, yaklaşık 1805'te, Carl Friedrich Gauss Pallas ve Juno asteroitlerinin yörüngelerini ara değerlemek için bugün FFT dediğimiz hızlı yöntemin bir biçimini kullanmıştı; ama Latince yazdığı bu not ancak ölümünden sonra toplu eserlerinde yayımlandı ve uzun süre bir algoritma olarak fark edilmedi.",
    "Bir fotoğraf makinesi dönen tekerleği aydınlatsın. Tek bir beyaz çizgiyle işaretlediğin tekerlek iki kare arasında turun dörtte üçü kadar ileri giderse yeni fotoğraf, dörtte bir tur geri gitmiş bir tekerleğin fotoğrafıyla aynıdır. Bu iki açıklamayı aynı kareyi büyüterek ayıramazsın. Aradaki bir ana bakman ya da tekerleğin en çok hangi hızla dönebileceğini bilmen gerekir.",
    "Radyo da aynı matematiğin çocuğudur. Reginald Fessenden 1900'ün sonunda konuşmayı yaklaşık 1,6 km öteye radyo dalgasıyla iletti; ses çok bozuktu ama bu, bilinen ilk başarılı sesli radyo iletimiydi. 21 Aralık 1906'da Brant Rock'tan konuşmayı 18 km uzaktaki Plymouth'a ulaştırdı. 1922'de John Renshaw Carson frekans modülasyonunun sonsuz sayıda yan frekans ürettiğini, genliklerinin Bessel fonksiyonlarıyla verildiğini gösterdi; bugün adını taşıyan bant genişliği kuralı da bu makaleye dayandırılır. Carson aynı makalede FM'in bant genişliğinden tasarruf sağlamadığını, bu yüzden pek yararlı olmadığını savundu. Bu yargıyı Edwin Howard Armstrong tersine çevirdi: geniş bantlı FM'in temel özellikleri için 26 Aralık 1933'te beş ABD patenti aldı, 1934–1935'te Empire State Binası'ndaki denemelerle FM'in paraziti nasıl bastırdığını gösterdi ve sonuçlarını 1936'da yayımladı.",
    "Bilgisayar çağının dönüm noktası 1965'tir: James Cooley ve John Tukey, <em>Mathematics of Computation</em> dergisinde ayrık Fourier dönüşümünü bilgisayarda hızla hesaplamanın yolunu anlattı. Tukey'nin derdi pratikti: Sovyetler Birliği'ndeki nükleer denemeleri ülke dışındaki sismometrelerle saptamak için büyük veri yığınlarını hızla dönüştürmek gerekiyordu. N² çarpmayı (N/2)·log₂N'e indiren bu algoritma, bugün her telefonda, her Wi-Fi alıcısında ve her ses dosyasında saniyede milyonlarca kez çalışır."
  ],
  "core": [
    {
      "heading": "Noktaların arası",
      "body": "Bir tekerlekteki işareti saniyede dört fotoğrafta görüyorsun. İşaret iki kare arasında üç çeyrek tur ileri gittiyse son konumu çeyrek tur geri gitmiş gibi görünür. Fotoğraflar tek başına yönü belirleyemez.",
      "formula": "x(t) = Σ x[n]·sinc(fₛt − n), görünen frekans = |f − k·fₛ|, k = yuvarla(f/fₛ)",
      "formulaNote": "sinc(u) = sin(πu)/(πu) ve sinc(0) = 1. Her örneğin kendi anında diğer terimler sıfırdır. Ekrandaki sonlu kayıt ideal toplamın yalnız bir bölümünü içerir.",
      "advancedFormula": true,
      "more": "Bir noktadan kaç dalga geçer?",
      "further": [
        "Mavi dalgayı sin(2πt), mercan dalgayı −sin(6πt) ile göster. t = n/4 yazınca ikinci açıyı 2πn − πn/2 biçiminde okuyabilirsin. Tam turlar sinüsü değiştirmez, kalan eksi işareti dışarıdaki eksiyi götürür. İki değer bu yüzden her tam sayı n için çakışır. t = 1/8 yazınca ise biri yaklaşık +0,707, öteki −0,707 çıkar. Daha sık örneklemenin kazancı tam burada görünür. Frekansları fₛ/2’nin kesin olarak altında kalan bir sinyalin eksiksiz, düzenli örnekleri varsa ideal <strong>sinc</strong> toplamı bu sinyali geri kurar."
      ]
    },
    {
      "heading": "Zamanı ve yüksekliği ayır",
      "body": "Kayıt cihazı önce hangi anlarda ölçeceğini seçer. Sonra her değeri sınırlı sayıda basamaktan birine yuvarlar. Daha çok basamak kullanmak yükseklik hatasını azaltabilir. Atlanan ölçüm anlarını geri getirmez.",
      "formula": "SQNR ≈ 6,02·b + 1,76 dB (tam ölçek sinüs)",
      "formulaNote": "16 bit (CD) için ölçülen 98,08 dB, kural 98,09 dB. 3 bitte fark −0,73 dB'ye çıkar: basamak az olunca hata artık gürültüye benzemez.",
      "advancedFormula": true,
      "more": "Nicemleme: bit başına 6 dB nereden gelir?",
      "further": [
        "Örneklerin değeri de sonlu sayıda basamağa yuvarlanır. ±1 aralığını b bitle bölersen basamak Δ = 2/2ᵇ olur. Hata −Δ/2 ile +Δ/2 arasında düzgün dağılıyorsa gücü Δ²/12'dir; tam ölçek sinüsün gücü ise 1/2. Oran 1,5·4ᵇ çıkar; desibele çevirince 20·log₁₀2 ≈ 6,02 dB her bit için, artı 10·log₁₀1,5 ≈ 1,76 dB. Kural yine de bir yaklaşımdır: saf bir sinüsün hatası tam düzgün değildir. Sinüs tepelerde yavaşlar, en üst ve en alt basamakta uzun kalır; orada hata hep basamak kenarına, Δ/2'ye yakındır. Sayfa 8 bitte 49,79 dB ölçer, kural 49,93 dB der (fark −0,14 dB); hata RMS'i Δ'nın 0,2933 katıdır, düzgün dağılımın 1/√12 = 0,2887'si değil. Bit arttıkça bu tepe basamağı toplamda önemsizleşir. Sinyali tam ölçeğin 30 dB altına çekersen SQNR de kabaca 30 dB düşer: kural 19,93 dB der, sayfa 19,05 dB ölçer (−0,87 dB), çünkü sinüs artık yalnız sekiz kadar basamağı tarar ve hata sinyale bağlanır."
      ]
    },
    {
      "heading": "Kısa kayıttan frekans çıkar",
      "body": "Bir kaydın sonunu yeniden başına eklediğini düşün. Arada bir sıçrama oluşursa tek frekansın izi birçok komşu frekansa yayılabilir. Kenarları yumuşatan bir pencere bu yayılmanın biçimini değiştirir.",
      "formula": "X[k] = Σ x[n]·w[n]·e<sup>−2πikn/N</sup>, Δf = fₛ/N",
      "formulaNote": "Sayfa f₁ = 102 Hz (25,5 kutu) için 0,6413 ölçer; farkı negatif frekanstaki ayna ve zayıf ikinci ton getirir. Hann'da aynı değer 8/(3π) ≈ 0,8488 olur. Ayırma gücü kabaca kayıt süresinin tersidir: N/fₛ = 0,25 s'lik kayıt, 4 Hz'ten çok daha yakın tonları ayıramaz. Kare dalganın harmonikleri 4/(πn) olur; örneklenmiş kare dalgada kesin değer 4/(P·sin(πn/P))'dir.",
      "advancedFormula": true,
      "more": "DFT, FFT, sızıntı ve pencereler",
      "further": [
        "N örneğin ayrık Fourier dönüşümü tayfı Δf = fₛ/N aralıklı kutularda verir. Doğrudan hesap N² karmaşık çarpma ister; FFT diziyi çift ve tek yarılara bölerek bunu (N/2)·log₂N kelebeğe indirir: N = 256'da 65 536'ya karşı 1024. Ton tam bir kutuya düşmezse enerjisi komşu kutulara sızar: iki kutunun tam ortasındaki tonun tepesi 1 yerine yaklaşık 2/π ≈ 0,64 okunur. Bunun kaynağı dikdörtgen pencerenin çekirdeğidir: kutudan δ kadar uzaktaki tonun okunan genliği |sin(πδ)/(N·sin(πδ/N))|; δ = ½ ve N = 256'da 1/(256·sin(π/512)) = 0,6366, 2/π'ye beş basamak yakın. Dikdörtgen pencerenin yan lobları uzaklıkla ancak 1/k gibi söner ve yakındaki zayıf bir tonu gömer. Hann penceresi kaydın kenarlarını yumuşakça sıfıra indirir; yan lobları 1/k³ gibi söner, bedeli daha geniş bir ana lobdur. Sıfır doldurma tayfı daha sık noktalarda çizer ama ayırma gücünü artırmaz: iki tonu ayırmak için kaydı uzatmak gerekir."
      ]
    },
    {
      "heading": "Bilgiyi bir dalgaya taşı",
      "body": "Sabit aralıklarla ilerleyen dalgaların yüksekliği bir sesin değişimini izleyebilir. Bu genlik modülasyonudur. Aralıkları sıklaştırıp seyrekleştirerek aynı bilgiyi anlık frekansa da taşıyabilirsin.",
      "formula": "AM: P<sub>yan</sub>/P = m²/(2 + m²) · FM: B<sub>Carson</sub> = 2(β + 1)·fₘ",
      "formulaNote": "Carson kuralı gücün kabaca yüzde 98'ini kapsayan bandı verir. Sayfada β = 5'te iki ölçü de 1200 Hz çıkar, β = 2,405'te Carson 681 Hz, ölçülen yüzde 98 bandı 600 Hz'dir.",
      "advancedFormula": true,
      "more": "AM ve FM: tayfı taşıyıcının yanına taşımak",
      "further": [
        "Genlik modülasyonunda mesaj taşıyıcının genliğini oynatır: [1 + m·cos 2πfₘt]·cos 2πfₜt. Çarpımı toplama açınca tayfta üç çizgi belirir: fₜ'de 1, fₜ ± fₘ'de m/2. Gücün yalnız m²/(2 + m²) kadarı bilgi taşıyan yan bantlardadır; m = 1'de bile yüzde 33,3. m > 1 olunca 1 + m·cos 2πfₘt sıfırın altına iner ve basit zarf dedektörü mesajı bozar; taşıyıcının kopyasıyla çarpan eş evreli dedektör ise doğru okur, yeter ki evreyi bilsin (çıkış m·cos φ). Frekans modülasyonunda mesaj evreyi oynatır: cos(2πfₜt + β·sin 2πfₘt). Tayf fₜ ± n·fₘ'de sonsuz sayıda çizgidir ve genlikleri Bessel fonksiyonları Jₙ(β)'dır. β ≈ 2,405'te J₀ = 0 olur: taşıyıcı tümüyle kaybolur, bütün güç yan bantlara geçer.",
        "<strong>Taşıyıcısı kaybolan FM sinyalinin bant genişliği</strong>",
        "Bir vericide 100 Hz’lik tek bir ton taşıyıcının frekansını değiştiriyor. Modülasyon indisi β = 2,405. Frekans en fazla ne kadar kayar? Carson kuralıyla bant genişliğini kestir. Ardından Bessel katsayılarını kullanarak gücün en az %98’ini kapsayan en dar simetrik bandı bul. İki ölçüt aynı genişliği veriyor mu?",
        "Sapma: Δf = β·fₘ = 2,405 × 100 Hz = 240,5 Hz. Carson kuralı: B = 2(Δf + fₘ) = 2(240,5 + 100) Hz = 681 Hz.",
        "Tayf fₜ ± n·fₘ'deki çizgilerdir, genlikleri Jₙ(β). β = 2,405'te J₀ ≈ 0, J₁ = 0,51911, J₂ = 0,43178, J₃ = 0,19903. Σ Jₙ² = 1 olduğundan, n'inci çizgi çiftinin güç payı 2·Jₙ²'dir (taşıyıcınınki J₀²).",
        "Payları topla: J₁² = 0,26948, J₂² = 0,18643, J₃² = 0,03961. ±1 çizgiyle 0,539, ±2 ile 0,539 + 0,373 = 0,912 (yetmez), ±3 ile 0,912 + 0,079 = 0,991 ≥ 0,98. Demek ki K = 3 ve bant 2·K·fₘ = 600 Hz.",
        "Sayfada dene: AM ve FM sekmesinde \"FM, β = 2,405\" düğmesine bas. Ölçülen taşıyıcı payı J₀² 0,000 %, ölçülen 98 % bandı 600 Hz (±3 çizgi), Carson 681 Hz okunur; tablodaki J₁, J₂, J₃ elle kullandığımız değerlerdir.",
        "Ölçekle: FM radyoda en büyük sapma tipik olarak ±75 kHz'dir. En yüksek ses frekansı 15 kHz alınırsa β = 5 olur ve Carson bandı 2(75 + 15) kHz = 180 kHz çıkar. Sayfada \"FM, β = 5\" ile Carson ve yüzde 98 bandı ikisi de 1200 Hz = 12·fₘ'dir; aynı oran 15 kHz'e taşınınca 180 kHz verir.",
        "Frekans sapması 240,5 Hz, Carson kestirimi 681 Hz’dir. Bessel katsayılarıyla bulunan güç toplamı, taşıyıcının iki yanında üçüncü yan banda kadar gidildiğinde %98 eşiğini aşar. 100 Hz aralıkla dizilen bu bantların iki uç arası 600 Hz’dir. Aynı eşiğe yakın sonuç vermeleri iki bant tanımını özdeş yapmaz."
      ]
    },
    {
      "heading": "Önce süz, sonra örnekle",
      "body": "Kayıt öncesinde fazla yüksek frekansları zayıflatan bir süzgeç, hızlı değişimlerin daha yavaş bir dalga gibi kayda geçmesini sınırlayabilir. Aynı hatayı kayıt sonrasında ayıklamak güçtür çünkü farklı kaynaklar aynı sayıları bırakmıştır.",
      "formula": "H(e<sup>iω</sup>) = Σ bₖe<sup>−iωk</sup> / Σ aₖe<sup>−iωk</sup>, ω = 2πf/fₛ; SNR kazancı = 10·log(|H(f₀)|²/Σh²)",
      "formulaNote": "Varsayılan pencereli sinc (51 katsayı, Hamming, fₖ = 50 Hz) 30 Hz'i |H| = 0,9186 ile geçirir; 10 Hz'lik sinyal için SNR kazancı kuramı +10,76 dB, tohum 1'de ölçülen +10,58 dB. Rezonatörde kutup yarıçapı r: dürtü yanıtı rⁿ gibi söner. r = 0,95'te ölçülen sönüm 0,9500/örnek, r = 1,01'de büyüme 1,0100/örnek.",
      "advancedFormula": true,
      "more": "Sayısal süzgeçler, kutuplar ve kararlılık",
      "further": [
        "Sayısal süzgeç bir fark denklemidir: çıkış, girişlerin ve (IIR'de) önceki çıkışların ağırlıklı toplamıdır. FIR süzgecin (hareketli ortalama, pencereli sinc) belleği sonludur, her zaman kararlıdır. IIR süzgeç kendi çıkışını geri besler; z düzlemindeki kutupları birim çemberin içindeyse dürtü yanıtı her adımda |p| katına küçülür, dışındaysa büyür ve süzgeç patlar. Beyaz gürültü süzgeçten geçerken gücü Σh² katına iner, f₀'daki sinyal ise |H(f₀)|² katına; SNR kazancı bu ikisinin oranıdır. M = 8'lik hareketli ortalamada Σh² = 1/8, yani kazanç yaklaşık 10·log 8 ≈ 9 dB'dir; sinyal 10 Hz'de biraz zayıfladığı için kuram +8,94 dB verir."
      ]
    }
  ],
  "lab": {
    "intro": "Önce aynı noktaları veren iki hareketi bul. Ardından sınırlı kayıt süresinin ve süzgeç seçiminin frekans ölçümüne etkisini incele.",
    "experiments": [
      {
        "title": "Tekerleğin yönü",
        "predict": "İleri dönen işaret aynı kayıtta yavaş ve geri gidiyor görünebilir mi?",
        "do": "Örnekleme ve Nyquist bölümünde saniyede 4 ve 8 kare seçeneklerini sırayla dene. Ölçülen frekansı ve tekerleğin görünen yönünü yaz.",
        "observe": "Saniyede dört karede 1 Hz geri, sekiz karede 3 Hz ileri hareket görülür.",
        "explain": "Daha sık çekim, aradaki yönelimleri de göstererek iki olasılığı ayırır.",
        "id": "deney-geri-donen-tekerlek"
      },
      {
        "title": "Komşu frekansta iz",
        "predict": "Bir frekans kutusundaki her tepe ayrı bir ses midir?",
        "do": "DFT ve FFT bölümünde dikdörtgen pencere ile başla. Zayıf tonun bulunduğu frekansı işaretle. Hann penceresini açınca bu frekansı komşularından ayırabiliyor musun?",
        "observe": "İkinci ton yokken de o frekansa yakın kutuda enerji görülür.",
        "explain": "Kısa kayıt boyunca tam sayıda dönem sığmadığında bir ton komşu kutularda da iz bırakır.",
        "id": "deney-pencere-ve-gizli-zayif-ton"
      },
      {
        "title": "Zarfın sınırı",
        "predict": "Genlik zarfı sıfıra indiğinde basit okuyucu bilgiyi korur mu?",
        "do": "AM ve FM bölümünde 1,5 katsayılı aşırı modülasyon örneğini seç. Zarfı izleyen alıcının çıkışını öteki alıcının çıkışıyla karşılaştır.",
        "observe": "1,5 ayarında yan bantlar simetrik kalır ama zarfı izleyen çıkış bozulur.",
        "explain": "İşaret değiştiren çarpanın mutlak değerini almak kaybolan işareti geri getiremez.",
        "id": "deney-asiri-modulasyon-ve-iki-dedektor"
      },
      {
        "title": "Tek darbeden sonra",
        "predict": "Dürtüye verilen yanıtın giderek büyüdüğünü nasıl anlarsın?",
        "do": "Sayısal süzgeçlerde rezonatörü seç. Kutup yarıçapını önce 0,95 sonra 0,8 yap. Son olarak 1,01 ayarındaki dürtü yanıtını izle.",
        "observe": "0,95 çarpanında zarf küçülür. 1,01 değerinde örnekler boyunca büyür.",
        "explain": "Kutup büyüklüğünün birin altında ya da üstünde olması zarfın sönmesini veya büyümesini belirler.",
        "id": "deney-kutup-birim-cemberi-asinca"
      }
    ]
  },
  "wow": [
    {
      "title": "FFT'yi Gauss bulmuştu",
      "body": "Cooley ve Tukey 1965'te algoritmayı yayımladığında aslında onu yeniden keşfetmişlerdi. Gauss aynı fikri yaklaşık 1805'te Pallas ve Juno asteroitlerinin yörüngelerini ara değerlemek için kullanmıştı; Fourier'nin ısı makalesinden bile önce. Not, Gauss'un ölümünden sonra Latince yayımlanan toplu eserlerinde kaldı ve uzun süre kimse onu bir algoritma olarak fark etmedi."
    },
    {
      "title": "Bir ölçüm daha yeter mi?",
      "body": "Bu iki aday arasında seçim yapacaksan saniyenin sekizde birindeki tek bir ek ölçüm yeterli. Ama aklına gelmeyen üçüncü bir dalga o noktadan da geçebilir. İki bilinen adayı ayırt etmekle bilinmeyen bir sinyali geri kurmak için gereken bilgi miktarı farklıdır."
    },
    {
      "title": "İlk radyo yayını gerçekten oldu mu?",
      "body": "1906 Noel arifesinde gemilere müzik ve konuşma yayımlandığı öyküsü yalnız Fessenden'in 1932'de yazdığı bir mektuba dayanır; eski çalışma arkadaşı Samuel Kintner bunu Fessenden'in ölümünden sonra yayımladı. Yayının 50. ve 100. yıl dönümlerinde gemi telsiz kayıtları da taranarak yapılan doğrulama çabaları bir iz bulamadı. Belgelenmiş olan, aynı ayın 21'inde Brant Rock'tan 18 km öteye yapılan konuşma gösterisidir."
    }
  ],
  "worked": {
    "title": "Araya bir nokta koy",
    "prompt": "İlk dalga sin(2πt), ikinci dalga −sin(6πt). Zaman saniye cinsinden. 0,25 saniye ile 0,125 saniyede iki ölçüm aynı mı?",
    "steps": [
      "0,25 saniyede ilk dalga sin(π/2) = 1. İkincisi −sin(3π/2) = 1.",
      "0,125 saniyede ilk değer sin(π/4) ≈ 0,71.",
      "Aynı anda ikincisi −sin(3π/4) ≈ −0,71. Değerlerin işaretleri farklı."
    ],
    "result": "İki eski ölçümün arasındaki tek yeni nokta bu iki adayı ayırır. Başka tüm dalgaları dışladığını göstermez."
  },
  "misconceptions": [
    {
      "myth": "Sıfır doldurma tayfın çözünürlüğünü artırır, yakın iki tonu ayırır.",
      "truth": "Sıfır doldurma aynı kaydın tayfını daha sık noktalarda çizer; yeni bilgi eklemez. Ayırma gücü kayıt süresine bağlıdır (Δf = fₛ/N). Sayfadaki \"Yarım kutu arayla iki ton\" Z = 16'da bile tek tepede birleşir, N = 2048 seçince iki tepe olur."
    },
    {
      "myth": "Sinyalin frekansının tam iki katında örneklemek yeter.",
      "truth": "Tam fₛ/2'de sonuç evreye bağlıdır: örnekler dalganın tepelerine de sıfırlarına da düşebilir. Sayfada f = fₛ/2 seçince 30° evreli kosinüsün geri kurma hatası 0,361 olur. Teorem, frekansın fₛ/2'nin kesinlikle altında olmasını ister; pratikte arada pay bırakılır."
    },
    {
      "myth": "FM'in bant genişliği frekans sapmasının iki katıdır, 2Δf.",
      "truth": "Mesaj frekansını unutmak büyük hatadır. Küçük β'da sapma neredeyse sıfırdır ama yine de fₜ ± fₘ'de yan bantlar vardır. Carson kuralı 2(Δf + fₘ) her iki ucu da kapsar; β = 5'te 2Δf = 1000 Hz verirken gerçek yüzde 98 bandı 1200 Hz'dir."
    },
    {
      "myth": "AM'de taşıyıcı mesajı taşır, güç ne kadar büyükse bilgi o kadar çoktur.",
      "truth": "Taşıyıcının frekansı ve genliği mesajdan bağımsızdır; bilgi yalnız yan bantlardadır. m = 0,5'te gücün yalnız 11,111 %'i yan bantlardadır, m = 1'de bile 33,333 %. Taşıyıcının işi basit zarf dedektörünün çalışmasını sağlamaktır."
    }
  ],
  "glossary": [
    {
      "term": "Nyquist frekansı",
      "definition": "Örnekleme frekansının yarısı, fₛ/2. Bunun altındaki frekanslar örneklerden tek anlamlı geri kurulur."
    },
    {
      "term": "Örtüşme (aliasing)",
      "definition": "fₛ/2'nin üstündeki bir frekansın örneklerde |f − k·fₛ| frekanslı başka bir dalga gibi görünmesi; vagon tekerleği etkisi bunun görsel biçimidir."
    },
    {
      "term": "SQNR",
      "definition": "Sinyalin nicemleme gürültüsüne güç oranı, desibel olarak. Tam ölçek sinüste yaklaşık 6,02·b + 1,76 dB."
    },
    {
      "term": "Spektral sızıntı",
      "definition": "Kayda tam sayıda periyot sığmayan bir tonun enerjisinin komşu DFT kutularına yayılması; pencere ile azaltılır."
    },
    {
      "term": "Pencere (Hann)",
      "definition": "Kaydı kenarlarda yumuşakça sıfıra indiren ağırlık. Yan lobları hızla söndürür, ana lobu genişletir; adını meteorolog Julius von Hann'dan alır."
    },
    {
      "term": "Modülasyon indisi",
      "definition": "AM'de m: genliğin taşıyıcıya göre bağıl oynaması. FM'de β = Δf/fₘ: tepe evre sapması, radyan cinsinden."
    },
    {
      "term": "Carson kuralı",
      "definition": "FM sinyalinin bant genişliği için B ≈ 2(Δf + fₘ); gücün kabaca yüzde 98'ini kapsar."
    },
    {
      "term": "Kutup",
      "definition": "Süzgecin aktarım fonksiyonunda paydayı sıfırlayan z değeri. Bütün kutuplar birim çemberin içindeyse süzgeç kararlıdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her sekme bir lisans dersinin çekirdeğidir. <strong>İşaretler ve Sistemler</strong> dersinde Fourier serisi ve dönüşümü, evrişim ve örnekleme kuramı; <strong>Sayısal İşaret İşleme</strong>'de DFT, FFT, pencereler, z dönüşümü ve FIR/IIR süzgeç tasarımı; <strong>Haberleşme Sistemleri</strong>'nde AM, FM, dedektörler ve gürültü altında başarım işlenir. z dönüşümü, Laplace dönüşümünün ayrık kardeşidir: kutupların birim çemberin içinde olma koşulu, sürekli sistemlerde kutupların sol yarı düzlemde olma koşuluna karşılık gelir.",
      "Bir adım ötede Shannon'ın kanal kapasitesi bekler: gürültülü bir kanaldan saniyede en çok kaç bit geçebileceği, bant genişliği ve SNR ile belirlenir. Bugünkü Wi-Fi ve 4G/5G sistemleri yüzlerce taşıyıcıyı FFT ile aynı anda üretip çözer; ses ve görüntü sıkıştırma ise tayfın kulağın ve gözün fark etmediği kısmını atar. Hepsinin dili bu sayfadaki tayf ve süzgeç düşüncesidir."
    ],
    "topics": [
      "Fourier dönüşümü",
      "Örnekleme kuramı",
      "z dönüşümü",
      "FIR ve IIR süzgeç tasarımı",
      "Pencereler ve tayf kestirimi",
      "Analog ve sayısal modülasyon",
      "Kanal kapasitesi"
    ]
  },
  "quiz": [
    {
      "question": "8 Hz’de iki örnek arasında ne kadar süre var?",
      "answer": 2,
      "options": [
        "0,25 s",
        "8 s",
        "0,125 s",
        "0,5 s"
      ],
      "explanation": "Saniyeyi sekiz eşit aralığa bölersin."
    },
    {
      "question": "4 Hz ile bir saniye ölçülüyor. Başlangıç ve son dâhil kaç nokta var?",
      "answer": 2,
      "options": [
        "4 nokta",
        "3 nokta",
        "5 nokta",
        "8 nokta"
      ],
      "explanation": "Dört aralığın sol ucuna bir de son nokta eklenir."
    },
    {
      "question": "İki dalga kayıtlı her anda eşit. Hangisi yeni bilgi verir?",
      "answer": 1,
      "options": [
        "Noktaları büyütmek",
        "Ayrıldıkları anda ölçüm",
        "Ekseni uzatmak",
        "Çizgiyi kalınlaştırmak"
      ],
      "explanation": "Aynı veriyi yeniden çizmek ara değerleri belirlemez."
    }
  ],
  "next": [
    {
      "href": "fourier-ses.html",
      "title": "Fourier: Sesten Örneklere",
      "why": "Harmoniklerden ses kurup canlı dinle; tayfı kulakla duyduğunda bu sayfadaki çizgiler somutlaşır."
    },
    {
      "href": "bilgi-kurami-ve-sikistirma.html",
      "title": "Bilgi Kuramı ve Sıkıştırma: Entropi, Huffman, LZ ve Kanal Kapasitesi",
      "why": "Shannon'ın öteki büyük sorusu: bir mesaj kaç bitle yazılır, gürültülü bir kanaldan saniyede en çok kaç bit geçer?"
    },
    {
      "href": "alternatif-akim.html",
      "title": "Alternatif Akım: RLC Devresi, Fazörler ve Rezonans",
      "why": "Süzgeçlerin analog atası: RLC devresinde rezonans, kalite çarpanı Q ve fazörlerle frekans yanıtı."
    },
    {
      "href": "karmasik-sayilar.html",
      "title": "Karmaşık Sayılar: Düzlemde Döndürme ve Büyütme",
      "why": "e^(iω) neden bir döndürmedir, kutup neden birim çemberle karşılaştırılır: z düzleminin geometrisi buradan gelir."
    }
  ],
  "sources": [
    {
      "title": "James Cooley ve John Tukey · An Algorithm for the Machine Calculation of Complex Fourier Series (1965)",
      "url": "https://web.stanford.edu/class/cme324/classics/cooley-tukey.pdf",
      "note": "Ayrık Fourier dönüşümünü daha küçük dönüşümlere ayırarak hızlandıran özgün algoritma (İngilizce)."
    },
    {
      "title": "Wikipedia · Nyquist–Shannon sampling theorem",
      "url": "https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem",
      "note": "Teoremin ifadesi, örtüşme ve tarihçe: Whittaker 1915, Nyquist 1928, Kotelnikov 1933, Shannon 1949 (İngilizce)."
    },
    {
      "title": "Wikipedia · Cooley–Tukey FFT algorithm",
      "url": "https://en.wikipedia.org/wiki/Cooley%E2%80%93Tukey_FFT_algorithm",
      "note": "Radix-2 FFT'nin işleyişi, Gauss'un 1805 civarındaki çalışması, 1965 makalesi ve nükleer deneme bağlamı (İngilizce)."
    },
    {
      "title": "Wikipedia · Frequency modulation",
      "url": "https://en.wikipedia.org/wiki/Frequency_modulation",
      "note": "Bessel yan bantları, β ≈ 2,405'te taşıyıcı sıfırı, Carson kuralı ve Carson'ın 1922 makalesi (İngilizce)."
    },
    {
      "title": "Wikipedia · AM broadcasting",
      "url": "https://en.wikipedia.org/wiki/AM_broadcasting",
      "note": "Fessenden'in 1900 ve 1906 iletimleri, yalnız 1932 tarihli bir mektuba dayanan Noel yayını ve ITU bölgelerine göre orta dalga bandı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "4 Hz": {
      "at": 500,
      "question": "Bir saniye doldu. Başlangıçla birlikte kaç ortak ölçüm görüyorsun?",
      "description": "Beş sütunda da sarı nokta halkanın içinde. İki kalem bu arada sırasıyla bir ve üç tam salınım yaptı."
    },
    "8 Hz": {
      "at": 500,
      "question": "Bir saniyelik kayıtta hangi dört anda kalemler sıfırın karşı taraflarına düştü?",
      "description": "0,125, 0,375, 0,625 ve 0,875 saniyede işaretler ayrıldı. Beş eski kaydın tamamında hâlâ üst üsteler."
    }
  },
  "reading": {
    "question": "Aynı beş noktadan iki farklı dalga geçer mi?",
    "intro": "Kayıt cihazı saniyede dört kez ölçüyor. İlk saniyenin başını ve sonunu da sayarsan 0, 1, 0, −1, 0 dizisini görüyorsun. Bir kalem arada bir, öteki üç tam tur atmış olabilir mi?",
    "lens": "Önce sarı noktalar ile mercan halkaların çakıştığı anları say. Sonra iki eski ölçümün tam ortasına yeni bir ölçüm ekle. İki iz hangi anda ayrılıyor?",
    "takeaway": "Örnekler yalnız ölçüm anlarındaki değerleri verir. İki aday dalga bu anlarda aynıysa aynı kayıt üzerinde daha çok hesap yapmak onları ayıramaz. Yeni bir ölçüm veya bant sınırı gibi ek bilgi gerekir.",
    "practice": "İki dalgayı tek ölçümle ayır"
  }
};
