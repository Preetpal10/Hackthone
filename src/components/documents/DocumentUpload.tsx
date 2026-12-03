import React, { useState } from 'react';
import { AlertTriangle, FileUp, ShieldCheck, Trash2 } from 'lucide-react';
import { extractDocumentPreviewMetadata } from '../../services/ai/documentExtractionService';
import { detectSensitiveIdPattern } from '../../services/profileService';
import { CitizenDocument, DocumentSampleMetadata, TemporaryUploadPreview } from '../../types';

interface DocumentUploadProps {
  doc: CitizenDocument;
  tempUpload?: TemporaryUploadPreview;
  onTempUploadChange: (preview: TemporaryUploadPreview | null) => void;
  onSaveSampleDetails: (details: DocumentSampleMetadata | undefined) => void;
}

export function DocumentUpload({
  doc,
  tempUpload,
  onTempUploadChange,
  onSaveSampleDetails,
}: DocumentUploadProps) {
  const [consentGiven, setConsentGiven] = useState(tempUpload?.consentGiven ?? false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [privacyError, setPrivacyError] = useState<string | null>(null);
  const [detailsSavedMsg, setDetailsSavedMsg] = useState<string | null>(null);

  const [sampleName, setSampleName] = useState(doc.sampleDetails?.enteredName || '');
  const [sampleDob, setSampleDob] = useState(doc.sampleDetails?.enteredDob || '');
  const [sampleState, setSampleState] = useState(doc.sampleDetails?.enteredState || '');
  const [sampleDistrict, setSampleDistrict] = useState(doc.sampleDetails?.enteredDistrict || '');
  const [samplePin, setSamplePin] = useState(doc.sampleDetails?.enteredPin || '');

  React.useEffect(() => {
    setSampleName(doc.sampleDetails?.enteredName || '');
    setSampleDob(doc.sampleDetails?.enteredDob || '');
    setSampleState(doc.sampleDetails?.enteredState || '');
    setSampleDistrict(doc.sampleDetails?.enteredDistrict || '');
    setSamplePin(doc.sampleDetails?.enteredPin || '');
    setDetailsSavedMsg(null);
    setPrivacyError(null);
  }, [doc.id, doc.sampleDetails]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!consentGiven) {
      setPrivacyError('Please confirm the explicit consent checkbox before attaching a temporary memory preview.');
      e.target.value = '';
      return;
    }
    setPrivacyError(null);
    const preview: TemporaryUploadPreview = {
      docId: doc.id,
      fileName: file.name,
      fileSizeKb: Math.max(1, Math.round(file.size / 1024)),
      fileType: file.type || 'document/preview',
      consentGiven: true,
    };
    onTempUploadChange(preview);
    const extraction = await extractDocumentPreviewMetadata(file.name, consentGiven);
    setAiMessage(extraction.message);
    e.target.value = '';
  };

  const handleSaveDetails = () => {
    const combined = `${sampleName} ${sampleState} ${sampleDistrict} ${samplePin}`;
    const sensitive = detectSensitiveIdPattern(combined);
    if (sensitive) {
      setPrivacyError(sensitive);
      setDetailsSavedMsg(null);
      return;
    }
    setPrivacyError(null);
    const hasAny = sampleName.trim() || sampleDob.trim() || sampleState.trim() || sampleDistrict.trim() || samplePin.trim();
    onSaveSampleDetails(
      hasAny
        ? {
            enteredName: sampleName.trim() || undefined,
            enteredDob: sampleDob.trim() || undefined,
            enteredState: sampleState.trim() || undefined,
            enteredDistrict: sampleDistrict.trim() || undefined,
            enteredPin: samplePin.trim() || undefined,
            extractionSource: 'manual',
            confirmedByUser: true,
          }
        : undefined
    );
    setDetailsSavedMsg(hasAny ? 'Check details saved for Early Mistake Finder.' : 'Check details cleared.');
  };

  return (
    <div className="mt-4 rounded-lg border border-light-outline-variant bg-light-surface-container p-4 flex flex-col gap-4">
      <div className="flex items-start gap-2.5 text-light-on-success-container bg-light-success-container/70 rounded-md p-3">
        <ShieldCheck className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-body text-[12px] leading-[18px]">
          <strong>Temporary Memory-Only Simulation:</strong> Uploaded document previews stay strictly in temporary
          browser memory for prototype testing — they are NEVER uploaded to servers or written to LocalStorage. Never
          enter actual Aadhaar, PAN, or Passport numbers.
        </p>
      </div>

      {privacyError && (
        <div role="alert" className="rounded-md border border-error/40 bg-light-error-container p-3 flex items-start gap-2 text-light-on-error-container">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-body text-[12px]">{privacyError}</p>
        </div>
      )}

      {/* Explicit Consent + Optional Temp Upload */}
      <div className="flex flex-col gap-2.5">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={consentGiven}
            onChange={(e) => {
              setConsentGiven(e.target.checked);
              if (!e.target.checked && tempUpload) {
                onTempUploadChange(null);
              }
            }}
            className="mt-0.5 h-4 w-4 accent-primary"
          />
          <span className="font-body text-[12px] text-navy">
            Explicit Consent: I understand this preview stays only in temporary browser memory and will not be sent to
            servers or persisted in LocalStorage.
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <label
            className={`inline-flex items-center gap-2 rounded border px-3.5 py-2 font-label text-[12px] font-semibold transition-colors ${
              consentGiven
                ? 'border-primary bg-light-surface text-primary hover:bg-light-surface-tint cursor-pointer'
                : 'border-light-outline bg-light-surface-container-low text-grey cursor-not-allowed'
            }`}
          >
            <FileUp className="h-4 w-4" aria-hidden="true" />
            <span>Attach Temporary File Preview (Optional)</span>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              disabled={!consentGiven}
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          {tempUpload && (
            <div className="inline-flex items-center gap-2 rounded-full bg-light-primary-container px-3 py-1 font-body text-[12px] text-light-on-primary-container">
              <span>
                In Memory: {tempUpload.fileName} ({tempUpload.fileSizeKb} KB)
              </span>
              <button
                type="button"
                onClick={() => onTempUploadChange(null)}
                aria-label="Remove temporary memory preview"
                className="text-error hover:opacity-80 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {aiMessage && (
          <p className="font-body text-[12px] text-primary bg-light-surface-tint rounded px-3 py-2 border border-primary/20">
            {aiMessage}
          </p>
        )}
      </div>

      {/* Sample / Manual Consistency Metadata */}
      <div className="border-t border-light-outline-variant pt-3">
        <p className="font-label text-[12px] font-semibold text-navy mb-1">
          Document Pre-Check Details (Optional — Tests Mistake Finder Consistency)
        </p>
        <p className="font-body text-[12px] text-grey mb-3">
          Enter how your Name, DOB, or Address appears on this document (e.g. &ldquo;Rahul S.&rdquo;) to test name/PIN
          variation detection.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-semibold text-grey">Name on Document</span>
            <input
              type="text"
              value={sampleName}
              onChange={(e) => setSampleName(e.target.value)}
              placeholder="e.g., Rahul S."
              className="rounded border border-light-outline bg-light-surface px-3 py-1.5 font-body text-[13px] text-navy focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-semibold text-grey">DOB on Document</span>
            <input
              type="date"
              value={sampleDob}
              onChange={(e) => setSampleDob(e.target.value)}
              className="rounded border border-light-outline bg-light-surface px-3 py-1.5 font-body text-[13px] text-navy focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-semibold text-grey">PIN Code on Document</span>
            <input
              type="text"
              maxLength={6}
              value={samplePin}
              onChange={(e) => setSamplePin(e.target.value.replace(/[^\d]/g, '').slice(0, 6))}
              placeholder="e.g., 171006"
              className="rounded border border-light-outline bg-light-surface px-3 py-1.5 font-mono text-[13px] text-navy focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-semibold text-grey">State on Document</span>
            <input
              type="text"
              value={sampleState}
              onChange={(e) => setSampleState(e.target.value)}
              placeholder="e.g., Himachal Pradesh"
              className="rounded border border-light-outline bg-light-surface px-3 py-1.5 font-body text-[13px] text-navy focus:border-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-semibold text-grey">District on Document</span>
            <input
              type="text"
              value={sampleDistrict}
              onChange={(e) => setSampleDistrict(e.target.value)}
              placeholder="e.g., Shimla"
              className="rounded border border-light-outline bg-light-surface px-3 py-1.5 font-body text-[13px] text-navy focus:border-primary focus:outline-none"
            />
          </label>
          <div className="flex items-end">
            <button
              type="button"
              onClick={handleSaveDetails}
              className="w-full rounded bg-navy px-3.5 py-2 font-label text-[12px] font-semibold text-white hover:opacity-95 cursor-pointer"
            >
              Save Check Details
            </button>
          </div>
        </div>
        {detailsSavedMsg && (
          <p className="mt-2 font-body text-[12px] font-medium text-light-on-success-container">
            {detailsSavedMsg}
          </p>
        )}
      </div>
    </div>
  );
}
