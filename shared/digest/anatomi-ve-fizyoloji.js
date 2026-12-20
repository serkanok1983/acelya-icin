window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["anatomi-ve-fizyoloji"] = {
  "slug": "anatomi-ve-fizyoloji",
  "title": "Beden Bir Düzenek: Kaldıraç, Soluk ve Göz",
  "field": "İnsan Bedeni",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir dakikada aynı miktarda hava alındığında akciğerlerin uçlarına aynı miktar ulaşır mı? Altı litreyi soluklara paylaştır.",
  "hook": "Bir dakikada aynı miktarda hava alındığında akciğerlerin uçlarına aynı miktar ulaşır mı? Bir çizimde on geniş soluk, diğerinde yirmi küçük soluk var. İki çizimin altındaki sayaç da altı litre gösteriyor. Oysa havanın bir kısmı gaz alışverişinin olmadığı iletim yollarında kalır. İki çizimde bu kısmı nasıl hesaplarsın?",
  "predict": "Soluk alırken kubbe ne kadar alçalır, akciğer sınırları nerede en çok genişler?",
  "transfer": {
    "prompt": "İletim yollarının hacmini çizimde sıfıra indirirsen iki durumun farkına ne olur?",
    "answer": "Her solukta çıkarılan pay sıfırdır. Bu varsayımsal sınırda altı litrenin tamamı her iki çizimde de alveollere ulaşır. Gerçek bir solunum yolunun hacmi vardır."
  },
  "bigIdea": "Gaz alışverişi akciğerlerin uçlarındaki küçük hava keselerinde, yani alveollerde gerçekleşir. Ağızdan giren taze havanın bir bölümü ise onları besleyen yollarda kalır. Bu yüzden girişteki hacimle alveollere ulaşan taze hava hacmi farklıdır.",
  "story": [
    "Giovanni Alfonso Borelli 31 Aralık 1679'da Roma'da öldüğünde büyük kitabı henüz basılmamıştı. <em>De Motu Animalium</em> (Hayvanların Hareketi Üzerine) birinci cildi birkaç ay sonra, 1680'de; akciğerleri ve kalbi ele alan ikinci cildi 1681'de çıktı. Borelli yürümeyi, koşmayı, yüzmeyi, sıçramayı ve uçmayı mekaniğin diliyle çözümledi ve bugün hâlâ şaşırtan bir sonuca vardı: kas düzeneğinin kaldıraçları kuvveti değil hareketi büyütür; bu yüzden kaslar karşılarındaki dirençten çok daha büyük kuvvetler üretmek zorundadır. Bu yüzden sık sık <strong>biyomekaniğin babası</strong> diye anılır; Amerikan Biyomekanik Derneği'nin en yüksek araştırma ödülü onun adını taşır.",
    "Kasın kendisi ise uzun süre bir kara kutu olarak kaldı. Archibald Vivian Hill, kasta ısı üretimiyle ilgili buluşu için 1922 Nobel Fizyoloji veya Tıp Ödülü'nü, kasta oksijen tüketimi ile laktik asit arasındaki bağı gösteren Otto Meyerhof ile paylaştı. 1938'de, kasılması sürekli uyarılarak (tetanik) korunan kaslar üzerindeki dikkatli deneylerden yola çıkarak bugün adıyla anılan kuvvet–hız bağıntısını yayımladı: kas ne kadar hızlı kısalırsa o kadar az kuvvet üretir. Sayfadaki Hill eğrisi bu denklemin boyutsuz biçimidir.",
    "Soluğu ölçme çabası da eskidir. Borelli bir soluktaki havayı, kısmen suyla dolu bir silindirden içeri çekip yerinden oynattığı suyla ölçmeye çalıştı. 1813'te Edward Kentish, suyun içinde ters duran dereceli bir fanusla hastalıkların akciğer hacmine etkisini inceledi. 1846'da John Hutchinson suya ters daldırılmış, dereceli bir çanla bugünkü spirometrenin atasını kurdu, en derin soluktan sonra verilebilen havaya <strong>vital kapasite</strong> adını verdi ve 4000'den fazla kişinin ölçümünü yayımladı. Tek bir \"olağan\" sayı yerine bir dağılımla çalışmak gerektiği fikri, bugünkü FEV₁/FVC eşik tartışmasının da kökündedir.",
    "Gözün bir mercek düzeneği olduğu fikri ise Kepler'e uzanır. 1 Ocak 1604'te imparatora sunduğu ve <em>Astronomiae Pars Optica</em> adıyla yayımlanan çalışmada görüntünün ağ tabakaya ters ve yanlara dönmüş olarak düştüğünü ileri sürdü; düzeltmeyi beynin işine bıraktı. Merceğin biçim değiştirerek odakladığını Thomas Young 1800'de okuyup 1801'de yayımladığı bir konferansta savundu; Hermann von Helmholtz 1851'de göz aynasını (oftalmoskop) bağımsız olarak icat etti ve 1855'te bugün en yaygın kabul gören uyum kuramını ortaya koydu. Franciscus Donders 1864'te gözün uyum ve kırma bozukluklarını sistemli biçimde ele alan kitabını yayımladı; Utrecht'teki öğrencisi Herman Snellen ise ondan iki yıl önce, 1862'de, harfleri 5 × 5'lik bir ızgara üzerinde tasarlanmış görme tablosunu tanıttı."
  ],
  "core": [
    {
      "heading": "Dirseğin iki uzaklığı",
      "body": "Bir kitabı elde tutarken kas dirseğin yakınına tutunur. Küçük bir kas hareketi elde daha uzun bir yol oluşturur. Bunun karşılığında kasın kitaba etki eden ağırlıktan çok daha büyük bir kuvvet üretmesi gerekebilir.",
      "formula": "F = W · b / a   ·   v<sub>yük</sub> / v<sub>kas</sub> = b / a",
      "formulaNote": "a: dayanaktan kasa (kuvvet kolu), b: dayanaktan yüke (yük kolu). Kuvvette kaybedilen, hızda kazanılır; iş (kuvvet × yol) korunur.",
      "more": "Kaldıraç ve takas",
      "further": [
        "Bir kemik sert bir çubuk, eklem dayanak noktası, kas da çubuğa yapıştığı yerden çeken kuvvettir. Dayanak ortadaysa <strong>birinci</strong>, yük ortadaysa <strong>ikinci</strong>, kuvvet ortadaysa <strong>üçüncü sınıf</strong> kaldıraç denir. Dayanak çevresinde tork dengesi F·a = W·b verir; <strong>mekanik kazanç</strong> a/b'dir. Dirsekte biseps 4 cm'de, yük 38 cm'de olduğu için kazanç 0,105'tir: kas yükün 9,50 katı kuvvet üretir. Ama aynı geometri yükün kastan 9,50 kat hızlı ve uzun yol almasını sağlar. Bedendeki kaldıraçların çoğu bu takası hız ve hareket açıklığı lehine yapar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Açıyı değiştir",
      "body": "Dirsek büküldüğünde hem kitabın ağırlığının hem kas kuvvetinin dirseğe göre moment kolu değişebilir. Bu iki dik uzaklığı birden ölçmeden kasın yükünün nasıl değiştiği anlaşılamaz.",
      "formula": "F = (r<sub>F</sub>w<sub>F</sub> + r<sub>L</sub>w<sub>L</sub>) · ℓ / (d · L),   ℓ = √(L² + d² − 2Ld cos θ)",
      "formulaNote": "r<sub>F</sub>w<sub>F</sub>: ön kolun kendi ağırlığının torku (2,50 kg, 16,0 cm); r<sub>L</sub>w<sub>L</sub>: eldeki yükünki (38,0 cm). Brakiyalis gibi yardımcı kaslar hesaba katılmaz; bulunan kuvvet tek kasa yüklenmiş toplamdır.",
      "more": "Dirsek açısı: moment kolu neden yetmez?",
      "further": [
        "Kol açıldıkça yükün dirsekteki torku sin θ ile değişir; biseps eğik çektiği için onun <strong>moment kolu</strong> da (çekiş çizgisinin dirseğe dik uzaklığı) aynı sin θ ile değişir. Üst kolu dikey alan sayfadaki modelde kasın omuz ucu dirseğin L = 30 cm yukarısında, yapışma yeri d = 4 cm uzağındadır; kas çizgisinin boyu ℓ kosinüs teoreminden gelir ve üçgenin alanını iki yoldan yazmak m = d·L·sin θ / ℓ verir. Torku moment koluna bölünce sin θ sadeleşir: gereken kuvvet yalnız <strong>kas çizgisinin boyuyla</strong> orantılıdır. Kol açıldıkça ℓ uzar, kuvvet artar: 30°'de 417 N, 90°'de 475 N, 150°'de 526 N. OpenStax'in örneği kası kola paralel sayar ve açıdan bağımsız 470 N bulur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kasın sınırı",
      "body": "Bir yükü dengede tutmak için gereken kuvveti geometri belirler. Kasın o anda üretebildiği kuvvet ise uzunluğuna ve kısalma hızına da bağlıdır. Model iki soruyu birbirinden ayırır.",
      "formula": "(F + a)(v + b) = b(F₀ + a)   ⇒   F/F₀ = k(1 − u)/(u + k)",
      "formulaNote": "u = v/v₀, k = a/F₀. Güç u·F/F₀ en büyük değerine u* = √(k² + k) − k'de ulaşır. Hiperbol, dinlenme uzunluğu yakınındaki sabit yüklü kasılmalarda deneyle uyuşur; kas uzatılırken (eksantrik) üretilen kuvvet kapsamın dışındadır.",
      "more": "Kasın kendi takası: Hill ve kuvvet–uzunluk",
      "further": [
        "Kaldıraç hızı büyütür ama kas da hızla kuvvet arasında takas yapar. Hill denklemi bu ilişkiyi bir hiperbolle anlatır: kas hiç kısalmazken (izometrik) en büyük kuvvet F₀'ı, yüksüzken en büyük hız v₀'ı verir. Güç (kuvvet × hız) iki uçta da sıfırdır ve aradaki bir hızda en büyüktür; a/F₀ = 0,25 için bu nokta v/v₀ ≈ 0,31'dedir ve güç F₀v₀'ın yalnız 0,095 katıdır. Kuvvet ayrıca kasın boyuna bağlıdır: lifler en uygun uzunluktayken en çok kuvvet çıkar; sayfa bunu 0,5–1,5 arasında bir ters parabolle canlandırır (gerçek eğri sarkomer yapısından gelir ve basamaklıdır)."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Diyaframdan akışa",
      "body": "Diyafram kasılıp aşağı indiğinde göğüs boşluğu genişler. Alveollerdeki basınç dışarıya göre biraz düşünce hava içeri girer. Hacmin en büyük olduğu anla akışın en güçlü olduğu an ayrıdır.",
      "formula": "V<sub>A</sub> = f · (V<sub>T</sub> − V<sub>D</sub>)",
      "formulaNote": "f: dakikadaki soluk sayısı, V<sub>T</sub>: soluk hacmi, V<sub>D</sub>: ölü boşluk, V<sub>A</sub>: alveollere dakikada ulaşan hava (alveoler ventilasyon). 10 × 500 mL → 3,50 L/dk; 20 × 250 mL → 2,00 L/dk. Ölü boşluğu sabit bir hacim saymak bir modeldir.",
      "more": "Boyle'dan alveollere: soluk bir hacim oyunudur",
      "further": [
        "Diyafram kasılıp aşağı inince göğüs boşluğunun hacmi artar; sabit sıcaklıktaki gaz için P₁V₁ = P₂V₂ olduğundan alveol basıncı 760 mm Hg'nin altına düşer ve hava içeri akar. Hava yolu kapalıyken 2,30 L'lik bir akciğerde 500 mL'lik genişleme basıncı 624,3 mm Hg'ye indirir; gerçek solukta yol açık olduğu için hava hemen akar ve basınç farkı çok küçük kalır. İçeri giren havanın hepsi işe yaramaz: burundan bronşçuklara kadarki yollarda kalan yaklaşık 150 mL'lik <strong>ölü boşluk</strong> her solukta bir kez ödenir. Bu yüzden aynı dakika solunumunda soluk sığlaştıkça alveollere ulaşan hava hızla azalır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yakını netleştir",
      "body": "Kitabı yaklaştırınca göze ulaşan ışınlar daha geniş açılır. Gözün bu ışınları ağ tabakada buluşturması için kırma gücünü artırması gerekir. Merceğin biçim değişimi bu uyumu sağlar.",
      "formula": "1/d<sub>nesne</sub> + 1/d<sub>görüntü</sub> = P   ·   P<sub>gözlük</sub> = K / (1 + d·K)",
      "formulaNote": "Uzunluklar metre, güçler diyoptri. K göz düzlemindeki gereken düzeltme (miyopta eksi); d = 0 kontakt lensin durumudur. Model tek kırıcı yüzeylidir; astigmatizma yoktur.",
      "more": "Göz bir diyoptri hesabıdır",
      "further": [
        "Bir merceğin gücü metre cinsinden odak uzaklığının tersidir ve <strong>diyoptri</strong> (D) ile ölçülür. OpenStax'in sade gözünde kırıcı yüzey ile ağ tabaka arası 2,00 cm'dir; uzaktaki bir nesnenin görüntüsünü oraya düşürmek için 1/0,02 m = 50 D gerekir. Gücün çoğunu kornea sağlar, çünkü kırma indisindeki en büyük sıçrama hava ile kornea arasındadır. 25 cm'deki bir kitap için 1/0,25 m = 4 D daha gerekir; bunu mercek biçim değiştirerek ekler: buna <strong>uyum</strong> denir. Uyumun genliği yaşla azalır; yakın nokta 1/A'dan daha yakına gelemez. Miyop göz gevşekken bile fazla güçlüdür ve eksi bir mercek ister; gözden d uzakta duran bir gözlük, göz düzlemindeki K kusurunu düzeltmek için biraz farklı bir güç ister.",
        "Bir miyop gözün uzak noktası 30,0 cm'dir: daha uzaktaki nesneler bulanıktır. Gözden 1,50 cm önde duran bir gözlük camının gücünü bul (OpenStax College Physics 26.2, Örnek 26.3); sonra aynı göz için bir kontakt lensin gücünü hesapla (kitapta yok, sayfanın tablosunda var). Sonra aynı hesabı sayfanın \"Miyop: uzak nokta 40 cm\" hazır ayarıyla sına.",
        "Fikir: düzeltici mercek sonsuzdaki bir nesnenin sanal görüntüsünü gözün uzak noktasına koymalıdır. Bu görüntü merceğin önünde olduğu için görüntü uzaklığı eksidir.",
        "Gözlük: uzak nokta gözden 30,0 cm, camdan 30,0 − 1,50 = 28,5 cm uzakta. İnce mercek denklemi P = 1/d<sub>nesne</sub> + 1/d<sub>görüntü</sub> = 0 + 1/(−0,285 m) ≈ −3,51 D. Sayfanın \"Kitap örnekleri, sayfanın hesabı\" tablosu kitapla aynı −3,51 D'yi verir.",
        "Kontakt lens: mercek gözün üstünde, d = 0. P = 1/(−0,300 m) ≈ −3,33 D; sayfanın tablosu bu satırın \"Kitap\" sütununa \"—\" yazar, çünkü sayı OpenStax'te değil, aynı hesabın d = 0 hâlidir. Aynı göz için gözlüğün eksi gücü lensinkinden 0,18 D büyüktür.",
        "Genel bağıntıyla denetle: göz düzleminde K = −3,33 D, d = 0,015 m için P<sub>gözlük</sub> = K/(1 + dK) = −3,333/(1 − 0,050) ≈ −3,51 D. Birimler: d·K boyutsuzdur (m × 1/m).",
        "“Miyop: uzak nokta 40 cm” ayarını aç (−2,50 D, nesne sonsuzda, gözbebeği 4 mm). Görüntü retinanın önünde, bulanıklık 34,4 yay dakikası. Kontakt lensle “Uzak için düzelt”e bas. −2,50 D ile görüntü net, uzak nokta sonsuz. Gözlükle tekrarla. Hesap −2,50/(1 − 0,0375) ≈ −2,60 D verir. Ayar 0,25 D adımlı olduğundan −2,50 D seçilir. Yuvarlamadan kalan 0,09 D ile uzak nokta 10,28 m, bulanıklık 1,2 yay dakikası.",
        "Bu optik örnekte gözün uzak noktası 30 cm’dir. Camın gücü gözden uzakta durduğunda yaklaşık −3,51 D, göz yüzeyinde yaklaşık −3,33 D çıkar. Cisim aynı yerde kalsa bile merceğin oluşturduğu sanal görüntünün uzaklığını merceğin bulunduğu noktadan ölçersin. İki sonucun farkı bu geometriyle ilgilidir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Solunum mekaniğinde aynı dakika hacmini veren iki ritmi karşılaştır. Diğer bölümlerde dirsekten kuvvetin etki çizgisine uzaklığı ve gözden nesneye uzaklığı değiştir. Her modelde ilk olarak sabit tuttuğun büyüklüğü yaz.",
    "experiments": [
      {
        "title": "Kitabı sabit tut",
        "predict": "Dirsek açıldığında kasın kuvveti yalnız kendi moment koluyla tahmin edilebilir mi?",
        "do": "Birinci sekmede \"Dirsek açısı değişince kas kuvveti\" bloğuna in. Varsayılanda (90°, 4 kg, 4 cm) kartları oku; sonra \"Dirsek açısı\" kaydırıcısını 150°'ye, ardından 30°'ye getir.",
        "observe": "Kitabın torkuyla kasın moment kolunu yan yana getir. 90°'de moment kolu 3,96 cm, tork 18,82 N·m, biseps 475 N; \"Kas kola paralel varsayımıyla\" kartı 470 N (OpenStax'in sayısı). 150°'de tork 9,41 N·m'ye iner ama moment kolu da 1,79 cm'ye düşer ve kuvvet 526 N'a çıkar; 30°'de 417 N'dur. El hızı / kas hızı oranı 9,6’dan 21,2'ye fırlar.",
        "explain": "Tork da moment kolu da sin θ ile değişir; oranları olan kuvvette sin θ sadeleşir ve geriye kas çizgisinin boyu ℓ kalır. Kol açıldıkça omuzdan ön kola uzanan çizgi uzar (30,3 cm'den 33,5 cm'ye), kuvvet de aynı oranda artar. Kuvvet grafiğinde eğrinin yatay \"kas kola paralel\" çizgisini 90°'nin biraz altında (yaklaşık 86°'de, ℓ tam 30 cm iken) kestiğini gör: 90°'de iki model arasındaki fark yalnız % 0,9’dur.",
        "id": "deney-kol-acilinca-biseps-rahatlar-mi"
      },
      {
        "title": "Destek noktasını seç",
        "predict": "Parmak ucuna kalkma çiziminde kaldıraç sınıfı hangi sistemi seçtiğine bağlı mı?",
        "do": "\"Bedendeki örnek\" menüsünden \"Parmak ucunda yükselmek: baldır (ikinci sınıf denir)\"i seç. Önce üst kartları, sonra yalnız bu örnekte görünen \"Baldır: ayağın serbest cisim çözümü\" kartını oku.",
        "observe": "Ayak ve bütün beden için kuvvetleri ayrı izle. Kaldıraç sınıfı \"2. sınıf\", mekanik kazanç 1,385; kuvvet kartı \"ikinci sınıf modeli\" etiketiyle 506 N (yükün 0,72 katı) ve eklem kartı 194 N gösterir. Serbest cisim kartı ise 1820 N der: ağırlığın 2,60 katı; bacak kemiği ayak bileğine 2520 N ile bastırır, zemin de parmak köküne W = 700 N ile iter.",
        "explain": "İkinci sınıf hesabı yük olarak yalnız beden ağırlığını sayar. Ayağı tek başına serbest cisim olarak çözünce bacak kemiğinin ayak bileğine ağırlıkla birlikte kasın çektiği kuvveti de bastırdığı görülür; ayak bileği çevresinde tork dengesi F · 5,0 cm = W · 13,0 cm verir (zemin tepkisi W, bilekten 13 cm önde; Aşil kirişi 5 cm arkada). Saf ikinci sınıf modelinin parmak kökünde bulduğu 194 N'luk tepki de bu yüzden gerçek değildir: zemin orada bedenin tamamını, 700 N'u taşır. Sınıf adı neyi yük saydığına bağlı bir adlandırmadır; kas kuvveti ise doğru yapılmış her çözümlemede aynıdır.",
        "id": "deney-baldir-kacinci-sinif-kaldirac"
      },
      {
        "title": "Aynı hacmi böl",
        "predict": "Toplam beş litreyi daha çok soluğa bölersen iletim yollarının payı nasıl değişir?",
        "do": "İkinci sekmede önce \"10 × 500 mL\", sonra \"20 × 250 mL\" düğmesine bas. Ardından \"Anatomik ölü boşluk\" kaydırıcısını 250 mL'ye, yani hızlı soluğun hacmine çıkar.",
        "observe": "Dakika hacmi ile alveol hacmini ayrı oku. İki durumda da dakika solunumu 5,00 L/dk. Alveollere ulaşan hava ilkinde 3,50 L/dk (her soluğun % 30’u ölü boşlukta), ikincisinde 2,00 L/dk (% 60): yavaş ve derin solumanın yaklaşık % 57'si. Ölü boşluk soluk hacmine eşit olunca alveoler ventilasyon kartı \"—\" gösterir ve durum satırı modelin geçerliliğini yitirdiğini söyler.",
        "explain": "Ölü boşluk soluk başına ödenir: soluk sayısını iki katına çıkarmak bu bedeli de iki katına çıkarır. Çok sığ ve hızlı soluklarda gazlar yalnız toplu akışla değil karışarak da taşındığı için basit model orada geçerliliğini yitirir.",
        "id": "deney-ayni-5-litre-farkli-soluk"
      },
      {
        "title": "Kitabı yaklaştır",
        "predict": "Yakındaki bir nesne için gereken uyum gücü uzaklıkla nasıl değişir?",
        "do": "Üçüncü sekmede varsayılanla başla (yaş 20, nesne 4,00 D = 25 cm, kusur 0). \"Yaş\"ı 50'ye getir. Sonra \"Düzeltici mercek\"ten Gözlük'ü seç ve \"Merceğin gücü\"nü +2,00 D yap; en sonda gözbebeği çapını 2 mm'ye indirip gözlüğü kaldırarak bulanıklığı yeniden oku.",
        "observe": "Gereken güçle modelin sunduğu aralığı karşılaştır. Uyum genliği 12,50 D'den 3,50 D'ye, yakın nokta 8,0 cm'den 28,6 cm'ye iner; kitap için gereken 4,00 D genliği aşar ve görüntü \"retinanın arkasında\" kalır: 0,50 D odak hatası, 4 mm gözbebeğiyle 6,9 yay dakikası bulanıklık. +2,00 D gözlükle görüntü net olur; net aralık 19,1 cm ile 51,5 cm arasına kayar. Gözlüksüz ve 2 mm gözbebeğiyle leke 3,4 yay dakikasına küçülür.",
        "explain": "Hofstetter'in ortalama formülü 18,5 − 0,30 · yaş verir; 50 yaşta 3,5 D, kitabın istediği 4 D'den yarım diyoptri azdır. Artı mercek eksik gücü dışarıdan ekler ama bedeli uzağı bulanıklaştırmaktır. Bulanıklık lekesi gözbebeği çapıyla orantılıdır: çap yarıya inince leke de yarıya iner. Yaş grafiği aynı nicelik için kaynakların farklı sayılar verdiğini de gösterir.",
        "id": "deney-kitap-neden-uzaklasir"
      }
    ]
  },
  "wow": [
    {
      "title": "Suyun altında kornea neredeyse yok olur",
      "body": "Bir yüzeyin gücü iki yanındaki kırma indisi farkıyla orantılıdır. Havada kornea (1,376) ile hava (1,00) arasındaki fark 0,376'dır; suda (1,333) yalnız 0,043. Korneanın ön yüzü gücünün % 89'unu kaybeder, yaklaşık 43 D. Maskesiz dalan birinin bulanık görmesinin nedeni budur; dalış maskesi gözün önüne yeniden hava koyar."
    },
    {
      "title": "Görme tablosundaki harf 8,7 milimetre",
      "body": "Snellen tablosunda 6/6 (20/20) satırındaki bir harf 5 yay dakikası, harfin içindeki boşluklar 1 yay dakikası tutar. 6 metreden bu, 1,75 mm'lik bir boşluk ve 8,7 mm'lik bir harf demektir; boşluğun ağ tabakadaki görüntüsü yalnız 5,8 µm'dir. Üstelik 6/6 bir sınır değil bir başvurudur: çoğu kişi iki gözle bundan iyi görür."
    },
    {
      "title": "Parmak ucunda durmak ayak bileğine bedenin 3,6 katını bindirir",
      "body": "700 N'luk biri parmak ucunda dururken zemin parmak köküne 700 N ile iter. Aşil kirişi ayak bileğinin yalnız 5 cm arkasından, zemin tepkisi 13 cm önünden etkidiği için kiriş 700 × 13 / 5 = 1820 N çekmek zorundadır; bacak kemiği de ayak bileğine bunların toplamı 2520 N ile bastırır. Kol uzunlukları öğretim değerleridir, ama \"kısa kaldıraç kolu, büyük kas kuvveti\" sonucu her gerçek ayakta geçerlidir."
    }
  ],
  "worked": {
    "title": "Aynı toplamı iki kez böl",
    "prompt": "Dakikada 6.000 mL hava iki modele paylaşılıyor. Birinde 10, diğerinde 20 soluk var. Her solukta 150 mL iletim yollarında kalıyor. Alveollere ne kadar taze hava ulaşır?",
    "steps": [
      "İlk modelde soluk başına 6.000 ÷ 10 = 600 mL düşer. Bunun 600 − 150 = 450 mL kadarı alveollere gider.",
      "Bir dakikada 10 × 450 = 4.500 mL taze hava ulaşır.",
      "İkinci modelde her soluk 300 mL. Alveollere bir dakikada 20 × (300 − 150) = 3.000 mL ulaşır."
    ],
    "result": "Aradaki 1.500 mL fark, iletim yolları için on kez daha 150 mL ayırmaktan gelir."
  },
  "misconceptions": [
    {
      "myth": "Kemikler ve kaslar kaldıraç gibi çalıştığına göre bize kuvvet kazandırır.",
      "truth": "Bedendeki kaldıraçların çoğunda mekanik kazanç birden küçüktür: dirsekte 0,105. Kas yükün katlarca kuvvetini üretir; karşılığında el hızlı ve geniş bir yol alır. Borelli 17. yüzyılda bu sonuca varmıştı: bedenin kaldıraçları kuvveti değil hareketi büyütür."
    },
    {
      "myth": "Biseps en çok, tork en büyük olduğu 90°'de zorlanır.",
      "truth": "Yükün torku 90°'de en büyüktür ama bisepsin moment kolu da orada en büyüktür. Sayfadaki modelde gereken kuvvet kol açıldıkça artar: 90°'de 475 N, 150°'de 526 N. Gerçek kasın o açıda ne kadar kuvvet üretebildiği ise ayrıca kuvvet–uzunluk eğrisine bağlıdır."
    },
    {
      "myth": "Spirometre akciğerdeki bütün havayı ölçer.",
      "truth": "Spirometre yalnız ağızdan geçen havayı görür. En derin soluk vermeden sonra kalan rezidüel hacim (erkek ortalamasında yaklaşık 1,2 L) hiç çıkmaz; onu ve fonksiyonel rezidüel kapasiteyi bulmak için pletismograf ya da gaz seyreltme testi gerekir. Sayfanın spirogramında bu bölge taralıdır."
    },
    {
      "myth": "FEV₁/FVC için 0,70 herkes için geçerli, kesin bir sınırdır.",
      "truth": "Oran yetişkinde yaklaşık 0,70–0,80'dir ve yaşla doğal olarak azalır. Bazı kılavuzlar sabit 0,70'i kullanır; başkaları yaşa, boya ve cinsiyete göre hesaplanan \"olağanın alt sınırı\"nı savunur. Seçilen eşik sonucu değiştirir ve değerlendirmeyi bir uzman yapar. Ölçümün kendisi de koşula duyarlıdır: sayfadaki tıkayıcı örüntüde üfleme 6 s yerine 2 s sürerse oran 0,48'den 0,65'e çıkar."
    }
  ],
  "glossary": [
    {
      "term": "Mekanik kazanç",
      "definition": "Kuvvet kolunun yük koluna oranı (a/b); birden küçükse kas yükten büyük kuvvet üretir ama yük daha hızlı ve uzun yol alır."
    },
    {
      "term": "Moment kolu",
      "definition": "Bir kuvvetin etki çizgisinin dönme eksenine dik uzaklığı; tork = kuvvet × moment kolu."
    },
    {
      "term": "Hill denklemi",
      "definition": "Kasın kısalma hızı ile ürettiği kuvvet arasındaki hiperbolik bağıntı, (F + a)(v + b) = b(F₀ + a)."
    },
    {
      "term": "Vital kapasite",
      "definition": "En derin soluk almadan sonra verilebilen en büyük hava hacmi; inspiratuvar yedek, soluk ve ekspiratuvar yedek hacimlerin toplamı."
    },
    {
      "term": "Ölü boşluk",
      "definition": "Burundan bronşçuklara kadar gaz alışverişi yapılmayan yollardaki hava; yetişkinde yaklaşık 150 mL."
    },
    {
      "term": "FEV₁ / FVC",
      "definition": "Zorlu soluk vermenin ilk saniyesinde çıkan hacmin, zorlu olarak verilebilen toplam hacme oranı."
    },
    {
      "term": "Diyoptri (D)",
      "definition": "Bir merceğin metre cinsinden odak uzaklığının tersi olan kırıcı gücü; 1 D = 1 m⁻¹."
    },
    {
      "term": "Uyum (akomodasyon)",
      "definition": "Siliyer kasın kasılmasıyla merceğin bombeleşip gücünü artırması; yaşla genliği azalınca yakın nokta uzaklaşır (presbiyopi)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki üç düzenek üç ayrı dersin kapısıdır. Kaldıraç ve dirsek hesabı <strong>Fizik I</strong>'deki statiğin (ΣF = 0, Στ = 0) bedene uygulanmasıdır; <strong>biyomekanik</strong> derslerinde aynı denge birden çok kasla kurulur ve denklem sayısı bilinmeyenden az kalır: kuvvetin kaslar arasında nasıl paylaştığı, elektromiyografi ve optimizasyon yöntemleriyle kestirilir. Hill denklemi ise kas modellemesinin başlangıcıdır; seri ve paralel yaylarla genişletilen üç elemanlı model, hareket benzetimlerinin çekirdeğindedir.",
      "Solunum bloğu <strong>fizyoloji</strong> derslerinde basınç–hacim eğrilerine, akciğer esnekliğine (komplians) ve hava yolu direncine açılır; Boyle yasasının basit oyunu, gerçekte dokunun esnekliği ve akış direnciyle birlikte çözülür. Göz bloğu <strong>Fizik II</strong>'deki geometrik optiğin (mercek denklemi, vergence) uygulamasıdır; fizyolojik optik ve optometri, kalın mercekli ve kırma indisi değişen göz modelleriyle, astigmatizma ve sapınçlarla devam eder."
    ],
    "topics": [
      "Biyomekanik ve ters dinamik",
      "Kas modelleri (Hill, üç elemanlı model)",
      "Solunum fizyolojisi ve komplians",
      "Spirometri ve başvuru denklemleri",
      "Geometrik optik ve vergence",
      "Fizyolojik optik"
    ]
  },
  "quiz": [
    {
      "question": "600 mL’lik solukta 150 mL iletim yollarında kalıyor. Alveollere ulaşan miktar nedir?",
      "options": [
        "450 mL",
        "150 mL",
        "600 mL",
        "750 mL"
      ],
      "answer": 0,
      "explanation": "Tek solukta iletim yollarına ayrılan hacmi çıkar."
    },
    {
      "question": "Yükün torku aynıyken kasın moment kolu yarıya inerse denge için gereken kas kuvveti ne olur?",
      "options": [
        "Yarıya iner",
        "İki katına çıkar",
        "Değişmez",
        "Sıfırlanır"
      ],
      "answer": 1,
      "explanation": "Aynı tork için kısa kolu büyük kuvvetle dengelemek gerekir."
    },
    {
      "question": "Kitap yaklaştıkça net görüş için göz neyi artırır?",
      "options": [
        "Kitabın boyunu",
        "Kırma gücünü",
        "Işık hızını",
        "Gözün uzunluğunu"
      ],
      "answer": 1,
      "explanation": "Yakın nesneden dağılarak gelen ışınları daha güçlü kırmak gerekir."
    }
  ],
  "next": [
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      "why": "Dirsek hesabının arkasındaki iki denklem, ΣF = 0 ve Στ = 0: kaldıracı dengele, tahtanın nerede devrildiğini ve merdivenin hangi basamakta kaydığını bul."
    },
    {
      "href": "kalp-dolasim.html",
      "title": "Kalp ve Dolaşım: Basınç–Hacim Döngüsü, Windkessel ve Oksijen Taşıma",
      "why": "Akciğere giren oksijenin yolculuğu: kalbin basınç–hacim döngüsü, esnek aort ve oksijeni basınca göre bırakan hemoglobin."
    },
    {
      "href": "mercek-isinlari.html",
      "title": "İnce Mercekler: Işın Diyagramı ve Görüntü Oluşumu",
      "why": "Gözün ve gözlüğün hesabındaki mercek denklemini ışın diyagramıyla adım adım kur."
    },
    {
      "href": "sinir-hucresi-ve-aksiyon-potansiyeli.html",
      "title": "Sinir Hücresi ve Aksiyon Potansiyeli: Nernst, Hodgkin–Huxley, Eşik ve İletim",
      "why": "Kası kasılmaya götüren sinyal: zar potansiyeli, eşik ve aksonda ilerleyen uyarı."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · College Physics 2e, 9.6 Forces and Torques in Muscles and Joints",
      "url": "https://openstax.org/books/college-physics-2e/pages/9-6-forces-and-torques-in-muscles-and-joints",
      "note": "Örnek 9.4: elde 4,00 kg, biseps 470 N (ağırlığın 7,38 katı), eklem kuvveti 407 N; mekanik kazancın birden küçük oluşu ve hız (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · Anatomy and Physiology 2e, 22.3 The Process of Breathing",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing",
      "note": "Boyle yasası ve diyafram, akciğer hacimleri ve kapasiteleri, ölü boşluk, soluk sayısı (İngilizce)."
    },
    {
      "title": "OpenStax · College Physics 2e, 26.2 Vision Correction",
      "url": "https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction",
      "note": "Miyop ve hipermetrop gözlük hesapları (−3,51 D ve 3,24 D); sade göz modeli için aynı kitabın 26.1 bölümü (İngilizce)."
    },
    {
      "title": "Graham ve ark. · ATS/ERS Spirometri Standardı (2019)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6794117/",
      "note": "FVC ölçümünde sonlanma, kabul edilebilirlik ve tekrarlanabilirlik ölçütleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Spirometer",
      "url": "https://en.wikipedia.org/wiki/Spirometer",
      "note": "Soluk ölçümünün tarihi: Borelli 1681, Kentish 1813, Hutchinson 1846 ve vital kapasite (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir dakikada aynı miktarda hava alındığında akciğerlerin uçlarına aynı miktar ulaşır mı?",
    "intro": "Bir çizimde on geniş soluk, diğerinde yirmi küçük soluk var. İki çizimin altındaki sayaç da altı litre gösteriyor. Oysa havanın bir kısmı gaz alışverişinin olmadığı iletim yollarında kalır. İki çizimde bu kısmı nasıl hesaplarsın?",
    "lens": "Kırmızı kubbenin tepesini izle. En aşağı indiği anı sağdaki eğride bul. Hareket sınırlanınca aynı sürede göğüs ne kadar genişliyor?",
    "practice": "Altı litreyi soluklara paylaştır",
    "takeaway": "Toplam hacimden her solukta iletim yollarında kalan payı çıkar. Aynı toplamı küçük soluklara böldüğünde bu pay daha çok kez çıkarılır. Bir sistemin işleyişini anlamak için hangi büyüklüğü nerede ölçtüğünü belirt."
  },
  "moments": {
    "Geniş hareket": {
      "at": 500,
      "question": "Kubbe en alt konumdayken bir sonraki hareket hangi yönde olacak?",
      "description": "Göğüs genişlemesinin sonundayız. İz yön değiştirmek üzere. Diyafram bir sonraki bölümde yukarı çıkacak."
    },
    "Sınırlı hareket": {
      "at": 500,
      "question": "İki denemede kubbe aynı anda yön değiştiriyor. İzler hangi noktada farklı?",
      "description": "İkinci iz aynı sürede daha az aşağı iniyor. Modelde hacim değişimi daha küçük."
    }
  }
};
