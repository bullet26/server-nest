import { Field, Float, ID, Int, ObjectType } from '@nestjs/graphql';

// Replace these placeholder classes with your real @ObjectType() classes
@ObjectType()
class Author {}

@ObjectType()
class Series {}

@ObjectType()
class Tags {}

@ObjectType()
class ReadDate {}

@ObjectType()
class AllMediaForItem {}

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
