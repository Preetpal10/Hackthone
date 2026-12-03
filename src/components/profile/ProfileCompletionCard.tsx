import { AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ProfileCompletenessResult } from '../../types';

export function ProfileCompletionCard({ completeness }: { completeness: ProfileCompletenessResult }) {
  const { percentage, filledCoreCount, totalCoreCount, missingCoreFields, missingOptionalFields, calculatedAge } =
    completeness;

  return (
    <aside className="rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-sm flex flex-col gap-5">
      <div>
        <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
          PROFILE COMPLETENESS
        </span>
        <div className="mt-2 flex items-baseline justify-between gap-2">
          <p className="font-headline text-[28px] leading-[34px] font-bold text-navy tabular-nums">
            {percentage}%
          </p>
          <span className="font-mono text-[12px] font-medium text-grey tabular-nums">
            {filledCoreCount}/{totalCoreCount} core fields
          </span>
        </div>
        <div className="mt-2.5 h-2.5 w-full rounded-full bg-light-surface-container-low overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              percentage >= 80 ? 'bg-success' : percentage >= 50 ? 'bg-primary' : 'bg-warning'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="font-body text-[12px] text-grey mt-2">
          Profile Completion: <strong className="text-navy">{percentage}%</strong>
          {calculatedAge !== null ? ` · Calculated Age: ${calculatedAge} years` : ''}
        </p>
      </div>

      {missingCoreFields.length > 0 ? (
        <div className="rounded-lg border border-warning/40 bg-light-warning-container/60 p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="h-4 w-4 text-light-on-warning-container shrink-0" aria-hidden="true" />
            <p className="font-label text-[12px] font-semibold text-light-on-warning-container">
              Missing Core Profile Information
            </p>
          </div>
          <ul className="flex flex-col gap-1 font-body text-[12px] text-navy">
            {missingCoreFields.map((m) => (
              <li key={m.key}>
                • {m.label} <span className="text-grey">({m.section})</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="rounded-lg border border-success/30 bg-light-success-container p-4 flex items-center gap-2.5 text-light-on-success-container">
          <CheckCircle2 className="h-5 w-5 text-success shrink-0" aria-hidden="true" />
          <p className="font-body text-[13px] font-medium">
            All core biodata fields completed for personalized workflows.
          </p>
        </div>
      )}

      {missingOptionalFields.length > 0 && (
        <div className="border-t border-light-outline-variant pt-4">
          <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey mb-2">
            Optional Service-Specific Fields
          </p>
          <ul className="flex flex-col gap-2 font-body text-[12px] text-grey">
            {missingOptionalFields.map((opt) => (
              <li key={opt.key} className="leading-[18px]">
                <strong className="text-navy">{opt.label}:</strong> {opt.reason}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-lg border border-light-outline-variant bg-light-success-container/70 p-4 flex items-start gap-2.5">
        <ShieldCheck className="h-5 w-5 text-success mt-0.5 shrink-0" aria-hidden="true" />
        <p className="font-body text-[12px] leading-[18px] text-light-on-success-container">
          <strong>Privacy Guarantee:</strong> SevaPath never asks for actual Aadhaar, PAN, Passport, or bank account
          numbers. Your biodata stays strictly inside your local browser workspace.
        </p>
      </div>
    </aside>
  );
}
