import { PreferredLanguage, ServiceId } from '../../types';
import { ENABLE_AI_DOCUMENT_ASSISTANT } from './aiService';

export interface MultilingualGuidanceResponse {
  available: boolean;
  language: PreferredLanguage;
  text: string;
}

/**
 * Placeholder interface for future EN / HI / PA AI explanation guidance.
 */
export function getAiMultilingualExplanation(
  serviceId: ServiceId,
  language: PreferredLanguage
): MultilingualGuidanceResponse {
  if (!ENABLE_AI_DOCUMENT_ASSISTANT) {
    return {
      available: false,
      language,
      text: `Multilingual AI explanations (${language}) for ${serviceId} are coming soon. Deterministic English checklists and portal rules remain active.`,
    };
  }
  return {
    available: true,
    language,
    text: '',
  };
}
