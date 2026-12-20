window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["depremler-ve-sismik-dalgalar"] = {
  "slug": "depremler-ve-sismik-dalgalar",
  "title": "Depremler ve Sismik Dalgalar: Kayaçtan Gelen Haber",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Sismogramdaki iki başlangıçtan kaynak uzaklığını bul. İki istasyonun bıraktığı iki olasılığı üçüncü bir kayıtla sınayıp hız seçiminin sonuca etkisini gör.",
  "hook": "Depremin başladığı saati bilmeden kaynağın ne kadar uzakta olduğunu bulabilir misin? Bir istasyonun kaydında iki belirgin başlangıç var. İkisi de aynı kırılmadan geliyor. İlk dalganın ötekini ne kadar geride bıraktığını ölç. Sonra bu tek kayıtla haritada kaç yerin mümkün olduğunu düşün.",
  "predict": "P dalgası geldikten sonra S dalgasını kaç saniye beklersin? İstasyonun uzaklığı yarıya indiğinde bekleyiş de yarıya iner mi?",
  "transfer": {
    "prompt": "A ve B istasyonlarında varış farkı 5’er saniye. İki adaydan biri üçüncü istasyona 12 km, diğeri 48 km uzakta. Üçüncü istasyon 5 saniye fark bildiriyor. Hızlar 6 ve 3 km/s ise hangi adayı seçersin? Önce hangi ölçümü kontrol edersin?",
    "answer": "Üçüncü kayıt 30 km verir. İki adayın da bu istasyona uzaklığı 30 km olmadığı için birini seçmek gerekçesiz olur. Önce kayıtta P ve S başlangıçlarının nasıl işaretlendiğini, sonra hızların üç yol için de geçerli olup olmadığını kontrol ederim."
  },
  "bigIdea": "Aynı anda yola çıkan iki dalganın arasındaki süre farkı yol boyunca büyür. Kayaçtaki hızlarını biliyorsan bu farkı bir cetvel gibi kullanabilirsin. Tek ölçüm uzaklığı verir, yönü bulmak için haritaya başka kayıtlar eklemen gerekir.",
  "moments": {
    "60 km": {
      "at": 500,
      "question": "Saat 12. saniyeyi gösteriyor. P çizgisinin üzerinden kaç saniye geçti ve S cephesinin kaç kilometre yolu kaldı?",
      "description": "P dalgası 10. saniyede vardı. İki saniye geçti. S dalgası 12 × 3 = 36 km ilerledi. Kalan 24 km için 8 saniye gerekiyor."
    },
    "30 km": {
      "at": 500,
      "question": "Saat 12. saniyeyi gösteriyor. İki çizginin arasındaki küçük aralıkları say. Bu fark kaç kilometrelik bir yolu gösteriyor?",
      "description": "İlk çizgi 5. saniyede, ikincisi 10. saniyede. Her 6 km’de 1 saniye fark oluştuğundan 5 saniyelik fark 30 km verir."
    }
  },
  "story": [
    "Bir kayıt kalemi, üzerinde durduğu zeminle birlikte hareket ediyorsa sarsıntıyı neye göre çizecek? İlk sismografları tasarlayanların önünde bu soru vardı. Bir kütleyi sarkaç gibi asarsan zemin aniden hareket ettiğinde kütle eylemsizliği yüzünden onu hemen izleyemez. Kütle ile gövde arasındaki göreli hareketi kaydedebilirsin. 19. yüzyılın sonlarında Japonya’da sismograf geliştiren araştırmacılardan John Milne, daha sonra farklı yerlerdeki istasyonların birbirlerinin kayıtlarını karşılaştırabileceği bir ağ kurulmasına da öncülük etti. Bir istasyonun eksik bıraktığı yön bilgisini, başkalarının ölçümleri tamamlayabiliyordu.",
    "Kayıtlar biriktikçe dalgaların bir düzeni olduğu görüldü. Richard Dixon Oldham, 1897 Assam depreminin raporunda üç ayrı varışı ayırdı: önce sıkışma dalgaları (P), sonra kayma dalgaları (S), en son iri yüzey dalgaları. 1906'daki makalesinde, Yer'in derinlerinde yoğun bir çekirdek bulunduğunu savundu; kanıtı, birçok depremin kayıtlarında S varış zamanlarının merkez üssünden yaklaşık 120° ötede birden bozulmasıydı. 8 Ekim 1909'da Zagreb'in güneydoğusunda (Pokuplje) olan depremin kayıtlarında Andrija Mohorovičić iki ayrı öncü dalga takımı gördü: biri yakın istasyonlarda, öbürü daha uzaklarda belirgindi. Birini kabuğun içinden doğrudan gelen yola, öbürünü daha hızlı bir alt katmandan kırılarak gelen yola bağladı ve kabuğun tabanını yaklaşık 50–54 km derinlikte buldu. Bu sınır bugün onun adını taşır.",
    "1913'te Beno Gutenberg, çekirdek–manto sınırında P hızının birden düştüğünü ve S dalgalarının kaybolduğunu gösterdi; bu sınır bugün yaklaşık 2890 km derinlikte bilinir. 1936'da Danimarkalı sismolog Inge Lehmann, 1929 Yeni Zelanda (Murchison) depreminin kayıtlarında, çekirdeğin gölgesinde kalması beklenen Sverdlovsk ve İrkutsk istasyonlarına beklenmedik güçte varan dalgaları inceledi ve sıvı dış çekirdeğin içinde katı bir iç çekirdek önerdi. Makalesinin başlığı yalnızca bir simgeydi: \"P′\".",
    "Büyüklük kavramı da aynı dönemde doğdu. Charles Richter, Kiyoo Wadati'nin genliğin uzaklıkla düzenli azaldığını gösteren 1931 çalışmasından yola çıkarak 1935'te yerel büyüklük ölçeğini (M_L) yayımladı. Gutenberg ile birlikte 1944'te Kaliforniya depremlerinde, 1949'da dünya ölçeğinde, küçük depremlerin büyüklerden belli bir oranda daha sık olduğunu gösterdiler: Gutenberg–Richter yasası. Büyük depremlerde eski ölçekler doyunca Hiroo Kanamori 1977'de büyüklüğü fayın fiziksel boyutundan, sismik momentten tanımladı; Thomas Hanks ile 1979'daki makaleleri bu tanımı bugünkü biçimine getirdi. Kataloglarda okunan M_w budur."
  ],
  "core": [
    {
      "heading": "İlk iki izi ayır",
      "formula": "v<sub>P</sub> = √((K + 4μ/3)/ρ),  v<sub>S</sub> = √(μ/ρ)",
      "formulaNote": "K ≥ 0 olduğu sürece v_P daima v_S'den büyüktür: oran en az √(4/3) ≈ 1,15 olabilir. P'nin hep önce gelmesinin nedeni budur.",
      "body": "Depremde kırılmanın başladığı yere <strong>odak</strong> denir. Odaktan yayılan P dalgası kayacı ilerlediği doğrultuda sıkıştırıp gevşetir. S dalgasında parçacıklar yayılma doğrultusuna dik titreşir. Aynı yolu izlediklerinde P önce varır.",
      "more": "Kayaç özelliklerinden dalga hızlarına",
      "further": [
        "Kayaçtan ince bir dilim düşün. P dalgasında parçacıklar yayılma yönünde ileri geri gider; dilim sıkışıp genişler. Ona karşı koyan hem hacim değişimine direnç (<strong>hacim modülü K</strong>) hem de biçim değişimine direnç (<strong>kayma modülü μ</strong>) olur: düzlem dalgada dilim yalnız bir yönde sıkışır, çevresi onun yanlara şişmesine izin vermez; bu tek eksenli sıkışma hem hacmi küçültür hem de dilimin biçimini bozar. S dalgasında parçacıklar yayılmaya dik gider; dilim yalnız kayar ve geri çağıran tek şey μ'dür. Newton'un ikinci yasası dilim için ρ ∂²u/∂t² = (K + 4μ/3) ∂²u/∂x² verir; bu bir dalga denklemidir ve hız katsayının ρ'ya oranının kareköküdür. Granit benzeri ayarda (K = 50 GPa, μ = 30 GPa, ρ = 2700 kg/m³) sayfa v_P = 5,774 km/s, v_S = 3,333 km/s hesaplar; oran √3 ≈ 1,732'dir ve Poisson oranı ν = 0,250'ye karşılık gelir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Saatteki ortak kısmı çıkar",
      "formula": "d = Δt · v<sub>P</sub>v<sub>S</sub>/(v<sub>P</sub> − v<sub>S</sub>)",
      "formulaNote": "Bu bağıntıda iki dalga da aynı doğrusal yolu sabit fakat farklı hızlarla izler. Gerçek konum hesabında odak derinliği, katmanlarla değişen dalga hızları ve çok sayıda istasyon hesaba katılır.",
      "body": "Bir istasyonda yer hareketini zamana göre gösteren çizime <strong>sismogram</strong> denir. Önce P’nin, sonra S’nin başladığı anı işaretle. İki varış saati de aynı başlangıç saatine yol süresi eklenerek bulunur. Birini ötekinden çıkarınca başlangıç saati silinir.",
      "more": "İki farklı hız için uzaklık çarpanını çıkar",
      "further": [
        "Yolu altışar kilometrelik parçalara böl. Animasyonda P dalgası bir parçayı 1 saniyede, S dalgası 2 saniyede geçiyor. Her parçada aralarına bir saniye daha ekleniyor. Kayıttaki 10 saniyelik fark demek ki 10 parça, yani 60 km. P dalgası 6 km/s hızla giderken S dalgasının hızını 3,5 km/s’ye çıkarırsan aynı 10 saniye artık 84 km verir. Atölyenin ikinci bölümündeki başlangıç hızları bunlar. İki boyutlu modelde tek bir istasyona eşit uzaklıktaki olası kaynakları çember üzerinde işaretle. İkinci ve üçüncü istasyonların çemberleri bu seçenekleri daraltır. Kayıtlarda gürültü varsa çemberler tam buluşmayabilir. <strong>En küçük kareler yöntemi</strong> her konum için hesaplanan ve ölçülen uzaklıklar arasındaki farkların karelerini toplar. En küçük toplamı veren konumu arar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir saniyeye kaç kilometre düşer?",
      "formula": "μ = 0  ⇒  v<sub>S</sub> = 0,  v<sub>P</sub> = √(K/ρ)",
      "formulaNote": "Sıvı demir benzeri ayarda (K = 1100 GPa, ρ = 11 000 kg/m³) v_P tam 10,000 km/s olur; S yine yoktur.",
      "body": "İlk modelde 6 km yolu P bir saniyede, S iki saniyede alıyor. Her 6 km’de aradaki fark bir saniye daha büyüyor. Bu ilişkiyi farklı bir kayaca taşımadan önce hızları yeniden kontrol et. S dalgası sıvı içinde ilerleyemez.",
      "more": "S dalgalarının gölgesini okumak",
      "further": [
        "Sıvı konduğu kabın biçimini alır, çünkü biçim değişimine kalıcı bir direnci yoktur: μ = 0. O zaman v_S = 0 olur, S dalgası hiç ilerlemez; P ise yalnız K/ρ ile yayılır. Sayfadaki \"Su\" ayarında v_P 1,483 km/s çıkar, S kartı \"S yok: μ = 0\" yazar. Yerküre ölçeğinde bunun izi bir gölgedir: doğrudan S dalgaları merkez üssünden yaklaşık 104°'den uzak istasyonlarda görülmez, doğrudan P varışları ise 104° ile 140° arasında kaybolur (P çekirdeğe girerken kırılıp yön değiştirir). Dikkat: gölge tek başına \"sıvı\" demez, yalnız S'yi geçirmeyen bir katman olduğunu gösterir. Dış çekirdeğin sıvı olduğu sonucu başka gözlemlerle birlikte kurulmuştur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı uzaklıkta kaç nokta var?",
      "formula": "M<sub>0</sub> = μ·A·D,  M<sub>w</sub> = (2/3)(log<sub>10</sub> M<sub>0</sub> − 9,1)",
      "formulaNote": "M₀ N·m cinsinden. Fayın her boyutunu √10 kat büyütmek momenti 10^1,5 kat, M_w'yi tam 1 artırır.",
      "body": "Odağın tam üstündeki yüzey noktasına <strong>merkez üssü</strong> denir. Derinliği şimdilik ihmal edelim. Haritada istasyonun çevresine ölçtüğün uzaklık kadar yarıçapı olan bir çember çiz. Üzerindeki bütün noktalar ilk ölçüme uyar. İkinci istasyonun çemberi adayları azaltır.",
      "more": "Kaynağın büyüklüğü nasıl ölçülür?",
      "further": [
        "Bir deprem, fay yüzeyinin iki yakasının birbirine göre kaymasıdır. Bu kaymanın \"boyutu\" <strong>sismik moment</strong>tir: kayayı kaydırmanın zorluğu (μ), kayan alan (A = L·W) ve ortalama kayma (D) çarpılır. Moment newton·metre birimindedir ve depremden depreme milyarlarca kat değişir; bu yüzden logaritmayla bir büyüklüğe çevrilir. Sayfa 9,1 sabitini kullanır: Kanamori'nin 1977 tanımı (enerji ilişkisi log E = 1,5 M_w + 11,8 ve E = M₀/(2 × 10⁴), dyn·cm ve erg cinsinden) N·m'ye çevrilince tam bu sayıyı verir. Hanks ve Kanamori'nin 1979'daki biçimi M_w = (2/3) log₁₀ M₀ − 10,7'dir (M₀ dyn·cm); N·m'de bu 9,05'e denk düşer ve aynı moment için M_w'yi 0,033 büyük verir. 2/3 çarpanı yüzünden moment her büyüklük biriminde 10^1,5 ≈ 31,6 kat, iki birimde 1000 kat büyür. Yayılan enerji için Kanamori'nin kullandığı E ≈ M₀/(2 × 10⁴) yalnız bir yaklaşıklıktır: aynı momentli iki deprem, gerilme düşümü farklıysa farklı enerji yayar. Richter'in 1935 M_L'si ise bir sismografın gördüğü genliğin logaritmasıdır ve büyük depremlerde yaklaşık 7 dolayında doyar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Çemberler buluşmazsa",
      "formula": "b = log<sub>10</sub>e / (<span class=ov>M</span> − (M<sub>c</sub> − ΔM/2)),  P = 1 − e<sup>−λT</sup>",
      "formulaNote": "σ_b ≈ b/√N. λ = 0,02/yıl ve T = 30 yıl için P = 45,12 %; T = 100 yıl için 86,47 %.",
      "body": "Farklı istasyonların çemberleri tek noktada buluşmuyorsa ilk varışları tekrar seç. Sonra kayacın her yerde aynı olduğu ve odağın yüzeyde bulunduğu varsayımlarını gözden geçir. Gerçek verilerde birçok kayda birlikte en iyi uyan yeri ve derinliği ararız.",
      "more": "Birçok deprem kaydından sıklık kestirmek",
      "further": [
        "Bir bölgede M ve üstündeki deprem sayısı log₁₀ N = a − bM ile azalır; etkin bölgelerde b çoğunlukla 1 dolayındadır (gözlenen aralık yaklaşık 0,5–2). b = 1, bir birim büyük depremin on kat seyrek olduğu demektir. Bu dağılım üstel olduğu için b'nin <strong>en çok olabilirlik</strong> kestiricisi yalnız ortalama büyüklüğe dayanır (Aki; yuvarlanmış büyüklükler için ΔM/2 düzeltmesi Utsu'nun). Ama yalnız katalog eksiksizse: <strong>tamlık büyüklüğü</strong> M_c'nin altındaki küçük depremlerin bir kısmı hiç kaydedilmez, ortalama büyüklük yapay olarak yükselir ve b küçük çıkar. Yıllık hız λ biliniyorsa, olaylar bağımsız ve zamanda düzgün kabul edilirse (Poisson süreci), T yılda en az bir olay olasılığı 1 − e^(−λT)'dir. Bu bir istatistik modeldir, tahmin değildir: gerçek depremler kümelenir, b bölgeden bölgeye değişir ve hiçbir yöntem bir depremin yerini, zamanını ve büyüklüğünü önceden bildiremez."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#ikinci-dalga-atolyesi\">P dalgaları aynı anda geldi. Peki ya S dalgaları?</a> Farklı kayaçlar için tahminini kaydet. Dalga deneyinde tepe anlarını, merkez üssü deneyinde ilk varışları izle. Hızlar her modelde farklı olabilir.",
    "experiments": [
      {
        "id": "deney-sivida-s-dalgasi-ne-olur",
        "title": "Suda hangi kayıt kaybolur?",
        "predict": "Bir granit örneği yerine su koyarsan ikinci alıcıda P ve S tepelerinden hangilerini görmeyi beklersin?",
        "do": "P ve S dalgaları bölümünde Granit benzeri ayarı seçip Sonuca atla düğmesine bas. Sonra Su düğmesine basıp deneyi aynı şekilde bitir.",
        "observe": "Granitte ikinci alıcıya ulaşan iki tepe arasında 4,44 saniye var. Suda P hızı yaklaşık 1,48 km/s. Alt sırada S tepesi alıcıya ulaşmıyor.",
        "explain": "Su sıkışmaya karşı koyar ama katı gibi kalıcı bir kayma direnci göstermez. S dalgasının iletilmesi için gereken geri çağırıcı kuvvet bu modelde sıfırdır."
      },
      {
        "id": "deney-yaklasik-yuzde-bes-yanlis-hiz-modeli",
        "title": "Aynı kayıt, başka hızlar",
        "predict": "İlk varışları hiç oynatmadan yalnız modeldeki hızları değiştirirsen haritadaki ortak nokta yerinde kalır mı?",
        "do": "Üç istasyondan merkez üssü bölümünü sıfırla. Gerçek merkez üssünü ve varışları göster seçeneğini aç. Ardından modelde P hızını 6,30 ve S hızını 3,65 km/s yap.",
        "observe": "Bir saniyelik farkın karşılığı 8,400 km’den 8,677 km’ye çıkıyor. Konum hatası 0,18 km’den 3,83 km’ye yükseliyor.",
        "explain": "İlk ayarlarda S hızı 3,5 km/s. Açılıştaki 3 km/s değerini burada kullanamazsın. Aynı zaman farkı, hız çiftine göre farklı bir çember yarıçapı verir."
      },
      {
        "id": "deney-bir-birim-buyukluk-kac-kat",
        "title": "Kayma mı, kırılan alan mı?",
        "predict": "Fayın yalnız kayması on katına çıksa moment büyüklüğü tam bir birim artar mı?",
        "do": "Büyüklük ve enerji bölümünde varsayılan fayı referans olarak kaydet. Yalnız kaymayı 10 kat artır. Sonra varsayılana dönüp yeniden kaydet ve fayı her yönde √10 kat büyüt.",
        "observe": "Yalnız kayma değişince moment büyüklüğü yaklaşık 0,67 artıyor. Uzunluk, genişlik ve kayma birlikte değişince büyüklük 6,96’dan 7,96’ya çıkıyor.",
        "explain": "Sismik moment kırılan alanla kaymanın çarpımına bağlı. Büyüklüğün bir birim artması için momentin yaklaşık 31,6 katına çıkması gerekiyor."
      },
      {
        "id": "deney-eksik-katalog-egri-b-ve-olasilik",
        "title": "Eksik kayıt neyi değiştirir?",
        "predict": "Küçük depremlerin bir kısmı kaydedilmediyse onları da eksiksiz saymak büyük olayların göreli sıklığını nasıl etkiler?",
        "do": "Gutenberg–Richter ve olasılık bölümünde varsayılan b değerini oku. Çözümleme eşiğini 2,0’dan 1,5’e indir. Küçük olayların dağılımını incele.",
        "observe": "Örnek katalogda b değeri 0,992’den 0,677’ye düşüyor. Büyüklük arttıkça olay sayısı daha yavaş azalıyormuş gibi görünüyor.",
        "explain": "Eksik sayılan küçük olaylara kıyasla büyük olaylar daha sıkmış gibi görünür. Bu örnek, bir sonraki depremin ne zaman olacağını söylemez."
      }
    ]
  },
  "wow": [
    {
      "title": "Tek bir depremden kabuğun kalınlığı",
      "body": "Andrija Mohorovičić, 8 Ekim 1909'da Zagreb'in güneydoğusunda olan bir depremin kayıtlarında iki ayrı öncü dalga takımı gördü: biri yakın istasyonlarda, öbürü daha uzaklarda belirgindi. Birini doğrudan yola, öbürünü daha hızlı bir alt katmandan kırılan yola bağladı ve kabuğun tabanını yaklaşık 50–54 km derinlikte hesapladı. Sonraki çalışmalar bu sonucu destekledi; sınıra bugün kısaca \"Moho\" denir."
    },
    {
      "title": "Başlığı tek bir simge olan makale",
      "body": "Inge Lehmann 1936'da iç çekirdeği önerdiği makaleye yalnızca \"P′\" adını verdi: çekirdekten geçen P dalgasının adı. 1929 Murchison depreminin, çekirdeğin gölgesinde kalması gereken Sverdlovsk ve İrkutsk istasyonlarında beklenmedik güçte kaydedilmesi, sıvı dış çekirdeğin içinde katı bir iç çekirdek olduğu fikrine götürdü."
    },
    {
      "title": "İki basamakta bin kat",
      "body": "Bir fayın sismik momentini 10 katına çıkar. Moment büyüklüğü yaklaşık 0,67 artar. Bir tam birim artış için yaklaşık 31,6 kat, iki birim için 1.000 kat moment gerekir. Şimdi aynı uzaklıktaki iki farklı depremi düşün. Hızlar aynı kaldığı sürece P ve S arasındaki varış farkı sana bu iki depremin hangisinin momentinin büyük olduğunu söyleyemez."
    }
  ],
  "worked": {
    "title": "İstasyonun saati yedi saniye ileri",
    "prompt": "Sığ bir depremde istasyon P’yi 14.08.12’de, S’yi 14.08.17’de kaydetmiş. Saatin yedi saniye ileri olduğunu öğreniyorsun. P hızı 6 km/s ve S hızı 3 km/s ise saati düzeltince kaynağa uzaklık değişir mi?",
    "steps": [
      "İlk kayıtta iki varış arasında 17 − 12 = 5 saniye var. Her saniyelik farka 6 km düştüğü için uzaklık 5 × 6 = 30 km.",
      "İki saatten de yedi saniye çıkar. P için 14.08.05, S için 14.08.10 bulursun. Fark hâlâ 5 saniye.",
      "Sonucu tersinden sına. 30 km yolu P, 30 ÷ 6 = 5 saniyede, S ise 30 ÷ 3 = 10 saniyede alır. Düzeltilmiş iki varıştan da 14.08.00 başlangıcına dönersin."
    ],
    "result": "İki okuma boyunca sabit kalan saat hatası, hesaplanan başlangıç anını kaydırır. Aynı istasyondaki varış farkı korunduğu için uzaklık 30 km kalır."
  },
  "misconceptions": [
    {
      "myth": "Büyüklük bir birim artınca deprem on kat güçlüdür.",
      "truth": "“On kat” derken hangi büyüklüğü karşılaştırdığını belirt. Richter ölçeğinde aynı uzaklık için düzeltilmiş kayıt genliği bir birimlik farkta on katına çıkar. Moment büyüklüğünde bir birimlik fark ise sismik momentte yaklaşık 31,6 kat demektir."
    },
    {
      "myth": "Aynı büyüklükteki iki deprem her yerde aynı sarsıntıyı yapar.",
      "truth": "Büyüklük kırılmanın bir özelliğidir. Bir noktadaki sarsıntı ise uzaklığa, odak derinliğine, zeminin özelliklerine ve kırılmanın yönüne de bağlıdır. Bu yüzden aynı olayın etkisi bir yerleşimden ötekine değişebilir."
    },
    {
      "myth": "S gölgesi, dış çekirdeğin sıvı olduğunu tek başına kanıtlar.",
      "truth": "Doğrudan gelen S dalgalarının bazı uzaklıklarda kaybolması, kaymayı iletmeyen bir katmanın varlığını düşündürür. Dış çekirdeğin yapısını anlamak için P dalgalarının hangi yollardan geçip ne zaman ulaştığı da incelenir."
    },
    {
      "myth": "Ortalama 50 yılda bir olan deprem 49 yıldır olmadıysa artık \"vakti gelmiştir\".",
      "truth": "Sabit oranlı Poisson modelinde yıllık ortalama 1/50 olay için gelecek yılda en az bir olay olasılığı yaklaşık %2’dir. Bu modelde son olaydan beri geçen süre sonucu değiştirmez. Gerçek faylar bu varsayıma uymayabilir. Tarih vermek için bir ortalama yeterli değildir."
    }
  ],
  "glossary": [
    {
      "term": "P dalgası",
      "definition": "Parçacıkların yayılma yönünde ileri geri gittiği sıkışma dalgası; katı, sıvı ve gazda yayılır ve ilk varan dalgadır."
    },
    {
      "term": "S dalgası",
      "definition": "Parçacıkların yayılma yönüne dik gittiği kayma dalgası; hızı √(μ/ρ)'dur, kayma modülü sıfır olan sıvılarda yayılmaz."
    },
    {
      "term": "Kayma modülü (μ)",
      "definition": "Bir malzemenin biçim değişimine direnci; kayma geriliminin kayma açısına oranı, birimi pascal."
    },
    {
      "term": "Merkez üssü",
      "definition": "Depremin başladığı yerin (odağın) yer yüzeyindeki izdüşümü; sayfadaki konum hesabı odak derinliğini sıfır alır."
    },
    {
      "term": "Sismik moment (M₀)",
      "definition": "Kayma modülü, kayan fay alanı ve ortalama kaymanın çarpımı, μ·A·D; depremin fiziksel boyutunun ölçüsü, birimi N·m."
    },
    {
      "term": "Moment büyüklüğü (M_w)",
      "definition": "Sismik momentin logaritmasından tanımlanan, büyük depremlerde doymayan büyüklük; bir birim, momentte yaklaşık 31,6 kat demektir."
    },
    {
      "term": "b değeri",
      "definition": "Gutenberg–Richter yasasında log₁₀ N = a − bM doğrusunun eğimi; büyük ve küçük depremlerin göreli sıklığını verir."
    },
    {
      "term": "Tamlık büyüklüğü (M_c)",
      "definition": "Bir katalogda bunun üstündeki depremlerin hemen hepsinin kaydedildiği en küçük büyüklük; altında katalog eksiktir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sayfadaki iki ayrı tek boyutlu denklem, üç boyutta tek bir denklemden doğar. <strong>Sürekli Ortamlar Mekaniği</strong> ya da <strong>Elastisite</strong> dersinde Hooke yasasını Lamé sabitleriyle (λ = K − 2μ/3 ve μ) yazar, Newton'un yasasıyla birleştirip ρ ∂²<span class=vec>u</span>/∂t² = (λ + 2μ)∇(∇·<span class=vec>u</span>) − μ∇×∇×<span class=vec>u</span> denklemini elde edersin. Yer değiştirmeyi bir skaler potansiyelin gradyanı ve bir vektör potansiyelin rotasyoneli olarak ayırınca (Helmholtz ayrışımı) biri v_P, öbürü v_S hızıyla yayılan iki dalga denklemi çıkar: P hacim değiştirir ama dönmez, S döner ama hacim değiştirmez. <strong>Sismoloji</strong> ve <strong>Jeofizik</strong> derslerinde bu dalgaların katmanlı bir Yer'de kırılması (Snell yasası), seyahat zamanı eğrileri ve binlerce kayıttan hız yapısını çıkaran tomografi işlenir; konum belirleme de bir <strong>ters problem</strong> olarak, doğrusallaştırılmış en küçük karelerle çözülür.",
      "Gutenberg–Richter sekmesi bir <strong>Olasılık ve İstatistik</strong> dersinin ortasına düşer. Büyüklükler M_c üstünde üstel dağılıyorsa olabilirlik fonksiyonunu yazıp türevini sıfıra eşitlemek doğrudan Aki'nin b = log₁₀e/(<span class=ov>M</span> − M_c) formülünü verir; standart hatası b/√N'dir. Poisson süreci bekleme sürelerinin üstel dağılması ve belleksizlikle tanımlanır; 1 − e^(−λT) bunun en basit sonucudur. Gerçek tehlike çalışmaları bunun üstüne artçı kümelenmesini (Omori yasası), fay kayma hızlarını, jeodezik ölçümleri ve belirsizliğin açık hesabını ekler; sonuçlarını tahmin olarak değil, belirsizlik aralıklı olasılıklar olarak verir."
    ],
    "topics": [
      "Elastisite ve Lamé sabitleri",
      "Helmholtz ayrışımı",
      "Seyahat zamanı ve tomografi",
      "Ters problemler",
      "Sismik moment tensörü",
      "En çok olabilirlik",
      "Poisson süreçleri"
    ]
  },
  "quiz": [
    {
      "question": "Hızlar 6 ve 3 km/s iken P ve S arasında 7 saniye geçiyor. Kaynağa uzaklık nedir?",
      "options": [
        "21 km",
        "42 km",
        "63 km"
      ],
      "answer": 1,
      "explanation": "Her 6 km’de P ile S arasına 1 saniye girer. Yedi saniye 7 × 6 = 42 km verir."
    },
    {
      "question": "P ve S saatlerinin ikisi de 4 saniye ileri yazılmış. Sabit hız modelinde hesaplanan uzaklığa ne olur?",
      "options": [
        "Değişmez",
        "Dört kilometre artar",
        "Dört kilometre azalır"
      ],
      "answer": 0,
      "explanation": "İki okuma aynı miktarda kayar. S saatinden P saatini çıkardığında fazladan eklenen dört saniye de çıkar."
    },
    {
      "question": "Derinliği ihmal ettiğin bir haritada iki çember iki yerde kesişiyor. Hangi ek kayıt iki noktayı ayırabilir?",
      "options": [
        "Aynı ilk istasyon kaydının kopyası",
        "İki adaya eşit uzaklıktaki istasyonun varış farkı",
        "İki adaya uzaklığı farklı bir istasyonun varış farkı"
      ],
      "answer": 2,
      "explanation": "Üçüncü ölçümden gelen yarıçap adaylardan yalnızca birine ulaşıyorsa onu seçebilirsin. Eşit uzaklıktaki bir istasyon iki aday için aynı farkı verecekti."
    }
  ],
  "next": [
    {
      "href": "levha-tektonigi.html",
      "title": "Levha Tektoniği: Yayılan Sırtlar, Manyetik Şeritler, Sıcak Noktalar ve İzostazi",
      "why": "Depremleri doğuran levha hareketini ölç: deniz tabanı yaşından yayılma hızı, manyetik şeritler, sıcak nokta zincirleri ve izostazi."
    },
    {
      "href": "dalga-superpozisyonu.html",
      "title": "Dalga Süperpozisyonu: Girişim, Vuru ve Dalga Paketleri",
      "why": "Sismik atmalar da dalgadır: iki dalganın toplamı, vuru ve bir atmanın dalga paketi olarak çözümlenmesi."
    },
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem, Ölçme ve Belirsizlik: Basamak, Yayılım, Hata ve Uydurma",
      "why": "Konum hesabındaki artıkların ve hız modeli hatasının arkası: sistematik ve rastgele hata, belirsizlik yayılımı ve grafik uydurma."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım ve Merkezi Limit Teoremi",
      "why": "b kestiriminin ± σ_b'si ve benzetimin hata çubukları nereden gelir: standart hata, güven aralıkları ve kapsama oranı."
    }
  ],
  "sources": [
    {
      "title": "USGS · Seismographs — Keeping Track of Earthquakes",
      "url": "https://www.usgs.gov/programs/earthquake-hazards/seismographs-keeping-track-earthquakes",
      "note": "P ve S dalgalarının hareketi, varış zamanı eğrileri ve istasyonlardan merkez üssünün belirlenmesi (İngilizce)."
    },
    {
      "title": "Wikipedia · Shadow zone",
      "url": "https://en.wikipedia.org/wiki/Shadow_zone",
      "note": "S gölgesi 104°'nin ötesi, P gölgesi 104°–140°; Oldham 1906 ve Gutenberg 1913 (İngilizce)."
    },
    {
      "title": "Wikipedia · Moment magnitude scale",
      "url": "https://en.wikipedia.org/wiki/Moment_magnitude_scale",
      "note": "Kanamori'nin 9,1 yaklaşıklığı ve Hanks–Kanamori 1979 biçimi (9,05; dyn·cm'de 10,7), Wadati 1931, doyma, E ≈ M₀/(2 × 10⁴) yaklaşıklığı, Valdivia momenti (İngilizce)."
    },
    {
      "title": "Wikipedia · Gutenberg–Richter law",
      "url": "https://en.wikipedia.org/wiki/Gutenberg%E2%80%93Richter_law",
      "note": "log₁₀ N = a − bM; 1944 Kaliforniya ve 1949 dünya çalışmaları, b'nin yaklaşık 0,5–2 aralığı (İngilizce)."
    },
    {
      "title": "Wikipedia · Inge Lehmann",
      "url": "https://en.wikipedia.org/wiki/Inge_Lehmann",
      "note": "1936 tarihli \"P′\" makalesi ve 1929 Murchison depremi kayıtlarından iç çekirdek önerisi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Depremin başladığı saati bilmeden kaynağın ne kadar uzakta olduğunu bulabilir misin?",
    "intro": "Bir istasyonun kaydında iki belirgin başlangıç var. İkisi de aynı kırılmadan geliyor. İlk dalganın ötekini ne kadar geride bıraktığını ölç. Sonra bu tek kayıtla haritada kaç yerin mümkün olduğunu düşün.",
    "lens": "Sarı P dalgası saniyede 6 km, mavi S dalgası 3 km ilerliyor. Alt şeritte ilk çizgiden ikinciye kadar geçen saniyeleri say.",
    "practice": "Haritada aynı kayda uyan iki noktayı ayır",
    "takeaway": "İki varış saatini çıkarınca kırılmanın başlangıç saati hesaptan düşer. Bu farkı uzaklığa çevirmek için dalga hızlarını, uzaklıktan konum bulmak için de başka istasyonların ölçümlerini bilmek gerekir."
  }
};
