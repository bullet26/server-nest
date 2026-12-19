import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

@InputType({ description: 'Input data for add author' })
export class AuthorInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  name!: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  surname?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  portrait?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  portraitThumbnail?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  transcriptionName?: string;
}
