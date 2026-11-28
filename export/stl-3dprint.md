---
title: 3D Yazıcı STL
description: "SaraçCAD 3D yazıcı şablonu: mm birimli binary STL, Z-up ve z=0 taban, kalınlık/delik çapı/pah ayarları, parça yerleşimi ve delik izolasyonu."
image: /images/wizard.png
---

# 3D Yazıcı STL

**3D Yazıcı Şablonu** çıktısı, 2D parçaları yazıcıya hazır bir plaka olarak düzenler. Dosya **binary STL**, birim **mm**, eksen **Z-up** ve taban **`z = 0`**'dır. Çoklu parçalar `10 mm` aralıkla, en fazla `220 mm` satır genişliğiyle otomatik dizilir. STL indirmek e-posta ile üye girişi yapmış tüm planlara açıktır; ücretsiz planda model üzerinde **SaraçCAD** damgası bulunur, Pro ve Pro Max çıktıları damgasızdır (profilde marka adı varsa o kullanılır).

## Şablonu oluşturma

1. 2D tuvalde kapalı kesim konturlarını çizin ve parçaları `Ctrl/⌘ + G` ile bloklayın.
2. Sağ panelde her bloğun gerçek deri kalınlığını ayarlayın; şablonda bu değer varsayılan olarak `3 mm`'dir ve `1.5–6 mm` aralığındadır.
3. Üst menüden **Dışa Aktar → 3D Yazıcı Şablonu (.STL)** seçeneğini açın. Pencerede gerçek STL geometrisinin döndürülebilir önizlemesi gösterilir.
4. **Çıktı Kapsamı** alanından **Tüm parçalar** veya **Seçili parça** seçin. Seçili parça seçeneği yalnızca 2D tuvalde nesne seçiliyse etkindir.
5. **STL İndir** düğmesiyle dosyayı kaydedin. Damgasız çıktı için Pro/Pro Max planı gereklidir.

| Parametre | Varsayılan | Aralık / seçenek |
| --- | --- | --- |
| Çıktı kapsamı | `plate` (tüm parçalar) | `plate` / `selected` |
| Parça kalınlığı | `3 mm` | `1.5–6 mm` |
| Dikiş delikleri | Açık | Açık / kapalı |
| Delik çapı | `Ø1.5 mm` | `1–3 mm` |
| Kenar işleme | `none` | `none` / `chamfer` |
| Pah | — | `0.4 mm` (üst ve alt yüzeye) |

::: tip
Önizleme ile indirilen dosya aynı yerleştirme fonksiyonunu kullanır; gördüğünüz dizilim STL içeriğiyle birebir örtüşür. Slicer'da mm birimini ve Z-up yönünü koruyun.
:::

## Delikler, pah ve marka kazıması

1. **Dikiş Delikleri** anahtarını açık bırakın; delikler parçayı gerçekten deler ve dikiş dizisinin pozisyonunu korur.
2. Delik çapını `1–3 mm` arasında ayarlayın. Bu değer 2D dikiş uç genişliğinden bağımsızdır; yazıcınızın minimum delik ölçüsüne göre seçin.
3. **Kenar İşleme** seçeneğini `chamfer` yaparsanız toplam kalınlık korunur; `0.4 mm` pah üst ve alt yüzeye uygulanır.
4. Yeterli alan varsa parçanın üst yüzeyine `SaraçCAD` yazısı `0.5 mm` derinlikte kazınır. Kazıma, kenarlara ve deliklere en az `3 mm` mesafede kalacak şekilde otomatik konumlandırılır; sığmayan parçada yazı atlanır.

| Öğe | Değer |
| --- | --- |
| Marka kazıma derinliği | `0.5 mm` |
| Marka kenar boşluğu | `3 mm` |
| Pah | `0.4 mm` |
| Parça aralığı | `10 mm` |
| Maksimum satır genişliği | `220 mm` |

::: warning
Delik çapını yazıcınızın çözünürlüğüne göre ayarlayın. `1 mm` altı delikler çoğu nozzle/filament kombinasyonunda kapanır; şablonu önce küçük bir test parçasıyla yazdırın.
:::

![Parametrik kalıp sihirbazı ile hazırlanan parçalar](/images/wizard.png)

## Parça izolasyonu ve yerleşim

1. Her dikiş dizisinin sahibi bir parçadır: `parentId` varsa o blok, yoksa kaynak hattın bloğu kullanılır.
2. Sahibi olmayan delikler kendi konturu içinde kalan parçaya atanır; kenar üzerindeki delikler de tolerans dahilinde o parçaya dahil edilir.
3. Komşu parçaya transfer edilmiş delikler kaynak parçanın STL şablonunda görünmez; çift delik veya çift kayma oluşmaz.
4. Parçalar satır genişliği `220 mm`'yi aşacak şekilde dizilmez; yeni satıra geçilir ve satırlar arası `10 mm` boşluk bırakılır.

::: tip
Aynı izolasyon kuralları montaj kılavuzunda ve PDF/DXF çıktısında da geçerlidir. Kuralların arka planı için [Blok ve Parça Yönetimi](../layers/block-management.md) ve [Delik Aktarımı](../stitching/transfer-and-accessories.md) sayfalarına bakın.
:::

## Slicer kontrol listesi

1. STL dosyasını slicer'da açın; birim **mm**, taban **`z = 0`**, yön **Z-up** olmalı.
2. Toplam boyutları önizlemedeki `G × Y × K` bilgisiyle karşılaştırın.
3. Delik sayısını ve çapını kontrol edin; delikler kapanmışsa çapı artırın veya duvar kalınlığını değiştirin.
4. Gerekirse [Parametrik Kalıp Sihirbazı](../stitching/wizard.md) ile kartlık/cüzdan şablonu üretip aynı STL ayarlarını uygulayın.
5. Gerçek kesim şablonu için [1:1 PDF](./pdf-1to1.md) veya [Lazer DXF](./dxf-laser.md) çıktısını kullanın; STL yalnızca yazıcı şablonudur.

::: warning
STL, deri kesim dosyası yerine geçmez. Şablonu yazdırıp kenarlarını ölçtükten sonra nihai kalıbı PDF/DXF'den üretin.
:::
