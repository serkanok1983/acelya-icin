window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["isletim-sistemleri-ve-linux"] = {
  "slug": "isletim-sistemleri-ve-linux",
  "predict": "Kuyruğun sonundaki C’yi en başa alırsan harf kaç birim erken çizilir? Son işin de aynı ölçüde erken bitmesini bekler misin?",
  "transfer": {
    "prompt": "İki ses kaydı sıfır anında hazır. Kayıtların her biri 2 birim işlem istiyor. Başka bir kayda geçmek 1 birim sürüyor. İkinci kayıt en geç 2 anında başlamalı. Dilimi 1 mi 2 mi seçersin ve iki kayıt ne zaman biter?",
    "answer": "Dilim 1 olursa ilk iş bir birim çalışır. Bir birim geçişten sonra ikinci iş 2 anında başlar. Sıra A, B, A, B olduğu için üç geçiş ve dört birim işlemle 7 anında biterler. Dilim 2 olursa 5 anında biterler ama B ancak 3 anında başlar. İlk yanıt koşulunu yalnızca dilim 1 karşılar."
  },
  "title": "İşletim Sistemi: Donanımı Paylaştıran Hakem",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Tek işlemcide fotoğraf, ses ve bir harf sıraya giriyor. Harfin ilk ne zaman çizildiğini ölç. Zaman dilimini kısaltıp işler arasında geçişin maliyetini say.",
  "hook": "Bir tuşa basınca harf neden hemen görünmüyor? Bilgisayar bir yandan fotoğrafı küçültüyor, bir yandan sesi işliyor. Bu sırada yazdığın harfi ekrana çizmek kısa bir iş. İşlemci teker teker çalışıyorsa bu kısa iş diğerlerinin bitmesini beklemek zorunda mı?",
  "bigIdea": "İşletim sisteminin <strong>zamanlayıcısı</strong> hangi hazır işin çalışacağını seçer. Bu modelde her işe sırayla bir birim verir. İşi bitmeyen kuyruğun sonuna döner. Böylece harf, fotoğraf henüz hazır olmadan çizilebilir.",
  "story": [
    "1969'da New Jersey'deki Bell Laboratuvarları'nda Ken Thompson'ın bir derdi vardı: yazdığı <em>Space Travel</em> adlı uzay oyunu büyük bilgisayarda oynandığında, Dennis Ritchie'nin sonradan anlattığına göre, bir oyun yaklaşık 75 dolarlık işlemci zamanı tutuyordu. Thompson oyunu köşede duran, az kullanılan bir PDP-7'ye taşıdı; makineyi böylece tanıdı ve ardından kâğıt üzerinde tasarladıkları dosya sistemini onun üzerinde gerçekledi. Kendi anlatımına göre eşi birkaç haftalığına seyahate çıkınca işi haftalara böldü: bir hafta çekirdek, bir hafta kabuk, bir hafta editör, bir hafta çevirici. Ortaya çıkan sisteme <strong>Unix</strong> adı verildi. 1973'te çekirdek, Ritchie'nin yeni dili <strong>C</strong> ile yeniden yazıldı; yüksek düzeyli bir dille yazılmış olması, birkaç yıl sonra Unix'in bambaşka makinelere taşınmasının yolunu açtı.",
    "Unix'in fikirleri yayıldı, ama kodu AT&amp;T'nin malıydı. 27 Eylül 1983'te Richard Stallman, kaynak kodunu herkesin okuyup değiştirebileceği özgür bir Unix benzeri yapma çağrısıyla <strong>GNU</strong> projesini duyurdu. Sonraki yıllarda derleyici (gcc), kabuk (bash), editör ve yüzlerce araç yazıldı; eksik kalan parça en zor olanıydı: çekirdek. 1987'de Andrew Tanenbaum, ders kitabıyla birlikte küçük bir eğitim işletim sistemi olan MINIX'i yayımladı. Helsinki Üniversitesi'nde bu kitabı okuyan Linus Torvalds, yeni 386 bilgisayarının yeteneklerini sonuna kadar kullanan kendi çekirdeğini yazmaya koyuldu. 17 Eylül 1991'de yayımladığı 0.01 sürümü yaklaşık 10 bin satırdı. Adını 'Freax' koymak istemişti; dosyaları sunucuya yükleyen Ari Lemmke dizine 'linux' adını verdi ve ad kaldı.",
    "29 Ocak 1992'de Tanenbaum aynı tartışma grubuna 'LINUX is obsolete' başlıklı bir ileti yazdı: tek parçalı (monolitik) çekirdek tasarımı eskimişti, gelecek mikro çekirdeklerindi. Torvalds sertçe cevap verdi; tartışma bugün hâlâ işletim sistemi derslerinde okutulur. Linux'un asıl gücü ise tasarımından çok lisansında çıktı: Torvalds 1992 başında çekirdeği, ticari dağıtımı yasaklayan kendi lisansından GNU'nun GPL lisansına geçirdi. GPL herkese kodu kullanma, değiştirme ve satma hakkı verir, tek şartla: değiştirdiğini dağıtıyorsan kaynağını da açacaksın. Mart 1994'te çıkan 1.0 sürümü yaklaşık 176 bin satırdı; GNU araçlarıyla birleşince tam bir işletim sistemi doğdu. Bugün çekirdek on milyonlarca satır koddur, her sürümüne binin çok üzerinde geliştirici katkı verir; sunucuların, Android telefonların, Raspberry Pi'lerin ve Kasım 2017'den beri dünyanın en hızlı 500 süperbilgisayarının tamamının altında o 'hobi' çalışır."
  ],
  "core": [
    {
      "heading": "Harf çizmek için kimden yardım istenir?",
      "body": "Yazı yazdığın uygulama klavyeden gelen bilgiyi işletim sistemi aracılığıyla alır. Linux, donanımı yöneten <strong>çekirdektir</strong>. Programlar çekirdekten hizmet istemek için sistem çağrıları kullanır. Çekirdek bir isteği yerine getirirken aynı programla devam edebilir veya başka bir işe sıra verebilir.",
      "formula": "kip geçişi = 2 × (sistem çağrısı sayısı) − (geri dönmeyen exit_group)<br>ls: 2 × 9 − 1 = 17",
      "formulaNote": "Çekirdeğe girmek ve oradan dönmek iki kip geçişidir. Süreç değişmediyse bağlam değiştirme sayılmaz. Bağlam değiştirme, zamanlayıcının işlemciyi bir süreçten alıp başkasına vermesidir ve çok daha pahalıdır. Bir sistem çağrısı buna yol açabilir (wait4 kabuğu uyutur, işlemci çocuğa geçer), ama ikisi aynı şey değildir.",
      "more": "İki kip, tek kapı: sistem çağrısı",
      "further": [
        "İşlemci her komutu aynı yetkiyle çalıştırmaz. x86 işlemcilerde dört yetki halkası vardır; Linux ikisini kullanır. Çekirdek <strong>Ring 0</strong>'da koşar ve bütün donanıma erişir. Senin programların, tarayıcı da kabuk da, <strong>Ring 3</strong>'tedir: yalnızca kendi adres alanına dokunabilir. Bir dosyayı okumak isteyen program <strong>sistem çağrısı</strong> yapar: open, read, write gibi birkaç yüz tanımlı kapıdan birini çalar, işlemci çekirdek kipine geçer, çekirdek isteği denetleyip yerine getirir ve aynı sürece döner. Dördüncü sekmedeki 'Son komut çekirdeğe kaç kez girdi?' paneli bu kapıyı sayar: model kabukta <code>ls</code> 9 çağrı ve 17 kip geçişi, <code>cd odev</code> ise tek bir chdir çağrısı ve 2 kip geçişi gösterir. Fark, Unix'in süreç yaratma biçiminden gelir: kabuk <code>ls</code> için kendini kopyalar (clone), kopya programı yükler (execve), kabuk onun bitmesini bekler (wait4). <code>cd</code> ayrı bir program olamaz, çünkü çalışma dizini sürece aittir; çocuğun dizin değiştirmesi kabuğu etkilemezdi. Bir program çöktüğünde bilgisayarın çökmemesi de aynı sınırın sonucudur: çöken şey Ring 3'te, kendi adres alanının içinde ölür. Paneldeki liste bir modeldir, gerçek bir izleme çıktısı değildir; gerçek bir program kitaplık yüklemek için çok daha fazla çağrı yapar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İlk yanıtı ve son bitişi ayır",
      "body": "Bir işin hazır olduğu andan ilk kez işlemciyi aldığı ana kadar geçen süreye <strong>yanıt süresi</strong> denir. Birimlik dilimlerle A hemen başlıyor. Yine de B ve C çalışırken bekliyor. İşler arasında geçerken önceki işin durumunu saklayıp yenisininkini yüklemek de zaman alabilir.",
      "formula": "bekleme = bitiş − varış − işlem<br>dönüş = bitiş − varış,  yanıt = ilk çalışma − varış<br>eş varış: ort. bekleme = (1/n) Σ (n − i)·t<sub>i</sub>",
      "formulaNote": "t<sub>i</sub>, sıranın i. işinin süresidir. Konvoy kümesinde geliş sırası (20, 3, 3): (2·20 + 1·3)/3 = 14,33 birim; kısadan uzuna (3, 3, 20): (2·3 + 1·3)/3 = 3,00 birim. Sayfada zaman birimsizdir: bir birim bir saat vuruşudur.",
      "more": "Zamanlayıcı: aynı iş, başka bekleyiş",
      "further": [
        "Bir işlemci çekirdeği bir anda tek süreç çalıştırır; sırayı zamanlayıcı verir ve neyi ölçtüğüne göre 'iyi' değişir: <strong>bekleme</strong> (hazırken işlemciyi alamadığı süre), <strong>dönüş</strong> (varıştan bitişe), <strong>yanıt</strong> (varıştan ilk çalışmaya). İlk sekmenin 'Ders kitabı dörtlüsü'nde ortalama bekleme FCFS ile 8,75, SJF ile 7,75, kesintili SRTF ile 6,50, Round Robin (q = 2) ile 12,75 birimdir; ortalama yanıt ise Round Robin'de 2,00, FCFS'de 8,75 birimdir. Round Robin'in erken söz hakkının bedeli 3 yerine 12 <strong>bağlam değiştirme</strong>dir. Süreçlerin hepsi aynı anda hazırsa sıranın i. işi, arkasındaki n − i işi kendi süresi kadar bekletir; komşu iki işten kısasını öne almak toplamı hiçbir zaman büyütmez. Eş varışta SJF'nin en iyi kesintisiz sıra olduğunun kanıtı budur; sayfa n! sırayı deneyerek sınar. Öncelikli zamanlamanın riski <strong>açlık</strong>tır (küçük değer daha önceliklidir): 'Açlık' kümesinde önceliği 2 olan P1, önceliği 0 olan beşer birimlik beş iş peş peşe geldiği için 25 birim bekler. <strong>Yaşlandırma</strong> bekleyenin öncelik değerini her 'adım' birimde 1 düşürür; P1 0'a inince ilk karar anında işlemciyi alır. Adım 1–2 iken bekleme 5'e, 3–5 iken 10'a, 6–7 iken 15'e, 8–10 iken 20 birime iner.",
        "<strong>Dört süreç, iki kural: FCFS ile SRTF</strong> · Sayfanın 'Ders kitabı dörtlüsü'nde süreçler (varış, işlem süresi) olarak P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) birimdir. Tek işlemcide, bağlam değiştirme maliyeti 0 iken FCFS ve kesintili SRTF için Gantt şemasını çıkar; ortalama bekleme, dönüş ve yanıt sürelerini bul. Sonra her bağlam değiştirme 1 birim tutarsa SRTF'nin sonucunun nasıl değiştiğini hesapla.<br><br>FCFS geliş sırasını bozmaz: P1 0–8, P2 8–12, P3 12–21, P4 21–26. Bekleme = bitiş − varış − işlem: P1 8 − 0 − 8 = 0, P2 12 − 1 − 4 = 7, P3 21 − 2 − 9 = 10, P4 26 − 3 − 5 = 18 birim. Ortalama 35 / 4 = 8,75 birim. Kesinti olmadığı için yanıt beklemeye eşittir: 8,75 birim.<br><br>SRTF her varışta kalan süreleri karşılaştırır. t = 0'da yalnızca P1 vardır ve başlar. t = 1'de P2 gelir: 4 &lt; 7 olduğundan P1 kesilir. t = 2'de P3 (9) ve t = 3'te P4 (5) gelir, ama P2'nin kalanı 3 ve 2'dir; kesilmez ve t = 5'te biter. Kalanlar P1 7, P3 9, P4 5: sırasıyla P4 5–10, P1 10–17, P3 17–26 çalışır.<br><br>SRTF beklemeleri: P1 17 − 0 − 8 = 9, P2 5 − 1 − 4 = 0, P3 26 − 2 − 9 = 15, P4 10 − 3 − 5 = 2 birim; ortalama 26 / 4 = 6,50 birim. Yanıt = ilk çalışma − varış: 0, 0, 15, 2; ortalama 17 / 4 = 4,25 birim.<br><br>Dönüş = bekleme + işlem olduğundan ortalama dönüş, ortalama beklemeye ortalama işlem süresini, (8 + 4 + 9 + 5) / 4 = 6,50 birimi eklemektir: FCFS 15,25, SRTF 13,00 birim. Son bitiş anı ikisinde de 26 birimdir; kural toplam işi değiştirmez.<br><br>SRTF işlemciyi P1 → P2 → P4 → P1 → P3 diye 4 kez el değiştirtir (FCFS 3 kez). Her değişim 1 birim tutarsa son bitiş 26 + 4 = 30 birime uzar; 30 birimin 4'ü, yani 13,3 %'ü hiçbir sürecin işine yaramaz. Parçalar 1'er birim kaydıkça bitişler 20, 6, 30 ve 12 olur; beklemeler 12, 1, 19, 4, ortalama 36 / 4 = 9,00 birim. Aynı maliyetle FCFS 10,25 birim verir: bu kümede SRTF yine öndedir, ama farkı 2,25'ten 1,25 birime inmiştir.<br><br>Bağlam değişiminin maliyeti sıfırken ortalama bekleme ilk gelene önce hizmette 8,75, en kısa kalan süre önceliğinde 6,50 birimdir. İkinci yöntemde ortalama ilk yanıt 4,25, tamamlanma süresi 13,00 birimdir. Geçişe bir birim maliyet eklenince beklemeler 10,25 ve 9,00 olur. Zaman çizelgesinde işlem yapılmadan geçen geçiş aralıklarını da sayarsan kazancın neden azaldığını görebilirsin."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yarım kalan fotoğrafı nerede bulursun?",
      "body": "A yeniden işlemciyi aldığında fotoğrafın önceki hâlini bulabilmeli. Her sürecin kendi <strong>sanal adres alanı</strong> vardır. Sayfa tablosu sanal belleğin parçalarını fiziksel bellekteki yerlerine bağlar. Aynı adres, ses programında bambaşka verileri gösterebilir.",
      "formula": "sanal adres = sayfa no × 2<sup>k</sup> + ofset  →  fiziksel adres = çerçeve × 2<sup>k</sup> + ofset<br>t<sub>etkin</sub> = t<sub>TLB</sub> + t<sub>bellek</sub> + (ıska oranı) × t<sub>bellek</sub>",
      "formulaNote": "k ofsetin bit sayısıdır (4 KiB için 12). Sıralı taramada her sayfanın yalnızca ilk erişimi ıskadır: ıska oranı = adım / sayfa boyutu = 64/4096, süre 1 + 100 + 0,015625 × 100 = 102,56 ns. Disk kaynaklı sayfa hatalarının süresi ve çok düzeyli tablolar modelde yoktur.",
      "more": "Sanal bellek: sayfa numarası değişir, ofset kalır",
      "further": [
        "Her sürece <strong>sanal bellek</strong> verilir: program kendini bütün adres alanının tek sahibi sanır. Bellek sabit boylu <strong>sayfalara</strong> bölünür ve her erişimde adres ikiye ayrılır. Düşük bitler sayfa içindeki konumdur (ofset), çeviride aynen kalır; yüksek bitler sayfa numarasıdır ve <strong>sayfa tablosunda</strong> bir çerçeve numarasıyla değiştirilir. İkinci sekmedeki model 16 bitlik adres ve tek düzeyli bir tablo kullanır: 4 KiB sayfada 1234 (onaltılık) adresi sayfa 1, ofset 0x234 eder; tablo sayfa 1'i çerçeve 8'e eşlediği için fiziksel adres 0x8234 olur. Eşlenmemiş bir adres (örneğin 0234) 'eşlenmemiş · sayfa hatası' verir. Gerçek x86-64'te 48 bitlik adres dört düzeyde çözülür; her düzey 9 bit kullanır. Her erişimde tabloya gitmek pahalı olacağından son çeviriler <strong>TLB</strong> adlı küçük bir önbellekte tutulur. Modeldeki süreler öğretim değeridir (TLB araması 1 ns, bellek erişimi 100 ns), ama ders gerçektir: 64 baytlık adımlarla sıralı taramada 4 girişli TLB 98,44 % isabet eder, etkin erişim süresi 102,56 ns olur; aynı TLB'ye 5 sayfalık bir döngü verirsen isabet 0,00 %'a iner, süre 201,00 ns'ye çıkar. Döngüyü 4 sayfaya indir: 99,90 %. Belirleyici olan, bellek miktarı kadar, programın belleğe hangi düzende dokunduğudur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki iş aynı sayacı artırırsa",
      "body": "Fotoğraf ve ses işlenince ekranda iki işin tamamlandığını görmek istiyorsun. İkisi de sayacı sıfır okur ve sonra 1 yazarsa bir tamamlanma kaybolur. Okuma, artırma ve yazma adımlarını tek bir <strong>kilitle</strong> korursan ikinci iş güncel değeri okur.",
      "formula": "yükle: r ← sayaç;  artır: r ← r + 1;  yaz: sayaç ← r<br>K = 1 için  P(doğru sonuç) = (1 − p)²",
      "formulaNote": "p, modeldeki zamanlayıcının her adımdan sonra öteki iş parçacığına geçme olasılığıdır. Tek artırmada sonuç ancak ilk başlayan, üç adımını bölünmeden bitirirse doğru çıkar: p = 0,50 için 25,00 %, p = 0,05 için 90,25 %; K'yi 1 yapıp 'Doğru sonuç olasılığı · kesin' kartında sına. K ≥ 2 için kapalı formül bu kadar yalın değildir; sayfa olasılığı durum uzayından hesaplar. Bunlar rastgele zamanlayıcı modelinin olasılıklarıdır; gerçek bir çekirdeğin dağılımı değildir.",
      "more": "Yarış ve kilitlenme: sonuç sıraya kalırsa",
      "further": [
        "<code>sayaç = sayaç + 1</code> tek adım değildir: değeri yazmaca yükle, yazmaçta bir artır, geri yaz. Zamanlayıcı araya girer de iki iş parçacığı aynı eski değeri yüklerse ikisi de aynı sonucu yazar, artırmalardan biri kaybolur: <strong>yarış durumu</strong>. Çare, <strong>kritik bölge</strong>ye tek iş parçacığı sokan kilittir (mutex); o da yeni bir tehlike getirir. Edsger Dijkstra'nın 1965'te sınav sorusu olarak kurduğu, Tony Hoare'un filozoflarla anlattığı problemde herkes önce solundaki çatalı alırsa beş filozof beş çatalı tutar ve hepsi sağındakini bekler: <strong>kilitlenme</strong>. Bu kuralla erişilebilen 573 durumdan yalnızca 1'i kilitlenmedir; yine de 200 rastgele adımda 1 000 çalıştırmanın 967'si o duruma düşer (kesin: 96,03 %). Coffman'ın 1971'de sıraladığı dört koşul (karşılıklı dışlama, tut ve bekle, geri alınamama, döngüsel bekleme) kilitlenme için <em>gereklidir</em>: biri kırılırsa kilitlenme olamaz. Herkese önce küçük numaralı çatalı aldırmak döngüsel beklemeyi kırar: 534 erişilebilir durum, 0 kilitlenme. Tek örnekli kaynaklarda (çatallar) döngü kilitlenmenin kendisidir. Genelde ise dört koşul <em>yeterli değildir</em>: bir kaynaktan birden çok örnek varsa çizgedeki döngü bile yetmez, Banker tablosundaki gibi bir güvenlik sınaması gerekir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kaydedilen dosyanın izini sür",
      "body": "Fotoğraf kaydedilince dosya adına bakarsın. Modelde dizin, adı <strong>inode</strong> denen kaydın numarasıyla eşler. Kayıtta boyut ve verilere erişmek için gereken bilgiler vardır. İki ad aynı kaydı gösterebilir. Adlardan birini silsen de öteki üzerinden fotoğrafı açabilirsin.",
      "formula": "rw-r--r--  =  (4 + 2)(4)(4)  =  644<br>dizinin bağ sayacı = 2 + alt dizin sayısı",
      "formulaNote": "r = 4, w = 2, x = 1 toplanır. Dizindeki 2, üst dizindeki adı ile kendi '.' girdisidir; her alt dizin '..' girdisiyle bir bağ daha ekler. 'Inode görünümü' paneli inode'da yazan sayacın yanına, ağacı tarayarak saydığı ad sayısını koyar; ikisi her zaman eşit çıkmalıdır.",
      "more": "Ad, inode, izin: dosya dediğin üç ayrı şey",
      "further": [
        "Dosya dediğimiz şey aslında üç parçadır. Veri diskte bloklarda durur. <strong>inode</strong> o verinin kimlik kartıdır: boyut, sahip, izinler, blokların yeri ve bir <strong>bağ sayacı</strong>. Ad ise inode'da değil, dizinde durur: dizin, 'ad → inode numarası' çiftlerinin listesidir. Bu yüzden bir dosyanın iki adı olabilir (<code>ln</code> ile kurulan <strong>sabit bağ</strong>) ve <code>rm</code> dosyayı değil, bir adı siler; veri ancak sayaç sıfıra inince bırakılır. <strong>Sembolik bağ</strong> ise kendi inode'u olan, içinde yalnızca hedefin yolunu taşıyan küçük bir dosyadır; hedef silinirse boşta kalır. İzinler de inode'dadır: sahip, grup ve diğerleri için üçer bit, her üçlü bir sekizlik basamak. Çekirdek tek bir üçlüye bakar: sahipsen sahip bitlerine, değilsen ama gruptaysan grup bitlerine, yoksa diğerlerine. Dizinde r adları listelemeye, w ad ekleyip silmeye, x içinden geçmeye izin verir. '/proc' diskte hiç yoktur: çekirdek, dosya okundukça içeriği o anda üretir; listede boyutların 0 görünmesi bundandır. Dördüncü sekmedeki kabuk bunları denemen için kurulmuş bir <em>modeldir</em>, Linux değildir: tarayıcının belleğindeki 41 inode'luk bir ağaçta çalışır, bilgisayarındaki hiçbir dosyaya dokunmaz, iletileri Türkçedir; '/proc' dosyaları ile <code>ps</code> çıktısı etiketli model çıktısıdır."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href='#uc-cizim-atolyesi'>üç çizimin zaman çizelgesini karşılaştır</a>. Sonra dört deneyde hangi işin sırasını beklediğini, bellekte hangi sayfanın yer açtığını, iki işin aynı veriyi nasıl değiştirdiğini ve bir dosyaya hangi adlarla ulaştığını incele. Model kabuk yalnızca bu sayfada çalışır.",
    "experiments": [
      {
        "title": "Konvoy: uzun iş öndeyse herkes bekler",
        "predict": "Aynı anda gelen işlerin süreleri 20, 3 ve 3 birim. Uzun işi en sona alırsan en son bitiş ve ortalama bekleme nasıl değişir?",
        "do": "İşlemci zamanlama sekmesinde Sıfırla ve ardından Konvoy düğmesine bas. Önce FCFS ile Süreç başına ölçümler tablosunu oku. SJF’ye geçince aynı üç satırdaki bekleme sürelerini karşılaştır.",
        "observe": "FCFS sırasıyla 0, 20 ve 23 birim bekletiyor. SJF’de iki kısa iş 0 ve 3, uzun iş 6 birim bekliyor. Ortalamalar 14,33 ve 3,00 birim. İki çizelge de 26 anında bitiyor.",
        "explain": "Öndeki iş arkasındaki her işi bekletir. İlk durumda uzun işin 20 birimi iki kez bekleme hesabına girer. Sona alındığında hiç kimse onu beklemez. İşlemci boş kalmadığı ve geçişe süre ayırmadığımız için son bitiş değişmedi."
      },
      {
        "title": "Belady: bir çerçeve fazla, bir hata fazla",
        "predict": "İlk giren sayfayı önce çıkaran FIFO kuralıyla 1 2 3 4 1 2 5 1 2 3 4 5 dizisini işle. Dördüncü çerçeveyi ekleyince 5 geldiğinde ilk hangi sayfa çıkar?",
        "do": "Sanal bellek sekmesini sıfırla. Üç çerçevede toplam sayfa hatasını oku. Çerçeve sayısını 4 yapıp başa sar. İleri düğmesiyle yedinci adıma gel. Ardından sekizinci ve dokuzuncu istekleri izle.",
        "observe": "Dört çerçevede 5 gelince en eski sayfa olan 1 çıkar. Hemen sonraki 1 ve 2 isteklerinde sayfalar yeniden yüklenir. Dizi boyunca hata sayısı üç çerçevede 9, dört çerçevede 10.",
        "explain": "FIFO, bellekteki bir sayfa tekrar kullanıldığında geliş sırasını yenilemez. Üç çerçevede 1 ve 2 henüz yeniden yüklenmişti. Dört çerçevede ise en eski ikili onlardı. Bu örnekte ek alan daha çok sayfa hatasına yol açar."
      },
      {
        "title": "Kayıp güncelleme: 6 beklerken 2",
        "predict": "A ve B aynı sayacı birer kez artıracak. İkisi de ilk okumayı diğerinin yazmasından önce yaparsa ekranda kaç görmeyi beklersin?",
        "do": "Eşzamanlılık ve kilitlenme sekmesini sıfırla. A ve B için birer adım düğmelerine A, B, A, B, A, B sırasıyla bas. Sonra En kötü sırayı oynat düğmesine bas. Kritik bölgeyi kilitle seçeneğiyle ulaşılabilen son değerleri karşılaştır.",
        "observe": "İlk altı adımda iki artırma bittiği hâlde sayaç 1 olur. Üçer artırmanın sonunda en kötü sırada 2, kilitliyken her sırada 6 görülür.",
        "explain": "İlk turda iki iş de 0 okudu. İkisinin de hesapladığı yeni değer 1 olduğu için ikinci yazma sayacı artırmadı. Kilit, bir işin okuma ve yazma adımları arasına ötekinin girmesini önler."
      },
      {
        "title": "Adı sildim, veri duruyor",
        "predict": "Bir fotoğrafın iki adı var. İlk adı kaldırınca öteki ad dosyayı hâlâ açar mı? Bunu tahmin etmek için iki adın hangi numaralarına bakarsın?",
        "do": "Dosya sistemi ve kabuk sekmesinde Sabit bağ deneyi düğmesine bas. İki adın inode numaralarını ve bağ sayacını oku. Ardından Sembolik bağ deneyi ile son iki çıktıyı karşılaştır.",
        "observe": "Sabit bağda iki ad da 43 numaralı kaydı gösterir. İlk ad kalktığında sayaç 2’den 1’e düşer. Öteki adla veri okunur. Sembolik bağda kısayolun ayrı kaydı vardır ve silinen ad artık bulunamaz.",
        "explain": "Sabit bağlar aynı dosya kaydına ulaşan iki dizin girdisidir. Sembolik bağ ise hedefin yolunu saklar. Yol ortadan kalkınca kısayolu izleyerek eski dosyayı açamazsın."
      }
    ]
  },
  "wow": [
    {
      "title": "500'de 500",
      "body": "Dünyanın en hızlı 500 süperbilgisayarını sıralayan TOP500 listesinde Kasım 2017'den bu yana istisnasız her makine Linux çalıştırıyor. İlk Linux sistemi listeye 1998'de girmişti. Bir öğrencinin 10 bin satırlık hobisi, yirmi altı yılda dünyanın en pahalı makinelerinin ortak dili oldu; lisans ücreti sıfır, kaynak kodu herkese açık."
    },
    {
      "title": "Mars'ta uçan çekirdek",
      "body": "19 Nisan 2021'de NASA'nın Ingenuity helikopteri Mars'ta, başka bir gezegendeki ilk motorlu ve denetimli uçuşu yaptı. Uçuş bilgisayarı, telefonlardakine benzer bir Snapdragon 801 işlemcisiydi ve üzerinde Linux koşuyordu; uçuş yazılımının çatısı olan F Prime'ı NASA'nın JPL laboratuvarı açık kaynak olarak yayımlamıştı. En çok beş deneme uçuşu için tasarlanan helikopter 72 uçuş yaptı."
    },
    {
      "title": "Daha çok bellek, daha çok hata",
      "body": "László Bélády 1969'da, FIFO sayfa değiştirmede belleği büyütmenin sayfa hatalarını artırabildiğini gösterdi; sayfadaki 12 başvuruluk dizi bu olgunun klasik örneğidir: 3 çerçevede 9, 4 çerçevede 10 hata. Bélády, Nelson ve Shedler büyük bellekte neredeyse iki kat hata veren diziler kurmuş ve 2'nin genel bir üst sınır olduğunu tahmin etmişlerdi. 2010'da Fornai ve Iványi oranın sınırsız olduğunu gösterdi: istenen her oran için bir başvuru dizisi kurulabiliyor."
    }
  ],
  "worked": {
    "title": "A hemen başladıysa nasıl üç birim bekledi?",
    "prompt": "A üç, B iki, C bir birim işlem istiyor. Üçü de sıfır anında bu sırayla hazır. Birer birimlik dilimlerde, geçişler süre almazken A’nın ilk yanıtını ve toplam beklemesini hesapla.",
    "steps": [
      "İlk turu yaz. A, B, C birer birim çalışıyor. A sıfır anında başladığı için ilk yanıt süresi sıfır. C tamamlanıyor.",
      "İkinci turda A ile B birer birim daha çalışıyor. B bitiyor. Son birimi A kullanıyor. Çizelge A, B, C, A, B, A oldu.",
      "A’nın sırası gelene kadar geçen aralıkları işaretle. İlk turda B ile C’yi, ikinci turda B’yi bekledi. Toplam 2 + 1 = 3 birim."
    ],
    "result": "A hemen yanıt verdi, üç birim çalıştı ve üç birim bekledi. Altı birimde bitmesi bu iki sürenin toplamıyla uyuşuyor. Bu hesapta A’nın işlemci dışında bir aygıtı beklediği bir aralık yok."
  },
  "misconceptions": [
    {
      "myth": "Linux bir işletim sistemidir; Ubuntu da Linux'un bir sürümüdür.",
      "truth": "Dar anlamıyla Linux yalnızca çekirdektir: işlemciyi, belleği ve aygıtları yöneten parça. Kabuk, derleyici, masaüstü ve paket yöneticisi başka projelerden gelir (temel araçların çoğu GNU'dan). Debian, Ubuntu, Fedora gibi dağıtımlar aynı çekirdeği farklı araç ve ayarlarla paketler; aralarındaki fark çekirdekte değil, çevresindedir. Android de Linux çekirdeği kullanır ama GNU araçlarını kullanmaz."
    },
    {
      "myth": "Belleği artırmak sayfa hatalarını azaltır; en kötü ihtimalle aynı bırakır.",
      "truth": "Bu, kurala bağlıdır. LRU ve OPT için doğrudur: küçük bellekte tuttukları sayfalar büyük bellekte tuttuklarının her an alt kümesidir. FIFO ve Saat için garanti yoktur: sayfadaki Belady dizisinde ikisi de 3 çerçevede 9, 4 çerçevede 10 hata verir. Anomali kuraldan ve diziden doğar; çoğu dizide FIFO da çerçeve eklendikçe iyileşir."
    },
    {
      "myth": "Her sistem çağrısı bir bağlam değiştirmedir.",
      "truth": "Sistem çağrısında işlemci kullanıcı kipinden çekirdek kipine geçer ve iş bitince aynı sürece döner: bu bir kip geçişidir, süreç değişmez. Bağlam değiştirme, zamanlayıcının işlemciyi bir süreçten alıp başkasına vermesidir; yazmaçlar saklanır, adres alanı değişir, önbellekler ile TLB soğur. Bir çağrı buna yol açabilir (diskten okuma beklerken süreç uyutulur), ama çoğu çağrı çekirdeğe girip aynı sürece dönmekle biter."
    },
    {
      "myth": "Programı defalarca çalıştırdım, sayaç hep doğru çıktı; demek ki yarış yok.",
      "truth": "Yarışın görünmesi serpiştirmeye bağlıdır ve geçişler seyrekse çoğu çalıştırma doğru sonucu verir. Sayfanın modelinde K = 3 ve p = 0,05 iken 1 000 çalıştırmanın 723'ü doğru sonucu verir, ama bütün serpiştirmeler tarandığında son değer yine 2'ye kadar düşebilir. Bir programın yarışsız olduğunu sınama sayısı değil, ortak veriye her erişimin korunduğunu gösteren akıl yürütme kanıtlar."
    }
  ],
  "glossary": [
    {
      "term": "Çekirdek (kernel)",
      "definition": "İşletim sisteminin donanımı doğrudan yöneten, en yüksek yetkiyle çalışan parçası; Linux dar anlamıyla budur."
    },
    {
      "term": "Sistem çağrısı (syscall)",
      "definition": "Kullanıcı programının çekirdekten hizmet istediği tanımlı kapı; open, read, write gibi. Kip geçişidir, süreç değişmez."
    },
    {
      "term": "Bağlam değiştirme",
      "definition": "Zamanlayıcının işlemciyi bir süreçten alıp başkasına verirken yazmaçları saklayıp yüklemesi ve adres alanını değiştirmesi."
    },
    {
      "term": "Zaman dilimi (quantum)",
      "definition": "Round Robin'de bir sürece kesintisiz verilen en uzun işlemci süresi; dolunca süreç kuyruğun sonuna döner."
    },
    {
      "term": "Sayfa hatası",
      "definition": "Başvurulan sayfanın bellekte (ya da eşlemede) bulunmaması; çekirdek sayfayı yükler, çerçeveler doluysa önce birini çıkarır."
    },
    {
      "term": "TLB",
      "definition": "Son kullanılan sayfa → çerçeve çevirilerini tutan küçük önbellek; ıskada sayfa tablosu için fazladan bellek erişimi ödenir."
    },
    {
      "term": "Yarış durumu",
      "definition": "Sonucun, iş parçacıklarının adımlarının hangi sırayla serpiştiğine bağlı olması; ortak veriye kilitsiz erişimden doğar."
    },
    {
      "term": "inode",
      "definition": "Bir dosyanın boyutunu, sahibini, izinlerini, veri bloklarının yerini ve bağ sayacını tutan kayıt; dosyanın adı burada değil, dizindedir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisans İşletim Sistemleri dersi bu sayfadaki dört sekmeyi derinleştirir. Zamanlama bölümü çok düzeyli geri beslemeli kuyruklara, gerçek zamanlı sistemlerin teslim tarihlerine ve Linux'un zamanlayıcılarına uzanır: 2007'den beri kullanılan CFS, her sürecin o ana dek aldığı işlemci süresini tutup en az almış olana sıra veriyordu; 6.6 sürümüyle (2023) yerini, aynı adalet fikrine sanal son teslim zamanları ekleyen EEVDF aldı. Gerçek çekirdekler işlem sürelerini bilmez, tahmin eder. Çözümlü örnekteki zaman çizelgesi ve bekleme-yanıt ödünleşimi dersin ilk sayısal sorusudur. Bellek bölümü <strong>sayfalama</strong>yı açar: çok düzeyli sayfa tabloları, TLB, sayfa hatasının diskle birlikte gerçek maliyeti, çalışma kümesi ve yer değiştirme algoritmaları. Süreçlerin aynı veriye aynı anda dokunmasından doğan <strong>eşzamanlılık</strong> problemleri, kilitler, semaforlar ve ancak dört koşul (karşılıklı dışlama, tut ve bekle, geri alınamama, döngüsel bekleme) birlikte sağlandığında ortaya çıkabilen <strong>kilitlenme</strong>, dersin en çok sınav sorusu çıkan kısmıdır; Banker algoritmasının güvenlik sınaması orada elle yapılır. Dosya sistemleri kısmında ise inode yapısı ve günlükleme (journaling) sayesinde elektrik kesildiğinde dosya sisteminin neden tutarlı kaldığı anlatılır.",
      "Linux çekirdeğindeki iki mekanizma, isim uzayları (namespaces) ve kontrol grupları (cgroups), 2013'te Docker ile yaygınlaşan <strong>konteynerlerin</strong> temelidir: bir süreç kendi dosya ağacını, kendi ağını ve kendi PID 1'ini görür ama öbürleriyle aynı çekirdeği paylaşır. MIT’nin 6.828 dersinde sayfa tablosu ve zamanlayıcı gibi parçaları küçük bir işletim sisteminin içinde bir arada inceleyebilirsin."
    ],
    "topics": [
      "Süreç zamanlama: MLFQ, CFS/EEVDF, gerçek zamanlı",
      "Sanal bellek, sayfa tabloları ve TLB",
      "Eşzamanlılık, kilitler ve kilitlenme",
      "Dosya sistemleri: inode ve günlükleme",
      "Konteynerler: namespaces ve cgroups"
    ]
  },
  "quiz": [
    {
      "question": "İşler A, B, C, A, B, A sırasıyla birer birim çalışıyor. Hepsi başta hazır ve geçişler ücretsiz. B’nin ilk yanıtı ile toplam beklemesi kaç birim?",
      "options": [
        "1 ve 1",
        "1 ve 3",
        "2 ve 3"
      ],
      "answer": 1,
      "explanation": "B ilk olarak A’yı bir birim bekler. İkinci sırasından önce C ve A birer birim çalışır. Toplam bekleme 1 + 2 = 3 birimdir."
    },
    {
      "question": "Çalışma sırası C, B, A, B, A, A. Her harf bir işlem birimi, farklı işe geçiş bir ek birim. Son iş ne zaman biter?",
      "options": [
        "10 anında",
        "11 anında",
        "12 anında"
      ],
      "answer": 0,
      "explanation": "Dört geçiş vardır. Son iki A arasında başka işe geçilmez. Altı birim işlem ve dört birim geçiş toplam on birim sürer."
    },
    {
      "question": "Bir iş, başka bir işin henüz güncellemediği sayacı okudu. İkisi de aynı eski değere bir ekliyor. Hangi düzen iki artırmanın da sayılmasını sağlar?",
      "options": [
        "Yalnız okurken kilitlemek",
        "Yalnız yazarken kilitlemek",
        "Okumadan yazma bitene kadar aynı kilidi tutmak"
      ],
      "answer": 2,
      "explanation": "Okuma ve yazma ayrı ayrı korunsa da iki iş aynı eski değerle işe başlayabilir. Aynı kilit tüm işlemi kapsarsa ikinci iş ilk yazmanın sonucunu okur."
    }
  ],
  "next": [
    {
      "href": "bilgisayar-sistemleri-ve-mimarisi.html",
      "title": "Bilgisayar Mimarisi Laboratuvarı",
      "why": "TLB'nin büyük kardeşi önbellek: ıskaları say, beş aşamalı boru hattını çevrim çevrim izle, Amdahl yasasını ölçerek sına."
    },
    {
      "href": "isaretciler-ve-bellek-yonetimi.html",
      "title": "İşaretçiler ve Bellek Yönetimi Laboratuvarı",
      "why": "Bir sürecin adres alanı içeriden: işaretçi aritmetiği, öbek ayırıcının parçalanması, serbest bırakılmış belleğe erişim ve taşma."
    },
    {
      "href": "veri-yapilari.html",
      "title": "Veri Yapıları Laboratuvarı",
      "why": "Hazır kuyruğunun ve öncelik sırasının ardındaki yapılar: halka tamponda kuyruk, hash tablosu, arama ağaçları ve ikili yığın."
    },
    {
      "href": "makine-dili-assembly-c.html",
      "title": "Makine Dili → Assembly → C",
      "why": "Sistem çağrısının altındaki kat: küçük bir işlemcide komutlar, C'den makine koduna iniş, yığın ve çağrı çerçeveleri."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · History of Linux",
      "url": "https://en.wikipedia.org/wiki/History_of_Linux",
      "note": "Unix'ten GNU'ya, Torvalds'ın 25 Ağustos 1991 iletisinden 0.01 sürümüne ve GPL'e geçişe kadar tarihçe (İngilizce)."
    },
    {
      "title": "Wikipedia · Bélády's anomaly",
      "url": "https://en.wikipedia.org/wiki/B%C3%A9l%C3%A1dy%27s_anomaly",
      "note": "Sayfadaki 9 → 10 örneği, yığın özellikli algoritmalar ve oranın sınırsız olduğunu gösteren 2010 sonucu (İngilizce)."
    },
    {
      "title": "Wikipedia · Deadlock (computer science)",
      "url": "https://en.wikipedia.org/wiki/Deadlock_(computer_science)",
      "note": "Coffman'ın dört koşulu, önleme ve kaçınma yolları, Banker algoritması (İngilizce)."
    },
    {
      "title": "MIT OCW · 6.828 Operating System Engineering",
      "url": "https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/",
      "note": "İleri düzey: öğrencilerin C ile küçük bir işletim sistemi yazdığı açık ders; ders notları ve laboratuvarlar (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir tuşa basınca harf neden hemen görünmüyor?",
    "intro": "Bilgisayar bir yandan fotoğrafı küçültüyor, bir yandan sesi işliyor. Bu sırada yazdığın harfi ekrana çizmek kısa bir iş. İşlemci teker teker çalışıyorsa bu kısa iş diğerlerinin bitmesini beklemek zorunda mı?",
    "lens": "Fotoğraf A, ses B, harf C olsun. C’nin mor kutusunun başladığı ve bittiği anları bul. Sonra kuyruğu ters çevirip son kutunun sağ kenarına bak.",
    "practice": "Beklemeyi ve geçişleri ayrı ayrı say",
    "takeaway": "Bir işin ilk kez ne zaman çalıştığını, beklerken kaç birim geçirdiğini ve bütün işlerin ne zaman bittiğini ayrı ayrı ölç. Sırayı değiştirmek ilk yanıtı hızlandırabilir. İşler arasında geçiş zaman alıyorsa bütün işlerin bitişi de değişebilir."
  },
  "moments": {
    "A · B · C": {
      "at": 530,
      "question": "Mor kutu bittiğinde harf ne kadar beklemiş ve ne kadar çalışmış oldu?",
      "description": "A ile B birer birim kullandı. C sıfır anından 2’ye kadar bekledi, 2 ile 3 arasında çalışıp bitti. A ve B’nin işleri sürüyor."
    },
    "C · B · A": {
      "at": 350,
      "question": "Mor kutunun sol kenarı hangi anda? Geçen iki tam birimin ne kadarını C bekleyerek geçirdi?",
      "description": "C başlangıçta hazırdı ve ilk birimi hemen kullandı. Bekleme süresi sıfır. Sonraki birimde B çalıştı, şimdi A işlemcide."
    }
  }
};
