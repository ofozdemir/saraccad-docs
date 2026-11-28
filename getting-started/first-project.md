---
title: "İlk Projeniz: 5 Dakikada Kartlık Kalıbı"
description: "SaraçCAD'de gerçek ölçülü kartlık kalıbı oluşturun: referans şablonu ekleyin, dikiş ayarlayın, 3D'de kontrol edin ve 1:1 PDF alın."
image: /images/editor-2d.png
---

Bu kılavuzda 85,6 × 54 mm kredi kartı ölçüsüne göre bir kartlık kalıbı hazırlayacaksınız. İşlem yaklaşık beş dakika sürer; amaç sıfırdan karmaşık çizim yapmak değil, SaraçCAD'in **şablon → dikiş → kontrol → çıktı** akışını bir kez baştan sona görmektir.

<VideoTutorial videoId="" title="İlk proje: 5 dakikada kartlık kalıbı" />

Ön koşul yoktur: uygulamayı açın ve boş bir çalışma alanıyla başlayın. Araçların ne işe yaradığını merak ediyorsanız [Arayüz Turu](./interface-tour.md) ve [Temel Çizim Araçları](../drawing/basics.md) sayfalarını takip edebilirsiniz.

## Beş dakikalık çalışma planı

| Dakika | Yapılacak iş | Araç / kısayol |
| --- | --- | --- |
| 0–1 | Yeni proje aç, çalışma alanını tanı | `Ctrl/⌘ + N`, `G`, `K` |
| 1–2 | Kart referansını ekle | Sol panel → *Varlık Kütüphanesi* → *Kredi Kartı / Kimlik* |
| 2–3 | Dikiş adımını ve delik tipini ayarla | `S`, sağ panel → *Dikiş Deliği Ayarları* |
| 3–4 | 3D montajda kontrol et | Üst menü → *3D Montaj Görünümü* |
| 4–5 | Kaydet ve 1:1 PDF/DXF al | `Ctrl/⌘ + S`, *Dışa Aktar* |

## Adım 1 — Yeni proje ve çalışma alanı

1. `Ctrl/⌘ + N` ile yeni proje açın.
2. `G` ile ızgarayı, `K` ile nesne yakalamayı açık tutun. Izgara; milimetre ölçeğini görsel olarak doğrulamanızı sağlar.
3. Sağ panelde *Katman Yöneticisi*'ni açın ve aktif katmanın **Kesim Çizgisi** (`#ff4d4d`) olduğundan emin olun. Şablon konturu bu katmana gelir; böylece DXF çıktısı doğrudan lazer kesime hazır olur.

::: tip
Komut satırına `GRID 5` yazıp `Enter`'a basarsanız grid aralığı 5 mm olur. Kartlık gibi küçük parçalarda 1 mm grid, delik yerleşimini daha rahat gösterir.
:::

## Adım 2 — Gerçek ölçülü kart şablonunu ekleme

1. Sol panelde **Varlık Kütüphanesi** bölümünü bulun.
2. Kategori filtresinden **Referans**'ı seçin ve *Şablon ara…* alanına `Kredi Kartı` yazın.
3. **Kredi Kartı / Kimlik** kartına tıklayın (veya tuvale sürükleyin). Şablon **85,6 × 54 mm**, ISO/IEC 7810 ID-1 ölçüsündedir ve **R3,18 köşe** yarıçapını içerir.
4. Şablon eklendiğinde komut satırında `*Kredi Kartı / Kimlik şablonu eklendi: 85.6 × 54 mm*` mesajını ve yeni seçili blokları görün.

Şablon yalnızca bir dikdörtgen değildir: kart ölçüsünü, kesim konturunu ve varsayılan **3,85 mm** adımlı dikiş dizisini blok olarak getirir. Böylece dikiş payını elle hesaplamanız gerekmez.

::: warning
Varlık kütüphanesindeki ölçüler gerçek ürün ölçüleridir. Kredi kartı 85,6 × 54 mm, 200 TL banknot 160 × 72 mm, pasaport 125 × 88 mm'dir. Cebinize girecek kalıp için bu değerlere **dikiş payını eklemeniz** gerekir; şablonu olduğu gibi kesmek kartı sıkışık bırakır.
:::

## Adım 3 — Dikiş parametrelerini ayarlama

1. `S` (Dikiş Deliği) aracını seçin. Zaten seçili bir blok varsa `S` doğrudan o seçime dikiş uygular; seçim yoksa aracı etkinleştirir.
2. Kesim hattına tıklayın. Komut satırı `*N dikiş deliği oluşturuldu*` mesajını gösterir.
3. Sağ panelde **Dikiş Deliği Ayarları** bölümünü açın ve şu değerleri kontrol edin:

| Parametre | Varsayılan | Kartlık için öneri |
| --- | --- | --- |
| Adım Aralığı (Pitch) | 3,85 mm | 3,85 mm (3,38 mm daha sık dikiş verir) |
| Delik Genişliği | 1,2 mm | 1,2 mm |
| Delik / Çatal Uç Tipi | Yuvarlak | Yuvarlak veya Baklava |
| Köşe optimizasyonu | Açık | Açık bırakın |
| İplik rengi | Ekru `#F4EFE6` | Deri rengine göre değiştirin |

4. Değerleri değiştirdikten sonra tuvaldeki deliklerin yeniden dağıldığını gözlemleyin. Yumuşak yaylarda delikler **yay uzunluğuna göre**, sert köşelerde ise köşe optimizasyonuna göre yerleştirilir.

Dikiş sisteminin ayrıntıları için [Temel Çizim Araçları](../drawing/basics.md) ve [Düzenleme Komutları](../drawing/editing.md) sayfalarına dönün.

## Adım 4 — 3D montajda kontrol

1. Üst menüden **3D Montaj Görünümü**'ne geçin.
2. Parçayı fare ile sürükleyerek döndürün; deri dokusu ve iplik rengi gerçek zamanlı güncellenir.
3. Sağ panelden deri kalınlığını ve kat sırasını kontrol edin. Kartlık için ince vaketa (veg-tan) dokusu ve 1–1,2 mm kalınlık makul bir başlangıçtır.
4. Gerekirse kapağı `MI` ile aynalayın veya `RO` ile döndürün; düzenleme adımları için [Düzenleme Komutları](../drawing/editing.md) sayfasına bakın.

::: tip
3D görünümde parçalar 1:1 kilitlidir. Görseli sürükleyerek döndürmek geometriyi değiştirmez; ölçüleri daima 2D tuvaldeki komut satırıyla doğrulayın.
:::

## Adım 5 — Kaydetme ve çıktı

1. `Ctrl/⌘ + S` ile projeyi buluta kaydedin. Yerel yedek için `Ctrl/⌘ + Shift + S` ile `.sarac` dosyası indirin.
2. Üst menüde **Dışa Aktar → PDF** seçeneğini çalıştırın.
3. Yazdırma iletişim kutusunda **Gerçek boyut / 100 %** seçeneğini koruyun.
4. Çıktıdaki **50 mm / 10 mm cetveli** bir cetvelle kontrol edin. 50 mm okunmuyorsa ölçek kaymıştır; PDF'yi yeniden yazdırın.
5. Lazer kesim için **Dışa Aktar → DXF** seçin. Dosya `$INSUNITS = 4` (mm) birimini kullanır ve yalnızca kesim katmanını içerir.

Artık elinizde dikiş delikleri hazır, gerçek ölçülü bir kartlık kalıbı var. Sıradaki adım olarak kendi cüzdan veya defter kapağınızı çizmeyi deneyin; aynı adımlar daha büyük parçalarda da geçerlidir.
