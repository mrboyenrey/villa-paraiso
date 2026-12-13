# Deployment — villaparaisomarbella.com

Static site, served by the Caddy container on the PropertyVault VPS.
No database, no application container, no cron.

> **Status:** live since 12 Dec 2026. Cloudflare proxies both hostnames to
> `<your-server-ip>`; Caddy holds Let's Encrypt certificates for the apex and
> `www` and serves the build from `/srv/sites/villaparaisomarbella.com`.
> Staging is not provisioned yet — see *Staging* below.

## Where things live

| What | Where |
|---|---|
| Source | `C:\xampp\htdocs\Personal\villa-paraiso` (git) |
| Build output | `dist/` (git-ignored) |
| Origin path (host) | `/srv/propertyvault/sites/villaparaisomarbella.com` |
| Mount inside Caddy | `/srv/sites/villaparaisomarbella.com` (read-only) |
| Caddy config | `/srv/propertyvault/docker/caddy/Caddyfile` |
| Backups | `/root/propertyvault-backup/` |
| SSH alias | `pvps` → `root@<your-server-ip>` (alias kept in your local `~/.ssh/config`) |

## Build

```powershell
cd C:\xampp\htdocs\Personal\villa-paraiso
npm install          # first time only
npm run build        # re-encodes images and plans, then astro build
```

`_source\photos` holds the 38 original JPEG/PNG files and is git-ignored.
`_source\plans` holds the two architect PDFs and their rasters.

## Prepare the host (first release only)

1. **DNS** — at the registrar: nameservers → Cloudflare. Then in Cloudflare:
   `A @` and `A www` → `<your-server-ip>`, both proxied.
2. **Origin directory**
   `ssh pvps 'mkdir -p /srv/propertyvault/sites/villaparaisomarbella.com'`
3. **Caddy block** — add to `/srv/propertyvault/docker/caddy/Caddyfile`,
   mirroring the penthouse block:

```caddy
villaparaisomarbella.com {
    root * /srv/sites/villaparaisomarbella.com
    encode gzip zstd
    header { Strict-Transport-Security "max-age=31536000" }
    header /_astro/* Cache-Control "public, max-age=31536000, immutable"
    header /media/*  Cache-Control "public, max-age=31536000, immutable"
    try_files {path} {path}/ {path}/index.html
    file_server
}

www.villaparaisomarbella.com {
    header { Strict-Transport-Security "max-age=31536000" }
    redir https://villaparaisomarbella.com{uri} permanent
}
```

4. **Reload** — `ssh pvps 'cd /srv/propertyvault/docker && docker compose restart caddy'`

The Caddyfile is bind-mounted, so `up -d` will not pick up the change.

## Release

```powershell
$tar = "$env:TEMP\vp-dist.tar.gz"
tar -czf $tar -C dist .
scp $tar pvps:/root/vp-dist.tar.gz
```

```bash
ssh pvps 'set -e
STAMP=$(date +%Y%m%d-%H%M)
BK=/root/propertyvault-backup/villa-paraiso-$STAMP
mkdir -p "$BK"
tar -czf "$BK.tar.gz" -C /srv/propertyvault/sites/villaparaisomarbella.com .

SITE=/srv/propertyvault/sites/villaparaisomarbella.com
find "$SITE" -mindepth 1 -delete
tar -xzf /root/vp-dist.tar.gz -C "$SITE"
chown -R root:root "$SITE"
find "$SITE" -type d -exec chmod 755 {} +
find "$SITE" -type f -exec chmod 644 {} +
echo "$BK.tar.gz" > /root/propertyvault-backup/LAST-VILLA-PARAISO-BACKUP'
```

## Verify

```powershell
curl.exe -s -o NUL -w "%{http_code}`n" https://villaparaisomarbella.com/
curl.exe -s -o NUL -w "%{http_code}`n" https://www.villaparaisomarbella.com/   # expect 301
curl.exe -s -o NUL -w "%{http_code}`n" https://villaparaisomarbella.com/nope    # expect 404
curl.exe -s -o NUL -w "%{http_code}`n" https://thepropertvault.com/             # must stay 200
curl.exe -s -I https://villaparaisomarbella.com/ | Select-String "strict-transport"
```

Expected: 200 / 301 / 404 / 200, `content-encoding: gzip` on HTML,
`cache-control: public, max-age=31536000, immutable` on `/_astro/*` and
`/media/*.webp`, and HSTS on both hostnames.

## Staging

Provisioned alongside production, same build.

| | |
|---|---|
| Hostname | `staging.villaparaisomarbella.com` |
| Origin | `/srv/propertyvault/sites/staging.villaparaisomarbella.com` |
| Protection | Caddy `basic_auth` (user `villa`) + `X-Robots-Tag: noindex, nofollow, noarchive` |

The Basic auth password is held outside this repository. To rotate it:

```bash
docker exec propertyvault_caddy caddy hash-password --plaintext 'new-password'
```

then replace the hash in the `basic_auth` block and
`docker restart propertyvault_caddy`.

Staging needs its own `A` record (`staging` → `<your-server-ip>`, proxied)
before Caddy can obtain a certificate. `site:` in `astro.config.mjs` stays
pointing at production so canonicals are correct on both.

## Rollback

```bash
ssh pvps 'set -e
BK=$(cat /root/propertyvault-backup/LAST-VILLA-PARAISO-BACKUP)
SITE=/srv/propertyvault/sites/villaparaisomarbella.com
find "$SITE" -mindepth 1 -delete
tar -xzf "$BK" -C "$SITE"
find "$SITE" -type d -exec chmod 755 {} +
find "$SITE" -type f -exec chmod 644 {} +
echo "restored from $BK"'
```

## Gotchas

- **Asset filenames are not content-hashed.** Images and fonts carry a one-year
  `immutable` header, so replacing a file in place will not reach browsers that
  already have it. When photography changes, rename the file or bust the cache.
- **The Caddyfile is bind-mounted.** Editing it requires
  `docker compose restart caddy`.
- **HTML is `cf-cache-status: DYNAMIC`** — always fresh from origin, no purge
  needed after a release.
- **The brochure is not part of this deploy.** `npm run brochure` writes
  `Villa-Paraiso-Brochure.pdf`; it must be uploaded to the property vault
  separately once the listing exists.
- **`public/media/tour.mp4` switches the film page on.** Adding it changes the
  built output — rebuild and redeploy, do not upload the mp4 over FTP.
- **The site carries no contact details by design.** If an address is ever
  added, wrap it in `<!--email_off-->` … `<!--/email_off-->`, otherwise
  Cloudflare's Email Address Obfuscation rewrites `mailto:` links.
- **No FTP.** Releases go over SSH keys. The deploy deletes the site directory
  before extracting, so anything uploaded out-of-band is destroyed on the next
  release.