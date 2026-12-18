import { registerEnumType } from '@nestjs/graphql';

export enum MediaType {
  Image = 'IMAGE',
  Video = 'VIDEO',
}

registerEnumType(MediaType, {
  name: 'MediaType',
  description: 'Media type for additional items',
});
