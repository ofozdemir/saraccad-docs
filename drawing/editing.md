---
title: "Düzenleme Komutları"
description: "SaraçCAD'de taşıma, kopyalama, aynalama, döndürme, kırpma, uzatma, birleştirme, köşe yuvarlama ve ofset komutlarını adım adım kullanın."
image: /images/editor-2d.png
---

Düzenleme komutları, çizdiğiniz geometriyi üretilebilir bir kalıba dönüştürür. SaraçCAD'de taşıma ve kopyalama **seçim → baz nokta → hedef** üç adımını izler; aynalama mevcut bir kenarı eksen olarak kullanabilir; döndürme ise sürüklenebilir bir pivot gizmosu sunar. Bu sayfa her komutun tam sırasını ve kısayollarını verir. Çizim araçları için [Temel Çizim Araçları](/drawing/basics), ölçü girişi için [Hassas Ölçü ve Snap Sistemi](/drawing/precision-and-snaps) sayfasına bakın.

<VideoTutorial videoId="" title="Düzenleme komutları: taşı, kopyala, aynala, döndür" />

## Taşı ve Kopyala

`M` (Taşı) ve `CO` (Kopyala) aynı akışı kullanır; fark kopyalama döngüsünün tekrar etmesidir.

| Adım | Komut satırı mesajı | Yapılacak işlem |
| --- | --- | --- |
| 1 | *Taşınacak objeleri seçin ve Enter ile onaylayın* | Nesnelere tıklayın veya pencere çizin; birden fazla seçim için `Shift + tıklama`. |
| 2 | *Seçimi onayla* | `Enter` veya **sağ tuş** ile seçimi bitirin. |
| 3 | *1. Adım: Referans (Baz) Noktası Seç* | Taşımanın başlangıç noktasını tıklayın (snap kullanın). |
| 4 | *2. Adım: Hedef nokta veya mesafe* | Hedefi tıklayın ya da mesafeyi yazıp `Enter`'a basın. |

1. **Seçimi yapın.** `M`'ye basın, parçayı tıklayın ve `Enter`'a basın.
2. **Baz noktayı seçin.** Köşe veya uç noktaya snap ile tıklayın. Bu nokta taşınan geometrinin referansıdır.
3. **Hedefi belirleyin.** Fareyle tıklayabilir veya `40` yazıp `Enter`'a basabilirsiniz. Sayı yazarsanız yön, baz noktadan imlece doğru olan yön kullanılır.
4. **Kopyalamayı tekrarlayın.** `CO` ile aynı adımları uygulayın; her yeni hedef bir kopya daha oluşturur. Referans noktası sabit kalır, mesafeler aynı bazdan ölçülür.
5. **Döngüyü bitirin.** `Esc`'ye basın veya komut satırında boş `Enter` yapın. Komut satırı *Kopyalama tamamlandı.* mesajını gösterir.

::: tip
Hedef noktayı seçerken `Shift` basılı tutarsanız hareket 0°/45°/90° katlarına kilitlenir. Ardından `40` yazarsanız parça tam yatay, dikey veya 45° yönde 40 mm taşınır. Aynı kilidi sürükleme sırasında da kullanabilirsiniz.
:::

### Doğrudan mesafe girişi (Direct Distance Entry)

Baz noktayı seçtikten sonra hedefe tıklamak yerine yalnızca mesafeyi yazın (`40`, `12.5`). SaraçCAD bu değeri **baz noktadan imlecin bulunduğu yöne** uygular; yönü değiştirmek için imleci taşımanız yeterlidir. `Shift` ile yön 0°/45°/90° katlarına kilitlenir. `CO` ile çoklu kopyada baz noktası sabit kalır, her yeni sayı aynı bazdan ölçülür ve döngü bir sonraki kopya için açık kalır; boş `Enter` veya `Esc` döngüyü bitirir.

## Ayna (Mirror)

`MI`, simetrik parçaları hızlı üretir. En pratik yöntem, mevcut bir çizgiyi veya kendi bloğunun kenarını eksen olarak kullanmaktır.

1. `MI`'ye basın.
2. Aynalanacak nesneleri tıklayın veya pencere çizerek seçin; `Enter` ya da sağ tuş ile onaylayın.
3. **Tek tıklamalı yöntem:** Mevcut bir çizgiye, seçili objenin/bloğun kendi kenarına veya parça sınırına tıklayın. SaraçCAD o kenarı ayna ekseni olarak algılar ve yansımayı anında uygular.
4. **İki noktalı yöntem:** Uygun kenar yoksa eksenin ilk ve ikinci noktasını sırayla tıklayın; ikinci noktada aynalama tamamlanır. Seçili nesnenin kendi köşeleri de *self-snap* adayıdır: ilk noktayı bir köşeye yakalayıp ikinci noktayla ekseni tanımlayabilirsiniz; `K` açıksa uç nokta, orta nokta ve merkez yakalamaları kullanılabilir.
5. **Kaynağı silme ayarını kontrol edin.** Komut satırında *Kaynağı sil? Hayır/Kopyala* veya *Kaynağı sil? Evet/Sil* seçeneği görünür. Varsayılan **Hayır/Kopyala**'dır; yani orijinal korunur.

::: warning
Kaynağı sil seçeneği açıkken aynalanan orijinal nesne silinir. Kartlık veya cüzdan gibi iki parçalı kalıplarda genellikle orijinali korumak istersiniz; varsayılan ayarı değiştirmeden bırakın.
:::

## Döndür (Rotate)

`RO` iki modda çalışır: pivot gizmosunu sürükleyerek veya açı yazıp `Enter`'a basarak.

1. `RO`'ya basın. Nesneye tıklayarak veya `Shift + sürükleme` ile pencere çizerek seçin. Komut satırı seçili nesne sayısını ve açıyı gösterir.
2. **Pivotı ayarlayın.** Varsayılan pivot seçimin sınırlayıcı kutusunun merkezidir. Gizmoyu fare ile sürükleyebilir veya *Pivot Noktası Seç* düğmesine basıp bir nesne noktasına tıklayabilirsiniz. Bu nokta 2D snap destekler: uç nokta, kesişim, merkez, orta nokta ve grid adaylarına yakalanır. Pivot taşınırsa dönüş merkezi ve gizmo birlikte hareket eder.
3. **Açı verin.** Komut satırına `90`, `-45` veya `12.5` yazıp `Enter`'a basın. Pozitif değer standart yönde döndürür.
4. **Alternatif olarak sürükleyin.** Pivot çevresinde boş alanda fareyi sürükleyin; açı canlı güncellenir. `Shift + sürükleme` seçim penceresi açar, döndürme yapmaz.
5. **Çıkın.** `Esc` aracı bırakır; `rotateAngle` ve pivot sıfırlanır.

## Yatay / Dikey Çevir (Flip H / Flip V)

Seçim yapıldığında tuvalin altındaki yüzen seçim barında **Yatay çevir · Shift+H** ve **Dikey çevir · Shift+V** düğmeleri görünür. Kısayollar yalnızca metin alanı odaklı değilken çalışır.

| Komut | Eksen | Sonuç |
| --- | --- | --- |
| `Shift + H` | Seçimin sınırlayıcı kutusunun **merkezinden geçen dikey eksen** | Seçili nesneler soldan sağa aynalanır. |
| `Shift + V` | Seçimin sınırlayıcı kutusunun **merkezinden geçen yatay eksen** | Seçili nesneler yukarıdan aşağıya aynalanır. |

Tekil seçimde nesne kendi merkezine göre çevrilir. Çoklu seçimde hepsi **ortak seçim kutusunun merkezine** göre birlikte çevrilir; böylece parça diziliminin aynası tek adımda oluşur. Blok üyeleri, bağlı dikişler ve monteli aksesuarlar da aynı öteleme/aynama grubuna dahildir. Kilitli nesneler uyarı verilerek atlanır; sonuç tek geri alma adımına yazılır.

## Kes, Uzat ve Birleştir

| Komut | Kısayol | Kullanım | Sonuç |
| --- | --- | --- | --- |
| Trim | `TR` | Kırpılacak parçaya tıklayın. | Tıklama noktasını çevreleyen iki kesişim arasındaki parça kaldırılır. |
| Extend | `EX` | Uzatılacak çizgi veya yaya tıklayın. | Nesne en yakın sınıra kadar uzatılır. |
| Join | `J` | Birbirine bağlı çizgileri seçin. | Seçim tek polyline'a dönüşür; 3D montaj ve dikiş dağıtımı için gerekir. |

Kes ve uzat işlemleri snappe duyarlıdır: kesişim noktalarına yaklaşmak için `K`'yi açık tutun. Bir yayın uzatılması, yay merkezinin korunup uç açısının değiştirilmesi anlamına gelir.

::: tip
`J` ile birleştirmeden önce uç noktaların gerçekten çakıştığından emin olun. Görsel olarak yakın ama koordinat olarak farklı uçlar birleşmez; `DI` (Ölç) ile aralığı kontrol edip gerekirse uç noktaya snap ile taşıyın. Birleştirme toleransı `0.05 mm`'dir; bu aralıktaki uçlar aynı köşe düğümüne kümelenir.
:::

### Adaptif Join ve Offset

`J`, yalnızca uçları birleştirmekle kalmaz: seçili `line`, `polyline`, `arc` ve `spline` nesnelerini toleranslı uç düğümleriyle zincirlere ayırır, yayları kiriş hatası `0.08 mm` olacak şekilde adaptif örnekler ve her bağlı bileşeni **tek polyline** olarak yazar. Kapalı halkalar `closed` işaretli kalır; birbirinden bağımsız bağlı gruplar ayrı polyline üretir.

Birden fazla bitişik parça seçiliyken `O` önce aynı zincirleri oluşturur, sonra ofseti **bütün kontura tek seferde** uygular. Komşu ötelenmiş doğruların kesişimi miter köşesidir; miter oranı `4` sınırını aşarsa köşe orijinal köşe merkezli, ofset mesafesi yarıçaplı bir yayla (*arc-trim*) kapatılır. Kapalı konturlarda içbükey köşelerin üst üste binen kuyrukları kesişimde kırpılır ve gereksiz noktalar sadeleştirilir. Sonuç yüzlerce bağımsız çizgi değil, tek bir ötelenmiş polyline'dır. Tek nesnede orijinal korunur; çoklu seçimde kaynak parçalar bu polyline ile değiştirilir ve işlem tek geri alma adımına yazılır.

## Köşe yuvarla ve ofset

**Köşe Yuvarla (`F`):** Varsayılan radyüs 5 mm'dir. İki kullanım biçimi vardır:

1. Komut satırına `F 10` yazıp `Enter`'a basın; radyüs 10 mm olur ve araç açılır.
2. Aracı açtıktan sonra `F`'ye basıp sayı yazın; komut satırı *Fillet radyüsü: 10.00 mm* mesajını gösterir. Ardından köşeye tıklayın.

**Ötele (`O`):**

1. `O`'ya basın ve mesafeyi yazın (örn. `5`). Komut satırı *Offset mesafesi: 5.00 mm — nesneye, sonra yön tarafına tıklayın.* der.
2. Ötelenecek nesneye tıklayın.
3. Hangi tarafta kopya oluşacağını belirtmek için nesnenin ilgili tarafına tıklayın.

Dikiş payı için ofset mesafesi genellikle 4–6 mm, küçük kartlıklarda 3–5 mm aralığındadır. Ofset sonucu yeni bir nesnedir; orijinal korunur.

## Tipik düzenleme sırası

Pratik bir çalışma oturumu şöyle görünür:

1. Konturu `R` veya `P` ile çiz.
2. `F` ile dış köşeleri yuvarla.
3. `O` ile iç dikiş hattını oluştur.
4. `MI` ile simetrik parçayı ekle; kaynağı koru.
5. `TR` ve `EX` ile taşan parçaları temizle.
6. `J` ile segmentleri tek polyline yap.
7. `RO` veya `M` ile yerleşimi sonlandır.
8. `S` ile dikiş deliklerini dağıt ve `DI` ile ölçüyü doğrula.

::: warning
Kilitli katmandaki nesneler taşınamaz ve silinemez. Komut satırında *Katman kilitli; nesneler taşınamadı.* mesajını görürseniz sağ paneldeki kilit simgesini kaldırın. Değişiklikler `Ctrl/⌘ + Z` ile geri alınabilir, `Ctrl/⌘ + Y` ile yinelenir.
:::

## İlgili sayfalar

- Araç kısayollarının tamamı: [Temel Çizim Araçları](/drawing/basics)
- Shift/Alt ve sayısal giriş ayrıntıları: [Hassas Ölçü ve Snap Sistemi](/drawing/precision-and-snaps)
- İlk kalıbınızı oluşturma: [İlk Projeniz: 5 Dakikada Kartlık Kalıbı](/getting-started/first-project)
