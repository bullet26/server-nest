import { Test, TestingModule } from '@nestjs/testing';
import { ReadDateResolver } from './read-date.resolver.js';
import { ReadDateService } from './read-date.service.js';

describe('ReadDateResolver', () => {
  let resolver: ReadDateResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReadDateResolver, ReadDateService],
    }).compile();

    resolver = module.get<ReadDateResolver>(ReadDateResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
