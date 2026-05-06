import { Controller, Get, Req } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getProfile(@Req() req: any) {
    // In a real app, extract userId from req.user (JWT)
    return this.usersService.getProfile('mock-user-id');
  }

  @Get('me/dashboard')
  getDashboard(@Req() req: any) {
    return this.usersService.getDashboard('mock-user-id');
  }

  @Get('me/history')
  getHistory(@Req() req: any) {
    return this.usersService.getHistory('mock-user-id');
  }
}
