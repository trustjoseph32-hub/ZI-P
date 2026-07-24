import { appConfig } from '../../app/config/appConfig';
import { storageAdapter } from '../persistence/storageAdapter';
import { MockApiError } from '../errors/MockApiError';
import { MockRuntimeConfig } from '../../app/store/mockConfigStore';

export const mockDelay = async (defaultMs: number = appConfig.mockDelayMs): Promise<void> => {
  const config = storageAdapter.get<MockRuntimeConfig>('demo_mock_config') || { forceError: false, slowMode: false, delayMultiplier: 1 };
  
  const ms = defaultMs * (config.delayMultiplier || 1);
  
  await new Promise(resolve => setTimeout(resolve, ms));
  
  if (config.forceError) {
    throw new MockApiError('Simulated Network Error (Demo Mode)', 500);
  }
};
