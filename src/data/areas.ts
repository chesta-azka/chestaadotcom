/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH: data/areas — chestaadotcom
 * ============================================================================
 * 5 Indexable Areas (indexable: true):
 * - tangerang-selatan
 * - bsd-city
 * - pamulang
 * - jurang-mangu
 * - lebak-bulus
 *
 * 5 Prepared Non-Indexable Areas (indexable: false, noindex, out of sitemap/footer/hub):
 * - alam-sutera
 * - bintaro
 * - gading-serpong
 * - serpong
 * - ciputat
 */

import type { ServiceSlug } from './services';

export type IndexableAreaSlug =
  | 'tangerang-selatan'
  | 'bsd-city'
  | 'pamulang'
  | 'jurang-mangu'
  | 'lebak-bulus';

export type NonIndexableAreaSlug =
  | 'alam-sutera'
  | 'bintaro'
  | 'gading-serpong'
  | 'serpong'
  | 'ciputat';

export type ExtendedAreaSlug =
  | 'serpong-utara'
  | 'setu'
  | 'ciputat-timur'
  | 'pondok-aren'
  | 'pondok-cabe'
  | 'pondok-ranji'
  | 'summarecon-serpong'
  | 'cisauk'
  | 'pagedangan'
  | 'ciledug'
  | 'karang-tengah'
  | 'karawaci'
  | 'kota-tangerang'
  | 'cinere'
  | 'depok'
  | 'cilandak'
  | 'tb-simatupang'
  | 'pondok-indah'
  | 'kebayoran-lama'
  | 'jakarta-selatan';

export const NON_INDEXABLE_AREA_SLUGS: NonIndexableAreaSlug[] = [
  'alam-sutera',
  'bintaro',
  'gading-serpong',
  'serpong',
  'ciputat',
];

export type AreaSlug =
  | IndexableAreaSlug
  | NonIndexableAreaSlug
  | ExtendedAreaSlug;

export interface AreaDefinition {
  slug: AreaSlug;
  name: string;
  nameEn: string;
  shortName: string;
  regionLabel: string;
  regionLabelEn: string;
  indexable: boolean;
  isBaseArea?: boolean;
  factsSummaryId: string;
  factsSummaryEn: string;
  typicalBusinessesId: string[];
  typicalBusinessesEn: string[];
  nearbySlugs: AreaSlug[];
  targetPhrases: {
    website: string[];
    aiAgent: string[];
  };
  ogImageKey: string;
}

export interface AreaQuickCheck {
  cocokKalau: string;
  mulaiDari: string;
  harga: string;
}

export interface LocalScenario {
  label: string; // "Contoh skenario" / "Example scenario"
  title: string;
  businessType: string;
  challenge: string;
  solution: string;
  expectedOutcome: string;
}

export interface LocalFAQ {
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface ProcessStepSummary {
  stepNumber: string;
  title: string;
  sentence: string;
}

export interface ServiceAreaPageData {
  serviceSlug: 'pembuatan-website' | 'ai-agent';
  serviceName: string;
  areaSlug: AreaSlug;
  areaName: string;
  indexable: boolean;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  quickSummary: string; // 40-60 words direct answer
  cekCepat: AreaQuickCheck;
  localContextHeading: string;
  localContextParagraphs: string[];
  businessMixList: string[];
  scenarios: [LocalScenario, LocalScenario];
  collaborationHeading: string;
  collaborationParagraphs: string[];
  processSteps: [
    ProcessStepSummary,
    ProcessStepSummary,
    ProcessStepSummary,
    ProcessStepSummary
  ];
  priceHeading: string;
  priceCopy: string;
  priceNote: {
    startingPrice: string;
    timeline: string;
    note: string;
  };
  relatedProjectSlugs: string[];
  relatedBlogSlug: string;
  faqs: [LocalFAQ, LocalFAQ, LocalFAQ];
  updatedAt: string;
  ogImageKey: string;
}

export const AREAS: Record<AreaSlug, AreaDefinition> = {
  'tangerang-selatan': {
    slug: 'tangerang-selatan',
    name: 'Tangerang Selatan',
    nameEn: 'South Tangerang',
    shortName: 'Tangsel',
    regionLabel: 'Kota Tangerang Selatan, Banten',
    regionLabelEn: 'South Tangerang City, Banten',
    indexable: true,
    isBaseArea: true,
    factsSummaryId:
      'Kota di Provinsi Banten yang terdiri dari tujuh kecamatan dengan kawasan permukiman, kawasan kampus, dan koridor komersial.',
    factsSummaryEn:
      'A city in Banten Province spanning seven districts with residential neighborhoods, campus areas, and commercial corridors.',
    typicalBusinessesId: [
      'Klinik dan praktik medis',
      'Kafe dan restoran',
      'Bimbingan belajar (bimbel)',
      'Properti dan kontraktor',
      'Jasa profesional',
      'Toko online',
    ],
    typicalBusinessesEn: [
      'Clinics and medical practices',
      'Cafes and restaurants',
      'Tutoring centers (bimbel)',
      'Property and contractors',
      'Professional services',
      'Online shops',
    ],
    nearbySlugs: ['bsd-city', 'serpong', 'pamulang', 'ciputat', 'pondok-aren'],
    targetPhrases: {
      website: [
        'jasa pembuatan website Tangerang Selatan',
        'website untuk bisnis di Tangsel',
      ],
      aiAgent: ['AI agent untuk bisnis di Tangerang Selatan'],
    },
    ogImageKey: 'ogAreaTangerangSelatan',
  },

  'bsd-city': {
    slug: 'bsd-city',
    name: 'BSD City',
    nameEn: 'BSD City',
    shortName: 'BSD',
    regionLabel: 'BSD City, Serpong, Tangerang Selatan',
    regionLabelEn: 'BSD City, Serpong, South Tangerang',
    indexable: true,
    isBaseArea: true,
    factsSummaryId:
      'Kawasan di Serpong, Tangerang Selatan dengan AEON Mall BSD City, The Breeze, dan ICE BSD serta koridor komersial dan kawasan perkantoran.',
    factsSummaryEn:
      'An area in Serpong, South Tangerang featuring AEON Mall BSD City, The Breeze, and ICE BSD alongside commercial corridors and office districts.',
    typicalBusinessesId: [
      'Klinik',
      'Kafe dan restoran',
      'Jasa profesional',
      'Properti',
      'Kontraktor',
    ],
    typicalBusinessesEn: [
      'Clinics',
      'Cafes and restaurants',
      'Professional services',
      'Property',
      'Contractors',
    ],
    nearbySlugs: ['serpong', 'tangerang-selatan', 'gading-serpong', 'alam-sutera', 'pamulang'],
    targetPhrases: {
      website: [
        'jasa pembuatan website BSD City',
        'website untuk klinik dan restoran di BSD',
      ],
      aiAgent: ['AI agent WhatsApp untuk bisnis di BSD City'],
    },
    ogImageKey: 'ogAreaBsdCity',
  },

  pamulang: {
    slug: 'pamulang',
    name: 'Pamulang',
    nameEn: 'Pamulang',
    shortName: 'Pamulang',
    regionLabel: 'Kecamatan Pamulang, Tangerang Selatan',
    regionLabelEn: 'Pamulang District, South Tangerang',
    indexable: true,
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan tempat Universitas Pamulang berada, dengan kawasan permukiman, kawasan kampus, dan koridor komersial.',
    factsSummaryEn:
      'A district in South Tangerang City where Universitas Pamulang is located, featuring residential neighborhoods, campus areas, and commercial corridors.',
    typicalBusinessesId: [
      'Kos-kosan',
      'Kafe dan restoran',
      'Bimbel',
      'Toko online',
      'Klinik',
    ],
    typicalBusinessesEn: [
      'Boarding houses (kos-kosan)',
      'Cafes and restaurants',
      'Tutoring centers (bimbel)',
      'Online shops',
      'Clinics',
    ],
    nearbySlugs: ['ciputat', 'tangerang-selatan', 'bsd-city', 'serpong', 'lebak-bulus'],
    targetPhrases: {
      website: [
        'jasa pembuatan website Pamulang',
        'website untuk usaha kos-kosan di Pamulang',
      ],
      aiAgent: ['AI agent WhatsApp untuk bisnis di Pamulang'],
    },
    ogImageKey: 'ogAreaPamulang',
  },

  'jurang-mangu': {
    slug: 'jurang-mangu',
    name: 'Jurang Mangu',
    nameEn: 'Jurang Mangu',
    shortName: 'Jurang Mangu',
    regionLabel: 'Kelurahan Jurang Mangu, Pondok Aren, Tangerang Selatan',
    regionLabelEn: 'Jurang Mangu Subdistrict, Pondok Aren, South Tangerang',
    indexable: true,
    factsSummaryId:
      'Kelurahan di Kecamatan Pondok Aren, Kota Tangerang Selatan dengan kawasan permukiman dan usaha harian warga.',
    factsSummaryEn:
      'A subdistrict in Pondok Aren District, South Tangerang City with residential neighborhoods and daily local businesses.',
    typicalBusinessesId: [
      'Klinik',
      'Kafe dan restoran',
      'Kontraktor',
      'Bimbel',
    ],
    typicalBusinessesEn: [
      'Clinics',
      'Cafes and restaurants',
      'Contractors',
      'Tutoring centers (bimbel)',
    ],
    nearbySlugs: ['pondok-aren', 'bintaro', 'ciputat', 'tangerang-selatan', 'pamulang'],
    targetPhrases: {
      website: [
        'jasa pembuatan website Jurang Mangu',
        'website untuk jasa renovasi di Jurang Mangu',
      ],
      aiAgent: ['AI agent untuk klinik dan praktik dokter di Jurang Mangu'],
    },
    ogImageKey: 'ogAreaJurangMangu',
  },

  'lebak-bulus': {
    slug: 'lebak-bulus',
    name: 'Lebak Bulus',
    nameEn: 'Lebak Bulus',
    shortName: 'Lebak Bulus',
    regionLabel: 'Kelurahan Lebak Bulus, Cilandak, Jakarta Selatan',
    regionLabelEn: 'Lebak Bulus Subdistrict, Cilandak, South Jakarta',
    indexable: true,
    factsSummaryId:
      'Kelurahan di Jakarta Selatan tempat Stasiun MRT Lebak Bulus berada, berbatasan dekat dengan Tangerang Selatan.',
    factsSummaryEn:
      'A subdistrict in South Jakarta home to Lebak Bulus MRT Station, bordering closely with South Tangerang.',
    typicalBusinessesId: [
      'Kafe dan restoran',
      'Jasa profesional',
      'Toko online',
      'Klinik',
    ],
    typicalBusinessesEn: [
      'Cafes and restaurants',
      'Professional services',
      'Online shops',
      'Clinics',
    ],
    nearbySlugs: ['ciputat', 'pamulang', 'bintaro', 'pondok-aren', 'tangerang-selatan'],
    targetPhrases: {
      website: [
        'jasa pembuatan website Lebak Bulus',
        'website untuk kafe dan jasa profesional di Lebak Bulus',
      ],
      aiAgent: ['AI agent WhatsApp untuk bisnis di Lebak Bulus'],
    },
    ogImageKey: 'ogAreaLebakBulus',
  },

  'alam-sutera': {
    slug: 'alam-sutera',
    name: 'Alam Sutera',
    nameEn: 'Alam Sutera',
    shortName: 'Alam Sutera',
    regionLabel: 'Kawasan di perbatasan Tangerang Selatan dan Kota Tangerang',
    regionLabelEn: 'Area on the border of South Tangerang and Tangerang City',
    indexable: false,
    factsSummaryId:
      'Kawasan di perbatasan Tangerang Selatan dan Kota Tangerang dengan koridor komersial dan kawasan permukiman.',
    factsSummaryEn:
      'An area on the border of South Tangerang and Tangerang City featuring commercial corridors and residential neighborhoods.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Jasa profesional', 'Properti'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Professional services', 'Property'],
    nearbySlugs: ['serpong', 'bsd-city', 'gading-serpong', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  bintaro: {
    slug: 'bintaro',
    name: 'Bintaro',
    nameEn: 'Bintaro',
    shortName: 'Bintaro',
    regionLabel: 'Kawasan di perbatasan Tangerang Selatan dan Jakarta Selatan',
    regionLabelEn: 'Area on the border of South Tangerang and South Jakarta',
    indexable: false,
    factsSummaryId:
      'Kawasan di perbatasan Tangerang Selatan dan Jakarta Selatan dengan kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'An area on the border of South Tangerang and South Jakarta with residential neighborhoods and commercial corridors.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Kontraktor', 'Jasa profesional'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Contractors', 'Professional services'],
    nearbySlugs: ['pondok-aren', 'jurang-mangu', 'ciputat', 'lebak-bulus', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'gading-serpong': {
    slug: 'gading-serpong',
    name: 'Gading Serpong',
    nameEn: 'Gading Serpong',
    shortName: 'Gading Serpong',
    regionLabel: 'Gading Serpong, Kabupaten Tangerang',
    regionLabelEn: 'Gading Serpong, Tangerang Regency',
    indexable: false,
    factsSummaryId:
      'Kawasan di Kabupaten Tangerang yang berdekatan dengan Serpong dan BSD City, mencakup koridor komersial dan kawasan permukiman.',
    factsSummaryEn:
      'An area in Tangerang Regency adjacent to Serpong and BSD City, encompassing commercial corridors and residential neighborhoods.',
    typicalBusinessesId: ['Kafe dan restoran', 'Klinik', 'Toko online', 'Jasa profesional'],
    typicalBusinessesEn: ['Cafes and restaurants', 'Clinics', 'Online shops', 'Professional services'],
    nearbySlugs: ['bsd-city', 'serpong', 'alam-sutera', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  serpong: {
    slug: 'serpong',
    name: 'Serpong',
    nameEn: 'Serpong',
    shortName: 'Serpong',
    regionLabel: 'Kecamatan Serpong, Tangerang Selatan',
    regionLabelEn: 'Serpong District, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan yang mencakup kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'A district in South Tangerang City covering residential neighborhoods and commercial corridors.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Jasa profesional', 'Kontraktor'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Professional services', 'Contractors'],
    nearbySlugs: ['bsd-city', 'tangerang-selatan', 'alam-sutera', 'gading-serpong', 'pamulang'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  ciputat: {
    slug: 'ciputat',
    name: 'Ciputat',
    nameEn: 'Ciputat',
    shortName: 'Ciputat',
    regionLabel: 'Kecamatan Ciputat, Tangerang Selatan',
    regionLabelEn: 'Ciputat District, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan dengan kawasan permukiman dan usaha harian warga.',
    factsSummaryEn:
      'A district in South Tangerang City with residential neighborhoods and daily local businesses.',
    typicalBusinessesId: ['Kafe dan restoran', 'Bimbel', 'Toko online', 'Kos-kosan'],
    typicalBusinessesEn: ['Cafes and restaurants', 'Tutoring centers (bimbel)', 'Online shops', 'Boarding houses'],
    nearbySlugs: ['pamulang', 'tangerang-selatan', 'lebak-bulus', 'pondok-aren', 'bintaro'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'serpong-utara': {
    slug: 'serpong-utara',
    name: 'Serpong Utara',
    nameEn: 'North Serpong',
    shortName: 'Serpong Utara',
    regionLabel: 'Kecamatan Serpong Utara, Tangerang Selatan',
    regionLabelEn: 'North Serpong District, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan dengan kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'A district in South Tangerang City with residential neighborhoods and commercial corridors.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Jasa profesional', 'Toko online'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Professional services', 'Online shops'],
    nearbySlugs: ['alam-sutera', 'serpong', 'bsd-city', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  setu: {
    slug: 'setu',
    name: 'Setu',
    nameEn: 'Setu',
    shortName: 'Setu',
    regionLabel: 'Kecamatan Setu, Tangerang Selatan',
    regionLabelEn: 'Setu District, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan dengan kawasan permukiman, kontraktor, dan usaha harian.',
    factsSummaryEn:
      'A district in South Tangerang City with residential neighborhoods, contractors, and daily businesses.',
    typicalBusinessesId: ['Kontraktor', 'Toko online', 'Kafe dan restoran', 'Kos-kosan'],
    typicalBusinessesEn: ['Contractors', 'Online shops', 'Cafes and restaurants', 'Boarding houses'],
    nearbySlugs: ['serpong', 'pamulang', 'bsd-city', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'ciputat-timur': {
    slug: 'ciputat-timur',
    name: 'Ciputat Timur',
    nameEn: 'East Ciputat',
    shortName: 'Ciputat Timur',
    regionLabel: 'Kecamatan Ciputat Timur, Tangerang Selatan',
    regionLabelEn: 'East Ciputat District, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan yang berbatasan dekat dengan Jakarta Selatan.',
    factsSummaryEn:
      'A district in South Tangerang City bordering closely with South Jakarta.',
    typicalBusinessesId: ['Kos-kosan', 'Bimbel', 'Klinik', 'Kafe dan restoran'],
    typicalBusinessesEn: ['Boarding houses', 'Tutoring centers', 'Clinics', 'Cafes and restaurants'],
    nearbySlugs: ['ciputat', 'lebak-bulus', 'pamulang', 'pondok-aren', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'pondok-aren': {
    slug: 'pondok-aren',
    name: 'Pondok Aren',
    nameEn: 'Pondok Aren',
    shortName: 'Pondok Aren',
    regionLabel: 'Kecamatan Pondok Aren, Tangerang Selatan',
    regionLabelEn: 'Pondok Aren District, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kecamatan di Kota Tangerang Selatan yang mencakup kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'A district in South Tangerang City covering residential neighborhoods and commercial corridors.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Jasa profesional', 'Kontraktor'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Professional services', 'Contractors'],
    nearbySlugs: ['bintaro', 'jurang-mangu', 'ciputat', 'tangerang-selatan', 'serpong'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'pondok-cabe': {
    slug: 'pondok-cabe',
    name: 'Pondok Cabe',
    nameEn: 'Pondok Cabe',
    shortName: 'Pondok Cabe',
    regionLabel: 'Kelurahan Pondok Cabe, Pamulang, Tangerang Selatan',
    regionLabelEn: 'Pondok Cabe Subdistrict, Pamulang, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kelurahan di Kecamatan Pamulang, Kota Tangerang Selatan dengan kawasan permukiman dan usaha warga.',
    factsSummaryEn:
      'A subdistrict in Pamulang District, South Tangerang City with residential neighborhoods and local businesses.',
    typicalBusinessesId: ['Toko online', 'Kafe dan restoran', 'Bimbel', 'Kontraktor'],
    typicalBusinessesEn: ['Online shops', 'Cafes and restaurants', 'Tutoring centers', 'Contractors'],
    nearbySlugs: ['pamulang', 'ciputat', 'lebak-bulus', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'pondok-ranji': {
    slug: 'pondok-ranji',
    name: 'Pondok Ranji',
    nameEn: 'Pondok Ranji',
    shortName: 'Pondok Ranji',
    regionLabel: 'Kelurahan Pondok Ranji, Ciputat Timur, Tangerang Selatan',
    regionLabelEn: 'Pondok Ranji Subdistrict, East Ciputat, South Tangerang',
    indexable: false,
    factsSummaryId:
      'Kelurahan di Kecamatan Ciputat Timur, Kota Tangerang Selatan dengan kawasan permukiman.',
    factsSummaryEn:
      'A subdistrict in East Ciputat District, South Tangerang City with residential neighborhoods.',
    typicalBusinessesId: ['Kafe dan restoran', 'Kos-kosan', 'Klinik', 'Jasa profesional'],
    typicalBusinessesEn: ['Cafes and restaurants', 'Boarding houses', 'Clinics', 'Professional services'],
    nearbySlugs: ['ciputat', 'bintaro', 'pondok-aren', 'jurang-mangu', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'summarecon-serpong': {
    slug: 'summarecon-serpong',
    name: 'Summarecon Serpong',
    nameEn: 'Summarecon Serpong',
    shortName: 'Summarecon Serpong',
    regionLabel: 'Summarecon Serpong, Kabupaten Tangerang',
    regionLabelEn: 'Summarecon Serpong, Tangerang Regency',
    indexable: false,
    factsSummaryId:
      'Kawasan di Kabupaten Tangerang dengan koridor komersial dan kawasan permukiman.',
    factsSummaryEn:
      'An area in Tangerang Regency featuring commercial corridors and residential neighborhoods.',
    typicalBusinessesId: ['Kafe dan restoran', 'Klinik', 'Properti', 'Jasa profesional'],
    typicalBusinessesEn: ['Cafes and restaurants', 'Clinics', 'Property', 'Professional services'],
    nearbySlugs: ['gading-serpong', 'bsd-city', 'serpong', 'alam-sutera'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  cisauk: {
    slug: 'cisauk',
    name: 'Cisauk',
    nameEn: 'Cisauk',
    shortName: 'Cisauk',
    regionLabel: 'Kecamatan Cisauk, Kabupaten Tangerang',
    regionLabelEn: 'Cisauk District, Tangerang Regency',
    indexable: false,
    factsSummaryId:
      'Wilayah di Kabupaten Tangerang yang berbatasan dekat dengan BSD City dan Serpong.',
    factsSummaryEn:
      'An area in Tangerang Regency bordering closely with BSD City and Serpong.',
    typicalBusinessesId: ['Kos-kosan', 'Toko online', 'Kafe dan restoran', 'Kontraktor'],
    typicalBusinessesEn: ['Boarding houses', 'Online shops', 'Cafes and restaurants', 'Contractors'],
    nearbySlugs: ['bsd-city', 'serpong', 'tangerang-selatan', 'gading-serpong'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  pagedangan: {
    slug: 'pagedangan',
    name: 'Pagedangan',
    nameEn: 'Pagedangan',
    shortName: 'Pagedangan',
    regionLabel: 'Kecamatan Pagedangan, Kabupaten Tangerang',
    regionLabelEn: 'Pagedangan District, Tangerang Regency',
    indexable: false,
    factsSummaryId:
      'Wilayah di Kabupaten Tangerang di sekitar kawasan BSD City dan Gading Serpong.',
    factsSummaryEn:
      'An area in Tangerang Regency around BSD City and Gading Serpong.',
    typicalBusinessesId: ['Kafe dan restoran', 'Properti', 'Klinik', 'Jasa profesional'],
    typicalBusinessesEn: ['Cafes and restaurants', 'Property', 'Clinics', 'Professional services'],
    nearbySlugs: ['bsd-city', 'gading-serpong', 'serpong', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  ciledug: {
    slug: 'ciledug',
    name: 'Ciledug',
    nameEn: 'Ciledug',
    shortName: 'Ciledug',
    regionLabel: 'Kecamatan Ciledug, Kota Tangerang',
    regionLabelEn: 'Ciledug District, Tangerang City',
    indexable: false,
    factsSummaryId:
      'Wilayah di Kota Tangerang yang berbatasan dekat dengan Pondok Aren, Tangerang Selatan.',
    factsSummaryEn:
      'An area in Tangerang City bordering closely with Pondok Aren, South Tangerang.',
    typicalBusinessesId: ['Toko online', 'Klinik', 'Kafe dan restoran', 'Bimbel'],
    typicalBusinessesEn: ['Online shops', 'Clinics', 'Cafes and restaurants', 'Tutoring centers'],
    nearbySlugs: ['pondok-aren', 'bintaro', 'alam-sutera', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'karang-tengah': {
    slug: 'karang-tengah',
    name: 'Karang Tengah',
    nameEn: 'Karang Tengah',
    shortName: 'Karang Tengah',
    regionLabel: 'Kecamatan Karang Tengah, Kota Tangerang',
    regionLabelEn: 'Karang Tengah District, Tangerang City',
    indexable: false,
    factsSummaryId:
      'Wilayah di Kota Tangerang dengan kawasan permukiman dan usaha harian.',
    factsSummaryEn:
      'An area in Tangerang City with residential neighborhoods and daily businesses.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Toko online', 'Kontraktor'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Online shops', 'Contractors'],
    nearbySlugs: ['alam-sutera', 'pondok-aren', 'bintaro', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  karawaci: {
    slug: 'karawaci',
    name: 'Karawaci',
    nameEn: 'Karawaci',
    shortName: 'Karawaci',
    regionLabel: 'Karawaci, Kota Tangerang',
    regionLabelEn: 'Karawaci, Tangerang City',
    indexable: false,
    factsSummaryId:
      'Wilayah di Kota Tangerang dengan kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'An area in Tangerang City with residential neighborhoods and commercial corridors.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Jasa profesional', 'Kos-kosan'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Professional services', 'Boarding houses'],
    nearbySlugs: ['gading-serpong', 'alam-sutera', 'bsd-city', 'serpong'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'kota-tangerang': {
    slug: 'kota-tangerang',
    name: 'Kota Tangerang',
    nameEn: 'Tangerang City',
    shortName: 'Kota Tangerang',
    regionLabel: 'Kota Tangerang, Banten',
    regionLabelEn: 'Tangerang City, Banten',
    indexable: false,
    factsSummaryId:
      'Kota di Provinsi Banten yang berbatasan langsung dengan Tangerang Selatan.',
    factsSummaryEn:
      'A city in Banten Province bordering directly with South Tangerang.',
    typicalBusinessesId: ['Jasa profesional', 'Klinik', 'Toko online', 'Kontraktor'],
    typicalBusinessesEn: ['Professional services', 'Clinics', 'Online shops', 'Contractors'],
    nearbySlugs: ['alam-sutera', 'gading-serpong', 'pondok-aren', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  cinere: {
    slug: 'cinere',
    name: 'Cinere',
    nameEn: 'Cinere',
    shortName: 'Cinere',
    regionLabel: 'Kecamatan Cinere, Kota Depok',
    regionLabelEn: 'Cinere District, Depok City',
    indexable: false,
    factsSummaryId:
      'Wilayah di Kota Depok yang berbatasan dekat dengan Tangerang Selatan dan Jakarta Selatan.',
    factsSummaryEn:
      'An area in Depok City bordering closely with South Tangerang and South Jakarta.',
    typicalBusinessesId: ['Klinik', 'Kafe dan restoran', 'Kontraktor', 'Bimbel'],
    typicalBusinessesEn: ['Clinics', 'Cafes and restaurants', 'Contractors', 'Tutoring centers'],
    nearbySlugs: ['lebak-bulus', 'pamulang', 'ciputat', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  depok: {
    slug: 'depok',
    name: 'Kota Depok',
    nameEn: 'Depok City',
    shortName: 'Depok',
    regionLabel: 'Kota Depok, Jawa Barat',
    regionLabelEn: 'Depok City, West Java',
    indexable: false,
    factsSummaryId:
      'Kota di sebelah selatan Jakarta yang berbatasan dengan Tangerang Selatan dan Jakarta Selatan.',
    factsSummaryEn:
      'A city south of Jakarta bordering South Tangerang and South Jakarta.',
    typicalBusinessesId: ['Kos-kosan', 'Bimbel', 'Toko online', 'Kafe dan restoran'],
    typicalBusinessesEn: ['Boarding houses', 'Tutoring centers', 'Online shops', 'Cafes and restaurants'],
    nearbySlugs: ['pamulang', 'ciputat', 'lebak-bulus', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  cilandak: {
    slug: 'cilandak',
    name: 'Cilandak',
    nameEn: 'Cilandak',
    shortName: 'Cilandak',
    regionLabel: 'Kecamatan Cilandak, Jakarta Selatan',
    regionLabelEn: 'Cilandak District, South Jakarta',
    indexable: false,
    factsSummaryId:
      'Wilayah di Jakarta Selatan yang mencakup kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'An area in South Jakarta covering residential neighborhoods and commercial corridors.',
    typicalBusinessesId: ['Jasa profesional', 'Klinik', 'Kafe dan restoran', 'Properti'],
    typicalBusinessesEn: ['Professional services', 'Clinics', 'Cafes and restaurants', 'Property'],
    nearbySlugs: ['lebak-bulus', 'ciputat', 'bintaro', 'pondok-aren'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'tb-simatupang': {
    slug: 'tb-simatupang',
    name: 'TB Simatupang',
    nameEn: 'TB Simatupang',
    shortName: 'TB Simatupang',
    regionLabel: 'TB Simatupang, Jakarta Selatan',
    regionLabelEn: 'TB Simatupang, South Jakarta',
    indexable: false,
    factsSummaryId:
      'Wilayah di Jakarta Selatan dengan kawasan perkantoran dan jasa profesional.',
    factsSummaryEn:
      'An area in South Jakarta featuring office districts and professional services.',
    typicalBusinessesId: ['Jasa profesional', 'Properti', 'Kontraktor', 'Klinik'],
    typicalBusinessesEn: ['Professional services', 'Property', 'Contractors', 'Clinics'],
    nearbySlugs: ['lebak-bulus', 'ciputat', 'bintaro', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'pondok-indah': {
    slug: 'pondok-indah',
    name: 'Pondok Indah',
    nameEn: 'Pondok Indah',
    shortName: 'Pondok Indah',
    regionLabel: 'Pondok Indah, Jakarta Selatan',
    regionLabelEn: 'Pondok Indah, South Jakarta',
    indexable: false,
    factsSummaryId:
      'Wilayah di Jakarta Selatan dengan kawasan permukiman dan koridor komersial.',
    factsSummaryEn:
      'An area in South Jakarta with residential neighborhoods and commercial corridors.',
    typicalBusinessesId: ['Klinik', 'Jasa profesional', 'Kafe dan restoran', 'Properti'],
    typicalBusinessesEn: ['Clinics', 'Professional services', 'Cafes and restaurants', 'Property'],
    nearbySlugs: ['lebak-bulus', 'bintaro', 'pondok-aren', 'ciputat'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'kebayoran-lama': {
    slug: 'kebayoran-lama',
    name: 'Kebayoran Lama',
    nameEn: 'Kebayoran Lama',
    shortName: 'Kebayoran Lama',
    regionLabel: 'Kebayoran Lama, Jakarta Selatan',
    regionLabelEn: 'Kebayoran Lama, South Jakarta',
    indexable: false,
    factsSummaryId:
      'Wilayah di Jakarta Selatan yang berdekatan dengan Bintaro dan Lebak Bulus.',
    factsSummaryEn:
      'An area in South Jakarta adjacent to Bintaro and Lebak Bulus.',
    typicalBusinessesId: ['Toko online', 'Klinik', 'Kafe dan restoran', 'Kontraktor'],
    typicalBusinessesEn: ['Online shops', 'Clinics', 'Cafes and restaurants', 'Contractors'],
    nearbySlugs: ['bintaro', 'lebak-bulus', 'pondok-aren', 'jurang-mangu'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },

  'jakarta-selatan': {
    slug: 'jakarta-selatan',
    name: 'Jakarta Selatan',
    nameEn: 'South Jakarta',
    shortName: 'Jaksel',
    regionLabel: 'Jakarta Selatan, DKI Jakarta',
    regionLabelEn: 'South Jakarta, DKI Jakarta',
    indexable: false,
    factsSummaryId:
      'Wilayah di DKI Jakarta yang berbatasan langsung dengan Tangerang Selatan dan Kota Depok.',
    factsSummaryEn:
      'An administrative city in DKI Jakarta bordering directly with South Tangerang and Depok City.',
    typicalBusinessesId: ['Jasa profesional', 'Klinik', 'Kafe dan restoran', 'Properti'],
    typicalBusinessesEn: ['Professional services', 'Clinics', 'Cafes and restaurants', 'Property'],
    nearbySlugs: ['lebak-bulus', 'bintaro', 'ciputat', 'tangerang-selatan'],
    targetPhrases: { website: [], aiAgent: [] },
    ogImageKey: 'ogDefault',
  },
};

export const INDEXABLE_AREA_SLUGS: IndexableAreaSlug[] = [
  'tangerang-selatan',
  'bsd-city',
  'pamulang',
  'jurang-mangu',
  'lebak-bulus',
];

// ============================================================================
// INDONESIAN AREA PAGES (10 INDEXABLE PAGES WITH 650+ WORDS EACH + 10 PREPARED)
// ============================================================================
export const SERVICE_AREA_PAGES_ID: ServiceAreaPageData[] = [
  // 1A. PEMBUATAN WEBSITE — TANGERANG SELATAN
  {
    serviceSlug: 'pembuatan-website',
    serviceName: 'Pembuatan website dan landing page',
    areaSlug: 'tangerang-selatan',
    areaName: 'Tangerang Selatan',
    indexable: true,
    eyebrow: 'Pembuatan website · Tangerang Selatan',
    metaTitle: 'Jasa Pembuatan Website di Tangerang Selatan | chestaadotcom',
    metaDescription:
      'Pembuatan website dan landing page untuk klinik, kafe, bimbel, dan bisnis di Tangerang Selatan. Cepat dibuka di HP, siap iklan, sesuai skala usaha.',
    h1: 'Jasa pembuatan website untuk bisnis di Tangerang Selatan',
    quickSummary:
      'Layanan jasa pembuatan website Tangerang Selatan dari chestaadotcom membantu praktik dokter, klinik kecantikan, kafe, bimbel, properti, jasa profesional, dan toko online UMKM memiliki halaman yang cepat dibuka di HP dan jelas menawarkan apa. Solusi Terukur Sesuai Skala Bisnis tergantung kompleksitas, dengan proses kerja online maupun tatap muka sesuai kesepakatan.',
    cekCepat: {
      cocokKalau:
        'Kamu menjalankan bisnis di wilayah Tangerang Selatan yang ingin calon pelanggan langsung menghubungi lewat WhatsApp atau melakukan booking tanpa bingung mencari informasi.',
      mulaiDari:
        'Audit gratis 30 menit untuk melihat halaman yang sudah ada, tujuan bisnismu, dan pesaing di sekitarmu sebelum kamu membayar apa pun.',
      harga:
        'Landing page sesuai skala usaha tergantung kompleksitas; company profile dan web custom dihitung setelah audit gratis.',
    },
    localContextHeading: 'Kenapa bisnis di Tangerang Selatan butuh website yang jelas dan cepat',
    localContextParagraphs: [
      'Tangerang Selatan adalah kota di Provinsi Banten yang berbatasan langsung dengan Jakarta Selatan, Depok, Kota Tangerang, dan Kabupaten Tangerang. Wilayahnya terbagi ke dalam tujuh kecamatan—Serpong, Serpong Utara, Setu, Pamulang, Ciputat, Ciputat Timur, dan Pondok Aren—yang membentuk campuran kawasan perumahan, kampus, dan pusat komersial. Karena letaknya yang saling terhubung, warga umumnya mencari layanan harian maupun jasa profesional langsung dari layar HP saat sedang berada di rumah atau dalam perjalanan.',
      'Di ketujuh kecamatan tersebut, umumnya tumbuh berbagai jenis usaha seperti praktik dokter dan klinik, klinik kecantikan, kafe dan restoran, bimbingan belajar, agen properti, jasa profesional, hingga toko online UMKM. Ketika seseorang mencari layanan di Google atau mengklik iklan media sosial, mereka biasanya membandingkan beberapa pilihan dalam waktu singkat. Jika halaman yang dibuka lambat, tulisannya berputar-putar, atau nomor kontaknya sulit ditemukan, calon pelanggan cenderung langsung menutup halaman tersebut.',
      'Membangun website untuk bisnis di Tangsel bukan soal membuat tampilan yang rumit, melainkan menyusun informasi agar pertanyaan utama calon pelanggan terjawab sebelum mereka bertanya. Halaman yang statis, ringan, dan rapi di HP membantu pengunjung memahami layanan apa yang kamu tawarkan, berapa kisaran harganya, di mana lokasimu, dan tombol mana yang harus ditekan untuk memesan jadwal atau berkonsultasi lewat WhatsApp.',
    ],
    businessMixList: [
      'Praktik dokter, dokter gigi, dan klinik kesehatan keluarga di kawasan perumahan',
      'Klinik kecantikan dan perawatan yang mengandalkan booking jadwal',
      'Kafe dan restoran yang membutuhkan halaman menu, jam buka, dan peta lokasi',
      'Lembaga bimbingan belajar (bimbel) dan kursus di sekitar kawasan kampus dan sekolah',
      'Agen properti, jasa profesional, dan toko online UMKM di tujuh kecamatan Tangerang Selatan',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Kafe baru yang dicari lewat peta dan media sosial',
        businessType: 'Kafe & Tempat Makan di Tangerang Selatan',
        challenge:
          'Orang biasanya mencari kafe terdekat di Google Maps lalu memeriksa Instagram sebelum memutuskan datang. Sering kali calon pengunjung batal mampir karena daftar menu, kisaran harga, jam buka, dan titik peta tersebar di banyak unggahan yang sulit dibuka di HP.',
        solution:
          'Satu website kecil yang ringan berisi daftar menu yang mudah dibaca di layar HP, jam buka terkini, penunjuk peta, serta tombol WhatsApp untuk tanya ketersediaan tempat atau pesan lebih dulu.',
        expectedOutcome:
          'Halaman tersebut menjawab ketiga hal yang dicari pengunjung sekaligus, sehingga orang yang menemukan kafe di peta bisa langsung datang atau menghubungi lewat WhatsApp.',
      },
      {
        label: 'Contoh skenario',
        title: 'Praktik dokter gigi dengan halaman per layanan',
        businessType: 'Praktik Dokter Gigi & Klinik di Tangerang Selatan',
        challenge:
          'Calon pasien yang ingin periksa gigi umumnya ingin tahu kisaran biaya scaling atau pemasangan behel serta jam praktik dokter sebelum menghubungi admin klinik.',
        solution:
          'Website dengan halaman terpisah per layanan (seperti scaling, tambal, atau behel) yang memuat penjelasan tindakan, harga mulai dari, jadwal praktik, dan tombol booking via WhatsApp.',
        expectedOutcome:
          'Calon pasien mendapatkan gambaran biaya dan jadwal yang jelas sejak awal, lalu mengirim pesan WhatsApp dengan pilihan layanan yang sudah spesifik.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Tangerang Selatan',
    collaborationParagraphs: [
      'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani bisnis di seluruh Tangerang Selatan serta Jabodetabek. Pekerjaan sehari-hari seperti pengiriman materi, diskusi struktur halaman, dan peninjauan prototipe kami jalankan secara online lewat WhatsApp dan video call supaya praktis bagi waktumu.',
      'Apabila kamu lebih nyaman berdiskusi secara langsung untuk membahas alur bisnis di awal proyek, pertemuan tatap muka di area Tangerang Selatan bisa dijadwalkan sesuai kesepakatan bersama. Setiap proyek dikerjakan langsung oleh Chesta Azka (arsitektur, produk, teknologi) dan Zeeshan (operasional dan client success) melalui empat langkah kerja yang terukur.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami melihat tujuan bisnismu di Tangerang Selatan, memeriksa halaman atau media sosial yang sudah ada, dan memetakan pesaing di sekitarmu.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu meninjau susunan halaman, tulisan penawaran, dan tampilan awalnya terlebih dahulu sebelum website dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Website dibangun secara statis agar cepat, gambarnya dioptimasi, lalu diuji langsung di layar HP serta di PageSpeed Insights.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Halaman tayang di atas domain dan hosting milikmu sendiri, lalu dipantau dan disesuaikan setelah data pengunjung mulai masuk.',
      },
    ],
    priceHeading: 'Harga dan cakupan pembuatan website di Tangerang Selatan',
    priceCopy:
      'Solusi B2B & UMKM untuk landing page, tergantung kompleksitas. Biaya naik kalau jumlah halaman, fitur (misalnya booking atau pembayaran), atau integrasi bertambah. Angka pastinya kami sampaikan setelah audit gratis 30 menit, sebelum kamu membayar apa pun. Landing page sederhana biasanya selesai dalam hitungan hari, sedangkan website dengan banyak halaman atau fitur membutuhkan hitungan minggu. Domain dan hosting didaftarkan atas namamu sendiri.',
    priceNote: {
      startingPrice: 'Solusi B2B & UMKM',
      timeline: 'Hitungan hari untuk landing page sederhana; estimasi pasti setelah audit',
      note: 'Domain dan hosting terdaftar atas namamu sendiri.',
    },
    relatedProjectSlugs: ['landing-klinik-estetika', 'chestaa-v2'],
    relatedBlogSlug: 'berapa-biaya-bikin-website-bisnis-panduan-harga',
    faqs: [
      {
        question: 'Apakah harga untuk bisnis di Tangerang Selatan berbeda?',
        answer:
          'Tidak berbeda. Pembuatan website dan landing page tetap sesuai skala bisnis Anda, tergantung kompleksitas halaman dan fitur yang kamu butuhkan. Rincian biayanya kami sampaikan secara terbuka setelah audit gratis 30 menit, sebelum kamu membayar apa pun.',
      },
      {
        question: 'Apakah kita harus bertemu langsung?',
        answer:
          'Tidak wajib. Seluruh proses mulai dari audit, peninjauan rancangan, hingga rilis bisa dijalankan secara online lewat WhatsApp dan video call, atau tatap muka di area Tangerang Selatan sesuai kesepakatan.',
      },
      {
        question: 'Siapa yang memegang domain dan akses hosting setelah website selesai?',
        answer:
          'Domain dan hosting didaftarkan langsung atas namamu sehingga sepenuhnya menjadi milikmu. Akses kami hanya sebatas yang diperlukan untuk membangun serta merawat sistem, dan akses tersebut dicabut saat proyek atau kontrak rawat berakhir.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaTangerangSelatan',
  },

  // 1B. AI AGENT — TANGERANG SELATAN
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'tangerang-selatan',
    areaName: 'Tangerang Selatan',
    indexable: true,
    eyebrow: 'AI agent · Tangerang Selatan',
    metaTitle: 'Jasa AI Agent Bisnis di Tangerang Selatan | chestaadotcom',
    metaDescription:
      'AI agent untuk bisnis di Tangerang Selatan: balas WhatsApp, cek jadwal klinik atau bimbel, buat booking, dan follow-up otomatis. Audit gratis 30 menit.',
    h1: 'Jasa AI agent untuk bisnis di Tangerang Selatan',
    quickSummary:
      'Layanan AI agent untuk bisnis di Tangerang Selatan dari chestaadotcom membantu klinik kecantikan, praktik dokter, bimbel, kafe, properti, dan UMKM membalas pesan WhatsApp, mengecek jadwal di kalender, serta mencatat data ke database atau spreadsheet secara otomatis. Dilengkapi batas tindakan dan serah ke staf manusia, dengan biaya yang dihitung setelah audit gratis 30 menit.',
    cekCepat: {
      cocokKalau:
        'Timmu di Tangerang Selatan setiap hari menjawab pertanyaan chat yang sama berulang kali, sering menerima pesan malam hari, atau masih menyalin data booking dari WhatsApp ke spreadsheet secara manual.',
      mulaiDari:
        'Audit gratis 30 menit untuk memetakan percakapan berulang di bisnismu dan menentukan alur mana yang layak diserahkan ke agent.',
      harga:
        'Biaya dihitung setelah audit gratis 30 menit sesuai jumlah tool, aturan bisnis, dan volume pesan, sebelum kamu membayar apa pun.',
    },
    localContextHeading: 'Kenapa bisnis di Tangerang Selatan butuh AI agent yang bisa bertindak',
    localContextParagraphs: [
      'Di Kota Tangerang Selatan yang mencakup tujuh kecamatan—Serpong, Serpong Utara, Setu, Pamulang, Ciputat, Ciputat Timur, dan Pondok Aren—sebagian besar komunikasi antara warga dan pelaku usaha berlangsung lewat WhatsApp. Baik di kawasan perumahan, sekitar kampus, maupun pusat komersial, calon pelanggan umumnya mengirim pesan di luar jam kerja kantor, misalnya sepulang kerja atau pada malam hari ketika admin sudah beristirahat.',
      'Bisnis seperti klinik kecantikan, praktik dokter, bimbingan belajar, kafe, agen properti, dan toko online UMKM biasanya menghadapi pola pertanyaan harian yang serupa: menanyakan ketersediaan jam layanan, rincian biaya, kuota kelas, atau jadwal survei. Ketika pesan baru terbalas keesokan paginya, sebagian calon pelanggan sudah berpindah ke tempat lain. Di sisi lain, admin juga menghabiskan banyak waktu untuk menyalin nama, nomor telepon, dan pilihan jadwal dari chat ke dalam spreadsheet satu per satu.',
      'Berbeda dari chatbot biasa yang hanya membalas dari daftar jawaban kaku, AI agent memahami maksud percakapan pelanggan, memakai tool seperti kalender, database, atau CRM, lalu mengerjakan tugasnya sampai tuntas. Jika pelanggan menanyakan hal di luar aturan atau membutuhkan penanganan khusus manusia, agent langsung menyerahkan percakapan tersebut ke stafmu lengkap dengan ringkasan konteksnya.',
    ],
    businessMixList: [
      'Klinik kecantikan dan praktik dokter yang melayani booking jadwal perawatan harian',
      'Lembaga bimbingan belajar (bimbel) dan kursus yang menerima pendaftaran siswa baru',
      'Kafe, restoran, dan toko online UMKM dengan pertanyaan menu serta pesanan berulang',
      'Agen properti dan jasa profesional di wilayah Tangerang Selatan',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Klinik kecantikan yang menerima chat booking di malam hari',
        businessType: 'Klinik Kecantikan di Tangerang Selatan',
        challenge:
          'Calon pasien sering mengirim pesan malam hari seperti "besok jam 4 bisa facial?" saat admin klinik sudah selesai bertugas, sehingga pesan baru terjawab esok pagi dan jadwal terapis harus dicek manual.',
        solution:
          'AI agent yang terhubung ke WhatsApp Business dan kalender terapis untuk menjawab pertanyaan perawatan, memeriksa slot kosong pada jam yang diminta, membuat booking, mencatatnya di CRM, dan mengirim pengingat H-1.',
        expectedOutcome:
          'Pesan malam hari langsung terlayani sampai jadwal terkunci di kalender, sementara staf klinik cukup melihat daftar booking yang sudah tercatat rapi keesokan paginya.',
      },
      {
        label: 'Contoh skenario',
        title: 'Bimbingan belajar (bimbel) saat musim pendaftaran kelas baru',
        businessType: 'Bimbingan Belajar di Tangerang Selatan',
        challenge:
          'Orang tua dan calon siswa menanyakan jadwal kelas, rincian biaya per jenjang, dan sisa kuota secara bersamaan di WhatsApp, membuat admin kewalahan mengumpulkan data pendaftar satu per satu.',
        solution:
          'AI agent yang menjawab jadwal, biaya, dan kuota kelas sesuai aturan terbaru, mengumpulkan data siswa dari percakapan, mencatatnya ke tabel pendaftaran, lalu menyerahkan ke admin untuk proses konfirmasi pembayaran.',
        expectedOutcome:
          'Calon pendaftar mendapat informasi kelas dengan cepat dan admin menerima data siswa yang sudah lengkap untuk tahap pembayaran.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Tangerang Selatan',
    collaborationParagraphs: [
      'Karena chestaadotcom berbasis di BSD, Tangerang Selatan, kami melayani bisnis di seluruh kecamatan Tangerang Selatan dan Jabodetabek dengan alur komunikasi yang ringkas. Diskusi pemetaan aturan, pengujian percakapan, hingga pemantauan log dapat dilakukan secara online melalui WhatsApp dan video call.',
      'Jika diperlukan diskusi langsung untuk memetakan alur kerja tim adminmu di lapangan, kami juga dapat bertemu tatap muka di area Tangerang Selatan sesuai kesepakatan. Pengalaman kami mencakup sistem chat berbasis AI, API gateway pintar, dan pemroses dokumen berbasis AI, yang kami terapkan melalui empat langkah kerja berikut.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memetakan percakapan dan tugas berulang di bisnismu, lalu menyampaikan secara jujur mana yang layak diserahkan ke agent dan mana yang sebaiknya tetap ditangani manusia.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu memeriksa contoh alur percakapan serta daftar aturan tindakan yang boleh dan tidak boleh dilakukan agent sebelum sistem dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Agent dihubungkan ke WhatsApp Business serta tool yang kamu pakai, lalu diuji menggunakan percakapan nyata termasuk pertanyaan sulit dan permintaan di luar aturan.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Setelah berjalan, kami memantau log tindakan, memperbaiki jawaban yang kurang tepat, dan menyesuaikan aturan seiring pemakaian timmu.',
      },
    ],
    priceHeading: 'Harga dan cakupan AI agent di Tangerang Selatan',
    priceCopy:
      'Biaya AI agent dihitung setelah audit gratis 30 menit, karena bergantung pada jumlah tool yang terhubung (seperti kalender, spreadsheet, atau database), banyaknya aturan bisnis, dan volume pesan harian. Kamu menerima rincian angka dan cakupan kerjanya sebelum membayar apa pun. Pembuatan sistem dan AI agent umumnya memakan waktu dalam hitungan minggu, dengan estimasi waktu pasti yang kami sampaikan setelah audit.',
    priceNote: {
      startingPrice: 'Dihitung setelah audit gratis',
      timeline: 'Hitungan minggu; estimasi pasti setelah audit 30 menit',
      note: 'Data bisnismu tetap milikmu; akses dicabut saat proyek atau kontrak rawat berakhir.',
    },
    relatedProjectSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedBlogSlug: 'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    faqs: [
      {
        question: 'Apakah AI agent cocok untuk bisnis kecil dengan satu atau dua admin?',
        answer:
          'Cocok kalau satu atau dua admin tersebut setiap hari harus menjawab pertanyaan yang sama berulang kali dan menyalin data chat ke spreadsheet secara manual. Namun kalau pesan yang masuk hanya beberapa per hari dan semuanya butuh sentuhan pribadi, agent belum diperlukan dan kami akan menyampaikan itu terus terang saat audit.',
      },
      {
        question: 'Dari mana sebaiknya mulai kalau belum punya sistem apa pun?',
        answer:
          'Sebaiknya mulai dari satu alur yang paling sering menyita waktu dulu, misalnya balasan WhatsApp dan pencatatan booking ke kalender atau spreadsheet. Setelah alur pertama tersebut berjalan stabil dan timmu terbiasa memeriksa lognya, barulah aturan atau tool lain ditambahkan secara bertahap.',
      },
      {
        question: 'Bagaimana keamanan data pelanggan di Tangerang Selatan yang masuk lewat agent?',
        answer:
          'Data pelanggan sepenuhnya tetap menjadi milikmu. Kami hanya mengakses bagian yang diperlukan untuk membangun dan merawat sistem, serta mencabut akses tersebut ketika proyek atau kontrak rawat berakhir.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaTangerangSelatan',
  },

  // 2A. PEMBUATAN WEBSITE — BSD CITY
  {
    serviceSlug: 'pembuatan-website',
    serviceName: 'Pembuatan website dan landing page',
    areaSlug: 'bsd-city',
    areaName: 'BSD City',
    indexable: true,
    eyebrow: 'Pembuatan website · BSD City',
    metaTitle: 'Jasa Pembuatan Website Bisnis di BSD City | chestaadotcom',
    metaDescription:
      'Pembuatan website dan landing page untuk klinik estetika, restoran, properti, dan kantor di BSD City, Serpong. Cepat di HP, sesuai skala usaha.',
    h1: 'Jasa pembuatan website untuk bisnis di BSD City',
    quickSummary:
      'Layanan jasa pembuatan website BSD City dari chestaadotcom dirancang untuk klinik estetika, restoran, kantor, startup, agen properti, dan studio arsitektur di kawasan Serpong, Tangerang Selatan. Setiap halaman dibuat cepat dibuka di HP, jelas menampilkan penawaran, dan mengarahkan pengunjung ke booking atau WhatsApp. Solusi Terukur Sesuai Skala Bisnis tergantung kompleksitas.',
    cekCepat: {
      cocokKalau:
        'Bisnismu di BSD City sudah menjalankan iklan atau sering dicari di Google, tetapi pengunjung pergi karena belum ada halaman yang langsung menjawab pertanyaan mereka.',
      mulaiDari:
        'Audit gratis 30 menit untuk memeriksa halaman lama, penawaran utama, dan pesaing di sekitar BSD City.',
      harga:
        'Landing page sesuai skala usaha tergantung kompleksitas; company profile dan web custom dihitung setelah audit gratis.',
    },
    localContextHeading: 'Kenapa bisnis di BSD City butuh halaman yang cepat dan langsung ke inti',
    localContextParagraphs: [
      'BSD City merupakan kawasan kota mandiri di Serpong, Tangerang Selatan yang berkembang dengan pusat belanja seperti AEON Mall BSD City dan The Breeze, kawasan perkantoran, serta ICE BSD sebagai pusat pameran. Di dalam kawasan ini, umumnya beroperasi banyak klinik estetika, restoran, kantor dan startup, agen properti, hingga studio arsitektur maupun kontraktor yang melayani warga serta pengunjung dari berbagai wilayah Jabodetabek.',
      'Karena banyaknya pilihan usaha sejenis di satu kawasan yang berdekatan, calon pelanggan di BSD City biasanya membandingkan beberapa penyedia jasa lewat HP sebelum memutuskan untuk berkunjung atau mengirim pesan. Saat mereka mengklik iklan atau hasil pencarian lalu mendapati halaman yang lambat dimuat, tidak mencantumkan kisaran harga, atau menyembunyikan cara pemesanan di balik banyak langkah, mereka umumnya langsung berpindah ke pilihan berikutnya.',
      'Merancang website untuk klinik dan restoran di BSD maupun studio jasa profesional membutuhkan struktur yang lugas: halaman dibuat statis agar cepat dibuka di jaringan seluler, gambar dikompres dengan ukuran yang tepat, dan setiap halaman punya satu tujuan aksi yang jelas. Dengan begitu, pengunjung bisa langsung melihat daftar perawatan, menu, atau portofolio proyek dan segera menghubungi timmu lewat WhatsApp.',
    ],
    businessMixList: [
      'Klinik estetika dan perawatan yang membutuhkan halaman per tindakan beserta jadwal praktik',
      'Restoran dan kafe di sekitar pusat komersial BSD City yang membutuhkan halaman menu dan reservasi',
      'Studio arsitektur, kontraktor, dan konsultan dengan kebutuhan galeri portofolio dan alur kerja',
      'Agen properti serta kantor dan startup di kawasan perkantoran BSD City',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Klinik estetika dengan halaman per perawatan dan tombol booking',
        businessType: 'Klinik Estetika di BSD City',
        challenge:
          'Calon pasien yang melihat iklan perawatan wajah atau tubuh ingin mengetahui apa saja tahapan tindakan, harga mulai dari, dan jam praktik sebelum menghubungi admin klinik.',
        solution:
          'Landing page terpisah untuk tiap jenis perawatan yang memuat penjelasan ringkas, informasi harga mulai dari, jadwal praktik, tombol booking via WhatsApp, serta dokumentasi foto sebelum-sesudah yang dipasang hanya dengan izin tertulis dari pasien.',
        expectedOutcome:
          'Pengunjung iklan langsung memahami layanan yang ditawarkan dan menekan tombol WhatsApp dengan tujuan booking perawatan yang jelas.',
      },
      {
        label: 'Contoh skenario',
        title: 'Studio arsitektur atau kontraktor dengan alur konsultasi yang jelas',
        businessType: 'Studio Arsitektur & Kontraktor di BSD City',
        challenge:
          'Calon klien yang ingin merenovasi atau membangun properti biasanya perlu melihat portofolio proyek dan memahami tahapan kerja studio sebelum bersedia menjadwalkan diskusi awal.',
        solution:
          'Website company profile dengan galeri portofolio proyek yang gambarnya sudah dioptimasi agar tetap ringan di HP, penjelasan tahapan kerja dari awal hingga serah terima, serta formulir konsultasi yang langsung terhubung ke WhatsApp.',
        expectedOutcome:
          'Calon klien memahami cara kerja studio sebelum menghubungi, sehingga pesan yang masuk sudah berisi kebutuhan proyek yang terarah.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di BSD City',
    collaborationParagraphs: [
      'chestaadotcom berbasis langsung di BSD, Tangerang Selatan. Kami melayani klien secara online melalui WhatsApp dan video call untuk koordinasi harian, pengiriman materi, dan peninjauan rancangan, serta dapat bertemu tatap muka di area Tangerang Selatan—termasuk di BSD City—sesuai kesepakatan.',
      'Seluruh pengerjaan ditangani oleh Chesta Azka (arsitektur, produk, teknologi) dan Zeeshan (operasional dan client success) tanpa perantara berlapis, mengikuti empat tahapan kerja yang transparan dari awal hingga rilis.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami mempelajari tujuan bisnismu di BSD City, memeriksa halaman atau materi yang sudah ada, dan melihat halaman pesaing di sekitarmu.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu melihat susunan informasi, tulisan penawaran, dan tampilan halaman terlebih dahulu sebelum kami membangunnya secara penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Halaman dibangun dengan kode statis yang ringan, gambar terkompresi, dan diuji langsung di HP serta di PageSpeed Insights.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Website dirilis pada domain dan hosting atas namamu sendiri, lalu dipantau dan diperbaiki setelah data pengunjung mulai masuk.',
      },
    ],
    priceHeading: 'Harga dan cakupan pembuatan website di BSD City',
    priceCopy:
      'Solusi B2B & UMKM untuk landing page, tergantung kompleksitas. Biaya naik kalau jumlah halaman, fitur (misalnya booking atau pembayaran), atau integrasi bertambah. Angka pastinya kami sampaikan setelah audit gratis 30 menit, sebelum kamu membayar apa pun. Landing page sederhana biasanya selesai dalam hitungan hari, sedangkan website multi-halaman atau fitur khusus membutuhkan hitungan minggu.',
    priceNote: {
      startingPrice: 'Solusi B2B & UMKM',
      timeline: 'Hitungan hari untuk landing page sederhana; estimasi pasti setelah audit',
      note: 'Domain dan hosting terdaftar atas namamu sendiri.',
    },
    relatedProjectSlugs: ['landing-klinik-estetika', 'chestaa-v2'],
    relatedBlogSlug: 'kenapa-landing-page-lambat-bikin-iklan-boncos',
    faqs: [
      {
        question: 'Bagaimana website saya bisa menonjol di antara banyak bisnis sejenis di BSD City?',
        answer:
          'Dengan menampilkan penawaran yang jelas, kecepatan muat yang ringan di HP, dan struktur halaman yang langsung menjawab pertanyaan calon pelanggan sebelum mereka bertanya. Kami juga menyiapkan dasar SEO seperti judul halaman, struktur heading, sitemap, dan data terstruktur, tanpa pernah memberi janji peringkat tertentu di mesin pencari.',
      },
      {
        question: 'Apakah foto dan konten klien perlu izin sebelum dipasang di website?',
        answer:
          'Ya, kami selalu menyarankan agar setiap foto dokumentasi—seperti foto sebelum-sesudah perawatan klinik atau foto proyek rumah klien—memiliki izin tertulis terlebih dahulu sebelum dipasang di website. Saat audit, kami membantu memeriksa materi foto dan logo yang sudah kamu miliki.',
      },
      {
        question: 'Apakah domain dan hosting website nantinya menjadi milik bisnis saya sendiri?',
        answer:
          'Ya, domain dan hosting didaftarkan langsung atas namamu sehingga kamu tidak terkunci pada kami. Setelah website rilis, kamu bebas memilih untuk memakai paket rawat bulanan dari kami atau mengelolanya sendiri.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaBsdCity',
  },

  // 2B. AI AGENT — BSD CITY
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'bsd-city',
    areaName: 'BSD City',
    indexable: true,
    eyebrow: 'AI agent · BSD City',
    metaTitle: 'Jasa AI Agent untuk Bisnis di BSD City | chestaadotcom',
    metaDescription:
      'AI agent WhatsApp untuk restoran, klinik estetika, agen properti, dan kantor di BSD City. Cek jadwal, catat reservasi, dan serah ke staf otomatis.',
    h1: 'Jasa AI agent untuk bisnis di BSD City',
    quickSummary:
      'chestaadotcom membangun AI agent WhatsApp untuk bisnis di BSD City—mulai dari klinik estetika dan restoran hingga agen properti serta kantor di Serpong, Tangerang Selatan. Agent memahami maksud pesan pelanggan, memakai tool seperti kalender dan CRM untuk mencatat booking atau jadwal survei, serta menyerahkan kasus sensitif ke stafmu. Biaya dihitung setelah audit gratis.',
    cekCepat: {
      cocokKalau:
        'Bisnismu di BSD City menerima banyak chat pertanyaan menu, jadwal perawatan, atau survei unit properti di jam sibuk dan malam hari yang belum sempat ditindaklanjuti.',
      mulaiDari:
        'Audit gratis 30 menit untuk memetakan 10 pertanyaan tersering pelangganmu dan menentukan batas tindakan agent.',
      harga:
        'Biaya dihitung setelah audit gratis sesuai jumlah tool yang dihubungkan, banyaknya aturan bisnis, dan volume pesan.',
    },
    localContextHeading: 'Kenapa bisnis di BSD City butuh AI agent yang terhubung ke kalender dan CRM',
    localContextParagraphs: [
      'Sebagai kawasan kota mandiri di Serpong, Tangerang Selatan yang memiliki pusat belanja seperti AEON Mall BSD City dan The Breeze, kawasan perkantoran, serta pusat pameran ICE BSD, aktivitas bisnis di BSD City sering kali memuncak pada jam makan siang, akhir pekan, atau saat ada acara pameran. Pada jam-jam tersebut, restoran, klinik estetika, maupun agen properti umumnya menerima lonjakan pesan WhatsApp dalam waktu bersamaan.',
      'Ketika admin harus membalas pertanyaan jam buka, ketersediaan meja, slot perawatan, atau tipe unit properti satu per satu sambil melayani pelanggan yang datang langsung, sebagian chat sering tertunda atau lupa ditindaklanjuti. Selain itu, mencatat reservasi rombongan atau jadwal survei secara manual dari percakapan WhatsApp ke spreadsheet rawan menimbulkan jadwal ganda.',
      'Melalui layanan AI agent WhatsApp untuk bisnis di BSD City, sistem tidak sekadar membalas dengan teks template, melainkan membaca maksud pelanggan, memeriksa jadwal di kalender atau database, lalu menuntaskan pencatatan reservasi maupun jadwal survei. Setiap tindakan dibatasi oleh aturan yang ditulis bersama kamu, tercatat di dalam log yang bisa diperiksa, dan otomatis diteruskan ke staf manusia beserta ringkasan percakapan apabila muncul permintaan khusus atau komplain.',
    ],
    businessMixList: [
      'Restoran dan kafe di kawasan komersial BSD City yang melayani reservasi meja dan rombongan',
      'Klinik estetika yang mengelola jadwal terapis dan pengingat kedatangan pasien',
      'Agen dan kantor pemasaran properti yang mengatur jadwal survei unit',
      'Kantor, startup, dan studio arsitektur yang menyaring permintaan konsultasi masuk',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Restoran yang menangani reservasi meja dan pertanyaan menu di jam ramai',
        businessType: 'Restoran & Kafe di BSD City',
        challenge:
          'Saat jam makan siang dan akhir pekan, staf restoran sibuk melayani tamu di tempat sehingga pesan WhatsApp yang menanyakan menu, jam buka, dan ketersediaan meja untuk rombongan lambat terbalas.',
        solution:
          'AI agent yang menjawab pertanyaan menu, jam buka, dan ketersediaan meja, mencatat reservasi rombongan langsung ke jadwal restoran, serta meneruskan pesan komplain atau permintaan khusus ke staf lengkap dengan konteks percakapan.',
        expectedOutcome:
          'Tamu mendapatkan konfirmasi reservasi dengan cepat, sementara komplain atau permintaan khusus langsung ditangani staf manusia tanpa membuat tamu mengulang penjelasan.',
      },
      {
        label: 'Contoh skenario',
        title: 'Agen properti yang menyaring prospek dan menjadwalkan survei',
        businessType: 'Agen Properti di BSD City',
        challenge:
          'Pesan dari calon pembeli yang tertarik melihat unit sering masuk di malam hari atau akhir pekan, dan agen harus menanyakan budget, lokasi, serta tipe unit berulang kali sebelum bisa mengatur jadwal survei.',
        solution:
          'AI agent yang menanyakan kisaran budget, preferensi lokasi, dan tipe unit secara sopan di WhatsApp, menjadwalkan waktu survei di kalender, lalu mengirim ringkasan data calon pembeli ke agen yang tepat.',
        expectedOutcome:
          'Calon pembeli langsung terlayani saat minatnya masih tinggi, dan agen properti menerima jadwal survei beserta profil calon pembeli yang sudah jelas.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di BSD City',
    collaborationParagraphs: [
      'Berbasis di BSD, Tangerang Selatan, chestaadotcom bekerja bersama bisnis di BSD City baik secara online melalui WhatsApp dan video call maupun lewat pertemuan tatap muka di area Tangerang Selatan sesuai kesepakatan. Kami memulai setiap proyek dengan memeriksa alur percakapan nyata di bisnismu.',
      'Pengalaman kami mencakup sistem chat berbasis AI, API gateway pintar, dan pemroses dokumen berbasis AI. Seluruh pengerjaan dilakukan melalui empat tahapan berikut agar aturan tindakan agent benar-benar sesuai dengan cara kerja timmu.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memetakan percakapan berulang di bisnismu di BSD City dan memberi tahu secara jujur bagian mana yang layak dijalankan agent.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu meninjau contoh alur percakapan serta aturan tindakan yang boleh dan tidak boleh dilakukan agent sebelum dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Agent dihubungkan ke WhatsApp Business dan tool kerjamu, kemudian diuji dengan percakapan nyata termasuk skenario di luar aturan.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Kami memantau log tindakan bersama timmu, memperbaiki respons yang kurang pas, dan menyesuaikan aturan seiring pemakaian.',
      },
    ],
    priceHeading: 'Harga dan cakupan AI agent di BSD City',
    priceCopy:
      'Biaya AI agent dihitung setelah audit gratis 30 menit, karena bergantung pada jumlah tool yang terhubung, banyaknya aturan bisnis, dan volume pesan. Kamu mengetahui angka pastinya sebelum membayar apa pun. Pengerjaan sistem dan AI agent biasanya memakan waktu dalam hitungan minggu, dengan estimasi pasti setelah sesi audit.',
    priceNote: {
      startingPrice: 'Dihitung setelah audit gratis',
      timeline: 'Hitungan minggu; estimasi pasti setelah audit 30 menit',
      note: 'Dilengkapi batas tindakan jelas, serah ke staf manusia, dan log lengkap.',
    },
    relatedProjectSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedBlogSlug: 'Apa-Bedanya-AI-Agent-dan-Chatbot-Biasa-untuk-Operasional-Bisnis',
    faqs: [
      {
        question: 'Apakah agent bisa menangani banyak pertanyaan sekaligus saat jam ramai?',
        answer:
          'Bisa. Saat banyak pesan masuk bersamaan di jam makan siang, akhir pekan, atau masa pameran, agent membaca dan membalas tiap percakapan serta memeriksa kalender atau database sesuai aturan yang sudah ditetapkan. Semua tindakan tersebut tercatat di dalam log sehingga stafmu tetap bisa memantaunya.',
      },
      {
        question: 'Bagaimana kalau pelanggan meminta hal di luar aturan?',
        answer:
          'Agent dibekali batas tindakan yang ditulis bersama kamu sejak awal. Begitu pelanggan menyampaikan komplain, negosiasi khusus, atau pertanyaan di luar aturan, agent tidak mengarang jawaban melainkan langsung menyerahkan percakapan itu ke stafmu beserta ringkasan percakapannya.',
      },
      {
        question: 'Apa saja yang perlu disiapkan bisnis saya di BSD City sebelum sesi audit gratis?',
        answer:
          'Cukup siapkan sepuluh pertanyaan yang paling sering masuk dari pelanggan, jam operasional beserta aturan harga, daftar tindakan yang boleh dilakukan agent, serta siapa staf yang menangani kasus di luar aturan. Dari situ kami akan memetakan alur dan estimasi biayanya dalam 30 menit.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaBsdCity',
  },

  // 3A. PEMBUATAN WEBSITE — PAMULANG
  {
    serviceSlug: 'pembuatan-website',
    serviceName: 'Pembuatan website dan landing page',
    areaSlug: 'pamulang',
    areaName: 'Pamulang',
    indexable: true,
    eyebrow: 'Pembuatan website · Pamulang',
    metaTitle: 'Jasa Pembuatan Website Bisnis di Pamulang | chestaadotcom',
    metaDescription:
      'Pembuatan website dan landing page untuk kos-kosan, bimbel, kursus, tempat makan, dan UMKM di Pamulang, Tangsel. Rapi di HP, sesuai skala usaha.',
    h1: 'Jasa pembuatan website untuk bisnis di Pamulang',
    quickSummary:
      'Layanan jasa pembuatan website Pamulang dari chestaadotcom membantu pemilik kos-kosan, tempat makan, bimbel dan kursus, toko online, bengkel, serta laundry di Kecamatan Pamulang, Tangerang Selatan memiliki halaman web yang cepat dibuka di HP dan langsung mengarahkan pengunjung ke WhatsApp. Solusi Terukur Sesuai Skala Bisnis tergantung kompleksitas.',
    cekCepat: {
      cocokKalau:
        'Usahamu di Pamulang sering dicari oleh mahasiswa, warga sekitar, atau pelanggan lewat HP, tetapi belum punya halaman yang merangkum harga, fasilitas, peta lokasi, dan tombol WhatsApp.',
      mulaiDari:
        'Audit gratis 30 menit untuk melihat kebutuhan halamanmu dan menentukan susunan informasi yang paling pas.',
      harga:
        'Landing page sesuai skala usaha tergantung kompleksitas; domain dan hosting didaftarkan atas namamu sendiri.',
    },
    localContextHeading: 'Kenapa usaha di Pamulang terbantu oleh halaman website yang ringan di HP',
    localContextParagraphs: [
      'Pamulang adalah kecamatan padat penduduk di Kota Tangerang Selatan tempat Universitas Pamulang berada. Kehadiran kawasan kampus dan permukiman yang ramai membuat perputaran usaha harian di wilayah ini sangat aktif: umumnya terdapat banyak usaha kos-kosan, tempat makan, bimbingan belajar dan tempat kursus, toko online, bengkel, hingga usaha laundry yang melayani mahasiswa maupun keluarga.',
      'Calon pelanggan di Pamulang—seperti mahasiswa baru yang mencari kamar kos dari luar daerah, orang tua yang mencari tempat kursus, atau warga yang mencari bengkel dan tempat makan—biasanya melakukan pencarian lewat Google atau mengklik tautan dari media sosial di HP mereka. Kalau informasi kamar, biaya kursus, atau daftar layanan hanya tersimpan di potongan unggahan lama tanpa halaman yang rapi, calon pelanggan harus bertanya dari nol atau justru memilih tempat lain yang informasinya lebih jelas.',
      'Menyediakan website untuk usaha kos-kosan di Pamulang maupun usaha kursus dan layanan harian tidak perlu rumit atau mahal. Satu halaman statis yang cepat dibuka di jaringan seluler, menampilkan foto yang sudah dikompres dengan ukuran tepat, rincian harga mulai dari, peta lokasi, dan tombol WhatsApp sudah cukup untuk membuat calon pelanggan langsung menghubungi kamu dengan maksud yang jelas.',
    ],
    businessMixList: [
      'Pemilik usaha kos-kosan di sekitar kawasan Universitas Pamulang dan permukiman warga',
      'Lembaga bimbingan belajar (bimbel), tempat kursus bahasa, komputer, atau keterampilan',
      'Tempat makan, katering harian, serta usaha laundry dan bengkel',
      'Toko online dan reseller yang berbasis di Kecamatan Pamulang',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Pemilik kos-kosan dengan halaman kamar dan tombol jadwalkan survei',
        businessType: 'Usaha Kos-Kosan di Pamulang',
        challenge:
          'Setiap awal semester, banyak calon penghuni menanyakan foto kamar, harga bulanan, fasilitas, dan titik lokasi lewat chat satu per satu, sementara sebagian hanya bertanya karena belum tahu kisaran harganya.',
        solution:
          'Satu halaman website yang memuat foto tiap tipe kamar, harga bulanan, daftar fasilitas (seperti Wi-Fi, kamar mandi dalam, atau parkir), peta lokasi, dan tombol jadwalkan survei via WhatsApp.',
        expectedOutcome:
          'Calon penghuni yang menghubungi lewat WhatsApp sudah melihat foto, fasilitas, dan harga kamar terlebih dahulu, sehingga percakapan langsung fokus pada penjadwalan survei kamar.',
      },
      {
        label: 'Contoh skenario',
        title: 'Tempat kursus atau bimbel dengan rincian program dan pendaftaran',
        businessType: 'Kursus & Bimbel di Pamulang',
        challenge:
          'Calon peserta atau orang tua siswa sering kesulitan membandingkan pilihan program belajar, jadwal pertemuan, dan rincian biaya jika hanya melihat poster gambar di media sosial.',
        solution:
          'Halaman website yang merinci daftar program kursus, pilihan jadwal belajar, informasi biaya, serta formulir pendaftaran sederhana yang langsung meneruskan data ke WhatsApp admin.',
        expectedOutcome:
          'Calon peserta memahami program yang sesuai sebelum mendaftar, dan admin menerima data awal pendaftar dengan rapi.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Pamulang',
    collaborationParagraphs: [
      'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani pelaku usaha di Kecamatan Pamulang serta wilayah Tangerang Selatan sekitarnya. Seluruh proses mulai dari konsultasi awal, pengiriman foto kamar atau materi kursus, hingga peninjauan halaman dapat dilakukan secara online lewat WhatsApp dan video call.',
      'Apabila diperlukan pertemuan langsung untuk membahas kebutuhan halaman bisnismu, kami juga dapat menjadwalkan tatap muka di area Tangerang Selatan sesuai kesepakatan bersama. Pengerjaan berjalan melalui empat tahap berikut.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami melihat tujuan usahamu di Pamulang, materi foto atau media sosial yang sudah ada, serta aksi utama yang kamu inginkan dari pengunjung.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu melihat kerangka susunan halaman dan tulisannya terlebih dahulu sebelum website dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Halaman dibangun ringan, gambar dikompres agar hemat kuota, lalu diuji di HP dan di PageSpeed Insights.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Website tayang dengan domain dan hosting atas namamu sendiri, lalu dipantau setelah pengunjung mulai masuk.',
      },
    ],
    priceHeading: 'Harga dan cakupan pembuatan website di Pamulang',
    priceCopy:
      'Solusi B2B & UMKM untuk landing page, tergantung kompleksitas. Biaya naik apabila jumlah halaman, fitur khusus, atau integrasi bertambah. Angka pastinya kami sampaikan setelah audit gratis 30 menit, sebelum kamu membayar apa pun. Landing page sederhana biasanya selesai dalam hitungan hari.',
    priceNote: {
      startingPrice: 'Solusi B2B & UMKM',
      timeline: 'Hitungan hari untuk landing page sederhana; estimasi pasti setelah audit',
      note: 'Domain dan hosting terdaftar langsung atas namamu.',
    },
    relatedProjectSlugs: ['landing-klinik-estetika', 'chestaa-v2'],
    relatedBlogSlug: 'berapa-biaya-bikin-website-bisnis-panduan-harga',
    faqs: [
      {
        question: 'Apakah layanan ini cocok untuk usaha kos-kosan atau kursus kecil di Pamulang?',
        answer:
          'Sangat cocok selama halaman tersebut punya tujuan yang jelas, misalnya membantu calon penghuni kos melihat kamar lalu menjadwalkan survei, atau membantu calon siswa mendaftar kursus. Untuk satu halaman landing page, harga sesuai skala bisnis Anda tergantung kompleksitas.',
      },
      {
        question: 'Bisa pakai domain sendiri, dan siapa yang mengurus hosting?',
        answer:
          'Bisa memakai domain pilihanmu sendiri, dan baik domain maupun hosting didaftarkan langsung atas namamu. Kami membantu proses pengaturannya saat pengerjaan berlangsung, sehingga kamu tetap menjadi pemilik penuh tanpa terkunci pada kami.',
      },
      {
        question: 'Apa saja yang perlu saya siapkan sebelum audit gratis 30 menit?',
        answer:
          'Kamu cukup menyiapkan tautan media sosial atau halaman lama jika ada, contoh website yang kamu sukai, aksi utama yang kamu inginkan dari pengunjung (seperti chat survei kamar atau daftar kursus), serta foto dan logo yang sudah ada.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaPamulang',
  },

  // 3B. AI AGENT — PAMULANG
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'pamulang',
    areaName: 'Pamulang',
    indexable: true,
    eyebrow: 'AI agent · Pamulang',
    metaTitle: 'Jasa AI Agent untuk Bisnis di Pamulang | chestaadotcom',
    metaDescription:
      'AI agent WhatsApp untuk bisnis di Pamulang: cek kamar kos kosong, balas stok toko online, jadwalkan survei, dan catat data otomatis. Audit gratis.',
    h1: 'Jasa AI agent untuk bisnis di Pamulang',
    quickSummary:
      'chestaadotcom membangun AI agent WhatsApp untuk bisnis di Pamulang, Tangerang Selatan—mulai dari usaha kos-kosan dan bimbel di sekitar kawasan Universitas Pamulang hingga toko online, tempat makan, bengkel, dan laundry. Agent memahami pertanyaan pelanggan, mengecek ketersediaan kamar atau stok di tabel, menjadwalkan survei, dan mencatat data otomatis. Biaya dihitung setelah audit gratis.',
    cekCepat: {
      cocokKalau:
        'Kamu atau adminmu di Pamulang setiap hari kewalahan membalas chat "ada kamar kosong?" atau "barang ini ready?" satu per satu di WhatsApp.',
      mulaiDari:
        'Audit gratis 30 menit untuk melihat daftar pertanyaan berulang dan menilai apakah AI agent memang menghemat waktumu.',
      harga:
        'Biaya dihitung setelah audit gratis 30 menit sesuai jumlah tool, aturan, dan volume pesan, sebelum kamu membayar apa pun.',
    },
    localContextHeading: 'Kenapa usaha di Pamulang terbantu oleh AI agent di WhatsApp',
    localContextParagraphs: [
      'Kecamatan Pamulang di Tangerang Selatan dikenal sebagai wilayah yang padat penduduk sekaligus lokasi Universitas Pamulang. Banyak usaha di sini—seperti kos-kosan, toko online dan reseller, bimbingan belajar, tempat makan, bengkel, serta laundry—dikelola langsung oleh pemiliknya sendiri atau dibantu oleh satu orang admin yang merangkap banyak pekerjaan operasional.',
      'Ketika puluhan chat masuk ke WhatsApp untuk menanyakan hal yang berulang seperti ketersediaan kamar kos, harga bulanan, stok barang toko online, atau status pesanan, pemilik usaha harus terus-menerus membuka HP di sela pekerjaan lain. Akibatnya, pesan yang masuk di malam hari sering baru terbalas keesokan paginya, dan pencatatan jadwal survei kamar maupun pengingat tagihan bulanan masih mengandalkan ingatan.',
      'Dengan memasang AI agent WhatsApp untuk bisnis di Pamulang, tugas berulang tersebut ditangani secara teratur: agent membaca maksud pesan, memeriksa tabel daftar kamar atau stok, mengirim informasi dan foto yang sesuai, serta mencatat jadwal survei di kalender. Bila ada pertanyaan di luar aturan atau komplain pelanggan, agent langsung meneruskannya ke pemilik atau admin beserta ringkasan percakapan.',
    ],
    businessMixList: [
      'Usaha kos-kosan yang mengelola pertanyaan ketersediaan kamar, jadwal survei, dan pengingat pembayaran bulanan',
      'Toko online dan reseller yang menjawab status pesanan serta ketersediaan stok barang setiap hari',
      'Bimbel dan tempat kursus di Pamulang yang melayani tanya-jawab jadwal kelas serta pendaftaran',
      'Tempat makan, bengkel, dan laundry yang menerima pertanyaan layanan harian lewat WhatsApp',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Usaha kos-kosan yang mengecek kamar kosong dan menjadwalkan survei',
        businessType: 'Usaha Kos-Kosan di Pamulang',
        challenge:
          'Calon penghuni sering mengirim pesan singkat "ada kamar kosong?" di berbagai jam, sehingga pemilik kos harus berulang kali mengecek catatan kamar, mengirim foto, menjelaskan harga, dan mengatur janji lihat kamar.',
        solution:
          'AI agent yang memeriksa tabel daftar kamar terkini, mengirim foto dan rincian harga kamar yang masih tersedia, menjadwalkan waktu survei di kalender, serta mengirim pengingat pembayaran bulanan kepada penghuni.',
        expectedOutcome:
          'Pertanyaan ketersediaan kamar terjawab kapan saja sesuai data terbaru, dan pemilik kos hanya menerima jadwal survei dari calon penghuni yang sudah cocok dengan harga serta fasilitasnya.',
      },
      {
        label: 'Contoh skenario',
        title: 'Toko online atau reseller yang menjawab stok dan status pesanan',
        businessType: 'Toko Online & Reseller di Pamulang',
        challenge:
          'Admin toko online menghabiskan banyak waktu memeriksa tabel stok dan daftar pengiriman setiap kali pelanggan bertanya apakah barang tersedia atau sudah dikirim.',
        solution:
          'AI agent yang terhubung ke tabel stok dan pesanan untuk menjawab ketersediaan barang serta status pesanan secara otomatis, mencatat data pelanggan baru, dan menyerahkan keluhan pengiriman ke admin lengkap dengan ringkasan chat.',
        expectedOutcome:
          'Pelanggan mendapat jawaban cepat tanpa menunggu admin membuka tabel satu per satu, dan data pelanggan tercatat rapi.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Pamulang',
    collaborationParagraphs: [
      'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani pelaku usaha di Pamulang baik secara online melalui WhatsApp dan video call maupun lewat pertemuan tatap muka di area Tangerang Selatan sesuai kesepakatan. Kami berbicara terus terang saat audit: jika volume pesan harianmu masih sedikit dan belum memerlukan agent, kami akan menyampaikannya sejak awal.',
      'Untuk usaha yang memang siap menggunakan AI agent, kami membangun dan mengujinya melalui empat langkah kerja yang jelas bersama Chesta Azka dan Zeeshan.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memetakan pertanyaan harian yang masuk ke WhatsApp usahamu di Pamulang dan menilai mana yang layak dijalankan oleh agent.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu melihat contoh alur percakapan dan aturan tindakan agent sebelum sistem dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Agent dihubungkan ke WhatsApp Business dan tabel atau kalender yang kamu pakai, lalu diuji menggunakan percakapan nyata.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Kami memantau log tindakan, memperbaiki jawaban yang meleset, dan menyesuaikan aturan seiring sistem digunakan.',
      },
    ],
    priceHeading: 'Harga dan cakupan AI agent di Pamulang',
    priceCopy:
      'Biaya AI agent dihitung setelah audit gratis 30 menit, sesuai jumlah tool yang dihubungkan, banyaknya aturan bisnis, dan volume pesan. Kamu menerima angkanya sebelum membayar apa pun. Pengerjaan sistem dan AI agent biasanya membutuhkan waktu dalam hitungan minggu, dengan estimasi pasti setelah audit.',
    priceNote: {
      startingPrice: 'Dihitung setelah audit gratis',
      timeline: 'Hitungan minggu; estimasi pasti setelah audit 30 menit',
      note: 'Dilengkapi log tindakan yang bisa diperiksa dan aturan serah ke manusia.',
    },
    relatedProjectSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedBlogSlug: 'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    faqs: [
      {
        question: 'Apakah agent bisa membedakan calon penghuni yang serius dan yang sekadar bertanya?',
        answer:
          'Bisa, melalui alur pertanyaan yang kita tetapkan bersama. Agent dapat menanyakan rencana tanggal masuk, durasi sewa, dan kesesuaian budget kamar terlebih dahulu sebelum menjadwalkan waktu survei di kalender atau meneruskannya ke kamu.',
      },
      {
        question: 'Kalau adminnya hanya satu orang, apakah masih masuk akal memakai AI agent?',
        answer:
          'Masuk akal apabila satu orang admin tersebut setiap hari kewalahan menjawab puluhan pertanyaan berulang dan menyalin data ke spreadsheet secara manual. Sebaliknya, kalau pesan yang masuk hanya beberapa per hari dan semuanya butuh sentuhan pribadi, agent belum diperlukan dan kami akan mengatakan itu terus terang saat audit.',
      },
      {
        question: 'Apakah data kamar, stok, dan nomor pelanggan saya tetap aman?',
        answer:
          'Data bisnismu sepenuhnya tetap milikmu. Kami hanya mengakses yang diperlukan untuk membangun serta merawat sistem, dan akses tersebut dicabut saat proyek atau kontrak rawat berakhir.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaPamulang',
  },

  // 4A. PEMBUATAN WEBSITE — JURANG MANGU
  {
    serviceSlug: 'pembuatan-website',
    serviceName: 'Pembuatan website dan landing page',
    areaSlug: 'jurang-mangu',
    areaName: 'Jurang Mangu',
    indexable: true,
    eyebrow: 'Pembuatan website · Jurang Mangu',
    metaTitle: 'Jasa Pembuatan Website di Jurang Mangu | chestaadotcom',
    metaDescription:
      'Pembuatan website dan landing page untuk jasa renovasi, praktik dokter, kuliner, dan kursus di Jurang Mangu, Pondok Aren. Solusi B2B & UMKM.',
    h1: 'Jasa pembuatan website untuk bisnis di Jurang Mangu',
    quickSummary:
      'Layanan jasa pembuatan website Jurang Mangu dari chestaadotcom membantu jasa renovasi, praktik dokter, kuliner rumahan atau kafe, dan tempat kursus di Kelurahan Jurang Mangu, Kecamatan Pondok Aren, Tangerang Selatan memiliki halaman yang cepat dibuka di HP dan langsung mengarahkan pengunjung ke WhatsApp. Solusi Terukur Sesuai Skala Bisnis tergantung kompleksitas.',
    cekCepat: {
      cocokKalau:
        'Usahamu di Jurang Mangu dan sekitar Pondok Aren butuh halaman yang rapi untuk menampilkan portofolio renovasi, jadwal praktik, atau menu pre-order tanpa langkah rumit.',
      mulaiDari:
        'Audit gratis 30 menit untuk memeriksa materi yang sudah kamu punya dan merancang susunan halaman yang jelas.',
      harga:
        'Landing page sesuai skala usaha tergantung kompleksitas; angka pasti disampaikan setelah audit gratis.',
    },
    localContextHeading: 'Kenapa usaha di Jurang Mangu butuh website yang langsung menjawab pertanyaan warga',
    localContextParagraphs: [
      'Jurang Mangu merupakan kelurahan di Kecamatan Pondok Aren, Tangerang Selatan yang berada di sekitar kawasan Bintaro. Sebagai wilayah permukiman padat yang terus berkembang, kebutuhan warga di sini umumnya berkaitan erat dengan layanan rumah tangga dan keluarga: mulai dari praktik dokter, kuliner rumahan dan kafe, jasa renovasi rumah, hingga tempat kursus.',
      'Ketika warga di Jurang Mangu dan permukiman sekitarnya membutuhkan tukang atau kontraktor renovasi, ingin memeriksakan kesehatan ke praktik dokter, atau ingin memesan makanan pre-order, mereka biasanya mencari referensi lewat Google atau membuka tautan yang dibagikan di grup percakapan warga menggunakan HP. Apabila tautan yang dibuka terlalu berat atau tidak mencantumkan alur kerja dan cara pemesanan yang jelas, calon pelanggan sering ragu untuk melanjutkan chat.',
      'Menyusun website untuk jasa renovasi di Jurang Mangu maupun untuk kuliner dan praktik kesehatan berfokus pada kejelasan isi: menampilkan hasil pekerjaan yang sudah ada izin pemiliknya, menjelaskan alur layanan langkah demi langkah, dan memasang tombol WhatsApp yang langsung mengirimkan format pesan ke nomor bisnismu.',
    ],
    businessMixList: [
      'Jasa renovasi rumah dan kontraktor yang melayani permukiman di Jurang Mangu dan Pondok Aren',
      'Praktik dokter umum, dokter gigi, dan layanan kesehatan di lingkungan permukiman',
      'Usaha kuliner rumahan, katering pre-order, dan kafe',
      'Tempat kursus dan les bagi anak sekolah maupun dewasa di Jurang Mangu',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Jasa renovasi atau kontraktor dengan portofolio dan tombol minta estimasi',
        businessType: 'Jasa Renovasi & Kontraktor di Jurang Mangu',
        challenge:
          'Pemilik rumah yang ingin memperbaiki atap, dapur, atau menambah ruangan biasanya ingin melihat contoh hasil kerja sebelumnya dan memahami tahapan survei sebelum menghubungi kontraktor.',
        solution:
          'Halaman website yang menampilkan portofolio proyek beserta foto sebelum-sesudah (dipasang dengan izin pemilik rumah), penjelasan alur kerja dari survei hingga garansi pekerjaan, serta tombol minta estimasi via WhatsApp.',
        expectedOutcome:
          'Calon pelanggan percaya pada kerapian alur kerjamu dan langsung mengirim pesan WhatsApp berisi jenis renovasi yang dibutuhkan.',
      },
      {
        label: 'Contoh skenario',
        title: 'Kuliner rumahan atau kafe dengan menu dan sistem pre-order WhatsApp',
        businessType: 'Kuliner Rumahan & Kafe di Jurang Mangu',
        challenge:
          'Pelanggan yang ingin memesan makanan harian atau paket acara sering kesulitan melihat daftar menu terbaru, batas waktu pre-order, dan jadwal pengiriman jika hanya mengandalkan status chat.',
        solution:
          'Satu halaman website ringan berisi daftar menu lengkap dengan harga, aturan jadwal pre-order, area pengiriman, dan tombol pesan yang langsung membuka WhatsApp dengan daftar pesanan.',
        expectedOutcome:
          'Pelanggan dapat memilih menu dengan nyaman di HP dan mengirim pesanan WhatsApp yang sudah rapi tanpa tanya-jawab panjang.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Jurang Mangu',
    collaborationParagraphs: [
      'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani pelaku usaha di Jurang Mangu, Kecamatan Pondok Aren, serta seluruh Tangerang Selatan dan Jabodetabek. Diskusi pengumpulan materi, peninjauan tampilan, hingga peluncuran website dilakukan secara online melalui WhatsApp dan video call.',
      'Karena Jurang Mangu berada di wilayah Tangerang Selatan, pertemuan tatap muka juga dapat dilakukan di area Tangerang Selatan sesuai kesepakatan bersama. Kami menjalankan setiap proyek lewat empat tahapan kerja berikut.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami melihat tujuan bisnismu di Jurang Mangu, meninjau materi yang sudah ada, dan memberi saran praktis sebelum pengerjaan dimulai.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu memeriksa susunan halaman dan tulisannya terlebih dahulu sebelum kami membangun halaman secara penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Halaman dibuat statis agar cepat dibuka, gambar dikompres dengan ukuran tepat, lalu diuji di HP dan di PageSpeed Insights.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Website tayang di atas domain dan hosting atas namamu sendiri, lalu dipantau setelah pengunjung mulai datang.',
      },
    ],
    priceHeading: 'Harga dan cakupan pembuatan website di Jurang Mangu',
    priceCopy:
      'Solusi B2B & UMKM untuk landing page, tergantung kompleksitas. Biaya naik kalau jumlah halaman, fitur (misalnya booking atau pembayaran), atau integrasi bertambah. Angka pastinya kami sampaikan setelah audit gratis 30 menit, sebelum kamu membayar apa pun. Landing page sederhana biasanya selesai dalam hitungan hari.',
    priceNote: {
      startingPrice: 'Solusi B2B & UMKM',
      timeline: 'Hitungan hari untuk landing page sederhana; estimasi pasti setelah audit',
      note: 'Domain dan hosting terdaftar atas namamu sendiri.',
    },
    relatedProjectSlugs: ['landing-klinik-estetika', 'chestaa-v2'],
    relatedBlogSlug: 'checklist-landing-page-konversi-tinggi-umkm-b2b',
    faqs: [
      {
        question: 'Bagaimana kalau usaha saya baru dan belum punya foto atau logo yang bagus?',
        answer:
          'Tidak masalah. Kami bantu menata materi yang sudah ada supaya tetap tampil rapi dan mudah dibaca di layar HP, sekaligus memberi saran praktis untuk pengambilan fotonya saat sesi audit gratis 30 menit.',
      },
      {
        question: 'Apakah website bisa dipakai untuk menerima pesanan lewat WhatsApp?',
        answer:
          'Bisa. Kami memasang tombol WhatsApp dan formulir singkat di halaman website yang langsung menyampaikan rincian pesanan atau permintaan estimasi ke nomor WhatsApp bisnismu tanpa langkah yang berbelit.',
      },
      {
        question: 'Berapa lama pembuatan website sederhana untuk usaha di Jurang Mangu?',
        answer:
          'Landing page sederhana biasanya selesai dalam hitungan hari, sedangkan website dengan banyak halaman atau fitur khusus membutuhkan hitungan minggu. Estimasi waktu dan biaya pastinya kami sampaikan setelah audit gratis.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaJurangMangu',
  },

  // 4B. AI AGENT — JURANG MANGU
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'jurang-mangu',
    areaName: 'Jurang Mangu',
    indexable: true,
    eyebrow: 'AI agent · Jurang Mangu',
    metaTitle: 'Jasa AI Agent untuk Bisnis di Jurang Mangu | chestaadotcom',
    metaDescription:
      'AI agent untuk praktik dokter, klinik, jasa renovasi, dan kursus di Jurang Mangu, Pondok Aren. Booking, pengingat kontrol, dan survei via WhatsApp.',
    h1: 'Jasa AI agent untuk bisnis di Jurang Mangu',
    quickSummary:
      'chestaadotcom membangun AI agent untuk klinik dan praktik dokter di Jurang Mangu serta usaha jasa renovasi, kuliner, dan kursus di Kecamatan Pondok Aren, Tangerang Selatan. Agent membaca pesan WhatsApp pelanggan, mengecek jadwal kalender, mengumpulkan data survei atau membuat booking, serta mengirim pengingat kontrol otomatis. Biaya dihitung setelah audit gratis.',
    cekCepat: {
      cocokKalau:
        'Praktik dokter, usaha renovasi, atau tempat kursusmu di Jurang Mangu sering terlambat membalas chat pendaftaran, pengingat jadwal kontrol, atau pengumpulan data survei awal.',
      mulaiDari:
        'Audit gratis 30 menit untuk memetakan pertanyaan harian pelanggan dan batas tindakan agent.',
      harga:
        'Biaya dihitung setelah audit gratis 30 menit sesuai jumlah tool, aturan, dan volume pesan, sebelum kamu membayar apa pun.',
    },
    localContextHeading: 'Kenapa praktik dokter dan usaha jasa di Jurang Mangu butuh AI agent',
    localContextParagraphs: [
      'Di Kelurahan Jurang Mangu, Kecamatan Pondok Aren, Tangerang Selatan—yang berada di sekitar kawasan Bintaro—banyak usaha berjalan di tengah permukiman padat, seperti praktik dokter dan dokter gigi, jasa renovasi rumah, usaha kuliner, serta tempat kursus. Pelanggan di lingkungan ini umumnya lebih suka berkomunikasi langsung lewat chat WhatsApp untuk menanyakan jadwal praktik, meminta perkiraan biaya perbaikan rumah, atau menanyakan jadwal les.',
      'Bagi praktik dokter maupun penyedia jasa renovasi yang tim adminnya terbatas, membalas pertanyaan umum satu per satu sambil mengumpulkan informasi awal (seperti keluhan umum, jam kedatangan, ukuran ruangan yang ingin direnovasi, atau foto lokasi) sering menyita waktu berjam-jam. Selain itu, mengingatkan pasien untuk kontrol berkala enam bulanan secara manual dari buku catatan atau spreadsheet sering kali terlewat.',
      'Dengan memasang AI agent yang terhubung ke WhatsApp Business, kalender, dan tabel data, proses pengumpulan informasi awal, pembuatan booking, serta pengiriman pengingat kontrol dapat berjalan sendiri sesuai aturan yang kita tulis bersama. Apabila pelanggan menanyakan hal di luar aturan atau kasus yang sensitif, agent langsung meneruskannya ke staf manusia beserta ringkasan percakapan.',
    ],
    businessMixList: [
      'Praktik dokter dan dokter gigi di Jurang Mangu yang membutuhkan booking jadwal dan pengingat kontrol',
      'Jasa renovasi rumah dan kontraktor yang perlu mengumpulkan detail pekerjaan dan foto sebelum survei',
      'Tempat kursus dan bimbingan belajar yang melayani pertanyaan jadwal kelas via WhatsApp',
      'Usaha kuliner dan katering pre-order di sekitar Jurang Mangu dan Pondok Aren',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Praktik dokter gigi dengan booking jadwal dan pengingat kontrol enam bulanan',
        businessType: 'Praktik Dokter Gigi di Jurang Mangu',
        challenge:
          'Admin praktik harus menjawab pertanyaan umum tentang layanan dan jam buka setiap hari, sementara pengingat kontrol gigi enam bulanan kepada pasien lama sering terlupa karena harus dicek manual.',
        solution:
          'AI agent yang menjawab pertanyaan umum tentang layanan sesuai aturan praktik, mengecek slot jadwal untuk membuat booking di kalender, serta mengirim pesan pengingat kontrol enam bulanan secara terjadwal.',
        expectedOutcome:
          'Pasien bisa memesan jadwal periksa dengan mudah lewat WhatsApp dan menerima pengingat kontrol tepat waktu tanpa membebani pekerjaan harian admin.',
      },
      {
        label: 'Contoh skenario',
        title: 'Jasa renovasi yang mengumpulkan detail pekerjaan dan foto sebelum survei',
        businessType: 'Jasa Renovasi di Jurang Mangu',
        challenge:
          'Saat pemilik rumah mengirim chat "bisa renovasi bagian belakang?", tim teknis harus bolak-balik menanyakan jenis pekerjaan, ukuran kasar, titik lokasi, dan meminta foto kondisi awal sebelum bisa menjadwalkan survei.',
        solution:
          'AI agent yang secara berurutan menanyakan jenis pekerjaan renovasi, perkiraan ukuran, lokasi rumah, dan meminta unggahan foto di WhatsApp, lalu mencatatnya dan menjadwalkan waktu survei di kalender.',
        expectedOutcome:
          'Tim survei turun ke lokasi dengan bekal foto dan rincian pekerjaan yang sudah lengkap sejak dari percakapan WhatsApp.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Jurang Mangu',
    collaborationParagraphs: [
      'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani klien di Jurang Mangu, Pondok Aren, serta seluruh Tangerang Selatan dan Jabodetabek. Koordinasi pemetaan aturan, peninjauan prototipe percakapan, dan pengujian dilakukan secara online lewat WhatsApp dan video call, atau melalui pertemuan tatap muka di area Tangerang Selatan sesuai kesepakatan.',
      'Pengalaman kami mencakup sistem chat berbasis AI, API gateway pintar, dan pemroses dokumen berbasis AI. Setiap proyek dikerjakan melalui empat langkah berikut.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memetakan percakapan berulang di tempat praktik atau usahamu di Jurang Mangu dan menilai secara jujur mana yang layak ditangani agent.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu meninjau contoh alur tanya-jawab serta aturan batas tindakan agent sebelum sistem dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Agent dihubungkan ke WhatsApp Business dan kalender atau tabelmu, lalu diuji dengan percakapan nyata sebelum rilis.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Kami memantau log tindakan, memperbaiki jawaban yang meleset, dan menyesuaikan aturan seiring dipakai oleh timmu.',
      },
    ],
    priceHeading: 'Harga dan cakupan AI agent di Jurang Mangu',
    priceCopy:
      'Biaya AI agent dihitung setelah audit gratis 30 menit, karena bergantung pada jumlah tool yang dihubungkan, banyaknya aturan bisnis, dan volume pesan. Kamu mengetahui angka pastinya sebelum membayar apa pun. Pengerjaan sistem dan AI agent umumnya membutuhkan waktu dalam hitungan minggu, dengan estimasi pasti setelah audit.',
    priceNote: {
      startingPrice: 'Dihitung setelah audit gratis',
      timeline: 'Hitungan minggu; estimasi pasti setelah audit 30 menit',
      note: 'Dilengkapi batas tindakan jelas, serah ke manusia, dan log tindakan lengkap.',
    },
    relatedProjectSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedBlogSlug: 'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    faqs: [
      {
        question: 'Apakah agent bisa mengirim pengingat kontrol ke pasien?',
        answer:
          'Bisa. Selama jadwal kunjungan pasien tercatat di kalender atau database yang terhubung, agent dapat mengirim pesan pengingat sehari sebelum janji temu maupun pengingat kontrol berkala sesuai aturan yang disepakati.',
      },
      {
        question: 'Apa yang terjadi kalau pertanyaan pelanggan di luar bidang usahaku?',
        answer:
          'Agent memiliki aturan tindakan yang tegas mengenai apa yang boleh dan tidak boleh dijawab. Jika pelanggan menanyakan hal di luar bidang usahamu atau membutuhkan pertimbangan khusus manusia, agent langsung menyerahkan percakapan tersebut ke stafmu beserta ringkasan chatnya.',
      },
      {
        question: 'Apakah data pasien atau pelanggan saya tetap menjadi milik bisnis saya?',
        answer:
          'Ya, seluruh data tetap milikmu. Kami hanya mengakses yang diperlukan untuk membangun dan merawat sistem, lalu mencabut akses tersebut saat proyek atau kontrak rawat berakhir.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaJurangMangu',
  },

  // 5A. PEMBUATAN WEBSITE — LEBAK BULUS
  {
    serviceSlug: 'pembuatan-website',
    serviceName: 'Pembuatan website dan landing page',
    areaSlug: 'lebak-bulus',
    areaName: 'Lebak Bulus',
    indexable: true,
    eyebrow: 'Pembuatan website · Lebak Bulus',
    metaTitle: 'Jasa Pembuatan Website di Lebak Bulus | chestaadotcom',
    metaDescription:
      'Pembuatan website dan landing page untuk kafe, katering, dan jasa profesional di Lebak Bulus, Jakarta Selatan. Cepat dibuka di HP, sesuai skala usaha.',
    h1: 'Jasa pembuatan website untuk bisnis di Lebak Bulus',
    quickSummary:
      'Layanan jasa pembuatan website Lebak Bulus dari chestaadotcom membantu kafe, usaha katering, konsultan, jasa profesional, dan bisnis online di Kelurahan Lebak Bulus, Kecamatan Cilandak, Jakarta Selatan memiliki halaman yang cepat dibuka di HP dan siap mengarahkan pengunjung ke WhatsApp. Solusi Terukur Sesuai Skala Bisnis tergantung kompleksitas.',
    cekCepat: {
      cocokKalau:
        'Bisnismu di sekitar Lebak Bulus ingin memudahkan komuter maupun klien melihat menu pre-order, jam buka, atau alur layanan dan langsung menghubungi lewat WhatsApp.',
      mulaiDari:
        'Audit gratis 30 menit secara online untuk memeriksa halaman yang ada dan merumuskan tujuan utamanya.',
      harga:
        'Landing page sesuai skala usaha tergantung kompleksitas; company profile dan web custom dihitung setelah audit gratis.',
    },
    localContextHeading: 'Kenapa bisnis di Lebak Bulus butuh halaman web yang ringkas dan cepat di HP',
    localContextParagraphs: [
      'Lebak Bulus adalah kelurahan di Kecamatan Cilandak, Jakarta Selatan—bukan bagian dari Tangerang Selatan—yang terletak di sisi barat daya Jakarta dekat perbatasan Tangerang Selatan. Karena Stasiun MRT Jakarta Lebak Bulus berada di sini, banyak pekerja komuter melintas setiap pagi dan sore hari, berdampingan dengan kawasan permukiman serta berbagai usaha seperti kafe, katering, jasa profesional, dan bisnis online.',
      'Pekerja komuter maupun warga di sekitar Lebak Bulus umumnya membuka informasi lewat HP dengan waktu baca yang singkat: mereka ingin memeriksa jam buka kafe, melihat menu pre-order yang bisa diambil sepulang kerja, atau mempelajari alur layanan sebuah kantor konsultan sebelum menjadwalkan diskusi. Apabila halaman web lambat terbuka di jaringan seluler atau informasinya terpecah-pecah, pengunjung sering membatalkan niatnya.',
      'Membangun website untuk kafe dan jasa profesional di Lebak Bulus menuntut halaman statis yang ringan, gambar yang sudah dikompres dengan ukuran tepat, serta struktur tulisan yang langsung menjawab pertanyaan pembaca. Dengan satu tujuan aksi yang jelas di tiap halaman, pengunjung bisa langsung memesan pre-order atau mengisi formulir konsultasi yang diteruskan ke WhatsApp timmu.',
    ],
    businessMixList: [
      'Kafe dan usaha katering di sekitar jalur komuter Stasiun MRT Jakarta Lebak Bulus',
      'Konsultan, kantor jasa profesional, dan penyedia layanan B2B di Cilandak dan Lebak Bulus',
      'Bisnis online yang melayani pengiriman ke Jakarta Selatan dan Tangerang Selatan',
      'Jasa servis dan klinik di sekitar kawasan permukiman Lebak Bulus',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Kafe atau katering dekat jalur komuter dengan sistem pre-order untuk diambil',
        businessType: 'Kafe & Katering di Lebak Bulus',
        challenge:
          'Pekerja komuter yang melintas di sekitar Stasiun MRT Jakarta Lebak Bulus sering ingin memesan kopi atau paket makanan lebih dulu agar bisa langsung diambil tanpa mengantre lama, namun belum ada halaman menu yang praktis.',
        solution:
          'Satu halaman website ringan yang memuat jam buka, daftar menu beserta harga, titik peta lokasi, serta tombol pre-order via WhatsApp untuk pesanan yang siap diambil pada jam tertentu.',
        expectedOutcome:
          'Pelanggan dapat memesan dari HP sebelum tiba di lokasi, dan tim dapur atau barista menerima rincian pesanan lebih teratur.',
      },
      {
        label: 'Contoh skenario',
        title: 'Konsultan atau jasa profesional dengan alur kerja dan formulir konsultasi',
        businessType: 'Jasa Profesional di Lebak Bulus',
        challenge:
          'Calon klien yang mencari jasa konsultan umumnya ingin memahami cakupan layanan dan tahapan proses kerja terlebih dahulu sebelum bersedia meluangkan waktu untuk rapat awal.',
        solution:
          'Website layanan dengan penjelasan alur kerja yang lugas, daftar layanan per kebutuhan, serta formulir konsultasi singkat yang langsung menyampaikan pesan ke WhatsApp atau kontak tim.',
        expectedOutcome:
          'Pengunjung memahami proses kerja sebelum menghubungi, sehingga diskusi awal berjalan jauh lebih fokus.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Lebak Bulus',
    collaborationParagraphs: [
      'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani bisnis di Tangerang Selatan serta Jabodetabek, termasuk di Kelurahan Lebak Bulus, Jakarta Selatan. Pekerjaan utama—mulai dari sesi audit, pengiriman materi, peninjauan prototipe, hingga rilis—berjalan secara online lewat WhatsApp dan video call.',
      'Karena Lebak Bulus berada dekat dengan perbatasan Tangerang Selatan, pertemuan tatap muka juga dimungkinkan sesuai kesepakatan bersama apabila diperlukan. Seluruh proyek dikerjakan melalui empat langkah berikut.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami mempelajari tujuan bisnismu di Lebak Bulus, halaman yang sudah ada, dan pesaing di sekitarmu.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu melihat struktur halaman dan tampilannya terlebih dahulu sebelum website dibangun penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Website dibangun secara statis agar cepat, lalu diuji langsung di layar HP dan di PageSpeed Insights.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Halaman tayang pada domain dan hosting atas namamu sendiri, lalu dipantau setelah pengunjung mulai masuk.',
      },
    ],
    priceHeading: 'Harga dan cakupan pembuatan website di Lebak Bulus',
    priceCopy:
      'Solusi B2B & UMKM untuk landing page, tergantung kompleksitas. Biaya naik kalau jumlah halaman, fitur (misalnya booking atau pembayaran), atau integrasi bertambah. Angka pastinya kami sampaikan setelah audit gratis 30 menit, sebelum kamu membayar apa pun. Landing page sederhana biasanya selesai dalam hitungan hari.',
    priceNote: {
      startingPrice: 'Solusi B2B & UMKM',
      timeline: 'Hitungan hari untuk landing page sederhana; estimasi pasti setelah audit',
      note: 'Domain dan hosting terdaftar atas namamu sendiri.',
    },
    relatedProjectSlugs: ['landing-klinik-estetika', 'chestaa-v2'],
    relatedBlogSlug: 'kenapa-landing-page-lambat-bikin-iklan-boncos',
    faqs: [
      {
        question: 'Apakah kalian melayani bisnis di Jakarta Selatan?',
        answer:
          'Ya, kami melayani bisnis di seluruh wilayah Tangerang Selatan dan Jabodetabek, termasuk Kelurahan Lebak Bulus di Kecamatan Cilandak, Jakarta Selatan. Karena Lebak Bulus dekat dengan perbatasan Tangerang Selatan, tatap muka dimungkinkan sesuai kesepakatan sementara pekerjaan utama tetap berjalan secara online.',
      },
      {
        question: 'Apakah proses pembuatan websitenya bisa sepenuhnya online?',
        answer:
          'Bisa sepenuhnya online. Mulai dari audit gratis 30 menit, pengiriman foto dan materi tulisan, peninjauan prototipe halaman, hingga serah terima domain dan hosting dapat kita selesaikan lewat WhatsApp dan video call.',
      },
      {
        question: 'Berapa harga awal untuk membuat landing page bagi usaha di Lebak Bulus?',
        answer:
          'Landing page sesuai skala bisnis Anda, tergantung kompleksitas halaman. Untuk company profile beberapa halaman atau website dengan fitur khusus, biayanya kami hitungkan secara pasti setelah sesi audit gratis sebelum kamu membayar apa pun.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaLebakBulus',
  },

  // 5B. AI AGENT — LEBAK BULUS
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'lebak-bulus',
    areaName: 'Lebak Bulus',
    indexable: true,
    eyebrow: 'AI agent · Lebak Bulus',
    metaTitle: 'Jasa AI Agent untuk Bisnis di Lebak Bulus | chestaadotcom',
    metaDescription:
      'AI agent WhatsApp untuk bisnis di Lebak Bulus, Jakarta Selatan: rekap pesanan kafe/katering, booking klinik, dan pengingat otomatis. Audit gratis.',
    h1: 'Jasa AI agent untuk bisnis di Lebak Bulus',
    quickSummary:
      'chestaadotcom membangun AI agent WhatsApp untuk bisnis di Lebak Bulus, Kecamatan Cilandak, Jakarta Selatan—mulai dari kafe, katering, dan bisnis online hingga jasa profesional, servis, serta klinik. Agent memahami pesan masuk, mencatat pesanan atau membuat booking di kalender, dan menyerahkan kasus khusus ke stafmu. Biaya dihitung setelah audit gratis.',
    cekCepat: {
      cocokKalau:
        'Usaha kafe, katering, klinik, atau jasa profesionalmu di Lebak Bulus setiap hari menyalin pesanan dan jadwal booking dari chat WhatsApp ke spreadsheet secara manual.',
      mulaiDari:
        'Audit gratis 30 menit untuk memetakan alur chat berulang dan menentukan aturan tindakan agent.',
      harga:
        'Biaya dihitung setelah audit gratis 30 menit sesuai jumlah tool, aturan, dan volume pesan, sebelum kamu membayar apa pun.',
    },
    localContextHeading: 'Kenapa usaha di sekitar Lebak Bulus terbantu oleh AI agent WhatsApp',
    localContextParagraphs: [
      'Kelurahan Lebak Bulus di Kecamatan Cilandak, Jakarta Selatan berada di sisi barat daya Jakarta dekat perbatasan Tangerang Selatan dan menjadi titik ramai karena keberadaan Stasiun MRT Jakarta Lebak Bulus. Banyak kafe, usaha katering, bisnis online, jasa servis, klinik, serta kantor jasa profesional di kawasan ini melayani pelanggan yang bergerak cepat dan mengandalkan komunikasi lewat WhatsApp.',
      'Pada jam sibuk pagi maupun sore hari, pesan pesanan makanan, pertanyaan jadwal servis, atau permintaan janji temu klinik sering masuk secara beruntun. Jika staf harus membalas pertanyaan umum satu per satu lalu mengetik ulang daftar pesanan harian dari WhatsApp ke dalam spreadsheet pada malam hari, waktu kerja tim habis untuk pekerjaan salin-tempel dan rawan terjadi salah catat.',
      'Dengan memasang AI agent WhatsApp untuk bisnis di Lebak Bulus, pesan pelanggan dibaca sesuai konteksnya: agent menjawab pertanyaan umum, memeriksa jadwal atau aturan harga, mencatat pesanan harian ke tabel, dan mengirim rekap untuk pemilik. Bila muncul permintaan di luar aturan atau komplain, agent langsung menyerahkannya ke staf manusia lengkap dengan ringkasan percakapan.',
    ],
    businessMixList: [
      'Kafe dan usaha katering yang menerima pesanan harian lewat WhatsApp',
      'Jasa servis dan klinik di sekitar permukiman Lebak Bulus yang mengatur jadwal booking serta pengingat',
      'Konsultan dan kantor jasa profesional yang menjadwalkan pertemuan awal di kalender',
      'Bisnis online yang mencatat pesanan dan menjawab pertanyaan berulang setiap hari',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Kafe atau katering dengan pencatatan pesanan harian dan rekap untuk pemilik',
        businessType: 'Kafe & Katering di Lebak Bulus',
        challenge:
          'Setiap hari pelanggan mengirim pesanan paket makanan atau minuman lewat chat WhatsApp, dan staf harus menyalin nama, item pesanan, jam ambil, serta catatan khusus ke spreadsheet satu per satu.',
        solution:
          'AI agent yang menjawab pertanyaan menu dan jam operasional, mencatat rincian pesanan harian dari percakapan WhatsApp langsung ke tabel pesanan, serta menyiapkan rekap harian untuk pemilik.',
        expectedOutcome:
          'Pesanan harian tercatat rapi tanpa salin manual yang berulang, dan pemilik dapat memeriksa rekap pesanan serta log tindakan kapan saja.',
      },
      {
        label: 'Contoh skenario',
        title: 'Jasa servis atau klinik dengan booking jadwal dan pengingat otomatis',
        businessType: 'Jasa Servis & Klinik di Lebak Bulus',
        challenge:
          'Pelanggan sering menanyakan jam kosong untuk servis atau kunjungan klinik di luar jam operasional, sementara admin juga harus mengirim pengingat jadwal agar pelanggan tidak lupa datang.',
        solution:
          'AI agent yang menjawab pertanyaan umum layanan, memeriksa slot kosong di kalender untuk membuat booking, mengirim pengingat jadwal otomatis, dan meneruskan kasus di luar aturan ke staf beserta ringkasan chat.',
        expectedOutcome:
          'Booking terjadwal rapi di kalender tanpa bentrok dan staf hanya perlu menangani pertanyaan khusus yang sudah dirangkum oleh agent.',
      },
    ],
    collaborationHeading: 'Cara kami bekerja dengan klien di Lebak Bulus',
    collaborationParagraphs: [
      'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani klien di Tangerang Selatan serta Jabodetabek, termasuk Lebak Bulus di Jakarta Selatan. Pekerjaan utama mulai dari sesi audit, perancangan aturan tindakan, pengujian percakapan nyata, hingga pemantauan log dilakukan secara online lewat WhatsApp dan video call.',
      'Karena Lebak Bulus dekat dengan perbatasan Tangerang Selatan, pertemuan tatap muka juga dimungkinkan sesuai kesepakatan bersama. Kami menerapkan empat tahapan kerja berikut pada setiap proyek AI agent.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Kami memetakan percakapan dan tugas berulang di bisnismu di Lebak Bulus, lalu menyampaikan secara jujur mana yang layak diserahkan ke agent.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Kamu melihat contoh alur percakapan dan daftar aturan tindakan agent sebelum kami membangunnya secara penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Agent dihubungkan ke WhatsApp Business dan tool yang kamu pakai, kemudian diuji dengan percakapan nyata dari bisnismu.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Kami memantau log tindakan, memperbaiki jawaban yang meleset, dan menyesuaikan aturan seiring dipakai oleh timmu.',
      },
    ],
    priceHeading: 'Harga dan cakupan AI agent di Lebak Bulus',
    priceCopy:
      'Biaya AI agent dihitung setelah audit gratis 30 menit, karena bergantung pada jumlah tool yang terhubung, banyaknya aturan bisnis, dan volume pesan. Kamu menerima angkanya sebelum membayar apa pun. Pengerjaan sistem dan AI agent biasanya memakan waktu dalam hitungan minggu, dengan estimasi pasti setelah audit.',
    priceNote: {
      startingPrice: 'Dihitung setelah audit gratis',
      timeline: 'Hitungan minggu; estimasi pasti setelah audit 30 menit',
      note: 'Data bisnismu tetap milikmu; dilengkapi log tindakan dan serah ke manusia.',
    },
    relatedProjectSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedBlogSlug: 'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
    faqs: [
      {
        question: 'Apakah agent bisa mencatat pesanan harian dari WhatsApp ke spreadsheet?',
        answer:
          'Bisa. Agent membaca rincian pesanan dari percakapan WhatsApp sesuai aturan yang kita tentukan, lalu mencatatnya langsung ke tabel spreadsheet atau database dan menyimpan jejaknya di dalam log tindakan.',
      },
      {
        question: 'Apa saja yang perlu saya siapkan sebelum audit?',
        answer:
          'Siapkan sepuluh pertanyaan yang paling sering masuk dari pelanggan, jam operasional dan aturan harga, daftar tindakan yang boleh dilakukan agent, serta siapa staf yang menangani kasus di luar aturan. Empat hal ini sudah cukup untuk kami bahas bersama dalam audit gratis 30 menit.',
      },
      {
        question: 'Apakah pengerjaan untuk bisnis di Lebak Bulus dilakukan secara online atau tatap muka?',
        answer:
          'Pekerjaan utama kami jalankan secara online lewat WhatsApp dan video call supaya efisien. Namun karena Lebak Bulus dekat dengan perbatasan Tangerang Selatan, pertemuan tatap muka juga dimungkinkan sesuai kesepakatan bersama.',
      },
    ],
    updatedAt: '2026-03-20',
    ogImageKey: 'ogAreaLebakBulus',
  },

  // 6. AI AGENT — BINTARO
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'bintaro',
    areaName: 'Bintaro',
    indexable: true,
    eyebrow: 'AI agent · Bintaro',
    metaTitle: 'Jasa AI Agent WhatsApp Bisnis di Bintaro | chestaadotcom',
    metaDescription:
      'Jasa AI Agent WhatsApp untuk klinik, properti, dan kantor B2B di Bintaro. Terkunci SOP, human-in-the-loop, tanpa biaya per-user. Audit gratis 30 menit.',
    h1: 'Jasa AI agent WhatsApp untuk bisnis di Bintaro',
    quickSummary:
      'chestaadotcom membangun AI Agent WhatsApp untuk klinik, developer properti, sekolah swasta, dan kantor jasa di koridor Bintaro Jaya dan Pondok Aren. Agent membaca bahasa alami pelanggan, mengecek kalender atau database, terkunci ketat pada SOP resmi, dan menyerahkan kasus sensitif ke staf manusia. Pertemuan tatap muka di Tangsel tersedia bersama Chesta Azka dan Zeeshan.',
    cekCepat: {
      cocokKalau:
        'Bisnismu di Bintaro menerima banyak chat WhatsApp pasien, orang tua murid, atau calon pembeli properti yang membutuhkan balasan cepat di luar jam kerja.',
      mulaiDari:
        'Audit gratis 30 menit online atau tatap muka di koridor Bintaro–BSD bersama Chesta Azka dan Zeeshan.',
      harga:
        'Dihitung sesuai ruang lingkup setelah audit gratis 30 menit, DP 50% / pelunasan 50%, tanpa biaya per-user.',
    },
    localContextHeading: 'Konteks bisnis koridor Bintaro Jaya yang membutuhkan AI Agent terkunci SOP',
    localContextParagraphs: [
      'Koridor Bintaro Jaya (Sektor 1 hingga Sektor 9, Bintaro Xchange, dan kawasan komersial Boulevard Bintaro) dipadati klinik gigi dan estetika, sekolah swasta, agensi properti, serta studio jasa profesional yang melayani keluarga dan pelaku usaha Tangerang Selatan hingga Jakarta Selatan.',
      'Banyak pertanyaan WhatsApp di koridor ini masuk pada malam hari setelah jam pulang kantor atau akhir pekan. Tanpa sistem penerimaan 24 jam yang terhubung ke kalender dan SOP resmi, prospek berkualitas sering dingin sebelum admin membuka ponsel keesokan paginya.',
      'Dengan AI Agent WhatsApp dari chestaadotcom, setiap pesan dijawab sesuai panduan resmi bisnis Anda, dicatat otomatis ke kalender atau spreadsheet/CRM, dan segera diserahkan ke staf manusia saat muncul pertanyaan medis, komplain, atau negosiasi khusus.',
    ],
    businessMixList: [
      'Klinik gigi, klinik estetika, dan praktik spesialis di koridor Boulevard Bintaro Jaya',
      'Kantor pemasaran properti dan agen hunian sekunder sekitar Sektor 7 hingga Sektor 9',
      'Sekolah swasta dan lembaga kursus yang menangani pertanyaan pendaftaran orang tua',
      'Restoran keluarga, kafe, dan jasa katering sekitar kawasan komersial Bintaro',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Klinik estetika & gigi di Bintaro mengelola booking dan pengingat kontrol',
        businessType: 'Klinik di Bintaro Jaya',
        challenge:
          'Pasien mengirim pesan malam hari untuk menanyakan slot dokter gigi atau perawatan kulit akhir pekan, sementara resepsionis baru membalas keesokan siang.',
        solution:
          'AI Agent mengecek slot kalender dokter, mengonfirmasi jadwal sesuai SOP, mengirim pengingat H-1, dan mengalihkan pertanyaan medis langsung ke perawat.',
        expectedOutcome:
          'Jadwal terisi rapi tanpa bentrok dan front office bebas dari pencatatan ulang manual.',
      },
      {
        label: 'Contoh skenario',
        title: 'Sekolah swasta menangani lonjakan pertanyaan PPDB orang tua',
        businessType: 'Lembaga Pendidikan di Bintaro',
        challenge:
          'Saat masa penerimaan siswa baru, admin kewalahan menjawab pertanyaan syarat dokumen, jadwal observasi, dan program pendidikan yang berulang.',
        solution:
          'AI Agent menjawab panduan PPDB 24 jam terkunci pada buku panduan yayasan, mencatat jadwal kunjungan orang tua, dan meneruskan pertanyaan khusus ke panitia.',
        expectedOutcome:
          'Orang tua memperoleh informasi akurat kapan saja dan data calon pendaftar langsung tersusun rapi.',
      },
    ],
    collaborationHeading: 'Kolaborasi langsung bersama Co-Founder di koridor Bintaro & Tangsel',
    collaborationParagraphs: [
      'Karena basis kami di BSD, Tangerang Selatan berdekatan langsung dengan Bintaro Jaya, diskusi awal dapat dilakukan secara online lewat video call maupun pertemuan tatap muka terjadwal bersama Chesta Azka dan Zeeshan.',
      'Setiap proyek berjalan bertahap mulai dari audit gratis 30 menit, perancangan prototipe alur & guardrails SOP, pengujian skenario lapangan, hingga serah terima 100% kepemilikan aset kepada perusahaan Anda.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Membedah pola pesan WhatsApp bisnis Anda di Bintaro serta menentukan batas tindakan AI dan staf manusia.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Menyusun basis pengetahuan SOP resmi, skema tool kalender/CRM, dan pemicu human-in-the-loop.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Menguji AI Agent pada transkrip nyata termasuk skenario di luar SOP melalui WhatsApp Business Platform resmi.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Serah terima penuh 100% kode, server, dan database kepada bisnis Anda disertai pemantauan log awal.',
      },
    ],
    priceHeading: 'Ruang lingkup & struktur kerja sama AI Agent di Bintaro',
    priceCopy:
      'Investasi dihitung transparan sesuai ruang lingkup setelah sesi Audit Gratis 30 Menit (DP 50% sebelum pengerjaan dan pelunasan 50% sebelum serah terima) tanpa biaya lisensi per-user kepada chestaadotcom.',
    priceNote: {
      startingPrice: 'Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
      timeline: 'Hitungan minggu; jadwal pasti setelah sesi audit',
      note: '100% kepemilikan domain, server, kode sumber, dan data di tangan klien.',
    },
    relatedProjectSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedBlogSlug: 'aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
    faqs: [
      {
        question: 'Bisakah tim chestaadotcom bertemu tatap muka di area Bintaro Jaya?',
        answer:
          'Bisa. Kami berbasis di BSD, Tangerang Selatan dan melayani diskusi online maupun pertemuan tatap muka terjadwal bersama Chesta Azka dan Zeeshan di area Bintaro, BSD, dan Tangerang Selatan.',
      },
      {
        question: 'Apakah AI Agent WhatsApp aman dari blokir dan patuh aturan Meta 2026?',
        answer:
          'Ya. Sistem dibangun di atas WhatsApp Business Platform resmi sebagai pendukung layanan bisnis Anda sendiri, terkunci pada SOP resmi, dan tidak memakai data percakapan untuk melatih model AI pihak ketiga.',
      },
      {
        question: 'Apakah ada biaya tambahan setiap kali kami menambah jumlah admin cabang di Bintaro?',
        answer:
          'Tidak ada biaya per-user kepada chestaadotcom. Perusahaan Anda memegang 100% kepemilikan kode sumber, infrastruktur, dan data.',
      },
    ],
    updatedAt: '2026-12-30',
    ogImageKey: 'ogAreaTangerangSelatan',
  },

  // 7. AI AGENT — ALAM SUTERA
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'alam-sutera',
    areaName: 'Alam Sutera',
    indexable: true,
    eyebrow: 'AI agent · Alam Sutera',
    metaTitle: 'Jasa AI Agent WhatsApp di Alam Sutera | chestaadotcom',
    metaDescription:
      'Jasa AI Agent WhatsApp untuk perusahaan, klinik, dan bisnis F&B di Alam Sutera. Kualifikasi prospek 24 jam, SOP-locked, dan milik penuh. Audit gratis.',
    h1: 'Jasa AI agent WhatsApp untuk bisnis di Alam Sutera',
    quickSummary:
      'chestaadotcom merancang AI Agent WhatsApp untuk perkantoran B2B, showroom properti, klinik spesialis, dan brand F&B di koridor Alam Sutera dan Serpong Utara. Sistem mengkualifikasi prospek iklan 24 jam, terhubung ke kalender dan database internal, serta dilengkapi human-in-the-loop tanpa biaya per-user.',
    cekCepat: {
      cocokKalau:
        'Perusahaan atau outlet Anda di Alam Sutera menerima banyak pesan prospek iklan dan pertanyaan operasional harian yang menguras waktu admin.',
      mulaiDari:
        'Audit gratis 30 menit online atau tatap muka terjadwal di area Alam Sutera–BSD bersama Chesta Azka dan Zeeshan.',
      harga:
        'Dihitung sesuai ruang lingkup setelah audit gratis 30 menit, DP 50% / pelunasan 50%, tanpa biaya per-user.',
    },
    localContextHeading: 'Kebutuhan otomasi WhatsApp B2B di koridor bisnis Alam Sutera',
    localContextParagraphs: [
      'Kawasan Alam Sutera berkembang pesat sebagai koridor perkantoran modern (Synergy Building, Prominence Tower, kawasan bisnis Jalur Sutera), showroom arsitektur dan interior, klinik kesehatan, hingga klaster kuliner dan ritel bervolume tinggi.',
      'Bisnis di koridor ini umumnya mengandalkan kampanye Meta Ads, Google Ads, dan rujukan B2B yang bermuara di WhatsApp. Ketika pesan masuk di malam hari atau akhir pekan hanya dibalas menu angka kaku, calon klien bernilai tinggi cepat berpindah ke kompetitor.',
      'AI Agent WhatsApp buatan chestaadotcom memahami pertanyaan berlapis secara alami, menarik jawaban akurat khusus dari SOP resmi perusahaan Anda, mencatat ringkasan prospek langsung ke CRM atau spreadsheet, lalu menyerahkan percakapan hangat kepada sales atau PIC terkait.',
    ],
    businessMixList: [
      'Perusahaan B2B, distributor, dan kantor layanan profesional di sepanjang Jalur Sutera',
      'Showroom interior, studio arsitektur, kontraktor, dan developer properti Alam Sutera',
      'Klinik gigi, estetika, dan pusat layanan kesehatan keluarga',
      'Restoran, kafe, dan brand F&B multi-cabang di kawasan komersial Alam Sutera',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Showroom interior & kontraktor menyaring brief proyek dari iklan Meta Ads',
        businessType: 'Studio & Kontraktor di Alam Sutera',
        challenge:
          'Pesan masuk menanyakan estimasi renovasi ruko atau hunian tanpa rincian lokasi dan luas, sehingga tim estimator habis waktu melakukan tanya-jawab dasar.',
        solution:
          'AI Agent menyaring lokasi, jenis bangunan, estimasi luas, dan jadwal konsultasi sesuai SOP tanpa menebak angka RAB, lalu menyimpan brief terstruktur ke tabel pipeline.',
        expectedOutcome:
          'Estimator langsung menerima brief proyek lengkap beserta jadwal pertemuan terkonfirmasi.',
      },
      {
        label: 'Contoh skenario',
        title: 'Kantor distribusi B2B melayani cek stok dan permintaan penawaran',
        businessType: 'Distributor B2B di Alam Sutera',
        challenge:
          'Tim admin sales kewalahan menjawab pertanyaan ketersediaan item dan jadwal pengiriman dari puluhan pelanggan ritel secara bersamaan.',
        solution:
          'AI Agent memeriksa data ketersediaan sesuai hak akses, mencatat permintaan penawaran ke sistem internal, dan meneruskan negosiasi harga khusus ke sales manusia.',
        expectedOutcome:
          'Respons pelanggan jauh lebih cepat sementara kendali komersial tetap di tangan tim sales.',
      },
    ],
    collaborationHeading: 'Diskusi langsung bersama Chesta Azka & Zeeshan di Tangerang Selatan',
    collaborationParagraphs: [
      'Lokasi kami di BSD hanya berjarak singkat dari Alam Sutera, sehingga Anda dapat memilih audit online via Google Meet maupun diskusi tatap muka terjadwal langsung bersama kedua pendiri kami.',
      'Rekam jejak kami mencakup studi kasus Rumah Tropis (<2 detik di seluler) serta pengalaman proyek nyata (klien dirahasiakan) pada sistem pencatatan suhu/stok brand minuman, gudang logistik, dan pondok pesantren.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Memetakan transkrip chat, sumber iklan, dan alur tindak lanjut operasional tim Anda di Alam Sutera.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Menetapkan dokumen SOP, validasi tool database/kalender, dan titik eskalasi ke staf manusia.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Menguji skenario percakapan nyata, salah ketik, dan batas keamanan sebelum aktivasi penuh.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Serah terima penuh 100% kepemilikan aset kepada perusahaan Anda dengan pemantauan log awal.',
      },
    ],
    priceHeading: 'Ruang lingkup & kepemilikan sistem AI Agent di Alam Sutera',
    priceCopy:
      'Ruang lingkup disusun tertulis setelah Audit Gratis 30 Menit tanpa biaya lisensi per-user. Termin pembayaran jelas: DP 50% sebelum mulai dan pelunasan 50% sebelum serah terima.',
    priceNote: {
      startingPrice: 'Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
      timeline: 'Hitungan minggu; jadwal pasti setelah sesi audit',
      note: '100% kepemilikan domain, server, kode sumber, dan data di tangan klien.',
    },
    relatedProjectSlugs: ['lead-properti', 'pemroses-dokumen'],
    relatedBlogSlug: 'aturan-meta-ai-whatsapp-business-api-2026-aman-sop',
    faqs: [
      {
        question: 'Apakah tim chestaadotcom bisa datang berdiskusi langsung di kawasan Alam Sutera?',
        answer:
          'Ya. Pertemuan tatap muka di area Alam Sutera, BSD City, dan Tangerang Selatan dapat dijadwalkan langsung bersama Chesta Azka dan Zeeshan setelah kontak awal via WhatsApp.',
      },
      {
        question: 'Apakah AI Agent bisa diintegrasikan dengan spreadsheet atau CRM yang sudah kami pakai?',
        answer:
          'Bisa. Saat sesi audit 30 menit kami meninjau alat yang sudah digunakan tim Anda agar integrasi berjalan rapi tanpa memaksa ganti sistem dari nol.',
      },
      {
        question: 'Bagaimana jaminan bahwa AI tidak mengarang angka harga atau janji di luar SOP?',
        answer:
          'Setiap AI Agent dilengkapi guardrails deterministik di sisi server dan jalur Human-in-the-Loop sehingga topik komersial sensitif otomatis dialihkan ke staf manusia.',
      },
    ],
    updatedAt: '2026-12-30',
    ogImageKey: 'ogAreaBsdCity',
  },

  // 8. AI AGENT — JAKARTA SELATAN
  {
    serviceSlug: 'ai-agent',
    serviceName: 'AI agent',
    areaSlug: 'jakarta-selatan',
    areaName: 'Jakarta Selatan',
    indexable: true,
    eyebrow: 'AI agent · Jakarta Selatan',
    metaTitle: 'Jasa AI Agent WhatsApp Jakarta Selatan | chestaadotcom',
    metaDescription:
      'Jasa AI Agent WhatsApp B2B di Jakarta Selatan: otomatisasi CS, booking kalender, CRM & follow-up terkunci SOP tanpa biaya per-user. Audit gratis 30 menit.',
    h1: 'Jasa AI agent WhatsApp untuk perusahaan B2B di Jakarta Selatan',
    quickSummary:
      'chestaadotcom membangun AI Agent WhatsApp dan otomasi workflow B2B bagi perusahaan, klinik premium, konsultan, dan developer di Jakarta Selatan (TB Simatupang, Cilandak, Pondok Indah, Kemang, hingga SCBD). Terkunci SOP resmi dengan human-in-the-loop, patuh aturan Meta, dan 100% kepemilikan aset tanpa biaya per-user.',
    cekCepat: {
      cocokKalau:
        'Tim sales, admin, atau front office perusahaan Anda di Jakarta Selatan kewalahan menangani volume WhatsApp B2B dan pencatatan manual lintas aplikasi.',
      mulaiDari:
        'Audit gratis 30 menit bersama Chesta Azka & Zeeshan (online via Google Meet atau pertemuan terjadwal koridor Jaksel–Tangsel).',
      harga:
        'Dihitung sesuai ruang lingkup setelah audit gratis 30 menit, DP 50% / pelunasan 50%, tanpa biaya per-user.',
    },
    localContextHeading: 'Standar respons cepat & tata kelola data bagi perusahaan di Jakarta Selatan',
    localContextParagraphs: [
      'Perusahaan jasa B2B, klinik spesialis, studio arsitektur, dan kantor korporasi di koridor Jakarta Selatan (TB Simatupang, Cilandak, Pondok Indah, Kebayoran, dan Kemang) beroperasi dengan ekspektasi kecepatan respons tinggi serta disiplin kepatuhan data pelanggan yang ketat.',
      'Di satu sisi, prospek korporasi mengharapkan jawaban kontekstual segera setelah mengklik iklan atau website; di sisi lain, manajemen tidak dapat menoleransi bot generik yang mengarang estimasi biaya, melanggar aturan WhatsApp Business Platform, atau menyimpan data chat di platform vendor tanpa kendali.',
      'chestaadotcom merancang AI Agent WhatsApp custom yang membaca dokumen SOP terisolasi milik perusahaan Anda, mengeksekusi aksi nyata ke kalender, CRM, dan alur quotation/invoice, serta memicu eskalasi human-in-the-loop saat percakapan masuk ke tahap negosiasi atau NDA.',
    ],
    businessMixList: [
      'Perusahaan jasa B2B, konsultan, dan kantor operasional di koridor TB Simatupang & Cilandak',
      'Klinik gigi, klinik estetika, dan pusat layanan kesehatan di Pondok Indah, Kemang & Kebayoran',
      'Developer properti, studio arsitektur, dan kontraktor komersial Jakarta Selatan',
      'Distributor dan brand ritel multi-cabang yang membutuhkan integrasi WhatsApp ke database internal',
    ],
    scenarios: [
      {
        label: 'Contoh skenario',
        title: 'Kantor jasa B2B di TB Simatupang mengkualifikasi prospek & menjadwalkan rapat',
        businessType: 'Perusahaan Jasa B2B di Jakarta Selatan',
        challenge:
          'Calon klien korporasi menghubungi via WhatsApp di sela jadwal rapat untuk menanyakan ruang lingkup layanan dan ketersediaan diskusi teknis, namun respons lambat membuat peluang terlewat.',
        solution:
          'AI Agent menjawab ruang lingkup sesuai SOP, menangkap nama perusahaan, kebutuhan inti, dan slot rapat dari kalender tim, lalu mengirim ringkasan ke account executive.',
        expectedOutcome:
          'Prospek B2B terlayani profesional 24 jam tanpa menambah beban administrasi manual.',
      },
      {
        label: 'Contoh skenario',
        title: 'Klinik spesialis di Pondok Indah & Kemang mengurangi antrean chat front office',
        businessType: 'Klinik Spesialis di Jakarta Selatan',
        challenge:
          'Tingginya volume chat pertanyaan jadwal dokter, persiapan tindakan, dan perubahan janji membuat staf front office kewalahan melayani pasien di lokasi.',
        solution:
          'AI Agent mengelola booking dan pengingat kontrol H-1 otomatis sambil mengunci seluruh pertanyaan medis agar langsung ditangani tim klinis.',
        expectedOutcome:
          'Front office fokus melayani pasien yang hadir langsung sementara konversi chat tetap terjaga.',
      },
    ],
    collaborationHeading: 'Akses mudah antara koridor Jakarta Selatan dan basis kami di BSD Tangsel',
    collaborationParagraphs: [
      'Terhubung langsung melalui koridor tol Serpong–Pondok Indah–TB Simatupang, tim kami melayani klien Jakarta Selatan dengan kolaborasi harian online yang cepat serta pertemuan tatap muka terjadwal langsung bersama Co-Founders Chesta Azka dan Zeeshan.',
      'Semua proyek dilindungi kerahasiaan data (NDA), bebas biaya langganan per-user, dan menyerahkan 100% repositori kode, server, serta basis data ke perusahaan Anda.',
    ],
    processSteps: [
      {
        stepNumber: '1',
        title: 'Audit gratis (30 menit)',
        sentence:
          'Menganalisis alur pesan WhatsApp, kebutuhan integrasi CRM/database, dan garis batas kepatuhan SOP perusahaan Anda.',
      },
      {
        stepNumber: '2',
        title: 'Rancang dan prototipe',
        sentence:
          'Menyusun arsitektur tool-calling, aturan deterministik, dan alur serah terima ke staf sebelum pengembangan penuh.',
      },
      {
        stepNumber: '3',
        title: 'Bangun dan uji',
        sentence:
          'Pengujian ketat pada skenario B2B nyata di atas WhatsApp Business Platform resmi Meta.',
      },
      {
        stepNumber: '4',
        title: 'Rilis dan rawat',
        sentence:
          'Serah terima penuh 100% aset digital dengan log audit transparan dan pendampingan operasional awal.',
      },
    ],
    priceHeading: 'Struktur investasi & kepemilikan penuh untuk klien Jakarta Selatan',
    priceCopy:
      'Setiap proyek dihitung secara objektif sesuai ruang lingkup setelah sesi Audit Gratis 30 Menit. Termin pembayaran transparan (DP 50% dan pelunasan 50% sebelum serah terima) dengan 100% kepemilikan aset dan tanpa biaya lisensi per-user.',
    priceNote: {
      startingPrice: 'Dihitung sesuai ruang lingkup setelah audit gratis 30 menit',
      timeline: 'Hitungan minggu; estimasi tertulis setelah audit',
      note: '100% kepemilikan domain, server, kode sumber, dan data di tangan perusahaan Anda.',
    },
    relatedProjectSlugs: ['wa-concierge-klinik', 'pemroses-dokumen'],
    relatedBlogSlug: 'agentic-ai-vs-chatbot-faq-whatsapp-bisnis-b2b',
    faqs: [
      {
        question: 'Apakah chestaadotcom melayani perusahaan di TB Simatupang, Cilandak, dan area Jakarta Selatan lainnya?',
        answer:
          'Ya. Kami rutin melayani klien B2B di seluruh koridor Jakarta Selatan dan Jabodetabek dengan kolaborasi online yang efisien serta opsi pertemuan tatap muka terjadwal bersama kedua co-founder.',
      },
      {
        question: 'Bagaimana jaminan kerahasiaan dokumen SOP dan database pelanggan korporasi kami?',
        answer:
          'Setiap kerja sama dilindungi NDA, data percakapan tidak dipakai melatih model AI pihak ketiga, dan seluruh server serta database berada di bawah kendali dan kepemilikan penuh perusahaan Anda.',
      },
      {
        question: 'Apakah tim kami harus membayar lisensi bulanan per kursi admin saat volume operasional bertambah?',
        answer:
          'Tidak. Tidak ada biaya per-user kepada chestaadotcom; perusahaan Anda hanya menanggung biaya pemakaian infrastruktur dan API resmi langsung pada akun sendiri.',
      },
    ],
    updatedAt: '2026-12-30',
    ogImageKey: 'ogAreaLebakBulus',
  },
];

// Generate prepared non-indexable area records (indexable: false) for remaining prepared areas
const NON_INDEXABLE_SLUGS: NonIndexableAreaSlug[] = [
  'alam-sutera',
  'bintaro',
  'gading-serpong',
  'serpong',
  'ciputat',
];

const PROMOTED_AI_AGENT_AREAS = new Set<AreaSlug>(['alam-sutera', 'bintaro', 'jakarta-selatan']);

export const PREPARED_NON_INDEXABLE_PAGES_ID: ServiceAreaPageData[] =
  NON_INDEXABLE_SLUGS.flatMap((areaSlug) => {
    const area = AREAS[areaSlug];
    return (['pembuatan-website', 'ai-agent'] as const)
      .filter((serviceSlug) => !(serviceSlug === 'ai-agent' && PROMOTED_AI_AGENT_AREAS.has(areaSlug)))
      .map((serviceSlug) => {
      const isWeb = serviceSlug === 'pembuatan-website';
      return {
        serviceSlug,
        serviceName: isWeb ? 'Pembuatan website dan landing page' : 'AI agent',
        areaSlug,
        areaName: area.name,
        indexable: false,
        eyebrow: `${isWeb ? 'Pembuatan website' : 'AI agent'} · ${area.name}`,
        metaTitle: isWeb
          ? `Jasa Pembuatan Website di ${area.name} | chestaadotcom`
          : `Jasa AI Agent untuk Bisnis di ${area.name} | chestaadotcom`,
        metaDescription: isWeb
          ? `Pembuatan website dan landing page untuk bisnis di ${area.name} dan Tangerang Selatan. Cepat dibuka di HP, sesuai skala usaha.`
          : `AI agent untuk bisnis di ${area.name} dan Tangerang Selatan: balas WhatsApp, booking, dan follow-up otomatis. Audit gratis.`,
        h1: isWeb
          ? `Jasa pembuatan website untuk bisnis di ${area.name}`
          : `Jasa AI agent untuk bisnis di ${area.name}`,
        quickSummary: isWeb
          ? `Pembuatan website dan landing page dari chestaadotcom untuk bisnis di ${area.name} dan Tangerang Selatan. Cepat dibuka di HP dan punya satu tujuan jelas. Solusi Terukur Sesuai Skala Bisnis, tergantung kompleksitas.`
          : `AI agent dari chestaadotcom untuk bisnis di ${area.name} dan Tangerang Selatan: memahami pesan pelanggan, memakai kalender atau database, dan menyerahkan kasus khusus ke manusia. Biaya dihitung setelah audit gratis.`,
        cekCepat: {
          cocokKalau: isWeb
            ? `Bisnismu di ${area.name} butuh halaman cepat untuk iklan atau pencarian lokal.`
            : `Timmu di ${area.name} sering membalas pertanyaan WhatsApp yang sama setiap hari.`,
          mulaiDari: 'Audit gratis 30 menit sebelum kamu membayar apa pun.',
          harga: isWeb ? 'Solusi B2B & UMKM tergantung kompleksitas.' : 'Dihitung setelah audit gratis.',
        },
        localContextHeading: `Layanan untuk bisnis di ${area.name}`,
        localContextParagraphs: [area.factsSummaryId],
        businessMixList: area.typicalBusinessesId,
        scenarios: [
          {
            label: 'Contoh skenario',
            title: isWeb ? 'Halaman layanan dan booking WhatsApp' : 'Booking dan tanya-jawab WhatsApp',
            businessType: `Bisnis di ${area.name}`,
            challenge: 'Calon pelanggan membutuhkan informasi layanan yang jelas di HP.',
            solution: isWeb
              ? 'Halaman statis yang cepat dibuka dengan tombol WhatsApp.'
              : 'AI agent yang terhubung ke WhatsApp Business dan kalender.',
            expectedOutcome: 'Pelanggan terlayani dengan cepat dan terarah.',
          },
          {
            label: 'Contoh skenario',
            title: isWeb ? 'Profil layanan dan formulir konsultasi' : 'Pencatatan data dan serah ke staf',
            businessType: `Jasa di ${area.name}`,
            challenge: 'Pertanyaan berulang menyita waktu tim setiap hari.',
            solution: isWeb
              ? 'Halaman layanan dengan alur kerja dan formulir kontak.'
              : 'Agent mencatat informasi awal dan meneruskan kasus khusus ke staf.',
            expectedOutcome: 'Tim menerima pesan yang sudah jelas kebutuhannya.',
          },
        ],
        collaborationHeading: `Cara kami bekerja dengan klien di ${area.name}`,
        collaborationParagraphs: [
          'chestaadotcom berbasis di BSD, Tangerang Selatan dan melayani klien secara online lewat WhatsApp dan video call maupun tatap muka di area Tangerang Selatan sesuai kesepakatan.',
        ],
        processSteps: [
          {
            stepNumber: '1',
            title: 'Audit gratis (30 menit)',
            sentence: 'Kami melihat tujuan bisnismu dan alur yang berjalan saat ini.',
          },
          {
            stepNumber: '2',
            title: 'Rancang dan prototipe',
            sentence: 'Kamu meninjau rancangan sebelum dibangun penuh.',
          },
          {
            stepNumber: '3',
            title: 'Bangun dan uji',
            sentence: 'Sistem dibangun dan diuji sebelum rilis.',
          },
          {
            stepNumber: '4',
            title: 'Rilis dan rawat',
            sentence: 'Dipantau dan disesuaikan setelah berjalan.',
          },
        ],
        priceHeading: 'Harga dan cakupan',
        priceCopy: isWeb
          ? 'Solusi B2B & UMKM untuk landing page, tergantung kompleksitas. Angka pasti disampaikan setelah audit gratis.'
          : 'Biaya dihitung setelah audit gratis 30 menit, sebelum kamu membayar apa pun.',
        priceNote: {
          startingPrice: isWeb ? 'Solusi B2B & UMKM' : 'Dihitung setelah audit gratis',
          timeline: isWeb ? 'Hitungan hari' : 'Hitungan minggu',
          note: 'Estimasi pasti setelah audit gratis.',
        },
        relatedProjectSlugs: isWeb
          ? ['landing-klinik-estetika', 'chestaa-v2']
          : ['wa-concierge-klinik', 'pemroses-dokumen'],
        relatedBlogSlug: isWeb
          ? 'berapa-biaya-bikin-website-bisnis-panduan-harga'
          : 'otomasi-whatsapp-ai-klinik-fnb-alur-kerja',
        faqs: [
          {
            question: 'Bagaimana cara memulai?',
            answer: 'Mulai dari audit gratis 30 menit via WhatsApp atau video call.',
          },
          {
            question: 'Berapa biayanya?',
            answer: isWeb
              ? 'Landing page sesuai skala usaha tergantung kompleksitas.'
              : 'Dihitung setelah audit gratis sesuai jumlah tool dan aturan.',
          },
          {
            question: 'Bagaimana kepemilikan data?',
            answer: 'Data tetap milikmu, dan domain serta hosting terdaftar atas namamu.',
          },
        ],
        updatedAt: '2026-03-20',
        ogImageKey: 'ogDefault',
      };
    });
  });

export const ALL_SERVICE_AREA_PAGES_ID: ServiceAreaPageData[] = [
  ...SERVICE_AREA_PAGES_ID,
  ...PREPARED_NON_INDEXABLE_PAGES_ID,
];

export function getAreaBySlug(slug: string): AreaDefinition | undefined {
  return AREAS[slug as AreaSlug];
}

