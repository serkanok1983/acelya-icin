window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["veritabanlari"] = {
  "predict": "Ekin’in kitap kodunu değiştirirsen hangi kitap iki kez görünür? Sonuçtaki satır sayısı da değişir mi?",
  "transfer": {
    "prompt": "Bir yayınevinin kitap tablosunda her kitabın tek satırı var. Çevirmen tablosuyla birleştirdiğinde bir kitap iki kez görünüyor. Bu her zaman yanlışlıkla yinelenmiş bir kayıt mıdır?",
    "answer": "Kitapla iki ayrı çevirmen ilişkilendirilmişse her eşleşme sonuçta bir satır oluşturur. Kitap sayısını bulmak için sonuç satırları yerine farklı kitap kimliklerini sayabilirsin. Böylece aynı adlı iki ayrı kitap da birbirine karışmaz."
  },
  "slug": "veritabanlari",
  "title": "Veritabanları",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Kütüphanede iki kitap varken bir sorgunun nasıl üç satır getirdiğini bul. Sonra hiç ödünç verilmeyen kitabı da rapora kat ve hangi sayacın değiştiğini izle.",
  "hook": "Katalogda iki kitap varken ödünç raporunda nasıl üç satır olur? Duru, Ekin ve Can farklı günlerde birer kitap almış. Kütüphaneci kitabın adını yalnız katalogda, her ödünç kaydında ise kitabın kodunu tutmuş. Adları rapora birlikte getirelim.",
  "bigIdea": "Katalogdaki her satır bir kitabı, ödünç defterindeki her satır bir olayı anlatır. İki tabloyu kitap koduna göre birleştirince aynı kodu taşıyan her çift bir sonuç satırı verir. Aynı kitabın adı bu yüzden birkaç okurun yanında görünebilir.",
  "story": [
    "1960'larda bilgisayarlar veri saklıyordu ama veriyi bulmak programcının işiydi. Charles Bachman'ın 1960'ların başında General Electric'te kurduğu IDS'te ve IBM'in 1966–1968'de Apollo programı için geliştirdiği IMS'te kayıtlar birbirine işaretçilerle bağlanırdı; bir soru sormak, bu işaretçileri adım adım izleyen bir program yazmak demekti. Verinin düzeni değişirse program da bozulurdu. Haziran 1970'te IBM'in San Jose laboratuvarında çalışan, Oxford'da matematik okumuş İngiliz bilgisayar bilimci <strong>Edgar F. Codd</strong>, <em>Communications of the ACM</em>'de on bir sayfalık bir makale yayımladı: veri, matematikteki anlamıyla <strong>ilişkilerde</strong>, yani satır ve sütunlardan oluşan tablolarda tutulsun; tablolar arasındaki bağ işaretçiyle değil ortak değerlerle kurulsun; kullanıcı yolu değil sonucu tarif etsin. IBM'in o sırada iyi satan bir ürünü, IMS'i vardı ve şirket yeni fikre hemen sarılmadı; bir prototipe ancak birkaç yıl sonra girişildi.",
    "O prototip <strong>System R</strong> (1974–1979) oldu. İçinde Donald Chamberlin ile Raymond Boyce'un 1974'te tasarladığı sorgu dili SEQUEL vardı; ad, İngiliz havacılık grubu Hawker Siddeley'in bir şirketinin tescilli markası çıkınca kısaltılıp <strong>SQL</strong> yapıldı. Boyce, dilin ilk makalesinin sunulduğu 1974 yılında, 27 yaşında bir anevrizmadan öldü; adı bugün Boyce–Codd Normal Formu'nda yaşıyor. Aynı yıllarda Berkeley'de Michael Stonebraker ve Eugene Wong, Codd'un makalelerinden yola çıkarak <em>Ingres</em>'i yazdı; onun ardılı olan Postgres projesi 1986'da başladı ve 1996'da PostgreSQL adını aldı. 1979'da Larry Ellison'ın küçük şirketi, IBM'den önce davranıp ilk ticari SQL veritabanlarından birini satışa çıkardı: Oracle. 1986'da SQL, ANSI standardı oldu. Bachman 1973'te, Codd 1981'de, Stonebraker 2014'te Turing Ödülü aldı.",
    "Tablolar yetmezdi; hızlı bulma ve güvenli yazma da gerekiyordu. Boeing'in araştırma laboratuvarında Rudolf Bayer ve Edward McCreight, disk bloklarına uygun ve her zaman dengeli kalan bir arama ağacı tasarladı; 1970 tarihli raporları 1972'de dergide yayımlandı: <strong>B-ağacı</strong>. Addaki B'nin ne anlama geldiğini hiç açıklamadılar. Bu ağacın, veriyi yalnızca yapraklarda tutan ve yaprakları birbirine zincirleyen türü olan B+ağacı, bugün ilişkisel veritabanlarının çoğunda varsayılan indekstir. Jim Gray ise bir havalenin 'ya tamamen olur ya hiç olmaz' garantisini, yani <strong>işlem</strong> (transaction) kavramını System R yıllarındaki çalışmalarıyla ve 1981 tarihli makalesiyle biçimlendirdi; 1983'te Theo Härder ve Andreas Reuter bu garantilere ACID adını verdi. Gray 1998'de Turing Ödülü aldı.",
    "2000'lerde web, tek makineye sığmayan veriyi getirdi. Google'ın Bigtable (2006) ve Amazon'un Dynamo (2007) makaleleri, veriyi yüzlerce sunucuya dağıtan, karşılığında tabloların bazı garantilerinden vazgeçen sistemleri anlattı. Haziran 2009'da San Francisco'daki bir buluşma bu sistemlere bugünkü ortak adını verdi: <strong>NoSQL</strong>. Eric Brewer'ın 2000'de bir varsayım olarak ortaya attığı, 2002'de Seth Gilbert ile Nancy Lynch'in ispatladığı CAP teoremi, bu vazgeçişin bir bölümünün neden kaçınılmaz olduğunu söyler. Bugün iki dünya birbirine yaklaşıyor: PostgreSQL JSON belgeleri saklıyor, dağıtık sistemler yeniden SQL konuşuyor. D. Richard Hipp'in 2000'de, ABD donanmasının güdümlü füze destroyerlerindeki bir hasar kontrol yazılımı için tasarladığı tek dosyalık <strong>SQLite</strong> ise kamu malı olarak telefonlara ve tarayıcılara girdi."
  ],
  "core": [
    {
      "heading": "Kitap adının yanına bir kod koy",
      "body": "İlişkisel veritabanı bilgileri tablolarda tutar. Bizim kataloğumuzda her kitabın benzersiz koduna <strong>birincil anahtar</strong> diyoruz. İki ayrı kitabın adı Ada olsa bile kodları farklı olduğu için hangisini aldığını bulabilirsin.",
      "formula": "Her X → A (A ∉ X) için — BCNF: X üst anahtar · 3NF: X üst anahtar ya da A asal",
      "formulaNote": "Asal nitelik: bir aday anahtarda geçen nitelik. Sayfa anahtarları ve üç sınamayı bütün alt kümeleri deneyerek bulur (2ⁿ küme; bu yüzden en çok 10 nitelik) ve formu bozan bağımlılığı adıyla gösterir.",
      "more": "Hangi bilgiler aynı satırda durmalı? Bağımlılıklar ve ders kaydı",
      "further": [
        "<strong>Fonksiyonel bağımlılık</strong> X → Y, 'X'i aynı olan iki satırın Y'si de aynıdır' demektir; veriden okunmaz, işin kuralından gelir. Verilen bağımlılıklardan yenileri üç kuralla türetilir (<strong>Armstrong aksiyomları</strong>): Y ⊆ X ise X → Y; X → Y ise XZ → YZ; X → Y ve Y → Z ise X → Z. Uygulamada kuralları tek tek işletmek yerine <strong>kapanış</strong> X⁺ hesaplanır: X ile başla, sol yanı kümenin içinde kalan her bağımlılığın sağ yanını ekle, küme büyümeyince dur. X⁺ bütün nitelikleri veriyorsa X <strong>üst anahtardır</strong>; hiçbir öz alt kümesi üst anahtar değilse <strong>aday anahtar</strong>. Normal formlar bunun üstüne kurulur. <strong>1NF</strong> her hücrede tek değer ister. <strong>2NF</strong>, anahtar dışı hiçbir niteliğin bir aday anahtarın yalnızca bir parçasına bağlı olmamasını; <strong>3NF</strong>, anahtar dışı bir niteliğin anahtara başka bir anahtar dışı nitelik üzerinden, dolaylı bağlanmamasını ister. <strong>BCNF</strong> en kısa hâliyle söyler: her bağımlılığın sol yanı bir üst anahtardır. Bill Kent'in 3NF için özetiyle anahtar dışı her nitelik anahtara, bütün anahtara ve yalnızca anahtara bağlı olmalıdır.",
        "<strong>Bir ders kayıt tablosunu bağımlılıklarından normalleştirmek</strong> R(OgrNo, Ders, Ad, Bolum, Not) ilişkisinde iki bağımlılık geçerli: OgrNo → Ad, Bolum ve OgrNo, Ders → Not. (a) {OgrNo}⁺ ve {OgrNo, Ders}⁺ kapanışlarını hesapla, (b) aday anahtarları bul, (c) ilişkinin en yüksek normal formunu belirle, (d) kayıpsız bir BCNF ayrışımı yap ve bağımlılıkların korunup korunmadığını söyle. Sonuçlarını 03 sekmesinin A bölümünde, açılışta yüklü gelen «Ders kaydı: kısmi bağımlılık (2NF bozulur)» şemasıyla karşılaştır.",
        "Kapanış: {OgrNo} ile başla. OgrNo → Ad, Bolum'un sol yanı kümede; Ad ve Bolum eklenir: {OgrNo, Ad, Bolum}. İkinci bağımlılığın sol yanı Ders'i ister, Ders kümede yok; küme artık büyümez. {OgrNo}⁺ = {OgrNo, Ad, Bolum}; Ders ve Not eksik, yani OgrNo üst anahtar değil. {OgrNo, Ders} ile başlarsan iki bağımlılık da uygulanır ve beş niteliğin beşi gelir.",
        "Aday anahtar: {OgrNo, Ders} üst anahtardır; öz alt kümelerinden {OgrNo}⁺ eksik kalır, {Ders}⁺ = {Ders}. Öyleyse en küçüktür: aday anahtar. Başka anahtar da yoktur, çünkü OgrNo ve Ders hiçbir bağımlılığın sağ yanında geçmez; her anahtar ikisini de içermek zorundadır. Sayfa aynı sonucu sayarak bulur: 2⁵ = 32 alt küme, 8 üst anahtar ({OgrNo, Ders}'i içeren 2³ küme), 1 aday anahtar.",
        "Normal form: asal nitelikler OgrNo ve Ders; Ad, Bolum ve Not asal değil. OgrNo → Ad, asal olmayan bir niteliği anahtarın yalnızca bir parçasına bağlıyor: kısmi bağımlılık. 2NF bozulur, en yüksek form 1NF'dir. Bedeli tabloda görülür: öğrencinin adı ve bölümü aldığı her ders için yeniden yazılır; bölüm değişince satırların hepsini düzeltmek gerekir.",
        "BCNF ayrışımı: bozan belirleyen X = {OgrNo}. R₁ = X⁺ = (OgrNo, Ad, Bolum), R₂ = X ∪ (R − X⁺) = (OgrNo, Ders, Not). R₁'in anahtarı {OgrNo}, R₂'nin anahtarı {OgrNo, Ders}; ikisinde de her belirleyen üst anahtar, yani ikisi de BCNF. Ortak nitelik OgrNo, R₁'in anahtarı olduğundan R₁ ⋈ R₂ özgün ilişkiyi tam olarak geri verir: ayrışım kayıpsızdır. Her bağımlılık tek bir parçanın içinde kaldığı için ikisi de korunur.",
        "Her zaman bu kadar temiz bitmez. «Hazır şema»dan «Adres: 3NF ama BCNF değil; bağımlılık kaybı kaçınılmaz» seçeneğini aç: Sehir, Sokak → PostaKodu ve PostaKodu → Sehir. Aday anahtarlar {Sehir, Sokak} ve {Sokak, PostaKodu}; bütün nitelikler asal olduğundan ilişki 3NF'dir, ama PostaKodu üst anahtar olmadığından BCNF değildir. BCNF ayrışımı (Sehir, PostaKodu) ve (Sokak, PostaKodu) kayıpsızdır, yine de Sehir, Sokak → PostaKodu artık hiçbir parçada tek başına denetlenemez.",
        "Öğrenci numarası tek başına ad ve bölümü belirler. Notu bulmak için ders de gerekir, bu yüzden tek aday anahtar (OgrNo, Ders) çiftidir. Öğrenci bilgileri ile ders notlarını ayırınca iki tablo BCNF’yi sağlar. Ortak OgrNo öğrenci tablosunu belirlediği için birleştirme kayıpsızdır. İki bağımlılık kendi tablolarında sınanabildiği için onları denetlemek üzere birleştirme yapmak gerekmez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kodu iki tabloda bul",
      "body": "Ödünç kaydındaki kitap kodu, katalogdaki bir kitaba işaret eden <strong>yabancı anahtar</strong>. Bu kod birçok ödünç kaydında geçebilir. SQL sorgusundaki <code>JOIN</code> iki tabloyu birleştirir. <code>ON</code> hangi değerleri eşleştireceğini söyler.",
      "formula": "π<sub>ad, baslik, verilis</sub>(σ<sub>iade IS NULL</sub>((odunc ⋈ ogrenciler) ⋈ kitaplar))",
      "formulaNote": "Varsayılan «İki JOIN» sorgusunun cebir ifadesi; sıralama (τ) ve takma adlar (ρ) atlandı. Ağaç aşağıdan yukarı okunur: önce iki birleştirme, sonra seçme, en son izdüşüm. Bir ilişki biçimsel olarak R ⊆ D<sub>1</sub> × … × D<sub>n</sub>'dir; ogrenciler tablosunda n = 4.",
      "more": "SQL sorgusunu ilişkisel cebirle oku",
      "further": [
        "Codd'un modelinde tablo bir <strong>ilişkidir</strong>: sütunların değer kümelerinden seçilmiş n'lilerin kümesi. Küme olduğu için satırların sırası yoktur; iki tablo arasındaki bağ da diskteki bir adres değil, ortak bir değerdir: <code>odunc.ogrenci_id</code>, <code>ogrenciler.id</code> ile eşleşir. Bu kümelerin üzerinde bir cebir kurulur. <strong>σ</strong> (seçme) koşulu sağlayan satırları, <strong>π</strong> (izdüşüm) istenen sütunları tutar; <strong>⋈</strong> (birleştirme) iki ilişkinin satırlarını bir koşulla eşler ve tanımı gereği kartezyen çarpımın süzülmüş hâlidir: A ⋈<sub>θ</sub> B = σ<sub>θ</sub>(A × B). Her SELECT böyle bir ifadeye çevrilir; sayfa onu «Mantıksal plan» ağacında, aşağıdan yukarı okunacak biçimde yazar. Aynı sonucu veren pek çok ifade vardır: σ yalnızca A'nın sütunlarına bakıyorsa σ(A ⋈ B) = σ(A) ⋈ B olur ve ikincisi çok daha az satıra dokunur. Gerçek sistemlerde bu seçimi <strong>sorgu iyileştirici</strong> yapar; sayfanın motoru, sayaçları elle hesaplayabilesin diye bunu bilerek yapmaz; tek ayrıcalığı, indeks açıkken FROM tablosundaki indeksli bir eşitliği birleştirmelerden önce uygulamasıdır. SQL saf modelden iki yerde ayrılır: aynı satırın yinelenmesine izin verir ve 'değer yok' anlamında NULL kullanır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Eşleşme çıkmazsa ne olur?",
      "body": "İç birleştirme yalnız eşleşen çiftleri verir. <code>kitaplar LEFT JOIN odunc</code> yazarsan soldaki her kitap kalır. Kitabı kimse almadıysa okuyucu ile ödünç numarasının yerinde <code>NULL</code> görürsün. Burada NULL, eşleşen bir değer olmadığını bildirir.",
      "formula": "Çizelge çakışma-serileştirilebilir ⇔ öncelik grafiğinde döngü yok",
      "formulaNote": "Kayıp güncelleme çizelgesinde R2(A), W1(A)'dan önce geldiği için T2 → T1; R1(A) ve W1(A), W2(A)'dan önce geldiği için T1 → T2. Döngü: T1 → T2 → T1. Ölçüt güvenlidir ama dardır: sayfanın ele almadığı görünüm-serileştirilebilirlik daha fazla çizelgeyi kabul eder.",
      "more": "İki kişi aynı anda kayıt değiştirirse ne olur?",
      "further": [
        "Bir kütüphaneci kitabın rafta olduğunu okuyor. Bir başkası aynı anda o kitabı ödünç veriyor. İlk kişi kararını eski bilgiye göre verirse aynı kitabı iki kişiye ayırabilir. İşlemleri birlikte değerlendirerek bu tür çakışmaları araştırabilirsin.",
        "Bir havale iki yazmadır; ilkinden sonra elektrik kesilirse para buharlaşır. <strong>İşlem</strong> (transaction) birden çok okuma ve yazmayı bölünmez bir adıma sarar: COMMIT ile kalıcı olur, ROLLBACK ile hiç olmamış sayılır. ACID dört ayrı sözdür: <strong>A</strong> bölünmezlik, <strong>C</strong> tanımlı kısıtların işlem sonunda bozulmamış olması, <strong>I</strong> eşzamanlı işlemlerin birbirinin işini bozmaması, <strong>D</strong> onaylanan işin çökmeden sonra da yerinde durması. En güçlü yalıtım düzeyinde aradığımız özellik şudur. Adımları iç içe geçmiş bir <strong>çizelge</strong>, işlemlerin art arda çalıştığı bir <em>seri</em> sırayla eşdeğerse kabul edilir. Sınaması kolay olan türü <strong>çakışma-serileştirilebilirliktir</strong>. İki adım, farklı işlemlere aitse, aynı öğeye erişiyorsa ve en az biri yazıyorsa <em>çakışır</em>; çakışan bir çiftin sırası çevrilirse sonuç değişebilir. Her çakışma için önce davranan işlemden ötekine bir ok çiz: bu <strong>öncelik grafiğidir</strong>. Döngü yoksa oklara uyan seri sıra çizelgeyle eşdeğerdir; döngü varsa T1 hem T2'den önce hem sonra gelmek zorunda kalır, böyle bir sıra olamaz. Sayfa aynı soruyu bütün seri sıraları tek tek deneyerek de yanıtlar ve iki sonucu karşılaştırır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Satırla ödünç kaydını ayrı say",
      "body": "Ödünç tablosuna kısaca <code>o</code>, her ödüncün benzersiz numarasına <code>o.id</code> diyelim. <code>COUNT(*)</code> tüm sonuç satırlarını, <code>COUNT(o.id)</code> yalnız ödünç numarası dolu olanları sayar. İkinci sayı, kimsenin almadığı bir kitap için sıfırdır.",
      "formula": "C<sub>döngü</sub> = |A|·|B|,   C<sub>indeks</sub> = |A|·h + (eşleşen satırlar)",
      "formulaNote": "|A| sol girdinin, |B| sağ tablonun satır sayısı; h sağ tablodaki indeks ağacının düzey sayısı. Sayfada ogrenciler birleştirmesi: 30·12 = 360 erişim yerine 30·2 = 60 düğüm ziyareti + 30 satır.",
      "more": "Bir eşleşmenin bedelini okunan satırlarda ara",
      "further": [
        "Bir koşulla satır seçmek için SQL’de <code>WHERE</code> yazılır. <code>WHERE o.id IS NULL</code> yalnız ödünç kaydı bulunmayan satırları tutar. <code>o.id = NULL</code> ile sınarsan sonuç bilinmeyen olur. WHERE sadece doğru çıkanları tutar.",
        "En yalın birleştirme algoritması <strong>iç içe döngüdür</strong>: soldaki her satır için sağ tablonun bütün satırlarını oku ve ON koşulunu sına. Sol girdi |A|, sağ tablo |B| satırsa bu |A|·|B| okuma ve bir o kadar karşılaştırmadır; kaç satırın eşleştiği bedeli değiştirmez. Varsayılan sorguda odunc 30, ogrenciler 12, kitaplar 10 satırdır: FROM taraması 30, ilk birleştirme 30·12 = 360, ikincisi 30·10 = 300 okuma eder. Toplam 690 satır okuması ve 660 karşılaştırma; sayfa bu öngörüyü sayaçların yanına yazar ve fark 0 çıkar. Sağ tablonun birleştirme sütununda indeks varsa iç döngünün yerini bir ağaç araması alır: sol satır başına h düğüm ziyareti, ardından yalnızca eşleşen satırların okunması. Aynı sorgu indeksle 30 + 30 + 30 = 90 satır okur ve 60 arama × h 2 = 120 düğüme uğrar. Tablolar bu kadar küçükken kazanç gösterişsizdir; ama iki tablo birlikte büyüdükçe |A|·|B| karesel, |A|·h neredeyse doğrusal artar. Gerçek sistemler karma (hash) ve sıralı-birleştirme algoritmalarını da kullanır ve disk sayfası sayar; sayfanın sayaçları satır ve düğüm erişimidir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aranan kodu daha az satıra bakarak bul",
      "body": "Her ödünç kaydı için kataloğun bütün satırlarını tarayabilirsin. Üç ödünç ve iki kitap için altı karşılaştırma yaparsın. <strong>İndeks</strong> aranan koda ulaşmak için daha kısa bir yol sunabilir. Aynı sorgunun eşleşmeleri korunur.",
      "formula": "1 + log<sub>m+1</sub>(n/m) ≤ h ≤ 2 + log<sub>⌊m/2⌋+1</sub>(n / (2·⌈m/2⌉))",
      "formulaNote": "n anahtar sayısı, m düğüm kapasitesi, h düzey sayısı (h ≥ 2). m = 4, n = 1.000 için 4,43 ≤ h ≤ 7,03, yani 5 … 7: sayfadaki tablonun «h sınırları» sütunu. m = 200, n = 10⁹ için h = 4 ya da 5.",
      "more": "B+ağacının yükseklik sınırlarını hesapla",
      "further": [
        "Bu sayfadaki <strong>indeks</strong>, belirli bir sütunun değerlerini sıralı bir ağaçta tutar. B+ağacında kayıtların bütün anahtarları yapraklardadır; üst düzeyler yalnızca 'hangi çocuğa in' diyen ayırıcıları taşır. Yapraklar soldan sağa zincirlidir; aralık sorgusu bir kez iner, sonra yan yana yürür. Bir düğüm en çok m anahtar alır; kök dışındaki yapraklar en az ⌈m/2⌉, iç düğümler en az ⌊m/2⌋ anahtar taşımak zorundadır. Taşan yaprak ikiye bölünür ve sağ yarının ilk anahtarı üst düğüme <em>kopyalanır</em>; taşan iç düğümde ortadaki anahtar yukarı <em>taşınır</em>. Bölünme köke ulaşırsa yeni bir kök kurulur: ağaç yalnızca tepeden uzar, bu yüzden bütün yapraklar aynı derinlikte kalır. Sınır buradan çıkar. h düzeyli bir ağaç en çok m·(m+1)<sup>h−1</sup> anahtar taşır; en seyrek hâlinde bile kökün iki çocuğu, altındaki her iç düğümün ⌊m/2⌋+1 çocuğu vardır, yani en az 2·⌈m/2⌉·(⌊m/2⌋+1)<sup>h−2</sup> anahtar. İki eşitsizliğin logaritmasını alınca h, alttan da üstten de log n ile sınırlanır. Her arama tam h düğüm okur. Diskte bir düğüm bir sayfadır ve yüzlerce anahtar taşır; ağaç bu yüzden çok sığdır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#odunc-sayimi-atolyesi\">İki sorgu kaç ödünç işlemi sayar?</a> Bu kez on kitaplık bir kütüphanede tahminlerini kaydet. SQL çalışma alanında her sorgunun sonucunu ve motorun o sonuca varmak için kaç satır okuduğunu ayrı ayrı incele.",
    "experiments": [
      {
        "title": "Bir kaydı aramanın bedeli",
        "predict": "30 ödünç içinden 17 numaralı kaydı bulacaksın. İndeksi açarsan sonuç satırı ve okunan satır sayılarından hangisi değişir?",
        "do": "SQL çalışma alanında “Tek kayıt” sorgusunu indeks kapalı ve açıkken dene. “İki JOIN” sorgusuyla aynı karşılaştırmayı yap.",
        "observe": "Tek kayıt için okuma sayısı 30’dan 1’e indi. İndeksin 3 düğümüne uğradın. İki JOIN aynı 6 satırı verdi. İndeks açılınca 690 satır okuması 90’a indi ve 120 düğüm ziyareti eklendi.",
        "explain": "İlk sorguda indeks seni doğrudan aradığın kayda götürdü. İkincisinde 30 ödüncün her biri için öğrenci ve kitap tablolarını baştan taramaktan kurtuldun. Düğüm ziyaretlerini satır okumalarından ayrı tut.",
        "id": "deney-otuz-satirda-bir-kayit-tarama-mi-agac-mi"
      },
      {
        "title": "Kaybolan öğrenci",
        "predict": "On iki öğrenciden dördünün bölüm kodu BIL. <code>bolum_kod &lt;&gt; 'BIL'</code> koşulu kalan sekizini de bulur mu?",
        "do": "Hazır sorgularda “&lt;&gt; ve kaybolan satır”, “= NULL” ve “IS NULL” örneklerini sırayla çalıştır. Her sonuçta Umut’u ara.",
        "observe": "İlk sorgu yedi satır getirdi. İkincisi hiçbirini getirmedi. Sonuncusunda yalnız Umut göründü.",
        "explain": "Umut’un bölüm kodu NULL. Kodun BIL’e eşit olup olmadığı bilinmiyor. Eşitsizlik de bilinmiyor. WHERE yalnız doğru olanı kabul eder. Eksik kod için IS NULL koşulunu kullan.",
        "id": "deney-null-nereye-kayboldu"
      },
      {
        "title": "Ağacı hangi ekleme uzatır?",
        "predict": "Dört yapraklı ilk ağaçta 45, 33 ve 12 anahtarlarını sırayla eklersen kök hangi adımda bölünür?",
        "do": "B+ağacı sekmesinde ağacı sıfırla. Anahtarları sırayla ekle ve her adımda yapraklarla düzeyleri say. Ardından 30 anahtarı önce artan, sonra azalan sırayla topluca ekle.",
        "observe": "45 eklenince bölünme olmadı. 33 bir yaprağı böldü. 12 eklendiğinde hem yaprak hem kök bölündü. Yeni kökte 40 var. Artan sırada 10, azalan sırada 14 yaprak oluştu.",
        "explain": "Dolu yaprak bölünürken üst düğüme bir ayırıcı kopyalanır. Üst düğüm de taşarsa bölünme yukarı ilerler. Yeni bir kök oluştuğunda bütün yaprakların derinliği bir artar.",
        "id": "deney-agac-ne-zaman-uzar-sirali-ekleme-yapraklari-nasil-birakir"
      },
      {
        "title": "İki güncellemeden biri kaybolursa",
        "predict": "T1 bakiyeye 10, T2 ise 20 lira ekliyor. İkisi de 100 lira okuyup kendi sonucunu yazarsa son bakiye ne olur?",
        "do": "“Normalizasyon ve işlemler” bölümünde seri çizelgeyi aç. C1’i iki sıra aşağı indir. Sonra R2(A) adımını bir sıra yukarı taşı. Bakiyeyi ve okların yönünü karşılaştır.",
        "observe": "Önce 130 gördün. C1 aşağı indiğinde sonuç yine 130, ancak T2 henüz onaylanmamış bir değer okudu. T2’nin okuması öne geçince bakiye 120 oldu. Oklar bir döngü oluşturdu.",
        "explain": "T2 önce 110’u okuyup 20 ekliyordu. Okumayı öne alınca 100 okudu ve son yazma 120 oldu. T1’in 110 olarak kaydettiği tutarın üzerine yazdığı için on liralık artış kayboldu.",
        "id": "deney-iki-adim-yer-degistirince-10-lira-kaybolur"
      }
    ]
  },
  "wow": [
    {
      "title": "SQL'in adını bir uçak şirketi değiştirdi",
      "body": "Chamberlin ve Boyce 1974'te dillerine 'Structured English Query Language' demişti: SEQUEL. Adın, İngiliz havacılık grubu Hawker Siddeley'in bir şirketine ait tescilli marka olduğu anlaşılınca sesli harfler atıldı ve SQL kaldı. Bugün hâlâ pek çok mühendis adı 'sequel' diye okur. Boyce aynı yıl 27 yaşında öldü; dilin yaygınlaşmasını göremedi, ama Boyce–Codd Normal Formu adını taşıyor."
    },
    {
      "title": "Ay'a giden roketin parça listesi",
      "body": "IBM'in IMS veritabanının geliştirilmesine 1966'da, Apollo programında Saturn V roketinin parça listelerini izlemek için başlandı; ekipte IBM'in yanında North American Rockwell ve Caterpillar mühendisleri vardı. Sistem 14 Ağustos 1968'de Rockwell'de kuruldu. Codd'un makalesinden iki yıl önce çalışmaya başlayan bu hiyerarşik veritabanının yeni sürümleri hâlâ çıkıyor ve büyük kurumların ana bilgisayarlarında işlem yürütüyor. Ay yolculuğu için doğan yazılım, yaklaşık altmış yıl sonra hâlâ görevde."
    },
    {
      "title": "Bir trilyon veritabanı, tek dosyalık bir kütüphane",
      "body": "SQLite, D. Richard Hipp'in 2000'de yazdığı, sunucusu olmayan, bütün veritabanını tek dosyada tutan bir kütüphanedir ve kaynak kodu kamu malına bırakılmıştır. Android ve iPhone'larda, yaygın tarayıcılarda ve sayısız uygulamada gömülüdür; geliştiricilerinin tahminine göre dünyada bir trilyondan (10¹²) fazla SQLite veritabanı kullanımda. Python'un standart kitaplığındaki <code>sqlite3</code> modülüyle sayfadaki dört tabloyu gerçek bir motorda kendin kurabilirsin."
    }
  ],
  "worked": {
    "title": "Göl’ün karşısına ne yazmalı?",
    "prompt": "Ada’yı Duru ve Ekin farklı günlerde almış. Göl’ü kimse almamış. İki kitabı da göstermek isteyen kütüphaneci sonuç satırlarını sayınca üç ödünç işlemi buluyor. Fazladan bir işlem nereden geldi?",
    "steps": [
      "Kitaplardan başla. Ada’nın kodu K2. Ödünç listesinde K2 iki kez var. Biri Duru, diğeri Ekin için iki satır yaz.",
      "Göl’ün kodu K1. Ödünç listesinde K1 yok. Sol birleştirme bu kitabı da gösterdiği için üçüncü bir satır aç. Ödünç numarasını NULL olarak bırak.",
      "Satırları saydığında üç bulursun. Ödünç numaralarını saydığında Göl’ün satırı hesaba girmez. Geriye iki numara kalır."
    ],
    "result": "Kütüphaneci Göl’ü listede tutmak için açılan satırı da saydı. COUNT(*) üç satır, COUNT(o.id) iki ödünç işlemi verir."
  },
  "misconceptions": [
    {
      "myth": "NULL, sıfır ya da boş metin demektir.",
      "truth": "NULL 'bilinmiyor ya da yok' demektir ve hiçbir değere eşit sayılmaz; <code>NULL = NULL</code> bile doğru çıkmaz. Bu yüzden <code>WHERE bolum_kod = NULL</code> hiçbir satır getirmez, <code>IS NULL</code> gerekir. Kümeleme işlevleri de NULL'ı atlar: sayfadaki «Kümeleme işlevleri» sorgusunda tarih türünün iki kitabından birinin yılı NULL'dır; COUNT(*) 2, COUNT(yil) 1, AVG(yil) 1998 çıkar. Sıralamadaki yeri bile üründen ürüne değişir: SQLite ve bu sayfanın motoru artan sırada NULL'ları en başa, PostgreSQL varsayılan olarak en sona koyar."
    },
    {
      "myth": "Tablo ne kadar parçalanırsa o kadar iyidir.",
      "truth": "Normalizasyon yazma anomalilerini önler ama soruları daha çok JOIN'e bağlar. Raporlama ve analiz sistemleri (veri ambarları) bilerek tekrar içeren, az JOIN'li tablolar kurar; buna denormalizasyon denir. Doğru düzey, verinin ne sıklıkla yazıldığına ve nasıl sorgulandığına bağlıdır. Kuramın kendisi de bir bedel gösterir: Adres şemasında BCNF'ye geçmek bir bağımlılığın tek tabloda denetlenebilmesinden vazgeçmek demektir."
    },
    {
      "myth": "İndeks her sorguyu hızlandırır.",
      "truth": "İndeks yalnızca indekslenen sütun üzerinden süzen, birleştiren ya da sıralayan sorgulara yardım eder; her yeni satırda ağaç da güncellenir, bu yüzden yazma yavaşlar ve disk büyür. Sayfada «İndeks kullan» açıkken «Bütün öğrenciler» sorgusu yine 12 satırın 12'sini okur; durum satırı indeksli sütuna eşitlik bulunmadığını söyler. Tablonun yarısını döndürecek bir sorguda tam tarama indeksten hızlı olabilir; iyi bir sorgu planlayıcı bunu tahmin edip indeksi kullanmamayı seçer."
    },
    {
      "myth": "CAP: tutarlılık, erişilebilirlik ve bölünme toleransından istediğin ikisini seç.",
      "truth": "Ağ bölünmesi seçilecek bir özellik değil, başa gelen bir olaydır; kablolar kopar. Gilbert ve Lynch'in ispatladığı şey şudur: mesajların kaybolabildiği bir ağda hiçbir sistem hem her isteğe cevap vermeyi hem de her okumanın en son yazılanı görmesini aynı anda garanti edemez. Yani seçim bölünme anında tutarlılık ile erişilebilirlik arasındadır; bölünme yokken ikisi birlikte sunulabilir. Brewer 2012'de 'üçten ikisi' sloganının yanıltıcı olduğunu kendisi yazdı. Buradaki tutarlılık, ACID'in C'siyle aynı şey de değildir."
    }
  ],
  "glossary": [
    {
      "term": "Birincil anahtar (PK)",
      "definition": "Bir tablodaki her satırı tek başına ve tekrarsız tanımlayan sütun ya da sütun kümesi; sayfadaki tablolarda altı çizili sütun."
    },
    {
      "term": "Yabancı anahtar (FK)",
      "definition": "Başka bir tablonun anahtarındaki bir değere işaret eden sütun; tablolar arasındaki ilişkiyi kurar (odunc.ogrenci_id → ogrenciler.id)."
    },
    {
      "term": "NULL",
      "definition": "Bir hücrede değer bulunmadığını belirten işaret; sıfır ya da boş metin değildir, karşılaştırmaları bilinmeyen sonucunu verir ve IS NULL ile sorgulanır."
    },
    {
      "term": "Fonksiyonel bağımlılık",
      "definition": "X → Y: X niteliklerinde aynı değeri taşıyan her iki satırın Y niteliklerinde de aynı değeri taşıması."
    },
    {
      "term": "Aday anahtar",
      "definition": "Kapanışı bütün nitelikleri veren ve hiçbir niteliği çıkarılamayan nitelik kümesi; birincil anahtar, aday anahtarlardan seçilen biridir."
    },
    {
      "term": "İndeks",
      "definition": "Bir sütunun sıralı, çoğunlukla B+ağacı biçiminde tutulan kopyası; aramayı tam taramadan ağacın yüksekliği kadar düğüm okumasına indirir."
    },
    {
      "term": "İşlem (transaction)",
      "definition": "Birden çok okuma ve yazmayı tek bir bölünmez birime saran yapı; ya tümü kalıcı olur (COMMIT) ya hiçbiri (ROLLBACK)."
    },
    {
      "term": "Önden yazma günlüğü (WAL)",
      "definition": "Değişikliğin tabloya işlenmeden önce sıralı bir günlük dosyasına yazılması; çökmeden sonra onaylanmış işlemler yeniden uygulanır, onaylanmamışlar geri alınır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisansın 'Veritabanı Sistemleri' dersi bu sayfanın üç sekmesini de derinleştirir. İlişkisel cebirin yanına <strong>sorgu iyileştirme</strong> gelir: iyileştirici, aynı sonucu veren ifadeler arasından en ucuzunu arar; koşulları birleştirmenin altına iter, birleştirme sırasını tablo istatistiklerine göre seçer ve iç içe döngünün yanında karma ve sıralı-birleştirme algoritmalarını tartar. Sayfanın motoru bunlardan yalnızca en basitini, indeksli bir eşitliği öne almayı yapar; 690 ile 90 arasındaki farkı senin görmen için gerisini sana bırakır. Normalizasyon kanıtlanabilir bir kurama dönüşür: Armstrong aksiyomlarının sağlamlığı ve tamlığı, en küçük örtü, kayıpsız birleştirmenin tablo (chase) sınaması, ardından çok değerli bağımlılıklar ve 4NF. İşlemler tarafında sayfanın bilerek dışarıda bıraktığı konular başlar: iki aşamalı kilitleme, çok sürümlü eşzamanlılık denetimi, anlık görüntü yalıtımı, kilitlenme ve günlük tabanlı kurtarma (ARIES algoritması).",
      "'Dağıtık Sistemler' dersi CAP'in ötesine geçer: Paxos ve Raft gibi uzlaşı algoritmaları, sunucuların bir azınlığı çökse bile kalanların tek bir kayıt sırası üzerinde anlaşmasını sağlar; Google'ın 2012'de tanıttığı Spanner, atom saatleri ve GPS ile eşgüdümlenen saatlerle dünya çapında tutarlı işlem yürütür. 'Veri Yapıları ve Algoritmalar' dersinde B-ağacının ekleme, silme ve bölme işlemleri, yüksekliğin O(log n) olduğunun ispatıyla birlikte görülür; ikinci sekmedeki denetçinin sınadığı değişmezler o ispatın dayandığı özelliklerdir. Çizge veritabanları, sütun temelli analitik depolar ve vektör indeksleri hep aynı soruyu sorar: veriyi hangi biçimde tutarsan hangi soru ucuzlar?"
    ],
    "topics": [
      "İlişkisel cebir ve ilişkisel hesap",
      "Fonksiyonel bağımlılıklar, Armstrong aksiyomları, 4NF",
      "Sorgu iyileştirme ve maliyet modeli",
      "B+ağacı ve karma indeksler",
      "Eşzamanlılık denetimi: kilitleme ve çok sürümlü yöntemler",
      "Kurtarma (ARIES) ve dağıtık uzlaşı (Paxos, Raft)"
    ]
  },
  "quiz": [
    {
      "question": "Katalogda K1, K2 ve K3 var. Ödünç kayıtlarındaki kodlar K1, K1, K2 ve K2. Kitaplardan başlayıp LEFT JOIN yaparsan COUNT(*) ve COUNT(o.id) sırasıyla kaç olur?",
      "options": [
        "3 ve 4",
        "4 ve 4",
        "5 ve 4",
        "5 ve 5"
      ],
      "answer": 2,
      "explanation": "K1 ve K2 için ikişer eşleşme var. K3 de bir satırla korunur. Bu son satırın ödünç numarası NULL olduğu için COUNT(o.id) yalnız ilk dört satırı sayar."
    },
    {
      "question": "12 öğrencinin dördünün bölümü BIL. Birinin bölüm kodu NULL, öteki yedisi başka bölümlerde. <code>WHERE NOT (bolum_kod = 'BIL')</code> kaç satır getirir?",
      "options": [
        "8 satır",
        "7 satır",
        "12 satır",
        "11 satır"
      ],
      "answer": 1,
      "explanation": "NULL ile yapılan eşitlik karşılaştırmasının sonucu bilinmiyor. NOT uygulayınca da bilinmiyor. WHERE yalnız koşulun doğru olduğu yedi öğrenciyi tutar."
    },
    {
      "question": "Kırk ödünç kaydının her biri için sekiz kitap satırını tek tek karşılaştırıyorsun. Her kayıt tek bir kitapla eşleşiyor. Kaç karşılaştırma yaparsın ve kaç sonuç satırı alırsın?",
      "options": [
        "40 karşılaştırma ve 8 satır",
        "48 karşılaştırma ve 40 satır",
        "320 karşılaştırma ve 40 satır",
        "320 karşılaştırma ve 320 satır"
      ],
      "answer": 2,
      "explanation": "Her kayıt için 8 karşılaştırma yaptın. 40 × 8 = 320 çiftin yalnız kırkı koşulu sağladı. Bir indeksle aynı sonuç satırlarını daha az karşılaştırmayla bulabilirsin."
    }
  ],
  "next": [
    {
      "href": "veri-yapilari.html",
      "title": "Veri Yapıları Laboratuvarı",
      "why": "Dizi, bağlı liste, hash tablosu, ikili arama ağacı ve heap aynı sayfada; bir indeksin neden ağaç ya da hash tablosu olarak kurulduğunu yapıları yan yana deneyerek gör."
    },
    {
      "href": "algoritma-karmasikligi.html",
      "title": "Algoritma Karmaşıklığı ve Ölçeklenme: Sınıflar, NP ve Yaklaşık Çözümler",
      "why": "O(log n), O(n) ve O(n²) arasındaki uçurumu büyüme sınıflarının grafiğinde izle; ağaç aramasının, tam taramanın ve iç içe döngülü birleştirmenin matematiği orada."
    },
    {
      "href": "programlama-paradigmalari.html",
      "title": "Programlama Paradigmaları: Aynı Problem, Farklı Düşünme Biçimleri",
      "why": "Üçüncü sekmedeki mini Prolog da SQL gibi bildirimseldir: olguları ve kuralları yazarsın, sorgunun cevabını arama ağacı bulur; yapılan birleştirmeleri sayabilirsin."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Öncelik grafiğinin ve çizge veritabanlarının veri modeli: düğümler ve kenarlar. Kendi çizgeni kur, bileşenlerini oku; Boyama sekmesinde BFS'nin çizgenin iki parçalı olup olmadığını nasıl sınadığını gör."
    }
  ],
  "sources": [
    {
      "title": "PostgreSQL 18 Belgeleri · 13.2 Transaction Isolation",
      "url": "https://www.postgresql.org/docs/current/transaction-iso.html",
      "note": "Tablo 13.1: SQL standardının dört yalıtım düzeyi ile kirli okuma, yinelenemeyen okuma, hayalet okuma ve serileştirme aykırılığı tanımları; sayfadaki yalıtım tablosu buradan aktarılmıştır (İngilizce)."
    },
    {
      "title": "PostgreSQL 18 Belgeleri · 7.5 Sorting Rows (ORDER BY)",
      "url": "https://www.postgresql.org/docs/current/queries-order.html",
      "note": "NULL değerler varsayılan olarak her değerden büyük sayılır: artan sırada en sonda (NULLS LAST), azalan sırada en başta gelir (İngilizce)."
    },
    {
      "title": "SQLite · Datatypes In SQLite",
      "url": "https://www.sqlite.org/datatype3.html",
      "note": "Bölüm 4.1 ve 6: NULL her değerden küçük sayılır ve sıralamada en başa gelir; bölüm 7: varsayılan BINARY karşılaştırması metni bayt sırasıyla dizer (İngilizce)."
    },
    {
      "title": "MIT OpenCourseWare · 6.830 Database Systems (Güz 2010)",
      "url": "https://ocw.mit.edu/courses/6-830-database-systems-fall-2010/",
      "note": "Madden, Morris ve Stonebraker'ın lisans ve lisansüstü dersi: ders notları, alanın özgün makalelerinden okuma listesi, ödevler ve çözümlü sınavlar (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Katalogda iki kitap varken ödünç raporunda nasıl üç satır olur?",
    "intro": "Duru, Ekin ve Can farklı günlerde birer kitap almış. Kütüphaneci kitabın adını yalnız katalogda, her ödünç kaydında ise kitabın kodunu tutmuş. Adları rapora birlikte getirelim.",
    "lens": "Ortadaki kitaplardan birini seç. Ona gelen her çizginin sağda hangi okurun yanında bittiğini izle.",
    "practice": "Kataloğa üçüncü bir kitap ekle",
    "takeaway": "İki kitap üç kez ödünç verildi. Bir kitabın iki ayrı kaydı iki eşleşme üretti. Raporu yorumlarken tek bir satırın neyi temsil ettiğini sor. Eşleşmeyen kitapları da listeye aldıysan ödünç sayısını bulmak için dolu ödünç numaralarını say."
  },
  "moments": {
    "K2 · Ada": {
      "at": 630,
      "question": "Can’ın sırası gelmeden önce Ada’ya kaç çizgi ulaşıyor? Sağdaki iki satırı hangi bilgi ayırıyor?",
      "description": "Duru ve Ekin’in K2 kodları Ada’ya bağlandı. Sağda Duru · Ada ve Ekin · Ada yazıyor. Sayaç K1 için 0, K2 için 2 gösteriyor."
    },
    "K1 · Göl": {
      "at": 630,
      "question": "Ekin’in çizgisi bu kez hangi kitaba gidiyor? İlk iki okur için oluşan satır sayısı neden aynı kaldı?",
      "description": "Duru · Ada ve Ekin · Göl sonuçta yerini aldı. K1 ve K2 birer kez eşleşti. Can’ın satırı henüz boş."
    }
  },
  "reasoning": [
    {
      "title": "İki Ada’yı birbirine karıştırmadan say",
      "example": "Duru K2 kodlu Ada’yı, Ekin K3 kodlu Ada’yı ve Can K1 kodlu Göl’ü aldı. Bir öğrenci sonuçtan farklı kitap adlarını sayarak yalnız iki kitabın ödünç verildiğini buldu.",
      "prompt": "Hangi sütunu kullanırsan iki Ada’yı ayrı kitaplar olarak sayabilirsin? Neden?",
      "model": "Üç ayrı kitap kodu var. K2 ile K3’ün başlığı aynı olsa da katalogda farklı satırlardalar. Ödünç kayıtlarındaki farklı kitap kodlarını sayarsam üç kitap bulurum. Aynı kod iki kez görünseydi o kitabı bir kez sayardım."
    }
  ]
};
