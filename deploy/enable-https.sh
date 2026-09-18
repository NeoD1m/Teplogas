#!/bin/sh
# Run once after the DNS-only A record teplogas -> 95.165.135.23 is published.
set -eu
cd /raid/teplogas
docker run --rm \
  -v /raid/morgunchik/certbot/www:/var/www/certbot \
  -v /raid/morgunchik/certbot/etc:/etc/letsencrypt \
  certbot/certbot certonly --webroot -w /var/www/certbot \
  --cert-name teplogas.neodim.fun -d teplogas.neodim.fun \
  --non-interactive --agree-tos --keep-until-expiring
cp deploy/teplogas.conf backups/teplogas.before-https.conf
cat > deploy/teplogas.conf <<'NGINX'
server {
    listen 80;
    server_name teplogas.neodim.fun;
    location /.well-known/acme-challenge/ { root /var/www/certbot; }
    location / { return 301 https://teplogas.neodim.fun$request_uri; }
}
server {
    listen 443 ssl;
    server_name teplogas.neodim.fun;
    ssl_certificate /etc/letsencrypt/live/teplogas.neodim.fun/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/teplogas.neodim.fun/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    location / {
        resolver 127.0.0.11 valid=30s ipv6=off;
        set $teplogas_upstream teplogas-web:8080;
        proxy_pass http://$teplogas_upstream;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
NGINX
# A future recreation picks up the persistent bind mount. The original running
# gateway uses a copied config and only needs a graceful reload.
if ! docker inspect twitch_awards_frontend --format '{{range .Mounts}}{{println .Destination}}{{end}}' | grep -Fxq /etc/nginx/conf.d/teplogas.conf; then
    docker cp deploy/teplogas.conf twitch_awards_frontend:/etc/nginx/conf.d/teplogas.conf
fi
if ! docker exec twitch_awards_frontend nginx -t; then
    cat backups/teplogas.before-https.conf > deploy/teplogas.conf
    if ! docker inspect twitch_awards_frontend --format '{{range .Mounts}}{{println .Destination}}{{end}}' | grep -Fxq /etc/nginx/conf.d/teplogas.conf; then
        docker cp deploy/teplogas.conf twitch_awards_frontend:/etc/nginx/conf.d/teplogas.conf
    fi
    exit 1
fi
docker exec twitch_awards_frontend nginx -s reload
curl --fail --silent --show-error --retry 5 --retry-delay 1 --retry-all-errors https://teplogas.neodim.fun/ -o /dev/null
printf 'HTTPS is live at https://teplogas.neodim.fun/\n'
