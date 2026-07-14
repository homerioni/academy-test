import { Controller, ForbiddenException, Post, Query } from '@nestjs/common';
import { SeedService } from './seed.service';

@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Post()
  seed(@Query('force') force?: string) {
    if (process.env.ALLOW_PUBLIC_SEED !== 'true') {
      throw new ForbiddenException('Seed endpoint is disabled');
    }

    return this.seedService.seed(force === 'true' || force === '1');
  }
}
