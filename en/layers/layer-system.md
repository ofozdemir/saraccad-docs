---
title: Layer System
description: The nine default layers in SaraçCAD, their colours and line styles, visibility and lock settings, and their effect on production output.
image: /images/layer-manager.png
---

# Layer System

In SaraçCAD every line, polyline, arc, text object, stitch row and accessory belongs to a layer. Layers do more than supply a colour and line style: they decide which objects are cut, which are helpers and what enters laser, PDF and STL output. The layer manager lives on the **Layers** tab of the right panel. The top-menu **Open Layer Manager** command opens the same panel.

## Default layers

Nine layers are ready when a project opens. Each layer has its own visible (`visible`) and locked (`locked`) state.

| Layer ID | Turkish name | English name | Colour | Line style | Description |
| --- | --- | --- | --- | --- | --- |
| `cut` | Kesim Çizgisi | Cut Line | `#ff4d4d` | solid | Cut line |
| `stitch` | Dikiş Çizgisi | Stitch Line | `#4d9fff` | dashed | Stitch allowance line |
| `glue` | Yapıştırma Bölgesi | Glue Zone | `#f2c94c` | hatched | Area to glue |
| `skive` | İnceltme | Skiving | `#fb923c` | dashed | Area to skive; guide only, excluded from laser cut |
| `crease` | Kenar İzi | Edge Crease | `#5fd38a` | dashdot | Edge crease and edge creaser (also decorative edge line) |
| `fold` | 3D Katlama Ekseni | 3D Fold Axis | `#2dd4bf` | dashdot | 3D assembly simulation bend axis; straight lines only |
| `laser` | Lazer | Laser | `#c084fc` | dashed | Patterns and text to engrave on the surface |
| `stamp` | Baskı | Stamp / Emboss | `#f0abfc` | dashed | Stamps/clichés, lettering and kraft |
| `reference` | Referans / Ölçü | Reference / Measure | `#8b98a8` | dashed | Measurement and layout helpers; **excluded from output** |

The number next to a layer shows how many entities it contains. The active layer is highlighted on its left edge; newly drawn objects are written to the active layer.

::: tip
Always draw the cut outline on `cut` and stitch holes on `stitch`. This separation keeps laser DXF files limited to real cut contours and lets 3D assembly attach holes to the correct part.
:::

## Using the layer manager

1. Open the **Layers** tab in the right panel. The **Layer Manager** heading shows how many layers exist.
2. Click a row to make it active. Subsequent drawing commands are saved to that layer.
3. Use the eye icon on the right of the row to hide or show the layer. A hidden row is dimmed and its objects disappear from the canvas.
4. Use the lock icon to lock the layer. Objects on a locked layer cannot be selected, moved or edited; a small lock icon appears on the row.
5. Select one or more objects on the canvas, **right-click** a layer row and run **Move selected objects to this layer**. The command is disabled when the target layer is locked.
6. In **View Settings** toggle non-cut layers, stitch holes, dimension labels and the block line/name independently.

| View toggle | Effect |
| --- | --- |
| Show non-cut layers | Shows or hides `stitch`, `glue`, `skive`, `crease`, `fold`, `laser`, `stamp` and `reference` objects on the canvas |
| Show stitch holes | Shows or hides hole markers belonging to stitch rows |
| Dimension labels | Shows or hides dimension entity labels |
| Block line and name | Shows or hides the block boundary and part name |

::: warning
Locking a layer does not delete its objects; it only prevents editing. If an object will not move, check both the object's own lock and its layer's lock.
:::

## Reference images: opacity and lock protection

Images imported as PNG, JPG or SVG scale and position like other entities, but also expose **Visibility / Opacity** control. Select the image and use the slider or percentage field in the properties panel:

| Setting | Range | Default | Note |
| --- | --- | --- | --- |
| `opacity` | `5% – 100%` (1% steps) | `100%` | Lower values turn the image into a tracing underlay; old or invalid values are clamped into the safe range. |

An image has its own lock button in the properties panel; when locked, the header shows **· LOCKED**. Lock protection covers:

- the entity's own `locked` flag,
- the lock on the image's layer,
- the lock on its owning block or any locked member of that block.

A locked image cannot be moved, rotated, resized, replaced or deleted. Images kept on the Reference layer are excluded from production output; opacity affects only the on-canvas view and never changes cut or stitch geometry.

## Layers and production output

- **Laser DXF:** Laser cutting uses only the `cut` layer. By default the Reference layer is excluded from every output; tick **Include reference layer** in the export dialog to add reference lines and dimensions to PDF, SVG and DXF files. Stitch and crease layers do not enter the cut file.
- **1:1 PDF:** Cut contours, stitch holes and fold lines are laid out together. Reference and measurement helpers are not printed by default; the **Include reference layer** option adds them on request.
- **3D assembly:** Blocks are extruded by their `thickness` value; stitch rows become holes and thread, and accessories create holes according to `cutsHole`. Every part carries only its own stitch, `Laser`, `Stamp / Emboss` and `Edge Crease` marks; lower-layer marks never bleed onto upper part surfaces. `Skiving` is a 2D guide layer and `3D Fold Axis` creates the 3D bend hinge.
- **Production summary:** Cut length and area are calculated only from the `cut` layer, part count from blocks, and hole and thread length from stitch rows.

A typical layer workflow:

1. Activate `cut` and draw the closed part contour.
2. Add the 3D fold axis on `fold`, edge creases on `crease` and the glue area on `glue`.
3. Place a 1:1 card or banknote template on `reference`; this object is not cut.
4. Draw the stitch line on `stitch` and generate holes; see [Parametric Stitch Engine](/en/stitching/parametric-stitch).
5. Connect the objects to parts with [Block and Part Management](/en/layers/block-management) and check the stack order in 3D assembly.

## Common mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Dimension lines appear in the laser file | Dimension entity was drawn on `cut` | Move it to `reference` |
| Stitch holes are missing from the cut file | Expected behaviour | Stitch holes are for PDF/3D/STL; laser DXF uses only `cut` |
| New drawing has the wrong colour | A different layer is active | Click the correct layer row to activate it |
| Object will not move | Object or layer is locked | Click the lock icon to unlock it |

::: tip
To keep ready 1:1 reference templates out of production layers, use the reference options in the [Parametric Pattern Wizard](/en/stitching/wizard).
:::
