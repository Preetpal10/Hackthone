import { DocumentStatus } from '../../types';

export function DocumentStatusBadge({
  status,
  isExpiredOverride,
}: {
  status: DocumentStatus;
  isExpiredOverride?: boolean;
}) {
  const effectiveStatus: DocumentStatus = isExpiredOverride ? 'Expired' : status;

  const displayLabel =
    effectiveStatus === 'Not Available'
      ? 'Missing'
      : effectiveStatus;

  const classes =
    effectiveStatus === 'Available'
      ? 'bg-light-success-container text-light-on-success-container'
      : effectiveStatus === 'Expired'
        ? 'bg-light-error-container text-light-on-error-container'
        : effectiveStatus === 'Needs Verification' || effectiveStatus === 'Not Available'
          ? 'bg-light-warning-container text-light-on-warning-container'
          : 'bg-light-surface-container text-grey border border-light-outline-variant';

  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-0.5 font-label text-[11px] font-semibold whitespace-nowrap ${classes}`}
    >
      {displayLabel}
    </span>
  );
}
