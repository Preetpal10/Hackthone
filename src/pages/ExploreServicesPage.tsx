import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  Clock,
  CreditCard,
  Globe,
  MapPin,
  Wallet,
  Zap,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { SERVICE_LIST } from '../data/sevapathData';
import { ServiceCategory, ServiceId } from '../types';

function ExploreIcon({ id }: { id: ServiceId }) {
  switch (id) {
    case 'income':
      return <Wallet className="h-6 w-6" aria-hidden="true" />;
    case 'caste':
      return <BadgeCheck className="h-6 w-6" aria-hidden="true" />;
    case 'pan':
      return <CreditCard className="h-6 w-6" aria-hidden="true" />;
    case 'dl':
      return <Car className="h-6 w-6" aria-hidden="true" />;
    case 'passport':
      return <Globe className="h-6 w-6" aria-hidden="true" />;
  }
}

export function ExploreServicesPage() {
  const { selectedState, selectedDistrict, navigate, startNewApplication, selectService } = useSevaPath();
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');

  const visibleServices = SERVICE_LIST.filter((s) => filter === 'all' || s.category === filter);

  const handleCheckPath = (serviceId: ServiceId) => {
    selectService(serviceId);
    startNewApplication(serviceId);
  };

  return (
    <main className="flex-1 bg-light-surface-container/50 py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Page Header & Jurisdiction Context */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-light-outline-variant">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              SERVICE DIRECTORY
            </span>
            <h1 className="font-display text-[28px] leading-[34px] md:text-[44px] md:leading-[50px] tracking-[-0.9px] font-bold text-navy mt-1">
              Explore citizen services
            </h1>
            <p className="font-body text-[16px] leading-[26px] text-grey mt-2 max-w-prose">
              Select a service to view state-specific requirements, document checklists, fees, and common rejection
              warnings.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 shadow-sm shrink-0">
            <MapPin className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
            <div>
              <p className="font-label text-[12px] font-semibold text-grey">Active demonstration region</p>
              <p className="font-title text-[16px] font-semibold text-navy whitespace-nowrap">
                {selectedDistrict}, {selectedState}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('state')}
              className="ml-2 whitespace-nowrap rounded border border-light-outline px-3 py-1.5 font-label text-[12px] font-semibold text-primary hover:bg-light-surface-tint transition-colors cursor-pointer"
            >
              Change state
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Service category filter">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-tint'
              }`}
            >
              All services (5)
            </button>
            <button
              type="button"
              onClick={() => setFilter('state')}
              className={`rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'state'
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-tint'
              }`}
            >
              State &amp; District (2)
            </button>
            <button
              type="button"
              onClick={() => setFilter('central')}
              className={`rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'central'
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-tint'
              }`}
            >
              Central &amp; National (3)
            </button>
          </div>

          <span className="font-body text-[13px] text-grey tabular-nums">
            Showing {visibleServices.length} verified citizen workflows
          </span>
        </div>

        {/* 5 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleServices.map((svc) => {
            const topBadgeLabel =
              svc.id === 'dl' ? 'Sarathi / RTO' : svc.id === 'passport' ? 'Passport Seva' : svc.categoryBadge;
            const topBadgeClasses =
              svc.badgeVariant === 'success'
                ? 'bg-light-success-container text-light-on-success-container'
                : 'bg-light-primary-container text-light-on-primary-container';
            const footerClasses =
              svc.footerBadgeVariant === 'warning'
                ? 'bg-light-warning-container text-light-on-warning-container'
                : 'bg-light-success-container text-light-on-success-container';

            return (
              <article
                key={svc.id}
                className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface p-6 shadow-sm transition-colors hover:border-primary/40"
              >
                <div>
                  <header className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md bg-light-surface-tint text-primary">
                      <ExploreIcon id={svc.id} />
                    </div>
                    <span className={`rounded-full px-3 py-1 font-label text-[12px] font-semibold ${topBadgeClasses}`}>
                      {topBadgeLabel}
                    </span>
                  </header>
                  <h2 className="font-title text-[18px] font-semibold text-navy mb-2">{svc.name}</h2>
                  <p className="font-body text-[14px] leading-[22px] text-grey mb-5">{svc.exploreDesc}</p>
                  <dl className="grid grid-cols-2 gap-3 rounded-md bg-light-surface-container p-3 mb-5">
                    <div>
                      <dt className="font-label text-[11px] font-semibold uppercase text-grey">
                        {svc.issuingOfficeLabel}
                      </dt>
                      <dd className="font-body text-[13px] text-navy mt-0.5">{svc.issuingOffice}</dd>
                    </div>
                    <div>
                      <dt className="font-label text-[11px] font-semibold uppercase text-grey">{svc.feeLabel}</dt>
                      <dd className="font-mono text-[13px] font-medium text-navy tabular-nums mt-0.5">
                        {svc.typicalFee}
                      </dd>
                    </div>
                  </dl>
                </div>
                <footer className="border-t border-light-outline-variant pt-4 flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 font-label text-[12px] font-semibold inline-flex items-center gap-1 ${footerClasses}`}
                  >
                    {svc.id === 'pan' ? (
                      <Zap className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    )}
                    {svc.footerBadge}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCheckPath(svc.id)}
                    className="inline-flex items-center gap-1.5 rounded bg-primary px-4 py-2 font-label text-[14px] font-semibold text-on-primary hover:opacity-95 whitespace-nowrap cursor-pointer"
                  >
                    <span>Check path</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
