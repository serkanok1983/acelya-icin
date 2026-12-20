window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["oyun-2048"] = {
  "moments": {
    "2 · 2 · 2 · 2": {
      "at": 760,
      "question": "Toplam 8 iken alta neden yalnız 4 ulaştı?",
      "description": "İlk çiftin iki yolu tek 4’te sona erdi. İkinci çiftin izleri hâlâ yolda. Puanı artıracak bir birleşme daha var."
    },
    "2 · 2 · 4 · 8": {
      "at": 760,
      "question": "İlk iki sonuç 4. Hangi 4 puan kazandırdı?",
      "description": "Solda iki nokta, sağında tek nokta var. İki yolu bir araya getiren ilk 4 puan kazandırdı. Üst sıradaki 8 henüz yerine ulaşmadı."
    }
  },
  "predict": "Seçtiğin satırı sola kaydırınca kaç yeni sayı oluşacak? İki 4 yan yana gelirse aynı hamlede bir de 8 yapabilir misin?",
  "transfer": {
    "prompt": "Sırada üç tane 4 varsa sola kaydırdıktan sonra hangi iki taş kalır?",
    "answer": "Soldaki iki taş 8 olur. En sağdaki 4 artar. Sıra 8 ve 4 ile biter, kazanılan puan 8 olur."
  },
  "slug": "oyun-2048",
  "title": "2048: İkinin Kuvvetleriyle Muhasebe",
  "field": "Oyun",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı taşı elde eden iki oyuncu neden farklı puanlar alır? Başlangıç taşını 2 seç. Son iki taşı önceden birleştirip ilk hamlenin puanını karşılaştır.",
  "hook": "Aynı taşı elde eden iki oyuncu neden farklı puanlar alır? Ekranda tek bir 8 kaldı. Bir oyuncu dört tane 2 ile, diğeri iki tane 2 ve bir tane 4 ile başladı. İkisi de sola iki kez kaydırdı. Oyunu geri sararsan puan farkını hangi hamlede görürsün?",
  "bigIdea": "Birleşme taşlardaki toplamı korur. Puan, o hamlede birleşerek oluşan taşların değerleri kadar artar. Aynı taş tek hamlede ikinci kez birleşemez.",
  "story": [
    "Bir kâğıdı ikiye böl. Sol yarıya 2, 2, 2, 2 yaz. Sağ yarıya 2, bir boşluk, 2 ve 4 koy. Her yarıyı kendi içinde sola kaydır. İkisi de 4, 4 ile bitiyor. Şimdi yalnızca bugün doğan sayıların altını çiz. İki kâğıdı birbirinden ayıran ayrıntı, son satıra bakan birinin göremeyeceği bir bilgidir.",
    "Mart 2014'te İtalyan web geliştiricisi Gabriele Cirulli on dokuz yaşındaydı ve kendine bir soru soruyordu: sıfırdan bir oyun yazabilir miyim? Bir hafta sonunu JavaScript ve CSS'e ayırdı; ortaya çıkan şeyi 9 Mart 2014'te GitHub'a açık kaynak olarak koydu ve 'vakit geçirmek için' yaptığını söyledi. Fikir ona ait değildi, bunu hiç gizlemedi: oyun, Veewo Studio'nun <em>1024</em>'ünden ve Saming'in aynı adlı <em>2048</em>'inden esinlenmişti; onların arkasında da bir ay kadar önce iOS'ta çıkan <strong>Threes</strong> vardı. Bir haftadan kısa sürede sayfayı dört milyondan fazla kişi ziyaret etti. Cirulli oyundan para kazanmayı reddetti; gerekçesi, 'kendi icat etmediği bir fikirden' kâr etmek istememesiydi.",
    "Threes'in yapımcıları Asher Vollmer ve Greg Wohlwend için tablo daha buruktu. Onların oyununda 1 ile 2 birleşip 3 oluyor, sonra üçün katları ikiye katlanıyordu ve taşlar tahtanın ucuna kadar kaymıyor, yalnızca bir kare ilerliyordu. 2048'in kuralını, yani aynı sayıların birleşmesini ve taşların duvara kadar kaymasını, geliştirme sırasında deneyip 'fazla kolay' diye elediklerini söylediler; 2014'te Wired'a, ikisinin de 2048'i ilk denemede bitirdiğini anlattılar. Bu onların anlatımıdır; ama kuralın oyunu kolaylaştırdığı doğru: duvara kadar kayan taşlar bir köşeyi sabit tutmayı mümkün kılar ve bütün iyi stratejiler bunun üstüne kuruludur.",
    "Oyunun ikinci hayatı bilgisayar bilimi dersliklerinde geçti. Kuralları bir sayfaya sığıyor, ama her hamleden sonra zar atılıyor: yeni taş rastgele bir boş kareye, yüzde 90 olasılıkla 2, yüzde 10 olasılıkla 4 olarak düşüyor. Bu, rakibi şans olan oyunlar için yazılmış <strong>expectimax</strong> aramasının ders kitabı örneği. Karmaşıklık kuramcıları da boş durmadı: 2014'te Rahul Mehta oyunun bir çeşitlemesinin PSPACE-tam olduğunu, 2015'te Stefan Langerman ile Yushi Uno, m×n'lik tahtalarda belli bir taşa ulaşılıp ulaşılamayacağına karar vermenin NP-zor olduğunu gösterdi. Bir hafta sonu projesi için fena bir akademik kariyer sayılmaz."
  ],
  "core": [
    {
      "heading": "Boşluk kapanınca",
      "body": "Sola kaydırırken önce boş yerleri kapat. Soldan başlayıp yan yana gelen eşit taşları çiftle. Oluşan taşı o hamle için ayır. Sırada ona eşit bir taş varsa bile onu ancak bir sonraki kaydırmada kullanabilirsin.",
      "more": "Bağıntıyı ayrıntılı incele",
      "further": [
        "<strong>Yeni 4 neden bekliyor?</strong>",
        "Boşlukları çıkarıp sayıları sola yasla. İlk iki sayı eşitse onları birleştir ve <strong>sonucu ayrı bir satıra yaz</strong>. Solda tek kalan bir sayıyı da olduğu gibi geçir. Bir sonraki çifti ararken yalnız üst satırda kalan sayılara bak.<br><br>2, 2, 4, 8 ile dene. Alttaki ilk 4’ü sen ürettin, ikinci 4 zaten vardı. İlkini üst satıra geri koysaydın işlem zincirleme sürerdi. İkili yazımdaki eldeyi hatırla. Bir üst basamağa geçmenin aritmetiği aynı olsa da burada elde bir hamle bekler.",
        "2<sup>k</sup> + 2<sup>k</sup> = 2<sup>k+1</sup>"
      ]
    },
    {
      "heading": "Bozulmayan toplam: hamle başına 2.2",
      "body": "Bir hamlede kaç birleşme olursa olsun, taşların toplamı aynı kalır; birleşme toplamı değil taş sayısını değiştirir. Toplamı büyüten tek olay hamle sonunda doğan taştır. Sayfanın kodu bunu 0.9 olasılıkla 2, 0.1 olasılıkla 4 yapar; <strong>beklenen değer</strong> 0.9 × 2 + 0.1 × 4 = 2.2 olur. Oyun iki taşla başladığından, m geçerli hamleden sonra tahtadaki toplam ortalamada 4.4 + 2.2·m'dir. Buradan bir hız sınırı çıkar: 2048 taşını görmek için toplamın en az 2048 olması gerekir; bu da ortalamada dokuz yüz küsur hamle, zarların hepsi 4 gelse bile 510 hamle demektir. Hiçbir strateji bunu kısaltamaz; strateji yalnızca o kadar hamle boyunca tahtanın tıkanmamasını sağlar. Tahtayı hiç kıpırdatmayan bir tuş hamle sayılmaz ve taş doğurmaz.",
      "formula": "S<sub>m</sub> = S<sub>0</sub> + 2m + 2d,  E[S<sub>m</sub>] = 4.4 + 2.2·m",
      "formulaNote": "S tahtadaki toplam, m geçerli hamle sayısı, d bu hamlelerde doğan 4'lerin sayısı; her 4, bir 2'den iki fazla getirir."
    },
    {
      "heading": "Skorun formülü ve içindeki sayaç",
      "body": "Sayfa skoru şöyle tutar: her birleşmede, oluşan taşın değeri kadar puan. Yalnız 2'lerden kurulan bir 2<sup>k</sup> taşının toplam kaç puan getirdiğini P(k) ile gösterelim. Onu kurmak için iki tane 2<sup>k−1</sup> gerekir, son birleşme de 2<sup>k</sup> puan verir: P(k) = 2·P(k−1) + 2<sup>k</sup>, P(1) = 0. Çözümü P(k) = (k−1)·2<sup>k</sup>'dir; yerine koyarak doğrulayabilirsin. Bir 2048 taşı 10 × 2048 = 20 480 puan demektir. Ama 4 olarak doğan bir taş, iki 2'nin birleşmesinden gelseydi kazandıracağı 4 puanı kazandırmamıştır. Sonuç: skor, tahtadaki taşlardan hesaplanan 'ideal' değerden tam olarak 4 × (doğan 4 sayısı) kadar eksiktir. Skor göstergesi, zarların kaç kez 4 geldiğini sessizce sayar.",
      "formula": "Skor = Σ (k − 1)·2<sup>k</sup> − 4·d",
      "formulaNote": "Toplam tahtadaki bütün taşlar üzerinden; d, başlangıçtaki iki taş dahil 4 olarak doğan taşların sayısı."
    },
    {
      "heading": "Tavan: neden 131 072?",
      "body": "2<sup>n</sup> taşını yapmak için iki tane 2<sup>n−1</sup> yan yana gelmelidir. İkincisini kurarken birincisi bir kareyi işgal eder; ikincinin ikinci yarısını kurarken bir kare daha dolar. Zinciri sonuna kadar izle: son birleşmeden hemen önce tahtada 2<sup>n−1</sup>, 2<sup>n−2</sup>, …, 8, 4 ve yeni doğmuş bir 4 daha durmak zorundadır. Bu n − 1 taş eder ve tahtada yalnızca 16 kare vardır: n − 1 ≤ 16, yani n ≤ 17. En büyük taş 2<sup>17</sup> = 131 072'dir ve ancak zincirin son halkası 4 olarak doğarsa kurulabilir. Yalnız 2 doğuran bir sürümde zincir bir halka uzar, tavan 2<sup>16</sup> = 65 536'ya iner. Tavan tahtanın alanıyla doğrusal, taşın değeriyle üstel büyür: her fazladan kare, ulaşılabilir en büyük sayıyı ikiye katlar.",
      "formula": "n<sub>max</sub> = (kare sayısı) + 1 = 17",
      "formulaNote": "4 doğabildiği için +1; yalnız 2 doğsaydı n<sub>max</sub> kare sayısına, 16'ya eşit olurdu."
    },
    {
      "heading": "Şansa karşı oynamak: expectimax",
      "body": "2048 bir <strong>Markov karar süreci</strong>dir: durum tahtanın o anki hâli, eylem dört yönden biri, sonuç ise bir olasılık dağılımıdır. e boş kare kalıyorsa hamlenin 2e olası devamı vardır; her kareye 0.9/e olasılıkla 2, 0.1/e olasılıkla 4 düşer. Geleceği yalnız şimdiki tahta belirler, oraya nasıl geldiğin değil; 'Markov' sözü bunu söyler. En iyi oyun, her durumun değerini şu kuralla tanımlar: kendi sıranda en iyi eylemi seç (max), zarın sırasında olasılıklarla ağırlıklı ortalama al (beklenti). Bu iki düğüm türünü sırayla açan ağaç aramasına <em>expectimax</em> denir. Ağaç çok hızlı dallanır ve durum sayısının kaba üst sınırı 18<sup>16</sup> ≈ 1.2 × 10<sup>20</sup>'dir; bu yüzden programlar birkaç hamle derine bakar, gerisini 'büyük taş köşede mi, sıra düzgün azalıyor mu, kaç boş kare var' gibi ölçütlerle tahmin eder.",
      "formula": "V(s) = max<sub>a</sub> Σ<sub>s′</sub> P(s′ | s, a)·[ r(s, a) + V(s′) ]",
      "formulaNote": "Bellman denklemi: s durum, a yön, r o hamlede kazanılan puan, s′ zar atıldıktan sonraki tahta.",
      "more": "Ek çözüm ve oyun alıştırması",
      "further": [
        "<strong>2048'e giden yolun hesabı</strong>",
        "Yeni taşın 2 olma olasılığı %90, 4 olma olasılığı %10. Masadaki bir 2048’in geçmişini ne kadar geriye doğru okuyabilirsin? Puanını tam belirlemek için hangi bilgiyi bilmen gerekir? Her geçerli hamlede eklenen değerin ortalamasından yararlanarak gereken hamle sayısını kabaca tahmin et.",
        "Puan bağıntısını kur. Yalnız 2'lerden yapılan 2<sup>k</sup> taşı için P(k) = 2·P(k−1) + 2<sup>k</sup>, P(1) = 0. Sırayla: P(2) = 4, P(3) = 16, P(4) = 48, P(5) = 128. Örüntü P(k) = (k − 1)·2<sup>k</sup>; denetle: 2·(k − 2)·2<sup>k−1</sup> + 2<sup>k</sup> = (k − 1)·2<sup>k</sup>.",
        "2048 = 2<sup>11</sup> için P(11) = 10 × 2048 = 20 480 puan. Bu, hiç 4 doğmadığı varsayımıyla taşın tek başına getirdiği puandır.",
        "Hamle sayısını toplamdan bul. Tahtada 2048 varsa toplam en az 2048'dir. Beklenen toplam 4.4 + 2.2·m olduğundan 4.4 + 2.2·m = 2048 eşitliği m ≈ 929 hamle verir. Kesin bir alt sınır da var: her taş 4 doğsa bile en az (2048 − 8)/4 = 510 hamle gerekir.",
        "4'lerin düzeltmesini ekle. 929 hamlede 931 taş doğar; onda biri, yaklaşık 93'ü 4'tür. Her biri 4 puan eksiltir: 93 × 4 ≈ 372 puan. Yalnız 2048 taşının payı 20 480 − 372 ≈ 20 100 puana iner.",
        "Örneği değiştir. Tahtada 2048 taşının yanında toplam değeri 100 olan başka taşlar bulunsun. Beklenen artışla yapılan aynı kestirim yaklaşık 100/2,2 ≈ 45 hamle büyür. Tahtanın son durumunu bilmeden ilk 2048’in oluşacağı hamleyi kesin söyleyemezsin.",
        "Yalnız 2 değerli taşlardan üretilen tek bir 2048 taşı 20.480 birleşme puanı getirir. Doğrudan gelen her 4 taşı bu taşın soy ağacında bir 2 + 2 birleşmesini atlar ve katkıyı 4 puan azaltır. Tahtaya hamle başına ortalama 2,2 birim eklendiğinden toplamın 2.048’e çıkması için yaklaşık 929 geçerli hamlelik bir ölçek buluruz. Tahtadaki toplamın 2.048 olması tek bir 2048 taşı kurulduğunu göstermez.",
        "<strong>Dört tane 2 sekiz eder mi?</strong>",
        "Dört tane 2’yi tek seferde sola itince bir tane 8 görebilir misin? Boşluk bırakarak aynı sonuca daha az puanla ulaşabilir misin?",
        "Önce dört tane 2’yi seç. Sonra 2, boş, 2, 4 örneğine geç. İki son satırı ve puanları yan yana yaz. Aynı karşılaştırmayı oyunda yaparken yeni gelen taşı da işaretle.",
        "İki denemede de ilk iki yerde 4 görüyorsun. İlkinde ikisi birden yeni, puan 8. İkincisinde sağdaki 4 üst satırdan tek başına geldi, puan 4.",
        "Yeni bir 4’ün iki kaynağı vardır. Yalnızca yeri değişen 4’ün tek kaynağı olur. Son tablo aynı görünse bile puanı belirlemek için hangi sayıların birleştiğini bilmelisin."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-hamle\">İki hamlede puanın izini sür</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki hamlede puanın izini sür",
        "id": "deney-dort-tane-2-sekiz-eder-mi",
        "predict": "Sonda tek bir 8 görmen kaç puan kazanıldığını söyler mi?",
        "do": "Başlangıç taşını 2 seç. Son iki taşı önceden birleştirip ilk hamlenin puanını karşılaştır.",
        "observe": "İkinci hamle aynı puanı verir. İlk hamledeyse önceden oluşan 4 için yeniden puan yazılmaz.",
        "explain": "Burada iki hamle arasına yeni taş koymuyoruz. Oyunda gelen yeni taş, tahtadaki toplamı artırır."
      },
      {
        "title": "On hamlede toplam ne kadar büyür?",
        "predict": "Yeni oyunda tahtadaki iki taşı topla. On geçerli hamle sonra toplam en az ve en çok kaç olabilir? En olası değer hangisi?",
        "do": "Yeni Oyun'a bas, başlangıç toplamını yaz (4, 6 ya da 8). Tahtayı gerçekten kıpırdatan tam on hamle yap; birleşmeleri hiç dert etme. Sonra tahtadaki bütün taşları topla. Birkaç oyunda tekrarla.",
        "observe": "Artış her zaman 20 ile 40 arasında bir çift sayıdır; çoğu kez 20 ya da 22, ara sıra 24. Hangi yöne bastığın, kaç birleşme yaptığın sonucu hiç etkilemez. Başlangıç toplamı beş oyunun dördünde 4'tür.",
        "explain": "Birleşme toplamı korur; her hamle 2 ya da 4 ekler. On hamlede hiç 4 gelmeme olasılığı 0.9<sup>10</sup> ≈ % 35 (artış 20), tam bir 4 gelmesi % 39 (artış 22), iki 4 gelmesi % 19 (artış 24). Ortalama artış 10 × 2.2 = 22. Başlangıçta iki taşın da 2 olması 0.9² = % 81.",
        "id": "deney-on-hamlede-toplam-ne-kadar-buyur"
      },
      {
        "title": "Skordan kaç tane 4 doğduğunu bul",
        "predict": "Oyun boyunca doğan 4'leri saymadın. Yalnızca son tahtaya ve Skor'a bakarak kaç tane olduklarını bulabilir misin? Kabaca kaç bekliyorsun?",
        "do": "Bir oyunu bitene kadar oyna (ya da istediğin anda dur). Tahtadaki her taş için (k − 1) × değer hesapla: 2 için 0, 4 için 4, 8 için 16, 16 için 48, 32 için 128, 64 için 320, 128 için 768, 256 için 1792. Hepsini topla, Skor'u çıkar, 4'e böl.",
        "observe": "Sonuç her zaman tam sayı çıkar. Örnek: tahtada 64, 32, 8, 4, 2, 2 varsa ideal değer 320 + 128 + 16 + 4 = 468'dir; Skor 452 gösteriyorsa (468 − 452)/4 = 4 tane 4 doğmuştur. Toplam 112 olduğundan 50 hamle yapılmış, 52 taş doğmuştur: on üçte biri 4.",
        "explain": "Her 2<sup>k</sup> taşı yalnız 2'lerden kurulsaydı (k − 1)·2<sup>k</sup> puan getirirdi; 4 olarak doğan her taş bunun 4 puanını eksik bırakır. Doğan taş sayısı hamle + 2'dir ve uzun oyunda 4'lerin payı onda bire yaklaşır. Benzetimde bu oran 0.100 çıkıyor.",
        "id": "deney-skordan-kac-tane-4-dogdugunu-bul"
      },
      {
        "title": "Rastgele parmak mı, köşe inadı mı?",
        "predict": "Tuşlara gözün kapalı rastgele basarsan en büyük taşın kaç olur? Hep aynı iki komşu yöne yüklenirsen ne değişir: skor iki katına çıkar mı, 2048 görünür mü?",
        "do": "Önce üç oyunu ok tuşlarına rastgele basarak bitir; skoru ve en büyük taşı yaz. Sonra birbirine dik iki yön seç (örneğin ← ve ↓): hep birincisine bas, tahta kıpırdamazsa ikincisine. O da kıpırdatmazsa ikincinin tersine (↑), yalnızca çaresiz kalınca birincinin tersine (→) bas.",
        "observe": "Rastgele oyun ortalama 118 geçerli hamlede biter, skor 1100 dolayındadır; en büyük taş oyunların yaklaşık % 48'inde 128, % 37'sinde 64, % 8'inde 256'dır. Köşe kuralında oyun ortalama 226 hamle sürer, skor 2550 dolayına çıkar; en büyük taş % 47 olasılıkla 256, % 38 olasılıkla 128, % 5 olasılıkla 512. Kırk bin oyunun hiçbirinde 1024 bile görünmedi.",
        "explain": "İki yöne yüklenmek büyük taşları bir köşede toplar ve ortayı boş tutar; ömür iki katına çıkar, toplam da onunla birlikte: 2.2 × 226 ≈ 500. Ama 2048 için toplamın 2048'i aşması, yani ortalamada dokuz yüzden fazla hamle dayanmak gerekir. Bunu ezber bir tuş sırası sağlamaz; taşları büyükten küçüğe dizili tutan ve birkaç hamle ileriye bakan bir oyun sağlar.",
        "id": "deney-rastgele-parmak-mi-kose-inadi-mi"
      }
    ]
  },
  "wow": [
    {
      "title": "Sekiz birim, üç farklı puan",
      "body": "Yeni rastgele taşı bir an için dışarıda bırak. 8 tek başına kayarsa 0, yan yana iki 4 birleşirse 8 puan getirir. 2, 2, 4 satırıysa 4 puan getirir. Üç başlangıcın toplamı da 8. Sence son görüntüde hangi iki denemeyi ayırt etmek güçleşir?"
    },
    {
      "title": "Skorun tavanı: 3 932 156",
      "body": "Düşünülebilecek en dolu tahta, 4'ten 131 072'ye kadar on altı farklı taşın yan yana durduğu tahtadır: toplamı 262 140, yani 2<sup>18</sup> − 4. Skor formülü bu tahta için Σ (k − 1)·2<sup>k</sup> = 3 932 164 verir; oyun boyunca doğan her 4 bundan dört puan düşürür. En az iki taş 4 olarak doğmak zorundadır: 131 072 zincirinin son halkası ve tahtada duran 4'ün kendisi. Skor bu yüzden 3 932 156'yı geçemez. O tahtaya varmak için toplamın 262 140'a ulaşması, yani yaklaşık 119 000 hamle yapılması ve şansın sonuna kadar yaver gitmesi gerekir."
    },
    {
      "title": "Makineler 2048'i çoktan geçti",
      "body": "İnsanlar için 2048 taşı bir zaferdir; programlar için ısınma turu. Wikipedia'nın aktardığı 2025 tarihli bir denemede, expectimax türü bir aramayı önceden hesaplanmış oyun sonu tablolarıyla birleştiren bir program, 1200 oyunun % 99.9'unda 16 384 taşına, % 86.1'inde 32 768 taşına, % 8.4'ünde 65 536 taşına ulaştı. Tavandaki 131 072 ise hâlâ bir kuram sayısı: ona varmak için on altı karenin on altısının da kusursuz dizilmesi gerekiyor."
    }
  ],
  "worked": {
    "title": "Ortası boş bir sıra",
    "prompt": "Soldan sağa 2, boşluk, 2, 4 var. Yeni taş gelmezse sola iki kaydırmada kaç puan yazılır?",
    "steps": [
      "Boşluğu kapatınca iki tane 2 yan yana gelir.",
      "İlk çift birleşir ve 4 puan getirir. Eski 4 yalnızca kayar.",
      "İki tane 4 ikinci kaydırmada birleşip 8 puan getirir."
    ],
    "result": "Toplam puan 4 + 8 = 12 olur. Taşlardaki toplam her satırda 8 kalır."
  },
  "misconceptions": [
    {
      "myth": "Skor, tahtadaki taşların toplamıdır.",
      "truth": "Toplam hamle başına ortalama 2.2 artar ve birleşmelerden etkilenmez; skor ise yalnız birleşmelerle büyür. Tek bir 2<sup>k</sup> taşının toplama katkısı 2<sup>k</sup> olur. Yalnız 2’lerden kurulduğunda puana katkısı (k − 1)·2<sup>k</sup> olur. 2048 taşında bu 20.480 eder. Doğrudan doğan her 4, o taşın birleşme puanını 4 azaltır. Skor kabaca toplam × (log₂ toplam − 1) kadar büyür; toplam doğrusal ilerlerken skor ondan hızlı koşar."
    },
    {
      "myth": "Yeni gelen taş her zaman 2'dir.",
      "truth": "Sayfanın kodunda on taştan biri 4 olarak doğar. Bu küçük ayrıntı iki büyük şeyi değiştirir: tavanı 65 536'dan 131 072'ye çıkarır ve skoru her 4 için dört puan düşürür. Skor ile tahtayı karşılaştırarak kaç tane 4 doğduğunu sayabilirsin."
    },
    {
      "myth": "Yan yana dört eş taş tek hamlede iki kat yukarı çıkar.",
      "truth": "Bir taş bir hamlede yalnızca bir kez birleşir. 2, 2, 2, 2 dizisi 4, 4 olur, 8 olmaz; 4, 2, 2 dizisi de 4, 4'te durur. Zincirin ikinci halkası için aynı tuşa bir kez daha basman gerekir ve arada doğan taş planını bozabilir."
    },
    {
      "myth": "2048 taşı oyunun sonudur, daha büyüğü yoktur.",
      "truth": "Sayfa 2048'de bir şerit gösterip oyunu sürdürür. Kuramsal tavan 2<sup>17</sup> = 131 072'dir; çünkü son birleşmeden önce tahtada 65 536'dan 4'e kadar on beş taş ve bir 4 daha, toplam on altı taş durabilir. 2048, o merdivenin on yedi basamağından yalnızca on birincisi."
    }
  ],
  "glossary": [
    {
      "term": "İkinin kuvveti",
      "definition": "2'nin kendisiyle k kez çarpımı, 2<sup>k</sup>; tahtadaki her taş bu biçimdedir ve birleşme k'yi bir artırır."
    },
    {
      "term": "Değişmez (invaryant)",
      "definition": "Bir işlem boyunca değeri bozulmayan nicelik; burada birleşmeler sırasında taşların toplamı."
    },
    {
      "term": "Beklenen değer",
      "definition": "Olası sonuçların olasılıklarıyla ağırlıklı ortalaması; yeni taş için 0.9 × 2 + 0.1 × 4 = 2.2."
    },
    {
      "term": "Yineleme bağıntısı",
      "definition": "Bir dizinin terimini öncekiler cinsinden veren kural; skor için P(k) = 2·P(k−1) + 2<sup>k</sup>."
    },
    {
      "term": "Durum uzayı",
      "definition": "Oyunun bulunabileceği bütün tahtaların kümesi; 4×4 için kaba üst sınır 18<sup>16</sup> ≈ 1.2 × 10<sup>20</sup>."
    },
    {
      "term": "Markov karar süreci",
      "definition": "Sonraki durumun yalnız şimdiki duruma, seçilen eyleme ve şansa bağlı olduğu karar modeli."
    },
    {
      "term": "Expectimax",
      "definition": "Oyuncu düğümlerinde en büyüğü, şans düğümlerinde olasılık ağırlıklı ortalamayı alan oyun ağacı araması."
    },
    {
      "term": "Sezgisel değerlendirme",
      "definition": "Aramanın inemediği derinlikte tahtanın değerini boş kare sayısı ve taşların dizilişi gibi ölçütlerle tahmin eden işlev."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfadaki üç hesap üç ayrı lisans dersinin ilk haftasıdır. Toplamın birleşmede bozulmaması bir <strong>değişmez</strong> argümanıdır; Ayrık Matematik dersinde bir şeyin <em>yapılamayacağını</em> kanıtlamanın başlıca yolu budur ve 131 072 tavanı tam böyle bir kanıttır. P(k) = 2·P(k−1) + 2<sup>k</sup> bağıntısı, Algoritmalar dersinde birleştirmeli sıralamanın çalışma süresini veren T(n) = 2·T(n/2) + n ile aynı biçimdedir; çözümü de aynı yerden gelir: her düzeyde aynı iş, log n düzey. Hamle başına 2.2 ise Olasılık dersindeki beklentinin doğrusallığıdır: zarlar ne kadar dağınık düşerse düşsün, ortalamalar toplanır.",
      "Oyunu iyi oynayan programlar <strong>Yapay Zekâ</strong> dersinin konusudur. Expectimax, satrançtaki minimax'ın rakibi şans olan sürümüdür; değer fonksiyonunu elle yazmak yerine oynayarak öğrenmek ise <strong>pekiştirmeli öğrenme</strong>dir ve Bellman denklemi ikisinin de temelidir. Karmaşıklık kuramı tarafında dikkatli olmak gerekir: NP-zorluk ve PSPACE-tamlık sonuçları 4×4'lük oyun için değil, tahta büyüdükçe ve oyunun belli çeşitlemelerinde geçerlidir. Sabit boyutlu bir tahta sonlu bir nesnedir; zorluk, problemin büyüdükçe nasıl ölçeklendiğini anlatır. Bu ayrım Hesaplama Kuramı dersinin en sık karıştırılan noktalarından biridir."
    ],
    "topics": [
      "Değişmezler ve imkânsızlık kanıtları",
      "Yineleme bağıntıları",
      "Beklenen değer ve doğrusallığı",
      "Markov karar süreçleri",
      "Expectimax ve oyun ağaçları",
      "Pekiştirmeli öğrenme",
      "NP-zorluk ve PSPACE"
    ]
  },
  "quiz": [
    {
      "question": "Yan yana dört tane 4 tek hamlede sola kayarsa ne olur?",
      "options": [
        "Bir tane 16 oluşur.",
        "İki tane 8 oluşur.",
        "Bir tane 8 ve iki tane 4 kalır."
      ],
      "answer": 1,
      "explanation": "Her 4 yalnız bir çifte girer. Yeni oluşan iki 8 bir sonraki hamleyi bekler."
    },
    {
      "question": "Tahtada 512 taşını gören biri, oyunun başından beri en az kaç geçerli hamle yapmıştır?",
      "options": [
        "9, çünkü 512 = 2⁹",
        "126",
        "256",
        "512"
      ],
      "answer": 1,
      "explanation": "Toplam en az 512 olmalı. Başlangıç toplamı en çok 8, her hamlenin katkısı en çok 4'tür: 8 + 4m ≥ 512, m ≥ 126. Bu, bütün taşların 4 doğduğu en şanslı durumdur; ortalamada (512 − 4.4)/2.2 ≈ 231 hamle gerekir. Dokuz, katlama sayısıdır, hamle sayısı değil."
    },
    {
      "question": "Yalnızca 2'lerden kurulmuş tek bir 64 taşı, kurulana kadar skora toplam kaç puan yazdırmıştır?",
      "options": [
        "64",
        "128",
        "320",
        "384"
      ],
      "answer": 2,
      "explanation": "64 = 2⁶ ve P(k) = (k − 1)·2<sup>k</sup> olduğundan 5 × 64 = 320. Tek tek saymak da mümkün: 16 tane 4 (64 puan), 8 tane 8 (64), 4 tane 16 (64), 2 tane 32 (64) ve bir 64 (64): beş düzey, her düzeyde 64 puan."
    }
  ],
  "next": [
    {
      "href": "hanoi-kuleleri.html",
      "title": "Hanoi Kuleleri",
      "why": "Bir başka ikiye katlama: her yeni disk hamle sayısını 2ⁿ − 1 kuralıyla büyütür; yineleme bağıntısı çözmenin en temiz örneği."
    },
    {
      "href": "mayin-tarlasi.html",
      "title": "Mayın Tarlası",
      "why": "Şans yine işin içinde, ama bu kez gizli bilgi var: olasılığı sayarak bulmak ve NP-tamlık."
    },
    {
      "href": "isik-sondurme.html",
      "title": "Işık Söndürme",
      "why": "Şanssız, saf cebir bir bulmaca: ikili sayılar bu kez 1 + 1 = 0 kuralıyla toplanır."
    },
    {
      "href": "makine-ogrenmesi-derin-ogrenme-llm.html",
      "title": "Makine Öğrenmesi: Gradyan İnişi, Sinir Ağları ve Dil Modelleri",
      "why": "Değer fonksiyonunu elle yazmak yerine veriden öğrenen yöntemlerin genel resmi."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · 2048 (video game)",
      "url": "https://en.wikipedia.org/wiki/2048_(video_game)",
      "note": "Cirulli'nin anlatımı, 9 Mart 2014 tarihi, Threes ve 1024 ile ilişkisi, 131 072 tavanı ve yapay zekâ denemelerinin sonuçları (İngilizce)."
    },
    {
      "title": "arXiv · Langerman ve Uno, Threes!, Fives, 1024!, and 2048 are Hard (2015)",
      "url": "https://arxiv.org/abs/1505.04274",
      "note": "m×n tahtalarda belli bir taşa ulaşılıp ulaşılamayacağına karar vermenin NP-zor olduğunu gösteren makale (İngilizce)."
    },
    {
      "title": "arXiv · Mehta, 2048 is (PSPACE) Hard, but Sometimes Easy (2014)",
      "url": "https://arxiv.org/abs/1408.6315",
      "note": "n×n tahtada verilen bir konumdan hedef konuma ulaşma problemi için PSPACE-tamlık kanıtı; hamle dizisi önceden belliyse hızlı bir algoritma (İngilizce)."
    },
    {
      "title": "UC Berkeley · CS 188 Introduction to Artificial Intelligence",
      "url": "https://inst.eecs.berkeley.edu/~cs188/",
      "note": "Expectimax, Markov karar süreçleri ve Bellman denklemi için açık ders notları ve videolar (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı taşı elde eden iki oyuncu neden farklı puanlar alır?",
    "intro": "Ekranda tek bir 8 kaldı. Bir oyuncu dört tane 2 ile, diğeri iki tane 2 ve bir tane 4 ile başladı. İkisi de sola iki kez kaydırdı. Oyunu geri sararsan puan farkını hangi hamlede görürsün?",
    "lens": "Alt sıraya gelen ilk iki taşı izle. Değeri 4 olan bir taşın kaç ayrı izden geldiğini noktaları sayarak bul.",
    "practice": "Taşların toplamıyla puanı ayır",
    "takeaway": "Birleşme taşlardaki toplamı korur. Puan, o hamlede birleşerek oluşan taşların değerleri kadar artar. Aynı taş tek hamlede ikinci kez birleşemez."
  }
};
