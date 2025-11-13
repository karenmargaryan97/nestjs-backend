Start application

```bash
cp .env.sample .env
```

Local
```bash
npm run start:dev # Watch mode
```

Docker
```bash
docker compose up # Start
docker compose down # Stop
```

Migrations
```bash
npx typeorm migration:generate 