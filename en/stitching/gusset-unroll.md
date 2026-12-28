---
title: Gusset Unroll (GU)
description: "SaraçCAD Gusset Unroll (GU): create horizontal/vertical gusset strips from arc length, bend notches, stitch margin and matching hole counts."
image: /images/stitching.png
---

# Gusset Unroll (GU)

**Gusset Unroll** flattens the true arc length of a curve or chain into a straight strip. SaraçCAD writes the strip as one closed polyline on the cut layer, adds fold notches at bend points and, when requested, parallel stitch rails and holes along the long edges.

## Opening the tool

| Method | Use |
| --- | --- |
| Shortcut | Type `GU`, or press `G` and then `U` in the single-key chord |
| Command line | `GU`, `GUSSET`, `KÖRÜK` or `KORUK`, then Space/Enter |

The current selection becomes the source automatically. Without a selection, click an arc, stitch line or cut edge; chains are followed with a `0.05 mm` endpoint tolerance. If the source has an attached stitch group, its hole count is reused. Locked entities cannot be used as a source.

## Parameters

The parameter panel sits below the top ruler so the ruler remains visible.

| Field | Short | Range / default | Description |
| --- | --- | --- | --- |
| Gusset width | `GEN` / `WID` | 5–2000 mm, default **40 mm** | Strip width in both orientations. |
| Stitch margin / edge offset | `PAY` / `MRG` | 0.2–100 mm, default **3 mm** | Inset of each rail from the edge; `0` means no rails/holes. |
| Orientation | — | **Vertical Strip** (default) / **Horizontal Strip** | Whether length runs along X or Y. |
| Bend notches | — | on (default) | Adds crease marks at arc ends and sharp corners. |

On the command line, `40` sets the width and `40,3` sets width plus margin. With imperial units the fields show inches and entered inches are converted to millimetres internally.

## Orientation and geometry

| Mode | X axis | Y axis | Long edges | Hole angle |
| --- | --- | --- | --- | --- |
| **Horizontal Strip** | Total arc length `L` | Gusset width | Top and bottom | `0°` |
| **Vertical Strip** (default) | Gusset width | Total arc length `L` | Left and right | `90°` |

Notches and parallel stitch rails are always placed on the **long edges**: top/bottom in horizontal mode, left/right in vertical mode. The strip starts at `(0,0)` along the relevant axis; a second click or `Enter` places it at the cursor. The preview uses the same settings.

## Hole count

1. If the source has an attached, unlocked stitch group, use **that group's hole count `N`**.
2. For a plain cut/curve with no stitch and `stitchMargin > 0`, generate both rails using the active `defaultPitch`:

   `N = max(2, round(L / max(0.5, pitch)) + 1)`

   The default `pitch` is `3.85 mm`. Holes are spaced `L / (N - 1)` so both ends are covered.
3. With `pay = 0`, only the cut strip and notches are produced; no rails or holes.

`GU` resets its transient selection/placement state on every activation and every completion; an earlier source or hole count never leaks into the next run. Choosing a new source on a second run recomputes `N`.

## Bend notches

Path analysis finds arc starts/ends and turns greater than `22°`. Each mark creates two crease lines of length `clamp(width × 0.12, 1.5, 5) mm`. The strip body lives on the `cut` layer, rails on `reference`, and notches on `crease`.

## Output and undo

All entities are committed in one undo step and the first one is selected. The status bar reports `N objects created as gusset unroll · L mm`. Stitch styles (tip, hole size, thread colour) come from the current defaults at generation time.

Related: [Parametric Stitch](/en/stitching/parametric-stitch) · [Match Stitch Length (MD)](/en/stitching/match-stitch-length) · [Transfer & Accessories](/en/stitching/transfer-and-accessories)
