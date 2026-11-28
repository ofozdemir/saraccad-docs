---
title: Blok ve Parça Yönetimi
description: SaraçCAD'de blok oluşturma, üyeleri düzenleme, kalınlık/kat sırası/sırça yönü ayarları ve parçaya özel delik sahipliği.
image: /images/layer-manager.png
---

# Blok ve Parça Yönetimi

Blok, birbirinden bağımsız CAD nesnelerini tek bir taşınabilir parça olarak bağlayan grup nesnesidir. Üyeler `entities` listesinde ayrı varlıklar olarak kalır; `parentId` ve blok içindeki `memberIds` bağı listesi grup davranışını tanımlar. Bir bloğu seçip taşıdığınızda tüm üyeler birlikte ötelenir ve dikiş delikleri de sahip oldukları parçayla hareket eder.

## Blok özellikleri

Blok seçiliyken sağ panelin **Özellikler** sekmesinde aşağıdaki alanlar görünür.

| Alan | Varsayılan | Açıklama |
| --- | --- | --- |
| Blok adı | `Parça 1`, `Parça 2`… | Sıradaki benzersiz ad otomatik üretilir; panelden değiştirilebilir |
| Deri kalınlığı | `1.2 mm` | 3D montajda extrude kalınlığı; arayüz aralığı 0.1–50 mm |
| Deri rengi | `#a9633a` (Ham Vaketa) | Parçaya özel 3D görünüm rengi |
| Bu obje delik açar (`cutsHole`) | kapalı | Açıksa nesne kendi parçası yerine içinde kaldığı deri parçalarında delik açar |
| Sırça yönü (`grainSide`) | `top` | `top` sırça üstte, `bottom` sırça altta; yakma/baskı yüzeyini de etkiler |
| Kat seviyesi (`stackLevel`) | `0` | 3D dikey yığın sırası; aynı seviyedeki parçalar aynı tabana yerleşir |
| Üye sayısı | — | Bloğa bağlı nesne kimliklerinin sayısı |

Blok orijini, üyelerin dünya koordinatlarındaki sınır kutusunun merkezidir. `color`, `burnIntensity` ve `debossDepth` alanları parçaya özel yüzey görünümünü belirler.

## Blok oluşturma ve düzenleme

1. `cut` katmanında parçanın kapalı konturunu çizin. Gerekirse dikiş hattını ve yardımcı çizgileri de ekleyin.
2. Bloğa dahil edilecek nesneleri seçin. İç içe bir blok seçiliyse zaten kök blok genişletilir; kilitli nesneler dahil edilmez.
3. **Ctrl+G** (macOS: ⌘+G) tuşuna basın, komut satırına `BLOCK` veya `BLK` yazın ya da sağ paneldeki **Seçili nesnelerden blok oluştur (Ctrl+G)** düğmesine tıklayın.
4. Blok adını ve kalınlığını onaylayın. Varsayılan kalınlık 1.2 mm'dir; üst panel mesajı üye sayısını ve kalınlığı bildirir.
5. Seçili kaynak hatlara bağlı, henüz bir bloğa ait olmayan dikiş dizileri de yeni bloğa eklenir.
6. Özellik panelinden ad, kalınlık, renk, `cutsHole`, sırça yönü ve kat seviyesini düzenleyin. Değişiklikler tek geri alma adımında toplanır.

::: tip
`BLOCK` komutunu komut satırından kullanmak, fareyle seçim yapmadan hızlı parça oluşturmanın en güvenli yoludur. Komut `Ctrl+G` ile aynı store işlevini çağırır.
:::

### Seçim, taşıma ve kopyalama

- Blok içindeki tek bir nesneye tıklasanız bile seçim kök bloğa genişletilir; grup bütün olarak davranır.
- Taşıma (`M`), kopyalama (`CO` / `Ctrl+C`), ayna (`MI`) ve döndürme (`RO`) kök nesneler üzerinde çalışır. Hizalama ve dağıtım için blokların birleşik sınır kutusu kullanılır.
- Kopyalanan blok grafında tüm kimlikler, `parentId`, `memberIds`, `sourceId` ve aksesuar `mountedPartIds` bağları yenilenir; kopya özgün parçaya bağlı kalmaz.
- `Shift+H` nesneleri yatay, `Shift+V` dikey olarak çevirir. **Deri Yüzünü Çevir** komutu sırça yönünü `top`/`bottom` arasında değiştirir.

### Ayırma (explode)

1. Ayırmak istediğiniz bloğu veya blok üyesini seçin.
2. **Ctrl+Shift+G** (⌘+⇧+G) tuşuna basın ya da **Ayır / parçala (Ctrl+Shift+G)** düğmesini kullanın. Komut satırında `EXPLODE` de çalışır.
3. Blok kaldırılır, üyelerin `parentId` bağları silinir ve serbest nesneler olurlar.
4. Dorudan seçilmiş bağımsız bir dikdörtgen veya çoklu çizgi seçildiğinde ise nesne kendi segmentlerine ayrılır. Blok dağıtılırken üyeler oldukları gibi bırakılır.

::: warning
Kilitli blok veya kilitli katman içindeki nesneler ayrılamaz. Ayrıca parçaya ait dikiş dizilerinin sahibi farklıysa (örneğin başka parçaya transfer edilmişse) bu delikler eski bloğa ait gibi görünmez ve onunla taşınmaz.
:::

## Kat sırası, sırça yönü ve delik sahipliği

3D montajda `stackLevel` sayısı büyüdükçe parça üste yaklaşır. Aynı seviyedeki parçalar aynı tabana oturur; bir sonraki seviye önceki seviyedeki en kalın malzemesinin üstüne yerleşir. `2.5` gibi yarım kademeler korunur ve toplu işlemlerde yuvarlanarak kümülatif kayma önlenir.

| İşlem | Kısayol / komut | Sonuç |
| --- | --- | --- |
| Bir kat yukarı | `+` veya `=` (3D çalışma alanı) | Seçili parçaların `stackLevel` değeri 1 artar |
| Bir kat aşağı | `-` veya `_` (3D çalışma alanı) | Seçili parçaların `stackLevel` değeri 1 azalır |
| Sırça yönünü çevir | **Deri Yüzünü Çevir** düğmesi | `top` ↔ `bottom`; mesajda yeni yön bildirilir |
| Yatay/dikey çevir | `Shift+H` / `Shift+V` | Seçili nesnelerin geometrisi çevrilir |

Delik sahipliği açık `parentId` üzerinden izlenir. Bir dikiş dizisinin sahibi, önce kendi `parentId` değerinden, çözümlenemezse kaynak hattından veya kaynak hattın bloğundan bulunur. Bu sayede:

- Her parça şablonu ve montaj kılavuzu sayfası yalnızca o parçaya ait delikleri gösterir.
- Ortak kenarda kalan delikler dahil, komşu parçaya transfer edilmiş delikler eski parçada görünmez.
- Parça taşınırken yalnızca kendi delikleri birlikte ötelenir.

Detaylı aktarım kuralları için [Delik Aktarımı ve Varlıklar](../stitching/transfer-and-accessories.md) sayfasına bakın.

## Parçayı üretime hazırlama

1. Konturun `cut` katmanında kapalı olduğunu doğrulayın.
2. Blok kalınlığını gerçek deri kalınlığına (örneğin 1.2 mm veya 1.5 mm) ayarlayın.
3. Sırça yönünü ve kat seviyesini 3D görünümde kontrol edin; gerekirse `+`/`-` ile kademeyi değiştirin.
4. Dikiş dizilerini seçip adım aralığını ve uç tipini [Dikiş sekmesinde](../stitching/parametric-stitch.md) düzenleyin.
5. 1:1 PDF, lazer DXF veya STL çıktısında parçaya özel delik izolasyonunu doğrulayın.

::: tip
[Parametrik Kalıp Sihirbazı](../stitching/wizard.md) ile üretilen kartlık ve cüzdan kalıplarında blok adları, kat sırası ve sırça yönleri zaten otomatik ayarlanır; yine de kalınlıkları kendi derinizle eşleştirmeniz gerekir.
:::
