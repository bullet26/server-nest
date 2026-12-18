import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { AdditionalMediaInput } from './additional-media.input.js';

@ArgsType()
export class AddAdditionalMediaArgs {
  @Field(() => [AdditionalMediaInput])
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => AdditionalMediaInput)
  input!: AdditionalMediaInput[];
}
