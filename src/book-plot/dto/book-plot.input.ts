import { Field, ID, InputType } from '@nestjs/graphql';
import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class BookPlotInput {
  @Field(() => ID)
  @IsMongoId()
  bookID!: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  plot!: string;
}

@InputType()
export class UpdateBookPlotInput {
  @Field(() => ID)
  @IsMongoId()
  id!: string;

  @Field(() => ID)
  @IsMongoId()
  bookID!: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  plot!: string;
}
