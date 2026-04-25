/* eslint-disable @typescript-eslint/no-explicit-any */

import { IGenericErrorResponse } from "../@types/error.type";

export const handleDuplicateError = (err: any): IGenericErrorResponse => {
  const matchedArray = err.message.match(/"([^]*)"/);
  return {
    statusCode: 400,
    message: `${matchedArray?.[1]} is already exists.`,
  };
};
