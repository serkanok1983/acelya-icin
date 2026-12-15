window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karbon-dongusu-ve-rezervuarlar"] = {
  slug: "karbon-dongusu-ve-rezervuarlar",
  predict: "Sarı işaret yapraktan ayrıldıktan sonra hangi yolu izler? Hangi aşamada yeniden bir karbondioksit molekülünün parçası olur?",
  transfer: {
    "prompt": "Bir derenin kıyısında ağaçlardaki karbon 60 ton, yerdeki yapraklar ve topraktaki karbon 40 ton. Ağaçlardan 3 ton karbon yapraklarla yere iniyor. Dere bu yaprakların taşıdığı karbonun 1 tonunu alanın dışına sürüklüyor. Ormanın iki deposunda ne kadar kalır? Bu bilgilerle havaya ne kadar karbon geçtiğini söyleyebilir misin?",
    "answer": "Başka geçiş yoksa ağaçlarda 60 − 3 = 57 ton, yerde 40 + 3 − 1 = 42 ton kalır. Ormanın toplamı 99 ton. Kaybolan bir tonu dere taşıdı. Bu kaydı kullanarak havaya bir ton karbon salındığı sonucuna varamam. Bunun için havayla alışverişi ayrıca ölçmeliyim."
  },
  title: "Karbon Döngüsü: Rezervuar, Akı ve Kalma Süresi",
  field: "Yer ve Çevre Bilimleri",
  level: "Lise–Lisans",
  minutes: 32,
  tagline: "Bir karbon atomunun havadan yaprağa gidip dönüşünü izle. Bir yılda yüzlerce gigaton karbon yer değiştirirken atmosferdeki toplam nasıl aynı kalabilir?",
  moments: {
    "Toprağa, ardından havaya": {
      "at": 670,
      "question": "Sarı noktanın toprak çizgisine göre yeri ve üzerindeki yaprak hangi geçişi gösteriyor? Henüz hangi geçişi görmedin?",
      "description": "Kahverengi yaprak toprağa düşmüş. C işareti yaprağın içinde, yeşil sınırın altında ve yanında iki oksijen atomu yok."
    },
    "Doğrudan solunuma": {
      "at": 670,
      "question": "Sarı noktanın yanına dönen iki kırmızı işaret neyi gösteriyor? İzlediğin yol boyunca karbonun toprağa uğrayıp uğramadığını nasıl anladın?",
      "description": "Yaprak dalda. Yeşil sınırın üstündeki iz, C işaretinin iki oksijen atomuyla birleştiği havaya uzanıyor."
    }
  },
  hook: "Bir ağacın yaprağında, yazın havadan aldığı tek bir karbon atomunu işaretlediğini düşün. Sonbaharda o atomu yeniden havada buldun. Arada toprağa uğradığını söyleyebilir misin?",
  bigIdea: "Yaprağın düşmesi ağacın karbonunu azaltır. Ağacı ve toprağı birlikte sayarsan bu geçiş içeride kalır. Karbonun nerede biriktiğini anlamanın ilk adımı, ölçtüğün alanın sınırını çizmektir.",
  story: [
    "İlk yol yaprağın üzerinde başlıyor. Fotosentez sırasında bitki havadaki karbondioksitten aldığı karbonu şekerin yapısına katar. Bu şekerin bir bölümü bitkinin kendi solunumunda kullanılır. O zaman işaretlediğin atom, yaprak hâlâ daldaysa bile karbondioksitle havaya dönebilir.",
    "Aynı karbon, yaprağın hücre duvarındaki selüloza da katılabilir. Bu kez sonbaharda yaprakla birlikte toprağa iner. Dökülen yaprakları parçalayan canlılar solunum yaparken karbonun bir bölümünü karbondioksit olarak geri verir. Bir bölümü de uzun süre toprakta kalabilir. Çizimdeki eşit oynatma süreleri bu iki yolun ne kadar sürdüğünü ölçmez.",
    "Şimdi bir orman alanının çevresine bir sınır çiz. Daldaki yaprak da toprağa düşen yaprak da bu sınırın içinde. Bitkiyle toprağı birlikte sayıyorsan yaprak döküldüğünde ormanın toplam karbonu değişmez. Yalnızca ağaçları sayıyorsan aynı olay bir kayıptır. Bu yüzden bir karbon hesabı önce <strong>neyi saydığına</strong> karar vermekle başlar.",
    "Dünya ölçeğinde aynı hesabı atmosfer, yüzey okyanusu, kara ve fosil yakıt depoları için yapabilirsin. Bu kez tek bir atomun çizdiği yol yerine her sınırdan geçen toplam karbonu izlersin. Bir deponun çıkışı, başka bir deponun girişidir. Aynı geçişi iki kez sayıp saymadığını görmek için en sonunda bütün depoları topla."
  ],
  core: [
    {
      "heading": "Bir fotoğraf ile bir yıllık kayıt",
      "body": "Bir <strong>rezervuar</strong> karbon deposudur. Bir anda içindeki karbon miktarına <strong>stok</strong>, birim zamanda sınırdan geçen miktara <strong>akı</strong> denir. Örneğin bir ormanda 100 ton karbon varken bitkiler yılda 8 ton karbon alıp canlılar solunumla 6 ton geri verebilir. Başka geçiş yoksa bir yıl sonra 102 ton sayarsın.",
      "more": "Ton ile ton/yıl nasıl toplanır?",
      "further": "Önce ortalama akıyı süreyle çarp. Yılda 8 tonluk akı yarım yılda 4 ton taşır. Küresel hesaplarda 1 gigaton karbon (GtC) bir milyar ton karbondur. Karbondioksitteki oksijeni bu kütleye katmayız.",
      "advancedFormula": true,
      "formula": "Stok değişimi = (ortalama giriş akısı − ortalama çıkış akısı) × süre"
    },
    {
      "heading": "Stok sabitken de karbon taşınır",
      "body": "Atmosferden yılda 80 GtC okyanusa, 120 GtC karaya geçsin. İki depo aldığını geri verirse atmosferin yıllık çıkışı da girişi de 200 GtC olur. Tek tek atomlar değişirken toplam sabit kalabilir.",
      "more": "Dengeye fosil yakıt salımı ekle",
      "further": "Fosil yakıtlardan yılda 5 GtC daha eklersen aynı çıkışla bir yılda atmosfer 5 GtC kazanır, fosil deposu 5 GtC kaybeder. Dört depoyu topladığında bu iki değişimin birbirini götürdüğünü görürsün."
    },
    {
      "heading": "Bir atomun süresi, bir salımın payı",
      "body": "Dengede, iyi karışmış bir depoda stoku toplam çıkış akısına böl. Bulduğun <strong>ortalama kalma süresi</strong> bir atomun o depoda geçirdiği zamanı anlatır. Havadaki net artışı aynı dönemdeki insan kaynaklı salıma bölersen <strong>kalım oranını</strong> bulursun. Bu ikinci sayı bir paydır.",
      "more": "4,35 yıl ile %45 ne anlatıyor?",
      "further": "870 GtC’lik bir depodan yılda 200 GtC çıkarsa süre 870/200 = 4,35 yıl olur. Başka bir hesapta 50 GtC salıma karşılık atmosferde 22,5 GtC artış ölçersen pay 22,5/50 = %45 çıkar. Atmosferden çıkan karbon geri dönebilir. Bu yüzden fazladan salınan karbonun etkisinin ne kadar süreceğini ilk bölme işleminden öğrenemezsin.",
      "advancedFormula": true,
      "formula": "τ = stok / toplam çıkış akısı · α = net atmosfer artışı / toplam salım"
    }
  ],
  lab: {
    "intro": "Bir yıllık hesapta dört deponun toplamını kontrol et. Ardından <a href='#kalma-suresi-atolyesi'>kalma süresini tahmin et</a>. Son hesapta on yıllık salımın ne kadarının havada biriktiğini bul. Sonuçlardan hangisini yılla, hangisini yüzdeyle ifade ediyorsun?",
    "experiments": [
      {
        "title": "İki yönde eşit akış",
        "predict": "Okyanusa yılda 80 GtC, karaya 120 GtC gidiyor. Her biri aldığını geri veriyor. Fosil salımı sıfırsa atmosferin yıl sonu stoku kaç GtC olur?",
        "do": "Rezervuarlar bölümünde fosil emisyonunu 0’a getir. İki akıyı 80 ve 120’de bırak. Veri tablosunu aç.",
        "observe": "Atmosferde 870, okyanusta 900, karada 2.500, fosil deposunda 1.000 GtC kalır. Her deponun değişimi sıfırdır.",
        "explain": "Atmosferden 200 GtC çıktı, aynı yıl 200 GtC geri geldi. Toplam değişmediği hâlde iki yönde de karbon taşındı.",
        "id": "deney-e-0-iken-stoklar-neden-sabit"
      },
      {
        "title": "Beş gigatonun kaynağı",
        "predict": "Diğer akılar dengedeyken fosil salımını yılda 5 GtC’ye çıkarırsan hangi deponun artışı hangi deponun azalışına eşit olur?",
        "do": "Rezervuarlar bölümünde fosil emisyonunu 5’e getir. Başlangıç ve bitiş sütunlarını topla.",
        "observe": "Atmosferdeki miktar 875 GtC’ye yükseldi, fosil deposu 995 GtC’ye indi. İki sütunun toplamı da 5.270 GtC.",
        "explain": "Karbon bir depodan ötekine geçti. Yalnız atmosferi sayarsan 5 GtC artış görürsün. Dört depoyu birlikte sayarsan artış sıfırdır.",
        "id": "deney-emisyon-yalniz-atmosferi-sisirir"
      },
      {
        "title": "Aynı stok, iki kat çıkış",
        "predict": "870 GtC’lik stoku sabit tutup yıllık çıkışı 200 GtC’den 400 GtC’ye yükseltirsen bir atomun ortalama kalma süresi nasıl değişir?",
        "do": "Kalma süresi bölümünde ilk değerleri kullan. Tablodaki iki çıkış hızına ait süreleri karşılaştır.",
        "observe": "Ortalama süre ilk durumda 4,35 yıl, ikinci durumda yaklaşık 2,18 yıl. İkinci çubuk ilkinin yarısı kadar.",
        "explain": "870’i önce 200’e, sonra 400’e böl. Pay aynı kalıyor. Payda iki katına çıktığı için süre yarıya iniyor.",
        "id": "deney-olcumu-ve-cikisi-iki-katina-cikarmak"
      },
      {
        "title": "Üç depoda on yıllık birikim",
        "predict": "Her yıl 5 GtC salınırsa on yılda ne kadar karbon eklenir? Kalım oranı 0,45 ise atmosfer ne kadarını tutar?",
        "do": "Havadaki kalım bölümünü ilk değerlerine döndür. Üç depodaki artışı ve toplamı karşılaştır.",
        "observe": "Atmosferdeki artış 22,5 GtC. Okyanus ve karanın her birinde 13,8 GtC görünüyor. Toplam salım 50 GtC.",
        "explain": "Kalan 27,5 GtC ikiye bölündüğünde her depoya 13,75 GtC düşer. Okumalarda son basamak yuvarlandığı için görünen sayıların toplamı 0,1 GtC fazla çıkar.",
        "id": "deney-0-45-ile-on-yillik-birikim"
      }
    ]
  },
  wow: [
    {
      "title": "Yaprak düştü, stok değişmedi",
      "body": "Ağaç 10 gram karbon içeren bir yaprağını kaybetti. Yaprak ormanın zeminindeyse ağaç ve zemin birlikte hâlâ aynı miktarı taşır. Bir dere yaprağı ormanın dışına sürüklerse bu kez toplam da değişir."
    },
    {
      "title": "Fosil karbonun yaşı bir iz bırakır",
      "body": "Karbonun radyoaktif izotopu <sup>14</sup>C zamanla bozunur. Milyonlarca yıl önce canlıların dokularında bulunan karbon fosil yakıta dönüştüğünde ölçülebilir <sup>14</sup>C neredeyse kalmaz. Bu karbonun havaya karışması atmosferdeki <sup>14</sup>C oranını düşürür."
    },
    {
      "title": "Okyanusta iki yönlü geçiş",
      "body": "Bir yılda sudan havaya 78 GtC, havadan suya 80 GtC geçtiğini düşün. Okyanus bu süre boyunca karbon salmış olsa bile yıl sonunda 2 GtC kazanır. Net karbon tutan böyle bir depoya yutak denir."
    }
  ],
  reasoning: [
    {
      "title": "Görünmeyen trafik",
      "example": "Aynı büyüklükte iki ormanın her birinde 100 birim karbon var. Yıl boyunca birine 12 birim karbon girip 12 birim çıkıyor. Diğerinde bu iki miktar da 24 birim.",
      "prompt": "Yalnızca yıl sonu stoklarını bilen biri iki ormanı ayırt edebilir mi? Hangi ek ölçüm işe yarar?",
      "model": "İki ormanda da 100 birim kalır. Karbon alışverişinin hızı hakkında bir sonuca varmak için yıl içindeki giriş ya da çıkış akısını ölçmek gerekir. İkinci ormanda her iki yöndeki akı ilkinin iki katıdır."
    }
  ],
  worked: {
    "title": "Dallar, toprak ve hava",
    "prompt": "Bir bahçede ağaçlarda 35 ton, yerdeki yapraklar ve toprakta 15 ton karbon var. Yaprak dökümüyle 4 ton karbon yere indi. Ardından ayrıştırıcılar solunumla havaya 1 ton karbon verdi. Bahçede başka giriş ya da çıkış yok. Sonucu iki yoldan doğrula.",
    "steps": [
      "Ağaçları tek başına say. 35 − 4 = 31 ton karbon kaldı.",
      "Yerdeki depoya önce düşenleri ekle, sonra havaya çıkanı çıkar. 15 + 4 − 1 = 18 ton.",
      "Depoları birleştir. Son miktar 31 + 18 = 49 ton. Başlangıçta 35 + 15 = 50 tondu.",
      "Bu kez yalnızca bahçenin dış sınırını izle. Düşen yapraklar içeride kaldı. Havaya giden 1 tonu çıkarınca yine 49 tonu bulursun."
    ],
    "result": "Bahçenin kaybı 1 ton karbon. Ağaçların kaybettiği 4 tonu bir de bahçenin toplamından çıkarsan aynı geçişi iki kez sayarsın."
  },
  misconceptions: [
    {
      "myth": "Havaya eklediğimiz karbon 4,35 yılda tamamen kaybolur.",
      "truth": "Bu sayı tek depoda ortalama kalma süresidir. Atmosferden çıkan karbon geri dönebilir. Fazladan karbonun sistemde nasıl dağıldığını görmek için diğer depoları da izlemek gerekir."
    },
    {
      "myth": "Havadaki kalım oranı her yıl aynı olmalı.",
      "truth": "Deneyde bu oranı biz seçiyoruz. Gerçek dünyada kara ve okyanusun aldığı net miktarlar, örneğin sıcaklık ve yağışla değişebilir."
    },
    {
      "myth": "Okyanus karbon salıyorsa aynı zamanda yutak olamaz.",
      "truth": "Verdiğinden daha çok karbon alan bir okyanus net yutaktır. İki yöndeki geçişleri aynı dönem için karşılaştır."
    }
  ],
  glossary: [
    {
      "term": "Stok (GtC)",
      "definition": "Belirli bir anda bir depoda bulunan karbon kütlesi. 1 GtC, bir milyar ton karbondur."
    },
    {
      "term": "Akı (GtC/yıl)",
      "definition": "Bir sınırı birim zamanda geçen karbon miktarı. Akının yönü hangi deponun kazandığını belirler."
    },
    {
      "term": "Fosil emisyonu (E)",
      "definition": "Fosil yakıtlardan atmosfere birim zamanda katılan karbon miktarı."
    },
    {
      "term": "Değişim akısı (f<sub>ao</sub>, f<sub>ab</sub>)",
      "definition": "Atmosfer ile okyanus veya kara arasındaki geçiş hızı. İki yöndeki hızlar eşitse net değişim sıfırdır."
    },
    {
      "term": "Kalma süresi (τ)",
      "definition": "Dengedeki bir depoda stokun birim zamandaki toplam çıkışa oranı."
    },
    {
      "term": "Havadaki kalım oranı (α)",
      "definition": "Bir dönemde atmosferdeki net karbon artışının aynı dönemdeki toplam insan kaynaklı salıma oranı."
    },
    {
      "term": "Öğretim stoku",
      "definition": "Denge hesabını sınamak için belirlenmiş örnek karbon miktarı."
    }
  ],
  bridge: {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Biyojeokimya</strong> derslerinde her depo için ayrı bir değişim denklemi yazarsın. Birim zamandaki giriş I, çıkış ise içerdeki karbon miktarıyla orantılı kC olsun. Bu durumda dC/dt = I − kC. Denge miktarı I/k, zaman sabiti 1/k olur. Çıkışı sabit saydığında aynı davranışı elde edemezsin.",
      "<strong>Oşinografi</strong> bu denklemin sınırlarını genişletir. Yüzey suyunun altında ayrı bir derin okyanus deposu tanımla. Atmosferle doğrudan alışveriş yapan yüzey suyu, derin suyla da karbon değiştirir. Böylece farklı hızlarda işleyen birden çok geçişi ayrı ayrı inceleyebilirsin."
    ],
    "topics": [
      "Stok–akı denklemleri",
      "Kalma süresi ve zaman sabiti",
      "Karbon izotopları",
      "Okyanus–atmosfer değişimi",
      "Biyokütle ve toprak karbonu",
      "Genel dolaşım modelleri"
    ]
  },
  quiz: [
    {
      "question": "Bütün ormanı tek depo sayıyorsun. Hangi olay karbonu bu deponun dışına taşır?",
      "options": [
        "Yaprağın dala bağlıyken kuruması",
        "Ayrıştırıcıların havaya karbondioksit vermesi",
        "Dökülen yaprağın toprakla karışması"
      ],
      "answer": 1,
      "explanation": "Havaya verilen karbon sınırı aşar. Yaprağın yalnızca yer değiştirmesi ormanın toplamını azaltmaz."
    },
    {
      "question": "Dengedeki bir depoda 120 ton karbon var. Her yıl 30 ton giriyor, 30 ton çıkıyor. Ortalama kalma süresi kaç yıl?",
      "options": [
        "4 yıl",
        "2 yıl",
        "0 yıl"
      ],
      "answer": 0,
      "explanation": "120 tonu yılda 30 tonluk çıkışa böl. Girişle çıkışı toplarsan depodan ayrılan karbonu fazla sayarsın."
    },
    {
      "question": "On yılda 80 GtC salındı ve atmosferde 32 GtC artış ölçüldü. Bu iki sayıyla ne söyleyebilirsin?",
      "options": [
        "Her atom 2,5 yılda havadan ayrıldı.",
        "Kara ile okyanus tam 24’er GtC aldı.",
        "Dönemin kalım oranı %40 oldu."
      ],
      "answer": 2,
      "explanation": "32/80 = 0,40. Kara ile okyanusun bu artışın dışında kalan karbonu nasıl paylaştığı ayrı ölçüm gerektirir."
    }
  ],
  next: [
    { href: "iklim-ve-sera-etkisi.html", title: "İklim ve Sera Etkisi: Enerji Dengesi, Zorlama ve Geri Beslemeler", why: "Atmosferdeki CO₂'nin enerji bütçesine bağlanması: denge sıcaklığı, zorlama ve geri beslemeler." },
    { href: "atmosfer-ve-hava.html", title: "Atmosfer ve Hava: Basınç, Bulut Tabanı, Kararlılık ve Coriolis", why: "Atmosfer A kutusunun fiziksel ortamı: basınç, nem ve kararlılık; karbonun taşındığı ortam." },
    { href: "okyanus-ve-gelgitler.html", title: "Okyanus ve Gelgitler: Gelgit Kuvveti, Deniz Suyu ve Dalgalar", why: "Yüzey okyanusu O rezervuarının sıcaklık, tuzluluk ve dolaşımla nasıl davrandığı." },
    { href: "fotosentez-solunum.html", title: "Fotosentez ve Solunum Laboratuvarı: Enerji, Işık, Proton", why: "Kara biyosferinin karbonu nasıl tuttuğu ve serbest bıraktığı: fotosentez ve solunum akışları." },
  ],
  sources: [
    {
      "title": "Wikipedia · Carbon cycle",
      "url": "https://en.wikipedia.org/wiki/Carbon_cycle",
      "note": "Rezervuarlar, atmosfer–okyanus değişimi ve döngü ölçekleri (İngilizce; sayılar öğretim ölçeğinde özetlenir)."
    },
    {
      "title": "NASA Earth Observatory · Carbon Cycle",
      "url": "https://science.nasa.gov/earth/earth-observatory/the-carbon-cycle/",
      "note": "Küresel karbon akılarının öğretim diyagramı ve havuzlar (İngilizce)."
    },
    {
      "title": "NASA Science · What Is the Carbon Cycle?",
      "url": "https://science.nasa.gov/kids/earth/what-is-the-carbon-cycle/",
      "note": "Karbonun havayla, toprakla ve canlılarla ilişkisini gösteren kısa, resimli giriş."
    },
    {
      "title": "NOAA · Radioactive Decay",
      "url": "https://gml.noaa.gov/outreach/isotopes/decay.html",
      "note": "Karbon-14’ün zamanla bozunması ve fosil yakıtlardaki radyokarbon izi."
    }
  ],
  reading: {
    "question": "Bir yaprak düşünce orman karbon kaybeder mi?",
    "intro": "Yaprak dalından ayrıldı. Ağacın taşıdığı karbon azaldı, yerdeki yapraklarınki arttı. Şimdi ağacın ve toprağın çevresine tek bir sınır çiz. Bir miktar karbonun bu sınırı nasıl aşabileceğini düşün.",
    "lens": "Sarı işaret bir karbon atomu. Yeniden iki kırmızı oksijen atomunun arasına girmeden önce toprak çizgisini geçiyor mu? Aynı son kareye varan iki yolu izle.",
    "practice": "Önce ormanı, sonra Dünya’daki depoları izle",
    "takeaway": "Yaprak yere düştüğünde karbon ormanın içinde yer değiştirdi. Ayrıştırıcılar solunumla havaya karbondioksit verdiğinde ormanın dışına çıktı. Birikimi hesaplarken sınırı çiz, dönemi seç, girişten çıkışı çıkar."
  },
  revision: "Aralık 2026",
};