import { Controller, Get, Post, Body, Param, Query, Req } from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { CreateSessionDto } from './dto/create-session.dto';

@Controller('sessions')
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) {}

  @Get('prompts')
  getPrompts(@Query('mode') mode: string) {
    return this.sessionsService.getPrompts(mode);
  }

  @Post()
  createSession(@Req() req: any, @Body() createSessionDto: CreateSessionDto) {
    // Handling multipart/form-data video upload will require FileInterceptor
    // For now, we stub it out.
    return this.sessionsService.createSession('mock-user-id', createSessionDto);
  }

  @Get(':id')
  getSession(@Param('id') id: string) {
    return this.sessionsService.getSession(id);
  }
}

