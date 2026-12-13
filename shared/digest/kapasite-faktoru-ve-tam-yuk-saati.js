window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kapasite-faktoru-ve-tam-yuk-saati"] = {
  "slug": "kapasite-faktoru-ve-tam-yuk-saati",
  "predict": "Alttaki tesisin doldurduğu hücreleri birleştirsen kaç tam yük saati elde edersin?",
  "transfer": {
    "prompt": "Bir rüzgâr türbini bir gün boyunca hiç durmadan anma gücünün dörtte biriyle çalışıyor. Üretim kaydında altı tam yük saati görünmesi bir hata mı?",
    "answer": "Türbinin 24 saatte ürettiği enerjiyi tam güçte altı saatte üretebilirdin. Tam yük saati bu eşdeğer süreyi gösterir. Gerçek çalışma süresi 24 saat, kapasite faktörü ise yüzde 25’tir."
  },
  "title": "Kapasite Faktörü ve Tam Yük Saati",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir santral günün kaç saatinde çalıştıysa kapasite faktörü o paya mı eşittir? Kapasite faktörü, üretilen enerjinin bütün dönem boyunca anma gücünde üretilebilecek enerjiye oranıdır.",
  "hook": "Bir santral günün kaç saatinde çalıştıysa kapasite faktörü o paya mı eşittir? Kurulu gücü 2 MW olan iki üretim birimini bir gün izle.",
  "bigIdea": "Kapasite faktörü, üretilen enerjinin bütün dönem boyunca anma gücünde üretilebilecek enerjiye oranıdır. Çalışma süresi ve o süredeki güç birlikte değerlendirilir.",
  "story": [
    "Kurulu gücü 2 MW olan iki üretim birimini bir gün izle. İkisini de seçtiğin sayıda saat açık tut. Birincisi çalıştığı saatlerde tam güç, ikincisi bir megavat veriyor. Kalan saatlerde ikisi de üretmiyor. Hiç çalışılmadığında iki kapasite faktörü hangi değeri alır?",
    "İki tesisin yıllık üretimlerini karşılaştırırken dönem uzunluğunun ve güç biriminin kayıtlarda nasıl belirtildiğini kontrol et. Kurulu güç ve çıkış sabit kabul edilir. Bu oran arıza nedenini, kaynağın yeterliliğini veya maliyeti tek başına açıklamaz. Referans dönem tam yirmi dört saattir. Yarım güçte tüm gün çalışan tesis neden tam kapasite faktörüne ulaşamaz?"
  ],
  "core": [
    {
      "heading": "Kapasite faktörü",
      "body": "Gerçek üretimin anma gücündeki kuramsal dönem üretimine oranı. Kapasite faktörü, üretilen enerjinin bütün dönem boyunca anma gücünde üretilebilecek enerjiye oranıdır. Çalışma süresi ve o süredeki güç birlikte değerlendirilir.",
      "formula": "Kapasite faktörü (%) = üretim (MWh) / (2 MW × 24 saat) × 100. Üretim için işletmedeki güç ile çalışma saatini çarp."
    },
    {
      "heading": "Yarım günlük iki işletme",
      "body": "İşletme saatlerinin eşit olması kısmi yükte çalışan birimin enerji açığını kapatmaz. On iki saatte tam güçteki birim 24 MWh, yarım güçteki 12 MWh üretir. Günlük tavan 48 MWh olduğu için oranlar %50 ve %25'tir."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Kurulu güç ve çıkış sabit kabul edilir. Bu oran arıza nedenini, kaynağın yeterliliğini veya maliyeti tek başına açıklamaz. Referans dönem tam yirmi dört saattir. Seçilen zaman penceresinde elde edilen elektrik enerjisi."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Kapasite Faktörü ve Tam Yük Saati grafiğine dön</a>. Yatay eksen çalışılan süre (saat), düşey eksen %. Kesikli çizgi Yarım güçte çalışan durumunu gösterir.",
    "experiments": [
      {
        "title": "Başlangıçta sıfır üretim",
        "predict": "Hiç çalışılmadığında iki kapasite faktörü hangi değeri alır?",
        "do": "“Çalışılan süre” sürgüsünde 0 saat değerini seç. Tam güçte çalışan ile Yarım güçte çalışan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Çalışılan süre 0 saat değerinde Tam güçte çalışan için 0 %, Yarım güçte çalışan için 0 % okunur.",
        "explain": "Çalışma saati sıfır olduğunda enerjinin payı sıfırdır. Dönemin 48 MWh referansı ise değişmez."
      },
      {
        "title": "Yarım günlük iki işletme",
        "predict": "Yarım gün çalışan iki tesisten hangisinin eşdeğer tam yük saati altıdır?",
        "do": "“Çalışılan süre” sürgüsünde 12 saat değerini seç. Tam güçte çalışan ile Yarım güçte çalışan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Çalışılan süre 12 saat değerinde Tam güçte çalışan için 50 %, Yarım güçte çalışan için 25 % okunur.",
        "explain": "İşletme saatlerinin eşit olması kısmi yükte çalışan birimin enerji açığını kapatmaz."
      },
      {
        "title": "Tüm gün yarım güç",
        "predict": "Yarım güçte tüm gün çalışan tesis neden tam kapasite faktörüne ulaşamaz?",
        "do": "“Çalışılan süre” sürgüsünde 24 saat değerini seç. Tam güçte çalışan ile Yarım güçte çalışan satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Çalışılan süre 24 saat değerinde Tam güçte çalışan için 100 %, Yarım güçte çalışan için 50 % okunur.",
        "explain": "Tüm gün işletmede kalmak yalnız zaman sınırını doldurur. İkinci birimin çıkışı sürekli anma gücünün yarısıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Başlangıçta sıfır üretim",
      "body": "Çalışma saati sıfır olduğunda enerjinin payı sıfırdır. Dönemin 48 MWh referansı ise değişmez. Tam güçte çalışan için 0 %, Yarım güçte çalışan için 0 % okunur."
    },
    {
      "title": "Yarım günlük iki işletme",
      "body": "İşletme saatlerinin eşit olması kısmi yükte çalışan birimin enerji açığını kapatmaz. Tam güçte çalışan için 50 %, Yarım güçte çalışan için 25 % okunur."
    },
    {
      "title": "Tüm gün yarım güç",
      "body": "Tüm gün işletmede kalmak yalnız zaman sınırını doldurur. İkinci birimin çıkışı sürekli anma gücünün yarısıdır. Tam güçte çalışan için 100 %, Yarım güçte çalışan için 50 % okunur."
    }
  ],
  "worked": {
    "title": "Yarım günlük iki işletme",
    "prompt": "Kurulu gücü 2 MW olan iki üretim birimini bir gün izle. İkisini de seçtiğin sayıda saat açık tut. Birincisi çalıştığı saatlerde tam güç, ikincisi bir megavat veriyor. Kalan saatlerde ikisi de üretmiyor. Çalışılan süre 12 saat için Tam güçte çalışan ve Yarım güçte çalışan değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Çalışılan süre 12 saat için iki durumu aynı birimle yaz. Kapasite faktörü (%) = üretim (MWh) / (2 MW × 24 saat) × 100. Üretim için işletmedeki güç ile çalışma saatini çarp.",
      "On iki saatte tam güçteki birim 24 MWh, yarım güçteki 12 MWh üretir. Günlük tavan 48 MWh olduğu için oranlar %50 ve %25'tir.",
      "Çizelgenin 12 saat satırında hesabı denetle. Tam güçte çalışan için 50 %, Yarım güçte çalışan için 25 % okunur."
    ],
    "result": "Tam güçte çalışan için 50 %, Yarım güçte çalışan için 25 % okunur. İşletme saatlerinin eşit olması kısmi yükte çalışan birimin enerji açığını kapatmaz."
  },
  "misconceptions": [
    {
      "myth": "Kapasite faktörü verimdir.",
      "truth": "Bu oran girdi enerjisiyle çıktıyı karşılaştırmaz, dönem üretimini kurulu güçle ilişkilendirir."
    },
    {
      "myth": "Açık olan tesis tam güçtedir.",
      "truth": "Bir sistem çalışırken anma değerinden düşük güçte üretim yapabilir."
    }
  ],
  "glossary": [
    {
      "term": "Kapasite faktörü",
      "definition": "Gerçek üretimin anma gücündeki kuramsal dönem üretimine oranı."
    },
    {
      "term": "Anma gücü",
      "definition": "Karşılaştırma için verilen kurulu elektrik gücü."
    },
    {
      "term": "Tam yük saati",
      "definition": "Gerçek enerjinin anma gücüne bölünmesiyle bulunan eşdeğer süre."
    },
    {
      "term": "İşletme saati",
      "definition": "Aygıtın üretim yaparak geçirdiği süre."
    },
    {
      "term": "Dönem üretimi",
      "definition": "Seçilen zaman penceresinde elde edilen elektrik enerjisi."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "İki tesisin yıllık üretimlerini karşılaştırırken dönem uzunluğunun ve güç biriminin kayıtlarda nasıl belirtildiğini kontrol et. Kurulu güç ve çıkış sabit kabul edilir. Bu oran arıza nedenini, kaynağın yeterliliğini veya maliyeti tek başına açıklamaz. Referans dönem tam yirmi dört saattir."
    ],
    "topics": [
      "Kapasite faktörü",
      "Tam yük saati",
      "Dönem üretimi"
    ]
  },
  "quiz": [
    {
      "question": "Bir tesis 12 MWh üretip 2 MW anma gücüne sahipse tam yük saati nedir?",
      "options": [
        "6 saat",
        "12 saat",
        "24 saat"
      ],
      "answer": 0,
      "explanation": "Kapasite faktörü, üretilen enerjinin bütün dönem boyunca anma gücünde üretilebilecek enerjiye oranıdır. Çalışma süresi ve o süredeki güç birlikte değerlendirilir. İşletme saatlerinin eşit olması kısmi yükte çalışan birimin enerji açığını kapatmaz."
    },
    {
      "question": "Kapasite Faktörü ve Tam Yük Saati örneğinde Çalışılan süre 0 saat iken “Yarım güçte çalışan” için hangi değer elde edilir?",
      "options": [
        "0 %",
        "1 %",
        "2 %"
      ],
      "answer": 0,
      "explanation": "Kapasite faktörü (%) = üretim (MWh) / (2 MW × 24 saat) × 100. Üretim için işletmedeki güç ile çalışma saatini çarp. Tam güçte çalışan için 0 %, Yarım güçte çalışan için 0 % okunur."
    },
    {
      "question": "Kapasite Faktörü ve Tam Yük Saati örneğinde Çalışılan süre 24 saat iken “Tam güçte çalışan” için hangi değer elde edilir?",
      "options": [
        "100 %",
        "150 %",
        "250 %"
      ],
      "answer": 0,
      "explanation": "Kapasite faktörü (%) = üretim (MWh) / (2 MW × 24 saat) × 100. Üretim için işletmedeki güç ile çalışma saatini çarp. Tam güçte çalışan için 100 %, Yarım güçte çalışan için 50 % okunur."
    }
  ],
  "next": [
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Yenilenebilir Enerji dersindeki örneği bu çalışmada kullandığın kapasite faktörü kavramıyla ilişkilendir."
    },
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Elektrik Mühendisliği dersindeki örneği bu çalışmada kullandığın kapasite faktörü kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Yük faktörü",
      "url": "https://www.eia.gov/tools/glossary/index.php?id=Load_factor",
      "note": "Ortalama yük ve tepe yük gibi kavramların tanımlarını verir."
    }
  ],
  "revision": "Aralık 2026"
};
