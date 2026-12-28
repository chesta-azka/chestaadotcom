/**
 * ============================================================================
 * BILINGUAL (ID | EN) CONTENT & SEO RESOLVER — chestaadotcom
 * ============================================================================
 * Resolves localized services, service-area pages, problem selectors, and
 * core route SEO directly from the single sources of truth:
 * - src/data/services.ts
 * - src/data/service-areas.ts (backed by src/data/areas.ts & src/data/areas.en.ts)
 */

import {
  ServiceItem,
  ProblemSelectorOption,
  ServiceCaseStudyBlueprint,
  PROBLEM_SELECTOR_OPTIONS,
  SERVICE_CASE_STUDIES,
  getServiceBySlug,
} from '../data/services';
import {
  ServiceAreaPageData,
  getServiceAreaPage,
} from '../data/service-areas';
import { LocaleCode, parseLocalizedPath } from './i18n';

export const ENGLISH_ROUTES_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Websites, AI Agents & Software in Tangsel | chestaadotcom',
    description:
      'High-speed web infrastructure (<2s), WhatsApp AI agents, internal workflow automation, and custom software for businesses in BSD, Tangsel & Greater Jakarta.',
  },
  '/portfolio': {
    title: 'Real & Sample Projects — Software & AI | chestaadotcom',
    description:
      'Real projects (client kept confidential) and sample projects by chestaadotcom: beverage recording systems, boarding school systems, and WhatsApp AI agents.',
  },
  '/case-studies': {
    title: 'Sample Case Studies & System Architecture | chestaadotcom',
    description:
      'Sample case studies that show how chestaadotcom analyzes problems, makes decisions, and weighs trade-offs across WhatsApp AI agents, dashboards, and web.',
  },
  '/blog': {
    title: 'Blog on AI Agents, Websites & Automation | chestaadotcom',
    description:
      'Practical engineering notes on AI agents, fast websites, and workflow automation for businesses in South Tangerang and Greater Jakarta by our co-founders.',
  },
  '/about': {
    title: 'About chestaadotcom — Web & AI Studio in BSD South Tangerang',
    description:
      'Meet Chesta Azka and Zeeshan, co-founders of chestaadotcom: a custom software engineering, WhatsApp AI agent, and web studio based in BSD, South Tangerang.',
  },
  '/audit-gratis': {
    title: 'Free 30-Minute B2B Workflow & AI Audit | chestaadotcom',
    description:
      'Book a free 30-minute B2B workflow audit with chestaadotcom co-founders for sub-2s web architecture, HITL Internal AI, and workflow automation in BSD.',
  },
  '/harga': {
    title: 'Solution Scope for Websites & AI Agents | chestaadotcom',
    description:
      'Tailored solution scopes and project estimation for high-speed websites (<2s), WhatsApp AI agents, custom software, and internal workflow automation in BSD.',
  },
  '/cara-kerja': {
    title: 'How We Work — Our 4-Step Delivery Process | chestaadotcom',
    description:
      'Explore our 4-step delivery process at chestaadotcom in BSD: 30-minute free workflow audit, design and prototype, build and test, and release and maintain.',
  },
  '/faq': {
    title: 'Frequently Asked Questions — Web & AI Agents | chestaadotcom',
    description:
      'Answers to 21 common questions on website pricing, WhatsApp AI agent guardrails, custom software ownership, delivery timelines, and support in Tangsel.',
  },
  '/privasi': {
    title: 'Privacy Policy & Data Protection (UU PDP) | chestaadotcom',
    description:
      'Plain-language privacy policy of chestaadotcom aligned with Indonesian Data Protection Law (UU PDP No. 27/2022): cookieless analytics and zero data selling.',
  },
  '/workflow': {
    title: 'How We Work & 4-Step Engineering Process | chestaadotcom',
    description:
      'Our 4-step engineering process at chestaadotcom in BSD, South Tangerang: 30-minute free audit, design and prototype, build and test, and release and maintain.',
  },
  '/area': {
    title: 'Service Areas in South Tangerang & Jakarta | chestaadotcom',
    description:
      'chestaadotcom serves businesses in South Tangerang, BSD City, Pamulang, Jurang Mangu, and Lebak Bulus for website development, software, and AI agents.',
  },
};

export const INDONESIAN_ROUTES_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Jasa Website, AI Agent & Software di Tangsel | chestaadotcom',
    description:
      'Infrastruktur website cepat (<2 detik), AI agent WhatsApp, otomasi workflow internal, dan software custom untuk efisiensi bisnis di BSD, Tangsel & Jabodetabek.',
  },
  '/portfolio': {
    title: 'Proyek Nyata & Contoh Proyek Sistem | chestaadotcom',
    description:
      'Daftar proyek nyata (klien dirahasiakan) dan contoh proyek chestaadotcom: sistem brand minuman, pondok pesantren, gudang logistik, dan AI agent di Tangsel.',
  },
  '/case-studies': {
    title: 'Studi Kasus Contoh & Arsitektur Sistem | chestaadotcom',
    description:
      'Contoh studi kasus yang memperlihatkan cara chestaadotcom menganalisis masalah, mengambil keputusan, dan menimbang kompromi teknis di Tangerang Selatan.',
  },
  '/blog': {
    title: 'Blog AI Agent, Website & Otomasi Bisnis | chestaadotcom',
    description:
      'Panduan praktis dari Chesta Azka dan Zeeshan seputar software custom, AI agent WhatsApp, otomasi workflow, dan pembuatan website cepat di Tangerang Selatan.',
  },
  '/about': {
    title: 'Tentang chestaadotcom — Chesta Azka & Zeeshan | BSD',
    description:
      'Kenali Chesta Azka (Arsitektur, Produk, Teknologi) dan Zeeshan (Operasional, Client Success), co-founder studio rekayasa chestaadotcom di BSD, Tangsel.',
  },
  '/audit-gratis': {
    title: 'Audit Gratis 30 Menit Alur Kerja & Otomasi B2B | chestaadotcom',
    description:
      'Jadwalkan audit gratis 30 menit bersama Co-Founder chestaadotcom untuk arsitektur web <2 detik, Internal AI HITL, dan otomasi workflow B2B di Tangsel.',
  },
  '/harga': {
    title: 'Model Solusi & Termin Kerja B2B Tangsel | chestaadotcom',
    description:
      'Solusi Terukur Sesuai Skala Bisnis: website <2 detik, Internal AI & software custom tanpa biaya per-user. Termin DP 50%/50% & 100% aset milikmu. Audit gratis.',
  },
  '/cara-kerja': {
    title: 'Cara Kerja & Proses Pengerjaan 4 Langkah | chestaadotcom',
    description:
      'Pelajari empat langkah kerja chestaadotcom di BSD, Tangerang Selatan: audit gratis 30 menit, rancang dan prototipe, bangun dan uji, serta rilis dan rawat.',
  },
  '/faq': {
    title: 'FAQ B2B: Kepemilikan Kode, DP & AI Agent | chestaadotcom',
    description:
      'Jawaban resmi 23 pertanyaan B2B: 100% kepemilikan kode, termin DP 50%/50%, tanpa biaya per-user, guardrails Internal AI, serta jadwal Audit Gratis 30 Menit.',
  },
  '/privasi': {
    title: 'Kebijakan Privasi & Pelindungan Data (UU PDP) | chestaadotcom',
    description:
      'Kebijakan privasi chestaadotcom dalam bahasa lugas sesuai UU PDP No. 27 Tahun 2022: analitik tanpa cookie, tidak ada cookie dari situs, dan tanpa jual data.',
  },
  '/workflow': {
    title: 'Alur Kerja Teknis & Tahap Implementasi | chestaadotcom',
    description:
      'Empat langkah kerja teknis chestaadotcom di BSD, Tangsel: audit gratis 30 menit, rancang dan prototipe, bangun dan uji, serta rilis dan rawat bersama timmu.',
  },
  '/area': {
    title: 'Area Layanan Tangerang Selatan & Jakarta | chestaadotcom',
    description:
      'chestaadotcom melayani jasa pembuatan website, software custom, dan AI agent di Tangerang Selatan, BSD City, Pamulang, Jurang Mangu, dan Lebak Bulus.',
  },
};

export const ENGLISH_HOME_FAQS = [
  {
    question: 'What is the difference between a standard chatbot and an AI agent?',
    answer:
      'A standard chatbot only replies with pre-written FAQ text. An AI agent understands free-form conversation, uses real tools like your calendar, spreadsheets, and database, completes tasks from start to finish (such as booking a slot or logging a lead), and reports back to your team.',
  },
  {
    question: 'How is the investment for website and AI agent development structured?',
    answer:
      'Every project is scoped based on your technical architecture, system integrations, and targeted operational ROI. We start with a free 30-minute audit on WhatsApp directly with our co-founders to map the most cost-effective solution for your business scale.',
  },
  {
    question: 'What happens if a customer asks something outside our SOP?',
    answer:
      'Every agent is built with strict action guardrails and human handover. Sensitive requests, complaints, or out-of-scope questions are immediately handed over to your human team with a conversation summary, and every action is recorded in an audit log.',
  },
  {
    question: 'How long does development take?',
    answer:
      'A simple landing page takes days. AI agents, workflow automation, and custom web applications usually take weeks depending on your scope; we give the exact estimate after the free audit.',
  },
  {
    question: 'Is our customer data secure?',
    answer:
      'Yes. Your data stays yours—you can store it in your own Google Sheets, database, or server, and domain and hosting are registered in your own name.',
  },
  {
    question: 'Can small businesses without existing software start with a simple setup?',
    answer:
      'Yes. Many businesses start with a single high-impact workflow—such as answering WhatsApp inquiries and logging bookings to Google Sheets—and add an operational dashboard later as operations grow.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We are based in BSD, South Tangerang, serving South Tangerang, BSD City, Pamulang, Jurang Mangu, Lebak Bulus, and Greater Jakarta, with online collaboration and scheduled in-person meetings in South Tangerang.',
  },
];

const ENGLISH_PROBLEM_SELECTOR_OVERRIDES: Record<string, Partial<ProblemSelectorOption>> = {
  'chat-numpuk': {
    questionChip: 'Customer questions pile up on WhatsApp',
    situationDetail:
      'Your admins spend hours answering the same opening hours, price lists, and schedule slot checks over and over.',
    recommendationNote:
      'An AI Agent reads free-form messages, checks your calendar or database, and locks reservations automatically 24/7.',
  },
  'iklan-boncos': {
    questionChip: 'Ads are running but few visitors click chat',
    situationDetail:
      'Google or Meta Ads clicks keep costing money, but your landing page opens slowly on mobile or the offer structure is unclear.',
    recommendationNote:
      'A static, lightweight landing page with a clear offer hierarchy and pre-formatted WhatsApp button.',
  },
  'rekap-manual': {
    questionChip: 'Order recaps & reports are still copy-pasted manually',
    situationDetail:
      'Order data is scattered across chats, Google Forms, and multiple spreadsheet files, causing frequent input errors and slow recaps.',
    recommendationNote:
      'Workflow automation connects your forms, Google Sheets, and WhatsApp notifications without manual re-typing.',
  },
  'spreadsheet-mentok': {
    questionChip: 'Operational spreadsheets are hitting their limits',
    situationDetail:
      'Your business has grown to multiple staff or branches, requiring role permissions, approval workflows, and a custom dashboard.',
    recommendationNote:
      'Custom software and web applications engineered around your exact operational SOPs and database structure.',
  },
};

export function getLocalizedProblemSelectorOptions(
  localeOrPathname: string = 'id'
): ProblemSelectorOption[] {
  const { locale } =
    localeOrPathname === 'en' || localeOrPathname === 'id'
      ? { locale: localeOrPathname as LocaleCode }
      : parseLocalizedPath(localeOrPathname);

  if (locale !== 'en') return PROBLEM_SELECTOR_OPTIONS;
  return PROBLEM_SELECTOR_OPTIONS.map((item) => {
    const override = ENGLISH_PROBLEM_SELECTOR_OVERRIDES[item.id];
    return override ? { ...item, ...override } : item;
  });
}

const ENGLISH_SERVICE_CASE_STUDIES_OVERRIDES: Record<string, Partial<ServiceCaseStudyBlueprint>> = {
  'wa-concierge-klinik': {
    sector: 'Sample project · Healthcare & Dental Clinic',
    title: 'WhatsApp Clinic Concierge (Sample Project)',
    problem:
      'Patients message in the evening asking about practice hours, scaling prices, and doctor slots while the clinic admin is off duty.',
    built:
      'WhatsApp AI agent that reads clinic FAQ and price documents, checks Google Calendar slots, books appointments, and hands over medical questions.',
    resultPlaceholder:
      'Design target: initial reply under 10 seconds, zero double-booking on the same slot.',
  },
  'dashboard-kafe': {
    sector: 'Sample project · Cafe & Multi-Channel F&B',
    title: 'Cafe Order & Inventory Dashboard (Sample Project)',
    problem:
      'Orders from dine-in, WhatsApp, and delivery apps are recorded separately, causing daily revenue recaps and raw stock checks to fall behind.',
    built:
      'Custom web app uniting order queues, automatic recipe stock deductions, low-stock WhatsApp alerts, and daily sales reports.',
    resultPlaceholder:
      'Design target: closing recap finished in under 5 minutes without manual re-typing.',
  },
  'lead-properti': {
    sector: 'Sample project · Property Agency',
    title: 'Property Lead Assistant (Sample Project)',
    problem:
      'Evening ad leads go cold before morning follow-up, and agents spend hours filtering casual browsers from serious buyers.',
    built:
      'AI agent + workflow that asks 4 polite qualification questions, logs leads to CRM/Sheets, and notifies the assigned agent on WhatsApp.',
    resultPlaceholder:
      'Design target: initial reply under 15 seconds and every lead logged with a complete summary.',
  },
  'pemroses-dokumen': {
    sector: 'Sample project · Professional Services',
    title: 'AI Document Processor: data extraction with human review',
    problem:
      'Admin teams manually re-type data from invoices and forms into spreadsheets, which is slow and prone to errors.',
    built:
      'A system that reads documents, extracts key columns into tables, flags low-confidence data, and requests human review before data is used.',
    resultPlaceholder:
      'Design target: low-confidence data always flagged, human approval before final table entry, and every correction logged.',
  },
};

export function getLocalizedServiceCaseStudies(
  localeOrPathname: string = 'id'
): Record<string, ServiceCaseStudyBlueprint> {
  const { locale } =
    localeOrPathname === 'en' || localeOrPathname === 'id'
      ? { locale: localeOrPathname as LocaleCode }
      : parseLocalizedPath(localeOrPathname);

  if (locale !== 'en') return SERVICE_CASE_STUDIES;
  const localized: Record<string, ServiceCaseStudyBlueprint> = {};
  for (const [key, value] of Object.entries(SERVICE_CASE_STUDIES)) {
    const override = ENGLISH_SERVICE_CASE_STUDIES_OVERRIDES[key];
    localized[key] = override ? { ...value, ...override } : value;
  }
  return localized;
}

export function getLocalizedService(service: ServiceItem, localeOrPathname: string): ServiceItem;
export function getLocalizedService(
  serviceOrSlug: ServiceItem | string | undefined,
  localeOrPathname: string
): ServiceItem | undefined;
export function getLocalizedService(
  serviceOrSlug: ServiceItem | string | undefined,
  localeOrPathname: string
): ServiceItem | undefined {
  if (!serviceOrSlug) return undefined;
  const { locale } =
    localeOrPathname === 'en' || localeOrPathname === 'id'
      ? { locale: localeOrPathname as LocaleCode }
      : parseLocalizedPath(localeOrPathname);

  const slug = typeof serviceOrSlug === 'string' ? serviceOrSlug : serviceOrSlug.slug;
  return getServiceBySlug(slug, locale);
}

export function getLocalizedServiceAreaPage(
  page: ServiceAreaPageData,
  localeOrPathname: string
): ServiceAreaPageData;
export function getLocalizedServiceAreaPage(
  serviceSlug: string,
  areaSlug: string,
  localeOrPathname: string
): ServiceAreaPageData | undefined;
export function getLocalizedServiceAreaPage(
  pageOrServiceSlug: ServiceAreaPageData | string,
  localeOrAreaSlug: string,
  maybeLocale?: string
): ServiceAreaPageData | undefined {
  let serviceSlug: string;
  let areaSlug: string;
  let localeOrPathname: string;

  if (typeof pageOrServiceSlug === 'string') {
    serviceSlug = pageOrServiceSlug;
    areaSlug = localeOrAreaSlug;
    localeOrPathname = maybeLocale || 'id';
  } else {
    serviceSlug = pageOrServiceSlug.serviceSlug;
    areaSlug = pageOrServiceSlug.areaSlug;
    localeOrPathname = localeOrAreaSlug;
  }

  const { locale } =
    localeOrPathname === 'en' || localeOrPathname === 'id'
      ? { locale: localeOrPathname as LocaleCode }
      : parseLocalizedPath(localeOrPathname);

  return getServiceAreaPage(serviceSlug, areaSlug, locale);
}
