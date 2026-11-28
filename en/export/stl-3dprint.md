---
title: 3D Printer STL
description: "SaraçCAD 3D printer template: binary STL in millimetres, Z-up with base at z=0, thickness/hole/bevel settings, part layout and hole isolation."
image: /images/wizard.png
---

# 3D Printer STL

The **3D Printer Template** output arranges 2D parts on a print-ready plate. The file is **binary STL**, units are **mm**, the axis is **Z-up**, and the base is at **`z = 0`**. Multiple parts are placed with a `10 mm` gap and a maximum row width of `220 mm`. STL download is available to every email-verified member. The Free plan embeds a **SaraçCAD** stamp in the model; Pro and Pro Max files are unstamped (using the profile brand name when configured).

## Creating the template

1. Draw closed cut contours on the 2D canvas and create blocks with `Ctrl/⌘ + G`.
2. Set each block's real leather thickness in the right panel; the template defaults to `3 mm` and accepts `1.5–6 mm`.
3. Open **Export → 3D Printer Template (.STL)** from the top menu. The dialog shows a rotatable preview of the real STL geometry.
4. In **Output scope**, choose **All parts** or **Selected part**. Selected part is available only when objects are selected on the 2D canvas.
5. Click **Download STL** to save the file. An unstamped template requires Pro or Pro Max.

| Parameter | Default | Range / options |
| --- | --- | --- |
| Output scope | `plate` (all parts) | `plate` / `selected` |
| Part thickness | `3 mm` | `1.5–6 mm` |
| Stitch holes | On | On / off |
| Hole diameter | `Ø1.5 mm` | `1–3 mm` |
| Edge treatment | `none` | `none` / `chamfer` |
| Bevel | — | `0.4 mm` on front and back faces |

::: tip
The preview and the downloaded file use the same placement function, so the layout you see matches the STL exactly. Keep millimetre units and Z-up orientation in your slicer.
:::

## Holes, bevel and brand engraving

1. Leave **Stitch holes** on; the holes really pierce the part and keep the stitch group's position.
2. Set hole diameter between `1–3 mm`. This is independent of the 2D stitch tip width; choose a value your printer can resolve.
3. If **Edge treatment** is `chamfer`, total thickness is preserved and the `0.4 mm` bevel is applied to the front and back faces.
4. If there is enough room, the top face carries a `SaraçCAD` engraving at `0.5 mm` depth. It is placed at least `3 mm` from edges and holes and skipped on parts where it does not fit.

| Item | Value |
| --- | --- |
| Brand engraving depth | `0.5 mm` |
| Brand clearance | `3 mm` |
| Bevel | `0.4 mm` |
| Part gap | `10 mm` |
| Maximum row width | `220 mm` |

::: warning
Match hole diameter to your printer's capability. Holes below `1 mm` usually close with common nozzle/filament combinations; print a small test piece first.
:::

![Parts prepared with the parametric pattern wizard](/images/wizard.png)

## Hole isolation and placement

1. Each stitch group has one owner: `parentId` if present, otherwise the block of the source line.
2. Orphan holes are assigned to the part whose own contours contain them; holes on an edge are included within tolerance.
3. Holes transferred to a neighbouring part do not appear in the source part's template, avoiding duplicates or double movement.
4. Parts do not exceed the `220 mm` row width; the layout starts a new row with a `10 mm` gap.

::: tip
The same isolation rules apply in the assembly guide and PDF/DXF output. See [Block Management](/en/layers/block-management) and [Stitch Transfer](/en/stitching/transfer-and-accessories).
:::

## Slicer checklist

1. Open the STL in your slicer; units should be **mm**, base **`z = 0`**, orientation **Z-up**.
2. Compare overall dimensions with the preview's `W × H × T` readout.
3. Check hole count and diameter; increase diameter or wall thickness if holes close.
4. If needed, generate a cardholder/wallet pattern with the [Parametric Pattern Wizard](/en/stitching/wizard) and apply the same STL settings.
5. Use [True 1:1 PDF](/en/export/pdf-1to1) or [Laser DXF](/en/export/dxf-laser) for the real cutting pattern; STL is a printer template only.

::: warning
STL is not a leather cutting file. Print the template, measure its edges, then produce the final pattern from PDF/DXF.
:::
