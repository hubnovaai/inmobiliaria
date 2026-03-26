# ─── STAGE 1: BUILD FRONTEND ─────────────────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

# Instalar las dependencias totales para construir el frontend (Vite)
COPY package*.json ./
RUN npm ci

COPY . .

# Compilar frontend (Esto creará la carpeta public/dist)
RUN npm run build


# ─── STAGE 2: RUNTIME (Puppeteer con Chromium) ───────────────────────────────
FROM ghcr.io/puppeteer/puppeteer:22.6.0

LABEL maintainer="ListaPro"
LABEL description="SaaS para agentes inmobiliarios en México"

USER root

# Instalar ffmpeg y dependencias nativas del sistema
RUN apt-get update && apt-get install -y \
    ffmpeg \
    fonts-liberation \
    fonts-noto \
    fonts-noto-color-emoji \
    libvips-dev \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./

# Instalar dependencias puras (remotion/typescript en dev para los procesos extra si se requiere, pero sin Vite)
RUN npm ci --only=production && \
    npm install --save-dev remotion @remotion/cli @types/react typescript react react-dom

# Copiar el código fuente
COPY . .

# Copiar el output compilado de Vite desde el Stage 1
COPY --from=builder /app/public/dist ./public/dist

RUN mkdir -p /app/uploads /app/outputs /app/tmp && \
    chown -R pptruser:pptruser /app/uploads /app/outputs /app/tmp && \
    chmod 755 /app/uploads /app/outputs /app/tmp

USER pptruser

ENV NODE_ENV=production
ENV PORT=3000
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1))"

CMD ["node", "src/server.js"]
