import { Controller, Get, Param, Query } from '@nestjs/common';
import { QueryTrialTrainingsDto } from './dto/query-trial-trainings.dto';
import { TrialTrainingsService } from './trial-trainings.service';

@Controller('trial-trainings')
export class TrialTrainingsController {
  constructor(private readonly trialTrainingsService: TrialTrainingsService) {}

  @Get()
  findAll(@Query() query: QueryTrialTrainingsDto) {
    return this.trialTrainingsService.findAll(query);
  }

  @Get('meta/dates')
  findDates(@Query('from') from?: string, @Query('to') to?: string) {
    return this.trialTrainingsService.findDates(from, to);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.trialTrainingsService.findOne(id);
  }
}
