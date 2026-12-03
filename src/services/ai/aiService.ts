import {
  AiAssistantStatus,
  AiCitizenAdvisorRequest,
  AiCitizenAdvisorResponse,
  AiEarlyWarningRequest,
  AiEarlyWarningResponse,
} from '../../types';

/**
 * Client-side raw document OCR remains disabled by default until explicit user upload consent.
 * Server-side AI Citizen Advisor & AI Early Warning run securely via /api/ai/* using MY_GEMINI_API_KEY.
 */
export const ENABLE_AI_DOCUMENT_ASSISTANT = false;

export class AiApiError extends Error {
  readonly code?: string;
  readonly status: number;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'AiApiError';
    this.status = status;
    this.code = code;
  }
}

export async function checkAiServerHealth(): Promise<{ status: string; aiConfigured: boolean }> {
  const res = await fetch('/api/health');
  if (!res.ok) {
    throw new AiApiError('Unable to check AI service status.', res.status);
  }
  return (await res.json()) as { status: string; aiConfigured: boolean };
}

export async function askAiCitizenAdvisor(
  payload: AiCitizenAdvisorRequest
): Promise<AiCitizenAdvisorResponse> {
  const res = await fetch('/api/ai/advisor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
  if (!res.ok) {
    throw new AiApiError(
      data.error || 'AI Citizen Advisor could not complete your request.',
      res.status,
      data.code
    );
  }
  return data as unknown as AiCitizenAdvisorResponse;
}

export async function fetchAiEarlyWarningAnalysis(
  payload: AiEarlyWarningRequest
): Promise<AiEarlyWarningResponse> {
  const res = await fetch('/api/ai/early-warning', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
  if (!res.ok) {
    throw new AiApiError(
      data.error || 'AI Early Warning verification could not complete your request.',
      res.status,
      data.code
    );
  }
  return data as unknown as AiEarlyWarningResponse;
}

export function getAiAssistantStatus(): AiAssistantStatus {
  return {
    enabled: true,
    modeLabel: 'Server-Side Gemini AI Active · Grounded Knowledge Base',
    headline: 'SEVAPATH AI Citizen Advisor & Early Warning',
    capabilities: [
      {
        title: 'AI Citizen Advisor',
        description:
          'Understands your citizen problem, selects the right service, summarizes eligibility and required documents, and links directly to SEVAPATH workflows.',
      },
      {
        title: 'AI Early Warning Verification',
        description:
          'Synthesizes missing documents, potential mismatches, expired proofs, and conditional rules against verified requirements.',
      },
      {
        title: 'Shared Verified Knowledge Base',
        description:
          'Every AI response is strictly grounded in SEVAPATH’s verified state and central government requirements without inventing unverified claims.',
      },
    ],
    privacyRules: [
      'API keys stay strictly on the server and are never exposed in the browser.',
      'Aadhaar, PAN, and Passport numbers are automatically blocked from AI prompts.',
      'AI provides preparation guidance only — official portals and authorities make final decisions.',
    ],
  };
}
