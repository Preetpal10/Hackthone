import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Globe,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import {
  getServiceMetadataForLocation,
  SERVICE_LIST,
  SERVICES,
  UNVERIFIED_CONFIRM_NOTE,
} from '../data/sevapathData';
import { isSupportedServiceState, STATE_SERVICE_RULES, SupportedStateName } from '../data/stateRulesData';
import { ServiceId } from '../types';

function getEligibilityAudience(serviceId: ServiceId): string[] {
  switch (serviceId) {
    case 'income':
      return [
        'Residents applying for official annual family income verification within their district jurisdiction.',
        'Citizens applying for education fee concessions, welfare subsidies, or EWS eligibility verification.',
        'Parents or guardians applying on behalf of a student or minor dependent.',
      ];
    case 'caste':
      return [
        'Citizens belonging to notified Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Class (OBC) communities.',
        'Applicants holding permanent residential continuity in the applying State/UT.',
        'OBC Non-Creamy Layer applicants who also need verified annual family income proof.',
      ];
    case 'pan':
      return [
        'Adult Indian citizens (18+) who do not already hold a PAN (Fresh PAN or Aadhaar OTP Instant e-PAN).',
        'Existing PAN holders requiring name, date of birth, or detail corrections, or reprint of a lost/damaged card.',
        'Minors (under 18) applying through a Representative Assessee (parent/guardian KYC).',
      ];
    case 'dl':
      return [
        'Ages 16–17: eligible for gearless two-wheelers (<=50cc) only, with written parent/guardian consent.',
        'Ages 18+: eligible for geared two-wheelers and Light Motor Vehicles (LMV).',
        'Ages 20+: eligible for transport/commercial categories (Form 1A medical rules apply at 40+ or transport).',
      ];
    case 'passport':
      return [
        'Adult and minor Indian citizens applying for a Fresh Passport or Re-issue under Normal or Tatkaal schemes.',
        'Applicants with Class 10th pass or eligible criteria qualify for Non-ECR (ECNR) status.',
        'Minors require Annexure D consent declaration and parent identity/passport details.',
      ];
  }
}

export function ServiceDetailsPage() {
  const {
    selectedState,
    selectedDistrict,
    selectedService,
    answers,
    conditionalAnswers,
    selectService,
    setQuestionIndex,
    navigate,
  } = useSevaPath();

  const currentService = SERVICES[selectedService];
  const isSupportedState = isSupportedServiceState(selectedState);
  const stateRule = isSupportedState ? STATE_SERVICE_RULES[selectedState as SupportedStateName] : undefined;
  const locMeta = getServiceMetadataForLocation(
    selectedService,
    selectedState,
    selectedDistrict,
    answers,
    conditionalAnswers
  );

  const displayRequirements: string[] = (() => {
    if (selectedState === 'Himachal Pradesh' || !stateRule) {
      return currentService.requirements;
    }
    if (selectedService === 'income') {
      return [
        `Submit via ${stateRule.portalName} (${stateRule.issuingAuthority}) for ${selectedDistrict}, ${selectedState}.`,
        stateRule.incomeRuleSummary,
        'Residence proof in the applying district + Applicant identity proof & recent photograph.',
        'Self-declaration / affidavit stating annual family income from all known sources.',
      ];
    }
    if (selectedService === 'caste') {
      return [
        `Submit via ${stateRule.portalName} (${stateRule.issuingAuthority}) for ${selectedDistrict}, ${selectedState}.`,
        stateRule.casteRuleSummary,
        'Permanent residence continuity proof in the applying state + Applicant photo ID.',
        'SC / ST / OBC category supporting lineage or community evidence; OBC Non-Creamy Layer adds family income proof.',
      ];
    }
    if (selectedService === 'dl') {
      return [stateRule.dlNote, ...currentService.requirements.slice(1)];
    }
    return currentService.requirements;
  })();

  const eligibilityPoints = getEligibilityAudience(selectedService);

  const handleStartApplication = () => {
    setQuestionIndex(0);
    navigate('questionnaire');
  };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Service Switcher & Context Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('explore')}
            className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-body text-[13px] text-grey">
              Location: <strong className="text-navy">{isSupportedState ? `${selectedDistrict}, ${selectedState}` : selectedState}</strong>
            </span>
            <button
              type="button"
              onClick={() => navigate('state')}
              className="rounded-lg border border-light-outline bg-light-surface px-3 py-1 font-label text-[12px] font-semibold text-primary hover:bg-light-surface-tint cursor-pointer"
            >
              Change
            </button>
          </div>
        </div>

        {/* Service Tabs */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Switch service details">
          {SERVICE_LIST.map((svc) => {
            const active = svc.id === selectedService;
            return (
              <button
                key={svc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectService(svc.id)}
                className={`rounded-lg px-4 py-2 font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-navy text-white'
                    : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
                }`}
              >
                {svc.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 6 Structured Service Overview Sections */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* 1. About This Service */}
            <section className="sp-card p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="rounded-md bg-light-primary-container px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-primary-container">
                  {currentService.category === 'state' ? 'State & District Service' : 'Central Government Service'}
                </span>
                <span
                  className={`rounded-md px-2.5 py-1 font-label text-[11px] font-semibold ${
                    locMeta.verificationStatus === 'Officially verified'
                      ? 'bg-light-success-container text-light-on-success-container'
                      : 'bg-light-warning-container text-light-on-warning-container'
                  }`}
                >
                  {locMeta.verificationStatus}
                </span>
              </div>

              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                1. ABOUT THIS SERVICE
              </span>
              <h1 className="font-headline text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy mt-1 mb-3">
                {currentService.name} — {selectedState}
              </h1>
              <p className="font-body text-[15px] leading-[24px] text-grey max-w-prose">
                {currentService.detailDesc}
              </p>

              {!isSupportedState && currentService.category === 'state' && (
                <div className="mt-5 flex items-start gap-3 rounded-lg border border-warning/40 bg-light-warning-container p-4 text-light-on-warning-container">
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="font-body text-[13px] leading-[20px]">
                    <p className="font-semibold">{locMeta.verificationNote}</p>
                    <p className="mt-0.5">{UNVERIFIED_CONFIRM_NOTE}</p>
                  </div>
                </div>
              )}
            </section>

            {/* 2. Who May Apply */}
            <section className="sp-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  2. WHO MAY APPLY
                </span>
              </div>
              <ul className="flex flex-col gap-2.5 font-body text-[14px] leading-[22px] text-navy">
                {eligibilityPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-1" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Application Type */}
            <section className="sp-card p-6">
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey block mb-3">
                3. APPLICATION TYPE &amp; PROCESSING
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg bg-light-surface-container p-4">
                <div>
                  <span className="font-label text-[11px] font-semibold uppercase text-grey">Mode</span>
                  <p className="font-title text-[15px] font-semibold text-navy mt-0.5">
                    {currentService.applicationType}
                  </p>
                </div>
                <div>
                  <span className="font-label text-[11px] font-semibold uppercase text-grey">Issuing Authority</span>
                  <p className="font-title text-[15px] font-semibold text-navy mt-0.5">{locMeta.auth}</p>
                </div>
                <div>
                  <span className="font-label text-[11px] font-semibold uppercase text-grey">Timeline Status</span>
                  <p className="font-title text-[15px] font-semibold text-navy mt-0.5">{locMeta.timeline}</p>
                </div>
              </div>
            </section>

            {/* 4. Documents Overview */}
            <section className="sp-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <FileCheck2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  4. DOCUMENTS OVERVIEW
                </span>
              </div>
              {!isSupportedState && currentService.category === 'state' ? (
                <p className="font-body text-[14px] leading-[22px] text-grey">{UNVERIFIED_CONFIRM_NOTE}</p>
              ) : (
                <ul className="flex flex-col gap-3 font-body text-[14px] leading-[22px] text-grey">
                  {displayRequirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-[18px] w-[18px] text-success mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="text-navy">{req}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* 5. Important Conditions */}
            <section className="sp-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="h-4 w-4 text-warning" aria-hidden="true" />
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  5. IMPORTANT CONDITIONS
                </span>
              </div>
              <div className="flex flex-col gap-2.5 font-body text-[13px] leading-[20px] text-grey">
                <p>
                  <strong className="text-navy">Fee Transparency ({locMeta.fee}):</strong> {locMeta.feeBreakdown}
                </p>
                <p>{locMeta.serviceCentreNote}</p>
                <p className="rounded-lg bg-light-surface-container p-3 text-navy">
                  SevaPath provides preparation guidance only. Official submission and payment must happen directly on
                  the authorized government portal.
                </p>
              </div>
            </section>

            {/* 6. Official Information Source */}
            <section className="sp-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  6. OFFICIAL INFORMATION SOURCE
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-title text-[15px] font-semibold text-navy">{locMeta.portalOffice}</p>
                  <p className="font-body text-[12px] text-grey mt-0.5">
                    Status: {locMeta.verificationStatus} · Verified {locMeta.lastVerifiedDate}
                  </p>
                </div>
                {locMeta.officialPortalUrl && (
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={locMeta.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sp-btn-soft text-[13px] py-2 px-3.5"
                    >
                      <span>{locMeta.officialPortalLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {locMeta.secondaryPortalUrl && locMeta.secondaryPortalLabel && (
                      <a
                        href={locMeta.secondaryPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline"
                      >
                        <span>{locMeta.secondaryPortalLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Sticky Action Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 sp-card p-6 flex flex-col gap-4">
            <div>
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                START PREPARATION
              </span>
              <h2 className="font-headline text-[21px] leading-[28px] font-semibold text-navy mt-1">
                Ready to begin?
              </h2>
              <p className="font-body text-[13px] leading-[20px] text-grey mt-1">
                Answer {currentService.questions.length} service-specific questions (auto-filled from your Profile where
                available) to build your custom checklist.
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartApplication}
              className="w-full sp-btn-primary py-3 text-[14px]"
            >
              <span>Start Application</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('mistake-finder')}
              className="w-full sp-btn-soft py-2.5 text-[13px]"
            >
              <span>Check Possible Mistakes</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('district')}
              className="w-full sp-btn-secondary py-2.5 text-[13px]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Select District ({selectedDistrict})</span>
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
