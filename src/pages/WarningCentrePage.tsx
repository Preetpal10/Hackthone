import { AlertCircle, AlertTriangle, ArrowLeft, ArrowRight, BadgeCheck } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { buildWarnings } from '../data/sevapathData';

export function WarningCentrePage() {
  const { selectedState, selectedDistrict, selectedService, answers, navigate } = useSevaPath();
  const warnings = buildWarnings(selectedService, selectedState, selectedDistrict, answers);

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[960px] px-6">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate('results')}
            className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-primary hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Results Dashboard</span>
          </button>
          <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy">
            Warning Centre
          </h1>
          <p className="font-body text-[14px] text-grey mt-1">
            Common rejection causes and local caveats to check before you submit.
          </p>
        </div>

        <div className="flex flex-col gap-5 mb-8">
          {warnings.map((w) => {
            const borderClass =
              w.severity === 'high'
                ? 'border-error/30'
                : w.severity === 'caution'
                  ? 'border-warning/40'
                  : 'border-success/30';
            const iconBoxClass =
              w.severity === 'high'
                ? 'bg-light-error-container text-error'
                : w.severity === 'caution'
                  ? 'bg-light-warning-container text-light-on-warning-container'
                  : 'bg-light-success-container text-success';
            const badgeClass =
              w.severity === 'high'
                ? 'bg-light-error-container text-light-on-error-container'
                : w.severity === 'caution'
                  ? 'bg-light-warning-container text-light-on-warning-container'
                  : 'bg-light-success-container text-light-on-success-container';

            return (
              <article key={w.id} className={`rounded-lg border ${borderClass} bg-light-surface p-6`}>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-md shrink-0 ${iconBoxClass}`}>
                      {w.severity === 'high' ? (
                        <AlertCircle className="h-5 w-5" aria-hidden="true" />
                      ) : w.severity === 'caution' ? (
                        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <h2 className="font-title text-[18px] font-semibold text-navy">{w.title}</h2>
                  </div>
                  <span className={`rounded-full px-3 py-1 font-label text-[12px] font-semibold ${badgeClass}`}>
                    {w.badgeText}
                  </span>
                </div>
                <p className="font-body text-[14px] leading-[22px] text-grey mb-3">{w.description}</p>
                {w.howToAvoid && (
                  <div className="rounded-md bg-light-surface-container p-3.5 font-body text-[13px] leading-[20px] text-navy">
                    <strong>How to avoid:</strong> {w.howToAvoid}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('checklist')}
            className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>Document Checklist</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('roadmap')}
            className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 whitespace-nowrap cursor-pointer"
          >
            <span>View Application Roadmap</span>
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
