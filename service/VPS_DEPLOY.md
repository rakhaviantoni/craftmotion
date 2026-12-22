# VPS Setup Guide: craftmotion & Hoffly FastAPI Services

Both **craftmotion** (contrast & anti-pattern audit helper) and **Hoffly** (formerly Handoffly — workspace AI assistant cache service) run cleanly side by side on one VPS using Docker Compose + Caddy (or Nginx) with automatic HTTPS.

## 1. Recommended Port Allocation

| Service | Host Port (localhost only) | Suggested Subdomain |
|---|---|---|
| Hoffly AI Assistant | `127.0.0.1:8081` | `assistant.hoffly.app` (or your domain) |
| craftmotion Helper | `127.0.0.1:8082` | `api.craftmotion.rakhaviantoni.com` |

Bind both to `127.0.0.1` so only your reverse proxy can reach them.

## 2. Deploy craftmotion Helper

```bash
git clone https://github.com/rakhaviantoni/craftmotion.git
cd craftmotion/service

# Optional: protect /v1/* endpoints with a Bearer token
echo "CRAFTMOTION_API_KEY=$(openssl rand -hex 24)" > .env

docker compose up -d --build
curl http://127.0.0.1:8082/health
```

Test endpoints:

```bash
# WCAG contrast ratio
curl -X POST http://127.0.0.1:8082/v1/contrast \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"foreground":"#f4f3ee","background":"#09090b"}'

# Anti-pattern Delivery Gate audit
curl -X POST http://127.0.0.1:8082/v1/audit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -d '{"code":".card { transition: all 0.3s ease; }"}'
```

## 3. Deploy Hoffly Assistant (Same VPS)

In your Hoffly assistant directory on the VPS:

```bash
cd ~/services/hoffly-assistant
# Set Hoffly's .env (API key, cache settings, model keys)
docker compose up -d --build
curl http://127.0.0.1:8081/health
```

Make sure its `docker-compose.yml` binds `"127.0.0.1:8081:8000"` so it never conflicts with `craftmotion-helper` on `8082`.

## 4. Caddy Reverse Proxy (Automatic HTTPS)

Add both blocks to `/etc/caddy/Caddyfile`:

```caddy
api.craftmotion.rakhaviantoni.com {
    reverse_proxy 127.0.0.1:8082
}

assistant.hoffly.app {
    reverse_proxy 127.0.0.1:8081
}
```

Reload Caddy:

```bash
sudo systemctl reload caddy
```

## 5. Updating Later

```bash
git pull && docker compose up -d --build
```
