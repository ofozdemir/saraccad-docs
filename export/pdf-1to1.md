---
title: 1:1 Gerçek Ölçekli PDF
description: "SaraçCAD'den 1:1 PDF çıktısı alma: kağıt boyutları, 20 mm sayfa bindirmesi, L-cetvel ölçek kontrolü, gri tonlama ve baskı ayarları."
image: /images/export-dialog.png
---

# 1:1 Gerçek Ölçekli PDF

PDF çıktısı, milimetrik 2D geometriyi `1 mm = 1 mm` ölçeğinde kağıda aktarır. Çizim tek sayfaya sığmıyorsa SaraçCAD sayfaları **20 mm bindirme** ile böler; her sayfada birleştirme noktaları işaretlenir. Ölçek, sayfanın sağ alt marjinindeki **L-cetvel** ile doğrulanır.

<VideoTutorial videoId="" title="1:1 gerçek ölçekli PDF çıktısı ve yazdırma kontrolü" />

## PDF oluşturma adımları

1. Çizimi tamamlayın ve `Ctrl/⌘ + S` ile projeyi kaydedin.
2. Üst menüden **Dışa Aktar → PDF 1:1** seçeneğini açın.
3. **KAĞIT BOYUTU** alanından boyutu seçin. Misafir `A4`, Ücretsiz plan `A4` ve `A3`, Pro ve üzeri tüm boyutları kullanabilir.
4. **YÖN** alanından **Yatay** veya **Dikey** seçin. Önizleme “Tahmini *n* sayfa” bilgisini gösterir.
5. Gerekli seçenekleri işaretleyip **PDF Dosyasını Oluştur** düğmesine basın.

| Kağıt | Ölçü (mm) |
| --- | --- |
| A4 | `210 × 297` |
| A3 | `297 × 420` |
| A2 | `420 × 594` |
| A1 | `594 × 841` |
| A0 | `841 × 1189` |
| US Letter | `215.9 × 279.4` |
| Tabloid / Ledger | `279.4 × 431.8` |

::: tip
A4/A3 dışındaki boyutlar ve filigransız PDF Pro/Pro Max özelliğidir. Misafir PDF'lerinde `MISAFIR ERİŞİMİ · SARACCAD`, ücretsiz plan PDF'lerinde `ÜCRETSİZ PLAN · SARACCAD` filigranı bulunur. Pro ve Pro Max çıktılarında profil ayarlarındaki marka adı ve logo üst/alt bilgi alanına otomatik basılır.
:::

## Sayfa düzeni ve seçenekler

| Seçenek | Etki |
| --- | --- |
| **Parçaları Dağıt** | Kapalı kesim konturlarını dikiş delikleri ve katlama çizgileriyle birlikte alır, üst üste binmeden ızgaraya yerleştirir. Kapalı bırakılırsa özgün yerleşim korunur. |
| **Yalnızca Kesim Çizgisi** | Dikiş, katlama ve referans katmanlarını çıktıdan çıkarır. |
| **Referans katmanını dahil et** | Varsayılan olarak kapalıdır: referans katmanındaki çizgi ve ölçüler PDF, SVG ve DXF çıktısına girmez. İşaretlendiğinde kart/banknot şablonları gibi referans çizgileri ve ölçü varlıkları da dosyaya eklenir; 1:1 ölçek yine korunur. |
| **PDF Anteti (tek satır)** | `SaraçCAD | proje adı | Ölçek 1:1 | Sayfa n/n` şeridini ekler. L-cetvel bağımsız kalır. |
| **Gri Tonlamalı / Siyah-Beyaz** | Katman renklerini gri tonlarına çevirir; ekonomik ve net baskı sağlar. |

Çok sayfalı çıktıda bitişik sayfalar `20 mm` örtüşür. Birleştirirken örtüşen şeritteki aynı konturu yalnızca bir kez kesin; işaretlenen ek noktalar sayfaların hizasını gösterir.

::: warning
PDF'yi görüntüleyicide **Sığdır / Fit to page** ile yazdırmayın. Yazdırma iletişim kutusunda **Gerçek boyut**, **100%** veya **Ölçekleme yok** seçeneğini koruyun; aksi hâlde kalıp küçülür ve dikiş delikleri kayar.
:::

## L-cetvel ile ölçek doğrulama

L-cetvel sayfanın sağ alt marjinine oturur; kollar soldan ve yukarıdan köşeye gelir, çentikler sayfanın içine doğru uzanır.

1. PDF'i açın ve yazdırma ölçeğini **100% / Gerçek boyut** olarak ayarlayın.
2. Sağ alt köşedeki L-cetvelin yatay kolunu cetvelle ölçün: metrikte `50 mm`, aralıklar `10 mm`'dir.
3. İnç arayüzünde aynı cetvel `2"` uzunluğunda ve `0.5"` aralıklıdır.
4. Ölçüm `50 mm` (veya `2"`) değilse yazdırma ayarını değiştirip yeniden yazdırın; PDF dosyasını ölçeklemeyin.

![PDF dışa aktarma iletişim kutusu](/images/export-dialog.png)

::: tip
Her sayfada L-cetvel bulunur. Çok sayfalı bir kalıpta yalnızca ilk sayfayı değil, birleştiğiniz her sayfayı ayrı ayrı ölçün.
:::

## Diğer çıktılarla karşılaştırma

| Çıktı | Birim / ölçek | Kullanım |
| --- | --- | --- |
| PDF | `1 mm = 1 mm`, sayfa L-cetveli | Yazdırıp elle kesim / şablon kontrolü |
| [Lazer Kesim DXF](/export/dxf-laser) | `$INSUNITS = 4` (mm) veya `1` (inç) | Lazer/CNC kesim |
| [3D Yazıcı STL](/export/stl-3dprint) | mm, Z-up, taban `z=0` | Baskı şablonu / delik testi |
| [Montaj Kılavuzu](/3d/guide-and-bom) | A4 / Letter, parçalar 1:1 | Adım adım montaj ve BOM |

::: warning
Görseller SVG/PDF çıktısına gerçek konum ve mm ölçüsüyle aktarılır; DXF raster tutmadığından görseller DXF'e girmez. Referans katmanındaki görseller üretim çıktılarına dahil edilmez.
:::
