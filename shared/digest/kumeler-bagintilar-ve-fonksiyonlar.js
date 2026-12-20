window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kumeler-bagintilar-ve-fonksiyonlar"] = {
  "predict": "C için seçtiğin kaydı eklediğinde üç kitaptan toplam kaç ok çıkacak? Katalog her kodu tek bir rafa gönderebilecek mi?",
  "transfer": {
    "prompt": "Bir kulüpte her öğrenci tek bir atölyeye kayıtlı. Bazı atölyelerde birden çok öğrenci var, bir atölye ise boş. İki yönden hangisinde fonksiyon var? Boş atölyeyi listeden çıkarırsan ne değişir?",
    "answer": "Öğrenciden atölyeye bir fonksiyon var. Boş atölyeyi çıkarınca bu fonksiyon örten olur. Aynı atölyedeki öğrenciler yine aynı yere gittiği için bire bir olmaz. Ters yönde hâlâ birden çok öğrenciyle karşılaşırsın."
  },
  "slug": "kumeler-bagintilar-ve-fonksiyonlar",
  "title": "Kümeler, Bağıntılar ve Fonksiyonlar: Matematiğin Ortak Dili",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir kütüphanede üç kitabı raflara yerleştir. Okları ters çevirince raf numarasının kitabı bulmaya ne zaman yettiğini keşfet.",
  "hook": "İki kitap aynı raftaysa katalog yanlış mı? A, B ve C kodlu üç kitap arıyorsun. Bir kod yazınca katalog sana bir raf numarası veriyor. A ve B için aynı numara çıkıyor. Arkadaşın ise C için iki ayrı adres bulmuş. Hanginiz kitabın nerede olduğunu biliyorsunuz?",
  "bigIdea": "Bir kitabın yerini ararken <strong>okun başladığı noktaya</strong> bak. Aynı rafa birkaç kitaptan ok gelebilir. Ama bir kitaptan çıkan iki ok iki farklı rafı gösteriyorsa o kitabın tek bir adresi yoktur.",
  "story": [
    "Bir kütüphaneci sayım için kitaplara birden başlayarak sırayla numara veriyor. Son kitaba geldiğinde kitap sayısı belli. Peki rafların da kitapların da sonu olmasaydı iki koleksiyonu nasıl karşılaştırırdın?",
    "Doğal sayıları 0, 1, 2, 3, … diye sırala. Her sayıyı iki katıyla eşleştir. Hiçbir doğal sayı eşsiz kalmaz. Her çift doğal sayı da bir kez kullanılır. Çiftler doğal sayıların yalnızca bir kısmı olduğu hâlde bu iki sonsuz küme arasında iki yönde de çalışan bir katalog kurdun.",
    "Peki 0 ile 1 arasındaki gerçek sayıları böyle bir listeye sığdırabilir misin? Birinin bunu başardığını varsay. İlk sıradaki sayının ilk ondalık basamağına, ikinci sıradakinin ikinci basamağına bakarak aşağı doğru ilerle. Her adımda gördüğün rakam 1 ise 2, başka bir rakamsa 1 yaz.",
    "Ürettiğin sayı ilk satırdan ilk basamakta, ikinci satırdan ikinci basamakta, k. satırdan k. basamakta ayrılır. Yalnızca 1 ve 2 kullandığın için aynı sayının sonu sürekli 9 olan başka bir yazılışı da olamaz. Cantor’un köşegen düşüncesi, önerilen her listede eksik bir sayı bulmana yarar."
  ],
  "core": [
    {
      "heading": "Listede ne var?",
      "body": "A, B ve C kitapları K = {A, B, C} kümesini oluşturuyor. A bu kümenin bir elemanı. {A, B} ise K’nin bir alt kümesi. Raf listesini farklı sırayla yazmak ya da A’yı iki kez saymak K’yi değiştirmez.",
      "formula": "A = B ⇔ (A ⊆ B ve B ⊆ A)",
      "formulaNote": "Küme eşitliği her zaman iki kapsamaya bölünür; eleman kovalayarak ispatın iskeleti budur.",
      "more": "Boş küme ile onu içeren küme neden farklı?",
      "advancedFormula": true,
      "further": [
        "Boş rafı ∅ ile göster. Üstünde yalnızca boş bir kutu bulunan rafta bir nesne vardır. Benzer biçimde {∅} kümesinin bir elemanı var, o eleman da boş küme.",
        "İki kümenin eşitliğini göstermek için ilkinin her elemanını ikincide, ikincinin her elemanını ilkinde bul. Alt küme olma tam da bu içerme ilişkisidir."
      ]
    },
    {
      "heading": "Aynı kitabı iki kez saymamak",
      "body": "Resimli kitaplar {A, B}, şiir kitapları {B, C} olsun. Kesişimde yalnız B var. Birleşimde üç kitap var. İki listenin uzunluğunu topladığında B’yi iki kez saydığın için bir çıkarırsın.",
      "formula": "(A ∪ B)′ = A′ ∩ B′  ·  s(A ∪ B) = s(A) + s(B) − s(A ∩ B)",
      "formulaNote": "Diğer De Morgan kuralı (A ∩ B)′ = A′ ∪ B′'dir; üç kümede <strong>içerme–dışlama</strong> (bazı kitaplarda içerme–dışarma) ilkesinin işaretleri +, −, + diye sürer.",
      "more": "Hiçbir listede olmayan kitapları bul",
      "advancedFormula": true,
      "further": [
        "Kütüphaneye bir D kitabı ekle. İki listenin birleşiminin dışında kalıyorsa hem resimsizdir hem de şiir kitabı değildir. İki koşulun aynı anda sağlanması gerekir. De Morgan kuralı bu cümleyi simgelerle yazar.",
        "Birinci listeden ikinciyi çıkarınca yalnız A kalır. Simetrik farkta ise yalnızca birinde bulunan A ve C kalır."
      ]
    },
    {
      "heading": "Bağıntıyı bir kayıt gibi oku",
      "body": "Üç kitap ve iki rafla altı farklı kitap–raf ikilisi yazabilirsin. Bunların hepsi birlikte <strong>Kartezyen çarpımı</strong> oluşturur. İçlerinden seçtiğin ikililer bir bağıntıdır. (C, 2) kaydı C’den ikinci rafa giden oktur.",
      "formula": "s(P(A)) = 2ⁿ = C(n, 0) + C(n, 1) + … + C(n, n)",
      "formulaNote": "n = 3 için 1 + 3 + 3 + 1 = 8; ∅ ve A'nın kendisi de alt kümedir, öz alt küme sayısı 2ⁿ − 1'dir.",
      "more": "Altı ikiliden kaç farklı bağıntı çıkar?",
      "advancedFormula": true,
      "further": [
        "Her ikiliyi ya alırsın ya dışarıda bırakırsın. Altı bağımsız seçimle 2⁶ = 64 bağıntı kurarsın. Hiç ok çizmediğin durum da bir bağıntı.",
        "Bir kümenin bütün alt kümelerinin oluşturduğu kümeye kuvvet kümesi denir. n elemandan hangilerini alacağını n tane evet ya da hayır kararıyla belirlersin."
      ]
    },
    {
      "heading": "Aynı rafta olmak ne anlatır?",
      "body": "Her kitabın tek bir rafı varsa kitapları “aynı rafta olma” ilişkisine göre gruplayabilirsin. Her kitap kendisiyle aynı raftadır. A ile B aynı raftaysa B ile A da öyledir. B ayrıca C ile aynı raftaysa A ile C de aynı raftadır.",
      "formula": "[a] ∩ [b] ≠ ∅ ⇒ [a] = [b]",
      "formulaNote": "Tersine her bölüntü de bir denklik verir: “aynı parçada olmak”.",
      "more": "Yansıma, simetri ve geçişlilik ne işe yarar?",
      "advancedFormula": true,
      "further": [
        "Bu üç özellik sırasıyla yansıma, simetri ve geçişliliktir. Üçü de varsa bir denklik bağıntısı kurmuş olursun. Her kitap kendi sınıfında yer alır. İki sınıf bir kitap paylaşıyorsa aslında aynı sınıftır.",
        "Bir de pozitif tam sayılarda bölme ilişkisini düşün. 2, 6’yı böler ama 6, 2’yi bölmez. İki sayı birbirini bölebiliyorsa eşittir. Yansıma ve geçişlilikle birlikte bu özellik bir kısmi sıralama verir."
      ]
    },
    {
      "heading": "Fonksiyon hangi yönde çalışır?",
      "body": "Her kitaba tam bir raf atadıysan bir fonksiyon kurdun. Farklı kitaplar farklı raflardaysa fonksiyon <strong>bire bir</strong>. Hedefteki her raf kullanılıyorsa <strong>örten</strong>. Okları ters çevirince yine bir fonksiyon olması için ikisi de gerekir.",
      "formula": "s(A) = m, s(B) = n:  nᵐ fonksiyon, n!/(n − m)! bire bir, Σⱼ (−1)ʲ C(n, j)(n − j)ᵐ örten",
      "formulaNote": "m > n ise bire bir, m < n ise örten fonksiyon yoktur (güvercin yuvası). Sonsuz kümelerde bu kural bozulur: f(n) = 2n, N'den N'ye bire birdir ama örten değildir.",
      "more": "Daha fazla kitap olduğunda fonksiyonları say",
      "advancedFormula": true,
      "further": [
        "Bir rafı iki kitap paylaşıyorsa ters yönde iki seçenek çıkar. Bir raf boşsa o raf için hiç seçenek yoktur. İki sorunun da yaşanmadığı eşlemelere bire bir ve örten, kısaca bijektif denir.",
        "Aşağıdaki sayımda m ve n pozitif tam sayılardır. Her girdi için n seçenek bulunur. Bire bir olma koşulu koyduğunda kullanılan her hedefi seçeneklerden çıkarırsın.",
        "<strong>Dört kitabı üç rafa yerleştirmek</strong>",
        "Dört farklı kitabın her biri üç raftan birine gidecek. Aynı raftaki kitapların sırasını önemsemiyoruz. Kaç yerleşim var? Bunların kaçında bütün raflar kullanılır?",
        "Her kitap için üç adres seçebilirsin. Toplam 3 × 3 × 3 × 3 = 81 yerleşim var. Dört kitap üç rafa sığarken en az ikisi aynı rafı paylaşır. Bire bir yerleşim sayısı sıfır.",
        "Birinci rafı boş bırakırsan geriye her kitap için iki seçenek kalır. Bu da 2⁴ = 16 yerleşim demek. Her raf için bu sayıyı çıkarırsan 81 − 3 × 16 = 33 bulursun.",
        "Tüm kitapların üçüncü rafta olduğu yerleşimi hem birinci raf boşken hem ikinci raf boşken çıkardın. İki rafın birden boş kaldığı üç yerleşimi birer kez geri ekle. 33 + 3 = 36.",
        "Başka bir yoldan kontrol et. Aynı rafı paylaşacak iki kitabı altı şekilde seçebilirsin. Bu çift ve iki tek kitap üç rafa altı şekilde yerleşir. 6 × 6 = 36.",
        "Toplam 81 fonksiyondan 36’sı örten. Hiçbiri bire bir değil. Sayıları kontrol etmek için Fonksiyonlar bölümünde ilk kümenin büyüklüğünü 4, ikincininkini 3 yap."
      ]
    }
  ],
  "lab": {
    "intro": "Raf çiziminde okları saydın. Şimdi Venn şemasında bölgeleri, bağıntılarda eksik halkaları ve bir listenin köşegenindeki rakamları incele.",
    "experiments": [
      {
        "title": "Tümleyen birleşimi nereye düşer?",
        "predict": "(A ∪ B)′ Venn şemasında kaç bölgedir? Peki sık yazılan (A ∪ B)′ = A′ ∪ B′ “kuralı” kaç bölgede bozulur: hiç, bir ya da iki?",
        "do": "Kümeler ve işlemler bölümünde 1.4’e git. (A ∪ B)′ için yalnız iki kümenin de dışını tara ve denetle. Sonra bu bölgeye yalnız A’da ve yalnız B’de olanları ekle. 1.5’te “Yanlış aday” ile karşılaştır.",
        "observe": "İlk tarama tek bölgeyi kapsar. İkinci taramada gereksiz iki bölge var. Tabloda tam bu iki satırda sonuçlar ayrılır.",
        "explain": "Birleşimin dışında olmak, iki kümenin de dışında kalmayı gerektirir. Yalnız A’da olan bir eleman B’nin dışında olsa bile birleşimin içindedir."
      },
      {
        "title": "Simetrik ve geçişken, ama yansıyan değil",
        "predict": "Bir bağıntı simetrik ve geçişken olsun. Hiçbir oka dokunmayan bir elemanın kendisine dönen bir oku da olması gerekir mi?",
        "do": "Bağıntılar bölümünde n = 4 iken <strong>Hazır bağıntı</strong> menüsünden “simetrik, geçişken, yansımayan”ı seç ve özellik kartlarını oku. <strong>Görev</strong> menüsünde “simetrik ve geçişken, ama yansıyan değil”i seçip <strong>Bağıntımı denetle</strong>. Sonra <strong>Yansıyan kapanış</strong> düğmesine bas.",
        "observe": "β = {(1, 1), (1, 2), (2, 1), (2, 2)}: Yansıyan Hayır, Simetrik Evet, Ters simetrik Hayır, Geçişken Evet; durum satırı “3 hiçbir elemanla ilişkili değil” der ve görev tamamlanır. Kapanıştan sonra (3, 3) ve (4, 4) eklenir, 6 ikili olur ve sayfa “Denklik bağıntısı: sınıflar {1, 2}, {3}, {4}” yazar.",
        "explain": "Taslağın tek kusuru ilk adımdadır: “a β b olan bir b vardır” varsayımı. 3 ve 4 kimseyle ilişkili olmadığı için akıl yürütme onlar için hiç başlamaz. İspatlarda niceleyiciyi atlamamak bu yüzden önemlidir. Yansıyan kapanış eksik halkaları ekleyince üç özellik birlikte sağlanır ve sınıflar A'yı ayrık parçalara böler."
      },
      {
        "title": "Fonksiyonları say: 81, 0, 36",
        "predict": "4 elemanlı bir kümeden 3 elemanlı bir kümeye kaç fonksiyon, kaç bire bir ve kaç örten fonksiyon vardır? 3'ten 4'e örten bir fonksiyon kurabilir misin?",
        "do": "Fonksiyonlar bölümünde s(A) = 3, s(B) = 4 iken <strong>Görev</strong> menüsünden “örten ama bire bir olmayan”ı seçip <strong>Fonksiyonumu denetle</strong>. Sonra s(A) = 4, s(B) = 3 yap, <strong>Hazır örnek</strong> menüsünden “örten, bire bir değil”i seç ve 4.2'deki sayım tablosunu oku.",
        "observe": "İlk denetim: “Bu görev m = 3, n = 4 ile imkânsız: m < n iken örten fonksiyon yoktur”. Hazır örnekte f = {(1, a), (2, b), (3, c), (4, a)}: Örten Evet, Bire bir Hayır, not “f(1) = f(4) = a”. Tablo: bütün fonksiyonlar 3⁴ = 81, bire bir 0, örten 36, birebir örten 0; formül ve tek tek sayılan sütunlar eşit.",
        "explain": "Her eleman 3 değerden birini seçtiği için 3⁴ = 81. Dört elemanı üç değere bire bir göndermek güvercin yuvası ilkesine aykırıdır. Örtenleri saymak için “en az bir değeri hiç vurulmayan” fonksiyonları içerme–dışlamayla çıkarırız: 81 − 3·2⁴ + 3·1⁴ = 36. Sayfa 81 fonksiyonun hepsini üretip bu sayıyı ayrıca bulur."
      },
      {
        "title": "Listede olmayan sayıyı kur",
        "predict": "Altı sayılık bir listede olmayan bir sayı bulmak kolaydır. Sonsuz bir listede de bunu her zaman yapabileceğini gösteren tek bir kural var mı?",
        "do": "Sonsuzluk bölümünde 5.2’ye git. İlk basamakta 6’yı seçip uyarıyı oku. Kuralı uygula ve başka bir listeyle yinele. 5.3’teki D kümesiyle karşılaştır.",
        "observe": "İlk listede köşegen basamaklar 6, 9, 3, 2, 2, 1'dir; 6 seçince “1. basamağınız 6, ama r1 sayısının 1. basamağı da 6” uyarısı gelir. Kural 0,555555… sayısını kurar ve <strong>Listede var mı?</strong> “Hayır” olur. 5.3'te f(1) = {1, 2}, f(2) = ∅, f(3) = {1, 3} için D = {2} ve hiçbir f(x)'e eşit değildir.",
        "explain": "Kural her k için k'inci sayıdan k'inci basamakta ayrılır; liste ne olursa olsun işler. Asıl ispat da budur: altı satır yalnızca bir resimdir. 0 ve 9'dan kaçınmak, 0,1999… = 0,2000… gibi iki yazılışlı sayıların oyunu bozmasını önler. 5.3'teki D aynı fikirdir: tablonun köşegeni (x ∈ f(x) mi?) tersine çevrilir. Bu yüzden hiçbir küme kendi kuvvet kümesiyle eşgüçlü değildir."
      }
    ]
  },
  "wow": [
    {
      "title": "Venn kendi şemalarına “Venn şeması” demedi",
      "body": "John Venn şemalarını 1880'de bir makalede tanıttı ve 1881'deki <em>Symbolic Logic</em> kitabıyla yaydı, ama onlara “Euler daireleri” diyordu. Euler benzer daireleri 1768'de <em>Bir Alman Prensese Mektuplar</em>'da kullanmıştı. “Venn şeması” adı ise ancak sonra yerleşti; örneğin C. I. Lewis 1918'deki bir mantık kitabında bu adı kullanır."
    },
    {
      "title": "Aynı hile, üç büyük sonuç",
      "body": "Cantor'un köşegen fikri, kendine uygulandığında çelişki üreten nesneler kurar. Russell paradoksundaki “kendinin elemanı olmayan kümeler” kümesi, Cantor teoremindeki D = {x : x ∉ f(x)} ile aynı yapıdadır. Durma probleminin çözülemezliğinin olağan ispatı ve Gödel'in birinci eksiklik teoremi de özünde birer köşegen argümanıdır."
    },
    {
      "title": "Dört elemanlı bir kümede 65 536 bağıntı",
      "body": "A = {1, 2, 3, 4} üzerinde 16 ikili vardır ve her biri bağıntıda ya vardır ya yoktur: 2¹⁶ = 65 536 bağıntı. Yansıyan olanlar için 4 halka zorunludur, kalan 12 ikili serbesttir: 4096. Simetriklerde 4 halka ve 6 karşılıklı çift serbesttir: 2¹⁰ = 1024. Beş elemanda bağıntı sayısı 2²⁵ = 33 554 432'ye çıkar."
    }
  ],
  "worked": {
    "title": "Aynı adresleri iki yönde oku",
    "prompt": "A ve B birinci rafta, C ikinci rafta. Raf kümesi {1, 2}. Kitaptan rafa giden kural bire bir mi, örten mi? Boş bir üçüncü raf eklersen hangi cevap değişir?",
    "steps": [
      "A → 1, B → 1, C → 2. Her kodun bir adresi var, dolayısıyla bu bir fonksiyon.",
      "A ve B aynı rafa gidiyor. Fonksiyon bire bir değil. Ama hem 1 hem 2 kullanıldığı için örten.",
      "Hedef kümesini {1, 2, 3} yap. Kitaplara dokunmadın. Üçüncü rafa gelen ok yok, dolayısıyla örten olma özelliği kayboldu."
    ],
    "result": "Aynı oklar yeni hedef kümesinde farklı bir sonuç verdi. Şimdi 1’den geriye git. İki kitap bulursun. 3’ten geriye gittiğinde ise hiçbir kitap bulamazsın."
  },
  "misconceptions": [
    {
      "myth": "∅ ile {∅} aynı şeydir; ikisi de “boş”.",
      "truth": "∅'nin hiç elemanı yoktur; {∅} ise tek elemanlı bir kümedir ve o elemanı boş kümedir. Sayfanın 1.2 adımında “∅ ve {∅}” düğmesi A ⊆ B için Evet, A = B için Hayır verir. Aynı nedenle P(∅) = {∅}'nin bir elemanı vardır: 2⁰ = 1."
    },
    {
      "myth": "Tümleyen birleşime dağılır: (A ∪ B)′ = A′ ∪ B′.",
      "truth": "Tümleyen işlemi değiştirir: (A ∪ B)′ = A′ ∩ B′ ve (A ∩ B)′ = A′ ∪ B′. Yanlış biçim, yalnız A'da ve yalnız B'de olan elemanları da alır. E = {1, 2, 3, 4}, A = {1, 2}, B = {2, 3} için (A ∪ B)′ = {4}, ama A′ ∪ B′ = {1, 3, 4}."
    },
    {
      "myth": "Simetrik ve geçişken bir bağıntı kendiliğinden yansıyandır.",
      "truth": "“a β b ⇒ b β a ⇒ a β a” zinciri yalnız en az bir ilişkisi olan a için çalışır. {1, 2, 3} üzerinde β = {(1, 1), (1, 2), (2, 1), (2, 2)} simetrik ve geçişkendir ama (3, 3) yoktur. Yansıyanlık her eleman için ayrıca istenmelidir."
    },
    {
      "myth": "Bire bir bir fonksiyon her zaman örtendir; özellikle bir küme kendi içine gönderiliyorsa.",
      "truth": "Bu, yalnız aynı sayıda elemanlı sonlu kümelerde doğrudur: m = n = 3 iken 6 bire bir fonksiyonun hepsi örtendir. Sonsuz kümelerde bozulur: f(n) = 2n, N'den N'ye bire birdir ama hiçbir tek sayı ok almaz. Dedekind sonsuzluğu tam bu özellikle tanımladı."
    }
  ],
  "glossary": [
    {
      "term": "Alt küme (A ⊆ B)",
      "definition": "A'nın her elemanı B'nin de elemanıysa A, B'nin alt kümesidir; A ≠ B ise öz alt kümedir (A ⊊ B)."
    },
    {
      "term": "Kuvvet kümesi P(A)",
      "definition": "A'nın bütün alt kümelerinden oluşan küme; n elemanlı A için 2ⁿ elemanlıdır."
    },
    {
      "term": "Kartezyen çarpım A × B",
      "definition": "İlk bileşeni A'dan, ikinci bileşeni B'den gelen bütün sıralı ikililerin kümesi; s(A × B) = s(A)·s(B)."
    },
    {
      "term": "Bağıntı",
      "definition": "A'dan B'ye bir bağıntı, A × B'nin herhangi bir alt kümesidir; B = A ise A üzerinde bir bağıntıdır."
    },
    {
      "term": "Denklik bağıntısı",
      "definition": "Yansıyan, simetrik ve geçişken bağıntı; kümeyi ayrık denklik sınıflarına, yani bir bölüntüye ayırır."
    },
    {
      "term": "Kısmi sıralama",
      "definition": "Yansıyan, ters simetrik ve geçişken bağıntı; bölünebilme gibi, bazı çiftleri karşılaştırmayabilir."
    },
    {
      "term": "Birebir örten fonksiyon (eşleme)",
      "definition": "Hem bire bir hem örten fonksiyon; tersi de bir fonksiyondur ve iki kümenin eşgüçlü olduğunu gösterir."
    },
    {
      "term": "Sayılabilir küme",
      "definition": "Sonlu ya da N ile eşgüçlü küme; elemanları hiçbiri atlanmadan bir liste hâlinde dizilebilir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Ayrık matematik ve “matematiğe giriş” ya da “soyut matematik” derslerinin ilk haftaları bu sayfanın konusudur ve neredeyse her lisans matematik dersi bu dille başlar. Analizde fonksiyon, görüntü ve ters görüntü (f⁻¹(V)) sürekliliğin tanımında kullanılır; lineer cebirde bir doğrusal dönüşümün bire bir olması çekirdeğinin sıfır olmasıdır; olasılıkta olaylar kümelerdir ve De Morgan kuralları gündelik bir hesap aracıdır. Soyut cebirde denklik sınıfları bölüm yapılarını (Z/nZ gibi) kurar, bir kümenin kendine eşlemeleri bileşke altında bir grup oluşturur.",
      "Bilgisayar biliminde ilişkisel veritabanlarında her tablo kelimenin tam anlamıyla bir bağıntıdır ve sorgular küme işlemleridir; biçimsel dillerde dil bir sözcük kümesi, durum geçişi bir fonksiyondur. Köşegen yöntemi hesaplanabilirlik kuramında durma probleminin çözülemezliğini verir. Sayfanın sınırlarını da bil: kümeler küçük ve sonludur, sonsuz kümelerin çizimleri yalnızca ilk eşlemeleri gösterir. Aksiyomatik küme kuramı (ZFC), seçim aksiyomu ve süreklilik hipotezinin bağımsızlığı (Gödel 1940, Cohen 1963) ileri lisans derslerinde ele alınır."
    ],
    "topics": [
      "Ayrık Matematik",
      "Soyut Matematiğe Giriş",
      "Analiz I: fonksiyon, görüntü, ters görüntü",
      "Lineer Cebir: çekirdek ve görüntü",
      "Soyut Cebir: denklik sınıfları ve bölüm grupları",
      "Hesaplama Teorisi: köşegen yöntemi",
      "Aksiyomatik Küme Kuramı (ZFC)"
    ]
  },
  "quiz": [
    {
      "question": "A = {1, 2, 3, 4} üzerinde kaç yansıyan bağıntı vardır?",
      "options": [
        "2⁴ = 16",
        "2¹² = 4096",
        "2¹⁶ = 65 536",
        "4! = 24"
      ],
      "answer": 1,
      "explanation": "A × A'da 16 ikili vardır. Yansıyanlık (1, 1), (2, 2), (3, 3), (4, 4) halkalarını zorunlu kılar; kalan 12 ikilinin her biri bağıntıda olabilir ya da olmayabilir. Çarpım kuralıyla 2¹² = 4096; sayfanın 03 sekmesi n = 4 için aynı sayıyı yazar."
    },
    {
      "question": "3 elemanlı bir kümeden 2 elemanlı bir kümeye kaç örten fonksiyon vardır?",
      "options": [
        "2 tane",
        "3 tane",
        "6 tane",
        "8 tane"
      ],
      "answer": 2,
      "explanation": "Bütün fonksiyonlar 2³ = 8'dir. Örten olmayanlar yalnız tek bir değeri kullanan iki sabit fonksiyondur. 8 − 2 = 6; formülle 2³ − C(2, 1)·1³ + 0 = 6. Aynı sayıyı 04 sekmesinde s(A) = 3, s(B) = 2 seçerek görebilirsin."
    },
    {
      "question": "f: {1, 2, 3} → P({1, 2, 3}) için f(1) = {2, 3}, f(2) = {2}, f(3) = ∅ olsun. D = {x : x ∉ f(x)} kümesi nedir ve neden hiçbir f(x)'e eşit değildir?",
      "options": [
        "D = {2}; çünkü 2 kendi görüntüsünde",
        "D = {1, 3}; D, her f(x)'ten x elemanında ayrılır",
        "D = ∅; çünkü f(3) = ∅",
        "D = {1, 2, 3}; çünkü f örten değil"
      ],
      "answer": 1,
      "explanation": "1 ∉ {2, 3} olduğundan 1 ∈ D; 2 ∈ {2} olduğundan 2 ∉ D; 3 ∉ ∅ olduğundan 3 ∈ D. D = {1, 3}. D ile f(x), x elemanını içerme bakımından hep zıttır; bu Cantor teoreminin köşegen ispatıdır ve f'nin nasıl seçildiğine bağlı değildir."
    }
  ],
  "next": [
    {
      "href": "kombinatorik-ve-sayma.html",
      "title": "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan",
      "why": "Dizinin sonraki durağı: permütasyon ve kombinasyon, güvercin yuvası ilkesi ve içerme–dışlamanın genel hâli, düzensizlikler ve Catalan sayıları; formül ile tek tek sayım yan yana."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Bir küme üzerindeki simetrik bağıntı bir çizgedir: derece ve Euler yolları, ağaçlar, boyama ve düzlemsellik sekmelerinde bu sayfanın ok şemaları teoremlere dönüşür."
    },
    {
      "href": "grup-teorisi.html",
      "title": "Grup Teorisi: Simetrinin Cebiri",
      "why": "Bir kümenin kendine birebir örten fonksiyonları bileşke altında bir grup kurar: simetri grupları, grup aksiyomları, permütasyonlar ve devirli gruplar."
    },
    {
      "href": "hesaplama-teorisi.html",
      "title": "Hesaplama Teorisi: Turing Makineleri, Lambda Hesabı ve Çözülemezlik",
      "why": "Cantor'un köşegen yöntemi burada durma probleminin çözülemezliğine dönüşür; Turing makineleri ve lambda hesabıyla hesaplamanın sınırları."
    }
  ],
  "sources": [
    {
      "title": "Georg Cantor — MacTutor History of Mathematics",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/",
      "note": "1873–74 sayılabilirlik ve sayılamazlık sonuçları, Dedekind'le yazışma, 1877 boyut sonucu ve Kronecker, 1891 DMV toplantısı."
    },
    {
      "title": "Cantor's diagonal argument — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Cantor%27s_diagonal_argument",
      "note": "1891 makalesi, 1874'teki ilk ispat; Cantor teoremi, Russell paradoksu ve durma problemiyle bağlantı."
    },
    {
      "title": "Russell's paradox — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Russell%27s_paradox",
      "note": "Russell 1901, Frege'ye mektup ve 22 Haziran 1902 yanıtı, Grundgesetze II (1903), Zermelo'nun bağımsız bulgusu, 1908 aksiyomları ve ZFC."
    },
    {
      "title": "Venn diagram — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Venn_diagram",
      "note": "Venn 1880 makalesi ve 1881 Symbolic Logic, Euler 1768, adın C. I. Lewis'in 1918 tarihli kitabında geçmesi."
    },
    {
      "title": "Continuum hypothesis — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Continuum_hypothesis",
      "note": "Cantor 1878, Hilbert'in 1900 listesinin ilk problemi, Gödel 1940 ve Cohen 1963 bağımsızlık sonuçları."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki kitap aynı raftaysa katalog yanlış mı?",
    "intro": "A, B ve C kodlu üç kitap arıyorsun. Bir kod yazınca katalog sana bir raf numarası veriyor. A ve B için aynı numara çıkıyor. Arkadaşın ise C için iki ayrı adres bulmuş. Hanginiz kitabın nerede olduğunu biliyorsunuz?",
    "lens": "Bir kitabı gözünle takip et. Aynı rafa kaç ok geldiğini ve bir kitaptan kaç ok çıktığını ayrı ayrı say. Katalog hangi durumda iki farklı yanıt veriyor?",
    "practice": "Şimdi katalogda ters yönde ara",
    "takeaway": "Küme hangi nesnelerle çalıştığını, bağıntı hangi ikilileri seçtiğini söyler. Fonksiyon için her girdiden tam bir ok çıkmalı. Geriye doğru da aynı kural işliyorsa her hedefe tam bir ok gelmiştir."
  },
  "moments": {
    "Tek raf": {
      "at": 730,
      "question": "İlk rafa iki ok geliyor. A kitabını aradığında kaç rafı kontrol etmen gerekiyor?",
      "description": "A ve B ayrı kitaplar. Birinci rafta buluşuyorlar. C’den çıkan tek ok ikinci rafa ulaştı. Her kitabın bir adresi var."
    },
    "İki ayrı raf": {
      "at": 730,
      "question": "C’den çıkan ikinci ok henüz yolda. Vardığında hangi kitabın adres sayısı değişir?",
      "description": "İkinci rafta C için bir kayıt zaten var. Kırmızı ok ilk rafa uzanıyor. Tamamlandığında C için iki farklı kayıt olacak."
    }
  }
};
