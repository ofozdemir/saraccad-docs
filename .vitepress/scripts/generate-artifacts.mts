import { existsSync } from 'node:fs'
import { copyFile, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

interface BuildSiteConfig {
  outDir: string
  srcDir: string
  pages: string[]
  logger?: { info?: (message: string) => void }
}

interface ArtifactOptions {
  siteUrl: string
  docsUrl: string
}

interface DocPage {
  file: string
  route: string
  lang: 'tr' | 'en'
  title: string
  description: string
  image: string
  modified: string
  markdown: string
  headings: string[]
}

const ORDER = [
  'index.md',
  'getting-started/what-is-saraccad.md',
  'getting-started/interface-tour.md',
  'getting-started/first-project.md',
  'drawing/basics.md',
  'drawing/precision-and-snaps.md',
  'drawing/editing.md',
  'layers/layer-system.md',
  'layers/block-management.md',
  'stitching/parametric-stitch.md',
  'stitching/gusset-unroll.md',
  'stitching/match-stitch-length.md',
  'stitching/transfer-and-accessories.md',
  'stitching/wizard.md',
  '3d/assembly-scene.md',
  '3d/guide-and-bom.md',
  'export/pdf-1to1.md',
  'export/dxf-laser.md',
  'export/stl-3dprint.md',
  'export/import-formats.md',
  'cloud/pricing-and-plans.md',
  'cloud/mcp.md',
  'cloud/projects-and-sharing.md',
  'cloud/shortcuts.md',
  'cloud/faq.md',
]

const TOOL_INDEX = [
  ['Select / Seç', 'Esc'], ['Line / Doğru', 'L'], ['Polyline / Çoklu Çizgi', 'P'],
  ['Rectangle / Dikdörtgen', 'R'], ['Circle / Daire', 'C'], ['Arc / Yay', 'A'],
  ['Spline', 'SPL'], ['Dimension / Ölçü', 'D'], ['Hatch / Tarama', 'H'],
  ['Text / Yazı', 'T'], ['Measure / Ölç', 'DI'], ['Pan / Kaydır', 'PAN'],
  ['Fillet / Köşe Yuvarla', 'F'], ['Offset / Ötele', 'O'], ['Move / Taşı', 'M'],
  ['Copy / Kopyala', 'CO'], ['Mirror / Ayna', 'MI'], ['Trim / Kes', 'TR'],
  ['Extend / Uzat', 'EX'], ['Join / Birleştir', 'J'], ['Rotate / Döndür', 'RO'],
  ['Stitch / Dikiş Deliği', 'S'], ['Gusset Unroll / Körük Açılımı', 'GU'],
  ['Match Stitch / Denk Dikiş', 'MD'], ['Burn / Yak', 'YK'], ['Deboss / Baskı', 'BS'],
  ['Grid / Izgara', 'G'], ['Snap', 'K'], ['Flip H / Yatay Çevir', 'Shift+H'],
  ['Flip V / Dikey Çevir', 'Shift+V'],
] as const

const stripQuotes = (value: string) => value.trim().replace(/^['"]|['"]$/g, '')
const stripMarkdown = (value: string) => value
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[`*_~]/g, '')
  .trim()

function frontmatter(markdown: string, key: string): string {
  const match = markdown.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
  return match ? stripQuotes(match[1]) : ''
}

function routeFromFile(file: string): { route: string; lang: 'tr' | 'en' } {
  const normalized = file.replace(/\\/g, '/').replace(/\.md$/, '')
  if (normalized === 'index') return { route: '/', lang: 'tr' }
  if (normalized === 'en/index') return { route: '/en/', lang: 'en' }
  if (normalized.startsWith('en/')) return { route: `/en/${normalized.slice(3)}`, lang: 'en' }
  return { route: `/${normalized}`, lang: 'tr' }
}

export function urlFor(route: string, docsUrl: string): string {
  const withoutQuery = route.split(/[?#]/, 1)[0] ?? ''
  const segments = withoutQuery
    .split('/')
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0)
  while (segments[0] === 'docs') segments.shift()
  // Canonical Turkish docs have no locale prefix; drop duplicated or explicit
  // `tr` prefixes, and collapse repeated `en` prefixes.
  while (segments[0] === 'en' && segments[1] === 'en') segments.shift()
  while (segments[0] === 'tr' && segments[1] === 'tr') segments.shift()
  if (segments[0] === 'tr') segments.shift()
  if (segments[0] === 'en' && segments[1] === 'docs') segments.splice(1, 1)
  const clean = segments.join('/')
  const url = new URL(clean, docsUrl)
  url.search = ''
  url.hash = ''
  return url.toString().replace(/\/+$/, '')
}

function alternateRoutes(route: string): { tr: string; en: string } {
  if (route === '/') return { tr: '/', en: '/en/' }
  if (route === '/en/') return { tr: '/', en: '/en/' }
  if (route.startsWith('/en/')) return { tr: route.replace(/^\/en/, '') || '/', en: route }
  return { tr: route, en: `/en${route}` }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char] ?? char)
}

function escapeXml(value: string): string {
  return escapeHtml(value)
}

function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')
}

async function collectPages(site: BuildSiteConfig): Promise<DocPage[]> {
  const pages: DocPage[] = []
  for (const file of site.pages.filter((item) => item.endsWith('.md') && !/(^|\/)README\.md$/.test(item))) {
    const source = path.join(site.srcDir, file)
    const markdown = await readFile(source, 'utf8')
    const { route, lang } = routeFromFile(file)
    const info = await stat(source)
    const title = frontmatter(markdown, 'title')
      || stripMarkdown((markdown.match(/^#\s+(.+)$/m)?.[1] ?? route))
    const description = frontmatter(markdown, 'description')
      || stripMarkdown(markdown.split('\n').find((line) => line.trim() && !line.startsWith('#') && !line.startsWith('---')) ?? '')
    const image = frontmatter(markdown, 'image') || '/images/editor-2d.png'
    const headings = [...markdown.matchAll(/^##\s+(.+)$/gm)]
      .map((match) => stripMarkdown(match[1]))
      .filter((heading) => !/^(see also|ayrıca bakınız|kaynaklar|sources)$/i.test(heading))
      .slice(0, 12)
    pages.push({
      file, route, lang, title, description, image,
      modified: info.mtime.toISOString().slice(0, 10),
      markdown, headings,
    })
  }
  const rank = (page: DocPage) => {
    const base = page.lang === 'en' ? `en/${page.file.replace(/^en\//, '')}` : page.file
    const index = ORDER.indexOf(base)
    return index === -1 ? ORDER.length : index
  }
  return pages.sort((a, b) => rank(a) - rank(b) || a.route.localeCompare(b.route))
}

function htmlForRoute(outDir: string, route: string): string | null {
  const relative = route.replace(/^\/+|\/+$/g, '')
  const candidates = relative ? [path.join(outDir, relative, 'index.html'), path.join(outDir, `${relative}.html`)] : [path.join(outDir, 'index.html')]
  return candidates.find((candidate) => existsSync(candidate)) ?? null
}

export async function injectPageMetadata(page: DocPage, site: BuildSiteConfig, options: ArtifactOptions): Promise<void> {
  const target = htmlForRoute(site.outDir, page.route)
  if (!target) return
  let html = await readFile(target, 'utf8')
  const canonical = urlFor(page.route, options.docsUrl)
  const alternates = alternateRoutes(page.route)
  const imageUrl = new URL(page.image.replace(/^\//, ''), options.docsUrl).toString()
  const language = page.lang === 'tr' ? 'tr-TR' : 'en-US'
  const steps = page.headings.length
    ? page.headings.map((name, index) => ({ '@type': 'HowToStep', position: index + 1, name }))
    : [{ '@type': 'HowToStep', position: 1, name: page.lang === 'tr' ? 'Rehberi açın' : 'Open the guide' }]
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@id': `${canonical}#techarticle`,
      headline: page.title,
      description: page.description,
      image: imageUrl,
      dateModified: page.modified,
      inLanguage: language,
      author: { '@type': 'Organization', name: 'SaraçCAD', url: options.siteUrl },
      publisher: { '@type': 'Organization', name: 'SaraçCAD', url: options.siteUrl },
      mainEntityOfPage: canonical,
      proficiencyLevel: 'Beginner to Advanced',
      dependencies: 'SaraçCAD',
      about: ['CAD', 'Leathercraft', 'Pattern Making', 'Laser Cutting', '3D Assembly'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      '@id': `${canonical}#howto`,
      name: page.title,
      description: page.description,
      image: imageUrl,
      totalTime: 'PT5M',
      step: steps,
    },
  ]
  const head = [
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" hreflang="tr" href="${escapeHtml(urlFor(alternates.tr, options.docsUrl))}">`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(urlFor(alternates.en, options.docsUrl))}">`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(urlFor(alternates.tr, options.docsUrl))}">`,
    `<meta property="og:locale" content="${language}">`,
    `<meta property="og:title" content="${escapeHtml(page.title)}">`,
    `<meta property="og:description" content="${escapeHtml(page.description)}">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}">`,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}">`,
    `<script type="application/ld+json">${jsonLd(schema)}</script>`,
  ].join('\n')
  html = html.replace(/<link rel="canonical"[^>]*>/g, '')
    .replace(/<link rel="alternate" hreflang="(?:tr|en|x-default)"[^>]*>/g, '')
    .replace(/<meta (?:property="og:(?:locale|title|description|url|image)"|name="twitter:(?:title|description|image)")[^>]*>/g, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace('</head>', `${head}\n  </head>`)
  await writeFile(target, html)
}

function llmsIndex(pages: DocPage[], options: ArtifactOptions): string {
  const pathMap = new Map(pages.map((page) => [page.route, page]))
  const line = (route: string) => {
    const page = pathMap.get(route)
    if (!page) return ''
    return `- [${page.title}](${urlFor(route, options.docsUrl)}): ${page.description}`
  }
  const trRoutes = ORDER.map((file) => routeFromFile(file).route)
  const enRoutes = ORDER.map((file) => routeFromFile(`en/${file}`).route)
  const toolRows = TOOL_INDEX.map(([name, key]) => `  - ${name}: \`${key}\``).join('\n')
  return `# SaraçCAD\n\n> SaraçCAD is a browser-based precision leather-pattern CAD with parametric stitching, leather production unroll tools, 1:1 PDF, member STL, Pro/Pro Max laser DXF, Free 1600 × 900 · 72–96 DPI / 1x (members only; guests disabled) / Pro 2K / Pro Max 4K PNG, 3D assembly and BOM guide output.\n> Official docs: ${options.docsUrl.replace(/\/$/, '')}\n> Language: Turkish (root) and English (/en/).\n> Plans: Free $0/month, Pro $9/month, Pro Max $19/month (includes Priority Feature Requests with direct roadmap priority); Admin is a backend role and is not a public plan.\n\n## Core capabilities\n\n- 2D drawing and editing with millimetre precision, snapping, quadrant-aware numeric entry, direct distance entry from the cursor direction, draggable/2D-snapped rotate pivot, edge and corner mirror, Shift+H / Shift+V flips, adaptive join and arc-trimmed offset, and command line.\n- Layer system: cut, stitch, glue zone, crease/fold, laser engrave, reference/dimension, plus 5–100% reference-image opacity and per-image lock protection.\n- Parametric stitching: pitch, hole types, corner optimisation, arc-length distribution and multi-part transfer.\n- Leather production: Gusset Unroll (GU) builds horizontal or vertical strips from arc length with bend notches, a 3 mm default stitch margin and matching hole counts; Match Stitch Length (MD) reproduces a target length and hole count on a new line or curve.\n- Blocks with thickness, grain direction, stack level and per-part hole isolation.\n- 3D assembly with leather textures, waxed thread, X-Ray, exploded view, member PNG render (Free 1600 × 900 · 72–96 DPI / 1x, guests disabled; Pro 2560 × 1440 · 300 DPI / 3x (2K); Pro Max 3840 × 2160 · 300 DPI / 4x (4K)), and an assembly-guide BOM that counts hardware by type, size and finish in the PDF output.\n- Outputs: true 1:1 PDF (guest A4 watermarked, Free A4/A3 watermarked, Pro/Pro Max all sizes watermark-free with user logo and brand name), Pro/Pro Max DXF with a 50 × 50 mm calibration square and $INSUNITS = 4 (mm), member STL with a SaraçCAD stamp (unstamped and user-branded on Pro/Pro Max), .sarac local projects, .lcc and .dxf import.\n- Cloud quotas: Free 1 private + 10 public, Pro 50 private + unlimited public ($9/month), Pro Max unlimited private and public ($19/month); Pro Max also includes Priority Feature Requests with direct roadmap priority; read-only / edit share links are available on all member plans.\n\n## Tool and shortcut index\n\n${toolRows}\n\n## Turkish documentation\n\n${trRoutes.map(line).filter(Boolean).join('\n')}\n\n## English documentation\n\n${enRoutes.map(line).filter(Boolean).join('\n')}\n\n## Machine-readable full text\n\n- [llms-full.txt (all pages, TR + EN)](${new URL('llms-full.txt', options.docsUrl)})\n- [sitemap.xml](${new URL('sitemap.xml', options.docsUrl)})\n- [YouTube channel](https://www.youtube.com/@SaracCAD)\n`
}

/**
 * llms-full.txt is served from the site root, so source-relative Markdown links
 * (`../drawing/basics.md`, `/cloud/mcp`, `/images/wizard.png`) would point at
 * non-existent root URLs. Rewrite every internal link to its canonical
 * `https://www.saraccad.com/docs/...` URL before embedding the page.
 */
function absoluteDocsLinks(markdown: string, pageUrl: string, options: ArtifactOptions): string {
  return markdown.replace(/\]\(([^)\s]+)([^)]*)\)/g, (match, target: string, suffix: string) => {
    if (/^(https?:|mailto:|tel:|#)/i.test(target)) return match
    let resolved: string
    try {
      if (target === '/docs' || target.startsWith('/docs/')) {
        resolved = new URL(target.replace(/^\/+/, ''), `${options.siteUrl}/`).toString()
      } else if (target.startsWith('/')) {
        resolved = new URL(target.replace(/^\/+/, ''), options.docsUrl).toString()
      } else {
        resolved = new URL(target, pageUrl).toString()
      }
    } catch {
      return match
    }
    resolved = resolved.replace(/\.md(?=$|[#?])/, '')
    return `](${resolved}${suffix})`
  })
}

function llmsFull(pages: DocPage[], options: ArtifactOptions): string {
  const sections = pages.map((page) => {
    const clean = absoluteDocsLinks(
      page.markdown.replace(/^---[\s\S]*?---\s*/, ''),
      urlFor(page.route, options.docsUrl),
      options,
    )
    return `\n\n---\n\n# ${page.title} (${page.lang === 'tr' ? 'Türkçe' : 'English'})\n\nSource: ${urlFor(page.route, options.docsUrl)}\n\n${clean.trim()}`
  })
  return `# SaraçCAD — complete documentation corpus (TR + EN)\n\nGenerated for ChatGPT, Claude, Cursor, Perplexity and other LLM agents. Canonical site: ${options.siteUrl}\n${sections.join('\n')}\n`
}

export function sitemap(pages: DocPage[], options: ArtifactOptions): string {
  const entries = pages.map((page) => {
    const canonical = urlFor(page.route, options.docsUrl)
    const alternates = alternateRoutes(page.route)
    return `  <url>\n    <loc>${escapeXml(canonical)}</loc>\n    <lastmod>${page.modified}</lastmod>\n    <xhtml:link rel="alternate" hreflang="tr" href="${escapeXml(urlFor(alternates.tr, options.docsUrl))}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(urlFor(alternates.en, options.docsUrl))}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(urlFor(alternates.tr, options.docsUrl))}"/>\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`
}

async function countImages(outDir: string): Promise<number> {
  const dir = path.join(outDir, 'images')
  try {
    const files = await readdir(dir)
    return files.filter((file) => /\.(png|jpe?g|webp|svg)$/i.test(file)).length
  } catch {
    return 0
  }
}

// VitePress emits page.html, but canonical links use /page. Emitting
// page/index.html as well lets the host serve both spellings of the URL from
// the same page.
async function createDirectoryIndexes(outDir: string): Promise<number> {
  const copies: Array<[string, string]> = []

  async function walk(dir: string): Promise<void> {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'assets' || entry.name === 'images') continue
      const source = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        await walk(source)
      } else if (entry.isFile() && entry.name.endsWith('.html')
        && entry.name !== 'index.html' && entry.name !== '404.html') {
        copies.push([source, path.join(dir, path.basename(entry.name, '.html'), 'index.html')])
      }
    }
  }

  await walk(outDir)
  await Promise.all(copies.map(async ([source, target]) => {
    await mkdir(path.dirname(target), { recursive: true })
    await copyFile(source, target)
  }))
  return copies.length
}

export function robotsTxt(options: ArtifactOptions): string {
  const rootSitemapUrl = new URL('sitemap.xml', options.siteUrl).toString()
  const dynamicSitemapUrl = new URL('sitemap-patterns.xml', options.siteUrl).toString()
  const docsSitemapUrl = new URL('sitemap.xml', options.docsUrl).toString()
  const agents = ['*', 'GPTBot', 'OAI-SearchBot', 'Bingbot', 'Google-Extended']
  const groups = agents.flatMap((agent) => [
    `User-agent: ${agent}`,
    'Allow: /screenshots/',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /*?project=',
    '',
  ])
  return [
    ...groups,
    `Sitemap: ${rootSitemapUrl}`,
    `Sitemap: ${dynamicSitemapUrl}`,
    `Sitemap: ${docsSitemapUrl}`,
    '',
  ].join('\n')
}

export async function generateDocsArtifacts(site: BuildSiteConfig, options: ArtifactOptions): Promise<void> {
  const pages = await collectPages(site)
  await Promise.all(pages.map((page) => injectPageMetadata(page, site, options)))
  const directoryPages = await createDirectoryIndexes(site.outDir)
  await mkdir(site.outDir, { recursive: true })
  await Promise.all([
    writeFile(path.join(site.outDir, 'llms.txt'), llmsIndex(pages, options)),
    writeFile(path.join(site.outDir, 'llms-full.txt'), llmsFull(pages, options)),
    writeFile(path.join(site.outDir, 'sitemap.xml'), sitemap(pages, options)),
    writeFile(path.join(site.outDir, 'robots.txt'), robotsTxt(options)),
  ])
  const images = await countImages(site.outDir)
  site.logger?.info?.(`[docs] ${pages.length} pages · ${directoryPages} directory indexes · ${images} images · llms.txt, llms-full.txt, sitemap.xml, robots.txt generated`)
}
