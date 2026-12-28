---
title: Denk Dikiş (MD)
description: "SaraçCAD Denk Dikiş (MD): referans uzunluk ve delik sayısını yeni bir doğru veya farklı bir eğriye birebir kopyalama."
image: /images/stitching.png
---

# Denk Dikiş (MD)

**Denk Dikiş**, bir referans dikişin/çizginin uzunluğunu ve delik sayısını alıp aynı değerleri yeni bir doğruya veya mevcut bir forma uygular. Delik sayısı adımdan yeniden hesaplanmaz; hedef tam olarak referansın `L` ve `N` değerlerini korur.

## Aracı açma

| Yöntem | Kullanım |
| --- | --- |
| Kısayol | `MD` yazın |
| Komut satırı | `MD`, `MATCH` veya `DENK` yazıp boşluk/Enter |

Araç açıldığında kilitli olmayan geçerli seçim referans olarak alınır ve hedef hemen belirlenir. Aksi halde bir dikiş veya çizgi/eğri tıklayın. Referans, kaynak geometrinin uzunluğu ve bağlı dikişin delik sayısıdır (dikiş yoksa GU ile aynı varsayılan adım fallback'i kullanılır). Kilitli nesneler referans olamaz.

## Hedef ve yön

Parametre paneli üst cetvelin altında görünür ve cetveli örtmez.

| Alan | Kısa ad | Aralık | Açıklama |
| --- | --- | --- | --- |
| Açı | `AÇI` / `ANG` | -180°…180°, 15° adımlar | Yeni doğrunun sabit açısı; negatif değer `0…360°` aralığına normalize edilir. |
| İki nokta ile yön | — | düğme | Açıyı sıfırlar; yönü iki tıklama belirler. |

Panel ayrıca `referans uzunluğu · N delik` hedefini ve kaynak bilgisini gösterir. Komut satırına yazılan sayı dikiş açısını ayarlar.

## Kullanım akışı

1. **Referansı seçin:** Önceden seçili nesne ya da ilk tıklama. Hedef `L · N delik` olarak gösterilir.
2. **Formu belirleyin:**
   - Farklı, mevcut bir eğriye tıklamak hedef uzunluğu ve delik sayısını doğrudan o forma uygular.
   - Boşluğa tıklamak başlangıç noktasını koyar; ikinci tıklama yönü verir ve doğruyu oluşturur. `Enter` ile imleçte bitirilebilir.
   - Sabit açı ayarlıysa tek tıklama, o açıda doğru oluşturur.
3. **Sonuç:** Kesim katmanında doğru, üzerinde tam `N` delikli dikiş grubu oluşur; tüm nesneler tek geri alma adımına yazılır.

Canlı önizleme doğru olarak görünür ve `L · N delik` etiketini taşır. Mevcut forma uygularken yay hedef yay uzunluğuna göre kırpılır/uzatılır, daire yay'a dönüşür, diğer eğriler örneklenmiş polyline olur; gerekirse uç teğet boyunca uzatılır. Delik açıları üretilen yolun teğetini izler.

## Delik ve stil kuralları

- Delik sayısı referanstan gelir; değişen `pitch` sayıyı değiştirmez.
- Dikiş grubu `aligned: true`, `cornerOptimize: false` ve `parametric-length` etiketiyle yazılır.
- Uç tipi, delik boyutu ve iplik rengi araç anındaki varsayılanlardan alınır.
- Kaynak kilitliyse işlem reddedilir; üretim sonrası hedef temizlenir, açı ayarı korunur.

İlgili araçlar: [Körük Açılımı (GU)](/stitching/gusset-unroll) · [Parametrik Dikiş](/stitching/parametric-stitch) · [Aktarım ve Varlıklar](/stitching/transfer-and-accessories)
