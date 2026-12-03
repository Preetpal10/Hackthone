import { ArrowRight } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';

export function HowItWorksPage() {
  const { startNewApplication } = useSevaPath();

  return (
    <main className="flex-1 bg-light-surface-container/50 py-12">
      <div className="mx-auto max-w-[960px] px-6">
        <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
          ABOUT SEVAPATH
        </span>
        <h1 className="font-display text-[28px] leading-[34px] md:text-[44px] md:leading-[50px] tracking-[-0.9px] font-bold text-navy mt-1 mb-4">
          Clarity before you apply
        </h1>
        <p className="font-body text-[16px] leading-[26px] text-grey max-w-prose mb-10">
          SevaPath is an India-wide Citizen Service Pathfinder built to eliminate wasted trips to Tehsil offices, Lok
          Mitra Kendras, RTOs, and Passport Seva Kendras.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <article className="rounded-lg border border-light-outline-variant bg-light-surface p-6">
            <h2 className="font-title text-[18px] font-semibold text-navy mb-2">India-Wide + Regional Depth</h2>
            <p className="font-body text-[14px] leading-[22px] text-grey">
              Supports all 28 States and 8 Union Territories, with complete 12-district demonstration data for Himachal
              Pradesh.
            </p>
          </article>
          <article className="rounded-lg border border-light-outline-variant bg-light-surface p-6">
            <h2 className="font-title text-[18px] font-semibold text-navy mb-2">Privacy-First Architecture</h2>
            <p className="font-body text-[14px] leading-[22px] text-grey">
              No login, no Aadhaar upload, and no server storage. Your questionnaire answers and checklist progress stay
              strictly in your browser.
            </p>
          </article>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-mono text-[13px] font-medium text-primary">01 · Location</span>
            <h3 className="font-title text-[15px] font-semibold text-navy mt-1">State &amp; District</h3>
            <p className="font-body text-[13px] text-grey mt-1">Maps e-District portals, RTOs, and Passport offices.</p>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-mono text-[13px] font-medium text-primary">02 · Eligibility</span>
            <h3 className="font-title text-[15px] font-semibold text-navy mt-1">Smart Questions</h3>
            <p className="font-body text-[13px] text-grey mt-1">Conditional branches tailor your required documents.</p>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-mono text-[13px] font-medium text-primary">03 · Readiness</span>
            <h3 className="font-title text-[15px] font-semibold text-navy mt-1">Warning Alerts</h3>
            <p className="font-body text-[13px] text-grey mt-1">Catch spelling mismatches and affidavit traps early.</p>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-mono text-[13px] font-medium text-primary">04 · Roadmap</span>
            <h3 className="font-title text-[15px] font-semibold text-navy mt-1">Print Summary</h3>
            <p className="font-body text-[13px] text-grey mt-1">Carry a crisp A4 action sheet to your appointment.</p>
          </div>
        </div>

        <div className="rounded-xl border border-primary/25 bg-light-surface-tint p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-title text-[18px] font-semibold text-navy">Ready to find your service path?</h2>
            <p className="font-body text-[14px] text-grey mt-1">Start by selecting your State or Union Territory.</p>
          </div>
          <button
            type="button"
            onClick={() => startNewApplication()}
            className="inline-flex items-center gap-2 rounded bg-primary px-5 py-3 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span>Find my service</span>
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
