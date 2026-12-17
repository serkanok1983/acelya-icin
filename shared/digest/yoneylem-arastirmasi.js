window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yoneylem-arastirmasi"] = {
  "predict": "Seçtiğin saatlik getirilerle son uygun planın kaç saati maviye, kaç saati yeşile gider? Bu plandaki toplam kazancı hangi sınır belirler?",
  "transfer": {
    "prompt": "İki fırın aynı anda çalışmaya başlıyor. Tepsiler birinde dört, diğerinde altı dakikada hazır. Paketlemeye ikisi de bitince geçiliyor. Hangi fırında iki dakika kazanmak işe yarar?",
    "answer": "İlk fırını hızlandırırsam ikinci fırın hâlâ altı dakika sürer. İkinciyi hızlandırırsam iki tepsi de dördüncü dakikada hazır olur. Artık yalnızca birini hızlandırmak ortak bitişi öne çekmez."
  },
  "slug": "yoneylem-arastirmasi",
  "title": "Yöneylem Araştırması: En İyi Karar Hangi Köşede?",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "İki boya için beş saati paylaştır. Bir saat daha çalışmanın değerini hesapla, getiriler eşitlendiğinde kaç farklı planın aynı sonucu verdiğini gör.",
  "hook": "Bir saat fazla çalışmak her zaman kazandırır mı? Atölye beş saat açık. Mavi boya için en çok dört, yeşil boya için en çok üç saatlik malzeme var. Usta akşam bir saat daha kalabilir. O saatin ne kadar işe yarayacağını anlamak için önce beş saati nasıl kullanacağını bul.",
  "bigIdea": "Her plan için önce <strong>yapılabilir mi?</strong> diye sor. Kaynak sınırlarını aşmayan planlar arasından hedefe en iyi hizmet edeni ara. Miktarlar bölünebiliyor, getiriler ve kaynak kullanımı miktarla orantılı değişiyorsa bu karşılaştırmayı doğrusal programlamayla yapabilirsin.",
  "story": [
    "Usta mavi boyaya dört saat, yeşil boyaya üç saat ayırıyor. İki bidonun üzerindeki miktara göre ayrı ayrı doğru bir hesap. Fakat ikisi de aynı karıştırıcıdan geçiyor. Kâğıttaki yedi saatlik iş, beş saat açık kalan atölyeye sığmıyor. Planda ilk görünür kılman gereken şey, iki rengin paylaştığı kaynak.",
    "Bu kez beş saati kullanan iki fiş yaz. İlk fişte mavi iki, yeşil üç saat. İkincisinde mavi dört, yeşil bir saat. İkisi de uygulanabilir. Bir saati bir renkten ötekine aktardığında ne kazanıp ne kaybettiğini görmek için fişlerin toplamını ve aradaki üçüncü planı yan yana koy.",
    "Yarın bir müşteri iki renk için aynı saatlik bedeli teklif ediyor. Şimdi bir fişin ötekine parasal üstünlüğü kalmadı. Temizlik süresi ve eldeki siparişler gibi hesaba katmadığın başka bilgiler kararını belirleyebilir. Bunlar önemliyse yeni bir amaç ya da kısıt olarak modele girmeliler."
  ],
  "core": [
    {
      "heading": "Önce yapılabilir planlar",
      "body": "Maviye x, yeşile y saat ayır. x en çok 4, y en çok 3 olabilir. İkisi de sıfırdan küçük olamaz ve toplamları 5’i aşamaz. Çizimde bu koşulların hepsine uyan noktaların oluşturduğu çokgene uygun bölge denir.",
      "more": "Bir kenarın tamamı en iyi olabilir mi?",
      "further": "İki planı birleştiren doğru parçasındaki her nokta, planları belirli oranlarda karıştırır. Getiri doğrusal olduğunda karışımın kazancı da aynı oranlarla hesaplanır. Sınırlı bir çokgende en iyi değeri en az bir köşede bulursun. İki komşu köşenin ikisi de en iyiyse aralarındaki bütün noktalar da aynı değeri verir.",
      "formula": "Z((1 − t)P + tQ) = (1 − t)·Z(P) + t·Z(Q) ≤ max{Z(P), Z(Q)},  0 ≤ t ≤ 1",
      "formulaNote": "İki renkten de saatte 2 birim kazanırsan x + y = 5 üzerindeki uygun planların tümü 10 birim getirir. Doğru son anda tam bir kenara oturur. Saatleri kesirli paylaştırabildiğimiz için arada sonsuz sayıda plan var.",
      "advancedFormula": true
    },
    {
      "heading": "Köşeden köşeye",
      "body": "Mavi saat başına 2, yeşil 3 birim getiriyorsa toplam kazanç 2x + 3y olur. Dört mavi ve bir yeşil saatten başla. Bir saati yeşile aktardığında 2 birim kaybedip 3 birim kazanırsın. Yeşil malzemesi bittiğinde bu yönde ilerleyemezsin.",
      "more": "Simpleks yöntemi hangi adımı seçer?",
      "further": "Kısıtların kullanılmayan paylarını aylak değişkenlerle göster. Bir eşitsizlik böylece eşitliğe dönüşür. Simpleks tablosunda bir değişkeni artırırken hangi kaynağın önce tükeneceğini pozitif katsayılara ait oranlardan bulursun. Bir değişken temele girip öteki çıkar. Bu işleme pivot denir. Dejenere bir adımda temel değişse bile plan yerinde kalabilir.",
      "formula": "θ = min { bᵢ / aᵢⱼ : aᵢⱼ &gt; 0 }<br>ΔZ = −(z<sub>j</sub> − c<sub>j</sub>)·θ",
      "formulaNote": "j giren sütun, θ en küçük oran. Sütunda pozitif girdi yoksa oran testi yapılamaz: giren değişken sınırsız büyür, sorun sınırsızdır.",
      "advancedFormula": true
    },
    {
      "heading": "Bir saatin değeri",
      "body": "Beş saat sonunda üç saatlik yeşil malzemesi bitmişse altıncı saati maviye ayırabilirsin. Sekizinci saatteyse iki renk de tükenmiştir. Bir kaynağı biraz artırmanın en iyi değere katkısına o kaynağın gölge fiyatı denir.",
      "more": "Cam atölyesinde gölge fiyatı hesapla",
      "further": [
        "Her kaynağa birim bedel biç. Bir ürünün kullandığı kaynakların toplam bedeli en az o ürünün getirisi olsun. Eldeki kaynakların bu bedellerle toplam değeri ulaşabileceğin kâr için bir üst sınırdır. İkili problem bu sınırı aşağı çeker. Uygun bir üretim planı aynı değere ulaşırsa daha iyisinin olamayacağını kanıtlamış olursun.",
        "<strong>Cam atölyesini elle çöz, sonra ikiliyle sağlamasını yap</strong>",
        "Cam atölyesinde haftalık kâr bin lira cinsinden 3x + 5y. Üç tesisteki süre sınırları x ≤ 4, 2y ≤ 12 ve 3x + 2y ≤ 18. Üretim miktarları negatif olamaz. Simpleks tablosunda Dantzig kuralını kullanarak en iyi planı bul. Her tesise birer saat eklemenin değerini hesapla. İkinci tesisin gölge fiyatı hangi aralıkta geçerli kalıyor?",
        "Aylak değişkenleri ekle: x + s₁ = 4, 2y + s₂ = 12, 3x + 2y + s₃ = 18. Başlangıç köşesi (0, 0), temel değişkenler s₁ = 4, s₂ = 12, s₃ = 18 saat, Z = 0. Z satırı: −3, −5, 0, 0, 0.",
        "Birinci pivot. En negatif girdi −5 olduğu için y girer. Oranlar: s₂ satırında 12 ÷ 2 = 6, s₃ satırında 18 ÷ 2 = 9, s₁ satırında y'nin katsayısı 0 olduğundan oran yoktur. En küçük oran 6: s₂ çıkar, pivot 2. Satır işlemlerinden sonra y satırı (0, 1, 0, 1/2, 0 | 6), s₃ satırı (3, 0, 0, −1, 1 | 6), Z satırı (−3, 0, 0, 5/2, 0 | 30) olur. Yeni köşe (0, 6), Z = 30 bin lira.",
        "İkinci pivot. Tek negatif girdi −3: x girer. Oranlar: s₁ için 4 ÷ 1 = 4, s₃ için 6 ÷ 3 = 2. s₃ çıkar, pivot 3. Yeni satırlar: x (1, 0, 0, −1/3, 1/3 | 2), s₁ (0, 0, 1, 1/3, −1/3 | 2), y (0, 1, 0, 1/2, 0 | 6), Z satırı (0, 0, 0, 3/2, 1 | 36). (Sayfa bu satırları temel sırasıyla, s₁, y, x diye gösterir.) Negatif girdi kalmadı: optimum x = 2 parti, y = 6 parti, Z = 36 bin lira, K1'de s₁ = 2 saat boş.",
        "Gölge fiyatlar Z satırının aylak sütunlarındadır: y₁ = 0, y₂ = 3/2, y₃ = 1 (saat başına bin lira). İkil sorunla sağla: en küçük W = 4y₁ + 12y₂ + 18y₃, y₁ + 3y₃ ≥ 3 ve 2y₂ + 2y₃ ≥ 5. Yerine koy: 0 + 3 = 3 ve 3 + 2 = 5, iki kısıt da sağlanıyor, W = 0 + 18 + 18 = 36 = Z. Zayıf ikillik gereği hiçbir plan 36'yı aşamaz, demek ki bulduğumuz köşe gerçekten en iyisidir.",
        "Geçerlilik aralığı. Son tablonun s₂ sütunu (−1/3, 1/3, 1/2), b₂ bir birim artınca x, s₁ ve y'nin ne kadar değiştiğini verir: x = 2 − Δ/3, s₁ = 2 + Δ/3, y = 6 + Δ/2. Üçü de eksiye düşmemeli: Δ ≤ 6 ve Δ ≥ −6. Yani 6 ≤ b₂ ≤ 18 saat aralığında taban aynı kalır ve Z* = 36 + 1,5·(b₂ − 12) bin lira olur. Denetim: b₂ = 13 için 37,5, sayfa da 1. sekmede aynı değeri, (1,6667, 6,5) köşesinde gösterir.",
        "Haftada x = 2 ve y = 6 üretmek 36 bin TL verir. Gölge fiyatlar saat başına sırasıyla 0, 1,5 ve 1 bin TL’dir. İlk kaynağın iki saati boş kaldığından ona bir saat daha eklemek burada amacı artırmaz. İkinci kaynağın fiyatı b₂ = 6 ile 18 arasında geçerlidir. Bu aralığın dışına taşan bir değişim için optimum köşeyi yeniden bulmak gerekir."
      ],
      "formula": "Asıl: en büyük Z = c·x,  Ax ≤ b,  x ≥ 0<br>İkil: en küçük W = b·y,  Aᵀy ≥ c,  y ≥ 0<br>c·x ≤ (Aᵀy)·x = y·(Ax) ≤ y·b<br>yᵢ = ∂Z*/∂bᵢ",
      "formulaNote": "Üçüncü satır zayıf ikilliğin tek satırlık ispatıdır, x ≥ 0 ve y ≥ 0 olduğu için eşitsizlikler yön değiştirmez.",
      "advancedFormula": true
    },
    {
      "heading": "Takvimdeki sınır",
      "body": "İki rengin ayrı yerlerde kuruduğunu düşün. Biri iki, öteki beş saat sürerse ikisini birlikte paketlemek için beş saat beklersin. Bir saatlik tasarruf hangi işte yapıldığına göre teslimi öne çekebilir. Projenin süresini belirleyen en uzun iş zincirine kritik yol denir.",
      "more": "Başlangıç ve bitişleri iki yönde oku",
      "further": "Önce ileri doğru git. Bir işin en erken başlangıcı, gerekli tüm önceki işlerin en geç biteninin bitişidir. Ardından teslim tarihinden geriye git. Bir işin en geç başlangıcı ile en erken başlangıcı arasındaki fark toplam bolluğudur. Süresi sabit bir projede birden çok kritik yol olabilir.",
      "formula": "ES<sub>j</sub> = max<sub>i → j</sub> EF<sub>i</sub>,  EF = ES + t<br>LF<sub>i</sub> = min<sub>i → j</sub> LS<sub>j</sub>,  LS = LF − t<br>Toplam bolluk = LS − ES",
      "formulaNote": "i → j, ‘i, j'nin öncülüdür’ demek. İleri geçişte en büyük, geri geçişte en küçük alınır, ikisini karıştırmak en sık yapılan hesap hatasıdır.",
      "advancedFormula": true
    },
    {
      "heading": "Süreler değiştiğinde",
      "body": "Kuruma süresi havaya bağlıysa bugünkü kısa yol yarın daha uzun sürebilir. Beklenen sürelere bakarak bulduğun tek bir yola göre teslim sözü verirsen diğer yollardaki gecikmeleri gözden kaçırabilirsin.",
      "more": "PERT tahmini ile benzetimi karşılaştır",
      "further": "PERT her iş için iyimser, en olası ve kötümser sürelerden ağırlıklı bir ortalama kurar. Alışılmış yaklaşım, beklenen sürelere göre seçilen kritik yolun süresine odaklanır. Benzetimde her koşuda süreleri yeniden çekip en uzun yolu tekrar bulabilirsin. İki yöntemin dağılım ve bağımsızlık varsayımlarını da karşılaştır.",
      "formula": "tₑ = (a + 4m + b)/6,  σ² = ((b − a)/6)²<br>P(T ≤ hedef) ≈ Φ((hedef − T<sub>E</sub>)/σ)<br>E[max(T₁, T₂)] ≥ max(E[T₁], E[T₂])<br>P(max(T₁, T₂) ≤ D) = P(T₁ ≤ D)·P(T₂ ≤ D)  (bağımsız yollar)",
      "formulaNote": "Son satır ortak faaliyeti olmayan iki yol içindir. Çarpanların ikisi de 1'den küçük olduğundan, projenin olasılığı tek yolun olasılığını geçemez.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce iki boya örneğini karşılaştır. Ardından cam atölyesine dön. Bu kez kısıtlar üç ayrı tesisin haftalık sürelerini gösteriyor. Her değişiklikten önce hangi satırın sonucu belirleyeceğini düşün.",
    "experiments": [
      {
        "title": "Ek kapasite nerede işe yarar?",
        "id": "deney-bir-saat-fazla-mesai-kac-lira-eder",
        "predict": "Cam atölyesinde üç tesise ayrı ayrı bir saat eklemek aynı kazancı mı getirir?",
        "do": "Doğrusal programlama bölümünde Sıfırla’ya bas. Kısıt tablosunda kullanılmayan süreleri ve gölge fiyatları birlikte oku.",
        "observe": "En iyi plan (2, 6), haftalık kâr 36 bin lira. Birinci tesiste iki saat boş. Gölge fiyatlar sırasıyla 0, 1,5 ve 1 bin lira.",
        "explain": "Boş duran ilk tesise bir saat daha vermek üretimi artırmaz. Diğer fiyatlar da ancak aynı çözüm yapısının geçerli kaldığı aralıkta kullanılabilir."
      },
      {
        "title": "Bir noktadan üç sınır geçerse",
        "id": "deney-uc-dogru-tek-noktada-bulusursa",
        "predict": "Üç sınırın aynı noktada buluşması birden fazla en iyi plan olduğunu gösterir mi?",
        "do": "Dejenere köşe örneğini aç. Köşe tablosundaki en yüksek değeri ve o noktada dolan kaynakları karşılaştır.",
        "observe": "En iyi köşe yine (2, 6). Üç kısıt aynı anda doluyor ama en yüksek değer tek noktada.",
        "explain": "Aynı köşeyi farklı kısıt çiftleriyle tarif edebilirsin. İki ayrı en iyi plan için iki ayrı nokta gerekir."
      },
      {
        "title": "İki yol, aynı sonuç",
        "id": "deney-iki-kural-iki-ayri-yol",
        "predict": "Simpleks ilk adımda farklı bir sütunu seçerse son kazanç değişir mi?",
        "do": "Simpleks bölümünde cam atölyesini seç. Dantzig ve Bland kurallarıyla ayrı ayrı ilerle. Geçtiğin köşeleri yaz.",
        "observe": "Bland kuralıyla (4, 0) ve (4, 3) üzerinden (2, 6) noktasına ulaşırsın. Dantzig önce (0, 6) noktasına gider.",
        "explain": "Kurallar hangi iyileştirme adımının seçileceğini belirler. Uygun bölge ve kâr hesabı aynı kaldığı için en iyi değer 36’dır."
      },
      {
        "title": "Kritik yol el değiştirir mi?",
        "id": "deney-kritik-olmayan-yol-projeyi-geciktirir-mi",
        "predict": "Teslimi 18 gün içinde yapma olasılığını tek yoldan hesaplamak yeterli olur mu?",
        "do": "Kritik yol bölümünde başlangıç değerlerine dön. Beklenen sürelerle bulunan zinciri ve benzetimde kritik olan yolları karşılaştır.",
        "observe": "Beklenen sürelerle A, B, E, H ve I zinciri 17 gün sürer. Benzetimde başka zincirler de süreyi belirleyebiliyor.",
        "explain": "Bir işin gecikmesi bolluğunu tüketebilir. Bütün yolların teslim tarihine yetişmesi gerektiği için tek bir yolun yetişme olasılığına bakmak yetersiz kalır."
      }
    ]
  },
  "wow": [
    {
      "title": "Bütün bir kenar",
      "body": "İki rengin getirisi aynıysa maviye iki ile dört saat arasında herhangi bir süre ayırıp kalanı yeşile verebilirsin. Beş saatin getirisi değişmez."
    },
    {
      "title": "Bir saat sıfır edebilir",
      "body": "Atölyeyi açık tutmak tek başına malzeme yaratmaz. Dört saat mavi ile üç saat yeşilden sonra sekizinci saat boş kalır."
    },
    {
      "title": "İki yolun bitişi",
      "body": "Ortak işi olmayan bağımsız iki yolun her biri %90 olasılıkla yetişiyorsa ikisinin de yetişme olasılığı %81 olur."
    }
  ],
  "worked": {
    "title": "Beş saatin son iki seçeneği",
    "prompt": "Mavi saat başına 2, yeşil 3 birim kazandırıyor. Usta dört saat mavi ve bir saat yeşil önerdi. Beş saati aşmadan bu getiriyi en çok ne kadar artırabilirsin?",
    "steps": [
      "Ustanın planı 4 × 2 + 1 × 3 = 11 birim getiriyor. Mavi için kalan süre sıfır, yeşil için iki saatlik malzeme var.",
      "Bir saati yeşile aktar. Üç saat mavi ile iki saat yeşil 6 + 6 = 12 birim getirir.",
      "Bir saat daha aktar. İki saat mavi ve üç saat yeşil 4 + 9 = 13 birim getirir.",
      "Her saati önce 2 birimden say. Beş saat en çok 10 birim eder. Yeşil ürettiğin her saat bir ek birim getirir. Bu ek kazanç en çok 3 olabilir."
    ],
    "result": "En çok 2 birim daha kazanabilirsin. Bulduğun plan 13 birime ulaşıyor ve üst sınır da 13. Yarım saatlik paylaştırmalara izin versen bile daha fazlası mümkün değil."
  },
  "misconceptions": [
    {
      "myth": "En iyi plan bütün kaynakları tüketir.",
      "truth": "Maviye iki, yeşile üç saat ayırınca vardiya biter ama mavi için iki saatlik malzeme kalır."
    },
    {
      "myth": "En iyi plan her zaman tektir.",
      "truth": "Doğrusal hedef bir kenar boyunca değişmiyorsa komşu iki en iyi plan arasındaki her karışım da aynı sonucu verir."
    },
    {
      "myth": "Gölge fiyat her ek saat için geçerlidir.",
      "truth": "Yeni bir kaynak sınırı devreye girdiğinde önceki saatin getirisini sonraki saate taşıyamazsın."
    }
  ],
  "glossary": [
    {
      "term": "Uygun bölge",
      "definition": "Bütün kısıtları aynı anda sağlayan noktaların kümesi; doğrusal kısıtlarda dışbükey bir çokgen ya da çokyüzlüdür."
    },
    {
      "term": "Aylak değişken",
      "definition": "Bir ≤ kısıtını eşitliğe çevirmek için eklenen, kısıtın kullanılmayan kapasitesini ölçen negatif olmayan değişken."
    },
    {
      "term": "Temel çözüm",
      "definition": "Kısıt sayısı kadar değişkenin denklem sisteminden çözüldüğü, geri kalanların sıfır alındığı çözüm; uygunsa bir köşeye karşılık gelir."
    },
    {
      "term": "Pivot",
      "definition": "Temele bir değişkenin girip birinin çıktığı, satır işlemleriyle yapılan simpleks adımı."
    },
    {
      "term": "Gölge fiyat",
      "definition": "Bir kısıtın sağ tarafı bir birim artırıldığında en iyi amaç değerindeki değişim; ikil değişkenin optimum değeridir."
    },
    {
      "term": "Dejenere köşe",
      "definition": "Belirlenmesi için gerekenden fazla sınırın üzerinden geçtiği köşe; tabloda temeldeki bir değişkenin 0 değer almasıyla tanınır."
    },
    {
      "term": "Toplam bolluk",
      "definition": "Bir faaliyetin, projenin bitiş süresini uzatmadan gecikebileceği en büyük süre: LS − ES."
    },
    {
      "term": "Kritik yol",
      "definition": "Proje ağında baştan sona en uzun süreli yol; üzerindeki faaliyetlerin toplam bolluğu sıfırdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Simpleks tablosu doğrusal denklem sistemlerini bir köşeden ötekine taşır. Geometrinin diliyle hangi kısıtların dolduğunu, cebirin diliyle hangi değişkenlerin temelde olduğunu söylersin.",
      "Üretim miktarlarını tam sayı seçmek zorundaysan bir köşeyi en yakın tam sayıya yuvarlamak kısıtları ihlal edebilir. Tamsayılı programlama bu kararları ayrı bir modelde inceler."
    ],
    "topics": [
      "İki evreli ve ikil simpleks",
      "Duyarlılık analizi",
      "Tamsayılı programlama",
      "Ağ akışları ve atama sorunu",
      "İç nokta yöntemleri",
      "Dışbükey optimizasyon",
      "Monte Carlo benzetimi"
    ]
  },
  "quiz": [
    {
      "question": "Beş saatlik vardiyada mavi 3, yeşil 2 birim getiriyor. Mavi en çok dört saat. En iyi plan hangisi?",
      "options": [
        "2 mavi, 3 yeşil",
        "4 mavi, 1 yeşil",
        "5 mavi, 0 yeşil"
      ],
      "answer": 1,
      "explanation": "Dört mavi ve bir yeşille 14 birime ulaşırsın. Beş saat mavi malzeme sınırını aşar."
    },
    {
      "question": "İki boya da saatte 2 birim kazandırıyor. Hangi önerme doğru?",
      "options": [
        "Yalnız mavi en iyi seçim.",
        "Yalnızca bir plan 10 kazandırır.",
        "Beş saati kullanan her uygun plan 10 kazandırır."
      ],
      "answer": 2,
      "explanation": "Kazanç 2 × (x + y) olur. Tam beş saati kullanan bütün uygun planlar aynı değere ulaşır."
    },
    {
      "question": "Bağımsız iki iş 4 ve 7 gün sürüyor. İkisi birlikte başladıysa ikinci işi bir gün kısaltmak ortak bitişi ne yapar?",
      "options": [
        "Bir gün öne çeker.",
        "Değiştirmez.",
        "Üç gün öne çeker."
      ],
      "answer": 0,
      "explanation": "Uzun iş altı güne iner ve hâlâ bitişi belirler. Kısa iş zaten dördüncü günde tamamlanır."
    }
  ],
  "next": [
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Pivotla denklem sisteminin nasıl dönüştüğünü satır işlemleriyle izle."
    },
    {
      "href": "optimizasyon-ve-gradyan-inisi.html",
      "title": "Optimizasyon ve Gradyan İnişi: Dışbükeylik, Öğrenme Oranı ve Momentum",
      "why": "Bir doğrusal hedefin yönünü bir eğrinin yerel eğimiyle karşılaştır."
    },
    {
      "href": "yol-bulma-algoritmalari.html",
      "title": "Yol Bulma Algoritmaları",
      "why": "Yönlü bir ağdaki öncelik ilişkilerini ve yolları incele."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama ve Endüstri Mühendisliği",
      "why": "Süre ve malzeme sınırlarını stok ve darboğaz kararlarına uygula."
    }
  ],
  "sources": [
    {
      "title": "MIT · Applied Mathematical Programming",
      "url": "https://web.mit.edu/15.053/www/AppliedMathematicalProgramming.pdf",
      "note": "Doğrusal modeller, simpleks yöntemi ve kaynakların marjinal değeri."
    },
    {
      "title": "MacTutor · George Dantzig biyografisi",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Dantzig_George/",
      "note": "Neyman'ın dersindeki iki problem, savaş yıllarındaki planlama işi, 1947'de simpleks ve ‘doğrusal programlama’ adını Koopmans'ın önermesi."
    },
    {
      "title": "Wikipedia · Linear programming",
      "url": "https://en.wikipedia.org/wiki/Linear_programming",
      "note": "Kantorovich, Koopmans ve Dantzig'in katkıları, von Neumann ve ikillik, 70 kişi–70 iş örneği, 1975 Nobel Ekonomi Ödülü, Khachiyan (1979)."
    },
    {
      "title": "Wikipedia · Klee–Minty cube",
      "url": "https://en.wikipedia.org/wiki/Klee%E2%80%93Minty_cube",
      "note": "Dantzig kuralının 2^D köşenin hepsine uğradığı örnek ve Bland kuralı için benzer davranış."
    },
    {
      "title": "Wikipedia · Program evaluation and review technique",
      "url": "https://en.wikipedia.org/wiki/Program_evaluation_and_review_technique",
      "note": "PERT'in 1958'de Polaris programı için duyurulması; beklenen süre, (b − a)/6 kuralı ve bolluk tanımları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "2x + 3y": {
      "at": 800,
      "question": "Hedef 10,4 birim. Maviye dört, yeşile bir saat ayırırsan bu çizginin hangi yanında kalırsın?",
      "description": "Dört saat mavi 8, bir saat yeşil 3 birim getiriyor. Toplam 11 olduğu için bu plan açık renkli alanda. Hedefi aşan başka planlar da var."
    },
    "3x + 2y": {
      "at": 800,
      "question": "Hedef 11,2 birimken yalnız maviyle bu tutarı aşabilir misin? Arta kalan süreyi nasıl değerlendirirsin?",
      "description": "Dört saat mavi 12 birim getiriyor. Mavi malzemesi bitti ama bir saatin kaldı. Yeşil üretirsen 2 birim daha kazanabilirsin."
    }
  },
  "reading": {
    "question": "Bir saat fazla çalışmak her zaman kazandırır mı?",
    "intro": "Atölye beş saat açık. Mavi boya için en çok dört, yeşil boya için en çok üç saatlik malzeme var. Usta akşam bir saat daha kalabilir. O saatin ne kadar işe yarayacağını anlamak için önce beş saati nasıl kullanacağını bul.",
    "lens": "Her nokta bir plan. Sarı çizginin üzerindeki planlar aynı kazancı getiriyor. Hedef yükseldikçe açık renkli alanı izle. En son hangi saat dağılımı kalıyor?",
    "practice": "Vardiyayı uzat, renkleri yeniden paylaştır",
    "takeaway": "İyi bir planı açıklarken hedefi, eldeki kaynakları ve hangi sınırların dolduğunu göster. Bir saatin değeri kalan kaynaklara bağlıdır. Bazen aynı kazancı sağlayan birden çok plan arasından seçim yapabilirsin."
  }
};
