import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  CreditCard,
  Globe,
  MapPin,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { isRegionVerified, SERVICE_LIST } from '../data/sevapathData';
import { isSupportedServiceState } from '../data/stateRulesData';
import { estimateServiceReadiness } from '../services/rulesEngine';
import { ServiceCategory, ServiceId } from '../types';

function ExploreIcon({ id }: { id: ServiceId }) {
  switch (id) {
    case 'income':
      return <Wallet className="h-5 w-5" aria-hidden="true" />;
    case 'caste':
      return <BadgeCheck className="h-5 w-5" aria-hidden="true" />;
    case 'pan':
      return <CreditCard className="h-5 w-5" aria-hidden="true" />;
    case 'dl':
      return <Car className="h-5 w-5" aria-hidden="true" />;
    case 'passport':
      return <Globe className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ExploreServicesPage() {
  const {
    profile,
    documents,
    selectedState,
    selectedDistrict,
    serviceExplicitlySelected,
    selectedService,
    navigate,
    startServiceFromCatalog,
  } = useSevaPath();
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');
  const isVerified = isRegionVerified(selectedState);
  const isSupported = isSupportedServiceState(selectedState);

  const visibleServices = SERVICE_LIST.filter((s) => filter === 'all' || s.category === filter);

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Clean Header + Active Location */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-light-outline-variant">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              GOVERNMENT SERVICES
            </span>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-bold text-navy mt-1">
              Explore Citizen Services
            </h1>
            <p className="font-body text-[15px] leading-[24px] text-grey mt-1.5 max-w-2xl">
              Select a service to view verified eligibility rules, required documents, and official application steps.
            </p>
          </div>

          <div className="sp-card px-4 py-3 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <MapPin className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  {isVerified ? 'Verified Demo State' : isSupported ? 'Supported State' : 'Coverage Coming Soon'}
                </p>
                <p className="font-title text-[15px] font-semibold text-navy truncate">
                  {isSupported ? `${selectedDistrict}, ${selectedState}` : selectedState}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('state')}
              className="rounded-lg border border-light-outline bg-light-surface px-3 py-1.5 font-label text-[12px] font-semibold text-primary hover:bg-light-surface-tint whitespace-nowrap cursor-pointer"
            >
              Change State
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Service category filter">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-lg px-4 py-2 font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
              }`}
            >
              All Services (5)
            </button>
            <button
              type="button"
              onClick={() => setFilter('state')}
              className={`rounded-lg px-4 py-2 font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'state'
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
              }`}
            >
              State &amp; District (2)
            </button>
            <button
              type="button"
              onClick={() => setFilter('central')}
              className={`rounded-lg px-4 py-2 font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'central'
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
              }`}
            >
              Central Government (3)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('ai-assistant')}
              className="sp-btn-soft px-3.5 py-2 text-[12px]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Need help choosing? Ask AI Citizen Advisor</span>
            </button>
            <span className="font-body text-[13px] text-grey tabular-nums">
              Showing {visibleServices.length} services
            </span>
          </div>
        </div>

        {/* Service Cards Grid: 3+2 Desktop, 2 Tablet, 1 Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleServices.map((svc) => {
            const readiness = estimateServiceReadiness(svc.id, { ...profile, state: selectedState }, documents);
            const isCurrentlyChosen = serviceExplicitlySelected && selectedService === svc.id;

            return (
              <article
                key={svc.id}
                className={`sp-card p-6 flex flex-col justify-between transition-colors ${
                  isCurrentlyChosen
                    ? 'border-2 border-primary'
                    : 'hover:border-primary/40'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-light-surface-tint text-primary">
                      <ExploreIcon id={svc.id} />
                    </div>
                    <span className="rounded-md bg-light-surface-container border border-light-outline-variant px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-surface-variant">
                      {svc.category === 'state' ? 'State / District' : 'Central Govt'}
                    </span>
                  </div>

                  <h2 className="font-title text-[19px] font-semibold text-navy mb-2">{svc.name}</h2>
                  <p className="font-body text-[14px] leading-[22px] text-grey mb-4 line-clamp-2">
                    {svc.purpose}
                  </p>
                  <p className="font-body text-[12px] text-light-on-surface-variant mb-5">
                    {svc.department}
                  </p>
                </div>

                <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium text-grey">
                      {readiness.label === 'Coverage Coming Soon'
                        ? 'Coverage Coming Soon'
                        : `Estimated Readiness: ${readiness.estimatedScore}%`}
                    </span>
                    <span className="font-mono text-grey tabular-nums">
                      {readiness.totalItems > 0 ? `${readiness.readyItems}/${readiness.totalItems} ready` : ''}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => startServiceFromCatalog(svc.id, 'service')}
                    className="w-full sp-btn-primary py-2.5"
                  >
                    <span>Select Service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
