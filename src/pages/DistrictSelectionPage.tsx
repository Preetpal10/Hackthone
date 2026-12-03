import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Search,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import {
  getDistrictsForRegion,
  isRegionVerified,
  UNVERIFIED_CONFIRM_NOTE,
} from '../data/sevapathData';
import { COVERAGE_COMING_SOON_MESSAGE, isSupportedServiceState } from '../data/stateRulesData';

export function DistrictSelectionPage() {
  const {
    selectedState,
    setSelectedState,
    selectedDistrict,
    setSelectedDistrict,
    pendingServiceRoute,
    navigate,
  } = useSevaPath();
  const [query, setQuery] = useState('');

  const continueTarget = pendingServiceRoute ? 'service' : 'explore';
  const continueLabel = pendingServiceRoute ? 'Continue to Service Details' : 'Continue to Services';

  const isHP = isRegionVerified(selectedState);
  const isSupported = isSupportedServiceState(selectedState);
  const districts = getDistrictsForRegion(selectedState);
  const q = query.trim().toLowerCase();
  const filteredDistricts = districts.filter((d) => d.name.toLowerCase().includes(q));
  const activeDistrict = districts.find((d) => d.name === selectedDistrict) || districts[0];

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {!isSupported ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 sp-card p-7 border-warning/40">
              <div className="flex items-start gap-4 mb-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-light-warning-container text-light-on-warning-container">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="inline-block rounded-md bg-light-warning-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-warning-container mb-2">
                    Coverage Coming Soon
                  </span>
                  <h1 className="font-headline text-[24px] leading-[32px] font-bold text-navy">
                    {selectedState} — {COVERAGE_COMING_SOON_MESSAGE}
                  </h1>
                  <p className="font-body text-[14px] leading-[22px] text-grey mt-2">
                    State-level workflows are currently mapped for <strong className="text-navy">Himachal Pradesh</strong>{' '}
                    (12 districts), <strong className="text-navy">Punjab</strong>,{' '}
                    <strong className="text-navy">Haryana</strong>, and <strong className="text-navy">Delhi (NCT)</strong>.
                    Central services (PAN, Passport, and Sarathi Driving Licence guidelines) remain accessible across India.
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-light-surface-container p-4 font-body text-[13px] text-navy mb-6">
                {UNVERIFIED_CONFIRM_NOTE}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedState('Himachal Pradesh')}
                  className="sp-btn-primary"
                >
                  <span>Switch to Himachal Pradesh (Verified Demo)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('state')}
                  className="sp-btn-secondary"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Choose Another State / UT</span>
                </button>
              </div>
            </div>

            <aside className="lg:col-span-4 sp-card p-6 flex flex-col gap-4">
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                LOCATION SUMMARY
              </span>
              <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-navy">{selectedState}</h2>
              <p className="font-body text-[13px] leading-[20px] text-grey">{COVERAGE_COMING_SOON_MESSAGE}</p>
              <button
                type="button"
                onClick={() => navigate(continueTarget)}
                className="w-full sp-btn-soft py-3"
              >
                <span>{continueLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </aside>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: District Grid */}
            <div className="lg:col-span-8 sp-card p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {selectedState.toUpperCase()} · {districts.length} {isHP ? 'VERIFIED' : 'MAPPED'} DISTRICTS
                  </span>
                  <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy mt-1">
                    Select Your District
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('state')}
                  className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
                >
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                  <span>Change State</span>
                </button>
              </div>

              <label className="flex flex-col gap-1.5 mb-6">
                <span className="font-label text-[13px] font-semibold text-navy">Filter Districts</span>
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3.5 h-5 w-5 text-grey" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`Search district in ${selectedState}...`}
                    className="w-full rounded-lg border border-light-outline bg-light-surface pl-10 pr-4 py-2.5 font-body text-[14px] text-navy placeholder:text-grey/70 focus:border-primary focus:outline-none"
                  />
                </div>
              </label>

              {filteredDistricts.length === 0 ? (
                <div className="rounded-lg border border-light-outline-variant bg-light-surface-container p-6 text-center">
                  <p className="font-body text-[14px] text-grey">No district found matching &ldquo;{query}&rdquo;.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
                  {filteredDistricts.map((d) => {
                    const active = d.name === activeDistrict?.name;
                    return (
                      <button
                        key={d.name}
                        type="button"
                        onClick={() => setSelectedDistrict(d.name)}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-primary bg-light-surface-tint'
                            : 'border-light-outline-variant bg-light-surface hover:border-primary/50'
                        }`}
                      >
                        <span className="font-title text-[14px] font-semibold text-navy truncate">{d.name}</span>
                        {active ? (
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-grey shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: District Jurisdiction Preview */}
            {activeDistrict && (
              <aside className="lg:col-span-4 flex flex-col gap-5">
                <div className="sp-card p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                      DISTRICT JURISDICTION
                    </span>
                    <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-navy">
                      {activeDistrict.name}
                    </h2>
                    <p className="font-body text-[13px] leading-[20px] text-grey">{activeDistrict.note}</p>
                  </div>

                  <div className="rounded-lg bg-light-surface-container p-4 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between font-body text-[13px] gap-2">
                      <span className="text-grey shrink-0">Revenue Office</span>
                      <span className="text-navy font-medium text-right">{activeDistrict.tehsil}</span>
                    </div>
                    <div className="flex items-center justify-between font-body text-[13px] gap-2">
                      <span className="text-grey shrink-0">Transport / RTO</span>
                      <span className="font-mono text-[12px] font-medium text-navy text-right">{activeDistrict.rto}</span>
                    </div>
                    <div className="flex items-center justify-between font-body text-[13px] gap-2">
                      <span className="text-grey shrink-0">Passport Office</span>
                      <span className="text-navy font-medium text-right">{activeDistrict.passportCenter}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate(continueTarget)}
                      className="w-full sp-btn-primary py-3"
                    >
                      <span>{continueLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    {pendingServiceRoute && (
                      <button
                        type="button"
                        onClick={() => navigate('explore')}
                        className="w-full sp-btn-soft py-2.5 text-[13px]"
                      >
                        <span>Browse All 5 Services</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate('state')}
                      className="w-full sp-btn-secondary py-2.5 text-[13px]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back to State Selection</span>
                    </button>
                  </div>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
