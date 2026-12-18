import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsMongoId, IsString, IsEnum } from 'class-validator';
import { MediaType } from './media-type.enum.js';

@InputType({ description: 'Input data for adding media' })
export class AdditionalMediaInput {
  @Field(() => ID)
  @IsNotEmpty()
  @IsMongoId()
  bookID!: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  url!: string;

  @Field(() => MediaType)
  @IsEnum(MediaType)
  type!: MediaType;
}
