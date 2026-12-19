import { ArgsType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@ArgsType()
export class SearchArgs {
  @Field()
  @IsString()
  @IsNotEmpty()
  searchString!: string;
}
