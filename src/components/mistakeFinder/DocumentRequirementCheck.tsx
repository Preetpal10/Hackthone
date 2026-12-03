import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { CitizenDocument, DocumentCheckResult, DocumentStatus } from '../../types';

const QUICK_DOC_STATUSES: DocumentStatus[] = [
  'Available',
  'Not Available',
  'Needs Verification',
  'Expired',
  'Not Applicable',
];

export function DocumentRequirementCheck({
  checks,
  documents,
  onQuickUpdateDocStatus,
  onFixDocuments,
}: {
  checks: DocumentCheckResult[];
  documents?: CitizenDocument[];
  onQuickUpdateDocStatus?: (docId: string, status: DocumentStatus) => void;
  onFixDocuments: () => void;
}) {
  return (
    <section className="sp-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-title text-[16px] font-semibold text-navy">
            Service Document Eligibility Matrix
          </h2>
          <p className="font-body text-[12px] text-grey">
            Update any document status below or in My Documents, then click <strong>Recheck Application</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={onFixDocuments}
          className="sp-btn-secondary px-3.5 py-1.5 text-[12px]"
        >
          Open My Documents Vault
        </button>
      </div>

      <div className="divide-y divide-light-outline-variant rounded-lg border border-light-outline-variant">
        {checks.map((c) => {
          const targetDocId =
            c.matchedDocuments[0]?.id || c.requirement.acceptedDocIds[0] || '';
          const targetDoc =
            documents?.find((d) => d.id === targetDocId) || c.matchedDocuments[0];

          return (
            <div key={c.requirement.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5">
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

              <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
                {onQuickUpdateDocStatus && targetDoc && (
                  <label className="inline-flex items-center gap-1.5 min-w-0 max-w-full">
                    <span className="sr-only">Quick update status for {targetDoc.name}</span>
                    <select
                      aria-label={`Quick status for ${c.requirement.title}`}
                      value={targetDoc.status}
                      onChange={(e) =>
                        onQuickUpdateDocStatus(targetDoc.id, e.target.value as DocumentStatus)
                      }
                      className="max-w-full min-w-0 rounded-md border border-light-outline bg-light-surface-container px-2.5 py-1 font-label text-[11px] font-semibold text-navy"
                    >
                      {QUICK_DOC_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {targetDoc.name}: {st}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 font-label text-[11px] font-semibold ${
                    c.satisfied
                      ? 'bg-light-success-container text-light-on-success-container'
                      : c.status === 'expired'
                        ? 'bg-light-error-container text-light-on-error-container'
                        : 'bg-light-warning-container text-light-on-warning-container'
                  }`}
                >
                  {c.satisfied
                    ? 'Self-Marked'
                    : c.status === 'expired'
                      ? 'Expired'
                      : c.status === 'needs_verification'
                        ? 'Verify'
                        : 'Pending'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
