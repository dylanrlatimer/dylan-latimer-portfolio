export async function apiRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error((body as { message?: string } | null)?.message ?? 'Request failed');
  return body as T;
}

export function apiPost<T>(url: string, payload: unknown): Promise<T> {
  return apiRequest<T>(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function apiPatch<T>(url: string, payload: unknown): Promise<T> {
  return apiRequest<T>(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function apiDelete(url: string): Promise<void> {
  return apiRequest<void>(url, { method: 'DELETE' });
}
