import { ApiError } from '@/shared';

export class ApiException extends Error {
  statusCode?: number;
  error?: string;
  code?: string;
  errors?: Record<string, string[]>;

  constructor(apiError: ApiError) {
    super(apiError.message);
    this.name = 'ApiException';
    this.statusCode = apiError.statusCode;
    this.error = apiError.error;
    this.code = apiError.code;
    this.errors = apiError.errors;
  }
}

const handleApiError = (error: unknown): ApiError => {
  if (error && typeof error === 'object' && 'statusCode' in error) {
    return error as ApiError;
  }

  if (error && typeof error === 'object' && 'message' in error) {
    return {
      message: (error as Error).message || 'Unknown error occurred',
    };
  }

  return {
    message: 'An unexpected error occurred',
  };
};

export const getErrorMessage = (unknownError: unknown): string => {
  const error = handleApiError(unknownError);

  if (error.message === 'Network error. Please check your connection.') {
    return 'No internet connection. Please check your network.';
  }

  switch (error.statusCode) {
    case 400:
      return error.message || 'Invalid request. Please check your input.';
    case 401:
      return 'Authentication required. Please log in.';
    case 403:
      return 'Access denied. You do not have permission.';
    case 404:
      return 'Resource not found.';
    case 408:
      return 'Request timeout. Please try again.';
    case 429:
      return 'Too many requests. Please wait a moment.';
    case 500:
      return 'Server error. Please try again later.';
    case 502:
    case 503:
    case 504:
      return 'Service temporarily unavailable. Please try again.';
    default:
      return error.message || 'Something went wrong. Please try again.';
  }
};
