window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilinc-kuramlari"] = {
  "slug": "bilinc-kuramlari",
  "title": "Bilinç: Zor Sorun ve Yarışan Kuramlar",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Okun yönünü doğru bilmek, onu gördüğünü söylemek ve görme deneyimini açıklamak arasındaki mesafeyi 16 kurmaca yanıtla araştır.",
  "hook": "Peronda bir tren geçiyor. Vagonların arasından bir anlığına bir yön levhası seçiliyor. Sağ tarafı işaret ediyorsun ama oku gerçekten gördün mü, emin değilsin. Bir araştırmacı bu tereddüdü nasıl kayda geçirir?",
  "predict": "Seçtiğin koşulda okun ardından ne göreceksin? Yönü doğru bilsen bile okun ne kadar net göründüğünden emin olamayabilir misin?",
  "transfer": {
    "prompt": "Bir ses deneyinde dinleyici her seferinde sesin ince mi kalın mı olduğunu seçiyor, sonra netliğe 1–4 arasında puan veriyor. Araştırmacı yalnız 4 alanları “duydum” sayınca kalan grupta doğruluk artıyor. Yeni bir işitme yolu bulduğunu söyleyebilir mi?",
    "answer": "Önce aynı kayıtları eski ve yeni eşikle gruplarım. Yeni eklenen denemelerde doğru oranı daha yüksekse “duymadım” grubunun doğruluğu artabilir. Tüm ses yanıtlarının aynı kaldığını da denetlerim. Böyle bir artış tek başına ayrı bir işitme mekanizması gerektirmez."
  },
  "bigIdea": "Doğru bir yanıtın nereden geldiğini tek başına o yanıttan okuyamazsın. Okun yönünü seçmek ayrı, izleniminin ne kadar belirgin olduğunu bildirmek ayrı bir iştir.",
  "story": [
    "Perondaki levhayı yeniden düşün. Bir yolcu “Bir kıpırtı seçtim” diyor. Öteki “Tamamını seçmeden gördüm demem” diye karşılık veriyor. İkisi de aynı yönü işaret ediyor. Farkın bir bölümü göze ulaşan bilgide, bir bölümü de “gördüm” sözünü kullanma koşullarında olabilir.",
    "Zihin felsefesinde bir bilginin bir kararı yönlendirecek biçimde kullanılabilmesi ile o anda bir şey görmenin kişiye nasıl geldiği arasında ayrım yapılır. Araştırmacı düğmeye basılan zamanı kaydedebilir. Yolcunun o anki deneyimi hakkındaki kanıtı ise anlatılanlar ve başka ölçümler üzerinden toplar.",
    "Cogitate araştırmacıları, küresel sinirsel çalışma alanı ve bütünleşik bilgi kuramlarının savunucularıyla birlikte belirli öngörüleri veriyi toplamadan önce yazdılar. Görüntünün ekrana gelişi kadar kaybolduğu an da önem kazandı. 2025’te yayımlanan çalışmada her iki yaklaşımın da karşılamakta zorlandığı öngörüler vardı. Bu, hangi iddianın hangi ölçümle sınandığını sormak için iyi bir örnek."
  ],
  "core": [
    {
      "heading": "İki yanıt için iki kayıt aç",
      "body": "Her denemede önce okun gerçek yönünü ve gözlemcinin seçtiği yönü yan yana yaz. İkisi eşleşiyorsa bir doğru say. Yanına gözlemcinin ne kadar net gördüğünü ekle. Yanlış bir yön seçtiğinde bile izlenimi belirgin olabilir.",
      "more": "Doğru yön sayısı tek başına ne kadar bilgi verir?",
      "further": "Sağ ve sol eş olasılıklıysa, yön hakkında hiçbir bilgi almadan sürekli sağ diyen birinin beklenen doğruluğu da yarıdır. Küçük bir örnekte rastlantı büyük farklar doğurabilir. Sağ ve sol oklar için yanıtları ayrı ayrı saymak sabit bir yanıt eğilimini de açığa çıkarır."
    },
    {
      "heading": "Maske neyi değiştiriyor?",
      "body": "Bir hedefin hemen ardından başka bir desen göstererek hedefi seçmenin nasıl etkilendiğini araştırabilirsin. Buna <strong>geri maskeleme</strong> denir. Deseni kaldırdığında okun süresini ve sorunun zamanını sabit tut.",
      "more": "Hangi süreyi ölçüyorsun?",
      "further": "Ok başlangıçta belirsin ve 20 milisaniye kalsın. 30 milisaniyelik boşluğun ardından maske gelsin. İki görüntünün başlangıçları arasındaki süre, yani SOA, 50 milisaniyedir. Yavaşlatılmış çizimde gerçek bir ekran eşiğini ölçemezsin.",
      "advancedFormula": true,
      "formula": "SOA = maskenin başlangıcı − okun başlangıcı"
    },
    {
      "heading": "Hangi izlenime “gördüm” dersin?",
      "body": "İzlenim gücünü 1’den 4’e kadar puanla. 2 ve üzerini “gördüm” kabul edersen yalnız 1’ler “görmedim” grubuna düşer. Sınırı 3’e çıkarınca 2’ler de bu gruba girer. Bu karar sınırına <strong>ölçüt</strong> denir.",
      "more": "Tek bir iz iki yanıtı nasıl besler?",
      "further": "Atölyedeki modelde iç kanıtın işareti yön seçimini, büyüklüğü görünürlük bildirimini belirler. Sıfıra yakın değerler belirsizdir. Ölçütü yükselttiğinde bu aralık genişler. Modelde ayrı bir bilinçdışı yol kurmadan da “görmedim” grubunda yarıdan fazla doğru elde edebilirsin.",
      "advancedFormula": true,
      "formula": "Bu gruptaki doğruluk = gruptaki doğru yön sayısı / gruptaki deneme sayısı",
      "formulaNote": "Grupta hiç deneme yoksa bu oran tanımsızdır."
    },
    {
      "heading": "Bir bilgiyi kullanmak ve bir şey yaşamak",
      "body": "Yön bilgisini hatırlayıp yolunu ona göre değiştirebilmen <strong>erişim</strong> sorusuyla ilgilidir. O anda okun sana nasıl göründüğü ise deneyimin öznel yanıdır. Aralarındaki ilişki bilinç kuramlarının tartıştığı konulardan biridir.",
      "more": "Bir gözlemci konuşmadan ne öğrenebiliriz?",
      "further": "Göz hareketleri gibi başka işaretlerle belirli bir algıyı izlemeyi deneyebilirsin. Bu, sözel yanıt hazırlama yükünü azaltır. Yeni işaretin neyi yansıttığını ayrıca doğrulaman gerekir. Bir sinirsel etkinlikle bir deneyimin birlikte gözlenmesi, deneyimin neden o niteliği taşıdığını da kendiliğinden açıklamaz."
    },
    {
      "heading": "İki kuramın ayrıldığı ânı ara",
      "body": "Küresel çalışma alanı kuramı bir içeriğin farklı sistemlerin ortak kullanımına açılmasını öne çıkarır. Bütünleşik bilgi kuramı, sistemin parçalarının birlikte nasıl bir neden sonuç yapısı oluşturduğunu sorar. Tek bir doğru ok yanıtı ikisine de uyabilir.",
      "more": "Görüntü kaybolduğunda ne bekleniyordu?",
      "further": "Cogitate çalışmasında sınanan öngörülerden biri, bir görüntü çekilince ön bölgelerde kısa bir etkinlik artışı olmasıydı. Bir başkası, görüntü sürerken arka bölgeler arasındaki eşzamanlılığın korunmasıydı. Her iki beklenti de güçlükle karşılaştı. Deney belirli öngörüleri sınadı. Kuramların tamamı hakkında karar vermek için ek kanıt gerekir."
    }
  ],
  "lab": {
    "intro": "İlk alıştırma 16 sabit kayıtla çalışır. <strong>Ölçmek</strong> bölümündeki tek kanallı modelde aynı soruyu daha çok denemeyle araştırabilirsin. Hızla değişen görüntülere duyarlıysan ekrandaki hızlı görevleri atla. Aşağıdaki model, ağ ve desen incelemelerini bu görevleri başlatmadan yapabilirsin.",
    "experiments": [
      {
        "title": "Görmeden bilmek mi, ölçüt mü?",
        "predict": "“Görmedim” aralığı genişleyince tüm denemelerdeki doğru sayısı da artacak mı?",
        "do": "Ölçmek bölümünde Tek kanallı model ayarlarını bul. SOA 33 ms ve tohum 1 olarak kalsın. Yalnız k değerini 0,60’tan 1,50’ye çıkar.",
        "observe": "Kuramsal genel doğruluk %87,7’de kalıyor. “Görmedim” grubundaki kuramsal oran %66,3’ten %81,1’e çıkıyor. Benzetim satırındaki sayılar bunlara ne kadar yakın?",
        "explain": "Aynı izlenimleri başka bir sınırla sınıflandırdın. Yön kararına dokunmadığın için genel doğruluk değişmedi. Ölçüt kayması burada mümkün bir açıklama. Gerçek bir gözlemcide bunu ayrıca sınamak gerekir.",
        "id": "deney-gormeden-bilmek-mi-olcut-mu"
      },
      {
        "title": "İkinci hedefi ne zaman kaçırırsın?",
        "predict": "Harf akışında ilk rakamı bulmak ikinciyi her gecikmede aynı ölçüde etkiler mi?",
        "do": "Dikkat ve görmeme bölümünde görev başlatmadan mor kesikli örnek eğriyi incele. 300 ve 800 milisaniye çevresini karşılaştır.",
        "observe": "Kurmaca eğri 300 milisaniyede yaklaşık %43, 800 milisaniyede %88 düzeyinde. Önce hangi denemelerin sayıldığını grafiğin başlığından bul.",
        "explain": "İlk rakamın doğru bildirildiği denemeler içinde ikinci rakamı arıyorsun. Rapor edememek, algıdan yanıta uzanan sürecin hangi aşamasında bilginin kaybolduğunu tek başına göstermez.",
        "id": "deney-dikkat-kirpmasi-ve-bos-ekranin-gucu"
      },
      {
        "title": "Kopya halkasını kes",
        "predict": "Üç düğümlü bir halkayı bağımsız döngülere ayırdığında toplam bilgi de değişir mi?",
        "do": "Kuramlar bölümünde Hazır ağ menüsünden Üç düğümlü kopya halkası ile Üç bağımsız öz-döngü seçeneklerini sırayla aç. Bölmeler tablosunu oku.",
        "observe": "Bütünün bilgisi iki durumda da 3 bit. Parçaları ayırınca kaybolan bilgiyi özetleyen öğretim ölçüsü halkada 2 bit, bağımsız döngülerde sıfır.",
        "explain": "Halkada bir düğümün sonraki durumunu başka bir düğüm belirliyor. Bağımsız döngülerde her parça kendi durumunu taşıyor. Kullandığımız basit hesapla bir ağın bilinçli olup olmadığına karar veremeyiz.",
        "id": "deney-butun-parcalarindan-fazla-mi"
      },
      {
        "title": "Gürültünün kazandığı yarış",
        "predict": "Tekrarları az bir desen gördüğünde bunun uyarana verilmiş düzenli bir yanıt olduğunu söyleyebilir misin?",
        "do": "Çekişme ve klinik sınırlar bölümünde Hazır desen ayarından Yaygın ve farklılaşmış ile Yalnız gürültü seçeneklerini karşılaştır.",
        "observe": "Yaygın ve farklılaşmış örnekte öğretim ölçüsü 0,781 iken gürültüde 0,928. Dizide tekrarlanan kısa parçaları gözle ara.",
        "explain": "Rastgele bir dizi de zor sıkıştırılır. Uyarana bağlı yanıtı seçmek ayrı bir adımdır. Bu kurmaca matristen klinik sonuç çıkarılamaz.",
        "id": "deney-karmasiklik-yayilim-ve-farklilasma"
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı sayıdan iki yanıt",
      "body": "Modelde −2 ve +2 zıt yönleri seçtirir. İkisinin de sıfıra uzaklığı 2 olduğu için görünürlük kararları aynı olabilir."
    },
    {
      "title": "Hep sağ diyerek yarısını bilmek",
      "body": "Sekiz sağ ve sekiz sol oka her seferinde sağ diye yanıt ver. Sekiz doğru elde edersin. Hangi yönü gördüğüne göre karar vermen bile gerekmez."
    },
    {
      "title": "Maskenin çizgileri değişmeden",
      "body": "Bir ekran karesinin süresi 60 Hz’de yaklaşık 16,7, 120 Hz’de 8,3 milisaniyedir. Aynı kare sayısı iki cihazda iki ayrı gösterim süresi demektir."
    }
  ],
  "worked": {
    "title": "“Görmedim” diyenlerin doğruluk oranı",
    "prompt": "Sekiz kurmaca denemenin dördünde izlenim gücü 1, kalanında 2. İlk dörtlüde iki, ikinci dörtlüde üç yön yanıtı doğru. “Gördüm” demek için gereken en düşük puan 2’den 3’e çıkınca “görmedim” grubunda ne olur?",
    "steps": [
      "Eşik 2 iken yalnız 1 puanlık dört kayıt bu grupta. İki doğru var. Doğruluk 2 / 4 = %50.",
      "Eşiği 3 yapınca 2 puanlık dört kayıt da içeri girer. Üç doğru eklenir. Hem payı hem paydayı yenile.",
      "Yeni oran 5 / 8 = %62,5. Sekiz yön yanıtını tek tek kontrol et. Toplam beş doğru başından beri oradaydı."
    ],
    "result": "Bu örnekte oranı yükselten, gruba yeni kayıtların girmesi. Aşağıda sekiz güçlü izlenim de ekledik. Eşiği değiştirirken bütün kayıtlardaki doğrulukla her grubun doğruluğunu karşılaştır."
  },
  "misconceptions": [
    {
      "myth": "Doğru yanıt, açık bir görüntü gerektirir.",
      "truth": "Zayıf bir ipucu da işe yarayabilir. Bazen rastgele tahmin bile tutar. Yön seçiminin yanına görünürlük bildirimini de yaz."
    },
    {
      "myth": "Bir kuramın tek öngörüsü tutmazsa rakibi kazanır.",
      "truth": "Rakip kuram aynı öngörüyü yapmış olabilir. Ayrıldıkları öngörüleri ve bunların hangi varsayımlara dayandığını bul."
    }
  ],
  "glossary": [
    {
      "term": "Zor sorun",
      "definition": "Bilgi işleme süreçlerine neden ve nasıl öznel bir deneyimin eşlik ettiği sorusu; Chalmers 1994–1995."
    },
    {
      "term": "Erişim ve fenomenal bilinç",
      "definition": "Block'un ayrımı: erişim, bilginin akıl yürütme ve rapor için kullanılabilirliği; fenomenal, deneyimin nasıl bir şey olduğu."
    },
    {
      "term": "İllüzyonizm",
      "definition": "Fenomenal bilincin bir içebakış yanılsaması olduğunu, açıklanacak olanın bu yanılsama olduğunu savunan görüş (Frankish, Dennett)."
    },
    {
      "term": "Bilincin sinirsel karşılığı (NCC)",
      "definition": "Belirli koşullarda bilinç durumlarına eşlenen en küçük sinir sistemi; Crick ve Koch'un 1990'da ortaya attığı kavram."
    },
    {
      "term": "Geri maskeleme ve SOA",
      "definition": "Kısa bir hedefin hemen ardından gelen maskeyle görünmez kılınması; SOA hedefin başlangıcından maskenin başlangıcına geçen süredir."
    },
    {
      "term": "Dikkat kırpması",
      "definition": "Hızlı akışta ikinci hedefin, birinciden yaklaşık 200–500 ms sonra geldiğinde sık sık kaçırılması."
    },
    {
      "term": "Bütünleşik bilgi (Φ)",
      "definition": "IIT'de bir sistemin parçalarına indirgenemeyen neden-sonuç gücünün ölçüsü; kuram bilincin niceliğini onunla özdeşleştirir."
    },
    {
      "term": "PCI",
      "definition": "Pertürbasyonel karmaşıklık indeksi: TMS ile dürtülen beynin EEG yanıtından çıkarılan ikili matrisin ne kadar sıkıştırılamaz olduğunu ölçen sayı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Psikofizikte bir sonraki adım, uyaranı ayırt etme duyarlılığı ile belli bir yanıtı verme eğilimini ayırmaktır. Bir görev tasarla. Önce doğru sağ yanıtlarını, sonra sol okları yanlışlıkla sağ sanma oranını say. Tek bir toplamın gizlediği farkı bu iki sayıdan okuyabilirsin.",
      "Zihin felsefesine döndüğünde deneyinde gözlemlediğin her şeyi listele. Ardından bir deneyimi yaşamanın nasıl bir şey olduğunu açıklamak için bu listeden fazlası gerektiğini düşünen birinin itirazını yaz."
    ],
    "topics": [
      "Zihin felsefesi",
      "Sinyal saptama kuramı",
      "Psikofizik yöntemler",
      "Bilişsel sinirbilim",
      "Bilgi kuramı",
      "Karşıt işbirliği ve önkayıt",
      "Sınır çizme sorunu"
    ]
  },
  "quiz": [
    {
      "question": "Ok 15 milisaniye ekranda kalıyor. Kaybolduktan 10 milisaniye sonra maske başlıyor. İki başlangıç arası kaç milisaniye?",
      "options": [
        "10",
        "25",
        "15"
      ],
      "answer": 1,
      "explanation": "Okun ekranda kaldığı 15 milisaniyeyi 10 milisaniyelik boşluğa ekle."
    },
    {
      "question": "“Görmedim” grubunda hiç kayıt yok. Bu grubun doğruluğu nedir?",
      "options": [
        "Hesaplanamaz.",
        "%0",
        "%50"
      ],
      "answer": 0,
      "explanation": "Deneme sayısı sıfır. Hiç deneme olmamasıyla bütün yanıtların yanlış olması farklı durumlardır."
    },
    {
      "question": "Aynı yön yanıtlarını yeniden grupladığında bir alt grubun doğruluğu arttı. Hangi çıkarım destekleniyor?",
      "options": [
        "Görme keskinliği arttı.",
        "Bir bilinç kuramı doğrulandı.",
        "Ölçüt, alt grubun sonucunu etkiledi."
      ],
      "answer": 2,
      "explanation": "Yalnız sınıra müdahale ettin. Gözlemcinin yaşantısına ya da beynindeki mekanizmaya dair yeni ölçüm almadın."
    }
  ],
  "next": [
    {
      "href": "algi-psikolojisi.html",
      "title": "Algı Psikolojisi: Yanılsamalar, Eşikler, Sinyal Saptama ve Tepki Süresi",
      "why": "“Sinyal saptama” sekmesinde duyarlılığı (d′) ölçütten ayırırsın: maskelemedeki “görmedim” sorununun aracı."
    },
    {
      "href": "felsefi-dusunce-deneyleri.html",
      "title": "Felsefi Düşünce Deneyleri: Tramvay, Theseus, Çin Odası, Mary ve Peçe",
      "why": "“Zihin” sekmesinde Mary'nin odası ve Çin odası argüman ağacıyla tartışılır; zor sorunun iki klasik düşünce deneyi."
    },
    {
      "href": "sinir-hucresi-ve-aksiyon-potansiyeli.html",
      "title": "Sinir Hücresi ve Aksiyon Potansiyeli: Nernst, Hodgkin–Huxley, Eşik ve İletim",
      "why": "Bilincin sinirsel karşılıklarını arayan ölçümlerin altındaki elektriksel dil: zar potansiyeli, eşik ve iletim."
    },
    {
      "href": "bellek-ve-ogrenme.html",
      "title": "Bellek ve Öğrenme: Unutma Eğrisi, Seri Konum, Çalışma Belleği, Yanlış Anılar",
      "why": "“Görmedim” bir rapordur ve rapor belleğe dayanır: çalışma belleğinin sınırlarını ve yanlış anıları kendin dene."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · The Neuroscience of Consciousness",
      "url": "https://plato.stanford.edu/entries/consciousness-neuroscience/",
      "note": "NCC (Crick ve Koch 1990, Chalmers 2000), kör görüş ve ölçüt açıklaması, Owen 2006, Greenberg ile Nachev–Husain itirazları ve Owen'ın 2007 yanıtı, Lau ve Passingham 2006, küresel çalışma alanı, yinelemeli işleme, Boly 2017 ve Raccah 2021 (İngilizce)."
    },
    {
      "title": "Wikipedia · Hard problem of consciousness",
      "url": "https://en.wikipedia.org/wiki/Hard_problem_of_consciousness",
      "note": "Chalmers 1994 Tucson ve 1995 makalesi, Levine 1983, illüzyonizm, panpsikizm ve PhilPapers 2020 anket oranları (İngilizce)."
    },
    {
      "title": "Wikipedia · Integrated information theory",
      "url": "https://en.wikipedia.org/wiki/Integrated_information_theory",
      "note": "Tononi 2004, IIT 4.0, Aaronson ve açılma argümanı; Cogitate zaman çizelgesi, 2023 açık mektubu, yanıtlar ve 60 kişilik anket (İngilizce)."
    },
    {
      "title": "Cogitate Consortium (2025) · Adversarial testing of GNWT and IIT, Nature 642:133–142",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12137136/",
      "note": "Tam metin: 256 katılımcı, uyaranlar, önceden kaydedilen öngörüler ve iki kuram için sonuçlar (İngilizce)."
    },
    {
      "title": "Criterion placement threatens the construct validity of neural measures of consciousness",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12119085/",
      "note": "Bildirim eşiğindeki değişimin, görülen ve görülmeyen denemeleri karşılaştırırken yol açabileceği yorum sorunları üzerine araştırma (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Okun yönünü doğru bildin. Peki oku gördün mü?",
    "intro": "Kısa bir an için bir ok belirecek. Sonra yerini bir desene ya da boşluğa bırakacak. Bir gözlemci yönü doğru seçip yine de “Oku gördüğümden emin değilim” diyebilir. Bu iki yanıtı nasıl yorumlarsın?",
    "lens": "Ok kaybolduğunda yerine ne geldiğini izle. Sondaki iki soruyu ayrı ayrı yanıtla. Burada deneyin sırasını görebilmen için zamanı yavaşlattık.",
    "practice": "Aynı yanıtları iki ayrı eşikle incele",
    "takeaway": "Yön seçimi, görünürlük bildirimi ve beyin etkinliği ayrı kanıtlar sağlar. Önce hangi ölçüyü kullandığını söyle. Sonra aynı bulgunun başka bir bildirim kuralıyla ortaya çıkıp çıkamayacağını sına."
  },
  "moments": {
    "Çizgi maskesi": {
      "at": 520,
      "question": "Şu anki çizgiler okun yönünü gösteriyor mu? Yanıt verirken hangi ana dönmen gerekecek?",
      "description": "Okun bulunduğu yerde bir çizgi deseni var. Yön sorusu henüz gelmedi."
    },
    "Boş ekran": {
      "at": 520,
      "question": "Maske yokken ok ekranda kalıyor mu? Yönü seçebilmek için hangi bilgiyi akılda tutmak gerekir?",
      "description": "Ok kayboldu. İki soru belirmeden önce desen yerine boş bir alan var."
    }
  }
};
