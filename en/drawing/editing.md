---
title: "Editing Commands"
description: "Use SaraçCAD's move, copy, mirror, rotate, trim, extend, join, fillet and offset commands with exact steps and shortcuts."
image: /images/editor-2d.png
---

Editing commands turn drafted geometry into a manufacturable pattern. In SaraçCAD, Move and Copy follow a **selection → base point → target** sequence, Mirror can use an existing edge as its axis, and Rotate offers a draggable pivot gizmo. This page gives the exact order and shortcut for each command. For drawing tools see [Basic Drawing Tools](../../en/drawing/basics.md); for numeric entry see [Precision Entry and Snapping](../../en/drawing/precision-and-snaps.md).

<VideoTutorial videoId="" title="Editing commands: move, copy, mirror, rotate" />

## Move and Copy

`M` (Move) and `CO` (Copy) share the same flow; the difference is that copying repeats.

| Step | Command-line message | Action |
| --- | --- | --- |
| 1 | *Select objects to move and press Enter* | Click objects or drag a window; use `Shift + click` for multiple selection. |
| 2 | *Confirm selection* | Press `Enter` or the **right mouse button**. |
| 3 | *Step 1: Pick reference (base) point* | Click the origin of the transform, preferably with snapping. |
| 4 | *Step 2: Target point or distance* | Click the target or type a distance and press `Enter`. |

1. **Select.** Press `M`, click the part and press `Enter`.
2. **Pick the base point.** Snap to a corner or endpoint. This point is the reference for the transformation.
3. **Set the target.** Click with the mouse or type `40` and press `Enter`. When you type a number, the direction from the base point toward the cursor is used.
4. **Repeat copying.** Follow the same steps with `CO`; each new target creates another copy. The base point stays fixed, so every distance is measured from the same origin.
5. **End the loop.** Press `Esc` or an empty `Enter`. The command line reports *Copy finished.*

::: tip
Hold `Shift` while choosing the target point to lock movement to 0°/45°/90° steps. If you then type `40`, the part moves exactly 40 mm horizontally, vertically or at 45°. The same lock works while dragging.
:::

### Direct Distance Entry

After picking the base point, type only the distance (`40`, `12.5`) instead of clicking the target. SaraçCAD applies it **from the base point toward the current cursor direction**; move the cursor to change the direction. `Shift` locks it to 0°/45°/90° increments. With `CO`, the base stays fixed and each number is measured from the same origin; the loop remains open for the next copy until you press an empty `Enter` or `Esc`.

## Mirror

`MI` creates symmetric parts quickly. The fastest method is to use an existing line or the edge of your own block as the mirror axis.

1. Press `MI`.
2. Click the objects to mirror or drag a selection window; confirm with `Enter` or the right mouse button.
3. **One-click method:** Click an existing line, the selected object's/block's own edge or a part boundary. SaraçCAD uses that edge as the axis and applies the reflection immediately.
4. **Two-point method:** If no suitable edge exists, click the first and second points of the axis; the reflection completes at the second click. The selected object's own corners are self-snap candidates too: snap the first point to a corner, then define the axis with the second point. With `K` enabled, endpoint, midpoint and centre snapping are available.
5. **Check the source-delete option.** The command line shows *Delete source? No/Copy* or *Delete source? Yes/Delete*. The default is **No/Copy**, so the original is kept.

::: warning
With the delete-source option enabled, the original object is removed after mirroring. For two-part patterns such as card holders you usually want to keep the original, so leave the default unchanged.
:::

## Rotate

`RO` works in two modes: dragging the pivot gizmo or typing an angle and pressing `Enter`.

1. Press `RO`. Select by clicking an object or by dragging a window with `Shift + drag`. The command line shows the selection count and angle.
2. **Set the pivot.** By default it is the centre of the selection's bounding box. Drag the gizmo, or press the *Pick Pivot Point* button and click an object point. The pivot supports 2D snapping to endpoints, intersections, centres, midpoints and grid points. When the pivot moves, the rotation centre and gizmo follow it.
3. **Enter an angle.** Type `90`, `-45` or `12.5` and press `Enter`. Positive values follow the standard direction.
4. **Or drag instead.** Drag in empty space around the pivot; the angle updates live. `Shift + drag` opens a selection window instead of rotating.
5. **Exit.** `Esc` cancels the tool and resets the rotation angle and pivot.

## Flip Horizontal / Vertical (Flip H / Flip V)

Once something is selected, the floating selection bar at the bottom of the canvas shows **Flip horizontal · Shift+H** and **Flip vertical · Shift+V**. The shortcuts only fire when no text field has focus.

| Command | Axis | Result |
| --- | --- | --- |
| `Shift + H` | Vertical axis through the centre of the selection bounding box | Selected objects mirror left-to-right. |
| `Shift + V` | Horizontal axis through the centre of the selection bounding box | Selected objects mirror top-to-bottom. |

A single object flips around its own centre. With multiple objects, everything flips together around the **shared selection-box centre**, so an assembly layout is mirrored in one step. Block members, attached stitch rows and mounted accessories are included in the same reflection group. Locked entities are skipped with a warning, and the result is written as one undo step.

## Trim, Extend and Join

| Command | Shortcut | Usage | Result |
| --- | --- | --- | --- |
| Trim | `TR` | Click the segment to trim. | The portion between the two intersections surrounding the click is removed. |
| Extend | `EX` | Click the line or arc to extend. | The entity is extended to the nearest boundary. |
| Join | `J` | Select connected lines. | The selection becomes a single polyline, required for 3D assembly and stitch distribution. |

Trim and Extend depend on snapping: keep `K` enabled to approach intersection points accurately. Extending an arc keeps its centre and changes the end angle.

::: tip
Before `J`, make sure the endpoints truly coincide. Visually close but numerically different endpoints will not join. Check the gap with `DI` (Measure) and move an endpoint onto the other with endpoint snapping if needed. The join tolerance is `0.05 mm`; endpoints inside it are clustered into one corner node.
:::

### Adaptive Join and Offset

`J` does more than connect endpoints: it turns selected `line`, `polyline`, `arc` and `spline` entities into chains using tolerant endpoint nodes, samples arcs adaptively to a `0.08 mm` chord error, and writes every connected component as **one polyline**. Closed loops stay `closed`; disconnected groups become separate polylines.

With several adjoining pieces selected, `O` first builds the same chains, then offsets the **whole contour at once**. Intersections of neighbouring offset lines form miter corners; when the miter ratio exceeds `4`, the corner is closed with an arc centred on the original corner and with the offset distance as radius (*arc-trim*). On closed contours, overlapping tails at concave corners are trimmed at the intersection and redundant points are simplified. The result is a single offset polyline instead of hundreds of independent lines. A single entity keeps its original; with a multi-selection the source pieces are replaced by that polyline in one undo step.

## Fillet and Offset

**Fillet (`F`):** the default radius is 5 mm. There are two ways to use it:

1. Type `F 10` in the command line and press `Enter`; the radius becomes 10 mm and the tool opens.
2. Open the tool, press `F`, type a number; the command line confirms *Fillet radius: 10.00 mm*. Then click the corner.

**Offset (`O`):**

1. Press `O` and type a distance, for example `5`. The command line reads *Offset distance: 5.00 mm — click the object, then the direction side.*
2. Click the object to offset.
3. Click the side where the copy should appear.

For stitch allowance, 4–6 mm is typical and 3–5 mm works for small card holders. Offset creates a new entity; the original is preserved.

## A typical editing sequence

A practical session looks like this:

1. Draft the contour with `R` or `P`.
2. Round outer corners with `F`.
3. Create the inner stitch line with `O`.
4. Add the symmetric part with `MI`; keep the source.
5. Clean up with `TR` and `EX`.
6. Join segments into one polyline with `J`.
7. Finish placement with `RO` or `M`.
8. Distribute stitch holes with `S` and verify with `DI`.

::: warning
Entities on a locked layer cannot be moved or deleted. If the command line reports *layer is locked; objects could not be moved*, unlock it via the right panel. Changes can be undone with `Ctrl/⌘ + Z` and redone with `Ctrl/⌘ + Y`.
:::

## Related pages

- Complete tool shortcuts: [Basic Drawing Tools](../../en/drawing/basics.md)
- Shift/Alt and numeric entry: [Precision Entry and Snapping](../../en/drawing/precision-and-snaps.md)
- Build your first pattern: [Your First Project: Card Holder Pattern in 5 Minutes](../../en/getting-started/first-project.md)
