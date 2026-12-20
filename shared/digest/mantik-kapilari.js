window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["mantik-kapilari"] = {
  "predict": "Sağdan sola kaç hanede elde çıkacak ve ilk hâline göre kaç ışık değişecek?",
  "transfer": {
    "prompt": "Bir bisiklet sayacında beş ışık var. Bir bisiklet geçince 10111 deseni değişiyor. Görevli yalnız bir ışığın yanıp üç ışığın söndüğünü söyledi. Doğru mu? Yeni deseni ve sayıyı yaz.",
    "answer": "Sağdaki üç 1 sıfırlanır. Sekizler hanesindeki 0 yanar ve elde orada biter. Soldaki 1 yanmaya devam eder. Yeni desen 11000, değeri 16 + 8 = 24. Görevlinin saydığı dört değişim doğru."
  },
  "slug": "mantik-kapilari",
  "title": "Mantık Kapıları: Karardan Hesaba",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Dört ışıklı bir tabelada puanı bir artır. İki kapının her basamakta hangi kararı verdiğini bul, son eldeyi görünür kıl.",
  "hook": "Takım bir puan aldı. Tabeladaki dört ışık birden nasıl değişti? Okul turnuvasının puan tabelasında dört ışık var. Yananların değerlerini topluyorsun. Sağdan sola bir, iki, dört ve sekiz puan. Önce yedi puanlık, sonra beş puanlık takımı birer puan ilerlet.",
  "bigIdea": "Her hane iki karar verir. <strong>XOR</strong> eski bit ile o haneye eklenen bit farklıysa ışığı yakar. <strong>AND</strong> ikisi de 1 ise sola bir elde gönderir. Bir eklerken ilk boş haneye vardığında zincir biter.",
  "story": [
    "1854'te George Boole, <em>An Investigation of the Laws of Thought</em> adlı kitabında mantıksal çıkarımı cebirle ele aldı. Amaç bir elektronik işlemci tasarlamak değildi; sınıflar, önermeler ve çıkarımlar üzerinde sembollerle çalışmaktı. Bir sınıftan yine aynı sınıfı seçmenin yeni bir şey değiştirmemesi, x² = x gibi alışılmış sayı cebrinden farklı bir kurala yol açıyordu. Bugün kullandığımız Boole cebri bu tarihsel çalışmayla ilişkilidir; kitabın bütün notasyonunu modern kapı denklemleriyle özdeş saymak doğru olmaz.",
    "Claude Shannon'ın 1938'de yayımlanan <em>A Symbolic Analysis of Relay and Switching Circuits</em> makalesi başka bir soruya yöneldi: Çok sayıda anahtar ve röleden oluşan bir devreyi nasıl çözümler, aynı işi daha az bağlantıyla nasıl yaparız? Devrenin davranışı denklemlere çevrilince sembolik mantık, çizimler arasında güvenilir bir çeviri dili oluyordu. Makalenin son örneklerinden biri ikili sayıların elektriksel toplanmasıydı. Böylece bir önermenin doğru olma koşullarıyla bir makinenin toplama koşulları aynı matematikte buluştu.",
    "Laboratuvardaki dört bitlik toplayıcı bu köprüyü küçük ölçekte yeniden kurar. Bir basamak iki veri bitiyle gelen eldeyi alır; toplam bitini ve bir sonraki basamağa gidecek eldeyi verir. Dört basamağın hiçbirinin 7 sayısını bir bütün olarak tanıması gerekmez. Her birinin yerel kuralı doğru çalışır ve taşıma doğru bağlanırsa, bütün devre 7 + 1 = 8 sonucunu üretir. Bir sistemi parçalarından anlayabilmek, bilgisayar mühendisliğinin en verimli düşünme biçimlerinden biridir."
  ],
  "core": [
    {
      "heading": "Bir ışığa değer ver",
      "body": "Sönük bir ışığı 0, yananı 1 ile göster. Her biri bir <strong>bit</strong> taşır. Sağdan ikinci ışık iki puan, üçüncü ışık dört puan değerinde. Bu yüzden 0101 desenindeki iki ışık takıma 4 + 1 = 5 puan verir.",
      "formula": "AND: A ∧ B<br>OR: A ∨ B<br>XOR: A ⊕ B<br>NOT: ¬A",
      "formulaNote": "A ve B boyutsuz bit değerleridir; ∧, ∨, ⊕ ve ¬ farklı mantıksal işlemlerdir. NOT'un yalnız bir girişi vardır.",
      "more": "Tek ve çift girişli kapılar",
      "further": [
        "<strong>Bit</strong>, iki olası değerden birini taşıyan bilgi birimidir. Bu sayfada 0 ve 1 ile çalışıyoruz; kapıdaki A ve B ise bu değerleri alabilen girişlerdir. AND iki koşulun birden, OR en az birinin, XOR tam birinin sağlanmasını ister; NOT tek girdiyi tersler. NAND ve NOR, AND ve OR sonuçlarının değili; XNOR iki bitin eşitlik denetimidir. Fiziksel bir çipte bu değerler gerilim aralıklarıyla temsil edilebilir. 0 mantıksal değerinin her koşulda tam 0 volt olması gerekmez; bu laboratuvar gerilim veya gürültü ölçmez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Puan ekleyen iki kuralı yaz",
      "body": "Eski bit ile gelen bitin dört eşleşmesi var. 00’da sonuç sıfır. 01 ve 10’da bu haneye 1 yaz. 11’de iki birlik bir ikilik eder. Bu haneye 0 yazıp sola bir elde gönder. Dört satırın tamamına <strong>doğruluk tablosu</strong> denir.",
      "formula": "f: {0,1}ⁿ → {0,1}; giriş durumu sayısı = 2ⁿ",
      "formulaNote": "Bir çıkışlı, belleksiz, ideal bir işlev anlatılıyor. Aynı tablo gerçek devrelerin hız, enerji veya gürültü özelliklerinin eşit olduğunu söylemez.",
      "more": "Eşdeğerliği tabloyla sınamak",
      "further": [
        "İki bağımsız bitin olası girişleri 00, 01, 10 ve 11'dir. <strong>Doğruluk tablosu</strong> her girişin çıkışını listeler; böylece bir kapının yalnız birkaç örneğini değil, ideal davranışının tamamını tanımlar. İki devrenin dört satırda da eşleşmesi, iki girişli bu Boolean işlevlerin eşdeğerliğini kanıtlar. Bir satırın farklı çıkması ise eşdeğerliği çürütmeye yeter. Giriş sayısı büyüdüğünde tablo da büyür: n giriş için 2ⁿ satır vardır. Bu, doğrulamayı yalnız gözle denemenin neden hızla zorlaştığını açıklar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Elde ne zaman çıkmaz?",
      "body": "İki bitin de 1 olması elde için yeterli. Öyleyse elde çıkmaması için en az birinin 0 olması yeter. 10 satırında yalnız bir sıfır var. İki sıfır arayan bir kural bu satırda yanılır. Bu ayrımı <strong>De Morgan yasaları</strong> ile yazabilirsin.",
      "formula": "¬(A ∧ B) ≡ ¬A ∨ ¬B<br>¬(A ∨ B) ≡ ¬A ∧ ¬B",
      "formulaNote": "≡, bütün girişlerde eşdeğerlik demektir. Bir seçili satırdaki L = R eşitliğinden daha güçlü bir iddiadır.",
      "more": "Bir koşulun değilini bulmak",
      "further": [
        "“İkisinin de olması doğru değil” ile “ikisinin de olmaması doğru” aynı söz değildir. İlk cümle, koşullardan en az birinin yanlış olmasını ister; ikincisi ikisini birden yanlış ister. <strong>De Morgan yasaları</strong> bu ayrımı cebirle tutar: bir AND sonucunu terslemek, terslenmiş girişleri OR ile birleştirmektir. OR'un değili için de terslenmiş girişler AND ile birleşir. A = 0, B = 1 satırını dene: ¬(A ∧ B) = 1 iken ¬A ∧ ¬B = 0. Girişleri tersleyip aynı işlemi korumak bu satırda yakalanır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı kararı tersinden kur",
      "body": "<strong>NAND</strong> kapısı iki giriş de 1 iken 0 üretir. Bu çıkış, elde çıkmayan durumları işaretler. Çıkışı bir kez daha terslersen elde bitini bulursun. Farklı kapı dizilerinin aynı kararı verebildiğini dört satırda da sına.",
      "formula": "N(A,B) = ¬(A ∧ B)<br>¬A = N(A,A)<br>A ∧ B = N(N(A,B),N(A,B))<br>A ∨ B = N(N(A,A),N(B,B))",
      "formulaNote": "N iki girişli NAND'dır; AND ifadesindeki aynı iç N(A,B) çıktısı iki girişe paylaştırılabilir. Eşdeğerlik, ideal mantıksal davranış içindir.",
      "more": "Yalnız NAND ile devre kurmak",
      "further": [
        "NAND'ın iki girişine aynı A bitini bağlarsan ¬A elde edersin. Bir NAND çıktısını bu biçimde yeniden terslersen AND oluşur. A ile B'yi ayrı ayrı tersleyip NAND'a verirsen, De Morgan sayesinde OR elde edilir. AND, OR ve NOT ile herhangi bir sonlu doğruluk tablosu kurulabilir: çıkışı 1 olan her satırı bir AND koşuluyla seç, bu koşulları OR ile birleştir. Dolayısıyla yalnız iki girişli NAND kullanmak da yeterlidir; buna <strong>işlevsel tamlık</strong> denir. Bu varlık sonucu, NAND ile kurulan her devrenin en küçük veya en hızlı olduğu anlamına gelmez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Basamakları birbirine bağla",
      "body": "Bir puan eklerken her sütunda eski bitle sağdan gelen biti toplarsın. İki ayrı sayıyı toplarken aynı sütuna iki veri biti ile sağdan gelen elde girebilir. Üç girişi birlikte işleyen <strong>tam toplayıcı</strong> yine bir toplam biti ve bir elde çıkarır.",
      "formula": "Sᵢ = Aᵢ ⊕ Bᵢ ⊕ Cᵢ<br>Cᵢ₊₁ = (Aᵢ ∧ Bᵢ) ∨ ((Aᵢ ⊕ Bᵢ) ∧ Cᵢ)<br>Aᵢ + Bᵢ + Cᵢ = Sᵢ + 2Cᵢ₊₁",
      "formulaNote": "Son satır sıradan tamsayı toplamıdır; üsttekiler Boolean işlemlerdir. Dört bit için A + B + C₀ = S₀ + 2S₁ + 4S₂ + 8S₃ + 16C₄.",
      "more": "Tam toplayıcı ve dört basamaklı taşıma hesabı",
      "further": [
        "İki biti toplarken 1 + 1 = 2 sonucu tek bite sığmaz. <strong>Yarım toplayıcı</strong> bu yüzden iki çıkış verir: S = A ⊕ B birler basamağı, C = A ∧ B ikiler basamağıdır. <strong>Tam toplayıcı</strong> önceki basamaktan gelen Cᵢ'yi de ekler. P = A ⊕ B, taşımanın iletilebildiği durumu; G = A ∧ B ise bu basamakta taşıma üretildiği durumu ayırır. Çıkış taşıması G ∨ (P ∧ Cᵢ) olur. Yerel özdeşliği basamak ağırlığı 2ⁱ ile çarpıp bütün basamaklarda topladığında ara taşımalar iki tarafta sadeleşir: bütün sayının toplamı, sonuç bitleri ve en sondaki taşıma tarafından korunur.",
        "<strong>Eldeyi üreten kim, ileten kim?</strong> Dört bitlik işaretsiz toplayıcıda A = 9, B = 6 ve ilk taşıma C₀ = 1 olsun. Her basamağın P, G, S ve çıkan taşımasını bul; alt dört bit ile tam sonucu ayır. Bitler boyutsuzdur, onluk sayılar yalnız ikili örüntülerin değerini gösterir.",
        "İkili yaz: A = 1001₂, B = 0110₂. Her basamakta Aᵢ ile Bᵢ farklıdır; dolayısıyla dört basamağın tamamında Pᵢ = Aᵢ ⊕ Bᵢ = 1, Gᵢ = Aᵢ ∧ Bᵢ = 0.",
        "En sağdaki bit 0'a C₀ = 1 gelir. S₀ = P₀ ⊕ C₀ = 0; C₁ = G₀ ∨ (P₀ ∧ C₀) = 1. Yerel toplam 1 + 0 + 1 = 0 + 2×1 biçimindedir.",
        "Bit 1 ve 2'de 0 + 1 + 1, bit 3'te 1 + 0 + 1 hesaplanır. Hepsinde Sᵢ = 0, çıkan taşıma 1'dir. G hiçbir basamakta 1 olmaz; dışarıdan gelen taşıma dört P = 1 basamağının tamamından iletilir.",
        "Ağırlıkları topla: S₀ + 2S₁ + 4S₂ + 8S₃ + 16C₄ = 0 + 0 + 0 + 0 + 16 = 16. Alt dört bit 0000, beş bitlik tam sonuç 10000₂'dir; 9 + 6 + 1 = 16 doğrulanır.",
        "Sayfada 4 bit · taşımalı toplama seçip 9 + 6 + 1 düğmesine bas. Her basamağı seçerek P = 1, G = 0, H = 1 değerlerini gör. İlk taşıma C₀ kutusunu kapatırsan bütün S bitleri 1 olur: sonuç 01111₂ = 15, son taşıma 0.",
        "Dört sonuç biti 0000, son elde biti 1’dir. İkisini birlikte okuduğunda ikilik 10000, yani 16 elde edilir. Yalnız dört bitlik alanı okuyunca görülen 0 aynı işlemin 16’ya bölümünden kalandır. Çıktıdaki beşinci ışık tam burada iki yorumu ayırır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Tabelada izlediğin kuralları önce tek bir kapıda dene. <strong>Uygula</strong> ile istediğin tablo satırını seçebilirsin. Toplayıcıya geçtiğinde elde sütununu hemen sağındaki basamağın çıkışıyla karşılaştır.",
    "experiments": [
      {
        "title": "İki tane 1, iki farklı VEYA",
        "predict": "İki bit de 1 olunca toplam ışığı sönmeli. OR ve XOR kapılarından hangisi bu koşulu karşılar?",
        "do": "Kapılar ve tablolar sekmesinde A ve B’yi işaretle. OR ve XOR’u sırayla seç. 11 satırını ve her tablodaki 1 sayısını oku.",
        "observe": "OR üç satırda, XOR iki satırda 1 üretir. Ayrıldıkları tek satır 11. Bu satırda OR çıkışı 1, XOR çıkışı 0 olur.",
        "explain": "OR için en az bir girişin 1 olması yeter. XOR iki girişin farklı olmasını ister. İki birlik çift oluşturduğunda birler hanesinde tek kalmaz.",
        "id": "deney-iki-tane-1-iki-farkli-veya"
      },
      {
        "title": "Bir örnek onaylar, karşı örnek çürütür",
        "predict": "“İkisi birlikte 1 olmasın” ile “ikisi de 0 olsun” kurallarını 00 satırından ayırabilir misin? Hangi satırı seçerdin?",
        "do": "De Morgan yasalarında sıfırla. Karşı örnek ara seçeneğiyle 00 ve 01 satırlarına bak. Ardından doğru eş seçeneğiyle tabloyu yeniden oku.",
        "observe": "00 satırında iki çıkış da 1. 01’de soldaki 1, sağdaki 0 olur. Doğru eş seçilince dört satırın tamamı uyuşur.",
        "explain": "İki girişin VE sonucunu terslemek, girişlerin terslerini VEYA ile birleştirmeye denktir. 01’de tek bir sıfır ilk koşulu sağlar.",
        "id": "deney-bir-ornek-onaylar-karsi-ornek-curutur"
      },
      {
        "title": "Toplam biti sıfır olsa da toplam sıfır değil",
        "predict": "İki giriş de 1 iken sağdan bir elde daha gelirse hangi çıkış değişir?",
        "do": "Bitlerden toplamada yarım toplayıcıyı seç. A ve B’yi işaretle. Tam toplayıcıya geçip gelen taşıma kutusunu işaretle.",
        "observe": "Önce ikilik 10, sonra ikilik 11 görünür. İki durumda da çıkan elde 1. Toplam biti 0’dan 1’e döner.",
        "explain": "İki giriş zaten bir çift oluşturuyor. Gelen birim bu çiftin yanında tek kalıyor. Bir çift ile bir tek, üç birim eder.",
        "id": "deney-toplam-biti-sifir-olsa-da-toplam-sifir-degil"
      },
      {
        "title": "Taşımanın dört basamaklık yolculuğu",
        "predict": "7 + 1 ile 15 + 1 işlemlerinde ilk üç basamağın eldeleri aynı. Hangi giriş son eldeyi değiştiriyor?",
        "do": "Bitlerden toplamada dört bitli seçeneğe geç. 7 + 1 ve 15 + 1 düğmelerini sırayla dene. Son basamaktaki iki veri bitini, gelen ve çıkan eldeyi karşılaştır.",
        "observe": "İlk işlemde son hane 0 + 0 + 1 alır. İkincide 1 + 0 + 1 alır. Tam sonuçlar 01000 ve 10000 olur.",
        "explain": "Boş sekizliğe bir sekizlik sığar. Dolu sekizliğe bir tane daha gelince iki sekizlik bir on altılık eder. Beşinci ışık bu değeri taşır.",
        "id": "deney-tasimanin-dort-basamaklik-yolculugu"
      }
    ]
  },
  "wow": [
    {
      "title": "Dört satır, on altı farklı işlev",
      "body": "İki girişin dört satırlık tablosunda her çıkış ayrı ayrı 0 veya 1 seçilebilir: toplam 2⁴ = 16 farklı Boolean işlev vardır. Sayfadaki altı iki girişli kapı bu listenin yalnız bir bölümüdür; sürekli 0, sürekli 1 veya yalnız A'yı kopyalamak da geçerli işlevlerdir. Dört girişte ise 16 satır ve 2¹⁶ = 65.536 olası işlev bulunur. Bu sayım devre çizmeden yapılır."
    },
    {
      "title": "Dört NAND bir XOR eder",
      "body": "N(A,B) NAND olsun. T = N(A,B), U = N(A,T), V = N(B,T) ve Y = N(U,V) kur: dört kapının çıkışı XOR'dur. 00, 01, 10, 11 girişleri için Y sırasıyla 0, 1, 1, 0 çıkar. İlk kapının T çıktısı iki ayrı kapıya gider; bu bağlantı paylaşımı sayesinde aynı ara işlemi iki kez kurmak gerekmez."
    },
    {
      "title": "Bir bitlik bekçi, bütün hataları göremez",
      "body": "Bir bit dizisinin XOR'u, içindeki 1 sayısının tek mi çift mi olduğunu söyler. Dört veri bitine toplam 1 sayısını çift yapan bir eşlik biti eklersen 5 bitlik 32 desenin yalnız 16'sı geçerli olur. Bu beş bitin tek sayıda konumu terslenirse eşlik bozulur; çift sayıda konumu terslenirse eşlik değişmez ve hata kaçırılır. Bu nedenle eşlik denetimi tek bit hatasını saptar ama tek başına hatalı bitin yerini bulmaz."
    }
  ],
  "worked": {
    "title": "On bir puandan on ikiye",
    "prompt": "Tabelada 1011 yazıyor. Hakem bir puan daha verdi. Hangi ışıklar değişir? En soldaki ışığın durumunu hesap yapmadan nasıl tahmin edebilirsin?",
    "steps": [
      "Önce puanı kontrol et. 8, 2 ve 1 yanıyor. Bunlar 11 puan eder.",
      "Birler hanesinde 1 + 1 iki eder. Buraya 0 yaz. İkiler hanesine gelen elde oradaki 1 ile birleşir. İkiliği de söndürüp bir dörtlük gönder.",
      "Dörtler hanesi boş. Buraya 1 yazınca elde biter. Sekizler hanesine dokunma.",
      "Soldan sağa 1100 oku. Yanan iki ışığın toplamı 8 + 4 = 12."
    ],
    "result": "Üç ışık değişti. Sağdan başlayınca ilk 0 üçüncü sırada olduğu için sekizliğe elde ulaşmayacağını baştan görebilirdin."
  },
  "misconceptions": [
    {
      "myth": "OR ile XOR aynı VEYA işleminin iki adıdır.",
      "truth": "OR iki giriş de 1 olduğunda 1 verir; XOR bu durumda 0 verir. İki girişin farklı olmasını istemek ile en az birinin 1 olmasını istemek farklı koşullardır. Dört satırlık tabloda ayrıldıkları tek satır 11'dir."
    },
    {
      "myth": "İki devre bir örnekte aynıysa eşdeğerdir.",
      "truth": "Eşdeğerlik bütün izinli girişlerde aynı çıkışı gerektirir. İki girişli ideal bir işlevde dört satırın tamamı denetlenebilir. Bir karşı örnek iddiayı çürütür; birkaç uyumlu örnek kalan satırlar hakkında garanti vermez."
    },
    {
      "myth": "Bir taşıma oluştuysa sonuç mutlaka taşmıştır.",
      "truth": "Ara basamak taşıması ile son taşıma farklıdır. 7 + 1'de ilk üç basamak taşıma verir ama C₄ = 0'dır; 8 dört bite sığar. Bu sayfa işaretsiz sayıları kullanır. İkinin tümleyeniyle işaretli toplamada taşma ölçütü ayrıca tanımlanır."
    },
    {
      "myth": "Aynı doğruluk tablosu, aynı fiziksel devre demektir.",
      "truth": "Tablo yalnız ideal mantıksal giriş–çıkış ilişkisini belirler. Aynı işlev farklı kapı sayılarıyla, farklı gecikme ve enerji maliyetleriyle kurulabilir. Buradaki anlık güncelleme, gerçek kapıların sıfır sürede çalıştığı anlamına gelmez."
    }
  ],
  "glossary": [
    {
      "term": "Bit",
      "definition": "İki olası değerden birini taşıyan; burada 0 ve 1 ile gösterilen bilgi birimi."
    },
    {
      "term": "Boolean işlev",
      "definition": "Her izinli ikili giriş birleşimine belirli bir ikili çıkış atayan matematiksel işlev."
    },
    {
      "term": "Doğruluk tablosu",
      "definition": "Bir mantıksal işlevin bütün olası girişlerini ve her birinin çıkışını listeleyen tablo."
    },
    {
      "term": "Eşdeğerlik",
      "definition": "İki mantıksal ifadenin bütün izinli girişlerde aynı sonucu vermesi."
    },
    {
      "term": "İşlevsel tamlık",
      "definition": "Bir kapı kümesinden, sonlu sayıdaki ikili girişin herhangi bir Boolean işlevinin kurulabilmesi."
    },
    {
      "term": "Taşıma",
      "definition": "Bir basamaktaki toplamın sonraki basamağa aktarılan, o basamağın ağırlığıyla sayılan kısmı."
    },
    {
      "term": "Birleşimsel devre",
      "definition": "İdeal çıkışı yalnız mevcut girişlerine bağlı olan, durum belleği içermeyen mantık devresi."
    },
    {
      "term": "Eşlik biti",
      "definition": "Bir bit grubundaki 1 sayısını seçilen tek veya çift koşuluna tamamlamak için eklenen denetim biti."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü: doğruluk, maliyet ve zaman",
    "body": [
      "Ayrık Matematik ve Sayısal Mantık derslerinde bir tablodan denklem, denklemden devre çıkarılır. Çıkışı 1 olan satırların koşullarını OR ile birleştirmek sistematik bir başlangıçtır; cebirsel özdeşlikler ve Karnaugh haritaları ifadeyi sadeleştirebilir. Her sadeleştirme adımı eşdeğerliği korumalıdır. Buradaki De Morgan tablosu bu fikrin küçük bir denetleyicisidir. Giriş sayısı büyüdüğünde bütün satırları sırayla denemek pahalılaşır; biçimsel doğrulama ve Boolean doyurulabilirlik yöntemleri daha büyük devrelerin doğruluğuna yönelir.",
      "Bilgisayar Organizasyonu dersinde tam toplayıcılar bir aritmetik birime bağlanır. Dört bitlik örnekte taşıma bağımlılığını gözle izledin; n bitlik sıradan taşıma zincirinde en kötü yol n basamak boyunca uzayabilir. Gerçek kapı gecikmeleri modele katıldığında bu bir hız sınırıdır. Taşıma üretme ve iletme ifadelerini gruplayan tasarımlar, ağaç biçiminde daha az mantıksal derinlik sağlayabilir; alan ve bağlantı maliyeti de değerlendirilir. Bellek elemanları ve saat eklendiğinde birleşimsel devreden ardışıl devreye geçilir; bu laboratuvar o zaman boyutunu hesaplamaz."
    ],
    "topics": [
      "Ayrık Matematik",
      "Sayısal Mantık Tasarımı",
      "Bilgisayar Organizasyonu",
      "Biçimsel doğrulama",
      "Taşıma öngörülü toplayıcılar"
    ]
  },
  "quiz": [
    {
      "question": "1001 desenine bir eklediğinde hangi iki hane değişir?",
      "options": [
        "Sekiz ve dört",
        "Dört ve iki",
        "İki ve bir",
        "Yalnız bir"
      ],
      "answer": 2,
      "explanation": "Sağdaki 1 elde üretir. İkiler hanesindeki 0 bu eldeyi alır. Sonuç 1010 olur."
    },
    {
      "question": "Birler hanesinde OR kullanma hatasını yakalamak için hangi iki biti toplarsın?",
      "options": [
        "1 ile 1",
        "0 ile 1",
        "0 ile 0",
        "1 ile 0"
      ],
      "answer": 0,
      "explanation": "İki tane 1’in toplamında birler basamağı 0 olmalı. OR burada 1 üretir. Diğer üç satırda OR ve XOR uyuşur."
    },
    {
      "question": "Dört bitlik işaretsiz bir sayaçta işlemden sonra alt dört bit 0010 ve son elde 1. Tam toplam kaç?",
      "options": [
        "İki",
        "On sekiz",
        "On iki",
        "Yirmi"
      ],
      "answer": 1,
      "explanation": "Alt dört bit 2 değerini taşır. Soldan çıkan elde on altı değerindedir. Toplam 16 + 2 = 18 olur."
    }
  ],
  "next": [
    {
      "href": "mantik-devresi.html",
      "title": "Mantık Devreleri Laboratuvarı",
      "why": "Tek kapının sözleşmesini öğrendin; şimdi kapıları bağlantılarla birleştiren daha geniş devreleri incele."
    },
    {
      "href": "bilgisayar-sistemleri-ve-mimarisi.html",
      "title": "Bilgisayar Mimarisi Laboratuvarı",
      "why": "Toplayıcının işlemci, bellek ve komut yürütme yapısının neresinde bulunduğunu araştır."
    },
    {
      "href": "bicimsel-diller-ve-otomata-teorisi.html",
      "title": "Biçimsel Diller ve Otomata Teorisi",
      "why": "Yalnız mevcut girdiye bakan kapılardan, geçmişi bir durumla hatırlayan makinelere geç."
    },
    {
      "href": "mantik-ve-argumantasyon.html",
      "title": "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar",
      "why": "Kapıların arkasındaki mantık: doğruluk tabloları, geçerli ve geçersiz argüman kalıpları, doğal çıkarımla kanıt, safsatalar ve paradokslar."
    }
  ],
  "sources": [
    {
      "title": "MIT OCW · Computation Structures, 4.1: Combinational Logic",
      "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c4/c4s1/",
      "note": "Doğruluk tabloları, De Morgan dönüşümleri, NAND/NOR'un işlevsel tamlığı ve devre maliyetleri."
    },
    {
      "title": "MIT OCW · Computation Structures, 8.1: Design Tradeoffs",
      "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c8/c8s1/",
      "note": "Yarım/tam toplayıcı, taşıma zinciri, taşıma üretme ve iletme denklemleri."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · George Boole",
      "url": "https://plato.stanford.edu/entries/boole/",
      "note": "Boole'un 1854 tarihli kitabı, sınıflar cebri ve modern notasyonla tarihsel sistem arasındaki farklar."
    },
    {
      "title": "Shannon · A Symbolic Analysis of Relay and Switching Circuits (1938)",
      "url": "https://tubes.mit.edu/6S917/_static/2025/resources/shannon38.pdf",
      "note": "Özgün makalenin Collected Papers içindeki yeniden basımı; MIT ders arşivindeki PDF. İkili toplayıcı örneği basılı 494–495. sayfalarda (PDF'nin 24–25. sayfaları)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Takım bir puan aldı. Tabeladaki dört ışık birden nasıl değişti?",
    "intro": "Okul turnuvasının puan tabelasında dört ışık var. Yananların değerlerini topluyorsun. Sağdan sola bir, iki, dört ve sekiz puan. Önce yedi puanlık, sonra beş puanlık takımı birer puan ilerlet.",
    "lens": "En sağdan başla. Sarı oku izlerken her sütunda üstteki eski biti alttaki yeni bitle karşılaştır. İlk boş hanede oka ne oluyor?",
    "practice": "Tabelanın sınırını bir puanla geç",
    "takeaway": "Bir eklerken sağ uçtaki art arda gelen 1’leri sıfırla. İlk 0’ı 1 yap ve dur. Dört hanenin hepsi doluysa elde dışarı çıkar. Tabeladan okuduğun sayı ile tam toplamı ayırmak için son elde bitine bak."
  },
  "moments": {
    "0111": {
      "at": 735,
      "question": "Alt sırada üç sıfır var. Dörtlükten çıkan sarı ok hangi ışığın değerini değiştirmek üzere?",
      "description": "Birlik, ikilik ve dörtlük sıfırlandı. İki dörtlüğün oluşturduğu bir sekizliğin oku sol uçtaki boş haneye ilerliyor."
    },
    "0101": {
      "at": 485,
      "question": "İkiler hanesinin altında hangi bit belirdi? Soldaki iki haneye de elde gider mi?",
      "description": "Birler hanesi 0, ikiler hanesi 1 oldu. İkilikteki boşluk eldeyi karşıladı. Solunda yeni bir sarı ok yok."
    }
  }
};
