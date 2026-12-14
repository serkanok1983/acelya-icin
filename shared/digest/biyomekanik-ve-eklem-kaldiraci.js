window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["biyomekanik-ve-eklem-kaldiraci"] = {
  slug: "biyomekanik-ve-eklem-kaldiraci",
  title: "Biyomekanik ve Eklem Kaldıracı: Moment ve Kuvvet",
  field: "İnsan Bedeni",
  level: "Lise–Lisans",
  minutes: 32,
  tagline: "Ön kolun dönerken ağırlık oku aynı boyda kalıyor. Sarı çizgiyi ölç ve yükü dirseğe yaklaştırınca döndürme etkisinin nasıl değiştiğini bul.",
  moments: {
    "Elde": {
      "at": 500,
      "question": "Düşeyle açı 30° iken el dirsekten 30 cm uzakta. Moment hesabında neden cetveldeki 15 cm’yi kullandın?",
      "description": "Ön kol düşeyle 30° açı yapıyor. Kırmızı ok elden aşağı iniyor. Sarı çizgi 15 cm, grafikteki moment 3 N·m."
    },
    "Dirseğe yarı uzaklıkta": {
      "at": 500,
      "question": "Yükün yeriyle sarı çizginin ucunu karşılaştır. Düşeyle açı 30° iken 15 cm’nin ne kadarı dönmeye katkı yapıyor?",
      "description": "Yük, 30 cm uzunluğundaki ön kolun ortasında. Sarı çizginin uzunluğu 7,5 cm ve moment 1,5 N·m."
    }
  },
  hook: "Ön kol yatayken kitabı elinde tutuyorsun. Şimdi kitabı dirseğinle elinin tam ortasına kaydırdığını düşün. Tartı iki durumda da 20 N gösteriyor. Peki dirseği döndürme etkisi de aynı mı? Cevabı bulmak için ağırlık okunun yanına bir cetvel koyacağız.",
  predict: "Ön kol düşeyden yataya gelirken sarı çizgi hangi açıda en uzun olacak? Seçtiğin konumda 20 N ağırlığın en büyük momenti kaç N·m olur?",
  transfer: {
    "prompt": "Bir kapıya menteşeden 80 cm uzakta, kapıya dik 10 N kuvvet uyguluyorsun. Aynı momenti 20 cm uzaklıktan elde etmek için ne yaparsın?",
    "answer": "İlk moment 10 × 0,80 = 8 N·m. Yakından yine dik yönde 8/0,20 = 40 N uygulamak gerekir. Menteşeye doğru itersen aynı büyüklükteki kuvvet bu momenti vermez."
  },
  bigIdea: "Bir kuvvetin <strong>momenti</strong>, kuvvetin büyüklüğüyle dönme noktasından kuvvetin doğrultusuna olan dik uzaklığın çarpımıdır. Denge için iki yöndeki momentler eşit olmalı. Pazı kasının moment kolu kısa olduğundan, küçük bir yükü bile dengelemek için büyük bir kuvvet gerekebilir.",
  story: [
    "Bir kapıyı menteşesine yakın bir yerden itince açmak zorlaşır. Aynı kuvvet kolun üzerinde de farklı sonuçlar verir. Dirseği menteşe gibi düşün. Ağırlığın etkisi, dirsekle kitap arasındaki uzaklığın ne kadarının yatay kaldığına bağlı. Düşey konumda kitap hâlâ ağır, ama ağırlığının doğrultusu dirsekten geçiyor.",
    "Giovanni Alfonso Borelli, 17. yüzyılda insan ve hayvan hareketlerini kaldıraçlarla açıklamaya çalıştı. Bir kas ekleme yakın bir yerden çekerse kuvvet bakımından elverişsiz bir konumdadır. Bunun bir karşılığı var. Dirsek küçük bir açıyla dönerken el, kasın bağlandığı noktadan çok daha uzun bir yay çizer.",
    "Kasın ne kadar çekmesi gerektiğiyle ne kadar çekebildiğini ayırmak gerekir. A. V. Hill, kas kasılırken açığa çıkan ısıyı araştırdı. Buradaki model yalnızca dengeyi soruyor. Bir yükü belli bir konumda tutarken gereken kuvveti hesaplayabilirsin. Bir insanın bu kuvveti ne kadar süreyle üretebileceğini bu hesaptan çıkaramazsın."
  ],
  core: [
    {
      "heading": "Hangi uzunluğu ölçeceğiz?",
      "body": "Ön kolun düşeyle yaptığı açı θ olsun. Yük dirsekten kol boyunca d kadar uzaktaysa yatay uzaklık d sin θ olur. Bu, dirsekten ağırlığın düşey doğrultusuna inen dikmenin uzunluğu, yani <strong>moment kolu</strong>. Animasyonda θ = 30° iken sin θ = 0,5 olduğundan 30 cm’nin yalnız 15 cm’si hesaba girer. Ön kolun kendi ağırlığını da eklersek onun momentini kütle merkezine göre ayrıca hesaplayıp yükün momentine ekleriz.",
      "formula": "F<sub>m</sub> = ((W<sub>kol</sub> d<sub>kol</sub> + m g d<sub>yük</sub>) sin θ) / d<sub>m</sub>",
      "formulaNote": "W ön kolun ağırlığını, m eldeki kütleyi, dₘ kasın sabit kabul edilen moment kolunu gösterir. Hesaplarda g = 9,81 m/s²."
    },
    {
      "heading": "Mekanik üstünlük ve üçüncü sınıf",
      "body": "Dirsek dayanak, eldeki kitap yük. Kasın kuvvet uyguladığı nokta ikisinin arasında kalır. Buna <strong>üçüncü sınıf kaldıraç</strong> denir. Atölyede ön kol yatayken yükün moment kolu 35 cm, kasınki 4 cm. Ön kolun ağırlığını ihmal edersen kasın 35/4 = 8,75 kat kuvvet uygulaması gerekir. Paneldeki MA, bu iki uzunluğun ters sırayla alınmış oranıdır.",
      "formula": "MA = d<sub>m</sub>/d<sub>yük</sub>   ·   F<sub>m</sub> ≈ (m g)/MA",
      "formulaNote": "Bu eşitlik yatay konumda, yalnız eldeki yük hesaba katıldığında geçerli. Diğer açılarda yük momenti sin θ ile değişir."
    },
    {
      "heading": "Üç sınıf, aynı τ = F r",
      "body": "Üç noktadan hangisi ortada? Başın dengede duruşunu gösteren çizimde dayanak ortada. Parmak ucuna yükselmeyi temsil eden modelde ortada yük, dirsek örneğinde ise kasın kuvvet uyguladığı nokta var. Ön ayarlardaki yükler de birbirinden farklı. Yalnız geometrinin etkisini görmek için hepsini aynı 20 N yükle karşılaştıran tabloya bak.",
      "formula": "F<sub>ç</sub> = W r<sub>y</sub> / r<sub>ç</sub>",
      "formulaNote": "rᵧ yükün, rç uygulanan kuvvetin moment kolu. Örneklerde tek bir düzlemde çalışıyoruz."
    },
    {
      "heading": "Durgun tutuş: antagonist ve eklem tepkisi",
      "body": "Ön kolun açısı sabitken karşı yönde çeken kas da devreye girsin. Pazı kası bu kez hem yükün hem de karşı kasın oluşturduğu momenti dengeler. Karşı kasın kuvveti, ilk denemede gereken pazı kuvvetinin %20’siyse ve moment kolu onunkinin 1,2 katıysa gerekli ek moment %24 olur. Eklemin uyguladığı kuvveti hesaplarken tek tek bütün kuvvetlerin yönlerini dikkate al.",
      "formula": "Ek moment oranı = 0,20 × 1,2 = 0,24",
      "formulaNote": "Karşı kasın kuvveti için başlangıçtaki pazı kuvvetini temel alıyoruz."
    },
    {
      "heading": "Modelin sınırları",
      "body": "Bir kemiği sert bir çubukla, bir kası tek bir çekme kuvvetiyle temsil ettik. Gerçekte kuvveti birden çok kas paylaşır ve moment kolları açıyla değişebilir. Duruşların her birini ayrı bir denge problemi olarak ele alıyoruz. Hareketin ivmesini hesaba katmadık.",
      "formula": "2B statik · tek kas · g = 9,81 m/s²",
      "formulaNote": "Tıbbi tavsiye veya tanı aracı değildir. Atölye ve laboratuvar yanıtları yalnızca bu denklemlere göredir."
    }
  ],
  lab: {
    "intro": "Animasyonda 20 N yükü 30 cm’lik bir ön kol üzerinde izledin. <a href='#dirsek-kuvvet-atolyesi'>Dirsek kuvveti atölyesinde</a> uzunluk 35 cm, kütle 2 kg. Önce yalnız kitaba bak. Sonra ön kolun ağırlığını ekleyip farkı açıkla.",
    "experiments": [
      {
        "title": "Yirmi newton mu, yüz yetmiş newton mu?",
        "predict": "Yatay konumda yükün moment kolu 35 cm, kasınki 4 cm. Ön kolun ağırlığını dışarıda bırakırsan 2 kg’lık kitabı dengeleyen kuvvet 20 N’a mı, 170 N’a mı daha yakın çıkar?",
        "do": "<a href='#dirsek-kuvvet-atolyesi'>Atölyede</a> tahminini ve gerekçeni kaydet. Aynı ölçülerle dirsek deneyini aç.",
        "observe": "Kitabın ağırlığı 19,62 N iken kasın çekme kuvveti yaklaşık 171,7 N.",
        "explain": "Kitap 19,62 × 0,35 = 6,867 N·m moment oluşturuyor. Bunu 0,04 m’lik moment koluyla dengelemek için 6,867/0,04 = 171,675 N gerekiyor."
      },
      {
        "title": "Kol ağırlığı kutusu ne kadar ekler?",
        "predict": "Ön kolun ağırlığı 15 N, kütle merkezi dirsekten 15 cm uzakta. Bu katkı için kasın kaç newton daha çekmesi gerekir?",
        "do": "Ön kol yatayken 2 kg yükü sabit tut. Ön kol ve el ağırlığı kutusunu açıp kapat. İki kuvveti çıkar.",
        "observe": "Yaklaşık 171,7 N ile 227,9 N arasında 56,25 N fark var.",
        "explain": "Ek moment 15 × 0,15 = 2,25 N·m. Kasın moment koluna bölersen 2,25/0,04 = 56,25 N elde edersin."
      },
      {
        "title": "Baldır neden daha küçük kas kuvveti gösterir?",
        "predict": "Her üç kaldıraçta aynı 20 N yükü kullanırsan hangisinde 20 N’dan az bir kuvvet yeter?",
        "do": "Kaldıraç sınıflarında üç çizimi karşılaştır. Eşit yük tablosunda kuvvetlerin sırasını oku.",
        "observe": "Baş ve boyun modelinde 48 N, baldır modelinde yaklaşık 8,57 N ve dirsekte 175 N gerekiyor.",
        "explain": "Baldır modelinde yükün moment kolu 18 cm, uygulanan kuvvetinki 42 cm. 20 × 18/42 ≈ 8,57 N yeterli."
      },
      {
        "title": "Antagonist bicepsi yorar mı?",
        "predict": "Karşı kasın çekişini başlangıçtaki pazı kuvvetinin %20’sine getirirsen pazı kasının kuvveti tam %20 mi artar?",
        "do": "Durgun tutuşta açıyı 90°, kütleyi 2 kg seç. Antagonist oranını sıfırdan %20’ye getir.",
        "observe": "Gereken kuvvet 171,675 N’dan yaklaşık 212,88 N’a çıktı. Artış %24.",
        "explain": "Karşı kasın moment kolu %20 daha uzun. Dolayısıyla başlangıç kuvvetinin beşte biriyle başlangıç momentinin %24’ü kadar ek moment üretiyor."
      }
    ]
  },
  wow: [
    {
      "title": "Ağırlıklar neden önce toplanmıyor?",
      "body": "Kitabın ve ön kolun ağırlıkları aynı yönde. Dirseğe dik uzaklıkları farklı. İki ağırlığı tek kuvvet olarak kullanmak istiyorsan önce bu birleşik kuvvetin nereden geçeceğini de hesaplaman gerekir."
    },
    {
      "title": "Aynı yay, farklı mesafe",
      "body": "Bir dönmede elin çizdiği yayın uzunluğu dirseğe uzaklığıyla orantılı. Dirsekten 30 cm uzaktaki el, 15 cm uzaktaki işaretin tam iki katı yol alır. Aynı açıdan iki farklı uzunluk çıkabilir."
    },
    {
      "title": "Bir kitap sabitken kas ne yapar?",
      "body": "Bir kitabı sabit tutarken kitap yer değiştirmez. Kitaba uygulanan kuvvetin kitap üzerinde yaptığı mekanik iş sıfırdır. Buna rağmen kas enerji tüketir ve ısı açığa çıkar. Kasın ısı üretimi üzerine çalışmalarıyla A. V. Hill, 1922 Nobel Fizyoloji veya Tıp Ödülü’nü Otto Meyerhof ile paylaştı."
    }
  ],
  reasoning: [
    {
      "title": "Aynı momenti iki türlü elde etmek",
      "example": "20 N ağırlığındaki kitap bir duruşta dirsekten 30 cm uzakta, düşeyle açı 30°. İkinci duruşta kitap 15 cm uzakta ve ön kol yatay.",
      "prompt": "Duruşların hangisinde kitap daha büyük bir moment oluşturur? Ön kolun kendi ağırlığını hesaba katınca kas kuvvetleri için de aynı karşılaştırmayı yapabilir misin?",
      "model": "İki duruşta da kitap için yatay uzaklık 15 cm. Kitabın momenti iki kez de 3 N·m. Yatay duruşta ön kolun kendi ağırlığının moment kolu diğer duruştakinin iki katı. Kasın moment kolunu sabit tutarsak ikinci durumda daha çok çekmesi gerekir."
    }
  ],
  worked: {
    "title": "Ön kolun payı ne kadar?",
    "prompt": "Yatay ön kol 15 N ağırlığında. Kütle merkezi dirsekten 15 cm, eldeki 2 kg kitap 35 cm uzakta. Kasın moment kolu 4 cm ise kitap ve ön kol için ayrı ayrı ne kadar çekiş gerekir?",
    "steps": [
      "Önce kitabın ağırlığını bul. 2 × 9,81 = 19,62 N.",
      "Kitabın momenti 19,62 × 0,35 = 6,867 N·m. Kasın bu payı dengelemek için 6,867/0,04 = 171,675 N çekmesi gerekir.",
      "Ön kolun momenti 15 × 0,15 = 2,25 N·m. Bu da 2,25/0,04 = 56,25 N ek kuvvet gerektirir.",
      "İki katkıyı topla. 171,675 + 56,25 = 227,925 N. Sonucu 0,04 m ile çarpıp toplam momenti kontrol et."
    ],
    "result": "Yaklaşık 227,9 N gerekir. Kitabı bıraktığında kuvvet sıfıra inmez. Yatay ön kolu tutmak için modelde hâlâ 56,25 N gerekir."
  },
  misconceptions: [
    {
      myth: "Eldeki ağırlık kadar, yaklaşık mg kadar biceps çeker.",
      truth:
        "Kartlardaki mg yalnızca yük kuvvetidir (varsayılanda 19,62 N). Biceps F_m ≈ 227,93 N (kol dahil) veya ≈ 171,68 N (kol hariç) okur. Moment kolu d_m kısa olduğu için τ/d_m büyür; atölye bu yanılgıyı özellikle 20 N şıkkıyla sınar.",
    },
    {
      myth: "Üçüncü sınıf kaldıraçta mekanik üstünlük birin üstündedir; kas yükten az çeker.",
      truth:
        "Burada MA = d_m/d_yük ≈ 0,114 &lt; 1. Üçüncü sınıf kası yük ile dayanak arasına koyar; F_m &gt; mg normaldir. Kazanç hız ve yoldadır: kas 1 cm kısalırken el yaklaşık d_yük/d_m ≈ 8,8 cm yol alır.",
    },
    {
      myth: "Antagonist (triceps) bicepsi rahatlatır; payı artırmak F_m'yi düşürür.",
      truth:
        "Denge sekmesinde antagonist oranı yükseldikçe F_m artar (%20'de ≈ 212,88 N). Zıt yönde moment üreten kas, aynı yükü tutmak için agonisti güçlendirir. Gerçek koordinasyon karmaşıktır; model yalnızca statik çekişmeyi gösterir.",
    },
  ],
  glossary: [
    {
      "term": "Moment (tork)",
      "definition": "Bir kuvvetin eksen etrafında döndürme etkisi; düzlemde τ = F d sin φ. Dirsek modelinde mg ve W_kol momentleri sin θ ile ölçeklenir."
    },
    {
      "term": "Moment kolu",
      "definition": "Yatay modelde kasın moment kolunun yükün moment koluna oranı. Yalnız eldeki yükü dengelerken ağırlığın gereken kas kuvvetine oranını da verir."
    },
    {
      "term": "Mekanik üstünlük (MA)",
      "definition": "Bu sayfada MA = d_m/d_yük. Birden küçükse kas, yükten büyük kuvvet üretmek zorundadır."
    },
    {
      "term": "Üçüncü sınıf kaldıraç",
      "definition": "Dayanak, yük ve çaba sırasında kas ortadadır; dirsek–biceps düzeni tipik örnektir."
    },
    {
      "term": "Agonist ve antagonist",
      "definition": "Bir hareketi yapan kas ile zıt yönde çeken kas çifti; durgun tutuşta ikisi birden gerilenebilir."
    },
    {
      "term": "Eklem tepkisi (R)",
      "definition": "Eklem yüzeyinin kemiğe uyguladığı bileşke kuvvetin büyüklüğü; modelde basitleştirilmiş öğretim niceliğidir."
    },
    {
      "term": "Statik denge",
      "definition": "ΣF = 0 ve Στ = 0; ivme yoktur. Sayfa yalnızca bu durumu inceler, dinamik değildir."
    }
  ],
  bridge: {
    "heading": "Üniversiteye köprü",
    "body": [
      "<a href='statik.html'>Statik</a> dersindeki serbest cisim diyagramını bu kez ön kol için kur. Dirseği dönme noktası seçtiğinde tepki kuvveti moment denklemine girmez. Aynı tepkiyi kuvvet dengesini kurarken hesaba katman gerekir.",
      "Peki aynı yönde çeken iki kas varsa? Tek bir moment denklemi iki kasın kuvvetlerini ayrı ayrı belirlemeye yetmez. Biyomekanikte bu noktada ek ölçümlere veya yükün paylaşımını açıklayan varsayımlara ihtiyaç duyulur."
    ],
    "topics": [
      "Çoklu kas statik optimizasyonu",
      "EMG ve kuvvet kestirimi",
      "Hill ve üç elemanlı kas modelleri",
      "Eklem kuvveti ve artroz biyomekaniği",
      "Serbest cisim diyagramı",
      "Kaldıraç sınıfları"
    ]
  },
  quiz: [
    {
      "question": "Ön kol yatayken kitap 2 kg, ön kolun momenti 2,25 N·m ve kasın moment kolu 4 cm. Kitabı dirsekten 35 cm yerine 40 cm uzakta tutmak kas kuvvetini yaklaşık yüzde kaç artırır?",
      "options": [
        "%5",
        "%10,8",
        "%14,3",
        "%40"
      ],
      "answer": 1,
      "explanation": "Ek moment 19,62 × 0,05 = 0,981 N·m. Önceki toplam 6,867 + 2,25 = 9,117 N·m. Artış 0,981/9,117 ≈ %10,8. Yalnız kitabı hesaba katsaydın %14,3 bulurdun."
    },
    {
      "question": "Yatay bir kaldıraçta 20 N yükün moment kolu 35 cm. Dengeleyen kuvvetin moment kolu 4 cm ise bu kuvvet kaç newton olmalı?",
      "options": [
        "20 N",
        "175 N",
        "7 N",
        "700 N"
      ],
      "answer": 1,
      "explanation": "Dengeleyen kuvveti bulmak için yükün momentini 4 cm’ye böl. Her iki uzunluğu da santimetreyle yazarsan 20 × 35/4 = 175 N elde edersin."
    },
    {
      "question": "θ'yi 90°'den 45°'ye indirirsen (kol dahil varsayılanlar) F_m ve toplam τ nasıl değişir?",
      "options": [
        "İkisi de önceki değerlerinin yaklaşık %71’ine iner",
        "τ küçülür ama F_m artar",
        "sin θ sadeleşmez; F_m sabit kalır",
        "θ = 0'da F_m en büyüktür"
      ],
      "answer": 0,
      "explanation": "İki ağırlığın da moment kolu sin 45° ≈ 0,707 ile çarpılıyor. Kasın moment kolunu sabit tuttuğumuz için gereken kuvvet de aynı oranda değişiyor."
    }
  ],
  next: [
    {
      href: "anatomi-ve-fizyoloji.html",
      title: "Anatomi ve Fizyoloji: Kas Kaldıraçları, Solunum Mekaniği ve Gözün Optiği",
      why: "Dirsek hesabını göğüs–akciğer basıncı ve göz diyoptri modelleriyle yan yana gör; bedenin aynı takas fikrini başka düzeneklerde sürdürür.",
    },
    {
      href: "tork-denge.html",
      title: "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      why: "Στ = 0'ın tahta, merdiven ve serbest bırakılan kirişteki genel hâli; dirsek momenti buradan özel bir örnektir.",
    },
    {
      href: "homeostaz-ve-geri-besleme.html",
      title: "Homeostaz ve Geri Besleme: Döngü, Glukoz–İnsülin, Isı ve İki Durumluluk",
      why: "Kas–iskelet mekaniğinin ötesinde bedenin dengeyi sürdürme mantığı: geri beslemeli döngüler ve set noktası.",
    },
    {
      href: "statik.html",
      title: "Statik: Yük, Mesnet ve Denge",
      why: "Moment denkleminin kiriş, kafes ve mesnetlerdeki tam statik çözümü; dirsek şeması buranın tek serbestlik dereceli kesiti.",
    },
  ],
  sources: [
    {
      "title": "OpenStax · Anatomy and Physiology 2e: Lever Systems of the Body",
      "url": "https://openstax.org/details/books/anatomy-and-physiology-2e",
      "note": "Vücut kaldıraç sınıfları ve iskelet–kas kaldıraç düzenleri (İngilizce, açık Anatomy and Physiology 2e)."
    },
    {
      "title": "Wikipedia · Kaldıraç sınıfları",
      "url": "https://en.wikipedia.org/wiki/Lever#Classes_of_levers",
      "note": "Dayanak, yük ve kuvvet sırasıyla sınıf tanımı (İngilizce)."
    },
    {
      "title": "Encyclopaedia Britannica · Biyomekanik",
      "url": "https://www.britannica.com/science/biomechanics",
      "note": "Biyomekaniğin kapsamı ve iskelet–kas analizi (İngilizce)."
    },
    {
      "title": "Nobel · A. V. Hill (kas mekaniği)",
      "url": "https://www.nobelprize.org/prizes/medicine/1922/hill/facts/",
      "note": "Hill'in kas ısısı ve mekaniği çalışmalarına giriş (İngilizce)."
    },
    {
      "title": "OpenStax · College Physics 2e, 9.6 Forces and Torques in Muscles and Joints",
      "url": "https://openstax.org/books/college-physics-2e/pages/9-6-forces-and-torques-in-muscles-and-joints",
      "note": "Ön kolun ve kitabın ağırlıklarını ayrı momentler olarak hesaplayan dirsek örneği."
    }
  ],
  revision: "Aralık 2026",
};