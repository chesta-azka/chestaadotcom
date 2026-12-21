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

const OFFICIAL_WHATSAPP_DISPLAY = '+62 821-2544-7232';

export interface DesktopWhatsAppBridgeProps {
  isOpen: boolean;
  onClose: () => void;
  waUrl: string;
  summaryText?: string;
  locale: SupportedLocale;
  heading?: string;
  onLaunchWeb?: () => void;
}

/**
 * Checks whether the current browser viewport matches desktop width (>= 1024px).
 * Mobile devices (< 1024px) launch the official wa.me link directly.
 */
export function isDesktopViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth >= 1024;
}

/**
 * Extracts readable consultation summary text from a pre-filled WhatsApp URL.
 */
export function extractSummaryFromWaUrl(waUrl: string, locale: SupportedLocale = 'id'): string {
  try {
    const parsed = new URL(waUrl);
    const textParam = parsed.searchParams.get('text');
    if (textParam && textParam.trim().length > 0) {
      return textParam.trim();
    }
  } catch {
    const queryIdx = waUrl.indexOf('?text=');
    if (queryIdx !== -1) {
      try {
        return decodeURIComponent(waUrl.slice(queryIdx + 6)).trim();
      } catch {
        return waUrl.slice(queryIdx + 6).trim();
      }
    }
  }

  return locale === 'en'
    ? 'Hello CHESTAADOTCOM team, our company would like to schedule a free 30-minute workflow audit (Tailored to Business Scale).'
    : 'Halo tim CHESTAADOTCOM, perusahaan kami ingin menjadwalkan Audit Gratis 30 Menit untuk mendiskusikan kebutuhan sistem B2B (Solusi Terukur Sesuai Skala Bisnis).';
}

export const DesktopWhatsAppBridge: React.FC<DesktopWhatsAppBridgeProps> = ({
  isOpen,
  onClose,
  waUrl,
  summaryText,
  locale,
  heading,
  onLaunchWeb,
}) => {
  const isEn = locale === 'en';
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const effectiveSummary = useMemo(() => {
    if (summaryText && summaryText.trim().length > 0) {
      return summaryText.trim();
    }
    return extractSummaryFromWaUrl(waUrl, locale);
  }, [summaryText, waUrl, locale]);

  const qrMatrix = useMemo(() => buildQrSvgData(waUrl, 4), [waUrl]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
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

  const handleCopySummary = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(effectiveSummary);
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = effectiveSummary;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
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
      aria-labelledby="desktop-whatsapp-bridge-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[760px] rounded-[24px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] shadow-[0_24px_64px_rgba(23,18,43,0.22)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#F8F6FE] border-b border-[rgba(91,60,196,0.14)]">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold">
              {isEn
                ? 'DESKTOP TO WHATSAPP HANDOFF · +62 821-2544-7232'
                : 'JEMBATAN KONSULTASI DESKTOP · +62 821-2544-7232'}
            </p>
            <h2
              id="desktop-whatsapp-bridge-title"
              className="text-[20px] md:text-[22px] font-bold text-[#17122B] leading-[1.3]"
            >
              {heading
                ? heading
                : isEn
                  ? 'Continue via WhatsApp Web or Scan QR on Your Phone'
                  : 'Lanjutkan via WhatsApp Web atau Pindai QR dari Ponsel Anda'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close consultation panel' : 'Tutup panel konsultasi'}
            className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[rgba(91,60,196,0.18)] text-[#5B5675] hover:text-[#17122B] hover:border-[#6A3FD0] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left Column: Summary Preview + Web & Copy Actions */}
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
                  {isEn ? 'CONSULTATION SUMMARY' : 'RINGKASAN KONSULTASI B2B'}
                </span>
                <span className="font-mono text-[11px] text-[#5B5675]">
                  {OFFICIAL_WHATSAPP_DISPLAY}
                </span>
              </div>

              <div className="rounded-[16px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.14)] p-4 text-[13.5px] text-[#17122B] leading-[1.65] whitespace-pre-line max-h-[200px] overflow-y-auto">
                {effectiveSummary}
              </div>
            </div>

            <p className="text-[13px] text-[#5B5675] leading-[1.6]">
              {isEn
                ? 'Tailored to Business Scale — scoped after a free 30-minute audit directly with Chesta Azka and Zeeshan.'
                : 'Solusi Terukur Sesuai Skala Bisnis — dihitung sesuai ruang lingkup setelah audit gratis 30 menit bersama Chesta Azka dan Zeeshan.'}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onLaunchWeb?.()}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#6A3FD0] hover:bg-[#5B32B8] text-[#FFFFFF] text-[14px] font-medium shadow-[0_6px_16px_rgba(106,63,208,0.22)] transition-colors"
              >
                <MessageCircle size={16} />
                <span>{isEn ? 'Open WhatsApp Web' : 'Buka WhatsApp Web'}</span>
                <ArrowUpRight size={15} />
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#F8F6FE] text-[#17122B] border border-[rgba(91,60,196,0.18)] hover:border-[#6A3FD0] text-[14px] font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-[#15803D]" />
                    <span className="text-[#15803D]">
                      {isEn ? 'Summary copied' : 'Ringkasan tersalin'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy size={15} className="text-[#6A3FD0]" />
                    <span>
                      {isEn ? 'Copy Consultation Summary' : 'Salin Ringkasan Konsultasi'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Scannable Pure-SVG QR Code */}
          <div className="md:col-span-5 rounded-[20px] bg-[#F8F6FE] border border-[rgba(91,60,196,0.16)] p-5 flex flex-col items-center text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.07em] text-[#6A3FD0] font-semibold">
              <Smartphone size={13} />
              <span>{isEn ? 'SCAN WITH PHONE CAMERA' : 'PINDAI KAMERA PONSEL'}</span>
            </div>

            <div className="p-3 rounded-[16px] bg-[#FFFFFF] border border-[rgba(91,60,196,0.14)] shadow-xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={`0 0 ${qrMatrix.viewBoxSize} ${qrMatrix.viewBoxSize}`}
                width={176}
                height={176}
                shapeRendering="crispEdges"
                role="img"
                aria-label={
                  isEn
                    ? `QR Code to open official CHESTAADOTCOM WhatsApp (${OFFICIAL_WHATSAPP_DISPLAY})`
                    : `Kode QR untuk membuka WhatsApp resmi CHESTAADOTCOM (${OFFICIAL_WHATSAPP_DISPLAY})`
                }
                className="block w-[176px] h-[176px]"
              >
                <rect
                  width={qrMatrix.viewBoxSize}
                  height={qrMatrix.viewBoxSize}
                  fill="#FFFFFF"
                />
                <path d={qrMatrix.pathD} fill="#17122B" />
              </svg>
            </div>

            <p className="text-[12.5px] text-[#5B5675] leading-[1.55]">
              {isEn
                ? 'Point your smartphone camera here to open your pre-filled WhatsApp brief immediately without signing into WhatsApp Web.'
                : 'Arahkan kamera ponsel Anda ke kode QR ini untuk langsung membuka draf pesan WhatsApp resmi tanpa perlu masuk ke WhatsApp Web.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesktopWhatsAppBridge;
