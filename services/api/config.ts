import Constants from 'expo-constants';

/**
 * queueflow-api (Java) kiosk endpoints base URL.
 * Override with EXPO_PUBLIC_API_BASE_URL in `.env` or app.config.js `extra.apiBaseUrl`.
 * API key: EXPO_PUBLIC_API_KEY in `.env` (or `extra.apiKey`), sent on every request.
 */
const DEFAULT_BASE = 'https://api.qflow360.com/queueflow-api/functions/v1';

type Extra = {
  apiKey?: string;
  apiBaseUrl?: string;
  publicWebUrl?: string;
};

const DEFAULT_PUBLIC_WEB = 'https://qflow360.com';

function getExtra(): Extra {
  return (Constants.expoConfig?.extra ?? {}) as Extra;
}

export const API_PATHS = {
  validateKioskCode: '/validate-kiosk-code',
  getServicesByBranch: '/get-services-by-branch',
  getPriorityTypesByBranch: '/get-priority-types-by-branch',
  generateToken: '/generate-token',
} as const;

function getRemoteApiBaseUrl(): string {
  const fromExtra = getExtra().apiBaseUrl;
  const raw =
    fromExtra != null && String(fromExtra).trim() !== ''
      ? String(fromExtra).trim()
      : process.env.EXPO_PUBLIC_API_BASE_URL;
  const base =
    raw != null && String(raw).trim() !== '' ? String(raw).trim() : DEFAULT_BASE;
  return base.replace(/\/+$/, '');
}

export function getApiBaseUrl(): string {
  return getRemoteApiBaseUrl();
}

/** API key — sent as Authorization + apikey on every request when configured */
export function getApiKey(): string {
  const fromExtra = getExtra().apiKey;
  if (fromExtra != null && String(fromExtra).trim() !== '') return String(fromExtra).trim();
  return String(process.env.EXPO_PUBLIC_API_KEY ?? '').trim();
}

/**
 * Fallback public AQMS web base for queue-status QR deep links.
 * Prefer API-returned `status_url` (tenant-specific) from ticket create responses;
 * set EXPO_PUBLIC_PUBLIC_WEB_URL only when the server does not send status_url.
 */
export function getPublicWebUrl(): string {
  const fromExtra = getExtra().publicWebUrl;
  const fromEnv = process.env.EXPO_PUBLIC_PUBLIC_WEB_URL;
  const raw =
    fromExtra != null && String(fromExtra).trim() !== ''
      ? String(fromExtra).trim()
      : fromEnv != null && String(fromEnv).trim() !== ''
        ? String(fromEnv).trim()
        : DEFAULT_PUBLIC_WEB;
  return raw.replace(/\/+$/, '');
}

export function buildTicketStatusUrl(ticketNumber: string): string {
  const num = (ticketNumber || '').trim();
  return `${getPublicWebUrl()}/queue-status?ticket=${encodeURIComponent(num)}`;
}
