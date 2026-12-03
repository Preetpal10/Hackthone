import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { isDocumentExpired } from '../../services/documentService';
import {
  CitizenDocument,
  DocumentSampleMetadata,
  DocumentStatus,
  TemporaryUploadPreview,
} from '../../types';
import { DocumentStatusBadge } from './DocumentStatusBadge';
import { DocumentUpload } from './DocumentUpload';

const STATUS_OPTIONS: { value: DocumentStatus; label: string }[] = [
  { value: 'Available', label: 'Available' },
  { value: 'Not Available', label: 'Missing' },
  { value: 'Needs Verification', label: 'Needs Verification' },
  { value: 'Expired', label: 'Expired' },
  { value: 'Not Applicable', label: 'Not Applicable' },
];

interface DocumentSelectorProps {
  doc: CitizenDocument;
  tempUpload?: TemporaryUploadPreview;
  onStatusChange: (status: DocumentStatus, extra?: { expiryDate?: string; notes?: string }) => void;
  onTempUploadChange: (preview: TemporaryUploadPreview | null) => void;
  onSaveSampleDetails: (details: DocumentSampleMetadata | undefined) => void;
}

export function DocumentSelector({
  doc,
  tempUpload,
  onStatusChange,
  onTempUploadChange,
  onSaveSampleDetails,
}: DocumentSelectorProps) {
  const [expanded, setExpanded] = useState(Boolean(doc.sampleDetails?.enteredName));
  const expired = isDocumentExpired(doc);

  return (
    <article className="sp-card p-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-title text-[15px] font-semibold text-navy">{doc.name}</h3>
            <DocumentStatusBadge status={doc.status} isExpiredOverride={expired} />
          </div>
          <p className="font-body text-[13px] text-grey mt-1">{doc.description}</p>
          {doc.sampleDetails?.enteredName && (
            <p className="font-mono text-[12px] text-primary mt-1.5">
              Consistency check fields: Name &ldquo;{doc.sampleDetails.enteredName}&rdquo;
              {doc.sampleDetails.enteredDob ? ` · DOB ${doc.sampleDetails.enteredDob}` : ''}
              {doc.sampleDetails.enteredPin ? ` · PIN ${doc.sampleDetails.enteredPin}` : ''}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <label className="flex flex-col gap-1">
            <span className="sr-only">Document status for {doc.name}</span>
            <select
              value={doc.status}
              onChange={(e) => onStatusChange(e.target.value as DocumentStatus)}
              aria-label={`Status for ${doc.name}`}
              className="rounded-lg border border-light-outline bg-light-surface px-3 py-2 font-label text-[12px] font-semibold text-navy focus:border-primary focus:outline-none cursor-pointer"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-1.5 rounded-lg border border-light-outline px-2.5 py-1.5 bg-light-surface-container">
            <span className="font-label text-[11px] font-semibold text-grey">Expiry:</span>
            <input
              type="date"
              value={doc.expiryDate || ''}
              onChange={(e) => onStatusChange(doc.status, { expiryDate: e.target.value || undefined })}
              aria-label={`Expiry date for ${doc.name}`}
              className="bg-transparent font-mono text-[12px] text-navy focus:outline-none"
            />
          </label>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-light-outline bg-light-surface px-3 py-2 font-label text-[12px] font-semibold text-primary hover:bg-light-surface-tint cursor-pointer"
          >
            <span>{expanded ? 'Hide details' : 'Check details'}</span>
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {expanded && (
        <DocumentUpload
          doc={doc}
          tempUpload={tempUpload}
          onTempUploadChange={onTempUploadChange}
          onSaveSampleDetails={onSaveSampleDetails}
        />
      )}
    </article>
  );
}
