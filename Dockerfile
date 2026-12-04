# syntax=docker/dockerfile:1

FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Variáveis de build do Vite (opcionais, injetadas em tempo de compilação)
ARG VITE_SITE_URL=https://gooses.com.br
ARG VITE_API_BASE_URL=
ARG VITE_CRM_WEBHOOK_URL=
ARG VITE_DUOGOOSES_URL=
ARG VITE_KIWIFY_URL=
ARG VITE_SOCIAL_LINKEDIN=
ARG VITE_SOCIAL_INSTAGRAM=
ARG VITE_SOCIAL_YOUTUBE=
ARG VITE_SOCIAL_GITHUB=

RUN npm run build && npm run build:server

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/dist-server ./dist-server

USER node
EXPOSE 3000

CMD ["node", "dist-server/server.mjs"]
