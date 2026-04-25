import mongoose from 'mongoose';
import { IGenericErrorResponse } from '../@types/error.type';

export const handleCastError = (
  err: mongoose.Error.CastError
): IGenericErrorResponse => {
  return {
    statusCode: 400,
    message:
      err.message || 'Invalid MongoDB objectId. Please provide a valid id!',
  };
};