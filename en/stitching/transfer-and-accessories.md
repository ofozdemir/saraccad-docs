---
title: Stitch Transfer and Assets
description: Transferring stitch holes to parts in SaraçCAD, hole ownership, hole alignment, and placing rivets and magnetic snaps.
image: /images/stitch-settings.png
---

# Stitch Transfer and Assets

When two leather pieces are sewn along a shared edge, the holes must exist on both pieces. SaraçCAD transfer is non-destructive: the source row and source line stay where they are, and holes are added to target blocks as real copies. Every part becomes the owner of its own holes.

## Starting a transfer

Sources are directly selected stitch rows, or all rows attached to a selected source line. If only a block is selected, its stitch rows outside the `reference` layer are used as sources.

1. Draw the stitch line on the upper part and generate the hole row; see [Parametric Stitch Engine](/en/stitching/parametric-stitch). For gusset strips, [Gusset Unroll (GU)](/en/stitching/gusset-unroll) prepares source holes; for equal-length rows use [Match Stitch Length (MD)](/en/stitching/match-stitch-length).
2. Select the hole row or its source line.
3. Add the lower part blocks that should receive the holes to the selection.
4. Run **Transfer Holes to Child Blocks** from the top menu, type `DT`, `TRF` or `TRANSFER` on the command line, or use the **Hole Transfer (Transfer to Child Blocks)** tool. The keyboard chord `D` then `T` also works within 350 ms.
5. The status message reports how many holes went to how many blocks; skipped blocks are listed with reasons.

::: tip
If you select no target block, SaraçCAD automatically targets every block whose cut contour contains the hole centres. A 0.75 mm tolerance is applied to holes on an edge.
:::

## Transfer rules

| Topic | Behaviour |
| --- | --- |
| Source row | Preserved; not deleted, hidden or moved to the reference layer |
| New row layer | `stitch` |
| New row owner | `parentId = target block ID` |
| New row tag | `delik-transferi:<source>:<target>[:pN] · M holes`; `:pN` is the run number for multi-run lines |
| Coordinates | World coordinates are copied exactly; no transformation is applied |
| Parameters | `pitch`, `tip`, `size`, `cornerOptimize` and thread colour/width are preserved |
| Stack level | Target block's `stackLevel` is used |
| Duplicate holes | Deduplicated with a 0.5 mm tolerance; older overlapping holes are removed |
| Closed lines | Contiguous hole runs (`runs`) are preserved; first and last runs of a closed line are merged |
| Locked block | Removed from targets with reason `part locked` |
| Holes outside cut area | Block skipped with reason `holes do not fall in this part's cut area` |
| Previously transferred | Block skipped with reason `holes already transferred to this part` |

The result object returns `created`, `targetBlockIds`, `skippedTargets` and `deduplicatedHoles`. `referenceIds` is empty for backward compatibility; transfer no longer creates an archive record.

::: warning
If the source line is extended and transferred again, the same source/target tag is found and the old row is **overwritten**, not duplicated. Overlapping old holes are removed, so check any holes you want to keep on the target part before transferring.
:::

## Hole ownership and isolation

Owner resolution is ordered: an explicit `parentId` on the stitch row always wins; otherwise the source line's block is used, then the source line's own ID. An explicit `parentId` guarantees that transferred holes belong to the target part, not the old one.

- When a part moves, only the holes it owns translate with it.
- Part templates, assembly-guide pages and STL templates show only holes owned by that part.
- Holes on a shared edge appear on both parts because each part has its own copy; the two copies do not stack at the same point.

## Hole alignment

1. Select the **Hole Source** tool and click the hole you want to align from. The hint reads `Source hole selected · click the target hole`.
2. Click the target hole; the holes align at **0 mm** and the row is marked `aligned`.
3. Manually aligned rows are preserved by automatic regeneration; their coordinates are not reset even if the source line changes.
4. Press `Esc` to cancel; the message is `Hole alignment cancelled`.

## Metal hardware

Hardware templates in the Asset Library create real millimetre CAD entities. Built-in accessory kinds are `rivet`, `magnetic-snap-male` and `magnetic-snap-female`, shown in English as **Rivet**, **Snap · Male** and **Snap · Female**.

| Asset | Kind | Template size | Holes produced |
| --- | --- | --- | --- |
| Rivet (`hw-rivet`) | `rivet` | 8 × 8 mm, brass | Ø3 mm circle |
| Magnetic Snap (Pair) (`hw-magnetic-snap`) | male + female | 32 × 12 mm | Two independent objects 20 mm apart |
| Magnetic Snap · Male (`hw-snap-male`) | stud | 12 × 12 mm, silver | Ø3 mm centre + 2 leg slots |
| Magnetic Snap · Female (`hw-snap-female`) | socket | 12 × 12 mm, silver | Ø3 mm centre + 2 leg slots |

Snap leg slots are 1.2 × 4.2 mm, offset ±3 mm from the centre, and rotate with the accessory's `rotation`. The two halves of the pair template are separate entities: select, rotate, move and mount them independently.

::: warning
There is no separate `accessoryKind` for a buckle or D-ring. Represent that hardware by drawing its own contour on the `cut` layer or importing a vector/image, and add its holes as circles on `cut`. Built-in automatic hole generation applies only to rivets and snaps.
:::

## Placing and mounting hardware

1. In the right panel, open **Asset Library** > **Metal Hardware** and place a Rivet, snap pair or a single snap half on the canvas.
2. Select the accessory. The properties panel shows **METAL HARDWARE** with kind, mounted parts, facing, metal and diameter.
3. Add the leather parts to mount to the selection and click **Mount to Selected Parts ({count} Parts)**. A warning appears if the accessory is not selected too.
4. Automatic placement attaches the accessory to the part with the highest `stackLevel` at that point. Piercing several layers requires manual mounting.
5. `front` / `back` facing controls which side shows the cap; the washer and legs sit on the opposite face.
6. Metal palettes: Brass (`brass`), Anthracite (`anthracite`), Gold (`gold`), Silver (`silver`), Matte Black (`matte-black`). Diameters: 6, 8, 10, 12, 14 and 18 mm.
7. Click `×` on a part label to release one connection, or **Release All Mounts** to release all of them.

| Field | Default / options |
| --- | --- |
| `facing` | `front` or `back` |
| `metalPreset` | `brass` (rivet template), `silver` (snap template) |
| `diameter` | 8 mm (rivet) / 12 mm (snap) in templates; 6–18 mm in the panel |
| `rotation` | Radians; edited in degrees in the panel |
| `cutsHole` | On in template objects; pierces mounted parts in 3D |

When mounted parts move, the accessory receives the same translation. Accessories marked `manualMount` are not reattached by automatic syncing; a link is dropped only when the mounted part is deleted or the accessory moves outside all mounted parts.

## Production checklist

1. Verify that the source stitch row is on the correct part and on the `stitch` layer.
2. Run the transfer and read the reasons for any skipped blocks.
3. In the 3D view, confirm that shared-edge holes coincide and exist on both parts.
4. Verify that accessory holes pierce mounted parts through `cutsHole`.
5. Check part-specific hole isolation in the 1:1 PDF, laser DXF and STL outputs.

::: tip
To copy the same holes to a third part, select the source row and add the new target block. Because transfer is non-destructive, multiple targets can be added safely.
:::
