import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Calculator, Clock, MessageCircle, ShieldCheck, Users } from 'lucide-react';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import { trackWaClick } from '../../lib/analytics';
import { getCurrentPath, trackPlausibleEvent } from '../../lib/analytics/trackPlausibleEvent';

export interface RoiCalculatorProps {
  locale?: 'id' | 'en';
  id?: string;
}

const WORKING_DAYS_PER_MONTH = 22;

export function RoiCalculator({
  locale = 'id',
  id = 'kalkulator-jam-admin',
}: RoiCalculatorProps): React.ReactElement {
  const isEn = locale === 'en';

  const [dailyChats, setDailyChats] = useState<number>(60);
  const [minutesPerChat, setMinutesPerChat] = useState<number>(6);
  const [adminCount, setAdminCount] = useState<number>(3);

  const dailyMinutesTotal = dailyChats * minutesPerChat;
  const monthlyHoursTotal = Math.round((dailyMinutesTotal * WORKING_DAYS_PER_MONTH) / 60);
  const dailyHoursTotal = Math.round((dailyMinutesTotal / 60) * 10) / 10;
  const monthlyHoursPerAdmin = Math.round((monthlyHoursTotal / Math.max(1, adminCount)) * 10) / 10;

  const waMessage = useMemo(() => {
    if (isEn) {
      return [
        'Hello Chesta & Zeeshan (chestaadotcom),',
        'I just used the Admin Workload Estimator on chestaa.com and would like to bring this estimate to a Free 30-Minute Audit:',
        `- Incoming WhatsApp chats / requests per day: ${dailyChats}`,
        `- Average manual reply & recap time per chat: ${minutesPerChat} minutes`,
        `- Admin staff handling inquiries: ${adminCount} people`,
        `- Calculated repetitive admin workload: ~${monthlyHoursTotal} hours/month (~${monthlyHoursPerAdmin} hours/staff across ${WORKING_DAYS_PER_MONTH} working days).`,
        'Could we review which parts of this workflow are best suited for an SOP-locked AI Agent or workflow automation?',
      ].join('\n');
    }

    return [
      'Halo Chesta & Zeeshan (chestaadotcom),',
      'Saya baru menghitung estimasi jam kerja admin di chestaa.com dan ingin membawa angka ini ke sesi Audit Gratis 30 Menit:',
      `- Jumlah chat WA / permintaan masuk per hari: ${dailyChats}`,
      `- Rata-rata waktu balas & rekap manual per chat: ${minutesPerChat} menit`,
      `- Jumlah staf admin yang menangani: ${adminCount} orang`,
      `- Estimasi beban kerja repetitif: ~${monthlyHoursTotal} jam/bulan (~${monthlyHoursPerAdmin} jam/staf untuk ${WORKING_DAYS_PER_MONTH} hari kerja).`,
      'Mohon bantuannya untuk membedah bagian mana yang tepat diotomasi dengan AI Agent terkunci SOP atau otomasi workflow.',
    ].join('\n');
  }, [adminCount, dailyChats, isEn, minutesPerChat, monthlyHoursPerAdmin, monthlyHoursTotal]);

  const waUrl = useMemo(
    () =>
      buildWhatsAppLink(
        {
          type: 'custom',
          message: waMessage,
        },
        locale
      ),
    [locale, waMessage]
  );

  return (
    <section
      id={id}
      aria-label={
        isEn
          ? 'Transparent Admin Workload Estimator'
          : 'Kalkulator Transparan Estimasi Jam Kerja Admin'
      }
      className="w-full my-10 p-6 sm:p-8 md:p-10 rounded-[24px] bg-[#FFFFFF] border border-[#EFEAFB] shadow-[0_12px_32px_rgba(23,18,43,0.05)]"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFEAFB] text-[#6A3FD0] font-mono text-[11px] uppercase tracking-[0.08em] font-semibold">
            <Calculator size={13} />
            <span>
              {isEn
                ? 'TRANSPARENT ADMIN HOURS ESTIMATOR'
                : 'KALKULATOR TRANSPARAN JAM KERJA ADMIN'}
            </span>
          </div>
          <h3 className="text-[22px] sm:text-[26px] font-display font-bold text-[#17122B] leading-[1.25]">
            {isEn
              ? 'How many repetitive admin hours go into manual WhatsApp replies each month?'
              : 'Berapa Jam Kerja Admin yang Habis untuk Balas & Rekap WhatsApp Manual Tiap Bulan?'}
          </h3>
          <p className="text-[14.5px] sm:text-[15px] text-[#5B5675] leading-[1.65]">
            {isEn
              ? 'Adjust the three inputs below to see the raw monthly hours spent on manual replies and data recaps before deciding what to automate.'
              : 'Geser tiga parameter di bawah sesuai kondisi harian tim Anda untuk melihat beban jam kerja repetitif bulanan sebelum menentukan bagian mana yang perlu diotomasi.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3 User-Controlled Sliders */}
          <div className="lg:col-span-7 p-6 rounded-[20px] bg-[#F8F6FE] border border-[#EFEAFB] space-y-6">
            {/* Slider 1: Daily WA Chats */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`${id}-daily-chats`}
                  className="text-[14px] font-semibold text-[#17122B]"
                >
                  {isEn
                    ? '1. Incoming WhatsApp chats / requests per day'
                    : '1. Jumlah chat WA / permintaan masuk per hari'}
                </label>
                <span className="px-2.5 py-0.5 rounded-md bg-[#EFEAFB] text-[#6A3FD0] font-mono text-[13px] font-bold">
                  {dailyChats} {isEn ? 'chats/day' : 'chat/hari'}
                </span>
              </div>
              <input
                id={`${id}-daily-chats`}
                type="range"
                min={10}
                max={300}
                step={5}
                value={dailyChats}
                onChange={(e) => setDailyChats(Number(e.target.value))}
                className="w-full h-2 bg-[#EFEAFB] rounded-lg appearance-none cursor-pointer accent-[#6A3FD0]"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#5B5675]">
                <span>10</span>
                <span>150</span>
                <span>300</span>
              </div>
            </div>

            {/* Slider 2: Avg minutes per chat */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`${id}-minutes-per-chat`}
                  className="text-[14px] font-semibold text-[#17122B]"
                >
                  {isEn
                    ? '2. Average minutes to reply & recap manually per chat'
                    : '2. Rata-rata menit balas & rekap manual per chat'}
                </label>
                <span className="px-2.5 py-0.5 rounded-md bg-[#EFEAFB] text-[#6A3FD0] font-mono text-[13px] font-bold">
                  {minutesPerChat} {isEn ? 'min/chat' : 'menit/chat'}
                </span>
              </div>
              <input
                id={`${id}-minutes-per-chat`}
                type="range"
                min={1}
                max={20}
                step={1}
                value={minutesPerChat}
                onChange={(e) => setMinutesPerChat(Number(e.target.value))}
                className="w-full h-2 bg-[#EFEAFB] rounded-lg appearance-none cursor-pointer accent-[#6A3FD0]"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#5B5675]">
                <span>1 {isEn ? 'min' : 'mnt'}</span>
                <span>10 {isEn ? 'min' : 'mnt'}</span>
                <span>20 {isEn ? 'min' : 'mnt'}</span>
              </div>
            </div>

            {/* Slider 3: Number of admin staff */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`${id}-admin-count`}
                  className="text-[14px] font-semibold text-[#17122B]"
                >
                  {isEn
                    ? '3. Number of admin staff handling chats'
                    : '3. Jumlah staf admin yang menangani'}
                </label>
                <span className="px-2.5 py-0.5 rounded-md bg-[#EFEAFB] text-[#6A3FD0] font-mono text-[13px] font-bold">
                  {adminCount} {isEn ? 'staff' : 'orang'}
                </span>
              </div>
              <input
                id={`${id}-admin-count`}
                type="range"
                min={1}
                max={25}
                step={1}
                value={adminCount}
                onChange={(e) => setAdminCount(Number(e.target.value))}
                className="w-full h-2 bg-[#EFEAFB] rounded-lg appearance-none cursor-pointer accent-[#6A3FD0]"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#5B5675]">
                <span>1</span>
                <span>12</span>
                <span>25</span>
              </div>
            </div>
          </div>

          {/* Transparent Pure-Hours Output Panel */}
          <div className="lg:col-span-5 p-6 rounded-[20px] bg-[#F8F6FE] border-2 border-[#6A3FD0]/25 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6A3FD0] font-semibold flex items-center gap-1.5">
                  <Clock size={13} />
                  <span>
                    {isEn ? 'REPETITIVE ADMIN HOURS / MONTH' : 'ESTIMASI JAM KERJA REPETITIF / BULAN'}
                  </span>
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-[38px] sm:text-[42px] font-display font-bold tracking-tight text-[#17122B] leading-none">
                    {monthlyHoursTotal.toLocaleString(isEn ? 'en-US' : 'id-ID')}
                  </span>
                  <span className="text-[16px] font-semibold text-[#6A3FD0]">
                    {isEn ? 'hours / month' : 'jam / bulan'}
                  </span>
                </div>
                <p className="text-[13px] text-[#5B5675] pt-1 leading-[1.6]">
                  {isEn
                    ? `Calculated directly: ${dailyChats} chats × ${minutesPerChat} min × ${WORKING_DAYS_PER_MONTH} working days ÷ 60 (~${dailyHoursTotal} hours/day total).`
                    : `Rumus transparan: ${dailyChats} chat × ${minutesPerChat} menit × ${WORKING_DAYS_PER_MONTH} hari kerja ÷ 60 (~${dailyHoursTotal} jam/hari total).`}
                </p>
              </div>

              <div className="p-3.5 rounded-[14px] bg-[#FFFFFF] border border-[#EFEAFB] flex items-center justify-between gap-3">
                <span className="text-[13px] text-[#5B5675] inline-flex items-center gap-1.5">
                  <Users size={14} className="text-[#6A3FD0]" />
                  <span>{isEn ? 'Average load per admin' : 'Rata-rata beban per staf'}</span>
                </span>
                <span className="font-mono text-[13.5px] font-bold text-[#17122B]">
                  ~{monthlyHoursPerAdmin} {isEn ? 'hrs/mo' : 'jam/bln'}
                </span>
              </div>

              <div className="p-3.5 rounded-[14px] bg-[#FFFFFF] border border-[#EFEAFB] flex items-start gap-2 text-[12px] text-[#5B5675] leading-[1.55]">
                <ShieldCheck size={15} className="text-[#6A3FD0] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? 'Estimate is calculated directly from your input numbers, not a guaranteed fixed outcome. Scope is determined transparently after a Free 30-Minute Audit.'
                    : 'Estimasi dihitung langsung dari angka input Anda, bukan jaminan hasil tetap. Ruang lingkup dan kebutuhan sistem ditentukan transparan setelah Audit Gratis 30 Menit.'}
                </span>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWaClick('calculator', 'admin_hours_estimator', locale);
                trackPlausibleEvent('calculator_cta_click', {
                  estimatedHours: monthlyHoursTotal,
                  path: getCurrentPath(),
                });
              }}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-[#6A3FD0] hover:bg-[#5230B0] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_6px_18px_-4px_rgba(106,63,208,0.28)] transition-colors text-center"
            >
              <MessageCircle size={16} />
              <span>
                {isEn
                  ? 'Bring This Estimate to a Free 30-Minute Audit'
                  : 'Bawa Estimasi Ini ke Audit Gratis 30 Menit'}
              </span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoiCalculator;
