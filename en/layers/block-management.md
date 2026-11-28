---
title: Block and Part Management
description: Creating blocks in SaraçCAD, editing members, setting thickness/stack level/grain side, and part-specific hole ownership.
image: /images/layer-manager.png
---

# Block and Part Management

A block binds independent CAD objects into a single movable part. Members remain separate entities in `entities`; `parentId` and the block's `memberIds` list define the group behaviour. When you select and move a block, all members translate together and stitch holes travel with the part that owns them.

## Block properties

With a block selected, these fields appear on the **Properties** tab of the right panel.

| Field | Default | Description |
| --- | --- | --- |
| Block name | `Part 1`, `Part 2`… | Next unique name is generated automatically; editable in the panel |
| Leather thickness | `1.2 mm` | Extrusion thickness in 3D assembly; UI range 0.1–50 mm |
| Leather colour | `#a9633a` (default leather) | Part-specific 3D appearance colour |
| This object cuts a hole (`cutsHole`) | off | When on, the object punches holes in the leather parts that contain it instead of being cut as a part |
| Grain side (`grainSide`) | `top` | `top` means grain up, `bottom` means grain down; also affects burn/deboss faces |
| Stack level (`stackLevel`) | `0` | Vertical 3D stack order; parts on the same level share a base |
| Member count | — | Number of entity IDs attached to the block |

The block origin is the centre of the world-coordinate bounding box of its members. `color`, `burnIntensity` and `debossDepth` define the part-specific surface appearance.

## Creating and editing blocks

1. Draw the closed part contour on the `cut` layer. Add the stitch line and any helper lines if needed.
2. Select the objects to include in the block. Selecting a nested block expands to its root; locked objects are excluded.
3. Press **Ctrl+G** (macOS: ⌘+G), type `BLOCK` or `BLK` on the command line, or click **Create block from selected objects (Ctrl+G)** in the right panel.
4. Confirm the block name and thickness. The default thickness is 1.2 mm; the top message reports the member count and thickness.
5. Stitch rows attached to the selected source lines that do not yet belong to a block are added to the new block.
6. Edit the name, thickness, colour, `cutsHole`, grain side and stack level in the properties panel. Changes are collected into one undo step.

::: tip
The `BLOCK` command is the safest way to create a part quickly without mouse selection. It calls the same store function as `Ctrl+G`.
:::

### Selection, moving and copying

- Clicking a single member still expands the selection to the root block; the group behaves as one object.
- Move (`M`), copy (`CO` / `Ctrl+C`), mirror (`MI`) and rotate (`RO`) operate on root objects. Alignment and distribution use the combined bounding box of blocks.
- When a block is copied, all IDs, `parentId`, `memberIds`, `sourceId` and accessory `mountedPartIds` links are regenerated; the copy does not remain attached to the original part.
- `Shift+H` flips objects horizontally and `Shift+V` vertically. **Flip Leather Face** toggles `grainSide` between `top` and `bottom`.

### Exploding a block

1. Select the block or a block member you want to explode.
2. Press **Ctrl+Shift+G** (⌘+⇧+G) or use **Explode (Ctrl+Shift+G)**. `EXPLODE` also works on the command line.
3. The block is removed, members lose their `parentId` links and become free objects.
4. If an independent rectangle or polyline is selected directly, it is split into its own segments. When a block is exploded, its members are left intact.

::: warning
Locked blocks and objects on locked layers cannot be exploded. If a stitch row's owner is different — for example, it was transferred to another part — those holes do not appear to belong to the old block and do not move with it.
:::

## Stack level, grain side and hole ownership

In 3D assembly, a larger `stackLevel` places a part closer to the top. Parts on the same level share a base; the next level sits above the thickest material on the previous level. Half levels such as `2.5` are preserved and rounded during bulk operations to avoid cumulative drift.

| Action | Shortcut / command | Result |
| --- | --- | --- |
| Move up one level | `+` or `=` (3D workspace) | Selected parts' `stackLevel` increases by 1 |
| Move down one level | `-` or `_` (3D workspace) | Selected parts' `stackLevel` decreases by 1 |
| Flip leather face | **Flip Leather Face** button | `top` ↔ `bottom`; the message reports the new side |
| Flip horizontally/vertically | `Shift+H` / `Shift+V` | Selected object geometry is flipped |

Hole ownership is tracked through the explicit `parentId`. A stitch row's owner comes first from its own `parentId`; if that cannot be resolved, the source line or the source line's block is used. As a result:

- Each part template and assembly-guide page shows only holes owned by that part.
- Holes on a shared edge, including holes transferred to a neighbour, do not appear on the old part.
- When a part moves, only its own holes translate with it.

For detailed transfer rules, see [Stitch Transfer and Assets](/en/stitching/transfer-and-accessories).

## Preparing a part for production

1. Verify that the contour is closed on the `cut` layer.
2. Set block thickness to the real leather thickness (for example 1.2 mm or 1.5 mm).
3. Check grain side and stack level in the 3D view; use `+`/`-` to change the level if needed.
4. Select stitch rows and adjust pitch and tip on the [Stitch tab](/en/stitching/parametric-stitch).
5. Verify part-specific hole isolation in the 1:1 PDF, laser DXF or STL output.

::: tip
Patterns generated by the [Parametric Pattern Wizard](/en/stitching/wizard) already set block names, stack order and grain sides. You still need to match thicknesses to your own leather.
:::
