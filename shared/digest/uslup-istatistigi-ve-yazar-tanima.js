window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["uslup-istatistigi-ve-yazar-tanima"] = {
  "predict": "A metninin 1.646 sözcüğünde 16, B metninin 500 sözcüğünde 6 kullanım var. Seçtiğin ölçüde hangi metin önde olacak?",
  "transfer": {
    "prompt": "Bir yazar “ama” sözcüğünü 2.000 sözcükte 14 kez, öteki 800 sözcükte 8 kez kullanıyor. Bin sözcük başına sıklıklar nedir? Yeni bir metinde binde 10 bulmak imza atmaya yeter mi?",
    "answer": "İlk örnekte binde 7, ikincide binde 10 bulursun. Yeni metin bu ölçüde ikinci örnekle örtüşüyor. İki yazarın başka metinlerini, metin türünü ve başka sözcüklerin sıklığını incelemeden bu yakınlığın ne kadar ayırt edici olduğunu bilemezsin."
  },
  "slug": "uslup-istatistigi-ve-yazar-tanima",
  "title": "Üslup İstatistiği: Küçük Sözcüklerin Ele Verdiği Yazar",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki metinde aynı sözcüğü say. Ortak bir uzunluğa geçince sıralamanın nasıl değiştiğini gör. İmzasız bir metnin yazarını tahmin edip yöntemini sına.",
  "hook": "Bir yazıda “on” sözcüğünün altını 16 kez, ötekinde yalnız altı kez çizdin. İngilizcedeki bu sözcüğe satır satır okurken hangi yazıda daha sık rastlarsın? Karar vermeden önce iki metnin uzunluğuna bak.",
  "bigIdea": "<strong>Üslup istatistiği</strong> bir metinde tekrar eden dil tercihlerini ölçer. Metinleri ortak bir ölçekte karşılaştır, sonra aynı yazarın başka yazılarında bu izlerin ne kadar değiştiğini araştır. Yakınlık bir ipucu verir. İmzayı doğrulamak için bağımsız bir kaynak ara.",
  "story": [
    "Bir yazının “on” sözcüğünü kullandığı on altı yeri çizdin. Arkadaşın başka bir yazıda yalnız altı yer buldu. Yazıları değiş tokuş edince onun metninin çok daha kısa olduğunu gördün. Eşit uzunlukta parçalar okusaydın hangisinde daha çok çizgi beklerdin? Bu küçük soru, imzasız bir metnin kime benzediğini araştırırken kullanacağın ilk ölçüyü veriyor. Fizikçi ve meteorolog Thomas Corwin Mendenhall, 1887'de <em>Science</em> dergisinde “The Characteristic Curves of Composition” adlı makalesini yayımladı. Fikir İngiliz matematikçi Augustus De Morgan'ın 1851'deki bir önerisinden geliyordu: bir yazarın sözcüklerini harf sayısına göre sayıp bir tayf gibi çizersen, belki her yazarın kendine özgü bir eğrisi vardır. Mendenhall'ın saydığı İngiliz yazarların çoğunda en sık sözcük üç harfliydi; John Stuart Mill ise iki harfli sözcüklere daha sık başvuruyordu.",
    "Bacon'ın Shakespeare'in eserlerini yazdığına inanan Bostonlu Augustus Heminway, fikri büyük ölçekte sınamak için parayı ödedi. Mrs. Richard Mitchell ile Miss Amy C. Whitman harf sayısına göre işaretli bir sayaç makinesiyle aylarca çalıştı. Mendenhall 1901'de <em>Popular Science Monthly</em>'de sonucu yazdı: Shakespeare'in yaklaşık 400 000 sözcüğünde en sık uzunluk dört harfti, Bacon'ın yaklaşık 200 000 sözcüğünün eğrisi bundan belirgin biçimde ayrılıyordu. Ama Marlowe'un oyunları Shakespeare'le, Shakespeare'in kendi kendisiyle uyuştuğu kadar uyuşuyordu. Mendenhall'ın kendisi, yöntemin bir yazarı kanıtlayamayacağını, en fazla araştırmayı yönlendirebileceğini yazdı. 1904'te Robert E. Moritz aynı dergide itiraz etti: Goethe, Schiller, Goldsmith ve Dryden sayımlarında aynı türden yazılar, aynı yazarın farklı türdeki yazılarından birbirine daha çok benziyordu. Eğriyi asıl belirleyen yazar değil, yazının biçimiydi.",
    "İkinci büyük sahne Amerika'nın kuruluş yıllarıdır. <em>The Federalist</em>'in 85 yazısının ilki 27 Ekim 1787'de üç New York gazetesinde (<em>The Independent Journal</em>, <em>The New-York Packet</em>, <em>The Daily Advertiser</em>) çıktı. Hamilton'ın 1804'teki ölümünden sonra ortaya çıkan, onun bıraktığı bir liste yazıların yaklaşık üçte ikisini ona veriyordu; Madison 1818'deki Gideon baskısı için kendi listesini verdi. On iki yazı (49–58, 62, 63) iki listede çelişiyordu. Tarihçi Douglass Adair 1944'te bunların Madison'ın olduğunu savundu; istatistikçiler Frederick Mosteller ile David Wallace aynı soruyu sözcük sıklıkları ve Bayes çıkarımıyla ele aldı. <em>Time</em> dergisi çalışmayı 21 Eylül 1962'de duyurdu; makale 1963'te, kitap 1964'te çıktı ve sonuç tartışmalı yazıların hepsini Madison'a verdi. Bugün de bazı araştırmacılar yazıların bir kısmının ortak çalışma olabileceğini savunur.",
    "Yöntemin tarihi uyarılarla doludur. 1901'de bir araştırmacı, Fletcher'ın “'em” kısaltmasına düşkünlüğünü onun ortak oyunlardaki payını Massinger'ınkinden ayırmak için kullanmak istedi; ama yayıncının bütün “'em”leri “them”e açtığı bir Massinger baskısını saymıştı. 1960'larda A. Q. Morton'un yöntemi Pavlus'a atfedilen on dört mektup için altı yazar buldu; aynı yöntem Joyce'un <em>Ulysses</em>'ini beş ayrı kişiye böldü. 2013'teki ünlü “Robert Galbraith” olayında ise sıra tersti: bir ipucu alan <em>The Sunday Times</em>, kitabı Peter Millican ve Patrick Juola'nın yazılımlarıyla Rowling'in ve başka yazarların eserleriyle karşılaştırttı; kesin bilgiyi ise Rowling'in kendi doğrulaması verdi."
  ],
  "core": [
    {
      "heading": "Bir sözcüğü adil biçimde saymak",
      "body": "Bir metin boyunca “vergi” sözcüğünün peşine düşersen aynı konuyu işleyen iki yazarı birbirine benzetebilirsin. “Ve”, “bu” ya da İngilizcedeki “on” gibi sık kullanılan <strong>işlev sözcükleri</strong> farklı konularda da karşına çıkar. Kullanım alışkanlıklarını karşılaştırırken önce uzunluk farkını gider. A metninde “on” 16 kez geçiyor. Bu sayıyı 1.646’ya bölüp binle çarptığında yaklaşık 9,72 bulursun. Ondalık sonuç bir ortalamayı ifade eder. Her bin sözcüklük parçada aynı sayıda örnek bulmayı bekleme.",
      "formula": "f(w) = 1000 · sayı(w) / N",
      "formulaNote": "N metindeki toplam sözcük sayısı. Örneğin Hamilton’ın yazılarında 53.558 sözcükte 168 kez geçen “upon” için binde 3,14 bulursun."
    },
    {
      "heading": "Sinyal ile gürültü: Mendenhall'ın eğrisi",
      "body": "İki dağılımın ne kadar farklı olduğunu tek sayıyla ölçmenin yalın bir yolu <strong>toplam değişim uzaklığıdır</strong>: her harf sayısındaki payların farkını topla, ikiye böl. 0 aynı dağılım, 1 hiç örtüşmeyen iki dağılım demektir. Ama bir fark ancak gürültüden büyükse anlamlıdır. Gürültüyü ölçmek için aynı yazarın ardışık parçalarını birbiriyle karşılaştırırsın. Hamilton ile Madison arasındaki fark 0,024'tür; Hamilton'ın kendi 1000 sözcüklük grupları arasındaki ortalama fark 0,047. Yani bin sözcüklük bir parça, iki yazarı ayıracak kadar kararlı bir eğri vermez. Moritz'in 1904 itirazı da buraya oturur: yazının türü (bu sayfada bir de dili) yazar farkını kolayca boğar.",
      "formula": "TVD = ½ Σ<sub>k</sub> |p<sub>A</sub>(k) − p<sub>B</sub>(k)|",
      "formulaNote": "p(k): harf sayısı k olan sözcüklerin payı, k = 1 … 15 (15 ve üstü bir arada). Gürültü, grup boyu büyüdükçe kabaca 1/√boy gibi küçülür."
    },
    {
      "heading": "Kanıtı toplamak: Poisson olabilirlik oranı ve Bayes",
      "body": "Mosteller ile Wallace'ın temel fikri şudur: her yazar için bir sözcüğün sözcük başına oranı λ'yı bilinen yazılardan kestir; sonra tartışmalı yazıdaki sayıyı “Madison yazsaydı bu sayıyı görmek ne kadar olası, Hamilton yazsaydı ne kadar?” diye tart. Sayfa bunu sadeleştirilmiş bir Poisson modeliyle yapar: sözcük x kez geçmişse katkı aşağıdaki formüldür; katkılar log ölçeğinde toplanır. <strong>Bayes kuralı</strong> bu toplamı önsel bahse ekler: sonsal bahis = önsel bahis × olabilirlik oranı. Modelin zayıf yeri, sözcüklerin birbirinden bağımsız geçtiği varsayımıdır. Gerçekte “upon” seven bir paragraf onu art arda kullanır; bu yüzden toplam kanıt şişer ve 10⁷ : 1 gibi bahisler gerçek bir olasılık gibi değil, büyük olasılıkla abartılmış bir ölçü gibi okunmalıdır.",
      "formula": "log₁₀ LR = Σ<sub>w</sub> [x<sub>w</sub> ln(λ<sub>M</sub>/λ<sub>H</sub>) − n(λ<sub>M</sub> − λ<sub>H</sub>)] / ln 10",
      "formulaNote": "n yazının sözcük sayısı, λ = (sayı + 0,5) / sözcük sayısı; yarım sayı, sıfır sayımda sonsuz kanıtı önler. + işareti Madison lehine."
    },
    {
      "heading": "Burrows Delta: sık sözcüklerin z puanları",
      "body": "John Burrows'un Delta'sı tek tek belirteç sözcükler seçmek yerine en sık N sözcüğün hepsini birden kullanır. Her sözcüğün göreli sıklığı, eğitim belgelerinin ortalaması ve standart sapmasıyla <strong>z puanına</strong> çevrilir; böylece “the” gibi çok sık sözcükle “upon” gibi seyrek sözcük aynı ölçeğe gelir. Her yazarın profili kendi belgelerindeki z puanlarının ortalamasıdır. Sınanan metin, z vektörü en yakın olan yazara verilir. Burrows mutlak farkların ortalamasını alır; Argamon'un sürümü karelerin ortalamasını, Kosinüs Delta ise iki vektör arasındaki açıyı ölçer, yani boydan bağımsızdır. Hangisinin daha iyi olduğu derleme ve ayara göre değişir: sayfada N = 100 ile Federalist'te Argamon 100 %, Burrows 95,6 %, Kosinüs 91,1 % verir; Türkçe sözcüklerde ise Burrows 57,1 %'te kalır, Kosinüs 81,0 %, Argamon 95,2 % verir.",
      "formula": "Δ = (1/N) Σ<sub>i</sub> |z<sub>i</sub>(metin) − z<sub>i</sub>(yazar)|,  z = (f − μ) / σ",
      "formulaNote": "μ ve σ eğitim belgelerinin ortalaması ve örneklem standart sapması (n − 1 ile). En küçük Δ kazanır."
    },
    {
      "heading": "Yöntemi imzası bilinen metinde sına",
      "body": "Bir yazının imzasını gizle. O yazıyı ve ondan alınan parçaları eğitim kümesinden çıkar. Kalan örneklerle tahmin yapıp imzayı aç. Bunu sırayla her yazıya uygularsan <strong>birini dışarıda bırakma</strong> sınaması yapmış olursun. 45 yazının 31’i Hamilton’ınsa hepsine Hamilton demek bile %68,9 başarı getirir. Bu, çoğunluğu seçen basit bir yöntemin başarısıdır. Daha karmaşık yöntem bu eşiği ne kadar geçiyor? Hangi metinlerde yanılıyor? Gerçek yazar adaylar arasında yoksa en yakın eşleşme ne anlatır?",
      "formula": "doğruluk = doğru atanan / sınanan;  şans = en kalabalık sınıfın payı",
      "formulaNote": "Doğruluğu yorumlamak için hangi yazıları sınadığını ve hangi basit kuralla karşılaştırdığını belirt."
    }
  ],
  "lab": {
    "intro": "<a href='#imzasiz-parca-atolyesi'>Bir musiki gecesini kim anlatıyor?</a> Önce imzasız parçadan bir dil ipucu seç ve tahminini kaydet. Sonra modelin seçtiği adayı kaynak kaydıyla karşılaştır. Sözcük uzunluğu, Federalist ve Bayes, Burrows Delta ve Türkçe kör atama bölümlerinde tek seferde bir ayarı değiştir. Doğrulama bölümünde sonuçları, en çok yazısı olan adayı sürekli seçseydin elde edeceğin başarıyla karşılaştır.",
    "experiments": [
      {
        "title": "Gürültü mü, yazar mı?",
        "predict": "Hamilton ile Madison arasındaki farkı, yalnız Hamilton’ın yazılarından iki parça seçince de görebilir misin?",
        "do": "Sözcük uzunluğu bölümünde A için Hamilton, B için Madison seç. A’nın ardışık grup boyunu 1.000’den 250’ye indir, ardından 5.000’e çıkar. İki yazarın eğrilerini değiştirmeden hangi değer değişiyor?",
        "observe": "A ile B arasındaki fark 0,024. A’nın kendi grupları arasındaki fark 1.000 sözcükte 0,047. Parçalar kısalınca 0,112’ye çıkıyor, uzayınca 0,026’ya iniyor.",
        "explain": "Kısa parçalar aynı yazarın metninde bile birbirinden çok uzak görünebilir. İki yazarın farkını yorumlarken aynı yazardan aldığın parçaların ne kadar değiştiğini de ölç."
      },
      {
        "title": "Kanıt ve aşırı güven",
        "predict": "Yedi belirteç sözcük bir yazıyı on milyona bir bahisle Madison'a veriyorsa, bilinen yazılarda model hiç yanılmaz mı? Önseli 1000'e bir Hamilton lehine çekersen sonuç değişir mi?",
        "do": "02 · Federalist ve Bayes sekmesinde varsayılanla (No. 49, upon … by yedi sözcük, önsel 1 : 1) başla. Sonra <strong>Önsel bahis Madison : Hamilton</strong>'ı en sola (1 : 1000) çek. <strong>Sınanan yazı</strong>'dan Hamilton grubundaki No. 25'i seç. Son olarak <strong>Yalnız sık işlev sözcükleri</strong>'ne bas.",
        "observe": "49. yazı için toplam kanıt +6,88. Başlangıç oranı Hamilton lehine 1.000’e 1 olsa bile model Madison lehine yaklaşık 7.596’ya 1 sonucunu veriyor. İmzası bilinen 45 yazıdan 44’ünü doğru seçiyor. Yanıldığı 25. yazı Hamilton’a ait. Tartışmalı yazıların on ikisinde de Madison’ı seçiyor. Yalnız sık işlev sözcüklerini kullandığında 55. yazıyı Hamilton’a atıyor ve bilinen metinlerde doğru sayısı 43’e iniyor.",
        "explain": "Poisson modeli her sözcüğü bağımsız bir kanıt sayar; gerçek metinde geçişler kümelenir, bu yüzden bahisler abartılır. Bilinen bir yazının 190 kat güvenle yanlış atanması bunun ölçüsüdür. Büyük bir kanıt güçlü bir önseli yenebilir, ama “kaç kat” sayısını gerçek bir olasılık gibi okumak yanlıştır. Sonucu asıl taşıyan “upon” gibi birkaç belirteçtir; sözcük seçimi değişince en zayıf yazı taraf değiştirir."
      },
      {
        "title": "Delta ne kadar kararlı, metin ne kadar uzun olmalı?",
        "predict": "En sık sözcük sayısını 100'den 500'e çıkarmak doğruluğu artırır mı? Yazıları 250 sözcüklük parçalara bölersen ne olur?",
        "do": "03 · Burrows Delta sekmesinde varsayılanla (N 100, Burrows Delta, bütün yazı, Hamilton ve Madison) başla ve <strong>Duyarlılık: sözcük sayısı N ile doğruluk</strong> eğrisinin dolmasını bekle. <strong>En sık sözcük sayısı N</strong>'yi 10'a, sonra 500'e çek. N'yi 100'e geri getirip <strong>Uzaklık</strong>'ı Argamon (karesel) yap. Sonra 05 · Doğrulama ve sınırlar sekmesine geç.",
        "observe": "Varsayılanda <strong>Bilinen yazılarda doğru atama</strong> 95,6 % (43 / 45; yanlışlar No. 10 ve 38, ikisi de Madison'ın; şans düzeyi 68,9 %), <strong>Tartışmalı 12 yazıdan Madison'a giden</strong> 11 / 12 (No. 55 Hamilton'a, pay 0,049). Eğri en yüksek 95,6 %'yı N = 50 ve 100'de verir; N 10'da 84,4 % ve 8 / 12, N 500'de 86,7 % ve 12 / 12. Argamon'da doğruluk 100,0 % olur ama tartışmalılar yine 11 / 12. 05 sekmesinin tablosunda: 250 sözcükte 80,6 % (279 / 346), 500'de 86,5 %, 1000'de 92,4 %, 2000'de 88,9 % (16 / 18), bütün yazıda 95,6 %.",
        "explain": "Çok az sözcük az bilgi taşır, çok fazlası konu sözcüklerini ve gürültüyü içeri alır; doğruluk ortalarda en yüksektir. Sonuç N'ye ve uzaklığa duyarlıdır: tek bir ayarla “kanıtlandı” denmez, tek tek yazıların ataması ayardan ayara değişir. Kısa metinde sık sözcüklerin oranları gürültülenir. Ama eğri her adımda düzgün değildir: 2000 sözcükte doğruluk 1000'dekinin altına iner. Orada yalnız 18 parça sınanır (her yanlış 5,6 puan eder) ve 2000 sözcükten uzun yazılar az olduğu için sınanan yazılar da başkadır; bu düşüş bir yasa değil, büyük olasılıkla küçük örneklemin oynaklığıdır."
      },
      {
        "title": "Türkçede sözcük mü, ek mi?",
        "predict": "Türkçede “of”, “by” gibi işleri ekler görür. Sözcük yerine sözcüklerin son üç harfini saymak yazarları daha iyi ayırır mı? Aday listesinde olmayan bir yazarın metnine yöntem ne der?",
        "do": "04 · Türkçe kör atama sekmesinde önce oyunu oyna: Tur 1'in dört parçası için <strong>Senin tahminin</strong>'i seç ve <strong>Yanıtları göster</strong>'e bas. Sonra ayarlarda <strong>Uzaklık</strong>'ı Burrows Delta yap; ardından <strong>Birim</strong>'i Son üç harf (ek izi) seç; en son Birim'i Sözcük, Uzaklık'ı Kosinüs Delta yapıp <strong>Eğitim ve sınama belgesi</strong>'ni 150 sözcüklük parçalar seç. Sonra <strong>Sıfırla</strong>'ya bas, <strong>Tur numarası</strong>'na 7 yazıp <strong>Yanıtları göster</strong>'e bas: bu turda aday dışı bir yazar var.",
        "observe": "Tur 1'de yöntem 3 / 4 bilir: Ahmet Haşim'in parçasını (Süleyman Nazif'in Mezarı) Ziya Paşa'ya verir. Varsayılanda <strong>Bilinen metinlerde doğru atama</strong> 81,0 % (17 / 21; şans 47,6 %); Ahmet Rasim Ziya Paşa'ya, takma adlı ya da imzasız hikâyelerin 4 / 5'i Ömer Seyfettin'e gider. Sözcük + Burrows'ta 57,1 %: Ömer Seyfettin'in 10 metninden 9'u Ahmet Haşim'e gider. Son üç harf + Burrows 100,0 % (21 / 21) verir. 150 sözcüklük parçalarda sözcük + Kosinüs 56,7 %'dir, şans düzeyinin (68,7 %) altında. Tur 7'nin 2. parçası Ahmet Rasim'in; varsayılan ayarla yöntem onu Ahmet Haşim'e verir.",
        "explain": "Eklemeli dilde ekler sözcük sayımında görünmez, harf birimlerinde görünür; ama harf birimleri yazımı da sayar: Ahmet Haşim'in üç yazısı taranmış bir baskıdan, altısı baskısı belirtilmemiş kaynaklardan gelir; yöntem yazarı değil yayına hazırlayanı yakalıyor olabilir. Kısa parçalarda şansın altına inmenin nedenini sayfa kanıtlamaz; olası bir açıklama: kısa bir parçada en sık 100 sözcüğün çoğu hiç geçmez, z puanları bir “yokluk” desenine döner ve bu desen, ortalamanın altındaki Ahmet Haşim profiline yakın düşebilir. Küçük, dengesiz derlemde tek sayıya güvenilmez; yöntem “hiçbiri” de diyemez."
      }
    ]
  },
  "wow": [
    {
      "title": "Sıfırın ağırlığı",
      "body": "Bir yazarın dilinde sık geçen bir sözcüğün kısa bir notta bulunmaması olağan olabilir. Aynı sözcüğün uzun bir kitap boyunca bir kez bile karşına çıkmaması çok daha şaşırtıcı olur. Sıfırı yorumlarken de metnin uzunluğu önemlidir."
    },
    {
      "title": "Ulysses'i beş kişiye bölen yöntem",
      "body": "1960'larda A. Q. Morton'un bilgisayarlı çözümlemesi Pavlus'a atfedilen on dört mektubu altı ayrı yazara dağıttı. Aynı yöntem James Joyce'un <em>Ulysses</em>'ine uygulanınca romanın beş ayrı kişi tarafından yazıldığını söyledi. Yazarı belli bir romanı bölmek, sınanan şeyin aslında yöntemin kendisi olduğunu gösterdi."
    },
    {
      "title": "Bir sayfa baskı yüzünden çöken çalışma",
      "body": "1901'de Fletcher ile Massinger'ın ortak oyunlarını ayırmak için Fletcher'ın “'em” sevgisi kullanıldı. Ama sayılan Massinger baskısında editör bütün “'em”leri “them”e açmıştı. Üslup istatistiği yazarın elini değil, elindeki baskıyı sayar."
    }
  ],
  "worked": {
    "title": "49. yazıda hiç geçmeyen bir sözcük nasıl kanıt olur?",
    "prompt": "Federalist’in 49. yazısında 1.646 sözcük var. “Upon” hiç geçmiyor, “whilst” bir kez, “on” 16 kez geçiyor. Hamilton’ın 53.558 sözcüğünde bu üç sayım sırasıyla 168, 0 ve 177. Madison’ın 38.764 sözcüğünde 7, 12 ve 295. Başta Hamilton’ı bin kat daha olası bulsan bu üç ipucu fikrini değiştirebilir mi?",
    "steps": [
      "Her eğitim sayımına 0,5 ekleyip ilgili metnin uzunluğuna böl. Bu düzeltme, eğitimde hiç geçmeyen “whilst” yüzünden Hamilton’ın olasılığını sıfıra indirmeyi önler. Bin sözcükte beklenen “upon” sayısı Hamilton için 3,146, Madison için 0,193 olur.",
      "1.646 sözcükte Hamilton için ortalama 5,18, Madison için 0,32 “upon” beklersin. Poisson modelinde sıfır gözlemin logaritmik katkısı (5,18 − 0,32) ÷ ln 10 ≈ +2,11 çıkar. Hiç örnek görmemek Madison varsayımı altında daha beklenir.",
      "“On” için düzeltilmiş binde sıklıklar Madison’da 7,623, Hamilton’da 3,314. Katkı yaklaşık [16 × ln(7,623/3,314) − 1,646 × (7,623 − 3,314)] ÷ ln 10 = +2,71. “Whilst” için aynı hesabı tek gözlemle yaptığında yaklaşık +1,31 eklenir.",
      "Üç sözcüğün katkısı +6,13 log₁₀ birimidir. Madison için 1’e 1.000 önsel, bu ölçekte −3 demektir. Üç sözcükten sonra sonsal bahis 10³·¹³ ≈ 1.350’ye 1 olur. Yedi sözcük kullanıldığında katkı +6,88’e, aynı önselle sonsal bahis de yaklaşık 7.596’ya 1’e çıkar.",
      "Federalist ve Bayes bölümünde 49. yazıyı aç. Sadece bu üç sözcüğü seçip başlangıç oranını Madison için 1’e 1.000 yap. Ardından yedi belirteci birlikte kullan. Son olarak yazarı bilinen 25. yazıda modelin hangi adaya yöneldiğini denetle."
    ],
    "result": "Üç sözcük Madison lehine toplam +6,13 log₁₀ birimi verir. Hamilton lehine 1.000’e 1 önseli çıkarınca Madison lehine yaklaşık 1.350’ye 1 kalır. Ekrandaki yaklaşık 7.596’ya 1 ise yedi sözcüğün hepsiyle hesaplanır. No. 25’teki yanlış sınıflama, büyük bir oranın bile yazarlığı kesinleştirmediğini gösterir."
  },
  "misconceptions": [
    {
      "myth": "Bir sözcük A metninde daha çok geçiyorsa A’nın yazarı o sözcüğü daha sık kullanır.",
      "truth": "Daha uzun bir yazıda daha çok örnek bulabilirsin. Önce sözcük sayısını ortak bir ölçeğe getir. Ardından aynı yazarların başka yazılarına da bak. Tek bir metindeki sıklık konuya, döneme ve türe bağlı olabilir."
    },
    {
      "myth": "Model 190 kat güvenle söylüyorsa yanılma olasılığı yaklaşık 1/190'dır.",
      "truth": "Bu ancak model doğruysa geçerlidir. Sözcükleri bağımsız sayan Poisson modeli kanıtı abartır: sayfada bilinen Hamilton yazısı No. 25, tam bu güvenle Madison'a atanır. Güven, modelin bilinen metinlerdeki başarısıyla ayarlanmadan olasılık gibi okunmaz."
    },
    {
      "myth": "Yöntem bir yazar seçtiyse gerçek yazar adaylardan biridir.",
      "truth": "Delta ve benzerleri kapalı bir listeden her zaman en yakın adayı seçer. Sayfada Ahmet Rasim'in yazısı aday değildir, yöntem onu yine de Ziya Paşa'ya ya da ayara göre başka birine verir. “Hiçbiri” için ayrı eşikler ve doğrulama yöntemleri gerekir."
    },
    {
      "myth": "95 % doğruluk her yazının 95 % olasılıkla doğru atandığı demektir.",
      "truth": "95,6 % bilinen 45 yazının ortalamasıdır ve şans düzeyi zaten 68,9 %'dur. Kenarda duran yazılar (No. 55 gibi) ayar değişince taraf değiştirir; yazı başına güven, payın büyüklüğüne ve ayarlara göre ayrıca değerlendirilmelidir."
    }
  ],
  "glossary": [
    {
      "term": "Stilometri (üslup istatistiği)",
      "definition": "Yazı üslubunun ölçülebilir özelliklerini (sözcük sıklıkları, uzunluklar, harf dizileri) sayıp karşılaştırarak yazar, dönem ya da tür hakkında çıkarım yapma yöntemi."
    },
    {
      "term": "İşlev sözcüğü",
      "definition": "Anlamdan çok dil bilgisi işi gören, her metinde sık geçen sözcük: the, of, upon; Türkçede bir, ve, bu, gibi."
    },
    {
      "term": "Göreli sıklık",
      "definition": "Bir birimin sayısının metindeki toplam birim sayısına bölünmesi; uzunlukları farklı metinleri karşılaştırılabilir kılar."
    },
    {
      "term": "Toplam değişim uzaklığı",
      "definition": "İki olasılık dağılımının paylarındaki farkların yarı toplamı; 0 aynı, 1 hiç örtüşmeyen dağılım."
    },
    {
      "term": "Olabilirlik oranı",
      "definition": "Gözlenen verinin bir varsayım altında, öteki varsayım altındakine göre kaç kat daha olası olduğu; Bayes kuralında önsel bahsi sonsal bahse çeviren çarpan."
    },
    {
      "term": "z puanı",
      "definition": "Bir değerin ortalamadan kaç standart sapma uzakta olduğu, z = (f − μ)/σ; farklı ölçekteki sıklıkları aynı birime getirir."
    },
    {
      "term": "Burrows Delta",
      "definition": "En sık N sözcüğün z puanlarında sınanan metin ile yazar profili arasındaki mutlak farkların ortalaması; en küçük olan aday seçilir."
    },
    {
      "term": "Bir metni dışarıda bırakma",
      "definition": "Her bilinen metni, kendisi (ve bütün parçaları) eğitimden çıkarılmış bir modelle sınayan doğrulama; yöntemin başarısını abartmadan ölçer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her adımın üniversitede bir ders karşılığı var. Poisson modeli ve Bayes kuralı <strong>Olasılık ve İstatistik</strong> derslerinin konusudur; sözcük sayılarının Poisson'dan daha oynak olduğunu hesaba katan negatif binom dağılımı ve hiyerarşik modeller <strong>Bayesçi İstatistik</strong>'te gelir. Delta, aslında en yakın merkez sınıflandırıcısıdır: <strong>Makine Öğrenmesi</strong> dersinde aynı problem k-en yakın komşu, destek vektör makinesi ve lojistik regresyonla çözülür ve bir metni dışarıda bırakma, çapraz doğrulamanın özel bir halidir. z puanı, standart sapma ve şans düzeyi ise <strong>İstatistiksel Çıkarım</strong>'ın temel araçlarıdır.",
      "Dilbilim ve edebiyat tarafında aynı sorular <strong>Derlem Dilbilimi</strong> ve <strong>Sayısal Beşerî Bilimler</strong> derslerinde sorulur: hangi baskı sayılıyor, türün ve dönemin etkisi nasıl ayrılır, eklemeli dillerde birim ne olmalı (sözcük, biçimbirim, harf n-gramı)? Bugünkü araştırmalar dil modellerinin gömülü vektörlerini de dener; Federalist yeniden ele alındığında küçük, yorumlanabilir istatistik modellerin hâlâ güçlü kaldığı rapor edilmektedir. Etik soru da derslerin parçasıdır: takma adla yazanların kimliğini açabilen bir yöntemi ne zaman kullanmak meşrudur?"
    ],
    "topics": [
      "Bayes çıkarımı",
      "Poisson ve negatif binom dağılımı",
      "Sınıflandırma ve çapraz doğrulama",
      "Vektör uzayı modelleri",
      "Derlem dilbilimi",
      "Biçimbirim çözümlemesi",
      "Sayısal beşerî bilimler",
      "Metin eleştirisi ve baskı tarihi"
    ]
  },
  "quiz": [
    {
      "question": "Poisson modelinde bir yazının log₁₀ olabilirlik oranı, sözcük oranları aynı kalırken yazı iki kat uzun olsaydı yaklaşık nasıl değişirdi?",
      "options": [
        "Değişmezdi",
        "Yaklaşık iki katına çıkardı",
        "Yaklaşık √2 katına çıkardı",
        "Yarıya inerdi"
      ],
      "answer": 1,
      "explanation": "Formüldeki iki terim de x ve n ile doğrusaldır; aynı oranlarla sayılar ikiye katlanınca log oran da ikiye katlanır, yani bahis karesini alır. Kanıtın metin uzunluğuyla bu hızla büyümesi, bağımsızlık varsayımının bedelidir: gerçekte kümelenen sözcükler bu kadar bilgi taşımaz ve No. 25 gibi aşırı güvenli yanlışlar ortaya çıkar."
    },
    {
      "question": "500 sözcüklük bir yazıda “ve” altı kez geçiyor. Yazının aynısını sonuna ekledin. Hangi değer değişmeden kalır?",
      "options": [
        "Ham kullanım sayısı",
        "Bin sözcük başına kullanım",
        "Metnin uzunluğu"
      ],
      "answer": 1,
      "explanation": "Altı kullanım 12’ye, 500 sözcük 1.000’e çıkar. Oran iki kez sayımdan önce de sonra da binde 12. Kopya sana yazardan bağımsız bir ikinci örnek sağlamaz."
    },
    {
      "question": "Hamilton ile Madison'ın sözcük uzunluğu eğrileri arasındaki fark 0,024, Hamilton'ın kendi 1000 sözcüklük grupları arasındaki ortalama fark 0,047. En doğru sonuç hangisi?",
      "options": [
        "İki yazar çok farklı yazıyor",
        "Bin sözcüklük bir parçanın eğrisi bu iki yazarı ayırt edemez",
        "Hamilton'ın üslubu tutarsızdır, metinleri başkası yazmış",
        "Fark küçük olduğu için tartışmalı yazılar ortak yazılmıştır"
      ],
      "answer": 1,
      "explanation": "İki yazar arasındaki fark, aynı yazarın parçaları arasındaki doğal dalgalanmadan küçükse ölçü bu sınamada yazarı ayırmaz. Grup boyu büyüdükçe gürültü azalır (5000 sözcükte 0,026), ama sinyal de küçüktür; Mendenhall'ın yöntemi bu yüzden Federalist sorusunda işe yaramaz."
    }
  ],
  "next": [
    {
      "href": "zipf-yasasi-ve-dil-istatistigi.html",
      "title": "Zipf Yasası ve Dil İstatistiği: Sıklık, Sıra, Heaps ve Maymun Metni",
      "why": "Sık sözcüklerin neden bu kadar sık olduğu: sıklık–sıra yasası, Heaps yasası ve sözcük uzunluğu, aynı Ziya Paşa ve Ömer Seyfettin metinleriyle."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Federalist sekmesindeki önsel, olabilirlik ve sonsalın kendisi: tanı testi, koşullu olasılık ve beta–binom ile ardışık güncelleme."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "“Yöntem şanstan iyi mi?” sorusunun istatistik dili: örnekleme dağılımı, hata türleri ve küçük örneklemin gücü."
    },
    {
      "href": "anlati-yapisi-ve-edebiyat-cozumlemesi.html",
      "title": "Anlatı Yapısı: Aristoteles, Propp ve Genette ile Metin Çözümleme",
      "why": "Sayının bittiği yer: kamu malı metinlerde olay örgüsünü, masalın işlevlerini, anlatı sırasını ve anlatıcıyı çözümle."
    }
  ],
  "sources": [
    {
      "title": "Vikikaynak · Mendenhall, A Mechanical Solution of a Literary Problem (Popular Science Monthly, Aralık 1901)",
      "url": "https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_60/December_1901/A_Mechanical_Solution_of_a_Literary_Problem",
      "note": "Özgün makale (kamu malı, İngilizce): 1887 yöntemi, Heminway'in desteği, sayaç makinesi, Shakespeare, Bacon ve Marlowe eğrileri."
    },
    {
      "title": "Vikikaynak · Moritz, On the Significance of Characteristic Curves of Composition (Popular Science Monthly, Haziran 1904)",
      "url": "https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_65/June_1904/On_the_Significance_of_Characteristic_Curves_of_Composition",
      "note": "Mendenhall'a ilk büyük itiraz: eğriyi yazardan çok yazının biçimi belirler (kamu malı, İngilizce)."
    },
    {
      "title": "Wikipedia · The Federalist Papers",
      "url": "https://en.wikipedia.org/wiki/The_Federalist_Papers",
      "note": "Yayın tarihleri, Hamilton ve Madison'ın listeleri, tartışmalı on iki yazı, Adair 1944 ve Mosteller–Wallace (İngilizce)."
    },
    {
      "title": "Wikipedia · Stylometry",
      "url": "https://en.wikipedia.org/wiki/Stylometry",
      "note": "Lutosławski'den Morton'a yöntemin tarihi, 1901 “'em” örneği, karşıt stilometri ve mahremiyet sorunu (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Metindeki kullanım": {
      "at": 500,
      "question": "Bölmelerin sayısı her iki metindeki nokta sayısıyla nasıl eşleşiyor?",
      "description": "A’da sekizer noktadan iki sıra, B’de altı nokta var. Şeritlerde de 16 ve 6 bölme dolu."
    },
    "Bin sözcük başına": {
      "at": 500,
      "question": "B metnindeki altı kullanımı bine ölçeklerken neden ikiyle çarpıyorsun?",
      "description": "Noktalar henüz ham sayıları gösteriyor. A’nın hesabında 1.646, B’ninkinde 500 sözcüğe bölüyorsun."
    }
  }
};
