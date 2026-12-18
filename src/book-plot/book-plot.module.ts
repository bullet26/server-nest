import { Module } from '@nestjs/common';
import { BookPlotService } from './service/book-plot.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import {
  DescriptionPlotSchema,
  DescriptionPlot,
} from './schema/description-plot.schema.js';
import { BookPlotResolver } from './resolver/book-plot.resolver.js';
import { BookPlotRepository } from './repository/book-plot.repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DescriptionPlot.name, schema: DescriptionPlotSchema },
    ]),
  ],
  exports: [BookPlotService],
  providers: [BookPlotResolver, BookPlotService, BookPlotRepository],
})
export class BookPlotModule {}
