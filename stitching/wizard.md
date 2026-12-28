---
title: Parametrik Kalıp Sihirbazı
description: SaraçCAD'de kartlık, klasik cüzdan ve uzun cüzdan kalıplarını milimetrik parametrelerle üretme, canlı 2D/3D önizleme ve editöre aktarma.
image: /images/wizard.png
---

# Parametrik Kalıp Sihirbazı

Parametrik Kalıp Sihirbazı, hazır bir kalıp şablonundan gerçek CAD nesneleri üretir: kapalı kesim konturları, bloklar, dikiş yolları ve delik dizileri. Sonuç editöre yüklendiğinde elle çizilmiş bir kalıptan farklı değildir; her parça, hat ve dikiş dizisi ayrı nesne olarak seçilip düzenlenebilir.

## Sihirbazı açma ve çalıştırma

Sihirbaz üst çubuğun ortasındaki **Parametrik Kalıp Sihirbazı** düğmesiyle açılır. Pencerede şablon seçimi, parametre sürgüleri ve canlı 2D/3D önizleme yan yana bulunur.

1. **Parametrik Kalıp Sihirbazı** düğmesine tıklayın. Başlık altında “Şablon seçin, milimetrik parametreleri ayarlayın, canlı 2D/3D önizleyip editörde açın.” açıklaması görünür.
2. **Kalıp Şablonu** bölümünden Kartlık, Klasik Cüzdan veya Uzun Cüzdan seçin. Şablon değiştirildiğinde tüm parametreler o şablonun varsayılanlarına döner.
3. **Parametreler** bölümünde genişlik, yükseklik, cep sayısı, cep kademesi, köşe yarıçapı ve dikiş aralığını ayarlayın. 2D Kalıp Önizleme ve 3D Montaj Önizleme her değişiklikte yenilenir.
4. **Delik / Çatal Uç Tipi** altında dikiş ucunu seçin. Şablon değiştirildikten sonra seçim yapılmazsa üretim `diamond` (Elmas) ucunu kullanır.
5. Çalışma alanında zaten çizim varsa **Mevcut çizimi koru (ekle)** anahtarını açın. Kapalıyken üretilen kalıp mevcut çizimin yerine geçer.
6. İsterseniz **Pasaport referansını göster (1:1)** anahtarını açın. Bu, yalnızca önizlemelere 125 × 88 mm pasaport ekler.
7. Alt bilgi çubuğundaki parça sayısını ve dikiş deliği sayısını kontrol edin. 3D önizlemede sürükleyerek montajı döndürün.
8. **Editörde Aç** düğmesine tıklayın. Üretilen nesneler yeni kimliklerle kopyalanır, 2D çalışma alanına geçilir ve görünüm ekrana sığdırılır; pencere kapanır.

::: tip
Şablon seçimi yalnızca ölçüleri değiştirmez: cep yerleşimi, kat sırası, sırça yönü, karşılıklı dikiş hatları ve katlama izleri de şablona göre yeniden kurulur. Bu nedenle parametreleri ayarlamadan önce doğru şablonu seçin.
:::

::: warning
**Mevcut çizimi koru (ekle)** varsayılan olarak kapalıdır ve **Editörde Aç** işlemi tek geri alma adımıdır. Kaydedilmemiş bir çalışmanız varsa anahtarı açın veya önce projeyi kaydedin.
:::

## Şablonlar ve parametre aralıkları

Tüm değerler milimetredir. Cep sayısı tam sayı; cep kademesi ve köşe yarıçapı 0.5 mm, dikiş aralığı 0.05 mm adımlarla değiştirilebilir.

| Şablon | Açıklama | Varsayılan G × Y | Cep | Kademe | Köşe yarıçapı | Dikiş aralığı | İzinlenen aralıklar |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Kartlık (`card_holder`) | Kompakt dikey veya yatay kartlık | 102 × 76 mm | 2 | 12 mm | 6 mm | 3.38 mm | G 70–140 · Y 55–130 · Cep 1–4 · Kademe 6–22 · Köşe 0–16 · Dikiş 2.5–6 |
| Klasik Cüzdan (`bifold_wallet`) | İkiye katlanır çok cepli cüzdan | 220 × 95 mm | 3 | 11 mm | 5 mm | 3.38 mm | G 180–260 · Y 80–125 · Cep 1–5 · Kademe 6–18 · Köşe 0–14 · Dikiş 2.5–6 |
| Uzun Cüzdan (`long_wallet`) | Banknot ve çoklu kart bölmeli uzun cüzdan | 192 × 228 mm | 3 | 12 mm | 6 mm | 3.85 mm | G 160–230 · Y 140–250 · Cep 1–6 · Kademe 7–20 · Köşe 0–16 · Dikiş 2.5–6 |

Kartlık, 85.6 × 54 mm ID-1 kartı temel alır: kartın üst ucu 5 mm görünür kalır, T-cep derinliği 49 mm olur. T-cep profili 12 mm kulak, 10 mm omuz girintisi, 46 mm taban ve 3 mm taban dikiş payı kullanır. Cep kademesi, kart yığınının kalınlığına göre otomatik sıkıştırılabilir.

## Üretilen parçalar ve kat sırası

Sihirbaz her parça için `cut` katmanında kapalı bir polyline, bu hattı ve dikişlerini içeren bir blok üretir. Blok adı, kalınlığı, rengi, `stackLevel` ve `grainSide` değeri şablondan gelir.

| Şablon | Üretilen parça aileleri | Kalınlık / kat / sırça |
| --- | --- | --- |
| Kartlık | `Dış Gövde`, `Cep 1` … `Cep N` | Dış Gövde 1.4 mm · kat 0 · sırça altta; cepler 1.0 mm · kat 1…N · sırça üstte |
| Klasik Cüzdan | `Dış Gövde`, `İç Astar`, `Sol Cep n`, `Sağ Cep n` | Dış Gövde 1.5 mm · kat 0 · sırça altta; astar ve cepler 0.9 mm · kat 1…N+1 · sırça üstte |
| Uzun Cüzdan | `Dış Gövde`, `Banknot / Telefon Gözü`, `Karşı Banknot / Telefon Gözü`, `Cep 1` … `Cep N` | Dış Gövde 1.5 mm · kat 0 · sırça altta; bölmeler 1.0 mm · kat 1; cepler 0.9 mm · kat 2…N+1 · sırça üstte |

Klasik cüzdanın dış gövdesi, iç astara göre iki uçtan 6 mm daha geniştir; uzun cüzdanda banknot gözü en üst cebin 12 mm üstüne yerleşir ve orta bölme dikişi 20 mm aşağı uzatılır. Klasik ve uzun cüzdanda katlama ekseni `crease` katmanında bir çizgi olarak eklenir.

Dikiş yolları `stitch` katmanındaki polyline nesneleridir; her delik dizisi bu yola `sourceId` ile bağlanır ve ait olduğu bloğun `parentId` değerini taşır. Üretilen dizilerin delik genişliği 1.2 mm, köşe optimizasyonu açık, iplik rengi Ekru `#F4EFE6`, iplik kalınlığı 0.5 mm'dir. Aynı dikiş noktası birden fazla referans hattında oluşursa parça başına tekilleştirilir.

## Ürettikten sonra kontrol ve düzenleme

1. [Katman Sistemi](/layers/layer-system) sayfasındaki yöntemle katman yöneticisini açın: kesim konturları `cut`, dikiş yolları ve delikler `stitch`, katlama izi varsa `crease` katmanındadır.
2. Dikiş deliklerini görmüyorsanız **Görünüm Ayarları** > **Dikiş deliklerini göster** seçeneğini açın.
3. Bir bloğu veya deliğe tıklayın; [Parametrik Dikiş Motoru](/stitching/parametric-stitch) sayfasındaki adımlarla adım aralığını, uç tipini ve iplik görünümünü değiştirin.
4. Ortak dikiş hatlarındaki delikler zaten her parçada kendi kopyasıyla ve aynı koordinatta bulunur. Yeni bir parça eklemediyseniz ayrıca aktarım çalıştırmayın.
5. Blok kalınlıklarını kullandığınız derinin gerçek kalınlığına ayarlayın; 3D görünümde kat sırasını ve sırça yönünü kontrol edin. Ayrıntılar [Blok ve Parça Yönetimi](/layers/block-management) sayfasındadır.
6. Yalnızca yeni bir parçaya aynı delikleri kopyalamanız gerekiyorsa [Delik Aktarımı ve Varlıklar](/stitching/transfer-and-accessories) adımlarını izleyin.

::: tip
Sihirbazın dikiş delikleri normal dizilerdir; `delik-transferi:` etiketi veya `aligned` işareti taşımaz. Kaynak hattı değişirse `S` ile yeniden üretilebilirler.
:::

::: warning
**Pasaport referansını göster (1:1)** yalnızca sihirbazın 2D/3D önizlemesi içindir; editöre referans nesnesi veya STL şablonu olarak aktarılmaz. Kesimde kullanılmayacak gerçek 1:1 referans için Varlık Kütüphanesinden ilgili şablonu `reference` katmanına ekleyin.
:::

## 1:1 referans ölçüleri

Varlık Kütüphanesindeki referans şablonları gerçek ölçülerde CAD nesneleri üretir. Bunlar `reference` katmanına yazılır ve üretim çıktısına girmez.

| Referans | Ölçü | Standart / not |
| --- | --- | --- |
| Kredi Kartı / Kimlik | 85.6 × 54 mm | ISO/IEC 7810 ID-1 · R3.18 köşe |
| 200 TL Banknot | 160 × 72 mm | E9 serisi |
| Euro 50 | 140 × 77 mm | — |
| Euro 100 | 147 × 82 mm | Maksimum Euro genişliği |
| ABD Doları | 156 × 66.3 mm | Tüm ABD banknotları |
| Pasaport | 125 × 88 mm | ICAO 9303 |

## Sık yapılan hatalar

| Belirti | Nedeni | Çözüm |
| --- | --- | --- |
| Önceki çizim kayboldu | **Mevcut çizimi koru (ekle)** kapalıydı | Bir sonraki açılışta anahtarı açın; gerekliyse `Ctrl+Z` ile geri alın |
| Yeni parçalar ekranda görünmüyor | Görünüm önceki çizime odaklı | 2D çalışma alanında görünümü ekrana sığdırın |
| Delikler görünmüyor | Dikiş delikleri görünümü kapalı | **Dikiş deliklerini göster** seçeneğini açın |
| Pasaport önizlemede var, tuvalde yok | Referans yalnızca önizlemeye eklenir | Varlık Kütüphanesinden pasaport şablonunu ekleyin |
| Dikiş aralığı beklenenden farklı | Parametre sonrası dizi elle yeniden üretildi | Diziyi seçip **Dikiş** sekmesinden aralığı düzeltin |
| Parçalar çok kalın/ince | Şablon varsayılan kalınlıkları korundu | Blok özelliklerinden gerçek deri kalınlığını yazın |
