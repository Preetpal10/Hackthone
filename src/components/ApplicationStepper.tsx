import { Check } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { RoutePage } from '../types';

interface StepDef {
  id: string;
  label: string;
  target: RoutePage;
  matches: RoutePage[];
}

const WORKFLOW_STEPS: StepDef[] = [
  {
    id: 'profile',
    label: 'Profile',
    target: 'profile',
    matches: ['profile'],
  },
  {
    id: 'location-service',
    label: 'Location & Service',
    target: 'state',
    matches: ['state', 'district', 'explore', 'service'],
  },
  {
    id: 'questions',
    label: 'Questions',
    target: 'questionnaire',
    matches: ['questionnaire', 'review'],
  },
  {
    id: 'documents',
    label: 'Documents',
    target: 'documents',
    matches: ['documents'],
  },
  {
    id: 'mistake-finder',
    label: 'Mistake Check',
    target: 'mistake-finder',
    matches: ['mistake-finder'],
  },
  {
    id: 'results',
    label: 'Results',
    target: 'results',
    matches: ['results', 'checklist', 'warnings'],
  },
  {
    id: 'roadmap',
    label: 'Roadmap',
    target: 'roadmap',
    matches: ['roadmap'],
  },
];

const STEPPER_PAGES: RoutePage[] = [
  'profile',
  'state',
  'district',
  'explore',
  'service',
  'questionnaire',
  'review',
  'documents',
  'mistake-finder',
  'results',
  'checklist',
  'warnings',
  'roadmap',
];

const PROTECTED_STEPPER_PAGES: RoutePage[] = [
  'profile',
  'questionnaire',
  'review',
  'documents',
  'mistake-finder',
  'results',
  'checklist',
  'warnings',
  'roadmap',
];

export function ApplicationStepper() {
  const { page, navigate, isLoggedIn } = useSevaPath();

  if (!STEPPER_PAGES.includes(page)) {
    return null;
  }

  if (!isLoggedIn && PROTECTED_STEPPER_PAGES.includes(page)) {
    return null;
  }

  const activeIdx = WORKFLOW_STEPS.findIndex((step) => step.matches.includes(page));

  return (
    <div className="no-print border-b border-light-outline-variant bg-light-surface">
      <nav
        aria-label="Application preparation steps"
        className="mx-auto max-w-[1200px] px-4 sm:px-6 py-3 overflow-x-auto"
      >
        <ol className="flex items-center justify-between gap-2 min-w-[700px]">
          {WORKFLOW_STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            const isCompleted = idx < activeIdx;
            const isClickable = idx <= activeIdx + 1 || isCompleted || idx === 0;

            return (
              <li key={step.id} className="flex items-center flex-1 last:flex-none">
                <button
                  type="button"
                  onClick={() => {
                    if (isClickable) {
                      navigate(step.target);
                    }
                  }}
                  aria-current={isActive ? 'step' : undefined}
                  className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors whitespace-nowrap ${
                    isClickable ? 'cursor-pointer hover:bg-light-surface-container' : 'cursor-default opacity-60'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors ${
                      isCompleted
                        ? 'bg-success text-white'
                        : isActive
                          ? 'bg-primary text-white ring-4 ring-primary/15'
                          : 'bg-light-surface-container-low text-grey border border-light-outline'
                    }`}
                  >
                    {isCompleted ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : idx + 1}
                  </span>
                  <span
                    className={`font-label text-[13px] font-semibold ${
                      isActive ? 'text-primary' : isCompleted ? 'text-navy' : 'text-grey'
                    }`}
                  >
                    {step.label}
                  </span>
                </button>

                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className={`mx-1.5 h-px flex-1 min-w-[12px] ${
                      idx < activeIdx ? 'bg-success/60' : 'bg-light-outline-variant'
                    }`}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
