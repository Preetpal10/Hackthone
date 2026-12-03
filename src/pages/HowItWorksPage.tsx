import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';

const STEPS = [
  {
    num: '01',
    title: 'Create Your Profile',
    description: 'Enter your basic personal details, residential state/district, and occupation once per citizen account.',
  },
  {
    num: '02',
    title: 'Select Your Service',
    description: 'Choose from Income Certificate, Caste Certificate, PAN Card, Driving Licence, or Passport.',
  },
  {
    num: '03',
    title: 'Answer Relevant Questions',
    description: 'Complete conditional questions tailored to your age, category, and state/central rules.',
  },
  {
    num: '04',
    title: 'Check Your Documents',
    description: 'Mark document availability in My Documents and run the Early Mistake Finder before applying.',
  },
  {
    num: '05',
    title: 'Apply with Confidence',
    description: 'Follow your personalized checklist and roadmap directly to the official government portal.',
  },
];

export function HowItWorksPage() {
  const { navigate } = useSevaPath();

  return (
    <main className="flex-1 py-12">
      <div className="mx-auto max-w-[1000px] px-6 flex flex-col gap-10">
        <header>
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
            HOW IT WORKS
          </span>
          <h1 className="font-headline text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] tracking-[-0.6px] font-bold text-navy mt-1 mb-3">
            Clarity Before You Apply
          </h1>
          <p className="font-body text-[16px] leading-[26px] text-grey max-w-2xl">
            SevaPath helps citizens prepare accurate applications and catch missing proofs or inconsistencies before
            visiting Tehsil offices, Lok Mitra Kendras, RTOs, or Passport Seva Kendras.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="sp-card p-6">
            <h2 className="font-title text-[18px] font-semibold text-navy mb-2">
              India-Wide Coverage &amp; Verified Demo State
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-grey">
              All 28 States and 8 Union Territories are listed in the selector, with verified 12-district demonstration
              rules in Himachal Pradesh plus Punjab, Haryana, and Delhi workflows. Unmapped states display an explicit
              Coverage Coming Soon notice.
            </p>
          </article>

          <article className="sp-card p-6">
            <h2 className="font-title text-[18px] font-semibold text-navy mb-2">
              Privacy-First Browser Workspaces
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-grey">
              All profiles, document readiness statuses, and saved applications stay in your browser. SevaPath never
              collects Aadhaar numbers, PAN numbers, Passport numbers, or persistent file uploads.
            </p>
          </article>
        </section>

        <section>
          <h2 className="font-title text-[20px] font-semibold text-navy mb-4">5-Step Preparation Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map((step) => (
              <div key={step.num} className="sp-card p-5 flex flex-col gap-2">
                <span className="font-mono text-[12px] font-semibold text-primary">STEP {step.num}</span>
                <h3 className="font-title text-[15px] font-semibold text-navy">{step.title}</h3>
                <p className="font-body text-[13px] leading-[20px] text-grey">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sp-card p-6 bg-light-surface-container/60 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-body text-[13px] leading-[20px] text-navy">
            SEVAPATH provides application guidance. Final eligibility, document acceptance and approval are determined by
            the relevant government authority.
          </p>
        </section>

        <div className="sp-card p-7 bg-light-surface-tint/60 border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-title text-[18px] font-semibold text-navy">Ready to get started?</h2>
            <p className="font-body text-[14px] text-grey mt-0.5 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
              <span>Select a government service or set up your citizen profile first.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button type="button" onClick={() => navigate('profile')} className="sp-btn-secondary">
              <span>My Profile</span>
            </button>
            <button type="button" onClick={() => navigate('explore')} className="sp-btn-primary">
              <span>Find My Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
