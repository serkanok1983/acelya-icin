window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["davraniscilik-ve-ogrenme-kuramlari"] = {
  "slug": "davraniscilik-ve-ogrenme-kuramlari",
  "title": "Davranışçılık ve Öğrenme Kuramları",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir ses ne zaman ipucu, bir sonuç ne zaman pekiştireç olur? Pavlov, Watson, Thorndike, Skinner ve Bandura’yı kurgusal görevler ve bir öğrenme eğrisiyle karşılaştır.",
  "hook": "Işık yandığında bir ödül bekliyorsun. Önceki denemelerden kalan beklenti 0,60. Bu turda ödül gelirse beklenti ne kadar yükselir? Peki, kapı açılmazsa ne kadar düşer? Sonuç ile beklenti arasındaki farkın yalnız dörtte birini hesaba kat.",
  "predict": "Bu denemeden sonra beklenti 0,60 değerinin ne kadar uzağına taşınacak?",
  "transfer": {
    "prompt": "Bir çocuk ağabeyini izleyerek kâğıttan kayık yapıyor. Arkadaşları beğenince ertesi gün birkaç kayık daha yapıyor. Bu öyküde iki ayrı öğrenme sürecini nasıl ayırırsın?",
    "answer": "Katlama sırasını modelden edinmesi gözlemsel öğrenmeye örnektir. Arkadaşlarının ilgisi de kayık yapma davranışının sonraki günlerde daha sık görülmesine yol açıyorsa olumlu pekiştirme işlevi görebilir. Her iki süreç aynı etkinlikte yer alabilir."
  },
  "bigIdea": "Birlikte gördüğümüz iki olay arasında nasıl bir bağ olduğunu anlamak için önce neyin neye bağlı olduğunu buluruz. Sonra da bu bağın ilerideki tepkileri nasıl etkilediğini ölçeriz.",
  "story": [
    "Ada bir bulmaca oyununda parlayan karoya basıyor ve kapı açılıyor. “Işık yanınca basmak gerekiyor” diyor. Bir sonraki odada aynı şeyi yapıyor. Kapı bu kez de açılıyor. Ada’nın önerisi işe yarıyor gibi görünüyor.",
    "Arkadaşı “Bir kez de olduğumuz yerde bekleyelim” diyor. Işık yanıyor. Kimse kıpırdamıyor. Üç saniye sonra kapı açılıyor. Ada önceki iki odada da ışıkla kapının açılması arasında üç saniye geçmiş olabileceğini düşünüyor.",
    "Bir sonraki odada neyi kaydederdin? Işığın yandığı saati, ayakların konumunu ve kapının açıldığı anı ayrı ayrı yazarsan karoya basmanın gerekli olup olmadığını sınayabilirsin. Odalar arasında kuralın değişmediğinden de emin olman gerekir."
  ],
  "core": [
    {
      "heading": "Bir işaret ne zaman haberci olur?",
      "body": "Bir ses, mama kabı gelmeden hemen önce tekrar tekrar duyulursa bir süre sonra tek başına salya tepkisi başlatabilir. <strong>Klasik koşullanma</strong> dediğimiz bu süreçte başlangıçta nötr olan ses, yiyeceği haber veren bir ipucuna dönüşür.",
      "more": "Ses sürer ama mama gelmezse",
      "further": "Sesin ardından defalarca mama gelmediğinde sese verilen tepki giderek zayıflayabilir. Buna sönme denir. Aradan zaman geçince tepkinin yeniden belirmesi, ilk öğrenmenin bütünüyle silindiği yorumunu zayıflatır."
    },
    {
      "heading": "Hareketin sonucunu izle",
      "body": "<strong>Edimsel koşullanmada</strong> bir davranışın sonucu, o davranışın ilerideki sıklığını etkiler. Düğmeye basınca kapı açılıyor ve oyuncu benzer kapılarda düğmeye daha sık basıyorsa açılma bir <strong>pekiştireç</strong> işlevi görüyor olabilir. Bunu anlamak için sonraki denemeleri de saymalıyız.",
      "more": "Olumsuz pekiştirme nasıl işler?",
      "further": "Bir tuşa basınca rahatsız edici ses kesiliyorsa ortamdan bir uyaran kalkar. Sonraki denemelerde aynı tuşa daha sık basılması olumsuz pekiştirmeye örnektir. Burada olumsuz sözcüğü uyaranın kaldırılmasını anlatır."
    },
    {
      "heading": "Sayı mı, zaman mı?",
      "body": "<strong>Sabit oran</strong> düzeninde her üç basışta bir puan alabilirsin. Hızlı basmak puanı erkene çeker. <strong>Sabit aralık</strong> düzenindeyse örneğin beş saniye dolunca puan alınabilir hâle gelir. Puanı almak için o anda ya da sonrasında düğmeye basman gerekir.",
      "more": "Sonraki tur ne zaman başlar?",
      "further": "İlk puanı 8. saniyede aldıysan sayaç o sırada yeniden başlar. Beş saniyelik düzende yeni puanı en erken 13. saniyedeki basışla alabilirsin."
    },
    {
      "heading": "Başkasını izleyerek öğrenmek",
      "body": "Bir oyuncu arkadaşının gizli bir geçidi açışını izliyor. Kendi sırası geldiğinde hareketleri ilk seferde doğru sırayla yapıyor. Bandura’nın ele aldığı <strong>gözlemsel öğrenme</strong> burada önemli bir olasılıktır. Oyuncu bu sırayı izlerken tek bir puan bile almamış olabilir.",
      "more": "Öğrenme ile yapmayı ayır",
      "further": "Çocuk hareketleri hatırladığı hâlde oyunu oynamak istemeyebilir. Sırayı anlatmasını istemek, hareketleri ne ölçüde öğrendiğini anlamanın bir başka yoludur."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "İlk iki deneme",
        "predict": "Başlangıç sıfırsa 0,5 katsayıyla iki eşleşmede nereye varırsın?",
        "do": "Katsayıyı 0,5, eşleşen denemeyi 2, tek ipucunu 0 yap.",
        "observe": "Beklenti ilk denemede 0,5, ikinci denemede 0,75 olur.",
        "explain": "Her deneme hedefle aradaki farkın yarısını kapatır."
      },
      {
        "title": "Sönme adımı",
        "predict": "0,75’ten sonra bir tek ipucu sunulursa ne olur?",
        "do": "Aynı ayarlarda tek başına ipucu sayısını 1 yap.",
        "observe": "Beklenti 0,375’e iner. Veri tablosunda üçüncü adımı aç.",
        "explain": "Hedef 0 iken fark bu kez beklentiyi aşağı doğru iter."
      },
      {
        "title": "Sebep değişince",
        "predict": "Kapı düğmeye bağlıysa hangi gözlem değişmeli?",
        "do": "Kapı panelinde edimsel ve gözlem seçeneklerini karşılaştır.",
        "observe": "Tepki sıklığı ile doğru sıra ölçümünün farklılığını bul.",
        "explain": "Sonucun eyleme bağlılığı ve model izleme ayrı değişkenlerdir."
      }
    ],
    "intro": "<a href=\"#eslesme\">Eşleşme modelinde</a> beklentiyi sıfırdan başlatıp sonuçların sırasını değiştir. <a href=\"#karsilastirma\">Öğrenme örneklerinde</a> ise her olayda davranışın sonucu değiştirip değiştirmediğini ara."
  },
  "wow": [
    {
      "title": "Sabit sayım, değişken zaman",
      "body": "Her üçüncü doğru tepkinin ödüllendiği bir düzen, tepkiler hızlandığında ödüllerin zaman aralığını kısaltabilir."
    },
    {
      "title": "Aralık saatle başlar",
      "body": "Aralık dolduğunda pekiştirmeye uygunluk oluşur. Sonucun ortaya çıkması için sonra bir tepki gerekir."
    },
    {
      "title": "Sönmede bağlam",
      "body": "Tepkideki azalma belleğin tümüyle silindiğini göstermez. Tepki zaman veya ortam değiştiğinde kısmen geri gelebilir."
    }
  ],
  "worked": {
    "title": "Aynı ışık, art arda iki farklı sonuç",
    "prompt": "Başlangıçta ödül beklentisi 0,60 olsun. Önce ödül geliyor, sonra gelmiyor. Model her seferinde beklentiyle sonuç arasındaki farkın dörtte biri kadar ilerliyor. Başladığımız yere döner miyiz?",
    "steps": [
      "Ödül geldiğinde hedef 1. Aradaki fark 1 − 0,60 = 0,40. Bunun dörtte biri 0,10. Yeni beklenti 0,70 olur.",
      "Ödül gelmediğinde hedef 0. Bu kez 0,70’ten başlıyoruz. Aradaki 0,70’lik uzaklığın dörtte biri 0,175 eder.",
      "İkinci adımı çıkar. 0,70 − 0,175 = 0,525. Başlangıcın 0,075 altına indik."
    ],
    "result": "İki adım birbirini götürmedi çünkü her adımın büyüklüğü o andaki beklentiye bağlıydı. Bu sayılar basitleştirilmiş bir modelin çıktılarıdır. Gerçek bir öğrenme deneyinde tepkileri ayrıca ölçmek gerekir."
  },
  "misconceptions": [
    {
      "myth": "Her ödül pekiştireçtir.",
      "truth": "Pekiştirme, öğrendiğimiz davranışın sonraki sıklığında bir artışla tanımlanır."
    },
    {
      "myth": "Sönmeyle önceki öğrenme tamamen silinir.",
      "truth": "Klasik koşullanma çalışmalarında tepki daha sonra veya farklı bağlamda yeniden ortaya çıkabilir."
    }
  ],
  "glossary": [
    {
      "term": "Koşullu uyaran",
      "definition": "Eşleşme sonrasında bir tepkiyle ilişkilendirilen ipucu."
    },
    {
      "term": "Pekiştirme",
      "definition": "Bir davranışın sonrasında gelecekteki sıklığını artıran sonuç düzeni."
    },
    {
      "term": "Sönme",
      "definition": "Koşullu ilişki veya pekiştirme düzeni değiştiğinde tepkinin azalması."
    },
    {
      "term": "Oran düzeni",
      "definition": "Pekiştirecin uygunluğunu tepki sayısına bağlayan düzen."
    },
    {
      "term": "Gözlemsel öğrenme",
      "definition": "Başka birinin davranışını ve sonuçlarını izleyerek edinilen bilgi veya davranış."
    }
  ],
  "bridge": {
    "body": [
      "Beklenti eğrisinin her adımında önceki tahmin yeni bilgiyle güncellenir. Bellek görevleri, davranış sıklığı dışındaki öğrenme ölçülerini karşılaştırmana yardım eder."
    ],
    "topics": [
      "Bellek",
      "Deney tasarımı",
      "Geri bildirim"
    ]
  },
  "quiz": [
    {
      "question": "Bir sesin ardından oyuncu hiçbir şey yapmasa da kapı açılıyor. Ses duyulunca oyuncu kapıya bakmaya başlıyor. Hangi bağ buna en iyi açıklamayı sunar?",
      "options": [
        "Bakışın kapıyı açması",
        "Sesin açılmayı haber vermesi",
        "Arkadaşın hareketinin taklit edilmesi"
      ],
      "answer": 1,
      "explanation": "Kapının açılması oyuncunun bakışına bağlı olmadığı için ses ile açılma arasındaki eşleşme öne çıkar."
    },
    {
      "question": "İlk basışlar 2, 4 ve 7. saniyelerde. Beş saniyelik sabit aralıkta ilk puan ne zaman gelir?",
      "options": [
        "7. saniyede",
        "5. saniyede",
        "4. saniyede"
      ],
      "answer": 0,
      "explanation": "Beş saniye dolduktan sonra gelen ilk basış 7. saniyededir. Sürenin dolması tek başına puan getirmez."
    },
    {
      "question": "Önceden mama haberini veren ses artık tek başına tekrarlanıyor. Salya tepkisi azalıyor. Bu sürecin adı nedir?",
      "options": [
        "Gözlemsel öğrenme",
        "Olumsuz pekiştirme",
        "Sönme"
      ],
      "answer": 2,
      "explanation": "Öğrenilmiş ipucunun ardından beklenen uyaran artık gelmiyor ve ipucuna verilen tepki zayıflıyor."
    }
  ],
  "reasoning": [
    {
      "title": "Sesi kesen tuş",
      "example": "Yapay görev. Hafif bir uyarı sesi çalarken bir katılımcı kare tuşa basar ve ses durur. Sonraki denemelerde kareye basma sayısı artar. Başka bir koşulda ses aynı sürenin sonunda tuşa bakılmaksızın kendiliğinden susar.",
      "prompt": "İlk koşulu olumsuz pekiştirme açısından gerekçelendir. İkinci koşuldaki hangi sonuç, davranış değişiminde tuş ile sesin kesilmesi arasındaki ilişkinin önemli olduğu yorumunu güçlendirir?",
      "model": "Tuşa basmayı sesin kesilmesi izliyor ve basma davranışı artıyor. Bu örüntü olumsuz pekiştirmeyle uyumlu. Ses kendiliğinden sustuğunda basma sayısı artmazsa iki koşul arasındaki fark, sesin tuşa bağlı kesilmesinin rolünü destekler. Her iki koşulda aynı artış görülürse tuşu deneme ve alışma gibi başka açıklamalar düşünülür."
    }
  ],
  "next": [
    {
      "href": "bellek-ve-ogrenme.html",
      "title": "Bellek ve Öğrenme: Unutma Eğrisi, Seri Konum, Çalışma Belleği, Yanlış Anılar",
      "why": "Tekrar, geri çağırma ve unutmayı incele"
    },
    {
      "href": "bilissel-psikoloji-ve-terapi.html",
      "title": "Bilişsel Psikoloji ve Bilişsel Terapi",
      "why": "Zihinsel süreçleri tepki süresiyle araştır"
    }
  ],
  "sources": [
    {
      "title": "I. Pavlov, Conditioned Reflexes, Birinci Ders",
      "url": "https://psychclassics.yorku.ca/Pavlov/lecture1.htm",
      "note": "Klasik koşullanmanın deney programı."
    },
    {
      "title": "E. Thorndike, Animal Intelligence, Bölüm 5",
      "url": "https://psychclassics.yorku.ca/Thorndike/Animal/chap5.htm",
      "note": "Etki yasasının tarihsel ifadesi."
    },
    {
      "title": "J. B. Watson, Psychology as the Behaviorist Views It (1913)",
      "url": "https://psychclassics.yorku.ca/Watson/views.htm",
      "note": "Gözlenebilir davranışa yönelen program."
    },
    {
      "title": "OpenStax, Edimsel Koşullanma",
      "url": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning",
      "note": "Skinner ve pekiştirme düzenleri."
    },
    {
      "title": "Bandura, Ross ve Ross, Transmission of Aggression (1961)",
      "url": "https://psychclassics.yorku.ca/Bandura/bobo.htm",
      "note": "Gözlemsel öğrenmenin tarihsel deney tasarımı."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Ödül yok": {
      "at": 690,
      "question": "Hareketli nokta başlangıçtaki 0,60 çizgisinin hangi tarafında? Neden?",
      "description": "Ödül gelmedi. Gerçekleşen değer beklentinin altında kaldığı için tahmin hatası negatif. Nokta 0,60’ın soluna doğru ilerliyor."
    },
    "Ödül var": {
      "at": 690,
      "question": "Ödül geldiğinde işaret neden 0,60’tan doğrudan 1’e sıçramıyor?",
      "description": "İşaret sağa ilerliyor. Model, gerçekleşen değerle beklenti arasındaki 0,40 farkın yalnızca dörtte birini ilk beklentiye ekliyor."
    }
  },
  "reading": {
    "question": "Işık yanınca mı kapı açılıyor, yoksa kapıyı sen mi açıyorsun?",
    "intro": "Bir oyunda ışık her yandığında birkaç saniye sonra kapı açılıyor. Başka bir oyunda kapıyı açmak için düğmeye basman gerekiyor. İlkinde bir işaret sana ne olacağını bildiriyor. İkincisinde ne olacağını yaptığın hareket değiştiriyor.",
    "lens": "Işığın ardından ödül geldiğinde ve gelmediğinde beklentinin 0,60 çizgisinden hangi yöne, ne kadar uzaklaştığını karşılaştır.",
    "takeaway": "Işık bir sonucu haber verebilir. Bir davranışın ardından gelen sonuç ise o davranışın tekrarlanma olasılığını değiştirebilir. İkisini ayırmak için “Hiçbir şey yapmasam da sonuç gelir mi?” diye sor.",
    "practice": "Puanı hangi basış getiriyor?"
  }
};
