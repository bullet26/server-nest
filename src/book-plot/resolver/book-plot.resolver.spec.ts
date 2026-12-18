import { Test, TestingModule } from '@nestjs/testing';
import { BookPlotResolver } from './book-plot.resolver.js';
import { BookPlotService } from './book-plot.service.js';

describe('BookPlotResolver', () => {
  let resolver: BookPlotResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BookPlotResolver, BookPlotService],
    }).compile();

    resolver = module.get<BookPlotResolver>(BookPlotResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
