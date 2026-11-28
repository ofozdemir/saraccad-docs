---
title: Import and File Compatibility
description: Importing PNG, JPG, SVG, DXF and LeathercraftCAD .lcc files into SaraçCAD, including unit confirmation, limits, cleanup steps and .sarac project compatibility.
image: /images/wizard.png
---

# Import and File Compatibility

SaraçCAD imports `PNG`, `JPG/JPEG`, `SVG`, `DXF` and `LeathercraftCAD (.lcc)` files from the File menu or by dropping them onto the canvas. Its own `.sarac` format carries all drawing, stitch, 3D-layer and guide data.

## Supported formats

| Format | Import | Size limit | Notes |
| --- | --- | --- | --- |
| PNG / JPG / JPEG | Added as an image | `8 MB` | Set true millimetre size in the right panel |
| SVG | Vector mask + image | `8 MB` | Engraving/effect mask built from vectors |
| DXF | Geometry | `20 MB` | Asks for `$INSUNITS` confirmation |
| `.lcc` | LeathercraftCAD geometry + stitches | `20 MB` | Normalized and sanitized in a worker |
| `.sarac` | Full SaraçCAD project | — | Opened with `Ctrl/⌘ + O`; local backup |

1. Select **File → Import** or drop the file onto the canvas. The picker filters `.png,.jpg,.jpeg,.svg,.lcc,.dxf`.
2. Images are added directly; enter millimetre dimensions to scale the picture to real size.
3. DXF opens a unit confirmation dialog; `.lcc` shows a progress bar.
4. When import finishes, the camera fits the scene and the command line reports entity, hole and group counts.

::: tip
A `.sarac` file stores all 2D drawings, stitch holes, 3D layer settings and assembly-guide layout in one file. Download it with `Ctrl/⌘ + Shift + S` for offline backup and transfer.
:::

## DXF import and unit confirmation

The DXF reader handles `LINE`, `LWPOLYLINE`, `POLYLINE/VERTEX`, `CIRCLE`, `ARC`, `ELLIPSE` and `SPLINE`; `INSERT` references are expanded into real geometry, including nested blocks. Arcs use start/end angle group codes `50` / `51`, and polylines use bulge values.

1. After selecting the file, the **Confirm DXF Scale** dialog opens.
2. Read **Source unit** and **Raw size (W × H)**. `$INSUNITS = 4` suggests mm, `$INSUNITS = 1` suggests inches; without a value, the UI unit is used.
3. **Millimeter (mm)** takes coordinates `1:1`; **Inch (inch)** multiplies them by `25.4`.
4. Click **Import DXF** to confirm. All geometry is centred on `0,0` and fitted to view.
5. Layer mapping is automatic: closed outer contours become **Cut**, `STITCH`/`DIKIS` layers become **Stitch**, `FOLD`/`CREASE`/`KATLAMA` layers become **Crease**.

| DXF unit | Behaviour |
| --- | --- |
| `$INSUNITS = 4` | Coordinates in mm, scale `1:1` |
| `$INSUNITS = 1` | Coordinates in inches, multiply by `25.4` for mm |
| No `$INSUNITS` | UI unit default; confirm manually |

::: warning
DXF cannot hold raster images. PNG/JPG/SVG pictures are not exported to DXF, and images on the reference layer are excluded from production output. If no supported geometry is found, the command line shows an error.
:::

## LeathercraftCAD (.lcc) files

The importer supports files with `file_type: LeathercraftCAD`; the supported version range is `1.8.0 – 2.5.6` and intermediate versions. Recognized primitives are `LINE`, `BEZIER`, `ARC`, `CIRCLE`, `S_HOLE`, `TEXT`, `DIMENSION` and `UNKNOWN`; unsupported types are skipped with a warning.

1. Select the `.lcc` file. Progress phases appear: **Reading file → Normalizing schema → Cleaning geometry → Building objects → Building spatial index**.
2. Parsing runs in a Web Worker when possible; if the worker cannot start, the same pipeline continues on the main thread.
3. Cleanup removes micro lines, merges duplicates/overlaps and welds endpoints.
4. `S_HOLE` chains become stitch groups; each chain gets exactly one owner.
5. Closed contours are grouped into blocks named `Part 1`, `Part 2`, …
6. The command line reports entity counts, stitch groups, holes, parts and a cleanup summary.

| Statistic | Meaning |
| --- | --- |
| `shapes` / `entities` | Read shapes and produced objects |
| `stitchGroups` / `holes` | Stitch groups and holes |
| `pieces` | Parts built from closed contours |
| `microLinesRemoved`, `duplicatesRemoved`, `overlapsMerged`, `endpointsWelded` | Cleanup results |
| `warnings` | Skipped types and broken hole chains |

::: warning
Invalid JSON, a wrong `file_type`, a missing `shapes` array, no supported geometry, or a file over `20 MB` produces an explicit error. Read warnings carefully: broken `S_HOLE` chains are kept as independent holes and may need manual alignment.
:::

![Parametric pattern preview](/images/wizard.png)

## Compatibility and next steps

1. Measure the imported geometry on the canvas; the millimetre workspace keeps `1 mm = 1 mm`.
2. Block the parts, set thickness and stack order, then inspect the [3D Assembly](/en/3d/assembly-scene) scene.
3. Produce [DXF](/en/export/dxf-laser) for laser, [PDF](/en/export/pdf-1to1) for printing or [STL](/en/export/stl-3dprint) for a printer template.
4. Generate ready-made cardholder/wallet patterns with the [Parametric Pattern Wizard](/en/stitching/wizard).
5. Download the project as `.sarac`; for cloud behaviour see [Cloud Projects and Sharing](/en/cloud/projects-and-sharing).

::: tip
If imported holes show up on the wrong parts, review ownership rules in [Block Management](/en/layers/block-management) and [Stitch Transfer](/en/stitching/transfer-and-accessories).
:::
