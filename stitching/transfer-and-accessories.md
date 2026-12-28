---
title: Delik Aktarımı ve Varlıklar
description: SaraçCAD'de dikiş deliklerini parçalara aktarma, delik sahipliği, delik hizalama ve perçin/mıknatıslı çıtçıt yerleştirme.
image: /images/stitch-settings.png
---

# Delik Aktarımı ve Varlıklar

İki deri parçası ortak bir kenarda dikilecekse deliklerin her iki parçada da bulunması gerekir. SaraçCAD aktarımı tahribatsızdır: kaynak dikiş dizisi ve kaynak hat olduğu yerde kalır; delikler hedef bloklara gerçek kopya olarak eklenir. Her parça kendi deliklerinin sahibi olur.

## Aktarımı başlatma

Kaynak olarak doğrudan seçilmiş dikiş dizileri, kaynak hattı seçiliyse o hata bağlı tüm diziler kullanılır. Yalnızca blok seçilmişse o bloğun `reference` katmanında olmayan dikiş dizileri kaynak kabul edilir.

1. Üst parçada dikiş hattını çizin ve delik dizisini üretin; bkz. [Parametrik Dikiş Motoru](/stitching/parametric-stitch). Körük şeridi için [Körük Açılımı (GU)](/stitching/gusset-unroll), eş uzunlukta dikiş için [Denk Dikiş (MD)](/stitching/match-stitch-length) kaynak delikleri hazırlar.
2. Delik dizisini veya kaynak hattı seçin.
3. Delikleri almasını istediğiniz alt parça bloklarını da seçime ekleyin.
4. Üst menüde **Delikleri Alt Bloklara Transfer Et** komutunu çalıştırın, komut satırına `DT`, `TRF` veya `TRANSFER` yazın ya da **Delik Transferi (Alt Bloklara Aktar)** aracını kullanın. Klavye ile `D` ardından `T` (350 ms içinde) çalışır.
5. Durum mesajı kaç deliğin kaç bloğa aktarıldığını bildirir; atlanan bloklar nedenleriyle birlikte listelenir.

::: tip
Hedef blok seçmezseniz SaraçCAD, delik merkezlerinin kesim konturu içinde kaldığı tüm blokları otomatik hedef olarak bulur. Kenar üzerindeki delikler için 0.75 mm tolerans uygulanır.
:::

## Aktarımın kuralları

| Konu | Davranış |
| --- | --- |
| Kaynak dizisi | Korunur, silinmez, gizlenmez ve referans katmanına taşınmaz |
| Yeni dizinin katmanı | `stitch` |
| Yeni dizinin sahibi | `parentId = hedef blok kimliği` |
| Yeni dizinin etiketi | `delik-transferi:<kaynak>:<hedef>[:pN] · M delik`; çok parçalı hatlarda `:pN` sıra numarasıdır |
| Koordinatlar | Dünya koordinatları birebir kopyalanır; dönüştürme yapılmaz |
| Parametreler | `pitch`, `tip`, `size`, `cornerOptimize`, iplik rengi/kalınlığı korunur |
| Kat seviyesi | Hedef bloğun `stackLevel` değeri alınır |
| Yinelenen delikler | 0.5 mm toleransla tekilleştirilir; eski çakışan delikler kaldırılır |
| Kapalı hatlar | Kesintisiz delik aralıkları (`runs`) korunur; kapalı hattın baş/son parçası birleştirilir |
| Kilitli blok | Hedef listesinden çıkarılır; gerekçe `parça kilitli` bildirilir |
| Delikler kesim alanı dışında | Blok atlanır; gerekçe `delikler bu parçanın kesim alanına düşmüyor` |
| Daha önce aktarılmış | Blok atlanır; gerekçe `delikler bu parçaya zaten aktarılmış` |

Sonuç nesnesi `created`, `targetBlockIds`, `skippedTargets` ve `deduplicatedHoles` alanlarını döndürür. `referenceIds` yalnızca eski sürümlerle uyumluluk için boş döner; aktarım artık arşiv kaydı oluşturmaz.

::: warning
Kaynak hattı uzatılıp yeniden aktarım yapıldığında aynı kaynak/hedef etiketi bulunur ve eski dizi **üzerine yazılır**, yanına ikinci bir dizi eklenmez. Çakışan eski delikler kaldırılır; bu nedenle aktarımdan önce hedef parçada korumak istediğiniz delikleri kontrol edin.
:::

## Delik sahipliği ve izolasyon

Sahip bulma sırası şöyledir: dikiş dizisinin açık `parentId` değeri her zaman önceliklidir; yoksa kaynak hattın bloku, o da yoksa kaynak hattın kendi kimliği kullanılır. Açık `parentId`, transfer edilen deliklerin eski parçaya değil hedef parçaya ait olmasını garanti eder.

- Parça taşınırken yalnızca sahibi olduğu delikler birlikte ötelenir.
- Parça şablonları, montaj kılavuzu sayfaları ve STL şablonları yalnızca o parçaya ait delikleri gösterir.
- Ortak kenardaki delikler iki parçada da görünür çünkü her parçanın kendi kopyası vardır; çift delik aynı noktaya üst üste binmez.

## Delik hizası

1. **Delik Kaynağı** aracını seçin ve hizalamak istediğiniz deliğe tıklayın. İpucu `Kaynak delik seçildi · hedef deliğe tıklayın` olur.
2. Hedef deliğe tıklayın; delikler **0 mm** hizalanır ve dizi `aligned` olarak işaretlenir.
3. Elle hizalanan diziler otomatik yeniden üretimde korunur; kaynak hattı değişse bile koordinatları sıfırlanmaz.
4. İşlemi iptal etmek için `Esc` tuşuna basın; mesaj `Delik hizası iptal edildi` olur.

## Metal aksesuarlar

Varlık kütüphanesindeki donanım şablonları gerçek milimetrik CAD nesneleri üretir. Yerleşik aksesuar tipleri `rivet`, `magnetic-snap-male` ve `magnetic-snap-female` olup İngilizce arayüzde **Rivet**, **Snap · Male**, **Snap · Female** adları kullanılır.

| Varlık | Tür | Şablon ölçüsü | Ürettiği delik |
| --- | --- | --- | --- |
| Perçin / Rivet (`hw-rivet`) | `rivet` | 8 × 8 mm, pirinç | Ø3 mm daire |
| Mıknatıslı Çıtçıt (Çift) (`hw-magnetic-snap`) | erkek + dişi | 32 × 12 mm | İki bağımsız nesne, 20 mm arayla |
| Mıknatıslı Çıtçıt · Erkek (`hw-snap-male`) | stud | 12 × 12 mm, gümüş | Ø3 mm merkez + 2 bacak yarığı |
| Mıknatıslı Çıtçıt · Dişi (`hw-snap-female`) | socket | 12 × 12 mm, gümüş | Ø3 mm merkez + 2 bacak yarığı |

Çıtçıt bacak yarıkları 1.2 × 4.2 mm olup merkezden ±3 mm uzaklıkta yer alır ve aksesuarın `rotation` açısıyla döner. Çift şablondaki iki yarı ayrı nesnedir; bağımsız seçilir, döndürülür, taşınır ve monte edilir.

::: warning
Toka (buckle) ve D-halka (D-ring) için ayrı bir `accessoryKind` tanımlı değildir. Bu donanımları `cut` katmanında kendi konturunuzu çizerek veya bir görsel/vektör içe aktararak temsil edin; delikleri `cut` katmanında daire olarak ekleyin. Yerleşik delik otomatik üretimi yalnızca perçin ve çıtçıt için geçerlidir.
:::

## Aksesuar yerleştirme ve montaj

1. Sağ panelde **Varlık Kütüphanesi** > **Metal Aksesuarlar** bölümünden Perçin, çıtçıt çifti ya da tek yarısını tuvale yerleştirin.
2. Aksesuarı seçin. Özellik panelinde **METAL AKSESUAR** başlığı altında tür, montajlı parçalar, yön, metal ve çap görünür.
3. Monte edilecek deri parçalarını da seçime ekleyin ve **Seçili Parçalara Monte Et ({count} Parça)** düğmesine tıklayın. Aksesuarı da seçmediyseniz uyarı gösterilir.
4. Otomatik yerleştirmede aksesuar, noktadaki en yüksek `stackLevel` değerine sahip parçaya bağlanır. Birden fazla katmanı delmek için elle montaj gerekir.
5. `front` / `back` yönü kapağın hangi yüzde görüneceğini belirler; pul ve bacaklar karşı yüzdedir.
6. Metal paleti: Pirinç (`brass`), Antrasit (`anthracite`), Altın (`gold`), Gümüş (`silver`), Mat Siyah (`matte-black`). Çap seçenekleri: 6, 8, 10, 12, 14, 18 mm.
7. Tek bir bağlantıyı kaldırmak için parça etiketindeki `×` simgesine, tümünü kaldırmak için **Tüm Bağlantıları Çöz** düğmesine tıklayın.

| Alan | Varsayılan / seçenekler |
| --- | --- |
| `facing` | `front` (ön) veya `back` (arka) |
| `metalPreset` | `brass` (şablonda perçin), `silver` (şablonda çıtçıt) |
| `diameter` | Şablonda 8 mm (perçin) / 12 mm (çıtçıt); panelde 6–18 mm |
| `rotation` | Radyan; panelde derece olarak düzenlenir |
| `cutsHole` | Şablon nesnelerinde açık; 3D'de bağlı parçaları deler |

Bağlı parçalar taşınınca aksesuar aynı ötelemeyi alır. `manualMount` işaretli aksesuarlar otomatik senkronizasyonla yeniden bağlanmaz; yalnızca bağlı parça silindiğinde veya aksesuar tüm parçaların dışına taşındığında bağlantı bırakılır.

## Üretim kontrol listesi

1. Kaynak dikiş dizisinin doğru parçada ve `stitch` katmanında olduğunu doğrulayın.
2. Aktarımı çalıştırın; atlanan blokların gerekçelerini okuyun.
3. 3D görünümde ortak kenardaki deliklerin çakıştığını ve iki parçada da bulunduğunu kontrol edin.
4. Aksesuar deliklerinin `cutsHole` ile bağlı parçalarda açıldığını doğrulayın.
5. 1:1 PDF, lazer DXF ve STL çıktılarında parçaya özel delik izolasyonunu kontrol edin.

::: tip
Aynı delikleri üçüncü bir parçaya da aktarmak için kaynak diziyi seçip yeni hedef bloğu ekleyin. Aktarım kaynağı tahribatsız olduğu için birden fazla hedef güvenle eklenebilir.
:::
