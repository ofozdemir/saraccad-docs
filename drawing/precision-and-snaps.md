---
title: "Hassas Ölçü ve Snap Sistemi"
description: "SaraçCAD'de komut satırıyla milimetre girişi, göreli koordinatlar, Tab ile alan değiştirme ve yakalama (snap) önceliklerini öğrenin."
image: /images/editor-2d.png
---

SaraçCAD'de doğru ölçü iki kaynaktan gelir: **komut satırına yazdığınız sayılar** ve **fare imlecinin yakalandığı geometrik noktalar**. İkisini birlikte kullanarak kalıbı milimetre hassasiyetinde çizersiniz. Bu sayfa sayısal giriş biçimlerini, snap türlerini ve klavye ile hassas yerleştirmeyi ayrıntılı olarak anlatır. Araç listesi için [Temel Çizim Araçları](/drawing/basics), nesne değiştirme için [Düzenleme Komutları](/drawing/editing) sayfasına bakın.

## Komut satırı ile sayısal giriş

Çizim sırasında bir rakam, nokta, virgül, eksi işareti veya `@` tuşuna bastığınızda odak otomatik olarak komut satırına geçer. Böylece önce kutuya tıklamanız gerekmez. `Enter` değeri işler; **Boşluk** yalnızca argumentsız komutları (`L`, `R`, `C`, `PL`, `MI`, `TR` vb.) çalıştırır.

| Girdi | Anlamı | Örnek kullanım |
| --- | --- | --- |
| `85` | Tek mesafe. Doğru/çoklu çizgide son noktadan imleç yönünde 85 mm ilerler; dairede yarıçap olur. | `L` → ilk nokta → `85` |
| `90,55` | İki sayı. Dikdörtgende genişlik,yükseklik; çizgi/spline'da son noktadan göreli `dx,dy`. | `R` → ilk köşe → `90,55` |
| `@10,-5` | Açıkça göreli nokta: son noktaya `+10 mm / -5 mm` ekler. | `P` → nokta → `@10,-5` |
| `12.5` | Daire yarıçapı veya doğru uzunluğu. | `C` → merkez → `12.5` |
| `F 10` | Komut + argüman: köşe yuvarlama radyüsünü 10 mm yapar ve aracı açar. | Komut satırına `F 10` |
| `GRID 5` | Izgara aralığını 5 mm yapar. | Komut satırına `GRID 5` |
| Boş `Enter` | Aktif çizimi bitirir; kopyalama döngüsünü kapatır. | `P` → noktalar → `Enter` |

### Quadrant duyarlı sayısal çizim

`R` ile ilk köşeyi tıklayıp `50,50` yazdığınızda SaraçCAD işaretleri **imlecin bulunduğu çeyrekten** alır. İlk köşenin sağındaysanız genişlik pozitif, solundaysanız negatif kabul edilir; yükseklik için de üst/alt yön aynı şekilde belirlenir. Dikdörtgen her zaman pozitif genişlik ve yükseklikle kaydedilir, yani çizim yönünden bağımsız aynı sonucu görürsünüz.

| İmlecin konumu | `50,50` girdisinin yönü |
| --- | --- |
| Sağ üst | 50 mm sağa, 50 mm yukarı |
| Sağ alt | 50 mm sağa, 50 mm aşağı |
| Sol üst | 50 mm sola, 50 mm yukarı |
| Sol alt | 50 mm sola, 50 mm aşağı |

`L` (Doğru) ve `P` / `PL` (Çoklu Çizgi) için `dx,dy` son noktaya göredir ve aynı çeyrek kuralı işaretleri belirler: `20,10` son noktadan 20 mm sağa, 10 mm yukarı demektir. `@20,10` öneki bunu açıkça belirtir ve uzun polyline'larda okunabilirliği artırır. `C` (Daire) ile merkez tıklandıktan sonra yazdığınız `12.5` yarıçap olur; canlı önizleme yarıçapı imlecin merkezden bulunduğu yöne göre gösterir.

::: tip
`Tab` tuşu sayısal alanlar arasında geçiş yapar. İlk kez bastığınızda girdiye `,` ekler ve ikinci alana geçer; tekrar bastığınızda birinci ve ikinci alan arasında gidip gelir. Örneğin `90` yazıp `Tab`, ardından `55` yazıp `Enter` aynı sonucu verir.
:::

### Doğrudan mesafe girişi (Direct Distance Entry)

`M` veya `CO` ile baz noktayı seçtikten sonra hedefi tıklamak yerine yalnızca bir sayı yazın. SaraçCAD sayıyı **baz noktadan imlecin o anki yönüne** uygular; `40` ve imleç sağdaysa parça tam 40 mm sağa taşınır. `Shift` ile yön 0°/45°/90° katlarına kilitlenir, böylece yazdığınız mesafe tam eksen yönünde uygulanır. Kopyalada referans noktası sabit kalır; her yeni mesafe aynı bazdan ölçülür ve bir sonraki kopya için döngü açık kalır.

## Snap türleri ve öncelik

Snap, imleci mevcut geometrinin önemli noktalarına yapıştırır. Varsayılan tolerans **yaklaşık 8 ekran pikselidir**; sabit bir mm değeri değildir. `BASE_PX_PER_MM = 4` ve `SNAP_TOLERANCE_PX = 8` olduğundan mm cinsinden tolerans `8 / (4 × zoom)` formülüyle hesaplanır. Yakınlaştıkça dünya birimindeki tolerans küçülür ama imleç hissi aynı kalır.

Birden fazla aday varsa yüksek öncelik kazanır; eşitlikte imlece daha yakın olan seçilir:

| Snap türü | Öncelik | Ne zaman devreye girer? |
| --- | --- | --- |
| Uç Nokta (endpoint) | 100 | Çizgi, dikdörtgen, polyline veya spline uçlarına yaklaşınca. |
| Kesişim (intersection) | 95 | İki segmentin kesiştiği noktada. |
| Merkez (center) | 90 | Daire ve yay merkezinde. |
| Orta Nokta (midpoint) | 80 | Segment ortasında. |
| Dik (perpendicular) | 70 | Son noktadan bir segmente dik izdüşümde. |
| Grid | 10 | Izgara görünürken grid noktalarına yaklaşınca. |

Aktif çizimde henüz nesneye dönüşmemiş polyline parçalarının uçları ve orta noktaları da snap adayıdır. Grid yakalaması, `K` ile snap kapatılsa bile **1 mm hassasiyetle** çalışmaya devam eder; tamamen serbest imleç için `Alt` tuşunu kullanın.

## Fare ve klavye ile hassas yerleştirme

1. **Snap'i açık tutun.** `K` durumu komut satırındaki mıknatıs düğmesinden izlenir. Kapatırsanız yalnızca uç nokta/kesişim yakalaması kapanır, grid kalır.
2. **Izgarayı ayarlayın.** `G` aç/kapat; `GRID 1` veya `GRID 5` ile aralığı değiştirin. Kartlık için 1 mm, çanta paneli için 5 mm pratiktir.
3. **Serbest yerleştirmek için `Alt`'a basılı tutun.** Bir nesneyi sürüklerken `Alt`, snap'i o sürükleme için geçici olarak devre dışı bırakır. Boş tuvalde `Alt + sürükleme` görünümü kaydırır.
4. **Eksene kilitlemek için `Shift`'e basılı tutun.** Taşıma/kopyalama hedef noktası ve sürükleme, 0°/45°/90° katlarına kilitlenir. Taşımada sayısal mesafe yazarsanız bu yön kullanılır.
5. **Değeri yazın, onaylayın.** `Enter` ile işlem tamamlanır. Yanlış girişte komut satırı hata mesajı verir; alanı temizleyip yeniden yazabilirsiniz.

| Tuş | Etkisi |
| --- | --- |
| `Tab` | Sayısal alanlar (`width,height` / `dx,dy`) arasında geçiş. |
| `Shift` (sürükleme/hedef) | 0°/45°/90° eksen kilidi. |
| `Alt` (sürükleme) | Snap geçici olarak kapalı; boş altta pan. |
| `G` | Izgara görünürlüğü. |
| `K` | Nesne yakalama açık/kapalı. |
| `Esc` | Aktif çizimi iptal eder, komut satırını temizler. |

## Sık karşılaşılan hatalar

| Belirti | Nedeni | Çözüm |
| --- | --- | --- |
| Dikdörtgen ters yöne açıldı | İmleç farklı çeyrekteydi. | İlk köşeyi tıkladıktan sonra imleci istediğiniz yöne getirin veya negatif değer kullanın. |
| Çizgi istenen uzunlukta değil | Tek sayı imleç yönünü kullandı. | `@dx,dy` ile açık göreli koordinat verin veya `Shift` ile yönü kilitleyin. |
| Delikler hizalanmıyor | Snap kapatılmış veya gizli katmandaki kenar seçilemiyor. | `K`'yi açın, ilgili katmanı görünür yapın. |
| Nesne tam hizalanamıyor | Grid yakalaması baskın. | `Alt + sürükleme` ile serbest yerleştirin. |
| `Tab` çalışmıyor | Aktif komut sayısal alan desteklemiyor. | Yalnızca `line`, `polyline`, `rect`, `circle`, `move`, `copy` için geçerlidir. |

::: warning
Snap toleransı ekran pikseli cinsindendir. Çok fazla yakınlaştırıp küçük delikleri düzenlerken mm cinsinden tolerans küçülür; bu beklenen bir davranıştır. Ölçüyü komut satırından yazmak her zaman en güvenli yöntemdir.
:::

## İlgili sayfalar

- Tüm araçlar ve katmanlar: [Temel Çizim Araçları](/drawing/basics)
- Taşıma, kopyalama ve aynalama: [Düzenleme Komutları](/drawing/editing)
- Arayüzdeki snap ve grid düğmeleri: [Arayüz Turu](/getting-started/interface-tour)
