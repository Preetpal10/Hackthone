import { ArrowRight, Edit3, FolderCheck, UserCheck } from 'lucide-react';
import { calculateAgeFromDob } from '../../services/profileService';
import { CitizenProfile } from '../../types';

interface ProfileSummaryProps {
  profile: CitizenProfile;
  completenessPct: number;
  onEdit: () => void;
  onProceedDocuments: () => void;
  onProceedState: () => void;
  onProceedServices: () => void;
}

export function ProfileSummary({
  profile,
  completenessPct,
  onEdit,
  onProceedDocuments,
  onProceedState,
  onProceedServices,
}: ProfileSummaryProps) {
  const age = calculateAgeFromDob(profile.dateOfBirth);

  return (
    <section className="rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-sm flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-5">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-light-surface-tint text-primary shrink-0">
            <UserCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              CITIZEN BIODATA REVIEW
            </span>
            <h2 className="font-headline text-[24px] leading-[32px] font-bold text-navy mt-0.5">
              {profile.fullName || 'Incomplete Citizen Name'}
            </h2>
            <p className="font-body text-[13px] text-grey">
              {age !== null ? `${age} years (${profile.dateOfBirth})` : 'DOB not entered'} · {profile.nationality} ·
              Preferred: {profile.preferredLanguage}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-light-success-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-success-container tabular-nums">
            Profile Completion: {completenessPct}%
          </span>
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 rounded border border-light-outline bg-light-surface px-3.5 py-2 font-label text-[13px] font-semibold text-navy hover:bg-light-surface-container cursor-pointer"
          >
            <Edit3 className="h-4 w-4" aria-hidden="true" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 rounded-lg bg-light-surface-container p-5">
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">State &amp; District</dt>
          <dd className="font-body text-[14px] font-medium text-navy mt-0.5">
            {profile.district}, {profile.state}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">City / Village &amp; Tehsil</dt>
          <dd className="font-body text-[14px] font-medium text-navy mt-0.5">
            {profile.cityVillage || 'Not specified'}
            {profile.tehsil ? ` · ${profile.tehsil}` : ''}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">PIN &amp; Address Type</dt>
          <dd className="font-mono text-[13px] font-medium text-navy mt-0.5">
            {profile.pinCode || '------'} · {profile.addressType}
            {profile.samePermanentAndCurrentAddress ? ' (Same as Permanent)' : ' (Differs)'}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">Parents (Optional)</dt>
          <dd className="font-body text-[14px] text-navy mt-0.5">
            {profile.fatherName || '—'} / {profile.motherName || '—'}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">Occupation &amp; Income</dt>
          <dd className="font-body text-[14px] text-navy mt-0.5">
            {profile.occupation || 'Not specified'}
            {profile.incomeSource ? ` · ${profile.incomeSource}` : ''}
          </dd>
        </div>
        <div>
          <dt className="font-label text-[11px] font-semibold uppercase text-grey">Education &amp; Beneficiary</dt>
          <dd className="font-body text-[14px] text-navy mt-0.5">
            {profile.educationLevel || 'Not specified'} ·{' '}
            {profile.applyingFor === 'self'
              ? 'Applying for Self'
              : `Beneficiary: ${profile.relationshipWithBeneficiary || 'Other'}`}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onProceedDocuments}
          className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-4 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container cursor-pointer"
        >
          <FolderCheck className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
          <span>Review My Documents</span>
        </button>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onProceedServices}
            className="inline-flex items-center gap-2 rounded border border-primary bg-light-surface-tint px-4 py-2.5 font-label text-[14px] font-semibold text-primary hover:bg-light-primary-container cursor-pointer"
          >
            <span>Explore Services</span>
          </button>
          <button
            type="button"
            onClick={onProceedState}
            className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 cursor-pointer"
          >
            <span>Next: Select State &amp; District</span>
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
