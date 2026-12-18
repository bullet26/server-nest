import { Module } from '@nestjs/common';
import { BookModule } from '../book/book.module.js';
import { DataLoadersFactory } from './dataloaders.factory.js';
import { AuthorModule } from '../author/author.module.js';
import { BookPlotModule } from '../book-plot/book-plot.module.js';
import { MediaModule } from '../media/media.module.js';
import { ReadDateModule } from '../read-date/read-date.module.js';
import { SearchModule } from '../search/search.module.js';
import { SeriesModule } from '../series/series.module.js';
import { StatisticsModule } from '../statistics/statistics.module.js';
import { TagModule } from '../tag/tag.module.js';

@Module({
  imports: [
    AuthorModule,
    BookModule,
    BookPlotModule,
    MediaModule,
    ReadDateModule,
    SearchModule,
    SeriesModule,
    StatisticsModule,
    TagModule,
  ],
  providers: [DataLoadersFactory],
  exports: [DataLoadersFactory],
})
export class DataLoaderModule {}
