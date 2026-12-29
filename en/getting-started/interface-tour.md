---
title: "Interface Tour"
description: "Explore SaraçCAD's top menu, left toolbar, 2D canvas, right properties panel and command line step by step."
image: /images/editor-2d.png
---

When SaraçCAD opens, the screen is divided into five regions: the top menu, left panel, central 2D canvas, right panel and the command line at the bottom. This tour explains what each region does and in what order you use it during a drawing session. For the product overview, see [What Is SaraçCAD?](/en/getting-started/what-is-saraccad); for a quick start, see [Your First Project](/en/getting-started/first-project).

## The five screen regions

| Region | Location | Contents |
| --- | --- | --- |
| Top menu | Top strip | New project, save, export, 2D / 3D / Assembly Guide workspaces, view menu. |
| Left panel | Left of canvas | Tool groups, quick actions (blocks, hole transfer) and the Asset Library. |
| 2D canvas | Centre | Millimetre grid, rulers, drawing entities, snap indicator and pivot gizmo. |
| Right panel | Right of canvas | Layer manager, selected-object properties, stitch settings, measurement summary. |
| Command line | Bottom | Command history, numeric entry field, grid/snap/ortho buttons and hint line. |

The workspace starts in **2D** mode. Use *3D Assembly View* or *Assembly Guide* in the top menu to switch workspaces; `Esc` always cancels the active tool and returns to *Select*.

::: tip
Press `Ctrl/⌘ + K` to focus the command line. Commands that take no arguments (`L`, `PL`, `R`, `C`, `TR`, `MI`, `RO`, etc.) can be committed with the **Space** key instead of `Enter`.
:::

## A step-by-step first session

1. **Open a new drawing.** Use *File → New Project* in the top menu or press `Ctrl/⌘ + N`.
2. **Observe the grid and snapping.** Grid points on the canvas represent millimetres. `G` toggles the grid and `K` toggles object snapping. The default snap tolerance is roughly **8 screen pixels**, not a fixed millimetre value: zooming in reduces the tolerance in world units while the on-screen feel stays the same.
3. **Choose a tool.** In the left panel's *Draw* group pick *Rectangle* (`R`), or type `R` in the command line and press `Enter`.
4. **Draw on the canvas.** Click the first corner, then the second corner, or type `90,55` in the command line. See [Precision Entry and Snapping](/en/drawing/precision-and-snaps).
5. **Set the layer in the right panel.** In the *Layer Manager*, keep *Cut Line* active; move stitch and reference geometry to their own layers.
6. **Pan the view.** The mouse wheel zooms; the middle button, right button or `PAN` tool pans. `Alt + drag` on empty canvas also pans.
7. **Save.** `Ctrl/⌘ + S` saves to the cloud first; `Ctrl/⌘ + Shift + S` saves a local `.sarac` file.

## Layers and colours

The layer list in the right panel is not just a colour legend; it is a production instruction. Laser cutting reads **only the cut layer**.

| Layer | Colour | Default line style | Description |
| --- | --- | --- | --- |
| Cut Line | `#ff4d4d` | Solid | Cut line; main laser-cut contour. |
| Stitch Line | `#4d9fff` | Dashed | Stitch allowance line and parametric holes. |
| Glue Zone | `#f2c94c` | Hatched | Area to glue. |
| Skiving | `#fb923c` | Dashed | Area to skive; guide only, excluded from laser cut. |
| Edge Crease | `#5fd38a` | Dash-dot | Edge crease and liner / decorative edge line. |
| 3D Fold Axis | `#2dd4bf` | Dash-dot | 3D assembly simulation bend axis; straight line only. |
| Laser | `#c084fc` | Dashed | Patterns and text to engrave on the surface. |
| Stamp / Emboss | `#f0abfc` | Dashed | Stamps, lettering and kraft. |
| Reference / Measure | `#8b98a8` | Dashed | Helper lines excluded from output. |

Each layer has an eye (visibility) and a lock icon. Entities on a locked layer can be selected but not moved or deleted. On small parts such as card holders, temporarily hiding the reference layer makes snapping faster.

::: warning
If you locked a layer and see "objects could not be moved", unlock it first. Locked objects are not removed by `Delete`; the command line reports *Locked objects were not deleted.*
:::

## Keyboard shortcuts

The following shortcuts cover general operations outside drawing tools. The full tool list is in [Basic Drawing Tools](/en/drawing/basics).

| Shortcut | Action |
| --- | --- |
| `Esc` | Cancel the active command and return to *Select*. |
| `G` | Toggle grid. |
| `K` | Toggle object snapping. |
| `PAN` | Pan the view. |
| `Ctrl/⌘ + K` | Focus the command line. |
| `Ctrl/⌘ + N` | New project. |
| `Ctrl/⌘ + O` | Open project. |
| `Ctrl/⌘ + S` | Save to cloud (`Shift` for a local `.sarac`). |
| `Ctrl/⌘ + Z` / `Ctrl/⌘ + Y` | Undo / redo (`Ctrl/⌘ + Shift + Z` also redoes). |
| `Ctrl/⌘ + A` | Select all. |
| `Ctrl/⌘ + C` / `Ctrl/⌘ + V` | Copy / paste. |
| `Delete` or `E` | Delete selection. |
| `Shift + H` / `Shift + V` | Flip selection horizontally / vertically. |
| `Ctrl/⌘ + G` / `Ctrl/⌘ + Shift + G` | Create block / explode block. |
| Arrow keys | Move selection by one grid step. |

Two-letter tool shortcuts (`CO`, `MI`, `TR`, `EX`, `RO`, `YK`, `BS`, `DI`) must be typed within 350 ms. Single-letter shortcuts wait briefly for a second letter: pressing `T` then pausing opens Text, while pressing `T` then quickly pressing `R` runs `TR` (Trim).

## Reading the command line

The bottom hint line answers "what should I do now?" at every step. Examples:

| Message | Action |
| --- | --- |
| *Click the starting point* | Mark the first point for `L`, `P` or `C`. |
| *End point or length (e.g. 85)* | Click the second point or type a distance. |
| *Step 1: Pick reference (base) point* | Pick the origin for a move or copy. |
| *Delete source? No/Copy* | Decide whether the original remains after mirroring. |
| *Angle: 0.0° · drag in empty space* | Type a rotation angle or drag around the pivot. |

History lines prefixed with `>` are your input, `✓` marks success and `!` marks an error. If a value is wrong, clear the field and type it again.
