import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Gauge, MapPin } from 'lucide-react';
import { Card, Badge, Tag } from '../ui/DesignSystem';
import type { TopicClusterId } from '../../data/clusters';
import { getUnifiedAreaPath, type AreaSlug } from '../../data/service-areas';

export interface RelatedLocalContextBlockProps {
  clusterId: TopicClusterId;
  locale: 'id' | 'en';
}

interface PriorityAreaCardMeta {
  slug: AreaSlug;
  nameId: string;
  nameEn: string;
  focusId: string;
  focusEn: string;
}

const PRIORITY_AREA_META: Partial<Record<AreaSlug, PriorityAreaCardMeta>> = {
  'bsd-city': {
    slug: 'bsd-city',
    nameId: 'BSD City',
    nameEn: 'BSD City',
    focusId: 'Hub perkantoran B2B, properti, & basis operasional CHESTAADOTCOM',
    focusEn: 'B2B office hub, property, & CHESTAADOTCOM operational base',
  },
  'alam-sutera': {
    slug: 'alam-sutera',
    nameId: 'Alam Sutera',
    nameEn: 'Alam Sutera',
    focusId: 'Distributor B2B, showroom material/interior, & ekstraksi invoice HITL',
    focusEn: 'B2B distributors, material showrooms, & HITL invoice extraction',
  },
  bintaro: {
    slug: 'bintaro',
    nameId: 'Bintaro',
    nameEn: 'Bintaro',
    focusId: 'Klinik kesehatan/estetika, firma desain-bangun, & kualifikasi WA 24/7',
    focusEn: 'Clinics, design-build architecture firms, & 24/7 WhatsApp qualification',
  },
  serpong: {
    slug: 'serpong',
    nameId: 'Serpong',
    nameEn: 'Serpong',
    focusId: 'Pergudangan, distribusi rantai dingin, & pencatatan stok/suhu mobile',
    focusEn: 'Warehousing, cold-chain distribution, & mobile stock/temperature logging',
  },
  pamulang: {
    slug: 'pamulang',
    nameId: 'Pamulang',
    nameEn: 'Pamulang',
    focusId: 'Usaha jasa lapangan, F&B multi-outlet, & laporan operasional HP',
    focusEn: 'Field services, multi-outlet F&B, & mobile daily operations reports',
  },
  'jurang-mangu': {
    slug: 'jurang-mangu',
    nameId: 'Jurang Mangu',
    nameEn: 'Jurang Mangu',
    focusId: 'Institusi pendidikan, pesantren, & sistem administrasi terpusat',
    focusEn: 'Educational institutions, boarding schools, & centralized admin systems',
  },
  'lebak-bulus': {
    slug: 'lebak-bulus',
    nameId: 'Lebak Bulus',
    nameEn: 'Lebak Bulus',
    focusId: 'Perusahaan jasa & korporasi Jakarta Selatan, efisiensi ROAS & SOP AI',
    focusEn: 'South Jakarta corporate firms, ROAS efficiency & internal SOP AI',
  },
};

const CLUSTER_AREA_MAPPING: Record<
  TopicClusterId,
  [AreaSlug, AreaSlug, AreaSlug]
> = {
  'agentic-ai': ['bsd-city', 'alam-sutera', 'lebak-bulus'],
  'website-dan-performa': ['bsd-city', 'bintaro', 'alam-sutera'],
  'seo-lokal-dan-geo': ['bsd-city', 'bintaro', 'lebak-bulus'],
  'otomasi-dan-software': ['serpong', 'pamulang', 'jurang-mangu'],
  'biaya-dan-memilih-vendor': ['bsd-city', 'serpong', 'jurang-mangu'],
};

export const RelatedLocalContextBlock: React.FC<
  RelatedLocalContextBlockProps
> = ({ clusterId, locale }) => {
  const isEn = locale === 'en';
  const areaSlugs =
    CLUSTER_AREA_MAPPING[clusterId] || ['bsd-city', 'alam-sutera', 'bintaro'];
  const mappedAreas = areaSlugs
    .map((slug) => PRIORITY_AREA_META[slug])
    .filter((item): item is PriorityAreaCardMeta => Boolean(item));

  const rumahTropisHref = isEn
    ? '/en/portfolio/rumah-tropis'
    : '/id/portfolio/rumah-tropis';

  return (
    <section
      id="konteks-lokal-dan-studi-kasus"
      aria-label={
        isEn
          ? 'Flagship Case Study & Relevant Service Areas'
          : 'Studi Kasus Unggulan & Area Layanan Terkait'
      }
      className="scroll-mt-28 mt-8 space-y-5"
    >
      <Card variant="soft" padding="lg" className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[rgba(91,60,196,0.14)]">
          <div className="space-y-1">
            <Tag>
              {isEn
                ? 'PROVEN ARCHITECTURE & LOCAL COVERAGE'
                : 'ARSITEKTUR TERBUKTI & CAKUPAN LOKAL'}
            </Tag>
            <h2 className="text-[20px] md:text-[23px] font-bold text-[#17122B] leading-[1.3]">
              {isEn
                ? 'Flagship Case Study & Relevant B2B Service Areas'
                : 'Studi Kasus Unggulan & Area Layanan B2B Terkait'}
            </h2>
          </div>
          <Link
            to={isEn ? '/en/areas' : '/id/area'}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6A3FD0] hover:underline shrink-0"
          >
            <span>{isEn ? 'All service areas' : 'Semua area layanan'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Flagship Case Study: Rumah Tropis */}
        <div className="rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="tint">
                <Gauge size={12} className="text-[#6A3FD0]" />
                <span>
                  {isEn
                    ? 'FLAGSHIP CASE STUDY · <2s ARCHITECTURE'
                    : 'STUDI KASUS UNGGULAN · ARSITEKTUR <2 DETIK'}
                </span>
              </Badge>
              <span className="font-mono text-[11px] text-[#5B5675]">
                PropTech & Design-Build · Bintaro & BSD City
              </span>
            </div>
            <h3 className="text-[18px] font-bold text-[#17122B] leading-[1.35]">
              {isEn
                ? 'Rumah Tropis — Sub-2-Second Visual Catalog & Structured WhatsApp Funnel'
                : 'Rumah Tropis — Katalog Visual <2 Detik & Alur Konsultasi WhatsApp Terstruktur'}
            </h3>
            <p className="text-[14px] text-[#5B5675] leading-[1.65]">
              {isEn
                ? 'Engineered with server-side rendering and dynamic asset optimization to keep mobile load speed under 2 seconds across high-resolution architectural portfolios without sacrificing visual clarity.'
                : 'Dirancang dengan arsitektur rendering sisi server dan optimasi aset dinamis untuk menjaga kecepatan muat seluler di bawah 2 detik pada portofolio arsitektur resolusi tinggi tanpa mengurangi ketajaman visual.'}
            </p>
          </div>

          <Link
            to={rumahTropisHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] text-[13.5px] font-semibold transition-colors shrink-0 whitespace-nowrap"
          >
            <span>
              {isEn ? 'Inspect Rumah Tropis' : 'Bedah Studi Kasus Rumah Tropis'}
            </span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* 3 Relevant Priority Area Pages */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
            <Building2 size={13} />
            <span>
              {isEn
                ? 'PRIORITY SERVICE AREAS FOR THIS TOPIC CLUSTER'
                : 'AREA LAYANAN PRIORITAS TERKAIT KLASTER TOPIK INI'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {mappedAreas.map((area) => {
              const areaHref = getUnifiedAreaPath(area.slug, locale);
              return (
                <Link
                  key={area.slug}
                  to={areaHref}
                  className="group rounded-[14px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0] p-4 flex flex-col justify-between gap-2.5 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[15px] text-[#17122B] group-hover:text-[#6A3FD0] transition-colors">
                        <MapPin size={14} className="text-[#6A3FD0] shrink-0" />
                        <span>{isEn ? area.nameEn : area.nameId}</span>
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-[#6A3FD0] transition-transform group-hover:translate-x-0.5 shrink-0"
                      />
                    </div>
                    <p className="text-[13px] text-[#5B5675] leading-[1.55]">
                      {isEn ? area.focusEn : area.focusId}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#6A3FD0] font-semibold">
                    {isEn ? 'Explore local services' : 'Lihat layanan lokal'}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Card>
    </section>
  );
};

export default RelatedLocalContextBlock;
