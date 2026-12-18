import { Field, Float, ID, InputType, Int } from '@nestjs/graphql';
import { DateScalar } from '../../common/scalars/date.scalar.js';

@InputType()
export class BookFilterInput {
  @Field(() => ID, { nullable: true })
  tagId?: string;

  @Field(() => Int, { nullable: true })
  rating?: number;

  @Field(() => Int, { nullable: true })
  year?: number;
}

@InputType({ description: 'Input data for adding book' })
export class BookInput {
  @Field(() => ID)
  authorID!: string;

  @Field()
  title!: string;

  @Field(() => Float, { nullable: true })
  rating?: number;

  @Field(() => ID, { nullable: true })
  seriesID?: string;

  @Field(() => Int, { nullable: true })
  seriesNumber?: number;

  @Field(() => Int, { nullable: true })
  pages?: number;

  @Field({ nullable: true })
  notes?: string;

  @Field()
  description!: string;

  @Field(() => DateScalar)
  readEnd!: Date;

  @Field({ nullable: true })
  plot?: string;

  @Field({ nullable: true })
  bookCover?: string;

  @Field({ nullable: true })
  bookCoverThumbnail?: string;
}
