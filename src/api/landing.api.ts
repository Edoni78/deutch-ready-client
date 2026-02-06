import { env } from '../config/env';

const API_BASE_URL = env.API_BASE_URL;

export interface LandingContent {
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCtaLabel: string;
  problemPoints: string[];
  solutionBullets: string[];
  howItWorksSteps: string[];
  learnItems: string[];
  audienceItems: string[];
  notForItems: string[];
  finalCtaHeadline: string;
  finalCtaNote: string;
}

export type CTASource = 'hero' | 'final';

export interface CTAPayload {
  email?: string;
  source: CTASource;
}

export interface CTAResponse {
  success: boolean;
  message?: string;
}

export interface WaitlistPayload {
  email: string;
}

export interface WaitlistResponse {
  success: boolean;
  message?: string;
}

const buildUrl = (path: string) => {
  if (!API_BASE_URL) {
    throw new Error(
      '[DeutschReady] API_BASE_URL is not configured. Set VITE_API_BASE_URL or REACT_APP_API_BASE_URL.'
    );
  }

  const normalizedBase = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
};

async function httpPost<TRequest, TResponse>(
  path: string,
  body: TRequest,
  init?: RequestInit
): Promise<TResponse> {
  const url = buildUrl(path);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    body: JSON.stringify(body),
    ...init,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(
      `[DeutschReady] Request to ${url} failed with ${response.status}: ${
        text || response.statusText
      }`
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  return (await response.json()) as TResponse;
}

async function httpGet<TResponse>(path: string, init?: RequestInit): Promise<TResponse> {
  const url = buildUrl(path);

  const response = await fetch(url, {
    method: 'GET',
    ...(init ?? {}),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(
      `[DeutschReady] Request to ${url} failed with ${response.status}: ${
        text || response.statusText
      }`
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  return (await response.json()) as TResponse;
}

// Backend-ready API surface for the landing page.

export const getLandingContent = async (): Promise<LandingContent> => {
  // Once backend is available, this will call a real endpoint:
  // return httpGet<LandingContent>('/landing');
  //
  // For now we return the static content used by the page.
  const { defaultLandingContent } = await import('../constants/copy');
  return defaultLandingContent;
};

export const submitCTA = async (payload: CTAPayload): Promise<CTAResponse> => {
  // Example backend endpoint:
  // return httpPost<CTAPayload, CTAResponse>('/cta', payload);

  if (!API_BASE_URL) {
    // In development without backend configured we still resolve successfully
    // so the UX can be implemented end‑to‑end.
    return Promise.resolve({
      success: true,
      message: 'CTA captured locally (no backend configured).',
    });
  }

  return httpPost<CTAPayload, CTAResponse>('/cta', payload);
};

export const joinWaitlist = async (payload: WaitlistPayload): Promise<WaitlistResponse> => {
  // Example backend endpoint:
  // return httpPost<WaitlistPayload, WaitlistResponse>('/waitlist', payload);

  if (!API_BASE_URL) {
    return Promise.resolve({
      success: true,
      message: 'Waitlist captured locally (no backend configured).',
    });
  }

  return httpPost<WaitlistPayload, WaitlistResponse>('/waitlist', payload);
};

