---
title: 3D Assembly Scene
description: Inspect leather thickness, stack order, stitch holes, textures, X-Ray mode and the exploded view in SaraçCAD's 3D assembly scene.
image: /images/3d-assembly.png
---

# 3D Assembly Scene

The 3D assembly scene extrudes the closed cut contours you drew on the 2D canvas using real leather thickness, shows stitch groups as holes and thread, and makes the block stack order visible. The geometry is the same millimetre data as the 2D workspace; rotating the scene or dragging a part never changes scale (`1 mm = 1 mm`).

<VideoTutorial videoId="" title="Inspecting layers and stitches in the 3D assembly scene" />

## Opening and preparing the scene

1. Draw at least one **closed** contour on the 2D canvas and create a block with `Ctrl/⌘ + G`. Open lines do not produce a 3D part.
2. In the right panel, set the block's **Leather thickness**, **Leather color**, **Stack level** and **Grain side** to match the real material.
3. Switch to the **3D Assembly** tab in the top toolbar. The card in the upper-left shows the part, hole, cutout and total-thickness counts as the scene loads.
4. Make sure stitch groups are on the `stitch` layer; their holes really pierce the 3D geometry and thread is drawn on the front and back faces.
5. Press `Esc` to return to the select tool and click a part to select it.

| 2D data | 3D scene equivalent |
| --- | --- |
| Closed `cut` contour + block thickness | Extruded leather part |
| `stackLevel` | Layer base height / stack order |
| Stitch group (`stitch`) | Holes plus waxed-thread appearance |
| `cutsHole` objects | Cutouts in the containing part |
| Laser engrave / deboss | Dark engraving on the top face |
| Reference props and accessories | Fixed-scale helpers / hardware |

::: tip
If the scene is empty, check that the contour is closed and on the `cut` layer. Block thickness ranges from `0.1–50 mm`; the default is `1.2 mm`.
:::

::: warning
Dragging in 3D writes back to the 2D coordinates. When you grab a part by an edge, its contour and **only its own** stitch holes move; holes transferred to another part stay in place.
:::

## Camera, ViewCube and keyboard views

Dragging in empty space orbits the camera; the wheel zooms. The ViewCube in the upper-right selects named directions, and the **Home** button restores the default camera and fits the scene. Keys `1`–`7` tween the camera; `5` is the home view.

| Key | Camera direction |
| --- | --- |
| `1` | `+Y` top view |
| `2` | `+Z` |
| `3` | `+X` |
| `4` | `-Y` bottom view |
| `5` | Home / default view (re-fits the scene) |
| `6` | `-X` |
| `7` | `-Z` |

1. Orbit with the ViewCube or press `3` for a side view.
2. Press `5` to return home and see how layers stack.
3. Use the camera to inspect the model; verify measurements on the 2D canvas.

::: tip
`X` toggles X-Ray mode. It only works in the **3D Assembly** workspace when no text field has focus.
:::

## Exploded view, X-Ray and stack heights

The helper strip at the upper-left offers **Horizontal / Display Stand** stance, **Exploded assembly view**, **X-Ray Mode**, **Show stack base heights** and **Download PNG render**.

1. Toggle **Exploded view** to separate parts by stack level and check assembly order or overlaps.
2. Press the **X-Ray** button or `X`. PBR surfaces are replaced by translucent contours and highlighted holes; alignment status is colour-coded.
3. Use the **mm / oz** button to show each stack's base height in millimetres (or the current UI unit).
4. Use **Display Stand** for a vertical presentation and **Horizontal** for the normal working plane.

![Exploded assembly view](/images/exploded-view.png)

| View | What it checks |
| --- | --- |
| Exploded | Stack order, overlapping parts, hole correspondence |
| X-Ray | Contour boundaries, hole mouths and alignment |
| Stack heights | Base millimetre value of each `stackLevel` |
| Display Stand | Vertical presentation / composition |

::: warning
X-Ray is an inspection view and does not edit geometry. Differently coloured holes may indicate misalignment; realign them using the rules in [Stitch Transfer and Accessories](/en/stitching/transfer-and-accessories).
:::

## Textures, thread and stack order

The scene uses six procedural leather textures: `natural` (veg-tan), `crazyhorse`, `nappa`, `suede`, `floater` and `croc`. Texture repetition follows millimetre scale — for example, `natural` uses roughly a 22.7 mm tile and `croc` roughly 55.5 mm. Thread uses a waxed linen/polyester look with `roughness = 0.78`, `metalness = 0` and `clearcoat = 0`.

1. Select a part and change its leather color/texture in the right panel.
2. Select a stitch group and set thread color and thickness; defaults are ecru `#F4EFE6` and `0.5 mm`.
3. Change stack order with the **▲ / ▼** control next to the part or `+` / `=` (up) and `-` / `_` (down).
4. Flip grain side with the **Flip Leather Face** command (`top` ↔ `bottom`).

| Shortcut | Effect |
| --- | --- |
| `+` / `=` | Move selected parts one level up |
| `-` / `_` | Move selected parts one level down |
| `Shift` + drag | Axis-locked 3D drag |
| `Shift+H` / `Shift+V` | Flip selected objects horizontally / vertically |

::: tip
Edge handles snap to parallel edges with roughly `4.5 mm` tolerance. Dragging a part by its edge applies the same translation to the 2D geometry.
:::

## PNG render and production output

1. Set the camera to the angle you want and click **PNG Render** (camera icon). PNG render is available to members: **1600 × 900 · 72–96 DPI / 1x** on Free, **2560 × 1440 · 300 DPI / 3x (2K)** on Pro and **3840 × 2160 · 300 DPI / 4x (4K)** on Pro Max. It is disabled for guests, who are taken to the plans dialog.
2. To add a picture to the assembly guide, follow **Add 3D Assembly View** in [Assembly Guide and BOM](/en/3d/guide-and-bom); the guide snapshot is compressed to `1280 × 800` JPEG.
3. Produce outputs with [True 1:1 PDF](/en/export/pdf-1to1), [Laser DXF](/en/export/dxf-laser) or [3D Printer STL](/en/export/stl-3dprint).
4. For part definitions and hole ownership, see [Block Management](/en/layers/block-management).

::: warning
A PNG render is a visual output only; it is not a cutting or print scale reference. Always verify print scale with the L-ruler in the PDF.
:::
