import { CitizenDocument, CitizenProfile } from '../../types';
import { ENABLE_AI_DOCUMENT_ASSISTANT } from './aiService';

export interface AiComparisonNote {
  available: boolean;
  advisoryNotice: string;
}

/**
 * Future advisory AI comparison layer.
 * Deterministic mistakeFinderService remains authoritative and active even when false.
 */
export function runAiAdvisoryComparison(
  _profile: CitizenProfile,
  _documents: CitizenDocument[]
): AiComparisonNote {
  if (!ENABLE_AI_DOCUMENT_ASSISTANT) {
    return {
      available: false,
      advisoryNotice:
        'AI semantic comparison is coming soon. All profile and document checks are currently performed by the deterministic SevaPath Early Mistake Finder.',
    };
  }
  return {
    available: true,
    advisoryNotice: 'Advisory comparison active.',
  };
}
