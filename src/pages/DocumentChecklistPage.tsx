import { useState } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, FolderCheck, ShieldCheck } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { getServiceMetadataForLocation, SERVICES } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';
import { ChecklistItem } from '../types';

type ChecklistFilter = 'all' | 'required' | 'conditional' | 'missing' | 'available' | 'needs_review';

export function DocumentChecklistPage() {
  const {
    selectedState,
    selectedDistrict,
    selectedService,
    answers,
    conditionalAnswers,
    checklist,
    toggleChecklistItem,
    navigate,
  } = useSevaPath();
  const [filter, setFilter] = useState<ChecklistFilter>('all');

  const service = SERVICES[selectedService];
  const isVerified = isSupportedServiceState(selectedState);
  const locMeta = getServiceMetadataForLocation(
    selectedService,
    selectedState,
    selectedDistrict,
    answers,
    conditionalAnswers
  );

  const doneCount = checklist.filter((d) => d.done).length;
  const missingCount = checklist.filter((d) => !d.done && d.kind === 'required').length;
  const conditionalPendingCount = checklist.filter((d) => !d.done && d.kind === 'conditional').length;
  const completionPct = checklist.length > 0 ? Math.round((doneCount / checklist.length) * 100) : 0;

  const filteredItems = checklist.filter((item) => {
    if (filter === 'required') return item.kind === 'required';
    if (filter === 'conditional') return item.kind === 'conditional';
    if (filter === 'missing') return !item.done && item.kind === 'required';
    if (filter === 'available') return item.done;
    if (filter === 'needs_review') return !item.done && item.kind === 'conditional';
    return true;
  });

  const requiredItems = filteredItems.filter((i) => i.kind === 'required');
  const conditionalItems = filteredItems.filter((i) => i.kind === 'conditional');

  const verificationLabel =
    locMeta.verificationStatus === 'Officially verified'
      ? 'Verified Rule'
      : locMeta.verificationStatus === 'Variable; check official portal'
        ? 'Confirm Portal'
        : 'Verification Pending';

  const renderChecklistRow = (item: ChecklistItem) => {
    const citizenStatusLabel = item.done
      ? 'Available'
      : item.kind === 'conditional'
        ? 'Needs Review'
        : 'Missing';

    const citizenStatusClass = item.done
      ? 'bg-light-success-container text-light-on-success-container'
      : item.kind === 'conditional'
        ? 'bg-light-warning-container text-light-on-warning-container'
        : 'bg-light-error-container text-light-on-error-container';

    return (
      <div
        key={item.id}
        className={`sp-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          item.done ? 'border-success/35' : ''
        }`}
      >
        <div className="flex items-start gap-3.5 flex-1">
          <button
            type="button"
            onClick={() => toggleChecklistItem(item.id)}
            aria-label={`Toggle ${item.title}`}
            aria-pressed={item.done}
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
              item.done
                ? 'border-success bg-success text-white'
                : 'border-light-outline bg-light-surface text-transparent hover:border-primary'
            }`}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={`font-title text-[15px] font-semibold ${item.done ? 'text-navy/80' : 'text-navy'}`}>
                {item.title}
              </h3>
              <span
                className={`rounded-md px-2 py-0.5 font-label text-[11px] font-semibold ${
                  item.kind === 'required'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-surface-container text-grey border border-light-outline-variant'
                }`}
              >
                {item.kind === 'required' ? 'Required' : 'Conditional'}
              </span>
              <span className="font-mono text-[11px] text-grey">{verificationLabel}</span>
            </div>
            <p className="font-body text-[13px] leading-[20px] text-grey mt-1">{item.detail}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 pl-9 sm:pl-0">
          <span className={`rounded-md px-2.5 py-1 font-label text-[11px] font-semibold ${citizenStatusClass}`}>
            {citizenStatusLabel}
          </span>
          <button
            type="button"
            onClick={() => navigate('documents')}
            className="rounded-lg border border-light-outline bg-light-surface px-3 py-1.5 font-label text-[12px] font-semibold text-primary hover:bg-light-surface-tint cursor-pointer"
          >
            Update Vault
          </button>
        </div>
      </div>
    );
  };

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1000px] px-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate('results')}
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Results</span>
            </button>
            <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.5px] font-bold text-navy">
              Document Checklist
            </h1>
            <p className="font-body text-[14px] text-grey mt-1">
              {service.name} · {isVerified ? `${selectedDistrict}, ${selectedState}` : selectedState}
            </p>
          </div>

          <div className="sp-card px-4 py-3 text-right">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Preparation Readiness</span>
            <p className="font-title text-[18px] font-bold text-navy tabular-nums">
              {completionPct}% ({doneCount}/{checklist.length})
            </p>
          </div>
        </div>

        <div className="sp-card bg-light-success-container/60 p-4 flex items-center gap-3 text-light-on-success-container">
          <ShieldCheck className="h-5 w-5 text-success shrink-0" aria-hidden="true" />
          <p className="font-body text-[13px]">
            Synced with My Documents vault. Citizen self-confirmation helps you prepare; official acceptance is verified
            by the government authority.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter checklist requirements">
          {(
            [
              { id: 'all', label: `All (${checklist.length})` },
              { id: 'required', label: `Required (${checklist.filter((i) => i.kind === 'required').length})` },
              { id: 'conditional', label: `Conditional (${checklist.filter((i) => i.kind === 'conditional').length})` },
              { id: 'missing', label: `Missing (${missingCount})` },
              { id: 'available', label: `Available (${doneCount})` },
              { id: 'needs_review', label: `Needs Review (${conditionalPendingCount})` },
            ] as { id: ChecklistFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3.5 py-1.5 font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grouped Sections */}
        {requiredItems.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="font-title text-[17px] font-semibold text-navy">
              Required Documents ({requiredItems.length})
            </h2>
            {requiredItems.map(renderChecklistRow)}
          </section>
        )}

        {conditionalItems.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="font-title text-[17px] font-semibold text-navy">
              Conditional &amp; Verification Items ({conditionalItems.length})
            </h2>
            {conditionalItems.map(renderChecklistRow)}
          </section>
        )}

        {filteredItems.length === 0 && (
          <div className="sp-card p-8 text-center">
            <p className="font-body text-[14px] text-grey">No checklist items match this filter.</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => navigate('warnings')} className="sp-btn-secondary">
              <AlertTriangle className="h-4 w-4 text-warning" aria-hidden="true" />
              <span>View Warning Centre</span>
            </button>
            <button type="button" onClick={() => navigate('documents')} className="sp-btn-soft">
              <FolderCheck className="h-4 w-4" aria-hidden="true" />
              <span>Open My Documents</span>
            </button>
          </div>

          <button type="button" onClick={() => navigate('roadmap')} className="sp-btn-primary px-6">
            <span>Next: Application Roadmap</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
