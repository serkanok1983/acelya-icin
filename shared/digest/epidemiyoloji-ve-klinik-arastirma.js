window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["epidemiyoloji-ve-klinik-arastirma"] = {
  "moments": {
    "Bir basit rastgele atama": {
      "at": 875,
      "question": "Son üçgen hangi gruba giderse iki grup dengelenir?",
      "description": "A’da dört, B’de üç üçgen var. Son üçgen B’ye, son daire A’ya giderse dörder üçgen olur. Bu kurada kalan iki kişinin hangi yöne gittiğini izle."
    },
    "Özelliğe göre dengeli atama": {
      "at": 875,
      "question": "Ortada kalan iki kişinin yerlerini değiştirirsen üçgen sayıları değişir mi?",
      "description": "İki gruba da dört üçgen düştü. Sıradaki kişiler daireyle gösteriliyor. İkisi de yerini aldığında uzun parkuru seçenlerin payları eşit kalacak."
    }
  },
  "slug": "epidemiyoloji-ve-klinik-arastirma",
  "predict": "Son kişi yerini aldığında iki grupta kaçar üçgen olacak? Sekizer kişilik gruplarda üçgenlerin payı aynı olmak zorunda mı?",
  "transfer": {
    "prompt": "İki kütüphane teslim süresini değiştirdi. Yeni sürede kitapların çoğu kısa öykü, eski sürede çoğu uzun roman. Gecikme oranı %30’dan %20’ye indi. Yeni süre etkili diyebilir misin?",
    "answer": "Önce iki dönemdeki öykü ve romanları kendi içlerinde karşılaştır. İki dönemde de aynı tür dağılımını varsayarak oranları yeniden hesapla. Fark kaybolursa kitap türleri toplam sonucu açıklayabilir. Fark sürse bile okur grubu veya dönem de değişmiş olabilir."
  },
  "title": "Epidemiyoloji ve Klinik Araştırma: Sayarak Bilmek",
  "field": "İnsan Bedeni",
  "level": "Lise–Lisans",
  "minutes": 50,
  "tagline": "Sekizer kişilik iki yürüyüş grubu kura ile kuruluyor. Parkurların dağılımını değiştir, beklenen gecikmeyi hesapla ve bir klinik araştırmada kuranın neyi güvenceye aldığını sorgula.",
  "hook": "Kura kâğıtları önünde duruyor. İsimlerin yarısını hangi renge yazdığına sen karar verseydin iki grubun karşılaştırılabilirliğini ne etkilerdi?",
  "bigIdea": "İki grubun sonucunu karşılaştırırken <strong>başlangıçtaki dağılımı</strong> incele. Uygun bir kura, seçimden doğan yanlılığı önler. Her çekilişte bütün özelliklerin eşit dağılacağını garanti etmez.",
  "story": [
    "Gezinin sonunda A grubundan beş, B grubundan üç kişi gecikti. Görevli, “B’deki mola düzeni daha iyi” diyor. Onun yerinde olsan defterde ilk olarak hangi sütunu açardın? Kısa ve uzun parkurun süreleri çok farklıysa önce iki grupta kaçar yürüyüşçünün uzun yoldan geldiğini öğrenmek istersin.",
    "Şimdi iki grubun aynı mola düzenini kullandığı bir prova düşün. Uzun yol daha sık gecikmeye yol açıyor. Tek bir yürüyüşçünün yerini değiştirmek bile grubun beklenen gecikme oranını değiştirebilir. Birazdan bu etkiyi tek başına görebilmek için mola düzenini sabit tutacaksın.",
    "Klinik bir araştırmada da benzer bir ayrım var. Önceden bilinen bir özellik hem gruba seçilmeyi hem sonucu etkiliyorsa iki grubu doğrudan karşılaştırmak yanıltabilir. Kurayla atamada ise özelliğin dengesiz dağılması şans eseri olabilir. Ayrımı yapabilmek için son tablonun yanında grupların nasıl kurulduğunu da okumak gerekir."
  ],
  "core": [
    {
      "heading": "Kurayı kim yönetiyor?",
      "body": "Gelecek atamayı bilen bir görevli katılımcıları sıraya dizerken sonucu etkileyebilir. <strong>Atamanın gizlenmesi</strong> bu yüzden önemlidir. Atamadan sonra hangi grubu kimin bildiği ise ayrı bir sorudur.",
      "more": "Kura, denge ve körleme",
      "further": [
        "Önce uzun, sonra kısa yolu seçenler arasında ayrı ayrı kura çekip her birinden dörder kişi ayırabilirsin. Parkur açısından denge kurulur. Yürüme hızı gibi başka özellikler farklı kalabilir. Sonuçları kaydeden kişi grup adlarını görmezse beklentisinin ölçümü etkilemesi de güçleşir. Bu, körlemenin bir örneğidir."
      ],
      "advancedFormula": true,
      "formula": "SS(U farkı) ≈ √(p(1 − p)·(1/n₁ + 1/n₀)) ∝ 1/√n",
      "formulaNote": "Aynı özelliğin görülme olasılığı p olan bağımsız iki grupta oran farkının yaklaşık standart sapması. Sekiz üçgeni paylaştırdığın küçük ve sabit toplulukta kesin hesap için örnekleme düzenini de hesaba katmalısın."
    },
    {
      "heading": "Kaç kişi arasından kaç olay?",
      "body": "Yürüyüş sona erdiğinde A’da 8 kişiden 5’i, B’de 8 kişiden 3’ü gecikmiş olsun. Aynı süre içinde gözlenen riskler %62,5 ve %37,5. Aradaki <strong>risk farkı</strong> 25 yüzde puanı. Riskleri bölersen 5/3, yani yaklaşık 1,67 bulursun.",
      "more": "Gecikenleri kime bölüyorsun?",
      "further": [
        "A’da beş gecikene karşılık üç zamanında varan kişi var. Bu 5/3 oranına <em>odds</em> denir. B’de aynı oran 3/5. İki odds değerinin oranı 25/9, yaklaşık 2,78 çıkar. Olay yaygınsa bunu göreli risk diye okumak büyük fark yaratır."
      ],
      "advancedFormula": true,
      "formula": "RR = [a/(a+b)] / [c/(c+d)], OR = ad/(bc)",
      "formulaNote": "a ve b ilk gruptaki, c ve d ikinci gruptaki olay olan ve olmayan kişi sayılarıdır. Göreli risk RR ile odds oranı OR farklı paydalar kullanır."
    },
    {
      "heading": "Parkur hangi durumda fark yaratır?",
      "body": "Uzun yolda gecikme daha yaygınsa daha çok uzun yol yürüyen bir grupta beklenen oran yükselir. İki yolda da gecikme olasılığını eşitle. Şimdi gruplar arasında birini takas etmek beklenen oranı değiştiriyor mu?",
      "more": "İki gruba aynı ağırlıkları verirsen",
      "further": [
        "Her parkurdaki sonuçları ayrı hesapla. Sonra iki grup için de yarı yarıya kısa ve uzun parkur varsay. Bu <strong>standartlaştırma</strong> iki gruba aynı karışımda bakmanı sağlar. Yol seçimi hem gruba atamayı hem sonucu etkiliyorsa karıştırıcı rol oynayabilir. Sırf kurada farklı dağılmış olması bunu kanıtlamaz."
      ],
      "advancedFormula": true,
      "formula": "Ortak dağılımdaki risk = w<sub>uzun</sub> · r<sub>uzun</sub> + w<sub>kısa</sub> · r<sub>kısa</sub>",
      "formulaNote": "Her grup için parkurlardaki riskleri aynı ağırlıklarla topla. Sonra elde ettiğin iki toplamı karşılaştır. Her parkurda her gruptan gözlem gerekir."
    },
    {
      "heading": "Listeyi ne zaman hazırladın?",
      "body": "Yola çıkan herkesi izlersen her parkurda kaç kişinin geciktiğini hesaplayabilirsin. Bitişte özellikle beş geciken ve beş zamanında gelen kişi seçersen bu on kişinin yarısı seçimin gereği gecikmiştir. Tüm yürüyüşçülerin riskini buradan okuyamazsın.",
      "more": "Epidemiyolojide dört soru",
      "further": [
        "Bir anda kimlerde bir durum var? Kesitsel çalışma. Bir başlangıç grubunda zamanla kaç yeni olay oldu? Kohort. Olay yaşayanlarla yaşamayanların geçmişleri nasıl farklı? Vaka-kontrol. Gruplara kurayla verilen iki uygulamanın sonuçları nasıl farklı? Randomize çalışma. Birden fazla çalışmayı birleştirmeden önce aynı soruyu yanıtladıklarını denetle."
      ],
      "advancedFormula": true,
      "formula": "ln RR<sub>birleşik</sub> = Σ wᵢ ln RRᵢ / Σ wᵢ, wᵢ = 1/SHᵢ²",
      "formulaNote": "Ortak etki varsayan bir meta-analizde logaritmik göreli riskler varyanslarının tersiyle ağırlıklandırılabilir. SH, ilgili logaritmik tahminin standart hatasıdır."
    },
    {
      "heading": "Aynı gezide sonuç yine böyle çıkar mı?",
      "body": "Her parkurda gecikme olasılığı sabit kalsa bile aynı geziyi tekrarladığında başka sayılar görebilirsin. Daha büyük gruplar rastlantısal dalgalanmayı genellikle azaltır. Sistemli ölçüm hataları ise kalabilir.",
      "more": "Güç neyi anlatır?",
      "further": [
        "Belirli bir fark gerçekten varsa, seçtiğin sınama bu farkı ne sıklıkla saptar? Bu olasılığa güç denir. Yalnız anlamlı sonuç veren küçük çalışmaları okursan şans eseri büyük görünen farklarla daha sık karşılaşabilirsin."
      ],
      "advancedFormula": true,
      "formula": "n = (z<sub>1−α/2</sub> + z<sub>1−β</sub>)²·[p₀(1−p₀) + p₁(1−p₁)] / (p₀ − p₁)²",
      "formulaNote": "İki bağımsız eşit büyüklükte grupta iki yanlı sınama için grup başına yaklaşık kişi sayısı. α birinci tür hata olasılığı, 1 − β güç, p₀ ve p₁ varsayılan risklerdir. Küçük örneklemlerde bu yaklaşım yanıltabilir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#iz-atolyesi\">Parkur dağılımını değiştir.</a> Ardından yapay verilerde grup seçimini, risk ölçüsünü ve belirsizliği ayrı ayrı incele. Sayılar kişisel sağlık kararlarında kullanılamaz.",
    "experiments": [
      {
        "title": "Kontrol sayısını ikiye katla",
        "predict": "Sonuca bakarak kişi seçtiğinde gerçek riski tablodan okuyabilir misin?",
        "do": "Ölçüler ve 2×2 tablo bölümünde vaka-kontrol seçeneğini aç. Sağ sütunu iki katına çıkar. Ardından veri kaynağını kohort olarak değiştir.",
        "observe": "OR ile satır oranlarını karşılaştır. Tablonun hangi yorumunda RR hesabına izin veriliyor?",
        "explain": "Sağ sütundaki iki sayı aynı katsayıyla çarpıldığı için çapraz çarpımların oranı değişmez. Vaka-kontrol örneklemesinde satır toplamları risk altındaki topluluğu temsil etmeyebilir.",
        "id": "deney-vaka-kontrolde-or-kipirdamaz-risk-ucar"
      },
      {
        "title": "Gruplara aynı ağırlığı ver",
        "predict": "Her iki katmanda riskler eşitken toplamdaki riskler farklı olabilir mi?",
        "do": "Karıştırıcı ve yanlılık bölümünde Sahte ilişki örneğini aç. Önce her katmandaki oranı oku, sonra kaba ve standartlaştırılmış sonuçları karşılaştır.",
        "observe": "Aynı ağırlıkları kullandığında hangi tahmin katmanlardaki ortak sonuca yaklaşıyor?",
        "explain": "Gezi örneğinde uzun yolun payı nasıl fark yarattıysa burada da katmanların ağırlıkları toplamı değiştiriyor.",
        "id": "deney-etkisi-sifir-olan-maruziyete-iki-kat-risk"
      },
      {
        "title": "Bir kura ile bin kurayı karşılaştır",
        "predict": "Her denemede denge kurulamıyorsa çok sayıda kuranın ortalaması ne gösterir?",
        "do": "Randomizasyon ve körleme bölümünde rastgele atamayı seç. Kişi sayısını artırıp dağılımların merkezini ve genişliğini karşılaştır. Ardından hekim seçeneğini aç.",
        "observe": "Risk etkeninin gruplar arasındaki farkı sıfırın çevresine mi yayılıyor, yoksa belli bir yöne mi kayıyor?",
        "explain": "Rastgele atamada farklar iki yönde de oluşabilir. Seçim risk etkenine bağlı olduğunda ortalama fark sürebilir.",
        "id": "deney-kim-tedaviyi-secerse-ona-gore-yalan"
      },
      {
        "title": "Hangi çalışmalar göze çarpıyor?",
        "predict": "Yalnız anlamlı bulunan küçük çalışmaları okursan etki olduğundan büyük görünebilir mi?",
        "do": "Güç bölümünde Küçük deneme ve Planlanan n örneklerini sırayla aç. Gücü ve anlamlı sonuçlar içindeki tahminleri karşılaştır.",
        "observe": "Hangi örnekte daha çok sonuç süzgecin dışında kaldı? Kalanların tahmini modeldeki etkiye ne kadar yakın?",
        "explain": "Gürültü yüksekse sınırı aşan sonuçlar arasında rastlantıyla büyümüş tahminler öne çıkabilir.",
        "id": "deney-kucuk-deneme-buyuk-ve-yanlis-masal"
      }
    ]
  },
  "wow": [
    {
      "title": "Yüzde mi, yüzde puanı mı?",
      "body": "Gecikenlerin oranı %25’ten %50’ye çıkarsa artış 25 yüzde puanıdır. Başlangıca göre artış ise %100. Aynı değişimi anlatan iki farklı sayı gördüğünde paydanın ne olduğunu sor."
    },
    {
      "title": "Kura ile eşitlik ne sıklıkta gelir?",
      "body": "Sekiz üçgenle sekiz daireden sekiz kişilik A grubunu seçmenin 12 870 yolu var. Dörder şekil seçmenin 70 × 70 = 4 900 yolu var. Her grup eşit olasılıklıysa tam denge yaklaşık %38 olasılıkla gelir."
    },
    {
      "title": "İki grubu tek tek geçip toplamda geride kalmak",
      "body": "A’nın gecikme oranı kısa yolda %10, uzun yolda %70 olsun. B’de aynı oranlar %20 ve %80. A’nın onda dokuzu, B’nin onda biri uzun yoldaysa toplam oranlar %64 ve %26 çıkar. Bu tersine dönüş Simpson paradoksuna örnektir."
    }
  ],
  "worked": {
    "title": "Şeritte yarım kişi mi var?",
    "prompt": "Uzun parkurda gecikme olasılığı %75, kısa parkurda %25. A’da beş uzun, üç kısa parkur yürüyüşçüsü var. İki gruba da aynı mola veriliyor. B’deki sayılar tersine dönüyor. Beklenen fark kaç yüzde puanı?",
    "steps": [
      "A’daki beş uzun yol yürüyüşçüsünden beklenen gecikme sayısı 5 × 0,75 = 3,75. Kısa yolu seçenler için 3 × 0,25 = 0,75.",
      "Toplam 4,5. Sekize bölünce %56,25 elde edersin. Aynı koşullarda çok sayıda gezi yapılsaydı gezi başına ortalama 4,5 gecikme beklerdin.",
      "B’de 3 × 0,75 + 5 × 0,25 = 3,5 gecikme beklersin. Sekize bölünce %43,75 çıkar.",
      "Beklenen oranlar arasındaki fark 56,25 − 43,75 = 12,5 yüzde puanı. İki yürüyüşçüyü takas ederek her gruba dört uzun ve dört kısa yol ver."
    ],
    "result": "Başlangıçta A’nın beklenen gecikme oranı B’ninkinden 12,5 yüzde puanı yüksekti. Takastan sonra iki grupta da %50 oldu. Yine de tek bir gezide her gruptan tam dört kişinin gecikeceğini söyleyemeyiz."
  },
  "misconceptions": [
    {
      "myth": "Gruplar eşit büyüklükteyse her özellik dengelenmiştir.",
      "truth": "Sekizer kişilik iki grupta beş ve üç üçgen bulunabilir. Grup toplamları ile belirli bir özelliğin payı ayrı bilgilerdir."
    },
    {
      "myth": "Kurada başlangıç farkı çıktıysa kuraya müdahale edilmiştir.",
      "truth": "Tek kurada gözlenen farkın şans eseri oluşması mümkündür. Seçim yanlılığını araştırmak için sıranın üretildiği ve gizlendiği yöntemi de incele."
    },
    {
      "myth": "Bir sonuç anlamlı çıkmadıysa iki uygulama eşdeğerdir.",
      "truth": "Küçük örneklemde önemli bir farkı kaçırabilirsin. Eşdeğerlik için kabul edilebilir farkı önceden belirleyip belirsizlik aralığını bu sınırlara göre değerlendir."
    }
  ],
  "glossary": [
    {
      "term": "Göreli risk (RR)",
      "definition": "Aynı süre içinde bir gruptaki olay riskinin karşılaştırma grubundaki riske oranı. RR = 1 ise gözlenen riskler eşittir."
    },
    {
      "term": "Olasılık oranı (OR)",
      "definition": "Bir gruptaki olay olma olasılığının olmama olasılığına oranına odds denir. OR, iki grubun odds değerlerinin oranıdır."
    },
    {
      "term": "NNT / NNH",
      "definition": "Belirli bir sürede ortalama bir ek yarar veya zararla ilişkili kişi sayısı. Mutlak risk farkının tersine dayanır."
    },
    {
      "term": "Yaygınlık ve sıklık",
      "definition": "Yaygınlık belirli bir anda mevcut olguların payını, insidans ise belli bir süre içinde ortaya çıkan yeni olguları anlatır."
    },
    {
      "term": "Karıştırıcı",
      "definition": "Hem gruba seçilmeyi veya maruziyeti hem de sonucu etkileyerek karşılaştırmayı yanıltabilen ortak neden."
    },
    {
      "term": "Randomize kontrollü çalışma (RKÇ)",
      "definition": "Katılımcıların karşılaştırılan uygulamalara rastgele atandığı çalışma."
    },
    {
      "term": "Niyet-tedavi (ITT)",
      "definition": "Katılımcıları uygulamaya uyumlarından bağımsız olarak başta atandıkları gruplarda değerlendirme ilkesi."
    },
    {
      "term": "Güç",
      "definition": "Belirtilen büyüklükte bir etki gerçekten varken sınamanın bunu saptama olasılığı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sonuçları atandıkları gruplarda incelenen katılımcılar ile yalnız plana uyan katılımcılar aynı topluluk olmayabilir. Örneğin yorgun düşenler mola düzeninden vazgeçiyorsa onları dışarıda bırakmak başlangıçtaki rastgele atamanın sağladığı karşılaştırmayı bozabilir.",
      "Bir klinik çalışma raporunda kaç kişinin atandığını, kaçının takibi tamamladığını ve analize kimlerin girdiğini bul. Bir gruptan daha çok kayıp varsa eksik sonuçların yorumu hangi yönde değiştirebileceğini sor. CONSORT akış şeması bu sayıları izlemene yardım eder."
    ],
    "topics": [
      "Biyoistatistik",
      "Lojistik regresyon",
      "Sağkalım çözümlemesi",
      "Nedensel çıkarım",
      "Klinik araştırma yöntemleri",
      "Meta-analiz",
      "Araştırma etiği"
    ]
  },
  "quiz": [
    {
      "question": "A’da altı uzun ve iki kısa yol yürüyüşçüsü var. Uzun yolda %75, kısa yolda %25 gecikme olasılığıyla beklenen oran kaçtır?",
      "options": [
        "%50",
        "%62,5",
        "%75"
      ],
      "answer": 1,
      "explanation": "Beklenen sayı 6 × 0,75 + 2 × 0,25 = 5. Sekize bölünce %62,5 çıkar. Sürgüde altı üçgen seçip denetle."
    },
    {
      "question": "İki yolda da gecikme olasılığı %50 ise yürüyüşçüleri takas etmek neyi değiştirir?",
      "options": [
        "Gruptaki parkur dağılımını",
        "Beklenen gecikme oranını",
        "Her gruptaki kişi sayısını"
      ],
      "answer": 0,
      "explanation": "Her simge artık iki nokta taşıyor. Şekillerin sayıları değişse de sekiz kişinin toplam nokta sayısı 16 kalır."
    },
    {
      "question": "Araştırmacı özellikle 20 geciken ve 20 zamanında gelen kişi seçiyor. Bu 40 kayıttan tek başına neyi öğrenemezsin?",
      "options": [
        "Örneklemdeki uzun yol sayısını",
        "Gecikenler arasındaki kısa yol payını",
        "Bütün yürüyüşçülerin gecikme riskini"
      ],
      "answer": 2,
      "explanation": "Örneklemde gecikenlerin payını araştırmacı sabitledi. Gerçek risk için yürüyüşe başlayanların tamamı hakkında bilgiye ihtiyacın var."
    }
  ],
  "next": [
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Örneklem büyüdüğünde belirsizlik aralığı nasıl değişir?"
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Bir koşullu olasılığın yönünü değiştirince neden farklı bir sayı elde edersin?"
    },
    {
      "href": "regresyon-ve-korelasyon.html",
      "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      "why": "Parkurla birlikte birden fazla özelliği aynı hesapta nasıl tutarsın?"
    },
    {
      "href": "salgin-modelleri-sir.html",
      "title": "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar",
      "why": "Yeni olay sayısı zaman içinde başka kişilerin durumuna bağlıysa ne değişir?"
    }
  ],
  "sources": [
    {
      "title": "CONSORT 2025 · Rastgele atama ve denge",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11995452/",
      "note": "Küçük örneklerde başlangıç farkları, tabakalara ayırma ve grupların büyüklüğünü dengeleme üzerine açıklamalar."
    },
    {
      "title": "CDC · The Field Epidemiology Manual, Analyzing and Interpreting Data",
      "url": "https://www.cdc.gov/field-epi-manual/php/chapters/analyze-interpret-data.html",
      "note": "Çalışma türüne göre risk, odds ve katmanlı karşılaştırmaları açıklayan alan kılavuzu."
    },
    {
      "title": "Medical Research Council · Streptomycin Treatment of Pulmonary Tuberculosis (1948)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2091872/",
      "note": "Denemenin özgün raporu. Tedavi gruplarının rastgele sayılarla belirlenmesi ve atamanın kapalı zarflarla gizlenmesi (İngilizce)."
    },
    {
      "title": "Dünya Tabipler Birliği · Helsinki Bildirgesi (2024)",
      "url": "https://www.wma.net/policies-post/wma-declaration-of-helsinki/",
      "note": "İnsan katılımcılarla yapılan tıbbi araştırmalarda aydınlatılmış onam, etik kurul incelemesi ve risk ile yararın değerlendirilmesi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sekizer kişilik iki grubu karşılaştırmak adil mi?",
    "intro": "Okul gezisinde herkes kısa ya da uzun yolu seçti. Şimdi iki farklı mola düzenini denemek için kura çekiliyor. A grubunda daha çok geciken olursa hemen mola düzenini mi değiştirirsin? Önce kimin hangi yoldan geldiğini öğrenmek ister miydin?",
    "lens": "Üçgenler uzun yolu, daireler kısa yolu seçti. Son iki kişi gruplara katılmadan önce dur. Kalan şekiller dağılımı eşitleyebilir mi?",
    "practice": "Bir yürüyüşçüyü öteki grupla takas et",
    "takeaway": "Kura, kimin hangi gruba gireceğini araştırmacının seçiminden ayırır. Küçük bir grupta başlangıç farkları kalabilir. Bir sonucu yorumlarken kimlerin karşılaştırıldığını, hangi sürede kaç olay gözlendiğini ve belirsizliğin ne kadar olduğunu birlikte sor."
  }
};
