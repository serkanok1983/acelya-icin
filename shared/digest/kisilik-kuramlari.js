window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kisilik-kuramlari"] = {
  "predict": "Öğrencinin yanında kaç konuşma işareti belirecek ve bunlar sana ne düşündürecek?",
  "transfer": {
    "prompt": "Bir öğrenci kalabalık bir tartışmada hiç konuşmuyor, küçük grupta ise sözü sık sık alıyor. Tek derse bakıp dışadönüklüğü hakkında nasıl bir sonuca varabilirsin?",
    "answer": "İki ortamda söz alma sıklığının değiştiğini söyleyebilirsin. Kalıcı bir eğilimi değerlendirmek için farklı günlerde benzer durumları karşılaştırmak gerekir. Grup büyüklüğü ve konuya aşinalık da davranışı etkileyebilir."
  },
  "slug": "kisilik-kuramlari",
  "title": "Kişilik Kuramları ve Bireysel Farklar",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir özellik kategori mi, boyut mu? Beş Faktör yaklaşımını ve kişilik kuramlarının farklı sorularını karşılaştır, sentetik ikiz korelasyonlarının ne anlattığını hesapla.",
  "hook": "Bir öğrenci sınıf sunumlarında rahat, yabancı bir grupta ise sessiz. Özellik ölçümünde bu gözlemler birlikte nasıl okunabilir?",
  "bigIdea": "Bir insanın ortalama davranışı, onu en sık hangi koşullarda gözlediğine bağlıdır.",
  "story": [
    "Araştırmacılar insanları tanımlayan sözcüklerin puanlarının birlikte nasıl değiştiğine bakabilir. Faktör analizi, çok sayıda ölçümdeki ortak değişimi daha az sayıda boyutla ifade etmeye çalışır. Beş Faktör yaklaşımı dışadönüklük, uyumluluk, sorumluluk, duygusal dengesizlik ve deneyime açıklık gibi sürekli boyutlar kullanır.",
    "Sosyal bilişsel yaklaşımlar beklentilerin, davranışın ve çevrenin karşılıklı etkisini ele alır. Psikodinamik yaklaşım çatışma ve ilişki örüntülerine, hümanistik yaklaşım öznel yaşantı ve benlik algısına bakabilir. Davranış genetiğinde ikiz korelasyonları bir örneklem içindeki farklılıkların kaynaklarına ilişkin sınırlı çıkarımlar sağlar."
  ],
  "core": [
    {
      "heading": "Bir etiketin sakladığı farklar",
      "body": "Dışadönüklük bir boyuttur. İnsanlar yeni biriyle sohbet başlatma, kalabalığa katılma ya da söz alma eğilimlerinde derece derece farklılaşır. Deniz’in bir gün sessiz kalması, bu boyutta nerede durduğunu belirlemeye yetmez.",
      "more": "Bir puan nasıl elde edilir?",
      "further": "Farklı davranışları soran maddelerin yanıtlarını birleştirebilir, sonucu başka gözlemcilerin değerlendirmeleriyle karşılaştırabilirsin. Kullanılan dilin ve karşılaştırma grubunun değişmesi puanın anlamını etkileyebilir."
    },
    {
      "heading": "İki ayrı soru sor",
      "body": "Boyutsal yaklaşım Deniz’in çeşitli ortamlarda genellikle ne kadar konuştuğunu araştırır. Sosyal bilişsel yaklaşımda ise beklentiler de önemlidir. Deniz hata yapınca arkadaşlarının güleceğini düşünüyorsa söz almaktan kaçınabilir. Bu açıklamayı sınamak için ona ne beklediğini de sor."
    },
    {
      "heading": "Saymadan önce birimi belirle",
      "body": "Her sunumu dört eşit zaman aralığına böl. Deniz bir aralıkta bir kez de konuşsa üç kez de konuşsa o aralığa tek işaret koy. İşaretli aralıkların bütün aralıklara oranı, konuşmanın sunuma ne kadar yayıldığını gösterir. Toplam konuşma süresini buradan bulamazsın."
    },
    {
      "heading": "Bireyden gruba geçince soru değişir",
      "body": "İkiz araştırmalarında çok sayıda ikiz çiftinin puanları karşılaştırılır. Korelasyon, çiftin bir üyesinin puanı yüksekken diğerinin de yüksek olma eğilimini özetler. Tek ve çift yumurta ikizlerinin korelasyonları arasındaki fark, puanların insanlar arasında neden değiştiğini araştırmak için bir ipucudur.",
      "more": "İkiz hesaplayıcısındaki A, C ve E ne anlama gelir?",
      "further": [
        "Basit ACE modeli puanların gruptaki değişkenliğini üç paya ayırır. A genlerin eklemeli etkisini, C ikizleri benzer kılan çevresel etkileri, E onları farklılaştıran çevresel etkilerle ölçüm hatasını kapsar. Model, incelenen özellik açısından çevresel benzerliğin iki ikiz grubunda eşdeğer olduğunu varsayar.",
        "Tek yumurta ikizleri için beklenen korelasyon A + C, çift yumurta ikizleri için 0,5 × A + C olur. Farkı ikiyle çarparsan A’yı bulursun. İlk korelasyondan A’yı çıkarınca C, 1’den ilk korelasyonu çıkarınca E kalır.",
        "İki korelasyon da 0,40 ise A = 0, C = 0,40 ve E = 0,60 çıkar. Sonuç, bu örnekleme ve varsayımlara bağlıdır. Tek bir kişinin kişiliğini bu oranlarla parçalara ayıramazsın."
      ]
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "İki korelasyonu çıkar",
        "predict": "0,58 ve 0,34 girilince A kaç olur?",
        "do": "Tek yumurtayı 0,58, çift yumurtayı 0,34 seç.",
        "observe": "A yüzde 48, C yüzde 10, E yüzde 42 çıkar.",
        "explain": "İki eşitlikteki C çıkarılınca fark A’nın yarısıdır."
      },
      {
        "title": "Model dışı giriş",
        "predict": "Çift yumurta korelasyonu 0,15 olursa C ne olur?",
        "do": "Tek yumurtayı 0,58 bırak, çift yumurtayı 0,15’e indir.",
        "observe": "C eksi çıkar ve uyum uyarısı belirir.",
        "explain": "Negatif varyans bir model uyuşmazlığına işaret eder."
      },
      {
        "title": "Bir durumdan diğerine",
        "predict": "Tek bir sunumdan hangi kişilik ölçüsü çıkarılabilir?",
        "do": "Boyutsal ve sosyal bilişsel seçeneklerde ölçümleri karşılaştır.",
        "observe": "Birinde tipik dağılım, diğerinde durum değişimi ön plandadır.",
        "explain": "Bir kişi birçok durumun ölçümleriyle daha iyi betimlenir."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı değerin iki okuması",
      "body": "Korelasyon hem iki kişinin puanlarının ne kadar birlikte hareket ettiğini hem de ölçümlerin güvenilirliğini yansıtan bir istatistiktir."
    },
    {
      "title": "Kalanın anlamı",
      "body": "E bileşeni paylaşılmayan çevreyle birlikte ölçüm hatasını da içerir. Bu ikisini yalnız iki korelasyondan ayıramazsın."
    },
    {
      "title": "Özellikler bir arada",
      "body": "Bir kişi bir boyutta görece yüksek, diğerinde görece düşük olabilir. Beş puanı tek bir kutuya çevirmek ayrıntı kaybettirir."
    }
  ],
  "worked": {
    "title": "Üç kayıtta ne görürsün?",
    "prompt": "Deniz tanıdık sınıfta dört aralığın hepsinde, yeni bir grupla yalnız birinde konuşuyor. Bir tanıdık sınıf ve iki yeni grup kaydında aralıkların ne kadarı işaretli olur?",
    "steps": [
      "Üç sunumun her biri dört aralık sürüyor. Böylece toplam 3 × 4 = 12 aralığın var.",
      "Tanıdık sınıftan dört, iki yeni gruptan birer işaret gelir. Toplam 4 + 1 + 1 = 6.",
      "İşaretli aralıkları bütüne böl. 6/12 = %50."
    ],
    "result": "Tek başına %50’yi görsen Deniz’in her sunumda ikişer aralıkta konuştuğunu düşünebilirdin. Kayıtları ayırınca 4, 1 ve 1 dağılımını görüyorsun."
  },
  "misconceptions": [
    {
      "myth": "Kalıtılabilirlik, bir kişinin ne kadar genetik olduğunu söyler.",
      "truth": "Kalıtılabilirlik bir örneklemdeki varyansın varsayılan koşullarda hesaplanan oranıdır."
    },
    {
      "myth": "Kişilik boyutları insanları kesin tiplere ayırır.",
      "truth": "Özellik puanları süreklidir. Tip sınırları ek bir karar kuralı gerektirir."
    }
  ],
  "glossary": [
    {
      "term": "Faktör analizi",
      "definition": "Ölçümlerin birlikte değişmesini daha az sayıda örtük boyutla açıklayan yöntemler."
    },
    {
      "term": "Beş Faktör",
      "definition": "Kişilikle ilgili geniş ve sürekli beş boyutu betimleyen yaklaşım."
    },
    {
      "term": "Tek yumurta ikizi",
      "definition": "Aynı döllenmiş yumurtanın ayrılmasıyla gelişen ikizlerden biri."
    },
    {
      "term": "Paylaşılan çevre",
      "definition": "Modelde ikizlerin benzerliğine katkı veren genetik dışı etkiler."
    },
    {
      "term": "Kalıtılabilirlik",
      "definition": "Belli bir örneklemde fenotipik varyansın genetik farklarla ilişkili oranı."
    }
  ],
  "bridge": {
    "body": [
      "Korelasyon dersi iki puanın birlikte değişmesini gösterir. Psikometri dersindeki ölçüm hatası, bir ikiz modelinde çevreye ilişkin çıkarımlara doğrudan yansıyabilir."
    ],
    "topics": [
      "Korelasyon",
      "Psikometri",
      "İkiz tasarımı"
    ]
  },
  "quiz": [
    {
      "question": "Dışadönüklük puanı Beş Faktör yaklaşımında nedir?",
      "options": [
        "Sürekli bir boyut",
        "Bir tanı",
        "Sabit bir kategori"
      ],
      "answer": 0,
      "explanation": "Puanlar bir aralıkta yer alır, iki zorunlu kutuya ayrılmaz."
    },
    {
      "question": "Ölçüm hatası sade ACE’nin hangi bölümüne girer?",
      "options": [
        "A · Eklemeli genetik",
        "C · Paylaşılan çevre",
        "E · Kalan varyans"
      ],
      "answer": 2,
      "explanation": "E, ortak genetik ve çevresel etkenler çıkarıldıktan sonra kalan varyansı içerir."
    },
    {
      "question": "Tek yumurta korelasyonu 0,60, çift yumurta 0,40 ise A kaçtır?",
      "options": [
        "0,20",
        "0,40",
        "0,60"
      ],
      "answer": 1,
      "explanation": "A = 2 × (0,60 − 0,40) = 0,40 olarak hesaplanır."
    }
  ],
  "next": [
    {
      "href": "psikometri-ve-olcme.html",
      "title": "Psikometri: Güvenirlik, Geçerlik, Faktör Analizi, Madde Tepki Kuramı, Normlar",
      "why": "Puanların ölçüm hatası ve geçerliğini incele"
    },
    {
      "href": "regresyon-ve-korelasyon.html",
      "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      "why": "Korelasyonun neyi ölçtüğünü ve sınırlarını gör"
    }
  ],
  "sources": [
    {
      "title": "L. R. Goldberg, An Alternative Description of Personality (1990)",
      "url": "https://projects.ori.org/lrg/pdfs_papers/goldberg.big-five-factorsstructure.jpsp.1990.pdf",
      "note": "Sözcüklerden beş boyuta giden araştırma."
    },
    {
      "title": "H. H. M. Maes ve çalışma arkadaşları, Genetic and Environmental Variation in Continuous Phenotypes",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9823057/",
      "note": "Birincil ikiz araştırmasında ACE ve Falconer yaklaşımı."
    },
    {
      "title": "OpenStax, Learning Approaches",
      "url": "https://openstax.org/books/psychology-2e/pages/11-4-learning-approaches",
      "note": "Sosyal bilişsel ve öğrenme odaklı kişilik yaklaşımları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Tanıdık sınıf": {
      "at": 655,
      "question": "İmleç üçüncü kutudayken kaç aralıkta en az bir konuşma işareti var?",
      "description": "İlk üç kutuda da ses dalgası görünüyor. Her kutu bir zaman aralığı. Dalgaları tek tek sayarak kaç cümle söylendiğini bulamayız."
    },
    "Yeni grup": {
      "at": 655,
      "question": "İmleç aynı yere geldiğinde hangi iki kutuda ses dalgası eksik?",
      "description": "Yalnız ilk kutuda konuşma işareti var. İkinci ve üçüncü aralıkta henüz bir işaret görünmüyor. Dördüncü aralık başlamadı."
    }
  },
  "reading": {
    "question": "Bir sunumdan bir insanı ne kadar tanıyabilirsin?",
    "intro": "Deniz sınıfında söze ilk girenlerden. Yeni tanıştığı öğrencilerin arasında ise çoğu zaman dinliyor. Kişilik araştırmacısı bu iki gözlemi yan yana koyar ve hangi davranışın hangi koşulda tekrarlandığını araştırır.",
    "lens": "Dört eşit aralığı izle. Deniz’in konuştuğu kaç aralık var? Grubu değiştirip yeniden say.",
    "practice": "Dört sunumdan bir portre çıkar",
    "takeaway": "Deniz’in hangi ortamlarda daha çok konuştuğunu söyleyebilirsin. Kalıcı bir eğilimi değerlendirmek için farklı günlerde ve benzer fırsatlar sunan ortamlarda yeni gözlemler gerekir."
  }
};
