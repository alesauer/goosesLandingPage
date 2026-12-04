import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { sendLeadEmail, validateLeadRequest } from './server/resendLead'

function localLeadApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'local-lead-api',
    configureServer(server) {
      server.middlewares.use('/api/send-lead', async (req, res) => {
        if (req.method !== 'POST') {
          if (req.method === 'OPTIONS') {
            res.statusCode = 204
            res.end()
            return
          }
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }))
          return
        }

        const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY
        if (!apiKey) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'RESEND_API_KEY não configurada.' }))
          return
        }

        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
          }
          const raw = Buffer.concat(chunks).toString('utf8')
          const body = raw ? JSON.parse(raw) : {}
          const { data, error } = validateLeadRequest(body)

          if (error || !data) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: false, error: error || 'Dados inválidos.' }))
            return
          }

          const result = await sendLeadEmail(data, {
            apiKey,
            fromEmail: env.RESEND_FROM_EMAIL || 'GOOSES <contato@mail.gooses.cc>',
            toEmail: env.RESEND_TO_EMAIL || 'alesauer@gmail.com',
          })

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, emailId: result.id, referenceId: data.referenceId }))
        } catch (err) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              ok: false,
              error: err instanceof Error ? err.message : 'Erro ao enviar e-mail.',
            }),
          )
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss(), localLeadApiPlugin(env)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
