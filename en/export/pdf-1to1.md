---
title: True 1:1 Scale PDF
description: "Exporting a true 1:1 PDF from SaraçCAD: page sizes, 20 mm page overlap, L-ruler scale check, grayscale and print settings."
image: /images/export-dialog.png
---

# True 1:1 Scale PDF

The PDF output transfers millimetre geometry to paper at `1 mm = 1 mm`. When the drawing does not fit one page, SaraçCAD tiles pages with **20 mm overlap** and marks join points. Scale is verified with the **L-ruler** in the bottom-right margin of every page.

<VideoTutorial videoId="" title="Creating and checking a true 1:1 scale PDF" />

## Creating the PDF

1. Finish the drawing and save with `Ctrl/⌘ + S`.
2. Open **Export → PDF 1:1** from the top menu.
3. Choose a **PAPER SIZE**. Guests get `A4`, the Free plan gets `A4` and `A3`, and Pro or higher unlocks every size.
4. Choose **Landscape** or **Portrait** in **ORIENTATION**. The dialog previews the estimated page count.
5. Set the options you need and click **Create PDF File**.

| Paper | Size (mm) |
| --- | --- |
| A4 | `210 × 297` |
| A3 | `297 × 420` |
| A2 | `420 × 594` |
| A1 | `594 × 841` |
| A0 | `841 × 1189` |
| US Letter | `215.9 × 279.4` |
| Tabloid / Ledger | `279.4 × 431.8` |

::: tip
Sizes beyond A4/A3 and watermark-free PDFs are Pro/Pro Max features. Guest PDFs carry `MISAFIR ERİŞİMİ · SARACCAD`; Free PDFs carry `ÜCRETSİZ PLAN · SARACCAD`. Pro and Pro Max automatically print the brand name and logo from profile settings in the header/footer.
:::

## Page layout and options

| Option | Effect |
| --- | --- |
| **Distribute parts** | Takes closed cut contours with stitch holes and fold lines and lays them out in a grid without overlapping. Off keeps the original arrangement. |
| **Cut line only** | Removes stitch, fold and reference layers from the output. |
| **Include reference layer** | Off by default: reference-layer lines and dimensions stay out of PDF, SVG and DXF output. When checked, reference guides such as card or banknote templates and dimension entities are added to the files; the 1:1 scale is preserved. |
| **PDF header (single line)** | Adds `SaraçCAD | project name | Scale 1:1 | Page n/n`. The L-ruler stays independent. |
| **Grayscale / black and white** | Converts layer colors to gray tones for clean, economical printing. |

In multi-page output, adjacent pages overlap by `20 mm`. When assembling, cut the shared contour in the overlap only once; the marked join points show page alignment.

::: warning
Do not print the PDF with **Fit to page**. In the print dialog choose **Actual size**, **100%** or **No scaling**; otherwise the pattern shrinks and stitch holes shift.
:::

## Verifying scale with the L-ruler

The L-ruler sits in the bottom-right margin; its arms approach the corner from the left and above, with ticks pointing into the page.

1. Open the PDF and set print scale to **100% / Actual size**.
2. Measure the ruler's horizontal arm: `50 mm` in metric, with `10 mm` intervals.
3. In the imperial UI the same ruler is `2"` long with `0.5"` intervals.
4. If it does not measure `50 mm` (or `2"`), fix the print setting and print again; do not rescale the PDF file.

![PDF export dialog](/images/export-dialog.png)

::: tip
Every page has an L-ruler. When joining a multi-page pattern, measure every page you use, not just the first.
:::

## Comparison with other outputs

| Output | Units / scale | Use |
| --- | --- | --- |
| PDF | `1 mm = 1 mm`, page L-ruler | Printed template / hand cutting |
| [Laser DXF](/en/export/dxf-laser) | `$INSUNITS = 4` (mm) or `1` (inch) | Laser / CNC cutting |
| [3D Printer STL](/en/export/stl-3dprint) | mm, Z-up, base at `z=0` | Printed template / hole test |
| [Assembly Guide](/en/3d/guide-and-bom) | A4 / Letter, parts at 1:1 | Step-by-step assembly and BOM |

::: warning
Images are exported to SVG/PDF at their real position and millimetre size. DXF cannot hold raster images, so images are not exported to DXF; images on the reference layer are excluded from production output.
:::
