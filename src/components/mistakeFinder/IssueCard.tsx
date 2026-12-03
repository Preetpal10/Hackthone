import { AlertCircle, AlertTriangle, ArrowRight, CheckCircle2, FileWarning, HelpCircle } from 'lucide-react';
import { MistakeActionTarget, MistakeFinding } from '../../types';

interface IssueCardProps {
  finding: MistakeFinding;
  onAction?: (target: MistakeActionTarget) => void;
}

function getWhyItMatters(category: MistakeFinding['category']): string {
  switch (category) {
    case 'Profile Consistency':
      return 'Mismatched names, dates of birth, or residential details between your profile and certificates frequently cause portal rejections or field inquiry delays.';
    case 'Document Requirement':
      return 'Missing or expired mandatory proofs prevent portal submission or delay Tehsil/RTO verification.';
    case 'Document Content':
      return 'Spelling or PIN code discrepancies between supporting proofs and application forms trigger manual verification holds.';
    case 'Eligibility & State Rule':
      return 'State portals and central departments enforce strict age, category, and prerequisite rules before approving applications.';
  }
}

export function IssueCard({ finding, onAction }: IssueCardProps) {
  const isCritical = finding.bucket === 'critical';
  const isMissing = finding.bucket === 'missing_document';
  const isPossible = finding.bucket === 'possible_error';
  const isConfirm = finding.bucket === 'confirmation_needed';
  const isPassed = finding.bucket === 'passed';

  // Red = critical / missing requirement; Amber = possible mismatch / confirmation needed; Green = passed
  const borderClass =
    isCritical || isMissing
      ? 'border-error/35'
      : isPossible || isConfirm
        ? 'border-warning/45'
        : 'border-success/35';

  const badgeClass =
    isCritical || isMissing
      ? 'bg-light-error-container text-light-on-error-container'
      : isPossible || isConfirm
        ? 'bg-light-warning-container text-light-on-warning-container'
        : 'bg-light-success-container text-light-on-success-container';

  const iconClass =
    isCritical || isMissing
      ? 'bg-light-error-container text-error'
      : isPossible || isConfirm
        ? 'bg-light-warning-container text-light-on-warning-container'
        : 'bg-light-success-container text-success';

  const bucketLabel = isCritical
    ? 'Critical Issue'
    : isMissing
      ? 'Missing Requirement'
      : isPossible
        ? 'Possible Mismatch'
        : isConfirm
          ? 'Confirmation Needed'
          : 'Passed Check';

  const priority =
    finding.priorityLevel ||
    (isCritical ? 'CRITICAL' : isMissing || isPossible ? 'HIGH' : isConfirm ? 'MEDIUM' : 'CLEAR');

  const priorityClass =
    priority === 'CRITICAL'
      ? 'bg-error text-white'
      : priority === 'HIGH'
        ? 'bg-light-error-container text-light-on-error-container'
        : priority === 'MEDIUM'
          ? 'bg-light-warning-container text-light-on-warning-container'
          : priority === 'LOW'
            ? 'bg-light-primary-container text-primary'
            : 'bg-light-success-container text-light-on-success-container';

  return (
    <article className={`sp-card border ${borderClass} p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconClass}`}>
            {isCritical ? (
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            ) : isMissing ? (
              <FileWarning className="h-5 w-5" aria-hidden="true" />
            ) : isPossible ? (
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            ) : isConfirm ? (
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
              {finding.category}
            </span>
            <h3 className="font-title text-[16px] font-semibold text-navy">{finding.title}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide ${priorityClass}`}>
            {priority}
          </span>
          <span className={`rounded-md px-2.5 py-1 font-label text-[11px] font-semibold ${badgeClass}`}>
            {bucketLabel}
          </span>
        </div>
      </div>

      <dl className="flex flex-col gap-2.5 text-[13px] leading-[20px]">
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
            What was detected
          </dt>
          <dd className="font-body text-navy mt-0.5">{finding.description}</dd>
        </div>

        {!isPassed && (
          <>
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                Why it matters
              </dt>
              <dd className="font-body text-grey mt-0.5">{getWhyItMatters(finding.category)}</dd>
            </div>

            <div className="mt-1 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-light-surface-container p-3.5 border border-light-outline-variant">
              <div className="flex-1 min-w-[200px]">
                <dt className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  Recommended action
                </dt>
                <dd className="font-body text-navy font-medium mt-0.5">{finding.recommendation}</dd>
              </div>
              {finding.actionTarget && onAction && (
                <button
                  type="button"
                  onClick={() => onAction(finding.actionTarget!)}
                  className="sp-btn-primary px-3.5 py-2 text-[12px] shrink-0"
                >
                  <span>Fix or Review</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </>
        )}
      </dl>
    </article>
  );
}
