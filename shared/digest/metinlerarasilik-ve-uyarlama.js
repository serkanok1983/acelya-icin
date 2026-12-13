window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["metinlerarasilik-ve-uyarlama"] = {
  "predict": "Saatin ne zaman durduğunu öğrenmek için kimin sözüne veya hangi kayda güveneceksin?",
  "transfer": {
    "prompt": "Bir öyküde anlatıcı “Mektubu okumaya cesaret edemedi” diyor. Filmde kahraman zarfı çekmeceye bırakıyor ve kamera kapalı çekmecede kalıyor. İzleyici hangi bilgiyi artık kendisi tamamlar?",
    "answer": "Öyküde anlatıcı, davranışın nedenini doğrudan korkuya bağlıyor. Filmde zarfın kaldırıldığını görürüz, ertelemenin nedenini ise oyuncunun ifadesinden ve önceki sahnelerden çıkarmamız gerekir. Aynı hareket ilgisizlik ya da tereddüt olarak da okunabilir."
  },
  "slug": "metinlerarasilik-ve-uyarlama",
  "title": "Metinlerarasılık ve Uyarlama",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Alıntı, gönderme, parodi ve anlatı aktarımını incele, bir roman sahnesinin görüntü ve sesle nasıl değiştiğini karşılaştır.",
  "hook": "Bir romanı filme uyarlıyorsun. “Saat tam dörtte sustu” cümlesini bir dış ses mi söylesin, yoksa kamera eski bir defterde bu satırı mı bulsun? Cümle aynı kaldığında bile izleyicinin güvenmesi gereken kaynak değişebilir.",
  "bigIdea": "Metinlerarası okuma kaynakla yeni yapıt arasındaki ilişkiyi, uyarlama okuması da biçim değiştiğinde yapılan anlatı tercihlerini inceler.",
  "story": [
    "Bir yapıt önceki metnin cümlesini aktarabilir, bir ad veya ayrıntıyla onu çağırabilir, biçimini taklit edip başka bir etki yaratabilir. İlişki kimi zaman açık bir atıfla, kimi zaman tekrarlanan yapı veya sahneyle anlaşılır. Kaynağı tanımak, yeni bağlamdaki işlevi açıklamak için başlangıç sağlar.",
    "Roman ve öyküde iç ses, kelime seçimi ve zaman kipleri anlatı bilgisini örgütleyebilir. Filmde kadraj, kurgu, oyunculuk, ara yazı ve ses gibi araçlar bu bilgiyi başka yollarla verebilir. Anlamın nerede yoğunlaştığını düşünürken kimin bildiğini ve ne zaman öğrendiğimizi karşılaştır.",
    "Mary Shelley’nin 1818 tarihli Frankenstein romanı, yazarın 1851’de ölümü ve eserin yayımlanma tarihi nedeniyle Türkiye ve ABD’de kamu malı olan bir kaynaktır. J. Searle Dawley’nin 1910 tarihli Edison filmi ABD’de yayımlanma tarihi itibarıyla kamu malıdır. Burada iki yapıtın çerçeve anlatı ve görsel sahne kararları kendi sözcüklerimizle karşılaştırılıyor."
  ],
  "core": [
    {
      "heading": "Alıntı",
      "body": "Önceki söz dizisi yeni yapıtta doğrudan görünür. Tırnak ve defter çerçevesi sözün anlatıcıya mı, bir belgeye mi ait olduğunu değiştirir. Aynı sözcüklerin iki yerde kullanıldığını göster. Cümlenin ilk bağlamıyla defterdeki yeni işlevini karşılaştır."
    },
    {
      "heading": "Gönderme",
      "body": "Aynı sözcük dizisini yinelemeden eski saati ve susuşu çağırır. Okur önceki metni biliyorsa ayrıntılar arasında ek bir ilişki kurabilir. Dört ve sessizlik ilk örnekle bağlantı kurar. Yeni anlatının başka ayrıntılarında saatin aynı öneme sahip olup olmadığını kontrol et."
    },
    {
      "heading": "Parodi",
      "body": "Parodi, tanınabilir bir biçim veya sözü değiştirerek onun bir alışkanlığını görünür kılar. Burada ciddi haber tonu bürokratik aşırılığa döner. Önceki cümle korunur. Tutanak ve memurlar, susuşu değiştirmekten çok ona verilen resmî ağırlığı büyütür."
    },
    {
      "heading": "Romandan filme · Görüntü ve ses",
      "body": "Film taslağı bir iç değerlendirmeyi harekete çevirir. Korkunun doğrudan adı silinir ve okur yerine seyirci yarıda kalan hareketten bir neden çıkarır. El, saat ve durma aynı çerçevede izlenir. Ses eklersen seyirciye bir neden daha verebilir veya hareketin anlamını başka yöne çekebilirsin."
    },
    {
      "heading": "1818 romanı ve 1910 filmi",
      "body": "Mary Shelley’nin romanı anlatıcıların birbirine ilettiği çerçeveler kullanır. Edison’un J. Searle Dawley yönetimindeki sessiz kısa filmi olayları görsel sahne ve ara yazılara sıkıştırır. Bir sayfayı kare sayısına çevirmek yerine bilgiyi nereden aldığını düşün. Mektupta aracı bir anlatıcı, filmde görünür hareket ve kurgu iletişimi taşıyabilir."
    }
  ],
  "lab": {
    "intro": "<a href='#cekmece-atolyesi'>Mektubu çekmeceye iten el neden duruyor?</a> Öykünün iç sesini filmdeki ayak sesi ve hareketle karşılaştır. Yorumunu kaydedip iki taslağın dayanaklarını incele.",
    "experiments": [
      {
        "title": "Alıntı",
        "predict": "Saat hakkındaki aynı cümleyi başka birinin defterine taşırsan sözcükler korunurken cümlenin gördüğü iş nasıl değişebilir?",
        "do": "Atölyede ‘Alıntı’ seçeneğini aç. Vurgulanan bölümü okuduktan sonra yorumla karşılaştır.",
        "observe": "Aynı sözcüklerin iki yerde kullanıldığını göster. Cümlenin ilk bağlamıyla defterdeki yeni işlevini karşılaştır.",
        "explain": "Önceki söz dizisi yeni yapıtta doğrudan görünür. Tırnak ve defter çerçevesi sözün anlatıcıya mı, bir belgeye mi ait olduğunu değiştirir. Sözün eş olması işlevin de eş olduğunu kanıtlamaz. Alıntının kaynağı ve yeni metindeki gerekçesi ayrı sorulardır."
      },
      {
        "title": "Gönderme",
        "predict": "Saatle ilgili önceki cümleyi tekrarlamadan o sahneyi anımsatmak istesen hangi iki ayrıntıyı yeni metne taşırsın?",
        "do": "Atölyede ‘Gönderme’ seçeneğini aç. Vurgulanan bölümü okuduktan sonra yorumla karşılaştır.",
        "observe": "Dört ve sessizlik ilk örnekle bağlantı kurar. Yeni anlatının başka ayrıntılarında saatin aynı öneme sahip olup olmadığını kontrol et.",
        "explain": "Aynı sözcük dizisini yinelemeden eski saati ve susuşu çağırır. Okur önceki metni biliyorsa ayrıntılar arasında ek bir ilişki kurabilir. Benzerlik, göndermenin tek başına kanıtı değildir. Seyrek bir ilişki, birden çok ortak ayrıntı ve açıklanabilir bağlam aranabilir."
      },
      {
        "title": "Parodi",
        "predict": "Saatin susuşunu memurların tuttuğu bir tutanağa geçirirsen sahnenin hangi alışkanlığı gülünç görünebilir?",
        "do": "Atölyede ‘Parodi’ seçeneğini aç. Vurgulanan bölümü okuduktan sonra yorumla karşılaştır.",
        "observe": "Önceki cümle korunur. Tutanak ve memurlar, susuşu değiştirmekten çok ona verilen resmî ağırlığı büyütür.",
        "explain": "Parodi, tanınabilir bir biçim veya sözü değiştirerek onun bir alışkanlığını görünür kılar. Burada ciddi haber tonu bürokratik aşırılığa döner. Parodi mutlaka kaynakla alay etmek zorunda değildir. Değiştirilen biçime ve şakanın hedefine ayrı ayrı bak."
      }
    ]
  },
  "wow": [
    {
      "title": "Alıntı",
      "body": "Aynı sözcüklerin iki yerde kullanıldığını göster. Cümlenin ilk bağlamıyla defterdeki yeni işlevini karşılaştır. Sözün eş olması işlevin de eş olduğunu kanıtlamaz. Alıntının kaynağı ve yeni metindeki gerekçesi ayrı sorulardır."
    },
    {
      "title": "Gönderme",
      "body": "Dört ve sessizlik ilk örnekle bağlantı kurar. Yeni anlatının başka ayrıntılarında saatin aynı öneme sahip olup olmadığını kontrol et. Benzerlik, göndermenin tek başına kanıtı değildir. Seyrek bir ilişki, birden çok ortak ayrıntı ve açıklanabilir bağlam aranabilir."
    },
    {
      "title": "Parodi",
      "body": "Önceki cümle korunur. Tutanak ve memurlar, susuşu değiştirmekten çok ona verilen resmî ağırlığı büyütür. Parodi mutlaka kaynakla alay etmek zorunda değildir. Değiştirilen biçime ve şakanın hedefine ayrı ayrı bak."
    }
  ],
  "worked": {
    "title": "Alıntı",
    "prompt": "İlk anlatıda “Saat tam dörtte sustu” diyen anlatıcıdır. İkinci anlatıda “Defterde ‘Saat tam dörtte sustu’ yazıyordu” denir. İki sürümde saatin sustuğu bilgisini kime dayandırırsın?",
    "steps": [
      "Atölyede ‘Alıntı’ seçeneğini aç ve vurguyu belirle.",
      "Aynı sözcüklerin iki yerde kullanıldığını göster. Cümlenin ilk bağlamıyla defterdeki yeni işlevini karşılaştır.",
      "Sözün eş olması işlevin de eş olduğunu kanıtlamaz. Alıntının kaynağı ve yeni metindeki gerekçesi ayrı sorulardır."
    ],
    "result": "“Saat tam dörtte sustu” cümlesi iki sürümde de aynıdır. İkinci sürümde anlatıcının doğrudan bildirdiği şey defterde o cümlenin yazılı olmasıdır. Saatin gerçekten o anda sustuğuna güvenmek için bu kez defteri yazan kişiye de güvenmek gerekir."
  },
  "misconceptions": [
    {
      "myth": "Yalnız tam cümle tekrarları metinlerarasıdır.",
      "truth": "Gönderme veya parodi sözler değiştiğinde de yapısal bir bağ kurabilir."
    },
    {
      "myth": "Uyarlama yalnız kaynak metne benzerliğiyle değerlendirilir.",
      "truth": "Anlatılan bilginin yeni ortamda nasıl edinildiği ve ne gibi sonuçlar doğurduğu da karşılaştırılır."
    }
  ],
  "glossary": [
    {
      "term": "Metinlerarasılık",
      "definition": "Bir metnin başka metin ve biçimlerle okunabilir ilişkisi."
    },
    {
      "term": "Gönderme",
      "definition": "Önceki metni dolaylı olarak çağıran işaret."
    },
    {
      "term": "Alıntı",
      "definition": "Bir ifadenin sözcükleriyle yeni bağlama taşınması."
    },
    {
      "term": "Parodi",
      "definition": "Tanınır bir biçimin değişerek yeniden iş görmesi."
    },
    {
      "term": "Ara yazı",
      "definition": "Özellikle sessiz filmde görüntüler arasında görünen yazı."
    },
    {
      "term": "Uyarlama",
      "definition": "Bir yapıtın başka bir araç, tür veya bağlam için yeniden kurulması."
    }
  ],
  "bridge": {
    "body": "Kısa bir iç monoloğu önce üç kare ve sessizlik, sonra bir ses ve iki kareyle aktar. Anlatım Teknikleri ve Sinema Dili dersleriyle örtüşen bu deney, bilgi kaynağının değişmesinin izleyicinin çıkarımını nasıl etkilediğini gösterir.",
    "topics": [
      "Kurgu",
      "Anlatıcı",
      "Göstergebilim"
    ]
  },
  "quiz": [
    {
      "question": "Eski cümleyi aynı kelimelerle deftere taşıyan ilişki hangisi?",
      "options": [
        "Alıntı",
        "Dize taşması",
        "Anlatı elipsi"
      ],
      "answer": 0,
      "explanation": "Aynı ifade yeni bağlama alınır ve defterdeki bir kayıt haline gelir."
    },
    {
      "question": "Parodide hangi iki kanıtı izlemen gerekir?",
      "options": [
        "Yalnız yazım tarihini",
        "Tanınan biçimi ve onun değiştirilmesini",
        "Sadece sahne uzunluğunu"
      ],
      "answer": 1,
      "explanation": "Kaynakla benzerlik ve yeni bağlamda dönüşüm birlikte iş görür."
    },
    {
      "question": "İç ses kaldırılınca onun işini görmek için hangi karar kullanılabilir?",
      "options": [
        "Gözle görülen duraksama ve kurgu",
        "Kitabın basım yeri",
        "Sadece sayfa numarası"
      ],
      "answer": 0,
      "explanation": "Sahnedeki hareket ve bunun kurguda ne zaman gösterildiği, seyircinin çıkarımına dayanak olabilir."
    }
  ],
  "reasoning": [
    {
      "title": "Bir kararı görüntüye çevirmek",
      "example": "Özgün uyarlama taslağı. Öyküde anlatıcı “Mektubu sakladım. Onun dönüp dönmeyeceğini öğrenmekten korkuyordum” der. Film taslağında kişi mektubu çekmeceye iter, koridorda ayak sesi duyunca elini çeker ve çekmeceyi kapatmaz.",
      "prompt": "İç anlatımın taşıdığı bilgiden hangisi görüntü ve sesle destekleniyor? Oyuncunun hareketine dayanan iki olası gerekçe ver. Film korkuyu daha belirgin kılmak istese ne ekleyebilir?",
      "model": "Mektubu çekmeceye itmek saklama niyetini, ayak sesiyle hareketin kesilmesi de tetikte olmayı düşündürür. Elini çekmesi geri dönecek kişiden çekinme veya mektubun görülmesinden kaygılanma olarak okunabilir. Koridorda duyulan kişinin kim olduğunu önceki bir sahnede kurmak ilk yorumu güçlendirir. Öznel gerekçenin filmde nasıl kurulacağı bu ek bağlama bağlıdır."
    }
  ],
  "next": [
    {
      "href": "anlatim-teknikleri.html",
      "title": "Anlatım Teknikleri ve Bakış Açısı",
      "why": "Yazıdaki doğrudan ve dolaylı düşünce aktarımını karşılaştır."
    },
    {
      "href": "sinema-dili-ve-kurgu.html",
      "title": "Sinema Dili ve Kurgu: Kare Hızı, Kadraj, 180° Kuralı ve Montaj",
      "why": "Kurgu ve işitsel bilginin görsel anlatıyı nasıl kurduğunu dene."
    },
    {
      "href": "film-cozumleme-atolyesi.html",
      "title": "Film Çözümleme Atölyesi",
      "why": "1910 yapımı Frankenstein’da mektup, ara yazı, renk ve aynanın işini sahne sahne incele."
    }
  ],
  "sources": [
    {
      "title": "University of Virginia, Frankenstein 1818",
      "url": "https://anthology.lib.virginia.edu/work/Shelley/shelley-frankenstein-1818?view=pageImages",
      "note": "İlk baskı görüntüleri ve birincil metin."
    },
    {
      "title": "Library of Congress, Frankenstein 1910",
      "url": "https://www.loc.gov/item/2017600664/",
      "note": "Edison filminin yönetmen, yıl ve arşiv kaydı."
    },
    {
      "title": "Linda Hutcheon, A Theory of Adaptation",
      "url": "https://www.routledge.com/A-Theory-ofAdaptation/Hutcheon/p/book/9780415539388",
      "note": "Ortamlar arasında yeni biçim ve okur ilişkileri."
    }
  ],
  "revision": "Aralık 2026"
};
