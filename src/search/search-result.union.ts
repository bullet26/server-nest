import { createUnionType } from '@nestjs/graphql';
import { Book } from '../book/dto/book.dto.js';
import { Author } from '../author/dto/author.dto.js';

export const SearchResultUnion = createUnionType({
  name: 'SearchResult',
  types: () => [Book, Author] as const,
  resolveType(value: Book | Author) {
    if ('title' in value) {
      return Book;
    }
    if ('name' in value) {
      return Author;
    }
    return undefined;
  },
});
