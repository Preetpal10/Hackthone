import {
  ArrowRight,
  BadgeCheck,
  Car,
  Check,
  CreditCard,
  FileText,
  Globe,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { SERVICE_LIST } from '../data/sevapathData';
import { ServiceId } from '../types';

function ServiceIcon({ id }: { id: ServiceId }) {
  switch (id) {
    case 'income':
      return <Wallet className="h-[22px] w-[22px]" aria-hidden="true" />;
    case 'caste':
      return <BadgeCheck className="h-[22px] w-[22px]" aria-hidden="true" />;
    case 'pan':
      return <CreditCard className="h-[22px] w-[22px]" aria-hidden="true" />;
    case 'dl':
      return <Car className="h-[22px] w-[22px]" aria-hidden="true" />;
    case 'passport':
      return <Globe className="h-[22px] w-[22px]" aria-hidden="true" />;
  }
}

export function HomePage() {
  const { navigate, startNewApplication } = useSevaPath();

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('how-it-works');
    }
  };

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-light-surface via-light-surface to-light-surface-tint py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-light-primary-container px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-orange-dot" aria-hidden="true" />
              <span className="font-label text-[12px] font-semibold tracking-wide text-primary">
                Less confusion. More confidence.
              </span>
            </div>

            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.6px] md:text-[56px] md:leading-[62px] md:tracking-[-1.2px] font-bold text-navy text-balance">
              Government services.
              <span className="block text-primary">One clear path forward.</span>
            </h1>

            <p className="max-w-prose font-body text-[16px] leading-[26px] text-grey text-pretty">
              Know what you&apos;re eligible for, which documents you need, and exactly what to do next. We make the
              process simpler, so you can move forward.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => startNewApplication()}
                className="inline-flex items-center justify-center gap-2 rounded bg-primary px-6 py-3.5 text-on-primary shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap cursor-pointer"
              >
                <span className="font-label text-[14px] font-semibold">Find my service</span>
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="inline-flex items-center justify-center gap-2 rounded border border-light-outline bg-light-surface px-6 py-3.5 text-navy transition-colors hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap cursor-pointer"
              >
                <span className="font-label text-[14px] font-semibold">See how it works</span>
              </button>
            </div>

            {/* Trust Row */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div className="flex items-center gap-1.5 text-grey">
                <Check className="h-[18px] w-[18px] text-success" aria-hidden="true" />
                <span className="font-body text-[13px]">Free to use</span>
              </div>
              <div className="flex items-center gap-1.5 text-grey">
                <Check className="h-[18px] w-[18px] text-success" aria-hidden="true" />
                <span className="font-body text-[13px]">No account needed</span>
              </div>
              <div className="flex items-center gap-1.5 text-grey">
                <ShieldCheck className="h-[18px] w-[18px] text-success" aria-hidden="true" />
                <span className="font-body text-[13px]">Privacy first</span>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Pathfinder Card */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px]">
              <article className="relative rounded-xl border border-light-outline-variant bg-light-surface p-7 shadow-xl lg:rotate-1">
                <header className="mb-6 flex items-center justify-between">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                    YOUR PATH TO GETTING IT DONE
                  </span>
                  <span className="inline-block h-2 w-2 rounded-full bg-success" aria-hidden="true" />
                </header>

                <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-navy mb-6 text-balance">
                  A little guidance.
                  <br />A big step forward.
                </h2>

                <div className="flex flex-col gap-5 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-dot text-white">
                      <Search className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-title text-[16px] font-semibold text-navy">Find the right service</h3>
                      <p className="font-body text-[13px] text-grey">A starting point that fits your needs</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-surface-tint text-primary border border-light-outline-variant">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-title text-[16px] font-semibold text-navy">Get your documents ready</h3>
                      <p className="font-body text-[13px] text-grey">A checklist, not a guessing game</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-success">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-title text-[16px] font-semibold text-navy">Apply with confidence</h3>
                      <p className="font-body text-[13px] text-grey">Clear steps. Fewer surprises.</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-md bg-light-success-container px-4 py-3 text-light-on-success-container">
                  <ShieldCheck className="h-[18px] w-[18px] text-success shrink-0" aria-hidden="true" />
                  <span className="font-body text-[13px]">Your information stays in your browser.</span>
                </div>
              </article>

              {/* Floating Bottom Callout */}
              <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-right-4 flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 shadow-lg">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-success">
                  <Check className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-label text-[14px] font-semibold text-navy">Clarity at every step</p>
                  <p className="font-body text-[13px] text-grey">You&apos;ve got a path. We&apos;ll help you follow it.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Core Citizen Services Section */}
      <section className="py-16 border-t border-light-outline-variant bg-light-surface">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                INDIA-WIDE CITIZEN SERVICES
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] md:text-[36px] md:leading-[44px] tracking-[-0.6px] font-bold text-navy mt-1">
                Five essential services, mapped end-to-end
              </h2>
              <p className="font-body text-[14px] leading-[22px] text-grey mt-2 max-w-prose">
                Tailored to all 28 States and 8 Union Territories, with full district-level demonstration data for
                Himachal Pradesh.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
            >
              <span>View all services</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICE_LIST.map((svc) => {
              const badgeClasses =
                svc.badgeVariant === 'success'
                  ? 'bg-light-success-container text-light-on-success-container'
                  : 'bg-light-primary-container text-light-on-primary-container';
              const footerSummary =
                svc.id === 'income'
                  ? '7–15 days · Tehsil / e-District'
                  : svc.id === 'caste'
                    ? '10–21 days · SDM / Tehsil'
                    : svc.id === 'pan'
                      ? '48 hrs e-PAN · ₹107'
                      : svc.id === 'dl'
                        ? 'LL + 30 days · District RTO'
                        : '15–30 days · ₹1,500';
              const badgeLabel =
                svc.id === 'dl'
                  ? 'Parivahan / RTO'
                  : svc.id === 'passport'
                    ? 'Central / RPO'
                    : svc.categoryBadge;

              return (
                <article
                  key={svc.id}
                  className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface p-6 transition-colors hover:border-primary/40"
                >
                  <div>
                    <header className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-light-surface-tint text-primary">
                        <ServiceIcon id={svc.id} />
                      </div>
                      <span className={`rounded-full px-2.5 py-1 font-label text-[12px] font-semibold ${badgeClasses}`}>
                        {badgeLabel}
                      </span>
                    </header>
                    <h3 className="font-title text-[18px] font-semibold text-navy mb-1.5">{svc.name}</h3>
                    <p className="font-body text-[14px] leading-[22px] text-grey mb-6">{svc.shortSummary}</p>
                  </div>
                  <footer className="border-t border-light-outline-variant pt-4 flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] font-semibold text-grey tabular-nums">
                      {footerSummary}
                    </span>
                    <button
                      type="button"
                      onClick={() => startNewApplication(svc.id)}
                      className="inline-flex items-center gap-1 font-label text-[14px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                    >
                      <span>Start</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              );
            })}

            {/* Himachal Demo Highlight Card */}
            <article className="flex flex-col justify-between rounded-lg border border-primary/25 bg-light-surface-tint p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface px-3 py-1 font-label text-[12px] font-semibold text-primary mb-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  Live regional demo
                </span>
                <h3 className="font-title text-[18px] font-semibold text-navy mb-2 text-balance">
                  All India &amp; Himachal Pradesh Demo
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-grey mb-6">
                  Select any Indian State or UT, or explore all 12 districts of Himachal Pradesh—from Shimla and Kangra
                  to Lahaul &amp; Spiti.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('state')}
                className="inline-flex items-center justify-center gap-2 rounded bg-primary px-4 py-2.5 text-on-primary font-label text-[14px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span>Choose your state</span>
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* How It Works Band */}
      <section
        id="how-it-works"
        className="py-16 bg-light-surface-container border-t border-light-outline-variant"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-xl mb-10">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
              HOW SEVAPATH WORKS
            </span>
            <h2 className="font-headline text-[28px] leading-[36px] tracking-[-0.4px] font-bold text-navy mt-1">
              From state rules to a print-ready action plan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5 flex flex-col gap-2">
              <span className="font-mono text-[13px] font-medium text-primary">01 · Location</span>
              <h3 className="font-title text-[16px] font-semibold text-navy">Pick state &amp; district</h3>
              <p className="font-body text-[13px] leading-[20px] text-grey">
                Rules, fees, and offices adapt to your local jurisdiction.
              </p>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5 flex flex-col gap-2">
              <span className="font-mono text-[13px] font-medium text-primary">02 · Eligibility</span>
              <h3 className="font-title text-[16px] font-semibold text-navy">Answer smart questions</h3>
              <p className="font-body text-[13px] leading-[20px] text-grey">
                Conditional steps filter out documents you don&apos;t actually need.
              </p>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5 flex flex-col gap-2">
              <span className="font-mono text-[13px] font-medium text-primary">03 · Readiness</span>
              <h3 className="font-title text-[16px] font-semibold text-navy">Avoid rejection traps</h3>
              <p className="font-body text-[13px] leading-[20px] text-grey">
                Spot name mismatches, affidavit errors, and office caveats early.
              </p>
            </div>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface p-5 flex flex-col gap-2">
              <span className="font-mono text-[13px] font-medium text-primary">04 · Roadmap</span>
              <h3 className="font-title text-[16px] font-semibold text-navy">Save &amp; print summary</h3>
              <p className="font-body text-[13px] leading-[20px] text-grey">
                Track progress locally in your browser or print for your visit.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
