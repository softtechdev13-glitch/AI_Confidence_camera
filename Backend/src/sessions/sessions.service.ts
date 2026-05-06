import { Injectable } from '@nestjs/common';

@Injectable()
export class SessionsService {
  async getPrompts(mode: string) {
    if (mode === 'INTERVIEW') {
      return { prompt: 'Tell me about a time you failed.' };
    }
    return { prompt: 'Default prompt for ' + mode };
  }

  async createSession(userId: string, body: any) {
    // TODO: save file, max 30s validation, trigger analysis processing
    return { message: 'Session created and processing started', sessionId: 'mock-session-id' };
  }

  async getSession(id: string) {
    return { id, status: 'PROCESSING' };
  }
}
