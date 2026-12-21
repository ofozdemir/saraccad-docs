---
title: Sıkça Sorulan Sorular
description: "SaraçCAD hakkında sık sorulan sorular: ücretsiz plan, 1:1 ölçek, dosya biçimleri, 3D montaj, bulut paylaşımı ve sorun giderme."
image: /images/3d-assembly.png
---

# Sıkça Sorulan Sorular

Bu sayfa SaraçCAD kullanıcılarının en sık sorduğu soruları özetler. Ayrıntılı adımlar ilgili rehber sayfalarındadır.

## Genel ve planlar

### SaraçCAD ücretsiz mi? Verilerim tarayıcıda mı kalıyor?

SaraçCAD tarayıcıda çalışan, **local-first** bir çalışma alanıdır. Geometri mm cinsinden yerel olarak tutulur; bulut kaydı isteğe bağlıdır. Ücretsiz plan A4/A3 filigranlı PDF, SaraçCAD damgalı STL ve **1 özel + 10 açık** proje kotasını içerir. **Pro ($9/ay)** 2K PNG, DXF, montaj kılavuzu PDF'i, filigransız markalı PDF ve **50 özel + sınırsız açık** proje sunar. **Pro Max ($19/ay)** 4K PNG, tamamen sınırsız bulut kotası, MCP entegrasyonu ve öncelikli özellik talebini ekler. Ayrıntılar [Abonelik Planları ve Fiyatlandırma](./pricing-and-plans.md) sayfasındadır.

### MCP'yi hangi planlarda kullanabilirim?

MCP entegrasyonu **yalnızca Pro Max** planında kullanılabilir. Ücretsiz ve standart Pro hesapları API anahtarı oluşturamaz; MCP istekleri `403 Forbidden` ile reddedilir. Kurulum için [MCP Entegrasyonu](./mcp.md) sayfasına bakın.

### Çalışmamı nasıl yedeklerim?

`Ctrl/⌘ + S` ile buluta kaydedin. Çevrimdışı yedek ve aktarım için `Ctrl/⌘ + Shift + S` ile `.sarac` dosyası indirin. Bu dosya 2D çizimleri, dikiş deliklerini, 3D katman ayarlarını ve kılavuz düzenini içerir.

### Ücretsiz bulut kotası nedir?

Ücretsiz plan **1 özel + 10 herkese açık** proje sınırına sahiptir. Kotaya ulaştığınızda çalışmanızı `.sarac` olarak indirebilirsiniz.

::: tip
Misafir olarak çizim yapabilirsiniz; bulut kayıt için üyelik, DXF için Pro planı gerekir. Planlar ve paylaşım ayrıntıları [Bulut Projeler ve Paylaşım](./projects-and-sharing.md) ve [Abonelik Planları ve Fiyatlandırma](./pricing-and-plans.md) sayfalarındadır.
:::

## Ölçek, çıktı ve dosyalar

### 1:1 PDF çıktısını nasıl doğrularım?

PDF'i görüntüleyicide **Gerçek boyut / 100%** ile yazdırın, **Sığdır** seçeneğini kullanmayın. Sağ alt köşedeki L-cetvel metrikte `50 mm` (aralıklar `10 mm`), inçte `2"` (aralıklar `0.5"`). Çok sayfalı çıktıda sayfalar `20 mm` örtüşür. Ayrıntılar: [1:1 PDF](../export/pdf-1to1.md).

### DXF hangi birimi kullanıyor?

Varsayılan olarak mm (`$INSUNITS = 4`, `$MEASUREMENT = 1`). İnç seçilirse koordinatlar `25.4`'e bölünür ve `$INSUNITS = 1` yazılır. Lazer yazılımında aynı birimi seçin; ölçek karesi (`50 × 50 mm` veya `2″ × 2″`) kontrolü sağlar. Ayrıntılar: [Lazer DXF](../export/dxf-laser.md).

### Hangi dosyaları içe aktarabilirim?

`PNG`, `JPG/JPEG`, `SVG`, `DXF`, `LeathercraftCAD (.lcc)` ve kendi `.sarac` projeniz. Görsel ve LCC/DXF sınırları sırasıyla `8 MB` ve `20 MB`'dır. LCC `1.8.0–2.5.6` sürümlerini destekler. Ayrıntılar: [İçe Aktarma](../export/import-formats.md).

### STL bir kesim dosyası mı?

Hayır. STL, 3D yazıcı için şablon dosyasıdır: mm, binary, Z-up, taban `z=0`. Kalıbın kesimi için PDF veya DXF kullanın. Ayrıntılar: [3D Yazıcı STL](../export/stl-3dprint.md).

### Görseller DXF'e neden girmez?

DXF raster görsel tutmaz. Görseller SVG/PDF çıktısına gerçek konum ve mm ölçüsüyle aktarılır; referans katmanındaki görseller üretim çıktılarına dahil edilmez.

::: warning
PDF'de yanlış ölçüm görüyorsanız sorun genellikle yazdırma iletişim kutusundaki **Sayfaya sığdır** seçeneğidir. PDF dosyasını yeniden ölçeklemeyin; yazdırma ayarını düzeltin.
:::

## 3D ve dikiş

### 3D sahne neden boş?

3D parça için `cut` katmanında **kapalı** bir kontur ve tercihen bir blok gerekir. Açık çizgiler extrude edilmez. Blok kalınlığını ve kat seviyesini sağ panelden kontrol edin. Ayrıntılar: [3D Montaj Sahnesi](../3d/assembly-scene.md).

### Dikiş delikleri neden yanlış parçada görünüyor?

Her dikiş dizisinin tek bir sahibi vardır (`parentId` veya kaynak hattın bloğu). Transfer edilmiş diziler hedef parçaya aittir; kaynak parçada görünmez. Kenardaki delikler tolerans dahilinde kendi konturuna atanır. Ayrıntılar: [Blok Yönetimi](../layers/block-management.md) ve [Delik Aktarımı](../stitching/transfer-and-accessories.md).

### X-Ray ne işe yarar?

X-Ray geçici bir denetim görünümüdür: konturları ve delik ağızlarını vurgular, delik hizalamasını renkle gösterir. Geometriyi değiştirmez. 3D çalışma alanında `X` tuşuyla açılıp kapanır.

## Paylaşım ve işbirliği

### Herkese açık bağlantı düzenlenebilir mi?

Hayır. `?project=<id>` ve `/p/<id>` bağlantıları salt okunur açılır. Düzenlemek için **Kalıbı Uyarla (Kopyala)** ile kendi hesabınıza kopyalayın. Özel projeler için link kopyalama sahibe özgüdür ve onay ister.

### E-posta daveti nasıl çalışır?

Kayıtlı üyelere paylaşım hemen eşleşir; kayıtlı olmayan adreslere davet gönderilir/kuyruğa alınır ve paylaşım kaydı hemen oluşur. Yetki **Yalnızca Görüntüleme** veya **Düzenleyebilir** olabilir; listeden değiştirilebilir veya kaldırılabilir. Ayrıntılar: [Bulut Projeler](./projects-and-sharing.md).

::: tip
Hassas müşteri kalıplarını herkese açık link yerine e-posta davetiyle paylaşın. Salt-okunur projeler doğrudan kaydedilemez; kopyalama gerekir.
:::

## Kısayollar ve sorun giderme

### Komut satırına nasıl odaklanırım?

`Ctrl/⌘ + K` ile komut satırına geçin. Aktif çizimde sayı tuşları otomatik olarak ölçü girişini komut satırına yönlendirir. Tam liste: [Klavye Kısayolları](./shortcuts.md).

### İki harfli kısayollar çalışmıyor

`TR`, `CO`, `MI`, `YK` gibi chord komutlarında ikinci tuş **350 ms** içinde basılmalıdır. Yavaş basarsanız ilk tuşun tek harfli aracı çalışır (örneğin `T` → Yazı). Metin alanı odaktayken kısayollar devre dışıdır.

### DXF/LCC içe aktarma uyarıları ne anlama geliyor?

Uyarılar atlanan desteklenmeyen primitifleri, kopuk `S_HOLE` zincirlerini ve otomatik temizleme sonuçlarını (mikro çizgi, kopya, örtüşme, uç birleştirme) bildirir. Delik zincirleri kopuksa delikler bağımsız korunur ve elle hizalanması gerekebilir.

::: warning
Kilitli katman veya kilitli nesne üzerindeki dikiş dizileri düzenlenemez ve yeniden üretilemez. Önce kilidi açın; kopyalama ve ayna işlemleri de kilitli nesneleri dahil etmez.
:::
