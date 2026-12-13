window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["epistemoloji"] = {
  slug: "epistemoloji",
  predict: "Seçtiğin nesneye bakarak kuzgunların rengi hakkında ne kadar bilgi edineceksin?",
  transfer: {
    prompt: "İstasyondaki ekran dünden beri aynı saati gösteriyor. Tam o saatte ekrana bakıp doğru zamanı söylüyorsun. Saati bildiğini söyleyebilir misin?",
    answer: "İnancın doğru ve normalde güvenilir saydığın bir göstergeye dayanıyor. Oysa bir dakika sonra aynı yöntem seni yanıltacaktı. Doğru sonuca tesadüfen ulaşmış olman, bilginin hangi koşulları gerektirdiğini tartışmaya açar."
  },
  title: "Epistemoloji: Bilmek, Şans ve Şüphe",
  field: "Felsefe ve Mantık",
  level: "Lise–Lisans",
  minutes: 45,
  tagline:
    "Doğru ve gerekçeli bir inanç bile bilgi olmayabilir. Gettier vakalarını yargıla, şüphecinin üç öncülünden birini bırak, gerekçe zincirini kur, beyaz ayakkabının kuzgunlar hakkında ne söylediğini Bayes kuralıyla ölç.",
  hook:
    "Salondaki saat üçü gösteriyor, sen de “saat üç” diyorsun ve gerçekten saat üç. Ama saat on iki saat önce durmuştu. İnancın doğru, gerekçen de yıllardır doğru çalışan bir saate bakmak; yine de çoğu insan burada bir şey bildiğini söylemez. Eksik olan ne?",
  bigIdea:
    "Bilgi, doğru bir inançla iyi bir gerekçenin toplamından fazlası gibi görünür: inanç <strong>şans eseri</strong> doğruysa bilgi sayılmaz; ama bu şansı dışarıda tutan koşulun ne olduğu, tıpkı şüpheciye ve tümevarıma verilecek yanıt gibi, bugün de yarışan okullar arasında açık bir sorudur.",
  story: [
    "Bilginin “gerekçeli doğru inanç” olduğu düşüncesi çoğu kez Platon'a, özellikle <em>Theaetetus</em>'a dayandırılır: orada Sokrates doğru sanının tek başına bilgi olmadığını gösterir. Ancak diyalog bu tanımı da sonunda reddeder ve Stanford Felsefe Ansiklopedisi'nin yazarları, bu “geleneksel” çözümlemenin bir zamanlar yaygın biçimde kabul gördüğünü söylemenin biraz “işe yarar bir kurgu” olduğunu not eder. Tanımın açık bir biçimde yazılıp hedef tahtasına konması büyük ölçüde 20. yüzyılın işidir.",
    "Hedefi vuran yazı 1963'te <em>Analysis</em> dergisinin 121–123. sayfalarında çıktı: Edmund Gettier'nin “Is Justified True Belief Knowledge?” başlıklı, üç sayfalık makalesi. İki vakası da aynı kalıbı izler: kişi gerekçeli ama yanlış bir inançtan geçerli bir çıkarımla doğru bir sonuca varır; sonuç doğrudur, ama doğruluğu şansa bağlıdır. Ardından gelen yanıt dalgası bugün de dinmedi: Goldman nedensel bir koşul önerdi (1967), Lehrer ve Paxson bozulamazlığı (1969); Carl Ginet'nin tasarlayıp Goldman'ın 1976'da yayımladığı sahte ambarlar vakası çıkarım içermeyen bir Gettier vakası verdi; Nozick duyarlılığı (1981), Sosa güvenliği (1999) savundu. Linda Zagzebski 1994'te bu yamaların hiçbirinin tutamayacağını öne süren bir tarif yayımladı, Timothy Williamson ise 2000'de çözümleme projesini bırakıp bilgiyi temel kavram saymayı önerdi.",
    "Şüphe daha eski bir misafirdir. Descartes <em>Meditasyonlar</em>'da (1641) düş görmediğinden ve onu aldatan bir kötü cin olmadığından nasıl emin olabileceğini sordu; Hilary Putnam 1981'de bu kaygının çağdaş biçimine, kavanozdaki beyne, anlam kuramından bir yanıt verdi. G. E. Moore 1939'da ellerini göstererek dış dünyanın varlığını “kanıtladı”; Fred Dretske 1970'te hayvanat bahçesindeki zebrayla, bildiğimizin sonuçlarını her zaman bilmediğimizi savundu. Tümevarımın sorunu ise Descartes'tan yaklaşık bir asır sonra biçimlendi: David Hume 1739'da <em>Treatise</em>'te, 1748'de <em>Enquiry</em>'de gözlenmişten gözlenmemişe geçişin neyle gerekçelendiğini sordu. Carl Hempel kuzgun paradoksunu en bilinen biçimiyle 1945'te yazdı; Nelson Goodman 1955'te <em>Fact, Fiction, and Forecast</em>'ta hem bu paradoksun vaat ettiği “ev içi kuşbilimi”ne takıldı hem de yeşmavi bilmecesini ortaya attı. Bu sayfa hiçbirine son sözü söylemez; yarışan yanıtları aynı vakalar üzerinde yan yana koyar.",
  ],
  core: [
    {
      heading: "Üç koşul ve Gettier'nin şansı",
      body:
        "Üçlü çözümlemeye göre S kişisi p'yi ancak ve ancak p doğruysa, S p'ye inanıyorsa ve bu inanç gerekçeliyse bilir. Gerekçe koşulu şanslı tahmini dışarıda bırakır: zarın altı geleceğine nedensiz inanan biri haklı çıksa da bilmez. Gettier'nin gösterdiği, gerekçenin şansı tümüyle dışarıda bırakmadığıdır. Smith, işi Jones'un alacağına dair sağlam kanıtından ve Jones'un cebindeki on parayı saymasından “İşi alacak kişinin cebinde on para var” sonucunu çıkarır; işi Smith alır ve onun cebinde de, kendisi bilmeden, on para vardır. Üç koşul da sağlanır, bilgi yine yok gibidir. Sorun tek bir vakaya özgü değil, bir kalıptır: gerekçeli ama yanlış bir inanç, sonra onu şans eseri doğru yapan bir dünya.",
      formula: "S p'yi bilir ⇔ p doğru ∧ S p'ye inanır ∧ S'nin inancı gerekçeli",
      formulaNote: "Gettier vakaları sağ tarafın sağlandığı, sol tarafın ise sezgiye göre sağlanmadığı durumlardır; tanımın “yeterlilik” yönü çöker.",
    },
    {
      heading: "Dördüncü koşul arayışı: dayanaktan güvenliğe",
      body:
        "Yanıtlar iki aileye ayrılır. Birinci aile gerekçeyi sıkılaştırır: inanç yanlış bir dayanaktan çıkarılmamalı (Lehrer 1965'te bunun “yanlış çekirdek kanıt yok” biçimini önerdi) ya da kişinin bilmediği hiçbir doğru gerekçeyi bozmamalı (Lehrer ve Paxson 1969). İkinci aile gerekçeyi kişiyle dünya arasındaki bir bağla değiştirir: olgu inanca nedensel olarak yol açmalı (Goldman 1967), inanç bu ortamda güvenilir bir süreçten çıkmalı (Goldman 1979, 1986) ya da karşı olgusal bir koşulu sağlamalı. <strong>Duyarlılık</strong> (Nozick 1981): p yanlış olsaydı S p'ye inanmazdı. <strong>Güvenlik</strong> (Sosa 1999): yakın olasılıklarda da S p'ye inanıyorsa p doğrudur. İki koşul çoğu vakada aynı sonucu verir; ama “kavanozdaki bir beyin değilim” inancında ayrılırlar: kavanoz beyni olsaydın da aynı şeye inanırdın (duyarsız), oysa kavanozda olduğun dünyalar yakın olasılıklar değildir (güvenli). Zagzebski'ye (1994) göre doğruluktan bağımsız her ek koşul aynı tarifle yeniden Gettier'lenebilir; Williamson (2000) güvenliği bilginin bir özelliği sayar, ama bir tanımın parçası saymaz.",
      formula: "duyarlılık: ¬p □→ ¬İnanç(p) · güvenlik: İnanç(p) □→ p (yakın olasılıklarda)",
      formulaNote: "□→ karşı olgusal koşul: “öyle olsaydı, böyle olurdu”. İki koşulun aynı vakada ayrılması, şüpheciye verilecek yanıtı da belirler.",
    },
    {
      heading: "Şüpheci argüman: hangi öncül gidecek?",
      body:
        "Üç önerme tek tek akla yatkındır: (A) Elim olduğunu biliyorum. (B) Elim olduğunu biliyorsam, kavanozdaki bir beyin olmadığımı da biliyorumdur (<strong>kapanış ilkesi</strong>). (C) Kavanozdaki bir beyin olmadığımı bilmiyorum. Ama üçü birden doğru olamaz: A ile B'den “beyin olmadığımı biliyorum” çıkar, C bunu yadsır. Her okul bir öncülü bırakır. Şüpheci A'yı bırakır (modus tollens). Moore C'yi bırakır: elinin olduğuna şüphecinin öncüllerinden daha emin olmakta haklıdır; aynı kapanışla modus ponens yapar. Dretske ve Nozick B'yi bırakır; bedeli “bildiğinden açıkça çıkanı bilirsin” ilkesidir. Bağlamcılar (Stine, Cohen, DeRose, Lewis) “biliyor” sözcüğünün ölçütünün konuşmayla değiştiğini, her bağlamda yalnız birinin yanlış olduğunu söyler. Pyrrhoncu ise üçünde de yargıyı askıya alır. Mantık yalnız üçünün birlikte tutulamayacağını gösterir; hangisinin gideceğine karar vermez.",
      formula: "B(A) → B(K), ¬B(K) ⊢ ¬B(A) · B(A) → B(K), B(A) ⊢ B(K)",
      formulaNote: "B(·) “biliyorum”, K “kavanozdaki bir beyin değilim”. Şüpheci ile Moore aynı koşulu kullanır, yalnız ters yönde.",
    },
    {
      heading: "Gerekçe nerede durur?",
      body:
        "Bir inancı başka bir inançla gerekçelendirirsin; onun da gerekçesi gerekir. Sextus Empiricus'un aktardığı, Diogenes Laertius'un Agrippa'ya bağladığı kiplerden üçü bir çıkmaz kurar: zincir ya gerekçesiz bir varsayımda durur, ya kendine döner, ya da hiç bitmez. Hans Albert 1968'de buna Münchhausen üçlemesi dedi: saçından çekerek kendini bataklıktan çıkaran baron. Her kolun bir savunucusu vardır. <strong>Temelcilik</strong> zinciri algı ya da deneyim gibi başka bir inanca dayanmayan bir gerekçede durdurur; <strong>bağdaşımcılık</strong> gerekçeyi tek tek zincirlerde değil, birbirini destekleyen inançların bütününde arar; <strong>sonsuzculuk</strong> (Klein 1998) bitmeyen bir dizinin kısır olmadığını savunur. Ayrı bir eksende <strong>içselci</strong> gerekçeyi kişinin zihnine erişebildiği şeylere bağlar, <strong>dışsalcı</strong> sürecin gerçekten güvenilir olmasını arar. BonJour'un durugörü sahibi Norman'ı (1980) içselcinin, kötü cinin kandırdığı ikizimiz (Lehrer ve Cohen 1983) dışsalcının en zor vakasıdır.",
      formula: "zincir: dur (varsayım ya da deneyim) · dön (döngü) · sür (sonsuz gerileme)",
      formulaNote: "Sayfadaki zincir kurucu her inanca tek bir dayanak verir; bağdaşımcılığın bütüncül okuması bu doğrusal modelin dışında kalır.",
    },
    {
      heading: "Tümevarım, kuzgunlar ve yeşmavi: Bayes ne çözer?",
      body:
        "Hume'a göre geleceğin geçmişe benzeyeceğini ne tanıtlama gösterebilir (tersi çelişki içermez) ne de deneyim (o da aynı varsayıma dayanır). Bayesçi, sorunu bir güncelleme kuralına çevirir: kanıt, hipotezin oranını <strong>Bayes çarpanıyla</strong> çarpar. Hempel'in kuzgun paradoksu burada ölçülebilir hâle gelir. “Bütün kuzgunlar siyah” ile “siyah olmayan her şey kuzgun değil” eşdeğerdir; öyleyse beyaz bir ayakkabı da hipotezi desteklemelidir. Bayesçi yanıt: destekler, ama dünyada kuzgun olmayan şeyler çok olduğu için çok az. Ne kadar az olduğu sayılara ve örneğin nasıl seçildiğine bağlıdır; Good 1967'de bir siyah kuzgunun bile hipotezin aleyhine olabileceği bir dünya kurdu. Goodman'ın yeşmavisi ise Bayes'in sınırını gösterir: t anından önce gözlenen her yeşil zümrüt, iki hipotezde de olasılığı 1 olan bir gözlemdir, çarpan tam 1'dir ve seçimi yalnız önsel yapar. İlk kez Zahar'ın (1973) dile getirip Glymour'un (1980) ünlü kıldığı eski kanıt sorunu da aynı yere dokunur: zaten bilinen bir kanıtın olasılığı 1'dir, koşullama hiçbir şeyi değiştirmez; oysa Merkür'ün günberi kayması genel göreliliğin lehine güçlü kanıt sayıldı.",
      formula: "P(H | e) / P(¬H | e) = [P(e | H) / P(e | ¬H)] · P(H) / P(¬H)",
      formulaNote: "Köşeli parantez Bayes çarpanıdır: 1'den büyükse e H'yi destekler, 1'e eşitse (yeşmavi, eski kanıt) hiçbir şey söylemez.",
    },
  ],
  lab: {
    intro:
      "<a href='#taniklik-atolyesi'>İki tanık, kaç kaynak?</a> Aynı haberi veren iki arkadaşın sözüne hangi koşulda güveneceğini yaz. Sonra gerekçeni mesajların nasıl ortaya çıkmış olabileceğini anlatan iki vakayla karşılaştır. Diğer deneyler beş sekmede toplanıyor. <strong>01 · Bilgi nedir? Gettier</strong> dokuz vakayı <strong>Biliyor</strong>, <strong>Bilmiyor</strong> ya da <strong>Kararsızım</strong> diye yargılatır ve yargılarını yedi çözümlemenin tablosuyla karşılaştırır. <strong>02 · Şüphecilik</strong> üç önermeye tutum seçtirip dört satırlık bir doğruluk tablosuyla tutarlılığı denetler. <strong>03 · Gerekçenin yapısı</strong> altı inancın dayanaklarını seçtirir ve zincirin üçlemenin hangi koluna düştüğünü söyler. <strong>04 · Tümevarım ve Bayes</strong> iki kuzgun dünyası üzerinde kesin Bayes çarpanlarını, iki kişinin sonsallarını ve bir grafiği gösterir; yanında yeşmavi ve eski kanıt hesapları vardır. <strong>05 · Tanıklık ve anlaşmazlık</strong> altı tanıklık vakasını dört görüşle, akran anlaşmazlığını tek ağırlıklı bir öğretim modeliyle sınar. Vakalardaki “güvenilir”, “güvenli” gibi özellik atamaları sayfanın seçtiği yorumlardır; “yaygın sezgi” sütunu da bir ölçüm değil, literatürde en sık bildirilen yargıdır.",
    experiments: [
      {
        title: "Sezgilerine en çok hangi çözümleme uyuyor?",
        predict: "Gettier I vakasında “Biliyor” dersen kaç çözümleme seninle aynı yerde durur? İlk sekiz vakayı yaygın sezgiyle yargılarsan hangi çözümleme ya da çözümlemeler sekizde sekiz uyar?",
        do: "01 sekmesinde varsayılan vaka <strong>4. Gettier I: on madeni para</strong>; <strong>Biliyor</strong>'a bas. Sonra vakaları sırayla açıp 1. vakaya <strong>Biliyor</strong>, 2–8'e <strong>Bilmiyor</strong> de. Son olarak <strong>Sınanacak çözümleme</strong> menüsünden “Yanlış dayanak yok”, “Nedensel kuram” ve “Güvenilircilik”i seç.",
        observe: "Tek yargıdan sonra GDİ ile uyumun 1 / 1, yaygın sezgiyle uyumun 0 / 1; tabloda beş hücre kırmızı, yalnız GDİ ve Güvenilir seninle aynı. Sekiz yargıdan sonra yaygın sezgiyle uyum 8 / 8, GDİ ile 3 / 8, en uygun çözümleme “Duyarlı, Güvenli · 8 / 8”. Zagzebski kutusu yanlış dayanak için 6 ve 8'i (sahte ambar, piyango), nedensel kuram için yalnız 6'yı, güvenilircilik için 4, 5, 7 ve 8'i sayar.",
        explain: "Her çözümleme Gettier'nin şansını başka bir yerden yakalar ve başka bir vakada kaçırır: yanlış dayanak koşulu çıkarım içermeyen ambarı, nedensel koşul çıkarımı olmayan ama doğru olarak algılanan ambarı göremez. Duyarlılık ve güvenliğin burada hiç ayrılmaması onların doğru olduğunu göstermez; sayfa da bunu söyler. 9. vakayı aç: duyarlılık “değil”, güvenlik “bilgi” der ve iki koşul ilk kez ayrılır.",
      },
      {
        title: "Şüphecinin üçlüsünü tutarlı kılmak",
        predict: "A, B ve C'nin üçünü de kabul ettiğinde doğruluk tablosunun kaç satırı uygun olur? Bir öncülü reddedince kaç?",
        do: "02 sekmesinde varsayılanı oku (üçü de “Kabul ediyorum”). Sonra sırayla <strong>Şüpheci</strong>, <strong>Moore</strong>, <strong>Kapanışı reddet</strong> ve <strong>Pyrrhoncu askı</strong> hazırlarına bas. Ardından <strong>Bağlamcı okuma</strong> menüsünü iki bağlam arasında değiştir.",
        observe: "Varsayılanda “Hayır · 0 / 4 satır” ve en yakın konum “Yok: tutarsız”. Şüpheci, Moore ve kapanış hazırlarının her biri “Evet · 1 / 4 satır uygun” verir; uygun satır (A, K) sırasıyla (Y, Y), (D, D) ve (D, Y). Pyrrhoncu askıda dört satırın dördü uygundur. Gündelik bağlamda A doğru, C yanlış; şüpheci bağlamda A yanlış, C doğru; B ikisinde de doğru.",
        explain: "Üç önerme mantıkça birlikte tutulamaz; her okul tutarlılığı başka bir öncülü feda ederek kurar ve tablo hangisinin daha akla yatkın olduğunu söylemez. Bağlamcı ikisini birden kurtarmaya çalışır: kapanış her bağlamda korunur, değişen “bilmek”in ölçütüdür. Eleştirmenlere göre bu bilgi hakkında değil, “bilmek” sözcüğü hakkında bir sonuçtur.",
      },
      {
        title: "Zincir nerede biter?",
        predict: "Hedef inanç “Yarın sabah güneş doğacak.” Dayanaklar bir yerde döngüye girerse zincirin uzunluğu ne olur? “Doğa düzenli işler.” inancını gerekçesiz bırakırsan hangi okul bu yapıyı savunur?",
        do: "03 sekmesinde dört hazırı sırayla dene: <strong>Temelci</strong>, <strong>Döngülü</strong>, <strong>Sonsuzcu</strong>, <strong>Gerekçesiz durma</strong>. Her birinde <strong>Üçlemenin kolu</strong>, <strong>Bu yapıyı savunan okul</strong>, <strong>Zincirdeki inanç</strong> ve <strong>Altı inancın dökümü</strong> kutularını oku.",
        observe: "Temelci: Durma · Temelcilik · 3 · “durma 6, döngü 0, sonsuz 0”. Döngülü: Döngü · Bağdaşımcılık (bütüncül okunursa) · “5 (döngüde 3)”, zincir “yeniden 2. inanç”ta kapanır; dökümde altı inancın altısı da döngüye düşer. Sonsuzcu: Sonsuz gerileme · Sonsuzculuk (Klein) · 2 · “durma 3, döngü 0, sonsuz 3”. Gerekçesiz durma: Durma · “Yok: keyfî durma (dogmatizm)”.",
        explain: "Aynı kol iki ayrı okula gidebilir: deneyimde duran zincir temelcinin, gerekçesiz kabulde duran zincir hiçbir okulun değildir; Agrippa'nın “varsayım” kipidir. Döngünün kısır görünmesi doğrusal okumadandır; bağdaşımcı gerekçeyi ağın bütününe bağlar ve bu modelin dışında kalır. Aynı sekmenin altındaki Norman ve kötü cin vakalarında kendi yargını ver: içselci ile güvenilircinin tam ters yanıt verdiğini görürsün.",
      },
      {
        title: "Kaç beyaz ayakkabı bir siyah kuzguna bedel?",
        predict: "Bir milyon nesneli dünyada bir siyah kuzgun H'yi beyaz bir ayakkabıdan kaç kat güçlü destekler? İki kişi çok farklı önsellerle (0,50 ve 0,05) başlarsa, aynı 20 siyah kuzgunu görünce birbirlerine yaklaşırlar mı?",
        do: "04 sekmesinde varsayılan düzen <strong>Bir milyon nesne (Good 1960 tarzı)</strong>. <strong>Bir siyah kuzgunun desteğine eşit ayakkabı sayısı</strong> kutusunu oku, <strong>+ Siyah kuzgun</strong> ve <strong>+ Beyaz ayakkabı</strong>'ya bas. Sonra <strong>Hazır düzen</strong>'den <strong>Good'un 1967 karşı örneği</strong>'ni seçip bir siyah kuzgun ekle. En sonda <strong>Küçük dünya: 20 nesne</strong> ile <strong>Rastgele bir kuzgun seçip rengine bak</strong> yolunu seç ve <strong>H dünyasından 20 örnek</strong>'e bas; aynısını bir milyon nesneli düzende yap.",
        observe: "Eşdeğer ayakkabı sayısı 9950. Siyah kuzgunun çarpanı 1,0101, beyaz ayakkabınınki 1 + 1,01 × 10⁻⁶; bir kuzgundan sonra 1. kişinin sonsalı 0,5025. Good'un dünyasında siyah kuzgunun çarpanı 0,1001: sonsal 0,0910'a düşer ve durum satırı bunun H'nin aleyhine kanıt olduğunu söyler. Satır, renksiz “bir milyon kuş”u siyah olmayan hücreye koyma varsayımını da yazar. Kuzgun yoluyla ayakkabı düğmesi devre dışıdır. Küçük dünyada 20 siyah kuzgundan sonra sonsallar 0,9997 ve 0,9943 (aradaki fark 0,0054); bir milyon nesneli dünyada aynı 20 kuzgun yalnız 0,5501 ve 0,0605 verir.",
        explain: "Ayakkabı hipotezi gerçekten destekler, çünkü H dünyasında siyah olmayan nesnelerin hepsi kuzgun dışıdır; ama bir milyon nesnenin içinde tek bir beyaz kuzgunun yarattığı fark milyonda bir mertebesindedir. Kuzgun aramak ayakkabı saymaktan bu yüzden binlerce kat verimlidir. Good'un örneği, olumlu bir örneğin her zaman desteklediğini söyleyen Nicod ölçütünü çürütür: destek arka plan bilgisine bağlıdır. Görüş birleşmesi de kendiliğinden değildir; kanıt güçlüyse önseller çabuk unutulur, zayıfsa uzun süre ayrı kalır.",
      },
    ],
  },
  wow: [
    {
      title: "Gettier'den on iki asır önce",
      body:
        "Budist filozof Dharmottara, yaklaşık 770 yılında Dharmakirti üzerine yazdığı bir şerhte Gettier vakalarına çok benzeyen örnekler verdi: sıcak bir günde serabı su sanıp oraya yürüyen ve aynı yerde, bir kayanın altında gerçekten su bulan yolcu; ya da etin kokusuna toplanmış, uzaktan duman gibi görünen bir böcek bulutuna bakıp ateş olduğuna hükmeden ve ateşi gerçekten orada bulan biri. İnanç doğru, ama onu doğru kılan şey inancın dayandığı şey değil.",
    },
    {
      title: "Bayes'in denemesi Hume'a bir yanıt olabilir",
      body:
        "Thomas Bayes 1761'de öldü; olasılık üzerine temel denemesini dostu Richard Price 1763'te Kraliyet Derneği'ne sundu ve metin 1764'te yayımlandı. Stanford Felsefe Ansiklopedisi'ne göre deneme, Hume'un tümevarıma meydan okuyan 1748 tarihli <em>Enquiry</em>'sine bir yanıt olarak yazılmış olabilir. Bugün tümevarım sorununa en çok başvurulan biçimsel aracın kökü, belki de doğrudan o meydan okumadır.",
    },
    {
      title: "Bir siyah kuzgun, kuzgunların siyahlığına karşı",
      body:
        "I. J. Good 1967'de, “The White Shoe is a Red Herring” başlıklı kısa notunda iki dünya kurdu: birinde yüz siyah kuzgun ve bir milyon başka kuş, öbüründe bin siyah kuzgun, bir beyaz kuzgun ve yine bir milyon başka kuş. Rastgele çekilen bir siyah kuzgun ikinci dünyada on kat daha olasıdır; yani “bütün kuzgunlar siyah” hipotezinin aleyhine kanıttır. Sayfada bu düzende çarpan 0,1001'dir. Good başka kuşların rengini söylemediği için sayfa onları siyah olmayan hücreye koyar; kuzgunun çarpanı bu seçimden etkilenmez.",
    },
  ],
  worked: {
    title: "Yirmi nesnelik dünyada bir kuzgun, bir ayakkabı",
    prompt:
      "İki dünyadan biri gerçek. H dünyasında 3 siyah kuzgun, 0 siyah olmayan kuzgun, 5 siyah ama kuzgun olmayan nesne ve 12 beyaz ayakkabı var; değil-H dünyasında sırasıyla 2, 1, 6 ve 11 (ikisinde de 20 nesne). Rastgele, geri koyarak iki nesne çekiyorsun: önce bir siyah kuzgun, sonra bir beyaz ayakkabı. Önseli 0,50 olan biri ile 0,05 olan biri için P(H | kanıt)'ı bul ve bir siyah kuzgunun kaç ayakkabıya bedel olduğunu hesapla.",
    steps: [
      "Olabilirlikleri yaz. Siyah kuzgun: P(e | H) = 3/20, P(e | ¬H) = 2/20; Bayes çarpanı 3/2 = 1,5. Beyaz ayakkabı: 12/20 ve 11/20; çarpan 12/11 ≈ 1,0909. Gözlemler bağımsız olduğu için çarpanlar çarpılır: 1,5 × 12/11 = 18/11 ≈ 1,636.",
      "Oranla güncelle. Önsel 0,50 için önsel oran 1, sonsal oran 18/11; olasılığa çevir: P = 18/(18 + 11) = 18/29 ≈ 0,6207. Önsel 0,05 için önsel oran 1/19, sonsal oran 18/209; P = 18/227 ≈ 0,0793. Aynı kanıt ikisini de aynı oranda (1,636 kat) yukarı taşır, ama yaklaştırmaz: biri 0,62'de, öbürü 0,08'de kalır.",
      "Eşdeğer ayakkabı sayısını bul. Destek logaritmik olarak toplanır: n ayakkabı bir kuzguna denk ise (12/11)ⁿ = 1,5, yani n = ln 1,5 / ln(12/11) = 0,4055 / 0,0870 ≈ 4,66.",
      "Bir siyah ama kuzgun olmayan nesne (SN) çekseydin: 5/20 ile 6/20, çarpan 5/6 ≈ 0,8333 < 1. Hipotezle “ilgisiz” görünen bir gözlem bile, nesne sayılarına göre, onun aleyhine konuşabilir.",
      "Sayfada dene: 04 sekmesinde <strong>Küçük dünya: 20 nesne</strong>'yi seç, <strong>+ Siyah kuzgun</strong> ve <strong>+ Beyaz ayakkabı</strong>'ya bas. İki sonsal 0,6207 ve 0,0793, toplam çarpan (log₁₀) +0,214, eşdeğer ayakkabı sayısı 4,66 görünür. Varsayılan bir milyon nesneli dünyaya dönünce aynı sayı 9950 olur.",
    ],
    result:
      "Bu iki küçük dünyada aynı gözlemler, %50 önseli yaklaşık %62,07’ye, %5 önseli %7,93’e taşır. Siyah kuzgunun kanıt ağırlığı yaklaşık 4,66 beyaz ayakkabınınkine eşittir. Bu eşdeğerlik evrensel bir sayı değildir. Ayakkabının iki dünyada ne kadar sık görüldüğü değişince oran da değişir.",
  },
  misconceptions: [
    {
      myth: "Doğru ve gerekçeli bir inanç zaten bilgidir.",
      truth:
        "Gettier'nin iki vakası ve Bertrand Russell'ın anlattığı durmuş saat tam bunun karşı örnekleridir; sahte ambarlar da çoğu kişiye göre öyledir: üç koşul sağlanır, inanç ise şans eseri doğrudur. Hangi ek koşulun bunu düzelteceği tartışmalıdır; Zagzebski'ye göre doğruluktan bağımsız hiçbir ek koşul düzeltemez.",
    },
    {
      myth: "Şüpheciyi çürütemiyorsak hiçbir şey bilmiyoruz demektir.",
      truth:
        "Şüpheci argüman geçerlidir, ama sonucu yalnız öncülleri kadar güçlüdür. Moore, Dretske ve bağlamcılar öncüllerden birini bırakmak için ayrı ayrı gerekçe verir; şüpheci de kendi öncüllerinin daha akla yatkın olduğunu savunur. 02 sekmesindeki tablo yalnız üçünün birlikte tutulamayacağını gösterir, hangisinin gideceğini değil.",
    },
    {
      myth: "Beyaz bir ayakkabı “bütün kuzgunlar siyah” hipotezi için hiçbir şey söylemez.",
      truth:
        "Bayesçi hesapta söyler, ama çok az: bir milyon nesneli dünyada çarpanı 1 + 1,01 × 10⁻⁶'dır ve bir siyah kuzgunun desteği için 9950 tane gerekir. Desteğin büyüklüğü örneğin nasıl seçildiğine de bağlıdır; rastgele kuzgun seçerken ayakkabı hiç gözlenemez.",
    },
    {
      myth: "Akranınla anlaşamıyorsan uzlaşmak, iki cevabın ortasını söylemektir.",
      truth:
        "Christensen'in restoran hesabında sen 43, arkadaşın 45 dolar buluyor; eşit ağırlık görüşü “44 dolar” demez. Uzlaşma, iki yanıta duyduğun güvenle ilgilidir: “kişi başı 43 dolar” önermesine 0,90 ile başladıysan ve akranın 0,10 diyorsa, eşit ağırlıkta güvenin 0,50'ye iner.",
    },
  ],
  glossary: [
    { term: "Gerekçe", definition: "Bir inancı rastgele ya da keyfî olmaktan çıkarıp akla yatkın kılan dayanak: kanıt, algı, güvenilir bir süreç." },
    { term: "Gettier vakası", definition: "Gerekçeli ve doğru olduğu hâlde, doğruluğu şansa bağlı olduğu için sezgiye göre bilgi sayılmayan inanç vakası." },
    { term: "Kapanış ilkesi", definition: "p'yi biliyorsan ve p'nin q'yu gerektirdiğini görüp q'yu çıkarıyorsan q'yu da bildiğin ilkesi." },
    { term: "Duyarlılık", definition: "p yanlış olsaydı kişinin p'ye inanmayacak olması (Nozick 1981)." },
    { term: "Güvenlik", definition: "Kişinin p'ye inandığı yakın olasılıkların hepsinde p'nin de doğru olması (Sosa 1999)." },
    { term: "Bozucu", definition: "Kişinin bildiği ya da bilmediği, öğrenilince gerekçeyi çökerten bir doğru önerme." },
    { term: "Bayes çarpanı", definition: "Kanıtın iki hipotez altındaki olasılıklarının oranı, P(e | H) / P(e | ¬H); önsel oranı sonsal orana çeviren katsayı." },
    { term: "Epistemik akran", definition: "Bir konuda aynı kanıta sahip ve senin kadar yetkin sayılan kişi." },
  ],
  bridge: {
    heading: "Üniversiteye köprü",
    body: [
      "Felsefe bölümlerinde bu sayfanın konuları <strong>Bilgi Felsefesi (Epistemoloji)</strong> dersinin omurgasıdır; okuma listesi tam da burada adı geçen yazılardır: Gettier'nin üç sayfası, Goldman'ın güvenilircilik makaleleri, Nozick'in <em>Philosophical Explanations</em>'ı, Williamson'ın <em>Knowledge and Its Limits</em>'i. 02 sekmesindeki doğruluk tablosu <strong>Mantık</strong> dersinin, duyarlılık ve güvenlikteki “olsaydı” koşulları ise <strong>Kip Mantığı</strong>'ndaki olası dünyalar anlambiliminin konusudur. Aynı sorular <strong>Bilim Felsefesi</strong>'nde onay kuramı olarak döner: Hempel'in koşulları, Goodman'ın yansıtılabilirliği, Bayesçi onay ve eski kanıt.",
      "Biçimsel epistemoloji, bu tartışmaları olasılık ve karar kuramının diliyle sürdürür: inanç derecelerinin neden olasılık aksiyomlarına uyması gerektiği, koşullama kuralının gerekçesi, önsellerin nereden geleceği. <strong>Olasılık ve İstatistik</strong> derslerindeki Bayesçi çıkarım ile sıklıkçı hipotez testi arasındaki ayrılık, Hume'un sorusunun bugünkü bir yüzüdür. Toplumsal epistemoloji ise tanıklığı, uzmana güveni ve anlaşmazlığı inceler; bir kaynağın ya da bir uzmanın neden güvenilir sayılacağı sorusu bilimden habere her yerde karşına çıkar.",
    ],
    topics: ["Gettier sorunu", "Güvenilircilik ve erdem epistemolojisi", "Kip mantığı ve karşı olgusallar", "Şüphecilik ve bağlamcılık", "Bayesçi onay kuramı", "Toplumsal epistemoloji"],
  },
  quiz: [
    {
      question: "“Kavanozdaki bir beyin değilim” inancı için hangisi doğrudur?",
      options: [
        "Hem duyarlı hem güvenlidir",
        "Duyarsızdır, ama güvenli olabilir",
        "Duyarlıdır, ama güvenli değildir",
        "Ne duyarlı ne güvenlidir, çünkü yanlıştır",
      ],
      answer: 1,
      explanation:
        "Duyarlılık sorar: kavanoz beyni olsaydın buna inanmaz mıydın? İnanırdın, çünkü her şey sana aynı görünürdü; inanç duyarsızdır. Güvenlik sorar: yakın olasılıklarda da doğru mu? Kavanozda olduğun dünyalar yakın değilse, evet. Bu yüzden duyarlılığı benimseyen Nozick kapanışı bırakmak zorunda kalır, güvenliği benimseyen bırakmaz.",
    },
    {
      question: "Bir milyon nesneli dünyada bir siyah kuzgun 9950 beyaz ayakkabıya bedel. Kuzgun sayıları aynı kalıp beyaz ayakkabılar on katına (yaklaşık on milyona) çıkarsa bu sayı ne olur?",
      options: ["Aynı kalır", "Yaklaşık onda birine iner", "Yaklaşık on katına çıkar", "Ayakkabı artık hiç desteklemez"],
      answer: 2,
      explanation:
        "Siyah kuzgunun çarpanı kuzgun sayılarına bağlıdır (100/99), değişmez. Ayakkabının çarpanından 1'e olan fazla ise yaklaşık bir bölü ayakkabı sayısıdır; on kat ayakkabı, on kat küçük destek demektir. Sayfada <strong>Kendi sayılarım</strong> ile H'ye 9 900 000, değil-H'ye 9 899 999 ayakkabı yazarsan eşdeğer sayı yaklaşık 99 498 çıkar.",
    },
    {
      question: "Christensen'in restoran örneğinde “kişi başı 43 dolar” önermesine güvenin 0,90, akranınınki 0,10. Sayfanın öğretim modelinde akrana 0,25 ağırlık verirsen yeni güvenin kaç olur?",
      options: ["0,50", "0,70", "0,80", "44 dolar"],
      answer: 1,
      explanation:
        "Yeni derece = (1 − 0,25) × 0,90 + 0,25 × 0,10 = 0,675 + 0,025 = 0,70. Eşit ağırlıkta (0,5) 0,50 olurdu, kararlı görüşte (0) 0,90'da kalırdı. Model inanç derecelerini karıştırır, cevapları değil; “44 dolar” uzlaşmanın yanlış okunuşudur. Sayfadaki ağırlık kaydırıcısı 0,05'lik adımlarla 0,25'e ulaşır.",
    },
  ],
  next: [
    { href: "mantik-ve-argumantasyon.html", title: "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar", why: "Şüphecinin modus tollens'i ile Moore'un modus ponens'i aynı biçimin iki yönü: doğruluk tabloları, karşı modeller ve doğal çıkarımla geçerliliği kendin sına." },
    { href: "bayes-olasilik.html", title: "Bayes ve Koşullu Olasılık Laboratuvarı", why: "Kuzgun hesabının arkasındaki araçlar: tanı testinde taban oranı, önselden sonsala beta–binom güncellemesi ve ardışık güncelleme." },
    { href: "bilim-felsefesi.html", title: "Bilim Felsefesi: Sınır Çizme, Duhem–Quine, Kuhn, Lakatos, Gerçekçilik", why: "Bilgi kuramından bilimin kuramına: yanlışlanabilirlik, Duhem–Quine, Kuhn'un paradigmaları, Lakatos'un araştırma programları ve gerçekçilik tartışması." },
    { href: "din-felsefesi-ve-kelam.html", title: "Din Felsefesi ve Kelâm: Tanrı Argümanları, Kötülük, İman ve Akıl", why: "Gerekçe ve kanıt sorularının din üzerine uygulanışı: Clifford ve James, reformcu epistemoloji, kötülük sorununun Bayesçi biçimi." },
  ],
  sources: [
    { title: "Stanford Encyclopedia of Philosophy · The Analysis of Knowledge", url: "https://plato.stanford.edu/entries/knowledge-analysis/", note: "Üçlü çözümleme ve Theaetetus, Gettier vakaları, yanlış dayanak, duyarlılık, güvenlik, Zagzebski'nin tarifi, sahte ambarlar ve önce bilgi yaklaşımı (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · Skepticism", url: "https://plato.stanford.edu/entries/skepticism/", note: "Kapanış ilkesi, Dretske'nin zebrası, Nozick ve kapanış, bağlamcılık, Kartezyen ve Pyrrhoncu şüphecilik (İngilizce)." },
    { title: "Stanford Encyclopedia of Philosophy · The Problem of Induction", url: "https://plato.stanford.edu/entries/induction-problem/", note: "Hume'un Treatise ve Enquiry'deki argümanı, Reichenbach, Strawson, Bayes 1764 ve Laplace'ın ardılık kuralı (İngilizce)." },
    { title: "Wikipedia · Raven paradox", url: "https://en.wikipedia.org/wiki/Raven_paradox", note: "Hempel'in paradoksu, Nicod ölçütü, Good'un 1960 Bayesçi yanıtı ve 1967 karşı örneği “The White Shoe is a Red Herring” (İngilizce)." },
    { title: "Internet Encyclopedia of Philosophy · Gettier Problems", url: "https://iep.utm.edu/gettier/", note: "Yanlış çekirdek kanıt (Lehrer 1965) ve Feldman'ın itirazı, bozulamazlık (Lehrer ve Paxson 1969), nedensel kuram, sahte ambarlar, sezgilerin kültürler arası değişkenliği (İngilizce)." },
  ],
  revision: "Aralık 2026",
};
