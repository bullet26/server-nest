import { Field, ID, InputType } from '@nestjs/graphql';

@InputType({ description: 'Input data for link Book with Tag' })
export class BookTagRelationsInput {
  @Field(() => ID)
  bookID!: string;

  @Field(() => [ID])
  tagID!: string[];
}
