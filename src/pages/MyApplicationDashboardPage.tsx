import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { SERVICES } from '../data/sevapathData';

export function MyApplicationDashboardPage() {
  const { savedApps, resumeApplication, startNewApplication, deleteSavedApplication } = useSevaPath();

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[1000px] px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              LOCAL BROWSER WORKSPACE
            </span>
            <h1 className="font-headline text-[36px] leading-[44px] tracking-[-0.6px] font-bold text-navy mt-1">
              My Application Dashboard
            </h1>
            <p className="font-body text-[14px] text-grey mt-1">
              Resume saved service paths or print your preparation summaries. Nothing leaves your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startNewApplication()}
            className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 shrink-0 whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>Start new path</span>
          </button>
        </div>

        {savedApps.length === 0 ? (
          <div className="rounded-xl border border-light-outline-variant bg-light-surface p-10 text-center shadow-sm">
            <h2 className="font-title text-[18px] font-semibold text-navy mb-2">No saved applications yet</h2>
            <p className="font-body text-[14px] text-grey mb-6">
              Select your state and service to generate a personalized checklist and roadmap stored locally in your
              browser.
            </p>
            <button
              type="button"
              onClick={() => startNewApplication()}
              className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-[14px] font-semibold text-on-primary shadow-sm hover:opacity-95 cursor-pointer"
            >
              <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Start new path</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {savedApps.map((app) => {
              const svc = SERVICES[app.serviceId];
              const doneCount = app.checklist.filter((c) => c.done).length;
              const totalCount = app.checklist.length;
              const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
              const pendingNames = app.checklist
                .filter((c) => !c.done)
                .map((c) => c.title)
                .slice(0, 2)
                .join(' & ');

              return (
                <article
                  key={app.id}
                  className="rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {app.status === 'ready' ? (
                        <span className="rounded-full bg-light-success-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-success-container tabular-nums">
                          {pct}% ready
                        </span>
                      ) : (
                        <span className="rounded-full bg-light-warning-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-warning-container">
                          Questionnaire saved
                        </span>
                      )}
                      <span className="font-mono text-[13px] font-medium text-grey">{app.refCode}</span>
                    </div>
                    <h2 className="font-title text-[18px] font-semibold text-navy">
                      {svc.name} · {app.districtName}, {app.stateName}
                    </h2>
                    <p className="font-body text-[13px] text-grey mt-1">
                      {app.status === 'ready'
                        ? `${doneCount} of ${totalCount} documents completed${
                            pendingNames ? ` · Pending: ${pendingNames}` : ' · All documents ready!'
                          }`
                        : `Step ${app.currentQuestionIndex + 1} of ${svc.questions.length} saved · Ready to resume`}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {app.status === 'ready' && (
                      <button
                        type="button"
                        onClick={() => resumeApplication(app.id, 'print')}
                        className="rounded border border-light-outline bg-light-surface px-4 py-2 font-label text-[12px] font-semibold text-navy hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
                      >
                        Print summary
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => resumeApplication(app.id)}
                      className="inline-flex items-center gap-1.5 rounded bg-primary px-4 py-2 font-label text-[12px] font-semibold text-on-primary hover:opacity-95 whitespace-nowrap cursor-pointer"
                    >
                      <span>Resume</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSavedApplication(app.id)}
                      aria-label={`Remove ${svc.name} draft`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded border border-light-outline-variant text-grey hover:text-error hover:border-error/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
