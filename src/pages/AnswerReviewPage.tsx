import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { getServiceMetadataForLocation, SERVICES } from '../data/sevapathData';

export function AnswerReviewPage() {
  const {
    selectedState,
    selectedDistrict,
    selectedService,
    answers,
    conditionalAnswers,
    setQuestionIndex,
    generatePersonalizedPath,
    navigate,
  } = useSevaPath();

  const service = SERVICES[selectedService];
  const locMeta = getServiceMetadataForLocation(selectedService, selectedState, selectedDistrict);

  const editQuestion = (idx: number) => {
    setQuestionIndex(idx);
    navigate('questionnaire');
  };

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[820px] px-6">
        <div className="w-full h-2 rounded-full bg-light-surface-container-low mb-8 overflow-hidden">
          <div className="h-full w-full rounded-full bg-success" />
        </div>

        <section className="rounded-xl border border-light-outline-variant bg-light-surface p-6 sm:p-8 shadow-sm">
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-success-container">
            STEP 4 OF 4 · CONFIRMATION
          </span>
          <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy mt-1 mb-2">
            Review your answers
          </h1>
          <p className="font-body text-[14px] leading-[22px] text-grey mb-6">
            Confirm your details before SevaPath builds your personalized document checklist, fee breakdown, and warning
            alerts.
          </p>

          <div className="divide-y divide-light-outline-variant rounded-lg border border-light-outline-variant mb-8">
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="font-label text-[12px] font-semibold text-grey">State &amp; District</p>
                <p className="font-title text-[16px] font-semibold text-navy">
                  {selectedState} · {selectedDistrict}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('district')}
                className="font-label text-[12px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
              >
                Edit
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="font-label text-[12px] font-semibold text-grey">Selected Service</p>
                <p className="font-title text-[16px] font-semibold text-navy">
                  {service.name} ({locMeta.auth})
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('service')}
                className="font-label text-[12px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
              >
                Edit
              </button>
            </div>

            {service.questions.map((q, idx) => {
              const chosenId = answers[q.id] || q.options[0].id;
              const chosenOpt = q.options.find((o) => o.id === chosenId) || q.options[0];
              let summaryLabel = chosenOpt.label;
              if (chosenOpt.conditional) {
                const condId = conditionalAnswers[chosenOpt.conditional.id] || chosenOpt.conditional.options[0].id;
                const condOpt =
                  chosenOpt.conditional.options.find((c) => c.id === condId) || chosenOpt.conditional.options[0];
                summaryLabel = `${chosenOpt.label} (${condOpt.label.replace(' (Recommended)', '')})`;
              }

              return (
                <div key={q.id} className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="font-label text-[12px] font-semibold text-grey">{q.title}</p>
                    <p className="font-title text-[16px] font-semibold text-navy">{summaryLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => editQuestion(idx)}
                    className="font-label text-[12px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => editQuestion(service.questions.length - 1)}
              className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={generatePersonalizedPath}
              className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 whitespace-nowrap cursor-pointer"
            >
              <span>Generate My Personalized Path</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
