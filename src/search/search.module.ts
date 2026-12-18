import { Module } from '@nestjs/common';
import { SearchService } from './service/search.service.js';
import { SearchResolver } from './resolver/search.resolver.js';
import { AuthorModule } from '../author/author.module.js';
import { BookModule } from '../book/book.module.js';

@Module({
  imports: [BookModule, AuthorModule],
  providers: [SearchResolver, SearchService],
})
export class SearchModule {}
