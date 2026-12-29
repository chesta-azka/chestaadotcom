import React from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { Card, Tag } from '../ui/DesignSystem';
import type { BlogAuthorProfile } from '../../data/blog-posts';
import type { LocaleCode } from '../../lib/i18n';

export interface AuthorEeatCardProps {
  authorProfile: BlogAuthorProfile;
  reviewerProfile?: BlogAuthorProfile;
  authorTeamHref: string;
  locale: LocaleCode;
}

export function AuthorEeatCard({
  authorProfile,
  reviewerProfile,
  authorTeamHref,
  locale,
}: AuthorEeatCardProps): React.ReactElement {
  const isEn = locale === 'en';
  const isChesta = authorProfile.id === 'chesta';
  const credibilityBadge = isChesta
    ? isEn
      ? 'Co-Founder · Architecture, Product & Technology at chestaadotcom (writing code since 2021)'
      : 'Co-Founder · Arsitektur, Produk & Teknologi chestaadotcom (menulis kode sejak 2021)'
    : authorProfile.role;

  return (
    <Card
      variant="soft"
      className="mt-10 p-6 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] space-y-5"
    >
      <div className="flex flex-col sm:flex-row items-start gap-4">
        {authorProfile.avatar ? (
          <img
            src={authorProfile.avatar}
            alt={authorProfile.name}
            width={56}
            height={56}
            loading="lazy"
            className="w-14 h-14 rounded-[16px] object-cover object-top bg-[#EFEAFB] border border-[rgba(91,60,196,0.16)] shrink-0"
          />
        ) : (
          <div className="w-14 h-14 rounded-[16px] bg-[#EFEAFB] border border-[rgba(91,60,196,0.16)] flex items-center justify-center font-mono font-semibold text-[16px] text-[#6A3FD0] shrink-0">
            {authorProfile.initials}
          </div>
        )}
        <div className="space-y-1.5 flex-1">
          <Tag>{isEn ? 'WRITTEN BY · E-E-A-T' : 'DITULIS OLEH · E-E-A-T'}</Tag>
          <h3 className="text-[18px] font-semibold text-[#17122B]">
            <a
              href={authorTeamHref}
              rel="author"
              className="hover:text-[#6A3FD0] transition-colors"
            >
              {authorProfile.name}
            </a>
          </h3>
          <p className="font-mono text-[11.5px] text-[#6A3FD0] leading-[1.5]">
            {credibilityBadge}
          </p>
          <p className="text-[14px] text-[#5B5675] leading-[1.65]">
            {authorProfile.bio}
          </p>
          <p className="pt-1 font-mono text-[12px] text-[#6A3FD0] inline-flex items-center gap-1.5 select-all">
            <Mail size={13} />
            <span>{['chesta', 'code', '@', 'gmail.com'].join('')}</span>
          </p>
        </div>
      </div>

      {reviewerProfile && (
        <div className="pt-4 border-t border-[#EFEAFB] flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="w-10 h-10 rounded-[12px] bg-[#FFFFFF] border border-[#EFEAFB] flex items-center justify-center font-mono font-semibold text-[12px] text-[#6A3FD0] shrink-0">
            {reviewerProfile.initials}
          </div>
          <div className="space-y-0.5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] font-semibold text-[#6A3FD0]">
              <CheckCircle2 size={13} />
              <span>
                {isEn ? 'OPERATIONAL REVIEW' : 'PENINJAU OPERASIONAL'}
              </span>
            </p>
            <p className="text-[13.5px] text-[#17122B] font-semibold">
              <a href={authorTeamHref} className="hover:text-[#6A3FD0] transition-colors">
                {reviewerProfile.name}
              </a>{' '}
              <span className="font-normal text-[#5B5675]">
                — {reviewerProfile.role}
              </span>
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}

export default AuthorEeatCard;
