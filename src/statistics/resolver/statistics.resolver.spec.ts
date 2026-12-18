import { Test, TestingModule } from '@nestjs/testing';
import { StatisticsResolver } from './statistics.resolver.js';
import { StatisticsService } from '../service/statistics.service.js';

describe('StatisticsResolver', () => {
  let resolver: StatisticsResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatisticsResolver, StatisticsService],
    }).compile();

    resolver = module.get<StatisticsResolver>(StatisticsResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
