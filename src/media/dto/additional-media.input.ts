import { Field, ID, InputType } from '@nestjs/graphql';
import { IsEnum, IsMongoId, IsNotEmpty, IsString } from 'class-validator';
import { MediaType } from '../dto/media-type.enum.js';

@InputType({ description: 'Input data for adding media' })
export class AdditionalMediaInput {
  @Field(() => ID)
  @IsMongoId()
  bookID!: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  url!: string;

  @Field(() => MediaType)
  @IsEnum(MediaType)
  type!: MediaType;
}
