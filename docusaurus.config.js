// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import { SOCIAL_LINKS } from './src/data/socialLinks.js';
import remarkToolStartHere from './src/plugins/remark-tool-start-here.mjs';
import seoIndex from './src/plugins/seo-index.mjs';

// Docusaurus footer columns only render plain text links; this builds an
// icon+label link via the `html` escape hatch (column items support
// `html` as an alternative to `label`+`href`), so the "Follow Us" column
// can show a brand icon next to each name instead of plain text. Icon/href
// data comes from src/data/socialLinks.js, the single source of truth also
// consumed by src/theme/socialIcons.js on the React side.
function socialFooterItem(label, href, svgInner) {
  return {
    html: `<a class="footer__link-item" href="${href}" target="_blank" rel="noreferrer" style="display:flex;align-items:center;gap:0.45rem;">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${svgInner}</svg>
      <span>${label}</span>
    </a>`,
  };
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'The Media Connectivity Association',      // the suffix of every page title: the association's own name, which 5G-MAG is the short form of
  tagline: 'We bridge standards and deployments. We transform specifications into open-source software to boost deployability.',
  favicon: 'img/favicon.ico',

  future: { v4: true },

  // Cutover (2026-07-28): www.5g-mag.com replaces the Wix-hosted site and
  // becomes this repo's own GitHub Pages custom domain, ending the interim
  // hub.5g-mag.com/Website/ subpath arrangement (hub.5g-mag.com itself is
  // being eliminated, not redirected). This config change alone does
  // nothing live -- it only takes effect once (1) 5G-MAG/Website's GitHub
  // repo Settings -> Pages -> Custom domain is set to www.5g-mag.com, and
  // (2) Gandi's DNS has a CNAME record for `www` pointing at
  // 5g-mag.github.io, replacing whatever currently resolves it to Wix. Both
  // of those are external, manual steps outside this repo.
  url: 'https://www.5g-mag.com',
  baseUrl: '/',
  // The organisation and the site as structured data, for search engines and AI tools that read JSON-LD instead of guessing
  // from the text. The per-project and per-repository facts are in /ai-context.json and /llms.txt (scripts/build-ai-registry.js).
  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://www.5g-mag.com/#organization',
            name: 'The Media Connectivity Association',
            alternateName: ['5G-MAG', '5G Media Action Group'],
            slogan: 'Bridging Standards and Deployments',
            description:
              'A neutral, not-for-profit association that bridges media and connectivity standards and deployments, across content delivery and streaming, immersive media, broadcast and multicast, real-time communications, connected media production, non-terrestrial networks, 6G media, among other areas, and turns specifications into open-source software through the Media Connectivity Software Accelerator.',
            url: 'https://www.5g-mag.com',
            knowsAbout: ['Content delivery and streaming', 'Immersive media (XR and 3D scenes)', 'Broadcast and multicast', 'Conversational services', 'Connected media production', 'Non-terrestrial networks', 'Towards 6G media', 'AI in media services', 'Network APIs', 'Testbeds and validation tools', 'Open standards', 'Open-source software', 'DVB-I', '3GPP', 'MPEG', 'glTF'],
            brand: {
              '@type': 'Brand',
              name: 'Media Connectivity Software Accelerator',
              url: 'https://www.5g-mag.com/developer',
              description: 'Open-source reference tools, testbeds and validation tools that turn media and connectivity specifications into working software.',
            },
            logo: 'https://www.5g-mag.com/assets/logos/5g-mag-logo-with-text.png',
            sameAs: SOCIAL_LINKS.filter((l) => l.key !== 'slack').map((l) => l.href),
          },
          {
            '@type': 'WebSite',
            '@id': 'https://www.5g-mag.com/#website',
            name: 'The Media Connectivity Association',
            alternateName: '5G-MAG',
            url: 'https://www.5g-mag.com',
            inLanguage: 'en',
            publisher: { '@id': 'https://www.5g-mag.com/#organization' },
          },
        ],
      }),
    },
  ],

  organizationName: '5G-MAG',
  projectName: 'Website',

  onBrokenLinks: 'throw',
  // Custom JSX pages (src/pages/**) render some anchors (e.g. #categories-topics,
  // and video-card ids on /tech/videos) at runtime; Docusaurus's static link
  // checker only sees MDX-authored headings, so it always flags these as
  // broken even though they resolve correctly in the browser. Left at 'warn'
  // so real anchor regressions still show up in build output without failing CI.
  onBrokenAnchors: 'warn',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  markdown: {
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownImages: 'throw',
    },
  },

  clientModules: [require.resolve('./src/clientModules/openDetailsOnHash.js')],

  plugins: [
    // After the build: /llms-full.txt and /pages.json, the list of every indexable page with its title and description.
    seoIndex,
    [
      '@docusaurus/plugin-content-blog',
      {
        // A second, separate blog instance from the main News feed
        // (preset-classic's `blog` below, at /news) -- this one is
        // specifically for events 5G-MAG is invited to attend or speak at
        // (conferences, workshops, webinars, Dev Public Calls), as opposed
        // to News, which is reserved for 5G-MAG's own releases/press. Posts
        // here never appear in /news; they're surfaced via the Agenda
        // section on /events instead.
        id: 'events',
        path: 'events-blog',
        routeBasePath: 'events/agenda',
        blogTitle: 'Events Agenda',
        blogDescription: 'Events where The Media Connectivity Association (5G-MAG) participates, presents or is invited to attend: conferences, workshops and webinars.',
        blogSidebarTitle: 'Agenda',
        postsPerPage: 20,
        showReadingTime: false,
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'tech',
        path: 'docs/tech',
        routeBasePath: 'tech',
        sidebarPath: './sidebars-tech.js',
        breadcrumbs: false,
        // A folder labelled "More" is not a button in the sidebar: its pages sit directly in the list, where the folder was.
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const flatten = (items) =>
            items.flatMap((item) => {
              if (item.type !== 'category') return [item];
              if (String(item.label).trim().toLowerCase() === 'more') return flatten(item.items);
              return [{ ...item, items: flatten(item.items) }];
            });
          return flatten(await defaultSidebarItemsGenerator(args));
        },
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        // Organizational pages (About, Membership, ...) that sit alongside the
        // homepage rather than under /developer or /tech — served directly
        // off the site root (routeBasePath '') so /about and /membership
        // don't get an extra path segment prefixed.
        id: 'home',
        path: 'docs/home',
        routeBasePath: '',
        sidebarPath: './sidebars-home.js',
        breadcrumbs: false,
        // Puts the Start here block under the banner of every tool landing page.
        remarkPlugins: [remarkToolStartHere],
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          path: 'blog',
          routeBasePath: 'news',
          blogTitle: 'News',
          blogDescription: 'News from The Media Connectivity Association (5G-MAG): announcements, releases of the Media Connectivity Software Accelerator, events and updates.',
          blogSidebarTitle: 'Recent news',
          postsPerPage: 10,
          showReadingTime: true,
        },
        theme: { customCss: './src/css/custom.css' },
        // Pages a search engine should not list: the site's own search results and the 404 page.
        sitemap: { ignorePatterns: ['/search/**', '/404/**', '/404.html'], changefreq: 'weekly', priority: 0.5 },
      },
    ],
  ],

  // One themes array only: a second `themes:` key elsewhere in this object
  // would silently overwrite this one (JS object-literal semantics), which
  // is exactly how the mermaid theme was once dropped while the search
  // theme survived.
  themes: [
    // Mermaid is used only for the diagram kinds a purpose-built component
    // does not express well: call flows (sequence diagrams) and data models.
    // The architecture diagrams use src/components/ArchitectureMap instead,
    // which is data-driven and can carry the implementing repository per
    // entity.
    '@docusaurus/theme-mermaid',
    // Algolia DocSearch (2026-09-28): replaces the local lunr-based search
    // (@easyops-cn/docusaurus-search-local). That plugin had no way to
    // weight one page's match above another's -- every field was indexed
    // unboosted, so short exact-title matches beat longer, more relevant
    // pages purely on lunr's default length normalization, with no config
    // option to fix it (confirmed against its own PluginOptions type and
    // index-building source -- there is no boost/weight/priority field).
    // DocSearch's crawler + Algolia's own relevance/typo-tolerance replaces
    // that mechanism outright rather than working around it.
    //
    // Not listed here: preset-classic auto-adds
    // '@docusaurus/theme-search-algolia' itself whenever themeConfig.algolia
    // is set (node_modules/@docusaurus/preset-classic/lib/index.js) --
    // listing it again here throws "used 2 times with ID default".
  ],

  themeConfig: {
    image: 'img/social-card.png',
    // Read by search engines, link previews and AI tools: the association's name, and what kind of site this is.
    metadata: [
      { property: 'og:site_name', content: 'The Media Connectivity Association' },
      { property: 'og:type', content: 'website' },
      { name: 'application-name', content: 'The Media Connectivity Association' },
    ],
    // Light by default for every first-time visitor, regardless of their
    // OS/browser dark-mode preference (respectPrefersColorScheme: false)
    // -- the manual toggle in the navbar still works and is remembered
    // (localStorage) for anyone who switches to dark themselves.
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
    // DocSearch (free program) crawl approved 2026-09-28, indexing
    // www.5g-mag.com. apiKey here is the public Search-Only key DocSearch's
    // own dashboard hands out for client-side embedding -- not the Admin
    // key -- so it's safe to commit.
    algolia: {
      appId: 'G1APNTN3JA',
      apiKey: '98a7babf8ef984646df72b7de6bfc298',
      indexName: 'Website',
    },
    navbar: {
      title: '',
      logo: { alt: '5G-MAG Logo', src: 'assets/images/5g-mag-logo-with-text.png' },
      // The actual item lists come from src/theme/navItems.js, consumed by
      // the swizzled Navbar/Content (desktop) and
      // Navbar/MobileSidebar/PrimaryMenu (mobile) components — both are
      // route-aware (Technology and Standards / Software Accelerator
      // expand into their own sub-nav while you're inside that section).
      // This array must stay non-empty: Docusaurus's own
      // useNavbarMobileSidebar hook checks its length to decide whether
      // the mobile hamburger button renders at all, regardless of what
      // the swizzled components actually show.
      items: [{ to: '/', label: '5G-MAG', position: 'left' }],
    },
    footer: {
      style: 'dark',
      // Redefined 2026-07-26 via an interactive pick-and-arrange pass (the
      // user ticked/assigned every item themselves, column by column) --
      // this is no longer a 1:1 mirror of the navbar's own item order like
      // the previous version was. Notably: Membership stays in "About Us"
      // but Events and News moved to "Follow Us" instead; a new "In Action"
      // column was added for the video-hub destinations; GitHub Tech and
      // GitHub Getting-Started were deliberately dropped (not an oversight).
      links: [
        {
          title: 'About Us',
          items: [
            { label: 'About Us', to: '/about' },
            { label: 'Structure', to: '/structure' },
            { label: 'Partnerships', to: '/partnerships' },
            { label: 'Slide Decks', to: '/decks' },
            { label: 'Contact', to: '/contact' },
            { label: 'Membership', to: '/membership' },
          ],
        },
        {
          title: 'Technology',
          items: [
            { label: 'Overview', to: '/tech' },
            { label: 'All projects', to: '/tech#projects' },
            { label: 'Technology Exchange', to: '/tech/exchanges' },
          ],
        },
        {
          title: 'Standardisation',
          items: [
            { label: 'Overview', to: '/standards' },
            { label: 'Requirements towards SDOs', to: '/standards/requirements' },
            { label: 'Liaison Statements & Inputs', to: '/ls' },
            { label: 'Contributions to Other Industry Fora', to: '/standards/industry-fora' },
          ],
        },
        {
          // Name matches the navbar item, the hub page's own SectionNav
          // title, and src/theme/navItems.js — kept in sync deliberately
          // rather than the previous "Developer Portal" (still used as a
          // descriptive term in body prose, but not the section's own name).
          title: 'Software Accelerator',
          items: [
            { label: 'Overview', to: '/developer' },
            { label: 'Reference Tools', to: '/reference-tools' },
            { label: 'Validation Tools', to: '/validation' },
            { label: 'Testbeds', to: '/testbeds' },
            { label: 'Developer Community', to: '/community' },
            { label: 'Early Access', to: '/early-access' },
          ],
        },
        {
          title: 'Deployments',
          items: [{ label: 'Overview', to: '/deployments' }],
        },
        {
          title: 'Videos',
          items: [
            { label: 'All Videos', to: '/videos' },
            { label: 'Workshops', to: '/workshops' },
            { label: 'Dev Public Call', to: '/public-call' },
          ],
        },
        {
          title: 'Follow Us',
          items: [
            { label: 'Events', to: '/events' },
            { label: 'News', to: '/news' },
            { label: 'Podcast', to: '/podcast' },
            { label: 'Magazine', to: '/magazine' },
            { label: 'Subscribe for Updates', to: '/subscribe' },
            ...SOCIAL_LINKS.map((s) => socialFooterItem(s.label, s.href, s.svgPath)),
          ],
        },
      ],
      // The icon credit is the last line of every page, as the Tabler Icons
      // MIT License asks its notice to accompany copies of the icons; the
      // license link points at the copy this site serves.
      copyright: `Copyright © ${new Date().getFullYear()} 5G-MAG - The Media Connectivity Association<br /><span class="footer__credits"><a href="/privacy">Privacy Notice</a> · <a href="/all-content">All content</a> · Icons: <a href="https://tabler.io/icons" target="_blank" rel="noopener noreferrer">Tabler Icons</a>, <a href="/licenses/tabler-icons-LICENSE.txt" target="_blank" rel="noopener noreferrer">MIT License</a></span>`,
    },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
  },
};

export default config;
