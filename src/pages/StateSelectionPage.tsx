import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Search, ShieldCheck } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { INDIAN_REGIONS } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';

export function StateSelectionPage() {
  const { selectedState, setSelectedState, navigate } = useSevaPath();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filteredRegions = INDIAN_REGIONS.filter(
    (r) => r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q)
  );

  const activeRegion = INDIAN_REGIONS.find((r) => r.name === selectedState) || INDIAN_REGIONS[8];
  const isActiveSupported = isSupportedServiceState(activeRegion.name);

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Searchable State/UT Grid */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="sp-card p-6 sm:p-7">
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                JURISDICTION SELECTION
              </span>
              <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy mt-1 mb-2">
                Select Your State or Union Territory
              </h1>
              <p className="font-body text-[14px] leading-[22px] text-grey mb-6">
                All 28 States and 8 Union Territories are available. Full state workflows are verified for{' '}
                <strong className="text-navy">Himachal Pradesh</strong> and supported for{' '}
                <strong className="text-navy">Punjab</strong>, <strong className="text-navy">Haryana</strong>, and{' '}
                <strong className="text-navy">Delhi (NCT)</strong>. Other states display &ldquo;Coverage Coming Soon&rdquo;.
              </p>

              {/* Search Input */}
              <label className="flex flex-col gap-1.5 mb-6">
                <span className="font-label text-[13px] font-semibold text-navy">Search State or UT</span>
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3.5 h-5 w-5 text-grey" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type Himachal Pradesh, Punjab, Haryana, Delhi..."
                    className="w-full rounded-lg border border-light-outline bg-light-surface pl-10 pr-4 py-2.5 font-body text-[14px] text-navy placeholder:text-grey/70 focus:border-primary focus:outline-none"
                  />
                </div>
              </label>

              {/* Featured Primary Demo Card */}
              <div className="mb-6">
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary block mb-2.5">
                  PRIMARY VERIFIED DEMO STATE
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedState('Himachal Pradesh')}
                  className={`cursor-pointer w-full text-left flex items-center justify-between rounded-xl p-4 transition-colors ${
                    selectedState === 'Himachal Pradesh'
                      ? 'border-2 border-primary bg-light-surface-tint'
                      : 'border border-light-outline-variant bg-light-surface hover:border-primary/50'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-title text-[16px] font-semibold text-navy">Himachal Pradesh</h2>
                      <span className="rounded-md bg-light-success-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-success-container">
                        Verified · 12 Districts
                      </span>
                    </div>
                    <p className="font-body text-[13px] text-grey mt-0.5">
                      HimSeva (himseva.hp.gov.in) · Sarathi / HP Transport · RPO Shimla
                    </p>
                  </div>
                  {selectedState === 'Himachal Pradesh' ? (
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-grey shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* All States & UTs Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                    ALL 28 STATES &amp; 8 UNION TERRITORIES
                  </span>
                  <span className="font-body text-[13px] text-grey tabular-nums">
                    {filteredRegions.length} regions
                  </span>
                </div>

                {filteredRegions.length === 0 ? (
                  <div className="rounded-lg border border-light-outline-variant bg-light-surface-container p-6 text-center">
                    <p className="font-body text-[14px] text-grey">No matching state or UT found for &ldquo;{query}&rdquo;.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                    {filteredRegions.map((r) => {
                      const isSelected = r.name === selectedState;
                      const isSupported = isSupportedServiceState(r.name);
                      return (
                        <button
                          key={r.name}
                          type="button"
                          onClick={() => setSelectedState(r.name)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-primary bg-light-surface-tint'
                              : 'border-light-outline-variant bg-light-surface hover:border-primary/50'
                          }`}
                        >
                          <span className="font-title text-[14px] font-semibold text-navy truncate">{r.name}</span>
                          <span className="flex items-center gap-2 shrink-0">
                            <span
                              className={`rounded-md px-2 py-0.5 font-label text-[11px] font-semibold ${
                                r.verified
                                  ? 'bg-light-success-container text-light-on-success-container'
                                  : isSupported
                                    ? 'bg-light-primary-container text-light-on-primary-container'
                                    : 'bg-light-surface-container text-grey'
                              }`}
                            >
                              {r.verified ? 'Verified' : isSupported ? 'Supported' : 'Coming Soon'}
                            </span>
                            {isSelected ? (
                              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-grey" aria-hidden="true" />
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
            <div className="sp-card p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                    YOUR SELECTION
                  </span>
                  <span
                    className={`rounded-md px-2.5 py-0.5 font-label text-[11px] font-semibold ${
                      activeRegion.verified
                        ? 'bg-light-success-container text-light-on-success-container'
                        : isActiveSupported
                          ? 'bg-light-primary-container text-light-on-primary-container'
                          : 'bg-light-warning-container text-light-on-warning-container'
                    }`}
                  >
                    {activeRegion.verified
                      ? 'Officially Verified'
                      : isActiveSupported
                        ? 'Supported'
                        : 'Coverage Coming Soon'}
                  </span>
                </div>
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-navy">
                  {activeRegion.name}
                </h2>
                <p className="font-body text-[13px] leading-[20px] text-grey">{activeRegion.summaryNote}</p>
              </div>

              <div className="rounded-lg bg-light-surface-container p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between font-body text-[13px] gap-2">
                  <span className="text-grey shrink-0">State Portal</span>
                  <span className="text-navy font-medium truncate">{activeRegion.portal}</span>
                </div>
                <div className="flex items-center justify-between font-body text-[13px] gap-2">
                  <span className="text-grey shrink-0">Passport Office</span>
                  <span className="text-navy font-medium truncate">{activeRegion.rpo}</span>
                </div>
                <div className="flex items-center justify-between font-body text-[13px]">
                  <span className="text-grey">District Mapping</span>
                  <span className="font-mono text-[13px] font-medium text-navy tabular-nums">
                    {isActiveSupported ? `${activeRegion.districtCount} Districts` : 'Coming Soon'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate('district')}
                  className="w-full sp-btn-primary py-3"
                >
                  <span>Continue to District Selection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('explore')}
                  className="w-full sp-btn-secondary py-2.5"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Services</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('profile')}
                  className="w-full font-label text-[13px] font-semibold text-grey hover:text-navy py-1.5 cursor-pointer"
                >
                  Back to My Profile
                </button>
              </div>
            </div>

            <div className="sp-card bg-light-success-container/70 p-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-success mt-0.5 shrink-0" aria-hidden="true" />
              <p className="font-body text-[13px] leading-[20px] text-light-on-success-container">
                Your selected state and application progress remain strictly in your local browser workspace.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
