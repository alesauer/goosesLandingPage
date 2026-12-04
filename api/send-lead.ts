import type { IncomingMessage, ServerResponse } from 'node:http';
import { sendLeadEmail, validateLeadRequest } from '../server/resendLead.js';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

async function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body);
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    res.status(500).json({ ok: false, error: 'RESEND_API_KEY não configurada no servidor.' });
    return;
  }

  let body: unknown;
  try {
    body = await readJsonBody(req);
  } catch {
    res.status(400).json({ ok: false, error: 'JSON inválido.' });
    return;
  }

  const { data, error } = validateLeadRequest(body);
  if (error || !data) {
    res.status(400).json({ ok: false, error: error || 'Dados inválidos.' });
    return;
  }

  try {
    const result = await sendLeadEmail(data, {
      apiKey,
      fromEmail: process.env.RESEND_FROM_EMAIL || 'GOOSES <contato@mail.gooses.cc>',
      toEmail: process.env.RESEND_TO_EMAIL || 'alesauer@gmail.com',
    });

    res.status(200).json({
      ok: true,
      emailId: result.id,
      referenceId: data.referenceId,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro interno ao enviar e-mail.';
    res.status(502).json({ ok: false, error: message });
  }
}
