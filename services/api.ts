import axios, { AxiosError } from "axios";

type ApiErrorPayload = {
  message?: string;
  detail?: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError<ApiErrorPayload>(error)) {
    return mapAxiosError(error);
  }

  if (error instanceof Error) {
    return new ApiError(error.message);
  }

  return new ApiError("Terjadi kesalahan yang tidak diketahui.");
}

function mapAxiosError(error: AxiosError<ApiErrorPayload>): ApiError {
  if (error.code === "ECONNABORTED") {
    return new ApiError("Request timeout. Periksa koneksi atau coba lagi.");
  }

  if (!error.response) {
    return new ApiError("Backend tidak dapat dihubungi. Pastikan server FastAPI sedang berjalan.");
  }

  const responseMessage = error.response.data?.message ?? error.response.data?.detail;

  return new ApiError(responseMessage ?? "Backend mengembalikan respons yang tidak valid.", error.response.status);
}
