import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowLeftRight, CheckCircle2, ChevronRight, Search } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { getDistrictsForRegion } from '../data/sevapathData';

export function DistrictSelectionPage() {
  const { selectedState, selectedDistrict, setSelectedDistrict, navigate } = useSevaPath();
  const [query, setQuery] = useState('');

  const districts = getDistrictsForRegion(selectedState);
  const q = query.trim().toLowerCase();
  const filteredDistricts = districts.filter((d) => d.name.toLowerCase().includes(q));
  const activeDistrict = districts.find((d) => d.name === selectedDistrict) || districts[0];

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Step Progress Indicator */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary font-label text-[12px] font-semibold text-on-primary tabular-nums shrink-0">
              2
            </span>
            <div>
              <p className="font-label text-[14px] font-semibold text-navy">
                Select your District in {selectedState}
              </p>
              <p className="font-body text-[13px] text-grey">
                Step 2 of 4 · Maps your Tehsil, citizen service centre, RTO, and Passport Seva office
              </p>
            </div>
          </div>
          <div className="w-full sm:w-48 h-2 rounded-full bg-light-surface-container-low overflow-hidden">
            <div className="h-full w-2/4 rounded-full bg-primary" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: District Grid */}
          <div className="lg:col-span-8 rounded-lg border border-light-outline-variant bg-light-surface p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {selectedState.toUpperCase()} · {districts.length}{' '}
                  {selectedState === 'Himachal Pradesh' ? 'DISTRICTS' : 'JURISDICTION CIRCLES'}
                </span>
                <h1 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy mt-1">
                  Choose your district
                </h1>
              </div>
              <button
                type="button"
                onClick={() => navigate('state')}
                className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                <span>Change state</span>
              </button>
            </div>

            <label className="flex flex-col gap-1.5 mb-6">
              <span className="font-label text-[14px] font-semibold text-navy">Filter districts</span>
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-5 w-5 text-grey" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Shimla, Kangra, Mandi, Kullu, Lahaul..."
                  className="w-full rounded border border-light-outline bg-light-surface pl-10 pr-4 py-2.5 font-body text-[14px] text-navy placeholder:text-grey/70 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredDistricts.map((d) => {
                const active = d.name === activeDistrict.name;
                return (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setSelectedDistrict(d.name)}
                    className={`flex items-center justify-between gap-2 rounded-md border px-4 py-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-primary bg-light-surface-tint'
                        : 'border-light-outline-variant bg-light-surface hover:border-primary/50'
                    }`}
                  >
                    <span className="font-title text-[16px] font-semibold text-navy truncate">{d.name}</span>
                    {active ? (
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-grey shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: District Jurisdiction Preview */}
          <aside className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface p-6 shadow-sm flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  DISTRICT JURISDICTION
                </span>
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-navy">
                  {activeDistrict.name}
                </h2>
                <p className="font-body text-[13px] leading-[20px] text-grey">{activeDistrict.note}</p>
              </div>

              <div className="rounded-md bg-light-surface-container p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between font-body text-[13px] gap-2">
                  <span className="text-grey shrink-0">Revenue Office</span>
                  <span className="text-navy font-medium text-right">{activeDistrict.tehsil}</span>
                </div>
                <div className="flex items-center justify-between font-body text-[13px] gap-2">
                  <span className="text-grey shrink-0">RTO Code</span>
                  <span className="font-mono text-[13px] font-medium text-navy">{activeDistrict.rto}</span>
                </div>
                <div className="flex items-center justify-between font-body text-[13px] gap-2">
                  <span className="text-grey shrink-0">Passport Jurisdiction</span>
                  <span className="text-navy font-medium text-right">{activeDistrict.passportCenter}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => navigate('service')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-3 text-on-primary shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <span className="font-label text-[14px] font-semibold">Continue to Service Details</span>
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('state')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container cursor-pointer"
                >
                  <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span>Previous: State Selection</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
