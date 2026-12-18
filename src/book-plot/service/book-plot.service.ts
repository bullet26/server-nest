import { Injectable } from '@nestjs/common';
import { BookPlotRepository } from '../repository/book-plot.repository.js';
import { BookPlotInput } from '../dto/description-plot.input.js';

@Injectable()
export class BookPlotService {
  constructor(private readonly bookPlotRepository: BookPlotRepository) {}

  async addBookPlot(data: BookPlotInput) {
    return this.bookPlotRepository.create(data);
  }
}
