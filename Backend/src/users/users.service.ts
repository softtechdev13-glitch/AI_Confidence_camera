import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  async getProfile(userId: string) {
    return {
      id: userId,
      email: 'user@example.com',
      streak: 5,
      isPremium: false,
    };
  }

  async getDashboard(userId: string) {
    return {
      averageScoreOverTime: [60, 65, 70, 75, 80],
      fillerReductionTrend: [20, 15, 10, 5, 2],
      sessionsCompleted: 10,
    };
  }

  async getHistory(userId: string) {
    return {
      sessions: [
        { id: 'session-1', score: 85, date: new Date() },
        { id: 'session-2', score: 90, date: new Date() },
      ],
    };
  }
}
