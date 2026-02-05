import { apiClient, StateDetailsResponse, StateResponse } from '@/shared';
import { stateEndpoints } from './endpoint';

export const getStatesList = async (): Promise<StateResponse> => {
  try {
    const response = await apiClient.get<StateResponse>(stateEndpoints.states);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getStateDetail = async (detailUrl: string): Promise<StateDetailsResponse> => {
  try {
    const response = await apiClient.get<StateDetailsResponse>(detailUrl);
    return response.data;
  } catch (error) {
    throw error;
  }
};
