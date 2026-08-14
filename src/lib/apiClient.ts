const BASE_URL = "https://case-study-26cf.onrender.com";

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export async function apiRequest<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  const body = await res.json();
  if (!res.ok || body.success === false) {
    throw new ApiError(res.status, body.error ?? "unknown_error", body.message ?? "Request failed");
  }
  return body as T;
}
