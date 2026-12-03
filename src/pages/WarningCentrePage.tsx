import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Clock,
  Info,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { buildWarnings, getServiceMetadataForLocation, SERVICES } from '../data/sevapathData';
import { WarningItem } from '../types';

type WarningSectionKey =
  | 'important'
  | 'eligibility'
  | 'missing'
  | 'verification'
  | 'reminders';

function classifyWarning(w: WarningItem): WarningSectionKey {
  if (w.id.startsWith('w-unverified')) {
    return 'verification';
  }
  if (
    w.id.includes('missing') ||
    w.id === 'w-cst-obc-income' ||
    w.badgeText.toLowerCase().includes('missing')
  ) {
    return 'missing';
  }
  if (
    w.id === 'w-dl-age-ineligible' ||
    w.id === 'w-dl-ll-missing' ||
    w.id === 'w-pan-duplicate' ||
    w.id === 'w-pan-epan-elig' ||
    w.id === 'w-psp-minor' ||
    w.id === 'w-inc-ews' ||
    w.id === 'w-psp-ecr'
  ) {
    return 'eligibility';
  }
  if (w.severity === 'tip') {
    return 'reminders';
  }
  return 'important';
}

const SECTION_META: {
  key: WarningSectionKey;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'important',
    title: '1. Important Information',
    subtitle: 'Format rules, medical certificates, and application-mode conditions.',
  },
  {
    key: 'eligibility',
    title: '2. Eligibility Limitations',
    subtitle: 'Age thresholds, prerequisite rules, and statutory restrictions.',
  },
  {
    key: 'missing',
    title: '3. Missing Information',
    subtitle: 'Required supporting proofs or declarations currently marked unavailable.',
  },
  {
    key: 'verification',
    title: '4. Verification Pending',
    subtitle: 'Jurisdiction or official portal details requiring confirmation.',
  },
  {
    key: 'reminders',
    title: '5. Official Application Reminders',
    subtitle: 'Portal sequences and official fee check reminders.',
  },
];

export function WarningCentrePage() {
  const { selectedState, selectedDistrict, selectedService, answers, conditionalAnswers, navigate } = useSevaPath();

  const service = SERVICES[selectedService];
  const warnings = buildWarnings(selectedService, selectedState, selectedDistrict, answers, conditionalAnswers);
  const locMeta = getServiceMetadataForLocation(
    selectedService,
    selectedState,
    selectedDistrict,
    answers,
    conditionalAnswers
  );

  // Add a clean verification pending note if fee/timeline is variable on official portal
  const allWarnings: WarningItem[] = [...warnings];
  if (
    locMeta.verificationStatus === 'Variable; check official portal' &&
    !allWarnings.some((w) => classifyWarning(w) === 'verification')
  ) {
    allWarnings.push({
      id: 'w-loc-variable-verify',
      severity: 'caution',
      badgeText: 'Confirm on portal',
      title: `Confirm Current Fee & Processing Timeline on ${locMeta.portal}`,
      description: `${locMeta.feeBreakdown} ${locMeta.timelineNote}`,
      howToAvoid: `Verify exact applicable fee and processing timeline directly on ${locMeta.officialPortalLabel} before payment.`,
    });
  }

  const grouped: Record<WarningSectionKey, WarningItem[]> = {
    important: [],
    eligibility: [],
    missing: [],
    verification: [],
    reminders: [],
  };

  allWarnings.forEach((w) => {
    grouped[classifyWarning(w)].push(w);
  });

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[960px] px-6 flex flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate('results')}
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Results</span>
            </button>
            <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.5px] font-bold text-navy">
              Warning Centre
            </h1>
            <p className="font-body text-[14px] text-grey mt-1">
              Categorized submission risks and official caveats for <strong className="text-navy">{service.name}</strong>{' '}
              in {selectedState}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('review')}
            className="sp-btn-secondary px-4 py-2 text-[13px]"
          >
            Edit Answers
          </button>
        </header>

        {/* Compact 5-Section Overview Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SECTION_META.map((sec) => {
            const count = grouped[sec.key].length;
            return (
              <div key={sec.key} className="sp-card p-3.5">
                <span className="font-label text-[11px] font-semibold text-grey block truncate">
                  {sec.title}
                </span>
                <p className="font-headline text-[20px] font-bold text-navy tabular-nums mt-0.5">{count}</p>
              </div>
            );
          })}
        </div>

        {/* Categorized Sections */}
        <div className="flex flex-col gap-7">
          {SECTION_META.map((sec) => {
            const items = grouped[sec.key];
            if (items.length === 0) return null;

            return (
              <section key={sec.key} className="flex flex-col gap-3">
                <div className="border-b border-light-outline-variant pb-2">
                  <h2 className="font-title text-[17px] font-semibold text-navy">{sec.title}</h2>
                  <p className="font-body text-[12px] text-grey">{sec.subtitle}</p>
                </div>

                {items.map((w) => {
                  const borderClass =
                    w.severity === 'high'
                      ? 'border-error/35'
                      : w.severity === 'caution'
                        ? 'border-warning/45'
                        : 'border-light-outline-variant';
                  const iconBoxClass =
                    w.severity === 'high'
                      ? 'bg-light-error-container text-error'
                      : w.severity === 'caution'
                        ? 'bg-light-warning-container text-light-on-warning-container'
                        : 'bg-light-surface-tint text-primary';
                  const badgeClass =
                    w.severity === 'high'
                      ? 'bg-light-error-container text-light-on-error-container'
                      : w.severity === 'caution'
                        ? 'bg-light-warning-container text-light-on-warning-container'
                        : 'bg-light-success-container text-light-on-success-container';

                  return (
                    <article key={w.id} className={`sp-card border ${borderClass} p-5`}>
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${iconBoxClass}`}>
                            {w.severity === 'high' ? (
                              <AlertCircle className="h-5 w-5" aria-hidden="true" />
                            ) : w.severity === 'caution' ? (
                              sec.key === 'verification' ? (
                                <Clock className="h-5 w-5" aria-hidden="true" />
                              ) : (
                                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                              )
                            ) : sec.key === 'reminders' ? (
                              <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <Info className="h-5 w-5" aria-hidden="true" />
                            )}
                          </div>
                          <h3 className="font-title text-[16px] font-semibold text-navy">{w.title}</h3>
                        </div>
                        <span className={`rounded-md px-2.5 py-0.5 font-label text-[11px] font-semibold ${badgeClass}`}>
                          {w.badgeText}
                        </span>
                      </div>

                      <p className="font-body text-[14px] leading-[22px] text-grey mb-3">{w.description}</p>
                      {w.howToAvoid && (
                        <div className="rounded-lg bg-light-surface-container border border-light-outline-variant p-3.5 font-body text-[13px] leading-[20px] text-navy">
                          <strong>Recommended step:</strong> {w.howToAvoid}
                        </div>
                      )}
                    </article>
                  );
                })}
              </section>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button type="button" onClick={() => navigate('checklist')} className="sp-btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Document Checklist</span>
          </button>
          <button type="button" onClick={() => navigate('roadmap')} className="sp-btn-primary px-6">
            <span>View Application Roadmap</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
