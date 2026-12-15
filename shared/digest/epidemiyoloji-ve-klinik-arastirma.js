window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["epidemiyoloji-ve-klinik-arastirma"] = {
  "moments": {
    "Bir basit rastgele atama": {
      "at": 875,
      "question": "Ortadaki üçgen A’ya giderse son iki kişi farkı kapatır mı?",
      "description": "A’da dört, B’de üç üçgen var. Kalan üçgen A’ya, daire B’ye giderse üçgen sayıları beş ve üç olur. Ters yönde olsaydı iki grupta da dörder üçgen bulunurdu."
    },
    "Özelliğe göre dengeli atama": {
      "at": 875,
      "question": "Son iki kişinin yerini değiştirirsen üçgen sayıları değişir mi?",
      "description": "İki grupta da dört üçgen var. Ortada iki daire kaldı. Son iki kişiyi hangi sırayla dağıtırsan dağıt, gruplara birer daire daha düşecek."
    }
  },
  slug: "epidemiyoloji-ve-klinik-arastirma",
  predict: "Son iki kişi yerini almadan tahminini yaz. A ve B gruplarında sekizer kişi olduğunda üçgenlerin payı iki grupta da aynı mı olacak?",
  transfer: {
    prompt: "İki kasabada bir olayın sıklığı 1.000 kişide 2’den 1’e ve 100’den 50’ye düşüyor. İkisi için de “risk yarı yarıya azaldı” başlığı yeterli mi?",
    answer: "Oransal azalma iki kasabada da yüzde 50’dir. Aynı izlem süresinde mutlak farklar ise 1.000 kişide 1 ve 50 olaydır. Başlangıç riskini de yazmak, değişimin boyutunu gösterir."
  },
  title: "Epidemiyoloji ve Klinik Araştırma: Sayarak Bilmek",
  field: "İnsan Bedeni",
  level: "Lise–Lisans",
  minutes: 50,
  tagline:
    "Bir kurada gruplara sekizer kişi düştü. Şekilleri sayıp iki grubun hangi bakımdan farklı kaldığını bul. Tek bir takasın farkı nasıl kapattığını gör.",
  hook:
    "Sekiz kişilik iki grubun fotoğrafını görüyorsun. Birinde beş, ötekinde üç kişi üçgen rozeti takmış. Bu fark, kuranın adil yapılmadığını gösterir mi? Rozetleri katılımcılar daha gruplara ayrılmadan önce dağıttık.",
  bigIdea:
    "Bir kura, belli bir kişiyi belli bir gruba yerleştirmeyi zorlaştırır. Yine de tek bir çekilişte gruplar farklı görünebilir. Bir başlangıç özelliğini iki grupta dengelemek istiyorsan, o özelliği taşıyanlarla taşımayanları kendi içlerinde eşit paylaştırabilirsin. Bu düzenleme yalnızca izlediğin özelliği dengeler.",
  story: [
    "Bir grupta beş üçgen görünce hemen sonuçlara bakmak isteyebilirsin. Önce bir adım geriye git. Üçgen rozeti takanların bir özelliği varsa ve bu özellik daha sonra ölçeceğin sonucu etkiliyorsa, başlamadan önce grupların ne kadar benzediğini bilmen gerekir. Sonuç tablosunu okumak, grupların nasıl kurulduğunu anlamakla başlar. 1747’de James Lind, iskorbüt hastası on iki denizciyi aynı gemide ikişer kişilik gruplara ayırmıştı. Koşulları benzer tutmaya çalıştı. Kimin hangi gruba gireceğini ise kura belirlemedi.",
    "Yüz yıl sonra, 31 Ağustos 1854'te Londra'nın Soho semtinde kolera başladı ve ilk üç günde 127 kişi öldü. John Snow ölümleri haritaya işledi, vakaların Broad Street'teki su pompasının çevresinde toplandığını gösterdi; yakındaki bira fabrikasının, pompa suyu yerine bira içen işçileri hastalanmadı. Snow ayrıca kirli Thames suyu dağıtan Southwark and Vauxhall şirketinin abonelerinde kolera ölümlerinin, Lambeth şirketinin abonelerine göre 14 kat yüksek olduğunu buldu. Kimse suyu rastgele dağıtmamıştı, ama iki şirketin abonelerinin aynı sokaklarda karışık yaşaması ona bir doğal deney sağladı.",
    "1948'de Britanya Tıbbi Araştırma Konseyi'nin akciğer tüberkülozunda streptomisin denemesi yayımlandı; tıpta yayımlanmış ilk randomize kontrollü deneme kabul edilir ve modern tasarımı yazarlarından Austin Bradford Hill'e atfedilir. İki yıl sonra Richard Doll ile Hill, yirmi Londra hastanesindeki akciğer kanseri hastalarını kanser olmayan hastalarla karşılaştırdılar ve günde 25 ya da daha fazla sigara içenlerde riskin içmeyenlerin 50 katı olabileceğini yazdılar. Ekim 1951'de başlattıkları İngiliz Hekimler Çalışmasına 40 701 hekim yanıt verdi; 34 439 erkek hekimin 50 yıllık çözümlemesi (2004), sigarayı 30 yaşından önce bırakanlarda ek ölüm görmedi, 60 yaşında bırakanlarda ise yaklaşık 7 yıl kayıp buldu.",
    "Bu yöntemin karanlık bir tarihi de var ve kayıt açıktır. 20 Ağustos 1947'de Nürnberg'deki Hekimler Davası'nın kararı on ilke sıraladı; ilki, deneğin gönüllü onamının mutlak olarak zorunlu olduğudur. Dünya Tabipler Birliği Haziran 1964'te Helsinki Bildirgesi'ni kabul etti (son revizyon Ekim 2024). Buna karşın ABD Halk Sağlığı Servisi'nin Tuskegee çalışması 1932'den 1972'ye sürdü: frengisi olan 399 Afrikalı Amerikalı erkeğe hastalıkları söylenmedi ve 1947'de penisilin standart tedavi olduğu halde onlara verilmedi. Çalışma Peter Buxtun'un bilgileri basına ulaştırmasıyla 1972'de durduruldu; ardından 1974'te National Research Act, 1979'da Belmont Raporu geldi ve 1997'de ABD başkanı hayatta kalanlardan ve ailelerinden resmen özür diledi.",
  ],
  core: [
    {
      heading: "2×2 tablo: risk, göreli risk, olasılık oranı, NNT",
      body:
        "Bir grupta belirli bir sürede olay yaşayanların payı <strong>risktir</strong>: tedavide a/(a+b), kontrolde c/(c+d). İki riskin oranı <strong>göreli risk (RR)</strong>, farkı <strong>risk farkıdır (RF)</strong>. <strong>Odds</strong> ise olay yaşayanların yaşamayanlara oranıdır (risk %20 iken odds 0,25); iki oddsun oranına sayfa <strong>olasılık oranı (OR)</strong> der. Mutlak farkın tersi, bir olayı önlemek için kaç kişinin tedavi edilmesi gerektiğini söyler: <strong>NNT</strong> (fark zarar yönündeyse NNH), geleneksel olarak yukarı yuvarlanır. Sayfanın varsayılan yapay tablosunda (15/185, 30/170) riskler %7,5 ve %15,0, RR 0,500, RF −7,5 puan, OR 0,459, NNT 14. Aynı RR = 0,5, temel risk %40 iken NNT 5, %2 iken NNT 100 demektir: göreli sayı tek başına kazancı anlatmaz.",
      formula: "RR = [a/(a+b)] / [c/(c+d)] · OR = ad/bc · NNT = ⌈1/|RF|⌉",
      formulaNote: "OR ile RR arasında kesin bağıntı: RR = OR / (1 − r₀ + r₀·OR), r₀ kontrol riski. Olay seyrekken (r₀ küçük) OR ≈ RR; olay sıklaştıkça OR etkiyi 1'den daha uzağa iter.",
    },
    {
      heading: "Tasarım soruyu belirler: kesitsel, vaka-kontrol, kohort, RKÇ",
      body:
        "<strong>Kesitsel</strong> çalışma bir fotoğraftır: şu an kimde var? Yaygınlığı ölçer ama zaman sırasını kuramaz. <strong>Kohort</strong> maruziyeti önce ölçer, insanları ileriye doğru izler, risk ve RR hesaplar. <strong>Vaka-kontrol</strong> sonuçtan başlar: hastaları ve hasta olmayanları seçer, geçmişteki maruziyeti sorar. Kaç kontrol alınacağını araştırmacı seçtiği için tablodan risk hesaplanamaz; ama OR = (a/c)/(b/d) = ad/bc sütun toplamlarından bağımsızdır ve hayatta kalır. <strong>Randomize kontrollü çalışma (RKÇ)</strong> maruziyeti yazı-turayla dağıtır. <strong>Meta-analiz</strong> denemeleri ters varyansla ağırlıklandırıp birleştirir; ama yalnız olumlu çıkanlar yayımlanmışsa birleşik sonuç da yanlıdır.",
      formula: "ln RR<sub>birleşik</sub> = Σ wᵢ ln RRᵢ / Σ wᵢ, wᵢ = 1/SHᵢ²",
      formulaNote: "Sabit etkiler modeli: bütün denemeler aynı gerçek etkiyi ölçüyor sayılır. Heterojenlik Q ve I² = max(0, (Q − sd)/Q) ile ölçülür. Sayfadaki sekiz deneme yapay veridir.",
    },
    {
      heading: "Karıştırıcı ve standartlaştırma",
      body:
        "<strong>Karıştırıcı</strong>, hem maruziyetle hem sonuçla ilişkili olan ve aralarındaki yolun üzerinde durmayan üçüncü bir değişkendir (ör. yaş). Maruz kalanlar arasında karıştırıcının payı daha yüksekse, kaba karşılaştırma onun etkisini maruziyete yükler. Çare, karıştırıcının her düzeyinde ayrı bakmak (<strong>katmanlama</strong>) ve katman sonuçlarını ortak bir nüfusun ağırlıklarıyla birleştirmektir (<strong>standartlaştırma</strong>). Sayfadaki modelde risk r₀·k<sub>C</sub><sup>C</sup>·RR<sub>E</sub><sup>E</sup>'dir; kaba RR'nin kuramı, iki grubun karıştırıcı karışımlarının ağırlıklı ortalamasıdır. Gerçek bir örnek: 1986'daki böbrek taşı karşılaştırmasında A tedavisi her iki taş boyutunda daha başarılıyken birleşik veride B önde görünür (<strong>Simpson paradoksu</strong>), çünkü A çoğunlukla zor, büyük taşlara uygulanmıştır.",
      formula: "Kaba risk<sub>E</sub> = Σ<sub>C</sub> P(C | E)·risk(C, E) · RR<sub>std</sub> = Σ P(C)·risk(C,1) / Σ P(C)·risk(C,0)",
      formulaNote: "Katmanlama yalnız ölçülmüş karıştırıcıları düzeltir. Ölçülmemiş bir karıştırıcıya karşı tek genel çare atamayı rastgele yapmaktır.",
    },
    {
      heading: "Kura hangi farkları ortadan kaldırır?",
      body:
        "Sekiz üçgenin her birinin A’ya düşme olasılığı yarımsa A’da ortalama dört üçgen beklersin. Bunu binlerce kuranın ortalaması olarak oku. Tek bir kurada beş üçgen çıkabilir. Animasyonda aynı sonuca dönebilmen için tek bir çekilişin kaydını izliyorsun.<br><br><strong>Tabakalı atamada</strong> benzer özelliktekiler ayrı gruplarda ele alınır. Bu örnekte her tabakada sekiz kişi var. Kurayla dördünü A’ya, dördünü B’ye ayırırsan seçilen özelliği tam dengelersin. Ölçmediğin özellikler yine farklı kalabilir.<br><br>Sonraki adımda herkesi ilk atandığı grupta değerlendirmek, başlangıçtaki karşılaştırmayı korur. Buna <strong>tedavi niyetine göre analiz</strong> (ITT) denir. Protokole uyanları seçerek analiz yapmak (PP), ayrılan kişilerin özelliklerine bağlı olarak sonucu değiştirebilir. Atama gizlendiğinde sıradaki kişinin grubu önceden bilinmez. Körleme ise sonuçları değerlendirirken beklentinin etkisini azaltmaya yardımcı olur.",
      formula: "SS(U farkı) ≈ √(p(1 − p)·(1/n₁ + 1/n₀)) ∝ 1/√n",
      formulaNote: "p = 0,3, deneme başına 100 kişi (kol başına yaklaşık 50): yaklaşık 9,2 puan. Kişi sayısı dört katına çıkınca yarıya iner.",
    },
    {
      heading: "Güç, örneklem büyüklüğü ve anlamlılık süzgeci",
      body:
        "Bir deneme, gerçek bir farkı p &lt; α ile yakalama olasılığına göre planlanır: <strong>güç</strong>. İki oranı karşılaştırırken normal yaklaşımla grup başına gereken kişi sayısı aşağıdaki formüldür; farkın karesi paydada olduğu için etkiyi yarıya indirmek gereken n'yi yaklaşık dört katına çıkarır. Gücü düşük bir denemede yalnız şans eseri büyük çıkan tahminler anlamlılık eşiğini aşar; yayımlanan (anlamlı) sonuçların ortalaması bu yüzden gerçek etkiden büyüktür (<strong>abartma oranı</strong>, Tip M hatası) ve küçük bir kısmı yanlış yöndedir (Tip S). Benzer bir süzgeç alt grup avında çalışır: etkisiz bir tedavide m bağımsız alt grup denenirse en az bir \"bulgu\" olasılığı 1 − (1 − α)<sup>m</sup>'dir.",
      formula: "n = (z<sub>1−α/2</sub> + z<sub>1−β</sub>)²·[p₀(1−p₀) + p₁(1−p₁)] / (p₀ − p₁)²",
      formulaNote: "Yukarı yuvarlanır. Oranlar 0 ya da 1'e yakınken ve n küçükken normal yaklaşım zayıflar. %20 → %15, α = 0,05, güç %80: 902,62 → 903.",
    },
  ],
  lab: {
    intro:
      "<a href=\"#iz-atolyesi\">Bir üçgeni değiştir.</a> Ardından 04 · Randomizasyon ve körleme bölümüne geç. Tek bir kurada gördüğün farkı bin kuranın dağılımıyla karşılaştır. Aynı tohumu kullanınca aynı kaydı açarsın. Denemeler yapay verilerle çalışır. Yayımlanmış tarihsel örnekler ayrıca belirtilir. Buradaki sayılar kişisel sağlık kararlarında kullanılamaz.",
    experiments: [
      {
        title: "Vaka-kontrolde OR kıpırdamaz, risk uçar",
        predict:
          "Varsayılan tabloda OR 0,459. \"Tablo nereden geldi?\" menüsünü vaka-kontrole çevirip kontrol sayısını iki katına çıkarırsan OR değişir mi? Kohorta geri dönünce tedavi grubunun riski ne olur?",
        do:
          "01 sekmesinde \"Tablo nereden geldi?\" = \"Vaka-kontrol (sütun toplamları sabit)\" seç, sonra \"Sağ sütunu (b, d) iki katına çıkar\" düğmesine bas. Ardından menüyü \"Kohort ya da randomize deneme\"ye geri al.",
        observe:
          "Vaka-kontrol modunda risk, RF, RR ve NNT \"tanımsız\" yazar; kontrol sayısı 355'ten 710'a çıkar, OR 0,459'da kalır (aralığı 0,239 – 0,883'ten 0,243 – 0,869'a daralır). Kohorta dönünce tedavi riski %7,5'ten %3,9'a, kontrol riski %8,1'e düşer, NNT 24 olur.",
        explain:
          "OR = ad/bc; b ile d aynı sayıyla çarpılınca oran değişmez. Risk ise payda olarak satır toplamını kullanır ve kontrolleri kaç tane topladığın araştırmacının kararıdır, doğanın değil. Vaka-kontrol çalışmalarının yalnız OR vermesinin nedeni budur. Aralığın daralması, daha çok kontrolün kestirimi kesinleştirmesidir.",
      },
      {
        title: "Etkisi sıfır olan maruziyete iki kat risk",
        predict:
          "03 sekmesinin varsayılanında maruziyetin gerçek etkisi RR = 1,00, ama karıştırıcı C riski 4 katına çıkarıyor ve C'si olanların %70'i maruz, olmayanların %20'si. Kaba RR ne çıkar?",
        do:
          "03 sekmesinde \"Sahte ilişki\" ayarına bak (varsayılan). Sonra \"Gerçek etkiyi gizler\" düğmesine, en son \"Karıştırıcı yok (gerçek RR 0,5)\" düğmesine bas. Her seferinde kaba, katman ve standartlaştırılmış RR kartlarını karşılaştır.",
        observe:
          "Sahte ilişki: kaba RR 2,058 (kuram 1,937), C = 0 katmanında 0,970, C = 1 katmanında 1,056, standartlaştırılmış 1,032. Gerçek etkiyi gizler: gerçek RR 0,50 iken kaba RR 1,268 (kuram 1,188); tedavi koruyucu olduğu halde zararlı görünür. Karıştırıcı yok (gerçek RR yine 0,50, ama maruziyet artık C'den bağımsız: C taşıyanların da taşımayanların da %40'ı maruz): kaba RR 0,490, katmanlar 0,472 ve 0,483; kaba karşılaştırma gerçeği bulur.",
        explain:
          "Maruz kalanların %70,6'sı C taşırken maruz olmayanlarda bu pay %19,4; kaba karşılaştırma C'nin dört kat riskini maruziyete yükler. Katmanların içinde C sabit olduğundan karşılaştırma adil olur. Ölçülen ile kuram arasındaki fark (2,058 – 1,937) 20 000 kişilik nüfusun şans payıdır; \"Nüfus büyüklüğü\" = 100 000 seçince kaba RR 1,973'e yaklaşır.",
      },
      {
        title: "Kim tedaviyi seçerse ona göre yalan",
        predict:
          "04. bölümde gizli U özelliğinin oranı iki grupta farklı olabilir. Katılımcı sayısını 100’den 400’e çıkarırsan bu farkın dağılımı nasıl değişir? Her denemede sıfıra inmesini bekler misin?",
        do:
          "\"Tedaviyi kim alır?\" = \"Rastgele\" ile kartları oku; sonra \"Hekim seçer\" ve \"Gönüllü seçer\" seçeneklerini dene. Rastgeleye dönüp \"Deneme başına kişi\" kaydırıcısını 400'e çek. Alttaki ITT/PP bölümünde varsayılanı ve \"Eşit bırakma\" düğmesini karşılaştır.",
        observe:
          "Rastgele atamada farkın ortalaması −0,23 puan. Farkın büyüklüğü denemelerin %28,7’sinde 10 puanı geçiyor. Katılımcı sayısı 400’e çıkınca bu oran %2,9’a iniyor ve standart sapma 9,28 puandan 4,44 puana düşüyor. Seçimi hekime bıraktığında ortalama U farkı 25,22 puana çıkıyor. Modelde etki sıfır olduğu hâlde tahmin edilen zarar ortalama 4,76 puan. Son bölümde ITT ile PP’yi karşılaştır. Değerler −0,07 ve −2,19 puan. Eşit bırakmada PP 0,01 puana geliyor.",
        explain:
          "Rastgele atama U'yu ortalamada dengeler ama tek denemede dengelemez; dengesizlik 1/√n ile küçülür (n dört katında SS yarıya iner). Seçimle atamada denge ortalamada bile bozulur ve fark n büyüdükçe kaybolmaz: bu, endikasyon karıştırıcılığı ile sağlıklı kullanıcı etkisinin sayısal hâlidir. PP, bırakma riskle ilişkiliyse randomizasyonun kurduğu dengeyi geri alır.",
      },
      {
        title: "Küçük deneme, büyük ve yanlış masal",
        predict:
          "Gerçek etki kontrolde %20'den tedavide %15'e iniş. Formül %80 güç için grup başına kaç kişi istiyor? Grup başına yalnız 100 kişiyle yapılıp anlamlı çıkan denemeler etkiyi ortalama ne kadar büyük gösterir?",
        do:
          "05 sekmesinde varsayılan kartları oku (\"Grup başına kişi\" = 100). Sonra \"Küçük deneme (n = 50)\" ve \"Planlanan n\" düğmelerine bas. En altta \"Denenebilecek alt grup sayısı m\" kaydırıcısını 1, 20 ve 40'a getir.",
        observe:
          "n = 903 (formül 902,62), kuram gücü %80,02, benzetimde %81,3. n = 100: güç %14,3 (kuram %15,4), anlamlıların abartma oranı 2,64 kat (kuram 2,66), %0,7'si yanlış yönde. n = 50: 3,59 kat. Planlanan n: 1,12 kat. Alt gruplarda en az bir \"bulgu\" olasılığı (kuram): m = 1'de %5,0, m = 20'de %64,2 (4000 yapay çalışmada ölçülen %64,9), m = 40'ta %87,1.",
        explain:
          "Gerçek fark 5 puan, ama n = 100'de tahminin standart hatası yaklaşık 5,4 puan; ancak şansın büyüttüğü tahminler 1,96 SH eşiğini geçer. \"Anlamlı\" etiketi süzgeç işi görür ve geçenler abartılıdır. Güç yükseldikçe süzgeç neredeyse herkesi geçirir, abartma 1'e yaklaşır. Alt grup avında olasılık 1 − 0,95<sup>m</sup> ile hızla büyür.",
      },
    ],
  },
  wow: [
    {
      title: "Daha iyi tedavi, daha kötü toplam",
      body:
        "1986'da yayımlanan böbrek taşı karşılaştırmasında A tedavisi küçük taşlarda 81/87 (%93), büyük taşlarda 192/263 (%73) başarı gösterdi; B ise sırasıyla 234/270 (%87) ve 55/80 (%69). A her iki grupta önde. Ama toplamda A 273/350 (%78), B 289/350 (%83). Sırrı taş boyutu: A'nın hastalarının %75'i büyük taşlıydı, B'ninkilerin yalnız %23'ü. Bu bir yöntem örneğidir, tedavi önerisi değil.",
    },
    {
      title: "Yirmi kez bakınca bir kez yanılmak kesin mi?",
      body:
        "Etkisiz bir karşılaştırmada yanlış alarm olasılığını %5 kabul et. Yirmi bağımsız karşılaştırmanın hepsinde de gerçekte etki yoksa hiçbirinde yanlış alarm almama olasılığın 0,95²⁰, yaklaşık %36. En az bir kez yanılma olasılığın yaklaşık %64. Hangi soruyu sonuçlara bakmadan önce seçtiğini belirtmek bu yüzden önemli.",
    },
    {
      title: "Penisilin vardı, verilmedi",
      body:
        "Tuskegee çalışmasında 1947'de penisilin frenginin standart tedavisi olmuştu; buna rağmen çalışmadaki frengisi olan erkeklere verilmedi ve çalışma 1972'ye kadar sürdü. İnsan katılımcılı araştırmalar için kurallar yazacak bir kurul oluşturan 1974 National Research Act ile araştırma etiğinin ilkelerini koyan 1979 Belmont Raporu, bu çalışmanın ortaya çıkmasının ardından geldi.",
    },
  ],
  worked: {
    title: "Bir deneme tablosundan RR, güven aralığı ve NNT",
    prompt:
      "Kurgusal bir araştırmada iki grup aynı süre boyunca izleniyor. İlerleme kaydı tedavi grubunda 200 kişiden 15’inde, kontrol grubunda 200 kişiden 30’unda var. Riskleri ve risk farkını bul. Göreli riskin (RR) %95 güven aralığı etkisizlik değerini içeriyor mu? Bu örnekte bir ek olayı önlemek için gereken kişi sayısı (NNT) kaç? İlk bölümdeki tabloyla karşılaştır.",
    steps: [
      "Riskler: r₁ = 15/200 = 0,075 (%7,5), r₀ = 30/200 = 0,150 (%15,0). RR = 0,075/0,150 = 0,500; risk farkı RF = 0,075 − 0,150 = −0,075, yani −7,5 puan.",
      "Aralık log ölçekte kurulur: SH(ln RR) = √(1/a − 1/(a+b) + 1/c − 1/(c+d)) = √(1/15 − 1/200 + 1/30 − 1/200) = √(0,0667 − 0,0050 + 0,0333 − 0,0050) = √0,0900 = 0,300.",
      "ln 0,5 = −0,693; −0,693 ± 1,960 × 0,300 = −0,693 ± 0,588 → (−1,281; −0,105). Üstel alınca RR'nin %95 aralığı 0,278 – 0,900. Aralık log ölçekte simetrik olduğu için 0,500 doğrusal ölçekte ortada durmaz.",
      "RF'nin Wald aralığı: SH = √(0,075 × 0,925/200 + 0,150 × 0,850/200) = √0,000984 = 0,0314; −0,075 ± 1,960 × 0,0314 → −0,1365 ile −0,0135, yani −13,6 ile −1,4 puan.",
      "NNT = 1/0,075 = 13,33 → yukarı yuvarlanır: 14. Aralığı RF uçlarının tersidir: 1/0,1365 ≈ 7,3 ile 1/0,0135 ≈ 74,0.",
    ],
    result:
      "Aynı izlem süresinde olay oranı karşılaştırma grubunda 200’de 30, diğer grupta 200’de 15’tir. Göreli risk 0,50, mutlak fark 7,5 yüzde puanıdır. Bu örnekte 100 kişi başına yaklaşık 7–8 daha az olay demektir. Güven aralığı etkinin büyüklüğündeki belirsizliği gösterir. Başka bir toplulukta başlangıç riski değişirse aynı göreli fark farklı bir mutlak farka karşılık gelebilir.",
  },
  misconceptions: [
    {
      myth: "OR 0,375 çıktıysa tedavi riski %62,5 azaltıyordur.",
      truth:
        "Bu, olasılık oranını göreli risk gibi okumaktır. Kontrol riski %40 ve gerçek RR 0,5 iken OR = (0,2/0,8)/(0,4/0,6) = 0,375 olur: gerçek göreli azalma %50'dir. Olay sık oldukça OR 1'den RR'nin olduğundan daha uzağa düşer. 01 sekmesindeki \"Sık olay\" ayarında RR 2,000 iken OR 3,500'dür.",
    },
    {
      myth: "p-değeri çok küçükse etki hem gerçek hem büyüktür.",
      truth:
        "p-değeri, etki yokken bu kadar uç bir verinin ne sıklıkla görüleceğini söyler, etkinin büyüklüğünü söylemez. Çok büyük bir çalışmada önemsiz bir fark çok küçük p verir. Küçük bir çalışmada anlamlı çıkan etki ise çoğunlukla abartılıdır: 05 sekmesinde grup başına 100 kişiyle anlamlı çıkan denemeler etkiyi ortalama 2,64 kat büyük gösterir. Etki büyüklüğünü ve güven aralığını oku.",
    },
    {
      myth: "Randomizasyon iki kolu her denemede birebir eşit yapar.",
      truth:
        "Yalnız ortalamada eşit yapar. Tek bir denemede şans farkı kalır: deneme başına 100 kişiyle gizli bir etkenin kollar arasındaki farkı 1000 denemenin %28,7'sinde 10 puanı aşar. Randomizasyonun gücü bu farkların yansız olması ve n büyüdükçe 1/√n ile küçülmesidir; seçimle atamada fark n ne olursa olsun kalır.",
    },
    {
      myth: "Tedaviyi bırakanları çıkarırsak tedavinin asıl etkisini görürüz.",
      truth:
        "Bırakanlar rastgele bırakmıyorsa (ör. yüksek riskliler daha çok bırakıyorsa) kalanlar seçilmiş bir gruptur ve randomizasyonun kurduğu denge bozulur. 04 sekmesinin varsayılanında etkisiz bir tedavi protokole uygun çözümlemede riski 2,19 puan azaltıyor görünür; niyet-tedavi −0,07 puanla sıfırda kalır.",
    },
  ],
  glossary: [
    { term: "Göreli risk (RR)", definition: "Maruz kalan (ya da tedavi edilen) gruptaki riskin karşılaştırma grubundaki riske oranı; 1 etkisizlik demektir." },
    { term: "Olasılık oranı (OR)", definition: "İki grubun oddslarının oranı, ad/bc; kimi kitaplarda odds oranı. Klasik vaka-kontrol çalışmasının tablodan doğrudan verebildiği ilişki ölçüsüdür." },
    { term: "NNT / NNH", definition: "Bir olayı önlemek (NNT) ya da bir ek olaya yol açmak (NNH) için tedavi edilmesi gereken kişi sayısı; mutlak risk farkının tersi, yukarı yuvarlanır." },
    { term: "Yaygınlık ve sıklık", definition: "Yaygınlık bir anda hastalığı taşıyanların payıdır (fotoğraf); sıklık sağlıklıların birim zamanda hastalanma hızıdır (akış). Küçük değerlerde yaygınlık ≈ sıklık × süre." },
    { term: "Karıştırıcı", definition: "Hem maruziyetle hem sonuçla ilişkili olup aralarındaki nedensel yolun üzerinde bulunmayan ve ilişkiyi çarpıtan üçüncü değişken." },
    { term: "Randomize kontrollü çalışma (RKÇ)", definition: "Katılımcıların tedavi ve kontrol kollarına şansla atandığı, böylece ölçülmemiş farkların da ortalamada dengelendiği deneme." },
    { term: "Niyet-tedavi (ITT)", definition: "Katılımcıları tedaviyi alıp almadıklarına bakmaksızın atandıkları kolda çözümleyen yöntem; randomizasyonun dengesini korur." },
    { term: "Güç", definition: "Gerçek bir etki varken bir çalışmanın onu seçilen anlamlılık düzeyinde yakalama olasılığı, 1 − β." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Bu sayfadaki her yaklaşım üniversitede adı konmuş bir yönteme dönüşür. 2×2 tablo ve OR, biyoistatistik derslerinde <strong>lojistik regresyonun</strong> içine girer: OR'nin logaritması bir regresyon katsayısı olur ve birden çok karıştırıcı aynı anda düzeltilir. Katmanlama, epidemiyoloji derslerinde doğrudan ve dolaylı standartlaştırmaya, Mantel–Haenszel tahmincilerine ve eğilim puanı yöntemlerine genişler; karıştırıcı fikri, nedensel çıkarımın grafik modellerinde (yönlü çizgeler) kesin bir dile kavuşur.",
      "Klinik araştırma ve iyi klinik uygulama derslerinde deneme protokolü, ön kayıt, örneklem büyüklüğü hesabı, etik kurul onayı ve CONSORT raporlaması işlenir; sağkalım çözümlemesi (Kaplan–Meier eğrileri, orantılı tehlikeler modeli) olayın <em>olup olmadığına</em> değil <em>ne zaman</em> olduğuna bakar. Meta-analiz, rastgele etkiler modeli ve yayın yanlılığının huni grafikleriyle sınanmasıyla sürer. Bu sayfanın bilerek dışarıda bıraktığı GRADE ve Mantel–Haenszel oranları bu derslerin konusudur.",
    ],
    topics: ["Biyoistatistik", "Lojistik regresyon", "Sağkalım çözümlemesi", "Nedensel çıkarım", "Klinik araştırma yöntemleri", "Meta-analiz", "Araştırma etiği"],
  },
  quiz: [
    {
      question:
        "04 sekmesinde rastgele atamayla, deneme başına 100 kişiyken gizli etkenin iki kol arasındaki farkının standart sapması yaklaşık 9,3 puandır. Deneme başına kişi sayısı 400'e çıkarılırsa bu standart sapma yaklaşık ne olur?",
      options: ["Yaklaşık 2,3 puan", "Yaklaşık 4,6 puan", "Yaklaşık 9,3 puan; randomizasyon kişi sayısına bağlı değildir", "Sıfır olur"],
      answer: 1,
      explanation:
        "Şans dengesizliği √(p(1−p)(1/n₁ + 1/n₀)) ile ölçeklenir, yani 1/√n ile küçülür. n dört katına çıkınca SS yarıya iner: 9,21 → 4,59 (kuram). Sayfa 4,44 puan ölçer. Dengesizlik hiçbir sonlu n'de tam sıfır olmaz.",
    },
    {
      question:
        "Bir hastalığın yeni vaka sıklığı değişmiyor, ama yeni bir tedavi ölümleri azaltarak hastalığın ortalama süresini iki katına çıkarıyor. Yaygınlık küçükken yaygınlığa ne olur?",
      options: ["Yarıya iner, çünkü tedavi işe yarıyor", "Değişmez, çünkü yeni vaka sayısı aynı", "Yaklaşık iki katına çıkar", "Sıfıra iner"],
      answer: 2,
      explanation:
        "Dengede yeni vaka akışı çıkış akışına eşittir: I(1 − P) = P/D, buradan P = ID/(1 + ID) ≈ I × D. Süre iki katına çıkınca yaygınlık da yaklaşık iki katına çıkar. Yüksek yaygınlık her zaman kötü haber değildir; insanların hastalıkla daha uzun yaşadığını da gösterebilir.",
    },
    {
      question:
        "İki oranı karşılaştıran bir deneme %20'den %15'e inişi %80 güçle yakalamak için grup başına 903 kişi gerektiriyor. Beklenen etki yarıya inse (%20'den %17,5'e), gereken kişi sayısı yaklaşık nasıl değişir?",
      options: ["Yarıya iner", "Aynı kalır", "İki katına çıkar", "Yaklaşık dört katına çıkar"],
      answer: 3,
      explanation:
        "Formülde (p₀ − p₁)² paydadadır: farkı yarıya indirmek n'yi yaklaşık dört katına çıkarır (pay da biraz değiştiği için tam dört değil). Küçük etkileri güvenle görmek çok büyük denemeler ister; küçük denemelerde anlamlı çıkan küçük etkiler bu yüzden çoğunlukla abartılıdır.",
    },
  ],
  next: [
    {
      href: "hipotez-testi-ve-guven-araligi.html",
      title: "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      why: "Bu sayfanın kullandığı araçların temeli: örnekleme dağılımı, güven aralığının anlamı, p-değeri, hata türleri, güç ve Bonferroni düzeltmeli çoklu test.",
    },
    {
      href: "bayes-olasilik.html",
      title: "Bayes ve Koşullu Olasılık Laboratuvarı",
      why: "Burada yalnız anılan tanı ve tarama testlerinin isabeti: taban oranı, yanlış pozitifler ve Simpson paradoksunun ağırlıklı ortalaması.",
    },
    {
      href: "regresyon-ve-korelasyon.html",
      title: "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      why: "Karıştırıcıyı katmanlamak yerine modele koymak: gizli ortak neden, kısmi korelasyon ve müdahalenin korelasyonla nedenselliği nasıl ayırdığı.",
    },
    {
      href: "salgin-modelleri-sir.html",
      title: "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar",
      why: "Bulaşıcı hastalıklarda sıklık kendi kendini besler: R₀, salgın eğrisi, sürü bağışıklığı ve stokastik salgınlar.",
    },
  ],
  sources: [
    {
      title: "Medical Research Council · Streptomycin Treatment of Pulmonary Tuberculosis (1948)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2091872/",
      note: "Denemenin özgün raporu. Tedavi gruplarının rastgele sayılarla belirlenmesi ve atamanın kapalı zarflarla gizlenmesi (İngilizce).",
    },
    {
      title: "CONSORT 2025 · Rastgele atama ve denge",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11995452/",
      note: "Küçük örneklerde başlangıç farkları, tabakalara ayırma ve grupların büyüklüğünü dengeleme üzerine açıklamalar.",
    },
    {
      title: "Wikipedia: British Doctors Study",
      url: "https://en.wikipedia.org/wiki/British_Doctors_Study",
      note: "Ekim 1951, 40 701 hekim; 1954 ve 1956 raporları; 34 439 erkek hekimin 50 yıllık çözümlemesi ve bırakma yaşına göre kayıp yıllar. 1950 vaka-kontrol çalışması için \"Richard Doll\" maddesi.",
    },
    {
      title: "Wikipedia: Tuskegee Syphilis Study",
      url: "https://en.wikipedia.org/wiki/Tuskegee_Syphilis_Study",
      note: "1932–1972; 399 frengili ve 201 kontrol; 1947 penisilin; Peter Buxtun ve 1972; 1974 National Research Act, 1979 Belmont Raporu, 1997 özür.",
    },
    {
      title: "Dünya Tabipler Birliği · Helsinki Bildirgesi (2024)",
      url: "https://www.wma.net/policies-post/wma-declaration-of-helsinki/",
      note: "İnsan katılımcılarla yapılan tıbbi araştırmalarda aydınlatılmış onam, etik kurul incelemesi ve risk ile yararın değerlendirilmesi (İngilizce).",
    },
  ],
  revision: "Aralık 2026",
};
