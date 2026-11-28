---
title: Assembly Guide and BOM
description: Building a SaraçCAD assembly guide with A4/US Letter pages, 1:1 parts, 3D snapshots, scale boxes and an automatically filled bill of materials.
image: /images/guide-bom.png
---

# Assembly Guide and BOM

The **Assembly Guide** workspace collects part geometry from the 2D data, builds a multi-page guide layout and automatically fills the production data table (BOM). Parts are placed **locked at 1:1**; 3D images and arrows can be resized freely for readability.

## Preparing the guide page

1. Switch to the **Assembly Guide** tab in the top toolbar.
2. Choose **A4** (`210 × 297 mm`) or **US Letter** (`215.9 × 279.4 mm`) at the top, and set orientation to **Portrait** or **Landscape**.
3. Add a page with **Page** and delete the active page with the trash button. The header shows `Page n / total`.
4. From **Guide Items** on the left, click or drag **Add 3D Assembly View**, **Add 2D Drawing (Full View)**, **Production Data Table** and **Add Scale Box** onto the page.
5. Click or drag a part from the **Part Pool**. It is placed at its true millimetre size, centred on the cursor.

| Item | Content | Scale behaviour |
| --- | --- | --- |
| Part | Closed contour, stitch holes, fold lines | Locked 1:1 |
| 3D Assembly View | Transparent scene image (source `1600 × 1000 px`) | Proportional from corners |
| 2D Drawing | Scaled schematic of all layers | Fitted to page |
| Production Data Table | BOM rows | Auto-fitted to its box |
| Scale Box | `50 × 50 mm`, `10 mm` notches | Locked 1:1 |

::: tip
In the imperial UI the scale box is called `2" × 2"`; in metric it is **Add 5×5 cm Scale Box**. Both represent the same `50 × 50 mm` reference.
:::

::: warning
Parts outside the page boundaries are flagged at the top. Check the `Page: width × height mm` readout, move the part back or add a new page.
:::

## Part appearance and hole ownership

Use the **Part view settings** menu on a part card to toggle **Stitch holes**, **Fold lines**, **Part name label** and the **Black-and-white technical / Colored fill** style. The bottom of the card reads `{width} × {height} mm · 1:1 locked`.

1. Add a part and enable stitch holes from the settings menu.
2. Choose the colored fill style to represent leather colour; the technical style produces a black-and-white production drawing.
3. Show fold lines to indicate assembly direction.
4. Move with the **Select / Move** tool; rotate and resize with the handles.

A stitch group has exactly **one owner**. Holes are filtered to the part whose contours contain them (including edge tolerance); holes transferred to a neighbouring part do not appear on the source template. Opposing stitch holes are therefore not drawn twice.

::: warning
The **Part Pool** is empty when there is no closed contour in the 2D drawing. Draw a closed shape on the cut layer and create a block with `Ctrl/⌘ + G`. See [Block Management](/en/layers/block-management).
:::

## Editing the BOM table

The **Production Data Table** is filled from the 2D project when the card is added; later 2D edits do not automatically refresh existing rows. Column headers are fixed:

| Part Name | Qty | Thickness | Size (W × H) | Stitch Length |
| --- | --- | --- | --- | --- |
| Block name or “Ungrouped Drawings (General)” | Part count | Block thickness (mm) | Bounding-box width × height | Total thread length of stitch groups |

1. Add the **Production Data Table** card to the page.
2. Double-click a cell, type the value and confirm. Only that guide block changes; the 2D object name is untouched.
3. Use **+** below the table to add rows and **×** to remove them.
4. Resizing the box scales font size, row spacing and borders together; content is never clipped.

::: tip
`Stitch Length` is a thread-consumption estimate. If you change a stitch group's pitch, regenerate it as described in [Parametric Stitch](/en/stitching/parametric-stitch).
:::

### Automatic hardware counts

The BOM block counts every `accessory` entity in the project (mounted or not) and groups them by `kind | diameter | metalPreset`, so the same type, size and finish appear on one row.

| Hardware | Automatic row rule | Quantity unit |
| --- | --- | --- |
| Rivet | One row per diameter and finish combination | `N pc(s)` |
| Magnetic snap | Male/female counts form `sets`; leftovers become separate rows | `N set(s)` / `N pc(s)` |
| Other kinds | Unknown `kind` opens its own row | `N pc(s)` |

- Finish options: **Brass, Anthracite, Gold, Silver, Matte Black**.
- Diameter options: **6, 8, 10, 12, 14, 18 mm**; a row looks like `Rivet (Ø 8 mm, Brass)`.
- Hardware rows are listed under `Donanım & Aksesuarlar (Hardware)`; thickness and stitch-length cells show `—`.

The same grouping is preserved in the PDF: BOM title, section/hardware row colours and cell borders remain, while long text shrinks to fit the page. To refresh the BOM with current 2D data, delete the block and add the card again.

## Tools, numbering and PDF

The tool palette contains **Select / Move**, **Text**, **Step number**, **Arrow** and **Freehand marker**. Arrow and marker endpoints can be dragged with their handles.

| Shortcut | Effect |
| --- | --- |
| `V` / `Esc` | Return to Select / Move |
| `#` or `Shift + 3` | Open the step-number tool (continuous numbering) |
| `+` / `-` (3D workspace) | Move the selected part one level up / down |

1. Select **Step number** and click next to parts; numbering increments from `nextStep`.
2. Draw arrows with the **Arrow** tool; enable the curved option if needed.
3. Add notes with the **Text** tool.
4. Click **Download Guide as PDF** to export all pages. You can prepare and preview the guide for free; downloading the PDF requires the Pro plan.

![Assembly guide and BOM view](/images/guide-bom.png)

::: warning
Part blocks are locked at 1:1; resizing on the page does not change measurements. Choose **Actual size / 100%** when printing and verify the scale box with a ruler.
:::

## Final checks

1. Confirm every part is on the correct page and inside the page boundaries.
2. Verify stitch holes appear only on the relevant part.
3. Compare BOM names, quantities and thicknesses with the real material.
4. Print the guide and measure the `50 mm` scale box, then repeat the check with the [True 1:1 PDF](/en/export/pdf-1to1) output.
