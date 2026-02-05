import { State, StateDetails } from '@/shared';
import { getStateDetail, getStatesList } from './state.service';

export const fetchStates = async (): Promise<State[]> => {
  const response = await getStatesList();
  return response.data;
};

export const fetchStateDetail = async (url: string): Promise<StateDetails[]> => {
  const response = await getStateDetail(url);
  return response.data;
};
