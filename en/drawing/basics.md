---
title: "Basic Drawing Tools"
description: "Learn every SaraçCAD drawing and editing tool, its shortcut and layer structure, then draft your first contour step by step."
image: /images/editor-2d.png
---

In SaraçCAD you draw either from the tool groups in the left panel or by typing a shortcut in the command line. Every tool has a letter code; two-letter codes (`CO`, `MI`, `TR`, `EX`, `RO`, `YK`, `BS`, `DI`) must be typed within 350 ms. This page collects the tools and the basic drawing flow. For numeric entry details see [Precision Entry and Snapping](/en/drawing/precision-and-snaps); for modifying objects see [Editing Commands](/en/drawing/editing).

## Tool set and shortcuts

| Tool | Shortcut | What it does |
| --- | --- | --- |
| Select | `Esc` (also `V`) | Selects objects and cancels the active command. |
| Line | `L` | Draws a line between two points. |
| Polyline | `P` (`PL`) | Creates a continuous chain of segments; finish with `Enter`. |
| Rectangle | `R` (`REC`) | Draws a dimensioned rectangle. |
| Circle | `C` | Takes a centre point and radius. |
| Arc | `A` | Draws a three-point arc. |
| Fillet | `F` (`FI`) | Rounds corners with a radius. |
| Offset | `O` (`OF`) | Creates stitch allowance / inner offset. |
| Move | `M` | Moves a selection relative to a base point. |
| Copy | `CO` | Duplicates a selection relative to a base point. |
| Mirror | `MI` | Creates a symmetric part. |
| Trim | `TR` | Removes the segment between intersections. |
| Extend | `EX` | Extends a line or arc to the nearest boundary. |
| Join | `J` | Combines selected lines into one polyline. |
| Rotate | `RO` | Rotates around a pivot. |
| Stitch | `S` | Adds a parametric hand-stitch row. |
| Burn | `YK` | Binds a pattern as a laser burn effect. |
| Deboss | `BS` | Binds a pattern as a stamp/deboss effect. |
| Spline | `SPL` (`SP`) | Draws a Catmull-Rom curve. |
| Dimension | `D` | Adds a millimetre dimension. |
| Hatch | `H` | Hatches a closed glue area. |
| Text | `T` | Adds text / laser engraving. |
| Measure | `DI` | Queries distance and area. |
| Pan | `PAN` | Pans the view. |

::: tip
Commands with no arguments can be committed with the Space key: `PL` + `Space`, `C` + `Space`, `MI` + `Space`. When you start typing a number, focus moves to the command line automatically, so you do not need to click the field first.
:::

## Basic drawing flow

These steps create a simple wallet front contour. Repeat the same order for every new part.

1. **Choose the layer.** Make *Cut Line* active in the right panel. Drawing on this layer is essential for the contour to be read by the laser cutter.
2. **Draw a rectangle.** Press `R`, click the first corner, then type `90,55.6` in the command line and press `Enter`. That means 90 mm wide and 55.6 mm high. The rectangle opens toward the quadrant where the cursor is.
3. **Round the corners.** Press `F`, type `3` and press `Enter`, then click the corner to round. Typing `F 10` sets the radius to 10 mm directly.
4. **Create stitch allowance.** Press `O`, enter a distance (for example `5`), then click the object and the side where the offset should appear.
5. **Add stitch holes.** Press `S` and click the stitch line. Default pitch is 3.85 mm and hole width is 1.2 mm; adjust them in the right panel.
6. **Verify the measurement.** Use `DI` (Measure) to query a distance, or `D` for a permanent dimension. Dimension entities go to the *Reference / Dimension* layer and are excluded from output.

::: warning
A shape made with `R` is a **rectangle entity**, not a polyline. Some operations such as corner rounding and stitch distribution expect a polyline; in that case select the object, explode it with `Ctrl/⌘ + Shift + G` and join it again with `J`.
:::

## Lines, arcs and splines

| Tool | First click | Next step | Finish |
| --- | --- | --- | --- |
| `L` Line | Start point | End point or length (e.g. `85`) | Automatic at second point. |
| `P` Polyline | First point | Each new point adds a segment; `@10,-5` gives a relative point | `Enter`; returning to the first point creates a closed polyline. |
| `A` Arc | Start point | A point on the arc | End point. |
| `SPL` Spline | First control point | Additional control points | `Enter`. |
| `C` Circle | Centre | Radius (e.g. `12.5`) | Automatic after radius entry. |

When drawing with `P`, placing the final point on the first point and pressing `Enter` marks the polyline as `closed`. This lets the 3D assembly and layer-order tools recognise it as a single body.

## Layers and their production meaning

There are nine default layers. Colour codes and line styles are fixed:

| Layer | Colour | Line style | Description |
| --- | --- | --- | --- |
| Cut Line | `#ff4d4d` | Solid | Cut line; main laser-cut contour. |
| Stitch Line | `#4d9fff` | Dashed | Stitch allowance line and hole rows. |
| Glue Zone | `#f2c94c` | Hatched | Area to glue; created with `H`. |
| Skiving | `#fb923c` | Dashed | Area to skive; guide only, excluded from laser cut. |
| Edge Crease | `#5fd38a` | Dash-dot | Edge crease and liner / decorative edge line. |
| 3D Fold Axis | `#2dd4bf` | Dash-dot | 3D assembly simulation bend axis; straight lines only. |
| Laser | `#c084fc` | Dashed | Patterns and text to engrave on the surface; `T`, `YK`. |
| Stamp / Emboss | `#f0abfc` | Dashed | Stamps, lettering and kraft. |
| Reference / Measure | `#8b98a8` | Dashed | Helper lines and dimensions; excluded from output. |

Layer visibility is controlled with the eye icon and editability with the lock icon. Entities on hidden layers are not snap candidates either, which makes dense stitch rows easier to work with.

## Next steps

- Numeric entry, `Tab` field switching and snap priorities: [Precision Entry and Snapping](/en/drawing/precision-and-snaps)
- Moving, duplicating and mirroring: [Editing Commands](/en/drawing/editing)
- First-time setup: [Interface Tour](/en/getting-started/interface-tour)
