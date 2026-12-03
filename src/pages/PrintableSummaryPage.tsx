import { ArrowLeft, Printer } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { buildWarnings, getServiceMetadataForLocation, SERVICES } from '../data/sevapathData';

export function PrintableSummaryPage() {
  const { selectedState, selectedDistrict, selectedService, answers, checklist, activeRefCode, navigate } =
    useSevaPath();

  const service = SERVICES[selectedService];
  const locMeta = getServiceMetadataForLocation(selectedService, selectedState, selectedDistrict);
  const warnings = buildWarnings(selectedService, selectedState, selectedDistrict, answers);
  const primaryWarning = warnings[0];

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[820px] px-6">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('results')}
            className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Results Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-light-success-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-success-container">
              Print-Ready A4 Sheet
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded bg-primary px-4 py-2 font-label text-[13px] font-semibold text-on-primary shadow-sm hover:opacity-95 cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print Sheet</span>
            </button>
          </div>
        </div>

        {/* Print Sheet Container */}
        <article className="print-sheet rounded-xl border border-light-outline-variant bg-light-surface p-8 shadow-sm">
          <header className="border-b border-light-outline-variant pb-5 mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                SEVAPATH CITIZEN SUMMARY SHEET
              </p>
              <h1 className="font-headline text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] tracking-[-0.4px] font-bold text-navy mt-1">
                {service.name} — {selectedDistrict}, {selectedState}
              </h1>
            </div>
            <span className="font-mono text-[13px] font-medium text-navy">REF: {activeRefCode}</span>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg bg-light-surface-container p-4 mb-6">
            <div>
              <span className="font-label text-[11px] font-semibold uppercase text-grey">Portal / Office</span>
              <p className="font-body text-[14px] text-navy mt-0.5 break-words">{locMeta.portalOffice}</p>
            </div>
            <div>
              <span className="font-label text-[11px] font-semibold uppercase text-grey">Estimated Fee</span>
              <p className="font-mono text-[13px] font-medium text-navy mt-0.5 tabular-nums">{locMeta.fee}</p>
            </div>
            <div>
              <span className="font-label text-[11px] font-semibold uppercase text-grey">Expected Time</span>
              <p className="font-body text-[14px] text-navy mt-0.5 tabular-nums">{locMeta.timeline}</p>
            </div>
          </div>

          <h2 className="font-title text-[16px] font-semibold text-navy mb-3">Documents to Carry</h2>
          <ul className="flex flex-col gap-2 font-body text-[14px] text-grey mb-6">
            {checklist.map((item, idx) => (
              <li key={item.id}>
                {idx + 1}. [{item.done ? 'Ready' : 'Pending'}] {item.title}
              </li>
            ))}
          </ul>

          <h2 className="font-title text-[16px] font-semibold text-navy mb-2">Key Reminder</h2>
          <p className="font-body text-[13px] leading-[20px] text-grey">
            {primaryWarning?.howToAvoid || primaryWarning?.description}
          </p>
        </article>
      </div>
    </main>
  );
}
