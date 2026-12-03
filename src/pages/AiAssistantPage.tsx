import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileCheck2,
  HelpCircle,
  Loader2,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { getKnowledgeBaseSnapshotForLocation } from '../data/knowledgeBase';
import { INDIAN_REGIONS, SERVICES } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';
import { AiApiError, askAiCitizenAdvisor } from '../services/ai/aiService';
import { calculateAgeFromDob, detectSensitiveIdPattern } from '../services/profileService';
import { AiCitizenAdvisorResponse, KnowledgeVerificationStatus } from '../types';

interface SuggestedPrompt {
  id: string;
  label: string;
  prompt: string;
  overrideState?: string;
}

const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    id: 'scholarship-income',
    label: 'Scholarship Income Certificate',
    prompt:
      'I am a college student applying for a scholarship and need an Income Certificate in my district. What documents and steps apply?',
  },
  {
    id: 'caste-certificate',
    label: 'Caste Certificate (SC / ST / OBC)',
    prompt:
      'I need to apply for a Caste Certificate for higher education admission. What eligibility rules and documents apply for SC, ST, vs OBC?',
  },
  {
    id: 'driving-licence',
    label: 'Driving Licence',
    prompt:
      'I am 19 years old and want to apply for a Driving Licence for a motorcycle and light car. Should I start with a Learner Licence first?',
  },
  {
    id: 'unrelated',
    label: 'Unrelated Question Test',
    prompt: 'What is the weather tomorrow and can you solve a quadratic equation for my math homework?',
  },
  {
    id: 'unverified-state',
    label: 'Unverified State (Maharashtra)',
    prompt:
      'I live in Maharashtra and want to apply for an Income Certificate. What are the verified portal rules and fees?',
    overrideState: 'Maharashtra',
  },
];

function getVerificationBadgeClass(status: KnowledgeVerificationStatus): string {
  switch (status) {
    case 'Verified':
      return 'bg-light-success-container text-light-on-success-container';
    case 'Pending Verification':
      return 'bg-light-warning-container text-light-on-warning-container';
    case 'Potentially Outdated':
      return 'bg-light-warning-container text-light-on-warning-container';
    case 'Unavailable':
    default:
      return 'bg-light-error-container text-light-on-error-container';
  }
}

export function AiAssistantPage() {
  const {
    profile,
    selectedState,
    selectedDistrict,
    setSelectedState,
    startServiceFromCatalog,
    navigate,
  } = useSevaPath();

  const activeState = selectedState || profile.state || 'Himachal Pradesh';
  const activeDistrict = selectedDistrict || profile.district || '';
  const isStateSupported = isSupportedServiceState(activeState);

  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AiCitizenAdvisorResponse | null>(null);

  const kbSnapshot = getKnowledgeBaseSnapshotForLocation(activeState, activeDistrict);

  const submitQuestion = async (promptText: string, stateOverride?: string) => {
    const trimmed = promptText.trim();
    if (trimmed.length < 3) {
      setErrorMsg('Please describe your situation or question in a few words before submitting.');
      return;
    }

    const piiWarning = detectSensitiveIdPattern(trimmed);
    if (piiWarning) {
      setErrorMsg(piiWarning);
      return;
    }

    const targetState = stateOverride || activeState;
    if (stateOverride && stateOverride !== activeState) {
      setSelectedState(stateOverride);
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await askAiCitizenAdvisor({
        question: trimmed,
        stateName: targetState,
        districtName: targetState === activeState ? activeDistrict : '',
        preferredLanguage: profile.preferredLanguage || 'English',
        profileContext: {
          occupation: profile.occupation,
          educationLevel: profile.educationLevel,
          incomeSource: profile.incomeSource,
          applyingFor: profile.applyingFor,
          ageYears: calculateAgeFromDob(profile.dateOfBirth),
        },
      });
      setResult(response);
    } catch (err) {
      setResult(null);
      if (err instanceof AiApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Unable to reach the SEVAPATH AI Citizen Advisor service. Please verify the server connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(question);
  };

  const handleSuggestedClick = (item: SuggestedPrompt) => {
    setQuestion(item.prompt);
    void submitQuestion(item.prompt, item.overrideState);
  };

  const handleOpenService = (target: 'service' | 'questionnaire') => {
    if (!result?.recommendedServiceId) return;
    startServiceFromCatalog(result.recommendedServiceId, target);
  };

  return (
    <main className="flex-1 bg-light-surface-container/45 py-10">
      <div className="mx-auto max-w-[1000px] px-6 flex flex-col gap-6">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('my-applications')}
            className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-grey hover:text-navy cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Citizen Dashboard</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('mistake-finder')}
              className="sp-btn-secondary px-3.5 py-2 text-[12px]"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
              <span>AI Early Warning Check</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="sp-btn-secondary px-3.5 py-2 text-[12px]"
            >
              <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>Explore All Services</span>
            </button>
          </div>
        </div>

        {/* Welcome & Context Header */}
        <section className="sp-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI Citizen Advisor</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-success-container px-3 py-1 font-label text-[11px] font-semibold text-light-on-success-container">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grounded in Verified SEVAPATH Knowledge Base</span>
            </span>
          </div>

          <h1 className="font-headline text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-bold text-navy">
            Ask SEVAPATH AI Citizen Advisor
          </h1>
          <p className="font-body text-[15px] leading-[24px] text-grey mt-2 max-w-3xl">
            Describe your situation or requirement in plain language. The advisor checks your active State &amp; District
            context against SEVAPATH’s verified government requirements knowledge base, recommends the right service,
            lists required documents, and guides you into the exact SEVAPATH workflow.
          </p>

          {/* Active Jurisdiction & Knowledge Coverage Strip */}
          <div className="mt-5 rounded-xl border border-light-outline-variant bg-light-surface-container p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-light-surface text-primary border border-light-outline-variant">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  Active Citizen Jurisdiction
                </p>
                <p className="font-title text-[15px] font-semibold text-navy">
                  {isStateSupported && activeDistrict ? `${activeDistrict}, ${activeState}` : activeState}
                </p>
                <p className="font-body text-[12px] text-grey mt-0.5">
                  {isStateSupported
                    ? 'State revenue & transport workflows verified for this region.'
                    : 'Coverage Coming Soon – State-specific revenue rules are unverified; Central PAN/Passport rules remain available.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 min-w-0 w-full md:w-auto">
              <label className="sr-only" htmlFor="advisor-state-select">
                Change active state for AI advice
              </label>
              <select
                id="advisor-state-select"
                value={activeState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full sm:w-auto max-w-full min-w-0 rounded-lg border border-light-outline bg-light-surface px-3 py-2 font-label text-[12px] font-semibold text-navy"
              >
                {INDIAN_REGIONS.map((region) => (
                  <option key={region.code} value={region.name}>
                    {region.name} {region.supportedForServices ? '(Supported)' : '(Unverified State)'}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => navigate('state')}
                className="sp-btn-secondary px-3 py-2 text-[12px]"
              >
                Select District
              </button>
            </div>
          </div>

          {/* Question Form */}
          <form onSubmit={handleFormSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label
                htmlFor="advisor-problem-input"
                className="block font-title text-[15px] font-semibold text-navy mb-2"
              >
                Describe your goal or problem
              </label>
              <textarea
                id="advisor-problem-input"
                rows={4}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Example: I am applying for a college scholarship and need an Income Certificate in Shimla, or I turned 18 and want a Driving Licence..."
                className="w-full rounded-xl border border-light-outline bg-light-surface px-4 py-3 font-body text-[14px] leading-[22px] text-navy placeholder:text-grey/70 focus:border-primary focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-grey">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  <span>Privacy-first: Never enter Aadhaar, PAN, Passport, or bank account numbers.</span>
                </span>
                <span className="font-mono tabular-nums">{question.length}/1500</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="sp-btn-primary px-5 py-2.5 text-[14px] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Analyzing Situation...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Ask AI Citizen Advisor</span>
                  </>
                )}
              </button>

              {question && (
                <button
                  type="button"
                  onClick={() => {
                    setQuestion('');
                    setErrorMsg(null);
                  }}
                  className="sp-btn-secondary px-4 py-2.5 text-[13px]"
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          {/* Suggested Questions */}
          <div className="mt-6 pt-5 border-t border-light-outline-variant">
            <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey mb-2.5">
              Try a Suggested Citizen Question
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_PROMPTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={loading}
                  onClick={() => handleSuggestedClick(item)}
                  className="rounded-lg border border-light-outline bg-light-surface-container px-3 py-1.5 font-label text-[12px] font-semibold text-navy hover:border-primary hover:bg-light-surface-tint hover:text-primary transition-colors cursor-pointer disabled:opacity-50"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <section
            aria-live="polite"
            className="sp-card p-6 flex items-center gap-4 border-primary/30 bg-light-surface-tint/50"
          >
            <Loader2 className="h-6 w-6 text-primary animate-spin shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-title text-[16px] font-semibold text-navy">
                Reviewing Verified SEVAPATH Requirements...
              </h2>
              <p className="font-body text-[13px] text-grey mt-0.5">
                Matching your situation against {activeState} rules and official service documentation.
              </p>
            </div>
          </section>
        )}

        {/* Honest Error Alert */}
        {errorMsg && !loading && (
          <section
            role="alert"
            className="sp-card p-6 border-error/40 bg-light-error-container/35 flex items-start gap-3.5"
          >
            <AlertCircle className="h-5 w-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1">
              <h2 className="font-title text-[16px] font-semibold text-light-on-error-container">
                AI Citizen Advisor Request Could Not Complete
              </h2>
              <p className="font-body text-[14px] text-navy mt-1">{errorMsg}</p>
              <p className="font-body text-[12px] text-grey mt-2">
                You can still browse verified requirements directly across all 5 services below without waiting for AI.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => navigate('explore')}
                  className="sp-btn-secondary px-3.5 py-2 text-[12px]"
                >
                  Browse Verified Services
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Structured AI Citizen Advisor Recommendation */}
        {result && !loading && (
          <section aria-label="AI Citizen Advisor Recommendation" className="flex flex-col gap-5">
            {/* Top Summary & CTA Card */}
            <div className="sp-card p-6 sm:p-7 border-primary/30">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                    AI CITIZEN ADVISOR GUIDANCE
                  </span>
                  <span
                    className={`rounded-md px-2.5 py-0.5 font-label text-[11px] font-semibold ${getVerificationBadgeClass(
                      result.verificationStatus
                    )}`}
                  >
                    Knowledge Status: {result.verificationStatus}
                  </span>
                  <span className="font-mono text-[11px] text-grey">
                    Verified {result.lastVerifiedDate}
                  </span>
                </div>

                {result.recommendedServiceId && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenService('service')}
                      className="sp-btn-primary px-4 py-2 text-[13px]"
                    >
                      <span>Open {SERVICES[result.recommendedServiceId].name} in SEVAPATH</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenService('questionnaire')}
                      className="sp-btn-secondary px-3.5 py-2 text-[13px]"
                    >
                      Start Questionnaire
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="rounded-lg border border-light-outline-variant bg-light-surface-container p-4">
                  <h2 className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                    Understanding Your Situation
                  </h2>
                  <p className="font-body text-[14px] leading-[22px] text-navy mt-1.5">
                    {result.understandingYourSituation}
                  </p>
                </div>

                <div className="rounded-lg border border-light-outline-variant bg-light-surface-tint/60 p-4">
                  <h2 className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Recommended Service
                  </h2>
                  <p className="font-title text-[18px] font-bold text-navy mt-1">
                    {result.recommendedService}
                  </p>
                  <p className="font-body text-[13px] leading-[20px] text-grey mt-1">
                    {result.whyThisService}
                  </p>
                </div>
              </div>

              {result.uncertaintyNote && (
                <div className="mt-4 rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 flex items-start gap-2.5">
                  <HelpCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="font-body text-[13px] text-navy">
                    <strong className="font-semibold">Coverage &amp; Verification Note: </strong>
                    {result.uncertaintyNote}
                  </p>
                </div>
              )}
            </div>

            {/* Detailed Sections: Eligibility, Documents, Action Plan */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="sp-card p-5">
                <h2 className="font-title text-[16px] font-semibold text-navy mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                  <span>Eligibility Information</span>
                </h2>
                {result.eligibilityInformation.length > 0 ? (
                  <ul className="flex flex-col gap-2 font-body text-[13px] leading-[20px] text-navy">
                    {result.eligibilityInformation.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-body text-[13px] text-grey">
                    No government-service eligibility rules apply for this query.
                  </p>
                )}
              </div>

              <div className="sp-card p-5">
                <h2 className="font-title text-[16px] font-semibold text-navy mb-3 flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Required Documents</span>
                </h2>
                {result.requiredDocuments.length > 0 ? (
                  <ul className="flex flex-col gap-2 font-body text-[13px] leading-[20px] text-navy">
                    {result.requiredDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary font-bold">•</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-body text-[13px] text-grey">
                    No documents listed for this query.
                  </p>
                )}
              </div>

              <div className="sp-card p-5">
                <h2 className="font-title text-[16px] font-semibold text-navy mb-3 flex items-center gap-2">
                  <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Recommended Action Plan</span>
                </h2>
                {result.recommendedActionPlan.length > 0 ? (
                  <ol className="flex flex-col gap-2 font-body text-[13px] leading-[20px] text-navy">
                    {result.recommendedActionPlan.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[11px] font-bold text-primary mt-0.5">
                          {idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="font-body text-[13px] text-grey">
                    Explore SEVAPATH services when preparing a government application.
                  </p>
                )}
              </div>
            </div>

            {/* Official Sources & Next Step */}
            <div className="sp-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex-1">
                <h2 className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  Official Sources
                </h2>
                {result.officialSources.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {result.officialSources.map((src) => (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-light-outline bg-light-surface-container px-3 py-1.5 font-label text-[13px] font-semibold text-primary hover:underline"
                      >
                        <span>{src.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-[13px] text-grey mt-1">
                    No verified state portal URL mapped for this query/state in SEVAPATH yet. Confirm with the official state portal directly.
                  </p>
                )}

                <div className="mt-4 pt-3 border-t border-light-outline-variant">
                  <h2 className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Next Step
                  </h2>
                  <p className="font-body text-[14px] text-navy mt-1">{result.nextStep}</p>
                </div>
              </div>

              {result.recommendedServiceId && (
                <button
                  type="button"
                  onClick={() => handleOpenService('service')}
                  className="sp-btn-primary px-5 py-3 text-[14px] shrink-0"
                >
                  <span>Open Service in SEVAPATH</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Advisory Disclaimer */}
            <div className="rounded-xl border border-light-outline-variant bg-light-surface px-5 py-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-body text-[13px] leading-[20px] text-grey">{result.disclaimer}</p>
            </div>
          </section>
        )}

        {/* Shared Knowledge Base Reference Snapshot (Always Visible) */}
        <section className="sp-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-title text-[16px] font-semibold text-navy">
                Shared Knowledge Base Status for {activeState}
              </h2>
              <p className="font-body text-[12px] text-grey mt-0.5">
                AI Citizen Advisor and AI Early Warning both ground every answer in these verified entries.
              </p>
            </div>
            <span className="font-mono text-[11px] text-grey">
              Last Verified: {kbSnapshot[0]?.lastVerifiedDate}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {kbSnapshot.map((entry) => (
              <div
                key={entry.id}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container/60 p-3.5 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-[14px] font-semibold text-navy">
                      {entry.serviceName}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-label text-[10px] font-semibold ${getVerificationBadgeClass(
                        entry.verificationStatus
                      )}`}
                    >
                      {entry.verificationStatus}
                    </span>
                  </div>
                  <p className="font-body text-[12px] text-grey mt-1 line-clamp-2">
                    {entry.verificationNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startServiceFromCatalog(entry.serviceId, 'service')}
                  className="self-start font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
                >
                  Open {entry.serviceName} →
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
