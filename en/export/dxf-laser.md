---
title: Laser Cutting DXF
description: SaraçCAD DXF output units, layer mapping, ARC/LWPOLYLINE geometry, scale square and pre-cut checks for laser cutting.
image: /images/export-dialog.png
---

# Laser Cutting DXF

The DXF output writes geometry at true millimetre coordinates, layer by layer. The default unit is millimetres (`$INSUNITS = 4`, `$MEASUREMENT = 1`); when inches are selected, coordinates are divided by `25.4` and `$INSUNITS = 1` is written. DXF export requires the Pro plan.

## Creating the DXF

1. Verify that cut contours are closed and on the `cut` layer. Enable **Cut line only** if you need just the cut path.
2. Open **Export → DXF** from the top menu. A Pro notice appears for guests or Free accounts.
3. In **DXF Units**, choose `mm` or `inch`. The hint reads “coordinates are 1:1 mm” for mm and “coordinates are divided by 25.4” for inch.
4. Optionally enable **Distribute parts**, **SaraçCAD header** and the **50 mm × 50 mm Scale Square**.
5. Click **Create DXF File**, download it, and open it in your laser software with the correct unit.

| Setting | Result |
| --- | --- |
| `mm` | `$INSUNITS = 4`, coordinates in mm |
| `inch` | `$INSUNITS = 1`, coordinates in inches |
| Cut line only | All layers except `CUT` are removed |
| Scale square | Separate `SCALE_50MM` / `SCALE_2IN` layer |

::: tip
With the header option on, DXF contains `SARACCAD - 1:1 LEATHER PATTERN`, the project name, date, units and a `PRINT AT 100%` note. Your CAM software may ignore notes; verify scale with the square.
:::

## Layer and color mapping

| SaraçCAD layer | DXF layer | Color number | Content |
| --- | --- | --- | --- |
| Cut Line | `CUT` | `7` | Main laser-cut path |
| Stitch Line | `STITCH_HOLES` | `2` | Stitch holes |
| Glue Zone | `GLUE_AREA` | `3` | Areas to skive and glue |
| Skiving | `SKIVE` | `30` | Skiving guide area (not cut) |
| Edge Crease | `CREASE` | `4` | Edge crease and edge creaser |
| Stamp / Emboss | `STAMP` | `5` | Stamps/clichés, lettering and kraft |
| Reference | `REFERENCE` | `8` | Dimensions and helpers |
| Laser | `LASER` | `6` | Engraving geometry |

Line styles are written as `CONTINUOUS` or `DASHED`. Closed polylines become `LWPOLYLINE` with bulge support, arcs become `ARC` (start/end angle group codes `50` / `51`), circles `CIRCLE` and lines `LINE`. Block references are expanded through `INSERT` / `BLOCK` pairs.

::: warning
Stitch holes are not cut paths. In your CAM software assign `CUT` to cutting and, if needed, `STITCH_HOLES` to marking or piercing. `REFERENCE` and images are excluded from production output.
:::

## Scale square and checks

1. Enable **DXF 50 mm × 50 mm Scale Square**. The square is placed below the drawing on its own `SCALE_50MM` layer.
2. In inch units the option becomes **DXF 2″ × 2″ Scale Square** and creates a `SCALE_2IN` layer.
3. The square is labelled `50 x 50 MM SCALE - PRINT AT 100%` (or `2 x 2 IN SCALE - PRINT AT 100%`).
4. After opening the DXF in CAM software, measure the square. If it does not read `50 mm`, change the import unit; do not rescale the geometry.

| Symptom | Likely cause | Check |
| --- | --- | --- |
| Part opens half size | DXF is inch, software assumes mm | With `$INSUNITS = 1`, select inches |
| Part opens 25.4× too large | DXF is mm, software assumes inch | With `$INSUNITS = 4`, select mm |
| No cut path | Wrong layer visibility | Turn on `CUT` |

::: tip
You can import the DXF back into SaraçCAD: the **Import → DXF** flow suggests a unit from `$INSUNITS`, and you can still confirm it manually. See [Import and File Compatibility](/en/export/import-formats).
:::

## Final pre-production checks

1. Confirm `CUT` contains closed, separate part contours.
2. Check stitch holes are on `STITCH_HOLES`.
3. Inspect inner cutouts (`cutsHole`) in the 3D assembly.
4. Re-measure with the PDF L-ruler in [True 1:1 Scale PDF](/en/export/pdf-1to1); both outputs must agree.
5. For part/hole ownership details, see [Block Management](/en/layers/block-management).

::: tip
The Reference layer does not enter the DXF by default. If you also want reference guides such as card or banknote templates in the cutting file, tick **Include reference layer** in the export dialog: those entities are added on the `REFERENCE` layer as grey (color 8) lines.
:::

::: warning
DXF cannot carry raster images. Pictures visible in SVG/PDF are not exported to DXF, and the command line reports how many images were skipped. Keep text and shapes on the **Laser & Deboss** layer if you need vector engraving.
:::
