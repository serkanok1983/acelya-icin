window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["makine-ogrenmesi-derin-ogrenme-llm"] = {
  "predict": "İlk tahmin 0, hedef 3. Öğrenme oranını 0,25’ten 0,5’e çıkarırsan ilk adımın sonunda hedefe ne kadar uzak kalırsın?",
  "transfer": {
    "prompt": "Bir makine bir baskının kaç dakika süreceğini öğreniyor. Süre 10 dakika. Makine önce 6, sonra 13, en son 7 dakika tahmin etti. Hangi adımda kare kayıp azaldı? Son iki tahmin neden farklı yönlerde düzeltilmeli?",
    "answer": "Uzaklıklar 4, 3 ve 3 dakika. Kare kayıp 16’dan 9’a inip 9’da kalır. 13’ten 7’ye geçmek yalnızca hatanın işaretini değiştirdi. 13’ü azaltmak, 7’yi artırmak gerekir."
  },
  "slug": "makine-ogrenmesi-derin-ogrenme-llm",
  "title": "Makine Öğrenmesi: Hatadan Öğrenen Makineler",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Bir model hedefi aşınca hatası azalabilir mi? Öğrenme adımlarını karşılaştır, bir sinir ağını eğit ve dil modelinin bir sonraki sözcüğe verdiği olasılığı incele.",
  "hook": "Bir model hedefi aşarsa tahmini yine de iyileşebilir mi? Bir sayı tahmin etmeni istedim. Sen 0 dedin, doğru cevap 3 çıktı. İkinci şansında 4 dersen hedefi geçersin. Peki bu kez kaç birim yanılırsın?",
  "bigIdea": "Bir tahmini düzeltmek için önce <strong>hatayı</strong> hesapla. Tahminden hedefi çıkar. İşaret hangi yanda kaldığını, farkın büyüklüğü de hedeften ne kadar uzaklaştığını söyler. Bu örnekte hatanın karesine <strong>kayıp</strong> diyeceğiz.",
  "story": [
    "1943'te nörofizyolog Warren McCulloch ile yirmi yaşındaki mantıkçı Walter Pitts, bir sinir hücresini 'girdileri topla, eşiği aşarsa ateşle' diye özetleyen bir matematiksel nöron önerdi. 1958'de Cornell Havacılık Laboratuvarı'nda psikolog Frank Rosenblatt bu nöronun ağırlıklarını veriden ayarlayan <strong>perceptron</strong>'u tanıttı; donanım olarak kurulan Mark I Perceptron 20×20'lik 400 fotoselden görüntü alıyor, ağırlıkları küçük elektrik motorlarıyla çevrilen potansiyometrelerde tutuyordu. Basın coştu. 1969'da Marvin Minsky ve Seymour Papert <em>Perceptrons</em> kitabında tek katmanlı bu makinenin basit bir mantık işlemini, 'ya biri ya öteki ama ikisi değil' anlamındaki XOR'u bile temsil edemeyeceğini kanıtladı. Kanıt yalnızca tek katmanlı algılayıcılar içindi; çok katmanlı ağlar için böyle bir imkânsızlık göstermiyordu, ama onları eğitecek bir yöntem de ortada yoktu. Kitabın ardından sinir ağlarına ilgi de para da azaldı; bu soğuma çoğu anlatıda ilk 'yapay zekâ kışı'nın parçası sayılır.",
    "Çıkış yolu çok katmandı; ama ara katmanların ağırlıklarını nasıl ayarlayacağını kimse bilmiyordu: hata çıktıda ölçülüyor, suç gizli nöronlara nasıl paylaştırılacaktı? Cevap aslında bir türev kuralıydı. Seppo Linnainmaa 1970'te yüksek lisans tezinde, Paul Werbos 1974'te doktorasında zincir kuralını tersten işleten yöntemi yazmıştı; ama fikir 1986'da David Rumelhart, Geoffrey Hinton ve Ronald Williams'ın <em>Nature</em>'daki dört sayfalık makalesiyle yayıldı. Adı <strong>geri yayılım</strong> oldu. 1989'da Yann LeCun bu yöntemi posta kodlarındaki el yazısı rakamlara uyguladı, 1998'de LeNet-5 ile evrişimli ağın bugün de tanıdık gelen biçimini verdi; 1997'de Sepp Hochreiter ve Jürgen Schmidhuber uzun dizileri hatırlayan LSTM hücresini tasarladı. Yine de 2000'lerde sinir ağları modası geçmiş sayılıyordu; Hinton'ın çevresindeki küçük topluluğu Kanada'nın araştırma kurumu CIFAR'ın bir programı ayakta tutuyordu.",
    "Dönüm noktası 2012'nin sonbaharıdır. Fei-Fei Li'nin öncülük ettiği ImageNet veri kümesinin yarışmasında (bin sınıf, yaklaşık 1,2 milyon eğitim görüntüsü) Alex Krizhevsky, Ilya Sutskever ve Hinton'ın ağı, iki oyuncu ekran kartında eğitilmiş 60 milyon ağırlıkla ilk beş tahminde yüzde 15,3 hata yaptı; en yakın rakip yüzde 26,2'deydi. Birkaç yıl içinde bilgisayarla görü araştırmasının büyük bölümü derin ağlara döndü. 2016'da DeepMind'ın AlphaGo'su Seul'de Lee Sedol'u 4–1 yendi. 2017'de Google çatısı altında çalışan sekiz araştırmacı 'Attention Is All You Need' makalesiyle <strong>Transformer</strong>'ı önerdi: dizideki her sözcüğün ötekilere 'dikkat' ettiği, paralel hesaplanabilen bir mimari. 2018'de aynı mimariden iki aile doğdu: haziranda OpenAI'ın GPT'si, ekimde Google'ın BERT'i. 2020'de GPT-3 bu mimariyi 175 milyar ağırlığa ve 300 milyar eğitim token'ına taşıdı. Daha yeni modellerin boyutu çoğu zaman açıklanmıyor ve 'en büyük model' unvanı birkaç ayda el değiştiriyor; bu defter o yüzden 2020'nin belgeli sayısında duruyor. 2024'te Nobel Fizik Ödülü Hopfield ile Hinton'a, Kimya Ödülü'nün yarısı protein yapısını tahmin eden AlphaFold için Hassabis ile Jumper'a verildi.",
    "Bu tarihin dürüst okuması şudur: temel fikirler 1986'da hazırdı; eksik olan veri ve hesap gücüydü. Bir de dil modelinin ne yaptığını açık söylemek gerekir. Bir LLM, verilen metinden sonra gelecek token'ın olasılık dağılımını hesaplar ve oradan bir token çeker; bunu her yeni token için yineler. Dünya hakkında inandırıcı yazması, yazdığının doğru olduğu anlamına gelmez; eğitim verisinin yanlılıklarını taşır ve emin bir sesle yanlış söyleyebilir. Sayfadaki 17 parametreli ağ aynı türevle aynı adımı atar; harf ikililerini sayan küçük dil modeli de aynı kaybı ölçer. İkisi de devin kendisi değildir, onun çalışma ilkesinin elle tutulur minyatürleridir."
  ],
  "core": [
    {
      "heading": "Tahmini hangi yöne taşırsın?",
      "body": "Girdi 1 olsun. Model bu sayıyı ayarlanabilir bir sayı olan <strong>ağırlıkla</strong> çarpar. Böylece tahmin ağırlığın kendisidir. Hedef 3 iken tahmin 0 ise hata −3 olur. Ağırlığı biraz artırınca kayıp düşer.",
      "formula": "θ ← θ − η·∇L(θ);  L(w, b) = (1/n) Σ (w·x<sub>i</sub> + b − y<sub>i</sub>)²",
      "formulaNote": "θ = (w, b) parametre vektörü, η öğrenme oranı, yani adım boyu. Tek değişkende ∇L sıradan türeve iner: x ← x − η·f′(x).",
      "more": "Bir doğruyu 24 noktaya nasıl uydurursun?",
      "further": [
        "Her girdi x için tahmini wx + b biçiminde yaz. w doğrunun eğimi, b düşey ekseni kestiği noktadır. Şimdi her tahminin hatasını ayrı ayrı hesapla, karesini al ve bu karelerin ortalamasını bul. İlk deneyde bu sayı 24 noktanın ortak kaybıdır.",
        "Kaybın w ve b değiştikçe nasıl değiştiğini iki türevle ölçersin. Bu ikisi birlikte gradyanı verir. Her iki parametreyi de kendi türevinin ters yönünde güncelle. Tek sayı yerine birden çok sayı ayarlasan da önceki adımın tahminiyle başlarsın."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Adımın boyunu seç",
      "body": "Bu örnekte kare kaybın eğimi hatanın iki katıdır. Eğimi <strong>öğrenme oranıyla</strong> çarp, sonucu tahminden çıkar. Buna gradyan inişi denir. Örneğin hata −3 ve oran 0,25 ise tahmine 1,5 eklersin.",
      "formula": "e<sub>k+1</sub> = (I − ηH)·e<sub>k</sub>  ⇒  |1 − ηλ<sub>i</sub>| &lt; 1  ⇒  η &lt; 2/λ<sub>max</sub>",
      "formulaNote": "e<sub>k</sub> = θ<sub>k</sub> − θ*, optimuma uzaklık vektörü. Sayfadaki momentumlu güncellemede (v ← βv − η∇L, θ ← θ + v) her özyönde z² − (1 + β − ηλ)z + β = 0 denkleminin kökleri birim çemberin içinde kalmalıdır; bu, eşiği 2(1 + β)/λ<sub>max</sub> yapar: β = 0,9 için 0,5521.",
      "more": "24 noktanın verisinden adım sınırını hesapla",
      "further": [
        "Yüzeyin eğriliğini ikinci türevlerin matrisi, <strong>Hessian</strong> H taşır. Kayıp ikinci dereceden olduğu için gradyan tam olarak ∇L = H(θ − θ*) biçimindedir; θ* en dip noktadır. Bunu güncellemeye koy: θ<sub>k+1</sub> − θ* = (I − ηH)(θ<sub>k</sub> − θ*). Hata vektörü her adımda aynı matrisle çarpılır. H'nin özvektörleri yönünde bu çarpım tek bir sayıya iner: 1 − ηλ. Hatanın küçülmesi için her özdeğerde |1 − ηλ| &lt; 1 gerekir; en sıkı koşul en büyük özdeğerden gelir: η &lt; 2/λ<sub>max</sub>. Sayfanın verisinde λ<sub>max</sub> = 6,882 ve λ<sub>min</sub> = 0,886'dır; eşik 0,2906 çıkar ve sayfa aynı sayıyı inişi gerçekten koşturup η'yı ikiye bölerek ölçer. Hızı ise en yavaş yön belirler: ρ = max |1 − ηλ|; η = 0,1'de ρ = 0,9114. Gerilim buradadır: dik yön adımı sınırlar, yayvan yön sabır ister; ikisinin oranı (burada 7,8) büyüdükçe iniş yavaşlar. Sinir ağında yüzey çanak değildir, H noktadan noktaya değişir; aynı hesap orada ancak yerel olarak geçerlidir.",
        "<strong>Eşiği kalemle bul: dört ortalamadan 0,2906'ya</strong> Sayfanın varsayılan verisinde (Veri tohumu 1, 24 nokta) ortalamalar şöyledir: ⟨x⟩ = 1,1661, ⟨x²⟩ = 2,8842, ⟨y⟩ = 2,1498, ⟨xy⟩ = 4,3124. Sayfa bu dört sayıyı ilk sekmede, formül kutusunun altındaki 'Bu verinin ortalamaları' satırında gösterir. Başlangıç w = −0,5, b = 2,5 ve η = 0,1. (a) İlk adımı elle at. (b) Kararlılık eşiğini ve uzaklığın binde bire inmesi için gereken adım sayısını bul. (c) İnişin varacağı noktayı hesapla. x ve y birimsiz öğretim verisidir; bütün nicelikler birimsizdir.",
        "Gradyan: L = ⟨(wx + b − y)²⟩ olduğundan ∂L/∂w = 2(w⟨x²⟩ + b⟨x⟩ − ⟨xy⟩) = 2(−1,4421 + 2,9152 − 4,3124) = −5,679 ve ∂L/∂b = 2(w⟨x⟩ + b − ⟨y⟩) = 2(−0,5831 + 2,5 − 2,1498) = −0,466. İkisi de eksi: w de b de artırılırsa kayıp azalır; w yönü on iki kat daha diktir.",
        "İlk adım: w₁ = −0,5 − 0,1·(−5,679) = 0,068 ve b₁ = 2,5 − 0,1·(−0,466) = 2,547. Sayfada Sekmeyi sıfırla'dan sonra Tek adım'a basınca 'w = 0,068 · b = 2,547' yazar; kayıp 4,6612'den 2,4088'e iner.",
        "Hessian: ikinci türevler sabittir, H = 2·[[⟨x²⟩, ⟨x⟩], [⟨x⟩, 1]] = [[5,768; 2,332], [2,332; 2]]. İzin yarısı 3,884, determinant 5,768·2 − 2,332² = 6,098. Özdeğerler λ = 3,884 ± √(3,884² − 6,098) = 3,884 ± 2,998; yani λ_max = 6,882 ve λ_min = 0,886. Durum satırındaki sayılar bunlardır.",
        "Eşik: hata her özyönde (1 − ηλ) ile çarpılır; |1 − ηλ_max| &lt; 1 koşulu η &lt; 2/6,882 = 0,2906 verir. η = 0,1'de çarpanlar 1 − 0,688 = 0,312 ve 1 − 0,0886 = 0,9114'tür; yavaş olan ikincisidir, ρ = 0,9114.",
        "Adım sayısı: ρ<sup>k</sup> = 10⁻³ için k = ln 1000 / (−ln 0,9114) = 6,908 / 0,0928 = 74,5; yani yaklaşık 75 adım (durum satırındaki sayı). η = 0,25'te çarpanlar −0,721 ve 0,7785 olur; k = 6,908 / 0,2504 = 27,6, yani 28 adım. η = 0,3'te ilk çarpan −1,065'tir: hata her adımda büyür.",
        "Varış noktası: gradyanı sıfırlayan çift normal denklemin çözümüdür. w* = (⟨xy⟩ − ⟨x⟩⟨y⟩) / (⟨x²⟩ − ⟨x⟩²) = (4,3124 − 2,5069) / (2,8842 − 1,3598) = 1,8055 / 1,5244 = 1,1844 ve b* = ⟨y⟩ − w*⟨x⟩ = 2,1498 − 1,3811 = 0,7687. Çizelgenin 'normal denklem ↔ 3.000 adımlık iniş' satırlarında iki sütun da bu sayıları gösterir.",
        "İlk güncellemede (w; b) yaklaşık (0,068; 2,547), en küçük hatalı doğrunun katsayıları ise (1,1844; 0,7687) olur. Aynı veride η = 0,1 ile uzaklığın binde bire inmesi 75 adım, η = 0,25 ile 28 adım sürer. Öğrenme hızını artırmak bu aralıkta işe yarar. Kararlılık eşiği yaklaşık 0,2906 olduğundan bu gözlemi sınırsızca sürdüremezsin."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Tek sayıdan ağa geç",
      "body": "Bir sinir ağında pek çok ağırlık var. Her katman önceki katmandan gelen sayıları birleştirir. Araya doğrusal olmayan bir işlem koyunca ağ, tek bir doğruyla ayıramadığın kümeleri ayırabilir.",
      "formula": "a = f(Wx + b);  W₂(W₁x) = (W₂W₁)x",
      "formulaNote": "f bükücü fonksiyondur. Sigmoidin türevi σ(1 − σ) en çok 0,25'tir; çok katmanlı sigmoid ağlarda gradyanın katman katman sönmesinin ve ReLU'nun yaygınlaşmasının bir nedeni budur.",
      "more": "Tek bir doğru neden çapraz köşeleri ayıramaz?",
      "further": [
        "Yapay nöron girdilerini ağırlıklarıyla çarpıp toplar, bir <strong>sabit terim</strong> (b) ekler ve sonucu bükücü bir <strong>etkinleştirme fonksiyonundan</strong> (tanh, ReLU, sigmoid) geçirir. Gizli katmanı olmayan ağda yalnızca çıkış nöronu vardır; olasılığın 0,5 olduğu yer w·x + b = 0 doğrusudur. XOR verisinde iki sınıf çapraz köşelere yerleşmiştir ve hiçbir doğru onları ayıramaz: sayfada bu ağ %48,8 doğrulukta, ln 2 = 0,6931'in hemen yanında bir kayıpla kalır. Bükmeden katman eklemek de çare değildir, çünkü iki doğrusal katman tek bir doğrusal katmana eşittir: W₂(W₁x) = (W₂W₁)x. Araya tanh girince katmanlar birbirine indirgenemez. Dört gizli nöronlu ağın 2·4 + 4 + 4 + 1 = 17 parametresi vardır ve aynı veride 500 adımda eğitimde %100, testte %96 doğruluğa ulaşır. Cybenko'nun 1989'da sigmoid türü etkinleştirmeler için kanıtladığı gibi, tek gizli katmanlı bir ağ yeterince nöronla, kapalı ve sınırlı bir bölgedeki sürekli bir fonksiyona istenen yakınlıkta yaklaşabilir. Kanıt bunun mümkün olduğunu söyler; gradyan inişinin o ağırlıkları bulacağını söylemez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Her ağırlığın payını bul",
      "body": "Tahmindeki hatayı çıkıştan geriye doğru izle. <strong>Geri yayılım</strong> her ağırlığı biraz değiştirmenin kaybı nasıl etkileyeceğini hesaplar. Sonra güncelleme yaparsın. İşe yarayıp yaramadığını yeni örneklerde de ölç.",
      "formula": "δ<sup>(l−1)</sup> = (W<sup>(l)T</sup>·δ<sup>(l)</sup>) ∘ f′;  ∂L/∂W<sup>(l)</sup> = δ<sup>(l)</sup>·a<sup>(l−1)T</sup>",
      "formulaNote": "∘ bileşen bileşen çarpım, a<sup>(l−1)</sup> katmanın girişindeki etkinlik vektörüdür. Yöntemin kökü Linnainmaa (1970) ve Werbos'a (1974) uzanır; 1986 makalesi onu sinir ağlarının olağan aracı yaptı.",
      "more": "Hesaplanan eğimi iki küçük değişiklikle sına",
      "further": [
        "17 türevi en saf yolla da bulabilirsin: her parametreyi azıcık oynat, kaybın ne kadar değiştiğine bak. Bu, parametre başına iki ileri geçiş demektir; 17 parametrede katlanılır, milyarlarca parametrede imkânsızdır. <strong>Geri yayılım</strong> aynı türevlerin hepsini tek bir ileri ve tek bir geri geçişle verir. İleri geçişte her katmanın çıktısı saklanır. Geri geçiş çıktıdan başlar: çapraz entropi ile sigmoid birlikte türevlendiğinde hata payı yalın bir farktır, δ = (p − y)/N. Bir katmanın ağırlık türevi, o katmanın hata payı ile girişindeki etkinliğin çarpımıdır; bir önceki katmanın hata payı da aynı δ'nın ağırlıklarla geriye taşınıp etkinleştirmenin türeviyle çarpılmasıyla bulunur. Püf noktası budur: bir katman için hesaplanan δ, gerisindeki bütün ağırlıkların türevinde yeniden kullanılır; zincir kuralının ortak çarpanları yalnızca bir kez hesaplanır. Sayfa sonucu sınar: varsayılan ağda, eğitim başlamadan önce W1[1,1] için geri yayılım 0,022923 verir, ağırlığı iki yönde 10⁻⁵ kadar değiştiren merkezî fark da 0,022923; bağıl fark 9,5 × 10⁻¹¹."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sıradaki sözcüğü tahmin et",
      "body": "“Bugün hava çok …” diye başlayan bir cümleyi düşün. Dil modeli önceki parçaları kullanarak olası devamları puanlar. Büyük dil modellerinde dikkat katmanı, önceki parçaların bilgisini bağlama göre ağırlıklandırır. Puanları olasılığa çeviren işleme <strong>softmax</strong> denir. Eğitimde doğru parçaya düşük olasılık vermek büyük bir kayıp getirir. Bu kaybın adı <strong>çapraz entropi</strong>.",
      "formula": "p<sub>i</sub> = e<sup>z<sub>i</sub>/T</sup> / Σ<sub>j</sub> e<sup>z<sub>j</sub>/T</sup>;  L = −ln p<sub>doğru</sub>;  Dikkat(Q, K, V) = softmax(QK<sup>T</sup>/√d<sub>k</sub>)·V",
      "formulaNote": "∂L/∂z<sub>i</sub> = (p<sub>i</sub> − y<sub>i</sub>)/T; y<sub>i</sub> doğru aday için 1, ötekiler için 0'dır. d<sub>k</sub> anahtar vektörlerinin boyutudur. Sayfadaki logitler ve vektörler öğretim için seçilmiştir, gerçek bir modelden alınmamıştır.",
      "more": "Dikkat katmanında softmax nasıl kullanılır?",
      "further": [
        "Dil modeli metni <strong>token</strong> denen parçalara böler ve her adımda sözlükteki her aday için ham bir puan, yani <strong>logit</strong> üretir. <strong>Softmax</strong> puanları olasılığa çevirir; <strong>sıcaklık</strong> T puanları böler. Sayfadaki altı adayda 'güzel' T = 1'de 0,4402, T = 0,1'de 0,9933, T = 5'te 0,2185 olasılık alır; sıradaki sözcük bu dağılımdan atılan bir zardır. Eğitim aynı dağılımı cezalandırır: <strong>çapraz entropi</strong>, doğru adaya verilen olasılığın eksi logaritmasıdır. Doğru sözcük 'güzel' ise kayıp −ln 0,4402 = 0,8205 nat, 'mavi' ise 3,8205 nattır; logite göre türevi de yalın bir farktır, p − y. Üçüncü iş <strong>dikkat</strong>tir: her sözcüğün sorgu vektörü q, ötekilerin anahtarı k ile çarpılır ve softmax bu puanlardan ağırlık üretir. Bileşenleri bağımsız, sıfır ortalamalı ve birim varyanslı vektörlerde q·k'nin saçılımı √d<sub>k</sub> ile büyür; sayfa d<sub>k</sub> = 64'te 8,095 ölçer, kuram 8 der. Beş anahtarlı bu deneyde puanlar bölünmezse softmax ağırlığın ortalama 0,899'unu tek anahtara verir ve bu ağırlık 1’e yaklaştıkça türevi küçülür; √d<sub>k</sub>'ya bölününce bu pay 0,463'te kalır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk deneyde tek tahminden 24 noktaya geçince adım sınırını yeniden ölç. Sonra aynı soruyu bir sinir ağı ve dil modeli için sor. Eğitimde kaybın düşmesi, yeni veride daha iyi tahminler yapmayı sağladı mı?",
    "experiments": [
      {
        "title": "Daha büyük adım nerede sorun çıkarır?",
        "predict": "24 noktaya doğru uydururken oranı 0,1’den 0,25’e, sonra 0,3’e getirirsen hangi ayarda hedeften uzaklaşmaya başlarsın?",
        "do": "<strong>Gradyan inişi</strong> sekmesini sıfırla ve Sona git’i seç. Salınım ve Iraksama ayarlarında bunu yinele. Yolun biçimiyle kaybın son değerini karşılaştır.",
        "observe": "Oran 0,1 iken uzaklığın binde bire inmesi yaklaşık 75 adım sürüyor. 0,25 ile yol zikzak çizse de 28 adım yetiyor. 0,3 ile kayıp büyüyor.",
        "explain": "Bu verinin kayıp yüzeyinde sınır yaklaşık 0,2906. Bir yönde kaybın ne kadar hızla kıvrıldığı değişince güvenle atabileceğin adım da değişiyor. Tek tahminde işe yarayan oranı başka bir modele doğrudan taşıyamazsın.",
        "id": "deney-adim-ne-kadar-buyuk-olabilir"
      },
      {
        "title": "Çapraz köşeleri ayır",
        "predict": "Bir karenin karşılıklı köşeleri aynı renkte. Tek bir doğru iki rengi ayırabilir mi? Dört gizli nöron ekleyince karar sınırı nasıl değişir?",
        "do": "<strong>Sinir ağı</strong> sekmesinde “XOR, gizli katman yok” ayarını seç. İki kez 500 adım ilerle. Sonra 1 gizli katman seçip genişliği 4 olarak bırak. 500 adım sonra yüzeyi ve doğrulukları karşılaştır.",
        "observe": "İlk ağın eğitim doğruluğu %48,8. Gizli katmanla eğitimde %100, testte %96 görüyorsun. İkinci ağ renklerin arasına eğri bir sınır çizebildi.",
        "explain": "Tek bir doğru iki köşegenin kesişme noktasını aynı anda iki tarafta bırakamaz. Gizli katmandaki doğrusal olmayan işlevler, birden çok bölgeyi aynı renkle eşlemeye izin verir.",
        "id": "deney-tek-dogru-xor-a-yetmez-peki-turev-dogru-mu"
      },
      {
        "title": "Eğitimde kusursuz, sınamada nasıl?",
        "predict": "Eğitimdeki 24 noktanın hepsini doğru ayırdığında yeni noktaların da hepsini doğru ayırabilir misin?",
        "do": "<strong>Sinir ağı</strong> sekmesinde Aşırı öğrenme ayarını seç. Dört kez 500 adım ilerle. Eğitim ve test sonuçlarını not et. L2 düzenlileştirme değerini 0,01 yapıp tekrarla.",
        "observe": "İlk denemede doğruluk eğitimde %100, testte %72. İkinci denemede eğitimde %91,7, testte %82. Test kaybı 2,3887’den 0,4265’e indi.",
        "explain": "L2 büyük ağırlıklara ek bir bedel getiriyor. Burada eğitim örneklerine uyum azalırken yeni noktaları ayırma başarısı arttı. Başka bir veri kümesinde sonuç değişebilir.",
        "id": "deney-ezber-mi-ogrenme-mi"
      },
      {
        "title": "Aynı puanlarla farklı devamlar",
        "predict": "Puanlar sabitken sıcaklığı artırırsan “güzel” sözcüğünü seçme olasılığı ve diğer seçeneklerin payı ne olur?",
        "do": "<strong>Softmax, dikkat, dil modeli</strong> sekmesinde Soğuk ve Sıcak ayarlarını karşılaştır. Ardından son bölümde ayrılmış cümleyi eğitim metninde geçen “Deniz bugün sakin olmalı.” ile değiştir.",
        "observe": "“Güzel” için olasılık 0,9933’ten 0,2185’e düşüyor. Harf modelinde ayrılmış cümlede karakter başına 3,6714 bit olan kayıp, tanıdık cümlede yaklaşık 2,956 bit.",
        "explain": "Sıcaklık, puanları olasılığa çevirirken aralarındaki farkın etkisini değiştirir. Bu işlem modelin ağırlıklarını güncellemez. Harf modelinde ise baktığın cümle değişti. Tek bir tanıdık cümle yeni metinlerdeki başarıyı ölçmeye yetmez.",
        "id": "deney-sicaklik-zar-ve-saskinlik"
      }
    ]
  },
  "wow": [
    {
      "title": "1958: 'kendi varlığının bilincinde olacak' makine",
      "body": "8 Temmuz 1958'de New York Times, Rosenblatt'ın perceptron'u için Donanma'nın 'yürüyen, konuşan, gören, yazan, kendini çoğaltan ve varlığının bilincinde olan bir elektronik bilgisayarın embriyosu' beklediğini yazdı. Makinenin yaptığı iş, 400 fotoselden gelen 20×20'lik görüntüde iki sınıfı ayırmaktı; ağırlıkları motorların çevirdiği potansiyometrelerdi. Abartılı beklenti ile mütevazı makine arasındaki uçurum, on yıl sonraki hayal kırıklığını besledi. Benzer başlıkları bugün de okuyorsun; sayfadaki ağa bakıp ölçeği hatırla."
    },
    {
      "title": "İki oyuncu ekran kartı, bir alanın yönü",
      "body": "2012 ImageNet yarışmasında Krizhevsky, Sutskever ve Hinton'ın ağı 60 milyon ağırlık taşıyordu ve iki NVIDIA GTX 580 oyun kartında beş altı gün eğitildi. İlk beş tahminde yüzde 15,3 hata yaptı; ikinci olan ekip yüzde 26,2'deydi. On puanı aşan bu fark, görüntü tanımada elle tasarlanan özelliklerin yerini birkaç yıl içinde öğrenilen özelliklere bıraktı. Oyun için tasarlanmış ekran kartları da yapay zekâ araştırmasının olağan donanımı oldu."
    },
    {
      "title": "Fizik Nobel'i bir bilgisayar bilimcisine",
      "body": "2024 Nobel Fizik Ödülü, 'yapay sinir ağlarıyla makine öğrenmesini mümkün kılan temel keşif ve icatlar' için John Hopfield ile Geoffrey Hinton'a verildi; Hinton 1986'daki geri yayılım makalesinin yazarlarındandır. Aynı yıl Kimya Ödülü'nün yarısı Demis Hassabis ile John Jumper'a, protein yapısını amino asit diziliminden tahmin eden AlphaFold için gitti; AlphaFold veri tabanı 2022'de 200 milyonu aşkın protein yapısı tahmini yayımladı. Ağın eğitim verisi, biyologların onlarca yılda deneyle tek tek çözdüğü yapılardı; tahminler deneyin yerini tutmaz, ama ağırlıkları bu sayfadaki türev hilesinin devasa bir sürümüyle ayarlandı."
    }
  ],
  "worked": {
    "title": "Aynı hedefin iki yanında",
    "prompt": "İlk tahmin 0 ve hedef 3. Öğrenme oranını 0,75 seçersen ilk adımda hedefi geçer misin? Kaybı adımın başında ve sonunda hesapla.",
    "steps": [
      "Tahminden hedefi çıkar. Hata 0 − 3 = −3. Karesi 9, yani başlangıçtaki kayıp 9.",
      "Kare kaybın eğimi hatanın iki katı. 2 × (−3) = −6. Bu sayıyı öğrenme oranıyla çarp. 0,75 × (−6) = −4,5.",
      "Bulduğun değeri tahminden çıkar. 0 − (−4,5) = 4,5. Artık hedefin 1,5 birim ötesindesin.",
      "Yeni kaybı hesapla. 1,5 × 1,5 = 2,25. Görselde 0,25 oranıyla ilk adımda ulaştığın 1,5 tahmini için de aynı kaybı bulursun."
    ],
    "result": "İki tahmin de 3’e eşit uzaklıkta. Biri 1,5, öteki 4,5. İkisinde de kayıp 9’dan 2,25’e indi. Bir sonraki adımda birini artırmak, ötekini azaltmak gerekiyor."
  },
  "misconceptions": [
    {
      "myth": "Dil modeli akıcı ve emin yazıyorsa söylediği doğrudur.",
      "truth": "Model, eğitim metinlerine göre olası olan sonraki token'ı seçer; 'olası' ile 'doğru' aynı şey değildir. Uydurma bir kaynak adı ya da yanlış bir tarih, gerçeklerle aynı akıcılıkta gelir. Softmax bölümünde gördüğün zar atışı her sözcükte yinelenir: aynı soruya iki ayrı cevap almanın nedeni budur. Önemli bir bilgiyi bağımsız bir kaynakla doğrulamadan kullanma."
    },
    {
      "myth": "Eğitim verisinde %100 doğruluk, iyi bir model demektir.",
      "truth": "Yeterince esnek bir ağ eğitim örneklerini ezberleyebilir. Sayfanın Aşırı öğrenme ayarında 105 parametreli ağ 24 eğitim noktasının hepsini bilir, ama hiç görmediği 200 noktada doğruluğu %72'dir ve test kaybı 2,3887'ye tırmanır. Ölçüt, eğitimde kullanılmamış ayrı bir test kümesidir. Doğruluğun kendisi de yanıltabilir: sınıflar dengesizse 'herkese hayır de' kuralı bile yüksek doğruluk alır."
    },
    {
      "myth": "Gradyan inişi yeterince adım atarsa en iyi çözümü mutlaka bulur.",
      "truth": "İniş yalnızca bulunduğu yerin eğimini görür. İlk sekmenin B bölümünde x₀ = 0,15 düğmesi inişi derin çukura (f = −3,5139), x₀ = 0,2 düğmesi sığ çukura (f = −1,0702) götürür; ikisini ayıran tepe 0,16994'tedir. Ağda da böyledir: XOR için 2 gizli nöron ilke olarak yeter, ama tohum 1'de ağ 1.000 adım sonra %73,8'de kalır, veriyi ve ilk ağırlıkları değiştiren tohum 2'de %97,5'e çıkar. Bu yüzden tek bir koşudan sonuç okunmaz; deney birkaç tohumla yinelenir."
    },
    {
      "myth": "Sayfadaki harf modeli, büyük dil modellerinin küçültülmüş bir kopyasıdır.",
      "truth": "Ortak olan yalnızca görev ve ölçüdür: sıradaki simgeyi tahmin et, çapraz entropiyle puanla, dağılımdan örnekle. Gerisi başkadır. Harf modeli tek bir önceki harfe bakar; Transformer binlerce token'lık bağlama dikkatle bakar. Biri 31 × 31 = 961 hücrelik bir sayım tablosudur ve 1.030 karakter sayılarak doldurulur; öteki dikkat katmanlarından oluşan derin bir ağdır ve çok büyük metinlerde gradyan inişiyle eğitilir. Harf modelinin ürettiği yazı bu yüzden Türkçeyi andıran hecelerden öteye geçmez; kısa sözcükler rastlantıyla çıkar, cümle çıkmaz."
    }
  ],
  "glossary": [
    {
      "term": "Parametre (ağırlık ve eşik)",
      "definition": "Eğitim sırasında ayarlanan sayılar: bağlantıların çarpanları (W) ve nöronların sabit kaydırmaları (b); sayfadaki varsayılan ağda 17 tanedir."
    },
    {
      "term": "Kayıp fonksiyonu",
      "definition": "Tahmin ile hedef arasındaki uyumsuzluğu tek bir sayıya indiren ölçü; eğitim bu sayıyı küçültmeye çalışır."
    },
    {
      "term": "Gradyan",
      "definition": "Kaybın her parametreye göre türevlerinden oluşan vektör; en dik artış yönünü gösterir, öğrenme ters yönde yürür."
    },
    {
      "term": "Öğrenme oranı (η)",
      "definition": "Gradyan inişinde adım boyu; ikinci dereceden bir kayıpta 2/λ_max eşiğini aşarsa iniş ıraksar, çok küçükse sürünür."
    },
    {
      "term": "Geri yayılım",
      "definition": "Çıktıdaki hata payını zincir kuralıyla katman katman geriye taşıyarak bütün türevleri tek bir geri geçişte hesaplayan yöntem."
    },
    {
      "term": "Logit ve softmax",
      "definition": "Logit, modelin bir adaya verdiği ham puandır; softmax bu puanları üstelini alıp toplama bölerek toplamı 1 olan olasılıklara çevirir."
    },
    {
      "term": "Şaşkınlık (perplexity)",
      "definition": "2 üzeri bit cinsinden çapraz entropi: modelin her adımda kaç eşit olasılıklı seçenek arasında kalmış gibi davrandığı."
    },
    {
      "term": "Aşırı öğrenme",
      "definition": "Modelin eğitim verisinin ayrıntısını ve gürültüsünü ezberleyip yeni veride başarısız olması; ayrı bir test kümesiyle yakalanır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede bu konu bir sözcük dağarcığıdır; üniversitede dört dersin kesişimine dönüşür. <strong>Lineer cebir</strong>: bir katman aslında matris çarpımıdır, a = f(Wx + b); bu sayfadaki adım sınırı da bir matrisin en büyük özdeğerinden okunur. GPT-3'ün (2020) 175 milyar parametresi bu matrislerin elemanlarıdır ve ekran kartları bu çarpımları paralel yaptığı için eğitimin olağan donanımıdır. <strong>Çok değişkenli kalkülüs</strong>: gradyan, Hessian, zincir kuralı ve geri yayılım; otomatik türev kütüphaneleri bu dersin algoritmaya dökülmüş hâlidir. <strong>Olasılık</strong>: softmax bir olasılık dağılımıdır, çapraz entropi kaybı doğru token'a verilen olasılığın eksi logaritmasıdır ve eğitim, en çok olabilirlik kestiriminin ta kendisidir. <strong>Optimizasyon</strong>: gradyan inişi en basit yöntemdir; momentum, Adam ve öğrenme oranı takvimleri aynı vadiye daha akıllıca iner. Sayfada farkı görebilirsin: varsayılan XOR ağı Adam ile 1.000 adımda 0,0056 kayba inerken, aynı η ile düz gradyan inişi 0,6516'da kalır.",
      "Sonra büyük sorular gelir. Neden milyarlarca parametreli bir model ezberlemek yerine genelleştiriyor; klasik istatistik bunu beklemezdi. Model büyüdükçe kayıp, ölçümlerde neden düzgün bir kuvvet yasasına yakın düşüyor ve veri ile parametre arasındaki en verimli oran nedir? Bir modelin davranışını insan tercihlerine nasıl hizalarsın ve bunu nasıl ölçersin? Bu soruların bir kısmı 2020'lerde açıldı, bir kısmı hâlâ açık. Makine öğrenmesi lisans programlarında genellikle ikinci ya da üçüncü sınıfta başlar; ama türev, matris ve olasılığı sağlam öğrenen biri, oraya vardığında yeni hiçbir şey görmez, yalnızca eski araçların yeni bir birleşimini."
    ],
    "topics": [
      "Matris çarpımı ve katmanlar",
      "Hessian, özdeğerler ve koşul sayısı",
      "Zincir kuralı ve otomatik türev",
      "Çapraz entropi ve en çok olabilirlik",
      "Stokastik gradyan inişi ve Adam",
      "Düzenlileştirme ve genelleme",
      "Öz-dikkat ve Transformer",
      "Ölçekleme yasaları"
    ]
  },
  "quiz": [
    {
      "question": "Hedef 8. İlk tahmin 5, yenisi 10. Kare kayıp nasıl değişti?",
      "options": [
        "9’dan 4’e indi",
        "3’ten 2’ye indi",
        "Hedef aşıldığı için arttı"
      ],
      "answer": 0,
      "explanation": "Uzaklık 3’ten 2’ye indi. Kayıp için bu iki sayının karelerini alırsın."
    },
    {
      "question": "Bir model hedefin 2 birim altında. Kare kayıp kullanıyoruz. Öğrenme oranı 1 ise bir adım sonra ne olur?",
      "options": [
        "Tam hedefe ulaşır",
        "Hedefin 2 birim üstüne çıkar",
        "Hedefin 1 birim altında kalır"
      ],
      "answer": 1,
      "explanation": "Hata −2, eğim −4. Tahmine 4 ekleyince hata +2 olur. İki durumda da kayıp 4."
    },
    {
      "question": "Bir dil modeli eğitim cümlelerinde doğru sözcüğe daha yüksek, ayırdığın yeni cümlelerdeyse daha düşük olasılık vermeye başladı. Ne gözlersin?",
      "options": [
        "İki grupta da kayıp düşer",
        "İki grupta da kayıp artar",
        "Eğitim kaybı düşer, yeni cümlelerde kayıp artar"
      ],
      "answer": 2,
      "explanation": "Doğru sözcüğe verilen olasılık azaldıkça çapraz entropi kaybı artar. Eğitimdeki ilerlemeyi yeni metinlerde ayrıca denetlemek bu yüzden önemli."
    }
  ],
  "next": [
    {
      "href": "turev.html",
      "title": "Türev: Kesenden Teğete (Limit Laboratuvarı)",
      "why": "Gradyan denetimindeki merkezî farkın kaynağı: fark bölümünün h küçülürken eğime yaklaşmasını, h fazla küçülünce bilgisayarın yanılmasını izle."
    },
    {
      "href": "cok-degiskenli-kalkulus.html",
      "title": "Çok Değişkenli Kalkülüs: Gradyan, Lagrange ve Çift İntegral",
      "why": "Kısmi türevi, gradyanı ve zincir kuralını seviye haritası üzerinde gör; buradaki kayıp yüzeyinin ve eş yükselti eğrilerinin matematiği orada."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Adım sınırını belirleyen λ_max bir özdeğerdir: Özdeğerler sekmesinde bir matrisin özdeğerlerini ve özvektörlerini bul, QR yinelemesinde her alt köşegen girdisinin |λᵢ₊₁/λᵢ| hızıyla sönerek özdeğerleri büyükten küçüğe nasıl dizdiğini izle."
    },
    {
      "href": "optimizasyon-ve-gradyan-inisi.html",
      "title": "Optimizasyon ve Gradyan İnişi: Dışbükeylik, Öğrenme Oranı ve Momentum",
      "why": "Eğitimin matematiği: öğrenme oranı neden 2/L'yi aşmamalı, koşul sayısı inişi nasıl yavaşlatır, momentum ve Adam ne kazandırır; hepsi ölçülerek."
    }
  ],
  "sources": [
    {
      "title": "Vaswani ve diğerleri (2017) · Attention Is All You Need",
      "url": "https://arxiv.org/abs/1706.03762",
      "note": "Transformer'ın doğduğu makale; sayfadaki ölçekli iç çarpım dikkati formülünün, softmax(QKᵀ/√d_k)·V, kaynağı. Özeti ve ilk şekli lise bilgisiyle okunabilir."
    },
    {
      "title": "3Blue1Brown · Neural networks",
      "url": "https://www.3blue1brown.com/topics/neural-networks",
      "note": "Ağırlıkları, gradyan inişini ve geri yayılımı animasyonla anlatan video dizisi; Transformer ve dikkat bölümleri de var (İngilizce)."
    },
    {
      "title": "MIT OpenCourseWare · 6.036 Introduction to Machine Learning (Fall 2020)",
      "url": "https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/",
      "note": "Denetimli öğrenmeden sinir ağlarına ve pekiştirmeli öğrenmeye uzanan bir lisans dersi (İngilizce)."
    },
    {
      "title": "Nobel Prize · 2024 Fizik Ödülü özeti",
      "url": "https://www.nobelprize.org/prizes/physics/2024/summary/",
      "note": "Hopfield ve Hinton: yapay sinir ağlarıyla makine öğrenmesinin temelleri; resmi gerekçe ve popüler açıklama (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir model hedefi aşarsa tahmini yine de iyileşebilir mi?",
    "intro": "Bir sayı tahmin etmeni istedim. Sen 0 dedin, doğru cevap 3 çıktı. İkinci şansında 4 dersen hedefi geçersin. Peki bu kez kaç birim yanılırsın?",
    "lens": "Sarı nokta modelin tahminini, kesikli çizgi hedefi gösteriyor. İki öğrenme oranını dene. İlk adımdan sonra aradaki boşluğu karşılaştır.",
    "practice": "Bir tahmini üç adım izle",
    "takeaway": "Hedef 3 iken 0’dan 4’e geçince uzaklık üçten bire, kare kayıp dokuzdan bire iner. Tahminin hangi tarafta kaldığı bir sonraki adımın yönünü gösterir. Yeni örneklerde işe yarayıp yaramadığını anlamak için modeli eğitimde görmediği verilerle de sına."
  },
  "moments": {
    "0,25": {
      "at": 300,
      "question": "İlk adımdan sonra sarı nokta nerede durdu? Başlangıçtaki üç birimlik uzaklığın ne kadarı kaldı?",
      "description": "Tahmin 1,5’e geldi. Hedef 3 olduğu için arada 1,5 birim kaldı. Uzaklık yarıya indi."
    },
    "0,5": {
      "at": 300,
      "question": "İlk adım bittiğinde sarı nokta ile hedef arasındaki uzaklık kaç? İkinci adımda nasıl bir değişiklik beklersin?",
      "description": "Sarı nokta 3’e ulaştı. Uzaklık ve kayıp sıfır oldu. Bu örnekte modelin bir sonraki adımda yapacağı düzeltme de sıfır."
    }
  }
};
