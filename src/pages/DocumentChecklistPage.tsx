import { AlertTriangle, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { SERVICES } from '../data/sevapathData';

export function DocumentChecklistPage() {
  const { selectedState, selectedDistrict, selectedService, checklist, toggleChecklistItem, navigate } = useSevaPath();

  const service = SERVICES[selectedService];
  const doneCount = checklist.filter((d) => d.done).length;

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
              Document Checklist
            </h1>
            <p className="font-body text-[14px] text-grey mt-1">
              {service.name} · {selectedDistrict}, {selectedState}
            </p>
          </div>
          <div className="rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 text-right">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Readiness</span>
            <p className="font-title text-[18px] font-semibold text-navy tabular-nums">
              {doneCount} of {checklist.length} completed
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 mb-8">
          {checklist.map((item) => (
            <div
              key={item.id}
              className={`flex items-start justify-between gap-4 rounded-lg border bg-light-surface p-5 transition-colors ${
                item.done ? 'border-success/30' : 'border-light-outline-variant'
              }`}
            >
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => toggleChecklistItem(item.id)}
                  aria-label={`Toggle ${item.title}`}
                  aria-pressed={item.done}
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer ${
                    item.done
                      ? 'border-success bg-success text-white'
                      : 'border-light-outline bg-light-surface text-transparent hover:border-primary'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                </button>
                <div>
                  <h2
                    className={`font-title text-[16px] font-semibold ${
                      item.done ? 'text-navy line-through opacity-75' : 'text-navy'
                    }`}
                  >
                    {item.title}
                  </h2>
                  <p className="font-body text-[13px] leading-[20px] text-grey mt-1">{item.detail}</p>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-3 py-1 font-label text-[12px] font-semibold ${
                  item.done
                    ? 'bg-light-success-container text-light-on-success-container'
                    : 'bg-light-warning-container text-light-on-warning-container'
                }`}
              >
                {item.done ? 'Completed' : 'Pending'}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('warnings')}
            className="inline-flex items-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
          >
            <span>View Warning Centre</span>
            <AlertTriangle className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => navigate('roadmap')}
            className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 whitespace-nowrap cursor-pointer"
          >
            <span>Next: Application Roadmap</span>
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
