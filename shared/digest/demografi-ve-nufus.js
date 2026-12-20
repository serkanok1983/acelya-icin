window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["demografi-ve-nufus"] = {
  "slug": "demografi-ve-nufus",
  "title": "Demografi: Nüfusu Ölçmek, Anlamak, Öngörmek",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Doğum defterindeki on bir çocuğu otuz yıl izle. Kasabaya yeni gelenlerle ayrılanları değiştir. Toplam aynı kalırken listedeki kişiler nasıl değişiyor?",
  "hook": "On biri de hayatta. Kasabada neden yalnız dokuzunu bulduk? Otuz yıl önce kasabanın doğum defterine on bir bebek kaydedildi. Bugün o defterle kapı kapı dolaşıyorsun. İki kişinin izini bulmak için başka hangi kayda bakarsın?",
  "predict": "Otuzuncu yaş günlerinde ilk listedeki on bir kişiden kaçı kasabada, kaçı başka bir yerde yaşıyor olacak? Çizgilerde hangi işareti arayacaksın?",
  "transfer": {
    "prompt": "Bir adada yıl başında 80, sonunda 83 kişi yaşıyor. Dört bebek doğdu ve bir kişi öldü. Bir arkadaşın adaya kimsenin gelip gitmediğini söylüyor. Ona hangi ikinci olasılığı gösterirsin?",
    "answer": "Doğumlarla ölümlerin farkı 3. Toplam artış da 3 kişi olduğundan net göç sıfır. İki kişi gelmiş ve iki kişi ayrılmış olabilir. Hareket olup olmadığını görmek için yıl içindeki giriş ve çıkışları ayrı sayarım."
  },
  "bigIdea": "Kasabanın doğum defteri belirli bir yılda burada doğanları, güncel adres listesi ise bugün burada oturanları gösterir. İki listenin uzunluğu kadar iki listede de yer alan kişilerin sayısı bilgi verir.",
  "story": [
    "Bir sınıfın eski fotoğrafını buldun. Bugün aynı okulun aynı sınıfına girersen benzer yaştaki başka çocukları görürsün. Fotoğraftaki yüzlerin peşine düşersen bu kez farklı şehirlerde yaşayan yetişkinlere ulaşabilirsin. İlk araştırma belirli bir yaşı iki ayrı dönemde karşılaştırır. İkincisi aynı kişilerin zaman içindeki yolunu izler.",
    "Nüfus kayıtlarında da önce bu ayrımı yap. <strong>Doğum kuşağı</strong>, belli bir dönemde doğanların oluşturduğu topluluktur. Her yılın ilk gününde kasabadaki otuz yaşındakileri sayarsan her seferinde başka bir kuşağı yakalarsın. Otuz yıl önce burada doğanları tek tek ararsan kent dışına taşınanları da hesaba katman gerekir. Üstelik kasabaya başka yerden gelen yaşıtlar ilk listende yoktur.",
    "Eski kayıtlardan yaşam süresini çıkarmaya çalışan araştırmacılar bu ayrımı başka bir yoldan öğrendi. John Graunt 1662’de Londra’nın ölüm cetvellerinde eksik olan yaş bilgisini dolaylı yoldan kestirmeye çalıştı. Edmond Halley 1693’te Breslau’da derlenen yaş kayıtlarından yararlandı. Bugün bir yaşam tablosunu okurken yine aynı soruyu sorabilirsin. İzlenen insanların ömürlerini mi görüyorum, yoksa bir dönemin yaşa göre ölüm hızlarından bir ömür mü kuruyorum?",
    "Kuşakların büyüklüğü geleceğe de iz bırakır. Kalabalık bir çocuk kuşağı yetişkinliğe ulaştığında kişi başına doğum sayısı düşse bile toplam doğumlar bir süre yüksek kalabilir. Nijerya ve Japonya deneyinde bu <strong>nüfus ivmesini</strong> arayacaksın. Başlangıç değerleri BM’nin 2024 tarihli Dünya Nüfus Beklentileri dizisinden gelir. Deneydeki gelecek yılları ise senin varsayımlarına göre sayfanın modeli hesaplar."
  ],
  "core": [
    {
      "heading": "Kişilerin izini sür",
      "body": "Aynı dönemde doğanlara <strong>doğum kuşağı</strong> denir. Bu kuşağın içinden kasabada doğan on bir kişiyi seçtin. Taşınan kişi ilk listede kalır. Bugünkü kasaba nüfusunu sayarken ise yeni adresi başka yerdeyse onu dışarıda bırakırsın.",
      "formula": "Bölgedeki yeni nüfus = ilk nüfus + doğumlar − ölümler + gelenler − gidenler",
      "formulaNote": "Bütün terimleri aynı sınırlar ve aynı zaman aralığı için say. Belli bir doğum kuşağını doğumundan sonra izlediğinde o kuşağa yeni doğum eklenmez.",
      "more": "Bir kuşağı beş yıl ileri taşı",
      "further": [
        "Bir bölgede beş yıl önce 10–14 yaşında olanlardan hayatta kalanlar şimdi 15–19 yaşındadır. Bu gruptan bölgeyi terk edenleri çıkar, aynı yaştan yeni gelenleri ekle. En küçük yaş grubu için ayrıca bu dönemde doğup hayatta kalan çocukları hesaba kat. Her yaş grubunu aynı işlemlerden geçirince bir <strong>kuşak-bileşen projeksiyonu</strong> elde edersin. Göçü sıfır, ölümlülüğü sabit tutup doğurganlığı bir anda yenileme düzeyine getir. Nüfusun uzun dönemde yaklaştığı büyüklüğün başlangıç nüfusuna oranı ivmeyi verir. Bu oran birin üzerindeyse ilk yaş yapısı büyümeyi sürdürmeye yeter."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Değişimi ve hızı ayır",
      "body": "Bir kasabaya bir yılda 20 kişi gelir ve 15 kişi ayrılırsa <strong>net göç</strong> 5 kişidir. Nüfus değişimini bulmak için buna doğanlarla ölenlerin farkını da ekle. İki kasabada aynı sayıda bebek doğabilir. Daha küçük kasabada her bin kişiye daha çok doğum düşer.",
      "formula": "KDH = 1000 × Σ (₅Fₓ / 1000) × W<sub>x</sub> / P",
      "formulaNote": "₅Fₓ: x–x+5 yaşındaki kadınların doğurganlık hızı (‰); Wₓ: o yaştaki kadın sayısı; P: toplam yıl ortası nüfus.",
      "more": "Kaba doğum ve ölüm hızlarını hesapla",
      "further": [
        "<strong>Kaba doğum hızı</strong> (KDH) bir yıldaki doğumların yıl ortası nüfusa oranıdır, 1000 kişi başına. Paydada doğurma çağında olmayan çocuklar ve yaşlılar da vardır; bu yüzden KDH kadınların davranışı kadar nüfusun yaş yapısını da ölçer. Sayfa bunu doğrudan sınatır: Türkiye 2023'ün yaşa özel doğurganlık hızlarını Türkiye'nin kendi kadın nüfusuna uygulayınca yılda 1,07 milyon doğum ve KDH 12,24 ‰ çıkar (BM'nin yayımladığı 12,28); aynı hızları Japonya 2023 nüfusuna uygulayınca 8,01 ‰, Nijerya 2023'e uygulayınca 11,80 ‰. Japonya'nın kadınları yaşlıdır; Nijerya'nın nüfusunun %41,5'i 15 yaşın altındadır ve henüz doğurmaz. Kaba ölüm hızının yaşlanmayla yükselmesi de aynı paydanın öbür yüzüdür."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yaşa göre karşılaştır",
      "body": "İki kasabanın birinde genç yetişkinler, ötekinde yaşlılar çoğunlukta olsun. Her yaşta çocuk sahibi olma sıklığı aynı kalsa bile doğum sayıları farklı çıkabilir. Hangi farkın yaş yapısından geldiğini görmek için önce aynı yaş dilimindeki kişileri karşılaştır.",
      "formula": "TDH = 5 × Σ ₅Fₓ / 1000   (x = 10, 15, …, 50)",
      "formulaNote": "Ortalama doğurma yaşı Σ(x + 2,5)·₅Fₓ / Σ₅Fₓ: Türkiye 2023'te 29,2 yaş.",
      "more": "Yaşa özel hızlardan toplam doğurganlığa geç",
      "further": [
        "<strong>Toplam doğurganlık hızı</strong> (TDH), yaşa özel hızların toplamının 5 katıdır, çünkü her yaş grubu 5 yıl sürer. Anlamı: bir kadın bugünkü hızları bütün doğurganlık çağı boyunca yaşasaydı doğuracağı ortalama çocuk sayısı. Bu bir <em>dönem</em> ölçüsüdür; gerçek bir doğum kuşağının <em>tamamlanmış</em> doğurganlığı ancak o kuşak 50 yaşını geçince bilinir. İkisi ayrışabilir: kadınlar doğumu ileri yaşlara erteliyorsa, kuşakların toplam çocuk sayısı değişmese bile dönem TDH'si o yıllarda geçici olarak düşük çıkar (<strong>tempo etkisi</strong>). Türkiye 2023 için hızların toplamı 325,7 ‰, TDH 1,629; BM'nin tek yaşlık hızlardan yayımladığı değer 1,625."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir dönemin koşulları sürseydi",
      "body": "Bir yıl boyunca her yaşta görülen ölüm hızlarını bir araya getir. Bu hızlar hep geçerli olsaydı yeni doğan bir grubun kaç üyesi bir sonraki yaşa ulaşırdı? <strong>Yaşam tablosu</strong> bu soruyu her yaş için yineleyerek doğumda beklenen ömrü hesaplamanı sağlar.",
      "formula": "ₙqₓ = n·ₙMₓ / (1 + (n − aₓ)·ₙMₓ),   e₀ = ∫₀^∞ l(x) dx",
      "formulaNote": "Ulusal ve uluslararası kurumların verdiği e₀ bir dönem ölçüsüdür: o yılın hızlarına ömür boyu maruz kalacak varsayımsal bir kuşak.",
      "more": "Yaşam beklentisiyle en sık ölüm yaşını ayır",
      "further": [
        "Girdi, yaşa özel ölüm hızlarıdır: ₙMₓ = ölümler / yıl ortası nüfus. Hız bir olasılık değildir; x yaşına ulaşanın n yıl içinde ölme olasılığı ₙqₓ, aralıkta ölenlerin orada geçirdiği ortalama süre aₓ ile bulunur. Ardından zincir kurulur: hayatta kalanlar lₓ, ölümler ₙdₓ, yaşanan kişi-yıllar ₙLₓ, kalan toplam Tₓ ve kalan ömür eₓ = Tₓ / lₓ. Doğumda yaşam beklentisi e₀, l(x) eğrisinin altındaki alandır; bir <em>ortalamadır</em> ve bebek ölümleri yüksekken ölümler iki yerde yığılır: ilk yıllarda ve yaşlılıkta. Türkiye 1950'de (WPP 2024'ten kurulan tablo) e₀ 47,61 yıl (BM 47,29), ama 1 yaşına ulaşan birinin kalan ömrü 57,33 yıl, yani beklenen ölüm yaşı 58,33; bu tablonun kurgusal kuşağında ölenlerin yarısı 61,3 yaşından sonra ölür. e₀ \"insanlar 47 yaşında ölürdü\" demek değildir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yenilenme düzeyinde de büyüme olabilir",
      "body": "Gençlerin çok olduğu bir ülkede kadın başına doğum sayısı yenilenme düzeyine inse bile doğumlar bir süre ölümlerden fazla olabilir. Çünkü anne olabilecek yaşlara giren kuşaklar kalabalıktır. Başlangıçtaki yaş yapısının sonraki yıllarda da nüfusun büyüklüğünü etkilemesine <strong>nüfus ivmesi</strong> denir.",
      "formula": "NRR = (100 / (100 + oran)) × Σ (₅Fₓ / 1000) × ₅Lₓ;  yenileme TDH'si = TDH / NRR",
      "formulaNote": "₅Lₓ'yi l(A) × 5 ile yaklaşıkla (A: ortalama doğurma yaşı) ve yenileme ≈ (100 + oran) / (100 · l(A)) elde et.",
      "more": "Aynı doğurganlıkta iki farklı yenileme eşiği",
      "further": [
        "Bir kuşağın kendini yenilemesi için her kadının ortalama bir kız çocuk bırakması ve o kızın da doğurma yaşına ulaşması gerekir. <strong>Brüt yeniden üretim hızı</strong> (GRR) yalnız kız doğumları sayar: TDH × kız payı. <strong>Net yeniden üretim hızı</strong> (NRR) ayrıca kızların hayatta kalmasını da hesaba katar: her yaş grubunun hızı, seçilen kadın yaşam tablosunda o yaşlarda geçirilmesi beklenen yıl sayısı ₅Lₓ ile çarpılır. NRR = 1 yapan TDH <strong>yenileme düzeyidir</strong>. Ölüm hiç olmasa ₅Lₓ = 5 olur ve eşik yalnız cinsiyet oranından gelir: (100 + oran) / 100, yani oran 105 iken 2,05. Bugünkü düşük ölümlülük bunu 2,1'e taşır; yüksek ölümlülük 3'ün üstüne çıkarır, doğumda erkek fazlası da yükseltir.",
        "<strong>Aynı doğum sayısı, iki ayrı yenileme eşiği</strong> Bu deneyde Türkiye için beşer yıllık yaş gruplarından hesaplanan 2023 değerlerine göre kadın başına 1,629 doğum ve 100 kız bebeğe karşılık 104,9 erkek bebek var. Ortalama doğurma yaşı 29,2. Bu yaşa ulaşma olasılığı 2023 kadın yaşam tablosunda 0,974, 1950 tablosunda 0,669. Yalnızca sağkalımı değiştirirsen kuşağın kendini yenilemesi için gereken doğum sayısı nasıl değişir?",
        "Doğumlar içinde kızların payını bul. 100 ÷ 204,9 ≈ 0,488. Kadın başına ortalama kız doğumu 1,629 × 0,488 ≈ 0,795 eder.",
        "Önce bütün doğumları ortalama doğurma yaşında gerçekleşmiş gibi düşün. 2023 için 0,795 × 0,974 ≈ 0,774 bulursun. Sayfadaki tam hesap her yaşın katkısını ayrı değerlendirir ve 0,773 verir.",
        "Net yeniden üretim hızı 1 olunca yenilenme sağlanır. Yaklaşık eşik 1 ÷ (0,488 × 0,974) ≈ 2,10 doğumdur. Yaşa göre ayrıntılı hesapta 2,11 çıkar.",
        "Şimdi yalnız sağkalım katsayısını değiştir. 1950 tablosuyla 1 ÷ (0,488 × 0,669) ≈ 3,06 olur. Ayrıntılı hesabın verdiği 3,07 ile karşılaştır.",
        "Yaşa göre doğum örüntüsünü koruduğun hâlde yenileme eşiği 2,11’den 3,07’ye çıktı. Doğurma yaşlarına ulaşanların payı azaldıkça aynı yenilenmeyi sağlamak için gereken doğum sayısı artar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce hızın paydasını seç. Sonra yaşa göre değişen doğum ve ölüm hızlarını incele. En sonda iki yaş piramidini aynı varsayımlarla ileri taşı. <a href='#nufus-ivmesi-atolyesi'>Hangi ülkenin nüfusu 80 yılda artar?</a> Tahminini piramitlerdeki iki gözleme dayandır.",
    "experiments": [
      {
        "title": "Doğurganlık ve yenilenme eşiği",
        "predict": "Türkiye’nin 2023 yılına ait yaşa özel doğurganlık hızlarını koru. Kadınların yaşa göre ölüm hızlarını 1950 düzeyine getirdiğinde yenilenme eşiği aynı kalır mı?",
        "do": "Hızlar ve doğurganlık bölümünde dokuz değeri topla, 5 ile çarp ve 1000’e böl. Bulduğun değeri denetle. Sonra kadın ölüm düzenini Türkiye 1950 yap. Doğumda cinsiyet oranını 120’ye getirip değişimi gözle.",
        "observe": "Toplam 325,7 ‰; 1,63 yazınca \"Doğru: 5 × 325,7 / 1000 = 1,629\" der (BM WPP 2024: 1,625). 0,326 yazarsan 5 ile çarpmayı unuttuğunu söyler. Varsayılan durumda GRR 0,795, NRR 0,773, yenileme düzeyi 2,11 (kadın e₀ 79,9). Türkiye 1950 ölüm düzeninde NRR 0,531'e düşer, yenileme düzeyi 3,07 olur; cinsiyet oranı 120'de 3,29'a çıkar.",
        "explain": "Doğurganlık hızları aynı kaldı; değişen, kızların doğurma yaşına ulaşma olasılığıdır. 1950 tablosunda bir kız çocuğun ortalama doğurma yaşına (29,2) ulaşma olasılığı yaklaşık 0,67, 2023'te 0,97: yenileme düzeyi aşağı yukarı bu olasılıkla ters orantılı büyür. \"2,1\" bir doğa sabiti değil, düşük ölümlülüğün ve 105 civarındaki cinsiyet oranının sonucudur.",
        "id": "deney-tdh-yi-elle-topla-yenileme-duzeyini-kaydir"
      },
      {
        "title": "Birinci yaş gününün etkisi",
        "predict": "Türkiye 1950 tablosunda beş yaş öncesindeki ölümleri sıfırlarsan doğumda yaşam beklentisi ne kadar artar? Aynı denemeyi 2023 için yapınca ne beklersin?",
        "do": "Yaşam tablosunda iki cinsiyeti birlikte incele. Önce Türkiye 1950’yi seç. 0–4 yaş ölüm hızı çarpanını 1’den 0’a indir. İki değeri yaz. Çarpanı geri alıp Türkiye 2023 ile tekrarla.",
        "observe": "Türkiye 1950: e₀ 47,61 yıl (BM 47,29), e₁ 57,33 (yaş olarak 58,33), ortanca ölüm yaşı 61,3, 5 yaş üstünde en çok ölüm 80–89 aralığında, q₀ 184,4 ‰. Çarpan 0'da e₀ 68,24'e çıkar: yirmi yıldan fazla. Türkiye 2023'te e₀ 77,21'den 78,21'e, yalnız bir yıl artar.",
        "explain": "Ölüm yoğunluğu iki tepelidir: bebeklikte ve yaşlılıkta. Ortalama ikisinin arasına düşer ve o yaşta ölen pek azdır. Bebeklik ölümleri yüksekken her bebek ölümü ortalamadan onlarca yıl siler; bu yüzden geçmişteki düşük e₀ değerleri, yetişkinlerin genç öldüğü anlamına gelmez. 1 yaşına ulaşanın beklenen ömrünün doğumdakinden uzun olması da aynı nedenden.",
        "id": "deney-e0-kirklarin-sonundaysa-insanlar-kac-yasinda-olurdu"
      },
      {
        "title": "İki ülkede değişim sırası",
        "predict": "Doğum ve ölüm hızları düşerken her ülkede önce aynı hız mı değişir? İki çizgi arasında ne arayacaksın?",
        "do": "Demografik geçiş bölümünde İsveç için 1850 yılını incele. Fransa’da 1850 ile 1900’ü karşılaştır. Sonra Japonya’da 2023 için doğum ve ölüm hızlarını yan yana yaz.",
        "observe": "İsveç 1850: KDH 32,1, KÖH 15,2, doğal artış 16,9 ‰ (yılda %1,69), aşama \"2: ölüm düştü, doğum yüksek\"; zamanlama \"KÖH < 20: 1858 · KDH < 30: 1885 · doğum 27 yıl sonra\". Fransa 1850: 26,8 ve 17,4, doğal artış 9,3 ‰; 1900'de yalnız 2,9 ‰; zamanlama \"doğum 116 yıl önce\" der (KDH 1829'da, KÖH 1945'te kalıcı olarak eşiğin altına iner). Japonya 2023: KDH 6,0, KÖH 12,3, aşama \"5 (önerilen): doğal azalma\".",
        "explain": "Fransa'da doğurganlık ölümlülükle birlikte, hatta ondan önce düştü; model bir yasa değil, bir ülke grubunun deneyiminden çıkarılmış bir betimlemedir. Aşama okuması sayfanın kendi eşiklerini kullanır; eşikleri değiştirmek aşamayı değiştirir. Japonya'nın kaba ölüm hızının yükselmesi ise ölümlülüğün artışı değil, yaşlanmadır.",
        "id": "deney-model-mi-seri-mi-isvec-fransa-japonya"
      },
      {
        "title": "Bir kuşaktan diğerine nüfus ivmesi",
        "predict": "Bugün göç dursa ve doğurganlık yenilenme düzeyine inse, Nijerya ve Japonya’nın nüfusu seksen yıl sonra bugünkü büyüklüğünü korur mu?",
        "do": "İki ülkenin 2023 piramitlerini incele. Projeksiyonda Nijerya ve Japonya’yı sırayla seç. Her seferinde “Hemen yenileme düzeyi, göç yok” düğmesini kullan. Son nüfusları kendi başlangıç değerleriyle karşılaştır.",
        "observe": "Modelde Nijerya 2103’te yaklaşık 330,53 milyona ulaşıyor. Başlangıca göre artış %45. Japonya ise aynı dönemde küçülerek 92,29 milyona iniyor.",
        "explain": "Doğum sayısını hem yaşa özel doğurganlık hem o yaşlardaki kadın sayısı belirler. Nijerya’da genç ve kalabalık kuşaklar doğurma yaşına girerken Japonya’da aynı yaşa daha küçük kuşaklar ulaşıyor. Bunlar seçtiğin koşullar altında elde edilen sonuçlar.",
        "id": "deney-yenileme-duzeyinde-buyuyen-nufus"
      }
    ]
  },
  "wow": [
    {
      "title": "Daha uzun yaşayan, daha çok ölen ülke",
      "body": "WPP 2024'e göre Japonya'da kaba ölüm hızı 1975'te binde 6,4, 2023'te binde 12,3; aynı dönemde doğumda yaşam beklentisi 74,4'ten 84,7'ye çıktı. Her yaşta ölümlülük düştü, ama nüfusun çok daha büyük bir kısmı ölümün sık olduğu yaşlara geldi. 2023'te Japonya'nın nüfusunun %29,6'sı 65 yaşında ya da daha yaşlı."
    },
    {
      "title": "Sıfır net göçte bile adresler değişir",
      "body": "Bir kasabaya bir yılda yüz kişi gelip yüz kişi ayrılırsa net göç sıfır çıkar. Gelenlerin hepsi çocuk, ayrılanların hepsi yetişkinse toplam aynı kalırken nüfus piramidinin biçimi değişir."
    },
    {
      "title": "Bugün yenilense de yüzde 45 büyüyen nüfus",
      "body": "Keyfitz'in 1971'de <em>Demography</em> dergisinde nasıl ölçüleceğini gösterdiği nüfus ivmesi sayfanın modelinde açıkça görünür: Nijerya'da doğurganlık 2023'te bir anda yenileme düzeyine (2,60) inse ve göç olmasa, nüfus 2083'e dek büyür ve 2103'te 330,53 milyon olur, 2023'ün %45 üstünde. Türkiye'nin ivmesi 1,169, Japonya'nınki 0,744: aynı TDH, farklı yaş yapısıyla zıt yönlere götürür."
    }
  ],
  "worked": {
    "title": "Mezun buluşmasında kaç sandalye gerekir?",
    "prompt": "İlk listede on bir kişi var. İki kişi başka kasabaya taşındı. Aynı yaşta üç kişi buraya geldi. Herkes hayatta. Bugün kasabada yaşayan bu yaştaki herkes çağrılırsa kaç sandalye gerekir? İlk listedekilerden kaçı orada olacak?",
    "steps": [
      "İlk listede kalanları say. On bir kişiden ikisi ayrıldığı için dokuz kişi hâlâ kasabada.",
      "Yeni gelen üç kişi de o yaşta. Bugünkü adres listesinde 9 + 3 = 12 kişi var.",
      "İki listedeki adları karşılaştır. Toplam bir arttı ama üç kişi geldi ve iki kişi ayrıldı. Beş kişinin adresi değişti."
    ],
    "result": "On iki sandalye gerekir. İlk listeden gelenler dokuzunu doldurur. Net göçü bilmek sandalye sayısına yetti. Davetiyeleri yazmak içinse kişilerin adlarına ihtiyacın var."
  },
  "misconceptions": [
    {
      "myth": "Ortaçağda ya da 1950'de yaşam beklentisi 45 civarındaysa, insanlar genellikle 45 yaşında ölürdü.",
      "truth": "e₀ bir ortalamadır ve bebeklik ölümleri yüksekken iki tepeli bir dağılımın ortasına düşer. Türkiye 1950'nin tablosunda e₀ 47,61, ama ölenlerin yarısı 61,3 yaşından sonra ölür ve 5 yaş üstünde ölümlerin en sık olduğu aralık 80–89'dur. 0–4 yaş ölümlerini kaldırınca e₀ yirmi yıl artar."
    },
    {
      "myth": "Kaba ölüm hızı yükseliyorsa sağlık koşulları kötüleşiyor demektir.",
      "truth": "Kaba hızın paydasında bütün nüfus vardır; yaşlanan bir nüfusta her yaşta ölümlülük düşerken kaba ölüm hızı artabilir. Japonya'da 1975'ten 2023'e KÖH binde 6,4'ten 12,3'e çıktı, e₀ ise 74,4'ten 84,7'ye. Sağlık düzeyini karşılaştırmak için yaşa özel hızlar ya da yaş yapısından bağımsız olan e₀ kullanılır."
    },
    {
      "myth": "TDH yenileme düzeyinin altına inince nüfus hemen azalmaya başlar.",
      "truth": "Yaş yapısı ağırlıklı gençse nüfus on yıllarca büyümeye devam eder (nüfus ivmesi); göç de toplamı değiştirir. Sayfanın modelinde Türkiye 2023 hızlarıyla bile nüfus 2033'e dek artar (tepe 88,04 milyon), Nijerya yenileme düzeyinde 2083'e dek büyür."
    },
    {
      "myth": "Otuz yaşındakilerin sayısı on birden dokuza düşerse iki ölüm olmuştur.",
      "truth": "Aynı kuşağı izlesen bile göç ve kayıt kapsamı sayıyı değiştirebilir. Üstelik farklı yılların otuz yaşındakilerini sayıyorsan iki farklı doğum kuşağını karşılaştırırsın."
    }
  ],
  "glossary": [
    {
      "term": "Kaba doğum ve ölüm hızı",
      "definition": "Bir yıldaki doğum ya da ölüm sayısının yıl ortası toplam nüfusa oranı, 1000 kişi başına; yaş yapısından etkilenir."
    },
    {
      "term": "Yaşa özel doğurganlık hızı (₅Fₓ)",
      "definition": "x ile x + 5 yaşları arasındaki kadınların bir yılda yaptığı doğumların, o yaştaki kadın sayısına oranı (1000 kadın başına)."
    },
    {
      "term": "Toplam doğurganlık hızı (TDH)",
      "definition": "Yaşa özel hızların toplamının 5 katı; bugünkü hızları ömür boyu yaşayan kurgusal bir kadının ortalama çocuk sayısı."
    },
    {
      "term": "Net yeniden üretim hızı (NRR)",
      "definition": "Bugün doğan bir kız, bir dönemin yaşa özel doğurganlık ve kadın ölüm hızları altında yaşasaydı ortalama kaç kız doğururdu; doğurma yaşlarına ulaşamama olasılığı da hesaba katılır. 1 ise kuşaklar kendini tam yeniler."
    },
    {
      "term": "Yaşam tablosu",
      "definition": "Yaşa özel ölüm hızlarından, varsayımsal bir doğum kuşağının yaş yaş nasıl azaldığını (lₓ, ₙdₓ, ₙLₓ, eₓ) hesaplayan tablo."
    },
    {
      "term": "Dönem ve kuşak ölçüsü",
      "definition": "Dönem ölçüsü tek bir yılın hızlarını kurgusal bir ömre yayar; kuşak ölçüsü aynı yılda doğanların gerçekte yaşadıklarını izler."
    },
    {
      "term": "Bağımlılık oranı",
      "definition": "0–14 ve 65 yaş üstü nüfusun 15–64 yaş nüfusuna oranı × 100; yaş yapısının kaba bir göstergesi."
    },
    {
      "term": "Nüfus ivmesi",
      "definition": "Doğurganlık hemen yenileme düzeyine inse, ölümlülük sabit kalsa ve göç olmasa nüfusun ulaşacağı durağan büyüklüğün bugünkü nüfusa oranı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Üniversitede demografi, sosyoloji, iktisat, halk sağlığı ve istatistik bölümlerinde ayrı bir ders olarak (<strong>Demografiye Giriş</strong>, <strong>Demografik Yöntemler</strong>) okutulur; aktüerya bölümlerinde yaşam tablosu <strong>Hayat Sigortası Matematiği</strong>'nin temelidir, biyoistatistikte aynı fikir <strong>hayatta kalma analizine</strong> (Kaplan–Meier, risk fonksiyonu) dönüşür. Bu sayfanın yaptığı her şey orada kesin tanımlarla yeniden kurulur: hızların paydası olan <em>kişi-yıl</em>, Lexis diyagramında dönem ile kuşağın ayrılması, yaş yapısının etkisini ayıklayan standartlaştırma, kayıtların eksik olduğu ülkelerde dolaylı tahmin yöntemleri ve tempo etkisinin düzeltilmesi.",
      "Matematik tarafında kuşak-bileşen yöntemi bir <strong>doğrusal cebir</strong> problemidir: Leslie matrisinin baskın özdeğeri uzun dönem büyüme hızını, özvektörü kararlı yaş yapısını verir; Lotka'nın kararlı nüfus kuramı bunun sürekli zamanlı biçimidir ve nüfus ivmesi bu kuramdan türetilir. Gerçek projeksiyonlar bir adım daha atar: BM'nin WPP 2024 projeksiyonları doğurganlık ve yaşam beklentisi için olasılıklı modellerden gelir, sonuç tek bir eğri değil bir belirsizlik aralığıdır. Hangi doğurganlık ya da göç düzeyinin \"iyi\" olduğu ise demografinin değil, değerlere dayanan kamusal tartışmanın sorusudur."
    ],
    "topics": [
      "Yaşam tablosu ve hayatta kalma analizi",
      "Kişi-yıl ve Lexis diyagramı",
      "Doğrudan ve dolaylı standartlaştırma",
      "Leslie matrisi ve özdeğerler",
      "Kararlı nüfus kuramı",
      "Tempo etkisi ve kuşak doğurganlığı",
      "Olasılıklı nüfus projeksiyonu"
    ]
  },
  "quiz": [
    {
      "question": "2000’de doğanların göçünü incelemek için hangi iki gruptaki kişileri eşleştirmeye çalışırsın?",
      "options": [
        "2010 ve 2020 sonunda on yaşındakileri",
        "2010 sonunda on, 2020 sonunda yirmi yaşındakileri",
        "2020 sonunda on ve yirmi yaşındakileri"
      ],
      "answer": 1,
      "explanation": "Yaşı takvimle birlikte on yıl artırınca aynı doğum kuşağını izlersin. Kimlerin taşındığını görmek için bireysel kayıtları ve adresleri de eşleştirmen gerekir."
    },
    {
      "question": "Bir mahalleden dört kişi ayrılıyor. Aynı yıl oraya dört kişi taşınıyor. Bu bilgilere dayanarak hangi sonuca varabilirsin?",
      "options": [
        "Yıl sonunda mahallede aynı kişiler oturuyor.",
        "Net göç sıfırdır.",
        "Toplam nüfus sabit kaldı."
      ],
      "answer": 1,
      "explanation": "Gelenlerle ayrılanların farkı sıfır. Doğum ve ölüm sayılarını bilmeden toplam nüfusun sabit kaldığını söyleyemezsin."
    },
    {
      "question": "Bir ülkede doğumda yaşam beklentisi 48 yıl, 1 yaşında kalan ömür (e₁) 57 yıl. Bu nasıl mümkün?",
      "options": [
        "Hesap hatasıdır; kalan ömür yaşla hep azalır",
        "İlk yılda ölümler o kadar yüksektir ki, ilk yılı atlatan biri ortalamada daha uzun yaşar",
        "Bir yaşındaki çocuklar daha iyi beslenir",
        "e₀ kuşak, e₁ dönem ölçüsüdür"
      ],
      "answer": 1,
      "explanation": "e₀, doğanların hepsinin ortalamasıdır; ilk yılda ölen bebekler ortalamayı aşağı çeker. Onları geride bırakan bir yaşındaki çocuğun beklenen ölüm yaşı 1 + e₁ = 58 yıldır. Türkiye 1950'nin tablosunda e₀ 47,61, e₁ 57,33 yıldır; q₀ binde 184."
    }
  ],
  "next": [
    {
      "href": "nufus-ekolojisi.html",
      "title": "Nüfus Ekolojisi: Lojistik Büyüme, Kaos, Leslie Matrisi ve Rekabet",
      "why": "Projeksiyon sekmesinin matris biçimi burada: Leslie matrisinin özdeğeri ve kararlı yaş yapısı, ayrıca lojistik büyüme ve türler arası rekabet."
    },
    {
      "href": "salgin-modelleri-sir.html",
      "title": "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar",
      "why": "4. sekmedeki Zimbabve gibi ölüm hızı geri dönüşlerinin arkasındaki mekanizmaya bir giriş: bir salgının nüfusta yayılması, R₀, sürü bağışıklığı eşiği, rastlantı ve temas ağları."
    },
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar: Minard, Snow, Nüfus Tahminleri ve Kaynak Eleştirisi",
      "why": "Sayımlardan önceki dünya nüfusu tahminleri, belirsizlik aralıkları ve kaynak eleştirisi: Graunt'un cetvellerine sorduğu soruların devamı."
    },
    {
      "href": "regresyon-ve-korelasyon.html",
      "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      "why": "Doğurganlık ile eğitim ya da gelir arasındaki ilişki gibi demografik geçiş tartışmalarındaki iddiaları sınamanın aracı: korelasyon, artıklar ve nedensellik."
    }
  ],
  "sources": [
    {
      "title": "BM Nüfus Bölümü · World Population Prospects",
      "url": "https://population.un.org/wpp/",
      "note": "Sayfanın ülke verilerinin kaynağı (WPP 2024 revizyonu, 1950–2023 tahminleri; sayfa onları Our World in Data'nın 12 Temmuz 2024 sürümü üzerinden kullanır). Her revizyon geçmiş yılları da değiştirir (İngilizce)."
    },
    {
      "title": "Human Mortality Database",
      "url": "https://www.mortality.org/",
      "note": "Gelişmiş ülkelerin ölümlülük verileri ve yöntem protokolü; sayfanın İsveç (1751–) ve Fransa (1816–) ölüm serileri HMD 2025'ten, OWID aracılığıyla (İngilizce)."
    },
    {
      "title": "Our World in Data · Nüfus ve demografi gezgini",
      "url": "https://ourworldindata.org/explorers/population-and-demography",
      "note": "WPP 2024 göstergelerini ülke ve yıla göre gösteren gezgin: yaş gruplarına göre nüfus, doğurganlık, yaşam beklentisi, bağımlılık oranları (İngilizce)."
    },
    {
      "title": "Wikipedia · Demographic transition",
      "url": "https://en.wikipedia.org/wiki/Demographic_transition",
      "note": "Thompson (sayfa 1930 der; American Journal of Sociology'deki “Population” makalesi Mayıs 1929 tarihlidir), Landry, Notestein (1940'lar–1950'ler), Fransa istisnası, Caldwell'in eleştirisi ve ikinci demografik geçiş (Lesthaeghe ve van de Kaa, 1986) (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Göç yok": {
      "at": 600,
      "question": "On sekiz yaş çizgisindeki insanlarla doğum kaydındaki noktaları eşleştir. Kaç iz sınırı aştı?",
      "description": "On bir iz de doğum noktasından on sekiz yaş çizgisine kadar kasabanın içinde kaldı. Sağdaki sayaç sıfır."
    },
    "İki kişi göç ediyor": {
      "at": 600,
      "question": "Yaş çizgisinin tümünü sayınca kaç kişi var? Sağdaki iki izi hangi soru için dışarıda bırakırsın?",
      "description": "On sekiz yaş çizgisi sınırın iki yanında da sürüyor. Soldaki dokuz kişi kasabada yaşıyor. Sağdaki iki kişi taşındı ama on birinin de doğum kaydı duruyor."
    }
  },
  "reading": {
    "question": "On biri de hayatta. Kasabada neden yalnız dokuzunu bulduk?",
    "intro": "Otuz yıl önce kasabanın doğum defterine on bir bebek kaydedildi. Bugün o defterle kapı kapı dolaşıyorsun. İki kişinin izini bulmak için başka hangi kayda bakarsın?",
    "lens": "Her çizgi bir kişinin yaşamını izliyor. Yaş yukarı doğru artıyor. On sekiz yaş çizgisinde dur. Kesik sınırın iki yanındaki insanları ayrı ayrı say.",
    "practice": "İki nüfus listesini karşılaştır",
    "takeaway": "On bir kişiden ikisi taşındığı için kasabada dokuzunu buldun. Başka iki kişi gelince toplam yine on bir olabilir. Bir nüfus sayısını açıklarken önce kimi, nerede ve hangi tarihte saydığını belirt. Sonra değişimi doğum, ölüm ve göç kayıtlarıyla sınayabilirsin."
  }
};
