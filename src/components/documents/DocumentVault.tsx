import { useState } from 'react';
import {
  CitizenDocument,
  DocumentCategory,
  DocumentSampleMetadata,
  DocumentStatus,
  TemporaryUploadPreview,
} from '../../types';
import { DocumentSelector } from './DocumentSelector';

interface DocumentVaultProps {
  documents: CitizenDocument[];
  temporaryUploads: Record<string, TemporaryUploadPreview>;
  onStatusChange: (docId: string, status: DocumentStatus, extra?: { expiryDate?: string; notes?: string }) => void;
  onTempUploadChange: (docId: string, preview: TemporaryUploadPreview | null) => void;
  onSaveSampleDetails: (docId: string, details: DocumentSampleMetadata | undefined) => void;
}

const VAULT_CATEGORIES: { id: DocumentCategory; title: string; subtitle: string }[] = [
  {
    id: 'identity',
    title: 'Identity Proof',
    subtitle: 'Confirm document availability only — never enter Aadhaar, PAN, or Passport numbers.',
  },
  {
    id: 'address',
    title: 'Address Proof',
    subtitle: 'Verifies residential jurisdiction (Permanent or Current address).',
  },
  {
    id: 'dob',
    title: 'Date of Birth Proof',
    subtitle: 'Used for PAN, Driving Licence age eligibility, and Passport DOB/Non-ECR checks.',
  },
  {
    id: 'income',
    title: 'Income Proof',
    subtitle: 'Required for Income Certificate and conditional OBC Non-Creamy Layer / EWS workflows.',
  },
  {
    id: 'caste',
    title: 'Caste Supporting Documents',
    subtitle: 'Supporting family lineage, Parivar Register, or community evidence for SC / ST / OBC.',
  },
];

const OTHER_DECLARATION_GUIDANCE = [
  {
    name: 'Form 1 & Form 1A (Driving Licence)',
    detail: 'Form 1 self-declaration applies on Sarathi; Form 1A medical certificate applies conditionally (age 40+ or Transport category).',
  },
  {
    name: 'Minor Consent Declarations (Annexure D / Parent Consent)',
    detail: 'Generated or signed during Passport (Minor) or 16–17 year gearless Driving Licence application.',
  },
  {
    name: 'Passport-Size Photographs & Signature Scan',
    detail: 'Used for offline/hybrid state forms and Protean/UTIITSL PAN applications.',
  },
];

export function DocumentVault({
  documents,
  temporaryUploads,
  onStatusChange,
  onTempUploadChange,
  onSaveSampleDetails,
}: DocumentVaultProps) {
  const [activeCat, setActiveCat] = useState<'all' | DocumentCategory | 'other'>('all');

  const visibleCategories =
    activeCat === 'all'
      ? VAULT_CATEGORIES
      : activeCat === 'other'
        ? []
        : VAULT_CATEGORIES.filter((c) => c.id === activeCat);

  const showOtherSection = activeCat === 'all' || activeCat === 'other';

  return (
    <div className="flex flex-col gap-6">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Document category filter">
        <button
          type="button"
          onClick={() => setActiveCat('all')}
          className={`rounded-lg px-3.5 py-2 font-label text-[12px] font-semibold transition-colors cursor-pointer ${
            activeCat === 'all'
              ? 'bg-navy text-white'
              : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
          }`}
        >
          All Categories ({documents.length})
        </button>
        {VAULT_CATEGORIES.map((cat) => {
          const count = documents.filter((d) => d.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`rounded-lg px-3.5 py-2 font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                activeCat === cat.id
                  ? 'bg-navy text-white'
                  : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
              }`}
            >
              {cat.title} ({count})
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setActiveCat('other')}
          className={`rounded-lg px-3.5 py-2 font-label text-[12px] font-semibold transition-colors cursor-pointer ${
            activeCat === 'other'
              ? 'bg-navy text-white'
              : 'border border-light-outline bg-light-surface text-navy hover:bg-light-surface-container'
          }`}
        >
          Other Documents ({OTHER_DECLARATION_GUIDANCE.length})
        </button>
      </div>

      {/* Grouped Document Sections */}
      {visibleCategories.map((cat) => {
        const catDocs = documents.filter((d) => d.category === cat.id);
        return (
          <section key={cat.id} className="flex flex-col gap-3">
            <div className="border-b border-light-outline-variant pb-2">
              <h2 className="font-title text-[17px] font-semibold text-navy">{cat.title}</h2>
              <p className="font-body text-[13px] text-grey">{cat.subtitle}</p>
            </div>
            {catDocs.map((doc) => (
              <DocumentSelector
                key={doc.id}
                doc={doc}
                tempUpload={temporaryUploads[doc.id]}
                onStatusChange={(status, extra) => onStatusChange(doc.id, status, extra)}
                onTempUploadChange={(preview) => onTempUploadChange(doc.id, preview)}
                onSaveSampleDetails={(details) => onSaveSampleDetails(doc.id, details)}
              />
            ))}
          </section>
        );
      })}

      {/* Other Documents (Portal Forms & Declarations) */}
      {showOtherSection && (
        <section className="flex flex-col gap-3">
          <div className="border-b border-light-outline-variant pb-2">
            <h2 className="font-title text-[17px] font-semibold text-navy">Other Documents</h2>
            <p className="font-body text-[13px] text-grey">
              Service-specific declarations and forms completed during portal submission.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OTHER_DECLARATION_GUIDANCE.map((item) => (
              <div key={item.name} className="sp-card p-4 bg-light-surface">
                <span className="inline-block rounded-md bg-light-surface-container border border-light-outline-variant px-2 py-0.5 font-label text-[10px] font-semibold text-grey mb-2">
                  Service-Specific
                </span>
                <h3 className="font-title text-[14px] font-semibold text-navy">{item.name}</h3>
                <p className="font-body text-[12px] text-grey mt-1 leading-[18px]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
