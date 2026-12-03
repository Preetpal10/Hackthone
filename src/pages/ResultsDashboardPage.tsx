import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  ListChecks,
  Plus,
  Printer,
  RefreshCw,
  Route,
  ShieldAlert,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { buildWarnings, getServiceMetadataForLocation, SERVICES } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';

export function ResultsDashboardPage() {
  const {
    profileCompleteness,
    selectedState,
    selectedDistrict,
    selectedService,
    answers,
    conditionalAnswers,
    checklist,
    completedRoadmapSteps,
    activeRefCode,
    mistakeFinderReport,
    checkPathAgain,
    startNewApplication,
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
  const warnings = buildWarnings(selectedService, selectedState, selectedDistrict, answers, conditionalAnswers);

  const doneCount = checklist.filter((c) => c.done).length;
  const pendingItems = checklist.filter((c) => !c.done);
  const completionPct = checklist.length > 0 ? Math.round((doneCount / checklist.length) * 100) : 0;
  const answeredCount = service.questions.filter((q) => Boolean(answers[q.id])).length;
  const questionnairePct =
    service.questions.length > 0 ? Math.round((answeredCount / service.questions.length) * 100) : 100;

  const missingRequirementsCount =
    mistakeFinderReport.criticalIssues.length + mistakeFinderReport.missingDocuments.length;
  const confirmationCount =
    mistakeFinderReport.possibleErrors.length + mistakeFinderReport.confirmationNeeded.length;
  const totalMistakeIssues = missingRequirementsCount + confirmationCount;

  const whatIsCompleted = [
    profileCompleteness.percentage >= 100
      ? 'Citizen Profile core biodata completed (100%).'
      : `Citizen Profile is ${profileCompleteness.percentage}% completed (${profileCompleteness.filledCoreCount}/${profileCompleteness.totalCoreCount} core fields).`,
    `Service questionnaire completed (${answeredCount} of ${service.questions.length} answers saved).`,
    `${doneCount} of ${checklist.length} required/conditional checklist items marked ready.`,
  ];

  const whatIsMissing = [
    ...pendingItems.slice(0, 3).map((item) => `${item.title} (${item.kind === 'required' ? 'Required' : 'Conditional'})`),
    ...mistakeFinderReport.criticalIssues.slice(0, 2).map((c) => c.title),
  ];

  const nextActionTarget: { label: string; route: 'mistake-finder' | 'checklist' | 'roadmap'; reason: string } =
    missingRequirementsCount > 0 || confirmationCount > 0
      ? {
          label: 'Review Issues in Application Health Check',
          route: 'mistake-finder',
          reason: `${totalMistakeIssues} items flagged before official submission.`,
        }
      : pendingItems.length > 0
        ? {
            label: 'Complete Remaining Documents in Checklist',
            route: 'checklist',
            reason: `${pendingItems.length} checklist items still marked pending.`,
          }
        : {
            label: 'Proceed to Application Roadmap',
            route: 'roadmap',
            reason: 'All preparation checks look ready for the official portal.',
          };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6 flex flex-col gap-6">
        {/* Hero Summary Banner */}
        <section className="sp-card p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-md bg-light-success-container px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-success-container">
                Readiness Summary
              </span>
              <span
                className={`rounded-md px-2.5 py-1 font-label text-[11px] font-semibold ${
                  locMeta.verificationStatus === 'Officially verified'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-warning-container text-light-on-warning-container'
                }`}
              >
                {locMeta.verificationStatus}
              </span>
              <span className="font-mono text-[12px] font-medium text-grey tabular-nums">
                REF: {activeRefCode}
              </span>
            </div>

            <h1 className="font-headline text-[26px] leading-[34px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy">
              {service.name} · {isSupported ? `${selectedDistrict}, ${selectedState}` : selectedState}
            </h1>
            <p className="font-body text-[14px] text-grey mt-1">
              Issuing Authority: <strong className="text-navy">{locMeta.auth}</strong> · Fee Status: {locMeta.fee}
            </p>
            {locMeta.officialPortalUrl && (
              <p className="mt-2">
                <a
                  href={locMeta.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline"
                >
                  <span>Official Source: {locMeta.officialPortalLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => checkPathAgain()}
              className="sp-btn-soft px-4 py-2.5 text-[13px]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Check Path Again</span>
            </button>
            <button
              type="button"
              onClick={() => startNewApplication()}
              className="sp-btn-secondary px-4 py-2.5 text-[13px]"
            >
              <Plus className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Start New Application</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('my-applications')}
              className="sp-btn-secondary px-4 py-2.5 text-[13px]"
            >
              <FileText className="h-4 w-4 text-grey" aria-hidden="true" />
              <span>My Applications</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('print')}
              className="sp-btn-secondary px-4 py-2.5 text-[13px]"
            >
              <Printer className="h-4 w-4 text-grey" aria-hidden="true" />
              <span>Printable Summary</span>
            </button>
            <button
              type="button"
              onClick={() => navigate(nextActionTarget.route)}
              className="sp-btn-primary px-5 py-2.5 text-[13px]"
            >
              <span>{nextActionTarget.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Visual Progress Cards */}
        <section aria-label="Preparation progress" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="sp-card p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-semibold text-grey">Profile Completion</span>
              <span className="font-mono text-[13px] font-bold text-navy tabular-nums">
                {profileCompleteness.percentage}%
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full rounded-full bg-light-surface-container-low overflow-hidden">
              <div
                className={`h-full rounded-full ${profileCompleteness.percentage >= 80 ? 'bg-success' : 'bg-primary'}`}
                style={{ width: `${profileCompleteness.percentage}%` }}
              />
            </div>
            <p className="font-body text-[12px] text-grey mt-2 tabular-nums">
              {profileCompleteness.filledCoreCount}/{profileCompleteness.totalCoreCount} core fields filled
            </p>
          </div>

          <div className="sp-card p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-semibold text-grey">Questionnaire Completion</span>
              <span className="font-mono text-[13px] font-bold text-navy tabular-nums">{questionnairePct}%</span>
            </div>
            <div className="mt-2.5 h-2 w-full rounded-full bg-light-surface-container-low overflow-hidden">
              <div className="h-full rounded-full bg-success" style={{ width: `${questionnairePct}%` }} />
            </div>
            <p className="font-body text-[12px] text-grey mt-2 tabular-nums">
              {answeredCount}/{service.questions.length} service questions answered
            </p>
          </div>

          <div className="sp-card p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-semibold text-grey">Document Readiness</span>
              <span className="font-mono text-[13px] font-bold text-navy tabular-nums">{completionPct}%</span>
            </div>
            <div className="mt-2.5 h-2 w-full rounded-full bg-light-surface-container-low overflow-hidden">
              <div
                className={`h-full rounded-full ${completionPct >= 80 ? 'bg-success' : 'bg-primary'}`}
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <p className="font-body text-[12px] text-grey mt-2 tabular-nums">
              {doneCount} ready · {pendingItems.length} pending
            </p>
          </div>

          <div className="sp-card p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-semibold text-grey">Mistake Finder Score</span>
              <span className="font-mono text-[13px] font-bold text-navy tabular-nums">
                {mistakeFinderReport.readinessScore}/100
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full rounded-full bg-light-surface-container-low overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  mistakeFinderReport.readinessScore >= 80
                    ? 'bg-success'
                    : mistakeFinderReport.readinessScore >= 50
                      ? 'bg-warning'
                      : 'bg-error'
                }`}
                style={{ width: `${mistakeFinderReport.readinessScore}%` }}
              />
            </div>
            <p className="font-body text-[12px] text-grey mt-2">
              {mistakeFinderReport.overallStatus}
            </p>
          </div>
        </section>

        {/* Clear Answers: Completed / Missing / What To Do Next */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="sp-card p-6">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-success-container">
              WHAT IS COMPLETED
            </span>
            <ul className="mt-3 flex flex-col gap-2.5 font-body text-[13px] text-navy">
              {whatIsCompleted.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sp-card p-6">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-warning-container">
              MISSING &amp; CONFIRMATION NEEDED
            </span>
            {whatIsMissing.length === 0 && confirmationCount === 0 ? (
              <p className="mt-3 font-body text-[13px] text-light-on-success-container">
                No missing requirements or confirmation items detected.
              </p>
            ) : (
              <div className="mt-3 flex flex-col gap-2 font-body text-[13px] text-navy">
                <p className="text-grey tabular-nums">
                  {missingRequirementsCount} missing/critical · {confirmationCount} confirmations needed
                </p>
                <ul className="flex flex-col gap-1.5">
                  {whatIsMissing.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="sp-card p-6 bg-light-surface-tint/60 border-primary/20 flex flex-col justify-between">
            <div>
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                WHAT TO DO NEXT
              </span>
              <h2 className="font-title text-[16px] font-semibold text-navy mt-2">
                {nextActionTarget.label}
              </h2>
              <p className="font-body text-[13px] text-grey mt-1">{nextActionTarget.reason}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate(nextActionTarget.route)}
              className="mt-4 w-full sp-btn-primary text-[13px] py-2.5"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Action Navigation Hubs */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <button
            type="button"
            onClick={() => navigate('mistake-finder')}
            className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-light-warning-container text-light-on-warning-container mb-3">
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[16px] font-semibold text-navy">Health Check</h3>
              <p className="font-body text-[13px] text-grey mt-1 tabular-nums">
                {totalMistakeIssues} items to review
              </p>
            </div>
            <span className="mt-4 font-label text-[13px] font-semibold text-primary">Open Check →</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('checklist')}
            className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-light-surface-tint text-primary mb-3">
                <ListChecks className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[16px] font-semibold text-navy">Document Checklist</h3>
              <p className="font-body text-[13px] text-grey mt-1 tabular-nums">
                {doneCount}/{checklist.length} items ready
              </p>
            </div>
            <span className="mt-4 font-label text-[13px] font-semibold text-primary">Open Checklist →</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('warnings')}
            className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-light-error-container text-error mb-3">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[16px] font-semibold text-navy">Warning Centre</h3>
              <p className="font-body text-[13px] text-grey mt-1 tabular-nums">
                {warnings.length} official caveats &amp; tips
              </p>
            </div>
            <span className="mt-4 font-label text-[13px] font-semibold text-primary">Inspect Warnings →</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('roadmap')}
            className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-light-success-container text-success mb-3">
                <Route className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[16px] font-semibold text-navy">Application Roadmap</h3>
              <p className="font-body text-[13px] text-grey mt-1 tabular-nums">
                {completedRoadmapSteps.length} steps completed
              </p>
            </div>
            <span className="mt-4 font-label text-[13px] font-semibold text-primary">Open Roadmap →</span>
          </button>
        </section>
      </div>
    </main>
  );
}
