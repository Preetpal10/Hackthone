import { DocumentSampleMetadata } from '../../types';
import { ENABLE_AI_DOCUMENT_ASSISTANT } from './aiService';

export interface ExtractionPreviewResult {
  mode: 'disabled' | 'simulated_mock';
  message: string;
  extractedMetadata?: DocumentSampleMetadata;
}

/**
 * Modular interface for future OCR / Gemini Vision extraction.
 * Executes zero network or AI API calls when ENABLE_AI_DOCUMENT_ASSISTANT is false.
 */
export async function extractDocumentPreviewMetadata(
  fileName: string,
  consentGiven: boolean
): Promise<ExtractionPreviewResult> {
  if (!consentGiven) {
    return {
      mode: 'disabled',
      message: 'Explicit citizen consent is required before inspecting temporary file metadata.',
    };
  }

  if (!ENABLE_AI_DOCUMENT_ASSISTANT) {
    return {
      mode: 'disabled',
      message:
        `AI Document OCR is disabled ("AI Document Assistant – Coming Soon"). Temporary preview "${fileName}" stays in memory only — enter sample Name / DOB / State / PIN manually below to test Mistake Finder checks.`,
    };
  }

  return {
    mode: 'simulated_mock',
    message: 'AI extraction enabled.',
    extractedMetadata: {
      extractionSource: 'simulated_mock',
      confirmedByUser: false,
    },
  };
}
