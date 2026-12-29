---
title: "Temel Çizim Araçları"
description: "SaraçCAD'deki tüm çizim ve düzenleme araçlarını, kısayollarını ve katman yapısını öğrenin; ilk konturunuzu adım adım çizin."
image: /images/editor-2d.png
---

SaraçCAD'de çizim, sol paneldeki araç gruplarından veya komut satırından kısaltma yazılarak yapılır. Her aracın bir harf kodu vardır; iki harfli kodlar (`CO`, `MI`, `TR`, `EX`, `RO`, `YK`, `BS`, `DI`) 350 ms içinde art arda basılır. Bu sayfa araçları ve temel çizim akışını toplu olarak anlatır. Ölçü girişinin incelikleri için [Hassas Ölçü ve Snap Sistemi](/drawing/precision-and-snaps), nesneleri değiştirmek için [Düzenleme Komutları](/drawing/editing) sayfasına bakın.

## Araç kümesi ve kısayollar

| Araç | Türkçe ad | Kısayol | Ne yapar? |
| --- | --- | --- | --- |
| Select | Seç | `Esc` (ayrıca `V`) | Nesne seçer, aktif komutu bırakır. |
| Line | Doğru | `L` | İki nokta arasında çizgi çizer. |
| Polyline | Çoklu Çizgi | `P` (`PL`) | Kesintisiz çizgi zinciri oluşturur; `Enter` ile bitirilir. |
| Rectangle | Dikdörtgen | `R` (`REC`) | Ölçülü dikdörtgen çizer. |
| Circle | Daire | `C` | Merkez + yarıçap alır. |
| Arc | Yay | `A` | Üç noktalı yay çizer. |
| Fillet | Köşe Yuvarla | `F` (`FI`) | Köşelere radüs verir. |
| Offset | Ötele | `O` (`OF`) | Dikiş payı / iç offset oluşturur. |
| Move | Taşı | `M` | Seçimi baz noktaya göre taşır. |
| Copy | Kopyala | `CO` | Seçimi baz noktaya göre çoğaltır. |
| Mirror | Ayna | `MI` | Simetrik parça oluşturur. |
| Trim | Kes | `TR` | Kesişimler arasındaki fazla parçayı kırpar. |
| Extend | Uzat | `EX` | Çizgi/yayı en yakın sınıra uzatır. |
| Join | Birleştir | `J` | Seçili çizgileri tek polyline yapar. |
| Rotate | Döndür | `RO` | Pivot çevresinde döndürür. |
| Stitch | Dikiş Deliği | `S` | Parametrik el dikişi dizisi ekler. |
| Burn | Yak | `YK` | Deseni lazer yakması olarak bağlar. |
| Deboss | Baskı | `BS` | Deseni mühür baskısı olarak bağlar. |
| Spline | Spline | `SPL` (`SP`) | Catmull-Rom eğrisi çizer. |
| Dimension | Ölçü | `D` | Milimetrik ölçü ekler. |
| Hatch | Tarama | `H` | Kapalı alana yapıştırma taraması koyar. |
| Text | Yazı | `T` | Metin / lazer kazıma yazısı ekler. |
| Measure | Ölç | `DI` | Mesafe ve alan sorgular. |
| Pan | Kaydır | `PAN` | Görünümü kaydırır. |

::: tip
Argument almayan komutları Boşluk tuşuyla da çalıştırabilirsiniz: `PL` + `Boşluk`, `C` + `Boşluk`, `MI` + `Boşluk`. Sayı yazmaya başladığınızda odak otomatik olarak komut satırına geçer; önce kutuya tıklamanız gerekmez.
:::

## Temel çizim akışı

Aşağıdaki adımlar basit bir cüzdan ön yüzü konturu oluşturur. Aynı sırayı her yeni parçada tekrarlayın.

1. **Katmanı seçin.** Sağ panelde *Kesim Çizgisi* katmanını aktif yapın. Konturun lazer kesimde doğru okunması için kesim katmanında çizmek şarttır.
2. **Dikdörtgen çizin.** `R`'ye basın, tuvalde ilk köşeyi tıklayın ve komut satırına `90,55.6` yazıp `Enter`'a basın. Bu, 90 mm genişlik ve 55,6 mm yükseklik verir. İmleç hangi çeyrekteyse dikdörtgen o yöne açılır.
3. **Köşeleri yuvarlayın.** `F`'ye basın, komut satırına `3` yazıp `Enter`'a basın; ardından yuvarlanacak köşeye tıklayın. `F 10` yazarsanız radyüs doğrudan 10 mm olarak ayarlanır.
4. **Dikiş payı oluşturun.** `O`'ya basın, mesafeyi (örneğin `5`) yazın, nesneye ve ofset yönünü belirlemek için tarafına tıklayın.
5. **Dikiş deliklerini ekleyin.** `S`'ye basıp dikiş hattına tıklayın. Varsayılan adım 3,85 mm, delik genişliği 1,2 mm'dir; detayları sağ panelden düzenleyin.
6. **Ölçüyü doğrulayın.** `DI` (Ölç) ile iki nokta arasındaki mesafeyi sorgulayın veya `D` ile kalıcı ölçü ekleyin. Ölçü nesneleri *Referans / Ölçü* katmanına yazılır ve çıktılara dahil edilmez.

::: warning
`R` aracıyla çizilen dikdörtgen, polyline değil **dikdörtgen nesnesidir**. Köşe yuvarlama ve dikiş dağıtımı için bazı işlemler polyline bekler; böyle bir durumda nesneyi seçip `Ctrl/⌘ + Shift + G` ile parçalarına ayırın, ardından `J` ile yeniden birleştirin.
:::

## Çizgi, yay ve spline kullanımı

| Araç | İlk tıklama | Sonraki adım | Bitiş |
| --- | --- | --- | --- |
| `L` Doğru | Başlangıç noktası | Bitiş noktası veya uzunluk (örn. `85`) | İkinci nokta ile otomatik. |
| `P` Çoklu Çizgi | İlk nokta | Her yeni nokta bir segment ekler; `@10,-5` göreli nokta verir | `Enter`; ilk noktaya dönersen kapalı polyline olur. |
| `A` Yay | Başlangıç noktası | Yay üzerindeki bir nokta | Bitiş noktası. |
| `SPL` Spline | İlk kontrol noktası | Diğer kontrol noktaları | `Enter`. |
| `C` Daire | Merkez | Yarıçap (örn. `12.5`) | Yarıçap girildiğinde otomatik. |

`P` ile çizim yaparken son noktayı ilk noktanın üzerine getirip `Enter`'a basarsanız polyline `closed` olarak işaretlenir. Bu, 3D montajda ve kat sırası araçlarında parçanın tek gövde olarak tanınmasını sağlar.

## Katmanlar ve üretim anlamı

Varsayılan dokuz katman vardır. Renk kodu ve çizgi stili sabittir:

| Katman | Renk | Çizgi stili | Açıklama |
| --- | --- | --- | --- |
| Kesim Çizgisi | `#ff4d4d` | Düz | Kesim hattı; lazer kesim konturu. |
| Dikiş Çizgisi | `#4d9fff` | Kesikli | Dikiş payı hattı ve delik dizileri. |
| Yapıştırma Bölgesi | `#f2c94c` | Taralı | Yapıştırılacak alan; `H` ile taranır. |
| İnceltme | `#fb923c` | Kesikli | İnceltilecek alan; kılavuzdur, lazer kesime girmez. |
| Kenar İzi | `#5fd38a` | Kesikli-noktalı | Kenar izi ve linör / kenar süs çizgisi. |
| 3D Katlama Ekseni | `#2dd4bf` | Kesikli-noktalı | 3D montaj simülasyonu büküm ekseni; yalnızca düz çizgi. |
| Lazer | `#c084fc` | Kesikli | Yüzeye işlenecek desen ve yazılar; `T`, `YK`. |
| Baskı | `#f0abfc` | Kesikli | Klişe, harf baskıları ve kraft. |
| Referans / Ölçü | `#8b98a8` | Kesikli | Çıktılara girmeyen yardımcı çizgi ve ölçüler. |

Katman görünürlüğünü göz simgesiyle, düzenlenebilirliğini kilit simgesiyle kontrol edersiniz. Gizli katmandaki nesneler snap adayı olarak da görünmez; bu, kalabalık dikiş dizilerinde çalışmayı kolaylaştırır.

## Sonraki adımlar

- Sayısal giriş, `Tab` ile alan değiştirme ve snap öncelikleri: [Hassas Ölçü ve Snap Sistemi](/drawing/precision-and-snaps).
- Taşıma, çoğaltma, aynalama ve döndürme: [Düzenleme Komutları](/drawing/editing).
- Uygulamayı ilk kez kullanıyorsanız: [Arayüz Turu](/getting-started/interface-tour).
