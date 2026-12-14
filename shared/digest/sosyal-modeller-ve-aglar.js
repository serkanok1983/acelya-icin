window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sosyal-modeller-ve-aglar"] = {
  "slug": "sosyal-modeller-ve-aglar",
  "predict": "Kalkan herkes ayakta kalırsa ve her kişi yalnız solundaki komşusunu görebilirse on adım sonunda kaç kişi ayakta olur?",
  "transfer": {
    "prompt": "Beşinci ve altıncı arasındaki perde duruyor. Yedinci koltuktaki kişi de birinciyle aynı anda kendiliğinden kalkarsa on adım sonunda kimler oturur?",
    "answer": "Birinci kişi dalgayı beşinciye kadar taşır. Yedinciden başlayan ikinci dalga sekiz, dokuz ve ona ulaşır. Altıncı kişi yalnız soluna baktığı için yedincinin kalktığını göremez. Tek oturan altıncı, ayakta olanların sayısı dokuz olur."
  },
  "title": "Sosyal Modeller ve Ağlar: Basit Kurallar, Şaşırtıcı Toplumlar",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Tribünün yarısı neden oturuyor? Tek bir bağlantıyı kapatıp dalgayı izle. Bir kalabalıkta kimin kimi gördüğünü ve kaç kişi beklediğini ayrı ayrı değiştir.",
  "hook": "Tribünün ilk beş koltuğunda herkes ayakta, son beşinde herkes oturuyor. Bir fotoğrafa bakıp oturanların dalgaya katılmak istemediği sonucuna varır mıydın? Altıncı koltuğa otur ve oradan nelerin göründüğüne bak.",
  "bigIdea": "Toplu bir davranışı açıklarken iki soruyu ayır. Kim kimi görebiliyor? Harekete geçmeden önce kaç kişinin katılmasını bekliyor? Aynı davranış kuralıyla farklı ağlarda farklı sonuçlar alabilir, aynı sonucu farklı kurallarla üretebilirsin.",
  "story": [
    "Bir tribün sırasındaki on kişiden yalnız ilki kendiliğinden ayağa kalkıyor. Diğerleri soldaki komşusu ayağa kalkınca bir adım sonra ona katılıyor. Örneği sade tutmak için kalkan herkesin ayakta kaldığını varsay. Böylece dalganın nereden geçtiğini son karede sayabilirsin.",
    "Beşinci ve altıncı koltuğun arasına bir perde çek. Altıncı kişi beşinciyi göremiyor. Yedinci kişi ise altıncının oturduğunu görüyor. İki seyircinin karşılaştığı durum farklı, davranışları aynı. Perdeden en uzak koltuk bile bu tek kopuştan etkileniyor.",
    "Mark Granovetter’in eşik modeline geçince perdeyi kaldır ve herkesin o ana kadar katılanların toplamını görebildiğini varsay. Bu kez gözlenen kişi sayısını değiştiriyoruz. Bir seyirci tek kişi görünce, başka biri ancak beş kişi görünce katılsın. Kalabalıkta önce bir kişiyi bekleyen hiç kimse yoksa tek başlatıcıyla süreç nasıl ilerler?",
    "Thomas Schelling’in yerleşim modelinde komşuların davranışı yeniden yerel hâle gelir. Taşınan bir kişi hem eski hem yeni çevresindeki oranları değiştirir. Bu, peş peşe taşınmalara yol açabilir. Ağ deneylerinde de yolun uzunluğuna ve bir bağın silinmesiyle kimlerin erişilemez kaldığına bakacaksın."
  ],
  "core": [
    {
      "heading": "Görüş alanı ve katılım eşiği",
      "body": "Her kişiye hangi komşuları gözleyeceğini ve hangi durumda katılacağını söyle. Bu, birey temelli bir model kurmanın ilk adımıdır. Tribün örneğinde soldan gelen tek bir işaret yeter. Bir adımın sonunda bütün kişilerin kararlarını kaydet, sonra yeni adıma geç. Yeni kalkanların etkisini aynı adımda hemen sağa iletirsen ilk adımda tüm sıra kalkar. Bu da başka bir zaman kuralı olur. Schelling’in yerleşim deneyinde ise belirleyici olan, dolu komşu yerlerin kaçında kendi grubundan birinin yaşadığıdır.",
      "formula": "Komşu oranı = aynı gruptan komşu sayısı / dolu komşu sayısı",
      "formulaNote": "Altı komşudan ikisi aynı gruptansa oran 1/3 olur. %33 eşikli bir kişi bu örnekte yerinde kalabilir. Hiç dolu komşu yoksa modelin o durum için koyduğu ayrı kurala bak."
    },
    {
      "heading": "Rastgele düzey: ayrışmayı neye göre ölçeriz?",
      "body": "\"Komşularımın %64'ü benim grubumdan\" sözü tek başına bir şey söylemez; önce hiçbir tercih olmasaydı ne beklenirdi, onu bilmek gerekir. B grubunun payı f ise, rastgele dağılmış bir ızgarada bir A ajanının komşularının beklenen benzer oranı 1 − f, bir B ajanınınki f'dir. Ajanlar üzerinden ortalama alınca rastgele düzey çıkar. Eşit gruplarda bu %50'dir; B grubu %20 olunca %68'e çıkar, çünkü çoğunluk rastgele dağılımda bile çoğunlukla çevrilidir. Sayfa ayrıca Schelling'in kendi ölçüsünü verir: bütün benzer komşu sayısının bütün farklı komşu sayısına oranı. Eşit gruplu rastgele bir ızgarada bu oran 1'e yakındır (varsayılan başlangıçta 0,99). Schelling 1971'de elle bulduğu oranları bu ölçüyle verdi: üçte bir isteğinde 1,5'in altında, yarı isteğinde 4'ün üstünde.",
      "formula": "beklenen benzerlik = (1 − f)² + f²",
      "formulaNote": "f: B grubunun payı. f = 0,5 için 0,25 + 0,25 = 0,5; f = 0,2 için 0,64 + 0,04 = 0,68."
    },
    {
      "heading": "Eşik modeli ve örümcek ağı yöntemi",
      "body": "Granovetter'in modelinde her kişinin bir <strong>eşiği</strong> θ vardır: katılmadan önce kaç kişinin katıldığını görmesi gerektiği. F(x), eşiği x ya da daha küçük olanların sayısıysa, katılanların sayısı r(t + 1) = F(r(t)) ile adım adım büyür. Grafikte bu, F eğrisi ile F(x) = x doğrusu arasında gidip gelen bir merdivendir. Merdiven, F'nin doğruyu ilk kez yukarıdan kestiği noktada durur: orada F(r) = r'dir, yani katılanlar tam da katılmaya ikna olanlardır. Bu yüzden sonucu ortalama eşik değil, dağılımın <em>en alt ucundaki</em> biçim belirler. Düzgün kalabalıkta (0, 1, …, 99) her adımda bir kişi eklenir; eşiği 1 olan yerine eşiği 2 olan biri gelince merdiven ilk basamakta takılır.",
      "formula": "r(t + 1) = F(r(t)),  denge: F(r*) = r*",
      "formulaNote": "r(0) = 0; eşiği 0 olan \"kışkırtıcılar\" ilk adımı atar. Denge, sıfırdan başlayınca ulaşılan ilk köktür."
    },
    {
      "heading": "Kritik sapma: süreklide sıçrama, sonlu kalabalıkta bulanıklık",
      "body": "Eşikler ortalaması μ = 25, sapması σ olan normal dağılımdan gelsin: F(x) = 100·Φ((x − μ)/σ). σ küçükken kışkırtıcı azdır, F doğruyu küçük bir r'de keser. σ büyüdükçe alt kuyruk kalınlaşır ve bir an F doğruya yalnız <em>teğet</em> olur: F(r) = r ve F′(r) = 1. Bu <strong>kritik sapma</strong> σc'dir; sayfa ikiye bölmeyle 12,22 bulur (Granovetter: ≈ 12,2). Hemen altında denge 4,6 kişi, hemen üstünde 100 kişidir. Granovetter de dengenin kritik noktaya kadar yavaşça \"yaklaşık altıya\" çıktığını, sonra 100'e yakın bir değere sıçradığını yazar; bu sıçramanın matematiksel açıklaması kolaydır, ama ona göre toplumbilimsel bir karşılığı yoktur. Üstelik sıçrama, kesirli insanlardan oluşan sürekli kalabalığa aittir. σ = 12,3'te sürekli F ile doğru arasındaki en dar boşluk, r ≈ 6,1'de, yalnız 0,12 kişidir; oysa 100 gerçek kişilik bir kalabalıkta eşiği 6'nın altında kalanların sayısı rastlantıyla ±2,4 kişi kadar oynar. Sonlu kalabalıkta keskin sıçrama, olasılığı yavaşça artan bir eğilime dönüşür.",
      "formula": "σ = σc ⇔ F(r) = r ve F′(r) = (100/σ)·φ((r − μ)/σ) = 1",
      "formulaNote": "φ standart normal yoğunluk. Teğet noktası r ≈ 6,2 kişi, yani ortalamanın yaklaşık 1,54 sapma altıdır."
    },
    {
      "heading": "Küçük dünya, göbekler ve zayıf bağlar",
      "body": "Bir ağ iki sayıyla özetlenebilir: <strong>kümelenme</strong> C (arkadaşlarımın birbirini tanıma olasılığı) ve <strong>ortalama yol</strong> L (bir kişiden ötekine en az kaç el). Düzenli halkada C yüksek, L uzundur; rastgele çizgede C sıfıra yakın, L kısadır. Watts ve Strogatz kenarların yalnız %1'ini rastgele yeniden bağlamanın L'yi düzenli halkadakinin beşte birine indirdiğini (n = 1000, k = 10 için 50,45'ten 9 civarına; rastgele çizgede yaklaşık 3), C'ye ise pek dokunmadığını gösterdi. p biraz daha büyüyünce L rastgele düzeye yaklaşır, C ise ancak p 0,1'i geçince belirgin biçimde düşer. Barabási–Albert modelinde yeni düğümler zaten çok bağlantılı olanlara bağlanmayı yeğler ve derece dağılımı kuyruğu k⁻³ gibi azalan bir <strong>güç yasası</strong> olur; bunun gerçek ağlarda ne kadar yaygın olduğu tartışmalıdır. Granovetter'in savı ise ağın yapısıyla bağ gücünü birleştirir: iki çevreyi birleştiren tek yol olan <strong>köprü</strong> genellikle zayıf bir bağdır, yeni bilgi de çoğu zaman oradan gelir.",
      "formula": "C(0) = 3(k − 2)/(4(k − 1)),  L<sub>rastgele</sub> ≈ ln n / ln k",
      "formulaNote": "k = 10 için C(0) = 24/36 ≈ 0,667; n = 1000 için ln 1000 / ln 10 = 3."
    }
  ],
  "lab": {
    "intro": "Önce tribündeki perdeyi kaldır. Ardından <strong>Eşikler ve çığ</strong> bölümünde artık herkesin toplam katılımı gördüğü bir kalabalık kur. Tek kişinin eşiğini değiştirmeden önce sonuç için bir tahmin yaz. Sonra <strong>Zayıf bağlar</strong> bölümünde katılım eşiğini düşünmeden yalnızca bağlantıları kaldırmayı dene. İkinci deneyin hangi yönü tribündeki perdeye daha çok benziyor? Aynı rastgele örneği yeniden elde etmek için tohum değerini koru.",
    "experiments": [
      {
        "title": "Hafif tercih, belirgin örüntü",
        "predict": "Herkes komşularının yalnız üçte birinin kendine benzemesini istiyor. Başlangıçta benzerlik %50 civarında; dengede %55 mi, %65 mi, %80 mi olur? İsteği yarıya çıkarmak sonucu ne kadar değiştirir?",
        "do": "01 sekmesinde varsayılanlarla (t = %33, %25 boş, eşit gruplar, 40 × 40, en yakın kare) <strong>Çalıştır</strong>'a bas. Sonra <strong>Schelling: yarı</strong> düğmesine basıp yeniden çalıştır. Son olarak <strong>Schelling: üçte bir</strong>'e dön, <strong>Taşınma kuralı</strong>'nı \"Uygun boş karelerden rastgele biri\" yapıp çalıştır.",
        "observe": "Üçte birde benzerlik %50,4'ten 4 turda %64,0'a çıkar, benzer/farklı oranı 0,99'dan 1,69'a. Yarıda 6 turda %78,4 ve 3,43; hiç farklı komşusu olmayanlar %33,3. Rastgele kuralla üçte bir bile 7 turda %73,6 ve 2,58 verir.",
        "explain": "Taşınan her ajan eski komşularının oranını düşürür ve yeni taşınmalar tetikler. Sıralama Schelling'in 1971 bulgusuyla aynıdır (üçte bir hafif, yarı çarpıcı), ama sayılar ayrıntıya duyarlıdır: onun 13 × 16 tahtasında oran üçte birde 1,5'in altında, yarıda 4'ün üstündeydi, burada 1,69 ve 3,43; taşınma kuralını değiştirmek oranı bir buçuk kat artırdı. Model niteliksel bir dersi taşır, nicel bir ölçü taşımaz."
      },
      {
        "title": "Tek kişi, iki kalabalık",
        "predict": "Yüz kişinin eşikleri sıfırdan doksan dokuza kadar birer artıyor. Eşiği bir olan tek kişiyi iki kişi bekleyecek şekilde değiştirirsen süreç nerede durur?",
        "do": "Eşikler ve çığ bölümünde <strong>Düzgün</strong> seçeneğini kullan. Son katılımı ve ortalama eşiği kaydet. Ardından <strong>Tek kişiyi değiştir</strong> düğmesine bas ve basamakları izle.",
        "observe": "Başta yüz kişi de katılıyor. Ortalama eşik 49,50’den 49,51’e yükseldiğinde ise yalnızca ilk kişi katılıyor.",
        "explain": "Artık kimse tek katılımcıyı görünce harekete geçmiyor. Tribünde işareti taşıyan bağ kesilmişti. Burada herkes ilk katılımcıyı gördüğü hâlde beklenen sayıya ulaşamıyor."
      },
      {
        "title": "Kritik sapma ve sonlu kalabalık",
        "predict": "Sürekli modelde σ = 12,1 ile 12,3 arasında denge 4,6'dan 100'e sıçrıyor. Aynı iki σ ile çekilmiş 100 kişilik gerçek bir kalabalıkta da sıçrama görür müsün?",
        "do": "02 sekmesinde <strong>σ = 12,1</strong> ve <strong>σ = 12,3</strong> düğmelerine sırayla bas; <strong>Sürekli model: denge</strong>, <strong>Kritik sapma σc</strong> ve <strong>Sonunda katılan</strong> kutularını karşılaştır. Sonra <strong>Tohum (normal kalabalık)</strong> kutusuna 15 yaz (sonuç yazarken güncellenir) ve iki σ düğmesini yeniden dene; düğmeler tohumu değiştirmez. Son olarak tohumu 1'e döndürüp σ kaydırıcısını 15'e çek ve durum satırını oku.",
        "observe": "σc = 12,22 (Granovetter ≈ 12,2). Sürekli denge 4,6 ve 100,0. Tohum 1 kalabalığı ise iki σ'da da 1 / 100'de durur. Tohum 15'te σ = 12,1 ile 7 / 100, σ = 12,3 ile 100 / 100 (15 adım) çıkar. Tohum 1 ile σ = 15'te sürekli model neredeyse herkesin katılacağını söylerken kalabalıkta yalnız 9 kişi katılır; durum satırı bu ayrılığı açıkça yazar. Bu kalabalık ancak σ = 16,4'te çığa dönüşür.",
        "explain": "Tohum 1'de eşiği 0 olan tam 1 kişi var, sonraki en düşük eşik 1,78 (σ = 12,3'te 1,40): ikinci kişiyi harekete geçirecek kimse yok. Sürekli model F(0) ≈ 1,9–2,1 \"kesirli kişi\" ile başlar ve kesirli adımlarla tırmanır. Kritik noktada F ile doğru arasındaki boşluk birkaç onda bir kişidir, rastlantı ise birkaç kişiliktir; hangi tarafa düşüleceğini tohum belirler."
      },
      {
        "title": "Birkaç kısa yol ve kaybolan mektuplar",
        "predict": "1000 kişilik bir halkada her kişi en yakın 10 komşusunu tanıyor. Kenarların yalnız %1'ini rastgele yeniden bağlarsan ortalama yol kaç kat kısalır, kümelenme ne kadar düşer?",
        "do": "03 sekmesinde <strong>p = 0: düzenli</strong>'ye, sonra <strong>p = 0,01</strong>'e bas; <strong>Kümelenme C(p)</strong>, <strong>Ortalama yol L(p)</strong> ve <strong>Yeniden bağlanan kenar</strong> kutularını oku. Milgram kartında kaybolma olasılığı q'yu 0,25'te bırak, sonra 0,50 yap.",
        "observe": "p = 0'da C 0,667, L 50,45. p = 0,01'de 5000 kenardan 45'i yer değiştirir: C 0,649, L 9,09 (oranlar 0,974 · 0,180). q = 0,25'te ulaşan zincirlerin ortalaması 6,38 adım, ulaşma oranı %10,7; q = 0,50'de 3,20 adım ve ulaşan yalnız %1,6.",
        "explain": "Kısa yollar uzak bölgeleri birleştirir, ama üçgenleri pek bozmaz. Milgram kartı Kleinfeld'in kaygısını gösterir: uzun zincirler daha çok mektup kaybeder, bu yüzden ulaşanların ortalaması gerçek uzaklıktan (9,09) kısadır. Buradaki ağ Milgram'ın ağı değildir; yalnız kaybın ölçümü hangi yöne çarpıttığını gösterir."
      }
    ]
  },
  "wow": [
    {
      "title": "296 mektup, 64 varış",
      "body": "Milgram'ın denemelerinden birinde 296 mektuptan 232'si hedefe hiç ulaşmadı, ulaşan oranı %21,6 idi; \"altı derece\" efsanesi kalan 64 zincirden doğdu. 2003'te Dodds, Muhamad ve Watts 18 hedefe 24 163 e-posta zinciriyle denemeyi yineledi ve kayıpları hesaba kattıktan sonra da ortalama yaklaşık altı adım buldu. Facebook'ta iki kullanıcı arasındaki ortalama uzaklık 2011 verisinde 4,74 adım, 2016'da 4,57 adım olarak hesaplandı; arada ortalama 3,74 ve 3,57 kişi. Bunlar o platformun ağına ait sayılardır."
    },
    {
      "title": "Ölçeksiz ağlar sanıldığı kadar yaygın değil",
      "body": "Birçok gerçek ağın derece dağılımının güç yasasına uyduğu yıllarca neredeyse kabul edilmiş bir olgu gibi anlatıldı. Broido ve Clauset (2019, <em>Nature Communications</em>) yaklaşık 1000 ağ veri kümesini sıkı istatistik sınamalarından geçirdi: yalnız %4'ü ölçeksiz yapı için en güçlü kanıtı, %52'si en zayıf kanıtı gösterdi. Sosyal ağlar için sonuçları \"en iyi ihtimalle zayıf ölçeksiz\" oldu; tartışma, karşı görüşleriyle birlikte sürüyor."
    },
    {
      "title": "Bir perde beş koltuğu birden etkiler",
      "body": "Altıncı kişinin önündeki perdeyi onuncu kişinin önüne taşı. Yine yalnız bir bağı kaldırdın ama son karede dokuz kişi ayakta. Hangi bağı kaldırdığın da en az kaç bağ kaldırdığın kadar önemli."
    }
  ],
  "worked": {
    "title": "Sürekli modelde 4,55 kişi ne anlama gelir?",
    "prompt": "Granovetter’in eşik modelinde katılımı 100 üzerinden ölç. Eşiklerin ortalaması 25, standart sapması 12,1 olsun. Bir sonraki katılımı F(x) = 100 × Φ((x − 25)/12,1) ile hesapla. Φ standart normal dağılımın birikimli olasılığıdır. Başlangıçta hiç katılan yoksa süreç nereye yaklaşır? Sapmayı 12,3 yapınca ne değişir?",
    "steps": [
      "İlk adımda F(0) = 100 × Φ(−25/12,1) ≈ 1,94 bulursun. Bu, başlangıçta kimseyi beklemeden katılacakların sürekli modeldeki payını yüz üzerinden verir.",
      "Sonraki adımlar: F(1,94) = 100·Φ(−1,906) ≈ 2,83; F(2,83) ≈ 3,35; ardından 3,68, 3,90, 4,06, 4,18… Artışlar her adımda küçülür ve yineleme r* ≈ 4,55 kişiye yakınsar. Sayfa <strong>Sürekli model: denge</strong> kutusunda 4,6 gösterir.",
      "Sapmayı 12,3’e çıkar. Bu kez ilk değerler 2,11, 3,13 ve 3,77 olur. Katılım 6,1 civarından geçerken artış 0,12’ye kadar iner. Süreç bu dar aralığı aşınca katılım 100’e yaklaşır.",
      "Sonlu kalabalık: 100 kişiden eşiği 6'nın altında kalanların sayısı ortalama 100 × Φ(−1,545) ≈ 6 kişi, standart sapması √(100 × 0,061 × 0,939) ≈ 2,4 kişidir. 0,12 kişilik bir boşluk bu dalgalanmanın içinde kaybolur.",
      "Tohum 1: çekilen kalabalıkta eşiği 0 olan tam 1 kişi var (beklenen 1,94 yerine), sonraki en düşük eşik σ = 12,1'de 1,78, σ = 12,3'te 1,40. İkisi de 1'den büyük; birinci adımdan sonra kimse katılmaz ve çığ r = 1'de durur."
    ],
    "result": "Yüz üzerinden 4,55 bir denge düzeyidir. Gerçekten yüz kişi seçtiğinde her adımda yalnız tam sayıda kişi katılır. Bu nedenle ilk birkaç kişinin eşiği, sürekli eğride açık görünen bir geçidi kapatabilir."
  },
  "misconceptions": [
    {
      "myth": "Ayrışmış bir harita, insanların güçlü önyargıları olduğunu kanıtlar.",
      "truth": "Schelling'in modeli tam tersini gösterir: \"üçte biri benim gibi olsun\" diyen ılımlı ajanlar da belirgin ayrışma üretir. Ama bu, gerçek bir kentteki ayrışmanın hafif tercihlerden doğduğunu da kanıtlamaz. Kurumların uygulamaları, yasal baskı ya da gelir farkı aynı haritayı üretebilir; birleşik örüntüden bireysel niyete geri gidilemez. Hangisinin ne kadar etkili olduğu veriyle araştırılır."
    },
    {
      "myth": "Dalgaya katılmayan herkes daha çok kişinin ayağa kalkmasını bekliyordur.",
      "truth": "İki kişi aynı sayıda komşunun kalkmasını bekleyebilir. Biri gerekli işareti görüp katılırken ötekinin görüşü kapalı olabilir. Davranışın nedenini araştırırken bağlantıları da ölç."
    },
    {
      "myth": "Herkes herkese altı adım uzaklıktadır; bu ölçülmüş bir doğa yasasıdır.",
      "truth": "Milgram'ın zincirlerinin çoğu hiç ulaşmadı, başlangıç kişileri rastgele seçilmedi ve \"altı derece\" ifadesini kendisi kullanmadı. Sonraki çalışmalar belirli gruplarda (e-posta kullanıcıları, bir platformun üyeleri) yaklaşık 4,5 ile 6 adım arasında ortalamalar buldu. Bunlar ölçülen ağa özgü sayılardır, insanlığın evrensel sabiti değil."
    },
    {
      "myth": "Dunbar sayısı, insanın en çok 150 ilişki kurabileceğini gösteren kesin bir beyin sınırıdır.",
      "truth": "148, primat verisinden yapılan bir regresyonun keşif niteliğindeki tahminiydi ve kendi aralığı bile 100–230 idi. Aynı yaklaşım güncel veriyle 2 ile 520 arasına yayılan aralıklar verdi; yazarlar bu yolla bilişsel bir üst sınır çıkarılamayacağı sonucuna vardı. Sayı tartışmalıdır."
    }
  ],
  "glossary": [
    {
      "term": "Ajan tabanlı model",
      "definition": "Sistemi, yerel kurallarla davranan çok sayıda bireyin (ajanın) etkileşimi olarak kuran ve birleşik sonucu benzetimle bulan model."
    },
    {
      "term": "Eşik (θ)",
      "definition": "Bir kişinin bir davranışa katılmadan önce katılmış görmesi gereken kişi sayısı ya da oranı."
    },
    {
      "term": "Kritik sapma (σc)",
      "definition": "Normal eşik dağılımında, sürekli modelin dengesinin küçük bir değerden kalabalığın tamamına sıçradığı standart sapma; μ = 25 için yaklaşık 12,2."
    },
    {
      "term": "Kümelenme katsayısı (C)",
      "definition": "Bir düğümün komşuları arasında gerçekten var olan bağların, olabilecek bütün bağlara oranının ağ üzerinden ortalaması."
    },
    {
      "term": "Ortalama yol uzunluğu (L)",
      "definition": "Bütün düğüm çiftleri arasındaki en kısa yolun, kenar sayısıyla ölçülen ortalaması."
    },
    {
      "term": "Tercihli bağlanma",
      "definition": "Büyüyen bir ağda yeni düğümün eski bir düğüme, onun derecesiyle orantılı olasılıkla bağlanması; \"zengin daha da zenginleşir\" mekanizması."
    },
    {
      "term": "Köprü",
      "definition": "Silindiğinde iki düğüm kümesi arasında başka yol bırakmayan bağ; Granovetter'e göre köprüler genellikle zayıf bağlardır."
    },
    {
      "term": "Ölçeksiz ağ",
      "definition": "Derece dağılımının kuyruğu P(k) ∝ k⁻ᵞ biçiminde güç yasasına uyan ağ; gerçek ağlarda ne kadar yaygın olduğu tartışmalıdır."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın modelleri üniversitede birkaç dersin kesişiminde durur. Sosyolojide <strong>Sosyal Ağ Analizi</strong> ve <strong>Nicel Araştırma Yöntemleri</strong>, ekonomide <strong>Oyun Kuramı</strong> ve <strong>Toplumsal Seçim</strong>, bilgisayar biliminde <strong>Ağ Bilimi</strong> ve <strong>Hesaplamalı Sosyal Bilim</strong> dersleri aynı soruları sorar. Matematiksel araçlar tanıdıktır: eşik modeli tek boyutlu bir <em>yineleme haritası</em> ve sabit noktalarının kararlılığıdır (F′(r*) < 1 ise kararlı); kritik sapma bir <em>eyer-düğüm çatallanması</em>dır; Barabási–Albert dağılımı bir \"ana denklem\"in çözümüdür; L ve C, çizge kuramının genişlik öncelikli arama ve üçgen sayımıyla hesaplanır.",
      "Asıl üniversite dersi ise yöntem bilgisidir. Bir ajan tabanlı modeli nasıl <strong>doğrularsın</strong>? Sonucun taşınma sırası, kenar koşulu ya da tohum gibi ayrıntılara ne kadar duyarlı olduğunu sınamak (duyarlılık çözümlemesi), modelin \"nasıl olabilir\" sorusunu yanıtladığını ama \"gerçekte neden oldu\" sorusunu veriye bıraktığını kabul etmek, bir güç yasasını log–log grafikte düz bir çizgiye bakarak değil, en çok olabilirlik kestirimi ve rakip dağılımlarla karşılaştırarak sınamak bu bilginin parçalarıdır. Broido–Clauset tartışması ve Dunbar sayısının yeniden hesaplanması, iyi bir sorunun bile sayısal cevabının ne kadar kırılgan olabileceğini gösteren iki güncel örnektir."
    ],
    "topics": [
      "Sosyal ağ analizi",
      "Ajan tabanlı modelleme",
      "Yineleme haritaları ve çatallanma",
      "Rastgele çizgeler",
      "Güç yasalarının istatistiksel sınanması",
      "Model doğrulama ve duyarlılık çözümlemesi"
    ]
  },
  "quiz": [
    {
      "question": "Birinci koltuktan başlayan dalgada yalnız üçüncü ile dördüncü arasındaki görüşü kesersen onuncu adımda kaç kişi ayakta olur?",
      "options": [
        "Üç kişi",
        "Dört kişi",
        "Dokuz kişi"
      ],
      "answer": 0,
      "explanation": "İlk üç kişi sırayla kalkar. Dördüncü kişi işareti alamayınca beşinci de kendisinden önceki kişinin kalktığını göremez. Kopukluk sıranın devamını etkiler."
    },
    {
      "question": "Sürekli modelde σ = 12,3 kritik sapmanın (12,22) üstünde ve denge 100 kişi. Sayfadaki tohum 1 kalabalığı ise 1 kişide duruyor. En iyi açıklama hangisi?",
      "options": [
        "Sayfanın normal dağılım hesabı hatalıdır",
        "Sonlu kalabalıkta kritik bölgedeki fark birkaç onda bir kişidir; eşiklerin rastlantısal dizilişi (burada eşiği ≤ 1 olan tek kişi) sonucu belirler",
        "σ büyüdükçe çığ her zaman küçülür",
        "Sürekli model yalnız ortalama eşik 50 olduğunda geçerlidir"
      ],
      "answer": 1,
      "explanation": "Sürekli modelde F ile doğru arasındaki en dar boşluk 0,12 kişi, eşiği 6'nın altında kalanların rastlantısal oynaması ise yaklaşık ±2,4 kişidir. Tohum 1'de ikinci en düşük eşik 1,40 olduğu için merdiven ilk basamakta takılır; tohum 15 aynı σ'da 100 kişiye ulaşır."
    },
    {
      "question": "Milgram tipi bir deneyde her el değiştirmede mektubun kaybolma olasılığı q olsun. q büyüdükçe ulaşan zincirlerin ortalama uzunluğu ne olur?",
      "options": [
        "Gerçek ortalama uzaklığa eşit kalır",
        "Artar, çünkü mektuplar dolaşır",
        "Azalır, çünkü d adımlık bir zincirin ulaşma olasılığı (1 − q)ᵈ uzun zincirleri daha çok eler",
        "q'dan bağımsızdır, yalnız ulaşma oranı değişir"
      ],
      "answer": 2,
      "explanation": "Ulaşanlar kısa zincirlere doğru seçilmiş bir örnektir. Sayfadaki ağda gerçek ortalama 9,09 adımken q = 0,25'te ulaşanların ortalaması 6,38, q = 0,50'de 3,20 adımdır. Kleinfeld'in Milgram eleştirisinin bir parçası bu seçilim yanlılığıdır."
    }
  ],
  "next": [
    {
      "href": "oyun-kurami.html",
      "title": "Oyun Kuramı: Nash Dengesi, Minimaks ve İşbirliğinin Evrimi",
      "why": "Schelling'in Nobel'ini getiren alan: Nash dengesi, karma stratejiler, tutsak ikilemi turnuvası ve evrimsel oyunlar; bireysel seçimden birleşik sonuca başka bir yol."
    },
    {
      "href": "salgin-modelleri-sir.html",
      "title": "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar",
      "why": "Eşik mantığının bulaşıcı akrabası: R₀, sürü bağışıklığı, sonlu toplumda rastlantı ve derece dağılımı verilmiş bir ağ üzerinde salgın."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Ağ biliminin matematiksel temeli: derece, ağaçlar, boyama ve düzlemsellik; C ve L'nin üzerine kurulduğu dil."
    },
    {
      "href": "karar-ve-bilissel-yanliliklar.html",
      "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
      "why": "Modellerdeki basit ajan kurallarının arkasındaki gerçek insan: yargı yanlılıkları, beklenen fayda ve beklenti kuramı, kanıtın gücü."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Thomas Schelling",
      "url": "https://en.wikipedia.org/wiki/Thomas_Schelling",
      "note": "1969 ve 1971 ayrışma makaleleri, 1978 kitabı, RAND ve Harvard yılları, Aumann ile paylaşılan 2005 Nobel ekonomi ödülü (İngilizce)."
    },
    {
      "title": "Wikipedia · Small-world experiment",
      "url": "https://en.wikipedia.org/wiki/Small-world_experiment",
      "note": "Milgram 1967 ve Travers–Milgram 1969, 296 mektuptan 232'sinin ulaşmaması, Kleinfeld 2002 eleştirisi, Dodds ve arkadaşları 2003, Facebook ölçümleri (İngilizce)."
    },
    {
      "title": "Broido ve Clauset · Scale-free networks are rare (arXiv)",
      "url": "https://arxiv.org/abs/1801.03400",
      "note": "Yaklaşık 1000 ağ veri kümesinde güç yasası sınaması: %4 en güçlü, %52 en zayıf kanıt; Nature Communications 10, 1017 (2019) (İngilizce)."
    },
    {
      "title": "Wikipedia · Dunbar's number",
      "url": "https://en.wikipedia.org/wiki/Dunbar%27s_number",
      "note": "Dunbar 1992 tahmini (148, 100–230), Lindenfors, Wartel ve Lind 2021 yeniden hesaplaması ve Dunbar'ın yanıtı; tartışmalı ifadeler sayfada işaretli (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Bağ açık": {
      "at": 600,
      "question": "Altıncı kişi kalktığında ona işareti kim verdi? Yedinci kişinin katılması için ne kadar beklemen gerekir?",
      "description": "Altıncı adım tamamlandı. Beşinciden altıncıya giden ok kesintisiz. İlk altı kişi ayakta, kalan dört kişi oturuyor."
    },
    "Bağ kopuk": {
      "at": 600,
      "question": "Beşinci kişi ayakta olduğu hâlde neden altıncı adımda yeni katılan yok?",
      "description": "Perde beşinciyle altıncı arasındaki görüşü kapatıyor. Altıncı kutuda sıfır yazıyor. İlk beş kişi ayakta kaldı."
    }
  }
};
