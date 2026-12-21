---
title: Frequently Asked Questions
description: "Frequently asked questions about SaraçCAD: free plan, 1:1 scale, file formats, 3D assembly, cloud sharing and troubleshooting."
image: /images/3d-assembly.png
---

# Frequently Asked Questions

This page summarizes the questions SaraçCAD users ask most often. Detailed steps live in the linked guides.

## General and plans

### Is SaraçCAD free? Does my data stay in the browser?

SaraçCAD is a **local-first** browser workspace. Geometry is kept locally in millimetres; cloud saving is optional. Free includes watermarked A4/A3 PDFs, SaraçCAD-stamped STL and **1 private + 10 public** cloud projects. **Pro ($9/month)** adds 2K PNG, DXF, assembly-guide PDF, watermark-free branded PDF and **50 private + unlimited public** projects. **Pro Max ($19/month)** adds 4K PNG, fully unlimited cloud storage, MCP integration and Priority Feature Requests. See [Subscription Plans and Pricing](/en/cloud/pricing-and-plans).

### Which plans include MCP?

MCP integration is available **only on the Pro Max** plan. Free and standard Pro accounts cannot create API keys, and MCP requests are rejected with `403 Forbidden`. See [MCP Integration](/en/cloud/mcp) for setup.

### How do I back up my work?

Save with `Ctrl/⌘ + S`. For offline backup and transfer, download a `.sarac` file with `Ctrl/⌘ + Shift + S`. It contains all 2D drawings, stitch holes, 3D layer settings and guide layout.

### What is the free cloud quota?

The Free plan allows **1 private + 10 public** projects. At the limit, you can still download your work as `.sarac`.

::: tip
You can draw as a guest; cloud saving requires an account and DXF requires Pro. See [Cloud Projects and Sharing](/en/cloud/projects-and-sharing) and [Subscription Plans and Pricing](/en/cloud/pricing-and-plans).
:::

## Scale, output and files

### How do I verify a true 1:1 PDF?

Print the PDF at **Actual size / 100%**, never **Fit to page**. The L-ruler in the bottom-right measures `50 mm` in metric (with `10 mm` intervals) or `2"` in imperial (with `0.5"` intervals). Multi-page output overlaps by `20 mm`. Details: [True 1:1 Scale PDF](/en/export/pdf-1to1).

### Which units does DXF use?

By default millimetres (`$INSUNITS = 4`, `$MEASUREMENT = 1`). In inch mode coordinates are divided by `25.4` and `$INSUNITS = 1` is written. Select the same unit in your laser software; the scale square (`50 × 50 mm` or `2″ × 2″`) confirms it. Details: [Laser Cutting DXF](/en/export/dxf-laser).

### Which files can I import?

`PNG`, `JPG/JPEG`, `SVG`, `DXF`, `LeathercraftCAD (.lcc)` and your own `.sarac` project. Image and LCC/DXF size limits are `8 MB` and `20 MB` respectively. LCC supports versions `1.8.0–2.5.6`. Details: [Import and File Compatibility](/en/export/import-formats).

### Is STL a cutting file?

No. STL is a 3D-printer template: mm, binary, Z-up, base at `z=0`. Use PDF or DXF for the actual cutting pattern. Details: [3D Printer STL](/en/export/stl-3dprint).

### Why are images missing from DXF?

DXF cannot store raster images. Images are exported to SVG/PDF at their real position and millimetre size; images on the reference layer are excluded from production output.

::: warning
A wrong measurement in PDF usually means **Fit to page** was selected in the print dialog. Do not rescale the PDF itself; fix the print setting.
:::

## 3D and stitching

### Why is the 3D scene empty?

A 3D part needs a **closed** contour on the `cut` layer and preferably a block. Open lines are not extruded. Check block thickness and stack level in the right panel. Details: [3D Assembly Scene](/en/3d/assembly-scene).

### Why do stitch holes appear on the wrong part?

Each stitch group has one owner (`parentId` or the source line's block). Transferred groups belong to the target part and do not appear on the source. Edge holes are assigned to their own contour within tolerance. Details: [Block Management](/en/layers/block-management) and [Stitch Transfer](/en/stitching/transfer-and-accessories).

### What does X-Ray do?

X-Ray is a temporary inspection view: it highlights contours and hole mouths and colour-codes hole alignment. It does not edit geometry. Press `X` in the 3D workspace to toggle it.

## Sharing and collaboration

### Can a public link be edited?

No. `?project=<id>` and `/p/<id>` links open read-only. Use **Make a Copy (Remix)** to edit your own copy. Copying a link for a **Private** project is owner-only and requires confirmation.

### How do email invitations work?

Registered members are matched immediately; unregistered addresses receive a queued/sent invitation and the share record is created right away. Permissions are **View only** or **Can edit** and can be changed or removed from the list. Details: [Cloud Projects](/en/cloud/projects-and-sharing).

::: tip
Share sensitive customer patterns by email invitation rather than a public link. Read-only projects cannot be saved directly; a copy is required.
:::

## Shortcuts and troubleshooting

### How do I focus the command line?

Press `Ctrl/⌘ + K`. During an active draw, number keys automatically route measurement input to the command line. Full list: [Keyboard Shortcuts](/en/cloud/shortcuts).

### Two-letter shortcuts do not work

Chord commands such as `TR`, `CO`, `MI` and `YK` require the second key within **350 ms**. Slower input runs the first key's single-letter tool (for example `T` → Text). Shortcuts are disabled while a text field has focus.

### What do DXF/LCC import warnings mean?

Warnings report unsupported primitives that were skipped, broken `S_HOLE` chains and cleanup results (micro lines, duplicates, overlaps, welded endpoints). Broken hole chains are kept as independent holes and may need manual alignment.

::: warning
Stitch groups on locked layers or locked objects cannot be edited or regenerated. Unlock them first; copying and mirroring also exclude locked objects.
:::
