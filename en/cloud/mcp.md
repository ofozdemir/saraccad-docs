---
title: MCP Integration (Claude and Cursor)
description: Connect Claude Desktop, Claude Code, Cursor and OpenCode to the SaraçCAD MCP server with a Pro Max subscription; API key creation and security rules.
image: /images/wizard.png
---

::: tip Pro Max only
MCP integration is only available with the Pro Max subscription plan. Free and standard Pro accounts receive `403 Forbidden` for MCP requests and API key creation. See [Subscription Plans and Pricing](/en/cloud/pricing-and-plans) for plan details.
:::

# MCP Integration (Claude and Cursor)

The SaraçCAD MCP (Model Context Protocol) server lets AI clients read your cloud projects, generate parametric patterns and create new project drafts. Supported clients: **Claude Desktop**, **Claude Code**, **Cursor** and **OpenCode**.

## Requirements

- An active **Pro Max** subscription.
- A signed-in SaraçCAD account.
- An MCP client (for example Claude Desktop or Cursor).

Open **Account menu → MCP / API** in the app to create your API key. On plans other than Pro Max, this dialog is locked and shows an **Upgrade to Pro Max** action.

## Create an API key

1. Open **Account menu → MCP / API**.
2. Give the key a name and click **Create**.
3. The raw key is shown only once; copy it to a safe place.
4. Paste the configuration below into your client settings.

Keys start with `scad_live_`. Only the SHA-256 hash and the first 14-character prefix are stored. You can create up to **5 active keys**; revoked keys cannot be reactivated.

## Client configuration

For Claude Desktop / Cursor / OpenCode, use `mcp.json`:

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

For Claude Code:

```bash
claude mcp add --transport http saraccad https://www.saraccad.com/api/mcp \
  --header "Authorization: Bearer <API_KEY>"
```

Replace `<API_KEY>` with the `scad_live_...` key created in the MCP / API dialog. The Claude.ai web interface does not use this API key flow; web sessions require a separate OAuth connection.

## Security and limits

- The server hashes and verifies the key on every request and re-checks the account plan.
- Requests are rejected with `403 Forbidden` when the Pro Max plan has expired.
- At most **60 requests per minute** are accepted; exceeding the limit returns `429 Too Many Requests`.
- AI can only work on your own projects. It cannot modify an existing project directly; it must first create a copy with `clone_and_modify_project` and then call `update_project`.

## Available tools

`list_projects`, `get_project`, `get_project_summary`, `validate_project`, `render_preview`, `create_wallet_pattern`, `create_bag_pattern`, `build_custom_pattern`, `get_leathercraft_standards`, `clone_and_modify_project`, `update_project`, `set_project_settings` and `delete_project`.

For details and the plan comparison, see [Subscription Plans and Pricing](/en/cloud/pricing-and-plans).
