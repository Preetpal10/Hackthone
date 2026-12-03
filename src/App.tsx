/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CitizenAuthGate } from './components/CitizenAuthGate';
import { Layout } from './components/Layout';
import { SevaPathProvider, useSevaPath } from './context/SevaPathContext';
import { AiAssistantPage } from './pages/AiAssistantPage';
import { AnswerReviewPage } from './pages/AnswerReviewPage';
import { ApplicationRoadmapPage } from './pages/ApplicationRoadmapPage';
import { AuthPage } from './pages/AuthPage';
import { CitizenProfilePage } from './pages/CitizenProfilePage';
import { DistrictSelectionPage } from './pages/DistrictSelectionPage';
import { DocumentChecklistPage } from './pages/DocumentChecklistPage';
import { DocumentVaultPage } from './pages/DocumentVaultPage';
import { EarlyMistakeFinderPage } from './pages/EarlyMistakeFinderPage';
import { ExploreServicesPage } from './pages/ExploreServicesPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { MyApplicationDashboardPage } from './pages/MyApplicationDashboardPage';
import { PrintableSummaryPage } from './pages/PrintableSummaryPage';
import { ResultsDashboardPage } from './pages/ResultsDashboardPage';
import { ServiceDetailsPage } from './pages/ServiceDetailsPage';
import { SmartQuestionnairePage } from './pages/SmartQuestionnairePage';
import { StateSelectionPage } from './pages/StateSelectionPage';
import { WarningCentrePage } from './pages/WarningCentrePage';
import { RoutePage } from './types';

const PROTECTED_SECTION_TITLES: Partial<Record<RoutePage, string>> = {
  profile: 'My Profile',
  documents: 'My Documents',
  questionnaire: 'Smart Questionnaire',
  review: 'Answer Review',
  'mistake-finder': 'Early Mistake Finder',
  results: 'Application Readiness Results',
  checklist: 'Document Checklist',
  warnings: 'Warning Centre',
  roadmap: 'Application Roadmap',
  'my-applications': 'My Applications Dashboard',
  print: 'Printable Summary',
};

function InvalidRouteFallback({ attemptedRoute }: { attemptedRoute: string }) {
  const { navigate, clearInvalidRoute } = useSevaPath();

  const handleGoBack = () => {
    clearInvalidRoute();
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate('home');
    }
  };

  return (
    <main className="flex-1 bg-light-surface-container/50 py-16">
      <div className="mx-auto max-w-[680px] px-6">
        <section
          role="alert"
          className="rounded-xl border border-error/40 bg-light-surface p-8 shadow-sm text-center"
        >
          <span className="inline-block rounded-full bg-light-error-container px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-error-container mb-3">
            Navigation Error · Route Not Found
          </span>
          <h1 className="font-headline text-[26px] leading-[34px] font-bold text-navy mb-2">
            Unable to open &ldquo;{attemptedRoute}&rdquo;
          </h1>
          <p className="font-body text-[14px] leading-[22px] text-grey mb-6">
            The requested SevaPath page identifier is not valid or has moved. Your saved profile, documents, and
            application progress remain safely preserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleGoBack}
              className="rounded border border-light-outline bg-light-surface px-4 py-2.5 font-label text-[13px] font-semibold text-navy hover:bg-light-surface-container cursor-pointer"
            >
              Go Back
            </button>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="rounded border border-primary bg-light-surface-tint px-4 py-2.5 font-label text-[13px] font-semibold text-primary hover:bg-light-primary-container cursor-pointer"
            >
              Explore Services
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="rounded bg-primary px-5 py-2.5 font-label text-[13px] font-semibold text-on-primary shadow-sm hover:opacity-95 cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function SevaPathRouter() {
  const { page, invalidRouteAttempt, isLoggedIn } = useSevaPath();

  if (invalidRouteAttempt) {
    return <InvalidRouteFallback attemptedRoute={invalidRouteAttempt} />;
  }

  const protectedTitle = PROTECTED_SECTION_TITLES[page];
  if (protectedTitle && !isLoggedIn) {
    return <CitizenAuthGate sectionTitle={protectedTitle} />;
  }

  switch (page) {
    case 'auth':
      return <AuthPage />;
    case 'home':
      return <HomePage />;
    case 'profile':
      return <CitizenProfilePage />;
    case 'documents':
      return <DocumentVaultPage />;
    case 'explore':
      return <ExploreServicesPage />;
    case 'state':
      return <StateSelectionPage />;
    case 'district':
      return <DistrictSelectionPage />;
    case 'service':
      return <ServiceDetailsPage />;
    case 'questionnaire':
      return <SmartQuestionnairePage />;
    case 'review':
      return <AnswerReviewPage />;
    case 'mistake-finder':
      return <EarlyMistakeFinderPage />;
    case 'results':
      return <ResultsDashboardPage />;
    case 'checklist':
      return <DocumentChecklistPage />;
    case 'warnings':
      return <WarningCentrePage />;
    case 'roadmap':
      return <ApplicationRoadmapPage />;
    case 'my-applications':
      return <MyApplicationDashboardPage />;
    case 'print':
      return <PrintableSummaryPage />;
    case 'how-it-works':
      return <HowItWorksPage />;
    case 'ai-assistant':
      return <AiAssistantPage />;
    default:
      return <InvalidRouteFallback attemptedRoute={String(page)} />;
  }
}

export default function App() {
  return (
    <SevaPathProvider>
      <Layout>
        <SevaPathRouter />
      </Layout>
    </SevaPathProvider>
  );
}
