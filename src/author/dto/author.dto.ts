import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Book } from '../../book/dto/book.dto.js';
import { Series } from '../../series/dto/series.dto.js';

@ObjectType({ description: 'Author data' })
export class Author {
  @Field(() => ID)
  id!: string;

  @Field()
  name!: string;

  @Field({ nullable: true })
  surname?: string;

  @Field({ nullable: true })
  transcriptionName?: string;

  @Field({ nullable: true })
  portrait?: string;

  @Field({ nullable: true })
  portraitThumbnail?: string;

  @Field(() => [Book])
  books!: Book[];

  @Field(() => [Series])
  series!: Series[];

  @Field(() => [Book])
  booksWithoutSeries!: Book[];
}

@ObjectType({ description: 'Author data + total count' })
export class AuthorResponse {
  @Field(() => Int)
  totalCount!: number;

  @Field(() => [Author])
  authors!: Author[];
}

@ObjectType({ description: 'Author data with books count' })
export class AuthorMostRead {
  @Field(() => ID)
  id!: string;

  @Field(() => Int)
  count!: number;

  @Field()
  name!: string;

  @Field({ nullable: true })
  surname?: string;

  @Field({ nullable: true })
  portraitThumbnail?: string;
}

@ObjectType()
export class AuthorMostReadResponse {
  @Field(() => Int)
  totalCount!: number;

  @Field(() => [AuthorMostRead])
  authors!: AuthorMostRead[];
}
