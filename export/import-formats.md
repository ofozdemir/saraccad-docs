---
title: İçe Aktarma ve Dosya Uyumluluğu
description: SaraçCAD'de PNG, JPG, SVG, DXF ve LeathercraftCAD .lcc dosyalarını içe aktarma; birim onayı, sınırlar, sanitize adımları ve .sarac proje uyumluluğu.
image: /images/wizard.png
---

# İçe Aktarma ve Dosya Uyumluluğu

SaraçCAD dosya menüsünden veya tuvale sürükleyerek `PNG`, `JPG/JPEG`, `SVG`, `DXF` ve `LeathercraftCAD (.lcc)` dosyalarını alabilir. Ayrıca kendi proje biçimi `.sarac` ile tüm çizim, dikiş, 3D katman ve kılavuz verisini taşır.

## Desteklenen biçimler

| Biçim | İçe aktarma | Boyut sınırı | Not |
| --- | --- | --- | --- |
| PNG / JPG / JPEG | Görsel olarak tuvale eklenir | `8 MB` | Gerçek mm ölçüsü sağ panelden ayarlanır |
| SVG | Vektör maskesi + görsel | `8 MB` | Kazıma/efekt maskesi vektörlerden üretilir |
| DXF | Geometri olarak | `20 MB` | `$INSUNITS` birim onayı ister |
| `.lcc` | LeathercraftCAD geometri + dikiş | `20 MB` | Worker ile normalize/sanitize edilir |
| `.sarac` | Tam SaraçCAD projesi | — | `Ctrl/⌘ + O` ile açılır, yerel yedektir |

1. **Dosya → İçe Aktar** seçeneğini seçin veya dosyayı tuvale bırakın. Dosya seçici `.png,.jpg,.jpeg,.svg,.lcc,.dxf` filtresini kullanır.
2. Görsel dosyaları doğrudan tuvale eklenir; **Ölçüm** bilgisini mm cinsinden girerek görsel gerçek boyuta ölçeklenir.
3. DXF için birim onay penceresi açılır; `.lcc` için ilerleme çubuğu gösterilir.
4. İçe aktarma tamamlandığında kamera sahneye sığdırılır ve komut satırında nesne/delik/grup sayıları yazılır.

::: tip
`.sarac` dosyası tüm 2D çizimleri, dikiş deliklerini, 3D katman ayarlarını ve montaj kılavuzu düzenini tek dosyada saklar. Çevrimdışı yedekleme ve aktarım için `Ctrl/⌘ + Shift + S` ile indirin.
:::

## DXF içe aktarma ve birim onayı

DXF okuyucu `LINE`, `LWPOLYLINE`, `POLYLINE/VERTEX`, `CIRCLE`, `ARC`, `ELLIPSE` ve `SPLINE` varlıklarını işler; `INSERT` referansları iç içe bloklarla birlikte gerçek geometriye çevrilir. Yaylar `50`/`51` açı kodları, polyline'lar bulge değeriyle okunur.

1. Dosya seçildiğinde **DXF Ölçeğini Onayla** penceresi açılır.
2. **Kaynak birim** ve **Ham Boyut (G × Y)** bilgisini okuyun. `$INSUNITS = 4` mm, `$INSUNITS = 1` inç olarak önerilir; değer yoksa arayüz birimi kullanılır.
3. **Milimetre (mm)** seçeneği koordinatları `1:1` alır; **İnç (inch)** seçeneği koordinatları `25.4×` büyütür.
4. **DXF'i İçe Aktar** düğmesiyle onaylayın. Tüm geometri `0,0` merkezine oturtulur ve görünüme sığdırılır.
5. Katman eşlemesi otomatiktir: kapalı dış konturlar **Kesim**, `STITCH`/`DIKIS` katmanları **Dikiş**, `FOLD`/`CREASE`/`KATLAMA` katmanları **Katlama** olur.

| DXF birimi | Davranış |
| --- | --- |
| `$INSUNITS = 4` | Koordinatlar mm, ölçek `1:1` |
| `$INSUNITS = 1` | Koordinatlar inç, mm'ye çevirmek için `×25.4` |
| `$INSUNITS` yok | Arayüz birimi varsayılan; elle onaylayın |

::: warning
DXF raster görsel taşımaz. PNG/JPG/SVG görseller DXF'e aktarılmaz; referans katmanındaki görseller de üretim çıktılarına girmez. İçe aktarılan DXF'te desteklenen geometri bulunamazsa komut satırında hata gösterilir.
:::

## LeathercraftCAD (.lcc) dosyaları

İçe aktarıcı `file_type: LeathercraftCAD` dosyalarını destekler; sürüm aralığı `1.8.0 – 2.5.6` ve ara sürümlerdir. Tanınan primitifler `LINE`, `BEZIER`, `ARC`, `CIRCLE`, `S_HOLE`, `TEXT`, `DIMENSION` ve `UNKNOWN`'dur; desteklenmeyen tipler uyarıyla atlanır.

1. `.lcc` dosyasını seçin. Aşamalar ilerleme çubuğunda görünür: **Dosya okunuyor → Şema normalize ediliyor → Geometri temizleniyor → Nesneler oluşturuluyor → Uzamsal dizin kuruluyor.**
2. Ayrıştırma mümkünse Web Worker'da çalışır; worker kurulamazsa aynı pipeline ana iş parçacığında sürdürülür.
3. Temizleme adımı mikro çizgileri kaldırır, kopyaları/örtüşenleri birleştirir ve uçları birleştirir.
4. `S_HOLE` zincirleri dikiş gruplarına dönüştürülür; bir zincirin yalnızca bir sahibi olur.
5. Kapalı konturlar `Parça 1`, `Parça 2`… adlı bloklara gruplanır.
6. Komut satırında nesne sayısı, dikiş grubu, delik, parça ve temizleme özeti gösterilir.

| İstatistik | Anlamı |
| --- | --- |
| `shapes` / `entities` | Okunan ve üretilen nesne sayısı |
| `stitchGroups` / `holes` | Dikiş dizileri ve delikler |
| `pieces` | Kapalı konturlardan oluşan parçalar |
| `microLinesRemoved`, `duplicatesRemoved`, `overlapsMerged`, `endpointsWelded` | Otomatik temizleme sonuçları |
| `warnings` | Atlanan tipler ve kopuk delik zincirleri |

::: warning
Geçersiz JSON, hatalı `file_type`, eksik `shapes` dizisi, desteklenen geometri bulunmaması veya `20 MB` üstü dosya açıkça hata verir. Uyarıları okuyun; özellikle kopuk `S_HOLE` zincirleri bağımsız delik olarak korunur ve elle hizalanması gerekebilir.
:::

![Parametrik şablon önizlemesi](/images/wizard.png)

## Uyumluluk ve sonraki adımlar

1. İçe aktarılan geometriyi 2D tuvalde ölçün; mm esaslı çalışma alanında `1 mm = 1 mm` korunur.
2. Parçaları bloklayıp kalınlık/kat sırasını ayarlayın; ardından [3D Montaj](../3d/assembly-scene.md) sahnesinde kontrol edin.
3. Lazer için [DXF](./dxf-laser.md), baskı için [PDF](./pdf-1to1.md), yazıcı şablonu için [STL](./stl-3dprint.md) çıktısını alın.
4. Sık kullanılan ölçüler için [Parametrik Kalıp Sihirbazı](../stitching/wizard.md) ile şablon üretebilirsiniz.
5. Proje dosyasını `.sarac` olarak indirip yedekleyin; bulut tarafı için [Bulut Projeler ve Paylaşım](../cloud/projects-and-sharing.md) sayfasına bakın.

::: tip
İçe aktarma sonrası delikler farklı parçalarda görünüyorsa delik sahipliği kurallarını [Blok Yönetimi](../layers/block-management.md) ve [Delik Aktarımı](../stitching/transfer-and-accessories.md) sayfalarından kontrol edin.
:::
