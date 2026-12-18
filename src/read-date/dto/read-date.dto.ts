import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { DateScalar } from '../../common/scalars/date.scalar.js';
import { Book } from '../../book/dto/book.dto.js';

@ObjectType({ description: 'Read date data type' })
export class ReadDate {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  bookID!: string;

  @Field(() => Book)
  books!: Book;

  @Field(() => DateScalar)
  readEnd!: Date;
}

@ObjectType({ description: 'Read books data + total count type' })
export class ReadBooksResponse {
  @Field(() => Int)
  totalCount!: number;

  @Field(() => [ReadDate])
  readDate!: ReadDate[];
}
