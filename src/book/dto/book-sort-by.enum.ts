import { registerEnumType } from '@nestjs/graphql';

export enum BookSortBy {
  TitleAsc = 'TITLE_ASC',
  TitleDesc = 'TITLE_DESC',
  RatingAsc = 'RATING_ASC',
  RatingDesc = 'RATING_DESC',
  DateAsc = 'DATE_ASC',
  DateDesc = 'DATE_DESC',
  AuthorAsc = 'AUTHOR_ASC',
  AuthorDesc = 'AUTHOR_DESC',
}

registerEnumType(BookSortBy, {
  name: 'BookSortBy',
  description: 'Sort options for books',
});
