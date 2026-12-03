import { AlertTriangle, ArrowRight, ListChecks, Printer, Route } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { buildWarnings, getServiceMetadataForLocation, SERVICES } from '../data/sevapathData';

export function ResultsDashboardPage() {
  const {
    selectedState,
    selectedDistrict,
    selectedService,
    answers,
    checklist,
    activeRefCode,
    navigate,
  } = useSevaPath();

  const service = SERVICES[selectedService];
  const locMeta = getServiceMetadataForLocation(selectedService, selectedState, selectedDistrict);
  const warnings = buildWarnings(selectedService, selectedState, selectedDistrict, answers);

  const doneCount = checklist.filter((c) => c.done).length;
  const pendingCount = checklist.length - doneCount;
  const alertCount = warnings.filter((w) => w.severity !== 'tip').length;

  const firstQuestion = service.questions[0];
  const firstOpt = firstQuestion?.options.find((o) => o.id === answers[firstQuestion.id]) || firstQuestion?.options[0];
  const secondQuestion = service.questions[1];
  const secondOpt =
    secondQuestion?.options.find((o) => o.id === answers[secondQuestion.id]) || secondQuestion?.options[0];

  const subtitleText =
    selectedService === 'income'
      ? `Tailored for ${secondOpt?.label || 'Scholarship'} · ${firstOpt?.label || 'Applicant'} · ${locMeta.auth}`
      : `Tailored for ${firstOpt?.label || service.name} · ${secondOpt?.label || selectedDistrict} · ${locMeta.auth}`;

  const feeDisplay =
    selectedService === 'income' || selectedService === 'caste'
      ? '₹30'
      : selectedService === 'pan'
        ? '₹107'
        : selectedService === 'dl'
          ? '₹500'
          : '₹1,500';

  const feeSubtext =
    selectedState === 'Himachal Pradesh' && (selectedService === 'income' || selectedService === 'caste')
      ? 'e-District + Lok Mitra Kendra'
      : locMeta.portalOffice;

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Hero Summary Banner */}
        <div className="rounded-xl border border-light-outline-variant bg-light-surface p-7 shadow-sm mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-full bg-light-success-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-success-container">
                Personalized Path Ready
              </span>
              <span className="font-mono text-[13px] font-medium text-grey">REF: {activeRefCode}</span>
            </div>
            <h1 className="font-headline text-[24px] leading-[30px] md:text-[36px] md:leading-[44px] tracking-[-0.6px] font-bold text-navy">
              {service.name} · {selectedDistrict}, {selectedState}
            </h1>
            <p className="font-body text-[14px] leading-[22px] text-grey mt-1">{subtitleText}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('print')}
              className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-4 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Printable summary</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('checklist')}
              className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 whitespace-nowrap cursor-pointer"
            >
              <span>Open checklist</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Documents Required</span>
            <p className="font-headline text-[28px] leading-[36px] font-bold text-navy mt-1 tabular-nums">
              {checklist.length} items
            </p>
            <p className="font-body text-[13px] text-light-on-success-container mt-1 tabular-nums">
              {doneCount} completed · {pendingCount} pending
            </p>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Estimated Fee</span>
            <p className="font-mono text-[28px] leading-[36px] font-bold text-navy mt-1 tabular-nums">{feeDisplay}</p>
            <p className="font-body text-[13px] text-grey mt-1 truncate">{feeSubtext}</p>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Processing Time</span>
            <p className="font-headline text-[28px] leading-[36px] font-bold text-navy mt-1 tabular-nums">
              {service.footerBadge}
            </p>
            <p className="font-body text-[13px] text-grey mt-1">Includes local verification</p>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Active Warnings</span>
            <p className="font-headline text-[28px] leading-[36px] font-bold text-light-on-error-container mt-1 tabular-nums">
              {alertCount} alerts
            </p>
            <p className="font-body text-[13px] text-grey mt-1">Check before submitting</p>
          </div>
        </div>

        {/* 3 Action Hubs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <button
            type="button"
            onClick={() => navigate('checklist')}
            className="text-left flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface p-6 hover:border-primary transition-colors cursor-pointer"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-light-surface-tint text-primary mb-4">
                <ListChecks className="h-[22px] w-[22px]" aria-hidden="true" />
              </div>
              <h2 className="font-title text-[18px] font-semibold text-navy mb-1.5">Document Checklist</h2>
              <p className="font-body text-[14px] leading-[22px] text-grey mb-4">
                Track residence proof, declarations, and local verification readiness.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-label text-[14px] font-semibold text-primary">
              <span>Manage {checklist.length} documents</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('warnings')}
            className="text-left flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface p-6 hover:border-primary transition-colors cursor-pointer"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-light-error-container text-error mb-4">
                <AlertTriangle className="h-[22px] w-[22px]" aria-hidden="true" />
              </div>
              <h2 className="font-title text-[18px] font-semibold text-navy mb-1.5">Warning Centre</h2>
              <p className="font-body text-[14px] leading-[22px] text-grey mb-4">
                Spot common rejection causes like affidavit wording errors and Aadhaar mismatches.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-label text-[14px] font-semibold text-primary">
              <span>Inspect {warnings.length} risk alerts</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('roadmap')}
            className="text-left flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface p-6 hover:border-primary transition-colors cursor-pointer"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-light-success-container text-success mb-4">
                <Route className="h-[22px] w-[22px]" aria-hidden="true" />
              </div>
              <h2 className="font-title text-[18px] font-semibold text-navy mb-1.5">Application Roadmap</h2>
              <p className="font-body text-[14px] leading-[22px] text-grey mb-4">
                Follow the exact 4-step sequence from preparation to final issuing authority approval.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-label text-[14px] font-semibold text-primary">
              <span>View 4-step timeline</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
