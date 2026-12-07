# Kavela

Kavela, İstanbul Kadıköy'de hem hazır mobilya satan hem ölçüye özel üretim yapan bir mobilya
atölyesinin web sitesi. **Konsept çalışmadır: Kavela gerçek bir işletme değildir.** İsim, logo,
adres, telefon, fiyatlar ve işler [Yurdakul Studio](https://yurdakul.net.tr/) tarafından bu
çalışma için uyduruldu; site de bunu her sayfanın üstünde söyler.

Canlı: <https://yurdakul.net.tr/kavela/>

## Sitede ne var

- **Koleksiyon**: mağazada hazır 10 parça, ölçüleri ve fiyatlarıyla; her parçanın kendi sayfası.
- **Ölçü seçici**: Kanlıca masanın boyunu (140, 180, 240, 300 cm) ve ağacını (meşe, ceviz,
  dişbudak) seçince fotoğraf değişir.
- **Özel üretim**: yapılmış altı iş, dört adımlık süreç ve ölçüyü, yeri, ağacı toplayıp
  WhatsApp'ta hazır mesaja çeviren form.
- **Atölye ve mağaza**: nasıl yapıldığı, hangi ağaçlar, adres ve saatler.

## Çalıştırmak

Node 22 ile:

```sh
npm ci
npm run dev             # geliştirme
npm run build:preview   # out/ klasörüne /kavela tabanıyla statik çıktı; ardından bağlantı denetimi
npm run preview         # out/ klasörünü sunar
```

`PREVIEW_BASE_PATH` ortam değişkeni taban yolu değiştirir (varsayılan `/kavela`).

## Yapı

- `src/data/`: işletmenin kaydı (ürünler, işler, adres, sayılar). Metindeki her sayı buradan gelir.
- `src/pages/`: ana sayfa, koleksiyon, ürün sayfaları, özel üretim, atölye.
- `src/components/`, `src/layouts/`, `src/styles/`: bileşenler, tek yerleşim, tek stil dosyası.
- `src/assets/img/`: fotoğraflar (derlemede boyutlandırılır). `public/`: yazı tipleri, video.
- `scripts/`: önizleme derlemesi ve çıktının bağlantı denetimi.
- `showcase.json`, `showcase/`: Yurdakul Studio vitrinindeki kart.

Astro ile yazıldı, çıktısı düz HTML, CSS ve az miktarda JavaScript. Dış kaynak yüklemez.

## Görseller ve yazı tipleri

Fotoğraflar ve atölye videosu bu çalışma için yapay zekâ ile üretildi; gerçek bir atölyeyi,
ürünü ya da müşteriyi göstermez. Yazı tipleri Young Serif ve Instrument Sans, SIL Open Font
License ile dağıtılır.
