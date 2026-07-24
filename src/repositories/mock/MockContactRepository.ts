import { ContactRepository, ContactMessageInput } from '../contracts/ContactRepository';
import { mockDelay } from '../../infrastructure/delay/mockDelay';

export class MockContactRepository implements ContactRepository {
  async sendMessage(input: ContactMessageInput): Promise<void> {
    await mockDelay();
    console.log('MockContactRepository: Message sent', input);
  }
}
