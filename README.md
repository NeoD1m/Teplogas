# ТеплоГазАвтоматика

React redesign of teplogas1.ru. Production uses Masterhost; the separate container deployment at teplogas.neodim.fun remains a preview environment.

## Application

- React 19 + TypeScript + Vite, responsive Russian interface.
- 894 preserved source pages, with readable technical tables and local downloads.
- Catalogue search across 886 entries, manufacturer filters and original product URLs. The legacy access-denied page is excluded from search.
- Pre-rendered HTML for every page, hydrated React for search and the mobile menu.
- Self-hosted equipment images, manuals and Golos Text fonts.
- Phone/email links use the original company's published contacts. No fake enquiry form, analytics, database or backend.

## Local development

```sh
npm ci
npm run dev
```

The development server reads `public/content.json`. The editable canonical content is `content/pages.json`; if editing content, synchronize the corresponding entry in `public/content.json` and `public/search-index.json`.

```sh
npm run lint
npm run build
```

The build creates pre-rendered output in `dist/`. Production does not expose `public/content.json`; each page embeds only its own hydration data and the search index is loaded when the catalogue is opened.

## Production: Masterhost

Public origin: <https://www.teplogas1.ru/>. Hosting account: `u166135@u166135.ssh.masterhost.ru`. Web root: `/home/u166135/teplogas1.ru/www`.

This is shared Apache/PHP hosting without Docker or Node.js. React is built locally and deployed as pre-rendered HTML plus browser JavaScript. No production PHP or database is required. The Docker deployment remains available for hosts that support containers.

```sh
npm ci
npm run build:masterhost
```

Deploy the contents of `dist-masterhost/`, including `.htaccess`, into a new sibling release directory. The package uses physical `.php.html` files and Apache rewrites so existing public `.php` URLs remain valid without invoking PHP. The default build origin is `https://www.teplogas1.ru`; override `SITE_ORIGIN` when building for another host. Masterhost's upstream TLS termination is handled through its `HTTPS=1` environment variable; do not redirect solely on Apache's native `%{HTTPS}` value, which causes loops.

Before switching web roots, carry forward the existing public files from `assets/files`, `assets/docs`, `assets/images`, `assets/media`, `SIEMENS INSIDE` and `automatic`, restricted to images and office/PDF documents. Preserve the five Google, Bing, Mail.ru and Yandex verification files. Do not copy PHP, database dumps, CMS configuration, caches or the old admin application into the new web root. Then validate the staged release and rename directories within `/home/u166135/teplogas1.ru`; keep the previous web root outside `www` for rollback. Do not modify other domain directories.

The pre-migration web root is retained as `www-before-react-20260918`. All accessible account files and all nine databases were archived and downloaded to the operator's machine before deployment; those private backups are deliberately outside this repository. Production databases were left unchanged. See the backup folder's README for checksums, scope limitations and recovery steps.

The former MODx CMS had catalogue rendering, document downloads, a sitemap and an embedded Yandex map; its old search endpoint failed. Feedback/login/comment modules were installed but not invoked by the current public templates. No active commerce, CRM or analytics integration was found. The new site uses working browser search, phone/email links and an external map link. The MODx editing interface is archived; content edits now happen in this repository and require a rebuild.

## Container preview server

Project: `/raid/teplogas` on `192.168.1.83`. Container: `teplogas-web`.

```sh
cd /raid/teplogas
docker compose up -d --build web
docker compose ps
curl http://127.0.0.1:8183/healthz
```

The application runs as a non-root Nginx user, with a read-only filesystem, dropped Linux capabilities, no-new-privileges, a 128 MB memory limit and bounded logs. Its host port is loopback-only. It shares the existing gateway network for reverse proxy routing.

The existing `twitch_awards_frontend` Nginx gateway owns ports 80/443. A separate virtual host, `deploy/teplogas.conf`, routes only `teplogas.neodim.fun`. Its persistent mount is added to `/raid/morgunchik/docker-compose.override.yml`; a config copy and graceful reload apply it to the running gateway without restarting the existing websites.

Backups and before/after checks are in `/raid/teplogas/backups`. The map/carpet virtual host configuration files are unchanged.

## DNS and HTTPS

The container preview is available at <https://teplogas.neodim.fun/>. The DNS-only A record points to `95.165.135.23`; Nginx redirects HTTP to HTTPS and uses a dedicated Let's Encrypt certificate for this hostname. The existing twice-daily systemd renewal timer runs the shared Certbot renewal script. A renewal simulation succeeded on 18 September 2026. This server was not changed during the Masterhost migration.

For a fresh server, create the following record in the Cloudflare DNS zone for `neodim.fun`:

- Type: `A`
- Name: `teplogas`
- Address: `95.165.135.23`
- Proxy: DNS only (grey cloud)

Once it resolves, run:

```sh
sh /raid/teplogas/deploy/enable-https.sh
```

This issues a separate Let's Encrypt certificate using the existing webroot and account, verifies Nginx configuration and gracefully reloads the gateway. It does not replace the carpet/map certificates. The new certificate resides in the existing Certbot directory so the existing renewal script can renew it.

## Container preview rollback

Remove only the teplogas mount line from `/raid/morgunchik/docker-compose.override.yml`. In the original gateway (before a recreation installs the bind mount), remove `/etc/nginx/conf.d/teplogas.conf` with `docker exec`, run `nginx -t`, and gracefully reload Nginx. Then `docker compose stop web` from `/raid/teplogas`. Do not restore the entire gateway override if other changes have subsequently been made.

## Content provenance

The source was crawled on 6 September 2026. Original prices, specifications, services and company history were preserved; current price and stock confirmation is directed to the company. Some source pages were already empty and some old files no longer exist. See `MIGRATION.md` for the archive limitations.

Source photographs and manufacturer content came from the original site. Golos Text is distributed under the SIL Open Font License, included at `public/fonts/OFL.txt`.
