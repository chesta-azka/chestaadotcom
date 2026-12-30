import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Badge, Button, Card } from '../ui/DesignSystem';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import { getCurrentPath, trackPlausibleEvent } from '../../lib/analytics/trackPlausibleEvent';
import type { LocaleCode } from '../../lib/i18n';

export interface ArticleContextualCtaProps {
  articleTitle: string;
  canonicalUrl: string;
  locale: LocaleCode;
  serviceTitle: string;
  serviceDescription: string;
  serviceHref: string;
  serviceLabel: string;
  secondaryLinks?: Array<{ href: string; label: string }>;
}

export function ArticleContextualCta({
  articleTitle,
  canonicalUrl,
  locale,
  serviceTitle,
  serviceDescription,
  serviceHref,
  serviceLabel,
  secondaryLinks = [],
}: ArticleContextualCtaProps): React.ReactElement {
  const isEn = locale === 'en';
  const auditMessage = isEn
    ? `Hello Chesta & Zeeshan, I just read "${articleTitle}" on chestaa.com and would like to schedule a Free 30-Minute Audit for our business workflow. Link: ${canonicalUrl}`
    : `Halo Chesta & Zeeshan, saya baru membaca artikel "${articleTitle}" di chestaa.com dan ingin menjadwalkan Audit Gratis 30 Menit untuk alur operasional bisnis kami. Link: ${canonicalUrl}`;

  const auditWaUrl = buildWhatsAppLink(
    {
      type: 'custom',
      message: auditMessage,
      url: canonicalUrl,
    },
    locale
  );

  const handleAuditWaClick = (): void => {
    trackPlausibleEvent('wa_cta_click', {
      source: 'article_contextual_cta',
      path: getCurrentPath(canonicalUrl),
    });
  };

  return (
    <section
      id="baca-juga"
      aria-label={isEn ? 'Related Service and Free Audit CTA' : 'Layanan Terkait dan Audit Gratis'}
      className="scroll-mt-28 mt-8"
    >
      <Card
        variant="highlighted"
        className="p-6 md:p-7 rounded-[22px] bg-[#F8F6FE] border border-[#EFEAFB] space-y-5"
      >
        <div className="space-y-2">
          <Badge variant="tint">
            {isEn ? 'RELATED chestaadotcom SOLUTION' : 'SOLUSI TERKAIT chestaadotcom'}
          </Badge>
          <h3 className="text-[19px] md:text-[21px] font-semibold text-[#17122B]">
            {serviceTitle}
          </h3>
          <p className="text-[14.5px] text-[#5B5675] leading-[1.68]">
            {serviceDescription}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <Button href={auditWaUrl} variant="primary" onClick={handleAuditWaClick}>
            <MessageCircle size={15} />
            <span>
              {isEn
                ? 'Book Free 30-Minute Audit on WhatsApp'
                : 'Audit Gratis 30 Menit via WhatsApp'}
            </span>
            <ArrowUpRight size={15} />
          </Button>
          <Button to={serviceHref} variant="secondary">
            <span>{serviceLabel}</span>
            <ArrowRight size={15} className="text-[#6A3FD0]" />
          </Button>
        </div>

        {secondaryLinks.length > 0 && (
          <div className="pt-3 border-t border-[#EFEAFB] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
            {secondaryLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-[#6A3FD0] font-medium underline underline-offset-4 hover:text-[#5230B0]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </Card>
    </section>
  );
}

export default ArticleContextualCta;
