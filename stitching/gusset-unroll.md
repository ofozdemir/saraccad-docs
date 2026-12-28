---
title: Körük Açılımı (GU)
description: "SaraçCAD Körük Açılımı (GU): yay uzunluğundan yatay/dikey körük şeridi, büküm çentikleri, dikiş payı ve eş delik sayısı oluşturma."
image: /images/stitching.png
---

# Körük Açılımı (GU)

**Körük Açılımı**, bir kavis/zincirin gerçek yay uzunluğunu düz bir şeride açar. SaraçCAD şeridi kesim katmanında tek bir kapalı polyline olarak yazar; büküm noktalarına katlama çentikleri, kenarlara istenirse paralel dikiş rayları ve delikler ekler.

## Aracı açma

| Yöntem | Kullanım |
| --- | --- |
| Kısayol | `GU` yazın veya `G` tek tuş beklemesinden sonra `U` |
| Komut satırı | `GU`, `GUSSET`, `KÖRÜK` veya `KORUK` yazıp boşluk/Enter |

Araç açıldığında geçerli seçim otomatik kaynak olarak alınır. Seçim yoksa kavisli kenarı, dikiş hattını veya kesim çizgisini tıklayın; zincirler `0.05 mm` uç toleransıyla izlenir. Kaynak bir dikiş grubuna sahipse delik sayısı doğrudan ondan alınır. Kilitli nesneler kaynak olamaz.

## Parametreler

Parametre paneli üst cetvelin altında, üstte kalacak şekilde konumlanır; cetveli kapatmaz.

| Alan | Kısa ad | Aralık / varsayılan | Açıklama |
| --- | --- | --- | --- |
| Körük genişliği | `GEN` / `WID` | 5–2000 mm, varsayılan **40 mm** | Şeridin eni; her iki yönde de kullanılır. |
| Dikiş payı / kenar ofseti | `PAY` / `MRG` | 0.2–100 mm, varsayılan **3 mm** | Rayların kenardan içe uzaklığı; `0` ise ray/delik üretilmez. |
| Yön | — | **Dikey Şerit** (varsayılan) / **Yatay Şerit** | Uzunluğun X veya Y ekseninde yerleşimi. |
| Büküm çentikleri | — | açık (varsayılan) | Yay başı/sonu ve keskin köşelere çentik koyar. |

Komut satırından `40` genişliği, `40,3` genişlik ve payı birlikte ayarlar. Görüntü birimi imperial ise mm değerleri inç olarak gösterilir ve girilen inç değeri mm'ye çevrilir.

## Şerit yönü ve geometri

| Mod | X ekseni | Y ekseni | Uzun kenarlar | Delik açısı |
| --- | --- | --- | --- | --- |
| **Yatay Şerit** | Toplam yay uzunluğu `L` | Körük genişliği | Üst ve alt | `0°` |
| **Dikey Şerit** (varsayılan) | Körük genişliği | Toplam yay uzunluğu `L` | Sol ve sağ | `90°` |

Çentikler ve paralel dikiş rayları her zaman **uzun kenarlarda** oluşur: yatay modda üst/alt, dikey modda sol/sağ. Şerit `(0,0)` başlangıcından ilgili eksene doğru kurulur; ikinci tıklama veya `Enter` ile boşluğa yerleştirilir. Önizleme aynı ayarları kullanır.

## Delik sayısı

1. Kaynak hatta bağlı, kilitli olmayan bir dikiş grubu varsa **o grubun delik sayısı `N`** kullanılır.
2. Düz kesim/yay ve dikiş yoksa, `stitchMargin > 0` olduğunda varsayılan adıma göre üretilir:

   `N = max(2, round(L / max(0.5, pitch)) + 1)`

   Varsayılan `pitch = 3.85 mm`'dir. Delikler iki ucu da kapsayacak şekilde `L / (N - 1)` aralıkla eşit dağıtılır.
3. `pay = 0` ise ray ve delik oluşturulmaz; yalnızca kesim şeridi ve çentikler kalır.

`GU` her başlatmada ve her tamamlamada kendi geçici seçim/yerleştirme durumunu sıfırlar; önceki koşudan kalan kaynak veya delik sayısı yeni işleme taşınmaz. İkinci çalıştırmada yeni kaynak seçilirse delik sayısı yeniden hesaplanır.

## Büküm çentikleri

`PathMark` çözümlemesi yay başı/sonu ve `22°`'den büyük yön değişimlerini bulur. Her işaret için iki katlama çizgisi üretilir; uzunluk `clamp(genişlik × 0.12, 1.5, 5) mm`'dir. Çentikler `crease` katmanında, raylar `reference` katmanında, şerit gövdesi `cut` katmanında tutulur.

## Çıktı ve geri alma

Tüm nesneler tek geri alma adımına yazılır ve ilk nesne seçilir. Durum çubuğu `N nesne körük açılımı olarak oluşturuldu · L mm` mesajını gösterir. Dikiş stilleri (uç tipi, delik boyutu, iplik rengi) araç anındaki varsayılanlardan alınır.

İlgili araçlar: [Parametrik Dikiş](/stitching/parametric-stitch) · [Denk Dikiş (MD)](/stitching/match-stitch-length) · [Aktarım ve Varlıklar](/stitching/transfer-and-accessories)
