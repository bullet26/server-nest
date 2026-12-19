import { Field, ID, InputType } from '@nestjs/graphql';
import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';

@InputType({ description: 'Input data for adding series' })
export class SerieInput {
  @Field(() => ID)
  @IsMongoId()
  authorID!: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  title!: string;
}
