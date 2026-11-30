---
title: MCP Entegrasyonu (Claude ve Cursor)
description: SaraçCAD MCP sunucusuna Pro Max aboneliğiyle Claude Desktop, Claude Code, Cursor ve OpenCode üzerinden bağlanma; API anahtarı oluşturma ve güvenlik kuralları.
image: /images/wizard.png
---

::: tip Yalnızca Pro Max
MCP entegrasyonu yalnızca Pro Max abonelik paketinde kullanılabilir. Ücretsiz ve standart Pro hesapları MCP isteklerinde ve API anahtarı oluştururken `403 Forbidden` yanıtı alır. Planlar için [Abonelik Planları ve Fiyatlandırma](/cloud/pricing-and-plans) sayfasına bakın.
:::

# MCP Entegrasyonu (Claude ve Cursor)

SaraçCAD MCP (Model Context Protocol) sunucusu, yapay zekâ istemcilerinin bulut projelerinizi okumasını, parametrik kalıp üretmesini ve sizin onayınızla yeni proje taslakları oluşturmasını sağlar. Desteklenen istemciler: **Claude Desktop**, **Claude Code**, **Cursor** ve **OpenCode**.

## Ön koşullar

- Aktif **Pro Max** aboneliği.
- SaraçCAD hesabına giriş.
- MCP istemcisi (örneğin Claude Desktop veya Cursor).

Uygulama içinde **Hesap menüsü → MCP / API** penceresinden API anahtarınızı oluşturun. Pro Max dışındaki planlarda bu pencere kilitlenir ve **Pro Max'e Yükselt** bağlantısı gösterilir.

## API anahtarı oluşturma

1. **Hesap menüsü → MCP / API** öğesini açın.
2. Anahtara bir ad verin ve **Oluştur** düğmesine basın.
3. Ham anahtar yalnızca bir kez gösterilir; güvenli bir yere kopyalayın.
4. İstemci ayarlarına aşağıdaki yapılandırmayı yapıştırın.

Anahtarlar `scad_live_` ile başlar. Veritabanında yalnızca SHA-256 hash'i ve ilk 14 karakterlik önek saklanır. En fazla **5 aktif anahtar** oluşturabilirsiniz; anahtarlar iptal edildikten sonra tekrar etkinleştirilemez.

## İstemci yapılandırması

Claude Desktop / Cursor / OpenCode için `mcp.json`:

```json
{
  "mcpServers": {
    "saraccad": {
      "url": "https://www.saraccad.com/api/mcp",
      "headers": { "Authorization": "Bearer <API_KEY>" }
    }
  }
}
```

Claude Code için:

```bash
claude mcp add --transport http saraccad https://www.saraccad.com/api/mcp \
  --header "Authorization: Bearer <API_KEY>"
```

`<API_KEY>` yerine MCP / API penceresinde oluşturduğunuz `scad_live_...` anahtarını yazın. Claude.ai web arayüzü bu API anahtarı akışını kullanmaz; web oturumu için ayrı bir OAuth bağlantısı gerekir.

## Güvenlik ve sınırlar

- Sunucu her istekte anahtarı hash ile doğrular ve hesabın planını yeniden kontrol eder.
- Pro Max süresi dolmuşsa istekler `403 Forbidden` ile reddedilir.
- Dakikada en fazla **60 istek** kabul edilir; aşım `429 Too Many Requests` döner.
- AI yalnızca kendi projeniz üzerinde çalışabilir. Mevcut bir projeyi doğrudan değiştiremez; önce `clone_and_modify_project` ile kopya oluşturmalı, ardından `update_project` çağırmalıdır.

## Kullanılabilir araçlar

`list_projects`, `get_project`, `get_project_summary`, `validate_project`, `render_preview`, `create_wallet_pattern`, `create_bag_pattern`, `build_custom_pattern`, `get_leathercraft_standards`, `clone_and_modify_project`, `update_project`, `set_project_settings` ve `delete_project`.

Ayrıntılar ve plan karşılaştırması için [Abonelik Planları ve Fiyatlandırma](/cloud/pricing-and-plans) sayfasına bakın.
