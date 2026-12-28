import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
  Maximize2,
  Smartphone,
  Globe,
  X,
  CheckCircle2,
  ShieldCheck,
  Info,
  MessageCircle,
  MapPin,
  Cpu,
  Layers,
} from 'lucide-react';
import SEOMetadata from '../components/atoms/SEOMetadata';
import {
  getProjectBySlug,
  getAdjacentProjects,
  PortfolioProject,
  ProjectGalleryItem,
} from '../data/projects';
import {
  getRealProjectBySlug,
  getRealProjectHref,
  REAL_PROJECTS_EXPERIENCE,
  RealProjectExperience,
} from '../data/experience';
import { getCaseStudyBySlug } from '../data/case-studies';
import { SITE_IMAGES } from '../config/images';
import {
  Container,
  Button,
  Card,
  Badge,
  SectionHeading,
  WordRevealHeading,
  Reveal,
  CTABlock,
  Breadcrumb,
  FAQAccordion,
  ImageWithFallback,
} from '../components/ui/DesignSystem';
import { parseLocalizedPath, toLocalizedHref, PrefixMode } from '../lib/i18n';
import { getServicePath } from '../data/services';
import { getUnifiedAreaPath } from '../data/area-slugs';
import { trackWaClick } from '../lib/analytics';
import WhatsAppDesktopBridge, {
  isDesktopViewport,
} from '../components/molecules/WhatsAppDesktopBridge';
import TechnicalFactSheet from '../components/molecules/TechnicalFactSheet';
import FlowIllustration from '../components/atoms/FlowIllustration';

export default function ProjectDetailPage() {
  const location = useLocation();
  const { locale, prefixMode } = parseLocalizedPath(location.pathname);
  const isEn = locale === 'en';

  const params = useParams<{ slug?: string; id?: string }>();
  const rawSlug = params.slug || params.id || '';
  const realProject = getRealProjectBySlug(rawSlug);
  const project = getProjectBySlug(rawSlug, locale);

  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  const openLightbox = (index: number, triggerEl: HTMLElement | null) => {
    lastFocusedElementRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    if (lastFocusedElementRef.current) {
      lastFocusedElementRef.current.focus();
    }
  }, []);

  const portfolioHref = toLocalizedHref('/portfolio', locale, prefixMode);

  if (realProject) {
    return (
      <RealProjectDetailView
        realProject={realProject}
        locale={locale}
        prefixMode={prefixMode}
        portfolioHref={portfolioHref}
      />
    );
  }

  if (!project) {
    return (
      <div className="bg-[#FFFFFF] text-[#17122B] min-h-screen pt-32 pb-24">
        <SEOMetadata
          title={
            isEn
              ? 'Project Not Found | chestaadotcom'
              : 'Proyek Tidak Ditemukan | chestaadotcom'
          }
          description={
            isEn
              ? 'The project page you requested was not found. View all projects we have built at chestaadotcom.'
              : 'Halaman proyek yang kamu cari tidak ditemukan. Lihat daftar proyek yang sudah kami bangun di chestaadotcom.'
          }
          path={toLocalizedHref(`/portfolio/${rawSlug}`, locale, prefixMode)}
        />
        <Container className="max-w-xl text-center space-y-5">
          <Badge variant="tint">
            {isEn ? '404 · PROJECT NOT FOUND' : '404 · PROYEK TIDAK DITEMUKAN'}
          </Badge>
          <h1>
            {isEn
              ? 'The project you are looking for is not available yet'
              : 'Proyek yang kamu cari belum tersedia'}
          </h1>
          <p className="text-[15px] md:text-[16px] text-[#5B5675] leading-[1.65]">
            {isEn
              ? 'The project URL may have changed or is currently being updated. Please return to the main projects page to browse other projects.'
              : 'URL proyek mungkin telah berubah atau sedang dalam pembaruan dokumentasi. Silakan kembali ke halaman utama proyek untuk melihat daftar proyek lainnya.'}
          </p>
          <div className="pt-2 flex justify-center">
            <Button to={portfolioHref} variant="primary">
              <ArrowLeft size={16} />
              <span>
                {isEn ? 'Back to Projects' : 'Kembali ke Proyek'}
              </span>
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug, locale);
  const coverAsset =
    SITE_IMAGES[project.cover as keyof typeof SITE_IMAGES] || SITE_IMAGES.ogDefault;
  const targetCaseSlug = project.relatedCaseSlug || project.caseStudySlug;
  const relatedCaseStudy = targetCaseSlug
    ? getCaseStudyBySlug(targetCaseSlug, locale)
    : undefined;

  const projectPath = toLocalizedHref(
    `/portfolio/${project.slug}`,
    locale,
    prefixMode
  );
  const canonicalUrl = `https://www.chestaa.com${projectPath}`;
  const isSoftwareApp =
    project.category === 'software' || project.category === 'ai-agent';

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isSoftwareApp ? ['CreativeWork', 'SoftwareApplication'] : 'CreativeWork',
        '@id': `${canonicalUrl}#work`,
        name: project.title,
        headline: project.title,
        description: project.oneLiner,
        url: canonicalUrl,
        image: `https://www.chestaa.com${coverAsset.src}`,
        dateCreated: project.year,
        dateModified: project.updatedAt,
        inLanguage: isEn ? 'en' : 'id-ID',
        genre: project.categoryLabel,
        keywords: [...project.stack, project.industry, project.categoryLabel].join(', '),
        creator: {
          '@type': 'Organization',
          '@id': 'https://www.chestaa.com/#organization',
          name: 'chestaadotcom',
          url: 'https://www.chestaa.com',
        },
        ...(isSoftwareApp
          ? {
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web, WhatsApp Cloud API',
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isEn ? 'Home' : 'Beranda',
            item: `https://www.chestaa.com${toLocalizedHref('/', locale, prefixMode)}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'Portfolio' : 'Portofolio',
            item: `https://www.chestaa.com${portfolioHref}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  // Combine cover + gallery items so clicking either cover or gallery opens the accessible Lightbox
  const allLightboxItems: ProjectGalleryItem[] = [
    {
      imageKey: project.cover,
      label: isEn ? 'Illustration' : 'Ilustrasi',
      caption: `${project.title} — ${project.oneLiner}`,
      layout: 'full',
    },
    ...project.gallery,
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#17122B] min-h-screen">
      <SEOMetadata
        title={project.seo.title}
        description={project.seo.description}
        path={projectPath}
        image={coverAsset.src}
        jsonLd={jsonLdGraph}
      />

      {/* =====================================================
          1. BREADCRUMB, H1, ONE-LINER & TAGS
          ===================================================== */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-gradient-to-b from-[#FFFFFF] via-[#F8F6FE] to-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container>
          <Breadcrumb
            items={[
              { label: isEn ? 'Projects' : 'Proyek', to: portfolioHref },
              { label: project.title },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="dark">{project.badgeLabel}</Badge>
              <Badge variant="tint">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6A3FD0]" />
                <span>{project.categoryLabel}</span>
              </Badge>
              <Badge variant="outline">{project.industry}</Badge>
            </div>

            <WordRevealHeading as="h1" priority text={project.title} />

            <p className="text-[16px] md:text-[18px] text-[#5B5675] leading-[1.6]">
              {project.oneLiner}
            </p>

            {/* Mandatory Sample Project Note */}
            <div
              role="note"
              className="p-3.5 md:p-4 rounded-[16px] bg-[#EFEAFB]/75 border border-[rgba(91,60,196,0.2)] flex items-start gap-3 text-[13.5px] md:text-[14px] text-[#17122B]"
            >
              <Info size={16} className="text-[#6A3FD0] shrink-0 mt-0.5" />
              <span>{project.sampleNote}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFEAFB] border border-[rgba(91,60,196,0.16)] font-mono text-[12px] text-[#6A3FD0]">
              <strong>{isEn ? 'Design target:' : 'Target desain:'}</strong>
              <span>{project.targetNote}</span>
            </div>
          </div>

          {/* =====================================================
              2. LARGE COVER IN GLASS DEVICE FRAME (REVEAL ON LOAD)
              ===================================================== */}
          <div className="mt-10 animate-[vt-fade-in_320ms_cubic-bezier(0.22,1,0.36,1)_both]">
            <DeviceFrameCover
              project={project}
              coverAsset={coverAsset}
              onInspect={(btn) => openLightbox(0, btn)}
              isEn={isEn}
            />
          </div>

          {/* =====================================================
              3. META ROW: JENIS PROYEK, TAHUN, PERAN, DURASI, STACK, LINK LIVE
              ===================================================== */}
          <div className="mt-8 rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] shadow-[0_6px_20px_-6px_rgba(106,63,208,0.05)] p-5 md:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
              {/* Jenis Proyek */}
              <div className="space-y-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn ? 'Project Type' : 'Jenis Proyek'}
                </span>
                <p className="text-[14px] font-semibold text-[#17122B] leading-snug">
                  {project.badgeLabel}
                </p>
              </div>

              {/* Tahun */}
              <div className="space-y-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn ? 'Year' : 'Tahun'}
                </span>
                <p className="text-[14px] font-semibold text-[#17122B]">
                  {project.year}
                </p>
              </div>

              {/* Peran */}
              <div className="space-y-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn ? 'Role' : 'Peran'}
                </span>
                <p className="text-[14px] font-semibold text-[#17122B] leading-snug">
                  {project.role}
                </p>
              </div>

              {/* Durasi */}
              <div className="space-y-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn ? 'Build Duration' : 'Durasi Pengerjaan'}
                </span>
                <p className="text-[14px] font-semibold text-[#17122B]">
                  {project.duration}
                </p>
              </div>

              {/* Stack */}
              <div className="space-y-1.5">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn ? 'Tech Stack' : 'Stack Teknologi'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] font-mono text-[11px] text-[#6A3FD0] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Link Live / Sample Badge */}
              <div className="space-y-1.5">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn ? 'Status' : 'Status'}
                </span>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#6A3FD0] hover:underline"
                  >
                    <span>{isEn ? 'Open Live Site' : 'Buka Situs Live'}</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFEAFB] border border-[rgba(91,60,196,0.16)] font-mono text-[11px] text-[#6A3FD0] font-semibold">
                    <Lock size={12} />
                    <span>
                      {project.liveStatusLabel ||
                        (isEn
                          ? 'Sample project — not a client project'
                          : 'Contoh proyek — bukan proyek klien')}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          4. RINGKASAN (2 PARAGRAPHS) & FITUR UTAMA (MIXED LAYOUT)
          ===================================================== */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="space-y-16">
          {/* 4A. Ringkasan Proyek (2 Short Paragraphs) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="block font-mono text-[11px] md:text-[12px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                {isEn ? 'PROJECT SUMMARY' : 'RINGKASAN PROYEK'}
              </span>
              <h2 className="text-[#17122B]">
                {isEn
                  ? 'Context & what we built'
                  : 'Konteks & solusi yang dibangun'}
              </h2>
              <div className="pt-2">
                <Link
                  to={getServicePath(project.serviceSlug, locale)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#6A3FD0] hover:underline"
                >
                  <span>
                    {isEn
                      ? `View ${project.categoryLabel} service`
                      : `Lihat layanan ${project.categoryLabel}`}
                  </span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {project.summaryParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] md:text-[16px] text-[#5B5675] leading-[1.65]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* 4A.5 Alur Sistem Proyek (Data-Driven Architecture Diagram) */}
          <div className="pt-8 border-t border-[rgba(91,60,196,0.14)]">
            <FlowIllustration
              id={
                project.serviceSlug === 'pembuatan-website'
                  ? 'website-flow'
                  : project.serviceSlug === 'ai-agent'
                  ? 'agent-flow'
                  : project.serviceSlug === 'software-custom'
                  ? 'software-flow'
                  : 'workflow-flow'
              }
              locale={locale}
              className="max-w-4xl mx-auto"
            />
          </div>

          {/* 4B. Fitur Utama (Mixed Layout — Not Identical Cards) */}
          <div className="pt-8 border-t border-[rgba(91,60,196,0.14)]">
            <SectionHeading
              eyebrow={
                isEn ? 'FUNCTIONAL SPECIFICATIONS' : 'SPESIFIKASI FUNGSIONAL'
              }
              title={
                isEn
                  ? 'Core features running inside the system'
                  : 'Fitur utama yang berjalan di sistem'
              }
              description={
                isEn
                  ? 'Key components we engineered so daily operations run automatically and stay easy for your team to monitor.'
                  : 'Komponen inti yang kami rancang agar operasional harian berjalan otomatis dan mudah diawasi tim kamu.'
              }
            />

            <MixedFeaturesLayout features={project.features} isEn={isEn} />
          </div>
        </Container>
      </section>

      {/* =====================================================
          5. GALLERY (ALTERNATING 1 FULL-WIDTH + 2 HALF-WIDTH) & LIGHTBOX
          ===================================================== */}
      <section className="py-16 md:py-24 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)]">
        <Container>
          <SectionHeading
            eyebrow={
              isEn ? 'INTERFACE & WORKFLOW GALLERY' : 'GALERI ANTARMUKA & ALUR'
            }
            title={isEn ? 'Visual system captures' : 'Tangkapan visual sistem'}
            description={
              isEn
                ? 'Click any image to inspect it in full screen (use arrow keys or swipe to navigate).'
                : 'Klik gambar mana pun untuk memperbesar tampilan di layar penuh (gunakan tombol panah atau geser layar untuk berpindah).'
            }
          />

          {/* Alternating 1 Full-Width (md:col-span-2) + 2 Half-Width (md:col-span-1) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((item, idx) => {
              const isFullWidth = idx % 3 === 0 || item.layout === 'full';
              const galleryAsset =
                SITE_IMAGES[item.imageKey as keyof typeof SITE_IMAGES] ||
                SITE_IMAGES.ogDefault;
              // Index in allLightboxItems is idx + 1 because index 0 is the cover
              const targetLightboxIdx = idx + 1;

              return (
                <Reveal
                  key={`${item.imageKey}-${idx}`}
                  delay={idx * 0.06}
                  className={isFullWidth ? 'md:col-span-2' : 'md:col-span-1'}
                >
                  <figure className="group rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]/50 overflow-hidden shadow-[0_6px_20px_-6px_rgba(106,63,208,0.05)] transition-all">
                    <button
                      type="button"
                      onClick={(e) => openLightbox(targetLightboxIdx, e.currentTarget)}
                      aria-label={
                        isEn
                          ? `Enlarge image: ${item.caption}`
                          : `Perbesar gambar: ${item.caption}`
                      }
                      className="relative block w-full text-left cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-[#6A3FD0]"
                    >
                      <div
                        className={`w-full overflow-hidden bg-[#EFEAFB] ${
                          isFullWidth ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <ImageWithFallback
                          src={galleryAsset.src}
                          alt={item.caption}
                          width={galleryAsset.width}
                          height={galleryAsset.height}
                          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#FFFFFF]/90 backdrop-blur-sm border border-[rgba(91,60,196,0.16)] text-[#17122B] font-mono text-[11px] inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100 group-hover:border-[#6A3FD0] transition-all">
                        <Maximize2 size={12} className="text-[#6A3FD0]" />
                        <span>{isEn ? 'Enlarge' : 'Perbesar'}</span>
                      </div>
                    </button>

                    <figcaption className="px-5 md:px-6 py-4 bg-[#FFFFFF] border-t border-[rgba(91,60,196,0.14)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] md:text-[14px] text-[#5B5675]">
                      <span>{item.caption}</span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] shrink-0">
                        {item.label} · {isEn ? `0${idx + 1}` : `0${idx + 1}`}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================
          6. HIGHLIGHTED CASE STUDY CARD (IF relatedCaseSlug EXISTS)
          ===================================================== */}
      {targetCaseSlug && (
        <section className="py-12 md:py-16 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
          <Container>
            <Card
              variant="highlighted"
              padding="lg"
              className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <Badge variant="tint">
                  <BookOpen size={13} />
                  <span>
                    {isEn
                      ? 'IN-DEPTH CASE STUDY AVAILABLE'
                      : 'STUDI KASUS MENDALAM TERSEDIA'}
                  </span>
                </Badge>
                <h2 className="text-[22px] md:text-[26px] text-[#17122B]">
                  {relatedCaseStudy
                    ? relatedCaseStudy.title
                    : isEn
                      ? 'Read the full story'
                      : 'Baca cerita lengkapnya'}
                </h2>
                <p className="text-[15px] text-[#5B5675] leading-[1.65]">
                  {relatedCaseStudy
                    ? relatedCaseStudy.oneSentenceSummary
                    : isEn
                      ? 'Explore the initial operational bottlenecks, system migration steps, and design targets of this sample project on our Case Studies page.'
                      : 'Pelajari rincian masalah operasional awal, rancangan alur sistem, dan target desain dari contoh proyek ini di halaman Studi Kasus.'}
                </p>
              </div>

              <div className="shrink-0">
                <Button
                  to={toLocalizedHref(
                    `/case-studies/${targetCaseSlug}`,
                    locale,
                    prefixMode
                  )}
                  variant="primary"
                >
                  <span>
                    {isEn ? 'Read the full story' : 'Baca cerita lengkapnya'}
                  </span>
                  <ArrowUpRight size={16} />
                </Button>
              </div>
            </Card>
          </Container>
        </section>
      )}

      {/* =====================================================
          7. PREV / NEXT PROJECT NAVIGATION WITH THUMBNAILS & CTA
          ===================================================== */}
      <section className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="space-y-16">
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[11px] md:text-[12px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
                {isEn ? 'EXPLORE OTHER PROJECTS' : 'JELAJAHI PROYEK LAINNYA'}
              </span>
              <Link
                to={portfolioHref}
                className="text-[14px] font-semibold text-[#6A3FD0] hover:underline"
              >
                {isEn ? 'All Portfolio Projects' : 'Semua Portofolio'}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Previous Project */}
              <AdjacentProjectCard
                project={prev}
                direction="prev"
                locale={locale}
                prefixMode={prefixMode}
              />

              {/* Next Project */}
              <AdjacentProjectCard
                project={next}
                direction="next"
                locale={locale}
                prefixMode={prefixMode}
              />
            </div>
          </div>

          <div className="max-w-[860px] mx-auto">
            <CTABlock
              title={
                isEn
                  ? 'Have a similar project? Tell us about it'
                  : 'Punya proyek serupa? Ceritakan ke kami'
              }
              description={
                isEn
                  ? 'Discuss the workflow you want to build or automate with Chesta & Zeeshan in a free 30-minute consultation.'
                  : 'Diskusikan alur kerja yang ingin kamu bangun atau otomatis bersama Chesta & Zeeshan dalam sesi konsultasi gratis 30 menit.'
              }
              buttonLabel={
                isEn
                  ? 'Free consultation via WhatsApp'
                  : 'Konsultasi gratis via WhatsApp'
              }
              whatsappMessage={
                isEn
                  ? `Hi Chesta & Zeeshan, I just viewed the project details for "${project.title}" (${projectPath}) and would like to discuss a similar need for my business.`
                  : `Halo Chesta & Zeeshan, saya baru melihat detail proyek "${project.title}" (/portfolio/${project.slug}) dan ingin berdiskusi untuk kebutuhan serupa di bisnis saya.`
              }
              secondaryAction={
                <Button to={portfolioHref} variant="secondary">
                  <span>{isEn ? 'View other projects' : 'Lihat proyek lain'}</span>
                </Button>
              }
            />
          </div>
        </Container>
      </section>

      {/* =====================================================
          ACCESSIBLE LIGHTBOX MODAL
          ===================================================== */}
      {lightboxIndex !== null && (
        <AccessibleLightbox
          items={allLightboxItems}
          activeIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={closeLightbox}
          isEn={isEn}
        />
      )}
    </div>
  );
}

/* ============================================================================
 * REAL PROJECT DETAIL VIEW (NDA-Safe B2B Architecture, AEO Capsule, FAQs & @graph)
 * ========================================================================== */
function RealProjectDetailView({
  realProject,
  locale,
  prefixMode,
  portfolioHref,
}: {
  realProject: RealProjectExperience;
  locale: 'id' | 'en';
  prefixMode: PrefixMode;
  portfolioHref: string;
}) {
  const isEn = locale === 'en';
  const [waBridgeOpen, setWaBridgeOpen] = useState(false);

  const title = isEn ? realProject.titleEn : realProject.titleId;
  const description = isEn ? realProject.descriptionEn : realProject.descriptionId;
  const seoTitle = isEn ? realProject.seoTitleEn : realProject.seoTitleId;
  const seoDescription = isEn ? realProject.seoDescriptionEn : realProject.seoDescriptionId;
  const badge = isEn ? realProject.tagEn : realProject.tagId;
  const industryLabel = isEn ? realProject.industryLabelEn : realProject.industryLabelId;
  const workItems = isEn ? realProject.workItemsEn : realProject.workItemsId;
  const confidentialLabel = isEn
    ? realProject.confidentialLabelEn
    : realProject.confidentialLabelId;
  const ctaPrompt = isEn ? realProject.ctaPromptEn : realProject.ctaPromptId;
  const valueNote = isEn ? realProject.valueNoteEn : realProject.valueNoteId;
  const ndaNotice = isEn ? realProject.ndaNoticeEn : realProject.ndaNoticeId;
  const answerCapsule = isEn ? realProject.answerCapsuleEn : realProject.answerCapsuleId;
  const challenge = isEn ? realProject.challengeEn : realProject.challengeId;
  const solvedProblems = realProject.solvedProblems || [];
  const operationalImpact = isEn
    ? realProject.operationalImpactEn || []
    : realProject.operationalImpactId || [];
  const techStack = realProject.techStack || [];
  const architectureSvgPath = realProject.architectureSvgPath;
  const architectureSvgAlt = isEn
    ? realProject.architectureSvgAltEn || title
    : realProject.architectureSvgAltId || title;

  const projectHref = getRealProjectHref(realProject, locale);
  const canonicalUrl = `https://www.chestaa.com${projectHref}`;

  const customWaMessage = isEn
    ? realProject.waMessageEn ||
      `Hello chestaadotcom team, I reviewed "${title}" on chestaa.com and would like to schedule a free 30-minute audit for a similar operational need.`
    : realProject.waMessageId ||
      `Halo tim chestaadotcom, saya melihat rincian "${title}" di chestaa.com dan ingin menjadwalkan audit gratis 30 menit untuk kebutuhan operasional serupa.`;
  const waHref = `https://wa.me/6282125447232?text=${encodeURIComponent(customWaMessage)}`;

  const faqItems = (realProject.faqs || []).map((item) => ({
    question: isEn ? item.questionEn : item.questionId,
    answer: isEn ? item.answerEn : item.answerId,
  }));

  const otherRealProjects = REAL_PROJECTS_EXPERIENCE.filter(
    (item) => item.id !== realProject.id
  );

  const areaLinks = (realProject.relatedAreaSlugs || ['serpong', 'bsd-city', 'alam-sutera']).map(
    (areaSlug) => {
      const labels: Record<string, { id: string; en: string }> = {
        serpong: { id: 'Area Layanan Serpong', en: 'Serpong Service Area' },
        bintaro: { id: 'Area Layanan Bintaro', en: 'Bintaro Service Area' },
        'bsd-city': { id: 'Area Layanan BSD City', en: 'BSD City Service Area' },
        'alam-sutera': { id: 'Area Layanan Alam Sutera', en: 'Alam Sutera Service Area' },
        'lebak-bulus': { id: 'Area Layanan Lebak Bulus', en: 'Lebak Bulus Service Area' },
      };
      return {
        slug: areaSlug,
        href: getUnifiedAreaPath(areaSlug, locale),
        label: labels[areaSlug]
          ? isEn
            ? labels[areaSlug].en
            : labels[areaSlug].id
          : areaSlug,
      };
    }
  );

  const handleOpenWhatsApp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackWaClick('real_project_nda', 'real_project_cta', locale);
    if (isDesktopViewport()) {
      e.preventDefault();
      setWaBridgeOpen(true);
    }
  };

  const graphNodes: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: seoTitle,
      description: seoDescription,
      inLanguage: isEn ? 'en' : 'id-ID',
      isPartOf: {
        '@id': 'https://www.chestaa.com/#website',
      },
      about: {
        '@id': `${canonicalUrl}#work`,
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['[data-aeo="answer-capsule"]', '.aeo-answer-capsule', 'h1'],
      },
      ...(realProject.updatedAt ? { dateModified: realProject.updatedAt } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isEn ? 'Home' : 'Beranda',
          item: `https://www.chestaa.com${toLocalizedHref('/', locale, prefixMode)}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: isEn ? 'Projects' : 'Proyek',
          item: `https://www.chestaa.com${portfolioHref}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: title,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': ['SoftwareApplication', 'CreativeWork'],
      '@id': `${canonicalUrl}#work`,
      name: title,
      headline: title,
      description: answerCapsule || description,
      url: canonicalUrl,
      inLanguage: isEn ? 'en' : 'id-ID',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Mobile Web',
      ...(architectureSvgPath
        ? { image: `https://www.chestaa.com${architectureSvgPath}` }
        : {}),
      ...(techStack.length > 0 ? { keywords: techStack.join(', ') } : {}),
      creator: {
        '@type': 'Organization',
        '@id': 'https://www.chestaa.com/#organization',
        name: 'chestaadotcom',
        url: 'https://www.chestaa.com',
        email: 'chestacode@gmail.com',
        telephone: '+62-821-2544-7232',
        sameAs: ['https://instagram.com/chestaadotcom'],
      },
    },
    {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: isEn
        ? 'Custom Operational Software Development (NDA)'
        : 'Pengembangan Software Operasional Custom (NDA)',
      serviceType: 'Custom Software Development',
      description: seoDescription,
      url: `https://www.chestaa.com${getServicePath('software-custom', locale)}`,
      provider: {
        '@type': 'ProfessionalService',
        '@id': 'https://www.chestaa.com/#organization',
        name: 'chestaadotcom',
        url: 'https://www.chestaa.com',
        email: 'chestacode@gmail.com',
        telephone: '+62-821-2544-7232',
        sameAs: ['https://instagram.com/chestaadotcom'],
      },
      areaServed: [
        'BSD City',
        'Serpong',
        'Alam Sutera',
        'Bintaro',
        'Tangerang Selatan',
        'Jakarta Selatan',
        'Jabodetabek',
      ],
    },
  ];

  if (faqItems.length > 0) {
    graphNodes.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  };

  return (
    <div className="bg-[#FFFFFF] text-[#17122B] min-h-screen">
      <SEOMetadata
        title={seoTitle}
        description={seoDescription}
        path={projectHref}
        jsonLd={jsonLdGraph}
      />

      {/* 1. Header: Breadcrumb, Badge, H1, Standalone AEO Answer Capsule, NDA Notice & Architecture Visual */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-gradient-to-b from-[#FFFFFF] via-[#F8F6FE] to-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-[960px] space-y-6">
          <Breadcrumb
            items={[
              { label: isEn ? 'Projects' : 'Proyek', to: portfolioHref },
              { label: title },
            ]}
          />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="dark">
                <ShieldCheck size={13} className="text-[#B9A2F2]" />
                <span>{badge}</span>
              </Badge>
              <Badge variant="outline">{confidentialLabel}</Badge>
              {industryLabel && <Badge variant="tint">{industryLabel}</Badge>}
              {valueNote && <Badge variant="tint">{valueNote}</Badge>}
            </div>

            <WordRevealHeading as="h1" priority text={title} />

            {/* Standalone AEO Answer Capsule (40–60 words directly under H1) */}
            {answerCapsule ? (
              <div
                data-aeo="answer-capsule"
                className="p-5 md:p-6 rounded-[20px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] shadow-[0_6px_20px_-8px_rgba(106,63,208,0.08)]"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold mb-2">
                  {isEn ? 'EXECUTIVE SUMMARY' : 'RINGKASAN EKSEKUTIF'}
                </p>
                <p className="text-[15.5px] md:text-[17px] text-[#17122B] leading-[1.7] font-medium">
                  {answerCapsule}
                </p>
              </div>
            ) : (
              <p className="text-[16px] md:text-[18px] text-[#5B5675] leading-[1.65]">
                {description}
              </p>
            )}

            {/* Mandatory NDA Disclosure Box */}
            {ndaNotice && (
              <div
                role="note"
                aria-label={isEn ? 'Client Confidentiality Notice (NDA)' : 'Catatan Kerahasiaan Klien (NDA)'}
                className="flex items-start gap-3.5 p-4 md:p-5 rounded-[18px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.22)] text-[14px] md:text-[14.5px] text-[#17122B] leading-[1.65]"
              >
                <div className="w-9 h-9 rounded-[12px] bg-[#EFEAFB] border border-[rgba(91,60,196,0.18)] flex items-center justify-center shrink-0 mt-0.5 text-[#6A3FD0]">
                  <Lock size={16} />
                </div>
                <p className="text-[#5B5675]">
                  <strong className="text-[#17122B]">
                    {ndaNotice.startsWith('Catatan Kerahasiaan Perusahaan')
                      ? 'Catatan Kerahasiaan Perusahaan (NDA): '
                      : ndaNotice.startsWith('Company Confidentiality Notice')
                        ? 'Company Confidentiality Notice (NDA): '
                        : isEn
                          ? 'Client Confidentiality Notice (NDA): '
                          : 'Catatan Kerahasiaan Klien (NDA): '}
                  </strong>
                  {ndaNotice
                    .replace(/^Catatan Kerahasiaan (?:Klien|Perusahaan) \(NDA\):\s*/i, '')
                    .replace(/^(?:Client|Company) Confidentiality Notice \(NDA\):\s*/i, '')}
                </p>
              </div>
            )}

            <TechnicalFactSheet locale={locale} className="mt-4" />
          </div>

          {/* NDA-Safe System Architecture Diagram or Schematic Illustration */}
          <figure className="rounded-[24px] bg-gradient-to-br from-[#EFEAFB] via-[#F8F6FE] to-[#FFFFFF] border border-[rgba(91,60,196,0.16)] p-5 md:p-8 shadow-[0_10px_28px_-10px_rgba(106,63,208,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                {badge}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                {architectureSvgPath
                  ? isEn
                    ? 'Architecture Illustration · NDA-Safe'
                    : 'Ilustrasi Arsitektur · Aman NDA'
                  : isEn
                    ? 'Illustration'
                    : 'Ilustrasi'}
              </span>
            </div>

            {architectureSvgPath ? (
              <div className="rounded-[18px] overflow-hidden border border-[rgba(91,60,196,0.14)] bg-[#FFFFFF]">
                <img
                  src={architectureSvgPath}
                  alt={architectureSvgAlt}
                  width={1200}
                  height={675}
                  loading="eager"
                  className="w-full h-auto block"
                />
              </div>
            ) : (
              <div className="py-4 flex items-center justify-center">
                <FlowIllustration
                  id="software-flow"
                  locale={locale}
                  className="w-full max-w-3xl"
                />
              </div>
            )}

            {architectureSvgPath && (
              <figcaption className="mt-4 text-[13px] text-[#5B5675] leading-[1.6]">
                {architectureSvgAlt}
              </figcaption>
            )}
          </figure>
        </Container>
      </section>

      {/* 2. Enriched 3-Part B2B Narrative + 4 Solved Problems (for enriched NDA projects) */}
      {challenge && solvedProblems.length > 0 ? (
        <>
          {/* 2A. Tantangan Bisnis Awal */}
          <section className="py-14 md:py-18 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
            <Container className="max-w-[960px] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4 space-y-2.5">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                    {isEn ? '01 · INITIAL BOTTLENECK' : '01 · TANTANGAN BISNIS AWAL'}
                  </span>
                  <h2 className="text-[22px] md:text-[26px] font-semibold text-[#17122B] leading-snug">
                    {isEn
                      ? 'Why paper clipboards & WhatsApp chats broke down'
                      : 'Mengapa catatan kertas & grup WhatsApp tidak lagi memadai'}
                  </h2>
                </div>

                <div className="md:col-span-8">
                  <Card variant="soft" padding="lg">
                    <p className="text-[15px] md:text-[16px] text-[#17122B] leading-[1.75]">
                      {challenge}
                    </p>
                  </Card>
                </div>
              </div>
            </Container>
          </section>

          {/* 2B. 4 Specific "What Was Solved" Cards */}
          <section className="py-16 md:py-20 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)]">
            <Container className="max-w-[960px] space-y-10">
              <div className="max-w-2xl space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                  {isEn ? '02 · WHAT WAS SOLVED' : '02 · ARSITEKTUR & MASALAH YANG DISELESAIKAN'}
                </span>
                <h2 className="text-[24px] md:text-[30px] font-semibold text-[#17122B] tracking-[-0.02em]">
                  {isEn
                    ? 'Four operational bottlenecks solved by the system'
                    : 'Empat masalah operasional spesifik yang diselesaikan sistem'}
                </h2>
                <p className="text-[15px] text-[#5B5675] leading-[1.65]">
                  {isEn
                    ? 'Every module was designed around real warehouse and cold-storage floor habits so field compliance stays high without adding administrative friction.'
                    : 'Setiap modul dirancang mengikuti ritme kerja aktual di area penyimpanan dingin dan gudang agar kepatuhan input lapangan tetap tinggi tanpa menambah beban admin.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {solvedProblems.map((prob) => (
                  <Card
                    key={prob.number}
                    variant="white"
                    padding="lg"
                    className="h-full flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EFEAFB] border border-[rgba(91,60,196,0.18)] font-mono text-[12px] font-bold text-[#6A3FD0]">
                          {prob.number}
                        </span>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#5B5675]">
                          {isEn ? 'SOLVED MODULE' : 'MODUL SOLUSI'}
                        </span>
                      </div>

                      <h3 className="text-[18px] md:text-[19px] font-semibold text-[#17122B] leading-snug">
                        {isEn ? prob.titleEn : prob.titleId}
                      </h3>

                      <p className="text-[14.5px] text-[#5B5675] leading-[1.7]">
                        {isEn ? prob.summaryEn : prob.summaryId}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[rgba(91,60,196,0.12)]">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] font-mono text-[11px] font-semibold text-[#6A3FD0]">
                        <CheckCircle2 size={13} />
                        <span>{isEn ? prob.keyControlEn : prob.keyControlId}</span>
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </Container>
          </section>

          {/* 2C. Operational Impact, Deliverables & Tech Stack */}
          <section className="py-16 md:py-20 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
            <Container className="max-w-[960px] space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-5 space-y-4">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                    {isEn ? '03 · OPERATIONAL OUTCOMES' : '03 · MANFAAT & DAMPAK OPERASIONAL'}
                  </span>
                  <h2 className="text-[22px] md:text-[26px] font-semibold text-[#17122B] leading-snug">
                    {isEn
                      ? 'Transparent daily visibility with full client ownership'
                      : 'Visibilitas operasional real-time dengan kepemilikan penuh'}
                  </h2>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] font-mono text-[11.5px] text-[#17122B] font-semibold">
                      <Lock size={13} className="text-[#6A3FD0]" />
                      <span>{confidentialLabel}</span>
                    </span>
                    {valueNote && (
                      <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#EFEAFB] border border-[rgba(91,60,196,0.18)] font-mono text-[11.5px] font-semibold text-[#6A3FD0]">
                        {valueNote}
                      </span>
                    )}
                  </div>
                  <p className="text-[13.5px] text-[#5B5675] leading-[1.65]">
                    {isEn
                      ? 'Investment is calculated based on scope after a free 30-minute audit (50% upfront DP, 50% prior to handover — zero per-user SaaS fees).'
                      : 'Investasi dihitung sesuai ruang lingkup setelah audit gratis 30 menit (DP 50% sebelum pengerjaan, pelunasan 50% sebelum serah terima — tanpa biaya langganan per pengguna).'}
                  </p>
                </div>

                <div className="md:col-span-7 space-y-6">
                  <Card variant="soft" padding="lg" className="space-y-3">
                    <ul className="space-y-3">
                      {operationalImpact.map((impact) => (
                        <li
                          key={impact}
                          className="flex items-start gap-3 p-4 rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] text-[14.5px] md:text-[15px] text-[#17122B] leading-[1.65]"
                        >
                          <CheckCircle2
                            size={18}
                            className="text-[#6A3FD0] shrink-0 mt-0.5"
                          />
                          <span>{impact}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  {techStack.length > 0 && (
                    <div className="p-5 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] space-y-3">
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                        <Cpu size={14} />
                        <span>{isEn ? 'ARCHITECTURE & TECH STACK' : 'STACK TEKNOLOGI'}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] font-mono text-[12px] font-medium text-[#17122B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Container>
          </section>
        </>
      ) : (
        /* Standard layout for concise real projects (pesantren, gudang) */
        <section className="py-16 md:py-20 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
          <Container className="max-w-[920px] space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 space-y-3">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                  {badge}
                </span>
                <h2 className="text-[22px] md:text-[26px] font-semibold text-[#17122B]">
                  {isEn ? 'What we worked on' : 'Yang kami kerjakan'}
                </h2>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] font-mono text-[12px] text-[#17122B] font-semibold">
                  <Lock size={13} className="text-[#6A3FD0]" />
                  <span>{confidentialLabel}</span>
                </div>
                {valueNote && (
                  <div className="pt-1">
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#EFEAFB] border border-[rgba(91,60,196,0.18)] font-mono text-[12px] font-semibold text-[#6A3FD0]">
                      {valueNote}
                    </span>
                  </div>
                )}
              </div>

              <div className="md:col-span-7">
                <Card variant="soft" padding="lg" className="space-y-4">
                  <ul className="space-y-3">
                    {workItems.map((workItem) => (
                      <li
                        key={workItem}
                        className="flex items-start gap-3 p-4 rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] text-[15px] md:text-[16px] text-[#17122B] font-medium"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-[#6A3FD0] shrink-0 mt-0.5"
                        />
                        <span>{workItem}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 3. Hub-and-Spoke Internal Link Mesh (Related Services, Areas, Flagship Case Study & Audit) */}
      <section className="py-14 md:py-18 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-[960px] space-y-8">
          <div className="space-y-2 max-w-2xl">
            <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
              {isEn ? 'RELATED SERVICES & COVERAGE' : 'LAYANAN, AREA & STUDI KASUS TERKAIT'}
            </span>
            <h2 className="text-[22px] md:text-[26px] font-semibold text-[#17122B]">
              {isEn
                ? 'Explore matching engineering services & South Tangerang hubs'
                : 'Telusuri layanan terkait, area operasional, dan studi kasus unggulan'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Related Core Services */}
            <Card variant="white" padding="default" className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                <Layers size={14} />
                <span>{isEn ? 'CORE SERVICES' : 'LAYANAN TERKAIT'}</span>
              </div>
              <div className="space-y-2.5">
                <Link
                  to={getServicePath('software-custom', locale)}
                  className="group flex items-center justify-between gap-3 p-3.5 rounded-[14px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0] transition-colors"
                >
                  <div>
                    <p className="text-[14.5px] font-semibold text-[#17122B] group-hover:text-[#6A3FD0]">
                      {isEn ? 'Custom Software Development' : 'Jasa Software Custom B2B'}
                    </p>
                    <p className="text-[12.5px] text-[#5B5675]">
                      {isEn
                        ? 'Internal web apps, inventory ledgers, RBAC & zero per-seat fees'
                        : 'Aplikasi internal, pencatatan stok, RBAC & 100% kepemilikan'}
                    </p>
                  </div>
                  <ArrowUpRight size={16} className="text-[#6A3FD0] shrink-0" />
                </Link>

                <Link
                  to={getServicePath('otomasi-workflow', locale)}
                  className="group flex items-center justify-between gap-3 p-3.5 rounded-[14px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0] transition-colors"
                >
                  <div>
                    <p className="text-[14.5px] font-semibold text-[#17122B] group-hover:text-[#6A3FD0]">
                      {isEn ? 'Workflow Automation' : 'Jasa Otomasi Workflow'}
                    </p>
                    <p className="text-[12.5px] text-[#5B5675]">
                      {isEn
                        ? 'Automated threshold alerts, daily digests & reporting pipelines'
                        : 'Notifikasi anomali otomatis, rekap harian & integrasi laporan'}
                    </p>
                  </div>
                  <ArrowUpRight size={16} className="text-[#6A3FD0] shrink-0" />
                </Link>
              </div>
            </Card>

            {/* Related Areas + Flagship Rumah Tropis + Free Audit */}
            <Card variant="white" padding="default" className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                <MapPin size={14} />
                <span>{isEn ? 'AREAS, CASE STUDY & AUDIT' : 'AREA LAYANAN, STUDI KASUS & AUDIT'}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {areaLinks.map((area) => (
                  <Link
                    key={area.slug}
                    to={area.href}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] hover:border-[#6A3FD0] text-[13px] font-medium text-[#17122B] hover:text-[#6A3FD0] transition-colors"
                  >
                    <span>{area.label}</span>
                    <ArrowUpRight size={13} className="text-[#6A3FD0]" />
                  </Link>
                ))}
              </div>

              <div className="pt-2 space-y-2.5 border-t border-[rgba(91,60,196,0.12)]">
                <Link
                  to={toLocalizedHref(
                    realProject.id === 'rumah-tropis'
                      ? '/portfolio/sistem-operasional-gudang-logistik'
                      : '/portfolio/rumah-tropis',
                    locale,
                    prefixMode
                  )}
                  className="group flex items-center justify-between gap-3 p-3 rounded-[14px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0] transition-colors"
                >
                  <span className="text-[14px] font-semibold text-[#17122B] group-hover:text-[#6A3FD0]">
                    {realProject.id === 'rumah-tropis'
                      ? isEn
                        ? 'NDA Case Study: Warehouse Logistics System'
                        : 'Proyek Nyata (NDA): Sistem Gudang Logistik'
                      : isEn
                        ? 'Flagship Case Study: Rumah Tropis (PropTech Web)'
                        : 'Studi Kasus Unggulan: Rumah Tropis (PropTech Web)'}
                  </span>
                  <ArrowUpRight size={15} className="text-[#6A3FD0] shrink-0" />
                </Link>

                <Link
                  to={toLocalizedHref('/audit-gratis', locale, prefixMode)}
                  className="group flex items-center justify-between gap-3 p-3 rounded-[14px] bg-[#EFEAFB]/70 border border-[rgba(91,60,196,0.18)] hover:border-[#6A3FD0] transition-colors"
                >
                  <span className="text-[14px] font-semibold text-[#6A3FD0]">
                    {isEn
                      ? 'Schedule a Free 30-Minute Operational Audit'
                      : 'Jadwalkan Audit Gratis 30 Menit untuk Sistem Anda'}
                  </span>
                  <ArrowRight size={15} className="text-[#6A3FD0] shrink-0" />
                </Link>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* 4. NDA & Custom Operational Software FAQs (100% synced with FAQPage JSON-LD) */}
      {faqItems.length > 0 && (
        <section className="py-16 md:py-20 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
          <Container className="max-w-[960px] space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                {isEn ? 'FREQUENTLY ASKED QUESTIONS · NDA & SCOPE' : 'PERTANYAAN UMUM · NDA & RUANG LINGKUP'}
              </span>
              <h2 className="text-[24px] md:text-[30px] font-semibold text-[#17122B] tracking-[-0.02em]">
                {isEn
                  ? 'Questions about NDA protection & custom operational software'
                  : 'Pertanyaan seputar kerahasiaan NDA & software operasional custom'}
              </h2>
            </div>

            <FAQAccordion items={faqItems} defaultOpenIndex={0} />
          </Container>
        </section>
      )}

      {/* 5. Other Real Projects */}
      <section className="py-14 md:py-16 bg-[#FFFFFF] border-b border-[rgba(91,60,196,0.14)]">
        <Container className="max-w-[960px] space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675] font-semibold">
              {isEn ? 'OTHER REAL PROJECTS' : 'PROYEK NYATA LAINNYA'}
            </span>
            <Link
              to={portfolioHref}
              className="text-[14px] font-semibold text-[#6A3FD0] hover:underline"
            >
              {isEn ? 'All Projects' : 'Semua Proyek'}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherRealProjects.map((other) => (
              <Link
                key={other.id}
                to={getRealProjectHref(other, locale)}
                className="group p-5 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0] hover:bg-[#FFFFFF] transition-all space-y-2"
              >
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.06em] text-[#6A3FD0] font-semibold">
                  {isEn ? other.tagEn : other.tagId}
                </span>
                <h3 className="text-[17px] font-semibold text-[#17122B] group-hover:text-[#6A3FD0] transition-colors">
                  {isEn ? other.titleEn : other.titleId}
                </h3>
                <p className="text-[14px] text-[#5B5675] leading-[1.6]">
                  {isEn ? other.oneLinerEn : other.oneLinerId}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Contextual WhatsApp CTA (Mobile direct wa.me / Desktop QR Bridge, Zero Prices) */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#FFFFFF] to-[#EFEAFB]">
        <Container className="max-w-[860px]">
          <Reveal>
            <Card
              variant="glass"
              padding="lg"
              className="text-center border border-[rgba(91,60,196,0.14)] relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="cta-glow-breathe pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[240px] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(124, 84, 224, 0.24) 0%, rgba(185, 162, 242, 0.08) 55%, transparent 75%)',
                }}
              />
              <div className="relative z-10 space-y-4">
                <Badge variant="tint">
                  {isEn
                    ? 'FREE 30-MIN OPERATIONAL AUDIT · NDA READY'
                    : 'AUDIT GRATIS 30 MENIT · SIAP NDA'}
                </Badge>

                <WordRevealHeading
                  as="h2"
                  text={ctaPrompt}
                  className="max-w-xl mx-auto text-[#17122B]"
                />

                <p className="text-[15px] md:text-[16px] text-[#5B5675] max-w-xl mx-auto leading-[1.65]">
                  {isEn
                    ? 'Tell Chesta Azka & Zeeshan about the operational workflow your company wants to digitize. Scoped under Tailored to Business Scale after a free 30-minute audit.'
                    : 'Diskusikan alur operasional yang ingin perusahaan Anda digitalisasi bersama Chesta Azka & Zeeshan. Dihitung sesuai ruang lingkup setelah audit gratis 30 menit (Solusi Terukur Sesuai Skala Bisnis).'}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleOpenWhatsApp}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#6A3FD0] hover:bg-[#5B32B8] text-[#FFFFFF] text-[14px] md:text-[15px] font-semibold shadow-[0_10px_24px_-8px_rgba(106,63,208,0.45)] transition-all cursor-pointer"
                  >
                    <MessageCircle size={17} />
                    <span>
                      {isEn
                        ? 'Schedule Free 30-Min Audit via WhatsApp'
                        : 'Jadwalkan Audit Gratis 30 Menit via WhatsApp'}
                    </span>
                    <ArrowUpRight size={15} />
                  </a>

                  <Button to={portfolioHref} variant="secondary">
                    <span>{isEn ? 'Back to Projects' : 'Kembali ke Proyek'}</span>
                  </Button>
                </div>

                <p className="text-[12.5px] text-[#5B5675] font-medium">
                  {isEn
                    ? 'Directly connected to Co-Founders Chesta Azka & Zeeshan · No sales team · No contract obligation'
                    : 'Langsung terhubung dengan Co-Founder Chesta Azka & Zeeshan · Tanpa tenaga sales · Tanpa ikatan kontrak'}
                </p>

                <p className="pt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn
                    ? 'WHATSAPP +62 821-2544-7232 · BSD, SOUTH TANGERANG · 100% CLIENT OWNERSHIP'
                    : 'WHATSAPP +62 821-2544-7232 · BSD, TANGERANG SELATAN · 100% KEPEMILIKAN KLIEN'}
                </p>
              </div>
            </Card>
          </Reveal>
        </Container>
      </section>

      <WhatsAppDesktopBridge
        isOpen={waBridgeOpen}
        onClose={() => setWaBridgeOpen(false)}
        waUrl={waHref}
        briefSummary={customWaMessage}
        locale={locale}
        contextTitle={
          isEn
            ? 'Continue confidential project inquiry on WhatsApp'
            : 'Lanjutkan konsultasi proyek NDA di WhatsApp'
        }
        onOpenWhatsApp={() =>
          trackWaClick('real_project_nda', 'real_project_desktop_web', locale)
        }
      />
    </div>
  );
}

/* ============================================================================
 * GLASS DEVICE FRAME COVER (Browser Frame for Web/Software, Phone for AI Agent)
 * ========================================================================== */
function DeviceFrameCover({
  project,
  coverAsset,
  onInspect,
  isEn,
}: {
  project: PortfolioProject;
  coverAsset: { src: string; alt: string; width: number; height: number };
  onInspect: (triggerEl: HTMLElement | null) => void;
  isEn: boolean;
}) {
  if (project.deviceFrame === 'phone') {
    return (
      <div className="rounded-[28px] glass-card p-6 md:p-10 bg-gradient-to-br from-[#FFFFFF] via-[#F8F6FE] to-[#EFEAFB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Context Summary inside Glass Stage */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
              <Smartphone size={14} />
              <span>
                {isEn
                  ? 'WHATSAPP AGENT INTERFACE SIMULATION'
                  : 'SIMULASI ANTARMUKA WHATSAPP AGENT'}
              </span>
            </div>

            <h2 className="text-[20px] md:text-[24px] font-semibold text-[#17122B] leading-snug">
              {isEn
                ? 'Works directly inside the WhatsApp chat window your customers already know'
                : 'Bekerja langsung di ruang chat WhatsApp yang sudah akrab bagi pelangganmu'}
            </h2>

            <p className="text-[14px] md:text-[15px] text-[#5B5675] leading-[1.65]">
              {isEn
                ? 'Customers never need to download an extra app. The agent reads incoming messages, calls your database or calendar tool behind the scenes, and replies within seconds.'
                : 'Pelanggan tidak perlu mengunduh aplikasi tambahan. Agent membaca pesan masuk, memanggil tool database atau kalender di belakang layar, dan membalas dalam hitungan detik.'}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={(e) => onInspect(e.currentTarget)}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] hover:border-[#6A3FD0] text-[13px] font-semibold text-[#6A3FD0] cursor-pointer transition-all"
              >
                <Maximize2 size={14} />
                <span>
                  {isEn ? 'Enlarge full-screen view' : 'Perbesar tampilan penuh'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Phone-Style Glass Frame */}
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-[640px] rounded-[28px] bg-[#FFFFFF] border-2 border-[rgba(91,60,196,0.22)] shadow-[0_18px_40px_-14px_rgba(106,63,208,0.16)] overflow-hidden">
              {/* Top Phone Notch / Status Bar */}
              <div className="px-5 py-3 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#5B5675]">09:41 WIB</span>
                <div className="w-20 h-3.5 rounded-full bg-[#EFEAFB] border border-[rgba(91,60,196,0.14)]" />
                <span className="font-mono text-[11px] text-[#6A3FD0] font-semibold">
                  WA API · 5G
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => onInspect(e.currentTarget)}
                aria-label={
                  isEn ? 'Enlarge project cover image' : 'Perbesar gambar sampul proyek'
                }
                className="block w-full aspect-[4/3] overflow-hidden bg-[#F8F6FE] cursor-pointer group"
              >
                <ImageWithFallback
                  src={coverAsset.src}
                  alt={coverAsset.alt}
                  width={coverAsset.width}
                  height={coverAsset.height}
                  priority={true}
                  viewTransitionName={`portfolio-cover-${project.slug}`}
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Browser Frame for Web, Software Custom, and Otomasi Workflow
  return (
    <div className="rounded-[28px] glass-card p-3 sm:p-5 bg-gradient-to-b from-[#FFFFFF] to-[#F8F6FE]">
      <div className="rounded-[22px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] overflow-hidden shadow-[0_16px_38px_-14px_rgba(106,63,208,0.14)]">
        {/* Glass Browser Chrome */}
        <div className="px-4 py-3 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#B9A2F2]" />
            <span className="w-3 h-3 rounded-full bg-[#7C54E0]" />
            <span className="w-3 h-3 rounded-full bg-[#6A3FD0]" />
          </div>

          <div className="flex-1 max-w-md mx-auto px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] flex items-center justify-center gap-2 text-[#5B5675] font-mono text-[11px] truncate">
            <Globe size={12} className="text-[#6A3FD0] shrink-0" />
            <span className="truncate">
              chestaa.com/preview/{project.slug}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => onInspect(e.currentTarget)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0] font-mono text-[11px] text-[#6A3FD0] font-semibold cursor-pointer transition-colors"
          >
            <Maximize2 size={12} />
            <span className="hidden sm:inline">{isEn ? 'Enlarge' : 'Perbesar'}</span>
          </button>
        </div>

        {/* Cover Image */}
        <button
          type="button"
          onClick={(e) => onInspect(e.currentTarget)}
          aria-label={
            isEn ? 'Enlarge project cover image' : 'Perbesar gambar sampul proyek'
          }
          className="block w-full aspect-[4/3] max-h-[680px] overflow-hidden bg-[#F8F6FE] cursor-pointer group"
        >
          <ImageWithFallback
            src={coverAsset.src}
            alt={coverAsset.alt}
            width={coverAsset.width}
            height={coverAsset.height}
            priority={true}
            viewTransitionName={`portfolio-cover-${project.slug}`}
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * MIXED FEATURES LAYOUT (4-6 Items, Varied Presentation — Not Identical Cards)
 * ========================================================================== */
function MixedFeaturesLayout({
  features,
  isEn,
}: {
  features: PortfolioProject['features'];
  isEn: boolean;
}) {
  const firstFeature = features[0];
  const secondFeature = features[1];
  const thirdFeature = features[2];
  const remainingFeatures = features.slice(3);

  return (
    <div className="space-y-6">
      {/* 1. Primary Feature — Full-Width Architectural Highlight */}
      {firstFeature && (
        <div className="rounded-[24px] bg-gradient-to-r from-[#F8F6FE] via-[#FFFFFF] to-[#EFEAFB] border border-[rgba(91,60,196,0.16)] p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#6A3FD0] text-[#FFFFFF] font-mono text-[12px] font-semibold flex items-center justify-center">
                  01
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
                  {isEn ? 'PRIMARY SYSTEM FOUNDATION' : 'FONDASI UTAMA SISTEM'}
                </span>
              </div>
              <h3 className="text-[19px] md:text-[21px] font-semibold text-[#17122B]">
                {firstFeature.title}
              </h3>
              <p className="text-[15px] text-[#5B5675] leading-[1.65]">
                {firstFeature.description}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="w-full lg:w-auto px-5 py-4 rounded-[18px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] space-y-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#5B5675]">
                  {isEn
                    ? 'MODULE / TECHNICAL INDICATOR'
                    : 'MODUL / INDIKATOR TEKNIS'}
                </span>
                <span className="block font-mono text-[13px] font-semibold text-[#6A3FD0]">
                  {firstFeature.metricOrTag}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2 & 3. Asymmetrical 7:5 Split Row */}
      {(secondFeature || thirdFeature) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {secondFeature && (
            <div className="lg:col-span-7 rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] border-l-4 border-l-[#6A3FD0] p-6 flex flex-col justify-between shadow-[0_6px_20px_-6px_rgba(106,63,208,0.05)]">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[#6A3FD0]">
                    {isEn ? 'FEATURE 02' : 'FITUR 02'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] font-mono text-[11px] text-[#6A3FD0]">
                    {secondFeature.metricOrTag}
                  </span>
                </div>
                <h3 className="text-[18px] font-semibold text-[#17122B]">
                  {secondFeature.title}
                </h3>
                <p className="text-[15px] text-[#5B5675] leading-[1.65]">
                  {secondFeature.description}
                </p>
              </div>
            </div>
          )}

          {thirdFeature && (
            <div className="lg:col-span-5 rounded-[24px] bg-[#EFEAFB] border border-[rgba(91,60,196,0.16)] p-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[#6A3FD0]">
                    {isEn ? 'FEATURE 03' : 'FITUR 03'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] font-mono text-[11px] text-[#17122B] font-medium">
                    {thirdFeature.metricOrTag}
                  </span>
                </div>
                <h3 className="text-[18px] font-semibold text-[#17122B]">
                  {thirdFeature.title}
                </h3>
                <p className="text-[14px] md:text-[15px] text-[#5B5675] leading-[1.65]">
                  {thirdFeature.description}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4+. Structured Specification Strip List */}
      {remainingFeatures.length > 0 && (
        <div className="rounded-[24px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] divide-y divide-[rgba(91,60,196,0.14)] overflow-hidden">
          {remainingFeatures.map((feat, idx) => {
            const num = idx + 4;
            return (
              <div
                key={feat.title}
                className="p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-start gap-4 max-w-2xl">
                  <CheckCircle2
                    size={20}
                    className="text-[#6A3FD0] shrink-0 mt-0.5"
                  />
                  <div className="space-y-1">
                    <h3 className="text-[16px] md:text-[17px] font-semibold text-[#17122B]">
                      {feat.title}
                    </h3>
                    <p className="text-[14px] md:text-[15px] text-[#5B5675] leading-[1.6]">
                      {feat.description}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 pl-9 md:pl-0">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] font-mono text-[11px] text-[#6A3FD0] font-semibold">
                    <span>0{num}</span>
                    <span>·</span>
                    <span>{feat.metricOrTag}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * ADJACENT PROJECT NAVIGATION CARD (WITH THUMBNAIL)
 * ========================================================================== */
function AdjacentProjectCard({
  project,
  direction,
  locale,
  prefixMode,
}: {
  project: PortfolioProject;
  direction: 'prev' | 'next';
  locale: 'id' | 'en';
  prefixMode: PrefixMode;
}) {
  const isEn = locale === 'en';
  const thumbAsset =
    SITE_IMAGES[project.cover as keyof typeof SITE_IMAGES] || SITE_IMAGES.ogDefault;
  const isNext = direction === 'next';

  return (
    <Link
      to={toLocalizedHref(`/portfolio/${project.slug}`, locale, prefixMode)}
      className="group p-4 sm:p-5 rounded-[24px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] hover:border-[#6A3FD0]/50 hover:bg-[#FFFFFF] transition-all flex items-center gap-4"
    >
      <div className="w-24 sm:w-28 aspect-[4/3] rounded-[14px] overflow-hidden bg-[#EFEAFB] border border-[rgba(91,60,196,0.14)] shrink-0">
        <ImageWithFallback
          src={thumbAsset.src}
          alt={project.title}
          width={thumbAsset.width}
          height={thumbAsset.height}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
        />
      </div>

      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#5B5675]">
          {!isNext && <ArrowLeft size={13} className="text-[#6A3FD0]" />}
          <span>
            {isNext
              ? isEn
                ? 'Next Project'
                : 'Proyek Selanjutnya'
              : isEn
                ? 'Previous Project'
                : 'Proyek Sebelumnya'}
          </span>
          {isNext && <ArrowRight size={13} className="text-[#6A3FD0]" />}
        </div>

        <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#17122B] group-hover:text-[#6A3FD0] transition-colors truncate">
          {project.title}
        </h3>

        <p className="font-mono text-[11px] text-[#6A3FD0]">
          {project.categoryLabel} · {project.industry}
        </p>
      </div>
    </Link>
  );
}

/* ============================================================================
 * ACCESSIBLE LIGHTBOX (Focus Trap, Esc, ArrowLeft/ArrowRight, Touch Swipe)
 * ========================================================================== */
function AccessibleLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  isEn,
}: {
  items: ProjectGalleryItem[];
  activeIndex: number;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
  isEn: boolean;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const total = items.length;
  const currentItem = items[activeIndex] || items[0];
  const asset =
    SITE_IMAGES[currentItem.imageKey as keyof typeof SITE_IMAGES] ||
    SITE_IMAGES.ogDefault;

  const goPrev = useCallback(() => {
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, total, onChangeIndex]);

  const goNext = useCallback(() => {
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, total, onChangeIndex]);

  // Focus trap & keyboard navigation (Esc, ArrowLeft, ArrowRight, Tab)
  useEffect(() => {
    closeBtnRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Full-screen image preview' : 'Pratinjau gambar layar penuh'}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 bg-[#17122B]/85 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-10 animate-[vt-fade-in_200ms_cubic-bezier(0.22,1,0.36,1)_both]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto">
        <span className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/15 text-[#FFFFFF] border border-[#FFFFFF]/20 font-mono text-[12px]">
          {isEn ? `Image ${activeIndex + 1} / ${total}` : `Gambar ${activeIndex + 1} / ${total}`}
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={isEn ? 'Close preview (Esc)' : 'Tutup pratinjau (Esc)'}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#FFFFFF] text-[#17122B] hover:bg-[#EFEAFB] font-medium text-[14px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B9A2F2]"
        >
          <span>{isEn ? 'Close' : 'Tutup'}</span>
          <X size={16} />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label={isEn ? 'Previous image' : 'Gambar sebelumnya'}
          className="hidden sm:flex w-11 h-11 rounded-full bg-[#FFFFFF] text-[#17122B] hover:bg-[#EFEAFB] items-center justify-center shadow-lg cursor-pointer mr-4 shrink-0 focus-visible:outline-2 focus-visible:outline-[#B9A2F2]"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex-1 max-h-[72vh] rounded-[24px] overflow-hidden bg-[#FFFFFF] border border-[rgba(91,60,196,0.2)] shadow-2xl flex items-center justify-center">
          <ImageWithFallback
            src={asset.src}
            alt={currentItem.caption}
            width={asset.width}
            height={asset.height}
            priority={true}
            className="w-full h-full max-h-[72vh] object-contain bg-[#F8F6FE]"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={isEn ? 'Next image' : 'Gambar berikutnya'}
          className="hidden sm:flex w-11 h-11 rounded-full bg-[#FFFFFF] text-[#17122B] hover:bg-[#EFEAFB] items-center justify-center shadow-lg cursor-pointer ml-4 shrink-0 focus-visible:outline-2 focus-visible:outline-[#B9A2F2]"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Bottom Caption & Mobile Controls */}
      <div className="max-w-4xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FFFFFF] text-[#17122B] px-5 py-4 rounded-[20px] border border-[rgba(91,60,196,0.16)]">
        <p className="text-[14px] text-[#17122B] leading-snug text-center sm:text-left">
          {currentItem.caption}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={goPrev}
            aria-label={isEn ? 'Previous image' : 'Gambar sebelumnya'}
            className="px-3.5 py-2 rounded-full bg-[#F8F6FE] hover:bg-[#EFEAFB] border border-[rgba(91,60,196,0.14)] text-[13px] font-medium text-[#17122B] cursor-pointer"
          >
            {isEn ? '← Previous' : '← Sebelumnya'}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={isEn ? 'Next image' : 'Gambar berikutnya'}
            className="px-3.5 py-2 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[13px] font-medium text-[#FFFFFF] cursor-pointer"
          >
            {isEn ? 'Next →' : 'Selanjutnya →'}
          </button>
        </div>
      </div>
    </div>
  );
}
