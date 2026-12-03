import { ArrowLeft, ArrowRight, Printer } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { buildRoadmapSteps, SERVICES } from '../data/sevapathData';

export function ApplicationRoadmapPage() {
  const { selectedState, selectedDistrict, selectedService, navigate } = useSevaPath();
  const service = SERVICES[selectedService];
  const steps = buildRoadmapSteps(selectedService, selectedState, selectedDistrict);

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[960px] px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate('results')}
              className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-primary hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Results Dashboard</span>
            </button>
            <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy">
              Application Roadmap
            </h1>
            <p className="font-body text-[14px] text-grey mt-1">
              Step-by-step timeline for {service.name} in {selectedDistrict}, {selectedState}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('print')}
            className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-4 py-2 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
          >
            <Printer className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>Printable Summary</span>
          </button>
        </div>

        {/* Timeline Steps */}
        <div className="rounded-xl border border-light-outline-variant bg-light-surface p-7 shadow-sm flex flex-col gap-6 mb-8">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const circleClasses =
              step.circleStyle === 'success-tint'
                ? 'bg-light-success-container text-light-on-success-container'
                : step.circleStyle === 'primary'
                  ? 'bg-primary text-white'
                  : 'bg-navy text-white';

            const badgeClasses =
              step.badgeStyle === 'success'
                ? 'bg-light-success-container text-light-on-success-container'
                : step.badgeStyle === 'primary'
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-surface-container text-grey';

            return (
              <div key={step.stepNumber} className="flex items-start gap-4">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-label text-[12px] font-semibold tabular-nums ${circleClasses}`}
                >
                  {step.stepNumber}
                </div>
                <div className={`flex-1 ${!isLast ? 'border-b border-light-outline-variant pb-5' : ''}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-title text-[16px] font-semibold text-navy">{step.title}</h2>
                    <span className={`rounded-full px-2.5 py-0.5 font-label text-[12px] font-semibold ${badgeClasses}`}>
                      {step.dayBadge}
                    </span>
                  </div>
                  <p className="font-body text-[13px] leading-[20px] text-grey mt-1">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('warnings')}
            className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>Warning Centre</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('my-applications')}
            className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 whitespace-nowrap cursor-pointer"
          >
            <span>Go to My Application Dashboard</span>
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
