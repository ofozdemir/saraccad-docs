---
title: "What Is SaraçCAD?"
description: "Learn how SaraçCAD turns millimetre-accurate leather patterns into stitch holes, layered projects, 3D assemblies and production exports."
image: /images/editor-2d.png
---

SaraçCAD is a browser-based CAD workspace for drafting leather patterns with **millimetre precision**, turning the same geometry into stitch holes, and reusing it for 1:1 PDF, laser DXF, 3D-printable STL and 3D assembly output. Unlike a general drawing program, its tools are built for leatherwork: cut lines, stitch allowances, glue zones, crease folds and laser engraving live on separate layers.

This page explains what the product does and the path a pattern takes from idea to production. If you are opening the app for the first time, read the [Interface Tour](../../en/getting-started/interface-tour.md); to draw a pattern immediately, start with [Your First Project: Card Holder Pattern in 5 Minutes](../../en/getting-started/first-project.md).

## What SaraçCAD actually does

SaraçCAD is not just a drawing pad; it is a **production pipeline**. Every line, arc, rectangle or spline on the canvas is stored with a layer ID, millimetre coordinates and, where relevant, stitch parameters. The same data is reused by every export, so you never re-enter dimensions.

Core capabilities:

- **2D CAD tools:** Line (`L`), Polyline (`P`), Rectangle (`R`), Circle (`C`), Arc (`A`) and Spline (`SPL`) for outlines.
- **Editing tools:** Fillet (`F`), Offset (`O`), Move (`M`), Copy (`CO`), Mirror (`MI`), Trim (`TR`), Extend (`EX`), Join (`J`) and Rotate (`RO`).
- **Smart stitch engine:** Parametric pitch (default **3.85 mm**), **1.2 mm** hole width, corner optimisation, and round, diamond, French and reverse-French hole types.
- **Layer system:** Separate visibility and lock controls for cut, stitch, glue, crease, laser and reference layers.
- **3D assembly:** Leather-thickness extrusion, procedural grain, a separate waxed-thread palette and an exploded view.
- **Production exports:** True-scale multi-page PDF, DXF in millimetres, STL template and a single-file `.sarac` project.

::: tip
Everything in SaraçCAD is in millimetres. Typing `90,55` in the command line means "90 mm wide, 55 mm high"; the zoom level never changes the measurement.
:::

## Who it is for

| User | How they work in SaraçCAD |
| --- | --- |
| Wallet and card-holder makers | Add the credit-card reference (85.6 × 54 mm) from the asset library and apply seam allowance with `O`. |
| Bag and backpack designers | Arrange multi-part blocks with mirror and alignment tools, then transfer holes to child parts. |
| Laser-cutting shops | Export only the **Cut Line** layer to DXF; reference and dimension lines never reach the cutting file. |
| 3D printer users | Convert a pattern to an STL template with per-part hole isolation and an embedded brand mark. |
| Teachers and teams | Share a cloud project and produce an assembly guide PDF with a bill of materials. |

## The five stages of a pattern

A project typically follows this order. It is not mandatory; you can return to any stage and edit.

1. **Create a new project.** Press `Ctrl/⌘ + N` for an empty drawing. Add a real-size reference from the asset library or draw from scratch.
2. **Draft the outline.** Make *Cut Line* the active layer; use `R` for a rectangle, `P` for a closed polyline or `A` for curved edges. See [Precision Entry and Snapping](../../en/drawing/precision-and-snaps.md) for numeric input.
3. **Define stitching.** Select `S` (Stitch Hole), click the line and set pitch and hole type in the right panel under *Stitch Hole Settings*.
4. **Separate layers.** Put glue areas on the yellow *Glue Zone* layer, fold axes on the green *Crease / Fold* layer and measurements on the grey *Reference* layer.
5. **Check and export.** Inspect the part in the *3D Assembly* workspace, save with `Ctrl/⌘ + S`, then choose PDF/DXF/STL from *Export*.

::: warning
The *Reference / Dimension* layer is excluded from exports. Leaving dimension lines on the cut layer adds unwanted cuts to the laser file. Use the layer table in [Basic Drawing Tools](../../en/drawing/basics.md) to keep layers separate.
:::

## Outputs and their purposes

| Output | Shortcut / menu | Used for |
| --- | --- | --- |
| `.sarac` | `Ctrl/⌘ + S` (cloud), `Ctrl/⌘ + Shift + S` (save as) | All 2D geometry, stitch holes, 3D layer settings and guide layout. |
| PDF | *Export → PDF* | 1:1 printing; a 50 mm / 10 mm ruler and 20 mm page overlap on every sheet. |
| DXF | *Export → DXF* | Laser cutting; units are `$INSUNITS = 4` (mm). |
| STL | *Export → 3D Printer Template (.STL)* | Template with a 0.5 mm debossed brand mark and per-part hole isolation. |
| 3D assembly | Top menu → *3D Assembly View* | Real-time visual check with leather grain and thread colour. |
| Assembly guide | Top menu → *Assembly Guide* | Production instructions with a BOM and 1:1 views per part. |

When printing the PDF, keep **Actual size / 100 %** selected and check the printed 50 mm / 10 mm ruler. If the scale drifts, every stitch hole will be misaligned. DXF output also includes a 50 × 50 mm calibration square.

## Next steps

- Learn the screen regions in the [Interface Tour](../../en/getting-started/interface-tour.md).
- Learn click-by-click drafting in [Basic Drawing Tools](../../en/drawing/basics.md).
- Move, duplicate and mirror parts in [Editing Commands](../../en/drawing/editing.md).
