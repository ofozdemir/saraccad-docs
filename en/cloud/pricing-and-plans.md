---
title: Subscription Plans and Pricing
description: Comparison of SaraçCAD Guest, Free, Pro ($9/month) and Pro Max ($19/month) cloud quotas, PNG render, STL, 3D GLB, PDF, DXF, MCP, priority feature requests and assembly guide output.
image: /images/wizard.png
---

# Subscription Plans and Pricing

SaraçCAD runs in the browser; an account is not required to draw. Membership adds cloud project quotas, advanced exports and branded production files. Prices are monthly: **Free $0**, **Pro $9/month**, **Pro Max $19/month**.

## Plan comparison

| Feature | Guest | Free ($0) | Pro ($9/month) | Pro Max ($19/month) |
| --- | --- | --- | --- | --- |
| Cloud save | Off (sign-in required) | 1 private + 10 public projects | 50 private + unlimited public projects | Fully unlimited |
| PNG render | Off | 1600 × 900 · 72–96 DPI / 1x (members only; guests disabled) | 2560 × 1440 · 300 DPI / 3x (2K) | 3840 × 2160 · 300 DPI / 4x (4K) |
| STL export | Off | Available to members, SaraçCAD stamped | Unstamped / your own brand | Unstamped / your own brand |
| 3D model (.glb) | Off | Off | Available, for Blender / CAD | Available, for Blender / CAD |
| 1:1 PDF | A4 only, watermarked | A4 + A3, watermarked | All sizes, no watermark + logo & brand name | All sizes, no watermark + logo & brand name |
| DXF export | Off | Off | Available, logo & brand name | Available, logo & brand name |
| Assembly guide PDF | Preview only | Preview only, download locked | Available, logo & brand name | Available, logo & brand name |
| MCP / API access (Claude & Cursor) | Off | Off | Off | Available, API key required |
| Priority feature requests | Off | Off | Off | Available, direct roadmap priority |

`admin` is a user role with full backend permissions; it is intentionally absent from the public pricing table.

## PDF and branding

Guest PDFs carry `MISAFIR ERİŞİMİ · SARACCAD` and Free PDFs carry `ÜCRETSİZ PLAN · SARACCAD`. Pro and Pro Max output in A4, A3, A2, A1, A0, Letter and Tabloid is watermark-free; the brand name and logo saved in profile settings are printed automatically in the header/footer.

## STL stamp

Any email-verified member can download STL files. The Free plan embeds **SaraçCAD** in the model. Pro and Pro Max models are unstamped; if a brand name is configured in the profile it is used instead, otherwise a plain template is produced.

## 3D model (.glb) export

Pro and Pro Max plans can download the complete 3D assembly — leather parts, stitch threads, burn/deboss details and hardware — as a single binary `.glb` file. The export runs from the **GLB** button in the 3D view and from the top **File → 3D Model (.glb)** menu through the same command; from the 2D view the menu opens the 3D assembly and prepares the file automatically. Parts, stitch groups and surface details carry descriptive names, so the Blender Outliner stays organized. The scale is **1 mm = 0.001 m**, so Blender and CAD applications open the model at real size in metres. The export is disabled on Free and Guest plans.

## MCP integration

MCP access (Claude Desktop, Claude Code, Cursor, OpenCode) is available **only on the Pro Max** plan. Free and standard Pro accounts cannot create API keys, and endpoint requests are rejected with `403 Forbidden`. See [MCP Integration](/en/cloud/mcp) for setup and security rules.

## Waitlist

Until payment infrastructure is available, join the Pro or Pro Max waitlist from the in-app **Plans and Pricing** dialog with **Join Waitlist**. The waitlist request includes the selected plan, full name, email, optional phone number, a "call me" checkbox and an optional note. Administrators review requests in the **Waitlist Requests** tab; "Approve and Activate Plan" calls the existing license RPC and marks the request approved.
