import { Field, ID, InputType } from '@nestjs/graphql';

@InputType({ description: 'Input data for adding series' })
export class SerieInput {
  @Field(() => ID)
  authorID!: string;

  @Field()
  title!: string;
}
