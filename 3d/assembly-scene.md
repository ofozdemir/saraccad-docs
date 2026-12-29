---
title: 3D Montaj Sahnesi
description: SaraçCAD 3D montaj sahnesinde deri kalınlığı, kat sırası, dikiş delikleri, dokular, X-Ray denetimi ve patlatılmış görünüm kullanımı.
image: /images/3d-assembly.png
---

# 3D Montaj Sahnesi

3D montaj sahnesi, 2D tuvalde çizdiğiniz kapalı kesim konturlarını gerçek deri kalınlığıyla extrude eder, dikiş dizilerini delik ve iplik olarak gösterir, blokların kat sırasını görünür kılar. Geometri 2D çalışma alanındaki milimetrik verinin aynısıdır; sahneyi döndürmek veya parçayı sürüklemek ölçeği değiştirmez (`1 mm = 1 mm`).

<VideoTutorial videoId="" title="3D montaj sahnesinde katmanları ve dikişleri denetleme" />

## Sahneye geçiş ve hazırlık

1. 2D tuvalde en az bir **kapalı** kontur çizin ve `Ctrl/⌘ + G` ile blok oluşturun. Açık çizgiler 3D parça üretmez.
2. Sağ panelde bloğun **Deri kalınlığı**, **Deri rengi**, **Kat seviyesi** ve **Sırça yönü** değerlerini gerçek malzemeye göre ayarlayın.
3. Üst araç çubuğundan **3D Montaj** sekmesine geçin. Sahne yüklenirken parça, delik, kesik ve toplam kalınlık bilgisi sol üstteki kartta görünür.
4. Dikiş dizilerinizin `stitch` katmanında olduğundan emin olun; delikler 3D'de geometriyi gerçekten deler, ipler üst ve alt yüzeyde çizilir.
5. Gerekirse `Esc` ile seçim aracına dönün, parçaya tıklayarak seçin.

| 2D veri | 3D sahnedeki karşılığı |
| --- | --- |
| Kapalı `cut` konturu + blok kalınlığı | Extrude edilmiş deri parçası |
| `stackLevel` | Kat taban yüksekliği / yığın sırası |
| Dikiş dizisi (`stitch`) | Delikler + mumlu iplik görünümü |
| `cutsHole` nesneleri | İçinde kaldığı parçada açılan kesikler |
| Lazer | Üst yüzeyde kazıma izi |
| Baskı | Üst yüzeyde klişe / kabartma baskı izi |
| Referans objeleri ve aksesuarlar | Sahnedeki sabit ölçülü yardımcı cisimler / donanım |

::: tip
Sahne boş görünüyorsa konturun kapalı olduğunu ve `cut` katmanında bulunduğunu kontrol edin. Blok kalınlığı `0.1–50 mm` aralığındadır; varsayılan `1.2 mm`'dir.
:::

::: warning
3D sürükleme 2D koordinatlara yazar. Parçayı kenarından tutup taşıdığınızda konturu ve **yalnızca o parçaya ait** dikiş delikleri birlikte ötelenir; başka parçaya transfer edilmiş delikler olduğu yerde kalır.
:::

## Kamera, ViewCube ve klavye görünümleri

Fare ile boş alanda sürüklemek kamerayı döndürür, tekerlek yakınlaştırır. Sağ üstteki ViewCube yön seçimi ve **Ev (Home)** düğmesi kamerayı varsayılan görünüme ve sahneye sığdırır. `1`–`7` tuşları yönü yumuşak geçişle değiştirir; `5` ev görünümüdür.

| Tuş | Kamera yönü |
| --- | --- |
| `1` | `+Y` üstten bakış |
| `2` | `+Z` |
| `3` | `+X` |
| `4` | `-Y` alttan bakış |
| `5` | Ev / varsayılan görünüm (yeniden sığdırır) |
| `6` | `-X` |
| `7` | `-Z` |

1. Kamerayı ViewCube üzerinden döndürün veya `3` tuşuyla yan görünüm alın.
2. Katların üst üste dizilimini görmek için `5` ile ev görünümüne dönün.
3. Parçayı döndürmek için geometriyi değil kamerayı kullanın; ölçüleri 2D tuvalde doğrulayın.

::: tip
`X` tuşu X-Ray modunu açıp kapatır. Bu kısayal yalnızca **3D Montaj** çalışma alanında, bir metin alanı odaklı değilken çalışır.
:::

## Patlatılmış görünüm, X-Ray ve kat yüksekliği

Sol üstteki yardımcı şeritte **Yatay / Dik Vitrin** duruşu, **Patlatılmış montaj görünümü**, **X-Ray Modu**, **Kat taban yüksekliklerini göster** ve **PNG render indir** düğmeleri bulunur.

1. **Patlatılmış görünüm** düğmesiyle parçaları kat seviyelerine göre ayırın; montaj sırasını ve çakışma olup olmadığını görün.
2. **X-Ray** düğmesine basın veya `X` tuşuna basın. PBR yüzeyler yerine şeffaf kontur ve delik vurgusu görünür; deliklerin hizalama durumu renkle ayrılır.
3. **mm / oz** etiketli düğmeyle her katın taban yüksekliğini mm (veya arayüz birimi) olarak gösterin.
4. **Dik Vitrin** seçeneğiyle parçayı vitrin duruşunda, **Yatay** seçeneğiyle normal çalışma düzleminde görüntüleyin.

![Patlatılmış montaj görünümü](/images/exploded-view.png)

| Görünüm | Neyi denetler |
| --- | --- |
| Patlatılmış | Kat sırası, üst üste binen parçalar, delik karşılığı |
| X-Ray | Kontur sınırları, delik giriş/çıkış ağızları ve hizalama |
| Kat yükseklikleri | Her `stackLevel` için taban mm değeri |
| Dik Vitrin | Dikey sunum / kompozisyon |

::: warning
X-Ray bir denetim görünümüdür; geometriyi değiştirmez. Deliklerin farklı renkte görünmesi hizalama sorununa işaret edebilir; delikleri [Delik Aktarımı](/stitching/transfer-and-accessories) sayfasındaki kurallarla yeniden hizalayın.
:::

## Dokular, iplik ve kat sırası

Sahne altı prosedürel deri dokusu kullanır: `natural` (vaketa), `crazyhorse`, `nappa`, `suede`, `floater` ve `croc`. Doku tekrarı milimetre ölçeğine bağlıdır; örneğin `natural` yaklaşık 22.7 mm, `croc` yaklaşık 55.5 mm karo aralığına sahiptir. İplik mumlu keten/polyester görünümünde, `roughness = 0.78`, `metalness = 0`, `clearcoat = 0` parametreleriyle işlenir.

1. Parçayı seçin ve sağ panelden deri rengini/dokusunu değiştirin.
2. Dikiş dizisini seçip iplik rengini ve kalınlığını ayarlayın; varsayılan ekru `#F4EFE6` ve `0.5 mm`'dir.
3. Kat sırasını değiştirmek için parçanın yanındaki **▲ / ▼** kontrolünü veya `+` / `=` (yukarı) ve `-` / `_` (aşağı) tuşlarını kullanın.
4. Sırça yönünü **Deri Yüzünü Çevir** komutuyla `top` ↔ `bottom` arasında değiştirin.

| Kısayol | Etki |
| --- | --- |
| `+` / `=` | Seçili parçaları bir kat yukarı alır |
| `-` / `_` | Seçili parçaları bir kat aşağı alır |
| `Shift` + sürükleme | 3D sürüklemede eksen kilidi (yatay/dikey) |
| `Shift+H` / `Shift+V` | Seçili nesneleri yatay/dikey çevirir |

::: tip
Kenar tutamaçları yaklaşık `4.5 mm` toleransla paralel kenarlara yapışır. Parçayı kenarından sürükleyerek hizalamak 2D geometriyi de aynı ötelemeyle günceller.
:::

## PNG render ve üretim çıktıları

1. Kamerayı istediğiniz açıya getirin ve **PNG Render** düğmesine (veya kamera ikonuna) basın. PNG render üyelere açıktır: Ücretsiz planda **1600 × 900 · 72–96 DPI / 1x**, Pro planda **2560 × 1440 · 300 DPI / 3x (2K)**, Pro Max planda **3840 × 2160 · 300 DPI / 4x (4K)**. Misafir kullanıcılarda kapalıdır ve düğme plan penceresini açar.
2. Montaj kılavuzuna görsel ekleyecekseniz [Montaj Kılavuzu ve BOM](/3d/guide-and-bom) sayfasındaki **3D Montaj Görünümü Ekle** akışını izleyin; kılavuz görseli `1280 × 800` JPEG olarak sıkıştırılır.
3. Üretim için ölçeği [1:1 PDF](/export/pdf-1to1), lazer için [DXF](/export/dxf-laser), yazıcı şablonu için [STL](/export/stl-3dprint) çıktısını alın.
4. Parça tanımı ve delik sahipliği kuralları için [Blok ve Parça Yönetimi](/layers/block-management) sayfasına dönün.

::: warning
PNG render yalnızca görsel çıktıdır; kesim veya yazdırma ölçüsü yerine geçmez. Baskı ölçeğini her zaman PDF'teki L-cetvel ile doğrulayın.
:::
