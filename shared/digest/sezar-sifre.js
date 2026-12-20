window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sezar-sifre"] = {
  "slug": "sezar-sifre",
  "title": "Sezar: Harflerin Saklayamadığı İz",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 28,
  "tagline": "Birbirinin komşusu iki harf, biri Z’yi geçince de komşu kalır mı? Y ve Z’yi aynı sayıda adım ilerlet.",
  "hook": "Birbirinin komşusu iki harf, biri Z’yi geçince de komşu kalır mı? Y ve Z harflerini iki ayrı taşın üzerine yazıp bir alfabe halkasına koydun. Her hamlede iki taşı da aynı sayıda ileri götürüyorsun. İçlerinden biri A’ya varınca taşlar birbirinden uzaklaşacak mı?",
  "predict": "Y’den üç adım ve beş adım ileri gidince vardığın iki harfin arasında kaç adım olacak?",
  "transfer": {
    "prompt": "Aynı halkada iki taşı da 26 adım ilerletirsen ne görürsün?",
    "answer": "Her taş tam bir tur atarak başladığı harfe gelir. Örneğin Y için 24 + 26 = 50. Bir tam turu çıkarınca yine 24 kalır."
  },
  "bigIdea": "Sezar kaydırmasında alfabedeki her harf aynı sayıda adım ilerler. Z’den sonra A gelir. Harfin numarasını bulmak için başlangıç numarasıyla adım sayısını toplayıp 26’ya bölümünden kalanı alırsın.",
  "story": [
    "Suetonius, <em>Julius Caesar'ın Yaşamı</em> adlı metninin 56.6 bölümünde Caesar'ın özel yazışmalarındaki gizli içerik için harfleri değiştirdiğini anlatır; A ile D arasındaki üç basamaklık ilişkiyi tarif eder. Bu, yönteme ilişkin antik bir tanıklıktır; Caesar'ın şifrelemeyi icat ettiğinin kanıtı değildir. Buradaki 26 harfli A–Z ve 29 harfli Türkçe modeller ise tarihsel Roma alfabesinin birebir canlandırması değil, açıkça seçilmiş eğitim alfabeleridir.",
    "A’dan Z’ye harfleri bir kâğıt şeride yaz. Y’ye bir ataş tak ve ataşı üç harf sağa kaydırmayı dene. Şeridin kenarında durdun. Şimdi kenarları birleştirip bir halka yap. Ataşın önünde yine yol var. Z’nin yanına A’yı getiren bu küçük değişiklik, her harfe aynı kuralı uygulamana olanak veriyor.",
    "Alfabe seçimi küçük bir ayrıntı değildir. TÜBİTAK BİLGEM'in 2023 Bilbul soruları Türkçe harfleri 0…28 ile eşler: I'nın indisi 10, İ'nin indisi 11'dir. Bir program bu ikisini baştan birleştirirse sonraki kusursuz şifre çözümü kaybolan ayrımı geri getiremez. Matematiksel dönüşümün doğruluğu, veriyi hazırlarken hangi bilgiyi koruduğuna da bağlıdır."
  ],
  "core": [
    {
      "heading": "Adımları aralarda say",
      "body": "Y’den başlayıp üç adım ilerle. İlk adımda Z’ye geçersin. İkinci adımda alfabenin başına gelip A’yı bulursun. Üçüncü adım seni B’ye taşır. Başladığın Y’yi de sayarsan bir adım eksik gidersin.",
      "formula": "C ≡ P + k (mod m)<br>P ≡ C − k (mod m)",
      "formulaNote": "P düz, C şifreli harfin indisi; k anahtar. Sonuç temsilcisi 0…m−1 aralığında seçilir; örneğin −3 mod 26 = 23.",
      "more": "Y’den A’ya kaç adım var?",
      "further": [
        "A’ya 0, B’ye 1, böylece Z’ye 25 numarasını ver. Y’nin numarası 24. İki adım sonra hesap 26’yı gösterse de halkada yalnızca 26 yer var. Bir turu çıkarınca geriye 0, yani A kalıyor. Bu hesabı <strong>modüler aritmetik</strong> ile ifade ederiz. Ters yönde de aynı halka iş görür. A’dan bir adım geri gidersen −1’e bir tur ekleyip 25’i, yani Z’yi bulursun."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Harfleri numarala",
      "body": "A’ya 0 verdiğinde Z’ye 25 düşer. Y’nin numarası 24’tür. Buna üç ekleyince 27 bulursun. Her 26 adım tam bir tur olduğundan 27 ile 1 aynı yere denk gelir. Bir numaralı harf B’dir.",
      "formula": "D<sub>k</sub>(E<sub>k</sub>(P)) = P",
      "formulaNote": "E şifreleme, D çözme; eşitlik aynı alfabe ve hazırlanmış metin içindir. Korunan işaretli kümelere sadeleştirme de uygulanmaz. Özgün kod noktaları veya silinmiş Türkçe ayrımları geri kurulmuş sayılmaz.",
      "more": "Geri dönmek hangi metne dönmektir?",
      "further": [
        "Sabit kaydırmada iki farklı alfabe harfi aynı çıktıya gidemez: P₁+k ≡ P₂+k ise P₁ ≡ P₂ olur. Bu birebir yeniden düzenleme bir <strong>permütasyondur</strong>. Sayfa önce Unicode NFC hazırlaması yapar; ayrı kalan birleştirici işaretli kümeleri tek parça korur ve alfabe harfi saymaz. Örneğin B ile ayrı kod noktasındaki aksan birlikte korunur. Ters işlem hazırlanmış metni geri verir. Türkçe harfleri sadeleştir seçimi ise I ve İ'yi aynı I yapar: bu çoktan-bire hazırlama tersinir değildir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki başlangıcı birlikte izle",
      "body": "Biri Y’den, öteki Z’den yola çıkan iki taş birer adım atınca Z ve A’ya varır. Sayılarını düz bir çizgide görürsen 25 ve 0 birbirinden uzak durur. Oysa halkadaki bir sonraki konum hâlâ hemen önündedir.",
      "formula": "k ≡ C − P (mod m)<br>E<sub>b</sub>(E<sub>a</sub>(P)) = E<sub>(a+b) mod m</sub>(P)",
      "formulaNote": "İki kez kaydırmak bu aileyi büyütmez: aynı alfabe üzerinde tek bir toplam kaydırmaya eşittir.",
      "more": "Uzun mesaj, aynı sayıda anahtar",
      "further": [
        "k ile k+m aynı dönüşümdür. Dolayısıyla m harfli bu ailede m farklı kaydırma bulunur; bunlardan k=0 özdeşliktir. Mesaj uzayınca bu sayı büyümez. Bütün anahtarları denemek bütün adayları verir, fakat hangisinin amaçlanan metin olduğunu kendi başına söylemez. Bir düz harfin hangi şifreli harfe karşılık geldiğini gerçekten biliyorsan anahtarın kalan sınıfını doğrudan bulursun; tahmin edilen bir sözcük ise yalnız koşullu ipucudur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Harfler değişir, çakışma olasılığı kalır",
      "body": "N alfabe harfi içeren belirli bir metinden iki farklı konumu eşit olasılıkla seç. i harfi fᵢ kez geçiyorsa, o harfi taşıyan sıralı konum çiftleri fᵢ(fᵢ−1) tanedir; bütün farklı sıralı çiftler N(N−1)'dir. Bölümleri <strong>çakışma oranını</strong> (IC) verir. Kaydırma fᵢ sayılarını yalnız başka harflere taşır, toplamı değiştirmez. Bu oran bir dilin kesin imzası, güvenlik puanı veya anahtar tahmini değildir.",
      "formula": "IC = Σᵢ fᵢ(fᵢ−1) / [N(N−1)]",
      "formulaNote": "N≥2 için boyutsuz oran; N<2 için tanımsız. Büyük/küçük birlikte sayılır; boşluk, alfabe dışı simgeler ve NFC sonrası ayrı kalan birleştirici işaretli kümeler N'ye girmez."
    },
    {
      "heading": "Sonlu örnek ile dil modeli ayrı",
      "body": "IC, eldeki metnin çift sayımından tam hesaplanır. Başka bir soru, bir kaynak modelinde bağımsız çekilen iki harfin aynı çıkma olasılığıdır: harf olasılıkları pᵢ ise bu Σpᵢ² olur. N≥2 uzunlukta bağımsız, aynı dağılımdan gelen bir örnekte IC'nin beklenen değeri de bu toplamdır. Gerçek dilde komşu harfler bağımsız değildir; kısa bir metinden hesaplanan sayıyı doğrudan bütün dilin sabit olasılığı sanmamalısın.",
      "formula": "Pr(X = Y) = Σᵢ pᵢ²<br>E[IC] = Σᵢ pᵢ²  (bağımsız, aynı dağılımlı örnekte)",
      "formulaNote": "Her sıralı farklı konum çifti için eşitlik göstergesinin beklentisi Σpᵢ²'dir; çiftler arasındaki bağımsızlık gerekmeden beklentinin doğrusallığı sonucu verir. Sayfa bir dil modeli üretmez."
    }
  ],
  "lab": {
    "intro": "Atölyedeki ileri kaydırmada bir harf seç. Önce halkadaki adımları say, sonra çıkan harfle karşılaştır.",
    "experiments": [
      {
        "title": "Z'den sonra hangi harf gelir?",
        "predict": "A–Z halkasında üç adım ilerlerken X, Y ve Z’den hangisi ilk adımda A’ya varır?",
        "do": "Alfabeyi kaydır bölümünde Kaydırmayı sıfırla düğmesine bas. Giriş metnine XYZ xyz yaz. Y’nin adımlarını 3 ve 5 için karşılaştır. Anahtarı yeniden 3 yapıp Sonucu ters işlemden geçir düğmesine bas.",
        "observe": "İlk adımda A’ya varan Z’dir. Y önce Z’ye, sonra A’ya ulaşır. Üç adımda ABC abc, beş adımda CDE cde elde edersin. Üç adımın tersini uygulayınca XYZ xyz geri gelir.",
        "explain": "Aynı yönde ve aynı sayıda adım atan üç komşu harf yine komşu kalır. İşlem harflerin büyük ya da küçük yazılışını korur ve boşluğu olduğu yerde bırakır."
      },
      {
        "title": "Türkçe harfi kaydırmak ve silmek",
        "predict": "I ve İ bir basamak kaydırılınca aynı harfe mi gider? Sadeleştirme açıkken k=0 bile bilgi kaybettirebilir mi?",
        "do": "İlk sekmede I / İ deneyi düğmesine bas; sonra Sonucu ters işlemden geçir. Ardından Sadeleştirme deneyi düğmesini kullan ve hazırlanmış metne bak.",
        "observe": "29 harfli alfabede k 1 ile Iı İi Şş Zz → İi Jj Tt Aa; 8 harf işlenir. Ters işlem ilk metni geri verir. Sadeleştirme k 0 örneğinde çıktı Ii Ii Cc Gg Oo Ss Uu olur. Ters işlem kartı Hazır metne eşit dese de özgün I/İ ayrımı artık yoktur.",
        "explain": "Türkçe alfabe I/ı ile İ/i çiftlerini ayrı tutar. Sadeleştirme ise onları aynı hedefe yığar. Başarılı şifre çözümü, şifrelemeden önce kaybedilen bilgiyi geri getiremez; kartın eşitliği bu yüzden hazırlanmış metinle ilgilidir."
      },
      {
        "title": "26 anahtar, bazen tek farklı sonuç",
        "predict": "ATTACK ipucu kaç adayı bırakır? Metin yalnız noktalama olursa 26 anahtarın çıktıları yine 26 farklı mesaj mı olur?",
        "do": "Bütün anahtarlar sekmesinde Aramayı sıfırla. DWWDFN DW GDZQ ve ATTACK ipucuyla tabloyu oku. İpucunu IMPOSSIBLE yap; sonra Yalnız noktalama düğmesine bas.",
        "observe": "İlk durumda 26 anahtar, 26 farklı çıktı, 1 eşleşme vardır: k 3 için ATTACK AT DAWN. IMPOSSIBLE ile eşleşme 0 olur. Yalnız noktalama örneğinde !? 123 değişmez; boş ipucu nedeniyle 26 eşleşme fakat 1 farklı sonuç görülür.",
        "explain": "Anahtar sayısı ile belirli bir girdinin farklı çıktı sayısı ayrı niceliklerdir. İpucu bir alt dize aramasıdır; tek eşleşme ancak ipucunu doğru varsaydığımız ölçüde anlamlıdır. Alfabe harfi olmayan bir girdi kaydırmadan etkilenmez."
      },
      {
        "title": "Etiket değişsin, oran değişmesin",
        "predict": "ANANAS BANANA'da iki farklı harf konumunun aynı harfi taşıma oranı nedir? k 3 yerine başka bir k seçmek bu oranı değiştirir mi?",
        "do": "Kalan izi say sekmesinde Sayımı sıfırla. Giriş/çıkış tablosunu karşılaştır ve k kaydırıcısını değiştir. Sonra Tek harf, ardından Her harften bir düğmelerini dene.",
        "observe": "Varsayılan N 12; A 6, N 4, B 1, S 1. k 3 çıktısı DQDQDV EDQDQD: D 6, Q 4, E 1, V 1. Her iki IC kartı 0,318182; durum 42/132 çift sayımını verir. Tek harf ile N 1 ve IC—; A–Z'de Her harften bir ile N 26 ve IC 0.",
        "explain": "6×5+4×3=42 eş harfli sıralı çift ve 12×11=132 farklı sıralı çift vardır: 42/132=7/22. Harfleri yeniden adlandırmak eşit olan konum çiftlerini değiştirmez. N 1'de 0 değil tanımsız; 26 ayrı harfte ise hiç eş çift olmadığı için tam 0 elde edilir."
      }
    ]
  },
  "wow": [
    {
      "title": "İki kez çevirince",
      "body": "Halkayı önce 9, sonra 20 basamak çevir. Toplam 29 adımın ilk 26’sı seni başladığın harfe döndürür. Geriye 3 adım kaldı. İki kaydırmayı tek bir hareketle gösterebildin."
    },
    {
      "title": "Aynı şifre kendi tersidir",
      "body": "A–Z'de k 13 için 13+13=26: aynı işlem iki kez uygulanınca hazırlanmış metin geri gelir. Türkçe 29 harfli alfabede 0 dışındaki hiçbir kaydırma bu özelliği taşımaz; 2k≡0 (mod 29) ancak k≡0 verir."
    },
    {
      "title": "Harf adı olmadan da bir iz var",
      "body": "IC'nin korunması yalnız kaydırmaya özgü değildir: aynı alfabe üzerinde herhangi bir birebir harf değiştirme fᵢ sayılarını yeniden sıralar, dolayısıyla IC'yi korur. Bu, şifreli metnin otomatik çözüldüğü anlamına gelmez; ölçülen bir özelliğin neden silinmediğini kanıtlar."
    }
  ],
  "worked": {
    "title": "X ve Y için beş adım",
    "prompt": "X ve Y’yi beşer adım kaydırırsan hangi iki harf yan yana görünür?",
    "steps": [
      "X’in numarası 23, Y’ninki 24’tür.",
      "Beşer adım eklediğinde 28 ve 29 elde edersin.",
      "Bir tam tur çıkarınca 2 ve 3 kalır."
    ],
    "result": "İkinci ve üçüncü numaralı yerlerde C ve D vardır. İki harf yine komşudur."
  },
  "misconceptions": [
    {
      "myth": "Uzun mesaj daha çok olası Sezar anahtarı demektir.",
      "truth": "Anahtar sayısı mesaj uzunluğuna değil seçilen alfabenin m boyuna bağlıdır. Uzunluk, adayları ayırt etmeye yarayan dilsel ipuçlarını artırabilir; 26 veya 29 kaydırma sınırını değiştirmez."
    },
    {
      "myth": "Ters işlem başarılıysa özgün metindeki her ayrıntı korunmuştur.",
      "truth": "Kart hazırlanmış NFC metniyle karşılaştırır. Kayıplı sadeleştirme I/İ gibi ayrımları önceden silebilir; tersinir şifreleme bu kaybı onarmaz."
    },
    {
      "myth": "IC'nin yüksek olması güvenli şifre veya belirli bir dil demektir.",
      "truth": "IC bu metindeki eş harfli konum çiftlerinin oranıdır. Örneğin en az iki A'dan oluşan bir metinde 1, her harfin bir kez kullanıldığı metinde 0'dır; bunlar güvenlik veya tek başına dil tanısı değildir."
    },
    {
      "myth": "İpucuna uyan tek aday mutlaka gönderilen mesajdır.",
      "truth": "Bu sonuç alfabe, Sezar modeli ve ipucunun doğruluğu varsayımlarına bağlıdır. Yanlış ipucu hiçbir aday bırakmayabilir; makul görünen bir alt dize de göndericinin niyetini kanıtlamaz."
    }
  ],
  "glossary": [
    {
      "term": "Düz metin",
      "definition": "Şifreleme dönüşümüne girmeden önceki, bu sayfada seçili hazırlama işleminden geçmiş mesaj."
    },
    {
      "term": "Şifreli metin",
      "definition": "Anahtarlı dönüşümün ürettiği mesaj; görünüşünün yabancı olması tek başına güvenlik ölçüsü değildir."
    },
    {
      "term": "Anahtar",
      "definition": "Bu modelde bütün alfabe harflerine uygulanan ve mod m ile indirgenen kaydırma miktarı k."
    },
    {
      "term": "Modüler eşlik",
      "definition": "İki tamsayının farkı m'nin katıysa aynı kalan sınıfında olması; a≡b (mod m)."
    },
    {
      "term": "Permütasyon",
      "definition": "Bir kümenin elemanlarını birebir ve örten biçimde yeniden eşleyen dönüşüm."
    },
    {
      "term": "Bilinen parça (crib)",
      "definition": "Düz metinde bulunması beklenen harf dizisi; sayfadaki koşullu aday süzme ipucu."
    },
    {
      "term": "Çakışma oranı (IC)",
      "definition": "N≥2 alfabe harfinde iki farklı konum eşit olasılıkla seçildiğinde harflerin aynı çıkma oranı."
    },
    {
      "term": "NFC",
      "definition": "Unicode'un kanonik olarak eşdeğer yazımları ortak birleşik biçimde temsil eden normalleştirme biçimi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Ayrık Matematik</strong> ve <strong>Soyut Cebir</strong> derslerinde kaydırmaları Z/mZ toplamsal grubunun elemanları olarak inceleyebilirsin. Bileşke anahtarların toplamı, özdeşlik 0, ters anahtar−k'dir. Bir kaydırmayı kaç kez tekrarlayınca başlangıca dönersin? En küçük pozitif t için tk≡0 gerekir; sonuç m/OBEB(m, k)'dir. A–Z'de k 13 için 2, k 3 için 26 tekrar; Türkçe 29'da sıfır dışındaki bütün kaydırmalar için 29 tekrar gerekir. Bunlar arayüzün otomatik sayaçları değil, aynı dönüşümün cebirsel sonuçlarıdır.",
      "<strong>Olasılık</strong> ve <strong>Kriptografiye Giriş</strong> dersleri başka bir ayrım ekler: veriyi geri çevirebilmek ile düşmandan bilgi saklamak aynı özellik değildir. IC'nin türetilişi kombinatorik sayımı beklentiye bağlar; boşluklar, tekrar eden harf konumları ve anahtar ailesinin küçüklüğü ise dönüşümün bıraktığı bilgiyi gösterir. Modern şifrelerin güvenliği bu tarihsel kaydırmanın karmaşık görünmesine dayanmaz; açık saldırı modelleri ve çok daha güçlü yapılar gerektirir."
    ],
    "topics": [
      "Modüler aritmetik",
      "Sonlu gruplar ve eleman mertebesi",
      "Permütasyonlar",
      "Koşullu bilgi ve bilinen düz metin",
      "Beklentinin doğrusallığı",
      "Sonlu örnek istatistikleri"
    ]
  },
  "quiz": [
    {
      "question": "Z’den başlayıp dört adım ileri giderken hangi harfe varırsın?",
      "options": [
        "C harfi",
        "D harfi",
        "E harfi",
        "B harfi"
      ],
      "answer": 1,
      "explanation": "Birinci adım A’ya, sonraki üç adım sırasıyla B, C ve D’ye götürür."
    },
    {
      "question": "Türkçe harfleri sadeleştir seçiliyken k 0, I ve İ'yi I yapıyor. Ters işlem neden ilk ayrımı geri getiremiyor?",
      "options": [
        "Çünkü 0 geçersiz anahtardır",
        "Çünkü 29 asal değildir",
        "Çünkü hazırlama iki farklı girdiyi aynı çıktıya eşlemiştir",
        "Çünkü şifre çözme daima yaklaşık çalışır"
      ],
      "answer": 2,
      "explanation": "Kayıp şifreleme aşamasında değil, çoktan-bire sadeleştirmede oluşur. Hazırlanmış metin tam geri gelebilir; hangi I'nın önceden İ olduğu artık belirlenemez."
    },
    {
      "question": "A–Z'de iki harfli AA, AB ve tek harfli A için IC değerleri hangi sıradadır?",
      "options": [
        "1, 0, tanımsız",
        "1, 0, 0",
        "½,½, 1",
        "Her üçünde 1/26"
      ],
      "answer": 0,
      "explanation": "AA'da 2 eş sıralı çift/2 toplam çift=1; AB'de 0/2=0. Tek A'da farklı iki konum seçilemez, payda 0'dır. 1/26 ise eşit olasılıklı bağımsız 26 harf modelinin olasılığıdır; her metnin ölçülen IC'si değildir."
    }
  ],
  "next": [
    {
      "href": "enigma-makinesi.html",
      "title": "Enigma Makinesi",
      "why": "Sabit kaydırma yerine her harften önce değişen eşlemeyi ve aynı başlangıca dönerek çözmeyi incele."
    },
    {
      "href": "mantik-kapilari.html",
      "title": "Mantık Kapıları",
      "why": "Tersinir bir harf eşlemesini, farklı girişleri aynı çıkışa götürebilen mantık işlemleriyle karşılaştır."
    },
    {
      "href": "bilgi-kurami-ve-sikistirma.html",
      "title": "Bilgi Kuramı ve Sıkıştırma: Entropi, Huffman, LZ ve Kanal Kapasitesi",
      "why": "Harf sıklıklarının arkasındaki kuram: entropi, fazlalık ve bir metnin neden sıkıştırılabildiği; şifreyi ele veren de bu fazlalıktır."
    }
  ],
  "sources": [
    {
      "title": "Suetonius · Julius Caesar'ın Yaşamı, 56.6",
      "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html#56",
      "note": "University of Chicago arşivindeki antik metnin Loeb çevirisi; özel yazışmalardaki alfabe kaydırmasına tanıklık. Modern 26 harfli alfabenin tarihsel kanıtı olarak kullanılmıyor."
    },
    {
      "title": "Cornell CS2112 · Ciphers and Encryption, 2020",
      "url": "https://www.cs.cornell.edu/courses/cs2112/2020fa/hw/a2/a2.pdf",
      "note": "§4.1.1: kaydırma, özdeşlik ve tek bilinen eşlemeden anahtar. Deney sonuçları ayrıca sayfanın gerçek çekirdeğinden hesaplandı."
    },
    {
      "title": "TÜBİTAK BİLGEM · Bilbul 2023 soruları",
      "url": "https://en.bilgem.tubitak.gov.tr/wp-content/uploads/sites/8/teknofest-2023-bilgem-bilbul-sorular.pdf",
      "note": "PDF s.8, Gün 2 Soru 1: Türkçe 29 harfin mod 29 indisleri; doğru/yanlış sorularındaki diğer önermeler kaynak bilgi diye aktarılmadı."
    },
    {
      "title": "MDN · String.prototype.normalize",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize",
      "note": "NFC ve kanonik Unicode eşdeğerliği; normalleştirme ile kayıplı harf sadeleştirme farklı işlemlerdir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "3 harf": {
      "at": 670,
      "question": "İkinci adım neden sıfır numaralı harfte bitti?",
      "description": "Y’den Z’ye ve oradan A’ya geldin. Sağda 24 + 2 = 26 hesabının altında bir tam turun çıkarıldığını görebilirsin."
    },
    "5 harf": {
      "at": 800,
      "question": "Dört adım saymana rağmen neden C’nin numarası 2 görünüyor?",
      "description": "Adım sayacında 4 yazıyor. Y’den başlayan iz Z ve A üzerinden B’ye, ardından C’ye uzandı."
    }
  },
  "reading": {
    "question": "Birbirinin komşusu iki harf, biri Z’yi geçince de komşu kalır mı?",
    "intro": "Y ve Z harflerini iki ayrı taşın üzerine yazıp bir alfabe halkasına koydun. Her hamlede iki taşı da aynı sayıda ileri götürüyorsun. İçlerinden biri A’ya varınca taşlar birbirinden uzaklaşacak mı?",
    "lens": "Y’nin karşısındaki harfi her adımda söyle. A’ya geldiğinde kaç adım attığınla A’nın numarasını yan yana oku.",
    "practice": "Harfler arasındaki mesafeyi izle",
    "takeaway": "Halkada yürüdüğün mesafe ile geldiğin yerin numarasını ayırt et. İki taşı birlikte ilerlettiğinde biri başa dönse bile aralarındaki adım sayısı korunur."
  }
};
