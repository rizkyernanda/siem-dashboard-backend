# SIEM Backend API

## Menjalankan Project

### 1. Pastikan kebutuhan berikut tersedia

- Node.js 20 atau lebih baru
- npm
- Docker dan Docker Compose

### 2. Install dependency

```bash
npm install
```

### 3. Buat file environment

```bash
cp .env
```

### 4. Jalankan PostgreSQL, Elasticsearch, dan Kibana

```bash
docker compose up -d
```

### 5. Jalankan migrasi database

```bash
npm run migrate
```

### 6. Jalankan API

Mode development:

```bash
npm run dev
```

Mode biasa:

```bash
npm start
```

### 7. Buka aplikasi

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api-docs`
- Kibana: `http://localhost:5601`

## Menghentikan Project

Hentikan API dengan `Ctrl+C`, kemudian hentikan container:

```bash
docker compose down
```
