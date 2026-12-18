import mongoose, { PipelineStage } from 'mongoose';

export const generateMediaByBookPipeline = (
  bookIds: mongoose.Types.ObjectId[],
): PipelineStage[] => [
  { $match: { bookID: { $in: bookIds } } },
  {
    $group: {
      _id: { bookID: '$bookID', type: '$type' }, // Группируем по полю type
      media: { $push: '$$ROOT' }, // Собираем все документы в массив media
    },
  },
  {
    $project: {
      _id: 0,
      id: '$_id',
      media: {
        $map: {
          as: 'm',
          in: {
            bookID: '$$m.bookID',
            id: '$$m._id',
            type: '$$m.type',
            url: '$$m.url',
          },
          input: '$media',
        },
      },
    },
  },
];
