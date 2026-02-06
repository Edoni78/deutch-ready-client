export interface EnvConfig {
  API_BASE_URL: string;
  APP_NAME: string;
}

export const env: EnvConfig = {
  // CRA-style env vars: defined as REACT_APP_* in .env
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL ?? '',
  APP_NAME: process.env.REACT_APP_APP_NAME ?? 'DeutschReady',
};

