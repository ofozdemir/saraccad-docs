---
title: Lazer Kesim DXF
description: SaraçCAD DXF çıktısının birimleri, katman eşlemesi, ARC/LWPOLYLINE geometrisi, ölçek karesi ve lazer kesim öncesi kontrol adımları.
image: /images/export-dialog.png
---

# Lazer Kesim DXF

DXF çıktısı, geometriyi gerçek mm koordinatlarıyla ve katman bazında yazar. Varsayılan birim milimetredir (`$INSUNITS = 4`, `$MEASUREMENT = 1`); inç seçildiğinde koordinatlar `25.4`'e bölünür ve `$INSUNITS = 1` yazılır. DXF dışa aktarma Pro planı gerektirir.

## DXF oluşturma

1. Kesim konturlarının `cut` katmanında kapalı olduğunu doğrulayın. Yalnızca kesim istiyorsanız **Yalnızca Kesim Çizgisi** seçeneğini açın.
2. Üst menüden **Dışa Aktar → DXF** seçeneğini açın. Giriş yapılmadıysa veya ücretsiz plandaysanız Pro uyarısı gösterilir.
3. **DXF Birimi** alanından `mm` veya `inch` seçin. Arayüz açıklaması mm için “koordinatlar 1:1 mm alınır”, inç için “koordinatlar 25.4'e bölünür” der.
4. İsteğe bağlı olarak **Parçaları Dağıt**, **SaraçCAD Başlığı** ve **50 mm × 50 mm Ölçek Karesi** seçeneklerini işaretleyin.
5. **DXF Dosyasını Oluştur** ile dosyayı indirin ve lazer yazılımında birimi kontrol ederek açın.

| Ayar | Sonuç |
| --- | --- |
| `mm` | `$INSUNITS = 4`, koordinatlar mm |
| `inch` | `$INSUNITS = 1`, koordinatlar inç |
| Yalnızca Kesim Çizgisi | `CUT` dışındaki katmanlar çıkar |
| Ölçek karesi | Ayrı `SCALE_50MM` / `SCALE_2IN` katmanı |

::: tip
Başlık seçeneği açıksa DXF içine `SARACCAD - 1:1 LEATHER PATTERN`, proje adı, tarih, birim ve `PRINT AT 100%` notu yazılır. Üretici yazılımı bu notları görmezden gelebilir; ölçeği yine ölçek karesiyle doğrulayın.
:::

## Katman ve renk eşlemesi

| SaraçCAD katmanı | DXF katmanı | Renk numarası | İçerik |
| --- | --- | --- | --- |
| Kesim Çizgisi | `CUT` | `7` | Lazer kesim ana hattı |
| Dikiş Çizgisi | `STITCH_HOLES` | `2` | Dikiş delikleri |
| Yapıştırma Bölgesi | `GLUE_AREA` | `3` | Tıraşlanıp yapıştırılacak alan |
| İnceltme | `SKIVE` | `30` | İnceltme kılavuz alanı (kesim değil) |
| Kenar İzi | `CREASE` | `4` | Kenar izi ve kenar maatı |
| Baskı | `STAMP` | `5` | Klişe/mühür, harf baskıları ve kraft |
| Referans | `REFERENCE` | `8` | Ölçü ve yardımcı çizgiler |
| Lazer | `LASER` | `6` | Kazıma geometrisi |

Çizgi stilleri DXF'te `CONTINUOUS` veya `DASHED` olarak yazılır. Kapalı çoklu çizgiler `LWPOLYLINE` (bulge destekli), yaylar `ARC` (başlangıç/bitiş açıları grup kodları `50` / `51`), daireler `CIRCLE`, doğrular `LINE` olarak aktarılır. Blok referansları `INSERT` / `BLOCK` çiftleriyle genişletilir.

::: warning
Dikiş delikleri kesim lazeri için değildir. Üretici yazılımınızda yalnızca `CUT` katmanını kesim işine, `STITCH_HOLES` katmanını gerekiyorsa işaretleme/delme işine atayın. `REFERENCE` ve görseller üretim çıktısına dahil edilmez.
:::

## Ölçek karesi ve kontrol

1. **DXF 50 mm × 50 mm Ölçek Karesi** seçeneğini açın. Kare çizimin altına, ayrı `SCALE_50MM` katmanına eklenir.
2. İnç biriminde aynı seçenek **DXF 2″ × 2″ Ölçek Karesi** olur ve `SCALE_2IN` katmanı oluşur.
3. Kareye `50 x 50 MM SCALE - PRINT AT 100%` (veya `2 x 2 IN SCALE - PRINT AT 100%`) etiketi yazılır.
4. Dosyayı lazer yazılımında açtıktan sonra kareyi ölçün. `50 mm` okunmuyorsa içe aktarma birimini değiştirin; geometriyi yeniden ölçeklemeyin.

| Belirti | Olası neden | Kontrol |
| --- | --- | --- |
| Parça iki kat küçük açıldı | DXF inç, yazılım mm sanıyor | `$INSUNITS = 1` ise yazılımda inç seçin |
| Parça 25.4 kat büyük açıldı | DXF mm, yazılım inç sanıyor | `$INSUNITS = 4` ise yazılımda mm seçin |
| Kesim hattı yok | Yanlış katman görünürlüğü | `CUT` katmanını açın |

::: tip
DXF'i tekrar SaraçCAD'e aktarabilirsiniz: **İçe Aktar → DXF** akışında `$INSUNITS` değeri önerilen birim olarak gelir, siz yine de onaylayabilirsiniz. Ayrıntılar için [İçe Aktarma ve Dosya Uyumluluğu](/export/import-formats) sayfasına bakın.
:::

## Üretim öncesi son kontrol

1. `CUT` katmanının kapalı ve tek parça konturlar içerdiğini doğrulayın.
2. Dikiş deliklerinin `STITCH_HOLES` katmanında ayrı olduğunu kontrol edin.
3. İç içe kesiklerin (`cutsHole`) doğru parçada açıldığını 3D montajda görün.
4. [1:1 PDF](/export/pdf-1to1) çıktısındaki L-cetvelle aynı ölçümü yapın; iki çıktı birbiriyle çelişmemeli.
5. Detaylı parça/delik sahipliği için [Blok Yönetimi](/layers/block-management) sayfasına dönün.

::: tip
Referans katmanı varsayılan olarak DXF'e girmez. Kart/banknot şablonu gibi referans çizgilerini kesim dosyasına da isterseniz, dışa aktarma penceresindeki **Referans katmanını dahil et** onay kutusunu işaretleyin: bu varlıklar `REFERENCE` katmanında, gri (renk 8) çizgi olarak eklenir.
:::

::: warning
DXF raster görsel taşımaz. SVG/PDF'te görünen referans görseller DXF'e aktarılmaz; komut satırında kaç görselin aktarılmadığı bildirilir. Kazıma metinlerini vektör olarak kullanmak için **Lazer & Baskı** katmanındaki yazı ve şekilleri koruyun.
:::
