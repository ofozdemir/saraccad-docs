import { defineConfig } from 'vitepress'
import { generateDocsArtifacts } from './scripts/generate-artifacts.mts'

const SITE_URL = 'https://www.saraccad.com'
const DOCS_URL = `${SITE_URL}/docs/`
// Docs are served under /docs/ on every deployment. Canonical URLs always use
// the production origin, even when built on a separate Vercel project.
const BASE = '/docs/'

const groups = [
  {
    text: 'Başlangıç',
    enText: 'Getting Started',
    items: [
      { text: 'SaraçCAD Nedir?', enText: 'What Is SaraçCAD?', link: '/getting-started/what-is-saraccad' },
      { text: 'Arayüz Turu', enText: 'Interface Tour', link: '/getting-started/interface-tour' },
      { text: 'İlk Projeniz', enText: 'Your First Project', link: '/getting-started/first-project' },
    ],
  },
  {
    text: '2D Çizim ve Düzenleme',
    enText: '2D Drawing & Editing',
    items: [
      { text: 'Temel Çizim', enText: 'Basic Drawing', link: '/drawing/basics' },
      { text: 'Hassas Ölçü ve Snap', enText: 'Precision & Snapping', link: '/drawing/precision-and-snaps' },
      { text: 'Düzenleme Komutları', enText: 'Editing Commands', link: '/drawing/editing' },
    ],
  },
  {
    text: 'Katmanlar ve Üretim',
    enText: 'Layers & Production',
    items: [
      { text: 'Katman Sistemi', enText: 'Layer System', link: '/layers/layer-system' },
      { text: 'Blok Yönetimi', enText: 'Block Management', link: '/layers/block-management' },
    ],
  },
  {
    text: 'Dikiş Motoru',
    enText: 'Stitching Engine',
    items: [
      { text: 'Parametrik Dikiş', enText: 'Parametric Stitch', link: '/stitching/parametric-stitch' },
      { text: 'Körük Açılımı (GU)', enText: 'Gusset Unroll (GU)', link: '/stitching/gusset-unroll' },
      { text: 'Denk Dikiş (MD)', enText: 'Match Stitch Length (MD)', link: '/stitching/match-stitch-length' },
      { text: 'Aktarım ve Varlıklar', enText: 'Transfer & Assets', link: '/stitching/transfer-and-accessories' },
      { text: 'Kalıp Sihirbazı', enText: 'Pattern Wizard', link: '/stitching/wizard' },
    ],
  },
  {
    text: '3D ve Üretim Çıktıları',
    enText: '3D & Production Output',
    items: [
      { text: '3D Montaj Sahnesi', enText: '3D Assembly Scene', link: '/3d/assembly-scene' },
      { text: 'Montaj Kılavuzu ve BOM', enText: 'Assembly Guide & BOM', link: '/3d/guide-and-bom' },
      { text: '1:1 PDF', enText: '1:1 PDF', link: '/export/pdf-1to1' },
      { text: 'Lazer DXF', enText: 'Laser DXF', link: '/export/dxf-laser' },
      { text: '3D Yazıcı STL', enText: '3D Printer STL', link: '/export/stl-3dprint' },
      { text: 'İçe Aktarma', enText: 'Importing', link: '/export/import-formats' },
    ],
  },
  {
    text: 'Bulut ve Referans',
    enText: 'Cloud & Reference',
    items: [
      { text: 'Abonelik Planları ve Fiyatlandırma', enText: 'Subscription Plans & Pricing', link: '/cloud/pricing-and-plans' },
      { text: 'MCP Entegrasyonu', enText: 'MCP Integration', link: '/cloud/mcp' },
      { text: 'Projeler ve Paylaşım', enText: 'Projects & Sharing', link: '/cloud/projects-and-sharing' },
      { text: 'Klavye Kısayolları', enText: 'Keyboard Shortcuts', link: '/cloud/shortcuts' },
      { text: 'SSS', enText: 'FAQ', link: '/cloud/faq' },
    ],
  },
] as const

const sidebar = (prefix = '') => groups.map((group) => ({
  text: prefix ? group.enText : group.text,
  items: group.items.map((item) => ({
    text: prefix ? item.enText : item.text,
    link: `${prefix}${item.link}`,
  })),
}))

const nav = (prefix = '') => groups.map((group) => ({
  text: prefix ? group.enText : group.text,
  link: `${prefix}${group.items[0].link}`,
}))

const searchConfig = {
  provider: 'local' as const,
  options: {
    detailedView: true,
    locales: {
      root: {
        translations: {
          button: { buttonText: 'Dokümanlarda ara', buttonAriaLabel: 'Dokümanlarda ara (Ctrl+K)' },
          modal: {
            displayDetails: 'Ayrıntılı listeyi göster',
            resetButtonTitle: 'Aramayı sıfırla',
            backButtonTitle: 'Aramayı kapat',
            noResultsText: 'Sonuç bulunamadı:',
            footer: {
              selectText: 'seçmek için',
              selectKeyAriaLabel: 'enter',
              navigateText: 'gezinmek için',
              navigateUpKeyAriaLabel: 'yukarı ok',
              navigateDownKeyAriaLabel: 'aşağı ok',
              closeText: 'kapatmak için',
              closeKeyAriaLabel: 'esc',
            },
          },
        },
      },
      en: {
        translations: {
          button: { buttonText: 'Search docs', buttonAriaLabel: 'Search docs (Ctrl+K)' },
          modal: {
            displayDetails: 'Display detailed list',
            resetButtonTitle: 'Reset search',
            backButtonTitle: 'Close search',
            noResultsText: 'No results for:',
            footer: {
              selectText: 'to select',
              selectKeyAriaLabel: 'enter',
              navigateText: 'to navigate',
              navigateUpKeyAriaLabel: 'up arrow',
              navigateDownKeyAriaLabel: 'down arrow',
              closeText: 'to close',
              closeKeyAriaLabel: 'escape',
            },
          },
        },
      },
    },
  },
}

export default defineConfig({
  title: 'SaraçCAD Dokümantasyon',
  description: 'SaraçCAD 2D deri kalıbı CAD, akıllı dikiş motoru, 3D montaj ve üretim çıktıları için resmî dokümantasyon.',
  base: BASE,
  srcDir: '.',
  srcExclude: ['README.md'],
  outDir: '.vitepress/dist',
  cleanUrls: true,
  ignoreDeadLinks: false,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#0d1117' }],
    ['meta', { property: 'og:site_name', content: 'SaraçCAD' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: `${DOCS_URL}og-image.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'generator', content: 'VitePress' }],
  ],
  // VitePress links its locale home (navbar logo, home link) as `/docs/` and
  // `/docs/en/`, and older builds emitted duplicated `/docs/en/en/...` or
  // `/docs/tr/tr/...` links. The canonical policy is no trailing slash and a
  // single locale prefix, so normalize every emitted `/docs...` HTML href at
  // build time instead of relying on a redirect hop.
  transformHtml: (code) => code.replace(
    /href="(\/docs(?:\/[^"]*)?)"/g,
    (_match, rawHref: string) => {
      const normalized = rawHref
        .replace(/^\/docs\/en\/en(?=\/|$)/, '/docs/en')
        .replace(/^\/docs\/tr\/tr(?=\/|$)/, '/docs/tr')
        .replace(/^\/docs\/tr(?=\/|$)/, '/docs')
        .replace(/\/+$/, '')
      return `href="${normalized || '/docs'}"`
    },
  ),
  buildEnd: (siteConfig) => generateDocsArtifacts(siteConfig, { siteUrl: SITE_URL, docsUrl: DOCS_URL }),
  locales: {
    root: {
      label: 'Türkçe',
      lang: 'tr',
      title: 'SaraçCAD Dokümantasyon',
      description: 'SaraçCAD araçları, kısayolları, katman sistemi, dikiş motoru, 3D montaj ve üretim çıktıları için kapsamlı Türkçe rehber.',
      themeConfig: {
        nav: nav(),
        sidebar: sidebar(),
        outline: { label: 'Bu sayfada', level: [2, 3] },
        docFooter: { prev: 'Önceki sayfa', next: 'Sonraki sayfa' },
        lastUpdatedText: 'Son güncelleme',
        editLink: { text: 'Bu sayfayı düzenle', pattern: 'https://github.com/saraccad/saraccad-docs/edit/main/docs/:path' },
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      title: 'SaraçCAD Documentation',
      description: 'Complete English guides for SaraçCAD tools, shortcuts, layers, stitching engine, 3D assembly and production outputs.',
      themeConfig: {
        nav: nav('/en'),
        sidebar: sidebar('/en'),
        outline: { label: 'On this page', level: [2, 3] },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        lastUpdatedText: 'Last updated',
        // `:path` already starts with `en/` for the English locale, so prefixing
        // another `en/` produced duplicated `/docs/en/en/...` source links.
        editLink: { text: 'Edit this page', pattern: 'https://github.com/saraccad/saraccad-docs/edit/main/docs/:path' },
      },
    },
  },
  themeConfig: {
    search: searchConfig,
    langMenuLabel: 'Dil / Language',
    returnToTopLabel: 'Yukarı çık',
    sidebarMenuLabel: 'Menü',
    darkModeSwitchLabel: 'Tema',
    logo: '/favicon.svg',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/saraccad' },
      { icon: 'youtube', link: 'https://www.youtube.com/@SaracCAD' },
    ],
  },
})
