---
title: Match Stitch Length (MD)
description: "SaraçCAD Match Stitch Length (MD): copy a reference length and hole count exactly onto a new line or a different curve."
image: /images/stitching.png
---

# Match Stitch Length (MD)

**Match Stitch Length** takes a reference stitch/line's length and hole count and applies the same values to a new straight line or to an existing form. The hole count is not regenerated from pitch; the target keeps the reference `L` and `N` exactly.

## Opening the tool

| Method | Use |
| --- | --- |
| Shortcut | Type `MD` |
| Command line | `MD`, `MATCH` or `DENK`, then Space/Enter |

With an unlocked, valid selection the reference is captured immediately. Otherwise click a stitch or a line/curve. The reference is the source geometry length plus the attached stitch's hole count (or the same default-pitch fallback as GU when there is no stitch). Locked entities cannot be references.

## Target and direction

The parameter panel appears below the top ruler without covering it.

| Field | Short | Range | Description |
| --- | --- | --- | --- |
| Angle | `AÇI` / `ANG` | -180°…180°, 15° steps | Fixed direction of the new line; negative values normalize to `0…360°`. |
| Direction by two points | — | button | Clears the fixed angle; the next two clicks define direction. |

The panel shows the target `reference length · N holes` and source information. A number typed on the command line sets the stitch angle.

## Workflow

1. **Pick the reference:** an existing selection or the first click. The target is shown as `L · N holes`.
2. **Choose the form:**
   - Clicking a different existing curve applies the target length and hole count directly to that form.
   - Clicking empty space sets the start point; a second click sets direction and creates the line. `Enter` can finish at the cursor.
   - With a fixed angle, one click creates the line in that direction.
3. **Result:** a line on the cut layer with a stitch group containing exactly `N` holes, committed as one undo step.

The live preview is a straight line labelled `L · N holes`. When applied to an existing form, an arc is trimmed/extended to the target arc length, a circle becomes an arc, and other curves become sampled polylines extended along the end tangent if needed. Hole angles follow the produced path tangent.

## Hole and style rules

- The hole count comes from the reference; changing `pitch` does not change it.
- The stitch group is written with `aligned: true`, `cornerOptimize: false` and the `parametric-length` tag.
- Tip, hole size and thread colour come from the current defaults at generation time.
- Locked sources are rejected; after generation the target is cleared but the angle setting persists.

Related: [Gusset Unroll (GU)](/en/stitching/gusset-unroll) · [Parametric Stitch](/en/stitching/parametric-stitch) · [Transfer & Accessories](/en/stitching/transfer-and-accessories)
