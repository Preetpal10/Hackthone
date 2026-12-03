import { AiAssistantStatus } from '../../types';

/**
 * Future AI integration feature flag.
 * Must remain false while running in deterministic rule-based mode without backend AI keys.
 */
export const ENABLE_AI_DOCUMENT_ASSISTANT = false;

export function getAiAssistantStatus(): AiAssistantStatus {
  if (!ENABLE_AI_DOCUMENT_ASSISTANT) {
    return {
      enabled: false,
      modeLabel: 'Coming Soon · Rule-Based Engine Active',
      headline: 'AI Document Assistant – Coming Soon',
      capabilities: [
        {
          title: 'Document OCR Reading',
          description:
            'Automatic extraction of citizen name, date of birth, and residential address directly from uploaded document previews.',
        },
        {
          title: 'Automated Profile vs Document Comparison',
          description:
            'Semantic cross-checking of Citizen Profile fields against multiple government proofs before portal submission.',
        },
        {
          title: 'Smart Name-Variation Detection',
          description:
            'Regional spelling, middle-name, and initial pattern analysis across Indian names and certificates.',
        },
        {
          title: 'Guided Document Explanation',
          description:
            'Plain-language summary of why a specific Tehsil, RTO, or Passport Seva document is required for your category.',
        },
        {
          title: 'Multilingual Guidance (English / Hindi / Punjabi)',
          description:
            'Localized checklist explanations and rejection prevention tips aligned with your Preferred Language.',
        },
      ],
      privacyRules: [
        'Explicit citizen consent is required before reading any temporary uploaded preview.',
        'No raw identity documents, Aadhaar/PAN/Passport numbers, or uploaded files are stored permanently in LocalStorage or sent to AI APIs while disabled.',
        'The deterministic SevaPath Early Mistake Finder remains 100% functional without any AI calls.',
      ],
    };
  }

  return {
    enabled: true,
    modeLabel: 'AI Assistant Enabled',
    headline: 'AI Document Assistant',
    capabilities: [],
    privacyRules: [],
  };
}
