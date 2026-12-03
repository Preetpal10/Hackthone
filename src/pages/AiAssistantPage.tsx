import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { useSevaPath } from '../context/SevaPathContext';
import { getAiAssistantStatus } from '../services/ai/aiService';

export function AiAssistantPage() {
  const { navigate } = useSevaPath();
  const status = getAiAssistantStatus();

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[960px] px-6 flex flex-col gap-6">
        <div>
          <button
            type="button"
            onClick={() => navigate('mistake-finder')}
            className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-primary hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Application Health Check</span>
          </button>
        </div>

        <section className="sp-card p-7">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-light-primary-container px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-primary-container">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{status.modeLabel}</span>
            </span>
            <span className="rounded-md bg-light-success-container px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-success-container">
              Rule-Based Engine Active
            </span>
          </div>

          <h1 className="font-headline text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy mb-2">
            {status.headline}
          </h1>
          <p className="font-body text-[15px] leading-[24px] text-grey max-w-prose">
            Future versions of SevaPath can connect an optional, consent-based document reading assistant via modular
            interfaces (<code className="font-mono text-[13px] text-navy">ENABLE_AI_DOCUMENT_ASSISTANT = false</code>).
            Today, all eligibility, profile consistency, and document mistake checks execute 100% deterministically in
            your browser without external AI API calls.
          </p>
        </section>

        <div>
          <h2 className="font-title text-[18px] font-semibold text-navy mb-4">Planned Future Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {status.capabilities.map((cap) => (
              <article key={cap.title} className="sp-card p-5">
                <h3 className="font-title text-[16px] font-semibold text-navy mb-1.5">{cap.title}</h3>
                <p className="font-body text-[13px] leading-[20px] text-grey">{cap.description}</p>
              </article>
            ))}
          </div>
        </div>

        <section className="sp-card bg-light-success-container/60 p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <ShieldCheck className="h-5 w-5 text-success shrink-0" aria-hidden="true" />
            <h2 className="font-title text-[16px] font-semibold text-light-on-success-container">
              Privacy &amp; Safety Guarantees
            </h2>
          </div>
          <ul className="flex flex-col gap-2">
            {status.privacyRules.map((rule) => (
              <li key={rule} className="flex items-start gap-2 font-body text-[13px] text-light-on-success-container">
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={() => navigate('documents')} className="sp-btn-secondary">
            Go to My Documents
          </button>
          <button type="button" onClick={() => navigate('mistake-finder')} className="sp-btn-primary">
            <span>Open Application Health Check</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
