import { IsDateString, IsMongoId, IsOptional, IsString } from 'class-validator';

export class QueryTrialTrainingsDto {
  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsDateString()
  from?: string;

  @IsOptional()
  @IsDateString()
  to?: string;

  @IsOptional()
  @IsMongoId()
  stationId?: string;

  @IsOptional()
  @IsMongoId()
  trainerId?: string;

  @IsOptional()
  @IsString()
  status?: string;
}
