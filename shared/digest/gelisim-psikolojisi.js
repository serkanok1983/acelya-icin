window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gelisim-psikolojisi"] = {
  "slug": "gelisim-psikolojisi",
  "predict": "Yirmi puanlık farkın kaç puanı seçtiğin varsayım altında yaşa bağlanacak?",
  "transfer": {
    "prompt": "Bir araştırmada aynı çocuklar üç yıl boyunca aynı bulmacayı her bahar daha hızlı çözüyor. Hızlanmanın yaşla gelen gelişimden kaynaklandığını nasıl sınarsın?",
    "answer": "Her bahar bulmacayı ilk kez gören, aynı yaştaki bir grupla da ölçüm yaparım. Tekrar çözenlerin ek üstünlüğü alıştırma etkisine işaret edebilir. Grupların önceki deneyimleri farklıysa sonuçları yorumlarken bu farkı da hesaba katarım."
  },
  "title": "Yaş ve Kuşak Nasıl Ayrılır?",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 21,
  "tagline": "İki yaş grubunun puan farkını incele. Ardından aynı insanları yirmi yıl boyunca izleyip yaş, kuşak ve ölçüm koşullarının etkisini karşılaştır.",
  "hook": "Bir görevde kırk yaşındakiler yirmi yaşındakilerden daha düşük puan aldı. Aynı kişilerin yirmi yıl önceki puanlarını bilmeden bu farkın ne kadarını yaşa bağlayabilirsin?",
  "bigIdea": "Aynı gün iki yaş grubunu karşılaştırmakla bir grubu yaş alırken izlemek iki ayrı soruya yanıt verir.",
  "story": [
    "Gelişim psikolojisi doğum öncesinden ileri yaşa kadar bedendeki, düşünmedeki ve ilişkilerdeki değişimi inceler. Bir çocuğun yeni bir kuralı öğrenmesi, bir yetişkinin yaşam geçişine uyumu, ileri yaşta bildik bir işi başka yöntemle yapması farklı gelişim örüntüleridir.",
    "Araştırma tasarımı öğrendiğimiz şeyin sınırını çizer. Tek bir yılda farklı kuşakları ölçmek hızlı bir karşılaştırma verir. Aynı kişileri izlemek değişimi gösterir ama arada ölçüm biçimi veya katılan insanlar değişebilir. Tasarım değişince sorulan soru da değişir."
  ],
  "core": [
    {
      "heading": "Yaş, kuşak ve dönem",
      "body": "Yaş, doğumdan bu yana geçen süredir. Aynı yıllarda doğanlar bir kuşak oluşturur. Okulda benzer yöntemlerle yetişmiş olabilirler. Dönem ise ölçümün yapıldığı zamanı anlatır. O yıl herkes için yeni bir sınav arayüzüne geçilmesi, farklı yaşları birden etkileyebilir."
    },
    {
      "heading": "Bir günün kesiti",
      "body": "2025’te, doğum günlerini kutlamış 20 ve 40 yaşındaki iki grubu karşılaştır. İlki 2005, ikincisi 1985 doğumlu. Bu kesitsel karşılaştırmada hem yaş hem de kuşak değişiyor. Puan farkının ne kadarının yaştan kaynaklandığını bu iki ortalamaya bakarak ayıramazsın."
    },
    {
      "heading": "Aynı insanları yeniden bul",
      "body": "2005 doğumluları 2025’te ölçüp aynı kişileri 2035’te ve 2045’te yeniden çağır. Bu boylamsal düzende kimin puanının ne kadar değiştiğini görebilirsin. Fakat katılımcılar artık oyunu tanıyor. Düşük puan alanlar geri dönmezse son ortalama da değişebilir.",
      "more": "Birden çok kuşağı izlersek ne kazanırız?",
      "further": "Aynı yaştaki farklı kuşakları karşılaştırabiliriz. Yine de yaş, ölçüm yılı ve doğum yılı birbirine bağlıdır. Örneğin herkesin doğum gününü kutladığı yıl sonunda yaş, ölçüm yılından doğum yılının çıkarılmasıyla bulunur. Üç etkinin payını ayrı ayrı hesaplamak için ek varsayımlar gerekir."
    },
    {
      "heading": "Bir modelle olasılıkları dene",
      "body": "Şimdilik her kuşakta puanın yılda 0,4 azaldığını varsay. Aynı kişilerin ortalaması on yılda 4 puan düşer. Yılda 0,2 azaldığını varsayarsan düşüş 2 puanda kalır. Bu hızları, aynı başlangıç farkıyla uyumlu farklı açıklamalar kurmak için kendimiz seçtik."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Kesitsel fark",
        "predict": "Kuşaklar arasındaki başlangıç farkı büyürse aynı yıldaki yaş gruplarının puan farkı ne olur?",
        "do": "Kesitsel düzeni ve birinci ölçüm yılını seç. Kuşak başına başlangıç farkını önce 0, sonra 6 puana getir.",
        "observe": "Son puandan ilkini çıkarınca önce −8, sonra −20 bulursun. Yaşlar değişmez.",
        "explain": "Üç kuşak arasında iki aralık var. Yaştan gelen 8 puanlık düşüşe iki aralıktan toplam 12 puan eklenir."
      },
      {
        "title": "Tek kuşağı izle",
        "predict": "Aynı kişilerin başlangıç puanını yükseltmek yirmi yıldaki değişimi etkiler mi?",
        "do": "Boylamsal düzeni ve üçüncü kuşağı seç. Kuşak başına başlangıç farkını 6 puandan 0’a indir.",
        "observe": "Puanlar 92, 88, 84 iken 80, 76, 72 olur. Son puan her iki durumda da ilkinden 8 puan düşüktür.",
        "explain": "Başlangıç düzeyi üç ölçüme de aynı miktarda eklenir. Son puandan ilkini çıkardığında bu katkı ortadan kalkar."
      },
      {
        "title": "Ortadaki ölçüm",
        "predict": "İkinci ölçümde ortam değişirse yalnız ilk ve son puana bakan biri bunu fark eder mi?",
        "do": "Boylamsal düzende ikinci ölçümdeki ortam etkisini 0’dan −10’a indir. Veri tablosunu aç.",
        "observe": "Onuncu yıldaki puan 10 düşer. Başlangıçtaki ve yirminci yıldaki puanlar değişmez.",
        "explain": "Tek bir dönemdeki geçici düşüşü görebilmek için ara ölçüme ihtiyacın var."
      }
    ]
  },
  "wow": [
    {
      "title": "Eğim bakış açısına bağlı",
      "body": "Aynı yapay veri kesitsel çizildiğinde kuşak farkını da, boylamsal çizildiğinde kişilerin zaman değişimini de görünür kılabilir."
    },
    {
      "title": "Alıştırma etkisi",
      "body": "Aynı göreve yeniden katılmak performansı değiştirebilir. Araştırma düzeni de ölçümün bir parçasıdır."
    },
    {
      "title": "Üç değişken birbirine bağlı",
      "body": "Takvim yılından doğum yılını çıkarınca yaş bulunur. Her üç etkinin ayrı tahmini ek varsayım gerektirir."
    }
  ],
  "worked": {
    "title": "Aynı yirmi puana iki açıklama",
    "prompt": "2025’teki 92 ve 72 puandan yola çık. Ölçüm koşulları sabitken modeldeki yıllık düşüşü değiştirirsen 2045’te kırk yaşına gelenlerin puanı ne olur?",
    "steps": [
      "2025’teki fark 92 − 72 = 20 puan. Henüz iki farklı grubun puanlarını karşılaştırıyorsun.",
      "2005 doğumluları izle. Yılda 0,4 puan düşüşle yirmi yılda 8 puan kaybederler. Kırk yaşında ortalama 92 − 8 = 84 puana gelirler.",
      "İki kuşağı kırk yaşında karşılaştır. Bu modelde 84 − 72 = 12 puanlık farkı kuşağa bağladık.",
      "Yılda 0,2 puan düşüşle hesabı tekrarla. Gençler 92 − 4 = 88 puana gelir. Bu kez kuşak farkı 88 − 72 = 16 puan olur."
    ],
    "result": "İlk günün verileri iki hesapta da aynı. 2045’te 84 mü, 88 mi, bambaşka bir puan mı göreceğimizi öğrenmek için yeni bir ölçüme ihtiyacımız var."
  },
  "misconceptions": [
    {
      "myth": "Gelişim yalnız çocuklukta olur.",
      "truth": "Biyolojik, bilişsel ve psikososyal değişimler yaşam boyunca farklı biçimlerde sürer."
    },
    {
      "myth": "Boylamsal tasarım bütün karıştırıcıları ortadan kaldırır.",
      "truth": "Kuşak sabit tutulsa da alıştırma, dönem etkisi ve seçici katılımcı kaybı sonucu değiştirebilir."
    }
  ],
  "glossary": [
    {
      "term": "Kesitsel tasarım",
      "definition": "Farklı katılımcı gruplarının aynı ölçüm döneminde karşılaştırılması."
    },
    {
      "term": "Boylamsal tasarım",
      "definition": "Aynı katılımcıların birden çok dönemde yeniden ölçülmesi."
    },
    {
      "term": "Kuşak etkisi",
      "definition": "Ortak doğum dönemiyle birlikte gelen deneyim farkının ölçüme yansıması."
    },
    {
      "term": "Dönem etkisi",
      "definition": "Belirli bir ölçüm zamanının koşullarındaki ortak etki."
    },
    {
      "term": "Psikososyal gelişim",
      "definition": "Kimlik, duygu ve ilişkilerin yaşam boyunca değişimi."
    }
  ],
  "bridge": {
    "body": [
      "Gelişim Psikolojisi ve Araştırma Yöntemleri derslerinde yaşı, dönemi ve kuşağı örneklem seçimiyle birlikte tartış. Bir görevdeki puanın zaman içinde aynı şeyi ölçüp ölçmediğini sınamak da gerekir."
    ],
    "topics": [
      "Yaşam boyu gelişim",
      "Ölçüm değişmezliği",
      "Boylamsal tasarım"
    ]
  },
  "quiz": [
    {
      "question": "Kesitsel tasarımda hangi karşılaştırma yapılır?",
      "options": [
        "Aynı kişilerin farklı yılları",
        "Farklı kişilerin aynı dönemi",
        "Yalnız bir kişide bir ölçüm"
      ],
      "answer": 1,
      "explanation": "Grupların aynı dönemde ölçülmesi, kişilerin izlendiği anlamına gelmez."
    },
    {
      "question": "Üç boylamsal ölçümden yalnız ortadaki değişirse son − ilk fark ne olur?",
      "options": [
        "Aynı kalır",
        "İkiye katlanır",
        "Sıfır olur"
      ],
      "answer": 0,
      "explanation": "İki uç aynı kaldığı için fark değişmez. Çizgi veya tablo ara hareketi gösterir."
    },
    {
      "question": "İlk denemede zorlananlar ikinci ölçüme daha az katılırsa hangi risk doğar?",
      "options": [
        "Deneyim bütün katılımcılarda eşitlenir.",
        "Kalanların hepsi daha yüksek puan alır.",
        "Ortalama, kimse ilerlemeden de yükselebilir."
      ],
      "answer": 2,
      "explanation": "İlk ölçümde düşük puan alanların bir kısmı ayrıldığında grubun bileşimi değişir. Geri dönenlerin kendi eski puanlarına da bak."
    }
  ],
  "reasoning": [
    {
      "title": "Tablet hızı ve kuşak farkı",
      "example": "Yapay gözlem. Aynı yıl, 20–25 ve 65–70 yaş aralığındaki iki gruba tablet üzerinde yeni bir sıralama görevi veriliyor. Genç grubun ortalaması daha hızlı. Tablet kullanım geçmişi ölçülmemiş.",
      "prompt": "Yaş dışındaki bir açıklamayı göster. Kişi içindeki değişimi görmek için bir izleme tasarımı öner. Aynı göreve daha önce girmiş olmak sonuçları nasıl değiştirebilir?",
      "model": "Tablet deneyimi yaş grupları arasında farklıysa hız farkına katkıda bulunabilir. Aynı kişileri belirli aralıklarla ölçüp tablet kullanımlarını da kaydetmek kişi içi değişimi görmeyi sağlar. Aynı görev tekrar edildiğinde öğrenme etkisi yaratabilir. Eşdeğer görev sürümleri ve izlemden ayrılan kişilerin incelenmesi yorumu iyileştirir."
    }
  ],
  "next": [
    {
      "href": "psikometri-ve-olcme.html",
      "title": "Psikometri: Güvenirlik, Geçerlik, Faktör Analizi, Madde Tepki Kuramı, Normlar",
      "why": "Görev puanının neyi ölçtüğünü ve ölçümün tutarlılığını sorgula."
    },
    {
      "href": "sosyal-psikoloji.html",
      "title": "Sosyal Psikoloji",
      "why": "Araştırma düzeninin grup etkisine dair yorumu nasıl değiştirdiğini gör."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Yaşam boyu gelişim",
      "url": "https://openstax.org/books/psychology-2e/pages/9-1-what-is-lifespan-development",
      "note": "Gelişim alanları ve araştırma soruları."
    },
    {
      "title": "OpenStax · Gelişim kuramları",
      "url": "https://openstax.org/books/psychology-2e/pages/9-2-lifespan-theories",
      "note": "Piaget ve Vygotsky."
    },
    {
      "title": "OpenStax · Araştırma yaklaşımları",
      "url": "https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research",
      "note": "Kesitsel ve boylamsal düzen."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "−0,4 puan": {
      "at": 460,
      "question": "On yıl sonra iki puan arasındaki fark değişti mi? İki grup şu an kaç yaşında?",
      "description": "A kuşağı 30 yaşında 88 puanda, B kuşağı 50 yaşında 68 puanda. İkisi de 4 puan kaybettiği için aradaki fark hâlâ 20 puan."
    },
    "−0,2 puan": {
      "at": 460,
      "question": "İki kuşağın da ilk ölçümünü içi boş işaretlerden oku. On yılda kaçar puan değiştiler?",
      "description": "A kuşağı 92’den 90’a, B kuşağı 72’den 70’e indi. Her biri 2 puan kaybetti. Başlangıçtaki 20 puanlık fark değişmedi."
    }
  },
  "reading": {
    "question": "Bugünün yirmi yaşındakilerini kırk yaşında ne bekliyor?",
    "intro": "Aynı gün iki grup bir resimdeki gizli şekilleri arıyor. Yirmi yaşındakiler ortalama 92, kırk yaşındakiler 72 puan alıyor. Gençlerin yirmi yıl sonra kaç puan alacağını kestirmek için önce iki grubun nasıl yetiştiğini düşün. Biri çocukluğundan beri böyle oyunlar oynamış olabilir.",
    "lens": "İki grubu yirmi yıl boyunca izle. Başlangıçta kırk yaşında olanlarla sonradan kırk yaşına gelenlerin puanlarını karşılaştır.",
    "practice": "Takvimde kimin izini sürüyorsun?",
    "takeaway": "İki grubun bugünkü puanları gençlerin ileride kaç puan alacağını söylemez. Gençleri yeniden ölçtüğünde nasıl değiştiklerini görebilir, bu değişime yaşın yanı sıra deneyim ve ölçüm koşullarının nasıl katkıda bulunduğunu araştırabilirsin."
  }
};
