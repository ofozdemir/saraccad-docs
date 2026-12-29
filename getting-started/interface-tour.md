---
title: "Arayüz Turu"
description: "SaraçCAD'in üst menüsünü, sol araç çubuğunu, 2D tuvali, sağ özellik panelini ve komut satırını adım adım tanıyın."
image: /images/editor-2d.png
---

SaraçCAD açıldığında ekran beş ana bölgeye ayrılır: üst menü, sol panel, ortadaki 2D tuval, sağ panel ve alttaki komut satırı. Bu tur her bölgenin ne işe yaradığını ve bir çizim oturumunda hangi sırayla kullanıldığını anlatır. Uygulamanın genel amacı için [SaraçCAD Nedir?](/getting-started/what-is-saraccad) sayfasını, hızlı başlangıç için [İlk Projeniz](/getting-started/first-project) sayfasını okuyun.

## Ekranın beş bölgesi

| Bölge | Konum | İçeriği |
| --- | --- | --- |
| Üst menü | En üstteki şerit | Yeni proje, kaydetme, dışa aktarma, 2D/3D/Montaj Kılavuzu çalışma alanları, görünüm menüsü. |
| Sol panel | Tuvalin solu | Araç grupları, hızlı işlemler (blok, dikiş aktarımı) ve Varlık Kütüphanesi. |
| 2D tuval | Merkez | Milimetre ızgarası, cetveller, çizim nesneleri, yakalama (snap) göstergesi ve pivot gizmosu. |
| Sağ panel | Tuvalin sağı | Katman yöneticisi, seçili nesne özellikleri, dikiş ayarları, ölçüm özeti. |
| Komut satırı | En altta | Komut geçmişi, sayısal giriş alanı, ızgara/snap/ortho düğmeleri ve ipucu satırı. |

İlk açılışta çalışma alanı **2D** modundadır. Üst menüden *3D Montaj Görünümü* veya *Montaj Kılavuzu* seçilerek diğer çalışma alanlarına geçilir; `Esc` her zaman geçerli aracı bırakıp *Seç* moduna döner.

::: tip
Komut satırına odaklanmak için `Ctrl/⌘ + K` kullanın. Argument almayan komutları (`L`, `PL`, `R`, `C`, `TR`, `MI`, `RO` vb.) yazdıktan sonra `Enter` yerine **Boşluk** tuşuyla da çalıştırabilirsiniz.
:::

## İlk oturum için adım adım tur

1. **Yeni bir çizim açın.** Üst menüde *Dosya → Yeni Proje* veya `Ctrl/⌘ + N`.
2. **Izgarayı ve snap'i gözlemleyin.** Tuvaldeki noktalar grid aralığına karşılık gelir. `G` ızgarayı, `K` nesne yakalamayı açıp kapatır. Varsayılan yakalama toleransı yaklaşık **8 ekran pikselidir**; yakınlaştırdığınızda mm cinsinden tolerans küçülür, ekrandaki his aynı kalır.
3. **Bir araç seçin.** Sol panelde *Çizim* grubundan *Dikdörtgen*'i (`R`) tıklayın veya komut satırına `R` yazıp `Enter`'a basın.
4. **Tuvalde çizin.** İlk köşeyi tıklayın, ikinci köşeyi tıklayın ya da komut satırına `90,55` yazın. Ayrıntılar için [Hassas Ölçü ve Snap Sistemi](/drawing/precision-and-snaps).
5. **Sağ panelden katmanı değiştirin.** *Katman Yöneticisi*'nde aktif katmanı *Kesim Çizgisi* olarak bırakın; dikiş ve referans çizgilerini ayrı katmanlara taşıyın.
6. **Görünümü kaydırın.** Fare tekerleği yakınlaştırır; orta tuş, sağ tuş veya `PAN` aracıyla görünüm kaydırılır. Boş tuvalde `Alt + sürükleme` de kaydırma yapar.
7. **Kaydedin.** `Ctrl/⌘ + S` buluta öncelikli kaydeder; `Ctrl/⌘ + Shift + S` yerel `.sarac` dosyası olarak farklı kaydeder.

## Katmanlar ve renkler

Sağ paneldeki katman listesi yalnızca renk göstergesi değil, üretim talimatıdır. Lazer kesim **yalnızca kesim katmanını** okur.

| Katman | Renk | Varsayılan çizgi stili | Açıklama |
| --- | --- | --- | --- |
| Kesim Çizgisi | `#ff4d4d` | Düz | Kesim hattı; lazer kesim ana hattı. |
| Dikiş Çizgisi | `#4d9fff` | Kesikli | Dikiş payı hattı ve parametrik delikler. |
| Yapıştırma Bölgesi | `#f2c94c` | Taralı | Yapıştırılacak alan. |
| İnceltme | `#fb923c` | Kesikli | İnceltilecek alan; kılavuz, lazer kesime girmez. |
| Kenar İzi | `#5fd38a` | Kesikli-noktalı | Kenar izi ve linör / kenar süs çizgisi. |
| 3D Katlama Ekseni | `#2dd4bf` | Kesikli-noktalı | 3D montaj simülasyonu büküm ekseni; düz çizgi. |
| Lazer | `#c084fc` | Kesikli | Yüzeye işlenecek desen ve yazılar. |
| Baskı | `#f0abfc` | Kesikli | Klişe, harf baskıları ve kraft. |
| Referans / Ölçü | `#8b98a8` | Kesikli | Çıktıya dahil edilmeyen yardımcı çizgi. |

Her katmanın göz (görünürlük) ve kilit simgesi vardır. Kilitli katmandaki nesne seçilebilir ama taşınamaz; silinemez. Kartlık gibi küçük parçalarda referans katmanını geçici olarak gizlemek snap işlemini hızlandırır.

::: warning
Bir katmanı kilitlediyseniz ve nesne "taşınamadı" uyarısı alıyorsanız önce kilidi kaldırın. Kilitli nesneler `Delete` ile silinmez; komut satırında *Kilitli nesneler silinmedi.* mesajını görürsünüz.
:::

## Klavye kısayolları

Aşağıdaki kısayollar çizim araçları dışındaki genel işlemleri kapsar. Araç kısayollarının tam listesi [Temel Çizim Araçları](/drawing/basics) sayfasındadır.

| Kısayol | İşlev |
| --- | --- |
| `Esc` | Aktif komutu iptal eder, *Seç* aracına döner. |
| `G` | Izgarayı aç/kapat. |
| `K` | Nesne yakalamayı (snap) aç/kapat. |
| `PAN` | Görünümü kaydırma aracı. |
| `Ctrl/⌘ + K` | Komut satırına odaklan. |
| `Ctrl/⌘ + N` | Yeni proje. |
| `Ctrl/⌘ + O` | Proje aç. |
| `Ctrl/⌘ + S` | Buluta kaydet (Shift ile yerel `.sarac`). |
| `Ctrl/⌘ + Z` / `Ctrl/⌘ + Y` | Geri al / yinele (`Ctrl/⌘ + Shift + Z` de yinele). |
| `Ctrl/⌘ + A` | Tümünü seç. |
| `Ctrl/⌘ + C` / `Ctrl/⌘ + V` | Kopyala / yapıştır. |
| `Delete` veya `E` | Seçili nesneleri sil. |
| `Shift + H` / `Shift + V` | Seçiliyi yatay / dikey çevir. |
| `Ctrl/⌘ + G` / `Ctrl/⌘ + Shift + G` | Blok oluştur / bloğu parçalarına ayır. |
| Ok tuşları | Seçili nesneleri bir grid aralığı taşır. |

İki harfli araç kısayolları (`CO`, `MI`, `TR`, `EX`, `RO`, `YK`, `BS`, `DI`) 350 ms içinde art arda yazılır. Tek harfli kısayollar bir sonraki tuşu bekler; örneğin `T` yazıp kısa süre beklediğinizde Yazı aracı açılır, hemen ardından `R` yazarsanız `TR` (Kes) çalışır.

## Komut satırını okumak

Komut satırının alt satırı her an "şimdi ne yapmalısınız?" sorusunu yanıtlar. Örnekler:

| Mesaj | Yapılacak işlem |
| --- | --- |
| *Başlangıç noktasına tıklayın* | `L`, `P` veya `C` için ilk noktayı işaretleyin. |
| *Bitiş noktası veya uzunluk (örn: 85)* | İkinci noktayı tıklayın ya da mesafeyi yazın. |
| *1. Adım: Referans (Baz) Noktası Seç* | Taşıma/kopyalama için başlangıç noktasını seçin. |
| *Kaynağı sil? Hayır/Kopyala* | Aynalama sonrası orijinal nesnenin kalıp kalmadığını belirtin. |
| *Açı: 0.0° · boşlukta sürükle* | Döndürme açısını yazın veya pivot çevresinde sürükleyin. |

İpucu satırı `>` ile başlayan girişleri, `✓` ile başlayan başarılı işlemleri ve `!` ile başlayan hataları gösterir. Bir değer yanlış yazıldığında komut satırını silip yeniden denemek en hızlı çözümdür.
