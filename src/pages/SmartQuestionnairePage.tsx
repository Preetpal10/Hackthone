import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { INDIAN_REGIONS, SERVICES } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';
import { buildDynamicQuestionsForService } from '../services/questionnaireService';

export function SmartQuestionnairePage() {
  const {
    profile,
    documents,
    selectedState,
    selectedDistrict,
    selectedService,
    questionIndex,
    setQuestionIndex,
    answers,
    conditionalAnswers,
    setAnswer,
    setConditionalAnswer,
    saveDraftAndGoDashboard,
    navigate,
  } = useSevaPath();

  const [validationMsg, setValidationMsg] = useState<string | null>(null);

  const service = SERVICES[selectedService];
  const dynamicQuestions = buildDynamicQuestionsForService(selectedService, profile, documents);
  const safeIndex = Math.min(Math.max(0, questionIndex), dynamicQuestions.length - 1);
  const currentDynamic = dynamicQuestions[safeIndex];
  const currentQuestion = currentDynamic.step;
  const regionCode = INDIAN_REGIONS.find((r) => r.name === selectedState)?.code || 'IN';
  const isSupported = isSupportedServiceState(selectedState);

  const selectedOptionId = answers[currentQuestion.id] || currentQuestion.options[0]?.id || '';
  const selectedOption =
    currentQuestion.options.find((opt) => opt.id === selectedOptionId) || currentQuestion.options[0];
  const conditional = selectedOption?.conditional;

  const progressPct = Math.round(((safeIndex + 1) / dynamicQuestions.length) * 100);

  const commitCurrentSelection = () => {
    if (!selectedOption) return false;
    if (!answers[currentQuestion.id]) {
      setAnswer(currentQuestion.id, selectedOption.id);
    }
    if (conditional && !conditionalAnswers[conditional.id] && conditional.options[0]) {
      setConditionalAnswer(conditional.id, conditional.options[0].id);
    }
    return true;
  };

  const handlePrevious = () => {
    setValidationMsg(null);
    commitCurrentSelection();
    if (safeIndex > 0) {
      setQuestionIndex(safeIndex - 1);
    } else {
      navigate('service');
    }
  };

  const handleNext = () => {
    if (!commitCurrentSelection()) {
      setValidationMsg('Please select an option before continuing.');
      return;
    }
    setValidationMsg(null);
    if (safeIndex < dynamicQuestions.length - 1) {
      setQuestionIndex(safeIndex + 1);
    } else {
      navigate('review');
    }
  };

  const handleSaveDraft = () => {
    commitCurrentSelection();
    saveDraftAndGoDashboard();
  };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[780px] px-6">
        {/* Clean Questionnaire Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              {service.name.toUpperCase()} ·{' '}
              {isSupported ? `${selectedDistrict.toUpperCase()}, ${regionCode}` : selectedState.toUpperCase()}
            </span>
            <p className="font-body text-[14px] font-medium text-navy mt-0.5 tabular-nums">
              Question {safeIndex + 1} of {dynamicQuestions.length}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSaveDraft}
            className="sp-btn-secondary px-3.5 py-2 text-[13px]"
          >
            <BookmarkCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Save &amp; Resume Later</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-light-surface-container-low mb-6 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Reused Profile Strip */}
        <div className="mb-6 sp-card px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-light-surface">
          <div className="flex items-center gap-2.5">
            <UserCheck className="h-4 w-4 text-success shrink-0" aria-hidden="true" />
            <p className="font-body text-[13px] text-grey">
              Profile applied: <strong className="text-navy">{profile.fullName || 'Guest Citizen'}</strong> ·{' '}
              {profile.state}
              {profile.occupation ? ` · ${profile.occupation}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
          >
            Edit Profile
          </button>
        </div>

        {selectedState === 'Haryana' && (selectedService === 'income' || selectedService === 'caste') && (
          <div className="mb-6 rounded-xl border border-primary/25 bg-light-surface-tint px-4 py-3 font-body text-[13px] text-navy">
            <strong>Haryana Saral Note:</strong> Haryana Income &amp; Caste workflows verify family records using
            Parivar Pehchan Patra (PPP / Family ID) on saralharyana.gov.in.
          </div>
        )}

        {/* Question Card */}
        <section className="sp-card p-6 sm:p-8">
          {currentDynamic.profileAutoFilledLabel && (
            <div className="mb-4 inline-flex flex-wrap items-center gap-1.5 rounded-md bg-light-success-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-success-container">
              <span>{currentDynamic.profileAutoFilledLabel}:</span>
              <span>{currentDynamic.profileAutoFilledValue}</span>
            </div>
          )}

          <h1 className="font-headline text-[22px] leading-[30px] sm:text-[26px] sm:leading-[34px] tracking-[-0.4px] font-bold text-navy mb-2">
            {currentQuestion.title}
          </h1>
          <p className="font-body text-[14px] leading-[22px] text-grey mb-6">{currentQuestion.helpText}</p>

          {validationMsg && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-2 rounded-lg border border-error/30 bg-light-error-container px-4 py-2.5 text-[13px] font-medium text-light-on-error-container"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validationMsg}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 mb-6" role="radiogroup" aria-label={currentQuestion.title}>
            {currentQuestion.options.map((opt) => {
              const isSelected = opt.id === selectedOption?.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setValidationMsg(null);
                    setAnswer(currentQuestion.id, opt.id);
                  }}
                  className={`flex items-center justify-between rounded-xl p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-2 border-primary bg-light-surface-tint'
                      : 'border border-light-outline-variant bg-light-surface hover:border-primary/50 hover:bg-light-surface-container/50'
                  }`}
                >
                  <span className="font-title text-[15px] font-semibold text-navy pr-3">{opt.label}</span>
                  {isSelected ? (
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="h-5 w-5 text-grey shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Conditional Follow-up Panel */}
          {conditional && (
            <div className="rounded-xl border border-primary/25 bg-light-surface-tint p-5 mb-6">
              <div className="flex items-start gap-3">
                <SlidersHorizontal className="h-5 w-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-title text-[15px] font-semibold text-navy mb-1">{conditional.title}</p>
                  <p className="font-body text-[13px] leading-[20px] text-grey mb-3">{conditional.description}</p>
                  <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                    {conditional.options.map((cOpt, idx) => {
                      const activeCondId = conditionalAnswers[conditional.id] || conditional.options[0].id;
                      const isCondActive = cOpt.id === activeCondId || (!activeCondId && idx === 0);
                      return (
                        <button
                          key={cOpt.id}
                          type="button"
                          onClick={() => setConditionalAnswer(conditional.id, cOpt.id)}
                          className={`rounded-lg px-4 py-2 font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                            isCondActive
                              ? 'bg-primary text-white'
                              : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
                          }`}
                        >
                          {cOpt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Back / Continue Controls */}
          <div className="flex items-center justify-between border-t border-light-outline-variant pt-6 gap-4">
            <button type="button" onClick={handlePrevious} className="sp-btn-secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>

            <button type="button" onClick={handleNext} className="sp-btn-primary px-6">
              <span>
                {safeIndex < dynamicQuestions.length - 1
                  ? `Continue (${safeIndex + 2}/${dynamicQuestions.length})`
                  : 'Continue to Review'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
