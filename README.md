# mokpBB
An open-source, modern, self-hostable forum.

> [!WARNING]
> This is a work in progress.

## Installation

### Prerequisites

- Git (v2.42 or later)
- Docker with the Compose plugin (v2.20 or later)
- A reverse proxy with HTTPS, such as Nginx (production)

The commands below use Bash. Docker supplies Node.js and npm for both workflows.

### Production

```bash
git clone https://github.com/mcpronovost/mokpbb.git
cd mokpbb
cp .env.example .env
```

Before the first start, edit `.env`:

- Replace `change_me` in `POSTGRES_PASSWORD`. Avoid `@`, `:`, `/`, `#` and `$`.
- Change `APP_PORT` if `4627` is already in use.
- Add `COMPOSE_FILE="docker-compose.prod.yml"`, so `docker compose` uses the production setup.

Then start mokpBB:

```bash
docker compose up -d --build
```

### HTTPS

The production frontend publishes its HTTP port on `127.0.0.1` on the Docker host. Your reverse proxy handles HTTPS and forwards requests to that port. The following Nginx example assumes the proxy runs directly on the Docker host. Use your own domain and certificate, and update the port in `proxy_pass` if you changed `APP_PORT`.

```nginx
server {
    listen 443 ssl;
    server_name forum.example.com;

    ssl_certificate /etc/letsencrypt/live/forum.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/forum.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:4627;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

If your reverse proxy runs in Docker, attach it and the `frontend` service to a shared Docker network. Keep `frontend` on its default network so it can still reach the backend. Set the proxy upstream to `http://mokpbb-frontend:80` using the frontend container's name.

Once your proxy is configured, open your forum's HTTPS URL, such as `https://forum.example.com`.

### Using your own PostgreSQL

Remove `COMPOSE_PROFILES` from `.env` and set `DATABASE_URL` to your database.

If your database runs in another container, create `docker-compose.network.yml`, using your network name from `docker network ls`:

```yaml
services:
  migrate:
    networks: ["default", "website"]
  backend:
    networks: ["default", "website"]

networks:
  website:
    external: true
    name: "your_network_name"
```

Replace the existing `COMPOSE_FILE` line in `.env`. Use this value on Linux or macOS.

```dotenv
COMPOSE_FILE="docker-compose.prod.yml:docker-compose.network.yml"
```

On Windows, use `COMPOSE_FILE="docker-compose.prod.yml;docker-compose.network.yml"`.

In `DATABASE_URL`, use the database's container or service name as the host.

### Updating

Back up your database first, then run:

```bash
git pull
docker compose up -d --build
```

New database migrations are applied automatically.

### Backups

These commands are for the bundled database. Back it up with:

```bash
docker compose exec -T db sh -c 'pg_dump --clean --if-exists -U "$POSTGRES_USER" "$POSTGRES_DB"' > ~/mokpbb-backup.sql
```

Backups contain your users' data. Store them encrypted, outside the repository and ideally on another machine.

Restoring drops and recreates the database objects included in the backup. The commands stop the backend before restoring and restart it only after the restore succeeds.

```bash
docker compose stop backend &&
docker compose exec -T db sh -c 'psql --single-transaction -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f -' < ~/mokpbb-backup.sql &&
docker compose start backend
```

## Development

Development and production use the same container names. Run one setup at a time on each Docker host and use `docker compose down` with the active setup before switching.

```bash
cp .env.example .env
docker compose up --build
```

Then open http://localhost:4627 or use the port you set in `APP_PORT`.

## Licence

Copyright © 2026 M-C Pronovost.  
Distribué sous licence [GNU GPLv3](LICENSE).