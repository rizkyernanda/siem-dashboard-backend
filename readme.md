# SIEM Backend API

Backend API untuk mini Security Information and Event Management (SIEM)
dashboard. Aplikasi menggabungkan metadata aset dari PostgreSQL dengan alert
keamanan dari Elasticsearch.

## Fitur

- Filter alert berdasarkan departemen dan tingkat risiko aset.
- Menampilkan lima aset yang paling sering menjadi target.
- Mengelola daftar highlighted IP.
- Menampilkan aktivitas alert dari highlighted IP.
- Memeriksa koneksi PostgreSQL dan Elasticsearch.
- Dokumentasi API menggunakan Swagger.

## Menjalankan Aplikasi

Pastikan Node.js 20+, npm, Docker, dan Docker Compose sudah tersedia.

```bash
npm install
cp .env.example .env
docker compose up -d
npm run migrate
npm run migrate:elasticsearch
npm run dev
```

Aplikasi dapat diakses melalui:

- API: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/api-docs`
- Kibana: `http://localhost:5601`

Instruksi instalasi lengkap tersedia di [SETUP.md](./SETUP.md).

## Assumptions

- PostgreSQL menjadi sumber data aset internal dan highlighted IP.
- Elasticsearch menjadi sumber data alert keamanan.
- Nilai `department` dan `risk` dicocokkan secara exact match.
- Infrastruktur lokal dijalankan menggunakan Docker Compose.

## Trade-offs

- Filter alert mengambil IP aset dari PostgreSQL terlebih dahulu, kemudian
  menggunakannya dalam Elasticsearch `terms` query. Pendekatan ini sederhana,
  tetapi menghasilkan dua operasi data.
- Agregasi top targeted assets dilakukan oleh Elasticsearch agar penghitungan
  tidak dilakukan di memory aplikasi.
- Migration menggunakan SQL idempotent sederhana tanpa migration history table.

## Limitations

- API belum menggunakan authentication dan authorization.
- CORS masih mengizinkan request dari semua origin.
- API belum memiliki rate limiting untuk membatasi request berlebihan.
- Security dan TLS Elasticsearch dinonaktifkan untuk kebutuhan local
  development.

## Future Improvements

- Menambahkan authentication dan role-based authorization.
- Membatasi CORS menggunakan allowlist origin yang dipercaya.
- Menambahkan rate limiting pada endpoint API.
- Mengaktifkan authentication dan TLS untuk Elasticsearch pada environment
  production.
- Menambahkan migration history dan rollback.
- Menambahkan structured logging dan security audit log.
