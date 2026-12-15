window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sosyal-psikoloji"] = {
  "slug": "sosyal-psikoloji",
  "predict": "Görevleri bu biçimde sayınca hangi grubun daha sık yardım ettiğini göreceğini düşünüyorsun?",
  "transfer": {
    "prompt": "Bir gruba iki resimden hangisini beğendiğini soruyorsun. Önce herkes cevabını yüksek sesle veriyor, sonra gizli oy kullanıyor. Çoğunluğa katılanların sayısı azalırsa hangi açıklama güçlenir?",
    "answer": "Açık oylamada bazı kişiler gruptan ayrışmak istememiş olabilir. Gizlilik bu baskıyı azalttığı için normatif etki yorumu güçlenir. İkinci oylamanın sırf ikinci olmasından kaynaklanan farkı incelemek için başka bir grupta sırayı değiştir."
  },
  "title": "Grup, Durum ve Davranış",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 22,
  "tagline": "İki grubun yardım fırsatlarını eşitle. Ardından bir çizgi oylamasında yanıtı herkes duyduğunda çoğunluğa katılımın nasıl değiştiğini incele.",
  "hook": "Yüz yardım isteğinin bir grupta yetmiş altısı, ötekinde kırk üçü karşılık buluyor. Kolay ve zor istekleri ayırırsan aynı grubun daha sık yardım ettiğini görür müsün?",
  "bigIdea": "Bir davranışı açıklamak için kişinin önündeki seçenekleri ve çevresindekilerin etkisini birlikte düşün.",
  "story": [
    "Sosyal psikoloji çevredeki insanların, normların ve rollerin düşünce veya davranışla ilişkisini araştırır. Herkes aynı sırada duruyorsa kişi bunun işe yaradığını düşünebilir, gruba aykırı görünmek istemeyebilir ya da ikisini birden yaşayabilir.",
    "Asch’ın çizgi karşılaştırma deneylerinde katılımcı, kendi yanıtını vermeden önce gruptakilerin önceden belirlenmiş yanıtlarını duyuyordu. Buradaki iki çalışmada kurgusal veriler kullanıyoruz. İlkinde yanıtın kimler tarafından duyulduğunu, ikincisinde görevin güçlüğünü izle."
  ],
  "core": [
    {
      "heading": "Davranışa neden aramak",
      "body": "Bir arkadaşın masayı taşımana yardım etmedi. “İsteksizdi” dersen davranışını kişisel bir özelliğe, “Derse yetişmesi gerekiyordu” dersen içinde bulunduğu duruma bağlıyorsun. Bir davranışa neden yüklemeye atıf denir. Bu iki açıklamayı ayırmak için arkadaşının başka günlerde ne yaptığına bakabilirsin."
    },
    {
      "heading": "Oranın içinde fırsatlar da var",
      "body": "Yardım sayısını yardım etme fırsatlarının sayısına böl. Kolay fırsatlarda yardım oranı daha yüksekse bu fırsatların sık görüldüğü bir grupta toplam oran da yükselebilir. Grupları benzer koşullarda karşılaştırmak için önce kolay, sonra zor fırsatları kendi içinde ele al.",
      "more": "Toplam neden tersini söyleyebilir?",
      "further": "Her grubun toplam oranı, kolay ve zor koşullardaki oranlarının ağırlıklı ortalamasıdır. Ağırlık, o koşulun bütün fırsatlar içindeki payıdır. Her iki koşulda da önde olan grubun toplamda geriye düşmesi Simpson paradoksunun bir örneğidir. Hangi karşılaştırmayı kullanacağın sorduğun soruya bağlıdır."
    },
    {
      "heading": "Bir başkası seni duyunca ne değişir?",
      "body": "Sınıfta herkes seninkinden farklı bir çizgi seçti. “Belki daha iyi gördüler” diyerek onlara katılırsan bilgisel etki, “Yanlış bile olsa tek başıma kalmayayım” dersen normatif etki öne çıkar. Çoğunluğa uyan iki kişi aynı yanıtı farklı gerekçelerle verebilir."
    },
    {
      "heading": "Tek bir koşulu değiştir",
      "body": "Herkes önce çoğunluğun yanıtını duysun. Kimin sesli yanıt vereceğini, kimin gizlice işaretleyeceğini kura belirlesin. Rastgele atama, başlangıçtaki farklılıkların bir grupta sistemli biçimde toplanmasını önlemeye yardım eder. Çoğunluğa katılımı karşılaştırırken çizgileri iki grupta da aynı tut.",
      "more": "Gizli oylama neyi ayırır?",
      "further": "Yanıtı gizlemek, dışlanma kaygısını azaltabilir. Yine de kişi diğerlerinin daha iyi gördüğünü düşünebilir. İki koşulun oranları arasındaki fark, tek tek insanların hangi gerekçeyle davrandığını göstermez."
    }
  ],
  "lab": {
    "intro": "<a href='#cizgi-oylamasi-atolyesi'>Çizgi oylamasına geç.</a> Yanıtın sesli veya gizli verilmesinin çoğunluğa katılmayı nasıl etkileyebileceğini tahmin et. Ardından iki görevin oylarını karşılaştır.",
    "experiments": [
      {
        "title": "Açık ve gizli yanıt",
        "predict": "Çizgiler kolay ayırt edildiğinde sesli ve gizli yanıtlar arasında ne kadar fark beklersin?",
        "do": "Açık seçik çizgi karşılaştırmasını seç. Veri tablosunda her grubun kaç kişiden oluştuğuna bak.",
        "observe": "Sesli yanıtta 14/40 = %35, gizli yanıtta 6/40 = %15 çoğunluğa katılıyor. Fark 20 yüzde puan.",
        "explain": "Her grup 40 kişiden oluştuğu için sekiz kişilik farkın oranlara yansıması 8/40 = 0,20 olur."
      },
      {
        "title": "Görev güçlüğü",
        "predict": "Çizgileri ayırt etmek zorlaştığında çoğunluğun yanıtı hangi grup için daha önemli olabilir?",
        "do": "Belirsiz çizgi karşılaştırmasını seç. Her grubun yeni oranını ilk görevdeki oranıyla karşılaştır.",
        "observe": "Sesli yanıtta oran %60’a, gizli yanıtta %40’a yükselir. Aradaki fark yine 20 yüzde puandır.",
        "explain": "Her iki oran da 25 yüzde puan arttı. Çizgileri ayırt etmek zorlaştıkça katılımcılar başkalarının bilgisine daha çok güvenmiş olabilir. Bunu sınamak için katılımcılara ne düşündüklerini sorabilirsin."
      },
      {
        "title": "Toplam ve tabaka",
        "predict": "A grubu toplamda daha sık yardım ediyorsa aynı güçlükteki fırsatlarda da önde midir?",
        "do": "Tümü, Kolay ve Zor seçeneklerini sırayla seç. A − B farkının işaretini izle.",
        "observe": "Fark toplamda +33, kolayda −5, zorda −10 yüzde puan.",
        "explain": "A grubunun karşılaştığı fırsatların çoğu kolay. Koşulları ayırınca iki grubu aynı güçlük düzeyinde karşılaştırıyorsun."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir fark, birkaç olası neden",
      "body": "Açık ve gizli yanıtlar arasında fark gözlemek, kararın gerekçesini tek başına belirlemeye yetmez."
    },
    {
      "title": "Ağırlıklar sıralamayı değiştirir",
      "body": "Alt grupların payları farklı olduğunda bütün verinin yönü her alt gruptaki yönün tersi olabilir."
    },
    {
      "title": "Aynı sonuç, farklı tasarım",
      "body": "Gözlemsel bir kayıtla deney aynı oranı gösterebilir. Nedensel yorum, sayının kendisi kadar tasarıma bağlıdır."
    }
  ],
  "worked": {
    "title": "İki koşulda da önde, toplamda geride",
    "prompt": "A grubu 80 kolay, 20 zor fırsatla karşılaşıyor. B grubunda bu sayılar tersine dönüyor. Hangi grup daha sık yardım ediyor?",
    "steps": [
      "Kolay fırsatları karşılaştır. A grubunda 72/80 = %90, B grubunda 19/20 = %95. B, 5 yüzde puan önde.",
      "Zor fırsatlara geç. A grubunda 4/20 = %20, B grubunda 24/80 = %30. B bu kez 10 yüzde puan önde.",
      "Şimdi her grubun kendi 100 fırsatını say. A için 72 + 4 = 76, B için 19 + 24 = 43 yardım kaydı var. Toplamda A, 33 yüzde puan öne geçti."
    ],
    "result": "A’nın fırsatlarının beşte dördü kolaydı. B’nin ise beşte dördü zordu. Ya iki grupta da kolay fırsatların payı aynı olsaydı?"
  },
  "misconceptions": [
    {
      "myth": "Gruba uyan herkes aynı şeyi düşünüyor.",
      "truth": "Uyma davranışı aynı olsa bile bilgi edinme, kabul görme ve başka nedenlerin katkısı kişiye göre farklı olabilir."
    },
    {
      "myth": "Toplam örnek büyüyünce karıştırıcı ortadan kalkar.",
      "truth": "Büyük bir örnek daha hassas bir oran verebilir. Karşılaştırılan grupların bileşimi yine ayrı bir sorudur."
    }
  ],
  "glossary": [
    {
      "term": "Norm",
      "definition": "Bir grubun davranışla ilgili paylaşılan beklentisi."
    },
    {
      "term": "Uyma",
      "definition": "Kişinin tutumunu veya davranışını bir grup normuna yaklaştırması."
    },
    {
      "term": "Atıf",
      "definition": "Bir davranış için kişiyle veya durumla ilgili neden çıkarımı."
    },
    {
      "term": "Rastgele atama",
      "definition": "Katılımcıları çalışma koşullarına şans yoluyla dağıtma."
    },
    {
      "term": "Simpson paradoksu",
      "definition": "Bir ilişkinin tabakalarda ve birleşik veride ters yönlü görünmesi."
    }
  ],
  "bridge": {
    "body": [
      "Sosyal Psikoloji ve Araştırma Yöntemleri derslerinde aynı hipotezin farklı görev ve örneklemlerde sınanması önemlidir. Nedensel bir iddia için hangi değişkenin nasıl değiştirildiğini, kimlerin izlendiğini ve hangi karşılaştırmanın yapıldığını belirle."
    ],
    "topics": [
      "Toplumsal etki",
      "Deney tasarımı",
      "Nedensel çıkarım"
    ]
  },
  "quiz": [
    {
      "question": "Sesli yanıtta %60, gizli yanıtta %40 çoğunluğa katılıyor. Aradaki fark kaç yüzde puan?",
      "options": [
        "40",
        "50",
        "20"
      ],
      "answer": 2,
      "explanation": "60 − 40 = 20 yüzde puan. Oransal artışı bulmak isteseydin bu farkı başlangıç düzeyine bölerdin."
    },
    {
      "question": "“Onlar çizgiyi daha iyi görmüştür” diye düşünerek gruba katılan kişide hangi etki öne çıkar?",
      "options": [
        "Bilgisel etki",
        "Normatif etki",
        "Otoriteye itaat"
      ],
      "answer": 0,
      "explanation": "Kişi, çoğunluğun görüşünü doğru yanıtı bulmak için bir ipucu olarak kullanıyor."
    },
    {
      "question": "Toplam yardım oranı iki alt gruptaki sıralamayı da tersine çeviriyorsa önce hangi bilgiyi ararsın?",
      "options": [
        "Yalnız toplam yardım sayısını",
        "Her grupta kolay ve zor fırsatların payını",
        "İki grubun birleşik yardım oranını"
      ],
      "answer": 1,
      "explanation": "Toplam oran hesaplanırken daha sık karşılaşılan fırsat türüne daha fazla ağırlık verilir."
    }
  ],
  "reasoning": [
    {
      "title": "Yardım çağrısını kim gördü?",
      "example": "Yapay deney. Bir grup, çevrimiçi odada yardım çağrısını yalnızca kendisinin gördüğünü okur. Diğer grup, çağrıyı kendisi dâhil sekiz kişinin gördüğünü okur. İki grupta da yanıt tuşu aynıdır. İkinci grupta daha az kişi yanıt verir.",
      "prompt": "Sonucu sorumluluğun dağılmasıyla açıkla. Aynı sonucu verebilecek başka bir açıklama yaz ve onu sınamak için bir değişiklik öner.",
      "model": "Sekiz kişinin de çağrıyı gördüğünü bilen biri, başka birinin yardım edeceğini düşünebilir. Ayrıca katılımcı, yanıtını başkalarının göreceğinden çekiniyor olabilir. İzleyici sayısını ve yanıtın gizli olup olmadığını ayrı ayrı değiştirerek bu açıklamaların öngörülerini karşılaştırabilirsin. Gruplara rastgele atama, koşul öncesi farkları azaltmaya yardım eder."
    }
  ],
  "next": [
    {
      "href": "gelisim-psikolojisi.html",
      "title": "Gelişim Psikolojisi",
      "why": "Kuşak farkıyla yaş etkisinin aynı karşılaştırmada nasıl birleşebildiğine bak."
    },
    {
      "href": "sosyal-modeller-ve-aglar.html",
      "title": "Sosyal Modeller ve Ağlar: Basit Kurallar, Şaşırtıcı Toplumlar",
      "why": "Davranışların bağlantılar boyunca yayılması için kullanılan modelleri dene."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Uyma, razı olma ve itaat",
      "url": "https://openstax.org/books/psychology-2e/pages/12-4-conformity-compliance-and-obedience",
      "note": "Asch çalışmaları ve etki türleri."
    },
    {
      "title": "OpenStax · Bulguları analiz etme",
      "url": "https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings",
      "note": "Rastgele atama ve deney koşulları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Görevleri ayır": {
      "at": 700,
      "question": "Yalnızca zor görevlerdeki dolu noktaları say. Hangi grubun yardım oranı daha yüksek?",
      "description": "A grubu 20 zor görevden 4’ünde, B grubu 80 zor görevden 24’ünde yardım etti. Oranlar sırasıyla %20 ve %30. Bu görev türünde B önde."
    },
    "Toplamı birleştir": {
      "at": 860,
      "question": "İki gruptan da yüz kez yardım istendiği hâlde turkuaz noktaların sayısı neden farklı?",
      "description": "Turkuaz noktalar kolay görevleri gösteriyor. A’nın yüz görevinin 80’i, B’ninkilerin 20’si kolay. Yardım sayılarını toplarken farklı güçlükteki görevleri bir araya getiriyoruz."
    }
  },
  "reading": {
    "question": "Daha çok yardım eden grup daha mı yardımsever?",
    "intro": "Bir atölyede birinin yere düşen kalemini uzatmak birkaç saniye, ağır bir masayı başka odaya taşımak çok daha uzun sürüyor. İki grubun yardım kayıtlarını okurken önce ne kadar sık yardım ettiklerini, sonra hangi fırsatlarla karşılaştıklarını incele.",
    "lens": "Dolu işaretler yardım edilen durumları gösteriyor. Önce kolay ve zor görevleri ayrı ayrı karşılaştır. İki görev türünü birleştirdiğinde sıralamaya ne olduğuna bak.",
    "practice": "İki gruba aynı fırsatları ver",
    "takeaway": "A grubu toplamda daha çok yardım etti. Aynı güçlükteki fırsatları karşılaştırınca ise B’nin oranı daha yüksek. İnsanları bir özellikleriyle tanımlamadan önce hangi koşullarda seçim yaptıklarını sor."
  }
};
