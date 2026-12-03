import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Search, ShieldCheck } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { INDIAN_REGIONS } from '../data/sevapathData';

export function StateSelectionPage() {
  const { selectedState, setSelectedState, navigate } = useSevaPath();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filteredRegions = INDIAN_REGIONS.filter(
    (r) => r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q)
  );

  const activeRegion = INDIAN_REGIONS.find((r) => r.name === selectedState) || INDIAN_REGIONS[8];

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Step Progress Indicator */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary font-label text-[12px] font-semibold text-on-primary tabular-nums shrink-0">
              1
            </span>
            <div>
              <p className="font-label text-[14px] font-semibold text-navy">
                Select your State or Union Territory
              </p>
              <p className="font-body text-[13px] text-grey">
                Step 1 of 4 · Location determines issuing offices and state portal rules
              </p>
            </div>
          </div>
          <div className="w-full sm:w-48 h-2 rounded-full bg-light-surface-container-low overflow-hidden">
            <div className="h-full w-1/4 rounded-full bg-primary" />
          </div>
        </div>

        {/* Search & Primary Demo Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Searchable State/UT Grid */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface p-6">
              <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy mb-2">
                Where are you applying from?
              </h1>
              <p className="font-body text-[14px] leading-[22px] text-grey mb-5">
                SevaPath supports all 28 States and 8 Union Territories across India. Search below or pick a featured
                region.
              </p>

              {/* Search Input */}
              <label className="flex flex-col gap-1.5 mb-6">
                <span className="font-label text-[14px] font-semibold text-navy">
                  Search State or Union Territory
                </span>
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3.5 h-5 w-5 text-grey" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type Himachal Pradesh, Delhi, Maharashtra, Karnataka..."
                    className="w-full rounded border border-light-outline bg-light-surface pl-10 pr-4 py-2.5 font-body text-[14px] text-navy placeholder:text-grey/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </div>
              </label>

              {/* Featured Primary Demo Card */}
              <div className="mb-6">
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary block mb-2.5">
                  PRIMARY DEMONSTRATION STATE
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedState('Himachal Pradesh')}
                  className={`cursor-pointer w-full text-left flex items-center justify-between rounded-md p-4 transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                    selectedState === 'Himachal Pradesh'
                      ? 'border-2 border-primary bg-light-surface-tint'
                      : 'border border-light-outline-variant bg-light-surface hover:border-primary/50'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-title text-[16px] font-semibold text-navy">Himachal Pradesh</h2>
                      <span className="rounded-full bg-light-success-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-success-container">
                        Full 12-district data
                      </span>
                    </div>
                    <p className="font-body text-[13px] text-grey mt-0.5">
                      e-District HP · Lok Mitra Kendra · RPO Shimla · Sarathi HP
                    </p>
                  </div>
                  {selectedState === 'Himachal Pradesh' ? (
                    <CheckCircle2 className="h-[22px] w-[22px] text-primary shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-[22px] w-[22px] text-grey shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* All States & UTs Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                    ALL INDIAN STATES &amp; UNION TERRITORIES
                  </span>
                  <span className="font-body text-[13px] text-grey tabular-nums">
                    {filteredRegions.length} regions
                  </span>
                </div>

                {filteredRegions.length === 0 ? (
                  <div className="rounded-md border border-light-outline-variant bg-light-surface-container p-6 text-center">
                    <p className="font-body text-[14px] text-grey">No matching state or UT found for &ldquo;{query}&rdquo;.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                    {filteredRegions.map((r) => {
                      const isSelected = r.name === selectedState;
                      return (
                        <button
                          key={r.name}
                          type="button"
                          onClick={() => setSelectedState(r.name)}
                          className={`flex items-center justify-between gap-2 rounded-md border px-4 py-3 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-primary bg-light-surface-tint'
                              : 'border-light-outline-variant bg-light-surface hover:border-primary/50'
                          }`}
                        >
                          <span className="font-title text-[16px] font-semibold text-navy truncate">{r.name}</span>
                          <span className="flex items-center gap-2 shrink-0">
                            <span className="rounded-full bg-light-surface-container px-2 py-0.5 font-label text-[11px] font-semibold text-grey">
                              {r.type}
                            </span>
                            {isSelected ? (
                              <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="h-5 w-5 text-grey" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Selection Summary & Next Action */}
          <aside className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface p-6 shadow-sm flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  YOUR SELECTION
                </span>
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-navy">
                  {activeRegion.name}
                </h2>
                <p className="font-body text-[13px] leading-[20px] text-grey">{activeRegion.summaryNote}</p>
              </div>

              <div className="rounded-md bg-light-surface-container p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between font-body text-[13px] gap-2">
                  <span className="text-grey shrink-0">State Portal</span>
                  <span className="text-navy font-medium truncate">{activeRegion.portal}</span>
                </div>
                <div className="flex items-center justify-between font-body text-[13px] gap-2">
                  <span className="text-grey shrink-0">Passport Office</span>
                  <span className="text-navy font-medium truncate">{activeRegion.rpo}</span>
                </div>
                <div className="flex items-center justify-between font-body text-[13px]">
                  <span className="text-grey">Districts</span>
                  <span className="font-mono text-[13px] font-medium text-navy tabular-nums">
                    {activeRegion.districtCount}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => navigate('district')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-3 text-on-primary shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <span className="font-label text-[14px] font-semibold">Continue to District Selection</span>
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('explore')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container cursor-pointer"
                >
                  <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span>Back to services</span>
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-light-outline-variant bg-light-success-container p-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-success mt-0.5 shrink-0" aria-hidden="true" />
              <p className="font-body text-[13px] leading-[20px] text-light-on-success-container">
                No sign-in required. Your selected state and checklist progress are saved only in your browser.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
