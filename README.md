# Analisis Sentimen Teks Bahasa Indonesia

Frontend Next.js untuk aplikasi analisis sentimen teks bahasa Indonesia yang terhubung ke backend FastAPI.

## Features

- Sentiment prediction dengan label positif, negatif, atau netral.
- Confidence score dan state UI untuk loading, empty, dan error.
- Evaluation dashboard berisi accuracy, precision, recall, F1 score, confusion matrix, classification report, dan prediction distribution chart.
- About page yang menjelaskan dataset, TF-IDF, Random Forest, dan alur sistem.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Axios
- React Hook Form + Zod
- Lucide React
- Recharts
- Framer Motion

## Environment Variables

Salin `.env.example` menjadi `.env.local`, lalu sesuaikan URL backend FastAPI.

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Run Project

```bash
pnpm install
pnpm dev
```

## API Notes

Endpoint sementara yang dipakai frontend:

- `POST /predict`
- `GET /evaluation`

Jika kontrak FastAPI berbeda, sesuaikan mapping di folder `features/*/services`.
