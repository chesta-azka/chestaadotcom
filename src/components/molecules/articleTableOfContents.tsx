import React from 'react';
import { List } from 'lucide-react';
import type { LocaleCode } from '../../lib/i18n';

export interface ArticleTocHeading {
  id: string;
  text: string;
}

export interface ArticleTableOfContentsProps {
  headings: readonly ArticleTocHeading[];
  activeId?: string;
  locale: LocaleCode;
  variant?: 'mobile' | 'desktop';
  onSelectHeading?: (id: string) => void;
}

export function ArticleTableOfContents({
  headings,
  activeId = '',
  locale,
  variant = 'desktop',
  onSelectHeading,
}: ArticleTableOfContentsProps): React.ReactElement | null {
  if (!headings || headings.length === 0) return null;

  const isEn = locale === 'en';

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ): void => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
      onSelectHeading?.(id);
    }
  };

  if (variant === 'mobile') {
    return (
      <nav
        aria-label={isEn ? 'Article table of contents' : 'Daftar isi artikel'}
        className="mt-6 lg:hidden rounded-[18px] bg-[#F8F6FE] border border-[#EFEAFB] p-4"
      >
        <details>
          <summary className="flex items-center justify-between gap-2 cursor-pointer list-none font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
            <span className="inline-flex items-center gap-2">
              <List size={14} />
              <span>{isEn ? 'Table of Contents' : 'Daftar Isi Artikel'}</span>
            </span>
            <span className="text-[#5B5675]">{headings.length}</span>
          </summary>
          <ol className="mt-3 pt-3 border-t border-[#EFEAFB] space-y-2 text-[13.5px]">
            {headings.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                    className={`flex items-start gap-2 py-1 transition-colors ${
                      isActive
                        ? 'text-[#6A3FD0] font-semibold'
                        : 'text-[#5B5675] hover:text-[#17122B]'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#6A3FD0] mt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-[1.45]">{item.text}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </details>
      </nav>
    );
  }

  return (
    <nav
      aria-label={isEn ? 'Article table of contents' : 'Daftar isi artikel'}
      className="p-5 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] space-y-3"
    >
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#6A3FD0]">
        <List size={14} />
        <span>{isEn ? 'On This Page' : 'Daftar Isi'}</span>
      </div>
      <ol className="space-y-2 text-[13.5px] border-l border-[#EFEAFB] pl-3">
        {headings.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                className={`block py-1 transition-colors leading-[1.45] ${
                  isActive
                    ? 'text-[#6A3FD0] font-semibold'
                    : 'text-[#5B5675] hover:text-[#17122B]'
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default ArticleTableOfContents;
