# syntax=docker/dockerfile:1
# Imágenes fijadas por versión y digest (Dependabot propone las actualizaciones).

# ---- 1. Build del sitio ----
FROM node:24.24.0-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --ignore-scripts
COPY . .
# Variables de build PÚBLICAS (terminan en el JavaScript del visitante).
# En Coolify: solo estas se marcan como "Build Variable". Nunca secretos aquí.
ARG VITE_SITE_URL
ARG VITE_UMAMI_ID
ARG DIST_DIR=dist
RUN case "$DIST_DIR" in ""|.|./|/*|*..*) echo "DIST_DIR no válido: $DIST_DIR" >&2; exit 1;; esac \
 && npm run build \
 && test -f "${DIST_DIR}/index.html" \
 && if find "${DIST_DIR}" -name '*.map' | grep -q .; then echo "Hay sourcemaps en ${DIST_DIR}" >&2; exit 1; fi \
 && if grep -rlE --include='*.html' '<script>|<script type="module">|horizons-' "${DIST_DIR}" | grep .; then echo "Scripts en línea o del editor Horizons en esos HTML" >&2; exit 1; fi

# ---- 2. Servidor web ligero, sin root ----
FROM nginxinc/nginx-unprivileged:1.30.6-alpine@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03
# static = varias páginas con 404 real | spa = Vite + React con router
ARG SITE_MODE=spa
ARG DIST_DIR=dist
COPY nginx/snippets/ /etc/nginx/snippets/
COPY nginx/${SITE_MODE}.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/${DIST_DIR}/ /usr/share/nginx/html/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO /dev/null http://127.0.0.1:8080/healthz || exit 1
