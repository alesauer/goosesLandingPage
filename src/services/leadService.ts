import { SITE_CONFIG } from '@/config/site';

export type LeadFlow = 'educacao' | 'consultoria' | 'produtos' | 'conteudos';

export interface LeadSubmissionPayload {
  flow: LeadFlow;
  name: string;
  email: string;
  organization?: string;
  organizationType?: string;
  interestArea?: string;
  message: string;
  sourcePath: string;
  submittedAt: string;
}

export interface LeadSubmissionResult {
  ok: boolean;
  mode: 'email' | 'webhook';
  referenceId: string;
}

/**
 * Envia o lead para o endpoint configurado (webhook externo, API base ou /api/send-lead via Resend).
 */
export async function submitLead(
  data: Omit<LeadSubmissionPayload, 'submittedAt'>,
): Promise<LeadSubmissionResult> {
  const payload: LeadSubmissionPayload = {
    ...data,
    submittedAt: new Date().toISOString(),
  };

  const referenceId = `GS-${Date.now().toString(36).toUpperCase()}`;
  const customEndpoint =
    SITE_CONFIG.integrations.crmWebhookUrl ||
    (SITE_CONFIG.integrations.apiBaseUrl
      ? `${SITE_CONFIG.integrations.apiBaseUrl.replace(/\/$/, '')}/leads`
      : '');
  const endpoint = customEndpoint || '/api/send-lead';

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ referenceId, ...payload }),
  });

  if (!response.ok) {
    const errBody = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(
      errBody?.error ||
        'Não foi possível enviar sua mensagem agora. Tente novamente em instantes.',
    );
  }

  return { ok: true, mode: customEndpoint ? 'webhook' : 'email', referenceId };
}
