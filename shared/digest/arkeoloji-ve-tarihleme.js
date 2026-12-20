window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["arkeoloji-ve-tarihleme"] = {
  "slug": "arkeoloji-ve-tarihleme",
  "title": "Arkeoloji ve Tarihleme: Geçmişin Sırası ve Yaşı",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "1250’de döşenen taşların altında 1320 tarihli bir sikke buldun. Çukurun kenarını izle ve sikkenin hangi olayın tarihini sınırladığını keşfet.",
  "hook": "Döşemenin altında, döşemeden daha yeni bir sikke nasıl bulunur? Bir hanın avlusunda çalışıyorsun. Taşlar 1250’de döşenmiş. Daha derinde bulduğun sikkenin üzerinde 1320 yazıyor. Kazı defterindeki tarihi silmeden önce kesitte nereye bakarsın?",
  "predict": "Kömür hangi toprak şeridiyle birlikte gömülecek? Aynı derinlikteki bir başka parçayla aynı zamanda gömüldüğünü nasıl sınarsın?",
  "transfer": {
    "prompt": "Bir kirişin son halkası 1600 yılına, üzerindeki eski bir oyuk daha önceki kullanıma ait. Kiriş bugün duran çatıya 1720’de takılmış olabilir mi? Kesimle yapım tarihini ayırmak için hangi izi ararsın?",
    "answer": "1600’de büyüyen bir halka 1720’de kullanılan kirişte kalabilir. Kabuk ve en dış halkanın korunup korunmadığı kesim yılına ne kadar yaklaşabileceğimi gösterir. Artık bir birleşim yerine denk gelmeyen oyuk yeniden kullanımı destekler. Çatının yapımı için başka kirişlerin dış halkalarını ve tarihli onarım kayıtlarını karşılaştırırım."
  },
  "bigIdea": "Bir buluntunun derinliği ile gömülme sırasını birbirinden ayır. Üst üste biriken katmanlarda alttaki daha önce oluşur. <strong>Çukur</strong> ise açılırken geçtiği katmanları keser. Onun dibindeki yeni bir parça, çok daha eski bir tabakayla yan yana durabilir.",
  "story": [
    "Üst üste gelme ilkesini ilk kez 1669'da Danimarkalı doğa bilgini Nicolas Steno ortaya koydu: bozulmamış bir dizide alttaki katman üsttekinden önce oluşmuştur. Jeolojide bu ilke yeterince sağlamdır; arkeolojide ise bir sorun vardır: insan yalnız biriktirmez, kazar da. Çöp çukuru, mezar, temel hendeği eski tabakaları keser ve derindeki bir dolgu, kestiği her şeyden genç olabilir. Edward C. Harris bu karmaşayı 1973'te İngiltere'de Winchester kazılarında çalışırken bir diyagrama, bugün adını taşıyan <strong>Harris matrisine</strong> dönüştürdü ve onu ilk kez 1975'te <em>World Archaeology</em> dergisinde yayımladı. Arkeolojik stratigrafinin yasaları ile <em>Principles of Archaeological Stratigraphy</em> kitabı 1979'da geldi.",
    "Sıranın öteki kaynağı buluntuların kendisidir. Flinders Petrie 19. yüzyılın sonunda Mısır'da, Diospolis Parva'da mezarlar kazıyordu ve mezarların ne tarihi vardı ne de onları birbirine göre dizecek bir stratigrafi. Petrie her mezarın içeriğini ayrı bir şeride yazdı, şeritleri benzer içerikliler yan yana gelecek biçimde yeniden dizdi ve yöntemini 1899'da yayımladı. Bu, <strong>seriasyonun</strong> doğuşuydu. Türlerin varlığı yerine oranlarına bakan sıklık seriasyonunu ilk kez 1951'de Brainerd ve Robinson ele aldı.",
    "Mutlak yaş ise fizikten geldi. Willard Libby radyokarbon yöntemini Chicago Üniversitesi'nde geliştirdi; sınama örnekleri arasında Mısır kralları Zoser ve Snefru'nun mezarlarından alınanlar vardı ve sonuçlar Aralık 1949'da <em>Science</em>'ta yayımlandı. Libby 1960 Nobel Kimya Ödülü'nü aldı. Ama yöntem olgunlaştıkça Mısır'ın bilinen kronolojisiyle uyuşmazlıklar çıktı: atmosferdeki ¹⁴C oranı zaman içinde sabit kalmamıştı. Çözüm yılı halka sayımıyla bilinen ağaçlardaydı; Hans Suess ilk kalibrasyon eğrisini 1967'de kılçıklı çam halkalarıyla yayımladı. Halka sayımına <em>dendrokronoloji</em> adını 1928'de A. E. Douglass koymuştu.",
    "Bugün kuzey yarıkürenin eğrisi 42 yazarlı bir makaleyle yayımlanan <strong>IntCal20</strong>'dir (Reimer ve ark., <em>Radiocarbon</em> 62(4), 2020): 55 000 kal. BP'ye uzanır, yaklaşık 13 900 kal. BP'ye kadar ağaç halkalarına dayanır. Türkiye'deki iki büyük alan bu araçların ne kadar ince işlediğini gösterir: Göbeklitepe'nin kronolojisi, radyokarbon örneklerinin gerçekte neyi tarihlediği sorgulanarak yeniden kuruldu; Çatalhöyük'te üst üste on sekize kadar yapı katı kazıldı. İkisi de bağlamı korunmuş kazının ürünüdür. UNESCO'nun 14 Kasım 1970'te kabul edilen, 24 Nisan 1972'de yürürlüğe giren sözleşmesinin kültür varlıklarının yasa dışı ticaretine karşı çıkmasının bir nedeni de budur: yerinden sökülen nesne bağlamını, bağlamıyla birlikte tarihini yitirir."
  ],
  "core": [
    {
      "heading": "Önce kenarı çiz",
      "body": "Bir pasta diliminde kremayı gözünle takip et. Yukarıdan kaşık giren yerde şerit kesilir. Toprakta da bir tabakanın nerede bittiğini izleyebilirsin. Çukuru açmak, onu doldurmak ve üzerini kapatmak üç ayrı olaydır.",
      "formula": "a ≻ b ve b ≻ c ⇒ a ≻ c",
      "formulaNote": "≻ “sonra oluştu” demektir. Sayfanın kesitinde 15 gözlenen temastan 4'ü bu kuralla fazlalık çıkar; geriye 11 doğrudan ilişki kalır.",
      "more": "Bir boşluğu Harris matrisinde göster",
      "further": [
        "Harris'e göre tabakalaşmanın iki bileşeni vardır: <strong>birikintiler</strong> ve <strong>yüzeyler</strong>. Bir çukurun kesiği hacmi olmayan bir yüzeydir ama ayrı bir birim olarak numaralanır: kestiği her şeyden genç, kendisini dolduran dolgudan yaşlıdır. Kazıda gözlenen her temas bir “sonra” ilişkisidir ve ilişkiler geçişlidir. Matris yalnız doğrudan ilişkileri çizer; geçişlilikten zaten çıkan bir kenar (sayfadaki kesitte 3 → 4 gibi) <em>fazlalıktır</em>. Matematik diliyle Harris matrisi yönlü, döngüsüz bir çizgenin geçişli indirgemesidir; içinde bir döngü varsa (4 → 9 → 10 → 4) zaman geri akmaz, kayıt yanlıştır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Takvimden önce sıra",
      "body": "Bir duvarın temeli ile bir çukur aynı tabakayı kesiyor. Birbirine değmiyorlarsa ikisi de tabakadan sonra gelir. Ama sırf biri daha derine indi diye onu daha eski sayamazsın. İkisini de sıralayacak yeni bir temas ara.",
      "formula": "C(5, 2) = 5! / (2! · 3!) = 10",
      "formulaNote": "Sayfadaki “Bu matrisle uyumlu tam sıralama” kutusu bu sayıyı alt kümeler üzerinde dinamik programlamayla sayar; aynı 10 çıkar.",
      "more": "Aynı kesit on sıraya nasıl izin verir?",
      "further": [
        "Matris bir kısmi sıradır: bazı birim çiftleri hakkında hiçbir şey söylemez. Sayfadaki kesitte duvar kolu (7 → 5 → 6) ile çukur kolu (10 → 9) birbirine dokunmaz; ikisi de 8'i keser, ikisini de 4 örter. Bu beş birimin olası takvim sırası, iki kolun iç sıraları korunarak birbirine karıştırılmasıyla bulunur: beş yerden ikisini çukur koluna ayırmanın yolu kadar. Sıralanmamış 11 birim için 11! = 39 916 800 olasılık varken tam matris bunu 10'a indirir; tek bir eksik ilişki ise sayıyı yeniden onlara, yüzlere, hatta binlere çıkarır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir nesne iki tarih taşıyabilir",
      "body": "Bir sikke basıldıktan yıllar sonra kaybolabilir. Basım yılı, sikkeyi içine alan sağlam dolgunun kapanabileceği en erken yılı verir. Tarihini bağımsız olarak bildiğin bir döşeme dolguyu örtüyorsa bu da en geç yılı sınırlar.",
      "formula": "t = r·√(n − 2) / √(1 − r²); TPQ(u) = max{TPQ(v) : v ≼ u}",
      "formulaNote": "n örtüşen halka sayısı. Sayfa t'yi genel istatistik formülüyle verir; dendrokronolojiye özgü eşikler kullanmaz. TAQ ise sonraki birimlerin en küçük TAQ'ı olarak aşağı doğru yayılır.",
      "more": "Ağaç halkalarıyla bir sınırı denetle",
      "further": [
        "En erken sınır için <em>terminus post quem</em>, en geç sınır için <em>terminus ante quem</em> terimleri kullanılır. Bir kirişi son halkasıyla tarihleyebilsen bile yeniden kullanılmış olabileceğini hesaba kat.",
        "Aynı bölgede aynı yıllarda büyüyen ağaçlar iklime benzer yanıt verir; kurak yıl hepsinde dar halka bırakır. Tarihi bilinmeyen bir dizi, ana kronolojinin her konumuna kaydırılıp <strong>Pearson korelasyonu</strong> r ile karşılaştırılır. Ama yüzlerce konum denendiğinde rastlantı da yüksek r üretebilir: kısa ve gürültülü bir dizide en iyi konum yanlış olabilir. Bu yüzden belirleyici olan tek bir r değeri değil, en iyi konumun rakiplerinden ne kadar ayrıldığıdır. Bulunan yıl da yorum ister: kabuk ve dış halkalar yoksa, son halka ağacın kesim yılını değil bir <strong>terminus post quem</strong> (TPQ, en erken tarih) verir. Stratigrafiyle birleşince sınırlar yayılır: bir birim, kendisinden önceki her birimin TPQ'sundan gençtir; kendisinden sonraki bir birimin <em>terminus ante quem</em>'i (TAQ, en geç tarih) onun için de geçerlidir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kömürün saati neyi gösterir?",
      "body": "Ağaç büyürken karbonu odununa katar. İçteki bir halkayı tarihlendirdiğinde, o kısmın büyüdüğü zamana ilişkin bilgi edinirsin. Bu odun daha sonra bir çatıya kiriş olmuş, sökülmüş ve çok sonra ocakta yakılmış olabilir.",
      "formula": "t = −(5568 / ln 2) · ln F = −8033 · ln F, σ<sub>t</sub> ≈ 8033 · σ<sub>F</sub> / F",
      "formulaNote": "Belirsizlik türevden gelir: dt/dF = −8033/F. Aynı ölçüm 5730 yılla hesaplansa her yaş 5730/5568 ≈ 1,029 katı, yani %2,91 daha yaşlı çıkardı.",
      "more": "Kalan karbondan ölçüm belirsizliğine",
      "further": [
        "Kozmik ışınların ürettiği nötronlar atmosferde azotu ¹⁴C'ye çevirir (n + ¹⁴N → ¹⁴C + p). Canlı, çevresiyle karbon alışverişi yaptığı sürece atmosferin ¹⁴C/¹²C oranını taşır; ölünce alışveriş durur ve oran üstel olarak azalır. Kalan oran F ölçülünce yaş, bozunma yasasının tersinden çıkar. <strong>Geleneksel radyokarbon yaşı</strong> bilerek “yanlış” bir yarı ömürle, Libby'nin 5568 yılıyla hesaplanır; 1960'ların başında ölçülen 5730 ± 40 yıla karşın 1962 Cambridge konferansı eski sonuçlarla tutarlılık için böyle karar verdi. Yaş BP, yani 1950'den önce verilir. Ölçülen oran ayrıca δ¹³C = −25 ‰'ye (ahşap) göre ayrımlaşma düzeltmesinden geçer; deniz canlıları tipik olarak yaklaşık 400 yıl yaşlı görünür (rezervuar etkisi), kireçtaşından gelen eski karbon tatlı suda “sert su etkisi” yaratır.",
        "Libby ortalama ömrü: τ = 5568 yıl / ln 2 = 5568 / 0,6931 ≈ 8033 yıl. Yaş: t = −8033 yıl × ln 0,700 = 8033 × 0,3567 ≈ 2865 ¹⁴C BP.",
        "Belirsizliği türevle yay: |dt/dF| = 8033 / F, yani σ<sub>t</sub> = 8033 × 0,003 / 0,700 ≈ 34,4 yıl. Sonuç 2865 ± 34 ¹⁴C BP. Oran yarıya inseydi yaş tam bir yarı ömür (5568) olurdu; burada 2865 / 5568 = 0,51 yarı ömür geçmiş.",
        "5730 yıllık yarı ömürle: t' = −(5730 / ln 2) × 0,3567 ≈ 2949 yıl, yani yaklaşık 83 yıl, %2,91 daha yaşlı. Bu fark her yaşta aynı orandadır (5730 / 5568 ≈ 1,0291); geleneksel yaşlar bu yüzden kolayca çevrilebilir, ama ikisi de henüz takvim yılı değildir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Tek ölçümden birkaç aralık",
      "body": "Atmosferdeki radyokarbon miktarı zamanla değişir. Ölçümü, tarihi bilinen örneklerle çizilen eğriye taşı. Ölçüm bandı eğriyle ayrı ayrı yerlerde kesişirse aynı örnek için birden fazla takvim aralığı elde edebilirsin.",
      "formula": "p(t) ∝ exp[−(μ − r(t))² / 2(σ² + s(t)²)] / √(σ² + s(t)²)",
      "formulaNote": "μ ± σ ölçülen radyokarbon yaşı; r(t) ± s(t) IntCal20'nin t takvim yılındaki değeri; takvim yılları üzerinde düzgün önsel.",
      "more": "Kömür örneğini IntCal20 ile takvime yerleştir",
      "further": [
        "Radyokarbon yılı takvim yılı değildir; ikisini kalibrasyon eğrisi bağlar. Sayfa her takvim yılı t için ölçümün eğriyle ne kadar uyuştuğunu hesaplar, dağılımı normalleştirir ve <strong>en yüksek yoğunluk aralıklarını</strong> (HPD) bulur: en olası yıllardan başlayıp toplam olasılık %68,3'e ya da %95,4'e ulaşana dek yıl ekler. Eğri dikse dar bir radyokarbon aralığı dar bir takvim aralığına düşer; düzse (plato) aynı ölçüm yüzyıllara yayılır; inip çıkıyorsa sonuç birkaç ayrı aralığa bölünür. IntCal20 makalesi yaklaşık MÖ 800–400 arasındaki <strong>Hallstatt platosunu</strong> eğrinin en geniş düz bölgelerinden biri olarak anar. Aralarındaki yıl farkı bilinen bir dizi örnek eğriye bütün olarak oturtulursa (wiggle-matching) platoda bile dar sonuç alınabilir.",
        "Sayfada dene: Radyokarbon sekmesinde <strong>Kalan ¹⁴C oranı</strong>'nı %70,0, <strong>Ölçüm belirsizliği</strong>'ni 0,3'te bırak; kutular 2865 ± 34 ¹⁴C BP, 2949 yıl ve 83 yıl (%2,91) gösterir. <strong>Bu yaşı aşağıda kalibre et</strong> düğmesi ölçümü 5 yıla yuvarlayıp 2865 ± 35 olarak kalibrasyona aktarır.",
        "Kalibrasyon tek bir kesintisiz tarih aralığı vermiyor. %95,4 olasılık içeren aralıklar kümesinde en büyük parça 3075–2870 kalibre BP (MÖ 1126–921) ve bu parçanın olasılığı %92,5. İki küçük parçanın payı birlikte yaklaşık %2,9. Ortanca 2985 kalibre BP (MÖ 1036) çıkıyor.",
        "Kömürün geleneksel yaşı 2865 ± 34 radyokarbon yılıdır. Kalibrasyonda %95,4’lük kümenin en büyük aralığı MÖ 1126–921’dir ve olasılığın %92,5’ini taşır. Ölçülen karbon, odun halkası büyürken bağlanmıştır. İç halka, ağaç kesilmeden ve odun ocağa atılmadan çok önce oluşmuş olabilir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Sikkenin yerini <a href='#sikke-kesiti'>hanın kesitinde</a> değiştirdin. Şimdi daha büyük kazıda <a href='#kazi-atolyesi'>duvar ve çukur için ilk yorumunu kaydet</a>. Tarihi daraltan gözlemi her yöntem için yeniden ara.",
    "experiments": [
      {
        "title": "On sıralama, bir eksik ilişki",
        "predict": "On bir birimi birbirine bağlayan 1 → 4 ilişkisini silersen iki grup ayrılacak. Grupların kendi içindeki ilişkiler korunurken kaç farklı sıra mümkün olur?",
        "do": "Stratigrafi deneyinde <strong>Çözümü göster</strong> düğmesine bas ve uyumlu sıra sayısını oku. Listeden “1 → 4” ilişkisini sil. Son olarak <strong>Gözlenen bütün temaslar</strong> seçeneğini dene.",
        "observe": "Çözümle 11 / 11 doğrudan ilişki ve 10 sıralama görünür. 1 → 4 silinince bulunan ilişki 10 / 11'e düşer, sıralama sayısı 1650'ye fırlar. Bütün temaslar yüklenince fazlalık kutusu 4 der ama sıralama yine 10'dur ve matris aynı 11 kenarla çizilir.",
        "explain": "Matriste üst grup (2, 3, 1) ile alttaki sekiz birimi bağlayan tek kenar 1 → 4'tür. O kopunca iki grup birbirinden tümüyle kopar: üç birimlik zincir, alttaki grubun 10 sırasından her birine 11 yerden üçüne yerleşebilir ve C(11, 3) × 10 = 165 × 10 = 1650 olur. Yalnız bu matrise bakılırsa üst toprak doğal topraktan bile eski olabilir. Fazlalık kenarlar ise yeni bilgi taşımaz: geçişlilikten zaten çıkarlar. Kalan 10 sıralama, iki kolun birbirine göre bilinmeyen sırasıdır; onu ancak başka bir kanıt, örneğin bir sikke ya da radyokarbon tarihi daraltabilir."
      },
      {
        "title": "Hassas ölçüm platoda işe yarar mı?",
        "predict": "Ölçümün belirsizliği yarıdan fazla azalırsa kalibrasyon eğrisinin düzleştiği yerde takvim aralığı da aynı oranda daralır mı?",
        "do": "Kalibrasyonda <strong>Hallstatt platosu: 2450 ± 25</strong> hazırını seç ve “%95,4 aralıklarının toplam genişliği”ni oku. Sonra <strong>Belirsizlik (1σ, yıl)</strong> kaydırıcısını 10'a çek. Karşılaştırma için <strong>Dik kesim: 800 ± 25</strong> hazırını da dene.",
        "observe": "2450 ± 25 dört ayrı %95,4 aralığı verir; en büyüğü 2540–2360 kal. BP (MÖ 591–411, %54,3), toplam genişlik 305 takvim yılıdır ve durum metni eğrinin burada neredeyse düz olduğunu söyler. σ = 10 yılda ölçüm 2,5 kat inceldiği hâlde genişlik yalnız 220 yıla iner, yani 1,4 kat daralır; durum metni bu kez takvim genişliğinin ±2σ'nın 5,5 katı olduğunu söyler. Dik kesimde 800 ± 25 tek bir aralık verir: 735–675 kal. BP (MS 1215–1275), yalnız 60 yıl.",
        "explain": "Platoda yüzyıllar boyunca takvim yılları neredeyse aynı radyokarbon yaşını taşır; ölçüm ne kadar inceltilse de eğrinin kendisi ayırt etmez. Dik kesimde ±2σ'lık 100 radyokarbon yılı takvimde 60 yıla sıkışır. Belirsizliği belirleyen yalnız laboratuvar değil, eğrinin o bölgedeki biçimidir; platoda çare wiggle-matching ya da başka bir yöntemdir."
      },
      {
        "title": "Uzun dizi, kısa dizi",
        "predict": "Aynı ağacın 60 halkası yerine yalnız 20 halkası kalsa en iyi eşleşmeyi ne kadar güvenle seçersin?",
        "do": "Ağaç halkaları sekmesinde varsayılan örnekle (60 halka, gürültü 0,30) <strong>Bütün konumları tara</strong>'ya bas. Sonra <strong>Kısa ve gürültülü: 20 halka</strong>'ya basıp yeniden tara ve “Sentetik örneğin gerçek konumunu göster”i işaretle. Son olarak gürültüyü 0,30'a indirip bir daha tara.",
        "observe": "Başlangıç konumu MS 1450'de r = −0,028'dir. Tarama 341 konumu dener: en iyi MS 1497 · r = 0,829, en yakın rakip MS 1368 · r = 0,415; durum “Tepe belirgin” der. 20 halka ve 1,0 gürültüyle en iyi konum MS 1431 · r = 0,626, rakip MS 1456 · r = 0,564; fark 0,062, durum tarihi güvenilmez bulur ve gerçek konum açılınca taramanın yanıldığını söyler. Gürültü 0,30'a inince en iyi konum yine MS 1497'dir (r = 0,763), ama rakip MS 1270 (r = 0,671) yakın olduğu için uyarı sürer.",
        "explain": "20 halkada rastgele bir konumun r değeri bile geniş bir aralıkta oynar ve 381 konumun en iyisi rastlantıyla yükselebilir. Bu yüzden bir eşleşmeye güvenmek için en iyi konumun rakiplerden belirgin ayrılması, pratikte de başka ağaçlarla yineleme ve daha uzun örnek gerekir. Doğru bulunan bir yıl bile, kabuk yoksa yalnız bir terminus post quem'dir."
      },
      {
        "title": "Seriasyon sırayı verir, yönü vermez",
        "predict": "Çanak çömlek türlerini tek tepeli bir sıraya getirdin. Diziyi sağdan sola okursan hangi ölçüt değişir?",
        "do": "Seriasyon sekmesinde başlangıç tablosunun “Toplam sapma”sını oku, sonra <strong>Çözücünün sırasını uygula</strong>'ya bas. A satırının ▲ düğmesiyle onu bir sıra yukarı taşı, ardından yeniden çözücüyü uygula ve <strong>Sırayı ters çevir</strong>'e bas. Son olarak “VI. türü ekle” kutusunu işaretle.",
        "observe": "Alfabetik sırada tek tepeli tür 0 / 5, sapma 444 yüzde puanıdır. Çözücünün sırası DAFCGBE'de 5 / 5 ve sapma 0 olur; A'yı bir yukarı alınca (ADFCGBE) sapma 25'e çıkar, tek tepeli tür sayısı 2 / 5'e düşer. Ters sıra EBGCFAD da 0 verir: çözücü iki eşit en iyi sıra bildirir. VI. türle en küçük sapma 72'dir, en iyi sırada bile 5 / 6.",
        "explain": "Model her türün bir kez yükselip söndüğünü varsayar; bu varsayım bir sırayı belirler ama hangi ucun eski olduğunu belirlemez, çünkü bir çan eğrisi tersten de çan eğrisidir. Yönü stratigrafi, bir sikke ya da radyokarbon vermelidir. İki tepeli bir tür ise modelin varsayımını bozar: seriasyon yine bir sıra önerir, ama o türün eğrisine bakarak okunamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Göbeklitepe'de sıva neden yaşlı göründü?",
      "body": "Göbeklitepe yapılarının dolgusundan alınan ilk radyokarbon örnekleri beklenenden 500–1000 yıl genç çıktı; duvar sıvasındaki organik malzeme ise daha eski tarihler verdi. Kazı ekibi önce dolgunun başka bir yerden getirildiğini düşünmüştü. Sonraki çalışmalar bu varsayımı bıraktı ve doğrudan sıva tarihlerinin “eski ağaç etkisi”yle bozulduğunu gösterdi: tarihlenen karbon, yapıdan çok daha önce ölmüş olabiliyordu. Kronoloji yeniden kuruldu: bugünkü özete göre yaklaşık MÖ 9500–8000, en az 1500 yıla yayılan sekiz evre."
    },
    {
      "title": "Gökten gelen bir iz, Vikinglerin yılını verdi",
      "body": "774–775 ve 993–994 yıllarında atmosferdeki ¹⁴C'de ani sıçramalar oldu (Miyake olayları); bu sıçramalar dünyanın her yerinde aynı yılın halkasına işlendi. Newfoundland'daki L'Anse aux Meadows'ta Vikinglerin kestiği ahşapta 993 halkası bulunup dışa doğru sayılınca, ağacın 1021'de kesildiği ortaya çıktı: radyokarbonla tek yıllık bir tarih."
    },
    {
      "title": "Nükleer denemeler gökyüzünü iki kat ‘gençleştirdi’",
      "body": "1950'ler ve 1960'lardaki atmosferik nükleer denemeler havadaki ¹⁴C'yi neredeyse iki katına çıkardı; kuzey yarıkürede tepe 1964'teydi, güney yarıkürede 1966'da. Fosil yakıtlar ise ¹⁴C içermeyen karbonla atmosferi seyreltir (Suess etkisi). BP sayımının başlangıç yılı olan 1950, bomba karbonunun bu büyük sıçramasından öncedir."
    }
  ],
  "worked": {
    "title": "Aynı yükseklikte iki buluntu",
    "prompt": "Kurmaca bir kazıda 1250’de yapılan döşemenin altında, solda yerinden oynamamış dolguda 1180 tarihli bir sikke var. Sağda aynı derinlikte, döşemeyi kesen çukurdan 1320 tarihli ikinci bir sikke çıkıyor. Hangi tarih hangi dolguya ait?",
    "steps": [
      "Önce iki sikkenin üzerini elinle kapat. Soldaki dolguyu döşeme örtüyor. Sağdaki çukur döşemeyi kesiyor. Böylece iki birimin döşemeye göre sırası belli.",
      "Soldaki sikke 1180’de basıldı. Dolgunun kapanması basımdan sonra, döşeme tamamlanmadan önce olmalı. Yıl duyarlığında 1180 ile 1250 arasında bir sınır buldun.",
      "Sağdaki sikke çukurun dolgusuna karıştı. Dolgu en erken 1320’de kapanmış olabilir. Çukurun kendisi daha önce açılmış olabilir.",
      "Şimdi sağdaki sikkeyi soldaki sağlam dolguya taşı. 1320, 1250’den sonra. Bağlam, etiket ya da döşeme hakkındaki en az bir kabulü yeniden incelemelisin."
    ],
    "result": "İki sikke aynı derinlikte olsa bile farklı dolgulara sınır koyuyor. Sikkelerin basım yılları tek başlarına hanın yapım yılını vermez."
  },
  "misconceptions": [
    {
      "myth": "Daha derinde bulunan her şey daha eskidir.",
      "truth": "İnsan kazar: bir çukurun dolgusu derinde olabilir ama kestiği her tabakadan gençtir. Bu yüzden derinlik değil, birimler arasındaki temas ilişkileri kaydedilir. Sayfadaki kesitte çukurun dolgusu (9), yerleşim tabakasını (8) kesen çukurun (10) içindedir: 8'in yüzeyinden aşağı iner ama ondan sonra oluşmuştur."
    },
    {
      "myth": "Bir tabakadaki sikke o tabakanın tarihini verir.",
      "truth": "Sikke yalnız bir terminus post quem verir: tabaka basım yılından önce oluşmuş olamaz, ama çok sonra oluşmuş olabilir. Daha da kötüsü, bir kesikten aşağı sızan genç bir bulgu eski bir birimi yanlış biçimde gençleştirir. Yöntemler buluşuyor sekmesinde “Sızma örneği: 1974 sikkesi 9'da kaydedildi”ye basınca 4 ve 9 numaralı birimlerin en erken tarihi en geç tarihlerini aşar ve tablo çelişkiyi kırmızıyla gösterir."
    },
    {
      "myth": "Radyokarbon yaşı doğrudan takvim yılıdır: 2450 BP, MÖ 500 demektir.",
      "truth": "Geleneksel yaş bilerek eski bir yarı ömürle ve atmosferin sabit kaldığı varsayımıyla hesaplanır; takvime ancak kalibrasyonla çevrilir. 2450 ± 25 ¹⁴C BP, Hallstatt platosunda dört ayrı takvim aralığına bölünür ve %95,4 aralıkları toplam 305 yıl tutar."
    },
    {
      "myth": "Radyokarbonla her şey tarihlenebilir: taş alet de, çanak çömlek de.",
      "truth": "¹⁴C yalnız bir zamanlar canlı olan karbonu tarihler: kemik, kömür, tohum, ahşap. Pişmiş toprak için lüminesans (son pişirilişinden bu yana biriken doz), obsidyen için hidrasyon kabuğu gibi başka saatler gerekir; standart radyokarbonun sınırı da yaklaşık 50 000 yıldır."
    }
  ],
  "glossary": [
    {
      "term": "Göreli ve mutlak tarih",
      "definition": "Göreli tarih neyin neyden önce olduğunu söyler (stratigrafi, seriasyon); mutlak tarih takvimde bir yıl ya da aralık verir (radyokarbon, ağaç halkası, sikke)."
    },
    {
      "term": "Kesik",
      "definition": "Bir çukur ya da hendek açılırken oluşan, hacmi olmayan ve ayrı numaralanan yüzey birimi; kestiğinden genç, dolgusundan yaşlıdır."
    },
    {
      "term": "Harris matrisi",
      "definition": "Stratigrafik birimleri en geçten en erkene dizen ve yalnız doğrudan sonra-önce ilişkilerini çizen diyagram."
    },
    {
      "term": "BP ve geleneksel radyokarbon yaşı",
      "definition": "1950'den önceki yıl sayısı; geleneksel yaş Libby'nin 5568 yıllık yarı ömrüyle hesaplanan, henüz kalibre edilmemiş ¹⁴C yaşıdır."
    },
    {
      "term": "Kalibrasyon ve HPD aralığı",
      "definition": "Radyokarbon yaşını yılı bilinen örneklerden kurulmuş bir eğriyle (IntCal20) takvime çevirme; en yüksek yoğunluk aralığı, verilen olasılığı en dar toplam genişlikte toplayan takvim yıllarıdır."
    },
    {
      "term": "Çapraz tarihleme",
      "definition": "Halka genişliği örüntülerini eşleştirerek tarihi bilinmeyen bir ağaç dizisini yılı bilinen bir ana kronolojiye oturtma."
    },
    {
      "term": "Seriasyon",
      "definition": "Buluntu topluluklarını, her türün varlığı ya da oranı zaman içinde tek bir tepe yapacak biçimde sıralayan göreli tarihleme yöntemi."
    },
    {
      "term": "TPQ ve TAQ",
      "definition": "Terminus post quem bir olayın olabileceği en erken tarih, terminus ante quem en geç tarihtir; stratigrafi boyunca yukarı ve aşağı yayılırlar."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki her yöntem üniversitede bir derse açılır. Harris matrisi <strong>ayrık matematiğin</strong> kısmi sıralı kümeleridir: geçişli kapanış, geçişli indirgeme ve doğrusal genişlemelerin sayımı (genel durumda zor bir problemdir; sayfa bunu 11 birim için alt kümeler üzerinde dinamik programlamayla yapar). Radyokarbon ve lüminesans <strong>nükleer ve radyasyon fiziğine</strong>, belirsizliğin türevle yayılması ise ölçme ve hata analizine dayanır: lüminesansta yaş = doz / yıllık doz olduğundan iki ölçümün göreli belirsizlikleri karelerle toplanır (sayfanın öğretim değerleriyle 5 Gy / 3 mGy/yıl = 1667 ± 118 yıl). Obsidyende x² = kt ilişkisi bir difüzyon yasasıdır ve k sıcaklığa bağlı olduğu için yaş, buluntu yerinin ısı geçmişini bilmeden okunamaz.",
      "Kalibrasyonun kendisi <strong>Bayes istatistiğidir</strong>: olabilirlik × önsel. OxCal gibi programlar bir tabaka dizisinin tarihlerini birlikte kalibre ederken stratigrafik sırayı önsel bilgi olarak ekler; böylece dağılımlar daralır ve sıraya uymayan tarihler aykırı olarak işaretlenir. Dendrokronoloji <strong>zaman serisi çözümlemesine</strong> (eğilim ayıklama, korelasyon, çoklu karşılaştırma sorunu), seriasyon ise <strong>çok değişkenli istatistiğe</strong> (uyum çözümlemesi) bağlanır. Arkeometri ve arkeolojide nicel yöntemler dersleri bu araçları bir araya getirir; ama hepsinin altındaki ilk soru aynıdır: örnek hangi olayı tarihliyor?"
    ],
    "topics": [
      "Kısmi sıralar ve doğrusal genişlemeler",
      "Belirsizliğin yayılması",
      "Bayesçi kronoloji modelleri",
      "Radyoaktif bozunma ve izotop kesirlenmesi",
      "Zaman serisi korelasyonu",
      "Uyum çözümlemesi"
    ]
  },
  "quiz": [
    {
      "question": "Bir sikke 1340’ta basıldı. Döşemeyi kesen çukurun dolgusuna sonradan karışmadığını biliyorsun. Hangi olay için sınır koyabilirsin?",
      "options": [
        "Döşeme 1340’ta yapılmıştır.",
        "Çukurun dolgusu en erken 1340’ta kapanmıştır.",
        "Çukur tam 1340’ta açılmıştır.",
        "Yandaki eski tabaka 1340’tan sonra birikmiştir."
      ],
      "answer": 1,
      "explanation": "Sikke önce basılır, sonra dolguya girer. Çukurun ilk açıldığı gün ile doldurulduğu gün aynı olmak zorunda değildir."
    },
    {
      "question": "Kendi içinde sıralı üç birim ile kendi içinde sıralı iki birim birbirine değmiyor. Her kolun iç sırası korunursa beş birimi eskiden yeniye kaç farklı biçimde dizebilirsin?",
      "options": [
        "2 sıra",
        "5 sıra",
        "10 sıra",
        "120 sıra"
      ],
      "answer": 2,
      "explanation": "Her kolun iç sırası sabittir; serbest olan yalnız iki kolun birbirine karışmasıdır. Beş yerden ikisini ikinci kola ayırmak C(5, 2) = 10 yolla olur. Sayfadaki kesitte duvar kolu (7, 5, 6) ile çukur kolu (10, 9) tam böyledir ve matris 10 sıralama gösterir; 120 = 5! hiçbir ilişki bilinmeseydi geçerli olurdu."
    },
    {
      "question": "Kalibrasyon eğrisinin düzleştiği bir yerde laboratuvar 2450 BP ölçümünün belirsizliğini ±25 yıldan ±10 yıla indirdi. Bu örnekte %95,4 olasılığı kapsayan takvim aralıkları nasıl değişir?",
      "options": [
        "Aralık 2,5 kat daralır",
        "Aralık biraz daralır ama yüzyıllar genişliğinde kalır",
        "Aralık değişmez",
        "Aralık tek bir yıla iner"
      ],
      "answer": 1,
      "explanation": "2450 BP, Hallstatt platosuna denk gelir. Burada eğri neredeyse yatay olduğu için birbirinden uzak takvim yılları benzer radyokarbon yaşları verir. Sayfada %95,4 aralıklarının toplam genişliği 305 yıldan yalnız 220 yıla iner. Dik bir bölgede (800 ± 25) aynı ölçüm 60 yıllık tek bir aralık verirdi."
    }
  ],
  "next": [
    {
      "href": "derin-zaman-ve-radyometrik-tarihleme.html",
      "title": "Derin Zaman ve Radyometrik Tarihleme: Kayaçların ve Yaşamın Yaşı",
      "why": "Üst üste gelme ilkesinin jeolojideki bulmacaları ve milyonlarca yıllık yaşları ölçen öteki radyometrik saatler."
    },
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma: Rastlantıdan Doğan Yasa",
      "why": "Radyokarbon saatinin altındaki yasa: tek tek rastlantısal bozunmalar nasıl şaşmaz bir üstel azalmaya dönüşür."
    },
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar: Minard, Snow, Nüfus Tahminleri ve Kaynak Eleştirisi",
      "why": "Kazının bittiği yerde yazılı kaynaklar başlar: tarihsel verinin haritalanması, nüfus tahminlerinin belirsizliği ve kaynak eleştirisi."
    },
    {
      "href": "takvimler-ve-zaman-olcumu.html",
      "title": "Takvimler ve Zaman Ölçümü: Jülyen, Gregoryen, Hicrî, Rumî ve Tarih Çevirme",
      "why": "Kal. BP'den MÖ ve MS'ye geçerken kullanılan takvimin kendisi: artık yıl kuralları ve takvimler arasında tarih çevirme."
    }
  ],
  "sources": [
    {
      "title": "Reimer ve ark. (2020) · The IntCal20 Northern Hemisphere Radiocarbon Age Calibration Curve (0–55 cal kBP)",
      "url": "https://www.cambridge.org/core/journals/radiocarbon/article/intcal20-northern-hemisphere-radiocarbon-age-calibration-curve-055-cal-kbp/83257B63DC3AF9CFA6243F59D7503EFF",
      "note": "Sayfadaki kalibrasyon eğrisinin makalesi: kapsam, ağaç halkası kısmı ve Hallstatt platosu (Radiocarbon 62(4), açık erişim, İngilizce)."
    },
    {
      "title": "Wikipedia · Radiocarbon dating",
      "url": "https://en.wikipedia.org/wiki/Radiocarbon_dating",
      "note": "Libby'nin 1949 sonuçları, 5568 ve 5730 yıllık yarı ömürler, 1962 kararı, BP, ayrımlaşma, rezervuar ve bomba karbonu (İngilizce)."
    },
    {
      "title": "Wikipedia · Harris matrix",
      "url": "https://en.wikipedia.org/wiki/Harris_matrix",
      "note": "Matrisin 1973'te Winchester'da doğuşu ve arkeolojik stratigrafinin yasaları (İngilizce)."
    },
    {
      "title": "Wikipedia · Seriation (archaeology)",
      "url": "https://en.wikipedia.org/wiki/Seriation_(archaeology)",
      "note": "Petrie'nin Diospolis Parva şeritleri, bağlamsal ve sıklık seriasyonu, tek tepe varsayımı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Döşemenin altında, döşemeden daha yeni bir sikke nasıl bulunur?",
    "intro": "Bir hanın avlusunda çalışıyorsun. Taşlar 1250’de döşenmiş. Daha derinde bulduğun sikkenin üzerinde 1320 yazıyor. Kazı defterindeki tarihi silmeden önce kesitte nereye bakarsın?",
    "lens": "Kömürün yatay konumunu aklında tut. Aynı hizada soldan sağa ilerlerken toprak şeridi nerede kesiliyor? Sarı çizgiyi izle.",
    "practice": "Sikkeyi iki dolgu arasında taşı",
    "takeaway": "1320’de basılan sikke, 1250’de kapandığı düşünülen sağlam dolguda bir çelişki yaratır. Döşemeyi kesen çukurda ise çukurun ne zaman dolmuş olabileceğini sınırlar. Bir tarihi kullanırken önce nesnenin hangi olaya bağlandığını göster."
  },
  "moments": {
    "Kesintisiz tabaka": {
      "at": 650,
      "question": "Kömürün iki yanındaki kahverengi şeridi takip et. Üstteki açık renkli şerit nerede sona eriyor?",
      "description": "İki şerit de kesitin bir kenarından ötekine doğru uzanıyor. Kömür kahverengi tabakanın içinde kaldı."
    },
    "Sonradan açılmış çukur": {
      "at": 650,
      "question": "Kömür görünmeden önce üstteki açık renkli şeride ne oldu?",
      "description": "Çukur açılırken şerit ortadan kesildi. İki yandaki açık renkli parçalar zaten oradaydı. Kömür henüz yerleşmedi."
    }
  }
};
