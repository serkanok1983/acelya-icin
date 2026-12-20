window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["metalurji-ve-malzeme-muhendisligi"] = {
  "predict": "Dört çekirdek yerine iki çekirdekten büyüme başlarsa merkezdeki boşluk aynı anda kapanır mı?",
  "transfer": {
    "prompt": "Aynı düzende sınır soldan 60 µm uzakta oluştuysa sağ çekirdek kaç saniye geç başladı?",
    "answer": "Soldan 60, sağdan 40 µm yol alındı. Yollar arasındaki 20 µm fark, saniyede 10 µm ilerleyen cephe için 2 saniyelik bir başlangıç farkıdır."
  },
  "slug": "metalurji-ve-malzeme-muhendisligi",
  "title": "Metalurji ve Malzeme: Atomların Dizilişi, Çeliğin Kaderi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir metal soğurken iki kristal çekirdeğinin büyümesini izle. Geç başlayan tanenin sınırı nerede oluşuyor?",
  "hook": "İki kristal aynı hızla büyüyorsa aralarındaki sınır mutlaka ortada mı oluşur? Bir metal soğurken iki kristal çekirdeği oluştu. İlk çekirdek bir süre yalnız büyüdü. Öteki de büyümeye başladığında iki cephenin birbirine yaklaşmasını izleyelim.",
  "bigIdea": "Bir kristalin büyüyen yüzü komşu kristalle karşılaştığında aralarında bir <strong>tane sınırı</strong> oluşabilir. Buluşma yerini başlangıç konumları, büyüme hızları ve başlangıç zamanları birlikte belirler.",
  "story": [
    "Önce yalnız sağdaki ve soldaki iki çekirdeği düşün. Aralarında 480 µm var. Eş hızla ve aynı anda her yöne büyüdüklerinde ilk buluşma iki merkezin tam ortasında olur. Sonra bu noktanın biraz üstüne bak. Oraya ulaşmak için ikisinin de biraz daha büyümesi gerekir. İki yolun uzunlukları hâlâ eşit mi?",
    "Üste ve alta iki çekirdek daha eklediğinde ortadaki nokta yine sağa ve sola eşit uzaklıkta. Ama bu kez üstten ve alttan gelenler daha erken varıyor. Bir sınır çizebilmek için iki çekirdeğe eşit uzaklıkta olmanın yanında üçüncü bir çekirdeğe daha yakın olmamak da gerekiyor.",
    "Renkler, atomların aynı tür kristal yapıda farklı doğrultulara dizilebileceğini anlatıyor. Her bir bölgeye <strong>tane</strong> diyoruz. Yön değişince bir tanede başlayan kayma komşu tanede aynı kolaylıkla süremeyebilir. Şimdi aynı çelikten yapılmış iki şeridin yük kalktığında hangi boyda kalacağını düşünebilirsin.",
    "Büyüme sahnesi bir kesit modeli. Gerçek bir malzemede çekirdekler farklı zamanlarda belirebilir, kristaller bazı yönlerde daha hızlı büyüyebilir. Çizimdeki dört taneyi sayarak bir çelik levhanın ortalama tane çapını bulamazsın. Şerit deneyinde bu çapı ayrı bir ölçüm olarak alıyoruz."
  ],
  "core": [
    {
      "heading": "Tane ile fazı ayır",
      "body": "İki komşu kristalde aynı tür atomlar aynı düzende sıralanabilir. Sıralar farklı yönlere bakıyorsa iki ayrı tane görürsün. Arada tane sınırı bulunması mutlaka kimyasal bileşimin ya da fazın değiştiği anlamına gelmez.",
      "more": "Tane ile fazı nasıl ayırırsın?",
      "further": [
        "<strong>Tane ile fazı nasıl ayırırsın?</strong> Komşu iki ferrit tanesinde atomların diziliş yönü farklı olabilir. Yine de ikisi aynı <strong>faz</strong>a aittir. Demir–sementit diyagramında yatay eksen kütlece karbon yüzdesi, düşey eksen sıcaklıktır. İki fazlı bölgede yatay bir çizgi çek. Uçlar her fazın bileşimini, aradaki konumun ise hangi fazdan ne kadar bulunduğunu gösterir. Bileşimi C₀ olan alaşım için W₁ + W₂ = 1 ve W₁c₁ + W₂c₂ = C₀ yaz. Bu iki denklemi çözünce kaldıraç kuralına ulaşırsın. %0,40 karbonlu çelikte 750 °C için model uçları %0,0193 ve %0,6655. Ferritin payı (0,6655 − 0,40) / (0,6655 − 0,0193) ≈ %41,1. Geri kalan %58,9 ostenit.",
        "W₁ = (c₂ − C₀) / (c₂ − c₁)  ·  W₂ = (C₀ − c₁) / (c₂ − c₁)",
        "Kaldıraç kuralı; yalnızca dengede (yavaş soğutmada) ve iki fazlı alanda geçerlidir. Ötektoid çelikte (C₀ = 0,76): W<sub>α</sub> = (6,70 − 0,76) / (6,70 − 0,022) = 0,889; perlit ağırlıkça yüzde 88,9 ferrit, yüzde 11,1 sementittir. Ötektik sıcaklığını kimi kaynak 1147, kimi 1148 °C yazar; sayfa 1148 °C kullanır.",
        "<strong>Denge diyagramına zaman ekle</strong> Ötektoid bileşimdeki ostenit, yavaş soğuduğunda ferrit ve sementit katmanlarına dönüşebilir. Bu katmanlı yapıya <strong>perlit</strong> denir. Karbonun yer değiştirmesi için zaman gerekir. Yeterince hızlı soğutmada ve uygun sıcaklık aralığında ostenit, karbonun uzun mesafelere yayılmasına gerek kalmadan martenzite dönüşebilir. Sertlik artarken tokluk azalabilir. Başka sıcaklık ve sürelerde beynit gibi yapılar da oluşabilir. Hangi yapının ne kadar oluşacağını bulmak için soğuma geçmişini bilmelisin. Denge diyagramı tek başına bu geçmişi vermez.",
        "γ → α + Fe<sub>3</sub>C  ·  γ → martenzit",
        "İlk dönüşümde karbon atomları fazlar arasında dağılır. İkincisinde kristal örgü, uzun mesafeli difüzyon olmadan yeniden düzenlenir."
      ]
    },
    {
      "heading": "Karşılaşma anını hesapla",
      "body": "İki çekirdeği bir çizgiyle birleştir. Cephelerden her birinin bu çizgide ilerlediği mesafeyi ölç. İki mesafenin toplamı çekirdekler arası uzaklığa ulaştığında ilk teması bulursun.",
      "more": "Bir tane sınırı kaymayı nasıl etkiler?",
      "further": [
        "<strong>Bir tane sınırı kaymayı nasıl etkiler?</strong> Halıdaki küçük bir kıvrımı bir uçtan ötekine yürüttüğünde halının tümünü aynı anda sürüklemeden de yerini değiştirebilirsin. Kristalde bir çizgi kusurunun, yani <strong>dislokasyonun</strong> ilerlemesi de kalıcı kayma yaratır. Komşu tanede kayma düzlemleri başka doğrultuda olabilir. Bu yüzden bir tane sınırından geçiş ek gerilme gerektirebilir. İnce taneli bir metalde aynı uzunlukta daha çok sınıra rastlarsın. Bunu sınamak için ortalama tane çapını değiştirirken öteki malzeme özelliklerini sabit tut.",
        "σ<sub>akma</sub> = σ<sub>0</sub> + k · d<sup>−1/2</sup>",
        "Hall–Petch modelinde d metre cinsinden ortalama tane çapı. Taban gerilmesi 70 MPa, k = 0,74 MPa·m<sup>½</sup>. Çap 100 µm’den 25 µm’ye düşünce katkı 74 MPa’dan 148 MPa’ya, akma sınırı ise 144 MPa’dan 218 MPa’ya çıkıyor. Bu bağıntıyı her boyuta genelleyemezsin.",
        "<strong>Daralan kesitte gerilmeyi ölç</strong> Mühendislik gerilmesini bulmak için kuvveti ilk kesite, gerçek gerilmeyi bulmak için o andaki kesite böl. Homojen uzama ve sabit hacim varsayımında σ<sub>g</sub> = σ<sub>m</sub>(1 + ε<sub>m</sub>) olur. Bir yandan plastik biçim değişimi daha fazla gerilme gerektirir. Buna <strong>pekleşme</strong> denir. Öte yandan kuvveti taşıyan alan küçülür. F = σ<sub>g</sub>A en yüksek değerine geldiğinde dF = 0 koşulu, dσ<sub>g</sub>/σ<sub>g</sub> = −dA/A = dε<sub>g</sub> verir. Bu, boyun vermenin başlangıcı için Considère ölçütüdür. Bir bölgede daralma yoğunlaştıktan sonra bütün numunenin uzamasından o bölgenin kesitini çıkaramazsın.",
        "dσ<sub>g</sub>/dε<sub>g</sub> = σ<sub>g</sub>  ⇒  ε<sub>g</sub> = n  ·  σ<sub>ç</sub> = K·n<sup>n</sup>·e<sup>−n</sup>",
        "K = 800 MPa, n = 0,19 için çekme dayanımı 800 × 0,19<sup>0,19</sup> × e<sup>−0,19</sup> = 482,54 MPa, düzgün uzama e<sup>0,19</sup> − 1 = yüzde 20,925. Bu sonuç elastik uzamayı yok sayar; onu da katınca boyun ε<sub>g</sub> = n + (1 − n)·σ<sub>g</sub>/E değerine kayar. Sayfa ikisini yan yana ölçer."
      ]
    },
    {
      "heading": "İç yapı davranışı etkiler",
      "body": "Metalin kalıcı biçim değiştirmesinde kristal içindeki çizgisel kusurların hareketi rol oynar. Komşu tanenin atom dizilimi farklı yönde olduğunda bu hareket zorlaşabilir. Tane boyu bu yüzden mekanik davranışı etkileyen değişkenlerden biridir.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Karbon ne kadar derine ulaşır?</strong> Karbon atomları kristal içinde bir arayerden ötekine sıçrayabilir. Sıcaklık yükseldiğinde enerji engelini aşma olasılıkları artar. Arrhenius bağıntısı D = D₀ exp(−Q/RT) bu etkiyi difüzyon katsayısına bağlar. ln D ile 1/T grafiğinin eğimi −Q/R olur. Sabit D için Fick denklemi ∂C/∂t = D ∂²C/∂x² biçimindedir. Sabit yüzey derişiminde ve yeterince kalın numunede çözüm, derinliği √(Dt) ile karşılaştırır. Aynı derişimi iki kat derinde görmek için aynı sıcaklıkta dört kat süre gerekir.",
        "C(x,t) = C<sub>s</sub> − (C<sub>s</sub> − C<sub>0</sub>) · erf[x / (2√(Dt))]",
        "Varsayımlar: D sabit, yüzey ilk andan beri C<sub>s</sub>, parça yarı sonsuz ve tek fazlı. Sayfa γ-demirde karbon için D₀ = 2,3 × 10⁻⁵ m²/s ve Q = 148 kJ/mol kullanır; bu sayılar Callister'in ders kitabına dayanan ders slaytlarında geçer; kitaptaki çizelgenin kendisi açılıp denetlenmediği için sayfa onları 'öğretim değeri' diye etiketler. Bu değerlerle 1000 °C'de D = 1,95 × 10⁻¹¹ m²/s'dir ve 100 °C'lik artış onu 2,8 katına çıkarır.",
        "<strong>Bir dişlide karbon profilini oku</strong>",
        "Yüzey karbon oranı %1,00, başlangıç oranı %0,20. 950 °C’de D ≈ 1,0994 × 10⁻¹¹ m²/s. Model %0,40 karbonu 8 saatte hangi derinlikte gösterir? Aynı değeri 1,5 mm derinlikte görmek için kaç saat gerekir?",
        "Aranan oran (1,00 − 0,40) / (1,00 − 0,20) = 0,75. Hata fonksiyonunda erf(0,8134) ≈ 0,75 olduğundan x / (2√(Dt)) ≈ 0,8134.",
        "Süre 8 × 3.600 = 28.800 s. Difüzyon uzunluğu √(Dt) ≈ 0,5627 mm. Aranan derinlik 2 × 0,8134 × 0,5627 ≈ 0,915 mm.",
        "Aynı sıcaklıkta süre derinliğin karesiyle orantılı. Yeni süre 8 × (1,5 / 0,915)² ≈ 21,5 saat.",
        "Modelde 1.050 °C için D ≈ 3,30 × 10⁻¹¹ m²/s. D üç katına çıkarsa aynı Dt çarpımına sürenin üçte birinde ulaşılır.",
        "Modelde 1,5 mm için ilk sıcaklıkta 21,5 saat, ikinci sıcaklıkta yaklaşık 7,2 saat bulursun. Bu karşılaştırma yüzey derişimini ve malzeme fazını sabit kabul ediyor."
      ]
    }
  ],
  "lab": {
    "intro": "Büyümenin ardından fazları, çekme deneyini ve karbonun malzemeye yayılmasını incele. <a href='#sac-serit-atolyesi'>iki sac şeridin nasıl uzayacağını tahmin et</a>",
    "experiments": [
      {
        "title": "Sınırı geç",
        "predict": "727 °C’nin iki yanında çelikte hangi fazların payı değişir?",
        "do": "Faz diyagramında %0,40 karbonu seç. Sıcaklığı 728, 727 ve 726 °C’ye getir. Her adımda önce faz adlarına, sonra yüzdelere bak.",
        "observe": "728 °C’de ferrit %48,5, ostenit %51,5. Tam 727 °C’de model üç fazın birlikte bulunabildiğini gösteriyor. 726 °C’de ferritle sementit görüyorsun.",
        "explain": "İki bilinmeyen payı toplam kütle ve karbon dengesiyle bulursun. Üç fazın birlikte bulunabildiği sıcaklıkta iki denklem tek başına üç payı belirleyemez.",
        "id": "deney-727-c-yi-bir-derece-yukaridan-bir-derece-asagidan-gec"
      },
      {
        "title": "Boyun oluşumu",
        "predict": "Numune yerel olarak daralırken başlangıç alanına göre hesaplanan gerilme nasıl değişir?",
        "do": "Çekme deneyinde yumuşak çelik örneğini seç. Deneyi başlat. Eğrinin tepesinden sonra numunenin nerede inceldiğini izle.",
        "observe": "Mühendislik gerilmesi yaklaşık 481 MPa ile tepeye ulaşıyor. Düzgün uzama yaklaşık %21,2 iken belirgin daralma başlıyor.",
        "explain": "Numune bir süre daha yük taşıyor. Daralan yerde kuvvet daha küçük bir alana yayıldığından mühendislik gerilmesindeki düşüş, gerçek gerilmenin de azaldığını kanıtlamaz.",
        "id": "deney-boyun-nerede-baslar"
      },
      {
        "title": "Yükü kaldır",
        "predict": "Çekme kuvveti sıfıra indiğinde bütün uzama geri döner mi?",
        "do": "Yumuşak çelik örneğinde boşaltma noktasını düzgün uzamanın %50’sine getir. Mor çizginin yatay ekseni kestiği noktayı oku.",
        "observe": "Yaklaşık %10,61 uzamanın 0,28 yüzde puanı geri dönüyor. %10,32 dolayında kalıcı uzama kalıyor.",
        "explain": "Sıfır gerilmede kalan uzama plastik paydır. Pekleşme nedeniyle yeniden aynı yönde yüklenen numunede kalıcı uzama daha yüksek gerilmede başlar.",
        "id": "deney-bosalt-yeniden-yukle-numune-hatirlar"
      },
      {
        "title": "Derine ilerle",
        "predict": "Aynı karbon düzeyini iki kat derinlikte görmek için ne kadar süre gerekir?",
        "do": "Difüzyon bölümündeki karbon profilinde sırayla 2, 8 ve 32 saati seç. Sayısal derinlikle hata fonksiyonunun verdiği derinliği karşılaştır.",
        "observe": "Sayısal derinlikler 0,466, 0,919 ve 1,833 mm. Kuramsal değerler yaklaşık 0,458, 0,915 ve 1,831 mm.",
        "explain": "Dört kat sürede derinliğin iki katına çıkmasını bekliyorduk. Özellikle ilk değerdeki farkı incelemek için uzay adımını küçültüp hesap süresinin nasıl değiştiğine de bak.",
        "id": "deney-iki-kat-derinlik-dort-kat-sure-bir-de-sabirsiz-adim"
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı gerilme, iki sonuç",
      "body": "180 MPa, iri taneli şeridin modeldeki 144 MPa sınırını aşar. İnce taneli şeritte ise 218 MPa sınırının altındadır. Yük kalktığında hangi şeritte iz kalır?"
    },
    {
      "title": "Bir tane, bir faz mı?",
      "body": "Büyüme sahnesindeki dört rengin her biri aynı fazın farklı yönelimini temsil edebilir. Tane sayısından faz sayısını çıkaramazsın."
    },
    {
      "title": "Eğrinin tepesini bul",
      "body": "Yük artmayı bıraktığında bile daralan kesitteki gerilme büyüyebilir. Kuvvetin hangi alana bölündüğünü bilmeden iki gerilme eğrisini karşılaştırma."
    }
  ],
  "worked": {
    "title": "Bir saniyelik fark",
    "prompt": "Aralarında 100 µm bulunan iki cephe saniyede 10 µm ilerliyor. Sağdaki 1 saniye geç başlıyor. Soldan kaç mikrometrede buluşurlar?",
    "result": "Soldaki toplam 5,5 saniye büyüyüp 55 µm yol alır. Sağdaki 45 µm ilerler.",
    "steps": [
      "İlk saniyede sol cephe 10 µm ilerler. Arada 90 µm kalır.",
      "Birlikte her saniye 20 µm kapatırlar. 90/20 = 4,5 saniye daha gerekir."
    ]
  },
  "misconceptions": [
    {
      "myth": "Her renk başka bir fazdır.",
      "truth": "Bir taneden komşusuna geçince kristal yönelimi değişebilir. İki tanenin fazı aynı kalabilir."
    },
    {
      "myth": "Tane çapı dörtte bire inince akma dayanımı iki katına çıkar.",
      "truth": "İki katına çıkan k/√d terimidir. Taban gerilmesi sıfırdan büyükse toplam iki katına ulaşmaz."
    },
    {
      "myth": "Denge diyagramı her soğuma hızında son yapıyı verir.",
      "truth": "Diyagram dengeyi gösterir. Gerçek dönüşüm için sıcaklığın zamanla nasıl değiştiğini de bilmek gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Faz",
      "definition": "Bileşimi ve kristal yapısı her yerinde aynı olan, komşularından sınırla ayrılan madde bölgesi; ferrit, ostenit ve sementit çeliğin fazlarıdır."
    },
    {
      "term": "Bağ çizgisi",
      "definition": "İki fazlı alanda seçilen sıcaklıktan çizilen yatay doğru; faz sınırlarını kestiği iki uç, o sıcaklıkta dengedeki iki fazın bileşimidir."
    },
    {
      "term": "Ötektoid dönüşüm",
      "definition": "Tek bir katı fazın sabit sıcaklıkta iki katı faza birden ayrışması; çelikte 727 °C'de ostenit → ferrit + sementit (perlit)."
    },
    {
      "term": "Martenzit",
      "definition": "Ostenitin hızlı soğutmayla, karbon kaçamadan dönüştüğü gerilmiş tetragonal faz; çok sert, temperlenmeden çok kırılgan."
    },
    {
      "term": "Dislokasyon",
      "definition": "Kristal içinde yarım kalmış bir atom düzleminin kenarı gibi düşünülebilen çizgisel kusur; metalin kalıcı şekil değiştirmesini taşır."
    },
    {
      "term": "Akma dayanımı",
      "definition": "Kalıcı şekil değiştirmenin başladığı gerilme; belirgin akma göstermeyen eğrilerde, elastik doğruya koşut ve yüzde 0,2 kaydırılmış çizginin eğriyi kestiği yerde okunur."
    },
    {
      "term": "Pekleşme",
      "definition": "Metalin plastik şekil değiştirdikçe dislokasyonların çoğalıp birbirine dolanması yüzünden sertleşmesi; σ = K·ε<sup>n</sup> yasasında n üssüyle ölçülür."
    },
    {
      "term": "Aktivasyon enerjisi (Q)",
      "definition": "Bir atomun komşu konuma sıçrayabilmesi için aşması gereken enerji eşiği; ln D ile 1/T doğrusunun eğimi −Q/R'dir."
    }
  ],
  "bridge": {
    "heading": "Bir kesitte sınırları saymak",
    "body": [
      "Kesitin üzerine birkaç yatay çizgi koy. Her çizginin uzunluğunu kestiği tane sınırı sayısına böl. Çizgileri düşey yerleştirdiğinde sonuç sistematik olarak değişiyorsa tanelerin biçimi hakkında ne çıkarabilirsin?",
      "Bu yöntem bir kesitteki ortalama aralık hakkında bilgi verir. Üç boyutlu tanelerin çapını yorumlamak için kesiti nasıl seçtiğini, kaç farklı alanı örneklediğini ve tanelerin yönelip yönelmediğini de düşün."
    ],
    "topics": [
      "Gibbs enerjisi ve faz dengesi",
      "Fick yasaları ve sayısal çözümleri",
      "TTT/CCT diyagramları",
      "Dislokasyon teorisi ve pekleşme",
      "Akma ölçütleri ve plastisite",
      "Kırılma mekaniği ve yorulma",
      "X-ışını kırınımı ve elektron mikroskobu"
    ]
  },
  "quiz": [
    {
      "question": "İki cephe aynı anda başlıyor. Soldaki iki kat hızlı. Sınır nerede oluşur?",
      "answer": 1,
      "options": [
        "Tam ortada",
        "Sağ çekirdeğe daha yakın",
        "Sol çekirdeğin üzerinde",
        "Sınır oluşmaz"
      ],
      "explanation": "Soldaki aynı sürede iki kat yol alır. Aralığın üçte ikisini o kapatır."
    },
    {
      "question": "Bir metalin gerçek gerilme-şekil değiştirme eğrisi σ = K·ε<sup>n</sup> yasasına uyuyor ve n = 0,10. Bu metalden bir çubuk boyun vermeden önce düzgün olarak yaklaşık yüzde kaç uzar?",
      "options": [
        "Yaklaşık 1",
        "Yaklaşık 10,5",
        "Yaklaşık 21",
        "K bilinmeden söylenemez"
      ],
      "answer": 1,
      "explanation": "Considère ölçütü boyunun gerçek şekil değiştirme n'ye eşit olduğunda başladığını söyler; K sadeleşir. Mühendislik uzamasına çevir: e<sup>0,10</sup> − 1 = 0,105. Sayfada Pekleşme üssü n = 0,10 yapınca kuram sütunu 10,517 %, ölçülen 10,833 % yazar; aradaki küçük fark elastik uzamadır. n iki katına çıkarsa düzgün uzama da kabaca iki katına çıkar: derin çekilecek sac için yüksek n aranmasının nedeni budur."
    },
    {
      "question": "Sementasyon hesabında ızgara aralığını 0,10 mm'den 0,05 mm'ye indiriyor, adım oranını r = 0,40'ta tutuyorsun. Aynı 8 saati hesaplamak için gereken zaman adımı sayısı nasıl değişir?",
      "options": [
        "Değişmez",
        "Yaklaşık 2 katına çıkar",
        "Yaklaşık 4 katına çıkar",
        "Yaklaşık 8 katına çıkar"
      ],
      "answer": 2,
      "explanation": "r = D·Δt/Δx² sabit kalacaksa Δx yarıya inince Δt dörtte bire inmelidir; aynı süre için dört kat adım gerekir. Sayfa bunu gösterir: 0,10 mm'de 'Δt = 360,0 s · 80 adım', 0,05 mm'de 'Δt = 90,9 s · 317 adım'. Düğüm sayısı da iki katına çıktığından toplam iş yaklaşık sekiz kat artar. Açık şemanın bedeli budur; kararlılık sınırı r ≤ ½ ince ızgarada çok küçük adımlar dayatır."
    }
  ],
  "next": [
    {
      "href": "kristal-yapilar.html",
      "title": "Kristal Yapılar: Birim Hücre, Paketleme ve X-Işını Kırınımı",
      "why": "Ferrit ile ostenitin kafesleri orada: birim hücreyi döndür, atom sayısını, komşu sayısını ve doluluğu geometriden ölç; X-ışını kırınımı sekmesinde toz desenini indisleyip örgü sabitini bul."
    },
    {
      "href": "mukavemet.html",
      "title": "Mukavemet: Gerilme, Sehim ve Burkulma",
      "why": "Buradaki çekme eğrisinin elastik başlangıcı orada bir çubuğa, kirişe ve kolona uygulanır: kesiti değiştir, gerilmenin, sehimin ve burkulmanın ayrı sorular olduğunu sayılarla gör."
    },
    {
      "href": "celik-yapilar.html",
      "title": "Çelik Yapılar: Kesit, Bağlantı ve Kararlılık",
      "why": "Akma dayanımını burada ölçtüğün çelik orada bir kesite, bulonlu bir bağlantıya ve bir kolona dönüşür; aynı malzemenin geometriyle nasıl başka davrandığını incele."
    },
    {
      "href": "maden-muhendisligi.html",
      "title": "Maden Mühendisliği: Tenör, Açık Ocak ve Cevher Hazırlama",
      "why": "Hikâyenin bir önceki durağı: metalin cevherde ne kadar bulunduğu, kayanın nasıl kazıldığı ve ufalanıp ayrıldığı; ergitmeden önceki bütün hesap."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · 3.091SC Introduction to Solid State Chemistry",
      "url": "https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/",
      "note": "Kusurlar, difüzyon (Fick yasaları, Arrhenius) ve faz diyagramları üzerine birinci sınıf ders videoları ve problem setleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Pearlite",
      "url": "https://en.wikipedia.org/wiki/Pearlite",
      "note": "Ötektoid dönüşüm (yüzde 0,76 C, 727 °C) ve perlitin katmanlı yapısı. Perlitin iç bileşimini 87,5 % ferrit + 12,5 % sementit diye verir; sayfanın değişmez noktalarıyla 88,9 / 11,1 çıkar, fark kullanılan sayı takımındandır (İngilizce)."
    },
    {
      "title": "Wikipedia · Necking (engineering)",
      "url": "https://en.wikipedia.org/wiki/Necking_(engineering)",
      "note": "Boyun verme ve Considère'in 1885'te yayımladığı ölçüt: gerçek eğrinin eğimi gerçek gerilmeye indiğinde yük artık artmaz (İngilizce)."
    },
    {
      "title": "Vikipedi · Çelik",
      "url": "https://tr.wikipedia.org/wiki/%C3%87elik",
      "note": "Çeliğin tanımı, karbon oranına göre sınıfları ve üretim tarihçesi (Türkçe)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Dört çekirdek": {
      "at": 500,
      "question": "Sarı halka hem sağa ve sola hem de yukarıya ve aşağıya eşit uzaklıkta. Hangi iki tanenin ortada sınır oluşturduğunu çizgilerin yönünden nasıl anladın?",
      "description": "Serbest büyüme yarıçapı 150 µm. Ortaya 90’ar µm uzaktaki üst ve alt çekirdekler buluşmuş. Kesitin ortasından yatay bir sınır geçiyor."
    },
    "İki çekirdek": {
      "at": 500,
      "question": "İki cephe 150’şer µm ilerledi. Aralarındaki boşluk kaç mikrometre? Bu boşluk kapandığında ilk temas noktasını nerede beklersin?",
      "description": "Merkezler 480 µm aralıklı. Her cephe 150 µm ilerledi. Aralarında 180 µm, her biriyle sarı halka arasında 90 µm boşluk kaldı."
    }
  },
  "reading": {
    "question": "İki kristal aynı hızla büyüyorsa aralarındaki sınır mutlaka ortada mı oluşur?",
    "intro": "Bir metal soğurken iki kristal çekirdeği oluştu. İlk çekirdek bir süre yalnız büyüdü. Öteki de büyümeye başladığında iki cephenin birbirine yaklaşmasını izleyelim.",
    "lens": "Sarı işarete en yakın iki çekirdeği bul. Her biri aynı yarıçapa ulaştığında hangi bölgede boşluk kaldığını kontrol et.",
    "practice": "İki tanenin buluşmasını izle",
    "takeaway": "Eş hızlar yalnızca eşit sürede alınan yolları eşitler. Bir çekirdek önce büyümeye başladıysa iki cephenin buluştuğu yer geç başlayana daha yakın olur."
  }
};
