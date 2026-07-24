import { ContactRepository, ContactMessageInput } from '../repositories/contracts/ContactRepository';

export class ContactService {
  constructor(private contactRepo: ContactRepository) {}
  async sendMessage(input: ContactMessageInput): Promise<void> {
    if (!input.email || !input.message) throw new Error('Email and message are required');
    return this.contactRepo.sendMessage(input);
  }
}
