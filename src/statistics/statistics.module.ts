import { Module } from '@nestjs/common';
import { StatisticsService } from './service/statistics.service.js';
import { StatisticsResolver } from './resolver/statistics.resolver.js';

@Module({
  providers: [StatisticsResolver, StatisticsService],
})
export class StatisticsModule {}
