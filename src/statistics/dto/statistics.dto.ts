import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType({ description: 'Book data + count' })
export class BooksStatisticResponse {
  @Field(() => Int)
  count!: number;

  @Field()
  bookTitle!: string;

  @Field()
  author!: string;
}

@ObjectType({ description: 'Author data + count' })
export class AuthorsStatisticResponse {
  @Field(() => Int)
  count!: number;

  @Field()
  surname!: string;

  @Field()
  name!: string;
}

@ObjectType({
  description: 'Statistic per months in year, or per years in all time',
})
export class Statistic {
  @Field(() => Int)
  count!: number;

  @Field()
  period!: string;
}
