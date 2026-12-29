---
title: Katman Sistemi
description: SaraçCAD'deki dokuz varsayılan katmanın renkleri, çizgi stilleri, görünürlük ve kilit ayarları ile üretim çıktısı üzerindeki etkileri.
image: /images/layer-manager.png
---

# Katman Sistemi

SaraçCAD'de her çizgi, çoklu çizgi, yay, metin, dikiş dizisi veya aksesuar bir katmana ait olur. Katmanlar yalnızca renk ve çizgi stili sağlamaz; hangi nesnelerin kesileceğini, hangilerinin yalnızca yardımcı olduğunu ve lazer/PDF/STL çıktısına gireceğini de belirler. Katman yöneticisi sağ panelin **Katmanlar** sekmesindedir. Üst menüdeki **Katman Yöneticisini Aç** komutu da aynı paneli gösterir.

## Varsayılan katmanlar

Proje açıldığında dokuz katman hazır gelir. Her katmanın görünürlük (`visible`) ve kilit (`locked`) durumu bağımsız değiştirilebilir.

| Katman kimliği | Türkçe ad | İngilizce ad | Renk | Çizgi stili | Açıklama |
| --- | --- | --- | --- | --- | --- |
| `cut` | Kesim Çizgisi | Cut Line | `#ff4d4d` | düz (`solid`) | Kesim hattı |
| `stitch` | Dikiş Çizgisi | Stitch Line | `#4d9fff` | kesikli (`dashed`) | Dikiş payı hattı |
| `glue` | Yapıştırma Bölgesi | Glue Zone | `#f2c94c` | taralı (`hatched`) | Yapıştırılacak alan |
| `skive` | İnceltme | Skiving | `#fb923c` | kesikli (`dashed`) | İnceltilecek alan; kesim hattı değildir, lazer kesime girmez |
| `crease` | Kenar İzi | Edge Crease | `#5fd38a` | çizgi-nokta (`dashdot`) | Kenar izi ve kenar maatı (aynı zamanda kenar süs çizgisi) |
| `fold` | 3D Katlama Ekseni | 3D Fold Axis | `#2dd4bf` | çizgi-nokta (`dashdot`) | 3D montaj simülasyonu büküm ekseni; yalnızca düz çizgi kabul eder |
| `laser` | Lazer | Laser | `#c084fc` | kesikli (`dashed`) | Yüzeye işlenecek desen ve yazılar |
| `stamp` | Baskı | Stamp / Emboss | `#f0abfc` | kesikli (`dashed`) | Klişe/mühür, harf baskıları ve kraft |
| `reference` | Referans / Ölçü | Reference / Measure | `#8b98a8` | kesikli (`dashed`) | Ölçü ve yerleşim yardımcıları; **çıktıya dahil edilmez** |

Katman listesindeki sayı, o katmandaki nesne sayısını gösterir. Aktif katmanın sol kenarı vurgulanır; yeni çizilen nesneler aktif katmana yazılır.

::: tip
Kesim hattını her zaman `cut` katmanında, dikiş deliklerini ise `stitch` katmanında çizin. Bu ayrım, lazer DXF çıktısının yalnızca gerçek kesim konturlarını almasını ve 3D montajda deliklerin doğru parçaya bağlanmasını sağlar.
:::

## Katman yöneticisini kullanma

1. Sağ panelde **Katmanlar** sekmesini açın. **Katman Yöneticisi** başlığının yanında kaç katman olduğu gösterilir.
2. Etkin katman olmak için satıra tıklayın. Sonraki çizim komutları bu katmana kaydedilir.
3. Satırın sağındaki göz simgesiyle katmanı gizleyin veya yeniden gösterin. Gizli katman satırı soluklaşır; nesneler tuvalde görünmez.
4. Kilit simgesiyle katmanı kilitleyin. Kilitli katmandaki nesneler seçilemez, taşınamaz ve düzenlenemez; satırda küçük kilit simgesi görünür.
5. Çizimden bir veya daha fazla nesne seçin, katman satırına **sağ tıklayın** ve **Seçili objeleri bu katmana taşı** komutunu çalıştırın. Hedef katman kilitliyse komut devre dışıdır.
6. **Görünüm Ayarları** bölümünden kesim dışı katmanları, dikiş deliklerini, ölçü etiketlerini ve blok çizgisi/adını ayrı ayrı açıp kapatın.

| Görünüm anahtarı | Etkisi |
| --- | --- |
| Kesim dışı katmanları göster | `stitch`, `glue`, `skive`, `crease`, `fold`, `laser`, `stamp`, `reference` nesnelerini tuvalde gösterir/gizler |
| Dikiş deliklerini göster | Dikiş dizilerine ait delik işaretlerini gösterir/gizler |
| Ölçü etiketleri | Ölçü nesnelerinin yazılarını gösterir/gizler |
| Blok çizgisi ve adı | Blok sınırını ve parça adını gösterir/gizler |

::: warning
Katmanı kilitlemek nesneleri silmez; yalnızca düzenlemeyi engeller. Bir nesneyi taşıyamıyorsanız önce nesnenin kendi kilidini ve ait olduğu katmanın kilidini kontrol edin.
:::

## Referans görseller: opaklık ve kilit koruması

PNG, JPG veya SVG olarak içe aktarılan referans görseller ölçek/konum açısından diğer nesneler gibi davranır, ancak ek olarak **Görünürlük / Opaklık** kontrolü sunar. Görseli seçin, sağ paneldeki özellikler bölümünde kaydırıcıyı veya yüzde alanını kullanın:

| Ayar | Aralık | Varsayılan | Not |
| --- | --- | --- | --- |
| `opacity` | `%5 – %100` (1% adımlarla) | `%100` | Düşük değerler görseli iz sürme altlığına dönüştürür; eski/bozuk değerler güvenli aralığa sıkıştırılır. |

Görselin kendi kilidi özellik panelindeki kilit düğmesiyle açılır/kapanır; kilitliyse başlıkta **· KİLİTLİ** görünür. Kilit koruması kapsamı şunlardır:

- Nesnenin kendi `locked` bayrağı,
- Görselin bulunduğu katmanın kilidi,
- Görselin üyesi olduğu bloğun veya blok üyelerinden birinin kilidi.

Kilitli görsel taşınamaz, döndürülemez, yeniden boyutlandırılamaz, değiştirilemez veya silinemez. Referans katmanında tutulan görseller üretim çıktılarına girmez; opaklık yalnızca tuvaldeki görünümü etkiler, kesim/dikiş geometrisini değiştirmez.

## Katmanlar ve üretim çıktısı

- **Lazer DXF:** Lazer kesim yalnızca `cut` katmanını kullanır. Referans katmanı varsayılan olarak hiçbir çıktıya dahil edilmez; dışa aktarma penceresindeki **Referans katmanını dahil et** onay kutusu işaretlendiğinde referans çizgi ve ölçü varlıkları PDF, SVG ve DXF dosyalarına eklenir. Dikiş ve katlama katmanları kesim dosyasına girmez.
- **1:1 PDF:** Kesim konturları, dikiş delikleri ve katlama çizgileri birlikte yerleştirilir. Referans/ölçü yardımcıları varsayılan olarak üretim sayfasında yer almaz; **Referans katmanını dahil et** seçeneğiyle isteğe bağlı olarak çıktıya eklenebilir.
- **3D montaj:** Bloklar `thickness` değeri kadar extrude edilir; dikiş dizileri delik ve iplik olarak, aksesuarlar ise `cutsHole` ayarına göre delik olarak işlenir. Her parça yalnızca kendine ait dikiş, `Lazer`, `Baskı` ve `Kenar İzi` izlerini taşır; alt katman izleri üst parça yüzeyine sızmaz. `İnceltme` yalnızca 2D kılavuz katmanıdır; `3D Katlama Ekseni` 3D büküm ekseni üretir.
- **Üretim özeti:** Kesim uzunluğu ve alan yalnızca `cut` katmanından; parça sayısı bloklardan; delik ve ip uzunluğu dikiş dizilerinden hesaplanır.

Katmanlarla ilgili tipik bir iş akışı:

1. `cut` katmanını etkinleştirin ve kapalı parça konturunu çizin.
2. `fold` katmanına 3D katlama eksenini, `crease` katmanına kenar izini, `glue` katmanına yapıştırma alanını ekleyin.
3. `reference` katmanına 1:1 kart veya banknot şablonu yerleştirin; bu nesne kesilmez.
4. `stitch` katmanında dikiş hattını çizin ve delikleri üretin; ayrıntı için [Parametrik Dikiş Motoru](/stitching/parametric-stitch) sayfasına bakın.
5. Nesneleri [Blok ve Parça Yönetimi](/layers/block-management) ile parçalara bağlayıp 3D montajda kat sırasını doğrulayın.

## Sık yapılan hatalar

| Belirti | Nedeni | Çözüm |
| --- | --- | --- |
| Lazer dosyasında ölçü çizgileri görünüyor | Ölçü nesnesi `cut` katmanına çizilmiş | Nesneyi `reference` katmanına taşıyın |
| Dikiş delikleri kesim dosyasında görünmüyor | Normal davranış | Dikiş delikleri PDF/3D/STL içindir; kesim DXF'i yalnızca `cut` kullanır |
| Yeni çizim yanlış renkte | Aktif katman farklı | Katman satırına tıklayarak doğru katmanı etkinleştirin |
| Nesne taşınmıyor | Katman veya nesne kilitli | Kilit simgesine tıklayın |

::: tip
Hazır 1:1 referans şablonlarını üretim katmanına karıştırmamak için [Parametrik Kalıp Sihirbazı](/stitching/wizard) içindeki referans seçeneklerini kullanın.
:::
