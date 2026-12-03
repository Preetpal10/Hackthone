import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getGroundedKnowledgeBaseEntry } from '../../data/knowledgeBase';
import { SERVICES } from '../../data/sevapathData';
import {
  AiEarlyWarningResponse,
  CitizenDocument,
  CitizenProfile,
  DocumentStatus,
  KnowledgeVerificationStatus,
  MistakeActionTarget,
  MistakeFinderReport,
  WarningPriorityLevel,
} from '../../types';
import { DocumentRequirementCheck } from './DocumentRequirementCheck';
import { IssueCard } from './IssueCard';
import { ProfileConsistencyCheck } from './ProfileConsistencyCheck';

interface MistakeFinderDashboardProps {
  report: MistakeFinderReport;
  profile: CitizenProfile;
  documents: CitizenDocument[];
  runCount: number;
  aiReport: AiEarlyWarningResponse | null;
  aiLoading: boolean;
  aiError: string | null;
  onRerun: () => void;
  onQuickUpdateDocStatus: (docId: string, status: DocumentStatus) => void;
  onAction: (target: MistakeActionTarget) => void;
  onOpenAiAssistant?: () => void;
  onProceedResults: () => void;
}

function getPriorityChipClass(priority: WarningPriorityLevel): string {
  switch (priority) {
    case 'CRITICAL':
      return 'bg-error text-white';
    case 'HIGH':
      return 'bg-light-error-container text-light-on-error-container';
    case 'MEDIUM':
      return 'bg-light-warning-container text-light-on-warning-container';
    case 'LOW':
      return 'bg-light-primary-container text-primary';
    case 'CLEAR':
    default:
      return 'bg-light-success-container text-light-on-success-container';
  }
}

function getVerificationBadgeClass(status: KnowledgeVerificationStatus): string {
  switch (status) {
    case 'Verified':
      return 'bg-light-success-container text-light-on-success-container';
    case 'Pending Verification':
    case 'Potentially Outdated':
      return 'bg-light-warning-container text-light-on-warning-container';
    case 'Unavailable':
    default:
      return 'bg-light-error-container text-light-on-error-container';
  }
}

export function MistakeFinderDashboard({
  report,
  profile,
  documents,
  runCount,
  aiReport,
  aiLoading,
  aiError,
  onRerun,
  onQuickUpdateDocStatus,
  onAction,
  onOpenAiAssistant,
  onProceedResults,
}: MistakeFinderDashboardProps) {
  const service = SERVICES[report.serviceId];
  const kbEntry =
    report.knowledgeBaseEntry ||
    getGroundedKnowledgeBaseEntry(report.serviceId, report.stateName, report.districtName);

  const statusBadgeClass =
    report.overallStatus === 'Ready to Prepare'
      ? 'bg-light-success-container text-light-on-success-container'
      : report.overallStatus === 'Needs Attention'
        ? 'bg-light-warning-container text-light-on-warning-container'
        : 'bg-light-error-container text-light-on-error-container';

  const possibleMismatches = [...report.possibleErrors, ...report.confirmationNeeded];
  const totalWarnings =
    report.totalWarningsCount ??
    report.criticalIssues.length +
      report.missingDocuments.length +
      report.possibleErrors.length +
      report.confirmationNeeded.length;
  const criticalCount = report.priorityCounts?.CRITICAL ?? report.criticalIssues.length;

  return (
    <div className="flex flex-col gap-7">
      {/* Header & Top Summary Card */}
      <section className="sp-card p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                AI EARLY WARNING SYSTEM · PRE-SUBMISSION CHECK
              </span>
              <span className={`rounded-md px-2.5 py-0.5 font-label text-[11px] font-semibold ${statusBadgeClass}`}>
                {report.overallStatus}
              </span>
              <span
                className={`rounded-md px-2.5 py-0.5 font-label text-[11px] font-semibold ${getVerificationBadgeClass(
                  kbEntry.verificationStatus
                )}`}
              >
                Rules: {kbEntry.verificationStatus}
              </span>
              <span className="font-mono text-[12px] text-grey tabular-nums">
                Check #{runCount} · {report.readinessScore}% Readiness
              </span>
            </div>
            <h1 className="font-headline text-[26px] leading-[34px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy">
              Application Health &amp; Early Warning Check
            </h1>
            <p className="font-body text-[14px] leading-[22px] text-grey mt-1.5">
              Detect missing documents, expired proofs, incomplete information, and potential mismatches before
              applying for <strong className="text-navy">{service.name}</strong> ({report.districtName},{' '}
              {report.stateName}).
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
              disabled={aiLoading}
              className="sp-btn-soft px-4 py-2.5 text-[13px] disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${aiLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Recheck Application</span>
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

        {/* 5 Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-6 pt-5 border-t border-light-outline-variant">
          <div className="rounded-lg bg-light-surface-container border border-light-outline-variant p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">
              Total Warnings
            </span>
            <p className="font-headline text-[24px] font-bold text-navy tabular-nums mt-0.5">
              {totalWarnings}
            </p>
          </div>

          <div className="rounded-lg bg-light-error-container/60 p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-light-on-error-container">
              Critical Warnings
            </span>
            <p className="font-headline text-[24px] font-bold text-light-on-error-container tabular-nums mt-0.5">
              {criticalCount}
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
              Potential Mismatches
            </span>
            <p className="font-headline text-[24px] font-bold text-light-on-warning-container tabular-nums mt-0.5">
              {possibleMismatches.length}
            </p>
          </div>

          <div className="rounded-lg bg-light-success-container p-4 col-span-2 sm:col-span-1">
            <span className="font-label text-[11px] font-semibold uppercase text-light-on-success-container">
              Passed Checks
            </span>
            <p className="font-headline text-[24px] font-bold text-light-on-success-container tabular-nums mt-0.5">
              {report.passedChecks.length}
            </p>
          </div>
        </div>

        {/* Official Sources & Last Verification Date */}
        <div className="mt-4 pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label font-semibold uppercase tracking-wider text-grey">
              Official Sources:
            </span>
            {kbEntry.officialSources.length > 0 ? (
              kbEntry.officialSources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label font-semibold text-primary hover:underline"
                >
                  <span>{src.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))
            ) : (
              <span className="text-grey">State portal verification pending ({kbEntry.state})</span>
            )}
          </div>
          <span className="font-mono text-grey">
            Last Requirement Verification Date: <strong className="text-navy">{kbEntry.lastVerifiedDate}</strong>
          </span>
        </div>
      </section>

      {/* AI Early Warning Analysis Section */}
      <section aria-label="AI Early Warning Analysis" className="sp-card p-6 border-primary/25">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="font-title text-[17px] font-semibold text-navy">
              AI Early Warning Verification Review
            </h2>
          </div>
          {aiReport && !aiLoading && (
            <span
              className={`rounded px-2.5 py-0.5 font-mono text-[11px] font-bold ${getPriorityChipClass(
                aiReport.overallReadinessLevel
              )}`}
            >
              AI Priority: {aiReport.overallReadinessLevel}
            </span>
          )}
        </div>

        {aiLoading && (
          <div className="flex items-center gap-3 rounded-lg bg-light-surface-tint/60 p-4 border border-primary/20">
            <Loader2 className="h-5 w-5 text-primary animate-spin shrink-0" aria-hidden="true" />
            <p className="font-body text-[13px] text-navy">
              Synthesizing prioritized readiness warnings, potential mismatches, and corrections from verified{' '}
              {report.stateName} requirements...
            </p>
          </div>
        )}

        {aiError && !aiLoading && (
          <div
            role="alert"
            className="rounded-lg border border-error/35 bg-light-error-container/35 p-4 flex items-start gap-3"
          >
            <AlertCircle className="h-5 w-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-title text-[14px] font-semibold text-light-on-error-container">
                Live AI Verification Unavailable
              </p>
              <p className="font-body text-[13px] text-navy mt-0.5">{aiError}</p>
              <p className="font-body text-[12px] text-grey mt-1">
                Deterministic Early Warning checks below remain active and updated.
              </p>
            </div>
          </div>
        )}

        {aiReport && !aiLoading && !aiError && (
          <div className="flex flex-col gap-4">
            <p className="font-body text-[14px] leading-[22px] text-navy">
              {aiReport.overallApplicationReadinessSummary}
            </p>

            {aiReport.requirementChangesNote && (
              <div className="rounded-lg bg-light-surface-container px-4 py-3 border border-light-outline-variant text-[13px] text-navy">
                <strong className="font-semibold">Rule Currency &amp; State Verification Note: </strong>
                {aiReport.requirementChangesNote}
              </div>
            )}

            {aiReport.prioritizedWarnings.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {aiReport.prioritizedWarnings.map((w, idx) => (
                  <div
                    key={`${w.title}-${idx}`}
                    className="rounded-lg border border-light-outline-variant bg-light-surface p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-label text-[11px] font-semibold uppercase text-grey">
                        {w.category}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${getPriorityChipClass(
                          w.priority
                        )}`}
                      >
                        {w.priority}
                      </span>
                    </div>
                    <h3 className="font-title text-[14px] font-semibold text-navy">{w.title}</h3>
                    <p className="font-body text-[12px] leading-[18px] text-grey mt-1">{w.explanation}</p>
                    {w.recommendedCorrection && (
                      <p className="font-body text-[12px] text-navy font-medium mt-2 pt-2 border-t border-light-outline-variant">
                        Correction: {w.recommendedCorrection}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {aiReport.recommendedCorrections.length > 0 && (
              <div className="rounded-lg bg-light-surface-tint/50 border border-primary/20 p-4">
                <h3 className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary mb-2">
                  Recommended Corrections Before Submission
                </h3>
                <ul className="flex flex-col gap-1.5 font-body text-[13px] text-navy">
                  {aiReport.recommendedCorrections.map((corr, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>{corr}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="font-body text-[12px] text-grey flex items-start gap-2">
              <ShieldCheck className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <span>{aiReport.disclaimer}</span>
            </p>
          </div>
        )}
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
            Potential Mismatches &amp; Incomplete Information ({possibleMismatches.length})
          </h2>
          {possibleMismatches.map((f) => (
            <IssueCard key={f.id} finding={f} onAction={onAction} />
          ))}
        </section>
      )}

      {/* Document Requirement Matrix with Quick Status Update */}
      <DocumentRequirementCheck
        checks={report.documentChecks}
        documents={documents}
        onQuickUpdateDocStatus={onQuickUpdateDocStatus}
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

      {/* AI Citizen Advisor Cross-Link */}
      {onOpenAiAssistant && (
        <section className="sp-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-light-primary-container text-primary">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-title text-[15px] font-semibold text-navy">
                Need Service Selection Help? Ask AI Citizen Advisor
              </h2>
              <p className="font-body text-[13px] text-grey mt-0.5">
                Describe your goal or check whether another government certificate applies to your situation.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAiAssistant}
            className="sp-btn-secondary px-4 py-2 text-[13px] shrink-0"
          >
            <span>Open AI Citizen Advisor</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
      )}
    </div>
  );
}
