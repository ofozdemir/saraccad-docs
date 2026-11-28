---
title: Montaj Kılavuzu ve BOM
description: "SaraçCAD montaj kılavuzu oluşturma: A4/US Letter sayfalar, 1:1 parça yerleşimi, 3D görsel, ölçek kutusu ve otomatik malzeme listesi (BOM)."
image: /images/guide-bom.png
---

# Montaj Kılavuzu ve BOM

**Montaj Kılavuzu** çalışma alanı, 2D verilerden parça geometrilerini toplar, çok sayfalı bir kılavuz düzeni oluşturur ve üretim verisi tablosunu (BOM) otomatik doldurur. Parçalar sayfaya **1:1 kilitli** yerleştirilir; 3D görseller ve oklar okuma kolaylığı için serbest boyutlanır.

## Kılavuz sayfasını hazırlama

1. Üst araç çubuğundan **Montaj Kılavuzu** sekmesine geçin.
2. Üst şeritten kağıt boyutunu **A4** (`210 × 297 mm`) veya **US Letter** (`215.9 × 279.4 mm`) seçin; yönü **Portrait (Dikey)** / **Landscape (Yatay)** olarak ayarlayın.
3. **Sayfa** düğmesiyle yeni sayfa ekleyin, **çöp kutusu** düğmesiyle aktif sayfayı silin. Sayfa numarası üstte `Sayfa n / toplam` olarak gösterilir.
4. Sol paneldeki **Kılavuz Öğeleri** kartlarından **3D Montaj Görünümü Ekle**, **2D Çizim (Bütün Görünüm) Ekle**, **Üretim Verisi Tablosu** ve **Ölçek Kutusu Ekle** öğelerini sayfaya tıklayarak veya sürükleyerek ekleyin.
5. **Parça Havuzu**'ndan bir parçaya tıklayın ya da sayfaya sürükleyin. Parça gerçek mm ölçüsüyle, imleç merkezli yerleşir.

| Öğe | İçerik | Ölçek davranışı |
| --- | --- | --- |
| Parça | Kapalı kontur, dikiş delikleri, katlama çizgileri | 1:1 kilitli |
| 3D Montaj Görünümü | Şeffaf sahne görseli (`1600 × 1000 px` kaynak) | Köşelerden orantılı |
| 2D Çizim | Tüm katmanların ölçekli şeması | Sayfaya sığdırılır |
| Üretim Verisi Tablosu | BOM satırları | Kutuya otomatik sığdırılır |
| Ölçek Kutusu | `50 × 50 mm`, `10 mm` çentikli | 1:1 kilitli |

::: tip
Ölçek kutusu arayüz birimi **imperial** ise `2" × 2"` olarak adlandırılır; metrikte **5×5 cm Ölçek Kutusu Ekle** görünür. İkisi de aynı `50 × 50 mm` referansını temsil eder.
:::

::: warning
Sayfa sınırlarının dışına taşan parçalar üstte uyarı oluşturur. `Sayfa: genişlik × yükseklik mm` bilgisini kontrol edip parçayı geri taşıyın veya yeni sayfa ekleyin.
:::

## Parça görünümü ve delik sahipliği

Parça kartının üstündeki **Parça görünüm ayarları** menüsünden **Dikiş delikleri**, **Katlama çizgileri**, **Parça adı etiketi** ve **Siyah-beyaz teknik / Renkli dolgu** stilini seçebilirsiniz. Kartın altında `{genişlik} × {yükseklik} mm · 1:1 kilitli` bilgisi gösterilir.

1. Bir parça ekleyin ve ayarlar menüsünden dikiş deliklerini açın.
2. Renkli dolgu stilini seçerek deri rengini temsil edin; teknik stil siyah-beyaz üretim çizimi verir.
3. Katlama çizgilerini göstererek montaj yönünü belirtin.
4. Parçayı taşımak için **Seç / Taşı** aracıyla sürükleyin; döndürmek ve boyutlandırmak için tutamaçları kullanın.

Bir dikiş dizisinin yalnızca **bir sahibi** olabilir. Delikler parçanın kendi konturları içinde (kenar toleransı dahil) filtrelenir; komşu parçaya transfer edilmiş delikler kaynak parçanın şablonunda görünmez. Bu sayede karşılıklı dikişlerde delikler iki parçada tekrar çizilmez.

::: warning
2D çizimde kapalı kontur yoksa **Parça Havuzu** boş kalır. Önce kesim katmanında kapalı bir şekil çizin ve `Ctrl/⌘ + G` ile blok oluşturun. Ayrıntılar için [Blok Yönetimi](../layers/block-management.md) sayfasına bakın.
:::

## BOM tablosunu düzenleme

**Üretim Verisi Tablosu** kartı, eklendiği anda 2D projeden alınan verilerle doldurulur; sonraki 2D değişiklikleri mevcut satırları kendiliğinden güncellemez. Sütun başlıkları sabittir:

| Parça Adı | Adet | Kalınlık | Ölçü (G × Y) | Dikiş Uzunluğu |
| --- | --- | --- | --- | --- |
| Blok adı veya “Grupsuz Çizimler (Genel)” | Parça sayısı | Blok kalınlığı (mm) | Sınır kutusu genişlik × yükseklik | Dikiş dizilerinin toplam iplik uzunluğu |

1. **Üretim Verisi Tablosu** kartını sayfaya ekleyin.
2. Bir hücreye çift tıklayın, değeri yazın ve onaylayın. Değişiklikler yalnızca o kılavuz bloğuna uygulanır; 2D nesne adı değişmez.
3. Satır eklemek için tablo altındaki **+** düğmesini, satır silmek için **×** düğmesini kullanın.
4. Kutuyu yeniden boyutlandırdığınızda yazı boyutu, satır aralığı ve kenarlıklar birlikte ölçeklenir; içerik kırpılmaz.

::: tip
BOM'daki `Dikiş Uzunluğu` alanı iplik tüketimi tahminidir. Gerçek değişim bir dikiş dizisinin adımını (`pitch`) değiştirdiğinizde [Parametrik Dikiş](../stitching/parametric-stitch.md) sayfasındaki yeniden üretme adımlarını uygulayın.
:::

### Otomatik donanım adetleri

BOM bloğu projedeki tüm `accessory` nesnelerini (monteli olsun veya olmasın) sayar ve `kind | diameter | metalPreset` anahtarıyla gruplar; böylece aynı tür, çap ve kaplamaya sahip parçalar tek satırda toplanır.

| Donanım | Otomatik satır kuralı | Adet birimi |
| --- | --- | --- |
| Perçin | Her çap ve kaplama kombinasyonu ayrı satır | `N adet` |
| Mıknatıs çıtçıt | Erkek ve dişi adedinin küçüğü takım sayısı; fazlası ayrı erkek/dişi satırı | `N takım` / `N adet` |
| Diğer türler | Bilinmeyen `kind` kendi satırını açar | `N adet` |

- Kaplama seçenekleri: **Pirinç, Antrasit, Altın, Gümüş, Mat Siyah**.
- Çap seçenekleri: **6, 8, 10, 12, 14, 18 mm**; satır adı `Perçin (Ø 8 mm, Pirinç)` biçimindedir.
- Donanım satırları `Donanım & Aksesuarlar (Hardware)` başlığı altında listelenir; kalınlık ve dikiş uzunluğu hücreleri `—` olur.

Bu gruplama PDF çıktısında da korunur: BOM başlığı, bölüm/donanım satır renkleri ve hücre sınırları aynı kalır; uzun satırlar sayfaya sığması için küçültülür. BOM'u güncel 2D verilerle yenilemek için mevcut bloğu silip kartı yeniden ekleyin.

## Araçlar, kılavuzları numaralandırma ve PDF

Sol üstteki araç paleti **Seç / Taşı**, **Metin**, **Adım numarası**, **Ok** ve **Serbest işaret** seçeneklerini içerir. Ok ve işaret uçları tutamaçlarla taşınır.

| Kısayol | Etki |
| --- | --- |
| `V` / `Esc` | Seç / Taşı aracına döner |
| `#` veya `Shift + 3` | Adım numarası aracını açar (sürekli numaralandırma) |
| `+` / `-` (3D alan) | Seçili parçayı kat yukarı/aşağı alır |

1. **Adım numarası** aracını seçin ve parçaların yanına tıklayın; numaralar `nextStep` değerinden sırayla artar.
2. **Ok** aracıyla yön oku çizin; gerekirse eğri ok seçeneğini kullanın.
3. **Metin** aracıyla açıklama ekleyin.
4. **Kılavuzu PDF Olarak İndir** düğmesiyle tüm sayfaları PDF'e aktarın. Kılavuzu ücretsiz hazırlayıp önizleyebilirsiniz; PDF indirmek Pro planı gerektirir.

![Montaj kılavuzu ve BOM görünümü](/images/guide-bom.png)

::: warning
Parça blokları 1:1 kilitlidir; sayfada küçültüp büyütmek ölçüyü değiştirmez. Baskıda **Gerçek boyut / 100%** seçin ve sayfadaki ölçek kutusunu cetvelle doğrulayın.
:::

## Son kontrol

1. Her parçanın doğru sayfada ve sayfa sınırları içinde olduğunu kontrol edin.
2. Dikiş deliklerinin yalnızca ilgili parçada göründüğünü doğrulayın.
3. BOM satırlarının ad, adet ve kalınlık değerlerini gerçek malzemeyle karşılaştırın.
4. Kılavuz PDF'ini yazdırıp `50 mm` ölçek kutusunu ölçün; ardından [1:1 PDF](../export/pdf-1to1.md) çıktısıyla aynı ölçek kontrolünü tekrarlayın.
