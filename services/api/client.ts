import { Platform } from 'react-native';

import { appLog } from '@/services/app-log';
import { getApiBaseUrl, getApiKey } from '@/services/api/config';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body: unknown = null,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type RequestOptions = RequestInit & {
  json?: unknown;
  searchParams?: Record<string, string | undefined>;
};

function withQuery(path: string, params?: Record<string, string | undefined>): string {
  if (!params) return path;
  const q: string[] = [];
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== '') q.push(`${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
  });
  if (q.length === 0) return path;
  const sep = path.includes('?') ? '&' : '?';
  return `${path}${sep}${q.join('&')}`;
}

function buildDefaultHeaders(): Headers {
  const headers = new Headers();
  const key = getApiKey();
  if (key) {
    headers.set('Authorization', `Bearer ${key}`);
    // Browser CORS: backend must allow `apikey` in Access-Control-Allow-Headers.
    if (Platform.OS !== 'web') {
      headers.set('apikey', key);
    }
  }
  return headers;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const base = getApiBaseUrl();
  const { json, searchParams, headers: hdr, ...init } = options;
  const pathWithQuery = withQuery(path.startsWith('/') ? path : `/${path}`, searchParams);
  const url = `${base}${pathWithQuery}`;

  const headers = buildDefaultHeaders();
  if (hdr) {
    new Headers(hdr as HeadersInit).forEach((value, key) => headers.set(key, value));
  }
  if (json !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const method = init.method ?? 'GET';
  appLog('api request', { method, url, body: json ?? null });

  let res: Response;
  try {
    res = await fetch(url, {
      ...init,
      headers,
      body: json !== undefined ? JSON.stringify(json) : init.body,
    });
  } catch (error) {
    appLog('api network failure', {
      method,
      url,
      error: error instanceof Error ? error.message : String(error),
    });
    throw error;
  }

  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    let msg = res.statusText || `HTTP ${res.status}`;
    if (typeof data === 'object' && data !== null) {
      const body = data as Record<string, unknown>;
      if (typeof body.message === 'string' && body.message.trim()) {
        msg = body.message;
      } else if (typeof body.error === 'string' && body.error.trim()) {
        msg = body.error;
      } else if (typeof body.msg === 'string' && body.msg.trim()) {
        msg = body.msg;
      }
    }
    appLog('api error', { method, url, status: res.status, message: msg, body: data });
    throw new ApiError(msg, res.status, data);
  }

  appLog('api response', { method, url, status: res.status, body: data });
  return data as T;
}
