# ─── FIFA World Cup 2026 Hub — production image for Coolify ───────────────────
# Multi-stage build using Next.js standalone output.

FROM node:22-alpine AS base
# libc6-compat helps native modules (sharp) run on Alpine/musl
RUN apk add --no-cache libc6-compat

# ── deps: install production + build deps from lockfile ──
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ── builder: compile the Next.js app ──
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ── runner: minimal runtime image ──
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# Standalone server + static assets + public files
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Writable runtime cache for the ESPN proxy layer
RUN mkdir -p /app/.cache && chown nextjs:nodejs /app/.cache

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
