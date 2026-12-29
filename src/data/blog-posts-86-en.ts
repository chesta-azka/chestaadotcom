import { SITE_IMAGES } from '../config/images';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { RawBlogPostInput } from './blog-posts';

const AUDIT_WA_URL_86_EN = buildWhatsAppLink(
  {
    type: 'custom',
    message:
      'Hello Chesta & Zeeshan, I just read the Rumah Tropis sub-2-second architecture catalog case study on chestaa.com and would like to schedule a Free 30-Minute Audit for our mobile website speed.',
  },
  'en'
);

export const BLOG_POSTS_86_EN_RAW: RawBlogPostInput[] = [
  {
    slug: 'rumah-tropis-case-study-sub-2-second-architecture-catalog',
    alternateSlug: 'studi-kasus-rumah-tropis-katalog-arsitektur-dibawah-2-detik',
    locale: 'en',
    clusterId: 'website-dan-performa',
    blogFilterGroup: 'kecepatan-web',
    title:
      'Rumah Tropis Case Study: How a High-Resolution Architecture Catalog Loads Under 2 Seconds',
    seoTitle: 'Rumah Tropis Case Study: Sub-2s Catalog | chestaadotcom',
    primaryKeyword: 'rumah tropis case study sub 2 second website',
    datePublished: '2026-12-30',
    dateModified: '2026-12-30',
    coverIdea:
      'Technical case study diagram of Rumah Tropis illustrating adaptive modern image formats, lean JavaScript bundles, and sub-2-second mobile load performance for architectural photography.',
    directAnswer:
      'In the Rumah Tropis case study, a visual catalog packed with high-resolution architectural photography achieved sub-2-second mobile load times without sacrificing sharpness through four engineering disciplines: adaptive modern image formats, prioritized Largest Contentful Paint (LCP) hero loading, zero heavy page-builder plugin bloat, and clean pre-rendered HTML markup.',
    keyPoints: [
      'Architecture, contractor, and property sites frequently stall on mobile networks because raw multi-megabyte photographs are stacked onto script-heavy page-builder templates.',
      'For Rumah Tropis, every catalog screen was engineered so primary hero imagery renders in under 2 seconds on smartphones while preserving lighting detail, material texture, and clean layout stability.',
      'The same lean web architecture helps visual B2B brands retain mobile visitors coming from paid ads or Google Search long enough to inspect projects and start a WhatsApp inquiry.',
    ],
    sources: [
      {
        title: 'Optimize Largest Contentful Paint (LCP) — web.dev',
        url: 'https://web.dev/articles/optimize-lcp',
        note: 'Official Google engineering guidance on hero asset prioritization, responsive image sizing, and eliminating render delays.',
      },
      {
        title: 'Core Web Vitals Thresholds — Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
        note: 'Official Google page-experience thresholds covering LCP, INP, and CLS on mobile connections.',
      },
    ],
    links: {
      service: '/en/services/website-development',
      area: '/en/areas/bsd-city',
      caseStudy: '/en/portfolio/rumah-tropis',
      posts: [
        '/en/blog/meta-google-ads-low-closing-slow-website-whatsapp-response',
        '/en/blog/fast-sub-2-second-b2b-web-architecture-vs-heavy-templates',
        '/en/blog/core-web-vitals-business-owners-lcp-inp-cls',
      ],
    },
    excerpt:
      'Technical breakdown of the Rumah Tropis case study: how a high-resolution architectural catalog renders in under 2 seconds on mobile networks without blurry images.',
    metaDescription:
      'Technical breakdown of the Rumah Tropis case study: how high-resolution architectural catalogs load under 2 seconds on mobile networks without blurry photos.',
    category: 'Web Speed & ROAS',
    categorySlug: 'website-dan-performa',
    tags: [
      'rumah tropis case study',
      'sub-2-second website',
      'fast architecture catalog',
      'core web vitals lcp',
      'mobile image optimization',
    ],
    author: 'chesta',
    reviewedBy: 'zeeshan',
    date: '2026-12-30',
    updatedAt: '2026-12-30',
    featured: true,
    draft: false,
    coverImageKey: 'cover-86-studi-kasus-rumah-tropis',
    cover: SITE_IMAGES.clusterWebsitePerforma.src,
    coverAlt:
      'Rumah Tropis technical architecture diagram demonstrating responsive image compression, lean bundles, and sub-2-second mobile rendering',
    founderNote: {
      author: 'zeeshan',
      title: 'Operational Review Note · Zeeshan (Co-Founder, Operations & Client Success)',
      text: 'Many architecture studios and property brands assume making a website fast means compressing photos until they look blurry or deleting project galleries. Rumah Tropis proved you can deliver crisp architectural photography and sub-2-second mobile load speed together when the front end is engineered cleanly from the start.',
    },
    content: [
      {
        type: 'ul',
        title: 'Key Takeaways',
        items: [
          'Image-rich architectural catalogs can render in under 2 seconds on mobile networks without degrading visual sharpness.',
          'Four primary levers drive speed: adaptive modern image formats, prioritized LCP hero delivery, eliminating page-builder script bloat, and clean static HTML.',
          'Sub-2-second mobile loading prevents prospective clients from abandoning the page before seeing portfolio quality or tapping WhatsApp.',
        ],
      },
      {
        type: 'h2',
        id: 'field-problem-crisp-architecture-photos-vs-mobile-load-delays',
        text: 'Operational Reality: Crisp Architectural Photography vs Slow Mobile Loading',
      },
      {
        type: 'paragraph',
        text: 'For architecture studios, interior designers, residential contractors, and property developers, photography is the first proof of craftsmanship before a prospect ever reaches out. Yet professional camera shots and architectural renders often weigh 3 MB to 12 MB per image.',
      },
      {
        type: 'paragraph',
        text: 'When raw assets get uploaded straight into template page builders loaded with heavy animation plugins and oversized font packs, a single portfolio screen easily crosses 15 MB. Over a 4G smartphone connection or inside Instagram and WhatsApp in-app browsers, visitors stare at a blank screen for 5 to 8 seconds before seeing a single room.',
      },
      {
        type: 'paragraph',
        text: 'As a result, the very craftsmanship meant to win client trust goes unseen by a large share of mobile visitors. That exact tension shaped our engineering work on [Rumah Tropis](/en/portfolio/rumah-tropis).',
      },
      {
        type: 'h2',
        id: 'technical-breakdown-four-principles-behind-sub-2-second-speed',
        text: 'Technical Breakdown: 4 Engineering Principles Behind Rumah Tropis (<2 Seconds)',
      },
      {
        type: 'paragraph',
        text: 'Across our [Web Development services](/en/services/website-development) and [Architecture & Contractor Solution](/en/industries/architecture-contractors), sub-2-second mobile performance comes from discipline across four concrete layers rather than superficial caching plugins:',
      },
      {
        type: 'ol',
        items: [
          '**Modern formats and responsive image sizing:** Every project photo is compiled into high-efficiency modern formats scaled to device viewports so smartphones never download 4K desktop files while preserving sharp surface detail.',
          '**Hero LCP prioritization and controlled lazy loading:** Only above-the-fold hero imagery requests immediate high-priority fetch (`fetchPriority="high"`), while lower gallery frames load lazily with explicit aspect dimensions to keep Cumulative Layout Shift near zero.',
          '**Lean JavaScript without page-builder bloat:** Eliminating stacked third-party slider plugins and unused scripts keeps mobile main threads responsive so text and hero photography paint promptly.',
          '**Clean semantic HTML and conversion clarity:** Structured headings, crisp metadata, and unobstructed WhatsApp inquiry triggers keep browsing natural while guiding interested buyers directly to consultation.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Why We Report Verified Engineering Results Without Fabricated Revenue Claims',
        text: 'On Rumah Tropis, the verified engineering outcome is mobile catalog rendering under 2 seconds with sharp visual fidelity intact. Commercial conversion outcomes always depend on offer fit, ad targeting, and sales follow-up discipline alongside fast web infrastructure.',
      },
      {
        type: 'h2',
        id: 'comparison-table-heavy-templates-vs-sub-2-second-architecture',
        text: 'Comparison Table: Heavy Template Catalogs vs Sub-2-Second Custom Architecture',
      },
      {
        type: 'table',
        caption:
          'Technical comparison between script-heavy visual templates and sub-2-second catalog architecture',
        headers: [
          'Technical Page Layer',
          'Heavy Template / Page Builder',
          'Sub-2-Second Catalog Architecture (Rumah Tropis)',
        ],
        rows: [
          [
            'Gallery Image Payload',
            'Uncompressed JPEG/PNG assets downloaded at full desktop size on phones.',
            'Modern compressed formats served at viewport-matched dimensions.',
          ],
          [
            'Hero Rendering Priority',
            'Images compete for bandwidth or wait behind JavaScript slider initialization.',
            'Hero image fetches first; below-the-fold gallery streams lazily.',
          ],
          [
            'Layout Stability (CLS)',
            'Buttons and captions jump around while photos load asynchronously.',
            'Explicit aspect boxes lock layout geometry from initial paint.',
          ],
          [
            'Script Overhead & Responsiveness',
            'Stacked plugins slow down mobile touch responsiveness (INP).',
            'Lean code with zero plugin bloat for crisp mobile navigation.',
          ],
          [
            'Ownership & Maintenance',
            'Frequent plugin update conflicts and recurring theme dependencies.',
            '100% client-owned code, domain, and hosting with minimal upkeep.',
          ],
        ],
      },
      {
        type: 'h2',
        id: 'practical-checklist-audit-your-visual-catalog-speed',
        text: 'Practical Checklist to Audit Your Visual Catalog Speed Today',
      },
      {
        type: 'ol',
        items: [
          '**Test over 4G mobile data instead of office Wi-Fi:** Measure how many seconds pass before both headline and main project photo finish painting.',
          '**Inspect your largest homepage image file:** If a single hero asset exceeds 500 KB without mobile sizing, start optimization there.',
          '**Watch for jumping buttons during load:** Confirm WhatsApp buttons and navigation links stay anchored while images appear.',
          '**Prune unused scripts and pop-ups:** Remove legacy tracking pixels, heavy chat widgets, and stacked animation libraries.',
          '**Connect project pages to context-aware WhatsApp CTAs:** Let prospects tap directly from a specific project page into WhatsApp with the project name pre-filled.',
        ],
      },
      {
        type: 'h2',
        id: 'audit-your-catalog-speed-free-30-minute-audit',
        text: 'Diagnose Your Catalog Speed in a Free 30-Minute Audit',
      },
      {
        type: 'paragraph',
        text: 'At chestaadotcom, Chesta Azka (architecture and technology) and Zeeshan (operations and client success) help architecture studios, contractors, property developers, and visual B2B brands in [BSD City](/en/areas/bsd-city), South Tangerang, and Greater Jakarta uncover mobile load bottlenecks during a Free 30-Minute Audit.',
      },
      {
        type: 'paragraph',
        text: 'Project scope and budget are calculated transparently after the audit based on page count and gallery needs, using a 50% down payment and 50% handover structure with zero per-user licensing and 100% client ownership of domain, hosting, and source code.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Want Your Visual Catalog to Load Under 2 Seconds on Mobile?',
        text: `Share your current website link so we can inspect mobile rendering bottlenecks directly. [Schedule a Free 30-Minute Audit via WhatsApp (+62 821-2544-7232)](${AUDIT_WA_URL_86_EN}) with Chesta Azka and Zeeshan.`,
      },
    ],
    conclusion: [
      'The Rumah Tropis case study demonstrates that visual brands never have to trade crisp photography for mobile speed. Combining adaptive modern image formats, prioritized hero rendering, and lean front-end engineering keeps high-resolution architectural catalogs loading under 2 seconds on smartphones.',
    ],
    serviceLink: {
      slug: 'pembuatan-website',
      title: 'Sub-2-Second Custom Business Websites',
      description:
        'Engineer high-resolution B2B catalogs and company sites that load under 2 seconds on mobile networks, structured for SEO/AEO with 100% client ownership.',
      href: '/en/services/website-development',
      label: 'Explore Fast Web Development',
    },
    faq: [
      {
        question:
          'Does optimizing a website under 2 seconds make architectural or product photos look blurry?',
        answer:
          'No. Modern image compression paired with viewport-matched responsive sizing keeps architectural lighting and material textures sharp on phones and desktops while cutting raw file weight dramatically.',
      },
      {
        question:
          'How are timelines and costs calculated for rebuilding a slow visual catalog website?',
        answer:
          'Scope, timeline, and budget are calculated transparently after our Free 30-Minute Audit reviews page count, gallery volume, and integrations, structured at 50% down payment and 50% upon delivery.',
      },
      {
        question:
          'Can a fast sub-2-second catalog connect directly into a WhatsApp AI Agent for project intake?',
        answer:
          'Yes. Fast visual catalogs pair cleanly with project-specific WhatsApp links and an SOP-locked AI Agent that screens location, scope, and consultation times automatically.',
      },
      {
        question:
          'Who owns the domain, hosting, and source code once the website launches?',
        answer:
          'Your company holds 100% ownership of the domain, hosting environment, and full source code repository upon final handover.',
      },
    ],
    relatedSlugs: [
      'meta-google-ads-low-closing-slow-website-whatsapp-response',
      'fast-sub-2-second-b2b-web-architecture-vs-heavy-templates',
      'core-web-vitals-business-owners-lcp-inp-cls',
    ],
  },
];
