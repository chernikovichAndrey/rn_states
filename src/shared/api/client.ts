import axios, { AxiosInstance } from 'axios';

const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL;

const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: baseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  client.interceptors.request.use(
    config => {
      if (__DEV__) {
        console.log(`[API Client] ${config.method?.toUpperCase()} ${config.url}`, {
          params: config.params,
          data: config.data,
        });
      }
      return config;
    },
    error => {
      if (__DEV__) {
        console.error('[API Request Error]', error);
      }
      return Promise.reject(error);
    },
  );

  client.interceptors.response.use(
    response => {
      if (__DEV__) {
        console.log(
          `[API Client] Response ${response.status}:`,
          response.config.url,
          response.data,
        );
      }
      return response;
    },
    error => {
      if (__DEV__) {
        console.error('[API Response Error]', error.message);
      }
      return Promise.reject(error);
    },
  );

  return client;
};

export const apiClient = createApiClient();
