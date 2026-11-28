---
title: Keyboard Shortcuts
description: Complete list of SaraçCAD tool, editing, command-line, file, 3D-view and assembly-guide keyboard shortcuts.
image: /images/3d-assembly.png
---

# Keyboard Shortcuts

SaraçCAD uses AutoCAD-style single-letter tool shortcuts and two-letter chord commands. Chord keys must be pressed within **350 ms**; otherwise the first key's single-letter action runs. Shortcuts do not fire while typing in text fields.

## File and general shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl/⌘ + S` | Cloud-first quick save |
| `Ctrl/⌘ + Shift + S` | Download local `.sarac` file |
| `Ctrl/⌘ + O` | Open a project |
| `Ctrl/⌘ + N` | New project |
| `Ctrl/⌘ + K` | Focus the command line |
| `Ctrl/⌘ + A` | Select all objects |
| `Ctrl/⌘ + C` | Copy the selection |
| `Ctrl/⌘ + V` | Paste at the cursor position |
| `Ctrl/⌘ + Z` | Undo |
| `Ctrl/⌘ + Y` / `Ctrl/⌘ + Shift + Z` | Redo |
| `Ctrl/⌘ + G` | Create a block from the selection |
| `Ctrl/⌘ + Shift + G` | Explode the block |
| `Esc` | Cancel the draft, return to Select, close a dialog |
| `Enter` | Finish the active draw command |

::: tip
`Ctrl/⌘ + S` updates an existing cloud project immediately; if none exists or you are signed out, the relevant dialog opens. See [Cloud Projects](/en/cloud/projects-and-sharing).
:::

## Tool shortcuts

| Tool | Shortcut | Alias / note |
| --- | --- | --- |
| Select | `Esc` or `V` | Cancels the draft and returns to Select |
| Line | `L` | Two-point line |
| Polyline | `P` | Also `PL` |
| Rectangle | `R` | `RE` / `REC` aliases |
| Circle | `C` | Center + radius |
| Arc | `A` | Three-point arc |
| Fillet | `F` | `FI` alias |
| Offset | `O` | `OF` alias |
| Move | `M` | From a reference point |
| Copy | `CO` | Also `Ctrl/⌘ + C` |
| Mirror | `MI` | Symmetric part |
| Trim | `TR` | Remove excess lines |
| Extend | `EX` | Extend to nearest boundary |
| Join | `J` | Merge selected lines into one polyline |
| Rotate | `RO` | Drag or snap the pivot, then type an angle |
| Stitch Hole | `S` | With a selection, applies stitching; otherwise opens the tool |
| Gusset Unroll | `GU` | Creates a vertical/horizontal gusset strip from a curved path |
| Match Stitch Length | `MD` | Creates a stitch matching a reference length and hole count |
| Flip Horizontal (Flip H) | `Shift + H` | Flips a single or multi-selection from the floating selection bar |
| Flip Vertical (Flip V) | `Shift + V` | Flips a single or multi-selection from the floating selection bar |
| Burn | `YK` | Single-key waiting alias `Y` |
| Deboss | `BS` | Single-key waiting alias `B` |
| Spline | `SPL` | `SP` alias |
| Dimension | `D` | Millimetre dimension |
| Hatch | `H` | Glue-area hatching |
| Text | `T` | Inline editor |
| Measure | `DI` | Distance and area query |
| Pan | `PAN` | Navigation tool in the palette |

| Additional keys | Action |
| --- | --- |
| `E` or `Delete` / `Backspace` | Delete selected objects |
| `G` | Toggle the grid |
| `K` | Toggle object snapping |
| Arrow keys | Nudge the selection by one grid step |
| `0–9`, `.`, `,`, `@`, `-` | Route numeric input to the command line during a draw |

::: warning
In chord commands the second key must arrive within `350 ms`. For `TR`, press `T` and `R` quickly; otherwise `T` (Text) runs. With a selection, `S` opens stitch settings; without one it activates the Stitch tool.
:::

## Command line and editing

Focus the command line with `Ctrl/⌘ + K`. It also receives measurements while drawing: after picking a point you can start typing a number, and the digit key focuses the command input automatically.

| Command | Effect |
| --- | --- |
| `GRID 5` | Set grid spacing to 5 mm |
| `BLOCK` / `BLK` | Same block creation as `Ctrl/⌘ + G` |
| `EXPLODE` | Same explode as `Ctrl/⌘ + Shift + G` |
| `DT` | Transfer stitches to the target part |
| `S` (selected group) | Regenerate a stitch group |

For stitch parameters, corner detection and regeneration rules, see [Parametric Stitch](/en/stitching/parametric-stitch).

::: tip
`Alt` bypasses snapping and `Shift` locks dragging to an axis in technical dimensioning. Snap tolerance is about `8 screen pixels`, not a fixed millimetre value.
:::

## 3D scene shortcuts

These shortcuts work only in the **3D Assembly** workspace when no text field has focus.

| Key | Effect |
| --- | --- |
| `X` | Toggle X-Ray inspection mode |
| `1` | `+Y` view |
| `2` | `+Z` view |
| `3` | `+X` view |
| `4` | `-Y` view |
| `5` | Home view (re-fits the scene) |
| `6` | `-X` view |
| `7` | `-Z` view |
| `+` / `=` | Move selected parts one level up |
| `-` / `_` | Move selected parts one level down |
| `Shift` + drag | Axis-locked 3D drag |

See [3D Assembly Scene](/en/3d/assembly-scene) for camera, ViewCube and exploded-view details.

## Assembly guide shortcuts

| Key | Effect |
| --- | --- |
| `V` / `Esc` | Return to Select / Move |
| `#` or `Shift + 3` | Open the step-number tool |

Parts are locked at 1:1 in the guide; tools and BOM layout are described in [Assembly Guide and BOM](/en/3d/guide-and-bom).

::: warning
Shortcuts are disabled while an input, textarea or editable element has focus. While typing in the command line, `Esc` leaves editing mode and returns to Select.
:::
