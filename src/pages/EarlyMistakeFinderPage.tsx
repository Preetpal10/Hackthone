import { MistakeFinderDashboard } from '../components/mistakeFinder/MistakeFinderDashboard';
import { useSevaPath } from '../context/SevaPathContext';
import { MistakeActionTarget } from '../types';

export function EarlyMistakeFinderPage() {
  const {
    profile,
    mistakeFinderReport,
    mistakeCheckRunCount,
    rerunMistakeFinder,
    generatePersonalizedPath,
    navigate,
  } = useSevaPath();

  const handleAction = (target: MistakeActionTarget) => {
    navigate(target);
  };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1060px] px-6">
        <MistakeFinderDashboard
          report={mistakeFinderReport}
          profile={profile}
          runCount={mistakeCheckRunCount}
          onRerun={rerunMistakeFinder}
          onAction={handleAction}
          onOpenAiAssistant={() => navigate('ai-assistant')}
          onProceedResults={generatePersonalizedPath}
        />
      </div>
    </main>
  );
}
