---
title: Parametric Stitch Engine
description: SaraçCAD stitch pitch, hole tips, corner detection, arc-length distribution and regeneration of stitch rows.
image: /images/stitch-settings.png
---

# Parametric Stitch Engine

The parametric stitch engine generates a hole row along a line or curve at a millimetre pitch. Holes are stored in a single `stitch` entity; clicking one hole selects the whole row. A row stores `pitch` (spacing), `tip` (hole tip), `size` (hole width), `cornerOptimize`, `closed` and thread appearance fields.

<VideoTutorial videoId="" title="Parametric Stitch Engine" />

## Creating a stitch line

Only geometric lines can be stitch sources: `line`, `polyline`, `rect`, `circle`, `arc` and `spline`. Dimensions, hatches, blocks, images, text and other stitch rows cannot be sources.

1. Activate the `stitch` layer and draw the stitch line. Use `L` for a line, `P` / `PL` for a polyline, `R` for a rectangle, `C` for a circle, `A` for an arc and `SPL` for a spline.
2. Select the line or click it with the `S` tool. `S` opens the settings when a selection exists and activates the Stitch tool when nothing is selected.
3. In the right panel's **Stitch** tab, set pitch, hole tip and hole width.
4. The command hint reads `Pitch: {pitch} · click the stitch line`. Click the line; `Enter` finishes the command.
5. The new row is selected automatically. The panel shows hole count, tip and thread length.
6. After changing parameters, press `S` with the row selected or use **Regenerate stitch row (S)**.

::: tip
With a block selected, `S` regenerates every stitch row inside it. Under **Stitches Inside Block**, each row is listed and updated independently.
:::

## Parameters and defaults

Settings for new rows are global; selecting an existing row edits only that row's values.

| Parameter | Default | UI range / options | Description |
| --- | --- | --- | --- |
| Pitch (`pitch`) | `3.85 mm` | Presets 3.0, 3.38, 3.85, 4.0, 5.0, 6.0 mm; custom value at least 0.5 mm | Target spacing; actual spacing is balanced along each chain length |
| Hole width (`size`) | `1.2 mm` | 0.5–3 mm slider in 0.1 mm steps; engine minimum 0.3 mm | Opening of the hole tip |
| Corner optimisation (`cornerOptimize`) | `true` (On) | On / Off | Stored in the row; behaviour described below |
| Hole tip (`tip`) | `diamond` (Diamond) | Flat, Round, Diamond, French, Reverse French | Determines hole geometry and thread anchors |
| Thread colour | `#F4EFE6` (Ecru) | 10-colour waxed-thread palette | Thread colour in 3D assembly |
| Thread width | `0.5 mm` | 0.1–5 mm | 3D thread diameter |

`straight` is a legacy alias from older projects and is shown as `flat` in the UI. Shortcuts and commands: `S` stitch, `Esc` back to Select, `Ctrl+Z` undo, `Ctrl+Y` / `Ctrl+Shift+Z` redo.

### Hole tips

| Tip | Hole geometry | Thread behaviour |
| --- | --- | --- |
| Round (`round`) | Circular hole; no polygon is generated | Thread passes through the hole centre |
| Flat (`flat` / `straight`) | Narrow symmetric slot parallel to the stitch line | Thread passes through the centre without lateral shift |
| Diamond (`diamond`) | Elongated diamond at 45° to the line | Thread passes near the two ends of the diamond |
| French (`french`) | Thin slot at +45° to the line | Thread passes through both ends of the slot |
| Reverse French (`reverse-french`) | Thin slot at −45° to the line | Thread passes through both ends of the slot |

For French and reverse-French tips, the 2D preview and 3D thread geometry use the same anchor points. For production estimates, `stitchThreadLength` joins consecutive holes and computes two thread paths, front and back; closed rows connect the last hole to the first.

::: warning
Very short paths produce no holes: if path length is below `max(2 mm, size × 2)`, the row stays empty. For example, an edge shorter than 2.4 mm gets no hole at a 1.2 mm size.
:::

## Corner detection and arc-length distribution

The engine first converts the source entity into a sampled path. Circles use 96 points, arcs 24–180 segments based on sweep and radius, and splines 20 sub-points. The path is then walked by arc length.

1. A direction change of **22° or more** between consecutive segments is a real corner. Fillet, arc and Bezier sub-segments stay below this threshold, so they are not corners; they form a single chain with neighbouring straight edges.
2. On open paths, the start, detected corners and end are fixed points. On closed paths, corners are fixed; if there is no corner, the start point is used.
3. Each chain length is divided by `pitch`: `stepCount = round(chainLength / pitch)` and `actualStep = chainLength / stepCount`. Holes are therefore evenly spaced and land exactly on corners.
4. On a closed path, the final step coincides with the start point, so no duplicate hole is created.
5. Each hole's angle is the tangent angle at that point; flat and angled tips rotate accordingly.

`cornerOptimize` is on by default and stored in the row. Turning it off in the panel updates the value; the current generator still uses sharp corners above 22° as chain boundaries. Coincident holes at corners are prevented with a 1e-4 mm tolerance.

::: tip
If you want holes to follow a rounded corner smoothly, give it a radius with `F` (Fillet). On a sharp corner, the hole is fixed at the corner and the neighbouring edges are balanced separately.
:::

## Editing and regenerating rows

1. Click a hole; the entire row is selected.
2. In the **Stitch** tab's **Only selected row** section, choose a preset pitch or enter a custom value in mm.
3. Change the hole tip, hole width, corner optimisation, thread colour and thread width.
4. Press `S` to regenerate the row. If the source line changed, the same command redistributes holes along the new length.
5. Transferred rows (tagged `delik-transferi:`), archived rows on the `reference` layer and manually aligned rows with `aligned` are not regenerated; their coordinates are preserved.

| Panel area | Scope |
| --- | --- |
| Defaults for new rows | Rows created later |
| Only this row / Only selected row | Selected row or rows inside a block |
| Applied to all selected parts | All stitch rows of the blocks when multiple blocks are selected |

## Production and 3D appearance

Stitch holes remain on the `stitch` layer and do not enter laser DXF; they are used in 1:1 PDF, 3D assembly and STL templates. In 3D assembly the holes are actually cut and thread is drawn on the top and bottom faces. The STL export has a separate hole-diameter option; the panel's tip and hole width control the 2D/3D stitch appearance.

1. Switch to the 3D view and verify that holes really pass through the part.
2. Set thread colour and width per row; defaults are Ecru `#F4EFE6` and 0.5 mm.
3. If the same holes are needed on a neighbouring part, follow [Stitch Transfer and Assets](/en/stitching/transfer-and-accessories).
4. To flatten a curve's true arc length into a strip with stitch rails, use [Gusset Unroll (GU)](/en/stitching/gusset-unroll).
5. To copy a reference length and hole count exactly onto a new line or curve, use [Match Stitch Length (MD)](/en/stitching/match-stitch-length).
6. For a ready wallet or card-holder pattern, set pitch in the [Parametric Pattern Wizard](/en/stitching/wizard) instead of rebuilding stitches manually.

::: warning
Stitch rows on a locked layer or locked object cannot be edited or regenerated. Unlock them first.
:::
