import type { ContactRequest, Portfolio } from '../types/portfolio';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? 'http://localhost:8080';

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function parseError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { message?: string; error?: string };
    return data.message ?? data.error ?? `Request failed (${response.status})`;
  } catch {
    return `Request failed (${response.status})`;
  }
}

export async function getPortfolio(): Promise<Portfolio> {
  const response = await fetch(`${API_BASE_URL}/api/portfolio`);
  if (!response.ok) {
    throw new ApiError(response.status, await parseError(response));
  }
  return (await response.json()) as Portfolio;
}

export async function sendContact(request: ContactRequest): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) {
    throw new ApiError(response.status, await parseError(response));
  }
}

export function getCvUrl(): string {
  return `${API_BASE_URL}/api/cv`;
}

export { API_BASE_URL };
