import { Field, ID, InputType } from '@nestjs/graphql';

@InputType()
export class BookPlotInput {
  @Field(() => ID)
  bookID!: string;

  @Field()
  plot!: string;
}

@InputType()
export class UpdateBookPlotInput {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  bookID!: string;

  @Field()
  plot!: string;
}
