import React from 'react';
import type { LocaleCode } from '../../lib/i18n';

export interface AeoDirectAnswerBoxProps {
  directAnswer?: string;
  aeoSummary?: string;
  locale: LocaleCode;
}

export function AeoDirectAnswerBox({
  directAnswer,
  aeoSummary,
  locale,
}: AeoDirectAnswerBoxProps): React.ReactElement | null {
  const answerText = (directAnswer || aeoSummary || '').trim();
  if (!answerText) return null;

  const isEn = locale === 'en';

  return (
    <section
      data-aeo-direct-answer="true"
      aria-label={isEn ? 'Executive Summary and Direct Answer' : 'Ringkasan Eksekutif dan Jawaban Langsung'}
      className="mt-5 p-5 md:p-6 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] border-l-4 border-l-[#6A3FD0] space-y-2"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
        {isEn
          ? 'EXECUTIVE SUMMARY · DIRECT ANSWER'
          : 'RINGKASAN EKSEKUTIF · JAWABAN LANGSUNG'}
      </p>
      <p className="text-[15.5px] md:text-[16.5px] text-[#17122B] font-medium leading-[1.68]">
        {answerText}
      </p>
    </section>
  );
}

export default AeoDirectAnswerBox;
