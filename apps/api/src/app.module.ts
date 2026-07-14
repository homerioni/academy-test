import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { StationsModule } from './stations/stations.module';
import { TrainersModule } from './trainers/trainers.module';
import { TrialTrainingsModule } from './trial-trainings/trial-trainings.module';
import { SeedModule } from './seed/seed.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    StationsModule,
    TrainersModule,
    TrialTrainingsModule,
    SeedModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
