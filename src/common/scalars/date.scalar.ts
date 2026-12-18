import { CustomScalar, Scalar } from '@nestjs/graphql';
import { Kind, ValueNode } from 'graphql';

export interface SerializedDate {
  day: number;
  month: string;
  year: number;
}

@Scalar('Date', () => Date)
export class DateScalar implements CustomScalar<SerializedDate, Date> {
  description = 'Date custom scalar type';

  parseValue(value: unknown): Date {
    if (typeof value === 'string' && /[12]{1}\d{3}-[01]?\d?-\d*/.test(value)) {
      return new Date(value);
    }
    throw new Error(
      'GraphQL Date Scalar parser expected a formatted date string',
    );
  }

  serialize(value: unknown): SerializedDate {
    if (value instanceof Date) {
      return {
        day: value.getDate(),
        month: value.toLocaleString('default', { month: 'long' }),
        year: value.getFullYear(),
      };
    }
    throw new Error('GraphQL Date Scalar serializer expected a `Date` object');
  }

  parseLiteral(ast: ValueNode): Date {
    if (ast.kind === Kind.STRING) {
      return this.parseValue(ast.value);
    }
    throw new Error('GraphQL Date Scalar literal expected a string');
  }
}
