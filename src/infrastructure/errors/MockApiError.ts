import { AppError } from './AppError';

export class MockApiError extends AppError {
  constructor(message: string, status: number = 400, details?: any) {
    super(message, 'MOCK_API_ERROR', status, details);
    this.name = 'MockApiError';
  }
}
