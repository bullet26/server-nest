import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Book } from '../../book/dto/book.dto.js';

@ObjectType({ description: 'Series data type' })
export class Series {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  authorID!: string;

  @Field()
  title!: string;

  @Field(() => [Book])
  booksInSeries!: Book[];
}
