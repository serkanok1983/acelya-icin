window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["psikometri-ve-olcme"] = {
  "slug": "psikometri-ve-olcme",
  "title": "Psikometri: Görülmeyeni Ölçmenin Kuramı",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Ece aynı 39 puanla bir grubun üstünde, ötekinin altında kalabiliyor. İki dağılımı yan yana kur, puanın neyi gösterdiğini ve hangi soruyu açık bıraktığını incele.",
  "hook": "Kurmaca bir okuma etkinliğinde Ece’nin kâğıdı bir kez puanlandı. İki görevli aynı kâğıda baktı. Biri “Ortalamanın üstünde”, öteki “Ortalamanın altında” dedi. Kâğıda yeniden bakmadan önce hangi tabloyu istersin?",
  "predict": "Seçtiğin ham puan ortalamanın hangi yanında? Çizgi alt cetvelde 50’den kaç puan uzakta duracak?",
  "transfer": {
    "prompt": "Bir müzik atölyesinde ritim görevinden 72 puan aldın. Grup ortalaması 60. İlk tabloda standart sapma 8, ikinci tabloda 16. Biri T puanındaki düşüşü ritim becerinin gerilemesine bağlıyor. Hangi hesabı ve hangi eksik bilgiyi gösterirsin?",
    "answer": "İlk tabloda z = 12 / 8 = 1,5 ve T = 65. İkinci tabloda z = 12 / 16 = 0,75 ve T = 57,5. Tek performansı iki dağılımla karşılaştırdık. Beceri değişimini tartışmak için başka bir zamandaki karşılaştırılabilir performansa ve ölçüm belirsizliğine de bakmak gerekir."
  },
  "bigIdea": "Ham puan yapılan işin puanlama kuralına göre özetidir. Standart puan o sonucu seçilen grubun içinde konumlandırır. İkisini de anlamlandırmak için önce hangi beceriyi hangi görevlerle ölçtüğünü bilmek gerekir.",
  "story": [
    "Ece’nin okuma etkinliğinde iki metin var. Birinde bir olayı kimin anlattığını, ötekinde olayların hangi sırayla yaşandığını soruyorlar. Bir öğrenci anlatıcıyı iyi seçip sıralamada zorlanabilir. Bir başkası tam tersini yapabilir. İkisi aynı puanı aldığında bu fark toplamda görünmez.",
    "Bir araştırmacı önce her sorunun yanıtını ayrı inceliyor. Aynı beceriye dayandığını düşündüğü sorularda başarı birlikte mi değişiyor? Uzun yanıt gerektiren bütün soruların bir araya geldiğini fark edince aklına başka bir olasılık geliyor. Belki öğrencilerin yazma hızı da puana karışıyor.",
    "Bu ikinci olasılığı araştırmak için benzer güçlükte iki metin hazırlıyor. Öğrencilerin yarısı önce yazarak, yarısı önce sözlü yanıt veriyor. Metinleri de iki yanıt biçimine dengeli dağıtıyor. Şimdi toplamdan kaybolan bilgiyi arayabilir. Hangi yanıt biçiminde, hangi öğrencilerde, hangi soruların sonuçları değişiyor?"
  ],
  "core": [
    {
      "heading": "Önce kimi örnek aldığını bul",
      "body": "Ece’nin 39 puanını aynı görevleri aynı koşullarda tamamlamış bir grubun sonuçlarıyla karşılaştıralım. Grubun ortalaması 30 ise fark +9, ortalama 42 ise −3. Ece yeni bir soruyu bile yanıtlamadan işaret değişti.",
      "more": "Bir grup ne zaman uygun bir karşılaştırma sağlar?",
      "further": "Kursun başındaki öğrenciler arasındaki konumu soruyorsan yalnız kursu tamamlayanların puanları yanıltabilir. Normlar, belirli bir gruptaki puanların dağılımını özetler. Grubun kimlerden, ne zaman ve nasıl oluşturulduğunu bilmek yorumun bir parçasıdır."
    },
    {
      "heading": "Uzaklığı grubun birimiyle ölç",
      "body": "Ortalamanın 9 puan üstünde olmak sana ne söylüyor? Standart sapma 6 ise bu uzaklık 1,5 standart sapma eder. Standart sapma 12 ise aynı uzaklık 0,75’e iner. İşaretli uzaklığa <strong>z puanı</strong> denir.",
      "more": "T cetveli neden 50’den başlıyor?",
      "further": "Bu dersteki doğrusal dönüşümde ortalamaya 50, her standart sapmalık adıma 10 puan veriyoruz. Böylece z = 1,5 için T = 65 buluruz. Bu sayıyı yüzde diye okumak için hiçbir neden yok. Puanın altında kalan kişi oranını öğrenmek için dağılıma bak.",
      "advancedFormula": true,
      "formula": "z = (ham puan − ortalama) / standart sapma<br>T = 50 + 10 × z",
      "formulaNote": "Standart sapma sıfırsa z hesaplanamaz. Bu dönüşüm için normal dağılım gerekmez."
    },
    {
      "heading": "Puan tekrar ölçülse ne kadar oynar?",
      "body": "Benzer bir metin ve eşdeğer sorularla ikinci bir uygulama düşün. Soruların seçimi gibi etkenler puanı oynatabilir. <strong>Güvenirlik</strong>, tanımlı koşullarda puan farklarının ne kadarının tutarlı olduğunu sorgular.",
      "more": "Klasik test kuramında gerçek puan nedir?",
      "further": "Aynı koşullarda çok sayıda bağımsız tekrar yapabilseydin bekleyeceğin ortalama, modelde gerçek puan adını alır. Gözlenen puanın bundan sapması ölçme hatasıdır. Sistemli bir yan etki her uygulamada tekrarlanıyorsa o da tutarlı kısma karışabilir.",
      "advancedFormula": true,
      "formula": "Standart ölçme hatası = standart sapma × √(1 − güvenirlik)",
      "formulaNote": "Bu klasik modelde gruba ait standart sapma 6 ve güvenirlik 0,75 ise standart ölçme hatası 3 puandır."
    },
    {
      "heading": "Birlikte değişen sorular neyi ölçüyor?",
      "body": "Uzun yanıt isteyen sorularda hızlı yazanlar hep öne geçiyorsa puanlar kendi içinde tutarlı görünebilir. <strong>Geçerlik</strong> için asıl soru, bu puanlardan okuduğunu anlama konusunda çıkardığın sonucu hangi kanıtların desteklediğidir.",
      "more": "Alfa ve faktör analizi nerede işe yarar?",
      "further": "Cronbach alfa, soruların birlikte değişimine ve soru sayısına bağlı bir iç tutarlılık göstergesidir. Yüksek çıkması tek bir beceriyi ölçtüğünü kanıtlamaz. Faktör analiziyle birlikte değişen soruları modelleyebilirsin. Soruların içeriğine ve yanıtlanma biçimine bakmadan faktöre ad vermek acelecilik olur."
    },
    {
      "heading": "Bir soruyu hangi öğrenci için seçersin?",
      "body": "Hedef düzeyde iki soru da yarı yarıya doğru yanıtlanıyor. Biraz daha ileri düzeyde birinci sorunun doğru yanıtlanma şansı hafifçe, ikincinin çok daha fazla artıyor. İkinci soru bu çevredeki küçük farkları daha iyi ortaya çıkarabilir.",
      "more": "Madde eğrisi nasıl okunur?",
      "further": "Yatay eksen modelin varsaydığı beceri düzeyini, düşey eksen doğru yanıt olasılığını verir. İki parametreli lojistik modelde güçlük, doğru yanıt olasılığının yarıya çıktığı düzeydir. Ayırt edicilik eğrinin orada ne kadar dikleştiğini belirler.",
      "advancedFormula": true,
      "formula": "I = a² × P × (1 − P)",
      "formulaNote": "Bu modelde a ayırt edicilik, P belirli bir düzeyde doğru yanıt olasılığı, I o düzeydeki madde bilgisidir."
    }
  ],
  "lab": {
    "intro": "Puanın ne anlattığını sorguladıktan sonra tek tek sorulara dön. <a href='#madde-egimi-atolyesi'>İki sorunun eğrilerini karşılaştıracağın atölyede</a> önce tahminini ve gerekçeni kaydet. Aşağıdaki benzetimler için başlangıç ayarlarını ve 1 numaralı tohumu kullan.",
    "experiments": [
      {
        "title": "İki beceriyi bir testte birleştir",
        "predict": "Maddeler iki ayrı özellik etrafında kümelenirse iç tutarlılık tümüyle kaybolur mu?",
        "do": "Güvenirlik bölümünde Maddelerin yapısı menüsünü bul. İlk değerleri not edip İki boyutlu seçeneğini aç. Alfa ile tek ve çift numaralı yarıların ilişkisini karşılaştır.",
        "observe": "Örneklemde alfa 0,787’den 0,647’ye, yarıların korelasyonu 0,628’den 0,187’ye iniyor. İki göstergenin düşüşü aynı büyüklükte mi?",
        "explain": "Bu örnekte tek ve çift numaralı sorular farklı özellikleri ölçüyor. İki yarıyı ayırmak çiftler arasındaki zayıf ilişkiyi görünür kıldı. Alfayı tek başına yorumlasaydın bu ayrımı kaçırabilirdin.",
        "id": "deney-alfa-yuksek-ama-test-tek-bir-sey-mi-olcuyor"
      },
      {
        "title": "Yöntem mi ortak, beceri mi?",
        "predict": "Aynı beceriyi iki yöntemle ölçmek mi, iki beceriyi aynı yöntemle ölçmek mi daha benzer sonuç verir?",
        "do": "Geçerlik bölümünde İyi ölçme ve Yöntem baskın ayarlarını sırayla seç. Aynı özelliği ölçen farklı yöntemlerin köşegeni ile farklı özellikleri ölçen aynı yöntemin sonuçlarına bak.",
        "observe": "Yöntem baskın olduğunda aynı özelliği iki yöntemle ölçen puanların örneklem korelasyonu 0,248’e iniyor. Farklı özelliklerde aynı yöntem için değer 0,517.",
        "explain": "Yöntemin kattığı benzerlik, ölçmek istediğin özelliğin katkısını aşabiliyor. Yazma hızının okuma sınavına karışması buna nasıl bir örnek olur?",
        "id": "deney-guvenilir-ama-gecerli-degil-yontem-baskin"
      },
      {
        "title": "İki etmen tekmiş gibi görünebilir mi?",
        "predict": "Bütün ilişkilerin pozitif olması tek bir ortak etmen varsaymak için yeterli mi?",
        "do": "Faktör analizi bölümünde Spearman tablosunu aç. Ardından Veri dizisi menüsünden İki ilişkili faktör seçeneğine geç. Bir ve iki faktörle kalan farkları oku.",
        "observe": "İki veri dizisinde de 15 ilişkinin tamamı pozitif. Kurmaca dizide kalan farkların karelerinin ortalamasının karekökü bir faktörde 0,1542, iki faktörde 0,0124.",
        "explain": "İşaretler aynı kalırken ilişkilerin büyüklükleri yapıyı ele verebilir. İkinci bir faktör eklemek bu örnekte uyumu artırdı. Yorumunu yeni verilerde de sınamalısın.",
        "id": "deney-spearman-in-tablosu-ve-g-nin-yorumu"
      },
      {
        "title": "Hedefin değişince soruyu yeniden seç",
        "predict": "Orta güçlükteki sorular her beceri düzeyinde aynı ölçüde bilgi sağlar mı?",
        "do": "Madde tepki kuramı bölümünde gerçek düzey 2 iken 100 kez yürüt düğmesine bas. Ardından düzeyi 0’a getir ve aynı işlemi tekrarla.",
        "observe": "Düzey 2 iken hata ölçüsü uyarlamalı testte 0,347, sabit testte 0,555. Düzey 0 iken iki sonuç 0,251 ve 0,250. Küçük değerin hangi durumda belirgin biçimde öne çıktığını bul.",
        "explain": "Orta güçlükteki sorular, hedef de ortalardayken iyi bilgi veriyor. Çok ilerideki bir katılımcının neredeyse hepsini doğru yanıtlaması, ona yakın düzeyleri ayırmayı zorlaştırır.",
        "id": "deney-uyarlamali-test-ucta-kazanir-ortada-degil"
      }
    ]
  },
  "wow": [
    {
      "title": "On altı noktanın sırrı",
      "body": "İki dağılımda da soldan sağa sütunlardaki kişi sayıları 1, 4, 6, 4 ve 1. Ortadaki altı kişi ortalamada. Bu örnekte yan yana iki sütunun arası tam bir standart sapma."
    },
    {
      "title": "Uzaklık sıfırsa",
      "body": "Puanın grup ortalamasına eşitse dağılımı ne kadar genişletirsen genişlet T puanın 50’de kalır. Sıfır uzaklığı büyütecek bir birim seçemezsin."
    },
    {
      "title": "İki ayrı T",
      "body": "Klasik test kuramındaki X = T + E eşitliğinde T gerçek puanı gösterir. Standart puan cetvelinde aynı harf, ortalaması 50 olan bir ölçeğin adıdır."
    }
  ],
  "worked": {
    "title": "Tek kâğıdın iki standart puanı",
    "prompt": "A grubunda ortalama 30, B grubunda 42. Her iki grubun standart sapması 6. Ece’nin 39 puanı için T cetvelindeki iki işaret birbirinden kaç puan uzakta?",
    "steps": [
      "A grubunda fark 39 − 30 = 9. Bir adım 6 puan olduğuna göre z = 9 / 6 = 1,5. T cetvelinde 50’den 15 puan sağa git. T = 65.",
      "B grubunda fark 39 − 42 = −3. Bu kez z = −3 / 6 = −0,5. Ortalamanın yarım adım soluna git. T = 45.",
      "İki işaret arasında 65 − 45 = 20 T puanı var. Kontrol için grup ortalamalarının farkına bak. 12 ham puanlık fark, iki standart sapma ediyor."
    ],
    "result": "Ece aynı kâğıtla iki farklı konumda. Animasyonda 39 için yaklaşık 65,1 bulmuştuk. Oradaki ortalama 30,07 ve standart sapma 5,93’tü. Şimdi yalnız B grubunun yayılımını artır. 45’in hangi yöne gideceğini tahmin et."
  },
  "misconceptions": [
    {
      "myth": "T puanı 65 ise grubun %65’ini geçtim.",
      "truth": "T puanı ortalamaya uzaklığını verir. Altında kalanların payını bulmak için puanların dağılımına bak."
    },
    {
      "myth": "Tutarlı sonuç alınca istediğim özelliği ölçmüş olurum.",
      "truth": "Yanıt yöntemi de tutarlı bir fark yaratabilir. Ölçmek istediğin özellik için yöntemin etkisini sınayan başka kanıtlar gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Gerçek puan",
      "definition": "Klasik test kuramında, aynı testin sonsuz kez bağımsız uygulanmasında kişinin alacağı beklenen puan; doğrudan gözlenemez."
    },
    {
      "term": "Güvenirlik",
      "definition": "Gözlenen puan varyansının gerçek puandan gelen payı; bir ölçümün hatadan ne kadar arınmış olduğunun kestirimi."
    },
    {
      "term": "Cronbach α",
      "definition": "Madde varyanslarını toplam puanın varyansıyla karşılaştıran iç tutarlılık katsayısı; maddeler tau-eşdeğer değilse güvenirliği olduğundan düşük gösterir."
    },
    {
      "term": "Standart ölçme hatası (SÖH)",
      "definition": "Gözlenen puanın gerçek puan çevresindeki tipik sapması, s·√(1 − ρ); klasik kuramda her puan düzeyinde aynı varsayılır."
    },
    {
      "term": "Yapı geçerliği",
      "definition": "Bir puanın, ölçtüğü varsayılan görülmeyen özellik hakkındaki kuramın öngördüğü gibi davrandığına dair biriken kanıt."
    },
    {
      "term": "Yöntem varyansı",
      "definition": "İki ölçümün yalnız aynı yöntemle (ör. ikisi de öz-bildirim) elde edildiği için paylaştığı, özellikten gelmeyen ortak varyans."
    },
    {
      "term": "Faktör yükü",
      "definition": "Bir testin bir ortak faktörle ilişkisinin ölçüsü; tek faktörlü modelde testin o faktörle korelasyonu."
    },
    {
      "term": "Madde bilgi fonksiyonu",
      "definition": "Bir maddenin her θ düzeyinde ölçme kesinliğine katkısı; 2PL'de a²·P·(1 − P), test bilgisi madde bilgilerinin toplamıdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir sonraki adımda testin iki grupta aynı yapıyı ölçüp ölçmediğini araştırabilirsin. Aynı düzeyde olduğu düşünülen iki kişinin bir soruyu doğru yanıtlama olasılığı, yalnızca grup üyeliğine göre değişiyor mu? Bu soru, değişen madde işlevi araştırmalarına giriş sağlar.",
      "Ölçme kuramında başka bir yol, belirsizliğin nereden geldiğini ayırmaktır. Aynı yazıyı iki kişinin puanladığı ve her öğrencinin iki farklı yazı yazdığı bir çalışma tasarla. Hangi farkların puanlayıcıyla, hangilerinin görevle birlikte değiştiğini incele."
    ],
    "topics": [
      "Doğrulayıcı faktör analizi",
      "Yapısal eşitlik modelleri",
      "Genellenebilirlik kuramı",
      "Ölçme değişmezliği ve DIF",
      "Bayesçi kestirim",
      "Uyarlamalı test tasarımı"
    ]
  },
  "quiz": [
    {
      "question": "39 puan hangi koşulda T = 50’ye dönüşür?",
      "options": [
        "Standart sapma 39 ise",
        "Ortalama 50 ise",
        "Ortalama 39 ve standart sapma pozitifse"
      ],
      "answer": 2,
      "explanation": "Ham puan ortalamaya eşit olduğunda fark sıfırdır. Pozitif her standart sapma için z = 0 olur."
    },
    {
      "question": "Bir öğrencinin T puanı 65. Başka bilgi olmadan ne söyleyebiliriz?",
      "options": [
        "Grubun %65’ini geçti.",
        "Ortalamanın 1,5 standart sapma üstünde.",
        "Soruların %65’ini bildi."
      ],
      "answer": 1,
      "explanation": "T puanından 50 çıkarıp 10’a böl. Yüzdelik konum için dağılımı, doğru oranı içinse görev sonuçlarını bilmen gerekir."
    },
    {
      "question": "Okuma sınavındaki sorular çok tutarlı. Yazma hızının etkisini araştırmak için ilk hangi karşılaştırmayı yaparsın?",
      "options": [
        "Eşdeğer metinlere sözlü ve yazılı yanıtları karşılaştırırım.",
        "T puanını yeniden hesaplarım.",
        "Aynı türden daha çok yazılı soru eklerim."
      ],
      "answer": 0,
      "explanation": "Yanıt biçimini değiştirerek yöntemin payını araştırabilirsin. Metin güçlüğünü ve uygulama sırasını da dengele."
    }
  ],
  "reasoning": [
    {
      "title": "Aynı yöntemle ölçmenin bedeli",
      "example": "Kurmaca bir araştırmada öğrenciler hem okuma hem akıl yürütme sorularını süreli bir klavye görevinde yanıtlıyor. İki testin puanları birbirine çok yakın bir sıralama veriyor.",
      "prompt": "İki becerinin ilişkisiyle klavye hızının etkisini nasıl ayırt edebilirsin?",
      "model": "Her iki beceriyi bir de klavye gerektirmeyen eşdeğer görevlerle ölçerim. Uygulama sırasını dengelerim. Aynı becerinin farklı yöntemlerde nasıl değiştiğini ve aynı yöntemin farklı becerileri ne kadar benzer gösterdiğini karşılaştırırım. Yöntem değişince ilişki zayıflıyorsa yazma hızının katkısını ayrıca ölçmek isterim."
    }
  ],
  "next": [
    {
      "href": "regresyon-ve-korelasyon.html",
      "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      "why": "Psikometrinin her katsayısının altında yatan korelasyon ve en küçük kareler; aykırı değerlerin ve kısıtlı aralığın bir r'yi nasıl oynattığı."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Örneklem α'sı ile kuramsal α arasındaki farkın kaynağı: örnekleme dağılımı, standart hata ve güven aralıkları."
    },
    {
      "href": "algi-psikolojisi.html",
      "title": "Algı Psikolojisi: Yanılsamalar, Eşikler, Sinyal Saptama ve Tepki Süresi",
      "why": "Psikolojide ölçmenin öbür kolu: Weber ve Fechner'den sinyal saptamaya, duyumların eşiklerle ve modellerle ölçülmesi."
    },
    {
      "href": "psikiyatri-tarihi-ve-tani-sistemleri.html",
      "title": "Psikiyatri Tarihi ve Tanı Sistemleri: Sınıflama, Güvenilirlik, Taban Oranı",
      "why": "Güvenirlik ve geçerlik tanı sistemlerinde: kurgusal vakalarla değerlendiriciler arası uyum (kappa), taban oranı ve kategori–boyut tartışması."
    }
  ],
  "sources": [
    {
      "title": "Spearman (1904) · General Intelligence, Objectively Determined and Measured, 5. bölüm",
      "url": "https://psychclassics.yorku.ca/Spearman/chap5.htm",
      "note": "Classics in the History of Psychology: hazırlık okulundaki 33 öğrenci ve müzik dersi alan 22'si, ölçme hatasına göre düzeltme ve \"one fundamental function\" sonucu (İngilizce, tam metin)."
    },
    {
      "title": "Cronbach ve Meehl (1955) · Construct Validity in Psychological Tests",
      "url": "https://psychclassics.yorku.ca/Cronbach/construct.htm",
      "note": "Psychological Bulletin 52, 281–302: dört geçerlik türü, nomolojik ağ ve geçerliğin kesin kanıtlanamaması (İngilizce, tam metin)."
    },
    {
      "title": "Wikipedia · Cronbach's alpha",
      "url": "https://en.wikipedia.org/wiki/Cronbach%27s_alpha",
      "note": "Cronbach 1951, Novick ve Lewis 1967'nin tau-eşdeğerlik koşulu, Cronbach ve Shavelson 2004; α'nın yanlış kullanımları (İngilizce)."
    },
    {
      "title": "Wikipedia · Flynn effect",
      "url": "https://en.wikipedia.org/wiki/Flynn_effect",
      "note": "Terimin Herrnstein ve Murray 1994'e ait olması, Flynn'in Read D. Tuddenham'ı (1948) anması, Hollandalı askerlik adaylarının 1952–1982 kazancı, Norveç'te tersine dönüş (İngilizce)."
    },
    {
      "title": "OpenStax · Psychology 2e, 7.5 Measures of Intelligence",
      "url": "https://openstax.org/books/psychology-2e/pages/7-5-measures-of-intelligence",
      "note": "Binet, Terman 1916, Wechsler 1939, standartlaştırma ve normlar, ortalama 100 ss 15, Flynn etkisi, öjeni ve Buck v. Bell (İngilizce, açık ders kitabı)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı 39 puan nasıl hem yüksek hem düşük olabilir?",
    "intro": "Ece bir okuma etkinliğinden 39 puan aldı. Sonucu yorumlamak için iki bilgiye ihtiyacın var. Onu kimlerle karşılaştırıyorsun? O gruptaki puanlar birbirinden ne kadar farklı?",
    "lens": "Önce üst cetvelde ortalamayı bul. Hareketli çizginin alt cetvelde hangi sayıya karşılık geldiğini izle. 24,14 puanı seçtiğinde başlangıç yeri mi değişiyor, hareketin yönü mü?",
    "practice": "Ece’nin puanını sabit tut, grubu değiştir",
    "takeaway": "Bir puanı yorumlarken karşılaştırma grubunu, ortalamayı ve yayılımı belirt. Sonra ölçümün ne kadar tutarlı olduğunu ve görevlerin amaçladığın beceriyi ne ölçüde ortaya çıkardığını ayrı ayrı sorgula."
  },
  "moments": {
    "39 puan": {
      "at": 800,
      "question": "İşaret ortalamadan sağa kaç tam çentik geçti? Üstteki bir çentik altta kaç puana karşılık geliyor?",
      "description": "İşaret 30,07’nin sağına doğru ilerliyor. Alt cetvelde 50 ile 60 aynı çentik aralığının iki ucu."
    },
    "24,14 puan": {
      "at": 800,
      "question": "Çizgi ortalamanın solunda. Üst cetvelde bir çentik tamamlandığında alt cetvelde hangi sayıya ulaşacak?",
      "description": "İşaret 30,07’den sola doğru gidiyor. Alt cetvelde 50’nin solundaki ilk çentik 40."
    }
  }
};
