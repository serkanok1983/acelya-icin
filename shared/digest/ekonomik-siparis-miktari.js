window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ekonomik-siparis-miktari"] = {
  "slug": "ekonomik-siparis-miktari",
  "title": "Sipariş Sıklığı ile Stok Maliyetini Dengelemek",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Daha seyrek sipariş vermek sipariş giderini düşürürken toplam gideri neden artırabilir?",
  "hook": "Daha seyrek sipariş vermek sipariş giderini düşürürken toplam gideri neden artırabilir?",
  "predict": "Bir yılda kaç teslimat yapılacak ve ortalama stok kaç birim olacak?",
  "transfer": {
    "prompt": "Bir kitapçıda her siparişin sabit işlem gideri dört katına çıktı. Yıllık talep ve kitap başına stokta tutma gideri değişmediyse en ekonomik sipariş miktarı da dört katına çıkar mı?",
    "answer": "En ekonomik parti büyüklüğü sipariş başına giderin kareköküyle orantılıdır. Bu yüzden bir seferde alınacak kitap sayısı iki katına çıkar. Daha büyük partiler sipariş sayısını azaltırken rafta bekleyen ortalama kitap sayısını artırır."
  },
  "bigIdea": "Parti Q ise yıldaki sipariş sayısı D/Q, ortalama çevrim stoku Q/2 olur. Bir gider Q arttıkça azalır, öteki doğrusal olarak artar. Toplam giderin en küçük olduğu noktada bu modelde iki bileşen eşitlenir.",
  "story": [
    "Bir kırtasiye yılda 1.200 dosya kullanıyor. Her siparişin işlem bedeli 12 birim, bir dosyayı bir yıl stokta tutmanın bedeli 2 birimdir. Talep sabit hızda gerçekleşiyor ve yeni parti, stok bittiği anda bir defada teslim alınıyor.",
    "Burada birim satın alma fiyatı parti büyüklüğünden bağımsızdır. İndirim, güvenlik stoku, belirsiz teslim süresi ve stokta kalmama maliyeti modele eklenirse önerilen parti değişebilir. Hesap yalnız belirtilen iki gideri karşılaştırır."
  ],
  "core": [
    {
      "heading": "Parti",
      "body": "Tek seferde teslim alınan ürün miktarı. Parti Q ise yıldaki sipariş sayısı D/Q, ortalama çevrim stoku Q/2 olur. Bir gider Q arttıkça azalır, öteki doğrusal olarak artar. Toplam giderin en küçük olduğu noktada bu modelde iki bileşen eşitlenir."
    },
    {
      "heading": "Çevrim stoku",
      "body": "Bir parti teslim alındıktan sonra tüketilen düzenli stok. Yılda 1.200 / 120 = 10 sipariş verilir. On siparişin toplam işlem gideri 120’dir. Ortalama stok 60 dosyadır. Dosya başına iki birimle yıllık tutma gideri yine 120 olur."
    },
    {
      "heading": "Sipariş gideri",
      "body": "Her sipariş işlemi için ödenen sabit maliyet. Sipariş sayısı yarıya inerken ortalama stok iki katına çıkar. Burada birim satın alma fiyatı parti büyüklüğünden bağımsızdır. İndirim, güvenlik stoku, belirsiz teslim süresi ve stokta kalmama maliyeti modele eklenirse önerilen parti değişebilir. Hesap yalnız belirtilen iki gideri karşılaştırır."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Sipariş başına miktar ayarını değiştirince “Yıllık maliyet birimi” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Sipariş başına miktar · 60 birim",
        "predict": "Parti 60 olduğunda hangi gider stokta tutma giderini aşar?",
        "do": "“Sipariş başına miktar” ayarını 60 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "Sipariş gideri = 240 / Elde tutma gideri = 60 / Toplam ilgili gider = 300. Yılda 20 sipariş. Ortalama çevrim stoku 30 birim.",
        "explain": "Sık sipariş vermek yıllık işlem giderini artırırken ortalama stok küçüktür."
      },
      {
        "title": "Sipariş başına miktar · 120 birim",
        "predict": "120 dosyalık partide iki gider neden aynı büyüklüktedir?",
        "do": "“Sipariş başına miktar” ayarını 120 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "Sipariş gideri = 120 / Elde tutma gideri = 120 / Toplam ilgili gider = 240. Yılda 10 sipariş. Ortalama çevrim stoku 60 birim.",
        "explain": "Sürekli modelin en küçük maliyet noktasında karşıt yönde değişen iki terim eşitlenir."
      },
      {
        "title": "Sipariş başına miktar · 240 birim",
        "predict": "Partiyi 240’a çıkarınca sipariş sayısı ve ortalama stok nasıl değişir?",
        "do": "“Sipariş başına miktar” ayarını 240 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "Sipariş gideri = 60 / Elde tutma gideri = 240 / Toplam ilgili gider = 300. Yılda 5 sipariş. Ortalama çevrim stoku 120 birim.",
        "explain": "Sipariş sayısı yarıya inerken ortalama stok iki katına çıkar."
      }
    ]
  },
  "wow": [
    {
      "title": "Sipariş gideri",
      "body": "Parti 60 olduğunda hangi gider stokta tutma giderini aşar? Sık sipariş vermek yıllık işlem giderini artırırken ortalama stok küçüktür. Yılda 20 sipariş. Ortalama çevrim stoku 30 birim."
    },
    {
      "title": "Elde tutma gideri",
      "body": "120 dosyalık partide iki gider neden aynı büyüklüktedir? Sürekli modelin en küçük maliyet noktasında karşıt yönde değişen iki terim eşitlenir. Yılda 10 sipariş. Ortalama çevrim stoku 60 birim."
    },
    {
      "title": "Ekonomik sipariş miktarı",
      "body": "Partiyi 240’a çıkarınca sipariş sayısı ve ortalama stok nasıl değişir? Sipariş sayısı yarıya inerken ortalama stok iki katına çıkar. Yılda 5 sipariş. Ortalama çevrim stoku 120 birim."
    }
  ],
  "worked": {
    "prompt": "Bir seferde 120 dosya alınırsa yıllık iki gideri ve toplamı bul.",
    "steps": [
      "Yılda 1.200 / 120 = 10 sipariş verilir. On siparişin toplam işlem gideri 120’dir.",
      "Ortalama stok 60 dosyadır. Dosya başına iki birimle yıllık tutma gideri yine 120 olur."
    ],
    "result": "Yıllık ilgili gider 240 birimdir. Kareköklü optimum √(2 × 1.200 × 12 / 2) = 120 dosya verir."
  },
  "misconceptions": [
    {
      "myth": "En az sipariş sayısı en ucuz sonucu verir.",
      "truth": "Daha büyük parti ortalama stoku yükselttiği için tutma gideri de artar."
    },
    {
      "myth": "Ortalama stok her zaman partinin tamamıdır.",
      "truth": "Anlık teslim ve düzenli tüketimde stok tam partiden sıfıra indiği için ortalaması yarısıdır."
    }
  ],
  "glossary": [
    {
      "term": "Parti",
      "definition": "Tek seferde teslim alınan ürün miktarı."
    },
    {
      "term": "Çevrim stoku",
      "definition": "Bir parti teslim alındıktan sonra tüketilen düzenli stok."
    },
    {
      "term": "Sipariş gideri",
      "definition": "Her sipariş işlemi için ödenen sabit maliyet."
    },
    {
      "term": "Elde tutma gideri",
      "definition": "Ürünü depoda tutmanın birim ve zaman başına maliyeti."
    },
    {
      "term": "Ekonomik sipariş miktarı",
      "definition": "Belirtilen varsayımlarda yıllık ilgili gideri en aza indiren parti."
    }
  ],
  "bridge": {
    "body": "Tedarikçi yalnız yüzerli kutu satıyorsa sürekli optimumu en yakın iki uygulanabilir kutu sayısıyla karşılaştır. Satın alma kısıtı yüzünden en iyi erişilebilir seçenek değişebilir.",
    "topics": [
      "Parti",
      "Çevrim stoku",
      "Sipariş gideri"
    ]
  },
  "quiz": [
    {
      "question": "Sipariş başına miktar → 60 birim. “Toplam ilgili gider” satırında hangi değeri bulursun?",
      "options": [
        "240 birim",
        "400 birim",
        "300 birim"
      ],
      "answer": 2,
      "explanation": "Sık sipariş vermek yıllık işlem giderini artırırken ortalama stok küçüktür. Yılda 20 sipariş. Ortalama çevrim stoku 30 birim."
    },
    {
      "question": "Sipariş Sıklığı ile Stok Maliyetini Dengelemek örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "En az sipariş sayısı en ucuz sonucu verir.",
        "Ortalama stok her zaman partinin tamamıdır.",
        "Daha büyük parti ortalama stoku yükselttiği için tutma gideri de artar."
      ],
      "answer": 2,
      "explanation": "Daha büyük parti ortalama stoku yükselttiği için tutma gideri de artar. Burada birim satın alma fiyatı parti büyüklüğünden bağımsızdır. İndirim, güvenlik stoku, belirsiz teslim süresi ve stokta kalmama maliyeti modele eklenirse önerilen parti değişebilir. Hesap yalnız belirtilen iki gideri karşılaştırır."
    },
    {
      "question": "Sipariş başına miktar → 240 birim. “Toplam ilgili gider” satırında hangi değeri bulursun?",
      "options": [
        "300 birim",
        "240 birim",
        "400 birim"
      ],
      "answer": 0,
      "explanation": "Sipariş sayısı yarıya inerken ortalama stok iki katına çıkar. Yılda 5 sipariş. Ortalama çevrim stoku 120 birim."
    }
  ],
  "next": [
    {
      "href": "stok-devir-hizi.html",
      "title": "Stok Devir Hızı ve Stokta Kalma Süresi",
      "why": "Satış hacmi değişmezken depoda daha az ürün tutmak devir oranını hangi yönde değiştirir?"
    },
    {
      "href": "montaj-hatti-dengeleme.html",
      "title": "Sabit İş Sırasında İstasyon Dengeleme",
      "why": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?"
    }
  ],
  "sources": [
    {
      "title": "MIT · Ekonomik sipariş miktarı",
      "url": "https://ocw.mit.edu/courses/esd-273j-logistics-and-supply-chain-management-fall-2009/resources/mitesd_273jf09_lec02/",
      "note": "Sipariş başına sabit gider ile elde tutma giderinden ekonomik sipariş miktarını türetir."
    },
    {
      "title": "MIT · Çevrim stoku ve sipariş maliyeti",
      "url": "https://ocw.mit.edu/courses/15-760b-introduction-to-operations-management-spring-2004/a6608e17a8ec8957ab797240629d9d6a_lec6_invntry.pdf",
      "note": "Sipariş sıklığı değiştiğinde çevrim stokunun nasıl arttığını örnekler."
    }
  ],
  "revision": "Aralık 2026"
};
