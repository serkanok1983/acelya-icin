window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["basinc"] = {
  "moments": {
    "Aynı yoğunluk": {
      "at": 500,
      "question": "Ağzı geniş haznede bir metre derinliğe inince sarı ibre soldakine göre kaç bölme ileride?",
      "description": "İki ibre de başlangıçtan iki bölme, yani 10 kPa ilerledi. Aralarındaki fark sıfır."
    },
    "İki kat yoğunluk": {
      "at": 500,
      "question": "Sarı ibre bir metrede dört bölme ilerledi. Solda aynı değeri hangi derinlikte okursun?",
      "description": "Dört bölme 20 kPa eder. Su her metrede 10 kPa eklediği için sol sensör iki metre derinliğe inince bu değere ulaşır."
    }
  },
  "slug": "basinc",
  "title": "Basınç: Derinlik, Pascal ve Hava Okyanusu",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki farklı sıvı sütununu aynı basınca getir. Sıvı ağırlaştıkça hangi yükseklikte dengeye ulaştığını ölç.",
  "hook": "Aynı basıncı elde etmek için iki kabı da aynı yüksekliğe kadar doldurmak gerekir mi? Bir kaptaki suyun dibine bir algılayıcı yerleştir. Hemen yanındaki kaba daha yoğun bir sıvı koy. İki algılayıcının göstergelerini eşitlemek istiyorsun. İkinci kaba ne kadar sıvı koyarsın?",
  "predict": "Sıvının yoğunluğu iki katına çıkarsa aynı basınç artışını kaç metre derinde okursun?",
  "transfer": {
    "prompt": "Suyun yoğunluğunun dörtte üçüne sahip bir sıvıyı açık bir kaba koyuyorsun. 3 metre suya denk gelmek için kaç metre gerekir?",
    "answer": "Aynı yüksekliğin yalnız dörtte üçü kadar basınç oluşur. Derinliği ters oranda artırmalısın. 3/0,75 = 4 metre gerekir."
  },
  "bigIdea": "Durgun bir sıvıda aşağı indikçe üzerine binen sıvı sütununun ağırlığı artar. Birim alana düşen ek kuvvet, <strong>yoğunluk ile derinliğin çarpımına</strong> bağlıdır.",
  "story": [
    "Galileo 1638’de yayımlanan <em>İki Yeni Bilim</em> adlı eserinde bir sarnıç tulumbasının hikâyesini anlatır. Su belli bir düzeyin altına düşünce tulumba çalışmaz. Usta, sağlam bir tulumbanın bile suyu ancak on metre kadar kaldırabileceğini söyler. Galileo su sütununun uzun bir halat gibi kendi ağırlığıyla koptuğunu düşünür. Evangelista Torricelli ise dışarıdaki havanın suyu ne kadar yukarı itebileceğini sorar. Onun tasarladığı deneyde cıva dolu, bir ucu kapalı cam tüp bir cıva çanağına ters çevrilir. Sütun yaklaşık 76 cm yükseklikte durur. Üstünde bugün Torricelli boşluğu denen, çok düşük basınçlı bir bölge kalır. Şimdi tulumbaya dön. Cıva sudan yaklaşık 13,6 kat yoğunsa aynı hava basıncı kaç metre suyu dengeler? 0,76 × 13,6 ≈ 10,3 m. Ustanın gözlemiyle bu çarpımın birbirine ne kadar yakın olduğuna bak.",
    "Paris'te genç Blaise Pascal bu fikri sınamanın yolunu düşündü: hava gerçekten bir okyanussa, bir dağın tepesinde insanın üstünde daha az hava kalır ve cıva sütunu kısalmalıdır. Deneyi Auvergne'de yaşayan eniştesi Florin Périer üstlendi. 19 Eylül 1648 sabahı saat sekizde Périer, Clermont'taki Minimler manastırının bahçesinde iki tüpte cıvayı yaklaşık 71.2 cm ölçtü. Tüplerden birini yerinde bırakıp gün boyu gözlemesi için rahiplerden Peder Chastin'e emanet etti; öbürüyle beş tanık eşliğinde, kendi tahminine göre manastırdan 500 <em>toise</em> (yaklaşık 975 m) yüksekteki Puy de Dôme'un tepesine çıktı. Orada cıva yaklaşık 62.7 cm'de durdu: 8.5 cm, yüzde 12'ye yakın bir düşüş. Ölçümü zirvede beş kez daha, rüzgârda, yağmurda, sisin içinde ve küçük şapelin çatısı altında yineledi; sonuç değişmedi. İnerken aradaki Lafon de l'Arbre'de cıva 67.7 cm'de durdu: ara yükseklik, ara değer. Aşağıdaki tüp ise, hava gün boyu açık, yağmurlu, sisli ve rüzgârlı arasında değiştiği hâlde kıpırdamamıştı: deneyin bir denetim tüpü vardı. Pascal haberi alınca Paris'teki 24–25 <em>toise</em>'lık (yaklaşık 48 m) Saint-Jacques kulesinin dibinde ve tepesinde denedi, 4.5 mm'den fazla fark buldu. Sonucu yayımlarken bir uygulamasını da yazdı: iki yerden hangisinin daha yüksekte olduğunu, birbirlerinden ne kadar uzak olurlarsa olsunlar, artık barometre söyleyebilirdi.",
    "Pascal sıvılara da aynı gözle baktı. 1650'lerin başında yazdığı, ölümünden bir yıl sonra, 1663'te yayımlanan <em>Sıvıların Dengesi Üzerine İnceleme</em>'de 'kuvvetleri çoğaltan yeni bir makine' tarif etti: her yanı kapalı, su dolu bir kabın biri öbüründen yüz kat geniş iki ağzı varsa, küçük pistonu iten bir adam büyüğünü iten yüz adamı dengeler, doksan dokuzunu yener. Bedelini de hemen yazdı: küçük piston bir pus inerse büyüğü pusun ancak yüzde biri kadar kalkar. Pascal'a göre bu, kaldıraçta, çıkrıkta ve vidada da bulunan 'değişmez düzen'di: kuvvet kaç kat büyürse yol da o kat uzar. Bu sayfanın hidrolik kaldıracındaki alan oranı da tam 100'dür. Makineyi sanayiye, 1795'te patentini alan İngiliz mucit Joseph Bramah taşıdı; bugün kriko, fren, ekskavatör ve pres aynı ilkeyle çalışır. Çok anlatılan 'Pascal'ın fıçısı' ise başka bir şeydir: su dolu bir fıçıya takılan uzun, ince boruya birkaç bardak su dökülünce fıçının patladığı öykü Pascal'ın korunmuş yazılarında geçmez; 19. yüzyıl Fransız yazarlarının 'crève-tonneau' (fıçı patlatan) adıyla anlattığı bir söylencedir. Fiziği yine de doğrudur ve sayfadaki dar boyunlu şişe onu sınar."
  ],
  "core": [
    {
      "heading": "Küçük bir sütun seç",
      "body": "Tabanda bir santimetrekarelik alan seç. Tam üzerine denk gelen sıvı sütununu düşün. Sütunu iki kat yükselttiğinde aynı alana iki kat ağırlık düşer. Aynı yükseklikte iki kat yoğun bir sıvı kullanırsan da sonuç aynıdır.",
      "more": "Basınç: alan başına kuvvet, her yöne aynı",
      "further": [
        "<strong>Basınç: alan başına kuvvet, her yöne aynı</strong> Basınç, bir yüzeye dik etkiyen kuvvetin o yüzeyin alanına oranıdır. Aynı ağırlık küçük bir alana binince basınç büyür: 60 kilogramlık biri 1 cm²'lik bir topuğa bütün ağırlığıyla basarsa altındaki basınç 5.9 MPa, yani 58 atmosfer olur. Durgun bir akışkanın ayırt edici yanı, kayma gerilmesi taşıyamamasıdır: teğet bir kuvvet görünce akar. Bu yüzden durgun akışkanın bir yüzeye uyguladığı kuvvet her zaman o yüzeye diktir. Akışkanın içinden üçgen kesitli küçük bir kama ayırıp üç yüzündeki kuvvetleri dengelersen, kama küçüldükçe ağırlığı (boyutun küpüyle) yüzey kuvvetlerinden (boyutun karesiyle) hızla küçülür ve geriye P<sub>x</sub> = P<sub>y</sub> = P<sub>n</sub> kalır: bir noktadaki basınç yöne bağlı değildir. Basınç bu yüzden bir skalerdir; kuvvete yönünü, üzerine bastığı yüzey verir. Sayfadaki sondanın sekiz oku bunun için eşit boydadır.",
        "P = F<sub>⊥</sub>/A",
        "1 Pa = 1 N/m². Standart atmosfer, 1 atm = 101 325 Pa, deniz düzeyindeki ortalamaya yakındır ve santimetrekare başına 10.1 N eder: 1 cm²'lik bir parmak ucuna 1 kilogramlık bir kütlenin ağırlığı kadar hava basar.",
        "<strong>Her metre neden aynı miktarı ekliyor?</strong> Sıvının içinden yatay bir dilim ayır. Üstten ve alttan uygulanan kuvvetlerin farkı dilimin ağırlığını dengeler. Dilimin alanını iki katına çıkarırsan bu üç kuvvet de iki katına çıkar. Alana böldüğünde aynı basınç farkını bulursun. Derinlik arttıkça basıncın her metrede ne kadar değiştiğini ρg çarpımı verir. Sabit yoğunluk ve yerçekimi için basınç grafiği bir doğru olur. Açık kapta <strong>gösterge basıncı</strong> yüzeyde sıfırdır. <strong>Mutlak basıncı</strong> bulmak için atmosfer basıncını da eklersin. U biçimli bir tüpte aynı sıvı içinde aynı düzeye iki işaret koy. Açık kollarda işaretlerin üstündeki farklı yoğunlukta iki sıvı sütununun basınç katkıları eşitse ρ₁gh₁ = ρ₂gh₂ olur. Daha yoğun sıvının sütunu neden daha kısa kalır?",
        "dP/dz = −ρg   ⇒   P(h) = P₀ + ρgh",
        "z yukarı doğru yüksekliktir, h serbest yüzeyden aşağı doğru derinlik. İkinci biçim yalnızca ρ ve g sabitken geçerlidir. Havada ρ basınçla birlikte değişir; su bile biraz sıkışır: 4 km derinlikte, yaklaşık 400 atmosferde, yoğunluğu yüzde 2 kadar artar."
      ]
    },
    {
      "heading": "Kabın yanlarını genişlet",
      "body": "Bir kabın ağzını genişletince içine daha çok su sığar. Tabanın alanını ve suyun yüksekliğini sabit tutarsan tabandaki basınç değişmez. Eğik yan yüzeyler de suya kuvvet uygular. Bütün ağırlığı tek başına tabanın taşıdığını varsayma.",
      "more": "Hidrostatik paradoks: farkı duvarlar öder",
      "further": [
        "<strong>Hidrostatik paradoks: farkı duvarlar öder</strong> Taban alanları ve su yükseklikleri aynı üç kap düşün: düz bir silindir, yukarı doğru genişleyen bir koni, dar boyunlu bir şişe. Üçünün de tabanındaki basınç ρgH, taban kuvveti ρgH·A'dır. Oysa sayfadaki konide su silindirdekinin 3.6 katı, şişede üçte birinden biraz fazlası kadardır. Çelişkiyi duvarlar çözer. Akışkan her duvara dik bastırır; Newton'un üçüncü yasasıyla duvar da akışkanı dik iter. Silindirin düşey duvarı yalnızca yatay iter. Koninin yatık duvarı suyu yukarı iter ve ağırlığın bir kısmını taşır; şişenin omzu suyu aşağı bastırır ve tabana ağırlığından fazla yük bindirir. Akışkanlar mekaniğinin kısa kuralı: eğik bir yüzeyin düşey kuvveti, o yüzeyle serbest yüzey düzeyi arasındaki (gerçek ya da hayalî) sıvı sütununun ağırlığına eşittir. Teraziyi ilgilendiren ise taban kuvveti değil, kabın ve sıvının toplam ağırlığıdır: duvar kuvvetleri kabın malzemesinden geçip tartıya ulaşır.",
        "F<sub>taban</sub> + F<sub>duvar,z</sub> = W,   F<sub>duvar,z</sub> = ∫ ρg(H − y) dA(y)",
        "A(y), y yüksekliğindeki yatay kesit alanıdır. Kap yukarı genişliyorsa dA > 0 ve duvar sıvıyı yukarı iter; daralıyorsa dA < 0 ve aşağı bastırır. Gösterge basıncı kullanılır: P₀ hem serbest yüzeye hem kabın dışına etkiyip sadeleşir.",
        "<strong>Pascal ilkesi: kuvvet kazanılır, iş kazanılmaz</strong> P = P₀ + ρgh'de yüzeydeki P₀'ı artırırsan sıvının her noktasındaki basınç aynı miktarda artar. <strong>Pascal ilkesi</strong> budur: kapalı, durgun ve sıkıştırılamaz bir akışkanda bir noktaya eklenen basınç her noktaya ve kabın bütün duvarlarına azalmadan iletilir. Küçük pistona F₁ uygularsan yağa F₁/A₁ kadar basınç eklenir; bu basınç büyük pistonu A₂ alanıyla iter ve F₂ = F₁·A₂/A₁ doğar. Çapı on kat büyük piston kuvveti yüz kat büyütür. Bedeli yoldur: yağ sıkışmadığından küçük pistonun ittiği A₁Δx₁ hacmi büyük silindire geçer ve A₂Δx₂'ye eşittir. Kuvvet çarpı yol, yani iş, iki yanda aynıdır; kaldıraç ve makara da aynı takası yapar. Gerçek bir krikoda her vuruştan sonra çek valf yükü tutar, pompa depodan yeniden yağ emer. Sayfa bir ayrıntıyı daha hesaba katar: büyük silindirde yükselen yağ sütunu da bir ağırlıktır ve araç 10 cm kalktığında gereken kuvveti binde dört artırır.",
        "F₂/F₁ = A₂/A₁ = (d₂/d₁)²,   A₁Δx₁ = A₂Δx₂,   F₁Δx₁ = F₂Δx₂",
        "d₁ ve d₂ piston çaplarıdır. Sayfanın varsayılanı 3 cm ve 30 cm: oran 100, 1500 kg'lık aracı (14.7 kN) 147.2 N tutar; karşılığında her 10 cm'lik vuruş aracı 1 mm kaldırır."
      ]
    },
    {
      "heading": "İbrenin sıfırını bul",
      "body": "Yüzeyde sıfır gösteren bir ölçer, hava basıncının üstüne suyun ne kadar eklediğini bildirir. Mutlak basıncı ararken yüzeydeki hava basıncını da ekle. İki derinliği karşılaştırırken ortak katkı çıkarma işleminde silinir.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Hava okyanusu: barometre ve ölçek yüksekliği</strong> <strong>Torricelli barometresinde</strong> ters çevrilmiş tüpün tepesi boştur ve sütunu dışarıdaki hava basıncı taşır: h = P/(ρg). Deniz düzeyinde bu, cıvada 760 mm, suda 10.3 m eder. Hava ise sıkışır; yoğunluğu basınçla birlikte azalır. İdeal gaz yasasından ρ = PM/(RT) yazıp hidrostatik denkleme koyunca dP/P = −dz/H çıkar; H = RT/(Mg) <strong>ölçek yüksekliğidir</strong>. Sıcaklık sabitse çözüm üsteldir: her H yükselişte basınç e ≈ 2.718 kat düşer; 15 °C'de H = 8.43 km. Bu sayı, hava deniz düzeyindeki yoğunluğunda (1.225 kg/m³) sıkıştırılamaz olsaydı atmosferin kalınlığına da eşittir: P₀/(ρ₀g). Gerçek troposfer ortalamada her kilometrede 6.5 K kadar soğur; <strong>Uluslararası Standart Atmosfer</strong> (ISA) bu düşüşü içerir. Soğuk hava aynı basınçta daha yoğun olduğundan basınç izotermal modelin öngördüğünden hızlı düşer: Everest'te ISA 31.44 kPa, izotermal model 35.49 kPa verir. Sayfadaki formül yalnızca 0–11 km için geçerli, ortalama bir modeldir; hava durumunu ve enlemi bilmez.",
        "P = P₀e<sup>−z/H</sup>,  H = RT/(Mg);   ISA: P = P₀(1 − Lz/T₀)<sup>g₀M/(RL)</sup>",
        "T₀ = 288.15 K, L = 6.5 K/km, M = 0.02896 kg/mol, g₀ = 9.80665 m/s²; üs g₀M/(RL) = 5.256. L → 0 limitinde ISA formülü izotermal üstele döner.",
        "<strong>Koninin duvarı ne kadar su taşır?</strong>",
        "Atölyede yukarı doğru genişleyen koniyi seç. Taban yarıçapı 1 m. Tabandan y metre yukarıda yarıçap r(y) = 1 + y/6 metre. Kabı 10 m yüksekliğe kadar tatlı suyla doldur. Yoğunluk 998 kg/m³, g = 9,81 m/s². Tabanın taşıdığı kuvveti ve suyun ağırlığını ayrı ayrı hesapla. Aradaki farkı eğik duvarın düşey kuvvetinden bulabilir misin?",
        "Önce kabın üstünü kâğıtla ört. Taban hesabı için derinliği ve taban alanını bilmen yeterli. Gösterge basıncı 998 × 9,81 × 10 = 97.903,8 Pa. Alan π m². Bu iki sayıyı çarptığında F<sub>taban</sub> ≈ 307,6 kN bulursun.",
        "Şimdi kabın tamamını aç. Her yatay dilimin alanı farklı. Yükseklikleri metre cinsinden alarak V = π∫₀¹⁰ (1 + y/6)² dy = 2π[(8/3)³ − 1] ≈ 112,865 m³ bul. Suyun ağırlığı W = ρgV ≈ 1.105 kN. Bu, tabanın taşıdığının yaklaşık 3,6 katı.",
        "Duvar: y ile y + dy arasındaki halkada gösterge basıncı ρg(10 m − y)'dir. Yatık duvar suyu yüzeyine dik, içeri ve yukarı doğru iter; düşey bileşen, halkanın yatay izdüşüm alanıyla hesaplanır: dA = d(πr²) = 2πr·r′dy = (π/3)(1 + y/6)dy. Böylece F<sub>duvar,z</sub> = (π/3)ρg∫₀¹⁰ (10 − y)(1 + y/6) dy.",
        "İntegrali aç: (10 − y)(1 + y/6) = 10 + (2/3)y − y²/6, belirli integrali 100 + 100/3 − 1000/18 = 77.778 m³. F<sub>duvar,z</sub> = (π/3) × 9790.38 N/m³ × 77.778 m³ = 797.4 kN, yukarı doğru. Birim denetimi: (N/m³)·m³ = N.",
        "Tabanla duvarın suya uyguladığı kuvvetlerin düşey bileşenlerini topla. 307,6 + 797,4 = 1.105,0 kN suyun ağırlığını dengeler. Dilersen hacimle de kontrol edebilirsin. Kabın içindeki dik silindirin dışında 112,865 − 10π ≈ 81,449 m³ su kalır. Bunun ağırlığı 797,4 kN. Atölyedeki oran kartında tabanın payını 0,278 olarak görürsün.",
        "Kabın dibindeki su 97,9 kPa gösterge basıncı oluşturur. Bunun tabana uyguladığı 307,6 kN, suyun 1.105 kN’luk ağırlığının yalnızca bir kısmıdır. Yukarı doğru genişleyen duvarın suya uyguladığı kuvvetin düşey bileşeni kalan 797,4 kN’u taşır. Dar boyunlu kapta bu bileşenin yönü tersine döner."
      ]
    }
  ],
  "lab": {
    "intro": "Önce aynı sıvı içinde yeri değiştir. Ardından sıvının cinsini ve kuvvetin yayıldığı alanı değiştirerek hangi ölçünün korunduğunu araştır.",
    "experiments": [
      {
        "title": "Aynı derinlikte dolaş",
        "predict": "Sondayı tabana paralel kaydırdığında kabın biçimi değişse bile ibre yerinde kalır mı?",
        "do": "Varsayılan ayarlarda (Tatlı su, Silindir, H = 10.0 m) sondayı sıvının içinde yatay sürükle ve Mutlak basınç kartını izle; sonra Sonda derinliği h'yi 10.00 m'ye getir. Ardından Kap biçimi menüsünden sırayla Yukarı genişleyen koni, Dar boyunlu şişe ve Eğik tüp'ü seç; her birinde taban kuvvetini, sıvının ağırlığını ve tablodaki duvar kuvvetini oku.",
        "observe": "5.00 m'de sonda 150.3 kPa (1.483 atm) gösterir; yatay sürükleyince sayı kıpırdamaz. 10.00 m'de 199.2 kPa = 1.966 atm, gösterge basıncı 97.9 kPa. Dört kapta da taban kuvveti 307.6 kN'dur. Ağırlık W silindirde 307.6 kN, konide 1.105 MN, şişede 113.0 kN, eğik tüpte 307.6 kN; F<sub>taban</sub>/W 1.000, 0.278, 2.723 ve 1.000. Duvarların düşey kuvveti 0.0 N, +797.4 kN, −194.6 kN ve 0.0 N; F<sub>taban</sub> + F<sub>duvar</sub> − W satırı hep 0.0 N.",
        "explain": "Aynı su ve aynı yüzey basıncıyla, tabanda ρgH = 97,9 kPa her kapta aynıdır. Taban alanları da eşit olduğu için taban kuvvetleri eşittir. Farkı duvarlar kapatır. Koninin yatık duvarı, tam üstündeki 'sarkan' suyun ağırlığını (797.4 kN) yukarı iterek taşır; şişenin omzu suyu 194.6 kN ile aşağı bastırır, bu yüzden taban ağırlığın 2.7 katını görür. Eğik tüpte sarkan ve karşı duvarların kuvvetleri birbirini götürür; eksen boyunca uzanan 10.64 m'lik sütun değil, 10 m'lik düşey derinlik sayılır.",
        "id": "deney-kabin-bicimi-taban-basincini-degistirir-mi"
      },
      {
        "title": "Yağın yoğunluğunu bul",
        "predict": "Aynı seviyede basınçları eşitleyen iki sıvıdan hangisinin yüzeyi daha yüksekte olur?",
        "do": "U-tüpü manometre bölümünde Sıvı çifti Su + zeytinyağı iken Durum kartı 'Dengede' yazana dek birkaç saniye bekle; h₁, h₂ ve Serbest yüzeyler arası farkı oku. Sonra Su + bilinmeyen yağ'ı seç, ölçümü yinele, ρ₂ = ρ₁h₁/h₂'yi kendin hesapla ve en sonda Gerçek değeri göster düğmesine bas.",
        "observe": "Zeytinyağında h₁ = 13.75 cm, h₂ = 15.00 cm; yağın yüzeyi suyunkinden 1.25 cm yukarıdadır; durum satırı 998 × 13.75 / 15.00 = 915 kg/m³ yazar, tablonun ρ₂ satırındaki Fark 0.00 %'dir. Bilinmeyen yağda h₁ 12.93 cm'ye iner, fark +2.07 cm'ye çıkar; tablo 860 kg/m³ ölçer, gerçek değer düğmeye basana dek '?' kalır, sonra 860 kg/m³ görünür. P<sub>A</sub> − P<sub>B</sub> 0.0 Pa'ya iner; salınım periyodu iki çiftte 1.090 s ve 1.082 s'dir, ölçülen ve kuramsal değer aynı.",
        "explain": "A ve B aynı sıvının (suyun) içinde ve aynı düzeyde olduğundan basınçları eşittir; üstlerindeki sütunlar da eşit basınç yapmalıdır: ρ₁gh₁ = ρ₂gh₂. Hafif yağ aynı basıncı daha uzun bir sütunla verir, bu yüzden yüzeyi yukarıda kalır. Elle hesap 998 × 12.93 / 15.00 = 860.3 kg/m³ verir. Duyarlılığa dikkat: h₁'i 1 mm yanlış okumak ρ₂'yi 6.7 kg/m³ (yüzde 0.8) kaydırır. Sönüm, salınımın ne kadar süreceğini belirler ve periyodu √(1 − ζ²) çarpanı üzerinden biraz uzatır (sönümsüz zeytinyağı çiftinde 1.040 s olurdu); denge yüksekliklerini ise hiç etkilemez.",
        "id": "deney-bilinmeyen-yagi-tartmadan-tart"
      },
      {
        "title": "İki pistonun yolu",
        "predict": "Büyük pistonda kuvvet yüz katına çıkarsa hareket mesafesine ne olur?",
        "do": "Hidrolik kaldıraç bölümünde varsayılan ayarlarla (Pompa kursu s = 10 cm, Hedef yükseklik 10 cm) kartları oku, sonra Hedefe kadar pompala'ya bas ve sayaç durana dek bekle. Ardından Küçük piston çapı d₁'i 6.0 cm yap.",
        "observe": "Başta alan oranı 100.0, F₁ = 147.2 N, yük 14.7 kN, yağ basıncı 208.2 kPa. Pompalama 100.0 / 100 vuruşta biter: Σd₁ = 10.000 m, yükseliş 10.000 cm. Giren iş 1474.52 J, çıkan iş 1474.52 J (Fark 0.00 %); bunun +3.02 J'ü yağın potansiyel enerjisi, kalan 1471.50 J aracın mgd₂'si. F₁ 147.8 N'a çıkmıştır: kuvvet kazancı 99.59, ideal 100.00 (−0.41 %). d₁ = 6 cm'de oran 25 olur, kart 588.6 N ister ve durum satırı 'Kuvvet yetmiyor' der: sınır 250 N.",
        "explain": "Başta iki piston aynı düzeydeyken yağın gösterge basıncı ikisinde de mg/A₂ = 208.2 kPa'dır; küçük piston bunu yüz kat küçük alanla, yüz kat küçük kuvvetle dengeler. Yağ sıkışmadığından her 10 cm'lik vuruş aracı 1 mm kaldırır: kuvvetteki yüz kat kazanç yoldaki yüz kat kayıptır, iş korunur. Fazladan 3.02 J, büyük silindire taşınıp 10 cm'lik bir sütun oluşturan yağın potansiyel enerjisidir; aynı sütun F₁'i 0.6 N artırır. Çapı iki katına çıkarmak alanı, dolayısıyla kuvveti dört katına çıkarır.",
        "id": "deney-pascal-in-yuz-adami-147-n-ile-bir-otomobil"
      },
      {
        "title": "Havayı sıvıyla tart",
        "predict": "Aynı hava basıncını dengeleyen su ve cıva sütunlarından hangisi daha uzundur?",
        "do": "Barometre ve yükseklik bölümünde Deniz düzeyi'nde sütunları ve tabloyu oku; Su buharının basıncını hesaba kat kutusunu işaretle, sonra yeniden kaldır. Ardından Everest · 8849 m ve 11 km düğmelerine sırayla bas.",
        "observe": "Deniz düzeyinde cıva 759.7 mm, su 10.349 m; basınç 760.0 mmHg; sütun oranı 13.622, yoğunluk oranına eşit. Buhar açılınca su sütunu 10.111 m'ye kısalır, oran −2.31 % sapar. Everest'te 230.63 K (−42.5 °C), 31.44 kPa, yani deniz düzeyinin yüzde 31.03'ü; cıva 235.7 mm, su 3.211 m, hava yoğunluğu 0.475 kg/m³. İzotermal model 35.49 kPa (+12.88 %) verir; sayısal tümleme ISA formülüyle 0.00 % uyuşur. 11 km'de 22.63 kPa, izotermal fark +21.51 %.",
        "explain": "Sütunu üstündeki havanın ağırlığı taşır, h = P/(ρg); bu yüzden su sütunu cıvanınkinden 13.6 kat uzundur. 759.7 mm'nin 760 olmaması hata değildir: mmHg birimi g₀ = 9.80665 m/s² ile tanımlıdır, sayfadaki sütun ise g = 9.81 ile hesaplanır. Tüpün tepesindeki su buharı 2.34 kPa'lık karşı basınçla su sütununu 23.9 cm kısaltır. Everest'te basınç üçte bire iner; izotermal model fazla verir, çünkü gerçek hava yukarıda soğur ve aynı basınçta daha yoğun olur.",
        "id": "deney-torricelli-nin-iki-tupu-ve-everest-in-havasi"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir atın atardamarında 2.5 metre",
      "body": "İngiliz rahip ve doğabilimci Stephen Hales, 1733'te yayımladığı <em>Haemastaticks</em>'te sırtüstü bağlanmış bir kısrağın uyluk atardamarına pirinç bir boruyla 9 ayak (2.7 m) uzunluğunda cam bir tüp bağladığını anlatır. Kan tüpte kalbin sol karıncığının 8 ayak 3 inç, yaklaşık 2.5 metre üstüne çıktı ve her nabızda 5–10 cm inip kalktı: kan basıncının ilk ölçümü. Tüpü kısaltmanın yolu cıvaydı: 1828'de Jean Poiseuille kan basıncını cıvalı bir U-tüpü manometresiyle ölçtü; tansiyonu bugün hâlâ mmHg ile söylememizin kökü budur. Cıva kandan yaklaşık 13 kat yoğun olduğundan bugünkü 120 mmHg'lik büyük tansiyon, cam bir boruda yaklaşık 1.5 m'lik kan sütunu demektir."
    },
    {
      "title": "Everest'in tepesinde bir ölçüm: model yüzde yedi eksik",
      "body": "24 Ekim 1981'de Amerikan Everest Tıbbi Araştırma Seferi'nden hekim Christopher Pizzo zirvede barometreyi okudu: 253.0 mmHg (33.7 kPa). Tek bir okumaydı, ama 5400 m'deki ana kampın 35 günlük ortalaması (400.4 mmHg) da yüksekti. Sayfadaki standart atmosfer zirve için 235.8, ana kamp için 384.0 mmHg verir. West ve arkadaşlarına (1983) göre başlıca neden enlemdir: 2 ile 16 km arasında basınç ekvatora yakın yerlerde daha yüksektir. Mevsim de rol oynar: zirve yüksekliğinde yaz ortasında basınç kıştakinden yaklaşık 11.5 mmHg fazladır. Bu fark önemlidir: zirvede oksijen basıncı insanın dayanabileceği sınırdadır, yazarlara göre günlük basınç değişimleri bile en yüksek oksijen alımını etkiliyor."
    },
    {
      "title": "Yarım metrelik bir küreyi bir arada tutan hava",
      "body": "Otto von Guericke’nin Magdeburg gösterisinde, aralarındaki hava boşaltılmış iki bakır yarıküreyi iki yanda sekizer at çekti. Peki bu çekişte hangi alanı kullanırsın? Eğri yüzeyin her parçasındaki kuvveti ayırma doğrultusuna yansıttığında geriye yarıkürenin dairesel izdüşümü kalır. Çapı 50 cm alırsan alan π × 0,25² ≈ 0,196 m². İçerisi tümüyle boş olsaydı yaklaşık 101 kPa dış basınç 20 kN’a yakın bir kuvvet oluştururdu. İçeride kalan hava basınç farkını azalttığı için bu değer bir üst sınırdır."
    }
  ],
  "worked": {
    "title": "Daha kısa bir sütun",
    "prompt": "Suya göre 1,5 kat yoğun bir sıvıda kaç metre derinlik, 3 metre suyla aynı basınç artışını verir?",
    "result": "Gereken derinlik 30/15 = 2 metredir. Daha yoğun sıvının daha kısa sütunu yeter.",
    "steps": [
      "Bu modelde her metre su basıncı 10 kPa artırıyor. Üç metrede artış 30 kPa.",
      "İkinci sıvıda her metre 1,5 × 10 = 15 kPa ekler."
    ]
  },
  "misconceptions": [
    {
      "myth": "Geniş bir kap ya da uzun bir göl tabana daha büyük basınç yapar; büyük bir gölü tutan baraj, küçük bir gölünkinden daha güçlü olmalıdır.",
      "truth": "Aynı yoğunluktaki suyun 10 m derinlikte oluşturduğu gösterge basıncı, su ister dar bir boruda ister kilometrelerce uzanan bir gölde dursun, 97.9 kPa'dır. Suyu 10 m derinliğe kadar tutan iki baraj, arkalarındaki göl ne kadar uzun olursa olsun, metre genişlik başına aynı yatay kuvveti görür: ½ρgH² = 489.5 kN. Gölün uzunluğu değil derinliği önemlidir. Barajlar dibe doğru kalınlaşır, çünkü basınç derinlikle doğrusal büyür. Sayfada koniyle silindiri karşılaştır: su 3.6 kat fazla, taban basıncı aynı."
    },
    {
      "myth": "Basınç yalnızca aşağı doğru etkir; derindeki bir cisme yalnızca üstündeki su bastırır.",
      "truth": "Bir noktadaki basınç her yönde aynıdır ve her yüzeye dik etkir: aşağı, yana ve yukarı bakan yüzeylere aynı büyüklükte. Sayfadaki sondanın sekiz oku bu yüzden eşittir; şişenin omzunu yukarı iten de aynı basınçtır. Kaldırma kuvveti de buradan doğar: batmış bir cismin alt yüzü üst yüzünden daha derinde olduğu için yukarı doğru basınç aşağı doğru basınçtan büyüktür."
    },
    {
      "myth": "Hidrolik kaldıraç enerji üretir; küçük bir kuvvetle büyük bir kuvvet bedavaya elde edilir.",
      "truth": "Kuvvet çoğalır, iş çoğalmaz. Sayfadaki krikoda 147 N'luk itme 14.7 kN'luk aracı kaldırır, ama küçük piston 10 m giderken araç yalnızca 10 cm kalkar. Giren iş 1474.52 J, çıkan iş de 1474.52 J'dür: 1471.50 J aracın, 3.02 J büyük silindire taşınan yağın potansiyel enerjisi. Gerçek bir krikoda sürtünme ve sızıntı yüzünden giren iş çıkandan biraz fazladır, hiçbir zaman az değil."
    },
    {
      "myth": "Pipet ya da emme tulumbası suyu 'çeker'; yeterince güçlü bir pompa suyu istediği yüksekliğe emebilir.",
      "truth": "Emme bir çekme değildir: pompa borudaki havayı boşaltır, suyu dışarıdaki atmosfer basıncı borunun içine iter. Kusursuz bir boşluk bile suyu en fazla P₀/(ρg) kadar, deniz düzeyinde yaklaşık 10.3 m yükseltebilir; sayfanın su barometresi 10.349 m, su buharını hesaba katınca 10.111 m gösterir. Galileo'nun ustasının 'on sekiz braccio' sınırı budur; gerçek pompalarda borudaki kayıplar ve düşük basınçta kaynamaya başlayan su yüzünden pratik sınır daha da aşağıdadır. Daha derin kuyularda pompa suyun içine indirilir ve suyu aşağıdan iter."
    }
  ],
  "glossary": [
    {
      "term": "Basınç (P)",
      "definition": "Bir yüzeye dik etkiyen kuvvetin alana oranı, P = F⊥/A; skaler bir niceliktir, SI birimi pascaldır (1 Pa = 1 N/m²)."
    },
    {
      "term": "Mutlak ve gösterge basıncı",
      "definition": "Mutlak basınç boşluğa göre ölçülür; gösterge basıncı, P − P₀, atmosfer basıncının üstündeki kısımdır. Sıvıda h derinlikte gösterge basıncı ρgh'dir."
    },
    {
      "term": "Pascal ilkesi",
      "definition": "Kapalı, durgun ve sıkıştırılamaz bir akışkanın bir noktasındaki basınç değişiminin akışkanın her noktasına ve kabın duvarlarına azalmadan iletilmesi."
    },
    {
      "term": "Hidrostatik paradoks",
      "definition": "Aynı sıvı, derinlik ve yüzey basıncında taban basıncı kap biçiminden bağımsızdır. Taban alanları da eşitse taban kuvvetleri eşittir. Sıvı ağırlıklarındaki farkı duvar kuvvetlerinin düşey bileşenleri karşılar."
    },
    {
      "term": "Manometre",
      "definition": "Bir basınç farkını sıvı sütunlarının yükseklik farkından okuyan alet; U-tüpü en basit biçimidir."
    },
    {
      "term": "Barometre",
      "definition": "Atmosfer basıncını ölçen alet; Torricelli barometresinde ters çevrilmiş tüpteki sıvı sütununu hava basıncı taşır, h = P/(ρg)."
    },
    {
      "term": "Ölçek yüksekliği (H)",
      "definition": "İzotermal bir atmosferde basıncın e ≈ 2.718 kat azaldığı yükseklik, H = RT/(Mg); 15 °C'de yaklaşık 8.4 km."
    },
    {
      "term": "Milimetre cıva (mmHg)",
      "definition": "0 °C'deki cıvanın standart yerçekiminde 1 mm'lik sütununun yaptığı basınç, 133.322 Pa; 760 mmHg yaklaşık 1 atm'dir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede P = P₀ + ρgh bir formüldür; üniversitede bir vektör denkleminin özel hâlidir. <strong>Fizik I</strong>'in akışkanlar bölümünde ve <strong>Akışkanlar Mekaniği</strong> derslerinde durgun akışkanın denge koşulu ∇P = ρg diye yazılır: basıncın gradyanı birim hacme düşen dış kuvvete eşittir ve eş basınç yüzeyleri etkin yerçekimine diktir. Bu tek satır sayfadaki her şeyi ve fazlasını verir. Düzgün ivmelenen bir tankta g yerine g − a gelir ve serbest yüzey eğilir; ω açısal hızıyla dönen bir kovada merkezkaç terimi eklenir ve yüzey bir paraboloide döner: z = ω²r²/(2g). Düzlem ve eğri yüzeylere etkiyen kuvvetlerin, basınç merkezinin ve yüzen cisimlerin kararlılığının hesabı bu denklemin yüzey integralleridir; çözümlü örnekteki koni bunun küçük bir örneğidir. Akışkan hareket edince denklem Euler denklemine, ρ Dv/Dt = −∇P + ρg, viskozite eklenince Navier–Stokes denklemine büyür; durgunluk, hızın sıfır olduğu özel durumdur.",
      "<strong>Atmosfer Bilimleri</strong>nde basınç neredeyse bir yükseklik ölçüsüdür. Hidrostatik denklem ideal gaz yasasıyla birleşince iki basınç yüzeyi arasındaki kalınlığı o katmanın ortalama sıcaklığına bağlayan <em>hipsometrik denklem</em> çıkar, z₂ − z₁ = (R<span class=ov>T</span>/Mg)·ln(P₁/P₂): sıcak hava sütunu daha kalındır ve hava haritalarındaki 500 hPa yüzeyinin yüksekliği sıcak ve soğuk hava kütlelerini bu yüzden gösterir. <strong>Sıkıştırılabilir akışkanlar</strong> konusunda yükselen hava genleşip soğur ve kuru adyabatik sıcaklık düşüşü g/c<sub>p</sub> ≈ 9.8 K/km çıkar; gerçek ortalamanın 6.5 K/km'de kalmasının bir nedeni, yoğuşan su buharının bıraktığı gizli ısıdır. Yıldızların iç yapısı da aynı dengeyle, dP/dr = −Gm(r)ρ/r², hesaplanır. <strong>Fizyoloji</strong>de hidrostatik basınç dolaşımın bir parçasıdır: ayakta duran birinin ayaklarında, kalbin yaklaşık 1.3 m altındaki kan sütunu damar basıncına 100 mmHg kadar ekler, her 10 cm yaklaşık 8 mmHg. Tansiyon bu yüzden kalp düzeyindeki üst koldan ölçülür. Manşetli ölçümü 1896'da Scipione Riva-Rocci geliştirdi; Nikolay Korotkov 1905'te manşet inerken stetoskopla duyulan sesleri tarif etti ve bugünkü 120/80'in iki sayısını okumayı mümkün kıldı."
    ],
    "topics": [
      "Fizik I: akışkanlar statiği",
      "Akışkanlar Mekaniği: eğri yüzeylere hidrostatik kuvvet",
      "Dönen ve ivmelenen kaplar",
      "Euler ve Navier–Stokes denklemleri",
      "Sıkıştırılabilir akışkanlar ve adyabatik atmosfer",
      "Atmosfer Bilimleri: hipsometrik denklem",
      "Fizyoloji: kan basıncı ve ölçümü",
      "Yıldızlarda hidrostatik denge"
    ]
  },
  "quiz": [
    {
      "question": "Metrede 8 kPa ekleyen bir sıvının yüzeyinden 2,5 m aşağı inildiğinde basınç artışı ne olur?",
      "answer": 1,
      "options": [
        "10 kPa",
        "20 kPa",
        "16 kPa",
        "24 kPa"
      ],
      "explanation": "Her metre için 8 kPa eklendiğinden artış 2,5 × 8 = 20 kPa olur."
    },
    {
      "question": "Varsayılan krikoda (d₁ = 3 cm, d₂ = 30 cm, kurs 10 cm) küçük pistonun çapını 6 cm'ye çıkarırsan, aracı tutmak için gereken kuvvet ve aracı 10 cm kaldırmak için gereken vuruş sayısı nasıl değişir?",
      "options": [
        "Kuvvet 2 katına çıkar, vuruş sayısı yarıya iner",
        "Kuvvet 4 katına çıkar, vuruş sayısı dörtte bire iner",
        "Kuvvet 4 katına çıkar, vuruş sayısı değişmez",
        "Kuvvet dörtte bire iner, vuruş sayısı 4 katına çıkar"
      ],
      "answer": 1,
      "explanation": "Alan çapın karesiyle büyür: A₁ dört kat artar, A₂/A₁ 100'den 25'e iner ve F₁ = mg·A₁/A₂ 147.2 N'dan 588.6 N'a çıkar. Her vuruş dört kat fazla yağ ittiği için araç vuruş başına 1 mm yerine 4 mm kalkar; 100 yerine 25 vuruş yeter. Kuvvet çarpı yol, yani iş, değişmez. Sayfada Vuruş kartı 0.0 / 25 gösterir, ama 250 N'luk sınırın yetmediğini de söyler."
    },
    {
      "question": "Sıcaklığı her yükseklikte 15 °C olan izotermal bir atmosferde (ölçek yüksekliği H = 8.43 km) basınç hangi yükseklikte deniz düzeyindekinin yarısına iner?",
      "options": [
        "Yaklaşık 4.2 km",
        "Yaklaşık 5.8 km",
        "Yaklaşık 8.4 km",
        "Yaklaşık 11 km"
      ],
      "answer": 1,
      "explanation": "P = P₀e<sup>−z/H</sup> = P₀/2 için z = H·ln 2 = 8.43 km × 0.693 ≈ 5.85 km. 8.4 km, basıncın yarıya değil e kat, yani yüzde 37'ye indiği yüksekliktir; 4.2 km ise doğrusal bir düşüş varsayar. Gerçek hava yukarıda soğuduğu için basınç biraz daha hızlı düşer: sayfada İrtifa z'yi 5477 m'ye getir, P/P₀ kartı 50.00 % gösterir."
    }
  ],
  "next": [
    {
      "href": "kaldirma-kuvveti.html",
      "title": "Kaldırma Kuvveti: Arşimet İlkesi ve Yüzme",
      "why": "Batmış bir cismin alt yüzü üst yüzünden daha derindedir; bu basınç farkının yüzey boyunca toplamı, yerini aldığı sıvının ağırlığıdır. Arşimet ilkesi P = P₀ + ρgh'nin bir cisim üzerinden integralidir."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği: Akış, Kayıp ve Pompa",
      "why": "Akışkan hareket edince basınç hıza da bağlanır: Bernoulli denklemi, Torricelli'nin boşalma yasası ve kan basıncını cıvalı manometreyle ölçen Poiseuille'ün adını taşıyan viskoz akış yasası."
    },
    {
      "href": "ideal-gaz.html",
      "title": "İdeal Gaz: Moleküllerden Basınca",
      "why": "Gazın basıncı duvara çarpan moleküllerin momentumundan doğar. Barometrik formülde kullandığın ρ = PM/(RT) bağıntısının mikroskobik kökünü orada ölç."
    },
    {
      "href": "hidrolik-sistemler.html",
      "title": "Hidrolik Sistemler: Debi, Yük ve Güç",
      "why": "Pascal ilkesini çift etkili silindire taşı; pompa, kısma ve relief valfiyle hızın, basıncın ve güç kayıplarının birlikte nasıl belirlendiğini hesapla."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 14.3 Pascal's Principle and Hydraulics",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics",
      "note": "Pascal ilkesi, hidrolik krikoda ve frenlerde F₁/A₁ = F₂/A₂ bağıntısı ve sistemin aldığından fazla iş yapamayacağı notu; çözümlü fren örneğiyle (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Feynman Lectures on Physics, Cilt II, Bölüm 40: The Flow of Dry Water",
      "url": "https://www.feynmanlectures.caltech.edu/II_40.html",
      "note": "40-1 Hydrostatics: kayma gerilmesi taşımayan akışkanda basıncın her yönde aynı olduğu ve birim hacme düşen basınç kuvvetinin −∇p olduğu; ardından akan akışkanlar (İngilizce, lisans düzeyi)."
    },
    {
      "title": "HyperPhysics · The Barometric Formula",
      "url": "http://hyperphysics.phy-astr.gsu.edu/hbase/Kinetic/barfor.html",
      "note": "İzotermal barometrik formülün türetilişi ve küçük bir hesaplayıcı; sıcaklık düşüşünü yok saydığı için basıncı fazla tahmin ettiği notuyla."
    },
    {
      "title": "West ve ark. (1983) · Barometric pressures at extreme altitudes on Mt. Everest (PubMed)",
      "url": "https://www.ncbi.nlm.nih.gov/pubmed/6863078",
      "note": "J Appl Physiol 54(5):1188–1194. Zirvede ölçülen 253.0 mmHg, standart atmosferle karşılaştırma, enlem ve mevsim etkisi (İngilizce özet)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı basıncı elde etmek için iki kabı da aynı yüksekliğe kadar doldurmak gerekir mi?",
    "intro": "Bir kaptaki suyun dibine bir algılayıcı yerleştir. Hemen yanındaki kaba daha yoğun bir sıvı koy. İki algılayıcının göstergelerini eşitlemek istiyorsun. İkinci kaba ne kadar sıvı koyarsın?",
    "lens": "Her ibrenin kaç bölme ilerlediğini say. İbrelerin eşitlendiği anda iki algılayıcının üzerindeki sıvı yüksekliklerini karşılaştır.",
    "practice": "İki sütunu dengele",
    "takeaway": "Yüzeylerin üzerindeki hava basınçları eşitse iki sıvıda aynı gösterge basıncı için yoğunlukla derinliğin çarpımını eşitle. Kabın ne kadar sıvı aldığı bu eşitliğe girmez."
  }
};
