import { useCallback, useState } from 'react';
import { CTASource, CTAPayload, CTAResponse, submitCTA, joinWaitlist, WaitlistPayload } from '../api/landing.api';

type CTAStatus = 'idle' | 'submitting' | 'success' | 'error';

interface UseCTAOptions {
  defaultSource?: CTASource;
}

export interface UseCTAResult {
  status: CTAStatus;
  error: string | null;
  lastResponse: CTAResponse | null;
  triggerCTA: (source?: CTASource, email?: string) => Promise<void>;
  joinWaitlist: (payload: WaitlistPayload) => Promise<void>;
  reset: () => void;
}

export const useCTA = (options?: UseCTAOptions): UseCTAResult => {
  const [status, setStatus] = useState<CTAStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [lastResponse, setLastResponse] = useState<CTAResponse | null>(null);

  const triggerCTA = useCallback(
    async (source?: CTASource, email?: string) => {
      const finalSource: CTASource = source ?? options?.defaultSource ?? 'hero';

      setStatus('submitting');
      setError(null);

      const payload: CTAPayload = {
        source: finalSource,
        email,
      };

      try {
        const response = await submitCTA(payload);
        setLastResponse(response);
        setStatus(response.success ? 'success' : 'error');

        if (!response.success && !error && typeof console !== 'undefined') {
          // eslint-disable-next-line no-console
          console.error('[DeutschReady] CTA submission did not succeed:', response.message);
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unexpected error while submitting CTA.';
        setError(message);
        setStatus('error');
      }
    },
    [options?.defaultSource]
  );

  const joinWaitlistHandler = useCallback(async (payload: WaitlistPayload) => {
    setStatus('submitting');
    setError(null);

    try {
      const response = await joinWaitlist(payload);
      const mappedResponse: CTAResponse = {
        success: response.success,
        message: response.message,
      };
      setLastResponse(mappedResponse);
      setStatus(response.success ? 'success' : 'error');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unexpected error while joining waitlist.';
      setError(message);
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setError(null);
    setLastResponse(null);
  }, []);

  return {
    status,
    error,
    lastResponse,
    triggerCTA,
    joinWaitlist: joinWaitlistHandler,
    reset,
  };
};

