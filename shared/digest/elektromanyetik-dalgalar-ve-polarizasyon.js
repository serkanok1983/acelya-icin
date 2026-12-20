window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektromanyetik-dalgalar-ve-polarizasyon"] = {
  "slug": "elektromanyetik-dalgalar-ve-polarizasyon",
  "title": "Polarizasyon: Işığın Titreştiği Yön",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Çapraz süzgeçlerin arasına bir süzgeç daha koy. Açısını değiştirerek karanlık ekranın en çok ne zaman aydınlandığını bul.",
  "hook": "Bir süzgeç daha eklemek ışığı artırabilir mi? Bir fotoğraf makinesinin önünde iki kutuplayıcı var. İlkinden geçen ışık yatay doğrultuda titreşiyor. İkincisini döndürdükçe görüntü kararıyor. Ekran tam karardığında araya başka bir kutuplayıcı yerleştireceğiz.",
  "predict": "Çözümleyiciyi 45° döndürdüğünde elektrik alanın mı yoksa ışık şiddetinin mi yarısı kalır?",
  "transfer": {
    "prompt": "80 birimle başlayan düzende ara ekseni 30° yerine 60° yap. İlk geçişte daha çok ışık kaybettiğin hâlde sonucun aynı kalması mümkün mü?",
    "answer": "İlk geçişte 80’in dörtte biri, yani 20 birim kalır. Son eksenle fark 30° olduğundan bunun dörtte üçü geçer. Yine 15 birim görürüm. İki çarpan yalnızca yer değiştirdi."
  },
  "bigIdea": "Bir kutuplayıcı, elektrik alanın kendi ekseni boyunca uzanan bileşenini geçirir. Alanın boyu yarıya inerse şiddet dörtte bire düşer. Çıkan ışık yeni eksende kutuplanır.",
  "story": [
    "1669'da Danimarkalı bilim insanı Erasmus Bartholin, İzlanda'dan getirilen saydam bir kalsit kristalinin (İzlanda spatı) arkasındaki her yazıyı çift gösterdiğini tarif etti. Geriye bakınca bu, polarizasyonun ilk gözlemiydi; ama kimse henüz ne gördüğünü bilmiyordu. Christiaan Huygens 1690'da yayımlanan <em>Işık Üzerine İnceleme</em>'sinde çift kırılmayı dalga kuramıyla açıkladı ve iki ışının ikinci bir kristalden geçerken farklı davrandığını da fark etti. Nedeni bir yüzyılı aşkın süre bilmece olarak kaldı: Huygens'in dalgaları ses gibi yayılma yönünde ileri geri sallanıyordu ve böyle bir dalganın, yayılma çizgisinin etrafında ayırt edilebilir bir 'yönü' olamaz.",
    "Anlatıldığına göre 1808'de Étienne-Louis Malus, Paris'teki Lüksemburg Sarayı'nın pencerelerinden yansıyan gün ışığına çift kırıcı bir kristalin içinden baktı. Kristali döndürdükçe iki görüntü sırayla kayboluyordu: camdan yansıyan sıradan gün ışığı, çift kırıcı kristalden çıkan ışınlar gibi davranıyordu. Malus, 1809'da yayımladığı çalışmasında bu etkiye <strong>polarizasyon</strong> adını verdi; geçen şiddetin cos²θ ile değiştiğini söyleyen yasa da onun adını taşır. Yansımanın en çok polarize ettiği açıyı Malus'un camları kesin vermiyordu; 1815'te David Brewster daha iyi malzemelerle bu açının kırılma indisine bağlı olduğunu gösterdi. Bugün o açı onun adını taşır.",
    "Bilmeceyi Augustin-Jean Fresnel çözdü. 1816'da Arago ile polarize ışınların girişimini incelemeye başladı ve dik polarize iki ışının hiç girişim yapmadığını gördü. 1821'de buradan cesur bir sonuç çıkardı: ışık titreşimleri <strong>tamamen enine</strong>dir, yani yayılma yönüne dik bir düzlemdedir ve bu yüzden bir yönleri vardır. Bu varsayımla yansıma ve kırılmanın iki polarizasyon için ayrı katsayılarını türetti; tam iç yansımadaki faz kaymalarını da içeren ayrıntılı türetmesi 7 Ocak 1823'te Fransız Bilimler Akademisi'nde okundu. Sonraki kuşakta Maxwell'in denklemleri bu enine dalganın elektrik ve manyetik alanlardan oluştuğunu söyleyecekti.",
    "Polarizasyonun dili yüzyıl boyunca büyüdü. 1811'de François Arago, kuvarsın polarizasyon düzlemini döndürdüğünü gözledi; Jean-Baptiste Biot 1815'te terebentin gibi bazı sıvıların da aynısını yaptığını bildirdi; şeker çözeltilerinin derişimini ölçen polarimetrelerin kökü budur. 1828'de İskoç William Nicol, kalsitten bugün adıyla anılan polarize edici prizmayı yaptı. George Gabriel Stokes 1852'de, kısmen polarize ışık da dahil her durumu dört ölçülebilir şiddetle yazdı. R. Clark Jones ise 1941'de tam polarize ışığın genliklerini ve fazlarını 2×2 matrislerle izleyen hesabı yayımladı (dizinin makalelerinden biri Henry Hurwitz ile ortaktır). Arada, 1928'de henüz üniversiteyi bırakmış genç Edwin Land, mikroskobik kristalleri bir verniğin içinde manyetik alanla hizalayarak ucuz, ince bir polarize levha üretti; bugün güneş gözlüklerinden ekranlara kadar her yerde onun torunları var."
  ],
  "core": [
    {
      "heading": "Titreşimi yandan gör",
      "body": "İpi sağa sola sallarken dalga senden uzaklaşır. İpin hareket ettiği doğrultuyla dalganın gittiği yön farklıdır. Işıkta da elektrik alanın hangi doğrultuda salındığını, yayılma yönüne dik bir düzlemde inceleriz.",
      "more": "Enine düzlem dalga",
      "further": [
        "<strong>Enine düzlem dalga</strong> +z yönünde ilerleyen tek frekanslı bir dalgada elektrik alanının iki bileşeni vardır ve ikisi aynı frekansta salınır; tek fark genlikleri ve aralarındaki <strong>faz farkı δ</strong>'dır. Manyetik alan her an E'ye ve yayılma yönüne diktir, büyüklüğü E/c'dir. Enerji akışını <strong>Poynting vektörü</strong> S = E × B/μ₀ taşır; bir periyot ortalaması şiddeti verir. Sayfanın varsayılan dalgasında (Ex₀ = 600, Ey₀ = 400 V/m, δ = 60°) bu 690,15 W/m²'dir. Manyetik alanın genliği yalnızca 2,152 µT'dir, ama bu küçüklük aldatıcıdır: enerji yoğunluğu ε₀E²/2 ile B²/2μ₀ her an tam eşittir. Küçük olan yalnız yavaş bir yüke etkiyen manyetik kuvvettir, elektrik kuvvetinin v/c katı kadar.",
        "E<sub>x</sub> = E<sub>x0</sub> cos(kz − ωt),  E<sub>y</sub> = E<sub>y0</sub> cos(kz − ωt + δ),  ⟨S⟩ = ½cε<sub>0</sub>(E<sub>x0</sub>² + E<sub>y0</sub>²)",
        "δ = 0 ya da 180° doğrusal, δ = ±90° ve eşit genlik dairesel, geri kalan her durum eliptik polarizasyondur.",
        "<strong>Polarizasyon elipsi ve Stokes parametreleri</strong> Alanın ucu genel olarak bir elips çizer; büyük yarı ekseni a, küçük yarı ekseni b, yönelimi ψ ve dönme yönü vardır. Bu dört bilgiyi doğrudan ölçülebilir dört sayı taşır: S₀ toplam şiddet, S₁ yatay ile dikey farkı, S₂ ±45° farkı, S₃ sağ ile sol dairesel farkı. Tam polarize ışıkta S₁² + S₂² + S₃² = S₀²'dir; kısmen polarize ışıkta sol taraf küçük kalır ve √(S₁² + S₂² + S₃²)/S₀ oranı <strong>polarizasyon derecesidir</strong> (03. sekmenin yansıyan ışık için ölçtüğü sayı). normalize edilmiş (s₁, s₂, s₃) bir kürenin, <strong>Poincaré küresinin</strong> üzerinde bir noktadır. Kutuplar dairesel, ekvator doğrusal durumlardır. Dönme yönünün adı ise geleneğe bağlıdır: kaynağa bakan gözlemci için saat yönünün tersine dönen alan, optik kitaplarında <em>sol</em>, IEEE mühendislik geleneğinde <em>sağ el</em> dairesel polarizasyondur. S₃'ün işareti de tanıma bağlıdır (bu sayfada S₃ > 0 saat yönünün tersidir); fiziksel olarak kesin olan, dönmenin yayılma yönüne göre yönüdür.",
        "S<sub>0</sub> = E<sub>x0</sub>² + E<sub>y0</sub>²,  S<sub>1</sub> = E<sub>x0</sub>² − E<sub>y0</sub>²,  S<sub>2</sub> = 2E<sub>x0</sub>E<sub>y0</sub> cos δ,  S<sub>3</sub> = 2E<sub>x0</sub>E<sub>y0</sub> sin δ",
        "Elipsin ekseni tan 2ψ = S₂/S₁, eliptikliği sin 2χ = S₃/S₀ ile bulunur; b/a = |tan χ|."
      ]
    },
    {
      "heading": "Bir okun gölgesi",
      "body": "Eksenle alan arasındaki açı θ olsun. Alanın geçen bileşeni, ilk boyunun cos θ katıdır. Şiddetin oranı cos² θ olur. Bu ilişkiye Malus yasası denir. Yatay alan ile dikey eksen arasındaki açıda gölge sıfıra iner.",
      "more": "Malus yasası ve fotonların olasılığı",
      "further": [
        "<strong>Malus yasası ve fotonların olasılığı</strong> Doğrusal polarize ışık eksenle θ açısı yapan ideal bir polarizöre gelince alanın yalnız eksen boyunca bileşeni, E cos θ, geçer; şiddet alanın karesiyle gittiği için geçen pay cos²θ olur. Polarize olmamış ışığın yönleri rastgele dağılmıştır, ortalama cos² ise ½'dir. Tek tek fotonlarla düşündüğünde yasa bir olasılığa dönüşür: her foton ya tamamen geçer ya hiç geçmez; geçme olasılığı cos²θ'dır ve geçen foton polarizörün eksenini yeni polarizasyonu olarak taşır. Üçüncü polarizör sürprizi buradan gelir: 45°'lik süzgeç fotonu 'yeniden hazırlar', bu yüzden 90°'lik son süzgeç onu artık tümüyle durduramaz. Dönüşü N eşit adıma bölersen her adımda kayıp küçülür ve N büyürken toplam geçiş 1'e yaklaşır.",
        "I = I<sub>0</sub> cos²θ,  I<sub>N</sub>/I<sub>0</sub> = cos<sup>2N</sup>(π/2N) ≈ exp(−π²/4N)",
        "N = 10 için tam formül 0,7805, yaklaşım 0,7813; N = 100 için 0,9756. Yaklaşım küçük N'de kabadır: N = 1'de 0 yerine 0,0848 verir."
      ]
    },
    {
      "heading": "Yön bilgisi nerede işe yarar?",
      "body": "Bir vitrindeki yansımayı azaltmak için kameranın filtresini çevirirsin. Camdan yansıyan ışığın baskın titreşim yönü varsa filtre o bileşeni zayıflatır. Arka plandan gelen ışık aynı oranda azalmayabilir. Böylece nesneyi daha iyi seçersin.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Fresnel denklemleri ve Brewster açısı</strong> Bir yüzeyde E ve H'nin teğetsel bileşenleri sürekli olmalıdır. Bu iki koşul, gelme düzlemine dik (s) ve paralel (p) polarizasyon için ayrı yansıma katsayıları verir. p bileşeninde pay n₂cos θᵢ − n₁cos θₜ sıfır olabilir: yansıyan ve kırılan ışınlar birbirine dik olduğunda (θᵢ + θₜ = 90°) p ışığı hiç yansımaz. Bu <strong>Brewster açısıdır</strong>, tan θB = n₂/n₁; havadan cama 56,604°, suya 53,123°. Orada yansıyan ışık tümüyle s polarizedir. Yoldan ve sudan gelen parlamanın büyük kısmı yatay titreşir; polarize güneş gözlükleri dikey eksenli süzgeçle tam bunu keser. Işık yoğun ortamdan çıkarken kritik açının ötesinde iki bileşen de tümüyle yansır (|r| = 1) ama farklı faz kazanır; Fresnel'in eşkenar dörtgen prizması bu faz farkıyla doğrusal ışığı daireselleştirir.",
        "r<sub>s</sub> = (n<sub>1</sub>cos θ<sub>i</sub> − n<sub>2</sub>cos θ<sub>t</sub>)/(n<sub>1</sub>cos θ<sub>i</sub> + n<sub>2</sub>cos θ<sub>t</sub>),  r<sub>p</sub> = (n<sub>2</sub>cos θ<sub>i</sub> − n<sub>1</sub>cos θ<sub>t</sub>)/(n<sub>2</sub>cos θ<sub>i</sub> + n<sub>1</sub>cos θ<sub>t</sub>)",
        "R = |r|², T = 1 − R (kayıpsız ortamda). rp'nin işareti kitaba göre değişir; sayfa bu uzlaşmayı kullanır.",
        "<strong>Çift kırılma, dalga plakaları ve Jones hesabı</strong> Kuvars ve kalsit gibi kristallerde iki dik eksen boyunca kırılma indisi farklıdır. d kalınlığındaki bir levhadan geçen iki bileşen arasında Γ = 2πΔn·d/λ faz farkı birikir. Γ = 90° olan <strong>çeyrek dalga plakası</strong>, eksenine 45° gelen doğrusal ışığı daireselleştirir; Γ = 180° olan <strong>yarım dalga plakası</strong> polarizasyon düzlemini hızlı eksene göre aynalar: α açısıyla gelen ışık 2θ − α açısıyla çıkar, yani düzlem 2(θ − α) kadar döner. Jones hesabı her durumu iki karmaşık sayılık bir vektörle, her elemanı 2×2 bir matrisle yazar; bir dizi eleman matrislerin çarpımıdır. Şeker çözeltisi ise başka bir şey yapar: sağ ve sol dairesel bileşenler farklı hızla ilerlediği için doğrusal polarizasyonun düzlemi ρ = [α]·c·L kadar döner. Sakaroz için [α] ≈ +66,37°·mL/(g·dm) alınır.",
        "J = R(θ) · diag(1, e<sup>iΓ</sup>) · R(−θ),  Γ = 360° · Δn·d/λ",
        "Kuvarsta Δn = 0,009: 590 nm'de çeyrek dalga için d = 16,39 µm. Γ dalga boyuna bağlıdır; aynı levha 500 nm'de 106,2° geciktirir.",
        "<strong>Cama 45°'de çarpan ışık</strong>",
        "Polarize olmamış ışık havadan (n₁ = 1) N-BK7 camına (n₂ = 1,5168) 45° gelme açısıyla düşüyor. Kırılma açısını, s ve p yansıma katsayılarını, polarize olmamış ışığın yansıyan payını ve yansıyan ışığın polarizasyon derecesini bul. Brewster açısını da hesapla.",
        "Snell: sin θₜ = (1/1,5168)·sin 45° = 0,4662, θₜ = 27,79°. Kosinüsler: cos θᵢ = 0,7071, cos θₜ = 0,8847.",
        "rs = (0,7071 − 1,5168·0,8847)/(0,7071 + 1,5168·0,8847) = (0,7071 − 1,3419)/(2,0490) = −0,3098. Eksi işaret s ışığının yansımada 180° faz kaydığını söyler.",
        "rp = (1,5168·0,7071 − 0,8847)/(1,5168·0,7071 + 0,8847) = (1,0725 − 0,8847)/(1,9572) = +0,0960.",
        "Rs = 0,3098² = 9,60 %, Rp = 0,0960² = 0,92 %. Polarize olmamış ışık iki bileşeni eşit taşır: R = (9,60 + 0,92)/2 = 5,26 %, T = 94,74 %. Polarizasyon derecesi P = (Rs − Rp)/(Rs + Rp) = 8,68/10,52 = 82,5 %.",
        "Brewster: θB = arctan(1,5168) = 56,604°. Denetim: o açıda θₜ = 33,396° ve toplam tam 90,00°'dir.",
        "Sayfada dene: 03 sekmesinin varsayılan durumu tam bu problemdir; kartlar rs = −0,3098, rp = +0,0960, Rs / Rp = 9,60 % / 0,92 % ve polarizasyon derecesi 82,5 % gösterir.",
        "45°’de gelen toplam ışığın yaklaşık %5’i yansır. Yansıyan ışığı kendi içinde saydığında ise gücün yaklaşık %91’i s bileşenindedir. Bu iki yüzdenin paydaları farklıdır. Brewster açısında (56,6°) p bileşeninin yansıması sıfıra iner, dolayısıyla yansıyan ışık bütünüyle s doğrultusunda kutuplanır."
      ]
    }
  ],
  "lab": {
    "intro": "Önce tek bir eksenin etkisini ölç. Sonra aynı okuma biçimini dönen alanlara, yansımalara ve dalga plakalarına uygula.",
    "experiments": [
      {
        "title": "Dönen okun boyu",
        "predict": "Dairesel kutuplanmış ışıkta alanın yönü değişirken anlık enerji akışı da değişir mi?",
        "do": "01 numaralı deneyde <strong>Dairesel, δ = +90°</strong> düğmesine bas; sonra <strong>Dairesel, δ = −90°</strong> ve <strong>Yatay doğrusal</strong> düğmelerini dene.",
        "observe": "b/a = 1,0000, ψ 'tanımsız', ⟨S⟩ = 955,59 W/m² ve anlık |S| en çok ile en az aynı: 955,6. Dönme saat yönünün tersine, 'optikte sol, IEEE'de sağ el'. δ = −90° yönü çevirir; yatay doğrusalda b = 0,00 V/m ve dönme 'yok'.",
        "explain": "Dairesel ışıkta |E| hiç değişmez, yalnız döner; bu yüzden enerji akışı sabittir ve büyük eksen diye bir yön yoktur. Dönme yönünün adı iki gelenekte terstir; S₃'ün işareti ise tektir.",
        "id": "deney-dairesel-isigin-iki-adi"
      },
      {
        "title": "Araya bir eksen ekle",
        "predict": "Başlangıç ışığı kutuplanmamışsa çapraz iki eksenin arasına 45°’lik bir süzgeç ekleyince ilk şiddetin hangi payı geçer?",
        "do": "02 numaralı deneyde <strong>Çapraz polarizörler</strong>'e, sonra <strong>Araya 45° (varsayılan)</strong>'a bas. Ardından <strong>Polarizör sayısı N</strong> kaydırıcısını 1, 10 ve 100 yap.",
        "observe": "Çapraz durumda 0 foton geçer. Araya 45° konunca 12 314 / 100 000 = 0,1231 (kuram 0,1250 = 1/8, sapma −1,78σ). N = 10'da sayılan 0,7792, tam formül 0,7805; N = 100'de sayılan 0,9757, tam formül 0,9756. N = 1'de yaklaşım 0,0848 der, tam değer 0,0000.",
        "explain": "Polarize olmamış ışığın yarısı ilk süzgeçten geçer, sonra iki kez cos²45° = ½: toplam ⅛. Arada kalan süzgeç fotonun polarizasyonunu yeniden hazırlar. Sayım sapmaları √(T(1 − T)/N) mertebesindedir; tohumu değiştirmek sayıları oynatır ama σ ölçeğini değil.",
        "id": "deney-ucuncu-polarizor-surprizi"
      },
      {
        "title": "Kaybolan yansımayı ara",
        "predict": "Brewster açısında hangi bileşenin yansıması kaybolur, öteki bileşen ne olur?",
        "do": "03 numaralı deneyde <strong>Brewster açısına git</strong>'e bas. Sonra <strong>Cam → hava</strong>'yı seçip <strong>Kritik açının hemen üstü</strong>'ne bas.",
        "observe": "θᵢ = 56,6°: Rs / Rp kartı 15,53 % / 0,00 % gösterir (durum satırında Rp = 1,7 × 10⁻⁹), yansıyan ışığın polarizasyon derecesi 100,0 %. Cam → havada Brewster 33,396°, kritik açı 41,245°; 41,8°'de iki bileşen de tümüyle yansır, φs / φp = −15,0° / −33,7°.",
        "explain": "Brewster'de yansıyan ve kırılan ışınlar diktir ve p bileşenini yayacak dipoller tam yansıma doğrultusunda titreşir; dipol kendi ekseni boyunca ışımaz. Tam iç yansımada enerji kaybolmaz ama s ve p farklı faz kayması alır.",
        "id": "deney-brewster-acisinda-yok-olan-yansima"
      },
      {
        "title": "Geçişe bir gecikme kat",
        "predict": "Çeyrek dalga plakasını girişe paralel ve 45° konumlarında tuttuğunda alanın ucu hangi şekilleri çizer?",
        "do": "04 numaralı deneyde varsayılan durumu oku; sonra <strong>λ/4, 0°: değişmez</strong>, <strong>λ/2, 30°: 60° döndürür</strong> ve <strong>Şeker polarimetresi</strong> düğmelerine bas. Varsayılana dönüp <strong>Dalga boyu λ</strong>'yı 500 nm yap.",
        "observe": "Varsayılanda FDTD b/a = 0,9955 (Jones 1,0000), ölçülen faz farkı 90,26°. Eksen 0°'de ψ = 0,00° ve b/a = 0,0000. λ/2, 30°'de çıkış 60,00°, FDTD faz farkı 180,51°. 500 nm'de Γ = 106,2°, b/a FDTD 0,7467, Jones 0,7508. Şekerde ρ = 26,55°: analizör en çok 153,45°'de, yani −26,55°'de geçirir; düzlem kaynağa bakana göre saat yönünde dönmüştür.",
        "explain": "Eksen polarizasyona paralelse iki bileşenden biri yoktur, gecikme bir şey yapamaz. Δn sabitken Γ ∝ 1/λ olduğu için çeyrek dalga plakası tek bir renk içindir. FDTD'deki küçük fark ızgara dağılmasıdır (yaklaşık % 0,3). ρ hem c'ye hem L'ye doğrusal bağlıdır.",
        "id": "deney-ceyrek-dalga-yarim-dalga-ve-seker"
      }
    ]
  },
  "wow": [
    {
      "title": "Mavi gökyüzü de polarizedir",
      "body": "Mavi gökyüzü ışığı, havadaki moleküllerden saçılırken kısmen polarize olur; en güçlü polarizasyon Güneş'ten 90° uzaktaki bantta görülür. Saçılma yine enine dalganın bir sonucudur: dipol kendi titreşim ekseni boyunca ışımaz. Polarize güneş gözlüğünü takıp başını yana eğerek gökyüzünün bir bölümünün koyulaşıp açıldığını kendin görebilirsin."
    },
    {
      "title": "Fotoğrafçının sihirli süzgeci",
      "body": "Su yüzeyinden yaklaşık 53°'lik açıyla gelen yansıma neredeyse tümüyle yatay polarizedir. Fotoğrafçılar objektifin önündeki polarize süzgeci döndürerek bu yansımayı siler ve suyun altındaki taşları, balıkları görünür kılar. Aynı süzgeç camdaki yansımaları da Brewster açısına yakın bakıldığında söndürür."
    },
    {
      "title": "Bir şeker ölçeri olarak ışık",
      "body": "Sakaroz çözeltisi polarizasyon düzlemini derişimle orantılı döndürür: 0,20 g/mL'lik bir çözelti 2 dm'lik tüpte düzlemi yaklaşık 26,5° çevirir. Bu yüzden polarimetreler 19. yüzyılın ortasından beri şeker endüstrisinde ve laboratuvarlarda derişim ölçmek için kullanılıyor; tek gereken iki polarizör ve bir açı ölçeğidir."
    }
  ],
  "worked": {
    "title": "İki geçişin hesabı",
    "prompt": "İlk kutuplayıcıdan 80 birim yatay ışık çıktı. Önüne 30° ve 90° yönünde iki ideal süzgeç koydun. Kaç birim geçer?",
    "steps": [
      "İlk ek süzgeçte açı 30°. Şiddet payı cos² 30° = 3/4.",
      "80 birimden 60 birim kaldı. Artık alan 30° yönünde.",
      "Son süzgeçle fark 60°. Bu kez 60 birimin dörtte biri geçiyor."
    ],
    "result": "Sonuç 15 birim. Son açıyı yataydan ölçseydik ışığın ara süzgeçten çıkarken yön değiştirdiğini gözden kaçırırdık."
  },
  "misconceptions": [
    {
      "myth": "Polarizör ışığı bir tel ızgara gibi süzer; tellerin doğrultusunda titreşen ışık geçer.",
      "truth": "Tel ızgara polarizörde tam tersidir: alanın tellere paralel bileşeni tellerdeki elektronları sürer, emilir ya da yansır; geçen, tellere dik bileşendir. Polarizörün 'geçirme ekseni' bu yüzden tellere diktir. Polaroid levhada telin yerini hizalanmış uzun moleküller alır."
    },
    {
      "myth": "Polarizör sayısını artırmak geçen ışığı hep azaltır.",
      "truth": "İdeal polarizörlerle ters de olabilir. Çapraz iki polarizör hiç ışık geçirmez; araya 45°'lik bir üçüncüsü girince ⅛ geçer. Dönüşü N adıma bölmek geçişi cos²ᴺ(π/2N)'ye, N = 100'de 0,9756'ya çıkarır. Gerçek polarizörlerdeki emilim bu kazancı sınırlar."
    },
    {
      "myth": "Sol ve sağ dairesel polarizasyonun tek bir doğru tanımı vardır.",
      "truth": "İki gelenek var: optik kitapları kaynağa bakan gözlemciye göre ad verir, IEEE ise dalganın ilerleme yönüne bakan gözlemciye göre. Aynı ışık birinde sol, ötekinde sağ el adını alır. Karışıklığı önlemek için kullanılan geleneği ve S₃'ün tanımını açıkça yaz."
    },
    {
      "myth": "Tam iç yansımada ışık hiçbir değişikliğe uğramadan geri döner.",
      "truth": "Enerjinin tamamı geri döner (R = 1), ama s ve p bileşenleri farklı faz kayması alır. Cam → hava, 41,8°'de bu kaymalar −15,0° ve −33,7°'dir, aradaki fark 18,7°. Fark açıyla büyür ve bu camda yaklaşık 47,9° ile 55,2°'de 45°'ye ulaşır; Fresnel'in eşkenar dörtgen prizması böyle iki yansımayla 90° biriktirip doğrusal ışığı daireselleştirir."
    }
  ],
  "glossary": [
    {
      "term": "Polarizasyon",
      "definition": "Enine bir dalgada alanın titreştiği yönün ve bu yönün zamanla nasıl değiştiğinin tanımı: doğrusal, dairesel ya da eliptik."
    },
    {
      "term": "Stokes parametreleri",
      "definition": "S₀, S₁, S₂, S₃: şiddeti ve polarizasyon durumunu tanımlayan, polarizörlerle doğrudan ölçülebilen dört sayı."
    },
    {
      "term": "Poynting vektörü",
      "definition": "S = E × B/μ₀; elektromanyetik enerjinin birim alandan birim zamanda akışı. Periyot ortalaması şiddettir (W/m²)."
    },
    {
      "term": "Malus yasası",
      "definition": "Doğrusal polarize ışığın eksenle θ açısı yapan ideal polarizörden geçen payı cos²θ'dır."
    },
    {
      "term": "Brewster açısı",
      "definition": "tan θB = n₂/n₁ olan gelme açısı; burada p polarizasyonu hiç yansımaz ve yansıyan ışık tümüyle s polarizedir."
    },
    {
      "term": "Çift kırılma",
      "definition": "Bir kristalde polarizasyon doğrultusuna göre farklı kırılma indisi görülmesi; kalsitte çift görüntünün nedeni."
    },
    {
      "term": "Dalga plakası",
      "definition": "Hızlı ve yavaş eksenler arasında belirli bir gecikme Γ yaratan çift kırıcı levha; λ/4 dairesel üretir, λ/2 düzlemi döndürür."
    },
    {
      "term": "Optik aktiflik",
      "definition": "Şeker çözeltisi ya da kuvars gibi maddelerin doğrusal polarizasyon düzlemini yol boyunca döndürmesi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Fizik II</strong>'de Maxwell denklemlerinden dalga denklemi türetilir ve düzlem dalganın enine olduğu ∇·E = 0'dan çıkar. <strong>Elektromanyetik Teori</strong> derslerinde Fresnel denklemleri sınır koşullarından, tam bu sayfanın 03. sekmesinin çözdüğü 2×2 sistemden elde edilir; iletkenlerde karmaşık kırılma indisiyle metal yansıması, tam iç yansımada yüzeyde sönen (evanesan) dalga ve onun üzerine kurulan optik tünelleme gelir. <strong>Optik</strong> dersi Jones hesabının yanına kısmi polarize ışık için 4×4 Mueller matrislerini ve Poincaré küresinin geometrisini ekler.",
      "Polarizasyon kuantum fiziğinin de en sade kapısıdır: bir fotonun polarizasyonu iki durumlu bir sistemdir, yani bir <strong>kübit</strong>. Malus yasasının olasılık okuması Born kuralının ta kendisidir ve kuantum anahtar dağıtımı, Bell eşitsizliği deneyleri tam da polarize fotonlarla yapılır. Mühendislikte aynı matematik uydu antenlerinin dairesel polarizasyonunu, LCD ekranların piksellerini, gerilmeli plastiklerde fotoelastik gerilme ölçümünü ve fiber optikte polarizasyon kip dağılmasını anlatır."
    ],
    "topics": [
      "Elektromanyetik teori",
      "Fresnel denklemleri ve evanesan dalga",
      "Jones ve Mueller hesabı",
      "Poincaré küresi",
      "Kristal optiği",
      "Foton polarizasyonu ve kübit",
      "FDTD yöntemi"
    ]
  },
  "quiz": [
    {
      "question": "Elektrik alanın geçen kısmı ilk boyunun üçte biri. Şiddet hangi oranda geçer?",
      "options": [
        "1/3",
        "2/3",
        "1/9",
        "1/6"
      ],
      "answer": 2,
      "explanation": "Şiddet, alanın boyunun karesiyle orantılıdır. Üçte birin karesi dokuzda birdir."
    },
    {
      "question": "Işık camdan (n = 1,5) havaya çıkıyor. Hangisi doğrudur?",
      "options": [
        "Brewster açısı kritik açıdan küçüktür; arctan(1/1,5) ≈ 33,7°, arcsin(1/1,5) ≈ 41,8°",
        "Brewster açısı yoktur, çünkü ışık az yoğun ortama geçiyor",
        "Brewster açısı kritik açıya eşittir",
        "Kritik açının ötesinde p bileşeni geçer, s yansır"
      ],
      "answer": 0,
      "explanation": "tan θB = n₂/n₁ = 1/1,5 her zaman tanımlıdır ve 0 < x < 1 için arctan x < arcsin x olduğundan Brewster açısı hep kritik açıdan önce gelir. Sayfada Cam → hava: 33,396° ve 41,245°. Kritik açının ötesinde iki bileşen de tümüyle yansır."
    },
    {
      "question": "590 nm için tasarlanmış bir kuvars çeyrek dalga plakası (Γ = 90°) 400 nm mor ışıkla kullanılıyor. Δn sabit kabul edilirse gecikme kaç derece olur ve çıkış ne tür polarizasyondur?",
      "options": [
        "90°, dairesel",
        "Yaklaşık 133°, eliptik",
        "Yaklaşık 61°, eliptik",
        "180°, doğrusal"
      ],
      "answer": 1,
      "explanation": "Γ = 2πΔn·d/λ, yani 1/λ ile ölçeklenir: 90° · 590/400 ≈ 132,8°. Bu ne 90° ne 180° olduğu için çıkış eliptiktir. Gerçek kuvarsta Δn kısa dalga boyunda biraz büyür, gecikme bu yüzden daha da fazla olur. Dalga plakaları bu yüzden tek bir dalga boyu için satılır; sayfada λ kaydırıcısıyla Γ(λ) eğrisini izleyebilirsin."
    }
  ],
  "next": [
    {
      "href": "maxwell-denklemleri-ve-alanlar.html",
      "title": "Maxwell Denklemleri ve Alanlar: Akı, Dolaşım ve Işık",
      "why": "Enine dalganın kaynağı: dört denklemden dalga denklemi ve FDTD benzetimiyle ölçülen ışık hızı."
    },
    {
      "href": "optik-yansima-kirilma.html",
      "title": "Işığın Yansıması ve Kırılması: Snell, Fresnel ve Tam İç Yansıma",
      "why": "Aynı yüzeyin ışın düzeyindeki hikâyesi: Snell yasası, prizmada dispersiyon ve tam iç yansımayla çalışan optik fiber."
    },
    {
      "href": "kuantum-mekanigi.html",
      "title": "Kuantum Çift Yarık: Tek Tek Parçacıklarla Girişim",
      "why": "Malus'un foton okumasındaki olasılık başka bir deneyde: tek tek düşen parçacıklar ve yol bilgisinin saçağı silmesi."
    },
    {
      "href": "lazer-ve-uyarilmis-salim.html",
      "title": "Lazer ve Uyarılmış Salım: Einstein Katsayılarından Rezonatöre",
      "why": "Uyumlu ışığın kaynağı: Einstein katsayıları, nüfus terslenmesi, rezonatör eşiği ve kip kilitleme."
    }
  ],
  "sources": [
    {
      "title": "David Brewster · Işığın yansımayla polarizasyonu (1815)",
      "url": "https://makingscience.royalsociety.org/items/pt_9_9/paper-on-the-laws-which-regulate-the-polarisation-of-light-by-reflexion-from-transparent-bodies-by-david-brewster-in-a-letter-to-the-right-hon-sir-joseph-banks",
      "note": "Royal Society arşivindeki özgün belge. Saydam yüzeylerde tam polarizasyon açısına ilişkin ölçümler ve kırılma indisiyle ilişki (İngilizce)."
    },
    {
      "title": "Wikipedia · Polarization (waves)",
      "url": "https://en.wikipedia.org/wiki/Polarization_(waves)",
      "note": "Polarizasyon durumları, Jones vektörleri, polarizasyon derecesi, dönme yönünün uzlaşmaya bağlılığı ve Bartholin ile Malus'tan başlayan tarihçe (İngilizce)."
    },
    {
      "title": "Wikipedia · Brewster's angle",
      "url": "https://en.wikipedia.org/wiki/Brewster%27s_angle",
      "note": "Malus'un 1808 gözlemi, Brewster'in 1815 bulgusu, cam ve su için açılar, polarize gözlükler ve fotoğraf süzgeçleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Fresnel equations",
      "url": "https://en.wikipedia.org/wiki/Fresnel_equations",
      "note": "s ve p yansıma ve geçirme katsayılarının sınır koşullarından türetilişi, işaret uzlaşmaları, tam iç yansıma ve Fresnel'in 1821 ile Ocak 1823 çalışmaları (İngilizce)."
    },
    {
      "title": "Wikipedia · Optical rotation",
      "url": "https://en.wikipedia.org/wiki/Optical_rotation",
      "note": "Arago'nun 1811 kuvars ve Biot'nun sıvı gözlemleri, özgül dönme ve şeker polarimetrisi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir süzgeç daha eklemek ışığı artırabilir mi?",
    "intro": "Bir fotoğraf makinesinin önünde iki kutuplayıcı var. İlkinden geçen ışık yatay doğrultuda titreşiyor. İkincisini döndürdükçe görüntü kararıyor. Ekran tam karardığında araya başka bir kutuplayıcı yerleştireceğiz.",
    "lens": "Sarı okun ucunu mavi çizgiye kadar izle. Sağdaki parlaklık göstergesini ok uzunluğuyla karşılaştır.",
    "practice": "Bir ekseni araya koy",
    "takeaway": "Her süzgeçten sonra gelen ışığın yönünü yeniden belirle. İki komşu eksen arasındaki açıyı kullan. Ara süzgeç bir miktar ışığı elerken kalan alanın yönünü değiştirir."
  },
  "moments": {
    "90°": {
      "at": 500,
      "question": "Yolun yarısında eksen kaç derece döndü, şiddetin ne kadarı kaldı?",
      "description": "Eksen 45° döndü. Alanın yaklaşık %71’i geçerken şiddetin yarısı kaldı."
    },
    "45°": {
      "at": 500,
      "question": "Bu denemenin yarısında ok ilk boyuna mı, yarı boyuna mı daha yakın?",
      "description": "Açı henüz 22,5°. İzdüşüm ilk boyun yaklaşık %92’si, geçen şiddet yaklaşık %85’i."
    }
  }
};
