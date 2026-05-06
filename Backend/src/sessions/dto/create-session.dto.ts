import { IsEnum, IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { SessionMode } from '../entities/session.entity';

export class CreateSessionDto {
  @IsEnum(SessionMode)
  @IsNotEmpty()
  mode: SessionMode;

  @IsString()
  @IsNotEmpty()
  promptText: string;

  // The mediaUrl might be optional here if we handle the file upload separately,
  // but for now we represent the incoming payload.
  @IsString()
  @IsOptional()
  mediaUrl?: string;
}
