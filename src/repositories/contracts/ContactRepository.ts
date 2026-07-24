export interface ContactMessageInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactRepository {
  sendMessage(input: ContactMessageInput): Promise<void>;
}
