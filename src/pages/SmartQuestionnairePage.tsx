import { ArrowLeft, ArrowRight, BookmarkCheck, CheckCircle2, Circle, SlidersHorizontal } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { INDIAN_REGIONS, SERVICES } from '../data/sevapathData';

export function SmartQuestionnairePage() {
  const {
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

  const service = SERVICES[selectedService];
  const questions = service.questions;
  const safeIndex = Math.min(Math.max(0, questionIndex), questions.length - 1);
  const currentQuestion = questions[safeIndex];
  const regionCode = INDIAN_REGIONS.find((r) => r.name === selectedState)?.code || 'IN';

  const selectedOptionId = answers[currentQuestion.id] || currentQuestion.options[0].id;
  const selectedOption =
    currentQuestion.options.find((opt) => opt.id === selectedOptionId) || currentQuestion.options[0];
  const conditional = selectedOption.conditional;

  const progressPct = Math.round(((safeIndex + 1) / questions.length) * 100);

  const handlePrevious = () => {
    if (safeIndex > 0) {
      setQuestionIndex(safeIndex - 1);
    } else {
      navigate('service');
    }
  };

  const handleNext = () => {
    if (safeIndex < questions.length - 1) {
      setQuestionIndex(safeIndex + 1);
    } else {
      navigate('review');
    }
  };

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[820px] px-6">
        {/* Progress Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              {service.name.toUpperCase()} · {selectedDistrict.toUpperCase()}, {regionCode}
            </span>
            <p className="font-body text-[13px] text-grey mt-0.5 tabular-nums">
              Question {safeIndex + 1} of {questions.length} · Conditional eligibility
            </p>
          </div>
          <button
            type="button"
            onClick={saveDraftAndGoDashboard}
            className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-4 py-2 font-label text-[12px] font-semibold text-navy hover:bg-light-surface-tint transition-colors whitespace-nowrap cursor-pointer"
          >
            <BookmarkCheck className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
            <span>Save &amp; resume later</span>
          </button>
        </div>

        <div className="w-full h-2 rounded-full bg-light-surface-container-low mb-8 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Questionnaire Card */}
        <section className="rounded-xl border border-light-outline-variant bg-light-surface p-6 sm:p-8 shadow-sm">
          <h1 className="font-headline text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px] tracking-[-0.4px] font-bold text-navy mb-2">
            {currentQuestion.title}
          </h1>
          <p className="font-body text-[14px] leading-[22px] text-grey mb-6">{currentQuestion.helpText}</p>

          <div className="flex flex-col gap-3 mb-6">
            {currentQuestion.options.map((opt) => {
              const isSelected = opt.id === selectedOption.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAnswer(currentQuestion.id, opt.id)}
                  className={`flex items-center justify-between rounded-md p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-2 border-primary bg-light-surface-tint'
                      : 'border border-light-outline-variant bg-light-surface hover:border-primary/50'
                  }`}
                >
                  <span className="font-title text-[16px] font-semibold text-navy pr-3">{opt.label}</span>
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
            <div className="rounded-lg border border-primary/25 bg-light-surface-tint p-5 mb-8">
              <div className="flex items-start gap-3">
                <SlidersHorizontal className="h-5 w-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-title text-[16px] font-semibold text-navy mb-1">{conditional.title}</p>
                  <p className="font-body text-[13px] leading-[20px] text-grey mb-3">{conditional.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {conditional.options.map((cOpt, idx) => {
                      const activeCondId = conditionalAnswers[conditional.id] || conditional.options[0].id;
                      const isCondActive = cOpt.id === activeCondId || (!activeCondId && idx === 0);
                      return (
                        <button
                          key={cOpt.id}
                          type="button"
                          onClick={() => setConditionalAnswer(conditional.id, cOpt.id)}
                          className={`rounded-full px-3.5 py-1.5 font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                            isCondActive
                              ? 'bg-primary text-on-primary'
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

          {/* Previous / Next Controls */}
          <div className="flex items-center justify-between border-t border-light-outline-variant pt-6 gap-4">
            <button
              type="button"
              onClick={handlePrevious}
              className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 whitespace-nowrap cursor-pointer"
            >
              <span>
                {safeIndex < questions.length - 1 ? `Next: Question ${safeIndex + 2}` : 'Next: Review Answers'}
              </span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
