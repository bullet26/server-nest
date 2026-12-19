import { ArgsType, Field, Int } from '@nestjs/graphql';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

@ArgsType()
export class ReadStatisticArgs {
  @Field()
  @IsString()
  @IsNotEmpty()
  label!: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1000)
  @Max(2100)
  year?: number;
}
