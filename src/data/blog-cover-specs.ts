export type CoverClusterSignature =
  | 'agentic-ai'
  | 'automation'
  | 'web-perf'
  | 'local-seo'
  | 'pricing-vendor';

export type CoverMotifFamily =
  | 'node-graph'
  | 'rag-vector'
  | 'security-shield'
  | 'pipeline-flow'
  | 'wa-funnel'
  | 'vitals-gauge'
  | 'conversion-funnel'
  | 'architecture-stack'
  | 'map-pins-bsd'
  | 'schema-tree'
  | 'cost-breakdown'
  | 'vendor-scorecard'
  | 'roi-timeline';

export type CoverHeroId =
  | 'agentic-wa-handover'
  | 'shadow-ai-rbac-vault'
  | 'zero-click-geo-stack'
  | 'warehouse-4stage'
  | 'cold-chain-4stage'
  | 'sub2s-benchmark'
  | 'mcp-hub'
  | 'memory-tiers'
  | 'multi-agent'
  | 'cost-meter'
  | 'guardrail-gate'
  | 'vitals-gauges'
  | 'local-map'
  | 'schema-graph'
  | 'react-loop'
  | 'tool-bus'
  | 'wa-flow'
  | 'speed-gauge'
  | 'three-gauges'
  | 'price-tiers'
  | 'cost-bars'
  | 'usage-meter'
  | 'wrench-calendar'
  | 'chat-to-calendar'
  | 'page-checklist'
  | 'question-checklist'
  | 'area-network'
  | 'compare-two'
  | 'compare-frames'
  | 'before-after'
  | 'doc-to-table'
  | 'doc-search'
  | 'usb-ports'
  | 'kpi-grid'
  | 'loop-steps'
  | 'memory-layers'
  | 'shield-gate'
  | 'eval-matrix'
  | 'handoff-bridge'
  | 'consent-flow'
  | 'webhook-pipe'
  | 'sheet-to-app'
  | 'map-card'
  | 'schema-tree'
  | 'answer-box'
  | 'form-to-wa'
  | 'vitals-trio'
  | 'https-lock'
  | 'vendor-matrix';

export type CoverVariant = 'A' | 'B';
export type CoverLayoutVariant = 'A' | 'B' | 'C' | 'D';
export type CoverAccentToken =
  | 'violet'
  | 'cyan'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'indigo';

export interface CoverSpec {
  coverId: string;
  canonicalSlug: string;
  enSlug: string;
  cluster: CoverClusterSignature;
  hero: CoverHeroId;
  variant: CoverVariant;
  motif: CoverMotifFamily;
  layoutVariant: CoverLayoutVariant;
  accentToken: CoverAccentToken;
  seed: number;
  labels: [string, string?, string?];
  alt: string;
  altEn: string;
  overrideFile?: string;
  legacyImagePath?: string;
}

/**
 * Deterministic 32-bit FNV-1a hash of the canonical slug.
 * Never changes after publishing.
 */
export function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

interface RawCoverEntry {
  coverId: string;
  canonicalSlug: string;
  enSlug: string;
  aliases?: string[];
  cluster: CoverClusterSignature;
  hero: CoverHeroId;
  variant: CoverVariant;
  motif: CoverMotifFamily;
  layoutVariant: CoverLayoutVariant;
  accentToken: CoverAccentToken;
  labels: [string, string?, string?];
  alt: string;
  altEn: string;
  overrideFile?: string;
  legacyImagePath: string;
}

const RAW_COVER_ENTRIES: RawCoverEntry[] = [
  // ============================================================================
  // CLUSTER 1: agentic-ai (15 Bilingual Article Pairs)
  // ============================================================================
  {
    coverId: 'cover-01-agentic-ai-loop-steps',
    canonicalSlug: 'panduan-lengkap-cara-kerja-agentic-ai-untuk-pemula',
    enSlug: 'a-complete-guide-to-how-agentic-ai-works-for-beginners',
    aliases: ['guide-how-agentic-ai-works-for-beginners'],
    cluster: 'agentic-ai',
    hero: 'loop-steps',
    variant: 'A',
    motif: 'node-graph',
    layoutVariant: 'A',
    accentToken: 'violet',
    labels: ['PLAN', 'ACT', 'OBSERVE'],
    alt: 'Diagram siklus kerja Agentic AI meliputi tahap perencanaan, pemanggilan tool, dan evaluasi hasil untuk operasional bisnis',
    altEn: 'Schematic loop diagram of Agentic AI showing planning, tool execution, and observation stages for business operations',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-02-tool-use-usb-ports',
    canonicalSlug: 'tool-use-function-calling-ai-agent-bisnis',
    enSlug: 'tool-use-function-calling-ai-agents-business',
    cluster: 'agentic-ai',
    hero: 'usb-ports',
    variant: 'B',
    motif: 'node-graph',
    layoutVariant: 'B',
    accentToken: 'cyan',
    labels: ['TOOL CALL', 'JSON ARGS', 'API EXEC'],
    alt: 'Diagram arsitektur function calling AI agent yang menghubungkan parameter JSON tervalidasi ke endpoint API sistem bisnis',
    altEn: 'Architecture diagram of AI agent function calling connecting validated JSON parameters to business system API endpoints',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-03-memory-layers-stack',
    canonicalSlug: 'memori-ai-agent-bisnis-retensi-dan-privasi',
    enSlug: 'ai-agent-memory-retention-privacy-business',
    cluster: 'agentic-ai',
    hero: 'memory-layers',
    variant: 'A',
    motif: 'rag-vector',
    layoutVariant: 'C',
    accentToken: 'amber',
    labels: ['SESSION', 'VECTOR DB', 'TTL POLICY'],
    alt: 'Ilustrasi tiga lapisan memori AI agent dari memori sesi jangka pendek hingga penyimpanan vektor dengan batas retensi',
    altEn: 'Illustration of three AI agent memory layers from short-term session state to vector storage with retention policies',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-04-multi-vs-single-agent',
    canonicalSlug: 'multi-agent-vs-single-agent-arsitektur-bisnis',
    enSlug: 'multi-agent-vs-single-agent-business-architecture',
    cluster: 'agentic-ai',
    hero: 'compare-two',
    variant: 'B',
    motif: 'node-graph',
    layoutVariant: 'D',
    accentToken: 'emerald',
    labels: ['SINGLE', 'MULTI-AGENT', 'ROUTER'],
    alt: 'Perbandingan skematik arsitektur single-agent tunggal melawan jaringan orkestrasi multi-agent terdistribusi untuk bisnis',
    altEn: 'Schematic comparison between a single-agent architecture and a distributed multi-agent orchestration network for business',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-05-wa-conversation-flow',
    canonicalSlug: 'merancang-alur-percakapan-whatsapp-ai-agent',
    enSlug: 'designing-whatsapp-conversation-flows-ai-agents',
    aliases: [
      'cara-balas-chat-whatsapp-pelanggan-otomatis',
      'how-to-automate-customer-whatsapp-replies',
    ],
    cluster: 'agentic-ai',
    hero: 'form-to-wa',
    variant: 'A',
    motif: 'wa-funnel',
    layoutVariant: 'A',
    accentToken: 'emerald',
    labels: ['GREETING', 'INTENT', 'FALLBACK'],
    alt: 'Diagram perancangan alur percakapan WhatsApp AI agent dari sapaan awal, deteksi niat pelanggan, hingga jalur eskalasi',
    altEn: 'Diagram of WhatsApp AI agent conversation flow design from initial greeting and intent detection to fallback routing',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-06-human-handoff-bridge',
    canonicalSlug: 'human-handoff-ai-agent-kapan-serahkan-ke-manusia',
    enSlug: 'human-handoff-ai-agent-when-to-escalate-to-humans',
    cluster: 'agentic-ai',
    hero: 'handoff-bridge',
    variant: 'A',
    motif: 'wa-funnel',
    layoutVariant: 'B',
    accentToken: 'amber',
    labels: ['AI TRIAGE', 'HANDOFF', 'HUMAN CS'],
    alt: 'Ilustrasi jembatan serah terima human handoff saat AI agent meneruskan ringkasan konteks percakapan ke admin manusia',
    altEn: 'Illustration of a human handoff bridge where an AI agent transfers conversation context summaries to human support staff',
    legacyImagePath: '/images/portfolio/gallery-mobile-handover.svg',
  },
  {
    coverId: 'cover-07-rag-doc-search',
    canonicalSlug: 'rag-untuk-pemilik-bisnis-ai-menjawab-dari-dokumen',
    enSlug: 'rag-for-business-owners-ai-answers-from-documents',
    cluster: 'agentic-ai',
    hero: 'doc-search',
    variant: 'A',
    motif: 'rag-vector',
    layoutVariant: 'A',
    accentToken: 'cyan',
    labels: ['CHUNKING', 'RETRIEVE', 'CITED ANS'],
    alt: 'Diagram alur Retrieval-Augmented Generation (RAG) yang mengekstrak potongan dokumen SOP operasional untuk jawaban akurat',
    altEn: 'Pipeline diagram of Retrieval-Augmented Generation (RAG) extracting operational SOP document chunks for grounded AI answers',
    legacyImagePath: '/images/blog/mcp-model-context-protocol-bisnis.svg',
  },
  {
    coverId: 'cover-08-eval-matrix-agent',
    canonicalSlug: 'evaluasi-ai-agent-cara-mengukur-kinerja-agent-bisnis',
    enSlug: 'evaluating-ai-agents-how-to-measure-business-agent-performance',
    cluster: 'agentic-ai',
    hero: 'eval-matrix',
    variant: 'A',
    motif: 'vitals-gauge',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['ACCURACY', 'LATENCY', 'CONTAINMENT'],
    alt: 'Matriks evaluasi kinerja AI agent bisnis yang memantau akurasi penyelesaian tugas, waktu respons, dan ketepatan eskalasi',
    altEn: 'Evaluation matrix for business AI agents tracking task completion accuracy, response latency, and escalation precision',
    legacyImagePath: '/images/portfolio/gallery-analytics-table.svg',
  },
  {
    coverId: 'cover-09-boarding-house-sheet-app',
    canonicalSlug: 'ai-untuk-kos-kosan-dan-properti-sewa',
    enSlug: 'ai-for-boarding-houses-and-rental-properties',
    cluster: 'agentic-ai',
    hero: 'sheet-to-app',
    variant: 'A',
    motif: 'wa-funnel',
    layoutVariant: 'C',
    accentToken: 'violet',
    labels: ['VACANCY', 'SURVEY WA', 'INVOICE'],
    alt: 'Skema otomatisasi AI agent untuk operasional kos-kosan dan properti sewa dari cek kamar kosong hingga tagihan bulanan',
    altEn: 'Schematic of AI agent automation for boarding houses and rental properties from vacancy checks to monthly rent billing',
    legacyImagePath: '/images/portfolio/properti-interior-bintaro.svg',
  },
  {
    coverId: 'cover-10-wa-app-vs-cloud-api',
    canonicalSlug: 'whatsapp-business-app-vs-api-untuk-bisnis',
    enSlug: 'whatsapp-business-app-vs-api-for-business',
    cluster: 'agentic-ai',
    hero: 'compare-frames',
    variant: 'B',
    motif: 'architecture-stack',
    layoutVariant: 'B',
    accentToken: 'indigo',
    labels: ['WA APP', 'CLOUD API', 'WEBHOOK'],
    alt: 'Perbandingan arsitektur aplikasi WhatsApp Business ponsel melawan integrasi WhatsApp Business Cloud API untuk tim CS',
    altEn: 'Architectural comparison between mobile WhatsApp Business App and official WhatsApp Business Cloud API for support teams',
    legacyImagePath: '/images/blog/whatsapp-app-vs-api-bisnis.svg',
  },
  {
    coverId: 'cover-11-agent-security-shield-gate',
    canonicalSlug: 'keamanan-ai-agent-prompt-injection-data-pelanggan',
    enSlug: 'ai-agent-security-prompt-injection-customer-data',
    cluster: 'agentic-ai',
    hero: 'shield-gate',
    variant: 'A',
    motif: 'security-shield',
    layoutVariant: 'A',
    accentToken: 'rose',
    labels: ['INJECTION', 'GUARDRAIL', 'RBAC SCOPE'],
    alt: 'Diagram gerbang pertahanan keamanan AI agent untuk menangkal serangan prompt injection dan melindungi data pelanggan',
    altEn: 'Security gate diagram for AI agents defending against prompt injection attacks and enforcing customer data isolation',
    legacyImagePath: '/images/blog/keamanan-ai-agent-prompt-injection.svg',
  },
  {
    coverId: 'cover-12-uu-pdp-consent-flow',
    canonicalSlug: 'uu-pdp-bisnis-whatsapp-ai-panduan-praktis',
    enSlug: 'pdp-law-indonesia-business-whatsapp-ai',
    cluster: 'agentic-ai',
    hero: 'consent-flow',
    variant: 'A',
    motif: 'security-shield',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['CONSENT', 'RETENTION', 'UU PDP'],
    alt: 'Diagram alur persetujuan pelanggan, minimisasi data, dan kepatuhan UU PDP No. 27 Tahun 2022 pada sistem WhatsApp AI',
    altEn: 'Compliance flow diagram showing user consent, data minimization, and Indonesian PDP Law controls in WhatsApp AI systems',
    legacyImagePath: '/images/blog/uu-pdp-whatsapp-ai-bisnis.svg',
  },
  {
    coverId: 'cover-13-website-chatbot-failures',
    canonicalSlug: 'chatbot-ai-website-gagal-7-penyebab-solusi',
    enSlug: 'why-website-ai-chatbots-fail-7-causes-fixes',
    cluster: 'agentic-ai',
    hero: 'before-after',
    variant: 'B',
    motif: 'conversion-funnel',
    layoutVariant: 'B',
    accentToken: 'rose',
    labels: ['DEAD END', 'CONTEXT', 'CONVERT'],
    alt: 'Ilustrasi kontras antara widget chatbot website yang buntu dan alur asisten AI terarah yang menghasilkan konversi prospek',
    altEn: 'Contrast illustration between a dead-end website chatbot widget and a guided AI assistant flow that converts prospects',
    legacyImagePath: '/images/blog/chatbot-ai-website-gagal.svg',
  },
  {
    coverId: 'cover-14-ai-agent-vs-chatbot-compare',
    canonicalSlug: 'ai-agent-vs-chatbot-perbedaan-untuk-bisnis',
    enSlug: 'ai-agent-vs-chatbot-difference-for-business',
    cluster: 'agentic-ai',
    hero: 'compare-two',
    variant: 'A',
    motif: 'node-graph',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['FAQ TREE', 'AI AGENT', 'ACTIONS'],
    alt: 'Diagram berdampingan yang membandingkan pohon keputusan chatbot statis dengan jaringan penalaran dan aksi AI agent',
    altEn: 'Side-by-side diagram comparing a static rule-based chatbot decision tree against an action-capable AI agent graph',
    legacyImagePath: '/images/blog/ai-agent-vs-chatbot-bisnis.svg',
  },
  {
    coverId: 'cover-15-mcp-usb-ports-protocol',
    canonicalSlug: 'mcp-model-context-protocol-untuk-pemilik-bisnis',
    enSlug: 'mcp-model-context-protocol-for-business-owners',
    cluster: 'agentic-ai',
    hero: 'usb-ports',
    variant: 'A',
    motif: 'architecture-stack',
    layoutVariant: 'D',
    accentToken: 'violet',
    labels: ['MCP HOST', 'CONNECTOR', 'SCOPED DB'],
    alt: 'Skema port konektor standar Model Context Protocol (MCP) yang menghubungkan AI agent ke kalender dan database bisnis',
    altEn: 'Schematic of standardized Model Context Protocol (MCP) connector ports linking AI agents to business calendars and data',
    legacyImagePath: '/images/blog/mcp-model-context-protocol-bisnis.svg',
  },

  // ============================================================================
  // CLUSTER 2: website-dan-performa -> web-perf (6 Bilingual Article Pairs)
  // ============================================================================
  {
    coverId: 'cover-16-slow-landing-page-speed-gauge',
    canonicalSlug: 'kenapa-landing-page-lambat-bikin-iklan-boncos',
    enSlug: 'why-slow-landing-pages-waste-ad-spend',
    aliases: [
      'landing-page-untuk-iklan-bisnis',
      'landing-pages-for-business-ads',
    ],
    cluster: 'web-perf',
    hero: 'speed-gauge',
    variant: 'A',
    motif: 'vitals-gauge',
    layoutVariant: 'A',
    accentToken: 'rose',
    labels: ['LCP < 2.5S', 'AD CLICK', 'ROAS'],
    alt: 'Indikator pengukur kecepatan muat landing page LCP di bawah 2,5 detik untuk mencegah kebocoran anggaran iklan digital',
    altEn: 'Landing page speed gauge indicator targeting sub-2.5s LCP to stop mobile bounce loss on paid digital ad campaigns',
    legacyImagePath: '/images/blog/landing-page-lambat-iklan-boncos.svg',
  },
  {
    coverId: 'cover-17-landing-page-conversion-checklist',
    canonicalSlug: 'checklist-landing-page-konversi-tinggi-bisnis-jasa',
    enSlug: 'high-converting-landing-page-checklist-for-service-businesses',
    cluster: 'web-perf',
    hero: 'page-checklist',
    variant: 'A',
    motif: 'conversion-funnel',
    layoutVariant: 'A',
    accentToken: 'violet',
    labels: ['HEADLINE', 'TRUST', 'WA CTA'],
    alt: 'Kerangka wireframe landing page berkonversi tinggi dengan penanda daftar periksa proposisi nilai, bukti, dan tombol CTA',
    altEn: 'High-converting landing page wireframe schematic with checklist markers for value proposition, proof, and WhatsApp CTA',
    legacyImagePath: '/images/blog/checklist-landing-page-konversi.svg',
  },
  {
    coverId: 'cover-18-nextjs-vs-wordpress-frames',
    canonicalSlug: 'nextjs-vs-wordpress-untuk-bisnis-lokal-cara-memilih',
    enSlug: 'nextjs-vs-wordpress-for-local-business-how-to-choose',
    cluster: 'web-perf',
    hero: 'compare-frames',
    variant: 'A',
    motif: 'architecture-stack',
    layoutVariant: 'A',
    accentToken: 'indigo',
    labels: ['NEXT.JS', 'WORDPRESS', 'TTFB'],
    alt: 'Perbandingan kerangka arsitektur aplikasi web Next.js modern melawan tumpukan plugin CMS WordPress untuk bisnis lokal',
    altEn: 'Architectural frame comparison between modern Next.js static rendering and a traditional WordPress plugin stack',
    legacyImagePath: '/images/blog/landing-page-lambat-iklan-boncos.svg',
  },
  {
    coverId: 'cover-19-meta-google-ads-landing-speed',
    canonicalSlug: 'landing-page-iklan-meta-google-konversi-tinggi',
    enSlug: 'landing-pages-meta-google-ads-high-conversion',
    cluster: 'web-perf',
    hero: 'speed-gauge',
    variant: 'B',
    motif: 'conversion-funnel',
    layoutVariant: 'C',
    accentToken: 'amber',
    labels: ['AD MATCH', 'FAST LOAD', 'LEAD FORM'],
    alt: 'Diagram keselarasan pesan iklan Meta dan Google Ads menuju halaman arahan berkecepatan tinggi dengan formulir ringkas',
    altEn: 'Diagram showing message match from Meta and Google Ads to a fast-loading landing page with a streamlined lead capture',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-20-core-web-vitals-three-gauges',
    canonicalSlug: 'core-web-vitals-pemilik-bisnis-lcp-inp-cls',
    enSlug: 'core-web-vitals-business-owners-lcp-inp-cls',
    cluster: 'web-perf',
    hero: 'three-gauges',
    variant: 'A',
    motif: 'vitals-gauge',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['LCP', 'INP', 'CLS'],
    alt: 'Tiga cincin pengukur metrik Core Web Vitals meliputi Largest Contentful Paint, Interaction to Next Paint, dan stabilitas',
    altEn: 'Three precision metric rings for Core Web Vitals displaying Largest Contentful Paint, Interaction to Next Paint, and CLS',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-21-website-security-https-lock',
    canonicalSlug: 'keamanan-website-bisnis-lokal-12-langkah',
    enSlug: 'local-business-website-security-12-essential-steps',
    cluster: 'web-perf',
    hero: 'https-lock',
    variant: 'A',
    motif: 'security-shield',
    layoutVariant: 'D',
    accentToken: 'cyan',
    labels: ['HTTPS TLS', 'BACKUP', 'HEADERS'],
    alt: 'Diagram pengamanan berlapis website bisnis lokal dengan kunci enkripsi HTTPS, proteksi formulir, dan cadangan terpisah',
    altEn: 'Layered security diagram for local business websites featuring HTTPS TLS encryption, form protection, and off-site backups',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },

  // ============================================================================
  // CLUSTER 3: seo-lokal-dan-geo -> local-seo (3 Bilingual Article Pairs)
  // ============================================================================
  {
    coverId: 'cover-22-local-seo-bsd-area-network',
    canonicalSlug: 'seo-lokal-bisnis-bsd-tangerang-selatan-google-maps',
    enSlug: 'local-seo-guide-for-bsd-and-south-tangerang-businesses',
    aliases: [
      'seo-lokal-bisnis-bsd-tangerang-selatan',
      'local-seo-for-businesses-in-bsd-and-south-tangerang',
      'seo-lokal-untuk-bisnis-di-tangerang-selatan',
      'local-seo-for-businesses-in-south-tangerang',
    ],
    cluster: 'local-seo',
    hero: 'area-network',
    variant: 'A',
    motif: 'map-pins-bsd',
    layoutVariant: 'D',
    accentToken: 'cyan',
    labels: ['BSD CITY', 'TANGSEL', 'GBP MAPS'],
    alt: 'Jaringan skematik simpul pencarian lokal yang menghubungkan entitas bisnis di BSD City, Pamulang, dan Tangerang Selatan',
    altEn: 'Schematic local search node network connecting business entities across BSD City, Pamulang, and South Tangerang',
    legacyImagePath: '/images/blog/seo-lokal-bsd-tangerang-selatan.svg',
  },
  {
    coverId: 'cover-23-geo-aeo-answer-box',
    canonicalSlug: 'geo-dan-aeo-cara-bisnis-lokal-muncul-di-ai',
    enSlug: 'geo-and-aeo-how-local-businesses-rank-in-ai-answers',
    aliases: [
      'cara-agar-bisnis-muncul-di-chatgpt-dan-google',
      'how-to-get-your-business-found-on-chatgpt-and-google',
    ],
    cluster: 'local-seo',
    hero: 'answer-box',
    variant: 'A',
    motif: 'schema-tree',
    layoutVariant: 'B',
    accentToken: 'violet',
    labels: ['GEO', 'AEO CAPSULE', 'AI CITE'],
    alt: 'Ilustrasi kotak ekstraksi jawaban mesin pencari AI yang mengutip ringkasan terstruktur dan fakta terverifikasi bisnis lokal',
    altEn: 'Illustration of an AI answer engine extraction box citing structured answer capsules and verified local business facts',
    legacyImagePath: '/images/blog/geo-aeo-bisnis-lokal-ai.svg',
  },
  {
    coverId: 'cover-24-schema-markup-jsonld-tree',
    canonicalSlug: 'schema-markup-untuk-bisnis-lokal-panduan-praktis',
    enSlug: 'schema-markup-for-local-businesses-practical-guide',
    cluster: 'local-seo',
    hero: 'schema-tree',
    variant: 'A',
    motif: 'schema-tree',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['JSON-LD', '@GRAPH', 'ENTITY'],
    alt: 'Pohon hierarki data terstruktur JSON-LD Schema.org yang menautkan LocalBusiness, Service, dan FAQPage tanpa duplikasi',
    altEn: 'Hierarchical Schema.org JSON-LD entity tree linking LocalBusiness, Service, and FAQPage nodes without duplication',
    legacyImagePath: '/images/blog/geo-aeo-bisnis-lokal-ai.svg',
  },

  // ============================================================================
  // CLUSTER 4: otomasi-dan-software -> automation (6 Bilingual Article Pairs)
  // ============================================================================
  {
    coverId: 'cover-25-wa-clinic-fnb-chat-calendar',
    canonicalSlug: 'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    enSlug: 'whatsapp-ai-automation-for-clinics-and-fnb-workflows',
    aliases: [
      'otomasi-whatsapp-ai-klinik-dan-fnb',
      'whatsapp-and-ai-automation-for-clinics-and-fnb',
      'kapan-bisnis-butuh-ai-agent-whatsapp',
      'when-your-business-needs-a-whatsapp-ai-agent',
    ],
    cluster: 'automation',
    hero: 'chat-to-calendar',
    variant: 'A',
    motif: 'wa-funnel',
    layoutVariant: 'A',
    accentToken: 'emerald',
    labels: ['WA CHAT', 'CALENDAR', 'REMINDER'],
    alt: 'Alur pesan masuk WhatsApp pelanggan yang disaring AI agent berbasis dokumen SOP dan jadwal kosong menuju admin manusia',
    altEn: 'Customer WhatsApp message stream filtered by an AI agent using SOP documents and open schedule slots for a human admin',
    legacyImagePath: '/images/blog/otomasi-whatsapp-ai-klinik-fnb.svg',
  },
  {
    coverId: 'cover-26-workflow-n8n-make-pipe',
    canonicalSlug: 'otomasi-workflow-bisnis-n8n-make-pekerjaan-repetitif',
    enSlug: 'business-workflow-automation-n8n-make-repetitive-tasks',
    cluster: 'automation',
    hero: 'webhook-pipe',
    variant: 'B',
    motif: 'pipeline-flow',
    layoutVariant: 'B',
    accentToken: 'violet',
    labels: ['TRIGGER', 'N8N / MAKE', 'SYNC DB'],
    alt: 'Pipa orkestrasi workflow otomatis menggunakan n8n dan Make untuk menyinkronkan formulir, spreadsheet, dan notifikasi tim',
    altEn: 'Automated workflow orchestration pipeline using n8n and Make to synchronize forms, spreadsheets, and team notifications',
    legacyImagePath: '/images/blog/otomasi-workflow-n8n-make.svg',
  },
  {
    coverId: 'cover-27-automation-stack-vendor-matrix',
    canonicalSlug: 'n8n-make-zapier-kode-custom-pilih-otomasi',
    enSlug: 'n8n-make-zapier-custom-code-automation-guide',
    cluster: 'automation',
    hero: 'vendor-matrix',
    variant: 'A',
    motif: 'vendor-scorecard',
    layoutVariant: 'C',
    accentToken: 'amber',
    labels: ['NO-CODE', 'SELF-HOST', 'CUSTOM JS'],
    alt: 'Matriks keputusan pemilihan arsitektur otomasi antara Zapier, Make, n8n self-hosted, dan layanan kode custom Node.js',
    altEn: 'Decision matrix comparing automation architectures across Zapier, Make, self-hosted n8n, and custom Node.js services',
    legacyImagePath: '/images/blog/otomasi-workflow-n8n-make.svg',
  },
  {
    coverId: 'cover-28-cafe-dashboard-kpi-grid',
    canonicalSlug: 'dashboard-untuk-pemilik-kafe-metrik-operasional',
    enSlug: 'dashboards-for-cafe-owners-operational-metrics',
    aliases: [
      'pindah-dari-spreadsheet-ke-software-custom',
      'moving-from-spreadsheets-to-custom-software',
    ],
    cluster: 'automation',
    hero: 'kpi-grid',
    variant: 'A',
    motif: 'roi-timeline',
    layoutVariant: 'A',
    accentToken: 'cyan',
    labels: ['HOURLY POS', 'COGS %', 'STOCK'],
    alt: 'Kisi antarmuka dashboard operasional kafe yang menampilkan grafik penjualan per jam, rasio HPP bahan, dan stok kritis',
    altEn: 'Cafe operational dashboard interface grid displaying hourly POS revenue, ingredient COGS ratio, and critical stock alerts',
    legacyImagePath: '/images/portfolio/dashboard-logistik-tangsel.svg',
  },
  {
    coverId: 'cover-29-invoice-billing-doc-table',
    canonicalSlug: 'otomasi-invoice-dan-penagihan-jasa-profesional',
    enSlug: 'invoice-and-billing-automation-for-professional-services',
    cluster: 'automation',
    hero: 'doc-to-table',
    variant: 'A',
    motif: 'pipeline-flow',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['INVOICE', 'WA REMIND', 'RECONCILE'],
    alt: 'Transformasi otomatis dokumen kontrak kerja menjadi baris tabel penagihan invoice dan jadwal pengingat jatuh tempo',
    altEn: 'Automated transformation of service contracts into structured invoice billing rows and scheduled payment reminder queues',
    legacyImagePath: '/images/blog/otomasi-workflow-n8n-make.svg',
  },
  {
    coverId: 'cover-30-webhooks-apis-event-pipe',
    canonicalSlug: 'webhook-dan-api-otomasi-antar-aplikasi-bisnis',
    enSlug: 'webhooks-and-apis-cross-app-automation-business',
    cluster: 'automation',
    hero: 'webhook-pipe',
    variant: 'A',
    motif: 'pipeline-flow',
    layoutVariant: 'D',
    accentToken: 'rose',
    labels: ['EVENT PUSH', 'REST API', '200 OK'],
    alt: 'Skema pengiriman event real-time melalui jalur webhook dan permintaan REST API antar-aplikasi operasional bisnis',
    altEn: 'Schematic of real-time event delivery through webhook pipelines and REST API requests across business applications',
    legacyImagePath: '/images/blog/cluster-automation-software.svg',
  },

  // ============================================================================
  // CLUSTER 5: biaya-dan-memilih-vendor -> pricing-vendor (5 Bilingual Pairs)
  // ============================================================================
  {
    coverId: 'cover-31-website-cost-price-tiers',
    canonicalSlug: 'berapa-biaya-bikin-website-bisnis-panduan-harga',
    enSlug: 'how-much-does-a-business-website-cost-pricing-guide',
    aliases: [
      'biaya-pembuatan-website-bisnis',
      'business-website-development-cost-guide',
      'biaya-pembuatan-website-bisnis-tangerang-selatan',
      'business-website-development-cost-south-tangerang',
    ],
    cluster: 'pricing-vendor',
    hero: 'price-tiers',
    variant: 'A',
    motif: 'cost-breakdown',
    layoutVariant: 'A',
    accentToken: 'amber',
    labels: ['LANDING', 'COMPANY', 'CUSTOM WEB'],
    alt: 'Diagram tingkatan komponen biaya pembuatan website bisnis berdasarkan kompleksitas halaman, fitur, dan integrasi sistem',
    altEn: 'Tiered cost breakdown diagram for business website development scaled by page complexity, features, and integrations',
    legacyImagePath: '/images/blog/biaya-bikin-website-bisnis.svg',
  },
  {
    coverId: 'cover-32-vibe-coding-before-after',
    canonicalSlug: 'vibe-coding-untuk-bisnis-kapan-cukup-kapan-berbahaya',
    enSlug: 'vibe-coding-for-business-when-enough-when-dangerous',
    cluster: 'pricing-vendor',
    hero: 'before-after',
    variant: 'A',
    motif: 'architecture-stack',
    layoutVariant: 'C',
    accentToken: 'rose',
    labels: ['PROTOTYPE', 'AUTH AUDIT', 'PRODUCTION'],
    alt: 'Perbandingan tahapan prototipe instan hasil vibe coding melawan arsitektur aplikasi produksi yang telah diaudit keamanannya',
    altEn: 'Stage comparison between an instant vibe-coded prototype and a security-audited production software architecture',
    legacyImagePath: '/images/blog/vibe-coding-bisnis-aman.svg',
  },
  {
    coverId: 'cover-33-maintenance-cost-wrench-calendar',
    canonicalSlug: 'biaya-rawat-website-dan-sistem-setelah-rilis',
    enSlug: 'website-and-system-maintenance-costs-after-launch',
    cluster: 'pricing-vendor',
    hero: 'wrench-calendar',
    variant: 'A',
    motif: 'roi-timeline',
    layoutVariant: 'D',
    accentToken: 'indigo',
    labels: ['DOMAIN SSL', 'CLOUD VPS', 'PATCH SLA'],
    alt: 'Ilustrasi roda gigi pemeliharaan teknis di samping kalender jadwal pembaruan keamanan, backup, dan perpanjangan server',
    altEn: 'Technical maintenance gear beside a calendar grid scheduling security patches, automated backups, and server renewals',
    legacyImagePath: '/images/blog/vibe-coding-bisnis-aman.svg',
  },
  {
    coverId: 'cover-34-choose-vendor-question-checklist',
    canonicalSlug: 'cara-memilih-jasa-pembuatan-website-tangerang-selatan',
    enSlug: 'how-to-choose-web-development-service-south-tangerang',
    cluster: 'pricing-vendor',
    hero: 'question-checklist',
    variant: 'A',
    motif: 'vendor-scorecard',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['12 CHECKS', 'REPO ACCESS', 'SLA'],
    alt: 'Diagram dua belas titik verifikasi uji tuntas untuk mengevaluasi kredibilitas vendor pembuatan website dan kepemilikan aset',
    altEn: 'Twelve due-diligence verification nodes around a web blueprint for evaluating agency credibility and asset ownership',
    legacyImagePath: '/images/blog/biaya-bikin-website-bisnis.svg',
  },
  {
    coverId: 'cover-35-monthly-ai-cost-usage-meter',
    canonicalSlug: 'biaya-operasional-bulanan-ai-agent-bisnis',
    enSlug: 'monthly-operating-costs-ai-agents-business',
    cluster: 'pricing-vendor',
    hero: 'usage-meter',
    variant: 'A',
    motif: 'cost-breakdown',
    layoutVariant: 'C',
    accentToken: 'cyan',
    labels: ['LLM TOKENS', 'WA SESSION', 'SERVER'],
    alt: 'Meteran pemakaian bulanan operasional AI agent yang merinci kuota token model bahasa, biaya percakapan WA, dan cloud',
    altEn: 'Monthly AI agent operating usage meter detailing language model token quotas, WhatsApp session fees, and cloud hosting',
    legacyImagePath: '/images/blog/cluster-cost-vendor.svg',
  },
  {
    coverId: 'cover-37-custom-software-sheet-to-app',
    canonicalSlug: 'software-custom-untuk-operasional-bisnis',
    enSlug: 'custom-software-for-business-operations',
    cluster: 'automation',
    hero: 'sheet-to-app',
    variant: 'B',
    motif: 'pipeline-flow',
    layoutVariant: 'D',
    accentToken: 'emerald',
    labels: ['FIELD INPUT', 'VALIDATION', 'SUMMARY'],
    alt: 'Diagram peralihan pencatatan operasional dari grup WhatsApp dan spreadsheet menuju modul software custom seluler',
    altEn: 'Diagram of operational logging transitioning from WhatsApp groups and spreadsheets to a mobile custom software module',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-38-own-website-form-to-wa',
    canonicalSlug: 'manfaat-punya-website-sendiri-untuk-bisnis',
    enSlug: 'benefits-of-having-your-own-business-website',
    cluster: 'web-perf',
    hero: 'form-to-wa',
    variant: 'B',
    motif: 'conversion-funnel',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['RENTED LAND', 'OWN DOMAIN', 'DIRECT WA'],
    alt: 'Diagram perbandingan bisnis di marketplace dan media sosial melawan kanal pemesanan di website milik sendiri',
    altEn: 'Comparison diagram of marketplace and social media channels versus direct ordering on your own business website',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-39-admin-workflow-chat-to-calendar',
    canonicalSlug: 'otomasi-workflow-untuk-admin-bisnis',
    enSlug: 'workflow-automation-for-business-admins',
    cluster: 'automation',
    hero: 'chat-to-calendar',
    variant: 'B',
    motif: 'pipeline-flow',
    layoutVariant: 'A',
    accentToken: 'cyan',
    labels: ['WA INBOX', 'AUTO BRIDGE', 'FOLLOW-UP'],
    alt: 'Diagram alur otomasi workflow yang menyambungkan pesan WhatsApp pelanggan ke tabel jadwal dan pengingat admin',
    altEn: 'Workflow automation diagram connecting customer WhatsApp chats to a schedule sheet and admin follow-up alerts',
    legacyImagePath: '/images/blog/otomasi-workflow-n8n-make.svg',
  },
  {
    coverId: 'cover-40-internal-ai-doc-search',
    canonicalSlug: 'sistem-ai-internal-untuk-operasional-bisnis',
    enSlug: 'internal-ai-system-for-business-operations',
    cluster: 'agentic-ai',
    hero: 'doc-search',
    variant: 'B',
    motif: 'rag-vector',
    layoutVariant: 'B',
    accentToken: 'violet',
    labels: ['SOP DOCS', 'PRICE RULES', 'DAILY BRIEF'],
    alt: 'Diagram sistem AI operasional bisnis yang menghubungkan dokumen SOP dan daftar harga ke asisten tanya-jawab',
    altEn: 'Diagram of a business operations AI system connecting SOP manuals and price tables to a staff lookup assistant',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-41-clinic-website-booking-flow',
    canonicalSlug: 'website-dan-alur-booking-untuk-klinik',
    enSlug: 'clinic-website-and-booking-flow-guide',
    cluster: 'web-perf',
    hero: 'page-checklist',
    variant: 'B',
    motif: 'conversion-funnel',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['PROCEDURE', 'PRICE TIER', 'WA SLOT'],
    alt: 'Diagram alur halaman website klinik yang menyajikan prosedur, kisaran biaya, dan jadwal dokter ke WhatsApp',
    altEn: 'Diagram of a clinic website flow presenting procedures, starting price ranges, and doctor slots to WhatsApp',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-42-contractor-portfolio-area-network',
    canonicalSlug: 'website-portofolio-untuk-kontraktor-dan-arsitek',
    enSlug: 'portfolio-website-for-contractors-and-architects',
    cluster: 'local-seo',
    hero: 'area-network',
    variant: 'B',
    motif: 'map-pins-bsd',
    layoutVariant: 'C',
    accentToken: 'cyan',
    labels: ['CASE STUDY', 'SPECS BOQ', 'SURVEY WA'],
    alt: 'Diagram website portofolio kontraktor dan studio interior yang menyaring lokasi serta anggaran sebelum survei',
    altEn: 'Diagram of a contractor and interior portfolio website qualifying location and budget before site surveys',
    legacyImagePath: '/images/blog/seo-lokal-bsd-tangerang-selatan.svg',
  },
  {
    coverId: 'cover-43-why-website-no-leads-question-checklist',
    canonicalSlug: 'kenapa-website-bisnis-sepi-pembeli',
    enSlug: 'why-your-business-website-gets-no-leads',
    cluster: 'pricing-vendor',
    hero: 'question-checklist',
    variant: 'B',
    motif: 'vendor-scorecard',
    layoutVariant: 'A',
    accentToken: 'amber',
    labels: ['MOBILE SPEED', 'CLEAR OFFER', 'DOMAIN OWN'],
    alt: 'Diagram audit halaman website bisnis untuk memeriksa kecepatan seluler, kejelasan penawaran, dan akses domain',
    altEn: 'Diagnostic audit diagram for business websites checking mobile load speed, offer clarity, and domain ownership',
    legacyImagePath: '/images/blog/biaya-bikin-website-bisnis.svg',
  },
  {
    coverId: 'cover-44-mobile-inventory-defect-tracking',
    canonicalSlug: 'sistem-pencatatan-stok-dan-barang-rusak',
    enSlug: 'mobile-inventory-temperature-and-defect-tracking',
    cluster: 'automation',
    hero: 'doc-to-table',
    variant: 'B',
    motif: 'pipeline-flow',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['CHILLER TEMP', 'DEFECT LOG', 'WA ALERT'],
    alt: 'Diagram sistem pencatatan stok harian, suhu mesin pendingin, dan barang gagal dari layar HP staf gudang',
    altEn: 'Diagram of a mobile daily stock, cold storage temperature, and defective goods logging system for staff',
    legacyImagePath: '/images/portfolio/dashboard-logistik-tangsel.svg',
  },
  {
    coverId: 'cover-45-slow-ad-landing-page-in-app-browser',
    canonicalSlug: 'kenapa-landing-page-iklan-lambat-di-hp',
    enSlug: 'why-ad-landing-pages-load-slowly-on-mobile',
    cluster: 'web-perf',
    hero: 'three-gauges',
    variant: 'B',
    motif: 'vitals-gauge',
    layoutVariant: 'C',
    accentToken: 'rose',
    labels: ['IN-APP WEB', 'FAST HTML', 'DIRECT WA'],
    alt: 'Diagram perbandingan kecepatan muat landing page iklan di dalam peramban aplikasi HP menuju WhatsApp',
    altEn: 'Comparison diagram of ad landing page load speed inside mobile social in-app browsers to WhatsApp chat',
    legacyImagePath: '/images/blog/landing-page-lambat-iklan-boncos.svg',
  },
  {
    coverId: 'cover-46-fnb-catalog-order-kpi-grid',
    canonicalSlug: 'website-katalog-dan-pesanan-usaha-kuliner',
    enSlug: 'direct-catalog-and-order-website-for-food-business',
    cluster: 'automation',
    hero: 'kpi-grid',
    variant: 'B',
    motif: 'wa-funnel',
    layoutVariant: 'B',
    accentToken: 'amber',
    labels: ['WEB MENU', 'WA ORDER', 'KITCHEN LOG'],
    alt: 'Diagram alur katalog menu website kuliner yang meneruskan format pesanan ke WhatsApp admin dan dapur',
    altEn: 'Diagram of an F&B web menu catalog routing structured order summaries to admin WhatsApp and kitchen',
    legacyImagePath: '/images/blog/otomasi-whatsapp-ai-klinik-fnb.svg',
  },
  {
    coverId: 'cover-47-pesantren-school-internal-system-shield-gate',
    canonicalSlug: 'sistem-internal-dan-website-pesantren-sekolah',
    enSlug: 'internal-systems-and-websites-for-schools',
    cluster: 'automation',
    hero: 'shield-gate',
    variant: 'B',
    motif: 'architecture-stack',
    layoutVariant: 'A',
    accentToken: 'indigo',
    labels: ['ADMISSIONS', 'DORM LOGS', 'ROLE ACCESS'],
    alt: 'Diagram pemisahan website pendaftaran santri baru dan sistem pencatatan internal pondok pesantren',
    altEn: 'Diagram separating a public school admissions website from a role-protected internal logging system',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-48-choose-web-software-vendor-matrix',
    canonicalSlug: 'cara-memilih-vendor-pembuatan-website-dan-software',
    enSlug: 'how-to-choose-a-web-and-software-vendor',
    cluster: 'pricing-vendor',
    hero: 'vendor-matrix',
    variant: 'B',
    motif: 'vendor-scorecard',
    layoutVariant: 'D',
    accentToken: 'indigo',
    labels: ['DOMAIN OWN', '30M AUDIT', 'SCOPE LOCK'],
    alt: 'Matriks seleksi vendor pembuatan website dan software berdasarkan kepemilikan domain dan audit ruang lingkup',
    altEn: 'Vendor selection matrix for website and software projects based on domain ownership and scope audits',
    legacyImagePath: '/images/blog/biaya-bikin-website-bisnis.svg',
  },
  {
    coverId: 'cover-49-mcp-wa-agent-db-crm-hub',
    canonicalSlug: 'mcp-dan-ai-agent-whatsapp-database-crm-bisnis',
    enSlug: 'mcp-and-whatsapp-ai-agent-database-crm-integration',
    cluster: 'agentic-ai',
    hero: 'mcp-hub',
    variant: 'A',
    motif: 'architecture-stack',
    layoutVariant: 'C',
    accentToken: 'cyan',
    labels: ['WA AGENT', 'MCP SERVER', 'CRM & DB'],
    alt: 'Diagram arsitektur server Model Context Protocol (MCP) yang menghubungkan AI agent WhatsApp ke database stok dan CRM bisnis',
    altEn: 'Architecture diagram of a Model Context Protocol (MCP) server connecting a WhatsApp AI agent to inventory databases and CRM',
    legacyImagePath: '/images/blog/mcp-model-context-protocol.svg',
  },
  {
    coverId: 'cover-50-agentic-commerce-tool-bus',
    canonicalSlug: 'agentic-commerce-menyiapkan-website-bisnis-untuk-ai-agent',
    enSlug: 'agentic-commerce-preparing-business-websites-for-ai-agents',
    cluster: 'agentic-ai',
    hero: 'tool-bus',
    variant: 'A',
    motif: 'conversion-funnel',
    layoutVariant: 'C',
    accentToken: 'emerald',
    labels: ['JSON-LD', 'AI AGENT', 'WA CHECKOUT'],
    alt: 'Diagram arsitektur Agentic Commerce yang menghubungkan AI agent dengan skema JSON-LD dan konfirmasi WhatsApp bisnis',
    altEn: 'Agentic Commerce architecture diagram connecting an AI agent with JSON-LD schemas and WhatsApp checkout confirmation',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-51-boarding-house-billing-reminders',
    canonicalSlug: 'sistem-tagihan-dan-pengingat-sewa-kos-otomatis',
    enSlug: 'automated-boarding-house-billing-and-rent-reminders',
    cluster: 'automation',
    hero: 'local-map',
    variant: 'A',
    motif: 'roi-timeline',
    layoutVariant: 'D',
    accentToken: 'amber',
    labels: ['DUE DATE', 'WA REMIND', 'ROOM LOG'],
    alt: 'Diagram sistem tagihan dan pengingat sewa kos otomatis via WhatsApp serta pencatatan kamar bulanan dari layar HP',
    altEn: 'Diagram of an automated boarding house billing, WhatsApp rent reminder, and mobile room status tracking system',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-52-website-price-estimator-form',
    canonicalSlug: 'form-estimasi-harga-di-website-bisnis',
    enSlug: 'how-to-add-price-estimator-on-business-website',
    cluster: 'web-perf',
    hero: 'cost-bars',
    variant: 'A',
    motif: 'cost-breakdown',
    layoutVariant: 'B',
    accentToken: 'cyan',
    labels: ['3-5 INPUTS', 'PRICE RANGE', 'WA DRAFT'],
    alt: 'Diagram form kalkulator estimasi harga di website bisnis yang meneruskan rincian spesifikasi ke pesan WhatsApp',
    altEn: 'Diagram of an interactive website price estimator form forwarding structured specification choices to WhatsApp',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-53-google-maps-website-bridge',
    canonicalSlug: 'menghubungkan-google-maps-dengan-website-bisnis',
    enSlug: 'connect-google-business-profile-to-your-website',
    cluster: 'local-seo',
    hero: 'map-card',
    variant: 'A',
    motif: 'map-pins-bsd',
    layoutVariant: 'A',
    accentToken: 'emerald',
    labels: ['GBP MAPS', 'SCHEMA WEB', 'WA BOOKING'],
    alt: 'Diagram penghubung profil Google Maps dengan halaman website resmi bisnis lokal dan tombol pesan WhatsApp',
    altEn: 'Diagram connecting a Google Business Profile map listing to an official business website and WhatsApp chat',
    legacyImagePath: '/images/blog/seo-lokal-bsd-tangerang-selatan.svg',
  },
  {
    coverId: 'cover-54-meta-google-ads-post-click-funnel',
    canonicalSlug: 'penyebab-iklan-meta-dan-google-ads-boncos',
    enSlug: 'meta-and-google-ads-not-converting-fix-web-and-whatsapp',
    cluster: 'web-perf',
    hero: 'vitals-trio',
    variant: 'A',
    motif: 'wa-funnel',
    layoutVariant: 'D',
    accentToken: 'amber',
    labels: ['AD CLICK', 'FAST PAGE', 'WA FILTER'],
    alt: 'Diagram audit alur setelah klik iklan Meta dan Google Ads dari kecepatan landing page ke chat WhatsApp',
    altEn: 'Post-click funnel audit diagram for Meta and Google Ads from mobile landing page speed to WhatsApp chat',
    legacyImagePath: '/images/blog/landing-page-lambat-iklan-boncos.svg',
  },
  {
    coverId: 'cover-55-whatsapp-follow-up-workflow-recap',
    canonicalSlug: 'cara-merapikan-follow-up-chat-whatsapp-bisnis',
    enSlug: 'how-to-organize-whatsapp-follow-ups-without-expensive-crms',
    cluster: 'automation',
    hero: 'handoff-bridge',
    variant: 'B',
    motif: 'wa-funnel',
    layoutVariant: 'C',
    accentToken: 'violet',
    labels: ['WA INQUIRY', 'LEAD LOG', 'DAY+2 ALERT'],
    alt: 'Diagram cara merapikan follow up chat WhatsApp bisnis dengan otomasi rekap prospek dan pengingat admin',
    altEn: 'Diagram of how to organize WhatsApp follow ups without expensive CRMs using automated lead reminders',
    legacyImagePath: '/images/blog/otomasi-workflow-n8n-make.svg',
  },
  {
    coverId: 'cover-56-seo-geo-aeo-local-business-strategy',
    canonicalSlug: 'strategi-seo-geo-aeo-untuk-bisnis-lokal',
    enSlug: 'seo-geo-aeo-strategy-for-local-businesses',
    cluster: 'local-seo',
    hero: 'schema-graph',
    variant: 'A',
    motif: 'schema-tree',
    layoutVariant: 'D',
    accentToken: 'emerald',
    labels: ['LOCAL SEO', 'AEO ANSWER', 'GEO AI CITE'],
    alt: 'Diagram strategi SEO GEO dan AEO untuk bisnis lokal agar muncul di Google, dikutip AI, dan chat WA',
    altEn: 'Diagram of an SEO GEO and AEO strategy for local businesses to rank on Google and get cited by AI',
    legacyImagePath: '/images/blog/geo-aeo-bisnis-lokal-ai.svg',
  },
  {
    coverId: 'cover-57-business-website-pricing-comparison',
    canonicalSlug: 'bedah-harga-website-bisnis-1-jutaan-vs-belasan-juta',
    enSlug: 'business-website-pricing-1-million-vs-10-million-rupiah',
    cluster: 'pricing-vendor',
    hero: 'price-tiers',
    variant: 'B',
    motif: 'cost-breakdown',
    layoutVariant: 'D',
    accentToken: 'emerald',
    labels: ['STARTER WEB', 'MULTI-PAGE', 'CUSTOM OPS'],
    alt: 'Diagram perbandingan ruang lingkup website bisnis dari halaman awal hingga sistem kustom di Tangerang Selatan',
    altEn: 'Diagram of business website scope comparison from starter pages to custom operational systems in South Tangerang',
    legacyImagePath: '/images/blog/biaya-bikin-website-bisnis.svg',
  },
  {
    coverId: 'cover-58-practical-ai-agents-local-business',
    canonicalSlug: 'ai-agent-untuk-bisnis-lokal-yang-benar-benar-berguna',
    enSlug: 'practical-ai-agents-for-local-businesses-what-actually-works',
    cluster: 'agentic-ai',
    hero: 'loop-steps',
    variant: 'B',
    motif: 'vendor-scorecard',
    layoutVariant: 'A',
    accentToken: 'amber',
    labels: ['SOP AGENT', 'WORKFLOW', 'HANDOFF'],
    alt: 'Diagram matriks penerapan AI agent untuk bisnis lokal antara dokumen SOP, otomasi workflow, dan admin manusia',
    altEn: 'Decision matrix diagram of AI agents for local businesses across SOP documents, workflow automation, and human admins',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-59-mobile-operations-dashboard',
    canonicalSlug: 'dashboard-pantau-operasional-bisnis-dari-hp',
    enSlug: 'track-daily-business-operations-and-reports-on-mobile',
    cluster: 'automation',
    hero: 'memory-layers',
    variant: 'B',
    motif: 'roi-timeline',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['SHIFT FORM', 'STOCK LOG', 'OWNER WA'],
    alt: 'Diagram cara pantau operasional bisnis harian dari layar HP staf cabang menuju ringkasan stok pemilik bisnis',
    altEn: 'Diagram of how to track daily business operations on mobile from branch staff shift forms to owner stock summaries',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-60-online-booking-web-whatsapp',
    canonicalSlug: 'sistem-booking-jadwal-online-tanpa-aplikasi-ribet',
    enSlug: 'online-booking-system-via-web-and-whatsapp-without-apps',
    cluster: 'automation',
    hero: 'wrench-calendar',
    variant: 'B',
    motif: 'wa-funnel',
    layoutVariant: 'D',
    accentToken: 'cyan',
    labels: ['WEB SLOT', 'AUTO LOCK', 'H-1 WA'],
    alt: 'Diagram sistem booking jadwal online via website dan pengingat WhatsApp tanpa aplikasi untuk bisnis jasa',
    altEn: 'Diagram of an online booking system via website and WhatsApp reminders without mobile app downloads for services',
    legacyImagePath: '/images/blog/otomasi-whatsapp-ai-klinik-fnb.svg',
  },
  {
    coverId: 'cover-61-automate-quotes-pdf-invoices-whatsapp',
    canonicalSlug: 'otomasi-quotation-invoice-dan-rekap-tagihan-whatsapp',
    enSlug: 'automate-quotes-pdf-invoices-and-payment-tracking-whatsapp',
    cluster: 'automation',
    hero: 'cost-bars',
    variant: 'B',
    motif: 'cost-breakdown',
    layoutVariant: 'A',
    accentToken: 'violet',
    labels: ['QUOTE PDF', 'INVOICE #', 'DP & LUNAS'],
    alt: 'Diagram alur otomasi quotation, pembuatan invoice PDF, dan pelacakan status pembayaran DP via WhatsApp',
    altEn: 'Workflow diagram of automated price quotes, PDF invoice generation, and payment tracking via WhatsApp',
    legacyImagePath: '/images/blog/otomasi-workflow-n8n-make.svg',
  },
  {
    coverId: 'cover-62-b2b-company-profile-website-vs-pdf',
    canonicalSlug: 'website-company-profile-b2b-vs-pdf-untuk-klien-korporasi',
    enSlug: 'b2b-company-profile-website-vs-pdf-for-corporate-clients',
    cluster: 'web-perf',
    hero: 'https-lock',
    variant: 'B',
    motif: 'vendor-scorecard',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['B2B DOMAIN', 'GOOGLE & AI', 'WA QUOTE'],
    alt: 'Diagram perbandingan file PDF company profile di WhatsApp melawan website company profile B2B yang terindeks Google dan AI',
    altEn: 'Comparison diagram of a WhatsApp PDF company profile versus an official B2B company profile website indexed by Google and AI',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-63-free-link-in-bio-vs-business-website',
    canonicalSlug: 'link-in-bio-gratisan-vs-website-bisnis',
    enSlug: 'free-link-in-bio-vs-business-website',
    cluster: 'web-perf',
    hero: 'vitals-trio',
    variant: 'B',
    motif: 'wa-funnel',
    layoutVariant: 'A',
    accentToken: 'cyan',
    labels: ['BIO LINKS', 'OWN DOMAIN', 'WA CONVERT'],
    alt: 'Diagram perbandingan halaman link-in-bio gratisan melawan website bisnis berdomain sendiri untuk konversi WhatsApp dan Google',
    altEn: 'Comparison diagram of a free link-in-bio button page versus a custom-domain business website for WhatsApp and SEO',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-64-manage-multiple-whatsapp-admins',
    canonicalSlug: 'cara-kelola-banyak-admin-whatsapp-bisnis-tanpa-berantakan',
    enSlug: 'manage-multiple-whatsapp-admins-without-losing-leads',
    cluster: 'automation',
    hero: 'eval-matrix',
    variant: 'B',
    motif: 'security-shield',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['1 WA NUMBER', 'SINGLE SOP', 'LEAD BOARD'],
    alt: 'Diagram alur cara kelola banyak admin WhatsApp bisnis dengan SOP terpusat, AI agent, dan rekap prospek aman',
    altEn: 'Workflow diagram showing how to manage multiple WhatsApp admins with a central SOP, AI agent, and lead tracker',
    legacyImagePath: '/images/blog/otomasi-workflow-n8n-make.svg',
  },
  {
    coverId: 'cover-65-repeat-order-loyalty-whatsapp',
    canonicalSlug: 'sistem-repeat-order-dan-member-pelanggan-via-whatsapp',
    enSlug: 'customer-repeat-order-and-loyalty-system-via-whatsapp',
    cluster: 'automation',
    hero: 'consent-flow',
    variant: 'B',
    motif: 'wa-funnel',
    layoutVariant: 'D',
    accentToken: 'emerald',
    labels: ['WA MEMBER', 'WEB POINTS', 'CYCLE ALERT'],
    alt: 'Diagram sistem repeat order dan member pelanggan via WhatsApp serta halaman web ringan tanpa aplikasi untuk bisnis lokal',
    altEn: 'Diagram of a customer repeat order and loyalty system via WhatsApp and a fast web page without mobile app downloads',
    legacyImagePath: '/images/blog/otomasi-whatsapp-ai-klinik-fnb.svg',
  },
  {
    coverId: 'cover-66-automated-feedback-google-maps-reviews',
    canonicalSlug: 'sistem-feedback-otomatis-untuk-naikkan-ulasan-google-maps',
    enSlug: 'automated-feedback-system-to-grow-google-maps-reviews',
    cluster: 'local-seo',
    hero: 'map-card',
    variant: 'B',
    motif: 'map-pins-bsd',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['QR FEEDBACK', 'WA ALERT', 'GBP REVIEW'],
    alt: 'Diagram sistem feedback otomatis lewat halaman web ringan dan WhatsApp untuk menaikkan ulasan Google Maps bisnis lokal',
    altEn: 'Diagram of an automated feedback system via a fast web page and WhatsApp to resolve issues and grow Google Maps reviews',
    legacyImagePath: '/images/blog/seo-lokal-bsd-tangerang-selatan.svg',
  },
  {
    coverId: 'cover-67-mobile-attendance-shift-reporting',
    canonicalSlug: 'sistem-absensi-dan-laporan-shift-staf-lapangan-via-hp',
    enSlug: 'mobile-attendance-and-shift-reporting-for-field-teams',
    cluster: 'automation',
    hero: 'usage-meter',
    variant: 'B',
    motif: 'pipeline-flow',
    layoutVariant: 'A',
    accentToken: 'emerald',
    labels: ['GPS CHECK-IN', 'SHIFT LOG', 'OVERTIME'],
    alt: 'Diagram sistem absensi dan laporan shift staf lapangan via HP yang mengunci waktu, lokasi, dan rekap lembur otomatis',
    altEn: 'Diagram of a mobile attendance and shift reporting system for field teams locking time, location, and overtime logs',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-68-web-ai-automation-tangsel',
    canonicalSlug: 'panduan-jasa-website-ai-agent-otomasi-tangerang-selatan',
    enSlug: 'web-development-ai-agent-automation-south-tangerang',
    cluster: 'pricing-vendor',
    hero: 'cost-meter',
    variant: 'B',
    motif: 'roi-timeline',
    layoutVariant: 'B',
    accentToken: 'emerald',
    labels: ['TAILORED WEB', 'WA AI AGENT', '100% OWNED'],
    alt: 'Diagram tahapan memilih jasa website terukur, AI agent WhatsApp, dan otomasi bisnis di Tangerang Selatan',
    altEn: 'Diagram of staged web development, WhatsApp AI agents, and business workflow automation in South Tangerang',
    legacyImagePath: '/images/blog/biaya-bikin-website-bisnis.svg',
  },
  {
    coverId: 'cover-69-fast-b2b-visual-catalog',
    canonicalSlug: 'website-katalog-visual-cepat-sub-2-detik-bisnis-b2b',
    enSlug: 'fast-sub-2-second-visual-catalog-websites-for-b2b',
    cluster: 'web-perf',
    hero: 'answer-box',
    variant: 'B',
    motif: 'conversion-funnel',
    layoutVariant: 'A',
    accentToken: 'amber',
    labels: ['LCP <2S', 'B2B CATALOG', 'WA LEAD'],
    alt: 'Perbandingan arsitektur website katalog visual B2B sub-2 detik dengan optimasi aset dinamis dan alur konversi WhatsApp',
    altEn: 'Sub-2-second B2B visual catalog web architecture showing dynamic image optimization and direct WhatsApp lead routing',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-70-internal-ai-admin-sop',
    canonicalSlug: 'internal-ai-untuk-otomasi-administrasi-dan-sop-bisnis',
    enSlug: 'internal-ai-for-admin-invoice-and-sop-automation',
    cluster: 'agentic-ai',
    hero: 'schema-tree',
    variant: 'B',
    motif: 'security-shield',
    layoutVariant: 'A',
    accentToken: 'cyan',
    labels: ['INTERNAL AI', 'GUARDRAILS', 'HITL REVIEW'],
    alt: 'Diagram arsitektur Internal AI B2B dengan guardrails RBAC, ekstraksi invoice, asisten SOP, dan tinjauan human-in-the-loop',
    altEn: 'B2B Internal AI architecture diagram with RBAC security guardrails, invoice extraction, SOP retrieval, and HITL review',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-71-b2b-sub2s-architecture',
    canonicalSlug: 'arsitektur-website-b2b-cepat-sub-2-detik-vs-template',
    enSlug: 'fast-sub-2-second-b2b-web-architecture-vs-heavy-templates',
    cluster: 'web-perf',
    hero: 'sub2s-benchmark',
    variant: 'A',
    motif: 'architecture-stack',
    layoutVariant: 'D',
    accentToken: 'violet',
    labels: ['SUB-2S SSR', 'VS TEMPLATE', 'SCHEMA GEO'],
    alt: 'Perbandingan teknis arsitektur website B2B cepat sub-2 detik berbasis SSR melawan template berat pada Core Web Vitals',
    altEn: 'Technical comparison of sub-2-second SSR B2B web architecture versus heavy template websites across Core Web Vitals',
    legacyImagePath: '/images/blog/cluster-website-performance.svg',
  },
  {
    coverId: 'cover-72-cold-chain-temp-stock-defect',
    canonicalSlug: 'sistem-pencatatan-suhu-stok-barang-gagal-bisnis-fnb-distribusi',
    enSlug: 'cold-chain-temperature-inventory-defect-tracking-system-b2b',
    cluster: 'automation',
    hero: 'cold-chain-4stage',
    variant: 'B',
    motif: 'pipeline-flow',
    layoutVariant: 'C',
    accentToken: 'violet',
    labels: ['SUHU & STOK', 'BARANG GAGAL', 'RBAC <2S'],
    alt: 'Diagram sistem pencatatan suhu pendingin, mutasi stok, dan barang gagal berbasis web mobile untuk F&B dan distribusi',
    altEn: 'Mobile-first B2B system diagram for cold-storage temperature logs, stock tracking, and defect reporting with RBAC',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-73-warehouse-ops-do-stock',
    canonicalSlug: 'sistem-manajemen-operasional-gudang-logistik-surat-jalan-b2b',
    enSlug: 'b2b-warehouse-operations-stock-delivery-note-web-system',
    cluster: 'automation',
    hero: 'warehouse-4stage',
    variant: 'A',
    motif: 'architecture-stack',
    layoutVariant: 'D',
    accentToken: 'indigo',
    labels: ['INBOUND / DO', 'STOK REAL-TIME', 'RBAC <2S'],
    alt: 'Diagram arsitektur sistem operasional gudang logistik B2B: inbound, surat jalan, stok real-time, dan RBAC',
    altEn: 'B2B warehouse web architecture diagram showing mobile inbound, delivery note check, live SKU stock, and RBAC',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-74-zero-click-geo-aeo-web',
    canonicalSlug: 'era-zero-click-search-ai-overviews-strategi-geo-web-b2b',
    enSlug: 'zero-click-search-ai-overviews-b2b-geo-web-strategy',
    cluster: 'local-seo',
    hero: 'zero-click-geo-stack',
    variant: 'B',
    motif: 'architecture-stack',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['ZERO-CLICK GEO', 'AEO & JSON-LD', 'LLMS.TXT <2S'],
    alt: 'Diagram arsitektur website B2B sub-2 detik dengan struktur AEO, JSON-LD, dan llms.txt untuk Google AI Overviews',
    altEn: 'Sub-2-second B2B web architecture diagram showing AEO capsules, JSON-LD graph, and llms.txt for AI Overviews',
    legacyImagePath: '/images/blog/cluster-local-seo.svg',
  },
  {
    coverId: 'cover-75-shadow-ai-uupdp-internal-ai',
    canonicalSlug: 'bahaya-shadow-ai-uu-pdp-solusi-internal-ai-perusahaan',
    enSlug: 'shadow-ai-data-privacy-compliance-private-internal-ai-b2b',
    cluster: 'agentic-ai',
    hero: 'shadow-ai-rbac-vault',
    variant: 'A',
    motif: 'security-shield',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['SHADOW AI', 'RBAC & UU PDP', 'INTERNAL AI'],
    alt: 'Diagram arsitektur Internal AI privat perusahaan dengan RBAC, isolasi data sensitif, dan human-in-the-loop UU PDP',
    altEn: 'Private enterprise Internal AI architecture diagram with server-side RBAC, data isolation, and human-in-the-loop',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-76-agentic-ai-vs-faq-wa',
    canonicalSlug: 'agentic-ai-vs-chatbot-faq-whatsapp-bisnis-b2b',
    enSlug: 'agentic-ai-vs-legacy-faq-chatbot-b2b-whatsapp-automation',
    cluster: 'agentic-ai',
    hero: 'agentic-wa-handover',
    variant: 'B',
    motif: 'wa-funnel',
    layoutVariant: 'D',
    accentToken: 'cyan',
    labels: ['WHATSAPP OPS', 'TOOL-CALLING', 'HANDOVER'],
    alt: 'Diagram arsitektur Agentic AI WhatsApp B2B berpagar SOP, tool-calling CRM, cek kalender, dan human handover chestaadotcom',
    altEn: 'B2B WhatsApp Agentic AI architecture with SOP guardrails, CRM tool-calling, calendar checks, and human handover routing',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-77-meta-wa-ai-policy-2026',
    canonicalSlug: 'aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
    enSlug: 'meta-whatsapp-business-api-ai-provider-policy-2026-safe-sop',
    cluster: 'agentic-ai',
    hero: 'guardrail-gate',
    variant: 'A',
    motif: 'security-shield',
    layoutVariant: 'D',
    accentToken: 'emerald',
    labels: ['META AI POLICY', 'SOP-LOCKED', 'HITL SAFE'],
    alt: 'Diagram gerbang kepatuhan aturan AI Providers Meta WhatsApp Business API 2026 dengan AI Agent terkunci SOP chestaadotcom',
    altEn: 'Meta WhatsApp Business API 2026 AI Providers compliance architecture diagram with SOP-locked guardrails and human handover',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-78-ai-agent-vs-chatbot-faq',
    canonicalSlug: 'ai-agent-whatsapp-vs-chatbot-faq-bisnis',
    enSlug: 'whatsapp-ai-agent-vs-faq-chatbot-business',
    cluster: 'agentic-ai',
    hero: 'agentic-wa-handover',
    variant: 'A',
    motif: 'wa-funnel',
    layoutVariant: 'A',
    accentToken: 'violet',
    labels: ['AI AGENT', 'VS FAQ BOT', 'SOP LOCKED'],
    alt: 'Diagram perbandingan chatbot FAQ menu tombol melawan AI Agent WhatsApp terkunci SOP dan human handover untuk efisiensi admin',
    altEn: 'Architectural comparison diagram of menu-based FAQ chatbots versus SOP-locked WhatsApp AI Agents with human handover',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-79-n8n-vs-custom-ai-agent',
    canonicalSlug: 'n8n-vs-custom-ai-agent-bisnis-indonesia',
    enSlug: 'n8n-vs-custom-ai-agent-indonesian-business',
    cluster: 'automation',
    hero: 'tool-bus',
    variant: 'B',
    motif: 'pipeline-flow',
    layoutVariant: 'B',
    accentToken: 'cyan',
    labels: ['N8N VISUAL', 'VS CUSTOM AI', 'AUDIT LOG'],
    alt: 'Diagram perbandingan workflow no-code n8n melawan arsitektur custom AI Agent dengan validasi ketat, hard stop, dan audit log',
    altEn: 'Technical comparison diagram of visual no-code n8n workflows versus custom AI Agent engineering with validation and logging',
    legacyImagePath: '/images/blog/cluster-workflow-software.svg',
  },
  {
    coverId: 'cover-80-saas-per-user-vs-custom',
    canonicalSlug: 'biaya-tersembunyi-saas-per-user-vs-software-custom',
    enSlug: 'hidden-cost-per-user-saas-vs-custom-software',
    cluster: 'pricing-vendor',
    hero: 'warehouse-4stage',
    variant: 'B',
    motif: 'cost-breakdown',
    layoutVariant: 'C',
    accentToken: 'amber',
    labels: ['PER-USER SAAS', 'VS CUSTOM', '100% OWNED'],
    alt: 'Grafik perbandingan biaya langganan software SaaS per-user melawan efisiensi sistem operasional custom tanpa lisensi kursi',
    altEn: 'Cost structure comparison chart contrasting recurring per-user SaaS subscriptions against owned custom operational software',
    legacyImagePath: '/images/blog/cluster-cost-vendor.svg',
  },
  {
    coverId: 'cover-81-ai-agent-klinik-gigi',
    canonicalSlug: 'alur-ai-agent-whatsapp-klinik-gigi-estetika',
    enSlug: 'whatsapp-ai-agent-workflow-dental-aesthetic-clinics',
    cluster: 'agentic-ai',
    hero: 'react-loop',
    variant: 'A',
    motif: 'security-shield',
    layoutVariant: 'B',
    accentToken: 'rose',
    labels: ['CLINIC 24/7', 'CALENDAR SYNC', 'MED HANDOFF'],
    alt: 'Diagram alur AI Agent WhatsApp 24 jam klinik gigi dan estetika meliputi sinkronisasi jadwal dokter, reminder H-1, eskalasi',
    altEn: '24/7 WhatsApp AI Agent workflow diagram for dental and aesthetic clinics covering calendar sync, reminders, and handoff',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
  {
    coverId: 'cover-82-ai-agent-properti-meta-ads',
    canonicalSlug: 'ai-agent-developer-agen-properti-meta-ads',
    enSlug: 'ai-agent-property-developers-meta-ads-leads',
    cluster: 'agentic-ai',
    hero: 'sub2s-benchmark',
    variant: 'B',
    motif: 'conversion-funnel',
    layoutVariant: 'C',
    accentToken: 'indigo',
    labels: ['META ADS', 'SUB-2S WEB', 'SITE VISIT'],
    alt: 'Diagram alur prospek iklan Meta Ads properti dari landing page cepat sub-2 detik menuju AI Agent WhatsApp dan jadwal survei',
    altEn: 'Property Meta Ads conversion funnel diagram linking a sub-2-second mobile catalog to WhatsApp AI Agent site visit booking',
    legacyImagePath: '/images/blog/cluster-agentic-ai.svg',
  },
];

export const ALL_CANONICAL_COVER_SPECS: CoverSpec[] = RAW_COVER_ENTRIES.map(
  (entry) => ({
    coverId: entry.coverId,
    canonicalSlug: entry.canonicalSlug,
    enSlug: entry.enSlug,
    cluster: entry.cluster,
    hero: entry.hero,
    variant: entry.variant,
    motif: entry.motif,
    layoutVariant: entry.layoutVariant,
    accentToken: entry.accentToken,
    seed: fnv1a32(entry.canonicalSlug),
    labels: entry.labels,
    alt: entry.alt,
    altEn: entry.altEn,
    overrideFile: entry.overrideFile,
    legacyImagePath: entry.legacyImagePath,
  })
);

const SLUG_TO_COVER_SPEC_MAP = new Map<string, CoverSpec>();

for (let i = 0; i < RAW_COVER_ENTRIES.length; i++) {
  const raw = RAW_COVER_ENTRIES[i];
  const spec = ALL_CANONICAL_COVER_SPECS[i];
  SLUG_TO_COVER_SPEC_MAP.set(raw.canonicalSlug.toLowerCase(), spec);
  SLUG_TO_COVER_SPEC_MAP.set(raw.enSlug.toLowerCase(), spec);
  if (raw.aliases) {
    for (const alias of raw.aliases) {
      SLUG_TO_COVER_SPEC_MAP.set(alias.toLowerCase(), spec);
    }
  }
}

/**
 * Resolves the CoverSpec for any Indonesian, English, or legacy alias blog slug.
 * If a future post is added without a pre-registered entry, deterministically
 * derives a non-colliding CoverSpec from its slug hash.
 */
export function resolveCoverSpecForSlug(
  slug: string,
  fallbackTitle = ''
): CoverSpec {
  const normalized = (slug || '').trim().toLowerCase();
  const existing = SLUG_TO_COVER_SPEC_MAP.get(normalized);
  if (existing) {
    return existing;
  }

  const seed = fnv1a32(normalized || 'default-slug');
  const heroes: CoverHeroId[] = [
    'loop-steps',
    'speed-gauge',
    'three-gauges',
    'price-tiers',
    'cost-bars',
    'usage-meter',
    'wrench-calendar',
    'chat-to-calendar',
    'page-checklist',
    'question-checklist',
    'area-network',
    'compare-two',
    'compare-frames',
    'before-after',
    'doc-to-table',
    'doc-search',
    'usb-ports',
    'kpi-grid',
    'memory-layers',
    'shield-gate',
    'eval-matrix',
    'handoff-bridge',
    'consent-flow',
    'webhook-pipe',
    'sheet-to-app',
    'map-card',
    'schema-tree',
    'answer-box',
    'form-to-wa',
    'vitals-trio',
    'https-lock',
    'vendor-matrix',
  ];
  const motifs: CoverMotifFamily[] = [
    'node-graph',
    'rag-vector',
    'security-shield',
    'pipeline-flow',
    'wa-funnel',
    'vitals-gauge',
    'conversion-funnel',
    'architecture-stack',
    'map-pins-bsd',
    'schema-tree',
    'cost-breakdown',
    'vendor-scorecard',
    'roi-timeline',
  ];
  const layouts: CoverLayoutVariant[] = ['A', 'B', 'C', 'D'];
  const accents: CoverAccentToken[] = [
    'violet',
    'cyan',
    'emerald',
    'amber',
    'rose',
    'indigo',
  ];

  const hero = heroes[seed % heroes.length];
  const variant: CoverVariant = ((seed >>> 5) & 1) === 0 ? 'A' : 'B';
  const motif = motifs[(seed >>> 7) % motifs.length];
  const layoutVariant = layouts[(seed >>> 11) % layouts.length];
  const accentToken = accents[(seed >>> 15) % accents.length];

  const cleanTitle = (fallbackTitle || normalized.replace(/-/g, ' ')).slice(0, 52);

  return {
    coverId: `cover-auto-${normalized.slice(0, 36)}`,
    canonicalSlug: normalized,
    enSlug: normalized,
    cluster: 'agentic-ai',
    hero,
    variant,
    motif,
    layoutVariant,
    accentToken,
    seed,
    labels: ['SYSTEM', 'WORKFLOW', 'METRICS'],
    alt: `Diagram teknis dan ilustrasi alur sistem untuk artikel ${cleanTitle} pada blog chestaadotcom`.slice(0, 120),
    altEn: `Technical diagram and system workflow illustration for the ${cleanTitle} guide on chestaadotcom`.slice(0, 120),
  };
}

export function getCoverSvgPathForSpec(spec: CoverSpec): string {
  if (spec.overrideFile) {
    return `/images/blog/${spec.overrideFile}`;
  }
  return `/images/blog/covers/${spec.canonicalSlug}.svg`;
}

export function getOgPngPathForPost(
  slug: string,
  locale: 'id' | 'en' = 'id'
): string {
  const cleanSlug = (slug || '').trim().toLowerCase();
  return `/images/og/${locale}/blog/${cleanSlug}.png`;
}

export function getOgSvgPathForPost(
  slug: string,
  locale: 'id' | 'en' = 'id'
): string {
  return getOgPngPathForPost(slug, locale);
}
