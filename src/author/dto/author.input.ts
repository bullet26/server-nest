import { Field, InputType } from '@nestjs/graphql';

@InputType({ description: 'Input data for add author' })
export class AuthorInput {
  @Field()
  name!: string;

  @Field({ nullable: true })
  surname?: string;

  @Field({ nullable: true })
  portrait?: string;

  @Field({ nullable: true })
  portraitThumbnail?: string;

  @Field({ nullable: true })
  transcriptionName?: string;
}
