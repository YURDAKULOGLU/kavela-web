// Özel üretim: teslim edilen işler. Konsept çalışmadır; gerçek müşteri değildir.
export const works = [
  { id: 'cihangir', place: 'Cihangir', title: 'Duvardan duvara kitaplık', meta: '340 cm genişlik, 290 cm yükseklik · meşe', weeks: '5 haftada teslim', image: 'c_cihangir', alt: 'Cihangir’de eski bir apartman dairesinde duvardan duvara, tavana kadar meşe kitaplık', note: 'Duvar tam düz değildi; yan paneller duvarın eğrisine göre rendelendi.' },
  { id: 'goztepe', place: 'Göztepe', title: '10 kişilik ceviz yemek masası', meta: '300 × 105 cm · ceviz', weeks: '6 haftada teslim', image: 'c_goztepe', alt: 'Göztepe’de aydınlık bir yemek odasında on kişilik uzun ceviz masa', note: 'Asansöre sığması için tabla iki parça yapıldı, evde birleştirildi.' },
  { id: 'moda', place: 'Moda', title: 'Cumbaya çekmeceli oturma sırası', meta: '220 cm · meşe', weeks: '4 haftada teslim', image: 'c_moda', alt: 'Moda’da eski bir apartmanın cumbasına yapılmış çekmeceli meşe oturma sırası', note: 'Cumbanın üç kenarının açısı yerinde ölçüldü; sıra üç parça geldi.' },
  { id: 'kuzguncuk', place: 'Kuzguncuk', title: 'Merdiven altına dolap', meta: 'Meşe', weeks: '4 haftada teslim', image: 'c_kuzguncuk', alt: 'Kuzguncuk’ta ahşap bir evde merdiven altına tam oturan meşe dolap', note: 'Kapakların üst kenarı merdivenin eğimini izler.' },
  { id: 'suadiye', place: 'Suadiye', title: 'Girişe vestiyer', meta: '160 cm · meşe', weeks: '4 haftada teslim', image: 'c_suadiye', alt: 'Suadiye’de bir dairenin girişinde meşe vestiyer, askılık ve ayakkabı çekmeceleri', note: 'Ayakkabı çekmeceleri havalansın diye arkadan açık bırakıldı.' },
  { id: 'etiler', place: 'Etiler', title: 'Çatı katına eğimli gömme dolap', meta: '420 cm · meşe', weeks: '6 haftada teslim', image: 'c_etiler', alt: 'Etiler’de bir çatı katında tavanın eğimine göre kesilmiş meşe gömme dolap', note: 'Hazır dolabın girmediği eğimli duvar boydan boya kullanıldı.' },
] as const;

export const steps = [
  { n: '1', title: 'Ölçünüzü yazın', text: 'WhatsApp’tan yerin fotoğrafını ve yaklaşık ölçüsünü gönderin, ya da mağazaya gelin. İstanbul içinde yerinde ölçü almaya ücretsiz geliriz.' },
  { n: '2', title: 'Çizim ve fiyat', text: 'Çizimi ve yazılı fiyatı 3 iş günü içinde göndeririz. Fiyatta ne varsa yazar: ağaç, ölçü, teslimat, kurulum.' },
  { n: '3', title: 'Onay sizde', text: 'Çizimi siz onaylamadan üretime başlanmaz. Onayda %40 kapora alınır, kalanı teslimde ödenir.' },
  { n: '4', title: 'Üretim ve teslim', text: 'Onaydan sonra 4-6 haftada teslim ederiz. Atölye mağazanın arkasında; isterseniz gelip yapılışını görürsünüz.' },
] as const;

export const faqs = [
  { q: 'Fiyatlara ne dahil?', a: 'Hazır koleksiyonda etiketteki fiyat son fiyattır: KDV, İstanbul içi teslimat ve kurulum dahildir. Özel üretimde de yazılı teklifte aynı kalemler tek tek görünür.' },
  { q: 'Ne kadar sürede teslim ediyorsunuz?', a: 'Hazır koleksiyon İstanbul içinde 3 iş gününde teslim edilir. Özel üretim, çizim onayından sonra 4-6 hafta sürer; tarih teklifte yazılır.' },
  { q: 'Koleksiyondaki bir parçayı farklı ölçüde yaptırabilir miyim?', a: 'Evet. Koleksiyondaki her parça ölçünüze ve seçtiğiniz ağaca göre de yapılır. Ürün sayfasındaki ölçü alanını doldurup WhatsApp’tan gönderin; fiyatı 3 iş günü içinde yazarız.' },
  { q: 'Hangi ağaçları kullanıyorsunuz?', a: 'Üç ağaçla çalışırız: meşe, ceviz ve dişbudak. Hepsi masiftir; kaplama ya da sunta kullanmayız. Yüzey doğal yağla bitirilir, yıllar sonra zımparalanıp yeniden yağlanabilir.' },
  { q: 'Garanti neyi kapsar?', a: 'Bütün mobilyalar 5 yıl garantilidir: birleşim yerleri, çekmece ve kapak mekanizmaları, ağacın çatlaması. Günlük kullanımın izleri (çizik, leke) garanti dışındadır; bunlar için atölyede yüzey yenileme yaparız.' },
  { q: 'Ödeme nasıl oluyor?', a: 'Hazır koleksiyonda ödeme teslimde yapılır. Özel üretimde çizim onayında %40 kapora alınır, kalanı teslimde ödenir.' },
  { q: 'Mobilyayı görmeden almak istemiyorum.', a: 'Almayın. Koleksiyondaki 10 parçanın hepsi Hasanpaşa’daki mağazada duruyor; oturun, çekmecesini açın. Özel üretim için ağaç örnekleri de mağazada.' },
] as const;
