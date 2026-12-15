# syntax=docker/dockerfile:1

# Node 24 LTS, minor dipatok (patch keamanan 24.24.x tetap masuk saat rebuild).
ARG NODE_IMAGE=node:24.24-alpine

FROM ${NODE_IMAGE} AS base
ENV NEXT_TELEMETRY_DISABLED=1
# Kompatibilitas glibc untuk binary native tertentu di Alpine (musl).
RUN apk add --no-cache libc6-compat

# 1) Dependency: dipasang persis sesuai package-lock.json
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# 2) Build: output standalone (next.config.ts)
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Base URL publik untuk canonical, Open Graph, dan sitemap (bukan secret; dibaca saat build).
ARG NEXT_PUBLIC_SITE_URL=""
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
# Mode CSP (header dibaca saat build): kosong = enforce, "report-only" = hanya laporan.
ARG CSP_MODE=""
ENV CSP_MODE=${CSP_MODE}
RUN npm run build

# 3) Runtime: hanya hasil standalone, berjalan sebagai user non-root
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs \
    && adduser -S -u 1001 -G nodejs nextjs \
    && mkdir .next \
    && chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/robots.txt').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
