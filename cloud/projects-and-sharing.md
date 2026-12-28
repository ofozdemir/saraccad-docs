---
title: Bulut Projeler ve Paylaşım
description: SaraçCAD bulut projeleri, hızlı kayıt, yerel .sarac yedek, herkese açık salt-okunur bağlantılar ve e-posta davetli view/edit paylaşımları.
image: /images/wizard.png
---

# Bulut Projeler ve Paylaşım

SaraçCAD **local-first** çalışır: geometri tarayıcıda mm cinsinden tutulur, proje isterseniz buluta kaydedilir, isterseniz `.sarac` dosyası olarak yerel yedeklenir. Bulut hesabı; proje listesi, görünürlük, paylaşım ve topluluk projeleri için kullanılır.

## Kaydetme ve proje penceresi

| Kısayol | İşlem |
| --- | --- |
| `Ctrl/⌘ + S` | Bulut-öncelikli hızlı kayıt |
| `Ctrl/⌘ + Shift + S` | Yerel `.sarac` dosyası indir |
| `Ctrl/⌘ + O` | Proje aç / `.sarac` dosyası seç |

1. `Ctrl/⌘ + S` tuşuna basın. Kayıtlı bir bulut projesinin üzerindeyseniz anında güncellenir; yeni proje, giriş yapılmamış oturum veya salt-okunur kopya ise ilgili pencere açılır.
2. Yeni proje için **Buluta Kaydet** penceresinde ad, açıklama ve görünürlük (**Özel** / **Herkese Açık**) bilgilerini girin.
3. Üstteki bulut ikonundan **Bulut Projelerim** penceresini açın. **Projelerim** ve **Topluluk Projeleri** sekmeleri bulunur.
4. **Projelerim** sekmesinde kendi projeleriniz ve **Benimle Paylaşılan Projeler** listelenir; kartlardan açma, `.sarac` indirme, görünürlük değiştirme, bağlantı kopyalama ve silme işlemleri yapılır.
5. **Yenile** düğmesi listeyi sunucudan günceller.

::: tip
Hızlı kayıt mevcut görünürlük ve kategoriyi veritabanından okur; kısayol bu ayarları bozmaz. Kayıt öncesi proje küçük resmi otomatik oluşturulur.
:::

::: warning
Salt-okunur paylaşılan projenin üzerine doğrudan kayıt yapılmaz. `Ctrl/⌘ + S` bu durumda hata verir; projeyi **Kalıbı Uyarla (Kopyala)** ile kendi hesabınıza alın.
:::

## Görünürlük ve paylaşım bağlantısı

**Herkese Açık** projenin doğrudan bağlantısı iki biçimde çalışır:

| Bağlantı biçimi | Örnek | Davranış |
| --- | --- | --- |
| Sorgu parametresi | `https://www.saraccad.com/?project=<id>` | Salt okunur açılır |
| Kısa yol | `https://www.saraccad.com/p/<id>` | Salt okunur açılır |

1. Proje kartındaki **Paylaşım Linkini Kopyala** düğmesine basın. Bağlantı panoya kopyalanır; üstte onay mesajı görünür.
2. Proje **Özel** ise yalnızca sahibi link kopyalayabilir. Onay penceresinde projeyi herkese açık yapmayı kabul ederseniz görünürlük değişir ve link oluşur.
3. **Toplulukta Paylaş** / **Özel Yap** düğmesiyle görünürlüğü istediğiniz zaman değiştirin.
4. Bağlantıyı açan kullanıcı projeyi görüntüleyebilir; düzenlemek için **Kalıbı Uyarla (Kopyala)** yolunu izler.
5. Giriş sonrası uyarlama bekleyen proje kimliği oturumda saklanır; kopya kendi bulutunuza kaydedilir.

::: tip
Link kopyalama, tarayıcı Clipboard API'sini kullanır; izin verilmezse eski `execCommand` yöntemiyle yedek kopyalama yapılır.
:::

::: warning
Herkese açık bağlantı parolayla korunmaz. Müşteri kalıbı veya ölçüleri hassassa **Özel** tutun ve e-posta daveti kullanın.
:::

## E-posta ile paylaşım

Proje kartından **Projeyi Paylaş** penceresini açın. E-posta adresi, yetki ve mevcut paylaşımlar burada yönetilir.

1. **Paylaşılacak e-posta adresi** alanına adresi yazın; `Enter` veya **Ekle** düğmesiyle gönderin.
2. Yetki seçenekleri:
   - **Yalnızca Görüntüleme** (`view`): proje salt okunur açılır.
   - **Düzenleyebilir** (`edit`): proje kopyası düzenlenebilir erişimle açılır.
3. Kayıtlı üyelere paylaşım hemen eşleşir; kayıtlı olmayan adreslere davet e-postası gönderilir/kuyruğa alınır ve paylaşım kaydı hemen oluşur.
4. **Paylaşılan Kişiler** listesinde durum görünür: **Kayıtlı üye** / **Davet bekliyor** ve **Görüldü** / **Yeni**.
5. Satırdaki seçimle yetkiyi değiştirin, çöp kutusu düğmesiyle erişimi kaldırın. `Esc` pencereyi kapatır.

| Alan | Anlamı |
| --- | --- |
| `shared_with_email` | Paylaşılan e-posta (küçük harfe normalize edilir) |
| `permission` | `view` veya `edit` |
| `is_seen` | Paylaşımın görülüp görülmediği |
| `created_at` | Paylaşım tarihi |

::: tip
Aynı proje/e-posta çifti yeniden eklendiğinde kayıt güncellenir (upsert); yinelenen davet oluşmaz. Paylaşımlar ve duyurular tek bildirim akışında toplanır.
:::

## Topluluk, kota ve yedekleme

Bulut kotası plana göre değişir: **Ücretsiz 1 özel + 10 herkese açık**, **Pro ($9/ay) 50 özel + sınırsız herkese açık**, **Pro Max ($19/ay) sınırsız özel + sınırsız herkese açık**. Kotaya ulaşıldığında çalışmanızı `.sarac` olarak indirebilirsiniz; ayrıntılar [Abonelik Planları ve Fiyatlandırma](/cloud/pricing-and-plans) sayfasındadır.

1. **Topluluk Projeleri** sekmesinde proje, açıklama, kategori veya üreticiye göre arama yapın.
2. Sıralama ve kategori filtrelerini kullanın; kartlar küçük resim, başlık ve sahip bilgisi gösterir.
3. Topluluk projeleri **salt okunur** açılır. Düzenlemek için **Kalıbı Uyarla (Kopyala)** ile kopyalayın.
4. Düzenli yedek için `Ctrl/⌘ + Shift + S` ile `.sarac` indirin; dosya çevrimdışı aktarımda da kullanılır.
5. Paylaşılan bir projeyi kendi dosyanıza dönüştürmek için karttaki **Yerel .sarac olarak indir** seçeneğini kullanın.

::: warning
Paylaşım işlemleri giriş ve Supabase yapılandırması gerektirir. Yapılandırma yoksa ilgili hata mesajı gösterilir; yerel `.sarac` yedeği bu durumda da çalışır.
:::

## İlgili sayfalar

- [Klavye Kısayolları](/cloud/shortcuts) — dosya ve paylaşım kısayollarının tam listesi.
- [Sıkça Sorulan Sorular](/cloud/faq) — ücretsiz plan, salt-okunur kopya ve biçim soruları.
- [İçe Aktarma ve Dosya Uyumluluğu](/export/import-formats) — `.sarac` ve diğer dosya biçimleri.
