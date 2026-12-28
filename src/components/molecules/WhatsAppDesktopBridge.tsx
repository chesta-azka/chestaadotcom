import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Smartphone,
  X,
} from 'lucide-react';
import { buildQrSvgData } from '../../lib/qrSvg';
import type { SupportedLocale } from '../../lib/i18n';

const WHATSAPP_DISPLAY = '+62 821-2544-7232';

export interface WhatsAppDesktopBridgeProps {
  isOpen: boolean;
  onClose: () => void;
  waUrl: string;
  briefSummary?: string;
  summaryText?: string;
  locale: SupportedLocale;
  contextTitle?: string;
  heading?: string;
  onOpenWhatsApp?: () => void;
  onLaunchWeb?: () => void;
}

/**
 * Helper to check if current viewport is desktop (>= 1024px).
 * Mobile users (< 1024px) bypass the modal and open WhatsApp directly.
 */
export function isDesktopViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth >= 1024;
}

/**
 * Extracts a readable consultation brief from a wa.me?text=... URL if no explicit brief is provided.
 */
export function extractBriefFromWaUrl(
  waUrl: string,
  locale: SupportedLocale = 'id'
): string {
  try {
    const parsed = new URL(waUrl);
    const textParam = parsed.searchParams.get('text');
    if (textParam && textParam.trim().length > 0) {
      return textParam.trim();
    }
  } catch {
    const idx = waUrl.indexOf('?text=');
    if (idx !== -1) {
      try {
        return decodeURIComponent(waUrl.slice(idx + 6)).trim();
      } catch {
        return waUrl.slice(idx + 6).trim();
      }
    }
  }
  return locale === 'en'
    ? 'Hello chestaadotcom team, our company would like to schedule a Free 30-Minute Audit (Tailored to Business Scale).'
    : 'Halo tim chestaadotcom, perusahaan kami ingin menjadwalkan Audit Gratis 30 Menit untuk mendiskusikan kebutuhan sistem B2B (Solusi Terukur Sesuai Skala Bisnis).';
}

export const WhatsAppDesktopBridge: React.FC<WhatsAppDesktopBridgeProps> = ({
  isOpen,
  onClose,
  waUrl,
  briefSummary,
  summaryText,
  locale,
  contextTitle,
  heading,
  onOpenWhatsApp,
  onLaunchWeb,
}) => {
  const isEn = locale === 'en';
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const effectiveBrief = useMemo(() => {
    const explicit = briefSummary ?? summaryText;
    if (explicit && explicit.trim().length > 0) {
      return explicit.trim();
    }
    return extractBriefFromWaUrl(waUrl, locale);
  }, [briefSummary, summaryText, waUrl, locale]);

  const resolvedTitle =
    contextTitle ||
    heading ||
    (isEn
      ? 'Continue via WhatsApp Web or Scan from Phone'
      : 'Lanjutkan via WhatsApp Web atau Pindai dari Ponsel');

  const qrData = useMemo(() => buildQrSvgData(waUrl, 4), [waUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      if (copyTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const handleCopyBrief = async () => {
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        navigator.clipboard.writeText
      ) {
        await navigator.clipboard.writeText(effectiveBrief);
      } else if (typeof document !== 'undefined') {
        const ta = document.createElement('textarea');
        ta.value = effectiveBrief;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      if (typeof window !== 'undefined') {
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = window.setTimeout(() => {
          setCopied(false);
          copyTimerRef.current = null;
        }, 3000);
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17122B]/55 backdrop-blur-[3px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-desktop-bridge-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[760px] rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] shadow-[0_24px_64px_rgba(23,18,43,0.22)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)]">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
              {isEn
                ? `B2B WHATSAPP CONSULTATION BRIDGE · ${WHATSAPP_DISPLAY}`
                : `JEMBATAN KONSULTASI WHATSAPP B2B · ${WHATSAPP_DISPLAY}`}
            </p>
            <h2
              id="wa-desktop-bridge-title"
              className="text-[20px] md:text-[22px] font-bold text-[#17122B] leading-[1.3]"
            >
              {resolvedTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close consultation dialog' : 'Tutup dialog konsultasi'}
            className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.16)] text-[#5B5675] hover:text-[#17122B] hover:border-[#6A3FD0] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        {/* Body: Summary Preview + WhatsApp Web + Pure-SVG QR Code */}
        <div className="p-6 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left Column: Brief Preview & Action Buttons */}
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
                  {isEn ? 'STRUCTURED CONSULTATION BRIEF' : 'RINGKASAN KONSULTASI TERSTRUKTUR'}
                </span>
                <span className="font-mono text-[11px] text-[#5B5675]">
                  {WHATSAPP_DISPLAY}
                </span>
              </div>

              <div className="rounded-[16px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] p-4 text-[13.5px] text-[#17122B] leading-[1.65] whitespace-pre-line max-h-[190px] overflow-y-auto">
                {effectiveBrief}
              </div>
            </div>

            <p className="text-[13px] text-[#5B5675] leading-[1.6]">
              {isEn
                ? 'Directly connected to Co-Founders Chesta Azka & Zeeshan · No sales team · Scope set after a Free 30-Minute Audit (Tailored to Business Scale).'
                : 'Langsung terhubung dengan Co-Founder Chesta Azka & Zeeshan · Tanpa tenaga sales · Ruang lingkup disusun setelah Audit Gratis 30 Menit (Solusi Terukur Sesuai Skala Bisnis).'}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  onOpenWhatsApp?.();
                  onLaunchWeb?.();
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] text-[14px] font-medium shadow-[0_4px_14px_rgba(106,63,208,0.18)] transition-colors"
              >
                <MessageCircle size={16} />
                <span>
                  {isEn ? 'Open WhatsApp Web Now' : 'Buka WhatsApp Web Sekarang'}
                </span>
                <ArrowUpRight size={15} />
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#F8F6FE] text-[#17122B] border border-[rgba(91,60,196,0.18)] hover:border-[#6A3FD0] text-[14px] font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-[#15803D]" />
                    <span className="text-[#15803D]">
                      {isEn ? 'Brief Copied' : 'Ringkasan Tersalin'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy size={15} className="text-[#6A3FD0]" />
                    <span>
                      {isEn ? 'Copy Consultation Brief' : 'Salin Ringkasan Konsultasi'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Pure-SVG Scannable QR Code */}
          <div className="md:col-span-5 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] p-5 flex flex-col items-center text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
              <Smartphone size={13} />
              <span>{isEn ? 'SCAN ON SMARTPHONE' : 'PINDAI DARI PONSEL'}</span>
            </div>

            <div className="p-3 rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] shadow-xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={`0 0 ${qrData.viewBoxSize} ${qrData.viewBoxSize}`}
                width={176}
                height={176}
                shapeRendering="crispEdges"
                role="img"
                aria-label={
                  isEn
                    ? `QR Code to start official chestaadotcom WhatsApp consultation (${WHATSAPP_DISPLAY})`
                    : `Kode QR untuk membuka konsultasi WhatsApp resmi chestaadotcom (${WHATSAPP_DISPLAY})`
                }
                className="block w-[176px] h-[176px]"
              >
                <rect
                  width={qrData.viewBoxSize}
                  height={qrData.viewBoxSize}
                  fill="#FFFFFF"
                />
                <path d={qrData.pathD} fill="#17122B" />
              </svg>
            </div>

            <p className="text-[12.5px] text-[#5B5675] leading-[1.55]">
              {isEn
                ? 'Point your smartphone camera here to open the pre-filled WhatsApp chat immediately without logging into WhatsApp Web.'
                : 'Arahkan kamera ponsel Anda ke kode QR ini untuk langsung membuka pesan WhatsApp resmi tanpa perlu login WhatsApp Web.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppDesktopBridge;
