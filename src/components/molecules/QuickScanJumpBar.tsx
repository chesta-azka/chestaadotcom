import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { SupportedLocale } from '../../lib/i18n';

export interface QuickScanJumpItem {
  id: string;
  label: string;
}

export interface QuickScanJumpBarProps {
  items: QuickScanJumpItem[];
  locale?: SupportedLocale;
  eyebrow?: string;
  className?: string;
}

export default function QuickScanJumpBar({
  items,
  locale = 'id',
  eyebrow,
  className = '',
}: QuickScanJumpBarProps) {
  const isEn = locale === 'en';

  const handleJump =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

  if (!items || items.length === 0) return null;

  return (
    <div
      className={`bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)] ${className}`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold mr-1 shrink-0">
          {eyebrow || (isEn ? 'QUICK JUMP' : 'LOMPAT KE BAGIAN')}
        </span>

        <nav
          aria-label={isEn ? 'Quick section navigation' : 'Navigasi cepat halaman'}
          className="flex flex-wrap items-center gap-2"
        >
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={handleJump(item.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] text-[12.5px] font-medium text-[#17122B] hover:border-[#6A3FD0] hover:text-[#6A3FD0] transition-colors whitespace-nowrap"
            >
              <span>{item.label}</span>
              <ArrowDown size={12} className="text-[#6A3FD0]" />
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
