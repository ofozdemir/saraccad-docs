---
title: Klavye Kısayolları
description: SaraçCAD araç, düzenleme, komut satırı, dosya, 3D görünüm ve montaj kılavuzu klavye kısayollarının tam listesi.
image: /images/3d-assembly.png
---

# Klavye Kısayolları

SaraçCAD, AutoCAD esintili tek harfli araç kısayolları ve iki harfli `chord` komutları kullanır. Ardışık tuşlar **350 ms** içinde basılmalıdır; aksi hâlde ilk tuşun tek harfli eylemi çalışır. Kısayollar metin alanında yazarken tetiklenmez.

## Dosya ve genel kısayollar

| Kısayol | İşlem |
| --- | --- |
| `Ctrl/⌘ + S` | Bulut-öncelikli hızlı kayıt |
| `Ctrl/⌘ + Shift + S` | Yerel `.sarac` dosyası indir |
| `Ctrl/⌘ + O` | Proje aç |
| `Ctrl/⌘ + N` | Yeni proje |
| `Ctrl/⌘ + K` | Komut satırına odaklan |
| `Ctrl/⌘ + A` | Tüm nesneleri seç |
| `Ctrl/⌘ + C` | Seçimi kopyala |
| `Ctrl/⌘ + V` | İmleç konumuna yapıştır |
| `Ctrl/⌘ + Z` | Geri al |
| `Ctrl/⌘ + Y` / `Ctrl/⌘ + Shift + Z` | Yinele |
| `Ctrl/⌘ + G` | Seçili nesnelerden blok oluştur |
| `Ctrl/⌘ + Shift + G` | Bloğu ayır / parçala |
| `Esc` | Çizimi iptal et,Seç aracına dön, pencereyi kapat |
| `Enter` | Aktif çizimi tamamla |

::: tip
`Ctrl/⌘ + S` kayıtlı bulut projesini anında günceller; proje yoksa veya giriş yapılmadıysa ilgili pencere açılır. Ayrıntılar için [Bulut Projeler](./projects-and-sharing.md) sayfasına bakın.
:::

## Araç kısayolları

| Araç | Kısayol | Takma ad / not |
| --- | --- | --- |
| Seç | `Esc` veya `V` | Çizimi iptal eder, seçim aracına döner |
| Doğru | `L` | İki nokta arasında çizgi |
| Çoklu Çizgi | `P` | `PL` ile de çalışır |
| Dikdörtgen | `R` | `RE` / `REC` takma adı |
| Daire | `C` | Merkez + yarıçap |
| Yay | `A` | Üç noktalı yay |
| Köşe Yuvarla | `F` | `FI` takma adı |
| Ötele | `O` | `OF` takma adı |
| Taşı | `M` | Referans noktasına göre |
| Kopyala | `CO` | `Ctrl/⌘ + C` ile de kopyalanır |
| Ayna | `MI` | Simetrik parça |
| Kes (Trim) | `TR` | Fazla çizgileri kırpar |
| Uzat | `EX` | En yakın sınıra uzatır |
| Birleştir | `J` | Seçili çizgileri tek polyline yapar |
| Döndür | `RO` | Pivot noktasını sürükle veya snap ile seç, açı yaz |
| Dikiş Deliği | `S` | Seçim varsa seçime uygular, yoksa aracı açar |
| Körük Açılımı | `GU` | Kavis yolundan dikey/yatay körük şeridi üretir |
| Denk Dikiş | `MD` | Referans uzunluk ve delik sayısına eş dikiş üretir |
| Yatay Çevir (Flip H) | `Shift + H` | Yüzen seçim barından tekil/çoklu seçimi çevirir |
| Dikey Çevir (Flip V) | `Shift + V` | Yüzen seçim barından tekil/çoklu seçimi çevirir |
| Yak (Burn) | `YK` | `Y` tek harfli bekleme tuşu |
| Baskı (Deboss) | `BS` | `B` tek harfli bekleme tuşu |
| Spline | `SPL` | `SP` takma adı |
| Ölçü | `D` | Milimetrik ölçü ekler |
| Tarama (Hatch) | `H` | Yapıştırma alanı |
| Yazı | `T` | Satır içi editör |
| Ölç | `DI` | Mesafe ve alan sorgusu |
| Kaydır (Pan) | `PAN` | Araç paletindeki gezinme aracı |

| Ek tuşlar | İşlem |
| --- | --- |
| `E` veya `Delete` / `Backspace` | Seçili nesneleri siler |
| `G` | Izgarayı aç / kapat |
| `K` | Nesne yakalamayı aç / kapat |
| Ok tuşları | Seçimi bir grid aralığı kadar taşır |
| `0–9`, `.`, `,`, `@`, `-` | Aktif çizimde sayı girişini komut satırına yönlendirir |

::: warning
İki harfli komutlarda ikinci tuş `350 ms` içinde basılmalıdır. Örneğin `TR` için `T` ve `R` hızlıca art arda basılır; yavaş basarsanız `T` (Yazı) aracı çalışır. `S` tuşu seçili nesne varsa dikiş ayarlarını açar, seçim yoksa Dikiş aracını etkinleştirir.
:::

## Komut satırı ve düzenleme

Komut satırı (`Ctrl/⌘ + K`) çizim sırasında ölçü girişi için de kullanılır. Bir nokta işaretledikten sonra sayı yazmaya başlayabilirsiniz; rakam tuşu otomatik olarak komut satırına odaklanır.

| Komut | Etki |
| --- | --- |
| `GRID 5` | Grid aralığını 5 mm yapar |
| `BLOCK` / `BLK` | `Ctrl/⌘ + G` ile aynı blok oluşturma |
| `EXPLODE` | `Ctrl/⌘ + Shift + G` ile aynı ayırma |
| `DT` | Dikişleri hedef parçaya transfer et |
| `S` (seçili dizi) | Dikiş dizisini yeniden üret |

Dikiş parametreleri, köşe algılama ve yeniden üretme kuralları için [Parametrik Dikiş](../stitching/parametric-stitch.md) sayfasına bakın.

::: tip
`Alt` ile snap atlama, `Shift` ile eksende kilitli taşıma teknik çizim ölçüsünde kullanılır. Yakalama toleransı sabit mm değil, yaklaşık `8 ekran pikselidir`.
:::

## 3D sahne kısayolları

Bu kısayollar yalnızca **3D Montaj** çalışma alanında, metin alanı odaklı değilken çalışır.

| Tuş | Etki |
| --- | --- |
| `X` | X-Ray denetim modunu aç / kapat |
| `1` | `+Y` görünümü |
| `2` | `+Z` görünümü |
| `3` | `+X` görünümü |
| `4` | `-Y` görünümü |
| `5` | Ev görünümü (yeniden sığdırır) |
| `6` | `-X` görünümü |
| `7` | `-Z` görünümü |
| `+` / `=` | Seçili parçaları bir kat yukarı al |
| `-` / `_` | Seçili parçaları bir kat aşağı al |
| `Shift` + sürükleme | Eksen kilitli 3D taşıma |

Kamera, ViewCube ve patlatılmış görünüm ayrıntıları için [3D Montaj Sahnesi](../3d/assembly-scene.md) sayfasına bakın.

## Montaj kılavuzu kısayolları

| Tuş | Etki |
| --- | --- |
| `V` / `Esc` | Seç / Taşı aracına döner |
| `#` veya `Shift + 3` | Adım numarası aracını açar |

Kılavuzda parçalar 1:1 kilitlidir; araçlar ve BOM düzeni için [Montaj Kılavuzu ve BOM](../3d/guide-and-bom.md) sayfasını izleyin.

::: warning
Kısayollar input, textarea veya düzenlenebilir alan odaktayken çalışmaz. Komut satırına yazarken `Esc` düzenlemeyi bırakır ve seçim aracına döner.
:::
