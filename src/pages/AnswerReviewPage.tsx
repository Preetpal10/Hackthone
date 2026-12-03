import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { getServiceMetadataForLocation, SERVICES } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';
import { calculateAgeFromDob } from '../services/profileService';

export function AnswerReviewPage() {
  const {
    profile,
    selectedState,
    selectedDistrict,
    selectedService,
    answers,
    conditionalAnswers,
    mistakeFinderReport,
    setQuestionIndex,
    generatePersonalizedPath,
    navigate,
  } = useSevaPath();

  const service = SERVICES[selectedService];
  const isSupported = isSupportedServiceState(selectedState);
  const locMeta = getServiceMetadataForLocation(
    selectedService,
    selectedState,
    selectedDistrict,
    answers,
    conditionalAnswers
  );

  const calculatedAge = calculateAgeFromDob(profile.dateOfBirth);
  const issueCount =
    mistakeFinderReport.criticalIssues.length +
    mistakeFinderReport.possibleErrors.length +
    mistakeFinderReport.missingDocuments.length;

  const editQuestion = (idx: number) => {
    setQuestionIndex(idx);
    navigate('questionnaire');
  };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[860px] px-6 flex flex-col gap-6">
        <header>
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
            ANSWER REVIEW
          </span>
          <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.5px] font-bold text-navy mt-1">
            Review Your Information Before Continuing
          </h1>
          <p className="font-body text-[14px] leading-[22px] text-grey mt-1">
            Check each section below. You can edit any detail before checking documents or generating your roadmap.
          </p>
        </header>

        {/* 1. Personal Information */}
        <section className="sp-card p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-light-outline-variant mb-4">
            <h2 className="font-title text-[16px] font-semibold text-navy">1. Personal Information</h2>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Edit
            </button>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">Full Name</dt>
              <dd className="font-body text-[14px] font-medium text-navy mt-0.5">
                {profile.fullName || 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">Date of Birth &amp; Age</dt>
              <dd className="font-mono text-[13px] font-medium text-navy mt-0.5 tabular-nums">
                {profile.dateOfBirth ? `${profile.dateOfBirth} (${calculatedAge ?? '—'} yrs)` : 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">Occupation / Applicant</dt>
              <dd className="font-body text-[14px] font-medium text-navy mt-0.5">
                {profile.occupation || 'Not set'} · {profile.applyingFor === 'self' ? 'Self' : profile.relationshipWithBeneficiary || 'Other'}
              </dd>
            </div>
          </dl>
        </section>

        {/* 2. Residential Information */}
        <section className="sp-card p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-light-outline-variant mb-4">
            <h2 className="font-title text-[16px] font-semibold text-navy">2. Residential Information</h2>
            <button
              type="button"
              onClick={() => navigate('district')}
              className="font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Edit
            </button>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">Applying State &amp; District</dt>
              <dd className="font-body text-[14px] font-medium text-navy mt-0.5">
                {isSupported ? `${selectedDistrict}, ${selectedState}` : `${selectedState} (Coverage Coming Soon)`}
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
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">PIN Code &amp; Address Type</dt>
              <dd className="font-mono text-[13px] font-medium text-navy mt-0.5 tabular-nums">
                {profile.pinCode || '------'} · {profile.addressType}
              </dd>
            </div>
          </dl>
        </section>

        {/* 3. Service Details */}
        <section className="sp-card p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-light-outline-variant mb-4">
            <h2 className="font-title text-[16px] font-semibold text-navy">3. Service Details</h2>
            <button
              type="button"
              onClick={() => navigate('service')}
              className="font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Edit
            </button>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">Selected Service</dt>
              <dd className="font-body text-[14px] font-semibold text-navy mt-0.5">{service.name}</dd>
            </div>
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">Issuing Authority</dt>
              <dd className="font-body text-[14px] text-navy mt-0.5">{locMeta.auth}</dd>
            </div>
            <div>
              <dt className="font-label text-[11px] font-semibold uppercase text-grey">Mode &amp; Portal</dt>
              <dd className="font-body text-[14px] text-navy mt-0.5">
                {service.applicationType} · {locMeta.portal}
              </dd>
            </div>
          </dl>
        </section>

        {/* 4. Additional Answers */}
        <section className="sp-card p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-light-outline-variant mb-4">
            <h2 className="font-title text-[16px] font-semibold text-navy">4. Additional Answers</h2>
            <button
              type="button"
              onClick={() => editQuestion(0)}
              className="font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Edit All
            </button>
          </div>
          <div className="divide-y divide-light-outline-variant">
            {service.questions.map((q, idx) => {
              const chosenId = answers[q.id] || q.options[0].id;
              const chosenOpt = q.options.find((o) => o.id === chosenId) || q.options[0];
              let condOptId = '';
              let summaryLabel = chosenOpt.label;
              if (chosenOpt.conditional) {
                condOptId = conditionalAnswers[chosenOpt.conditional.id] || chosenOpt.conditional.options[0].id;
                const condOpt =
                  chosenOpt.conditional.options.find((c) => c.id === condOptId) || chosenOpt.conditional.options[0];
                summaryLabel = `${chosenOpt.label} (${condOpt.label.replace(' (Recommended)', '')})`;
              }

              const isFlagged =
                chosenId === 'not_available' ||
                condOptId === 'no_or_expired_ll' ||
                condOptId === 'has_existing' ||
                condOptId === 'needs_income' ||
                condOptId === 'not_available';

              return (
                <div key={q.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-body text-[13px] text-grey">{q.title}</p>
                      {isFlagged && (
                        <span className="rounded-md bg-light-warning-container px-2 py-0.5 font-label text-[11px] font-semibold text-light-on-warning-container">
                          Attention needed
                        </span>
                      )}
                    </div>
                    <p className="font-title text-[15px] font-semibold text-navy mt-0.5">{summaryLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => editQuestion(idx)}
                    className="font-label text-[13px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Health Check Preview Strip */}
        <div className="sp-card p-5 border-warning/40 bg-light-warning-container/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-light-on-warning-container shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-title text-[15px] font-semibold text-navy tabular-nums">
                Early Mistake Finder: {issueCount} {issueCount === 1 ? 'item' : 'items'} to review
              </p>
              <p className="font-body text-[13px] text-grey">
                Inspect name consistency, missing proofs, and rule conditions before continuing.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('mistake-finder')}
            className="sp-btn-secondary text-[13px] px-4 py-2 shrink-0"
          >
            <span>Run Early Mistake Finder</span>
          </button>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => editQuestion(service.questions.length - 1)}
            className="sp-btn-secondary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('documents')}
              className="sp-btn-soft"
            >
              <span>Check My Documents</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={generatePersonalizedPath}
              className="sp-btn-primary px-6"
            >
              <span>Continue to Results</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
