---
title: "Precision Entry and Snapping"
description: "Master millimetre entry in SaraçCAD: relative coordinates, Tab field switching, Shift/Alt placement and snap priorities."
image: /images/editor-2d.png
---

Accurate dimensions in SaraçCAD come from two sources: **numbers you type into the command line** and **geometric points the cursor snaps to**. Used together, they let you draft a pattern to the millimetre. This page explains numeric formats, snap types and precise mouse/keyboard placement. See [Basic Drawing Tools](../../en/drawing/basics.md) for the tool list and [Editing Commands](../../en/drawing/editing.md) for modifying objects.

## Numeric entry in the command line

While drawing, pressing a digit, dot, comma, minus sign or `@` moves focus to the command line automatically. You do not need to click the field first. `Enter` commits the value; **Space** only runs argument-free commands (`L`, `R`, `C`, `PL`, `MI`, `TR`, etc.).

| Input | Meaning | Example |
| --- | --- | --- |
| `85` | Single distance. For a line/polyline, advances 85 mm from the last point in the cursor direction; for a circle it is the radius. | `L` → first point → `85` |
| `90,55` | Two numbers. Width,height for a rectangle; relative `dx,dy` for a line or spline. | `R` → first corner → `90,55` |
| `@10,-5` | Explicit relative point: adds `+10 mm / -5 mm` to the last point. | `P` → point → `@10,-5` |
| `12.5` | Circle radius or line length. | `C` → centre → `12.5` |
| `F 10` | Command plus argument: sets fillet radius to 10 mm and opens the tool. | Type `F 10` |
| `GRID 5` | Sets grid spacing to 5 mm. | Type `GRID 5` |
| Empty `Enter` | Finishes the active draw; closes a copy loop. | `P` → points → `Enter` |

### Quadrant-aware numeric drawing

With `R`, click the first corner and type `50,50`. SaraçCAD takes the **signs from the cursor's quadrant**. If the cursor is to the right of the first corner, width is positive; if it is to the left, width is negative. Height works the same way for above/below. The rectangle is always stored with positive width and height, so the result is identical regardless of drawing direction.

| Cursor position | Direction of `50,50` |
| --- | --- |
| Upper right | 50 mm right, 50 mm up |
| Lower right | 50 mm right, 50 mm down |
| Upper left | 50 mm left, 50 mm up |
| Lower left | 50 mm left, 50 mm down |

For `L` (Line) and `P` / `PL` (Polyline), `dx,dy` is relative to the last point and uses the same quadrant rule for signs: `20,10` means 20 mm right and 10 mm up. The `@20,10` prefix states this explicitly and improves readability in long polylines. With `C` (Circle), the number typed after the centre is the radius; the live preview follows the direction from the centre to the cursor.

::: tip
The `Tab` key switches between numeric fields. The first press inserts a `,` and moves to the second field; further presses alternate between the two. Typing `90`, pressing `Tab`, then typing `55` and `Enter` gives the same result as `90,55`.
:::

### Direct Distance Entry

After picking the base point with `M` or `CO`, type a number instead of clicking the target. SaraçCAD applies it **from the base point toward the current cursor direction**; `40` with the cursor to the right moves the part exactly 40 mm right. Holding `Shift` locks the direction to 0°/45°/90° increments, so the typed distance lands exactly on an axis. In Copy the reference point stays fixed, distance is measured from the same base every time, and the loop remains open for the next copy.

## Snap types and priority

Snapping attaches the cursor to significant points of existing geometry. The default tolerance is **about 8 screen pixels**, not a fixed millimetre value. With `BASE_PX_PER_MM = 4` and `SNAP_TOLERANCE_PX = 8`, the tolerance in millimetres is `8 / (4 × zoom)`. Zooming in shrinks the world-unit tolerance while the on-screen feel stays constant.

When several candidates are available, the higher priority wins; ties are resolved by distance to the cursor:

| Snap type | Priority | When it applies |
| --- | --- | --- |
| Endpoint | 100 | Near the ends of lines, rectangles, polylines or splines. |
| Intersection | 95 | At the crossing of two segments. |
| Centre | 90 | At circle and arc centres. |
| Midpoint | 80 | At the middle of a segment. |
| Perpendicular | 70 | At the perpendicular foot from the last point to a segment. |
| Grid | 10 | Near grid points while the grid is visible. |

Endpoints and midpoints of unfinished polyline segments are also snap candidates. Grid snapping remains active at **1 mm precision** even when `K` disables object snapping; use `Alt` for a completely free cursor.

## Precise mouse and keyboard placement

1. **Keep snapping on.** The `K` state is visible on the magnet button in the command line. Turning it off disables endpoint/intersection snapping but not the grid.
2. **Set the grid.** Use `G` to toggle it; `GRID 1` or `GRID 5` sets the spacing. A 1 mm grid suits card holders; 5 mm suits bag panels.
3. **Hold `Alt` for free placement.** While dragging an entity, `Alt` temporarily disables snapping for that drag. `Alt + drag` on empty canvas pans the view.
4. **Hold `Shift` for axis locking.** Move/Copy target points and dragging snap to 0°/45°/90° steps. If you then type a distance, that locked direction is used.
5. **Type the value and confirm.** `Enter` completes the operation. Incorrect input produces an error message in the command line; clear the field and try again.

| Key | Effect |
| --- | --- |
| `Tab` | Switch between numeric fields (`width,height` / `dx,dy`). |
| `Shift` (drag / target) | 0°/45°/90° axis lock. |
| `Alt` (drag) | Temporarily disable snapping; pan on empty canvas. |
| `G` | Toggle grid. |
| `K` | Toggle object snapping. |
| `Esc` | Cancel the active draw and clear the command line. |

## Common mistakes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Rectangle opened in the wrong direction | Cursor was in a different quadrant. | After the first corner, move the cursor where you want the shape, or use negative values. |
| Line has the wrong length | A single number used the cursor direction. | Give an explicit `@dx,dy` or lock the direction with `Shift`. |
| Holes do not line up | Snapping was off or the target edge was on a hidden layer. | Press `K` and make the layer visible. |
| Object cannot be aligned exactly | Grid snapping dominates. | Use `Alt + drag` for free placement. |
| `Tab` does nothing | The active command has no numeric fields. | It applies only to `line`, `polyline`, `rect`, `circle`, `move` and `copy`. |

::: warning
Snap tolerance is measured in screen pixels. When you zoom far in to edit tiny holes, the millimetre tolerance becomes smaller; this is expected. Typing the measurement in the command line is always the most reliable method.
:::

## Related pages

- All tools and layers: [Basic Drawing Tools](../../en/drawing/basics.md)
- Move, copy and mirror: [Editing Commands](../../en/drawing/editing.md)
- Grid and snap buttons in the interface: [Interface Tour](../../en/getting-started/interface-tour.md)
