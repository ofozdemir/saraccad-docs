---
title: Abonelik Planları ve Fiyatlandırma
description: SaraçCAD Misafir, Ücretsiz, Pro ($9/ay) ve Pro Max ($19/ay) planlarının bulut kotası, PNG render, STL, 3D GLB, PDF, DXF, MCP, öncelikli özellik talebi ve montaj kılavuzu karşılaştırması.
image: /images/wizard.png
---

# Abonelik Planları ve Fiyatlandırma

SaraçCAD tarayıcıda çalışır; çizim yapmak için üyelik gerekmez. Üyelik; bulut proje kotası, gelişmiş çıktılar ve markalı üretim dosyaları içindir. Fiyatlar aylıktır: **Ücretsiz $0**, **Pro $9/ay**, **Pro Max $19/ay**.

## Plan karşılaştırması

| Özellik | Misafir | Ücretsiz ($0) | Pro ($9/ay) | Pro Max ($19/ay) |
| --- | --- | --- | --- | --- |
| Bulut kaydı | Kapalı (üye girişi gerekli) | 1 Özel + 10 Açık proje | 50 Özel + Sınırsız Açık proje | Tamamen Sınırsız |
| PNG render | Kapalı | 1600 × 900 · 72–96 DPI / 1x (üyelere özel; misafirlerde kapalı) | 2560 × 1440 · 300 DPI / 3x (2K) | 3840 × 2160 · 300 DPI / 4x (4K) |
| STL çıktısı | Kapalı | Üyelere açık, SaraçCAD damgalı | Damgasız / kendi markanızla | Damgasız / kendi markanızla |
| 3D model (.glb) | Kapalı | Kapalı | Açık, Blender / CAD için | Açık, Blender / CAD için |
| 1:1 PDF | Yalnızca A4, filigranlı | A4 + A3, filigranlı | Tüm boyutlar, filigransız + logo & marka adı | Tüm boyutlar, filigransız + logo & marka adı |
| DXF çıktısı | Kapalı | Kapalı | Açık, logo & marka adı | Açık, logo & marka adı |
| Montaj kılavuzu PDF | Önizleme açık | Önizleme açık, indirme kapalı | Açık, logo & marka adı | Açık, logo & marka adı |
| MCP / API erişimi (Claude & Cursor) | Kapalı | Kapalı | Kapalı | Açık, API anahtarı ile |
| Öncelikli özellik talebi | Kapalı | Kapalı | Kapalı | Açık, doğrudan yol haritası önceliği |

`admin` bir kullanıcı rolüdür; arka planda tam yetkilidir ve fiyatlandırma tablosunda yer almaz.

## PDF ve marka

Misafir PDF'lerinde `MISAFIR ERİŞİMİ · SARACCAD`, ücretsiz plan PDF'lerinde `ÜCRETSİZ PLAN · SARACCAD` filigranı bulunur. Pro ve Pro Max kullanıcılarının A4, A3, A2, A1, A0, Letter ve Tabloid çıktıları filigransızdır; profil ayarlarında tanımlı marka adı ve logo PDF üst/alt bilgi alanına otomatik basılır.

## STL damgası

E-posta ile üye girişi yapmış tüm kullanıcılar STL indirebilir. Ücretsiz planda model üzerine **SaraçCAD** yazısı gömülür. Pro ve Pro Max planlarında bu damga bulunmaz; profilde marka adı tanımlandıysa o ad, aksi halde sade şablon üretilir.

## 3D model (.glb) dışa aktarımı

Pro ve Pro Max planlarında 3D montaj sahnesindeki deri parçaları, dikiş iplikleri, kabartma/oyma detayları ve donanımlar tek bir binary `.glb` dosyası olarak indirilebilir. Dışa aktarım hem 3D görünümdeki **GLB** düğmesinden hem de üst **Dosya → 3D Model (.glb)** menüsünden aynı komutla çalışır; 2D görünümdeyken menü 3D montajı açar ve dosyayı otomatik hazırlar. Scene graph'ta parçalar, dikişler ve yüzey detayları adlandırılmıştır; Blender Outliner'da düzenli görünür. Ölçek **1 mm = 0.001 m**'dir, böylece Blender ve CAD uygulamaları modeli gerçek ölçüsünde metre cinsinden açar. Ücretsiz ve misafir planlarında bu çıktı kapalıdır.

## MCP entegrasyonu

MCP (Claude Desktop, Claude Code, Cursor, OpenCode) erişimi **yalnızca Pro Max** planında açıktır. Ücretsiz ve standart Pro hesapları API anahtarı oluşturamaz; endpoint istekleri `403 Forbidden` ile reddedilir. Kurulum ve güvenlik kuralları için [MCP Entegrasyonu](/cloud/mcp) sayfasına bakın.

## Bekleme listesi

Ödeme altyapısı hazırlanana kadar Pro veya Pro Max için uygulama içindeki **Planlar ve Fiyatlandırma** penceresindeki **Bekleme Listesine Katıl** düğmesiyle bekleme listesi talebi gönderilir. Talep; seçilen plan, kullanıcı adı, e-posta, isteğe bağlı telefon numarası, "Aranmak istiyorum" onayı ve isteğe bağlı not içerir. Yönetici panelindeki **Bekleme Listesi Talepleri** sekmesinden talepler onaylanır, iletişime geçildi veya reddedildi olarak işaretlenir. "Onayla ve Planı Aktifleştir" mevcut lisans RPC'sini çağırır.
