import { Field, ID, InputType, ObjectType } from '@nestjs/graphql';

@ObjectType({ description: 'Description plot data' })
export class DescriptionPlot {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  bookID!: string;

  @Field()
  plot!: string;
}
