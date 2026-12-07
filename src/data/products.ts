export type Product = {
  slug: string;
  name: string;        // Kanlıca
  kind: string;        // Yemek Masası
  group: 'masa' | 'oturma' | 'saklama';
  wood: 'Meşe' | 'Ceviz';
  dims: string;        // 180 × 90 × 75 cm
  dimsLabel: string;   // genişlik × derinlik × yükseklik
  price: number;
  line: string;        // one sentence under the name
  body: string;
  specs: [string, string][];
  custom: string;      // what changes when made to measure
  images: string[];    // asset names: studio first
  alts: string[];
};

const finish = 'Doğal yağ, mat';
const joint = 'Kavela ve zıvana; başlar görünür';

export const products: Product[] = [
  {
    slug: 'kanlica-yemek-masasi', name: 'Kanlıca', kind: 'Yemek Masası', group: 'masa', wood: 'Meşe',
    dims: '180 × 90 × 75 cm', dimsLabel: 'boy × en × yükseklik', price: 68500,
    line: 'Altı kişi rahat oturur, sekiz kişi sığar.',
    body: 'Tabla tek parça gibi görünür, çünkü damarı birbirine uyan tahtalar seçilip yan yana getirilir. Ayaklar köşeden içeride durur; baş köşeye de sandalye girer. Tablanın üstünde, her ayağın hizasında iki ceviz kavela başı görünür.',
    specs: [['Ölçü', '180 × 90 × 75 cm'], ['Kişi', '6 kişilik'], ['Ağaç', 'Masif meşe'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Boyu 120 cm ile 320 cm arasında, 10 cm adımlarla seçebilirsiniz. Ceviz ve dişbudak olarak da yapılır.',
    images: ['p_kanlica', 'r_kanlica_tall', 'm_dowel_macro'],
    alts: ['Kanlıca yemek masası, masif meşe, stüdyo çekimi', 'Kanlıca yemek masası bir İstanbul evinin yemek köşesinde', 'Masa tablasının köşesinde iki ceviz kavela başı'],
  },
  {
    slug: 'cengelkoy-sandalye', name: 'Çengelköy', kind: 'Sandalye', group: 'oturma', wood: 'Meşe',
    dims: '46 × 52 × 80 cm', dimsLabel: 'en × derinlik × yükseklik', price: 12400,
    line: 'Örme oturma, buharla bükülmüş sırtlık.',
    body: 'Sırtlık tek parça meşedir, buharla bükülür ve iki ceviz kavela ile arka ayaklara bağlanır. Oturma yeri kâğıt iple elde örülür; oturdukça şeklinizi alır, sarkmaz.',
    specs: [['Ölçü', '46 × 52 × 80 cm'], ['Oturma yüksekliği', '45 cm'], ['Ağaç', 'Masif meşe'], ['Oturma', 'Elde örme kâğıt ip'], ['Bitiş', finish], ['Garanti', '5 yıl']],
    custom: 'Ceviz ve dişbudak olarak da yapılır. Oturma yeri deri ya da kumaş döşeme olabilir.',
    images: ['p_cengelkoy', 'r_cengelkoy'],
    alts: ['Çengelköy sandalye, masif meşe, örme oturma', 'İki Çengelköy sandalye yemek masasının köşesinde'],
  },
  {
    slug: 'emirgan-konsol', name: 'Emirgan', kind: 'Konsol', group: 'saklama', wood: 'Meşe',
    dims: '180 × 45 × 72 cm', dimsLabel: 'en × derinlik × yükseklik', price: 74000,
    line: 'Dört kapak, tek damar: kapaklar aynı tahtadan kesilir.',
    body: 'Dört kapağın damarı soldan sağa kesintisiz akar, çünkü hepsi aynı tahtadan sırayla kesilir. Kulp yoktur; kapağın üst kenarındaki oyuktan tutup açarsınız. İçinde iki ayarlanabilir raf var.',
    specs: [['Ölçü', '180 × 45 × 72 cm'], ['Kapak', '4 kapak, yavaş kapanır menteşe'], ['Ağaç', 'Masif meşe'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Eni duvarınıza göre ayarlanır; kapak yerine çekmece de yapılır.',
    images: ['p_emirgan', 'r_emirgan', 'd_emirgan'],
    alts: ['Emirgan konsol, masif meşe, dört kapaklı', 'Emirgan konsol yemek odasında, üstünde lamba ve kitaplar', 'Emirgan konsolun açık kapağı ve üstündeki kavela başları'],
  },
  {
    slug: 'moda-orta-sehpa', name: 'Moda', kind: 'Orta Sehpa', group: 'masa', wood: 'Ceviz',
    dims: 'Çap 90 cm, yükseklik 38 cm', dimsLabel: '', price: 24500,
    line: 'Yuvarlak ceviz tabla, üç ayak.',
    body: 'Üç ayaklı olduğu için eski evlerin eğri zemininde bile sallanmaz. Tablanın alt kenarı yuvarlatılmıştır; olduğundan ince görünür. Cevizin üstünde üç meşe kavela başı durur.',
    specs: [['Ölçü', 'Çap 90 cm, yükseklik 38 cm'], ['Ağaç', 'Masif ceviz'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Çapı ve yüksekliği koltuğunuza göre ayarlanır. Meşe olarak da yapılır.',
    images: ['p_moda', 'r_moda'],
    alts: ['Moda orta sehpa, masif ceviz, yuvarlak', 'Moda orta sehpa keten bir koltuğun önünde, üstünde çay tepsisi'],
  },
  {
    slug: 'balat-kitaplik', name: 'Balat', kind: 'Kitaplık', group: 'saklama', wood: 'Meşe',
    dims: '100 × 34 × 200 cm', dimsLabel: 'en × derinlik × yükseklik', price: 46000,
    line: 'Beş raf, arkası açık; duvar görünür.',
    body: 'Raflar yan panellere kavela ile geçer; her rafın hizasında iki ceviz baş görünür. Arkası açıktır, oda daralmış gibi olmaz. Devrilmemesi için duvara sabitleme parçasıyla gelir.',
    specs: [['Ölçü', '100 × 34 × 200 cm'], ['Raf', '5 sabit raf'], ['Ağaç', 'Masif meşe'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Duvardan duvara, tavana kadar yapılır; alt sıra kapaklı olabilir.',
    images: ['p_balat', 'r_balat'],
    alts: ['Balat kitaplık, masif meşe, beş raflı', 'Balat kitaplık kitaplarla dolu, yanında deri koltuk'],
  },
  {
    slug: 'kuzguncuk-komodin', name: 'Kuzguncuk', kind: 'Komodin', group: 'saklama', wood: 'Ceviz',
    dims: '45 × 38 × 50 cm', dimsLabel: 'en × derinlik × yükseklik', price: 14800,
    line: 'Bir çekmece, bir açık göz.',
    body: 'Çekmece ahşap kızak üstünde kayar; metal ray yoktur, ses yapmaz. Alttaki açık göz kitabınız ve gözlüğünüz içindir.',
    specs: [['Ölçü', '45 × 38 × 50 cm'], ['Çekmece', '1 çekmece, ahşap kızak'], ['Ağaç', 'Masif ceviz'], ['Bitiş', finish], ['Garanti', '5 yıl']],
    custom: 'Yüksekliği yatağınıza göre ayarlanır. Meşe olarak da yapılır.',
    images: ['p_kuzguncuk', 'r_kuzguncuk'],
    alts: ['Kuzguncuk komodin, masif ceviz, tek çekmeceli', 'Kuzguncuk komodin yatağın yanında, üstünde lamba ve kitap'],
  },
  {
    slug: 'beykoz-bank', name: 'Beykoz', kind: 'Bank', group: 'oturma', wood: 'Meşe',
    dims: '140 × 36 × 45 cm', dimsLabel: 'boy × derinlik × yükseklik', price: 19500,
    line: 'Girişe, yatak ucuna, masanın uzun kenarına.',
    body: 'Kalın tek tabla, dört ayak. Yemek masasının bir kenarına konduğunda iki sandalyenin yerini tutar, üç kişi oturur.',
    specs: [['Ölçü', '140 × 36 × 45 cm'], ['Ağaç', 'Masif meşe'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Boyu masanıza ya da duvarınıza göre ayarlanır.',
    images: ['p_beykoz', 'r_beykoz'],
    alts: ['Beykoz bank, masif meşe', 'Beykoz bank evin girişinde, askılığın altında'],
  },
  {
    slug: 'burgaz-tabure', name: 'Burgaz', kind: 'Tabure', group: 'oturma', wood: 'Meşe',
    dims: 'Çap 34 cm, yükseklik 45 cm', dimsLabel: '', price: 6900,
    line: 'Üç ayak, hafif çukur oturma.',
    body: 'Oturma yeri hafifçe oyulmuştur; minder istemez. Tabure olarak da, koltuğun yanında sehpa olarak da kullanılır.',
    specs: [['Ölçü', 'Çap 34 cm, yükseklik 45 cm'], ['Ağaç', 'Masif meşe'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Bar yüksekliğinde de yapılır.',
    images: ['p_burgaz', 'r_burgaz'],
    alts: ['Burgaz tabure, masif meşe, üç ayaklı', 'İki Burgaz tabure mutfak tezgâhının önünde'],
  },
  {
    slug: 'heybeli-calisma-masasi', name: 'Heybeli', kind: 'Çalışma Masası', group: 'masa', wood: 'Meşe',
    dims: '140 × 65 × 75 cm', dimsLabel: 'en × derinlik × yükseklik', price: 38000,
    line: 'İki ince çekmece, kablo için arka oyuk.',
    body: 'Çekmeceler tablanın hemen altındadır; dizinize değmez. Arka kenardaki oyuktan şarj kablosu geçer, masanın üstü boş kalır.',
    specs: [['Ölçü', '140 × 65 × 75 cm'], ['Çekmece', '2 çekmece, ahşap kızak'], ['Ağaç', 'Masif meşe'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Eni pencere önüne ya da nişe göre ayarlanır.',
    images: ['p_heybeli', 'r_heybeli'],
    alts: ['Heybeli çalışma masası, masif meşe, iki çekmeceli', 'Heybeli çalışma masası pencere önünde'],
  },
  {
    slug: 'yeldegirmeni-tv-unitesi', name: 'Yeldeğirmeni', kind: 'TV Ünitesi', group: 'saklama', wood: 'Meşe',
    dims: '200 × 42 × 48 cm', dimsLabel: 'en × derinlik × yükseklik', price: 52000,
    line: 'Çıtalı sürgü kapak; kumanda kapağın arkasından çalışır.',
    body: 'Kapaklar ince meşe çıtalardan yapılır ve yana kayar; açılmak için önünde yer istemez. Çıtaların arasından kumanda sinyali geçer, cihazlar kapalı kapağın arkasında durur.',
    specs: [['Ölçü', '200 × 42 × 48 cm'], ['Kapak', '2 sürgü kapak'], ['Ağaç', 'Masif meşe'], ['Bitiş', finish], ['Birleştirme', joint], ['Garanti', '5 yıl']],
    custom: 'Eni duvarınıza göre ayarlanır; çekmeceli de yapılır.',
    images: ['p_yeldegirmeni', 'r_yeldegirmeni'],
    alts: ['Yeldeğirmeni TV ünitesi, masif meşe, çıtalı sürgü kapaklı', 'Yeldeğirmeni TV ünitesi oturma odasında'],
  },
];

export const groups = [
  { id: 'hepsi', label: 'Hepsi' },
  { id: 'masa', label: 'Masa ve sehpa' },
  { id: 'oturma', label: 'Oturma' },
  { id: 'saklama', label: 'Saklama' },
] as const;

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)!;
