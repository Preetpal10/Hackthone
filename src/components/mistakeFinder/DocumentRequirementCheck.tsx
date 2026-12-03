import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { DocumentCheckResult } from '../../types';

export function DocumentRequirementCheck({
  checks,
  onFixDocuments,
}: {
  checks: DocumentCheckResult[];
  onFixDocuments: () => void;
}) {
  return (
    <section className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-title text-[16px] font-semibold text-navy">
            Service Document Eligibility Matrix
          </h2>
          <p className="font-body text-[12px] text-grey">
            Maps your My Documents vault against verified requirements for the selected service.
          </p>
        </div>
        <button
          type="button"
          onClick={onFixDocuments}
          className="rounded border border-light-outline bg-light-surface px-3 py-1.5 font-label text-[12px] font-semibold text-primary hover:bg-light-surface-tint cursor-pointer"
        >
          Update My Documents
        </button>
      </div>

      <div className="divide-y divide-light-outline-variant rounded-md border border-light-outline-variant">
        {checks.map((c) => (
          <div key={c.requirement.id} className="flex items-start justify-between gap-3 p-3.5">
            <div className="flex items-start gap-2.5">
              {c.satisfied ? (
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" aria-hidden="true" />
              ) : c.status === 'conditional_pending' || c.status === 'needs_verification' ? (
                <Clock className="h-4 w-4 text-warning mt-0.5 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="h-4 w-4 text-error mt-0.5 shrink-0" aria-hidden="true" />
              )}
              <div>
                <p className="font-body text-[14px] font-semibold text-navy">
                  {c.requirement.title}{' '}
                  <span className="font-label text-[11px] font-normal text-grey">
                    ({c.requirement.mandatory ? 'Mandatory' : c.requirement.conditionLabel || 'Conditional'})
                  </span>
                </p>
                <p className="font-body text-[12px] text-grey mt-0.5">{c.explanation}</p>
              </div>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 font-label text-[11px] font-semibold ${
                c.satisfied
                  ? 'bg-light-success-container text-light-on-success-container'
                  : c.status === 'expired'
                    ? 'bg-light-error-container text-light-on-error-container'
                    : 'bg-light-warning-container text-light-on-warning-container'
              }`}
            >
              {c.satisfied ? 'Self-Marked' : c.status === 'expired' ? 'Expired' : c.status === 'needs_verification' ? 'Verify' : 'Pending'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
