import { Field, ID, InputType, ObjectType } from '@nestjs/graphql';

@ObjectType({ description: 'Tag data type' })
export class Tags {
  @Field(() => ID)
  id!: string;

  @Field()
  tag!: string;
}

@ObjectType({ description: 'BookTagRelations data type' })
export class BookTagRelations {
  @Field(() => ID)
  id!: string;

  @Field(() => ID)
  bookID!: string;

  @Field(() => ID)
  tagID!: string;
}
