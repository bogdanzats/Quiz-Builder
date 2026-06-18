import { Router } from 'express';
import { asyncHandler } from '../lib/asyncHandler';
import {
  createQuizHandler,
  deleteQuizHandler,
  getQuizHandler,
  listQuizzesHandler,
} from './quiz.controller';

export const quizRouter = Router();

quizRouter.post('/', asyncHandler(createQuizHandler));
quizRouter.get('/', asyncHandler(listQuizzesHandler));
quizRouter.get('/:id', asyncHandler(getQuizHandler));
quizRouter.delete('/:id', asyncHandler(deleteQuizHandler));
