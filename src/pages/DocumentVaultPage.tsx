import { ArrowLeft, ArrowRight, ShieldAlert, ShieldCheck, UserCheck } from 'lucide-react';
import { CitizenAuthGate } from '../components/CitizenAuthGate';
import { DocumentVault } from '../components/documents/DocumentVault';
import { useSevaPath } from '../context/SevaPathContext';
import { getDocumentSummaryCounts } from '../services/documentService';

export function DocumentVaultPage() {
  const {
    isLoggedIn,
    activeAccount,
    documents,
    temporaryUploads,
    updateDocumentStatus,
    updateDocumentSampleDetails,
    setTemporaryUpload,
    navigate,
  } = useSevaPath();

  if (!isLoggedIn) {
    return <CitizenAuthGate sectionTitle="My Documents" />;
  }

  const counts = getDocumentSummaryCounts(documents);

  return (
    <main className="flex-1 py-10">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-light-outline-variant pb-6">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-primary">
              MY DOCUMENTS
            </span>
            <h1 className="font-headline text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] tracking-[-0.5px] font-bold text-navy mt-1">
              Document Readiness &amp; Vault
            </h1>
            <p className="font-body text-[15px] leading-[24px] text-grey mt-1.5 max-w-2xl">
              Track self-reported document availability for <strong className="text-navy">{activeAccount.label}</strong>.
              Official document acceptance is verified only by the issuing government department.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="sp-btn-secondary px-4 py-2 text-[13px]"
            >
              <UserCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>My Profile</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('mistake-finder')}
              className="sp-btn-primary px-5 py-2 text-[13px]"
            >
              <span>Check Possible Mistakes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Summary Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
          <div className="sp-card p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Available</span>
            <p className="font-headline text-[24px] font-bold text-light-on-success-container tabular-nums mt-0.5">
              {counts.available}
            </p>
          </div>
          <div className="sp-card p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Missing</span>
            <p className="font-headline text-[24px] font-bold text-light-on-warning-container tabular-nums mt-0.5">
              {counts.notAvailable}
            </p>
          </div>
          <div className="sp-card p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Needs Verification</span>
            <p className="font-headline text-[24px] font-bold text-navy tabular-nums mt-0.5">
              {counts.needsVerification}
            </p>
          </div>
          <div className="sp-card p-4">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Expired</span>
            <p className="font-headline text-[24px] font-bold text-light-on-error-container tabular-nums mt-0.5">
              {counts.expired}
            </p>
          </div>
          <div className="sp-card p-4 col-span-2 sm:col-span-1">
            <span className="font-label text-[11px] font-semibold uppercase text-grey">Not Applicable</span>
            <p className="font-headline text-[24px] font-bold text-grey tabular-nums mt-0.5">
              {counts.notApplicable}
            </p>
          </div>
        </div>

        {/* Citizen Self-Reported vs Official Verification Distinction */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="sp-card bg-light-success-container/50 p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-[13px] text-light-on-success-container">
              <strong>Citizen-Reported Readiness Only:</strong> Temporary preview files never leave your browser or
              replace official authority verification.
            </p>
          </div>
          <div className="sp-card bg-light-surface p-4 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-[13px] text-grey">
              <strong className="text-navy">No ID Numbers Collected:</strong> Never enter Aadhaar, PAN, Passport, or
              bank numbers in notes or fields.
            </p>
          </div>
        </div>

        <DocumentVault
          documents={documents}
          temporaryUploads={temporaryUploads}
          onStatusChange={updateDocumentStatus}
          onTempUploadChange={setTemporaryUpload}
          onSaveSampleDetails={updateDocumentSampleDetails}
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-6">
          <button type="button" onClick={() => navigate('review')} className="sp-btn-secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Answer Review</span>
          </button>
          <button type="button" onClick={() => navigate('mistake-finder')} className="sp-btn-primary px-6">
            <span>Next: Application Health Check</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}
