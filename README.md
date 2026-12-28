# Affiliate Caption Studio

Website generator caption affiliate untuk Pinterest dan X. Frontend dibuat dengan HTML/CSS/JavaScript; backend Express menjaga API key tetap di server.

## Menjalankan secara lokal
1. Install Node.js versi 18 atau lebih baru.
2. Ekstrak folder proyek.
3. Buka terminal di folder proyek, lalu jalankan:
   ```bash
   npm install
   ```
4. Salin `.env.example` menjadi `.env`.
5. Isi `OPENAI_API_KEY` dengan API key milikmu. Jangan pernah membagikan file `.env`.
6. Jalankan:
   ```bash
   npm start
   ```
7. Buka http://localhost:3000

## Catatan
- API key tidak disimpan di browser.
- Model tidak dapat dijamin membaca semua link affiliate, terutama link yang membutuhkan login, redirect, atau memblokir bot. Karena itu, isi nama/deskripsi dan pengalaman pribadi bila perlu.
- Website meminta AI tidak mengarang pengalaman spesifik yang belum kamu masukkan.
- Caption menyertakan disclosure affiliate secara natural.
- Fitur favorit disimpan di localStorage browser yang sedang digunakan.
- Untuk dipublikasikan, deploy backend ke hosting yang mendukung Node.js dan simpan API key sebagai environment variable di dashboard hosting.
