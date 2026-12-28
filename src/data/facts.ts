import { SITE_METADATA } from './seo-metadata';
import { REAL_PROJECTS_EXPERIENCE } from './experience';
import { getAllServices } from './services';

export const REAL_PROJECTS_EXPERIENCE_SUMMARY = {
  count: REAL_PROJECTS_EXPERIENCE.length,
  confidentialityNoteId: 'Semua proyek nyata dikerjakan dengan standar kerahasiaan klien.',
  confidentialityNoteEn: 'All real projects are executed with client confidentiality standards.',
};

const CANONICAL_SERVICES = getAllServices();

/**
 * Single source of truth for verified chestaadotcom facts (`data/facts`).
 * All editorial content, founder notes, case study references, and stack claims
 * must align with these verified facts.
 */
export const CHESTAA_FACTS = {
  brandName: SITE_METADATA.brandName,
  siteUrl: SITE_METADATA.siteUrl,
  startingPriceRp: 0,
  startingPriceFormatted: 'Solusi Terukur Sesuai Skala Bisnis',
  founders: [
    {
      name: 'Chesta Azka',
      role: 'Co-founder (Arsitektur, Produk, Teknologi)',
      background: 'Menulis kode sejak 2021; memimpin rekayasa website cepat (<2 detik), Internal AI guardrails, dan software operasional custom.',
    },
    {
      name: 'Zeeshan',
      role: 'Co-founder (Operasional & Client Success)',
      background: 'Memimpin komunikasi, perencanaan alur kerja, audit gratis 30 menit, dan keberhasilan operasional klien.',
    },
  ],
  location: {
    area: 'BSD, Tangerang Selatan, Banten',
    corridor: 'BSD City — Bintaro — Alam Sutera — Pamulang — Jurang Mangu — Tangerang Selatan — Lebak Bulus — Jakarta Selatan — Jabodetabek',
  },
  contact: {
    whatsapp: '+62 821-2544-7232',
    whatsappUrl: 'https://wa.me/6282125447232',
    instagram: '@chestaadotcom',
    instagramUrl: 'https://instagram.com/chestaadotcom',
    email: 'chestacode@gmail.com',
  },
  verifiedExperienceCount: REAL_PROJECTS_EXPERIENCE_SUMMARY.count,
  verifiedExperienceConfidential: REAL_PROJECTS_EXPERIENCE_SUMMARY.confidentialityNoteId,
  verifiedExperience: REAL_PROJECTS_EXPERIENCE,
  services: CANONICAL_SERVICES.map((s) => ({
    id: s.slug,
    slugId: s.slug,
    slugEn: s.enSlug,
    pricingModel: 'Solusi Terukur Sesuai Skala Bisnis',
  })),
  /**
   * Verified core stack offered and documented by chestaadotcom in official service specs.
   */
  verifiedCoreCapabilities: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'WhatsApp Cloud API',
    'OpenAI & Gemini APIs',
    'PostgreSQL / Supabase / Drizzle ORM',
    'Docker & Vercel Edge',
  ],
};
