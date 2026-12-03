/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Layout } from './components/Layout';
import { SevaPathProvider, useSevaPath } from './context/SevaPathContext';
import { AnswerReviewPage } from './pages/AnswerReviewPage';
import { ApplicationRoadmapPage } from './pages/ApplicationRoadmapPage';
import { DistrictSelectionPage } from './pages/DistrictSelectionPage';
import { DocumentChecklistPage } from './pages/DocumentChecklistPage';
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

function SevaPathRouter() {
  const { page } = useSevaPath();

  switch (page) {
    case 'home':
      return <HomePage />;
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
    default:
      return <HomePage />;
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
