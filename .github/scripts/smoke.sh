#!/usr/bin/env bash
# Pruebas de humo contra el contenedor en marcha. Uso: smoke.sh http://localhost:8080 [static|spa]
set -u
BASE="${1:-http://localhost:8080}"
MODE="${2:-static}"
FALLOS=0

estado() { curl -s -o /dev/null -w '%{http_code}' "$BASE$1"; }
espera() { # ruta código
  local got; got=$(estado "$1")
  if [ "$got" = "$2" ]; then echo "OK    $1 -> $got"; else echo "FALLO $1 -> $got (esperado $2)"; FALLOS=$((FALLOS+1)); fi
}

espera / 200
espera /healthz 200
espera /robots.txt 200
espera /sitemap.xml 200
espera /favicon.svg 200
espera /.git/config 404
espera /.env 404
espera /assets/no-existe.js 404
if [ "$MODE" = "static" ]; then
  espera /privacidad 200
  espera /terminos 200
  espera /pagina-que-no-existe 404
  espera /404 404
  if curl -s "$BASE/pagina-que-no-existe" | grep -q 'Página no encontrada'; then
    echo "OK    la 404 usa la página personalizada"
  else
    echo "FALLO la 404 no usa la página personalizada"; FALLOS=$((FALLOS+1))
  fi
else
  espera /ruta-del-router 200
fi

CABECERAS=$(curl -sI "$BASE/")
for h in 'x-content-type-options: nosniff' 'referrer-policy:' 'permissions-policy:' 'content-security-policy:' 'x-frame-options:' 'strict-transport-security:'; do
  if echo "$CABECERAS" | tr 'A-Z' 'a-z' | grep -q "^$h"; then echo "OK    cabecera $h"; else echo "FALLO falta la cabecera $h"; FALLOS=$((FALLOS+1)); fi
done
if echo "$CABECERAS" | grep -qiE '^server: nginx/[0-9]'; then
  echo "FALLO el servidor muestra su versión"; FALLOS=$((FALLOS+1))
else
  echo "OK    el servidor no muestra su versión"
fi
for ruta in /pagina-que-no-existe /.env /favicon.svg /healthz; do
  if curl -sI "$BASE$ruta" | tr 'A-Z' 'a-z' | grep -q '^content-security-policy:'; then echo "OK    cabeceras en $ruta"; else echo "FALLO sin cabeceras en $ruta"; FALLOS=$((FALLOS+1)); fi
done
if echo "$CABECERAS" | grep -qi 'includesubdomains'; then echo "FALLO HSTS con includeSubDomains"; FALLOS=$((FALLOS+1)); else echo "OK    HSTS sin includeSubDomains"; fi
espera /assets/ 404
CACHE=$(curl -sI "$BASE$(curl -s "$BASE/" | grep -oE '/assets/[^"]+\.css' | head -1)" | tr 'A-Z' 'a-z' | grep '^cache-control:')
if echo "$CACHE" | grep -q immutable; then echo "OK    caché larga en /assets"; else echo "FALLO /assets sin caché larga ($CACHE)"; FALLOS=$((FALLOS+1)); fi

echo "fallos: $FALLOS"
[ "$FALLOS" -eq 0 ]
