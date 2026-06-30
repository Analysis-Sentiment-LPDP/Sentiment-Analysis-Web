# AI Context

## Project Information

### Project Name

Analisis Sentimen Teks Bahasa Indonesia

### Project Goal

Bangun frontend modern menggunakan Next.js yang terhubung dengan backend FastAPI yang sudah tersedia.

Backend dan model Machine Learning sudah selesai dibuat.

Tugas AI hanya mengembangkan frontend, integrasi API, serta meningkatkan UI/UX.

Jangan membuat ulang backend kecuali diminta secara eksplisit.

---

## Tech Stack

### Frontend

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Axios
- React Hook Form
- Zod
- Lucide React
- Recharts
- Framer Motion

### Backend

Backend sudah selesai dibuat menggunakan FastAPI.

Frontend hanya bertugas mengonsumsi REST API yang tersedia.

---

## Architecture

```
User
   │
   ▼
Next.js Frontend
   │
Axios / Fetch
   │
   ▼
FastAPI Backend
   │
Machine Learning
   │
Random Forest
   │
TF-IDF
   │
   ▼
JSON Response
```

---

## Main Features

### Home Page

Menampilkan:

- Hero Section
- Penjelasan aplikasi
- Input kalimat
- Tombol Analisis
- Hasil prediksi

### Prediction

Alur:

1. User memasukkan kalimat.
2. Frontend mengirim request ke FastAPI.
3. Backend melakukan prediksi.
4. Frontend menampilkan hasil.

Informasi yang ditampilkan:

- Label Sentimen
- Confidence Score

Warna indikator:

- 🟢 Positif
- 🔴 Negatif
- ⚪ Netral

### Evaluation Page

Menampilkan visualisasi performa model.

Komponen:

- Accuracy
- Precision
- Recall
- F1 Score
- Confusion Matrix
- Classification Report
- Prediction Distribution Chart

Gunakan Recharts untuk seluruh grafik.

### About Page

Berisi informasi mengenai:

- Dataset
- Machine Learning
- Random Forest
- TF-IDF
- Cara kerja sistem

---

## Folder Structure

```text
app/
components/
features/
hooks/
lib/
services/
types/
utils/
```

Jika project semakin besar gunakan Feature-Based Architecture.

Contoh:

```text
features/
├── sentiment/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── types/
│
└── evaluation/
    ├── components/
    └── services/
```

---

## API Layer

Seluruh komunikasi API harus berada pada folder:

```text
services/
```

Contoh:

```text
services/
├── api.ts
├── sentiment.service.ts
└── evaluation.service.ts
```

Jangan memanggil `fetch()` atau `axios()` langsung dari komponen React.

---

## State Management

Gunakan:

- React State
- Custom Hooks

Jika aplikasi berkembang:

- TanStack Query

---

## UI Guidelines

Gunakan desain modern dengan karakteristik berikut:

- Responsive
- Clean
- Minimal
- Rounded XL
- Soft Shadow
- Smooth Animation
- Skeleton Loading
- Empty State
- Error State

---

## Component Guidelines

- Gunakan reusable component.
- Pisahkan UI dan business logic.
- Gunakan Functional Component.
- Hindari komponen lebih dari 250 baris.
- Gunakan Custom Hook untuk logika yang kompleks.

---

## Form Validation

Gunakan:

- React Hook Form
- Zod

Validasi:

- Tidak boleh kosong
- Trim whitespace
- Maksimum panjang karakter

---

## Loading State

Selalu tampilkan loading ketika request sedang berlangsung.

Contoh:

- Spinner
- Skeleton

---

## Error Handling

Frontend harus menangani:

- Backend Offline
- Network Error
- Timeout
- Invalid Response

Gunakan komponen Error Alert yang konsisten.

---

## Coding Guidelines

### Frontend

- Gunakan App Router.
- Gunakan TypeScript Strict Mode.
- Gunakan Functional Components.
- Gunakan Async/Await.
- Gunakan reusable component.
- Hindari duplikasi kode.
- Gunakan Clean Code.
- Ikuti prinsip SOLID.

### API

- Seluruh request melalui folder `services/`.
- Jangan memanggil endpoint langsung dari komponen.
- Gunakan typed response.

---

## AI Instructions

Saat menghasilkan kode:

- Fokus hanya pada frontend Next.js.
- Jangan membuat backend FastAPI baru.
- Jangan membuat model Machine Learning.
- Jangan membuat preprocessing baru.
- Jangan mengubah kontrak API tanpa diminta.
- Gunakan TypeScript.
- Gunakan Tailwind CSS.
- Gunakan komponen yang reusable.
- Pisahkan UI, API, dan business logic.
- Selalu tulis kode yang production-ready.

---

## Important Notes

Backend sudah selesai dibuat menggunakan FastAPI.

Asumsikan seluruh endpoint telah tersedia.

Jika endpoint belum diketahui:

- Buat service dengan placeholder.
- Tambahkan komentar `TODO`.
- Jangan menebak struktur response tanpa informasi yang jelas.