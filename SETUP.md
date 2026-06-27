# Setup Guide

Dokumen ini menjelaskan cara menjalankan SIEM Backend API pada environment
lokal.

## 1. Prerequisites

Pastikan perangkat sudah memiliki:

- Node.js 20 atau lebih baru
- npm
- Docker
- Docker Compose
- Git

Port lokal yang digunakan:

API : `3000`
PostgreSQL : `5433`
Elasticsearch : `9200`
Kibana : `5601`

## 2. Clone Repository

```bash
git clone <repository-url>
cd siem-dashboard-backend
```

Ganti `<repository-url>` dengan URL public GitHub repository.

## 3. Install Dependencies

```bash
npm install
```

Pastikan versi Node.js sesuai:

```bash
node --version
```

## 4. Configure Environment

Salin template environment:

```bash
cp .env.example .env
```

Isi seluruh nilai konfigurasi pada file `.env` sesuai environment lokal.
Gunakan `.env.example` sebagai template environment lokal.

## 5. Start Infrastructure

Jalankan PostgreSQL, Elasticsearch, Kibana, dan Elasticsearch initializer:

```bash
docker compose up -d
```

Periksa status container:

```bash
docker compose ps
```

Elasticsearch initializer akan membuat index `security-alerts` dan memasukkan
sample alert data. Tunggu sampai proses initializer selesai sebelum mencoba
endpoint alert.

Log initializer dapat diperiksa dengan:

```bash
docker compose logs es-initializer
```

## 6. Run Database Migration

Jalankan migration untuk membuat tabel `highlighted_ips`:

```bash
npm run migrate
```

Migration berada di:

```text
src/migrations/postgres
```

Initializer Elasticsearch berada di:

```text
src/migrations/elasticsearch/setup-es.sh
```

Initializer tersebut otomatis dijalankan oleh Docker Compose. Untuk
menjalankannya kembali secara manual:

```bash
npm run migrate:elasticsearch
```

## 7. Start the API

Mode development dengan automatic restart:

```bash
npm run dev
```

Atau jalankan tanpa automatic restart:

```bash
npm start
```

## 8. Verify the Application

Buka health endpoint:

```text
http://localhost:3000/api/health
```

Dokumentasi API tersedia di:

```text
http://localhost:3000/api-docs
```

OpenAPI JSON tersedia di:

```text
http://localhost:3000/api-docs.json
```

Kibana tersedia di:

```text
http://localhost:5601
```

## 9. Stop the Application

Hentikan proses Node.js dengan `Ctrl+C`, kemudian hentikan container:

```bash
docker compose down
```

Untuk menghapus container beserta seluruh volume data lokal:

```bash
docker compose down -v
```

Perintah terakhir akan menghapus data PostgreSQL dan Elasticsearch lokal.

## Troubleshooting

### Node.js version is not supported

Gunakan Node.js 20 atau lebih baru, kemudian jalankan ulang:

```bash
npm install
npm run dev
```

### Database or Elasticsearch connection failed

Pastikan seluruh container aktif:

```bash
docker compose ps
```

Periksa log service:

```bash
docker compose logs rdbms
docker compose logs elasticsearch
```

### Migration failed because PostgreSQL is not ready

Tunggu beberapa detik setelah `docker compose up -d`, lalu jalankan kembali:

```bash
npm run migrate
```
