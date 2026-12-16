window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["karar-ve-bilissel-yanliliklar"] = {
  "slug": "karar-ve-bilissel-yanliliklar",
  "predict": "Seçtiğin koşulda boş dilimi olmayan bir çark var mı? Daha yüksek ortalama hangi çarkta olacak?",
  "transfer": {
    "prompt": "Bir yarışmada A kutusunda altı eş kartın dördü 12 bilet, ikisi sıfır veriyor. B kutusundaki her kart 7 bilet veriyor. Önce 7 biletlik bir gösteriye girmek, sonra sınıfın toplam bilet sayısını artırmak istiyorsun. Oyuna girme şansını yarıya indiren ortak bir kura seçimini etkiler mi?",
    "answer": "Gösteri için B’yi seçerim. Şansım önce 1, ortak kuradan sonra 1/2. A ile bu şans önce 4/6, sonra 2/6. Beklenen toplamı büyütmek içinse A’yı seçerim. Ortalama bilet sayıları 8 ve 7 iken 4 ve 3,5 olur. İki hedef farklı seçimler getirdi. Her hedef kendi içinde sırasını korudu."
  },
  "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "İki çarktan birinde ödül daha büyük, öbüründe garanti var. Dört zarftan birini kapatınca hangi gerekçeyle seçimini değiştirirsin?",
  "hook": "Bir şenlikte tek oyun hakkın var. 3.000 puanla istediğin kutuyu alabiliyorsun. Vitrinin üst rafındaki kutuysa 3.500 puan. Görevli iki çarkı önüne sürüyor. Gözün hangi rafta?",
  "bigIdea": "Çarkın bütün dilimlerini hesaba katarsan beklenen puanı bulursun. Tek oyunda neye ulaşmak istediğini söylersen seçiminin gerekçesi anlaşılır. Bu iki soruyu ayrı tut.",
  "story": [
    "Şenlikte iki kardeş aynı sıraya girmiş. Duru, sadece 3.000 puanlık bir kutu istiyor. Arda ise 3.500 puanlık kutuyu gözüne kestirmiş. Duru bütün dilimleri dolu çarkı, Arda dört boş dilimi göze alarak ötekini seçiyor. Aynı olasılık tablosu ikisine de yetti. Farkı yaratan, vitrinde baktıkları raf.",
    "Daniel Kahneman ile Amos Tversky 1979’da yayımladıkları çalışmada katılımcılara varsayımsal para ödülleri sundu. Bir soruda çoğunluk kesin 3.000’i, iki kazanma olasılığı da dörtte bire indirilince çoğunluk 4.000 veren oyunu seçti. Çarklarımız bu soruların puanla kurulmuş bir uyarlaması.",
    "İki çoğunluk yüzdesini yan yana koy. Tam olarak kimlerin karar değiştirdiğini görebiliyor musun? Bunun için aynı kişinin iki seçimini eşleştiren kayıtlar gerekir. O kayıtlar olsa bile değişimin gerekçesini öğrenmek için oyuncuya hangi sonucu önemsediğini sormak iyi bir başlangıç olur."
  ],
  "core": [
    {
      "heading": "Tek çevirmede ne kazanabilirsin?",
      "body": "Sol çarkta 20 eş dilimin 16’sı 4.000 puan, dördü sıfır getiriyor. Bütün dilimlerin puanlarını topla ve 20’ye böl. Bulduğun 3.200, oyunun <strong>beklenen değeri</strong>. Üzerinde 3.200 yazan bir dilim ararsan bulamazsın.",
      "more": "Yirmi çevirmede bu ortalama tutar mı?",
      "further": "Her çevirmede olasılıklar aynı kalır ve çevirmeler bağımsız olursa uzun serilerde ortalamanın 3.200’e yakın olmasını beklersin. İlk yirmi çevirmede bir dilime birkaç kez rastlayabilirsin. Hesapta her dilime bir kez bakmak, olasılıkları eşit ağırlıklandırmanın bir yolu.",
      "advancedFormula": true,
      "formula": "16 × 4.000 / 20 + 4 × 0 / 20 = 3.200"
    },
    {
      "heading": "Kutunun fiyatı kararı değiştirir",
      "body": "Kutuyu almak için 3.000 puan yeterliyse ilk turda sağ çark işini garantiye alır. Fiyat 3.500’e çıkınca sağdaki hiçbir dilim yetmez. <strong>Fayda</strong>, bir sonucun senin için ne kadar değerli olduğunu anlatır.",
      "more": "Bir kutuyu almayı nasıl hesaba katarsın?",
      "further": "Kutuyu alınca faydaya 1, alamayınca 0 ver. Bu durumda beklenen fayda, kutuya ulaşma olasılığına eşittir. Her puana aynı değeri verseydin beklenen puanı en yüksek çarkı seçerdin. Başka bir oyuncunun önceliğini bilemeyiz.",
      "advancedFormula": true,
      "formula": "Beklenen fayda = her sonucun olasılığı ile faydasının çarpımlarının toplamı"
    },
    {
      "heading": "İki çarka da aynı kapıyı koy",
      "body": "Oyuna girme şansın dörtte bir olsun. Giremezsen iki seçimde de sıfır alıyorsun. Solda kazanma şansın %80’den %20’ye, sağda %100’den %25’e iner. Ortalamaların sırası korunur. Sağdaki garanti ise kaybolur.",
      "more": "Karar kuramında bağımsızlık ne demek?",
      "further": "Her iki seçeneği aynı olasılıkla ortak bir sonuca bağladığında tercih sırasını koruma koşuluna <strong>bağımsızlık</strong> denir. Beklenen fayda modelinde ortak sonuç iki hesaba da aynı katkıyı yapar. Sabit bir fayda ölçeğinde fark eski farkın dörtte biridir.",
      "advancedFormula": true,
      "formula": "Yeni fark = 0,25 × eski fark",
      "formulaNote": "Oyuna girme şansı sıfırsa iki seçeneğin de tek sonucu sıfırdır."
    },
    {
      "heading": "Garantiye nasıl bir ağırlık verdin?",
      "body": "%100’den %99’a inerken güvence kaybolur. %80’den %79’a inerken zaten var olan risk biraz büyür. İki düşüş de bir yüzde puanıdır. İlk düşüş kararda özel bir ağırlık taşıyabilir. <strong>Kesinlik etkisi</strong> bu farkla ilgilidir.",
      "more": "Beklenti kuramı neyi değiştiriyor?",
      "further": "Model, kazanç ve kayıpları bir başvuru noktasına göre değerlendirir. Ayrıca olasılıklara kararda farklı ağırlıklar verebilir. Örneğin kazanma olasılığı dörtte bire indiğinde ona verilen ağırlık tam dörtte bire inmeyebilir. Tek bir karardan bu ağırlıkları çıkaramazsın.",
      "advancedFormula": true,
      "formula": "Tek ödüllü oyunun değeri = w(p) × v(ödül)",
      "formulaNote": "Sıfır puanın başvuru noktası olduğu bu oyunda w karar ağırlığını, v öznel değeri gösterir."
    },
    {
      "heading": "İnandırıcı bir öykü olasılığı artırır mı?",
      "body": "Öykü kulübündeki birini düşün. “Okul gazetesinde yazıyor” ile “okul gazetesinde yazıyor ve şiir okuyor” ifadelerini karşılaştır. İkincisi kulağa daha tanıdık gelse de ek koşul, olası kişilerin sayısını ancak azaltabilir ya da aynı bırakabilir.",
      "more": "Seçimle yargının farkı nerede?",
      "further": "İki çark arasında karar verirken kendi hedefine başvurabilirsin. Aynı gruptan rastgele birini seçtiğinde iki özelliğe birden sahip olma olasılığı ise bu özelliklerden yalnızca birini şart koşan olasılığı aşamaz. Buradaki hata, kümeleri sayarak sınanabilir."
    }
  ],
  "lab": {
    "intro": "Zarflarda kullandığın gerekçeyi <strong>Seçimlerin</strong> bölümündeki iki soruyla karşılaştır. Atölyenin seçimleri sayfa yenilenince silinir. Defterine kaydettiğin yanıtlar tarayıcında kalır.",
    "experiments": [
      {
        "title": "Garanti ortadan kalkınca",
        "predict": "Zarf örneğindeki hedefini değiştirmeden aynı iki ödül arasında nasıl seçim yaparsın?",
        "do": "Seçimlerin bölümünde Kesinlik etkisi başlığındaki 3. ve 4. problemleri yanıtla. Her seçimini bir cümleyle gerekçelendir.",
        "observe": "İlkinde katılımcıların %80’i kesin ödülü seçmiş. İkincide %65’i daha büyük ödülü seçmiş. Bunlar iki sorunun ayrı ayrı sonuçları.",
        "explain": "Sıfır ihtimali hangi seçenekte ilk kez ortaya çıktı? Kararın değiştiyse bu ayrıntının rolünü düşün. Katılımcı yüzdeleri senin kararının doğruluğunu ölçmez.",
        "id": "deney-kesinlik-etkisini-kendinde-yakala"
      },
      {
        "title": "Aynı olasılığı iki biçimde oku",
        "predict": "Yalnız pozitif sonuçları incelemen isteniyor. Yüzdeleri kişi sayısına çevirince hangi grubu paydaya koyarsın?",
        "do": "Yargıların bölümündeki tarihsel mamografi problemini yanıtla. Öteki biçimi dene düğmesiyle yüzde ve kişi sayısı anlatımlarını karşılaştır.",
        "observe": "Kurmaca örnekte iki gruptan sırasıyla 8 ve 95 pozitif sonuç geliyor. Böylece 103 pozitif sonucun 8’i ilk gruptan. Oran yaklaşık %7,77.",
        "explain": "Soruda önce pozitif sonuçları seçtiğin için 8’i bu iki grubun toplamına bölersin. Yüzde biçimindeki küçük fark yuvarlamadan gelir. Bu sayılar bir akıl yürütme alıştırmasına aittir. Kişisel risk hesabı için kullanılamaz.",
        "id": "deney-ayni-bilgi-iki-bicim-mamografi"
      },
      {
        "title": "Ödüle tavan koyarsan",
        "predict": "Çok seyrek çıkan büyük bir ödül, oyuna girmek için ödenecek ücreti ne kadar değiştirir?",
        "do": "Beklenen fayda bölümünde St. Petersburg oyununu varsayılan ayarlarla aç. Risk yansız seçeneğini işaretle. Ardından kasayı 1.000.000 ile sınırla.",
        "observe": "Kuramsal beklenti sınırsız kasada sonsuz. Kasa sınırıyla yaklaşık 20,91’e iniyor. Benzetimde gördüğün sonlu ortalamayı kuramsal beklentiyle karşılaştır.",
        "explain": "Her ek atışın olasılığı yarıya inerken ödül iki katına çıkıyor. Tavan koyduğunda daha geç gelen sonuçlar artık daha büyük ödeme getirmiyor.",
        "id": "deney-sonsuz-beklenen-deger-yirmi-liralik-fiyat"
      },
      {
        "title": "Modelin bir varsayımını değiştir",
        "predict": "Olasılıkları doğrudan kullanan bir model iki çarkın sırasını tersine çevirebilir mi?",
        "do": "Beklenti kuramı bölümünde Tversky–Kahneman 1992 ayarlarını aç. Problem 3 ve 4 satırlarını karşılaştır. Sonra Ağırlıksız düğmesine bas.",
        "observe": "İlk ayarda modelin tercihi iki soru arasında değişiyor. Ağırlıkları kaldırdığında aynı ödülü veren seçenek iki soruda da öne çıkıyor.",
        "explain": "Ödülün öznel değerini sabit tuttuğunda olasılıkların ortak bir sayıyla çarpılması iki değerin farkını da aynı oranda küçültür. Modelin yeni bir seçimi öngörüp öngöremediğini ayrıca sınamak gerekir.",
        "id": "deney-hangi-bilesen-hangi-etkiyi-uretir"
      }
    ]
  },
  "wow": [
    {
      "title": "Ortalama dilimlerin arasında",
      "body": "800 puanlık ortalamayı tek çevirmede elde edemezsin. Tam bu ortalamaya ulaşan beş oyunluk bir seri kurabilirsin. Bir kez 4.000, dört kez sıfır yeter."
    },
    {
      "title": "Kapalı zarfın inceliği",
      "body": "Dört zarftan üçünü kapatınca solda kazanma ihtimali 60, sağda 75 yüzde puanı azaldı. İki olasılığın da dörtte üçü gitti."
    },
    {
      "title": "Dört dolu dilimin başa baş fiyatı",
      "body": "Sağda beş dilim 3.000 veriyorsa soldaki dört dilimin her biri 3.750 verdiğinde ortalamalar eşitlenir. Yine de kazanma sıklıkları farklı kalır."
    }
  ],
  "worked": {
    "title": "Dört zarftan yalnız biri açık",
    "prompt": "Dört zarftan birini eşit şansla çekiyorsun. Açık zarf gelirse seçtiğin beş eş dilimli çarkı çeviriyorsun. Solda dört dilim 4.000, sağda beş dilim 3.000 puan veriyor. Kapalı zarf ya da boş dilim sıfır getiriyor. Sağ çarkın daha sık kazandırması ortalamada öne geçmesine yeter mi?",
    "steps": [
      "Çarkı her durumda çevirdiğini, kapalı zarf çıktıysa sonucu sildiğini düşün. Dört zarf ve beş dilim, 20 eş olasılıklı sonuç verir.",
      "Açık zarfın sol çarkla eşleştiği beş durumdan dördünde ödül var. Ortalama 4 × 4.000 / 20 = 800 puan.",
      "Sağ çarkta beşinin beşi de ödüllü. Ortalama 5 × 3.000 / 20 = 750 puan. Sağdaki fazladan ödül, öteki dört ödülün her birindeki 1.000 puanlık farkı kapatmıyor."
    ],
    "result": "Ortalama solda 50 puan daha yüksek. Yalnız 3.000 puanlık kutuyu almak istiyorsan sağdaki beş şans daha cazip. Şimdi bütün zarfları açıp iki hesabı da yeniden sına."
  },
  "misconceptions": [
    {
      "myth": "Daha sık kazandıran çarkın ortalaması daha yüksektir.",
      "truth": "Sağ çark beş kez 3.000 verirken sol çark dört kez 4.000 veriyor. Sıklıkla birlikte ödül miktarını da hesaba kat."
    },
    {
      "myth": "Çoğunluk neyi seçtiyse onu seçmeliyim.",
      "truth": "Çoğunluk oranı bir grubun davranışını özetler. Senin amacına hangi seçimin hizmet ettiğini göstermek için o amacı belirtmek gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Beklenen fayda",
      "definition": "Sonuçların faydalarının olasılıklarla ağırlıklı toplamı; von Neumann–Morgenstern aksiyomlarına uyan tercihler bu değeri en büyük yapan seçimle temsil edilir."
    },
    {
      "term": "Bağımsızlık aksiyomu",
      "definition": "İki seçeneği aynı üçüncü seçenekle aynı oranda karıştırmanın aralarındaki tercihi değiştirmemesi gerektiğini söyleyen ilke."
    },
    {
      "term": "Kesinlik eşdeğeri",
      "definition": "Bir kumarla aynı faydayı veren kesin tutar; beklenen değerle arasındaki fark risk primidir."
    },
    {
      "term": "Kesinlik etkisi",
      "definition": "Kesin bir sonucun, aynı oranda azaltılmış iki olasılık arasındaki farka göre orantısız ağır basması."
    },
    {
      "term": "Kayıptan kaçınma",
      "definition": "Kayıpların aynı büyüklükteki kazançlardan daha ağır tartılması; beklenti kuramında λ katsayısıyla ölçülür."
    },
    {
      "term": "Çerçeveleme etkisi",
      "definition": "Aynı sonuçların kazanç ya da kayıp olarak anlatılmasına göre tercihin değişmesi."
    },
    {
      "term": "Taban oranı yanılgısı",
      "definition": "Bir kanıtı değerlendirirken olayın genel sıklığını (taban oranını) yok sayma ya da hafife alma eğilimi."
    },
    {
      "term": "Sınırlı akılcılık",
      "definition": "Karar vericinin bilgisinin, zamanının ve hesap gücünün sınırlı olduğunu kabul eden ve akılcılığı bu sınırlar içinde tanımlayan yaklaşım."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Aynı kişilere iki çarkı farklı sırayla sunan bir çalışma tasarla. Ödülleri değiştirmeden önce hangi seçimin hangi koşulda değişeceğini yaz. Kaç kişinin sağdan sola, kaç kişinin soldan sağa geçtiğini ayrı say. Bu tablo, iki toplam yüzdenin gizlediği değişimleri gösterir.",
      "Davranışsal iktisatta beklenen fayda ve beklenti kuramını aynı veriye uygulayabilirsin. Bir modeli ayarlamak için kullandığın seçimleri ayrı tut. Modelin daha önce görmediği ödüllerdeki tahminlerini karşılaştır."
    ],
    "topics": [
      "Beklenen fayda ve risk kaçınması",
      "Davranışsal iktisat",
      "Karar verme psikolojisi",
      "Bayes kuralı",
      "Sınırlı akılcılık",
      "Etki büyüklüğü ve güç",
      "Önceden kayıt ve meta-analiz"
    ]
  },
  "quiz": [
    {
      "question": "4.000 ya da sıfır veren çarkın beklenen değeri 800 puan. Tek oyunda 800 puan kazanma olasılığın nedir?",
      "options": [
        "%20",
        "%0",
        "%80"
      ],
      "answer": 1,
      "explanation": "800 puan hiçbir dilimde yazmıyor. %20, 4.000 puan alma olasılığıdır."
    },
    {
      "question": "Sağ çarkta her açık zarf 3.000 puan getiriyor. Dört eş olasılıklı zarftan üçü açık. Ne kesin?",
      "options": [
        "Çarkı çevirebilirsem 3.000 alırım.",
        "Oyuna başlayınca 3.000 alırım.",
        "Dört oyunun üçünde kazanırım."
      ],
      "answer": 0,
      "explanation": "Birinci cümle açık zarf koşulunu içeriyor. Oyunun başında hâlâ dörtte bir sıfır ihtimali var."
    },
    {
      "question": "İlk turda sağ çarkı, ikinci turda sol çarkı seçen bir oyuncu hakkında ne söyleyebiliriz?",
      "options": [
        "Puanları yanlış topladı.",
        "Kesin olarak riskten kaçınıyor.",
        "Tercih sırası değişti. Nedenini ayrıca sormalıyız."
      ],
      "answer": 2,
      "explanation": "Sıra değiştiğinde aynı hedefi koruyup korumadığını, garantiyi nasıl değerlendirdiğini ve soruyu nasıl anladığını araştırabiliriz."
    }
  ],
  "next": [
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Mamografi probleminin hesabı burada açılır: tanı testinde taban oranı, koşullu olasılık ve önselden sonsala ardışık güncelleme."
    },
    {
      "href": "oyun-kurami.html",
      "title": "Oyun Kuramı: Nash Dengesi, Minimaks ve İşbirliğinin Evrimi",
      "why": "Tek kişilik kararlardan stratejik kararlara: senin en iyi seçimin rakibinin seçimine bağlı olunca akılcılık ne demektir?"
    },
    {
      "href": "algi-psikolojisi.html",
      "title": "Algı Psikolojisi: Yanılsamalar, Eşikler, Sinyal Saptama ve Tepki Süresi",
      "why": "Yine denek sensin: yanılsamalar, Weber oranı ve sinyal saptamada ölçüt; yargıdaki yanlılığın algıdaki karşılıkları."
    },
    {
      "href": "felsefi-dusunce-deneyleri.html",
      "title": "Felsefi Düşünce Deneyleri: Tramvay, Theseus, Çin Odası, Mary ve Peçe",
      "why": "Sezgiler kanıt mı? Tramvay, Çin odası ve cehalet peçesinde kendi yanıtlarını ver, yayımlanmış verilerle ve itirazlarla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Decision Theory",
      "url": "https://plato.stanford.edu/entries/decision-theory/",
      "note": "Von Neumann–Morgenstern (1944) temsil teoremi ve dört aksiyom, bağımsızlık ve Allais paradoksunun normatif tartışması (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Bounded Rationality",
      "url": "https://plato.stanford.edu/entries/bounded-rationality/",
      "note": "Simon'un sınırlı akılcılığı, sezgisel yollar ve yanlılıklar programı, hızlı ve tutumlu sezgisel yollar ve iki okulun karşılıklı eleştirileri (İngilizce)."
    },
    {
      "title": "Wikipedia · Prospect theory",
      "url": "https://en.wikipedia.org/wiki/Prospect_theory",
      "note": "1979 kuramı, birikimli beklenti kuramına (1992) geçiş ve birinci derece baskınlık sorunu (İngilizce)."
    },
    {
      "title": "Wikipedia · Replication crisis",
      "url": "https://en.wikipedia.org/wiki/Replication_crisis",
      "note": "2015 Tekrarlanabilirlik Projesi (97 çalışmanın %36'sı, etkiler ortalama yarıya iner) ve çok laboratuvarlı tekrar projeleri (İngilizce)."
    },
    {
      "title": "Daniel Kahneman ve Amos Tversky · Prospect Theory",
      "url": "https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Behavioral_Decision_Theory/Kahneman_Tversky_1979_Prospect_theory.pdf",
      "note": "1979 tarihli makalede 3. ve 4. problemleri ve bunları izleyen bağımsızlık tartışmasını incele."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "İlk olasılıklar": {
      "at": 685,
      "question": "Sağdaki son dilimi boş bıraksaydık seçimini hangi gerekçeyle savunabilirdin?",
      "description": "Solda dört boş dilim var. Sağdaki sıranın son dilimi de ödül veriyor."
    },
    "Dörtte bir olasılık": {
      "at": 685,
      "question": "Sağ sıradaki fazladan bir dolu dilim, küçük ödülün farkını toplamda kapatıyor mu?",
      "description": "Solda her biri 4.000 puanlık dört, sağda her biri 3.000 puanlık beş ödüllü dilim var."
    }
  },
  "reading": {
    "question": "Dörtte bire inen iki şans, seçimini tersine çevirir mi?",
    "intro": "Bir oyun hakkın var. Soldaki çarkın ödülü 4.000 puan ama bazı dilimleri boş. Sağdaki her dilim 3.000 puan veriyor. Önce birini seç. Sonra iki çarkta da kazanma şansının eski değerinin dörtte birine indiğini düşün.",
    "lens": "Çarklar açılınca sıraların sağ uçlarına bak. İlk turda nerede boş dilim yok? İkinci turda o sıra hâlâ aynı güvenceyi veriyor mu?",
    "practice": "Çarklara bir zarf çekilişi ekle",
    "takeaway": "Önce neyi önemsediğini söyle. En yüksek ortalama, bir eşiği geçme şansı ve kesin bir ödül farklı seçimlere götürebilir. Fikrini değiştirince çarkta neyin değiştiğini, gerekçende neyin sabit kaldığını göster."
  }
};
