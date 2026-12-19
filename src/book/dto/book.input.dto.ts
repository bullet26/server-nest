import { Field, Float, ID, InputType, Int } from '@nestjs/graphql';
import {
  IsDate,
  IsInt,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { DateScalar } from '../../common/scalars/date.scalar.js';

@InputType()
export class BookFilterInput {
  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsMongoId()
  tagId?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1000)
  @Max(2100)
  year?: number;
}

@InputType({ description: 'Input data for adding book' })
export class BookInput {
  @Field(() => ID)
  @IsMongoId()
  authorID!: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  title!: string;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(5)
  rating?: number;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsMongoId()
  seriesID?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  seriesNumber?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  pages?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  notes?: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  description!: string;

  @Field(() => DateScalar)
  @IsDate()
  readEnd!: Date;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  plot?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  bookCover?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  bookCoverThumbnail?: string;
}
