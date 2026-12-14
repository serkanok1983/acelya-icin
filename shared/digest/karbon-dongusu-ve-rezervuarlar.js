window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karbon-dongusu-ve-rezervuarlar"] = {
  slug: "karbon-dongusu-ve-rezervuarlar",
  predict: "Sarı işaret yapraktan ayrıldıktan sonra hangi yolu izler? Hangi aşamada yeniden bir karbondioksit molekülünün parçası olur?",
  transfer: {
    "prompt": "Bir parkın ağaçlarında 60 ton, toprağında ve dökülen yapraklarında 40 ton karbon var. Ağaçlardan yere 3 ton karbon geçiyor. Ardından ayrıştırıcılar havaya 1 ton karbon veriyor. Başka geçiş yoksa iki depoda ne kadar kalır?",
    "answer": "Ağaçlarda 60 − 3 = 57, toprak ve dökülen yapraklarda 40 + 3 − 1 = 42 ton kalır. İki deponun toplamı 99 ton. Üç tonluk geçiş parkın içinde gerçekleşti. Parkın dışına çıkan tek miktar, havaya verilen 1 ton."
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
  bigIdea: "Tek bir atomu izlersen karbonun hangi yollardan taşınabildiğini görürsün. Bir ormanda ne kadar karbon biriktiğini bulmak içinse giren ve çıkan miktarları birlikte ölçersin. Bir anda içeride bulunan miktara <strong>stok</strong>, birim zamanda sınırı geçen miktara <strong>akı</strong> denir.",
  story: [
    "İlk yol yaprağın üzerinde başlıyor. Fotosentez sırasında bitki havadaki karbondioksitten aldığı karbonu şekerin yapısına katar. Bu şekerin bir bölümü bitkinin kendi solunumunda kullanılır. O zaman işaretlediğin atom, yaprak hâlâ daldaysa bile karbondioksitle havaya dönebilir.",
    "Aynı karbon, yaprağın hücre duvarındaki selüloza da katılabilir. Bu kez sonbaharda yaprakla birlikte toprağa iner. Dökülen yaprakları parçalayan canlılar solunum yaparken karbonun bir bölümünü karbondioksit olarak geri verir. Bir bölümü de uzun süre toprakta kalabilir. Çizimdeki eşit oynatma süreleri bu iki yolun ne kadar sürdüğünü ölçmez.",
    "Şimdi bir orman alanının çevresine bir sınır çiz. Daldaki yaprak da toprağa düşen yaprak da bu sınırın içinde. Bitkiyle toprağı birlikte sayıyorsan yaprak döküldüğünde ormanın toplam karbonu değişmez. Yalnızca ağaçları sayıyorsan aynı olay bir kayıptır. Bu yüzden bir karbon hesabı önce <strong>neyi saydığına</strong> karar vermekle başlar.",
    "Dünya ölçeğinde aynı hesabı atmosfer, yüzey okyanusu, kara ve fosil yakıt depoları için yapabilirsin. Bu kez tek bir atomun çizdiği yol yerine her sınırdan geçen toplam karbonu izlersin. Bir deponun çıkışı, başka bir deponun girişidir. Aynı geçişi iki kez sayıp saymadığını görmek için en sonunda bütün depoları topla."
  ],
  core: [
    {
      "heading": "Depoda ne var, sınırdan ne geçti?",
      "body": "Bir deponun diğer adı <strong>rezervuar</strong>. Bir anlık ölçümde atmosferde 870 gigaton karbon bulduğumuzu varsayalım. Bu bir stoktur. Bir yılda atmosferden okyanusa 80 gigaton karbon geçiyorsa akı 80 GtC/yıldır. GtC birimi yalnız karbonun kütlesini sayar. Karbondioksitteki oksijenin kütlesini bu sayıya katmayız. Modeldeki sayılar hesap yapmaya yarayan örneklerdir.",
      "formula": "Stok değişimi = giren miktar − çıkan miktar",
      "formulaNote": "Aynı zaman aralığını ve aynı sınırı kullan. Bir akıyı miktara çevirmek için o aralıktaki ortalama akıyla süreyi çarp."
    },
    {
      "heading": "Yüzlerce gigaton taşınsa da stok sabit kalabilir",
      "body": "Atmosferden okyanusa yılda 80 GtC, karaya 120 GtC geçiyor. İki depodan da aynı miktarda karbon havaya dönsün. Yıllık toplam çıkış 200 GtC. Giriş de 200 GtC. Şimdi fosil yakıtlardan yılda 5 GtC daha eklersen giriş 205 GtC’ye yükselir. Diğer geçişler sabit kaldığı sürece bir yılda atmosfer 5 GtC kazanır, fosil deposu 5 GtC kaybeder.",
      "formula": "ΔA = (205 − 200) GtC/yıl × 1 yıl = 5 GtC",
      "formulaNote": "A atmosferi, O yüzey okyanusunu, B karadaki canlıları ve toprağı, F fosil deposunu gösterir."
    },
    {
      "heading": "Bir atom ne kadar kalır?",
      "body": "Dengede ve iyi karışmış bir depoyu düşün. Stoku birim zamanda çıkan miktara böldüğünde ortalama <strong>kalma süresini</strong> bulursun. 870 GtC için yılda 200 GtC çıkış varsa sonuç 4,35 yıldır. Bir atom daha çabuk ayrılabilir, bir başkası daha uzun kalabilir. Çıkmış bir atomun geri dönmesi de mümkün. Bu yüzden tek tek atomların değişim hızıyla atmosferdeki fazladan karbonun ne kadar sürede azalacağı ayrı sorulardır.",
      "formula": "τ = A / (f<sub>ao</sub> + f<sub>ab</sub>)",
      "formulaNote": "Aynı stokta çıkış iki katına çıkarsa ortalama süre yarıya iner. Bu sırada stokun sabit kalabilmesi için giriş de aynı ölçüde artmalıdır."
    },
    {
      "heading": "Salımın ne kadarı havada birikti?",
      "body": "Bir dönemde atmosfere 50 GtC ekledin. Dönem sonunda atmosferdeki net artış 22,5 GtC ise <strong>havadaki kalım oranı</strong> α = 22,5/50 = 0,45 olur. Bu bir paydır. Kalma süresindeki gibi yıl birimi taşımaz. Burada kalan 27,5 GtC’yi okyanus ve kara arasında eşit paylaştırıyoruz. Gerçekte iki deponun ne kadar karbon tuttuğunu ayrı ölçümlerle araştırman gerekir.",
      "formula": "ΔA = α E T;  ΔO = ΔB = (1 − α) E T / 2",
      "formulaNote": "E yıllık salım, T geçen süre. α bu örnekte dönem boyunca sabit kabul ediliyor."
    },
    {
      "heading": "Modelin sınırını denetle",
      "body": "İlk hesapta okyanus ile kara, aldıkları kadar karbon veriyordu. İkinci hesapta ise fazladan karbonun bir bölümünü tuttular. Bu iki sonucun ayrıldığı yeri bulmak için her kutuya giren oklarla çıkan okları karşılaştır. Derin okyanusa geçiş, yangınlar ve kayaların aşınması bu küçük modelin dışında kalıyor. Atmosferde biriken karbondioksitin enerji dengesini nasıl etkilediğini <a href='iklim-ve-sera-etkisi.html'>İklim ve Sera Etkisi</a> dersinde deneyebilirsin."
    }
  ],
  lab: {
    "intro": "Önce dört depodaki bir yıllık değişimi karşılaştır. Ardından <a href='#kalma-suresi-atolyesi'>kalma süresini tahmin et</a>. Son bölümde on yıllık salımın ne kadarının havada biriktiğini ölç. Her aşamada sonucun birimini yaz. Aynı sayıyı yıl ve yüzde olarak okumak seni iki farklı yoruma götürür.",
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
    "title": "Fazladan 0,1 gigaton nereden geldi?",
    "prompt": "Bir rapor on yılda 50 GtC salındığını, atmosferin 22,5 GtC, kara ve okyanusun da ayrı ayrı 13,8 GtC kazandığını söylüyor. Yılda 5 GtC salım, %45 kalım ve iki eşit pay varsayımıyla bu raporu denetle.",
    "steps": [
      "Yıllık salımı süreyle çarp. 5 × 10 = 50 GtC. Bunun %45’i atmosferde biriktiğinden havadaki artış 0,45 × 50 = 22,5 GtC olur.",
      "Kalan: (1 − α) E T = 0,55 × 50 = 27,5 GtC. Eşit pay: ΔO = ΔB = 27,5 / 2 = 13,75 GtC; sayfa bir ondalıkla 13,8 GtC yazar.",
      "Toplam: 22,5 + 13,8 + 13,8 = 50,1 GtC (yuvarlama); tam aritmetik 22,5 + 13,75 + 13,75 = 50,0 GtC = E·T.",
      "Son stoklar: A = 870 + 22,5 = 892,5 GtC; O = 900 + 13,75 = 913,75 GtC; B = 2 500 + 13,75 = 2 513,75 GtC (tabloda yuvarlanmış)."
    ],
    "result": "Yuvarlamadan önce üç artışı topladığında 50 GtC elde edersin. Kara ve okyanus için 13,75’i ayrı ayrı 13,8’e yuvarlamak her birine görünürde 0,05 GtC ekledi. İki küçük fark rapordaki 0,1 GtC’yi açıklıyor."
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
      "question": "Fosil salımı yok. Okyanusa geçen 80 GtC ve karaya geçen 120 GtC aynı yıl atmosfere geri dönüyor. Atmosferdeki net değişim nedir?",
      "options": [
        "0 GtC",
        "80 GtC",
        "200 GtC",
        "870 GtC"
      ],
      "answer": 0,
      "explanation": "İki yöndeki 200 GtC birbirini dengeler. Havanın stokundaki değişim sıfırdır."
    },
    {
      "question": "α = 0,45, E = 10 GtC/yıl, T = 10 yıl için ΔA kaçtır?",
      "options": [
        "22,5 GtC",
        "45 GtC",
        "4,5 GtC",
        "100 GtC"
      ],
      "answer": 1,
      "explanation": "On yılda toplam 100 GtC salınır. Bunun %45’i havada birikirse 45 GtC artış olur."
    },
    {
      "question": "τ = 4,35 yıl iken çıkış akısı iki katına çıkarsa (A sabit) yeni τ yaklaşık ne olur?",
      "options": [
        "8,7 yıl",
        "4,35 yıl",
        "2,18 yıl",
        "0,44 yıl"
      ],
      "answer": 2,
      "explanation": "Stok sabitken kalma süresi çıkış akısıyla ters orantılıdır. 4,35’in yarısı 2,175 yıldır."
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
      "url": "https://earthobservatory.nasa.gov/features/CarbonCycle",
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
  revision: "Aralık 2026",
};