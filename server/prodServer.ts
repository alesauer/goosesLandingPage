import fs from 'node:fs/promises';
import http, { type IncomingMessage, type ServerResponse } from 'node:http';
import path from 'node:path';
import { sendLeadEmail, validateLeadRequest } from './resendLead';

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve(process.cwd(), 'dist');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function sendJson(res: ServerResponse, statusCode: number, data: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let totalBytes = 0;
  const maxBytes = 1024 * 1024; // 1 MB limit

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > maxBytes) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

async function handleSendLead(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    sendJson(res, 500, { ok: false, error: 'RESEND_API_KEY não configurada no servidor.' });
    return;
  }

  let body: unknown;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { ok: false, error: 'Payload muito grande.' });
      return;
    }
    sendJson(res, 400, { ok: false, error: 'JSON inválido.' });
    return;
  }

  const { data, error } = validateLeadRequest(body);
  if (error || !data) {
    sendJson(res, 400, { ok: false, error: error || 'Dados inválidos.' });
    return;
  }

  try {
    const result = await sendLeadEmail(data, {
      apiKey,
      fromEmail: process.env.RESEND_FROM_EMAIL || 'GOOSES <contato@mail.gooses.cc>',
      toEmail: process.env.RESEND_TO_EMAIL || 'alesauer@gmail.com',
    });

    sendJson(res, 200, {
      ok: true,
      emailId: result.id,
      referenceId: data.referenceId,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erro interno ao enviar e-mail.';
    sendJson(res, 502, { ok: false, error: message });
  }
}

async function serveStatic(urlPath: string, res: ServerResponse): Promise<void> {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0] || '/');
  const relativePath = cleanPath === '/' ? 'index.html' : cleanPath.replace(/^\/+/, '');
  const resolvedPath = path.resolve(DIST_DIR, relativePath);

  // Prevent directory traversal outside DIST_DIR
  if (!resolvedPath.startsWith(DIST_DIR)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  let filePath = resolvedPath;
  try {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
      await fs.stat(filePath);
    }
  } catch {
    // SPA fallback to index.html
    filePath = path.join(DIST_DIR, 'index.html');
  }

  try {
    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    res.statusCode = 200;
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');

    if (filePath.includes(`${path.sep}assets${path.sep}`)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (ext === '.html') {
      res.setHeader('Cache-Control', 'no-cache');
    }

    res.end(content);
  } catch {
    res.statusCode = 404;
    res.end('Not found');
  }
}

const server = http.createServer(async (req, res) => {
  const reqUrl = req.url || '/';
  const pathname = reqUrl.split('?')[0];

  if (pathname === '/api/health') {
    sendJson(res, 200, { ok: true, status: 'healthy' });
    return;
  }

  if (pathname === '/api/send-lead') {
    await handleSendLead(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.end('Method not allowed');
    return;
  }

  await serveStatic(reqUrl, res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`GOOSES server listening on http://0.0.0.0:${PORT}`);
});
