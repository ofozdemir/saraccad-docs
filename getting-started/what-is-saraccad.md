---
title: "SaraçCAD Nedir?"
description: "SaraçCAD'in deri kalıbı tasarımı, dikiş delikleri, katman yönetimi, 3D montaj ve üretim çıktıları için nasıl çalıştığını öğrenin."
image: /images/editor-2d.png
---

SaraçCAD; deri kalıplarını **milimetre hassasiyetinde** çizmenizi, aynı geometriyi dikiş deliklerine dönüştürmenizi ve tek bir proje dosyasından 1:1 PDF, lazer DXF, 3D yazıcı STL ve 3D montaj görünümü üretmenizi sağlayan tarayıcı tabanlı bir CAD çalışma alanıdır. Klasik çizim programlarının aksine araçlar deri işçiliğine özeldir: kesim hattı, dikiş payı, yapıştırma alanı, katlama izi ve lazer kazıma ayrı katmanlarda tutulur.

Bu sayfa ürünün ne yaptığını ve bir kalıbın fikirden üretime kadar hangi adımlardan geçtiğini anlatır. Uygulamayı ilk kez açıyorsanız önce [Arayüz Turu](/getting-started/interface-tour) sayfasını, ilk kalıbınızı hemen çizmek istiyorsanız [İlk Projeniz: 5 Dakikada Kartlık Kalıbı](/getting-started/first-project) sayfasını okuyun.

## SaraçCAD tam olarak nedir?

SaraçCAD bir çizim defteri değil, **üretim hattıdır**. Tuvalde çizdiğiniz her doğru, yay, dikdörtgen veya spline; katman kimliği, milimetre koordinatları ve gerekiyorsa dikiş parametreleriyle birlikte saklanır. Aynı veri daha sonra farklı çıktılarda yeniden kullanılır; ölçüyü tekrar tekrar girmeniz gerekmez.

Temel yetenekler şunlardır:

- **2D CAD araçları:** Doğru (`L`), çoklu çizgi (`P`), dikdörtgen (`R`), daire (`C`), yay (`A`) ve spline (`SPL`) ile kontur oluşturma.
- **Düzenleme araçları:** Köşe yuvarla (`F`), ötele (`O`), taşı (`M`), kopyala (`CO`), ayna (`MI`), kes (`TR`), uzat (`EX`), birleştir (`J`) ve döndür (`RO`).
- **Akıllı dikiş motoru:** Parametrik adım aralığı (varsayılan **3,85 mm**), **1,2 mm** delik genişliği, köşe optimizasyonu; yuvarlak, baklava, Fransız ve ters Fransız delik tipleri.
- **Katman sistemi:** Kesim, dikiş, yapıştırma, katlama, lazer kazıma ve referans katmanlarının bağımsız görünürlük/kilit kontrolü.
- **3D montaj:** Parçaların deri kalınlığında ekstrüde edilmesi, prosedürel deri dokusu, ayrı iplik paleti ve patlatılmış görünüm.
- **Üretim çıktıları:** Gerçek ölçekli çok sayfalı PDF, mm birimli DXF, STL şablonu ve tek dosyalık `.sarac` projesi.

::: tip
SaraçCAD'de her şey milimetre cinsindendir. Komut satırına `90,55` yazdığınızda bu değer "90 mm genişlik, 55 mm yükseklik" anlamına gelir; ekrandaki yakınlaştırma seviyesi ölçüyü değiştirmez.
:::

## Kimler için tasarlandı?

| Kullanıcı | SaraçCAD'de nasıl çalışır? |
| --- | --- |
| Cüzdan ve kartlık yapan zanaatkar | Kredi kartı (85,6 × 54 mm) veya banknot şablonunu varlık kütüphanesinden ekler, dikiş payını `O` ile verir. |
| Çanta ve sırt çantası tasarımcısı | Çok parçalı blokları ayna ve hizalama araçlarıyla simetrik yerleştirir, delikleri alt parçalara aktarır. |
| Lazer kesim atölyesi | Yalnızca **Kesim Çizgisi** katmanını DXF olarak alır; referans ve ölçü çizgileri kesim dosyasına girmez. |
| 3D yazıcı kullanıcısı | Kalıbı STL şablonuna dönüştürür; parçaya özel delik izolasyonu ve gömülü marka yazısı korunur. |
| Eğitmen ve ekip | Bulut projesini paylaşır, montaj kılavuzunu BOM listesiyle birlikte PDF olarak üretir. |

## Bir kalıbın beş aşaması

Bir proje aşağıdaki sırayla ilerler. Bu sıra zorunlu değildir; dilediğiniz aşamaya geri dönüp düzenleme yapabilirsiniz.

1. **Yeni proje açın.** `Ctrl/⌘ + N` ile boş çizim başlatın. Varlık kütüphanesinden gerçek ölçülü bir referans ekleyebilir veya sıfırdan çizebilirsiniz.
2. **Konturu çizin.** Aktif katmanı *Kesim Çizgisi* yapın; `R` ile dikdörtgen, `P` ile kapalı polyline veya `A` ile yaylı kenarlar oluşturun. Sayısal ölçü girişi için [Hassas Ölçü ve Snap Sistemi](/drawing/precision-and-snaps) sayfasına bakın.
3. **Dikişi tanımlayın.** `S` (Dikiş Deliği) aracını seçip hattı tıklayın; adım aralığı ve delik tipini sağ paneldeki *Dikiş Deliği Ayarları* bölümünden düzenleyin.
4. **Katmanları ayırın.** Yapıştırma alanını sarı *Yapıştırma Bölgesi* katmanına, katlama eksenini yeşil *Katlama İzi* katmanına, ölçüleri gri *Referans* katmanına koyun.
5. **Kontrol edip çıktı alın.** *3D Montaj* sekmesinde parçayı inceleyin, ardından `Ctrl/⌘ + S` ile kaydedip *Dışa Aktar* menüsünden PDF/DXF/STL seçin.

::: warning
*Referans / Ölçü* katmanı çıktılara dahil edilmez. Ölçü çizgilerini kesim katmanında bırakırsanız lazer dosyası istenmeyen kesimler içerir. Katmanları ayırmak için [Temel Çizim Araçları](/drawing/basics) sayfasındaki katman tablosunu kullanın.
:::

## Çıktılar ve kullanım amaçları

| Çıktı | Kısayol / menü | Ne için kullanılır? |
| --- | --- | --- |
| `.sarac` | `Ctrl/⌘ + S` (bulut), `Ctrl/⌘ + Shift + S` (farklı kaydet) | Tüm 2D çizim, dikiş delikleri, 3D katman ayarları ve montaj kılavuzu düzeni. |
| PDF | *Dışa Aktar → PDF* | 1:1 yazdırma; her sayfada 50 mm / 10 mm cetvel ve 20 mm sayfa bindirmesi. |
| DXF | *Dışa Aktar → DXF* | Lazer kesim; birim `$INSUNITS = 4` (mm). |
| STL | *Dışa Aktar → 3D Yazıcı Şablonu (.STL)* | 0,5 mm gömülü marka yazısı ve parçaya özel delik izolasyonlu şablon. |
| 3D montaj | Üst menü → *3D Montaj Görünümü* | Deri dokulu, iplik renkli gerçek zamanlı görsel kontrol. |
| Montaj kılavuzu | Üst menü → *Montaj Kılavuzu* | BOM ve parça başına 1:1 görünümlerle üretim talimatı. |

PDF'yi yazdırırken **Gerçek boyut / 100 %** seçeneğini koruyun ve sayfadaki 50 mm / 10 mm cetveli ölçün. Ölçek kayarsa tüm dikiş delikleri yanlış hizalanır. DXF çıktısında ayrıca 50 × 50 mm ölçek karesi bulunur.

## Sonraki adımlar

- Uygulamanın bölümlerini tanımak için [Arayüz Turu](/getting-started/interface-tour).
- Tıklamalarla kalıp çizmeyi öğrenmek için [Temel Çizim Araçları](/drawing/basics).
- Parçaları taşımak, çoğaltmak ve simetrilemek için [Düzenleme Komutları](/drawing/editing).
