import { Module } from '@nestjs/common';
import { BookService } from './service/book.service.js';
import { BookResolver } from './resolver/book.resolver.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Book, BookSchema } from './schema/book.schema.js';
import { CommonModule } from '../common/common.module.js';
import { BookRepository } from './repository/book.repository.js';
import { ReadDateModule } from '../read-date/read-date.module.js';
import { BookPlotModule } from '../book-plot/book-plot.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Book.name, schema: BookSchema }]),
    CommonModule,
    ReadDateModule,
    BookPlotModule,
  ],
  exports: [BookService],
  providers: [BookResolver, BookService, BookRepository],
})
export class BookModule {}
