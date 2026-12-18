import { Field, ID, ObjectType } from '@nestjs/graphql';
import { MediaType } from './media-type.enum.js';

@ObjectType({ description: 'Additional image or video for books' })
export class AdditionalMediaType {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  bookID!: string;

  @Field()
  url!: string;

  @Field(() => MediaType)
  type!: MediaType;
}

@ObjectType()
export class AllMediaForItem {
  @Field(() => [AdditionalMediaType])
  image!: AdditionalMediaType[];

  @Field(() => [AdditionalMediaType])
  video!: AdditionalMediaType[];
}
