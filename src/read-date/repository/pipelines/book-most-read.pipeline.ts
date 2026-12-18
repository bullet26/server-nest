import { PipelineStage } from 'mongoose';

export const mostReadBooksPipeline: PipelineStage[] = [
  {
    $group: {
      _id: '$bookID',
      count: { $sum: 1 },
    },
  },
  {
    $sort: { count: -1 },
  },
  {
    $match: { count: { $gte: 2 } },
  },
  {
    $addFields: {
      bookSearchID: '$_id',
      count: '$count',
    },
  },
  {
    $lookup: {
      as: 'bookData',
      foreignField: '_id',
      from: 'books',
      localField: 'bookSearchID',
    },
  },
  {
    $unwind: '$bookData',
  },
  {
    $addFields: {
      authorID: '$bookData.authorID',
      bookTitle: '$bookData.title',
    },
  },
  {
    $lookup: {
      as: 'authorData',
      foreignField: '_id',
      from: 'authors',
      localField: 'authorID',
    },
  },
  {
    $unwind: '$authorData',
  },
  {
    $addFields: {
      author: '$authorData.surname',
    },
  },
  {
    $project: {
      _id: 0,
      authorData: 0,
      authorID: 0,
      bookData: 0,
      bookSearchID: 0,
    },
  },
];
