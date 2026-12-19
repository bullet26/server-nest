import { Field, ID, InputType } from '@nestjs/graphql';
import { ArrayMinSize, IsArray, IsMongoId } from 'class-validator';

@InputType({ description: 'Input data for link Book with Tag' })
export class BookTagRelationsInput {
  @Field(() => ID)
  @IsMongoId()
  bookID!: string;

  @Field(() => [ID])
  @IsArray()
  @ArrayMinSize(1)
  @IsMongoId({ each: true })
  tagID!: string[];
}
