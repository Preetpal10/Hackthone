import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { getServiceMetadataForLocation, SERVICE_LIST, SERVICES } from '../data/sevapathData';

export function ServiceDetailsPage() {
  const { selectedState, selectedDistrict, selectedService, selectService, setQuestionIndex, navigate } =
    useSevaPath();

  const currentService = SERVICES[selectedService];
  const locMeta = getServiceMetadataForLocation(selectedService, selectedState, selectedDistrict);

  const handleStartQuestionnaire = () => {
    setQuestionIndex(0);
    navigate('questionnaire');
  };

  return (
    <main className="flex-1 bg-light-surface-container/50 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Breadcrumb & Location Context */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-body text-[13px] text-grey">
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="hover:text-navy transition-colors cursor-pointer"
            >
              Explore services
            </button>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-navy font-medium">Service Details</span>
          </div>
          <span className="rounded-full bg-light-primary-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-primary-container">
            {selectedDistrict}, {selectedState}
          </span>
        </div>

        {/* Service Switcher Tabs */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Choose service to inspect">
          {SERVICE_LIST.map((svc) => {
            const active = svc.id === selectedService;
            return (
              <button
                key={svc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectService(svc.id)}
                className={`rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-navy text-white'
                    : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-tint'
                }`}
              >
                {svc.shortName}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Service Overview */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <section className="rounded-lg border border-light-outline-variant bg-light-surface p-7">
              <span className="inline-block rounded-full bg-light-primary-container px-3 py-1 font-label text-[12px] font-semibold text-light-on-primary-container mb-3">
                {currentService.detailBadge}
              </span>
              <h1 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] tracking-[-0.6px] font-bold text-navy mb-3">
                {currentService.detailTitlePrefix} — {selectedState}
              </h1>
              <p className="font-body text-[16px] leading-[26px] text-grey mb-6 max-w-prose">
                {currentService.detailDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg bg-light-surface-container p-4 mb-6">
                <div>
                  <span className="font-label text-[11px] font-semibold uppercase text-grey">Issuing Authority</span>
                  <p className="font-title text-[16px] font-semibold text-navy mt-0.5">{locMeta.auth}</p>
                </div>
                <div>
                  <span className="font-label text-[11px] font-semibold uppercase text-grey">Estimated Timeline</span>
                  <p className="font-title text-[16px] font-semibold text-navy mt-0.5 tabular-nums">
                    {locMeta.timeline}
                  </p>
                </div>
                <div>
                  <span className="font-label text-[11px] font-semibold uppercase text-grey">Government Fee</span>
                  <p className="font-mono text-[14px] font-medium text-navy mt-0.5 tabular-nums">{locMeta.fee}</p>
                </div>
              </div>

              <h2 className="font-title text-[18px] font-semibold text-navy mb-3">
                Key {selectedState} requirements
              </h2>
              <ul className="flex flex-col gap-3 font-body text-[14px] leading-[22px] text-grey">
                {currentService.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-[18px] w-[18px] text-success mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Action Card */}
          <aside className="lg:col-span-4 rounded-lg border border-light-outline-variant bg-light-surface p-6 shadow-sm flex flex-col gap-5">
            <div>
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                NEXT STEP
              </span>
              <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-navy mt-1">
                Personalize your checklist
              </h2>
              <p className="font-body text-[13px] leading-[20px] text-grey mt-1">
                Answer 4 quick eligibility questions so we filter out unnecessary documents and highlight local warnings.
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartQuestionnaire}
              className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-3 text-on-primary shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span className="font-label text-[14px] font-semibold">Start Smart Questionnaire</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('district')}
              className="w-full inline-flex items-center justify-center gap-2 rounded border border-light-outline bg-light-surface px-5 py-2.5 font-label text-[14px] font-semibold text-navy hover:bg-light-surface-container cursor-pointer"
            >
              <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Back to District Selection</span>
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
