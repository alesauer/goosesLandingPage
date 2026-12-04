export interface LeadEmailRequest {
  referenceId?: string;
  flow: 'educacao' | 'consultoria' | 'produtos' | 'conteudos';
  name: string;
  email: string;
  organization?: string;
  organizationType?: string;
  interestArea?: string;
  message?: string;
  sourcePath?: string;
  submittedAt?: string;
}

export interface ResendConfig {
  apiKey: string;
  fromEmail: string;
  toEmail: string;
}

const FLOW_LABELS: Record<LeadEmailRequest['flow'], string> = {
  educacao: 'Educação',
  consultoria: 'Consultoria',
  produtos: 'Produtos & Software',
  conteudos: 'Conteúdos',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateLeadRequest(body: unknown): { data?: LeadEmailRequest; error?: string } {
  if (!body || typeof body !== 'object') {
    return { error: 'Corpo da requisição inválido.' };
  }

  const input = body as Record<string, unknown>;
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const flow = typeof input.flow === 'string' ? input.flow : '';

  if (name.length < 2) {
    return { error: 'Informe um nome válido.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Informe um endereço de e-mail válido.' };
  }
  if (!(flow in FLOW_LABELS)) {
    return { error: 'Fluxo de origem inválido.' };
  }

  return {
    data: {
      referenceId:
        typeof input.referenceId === 'string' && input.referenceId.trim()
          ? input.referenceId.trim()
          : `GS-${Date.now().toString(36).toUpperCase()}`,
      flow: flow as LeadEmailRequest['flow'],
      name,
      email,
      organization: typeof input.organization === 'string' ? input.organization.trim() : undefined,
      organizationType:
        typeof input.organizationType === 'string' ? input.organizationType.trim() : undefined,
      interestArea: typeof input.interestArea === 'string' ? input.interestArea.trim() : undefined,
      message: typeof input.message === 'string' ? input.message.trim() : undefined,
      sourcePath: typeof input.sourcePath === 'string' ? input.sourcePath.trim() : undefined,
      submittedAt:
        typeof input.submittedAt === 'string' && input.submittedAt.trim()
          ? input.submittedAt.trim()
          : new Date().toISOString(),
    },
  };
}

export async function sendLeadEmail(
  lead: LeadEmailRequest,
  config: ResendConfig,
): Promise<{ id: string }> {
  const flowLabel = FLOW_LABELS[lead.flow];
  const subject = `[GOOSES • ${flowLabel}] Novo contato de ${lead.name} (${lead.referenceId})`;

  const rows: Array<[string, string]> = [
    ['Protocolo', lead.referenceId || '-'],
    ['Fluxo', flowLabel],
    ['Nome', lead.name],
    ['E-mail', lead.email],
  ];

  if (lead.organization) rows.push(['Organização', lead.organization]);
  if (lead.organizationType) rows.push(['Perfil da organização', lead.organizationType]);
  if (lead.interestArea) rows.push(['Área de interesse', lead.interestArea]);
  if (lead.sourcePath) rows.push(['Página de origem', lead.sourcePath]);
  if (lead.submittedAt) rows.push(['Data/Hora (UTC)', lead.submittedAt]);

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;font-weight:700;color:#172033;border-bottom:1px solid #E2E8F0;width:180px;">${escapeHtml(label)}</td><td style="padding:8px 12px;color:#334155;border-bottom:1px solid #E2E8F0;">${escapeHtml(val)}</td></tr>`,
    )
    .join('');

  const htmlMessage = lead.message
    ? `<div style="margin-top:20px;padding:16px;border-radius:12px;background:#F7F9FC;border:1px solid #E2E8F0;">
        <div style="font-weight:700;color:#172033;margin-bottom:8px;">Mensagem</div>
        <div style="color:#334155;white-space:pre-wrap;line-height:1.5;">${escapeHtml(lead.message)}</div>
      </div>`
    : '';

  const html = `<!doctype html>
<html lang="pt-BR">
  <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#F1F5F9;padding:24px;margin:0;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;padding:24px;border:1px solid #E2E8F0;">
      <h2 style="margin:0 0 16px;color:#172033;font-size:20px;">Novo contato recebido no site da GOOSES</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${htmlRows}
      </table>
      ${htmlMessage}
    </div>
  </body>
</html>`;

  const text = [
    'Novo contato recebido no site da GOOSES',
    '',
    ...rows.map(([label, val]) => `${label}: ${val}`),
    ...(lead.message ? ['', 'Mensagem:', lead.message] : []),
  ].join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: config.fromEmail,
      to: [config.toEmail],
      reply_to: lead.email,
      subject,
      html,
      text,
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    id?: string;
    message?: string;
    name?: string;
  };

  if (!response.ok || !payload.id) {
    const detail = payload.message || `Status ${response.status}`;
    throw new Error(`Falha ao enviar e-mail via Resend: ${detail}`);
  }

  return { id: payload.id };
}
