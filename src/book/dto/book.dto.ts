import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';
import { Author } from '../../author/dto/author.dto.js';
import { Series } from '../../series/dto/series.dto.js';
import { Tags } from '../../tag/dto/tag.dto.js';
import { ReadDate } from '../../read-date/dto/read-date.dto.js';
import { AllMediaForItem } from '../../media/dto/additional-media.dto.js';

@ObjectType({ description: 'Book data type' })
export class Book {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  authorID!: string;

  @Field(() => Author)
  author!: Author;

  @Field()
  title!: string;

  @Field(() => Float, { nullable: true })
  rating?: number;

  @Field(() => ID, { nullable: true })
  seriesID?: string;

  @Field(() => Series, { nullable: true })
  series?: Series;

  @Field(() => [Tags])
  tags!: Tags[];

  @Field(() => Int, { nullable: true })
  seriesNumber?: number;

  @Field(() => Int, { nullable: true })
  pages?: number;

  @Field({ nullable: true })
  notes?: string;

  @Field()
  description!: string;

  @Field(() => [ReadDate])
  readDate!: ReadDate[];

  @Field({ nullable: true })
  bookCover?: string;

  @Field({ nullable: true })
  bookCoverThumbnail?: string;

  @Field()
  isAdditionalMediaExist!: boolean;

  @Field(() => AllMediaForItem, { nullable: true })
  additionalMedia?: AllMediaForItem;
}

@ObjectType({ description: 'Book data + total count type' })
export class BooksResponse {
  @Field(() => Int)
  totalCount!: number;

  @Field(() => [Book])
  books!: Book[];
}
