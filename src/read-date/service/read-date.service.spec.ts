import { Test, TestingModule } from '@nestjs/testing';
import { ReadDateService } from './read-date.service.js';

describe('ReadDateService', () => {
  let service: ReadDateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReadDateService],
    }).compile();

    service = module.get<ReadDateService>(ReadDateService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
