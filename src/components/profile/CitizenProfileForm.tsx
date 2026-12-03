import React, { useState } from 'react';
import { AlertTriangle, Check, Info, Save } from 'lucide-react';
import { getDistrictsForRegion, INDIAN_REGIONS } from '../../data/sevapathData';
import { COVERAGE_COMING_SOON_MESSAGE, isSupportedServiceState } from '../../data/stateRulesData';
import { calculateAgeFromDob, detectSensitiveIdPattern } from '../../services/profileService';
import { AddressType, ApplyingForType, CitizenProfile, PreferredLanguage } from '../../types';

interface CitizenProfileFormProps {
  profile: CitizenProfile;
  onSave: (patch: Partial<CitizenProfile>) => void;
  onReview?: () => void;
}

export function CitizenProfileForm({ profile, onSave, onReview }: CitizenProfileFormProps) {
  const [draft, setDraft] = useState<CitizenProfile>(profile);
  const [privacyWarning, setPrivacyWarning] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);

  // Sync draft if account changes
  React.useEffect(() => {
    setDraft(profile);
    setPrivacyWarning(null);
    setValidationError(null);
    setSavedBanner(false);
  }, [profile]);

  const calculatedAge = calculateAgeFromDob(draft.dateOfBirth);
  const isStateSupported = isSupportedServiceState(draft.state);
  const districts = getDistrictsForRegion(draft.state);

  const handleField = <K extends keyof CitizenProfile>(key: K, value: CitizenProfile[K]) => {
    if (typeof value === 'string') {
      const sensitive = detectSensitiveIdPattern(value);
      if (sensitive) {
        setPrivacyWarning(sensitive);
        return;
      }
    }
    setPrivacyWarning(null);
    setValidationError(null);
    setSavedBanner(false);
    setDraft((prev) => {
      if (key === 'state') {
        const nextState = value as string;
        const nextDistricts = getDistrictsForRegion(nextState);
        const nextDistrict =
          nextDistricts.length > 0 ? nextDistricts[0].name : 'Coverage Coming Soon';
        return { ...prev, state: nextState, district: nextDistrict };
      }
      return { ...prev, [key]: value };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.fullName.trim()) {
      setValidationError('Please enter your Full Legal Name before saving and reviewing your profile.');
      return;
    }
    if (!draft.dateOfBirth.trim()) {
      setValidationError('Please enter your Date of Birth so SevaPath can check service age eligibility.');
      return;
    }
    if (draft.applyingFor === 'other' && !draft.relationshipWithBeneficiary.trim()) {
      setValidationError('Please specify your Relationship with the Beneficiary before continuing.');
      return;
    }
    setValidationError(null);
    onSave(draft);
    setSavedBanner(true);
    if (onReview) {
      onReview();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {privacyWarning && (
        <div
          role="alert"
          className="rounded-lg border border-error/40 bg-light-error-container p-4 flex items-start gap-3 text-light-on-error-container"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="font-body text-[13px] leading-[20px]">
            <p className="font-semibold">Sensitive ID Number Blocked for Your Privacy</p>
            <p>{privacyWarning}</p>
          </div>
        </div>
      )}
      {validationError && (
        <div
          role="alert"
          className="rounded-lg border border-error/40 bg-light-error-container p-4 flex items-start gap-3 text-light-on-error-container"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="font-body text-[13px] leading-[20px]">
            <p className="font-semibold">Required Information Missing</p>
            <p>{validationError}</p>
          </div>
        </div>
      )}

      {/* Section A: Basic Personal Information */}
      <section className="rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-sm">
        <div className="border-b border-light-outline-variant pb-4 mb-5">
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
            SECTION A · BASIC PERSONAL INFORMATION
          </span>
          <h2 className="font-title text-[18px] font-semibold text-navy mt-1">
            Citizen Identity &amp; Language Preferences
          </h2>
          <p className="font-body text-[13px] text-grey mt-0.5">
            Entered once and reused across Income, Caste, PAN, Driving Licence, and Passport questionnaires.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="font-label text-[13px] font-semibold text-navy">
              Full Legal Name <span className="text-error">*</span>
            </span>
            <input
              type="text"
              value={draft.fullName}
              onChange={(e) => handleField('fullName', e.target.value)}
              placeholder="e.g., Rahul Sharma"
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">
              Date of Birth <span className="text-error">*</span>
            </span>
            <input
              type="date"
              value={draft.dateOfBirth}
              onChange={(e) => handleField('dateOfBirth', e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Calculated Age</span>
            <div className="rounded border border-light-outline-variant bg-light-surface-container px-3.5 py-2.5 font-mono text-[14px] text-navy tabular-nums">
              {calculatedAge !== null ? `${calculatedAge} years (${calculatedAge >= 18 ? 'Adult' : 'Minor'})` : 'Enter Date of Birth'}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Gender (Optional)</span>
            <select
              value={draft.gender}
              onChange={(e) => handleField('gender', e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="">Prefer not to specify</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Marital Status (Optional)</span>
            <select
              value={draft.maritalStatus}
              onChange={(e) => handleField('maritalStatus', e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="">Prefer not to specify</option>
              <option value="Unmarried">Unmarried</option>
              <option value="Married">Married</option>
              <option value="Widowed">Widowed</option>
              <option value="Divorced">Divorced</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Father&apos;s Name (Optional)</span>
            <input
              type="text"
              value={draft.fatherName}
              onChange={(e) => handleField('fatherName', e.target.value)}
              placeholder="Requested for Passport, PAN & Caste forms"
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Mother&apos;s Name (Optional)</span>
            <input
              type="text"
              value={draft.motherName}
              onChange={(e) => handleField('motherName', e.target.value)}
              placeholder="Requested for Passport & Parivar records"
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Nationality</span>
            <input
              type="text"
              value={draft.nationality}
              onChange={(e) => handleField('nationality', e.target.value)}
              placeholder="Indian"
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Preferred Language</span>
            <select
              value={draft.preferredLanguage}
              onChange={(e) => handleField('preferredLanguage', e.target.value as PreferredLanguage)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Punjabi">Punjabi</option>
            </select>
          </label>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-md bg-light-surface-container p-3 font-body text-[12px] text-grey">
          <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Why optional family details? Passport, PAN Form 49A, and Caste certificates check parent particulars for
            family lineage and booklet printing. Providing them lets SevaPath pre-check completeness early.
          </span>
        </div>
      </section>

      {/* Section B: Residential Information */}
      <section className="rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-sm">
        <div className="border-b border-light-outline-variant pb-4 mb-5">
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
            SECTION B · RESIDENTIAL INFORMATION
          </span>
          <h2 className="font-title text-[18px] font-semibold text-navy mt-1">
            Jurisdiction, Address Type &amp; PIN Code
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">State / Union Territory</span>
            <select
              value={draft.state}
              onChange={(e) => handleField('state', e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              {INDIAN_REGIONS.map((r) => (
                <option key={r.name} value={r.name}>
                  {r.name} {r.verified ? '(Verified Demo)' : r.supportedForServices ? '(Supported)' : '(Coming Soon)'}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">District</span>
            {isStateSupported && districts.length > 0 ? (
              <select
                value={draft.district}
                onChange={(e) => handleField('district', e.target.value)}
                className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              >
                {districts.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            ) : (
              <div className="rounded border border-warning/40 bg-light-warning-container/60 px-3.5 py-2.5 font-body text-[13px] text-light-on-warning-container">
                {COVERAGE_COMING_SOON_MESSAGE}
              </div>
            )}
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">City / Village</span>
            <input
              type="text"
              value={draft.cityVillage}
              onChange={(e) => handleField('cityVillage', e.target.value)}
              placeholder="e.g., Sanjauli, Shimla"
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Tehsil / Subdivision</span>
            <input
              type="text"
              value={draft.tehsil}
              onChange={(e) => handleField('tehsil', e.target.value)}
              placeholder="e.g., Shimla Urban"
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">PIN Code (6 digits)</span>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={draft.pinCode}
              onChange={(e) => handleField('pinCode', e.target.value.replace(/[^\d]/g, '').slice(0, 6))}
              placeholder="e.g., 171006"
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-mono text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Address Type</span>
            <div className="grid grid-cols-2 gap-2">
              {(['Permanent', 'Current'] as AddressType[]).map((addrType) => (
                <button
                  key={addrType}
                  type="button"
                  onClick={() => handleField('addressType', addrType)}
                  className={`rounded border px-3 py-2.5 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                    draft.addressType === addrType
                      ? 'border-primary bg-light-surface-tint text-primary'
                      : 'border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
                  }`}
                >
                  {addrType}
                </button>
              ))}
            </div>
          </div>

          <label className="sm:col-span-2 flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container p-3.5 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.samePermanentAndCurrentAddress}
              onChange={(e) => handleField('samePermanentAndCurrentAddress', e.target.checked)}
              className="h-4 w-4 accent-primary"
            />
            <span className="font-body text-[13px] text-navy">
              Current residential address and permanent address are the same
            </span>
          </label>
        </div>
      </section>

      {/* Section C: Additional Information */}
      <section className="rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-sm">
        <div className="border-b border-light-outline-variant pb-4 mb-5">
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
            SECTION C · ADDITIONAL INFORMATION
          </span>
          <h2 className="font-title text-[18px] font-semibold text-navy mt-1">
            Occupation, Education &amp; Applicant Role
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Occupation</span>
            <select
              value={draft.occupation}
              onChange={(e) => handleField('occupation', e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="">Select occupation</option>
              <option value="Student">Student</option>
              <option value="Private Employee">Private Employee</option>
              <option value="Government Employee">Government Employee</option>
              <option value="Self-Employed">Self-Employed / Business</option>
              <option value="Agriculture / Farmer">Agriculture / Farmer</option>
              <option value="Homemaker">Homemaker</option>
              <option value="Retired / Pensioner">Retired / Pensioner</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Education Level (Optional)</span>
            <select
              value={draft.educationLevel}
              onChange={(e) => handleField('educationLevel', e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="">Prefer not to specify</option>
              <option value="Below Class 10th">Below Class 10th</option>
              <option value="Class 10th Pass">Class 10th Pass</option>
              <option value="Class 12th / Diploma">Class 12th / Diploma</option>
              <option value="Graduate">Graduate</option>
              <option value="Postgraduate">Postgraduate</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Primary Income Source (Optional)</span>
            <select
              value={draft.incomeSource}
              onChange={(e) => handleField('incomeSource', e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="">Select if applicable</option>
              <option value="Salary">Salary</option>
              <option value="Agriculture">Agriculture / Horticulture</option>
              <option value="Business / Self-Employed">Business / Self-Employed</option>
              <option value="Pension / Other">Pension / Other Known Sources</option>
              <option value="Family / Scholarship">Family Supported / Student</option>
            </select>
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[13px] font-semibold text-navy">Applying For</span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'self', label: 'Myself' },
                  { id: 'other', label: 'Someone Else' },
                ] as { id: ApplyingForType; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    handleField('applyingFor', opt.id);
                    if (opt.id === 'self') {
                      handleField('relationshipWithBeneficiary', 'Self');
                    }
                  }}
                  className={`rounded border px-3 py-2.5 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                    draft.applyingFor === opt.id
                      ? 'border-primary bg-light-surface-tint text-primary'
                      : 'border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {draft.applyingFor === 'other' && (
            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-[13px] font-semibold text-navy">
                Relationship with Beneficiary <span className="text-error">*</span>
              </span>
              <input
                type="text"
                value={draft.relationshipWithBeneficiary}
                onChange={(e) => handleField('relationshipWithBeneficiary', e.target.value)}
                placeholder="e.g., Parent applying for Minor Child, Son / Daughter, Spouse"
                className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-[14px] text-navy focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
          )}
        </div>
      </section>

      {/* Save Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {savedBanner ? (
          <div className="inline-flex items-center gap-2 rounded-full bg-light-success-container px-4 py-2 font-label text-[13px] font-semibold text-light-on-success-container">
            <Check className="h-4 w-4 text-success" aria-hidden="true" />
            <span>Profile saved in your local browser workspace</span>
          </div>
        ) : (
          <span className="font-body text-[13px] text-grey">
            Last updated: {profile.updatedAt}
          </span>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 cursor-pointer"
        >
          <Save className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>Save &amp; Review Profile</span>
        </button>
      </div>
    </form>
  );
}
