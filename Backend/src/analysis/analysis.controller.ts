import { Controller, Get, Param } from '@nestjs/common';
import { AnalysisService } from './analysis.service';

@Controller('analysis')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Get(':sessionId')
  getAnalysisResult(@Param('sessionId') sessionId: string) {
    return this.analysisService.getAnalysisResult(sessionId);
  }
}
