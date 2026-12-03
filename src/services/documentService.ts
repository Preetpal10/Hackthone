import { CitizenDocument, DocumentCategory, DocumentSampleMetadata } from '../types';

export const DOCUMENT_CATEGORY_LABELS: Record<DocumentCategory, { title: string; subtitle: string }> = {
  identity: {
    title: 'Identity Proof',
    subtitle: 'Confirm document availability only — never enter Aadhaar, PAN, or Passport numbers.',
  },
  address: {
    title: 'Address / Residence Proof',
    subtitle: 'Verifies residential jurisdiction (Permanent or Current address).',
  },
  dob: {
    title: 'Age / Date of Birth Proof',
    subtitle: 'Used for PAN, Driving Licence age eligibility, and Passport DOB/Non-ECR checks.',
  },
  income: {
    title: 'Income Proof',
    subtitle: 'Required for Income Certificate and conditional OBC Non-Creamy Layer / EWS workflows.',
  },
  caste: {
    title: 'Category / Caste Proof',
    subtitle: 'Supporting family lineage, Parivar Register, or community evidence for SC / ST / OBC.',
  },
};

export function isDocumentExpired(doc: CitizenDocument): boolean {
  if (doc.status === 'Expired') return true;
  if (doc.expiryDate && /^\d{4}-\d{2}-\d{2}$/.test(doc.expiryDate)) {
    const todayIso = new Date().toISOString().slice(0, 10);
    return doc.expiryDate < todayIso;
  }
  return false;
}

export function sanitizeSampleMetadataForStorage(
  details?: DocumentSampleMetadata
): DocumentSampleMetadata | undefined {
  if (!details) return undefined;
  return {
    enteredName: details.enteredName?.trim() || undefined,
    enteredFatherName: details.enteredFatherName?.trim() || undefined,
    enteredDob: details.enteredDob?.trim() || undefined,
    enteredState: details.enteredState?.trim() || undefined,
    enteredDistrict: details.enteredDistrict?.trim() || undefined,
    enteredPin: details.enteredPin?.trim() || undefined,
    extractionSource: details.extractionSource || 'manual',
    confirmedByUser: Boolean(details.confirmedByUser),
  };
}

export function getDocumentSummaryCounts(documents: CitizenDocument[]) {
  return {
    available: documents.filter((d) => d.status === 'Available' && !isDocumentExpired(d)).length,
    notAvailable: documents.filter((d) => d.status === 'Not Available').length,
    needsVerification: documents.filter((d) => d.status === 'Needs Verification').length,
    expired: documents.filter((d) => isDocumentExpired(d)).length,
    notApplicable: documents.filter((d) => d.status === 'Not Applicable').length,
  };
}
