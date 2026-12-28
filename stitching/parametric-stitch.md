---
title: Parametrik Dikiş Motoru
description: SaraçCAD dikiş adımı, uç tipleri, köşe algılama, yay uzunluğuna göre dağılım ve dikiş dizilerinin yeniden üretilmesi.
image: /images/stitch-settings.png
---

# Parametrik Dikiş Motoru

Parametrik dikiş motoru, bir çizgi veya eğri üzerinde milimetrik adım aralığıyla delik dizisi üretir. Delikler tek bir `stitch` nesnesinde tutulur; bir deliğe tıklamak tüm diziyi seçer. Dizi; `pitch` (adım), `tip` (uç tipi), `size` (delik genişliği), `cornerOptimize`, `closed` ve iplik görünümü alanlarını saklar.

<VideoTutorial videoId="" title="Parametrik Dikiş Motoru" />

## Dikiş hattı oluşturma

Dikiş kaynağı olarak yalnızca geometrik hatlar kullanılabilir: `line`, `polyline`, `rect`, `circle`, `arc` ve `spline`. Ölçü (`dimension`), tarama (`hatch`), blok (`block`), görsel (`image`), metin (`text`) ve başka bir dikiş dizisi kaynak olamaz.

1. `stitch` katmanını etkinleştirin ve dikiş hattını çizin. Doğru için `L`, çoklu çizgi için `P` / `PL`, dikdörtgen için `R`, daire için `C`, yay için `A`, eğri için `SPL` kullanın.
2. Hattı seçin veya `S` aracıyla hattın üzerine tıklayın. `S` tuşu seçim varsa ayarları açar, seçim yoksa Dikiş aracını etkinleştirir.
3. Sağ panelin **Dikiş** sekmesinde adım aralığını, uç tipini ve delik genişliğini belirleyin.
4. Komut satırındaki ipucu `Adım: {pitch} · dikiş hattına tıklayın` şeklindedir. Hattı tıklayın; `Enter` işlemi tamamlar.
5. Üretilen dizi otomatik seçilir. Panelde delik sayısı, uç tipi ve iplik uzunluğu görünür.
6. Parametreleri değiştirdikten sonra dizi seçiliyken `S` tuşuna basın veya **Dikiş dizisini yeniden oluştur (S)** düğmesini kullanın.

::: tip
Blok seçiliyken `S` tuşu blok içindeki tüm dikiş dizilerini yeniden üretir. Panelde **Blok İçindeki Dikişler** başlığı altında her dizi ayrı ayrı listelenir ve bağımsız güncellenir.
:::

## Parametreler ve varsayılanlar

Yeni diziler için genel ayarlar; mevcut bir dizi seçildiğinde ise yalnızca o dizinin değerleri düzenlenir.

| Parametre | Varsayılan | Arayüz aralığı / seçenekler | Açıklama |
| --- | --- | --- | --- |
| Adım aralığı (`pitch`) | `3.85 mm` | Hazır değerler 3.0, 3.38, 3.85, 4.0, 5.0, 6.0 mm; özel değer en az 0.5 mm | Hedef delik aralığı; gerçek aralık zincir uzunluğuna göre dengelenir |
| Delik genişliği (`size`) | `1.2 mm` | 0.5–3 mm, 0.1 mm adımlarla sürgü | Uç tipinin açıklığı; üretici en az 0.3 mm kullanır |
| Köşe optimizasyonu (`cornerOptimize`) | `true` (Açık) | Açık / Kapalı | Dizide saklanır; köşe davranışı aşağıda açıklanır |
| Uç tipi (`tip`) | `diamond` (Elmas) | Düz, Yuvarlak, Elmas, Fransız, Ters Fransız | Delik geometrisini ve iplik ankrajlarını belirler |
| İplik rengi | `#F4EFE6` (Ekru) | 10 renkli balmumu ipliği paleti | 3D montajdaki iplik rengi |
| İplik kalınlığı | `0.5 mm` | 0.1–5 mm | 3D iplik çapı |

`straight` değeri eski projelerden gelen bir takma addır; arayüzde `flat` (Düz) olarak gösterilir. Kısayollar ve komutlar: `S` dikiş, `Esc` seçim aracına dön, `Ctrl+Z` geri al, `Ctrl+Y` / `Ctrl+Shift+Z` yinele.

### Uç tipleri

| Uç tipi | Delik geometrisi | İplik davranışı |
| --- | --- | --- |
| Yuvarlak (`round`) | Daire delik; poligon üretilmez | İp delik merkezinden geçer |
| Düz (`flat` / `straight`) | Dikiş hattına paralel, simetrik dar yarık | İp merkezden geçer, yana kaymaz |
| Elmas / Baklava (`diamond`) | Hattan 45° eğik, uzatılmış elmas | İp elmasın iki ucuna yakın ankrajlardan geçer |
| Fransız (`french`) | Hattan +45° eğik ince yarık | İp yarığın iki ucundan geçer |
| Ters Fransız (`reverse-french`) | Hattan −45° eğik ince yarık | İp yarığın iki ucundan geçer |

Fransız ve ters Fransız uçlarda 2D önizleme ile 3D iplik geometrisi aynı ankraj noktalarını kullanır. Üretim tahmini için `stitchThreadLength` fonksiyonu ardışık delikleri birleştirir ve ön/arka yüz olmak üzere iki iplik hattı hesaplar; kapalı dizilerde son delik ilk deliğe bağlanır.

::: warning
Çok kısa hatlarda delik üretilmez: yol uzunluğu `max(2 mm, size × 2)` değerinin altındaysa dizi boş kalır. Örneğin 1.2 mm delik için 2.4 mm'den kısa bir kenar delik almaz.
:::

## Köşe algılama ve yay uzunluğu dağılımı

Motor önce kaynak nesneyi örneklenmiş bir yola çevirir. Daire 96 noktayla, yay açı ve yarıçapa göre 24–180 segmentle, spline 20 alt noktayla örneklenir. Ardından yol, yay uzunluğu parametresiyle (arc-length) taranır.

1. Ardışık iki segment arasındaki yön farkı **22° veya daha büyükse** gerçek köşe kabul edilir. Fillet, yay ve Bezier alt segmentlerinin açı farkı bu eşiğin altında kaldığından köşe sayılmaz; komşu düz kenarla tek zincir oluşturur.
2. Açık yollarda başlangıç, tespit edilen köşeler ve bitiş sabit noktalardır. Kapalı yollarda köşeler sabitlenir; köşe yoksa başlangıç noktası kullanılır.
3. Her zincirin uzunluğu `pitch` değerine bölünür: `stepCount = round(zincirUzunluğu / pitch)`, gerçek adım `actualStep = zincirUzunluğu / stepCount` olur. Böylece delikler eşit aralıkla ve köşelere tam oturur.
4. Kapalı yolda son adım başlangıç noktasıyla aynı olduğu için çift delik üretilmez.
5. Deliklerin yön açısı, o noktadaki teğetin açısıdır; düz keski ve eğik uçlar bu açıya göre döndürülür.

`cornerOptimize` değeri varsayılan olarak açıktır ve dizide saklanır; panelden kapatıldığında değer güncellenir. Mevcut üretici, 22° üzerindeki keskin köşeleri zincir sınırı olarak kullanmaya devam eder. Köşelerde delik üst üste binmesi 1e-4 mm toleransla engellenir.

::: tip
Yuvarlatılmış köşelerde deliklerin kavis boyunca düzgün dağılmasını istiyorsanız `F` (Fillet) ile radüs verin. Keskin köşelerde ise delik köşeye sabitlenir ve komşu kenarlar ayrı ayrı dengelenir.
:::

## Dizileri düzenleme ve yeniden üretme

1. Bir deliğe tıklayın; tüm dizi seçilir.
2. **Dikiş** sekmesindeki **Yalnızca seçili dizi** bölümünden hazır adım değerlerinden birine tıklayın veya **Özel adım** alanına mm cinsinden değer yazın.
3. Uç tipi, delik genişliği, köşe optimizasyonu, iplik rengi ve iplik kalınlığını değiştirin.
4. `S` tuşuna basarak diziyi yeniden üretin. Kaynak hat değiştiyse de aynı komut delikleri yeni hattın uzunluğuna göre dağıtır.
5. Transfer edilmiş diziler (`delik-transferi:` etiketli), `reference` katmanındaki arşiv dizileri ve `aligned` işaretli elle hizalanmış diziler yeniden üretilmez; koordinatları korunur.

| Panel alanı | Etki kapsamı |
| --- | --- |
| Yeni dizilerin varsayılanı | Sonradan oluşturulacak diziler |
| Yalnızca bu dizi / Yalnızca seçili dizi | Seçili dizi veya blok içindeki dizi |
| Seçili tüm parçalara uygulanır | Birden fazla blok seçiliyse blokların tüm dikiş dizileri |

## Üretim ve 3D görünüm

Dikiş delikleri `stitch` katmanında tutulur ve lazer kesim DXF'ine girmez; 1:1 PDF, 3D montaj ve STL şablonlarında kullanılır. 3D montajda delikler gerçekten açılır, ipler üst ve alt yüzeyde çizilir. STL çıktısında delik çapı ayrı bir seçenektir; paneldeki uç tipi ve delik genişliği 2D/3D dikiş görünümünü belirler.

1. 3D görünüme geçin ve deliklerin parçayı gerçekten deldiğini kontrol edin.
2. İplik rengini/kalınlığını dizi bazında ayarlayın; varsayılanlar Ekru `#F4EFE6` ve 0.5 mm'dir.
3. Komşu parçada aynı delikleri kullanmanız gerekiyorsa [Delik Aktarımı ve Varlıklar](/stitching/transfer-and-accessories) adımlarını izleyin.
4. Bir kavisin gerçek yay uzunluğunu düz şeride açıp kenarlara dikiş rayı eklemek için [Körük Açılımı (GU)](/stitching/gusset-unroll) araçlarını kullanın.
5. Referans uzunluk ve delik sayısını yeni bir çizgiye/eğriye birebir kopyalamak için [Denk Dikiş (MD)](/stitching/match-stitch-length) aracını kullanın.
6. Hazır bir cüzdan/kartlık kalıbında dikişleri baştan üretmek yerine [Parametrik Kalıp Sihirbazı](/stitching/wizard) ile adım aralığını belirleyebilirsiniz.

::: warning
Kilitli katman veya kilitli nesne üzerindeki dikiş dizileri düzenlenemez ve yeniden üretilemez. Önce kilidi açın.
:::
