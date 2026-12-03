import { ArrowLeft, ArrowRight, RefreshCw, Sparkles } from 'lucide-react';
import { SERVICES } from '../../data/sevapathData';
import { CitizenProfile, MistakeActionTarget, MistakeFinderReport } from '../../types';
import { DocumentRequirementCheck } from './DocumentRequirementCheck';
import { IssueCard } from './IssueCard';
import { ProfileConsistencyCheck } from './ProfileConsistencyCheck';

interface MistakeFinderDashboardProps {
  report: MistakeFinderReport;
  profile: CitizenProfile;
  runCount: number;
  onRerun: () => void;
  onAction: (target: MistakeActionTarget) => void;
  onOpenAiAssistant?: () => void;
  onProceedResults: () => void;
}

export function MistakeFinderDashboard({
  report,
  profile,
  runCount,
  onRerun,
  onAction,
  onOpenAiAssistant,
  onProceedResults,
}: MistakeFinderDashboardProps) {
  const service = SERVICES[report.serviceId];

  const statusBadgeClass =
    report.overallStatus === 'Ready to Prepare'
      ? 'bg-light-success-container text-light-on-success-container'
      : report.overallStatus === 'Needs Attention'
        ? 'bg-light-warning-container text-light-on-warning-container'
        : 'bg-light-error-container text-light-on-error-container';

  const possibleMismatches = [...report.possibleErrors, ...report.confirmationNeeded];

  return (
    <div className="flex flex-col gap-7">
      {/* Header & Top Summary Card */}
      <section className="sp-card p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                EARLY MISTAKE FINDER · PRE-CHECK
              </span>
              <span className={`rounded-md px-2.5 py-0.5 font-label text-[11px] font-semibold ${statusBadgeClass}`}>
                {report.overallStatus}
              </span>
              <span className="font-mono text-[12px] text-grey tabular-nums">
                Check #{runCount} · {report.readinessScore}% Readiness
              </span>
            </div>
            <h1 className="font-headline text-[26px] leading-[34px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy">
              Application Health Check
            </h1>
            <p className="font-body text-[14px] leading-[22px] text-grey mt-1.5">
              Identify possible mistakes before submitting your application for{' '}
              <strong className="text-navy">{service.name}</strong> ({report.districtName}, {report.stateName}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onAction('documents')}
              className="sp-btn-secondary px-3.5 py-2.5 text-[13px]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>My Documents</span>
            </button>
            <button
              type="button"
              onClick={onRerun}
              className="sp-btn-soft px-4 py-2.5 text-[13px]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Run Check Again</span>
            </button>
            <button
              type="button"
              onClick={onProceedResults}
              className="sp-btn-primary px-5 py-2.5 text-[13px]"
            >
              <span>View Results</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-light-outline-variant">
          <div className="rounded-lg bg-light-error-container/60 p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-light-on-error-container">
              Critical Issues
            </span>
            <p className="font-headline text-[24px] font-bold text-light-on-error-container tabular-nums mt-0.5">
              {report.criticalIssues.length}
            </p>
          </div>

          <div className="rounded-lg bg-light-error-container/40 p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-light-on-error-container">
              Missing Documents
            </span>
            <p className="font-headline text-[24px] font-bold text-light-on-error-container tabular-nums mt-0.5">
              {report.missingDocuments.length}
            </p>
          </div>

          <div className="rounded-lg bg-light-warning-container/70 p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-light-on-warning-container">
              Possible Mismatches
            </span>
            <p className="font-headline text-[24px] font-bold text-light-on-warning-container tabular-nums mt-0.5">
              {possibleMismatches.length}
            </p>
          </div>

          <div className="rounded-lg bg-light-success-container p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-light-on-success-container">
              Passed Checks
            </span>
            <p className="font-headline text-[24px] font-bold text-light-on-success-container tabular-nums mt-0.5">
              {report.passedChecks.length}
            </p>
          </div>
        </div>
      </section>

      {/* Profile Consistency Snapshot */}
      <ProfileConsistencyCheck
        profile={profile}
        selectedState={report.stateName}
        selectedDistrict={report.districtName}
      />

      {/* Critical Issues (Red) */}
      {report.criticalIssues.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-[18px] font-semibold text-light-on-error-container">
            Critical Issues ({report.criticalIssues.length})
          </h2>
          {report.criticalIssues.map((f) => (
            <IssueCard key={f.id} finding={f} onAction={onAction} />
          ))}
        </section>
      )}

      {/* Missing Documents (Red) */}
      {report.missingDocuments.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-[18px] font-semibold text-light-on-error-container">
            Missing Documents ({report.missingDocuments.length})
          </h2>
          {report.missingDocuments.map((f) => (
            <IssueCard key={f.id} finding={f} onAction={onAction} />
          ))}
        </section>
      )}

      {/* Possible Mismatches & Confirmations (Amber) */}
      {possibleMismatches.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-[18px] font-semibold text-light-on-warning-container">
            Possible Mismatches &amp; Confirmations ({possibleMismatches.length})
          </h2>
          {possibleMismatches.map((f) => (
            <IssueCard key={f.id} finding={f} onAction={onAction} />
          ))}
        </section>
      )}

      {/* Document Requirement Matrix */}
      <DocumentRequirementCheck
        checks={report.documentChecks}
        onFixDocuments={() => onAction('documents')}
      />

      {/* Passed Checks (Green) */}
      {report.passedChecks.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-[18px] font-semibold text-light-on-success-container">
            Passed Checks ({report.passedChecks.length})
          </h2>
          {report.passedChecks.map((f) => (
            <IssueCard key={f.id} finding={f} />
          ))}
        </section>
      )}

      {/* Planned Document Assistant Roadmap Link */}
      {onOpenAiAssistant && (
        <section className="sp-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-light-primary-container text-primary">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-title text-[15px] font-semibold text-navy">
                Future Document Assistant (Planned)
              </h2>
              <p className="font-body text-[13px] text-grey mt-0.5">
                View planned consent-based document comparison capabilities and privacy safeguards.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAiAssistant}
            className="sp-btn-secondary px-4 py-2 text-[13px] shrink-0"
          >
            <span>View Assistant Info</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
      )}
    </div>
  );
}
