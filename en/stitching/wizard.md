---
title: Parametric Pattern Wizard
description: Generating card-holder, bifold-wallet and long-wallet patterns in SaraçCAD with millimetre parameters, live 2D/3D preview and editor import.
image: /images/wizard.png
---

# Parametric Pattern Wizard

The Parametric Pattern Wizard generates real CAD entities from a ready pattern template: closed cut contours, blocks, stitch paths and hole rows. Once loaded into the editor, the result behaves like a hand-drawn pattern; every part, line and stitch row can be selected and edited separately.

## Opening and running the wizard

The wizard opens from the **Parametric Pattern Wizard** button in the middle of the top bar. The dialog places template selection, parameter sliders and live 2D/3D previews side by side.

1. Click **Parametric Pattern Wizard**. Below the title, the text “Pick a template, adjust millimetre parameters, preview live in 2D/3D and open in editor.” is shown.
2. Choose Card Holder, Bifold Wallet or Long Wallet in **Pattern Template**. Changing templates resets all parameters to that template's defaults.
3. In **Parameters**, adjust width, height, pocket count, pocket step, corner radius and stitch pitch. **2D Pattern Preview** and **3D Assembly Preview (Drag to orbit)** refresh on every change.
4. Under **Hole / Fork Tip**, choose the hole tip. If no tip is selected after a template change, generation uses `diamond`.
5. If the workspace already contains a drawing, turn on **Keep existing drawing (append)**. When off, the generated pattern replaces the current drawing.
6. Optionally turn on **Show passport reference (1:1)**. This adds a 125 × 88 mm passport to the previews only.
7. Check the part count and stitch-hole count in the footer. Drag the 3D preview to orbit the assembly.
8. Click **Open in Editor**. Entities are cloned with new IDs, the 2D workspace is activated, the view is fitted and the dialog closes.

::: tip
Changing templates affects more than dimensions: pocket layout, stack order, grain side, opposing stitch tracks and crease lines are rebuilt for the chosen template. Pick the right template before adjusting parameters.
:::

::: warning
**Keep existing drawing (append)** is off by default, and **Open in Editor** is a single undo step. Turn the switch on or save your project first if you have unsaved work.
:::

## Templates and parameter ranges

All values are in millimetres. Pocket count is an integer; pocket step and corner radius change in 0.5 mm increments, stitch pitch in 0.05 mm increments.

| Template | Description | Default W × H | Pockets | Step | Corner radius | Stitch pitch | Allowed ranges |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Card Holder (`card_holder`) | Compact vertical or horizontal card holder | 102 × 76 mm | 2 | 12 mm | 6 mm | 3.38 mm | W 70–140 · H 55–130 · Pockets 1–4 · Step 6–22 · Corner 0–16 · Stitch 2.5–6 |
| Bifold Wallet (`bifold_wallet`) | Classic two-fold multi-pocket wallet | 220 × 95 mm | 3 | 11 mm | 5 mm | 3.38 mm | W 180–260 · H 80–125 · Pockets 1–5 · Step 6–18 · Corner 0–14 · Stitch 2.5–6 |
| Long Wallet (`long_wallet`) | Long coat wallet with bill and card slots | 192 × 228 mm | 3 | 12 mm | 6 mm | 3.85 mm | W 160–230 · H 140–250 · Pockets 1–6 · Step 7–20 · Corner 0–16 · Stitch 2.5–6 |

The card holder is based on an 85.6 × 54 mm ID-1 card: the card top stays visible by 5 mm and the T-pocket depth is 49 mm. The T-pocket profile uses a 12 mm ear, 10 mm shoulder inset, 46 mm stem and 3 mm base seam allowance. Pocket step can be tightened automatically to fit the card stack.

## Generated parts and stack order

For every part, the wizard creates a closed polyline on the `cut` layer and a block that owns that line and its stitches. Block name, thickness, colour, `stackLevel` and `grainSide` come from the template.

| Template | Generated part families | Thickness / level / grain |
| --- | --- | --- |
| Card Holder | `Outer Shell`, `Part 1` … `Part N` | Outer Shell 1.4 mm · level 0 · grain down; pockets 1.0 mm · levels 1…N · grain up |
| Bifold Wallet | `Outer Shell`, `Inner Liner`, `Left Pocket n`, `Right Pocket n` | Outer Shell 1.5 mm · level 0 · grain down; liner and pockets 0.9 mm · levels 1…N+1 · grain up |
| Long Wallet | `Outer Shell`, `Bill / Phone Compartment`, `Opposite Bill / Phone Compartment`, `Part 1` … `Part N` | Outer Shell 1.5 mm · level 0 · grain down; compartments 1.0 mm · level 1; pockets 0.9 mm · levels 2…N+1 · grain up |

The bifold outer shell extends 6 mm beyond the liner at each end. In the long wallet, the bill compartment sits 12 mm above the top pocket and the centre seam extends 20 mm downward. Bifold and long-wallet templates add the fold axis as a line on the `crease` layer.

Stitch paths are polylines on the `stitch` layer; each hole row links to its path through `sourceId` and carries the owning block's `parentId`. Generated rows use a 1.2 mm hole width, corner optimisation on, Ecru `#F4EFE6` thread and 0.5 mm thread width. When the same stitch point appears on more than one reference track, it is deduplicated per part.

## Checking and editing after generation

1. Open the layer manager as described in [Layer System](/en/layers/layer-system): cut contours are on `cut`, stitch paths and holes on `stitch`, and the fold axis, if any, on `crease`.
2. If holes are not visible, enable **View Settings** > **Show stitch holes**.
3. Select a block or a hole and change pitch, tip and thread appearance using the steps in [Parametric Stitch Engine](/en/stitching/parametric-stitch).
4. Shared-edge holes already exist on each part as a copy at the same coordinates. Do not run a transfer unless you are adding a new part.
5. Set block thickness to the real leather thickness and check stack order and grain side in the 3D view. Details are in [Block and Part Management](/en/layers/block-management).
6. If you need to copy the same holes to a new part, follow [Stitch Transfer and Assets](/en/stitching/transfer-and-accessories).

::: tip
Wizard stitch rows are normal rows; they carry no `delik-transferi:` tag and no `aligned` mark. If the source line changes, they can be regenerated with `S`.
:::

::: warning
**Show passport reference (1:1)** affects only the wizard's 2D/3D preview; it does not add a reference entity or an STL template to the editor. For a real 1:1 reference that is not cut, add the corresponding template from the Asset Library to the `reference` layer.
:::

## 1:1 reference sizes

Asset Library reference templates create CAD entities at real dimensions. They are written to the `reference` layer and excluded from production output.

| Reference | Size | Standard / note |
| --- | --- | --- |
| Credit Card / ID | 85.6 × 54 mm | ISO/IEC 7810 ID-1 · R3.18 corner |
| 200 TL Banknote | 160 × 72 mm | E9 series |
| Euro 50 | 140 × 77 mm | — |
| Euro 100 | 147 × 82 mm | Maximum Euro width |
| US Dollar | 156 × 66.3 mm | All US banknotes |
| Passport | 125 × 88 mm | ICAO 9303 |

## Common mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Previous drawing disappeared | **Keep existing drawing (append)** was off | Turn the switch on next time; undo with `Ctrl+Z` if needed |
| New parts are not on screen | View still focused on the old drawing | Fit the view in the 2D workspace |
| Holes are not visible | Stitch-hole display is off | Enable **Show stitch holes** |
| Passport is in the preview but not on the canvas | Reference is preview-only | Add the passport template from the Asset Library |
| Stitch pitch differs from expectation | Row was regenerated manually after setting parameters | Select the row and correct pitch on the **Stitch** tab |
| Parts are too thick or too thin | Template default thicknesses were kept | Enter real leather thickness in block properties |
