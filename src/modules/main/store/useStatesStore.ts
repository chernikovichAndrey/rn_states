import { create } from 'zustand';
import { fetchStates, fetchStateDetail } from '../api';
import { getErrorMessage, State, StateDetails } from '@/shared';

interface StatesState {
  states: State[];
  filterText: string;
  selectedState: State | null;
  stateDetails: StateDetails[] | null;
  highlightedStates: Set<string>;

  isStatesLoading: boolean;
  isLoadingDetails: boolean;
  errorMessage: string | null;
}

interface StatesActions {
  getStates: () => Promise<void>;
  setFilterText: (text: string) => void;
  selectState: (state: State) => Promise<void>;
  toggleHighlight: (stateName: string) => void;
  clearSelection: () => void;
  clearError: () => void;
}

type StatesStore = StatesState & StatesActions;

const initState: StatesState = {
  states: [],
  filterText: '',
  selectedState: null,
  stateDetails: null,
  highlightedStates: new Set(),

  isStatesLoading: false,
  isLoadingDetails: false,
  errorMessage: null,
};

export const useStatesStore = create<StatesStore>()(set => ({
  ...initState,
  getStates: async () => {
    set({ isStatesLoading: true, errorMessage: null });
    try {
      const states = await fetchStates();
      set({ states: states });
    } catch (e) {
      const errorMessage = getErrorMessage(e);
      set({ errorMessage });
    } finally {
      set({ isStatesLoading: false });
    }
  },
  setFilterText: (text: string) => {
    set({ filterText: text.trim() });
  },
  selectState: async (state: State) => {
    set({ isLoadingDetails: true, selectedState: state, stateDetails: null });
    try {
      const stateDetails = await fetchStateDetail(state.detail);
      set({ stateDetails });
    } catch (e) {
      const errorMessage = getErrorMessage(e);
      set({ stateDetails: null, errorMessage });
    } finally {
      set({ isLoadingDetails: false });
    }
  },
  toggleHighlight: (stateName: string) => {
    set(state => {
      const newHighlighted = new Set(state.highlightedStates);
      if (newHighlighted.has(stateName)) {
        newHighlighted.delete(stateName);
      } else {
        newHighlighted.add(stateName);
      }
      return { highlightedStates: newHighlighted };
    });
  },
  clearSelection: () => {
    set({ selectedState: null, stateDetails: null });
  },
  clearError: () => {
    set({ errorMessage: null });
  },
}));
