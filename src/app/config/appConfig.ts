export interface AppConfig {
  appName: string;
  locale: string;
  currency: string;
  environment: 'development' | 'demo' | 'production';
  demoMode: boolean;
  mockDelayMs: number;
  defaultPageSize: number;
}

export const appConfig: AppConfig = {
  appName: 'Золото Императора',
  locale: 'ru-RU',
  currency: 'RUB',
  environment: 'demo',
  demoMode: true,
  mockDelayMs: 800,
  defaultPageSize: 12,
};
