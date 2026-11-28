---
title: "Your First Project: Card Holder Pattern in 5 Minutes"
description: "Build a real-size card holder pattern in SaraçCAD: add a reference template, set stitching, check it in 3D and export a 1:1 PDF."
image: /images/editor-2d.png
---

In this guide you will create a card holder pattern for a standard 85.6 × 54 mm credit card. The whole flow takes about five minutes. The goal is not to draw a complex pattern from scratch, but to see the **template → stitch → check → export** pipeline once from start to finish.

<VideoTutorial videoId="" title="Your first project: card holder pattern in 5 minutes" />

No prerequisites: open the app and start with an empty workspace. If you want to know what each tool does, follow the [Interface Tour](../../en/getting-started/interface-tour.md) and [Basic Drawing Tools](../../en/drawing/basics.md).

## Five-minute work plan

| Minute | Task | Tool / shortcut |
| --- | --- | --- |
| 0–1 | Open a new project and inspect the workspace | `Ctrl/⌘ + N`, `G`, `K` |
| 1–2 | Add the card reference | Left panel → *Asset Library* → *Credit Card / ID* |
| 2–3 | Set stitch pitch and hole type | `S`, right panel → *Stitch Hole Settings* |
| 3–4 | Check in 3D assembly | Top menu → *3D Assembly View* |
| 4–5 | Save and export 1:1 PDF / DXF | `Ctrl/⌘ + S`, *Export* |

## Step 1 — New project and workspace

1. Press `Ctrl/⌘ + N` to create a new project.
2. Keep the grid (`G`) and object snapping (`K`) enabled. The grid lets you visually verify the millimetre scale.
3. Open the *Layer Manager* in the right panel and confirm that **Cut Line** (`#ff4d4d`) is active. The template contour goes here, so the DXF output is ready for the laser cutter as-is.

::: tip
Typing `GRID 5` in the command line and pressing `Enter` sets the grid spacing to 5 mm. For a small card holder, a 1 mm grid shows hole placement more clearly.
:::

## Step 2 — Add the real-size card template

1. Find the **Asset Library** section in the left panel.
2. Choose the **Reference** category filter and type `Credit Card` in the *Search templates…* field.
3. Click the **Credit Card / ID** card (or drag it onto the canvas). The template is **85.6 × 54 mm**, ISO/IEC 7810 ID-1, with an **R3.18 corner radius**.
4. When it is added, the command line shows `*Credit Card / ID template added: 85.6 × 54 mm*` and the new blocks are selected.

The template is more than a rectangle: it carries the card size, the cut contour and a default **3.85 mm** stitch row inside a block, so you do not have to calculate the stitch allowance manually.

::: warning
Asset dimensions are real product dimensions. A credit card is 85.6 × 54 mm, a 200 TRY banknote is 160 × 72 mm and a passport is 125 × 88 mm. To make a pocket that fits, you must **add seam allowance** to these values; cutting the template at exactly card size produces a tight fit.
:::

## Step 3 — Set stitch parameters

1. Select `S` (Stitch Hole). If a block is already selected, `S` applies stitching to it directly; otherwise the tool is activated.
2. Click the cut line. The command line reports `*N stitch holes created*`.
3. Open **Stitch Hole Settings** in the right panel and check these values:

| Parameter | Default | Card holder suggestion |
| --- | --- | --- |
| Pitch | 3.85 mm | 3.85 mm (3.38 mm gives denser stitching) |
| Hole width | 1.2 mm | 1.2 mm |
| Hole / fork tip type | Round | Round or Diamond |
| Corner optimisation | On | Keep on |
| Thread colour | Ecru `#F4EFE6` | Adjust to match the leather |

4. After changing a value, watch the holes redistribute on the canvas. Along smooth arcs, holes are spaced by **arc length**; at hard corners, corner optimisation controls placement.

For more on the stitching engine, return to [Basic Drawing Tools](../../en/drawing/basics.md) and [Editing Commands](../../en/drawing/editing.md).

## Step 4 — Check in 3D assembly

1. Switch to **3D Assembly View** from the top menu.
2. Drag the part with the mouse to orbit it; the leather grain and thread colour update in real time.
3. Check leather thickness and layer order in the right panel. For a card holder, a fine veg-tan texture and 1–1.2 mm thickness are a sensible start.
4. If needed, mirror the flap with `MI` or rotate it with `RO`; see [Editing Commands](../../en/drawing/editing.md).

::: tip
Parts in the 3D view are locked at 1:1. Orbiting with the mouse never changes geometry; always verify measurements in the 2D canvas command line.
:::

## Step 5 — Save and export

1. Press `Ctrl/⌘ + S` to save to the cloud. For a local backup, use `Ctrl/⌘ + Shift + S` to download a `.sarac` file.
2. In the top menu, run **Export → PDF**.
3. In the print dialog, keep **Actual size / 100 %** selected.
4. Check the **50 mm / 10 mm ruler** on the output with a ruler. If it does not read 50 mm, the scale has shifted; print the PDF again.
5. For laser cutting, choose **Export → DXF**. The file uses `$INSUNITS = 4` (mm) and contains only the cut layer.

You now have a real-size card holder pattern with ready stitch holes. As a next exercise, draw your own wallet or notebook cover; the same steps apply to larger parts.
