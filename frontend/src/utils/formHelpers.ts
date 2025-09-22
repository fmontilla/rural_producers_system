import { FieldError, FieldErrorsImpl, Merge } from 'react-hook-form';

export const getErrorMessage = (
  error: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined
): string | undefined => {
  if (typeof error === 'string') {
    return error;
  }
  if (error && typeof error === 'object' && 'message' in error) {
    return (error as FieldError).message;
  }
  return undefined;
};
