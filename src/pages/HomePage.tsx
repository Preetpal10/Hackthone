import {
  ArrowRight,
  BadgeCheck,
  Car,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  ExternalLink,
  FileCheck2,
  Globe,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { SERVICE_LIST } from '../data/sevapathData';
import { ServiceId } from '../types';

function ServiceIcon({ id }: { id: ServiceId }) {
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

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Create Your Profile',
    description: 'Save your basic biodata and residential jurisdiction once in your browser workspace.',
  },
  {
    step: '02',
    title: 'Select Your Service',
    description: 'Choose from verified central or state citizen services across India.',
  },
  {
    step: '03',
    title: 'Answer Relevant Questions',
    description: 'Answer tailored eligibility questions with profile details pre-filled automatically.',
  },
  {
    step: '04',
    title: 'Check Your Documents',
    description: 'Confirm document availability and catch missing proofs or mismatches early.',
  },
  {
    step: '05',
    title: 'Apply with Confidence',
    description: 'Follow your step-by-step roadmap to the official government portal.',
  },
];

const VALUE_PILLARS = [
  {
    icon: ClipboardCheck,
    title: 'Personalized guidance',
    description: 'Questions adapt to your state, district, age, and category without mixing rules.',
  },
  {
    icon: FileCheck2,
    title: 'Document readiness',
    description: 'See required versus conditional proofs clearly before visiting a centre or portal.',
  },
  {
    icon: ShieldAlert,
    title: 'Early mistake detection',
    description: 'Spot spelling mismatches, expired proofs, and missing prerequisites before submission.',
  },
  {
    icon: ExternalLink,
    title: 'Official source links',
    description: 'Direct links to HimSeva, Sarathi Parivahan, Income Tax India, and Passport Seva.',
  },
];

export function HomePage() {
  const { navigate, startServiceFromCatalog } = useSevaPath();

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
      <section className="bg-light-surface border-b border-light-outline-variant py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <h1 className="font-display text-[34px] leading-[40px] md:text-[52px] md:leading-[58px] tracking-[-1px] font-bold text-navy text-balance">
              Government Services, Made Simpler.
            </h1>

            <p className="max-w-xl font-body text-[17px] leading-[27px] text-light-on-surface-variant text-pretty">
              Your personal guide to government services. Understand requirements, prepare documents and identify
              possible mistakes before applying.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('explore')}
                className="sp-btn-primary px-6 py-3 text-[15px]"
              >
                <span>Find My Service</span>
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="sp-btn-secondary px-6 py-3 text-[15px]"
              >
                <span>See How It Works</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('ai-assistant')}
                className="sp-btn-soft px-5 py-3 text-[15px]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Ask AI Advisor</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[13px] text-grey">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success shrink-0" aria-hidden="true" />
                <span>All 28 States &amp; 8 Union Territories</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-success shrink-0" aria-hidden="true" />
                <span>Privacy-first · No Aadhaar or PAN numbers collected</span>
              </span>
            </div>
          </div>

          {/* Right Column: Clean Structured Preparation Preview */}
          <div className="lg:col-span-5">
            <div className="sp-card p-6 sm:p-7 bg-light-surface-container/60">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-light-outline-variant">
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-grey">
                  CITIZEN PREPARATION FLOW
                </span>
                <span className="font-mono text-[11px] font-medium text-primary">5 CORE STEPS</span>
              </div>

              <ol className="mt-5 flex flex-col gap-4">
                <li className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-primary-container font-mono text-[12px] font-semibold text-primary">
                    1
                  </span>
                  <div>
                    <p className="font-title text-[14px] font-semibold text-navy">Single Citizen Profile</p>
                    <p className="font-body text-[13px] text-grey">Reuse biodata and jurisdiction across every service</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-primary-container font-mono text-[12px] font-semibold text-primary">
                    2
                  </span>
                  <div>
                    <p className="font-title text-[14px] font-semibold text-navy">Document Readiness Vault</p>
                    <p className="font-body text-[13px] text-grey">Track required vs conditional proofs cleanly</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-success-container font-mono text-[12px] font-semibold text-light-on-success-container">
                    3
                  </span>
                  <div>
                    <p className="font-title text-[14px] font-semibold text-navy">Early Mistake Finder</p>
                    <p className="font-body text-[13px] text-grey">Check mismatches and missing criteria before submitting</p>
                  </div>
                </li>
              </ol>

              <div className="mt-6 pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                <span className="font-body text-[12px] text-grey">Stays locally in your browser</span>
                <button
                  type="button"
                  onClick={() => navigate('my-applications')}
                  className="font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
                >
                  Open Dashboard →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 — Government Services */}
      <section className="py-16 bg-light-surface-container">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
                GOVERNMENT SERVICES
              </span>
              <h2 className="font-headline text-[26px] leading-[34px] md:text-[32px] md:leading-[40px] tracking-[-0.5px] font-bold text-navy mt-1">
                Explore Supported Citizen Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-primary hover:underline cursor-pointer shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_LIST.map((svc) => (
              <article
                key={svc.id}
                className="sp-card p-6 flex flex-col justify-between transition-colors hover:border-primary/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-light-surface-tint text-primary">
                      <ServiceIcon id={svc.id} />
                    </div>
                    <span className="rounded-md bg-light-surface-container px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-surface-variant border border-light-outline-variant">
                      {svc.category === 'state' ? 'State & District' : 'Central Govt'}
                    </span>
                  </div>
                  <h3 className="font-title text-[18px] font-semibold text-navy mb-1.5">{svc.name}</h3>
                  <p className="font-body text-[14px] leading-[22px] text-grey mb-6">{svc.shortSummary}</p>
                </div>

                <div className="border-t border-light-outline-variant pt-4 flex items-center justify-between gap-3">
                  <span className="font-body text-[12px] text-grey truncate">{svc.issuingOffice}</span>
                  <button
                    type="button"
                    onClick={() => startServiceFromCatalog(svc.id, 'service')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-light-outline bg-light-surface px-3.5 py-1.5 font-label text-[13px] font-semibold text-primary hover:bg-light-surface-tint shrink-0 cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}

            {/* Jurisdiction Coverage Card */}
            <article className="sp-card p-6 flex flex-col justify-between bg-light-surface-tint/60 border-primary/20">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-light-primary-container text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-md bg-light-success-container px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-success-container">
                    Verified Demo: HP
                  </span>
                </div>
                <h3 className="font-title text-[18px] font-semibold text-navy mb-1.5">
                  All 28 States &amp; 8 UTs
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-grey mb-6">
                  Verified 12-district demo in Himachal Pradesh plus Punjab, Haryana, and Delhi rules. Other regions show
                  coverage notices.
                </p>
              </div>
              <div className="border-t border-light-outline-variant pt-4 flex items-center justify-between gap-3">
                <span className="font-body text-[12px] text-grey">Check your location</span>
                <button
                  type="button"
                  onClick={() => navigate('state')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 font-label text-[13px] font-semibold text-white hover:bg-[#1E46B8] shrink-0 cursor-pointer"
                >
                  <span>Select State</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 2 — How SevaPath Works */}
      <section id="how-it-works" className="py-16 bg-light-surface border-t border-light-outline-variant">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl mb-10">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              HOW SEVAPATH WORKS
            </span>
            <h2 className="font-headline text-[26px] leading-[34px] md:text-[32px] md:leading-[40px] tracking-[-0.5px] font-bold text-navy mt-1">
              Five steps from profile setup to confident submission
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="sp-card p-5 flex flex-col gap-2 bg-light-surface-container/50">
                <span className="font-mono text-[12px] font-semibold text-primary tabular-nums">
                  STEP {item.step}
                </span>
                <h3 className="font-title text-[16px] font-semibold text-navy">{item.title}</h3>
                <p className="font-body text-[13px] leading-[20px] text-grey">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Why Use SevaPath? */}
      <section className="py-16 bg-light-surface-container border-t border-light-outline-variant">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl mb-10">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              WHY USE SEVAPATH?
            </span>
            <h2 className="font-headline text-[26px] leading-[34px] md:text-[32px] md:leading-[40px] tracking-[-0.5px] font-bold text-navy mt-1">
              Built for clarity before you visit any portal or office
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="sp-card p-6 flex flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-light-surface-tint text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-[16px] font-semibold text-navy">{pillar.title}</h3>
                  <p className="font-body text-[13px] leading-[20px] text-grey">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 — Trust and Disclaimer */}
      <section className="py-10 bg-light-surface border-t border-light-outline-variant">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                SEVAPATH provides application guidance. Final eligibility, document acceptance and approval are
                determined by the relevant government authority.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="sp-btn-secondary text-[13px] px-4 py-2 shrink-0"
            >
              <span>Open My Profile</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
