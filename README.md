# Portofolio - Khoirul Fazri Nurrokhman

Website portofolio pribadi bilingual (`ID` / `EN`) dengan tema Monochrome Glassmorphism untuk **Khoirul Fazri Nurrokhman** (S1 Teknik Informatika, Telkom University Purwokerto, IPK 3.80/4.00).

## Fitur Utama

- **Bilingual (`ID` / `EN`) & Tema Gelap / Terang:** Tersimpan otomatis di `localStorage` tanpa kedipan layar saat reload.
- **10 Studi Kasus Projek (`?project=slug`):** Meliputi sistem internal enterprise (PT Rekayasa Industri), SaaS full-stack, dashboard BI (Dinas Kominfo Banyumas & Tableau Public), serta riset Machine Learning (LSTM-Autoencoder & SVM).
- **Live GitHub Contribution Activity:** Kalender kontribusi 53 minggu penuh dan riwayat commit bulanan yang ditarik langsung dari GitHub (`/api/github`).
- **Unduh CV Sesuai Bahasa Aktif:** Menyediakan versi ATS 1 halaman dan versi lengkap 2 halaman dalam Bahasa Indonesia maupun Bahasa Inggris.
- **Kanal Kontak Langsung:** Salin email sekali klik, tautan WhatsApp, LinkedIn, GitHub, serta form pesan langsung via Web3Forms.

## Tech Stack

- Next.js 15 (App Router) & React 19
- TypeScript
- Tailwind CSS v4
- `@vercel/functions`
- `lucide-react`

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Variabel Environment (Opsional di Vercel)

Lihat `.env.example`:

- `NEXT_PUBLIC_SITE_URL`: URL publik deployment Vercel untuk metadata Open Graph.
- `NEXT_PUBLIC_WEB3FORMS_KEY`: Access key Web3Forms untuk mengaktifkan pengiriman form kontak ke email.
- `GITHUB_TOKEN`: Token GitHub (`read:user`) opsional bila ingin menyertakan hitungan kontribusi repositori privat.
