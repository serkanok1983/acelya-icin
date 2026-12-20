window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mol-ve-stokiyometri"] = {
  "predict": "Seçtiğin B sayısıyla kaç A₂B oluşur? Son üründen sonra hangi tanecikten kaç tane boşta kalır?",
  "transfer": {
    "prompt": "Amonyak için N₂ + 3 H₂ → 2 NH₃ denklemi veriliyor. 2 mol N₂ ile 3 mol H₂ var. Bir arkadaşın 2 mol daha azot alınca ürünün iki katına çıkacağını söylüyor. Ona hangi iki hesabı gösterirsin? Ürünü gerçekten iki katına çıkarmak için ne eklerdin?",
    "answer": "Başlangıçtaki azot 4 mol, hidrojen yalnız 2 mol amonyağa yeter. Azot eklemek ikinci sınırı değiştirmez. Ek olarak 3 mol H₂ alırsam elimdeki 2 mol N₂’nin tamamını kullanabilir ve en çok 4 mol NH₃ elde edebilirim."
  },
  "slug": "mol-ve-stokiyometri",
  "title": "Mol ve Stokiyometri: Atomları Tartarak Saymak",
  "field": "Kimya",
  "level": "Lise",
  "minutes": 40,
  "tagline": "Sekiz A ile kaç ürün çıkar? Bir B’yi ayırıp yeniden say. Ardından aynı hesabı gramla verilen iki gaza uygula.",
  "hook": "Bir taneciği geri aldın. Nasıl oldu da aynı miktarda ürün çıktı? Her ürün için iki A ve bir B gerekiyor. Elinde sekiz A ile beş B var. İlk sayımdan sonra bir B’yi ayırıp başa dön. Ürün sayısını hangi tanecikler belirliyor?",
  "bigIdea": "Bir mol, saydığın türden tam 6,022 140 76 × 10²³ tanecik içerir. Her türün sayısını aynı sayıyla çarparsan aralarındaki oran korunur. Bu yüzden iki A ile bir B’nin oluşturduğu bir A₂B’yi, iki mol A ile bir mol B’den oluşan bir mol A₂B olarak da okuyabilirsin.",
  "story": [
    "Bir kavanoz vidayı saymak istiyorsun. On vida 23 gram geliyorsa aynı tür vidaların 230 gramlık bir avucunda yaklaşık yüz vida beklersin. Vidaların kütleleri birbirinden biraz farklıysa ikinci avuçta tam yüz tane bulamayabilirsin. Atölyedeki pirinç taneleri bu farkı görünür kılar.",
    "Şimdi bir su örneğine geç. Suyu oluşturan hidrojenle oksijenin kütlelerini bilmek, bir moleküldeki atomları saymaya yeter mi? Hidrojen atomunun oksijen atomuna göre ne kadar hafif olduğunu da bilmen gerekir. Tarih boyunca formülleri bulma işiyle bağıl atom kütlelerini belirleme işi bu yüzden iç içe ilerledi.",
    "1811’de Amedeo Avogadro aynı sıcaklık ve basınçta eşit hacimli gazlarda eşit sayıda molekül bulunduğunu öne sürdü. İdeal gazlarda geçerli olan bu bağlantı, kütle ölçümüne bir de hacim ölçümü ekledi. Stanislao Cannizzaro gazların yoğunluğundan yararlanarak atom kütlesi ile molekül kütlesinin nasıl ayrılabileceğini 1858’de anlattı. Bu yaklaşım 1860 Karlsruhe toplantısında kimyacılar arasında yayıldı.",
    "Bir oranı bilmek, kaç tanecik bulunduğunu bilmekten farklıdır. Josef Loschmidt 1865’te gazların tanecik yoğunluğunu kestirdi. Jean Perrin 1909’da Avogadro sayısı adını önerdi. Mol 1971’de SI temel birimleri arasına girdi. 20 Mayıs 2019’dan beri bir moldeki sayı tanımla sabit. Bir örnekte kaç mol bulunduğunu öğrenmek için hâlâ bir ölçüme ihtiyacın var."
  ],
  "core": [
    {
      "heading": "Gramdan mole geç",
      "body": "Bir mol H₂ yaklaşık 2 g, bir mol O₂ yaklaşık 32 g gelir. Bu değerler gazların <strong>molar kütleleri</strong>. Elindeki 6 g H₂’yi 2 g/mol değerine bölersen 3 mol H₂ bulursun. Birimler de işlemi gösterir.",
      "more": "Bir molekülün kütlesinden bir mole",
      "further": [
        "Suda bir oksijen ve iki hidrojen var. Daha hassas değerlerle M(H₂O) = (2 × 1,0080 + 15,999) g/mol = 18,015 g/mol. Böylece 36 g su yaklaşık 1,998 mol, yani 1,203 × 10²⁴ molekül eder. Toplam atom sayısı bunun üç katıdır.",
        "İyonik kristallerde formül birimini say. CuSO₄·5H₂O için beş suyu da hesaba katınca 159,602 g/mol yerine 249,677 g/mol bulursun.",
        "Bir karbon-12 atomunun kütlesinin on ikide biri atomik kütle birimi u’dur. Ortalama atom kütlesini u’ya bölünce bağıl atom kütlesi A<sub>r</sub> çıkar. Molar kütle sabiti M<sub>u</sub> = N<sub>A</sub> × u yaklaşık 1 g/mol olduğundan bir element için A<sub>r</sub> sayısı ile g/mol cinsinden molar kütle sayısal olarak hemen hemen aynıdır."
      ],
      "formula": "n = m ÷ M",
      "formulaNote": "Kütle m, molar kütle M, madde miktarı n. Tanecik sayısı için n’yi Avogadro sabiti N<sub>A</sub> ile çarp.",
      "advancedFormula": false
    },
    {
      "heading": "İki ayrı üst sınır bul",
      "body": "2 H₂ + O₂ → 2 H₂O denkleminde iki mol H₂ iki mol suya, bir mol O₂ de iki mol suya yeter. Önce her gazı öteki bolmuş gibi düşün. İkisinin de yeteceği kadar su oluşabilir. Önce tükenen gaza <strong>sınırlayıcı bileşen</strong> denir.",
      "more": "Katsayıyla bölme ve yüzde verim",
      "further": [
        "Her girenin başlangıçtaki mol miktarını denklemdeki pozitif katsayısına böl. En küçük bölüm tepkimenin en fazla ne kadar ilerleyebileceğini gösterir. Ürünün katsayısıyla çarpınca o ürünün kuramsal miktarını bulursun.",
        "İlerlemeyi ξ ile gösteririz. İşaretli katsayıları girenlerde eksi, ürünlerde artı alırsan nᵢ = nᵢ,₀ + νᵢξ olur. Dengeye ulaşan bir tepkimede ξ üst sınırın altında kalabilir. Elde edilen saf ürün miktarını kuramsal miktara bölüp 100 ile çarparsan yüzde verimi bulursun."
      ],
      "formula": "ξ<sub>en çok</sub> = min(nᵢ,₀ ÷ |νᵢ|)",
      "formulaNote": "Yalnız girenlerin bölümlerini karşılaştır. Eşitlerse girenler tam oranda bulunur.",
      "advancedFormula": true
    },
    {
      "heading": "Kalan maddeyi tart",
      "body": "Bir mol su için yaklaşık 2 g H₂ ile 16 g O₂ harcanır. Kaba daha çok gaz koyarsan ürünle birlikte artanı da tart. Kapalı kaptaki son kütleyi hesaplarken ikisini toplaman gerekir.",
      "more": "Propan örneğinde ürün, hacim ve verim",
      "further": [
        "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O modelinde 4,4 g propan ile 12,0 g oksijen var. Sadece bu tepkimenin sınıra kadar yürüdüğünü varsay. 4,4 ÷ 44,097 ≈ 0,09978 mol propan ve 12,0 ÷ 31,998 ≈ 0,3750 mol oksijen bulursun.",
        "Katsayılara bölünce 0,09978 ve 0,07500 mol çıkar. Oksijen tükenir. Yaklaşık 0,225 mol CO₂ ve 0,300 mol su oluşur. Ürünler 9,90 g ve 5,41 g gelir. Artan propan da 1,09 g. Toplam 16,40 g.",
        "0 °C ve 100 kPa’da ideal gazın molar hacmi 22,711 L/mol. Dolayısıyla CO₂ yaklaşık 5,11 L yer kaplar. Toplanan CO₂ kütlesi 8,42 g ise verim yaklaşık %85 olur."
      ],
      "formula": "V<sub>m</sub> = RT ÷ p",
      "formulaNote": "Aynı sıcaklıkta basıncı 101,325 kPa alırsan molar hacim 22,414 L/mol olur.",
      "advancedFormula": true
    },
    {
      "heading": "Orandan formüle dön",
      "body": "Bazen ürün miktarını ölçer, denklemde hangi maddenin bulunduğunu araştırırsın. Yanma ürünlerindeki karbon ve hidrojeni mol cinsinden sayarak başlangıçtaki bileşikte atomların hangi oranda birleştiğini bulabilirsin.",
      "more": "Yakma analizi ve çözeltide mol hesabı",
      "further": [
        "Yalnız C, H ve O içeren bir bileşiğin tam yanmasında her mol CO₂ bir mol C, her mol H₂O iki mol H verir. Örneğin kütlesinden karbon ve hidrojen kütlelerini çıkarınca oksijen kalır. Atomların mol miktarlarını en küçüğüne böl. 1,333 gibi bir oranı tam sayıya tamamlamak için bütün oranları üçle çarpmayı dene.",
        "En küçük tam sayı oranı basit formülü verir. Glukoz, asetik asit ve formaldehit bu açıdan CH₂O olarak yazılır. Ölçülen molar kütlenin basit formüle ait molar kütleye oranı sırasıyla 6, 2 ve 1’dir.",
        "Çözeltide n = cV ile mol miktarı bulunur. c derişim, V çözeltinin son hacmidir. Seyreltmede çözünenin miktarı korunduğundan 2 mol/L’lik stoktan 25 mL alıp 500 mL’ye tamamlarsan 0,10 mol/L elde edersin."
      ],
      "formula": "c₁V₁ = c₂V₂",
      "formulaNote": "Hacimleri aynı birimle yaz. Son hacim, stok çözeltinin hacmini de kapsar.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#ders-atolye'>Tartım ve tepkime deneylerine dön</a>. Kavanozda sayma hatasını gör. Analizde aynı hatanın formülü etkileyip etkilemediğini, tepkime hesabında ise gram ile mol arasındaki farkı araştır.",
    "experiments": [
      {
        "title": "Tek pirinç tanesine güvenilir mi?",
        "predict": "500 pirinç tanesini tek bir tanenin tartımından sayarsan bir sonraki kavanozda da benzer bir tahmin çıkar mı?",
        "do": "Tartarak saymak bölümünde pirinç tanesini seç. Örneği 1 yap. Yeni kavanoz düğmesine dört kez bas. Sonuncuda örneği 50’ye getir.",
        "observe": "İlk tahmin 498 tane. Dördüncü kavanozda 988, beşincide 334 bulursun. Son kavanozdan 50 tane tartınca tahmin 522 olur.",
        "explain": "Terazinin adımı 0,01 g. Yaklaşık 0,02 g gelen tek tanede yarım adım bile %25 fark yaratabilir. Büyük örnekte hem yuvarlamanın hem de tek tek tanelerin etkisi azalır.",
        "id": "deney-pirinc-tanesi-ve-0-01-g-lik-terazi"
      },
      {
        "title": "C vitamininde kesirli oran",
        "predict": "C, H ve O için 1,003 ile 1,337 ve 1,000 oranlarını bulursan hepsini hangi sayıyla çarparsın?",
        "do": "Analizden formül bölümünde askorbik asidi seç. Hata %0,2 ve ölçüm no 1 iken oranları incele. Hatayı %3 yapıp beş ölçümü karşılaştır.",
        "observe": "Üçle çarpınca basit formül C₃H₄O₃ çıkıyor. 175,9 ÷ 88,06 yaklaşık 2 olduğu için molekül formülü C₆H₈O₆. Büyük hatada yalnız beşinci ölçüm bu formülü veriyor.",
        "explain": "1,337 sayısı 4/3’e yakın. Model, en çok 10 ile çarpıp her oranın bir tam sayıya 0,1’den yakın olup olmadığını denetliyor. Ölçüm hatası bu koşulu bozabilir.",
        "id": "deney-c-vitamininin-dortte-ucu"
      },
      {
        "title": "İki ayrı başlangıç",
        "predict": "Altı H₂ ile dört O₂ molekülünde önce hangi gaz biter? 4,0 g H₂ ile 16,0 g O₂ için tahminin değişir mi?",
        "do": "Tepkime hesabında hidrojenin yanmasını seç. Çizim ve gram tablosunu karşılaştır. Tartılan ürüne 21 yaz. Ardından alüminyum ve kloru seç.",
        "observe": "Çizimde bir O₂ kalır. Gram hesabında 1,98 g H₂ kalır ve kuramsal su miktarı 18,02 g olur. 21 g girince %116,6 uyarısı çıkar. İkinci tepkimede 4,60 g Al artar.",
        "explain": "Gram tablosundaki O₂ yaklaşık yarım moldür ve yalnız bir mol H₂ tüketir. Kuramsal sınırı aşan tartımlarda ürüne karışmış başka bir madde veya hesap hatası ara.",
        "id": "deney-az-olan-mi-biter"
      },
      {
        "title": "İki standart basınç",
        "predict": "4,4 g CO₂ ile 0,2 g H₂ aynı sıcaklık ve basınçta birbirine yakın hacimler kaplayabilir mi?",
        "do": "Çözelti ve gaz bölümünde 4,4 g CO₂ için IUPAC STP, eski STP ve SATP’yi karşılaştır. H₂’yi seçip 0,2 g yap ve IUPAC STP’ye dön.",
        "observe": "CO₂ sırasıyla 2,271 L, 2,241 L ve 2,478 L kaplar. İlk koşulda H₂ için 2,253 L bulursun.",
        "explain": "İki örnekte de yaklaşık 0,1 mol gaz var. İdeal gaz modelinde aynı sıcaklık ve basınçta aynı mol miktarı eşit hacim kaplar. İki STP değeri arasındaki fark basınçtan gelir.",
        "id": "deney-hangi-stp"
      }
    ]
  },
  "wow": [
    {
      "title": "Hiçbir klor atomu 35,45 u değildir",
      "body": "Doğal klorun yaklaşık dörtte üçü ³⁵Cl (34,968 852 682 u), dörtte biri ³⁷Cl'dir (36,965 902 602 u). Tablodaki değer bolluklarla ağırlıklandırılmış ortalamadır: 01 sekmesindeki klor bölümü %75,76 için 35,4529 u verir. Bolluk doğal örnekten örneğe biraz değiştiği için CIAAW 1961'de 35,453(1) önerdiği klor için 2009'dan beri tek bir sayı değil [35,446; 35,457] aralığı veriyor."
    },
    {
      "title": "Bir bardak suda 10²⁴'ten fazla molekül",
      "body": "02 sekmesinde formül H2O iken dönüştürücüye 250 yazın: 250 g su 13,88 mol, yani 8,357 × 10²⁴ molekül ve 2,507 × 10²⁵ atomdur. Saniyede bir molekül sayan biri için evrenin bugünkü yaşı bile bunun milyonda birine yetmezdi. Terazi ve molar kütle aynı sayıyı tek bir bölmeyle verir."
    },
    {
      "title": "12 g karbon-12 artık tam 1 mol değil",
      "body": "2019'a kadar mol, 0,012 kg karbon-12'deki atom sayısıyla tanımlanıyordu; 12 g karbon-12 tanım gereği tam 1 mol ederdi. 20 Mayıs 2019'dan beri tam olan Avogadro sabitidir ve molar kütle sabiti ölçülen bir sayıya dönüştü: 1,000 000 001 05 g/mol. Fark milyarda bir düzeyindedir; hiçbir okul hesabını değiştirmez ama tanımın hangi yöne bağlandığını gösterir."
    }
  ],
  "worked": {
    "title": "Oksijeni iki katına çıkarınca su da iki katına çıkar mı?",
    "prompt": "4 g H₂ ile 32 g O₂ var. Bir hesapta bu miktarları kullan. İkincisinde oksijeni 64 g yap. 2 H₂ + O₂ → 2 H₂O tepkimesi tamamlansa her seferinde kaç gram su oluşur? H₂, O₂ ve H₂O için sırasıyla 2, 32 ve 18 g/mol kullan.",
    "steps": [
      "İlk miktarları mole çevir. 4 ÷ 2 = 2 mol H₂ ve 32 ÷ 32 = 1 mol O₂ elde edersin.",
      "Denklemdeki oran tam olarak bu. İkisi de tükenir. 2 mol su, 2 × 18 = 36 g gelir.",
      "Oksijen 64 g olunca 2 mol O₂ bulunur. Bu kadar oksijen 4 mol suya yeter. Ama elindeki 2 mol H₂ yalnız 2 mol suya yeter.",
      "Yine 36 g su oluşur. Bunun için 32 g O₂ harcandı. Kalan 32 g O₂’yi ekleyince 36 + 32 = 68 g bulursun. Başlangıçta da 4 + 64 = 68 g vardı."
    ],
    "result": "Oksijen iki katına çıkınca artan gaz miktarı değişti. Su miktarı 36 g’da kaldı. Daha fazla su için ikinci durumda hidrojen eklemek gerekir."
  },
  "misconceptions": [
    {
      "myth": "Kütlesi küçük olan giren önce biter.",
      "truth": "4,0 g H₂ ile 16,0 g O₂ örneğinde H₂ daha hafiftir. Yine de oksijen tükenir ve 1,98 g hidrojen kalır. Her girenin mol miktarını kendi katsayısına bölerek karşılaştır."
    },
    {
      "myth": "Bir mol gaz her zaman 22,4 litredir.",
      "truth": "Molar hacim RT/p'dir ve koşula bağlıdır. 22,414 L/mol 0 °C ve 1 atm için, 22,711 L/mol IUPAC'ın bugünkü STP'si (0 °C, 100 kPa) için, 24,790 L/mol 25 °C ve 100 kPa için geçerlidir. Değer yalnız ideal gaz için kimlikten bağımsızdır; gerçek gazlar biraz sapar. Hangi koşulu kullandığınızı her zaman yazın."
    },
    {
      "myth": "Basit formül bulurken 1,33 gibi oranlar 1'e yuvarlanır.",
      "truth": "1,33 değeri 4/3’e yakın. C vitamininde bütün oranları üçle çarparak C₃H₄O₃ bulursun. Kesrin güvenilir olup olmadığını ölçümü tekrarlayarak denetle."
    },
    {
      "myth": "2H₂ + O₂ → 2H₂O, 2 gram hidrojenin 1 gram oksijenle tepkimeye girdiğini söyler.",
      "truth": "10 g O₂ yaklaşık 0,3125 mol eder. Bunun için 0,6250 mol H₂ gerekir. Gram cinsinden karşılığı yalnız 1,26 g’dır. Önce kütleyi mole çevir, denklemdeki oranı uygula, sonra yeniden kütleye dön."
    }
  ],
  "glossary": [
    {
      "term": "Mol",
      "definition": "Madde miktarının SI birimi; bir mol tam olarak 6,022 140 76 × 10²³ temel tanecik (atom, molekül, iyon, formül birimi) içerir."
    },
    {
      "term": "Avogadro sabiti",
      "definition": "Bir moldeki tanecik sayısı: N<sub>A</sub> = 6,022 140 76 × 10²³ mol⁻¹; 20 Mayıs 2019'dan beri tanım gereği tamdır."
    },
    {
      "term": "Bağıl atom kütlesi (A<sub>r</sub>)",
      "definition": "Bir elementin doğal izotop karışımındaki atomlarının ortalama kütlesinin, karbon-12 atomunun kütlesinin on ikide birine oranı; birimsizdir."
    },
    {
      "term": "Molar kütle",
      "definition": "Bir mol maddenin gram cinsinden kütlesi (g/mol); formüldeki her elementin atom ağırlığı atom sayısıyla çarpılıp toplanarak bulunur."
    },
    {
      "term": "Basit (ampirik) formül",
      "definition": "Bir bileşikteki atom sayılarının en küçük tam sayılarla yazılmış oranı; molekülün gerçek büyüklüğünü söylemez (glukozun basit formülü CH₂O)."
    },
    {
      "term": "Sınırlayıcı bileşen",
      "definition": "Mol sayısının katsayısına oranı en küçük olan, bu yüzden tepkimede ilk tükenen ve ürün miktarını belirleyen giren."
    },
    {
      "term": "Yüzde verim",
      "definition": "Tartılan ürünün (gerçek verim) sınırlayıcı bileşenden hesaplanan kuramsal verime oranının yüzdesi; %100'ü aşamaz."
    },
    {
      "term": "Molarite",
      "definition": "Bir litre çözeltideki çözünen madde miktarı, c = n ÷ V; birimi mol/L, kısaca M."
    }
  ],
  "bridge": {
    "heading": "Bundan sonra ve üniversitede",
    "body": [
      "Kimyasal analizde bir çözeltideki maddeyi çöktürüp tartarak miktarını hesaplayabilirsin. Buna gravimetri denir. Titrimetride ise tepkimeye giren, derişimi bilinen çözeltinin hacmini ölçersin. Her iki yöntemde de ölçtüğün niceliği önce mole çevirir, sonra denklemdeki oranı kullanırsın.",
      "Tepkime ilerlemesi ξ, her bir türden ne kadar harcandığını tek bir sayıyla anlatır. Girenlerin başlangıçtaki mol miktarlarını katsayılarına böldüğünde en küçük bölüm ξ için bir üst sınır verir. Dengeye gelen bir sistemde gerçek değer daha düşük olabilir."
    ],
    "topics": [
      "Genel Kimya I: stokiyometri",
      "Analitik Kimya: gravimetri ve titrimetri",
      "Fizikokimya: ilerleme derecesi ve denge",
      "Kimya mühendisliği: kütle denklikleri",
      "Elektrokimya: Faraday yasası",
      "Metroloji: SI ve 2019 tanımları"
    ]
  },
  "quiz": [
    {
      "question": "2 A + B → A₂B için 6 mol A ve 4 mol B var. Tam dönüşümde ne kalır?",
      "options": [
        "2 mol A",
        "1 mol B",
        "İkisi de tükenir."
      ],
      "answer": 1,
      "explanation": "Altı mol A üç mol B ile birleşir. Başlangıçta dört mol B olduğundan bir mol B artar."
    },
    {
      "question": "4 g H₂ ile 16 g O₂’den en çok kaç gram su elde edebilirsin? Yaklaşık molar kütleler 2, 32 ve 18 g/mol.",
      "options": [
        "18 g",
        "20 g",
        "36 g"
      ],
      "answer": 0,
      "explanation": "Yarım mol O₂ yalnız bir mol H₂ tüketebilir. Bir mol su oluşur. Artan 2 g hidrojenle birlikte son kütle 20 g olur."
    },
    {
      "question": "Bir hidrokarbonun C ve H atomları 1’e 2,5 oranında. Molar kütlesi 58 g/mol. Molekül formülü hangisi?",
      "options": [
        "CH₂",
        "C₂H₅",
        "C₄H₁₀"
      ],
      "answer": 2,
      "explanation": "İkiyle çarpınca en küçük tam sayı oranı 2’ye 5 olur. Basit formül için yaklaşık 29 g/mol bulursun. Ölçülen değer bunun iki katı."
    }
  ],
  "next": [
    {
      "href": "denklem-denklestirme.html",
      "title": "Kimyasal Denklem Denkleştirme: Atom Sayımı, Matris Yöntemi ve Stokiyometri",
      "why": "Dizinin sonraki basamağı: bu sayfada hazır verilen katsayıların atom sayımından ve matris yönteminden nasıl bulunduğu, yüklü iyonik denklemler dahil."
    },
    {
      "href": "ideal-gaz.html",
      "title": "İdeal Gaz: Moleküllerden Basınca (Kinetik Teori)",
      "why": "Molar hacim neden gazın kimliğine bağlı değil? Basıncın duvara çarpan moleküllerden nasıl doğduğunu kinetik kuramla görün."
    },
    {
      "href": "cozeltiler-ve-koligatif-ozellikler.html",
      "title": "Çözeltiler ve Koligatif Özellikler: Raoult, Donma, Kaynama ve Osmoz",
      "why": "Mol sayısı donma ve kaynama noktasını, buhar basıncını ve osmotik basıncı belirler: molarite hesabının bir sonraki adımı."
    },
    {
      "href": "asit-baz-titrasyonu.html",
      "title": "Asit-Baz Titrasyonu Laboratuvarı",
      "why": "Molarite ve mol oranı bir bürette buluşur: bilinmeyen bir derişimi eşdeğerlik noktasından ölçmek."
    }
  ],
  "sources": [
    {
      "title": "BIPM · SI base unit: mole (mol)",
      "url": "https://www.bipm.org/en/si-base-units/mole",
      "note": "Molün resmî tanımı: bir mol tam olarak 6,022 140 76 × 10²³ temel tanecik içerir."
    },
    {
      "title": "Wikipedia · Mole (unit)",
      "url": "https://en.wikipedia.org/wiki/Mole_(unit)",
      "note": "Ostwald'ın \"Mol\"ü (1894), 1971'de SI temel birimi olması, eski karbon-12 tanımı, 16 Kasım 2018 kararı ve 20 Mayıs 2019 yürürlüğü."
    },
    {
      "title": "Wikipedia · Avogadro constant",
      "url": "https://en.wikipedia.org/wiki/Avogadro_constant",
      "note": "Avogadro'nun 1811 varsayımı, Cannizzaro ve Karlsruhe (1860), Loschmidt (1865), Perrin'in 1909'da verdiği ad ve 2019'daki tam değer."
    },
    {
      "title": "CIAAW · Atomic weight of chlorine",
      "url": "https://www.ciaaw.org/chlorine.htm",
      "note": "Klorun standart atom ağırlığı aralığı [35,446; 35,457] (2009'dan beri), 1961 değeri ve izotop bollukları."
    },
    {
      "title": "OpenStax · Reaction Yields",
      "url": "https://openstax.org/books/chemistry/pages/4-4-reaction-yields",
      "note": "Hidrojen ile oksijenden oluşabilecek su miktarını iki giren üzerinden ayrı ayrı bulma ve yüzde verim (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir taneciği geri aldın. Nasıl oldu da aynı miktarda ürün çıktı?",
    "intro": "Her ürün için iki A ve bir B gerekiyor. Elinde sekiz A ile beş B var. İlk sayımdan sonra bir B’yi ayırıp başa dön. Ürün sayısını hangi tanecikler belirliyor?",
    "lens": "Turkuaz A’ları ikişer say. Bir çift sarı B’ye yerleşince çerçeve kapanıyor. İki çerçeve kapandığında kalanları say, sonra aynı anı dört B ile incele.",
    "practice": "Su miktarını bir mol artır",
    "takeaway": "Beşinci B’yi geri alabildin çünkü sekiz A yalnız dört çifte yetti. Bir tepkimede hangi maddenin önce tükeneceğini bulmak için her kütleyi mole çevir. Sonra her birinin tek başına ne kadar ürüne yeteceğini hesapla. Küçük sonuç, elde edebileceğin en fazla ürünü verir."
  },
  "moments": {
    "5 B": {
      "at": 500,
      "question": "İki ürün hazır. Kalan üç B’yi de kullanabilmek için kaç A daha gerekir?",
      "description": "Sağda dört A ve üç B duruyor. Üç B için altı A gerekir. İki A eksik olduğu için yalnız iki ürün daha oluşabilir."
    },
    "4 B": {
      "at": 500,
      "question": "Son iki sütunu doldurmak için kaç A ve kaç B kaldı?",
      "description": "İki ürünün dışında dört A ve iki B kalıyor. Her B’ye bir çift A düşüyor. İki ürün daha oluşunca ikisi de tükenir."
    }
  }
};
