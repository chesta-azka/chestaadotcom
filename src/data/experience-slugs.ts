/**
 * Lightweight bilingual slug map for real/flagship portfolio case studies.
 * Decouples initial bundle routing (src/lib/i18n.ts) from the full 52KB experience corpus.
 */

export interface RealProjectSlugPair {
  id: 'minuman' | 'pesantren' | 'gudang' | 'rumah-tropis';
  slugId: string;
  slugEn: string;
  slugAliases?: readonly string[];
}

export const REAL_PROJECT_SLUG_PAIRS: readonly RealProjectSlugPair[] = [
  {
    id: 'minuman',
    slugId: 'sistem-pencatatan-suhu-stok-barang-gagal-brand-minuman',
    slugEn: 'beverage-cold-chain-temperature-inventory-defect-tracking',
    slugAliases: [
      'sistem-pencatatan-brand-minuman',
      'beverage-brand-recording-system',
      'sistem-pencatatan-suhu-stok-barang-gagal',
    ],
  },
  {
    id: 'pesantren',
    slugId: 'sistem-pondok-pesantren',
    slugEn: 'islamic-boarding-school-system',
  },
  {
    id: 'gudang',
    slugId: 'sistem-operasional-gudang-logistik',
    slugEn: 'sistem-operasional-gudang-logistik',
    slugAliases: ['sistem-gudang-logistik', 'logistics-warehouse-system'],
  },
  {
    id: 'rumah-tropis',
    slugId: 'rumah-tropis',
    slugEn: 'rumah-tropis',
    slugAliases: ['rumah-tropis-proptech', 'proptech-rumah-tropis'],
  },
];

export function getRealProjectSlugPair(slug: string): RealProjectSlugPair | undefined {
  const clean = slug.trim().toLowerCase();
  return REAL_PROJECT_SLUG_PAIRS.find(
    (item) =>
      item.slugId === clean ||
      item.slugEn === clean ||
      item.id === clean ||
      (item.slugAliases && item.slugAliases.includes(clean))
  );
}
