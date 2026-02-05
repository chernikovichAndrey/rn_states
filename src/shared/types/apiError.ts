export interface ApiError {
  message: string;
  statusCode?: number;
  error?: string;
  code?: string;
  errors?: Record<string, string[]>;
  timestamp?: string;
}
