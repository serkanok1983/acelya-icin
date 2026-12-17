window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["biyomekanik-ve-eklem-kaldiraci"] = {
  "slug": "biyomekanik-ve-eklem-kaldiraci",
  "title": "Biyomekanik ve Eklem Kaldıracı: Moment ve Kuvvet",
  "field": "İnsan Bedeni",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "Bir kitabı dirseğine yaklaştır. Ağırlık aynı kalırken döndürme etkisi nasıl değişiyor? İki farklı tutuşta aynı momenti yakala ve pazı kasının çekişini hesapla.",
  "moments": {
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
  "hook": "Dirseğin sabit. Kitabı tuttuğun eli yavaşça kaldırıyorsun. Ön kol aynı uzunlukta ve kitap aynı ağırlıkta. Peki kitabın kolunu döndürme etkisi neden azalıyor?",
  "predict": "Kolun açısı aynı kalırken 20 N’luk yükü elden dirseğe yarı uzaklığa taşırsan sarı çizginin boyu ve yükün momenti nasıl değişir?",
  "transfer": {
    "prompt": "Bir kuklanın yatay kolundaki 12 N’luk fener omuz menteşesinden 40 cm uzakta. İpi dikey çekerek kolu dengeliyorsun. İpin bağlantısını menteşeden 8 cm yerine 4 cm uzağa takarsan gereken çekiş nasıl değişir? Kolun ağırlığını ihmal et.",
    "answer": "Fenerin momenti iki durumda da 12 × 0,40 = 4,8 N·m. İlk bağlantıda 4,8 / 0,08 = 60 N, ikincide 4,8 / 0,04 = 120 N gerekiyor. Bu kez menteşeye yaklaşan nokta ipi çektiğim yer. Fener yerinde kaldığı için daha kısa moment kolunu daha büyük kuvvetle telafi ediyorum."
  },
  "bigIdea": "Bir kuvvetin döndürme etkisine moment denir. Ağırlık hep aşağı doğru çektiği için burada belirleyici uzunluk, dirsekten yükün altına kadar uzanan yatay çizgidir. Bu çizginin boyu iki katına çıkarsa aynı ağırlığın momenti de iki katına çıkar.",
  "story": [
    "Bir kapıyı açarken kolu tutmak yerine menteşeye yakın bir noktadan it. Aynı yönde aynı kuvvetle ittiğinde kapıyı döndürmek zorlaşır. Dirsekte de bir dönme noktası var. Kitabın ağırlığı bu noktanın çevresinde ön kolu döndürmeye çalışır. Pazı kası karşı yönde bir moment oluşturur.",
    "Şimdi kitabın altından çekül gibi bir ip sarktığını düşün. Ön kolu kaldırdıkça ip dirseğe yaklaşır. Kitap dirseğin tam üstündeyken ipin doğrultusu dönme noktasından geçer. Kitap aşağı doğru çekmeyi sürdürür ama ağırlığının dirseğe göre momenti sıfır olur.",
    "Elinle tuttuğun kitap uzakta, pazı kasının tendonuysa dirseğe yakın bir yere bağlı. Bu iki kuvvetin etkisini karşılaştırmak için her birinin doğrultusunu ayrı ayrı çiz. Dengeyi sağlayan kuvvetler farklı büyüklükte olabilir. Geriye kalan kuvveti dirsekteki eklem tepkisi dengeler."
  ],
  "core": [
    {
      "heading": "Cetveli nereye koymalı?",
      "body": "Kitabın ağırlık merkezinden düşey bir doğru geçir. Dirsekten bu doğruya en kısa yol yataydır. Bu uzaklığa <strong>moment kolu</strong> denir. Birimi metre olan bu uzunluğu newton cinsinden kuvvetle çarptığında momenti newton metre cinsinden bulursun.",
      "formula": "F<sub>m</sub> = ((W<sub>kol</sub> d<sub>kol</sub> + m g d<sub>yük</sub>) sin θ) / d<sub>m</sub>",
      "formulaNote": "W ön kolun ağırlığını, m eldeki kütleyi, dₘ kasın sabit kabul edilen moment kolunu gösterir. Hesaplarda g = 9,81 m/s².",
      "more": "Eğik bir ön kolda yatay uzunluk nasıl bulunur?",
      "further": [
        "Yükün dirseğe uzaklığı d, ön kolun düşeyle açısı θ ise moment kolu d sin θ olur. Düşeyden 30° uzaklaştığında sin 30° = 0,5 olduğu için 30 cm’nin 15 cm’si hesaba girer. Yatayda ise 30 cm’nin tamamını kullanırsın.",
        "Ön kolun ağırlığını da sayacaksan bu kez kolun kendi kütle merkezinden ikinci bir düşey doğru geçir. Her iki ağırlığın dirseğe göre momentini topla. Pazı kasının çekişini bulmak için toplamı kasın moment koluna böl."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Dengede eşit olan ne?",
      "body": "Yük, kolu aşağı döndürmeye çalışır. Pazı kası ters yönde çeker. Tutuş sabitse iki yöndeki toplam momentler eşittir. Kasın çekme doğrultusu dirseğe daha yakınsa aynı momenti oluşturmak için kasın daha büyük kuvvet uygulaması gerekir.",
      "formula": "MA = d<sub>m</sub>/d<sub>yük</sub>   ·   F<sub>m</sub> ≈ (m g)/MA",
      "formulaNote": "Bu eşitlik yatay konumda, yalnız eldeki yük hesaba katıldığında geçerli. Diğer açılarda yük momenti sin θ ile değişir.",
      "more": "Kısa moment kolunun bir kazancı var mı?",
      "further": [
        "Dirsek dayanak, kitap yük. Kasın kuvvet uyguladığı nokta ikisinin arasında kaldığı için bu düzenek <strong>üçüncü sınıf kaldıraçtır</strong>. Dirseğin çevresinde küçük bir dönüşte elin, dirseğe yakın bir noktadan daha uzun bir yay çizer.",
        "Yatay ön kolda yükün moment kolu 35 cm, kasınki 4 cm ise yalnız yükü dengeleyen kas, yükün ağırlığının 35/4 = 8,75 katı kuvvet uygular. Mekanik üstünlük (MA), yük kuvvetinin kas kuvvetine oranıdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Üç kaldıraçta ortadaki nokta",
      "body": "Üç çizimde de dayanağı, yükü ve kasın kuvvet uyguladığı noktayı işaretle. Başın dengesini gösteren örnekte dayanak, parmak ucuna yükselme örneğinde yük, dirsek örneğinde ise kasın bağlandığı nokta ortadadır.",
      "formula": "F<sub>ç</sub> = W r<sub>y</sub> / r<sub>ç</sub>",
      "formulaNote": "rᵧ yükün, rç uygulanan kuvvetin moment kolu. Örneklerde tek bir düzlemde çalışıyoruz.",
      "more": "Sınıfları aynı koşulda nasıl karşılaştırırsın?",
      "further": [
        "Ön ayarlarda hem yük hem de uzunluklar değişiyor. Yalnızca geometrinin etkisini görmek için üç örnekte de yükün 20 N olduğu tabloyu oku. İkinci sınıf kaldıraçta yük dayanağa daha yakın olduğu için daha küçük kuvvetle dengelenebilir. Birinci sınıfta hangi tarafın moment kolunun daha uzun olduğuna bakmalısın."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Karşı kas devreye girerse",
      "body": "Durgun ön kolda arka kol kası da çekmeye başlasın. Yükü ve açıyı sabit tuttuğunda bile pazı kasının dengeleyeceği moment artar. Bu yüzden yalnızca kitabın ağırlığına bakarak eklemdeki toplam kuvveti bulamazsın.",
      "formula": "Ek moment oranı = 0,20 × 1,2 = 0,24",
      "formulaNote": "Karşı kasın kuvveti için başlangıçtaki pazı kuvvetini temel alıyoruz.",
      "more": "Karşı kas %20 çekerse neden %24 ek moment doğar?",
      "further": [
        "Karşı kasın kuvveti başlangıçtaki pazı kuvvetinin %20’si, moment kolu da pazı kasınınkinin 1,2 katı olsun. Bu iki oran çarpıldığında ek momenti bulursun. Eklem tepkisini hesaplarken ise bütün kuvvetleri yönleriyle birlikte toplaman gerekir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir tutuş, birden çok çözüm",
      "body": "Bu modelde ön kolu sert bir çubuk gibi ele alıyoruz. Kasın moment kolunu da sabit tutuyoruz. Gerçekte bu uzunluk açıyla değişebilir. Birden çok kas aynı işi paylaştığında dışarıdan gördüğün tek bir duruş, her kasın ne kadar çektiğini söylemez.",
      "formula": "2B statik · tek kas · g = 9,81 m/s²",
      "formulaNote": "Tıbbi tavsiye veya tanı aracı değildir. Atölye ve laboratuvar yanıtları yalnızca bu denklemlere göredir.",
      "more": "Hareket başlayınca hangi varsayım değişir?",
      "further": [
        "Kitabı hızla kaldırırken ön kol açısal ivme kazanıyorsa karşıt momentlerin toplamı artık sıfır olamaz. Animasyondaki her kareyi, o açıda durup yükü sabit tuttuğun ayrı bir denge örneği gibi oku. Ekran bir kişinin kas kuvvetini ölçmüyor."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href='#moment-hedefi'>iki tutuşu eşleştir</a>. <a href='#dirsek-kuvvet-atolyesi'>Kitap deneyinde</a> ölçüler değişiyor. Kol boyunca uzaklık 35 cm, kitaptaki kütle 2 kg. Tahminini kaydet ve ön kolun ağırlığını da hesaba kattığında sonucun ne kadar değiştiğini ölç.",
    "experiments": [
      {
        "id": "deney-yirmi-newton-mu-yuz-yetmis-newton-mu",
        "title": "İki kilogramı dengeleyen kas",
        "predict": "Kitap dirseğe 35 cm uzaklıkta, kasın moment kolu 4 cm. Ön kol yatayken yalnızca kitabı dengeleyen kas kuvveti 20 N’a mı, 170 N’a mı daha yakın olur?",
        "do": "Tahminini <a href='#dirsek-kuvvet-atolyesi'>kitap deneyinde</a> gerekçelendir. Ardından aynı ölçüleri dirsek çiziminde aç.",
        "observe": "Kitabın ağırlığı 19,62 N iken kasın çekme kuvveti yaklaşık 171,7 N.",
        "explain": "Kitap 19,62 × 0,35 = 6,867 N·m moment oluşturuyor. Bunu 0,04 m’lik moment koluyla dengelemek için 6,867/0,04 = 171,675 N gerekiyor."
      },
      {
        "id": "deney-kol-agirligi-kutusu-ne-kadar-ekler",
        "title": "Ön kolun ağırlığı ne kadar fark yaratır?",
        "predict": "Ön kolun ağırlığı 15 N, kütle merkezi dirsekten 15 cm uzakta. Bu katkı için kasın kaç newton daha çekmesi gerekir?",
        "do": "<a href='#dirsek'>Dirsek çiziminde</a> 2 kg’lık yükü yatay tut. Ön kolun ağırlığını ekle. İki kuvvetin farkını bul.",
        "observe": "Yaklaşık 171,7 N ile 227,9 N arasında 56,25 N fark var.",
        "explain": "Ek moment 15 × 0,15 = 2,25 N·m. Kasın moment koluna bölersen 2,25/0,04 = 56,25 N elde edersin."
      },
      {
        "id": "deney-baldir-neden-daha-kucuk-kas-kuvveti-gosterir",
        "title": "Aynı yükü üç kaldıraçla dengele",
        "predict": "Her üç kaldıraçta aynı 20 N yükü kullanırsan hangisinde 20 N’dan az bir kuvvet yeter?",
        "do": "<a href='#sinif'>Kaldıraç sınıflarında</a> çizimleri karşılaştır. Eşit yük tablosunda kuvvetlerin sırasını oku.",
        "observe": "Baş ve boyun modelinde 48 N, baldır modelinde yaklaşık 8,57 N ve dirsekte 175 N gerekiyor.",
        "explain": "Baldır modelinde yükün moment kolu 18 cm, uygulanan kuvvetinki 42 cm. 20 × 18/42 ≈ 8,57 N yeterli."
      },
      {
        "id": "deney-antagonist-bicepsi-yorar-mi",
        "title": "Karşı kasın etkisi",
        "predict": "Karşı kasın çekişini başlangıçtaki pazı kuvvetinin %20’sine getirirsen pazı kasının kuvveti tam %20 mi artar?",
        "do": "<a href='#denge'>Durgun tutuşta</a> açıyı 90°, kütleyi 2 kg seç. Karşı kasın oranını sıfırdan %20’ye getir.",
        "observe": "Gereken kuvvet 171,675 N’dan yaklaşık 212,88 N’a çıktı. Artış %24.",
        "explain": "Karşı kasın moment kolu %20 daha uzun. Dolayısıyla başlangıç kuvvetinin beşte biriyle başlangıç momentinin %24’ü kadar ek moment üretiyor."
      }
    ]
  },
  "wow": [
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
  "reasoning": [
    {
      "title": "Aynı momenti iki türlü elde etmek",
      "example": "20 N ağırlığındaki kitap bir duruşta dirsekten 30 cm uzakta, düşeyle açı 30°. İkinci duruşta kitap 15 cm uzakta ve ön kol yatay.",
      "prompt": "Duruşların hangisinde kitap daha büyük bir moment oluşturur? Ön kolun kendi ağırlığını hesaba katınca kas kuvvetleri için de aynı karşılaştırmayı yapabilir misin?",
      "model": "İki duruşta da kitap için yatay uzaklık 15 cm. Kitabın momenti iki kez de 3 N·m. Yatay duruşta ön kolun kendi ağırlığının moment kolu diğer duruştakinin iki katı. Kasın moment kolunu sabit tutarsak ikinci durumda daha çok çekmesi gerekir."
    }
  ],
  "worked": {
    "title": "Yük yarı yolda, kol yatay",
    "prompt": "20 N’luk yükü önce dirseğe 30 cm uzakta, düşeyle 30° açı yapan kolda tut. Sonra yükü dirseğe 15 cm uzaklığa getirip kolu yatay tut. Kasın moment kolu iki durumda da 4 cm. Ön kolun ağırlığını saymazsan hangi tutuş daha büyük kas kuvveti gerektirir?",
    "steps": [
      "İlk tutuşta düşeyle açı 30°. Yatay uzaklık 30 cm’nin yarısı, yani 15 cm.",
      "İkinci tutuşta kol yatay. Bu kez dirsekle yük arasındaki 15 cm’nin tamamı moment kolu.",
      "İki durumda da yükün momenti 20 × 0,15 = 3 N·m. Kasın moment kolunu da metreye çevir. 4 cm = 0,04 m.",
      "Kasın karşı yönde 3 N·m üretmesi için gereken kuvvet 3 / 0,04 = 75 N."
    ],
    "result": "İki tutuş da 75 N gerektiriyor. Yükü dirseğe yaklaştırdın ama aynı anda kolu yatay hâle getirerek bu değişimin etkisini dengeledin."
  },
  "misconceptions": [
    {
      "myth": "Eldeki ağırlık kadar, yaklaşık mg kadar biceps çeker.",
      "truth": "Kartlardaki mg yalnızca yük kuvvetidir (varsayılanda 19,62 N). Biceps F_m ≈ 227,93 N (kol dahil) veya ≈ 171,68 N (kol hariç) okur. Moment kolu d_m kısa olduğu için τ/d_m büyür; atölye bu yanılgıyı özellikle 20 N şıkkıyla sınar."
    },
    {
      "myth": "Üçüncü sınıf kaldıraçta mekanik üstünlük birin üstündedir; kas yükten az çeker.",
      "truth": "Burada MA = d_m/d_yük ≈ 0,114 &lt; 1. Üçüncü sınıf kası yük ile dayanak arasına koyar; F_m &gt; mg normaldir. Kazanç hız ve yoldadır: kas 1 cm kısalırken el yaklaşık d_yük/d_m ≈ 8,8 cm yol alır."
    },
    {
      "myth": "Antagonist (triceps) bicepsi rahatlatır; payı artırmak F_m'yi düşürür.",
      "truth": "Denge sekmesinde antagonist oranı yükseldikçe F_m artar (%20'de ≈ 212,88 N). Zıt yönde moment üreten kas, aynı yükü tutmak için agonisti güçlendirir. Gerçek koordinasyon karmaşıktır; model yalnızca statik çekişmeyi gösterir."
    }
  ],
  "glossary": [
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
  "bridge": {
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
  "quiz": [
    {
      "question": "Hangi durumda 20 N’luk bir yükün dirseğe göre momenti sıfır olur?",
      "options": [
        "Ön kol yatayken",
        "Ağırlığın doğrultusu dirsekten geçerken",
        "Kas ve yük aynı kuvveti uygularken"
      ],
      "answer": 1,
      "explanation": "Kuvvetin doğrultusu dirsekten geçerse dik uzaklık sıfırdır. Ağırlık aşağı doğru çekmeyi sürdürür."
    },
    {
      "question": "Yükün momenti 3 N·m. Kasın moment kolu 6 cm ise yalnızca bu yükü dengelemek için kaç newton gerekir?",
      "options": [
        "50 N",
        "18 N",
        "0,18 N"
      ],
      "answer": 0,
      "explanation": "6 cm’yi 0,06 m’ye çevir. Kas kuvveti × 0,06 m = 3 N·m olduğundan kuvvet 50 N çıkar."
    },
    {
      "question": "Ön kolun açısı ve eldeki yük aynı. Pazı kasının daha fazla çekmesi hangi gözlemle açıklanabilir?",
      "options": [
        "Yükün ağırlığı azaldı.",
        "Karşı kasın çekişi azaldı.",
        "Karşı yöndeki kas da çekmeye başladı."
      ],
      "answer": 2,
      "explanation": "Karşı kasın momenti yükünkiyle aynı yöndeyse pazı kası iki momentin toplamını dengeler."
    }
  ],
  "next": [
    {
      "href": "anatomi-ve-fizyoloji.html",
      "title": "Anatomi ve Fizyoloji: Kas Kaldıraçları, Solunum Mekaniği ve Gözün Optiği",
      "why": "Dirsek hesabını göğüs–akciğer basıncı ve göz diyoptri modelleriyle yan yana gör; bedenin aynı takas fikrini başka düzeneklerde sürdürür."
    },
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge: Kaldıraç, Ağırlık Merkezi ve Statik",
      "why": "Στ = 0'ın tahta, merdiven ve serbest bırakılan kirişteki genel hâli; dirsek momenti buradan özel bir örnektir."
    },
    {
      "href": "homeostaz-ve-geri-besleme.html",
      "title": "Homeostaz ve Geri Besleme: Döngü, Glukoz–İnsülin, Isı ve İki Durumluluk",
      "why": "Kas–iskelet mekaniğinin ötesinde bedenin dengeyi sürdürme mantığı: geri beslemeli döngüler ve set noktası."
    },
    {
      "href": "statik.html",
      "title": "Statik: Yük, Mesnet ve Denge",
      "why": "Moment denkleminin kiriş, kafes ve mesnetlerdeki tam statik çözümü; dirsek şeması buranın tek serbestlik dereceli kesiti."
    }
  ],
  "sources": [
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı kitabı tutarken pazı kasın neden bazen daha çok çeker?",
    "intro": "Dirseğini masaya daya. Avucundaki kitabı önce ön kolun yatayken, sonra kitabı dirseğinin tam üstüne getirerek tuttuğunu düşün. Terazi kitabı iki durumda da aynı tartar. Peki kitabın dirseğini döndürme eğilimi neye bağlı?",
    "lens": "Kırmızı oku aşağı doğru uzattığını düşün. Bu doğruyla dirsek arasındaki sarı çizgiyi izle. Yükü kolun ortasına alınca aynı açıda ne değişti?",
    "practice": "Açıyı ve yükün yerini birlikte değiştir",
    "takeaway": "Bir yükün dirseğe göre momentini bulmak için ağırlığını, dirsekten kuvvetin doğrultusuna olan dik uzaklıkla çarp. İki tutuşu karşılaştırırken hem bu uzaklığı hem de kasın moment kolunu kontrol et. Denge, karşıt momentlerin eşit olmasını gerektirir."
  }
};
