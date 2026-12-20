window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["makine-dili-assembly-c"] = {
  "predict": "R1’de 3, R2’de 4 varken aynı ADD komutunu art arda iki kez verirsen ikinci toplam hangi koşulda 11 olur?",
  "transfer": {
    "prompt": "Bir sayaçta R1 = 250, R2 = 6. Tur kazancı R2’de kalsın istiyorsun. Hangi ADD komutunu seçersin? İlk ve ikinci çalıştırmadan sonra R1’i ve elde bayrağını tahmin et.",
    "answer": "ADD R1, R2 toplamı R1’e yazar. İlk toplam 256 olduğu için R1’e 0 sığar ve elde 1 olur. İkinci ADD, 0 ile korunan 6’yı toplar. Önceki elde bu komuta eklenmez. R1 artık 6, yeni elde 0’dır."
  },
  "slug": "makine-dili-assembly-c",
  "title": "Makine Dili, Assembly ve C: Soyutlamanın Üç Katı",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "3 ile 4’ü toplarken hangisini koruyacağını seç. C’deki atamayı bir assembly komutuna ve iki bayta çevirip sonucu sekiz bitlik yazmaçlarda izle.",
  "hook": "İki işlem de 7 verdi. Sonraki toplamada neden farklı sonuç çıkıyor? Bir oyunda 3 puanın var, bu turda 4 puan kazandın. Ekranda 7 yazsın, ama tur sonunda kazandığın 4 puanı da ayrı görebilesin. İşlemcide sayılar için iki küçük yer var. Hangisine 7 yazarsın?",
  "bigIdea": "Bir <strong>yazmaç</strong> işlemcinin içinde bir sayı tutar. Bu modelde <code>ADD R1, R2</code> her iki yazmacı okur ve toplamı ilkine yazar. İlk yazmaç hem girdidir hem hedef. R2’de kalan 4, bir sonraki toplamada yeniden kullanılabilir.",
  "story": [
    "1945'te ENIAC'ı programlamak, duvar boyu panolarda kabloları takıp anahtarları çevirmek demekti; yeni bir hesap için makineyi günlerce yeniden kablolamak gerekiyordu. Program ile veri aynı bellekte, aynı türden sayılar olarak durabilsin fikri 21 Haziran 1948'de Manchester'da ete kemiğe büründü: 'Baby' lakaplı makine, 17 komutluk ilk saklı programı 52 dakika çalıştırıp 2<sup>18</sup> sayısının en büyük öz bölenini buldu. Ama o 17 komut da sayı olarak, elle, bit bit girilmişti. Kathleen Booth'un 1947'de Londra'daki Birkbeck Koleji'nin ARC makinesi için tasarladığı sembolik gösterim genellikle ilk <strong>assembly dili</strong> sayılır. 1949'da çalışmaya başlayan Cambridge'deki EDSAC'ta ise David Wheeler'ın yazdığı 'ilk emirler' programı, programcının <code>A</code> yazıp 'topla' demesine izin veriyor, harfleri sayıya makinenin kendisi çeviriyordu. Baytları insanın yerine makine dizmeye başlamıştı.",
    "Bir sonraki adım daha büyük bir dirençle karşılaştı. 1952'de Grace Hopper hazır alt programları birleştiren A-0'ı yazıp ona 'compiler' adını verdi; 1954–1957 arasında IBM'de John Backus'ın ekibi, matematik formülüne benzeyen satırları IBM 704 makine koduna çeviren FORTRAN'ı çıkardı. Dönemin programcılarının çoğu bunun işe yarayacağına inanmıyordu: makineye yazdırılan kod, kendi elleriyle yazdıkları assembly'den yavaş olacaktı. Backus bu kuşkuyu bildiği için ekip, emeğinin büyük bölümünü üretilen kodu hızlandıran iyileştiriciye verdi. Bugün bu tartışma tersine döndü: üretim derleyicileri, yazmaç dağıtımı ve komut sıralamasında çoğu programcıyı geçer; elle assembly yalnızca video kodlayıcı çekirdekleri, şifreleme ve işletim sistemi tabanı gibi dar noktalarda yazılır.",
    "C'nin hikâyesi 1969'da New Jersey'deki Bell Laboratuvarları'nda, köşede duran bir PDP-7 ile başlar. Ken Thompson o makinede tipsiz bir dil olan B'yi yazdı; 1970'te gelen PDP-11 ise baytları tek tek adresleyebiliyordu ve B bunu anlatamıyordu. Dennis Ritchie 1971–1972 arasında B'ye <strong>türler</strong> ekledi (char, int, işaretçi) ve ortaya çıkan dile C dedi; 1973'te yapılar (struct) da gelince dil bir çekirdek yazacak kadar güçlendi ve aynı yıl UNIX çekirdeği assembly'den C'ye yeniden yazıldı. Birkaç yıl sonra aynı sistem PDP-11'den bambaşka bir mimari olan Interdata 8/32'ye taşındı: bir işletim sistemi, altındaki işlemci değişince baştan yazılmak zorunda kalmamıştı. 1978'de Kernighan ile Ritchie'nin kitabı, 1989'da ANSI standardı geldi. Bugün Linux çekirdeği, Python'ın yaygın yorumlayıcısı ve bu sayfayı gösteren tarayıcının büyük bölümü C ya da onun torunu C++ ile yazılıdır."
  ],
  "core": [
    {
      "heading": "Komutu sağdan sola çöz",
      "body": "İki kutunun her birinde sekiz bit var. İlk kutu <code>01000 001</code>. Sondaki 001, ikilik düzende 1 eder ve R1’i seçer. Baştaki 01000 burada “başka bir yazmaçtan ekle” anlamına gelir. İkinci kutudaki <code>00000010</code> ise o yazmacın numarasını verir. R2’den 4 okunacak.",
      "formula": "bayt₁ = işlem kodu × 8 + Rd,   bayt₂ = Rs | sabit | adres   →   ADD R0, R1 = 40 01",
      "formulaNote": "Bu kodlama öğretim işlemcisine özgüdür. 29 kodlamanın tamamı, sayfadaki 'Komut kümesi ve kodlama' başlığının altındaki tabloda örnek baytlarıyla durur.",
      "more": "Bir komut bir bayt dizisidir",
      "further": [
        "İlk sekmedeki işlemci gerçek bir yonga değil, fikri en az ayrıntıyla göstermek için tasarlanmış bir <strong>öğretim makinesidir</strong>: sekiz adet 8 bitlik yazmaç (R0–R7), 256 baytlık tek bir bellek ve her biri tam iki bayt tutan komutlar. Birinci baytın üst beş biti <strong>işlem kodudur</strong> (ne yapılacak), alt üç biti hedef yazmacın numarası; ikinci bayt kaynak yazmacı, bir sabiti ya da bir adresi taşır. ADD'in işlem kodu 8'dir: 8 × 8 + 0 = 64 = 0x40, ikinci bayt R1 için 01; böylece <code>ADD R0, R1</code> satırı <code>40 01</code> olur. <code>MOV R2, #9</code> için 3 × 8 + 2 = 26 = 0x1A ve sabit 09: <code>1A 09</code>. Gerçek mimariler aynı fikri daha sıkışık kodlar: ikinci sekmedeki x86-64 panelinde komutlar 1 ile 5 bayt arasında değişir. Oradaki <code>8B 07</code>'de 8B 'yazmaca kopyala' işlem kodudur; 07 = 00 000 111 ikilisinde baştaki 00 'yazmacın kendisi değil, gösterdiği bellek adresi', ortadaki 000 hedef (0 numaralı yazmaç, eax), sondaki 111 adresi tutan yazmaçtır (7 numara, rdi): <code>mov eax, [rdi]</code>, yani max = arr[0]. İşlemci baytları sırayla okur, çözer ve uygular; adlar, boşluklar ve açıklamalar ona hiçbir zaman ulaşmaz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "C’de eşittir işaretinin soluna bak",
      "body": "Puanın x, tur kazancın y olsun. <code>x = x + y</code> ifadesinde önce sağ tarafı hesapla, sonra sonucu x’e yaz. x’i R1’de, y’yi R2’de tutarsak bunu <code>ADD R1, R2</code> ile yapabiliriz. Assembly komutlarını baytlara çeviren programa <strong>çevirici</strong> denir.",
      "formula": "hedef adres = sonraki komutun adresi + ofset   (kısa dallanmada ofset −128 … +127 bayt)",
      "formulaNote": "Panelde sına: baytları 0'dan başlayarak sayarsan 7C F2 27. adrestedir, sonraki komut (C3) 29'dadır; 29 − 14 = 15, yani .loop'un ilk baytı (8B). Araya bir komut girince ofsetler kayar; assembler hepsini yeniden hesaplar.",
      "more": "Assembly: aynı komut, insan adıyla",
      "further": [
        "Buradaki assembly dilinde her komut satırı bir makine komutuna karşılık gelir. Eklediği şey adlardır: <strong>anımsatıcılar</strong> (MOV, CMP, JZ), yazmaç adları ve <code>döngü:</code> gibi <strong>etiketler</strong>. Çeviriyi yapan programa <strong>assembler</strong> (çevirici) denir; C kaynak kodunu çeviren <strong>derleyiciden</strong> ayrı bir araçtır ve işi çok daha basittir. Sayfadaki assembler kaynağı iki kez okur: ilk geçişte her satırın adresini sayıp etiketleri bir tabloya yazar, ikinci geçişte baytları üretir. Bu sayede <code>JZ bitti</code> satırı, <code>bitti</code> etiketi daha aşağıda tanımlansa bile sorunsuz çevrilir. Öğretim işlemcisinde atlama komutu hedefin adresini doğrudan taşır: <code>JMP döngü</code>, döngü 0x04 adresinde olduğu için <code>98 04</code> olur. x86-64 panelindeki kısa dallanmalar ise adres değil <strong>uzaklık</strong> taşır: <code>7C F2</code>'de 7C 'küçükse atla', F2 ise ikiye tümleyenle −14'tür; işlemci bir sonraki komutun adresinden 14 bayt geri gider ve <code>.loop</code>'a varır. Panelde iki ayrı yazım da görürsün: orta sütun AT&amp;T biçimidir (kaynak önce, <code>%rdi</code>, <code>$1</code>), hex sütununun açıklamaları Intel biçimidir (hedef önce). <code>movl (%rdi), %eax</code> ile <code>mov eax, [rdi]</code> aynı iki bayttır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı satırı yeniden çalıştır",
      "body": "İlk işlem bitince R1’de 7 var. Komuta geri dönersen bu kez 7 ile 4’ü toplarsın. Bir <strong>döngü</strong> aynı komutları değişen değerlerle yeniden çalıştırabilir. Bu yüzden programda kaç satır gördüğünle kaç komut yürüttüğün farklı sorulardır.",
      "formula": "toplam: 5n + 6      faktöriyel: T(n) = T(n − 1) + 5n + 14,  T(0) = 8   →   8 + 14n + 5n(n + 1)/2",
      "formulaNote": "Kapalı biçim yalnız değiştirilmemiş hazır programlar için gösterilir; kaynağa tek bir komut eklersen kart '—' olur, çünkü formül artık o programın formülü değildir.",
      "more": "Komut saymak: döngünün ve özyinelemenin bedeli",
      "further": [
        "Bu modelde yürütülen komut sayısını bir <strong>kapalı biçim</strong> ile karşılaştırabilirsin. Gerçek bir işlemcide komutların süreleri farklı olabilir. '1'den n'ye toplam' programında döngünün her turu beş komuttur (CMP, JZ, ADD, SUB, JMP). Döngüden önce iki komut, sayaç sıfırlandığında son bir CMP ile JZ, ardından STORE ve HLT çalışır: toplam 5n + 6. Özyineli faktöriyelde hesap bir kat daha derindir, çünkü bu işlemcide çarpma komutu yoktur ve n × (n − 1)! tekrarlı toplamayla bulunur. <code>çarp</code> alt programı R1 = k için 5k + 5 komut yürütür; <code>fakt</code>'ın kendi dokuz komutuyla birlikte bir düzeyin bedeli 5k + 14 olur. Taban durumu 4, ana program 4 komut tutar. Hepsini toplarsan T(n) = 8 + Σ(5k + 14) = 8 + 14n + 5n(n + 1)/2 bulursun: n = 5 için 153, n = 103 için 28.230 komut. Toplam programı n ile doğru orantılı büyürken faktöriyel n² ile büyür; karesel terimi getiren özyineleme değil, her düzeyde yeniden yapılan tekrarlı toplamadır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Dönüş yerini sakla",
      "body": "Her tur sonunda puanı göstermek için ayrı bir işlev çağırdığını düşün. İşlemci dönüşte hangi komutu çalıştıracağını hatırlamalı. Modelde CALL bu adresi <strong>yığın</strong> denen alana bırakır. RET en son bırakılan adresi alır. İç içe çağrılar böylece ters sırada döner.",
      "formula": "derinlik = 255 − SP      faktöriyel: 2n + 1 ≤ 256 − 48 = 208 bayt   →   n ≤ 103",
      "formulaNote": "48, faktöriyel programının bayt cinsinden boyutudur; yığın ile program aynı 256 baytı paylaşır. Özyineli Fibonacci'de çağrı sayısı çok hızlı büyür (n = 13 için 753 CALL), ama aynı anda tek bir dal açık olduğundan derinlik yalnızca 2n = 26 bayttır.",
      "more": "Yığın ve çağrı sözleşmesi",
      "further": [
        "Bir alt program bittiğinde nereye döneceğini bilmek zorundadır. <code>CALL</code> bir sonraki komutun adresini <strong>yığına</strong> yazar ve hedefe atlar; <code>RET</code> o adresi geri çekip program sayacına koyar. Yığın, belleğin sonundan (0xFF) aşağı doğru büyüyen bir bölgedir; bir sonraki boş hücreyi SP (bu makinede R7) gösterir ve derinlik 255 − SP bayttır. Özyineli bir işlev, sonra yeniden gerek duyacağı yazmacı iç çağrı bozmasın diye <code>PUSH</code> ile saklar. Faktöriyelde her düzey iki bayt harcar (saklanan n ve dönüş adresi), ilk çağrı bir bayt: en büyük derinlik 2n + 1. Argümanların hangi yazmaçta geleceğini ve sonucun nerede döneceğini belirleyen kurallara <strong>çağrı sözleşmesi</strong> (ABI) denir. Linux ve macOS'taki System V AMD64 kuralında ilk altı tamsayı ya da işaretçi argümanı sırayla rdi, rsi, rdx, rcx, r8, r9'da gelir, sonuç rax'ta döner; paneldeki max_value bu yüzden diziyi <code>%rdi</code>'den, uzunluğu <code>%esi</code>'den okur ve cevabı <code>%eax</code>'te bırakır. Öğretim işlemcisindeki çeviri aynı rolleri bu sayfaya özgü bir sözleşmeyle R1, R2 ve R0'a verir. Ölçek farkını unutma: burada dönüş adresi 1 bayttır, paneldeki x86-64 düzeninde 8 bayt tutar.",
        "<strong>103! sığar, 104! taşar: yığın ve komut hesabı</strong> · Öğretim işlemcisinde özyineli faktöriyel programı 48 bayt tutar; bellek 256 bayttır ve yığın 0xFF adresinden aşağı büyür. (a) Koruma açıkken taşmadan çalışan en büyük n kaçtır? (b) Bu n için kaç komut yürütülür ve en yüksek hızda (500 komut/s) izlemek ne kadar sürer? (c) Bellekteki sonuç ne olur?<br><br>Yığına kalan yer: 256 − 48 = 208 bayt. Ana programın <code>CALL fakt</code> komutu yığına 1 bayt (dönüş adresi) yazar. n &gt; 0 olan her düzey <code>PUSH R1</code> ile 1 bayt, içteki <code>CALL fakt</code> ile 1 bayt daha ekler. En derin anda, yani fakt(0) çalışırken, yığında 1 + 2n bayt vardır.<br><br>Koşul 2n + 1 ≤ 208, yani n ≤ 103.5. En büyük tam sayı n = 103; derinlik 2 · 103 + 1 = 207 bayt, bir bayt boş kalır. n = 104 için 209 bayt gerekir: 208. bayttan sonraki yazma 0x2F adresine, programın son baytına (<code>sonuç</code> verisinin durduğu hücreye) düşer ve makine yazmadan durur.<br><br>Komut sayısı: <code>çarp</code> alt programı R1 = k için 2 + 5k + 3 = 5k + 5 komut yürütür (iki hazırlık, k tur, son sınama ve RET). fakt(k), k &gt; 0 için kendi dokuz komutunu, fakt(k − 1)'i ve çarp'ı çalıştırır: T(k) = T(k − 1) + 5k + 14. fakt(0) dört, ana program dört komuttur. Toplam: 8 + 14n + 5n(n + 1)/2.<br><br>n = 103 için: 14 · 103 = 1.442 ve 5 · 103 · 104 / 2 = 26.780; toplam 8 + 1.442 + 26.780 = 28.230 komut. Bunun 26.780'i, yani yaklaşık yüzde 95'i tekrarlı toplamanın karesel terimidir. 500 komut/s hızla 28.230 / 500 ≈ 56 s sürer; açılıştaki 10 komut/s ile 2.823 s, yani yaklaşık 47 dakika. <strong>Sonuna kadar</strong> düğmesi aynı sayımı anında yapar.<br><br>Sonuç: yazmaçlar 8 bit olduğundan her çarpım 256'ya göre kalanıyla saklanır. 10! = 3.628.800 sayısının içinde 2<sup>8</sup> çarpanı vardır (10, 8, 6, 4 ve 2'den toplam sekiz tane 2 gelir), yani 10! mod 256 = 0; sıfır bir kez oluştu mu sonraki bütün çarpımlar da sıfırdır. 103! mod 256 = 0.<br><br>Bu öğretim makinesinde n = 103 için hesap 28.230 komut sürer. Saniyede 500 komutla bu yaklaşık 56,46 saniyedir. Sonuç hücresi yalnız sekiz bit tuttuğu için 103! sayısının 256’ya bölümünden kalan 0 görünür. Yığın kapasitesiyle bir sayının sonuç hücresine tam olarak sığması ayrı sınırlardır. Örneğin 6! daha bu sınırdan önce 255’i aşar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yazmacın alabileceği en büyük değeri bul",
      "body": "Sekiz bitin tümü 1 ise işaretsiz değer 255’tir. Bir ekleyince ikilik toplam <code>1 00000000</code> olur. Yazmaç son sekiz biti tutar ve sıfır gösterir. Solda kalan 1’i işlemcinin <strong>elde bayrağında</strong> okuyabilirsin. Bu küçük işaret bir sonraki komuta bilgi verir.",
      "formula": "V = (en üst basamağa giren elde) ⊕ (oradan çıkan elde)      C = 1 çiftleri: 255 · 256 / 2 = 32.640",
      "formulaNote": "⊕ 'ikisi farklıysa 1' demektir. Çıkarmada C bu sayfada borç anlamına gelir (A < B, işaretsiz); bazı işlemci aileleri aynı bayrağı ters kurar. Bayrak tanımları mimariye göre değişir.",
      "more": "Elde ile taşma: aynı bitler, iki ayrı soru",
      "further": [
        "Sekiz bit iki ayrı sayı olarak okunabilir: işaretsiz (0 … 255) ya da ikiye tümleyenle işaretli (−128 … 127). Toplayıcı bu ayrımı bilmez; yalnızca bitleri toplar ve iki ayrı bayrak bırakır. <strong>C (elde)</strong> işaretsiz okuyuşta sonucun sığmadığını, <strong>V (taşma)</strong> işaretli okuyuşta sığmadığını söyler. 127 + 1 = 0x80 işaretsiz okuyana 128, yani doğrudur; işaretli okuyana −128 görünür: C = 0, V = 1. 255 + 1 = 0x00 için durum terstir: işaretsiz okuyuşta 256 sığmaz, işaretli okuyuşta (−1) + 1 = 0 kusursuzdur: C = 1, V = 0. Kaç çiftte ne olduğunu sayabilirsin. Toplamada C = 1 olması A + B ≥ 256 demektir; her A için bunu sağlayan A tane B vardır, toplam 1 + 2 + … + 255 = 32.640 çift. V = 1 iki yerden gelir: iki pozitifin toplamı 127'yi aşar (8.128 çift) ya da iki negatifin toplamı −128'in altına iner (8.256 çift); toplam 16.384, yani 65.536 çiftin tam dörtte biri. Sayfa bu sayıları bütün çiftleri deneyerek de bulur. C dili aynı sınıra başka bir cevap verir: donanım işaretli taşmada sessizce 256'ya (32 bitlik <code>int</code>'te 2<sup>32</sup>'ye) göre kalanı tutar, C standardı ise işaretli taşmayı <strong>tanımsız davranış</strong> sayar; derleyici bunun hiç olmayacağını varsayıp kodu buna göre iyileştirebilir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Dört deneyde de önce değişmesini beklediğin değeri yaz. Küçük işlemcide yazmaçları, C karşılaştırmasında yürütülen komutları, çağrılarda yığın derinliğini, son olarak elde ve taşma bayraklarını izle. İlk deneye dönmek için sekmeyi sıfırlayabilirsin.",
    "experiments": [
      {
        "title": "Döngünün bedeli: 5n + 6",
        "predict": "Toplam programında n değerini 10’dan 11’e çıkarınca kaç komut daha yürütülür? Aynı artışı n = 22’den 23’e geçerken sonuç yazmacında görebilir misin?",
        "do": "Küçük işlemcide 1’den n’ye toplam programını seç. n değerini sırayla 10, 11, 22 ve 23 yapıp her defasında Sonuna kadar düğmesine bas. Komut sayısıyla sonucu yan yana yaz.",
        "observe": "Komut sayıları 56, 61, 116 ve 121. Sonuçlar ise 55, 66, 253 ve 20. Son adımda sayı küçülürken komut sayısı yine beş arttı.",
        "explain": "Her yeni terim döngüye beş komut ekler. Döngü dışında altı komut çalışır. Son toplam 253 + 23 = 276 olduğunda yazmaçta 276 − 256 = 20 kalır."
      },
      {
        "title": "Bir C satırı kaç komut eder?",
        "predict": "Yedi sayı küçükten büyüğe sıralıyken her yeni sayı rekor kırar. Diziyi ters çevirince öğretim işlemcisi kaç güncellemeden kurtulur?",
        "do": "C’den makine koduna sekmesinde Dizi kutusuna önce 1, 2, 3, 4, 5, 6, 7 ve sonra 7, 6, 5, 4, 3, 2, 1 yaz. Eşleştirilecek adım menüsünden 6. adımı seçip vurgulu satırları karşılaştır.",
        "observe": "İki dizinin de en büyük değeri 7. Öğretim işlemcisi artan dizide 68, azalan dizide 62 komut çalıştırır. İşaretli adımda öğretim işlemcisinde iki satır, x86-64 sütununda bir koşullu taşıma görürsün.",
        "explain": "Artan dizide altı yeni rekor bulunur. Azalan dizide ilk değer zaten en büyüktür. Öğretim işlemcisinde altı kez MOV atlanır. Fark aynı C işlemi için kullanılan çeviriye bağlıdır."
      },
      {
        "title": "Yığın ne kadar derine iner, ne zaman taşar?",
        "predict": "Faktöriyel hesabında n bir artınca yığının en büyük derinliği kaç bayt artar? 208 baytlık yerde en büyük hangi n için yeterli alan var?",
        "do": "Yığın ve çağrı sekmesinde Özyineli faktöriyel seçiliyken korumayı açık tut. n değerini önce 5, sonra 6 yapıp Sonuna kadar düğmesine bas. En büyük derinliği oku. Aynı hesabı n = 103 için dene.",
        "observe": "5 için 11, 6 için 13, 103 için 207 bayt gerekir. Her adımda gözlenen en büyük derinliği modelin verdiği hesapla karşılaştır.",
        "explain": "İlk çağrı bir baytlık dönüş adresi bırakır. Her yeni düzeyde bir değer ve bir dönüş adresi daha saklanır. 2 × 104 + 1 = 209 bayt gerektiğinden sınır 103’tür. Bu hesap sonucun sayısal büyüklüğünden bağımsızdır."
      },
      {
        "title": "Elde ile taşma aynı şey değil",
        "predict": "Birer puan ekleyerek 127’den 128’e, ardından ayrı bir denemede 255’ten 256’ya geç. İlkinde ve ikincisinde hangi bayrağın yanmasını beklersin?",
        "do": "Bayraklar ve taşma sekmesinde ADD ile önce 127 ve 1’i, sonra 255 ve 1’i topla. C ve V değerlerini karşılaştır. Sonucu işaretli ve işaretsiz olarak ayrı ayrı oku.",
        "observe": "İlkinde sonuç bitleri 10000000, C = 0 ve V = 1. İkincisinde bütün sonuç bitleri sıfır, C = 1 ve V = 0.",
        "explain": "İşaretsiz sekiz bit 128’i tutabilir, işaretli sekiz bitin üst sınırı ise 127’dir. İkinci toplamada işaretsiz 256 sığmaz. İşaretli yorumda aynı girişler −1 ve 1 olduğu için toplam sıfırdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir yazmaç adında yarım yüzyıl",
      "body": "1978'de Intel 8086'nın akümülatörü 16 bitti ve adı AX'ti. 1985'te 80386 onu 32 bite genişletti: EAX. 2003'te AMD'nin Opteron'u 64 bite çıkardı: RAX. Bugün dizüstü bilgisayarındaki işlemci üç adı da anlar; hepsi aynı kutunun farklı genişlikteki pencereleridir. Sayfadaki x86-64 panelinde ikisini yan yana görürsün: adres taşıyan <code>%rdi</code> 64 bitlik, <code>int</code> taşıyan <code>%eax</code> 32 bitlik addır. 1978'de verilmiş bir tasarım kararı bugünün kodunda hâlâ okunur."
    },
    {
      "title": "24 milyar kilometre öteye yama",
      "body": "1977'de fırlatılan Voyager 1'in bilgisayarları assembly ile programlanmıştır. Kasım 2023'te uçuş veri sistemi anlamsız veri göndermeye başladı; Nisan 2024'te NASA mühendisleri, bozulan bellek yongasındaki kodu belleğin başka bölgelerine taşıyan bir yama gönderdi. Sinyal tek yönde yaklaşık 22.5 saat yol aldı; cevabın dönmesi iki gün sürdü. Yarım asırlık bir makinede, baytların tam olarak nerede durduğunu bilmek görevi kurtardı."
    },
    {
      "title": "Otuz yedi saniye ve bir taşma",
      "body": "4 Haziran 1996'da Ariane 5 roketinin ilk uçuşu, ana motorun ateşlenmesinden yaklaşık 37 saniye sonra yönlendirme bilgisayarlarını yitirdi ve birkaç saniye içinde parçalandı. Ariane 4'ten devralınan ataletsel yönlendirme yazılımı, yatay hızla ilgili 64 bitlik kayan noktalı bir değeri 16 bitlik işaretli tamsayıya çevirmeye çalıştı; yeni roket daha hızlıydı ve değer 32.767'yi aştı. Kod C değil Ada'ydı ve taşma sessiz kalmadı: bir istisna fırlattı, istisna da bilgisayarı kapattı. Ders her dilde aynıdır: makine düzeyinde her sayının bir genişliği vardır ve kenarında ne olacağına önceden karar vermek gerekir."
    }
  ],
  "worked": {
    "title": "İkinci turda 10 mu, 11 mi?",
    "prompt": "R1’de 3 ve R2’de 4 var. İlk denemede ADD R1, R2 komutunu iki kez çalıştır. Sonra başlangıca dön ve ADD R2, R1 komutunu iki kez çalıştır. Hangi denemede tur kazancı 4 olarak kalır?",
    "steps": [
      "İlk denemede hedef R1. 3 + 4 = 7 yazınca yazmaç çifti (7, 4) olur.",
      "İkinci çalıştırmada komut aynı, okunan ilk sayı artık 7. R1’e 7 + 4 = 11 yazılır. R2 hâlâ 4.",
      "Başa dönüp hedefi R2 yap. Önce (3, 7), ardından (3, 10) elde edersin. Bu kez iki kez eklenen sayı 3."
    ],
    "result": "İlk denemede 11 puana ulaşırsın ve 4’ü korursun. İkinci denemede toplam 10 olur. İki komutun ilk sonuçları aynı olsa da sonraki adım için sakladıkları sayılar farklıdır."
  },
  "misconceptions": [
    {
      "myth": "Bilgisayar C kodunu anlar.",
      "truth": "İşlemci yalnızca makine dilini yürütür; <code>for</code> ya da <code>return</code> sözcüğünü hiçbir zaman görmez. C bir çeviri sözleşmesidir: yazdığın metni derleyici baytlara çevirir, sonra o baytlar çalışır. İkinci sekmedeki üç sütun aynı işlevin bu yolculuktaki üç hâlidir; işlemciye yalnızca en soldaki 30 bayt ulaşır. C'de tek satır olan <code>for</code> bile orada üç ayrı yere dağılır: başlangıç, artırma ve sınama."
    },
    {
      "myth": "Her değişken bellekte bir yerde durur.",
      "truth": "Derleyici bir değişkeni yalnızca yazmaçta tutabilir, hatta tamamen yok edebilir. Paneldeki max_value'da <code>max</code> bütün ömrünü <code>%eax</code>'te, <code>i</code> ise <code>%ecx</code>'te geçirir; ikisi de belleğe hiç yazılmaz. Değişken, kaynak koddaki bir addır; makinede karşılığı bir bellek hücresi, bir yazmaç ya da hiçbir şey olabilir. İyileştirme kapalıyken derleyiciler değişkenleri çoğunlukla yığında tutar; bu bir zorunluluk değil, hata ayıklamayı kolaylaştıran bir tercihtir."
    },
    {
      "myth": "Elde bayrağı kurulduysa sonuç yanlıştır.",
      "truth": "Elde yalnızca işaretsiz okuyuş için bir uyarıdır. 255 + 1 işleminde C = 1 olur; ama aynı bitleri işaretli okuyan biri için (−1) + 1 = 0 tam da doğru cevaptır. Tersine, 127 + 1'de C = 0'dır ve işaretli sonuç yine de yanlıştır (−128); onu V bayrağı haber verir. Dördüncü sekmedeki haritada turuncu ve mor bölgelerin ayrı yerlerde durması bu yüzdendir."
    },
    {
      "myth": "Assembly tek bir dildir.",
      "truth": "Her işlemci ailesinin kendi komut kümesi ve kendi assembly'si vardır: x86-64 (çoğu dizüstü ve sunucu), ARM (telefonlar), RISC-V. Bu sayfada bile iki ayrı makine dili yan yana durur: paneldeki 30 bayt x86-64 içindir, ilk sekmedeki iki baytlık komutları ise yalnızca öğretim işlemcisi anlar. Üstelik aynı x86-64 kodu iki ayrı yazımla yazılabilir: orta sütun AT&amp;T biçimi (<code>movl (%rdi), %eax</code>), hex sütununun açıklamaları Intel biçimidir (<code>mov eax, [rdi]</code>). Baytlar aynıdır, metin değildir."
    }
  ],
  "glossary": [
    {
      "term": "Makine dili",
      "definition": "İşlemcinin doğrudan yürüttüğü, işlem kodu ve işlenenlerden oluşan bayt dizileri; her işlemci ailesinin kendi makine dili vardır."
    },
    {
      "term": "İşlem kodu (opcode)",
      "definition": "Bir komutun hangi işlemi yapacağını söyleyen bit ya da bayt grubu; öğretim işlemcisinde ilk baytın üst beş bitidir."
    },
    {
      "term": "Assembler (çevirici)",
      "definition": "Assembly metnini makine diline çeviren, etiketleri adrese ya da dallanma uzaklığına dönüştüren program."
    },
    {
      "term": "Yazmaç (register)",
      "definition": "İşlemcinin içinde duran, belleğe gitmeden okunup yazılan küçük sayı kutusu; öğretim işlemcisinde sekiz tane ve 8 bit, x86-64'te on altı genel amaçlı yazmaç 64 bit genişliğindedir."
    },
    {
      "term": "Yığın (stack)",
      "definition": "Dönüş adreslerinin ve saklanan yazmaçların son giren ilk çıkar düzeniyle tutulduğu bellek bölgesi; tepesini yığın göstergesi (SP) gösterir."
    },
    {
      "term": "Çağrı sözleşmesi (ABI)",
      "definition": "Argümanların hangi yazmaçta geleceğini, sonucun nerede döneceğini ve hangi yazmaçların korunacağını belirleyen kurallar; System V ve Windows x64 kuralları farklıdır."
    },
    {
      "term": "Bayrak",
      "definition": "Son aritmetik ya da mantık işleminin sonucunu özetleyen tek bitlik işaret; bu sayfada Z (sıfır), C (elde ya da borç), N (en üst bit) ve V (işaretli taşma)."
    },
    {
      "term": "Tanımsız davranış",
      "definition": "C standardının sonucuna dair hiçbir söz vermediği durum (işaretli taşma, dizi sınırını aşma); derleyici böyle bir şeyin hiç olmayacağını varsayabilir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Derleyici tasarımında <code>x = x + y</code> satırına geri dönersin. Sonucu daha sonra kim okuyacak? Eski x hâlâ gerekli mi? Yazmaç dağıtımı bu soruları programın bütünü için yanıtlar. Bir değişken son kez kullanılmışsa onun yazmacı başka bir sonuç için kullanılabilir.",
      "Bilgisayar mimarisinde bir adım daha atıp ardışık iki ADD komutunu inceleyebilirsin. İkincisi ilkinin sonucuna ihtiyaç duyuyorsa henüz yazılmamış değeri nereden alacak? İşlem hattında bekleme ve sonuç iletme bu soruya iki ayrı yanıt verir."
    ],
    "topics": [
      "Komut kümesi mimarisi (ISA) ve RISC-V",
      "Komut kodlama ve adresleme kipleri",
      "Yığın çerçevesi ve çağrı sözleşmeleri",
      "İkiye tümleyen aritmetiği ve durum bayrakları",
      "Derleyici tasarımı ve yazmaç dağıtımı",
      "Tanımsız davranış ve bellek güvenliği"
    ]
  },
  "quiz": [
    {
      "question": "R1 = 5 ve R2 = 8 iken ilk bayt 01000 010, ikinci bayt 00000101 olsaydı hangi yazmaçların değerleri gerekirdi?",
      "options": [
        "R1 ile R2",
        "R2 ile R5",
        "R1 ile R5"
      ],
      "answer": 1,
      "explanation": "010 hedef R2’yi, 00000101 kaynak R5’i seçer. R5’in içeriğini bilmeden toplamı hesaplayamazsın. İkinci bayttaki 5 bir yazmaç numarasıdır."
    },
    {
      "question": "R1 = 9 ve R2 = 3 iken ADD R2, R1 çalışıyor. Ardından ADD R1, R2 geliyor. Sonucu R1, R2 sırasıyla seç.",
      "options": [
        "21 ve 12",
        "12 ve 12",
        "12 ve 15"
      ],
      "answer": 0,
      "explanation": "İlk adımda R2’ye 12 yazılır. İkinci adımda R1 hâlâ 9’dur ve artık R2’den 12 okur. R1’e 21 yazılır."
    },
    {
      "question": "İşaretsiz sekiz bitlik bir yazmaçta 252 ile 6 toplanırsa yazmaç ve elde bayrağı ne gösterir?",
      "options": [
        "258 ve 0",
        "2 ve 0",
        "2 ve 1"
      ],
      "answer": 2,
      "explanation": "258’in içinde bir tam 256 ve 2 vardır. En alttaki sekiz bitte 2 kalır. Dışarı çıkan bit elde bayrağını 1 yapar."
    }
  ],
  "next": [
    {
      "href": "bilgisayar-sistemleri-ve-mimarisi.html",
      "title": "Bilgisayar Mimarisi Laboratuvarı",
      "why": "Baytları yürüten makinenin içi: 8, 16 ve 32 bitte ikiye tümleyen, beş aşamalı boru hattı, önbellek ve başarım denklemi."
    },
    {
      "href": "derleyici-ve-yorumlayicilar.html",
      "title": "Derleyici ve Yorumlayıcılar",
      "why": "C ile assembly arasında burada boş bırakılan adımlar: tokenleştirici, söz dizimi ağacı ve derleme aşamaları."
    },
    {
      "href": "isaretciler-ve-bellek-yonetimi.html",
      "title": "İşaretçiler ve Bellek Yönetimi",
      "why": "Paneldeki (%rdi) parantezinin C'deki karşılığı: adresler, işaretçi aritmetiği, çağrı yığınının çerçeveleri ve bellek sızıntısı."
    },
    {
      "href": "mantik-kapilari.html",
      "title": "Mantık Kapıları Laboratuvarı",
      "why": "Bir katman daha aşağı: 'Elde girişi' satırının altındaki tam toplayıcıyı kapılardan kur, dört bitlik toplamada taşımanın yürüyüşünü izle."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · x86 calling conventions",
      "url": "https://en.wikipedia.org/wiki/X86_calling_conventions",
      "note": "System V AMD64 ve Windows x64 kurallarının karşılaştırmalı tablosu; paneldeki rdi, esi ve eax rollerinin kaynağı (İngilizce)."
    },
    {
      "title": "Wikipedia · Assembly language",
      "url": "https://en.wikipedia.org/wiki/Assembly_language",
      "note": "Anımsatıcı, assembler, makro ve tarihçe; Kathleen Booth ve EDSAC'ın 'ilk emirler'i (İngilizce)."
    },
    {
      "title": "Vikipedi · C (programlama dili)",
      "url": "https://tr.wikipedia.org/wiki/C_(programlama_dili)",
      "note": "Ritchie, B'den C'ye geçiş, UNIX ve standartlaşma tarihçesi."
    },
    {
      "title": "MIT OCW · 6.004 Computation Structures",
      "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
      "note": "Komut kodlamadan yığına, çağrı düzeninden boru hattına uzanan açık lisans dersi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki işlem de 7 verdi. Sonraki toplamada neden farklı sonuç çıkıyor?",
    "intro": "Bir oyunda 3 puanın var, bu turda 4 puan kazandın. Ekranda 7 yazsın, ama tur sonunda kazandığın 4 puanı da ayrı görebilesin. İşlemcide sayılar için iki küçük yer var. Hangisine 7 yazarsın?",
    "lens": "R1’de puanın, R2’de bu turun kazancı var. ADD komutunda yazmaçların sırasını değiştir. İlk baytın son üç bitini ve 7’nin geri döndüğü yeri izle.",
    "practice": "Hedefi seç, iki yazmacı yeniden oku",
    "takeaway": "Bir toplama komutunu okurken önce iki sayıyı bul, ardından sonucun nereye yazıldığını işaretle. İşlemcinin ikinci adımda hangi sayılarla işe başlayacağını bu seçim belirler. Yazmaç dolduğunda da hangi bitlerin sığdığını kontrol et."
  },
  "moments": {
    "R1 ← R1 + R2": {
      "at": 825,
      "question": "Ortada 7 var. Çizgi hangi yazmaca dönüyor ve sonraki toplama için hangi sayı olduğu gibi kalacak?",
      "description": "İlk bayttaki 001 soldaki R1’i seçti. Yazma işlemi tamamlanınca R1’de 7, R2’de 4 bulunacak."
    },
    "R2 ← R2 + R1": {
      "at": 920,
      "question": "R2’de şimdi 7 var. Aynı komutu bir kez daha verirsen bu 7’ye ne eklenir?",
      "description": "İlk bayttaki 010 sağdaki R2’yi seçti. R1’deki 3 korunduğu için ikinci toplam 7 + 3 olur."
    }
  }
};
