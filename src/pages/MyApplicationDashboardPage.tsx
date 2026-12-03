import {
  ArrowRight,
  Clock,
  Compass,
  Eye,
  FileCheck2,
  FolderCheck,
  Plus,
  Printer,
  RefreshCw,
  Route,
  ShieldAlert,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { CitizenAuthGate } from '../components/CitizenAuthGate';
import { useSevaPath } from '../context/SevaPathContext';
import { SERVICES } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';
import { getDocumentSummaryCounts } from '../services/documentService';
import { SavedApplication } from '../types';

function getApplicationDisplayStatus(
  app: SavedApplication,
  pct: number
): { label: 'Draft' | 'In Progress' | 'Needs Review' | 'Ready for Official Application'; badgeClass: string } {
  if (app.status === 'draft') {
    return app.currentQuestionIndex > 0
      ? { label: 'In Progress', badgeClass: 'bg-light-primary-container text-light-on-primary-container' }
      : { label: 'Draft', badgeClass: 'bg-light-surface-container text-grey border border-light-outline-variant' };
  }
  if (pct >= 100) {
    return {
      label: 'Ready for Official Application',
      badgeClass: 'bg-light-success-container text-light-on-success-container',
    };
  }
  return {
    label: 'Needs Review',
    badgeClass: 'bg-light-warning-container text-light-on-warning-container',
  };
}

export function MyApplicationDashboardPage() {
  const {
    isLoggedIn,
    activeAccount,
    profile,
    profileCompleteness,
    documents,
    savedApps,
    mistakeFinderReport,
    resumeApplication,
    checkPathAgain,
    startNewApplication,
    deleteSavedApplication,
    navigate,
  } = useSevaPath();

  if (!isLoggedIn) {
    return <CitizenAuthGate sectionTitle="My Applications Dashboard" />;
  }

  const citizenName = profile.fullName.trim() || activeAccount.label;
  const docCounts = getDocumentSummaryCounts(documents);
  const issuesToReview =
    mistakeFinderReport.criticalIssues.length +
    mistakeFinderReport.missingDocuments.length +
    mistakeFinderReport.possibleErrors.length;

  const recentActivity = [
    ...savedApps.map((app) => ({
      id: `act-app-${app.id}`,
      date: app.updatedAt,
      title: `${SERVICES[app.serviceId].name} (${isSupportedServiceState(app.stateName) ? `${app.districtName}, ${app.stateName}` : app.stateName})`,
      detail:
        app.status === 'ready'
          ? `Prepared checklist · Ref ${app.refCode}`
          : `Saved draft at question ${app.currentQuestionIndex + 1} · Ref ${app.refCode}`,
      actionLabel: app.status === 'ready' ? 'View' : 'Resume',
      onClick: () => resumeApplication(app.id),
    })),
    {
      id: 'act-profile',
      date: profile.updatedAt,
      title: `Citizen Profile (${profileCompleteness.percentage}% complete)`,
      detail: `${profile.district}, ${profile.state} · Last saved locally`,
      actionLabel: 'Edit Profile',
      onClick: () => navigate('profile'),
    },
  ].slice(0, 5);

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6 flex flex-col gap-8">
        {/* Welcome Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                CITIZEN DASHBOARD
              </span>
              {activeAccount.isDemo && (
                <span className="rounded-md bg-light-warning-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-warning-container">
                  Demo Mode – Fictional Citizen Profiles
                </span>
              )}
            </div>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy">
              Welcome back, {citizenName}
            </h1>
            <p className="font-body text-[15px] text-grey mt-1">
              Your government service preparation at a glance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('ai-assistant')}
              className="sp-btn-secondary px-4 py-2.5 text-[13px]"
            >
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>AI Citizen Advisor</span>
            </button>

            <button
              type="button"
              onClick={() => startNewApplication()}
              className="sp-btn-primary shrink-0"
            >
              <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Start New Application</span>
            </button>
          </div>
        </header>

        {/* Top 4 Summary Cards */}
        <section aria-label="Preparation summary" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer"
          >
            <span className="font-label text-[12px] font-semibold text-grey">Profile Completion</span>
            <p className="font-headline text-[26px] font-bold text-navy mt-1.5 tabular-nums">
              {profileCompleteness.percentage}% Complete
            </p>
            <p className="font-body text-[12px] text-primary mt-1">
              {profileCompleteness.filledCoreCount}/{profileCompleteness.totalCoreCount} core fields saved →
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate('documents')}
            className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer"
          >
            <span className="font-label text-[12px] font-semibold text-grey">My Documents</span>
            <p className="font-headline text-[26px] font-bold text-navy mt-1.5 tabular-nums">
              {docCounts.available} Available
            </p>
            <p className="font-body text-[12px] text-grey mt-1 tabular-nums">
              {docCounts.notAvailable} missing · {docCounts.expired} expired
            </p>
          </button>

          <div className="sp-card p-5">
            <span className="font-label text-[12px] font-semibold text-grey">Saved Applications</span>
            <p className="font-headline text-[26px] font-bold text-navy mt-1.5 tabular-nums">
              {savedApps.length} Saved
            </p>
            <p className="font-body text-[12px] text-grey mt-1">
              Stored locally for {activeAccount.label}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('mistake-finder')}
            className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer"
          >
            <span className="font-label text-[12px] font-semibold text-grey">Issues to Review</span>
            <p
              className={`font-headline text-[26px] font-bold mt-1.5 tabular-nums ${
                issuesToReview > 0 ? 'text-light-on-warning-container' : 'text-light-on-success-container'
              }`}
            >
              {issuesToReview} Needs Review
            </p>
            <p className="font-body text-[12px] text-primary mt-1">
              Open Application Health Check →
            </p>
          </button>
        </section>

        {/* Section A — Continue Your Application */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-title text-[18px] font-semibold text-navy">Continue Your Application</h2>
              <p className="font-body text-[13px] text-grey">
                Resume preparation drafts or inspect document readiness before applying on official portals.
              </p>
            </div>
          </div>

          {savedApps.length === 0 ? (
            <div className="sp-card p-10 text-center">
              <h3 className="font-title text-[17px] font-semibold text-navy mb-1.5">
                No saved applications yet
              </h3>
              <p className="font-body text-[14px] text-grey max-w-md mx-auto mb-6">
                Select a service to build a personalized document checklist and run the pre-submission health check.
              </p>
              <button
                type="button"
                onClick={() => startNewApplication()}
                className="sp-btn-primary"
              >
                <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Explore Services</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {savedApps.map((app) => {
                const svc = SERVICES[app.serviceId];
                const isSupported = isSupportedServiceState(app.stateName);
                const doneCount = app.checklist.filter((c) => c.done).length;
                const totalCount = app.checklist.length;
                const pct =
                  app.status === 'ready'
                    ? totalCount > 0
                      ? Math.round((doneCount / totalCount) * 100)
                      : 0
                    : Math.round(((app.currentQuestionIndex + 1) / Math.max(1, svc.questions.length)) * 100);

                const statusInfo = getApplicationDisplayStatus(app, pct);

                return (
                  <article
                    key={app.id}
                    className="sp-card p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className={`rounded-md px-2.5 py-1 font-label text-[11px] font-semibold ${statusInfo.badgeClass}`}>
                          {statusInfo.label}
                        </span>
                        <span className="font-mono text-[12px] font-medium text-grey tabular-nums">
                          {app.refCode}
                        </span>
                        <span className="font-body text-[12px] text-grey">
                          · Last updated {app.updatedAt}
                        </span>
                      </div>

                      <h3 className="font-title text-[18px] font-semibold text-navy">
                        {svc.name} · {isSupported ? `${app.districtName}, ${app.stateName}` : app.stateName}
                      </h3>

                      <div className="mt-3 flex items-center gap-3 max-w-md">
                        <div className="h-2 flex-1 rounded-full bg-light-surface-container-low overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pct >= 100 ? 'bg-success' : 'bg-primary'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono text-[12px] font-semibold text-navy tabular-nums">
                          {pct}%
                        </span>
                      </div>

                      <p className="font-body text-[13px] text-grey mt-1.5 tabular-nums">
                        {app.status === 'ready'
                          ? `${doneCount} of ${totalCount} preparation items marked ready`
                          : `Question ${app.currentQuestionIndex + 1} of ${svc.questions.length} saved`}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => resumeApplication(app.id, app.status === 'ready' ? 'review' : 'questionnaire')}
                        className="sp-btn-primary px-3.5 py-2 text-[13px]"
                      >
                        <span>Resume Application</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => resumeApplication(app.id, 'results')}
                        className="sp-btn-secondary px-3 py-2 text-[13px]"
                      >
                        <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
                        <span>View Results</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => checkPathAgain(app.id)}
                        className="sp-btn-soft px-3 py-2 text-[13px]"
                      >
                        <RefreshCw className="h-4 w-4" aria-hidden="true" />
                        <span>Check Path Again</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => resumeApplication(app.id, 'checklist')}
                        className="sp-btn-secondary px-3 py-2 text-[13px]"
                      >
                        <FolderCheck className="h-4 w-4 text-grey" aria-hidden="true" />
                        <span>View Documents</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => resumeApplication(app.id, 'roadmap')}
                        className="sp-btn-secondary px-3 py-2 text-[13px]"
                      >
                        <Route className="h-4 w-4 text-grey" aria-hidden="true" />
                        <span>View Roadmap</span>
                      </button>

                      {app.status === 'ready' && (
                        <button
                          type="button"
                          onClick={() => resumeApplication(app.id, 'print')}
                          className="sp-btn-secondary px-3 py-2 text-[13px]"
                        >
                          <Printer className="h-4 w-4 text-grey" aria-hidden="true" />
                          <span>Print</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => deleteSavedApplication(app.id)}
                        aria-label={`Remove ${svc.name} draft`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-light-outline-variant text-grey hover:text-error hover:border-error/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section B — Quick Access & Section C — Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Quick Access */}
          <section className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-title text-[18px] font-semibold text-navy">Quick Access</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => navigate('profile')}
                className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-surface-tint text-primary">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-title text-[15px] font-semibold text-navy">My Profile</p>
                  <p className="font-body text-[13px] text-grey mt-0.5">
                    Update biodata and address jurisdiction
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('documents')}
                className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-surface-tint text-primary">
                  <FolderCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-title text-[15px] font-semibold text-navy">My Documents</p>
                  <p className="font-body text-[13px] text-grey mt-0.5">
                    Manage your document readiness vault
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('explore')}
                className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-surface-tint text-primary">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-title text-[15px] font-semibold text-navy">Explore Services</p>
                  <p className="font-body text-[13px] text-grey mt-0.5">
                    Start Income, Caste, PAN, DL, or Passport
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('mistake-finder')}
                className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-warning-container text-light-on-warning-container">
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-title text-[15px] font-semibold text-navy">AI Early Warning Check</p>
                  <p className="font-body text-[13px] text-grey mt-0.5">
                    Check profile, document &amp; rule warnings
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('ai-assistant')}
                className="sp-card p-5 text-left hover:border-primary/40 transition-colors cursor-pointer flex items-start gap-3.5 sm:col-span-2 bg-light-surface-tint/45"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-primary-container text-primary">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p className="font-title text-[15px] font-semibold text-navy">AI Citizen Advisor</p>
                  <p className="font-body text-[13px] text-grey mt-0.5">
                    Describe your situation to get grounded service recommendations, documents, and next steps
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-primary shrink-0 self-center" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-title text-[18px] font-semibold text-navy">Recent Activity</h2>
            <div className="sp-card divide-y divide-light-outline-variant">
              {recentActivity.map((item) => (
                <div key={item.id} className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-light-surface-container text-grey mt-0.5">
                      {item.id === 'act-profile' ? (
                        <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Clock className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-body text-[13px] font-semibold text-navy truncate">{item.title}</p>
                      <p className="font-body text-[12px] text-grey truncate">
                        {item.detail} · {item.date}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={item.onClick}
                    className="font-label text-[12px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                  >
                    {item.actionLabel}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
