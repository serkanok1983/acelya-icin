window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isletme-bilimi-ve-yonetim"] = {
  slug: "isletme-bilimi-ve-yonetim",
  predict: "İki dalı olasılıklarıyla tartınca ortalama sonuç kazanç mı kayıp mı gösterecek?",
  transfer: {
    prompt: "Bir tiyatroda salon kirası 6.000 lira. Her bilet 150 liraya satılıyor ve her seyirci için 30 lira gider var. Kırk bilet kirayı karşılar mı?",
    answer: "Kırk biletle kasaya 6.000 lira girer. Seyirci başına gideri düşünce her biletten kiraya 120 lira kalır. Bu iki gideri karşılamak için 50 bilet satman gerekir."
  },
  title: "İşletme Bilimi: Dört Model, Dört Soru",
  field: "Toplum ve Ekonomi",
  level: "Lise–Lisans",
  minutes: 40,
  tagline:
    "Kaç adette zarar biter, yarınki para bugün ne eder, kâr neden kasadaki para değildir, belirsizken hangi dal seçilir? Dört model, her biri kendi varsayımlarıyla: önce say, sonra formülle karşılaştır.",
  hook:
    "İki atölye düşün: ikisi de dönemde 1.200 adet satıyor, ikisi de 6.000 TL kazanıyor. Satışlar yüzde 10 düşünce biri kârının yüzde 30'unu yitiriyor, öbürünün kârı sıfırlanıyor. Bir başka defterde 2.500 TL kâr yazıyor, oysa işletme faaliyetlerinden kasaya giren para eksi 4.500 TL. Aynı görünen sayılar nasıl bu kadar farklı hikâyeler anlatır?",
  bigIdea:
    "İşletme bilimindeki her sayı bir modelin çıktısıdır: <strong>başabaş</strong>, <strong>net bugünkü değer</strong>, <strong>kâr</strong> ve <strong>beklenen değer</strong>, arkalarındaki varsayımlar (doğrusal maliyet, verilmiş bir iskonto oranı, kayıt kuralları, bilinen olasılıklar) kabul edildiği ölçüde anlam taşır.",
  story: [
    "İşletme biliminin en eski aracı bir defterdir. 1494'te Venedik'te basılan <em>Summa de arithmetica</em> adlı matematik kitabının bir bölümünde Fransisken rahip <strong>Luca Pacioli</strong>, Venedikli tüccarların zaten kullandığı <strong>çift taraflı kayıt</strong> yöntemini ilk kez basılı olarak anlattı: her işlem bir hesaba borç, bir hesaba alacak yazılır, iki sütunun toplamı daima eşit çıkar. Bugün her bilançonun dayandığı denklem, Varlıklar = Borçlar + Özkaynak, bu eşitliğin torunudur. Pacioli yöntemin mucidi değil, anlatıcısıydı; birkaç yıl sonra Milano'da Leonardo da Vinci ile aynı çevrede çalıştı ve 1509'da basılan <em>De divina proportione</em> kitabındaki çokyüzlüleri Leonardo çizdi.",
    "Büyük sabit maliyet sorusu demiryolu ve fabrika çağıyla öne çıktı. Ray döşendikten sonra tek bir yolcu daha taşımanın maliyeti çok küçüktü, ama rayın kendisi servet gerektiriyordu. 1911'de <strong>Frederick Taylor</strong>, <em>Bilimsel Yönetimin İlkeleri</em>'nde işi kronometreyle ölçüp 'en iyi tek yol'u bulmayı önerdi; 1916'da Fransız maden mühendisi <strong>Henri Fayol</strong> yöneticinin işini beş işleve ayırdı: planlama, örgütleme, yürütme, koordinasyon, denetim. Yüksek bir sabit maliyetin kaçıncı birimde karşılandığını gösteren başabaş grafiği de 20. yüzyılın ilk yarısında mühendislerin ve muhasebecilerin elinde biçimlendi; tek bir mucidi yoktur. Sayfanın ilk sekmesi o grafiğin kendisidir ve makineleşmenin hesabını iki düğmeyle gösterir: sabit maliyet 12.000 TL'den 54.000 TL'ye çıkıp birim değişken maliyet 55 TL'den 20 TL'ye inince 1.200 adetteki kâr aynı kalır (6.000 TL), başabaş ise 800 adetten 1.080 adede kayar.",
    "Sonra biri, makinenin başındaki insanı sordu. 1924–1932 arasında Chicago yakınındaki Western Electric'in Hawthorne fabrikasında önce ışık düzeyinin, sonra molaların ve çalışma düzeninin verime etkisi ölçüldü; araştırmanın sonraki aşamalarına Harvard'dan <strong>Elton Mayo</strong> katıldı. Yönetim kitaplarında anlatılan hikâye şudur: ışık artınca da azalınca da verim yükseldi, çünkü işçiler izlendiklerini biliyordu. 'Hawthorne etkisi' adı 1950'lerde kondu ve klasikleşti. Kanıt ise anlatıdan daha mütevazıdır: iktisatçılar Steven Levitt ve John List, kayıp sanılan özgün aydınlatma verilerini bulup yeniden inceledi (2011) ve anlatılan çarpıcı örüntünün verilerde olmadığını, olsa olsa zayıf izler bulunduğunu bildirdi. Soru yine de yerinde kaldı. 1943'te Abraham Maslow ihtiyaçlar hiyerarşisini önerdi, 1954'te Peter Drucker 'amaçlara göre yönetim' fikrini yazdı, 1960'ta Douglas McGregor yöneticilerin insana bakışını X ve Y diye ikiye ayırdı.",
    "İkinci Dünya Savaşı'ndan sonra yönetim yazınının ilgisi Japonya'ya da yöneldi. 1950'de Amerikalı istatistikçi <strong>W. Edwards Deming</strong> Japon mühendislere ve yöneticilere istatistiksel kalite kontrolünü anlattı; Toyota'da mühendis <strong>Taiichi Ohno</strong>, stok yerine akışa dayanan ve israfı (<em>muda</em>) azaltmayı amaçlayan Toyota Üretim Sistemi'nin baş mimarı sayılır. Taylor'ın kronometresinin yanına, işçinin sorun görünce hattı durdurabildiği bir ip (<em>andon</em>) gelmişti. 1979'da Harvard'dan <strong>Michael Porter</strong>, bir sektörün kârlılığını beş kuvvetle açıklamayı önerdi: rakipler, yeni girenler, ikame ürünler, tedarikçiler ve alıcılar. Bu adların hiçbiri bir öncekini çürütüp yerine geçmedi; hepsi aynı soruya farklı varsayımlarla bakan okullardır. Sayfanın altındaki 'Yönetim düşüncesi: okullar ve çekinceleri' paneli bunlardan beşini (bilimsel yönetim, yönetim süreci, insan ilişkileri, ihtiyaçlar hiyerarşisi, durumsallık yaklaşımı) kendisine yöneltilen eleştiriyle birlikte verir ve hiçbirini önermez. Üstteki dört sekme ise işin sayıya dökülebilen yanıdır: defterdeki kesin aritmetik ve o aritmetiğin dayandığı, her biri tartışılabilir varsayımlar.",
  ],
  core: [
    {
      heading: "Katkı payı ve başabaş",
      body:
        "Bir işletmenin iki tür gideri vardır: hiç satmasa da ödediği <strong>sabit maliyet</strong> (F) ve her birimle büyüyen <strong>değişken maliyet</strong> (birim başına v). Satılan her birim p kadar gelir getirir, v kadar maliyet götürür; aradaki fark <strong>katkı payı</strong>dır ve önce sabit maliyeti eritir. Kâr = (p − v)·Q − F ifadesini sıfıra eşitleyince <strong>başabaş miktarı</strong> çıkar. Sayfanın varsayılanında F = 30.000 TL, p = 70 TL, v = 40 TL: her birim 30 TL bırakır, 1.000 adette zarar biter. Hedef kâr, kapatılacak ikinci bir sabit maliyet gibi davranır: 12.000 TL kâr için (30.000 + 12.000)/30 = 1.400 adet gerekir. Birden çok ürün varsa p − v'nin yerini karmadaki oranlarla ağırlıklı ortalama katkı alır; sayfanın üç ürünlü karmasında bu 33 TL'dir ve başabaş 909,09 adede iner. Bunların hepsi dört varsayıma yaslanır: tek dönem, miktardan bağımsız fiyat, sabit birim değişken maliyet, üretilenin tamamının satılması.",
      formula: "Q* = F / (p − v)<br>Q<sub>hedef</sub> = (F + K) / (p − v)",
      formulaNote:
        "Birimler: F ve K TL, p − v TL/adet, sonuç adet. p ≤ v ise çözüm yoktur; sayfa o durumda 'Yok' yazar. Kesirli sonuçta (333,33 adet) zarar etmeyen ilk tam adet bir üsttekidir (334).",
    },
    {
      heading: "Faaliyet kaldıracı ve güvenlik payı",
      body:
        "Kâr fonksiyonu π(Q) = (p − v)·Q − F bir doğrudur; türevi dπ/dQ = p − v, yani her ek birim kâra tam bir katkı payı ekler. Yüzdelerle sorulduğunda iş değişir: satış yüzde 1 oynayınca kâr yüzde kaç oynar? Bu oran <strong>faaliyet kaldıracı derecesi</strong>dir (FKD): (dπ/π)/(dQ/Q) = (p − v)·Q/π. F yerine (p − v)·Q* yazarsan π = (p − v)·(Q − Q*) olur ve oran yalnız başabaşa uzaklığa bağlı kalır: FKD = Q/(Q − Q*). Varsayılanda 1.200/(1.200 − 1.000) = 6: satış yüzde 10 artınca kâr yüzde 60 artar, yüzde 10 düşünce yüzde 60 düşer. Aynı kesrin tersi <strong>güvenlik payı</strong>dır: satışın yüzde kaçı yitirilirse kâr sıfırlanır (burada 16,667 %). Sayfa FKD'yi formülden okumaz; iki satış düzeyindeki kârı hesaplayıp oranlar, sonra formülle yan yana koyar. Yüksek kaldıraç iyi ya da kötü değildir: aynı yapı kârı hızlı büyütür, düşüşte hızlı eritir. Hangisinin uygun olduğu satışın ne kadar öngörülebilir olduğuna bağlıdır ve model bunu söylemez.",
      formula: "FKD = (Δkâr / kâr) / (Δsatış / satış) = Q / (Q − Q*)<br>Güvenlik payı = (Q − Q*) / Q = 1 / FKD",
      formulaNote:
        "Birimsizdir. Q başabaşa yaklaşırken payda sıfıra gider, FKD sınırsız büyür; kâr tam sıfırken tanımsızdır. İki eşitlik de yalnız tek parça doğrusal modelde geçerlidir: sabit maliyet basamak yaparsa ölçüm formülden ayrılır.",
    },
    {
      heading: "Net bugünkü değer ve iç verim oranı",
      body:
        "Dönem başına r faiz kazandıran bir hesap varken, t dönem sonra gelecek 1 TL'nin bugünkü karşılığı 1/(1 + r)<sup>t</sup> TL'dir. Bir projenin bütün akışlarını bu yolla bugüne taşıyıp toplarsan <strong>net bugünkü değer</strong>i (NBD) bulursun; artı çıkması, yatırım r oranıyla borçlanılarak yapılsa bile dönem sonunda hesapta para kalacağı anlamına gelir. <strong>İç verim oranı</strong> (İVO), NBD'yi sıfır yapan r'dir. u = 1 + r yazınca denklem bir polinoma döner; köklerin sayısı da buradan gelir. Sayfanın 'İki İVO'lu akış' örneğinde (−1000, 2300, −1320) denklem u² − 2,3u + 1,32 = 0 olur; kökleri u = 1,1 ve u = 1,2, yani İVO hem 10 % hem 20 %'dir. 'İVO'suz akış'ta (−1000, 2000, −1100) diskriminant 4 − 4,4 &lt; 0 çıkar: gerçek kök yok. İVO bir oran, NBD bir tutardır; zamanlaması farklı iki projeyi farklı sıralayabilirler ve sıralamanın döndüğü <strong>kesişim oranı</strong>, iki akışın farkının İVO'sudur. Hangi r'nin kullanılacağı ise hesabın değil, hesabı yapanın yargısıdır.",
      formula: "NBD(r) = Σ CF<sub>t</sub> / (1 + r)<sup>t</sup><br>İVO: NBD(r) = 0",
      formulaNote:
        "CF<sub>t</sub> TL, r dönem başına oran (ondalık). Akışların işareti bir kez dönüyorsa r &gt; −1 bölgesinde tam bir kök vardır (Descartes'ın işaret kuralı); birden çok dönüyorsa kök sayısı en çok dönüş sayısı kadardır: birkaç kök çıkabilir ya da hiç çıkmayabilir. Model akışları kesin, r'yi tek ve sabit sayar.",
    },
    {
      heading: "Üç tablo, tek defter",
      body:
        "Çift taraflı kayıtta her işlem bir hesabı borçlandırır, bir hesabı aynı tutarla alacaklandırır; bu yüzden <strong>Varlıklar = Borçlar + Özkaynak</strong> eşitliği her kayıttan sonra kendiliğinden tutar. Gelir tablosu, bilanço ve nakit akış tablosu aynı kayıtların üç ayrı toplamıdır. Kâr ile nakdin ayrılması bundandır: veresiye satış kârı o an artırır, kasayı tahsilata kadar artırmaz; amortisman kârı azaltır ama kasadan para çıkarmaz. Sayfadaki örnek dönemde net kâr 2.500 TL'dir; amortismanı (4.000) geri ekleyip alacak artışını (15.000) ve stok artışını (6.000) düşer, ticari borç artışını (10.000) eklersen işletme faaliyetlerinden nakit −4.500 TL çıkar. Oranlar bu tabloların bölümleridir. <strong>DuPont özdeşliği</strong> özkaynak kârlılığını üç çarpana ayırır: 6,25 % × 0,4372 × 1,7767 = 4,854 %. Satışlar ve varlıklar sadeleştiği için bu bir özdeşliktir, neden–sonuç kuramı değil; hiçbir oranın da evrensel bir 'iyi' değeri yoktur.",
      formula: "İşletme nakdi = Net kâr + amortisman − Δalacak − Δstok + Δticari borç<br>Net kâr / Özkaynak = (Net kâr / Satışlar) × (Satışlar / Varlıklar) × (Varlıklar / Özkaynak)",
      formulaNote:
        "Tutarlar TL, oranlar birimsiz. Sayfa oranları dönem sonu değerleriyle hesaplar (ortalama bilanço değeri kullanan tanımlar da vardır); vergi, KDV ve stok değerleme yöntemleri modelde yoktur.",
    },
    {
      heading: "Belirsizlikte karar ve bilginin değeri",
      body:
        "Bir ürünü piyasaya sürersen talep yüksek çıkarsa H, düşük çıkarsa L kazanırsın; yüksek talep olasılığı p'dir. <strong>Beklenen parasal değer</strong> (BPD) bu sonuçların olasılık ağırlıklı ortalamasıdır: p·H + (1 − p)·L. Karar ağacı yapraklardan geriye doğru çözülür: şans düğümünde ortalama, karar düğümünde en büyük dal alınır. Bir test pazarı sonucu görünce olasılığı <strong>Bayes kuralı</strong>yla güncellersin; testin değeri de buradan çıkar: testle ulaşılan beklenen değer ile testsiz en iyi beklenen değerin farkı. Bu fark testin maliyetini aşıyorsa test dalı öne geçer; hiçbir test, talebi önceden kesin bilmenin değerinden (kusursuz bilginin beklenen değeri) fazlasını veremez. Bir testin değeri kararı değiştirebilmesindedir: sonucu ne olursa olsun aynı adım atılacaksa değeri sıfırdır. BPD, ölçütlerden yalnız biridir. Maksimin, maksimaks, minimaks pişmanlık ve eşit olasılık ölçütleri aynı kazanç tablosundan başka eylemler seçebilir; bunlar birbirinin düzeltilmiş hâli değil, farklı risk tutumlarının ifadesidir.",
      formula: "BPD = Σ olasılık × kazanç<br>P(yüksek | olumlu) = P(olumlu | yüksek)·p / P(olumlu)<br>p* = −L / (H − L)",
      formulaNote:
        "Kazançlar TL, olasılıklar birimsiz. p*, sürmek ile vazgeçmenin BPD'sinin eşitlendiği olasılıktır; varsayılanda 150/450 = 0,333333. Model olasılıkları ve kazançları bilinir sayar; gerçekte bunlar da tahmindir.",
    },
  ],
  lab: {
    intro:
      "<a href='#veresiye-atolyesi'>Kırtasiyenin veresiye satışını incele</a>. Kâr ile kasadaki paranın hangi gün artacağını tahmin edip iki günün kayıtlarıyla karşılaştırabilirsin. Laboratuvar dört sekmedir. <strong>01 · Başabaş ve kaldıraç</strong>: 'Sabit maliyet F', 'Birim değişken maliyet v', 'Birim satış fiyatı p', 'Kapasite', 'Planlanan satış Q₀', 'Hedef kâr' kaydırıcıları, 'Kaldıraç ölçümü: satıştaki değişim' menüsü ve dört hazır ayar düğmesi; grafiğin eksenleri sabittir (0–2.000 adet, 0–250.000 TL), yani eğimleri gözle karşılaştırabilirsin. <strong>02 · Paranın zaman değeri</strong>: 'İskonto oranı r (dönem başına)' kaydırıcısı, A ve B projeleri için yedi dönemlik nakit akışı kutuları ve altta eşit taksitli kredi hesabı. <strong>03 · Mali tablolar ve oranlar</strong>: 'Tutar (TL)' kutusu ve on iki işlem düğmesi; sayfa on bir kayıtlık örnek bir dönemle açılır. <strong>04 · Belirsizlik altında karar</strong>: olasılık ve kazanç kaydırıcıları, geri sarımla çözülmüş ağaç ve tohumlu Monte Carlo benzetimi. Her sekmede bir tablo aynı niceliği iki yoldan verir (sayarak ya da benzeterek ölçüm, sonra formül) ve farkı yazar; durum satırı sonucu cümleyle özetler. Hazır ayar düğmeleri kendi değerlerini yazar, o sekmenin kalan denetimlerini varsayılana döndürür (02 sekmesindekiler kredi kaydırıcılarına dokunmaz); <kbd>R</kbd> tuşu açık sekmeyi sıfırlar. Tutarlar öğretim değeridir: 'TL' yalnız bir birimdir, gerçek fiyat, güncel faiz ya da vergi oranı yoktur.",
    experiments: [
      {
        title: "Aynı kâr, farklı kırılganlık",
        predict:
          "İki yapı da 1.200 adette 6.000 TL kazanıyor: birinde sabit maliyet 12.000 TL ve birim değişken maliyet 55 TL, öbüründe 54.000 TL ve 20 TL. Satış yüzde 10 düşerse kârları aynı oranda mı azalır?",
        do: "01 sekmesinde 'Emek yoğun yapı' düğmesine bas; 'Başabaş miktarı (kuram)', 'Planlanan satışta kâr' ve 'Faaliyet kaldıracı derecesi (ölçülen)' kutularını oku. 'Kaldıraç ölçümü: satıştaki değişim' menüsünden −10 % seç, tablodaki 'Kârdaki değişim' satırına bak. 'Otomasyon yapısı'na bas (düğme menüyü +10 %'a döndürür), yeniden −10 % seç ve aynı yerleri oku. Son olarak 'Başabaşı sıfırla'ya bas, 'Planlanan satış Q₀'yu 1.400 adede getir ve durum satırını oku; ardından 'Kapasite aşılırsa' menüsünden 'Ek kapasite kiralanır'ı seç.",
        observe:
          "Emek yoğun yapı: başabaş 800 adet, kâr 6.000 TL, FKD 3; satış −10 % değişince kâr −30 % değişir, güvenlik payı 33,333 %. Otomasyon yapısı: başabaş 1.080 adet, kâr yine 6.000 TL, FKD 10; kâr −100 % değişir, güvenlik payı 10 %. Turuncu maliyet doğrusu otomasyonda daha yüksekten başlar, daha yatık gider. Buraya kadar 'Sayarak ölçüm' ile 'Kuram' farkı 0'dır. Q₀ = 1.400 adette istenen 10 % artış kapasiteye takılır, 7,14 %'te kalır (FKD 3,5). Ek kapasite seçilince satış 10 % artar ama kâr −48,33 % değişir: ölçülen kaldıraç −4,833, formül 3,5.",
        explain:
          "FKD = Q/(Q − Q*): emek yoğun yapıda 1.200/400 = 3, otomasyonda 1.200/120 = 10. Satış yüzde 10 düşünce 1.080 adede iner; bu, otomasyon yapısının tam başabaşıdır, kâr sıfırlanır. Aynı yapı yukarı yönde de hızlıdır: +10 %'ta kâr 100 % artar. Model hangisinin 'daha iyi' olduğunu söylemez, yalnız kârın satışa duyarlılığını ölçer. Son adımda 1.540 adet için 10.000 TL'lik ikinci kapasite bloğu gerekir; kâr 12.000 TL'den 6.200 TL'ye iner. Formül tek bir doğru parçası için yazılmıştır, basamağı bilmez.",
      },
      {
        title: "İVO ile NBD ayrı sıralarsa",
        predict:
          "A projesi parasını erken, B projesi geç geri veriyor; ikisinin de ilk yatırımı 1.000 TL. İç verim oranı yüksek olan proje, her iskonto oranında net bugünkü değeri de yüksek olan proje midir?",
        do: "02 sekmesinde 'Çizelgeyi sıfırla'ya bas (r = 5,0 %). Altı kutuyu oku; özellikle 'Sıralama'yı. 'İskonto oranı r' kaydırıcısını önce 7,0 %'a, sonra 7,5 %'a, sonra 10,0 %'a getir. Ardından 'İki İVO'lu akış' düğmesine bas ve r'yi 5,0 % ile 25,0 % arasında gezdir; son olarak 'İVO'suz akış'ı dene.",
        observe:
          "r = 5,0 %: NBD A 180,42 TL, NBD B 206,5 TL; İVO A 14,489 %, İVO B 11,791 %; kesişim oranı 7,167 %; Sıralama 'NBD: B · İVO: A'. r = 7,0 %'ta NBD hâlâ B'den yanadır (137,84'e karşı 139,75 TL); 7,5 %'ta A öne geçer (127,62'ye karşı 123,89 TL); 10,0 %'ta NBD A 78,82 TL, B 49,18 TL ve Sıralama 'NBD: A · İVO: A' olur. 'İki İVO'lu akış'ta İVO kutusu '10 % ve 20 %' yazar; NBD r = 15,0 %'te 1,89 TL, 5,0 %'te −6,8 TL, 25,0 %'te −4,8 TL'dir: eğri sıfırı iki kez keser. 'İVO'suz akış'ta kutu 'Bulunamadı' yazar; eğri hep sıfırın altındadır.",
        explain:
          "B'nin parası geç geldiği için iskonto arttıkça daha hızlı erir; iki NBD eğrisi 7,167 %'te kesişir ve sıralama orada döner. İVO ise r'ye bağlı değildir, o yüzden sıralaması hiç değişmez. Amaç toplam değeri büyütmekse ders kitapları birbirini dışlayan projelerde NBD sıralamasını esas alır; İVO ise başa baş finansman maliyetini gösterdiği için yaygın kullanılır. İşaret iki kez dönen akışta 'İVO iskontodan büyükse kabul et' kuralı tek başına yorumlanamaz: iki kök vardır ve NBD yalnız ikisinin arasında artıdır.",
      },
      {
        title: "Kâr kasadaki para değildir",
        predict:
          "Örnek dönemde işletme 2.500 TL net kâr etmiş. İşletme faaliyetlerinden kasaya giren para da artı mıdır? 15.000 TL'lik alacağı tahsil edersen kâr değişir mi?",
        do: "03 sekmesinde 'Örnek dönemi yükle'ye bas ve dört kutuyu oku. 'Tutar (TL)' kutusuna 15000 yazıp 'Alacak tahsil et'e bas. Sonra kutuya 5000 yaz, 'Satışın tahsili' menüsünü 'Veresiye'de, maliyet oranını 60 %'ta bırak ve 'Satış yap'a bas. Her adımda denetim tablosunun ilk satırındaki farka ve nakit akış tablosunun 'Dolaylı yöntem' bölümüne bak.",
        observe:
          "Başlangıçta varlıklar toplamı 91.500 TL = borçlar + özkaynak 91.500 TL; dönem net kârı 2.500 TL; işletme faaliyetlerinden nakit −4.500 TL. Tahsilattan sonra işletme nakdi 10.500 TL'ye çıkar, kasa 34.500,00'dan 49.500,00'a yükselir; net kâr 2.500 TL'de, varlıklar 91.500 TL'de kalır. Veresiye satıştan sonra net kâr 4.500 TL, varlıklar 93.500 TL olur; işletme nakdi 10.500 TL'de kalır. Varlıklar ile kaynakların farkı her adımda 0 TL'dir.",
        explain:
          "Tahsilat bir varlığı (alacak) başka bir varlığa (kasa) çevirir: gelir zaten satış anında yazılmıştı, o yüzden kâr kıpırdamaz. Veresiye satış ise alacağı 5.000 TL artırır, stoku 3.000 TL azaltır; aradaki 2.000 TL kâra ve özkaynağa eklenir, kasaya tek kuruş girmez. Başlangıçtaki 7.000 TL'lik ayrım da aynı kalemlerden gelir: 2.500 + 4.000 − 15.000 − 6.000 + 10.000 = −4.500 TL. Bu, işletmenin 'iyi' ya da 'kötü' olduğunu söylemez; yalnız kâr ile nakdin farklı soruların cevabı olduğunu gösterir. Model tek dönemdir, açılış bilançosu sıfırdır ve vergi yoktur.",
      },
      {
        title: "Bilginin fiyatı",
        predict:
          "Varsayılanda test pazarı 20 TL tutuyor ve geri sarım 'Test pazarı yap' diyor. Test kaç TL olduğunda beklenen değere göre artık yapılmaya değmez? Sonucu yazı tura kadar bilgisiz bir test bedava olsa değeri ne olur?",
        do: "04 sekmesinde 'Ağacı sıfırla'ya bas; dört kutuyu oku. 'Test pazarının maliyeti' kaydırıcısını 53, 54 ve 55 TL'ye getirip 'Beklenen parasal değere göre ilk adım' kutusunu izle. 54 TL'deyken ağaçtaki dalların etiketine de bak. Sonra 'Kusursuz test', ardından 'Bilgi vermeyen test' düğmelerine bas (ikisi de maliyeti 20 TL'ye, öbür denetimleri varsayılana döndürür). Son olarak 'Ağacı sıfırla'ya bas, 'Benzetim | Kuram' tablosunun ilk satırını oku, bir kez 'Yeni tohum'a bas ve yeniden oku; en alttaki ölçüt tablosunun durum satırıyla bitir.",
        observe:
          "Varsayılan: ilk adım 'Test pazarı yap', BPD 64 TL; kusursuz bilginin değeri 90 TL, test bilgisinin değeri 54 TL. 53 TL'de hâlâ test (31 TL); 54 TL'de kutu 'Doğrudan piyasaya sür = Test pazarı yap' yazar (30 TL), ağaçta iki dal da 'eşit değerde' diye işaretlenir; 55 TL'de test dalı 'budandı' olur. 'Kusursuz test': test bilgisi 90 TL, BPD 100 TL. 'Bilgi vermeyen test': değer 0 TL, ilk adım 'Doğrudan piyasaya sür'. Benzetim 2026 tohumuyla 64,12 ± 1,632 TL, 2027 ile 61,78 ± 1,616 TL verir (kuram 64 TL). Ölçütler: maksimin 'Vazgeç', maksimaks 'Doğrudan piyasaya sür', öbür üçü 'Test et, sonuca uy'.",
        explain:
          "Testin eşik fiyatı, test bilgisinin beklenen değeridir: 54 TL. Tam eşikte iki dal da bu ölçüte göre en iyidir. Kusursuz test bile talebi önceden bilmenin değerini (90 TL) aşamaz. Bilgi vermeyen test olasılığı 0,40'ta bırakır, kararı değiştirmez; değeri sıfırdır. BPD'si en yüksek politika, zarar olasılığı en düşük olan da değildir: test politikasında denemelerin yüzde 66'sı eksiyle biter (çoğu yalnız 20 TL'lik test bedeli), doğrudan sürmede yüzde 60'ı. Beş ölçütün üç ayrı eylem seçmesi bundandır: sonuç risk tutumuna bağlıdır, sayfa ölçütleri sıralamaz.",
      },
    ],
  },
  wow: [
    {
      title: "Maslow hiç piramit çizmedi",
      body:
        "Abraham Maslow ihtiyaçlar hiyerarşisini 1943'te bir psikoloji dergisindeki makalesinde önerdi; ne o makalede ne de sonraki kitaplarında bir piramit vardır. Yönetim tarihçileri Bridgman, Cummings ve Ballard 2019'da şeklin izini sürdü: üçgen, 1960 dolaylarında yönetim danışmanlığı yazınında ortaya çıkmış ve ders kitaplarına oradan girmişti. Maslow ayrıca basamakların katı bir sırayla tırmanıldığını da söylemez; bir ihtiyacın yüzde yüz doymadan bir sonrakinin belirebildiğini yazar. Sayfanın altındaki 'İhtiyaçlar hiyerarşisi · Maslow, 1943' kartını okurken aklında olsun.",
    },
    {
      title: "Bir projenin iki ayrı 'getirisi' olabilir",
      body:
        "Bugün 1.000 TL öde, bir dönem sonra 2.300 TL al, iki dönem sonra 1.320 TL daha öde. Bu akışın iç verim oranı hem yüzde 10 hem yüzde 20'dir; ikisi de denklemi tam sağlar: −1.000 + 2.300/1,1 − 1.320/1,21 = 0 ve −1.000 + 2.300/1,2 − 1.320/1,44 = 0. Net bugünkü değer yalnız bu iki oranın arasında artıdır. Akışın işareti iki kez döndüğü için denklem ikinci dereceden bir polinomdur ve iki kökü vardır; 'bu projenin getirisi yüzde kaç' sorusunun tek cevabı yoktur.",
    },
    {
      title: "Aynı taksit, bambaşka iki ödeme",
      body:
        "02 sekmesinin altındaki kredi hesabını aç: 10.000 TL anapara, dönem başına 1,5 % faiz, 12 eşit taksit. Her taksit 916,80 TL'dir, ama ilkinin 150,00 TL'si faiz, 766,80 TL'si anaparadır; sonuncusunda faiz 13,55 TL'ye iner, anapara 903,25 TL'ye çıkar. Faiz her dönem kalan borç üzerinden işlediği için taksitin içi dönemden döneme değişir. 'Taksit sayısı n'yi 60'a çek: taksit 253,93 TL'ye düşer, toplam faiz ise 1.001,60 TL'den 5.236,06 TL'ye çıkar. Sayfa taksiti iki yoldan bulur (son bakiyeyi sıfırlayan tutarı arayarak ve formülle) ve aradaki farkı 0 TL yazar.",
    },
  ],
  worked: {
    title: "Test pazarı kaç TL eder?",
    prompt:
      "Bir ürün piyasaya sürülürse talep yüksek çıktığında 300 TL kazandırıyor, düşük çıktığında 150 TL kaybettiriyor; yüksek talep olasılığı p = 0,40. Bir test pazarı, talep yüksekken 0,85 olasılıkla, talep düşükken 0,20 olasılıkla olumlu sonuç veriyor ve 20 TL tutuyor. Beklenen parasal değere göre ilk adım ne olur, bu test için en çok kaç TL ödenir? (04 sekmesinin varsayılan değerleri; her ara sonucu ağaçta görebilirsin.)",
    steps: [
      "Testsiz karar: sürmenin beklenen değeri 0,40 × 300 TL + 0,60 × (−150 TL) = 120 − 90 = 30 TL; vazgeçmek 0 TL. Bilgisiz en iyi beklenen değer 30 TL'dir.",
      "Testin olumlu çıkma olasılığı (toplam olasılık): P(olumlu) = 0,85 × 0,40 + 0,20 × 0,60 = 0,34 + 0,12 = 0,46; P(olumsuz) = 0,54. Bayes kuralıyla güncelle: P(yüksek | olumlu) = 0,34/0,46 = 0,7391. P(yüksek | olumsuz) = (0,15 × 0,40)/0,54 = 0,06/0,54 = 0,1111.",
      "Her sonuçtan sonra en iyi adım: olumluysa sürmenin beklenen değeri (0,34 × 300 − 0,12 × 150)/0,46 = 84/0,46 = 182,61 TL'dir; sıfırdan büyük, sürülür. (Yuvarlanmış 0,7391 ve 0,2609 ile hesaplarsan 182,60 bulursun; fark yuvarlamadandır.) Olumsuzsa (0,06 × 300 − 0,48 × 150)/0,54 = −54/0,54 = −100 TL eder; vazgeçmek (0 TL) daha yüksektir.",
      "Geri sar: test dalının maliyet öncesi değeri 0,46 × 182,61 TL + 0,54 × 0 TL = 84 TL (kestirme: 0,34 × 300 − 0,12 × 150 = 84). Maliyet düşülünce 84 − 20 = 64 TL; doğrudan sürmenin 30 TL'sinden büyük.",
      "Bilginin değeri: test bilgisinin beklenen değeri 84 − 30 = 54 TL. Talebi önceden kesin bilen biri yüksekse sürer, düşükse vazgeçerdi: 0,40 × 300 + 0,60 × 0 = 120 TL; kusursuz bilginin beklenen değeri 120 − 30 = 90 TL.",
    ],
    result:
      "Modelde doğrudan piyasaya çıkmanın beklenen getirisi 30 TL’dir. Testin sağladığı bilgiyle, bedel ödenmeden önce bu değer 84 TL olur. Dolayısıyla test için eşik 54 TL’dir. Verilen 20 TL bedelle geriye 64 TL kalır. Bu ortalama, tek bir ürünün ne kadar getireceğini garanti etmez.",
  },
  misconceptions: [
    {
      myth: "İç verim oranı yüksek olan proje her zaman daha değerlidir.",
      truth:
        "İVO bir oran, NBD bir tutardır. Sayfanın varsayılan projelerinde A'nın İVO'su 14,489 %, B'ninki 11,791 %'tir; yine de r = 5,0 %'te B'nin NBD'si daha yüksektir (206,5'e karşı 180,42 TL). Sıralama 7,167 %'lik kesişim oranının altında B'den, üstünde A'dan yanadır. İşaret birden çok kez dönen akışlarda tek bir İVO bile olmayabilir.",
    },
    {
      myth: "Kâr eden işletmenin kasası da dolar.",
      truth:
        "Kâr, satış yapıldığında ve gider doğduğunda yazılır; nakit, para el değiştirdiğinde. Örnek dönemde net kâr 2.500 TL iken işletme faaliyetlerinden nakit −4.500 TL'dir: satışların 15.000 TL'si henüz tahsil edilmemiş, 6.000 TL stokta bekliyor. Tersi de olur: amortisman kârı azaltır ama kasadan para çıkarmaz.",
    },
    {
      myth: "Her oranın bir ideal değeri vardır; örneğin cari oran 2 olmalıdır.",
      truth:
        "Oranlar birer bölümdür; hangi değerin uygun olduğu sektöre, iş modeline ve döneme göre değişir. Anlamlı karşılaştırma benzer işletmelerle ve aynı işletmenin geçmişiyle yapılır. Sayfadaki örnek dönemin cari oranı 5,55'tir; bu sayı tek başına ne iyi ne kötüdür, üstelik burada paydada yalnız ticari borç vardır. Oranlar amortisman yöntemi gibi muhasebe tercihlerinden de etkilenir.",
    },
    {
      myth: "Beklenen değeri en yüksek seçenek, doğru karardır.",
      truth:
        "Beklenen parasal değer, aynı kararı çok kez verebilen ve tek bir kaybı kaldırabilen biri için doğal bir ölçüttür; tek doğru ölçüt değildir. Varsayılan ağaçta maksimin 'Vazgeç'i, maksimaks 'Doğrudan piyasaya sür'ü, minimaks pişmanlık, eşit olasılık ve BPD 'Test et, sonuca uy'u seçer. Bunlar yanlış ve doğru cevaplar değil, farklı risk tutumlarıdır.",
    },
  ],
  glossary: [
    { term: "Katkı payı", definition: "Birim fiyat ile birim değişken maliyet arasındaki fark (p − v); önce sabit maliyeti kapatır, sonra kâra döner." },
    { term: "Başabaş noktası", definition: "Toplam gelirin toplam maliyete eşitlendiği, kârın sıfır olduğu satış miktarı: Q* = F/(p − v)." },
    { term: "Faaliyet kaldıracı derecesi (FKD)", definition: "Satıştaki yüzde değişimin kârda kaç kat yüzde değişim yarattığını söyleyen oran; doğrusal modelde katkı/kâr = Q/(Q − Q*)." },
    { term: "Net bugünkü değer (NBD)", definition: "Bir projenin bütün nakit akışlarının, seçilen iskonto oranıyla bugüne indirgenmiş toplamı." },
    { term: "İç verim oranı (İVO)", definition: "Net bugünkü değeri sıfır yapan iskonto oranı; akışa göre bir tane, birkaç tane olabilir ya da hiç olmayabilir." },
    { term: "Çift taraflı kayıt", definition: "Her işlemin bir hesaba borç, bir hesaba eşit tutarda alacak yazıldığı yöntem; Varlıklar = Borçlar + Özkaynak eşitliğini her an korur." },
    { term: "DuPont özdeşliği", definition: "Özkaynak kârlılığının net kâr marjı, varlık devir hızı ve özkaynak çarpanının çarpımı olarak yazılması." },
    { term: "Beklenen parasal değer (BPD)", definition: "Bir eylemin olası kazançlarının olasılıklarıyla ağırlıklandırılmış ortalaması." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Dört sekme, işletme ve endüstri mühendisliği programlarının ilk iki yılındaki dört dersin giriş haftalarıdır. Başabaş sekmesi <strong>Yönetim Muhasebesi</strong>nde maliyet–hacim–kâr analizi adıyla okutulur; oradan basamaklı maliyetlere, ürün karmasına ve belirsiz talebe genişler. <strong>Mikroiktisat</strong> modelin bir varsayımını kırar: fiyat miktara bağlıdır, P(Q). Gelir R(Q) = P(Q)·Q bir eğri olur ve kâr, 'marjinal gelir = marjinal maliyet' (R′ = C′) noktasında en büyük değerini alır; sayfadaki doğrular bu eğrilerin dar bir aralıktaki doğrusal yaklaşımıdır. Paranın zaman değeri <strong>Finansal Yönetim</strong> (Kurumsal Finans) dersinin omurgasıdır: orada iskonto oranının nereden geldiği, yani riskin nasıl fiyatlandığı ayrı bir konudur ve bu sayfanın modelinin dışındadır.",
      "Mali tablolar sekmesi <strong>Finansal Muhasebe</strong>ye açılır: tahakkuk esası, stok değerleme yöntemleri, amortisman yöntemleri ve muhasebe standartları, sayfanın tek dönemlik vergisiz defterinin bıraktığı yerden başlar. Karar ağacı <strong>Karar Analizi</strong> ve <strong>Yöneylem Araştırması</strong> derslerinin konusudur; fayda fonksiyonu, riskten kaçınma ve çok aşamalı ağaçlar orada gelir. Bayes kuralı ve Monte Carlo için <strong>Olasılık ve İstatistik</strong>, Hawthorne ile Maslow tartışmaları için <strong>Örgütsel Davranış</strong> dersi beklenir. Hepsinin ortak yöntemi aynıdır: kararı sayıya dök, varsayımlarını açıkça yaz, sonra gerçek verilerle sına. Hawthorne'un hikâyesi bu son adımın neden vazgeçilmez olduğunu gösterir.",
    ],
    topics: ["Maliyet–hacim–kâr analizi", "Marjinal gelir, marjinal maliyet ve kâr maksimizasyonu", "Paranın zaman değeri, NBD ve İVO", "Finansal tablolar ve oran analizi", "Karar ağaçları ve bilginin değeri", "Fayda kuramı ve risk tutumu", "Örgütsel davranış"],
  },
  quiz: [
    {
      question: "Doğrusal maliyet–hacim–kâr modelinde bir işletme başabaşının yüzde 25 üstünde satıyor (Q = 1,25·Q*). Satış yüzde kaç düşerse kâr sıfırlanır ve faaliyet kaldıracı derecesi kaçtır?",
      options: ["Yüzde 25 düşerse; FKD = 4", "Yüzde 20 düşerse; FKD = 5", "Yüzde 20 düşerse; FKD = 4", "Yüzde 25 düşerse; FKD = 5"],
      answer: 1,
      explanation: "Güvenlik payı (Q − Q*)/Q = 0,25/1,25 = 0,20; yani satış yüzde 20 düşünce başabaşa inilir. FKD bunun tersidir: 1/0,20 = 5. Yüzde 25, farkı Q yerine Q*'a bölen yanlış hesaptır. Sayfada 'Planlanan satış Q₀'yu 1.250 adede getirip sınayabilirsin: FKD 5, güvenlik payı 20 %.",
    },
    {
      question: "Sayfanın varsayılan projelerinde kesişim oranı 7,167 %'tir. İskonto oranı 5,0 %'ten 10,0 %'a çıkarılırsa iki sıralamaya ne olur?",
      options: ["İkisi de B'den A'ya döner", "İVO sıralaması döner, NBD sıralaması aynı kalır", "Hiçbiri değişmez; kesişim oranı yalnız grafikte görünür", "NBD sıralaması B'den A'ya döner, İVO sıralaması değişmez"],
      answer: 3,
      explanation: "İVO, akışların kendisinden hesaplanır ve seçilen r'ye bağlı değildir: A (14,489 %) her r'de B'nin (11,791 %) önündedir. NBD ise r ile değişir; parası geç gelen B iskonto arttıkça daha hızlı değer yitirir ve 7,167 %'in üstünde A'nın gerisine düşer (10,0 %'ta 78,82'ye karşı 49,18 TL).",
    },
    {
      question: "Örnek dönemin sonunda işletme 30.000 TL daha kredi alıyor ('Kredi al'). Kayıt anında özkaynak kârlılığı ve DuPont çarpanları nasıl değişir?",
      options: ["Özkaynak kârlılığı yükselir, çünkü kaldıraç artmıştır", "Özkaynak kârlılığı düşer, çünkü borç artmıştır", "Özkaynak kârlılığı değişmez; özkaynak çarpanı büyür, varlık devir hızı aynı oranda küçülür", "Üç çarpan da aynı kalır, çünkü kredi kârı etkilemez"],
      answer: 2,
      explanation: "Kredi kasayı ve borcu 30.000 TL artırır; net kâr (2.500 TL) ve özkaynak (51.500 TL) aynı kalır, oran 4,854 %'te durur. Varlıklar 121.500 TL'ye çıktığı için özkaynak çarpanı 1,7767'den 2,3592'ye büyür, varlık devir hızı 0,4372'den 0,3292'ye iner; çarpım değişmez. DuPont bir özdeşliktir: çarpanların oynaması kendi başına bir neden–sonuç açıklaması değildir. Kredinin faizi ve o parayla ne yapıldığı sonraki kayıtların konusudur.",
    },
  ],
  next: [
    { href: "mikro-ekonomi-ve-uretim-faktorleri.html", title: "Mikro Ekonomi: Piyasa Dengesi, Tüketici ve Firma", why: "Fiyat miktara bağlı olunca doğrular eğriye döner: arz–talep dengesi, vergi ve refah kaybı; firma sekmesinde marjinal maliyetin ortalama maliyeti en düşük noktasında kesişi ve P = MC kuralı." },
    { href: "yoneylem-arastirmasi.html", title: "Yöneylem Araştırması: Doğrusal Programlama, Simpleks ve Kritik Yol", why: "Ürün karması sabit oranla verilmek yerine kısıtlar altında seçilirse: en kârlı karma uygun bölgenin köşelerinde aranır; kritik yol ve PERT sekmesi proje süresindeki belirsizliği ele alır." },
    { href: "bayes-olasilik.html", title: "Bayes ve Koşullu Olasılık Laboratuvarı", why: "Test pazarının olumlu çıkması ile bir tıbbi testin pozitif çıkması aynı hesaptır: önsel olasılığı ve kanıtın gücünü kaydırıcılarla değiştirip güncellenen olasılığı izle." },
    { href: "uretim-planlama-ve-endustri-muhendisligi.html", title: "Üretim Planlama: Stok, Kalite ve Akış", why: "Sipariş miktarı, kontrol grafikleri ve darboğaz deneyleri: bu sayfada tek sayı olarak verilen birim maliyetin ve kapasitenin arkasındaki üretim kararları." },
  ],
  sources: [
    { title: "OpenStax · Principles of Accounting, Volume 2: Managerial Accounting, 3.2", url: "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars", note: "Başabaş noktasının adet ve tutar olarak hesabı, hedef kâr için gereken satış; bir önceki alt bölüm (3.1) katkı payını tanımlar (İngilizce, açık ders kitabı)." },
    { title: "OpenStax · Principles of Management, 3. bölüm özeti", url: "https://openstax.org/books/principles-management/pages/3-summary-of-learning-outcomes", note: "Yönetim düşüncesinin tarihçesi. 3.4'te Taylor'ın bilimsel yönetiminin, 3.6'da Mayo ve insan ilişkileri hareketinin özeti (İngilizce)." },
    { title: "Wikipedia · Internal rate of return", url: "https://en.wikipedia.org/wiki/Internal_rate_of_return", note: "İç verim oranının tanımı, birden çok kök durumu ve NBD ile sıralama çatışması." },
    { title: "Wikipedia · Hawthorne effect", url: "https://en.wikipedia.org/wiki/Hawthorne_effect", note: "1924–1932 çalışmaları, Mayo'nun yorumu, terimin 1950'lerde ortaya çıkışı ve Levitt–List (2011) yeniden incelemesi: anlatı ve kanıt yan yana." },
  ],
  revision: "Aralık 2026",
};
