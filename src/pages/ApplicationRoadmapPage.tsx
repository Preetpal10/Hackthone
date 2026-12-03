import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Printer, RefreshCw } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { isSupportedServiceState } from '../data/stateRulesData';
import { buildRoadmapSteps, SERVICES } from '../data/sevapathData';

export function ApplicationRoadmapPage() {
  const {
    selectedState,
    selectedDistrict,
    selectedService,
    answers,
    conditionalAnswers,
    completedRoadmapSteps,
    toggleRoadmapStep,
    saveRoadmapAndGoDashboard,
    checkPathAgain,
    navigate,
  } = useSevaPath();

  const service = SERVICES[selectedService];
  const isVerified = isSupportedServiceState(selectedState);
  const steps = buildRoadmapSteps(selectedService, selectedState, selectedDistrict, answers, conditionalAnswers);
  const doneStepsCount = steps.filter((s) => completedRoadmapSteps.includes(s.stepNumber)).length;

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[960px] px-6 flex flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate('results')}
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Results</span>
            </button>
            <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.5px] font-bold text-navy">
              Application Roadmap
            </h1>
            <p className="font-body text-[14px] text-grey mt-1">
              Step-by-step sequence for <strong className="text-navy">{service.name}</strong> in{' '}
              {isVerified ? `${selectedDistrict}, ${selectedState}` : selectedState} ·{' '}
              <span className="font-semibold text-navy tabular-nums">
                {doneStepsCount} of {steps.length} completed
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => checkPathAgain()}
              className="sp-btn-soft px-4 py-2 text-[13px]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Check Path Again</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('print')}
              className="sp-btn-secondary px-4 py-2 text-[13px]"
            >
              <Printer className="h-4 w-4 text-grey" aria-hidden="true" />
              <span>Printable Summary</span>
            </button>
          </div>
        </header>

        {/* Clean Numbered Timeline */}
        <section className="sp-card p-6 sm:p-8 flex flex-col gap-6">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const isStepDone = completedRoadmapSteps.includes(step.stepNumber);

            return (
              <div key={step.stepNumber} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-[12px] font-semibold tabular-nums transition-colors ${
                      isStepDone
                        ? 'bg-success text-white'
                        : 'bg-light-surface-tint text-primary border border-primary/30'
                    }`}
                  >
                    {isStepDone ? (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      String(step.stepNumber).padStart(2, '0')
                    )}
                  </div>
                  {!isLast && <div className="w-px h-full min-h-[28px] bg-light-outline-variant mt-2" aria-hidden="true" />}
                </div>

                <div className={`flex-1 ${!isLast ? 'border-b border-light-outline-variant pb-6' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                        {step.dayBadge}
                      </span>
                      <h2
                        className={`font-title text-[17px] font-semibold mt-0.5 ${
                          isStepDone ? 'text-navy/70 line-through' : 'text-navy'
                        }`}
                      >
                        {step.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRoadmapStep(step.stepNumber)}
                      aria-pressed={isStepDone}
                      className={`rounded-lg border px-3 py-1.5 font-label text-[12px] font-semibold transition-colors cursor-pointer shrink-0 ${
                        isStepDone
                          ? 'border-success bg-light-success-container text-light-on-success-container'
                          : 'border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
                      }`}
                    >
                      {isStepDone ? 'Completed' : 'Mark Complete'}
                    </button>
                  </div>

                  <p className="font-body text-[14px] leading-[22px] text-grey mt-1.5">{step.description}</p>

                  {step.officialUrl && (
                    <a
                      href={step.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline"
                    >
                      <span>{step.officialLabel || 'Open Official Portal'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={() => navigate('warnings')} className="sp-btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Warning Centre</span>
          </button>

          <button type="button" onClick={saveRoadmapAndGoDashboard} className="sp-btn-primary px-6">
            <span>Save &amp; Go to Dashboard</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
