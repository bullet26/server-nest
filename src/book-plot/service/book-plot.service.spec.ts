import { Test, TestingModule } from '@nestjs/testing';
import { BookPlotService } from './book-plot.service.js';

describe('BookPlotService', () => {
  let service: BookPlotService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BookPlotService],
    }).compile();

    service = module.get<BookPlotService>(BookPlotService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
