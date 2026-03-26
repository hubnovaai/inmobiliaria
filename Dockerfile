# ─── BASE: Puppeteer (incluye Chromium para Remotion) ────────────────────────
FROM ghcr.io/puppeteer/puppeteer:22.6.0

# Metadata
LABEL maintainer="ListaPro"
LABEL description="SaaS para agentes inmobiliarios en México"

# ─── ROOT: instalar ffmpeg y dependencias del sistema ────────────────────────
USER root

RUN apt-get update && apt-get install -y \
    ffmpeg \
    fonts-liberation \
    fonts-noto \
    fonts-noto-color-emoji \
    libvips-dev \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# ─── DIRECTORIO DE TRABAJO ───────────────────────────────────────────────────
WORKDIR /app

# ─── DEPENDENCIAS NODE ───────────────────────────────────────────────────────
COPY package*.json ./

# Instalar como root para evitar problemas de permisos con sharp/libvips
RUN npm ci --only=production && \
    npm install --save-dev remotion @remotion/cli @types/react typescript react react-dom

# ─── CÓDIGO FUENTE ───────────────────────────────────────────────────────────
COPY . .

# ─── CARPETAS DE SALIDA con permisos correctos ───────────────────────────────
RUN mkdir -p /app/uploads /app/outputs /app/tmp && \
    chown -R pptruser:pptruser /app/uploads /app/outputs /app/tmp && \
    chmod 755 /app/uploads /app/outputs /app/tmp

# ─── USUARIO SEGURO (puppeteer no-root) ──────────────────────────────────────
USER pptruser

# ─── VARIABLES DE ENTORNO BASE ───────────────────────────────────────────────
ENV NODE_ENV=production
ENV PORT=3000
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

# ─── PUERTO ──────────────────────────────────────────────────────────────────
EXPOSE 3000

# ─── HEALTHCHECK ─────────────────────────────────────────────────────────────
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1))"

# ─── ARRANQUE ────────────────────────────────────────────────────────────────
CMD ["node", "src/server.js"]
